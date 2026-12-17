"""Build extended Jakarta scenery from OpenFreeMap and geoBoundaries (OSM, ODbL).
pip install numpy shapely mercantile mapbox-vector-tile requests
Run from project root after building data/jakpus.bin.gz.
"""
import gzip
import json
import math
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import mercantile
import mapbox_vector_tile
import requests
import shapely as sh
from shapely.geometry import shape, box
import struct
import numpy as np

cache = Path("raw/dki")
cache.mkdir(parents=True, exist_ok=True)
tiles = requests.get("https://tiles.openfreemap.org/planet", timeout=30).json()["tiles"][0]
adm = "https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IDN/ADM1/geoBoundaries-IDN-ADM1.geojson"

def get(url, path):
    if not path.exists():
        for i in range(4):
            try:
                r = requests.get(url, timeout=45)
                r.raise_for_status()
                path.write_bytes(r.content)
                break
            except requests.RequestException:
                if i == 3:
                    raise
    return path.read_bytes()

def fetch(tile):
    return get(tiles.format(**tile._asdict()), cache / ("%s-%s-%s.pbf" % tile))

def prepare(bounds, zoom, area=None):
    ts = sorted(set(mercantile.tiles(*bounds, zoom)))
    if area is not None:
        ts = [t for t in ts if area.intersects(box(*mercantile.bounds(t)))]
    print("tiles", zoom, len(ts), flush=True)
    with ThreadPoolExecutor(6) as pool:
        for _ in pool.map(fetch, ts):
            pass
    return ts

def layers(tile):
    def project(x, y):
        a = (tile.x + x / 4096) / 2**tile.z
        b = (tile.y + 1 - y / 4096) / 2**tile.z
        return (a * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2*b)))))
    return mapbox_vector_tile.decode(fetch(tile), default_options={"transformer": project})

def parts(g, kind="Polygon"):
    if g.is_empty:
        return
    if g.geom_type == kind:
        yield g
    for part in getattr(g, "geoms", ()):
        yield from parts(part, kind)

admin = json.loads(get(adm, Path("raw/adm1.json")))
mainland = next(shape(f["geometry"]) for f in admin["features"] if f["properties"]["shapeISO"] == "ID-JK")
main_tiles = prepare(mainland.bounds, 14, mainland)
# Pulau-pulau tidak tercakup dalam ADM1 daratan. Ambil garis pantai dari poligon laut.
water_tiles = prepare((106.47, -6.055, 106.96, -5.17), 12)
land = []
for t in water_tiles:
    ocean = [shape(f["geometry"]) for f in layers(t)["water"]["features"] if f["properties"]["class"] == "ocean"]
    land.append(box(*mercantile.bounds(t)).difference(sh.union_all(ocean)))
islands = [p for p in parts(sh.union_all(land)) if 0.00000015 < p.area < .00025 and
           (p.centroid.y > -5.97 or p.centroid.x > 106.68) and p.centroid.y > -6.055 and (p.centroid.x > 106.46 or p.centroid.y > -5.3) and not (p.centroid.x < 106.54 and p.centroid.y < -5.93)]
print("islands", len(islands), flush=True)

island_tiles = prepare(sh.union_all(islands).bounds, 14, sh.union_all(islands))



# Keep the exact core boundary to avoid duplicate roads or facades in Central Jakarta.
def core_boundary():
    data = iter(gzip.decompress(Path("data/jakpus.bin.gz").read_bytes()))
    def vi():
        v = shift = 0
        while True:
            b = next(data)
            v |= (b & 127) << shift
            if b < 128:
                return (v >> 1) ^ -(v & 1)
            shift += 7
    x = y = 0
    coords = []
    for _ in range(vi()):
        x += vi()
        y += vi()
        coords.append((x / 2, y / 2))
    return sh.Polygon(coords)

def meters(g):
    return sh.transform(g, lambda p: (p - [106.83514670871315, -6.181184035345233]) * [110672.82753326274, 110540])

def points(coords):
    return [round(v) for p in coords for v in p]

