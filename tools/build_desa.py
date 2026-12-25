"""What makes a village: mosques, schools, village halls, graves, football fields,
guard posts, sugar mills, factory halls and fishing beaches outside greater Jakarta.

    python3 tools/build_desa.py fetch    save the places in raw/desa-places.json
    python3 tools/build_desa.py          write data/desa-<region>.bin.gz

Names and points come from Overture Places, areas from the OpenStreetMap land use
that tools/build_cover.py saves in raw/tutupan/ov/. A mosque or school takes the
footprint of the building at its point. Prayer houses and guard posts that nobody
mapped are estimates: at most one of each in 420 m. Run it again after the
regions, their landmarks or build_kota.py change.

A file is {tiles: {id: [x, north, [things], [walks]]}}, in decimetres from that
place and thousandths of a radian: things [kind, x, n, a, w, d], walks [kind, x, n, u, v].
KINDS and WALKS below have the order of src/desa.js.
"""
import gzip
import io
import json
import math
import re
import subprocess
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np
import shapely as sh

from build_infrastructure import WIDTH, project
from build_kota import MARKET, OLD, Near, meta, tile_folders
from squeeze import pack

KINDS = ['masjid', 'musala', 'sekolah', 'balai', 'makam', 'lapangan', 'ronda', 'gula', 'nelayan', 'pabrik']
WALKS = ['sekolah', 'sawah', 'pasardesa']
AREA, PLACES = (105.0, -8.9, 116.4, -5.0), Path('raw/desa-places.json')
RICE = 1
NAMES = dict(
    makam=re.compile(r'\b(tpu|makam|pemakaman|kuburan|pesarean|astana)\b', re.I),
    nelayan=re.compile(r'\b(tpi|ppi)\b|pelelangan ikan|pelabuhan perikanan|kampung nelayan', re.I),
    balai=re.compile(r'\b(balai|kantor|pemerintah|kepala)\b.*\b(desa|kelurahan)\b|^(desa|kelurahan) \w', re.I),
    masjid=re.compile(r'\b(masjid|mesjid|masjidil?)\b', re.I), musala=re.compile(r'\b(mush?oll?ah?|mushall?ah?|langgar|surau)\b', re.I),
    sekolah=re.compile(r'\b(sdn?|min?|sd ?negeri|madrasah ibtidaiyah|sekolah dasar)\b', re.I))
OTHER = re.compile(r'\btk\b|\bpaud\b|\btpa\b|\btpq\b|warung|toko|kafe|cafe|resto|rumah makan|travel|jalan|\bjl\b|rental|parkir', re.I)
# Sugar mills by the place of their buildings, longitude and latitude.
MILLS = [(110.3446, -7.8293), (109.1714, -6.9754), (108.5700, -6.7207), (109.5249, -6.9454), (110.1559, -6.9261), (108.2421, -6.5965), (112.3272, -8.2013),
         (113.3635, -8.1253), (113.4436, -8.2076), (111.8727, -8.0493), (112.6397, -8.1137), (112.6151, -8.0287), (110.5616, -7.7221), (111.9727, -7.9302),
         (112.0061, -7.7805), (112.0531, -7.8359), (110.9306, -7.5765), (111.4236, -7.5703), (111.4165, -7.6900), (111.5349, -7.6830), (111.5291, -7.6089),
         (112.1107, -7.5777), (111.0157, -7.4304), (112.2253, -7.5363), (110.8608, -6.8036), (111.0709, -6.6706), (112.3829, -7.4574), (112.5627, -7.4753),
         (112.6488, -7.4770), (112.6210, -7.5116), (113.2462, -7.7671), (113.9734, -7.8086), (113.3285, -7.7913), (113.9737, -7.7070), (114.0316, -7.6973),
         (114.2302, -7.7505), (112.7148, -7.4774), (109.0620, -6.9678)]
# Fishing villages of Madura, which the places leave out. The beach is an estimate.
BEACHES = [(113.319, -7.213), (113.505, -7.226), (113.660, -6.888), (112.873, -6.892), (113.745, -6.884), (114.095, -6.985), (113.090, -6.888)]
# The factory belts of Karawang and Gresik, in degrees.
BELTS = [(107.12, -6.48, 107.52, -6.22), (112.50, -7.25, 112.70, -6.98)]


