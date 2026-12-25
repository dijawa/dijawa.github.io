"""Toll gates, rest areas, traffic lights, level crossings, power lines and
carriage ranks of the regions beyond Jabodetabek.

    python3 -u tools/build_infra_wilayah.py [region ...]

Reads the rendered tiles of each region (assets/metro*/), the train routes in
data/transit.bin.gz and six Overpass extracts of Java and Madura in raw/, which
it fetches when they are missing. Writes data/infra-<region>.bin.gz and the list
src/infra-regions.json with their bounds and counts, and with the rest areas,
where the map must keep trees and houses away from the start. The app only fetches a file
when the camera is near. Jabodetabek keeps data/infrastructure.bin.gz.

The app itself leaves out what stands on a landmark and looks up which trains
use a crossing, so new landmarks or timetables do not need another run.
"""
import gzip, json, math, sys, time
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import requests
import shapely as sh
from build_infrastructure import WIDTH, angle, point, project, tracks
from squeeze import pack, unpack_grades

OUT = Path('src/infra-regions.json')
HOSTS = ('overpass-api.de/api','maps.mail.ru/osm/tools/overpass/api','overpass.private.coffee/api')
QUERIES = {
    'signals':'node["highway"="traffic_signals"]{b};out;',
    'crossing':'node["railway"="level_crossing"]{b};out;',
    'toll':'nwr["barrier"="toll_booth"]{b};out center;',
    'rest':'nwr["highway"~"^(rest_area|services)$"]{b};out center;',
    'works':'way["highway"="construction"]["construction"~"motorway"]{b};out tags geom;',
    'power':'way["power"="line"]{b};out tags geom;',
}
# Horse carriages and pedicabs wait at these places. Which kind belongs where
# is common knowledge, the exact spot along the kerb is an estimate.
JOGJA = [(390700,-178500,5200),(441600,-154000,5200)]            # Yogyakarta and Solo
BIG = [(85400,-81700,16000),(653300,-119000,22000),(396800,-89400,14000),(641300,-198500,12000)]


def ask(query):
    for i in range(40):
        try:
            r = requests.post(f'https://{HOSTS[i%3]}/interpreter',timeout=200,headers={'User-Agent':'diorama-builder'},
                              data={'data':'[out:json][timeout:180];'+query})
            r.raise_for_status()
            assert not r.json().get('remark')
            return r.json()['elements']
        except (requests.RequestException,ValueError,AssertionError) as error:
            print(str(error)[:90],flush=True)
            time.sleep(min(20,3+i))
    sys.exit('Overpass tidak menjawab')


def extract(name):
    path = Path(f'raw/java-{name}.json')
    if not path.exists():
        # The power lines of the whole island are too much for one answer.
        step = .75 if name=='power' else 12
        found = {}
        west = 105
        while west<116.5:
            for o in ask(QUERIES[name].replace('{b}',f'(-9.0,{west},-5.0,{min(west+step,116.5)})')):
                found[o['type'],o['id']] = o
            west += step
        path.write_text(json.dumps({'elements':list(found.values())}))
    return json.loads(path.read_bytes())['elements']


def located(rows):
    for o in rows:
        c = o.get('center',o)
        yield (*project(c['lon'],c['lat']),o.get('tags',{}))


def meta(path):
    raw = gzip.decompress(Path(path).read_bytes())
    end = 4+int.from_bytes(raw[:4],'little')
    return json.loads(raw[4:end]), raw[end:]


def catalogue():
    """Every tile outside of Jabodetabek: region, name, file, bounds, grades, flow."""
    grades = json.load(gzip.open('data/grades.bin.gz'))
    flows = json.load(gzip.open('data/traffic.bin.gz'))
    rows = []
    for r in json.loads(Path('src/regions.json').read_text()):
        if not r.get('overview') or r['id']=='metro':
            continue
        for t in meta(f"data/{r['overview']}.bin.gz")[0]['tiles']:
            name = t['id']
            if r['overview']=='metro' and not name.startswith(r['tiles']):
                continue
            folder = 'metro' if r.get('tiles') else 'metro-'+r['id']
            old = r['overview']=='metro'
            rows.append(dict(region=r['id'],id=name,file=f'assets/{folder}/metro-{name}.bin.gz',bounds=t['bounds'],
                             grades=unpack_grades(grades.get(name,{})) if old else t.get('grades',{}),
                             flow=(flows.get(name,'') if old else t.get('flow',''))))
    return rows


