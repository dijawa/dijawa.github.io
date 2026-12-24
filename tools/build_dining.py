"""Place every named restaurant, cafe and bakery from the cached OpenFreeMap z14 tiles.

Rows are [x, north, angle, design, form, name]. Forms: 0 free-standing lot,
1 narrow shophouse, 2 kerbside sign where a detailed building is already present,
3 label only (inside a mall, tower or another modelled site).
"""
import gzip
import json
import math
import re
import subprocess
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import shapely as sh
from mapbox_vector_tile.decoder import TileData

from build_infrastructure import WIDTH, angle, project, roads, tracks
from walkways import core
from squeeze import pack

KINDS = {'restaurant', 'cafe', 'fast_food', 'food_court', 'bakery', 'ice_cream', 'bar', 'pub'}
SIZES = [(7, 6), (3.6, 5), (.7, .7)]

# First match wins. Brand names come before generic dishes and drinks.
DESIGNS = [(key, re.compile(pattern)) for key, pattern in [
    ('starbucks', r'starbucks'), ('kfc', r'\bkfc\b|kentucky fried'), ('mcd', r"mc ?donald|\bmcd\b"),
    ('pizzahut', r'pizza hut|\bphd\b'), ('burgerking', r'burger king'), ('hokben', r'hok ?ben|hoka[- ]hoka'),
    ('solaria', r'\bsolaria\b'), ('mixue', r'mixue'), ('dunkin', r"dunkin"), ('richeese', r'richeese'),
    ('aw', r'^a ?& ?w\b|\ba&w\b'), ('dominos', r"domino'?s"), ('gacoan', r'gacoan'), ('jco', r'j\.? ?co\b'),
    ('yoshinoya', r'yoshinoya'), ('cfc', r'\bcfc\b|california fried'), ('dbesto', r"d'? ?besto"),
    ('wendys', r"wendy'?s"), ('texas', r'texas chicken'), ('popeyes', r'popeyes'), ('subway', r'^subway\b'),
    ('marugame', r'marugame'), ('wingstop', r'wingstop'), ('sushitei', r'sushi tei'), ('holland', r'holland bakery'),
    ('breadtalk', r'bread ?talk'), ('roti', r"roti ?'? ?o\b"), ('kenangan', r'kopi kenangan'),
    ('janjijiwa', r'janji jiwa'), ('tuku', r'(toko )?kopi tuku|\btuku\b'), ('tomoro', r'tomoro'),
    ('fore', r'\bfore\b( coffee)?$|fore coffee'), ('nako', r'kopi nako|\bnako\b'), ('pointcoffee', r'point coffee'),
    ('excelso', r'excelso'), ('maxx', r'maxx coffee'), ('chatime', r'chatime'), ('beanspot', r'bean spot'),
    ('bakmigm', r'bakmi gm|bakmi gajah mada'), ('senayan', r'sate khas senayan'), ('kaleyo', r'kaleyo'),
    ('abuba', r'abuba'), ('dcost', r"d'? ?cost"), ('sederhana', r'sederhana'), ('simpangraya', r'simpang raya'),
    ('pagisore', r'pagi sore'), ('kharisma', r'kharisma bahari|warteg kharisma'),
    ('warteg', r'warteg|warung tegal'), ('angkringan', r'angkring'), ('warkop', r'warkop|warung kopi|warmindo|indomie'),
    ('lele', r'\blele\b|pecel ayam|seafood 48|tenda'),
    ('padang', r'padang|minang|\bpariaman\b|bukit ?tinggi|ampera|kapau|\brm\b.*(raya|jaya|salero|bundo|sari)|salero|\bbundo\b|nasi kapau'),
    ('sushi', r'sushi|ramen|udon|japan|jepang|\bdonburi\b|izakaya|yakiniku|teppan|shabu|gyu|katsu|ichiban'),
    ('korea', r'korea|kimchi|bibim|samgyeop|seoul|bulgogi|\bchicken? bbq'),
    ('chinese', r'dim ?sum|peking|canton|szechuan|sichuan|hong ?kong|chinese|bakmi|bakmie|mie ayam|kwetiau|bakso|baso|mie |noodle|hotpot|bak kut|hainan|shanghai|imperial|\bduck king|din tai'),
    ('sate', r'\bsate\b|satay|\bsoto\b|\bsop\b|gulai|tongseng|rawon|gultik|kambing'),
    ('seafood', r'seafood|ikan bakar|kepiting|\bcrab|\bfish|kerang|layar|bandar'),
    ('pizza', r'pizza|pasta|italia|trattoria|ristorante|osteria'),
    ('steak', r'steak|grill|burger|\bbbq\b|barbeque|ribs|holycow'),
    ('ayam', r'ayam|chicken|bebek|geprek|penyet|\bduck\b'),
    ('sunda', r'sunda|saung|ampera|gurih|cibiuk|betawi|jawa|gudeg|pondok|kampung|kebun|dapur|warung|nasi|lesehan|pecel|gado'),
    ('teh', r'boba|\btea\b|\bteh\b|xing fu|gulu|es teh|\bes\b|juice|jus|gelato|ice cream|dessert|haus'),
    ('bakery', r'bakery|bakeri|roti|cake|pastry|patisserie|bread|donut|donat|martabak|kue|pia|pancake|brownies|croissant'),
    ('kopi', r'kopi|coffee|cafe|caf[eé]|kafe|coffe|espresso|roast|brew|kaffe|java|bean'),
    ('bar', r'\bbar\b|\bpub\b|lounge|wine|beer|billiard'),
]]
FALLBACK = {'cafe': 'kopi', 'bakery': 'bakery', 'ice_cream': 'teh', 'bar': 'bar', 'pub': 'bar',
            'food_court': 'foodcourt', 'fast_food': 'cepatsaji'}
