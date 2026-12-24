"""Add Greater Bandung and the Whoosh corridor to the regional tiles.

    python3 tools/build_bandung.py

Needs raw/bandung/whoosh.json (see bandung_area.py) and raw/adm2.json. The new
tiles are called bd*, all others keep their files, apart from the few that the
high-speed line crosses. Running this again gives the same tiles.
"""
import gzip, json, struct
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import mercantile
import numpy as np
import shapely as sh
import shapely.affinity
from shapely.geometry import box
import build_metro as metro
import build_grades as grades
import build_traffic as traffic
from bandung_area import NAMES, areas, region, tracks
from region_tiles import parts, points, scenery
from build_places import tile_places
from walkways import walkways

# Tangkuban Parahu, an upturned boat: centre and half axes. Same as in src/hills.js.
VOLCANO = sh.affinity.scale(sh.Point(85700,-63700).buffer(1),3500,2050)
LINE = sh.union_all([g for _,g in tracks()])
sh.prepare(LINE)


def hills():
    """The tunnels outside Jakarta, as [half width, height, centre line]."""
    tubes = sh.union_all([g.buffer(14) for t,g in tracks() if t.get('tunnel')])
    rows = []
    for p in sorted(sh.get_parts(tubes),key=lambda p:p.centroid.x):
        if p.centroid.x<20000:
            continue                        # under the toll road at Halim
        ways = [g for t,g in tracks() if t.get('tunnel') and p.intersects(g)]
        # One of the two tracks, moved to the middle.
        line = max(sh.get_parts(sh.line_merge(sh.union_all(ways))),key=lambda g:g.length)
        length = line.length
        middle = []
        for s in np.linspace(0,length,max(4,round(length/160))):
            at = line.interpolate(s)
            other = [g.interpolate(g.project(at)) for g in ways]
            near = [q for q in other if q.distance(at)<30]
            middle += [round(sum(q.x for q in near)/len(near),1),round(sum(q.y for q in near)/len(near),1)]
        rows.append([round(min(420,130+length*.12)),round(min(150,34+length*.045)),middle])
    return rows


def ground(rows):
    return sh.union_all([VOLCANO,*(sh.LineString(list(zip(l[::2],l[1::2]))).buffer(w*.86,cap_style='flat') for w,_,l in rows)])


def boxes(data, item):
    b = np.frombuffer(bytes(data),'<i2').reshape(-1,6)
    c, s = np.cos(b[:,4]/1000), np.sin(b[:,4]/1000)
    x, y = item['x']+b[:,0]/2, item['y']+b[:,1]/2
    u, v = b[:,2]/8, b[:,3]/8
    corner = lambda i,j: np.stack([x+i*u*c-j*v*s,y+i*u*s+j*v*c],-1)
    return b, sh.polygons(np.stack([corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)],1))


def clear(item, data, hill=None):
    """Drop the high-speed rails, drawn elsewhere, and all that stood in their way."""
    keep, roads = [], []
    for i,(cls,pts) in enumerate(item['roads']):
        g = sh.LineString(list(zip(pts[::2],pts[1::2])))
        if cls==7 and all(LINE.distance(sh.Point(p))<9 for p in (g.coords[0],g.interpolate(g.length/2),g.coords[-1])):
            continue
        if hill is not None and hill.intersects(g):
            for k,q in enumerate(parts(g.difference(hill),'LineString')):
                if q.length>12:
                    keep.append(None)
                    roads.append([cls,points(q.coords)])
            continue
        keep.append(i)
        roads.append([cls,pts])
    item['roads'] = roads
    if item['count']:
        b, shapes = boxes(data,item)
        lost = sh.dwithin(shapes,LINE,6.5)
        if hill is not None:
            lost |= sh.intersects(shapes,hill)
        data = b[~lost].tobytes()
        item['count'] = int((~lost).sum())
    return item, data, keep


def tile(job):
    t, clip, rows = job
    path = metro.CACHE/('%s-%s-%s.pbf'%t)
    if not path.exists():
        path = Path('raw/dki')/path.name
    item, data = scenery(t,clip,path.read_bytes())
    area = ground(rows).intersection(clip.buffer(50))
    item, data, _ = clear(item,data,None if area.is_empty else area)
    places = []
    for name,x,z,kind,rank in tile_places([path]):
        if len(name)<3 or not clip.covers(sh.Point(x,-z)):
            continue
        if any(p[0]==name and (p[1]-x)**2+(p[2]-z)**2<250**2 for p in places):
            continue
        places.append([name,x,z,kind,rank])
    if places:
        item['walks'] = walkways(places,{'tiles':[item]},data,0,include_core=False)
        item['places'] = places
    return metro.pack(f'bd{t.x}-{t.y}',item,data)


