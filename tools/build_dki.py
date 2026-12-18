"""Build extended Jakarta scenery from OpenFreeMap and geoBoundaries (OSM, ODbL).
pip install numpy shapely mercantile mapbox-vector-tile requests
Run from project root after building data/jakpus.bin.gz.
"""
import gzip
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import mercantile
from region_tiles import layers, parts, points, meters, scenery
import requests
import shapely as sh
from shapely.geometry import shape, box
import struct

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

admin = json.loads(get(adm, Path("raw/adm1.json")))
mainland = next(shape(f["geometry"]) for f in admin["features"] if f["properties"]["shapeISO"] == "ID-JK")
main_tiles = prepare(mainland.bounds, 14, mainland)
# Pulau-pulau tidak tercakup dalam ADM1 daratan. Ambil garis pantai dari poligon laut.
water_tiles = prepare((106.47, -6.055, 106.96, -5.17), 12)
land = []
for t in water_tiles:
    ocean = [shape(f["geometry"]) for f in layers(t, fetch(t))["water"]["features"] if f["properties"]["class"] == "ocean"]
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

boundary = [meters(p).simplify(5) for p in [*parts(mainland), *islands]]
boundary.sort(key=lambda p: -p.area)
region = sh.union_all(boundary).difference(core_boundary())
index = {"land":[points(p.exterior.coords[:-1]) for p in boundary], "tiles":[]}
data = bytearray()
total = 0
for num, tile in enumerate(sorted(set(main_tiles + island_tiles))):
    clip = meters(box(*mercantile.bounds(tile))).intersection(region)
    if clip.is_empty or clip.area < 500:
        continue
    item, tile_data = scenery(tile, clip, fetch(tile), clip.centroid.y > 12000)
    data.extend(tile_data)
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