def flip(code):
    return {'+':'-','-':'+','>':'<','<':'>'}.get(code,code)


class Ground:
    """Roads, rails and buildings of one region and the tiles around it."""
    def __init__(self, tiles, region):
        own = [t for t in tiles if t['region']==region]
        boxes = [sh.box(*t['bounds']) for t in own]
        self.tree, self.boxes = sh.STRtree(boxes), boxes
        self.tiles = [t for t in tiles if len(self.tree.query(sh.box(*t['bounds']),'dwithin',30))]
        self.lines, self.cls, self.grades, self.flow, rails, self.places = [],[],[],[],[],[]
        self.blocks = {}
        for t in self.tiles:
            tile, data = meta(t['file'])
            for i,(c,p) in enumerate(tile['roads']):
                if len(p)<4:
                    continue
                line = sh.LineString(zip(p[::2],p[1::2]))
                if c==7:
                    rails.append(line)
                elif c<=5 and line.length>0:
                    self.lines.append(line)
                    self.cls.append(c)
                    self.grades.append(t['grades'].get(str(i)))
                    self.flow.append(t['flow'][i] if i<len(t['flow']) else '.')
            if t['region']==region:
                self.places += tile.get('places',[])
            self.blocks[t['id']] = (tile['x'],tile['y'],np.frombuffer(data,'<i2').reshape(-1,6))
        self.grid, self.rail = sh.STRtree(self.lines), sh.STRtree(rails)
        self.area = sh.STRtree([sh.box(*t['bounds']).buffer(60) for t in self.tiles])

    def nearby(self, p, r):
        return sorted(self.grid.query(p,'dwithin',r),key=lambda i:(self.lines[i].distance(p),i))

    def flat(self, i, p):
        g = self.grades[i]
        if not g:
            return True
        if g[1]:
            return False
        d, knots = self.lines[i].project(p), g[2]
        return all(abs(h)<.3 for j,h in enumerate(knots[1::2])
                   if knots[max(0,2*j-2)]-8<=d<=knots[min(len(knots)-2,2*j+2)]+8)

    def width(self, i):
        g = self.grades[i]
        lanes = abs(g[0]) if g else 0
        return lanes*3.5+(1.5 if lanes==1 else 1) if g else WIDTH[self.cls[i]]

    def built(self, shape):
        """Does the shape touch a building?"""
        c = shape.centroid
        far = max(math.dist((c.x,c.y),q) for q in shape.exterior.coords)
        for k in self.area.query(shape):
            x, y, b = self.blocks[self.tiles[k]['id']]
            if not len(b):
                continue
            u, v = x+b[:,0]/2, y+b[:,1]/2
            near = np.hypot(u-c.x,v-c.y)<far+np.hypot(b[:,2],b[:,3])/8
            for j in np.flatnonzero(near):
                if rect(u[j],v[j],b[j,4]/1000,b[j,2]/8,b[j,3]/8).intersects(shape):
                    return True
        return False

    def paved(self, shape, spare=.8):
        return any(self.lines[i].distance(shape)<WIDTH[self.cls[i]]/2+spare for i in self.grid.query(shape,'dwithin',14)) or \
            len(self.rail.query(shape,'dwithin',4.5))>0

    def free(self, shape):
        return not self.paved(shape) and not self.built(shape)


def rect(x, y, a, w, d):
    c, s = math.cos(a), math.sin(a)
    return sh.Polygon([(x+u*c-v*s,y+u*s+v*c) for u,v in ((-w,-d),(-w,d),(w,d),(w,-d))])


def spaced(rows, x, y, r):
    return all((a-x)**2+(b-y)**2>r*r for a,b,*_ in rows)


