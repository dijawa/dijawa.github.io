"""Build one region of src/regions.json, from its districts to the finished page.

    python3 -u tools/build_wilayah.py <id>

The list needs `id`, `name`, `cell` and `districts`: names in raw/adm2.json, each
with the name the app shows. A camera, small map or area that is missing is
filled in from the land. Then this writes

    assets/metro-<id>/          tiles with roads, water, parks, buildings, places
    data/metro-<id>.bin.gz      outline, list of tiles, bridges, one-way streets, grid
    data/java.bin.gz            the overview of the whole island

and runs `npm run build`. A region earlier in the list keeps its land, a later
one fills what is left, so build them in that order. Islands of 1 km2 and more
come along up to 25 km from the main land, or `islands` kilometres.

Cities (districts called Kota, and boxes in `towns`: west, south, east, north)
show every Overture outline, with roofs from a fixed palette. Elsewhere only
buildings of 80 m2 and more are drawn. Roads under construction are left out.
Running this again gives the same files.
"""
import gzip, json, math, os, struct, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

LIST = Path('src/regions.json')
MOST = 3000                                 # files in a folder, see tools/regions.mjs
ISLAND, NEAR = 1e6, 25000                   # m2, and metres from the main land
if __name__=='__main__':
    if len(sys.argv)!=2:
        sys.exit(__doc__)
    os.environ['METRO_OUT'] = 'assets/metro-'+sys.argv[1]

import numpy as np
import shapely as sh
import build_metro as metro
import build_grades as grades
import build_traffic as traffic
import build_clusters as clusters
import build_java
from build_places import tile_places
from region_tiles import meters, routes, scenery
from walkways import walkways

assert not any('construction' in r or 'proposed' in r for r in routes)


def dump(value, indent=0):
    """JSON as in src/regions.json: short lists and objects stay on one line."""
    text, pad = json.dumps(value,ensure_ascii=False), '  '*indent
    if len(text)<118 or not isinstance(value,(dict,list)):
        return text
    rows = ([json.dumps(k)+': '+dump(v,indent+1) for k,v in value.items()] if isinstance(value,dict)
            else [dump(v,indent+1) for v in value])
    a, b = '{}' if isinstance(value,dict) else '[]'
    return a+'\n'+',\n'.join(pad+'  '+r for r in rows)+'\n'+pad+b


def outline(name):
    raw = gzip.decompress(Path(f'data/{name}.bin.gz').read_bytes())
    land = json.loads(raw[4:4+struct.unpack_from('<I',raw)[0]])['land']
    return sh.union_all([sh.Polygon(list(zip(r[::2],r[1::2]))).buffer(0) for r in land])


def region(entry, before):
    """Outline of each district, and the land that `before` leaves over."""
    rows = json.loads(metro.fetch(metro.ADM2,Path('raw/adm2.json')).read_bytes())['features']
    adm = {f['properties']['shapeName']:meters(sh.make_valid(sh.geometry.shape(f['geometry']))).buffer(0)
           for f in rows if f['properties']['shapeName'] in entry['districts']}
    if missing := entry['districts'].keys()-adm.keys():
        sys.exit('Tidak ada di raw/adm2.json: '+', '.join(sorted(missing)))
    own = sh.union_all([*adm.values()])
    # Close the slivers between simplified borders, also those towards older regions.
    old = sh.union_all([outline(name) for name in before]) if before else sh.Polygon()
    land = sh.union_all([own,old.intersection(own.buffer(3000))]).buffer(400).buffer(-400).difference(old)
    pieces = sorted(sh.get_parts(land),key=lambda p:-p.area)
    near = entry.get('islands',NEAR/1000)*1000
    keep, left = pieces[:1], pieces[1:]
    # A narrow strip along a border is a difference between two maps, not an island.
    for p in left:
        if p.area>=ISLAND and p.distance(pieces[0])<=near and not p.buffer(-150).is_empty:
            keep.append(p)
    return adm, sh.union_all(keep)


