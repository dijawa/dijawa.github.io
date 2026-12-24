"""Upper slopes only. Run after building the regional tiles, from the repo root.

Copernicus DEM GLO-30, sampled on a 90 m grid (45 m at Tengger and Ijen). Choose the lowest
50 m contour with at most 150 mapped buildings, excluding unrelated ridges.
"""
import gzip
import json
from pathlib import Path

import numpy as np
import rasterio
from scipy import ndimage
from build_metro import fetch
from squeeze import pack

# Seed inside the summit contour, and minimum base to separate adjacent ranges.
PEAKS = [
    ('ciremai','Ciremai',108.4067,-6.8933,1400),
    ('gedePangrango','Gede–Pangrango',106.965,-6.77,1300),
    ('salak','Salak',106.7333,-6.7158,950),
    ('halimun','Halimun',106.4517,-6.7108,1100),
    ('tampomas','Tampomas',107.9608,-6.765,750),
    # The saddle below this contour joins the existing Tangkuban Parahu mesh.
    ('burangrang','Burangrang',107.5558,-6.7742,1650),
    ('malabar','Malabar',107.625,-7.1517,1400),
    ('patuha','Patuha',107.4,-7.1625,1550),
    ('karang','Karang',106.0492,-6.2683,700),
    ('pulosari','Pulosari',105.9783,-6.3417,650),
    ('papandayan','Papandayan',107.7162,-7.329,1900),
    ('cikuray','Cikuray',107.86,-7.3224,1300),
    ('guntur','Guntur',107.8416,-7.1424,1300),
    ('galunggung','Galunggung–Telagabodas',108.0687,-7.2341,1200),
    ('sawal','Sawal',108.2716,-7.1892,800),
    ('slamet','Slamet',109.2083,-7.2425,1400),
    ('sindoro','Sindoro',109.9961,-7.3012,1700),
    ('sumbing','Sumbing',110.0712,-7.3832,1700),
    ('prau','Prau',109.9344,-7.2008,2150),
    ('ungaran','Ungaran',110.3448,-7.1873,1100),
    ('telomoyo','Telomoyo',110.3996,-7.3612,1350),
    ('merbabu','Merbabu',110.44,-7.4542,1650),
    ('merapi','Merapi',110.446,-7.5407,1500),
    ('muria','Muria',110.8901,-6.6165,700),
    ('lasem','Lasem',111.5193,-6.6864,300),
    ('lawu','Lawu',111.1948,-7.627,1700),
    ('kelud','Kelud',112.308,-7.93,900),
    ('arjunoWelirang','Arjuno–Welirang',112.588,-7.765,1550),
    ('kawiButak','Kawi–Butak',112.451,-7.922,1550),
    ('wilisLiman','Wilis–Liman',111.758,-7.81,1250),
    ('penanggungan','Penanggungan',112.62,-7.615,700),
    ('semeru','Semeru',112.922,-8.1073,2050),
    ('lemongan','Lemongan',113.347,-7.9755,600),
    ('raung','Raung',114.045,-8.119,1000),
    ('ijenMerapi','Ijen–Merapi',114.242,-8.058,1300),
    ('argopuro','Argopuro',113.567,-7.964,1100),
    ('baluran','Baluran',114.362,-7.846,150),
    ('karimunjawaBesar','Bendera · Karimunjawa',110.455,-5.8446,100),
    ('bawean','Besar · Bawean',112.6529,-5.7897,250),
    ('bromo','Bromo dan Batok · Kaldera Tengger',112.953,-7.942,2150),
]
X0, Y0, KX, KY = 106.83514670871315, -6.181184035345233, 110672.82753326274, 110540
CELL, R = 90, 120
# Finer around the craters, wider around the two broad ranges.
WINDOWS = dict(bromo=(45,180),ijenMerapi=(45,180),raung=(90,170),argopuro=(90,170))


def terrain(x,n,step=CELL,radius=R):
    axis = np.arange(-radius,radius+1)*step
    lon,lat = X0+(axis+x)/KX, Y0+(axis+n)/KY
    grid = np.zeros((len(axis),len(axis)))
    for a in np.unique(np.floor(lon).astype(int)):
        for b in np.unique(np.floor(lat).astype(int)):
            key = f'Copernicus_DSM_COG_10_S{-b:02}_00_E{a:03}_00_DEM'
            path = fetch(f'https://copernicus-dem-30m.s3.amazonaws.com/{key}/{key}.tif',Path('raw',key+'.tif'))
            i,j = np.where(np.floor(lon)==a)[0],np.where(np.floor(lat)==b)[0]
            with rasterio.open(path) as src:
                u,v = (lon[i]-a)*src.width,(b+1-lat[j])*src.height
                x0,y0 = int(u.min()),int(v.min())
                values = src.read(1,window=((y0,int(v.max())+2),(x0,int(u.max())+2)))
                grid[np.ix_(j,i)] = ndimage.map_coordinates(values,np.meshgrid(v-y0,u-x0,indexing='ij'),order=1,mode='nearest')
    return grid