def toll_gates(g, booths, works):
    rows, closed = [], 0
    for x,y,_ in booths:
        p = sh.Point(x,y)
        for i in g.nearby(p,36):
            if g.cls[i]>1 or not g.flat(i,p):
                continue
            line = g.lines[i]
            s = line.project(p)
            u, v = point(line.interpolate(s))
            if not spaced(rows,u,v,27):
                break
            # No gate on a road that is still being built or only opens now and then.
            if g.flow[i]=='x' or len(works.query(p,'dwithin',12)):
                closed += 1
                break
            profile = g.grades[i]
            lanes = abs(profile[0]) if profile else 2
            pitch = g.width(i)/lanes if profile else WIDTH[g.cls[i]]*.534
            rows.append([u,v,angle(line,s),lanes,round(pitch,2)])
            break
    return rows, closed


def rest_areas(g, spots):
    rows, missed = [], 0
    for x,y,_ in spots:
        p = sh.Point(x,y)
        roads = [i for i in g.nearby(p,170) if g.cls[i]==0]
        if not roads or not spaced(rows,x,y,300):
            continue
        line = g.lines[roads[0]]
        s = line.project(p)
        found = None
        # The lot has a size of its own. Look for the nearest open ground.
        for step in sorted(range(-180,181,15),key=abs):
            t = s+step
            if not 0<=t<=line.length:
                continue
            q, a = line.interpolate(t), angle(line,t)
            if (x-q.x)*math.sin(a)-(y-q.y)*math.cos(a)>0:
                a += math.pi
            for far in (33,38,46,56,68,82,100):
                u, v = q.x-far*math.sin(a), q.y+far*math.cos(a)
                score = math.hypot(u-x,v-y)
                if score<190 and (found is None or score<found[0]) and g.free(rect(u,v,a,34,22)):
                    found = score, [round(u,1),round(v,1),round(a,4)]
        if found:
            rows.append(found[1])
        else:
            missed += 1
    return rows, missed


def arms_at(g, p):
    arms = []
    for i in g.nearby(p,7):
        if not 1<=g.cls[i]<=4 or not g.flat(i,p):
            continue
        line = g.lines[i]
        s = line.project(p)
        for d in (-1,1):
            if not 0<=s+d*14<=line.length:
                continue
            a = angle(line,s+d*14)+(math.pi if d<0 else 0)
            # On a tight ramp the stop line would lie in the junction itself.
            if any(math.cos(a-b[2])>.8 for b in arms) or line.interpolate(s+d*14).distance(p)<8:
                continue
            flow = g.flow[i] if d>0 else flip(g.flow[i])
            arms.append([*point(line.interpolate(s+d*14)),round(a,4),g.width(i),flow])
    return arms


def signals(g, lights, crossings):
    """A light is often mapped at its stop line. Move it to the junction itself."""
    found = []
    for x,y,_ in lights:
        p = sh.Point(x,y)
        near = [i for i in g.nearby(p,45) if 1<=g.cls[i]<=4 and g.flat(i,p)]
        if not near or g.lines[near[0]].distance(p)>12:
            continue
        spots = {(round(x,1),round(y,1))}
        for k,i in enumerate(near):
            for j in near[k+1:]:
                for q in sh.get_parts(sh.intersection(g.lines[i].buffer(2.2),g.lines[j])):
                    c = q.centroid
                    if c.distance(p)<=45:
                        spots.add((round(c.x,1),round(c.y,1)))
        rows = []
        for u,v in sorted(spots):
            arms = arms_at(g,sh.Point(u,v))
            if arms:
                rows.append((-min(len(arms),4),math.hypot(u-x,v-y),u,v,arms))
        if rows:
            found.append(min(rows,key=lambda r:r[:4]))
    out = []
    # Whole junctions first, a light on a straight road only where none is near.
    for n,_,u,v,arms in sorted(found,key=lambda r:(max(r[0],-4),r[1],r[2],r[3])):
        if spaced(out,u,v,58) and spaced(crossings,u,v,40):
            out.append([u,v,arms])
    return out


