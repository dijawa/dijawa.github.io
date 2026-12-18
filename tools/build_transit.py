"""Build the DKI transit snapshot. Requires requests and shapely >= 2."""
import csv
import gzip
import heapq
import io
import json
import math
import zipfile
from collections import defaultdict
from pathlib import Path

import requests
import shapely as sh
from shapely.geometry import LineString, Point
from timetables import rail_schedules, seconds

CACHE = Path("raw")
CACHE.mkdir(exist_ok=True)
GTFS = "https://gtfs.transjakarta.co.id/files/file_gtfs.zip"
BBOX = "(-6.405,106.65,-6.07,107.02)"
stops = {}
routes = []


def osm(file, query):
    path = CACHE / file
    if not path.exists():
        for host in ("overpass-api.de/api", "maps.mail.ru/osm/tools/overpass/api"):
            try:
                res = requests.get(f"https://{host}/interpreter", params={"data": "[out:json][timeout:75];" + query},
                                   timeout=95, headers={"User-Agent": "DioramaJakarta/2.0 (rail geography)"})
                res.raise_for_status()
                if res.json().get("elements") and not res.json().get("remark"):
                    path.write_bytes(res.content)
                    break
            except requests.RequestException:
                continue
    return json.loads(path.read_bytes())["elements"]


def xy(lon, lat):
    return (round((float(lon)-106.83514670871315)*110672.82753326274, 1),
            round((float(lat)+6.181184035345233)*110540, 1))


def path_data(points, calls):
    # Distances are relative to the simplified shape, in meters. Project each
    # platform in order, including loop routes and separate departure gates.
    line = LineString(points)
    if calls[0][2] is None:
        # Smooth short lateral switches between parallel OSM ways without
        # cutting across long bends or moving the terminals.
        samples = [line.interpolate(i) for i in range(0, int(line.length), 10)] + [Point(points[-1])]
        smooth = []
        for i, p in enumerate(samples):
            radius = min(4, i, len(samples)-i-1)
            window = samples[i-radius:i+radius+1]
            smooth.append((round(sum(q.x for q in window)/len(window), 1),
                           round(sum(q.y for q in window)/len(window), 1)))
        line = LineString(smooth)
    line = line.simplify(.9)
    offsets = []
    last = -1
    for key, point, platform in calls:
        pos = line.project(Point(point))
        if pos <= last:
            from shapely.ops import substring
            tail = substring(line, last+1, line.length)
            if tail.geom_type != 'Point':
                pos = last+1 + tail.project(Point(point))
        error = line.interpolate(pos).distance(Point(point))
        if pos <= last or error > 150:
            raise ValueError((key, pos, last, error))
        offsets.append([key, round(pos, 1), platform])
        last = pos
    return dict(points=[v for pt in line.coords for v in pt], calls=offsets)


