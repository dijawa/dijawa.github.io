"""Place every petrol (SPBU) and gas (SPBG) station of greater Jakarta.

Two sources are merged: OpenStreetMap through the cached OpenFreeMap z14 tiles, and
Overture Places from raw/overture-fuel.json (written by `build_fuel.py fetch`).
Rows are [x, north, angle, brand, size, number, name]. Sizes index SIZES.
The name is only what a map adds to brand and number, often a street or district.
Shops that stand on a forecourt give way: the station has its own. Run this last,
after build_infrastructure.py and build_dining.py, because it edits their files.
Run `node tools/clear_fuel.mjs tall` before it, and `node tools/clear_fuel.mjs`
after it, which clears the detailed Jakarta tiles.
"""
import gzip
import io
import json
import math
import re
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import shapely as sh
from mapbox_vector_tile.decoder import TileData

from build_dining import SIZES as SHOPS, blocks, centre_buildings, coverage, oriented
from build_infrastructure import WIDTH, angle, project, roads, tracks
from squeeze import pack

SIZES = [(20, 15), (15, 12), (11, 9)]
# The last plot is only for the narrow station of PGN, end on to the street.
PLOTS = [*SIZES, (9, 13)]
AREA = (106.38, -6.76, 107.31, -6.06)
# The Dufan model covers this rectangle, a little more than the park itself.
DUFAN = sh.box(-578, 6140, -58, 6520)
# Stations that the detailed Jakarta tiles place already, from `node tools/clear_fuel.mjs find`.
DRAWN = [
    (106.1, -442, 'shell'), (-4163.1, -1939.2, 'shell'), (-3546.5, -1878, 'pertamina'), (-4122.6, -1374.2, 'pertamina'),
    (-4706.6, -925.2, 'shell'), (-3529, 771.2, 'pertamina'), (-3704.3, 529.9, 'pertamina'), (-3735.4, 603, 'bp'),
    (-3796.7, -6298.5, 'pertamina'), (-1815.6, -6407.2, 'vivo'), (-1625.8, -6533.4, 'pertamina'), (-1742.4, -6457.9, 'shell'),
    (222.4, -6584.1, 'shell'), (-144.2, -5240.5, 'pertamina'), (-1619.2, -4286.3, 'shell'), (-763.1, -1134.6, 'pertamina'),
    (-1877.1, 290.3, 'pertamina'), (-2669.5, 1610.3, 'vivo'), (131.8, -1051.3, 'shell'), (-3195.7, -2358.5, 'pertamina'),
    (-4273.6, 1586.8, 'shell'), (-4934.4, -4446.2, 'pertamina'), (-4496.7, -3695.1, 'shell'), (-5217.1, -6970.6, 'pertamina'),
    (-5248.4, -6813.7, 'pertamina'), (-1387.2, -5717.2, 'pertamina'), (-916.9, -7363.9, 'pertamina'), (-960.3, -7218.9, 'shell'),
    (-4191.1, -5289, 'pertamina'),
]
# The campus of PGN has a model of its own. On satellite images its
# gas station stands at the west end, beside the gate, with the canopy end on.
PGN = oriented(-2219.4, 2375.5, 88, 60, .091)
FIXED = {'SPBG PGN Ketapang': (-2300, 2319.2, .091, 3)}
OVERTURE = Path('raw/overture-fuel.json')

GAS = re.compile(r'spbb?g|\bbbg\b|\bcng\b|envogas|\b31[.\-]?a[.\-]\d{3}', re.I)
CODE = re.compile(r'\b3[1-4][\s.\-]*(\d{3})[\s.\-]*(\d{2})(?!\d)')
STATION = re.compile(r"""spb[ug]|spbbg|\bbbg\b|pom\ ?bensin|pompa\ bensin|pertamina|peteramina|\bshell?\b|\bbp\b|bp-?akr|
    \bvivo\b|petrol|gas\ station|^mobil$|indostation|exxon|\bcng\b|\bfuel\b""", re.I | re.X)
