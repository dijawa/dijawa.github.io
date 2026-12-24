"""Real footprints and roof colours for new towns and cities: pik, serpong, bandung, cirebon.

    python3 tools/build_clusters.py serpong

The regional tiles hold few of the houses and shophouses there. This replaces
their blocks inside one of AREAS with Overture outlines (OpenStreetMap, Google and
Microsoft) and reads the colour of every roof from satellite imagery.

A box looks the same after a full turn, so the roof is stored as whole turns
added to the angle of a block. src/dki.js reads it with roofOf().
Running this again gives the same tiles.
"""
import gzip, io, json, math, multiprocessing, struct, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
import requests
import shapely as sh
import shapely.ops
from PIL import Image
from build_metro import OUT, overview
from squeeze import pack

RELEASE = 'release/2026-12-16.0'
AREAS = dict(
    pik=sh.Polygon([(-19000,-17100),(-11900,-17100),(-8700,-11500),(-8700,-7350),
                    (-11950,-7350),(-12300,-10800),(-19000,-10800)]),
    # BSD City, Alam Sutera, Gading Serpong and the kampungs between them.
    serpong=sh.box(-27150,5250,-15600,19600),
    # Bandung and Cimahi, from Cibabat to Ujungberung. Run build_bandung.py first.
    bandung=sh.box(76600,74600,96200,86200),
    # The city of Cirebon. Run build_cirebon.py first.
    cirebon=sh.box(186400,55900,194800,66400),
)
NAME = sys.argv[1] if __name__=='__main__' else 'serpong'
AREA, RAW = AREAS[NAME], Path('raw')/NAME
TURN = 2*math.pi
SMALLEST = 26                               # m2, for outlines that a machine drew
# Order of ROOFS in src/dki.js.
WHITE, LIGHT, GREY, DARK, BROWN, ORANGE, TAN, BLUE = 1, 2, 3, 4, 5, -1, -2, -3

# Shophouses along the Riverwalk ring and in PIK 2 are on no map yet. Their ends come from
# satellite imagery: x1, z1, x2, z2, depth.
STRIPS = [
    (-10988,-10574,-10903,-10504,14),(-10901,-10496,-10806,-10413,14),(-10803,-10407,-10742,-10358,14),
    (-10738,-10348,-10651,-10269,14),(-10636,-10269,-10648,-10237,14),(-10656,-10214,-10664,-10194,13),
    (-10672,-10171,-10693,-10087,13),(-10694,-10078,-10741,-9952,13),(-10688,-9885,-10743,-9746,12),
    (-10752,-9733,-10827,-9598,12),(-10608,-10146,-10621,-10070,15),(-10628,-10062,-10676,-9923,15),
    (-11410,-10284,-11296,-10388,15),(-11527,-10180,-11422,-10272,15),(-11275,-10412,-11202,-10475,15),
    (-11196,-10484,-11108,-10559,15),(-11093,-10584,-11064,-10595,14),(-11052,-10598,-11005,-10593,14),
    (-10999,-10590,-10970,-10563,14),(-15397,-15069,-15189,-15070,20),(-15187,-15070,-15073,-15051,17),
]
# Terraced houses built after the outlines were drawn, in the same form.
ROWS = [
    (-15274,-15292,-15228,-15292,11),(-15199,-15291,-15104,-15288,11),(-15287,-15280,-15104,-15275,13),(-15344,-15258,-15105,-15247,11),
    (-15230,-15239,-15105,-15234,13),(-15232,-15211,-15108,-15208,12),(-15363,-15203,-15108,-15189,15),(-15280,-15168,-15108,-15161,15),
    (-15348,-15155,-15108,-15144,11),(-15350,-15128,-15108,-15117,11),(-15238,-15106,-15103,-15100,14),(-17111,-13952,-17065,-13910,18),
    (-17132,-13935,-17086,-13892,18),(-17153,-13917,-17105,-13875,18),(-17184,-13892,-17122,-13848,18),(-17207,-13865,-17140,-13821,18),
    (-17230,-13844,-17153,-13800,18),(-17251,-13821,-17163,-13781,17),(-17259,-13794,-17180,-13752,17),(-16949,-14112,-16909,-14073,16),
]


