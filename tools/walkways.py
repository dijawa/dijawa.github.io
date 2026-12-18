"""Derive short sidewalk segments using the same metric footprints as the renderer."""
import gzip
from collections import Counter
from pathlib import Path

import numpy as np
import shapely as sh
from shapely.geometry import LineString, Point, Polygon, box


def core():
    buf = iter(gzip.decompress(Path("data/jakpus.bin.gz").read_bytes()))
    x = y = 0

    def number():
        value = shift = 0
        while True:
            b = next(buf)
            value |= (b & 127) << shift
            if b < 128:
                return (value >> 1) ^ -(value & 1)
            shift += 7

    def points():
        nonlocal x, y
        pts = []
        for _ in range(number()):
            x += number()
            y += number()
            pts.append((x / 2, -y / 2))
        return pts

    def polygon():
        holes = number()
        return Polygon(points(), [points() for _ in range(holes)]).buffer(0)

    points()  # boundary
    buildings = []
    for _ in range(number()):
        number()
        height = number() / 10
        buildings.append((polygon(), height))
    roads = [(number(), points()) for _ in range(number())]
    for _ in range(number()):
        number()
        roads.append((7, points()))
    water = [polygon() for _ in range(number())]
    for _ in range(number()):
        width = [16, 10, 3.5][number()]
        water.append(LineString(points()).buffer(width / 2))
    return buildings, roads, water


def walkways(places, region, data, offset, include_core=True):
    buildings, roads, water = core() if include_core else ([], [], [])
    footprints = [p for p, _ in buildings]
    heights = [h for _, h in buildings]
    # Reconstruct the rotated rectangles stored in the regional layer.
    def coords(p):
        return list(zip(p[::2], (-z for z in p[1::2])))

    for tile in region["tiles"]:
        n = tile["count"]
        roads.extend((k, coords(p)) for k, p in tile["roads"])
        water.extend(Polygon(coords(p)).buffer(0) for p in tile["water"])
        if not n:
            continue
        blocks = np.frombuffer(data, "<i2", n * 6, offset).reshape(n, 6)
        offset += n * 12
        x, y, w, d, a, h = blocks.T
        centers = tile["x"] + x / 2 - 1j * (tile["y"] + y / 2)
        corners = (w[:, None] * [-1, 1, 1, -1] + 1j * d[:, None] * [-1, -1, 1, 1]) / 8
        corners = centers[:, None] + corners * np.exp(-1j * a[:, None] / 1000)
        footprints.extend(sh.polygons(np.stack([corners.real, corners.imag], axis=-1)))
        heights.extend(h / 10)

    solids = sh.STRtree(footprints + water + [box(-2320, -2450, -2118, -2305)])
    widths = [22, 20, 16, 12, 9, 6, 4.5, 4.2, 9]
    lines = []
    classes = []
    for kind, pts in roads:
        for p, q in zip(pts, pts[1:]):
            if p != q:
                lines.append(LineString([p, q]))
                classes.append(kind)
    network = sh.STRtree(lines)
    routes = []
    used = set()
    for place in places:
        name, x, z, kind, rank = place
        pt = Point(x, z)
        hits = solids.query(pt, predicate="intersects")
        height = max((heights[i] for i in hits if i < len(heights)), default=8)
        place.append(round(height) + 3)
        if kind not in ("office", "hotel", "mall", "market", "station", "campus", "park", "culture"):
            continue
        # Favor the curb on the same side as the venue. Trim intersections,
        # facade intrusions, canals and rail crossings before exporting.
        nearby = network.query(pt, predicate="dwithin", distance=165)
        order = nearby[sh.distance(pt, network.geometries[nearby]).argsort()]
        count = 0
        for i in order:
            k = classes[i]
            line = lines[i]
            if k < 2 or k > 6 or line.length < 22:
                continue
            pos = max(11, min(line.length - 11, line.project(pt)))
            start = max(2, pos - 52)
            end = min(line.length - 2, pos + 52)
            a, b = line.interpolate(start), line.interpolate(end)
            dx, dz = (b.x-a.x)/(end-start), (b.y-a.y)/(end-start)
            side = 1 if (z-a.y)*dx > (x-a.x)*dz else -1
            if (i, side) in used:
                continue
            shift = side * (widths[k]/2 + 1.65)
            path = LineString([(p.x - dz*shift, p.y + dx*shift) for p in (a, b)])
            for j in network.query(path, predicate="dwithin", distance=12):
                if i != j:
                    path = path.difference(lines[j].buffer(widths[classes[j]]/2 + 1))
            for j in solids.query(path, predicate="dwithin", distance=1):
                path = path.difference(solids.geometries[j].buffer(1))
            parts = [p for p in sh.get_parts(path) if p.length >= 14]
            if not parts:
                continue
            path = min(parts, key=pt.distance)
            if path.distance(pt) > 165:
                continue
            used.add((i, side))
            routes.append([kind, *[round(v, 1) for p in path.coords for v in p]])
            count += 1
            if count >= (4 if kind in ("station", "mall", "market") else 2):
                break
    if include_core:
        print(Counter(r[0] for r in routes), flush=True)
    return routes
