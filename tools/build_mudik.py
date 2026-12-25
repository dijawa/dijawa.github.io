"""Ways of the exodus on the island, for src/mudik.js: toll roads, the northern
coast road and the road to Ketapang. Shortest ways over the roads of the map
tiles, so that they lie exactly where the traffic drives.

python3 tools/build_mudik.py   writes src/mudik-routes.json
"""
import gzip
import heapq
import json
import math
import struct
from collections import defaultdict
from pathlib import Path

X0, Y0, KX, KY = 106.83514670871315, -6.181184035345233, 110672.82753326274, 110540
# Corners in longitude and latitude. The first point is where the journey begins.
CAWANG = (106.8745, -6.2455)
ROUTES = {
    'trans': ('Jakarta–Probolinggo', 0, [CAWANG, (107.42, -6.40), (108.40, -6.70), (110.35, -6.98), (110.42, -7.04), (110.75, -7.54), (112.72, -7.33), (113.15, -7.77)]),
    'merak': ('Jakarta–Merak', 0, [(106.77, -6.19), (106.0, -5.94)]),
    'bandung': ('Cikampek–Bandung', 0, [(107.42, -6.41), (107.56, -6.92)]),
    'jogja': ('Kartasura–Prambanan', 0, [(110.70, -7.53), (110.50, -7.73)]),
    'malang': ('Gempol–Malang', 0, [(112.70, -7.58), (112.66, -7.95)]),
    'pantura': ('Pantura', 1, [(107.00, -6.25), (107.45, -6.40), (108.55, -6.73), (109.14, -6.87), (109.68, -6.89), (110.38, -6.97)]),
    'ketapang': ('Probolinggo–Ketapang', 1, [(113.22, -7.75), (114.0, -7.70), (114.40, -8.14)]),
}


def read(path):
    raw = gzip.decompress(path.read_bytes())
    size = struct.unpack('<I', raw[:4])[0]
    return json.loads(raw[4:4+size])


def roads():
    """Class, direction mark and points of all toll and trunk roads."""
    for file in sorted(Path('data').glob('metro*.bin.gz')):
        folder = Path('assets', file.name[:-7])
        for tile in read(file)['tiles']:
            path = folder/f'metro-{tile["id"]}.bin.gz'
            if not path.exists():
                path = Path('assets/metro', path.name)
            flow = tile.get('flow') or {}
            for i, row in enumerate(read(path)['roads']):
                if row[0] <= 1:
                    yield row[0], flow.get(str(i)) if isinstance(flow, dict) else None, row[1]


def graph(rows, glue=400):
    nodes, ids, links, ends = [], {}, defaultdict(dict), set()

    def node(x, n):
        k = round(x), round(n)
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                i = ids.get((k[0]+a, k[1]+b))
                if i is not None and math.dist(nodes[i], (x, n)) < 1.6:
                    return i
        ids[k] = len(nodes)
        nodes.append((x, n))
        return len(nodes)-1

    for _, flow, p in rows:
        before = None
        for i in range(0, len(p), 2):
            at = node(p[i], p[i+1])
            if before is not None and before != at:
                cost = math.dist(nodes[before], nodes[at])*(1.6 if flow == '>' else 1)
                links[before][at] = links[at][before] = min(links[at].get(before, 1e9), cost)
            if i in (0, len(p)-2):
                ends.add(at)
            before = at
    # Carriageways end where they join or change tiles: step over at a price.
    grid = defaultdict(list)
    for i, (x, n) in enumerate(nodes):
        grid[int(x//glue), int(n//glue)].append(i)
    for e in ends:
        if len(links[e]) > 1:
            continue
        x, n = nodes[e]
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                for j in grid.get((int(x//glue)+a, int(n//glue)+b), ()):
                    d = math.dist(nodes[j], (x, n))
                    if j != e and d < glue and j not in links[e]:
                        links[e][j] = links[j][e] = d*6+50
    return nodes, links


def shortest(nodes, links, a, b):
    best, back, heap = {a: 0}, {}, [(0, a)]
    while heap:
        d, u = heapq.heappop(heap)
        if u == b:
            break
        if d > best[u]:
            continue
        for v, w in links[u].items():
            if d+w < best.get(v, math.inf):
                best[v], back[v] = d+w, u
                heapq.heappush(heap, (d+w, v))
    if b not in best:
        raise SystemExit(f'tidak tersambung: {nodes[a]} ke {nodes[b]}')
    out = [b]
    while out[-1] != a:
        out.append(back[out[-1]])
    return out[::-1]


def thin(p, off=9):
    """Leave out points that lie within `off` metres of the line."""
    keep, stack = {0, len(p)-1}, [(0, len(p)-1)]
    while stack:
        a, b = stack.pop()
        (x, n), (u, v) = p[a], p[b]
        length = math.dist(p[a], p[b])
        far, at = off, None
        for i in range(a+1, b):
            if length:
                t = max(0, min(1, ((p[i][0]-x)*(u-x)+(p[i][1]-n)*(v-n))/length**2))
                d = math.dist(p[i], (x+(u-x)*t, n+(v-n)*t))
            else:
                d = math.dist(p[i], p[a])
            if d > far:
                far, at = d, i
        if at is not None:
            keep.add(at)
            stack += [(a, at), (at, b)]
    return [p[i] for i in sorted(keep)]


def build():
    rows = [r for r in roads() if r[1] != 'x']
    nets = {0: graph([r for r in rows if r[0] == 0]), 1: graph([r for r in rows if r[0] == 1])}
    out = []
    for id, (name, cls, corners) in ROUTES.items():
        nodes, links = nets[cls]
        used = [i for i in range(len(nodes)) if links.get(i)]
        stops = []
        for lon, lat in corners:
            q = (lon-X0)*KX, (lat-Y0)*KY
            stops.append(min(used, key=lambda i: math.dist(nodes[i], q)))
        way = [stops[0]]
        for a, b in zip(stops, stops[1:]):
            way += shortest(nodes, links, a, b)[1:]
        # A corner beside the way leaves a spur there and back.
        i = 1
        while i < len(way)-1:
            if way[i-1] == way[i+1]:
                del way[i:i+2]
                i = max(1, i-1)
            else:
                i += 1
        points = thin([nodes[i] for i in way])
        flat, last = [], (0, 0)
        for x, n in points:
            x, n = round(x), round(n)
            flat += [x-last[0], n-last[1]]
            last = x, n
        length = sum(math.dist(a, b) for a, b in zip(points, points[1:]))
        print(id, name, f'{length/1000:.1f} km', len(points), 'titik')
        out.append({'id': id, 'name': name, 'cls': cls, 'steps': flat})
    Path('src/mudik-routes.json').write_text('[\n'+',\n'.join(json.dumps(r, separators=(',', ':'), ensure_ascii=False) for r in out)+'\n]\n', 'utf8')


if __name__ == '__main__':
    build()
