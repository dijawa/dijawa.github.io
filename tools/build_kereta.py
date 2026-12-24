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
    'surabaya': '(-7.72,111.47,-6.95,112.91)',
    'kediri': '(-8.14,111.86,-7.60,112.15)',
    'blitar': '(-8.21,112.09,-8.01,112.60)',
    'malang': '(-8.18,112.54,-7.58,112.82)',
    'pasuruan': '(-7.8,112.79,-7.57,113.18)',
    'probolinggo': '(-8.06,113.1,-7.66,113.32)',
    'lumajang': '(-8.25,113.19,-8.01,113.53)',
    'jember': '(-8.28,113.42,-8.08,113.96)',
    'madiun': '(-7.75,111.0,-7.28,112.35)',
    'jateng': '(-8.05,109.4,-6.6,111.75)',
}
WEST = 'RK JBU CT CKL WLT SG KRA TOJ CLG KEN MER'
SOUTH = 'BOP BTT CS MSG CGB CCR PRK CBD KE CSA SI'
LOCAL = 'PWK CA SUT PLD CD RH MSI SKT CLE PDL GK CMI CMD CIR BD CTH KAC GDB CMK RCK HRP CCL'
EAST = ' JNG BKS CKR KW CKP PGB HGL TIS JTB AWN '
HILLS = 'PWK RH MSI SKT CLE PDL CMI BD KAC RCK NG LL KRAI CB WB BMW CPD CAW RJP IH TSM AW MNJ CI BJG KNP BJR'
SOUTHEAST = ' LN MLW CPI SDR GDM KWG JRL MA KYA'
NORTH = 'CN CNP BBK LOS TGN BB TG PML CO PK BTG PLB WLR KBD KLN MKG JRK SMC SMT ATA BBG'
CEPU = ' GUB KGT SDI NBO KNN RBG CU BJ BBT LMG SBI'
GUNDIH = ' KEJ PDS TW KSO GD SUM SLM'
MADIUN = ' WK KG NGW GG MAG MN BBD CRB SRD BGR NJ SKM BRN KTS'
KEDIRI = ' PWA PPR MGN SS KD NDL KRS NJG TA SBL NT RJ BL GRM TAL WG KSB PGJ SBP NB KPN PSI MLK ML'
JOGJA = ' KYA SPH GB KA KM KWN PRB BTH KTA JN WJ KDG WT YK LPN MGW BBN SWT KT CE DL GW PWS SLO SK PL SR KDB'+MADIUN
FILE = Path('data/transit.bin.gz')


