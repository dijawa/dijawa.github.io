"""Read Overture buildings in bounded batches and group boxes by z14 tile."""
from collections import defaultdict
import json
from concurrent.futures import ThreadPoolExecutor
import io
from pathlib import Path

import numpy as np
import pyarrow.parquet as pq
import shapely as sh

import fetch_overture as source
from region_tiles import meters


def cache(name, land):
    folder = Path('raw') / name / source.REL
    folder.mkdir(parents=True, exist_ok=True)
    # A completed cache can be reused offline for the same bounds.
    manifest = folder / 'groups.json'
    if manifest.exists():
        saved = json.loads(manifest.read_text())
        paths = [folder/key for key in saved['files']]
        if saved['bounds']==list(land.bounds) and all(p.exists() for p in paths):
            return paths
    west, south, east, north = land.bounds
    lon = lambda x: x/110672.82753326274+106.83514670871315
    lat = lambda n: n/110540-6.181184035345233

    def download(item):
        key, size = item
        stream = source.HF(f'{source.B}/{key}', size)
        file = pq.ParquetFile(io.BufferedReader(stream, buffer_size=1<<20))
        meta = file.metadata
        cols = {meta.schema.column(i).path:i for i in range(meta.num_columns)}
        for i in range(meta.num_row_groups):
            group = meta.row_group(i)
            a,b,c,d = [group.column(cols['bbox.'+s]).statistics for s in ('xmin','ymin','xmax','ymax')]
            if a.min>lon(east) or b.min>lat(north) or c.max<lon(west) or d.max<lat(south):
                continue
            path = folder / (Path(key).stem+f'-{i}.parquet')
            if not path.exists():
                pending = path.with_suffix('.tmp')
                pq.write_table(file.read_row_group(i, columns=['geometry','height','num_floors']),pending)
                pending.replace(path)
            yield path

    keys = source.keys(f'{source.REL}/theme=buildings/type=building/')
    with ThreadPoolExecutor(10) as pool:
        files = sorted(p for group in pool.map(lambda item:list(download(item)),keys) for p in group)
    if not files:
        raise ValueError('Tidak ada kelompok data Overture')
    manifest.write_text(json.dumps(dict(bounds=land.bounds,files=[p.name for p in files])))
    return files


def boxes(path, land, towns, palette):
    data = pq.read_table(path,columns=['geometry','height','num_floors'])
    polys = meters(sh.from_wkb(data['geometry'].to_numpy()))
    area = sh.area(polys)
    centers = sh.centroid(polys)
    keep = sh.contains(land,centers) & (area>=np.where(sh.contains(towns,centers),14,80))
    if not keep.any():
        return
    rect = sh.oriented_envelope(polys[keep])
    corners = sh.get_coordinates(rect).reshape(-1,5,2)
    delta = np.diff(corners[:,:3],axis=1)
    sides = np.linalg.norm(delta,axis=2)
    size = area[keep]
    scale = np.sqrt(np.clip(size/sides.prod(axis=1),.48,1))
    dims = sides*scale[:,None]
    x,n = ((corners[:,0]+corners[:,2])/2).T
    angle = (np.arctan2(delta[:,0,1],delta[:,0,0])+np.pi/2)%np.pi-np.pi/2
    floors = data['num_floors'].to_numpy()[keep]
    height = data['height'].to_numpy()[keep]
    height = np.where(height>0,height,np.where(floors>0,3.5*floors,np.where(size<130,4.8,np.where(size<800,8.4,11.6))))
    tx = np.floor((106.83514670871315+x/110672.82753326274+180)/360*16384).astype(int)
    ty = np.floor((1-np.arcsinh(np.tan(np.radians(n/110540-6.181184035345233)))/np.pi)*8192).astype(int)
    for i in np.flatnonzero((dims.min(axis=1)>=2)&(dims.max(axis=1)<350)):
        w,d = dims[i]
        a = angle[i]
        color = palette.colour(x[i],-n[i],w,d)
        if color==5 and a>0:
            a -= np.pi
        yield (tx[i],ty[i]), (x[i],n[i],w,d,a+color*2*np.pi,min(400,max(3,height[i])))


def buildings(entry, adm, land, palette):
    towns = sh.union_all([v for k,v in adm.items() if k.startswith('Kota ')]+[sh.box(*b) for b in entry.get('towns',[])])
    sh.prepare(land)
    sh.prepare(towns)
    chunks = defaultdict(list)
    for path in cache(entry['id'],land):
        groups = defaultdict(list)
        for tile,row in boxes(path,land,towns,palette):
            groups[tile].append(row)
        for tile,rows in groups.items():
            chunks[tile].append(np.array(rows))
    if not chunks:
        raise ValueError('Tidak ada data bangunan Overture')
    return {tile:np.vstack(rows) for tile,rows in chunks.items()}
