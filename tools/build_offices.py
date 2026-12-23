"""Look up mapped building outlines for the state company offices.

python tools/build_offices.py near X Z [radius]      list the buildings around a point (scene metres)
python tools/build_offices.py add FILE ID X Z [W]    write the closest outline into src/models/bumn/FILE.js
python tools/build_offices.py box FILE ID X Z YAW W D H   a rectangle for a building missing from the map
Tiles are fetched from OpenFreeMap into raw/metro when they are missing.
"""
import json
import math
import re
import sys
from pathlib import Path

import mercantile
import requests

import build_districts as districts


def fetch(x, z, radius):
    lon, lat = 106.83514671, -6.18118404
    for t in mercantile.tiles(lon + (x-radius)/110672.83, lat - (z+radius)/110540,
                              lon + (x+radius)/110672.83, lat - (z-radius)/110540, 14):
        path = Path(f'raw/metro/{t.x}-{t.y}-14.pbf')
        if path.exists() or Path(f'raw/dki/{t.x}-{t.y}-14.pbf').exists():
            continue
        url = requests.get('https://tiles.openfreemap.org/planet', timeout=30).json()['tiles'][0]
        reply = requests.get(url.format(z=14, x=t.x, y=t.y), timeout=60)
        reply.raise_for_status()
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(reply.content)


def save(name, key, row):
    path = Path(f'src/models/bumn/{name}.js')
    text = path.read_text(encoding='utf8')
    head, body = text.split('export const plans={\n', 1)
    body, tail = body.split('};\n', 1)
    rows = dict(re.findall(r'^  (\w+):(.*),$', body, re.M))
    rows[key] = json.dumps(row, separators=(',', ':'))
    path.write_text(head + 'export const plans={\n' + ''.join(f'  {k}:{v},\n' for k, v in rows.items()) + '};\n' + tail, encoding='utf8')
    print(key, rows[key])


if __name__ == '__main__':
    command, *args = sys.argv[1:]
    if command == 'near':
        x, z, radius = float(args[0]), float(args[1]), float(args[2]) if len(args) > 2 else 90
        fetch(x, z, radius)
        for polygon, height, a, b, w, d, yaw in sorted(districts.scan(x, z, radius), key=lambda r: math.hypot(r[2]-x, r[3]-z)):
            print(f'{a:.1f} {b:.1f}  {math.hypot(a-x, b-z):.0f} m away  {w:.0f} x {d:.0f}  tinggi {height}  luas {polygon.area:.0f}  yaw {yaw:.3f}')
    elif command == 'add':
        name, key, x, z = args[0], args[1], float(args[2]), float(args[3])
        fetch(x, z, 170)
        size = float(args[4]) if len(args) > 4 else 0
        row = min(districts.scan(x, z, 170), key=lambda r: math.hypot(r[2]-x, r[3]-z)+(abs(r[4]-size)/4 if size else 0))
        save(name, key, districts.encode(row))
    elif command == 'box':
        name, key = args[:2]
        x, z, yaw, w, d, h = map(float, args[2:])
        a, b = w/2, d/2
        save(name, key, [x, z, yaw, w, d, h, [[-a, b, -a, -b, a, -b, a, b]]])
