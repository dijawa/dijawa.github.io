"""Generate diorama props from cached OpenFreeMap z14 and rendered road/rail traces."""
import gzip
import json
import math
import re
from pathlib import Path
from collections import defaultdict

import shapely as sh
from mapbox_vector_tile.decoder import TileData
from squeeze import pack
from walkways import core

WIDTH = [22,20,16,12,9,6,4.5]


def storefront(kind, name):
    text = name.lower()
    if kind == 'convenience':
        compact = re.sub('[^a-z]', '', text)
        for brand in ('indomaretpoint','indomaret','alfamart','alfamidi','familymart','lawson'):
            if brand in compact:
                return brand
        return 'mini'
    if kind == 'pharmacy':
        if 'kimia farma' in text:
            return 'kimia'
        if re.search(r'k[- ]?24', text):
            return 'k24'
    # Restaurants keep their own names and designs. See build_dining.py.
    if kind in ('post_office','logistics','courier','company'):
        for word,key in [('jne','jne'),('j&t','jnt'),('sicepat','sicepat')]:
            if word in text.replace(' ',''):
                return key
    if 'puskesmas' in text and kind in ('hospital','clinic'):
        return 'puskesmas'
    if kind == 'police':
        return 'polsek' if 'polsek' in text else 'pospol' if 'pos' in text else 'police'
    if kind == 'school':
        for level in ('sd','smp','sma'):
            if re.search(r'\b'+level+r'(n|s|it)?\b',text):
                return level
    if kind == 'government':
        if 'kelurahan' in text or 'kantor lurah' in text:
            return 'lurah'
        if 'kecamatan' in text or 'kantor camat' in text:
            return 'camat'
    if kind == 'marketplace':
        return 'market'
    if kind == 'recycling':
        return 'tps'
    if kind in ('shelter','taxi') and 'ojek' in text:
        return 'ojek'
    if kind in ('bank','atm','fire_station','hospital','clinic','bus_stop'):
        return kind


def project(lon, lat):
    return ((lon-106.83514670871315)*110672.82753326274, (lat+6.181184035345233)*110540)


def features():
    result = {}
    for path in sorted([*Path("raw/dki").glob("*.pbf"), *Path("raw/metro").glob("*.pbf")]):
        tx, ty = map(int, path.stem.split("-")[:2])
        def xy(x, y):
            lon = (tx+x/4096)/16384*360-180
            lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(ty+y/4096)/16384))))
            return project(lon, lat)
        tile = TileData(path.read_bytes())
        for layer in tile.tile.layers:
            if layer.name not in ("poi","transportation","transportation_name"):
                continue
            vals = [tile.parse_value(v) for v in layer.values]
            for f in layer.features:
                if f.type != 1 and layer.name != "transportation":
                    continue
                p = {layer.keys[k]:vals[v] for k,v in zip(f.tags[::2],f.tags[1::2])}
                kind = p.get("subclass",p.get("class"))
                name = p.get("name","")
                if "rest area" in name.lower() or "tempat istirahat" in name.lower():
                    kind = "rest"
                if layer.name=='poi' and kind!='convenience':
                    shop=storefront(kind,name)
                    if shop:
                        kind='life/'+shop
                if f.type == 2 and p.get("brunnel")=="bridge" and kind in ("footway","pedestrian","path"):
                    kind="jpo"
                elif f.type != 1 or (not str(kind).startswith('life/') and kind not in ("toll_booth","convenience","rest","junction")):
                    continue
                geom = sh.geometry.shape(tile.parse_geometry(f.geometry,f.type,layer.extent,True,xy))
                c = geom.centroid
                # A footbridge beside a road may only span a canal. Preserve
                # its geometry so we can require a real road crossing below.
                result[kind,round(c.x),round(c.y)] = [kind,round(c.x,1),round(c.y,1),geom if kind=='jpo' else name]
    return list(result.values())



