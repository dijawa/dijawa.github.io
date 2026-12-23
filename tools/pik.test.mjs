import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { landmarks, pikGroup } from '../src/models/pik.js';
import { siteCatalog, fitSites } from '../src/models/sites.js';
import { destination } from '../src/models/destinations.js';
import { footprints } from '../src/models/district-plans.js';
import { grow, vec, within, worldRing } from '../src/models/bumn/kit.js';
import { roofOf } from '../src/dki.js';

const {sites,jumps}=siteCatalog({stops:{}});
const read=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
const index=(buf=>JSON.parse(buf.subarray(4,4+buf.readUInt32LE(0))))(read('data/metro.bin.gz'));
function load({id}){
  const buf=read(`assets/metro/metro-${id}.bin.gz`),end=4+buf.readUInt32LE(0);
  return {...JSON.parse(buf.subarray(4,end)),blocks:new Int16Array(buf.buffer.slice(buf.byteOffset+end,buf.byteOffset+buf.length))};
}
const tiles=index.tiles.filter(({count,bounds:[w,s,e,n]})=>count&&w<-8700&&e>-19000&&n>7350&&s<17100).map(load);
const near=(x,z,r)=>tiles.flatMap(t=>{
  const rows=[];
  for(let i=0;i<t.blocks.length;i+=6){
    const b=t.blocks.subarray(i,i+6),a=t.x+b[0]/2,c=-t.y-b[1]/2;
    if(Math.hypot(a-x,c-z)<r)rows.push({w:b[2]/4,d:b[3]/4,h:b[5]/10,roof:roofOf(b[4])});
  }
  return rows;
});

test('PIK clusters and shophouses stand in their real numbers and colours',()=>{
  // Riverwalk Island, Golf Island, Tokyo Riverside and the terraces of PIK 2.
  for(const [x,z,r,least] of [[-11000,-10250,520,120],[-9900,-9900,450,700],[-15600,-15300,500,500],[-15900,-14950,350,300]])
    assert.ok(near(x,z,r).length>=least,`${x},${z}: ${near(x,z,r).length}`);
  const ring=near(-10700,-10320,60),light=ring.filter(b=>b.roof?.[0]>.7&&b.h>14);
  assert.ok(light.length>8,'ruko Riverwalk putih');
  const homes=near(-15900,-14950,250),dark=homes.filter(b=>b.roof&&b.roof[0]<.25);
  assert.ok(dark.length>homes.length*.6,'rumah PIK 2 beratap gelap');
  assert.equal(roofOf(0),undefined);
  assert.equal(roofOf(1571),undefined);
});

test('landmarks share one menu group, fit their bounds and stay light',()=>{
  for(const o of landmarks){
    const s=sites.find(s=>s.id===o.id);
    assert.equal(jumps.get(o.id).group,pikGroup);
    for(const detail of [false,true]){
      const group=destination(s,detail),box=new THREE.Box3().setFromObject(group);
      let faces=0;
      group.traverse(m=>{if(m.isMesh)faces+=m.geometry.index.count/3;});
      assert.ok(s.bounds.containsBox(box),o.id);
      assert.ok(faces<(detail?45000:9500),o.id+' '+faces);
      assert.ok(box.max.y<=o.h+.01,o.id);
    }
  }
  for(const id of ['pik1','pik2','pantjoran','cove','aloha','landsEnd','tokyo0','malOrange'])assert.equal(jumps.get(id).group,pikGroup,id);
  assert.match(jumps.get('malOrange').name,/PIK 2/);
});

test('landmarks do not overlap other models and replace the blocks below',()=>{
  for(const o of landmarks){
    const own=sites.find(s=>s.id===o.id);
    for(const key of [o.plan,...o.parts??[]]){
      const ring=grow(vec(worldRing(key)),-1.2);
      for(const s of sites){
        // The Hilton stands on the podium of NICE.
        if(s===own||!s.w||!s.name||o.id==='nicePik'&&s.id==='hiltonPik'||Math.hypot(s.x-own.x,s.z-own.z)>500)continue;
        assert.ok(!ring.some(p=>s.contains(p.x,p.y)),`${o.id} menimpa ${s.id}`);
        if(footprints[s.id])assert.ok(!within(ring,s.x,s.z),`${s.id} di dalam ${o.id}`);
      }
    }
  }
  for(const tile of tiles)fitSites(tile,sites,()=>false);
  const ikhlas=sites.find(s=>s.id==='ikhlasPik');
  assert.equal(near(ikhlas.x,ikhlas.z,30).length,0);
});
