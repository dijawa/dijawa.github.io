"""Collect elevated roadways from the OpenFreeMap z14 cache of build_dki.py."""
import gzip, heapq, json, math, struct
from collections import Counter, defaultdict
from pathlib import Path
import shapely as sh
from mapbox_vector_tile.decoder import TileData
from squeeze import pack

data = gzip.decompress(Path("data/dki.bin.gz").read_bytes())
meta = json.loads(data[4:4 + struct.unpack_from("<I", data)[0]])
region = sh.union_all([sh.Polygon(list(zip(p[::2], p[1::2]))).buffer(0) for p in meta["land"]])
sh.prepare(region)
classes = ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service"]
ways = []

for path in sorted(Path("raw/dki").glob("*-14.pbf")):
    tx, ty, _ = map(int, path.stem.split("-"))
    def project(x, y):
        lon = (tx + x/4096)/16384*360 - 180
        lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(ty+y/4096)/16384))))
        return (round((lon-106.83514670871315)*110672.82753326274, 2),
                round((lat+6.181184035345233)*110540, 2))
    clip = sh.box(*project(0,4096), *project(4096,0)).intersection(region)
    if clip.is_empty:
        continue
    tile = TileData(path.read_bytes())
    for layer in tile.tile.layers:
        if layer.name != "transportation":
            continue
        vals = [tile.parse_value(v) for v in layer.values]
        for f in layer.features:
            if f.type != 2:
                continue
            p = {layer.keys[k]: vals[v] for k,v in zip(f.tags[::2],f.tags[1::2])}
            level = int(p.get("layer", 0))
            if p.get("brunnel") == "tunnel" or (p.get("brunnel") != "bridge" and level <= 0):
                continue

            if p.get("class") not in classes:
                continue
            g = tile.parse_geometry(f.geometry, f.type, layer.extent, True, project)
            for line in sh.get_parts(sh.geometry.shape(g).intersection(clip)):
                if line.geom_type == "LineString" and line.length > .5:
                    ways.append((p, list(line.coords)))


# Keep the high-resolution alignments where landmark parapets exist.
paths = json.loads(Path("raw/detail-flyovers.json").read_text())
detailed = sh.STRtree([sh.LineString([p[:2] for p in path["sections"]]) for path in paths])
groups = defaultdict(list)
levels = []
levels_at = []
for props, points in ways:
    line = sh.set_precision(sh.LineString(points), .1)
    if line.is_empty:
        continue
    road = props["class"]
    if road in classes[:5] and detailed.query(line, predicate="dwithin", distance=7).size:
        samples = sh.line_interpolate_point(line, [.12, .33, .5, .67, .88], normalized=True)
        hits = detailed.query(samples, predicate="dwithin", distance=7)
        if len(set(hits[0])) >= 3:
            continue
    oneway = bool(props.get("oneway"))
    restricted = props.get("access") == "no"
    lanes = 2 if not oneway else 1 if props.get("ramp") else [3, 2, 2, 2, 1, 1, 1][classes.index(road)]
    groups[road, oneway, lanes, restricted].append(line)
    levels.append(line)
    levels_at.append(max(1, int(props.get("layer", 1))))

# Join across map tiles before computing grades. A connected ramp or branch
# shares its endpoint height with the through road, even at a layer change.
layer_index = sh.STRtree(levels)
degree = Counter()
graph = defaultdict(list)
heights = {}
strips = []
for (road, one, lanes, restricted), lines in groups.items():
    merged = sh.line_merge(sh.MultiLineString(lines), directed=one)
    for line in sh.get_parts(merged):
        if line.length <= 5:
            continue
        line = line.simplify(.45).segmentize(min(8, line.length/4))
        points = list(line.coords)
        degree.update([points[0], points[-1]])
        widths = [3.55, 3.5, 3.45, 3.3, 3.25, 3, 2.95]
        width = widths[classes.index(road)] * lanes + (.9 if lanes > 1 else 1.5)
        strips.append((points, width/2, lanes if not restricted else 0, not one))
        for p, idx in zip(points, layer_index.nearest(sh.points(points))):
            heights[p] = max(heights.get(p, 0), 7.2 * levels_at[idx])
        for a, b in zip(points, points[1:]):
            cost = math.dist(a, b)*.115
            graph[a].append((b, cost))
            graph[b].append((a, cost))

# Limit grade from both ends and allow a higher deck at stacked interchanges.
for p, count in degree.items():
    if count == 1 and len(graph[p]) == 1:
        heights[p] = 0
queue = [(h, p) for p, h in heights.items()]
heapq.heapify(queue)
while queue:
    h, p = heapq.heappop(queue)
    if h > heights[p]:
        continue
    for q, cost in graph[p]:
        if heights[q] > h + cost:
            heights[q] = h + cost
            heapq.heappush(queue, (h + cost, q))

def normal(a, b):
    length = math.dist(a, b)
    return (a[1]-b[1])/length, (b[0]-a[0])/length

for points, radius, lanes, two_way in strips:
    sections = []
    for i, p in enumerate(points):
        a = normal(points[i-1], p) if i else normal(p, points[1])
        b = normal(p, points[i+1]) if i+1 < len(points) else a
        m = radius / max(.85, 1 + a[0]*b[0] + a[1]*b[1])
        sections.append([round(v,2) for v in (*p, heights[p], (a[0]+b[0])*m, (a[1]+b[1])*m)])
    paths.append(dict(sections=sections, lanes=lanes, twoWay=two_way, regional=True))

payload = json.dumps(paths, separators=(',', ':')).encode()
Path("data/flyovers.bin.gz").write_bytes(pack(payload))
print(len(ways), "road fragments,", len(strips), "regional paths,", len(paths), "total")
