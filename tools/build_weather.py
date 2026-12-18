"""Build the local Jabodetabek ADM4 lookup for BMKG (requests, Shapely >= 2.1)."""
import gzip
import json
from pathlib import Path

import requests
import shapely

ROOT = Path(__file__).resolve().parents[1]
URL = 'https://geoservices.big.go.id/rbi/rest/services/BATASWILAYAH/BATAS_DESAKEL_AR/MapServer/0/query'
REGIONS = '31.01 31.71 31.72 31.73 31.74 31.75 32.01 32.16 32.71 32.75 32.76 36.03 36.71 36.74'


def villages():
    for region in REGIONS.split():
        file = ROOT / 'raw' / f'villages-{region}.json'
        if not file.exists():
            file.parent.mkdir(exist_ok=True)
            response = requests.get(URL, params=dict(where=f"KDPKAB='{region}'",
                                    outFields='KDEPUM,WADMKD', outSR=4326,
                                    geometryPrecision=5, f='geojson'), timeout=90)
            response.raise_for_status()
            assert response.json()['features']
            file.write_bytes(response.content)
        features = json.loads(file.read_bytes())['features']
        assert 0 < len(features) < 1000
        for feature in features:
            props = feature['properties']
            if props['KDEPUM']:  # Skip "Area Tidak Terdefinisi".
                yield props['KDEPUM'], props['WADMKD'], shapely.geometry.shape(feature['geometry'])


def build():
    codes, names, geometries = zip(*sorted(villages()))
    assert len(set(codes)) == len(codes)
    # Simplify shared edges together. Store integer coordinates relative to 106 E, 6 S.
    # Quantization can collapse short edges or create self-intersections.
    clean = shapely.remove_repeated_points(shapely.buffer(shapely.force_2d(geometries), 0))
    polygons = shapely.coverage_simplify(clean, 0.00013)
    result = []
    for code, name, geometry in zip(codes, names, polygons):
        assert not geometry.is_empty
        for part in shapely.get_parts(geometry):
            rings = []
            for ring in shapely.get_rings(part):
                rings.append([v for x, y in ring.coords[:-1]
                              for v in (round((x-106)*100000), round((y+6)*100000))])
            result.append([code, name, rings])
    content = json.dumps(result, separators=(',', ':')).encode()
    output = ROOT / 'data' / 'weather.bin.gz'
    output.write_bytes(gzip.compress(content, mtime=0))
    print(len(codes), 'villages,', len(result), 'polygons,', output.stat().st_size, 'bytes')


if __name__ == '__main__':
    build()