# Corner pumps, gas cylinder agents, chargers and things that merely stand at a station.
OTHER = re.compile(r"""pertamini|(pom|pump)\ ?mini|\bmini$|mini\ pom|\w*shop\b|eceran|\blobp\b|toilet|mus[ao]ll?a|masjid|\batm\b|vinfast|spkb?lu|spbkb|
    \bev\b|charg|swap|nitrogen|castrol|\bban\b|carzo|lpg|elpiji|agen\b|agent\b|pangkalan\ (gas|lpg|elpiji)|bengkel|\boli\b|\boil\b|cuci|wash|
    toko|kopi|cafe|resto|offtake|depot|\btbbm\b|meter|rinnai|institute|voltron|starvo|industri\b(?!.*coco)|kios|mikro|asep|kong\ janin|
    parkir|service|\bservis|halte|terminal\ bbm|tabung|\bsppb?e\b|spbe|spbt|graha\ cng|^pt\.?\ ?cng|ptte|muara\ tawar|\bspbb\b|alfamart|indomaret|sembako|mobiz|gazz|indonesia\ carigali""", re.I | re.X)


def brand(name, label=''):
    text = name.lower()
    if GAS.search(text):
        return 'gas'
    for key, pattern in [('shell', r'\bshell?\b'), ('vivo', r'\bvivo\b'), ('bp', r'\bbp\b|bp-?akr|\bakr\b'),
                         ('mobil', r'exxon|^mobil$|indostation')]:
        if re.search(pattern, text):
            return key
    if CODE.search(name) or re.search(r'pertamina|peteramina|\bco[cd]o\b|\bdodo\b', text):
        return 'pertamina'
    label = (label or '').lower()
    return 'vivo' if 'vivo' in label else label if label in ('shell', 'bp', 'pertamina') else ''


def number(name):
    hit = CODE.search(name)
    return f'{hit[0][:2]}.{hit[1]}.{hit[2]}' if hit else ''


def place(name):
    name = CODE.sub(' ', re.sub(r'(-\d+)?\s+(SOUTH|NORTH|WEST|EAST|CE?NTRAL|C\w+) (JKT|JAKARTA).*|-\d+( (BKS|BEKASI|JKT).*)?$', '', name, flags=re.I))
    name = re.sub(r'pom[ap]?\ ?bensin|pompa\ bensin|spbb?[ug]|spbu|peteramina|pertamina|petrol\ station|gas\ (station|bbg)|\bshell?\b|\bbp\b|\bakr\b|'
                  r'\bvivo\b|\bmobil\b|indostation|\bbbm\b|\bpt\b|\bsbpu\b|\bspbt\b|pasti\ pas|v-power|ultimate|british\ petroleum|non-subsidi|^coco$|^@|[\d.\-]*\d{4,}[\d.\-]*|[(),|/]', ' ', name, flags=re.I)
    name = re.sub(r'\s+', ' ', name).strip(' .-·&:@')
    if len(name) < 3 or re.fullmatch(r'[\d\s.\-A]+', name):
        return ''
    return re.sub(r'\b[a-z]', lambda m: m[0].upper(), name.lower() if name.isupper() and len(name) > 5 else name)[:36].strip()


def read(path):
    tx, ty = map(int, path.stem.split('-')[:2])
    tile, found = TileData(path.read_bytes()), []
    for layer in tile.tile.layers:
        if layer.name != 'poi':
            continue
        values = [tile.parse_value(v) for v in layer.values]
        for f in layer.features:
            tags = {layer.keys[k]: values[v] for k, v in zip(f.tags[::2], f.tags[1::2])}
            if f.type != 1 or tags.get('subclass') != 'fuel':
                continue
            a, b = ((v >> 1) ^ -(v & 1) for v in f.geometry[1:3])
            if 0 <= a < layer.extent and 0 <= b < layer.extent:
                lon = (tx+a/layer.extent)/16384*360-180
                lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(ty+b/layer.extent)/16384))))
                found.append((*project(lon, lat), re.sub(r'\s+', ' ', str(tags.get('name') or '')).strip()))
    return found