def read(name):
    raw = gzip.decompress((metro.OUT/f'metro-{name}.bin.gz').read_bytes())
    end = 4+struct.unpack_from('<I',raw)[0]
    return json.loads(raw[4:end]), raw[end:]


def load(name):
    return json.loads(gzip.decompress(Path(f'data/{name}.bin.gz').read_bytes()))


def save(name, value):
    text = json.dumps(value,separators=(',',':')).encode()
    Path(f'data/{name}.bin.gz').write_bytes(gzip.compress(text,mtime=0))


def follow(rows, before, after):
    """Point the models in venues.bin.gz at the same buildings after some were dropped."""
    old, new = np.frombuffer(before,'<i2').reshape(-1,6), np.frombuffer(after,'<i2').reshape(-1,6)
    at, n = {-1:-1}, 0
    for i,row in enumerate(old):
        if n<len(new) and (row==new[n]).all():
            at[i], n = n, n+1
    assert n==len(new)
    for row in rows:
        row[2] = at.get(row[2],-1)
        if len(row)>6:
            row[6] = [at[i] for i in row[6] if i in at]


def main():
    index, land, old = region()
    home = index.setdefault('home',index['land'])
    entries = {t['id']:t for t in index['tiles'] if not t['id'].startswith('bd')}
    slopes, codes, venues = load('grades'), load('traffic'), load('venues')
    # The rails were flat on the ground in the tiles that were there before.
    for entry in entries.values():
        x0,y0,x1,y1 = entry['bounds']
        if not LINE.intersects(box(x0-20,y0-20,x1+20,y1+20)):
            continue
        item, data = read(entry['id'])
        before = item['count'], len(item['roads'])
        original = data
        item, data, keep = clear(item,data)
        if before==(item['count'],len(item['roads'])):
            continue
        entries[entry['id']] = metro.pack(entry['id'],item,data)|{k:v for k,v in entry.items() if k not in ('id','bounds','count','roads')}
        if entry['id'] in venues:
            follow(venues[entry['id']],original,data)
        if entry['id'] in slopes:
            slopes[entry['id']] = {str(n):slopes[entry['id']][str(i)] for n,i in enumerate(keep) if str(i) in slopes[entry['id']]}
        if entry['id'] in codes:
            row = codes[entry['id']]
            codes[entry['id']] = ''.join(row[i] if i<len(row) else '.' for i in keep).rstrip('.')
        print('dibersihkan',entry['id'],before,'->',item['count'],len(item['roads']),flush=True)

    save('venues',venues)
    for f in metro.OUT.glob('metro-bd*.bin.gz'):
        f.unlink()
    mounds = hills()
    jobs = list(metro.tile_list(land))
    metro.download(jobs)
    with ProcessPoolExecutor(4) as pool:
        made = list(pool.map(tile,[(t,c,mounds) for t,c in jobs],chunksize=3))
    index['tiles'] = [*entries.values(),*made]
    index['hills'] = mounds
    index['land'] = home+metro.rings(land.simplify(6))
    adm = areas()
    for name,label in NAMES.items():
        index['areas'][label] = metro.rings(adm[name].intersection(land.buffer(30)).simplify(40))

    # Bridges and one-way streets of the new tiles only.
    tags = {}
    for t,clip in jobs:
        name = f'bd{t.x}-{t.y}'
        lookup = {(c,tuple(p)):a for c,p,a in grades.attributes(t,clip)}
        tags[name] = {i:a for i,(c,p) in enumerate(grades.roads(name)) if (a:=lookup.pop((c,tuple(p)),None))}
    slopes = {k:v for k,v in slopes.items() if not k.startswith('bd')}|grades.build(tags)
    save('grades',slopes)
    codes = {k:v for k,v in codes.items() if not k.startswith('bd')}
    for t,_ in jobs:
        name = f'bd{t.x}-{t.y}'
        rows = [(i,r) for i,r in enumerate(grades.roads(name)) if r[0]<5]
        if rows:
            row = ['.']*(rows[-1][0]+1)
            for (i,_),tag in zip(rows,traffic.match([r for _,r in rows],list(traffic.source(t)))):
                row[i] = tag
            if text:=''.join(row).rstrip('.'):
                codes[name] = text
    save('traffic',codes)
    metro.overview(index)
    print('petak',len(made),'bangunan',sum(t['count'] for t in made),'bukit',[(m[0],m[1]) for m in mounds])


if __name__=='__main__':
    main()
