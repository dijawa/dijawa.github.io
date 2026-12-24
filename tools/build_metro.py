"""Generate the regional index and independently compressed scenery tiles."""
import gzip
import json
import os
import struct
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
from pathlib import Path
import mercantile
import requests
import shapely as sh
from shapely.geometry import shape, box
from region_tiles import meters, parts, points, scenery
from build_places import tile_places
from walkways import walkways, core

CACHE = Path("raw/metro")
# A new region sets METRO_OUT to a folder of its own, assets/metro-<name>.
OUT = Path(os.environ.get("METRO_OUT","assets/metro"))
ADM2 = ("https://www.geoboundaries.org/data/snapshots/"
        "1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/"
        "gbOpen/IDN/ADM2/geoBoundaries-IDN-ADM2_simplified.geojson")
NAMES = {"Kota Bogor", "Bogor", "Kota Depok", "Kota Tangerang", "Kota Tangerang Selatan",
         "Tangerang", "Kota Bekasi", "Bekasi"}


def fetch(url, path):
    if not path.exists():
        for attempt in range(5):
            try:
                r = requests.get(url, timeout=40)
                r.raise_for_status()
                path.write_bytes(r.content)
                break
            except requests.RequestException:
                if attempt == 4:
                    raise
                time.sleep(1+attempt)
    return path


def rings(poly):
    return [points(p.exterior.coords[:-1]) for p in parts(poly) if p.area > 1000]


def coverage():
    raw = gzip.decompress(Path("data/dki.bin.gz").read_bytes())
    end = 4 + struct.unpack_from("<I", raw)[0]
    dki = json.loads(raw[4:end])
    adm = json.loads(fetch(ADM2, Path("raw/adm2.json")).read_bytes())
    areas = {}
    for f in adm["features"]:
        name = f["properties"]["shapeName"]
        if name in NAMES or name.startswith("Kota Jakarta"):
            areas[name] = meters(shape(f["geometry"])).buffer(0)
    assert NAMES <= areas.keys()
    central = sh.union_all([sh.Polygon(list(zip(r[::2], r[1::2]))).buffer(0) for r in dki["land"]])
    transit = json.loads(gzip.decompress(Path("data/transit.bin.gz").read_bytes()))
    track = next(r for r in transit["routes"] if r["id"] == "krl:rangkas")["paths"][0]["points"]
    corridor = sh.LineString(zip(track[::2], track[1::2])).buffer(1200)
    land = sh.union_all([central, corridor, *areas.values()])
    # Use the original Jakarta coast and the island set. Fill slivers where
    # the provincial and municipal boundary datasets don't exactly meet.
    land = sh.union_all([sh.Polygon(p.exterior) for p in parts(land)]).buffer(0)
    outer = land.difference(central)
    names = {("Kab. "+k if k in ("Bogor", "Bekasi", "Tangerang") else k): rings(v.simplify(60))
             for k,v in areas.items() if k in NAMES}
    return dki, raw[end:], land, outer, names


def tile_list(area):
    x1,y1,x2,y2 = area.bounds
    sh.prepare(area)
    for t in mercantile.tiles(x1/110672.82753326274+106.83514670871315, y1/110540-6.181184035345233,
                              x2/110672.82753326274+106.83514670871315, y2/110540-6.181184035345233, 14):
        bounds = meters(box(*mercantile.bounds(t)))
        if area.intersects(bounds):
            clip = area.intersection(bounds)
            if clip.area>500:
                yield t,clip


def download(jobs):
    template = requests.get("https://tiles.openfreemap.org/planet",timeout=30).json()["tiles"][0]
    def one(entry):
        t, _ = entry
        name = "%s-%s-%s.pbf" % t
        dki = Path("raw/dki")/name
        if not dki.exists():
            fetch(template.format(**t._asdict()), CACHE/name)
    with ThreadPoolExecutor(8) as pool:
        for i,_ in enumerate(pool.map(one, jobs)):
            if i%100 == 0:
                print("Downloaded", i, "/", len(jobs), flush=True)


def pack(name, item, blocks):
    meta = json.dumps(item, separators=(",", ":")).encode()
    meta += b" " * (len(meta) % 2)
    raw = struct.pack("<I", len(meta)) + meta + blocks
    (OUT/f"metro-{name}.bin.gz").write_bytes(gzip.compress(raw, compresslevel=6, mtime=0))
    return dict(id=name, bounds=item["bounds"], count=item["count"],
                roads=sum(c<7 for c, _ in item["roads"]))