def crossings(g, nodes, rails, index):
    out = []
    for x,y,tags in nodes:
        p = sh.Point(x,y)
        choices = []
        tracks = [rails[k] for k in index.query(p,'dwithin',17)]
        if not tracks:
            continue
        for i in g.nearby(p,11):
            if g.cls[i]<2 or not g.flat(i,p):
                continue
            for t in tracks:
                for q in sh.get_parts(g.lines[i].intersection(t)):
                    if q.geom_type!='Point' or q.distance(p)>22:
                        continue
                    a = angle(g.lines[i],g.lines[i].project(q))
                    sin = abs(math.sin(a-angle(t,t.project(q))))
                    if sin>.52:
                        choices.append((q.distance(p),i,q.x,q.y,a,sin))
        if choices:
            _,i,u,v,a,sin = min(choices)
            if spaced(out,u,v,21):
                out.append([round(u,1),round(v,1),a,g.width(i),round(7.5/sin,1),int(tags.get('crossing:barrier')!='no')])
    return out


def ranks(g, region):
    """Kerbs near a square, market or station where a row of carriages fits."""
    out, count = [], defaultdict(int)
    wanted = {'park':0,'station':1,'market':2,'culture':3}
    places = []
    for name,x,z,kind,*_ in g.places:
        n, low = -z, name.lower()
        court = any(math.hypot(x-u,n-v)<r for u,v,r in JOGJA)
        big = any(math.hypot(x-u,n-v)<r for u,v,r in BIG)
        square = 'alun' in low and kind=='park'
        if kind not in wanted or not (square or kind in ('station','market') or court and any(w in low for w in ('keraton','kraton','malioboro','beringharjo'))):
            continue
        places.append((0 if square else wanted[kind],name,x,n,court,big))
    for rank,name,x,n,court,big in sorted(places):
        if big or not spaced(out,x,n,320 if court else 1500):
            continue
        p = sh.Point(x,n)
        done = False
        for i in g.nearby(p,130):
            if not 3<=g.cls[i]<=5 or g.grades[i] or g.lines[i].length<34:
                continue
            line, w = g.lines[i], WIDTH[g.cls[i]]
            at = line.project(p)
            for s in sorted((at+d for d in range(-60,61,12)),key=lambda s:abs(s-at)):
                if not 15<=s<=line.length-15:
                    continue
                q, a = line.interpolate(s), angle(line,s)
                straight = abs(math.sin(angle(line,s-11)-angle(line,s+11)))<.12
                for side in (-1,1):
                    # Parked just off the asphalt, facing the way the traffic goes.
                    b = a if side<0 else a+math.pi
                    off = w/2+1.45
                    u, v = q.x-off*math.sin(b), q.y+off*math.cos(b)
                    if straight and g.free_kerb(rect(u,v,b,10.5,1.1),i):
                        kind = 'court' if court else 'town'
                        out.append([round(u,1),round(v,1),round(b%(2*math.pi),4),int(court)])
                        count[kind] += 1
                        done = True
                        break
                if done:
                    break
            if done:
                break
    return out


def free_kerb(self, shape, own):
    for i in self.grid.query(shape,'dwithin',14):
        if self.lines[i].distance(shape)<WIDTH[self.cls[i]]/2+(.2 if i==own else .8):
            return False
    return not len(self.rail.query(shape,'dwithin',5)) and not self.built(shape)


Ground.free_kerb = free_kerb


def voltage(tags):
    values = [int(v) for v in tags.get('voltage','').replace(',',';').split(';') if v.strip().isdigit()]
    return max(values,default=0)


