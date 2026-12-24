"""What grows on the land: fields, forest, plantations and ponds. Run from the
repo root, after the regions. It leaves all tiles of the regions as they are.

OpenStreetMap comes first, through the base theme of Overture Maps:

    python3 tools/build_cover.py ambil      into raw/tutupan/ov/

ESA WorldCover 2021 (10 m, CC BY 4.0) fills the rest. Its tiles are expected in
raw/tutupan/<S09E108>.tif, from
https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/

WorldCover knows cropland but not the crop. Here it is rice, except on the dry
limestone of Madura and Gunungkidul, above 1,000 m and on steep land. Trees that
nobody has mapped as forest are mixed gardens, or forest where it is steep or high.
Open water at the coast that is no mapped river or lake is a fish pond.

assets/cover/ has squares of 512 x 512 cells of 32 m, one byte per cell, named
after their column and row from Monas. data/cover.bin.gz has the shares of four
kinds of land in cells of 1,024 m, for the island seen from far.
"""
import gzip, json, shutil, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import rasterio
import shapely
from rasterio.features import rasterize
from rasterio.transform import Affine
from scipy import ndimage
from build_relief import KX, KY, X0, Y0, sample
from squeeze import pack

CELL, SIDE, WIDE = 32, 512, 32
SQUARE = CELL*SIDE
RICE, FIELD, FOREST, GARDEN, TEA, POND, SALT, MANGROVE, SAND = range(1,10)
NAMES = ['','sawah','ladang','hutan','kebun','teh','tambak','garam','mangrove','pasir']
RAW = Path('raw/tutupan')
BOX = (105.0,-8.85,116.4,-5.0)
# West, south, east, north in degrees: farms here live from rain, without paddies.
DRY = [(112.68,-7.27,114.2,-6.85),(110.4,-8.22,110.85,-7.92),(114.2,-7.3,116.4,-6.6)]
CLEAR = {'residential','industrial','commercial','retail','military','airfield','construction','works','port','railway',
    'cemetery','golf_course','park','pitch','quarry','landfill','brownfield','stadium','university'}
OPEN_WATER = {'river','lake','reservoir','lagoon','canal','oxbow','basin','ocean','strait','bay'}


def fetch():
    import fetch_overture
    for kind in ('land_use','land','water'):
        fetch_overture.fetch('base',kind,BOX,['subtype','class','source_tags','geometry'],str(RAW/'ov'/(kind+'.parquet')))


def kind_of(name, tags):
    """Kind of land of one mapped area, 0 for land without fields, None to ignore it."""
    crop = tags.get('crop','')+' '+tags.get('trees','')+' '+tags.get('produce','')
    if tags.get('landuse')=='salt_pond' or name=='salt_pond':
        return SALT
    if tags.get('landuse')=='aquaculture' or name in ('aquaculture','fishpond'):
        return POND
    if 'tea' in crop:
        return TEA
    if tags.get('wetland')=='mangrove':
        return MANGROVE
    if name in ('farmland','wetland') and tags.get('landuse')=='farmland' or name=='farmland':
        return RICE if 'rice' in crop else FIELD if crop.strip() else -1
    if name in ('orchard','vineyard','plant_nursery') or 'rubber' in crop:
        return GARDEN
    if name in ('wood','forest'):
        return FOREST
    if name in ('sand','beach'):
        return SAND
    if name in CLEAR or name in OPEN_WATER:
        return 0


def mapped():
    """All areas as (outline in metres, kind), the small ones last."""
    import pyarrow.parquet as pq
    shapes, kinds = [], []
    for name in ('land','land_use','water'):
        t = pq.read_table(RAW/'ov'/(name+'.parquet'),columns=['class','source_tags','geometry'])
        g = shapely.from_wkb(t['geometry'].to_numpy(zero_copy_only=False))
        k = [kind_of(c,dict(s or {})) for c,s in zip(t['class'].to_pylist(),t['source_tags'].to_pylist())]
        keep = np.array([v is not None for v in k])&np.isin(shapely.get_type_id(g),(3,6))
        shapes.append(g[keep])
        kinds.append(np.array([v for v in k if v is not None],float)[np.isin(shapely.get_type_id(g[[v is not None for v in k]]),(3,6))])
    g, k = np.concatenate(shapes), np.concatenate(kinds).astype(int)
    g = shapely.transform(g,lambda p:(p-[X0,Y0])*[KX,KY])
    order = np.argsort(-shapely.area(g),kind='stable')
    return g[order],k[order]