def buses():
    path = CACHE / "tj.zip"
    if not path.exists():
        res = requests.get(GTFS, timeout=60)
        res.raise_for_status()
        path.write_bytes(res.content)
    archive = zipfile.ZipFile(path)

    def rows(name):
        with archive.open(name+".txt") as stream:
            yield from csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig"))

    stations = {s["stop_id"]: s for s in rows("stops")}
    shapes, calls, windows = defaultdict(list), defaultdict(list), defaultdict(list)
    routes_by_id = {r["route_id"]: r for r in rows("routes")}
    trips = {t["trip_id"]: t for t in rows("trips")}
    # Choose the two trunk patterns per corridor instead of short turns,
    # depot trips or special event detours. Keep the source trip and gate IDs.
    patterns = [(7, 8), (5, 4), (5, 6), (28, 27), (1, 2), (5, 4), (1, 2),
                (3, 4), (1, 2), (1, 2), (3, 2), (3, 4), (1, 2), (5, 7)]
    selected = [[f"{i}-R{v:02d}" for v in pair] for i, pair in enumerate(patterns, 1)]
    ids = {t for pair in selected for t in pair}
    shape_ids = {trips[t]["shape_id"] for t in ids}
    for r in rows("frequencies"):
        if r["trip_id"] in ids:
            windows[r["trip_id"]].append([seconds(r["start_time"]), seconds(r["end_time"]), int(r["headway_secs"])])
    for p in rows("shapes"):
        if p["shape_id"] in shape_ids:
            shapes[p["shape_id"]].append((int(p["shape_pt_sequence"]), xy(p["shape_pt_lon"], p["shape_pt_lat"])))
    for r in rows("stop_times"):
        if r["trip_id"] in ids:
            calls[r["trip_id"]].append((int(r["stop_sequence"]), r["stop_id"],
                                       seconds(r["arrival_time"]), seconds(r["departure_time"])))
    for i, pair in enumerate(selected, 1):
        info = routes_by_id[str(i)]
        route = dict(id=f"tj:{i}", mode="tj", name=info["route_long_name"], routeId=str(i),
                     color="#"+info["route_color"], paths=[])
        for trip_id in pair:
            trip = trips[trip_id]
            assert trip["route_id"] == str(i)
            sid = trip["shape_id"]
            order, times = [], []
            for _, gate, arrival, departure in sorted(calls[trip_id]):
                times.append([len(order), arrival, departure])
                s = stations[gate]
                ref = s["parent_station"] or gate
                key = "tj:"+ref
                parent = stations[ref]
                x, n = xy(parent["stop_lon"], parent["stop_lat"])
                stops[key] = dict(name=parent["stop_name"], x=x, n=n, code=ref)
                order.append((key, xy(s["stop_lon"], s["stop_lat"]), gate))
            path = path_data([p for _, p in sorted(shapes[sid])], order)
            path.update(direction=int(trip["direction_id"]), tripId=trip_id, shapeId=sid)
            assert trip["service_id"] == "SH" and windows[trip_id]
            path.update(trips=[[trip_id, "daily", times]], frequencies=windows[trip_id])
            route["paths"].append(path)
        routes.append(route)


def graph(ways, kind):
    adj = defaultdict(dict)
    for way in ways:
        tags = way["tags"]
        if tags["railway"] != kind or tags.get("service") in ("yard", "depot", "spur"):
            continue
        coords = [xy(p["lon"], p["lat"]) for p in way["geometry"]]
        line = sh.segmentize(LineString(coords), 25)
        prev = None
        for pt in line.coords:
            if prev and prev != pt:
                cost = math.dist(prev, pt) * (2 if tags.get("service") else 1)
                adj[pt][prev] = adj[prev][pt] = cost
            prev = pt
    points = list(adj)
    tree = sh.STRtree([Point(p) for p in points])
    # Allow transfers between adjacent parallel tracks at split platforms. A penalty keeps trains on continuous ways by default.
    for pt, neighbors in adj.items():
        for j in tree.query(Point(pt), predicate="dwithin", distance=16):
            p = points[j]
            if p != pt and p not in neighbors and len(neighbors) < 10:
                neighbors[p] = adj[p][pt] = 100 + math.dist(pt, p)

    def snap(coord):
        return points[tree.nearest(Point(coord))]

    def segment(a, b):
        start, end = snap(a), snap(b)
        queue, best, parent = [(0, start)], {start: 0}, {}
        while queue:
            cost, p = heapq.heappop(queue)
            if cost > best[p]:
                continue
            if p == end:
                result = [p]
                while p != start:
                    p = parent[p]
                    result.append(p)
                result.reverse()
                return result
            for q, length in adj[p].items():
                if cost+length < best.get(q, math.inf):
                    best[q] = cost+length
                    parent[q] = p
                    heapq.heappush(queue, (cost+length, q))
        raise ValueError(("No rail link", a, b))
    return segment


