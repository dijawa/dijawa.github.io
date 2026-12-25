"""Houses below 80 m2 in the countryside, which the map tiles leave out.

    python3 tools/build_kecil.py fetch     save the outlines in raw/<any>/release/
    python3 tools/build_kecil.py [region]  write assets/kecil/<region>-<x>-<y>.bin.gz

Overture has the outlines. Only those of 36 to 80 m2 in tiles with a look of
their own (see src/rumah.js) come along, where the tile shows no building yet.
The app loads them close by, so a file covers the map tiles with
their middle in a square of 10 km. Run it again after the tiles of a region
change.

File: {tiles: {id: count}} with a length in front, then for all houses together
the columns below, one byte each: the 64 m cell counted from the south-west corner
of the tile as two bytes, x and north in the cell in half metres, the turn in
64ths of a right angle, and both sides in quarter metres. Within a tile the
houses are ordered by cell, and the cells are given as steps from the last one.
"""
import io
import json
import math
import subprocess
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np
import shapely as sh

from build_kota import meta, tile_folders
from squeeze import pack

LEAST, MOST = 36, 80                        # m2
AREA, CELL = 10000, 64                      # metres, as in src/kecil.js
OUT, RAW = Path('assets/kecil'), Path('raw/gedung')
JAVA = (105.0, -8.9, 116.4, -5.0)


def fetch():
    import pyarrow.parquet as pq
    import fetch_overture as source
    folder = RAW/source.REL
    folder.mkdir(parents=True, exist_ok=True)
    known = {p.name for p in Path('raw').glob('*/release/*/*.parquet')}

    def one(item):
        key, size = item
        file = pq.ParquetFile(io.BufferedReader(source.HF(f'{source.B}/{key}', size), buffer_size=1 << 20))
        names, count = [file.metadata.schema.column(i).path for i in range(file.metadata.num_columns)], 0
        for i in range(file.metadata.num_row_groups):
            w, s, e, n = (file.metadata.row_group(i).column(names.index('bbox.'+k)).statistics for k in ('xmin', 'ymin', 'xmax', 'ymax'))
            if w.min > JAVA[2] or e.max < JAVA[0] or s.min > JAVA[3] or n.max < JAVA[1]:
                continue
            name = Path(key).stem+f'-{i}.parquet'
            if name not in known:
                pending = folder/(name+'.tmp')
                pq.write_table(file.read_row_group(i, columns=['geometry', 'height', 'num_floors']), pending)
                pending.replace(folder/name)
                count += 1
        return count
    with ThreadPoolExecutor(10) as pool:
        for count in pool.map(one, source.keys(f'{source.REL}/theme=buildings/type=building/')):
            if count:
                print(count, flush=True)


PLACES = {}


def looks():
    """The map tiles that show houses of their region: {id: region}."""
    code = """import {lookOf} from './src/rumah.js';import {kotaRegion} from './src/kota.js';
    let text='';for await(const part of process.stdin)text+=part;
    process.stdout.write(JSON.stringify(JSON.parse(text).filter(t=>lookOf(t)&&kotaRegion(t)).map(t=>[t.id,kotaRegion(t)])));"""
    rows = [dict(id=name, bounds=list(bounds)) for _, name, _, bounds, _ in tile_folders()]
    return dict(json.loads(subprocess.run(['node', '--input-type=module', '-e', code], input=json.dumps(rows), capture_output=True, check=True, text=True).stdout))


def outlines(path):
    """Boxes of the small outlines in one file as [tile, x, north, angle, w, d]."""
    import pyarrow.parquet as pq
    from region_tiles import meters
    shapes = meters(sh.from_wkb(pq.read_table(path, columns=['geometry'])['geometry'].to_numpy()))
    size = sh.area(shapes)
    keep = (size >= LEAST) & (size < MOST)
    shapes, size = shapes[keep], size[keep]
    at, tiles = PLACES['tree'].query(sh.centroid(shapes), 'within')
    if not len(at):
        return np.zeros((0, 6))
    corners = sh.get_coordinates(sh.oriented_envelope(shapes[at])).reshape(-1, 5, 2)
    delta = np.diff(corners[:, :3], axis=1)
    sides = np.linalg.norm(delta, axis=2)
    dims = sides*np.sqrt(np.clip(size[at]/sides.prod(axis=1), .48, 1))[:, None]
    middle = (corners[:, 0]+corners[:, 2])/2
    a, w, d = np.arctan2(delta[:, 0, 1], delta[:, 0, 0]) % np.pi, dims[:, 0], dims[:, 1]
    turn = a >= np.pi/2
    a, w, d = np.where(turn, a-np.pi/2, a), np.where(turn, d, w), np.where(turn, w, d)
    good = (np.minimum(w, d) >= 3.5) & (np.maximum(w, d) <= 22)
    return np.column_stack([tiles, middle, a, w, d])[good]


