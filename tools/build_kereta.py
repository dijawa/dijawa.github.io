"""Add scheduled Java trains to data/transit.bin.gz after build_whoosh.py.

gapeka_2026.json contains train number, service, and station calls in WIB.
A single time is a departure (arrival at the terminus), a/b is arrival and
departure, ? is an untimed halt. An optional fourth field names the terminus
outside the map. OSM data is cached in raw/ by build_transit.
"""
import gzip
import json
from pathlib import Path

import shapely as sh
from shapely.ops import substring
from build_transit import BBOX, graph, osm, path_data, xy


BOUNDS = {
    'west': '(-6.42,105.94,-5.85,106.27)',
    'south': '(-6.96,106.75,-6.58,106.95)',
    'east': '(-6.91,107.11,-6.18,108.9)',
    'bandung': '(-7.02,107.47,-6.83,107.86)',
    'priangan': '(-7.45,107.78,-6.93,108.82)',
}
WEST = 'RK JBU CT CKL WLT SG KRA TOJ CLG KEN MER'
SOUTH = 'BOP BTT CS MSG CGB CCR PRK CBD KE CSA SI'
LOCAL = 'PWK CA SUT PLD CD RH MSI SKT CLE PDL GK CMI CMD CIR BD CTH KAC GDB CMK RCK HRP CCL'
EAST = ' JNG BKS CKR KW CKP PGB HGL JTB AWN '
FILE = Path('data/transit.bin.gz')


def border(line, region='cirebon'):
    # Stop the track exactly where it leaves the mapped land.
    raw = gzip.decompress(Path(f'data/metro-{region}.bin.gz').read_bytes())
    end = 4+int.from_bytes(raw[:4], 'little')
    rings = json.loads(raw[4:end])['land']
    land = sh.union_all([sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0) for r in rings])
    part = min(sh.get_parts(land.intersection(line)), key=lambda p: p.distance(sh.Point(line.coords[0])))
    assert part.distance(sh.Point(line.coords[0])) < 1 and part.length < line.length
    return list(part.coords)


def railways(data, stations):
    def segment(name):
        ways = osm('ka-'+name+'.json', 'way[railway=rail][!service]'+
                   ('[highspeed!=yes]' if name in ('east','bandung') else '')+BOUNDS[name]+';out geom;')
        return graph([w for w in ways if 'Cepat' not in w['tags'].get('name','')], 'rail')

    def walk(find, codes):
        points = []
        keys = codes.split()
        for a,b in zip(keys, keys[1:]):
            part = find(stations[a][1], stations[b][1])
            points.extend(part[1:] if points else part)
        return points

    yield 'merak', 'Commuter Line Merak', WEST, walk(segment('west'), 'RK MER')
    yield 'pangrango', 'Pangrango · Bogor Paledang – Sukabumi', SOUTH, walk(segment('south'), 'BOP SI')
    east, city = segment('east'), segment('bandung')
    hills = walk(east, 'PWK PDL')
    local = hills + walk(city, 'PDL BD CCL')[1:]
    yield 'bandung', 'Commuter Line Bandung Raya', LOCAL, local

    priangan = segment('priangan')
    yield 'garut', 'Commuter Line Garut', LOCAL+' NG LL KRAI LO CB PJ WNR GRT', (
        local + walk(priangan, 'CCL GRT')[1:])
    tail = border(sh.LineString(walk(priangan,'BJR MLW')), 'priangan')
    yield 'banjar', 'Bandung – Tasikmalaya – Banjar', 'BD KAC RCK CCL LL KRAI CB WB CPD IH TSM MNJ CI BJG BJR', (
        walk(city,'BD CCL') + walk(priangan,'CCL BJR')[1:] + tail[1:])

    # Follow the same alignment as the KRL between Jatinegara and Cikarang.
    krl = next(r for r in data['routes'] if r['id']=='krl:cikarang-s')['paths'][0]
    pos = next(d for key,d,_ in krl['calls'] if data['stops'][key]['code']=='JNG')
    pts = krl['points']
    line = sh.LineString(zip(pts[::2],pts[1::2]))
    shared = list(substring(line,pos,line.length).coords)
    dki = graph(osm('rail-dki.json','way["railway"~"^(rail|light_rail|subway)$"]'+BBOX+';out tags geom;'),'rail')
    trunk = shared + walk(east, 'CKR CKP')
    gambir = walk(dki, 'GMR GDD CKI MRI MTR JNG')[:-1] + trunk
    senen = walk(dki, 'PSE GST KMT POK JNG')[:-1] + trunk
    yield 'parahyangan', 'Parahyangan · Gambir – Bandung', 'GMR JNG BKS CKR KW CKP PWK PLD MSI SKT PDL CMI BD', (
        gambir + walk(east,'CKP PWK')[1:] + hills[1:] + walk(city,'PDL BD')[1:])
    coast = walk(east,'CKP CN')[1:]
    # Aim just past each crossing of the Java Barat boundary, before any
    # junctions outside the map can divert the shortest path.
    for branch,name,goal in [('', 'Losari', (218990,-73740)), ('-selatan','Ciledug',(213300,-80350))]:
        # Let the route choose the through track at Prujakan. The station
        # node is on the southern platform, off the line towards Losari.
        tail = border(sh.LineString(east(stations['CN'][1],goal)))
        track = coast + tail[1:]
        suffix = 'CLD' if branch else 'BBK LOS'
        yield 'gambir'+branch, 'Gambir – Cirebon – '+name, 'GMR'+EAST+'CN '+suffix, gambir+track
        yield 'senen'+branch, 'Pasar Senen – Cirebon Prujakan – '+name, 'PSE'+EAST+'CNP '+suffix, senen+track