def build_tile(job):
    t, clip = job
    name = "%s-%s-%s.pbf" % t
    path = Path("raw/dki")/name
    if not path.exists():
        path = CACHE/name
    item, blocks = scenery(t, clip, path.read_bytes())
    places = []
    for name, x, z, kind, rank in tile_places([path]):
        if len(name)<3 or not clip.covers(sh.Point(x,-z)):
            continue
        if any(p[0]==name and (p[1]-x)**2+(p[2]-z)**2<250**2 for p in places):
            continue
        places.append([name,x,z,kind,rank])
    if places:
        item["walks"]=walkways(places, {"tiles":[item]}, blocks, 0, include_core=False)
        item["places"]=places
    return pack(f"{t.x}-{t.y}", item, blocks)


def write_tiles(dki, blocks, jobs):
    entries = []
    offset = 0
    for i, tile in enumerate(dki["tiles"]):
        end = offset + tile["count"]*12
        tile["island"] = tile["y"]>12000
        entries.append(pack(f"jk{i}", tile, blocks[offset:end]))
        offset = end
    assert offset == len(blocks)
    with ProcessPoolExecutor(5) as pool:
        for i, entry in enumerate(pool.map(build_tile, jobs, chunksize=3)):
            entries.append(entry)
            if i%100 == 0:
                print("Encoded",i,"/",len(jobs),flush=True)
    return entries


# Width, height, west, south and cell. Reaches Bandung. Phones allow textures of
# at most 4096 pixels, so land further east has a file and a grid of its own.
GRID = 3952, 3760, -68000, -147000, 48

def overview(index, grid=GRID, name="metro"):
    # Two geographic channels per 40 m cell. The first estimates built-up
    # density, the second distinguishes transport from water around neutral 128.
    import numpy as np
    from PIL import Image, ImageDraw, ImageFilter
    width, height, x0, y0, cell = grid
    density = np.zeros((height,width), dtype=np.uint16)
    roads = Image.new("L",(width,height))
    lines = Image.new("L",(width,height),128)
    built, draw = ImageDraw.Draw(roads), ImageDraw.Draw(lines)
    def pixels(pts):
        return [((x-x0)/cell,(y-y0)/cell) for x,y in zip(pts[::2],pts[1::2])]
    buildings, streets, water = core() if grid==GRID else ([],[],[])
    for shape,_ in buildings:
        center=shape.centroid
        density[int((-center.y-y0)/cell),int((center.x-x0)/cell)]+=1
    for shape in water:
        for p in parts(shape):
            draw.polygon([((x-x0)/cell,(-z-y0)/cell) for x,z in p.exterior.coords],fill=0)
    for cls,pts in streets:
        coords=[((x-x0)/cell,(-z-y0)/cell) for x,z in pts]
        if len(coords)>1:
            built.line(coords,fill=170 if cls<5 else 100,width=2)
            if cls<=4 or cls==7:
                draw.line(coords,fill=[255,247,238,208,160,0,0,223][cls],width=2 if cls<2 else 1)
    for entry in index["tiles"]:
        raw = gzip.decompress((OUT/("metro-"+entry["id"]+".bin.gz")).read_bytes())
        end = 4 + struct.unpack_from("<I",raw)[0]
        tile = json.loads(raw[4:end])
        if tile.get("island"):
            continue
        blocks = np.frombuffer(raw, dtype="<i2",offset=end).reshape(-1,6)
        x = ((tile["x"]+blocks[:,0]/2-x0)/cell).astype(int)
        y = ((tile["y"]+blocks[:,1]/2-y0)/cell).astype(int)
        np.add.at(density,(y,x),1)
        for poly in tile["water"]:
            if len(poly)>=6:
                draw.polygon(pixels(poly),fill=0)
        for cls,pts in tile["roads"]:
            p = pixels(pts)
            if cls<7:
                built.line(p,fill=170 if cls<5 else 100,width=2)
            if cls<=4 or cls>=7:
                draw.line(p,fill=[255,247,238,208,160,0,0,223,38][cls],width=2 if cls<2 else 1)
    density = np.minimum(255,density*65+np.asarray(roads)).astype("uint8")
    smooth = np.asarray(Image.fromarray(density).filter(ImageFilter.GaussianBlur(1.7)))
    mask = np.stack([smooth//8*8,np.asarray(lines)],axis=-1)
    index["grid"] = [width,height,x0,y0,cell]
    meta = json.dumps(index,separators=(",",":")).encode()
    blob = struct.pack("<I",len(meta))+meta+mask.tobytes()
    Path(f"data/{name}.bin.gz").write_bytes(gzip.compress(blob,compresslevel=6,mtime=0))

if __name__ == "__main__":
    CACHE.mkdir(exist_ok=True)
    OUT.mkdir(exist_ok=True)
    dki, blocks, land, outer, names = coverage()
    jobs = list(tile_list(outer))
    download(jobs)
    entries = write_tiles(dki, blocks, jobs)
    index = dict(land=rings(land.simplify(6)), areas=names, tiles=entries)
    overview(index)
    print("Buildings",sum(t["count"] for t in entries),"Roads",sum(t["roads"] for t in entries))
