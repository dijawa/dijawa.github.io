"""Run after build_relief.py. Fit shared cut/fill levels to the actual train paths
and both carriageways. OSM inputs under raw/ are Overpass JSON:
p12tol.json: way[highway=motorway](-8.2,107,-6.4,113);out geom;
p12struct.json: way(id:...);out geom; using IDs from structures below.
The grades are design targets for the simulation, not surveyed elevations.
"""
import os
os.environ['OPENBLAS_NUM_THREADS'] = '1'
import gzip
import json
from pathlib import Path
import subprocess
import numpy as np
import shapely
from scipy.sparse import csr_matrix
from scipy.spatial import cKDTree
from squeeze import pack
from build_relief import read
from build_relief import CELL, SIDE, COLS, ROWS, OX, OY, X0, Y0, KX, KY, encode, sample

folder = Path('assets/relief')
shape = ROWS*SIDE, COLS*SIDE


def tiles(grid):
    for file in sorted(folder.glob('*.bin.gz')):
        x, y = map(int, file.name.split('.')[0].split('_'))
        i, j = x*SIDE-OX, y*SIDE-OY
        yield file, grid[j:j+SIDE, i:i+SIDE]


def terrain():
    grid = np.zeros(shape)
    for file, part in tiles(grid):
        a, b = np.frombuffer(gzip.decompress(file.read_bytes()), 'u1').reshape(2,SIDE,SIDE).astype(int)
        z = a+256*b
        part[:] = np.where(z%2, -(z+1)//2, z//2).cumsum(0).cumsum(1)
    return grid


def ways(source):
    for w in json.loads(Path('raw/'+source+'.json').read_bytes())['elements']:
        if w['type']=='way' and 'geometry' in w:
            yield w, shapely.LineString([((p['lon']-X0)*KX,(p['lat']-Y0)*KY) for p in w['geometry']])


def corridors():
    known = json.loads(subprocess.check_output(['node','tools/relief_sites.mjs']))
    for r in known['rails']:
        if r['mode'] in ('kai','whoosh'):
            yield r['mode'], shapely.LineString(np.reshape(r['points'],(-1,2)))
    for names in [('Purwakarta',),('Sumedang',),('Semarang','Solo'),('Pandaan','Malang')]:
        lines = [line for w,line in ways('p12tol') if all(k in w['tags'].get('name','') for k in names)]
        merged = shapely.line_merge(shapely.MultiLineString(lines))
        assert merged.length>50000, names
        for line in shapely.get_parts(merged):
            yield names[0], line


def triangle(points):
    x, y = points.T/CELL-[ [OX], [OY] ]
    i,j = x.astype(int),y.astype(int)
    a,b = x-i,y-j
    k = j*shape[1]+i
    return (np.column_stack((k,k+np.where(a>b,1,shape[1]),k+shape[1]+1)),
            np.column_stack((1-np.maximum(a,b),abs(a-b),np.minimum(a,b))))


def constraints(routes):
    rows = []
    for mode,line in routes:
        if line.length<300:
            continue
        d = np.r_[np.arange(0,line.length-300,20),line.length-300]
        xy = shapely.get_coordinates(line)
        dist = np.r_[0,np.cumsum(np.hypot(*np.diff(xy,axis=0).T))]
        p,q = [np.column_stack([np.interp(d+s,dist,v) for v in xy.T]) for s in (0,300)]
        # Leave room for metre rounding and windows starting between samples.
        limit = {'kai':7.5,'whoosh':9}.get(mode,18)
        rows.append(np.column_stack((p,q,np.full(len(d),limit))))
        # Also guard against a short crest hidden inside a 300 m window.
        if mode in ('kai','whoosh'):
            points = np.column_stack([np.interp(np.arange(0,line.length,20),dist,v) for v in xy.T])
            rows.append(np.column_stack((points[:-1],points[1:],np.full(len(points)-1,1.2))))
    a = np.unique(np.vstack(rows),axis=0)
    i,u = triangle(a[:,:2])
    j,v = triangle(a[:,2:4])
    nodes,idx = np.unique(np.column_stack((i,j)),return_inverse=True)
    matrix = csr_matrix((np.column_stack((u,-v)).ravel(),idx.ravel(),np.arange(len(a)+1)*6),
                        shape=(len(a),len(nodes)))
    matrix.sum_duplicates()
    return matrix,nodes,a[:,4]


def fit(grid,routes):
    A,nodes,limit = constraints(routes)
    z = grid.flat[nodes]
    print(A.shape, 'before', (abs(A@z)>limit).sum(),flush=True)
    if np.all(abs(A@z)<=limit):
        return
    # Simultaneous projections. Divide by the local number of overlapping
    # windows so that a busy junction cannot overshoot on the next pass.
    target = np.where(limit<2,.92,limit-1.35)
    # Normalize short and long constraints, updating only active rows.
    norm = np.maximum(.01,abs(A).sum(axis=1).A1/2)
    for step in range(400):
        excess = abs(A@z)-target
        if step%10==0:
            print(step,excess.max(),(abs(A@np.rint(z))>limit).sum(),flush=True)
        if excess.max()<.12 and np.all(abs(A@np.rint(z))<=limit):
            break
        rows = excess>.002
        B = A[rows].multiply((1/norm[rows])[:,None]).tocsr()
        bound = target[rows]/norm[rows]
        scale = .95/np.maximum(1,abs(B).sum(axis=0).A1)
        for _ in range(20):
            slope = B@z
            z -= scale*(B.T@(slope-np.clip(slope,-bound,bound)))
            np.maximum(z,0,out=z)
    assert np.all(abs(A@np.rint(z))<=limit)
    grid.flat[nodes] = np.rint(z)


def store(file,data):
    tmp = file.with_suffix('.tmp')
    tmp.write_bytes(data)
    tmp.replace(file)


def build(grid=None):
    if grid is None:
        grid = terrain()
    routes = list(corridors())
    fit(grid,routes)
    details(grid,routes)
    for file,part in tiles(grid):
        raw = encode(part)
        if raw!=gzip.decompress(file.read_bytes()):
            store(file,pack(raw))


def join_patches(grid,tracks):
    # Two pre-existing patches also carry scheduled trains. Keep the river
    # and both decks of Cirahong, blend the approaches into the new bed.
    path = Path('data/relief.bin.gz')
    meta,raw = read(path)
    buf = bytearray(gzip.decompress(path.read_bytes()))
    at = len(buf)-len(raw)+meta['width']*meta['height']*2
    for name,x,n,count in meta['patches']:
        end = at+2*count*count
        if name in ('cirahong','sutami'):
            a,b = np.frombuffer(buf[at:end],'u1').reshape(2,count,count).astype(int)
            z = a+256*b
            h = np.where(z%2,-(z+1)//2,z//2).cumsum(0).cumsum(1).ravel()/4
            axis = np.arange(count)*32
            xy = np.column_stack([a.ravel() for a in np.meshgrid(x+axis,n+axis)])
            indices,weights = triangle(xy)
            base = (grid.flat[indices]*weights).sum(axis=1)
            edge = np.min(np.minimum(xy-[x,n],axis[-1]-xy+[x,n]),axis=1)
            bed = tracks.query(xy)[0]<48
            if name=='cirahong':
                bed &= np.hypot(*(xy-[164031,-128085]).T)>260
            h[(edge==0)|bed] = base[(edge==0)|bed]
            buf[at:end] = encode(np.rint(h*4).reshape(count,count))
        at = end
    assert at==len(buf)
    store(path,pack(buf))


# OSM way IDs from raw/p12struct.json (railway=rail, highway=motorway,
# bridge or tunnel, out geom). Use the working track for parallel bores.
structures = {
    256812004: ('Cikubang','bridge'), 558668709: ('Cisomang','bridge'),
    328408656: ('Sasaksaat','tunnel'), 1135652713: ('Ijo','tunnel'),
    552309207: ('Kebasen','tunnel'), 552309199: ('Kebasen utara','tunnel'),
    683275157: ('Mrawan','tunnel'), 636485847: ('Cisumdawu barat','road'),
    636485849: ('Cisumdawu timur','road'), 778339853: ('Whoosh','viaduct')
}


def details(grid,routes):
    from shapely.ops import substring
    # Keep the entire formation and its shoulders clear of the finer DEM.
    tracks = cKDTree(np.vstack([shapely.get_coordinates(line.segmentize(12)) for _,line in routes]))
    join_patches(grid,tracks)
    catalog = []
    for way,line in ways('p12struct'):
        if way['id'] not in structures:
            continue
        name,kind = structures[way['id']]
        mode = {'road':'Sumedang','viaduct':'whoosh'}.get(kind,'kai')
        ends = [shapely.Point(line.coords[i]) for i in (0,-1)]
        rail = min((r for m,r in routes if m==mode), key=lambda r:sum(r.distance(p) for p in ends))
        path = substring(rail,*(rail.project(p) for p in ends))
        assert abs(path.length-line.length)<50, name
        pts = shapely.get_coordinates(path.simplify(.25).segmentize(12))
        item = dict(name=name,kind=kind,way=way['id'],pts=pts.round(1).ravel().tolist())
        catalog.append(item)
        if name in ('Kebasen utara','Cisumdawu timur'):
            continue
        size = 6 if path.length>500 else 4
        x,n = np.rint(np.array(path.centroid.coords[0])/CELL-size/2).astype(int)*CELL
        axis = np.arange(size*8+1)*32
        xy = np.column_stack([a.ravel() for a in np.meshgrid(x+axis,n+axis)])
        indices,weights = triangle(xy)
        base = (grid.flat[indices]*weights).sum(axis=1)
        dem = sample(x+axis,n+axis).ravel()
        assert np.all(dem>0), name
        edge = np.min(np.minimum(xy-[x,n],size*CELL-xy+[x,n]),axis=1)
        blend = np.clip(edge/160,0,1)*np.clip((tracks.query(xy)[0]-48)/100,0,1)
        h = base+blend*(dem-base)
        if kind=='bridge':
            # Cut a cross-valley under the deck. Its depth is illustrative.
            a,b = pts[0],pts[-1]
            along = (xy-a)@(b-a)/np.dot(b-a,b-a)
            across = abs((xy-a)@np.array([b[1]-a[1],a[0]-b[0]]))/path.length
            cut = 42*np.sin(np.pi*np.clip((along-.1)/.8,0,1))**2*np.clip((170-across)/110,0,1)
            h = np.minimum(h,base-cut)
        item['patch'] = dict(x=int(x),n=int(n),width=len(axis),levels=np.rint(h*8).astype(int).tolist())
    assert len(catalog)==len(structures)
    Path('src/corridors.json').write_text(json.dumps(catalog,separators=(',',':'))+chr(10),'utf8')

if __name__=='__main__':
    build()
