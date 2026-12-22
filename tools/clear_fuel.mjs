// Lists what the detailed Jakarta tiles give up for the stations. Without
// arguments it adds the rows to data/infrastructure.bin.gz. With `find` it
// prints the stations that those tiles draw themselves, for tools/build_fuel.py.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile, pieces, cut, tileScale } from '../src/details.js';
import { fuelLots } from '../src/models/fuel.js';

await MeshoptDecoder.ready;
const json=name=>JSON.parse(gunzipSync(readFileSync(`data/${name}.bin.gz`)));
const start=[(106.82752125-106.83514670871315)*110672.82753326274,(6.1836195-6.181184035345233)*110540];
function* tiles(layer){
  for(const [x,z,layers] of JSON.parse(readFileSync('assets/landmarks/tiles.json')))if(layers.includes(layer)){
    const raw=gunzipSync(readFileSync(`assets/landmarks/${layer}${x}_${z}.bin.gz`));
    yield [decodeTile(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),layer==='b'),
      new THREE.Vector3(start[0]+x*768,0,start[1]+z*768)];
  }
}

// Their canopies carry solar panels, with lamps below.
function drawn(){
  const groups=[];
  for(const [geometry,center] of tiles('m')){
    const pos=geometry.attributes.position.array,rgb=geometry.attributes.color.array;
    for(let i=0;i<pos.length;i+=3){
      const y=pos[i+1]/64,color=rgb.slice(i,i+3).join();
      if(y<4||y>8.6||!['22,38,64','247,198,0','13,102,194','0,142,59'].includes(color))continue;
      const p=[center.x+pos[i]/48,center.z+pos[i+2]/48,color];
      const g=groups.find(g=>Math.hypot(g[0][0]-p[0],g[0][1]-p[1])<27);
      if(g)g.push(p);else groups.push([p]);
    }
  }
  return groups.flatMap(g=>{
    const panels=g.filter(p=>p[2]==='22,38,64'),count=c=>g.filter(p=>p[2]===c).length;
    if(panels.length<100)return [];
    const mid=k=>(Math.min(...panels.map(p=>p[k]))+Math.max(...panels.map(p=>p[k])))/2;
    const brand=count('247,198,0')>15?'shell':count('13,102,194')>15?'vivo':count('0,142,59')>15?'bp':'pertamina';
    return [[+mid(0).toFixed(1),+(-mid(1)).toFixed(1),brand]];
  });
}

// Pieces of the tiles above 12 m, as [height, x, north, ...] outlines.
function tall(){
  const rows=[],whole=[{x:0,z:0}];
  for(const layer of 'bm')for(const [geometry,center] of tiles(layer)){
    whole[0]={x:center.x,z:center.z};
    for(const p of pieces(geometry,center,tileScale,whole,600))if(p.top>12&&p.foot<6&&Math.min(p.x1-p.x0,p.z1-p.z0)>4)
      rows.push([+p.top.toFixed(1),...new Set(p.points.filter((_,i)=>i%7%2===0&&i%7<6).map(([x,z])=>Math.round(x*2)/2+','+-Math.round(z*2)/2))].flatMap(v=>typeof v==='string'?v.split(',').map(Number):v));
  }
  writeFileSync('raw/tile-tall.json',JSON.stringify(rows));
  console.log(rows.length,'tall pieces');
}

if(process.argv[2]==='tall')tall();
else if(process.argv[2]==='find')console.log(JSON.stringify(drawn()));
else{
  const base=json('infrastructure'),lots=fuelLots(json('fuel'));
  const old=drawn().map(([x,n])=>[x,n,0,'station',24,24]);
  for(const [geometry,center] of tiles('b')){
    const plots=lots.filter(([x,n])=>Math.hypot(x-center.x,-n-center.z)<640).map(([x,n,a,,w,d])=>{
      const c=Math.cos(a),s=Math.sin(a);
      return {x,z:-n,a,w,d,at:(u,v)=>[(u-x)*c-(v+n)*s,(u-x)*s+(v+n)*c]};
    });
    if(!plots.length)continue;
    const found=pieces(geometry,center,tileScale,plots);
    for(const q of plots)for(const p of found){
      if(!cut(p,q))continue;
      const at=p.points.map(([x,z])=>q.at(x,z)),[u,v]=[0,1].map(k=>[Math.min(...at.map(r=>r[k])),Math.max(...at.map(r=>r[k]))]);
      const i=(u[0]+u[1])/2,j=(v[0]+v[1])/2,c=Math.cos(q.a),s=Math.sin(q.a);
      old.push([+(q.x+i*c+j*s).toFixed(1),+(-(q.z-i*s+j*c)).toFixed(1),+q.a.toFixed(3),'building',+((u[1]-u[0])/2+.4).toFixed(1),+((v[1]-v[0])/2+.4).toFixed(1)]);
    }
  }
  base.cleared=old;
  writeFileSync('data/infrastructure.bin.gz',gzipSync(JSON.stringify(base),{level:9}));
  console.log(old.length,'cleared');
}
