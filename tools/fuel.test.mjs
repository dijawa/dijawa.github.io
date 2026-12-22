import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { prepareNetwork } from '../src/transit.js';
import { siteCatalog } from '../src/models/sites.js';
import { brands, forecourts, fuelCell, stationName } from '../src/models/fuel.js';
import { roadside } from '../src/models/roadside.js';
import { plots } from '../src/models/dining.js';
import { fuelPlaces } from '../src/infrastructure.js';
import { clearLots, tileScale } from '../src/details.js';
import { parkingPose } from '../src/parking.js';
import { release } from '../src/viewport.js';

const json=file=>JSON.parse(gunzipSync(readFileSync(new URL('../data/'+file+'.bin.gz',import.meta.url))));
const rows=json('fuel'),fixed=json('infrastructure');

test('stations of every brand cover the whole region',()=>{
  const count=Object.groupBy(rows,r=>r[3]);
  assert(rows.length>1100);
  for(const [key,least] of [['pertamina',800],['shell',150],['bp',50],['vivo',35],['gas',18],['mobil',3]])
    assert(count[key].length>=least,key+count[key].length);
  // Centre, Bogor, Depok, Tangerang, South Tangerang, Bekasi and Cikarang.
  for(const [x,n] of [[0,0],[-4000,-46000],[-1000,-23000],[-23000,0],[-14000,-12000],[18000,-6500],[36000,-13000]])
    assert(rows.filter(r=>Math.hypot(r[0]-x,r[1]-n)<6000).length>=8,x+','+n);
  const codes=rows.map(r=>r[5]).filter(Boolean);
  assert.equal(new Set(codes).size,codes.length);
  for(const [x,n,a,key,size] of rows)assert([x,n,a].every(Number.isFinite)&&brands[key]&&forecourts[size]);
  const places=fuelPlaces(rows);
  assert.equal(places.length,rows.length);
  assert(places.every(p=>/^SPB[UG]/.test(p[0])&&!/undefined/.test(p[0])));
  assert.equal(stationName([0,0,0,'pertamina',0,'31.122.03','Cilandak']),'SPBU Pertamina 31.122.03');
  assert.equal(stationName([0,0,0,'shell',0,'','Menteng']),'SPBU Shell Menteng');
});

test('forecourts stay clear of each other, shops, restaurants and modelled sites',()=>{
  const lots=rows.map(([x,n,a,,size])=>[x,n,a,...forecourts[size]]);
  const others=[...fixed.life.map(([x,n,a,,w,d])=>[x,n,a,w,d]),
    ...fixed.lots.map(([x,n,a,type])=>[x,n,a,...(type==='rest'?[33,21]:[7,6])]),
    ...json('dining').filter(r=>r[4]<3).map(([x,n,a,,form])=>[x,n,a,...plots[form]])];
  const overlap=(p,q)=>[p[2],p[2]+Math.PI/2,q[2],q[2]+Math.PI/2].every(t=>{
    const r=b=>b[3]*Math.abs(Math.cos(b[2]-t))+b[4]*Math.abs(Math.sin(b[2]-t));
    return Math.abs((p[0]-q[0])*Math.cos(t)+(p[1]-q[1])*Math.sin(t))<r(p)+r(q)-.05;
  });
  lots.forEach((p,i)=>{
    for(const q of [...lots.slice(i+1),...others])
      if(Math.abs(p[0]-q[0])<70&&Math.abs(p[1]-q[1])<70)assert(!overlap(p,q),p+' / '+q);
  });
  const {sites}=siteCatalog(prepareNetwork(json('transit')));
  for(const r of rows)for(const s of sites){
    const {min,max}=s.bounds;
    if(r[0]<min.x-25||r[0]>max.x+25||-r[1]<min.z-25||-r[1]>max.z+25)continue;
    const [w,d]=forecourts[r[4]],c=Math.cos(r[2]),q=Math.sin(r[2]);
    for(const u of [-w,-w/2,0,w/2,w])for(const v of [-d,0,d])assert(!s.contains(r[0]+u*c+v*q,-r[1]-u*q+v*c),r+' '+s.id);
  }
});

