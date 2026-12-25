"""Petrol stations, minimarkets, markets and restaurants outside greater Jakarta.

    python3 tools/build_kota.py fetch    save the sources in raw/kota-*.json
    python3 -u tools/build_kota.py       write data/kota-<region>.bin.gz

Sources are OpenStreetMap, through the OpenFreeMap z14 tiles, and Overture Places.
greater Jakarta has data of its own, see build_fuel.py, build_dining.py and
build_infrastructure.py, whose brands and plots are used here too. Run it again
when a region, its tiles or its landmarks change. The page checks the landmarks
once more, so an older file never puts a shop inside a new one.

A file holds {keys, tiles}. A tile is [x, north, fuel, shops, markets, dining] with
one flat list per kind, in decimetres from that place and thousandths of a radian:
fuel [x, n, a, brand, size, number, name], shops [x, n, a, brand], markets [x, n, a]
and dining [x, n, a, design, form, name]. Forms are those of build_dining.py.
"""
import gzip
import io
import json
import math
import re
import struct
import subprocess
import sys
import time
import unicodedata
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np
import shapely as sh
from mapbox_vector_tile.decoder import TileData

import build_dining as dining
import build_fuel as fuel
from build_infrastructure import WIDTH, angle, project, storefront
from squeeze import pack, unpack_grades

OSM, OVERTURE, TILES = Path('raw/kota-osm.json'), Path('raw/kota-places.json'), Path('raw/kota')
AREA = (105.0, -8.9, 116.4, -5.0)
KINDS = {'fuel', 'convenience', 'supermarket', 'pharmacy', 'marketplace', *dining.KINDS}
PLACES = {'restaurant', 'casual_eatery', 'cafe', 'coffee_shop', 'fast_food_restaurant', 'food_truck_stand', 'food_and_beverage_store', 'food_and_drink',
          'convenience_store', 'gas_station', 'fueling_station', 'pharmacy_and_drug_store', 'farmers_market', 'market', 'shopping'}
EAT = {'restaurant', 'casual_eatery', 'cafe', 'coffee_shop', 'fast_food_restaurant', 'food_truck_stand'}
# Greater Jakarta as its own scripts see it, x and north.
OLD = (-50000, -63000, 51000, 12000)
SHOP, MARKET = (7, 6), (21, 15)
BRANDS = ['indomaret', 'alfamart', 'alfamidi', 'indomaretpoint', 'familymart', 'lawson', 'kimia', 'k24', 'mini']
NOT_FOOD = re.compile(r'\bjual\b|catering|katering|frozen|reseller|\btoko\b(?!.*(kopi|roti|kue|es ))|distributor|\bkost?\b|kontrakan|wi-?fi|rental|laundry|salon|'
                      r'\bhotel\b|villa|homestay|\bjasa\b|grosir|supplier|\bpt\b|\bcv\b|olshop|online|bengkel|https?|www|\d{6,}|snack|agen\b|konveksi|fotocopy|'
                      r'pom bensin|pertamina|alfamart|indomaret|wedding|studio|sekolah|\bsdn?\b|\bsmp|\bsma|\bsmk|masjid|rumah sakit|\bpasar\b|perum', re.I)

# Looks of a region for kitchens without a brand of their own.
JAVA, WEST, EAST = {'jogjasolo', 'semarang', 'muria', 'karimunjawa', 'jatengbarat'}, {'bandung', 'priangan', 'sukabumi', 'cirebon', 'banten', 'jabodetabek'}, \
    {'surabaya', 'malang', 'madiun', 'jember', 'ujungtimur', 'bawean'}


def regional(key, region, area):
    if key == 'angkringan':
        return 'hik'
    if key == 'warteg' and region in ('jatengbarat', 'cirebon', 'semarang'):
        return 'wartegal'
    if key == 'sunda':
        return 'limasan' if region in JAVA else 'saung' if region in WEST else 'pendopo' if region in EAST else key
    if key == 'sate' and region in ('madura', 'kangean', 'masalembu'):
        return 'madura'
    return key