boundary = [meters(p).simplify(5) for p in [*parts(mainland), *islands]]
boundary.sort(key=lambda p: -p.area)
region = sh.union_all(boundary).difference(core_boundary())
routes = dict(motorway=0, trunk=1, primary=2, secondary=3, tertiary=4, minor=5, service=6, rail=7, transit=7)
index = {"land":[points(p.exterior.coords[:-1]) for p in boundary], "tiles":[]}
data = bytearray()
total = 0
for num, tile in enumerate(sorted(set(main_tiles + island_tiles))):
    clip = meters(box(*mercantile.bounds(tile))).intersection(region)
    if clip.is_empty or clip.area < 500:
        continue
    sh.prepare(clip)
    ox, oy = [round(v) for v in clip.centroid.coords[0]]
    item = dict(x=ox, y=oy, bounds=list(map(round,clip.bounds)), roads=[], water=[], green=[])
    start = len(data)
    for key, layer in layers(tile).items():
        if key not in ("building", "transportation", "water", "landcover", "landuse", "waterway"):
            continue
        for f in layer["features"]:
            props = f["properties"]
            k = props.get("class")
            if key == "building":
                if props.get("render_min_height", 0) > 0:
                    continue
                geo = f["geometry"]
                rings = geo["coordinates"]
                if geo["type"] == "Polygon":
                    rings = [rings]
                if not rings or geo["type"] not in ("Polygon", "MultiPolygon"):
                    continue
                # Vectorized rotated footprints, quantized to 12 bytes per building.
                polygons = meters(sh.polygons(sh.linearrings(np.array([v for p in rings for v in p[0]]),
                                    indices=np.repeat(np.arange(len(rings)), [len(p[0]) for p in rings]))))
                areas = sh.area(polygons)
                polygons = polygons[(areas > (44 if oy > 12000 else 80)) & sh.contains(clip, sh.centroid(polygons))]
                if not len(polygons):
                    continue
                rects = sh.oriented_envelope(polygons)
                coords = sh.get_coordinates(rects).reshape(-1, 5, 2)
                center = (coords[:,0] + coords[:,2]) / 2
                delta = np.diff(coords[:,:3], axis=1)
                sides = np.linalg.norm(delta, axis=2)
                angle = np.arctan2(delta[:,0,1], delta[:,0,0])
                height = np.full(len(rects), props.get("render_height", 4), dtype=float)
                a = sh.area(polygons)
                h = np.mod(center[:,0] * .73 + center[:,1] * .27, 1)
                height = np.where(height <= 4, np.where(a < 240, 4 + h*4, np.where(a < 1300, 6+h*7, 9+h*13)), height)
                valid = (sides.min(axis=1) >= 2) & (sides.max(axis=1) < 350) & (a > sides.prod(axis=1) * .48)
                values = np.column_stack(((center-[ox,oy])*2, sides*4, angle*1000, np.clip(height, 3, 400)*10))
                data.extend(np.rint(values[valid]).astype("<i2").tobytes())
                continue
            if key == "transportation" and k not in routes:
                continue
            if key == "water" and k in ("ocean","swimming_pool"):
                continue
            if key in ("landcover","landuse") and k not in ("grass","park","wood","forest","cemetery","garden","golf_course","pitch","recreation_ground"):
                continue
            g = meters(shape(f["geometry"]))
            if not g.is_valid:
                g = sh.make_valid(g)
            if not clip.intersects(g):
                continue
            if not clip.contains(g):
                g = g.intersection(clip)
            if key in ("transportation", "waterway"):
                code = routes[k] if key == "transportation" else 8
                for line in parts(g, "LineString"):
                    if line.length > (35 if code == 6 else 5):
                        item["roads"].append([code, points(line.simplify(2).coords)])
            else:
                for p in parts(g):
                    if p.area > 280:
                        item["water" if key == "water" else "green"].append(points(p.simplify(2).exterior.coords[:-1]))
    item["count"] = (len(data)-start)//12
    total += item["count"]
    index["tiles"].append(item)
    if num % 10 == 0:
        print(num, total, len(data), flush=True)

meta = json.dumps(index, separators=(',', ':')).encode()
meta += b' ' * (len(meta)%2)
with gzip.GzipFile("data/dki.bin.gz", "wb", compresslevel=6, mtime=0) as f:
    f.write(struct.pack("<I",len(meta)))
    f.write(meta)
    f.write(data)
print("buildings",total,"tiles",len(index["tiles"]),"roads",sum(len(t["roads"]) for t in index["tiles"]))