def fetch():
    import pyarrow.parquet as pq
    import fetch_overture as o

    def one(item):
        key, size = item
        file = pq.ParquetFile(io.BufferedReader(o.HF(f'{o.B}/{key}', size), buffer_size=1 << 20))
        columns, out = [file.metadata.schema.column(i).path for i in range(file.metadata.num_columns)], []
        for i in range(file.metadata.num_row_groups):
            w, s, e, n = (file.metadata.row_group(i).column(columns.index('bbox.'+k)).statistics for k in ('xmin', 'ymin', 'xmax', 'ymax'))
            if w.min > AREA[2] or e.max < AREA[0] or s.min > AREA[3] or n.max < AREA[1]:
                continue
            for p in file.read_row_group(i, columns=['names', 'basic_category', 'confidence', 'bbox']).to_pylist():
                x, y = p['bbox']['xmin'], p['bbox']['ymin']
                if AREA[0] < x < AREA[2] and AREA[1] < y < AREA[3]:
                    out.append([round(x, 6), round(y, 6), (p['names'] or {}).get('primary') or '', p['basic_category'], round(p['confidence'] or 0, 2)])
        return out
    with ThreadPoolExecutor(8) as pool:
        rows = sorted((r for part in pool.map(one, o.keys(o.REL+'/theme=places/type=place/')) for r in part), key=lambda r: r[:3])
    PLACES.write_text(json.dumps(rows, ensure_ascii=False))
    print(len(rows), 'tempat')


def kind_of(name, category, trust):
    if OTHER.search(name) or trust < .4:
        return None
    if NAMES['nelayan'].search(name):
        return 'nelayan'
    if category == 'muslim_place_of_worship' or NAMES['masjid'].search(name) or NAMES['musala'].search(name):
        return 'musala' if NAMES['musala'].search(name) else 'masjid'
    if NAMES['makam'].search(name) and category in ('community_and_government', 'park', None):
        return 'makam'
    if NAMES['balai'].search(name) and category in ('government_office', 'community_and_government', 'community_center'):
        return 'balai'
    if category == 'elementary_school' or NAMES['sekolah'].search(name) and category in ('education', 'place_of_learning'):
        return 'sekolah'


def sources():
    """Points as {kind: [(x, north)]}, one for each real place, and mapped areas."""
    points, reach = defaultdict(list), dict(masjid=70, musala=60, sekolah=90, balai=250, makam=150, nelayan=1500)
    seen = defaultdict(lambda: Near(200))
    for lon, lat, name, category, trust in sorted(json.loads(PLACES.read_text()), key=lambda r: -r[4]):
        kind = kind_of(name, category, trust)
        if not kind:
            continue
        x, y = project(lon, lat)
        group = seen['masjid' if kind == 'musala' else kind]
        if not any(group.get(x, y, reach[kind])):
            group.add(x, y, 1)
            points[kind].append((x, y))
    points['nelayan'] += [project(*p) for p in BEACHES]
    points['gula'] = [project(*p) for p in MILLS]
    import pyarrow.parquet as pq
    table = pq.read_table('raw/tutupan/ov/land_use.parquet', columns=['class', 'geometry'])
    areas = defaultdict(list)
    wanted = dict(cemetery='makam', grave_yard='makam', pitch='lapangan', recreation_ground='lapangan', village_green='lapangan', industrial='pabrik', works='pabrik')
    for name, shape in zip(table['class'].to_pylist(), table['geometry'].to_pylist()):
        if name not in wanted:
            continue
        g = sh.from_wkb(shape)
        if g.geom_type not in ('Polygon', 'MultiPolygon'):
            continue
        g = sh.transform(g, lambda p: (p-[106.83514670871315, -6.181184035345233])*[110672.82753326274, 110540])
        size = g.area
        if wanted[name] == 'makam' and not 150 < size < 40000 or wanted[name] == 'lapangan' and not 1900 < size < 16000:
            continue
        areas[wanted[name]].append(g)
    return points, areas


def rect(g, most):
    """Middle, angle and half sides of a mapped area, a little smaller than its box."""
    box = sh.oriented_envelope(g)
    if box.geom_type != 'Polygon':
        return None
    c = np.array(box.exterior.coords)
    e = c[1:3]-c[:2]
    size = np.hypot(*e.T)
    i = int(size[1] > size[0])
    if g.area < .62*box.area or size.min() < 8:
        return None
    m = box.centroid
    return m.x, m.y, math.atan2(e[i][1], e[i][0]), min(most[0], size[i]*.46), min(most[1], size[1-i]*.46)


