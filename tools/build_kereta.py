"""Add scheduled Java trains to data/transit.bin.gz after build_whoosh.py.

gapeka_2026.json contains train number, service, and station calls in WIB.
A single time is a departure (arrival at the terminus), a/b is arrival and
departure, ? is an untimed halt. Optional fourth and fifth fields name the
terminus outside the map and give the time at the edge of the land, from the
timetable of the stations on both sides. OSM data is cached in raw/ by
build_transit. Track shared by several routes is stored once.
"""
import gzip
import json
from pathlib import Path

import shapely as sh
from shapely.ops import substring
from squeeze import pack
from build_transit import BBOX, graph, osm, path_data, xy


BOUNDS = {
    'west': '(-6.42,105.94,-5.85,106.27)',
    'south': '(-6.96,106.75,-6.58,106.95)',
    'east': '(-6.91,107.11,-6.18,108.9)',
    'bandung': '(-7.02,107.47,-6.83,107.86)',
    'priangan': '(-7.45,107.78,-6.93,108.82)',
    'tengah': '(-7.75,108.4,-6.75,109.95)',
}
WEST = 'RK JBU CT CKL WLT SG KRA TOJ CLG KEN MER'
SOUTH = 'BOP BTT CS MSG CGB CCR PRK CBD KE CSA SI'
LOCAL = 'PWK CA SUT PLD CD RH MSI SKT CLE PDL GK CMI CMD CIR BD CTH KAC GDB CMK RCK HRP CCL'
EAST = ' JNG BKS CKR KW CKP PGB HGL TIS JTB AWN '
HILLS = 'PWK RH MSI SKT CLE PDL CMI BD KAC RCK NG LL KRAI CB WB BMW CPD CAW RJP IH TSM AW MNJ CI BJG KNP BJR'
SOUTHEAST = ' LN MLW CPI SDR GDM KWG JRL MA KYA'
FILE = Path('data/transit.bin.gz')


def border(line, region='jatengbarat'):
    # Stop the track exactly where it leaves the mapped land.
    raw = gzip.decompress(Path(f'data/metro-{region}.bin.gz').read_bytes())
    end = 4+int.from_bytes(raw[:4], 'little')
    rings = json.loads(raw[4:end])['land']
    land = sh.union_all([sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0) for r in rings])
    part = min(sh.get_parts(land.intersection(line)), key=lambda p: p.distance(sh.Point(line.coords[0])))
    assert part.distance(sh.Point(line.coords[0])) < 1 and part.length < line.length
    return list(part.coords)


