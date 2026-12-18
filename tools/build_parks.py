"""Regional tourist landscapes. Run after build_ancol.py with the z14 cache.

Coordinates in these files are east/north metres. Keep venue and building
indices stable when replacing the old simplified bodies of water and lawns.
"""
import math
import random
from pathlib import Path

import mercantile
import shapely as sh

from build_ancol import INDEX, ROOT, pack, polygon, polygons, unpack
from region_tiles import layers, meters, parts, points


def features(area):
    west, south, east, north = area.bounds
    for tile in mercantile.tiles(west/110672.82753326274+106.83514670871315,
                                 south/110540-6.181184035345233,
                                 east/110672.82753326274+106.83514670871315,
                                 north/110540-6.181184035345233, 14):
        clip = area.intersection(meters(sh.box(*mercantile.bounds(tile))))
        if not clip.area:
            continue
        name = '%s-%s-%s.pbf' % tile
        path = Path('raw/dki') / name
        if not path.exists():
            path = Path('raw/metro') / name
        for layer, data in layers(tile, path.read_bytes()).items():
            if layer not in ('landuse','landcover','water','transportation','building','waterway'):
                continue
            for f in data['features']:
                kind = f['properties'].get('class')
                g = meters(sh.geometry.shape(f['geometry']))
                if g.intersects(clip):
                    yield layer, kind, sh.make_valid(g).intersection(clip)


def clean(index, lawn, ponds):
    # Hole-free polygons used by the old renderer can be much larger than
    # the water surface. Compare against the outer shoreline only.
    water = sh.union_all([sh.Polygon(p.exterior) for p in parts(ponds)])
    for entry in index['tiles']:
        if not lawn.intersects(sh.box(*entry['bounds'])):
            continue
        path = ROOT / ('metro-'+entry['id']+'.bin.gz')
        tile, binary = unpack(path)
        dirty = False
        for key, cover in [('green', lawn), ('water', water)]:
            keep = []
            for ring in tile[key]:
                p = polygon(ring)
                if p.area and p.intersection(cover).area > p.area*.79:
                    dirty = True
                else:
                    keep.append(ring)
            tile[key] = keep
        if dirty:
            pack(path, tile, binary)


def coast(index, extent, ocean, sand):
    # The regional administrative boundary cuts inland through the beach.
    # Replace only this stretch and keep all other islands untouched.
    land = index['land']
    original = max(land, key=len)
    mainland = polygon(original)
    corrected = mainland.difference(extent).union(extent.difference(ocean))
    main = max(parts(corrected), key=lambda p:p.area)
    outline = sh.orient_polygons(main, exterior_cw=True).exterior
    edge = outline.intersection(sand.buffer(3)).simplify(1.2)
    original[:] = points(outline.coords[:-1])
    return [points(line.coords) for line in parts(edge, 'LineString') if line.length>6]


def islands(index, extent, ocean):
    # The coarser land polygon joined Golf Island to the island west of it.
    # Cut the channel back out, keeping the eastern half outside this window.
    land = index['land']
    sites = [sh.Point(-10015,9920), sh.Point(-11121,10300)]
    selected = [r for r in land if any(polygon(r).covers(p) for p in sites)]
    outside = sh.union_all([polygon(r) for r in selected]).difference(extent)
    mapped = [p for p in parts(extent.difference(ocean)) if any(p.covers(q) for q in sites)]
    revised = list(parts(outside.union(sh.union_all(mapped))))
    assert len(mapped)==2 and len([p for p in revised if p.area>10000])==2
    for r in selected:
        land.remove(r)
    for p in revised:
        if p.area>10000:
            land.append(points(sh.orient_polygons(p.simplify(1),exterior_cw=True).exterior.coords[:-1]))


