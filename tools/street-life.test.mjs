import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { destination } from '../src/models/destinations.js';
import { roadside } from '../src/models/roadside.js';
import { brands } from '../src/models/shops.js';
import { lifeModel, collections } from '../src/models/street-life.js';
import { diningCell } from '../src/models/dining.js';
import { industrialSites } from '../src/models/industry.js';
import { governmentSites, governmentViews } from '../src/models/government.js';
import { streets } from '../src/models/utilities.js';
import { angkotColor } from '../src/traffic.js';
import { lotIndex } from '../src/infrastructure.js';
import { release } from '../src/viewport.js';

const dining=JSON.parse(gunzipSync(readFileSync(new URL('../data/dining.bin.gz',import.meta.url))));
const data=JSON.parse(gunzipSync(readFileSync(new URL('../data/infrastructure.bin.gz',import.meta.url))));
function check(model){
  const bounds=new THREE.Box3().setFromObject(model);
  assert(!bounds.isEmpty());
  model.traverse(o=>{
    if(!o.geometry)return;
    for(const attr of Object.values(o.geometry.attributes))assert(attr.array.every(Number.isFinite));
    if(o.geometry.index)assert(o.geometry.index.array.every(i=>i<o.geometry.attributes.position.count));
  });
  release(model);
}
function plot(key,detail=true){
  const [x,n,angle,id,w,d]=data.life.find(r=>r[3]===key);
  return destination({x,z:-n,angle,id,draw:k=>lifeModel(k,id,w,d)},detail);
}

test('every retail, food, dispatch and civic preset has mapped examples and valid meshes',()=>{
  const lots=data.lots.filter(row=>row[3]==='convenience');
  assert.equal(lots.length,1351);
  assert(lots.every(row=>Object.hasOwn(brands,row[4])));
  assert(lots.some(row=>row[4]==='mini'));
  for(const [,options] of collections)for(const key of Object.keys(options)){
    const row=lots.find(r=>r[4]===key),food=dining.find(r=>r[3]===key&&r[4]===0);
    for(const detail of [true,false]){
      const model=row?roadside([{kind:'lots',row}],detail):food?diningCell([food],detail):plot(key,detail);
      if(row){
        const {facade}=model.children[0].geometry.attributes;
        assert(facade.array.some((v,i)=>i%3===2 && v===5),key);
      }
      check(model);
    }
  }
});

test('morning and evening stalls follow local time and the mobile vendor travels',()=>{
  const model=plot('market');
  const [morning,evening,cart]=model.children;
  for(const [hour,a,b] of [[7,true,false],[14,false,false],[19,false,true],[0,false,true],[2,false,false]]){
    for(const tick of model.userData.ticks)tick(hour,hour);
    assert.equal(morning.visible,a);
    assert.equal(evening.visible,b);
  }
  assert(cart.position.x>0);
  release(model);
});

test('local power spans stop at junction gaps and never create invalid geometry',()=>{
  const group=streets([{pts:[0,0,160,0],w:9,gaps:[[61,82]]}]);
  const wire=group.children.find(c=>c.isLineSegments);
  assert(wire);
  const p=wire.geometry.attributes.position;
  for(let i=0;i<p.count;i++)assert(p.getX(i)<61 || p.getX(i)>82);
  check(group);
});

test('long buildings keep both wings clear of the shop in a rotated street',()=>{
  const a=.71,inside=lotIndex([[0,0,a,'convenience','mini']]),wings=[];
  assert(inside(0,0,40,5,a,(...args)=>wings.push(args)));
  assert.equal(wings.length,2);
  for(const [x,n,w,d] of wings)assert(!inside(x,n,w/2,d/2,a));
});

test('industrial vehicles move and stay inside their yard over the whole route',()=>{
  for(const [id,,x,z,angle,w,d,h,draw] of industrialSites){
    const model=destination({id,x,z,angle,draw},true);
    model.position.set(0,0,0);
    model.rotation.y=0;
    const ticks=model.userData.ticks;
    assert(ticks.length>=7);
    const bounds=new THREE.Box3(new THREE.Vector3(-w,0,-d),new THREE.Vector3(w,h,d));
    for(let t=0;t<=95;t+=1){
      ticks.forEach(tick=>tick(t));
      assert(bounds.containsBox(new THREE.Box3().setFromObject(model)),id+' '+t);
    }
    check(model);
  }
});

test('government catalogue distinguishes legacy tiles and new towers, and angkot colours vary by region',()=>{
  assert.equal(Object.keys(governmentViews).length+governmentSites.length,21);
  assert.match(governmentViews.parliament[0],/MPR/);
  assert.match(governmentViews.bumn[0],/BUMN/);
  for(const id of ['kpk','danantara'])assert(governmentSites.some(r=>r[0]===id));
  const towns=[[0,0],[-4000,46000],[0,23000],[-23000,0],[18000,6500]];
  assert.equal(new Set(towns.map(p=>angkotColor(...p).getHex())).size,5);
});