# ---------------------------------------------------------------- sources
def meta(path):
    raw = gzip.decompress(Path(path).read_bytes())
    end = 4+struct.unpack_from('<I', raw)[0]
    return json.loads(raw[4:end]), raw, end


def tile_folders():
    """Every map tile as (region, id, folder), and the outline and districts of its overview."""
    grades = {k: unpack_grades(v) for k, v in json.load(gzip.open('data/grades.bin.gz')).items()}
    for path in sorted(Path('data').glob('metro*.bin.gz')):
        name = path.name[:-7]
        index = meta(path)[0]
        own = name[6:] or None
        for t in index['tiles']:
            letters = re.match('[a-z]*', t['id'])[0]
            region = own or {'bd': 'bandung', 'jk': None}.get(letters, 'jabodetabek')
            folder = 'metro' if own in (None, 'cirebon') else name
            yield region, t['id'], Path(f'assets/{folder}/metro-{t["id"]}.bin.gz'), t['bounds'], unpack_grades(t.get('grades') or grades.get(t['id'], {}))


def read(path):
    tx, ty = map(int, path.stem.split('-')[:2])
    data = path.read_bytes()
    found = []
    if not data:
        return found
    tile = TileData(data)
    for layer in tile.tile.layers:
        if layer.name != 'poi':
            continue
        values = [tile.parse_value(v) for v in layer.values]
        for f in layer.features:
            tags = {layer.keys[k]: values[v] for k, v in zip(f.tags[::2], f.tags[1::2])}
            if f.type != 1 or tags.get('subclass') not in KINDS:
                continue
            a, b = ((v >> 1) ^ -(v & 1) for v in f.geometry[1:3])
            if 0 <= a < layer.extent and 0 <= b < layer.extent:
                lon = (tx+a/layer.extent)/16384*360-180
                lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(ty+b/layer.extent)/16384))))
                found.append([round(lon, 6), round(lat, 6), tags['subclass'], re.sub(r'\s+', ' ', str(tags.get('name') or '')).strip()])
    return found


def fetch():
    import requests
    import pyarrow.compute as pc
    import pyarrow.parquet as pq
    import fetch_overture as o
    head = {'User-Agent': 'diorama-builder'}
    paths = {p.stem: p for d in ('raw/metro', 'raw/dki', TILES) for p in Path(d).glob('*.pbf')}
    names = {re.search(r'\d{5}-\d+$', i)[0]+'-14' for _, i, *_ in tile_folders() if re.search(r'\d{5}-\d+$', i)}
    TILES.mkdir(exist_ok=True)
    template = requests.get('https://tiles.openfreemap.org/planet', timeout=30, headers=head).json()['tiles'][0]

    def tile(name):
        x, y, z = name.split('-')
        for attempt in range(6):
            try:
                r = requests.get(template.format(x=x, y=y, z=z), timeout=40, headers=head)
                if r.status_code not in (204, 404):
                    r.raise_for_status()
                (TILES/(name+'.pbf')).write_bytes(r.content if r.status_code == 200 else b'')
                return
            except requests.RequestException:
                time.sleep(2+3*attempt)
        sys.exit('Petak tidak terunduh: '+name)
    with ThreadPoolExecutor(8) as pool:
        list(pool.map(tile, sorted(names-paths.keys())))
    paths = {p.stem: p for d in ('raw/metro', 'raw/dki', TILES) for p in Path(d).glob('*.pbf')}
    with ProcessPoolExecutor(2) as pool:
        rows = [r for group in pool.map(read, [paths[k] for k in sorted(paths)], chunksize=60) for r in group]
    OSM.write_text(json.dumps(rows, ensure_ascii=False))
    print(len(rows), 'OSM', Counter(r[2] for r in rows))

    def places(item):
        key, size = item
        file = pq.ParquetFile(io.BufferedReader(o.HF(f'{o.B}/{key}', size), buffer_size=1 << 20))
        columns = [file.metadata.schema.column(i).path for i in range(file.metadata.num_columns)]
        out = []
        for i in range(file.metadata.num_row_groups):
            w, s, e, n = (file.metadata.row_group(i).column(columns.index('bbox.'+k)).statistics for k in ('xmin', 'ymin', 'xmax', 'ymax'))
            if w.min > AREA[2] or e.max < AREA[0] or s.min > AREA[3] or n.max < AREA[1]:
                continue
            table = file.read_row_group(i, columns=['names', 'brand', 'basic_category', 'confidence', 'bbox'])
            table = table.filter(pc.is_in(table['basic_category'], value_set=__import__('pyarrow').array(sorted(PLACES))))
            for p in table.to_pylist():
                x, y = p['bbox']['xmin'], p['bbox']['ymin']
                if AREA[0] < x < AREA[2] and AREA[1] < y < AREA[3]:
                    out.append([round(x, 6), round(y, 6), (p['names'] or {}).get('primary') or '',
                                ((p['brand'] or {}).get('names') or {}).get('primary') or '', p['basic_category'], round(p['confidence'] or 0, 2)])
        return out
    with ThreadPoolExecutor(4) as pool:
        rows = sorted(r for group in pool.map(places, o.keys(o.REL+'/theme=places/type=place/')) for r in group)
    OVERTURE.write_text(json.dumps(rows, ensure_ascii=False))
    print(len(rows), 'Overture', Counter(r[4] for r in rows))