NAMED = [key for key, _ in DESIGNS[:47]]


def design(kind, name):
    text = name.lower().replace('’', "'")
    for key, pattern in DESIGNS:
        if pattern.search(text):
            return key
    return FALLBACK.get(kind, 'resto')


def read(path):
    tx, ty = map(int, path.stem.split('-')[:2])
    tile = TileData(path.read_bytes())
    found = []
    for layer in tile.tile.layers:
        if layer.name != 'poi':
            continue
        values = [tile.parse_value(v) for v in layer.values]
        for f in layer.features:
            tags = {layer.keys[k]: values[v] for k, v in zip(f.tags[::2], f.tags[1::2])}
            name = re.sub(r'\s+', ' ', str(tags.get('name') or '')).strip()
            if f.type != 1 or tags.get('subclass') not in KINDS or len(name) < 2:
                continue
            a, b = ((v >> 1) ^ -(v & 1) for v in f.geometry[1:3])
            if not 0 <= a < layer.extent or not 0 <= b < layer.extent:
                continue  # Repeated in the buffer around a neighbouring tile.
            lon = (tx+a/layer.extent)/16384*360-180
            lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(ty+b/layer.extent)/16384))))
            found.append((*project(lon, lat), tags['subclass'], name))
    return found


def pois():
    paths = {p.stem: p for p in [*Path('raw/metro').glob('*.pbf'), *Path('raw/dki').glob('*.pbf')]}
    with ProcessPoolExecutor(4) as pool:
        rows = [r for group in pool.map(read, [paths[k] for k in sorted(paths)], chunksize=24) for r in group]
    kept, near = [], defaultdict(list)
    for x, y, kind, name in rows:
        if not (-50000 < x < 51000 and -63000 < y < 12000):
            continue
        key = re.sub('[^a-z0-9]', '', name.lower()) or name
        if any(math.hypot(x-u, y-v) < 45 for u, v in near[key]):
            continue
        near[key].append((x, y))
        kept.append((x, y, design(kind, name), name[:44]))
    # Known brands and then a stable position order receive the free plots first.
    return sorted(kept, key=lambda r: (r[2] not in NAMED, round(r[0]), round(r[1]), r[3]))


def oriented(x, y, w, d, a):
    c, s = np.cos(a), np.sin(a)
    p = np.array([[-w, -d], [w, -d], [w, d], [-w, d]])
    return sh.polygons(np.stack([x+p[:, 0]*c-p[:, 1]*s, y+p[:, 0]*s+p[:, 1]*c], -1))


def blocks():
    """Buildings that remain beside a shop: tall ones and large podiums."""
    for path in sorted(Path('assets/metro').glob('metro-*.bin.gz')):
        raw = gzip.decompress(path.read_bytes())
        end = 4+int.from_bytes(raw[:4], 'little')
        tile = json.loads(raw[4:end])
        n = tile['count']
        rows = np.frombuffer(raw, '<i2', n*6, len(raw)-n*12).reshape(n, 6)
        for x, y, w, d, a, h in rows.tolist():
            if h > 120 or w*d/16 > 700:
                yield oriented(tile['x']+x/2, tile['y']+y/2, w/8, d/8, a/1000)


def centre_buildings():
    """Mapped buildings of Central Jakarta with their height. The source counts south as positive."""
    return [(sh.transform(p, lambda a: a*[1, -1]), h) for p, h in core()[0]]


