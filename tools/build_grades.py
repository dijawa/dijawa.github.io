"""Recover grade separation from the same OpenFreeMap tiles as build_metro.py."""
import gzip
import heapq
import json
import math
from collections import defaultdict
from pathlib import Path

import shapely as sh
from mapbox_vector_tile.decoder import TileData
from build_metro import coverage, tile_list, CACHE, OUT
from region_tiles import min_length, parts, points, routes
from squeeze import pack


def roads(name):
    raw = gzip.decompress((OUT / f"metro-{name}.bin.gz").read_bytes())
    return json.loads(raw[4:4+int.from_bytes(raw[:4], "little")])["roads"]


def attributes(t, clip, include_minor=False, keep_links=False):
    name = "%s-%s-%s.pbf" % t
    path = Path("raw/dki") / name
    tile = TileData((path if path.exists() else CACHE / name).read_bytes())
    def project(x, y):
        lon = (t.x + x/4096)/16384*360 - 180
        lat = math.degrees(math.atan(math.sinh(math.pi*(1-2*(t.y+y/4096)/16384))))
        return ((lon-106.83514670871315)*110672.82753326274, (lat+6.181184035345233)*110540)

    for layer in tile.tile.layers:
        if layer.name != "transportation":
            continue
        vals = [tile.parse_value(v) for v in layer.values]
        for f in layer.features:
            if f.type != 2:
                continue
            p = {layer.keys[k]: vals[v] for k,v in zip(f.tags[::2],f.tags[1::2])}
            cls = routes.get(p.get("class"), 99)
            level = int(p.get("layer", 0))
            if p.get("brunnel") == "tunnel":
                level = min(-1, level)
            elif p.get("brunnel") == "bridge":
                level = max(1, level)
            if cls > 7 or (not level and cls > (5 if include_minor else 4)):
                continue
            g = sh.geometry.shape(tile.parse_geometry(f.geometry, f.type, layer.extent, True, project))
            if not clip.contains(g):
                g = g.intersection(clip)
            for line in parts(g, "LineString"):
                if line.length > min_length(cls,keep_links):
                    yield cls, points(line.simplify(2).coords), (level, int(p.get("oneway",0)), int(p.get("ramp",0)), p.get("access")=="no")


def extract():
    output = {}
    for t, clip in tile_list(coverage()[3]):
        name = f"{t.x}-{t.y}"
        lookup = {(c,tuple(p)):a for c,p,a in attributes(t,clip)}
        rows = {}
        tile = roads(name)
        for i,(cls,pts) in enumerate(tile):
            a = lookup.pop((cls,tuple(pts)),None)
            if a:
                rows[i] = a
        output[name] = rows
        if any(cls < 5 and i not in rows for i,(cls,_) in enumerate(tile)):
            raise ValueError(f"Regional roads do not match the vector cache in {name}")
        if len(output)%200 == 0:
            print(len(output), flush=True)
    return output


def build(attributes_by_tile):
    # Work on the quantised centre lines actually rendered. A tile edge is
    # just another shared node. A geometric crossing is NOT a junction.
    edges = []
    rail_bridges = []
    graph = defaultdict(list)
    seeds = {}
    for name, tags in attributes_by_tile.items():
        tile = roads(name)
        for i,(level,one,ramp,closed) in tags.items():
            cls, pts = tile[i]
            line = sh.LineString(zip(pts[::2],pts[1::2]))
            if cls == 7:
                if level == 1:
                    rail_bridges.append(line)
                continue
            a,b = line.coords[0],line.coords[-1]
            edges.append((name,i,cls,one,ramp,closed,level,line))
            graph[a].append((b,line.length))
            graph[b].append((a,line.length))
            if level:
                # Small neighbourhood bridges often span a drain. Avoid
                # imposing motorway clearances on every short local span.
                rise = 7.2*min(level,3) if level>0 else -5.7
                if cls>=5 and level>0:
                    rise = min(rise, max(1.2,line.length*.065))
                for node in (a,b):
                    if abs(rise)>abs(seeds.get(node,0)):
                        seeds[node] = rise

    # Extend the approaches beyond the tagged span on adjoining roads.
    # Lower levels take precedence over the continuation of a higher ramp.
    grade = .08
    heights = seeds.copy()
    queue = [(-abs(h),node) for node,h in seeds.items()]
    heapq.heapify(queue)
    while queue:
        cost,node = heapq.heappop(queue)
        for other,length in graph[node]:
            h = -cost-grade*length
            if other not in seeds and h>abs(heights.get(other,0)):
                heights[other] = math.copysign(h,heights[node])
                heapq.heappush(queue,(-h,other))

    rail = sh.STRtree(rail_bridges)
    # Vector tiles sometimes merge the through road past a branch. An end
    # lying on another deck of the same level is not a descent to ground.
    decks = defaultdict(list)
    for *_,level,line in edges:
        if level:
            decks[level].append(line)
    nearby = {level:sh.STRtree(lines) for level,lines in decks.items()}
    result = defaultdict(dict)
    for name,i,cls,one,ramp,closed,level,line in edges:
        length = line.length
        anchors = {}
        for s,node in [(0,line.coords[0]),(length,line.coords[-1])]:
            connected = len(graph[node])>1 or (level and len(nearby[level].query(
                sh.Point(node),predicate="dwithin",distance=1.6))>1)
            anchors[s] = heights.get(node,0) if connected else 0
        if level:
            # Dead ends (including isolated minor bridges) meet grade.
            rise = 7.2*min(level,3) if level>0 else -5.7
            run = min(length/2,abs(rise)/grade)
            peak = math.copysign(min(abs(rise),length*.085),rise)
            if not anchors[0]:
                anchors[run] = peak
            if not anchors[length]:
                anchors[length-run] = peak
        else:
            # The suburban rail bed stays at its existing datum. Depress the
            # crossing road only where the map explicitly marks a rail bridge.
            for j in rail.query(line,predicate="crosses"):
                for cross in parts(line.intersection(rail_bridges[j]),"Point"):
                    at = line.project(cross)
                    if (anchors[0]<=0 or at>=90) and (anchors[length]<=0 or length-at>=90):
                        anchors[at] = -5.7
        if not any(anchors.values()) and not (one and (cls==0 or ramp)):
            continue

        profile = []
        prev = None
        for s,h in sorted(anchors.items()):
            if prev is not None:
                t,y = prev
                # Leave the middle of long approaches at grade. Keep short
                # connections between consecutive spans on the upper deck.
                end, start = t+abs(y)/grade, s-abs(h)/grade
                if not level and start>end+1 and not (h*y>0 and s-t<220):
                    if y:
                        profile.extend((round(end,2),0))
                    if h:
                        profile.extend((round(start,2),0))
                elif h*y<0:
                    profile.extend((round(t+(s-t)*abs(y)/(abs(h)+abs(y)),2),0))
            profile.extend((round(s,2),round(h,2)))
            prev = s,h
        lanes = (1 if ramp else [3,2,2,2,1,1,1][cls]) if one else -2
        result[name][i] = [lanes, int(closed or cls>=5), profile]
    limit_slopes(result,edges)
    protect_crossings(result)
    return result


