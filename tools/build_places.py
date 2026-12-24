"""Build names and pedestrian routes from the DKI cache and OpenStreetMap (ODbL)."""
import gzip
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import requests
from mapbox_vector_tile.Mapbox import vector_tile_pb2
import shapely as sh
from shapely.geometry import Point, Polygon

from walkways import walkways
from squeeze import pack


def project(lon, lat):
    return round((lon - 106.83514670871315) * 110672.82753326274), round(-(lat + 6.181184035345233) * 110540)


def named_buildings(kind):
    # OpenFreeMap strips names from the building layer. Use the OSM footprint
    # centers instead of guessing from shops and bus stops with similar names.
    path = Path(f"raw/poi-{kind}.json")
    if not path.exists():
        query = f'[out:json][timeout:60];way["building"="{kind}"]["name"](-6.38,106.68,-6.08,106.98);out tags center;'
        response = requests.get("https://maps.mail.ru/osm/tools/overpass/api/interpreter",
                                params={"data": query}, timeout=90, headers={"User-Agent": "DioramaJakarta/2.0"})
        response.raise_for_status()
        result = response.json()
        if result.get("remark") or not result.get("elements"):
            raise ValueError(result.get("remark", "No buildings returned"))
        path.write_bytes(response.content)
    for item in json.loads(path.read_bytes())["elements"]:
        name = item["tags"]["name"]
        if re.fullmatch(r"(tower|blok|gedung|rumah|apartemen|kantor|office)( [a-z0-9]{1,3})?", name, re.I):
            continue
        yield name, *project(**item["center"]), kind, 2 if len(name) < 38 else 3


def classify(name, kind, sub):
    if kind == "railway" and sub in ("station", "subway"):
        if name != "Gambir":
            return ("MRT " if sub == "subway" else "Stasiun ") + name, "station", 1
    elif sub == "mall" and not re.search("entrance|exit|skybridge|pintu|parkir|bolt!|tribeca", name, re.I):
        return name, "mall", 1
    elif sub == "marketplace" and name != "Pasar Tanah Abang":
        return name, "market", 2
    elif kind == "office" or sub == "bank":
        if name.casefold() in ("pt perusahaan gas negara", "pgn"):
            return
        if re.search(r"\b(menara|tower|kantor pusat|kementerian|balai kota|mahkamah|istana|head office)\b", name, re.I):
            return name, "office", 2
        if sub in ("company", "insurance", "diplomatic", "telecommunication") or re.match(
                r"(kantor (kecamatan|kelurahan|wali|camat|lurah)|badan |dinas |gedung |direktorat |pengadilan )", name, re.I):
            return name, "office", 3
    elif sub == "hotel" and not re.search("oyo|reddoorz", name, re.I):
        return name, "hotel", 3
    elif sub == "hospital":
        return name, "health", 2
    elif kind == "college":
        return name, "campus", 2 if sub == "university" else 3
    elif kind == "park" and name not in ("Lapangan Banteng", "Taman Suropati", "Taman Monas"):
        return name, "park", 3
    elif kind in ("museum", "monument", "stadium", "attraction", "theme_park", "zoo", "theatre", "art_gallery", "library"):
        if name not in ("Monumen Nasional", "Stadion Utama Gelora Bung Karno", "Taman Mini Indonesia Indah", "Taman Margasatwa Ragunan"):
            return name, "culture", 2 if kind in ("museum", "stadium", "theme_park", "zoo") else 3
    elif kind == "ferry_terminal" or (sub == "bus_station" and name.lower().startswith("terminal")):
        return name, "transit", 2


def tile_places(files=None):
    if files is None:
        files = sorted(Path("raw/dki").glob("*-14.pbf"))
    if not files:
        raise FileNotFoundError("Run tools/build_dki.py first")
    for file in files:
        x, y, zoom = map(int, file.stem.split("-"))
        tile = vector_tile_pb2.tile()
        tile.ParseFromString(file.read_bytes())
        for layer in tile.layers:
            if layer.name != "poi":
                continue
            vals = [v.ListFields()[0][1] for v in layer.values]
            keys = list(layer.keys)
            for feature in layer.features:
                if feature.type != 1:
                    continue
                tags = feature.tags
                props = {keys[k]: vals[v] for k, v in zip(tags[::2], tags[1::2])
                         if keys[k] in ("name", "class", "subclass")}
                result = classify(props.get("name", "").strip(), props.get("class"), props.get("subclass"))
                if not result:
                    continue
                name, kind, rank = result
                u, v = [(a >> 1) ^ -(a & 1) for a in feature.geometry[1:3]]
                lon = (x + u / layer.extent) * 360 / 2**zoom - 180
                lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + v / layer.extent) / 2**zoom))))
                yield name, *project(lon, lat), kind, rank


def build():
    data = gzip.decompress(Path("data/dki.bin.gz").read_bytes())
    end = 4 + int.from_bytes(data[:4], "little")
    region = json.loads(data[4:end])
    city = sh.union_all([Polygon(zip(p[::2], p[1::2])).buffer(0) for p in region["land"] if len(p) >= 6])
    sh.prepare(city)
    candidates = [*named_buildings("office"), *named_buildings("apartments"), *tile_places()]
    seen = defaultdict(list)
    places = []
    for name, x, z, kind, rank in sorted(candidates, key=lambda r: r[4]):
        name = " ".join(name.split())
        if len(name) < 3 or not city.covers(Point(x, -z)):
            continue
        key = re.sub(r"\W", "", name.casefold())
        if any(math.hypot(x - a, z - b) < 250 for a, b in seen[key]):
            continue
        seen[key].append((x, z))
        places.append([name, x, z, kind, rank])
    print(Counter(p[3] for p in places), flush=True)
    # These landmarks have hand-placed labels in the viewer. Include their
    # surroundings in the simulation without exporting a second label.
    anchors = [
        ("Stasiun Gambir", 106.83066, -6.17656, "station"),
        ("Pasar Tanah Abang", 106.81343, -6.18596, "market"),
        ("Pasar Senen", 106.84183, -6.17432, "market"),
        ("Gelora Bung Karno", 106.8026, -6.2185, "culture"),
        ("Lapangan Banteng", 106.8352, -6.1701, "park"),
    ]
    centers = [[name, *project(lon, lat), kind, 0] for name, lon, lat, kind in anchors]
    routes = walkways(centers + places, region, data, end)
    payload = json.dumps([places, routes], ensure_ascii=False, separators=(",", ":")).encode()
    Path("data/places.bin.gz").write_bytes(pack(payload))


if __name__ == "__main__":
    build()