def fetch():
    """Save the Overture places that could be a station."""
    import pyarrow.compute as pc
    import pyarrow.parquet as pq
    import fetch_overture as o
    names = ('xmin', 'ymin', 'xmax', 'ymax')

    def one(item):
        key, size = item
        file = pq.ParquetFile(io.BufferedReader(o.HF(f'{o.B}/{key}', size), buffer_size=1 << 20))
        columns = [file.metadata.schema.column(i).path for i in range(file.metadata.num_columns)]
        groups = []
        for r in range(file.metadata.num_row_groups):
            west, south, east, north = (file.metadata.row_group(r).column(columns.index('bbox.'+n)).statistics for n in names)
            if west.min <= AREA[2] and east.max >= AREA[0] and south.min <= AREA[3] and north.max >= AREA[1]:
                groups.append(r)
        if not groups:
            return []
        table = file.read_row_groups(groups, columns=['names', 'brand', 'basic_category', 'confidence', 'bbox'])
        box = table.column('bbox').combine_chunks()
        inside = [pc.greater(box.field('xmin'), AREA[0]), pc.less(box.field('xmin'), AREA[2]),
                  pc.greater(box.field('ymin'), AREA[1]), pc.less(box.field('ymin'), AREA[3])]
        for test in inside[1:]:
            inside[0] = pc.and_(inside[0], test)
        return table.filter(inside[0]).to_pylist()

    with ThreadPoolExecutor(6) as pool:
        places = [r for rows in pool.map(one, o.keys(o.REL+'/theme=places/type=place/')) for r in rows]
    out = []
    for r in places:
        name, kind = (r['names'] or {}).get('primary') or '', r['basic_category'] or ''
        if kind in ('gas_station', 'fueling_station') or GAS.search(name):
            label = ((r['brand'] or {}).get('names') or {}).get('primary') or ''
            out.append([round(r['bbox']['xmin'], 6), round(r['bbox']['ymin'], 6), name, label, round(r['confidence'], 2)])
    OVERTURE.write_text(json.dumps(sorted(out), ensure_ascii=False))
    print(len(out))


def stations():
    paths = {p.stem: p for p in [*Path('raw/metro').glob('*.pbf'), *Path('raw/dki').glob('*.pbf')]}
    with ProcessPoolExecutor(4) as pool:
        osm = [r for group in pool.map(read, [paths[k] for k in sorted(paths)], chunksize=24) for r in group]
    # Named stations first, so that an unnamed copy joins them.
    rows = [(x, y, name, '', 2) for x, y, name in sorted(osm, key=lambda r: (not r[2], not number(r[2]), r))
            if not name or STATION.search(name) and not OTHER.search(name) or CODE.search(name)]
    rows = [(x, y, key, '', 3) for x, y, key in DRAWN]+rows
    more = [(*project(lon, lat), name, label, confidence) for lon, lat, name, label, confidence in json.loads(OVERTURE.read_text())]
    rows += sorted(((*r[:3], r[3], r[4]) for r in more
                    if (STATION.search(r[2]) or CODE.search(r[2])) and not OTHER.search(r[2]) and r[4] >= .35),
                   key=lambda r: (not number(r[2]), -r[4], r))
    return merge([r for r in rows if -50000 < r[0] < 51000 and -63000 < r[1] < 12000])


