"""Ubah data Overture Maps (turunan OpenStreetMap) Jakarta Pusat jadi data/jakpus.bin.gz.

Pakai:  python3 tools/build_data.py <folder-parquet> data/jakpus.bin.gz
Folder berisi: div, bld, seg, water, landuse, land (.parquet) dari tools/fetch_overture.py
Format: aliran integer varint zigzag, koordinat meter*2 (0.5 m), delta terhadap titik sebelumnya.
"""
import sys, gzip, hashlib, numpy as np, shapely, pyarrow.parquet as pq
from shapely.geometry import Polygon, MultiPolygon, LineString, MultiLineString
from shapely.geometry.polygon import orient

SRC, OUT = sys.argv[1], sys.argv[2]
MIN_AREA = float(sys.argv[3]) if len(sys.argv) > 3 else 70  # m², gedung lebih kecil dibuang agar ringan
rd = lambda n: pq.read_table(f"{SRC}/{n}.parquet").to_pydict()

div = rd("div")
jp_ll = [shapely.from_wkb(g) for g, s, n in zip(div["geometry"], div["subtype"], div["names"])
         if s == "county" and n and n.get("primary") == "Jakarta Pusat"][0]
LON0, LAT0 = jp_ll.centroid.x, jp_ll.centroid.y
KX, KY = 111320 * np.cos(np.radians(LAT0)), 110540.0
def proj(g):
    return shapely.transform(g, lambda c: np.column_stack([(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]))
JP = proj(jp_ll).simplify(4)
shapely.prepare(JP)
print("pusat", LON0, LAT0, "luas km2", JP.area / 1e6, file=sys.stderr)

out = bytearray()
last = [0, 0]
def vi(v):
    v = int(v); z = (v << 1) ^ (v >> 63)
    while True:
        b = z & 0x7F; z >>= 7
        if z: out.append(b | 0x80)
        else: out.append(b); break
def pts(coords):
    vi(len(coords))
    for x, y in coords:
        qx, qy = int(round(x * 2)), int(round(y * 2))
        vi(qx - last[0]); vi(qy - last[1]); last[0], last[1] = qx, qy
def ring(c):
    c = list(c)[:-1] if list(c)[0] == list(c)[-1] else list(c)
    pts(c)
def polys(g):
    if g.is_empty: return []
    if isinstance(g, Polygon): return [g]
    if hasattr(g, "geoms"): return [p for x in g.geoms for p in polys(x)]
    return []
def lines(g):
    if g.is_empty: return []
    if isinstance(g, LineString): return [g]
    if hasattr(g, "geoms"): return [l for x in g.geoms for l in lines(x)]
    return []
def h01(s):  # acak deterministik 0..1
    return int(hashlib.md5(s.encode()).hexdigest()[:8], 16) / 0xFFFFFFFF

# 1. batas
ring(orient(JP, 1).exterior.coords)

# 2. gedung
b = rd("bld")
geoms = proj(shapely.from_wkb(b["geometry"]))
inside = shapely.contains(JP, shapely.centroid(geoms))
MONAS = proj(shapely.Point(106.82715, -6.17539))
recs = []
for i in np.nonzero(inside)[0]:
    ps = polys(geoms[i])
    if not ps: continue
    p = max(ps, key=lambda q: q.area)
    a = p.area
    if a < MIN_AREA or p.distance(MONAS) < 30: continue
    nm = (b["names"][i] or {}).get("primary") or ""
    p = p.simplify(.6)
    if p.is_empty or not isinstance(p, Polygon) or p.area < 30: continue
    p = orient(p, 1)
    h, nf, cls = b["height"][i], b["num_floors"][i], b["class"][i] or ""
    r = h01(str(i))
    if h is None:
        if nf: h = nf * 3.6 + 1
        elif a < 120: h = 3.5 + r * 3.5
        elif a < 400: h = 4 + r * 7
        elif a < 2000: h = 7 + r * 12
        else: h = 9 + r * 16
    if "Istiqlal" in nm and a > 10000: h = 24
    if ("Gelora Bung Karno" in nm or "Stadion Utama" in nm) and a > 20000: h = 42
    kind = 2 if h >= 40 else 1 if (h >= 12 or a >= 600) else 0
    if cls in ("mosque", "church", "temple", "chapel", "cathedral"): kind = 3
    if "Istiqlal" in nm and a > 10000: kind = 4
    holes = [list(x.coords) for x in p.interiors if a > 3000 and Polygon(x).area > 150]
    c = p.centroid
    recs.append((int(c.y // 200), int(c.x // 200), kind, h, p, holes))
recs.sort(key=lambda t: (t[0], t[1]))
vi(len(recs))
for _, _, kind, h, p, holes in recs:
    vi(kind); vi(round(min(h, 3000) * 10)); vi(len(holes))
    ring(p.exterior.coords)
    for hl in holes: ring(hl)
print("gedung", len(recs), file=sys.stderr)

# 3. jalan & 4. rel
RC = {"motorway": 0, "trunk": 1, "primary": 2, "secondary": 3, "tertiary": 4, "unclassified": 5, "residential": 5, "living_street": 6}
s = rd("seg")
sg = proj(shapely.from_wkb(s["geometry"]))
roads, rails = [], []
for i in range(len(sg)):
    st, cl = s["subtype"][i], s["class"][i]
    if st == "road" and cl in RC: tgt, code = roads, RC[cl]
    elif st == "rail" and cl in ("standard_gauge", "light_rail"): tgt, code = rails, 0 if cl == "standard_gauge" else 1
    else: continue
    for l in lines(sg[i].intersection(JP)):
        l = l.simplify(.8)
        if l.length > 2: tgt.append((code, list(l.coords)))
for arr in (roads, rails):
    arr.sort(key=lambda t: (t[0], int(t[1][0][1] // 300), int(t[1][0][0] // 300)))
    vi(len(arr))
    for code, c in arr: vi(code); pts(c)
print("jalan", len(roads), "rel", len(rails), file=sys.stderr)

# 5. air (poligon) & 6. air (garis)
w = rd("water")
wg = proj(shapely.from_wkb(w["geometry"]))
wp, wl = [], []
WL = {"river": 0, "canal": 1, "stream": 2, "drain": 2, "ditch": 2}
for i in range(len(wg)):
    g = wg[i]
    if w["class"][i] == "swimming_pool": continue
    if g.geom_type in ("Polygon", "MultiPolygon"):
        for p in polys(g.intersection(JP)):
            if p.area > 60: wp.append(orient(p.simplify(.8), 1))
    elif g.geom_type == "LineString":
        code = WL.get(w["class"][i], 2)
        for l in lines(g.intersection(JP)):
            l = l.simplify(1)
            if l.length > 3: wl.append((code, list(l.coords)))
vi(len(wp))
for p in wp:
    vi(len(p.interiors)); ring(p.exterior.coords)
    for x in p.interiors: ring(x.coords)
vi(len(wl))
for code, c in wl: vi(code); pts(c)
print("air", len(wp), len(wl), file=sys.stderr)

# 7. ruang hijau
GC = {"park": 0, "grass": 0, "garden": 0, "recreation_ground": 0, "village_green": 0, "meadow": 0, "playground": 0,
      "pitch": 1, "stadium": 1, "track": 1, "golf_course": 2, "fairway": 2, "green": 2, "tee": 2, "driving_range": 2,
      "cemetery": 3, "grave_yard": 3, "forest": 4, "wood": 4, "scrub": 4, "shrubbery": 4, "grassland": 0, "plaza": 5, "pedestrian": 5}
gr = []
for name in ("landuse", "land"):
    t = rd(name)
    tg = proj(shapely.from_wkb(t["geometry"]))
    for i in range(len(tg)):
        code = GC.get(t["class"][i])
        if code is None or tg[i].geom_type not in ("Polygon", "MultiPolygon"): continue
        for p in polys(tg[i].intersection(JP)):
            if p.area > 150: gr.append((code, orient(p.simplify(1), 1)))
gr.sort(key=lambda t: t[0])
vi(len(gr))
for code, p in gr:
    vi(code); vi(len(p.interiors)); ring(p.exterior.coords)
    for x in p.interiors: ring(x.coords)
print("hijau", len(gr), file=sys.stderr)

# 8. pohon (titik + deretan pohon)
t = rd("land")
tg = proj(shapely.from_wkb(t["geometry"]))
trees = []
for i in range(len(tg)):
    g = tg[i]
    if t["class"][i] == "tree" and g.geom_type == "Point" and JP.contains(g): trees.append((g.x, g.y))
    elif t["class"][i] == "tree_row":
        for l in lines(g.intersection(JP)):
            n = max(1, int(l.length // 9))
            trees += [l.interpolate(k / n, normalized=True).coords[0] for k in range(n + 1)]
trees.sort(key=lambda p: (int(p[1] // 300), p[0]))
pts(trees)
print("pohon", len(trees), file=sys.stderr)

with gzip.open(OUT, "wb", 9) as f: f.write(bytes(out))
print("ukuran", len(out), "->", __import__("os").path.getsize(OUT), "bytes;", "origin", LON0, LAT0, "KX", KX, "KY", KY, file=sys.stderr)