def oriented(x, y, a, w, d):
    c, s = math.cos(a), math.sin(a)
    return sh.polygons([[x+u*w*c-v*d*s, y+u*w*s+v*d*c] for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))])


def kinds_at(x, y, squares={}):
    """Kind of land from assets/cover/, as src/cover.js reads it."""
    cell, side = 32, 512
    i, j = math.floor(x/cell), math.floor(y/cell)
    key = i//side, j//side
    if key not in squares:
        path = Path(f'assets/cover/{key[0]}_{key[1]}.bin.gz')
        squares[key] = np.bitwise_xor.accumulate(np.frombuffer(gzip.decompress(path.read_bytes()), np.uint8).reshape(side, side), axis=0) if path.exists() else None
    square = squares[key]
    return 0 if square is None else int(square[j % side, i % side])


def tile(job):
    region, name, path, bounds, points, grounds, taken, markets, shore = job
    info, raw, _ = meta(path)
    x0, y0, x1, y1 = bounds
    n = info['count']
    b = np.frombuffer(raw, '<i2', n*6, len(raw)-n*12).reshape(n, 6).astype(float) if n else np.zeros((0, 6))
    x, y, w, d, a, h = info['x']+b[:, 0]/2, info['y']+b[:, 1]/2, b[:, 2]/8, b[:, 3]/8, b[:, 4]/1000, b[:, 5]/10
    size = w*d*4
    seed = (info['x']*31+info['y']*17) & 0xffffffff
    rng = np.random.default_rng(seed)
    lines, cls = [], []
    for c, p in info['roads']:
        if len(p) >= 4:
            lines.append(sh.LineString(list(zip(p[::2], p[1::2]))))
            cls.append(c)
    water = [sh.Polygon(list(zip(p[::2], p[1::2]))).buffer(0) for p in info['water'] if len(p) >= 6]
    streets, lakes = sh.STRtree(lines), sh.STRtree(water)
    corner = np.stack([np.stack([x+i*w*np.cos(a)-j*d*np.sin(a), y+i*w*np.sin(a)+j*d*np.cos(a)], -1) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 1) if n else np.zeros((0, 4, 2))
    boxes = sh.polygons(corner) if n else np.array([])
    tree, busy = sh.STRtree(boxes), list(taken)
    used, report, things, walks = set(), Counter(), [], []

    def nearby(u, v, r):
        return np.flatnonzero((abs(x-u) < r) & (abs(y-v) < r)) if n else np.array([], int)

    def rural(u, v):
        # Buildings below 80 m2 are not in the tiles, so 25 on a hectare is a town.
        return len(nearby(u, v, 200)) < 270

    def clear(shape, least=0):
        if not sh.box(x0+1, y0+1, x1-1, y1-1).contains(shape) or any(q.distance(shape) < 1.5 for q in busy):
            return False
        if len(lakes.query(shape, 'dwithin', 2)):
            return False
        for i in streets.query(shape, 'dwithin', 14):
            if lines[i].distance(shape) < (WIDTH[cls[i]] if cls[i] < 7 else 9)/2+.6:
                return False
        return all(i in used or size[i] < least and h[i] < 12 for i in tree.query(shape, 'intersects'))

    def facing(u, v, turn):
        """Turn by quarters until the front, +Z of the model, looks at the nearest street."""
        i = streets.nearest(sh.Point(u, v)) if lines else None
        if i is None:
            return 0
        q = lines[i].interpolate(lines[i].project(sh.Point(u, v)))
        side = lambda t: math.sin(t)*(q.x-u)-math.cos(t)*(q.y-v)
        return max(range(4), key=lambda k: side(turn+k*math.pi/2))

    def put(kind, u, v, t, half, deep, shape=None):
        busy.append(shape if shape is not None else oriented(u, v, t, half, deep))
        t = (t+math.pi) % (2*math.pi)-math.pi
        things.extend((KINDS.index(kind), round((u-mid[0])*10), round((v-mid[1])*10), round(t*1000), round(half*20), round(deep*20)))
        report[kind] += 1

    def walk(kind, *ends):
        walks.extend((WALKS.index(kind), *(round((v-mid[k % 2])*10) for k, v in enumerate(ends))))

    def replace(kind, u, v, reach, low, high, east=False):
        """Give the building at a point its real use, on its own footprint."""
        near = [i for i in nearby(u, v, reach) if i not in used and low < size[i] < high and h[i] <= 12]
        near = sorted(near, key=lambda i: boxes[i].distance(sh.Point(u, v)))
        for i in near[:3]:
            if boxes[i].distance(sh.Point(u, v)) > reach or not clear(boxes[i].buffer(-min(w[i], d[i])*.3), 1e9):
                continue
            t = a[i] % (2*math.pi)
            if east:                        # the prayer hall opens to the east
                k = max(range(4), key=lambda k: math.sin(t+k*math.pi/2))
            else:
                k = facing(x[i], y[i], t)
            half, deep = (w[i], d[i]) if k % 2 == 0 else (d[i], w[i])
            used.add(int(i))
            put(kind, x[i], y[i], t+k*math.pi/2, half, deep, boxes[i])
            return things[-6:]
        return None

    def beside(kind, u, v, half, deep, far=70):
        """A free plot along the streets around a point."""
        p = sh.Point(u, v)
        for i in sorted(streets.query(p, 'dwithin', far), key=lambda i: lines[i].distance(p))[:4]:
            if cls[i] in (0, 7, 8):
                continue
            line, at = lines[i], lines[i].project(p)
            for slide in (0, 12, -12, 25, -25, 40, -40):
                q, r = line.interpolate(at+slide), line.interpolate(at+slide+1)
                if q.equals(r):
                    continue
                t = math.atan2(r.y-q.y, r.x-q.x)
                for flip in (0, math.pi):
                    back = 4.5+deep
                    e, f = q.x-math.sin(t+flip)*back, q.y+math.cos(t+flip)*back
                    shape = oriented(e, f, t+flip, half, deep)
                    if clear(shape):
                        put(kind, e, f, t+flip, half, deep, shape)
                        return things[-6:]
        return None

    mid = round((x0+x1)/2), round((y0+y1)/2)
    for kind, g in grounds:
        if kind == 'pabrik':
            continue
        r = rect(g, (55, 36) if kind == 'lapangan' else (45, 45))
        if r and rural(r[0], r[1]):
            shape = oriented(*r)
            if clear(shape):
                put(kind, *r, shape)
    for kind, u, v in points:
        if kind == 'gula':
            # The mill hall itself, on the largest building near the gate.
            best = max((i for i in nearby(u, v, 320) if size[i] > 700 and h[i] <= 12), key=lambda i: size[i], default=None)
            if best is not None:
                used.add(int(best))
                k = facing(x[best], y[best], a[best])
                half, deep = (w[best], d[best]) if k % 2 == 0 else (d[best], w[best])
                put('gula', x[best], y[best], a[best]+k*math.pi/2, half, deep, boxes[best])
            else:
                report['gula tanpa gedung'] += 1
        elif kind == 'nelayan':
            spot = shore.get((u, v))
            # Along the beach until no street or house is in the way.
            for slide in (0, 25, -25, 50, -50, 80, -80, 120, -120, 160, -160) if spot else ():
                e, f, t = spot
                e, f = e+math.cos(t)*slide, f+math.sin(t)*slide
                shape = oriented(e, f, t, 26, 9)
                if clear(shape):
                    put('nelayan', e, f, t, 26, 9, shape)
                    break
        elif not rural(u, v):
            continue
        elif kind == 'masjid':
            replace(kind, u, v, 40, 110, 900, True) or beside(kind, u, v, 6, 6)
        elif kind == 'musala':
            replace(kind, u, v, 35, 60, 260, True) or beside(kind, u, v, 3.6, 4)
        elif kind == 'sekolah':
            row = replace(kind, u, v, 60, 130, 1500) or beside(kind, u, v, 15, 4.2)
            if row:
                _, e, f, t, _, deep = row
                e, f, t = mid[0]+e/10, mid[1]+f/10, t/1000
                away = deep/20+3
                p = e+math.sin(t)*away, f-math.cos(t)*away
                i = streets.nearest(sh.Point(p)) if lines else None
                if i is not None and lines[i].distance(sh.Point(p)) < 90 and cls[i] in (3, 4, 5, 6):
                    # Along the verge, on both sides of the gate.
                    line = lines[i]
                    at = line.project(sh.Point(p))
                    for step in (-60, 8):
                        lo, hi = max(0, at+step), min(line.length, at+step+52)
                        if hi-lo > 15:
                            s, q = line.interpolate(lo), line.interpolate(hi)
                            size_ = math.hypot(q.x-s.x, q.y-s.y)
                            if size_ < 12:
                                continue
                            off = WIDTH[cls[i]]/2+.8
                            nx, ny = -(q.y-s.y)/size_*off, (q.x-s.x)/size_*off
                            walk('sekolah', s.x+nx, s.y+ny, q.x+nx, q.y+ny)
        elif kind == 'balai':
            replace(kind, u, v, 45, 100, 900) or beside(kind, u, v, 7, 7)
        elif kind == 'makam':
            beside(kind, u, v, 13, 9, 90)
    for kind, g in grounds:
        if kind == 'pabrik' and n:
            for i in tree.query(g, 'intersects'):
                if i not in used and size[i] > 900 and h[i] <= 12 and g.contains(sh.Point(x[i], y[i])) \
                        and x0 < x[i] < x1 and y0 < y[i] < y1 and all(q.distance(boxes[i]) > .2 for q in busy) \
                        and clear(boxes[i].buffer(-min(w[i], d[i])*.3), 1e9):
                    used.add(int(i))
                    t, half, deep = (a[i], w[i], d[i]) if w[i] >= d[i] else (a[i]+math.pi/2, d[i], w[i])
                    put('pabrik', x[i], y[i], t, half, deep, boxes[i])
    # Estimates: one prayer house and one guard post for a hamlet without them.
    known = [(things[i+1]/10+mid[0], things[i+2]/10+mid[1]) for i in range(0, len(things), 6) if things[i] < 2]
    for i in range(int((x1-x0)//420)+1):
        for j in range(int((y1-y0)//420)+1):
            u, v = x0+210+i*420, y0+210+j*420
            near = nearby(u, v, 210)
            if not 45 < len(near) < 420:
                continue
            e, f = float(np.median(x[near])), float(np.median(y[near]))
            if not any(math.hypot(p-e, q-f) < 260 for p, q in known):
                row = replace('musala', e, f, 90, 82, 170, True)
                if row:
                    known.append((mid[0]+row[1]/10, mid[1]+row[2]/10))
            if rng.random() < .55:
                beside('ronda', e, f, 1.5, 1.5, 120)
    # Farmers on the tracks between the paddies.
    paths = [i for i in range(len(lines)) if cls[i] in (5, 6) and lines[i].length > 50]
    rng.shuffle(paths)
    found = 0
    for i in paths[:60]:
        at = rng.random()*max(0, lines[i].length-70)
        s, q = lines[i].interpolate(at), lines[i].interpolate(at+65)
        size_ = math.hypot(q.x-s.x, q.y-s.y)
        if size_ < 30:
            continue
        nx, ny = -(q.y-s.y)/size_, (q.x-s.x)/size_
        m = (s.x+q.x)/2, (s.y+q.y)/2
        if any(kinds_at(m[0]+nx*o, m[1]+ny*o) != RICE for o in (-34, 34)):
            continue
        # In the field beside the track, a little off the straight line.
        for o in (WIDTH[cls[i]]/2+1, 14):
            walk('sawah', s.x+nx*o, s.y+ny*o, q.x+nx*o, q.y+ny*o)
        found += 1
        if found == 9:
            break
    for u, v, t in markets:
        if rural(u, v):
            for side in (-1, 1):
                p, q = [(u+g*21*math.cos(t)-side*(MARKET[1]+1.5)*math.sin(t), v+g*21*math.sin(t)+side*(MARKET[1]+1.5)*math.cos(t)) for g in (-1, 1)]
                walk('pasardesa', *p, *q)
    return region, name, [*mid, things, walks], report


def main(only=()):
    points, areas = sources()
    print({k: len(v) for k, v in points.items()}, {k: len(v) for k, v in areas.items()})
    lands = []
    for path in sorted(Path('data').glob('metro*.bin.gz')):
        lands += [sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0) for r in meta(path)[0]['land']]
    ground = sh.STRtree(lands)
    dry = lambda x, y: len(ground.query(sh.Point(x, y), 'intersects')) > 0
    shore = {}
    for x, y in points['nelayan']:
        best = None
        for k in range(36):
            t = k*math.pi/18
            for r in range(0, 900, 15):
                if not dry(x+math.cos(t)*r, y+math.sin(t)*r):
                    # A river has no beach: the water must go on.
                    if all(not dry(x+math.cos(t)*(r+o), y+math.sin(t)*(r+o)) for o in (120, 400, 900)) and (best is None or r < best[0]):
                        best = r, t
                    break
        if best and best[0]:
            r, t = best
            # +Z of the model looks out to sea.
            shore[x, y] = x+math.cos(t)*(r-14), y+math.sin(t)*(r-14), t+math.pi/2
    print(len(shore), 'pantai nelayan')
    rings = [sh.Polygon(list(zip(r[1::2], r[2::2]))).buffer(0) for r in json.loads(subprocess.run(['node', 'tools/kota-sites.mjs'], capture_output=True, check=True, text=True).stdout)]
    sites, kota = sh.STRtree(rings), {}
    import build_dining as dining
    import build_fuel as fuel
    for path in Path('data').glob('kota-*.bin.gz'):
        for name, (ox, on, pumps, shops, markets, food) in json.load(gzip.open(path))['tiles'].items():
            lots = []
            for rows, step, size in ((pumps, 7, lambda r: fuel.PLOTS[r[4]]), (shops, 4, lambda r: (7, 6)), (markets, 3, lambda r: MARKET), (food, 6, lambda r: dining.SIZES[r[4]] if r[4] < 3 else None)):
                for i in range(0, len(rows), step):
                    r = rows[i:i+step]
                    if size(r):
                        lots.append(oriented(ox+r[0]/10, on+r[1]/10, r[2]/1000, *size(r)))
            kota[name] = lots, [(ox+markets[i]/10, on+markets[i+1]/10, markets[i+2]/1000) for i in range(0, len(markets), 3)]
    where = Near(1500)
    for kind, rows in points.items():
        for x, y in rows:
            where.add(*(shore.get((x, y), (x, y))[:2]), (kind, x, y))
    belts = [sh.box(*project(b[0], b[1]), *project(b[2], b[3])) for b in BELTS]
    parts = [(kind, g) for kind, rows in areas.items() for g in rows if kind != 'pabrik' or any(b.intersects(g) for b in belts)]
    shapes = sh.STRtree([g for _, g in parts])
    jobs = []
    for region, name, path, bounds, _ in tile_folders():
        x0, y0, x1, y1 = bounds
        if not region or not path.exists() or only and region not in only:
            continue
        if region == 'jabodetabek' and OLD[0] <= x0 and x1 <= OLD[2] and OLD[1] <= y0 and y1 <= OLD[3]:
            continue
        box = sh.box(*bounds)
        own = [p for p in where.get((x0+x1)/2, (y0+y1)/2, math.hypot(x1-x0, y1-y0)/2+1)
               if box.contains(sh.Point(shore.get(p[1:], p[1:])[:2]))]
        own.sort(key=lambda p: (['gula', 'nelayan', 'balai', 'masjid', 'sekolah', 'musala', 'makam'].index(p[0]), p))
        lots, markets = kota.get(name, ([], []))
        jobs.append((region, name, path, bounds, own, [parts[i] for i in shapes.query(box, 'intersects') if box.contains(parts[i][1].centroid) or parts[i][0] == 'pabrik'],
                     lots+[rings[i] for i in sites.query(box, 'intersects')], markets, {p[1:]: shore[p[1:]] for p in own if p[1:] in shore}))
    files, total = defaultdict(dict), Counter()
    with ProcessPoolExecutor(4) as pool:
        for region, name, row, report in pool.map(tile, jobs, chunksize=24):
            total += report
            if row[2] or row[3]:
                files[region][name] = row
    for region, tiles in sorted(files.items()):
        path = Path(f'data/desa-{region}.bin.gz')
        path.write_bytes(pack(json.dumps(dict(tiles=dict(sorted(tiles.items()))), separators=(',', ':')).encode()))
    print(dict(total), sum(p.stat().st_size for p in Path('data').glob('desa-*.bin.gz')))


if __name__ == '__main__':
    fetch() if sys.argv[1:] == ['fetch'] else main(sys.argv[1:])