def railways(data, stations):
    def ways(name):
        rows = osm('ka-'+name+'.json', 'way[railway=rail][!service]'+
                   ('[highspeed!=yes]' if name in ('east','bandung') else '')+BOUNDS[name]+';out geom;')
        return [w for w in rows if 'Cepat' not in w['tags'].get('name','')]

    def segment(*names):
        return graph(list({w['id']:w for name in names for w in ways(name)}.values()), 'rail')

    def walk(find, codes):
        points = []
        keys = codes.split()
        for a,b in zip(keys, keys[1:]):
            part = find(stations[a][1], stations[b][1])
            points.extend(part[1:] if points else part)
        return points

    yield 'merak', 'Commuter Line Merak', WEST, walk(segment('west'), 'RK MER')
    yield 'pangrango', 'Pangrango · Bogor Paledang – Sukabumi', SOUTH, walk(segment('south'), 'BOP SI')
    east, city = segment('east','tengah'), segment('bandung')
    hills = walk(east, 'PWK PDL')
    local = hills + walk(city, 'PDL BD CCL')[1:]
    yield 'bandung', 'Commuter Line Bandung Raya', LOCAL, local

    priangan = segment('priangan')
    tengah = segment('tengah')
    yield 'garut', 'Commuter Line Garut', LOCAL+' NG LL KRAI LO CB PJ WNR GRT', (
        local + walk(priangan, 'CCL GRT')[1:])
    # Trains on both main lines leave the map east of Tambak.
    leave = border(sh.LineString(walk(tengah,'KYA IJ')))[1:]
    ridge = walk(city,'BD CCL') + walk(priangan,'CCL BJR')[1:]
    south = walk(tengah,'BJR KYA')[1:]
    yield 'banjar', 'Bandung – Banjar – Kroya', 'BD KAC RCK NG LL KRAI CB WB BMW CPD CAW RJP IH TSM AW MNJ CI BJG KNP BJR'+SOUTHEAST+' SPH', (
        ridge + south + leave)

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
    west = walk(east,'CKP PWK')[1:] + hills[1:] + walk(city,'PDL BD')[1:]
    yield 'parahyangan', 'Parahyangan · Gambir – Bandung', 'GMR JNG BKS CKR KW CKP PWK PLD MSI SKT PDL CMI BD', gambir + west
    for start,name,code,track in [('gambir','Gambir','GMR',gambir),('senen','Pasar Senen','PSE',senen)]:
        yield start+'-priangan', name+' – Bandung – Kroya', code+' JNG BKS CKR KW CKP '+HILLS+SOUTHEAST, (
            track + west + ridge[1:] + south)

    coast = walk(east,'CKP CN')[1:]
    # Let the route choose the through track at Prujakan. The station
    # node is on the southern platform, off the line towards Losari.
    north = walk(east,'CN TG')[1:] + border(sh.LineString(walk(tengah,'TG PK BTG')))[1:]
    middle = walk(east,'CN PWT KYA')[1:] + leave
    for start,name,code,track in [('gambir','Gambir','GMR',gambir),('senen','Pasar Senen','PSE',senen)]:
        yield start, name+' – Cirebon – Tegal – Pekalongan', code+EAST+'CN CNP BBK LOS TGN BB TG PML CO PK', track+coast+north
        yield start+'-selatan', name+' – Cirebon – Purwokerto – Kroya', (
            code+EAST+'CN CNP CLD KGG PPK BMA PWT KBS KYA SPH'), track+coast+middle
    yield 'tegal', 'Tegal – Slawi – Purwokerto – Kroya', 'TG SLW PPK BMA PWT KBS KYA SPH', (
        walk(tengah,'TG SLW PWT KYA') + leave)
    yield 'cilacap', 'Cilacap – Maos – Kroya', 'CP GM KH MA SKP KYA SPH', walk(tengah,'CP KYA') + leave


def share(lines):
    """Cut the routes where they join or part, then smooth and keep each piece
    once. A route is a list of pieces, ~i for piece i in the other direction."""
    lines = {rid:[tuple(p) for i,p in enumerate(line) if not i or tuple(p)!=tuple(line[i-1])] for rid,line in lines.items()}
    users = {}
    for rid,line in lines.items():
        for a,b in zip(line,line[1:]):
            users.setdefault(frozenset((a,b)),set()).add(rid)
    pieces, index, routes = [], {}, {}
    for rid,line in lines.items():
        cuts = [0]+[i for i in range(1,len(line)-1)
                    if users[frozenset(line[i-1:i+1])]!=users[frozenset(line[i:i+2])]]+[len(line)-1]
        order = []
        for a,b in zip(cuts,cuts[1:]):
            part = tuple(line[a:b+1])
            back = part[::-1]
            if back in index:
                order.append(~index[back])
                continue
            if part not in index:
                index[part] = len(pieces)
                pieces.append(smooth(part))
            order.append(index[part])
        routes[rid] = order
    return pieces, routes


def smooth(points):
    path = path_data(list(points),[('a',points[0],None),('b',points[-1],None)])['points']
    return list(zip(path[::2],path[1::2]))


def route_id(service, codes):
    if service in ('CL Garut','CL Merak','CL Bandung Raya','Pangrango','Parahyangan'):
        return service.lower().split()[-1 if service!='CL Bandung Raya' else 1]
    codes = set(codes)
    if codes & {'CP','GM'}:
        return 'cilacap'
    if codes & {'BJR','TSM'}:
        return ('gambir-priangan' if 'GMR' in codes else 'senen-priangan') if codes & {'GMR','PSE'} else 'banjar'
    if 'TG' in codes and codes & {'SLW','PPK','PWT'} or 'SLW' in codes:
        return 'tegal'
    base = 'gambir' if 'GMR' in codes else 'senen'
    return base+('-selatan' if codes & {'CLD','KGG','PPK','BMA','PWT','KYA'} else '')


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