def trains():
    ways = osm("rail-dki.json", 'way["railway"~"^(rail|light_rail|subway)$"]'+BBOX+';out tags geom;')
    stations = osm("rail-stations.json", 'node["railway"="station"]'+BBOX+';out;')
    paths = {kind: graph(ways, kind) for kind in ("rail", "light_rail", "subway")}
    lookup = {}
    for node in stations:
        tag = node["tags"]
        code = tag.get("railway:ref", str(node["id"]))
        lookup[code] = (node, xy(node["lon"], node["lat"]))
    east = "JNG KLD BUA KLDB CUK KRI BKS BKST"
    jabodebek = "8174072570 6720467135 6720467136 8174072567 6720467132 6720467131 8487603262 12260707174 "
    # Build the detailed DKI section before attaching the regional GTFS extensions.
    # A leading * marks a pass-through, excluded from the stopping pattern.
    lines = [
        ("krl:bogor", "Jakarta Kota – Bogor", "#e3424b",
         "JAKK JAY MGB SW JUA *GMR GDD CKI MRI TEB CW DRN PSMB PSM TNT LNA UP UI PCN DPB 1642327224"),
        ("krl:cikarang-s", "Kampung Bandan – Cikarang via Manggarai", "#3790ef",
         "KPB AK DU THB SUDB SUD MRI MTR "+east),
        ("krl:cikarang-n", "Jakarta Kota – Cikarang via Pasar Senen", "#3790ef",
         "JAKK KPB RJW KMO PSE GST KMT POK "+east),
        ("krl:tangerang", "Duri – Tangerang", "#bf65c6", "DU GRG PSG TKO BOI RW KDS PI BPR"),
        ("krl:rangkas", "Tanah Abang – Rangkasbitung", "#44aa6c", "THB PLM KBY PDJ JMU SDM RU SRP"),
        ("krl:priok", "Jakarta Kota – Tanjung Priuk", "#f38aa3", "JAKK KPB AC JIS TPK"),
        ("mrt:ns", "Lebak Bulus – Bundaran HI", "#1576c5",
         "LBB FTM CPR HJN BLA BLM SSM SNY IST BNH STB DKA BHI"),
        ("lrt:jakarta", "Kelapa Gading – Manggarai", "#e85160",
         "KPG BVU 5984702927 5984702928 5984702929 5984702930 11179200355 11179200354 11179200353 11179200352 MGI"),
        ("lrt:cibubur", "Dukuh Atas – Harjamukti", "#ff8a38", jabodebek+"4907843137 6720467137 8174072568 6720467138"),
        ("lrt:bekasi", "Dukuh Atas – Jati Mulya", "#ed734b", jabodebek+"HAL 8174072566 8174072565 8174072564 8174072563"),
        ("kai:gambir", "Gambir – Jatinegara → timur", "#ffac38", "GMR *GDD *CKI *MRI *MTR JNG *KLD *BUA *KLDB *CUK"),
        ("kai:senen", "Pasar Senen – Jatinegara → timur", "#ffac38", "PSE *GST *KMT *POK JNG *KLD *BUA *KLDB *CUK"),
    ]
    for rid, name, color, codes in lines:
        mode = rid.split(":")[0]
        kind = {"mrt": "subway", "lrt": "light_rail"}.get(mode, "rail")
        points, order = [], []
        prev = None
        for token in codes.split():
            node, p = lookup[token.lstrip("*")]
            if prev:
                segment = paths[kind](prev, p)
                points.extend(segment[1:] if points else segment)
            prev = p
            if token.startswith("*"):
                continue
            key = "osm:"+str(node["id"])
            stops[key] = dict(name=node["tags"]["name"], x=p[0], n=p[1], code=node["tags"].get("railway:ref"))
            order.append((key, p, None))
        path = path_data(points, order)
        path.update(direction=0, shapeId=rid)
        routes.append(dict(id=rid, mode=mode, name=name, color=color, paths=[path]))


if __name__ == "__main__":
    trains()
    buses()
    data = dict(version=2, stops=stops, routes=routes)
    rail_schedules(data, CACHE, xy)
    Path("data/transit.bin.gz").write_bytes(gzip.compress(json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode(), mtime=0))
    print(len(routes), "routes,", len(stops), "stops")
