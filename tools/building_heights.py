"""Correct building heights that are plainly wrong in the Overture data.

    python3 tools/building_heights.py [<region> ...]

tools/building_heights.json holds one row per building: region, name, lon, lat,
height in metres, source, and `estimate` when the height comes from a number of
floors. Two kinds of rows:

    with `box`      width, depth and degrees from east of the tower's outline. A map
                    building with the same outline gets the height. Otherwise the
                    tower is added, so that a mall around it keeps its own height.
    without `box`   the smallest map building over the point gets the height.

build_wilayah.py applies the same rows while it makes the tiles of a region. Run
as a script, this repairs the tiles that exist, when the Overture cache is gone.
Running it again changes nothing, and tiles without a correction keep their bytes.
"""
import gzip, json, os, struct, sys
from pathlib import Path
import numpy as np
import shapely as sh

LIST = Path(__file__).with_name('building_heights.json')
SAME = .5                                   # overlap over union of one building
REACH = 260                                 # m, half the diagonal of the largest box
SCALE = np.array([2,2,4,4,1000,10])


def rows(region):
    return [r for r in json.loads(LIST.read_text('utf-8')) if r['region']==region]


def metres(lon, lat):
    return (lon-106.83514670871315)*110672.82753326274, (lat+6.181184035345233)*110540


def tile_at(x, n):
    lon, lat = x/110672.82753326274+106.83514670871315, n/110540-6.181184035345233
    return (int((lon+180)/360*16384), int((1-np.arcsinh(np.tan(np.radians(lat)))/np.pi)*8192))


def outlines(blocks):
    x, n, w, d, a = np.asarray(blocks,float)[:,:5].T
    c = (w[:,None]*[-1,1,1,-1]+1j*d[:,None]*[-1,-1,1,1])/2*np.exp(1j*a)[:,None]+(x+1j*n)[:,None]
    return sh.polygons(np.stack([c.real,c.imag],axis=-1))


def changes(region, blocks, palette):
    """Heights to set as {tile: {index: height}} and towers to add as {tile: [row]}.

    `blocks` maps (x, y) of a z14 tile to rows of x, north, width, depth, angle
    with the colour in whole turns, and height, all in metres and radians.
    """
    heights, extra = {}, {}
    for r in rows(region):
        x, n = metres(r['lon'],r['lat'])
        near = []
        for t in {tile_at(x+i*REACH,n+j*REACH) for i in (-1,0,1) for j in (-1,0,1)}:
            if t in blocks and len(blocks[t]):
                at = np.flatnonzero(np.hypot(blocks[t][:,0]-x,blocks[t][:,1]-n)<REACH)
                near += [(t,int(i),p) for i,p in zip(at,outlines(blocks[t][at]) if len(at) else [])]
        if 'box' not in r:
            hits = sorted((p.area,t,i) for t,i,p in near if p.contains(sh.Point(x,n)))[:1]
            if not hits:
                raise ValueError(f"Tidak ada bangunan di titik {r['name']}")
            hits = [h[1:] for h in hits]
        else:
            w, d, deg = r['box']
            row = [x,n,w,d,np.radians(deg),r['height']]
            tower = outlines([row])[0]
            hits = [(t,i) for t,i,p in near if p.intersection(tower).area>SAME*p.union(tower).area]
            if not hits:
                colour = palette.colour(x,-n,w,d)
                if colour==5 and row[4]>0:
                    row[4] -= np.pi
                row[4] += colour*2*np.pi
                extra.setdefault(tile_at(x,n),[]).append(row)
        for t,i in hits:
            heights.setdefault(t,{})[i] = r['height']
    return heights, extra


def correct(region, blocks, palette):
    """For build_wilayah.py: the same blocks with the corrections in them."""
    heights, extra = changes(region,blocks,palette)
    for t,some in heights.items():
        for i,h in some.items():
            blocks[t][i,5] = h
    for t,more in extra.items():
        blocks[t] = np.vstack([blocks[t],more]) if t in blocks else np.array(more)
    return blocks


def patch(region):
    os.environ['METRO_OUT'] = f'assets/metro-{region}'
    import build_metro as metro
    from build_wilayah import Palette
    from walkways import walkways
    metro.OUT = Path(os.environ['METRO_OUT'])
    path = Path(f'data/metro-{region}.bin.gz')
    raw = gzip.decompress(path.read_bytes())
    index = json.loads(raw[4:4+struct.unpack_from('<I',raw)[0]])
    names = {tuple(map(int,t['id'].removeprefix(region).split('-'))):t for t in index['tiles']}
    items, data, blocks = {}, {}, {}
    for r in rows(region):
        x, n = metres(r['lon'],r['lat'])
        for t in {tile_at(x+i*REACH,n+j*REACH) for i in (-1,0,1) for j in (-1,0,1)}&names.keys()-items.keys():
            full = gzip.decompress((metro.OUT/f"metro-{names[t]['id']}.bin.gz").read_bytes())
            end = 4+struct.unpack_from('<I',full)[0]
            items[t], data[t] = json.loads(full[4:end]), np.frombuffer(full,'<i2',offset=end).reshape(-1,6).copy()
            blocks[t] = data[t]/SCALE+[items[t]['x'],items[t]['y'],0,0,0,0]
    heights, extra = changes(region,blocks,Palette())
    touched, added = [], 0
    for t in sorted(heights.keys()|extra.keys()):
        item, old = items[t], data[t].copy()
        for i,h in heights.get(t,{}).items():
            data[t][i,5] = round(h*10)
        if more := extra.get(t):
            data[t] = np.vstack([data[t],np.rint((np.array(more)-[item['x'],item['y'],0,0,0,0])*SCALE).astype('<i2')])
            added += len(more)
        if np.array_equal(old,data[t]):
            continue
        body = data[t].astype('<i2').tobytes()
        item['count'] = len(data[t])
        # The labels stand on the roofs, and the footpaths go around the walls.
        if places := [p[:5] for p in item.get('places',[])]:
            item['walks'] = walkways(places,{'tiles':[item]},body,0,include_core=False)
            item['places'] = places
        names[t]['count'] = metro.pack(names[t]['id'],item,body)['count']
        touched.append(names[t]['id'])
    if added:
        metro.overview(index,index.pop('grid'),f'metro-{region}')
    return touched, added


if __name__=='__main__':
    known = list(dict.fromkeys(r['region'] for r in json.loads(LIST.read_text('utf-8'))))
    for name in sys.argv[1:] or known:
        touched, added = patch(name)
        print(name,'petak berubah',len(touched),'menara baru',added,*touched)
