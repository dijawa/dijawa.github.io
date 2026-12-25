"""Heights of the ground of all land. Run from the repo root, after the regions
and tools/build_mountains.py.

Copernicus DEM GLO-30 on a lattice of 256 m, in whole metres. Every node takes
the lower quarter of the surface around it, so that roofs and trees count less.
The finer summits of data/mountains.bin.gz and the hand-made hills of src/hills.js
stand on this ground, so it is level below them. Landmarks get a level site, and
railways a bed no steeper than trains can climb.

src/patches.json lists small places, such as gorges and dams, that need a finer
ground: nodes of 32 m in quarters of a metre, which meet the lattice at their edge.

data/relief.bin.gz has every fourth node of the whole island, assets/relief/ has
squares of 128 x 128 nodes, named after their column and row from Monas.
"""
import gzip
import json
import math
import shutil
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import rasterio
import shapely
from rasterio.features import rasterize
from rasterio.transform import Affine
from scipy import ndimage
from scipy.spatial import cKDTree
from build_metro import fetch
from squeeze import pack

X0, Y0, KX, KY = 106.83514670871315, -6.181184035345233, 110672.82753326274, 110540
CELL, SIDE, WIDE = 256, 128, 4
WEST, SOUTH, COLS, ROWS = -6, -9, 38, 13
OX, OY = WEST*SIDE, SOUTH*SIDE
FINE = 8
DETAIL = 8
GRADE = dict(whoosh=.03,mrt=.04,lrt=.04)      # all other railways .025
# Structures over the sea carry their own height.
AFLOAT = {'suramadu'}
HARBOUR = ('pelabuhan','kalianget','kamal','ujung','batuGuluk','papuma','pantai','perak','tanjungEmas')


