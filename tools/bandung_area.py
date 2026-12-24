"""Outline of the regencies and cities between Jakarta and Bandung.

raw/bandung/whoosh.json holds the ways of the high-speed line from Overpass:
way[railway=rail][highspeed=yes](-7.1,106.8,-6.2,107.8);out tags geom;
"""
import gzip, json, struct
from pathlib import Path
import shapely as sh
from region_tiles import meters

RAW = Path('raw/bandung')
NAMES = {'Kota Bandung':'Kota Bandung','Kota Cimahi':'Kota Cimahi','Bandung':'Kab. Bandung',
         'Bandung Barat':'Kab. Bandung Barat','Karawang':'Kab. Karawang','Purwakarta':'Kab. Purwakarta',
         'Cianjur':'Kab. Cianjur','Subang':'Kab. Subang'}


def tracks():
    """Every way of the line in scene metres (east, north) with its tags."""
    rows = json.loads((RAW/'whoosh.json').read_text())['elements']
    return [(r['tags'], meters(sh.LineString([(p['lon'],p['lat']) for p in r['geometry']]))) for r in rows]


def areas():
    rows = json.loads(Path('raw/adm2.json').read_bytes())['features']
    return {f['properties']['shapeName']:meters(sh.make_valid(sh.geometry.shape(f['geometry']))).buffer(0)
            for f in rows if f['properties']['shapeName'] in NAMES}


def region():
    index = gzip.decompress(Path('data/metro.bin.gz').read_bytes())
    index = json.loads(index[4:4+struct.unpack_from('<I',index)[0]])
    old = sh.union_all([sh.Polygon(list(zip(r[::2],r[1::2]))).buffer(0) for r in index.get('home',index['land'])])
    line = sh.union_all([g for _,g in tracks()])
    # Close the slivers between simplified borders. The volcano stands on the northern one.
    land = sh.union_all([*areas().values(), line.buffer(1700), meters(sh.box(107.575,-6.78,107.645,-6.738)).buffer(900)])
    land = land.buffer(400).buffer(-400).difference(old)
    return index, max(sh.get_parts(land),key=lambda p:p.area), old


if __name__ == '__main__':
    _, land, old = region()
    print('luas km2',land.area/1e6,'batas',[round(v) for v in land.bounds],'sentuh',land.distance(old))