def build(index, name, extent, spacing):
    rows = list(features(extent))
    def collect(layer, *classes):
        return sh.union_all([g for l,k,g in rows if l==layer and (not classes or k in classes)])

    empty = sh.Polygon()
    beach = pier = ocean = empty
    edges = []
    if name=='pik2':
        ocean = collect('water','ocean')
        beach = collect('landcover','sand').difference(ocean)
        edges = coast(index,extent,ocean,beach)
        pier = collect('transportation','pier').buffer(2.8)
        lawn = beach.buffer(131).difference(beach.union(ocean)).intersection(extent)
    elif name=='pik1':
        ocean = collect('water','ocean')
        islands(index,extent,ocean)
        lawn = collect('landcover','wetland').union(collect('landcover','grass')).difference(ocean)
        # Golf Island promenade and the adjoining mangrove boardwalks.
        lawn = lawn.union(ocean.buffer(20).difference(ocean).intersection(extent))
    else:
        layer, kind = {'aviary':('landuse','park'),'scientia':('landcover','grass'),
                       'kebun':('landcover','grass')}.get(name,('landuse','recreation_ground'))
        lawn = sh.union_all([g for l,k,g in rows if l==layer and k==kind and g.area>30000])
    assert lawn.area>20000, name
    zone = lawn.union(beach)
    ponds = collect('water','lake','pond','reservoir','river').intersection(zone)
    pools = collect('water','swimming_pool').intersection(zone)
    buildings = collect('building').intersection(zone)
    paths = collect('transportation','path','pedestrian').intersection(zone.buffer(3))
    roads = collect('transportation','minor','service','tertiary','primary','secondary','rail')
    # Recover the promenade where the old district tiles end short of the sea.
    if name=='pik2':
        paths = paths.union(roads.intersection(zone))
    paving = paths.buffer(1.6 if name in ('aviary','scientia') else 2.1,quad_segs=3)
    walks = []
    for line in parts(paths.difference(buildings.buffer(2)), 'LineString'):
        coords = list(line.simplify(.8).coords)
        for a,b in zip(coords,coords[1:]):
            count = math.ceil(math.dist(a,b)/84)
            if math.dist(a,b)<16:
                continue
            for i in range(count):
                pts = [round((x+(y-x)*j/count)*sign) for j in (i,i+1)
                       for x,y,sign in zip(a,b,(1,-1))]
                walks.append(['park',*pts,.86])
    avoid = sh.union_all([roads.buffer(6),buildings.buffer(4),paving.buffer(3),ponds.buffer(5),
                          pools.buffer(4),ocean.buffer(3),collect('waterway').buffer(7)])
    open_space = lawn.difference(avoid)
    sh.prepare(open_space)
    rng = random.Random(name)
    trees = []
    x0,n0,x1,n1 = map(round,extent.bounds)
    for x in range(x0,x1,spacing):
        for n in range(n0,n1,spacing):
            e,y = x+rng.randrange(spacing), n+rng.randrange(spacing)
            if rng.random()<.78 and sh.contains_xy(open_space,e,y):
                trees.append([e,y])
    rng.shuffle(trees)
    landscape = dict(lawn=polygons(lawn),pond=polygons(ponds,.65),pool=polygons(pools),
                     walk=polygons(paving,.65),deck=[],sand=polygons(beach),pier=polygons(pier,.6),
                     edges=edges,trees=trees)
    bounds = [x0,n0,x1,n1]
    tile = dict(x=(x0+x1)//2,y=(n0+n1)//2,bounds=bounds,count=0,green=[],water=[],
                roads=[],walks=walks,landscape=landscape)
    clean(index,lawn,ponds)
    pack(ROOT/f'metro-{name}.bin.gz',tile,b'')
    index['tiles'].append(dict(id=name,bounds=bounds,count=0,roads=0))
    print(name,len(trees),len(walks),len(edges),flush=True)


if __name__=='__main__':
    areas = {
        'tmii':(sh.box(5300,-13900,7850,-12990),17),
        'ragunan':(sh.box(-2160,-15120,-880,-13680),12),
        'scientia':(sh.box(-24490,-8590,-24160,-8300),11),
        'aviary':(sh.box(-10640,-10945,-10400,-10335),10),
        'kebun':(sh.box(-4570,-46765,-3320,-45440),12),
        'pik1':(sh.box(-11900,8050,-9640,11200),15),
        'pik2':(sh.Polygon([(-14200,14800),(-13500,14800),(-12630,11700),
                            (-12200,11400),(-12200,10800),(-12800,10800),
                            (-13800,12400),(-14200,13800)]),16)
    }
    index, mask = unpack(INDEX)
    index['tiles'] = [t for t in index['tiles'] if t['id'] not in areas]
    for name, (extent,spacing) in areas.items():
        build(index,name,extent,spacing)
    pack(INDEX,index,mask)
