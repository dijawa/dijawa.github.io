"""Rebuild detailed district footprints from the local OpenFreeMap tile cache."""
import json
import math
from functools import lru_cache
from pathlib import Path

import mercantile
from build_venues import buildings

# Approximate centres of the oriented bounding rectangles in scene metres.
CENTRES = {
    "unilever": (-20505, 13208),
    "bsdJunction": (-18799, 11468),
    "ekaMain": (-18307, 12994),
    "ekaTower": (-18365, 12951),
    "ekaLobby": (-18299, 12966),
    "bosgil": (-21425, 11679),
    "bandarMarket": (-20435, 6866),
    "bandarHall": (-20411, 6867),
    "breezeMarket": (-20109, 13386),
    "breezeFood": (-19915, 13306),
    "breezeEast": (-19939, 13256),
    "breezeWest": (-20110, 13323),
    "breezeCourt": (-19986, 13349),
    "breezeNorth": (-19991, 13242),
    "breezeShops": (-20066, 13342),
    "breezeJetty": (-20117, 13249),
    "breezeLounge": (-20127, 13228),
    "breezeCafe": (-20018, 13311),
    "breezeGarden": (-20046, 13304),
    "breezeBar": (-20098, 13283),
    "breezeBrew": (-20076, 13296),
    "breezeLake": (-20142, 13198),
    "breezeVilla": (-20082, 13187),
    "breezeSouth": (-20043, 13442),
    "breezeCinema": (-19934, 13421),
    "santikaIce": (-21998, 12995),
    "amaris": (-34131, 7017),
    "wiyata": (-583, 21925),
    "wiyata2": (-592, 21848),
    "resort2": (335, 46736),
    "resort3": (385, 46762),
    "resort4": (395, 46704),
    "gop": (-20505, 13336),
    "sml": (-20337, 13290),
    "monash": (-20247, 13385),
    "unpam": (-15867, 18218),
    "living": (-12772, 10750),
    "santika": (-12603, 10602),
    "ursula": (-16786, 13344),
    "sky1": (-21025, 13585),
    "sky2": (-20911, 13539),
    "sky3": (-20968, 13513),
    "uph": (-24730, 5183),
    "uph2": (-24758, 5216),
    "uph3": (-24856, 5301),
    "sph": (-25326, 6562),
    "sph2": (-25250, 6576),
    "siloam": (-26276, 4872),
    "medicine": (-26381, 4882),
    "citra": (-34712, 5350),
    "pakuwon": (17058, 8269),
    "tpa": (17079, 8310),
    "tpb": (17020, 8271),
    "revo": (17117, 8086),
    "metropolitan": (17243, 7449),
    "horison": (17135, 7483),
    "crystal": (-598, 20340),
    "rsui": (-618, 21131),
    "rsTower": (-631, 21110),
    "detos": (-358, 21146),
    "margonda": (-422, 21128),
    "savero": (-521, 22200),
    "ipb": (-12128, 41909),
    "ipbLibrary": (-12010, 41730),
    "ipbGym": (-12235, 41498),
    "ipbBaranang": (-3187, 46333),
    "resort": (333, 46670),
    "jungleGate": (6540, 43394),
    "iceBsd": (-21965, 13202),
}

# Faculty clusters use non-overlapping outlines selected in order of area.
CAMPUSES = [
    ('engineering', -1323, 19883, 173),
    ('feb', -1046, 19724, 156),
    ('fib', -629, 19897, 125),
    ('fisip', -551, 19968, 116),
    ('law', -342, 20296, 98),
    ('fkm', -669, 21033, 85),
    ('fmipa', -1039, 20855, 144),
    ('nurse', -906, 20994, 122),
    ('psychology', -437, 20089, 104),
    ('vokasi', -1493, 20442, 120),
    ('sport', -1481, 20534, 115),
    ('medical', -499, 20871, 120),
    ('dramaga', -12018, 41755, 410),
]


