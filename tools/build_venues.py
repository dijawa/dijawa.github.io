"""Restore selected Jabodetabek footprints from the cached OpenFreeMap tiles.
Run after build_metro.py. The original quantized blocks remain a far-view fallback.
"""
import gzip
import json
import re
import struct
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import mercantile
import shapely as sh
from mapbox_vector_tile.Mapbox import vector_tile_pb2
from region_tiles import layers, parts, meters
from squeeze import pack


def buildings(tile, raw):
    # Skip decoding roads and land cover in the second pass.
    data = vector_tile_pb2.tile()
    data.ParseFromString(raw)
    for i in reversed(range(len(data.layers))):
        if data.layers[i].name != 'building':
            del data.layers[i]
    features = layers(tile, data.SerializeToString()).get('building', {}).get('features', [])
    for f in features:
        props = f['properties']
        if props.get('render_min_height', 0) > 0:
            continue
        for p in parts(meters(sh.geometry.shape(f['geometry']))):
            if p.area >= 120 and p.is_valid:
                yield p, props.get('render_height', 4)


def read_tile(key):
    raw = gzip.decompress(Path(f'assets/metro/metro-{key}.bin.gz').read_bytes())
    end = 4 + struct.unpack_from('<I', raw)[0]
    meta = json.loads(raw[4:end])
    blocks = {(meta['x'] + x/2, meta['y'] + n/2): i
              for i, (x,n,*_) in enumerate(struct.iter_unpack('<6h', raw[end:]))}
    return meta, blocks


def venues(key):
    meta, blocks = read_tile(key)
    candidates = []
    for i,(name,x,z,kind,*_) in enumerate(meta.get('places', [])):
        if kind not in ('mall','hotel','culture'):
            continue
        if re.search(r'meeting point|grab(bike)?|halte|drop off|pick.?up|tugu|patung|monumen|stadion|stadiun|stadium|makam', name, re.I):
            continue
        if kind == 'culture' and re.search('gramedia|periplus|books & beyond|pandora experience|gunung agung', name, re.I):
            continue
        if name == 'Paradise Walk Serpong':
            kind = 'walk'
        if key == '13045-8479' and name == '\u00c6ON Mall':
            kind = 'aeon'
        candidates.append((i, sh.Point(x,-z), kind))
    if not candidates:
        return key, []
    t = mercantile.Tile(*map(int, key.split('-')), 14)
    path = Path(f'raw/dki/{key}-14.pbf')
    if not path.exists():
        path = Path(f'raw/metro/{key}-14.pbf')
    rows = list(buildings(t, path.read_bytes()))
    if not rows:
        return key, []
    tree = sh.STRtree([p for p,_ in rows])
    result, used = [], set()
    # A shop or hotel inside a shopping centre should not replace the entire mall.
    candidates.sort(key=lambda c: c[2] not in ('mall','walk','aeon'))
    for i,point,kind in candidates:
        near = tree.query(point, predicate='dwithin', distance=12 if kind in ('mall','hotel') else 2)
        choices = sorted((rows[j][0].distance(point), -rows[j][0].area, j) for j in near
                         if rows[j][0].area >= (800 if kind=='mall' else 145))
        if not choices:
            continue
        targets = [choices[0][2]]
        # Two rear wings of the BSD complex have separate mapped footprints.
        if kind == 'aeon':
            targets += [tree.nearest(sh.Point(x,-z)) for x,z in [(-21200,13745),(-21079,13681)]]
        for j in targets:
            if j in used:
                continue
            p, height = rows[j]
            rect = p.minimum_rotated_rectangle
            sides = sh.length(sh.get_segments(rect.exterior))
            if min(sides)<6 or (kind=='hotel' and max(sides)>280) or (kind=='culture' and max(sides)>140):
                continue
            cx,cn = rect.centroid.coords[0]
            block = blocks.get((round(cx*2)/2,round(cn*2)/2), -1)
            if block<0 and kind not in ('aeon','walk') and not p.contains(point):
                continue
            poly = p.simplify(1.1)
            rings = [[round(v,1) for x,n in ring.coords[:-1] for v in (x,-n)]
                     for ring in (poly.exterior,*poly.interiors)]
            h = max(height, 14 if kind in ('mall','walk') else 8)
            if kind == 'aeon':
                h = [24,18,22][targets.index(j)]
            # Centre and clearance for rooftop equipment, including concave roofs.
            circle = sh.maximum_inscribed_circle(poly, tolerance=.5)
            x,n = circle.coords[0]
            roof = [round(x,1),round(-n,1),round(circle.length,1)]
            result.append([i,kind,block,round(h,1),rings,roof])
            used.add(j)
    # The forecourt's canopy and garden pavilions are modeled in the BSD scene.
    if key == '13045-8479':
        forecourt = [blocks[x,n] for x,n in [(-21170.5,-13560.5),(-21207,-13563),(-21180,-13601.5)]]
        next(row for row in result if row[1]=='aeon').append(forecourt)
    return key, result


if __name__ == '__main__':
    index = gzip.decompress(Path('data/metro.bin.gz').read_bytes())
    size = struct.unpack_from('<I', index)[0]
    keys = [entry['id'] for entry in json.loads(index[4:4+size])['tiles'] if not entry['id'].startswith('jk')]
    with ProcessPoolExecutor(5) as pool:
        data = {k:v for k,v in pool.map(venues,keys,chunksize=4) if v}
    print(Counter(row[1] for rows in data.values() for row in rows))
    assert sum(r[1]=='aeon' for rows in data.values() for r in rows) == 3
    assert any(r[1]=='walk' for rows in data.values() for r in rows)
    raw = json.dumps(data,separators=(',',':')).encode()
    Path('data/venues.bin.gz').write_bytes(pack(raw))