def footprints():
    """Overture outlines in scene metres."""
    path = RAW/'building.json'
    if path.exists():
        return json.loads(path.read_text())
    import pyarrow.parquet as pq, pyarrow.compute as pc
    import fetch_overture as o
    x0, z0, x1, z1 = AREA.bounds
    lon, lat = lambda x: 106.83514671+x/110672.83, lambda z: -6.18118404-z/110540
    want = lon(x0), lat(z1), lon(x1), lat(z0)
    def one(item):
        key, size = item
        f = pq.ParquetFile(io.BufferedReader(o.HF(f'{o.B}/{key}',size),buffer_size=1<<20))
        names = [f.metadata.schema.column(i).path for i in range(f.metadata.num_columns)]
        ix = {n:names.index('bbox.'+n) for n in ('xmin','xmax','ymin','ymax')}
        groups = []
        for r in range(f.metadata.num_row_groups):
            s = {n:f.metadata.row_group(r).column(i).statistics for n,i in ix.items()}
            if s['xmin'].min<=want[2] and s['xmax'].max>=want[0] and s['ymin'].min<=want[3] and s['ymax'].max>=want[1]:
                groups.append(r)
        if not groups:
            return []
        t = f.read_row_groups(groups,columns=['names','height','num_floors','geometry','bbox','sources'])
        b = t.column('bbox').combine_chunks()
        return t.filter(pc.and_(pc.and_(pc.greater(b.field('xmin'),want[0]),pc.less(b.field('xmax'),want[2])),
            pc.and_(pc.greater(b.field('ymin'),want[1]),pc.less(b.field('ymax'),want[3])))).to_pylist()
    rows = []
    with ThreadPoolExecutor(16) as pool:
        for r in (r for part in pool.map(one,o.keys(f'{RELEASE}/theme=buildings/type=building/')) for r in part):
            g = sh.from_wkb(r['geometry'])
            p = max(getattr(g,'geoms',[g]),key=lambda q:q.area)
            rows.append(dict(n=(r['names'] or {}).get('primary'),h=r['height'],f=r['num_floors'],s=r['sources'][0]['dataset'],
                p=[[round((a-106.83514671)*110672.83,2),round(-(b+6.18118404)*110540,2)] for a,b,*_ in p.exterior.coords]))
    RAW.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(rows))
    return rows


class Imagery:
    """Satellite mosaic at zoom 17, about 1.2 m for a pixel."""
    ZOOM = 17
    def __init__(self):
        path, note = RAW/'citra.png', RAW/'citra.txt'
        Image.MAX_IMAGE_PIXELS = None
        if not path.exists():
            x0, z0, x1, z1 = AREA.bounds
            a, b = self.tile(x0,z0), self.tile(x1,z1)
            u, v, w, h = int(a[0]), int(a[1]), int(b[0]-int(a[0]))+1, int(b[1]-int(a[1]))+1
            im, session = Image.new('RGB',(w*256,h*256)), requests.Session()
            url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%d/%d/%d'
            get = lambda t: (t,session.get(url%(self.ZOOM,v+t[1],u+t[0]),timeout=30).content)
            with ThreadPoolExecutor(16) as pool:
                for (i,j),data in pool.map(get,[(i,j) for i in range(w) for j in range(h)]):
                    im.paste(Image.open(io.BytesIO(data)),(i*256,j*256))
            RAW.mkdir(parents=True,exist_ok=True)
            im.save(path,compress_level=1)
            note.write_text(f'{u} {v}')
        self.u, self.v = map(int,note.read_text().split())
        self.data = np.asarray(Image.open(path).convert('RGB'))

    def tile(self, x, z):
        n = 2**self.ZOOM
        lat = np.radians(-6.18118404-z/110540)
        return (106.83514671+x/110672.83+180)/360*n, (1-np.arcsinh(np.tan(lat))/math.pi)/2*n

    def roof(self, x, z, w, d, angle):
        """Median colour of the middle of a roof."""
        a, b = np.meshgrid(np.linspace(-.3,.3,5)*w,np.linspace(-.3,.3,5)*d)
        c, s = math.cos(angle), math.sin(angle)
        # Same turn as Three.js rotateY.
        xs, zs = x+a*c+b*s, z-a*s+b*c
        px, py = self.tile(xs.ravel(),zs.ravel())
        i = np.clip(((px-self.u)*256).astype(int),0,self.data.shape[1]-1)
        j = np.clip(((py-self.v)*256).astype(int),0,self.data.shape[0]-1)
        return np.median(self.data[j,i],axis=0)

    def colour(self, x, z, w, d, angle):
        return colour(self.roof(x,z,w,d,angle))

    def row_is_white(self, x, z, w, d, angle):
        """Imagery and outlines can be some metres apart, so look beside a row too."""
        for t in (0,-4,4,-7,7,-9,9):
            rgb = self.roof(x+math.sin(angle)*t,z+math.cos(angle)*t,w,d,angle)
            if min(rgb)>196:
                return True
        return False

    def strips(self, taken):
        """Long white roofs that no outline covers."""
        from scipy import ndimage
        x0, z0, x1, z1 = AREA.bounds
        a, b = self.tile(x0,z0), self.tile(x1,z1)
        step, down = (x1-x0)/((b[0]-a[0])*256), (z1-z0)/((b[1]-a[1])*256)
        i0, j0 = (a[0]-self.u)*256, (a[1]-self.v)*256
        bright = ndimage.binary_opening(self.data.min(axis=2)>200,np.ones((3,3)))
        labels, count = ndimage.label(bright,np.ones((3,3)))
        for part,where in enumerate(ndimage.find_objects(labels),1):
            j, i = np.nonzero(labels[where]==part)
            if not 90<len(i)<9000:
                continue
            xs, zs = x0+(i+where[1].start+.5-i0)*step, z0+(j+where[0].start+.5-j0)*down
            box = sh.minimum_rotated_rectangle(sh.MultiPoint(np.c_[xs,zs]))
            if box.geom_type!='Polygon' or not AREA.contains(box.centroid):
                continue
            c = np.array(box.exterior.coords)
            e = c[1:3]-c[:2]
            size = np.hypot(*e.T)+step
            i = int(size[1]>size[0])
            w, d = size[i], size[1-i]
            if d<8.5 or d>22 or w<24 or w/d<1.9 or len(xs)*step*step/(w*d)<.7:
                continue
            if any(p.buffer(5).intersection(box).area>.12*box.area for p in taken.geometries[taken.query(box.buffer(6))]):
                continue
            yield box.centroid.x,box.centroid.y,w,d,math.atan2(-e[i][1],e[i][0])