def coverage():
    data = gzip.decompress(Path('assets/landmarks/coverage.bin.gz').read_bytes())
    ox, oz = (106.82752125-106.83514670871315)*110672.82753326274, (6.1836195-6.181184035345233)*110540

    def inside(x, y):
        i, j = int((x-ox)/6+2112), int((-y-oz)/6+2112)
        return 0 <= i < 4096 and 0 <= j < 4096 and data[j*4096+i] > 0
    return inside


def build(rows):
    lines, cls, grades = zip(*roads())
    streets = sh.STRtree(lines)
    solid = sh.STRtree(list(blocks()))
    old, heights = zip(*centre_buildings())
    centre = sh.STRtree(old)
    covered = coverage()
    base = json.load(gzip.open('data/infrastructure.bin.gz'))
    taken = [oriented(r[0], r[1], *((33, 21) if r[3] == 'rest' else (7, 6)), r[2])
             for r in base['lots']]
    taken += [oriented(r[0], r[1], r[4], r[5], r[2]) for r in base['life']]
    rail = sh.STRtree([t for _, _, t in tracks()])
    grid = defaultdict(list)

    def cells(p):
        x0, y0, x1, y1 = p.bounds
        return [(i, j) for i in range(int(x0//40), int(x1//40)+1) for j in range(int(y0//40), int(y1//40)+1)]

    def reserve(p):
        for c in cells(p):
            grid[c].append(p)
    for p in taken:
        reserve(p)

    def fits(form, u, v, a):
        w, d = SIZES[form]
        plot = oriented(u, v, w, d, a)
        if any(q.distance(plot) < .4 for c in cells(plot.buffer(1)) for q in grid[c]):
            return None
        if len(rail.query(plot, 'dwithin', 9)) or len(solid.query(plot, 'intersects')):
            return None
        for j in streets.query(plot, 'dwithin', 12):
            if lines[j].distance(plot) < WIDTH[cls[j]]/2+.3:
                return None
        c, s = math.cos(a), math.sin(a)
        for i in np.arange(-w, w+.1, max(w, 2)/2):
            for j in np.arange(-d, d+.1, max(d, 2)/2):
                if covered(u+i*c-j*s, v+i*s+j*c):
                    return None
        inner = plot.buffer(-.6)
        for i in centre.query(inner, 'intersects'):
            # The renderer clears core buildings only by their centre, and never tall ones.
            if form == 2 or heights[i] > 12 or old[i].area > 700 or not plot.contains(old[i].centroid):
                return None
        return plot

    out = []
    for x, y, key, name in rows:
        p, row = sh.Point(x, y), None
        near = sorted(streets.query(p, 'dwithin', 34), key=lambda i: lines[i].distance(p))[:3]
        for form in (0, 1, 2):
            w, d = SIZES[form]
            for i in near:
                if cls[i] == 0 or grades[i]:
                    continue
                line = lines[i]
                at = line.project(p)
                q, a = line.interpolate(at), angle(line, at)
                if (x-q.x)*math.sin(a)-(y-q.y)*math.cos(a) > 0:
                    a += math.pi
                edge = WIDTH[cls[i]]/2+d+(1.6 if form < 2 else .8)
                reach = edge if form == 2 else max(p.distance(q), edge)
                # A shop may slide a little along its street to find a free front.
                for shift in ((0, 7, -7) if form == 0 else (0, 4, -4, 8, -8) if form == 1 else (0, 3, -3)):
                    u = q.x-reach*math.sin(a)+shift*math.cos(a)
                    v = q.y+reach*math.cos(a)+shift*math.sin(a)
                    if form < 2 and math.hypot(u-x, v-y) > d+11:
                        continue
                    plot = fits(form, u, v, a)
                    if plot is not None:
                        reserve(plot)
                        row = [round(u, 1), round(v, 1), round(a, 3), key, form, name]
                        break
                if row:
                    break
            if row:
                break
        out.append(row or [round(x, 1), round(y, 1), 0, key, 3, name])
    return out


if __name__ == '__main__':
    result = build(pois())
    path = Path('data/dining.bin.gz')
    path.write_bytes(pack(json.dumps(result, ensure_ascii=False, separators=(',', ':')).encode()))
    # Models inside a mall, park or campus keep their label but not the shop.
    subprocess.run(['node', 'tools/trim-dining.mjs'], check=True)
    result = json.load(gzip.open(path))
    print(len(result), Counter(r[4] for r in result), Counter(r[3] for r in result).most_common(), path.stat().st_size)
