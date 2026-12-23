import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { serpongLandmarks } from '../src/models/serpong-landmarks.js';
import { siteCatalog } from '../src/models/sites.js';
import { destination } from '../src/models/destinations.js';
import { footprints } from '../src/models/district-plans.js';
import { grow, vec, within, worldRing } from '../src/models/bumn/kit.js';

const {sites,jumps}=siteCatalog({stops:{}});

test('Alam Sutera and Gading Serpong landmarks keep their shortcuts, fit their bounds and stay light',()=>{
  assert.equal(serpongLandmarks.length,32);
  for(const o of serpongLandmarks){
    assert.equal(sites.filter(s=>s.id===o.id).length,1,o.id);
    if(o.name)assert.equal(jumps.get(o.id).group,o.group);
    const s=sites.find(s=>s.id===o.id);
    for(const detail of [false,true]){
      const model=destination(s,detail),box=new THREE.Box3().setFromObject(model);
      let faces=0;
      model.traverse(m=>{if(m.isMesh)faces+=m.geometry.index.count/3;});
      assert.ok(s.bounds.containsBox(box),o.id);
      assert.ok(faces<(detail?45000:9500),`${o.id} ${faces}`);
      assert.ok(box.max.y<=o.h+.01,o.id);
      assert.ok(box.max.y>o.h*.75,`${o.id} terlalu rendah`);
    }
  }
});

test('Alam Sutera and Gading Serpong landmarks do not overlap other models',()=>{
  for(const o of serpongLandmarks){
    const own=sites.find(s=>s.id===o.id);
    for(const key of [o.plan??o.id,...o.parts??[]]){
      const ring=grow(vec(worldRing(key)),-1.2);
      for(const s of sites){
        if(s===own||!s.w||Math.hypot(s.x-own.x,s.z-own.z)>500)continue;
        assert.ok(!ring.some(p=>s.contains(p.x,p.y)),`${o.id} menimpa ${s.id}`);
        if(footprints[s.id])assert.ok(!within(ring,s.x,s.z),`${s.id} di dalam ${o.id}`);
      }
    }
  }
});

test('Bethsaida Hospital stands beside Fame Hotel on the boulevard',()=>{
  const [a,b]=['hspBethsaida','fameGs'].map(id=>sites.find(s=>s.id===id));
  assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<90);
});