def world(x, n):
    """WorldCover class of each cell: the most common of nine samples."""
    lon, lat = X0+x/KX, Y0+n/KY
    votes = np.zeros((11,len(n),len(x)),np.uint8)
    third = CELL/3
    for a in np.unique(np.floor(lon/3)*3).astype(int):
        for b in np.unique(np.floor(lat/3)*3).astype(int):
            path = RAW/f'S{-b:02}E{a:03}.tif'
            i, j = np.where(np.floor(lon/3)*3==a)[0], np.where(np.floor(lat/3)*3==b)[0]
            if not path.exists() or not len(i) or not len(j):
                continue
            with rasterio.open(path) as r:
                size = 3/r.width
                col = lambda v:np.clip(np.floor((X0+v/KX-a)/size),0,r.width-1).astype(int)
                row = lambda v:np.clip(np.floor((b+3-(Y0+v/KY))/size),0,r.height-1).astype(int)
                c0, c1, r0, r1 = col(x[i[0]]-CELL),col(x[i[-1]]+CELL),row(n[j[-1]]+CELL),row(n[j[0]]-CELL)
                img = r.read(1,window=((r0,r1+1),(c0,c1+1)))
                for dx in (-third,0,third):
                    for dn in (-third,0,third):
                        part = img[row(n[j]+dn)-r0][:,col(x[i]+dx)-c0]//10
                        np.put_along_axis(votes[:,j[0]:j[-1]+1,i[0]:i[-1]+1],part[None],
                            np.take_along_axis(votes[:,j[0]:j[-1]+1,i[0]:i[-1]+1],part[None],0)+1,0)
    # Mangroves have 95.
    return votes.argmax(0), votes


def calm(kinds):
    """No single cells: each takes the most common kind around it, small spots go."""
    best, most = kinds.copy(), np.zeros(kinds.shape,np.float32)
    for k in range(10):
        near = ndimage.uniform_filter((kinds==k).astype(np.float32),3)+(kinds==k)*.12
        best = np.where(near>most+1e-4,k,best)
        most = np.maximum(most,near)
    for k in range(1,10):
        label, count = ndimage.label(best==k)
        if count:
            small = np.bincount(label.ravel())<(40 if k in (SAND,GARDEN,FOREST) else 14)
            small[0] = False
            best[small[label]] = 0
    return best