def read(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4+int.from_bytes(raw[:4],'little')
    return json.loads(raw[4:end]),raw[end:]


def nearby(tiles,x,n,step=CELL,radius=R):
    points = []
    for path,(a,b,c,d) in tiles:
        if x+radius*step<a or x-radius*step>c or n+radius*step<b or n-radius*step>d:
            continue
        info,raw = read(path)
        xy = np.frombuffer(raw,'<i2').reshape(-1,6)[:,:2]/2
        points.append((xy+[info['x']-x,info['y']-n])/step+radius)
    return np.vstack(points).T[::-1]


def build():
    tiles = []
    for file in sorted(Path('data').glob('metro*.bin.gz')):
        meta,_ = read(file)
        area = file.name[:-7]
        folder = area if Path('assets',area).is_dir() else 'metro'
        tiles.extend((Path('assets',folder,'metro-'+t['id']+'.bin.gz'),t['bounds']) for t in meta['tiles'])
    index,blob = [],bytearray()
    for ident,name,lon,lat,start in PEAKS:
        x,n = round((lon-X0)*KX),round((lat-Y0)*KY)
        caldera = ident=='bromo'
        step,radius = WINDOWS.get(ident,(CELL,R))
        grid = terrain(x,n,step,radius)
        sites = nearby(tiles,x,n,step,radius)
        for base in ([start] if caldera else range(start,int(grid[radius,radius]),50)):
            if caldera:
                # Preserve both cones, the sand plain and the broken rim.
                # Fade out the outer flanks before the villages and Semeru.
                v,u = (np.indices(grid.shape)-radius)*step
                measured = grid
                r = np.hypot((u+500)/6600,v/6050)
                grid = base+(grid-base)*np.clip((1-r)*5,0,1)
                # Cemoro Lawang lies on the north-east lip. Taper the mesh
                # at the escarpment so its streets stay on the base map.
                village = np.clip((v-1050)/450,0,1)*np.clip((u-180)/420,0,1)
                grid = base+(grid-base)*(1-village)
                mask = (grid>base) & (r<1)
            else:
                labels,_ = ndimage.label(grid>base)
                mask = labels==labels[radius,radius]
            rows,cols = np.where(mask)
            if min(rows.min(),cols.min())<2 or max(rows.max(),cols.max())>radius*2-2:
                continue
            # Ease the outer 45 vertical metres into the flat ground.
            rise = np.where(mask,grid-base,0)
            t = np.minimum(1,rise/45)
            heights = np.rint(rise*t*(2-t)/8).astype(int)
            if caldera:
                # One is reserved for the flat sand sheet under Pura Poten.
                # The valleys outside the rim are as low, but separate.
                parts,_ = ndimage.label(ndimage.binary_opening((r<.7)&(measured>2105)&(measured<2165),iterations=2))
                sand = (parts==np.bincount(parts[parts>0]).argmax())|((r<.7)&(v<200))
                sand &= grid<2165
                heights[sand] = 1
                rows,cols = np.where(heights)
            count = np.count_nonzero(ndimage.map_coordinates(heights.astype(float),sites,order=1))
            if count<=150:
                break
        else:
            raise ValueError(ident)
        assert heights.max()<=255
        i,j = int(cols.min()-1),int(rows.min()-1)
        data = heights[j:rows.max()+2,i:cols.max()+2].astype('u1')
        index.append(dict(id=ident,name=name,x=x,n=n,base=base,west=x+(i-radius)*step,south=n+(j-radius)*step,
                          width=data.shape[1],height=data.shape[0],rise=int(data.max())*8,offset=len(blob),buildings=int(count)))
        if step!=CELL:
            index[-1]['step'] = step
        print(ident,base,int(data.max())*8,count,data.shape)
        blob.extend(data.tobytes())
    Path('src/mountains.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n','utf8')
    Path('data/mountains.bin.gz').write_bytes(pack(blob))


if __name__=='__main__':
    build()