def deltas(pts):
    values = [round(x*10) for x in pts]
    assert all(v/10==x for v,x in zip(values,pts))
    return [v-(values[i-2] if i>=2 else 0) for i,v in enumerate(values)]


def compact(data):
    # Repeated timetables compress better as seconds from the initial call.
    for route in data['routes']:
        for path in route['paths']:
            # The bus and conventional rail traces use decimetre precision.
            if route['mode']=='tj' and 'points' in path:
                path['deltas'] = deltas(path.pop('points'))
            if route['mode'] not in ('krl','mrt','lrt','kai') or path.get('relative'):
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
    # The first station with a code wins, so list the later nodes of the older
    # files first. They hold the platform that the routes use.
    nodes.reverse()
    nodes += osm('ka-tengah-stops.json','node[railway~"^(station|halt)$"](-7.78,108.4,-6.75,109.95);out;')
    for node in nodes:
        tag = node.get('tags',{})
        if tag.get('name')=='Pasirjengkol':
            stations['PJ'] = tag['name'],xy(node['lon'],node['lat'])
        if 'railway:ref' in tag:
            pt = node.get('center',node)
            if tag['railway:ref']=='GMR':
                codes['GMR'] = 'osm:'+str(node['id'])
            stations.setdefault(tag['railway:ref'],(tag['name'],xy(pt['lon'],pt['lat'])))
    for key in list(stops):
        if key.startswith(('ka:','bdg:')):
            del stops[key]
    services = {}
    for number,service,pattern,*beyond in json.loads(Path('tools/gapeka_2026.json').read_text('utf8')):
        row = [pair.split() for pair in pattern.split(',')]
        rid = route_id(service,[k for k,_ in row])
        services.setdefault(rid,[]).append((number,service,row,beyond))
    routing = list(railways(data,stations))
    pieces, tracks = share({rid:points for rid,_,_,points in routing})
    data['tracks'] = [deltas([v for p in piece for v in p]) for piece in pieces]
    for rid,name,order,_ in routing:
        calls = []
        indices = {k:i for i,k in enumerate(order.split())}
        for code in indices:
            label,point = stations[code]
            key = codes.setdefault(code,'bdg:bandung' if code=='BD' else 'ka:'+code)
            stops.setdefault(key,dict(name=label,x=point[0],n=point[1],code=code))
            calls.append((key,point,None))
        points = []
        for i in tracks[rid]:
            part = pieces[i] if i>=0 else pieces[~i][::-1]
            points += part[bool(points):]
        path = path_data(points,calls,ready=True)
        pts = path.pop('points')
        assert sh.LineString(zip(pts[::2],pts[1::2])).is_simple, rid
        path.update(direction=0,shapeId='kai:'+rid,trips=[],tracks=tracks[rid])
        for number,service,row,beyond in services.pop(rid):
            times = schedule(path,indices,row)
            if len(beyond)>1:
                h,m,s = map(int,beyond[1].split(':'))
                edge = h*3600+m*60+s
                # Whole seconds after the last call, or before the first one.
                beyond[1] = (edge-times[-1][2])%86400 if times[-1][0]>times[0][0] else (times[0][1]-edge)%86400
            path['trips'].append([number,'daily',times,service,*beyond])
        print(rid,len(path['trips']),round(sh.LineString(points).length))
        color = {'merak':'#c24738','pangrango':'#308570','bandung':'#ffac38','parahyangan':'#386da9',
                 'garut':'#9e447b','banjar':'#147a86','tegal':'#6b7f1f','cilacap':'#7a5bb0'}.get(rid,'#e66b28')
        routes.insert(next(i for i,r in enumerate(routes) if r['mode']=='tj'),
                      dict(id='kai:'+rid,mode='kai',name=name,color=color,paths=[path]))
    assert not services
    compact(data)
    data['version'] = 5
    FILE.write_bytes(pack(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()))


if __name__=='__main__':
    main()