def square(job):
    (cx,cy), land, areas, kinds = job
    PAD = 32
    x = cx*SQUARE+(np.arange(-PAD,SIDE+PAD)+.5)*CELL
    n = cy*SQUARE+(np.arange(-PAD,SIDE+PAD)+.5)*CELL
    # Heights every 128 m and their slope.
    gx, gn = x[::4]+48, n[::4]+48
    height = ndimage.uniform_filter(sample(gx,gn),3)
    dn, dx = np.gradient(height,128)
    zoom = lambda a:np.repeat(np.repeat(a,4,0),4,1)
    height, slope = zoom(height), zoom(ndimage.uniform_filter(np.hypot(dx,dn),3))
    lon, lat = np.meshgrid(X0+x/KX,Y0+n/KY)
    dry = np.zeros(lon.shape,bool)
    for w,s,e,t in DRY:
        dry |= (lon>w)&(lon<e)&(lat>s)&(lat<t)
    crop = np.where(dry|(height>1000)|(slope>.28),FIELD,RICE)

    seen, _ = world(x,n)
    out = np.zeros(seen.shape,np.uint8)
    out[seen==4] = crop[seen==4]
    out[seen==1] = np.where((slope>.16)|(height>900),FOREST,GARDEN)[seen==1]
    out[((seen==8)|(seen==9))&(height<4)] = POND
    out[(seen==6)&(height<10)] = SAND
    grid = Affine(CELL,0,x[0]-CELL/2,0,CELL,n[0]-CELL/2)
    if len(areas):
        burnt = rasterize(((g,int(k)+2) for g,k in zip(areas,kinds)),out_shape=out.shape,transform=grid,dtype=np.uint8)
        known = burnt>0
        k = burnt.astype(int)-2
        # A mapped forest often covers the villages and fields in it.
        known &= ~((k==FOREST)&((seen==4)|(seen==5)))
        out[known] = np.where(k==-1,crop,k)[known]
    out[seen==5] = 0
    shore = rasterize([land],out_shape=out.shape,transform=grid,dtype=np.uint8,all_touched=True)
    out[(shore==0)&(out!=MANGROVE)] = 0
    out = calm(out)[PAD:-PAD,PAD:-PAD].astype(np.uint8)
    if not out.any():
        return cx,cy,None,None
    # Each row only tells what is new since the row before.
    coded = out.copy()
    coded[1:] ^= out[:-1]
    parts = [out==RICE,out==FIELD,(out==FOREST)*1.+(out==MANGROVE)*.9+(out==TEA)*.75+(out==GARDEN)*.45,((out==POND)|(out==SALT))*1.]
    share = np.stack([np.asarray(p,np.float32).reshape(SIDE//WIDE,WIDE,SIDE//WIDE,WIDE).mean((1,3)) for p in parts],-1)
    return cx,cy,pack(coded.tobytes()),(share,np.bincount(out.ravel(),minlength=10))


def lands():
    rings = []
    for path in ['data/metro.bin.gz',*sorted(str(p) for p in Path('data').glob('metro-*.bin.gz'))]:
        raw = gzip.decompress(Path(path).read_bytes())
        rings += json.loads(raw[4:4+int.from_bytes(raw[:4],'little')])['land']
    return shapely.union_all([shapely.make_valid(shapely.Polygon(np.reshape(r,(-1,2)))) for r in rings])


def build():
    land = lands()
    areas, kinds = mapped()
    tree = shapely.STRtree(areas)
    west, south, east, north = land.bounds
    jobs = []
    shapely.prepare(land)
    for cy in range(int(south//SQUARE),int(north//SQUARE)+1):
        for cx in range(int(west//SQUARE),int(east//SQUARE)+1):
            box = shapely.box(cx*SQUARE,cy*SQUARE,(cx+1)*SQUARE,(cy+1)*SQUARE).buffer(1100)
            if land.intersects(box):
                here = np.sort(tree.query(box,'intersects'))
                jobs.append(((cx,cy),shapely.intersection(land,box),shapely.intersection(shapely.make_valid(areas[here]),box) if len(here) else areas[here],kinds[here]))
    out = Path('assets/cover')
    shutil.rmtree(out,ignore_errors=True)
    out.mkdir()
    with ProcessPoolExecutor(4) as pool:
        done = [r for r in pool.map(square,jobs,chunksize=4) if r[2]]
    ox, oy = min(r[0] for r in done), min(r[1] for r in done)
    step = SIDE//WIDE
    cols, rows = (max(r[0] for r in done)-ox+1)*step, (max(r[1] for r in done)-oy+1)*step
    shares, total, size = np.zeros((rows,cols,4),np.float32), np.zeros(10), 0
    for cx,cy,data,(share,count) in done:
        (out/f'{cx}_{cy}.bin.gz').write_bytes(data)
        shares[(cy-oy)*step:(cy-oy+1)*step,(cx-ox)*step:(cx-ox+1)*step] = share
        total += count
        size += len(data)
    meta = dict(cell=CELL*WIDE,west=ox*SQUARE,south=oy*SQUARE,width=cols,height=rows,squares=sorted([r[0],r[1]] for r in done))
    head = json.dumps(meta,separators=(',',':')).encode()
    # Sixteen steps are enough, one kind after the other.
    far = np.rint(shares*15).astype(np.uint8)*17
    raw = len(head).to_bytes(4,'little')+head+far.transpose(2,0,1).tobytes()
    Path('data/cover.bin.gz').write_bytes(pack(raw))
    print(len(done),'petak',size,'byte, ikhtisar',Path('data/cover.bin.gz').stat().st_size)
    print({NAMES[k]:round(v*CELL**2/1e6) for k,v in enumerate(total) if k},'km2')


if __name__=='__main__':
    fetch() if 'ambil' in sys.argv else build()