def power_lines(rows):
    """Polylines [high, x, n, ...] in metres, each span once, without the base map."""
    seen, out = set(), []
    for way in rows:
        kv = voltage(way['tags'])
        if 0<kv<66000 or way['tags'].get('location')=='underground':
            continue
        pts = []
        for q in way['geometry']:
            p = tuple(map(round,project(q['lon'],q['lat'])))
            if not pts or math.dist(pts[-1],p)>=45:
                pts.append(p)
        run = []
        for a,b in zip(pts,pts[1:]):
            # These boxes and lengths are what build_infrastructure.py keeps.
            base = max(abs(a[0]),abs(b[0]))<=54000 and min(a[1],b[1])>=-65500 and max(a[1],b[1])<=15500
            key = tuple(sorted((a,b)))
            if base or key in seen or math.dist(a,b)>1300:
                if len(run)>1:
                    out.append([int(kv>=400000),run])
                run = []
                continue
            seen.add(key)
            run = run or [a]
            run.append(b)
        if len(run)>1:
            out.append([int(kv>=400000),run])
    return out


def stand(g, x, y, high):
    """Move a tower off the drawn road or roof beside it, 18 metres at most."""
    r = 4.7 if high else 3.1
    for far in (0,3,6,9,12,15,18):
        for k in range(1 if not far else 12):
            u, v = round(x+far*math.cos(k*math.pi/6)), round(y+far*math.sin(k*math.pi/6))
            if g.free(sh.box(u-r,v-r,u+r,v+r)):
                return u, v
    return x, y


def delta(values, scale):
    whole = [round(v*scale) for v in values]
    return [b-a for a,b in zip([0]+whole,whole)]


