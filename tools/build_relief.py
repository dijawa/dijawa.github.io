"""Heights of the ground of all land. Run from the repo root, after the regions
and tools/build_mountains.py.

Copernicus DEM GLO-30 on a lattice of 256 m, in whole metres. Every node takes
the lower quarter of the surface around it, so that roofs and trees count less.
The finer summits of data/mountains.bin.gz and the hand-made hills of src/hills.js
stand on this ground, so it is level below them. Landmarks get a level site.

data/relief.bin.gz has every fourth node of the whole island, assets/relief/ has
squares of 128 x 128 nodes, named after their column and row from Monas.
"""
import gzip
import json
import math
import shutil
import subprocess
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import rasterio
import shapely
from rasterio.features import rasterize
from rasterio.transform import Affine
from scipy import ndimage
from build_metro import fetch
from squeeze import pack

X0, Y0, KX, KY = 106.83514670871315, -6.181184035345233, 110672.82753326274, 110540
CELL, SIDE, WIDE = 256, 128, 4
WEST, SOUTH, COLS, ROWS = -6, -9, 38, 13
OX, OY = WEST*SIDE, SOUTH*SIDE
FINE = 8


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


def encode(h):
    h = h.astype(np.int32)
    p = np.pad(h,((1,0),(1,0)))
    d = (h-p[1:,:-1]-p[:-1,1:]+p[:-1,:-1])
    z = np.where(d<0,-2*d-1,2*d).astype(np.uint16)
    return (z&255).astype('u1').tobytes()+(z>>8).astype('u1').tobytes()


def build():
    areas = [read(f)[0] for f in sorted(Path('data').glob('metro*.bin.gz'))]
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
    # One height below each landmark, where the ground would tilt it.
    node = shutil.which('node')
    count = 0
    for ident,x,z,w,d,angle in json.loads(subprocess.check_output([node,'tools/relief_sites.mjs'])):
        c,s = abs(math.cos(angle)),abs(math.sin(angle))
        rx,rn = min(900,(w*c+d*s)/2),min(900,(w*s+d*c)/2)
        i0,i1 = math.floor((x-rx)/CELL)-OX,math.floor((x+rx)/CELL)+2-OX
        j0,j1 = math.floor((-z-rn)/CELL)-OY,math.floor((-z+rn)/CELL)+2-OY
        part = grid[j0:j1,i0:i1]
        if part.size and np.ptp(part)>3 and part.min()>0:
            part[:] = np.median(part)
            count += 1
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
    wide = np.rint(np.where(dry,ndimage.gaussian_filter(grid,1.4),0))[::WIDE,::WIDE].astype(np.int16)
    head = json.dumps(dict(west=OX*CELL,south=OY*CELL,width=wide.shape[1],height=wide.shape[0],squares=names),separators=(',',':')).encode()
    head += b' '*(-len(head)%4)
    data = pack(len(head).to_bytes(4,'little')+head+encode(wide))
    Path('data/relief.bin.gz').write_bytes(data)
    np.save('raw/relief.npy',heights)
    print('petak',len(names),'ukuran',total,'ikhtisar',len(data),'tertinggi',heights.max(),'tapak diratakan',count)


if __name__=='__main__':
    build()