def route_id(service, codes):
    if service=='CL Garut':
        return 'garut'
    if 'BJR' in codes:
        return 'banjar'
    local = {'CL Merak':'merak','CL Bandung Raya':'bandung','Pangrango':'pangrango','Parahyangan':'parahyangan'}
    if service in local:
        return local[service]
    base = 'gambir' if 'GMR' in codes else 'senen'
    return base+('-selatan' if 'CLD' in codes or service=='Taksaka' else '')


def schedule(path, indices, row):
    calls = []
    previous = 0
    for code, stamp in row:
        times = []
        if stamp!='?':
            for hm in stamp.split('/'):
                h,m = map(int,hm.split(':'))
                t = (h*60+m)*60
                if t<previous:
                    t += 86400
                assert previous<=t<2*86400
                times.append(t)
                previous = t
        calls.append([indices[code],times[0] if times else None,previous])
    # Pangrango has untimed stops. Interpolate by rail distance, allowing
    # half a minute for boarding at each one.
    at = [s for _,s,_ in path['calls']]
    for i,call in enumerate(calls):
        if call[1] is None:
            p,_,start = calls[i-1]
            q,end,_ = next(c for c in calls[i+1:] if c[1] is not None)
            mid = round(start+(end-start)*(at[call[0]]-at[p])/(at[q]-at[p]))
            call[1:] = [mid-15,mid+15]
    return calls


def compact(data):
    # Repeated timetables compress better as seconds from the initial call.
    for route in data['routes']:
        for path in route['paths']:
            # The bus and conventional rail traces use decimetre precision.
            if route['mode'] in ('kai','tj') and 'points' in path:
                pts = path.pop('points')
                values = [round(x*10) for x in pts]
                assert all(v/10==x for v,x in zip(values,pts))
                path['deltas'] = [v-(values[i-2] if i>=2 else 0) for i,v in enumerate(values)]
            if route['mode'] not in ('krl','mrt','lrt') or path.get('relative'):
                continue
            for trip in path['trips']:
                first = trip[2][0][1]
                trip[2] = [first]+[v for i,a,d in trip[2] for v in (i,a-first,d-a)]
            path['relative'] = True


def main(data=None):
    if data is None:
        data = json.loads(gzip.decompress(FILE.read_bytes()))
    routes = data['routes'] = [r for r in data['routes'] if r['mode']!='kai']
    stops = data['stops']
    codes = {v['code']:k for k,v in stops.items() if v['code'] and not k.startswith(('ka:','bdg:'))}
    stations = {}
    nodes = osm('ka-stops.json','nwr[railway=station](-7.1,105.94,-5.85,108.9);out center;')
    nodes += osm('ka-priangan-stops.json','node[railway~"^(station|halt)$"](-7.5,107.78,-6.94,108.8);out;')
    for node in nodes:
        tag = node.get('tags',{})
        if tag.get('name')=='Pasirjengkol':
            stations['PJ'] = tag['name'],xy(node['lon'],node['lat'])
        if 'railway:ref' in tag:
            pt = node.get('center',node)
            if tag['railway:ref']=='GMR':
                codes['GMR'] = 'osm:'+str(node['id'])
            stations[tag['railway:ref']] = tag['name'],xy(pt['lon'],pt['lat'])
    for key in list(stops):
        if key.startswith(('ka:','bdg:')):
            del stops[key]
    services = {}
    for number,service,pattern,*beyond in json.loads(Path('tools/gapeka_2026.json').read_text('utf8')):
        row = [pair.split() for pair in pattern.split(',')]
        rid = route_id(service,[k for k,_ in row])
        services.setdefault(rid,[]).append((number,service,row,beyond))
    for rid,name,order,points in railways(data,stations):
        calls = []
        indices = {k:i for i,k in enumerate(order.split())}
        for code in indices:
            label,point = stations[code]
            key = codes.setdefault(code,'bdg:bandung' if code=='BD' else 'ka:'+code)
            stops.setdefault(key,dict(name=label,x=point[0],n=point[1],code=code))
            calls.append((key,point,None))
        path = path_data(points,calls)
        pts = path['points']
        assert sh.LineString(zip(pts[::2],pts[1::2])).is_simple, rid
        path.update(direction=0,shapeId='kai:'+rid,trips=[])
        for number,service,row,beyond in services.pop(rid):
            times = schedule(path,indices,row)
            path['trips'].append([number,'daily',times,service,*beyond])
        print(rid,len(path['trips']),round(sh.LineString(points).length))
        color = {'merak':'#c24738','pangrango':'#308570','bandung':'#ffac38','parahyangan':'#386da9',
                 'garut':'#9e447b','banjar':'#147a86'}.get(rid,'#e66b28')
        routes.insert(next(i for i,r in enumerate(routes) if r['mode']=='tj'),
                      dict(id='kai:'+rid,mode='kai',name=name,color=color,paths=[path]))
    assert not services
    compact(data)
    data['version'] = 4
    FILE.write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))


if __name__=='__main__':
    main()
