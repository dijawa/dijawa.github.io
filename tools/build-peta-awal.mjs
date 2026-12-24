// Writes data/awal.bin.gz: the outline of Jabodetabek, its large waters, main
// roads and railways, and which tile holds what. The loading screen draws this
// first, wherever the camera is. Run it again after a change to data/metro.bin.gz,
// data/jakpus.bin.gz or assets/metro: node tools/build-peta-awal.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { decodeJakpus } from '../src/jakpus.js';

const root=new URL('../',import.meta.url);
const open=path=>gunzipSync(readFileSync(new URL(path,root)));
function unpack(path){
  const raw=open(path);
  return JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)));
}

// Drop the points that lie within `limit` metres of the line without them.
export function simplify(pts,limit){
  const last=pts.length/2-1,keep=new Set([0,last]),todo=[[0,last]];
  while(todo.length){
    const [a,b]=todo.pop(),ax=pts[a*2],ay=pts[a*2+1],dx=pts[b*2]-ax,dy=pts[b*2+1]-ay,l=dx*dx+dy*dy;
    let far=limit,at=-1;
    for(let i=a+1;i<b;i++){
      const x=pts[i*2]-ax,y=pts[i*2+1]-ay,t=l?Math.max(0,Math.min(1,(x*dx+y*dy)/l)):0;
      const d=Math.hypot(x-t*dx,y-t*dy);
      if(d>far){far=d;at=i;}
    }
    if(at>0){keep.add(at);todo.push([a,at],[at,b]);}
  }
  return [...keep].sort((a,b)=>a-b).flatMap(i=>[pts[i*2],pts[i*2+1]]);
}
// Whole steps of `unit` metres from point to point compress well.
const unit=8;
function pack(pts){
  let x=0,y=0;
  const out=[];
  for(let i=0;i<pts.length;i+=2){
    const a=Math.round(pts[i]/unit),b=Math.round(pts[i+1]/unit);
    out.push(a-x,b-y);x=a;y=b;
  }
  return out;
}
const area=p=>{
  let sum=0;
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)sum+=p[j]*p[i+1]-p[i]*p[j+1];
  return Math.abs(sum)/2;
};

const region=unpack('data/metro.bin.gz'),core=decodeJakpus(new Uint8Array(open('data/jakpus.bin.gz')));
const roads=[[],[],[]],rails=[],water=[],green=[];
const line=(list,pts)=>list.push(pack(simplify(pts,16)));
for(const r of core.roads)if(r.cls<3)line(roads[r.cls],r.pts);
for(const r of core.rails)line(rails,r.pts);
for(const [ring] of core.waterPolys)if(area(ring)>25000)water.push(pack(simplify(ring,16)));
for(const {cls,rings:[ring]} of core.greens)if(cls!==5&&area(ring)>90000)green.push(pack(simplify(ring,24)));
for(const {id} of region.tiles){
  const tile=unpack('assets/metro/metro-'+id+'.bin.gz');
  for(const [cls,pts] of tile.roads){
    if(cls<3)line(roads[cls],pts);
    else if(cls===7)line(rails,pts);
  }
  for(const ring of tile.green)if(area(ring)>90000)green.push(pack(simplify(ring,24)));
  for(const ring of tile.water)if(area(ring)>25000)water.push(pack(simplify(ring,16)));
}
const data={unit,land:region.land.map(p=>pack(simplify(p,16))),roads,rails,water,green,
  edge:pack(simplify(core.boundary,60)),tiles:region.tiles.filter(t=>t.count||t.roads).map(t=>[t.id,...t.bounds])};
const file=gzipSync(JSON.stringify(data),{level:9});
writeFileSync(new URL('data/awal.bin.gz',root),file);
console.log('data/awal.bin.gz',file.length,'byte',roads.map(r=>r.length),rails.length,water.length);