test('every brand fits its plot, near and far, with at most two meshes',()=>{
  for(const key of Object.keys(brands))for(const size of [0,1,2])for(const detail of [true,false]){
    const group=fuelCell([[0,0,0,key,size,'31.122.03','']],detail);
    const box=new THREE.Box3().setFromObject(group),[w,d]=forecourts[size];
    assert(group.children.length<=2);
    assert(box.min.y>0&&box.max.y<15,key);
    assert(Math.max(-box.min.x,box.max.x)<w+.7&&Math.max(-box.min.z,box.max.z)<d+.7,key+size+JSON.stringify(box));
    let faces=0;
    for(const mesh of group.children){
      for(const attr of Object.values(mesh.geometry.attributes))assert(attr.array.every(Number.isFinite));
      faces+=mesh.geometry.index.count/3;
    }
    assert(faces<(detail?16000:6000),[key,size,detail,faces].join());
    release(group);
  }
});

test('a rest area keeps its own forecourt',()=>{
  const row=fixed.lots.find(r=>r[3]==='rest'&&r[4]);
  assert(row);
  const group=roadside([{kind:'lots',row}],true);
  assert(!new THREE.Box3().setFromObject(group).isEmpty());
  release(group);
});

test('a detailed tile gives up only what stands on a forecourt',()=>{
  const geometry=new THREE.BufferGeometry();
  // One small triangle on the plot, one beside it. The plot is turned.
  const near=[[0,0],[30,0]].flatMap(([x,z])=>[[0,0],[1,0],[0,1]].flatMap(([u,v])=>[(x+u)/tileScale.x,0,(z+v)/tileScale.z]));
  geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(near),3));
  geometry.setIndex([0,1,2,3,4,5]);
  clearLots(geometry,new THREE.Vector3(100,0,-200),tileScale,false,{lots:[[100,200,Math.PI/2,'fuel',20,15]],old:[]});
  assert.deepEqual([...geometry.index.array],[3,4,5]);
});

test('the car keeps to the lanes around the middle island',()=>{
  for(const [size,stretch,shift] of [[0,1,2.6],[1,.86,1.8],[2,.52,1.6]])for(let t=0;t<36;t+=.2){
    const p=parkingPose('fuel',t),z=p.z*stretch+shift;
    // The planted strip in front and the shop at the back.
    assert(z+1<forecourts[size][1]-1.9&&z-1>-forecourts[size][1]+[7.2,5.9,4.4][size],[size,t,z].join());
  }
});

test('a building in a detailed tile goes as a whole, with what stands on its roof',()=>{
  // Two walls that share an edge, reaching out of the plot, and a box on top.
  const spots=[[15,0,0],[15,5,0],[35,0,0], [15,5,0],[35,5,0],[35,0,0], [30,6,0],[31,6,0],[30,6,1], [60,0,0],[61,0,0],[60,0,1]];
  const geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(
    new Float32Array(spots.flatMap(([x,y,z])=>[x/tileScale.x,y/tileScale.y,z/tileScale.z])),3));
  geometry.setIndex([...spots.keys()]);
  const center=new THREE.Vector3(),lots=[[0,0,0,'fuel',20,15]],old=[[25,0,0,'building',11,2]];
  const walls=geometry.clone();
  clearLots(walls,center,tileScale,true,{lots,old:[]});
  assert.deepEqual([...walls.index.array],[6,7,8,9,10,11]);
  clearLots(geometry,center,tileScale,false,{lots,old});
  assert.deepEqual([...geometry.index.array],[9,10,11]);
  assert(fixed.cleared.length>29);
  assert(fixed.cleared.every(r=>r.length===6));
});
