"""Add the Whoosh high-speed line and the Bandung local train to the network.

    python3 tools/build_whoosh.py

Needs raw/bandung/{whoosh,rel,stasiun}.json, all from Overpass. Can be repeated.
There is no public feed with all departures. The trains below leave every half
hour between the first and last published ones, 62 a day. One in four calls at
Karawang.
tools/bandung_local.json holds the 38 local trains of the working timetable of
1 February 2025, as copied by keretaapikita.com: number, then name, arrival and
departure of each stop. Some small stops have no time there.
"""
import gzip, json, math
from pathlib import Path
import shapely as sh
from bandung_area import RAW, tracks
from build_transit import graph, path_data, xy

STOPS = [('Halim',-6.24564,106.88449),('Karawang',-6.36468,107.21899),
         ('Padalarang',-6.84227,107.49691),('Tegalluar Summarecon',-6.96381,107.7147)]
LOCAL = [('Padalarang',-6.84227,107.49691),('Gadobangkong',-6.86467,107.5152),('Cimahi',-6.88588,107.53604),
         ('Cimindi',-6.89611,107.56116),('Andir',-6.90829,107.57964),('Ciroyom',-6.91401,107.59031),
         ('Bandung',-6.91426,107.60212),('Cikudapateuh',-6.9188,107.62605),('Kiaracondong',-6.92475,107.64628),
         ('Gedebage',-6.94083,107.68979),('Cimekar',-6.94896,107.71219),('Rancaekek',-6.96488,107.75596),
         ('Haurpugur',-6.98055,107.79917),('Cicalengka',-6.98143,107.83259)]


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


def local(path):
    at = [c[1] for c in path['calls']]
    index = {name:i for i,(name,_,_) in enumerate(LOCAL)}
    clock = lambda t: int(t[:2])*3600+int(t[3:])*60 if t else None
    rows = []
    for number,stops in json.loads(Path('tools/bandung_local.json').read_text()):
        calls = [[index[n],clock(a) or clock(d),clock(d) or clock(a)] for n,a,d in stops]
        for i,c in enumerate(calls):
            if c[1] is None:
                # Half a minute at a stop without a time, placed by distance.
                (p,_,t),(q,u,_) = calls[i-1],next(x for x in calls[i:] if x[1] is not None)
                mid = t+(u-t)*(at[c[0]]-at[p])/(at[q]-at[p])
                c[1:] = [round(mid-15),round(mid+15)]
        rows.append([number,'daily',calls])
    return rows


def main():
    file = Path('data/transit.bin.gz')
    data = json.loads(gzip.decompress(file.read_bytes()))
    data['routes'] = [r for r in data['routes'] if r['id'] not in ('whoosh:jb','kai:bandung')]
    data['stops'] = {k:v for k,v in data['stops'].items() if not k.startswith(('whoosh:','bdg:'))}

    def add(rid, mode, name, color, prefix, stations, points, **extra):
        line = sh.LineString(points)
        order = []
        for label,lat,lon in stations:
            p = line.interpolate(line.project(sh.Point(xy(lon,lat))))
            key = prefix+label.split()[0].lower()
            data['stops'][key] = dict(name=label,x=round(p.x,1),n=round(p.y,1),code=None)
            order.append((key,(p.x,p.y),None))
        path = path_data(points,order)
        path.update(direction=0,shapeId=rid,**extra)
        data['routes'].insert(next(i for i,r in enumerate(data['routes']) if r['mode']=='tj'),
                              dict(id=rid,mode=mode,name=name,color=color,paths=[path]))
        print(rid,round(line.length),len(path['points'])//2,[c[:2] for c in path['calls']])

    fast = [dict(tags=t,geometry=g) for t,g in tracks()]
    rows = json.loads((RAW/'whoosh.json').read_text())['elements']
    points = walk([r for r in rows if not r['tags'].get('service')],STOPS)
    add('whoosh:jb','whoosh','Halim – Tegalluar','#d0202e','whoosh:',STOPS,
        centre(points,[r['geometry'] for r in fast if not r['tags'].get('service')]),trips=trips())
    ways = [r for r in json.loads((RAW/'rel.json').read_text())['elements']
            if r['tags'].get('highspeed')!='yes' and 'Cepat' not in r['tags'].get('name','')]
    add('kai:bandung','kai','Commuter Line Bandung Raya','#ffac38','bdg:',LOCAL,walk(ways,LOCAL))
    path = next(r for r in data['routes'] if r['id']=='kai:bandung')['paths'][0]
    path['trips'] = local(path)
    file.write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))


if __name__=='__main__':
    main()