def roads():
    from squeeze import unpack_grades
    grades = json.load(gzip.open('data/grades.bin.gz'))
    for c,p in core()[1]:
        if c<=5 and len(p)>1:
            yield sh.LineString((x,-z) for x,z in p), c, None
    for path in sorted(Path("assets/metro").glob("metro-*.bin.gz")):
        b = gzip.decompress(path.read_bytes())
        tile = json.loads(b[4:4+int.from_bytes(b[:4],"little")])
        profiles = unpack_grades(grades.get(path.name[6:-7],{}))
        for i,(c,p) in enumerate(tile["roads"]):
            if c<=5 and len(p)>=4:
                yield sh.LineString(zip(p[::2],p[1::2])), c, profiles.get(str(i))


def angle(line, s):
    a = line.interpolate(max(0,s-5))
    b = line.interpolate(s+5)
    return round(math.atan2(b.y-a.y,b.x-a.x),4)


def point(p):
    return [round(p.x,1),round(p.y,1)]


def power():
    spans,seen = [],set()
    for way in json.load(open('raw/power.json'))['elements']:
        high = '500000' in way['tags'].get('voltage','')
        pts = [project(p['lon'],p['lat']) for p in way['geometry']]
        for a,b in zip(pts,pts[1:]):
            if max(abs(a[0]),abs(b[0]))>54000 or min(a[1],b[1])<-65500 or max(a[1],b[1])>15500:
                continue
            if math.dist(a,b)<45 or math.dist(a,b)>850:
                continue
            key=tuple(sorted((tuple(map(round,a)),tuple(map(round,b)))))
            if key not in seen:
                spans.append([*key[0],*key[1],int(high)])
                seen.add(key)
    return spans


def metres(deltas):
    pts=deltas.copy()
    for j in range(2,len(pts)):
        pts[j]+=pts[j-2]
    return [v/10 for v in pts]


def tracks():
    data=json.load(gzip.open('data/transit.bin.gz'))
    pieces=[list(zip(p[::2],p[1::2])) for p in map(metres,data.get('tracks',[]))]
    for r in data['routes']:
        if r['mode'] not in ('kai','krl'):
            continue
        for i,path in enumerate(r['paths']):
            if 'tracks' in path:
                pts=[]
                for t in path['tracks']:
                    p=pieces[t if t>=0 else ~t]
                    pts+=(p if t>=0 else p[::-1])[bool(pts):]
                pts=[v for p in pts for v in p]
            elif 'deltas' in path:
                pts=metres(path['deltas'])
            else:
                pts=path['points']
            yield r['id'],i,sh.LineString(zip(pts[::2],pts[1::2]))


