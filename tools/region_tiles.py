"""Shared vector tile decoder for the DKI and Jabodetabek builds."""
import math
import shapely as sh
from shapely.geometry import shape
import numpy as np
import mapbox_vector_tile

def layers(tile, raw):
    def project(x, y):
        a = (tile.x + x / 4096) / 2**tile.z
        b = (tile.y + 1 - y / 4096) / 2**tile.z
        return (a * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2*b)))))
    return mapbox_vector_tile.decode(raw, default_options={"transformer": project})

def parts(g, kind="Polygon"):
    if g.is_empty:
        return
    if g.geom_type == kind:
        yield g
    for part in getattr(g, "geoms", ()):
        yield from parts(part, kind)

def meters(g):
    return sh.transform(g, lambda p: (p - [106.83514670871315, -6.181184035345233]) * [110672.82753326274, 110540])

def points(coords):
    return [round(v) for p in coords for v in p]

routes = dict(motorway=0, trunk=1, primary=2, secondary=3, tertiary=4, minor=5, service=6, rail=7, transit=7)


def min_length(code, keep_links=False):
    # Short rail and motorway links join the two sides of a bridge.
    if keep_links and code in (0,7):
        return 1
    return 35 if code==6 else 5


def scenery(tile, clip, raw, island=False, buildings=True, keep_links=False):
    data = bytearray()
    sh.prepare(clip)
    ox, oy = [round(v) for v in clip.centroid.coords[0]]
    item = dict(x=ox, y=oy, bounds=list(map(round,clip.bounds)), roads=[], water=[], green=[])
    start = len(data)
    for key, layer in layers(tile, raw).items():
        if key not in ("building", "transportation", "water", "landcover", "landuse", "waterway"):
            continue
        for f in layer["features"]:
            props = f["properties"]
            k = props.get("class")
            if key == "building":
                if not buildings or props.get("render_min_height", 0) > 0:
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
                polygons = polygons[(areas > (44 if island else 80)) & sh.contains(clip, sh.centroid(polygons))]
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
                    if line.length > min_length(code,keep_links):
                        item["roads"].append([code, points(line.simplify(2).coords)])
            else:
                for p in parts(g):
                    if p.area > 280:
                        item["water" if key == "water" else "green"].append(points(p.simplify(2).exterior.coords[:-1]))
    item["count"] = (len(data)-start)//12
    return item, data