def compact(out):
    """Columns of whole numbers: decimetres and thousandths of a radian."""
    def places(rows):
        return [delta([r[0] for r in rows],10),delta([r[1] for r in rows],10)]
    data = dict(version=1)
    for kind,scales in (('toll',(1000,1,100)),('cross',(1000,10,10,1)),('ranks',(1000,1))):
        rows = sorted(out[kind],key=lambda r:(r[0]//2000,r[1]))
        data[kind] = places(rows)+[[round(r[i+2]*k) for r in rows] for i,k in enumerate(scales)]
    rows = sorted(out['signals'],key=lambda r:(r[0]//2000,r[1]))
    arms = [(a,r) for r in rows for a in r[2]]
    data['signals'] = places(rows)+[[len(r[2]) for r in rows],
        [round((a[0]-r[0])*10) for a,r in arms],[round((a[1]-r[1])*10) for a,r in arms],
        [round(a[2]*1000) for a,_ in arms],[round(a[3]*10) for a,_ in arms],''.join(a[4] for a,_ in arms)]
    lines = sorted(out['power'],key=lambda r:(r[0],r[1]))
    data['power'] = [[h for h,_ in lines],[len(p) for _,p in lines],
                     delta([q[0] for _,p in lines for q in p],1),delta([q[1] for _,p in lines for q in p],1)]
    return data


def region_job(job):
    region, tiles, data = job
    g = Ground(tiles,region)
    works = sh.STRtree([sh.LineString(p) for p in data['works']])
    rails = [sh.LineString(p) for p in data['rails']]
    index = sh.STRtree(rails)
    def mine(rows):
        return [r for r in rows if len(g.tree.query(sh.Point(r[:2]),'dwithin',5))]
    out = {}
    out['toll'], closed = toll_gates(g,mine(data['toll']),works)
    out['rest'], missed = rest_areas(g,mine(data['rest']))
    out['cross'] = crossings(g,mine(data['crossing']),rails,index)
    out['signals'] = signals(g,mine(data['signals']),out['cross'])
    out['ranks'] = ranks(g,region)
    moved, power, shifted = {}, [], 0
    for high,run in data['power']:
        pts = []
        for p in run:
            if p not in moved:
                moved[p] = stand(g,*p,high)
            pts.append(moved[p])
        power.append([high,pts])
    out['power'] = power
    note = dict(closed=closed,missed=missed,shifted=sum(k!=v for k,v in moved.items()),
                stuck=sum(k==v and not g.free(sh.box(k[0]-3,k[1]-3,k[0]+3,k[1]+3)) for k,v in moved.items()))
    return region, out, note


def near(rows, others, r):
    if not others:
        return rows
    tree = sh.STRtree([sh.Point(o[:2]) for o in others])
    return [p for p in rows if not len(tree.query(sh.Point(p[:2]),'dwithin',r))]


def main(names):
    tiles = catalogue()
    found = {k:extract(k) for k in QUERIES}
    points = {k:list(located(found[k])) for k in ('signals','crossing','toll','rest')}
    works = [[project(q['lon'],q['lat']) for q in w['geometry']] for w in found['works']]
    seen, rails = set(), []
    for route,_,line in tracks():
        for a,b in zip(line.coords,line.coords[1:]):
            key = (round(a[0]),round(a[1]),round(b[0]),round(b[1]))
            if a!=b and key not in seen and key[2:]+key[:2] not in seen:
                seen.add(key)
                rails.append((a,b))
    # A span belongs to the region with the nearest tile.
    boxes = sh.STRtree([sh.box(*t['bounds']) for t in tiles])
    split = defaultdict(list)
    for high,run in power_lines(found['power']):
        part, owner = [], None
        for a,b in zip(run,run[1:]):
            m = sh.Point((a[0]+b[0])/2,(a[1]+b[1])/2)
            k = boxes.query_nearest(m,max_distance=2500,all_matches=False)
            here = tiles[k[0]]['region'] if len(k) else None
            if here!=owner:
                if owner and len(part)>1:
                    split[owner].append((high,part))
                part, owner = [a], here
            part.append(b)
        if owner and len(part)>1:
            split[owner].append((high,part))
    regions = list(dict.fromkeys(t['region'] for t in tiles))
    jobs = []
    for r in regions:
        if names and r not in names:
            continue
        own = [t['bounds'] for t in tiles if t['region']==r]
        w,s,e,n = min(b[0] for b in own)-200,min(b[1] for b in own)-200,max(b[2] for b in own)+200,max(b[3] for b in own)+200
        inside = lambda p:w<p[0]<e and s<p[1]<n
        close = [t for t in tiles if t['bounds'][0]<e and t['bounds'][2]>w and t['bounds'][1]<n and t['bounds'][3]>s]
        jobs.append((r,close,dict({k:[p for p in v if inside(p)] for k,v in points.items()},
            works=[p for p in works if inside(p[0])],rails=[p for p in rails if inside(p[0])],power=split[r])))
    old = json.load(gzip.open('data/infrastructure.bin.gz'))
    before = {k:list(old[k]) for k in ('toll','cross','signals')}
    before['rest'], before['ranks'] = [r for r in old['lots'] if r[3]=='rest'], []
    gap = dict(toll=27,cross=30,signals=60,rest=300,ranks=300)
    index = {r['id']:r for r in json.loads(OUT.read_text())} if OUT.exists() else {}
    total = 0
    with ProcessPoolExecutor(3,max_tasks_per_child=1) as pool:
        for region,out,note in pool.map(region_job,jobs):
            for k,r in gap.items():
                out[k] = near(out[k],before[k],r)
                before[k] += out[k]
            spots = [r[:2] for k in gap for r in out[k]]+[q for _,p in out['power'] for q in p]
            counts = dict(toll=len(out['toll']),rest=len(out['rest']),signals=len(out['signals']),
                          junctions=sum(len(r[2])>2 for r in out['signals']),cross=len(out['cross']),
                          towers=len({q for _,p in out['power'] for q in p}),ranks=len(out['ranks']))
            path = Path(f'data/infra-{region}.bin.gz')
            index.pop(region,None)
            if not spots:
                path.unlink(missing_ok=True)
                print(region,'kosong',flush=True)
                continue
            path.write_bytes(pack(json.dumps(compact(out),separators=(',',':')).encode()))
            total += path.stat().st_size
            xs, ns = zip(*spots)
            index[region] = dict(id=region,bounds=[math.floor(min(xs)),math.floor(min(ns)),math.ceil(max(xs)),math.ceil(max(ns))],counts=counts,rest=out['rest'])
            print(region,counts,note,path.stat().st_size,flush=True)
    rows = [index[r] for r in regions if r in index]
    OUT.write_text('[\n'+',\n'.join('  '+json.dumps(r) for r in rows)+'\n]\n')
    print('byte',total)


if __name__=='__main__':
    main(sys.argv[1:])
