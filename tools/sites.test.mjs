import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { prepareNetwork } from '../src/transit.js';
import { siteCatalog,fitSites } from '../src/models/sites.js';
import { parkViews, parkSites } from '../src/models/parks.js';
import { station } from '../src/models/terminals.js';
import { destination } from '../src/models/destinations.js';
import { venueBuilding } from '../src/models/venues.js';
import { designs } from '../src/models/retail.js';
import { release } from '../src/viewport.js';

const unpack=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
const json=file=>JSON.parse(unpack('data/'+file+'.bin.gz'));
const network=prepareNetwork(json('transit'));
const {sites,jumps}=siteCatalog(network);

test('camera presets cover each site and match regional venue data',()=>{
  const names=new Set(sites.filter(s=>s.plan).map(s=>s.name));
  for(const [id,rows] of Object.entries(json('venues'))){
    const bytes=unpack('assets/metro/metro-'+id+'.bin.gz');
    const {places}=JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
    for(const [index] of rows){
      const [name]=places[index];
      if(designs[name])names.add(name);
    }
  }
  assert.equal(jumps.size,85);
  assert.equal(names.size,21);
  for(const s of sites)if(s.name)assert.ok(jumps.has(s.id),s.id);
  for(const [id,{name,view}] of jumps){
    assert.ok(view.length===6 && view.every(Number.isFinite),id);
    assert.ok(['cgk','ecopark'].includes(id)||Object.hasOwn(parkViews,id)||names.has(name)||sites.some(s=>s.id===id),name);
  }
});

test('park overviews and elevated cables preserve buildings between landmarks',()=>{
  for(const id of ['pik1','pik2','ragunan','tmii','botanical','aviary','scientia'])assert(jumps.has(id));
  for(const [id] of parkSites)assert.equal(sites.filter(s=>s.id===id).length,1);
  const tile={x:6800,y:-13310,bounds:[6000,-13600,7500,-13000],count:2,
    blocks:Int16Array.from([0,0,64,64,0,100,812,-92,110,113,0,100])};
  fitSites(tile,sites,()=>false);
  assert.equal(tile.count,1);
  assert.equal(tile.blocks[0],0);
});

test('near and distant meshes fit their culling bounds and can be released',()=>{
  for(const s of sites)for(const detail of [false,true]){
    const group=s.plan?venueBuilding(s.plan,detail,s.name):destination(s,detail);
    const box=new THREE.Box3().setFromObject(group);
    assert.ok(!box.isEmpty() && s.bounds.containsBox(box),s.id);
    group.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;
      for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),s.id);
      assert.ok(g.index.array.every(i=>i<g.attributes.position.count),s.id);
    });
    release(group);
  }
});

test('all nine scheduled stations align with rail tangents and CGK stays independent of the timetable',()=>{
  const rail=sites.filter(s=>s.draw===station);
  assert.equal(rail.length,10);
  for(const s of rail){
    if(s.id==='airportRail'){
      assert.equal(s.stop,undefined);
      continue;
    }
    assert.ok(s.stop.customStation);
    const a=s.stop.anchor;
    assert.ok(s.x===a.x && s.z===-a.n);
    assert.ok(Math.abs(Math.cos(s.angle)-a.dx)<1e-6);
    assert.ok(Math.abs(Math.sin(s.angle)-a.dn)<1e-6);
  }
});

test('replacing the Novotel tower preserves its podium and the neighbouring tower',()=>{
  const tile={x:-22232.5,y:-1399.5,bounds:[-22400,-1600,-22000,-1200],count:3,
    blocks:Int16Array.from([0,0,194,76,-2675,900,-54,-34,523,599,2042,220,51,-106,150,59,404,810])};
  fitSites(tile,sites,()=>false);
  assert.equal(tile.count,2);
  assert.equal(tile.blocks[5],220);
  assert.equal(tile.blocks[11],810);
});
