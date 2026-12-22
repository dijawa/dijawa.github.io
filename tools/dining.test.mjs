import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { prepareNetwork } from '../src/transit.js';
import { siteCatalog, clearCore } from '../src/models/sites.js';
import { designs, brands } from '../src/models/dining-designs.js';
import { diningCell, plots } from '../src/models/dining.js';
import { diningLots, diningPlaces } from '../src/infrastructure.js';
import { release } from '../src/viewport.js';

const json=file=>JSON.parse(gunzipSync(readFileSync(new URL('../data/'+file+'.bin.gz',import.meta.url))));
const rows=json('dining'),fixed=json('infrastructure');

test('restaurants keep their mapped names, brands and valid positions',()=>{
  assert(rows.length>7000);
  assert(rows.filter(r=>r[4]<3).length>4500);
  for(const [x,n,a,key,form,name] of rows){
    assert([x,n,a].every(Number.isFinite));
    assert(Object.hasOwn(designs,key),key);
    assert([0,1,2,3].includes(form)&&name.trim().length>1);
  }
  for(const key of Object.keys(brands))assert(rows.some(r=>r[3]===key),key);
  assert(rows.some(r=>r[3]==='kfc'&&/kfc/i.test(r[5])));
  assert(!fixed.life.some(r=>['padang','fastfood','kopi'].includes(r[3])));
  assert.equal(diningPlaces(rows).length,rows.length);
  assert(diningLots(rows).every(r=>r[4]>=3));
});

test('storefronts stay clear of each other and existing lots',()=>{
  const boxes=[...rows.filter(r=>r[4]<3).map(([x,n,a,,form])=>[x,n,a,...plots[form],true]),
    ...fixed.life.map(([x,n,a,,w,d])=>[x,n,a,w,d]),
    ...fixed.lots.map(([x,n,a,type])=>[x,n,a,...(type==='rest'?[33,21]:type==='fuel'?[13,10]:[7,6])])];
  const grid=new Map();
  boxes.forEach((b,i)=>{
    const key=Math.floor(b[0]/50)+','+Math.floor(b[1]/50);
    if(!grid.has(key))grid.set(key,[]);
    grid.get(key).push(i);
  });
  const overlap=(p,q)=>[p[2],p[2]+Math.PI/2,q[2],q[2]+Math.PI/2].every(t=>{
    const c=Math.cos(t),s=Math.sin(t);
    const r=b=>b[3]*Math.abs(Math.cos(b[2]-t))+b[4]*Math.abs(Math.sin(b[2]-t));
    return Math.abs((p[0]-q[0])*c+(p[1]-q[1])*s)<r(p)+r(q)-.02;
  });
  boxes.forEach((b,i)=>{
    if(!b[5])return;
    const gx=Math.floor(b[0]/50),gy=Math.floor(b[1]/50);
    for(let x=gx-1;x<=gx+1;x++)for(let y=gy-1;y<=gy+1;y++)for(const j of grid.get(x+','+y)??[])
      if(j!==i&&(j<i||!boxes[j][5]))assert(!overlap(b,boxes[j]),b+' / '+boxes[j]);
  });
});

test('restaurants never stand inside a modelled mall, park or campus',()=>{
  const {sites}=siteCatalog(prepareNetwork(json('transit')));
  for(const [x,n,,key,form] of rows)if(form<3)for(const s of sites){
    const {min,max}=s.bounds;
    if(x<min.x||x>max.x||-n<min.z||-n>max.z)continue;
    assert(!s.contains(x,-n),key+' '+s.id);
  }
});

test('every design fits its plot at both detail levels and shares one sign texture',()=>{
  for(const key of Object.keys(designs))for(const form of [0,1,2])for(const detail of [true,false]){
    const group=diningCell([[0,0,0,key,form,'Rumah Makan Contoh']],detail);
    assert(group.children.length<=2);
    const box=new THREE.Box3().setFromObject(group),[w,d]=plots[form];
    assert(!box.isEmpty()&&box.min.y>0&&box.max.y<14,key);
    const spare=form===2?1:1.4;
    assert(Math.max(-box.min.x,box.max.x)<w+spare&&Math.max(-box.min.z,box.max.z)<d+spare,key+form+JSON.stringify(box));
    for(const mesh of group.children){
      for(const attr of Object.values(mesh.geometry.attributes))assert(attr.array.every(Number.isFinite));
      assert(mesh.geometry.index.array.every(i=>i<mesh.geometry.attributes.position.count));
    }
    release(group);
  }
});

test('core blocks give way to dedicated models but towers above podiums remain',()=>{
  const square=(x,z,h)=>({h,rings:[[x-1,-z-1,x+1,-z-1,x+1,-z+1,x-1,-z+1]]});
  const kept=clearCore([square(550,963,24),square(545,1064,142),square(-2216,-3740,8),square(0,0,9)]);
  assert.deepEqual(kept.map(b=>b.h),[142,9]);
});
