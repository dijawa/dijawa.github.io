"""Build simulated bus paths from OSM relations. Run with Python + shapely.
Save the JSON response to the Overpass query printed on missing input as raw/tbus.json.
"""
import json, math, heapq
from pathlib import Path
from collections import defaultdict
from shapely.geometry import LineString, Point

# Ordered way members except where platform/way order is broken. In those
# cases only traverse directed edges of this relation between named termini.
services = [
    ('Bandung','Metro Jabar Trans','#177599',[(14365267,18765871),(18766205,18766206),(18766207,18766208),(14298213,18770906),(14364569,15660998),(18771078,18771079)]),
    ('Semarang','Trans Semarang','#b71537',[(17859436,17859437),(17879137,),(18571522,)]),
    ('Surabaya','Suroboyo Bus','#d83735',[(9788759,9788760)]),
    ('Surabaya','Trans Jatim','#178557',[(17520665,),(17519350,),(17518647,)]),
    ('Yogyakarta','Trans Jogja','#278441',[(15570541,),(9215878,),(22329044,)]),
    ('Solo','Batik Solo Trans','#3673ad',[(18712480,),(18712913,)])]
ends = {15570541:('Halte Park and RIde Gamping','Malioboro 1'),
        9215878:('Terminal Jombor','Malioboro 1'),
        18712480:('Terminal Palur','Halte Stasiun Purwosari'),
        18712913:('Halte RS Jiwa/Taman Lansia','Terminal Kartasura')}
source=Path('raw/tbus.json')
if not source.exists():
    ids=','.join(str(i) for *_,groups in services for group in groups for i in group)
    raise SystemExit(f'[out:json][timeout:180];relation(id:{ids})->.r;.r out geom;way(r.r);out tags;node(r.r);out;')
elements=json.loads(source.read_bytes())['elements']
nodes,ways,rels=[{e['id']:e for e in elements if e['type']==t} for t in ('node','way','relation')]

def xy(g):
    return round((g['lon']-106.83514670871315)*110672.82753326274,1),round((g['lat']+6.181184035345233)*110540,1)

def trace(members,terminals):
    graph=defaultdict(dict)
    points=[]
    for m in members:
        if m['type']!='way' or m['role']:continue
        w=list(map(xy,m['geometry']))
        if not terminals:
            if not points:points=w
            else:
                if points[-1] not in (w[0],w[-1]) and points[0] in (w[0],w[-1]):points.reverse()
                if points[-1]==w[-1]:w.reverse()
                assert points[-1]==w[0]
                points.extend(w[1:])
            continue
        tags=ways[m['ref']].get('tags',{})
        ow=tags.get('oneway','yes' if tags.get('junction')=='roundabout' else 'no')
        for a,b in zip(w,w[1:]):
            if ow!='-1':graph[a][b]=math.dist(a,b)
            if ow in ('no','-1'):graph[b][a]=math.dist(a,b)
    if not terminals:return points
    start,end=[min(graph,key=lambda p:math.dist(p,q)) for q in terminals]
    queue=[(0,start)]
    prev={start:None}
    costs={start:0}
    while queue:
        d,u=heapq.heappop(queue)
        if u==end:
            while u:
                points.append(u)
                u=prev[u]
            return points[::-1]
        if d>costs[u]:continue
        for v,l in graph[u].items():
            if d+l<costs.get(v,math.inf):
                prev[v],costs[v]=u,d+l
                heapq.heappush(queue,(d+l,v))
    return []

stops={}
routes=[]
def path_for(i,reverse=False):
    members=rels[i]['members']
    platforms=next(rows for role in ('platform','stop') if (rows:=[nodes[m['ref']] for m in members if m['type']=='node' and m['role'].startswith(role)]))
    named={n['tags']['name']:xy(n) for n in platforms if n.get('tags',{}).get('name')}
    points=trace(members,[named[name] for name in ends.get(i,[])[::-1 if reverse else 1]])
    if not points:raise ValueError(i)
    # Preserve bridge endpoints and distinguish the elevated way from the
    # road passing underneath. OSM layer gives order, not height in metres.
    elevated=set()
    for m in members:
        if m['type']!='way' or m['role']:continue
        tags=ways[m['ref']].get('tags',{})
        if tags.get('bridge','no')=='no' or float(tags.get('layer','0'))<=0:continue
        w=list(map(xy,m['geometry']))
        elevated.update(frozenset(pair) for pair in zip(w,w[1:]))
    spans=[]
    at=0
    for a,b in zip(points,points[1:]):
        length=math.dist(a,b)
        if frozenset((a,b)) in elevated:
            if spans and spans[-1][1]==at:spans[-1][1]+=length
            else:spans.append([at,at+length])
        at+=length
    spans=[[round(a),round(b)] for a,b in spans if b-a>=75]
    line=LineString(points).simplify(.45)
    # Extra samples on the ramps for the surface mesh.
    if spans:
        coords=[line.coords[0]]
        at=0
        for a,b in zip(line.coords,list(line.coords)[1:]):
            d=math.dist(a,b)
            if any(start-110<at+d and end+110>at for start,end in spans):
                for k in range(1,math.ceil(d/12)):
                    coords.append(tuple(round(x+(y-x)*k/math.ceil(d/12),1) for x,y in zip(a,b)))
            coords.append(b)
            at+=d
        line=LineString(coords)
    calls=[]
    for n in platforms:
        name=n.get('tags',{}).get('name')
        if not name and i in (17518647,17520665) and n is platforms[-1]:name='Terminal Bunder'
        if not name:continue
        x,y=xy(n)
        if line.distance(Point(x,y))>45:continue
        at=round(line.project(Point(x,y)),1)
        calls.append((at,'bus:'+str(n['id']),name,x,y))
    rows=[]
    for at,key,name,x,y in sorted(calls):
        if rows and at-rows[-1][1]<45:continue
        stops[key]=dict(name=name.removeprefix('Halte ').replace('RIde','Ride'),x=x,n=y)
        rows.append([key,at])
    print(i,len(rows),round(line.length),stops[rows[0][0]]['name'],stops[rows[-1][0]]['name'])
    pts=[round(v*10) for p in line.coords for v in p]
    return dict(osm=i,spans=spans,calls=rows,deltas=[a-b for a,b in zip(pts,[0,0]+pts)])

for city,operator,color,groups in services:
    for group in groups:
        ref=rels[group[0]]['tags']['ref']
        paths=[path_for(i) for i in group]
        if group[0] in (15570541,9215878,18712480):
            paths.append(path_for(group[0],True))
        routes.append(dict(id='bus:'+str(group[0]),mode='bus',city=city,name=operator+' '+ref,color=color,routeId=ref,paths=paths))
Path('src/models/angkutan/bus.json').write_text(json.dumps(dict(stops=stops,routes=routes),separators=(',',':'))+'\n')