class Palette:
    """Roof colours by size, as measured over Cirebon. A building keeps its colour."""
    W, L, G, D, B, O, T = clusters.WHITE, clusters.LIGHT, clusters.GREY, clusters.DARK, clusters.BROWN, clusters.ORANGE, clusters.TAN
    SIZES = [(130,[(O,.40),(B,.20),(G,.23),(D,.07),(W,.05),(T,.03),(L,.02)]),
             (600,[(O,.38),(B,.17),(G,.18),(D,.08),(W,.11),(T,.05),(L,.03)]),
             (math.inf,[(T,.44),(L,.23),(W,.18),(G,.12),(D,.03)])]

    def colour(self, x, z, w, d, angle):
        share = next(row for size,row in self.SIZES if w*d<size)
        # Whole metres, so that the answer does not hang on rounding.
        n = (round(x)*73856093 ^ round(z)*19349663)&0xffffffff
        n = ((n^n>>15)*0x2c1b3c6d)&0xffffffff
        at = ((n^n>>12)&0xffff)/65536
        for code,part in share:
            at -= part
            if at<0:
                return code
        return share[0][0]

    def row_is_white(self, x, z, w, d, angle):
        return self.colour(x,z,w,d,angle)==self.W

    def strips(self, taken):
        return ()


def city_blocks(entry, adm, land):
    """Boxes in the cities, as rows of x, north, width, depth, angle with roof, height."""
    towns = {name:g for name,g in adm.items() if name.startswith('Kota ')}
    towns |= {f'kotak-{i}':sh.box(*b) for i,b in enumerate(entry.get('towns',[]))}
    done, rows = sh.Polygon(), []
    for name,g in towns.items():
        g = g.intersection(land).difference(done)
        if g.is_empty:
            continue
        done = sh.union(done,g)
        area = sh.transform(g,lambda p:p*[1,-1])        # that script counts z to the south
        sh.prepare(area)
        clusters.NAME, clusters.AREA, clusters.SMALLEST = entry['id'], area, 14
        clusters.RAW = Path('raw')/entry['id']/name.lower().replace(' ','-')
        made = [b for b in clusters.blocks(Palette()) if area.contains(sh.Point(b[0],b[1]))]
        print(name,'denah',len(made),flush=True)
        for x,z,w,d,a,h,c in made:
            a = (a+math.pi/2)%math.pi-math.pi/2
            if c==5 and a>0:                # keep within 16 bits
                a -= math.pi
            rows.append((x,-z,w,d,a+c*clusters.TURN,h))
    return done, np.array(rows).reshape(-1,6)


CITY = {}
def tile(job):
    t, clip = job
    entry, city, blocks = CITY['entry'], CITY['land'], CITY['blocks']
    path = metro.CACHE/('%s-%s-%s.pbf'%t)
    item, data = scenery(t,clip,path.read_bytes())
    if city.intersects(clip):
        b = np.frombuffer(bytes(data),'<i2').reshape(-1,6)
        b = b[~sh.contains_xy(city,item['x']+b[:,0]/2,item['y']+b[:,1]/2)]
        w, s, e, n = clip.bounds
        c = blocks[(blocks[:,0]>=w)&(blocks[:,0]<e)&(blocks[:,1]>=s)&(blocks[:,1]<n)]
        c = np.rint((c-[item['x'],item['y'],0,0,0,0])*[2,2,4,4,1000,10])
        data = np.vstack([b,c]).astype('<i2').tobytes()
        item['count'] = len(data)//12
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
    return metro.pack(f'{entry["id"]}{t.x}-{t.y}',item,data)


def flows(jobs, made):
    """Bridges and one-way streets go into the list of tiles."""
    tags = {}
    for (t,clip),entry in zip(jobs,made):
        lookup = {(c,tuple(p)):a for c,p,a in grades.attributes(t,clip)}
        tags[entry['id']] = {i:a for i,(c,p) in enumerate(grades.roads(entry['id'])) if (a:=lookup.pop((c,tuple(p)),None))}
    slopes = grades.build(tags)
    for (t,_),entry in zip(jobs,made):
        if entry['id'] in slopes:
            entry['grades'] = slopes[entry['id']]
        rows = [(i,r) for i,r in enumerate(grades.roads(entry['id'])) if r[0]<5]
        if rows:
            row = ['.']*(rows[-1][0]+1)
            for (i,_),tag in zip(rows,traffic.match([r for _,r in rows],list(traffic.source(t)))):
                row[i] = tag
            if text:=''.join(row).rstrip('.'):
                entry['flow'] = text


