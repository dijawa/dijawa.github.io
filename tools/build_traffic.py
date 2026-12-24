"""Match one-way restrictions from the cached z14 tiles to rendered road IDs."""
import gzip
import json
import math
import subprocess
from collections import Counter, defaultdict
from pathlib import Path

import mercantile
import shapely as sh
from build_grades import attributes, roads
from region_tiles import meters
from squeeze import pack


def tile_at(x, n):
    return mercantile.tile(106.83514670871315+x/110672.82753326274,
                           -6.181184035345233+n/110540, 14)


def source(tile, minor=False, keep_links=False):
    bounds = meters(sh.box(*mercantile.bounds(tile)))
    for cls, pts, (_, one, ramp, closed) in attributes(tile, bounds, minor, keep_links=keep_links):
        if cls <= (5 if minor else 4):
            yield sh.LineString(zip(pts[::2], pts[1::2])), cls, one, ramp, closed


def match(rows, sources):
    # Central Jakarta uses a different network (Overture), sometimes digitised
    # in reverse. Compare tangents at several points, never just the endpoints.
    lines = [sh.LineString(zip(p[::2], p[1::2])) for _, p in rows]
    tree = sh.STRtree([s[0] for s in sources])
    votes = [Counter() for _ in rows]
    for fraction in (.23, .5, .77):
        samples = sh.line_interpolate_point(lines, fraction, normalized=True)
        for i, j in zip(*tree.query_nearest(samples, max_distance=3, all_matches=False)):
            line, cls, one, ramp, closed = sources[j]
            if abs(cls-rows[i][0]) > 1:
                continue
            p = lines[i]
            a = p.interpolate(max(0, fraction*p.length-3))
            b = p.interpolate(fraction*p.length+3)
            delta = line.project(b)-line.project(a)
            if abs(delta) < .78*a.distance(b) or not delta:
                continue
            code = 'x' if closed else 'r' if ramp else '.'
            if one and not closed:
                code = ('><' if ramp else '+-')[delta*one < 0]
            votes[i][code] += 1
    return ''.join(next((k for k,v in vote.items() if v>=2), '.') for vote in votes)


def signal_directions():
    # The close-up simulation uses short arms pointing OUT of each junction.
    signals = json.loads(gzip.decompress(Path('data/infrastructure.bin.gz').read_bytes()))['signals']
    tiles = defaultdict(list)
    result = {}
    for i, (_, _, arms) in enumerate(signals):
        if len(arms) < 3:
            continue
        result[i] = ['.']*len(arms)
        for j, (x, n, a, width) in enumerate(arms):
            u, v = 4*math.cos(a), 4*math.sin(a)
            cls = [22, 20, 16, 12, 9].index(width)
            tiles[tile_at(x,n)].append((i, j, (cls, [x-u,n-v,x+u,n+v])))
    for tile, arms in tiles.items():
        codes = match([row for _,_,row in arms], list(source(tile)))
        for (i,j,_), code in zip(arms, codes):
            result[i][j] = code
    return {i: ''.join(codes) for i, codes in result.items() if any(c in '+-<>x' for c in codes)}


def build():
    core = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
        import {readFileSync} from 'node:fs';
        import {gunzipSync} from 'node:zlib';
        import {decodeJakpus} from './src/jakpus.js';
        const {roads}=decodeJakpus(gunzipSync(readFileSync('data/jakpus.bin.gz')));
        console.log(JSON.stringify(roads.map(r=>[r.cls,[...r.pts]])));
    """]))
    tiles = {tile_at(x,n) for _,p in core for x,n in zip(p[::2],p[1::2])}
    result = {'core': match(core, [row for t in sorted(tiles) for row in source(t, True)])}
    print('core', Counter(result['core']), flush=True)
    raw = gzip.decompress(Path('data/metro.bin.gz').read_bytes())
    index = json.loads(raw[4:4+int.from_bytes(raw[:4], 'little')])
    for tile in index['tiles']:
        name = tile['id']
        rows = [(i,r) for i,r in enumerate(roads(name)) if r[0]<5]
        if not rows:
            continue
        x,n,u,v = tile['bounds']
        t = tile_at((x+u)/2, (n+v)/2)
        tags = match([r for _,r in rows], list(source(t)))
        codes = ['.']*(rows[-1][0]+1)
        for (i,_),tag in zip(rows,tags):
            codes[i] = tag
        text = ''.join(codes).rstrip('.')
        if text:
            result[name] = text
    print('total', Counter(''.join(result.values())))
    result['signals'] = signal_directions()
    payload = json.dumps(result,separators=(',',':')).encode()
    Path('data/traffic.bin.gz').write_bytes(pack(payload))


if __name__ == '__main__':
    build()