def rectangles(x, y, w, d, a):
    c, s = np.cos(a), np.sin(a)
    return sh.polygons(np.stack([np.stack([x+i*w*c-j*d*s, y+i*w*s+j*d*c], -1) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 1))


def free(job):
    """What stands on open ground in one tile, as columns of bytes."""
    path, bounds, rows = job
    info, raw, _ = meta(path)
    n = info['count']
    b = np.frombuffer(raw, '<i2', n*6, len(raw)-n*12).reshape(n, 6).astype(float) if n else np.zeros((0, 6))
    # Outlines that touch are neighbours, so a hand's breadth may overlap.
    own = rectangles(rows[:, 0], rows[:, 1], rows[:, 3]/2-.25, rows[:, 4]/2-.25, rows[:, 2])
    out = np.zeros(len(rows), bool)
    tree = sh.STRtree(own)
    if n:
        big = rectangles(info['x']+b[:, 0]/2, info['y']+b[:, 1]/2, b[:, 2]/8, b[:, 3]/8, b[:, 4]/1000)
        out[tree.query(big, 'intersects')[1]] = True
    from build_infrastructure import WIDTH
    for cls, p in info['roads']:
        if len(p) >= 4:
            out[tree.query(sh.LineString(list(zip(p[::2], p[1::2]))), 'dwithin', (WIDTH[cls] if cls < 7 else 9)/2+.3)] = True
    for p in info['water']:
        if len(p) >= 6:
            out[tree.query(sh.Polygon(list(zip(p[::2], p[1::2]))).buffer(0), 'intersects')] = True
    for i, j in sorted(zip(*tree.query(own, 'intersects').tolist())):
        if i < j and not out[i]:
            out[j] = True
    rows = rows[~out]
    x, y = np.rint((rows[:, 0]-bounds[0])*2).astype(int), np.rint((rows[:, 1]-bounds[1])*2).astype(int)
    good = (x >= 0) & (y >= 0)
    x, y, rows = x[good], y[good], rows[good]
    side = CELL*2
    cell = y//side*64+x//side
    turn = np.minimum(63, np.floor(rows[:, 2]/(np.pi/2)*64)).astype(int)
    table = np.column_stack([cell, x % side, y % side, turn, np.rint(rows[:, 3]*4).astype(int), np.rint(rows[:, 4]*4).astype(int)])
    # Neighbours in a street stand the same way, so the turn comes first.
    return table[np.lexsort((y % side, x % side, turn, cell))]


def bundle(job):
    name, parts = job
    parts.sort(key=lambda p: p[0])
    head = json.dumps(dict(tiles={k: len(t) for k, t in parts if len(t)}), separators=(',', ':')).encode()
    steps = np.concatenate([np.diff(t[:, 0], prepend=0) for _, t in parts])
    table = np.vstack([t for _, t in parts])
    body = b''.join(np.asarray(c, 'u1').tobytes() for c in (steps >> 8, steps & 255, *table[:, 1:].T))
    return name, len(table), pack(len(head).to_bytes(4, 'little')+head+body)


def main(only=None):
    look = looks()
    # A new region of the app reads its own tiles only.
    tiles = [(name, look[name], path, bounds) for _, name, path, bounds, _ in tile_folders() if look.get(name) and only in (None, look[name])]
    PLACES['tree'] = sh.STRtree([sh.box(*t[3]) for t in tiles])
    files = {p.name: p for p in sorted(Path('raw').glob('*/release/*/*.parquet'))}
    with ProcessPoolExecutor(4) as pool:
        rows = np.vstack(list(pool.map(outlines, [files[k] for k in sorted(files)], chunksize=4)))
        rows = np.unique(np.round(rows, 2), axis=0)
        print(len(tiles), 'petak', len(rows), 'rumah', flush=True)
        ends = np.searchsorted(rows[:, 0], np.arange(len(tiles)+1))
        jobs = ((t[2], t[3], rows[ends[i]:ends[i+1], 1:]) for i, t in enumerate(tiles))
        groups = defaultdict(list)
        for (name, region, _, (x0, y0, x1, y1)), table in zip(tiles, pool.map(free, jobs, chunksize=16)):
            groups[f'{region}-{math.floor((x0+x1)/2/AREA)}_{math.floor((y0+y1)/2/AREA)}'].append((name, table))
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob(f'{only or ""}*.bin.gz'):
        old.unlink()
    total = Counter()
    with ProcessPoolExecutor(4) as pool:
        for name, count, packed in pool.map(bundle, sorted(groups.items()), chunksize=4):
            (OUT/(name+'.bin.gz')).write_bytes(packed)
            total[name.split('-')[0]] += len(packed)
            total['rumah'] += count
            total['berkas'] += 1
    print(dict(total))


if __name__ == '__main__':
    fetch() if sys.argv[1:] == ['fetch'] else main(*sys.argv[1:])