def build(pois):
    lines,cls,grades=zip(*roads())
    grid=sh.STRtree(lines)
    paths=list(tracks())
    out=defaultdict(list)
    def nearby(p,r):
        return sorted(grid.query(p,predicate='dwithin',distance=r),key=lambda i:lines[i].distance(p))
    def flat(i,p):
        g=grades[i]
        if not g:
            return True
        if g[1]:
            return False
        d=lines[i].project(p)
        knots=g[2]
        return all(abs(h)<.3 for j,h in enumerate(knots[1::2])
                   if knots[max(0,2*j-2)]-8<=d<=knots[min(len(knots)-2,2*j+2)]+8)
    def spaced(kind,x,y,r):
        return all((a-x)**2+(b-y)**2>r*r for a,b,*_ in out[kind])
    def road(i,p):
        line=lines[i]
        s=line.project(p)
        return [*point(line.interpolate(s)),angle(line,s),WIDTH[cls[i]]]

    for kind,x,y,info in sorted(pois,key=lambda row:row[0]!='rest'):
        if kind.startswith('life/'):
            continue
        p=sh.Point(x,y)
        if kind in ('rest','convenience'):
            rest=kind=='rest'
            w,d=(33,21) if rest else (7,6)
            if not spaced('lots',x,y,135 if rest else 330 if kind=='convenience' else 95):
                continue
            for i in nearby(p,95 if rest else 42):
                if cls[i]==0 and not rest:
                    continue
                line=lines[i]
                q=line.interpolate(line.project(p))
                a=angle(line,line.project(q))
                if (x-q.x)*math.sin(a)-(y-q.y)*math.cos(a)>0:
                    a+=math.pi
                dist=max(p.distance(q),WIDTH[cls[i]]/2+d+1)
                u,v=round(q.x-dist*math.sin(a),1),round(q.y+dist*math.cos(a),1)
                if math.hypot(u-x,v-y)>d+7:
                    continue
                # Keep the lot clear of other carriageways and scheduled rails.
                if any(lines[j].distance(sh.Point(u,v))<WIDTH[cls[j]]/2+d*.8 for j in nearby(sh.Point(u,v),d+11)):
                    continue
                if any(t.distance(sh.Point(u,v))<w+9 for _,_,t in paths):
                    continue
                row=[u,v,round(a,4),kind]
                if kind=='convenience':
                    row.append(storefront(kind,info))
                out['lots'].append(row)
                break
            continue
        if kind=='jpo':
            for i in nearby(p,36):
                if cls[i] not in (1,2,3) or grades[i]:
                    continue
                hit=info.intersection(lines[i])
                if hit.is_empty or hit.geom_type!='Point':
                    continue
                u,v,a,width=road(i,hit)
                # A divided boulevard has two centre lines. Extend the
                # bridge to both outer kerbs instead of landing in traffic.
                dx,dn=-math.sin(a),math.cos(a)
                axis=sh.LineString([(u-25*dx,v-25*dn),(u+25*dx,v+25*dn)])
                lo,hi=-width/2,width/2
                for j in nearby(hit,25):
                    if j==i or cls[j]!=cls[i] or grades[j]:
                        continue
                    q=lines[j].intersection(axis)
                    if q.geom_type!="Point" or q.is_empty:
                        continue
                    if abs(math.cos(angle(lines[j],lines[j].project(q))-a))<.94:
                        continue
                    at=(q.x-u)*dx+(q.y-v)*dn
                    lo=min(lo,at-width/2)
                    hi=max(hi,at+width/2)
                u,v=round(u+(hi+lo)*dx/2,1),round(v+(hi+lo)*dn/2,1)
                if spaced('jpo',u,v,125):
                    out['jpo'].append([u,v,a,round(hi-lo,1)])
                break
            continue
        for i in nearby(p,36):
            if not flat(i,p):
                continue
            u,v,a,width=road(i,p)
            if kind=='toll_booth' and cls[i]<=1:
                if spaced('toll',u,v,27):
                    lanes=abs(grades[i][0]) if grades[i] else 2
                    out['toll'].append([u,v,a,lanes,round((lanes*3.5+(1.5 if lanes==1 else 1))/lanes,2) if grades[i] else width*.534])
                break
            if kind=='junction' and cls[i]==0 and info:
                if spaced('sign',u,v,240):
                    out['sign'].append([u,v,a,info,1])
                break


    # Use actual POIs and orient the entrance toward the closest at-grade road.
    # Reserve extra clearance at corners, by railway lines and near older lots.
    lots=sh.STRtree([sh.Point(r[:2]) for r in out['lots']])
    rail=sh.STRtree([t for _,_,t in paths])
    used=defaultdict(list)
    # Place general clinics last so they don't crowd out public health centres.
    for kind,x,y,info in sorted((p for p in pois if p[0].startswith('life/')),key=lambda p:(p[0]=='life/clinic',p[0])):
        key=kind[5:]
        if not (-50000<x<51000 and -63000<y<12000):
            continue
        if key in ('hospital','sd','smp','sma','market'):
            w,d=21,15
        elif key in ('lurah','camat','puskesmas','police','fire_station','polsek'):
            w,d=13,10
        elif key in ('atm','pospol','bus_stop','ojek'):
            w,d=4,3
        else:
            w,d=7,6
        if not spaced('life',x,y,55) or any((u-x)**2+(v-y)**2<1900**2 for u,v in used[key]):
            continue
        p=sh.Point(x,y)
        for i in nearby(p,d+28):
            if cls[i]==0 or not flat(i,p):
                continue
            line=lines[i]
            s=line.project(p)
            q=line.interpolate(s)
            a=angle(line,s)
            if (x-q.x)*math.sin(a)-(y-q.y)*math.cos(a)>0:
                a+=math.pi
            distance=max(p.distance(q),WIDTH[cls[i]]/2+d+1.8)
            u,v=round(q.x-distance*math.sin(a),1),round(q.y+distance*math.cos(a),1)
            centre=sh.Point(u,v)
            if p.distance(centre)>d+9 or len(lots.query(centre,'dwithin',w+28)) or len(rail.query(centre,'dwithin',w+9)):
                continue
            rect=sh.Polygon([(u+h*math.cos(a)-b*math.sin(a),v+h*math.sin(a)+b*math.cos(a))
                             for h,b in [(-w,-d),(-w,d),(w,d),(w,-d)]])
            if any(lines[j].distance(rect)<WIDTH[cls[j]]/2+.3 for j in nearby(centre,w+d+12)):
                continue
            used[key].append((u,v))
            out['life'].append([u,v,round(a,4),key,w,d])
            break

    for obj in json.load(open('raw/railway=level_crossing.json'))['elements']:
        p=sh.Point(project(obj['lon'],obj['lat']))
        choices=[]
        for i in nearby(p,11):
            if cls[i]<2 or not flat(i,p):
                continue
            for route,idx,t in paths:
                if not route.startswith('krl:') or t.distance(p)>17:
                    continue
                if route in ('krl:bogor','krl:nambo') and -2980<p.y<4260:
                    continue
                hit=lines[i].intersection(t)
                for q in sh.get_parts(hit):
                    if q.geom_type!='Point' or q.distance(p)>22:
                        continue
                    a=angle(lines[i],lines[i].project(q))
                    sin=abs(math.sin(a-angle(t,t.project(q))))
                    if sin>.52:
                        choices.append((p.distance(q),i,q,a,sin))
        if choices:
            _,i,q,a,sin=min(choices,key=lambda row:row[0])
            if spaced('cross',q.x,q.y,21):
                refs=[[r,k,round(t.project(q),1)] for r,k,t in paths if t.distance(q)<8]
                out['cross'].append([*point(q),a,WIDTH[cls[i]],round(7.5/sin,1),refs])

    towns=[('Jakarta',0,0),('Bogor',-4000,-46600),('Depok',-1600,-23700),
           ('Tangerang',-22700,800),('Bekasi',18000,-6800),('Cikarang',38000,-14000),
           ('Serpong',-19000,-15600),('Cibubur',7000,-20000),('Cibinong',2000,-33500)]
    for obj in json.load(open('raw/highway=traffic_signals.json'))['elements']:
        x,y=project(obj['lon'],obj['lat'])
        if not spaced('signals',x,y,58) or not spaced('cross',x,y,40):
            continue
        p=sh.Point(x,y)
        arms=[]
        for i in nearby(p,7):
            if not 1<=cls[i]<=4 or grades[i]:
                continue
            line=lines[i]
            s=line.project(p)
            for d in (-1,1):
                if not 0<=s+d*14<=line.length:
                    continue
                q=line.interpolate(s+d*14)
                a=angle(line,s+d*14)+(math.pi if d<0 else 0)
                if any(math.cos(a-b)>.8 for _,_,b,w in arms):
                    continue
                arms.append([*point(q),round(a,4),WIDTH[cls[i]]])
                if cls[i]<=2 and 0<=s+d*65<=line.length:
                    dest=line.interpolate(s+d*65)
                    u,v=point(dest)
                    if spaced('sign',u,v,350) and spaced('jpo',u,v,45):
                        b=angle(line,s+d*65)+(math.pi if d>0 else 0)
                        score=lambda t:math.cos(math.atan2(t[2]-v,t[1]-u)-b)-math.hypot(t[2]-v,t[1]-u)/100000
                        town=max(towns,key=score)
                        if score(town)>.55:
                            out['sign'].append([u,v,round(b,4),town[0],0])
        if arms:
            out['signals'].append([round(x,1),round(y,1),arms])
    out['power']=power()
    return out


if __name__=='__main__':
    result=build(features())
    print({k:len(rows) for k,rows in result.items()})
    Path('data/infrastructure.bin.gz').write_bytes(pack(json.dumps(result,separators=(',',':')).encode()))