def border(line, region):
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

    jateng = segment('tengah','jateng')
    surabaya = segment('madiun','surabaya')
    pasarturi = walk(surabaya,'CU BJ BBT LMG SBI')[1:]
    madiun = segment('madiun')
    to_kertosono = walk(jateng,'SR KDB WK')[1:] + walk(madiun,'WK MN KTS')[1:]
    east_java = segment('kediri','blitar','malang','pasuruan','surabaya')
    via_kediri = walk(east_java,'KTS KD TA BL WG KPN ML')
    via_jombang = walk(surabaya,'KTS JG MR TRK KRN WO SGU SB')
    calls = ' JG MR TRK KDN KRN BH SPJ WO SGU SB'

    def through(rid, name, codes, points):
        yield rid, name+' – Surabaya', codes+calls, points+via_jombang[1:]
        if rid in ('banjar','gambir-selatan','senen-selatan'):
            yield rid+'-kediri', name+' – Kediri – Blitar – Malang', codes+KEDIRI, points+via_kediri[1:]

    jogja = walk(jateng,'KYA GB KTA WT YK LPN KT PWS SLO SK SR')[1:]
    leave = jogja + to_kertosono
    ridge = walk(city,'BD CCL') + walk(priangan,'CCL BJR')[1:]
    south = walk(tengah,'BJR KYA')[1:]
    yield from through('banjar', 'Bandung – Yogyakarta – Solo – Madiun – Kertosono', 'BD KAC RCK NG LL KRAI CB WB BMW CPD CAW RJP IH TSM AW MNJ CI BJG KNP BJR'+SOUTHEAST+JOGJA[4:], (
        ridge + south + leave))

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
    west = walk(east,'CN TG')
    north = walk(jateng,'TG PK BTG WLR SMC SMT')[1:]
    # Brumbung and Gundih lie on a branch, off the through track.
    cepu = walk(jateng,'SMT NBO RBG CU')[1:] + pasarturi
    # The line from Gundih forks before Solo Balapan. Trains to the east pass
    # the station, the others come in on its northern track.
    stations = {**stations,'north':('',(441180.,-152010.))}
    gundih = walk(jateng,'SMT KEJ SUM SK SR')[1:] + to_kertosono
    middle = walk(east,'CN PWT KYA')[1:] + leave
    for start,name,code,track in [('gambir','Gambir','GMR',gambir),('senen','Pasar Senen','PSE',senen)]:
        yield start, name+' – Semarang – Cepu – Surabaya Pasarturi', code+EAST+NORTH+CEPU, track+coast+west[1:]+north+cepu
        yield start+'-gundih', name+' – Semarang – Solo – Kediri – Malang', (
            code+EAST+NORTH+GUNDIH+' SK PL SR KDB'+MADIUN+KEDIRI), track+coast+west[1:]+north+gundih+via_kediri[1:]
        yield from through(start+'-selatan', name+' – Yogyakarta – Solo – Madiun – Kertosono', (
            code+EAST+'CN CNP CLD KGG PPK BMA PWT KBS'+JOGJA), track+coast+middle)
    yield 'cepu', 'Cirebon – Semarang – Cepu – Surabaya Pasarturi', NORTH+CEPU, west+north+cepu
    yield 'gundih', 'Cirebon – Semarang – Solo', NORTH+GUNDIH+' SLO', west+north+walk(jateng,'SMT KEJ SUM north')[1:]
    yield 'tegal', 'Tegal – Purwokerto – Yogyakarta – Solo', 'TG SLW PPK BMA PWT KBS'+JOGJA, (
        walk(tengah,'TG SLW PWT KYA') + leave)
    yield from through('cilacap', 'Cilacap – Yogyakarta – Solo – Madiun – Kertosono', 'CP GM KH MA SKP'+JOGJA, walk(tengah,'CP KYA') + leave)
    yield from through('solo', 'Yogyakarta – Solo – Madiun – Kertosono', JOGJA[JOGJA.index('KTA'):], walk(jateng,'KTA WT YK LPN KT PWS SLO SK SR') + to_kertosono)
    # Jenggala takes different lines on its way to and from Mojokerto.
    yield 'tarik', 'Jenggala · Mojokerto – Tarik – Sidoarjo – Pasarturi', (
        'MR TRK TLN SDA GDG WR WO SGU SBI'), walk(surabaya,'MR TRK TLN SDA WO SGU SBI')
    yield 'krian', 'Jenggala · Pasarturi – Krian – Mojokerto', (
        'SBI SGU WO SPJ BH KRN KDN TRK MR'), walk(surabaya,'SBI SGU WO KRN TRK MR')
    # Dhoho and Penataran change numbers and reverse at Kertosono.
    yield 'jombang', 'Dhoho / Penataran · Kertosono – Jombang – Surabaya Kota', (
        'KTS SMB JG PTR SBO CRM MR TRK KDN KRN BH SPJ WO SGU SB'), via_jombang
    yield 'malang', 'Dhoho / Penataran · Kertosono – Kediri – Blitar – Malang – Surabaya Kota', (
        'KTS'+KEDIRI+' BMG SGS LW WN BG PR TGA SDA GDG WR WO SGU SB'), (
        via_kediri + walk(east_java,'ML LW BG PR SDA WO SGU SB')[1:])
    tapal_kuda = segment('pasuruan','probolinggo','lumajang','jember')
    coast = walk(east_java,'SGU WO SDA PR BG PS') + walk(tapal_kuda,'PS PB')[1:]
    trunk = ' SGU WO WR GDG SDA TGA PR BG PS RO GI BYM PB'
    kota = walk(east_java,'SB SGU')[:-1]
    yield 'supas', 'Supas · Surabaya Kota – Pasuruan – Probolinggo', 'SB'+trunk, kota+coast
    tail = border(sh.LineString(walk(tapal_kuda,'KLT KBR')),'jember')
    track = coast + walk(tapal_kuda,'PB LMJ JR KLT')[1:] + tail[1:]
    order = trunk+' LEC MLS RN LMJ RDA JTR TGL BSS RBP MI JR AJ KTK KLT'
    yield 'jember', 'Surabaya Kota – Jember – arah Ketapang', 'SB'+order, kota+track
    yield 'pandalungan', 'Surabaya Pasarturi – Jember – arah Ketapang', 'SBI'+order, (
        walk(surabaya,'SBI SGU')[:-1]+track)
    yield 'palur', 'KRL Yogyakarta – Palur', JOGJA[JOGJA.index('YK'):JOGJA.index(' SR')], walk(jateng,'YK LPN KT PWS SLO SK PL')
    yield 'prameks', 'Prameks · Kebumen – Kutoarjo – Yogyakarta', JOGJA[JOGJA.index('KM'):JOGJA.index(' LPN')], walk(jateng,'KM KTA WT YK')
    yield 'yia', 'KA Bandara YIA · Yogyakarta', 'YK WT YIA', walk(jateng,'YK WT YIA')
    yield 'smo', 'KA Bandara Adi Soemarmo · Solo Balapan', 'SMO KDO SLO', [
        # Change tracks in Kadipiro over a longer stretch than on the map.
        p for p in walk(jateng,'SMO north') if abs(p[0]-440783)+abs(p[1]+149210)>90]
    yield 'wonogiri', 'Batara Kresna · Purwosari – Wonogiri', 'PWS STA SKH PNT WNG', walk(jateng,'PWS STA SKH WNG')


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
    if service=='CL Jenggala':
        return 'tarik' if 'SDA' in codes else 'krian'
    if service=='CL Supas':
        return 'supas'
    if service in ('CL Penataran','CL Dhoho'):
        return 'jombang' if 'JG' in codes else 'malang'
    own = {'KRL Yogyakarta':'palur','Prameks':'prameks','Bandara YIA':'yia','Batara Kresna':'wonogiri'}
    if service in own:
        return own[service]
    codes = set(codes)
    if 'JR' in codes:
        return 'pandalungan' if 'SBI' in codes else 'jember'
    if service=='Bandara SMO':
        # These trains reverse in Solo Balapan, so they are two runs there.
        return 'smo' if 'SMO' in codes else 'solo'
    if codes & {'CP','GM'}:
        return 'cilacap'
    if codes & {'BJR','TSM'}:
        return ('gambir-priangan' if 'GMR' in codes else 'senen-priangan') if codes & {'GMR','PSE'} else 'banjar'
    if 'TG' in codes and codes & {'SLW','PPK','PWT'} or 'SLW' in codes:
        return 'tegal'
    city = 'gambir' if 'GMR' in codes else 'senen' if codes & {'PSE','CKP','PGB','HGL','JTB'} else ''
    solo = codes & {'SLO','SK','PWS','SR'}
    if codes & {'PWT','PPK','BMA','KYA','YK','LPN','KTA','CLD','KGG'}:
        return 'solo' if not city and not codes & {'CN','PWT','KYA','KM','GB'} else (city or 'senen')+'-selatan'
    line = 'gundih' if solo or codes & {'KEJ','GD','TW'} else ''
    return '-'.join(filter(None,(city,line))) if city else line or 'cepu'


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
    nodes += osm('ka-jateng-stops.json','node[railway~"^(station|halt)$"](-8.05,109.4,-6.6,111.75);out;')
    nodes += osm('ka-madiun-stops.json','node[railway~"^(station|halt)$"]'+BOUNDS['madiun']+';out;')
    for i,bounds in enumerate(['(-7.31,112.49,-7.10,112.82)','(-7.65,112.2,-7.30,112.81)']):
        nodes += osm(f'ka-surabaya-stops-{i}.json','node[railway=station]'+bounds+';out;')
    nodes += osm('ka-malang-stops.json','node[railway~"^(station|halt)$"](-8.25,111.92,-7.56,113.18);out;')
    nodes += osm('ka-ta-stops.json','node[railway=station]'+BOUNDS['kediri']+';out;')
    nodes += osm('ka-jember-stops.json','node[railway~"^(station|halt)$"](-8.3,113.12,-7.68,113.99);out;')
    # OSM station points from the same z14 vector tiles as the scenery.
    stations.update(BJ=('Bojonegoro',xy(111.886579,-7.164395)),
                    BBT=('Babat',xy(112.168876,-7.106301)),
                    LMG=('Lamongan',xy(112.420226,-7.112439)))
    for node in nodes:
        tag = node.get('tags',{})
        if tag.get('name')=='Rejotangan':
            stations['RJ'] = tag['name'],xy(node['lon'],node['lat'])
        if tag.get('name') in ('Pasirjengkol','Kadipiro') and 'railway:ref' not in tag:
            stations['PJ' if tag['name']=='Pasirjengkol' else 'KDO'] = tag['name'],xy(node['lon'],node['lat'])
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
        if 'KD' in dict(row) and rid not in ('malang','gambir-gundih','senen-gundih'):
            rid += '-kediri'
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
                 'garut':'#9e447b','banjar':'#147a86','tegal':'#6b7f1f','cilacap':'#7a5bb0',
                 'cepu':'#a4582c','gundih':'#4a7d8c','solo':'#8a4f7d','palur':'#d8262f','prameks':'#2f8f4e',
                 'yia':'#0f8fb3','smo':'#3b6fc4','wonogiri':'#b8861b'}.get(rid,'#e66b28')
        routes.insert(next(i for i,r in enumerate(routes) if r['mode']=='tj'),
                      dict(id='kai:'+rid,mode='kai',name=name,color=color,paths=[path]))
    assert not services
    compact(data)
    data['version'] = 5
    FILE.write_bytes(pack(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()))


if __name__=='__main__':
    main()