def colour(rgb):
    r, g, b = (float(v) for v in rgb)
    high, spread = max(r,g,b), max(r,g,b)-min(r,g,b)
    warm = r-b
    if g>r+6 and g>=b:                     # a tree above the roof
        return GREY
    if b>r+34 and high>110:                # a bluish dark roof is still dark
        return BLUE
    if NAME!='pik' and warm>21 and spread/high>.16 and high<=165:
        return BROWN if r<128 else ORANGE  # weathered clay tiles
    if warm>34 and spread/high>.22:
        return ORANGE if r>150 else BROWN if r>95 else DARK
    if warm>20 and high>150:
        return TAN if high<235 else WHITE
    return WHITE if high>205 else LIGHT if high>158 else GREY if high>98 else DARK


def units(x, z, w, d, angle, width):
    """A row of houses or shops, one box for each address."""
    rows, n = (2 if d>21 else 1), max(1,round(w/width))
    for r in range(rows):
        for i in range(n):
            a, b = ((i+.5)/n-.5)*w, ((r+.5)/rows-.5)*d
            yield (x+a*math.cos(angle)+b*math.sin(angle),z-a*math.sin(angle)+b*math.cos(angle),
                   w/n,d/rows,angle)


def slabs(poly, out, depth=0):
    """Boxes that cover an outline; an L or U shape becomes several."""
    box = sh.minimum_rotated_rectangle(poly)
    if box.geom_type!='Polygon' or box.area<1:
        return
    c = np.array(box.exterior.coords)
    e = c[1:3]-c[0:2]
    size = np.hypot(*e.T)
    if min(size)<2.6:
        return
    if poly.area/box.area>.8 or depth>3 or poly.area<120:
        i = int(size[1]>size[0])
        w, d = size[i], size[1-i]
        k = math.sqrt(max(.62,min(1,poly.area/box.area)))
        m = box.centroid
        out.append((m.x,m.y,w*k if k<.95 else w,d*k if k<.95 else d,math.atan2(-e[i][1],e[i][0])))
        return
    i = int(size[1]>size[0])
    axis, side = e[i], e[1-i]
    best = None
    for t in (.25,.375,.5,.625,.75):        # cut where both halves fill their box best
        a = c[0 if i==0 else 1]+axis*t
        line = sh.LineString([a-side*1.5,a+side*1.5])
        halves = [g for g in sh.ops.split(poly,line).geoms if g.area>8]
        fill = sum(sh.minimum_rotated_rectangle(g).area for g in halves)
        if len(halves)>1 and (best is None or fill<best[0]):
            best = fill, halves
    if best is None:
        out.append((box.centroid.x,box.centroid.y,size[i]*.85,size[1-i]*.85,math.atan2(-axis[1],axis[0])))
        return
    for g in best[1]:
        slabs(g,out,depth+1)


