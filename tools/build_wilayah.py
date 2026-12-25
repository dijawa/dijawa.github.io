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

A group of islands far out has `isles` instead: boxes of west, south, east, north
in degrees. Its shores are those of the z14 ocean layer, every island of 2 ha and
more comes along, and all of it is as detailed as a city.

Cities (districts called Kota, and boxes in `towns`: west, south, east, north)
show every Overture outline, with roofs from a fixed palette. Elsewhere only
buildings of 80 m2 and more are drawn. Roads under construction are left out.
Running this again gives the same files.
"""
import gzip, json, math, os, shutil, struct, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

LIST = Path('src/regions.json')
MOST = 3000                                 # files in a folder, see tools/regions.mjs
ISLAND, NEAR = 1e6, 25000                   # m2, and metres from the main land
ISLET = 2e4                                 # m2, in a group of islands
if __name__=='__main__':
    if len(sys.argv)!=2:
        sys.exit(__doc__)
    os.environ['METRO_OUT'] = 'assets/metro-'+sys.argv[1]

import mercantile
import numpy as np
import shapely as sh
import build_metro as metro
import build_grades as grades
import build_traffic as traffic
import build_clusters as clusters
import build_java
from build_places import tile_places
from region_tiles import layers, meters, routes, scenery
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


def isles(entry, before):
    """The islands inside the boxes of `isles`, from the ocean layer."""
    tiles = [(t,None) for b in entry['isles'] for t in mercantile.tiles(*b,14)]
    metro.CACHE.mkdir(parents=True,exist_ok=True)
    metro.download(tiles)
    dry = []
    for t,_ in tiles:
        water = layers(t,(metro.CACHE/('%s-%s-%s.pbf'%t)).read_bytes()).get('water',{'features':[]})
        sea = [sh.geometry.shape(f['geometry']).buffer(0) for f in water['features'] if f['properties'].get('class')=='ocean']
        # Overlap the squares by 10 cm, so that islands on an edge stay whole.
        dry.append(sh.box(*mercantile.bounds(t)).difference(sh.union_all(sea)).buffer(1e-6))
    land = meters(sh.union_all(dry)).buffer(-.1)
    land = sh.union_all([sh.Polygon(p.exterior) for p in sh.get_parts(land) if p.area>=ISLET])
    assert not land.intersects(sh.union_all([outline(name) for name in before]))
    assert len(entry['districts'])==1
    return {k:land for k in entry['districts']}, land, metro.rings(land.simplify(10))


def region(entry, before):
    """Outline of each district, and the land that `before` leaves over."""
    rows = json.loads(metro.fetch(metro.ADM2,Path('raw/adm2.json')).read_bytes())['features']
    adm = {f['properties']['shapeName']:meters(sh.make_valid(sh.geometry.shape(f['geometry']))).buffer(0)
           for f in rows if f['properties']['shapeName'] in entry['districts']}
    if missing := entry['districts'].keys()-adm.keys():
        sys.exit('Tidak ada di raw/adm2.json: '+', '.join(sorted(missing)))
    # A route can end just beyond a district line (Gempol and Bangil).
    # The next region still fills the remainder of the same district.
    for district, ring in entry.get('districtClips',{}).items():
        adm[district] = adm[district].intersection(meters(sh.Polygon(ring)))
    own = sh.union_all([*adm.values()])
    # Close the slivers between simplified borders, also those towards older regions.
    old = sh.union_all([outline(name) for name in before]) if before else sh.Polygon()
    if entry['id']=='madura':
        # No shared land border. Closing a 400 m gap here would turn the
        # ferry crossing from Kalianget to Poteran into a land bridge.
        land = own.difference(old)
    else:
        land = sh.union_all([own,old.intersection(own.buffer(3000))]).buffer(400).buffer(-400).difference(old)
    if entry['id']=='malang':
        # Preserve the narrow channel off Sendang Biru when closing district seams.
        sempu = next(p for p in sh.get_parts(adm['Malang']) if p.contains(meters(sh.Point(112.695,-8.445))))
        # The district outline has just 37 points on this island. Use the
        # shoreline of the z14 ocean layer for the bays and Segara Anakan.
        ring = json.loads(Path('tools/sempu.json').read_bytes())['land'][0]
        island = sh.Polygon(list(zip(ring[::2],ring[1::2])))
        shore = sempu.buffer(1000)
        mainland = own.difference(sempu)
        land = land.difference(shore).union(mainland.intersection(shore)).union(island)
        adm['Malang'] = adm['Malang'].difference(sempu).union(island)
    pieces = sorted(sh.get_parts(land),key=lambda p:-p.area)
    near = entry.get('islands',NEAR/1000)*1000
    keep, left = pieces[:1], pieces[1:]
    # A narrow strip along a border is a difference between two maps, not an island.
    for p in left:
        if p.area>=ISLAND and p.distance(pieces[0])<=near and not p.buffer(-150).is_empty:
            keep.append(p)
    land = sh.union_all(keep)
    # Districts leave out the middle of Waduk Kedung Ombo. The region that
    # closes the ring takes it, so that the lake is mapped water, not sea.
    gaps = [sh.Polygon(r) for p in sh.get_parts(land.union(old)) for r in p.interiors]
    gaps = [g for g in gaps if g.area>=ISLAND and g.distance(land)<50]
    if gaps:
        land = sh.union_all([land,*[g.buffer(30) for g in gaps]]).difference(old)
        land = sh.union_all([p for p in sh.get_parts(land) if p.area>=ISLAND])
    # The older district boundary joins islands to the Merak ferry port
    # and to Tanjung Papuma, and cuts the corners of Ketapang and Boom. Restore the coast from the z14 ocean layer.
    shoreline = {'banten':'banten','jember':'papuma','ujungtimur':'banyuwangi'}.get(entry['id'])
    if shoreline:
        coast = json.loads(Path('tools',shoreline+'.json').read_text())
        patch = sh.union_all([sh.Polygon(list(zip(r[::2],r[1::2]))) for r in coast['land']])
        land = land.difference(sh.box(*coast['extent'])).union(patch)
    # Simplifying a shared edge twice leaves narrow strips of sea. Restore
    # the older map's vertices after simplification and before metre rounding.
    border = sh.snap(land.simplify(6),old,10)
    return adm, land, metro.rings(border)


class Palette:
    """Roof colours by size, as measured over Cirebon. A building keeps its colour."""
    W, L, G, D, B, O, T = clusters.WHITE, clusters.LIGHT, clusters.GREY, clusters.DARK, clusters.BROWN, clusters.ORANGE, clusters.TAN
    SIZES = [(130,[(O,.40),(B,.20),(G,.23),(D,.07),(W,.05),(T,.03),(L,.02)]),
             (600,[(O,.38),(B,.17),(G,.18),(D,.08),(W,.11),(T,.05),(L,.03)]),
             (math.inf,[(T,.44),(L,.23),(W,.18),(G,.12),(D,.03)])]

    def colour(self, x, z, w, d):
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


def join_walikukun(roads):
    # Separate clipping of the double track leaves a 3 m break at the
    # provincial boundary. Keep the existing Sragen endpoints, one per rail.
    joins = {(475269,-134856):(475266,-134857), (475266,-134849):(475263,-134851)}
    for code,line in roads:
        if code==7:
            for i in (0,len(line)-2):
                point = tuple(line[i:i+2])
                if point in joins:
                    line[i:i+2] = joins[point]


def tile(job):
    region_id, t, clip, blocks = job
    path = metro.CACHE/('%s-%s-%s.pbf'%t)
    item, _ = scenery(t,clip,path.read_bytes(),buildings=False,keep_links=True)
    if region_id=='madiun' and (t.x,t.y)==(13249,8529):
        join_walikukun(item['roads'])
    if region_id=='madura' and (t.x,t.y)==(13324,8518):
        # The Suramadu model carries cars and bikes all the way to the access
        # roads. Discard the short clipped pieces before deriving ramps.
        ends = {(658146,-108140),(658156,-108141),(658139,-108141),(658164,-108142)}
        item['roads'] = [(c,p) for c,p in item['roads'] if not
                         (c in (1,3) and min(p[1::2]) < -108142 and
                          (tuple(p[:2]) in ends or tuple(p[-2:]) in ends))]
    data = b''
    if blocks is not None:
        values = (blocks-[item['x'],item['y'],0,0,0,0])*[2,2,4,4,1000,10]
        data = np.rint(values).astype('<i2').tobytes()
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
    return metro.pack(f'{region_id}{t.x}-{t.y}',item,data)


def bocimi(jobs, made):
    """Only the opened carriageway and exit. OSM way id, bridge, ramp, points
    in scene metres. The December vector tiles still mark section 3 as works.
    """
    from region_tiles import parts, points
    ways = [(sh.LineString(zip(p[::2],p[1::2])),level,ramp)
            for _,level,ramp,p in json.loads(Path('tools/bocimi.json').read_text())]
    extra = {}
    for (_,clip),entry in zip(jobs,made):
        lines = [(points(line.coords),level,ramp) for way,level,ramp in ways if clip.intersects(way)
                 for line in parts(way.intersection(clip),'LineString') if line.length>=1]
        if not lines:
            continue
        name = entry['id']
        raw = gzip.decompress((metro.OUT/f'metro-{name}.bin.gz').read_bytes())
        end = 4+int.from_bytes(raw[:4],'little')
        tile = json.loads(raw[4:end])
        extra[name] = {}
        for line,level,ramp in lines:
            extra[name][len(tile['roads'])] = (level,1,ramp,False)
            tile['roads'].append([0,line])
        entry.update(metro.pack(name,tile,raw[end:]))
    return extra


def flows(jobs, made, extra):
    """Bridges and one-way streets go into the list of tiles."""
    tags = {}
    for (t,clip),entry in zip(jobs,made):
        lookup = {(c,tuple(p)):a for c,p,a in grades.attributes(t,clip,keep_links=True)}
        tags[entry['id']] = {i:a for i,(c,p) in enumerate(grades.roads(entry['id'])) if (a:=lookup.pop((c,tuple(p)),None))}
        tags[entry['id']].update(extra.get(entry['id'],{}))
    slopes = grades.build(tags)
    for (t,_),entry in zip(jobs,made):
        if entry['id'] in slopes:
            entry['grades'] = slopes[entry['id']]
        rows = [(i,r) for i,r in enumerate(grades.roads(entry['id'])) if r[0]<5]
        if rows:
            row = ['.']*(rows[-1][0]+1)
            for (i,_),tag in zip(rows,traffic.match([r for _,r in rows],list(traffic.source(t,keep_links=True)))):
                row[i] = tag
            for i,(_,_,ramp,_) in extra.get(entry['id'],{}).items():
                row[i] = '>' if ramp else '+'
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
    adm, land, border = (isles if 'isles' in entry else region)(entry,before)
    if 'isles' in entry:
        entry['towns'] = [[math.floor(v) if i<2 else math.ceil(v) for i,v in enumerate(land.bounds)]]
    grid = grid_of(land,entry['cell'])
    jobs = list(metro.tile_list(land))
    print('luas km2',round(land.area/1e6),'bagian',len(sh.get_parts(land)),'petak',len(jobs),'kisi',grid,flush=True)
    if len(jobs)>MOST:
        sys.exit(f'{len(jobs)} petak, paling banyak {MOST}. Pecah wilayahnya menjadi dua nama.')
    metro.CACHE.mkdir(parents=True,exist_ok=True)
    metro.download(jobs)
    from region_buildings import buildings
    from building_heights import correct
    blocks = correct(name,buildings(entry,adm,land,Palette()),Palette())
    metro.OUT.mkdir(parents=True,exist_ok=True)
    for f in metro.OUT.glob('metro-*.bin.gz'):
        f.unlink()
    with ProcessPoolExecutor(4) as pool:
        tasks = ((name,t,clip,blocks.get((t.x,t.y))) for t,clip in jobs)
        made = list(pool.map(tile,tasks,chunksize=3))
    flows(jobs,made,bocimi(jobs,made) if name=='sukabumi' else {})
    index = dict(land=border,tiles=made,
                 areas={label:metro.rings(adm[k].intersection(land.buffer(30)).simplify(40)) for k,label in entry['districts'].items()})
    metro.overview(index,grid,'metro-'+name)
    complete(entry,land)
    LIST.write_text(dump(regions)+'\n','utf-8')
    build_java.main()
    subprocess.run([shutil.which('npm.cmd' if os.name=='nt' else 'npm'),'run','-s','build'],check=True)
    size = sum(f.stat().st_size for f in metro.OUT.iterdir())+Path(f'data/metro-{name}.bin.gz').stat().st_size
    print('petak',len(made),'bangunan',sum(t['count'] for t in made),'ukuran MB',round(size/1e6,1))


if __name__=='__main__':
    main(sys.argv[1])
