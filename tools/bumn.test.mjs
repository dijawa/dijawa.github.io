import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { offices, replaced, bumnGroups } from '../src/models/bumn/index.js';
import { siteCatalog } from '../src/models/sites.js';
import { destination } from '../src/models/destinations.js';
import { footprints } from '../src/models/district-plans.js';
import { worldRing, grow, rect, walls, within, vec } from '../src/models/bumn/kit.js';

const {sites,jumps}=siteCatalog({stops:{}});
const own=offices.map(o=>sites.find(s=>s.id===o.id));

test('every office is on the menu of its group and stands on its own plan',()=>{
  assert.equal(new Set(offices.map(o=>o.id)).size,offices.length);
  for(const [i,o] of offices.entries()){
    const s=own[i];
    assert.ok(s,o.id);
    assert.ok(jumps.get(o.id).group===o.group&&Object.values(bumnGroups).includes(o.group),o.id);
    for(const key of [o.plan??o.id,...o.parts??[]]){
      assert.ok(footprints[key],key);
      assert.ok(s.contains(footprints[key][0],footprints[key][1])||worldRing(key).length>4,key);
    }
    assert.ok(s.contains(s.x,s.z),o.id);
  }
});

test('offices do not overlap each other or any other model',()=>{
  const rings=offices.map(o=>[o.plan??o.id,...o.parts??[]].map(key=>grow(vec(worldRing(key)),-1.2)));
  for(const [i,o] of offices.entries())for(const s of sites){
    if(s===own[i]||!s.w||!s.name||Math.hypot(s.x-own[i].x,s.z-own[i].z)>400)continue;
    for(const ring of rings[i]){
      const hits=ring.filter(p=>s.contains(p.x,p.y)).length;
      assert.ok(hits===0,`${o.id} menimpa ${s.id} (${s.name}) di ${hits} sudut`);
      // Boundaries of large grounds are left out: their own buildings matter.
      if(footprints[s.id])assert.ok(!within(ring,s.x,s.z),`${s.id} di dalam ${o.id}`);
    }
  }
});

test('office models fit their bounds and stay light',()=>{
  for(const [i,o] of offices.entries())for(const detail of [false,true]){
    const group=destination(own[i],detail),box=new THREE.Box3().setFromObject(group);
    let faces=0;
    group.traverse(m=>{if(m.isMesh){
      faces+=m.geometry.index.count/3;
      assert.ok(m.geometry.attributes.position.array.every(Number.isFinite),o.id);
    }});
    assert.ok(own[i].bounds.containsBox(box),o.id+' keluar batas: '+JSON.stringify([box,own[i].bounds]));
    assert.ok(faces<(detail?45000:9000),`${o.id} ${detail?'dekat':'jauh'}: ${faces} segitiga`);
    assert.ok(box.max.y<=o.h+.01,`${o.id}: h ${o.h}, puncak ${box.max.y.toFixed(1)}`);
  }
});

test('walls face outwards and outlines grow outwards',()=>{
  walls(rect(0,0,20,10),(p,q,len,x,z,yaw)=>assert.ok(x*Math.sin(yaw)+z*Math.cos(yaw)>0));
  const big=grow(rect(0,0,20,10),2);
  assert.ok(Math.abs(Math.max(...big.map(p=>p.x))-12)<1e-6);
  assert.ok(replaced.length>=offices.length);
});

test('no office stands on the forecourt of a petrol station',()=>{
  const fuel=JSON.parse(gunzipSync(readFileSync(new URL('../data/fuel.bin.gz',import.meta.url))));
  for(const o of offices)for(const key of [o.plan??o.id,...o.parts??[]]){
    const ring=vec(worldRing(key)),[x,z]=footprints[key];
    for(const [a,n,,brand] of fuel)if(Math.hypot(a-x,n+z)<200)
      assert.ok(!within(ring,a,-n)&&ring.every(p=>Math.hypot(p.x-a,p.y+n)>9),`${key} menimpa SPBU ${brand}`);
  }
});
