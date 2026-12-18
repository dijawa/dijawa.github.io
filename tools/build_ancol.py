"""Refine Ancol from the same OSM/OpenFreeMap z14 cache as build_dki.py.
Run after build_metro.py. Only the coastal arc, ground cover and water change
in the original tiles. Building indices are shared with the venue catalogue.
"""
import gzip
import json
import random
import struct
from pathlib import Path

import mercantile
import shapely as sh
from region_tiles import layers, meters, parts, points

ROOT = Path('assets/metro')
INDEX = Path('data/metro.bin.gz')


def unpack(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4 + struct.unpack_from('<I', raw)[0]
    return json.loads(raw[4:end]), raw[end:]


def pack(path, meta, payload):
    buf = json.dumps(meta, separators=(',', ':')).encode()
    buf += b' ' * (len(buf) % 2)
    path.write_bytes(gzip.compress(struct.pack('<I', len(buf)) + buf + payload, compresslevel=6, mtime=0))


def polygon(r):
    return sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0)


def polygons(g, tolerance=1.2):
    return [[points(r.coords[:-1]) for r in [p.exterior, *p.interiors]]
            for p in parts(sh.set_precision(g.simplify(tolerance), 1)) if p.area > 4]


def sources():
    area = sh.box(-800, 5680, 2700, 8100)
    for t in mercantile.tiles(106.827, -6.13, 106.86, -6.108, 14):
        clip = area.intersection(meters(sh.box(*mercantile.bounds(t))))
        raw = (Path('raw/dki') / ('%s-%s-%s.pbf' % t)).read_bytes()
        for layer, data in layers(t, raw).items():
            if layer not in ('landcover', 'landuse', 'transportation', 'water', 'building'):
                continue
            for f in data['features']:
                kind = f['properties'].get('class')
                geom = meters(sh.geometry.shape(f['geometry']))
                if geom.intersects(clip):
                    yield layer, kind, sh.make_valid(geom).intersection(clip)


def coast(index, sea):
    # Replace the administrative line through the bay with the actual shoreline.
    land = max(parts(sh.box(-800, 5680, 2700, 8100).difference(sea)), key=lambda p: p.area)
    coords = list(sh.orient_polygons(land, exterior_cw=True).simplify(1.6).exterior.coords)[:-1]
    ring = max(index['land'], key=len)
    old = list(zip(ring[::2], ring[1::2]))
    a, b = old.index((-660, 6845)), old.index((2490, 7758))
    def nearest(p):
        return min(range(len(coords)), key=lambda i: sh.Point(coords[i]).distance(sh.Point(p)))
    i, j = nearest(old[a]), nearest(old[b])
    arc = coords[i:j+1] if j>i else coords[i:]+coords[:j+1]
    assert min(n for x,n in arc)>6200 and len(arc)>80
    ring[:] = points(old[:a+1]+arc+old[b:])


def build():
    rows = list(sources())
    def collect(layer, classes):
        return sh.union_all([g for key, k, g in rows if key==layer and k in classes])
    sea = collect('water', {'ocean'})
    index, mask = unpack(INDEX)
    coast(index, sea)
    zone = collect('landuse', {'recreation_ground'}).difference(sea)
    zone = zone.intersection(sh.box(-750, 5680, 2650, 7500))
    beach = collect('landcover', {'sand'}).intersection(zone.buffer(8)).difference(sea)
    ponds = collect('water', {'lake','pond'}).intersection(zone)
    pools = collect('water', {'swimming_pool'}).intersection(zone.buffer(6))
    paths = collect('transportation', {'path'}).intersection(zone.buffer(16)).buffer(2.4)
    piers = collect('transportation', {'pier'}).intersection(sh.box(-735, 6350, 2340, 7150)).buffer(1.4)
    # Sandy margins at Festival and the lagoon follow the shoreline, not a straight strip.
    beach = beach.union(sea.buffer(19).intersection(zone).intersection(sh.box(-470, 6610, 350, 6770)))
    beach = beach.union(sea.buffer(10).intersection(zone).intersection(sh.box(555, 6440, 870, 6680)))
    deck = pools.buffer(5).intersection(zone).difference(pools)
    # Each band meets the same coastline as the city slab. Supply a slope
    # only on beaches, leaving the vertical quay walls at the marina intact.
    coords = max(index['land'], key=len)
    shore = sh.LineString(list(zip(coords[::2],coords[1::2])))
    edges = [points(p.coords) for p in parts(shore.intersection(beach.buffer(2)), 'LineString')
             if p.length > 8]
    # Short pedestrian segments on mapped footways clear of walls and traffic.
    buildings = sh.union_all([g for key,_,g in rows if key=='building' and g.intersects(zone)])
    walks = []
    paths_open = collect('transportation', {'path'}).intersection(zone).difference(buildings.buffer(3))
    for line in parts(paths_open, 'LineString'):
        coords = list(line.simplify(.9).coords)
        for a,b in zip(coords, coords[1:]):
            if 15 < sh.Point(a).distance(sh.Point(b)) < 95:
                walks.append(['park',round(a[0]),-round(a[1]),round(b[0]),-round(b[1]),.86])
    roads = collect('transportation', {'service','minor','tertiary','primary','secondary','rail'})
    open_space = zone.difference(sh.union_all([roads.buffer(8), buildings.buffer(6), paths.buffer(4),
                                               beach, pools.buffer(9), ponds.buffer(5), sea.buffer(4)]))
    sh.prepare(open_space)
    rng = random.Random(819)
    trees = []
    for x in range(-750,2650,16):
        for n in range(5680,7500,16):
            e,y = x+rng.randint(0,11), n+rng.randint(0,11)
            if rng.random()<.63 and sh.contains_xy(open_space,e,y):
                trees.append([e,y])
    rng.shuffle(trees)
    overlay = dict(x=900,y=6600,count=0,bounds=[-750,5680,2650,7500],roads=[],water=[],green=[],walks=walks,
                   ancol=dict(lawn=polygons(zone,2),sand=polygons(beach),walk=polygons(paths,.8),
                              pier=polygons(piers,.7),pool=polygons(pools,.7),deck=polygons(deck,.7),pond=polygons(ponds),
                              trees=trees,edges=edges))
    # Grass was emitted twice (landuse + landcover), and old water had no holes.
    old_cover = zone.union(sea)
    old_water = sh.union_all([sh.Polygon(p.exterior) for p in parts(ponds)])
    for entry in index['tiles']:
        if entry['id']=='ancol' or not old_cover.intersects(sh.box(*entry['bounds'])):
            continue
        path = ROOT / ('metro-'+entry['id']+'.bin.gz')
        tile, data = unpack(path)
        dirty = False
        for key, area in [('green',old_cover),('water',old_water)]:
            keep=[]
            for r in tile[key]:
                p=polygon(r)
                if p.area and p.intersection(area).area>p.area*.75:
                    dirty=True
                else:
                    keep.append(r)
            tile[key]=keep
        if dirty:
            pack(path,tile,data)
    pack(ROOT/'metro-ancol.bin.gz',overlay,b'')
    if not any(t['id']=='ancol' for t in index['tiles']):
        index['tiles'].append(dict(id='ancol',bounds=overlay['bounds'],count=0,roads=0))
    pack(INDEX,index,mask)
    print({k:len(v) for k,v in overlay['ancol'].items()})


if __name__=='__main__':
    build()