def merge(rows):
    """One station per place. Rows are [x, north, name, label, trust], the surest first."""
    kept, codes, counts = [], {}, Counter()
    for x, y, name, label, trust in rows:
        key, code = brand(name, label), number(name)
        twin = codes.get(code) if code else None
        if twin is None:
            # Overture points are often a street address, some way from the pumps.
            reach = 250 if key == 'gas' else 55 if trust == 2 else 130 if code else 200 if trust > .6 else 350
            # Shell, bp and Vivo list their own stations. A vaguer copy adds nothing nearby.
            if trust < .9 and key in ('shell', 'bp', 'vivo'):
                reach = 1200
            near = [s for s in kept if trust < 3 and math.hypot(s['x']-x, s['y']-y) < max(reach, 110 if s['tile'] else 0) and (s['brand'] == key or 'gas' not in (s['brand'], key)
                    and not (s['brand'] and key)) and not (code and s['code'] and s['code'] != code)]
            twin = min(near, key=lambda s: math.hypot(s['x']-x, s['y']-y), default=None)
            # The operator's own entry knows about a change of brand.
            if twin is None and .95 <= trust <= 1 and key in ('shell', 'bp', 'vivo'):
                twin = next((s for s in kept if math.hypot(s['x']-x, s['y']-y) < 40 and s['brand'] != 'gas' and not s['tile']), None)
                if twin:
                    twin.update(brand=key, code='', name=name)
        if twin is None:
            twin = {'x': x, 'y': y, 'brand': key, 'code': code, 'name': name, 'tile': trust == 3, 'source': 'osm' if trust >= 2 else 'overture'}
            kept.append(twin)
            counts[twin['source']] += 1
        else:
            twin['brand'] = twin['brand'] or key
            twin['code'] = twin['code'] or code
            twin['name'] = name if twin['name'] in ('', 'shell', 'bp', 'vivo', 'pertamina') else twin['name']
        if twin['code']:
            codes[twin['code']] = twin
    print('sources', dict(counts))
    for s in kept:
        s['brand'] = s['brand'] or 'pertamina'
    return sorted(kept, key=lambda s: (round(s['x']), round(s['y']), s['name']))


def own(shape, polygon, height):
    """A mapped block that is mostly on the plot is the station itself, with a guessed height."""
    return height < 25 and polygon.intersection(shape).area > polygon.area*.45


