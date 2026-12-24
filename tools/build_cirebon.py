"""Extend the map east of Bandung and Subang to Cirebon.

    python3 tools/build_cirebon.py
    python3 -u tools/build_clusters.py cirebon

Needs raw/adm2.json and data/metro.bin.gz. All that the app must know about this
land is in data/metro-cirebon.bin.gz, which is only read after the first picture:
the outline, the list of tiles with their bridges and one-way streets, and a grid
of its own. The tiles are called cb*. Running this again gives the same files.
"""
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import shapely as sh
import build_metro as metro
import build_grades as grades
import build_traffic as traffic
from build_places import tile_places
from region_tiles import meters, scenery
from walkways import walkways
from build_bandung import load, read, save  # noqa: F401  (read is used by the checks)

NAMES = {'Sumedang':'Kab. Sumedang','Majalengka':'Kab. Majalengka','Cirebon':'Kab. Cirebon',
         'Kota Cirebon':'Kota Cirebon','Indramayu':'Kab. Indramayu','Kuningan':'Kab. Kuningan'}
CELL = 64


def region():
    import gzip, struct
    raw = gzip.decompress(Path('data/metro.bin.gz').read_bytes())
    near = json.loads(raw[4:4+struct.unpack_from('<I',raw)[0]])['land']
    old = sh.union_all([sh.Polygon(list(zip(r[::2],r[1::2]))).buffer(0) for r in near])
    rows = json.loads(Path('raw/adm2.json').read_bytes())['features']
    adm = {f['properties']['shapeName']:meters(sh.make_valid(sh.geometry.shape(f['geometry']))).buffer(0)
           for f in rows if f['properties']['shapeName'] in NAMES}
    assert adm.keys()==NAMES.keys()
    # Close the slivers between simplified borders, also those towards Subang and Bandung.
    both = sh.union_all([*adm.values(),old.intersection(sh.union_all([*adm.values()]).buffer(3000))])
    land = both.buffer(400).buffer(-400).difference(old)
    return adm, max(sh.get_parts(land),key=lambda p:p.area)


def tile(job):
    t, clip = job
    path = metro.CACHE/('%s-%s-%s.pbf'%t)
    item, data = scenery(t,clip,path.read_bytes())
    places = []
    for name,x,z,kind,rank in tile_places([path]):
        if len(name)<3 or not clip.covers(sh.Point(x,-z)):
            continue
        if any(p[0]==name and (p[1]-x)**2+(p[2]-z)**2<250**2 for p in places):
            continue
        places.append([name,x,z,kind,rank])
    if places:
        item['walks'] = walkways(places,{'tiles':[item]},data,0,include_core=False)
        item['places'] = places
    return metro.pack(f'cb{t.x}-{t.y}',item,data)


def main():
    adm, land = region()
    print('luas km2',round(land.area/1e6),'batas',[round(v) for v in land.bounds],flush=True)
    jobs = list(metro.tile_list(land))
    metro.download(jobs)
    for f in metro.OUT.glob('metro-cb*.bin.gz'):
        f.unlink()
    with ProcessPoolExecutor(4) as pool:
        made = list(pool.map(tile,jobs,chunksize=3))
    tags = {}
    for t,clip in jobs:
        name = f'cb{t.x}-{t.y}'
        lookup = {(c,tuple(p)):a for c,p,a in grades.attributes(t,clip)}
        tags[name] = {i:a for i,(c,p) in enumerate(grades.roads(name)) if (a:=lookup.pop((c,tuple(p)),None))}
    slopes = grades.build(tags)
    for (t,_),entry in zip(jobs,made):
        if entry['id'] in slopes:
            entry['grades'] = slopes[entry['id']]
        rows = [(i,r) for i,r in enumerate(grades.roads(entry['id'])) if r[0]<5]
        if rows:
            row = ['.']*(rows[-1][0]+1)
            for (i,_),tag in zip(rows,traffic.match([r for _,r in rows],list(traffic.source(t)))):
                row[i] = tag
            if text:=''.join(row).rstrip('.'):
                entry['flow'] = text
    x0, y0, x1, y1 = land.bounds
    grid = [int((x1-x0)/CELL)+24,int((y1-y0)/CELL)+24,int(x0)-12*CELL,int(y0)-12*CELL,CELL]
    grid[0] += -grid[0]%8
    grid[1] += -grid[1]%8
    index = dict(land=metro.rings(land.simplify(6)),tiles=made,
                 areas={label:metro.rings(adm[name].intersection(land.buffer(30)).simplify(40)) for name,label in NAMES.items()})
    metro.overview(index,grid,'metro-cirebon')
    print('petak',len(made),'bangunan',sum(t['count'] for t in made),'kisi',grid)


if __name__=='__main__':
    main()