def limit_slopes(result,edges):
    # Bound short transitions (including direct bridge-to-tunnel links)
    # without separating coincident ends on either side of a tile boundary.
    graph = defaultdict(list)
    heights, refs = {}, []
    for name,i,*_,line in edges:
        if i not in result[name]:
            continue
        profile = result[name][i][2]
        for j in range(0,len(profile),2):
            node = (line.coords[0] if not j else line.coords[-1] if j==len(profile)-2
                    else (name,i,j))
            h = profile[j+1]
            if j:
                cost = .13*(profile[j]-profile[j-2])
                graph[node].append((prev,cost))
                graph[prev].append((node,cost))
            heights[node] = abs(h)
            refs.append((profile,j+1,node))
            prev = node
    queue = [(h,i,p) for i,(p,h) in enumerate(heights.items())]
    heapq.heapify(queue)
    serial = len(queue)
    while queue:
        h,_,p = heapq.heappop(queue)
        if h>heights[p]:
            continue
        for q,cost in graph[p]:
            if heights[q]>h+cost:
                heights[q] = h+cost
                serial += 1
                heapq.heappush(queue,(h+cost,serial,q))
    for profile,j,node in refs:
        profile[j] = round(math.copysign(heights[node],profile[j]),2)


def protect_crossings(result):
    # Exclude pier stations near lower roads and railways. Store intervals
    # along the deck rather than duplicating all crossing geometry.
    for name,profiles in result.items():
        if not any(max(row[2][1::2])>3 for row in profiles.values()):
            continue
        tile = roads(name)
        lines = [sh.LineString(zip(p[::2],p[1::2])) for _,p in tile]
        index = sh.STRtree(lines)
        for i,row in profiles.items():
            if max(row[2][1::2])<=3:
                continue
            line = lines[i]
            blocked = []
            for j in sorted(index.query(line,predicate="dwithin",distance=13)):
                if i==j:
                    continue
                clearance = [13,12,10,8,6.5,5,4,7,6][tile[j][0]]
                if j in profiles:
                    lanes = abs(profiles[j][0])
                    clearance = lanes*1.75+2
                    # A neighbouring carriageway at the same height does
                    # not occupy the space underneath this one.
                    if min(profiles[j][2][1::2])>=max(row[2][1::2])-1:
                        continue
                for part in parts(line.intersection(lines[j].buffer(clearance,quad_segs=3)),"LineString"):
                    start,end = (line.project(sh.Point(part.coords[k])) for k in (0,-1))
                    blocked.append((math.floor(min(start,end)),math.ceil(max(start,end))))
            if blocked:
                merged = []
                for a,b in sorted(blocked):
                    if merged and a<=merged[-1]:
                        merged[-1] = max(merged[-1],b)
                    else:
                        merged.extend((a,b))
                row.append(merged)


def write(tags):
    data = build(tags)
    payload = json.dumps(data,separators=(',',':')).encode()
    Path('data/grades.bin.gz').write_bytes(pack(payload))
    print(len(data), 'tiles,',sum(map(len,data.values())), 'road profiles')


if __name__ == '__main__':
    write(extract())