def build(found):
    lines, cls, grades = zip(*roads())
    streets, solid = sh.STRtree(lines), None
    centre = centre_buildings()
    tall = [(p, 99) for p in [*blocks(), DUFAN, PGN]]+[(p, h) for p, h in centre if h > 12]
    for h, *flat in json.loads(Path('raw/tile-tall.json').read_text()):
        hull = sh.MultiPoint(list(zip(flat[::2], flat[1::2]))).convex_hull
        if hull.geom_type == 'Polygon':
            tall.append((hull, h))
    solid = sh.STRtree([p for p, _ in tall])
    low = sh.STRtree([p for p, _ in centre])
    rail = sh.STRtree([t for _, _, t in tracks()])
    covered = coverage()
    path = Path('data/infrastructure.bin.gz')
    base = json.load(gzip.open(path))
    base['lots'] = [r for r in base['lots'] if r[3] != 'fuel']
    dining = json.load(gzip.open('data/dining.bin.gz'))
    grid = defaultdict(list)

    def reserve(shape, owner):
        x0, y0, x1, y1 = shape.bounds
        for i in range(int(x0//50), int(x1//50)+1):
            for j in range(int(y0//50), int(y1//50)+1):
                grid[i, j].append((shape, owner))

    def clashes(shape):
        x0, y0, x1, y1 = shape.bounds
        seen = {}
        for i in range(int(x0//50), int(x1//50)+1):
            for j in range(int(y0//50), int(y1//50)+1):
                for other, owner in grid.get((i, j), ()):
                    if id(other) not in seen and other.intersects(shape):
                        seen[id(other)] = owner
        return list(seen.values())

    for key in ('lots', 'life'):
        for r in base[key]:
            w, d = (33, 21) if r[3] == 'rest' else (7, 6) if key == 'lots' else r[4:6]
            reserve(oriented(*r[:2], w, d, r[2]), ('rest' if r[3] == 'rest' else key, r))
    for r in dining:
        if r[4] < 3:
            reserve(oriented(*r[:2], *SHOPS[r[4]], r[2]), ('dining', r))

    def cost(shape, size, away):
        """Lower is better. None means that the plot is impossible."""
        if len(rail.query(shape, 'dwithin', 6)):
            return None
        for j in streets.query(shape, 'dwithin', 12):
            if not (grades[j] and (grades[j][1] or any(abs(h) > 3 for h in grades[j][2][1::2]))) \
                    and lines[j].distance(shape) < WIDTH[cls[j]]/2+.3:
                return None
        taken = clashes(shape)
        if any(kind in ('fuel', 'rest') for kind, _ in taken):
            return None
        x0, y0, x1, y1 = shape.bounds
        cells = [covered(x0+(i+.5)*(x1-x0)/6, y0+(j+.5)*(y1-y0)/6) for i in range(6) for j in range(6)]
        return away*.35+size*9+len(taken)*6+sum(30+tall[i][0].intersection(shape).area*.15 for i in solid.query(shape, 'intersects')
                                                       if not own(shape, *tall[i])) \
            + sum(3 for i in low.query(shape, 'intersects') if centre[i][0].area > 700)+sum(cells)*.5

    out, removed, report = [], [], Counter()
    for s in found:
        p = sh.Point(s['x'], s['y'])
        rest = next((r for r in base['lots'] if r[3] == 'rest' and math.hypot(r[0]-p.x, r[1]-p.y) < 90), None)
        if rest and s['brand'] != 'gas':
            # The rest area model has its own forecourt.
            rest[4:] = [s['brand']]
            report['rest area'] += 1
            continue
        best = None
        if s['name'] in FIXED:
            u, v, a, size = FIXED[s['name']]
            best = (0, u, v, a, size, oriented(u, v, *PLOTS[size], a), 0)
        for reach, slides in () if best else ((45, (0, 7, -7, 15, -15)), (90, (0, 25, -25, 40, -40, 60, -60, 85, -85)), (220, range(-160, 161, 20)), (420, range(-160, 161, 20))):
            near = sorted(streets.query(p, 'dwithin', reach), key=lambda i: (cls[i] == 0, lines[i].distance(p)))[:6]
            for i in near:
                line = lines[i]
                for slide in slides:
                    at = line.project(p)+slide
                    if not 0 <= at <= line.length and slide:
                        continue
                    q, a = line.interpolate(at), angle(line, at)
                    if (p.x-q.x)*math.sin(a)-(p.y-q.y)*math.cos(a) > 0:
                        a += math.pi
                    for flip in (0, math.pi):
                        for size, (w, d) in enumerate(SIZES):
                            t = a+flip
                            edge = WIDTH[cls[i]]/2+d+.8
                            for gap in (0, 6, 14):
                                back = edge+gap
                                u, v = q.x-back*math.sin(t), q.y+back*math.cos(t)
                                away = math.hypot(u-p.x, v-p.y)
                                if best and away*.35+size*9 >= best[0]:
                                    continue
                                shape = oriented(u, v, w, d, t)
                                c = cost(shape, size, away)
                                if c is not None and (best is None or c < best[0]):
                                    best = (c, u, v, t, size, shape, away)
            # Look further when the plot is cut by a tall building.
            if best and best[0] < 40:
                break
        if best is None:
            report['no plot'] += 1
            print('no plot', s)
            continue
        _, u, v, a, size, shape, away = best
        removed += [o for o in clashes(shape)]
        reserve(shape, ('fuel', None))
        report[f'size {size}'] += 1
        report['moved over 60 m'] += away > 60
        out.append([round(u, 1), round(v, 1), round((a+math.pi) % (2*math.pi)-math.pi, 4), s['brand'], size, s['code'], place(s['name'])])
    # The page leaves these mapped buildings out, by their place in jakpus.bin.gz.
    razed = set()
    for r in out:
        shape = oriented(r[0], r[1], *PLOTS[r[4]], r[2])
        for i in low.query(shape.buffer(-.7), 'intersects'):
            polygon, h = centre[i]
            if h > 12 and not own(shape, polygon, h):
                print('still cut', r, round(h), round(polygon.area), round(polygon.intersection(shape).area))
            else:
                razed.add(int(i))
    base['razed'] = sorted(razed)
    print(len(razed), 'razed')
    gone = {id(r) for _, r in removed}
    for kind, r in removed:
        if kind == 'dining':
            r[4] = 3
    for key in ('lots', 'life'):
        base[key] = [r for r in base[key] if id(r) not in gone]
    print(dict(report), Counter(k for k, _ in removed))
    for name, data in (('infrastructure', base), ('dining', dining), ('fuel', out)):
        target = Path(f'data/{name}.bin.gz')
        target.write_bytes(pack(json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()))
    return out


if __name__ == '__main__':
    if sys.argv[1:] == ['fetch']:
        fetch()
    else:
        result = build(stations())
        print(len(result), Counter(r[3] for r in result), sum(bool(r[5]) for r in result), 'numbered')