class Near:
    """Points in squares, to ask quickly what lies within a distance."""
    def __init__(self, size=250):
        self.size, self.grid = size, defaultdict(list)

    def add(self, x, y, item=None):
        self.grid[int(x//self.size), int(y//self.size)].append((x, y, item))

    def get(self, x, y, r):
        s = self.size
        for i in range(int((x-r)//s), int((x+r)//s)+1):
            for j in range(int((y-r)//s), int((y+r)//s)+1):
                for u, v, item in self.grid.get((i, j), ()):
                    if math.hypot(u-x, v-y) < r:
                        yield item


def clean(name):
    name = unicodedata.normalize('NFKC', name)
    name = re.sub(r'\s+', ' ', re.sub(r"[^\w\s.,&'()/+\-·!]", ' ', name)).strip(' .,-')
    name = re.sub(r'\b[^\W\d_]\w*', lambda m: m[0].capitalize(), name.lower()) if name.isupper() and len(name) > 6 else name
    return name[:44].strip() if re.search('[A-Za-z]{2}', name) else ''


def sources():
    """All points of interest as [kind, x, north, ...], the surest first."""
    osm = [(*project(lon, lat), kind, name) for lon, lat, kind, name in json.loads(OSM.read_text())]
    more = [(*project(lon, lat), name, label, kind, trust) for lon, lat, name, label, kind, trust in json.loads(OVERTURE.read_text())]
    inside = lambda r: not (OLD[0] < r[0] < OLD[2] and OLD[1] < r[1] < OLD[3])

    rows = [(x, y, name, '', 2) for x, y, kind, name in sorted(osm, key=lambda r: (not r[3], not fuel.number(r[3]), r))
            if kind == 'fuel' and (not name or fuel.STATION.search(name) and not fuel.OTHER.search(name) or fuel.CODE.search(name))]
    rows += sorted(((x, y, name, label, trust) for x, y, name, label, kind, trust in more
                    if (kind in ('gas_station', 'fueling_station') or fuel.GAS.search(name)) and trust >= .35
                    and (fuel.STATION.search(name) or fuel.CODE.search(name)) and not fuel.OTHER.search(name)),
                   key=lambda r: (not fuel.number(r[2]), -r[4], r))
    pumps = fuel.merge([r for r in rows if inside(r)])

    # Shops: OpenStreetMap, then Overture where that brand is not there yet.
    shops, seen = [], Near()
    def shop(x, y, name, kind):
        key = storefront(kind, name)
        return key if key in BRANDS else None
    found = [(0, 1, x, y, shop(x, y, name, 'convenience' if kind != 'pharmacy' else kind), name) for x, y, kind, name in osm if kind in ('convenience', 'supermarket', 'pharmacy')]
    found += [(1, trust, x, y, shop(x, y, name, 'pharmacy' if kind == 'pharmacy_and_drug_store' else 'convenience'), name)
              for x, y, name, label, kind, trust in more if trust >= .5 and kind in ('convenience_store', 'pharmacy_and_drug_store', 'food_and_beverage_store', 'shopping')]
    for source, trust, x, y, key, name in sorted(found, key=lambda r: (r[4] == 'mini', r[0], -r[1], r[2], r[3])):
        if not key or not inside((x, y)):
            continue
        # Without a brand only what calls itself a minimarket.
        if key == 'mini' and not re.search(r'\bmini ?market|swalayan|\w*mart\b', name, re.I):
            continue
        family = 'indomaret' if key.startswith('indomaret') else key
        reach = 140 if source else 60
        if any(k == family or 'mini' == key for k in seen.get(x, y, reach)):
            continue
        seen.add(x, y, family)
        shops.append((x, y, key))

    markets, seen = [], Near(700)
    rows = [(x, y, name) for x, y, kind, name in osm if kind == 'marketplace']
    rows += [(x, y, name) for x, y, name, label, kind, trust in more if kind in ('farmers_market', 'market') and trust >= .8 and re.match(r'pasar\b', name, re.I)]
    for x, y, name in rows:
        if inside((x, y)) and not any(seen.get(x, y, 500)):
            seen.add(x, y, 1)
            markets.append((x, y))

    food, seen = [], Near(200)
    rows = [(x, y, kind, clean(name), 0, 2) for x, y, kind, name in osm if kind in dining.KINDS]
    rows += sorted(((x, y, '', clean(name), 1, trust) for x, y, name, label, kind, trust in more if kind in EAT and not NOT_FOOD.search(name)), key=lambda r: (-r[5], r))
    for x, y, kind, name, source, trust in rows:
        if len(name) < 3 or not inside((x, y)):
            continue
        key = dining.design(kind, name)
        known = key in dining.NAMED
        if source and trust < (.6 if known else .7 if key in ("angkringan", "warteg") else .8):
            continue
        flat = re.sub('[^a-z0-9]', '', name.lower())
        if any(k == flat or known and k == key for k in seen.get(x, y, 180 if source else 45)):
            continue
        seen.add(x, y, key if known else flat)
        food.append((x, y, key, name, source, known))
    food.sort(key=lambda r: (not r[5], r[4], round(r[0]), round(r[1]), r[3]))
    return pumps, shops, markets, food


# ---------------------------------------------------------------- placing
def load(rows, points):
    """The map around the points: streets, rails, water and buildings."""
    lines, cls, high, rails, water, streams = [], [], [], [], [], []
    boxes, heights, named = [], [], []
    wanted = np.array(sorted({(int(x//100)+i, int(y//100)+j) for x, y in points for i in (-2, -1, 0, 1, 2) for j in (-2, -1, 0, 1, 2)}))
    wanted = wanted[:, 0]*100000+wanted[:, 1]
    for own, path, grades in rows:
        tile, raw, end = meta(path)
        for i, (c, p) in enumerate(tile['roads']):
            if len(p) < 4:
                continue
            line = sh.LineString(list(zip(p[::2], p[1::2])))
            if c < 7:
                lines.append(line)
                cls.append(c)
                high.append(str(i) in grades)
            else:
                (rails if c == 7 else streams).append(line)
        water += [sh.Polygon(list(zip(p[::2], p[1::2]))).buffer(0) for p in tile['water'] if len(p) >= 6]
        n = tile['count']
        if not n:
            continue
        b = np.frombuffer(raw, '<i2', n*6, len(raw)-n*12).reshape(n, 6).astype(float)
        x, y, w, d, a, h = tile['x']+b[:, 0]/2, tile['y']+b[:, 1]/2, b[:, 2]/8, b[:, 3]/8, b[:, 4]/1000, b[:, 5]/10
        name = np.zeros(n, bool)
        for _, u, z, *_ in tile.get('places', []):
            du, dv = u-x, -z-y
            out = np.hypot(np.maximum(0, abs(du*np.cos(a)+dv*np.sin(a))-w), np.maximum(0, abs(dv*np.cos(a)-du*np.sin(a))-d))
            i = int(out.argmin())
            if out[i] < 8:
                name[i] = True
        near = np.isin(np.floor(x/100).astype(int)*100000+np.floor(y/100).astype(int), wanted)
        x, y, w, d, a, h, name = (v[near] for v in (x, y, w, d, a, h, name))
        c, s = np.cos(a), np.sin(a)
        corner = np.stack([np.stack([x+i*w*c-j*d*s, y+i*w*s+j*d*c], -1) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 1)
        if len(corner):
            boxes.append(sh.polygons(corner))
            # A named or tall building stays, also one that another region draws.
            heights.append(np.where(name | (h > 12) | (not own), 99, h))
    return (lines, cls, high, rails, water, streams, np.concatenate(boxes) if boxes else np.array([]), np.concatenate(heights) if heights else np.array([]))


def build(job):
    region, tiles, lands, rows, sites, old = job
    pumps, shops, markets, food = rows
    everything = [(p['x'], p['y']) for p in pumps]+[r[:2] for r in [*shops, *markets, *food]]
    lines, cls, high, rails, water, streams, boxes, heights = load(tiles, everything)
    streets, rail, lakes, brooks, blocks = map(sh.STRtree, (lines, rails, water, streams, boxes))
    area = sh.area(boxes) if len(boxes) else np.array([])
    ground = sh.union_all(lands)
    sh.prepare(ground)
    own_sites = sh.STRtree(sites)
    placed = Near(60)
    for x, y, a, w, d in old:
        placed.add(x, y, dining.oriented(x, y, w, d, a))

    def clear(shape, least, rough=False, small=False):
        """Whether nothing that must stay is on the plot."""
        c = shape.centroid
        if not ground.contains(shape) or any(q.distance(shape) < .4 for q in placed.get(c.x, c.y, 64)):
            return False
        if len(rail.query(shape, 'dwithin', 8)) or len(lakes.query(shape, 'dwithin', 2)) or len(brooks.query(shape, 'dwithin', 5.5)):
            return False
        if len(own_sites.query(shape, 'dwithin', 3)):
            return False
        for j in streets.query(shape, 'dwithin', 12):
            if (cls[j] < 6 or not rough) and lines[j].distance(shape) < WIDTH[cls[j]]/2+.3:
                return False
        if not small:
            for i in blocks.query(shape, 'intersects'):
                if heights[i] > 12 or area[i] > least:
                    return False
        return True

    def spots(x, y, w, d, reach, slides, gaps, far, most=4):
        """Plots along the streets around a place, the nearest street first."""
        p = sh.Point(x, y)
        near = sorted(streets.query(p, 'dwithin', reach), key=lambda i: (cls[i] == 6, lines[i].distance(p)))[:most]
        for i in near:
            if cls[i] == 0 or cls[i] == 6 or high[i]:
                continue
            line = lines[i]
            for slide in slides:
                at = line.project(p)+slide
                if slide and not 0 <= at <= line.length:
                    continue
                q, a = line.interpolate(at), angle(line, at)
                if (x-q.x)*math.sin(a)-(y-q.y)*math.cos(a) > 0:
                    a += math.pi
                for flip in (0, math.pi) if len(slides) > 6 else (0,):
                    for gap in gaps:
                        t, back = a+flip, WIDTH[cls[i]]/2+d+1+gap
                        u, v = q.x-back*math.sin(t), q.y+back*math.cos(t)
                        if math.hypot(u-x, v-y) < far:
                            yield math.hypot(u-x, v-y), u, v, (t+math.pi) % (2*math.pi)-math.pi

    out, report = defaultdict(list), Counter()

    def keep(kind, x, y, a, size, *row):
        plot = dining.oriented(x, y, *size, a)
        placed.add(x, y, plot)
        out[kind].append([x, y, a, *row])

    for s in pumps:
        best = None
        for reach, slides, far in ((60, (0, 8, -8, 16, -16, 28, -28), 70), (150, range(-120, 121, 15), 160), (320, range(-240, 241, 24), 330)):
            for size, (w, d) in enumerate(fuel.SIZES):
                for away, x, y, a in spots(s['x'], s['y'], w, d, reach, slides, (0, 6), far):
                    cost = away*.35+size*9
                    if best and cost >= best[0]:
                        continue
                    shape = dining.oriented(x, y, w, d, a)
                    if clear(shape, 2500, True):
                        cost += .02*sum(boxes[i].intersection(shape).area for i in blocks.query(shape, 'intersects'))
                        if best is None or cost < best[0]:
                            best = (cost, x, y, a, size)
            if best:
                break
        if best:
            _, x, y, a, size = best
            keep('fuel', x, y, a, fuel.SIZES[size], s['brand'], size, s['code'], fuel.place(s['name']))
        else:
            report['fuel left out'] += 1
    for kind, group, (w, d), tries in (
            ('shops', shops, SHOP, ((45, (0, 5, -5, 10, -10, 16, -16), 35, 700), (60, range(-60, 61, 10), 75, 2500))),
            ('markets', markets, MARKET, ((60, (0, 10, -10, 20, -20), 60, 700), (110, range(-100, 101, 20), 120, 2500)))):
        for x, y, *row in group:
            for reach, slides, far, least in tries:
                spot = next((r for r in sorted(spots(x, y, w, d, reach, slides, (0, 4), far)) if clear(dining.oriented(*r[1:3], w, d, r[3]), least)), None)
                if spot:
                    keep(kind, *spot[1:], (w, d), *row)
                    break
            else:
                report[kind+' left out'] += 1
    for x, y, key, name, source, known in food:
        look, row = regional(key, region, None), None
        for form, slides in ((0, (0, 7, -7)), (1, (0, 4, -4, 8, -8)), (2, (0, 3, -3))):
            w, d = dining.SIZES[form]
            far = 45 if form == 2 else d+22
            for _, u, v, a in spots(x, y, w, d, 40, slides, (.6, 6) if form < 2 else (0,), far, 3):
                if clear(dining.oriented(u, v, w, d, a), 700, small=form == 2):
                    row = (u, v, a, (w, d), look, form, name)
                    break
            if row:
                break
        if row:
            keep('dining', *row)
        elif source == 0 or known:
            # Inside a mall or a block without a free front: only its name.
            out['dining'].append([x, y, 0, look, 3, name])
        else:
            report['food left out'] += 1
    return region, dict(out), report


def main(only=()):
    tiles = [r for r in tile_folders() if r[2].exists()]
    lands, areas = {}, {}
    for path in sorted(Path('data').glob('metro*.bin.gz')):
        index = meta(path)[0]
        ring = lambda r: sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0)
        name = path.name[6:-7] or 'metro'
        lands[name] = [ring(r) for r in index['land']]
        areas[name] = {k: sh.union_all([ring(r) for r in v]) for k, v in index['areas'].items()}
    # Every place belongs to one map tile.
    own = [t for t in tiles if t[0] and not (t[0] == 'jabodetabek' and OLD[0] <= t[3][0] and t[3][2] <= OLD[2] and OLD[1] <= t[3][1] and t[3][3] <= OLD[3])]
    grid = Near(3000)
    for i, t in enumerate(own):
        x0, y0, x1, y1 = t[3]
        grid.add((x0+x1)/2, (y0+y1)/2, i)
    trees = {k: sh.STRtree(v) for k, v in lands.items()}
    of = lambda region: 'metro' if region in ('bandung', 'jabodetabek') else region

    def tile_at(x, y):
        for i in sorted(grid.get(x, y, 1800)):
            region, _, _, (x0, y0, x1, y1), _ = own[i]
            if x0 <= x <= x1 and y0 <= y <= y1 and len(trees[of(region)].query(sh.Point(x, y), 'intersects')):
                return i
    groups = defaultdict(lambda: ([], [], [], []))
    for k, rows in enumerate(sources()):
        for r in rows:
            i = tile_at(*((r['x'], r['y']) if k == 0 else r[:2]))
            if i is not None:
                groups[own[i][0]][k].append(r)
    rings = [sh.Polygon(list(zip(r[1::2], r[2::2]))).buffer(0) for r in json.loads(subprocess.run(['node', 'tools/kota-sites.mjs'], capture_output=True, check=True, text=True).stdout)]
    old = [(*r[:3], *dining.SIZES[r[4]]) for r in json.load(gzip.open('data/dining.bin.gz')) if r[4] < 3]
    old += [(*r[:3], *fuel.PLOTS[r[4]]) for r in json.load(gzip.open('data/fuel.bin.gz'))]
    base = json.load(gzip.open('data/infrastructure.bin.gz'))
    old += [(*r[:3], *((33, 21) if r[3] == 'rest' else SHOP)) for r in base['lots']]+[(*r[:3], *r[4:6]) for r in base['life']]
    jobs = []
    for region, rows in sorted(groups.items(), key=lambda g: -sum(map(len, g[1]))):
        if only and region not in only:
            continue
        mine = [t[3] for t in own if t[0] == region]
        x0, y0, x1, y1 = min(b[0] for b in mine)-400, min(b[1] for b in mine)-400, max(b[2] for b in mine)+400, max(b[3] for b in mine)+400
        around = sh.STRtree([sh.box(*b).buffer(400) for b in mine])
        near = [(t[0] == region, t[2], t[4]) for t in tiles if t[0] == region or len(around.query(sh.box(*t[3]), 'intersects'))]
        jobs.append((region, near, lands[of(region)], rows, [r for r in rings if r.intersects(sh.box(x0, y0, x1, y1))],
                     [r for r in old if x0 < r[0] < x1 and y0 < r[1] < y1]))
    total, districts = Counter(), {}
    with ProcessPoolExecutor(2) as pool:
        for region, found, report in pool.map(build, jobs):
            table, keys = {}, sorted({r[3] for kind in ('fuel', 'shops', 'dining') for r in found.get(kind, [])})
            for k, kind in enumerate(('fuel', 'shops', 'markets', 'dining')):
                for x, y, a, *row in found.get(kind, []):
                    i = tile_at(x, y)
                    if i is None or own[i][0] != region:
                        report['beyond its region'] += 1
                        continue
                    _, name, _, (x0, y0, x1, y1), _ = own[i]
                    entry = table.setdefault(name, [round((x0+x1)/2), round((y0+y1)/2), [], [], [], []])
                    if row:
                        row[0] = keys.index(row[0])
                    entry[2+k] += [round((x-entry[0])*10), round((y-entry[1])*10), round(a*1000), *row]
                    where = next((n for n, p in areas[of(region)].items() if p.contains(sh.Point(x, y))), region)
                    districts.setdefault((region, where), Counter())[kind if kind != 'dining' or row[1] < 3 else 'names'] += 1
                    total[kind] += 1
            path = Path(f'data/kota-{region}.bin.gz')
            path.write_bytes(pack(json.dumps(dict(keys=keys, tiles=dict(sorted(table.items()))), ensure_ascii=False, separators=(',', ':')).encode()))
            print(region, {k: len(v) for k, v in found.items()}, dict(report), path.stat().st_size, flush=True)
    for (region, where), n in sorted(districts.items()):
        print(f'  {region} · {where}: {n["fuel"]} SPBU, {n["shops"]} minimarket, {n["markets"]} pasar, {n["dining"]} tempat makan, {n["names"]} nama saja')
    print(dict(total), sum(p.stat().st_size for p in Path('data').glob('kota-*.bin.gz')))


if __name__ == '__main__':
    if sys.argv[1:] == ['fetch']:
        fetch()
    else:
        main(sys.argv[1:])