WORK = {}
def house(i):
    return list(boxes(i,**WORK))


def boxes(i, sky, rows, tree, used):
    """Coloured boxes for one outline."""
    p, r, _ = rows[i]
    out = []
    slabs(p,out)
    row = sum(used[j] and j<i for j in tree.query(p.buffer(.7),'intersects'))
    for x,z,w,d,a in out:
        c = sky.colour(x,z,w,d,a)
        high = r['h'] or r['f'] and max(3.2,r['f']*(3.9 if r['f']>8 else 3.5))
        strip = w>22 and w/d>(1.4 if d>21 else 2) and 8<d<36 and not (high and high>24)
        if strip and p.area<4200 and (d<22 or c in (GREY,DARK)):
            if sky.row_is_white(x,z,w,d,a):
                for u in units(x,z,w,min(d,21),a,9):
                    yield *u,high or 14.8,WHITE
                continue
            if c in (GREY,DARK,LIGHT):  # terraced houses
                for u in units(x,z,w,d,a,8):
                    yield *u,high or 8.4,GREY if c==LIGHT else c
                continue
        if p.area>600 and c in (ORANGE,BROWN):
            c = TAN                     # metal warehouse roofs
        if not high:
            if p.area>900:
                high = 11.6 if c in (WHITE,LIGHT) else 10.8
            elif c in (WHITE,LIGHT) and d>8.5 and p.area>60 and row:
                high = 14.8             # shophouses drawn one by one
            elif NAME!='pik' and c in (ORANGE,BROWN,TAN,BLUE) and p.area<130:
                high = 4.8              # single storey kampung houses
            else:
                high = 8.4 if p.area>48 else 4.2
        yield x,z,w,d,a,high,c


def blocks(sky=None):
    sky, rows = sky or Imagery(), []
    for r in footprints():
        if len(r['p'])<4:
            continue
        p = sh.make_valid(sh.Polygon(r['p']))
        if p.geom_type!='Polygon':
            p = max((g for g in getattr(p,'geoms',[]) if g.geom_type=='Polygon'),key=lambda g:g.area,default=None)
        if p is None or not AREA.contains(p.centroid):
            continue
        mapped = r['s']=='OpenStreetMap'
        if p.area<(14 if mapped else SMALLEST):
            continue
        rows.append((p,r,mapped))
    # Mapped outlines first: a machine drawn one on top of them is a double.
    rows.sort(key=lambda t:(not t[2],-t[0].area))
    tops = [r['h'] or 3.6*(r['f'] or 2) for _,r,_ in rows]
    stacked = lambda i,j:rows[i][2] and rows[j][2] and max(tops[i],tops[j])>max(24,1.7*min(tops[i],tops[j]))
    strips = []
    for (x1,z1,x2,z2,d),width,h,c in (
            [(r,9,14.8,WHITE) for r in STRIPS]+[(r,6,8.4,DARK) for r in ROWS] if NAME=='pik' else []):
        strips.append(sh.LineString([(x1,z1),(x2,z2)]).buffer(d/2,cap_style='flat'))
        for x,z,w,e,a in units((x1+x2)/2,(z1+z2)/2,math.hypot(x2-x1,z2-z1),d,math.atan2(-(z2-z1),x2-x1),width):
            yield x,z,w,e,a,h,c
    tree = sh.STRtree([p for p,_,_ in rows])
    shut = sh.unary_union(strips)
    used = np.zeros(len(rows),bool)
    for i,(p,r,mapped) in enumerate(rows):
        if p.intersection(shut).area>.25*p.area:
            continue
        # A tower and the mapped podium below it both stay.
        if any(used[j] and not stacked(i,j) and p.intersection(rows[j][0]).area>.3*min(p.area,rows[j][0].area) for j in tree.query(p,'intersects')):
            continue
        used[i] = True
    WORK.update(sky=sky,rows=rows,tree=tree,used=used)
    with multiprocessing.get_context('fork').Pool(4) as pool:
        for part in pool.imap(house,np.flatnonzero(used).tolist(),400):
            yield from part
    taken = sh.STRtree([p for i,(p,_,_) in enumerate(rows) if used[i]]+strips)
    found = 0
    for x,z,w,d,a in sky.strips(taken):
        found += 1
        for u in units(x,z,w,min(d,21),a,9):
            yield *u,14.8,WHITE
    print('deret putih tanpa peta',found)


