"""Add the Whoosh high-speed line to the scheduled transit network.

    python3 tools/build_whoosh.py

Fetches raw/bandung/whoosh.json from Overpass as needed.
There is no public feed with all departures. The trains below leave every half
hour between the first and last published ones, 62 a day. One in four calls at
Karawang.
See build_kereta.py for the conventional lines.
"""
import gzip, json, math
from pathlib import Path
import shapely as sh
from build_transit import CACHE, graph, meters, osm, path_data, xy

STOPS = [('Halim',-6.24564,106.88449),('Karawang',-6.36468,107.21899),
         ('Padalarang',-6.84227,107.49691),('Tegalluar Summarecon',-6.96381,107.7147)]


def walk(ways, stations):
    """Follow the rails from station to station."""
    segment = graph(ways,'rail')
    points = []
    for (_,a,b),(_,c,d) in zip(stations,stations[1:]):
        part = segment(xy(b,a),xy(d,c))
        points += part[1:] if points else part
    return points


def centre(points, lines):
    """Move a path from one of the two tracks to the middle between them."""
    line = sh.LineString(points)
    tree = sh.STRtree(lines)
    rows = []
    for s in range(0,int(line.length)+1,20):
        p, q = line.interpolate(s), line.interpolate(min(s+2,line.length))
        o = line.interpolate(max(0,s-2))
        size = math.hypot(q.x-o.x,q.y-o.y) or 1
        nx, ny = -(q.y-o.y)/size, (q.x-o.x)/size
        across = sh.LineString([(p.x-nx*7,p.y-ny*7),(p.x+nx*7,p.y+ny*7)])
        hits = [(h.x-p.x)*nx+(h.y-p.y)*ny for i in tree.query(across,'intersects')
                for h in sh.get_parts(lines[i].intersection(across)) if h.geom_type=='Point']
        rows.append((p.x,p.y,nx,ny,(min(hits)+max(hits))/2 if hits else 0))
    # The shift changes slowly, also where the shortest path switches tracks.
    result = []
    for i,(x,y,nx,ny,_) in enumerate(rows):
        near = [r[4] for r in rows[max(0,i-6):i+7]]
        shift = sum(near)/len(near)
        result.append((x+nx*shift,y+ny*shift))
    # Room for a whole train beyond the outer platforms.
    def longer(a, b):
        size = math.dist(a,b)/170
        return b[0]+(b[0]-a[0])/size, b[1]+(b[1]-a[1])/size
    return [longer(result[8],result[0]),*result,longer(result[-9],result[-1])]


def trips():
    rows = []
    for i in range(31):
        call = i%4==1
        for back,first in ((0,6*3600+25*60),(1,6*3600+5*60)):
            t = first+i*1800
            # Minutes from the first station: arrival, departure.
            plan = [(0,0,0),(1,13,15),(2,31,33),(3,48,48)] if call else [(0,0,0),(2,28,30),(3,45,45)]
            if back:
                plan = [(3,0,0),(2,16,18),(1,33,35),(0,49,49)] if call else [(3,0,0),(2,16,18),(0,46,46)]
            rows.append([f'G{1100+i*2+back}','daily',[[k,t+a*60,t+d*60] for k,a,d in plan]])
    return rows


def add_whoosh(data):
    (CACHE/'bandung').mkdir(exist_ok=True)
    rows = osm('bandung/whoosh.json','way[railway=rail][highspeed=yes](-7.1,106.8,-6.2,107.8);out tags geom;')
    ways = [r for r in rows if not r['tags'].get('service')]
    lines = [sh.LineString([meters(p['lon'],p['lat']) for p in r['geometry']]) for r in ways]
    points = centre(walk(ways,STOPS),lines)
    line = sh.LineString(points)
    order = []
    for label,lat,lon in STOPS:
        p = line.interpolate(line.project(sh.Point(xy(lon,lat))))
        key = 'whoosh:'+label.split()[0].lower()
        data['stops'][key] = dict(name=label,x=round(p.x,1),n=round(p.y,1),code=None)
        order.append((key,(p.x,p.y),None))
    path = path_data(points,order)
    path.update(direction=0,shapeId='whoosh:jb',trips=trips())
    data['routes'].insert(next(i for i,r in enumerate(data['routes']) if r['mode'] in ('kai','tj')),
                          dict(id='whoosh:jb',mode='whoosh',name='Halim – Tegalluar',color='#d0202e',paths=[path]))
    print('whoosh:jb',round(line.length),len(path['points'])//2)


if __name__=='__main__':
    file = Path('data/transit.bin.gz')
    data = json.loads(gzip.decompress(file.read_bytes()))
    data['routes'] = [r for r in data['routes'] if r['id']!='whoosh:jb']
    data['stops'] = {k:v for k,v in data['stops'].items() if not k.startswith('whoosh:')}
    add_whoosh(data)
    file.write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