@lru_cache(None)
def tile_buildings(x, y):
    path = Path(f'raw/metro/{x}-{y}-14.pbf')
    if not path.exists():
        path = Path(f'raw/dki/{x}-{y}-14.pbf')
    return list(buildings(mercantile.Tile(x, y, 14), path.read_bytes()))


def scan(x, z, radius):
    found = {}
    lon, lat = 106.83514671, -6.18118404
    for t in mercantile.tiles(lon + (x-radius)/110672.83, lat - (z+radius)/110540,
                              lon + (x+radius)/110672.83, lat - (z-radius)/110540, 14):
        for polygon, height in tile_buildings(t.x, t.y):
            centre = polygon.centroid
            if math.hypot(centre.x-x, -centre.y-z) > radius:
                continue
            rect = polygon.minimum_rotated_rectangle
            a, north = rect.centroid.coords[0]
            p, q, r = list(rect.exterior.coords)[:3]
            w, d = math.dist(p, q), math.dist(q, r)
            yaw = math.atan2(q[1]-p[1], q[0]-p[0])
            if d > w:
                w, d = d, w
                yaw += math.pi/2
            yaw = (yaw + math.pi/2) % math.pi - math.pi/2
            found[round(a, 1), round(-north, 1)] = polygon, height, a, -north, w, d, yaw
    return sorted(found.values(), key=lambda row: -row[0].area)


def encode(row):
    polygon, height, x, z, w, d, yaw = row
    poly = polygon.simplify(.85)
    c, s = math.cos(yaw), math.sin(yaw)
    rings = []
    for path in [poly.exterior, *poly.interiors]:
        ring = []
        for east, north in list(path.coords)[:-1]:
            u, v = east-x, north+z
            ring.extend([round(u*c + v*s, 1), round(u*s - v*c, 1)])
        rings.append(ring)
    return [round(x, 1), round(z, 1), round(yaw, 4), round(w, 1), round(d, 1), height, rings]


def collect():
    plans, taken = {}, []
    for key, (x, z) in CENTRES.items():
        row = min(scan(x, z, 170), key=lambda r: math.hypot(r[2]-x, r[3]-z))
        if math.hypot(row[2]-x, row[3]-z) > 4:
            raise ValueError(f'Check changed footprint for {key}')
        plans[key] = encode(row)
        taken.append(row[0])

    towers = [r for r in scan(36618, 17372, 193) if r[1] >= 80 and 59 < r[4] < 65 and r[2] < 36700]
    if len(towers) != 10:
        raise ValueError('Check changed Meikarta tower layout')
    for i, row in enumerate(sorted(towers, key=lambda r: r[3])):
        plans[f'meik{i}'] = encode(row)

    for key, x, z, radius in CAMPUSES:
        count = 0
        for row in scan(x, z, radius):
            p, _, a, b, w, d, _ = row
            if p.area < 410 or d < 8 or w > 190:
                continue
            if any(p.intersection(q).area > .13*p.area for q in taken):
                continue
            # The mosque and Balairung have separately modelled tiered roofs.
            if math.hypot(a+445, b-20410) < 55 or math.hypot(a+397, b-20575) < 60:
                continue
            plans[f'{key}{count}'] = encode(row)
            taken.append(p)
            count += 1
        if not count:
            raise ValueError(f'No buildings found for {key}')
    return plans


if __name__ == '__main__':
    data = collect()
    with open('src/models/district-plans.js', 'w', encoding='utf8', newline='\n') as output:
        output.write('// OpenStreetMap via OpenFreeMap. Scene centre, yaw, width, depth, mapped height, local rings (metres).\n')
        output.write('export const footprints={\n')
        for key, row in data.items():
            output.write('  ' + key + ':' + json.dumps(row, separators=(',', ':')) + ',\n')
        output.write('};\n')
    print(f'{len(data)} footprints')
