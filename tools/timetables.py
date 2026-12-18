"""Attach static service calendars, station clocks and suburban rail geometry."""
import csv
import io
import json
import zipfile
from collections import defaultdict
from copy import deepcopy
from datetime import datetime
import requests
from shapely.geometry import LineString, Point
from shapely.ops import substring, unary_union

REV = "e53415e53097986ffa151246c84f689583e3c15b"
GTFS = f"https://raw.githubusercontent.com/kangfarih/sobat-krl-master-data/{REV}/data/gtfs"
LRT_JAKARTA = "https://www.lrtjakarta.co.id/api/schedules/get"
DKI_LIMITS = {"krl:bogor": "UP", "krl:nambo": "UP", "krl:cikarang-s": "CUK",
              "krl:cikarang-n": "CUK", "krl:tangerang": "KDS", "krl:rangkas": "KBY",
              "lrt:cibubur": "CRC", "lrt:bekasi": "HLM"}


def seconds(clock):
    h, m, *s = map(int, clock.split(":"))
    return h*3600 + m*60 + (s[0] if s else 0)


def download(file, url, payload=None):
    if not file.exists():
        response = requests.request("POST" if payload else "GET", url, json=payload, timeout=45)
        response.raise_for_status()
        file.write_bytes(response.content)
    return file


def jakarta(path, cache):
    path["trips"] = []
    start, end = "O6PpoaxXR8", "DBN9nAp5nJ"
    for direction in range(2):
        f = download(cache/f"lj{direction}.json", LRT_JAKARTA, dict(src_station_id=start, dst_station_id=end))
        for trip in json.loads(f.read_bytes())["data"]:
            times = []
            for i, stop in enumerate(trip["stop_detail"]):
                a = seconds(stop["arrival_at"] or stop["start_at"])
                d = seconds(stop["start_at"] or stop["arrival_at"])
                times.append([len(path["calls"])-1-i if direction else i, a, d])
            assert len(times) == len(path["calls"])
            path["trips"].append([f"LJ-{direction}-{times[0][2]}", "daily", times])
        start, end = end, start


def route_id(route, codes):
    if route == "krl:cikarang":
        return "krl:cikarang-n" if "KMO" in codes else "krl:cikarang-s"
    if route == "krl:bogor" and "NMO" in codes:
        return "krl:nambo"
    return {"krl:rangkasbitung": "krl:rangkas", "krl:tanjung-priok": "krl:priok",
            "lrt:cb": "lrt:cibubur", "lrt:bk": "lrt:bekasi"}.get(route, route)


def rail_schedules(data, cache, xy):
    stops = data["stops"]
    routes = {r["id"]: r for r in data["routes"]}
    branch = deepcopy(routes["krl:bogor"])
    branch.update(id="krl:nambo", name="Jakarta Kota – Nambo")
    data["routes"].insert(1, branch)
    routes[branch["id"]] = branch
    jakarta(routes["lrt:jakarta"]["paths"][0], cache)
    extensions = []
    holidays = set()
    for mode in ("krl", "mrt", "lrt"):
        archive = zipfile.ZipFile(download(cache/f"{mode}.zip", f"{GTFS}/{mode}/gtfs.zip"))

        def rows(table):
            with archive.open(table+".txt") as stream:
                yield from csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig"))

        for row in rows("calendar_dates"):
            if row["service_id"] == "mrt:weekend" and datetime.strptime(row["date"], "%Y%m%d").weekday() < 5:
                holidays.add(row["date"])
        stations = {s["stop_id"][4:]: s for s in rows("stops")}
        times, shapes, groups = defaultdict(list), defaultdict(list), defaultdict(list)
        for p in rows("shapes"):
            shapes[p["shape_id"]].append(xy(p["shape_pt_lon"], p["shape_pt_lat"]))
        for p in rows("stop_times"):
            times[p["trip_id"]].append((p["stop_id"][4:], seconds(p["arrival_time"]), seconds(p["departure_time"])))
        for t in rows("trips"):
            if t["route_id"] == "krl:merak":
                continue
            calls = times[t["trip_id"]]
            rid = route_id(t["route_id"], [c for c, _, _ in calls])
            groups[rid].append((t, calls))

        for rid, trips in groups.items():
            route = routes[rid]
            path = route["paths"][0]
            # A through trip defines station order. Short turns and skipped
            # stops reference this same shape by index, in either direction.
            t, full = max(trips, key=lambda v: len(v[1]))
            codes = [c for c, _, _ in full]
            if codes[0] not in ("JAKK", "KPB", "DU", "THB", "LBB", "DKA"):
                codes.reverse()
            if rid == "krl:cikarang-n" and "PSE" not in codes:
                codes.insert(codes.index("GST"), "PSE")
            n = len(path["calls"])
            if mode == "krl":
                aliases = {"GRG": "GGL", "PCN": "POC", "osm:1642327224": "DP"}
                original = [aliases.get(stops[k]["code"] or k, stops[k]["code"]) for k, _, _ in path["calls"]]
                assert codes[:n] == original, (rid, original, codes)
            if len(codes) > n:
                line = LineString(shapes[t["shape_id"]])
                if full[0][0] != codes[0]:
                    line = line.reverse()
                pts = path["points"]
                base = LineString(zip(pts[::2], pts[1::2]))
                tail = substring(line, line.project(Point(base.coords[-1]))+30, line.length)
                extension = LineString([base.coords[-1], *tail.coords])
                pts.extend(x for p in tail.coords for x in p)
                for code in codes[n:]:
                    s = stations[code]
                    key = s["stop_id"]
                    x, y = xy(s["stop_lon"], s["stop_lat"])
                    stops[key] = dict(name=s["stop_name"], x=x, n=y, code=code)
                    at = base.length + extension.project(Point(x, y))
                    path["calls"].append([key, round(at, 1), None])
            if rid in DKI_LIMITS:
                pts = path["points"]
                line = LineString(zip(pts[::2], pts[1::2]))
                start = path["calls"][codes.index(DKI_LIMITS[rid])][1]
                extensions.append(substring(line, start, line.length))
            assert len(codes) == len(path["calls"])
            path["trips"] = []
            for trip, calls in trips:
                service = trip["service_id"].split(":")[1]
                day = "daily" if service == "edition" else "weekday" if service.endswith("weekday") else "weekend"
                indexed = [[codes.index(c), a, d] for c, a, d in calls]
                path["trips"].append([trip["trip_id"], day, indexed])

    data["holidays"] = sorted(holidays)
    # Narrow bases continue the diorama past DKI without implying city coverage.
    land = unary_union(extensions).buffer(350).simplify(12)
    data["railLand"] = [[round(v, 1) for p in poly.exterior.coords[:-1] for v in p]
                        for poly in land.geoms]