def read(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4+int.from_bytes(raw[:4],'little')
    return json.loads(raw[4:end]),raw[end:]


def sample(x,n):
    lon,lat = X0+x/KX,Y0+n/KY
    grid = np.zeros((len(n),len(x)),np.float32)
    for a in np.unique(np.floor(lon).astype(int)):
        for b in np.unique(np.floor(lat).astype(int)):
            path = Path('raw',f'Copernicus_DSM_COG_10_S{-b:02}_00_E{a:03}_00_DEM.tif')
            if not path.exists():
                continue
            i,j = np.where(np.floor(lon)==a)[0],np.where(np.floor(lat)==b)[0]
            with rasterio.open(path) as src:
                u,v = (lon[i]-a)*src.width,(b+1-lat[j])*src.height
                x0,y0 = int(u.min()),int(v.min())
                part = src.read(1,window=((y0,int(v.max())+2),(x0,int(u.max())+2)))
                grid[np.ix_(j,i)] = ndimage.map_coordinates(part,np.meshgrid(v-y0,u-x0,indexing='ij'),order=1,mode='nearest')
    return grid


def square(args):
    """Lower quarter around each node of one square, below the summit meshes."""
    cx,cy,peaks = args
    step = CELL/FINE
    x = (cx*SIDE-.5)*CELL+(np.arange(SIDE*FINE)+.5)*step
    n = (cy*SIDE-.5)*CELL+(np.arange(SIDE*FINE)+.5)*step
    grid = sample(x,n)
    for m,on in peaks:
        size = m.get('step',90)
        i = np.rint((x-m['west'])/size).astype(int)
        j = np.rint((n-m['south'])/size).astype(int)
        a,b = np.where((i>=0)&(i<m['width']))[0],np.where((j>=0)&(j<m['height']))[0]
        if len(a) and len(b):
            at = np.ix_(b,a)
            grid[at] = np.where(on[np.ix_(j[b],i[a])],np.minimum(grid[at],m['base']),grid[at])
    blocks = grid.reshape(SIDE,FINE,SIDE,FINE).transpose(0,2,1,3).reshape(SIDE,SIDE,-1)
    return cx,cy,np.percentile(blocks,25,axis=2)


def level(grid,mask):
    """Carry the heights around a mask smoothly across it."""
    rows,cols = np.where(mask)
    a,b,c,d = max(0,rows.min()-2),rows.max()+3,max(0,cols.min()-2),cols.max()+3
    part,hole = grid[a:b,c:d],mask[a:b,c:d]
    part[hole] = part[ndimage.binary_dilation(hole)&~hole].mean()
    for _ in range(600):
        mean = (np.roll(part,1,0)+np.roll(part,-1,0)+np.roll(part,1,1)+np.roll(part,-1,1))/4
        part[hole] = mean[hole]


def height(grid,x,n,x0,n0,cell):
    """The ground at places, with the nodes and weights of the triangles there."""
    u,v = (x-x0)/cell,(n-n0)/cell
    i,j = np.floor(u).astype(int),np.floor(v).astype(int)
    a,b = u-i,v-j
    side = a>b
    nodes = np.stack([j*grid.shape[1]+i,np.where(side,j*grid.shape[1]+i+1,(j+1)*grid.shape[1]+i),(j+1)*grid.shape[1]+i+1],1)
    weights = np.stack([1-np.maximum(a,b),np.abs(a-b),np.minimum(a,b)],1)
    return (grid.ravel()[nodes]*weights).sum(1),nodes,weights


def climb(h,step):
    """The nearest profile to h that never climbs more than `step` a sample."""
    k = np.arange(len(h))*step
    up = np.maximum(np.maximum.accumulate(h+k)-k,np.maximum.accumulate((h-k)[::-1])[::-1]+k)
    down = np.minimum(np.minimum.accumulate(h-k)+k,np.minimum.accumulate((h+k)[::-1])[::-1]-k)
    return ndimage.gaussian_filter1d((up+down)/2,3,mode='nearest')


def on_span(x,n,spans):
    """How far along a bridge a place is, from 0 to 1, or -1 beside it."""
    out = np.full(len(x),-1.)
    for a,b,c,d in spans:
        length = math.hypot(c-a,d-b)
        t = ((x-a)*(c-a)+(n-b)*(d-b))/length
        on = (t>0)&(t<length)&(np.abs((x-a)*(d-b)-(n-b)*(c-a))<9*length)
        out[on] = t[on]/length
    return out


def railways(rails,ground,spans,step=32):
    """Places along all railways and the height of their bed."""
    rows = []
    for rail in rails:
        p = np.reshape(rail['points'],(-1,2))
        s = np.concatenate([[0],np.cumsum(np.hypot(*np.diff(p,axis=0).T))])
        at = np.arange(0,s[-1],step)
        x,n = np.interp(at,s,p[:,0]),np.interp(at,s,p[:,1])
        h = ground(x,n)
        air = on_span(x,n,spans)>=0
        if air.any():
            # The bridge and both its ends are level.
            near = ndimage.binary_dilation(air,iterations=3)
            h[near] = h[near&~air].mean()
        rows.append([rail['mode'],np.stack([x,n,climb(h,GRADE.get(rail['mode'],.025)*step),air],1)])
    # Beside an older railway the fast one takes the height of that.
    old = np.concatenate([r for mode,r in rows if mode in ('kai','krl')])
    tree = cKDTree(old[:,:2])
    for mode,r in rows:
        if mode=='whoosh':
            for _ in range(6):
                gap,which = tree.query(r[:,:2])
                r[:,2] += (old[which,2]-r[:,2])*np.clip((700-gap)/350,0,1)
                r[:,2] = climb(r[:,2],GRADE[mode]*step)
    rows = np.concatenate([r for _,r in rows])
    # Services share tracks: one height for all of them.
    _,same = np.unique(np.rint(rows[:,:2]/48).astype(int),axis=0,return_inverse=True)
    rows[:,2] = (np.bincount(same,rows[:,2])/np.bincount(same))[same]
    return rows


def lay(grid,rows,x0,n0,cell):
    """Move the ground to the railways, and what lies beside them part of the way."""
    before,rows = grid.copy(),rows[rows[:,3]==0]
    flat = grid.ravel()
    for _ in range(80):
        h,nodes,weights = height(grid,rows[:,0],rows[:,1],x0,n0,cell)
        share = weights*(rows[:,2]-h)[:,None]
        total = np.bincount(nodes.ravel(),(share*weights).ravel(),flat.size)
        flat += 1.5*total/np.maximum(np.bincount(nodes.ravel(),(weights**2).ravel(),flat.size),.05)*(total!=0)
    touched = np.bincount(nodes.ravel(),weights.ravel(),flat.size).reshape(grid.shape)>.02
    moved = np.where(touched,grid-before,0)
    near = ndimage.gaussian_filter(touched.astype(float),.8)
    soft = ndimage.gaussian_filter(moved,.8)/np.maximum(near,1e-6)
    return np.where(touched,grid,before+soft*np.clip(near*1.6,0,1)),touched


def settle(grid,dry,sites,fixed):
    """Level ground below landmarks. Neighbours agree on one height."""
    parts = []
    for ident,x,z,w,d,angle,_ in sites:
        c,s = abs(math.cos(angle)),abs(math.sin(angle))
        # A plan reaches from the middle to w and d.
        rx,rn = w*c+d*s,w*s+d*c
        if ident in AFLOAT or max(rx,rn)>4000:
            continue
        at = np.s_[math.floor((-z-rn)/CELL)-OY:math.floor((-z+rn)/CELL)+2-OY,math.floor((x-rx)/CELL)-OX:math.floor((x+rx)/CELL)+2-OX]
        part,land = grid[at],dry[at]
        if not land.any():
            continue
        if not land.all():
            # A quay lies at the level of the sea, a runway on its own.
            part[:] = 0 if ident.startswith(HARBOUR) else np.median(part[land])
        if np.ptp(part)>.8:
            parts.append(at)
    for _ in range(300):
        total,count = np.zeros_like(grid),np.zeros_like(grid)
        for at in parts:
            hold = fixed[at]
            total[at] += grid[at][hold].mean() if hold.any() else grid[at].mean()
            count[at] += 1
        move = (count>0)&~fixed
        grid[move] = total[move]/count[move]
    return len(parts)


def lakes(areas,box):
    """Water of the tiles that touch a box."""
    out = []
    for name,tiles in areas:
        for t in tiles:
            if box.intersects(shapely.box(*t['bounds'])):
                meta,_ = read(next(Path('assets').glob(f"metro*/metro-{t['id']}.bin.gz")))
                out += [shapely.make_valid(shapely.Polygon(np.reshape(w,(-1,2)))) for w in meta['water']]
    return [p for p in out if p.area>5000 and p.intersects(box)]


def patch(item,grid,water,rows,spans,site):
    """The finer ground of one place. Its edge lies on the lattice."""
    size = item['size']
    i0,j0 = (round(v/CELL-size/2) for v in item['at'])
    cell,count = CELL/DETAIL,size*DETAIL+1
    west,south = i0*CELL,j0*CELL
    fine = np.arange((count+8)*4)*8.+4-(4*cell+cell/2)
    ground = ndimage.gaussian_filter(ndimage.percentile_filter(sample(west+fine,south+fine),30,8),2)
    ground = ground.reshape(count+8,4,count+8,4).mean((1,3))[4:-4,4:-4].astype(float)
    axis = np.arange(count)*cell
    x,n = np.meshgrid(west+axis,south+axis)
    points = shapely.points(x,n)
    if 'lake' in item:
        for p in water:
            inside = shapely.contains(p.buffer(12),points)
            if inside.sum()>12:
                h = ground[inside]
                if item['lake'] is not True:
                    ground[inside] = item['lake']
                elif np.ptp(np.percentile(h,[15,85]))<4:
                    ground[inside] = np.median(h)
    near = rows[(np.abs(rows[:,0]-west-size*128)<size*128+200)&(np.abs(rows[:,1]-south-size*128)<size*128+200)&(rows[:,3]==0)]
    if len(near):
        gap,which = cKDTree(near[:,:2]).query(np.stack([x.ravel(),n.ravel()],1))
        # Below a bridge the valley stays open.
        free = on_span(x.ravel(),n.ravel(),spans)<0
        t = np.clip((110-gap)/62,0,1)*free
        t = (t*t*(3-2*t)).reshape(x.shape)
        ground += (near[which,2].reshape(x.shape)-ground)*t
    # Terraces cut into a slope: [u0,v0,u1,v1,height] in the axes of the landmark.
    if 'basin' in item or 'cuts' in item:
        _,sx,sz,_,_,angle,_ = site
        c,s = math.cos(angle),math.sin(angle)
        u,v = (x-sx)*c-(-n-sz)*s,(x-sx)*s+(-n-sz)*c
        # Under water behind a dam that is newer than the measured heights.
        if 'basin' in item:
            u0,v0,u1,v1,bed = item['basin']
            ground = np.where((u>u0)&(u<u1)&(v>v0)&(v<v1),np.maximum(ground,bed),ground)
    if 'cuts' in item:
        cuts = np.array(item['cuts'],float)
        off = np.maximum(np.maximum(cuts[:,1,None,None]-v,v-cuts[:,3,None,None]),0)
        which = off.argmin(0)
        side = np.maximum(np.maximum(cuts[which,0]-u,u-cuts[which,2]),0)
        t = np.clip((item.get('reach',80)-np.hypot(side,off.min(0)))/45,0,1)
        ground = np.where(ground>cuts[which,4],ground+(cuts[which,4]-ground)*t,ground)
    edge = np.minimum.reduce([x-west,west+axis[-1]-x,n-south,south+axis[-1]-n])
    t = np.clip(edge/160,0,1)
    around = height(grid,x.ravel(),n.ravel(),OX*CELL,OY*CELL,CELL)[0].reshape(x.shape)
    return west,south,count,around+(ground-around)*t*t*(3-2*t)


def encode(h):
    h = h.astype(np.int32)
    p = np.pad(h,((1,0),(1,0)))
    d = (h-p[1:,:-1]-p[:-1,1:]+p[:-1,:-1])
    z = np.where(d<0,-2*d-1,2*d).astype(np.uint16)
    return (z&255).astype('u1').tobytes()+(z>>8).astype('u1').tobytes()


def add(ident):
    """Build one place of src/patches.json again and leave everything else."""
    places = json.loads(Path('src/patches.json').read_text('utf8'))
    item = places[ident]
    if {'lake','spans'}&item.keys():
        raise SystemExit('Danau dan jembatan perlu dibuat dengan seluruh pulau.')
    path = Path('data/relief.bin.gz')
    meta,body = read(path)
    at,held = 2*meta['width']*meta['height'],{}
    wide = body[:at]
    for k,w,s,count in meta['patches']:
        held[k] = [w,s,count],body[at:at+2*count*count]
        at += 2*count*count
    grid = np.zeros((ROWS*SIDE,COLS*SIDE))
    x,n = item['at']
    for cx,cy in meta['squares']:
        if abs((cx+.5)*SIDE*CELL-x)<SIDE*CELL and abs((cy+.5)*SIDE*CELL-n)<SIDE*CELL:
            z = np.frombuffer(gzip.decompress(Path(f'assets/relief/{cx}_{cy}.bin.gz').read_bytes()),'u1').astype(np.int32)
            z = (z[:SIDE*SIDE]+256*z[SIDE*SIDE:]).reshape(SIDE,SIDE)
            grid[(cy-SOUTH)*SIDE:(cy-SOUTH+1)*SIDE,(cx-WEST)*SIDE:(cx-WEST+1)*SIDE] = np.where(z&1,-(z+1)//2,z//2).cumsum(0).cumsum(1)
    known = json.loads(subprocess.check_output([shutil.which('node'),'tools/relief_sites.mjs'],text=True))
    box = shapely.box(*(v+e*item['size']*CELL/2 for e in (-1,1) for v in item['at'])).buffer(200)
    if any(box.intersects(shapely.LineString(np.reshape(r['points'],(-1,2)))) for r in known['rails']):
        raise SystemExit('Ada rel di sini, buat ulang seluruh pulau.')
    site = next((q for q in known['sites'] if q[0]==ident),[ident,x,-n,0,0,0,''])
    w,s,count,fine = patch(item,grid,[],np.zeros((0,4)),[],site)
    held[ident] = [int(w),int(s),int(count)],encode(np.rint(fine*4))
    held = {k:held[k] for k in places if k in held}
    meta['patches'] = [[k,*v[0]] for k,v in held.items()]
    head = json.dumps(meta,separators=(',',':')).encode()
    head += b' '*(-len(head)%4)
    path.write_bytes(pack(len(head).to_bytes(4,'little')+head+wide+b''.join(v[1] for v in held.values())))
    return w,s,fine


def build():
    files = sorted(Path('data').glob('metro*.bin.gz'))
    areas = [read(f)[0] for f in files]
    tiles = [(f.name,a['tiles']) for f,a in zip(files,areas)]
    places = json.loads(Path('src/patches.json').read_text('utf8'))
    land = [shapely.make_valid(shapely.Polygon(np.reshape(r,(-1,2)))) for a in areas for r in a['land']]
    shape = (ROWS*SIDE,COLS*SIDE)
    # Row by row from the south: node (i,j) is the centre of its pixel.
    turn = Affine(CELL,0,(OX-.5)*CELL,0,CELL,(OY-.5)*CELL)
    dry = rasterize([(p,1) for p in land],shape,transform=turn,dtype='u1').astype(bool)
    for a in sorted({math.floor(X0+(OX+i*SIDE)*CELL/KX) for i in range(COLS+1)}):
        for b in range(-10,-4):
            key = f'Copernicus_DSM_COG_10_S{-b:02}_00_E{a:03}_00_DEM'
            path = Path('raw',key+'.tif')
            box = shapely.box((a-X0)*KX,(b-Y0)*KY,(a+1-X0)*KX,(b+1-Y0)*KY)
            if not path.exists() and any(p.intersects(box) for p in land):
                fetch(f'https://copernicus-dem-30m.s3.amazonaws.com/{key}/{key}.tif',path)
    raw = np.frombuffer(gzip.decompress(Path('data/mountains.bin.gz').read_bytes()),'u1')
    peaks = []
    for m in json.loads(Path('src/mountains.json').read_text('utf8')):
        on = raw[m['offset']:m['offset']+m['width']*m['height']].reshape(m['height'],m['width'])>0
        peaks.append((m,ndimage.binary_dilation(on)))
    grid = np.zeros(shape,np.float32)
    jobs = [(WEST+i,SOUTH+j,peaks) for j in range(ROWS) for i in range(COLS) if dry[j*SIDE:(j+1)*SIDE,i*SIDE:(i+1)*SIDE].any()]
    with ProcessPoolExecutor(4) as pool:
        for cx,cy,part in pool.map(square,jobs):
            grid[(cy-SOUTH)*SIDE:(cy-SOUTH+1)*SIDE,(cx-WEST)*SIDE:(cx-WEST+1)*SIDE] = part
    grid = np.maximum(grid,0)
    # Do not let the sea pull the coast down any further than the last node.
    weight = ndimage.gaussian_filter(dry.astype(np.float32),.7)
    grid = np.where(dry,ndimage.gaussian_filter(np.where(dry,grid,0),.7)/np.maximum(weight,.01),0)
    # Summits are cut again: smoothing brings back a little of the slope inside.
    yy,xx = np.indices(shape)
    east,north = (xx+OX)*CELL,(yy+OY)*CELL
    # The tunnel hills and Tangkuban Parahu, as in src/hills.js.
    masks = [((east-85700)/3500)**2+((north+63700)/2050)**2<1]
    for half,_,line in next(a for a in areas if 'hills' in a)['hills']:
        near = shapely.LineString(np.reshape(line,(-1,2))).buffer(half+60)
        masks.append(rasterize([(near,1)],shape,transform=turn,dtype='u1',all_touched=True).astype(bool))
    for mask in masks:
        level(grid,mask)
    known = json.loads(subprocess.check_output([shutil.which('node'),'tools/relief_sites.mjs'],text=True))
    sites = [q for q in known['sites'] if q[0] not in places]
    spans = [v for p in places.values() for v in p.get('spans',[])]
    boxes = {k:shapely.box(*(v+e*p['size']*CELL/2 for e in (-1,1) for v in p['at'])) for k,p in places.items()}
    water = {k:lakes(tiles,b) for k,b in boxes.items() if 'lake' in places[k]}
    # Lakes that are younger than the survey fill their valley.
    for k,p in places.items():
        if 'lake' in p and p['lake'] is not True:
            for lake in lakes(tiles,shapely.unary_union(water[k]).buffer(9000)):
                if lake.area>5e5:
                    inside = rasterize([(lake.buffer(60),1)],shape,transform=turn,dtype='u1').astype(bool)
                    grid[inside] = np.maximum(grid[inside],p['lake'])
    grid = grid.astype(float)
    settle(grid,dry,sites,np.zeros(shape,bool))
    def ground(x,n):
        return height(grid,x,n,OX*CELL,OY*CELL,CELL)[0]
    rows = railways(known['rails'],ground,spans)
    grid,touched = lay(grid,rows,OX*CELL,OY*CELL,CELL)
    count = settle(grid,dry,sites,touched)
    grid = np.maximum(grid,0)
    heights = np.rint(grid).astype(np.int16)
    folder = Path('assets/relief')
    shutil.rmtree(folder,ignore_errors=True)
    folder.mkdir(parents=True)
    names,total = [],0
    for j in range(ROWS):
        for i in range(COLS):
            part = heights[j*SIDE:(j+1)*SIDE,i*SIDE:(i+1)*SIDE]
            if part.any():
                data = pack(encode(part))
                (folder/f'{WEST+i}_{SOUTH+j}.bin.gz').write_bytes(data)
                names.append([WEST+i,SOUTH+j])
                total += len(data)
    plans = {q[0]:q for q in known['sites']}
    details = {k:patch(p,heights.astype(float),water.get(k,[]),rows,spans,plans.get(k)) for k,p in places.items()}
    # How far a bridge is above its valley, every 4 m, for what crosses it.
    for k,p in places.items():
        if 'spans' in p:
            west,south,_,fine = details[k]
            p['lifts'] = []
            for a,b,c,d in p['spans']:
                t = np.linspace(0,1,round(math.hypot(c-a,d-b)/4)+1)
                h = height(fine,a+(c-a)*t,b+(d-b)*t,west,south,CELL/DETAIL)[0]
                p['lifts'].append([round(float(v),1) for v in np.maximum(h[0]+(h[-1]-h[0])*t-h,0)])
    Path('src/patches.json').write_text('{\n'+',\n'.join(json.dumps(k)+':'+json.dumps(v) for k,v in places.items())+'\n}\n','utf8')
    wide = np.rint(np.where(dry,ndimage.gaussian_filter(grid,1.4),0))[::WIDE,::WIDE].astype(np.int16)
    head = json.dumps(dict(west=OX*CELL,south=OY*CELL,width=wide.shape[1],height=wide.shape[0],squares=names,
                           patches=[[k,int(w),int(s),int(c)] for k,(w,s,c,_) in details.items()]),separators=(',',':')).encode()
    head += b' '*(-len(head)%4)
    data = pack(len(head).to_bytes(4,'little')+head+encode(wide)+b''.join(encode(np.rint(h*4)) for _,_,_,h in details.values()))
    Path('data/relief.bin.gz').write_bytes(data)
    np.save('raw/relief.npy',heights)
    np.savez('raw/patches.npz',**{k:v[3] for k,v in details.items()})
    print('petak',len(names),'ukuran',total,'ikhtisar',len(data),'tertinggi',heights.max(),'tapak diratakan',count)


if __name__=='__main__':
    # With names, only those places of src/patches.json are made again.
    for name in sys.argv[1:]:
        add(name)
    if not sys.argv[1:]:
        build()