def main():
    name = 'metro-cirebon' if NAME=='cirebon' else 'metro'
    raw = gzip.decompress(Path(f'data/{name}.bin.gz').read_bytes())
    index = json.loads(raw[4:4+struct.unpack_from('<I',raw)[0]])
    venues = json.loads(gzip.decompress(Path('data/venues.bin.gz').read_bytes()))
    made = [b for b in blocks() if AREA.contains(sh.Point(b[0],b[1]))]
    if NAME=='bandung':                     # nothing under the high-speed line or in its hills
        from bandung_area import tracks
        line = sh.union_all([g for _,g in tracks()])
        sh.prepare(line)
        made = [b for b in made if not line.dwithin(sh.Point(b[0],-b[1]),7+max(b[2:4])/2)]
    grounds = AREA.buffer(1)                # half metre steps in the tiles
    pos = np.array([(b[0],b[1]) for b in made])
    x0, z0, x1, z1 = AREA.bounds
    tiles = [t for t in index['tiles'] if t['count'] and not t['id'].startswith('pik')
             and t['bounds'][0]<x1 and t['bounds'][2]>x0 and -t['bounds'][3]<z1 and -t['bounds'][1]>z0]
    # Several tiles overlap along the edge of Jakarta: take the smallest one.
    owner = np.full(len(made),-1)
    size = lambda t:(t['bounds'][2]-t['bounds'][0])*(t['bounds'][3]-t['bounds'][1])
    for k,t in sorted(enumerate(tiles),key=lambda kt:-size(kt[1])):
        w, s, e, n = t['bounds']
        owner[(pos[:,0]>=w)&(pos[:,0]<e)&(-pos[:,1]>=s)&(-pos[:,1]<n)] = k
    print('di luar petak',(owner<0).sum(),'dari',len(made))
    for k,entry in enumerate(tiles):
        path = OUT/('metro-'+entry['id']+'.bin.gz')
        raw = gzip.decompress(path.read_bytes())
        end = 4+struct.unpack_from('<I',raw)[0]
        meta = json.loads(raw[4:end])
        old = np.frombuffer(raw[end:],'<i2').reshape(-1,6)
        shops = {row[2] for row in venues.get(entry['id'],[]) if row[2]>=0}
        shops |= {i for row in venues.get(entry['id'],[]) for i in (row[6] if len(row)>6 else []) if i>=0}
        keep = [i for i,b in enumerate(old) if i in shops or not grounds.contains(sh.Point(meta['x']+b[0]/2,-meta['y']-b[1]/2))]
        seat = {i:j for j,i in enumerate(keep)}
        for row in venues.get(entry['id'],[]):
            row[2] = seat.get(row[2],-1)    # some have no block
            if len(row)>6:
                row[6] = [seat.get(i,-1) for i in row[6]]
        fresh = []
        for i in np.flatnonzero(owner==k):
            x,z,w,d,a,h,c = made[i]
            if any(h<1.7*max(24,old[j,5]/10) and math.hypot(meta['x']+old[j,0]/2-x,-meta['y']-old[j,1]/2-z)<max(old[j,2:4])/9 for j in shops):
                continue
            a = (a+math.pi/2)%math.pi-math.pi/2
            if c==5 and a>0:                # keep within 16 bits
                a -= math.pi
            fresh.append([round((x-meta['x'])*2),round((-z-meta['y'])*2),round(w*4),round(d*4),round((a+c*TURN)*1000),round(h*10)])
        if not fresh:
            continue
        new = np.vstack([old[keep],np.array(fresh,'<i2').reshape(-1,6)]).astype('<i2')
        meta['count'] = entry['count'] = len(new)
        head = json.dumps(meta,separators=(',',':')).encode()
        head += b' '*(len(head)%2)
        path.write_bytes(gzip.compress(struct.pack('<I',len(head))+head+new.tobytes(),mtime=0))
        print(entry['id'],len(old),'->',len(new))
    Path('data/venues.bin.gz').write_bytes(pack(json.dumps(venues,separators=(',',':')).encode()))
    if NAME=='cirebon':
        return overview(index,index['grid'],name)
    overview(index)


if __name__=='__main__':
    main()