def grid_of(land, cell):
    x0, y0, x1, y1 = land.bounds
    grid = [int((x1-x0)/cell)+24,int((y1-y0)/cell)+24,int(x0)-12*cell,int(y0)-12*cell,cell]
    grid[0] += -grid[0]%8
    grid[1] += -grid[1]%8
    if max(grid[:2])>4096:                  # the largest texture on a phone
        sys.exit(f'Kisi {grid[0]} x {grid[1]} melebihi 4096. Perbesar `cell` atau pecah wilayahnya.')
    return grid


def complete(entry, land):
    """What the list may leave out."""
    x0, y0, x1, y1 = land.bounds
    x, z, wide, high = round((x0+x1)/2,-2), round(-(y0+y1)/2,-2), x1-x0, y1-y0
    entry.setdefault('overview','metro-'+entry['id'])
    entry.setdefault('area',[[math.floor(x0/1000)*1000,math.floor(y0/1000)*1000,math.ceil(x1/1000)*1000,math.ceil(y1/1000)*1000]])
    entry.setdefault('view',dict(x=int(x),z=int(z),height=round(high*1.15,-3).__int__(),width=round(wide*1.15,-3).__int__(),elevation=78))
    # The small map is 142 by 120 pixels.
    entry.setdefault('map',dict(width=round(max(wide,high*142/120)*1.1,-3).__int__(),x=int(x),z=int(z)))
    if 'option' not in entry:
        entry['option'] = entry['id']+'Raya'
        entry.setdefault('groups',[dict(title=entry['name'],options=[])])[0]['options'].insert(0,[entry['option'],entry['name']])


def main(name):
    regions = json.loads(LIST.read_text('utf-8'))
    at = next((i for i,r in enumerate(regions) if r['id']==name),None)
    if at is None or 'districts' not in regions[at]:
        sys.exit(f'{name} belum ada di {LIST}, atau belum punya `districts`')
    entry = regions[at]
    if entry.get('tiles'):
        sys.exit(f'Petak {name} ada di assets/metro dan punya skrip sendiri')
    before = list(dict.fromkeys(r['overview'] for r in regions[:at] if r.get('overview')))
    adm, land = region(entry,before)
    grid = grid_of(land,entry['cell'])
    jobs = list(metro.tile_list(land))
    print('luas km2',round(land.area/1e6),'bagian',len(sh.get_parts(land)),'petak',len(jobs),'kisi',grid,flush=True)
    if len(jobs)>MOST:
        sys.exit(f'{len(jobs)} petak, paling banyak {MOST}. Pecah wilayahnya menjadi dua nama.')
    metro.CACHE.mkdir(parents=True,exist_ok=True)
    metro.download(jobs)
    city, blocks = city_blocks(entry,adm,land)
    sh.prepare(city)
    CITY.update(entry=entry,land=city,blocks=blocks)
    metro.OUT.mkdir(parents=True,exist_ok=True)
    for f in metro.OUT.glob('metro-*.bin.gz'):
        f.unlink()
    with ProcessPoolExecutor(4) as pool:
        made = list(pool.map(tile,jobs,chunksize=3))
    flows(jobs,made)
    index = dict(land=metro.rings(land.simplify(6)),tiles=made,
                 areas={label:metro.rings(adm[k].intersection(land.buffer(30)).simplify(40)) for k,label in entry['districts'].items()})
    metro.overview(index,grid,'metro-'+name)
    complete(entry,land)
    LIST.write_text(dump(regions)+'\n','utf-8')
    build_java.main()
    subprocess.run(['npm','run','-s','build'],check=True)
    size = sum(f.stat().st_size for f in metro.OUT.iterdir())+Path(f'data/metro-{name}.bin.gz').stat().st_size
    print('petak',len(made),'bangunan',sum(t['count'] for t in made),'ukuran MB',round(size/1e6,1))


if __name__=='__main__':
    main(sys.argv[1])
