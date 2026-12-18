import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { selectTiles, streamDistricts } from '../src/metro.js';

function unpack(file) {
  const buf=gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
  const end=4+buf.readUInt32LE(0);
  return [JSON.parse(buf.toString('utf8',4,end)),buf.length-end];
}
const [index,size]=unpack('data/metro.bin.gz');

test('regional manifest covers all eight municipalities and regencies and has a complete grid',()=>{
  assert.equal(index.grid[0]*index.grid[1]*2,size);
  assert.deepEqual(Object.keys(index.areas).sort(),[
    'Kab. Bekasi','Kab. Bogor','Kab. Tangerang','Kota Bekasi','Kota Bogor','Kota Depok','Kota Tangerang','Kota Tangerang Selatan'
  ]);
  assert.equal(new Set(index.tiles.map(t=>t.id)).size,index.tiles.length);
  for(const [lon,lat] of [[106.7985,-6.598],[106.824,-6.39],[106.63,-6.176],[106.6656,-6.32],
                         [106.999,-6.236],[107.145,-6.255],[106.2515,-6.3527],[106.614,-5.746]]) {
    const x=(lon-106.83514670871315)*110672.82753326274,n=(lat+6.181184035345233)*110540;
    assert(index.tiles.some(({bounds:[w,s,e,b],count})=>count && x>w && x<e && n>s && n<b),String(lon));
  }
});

test('every tile decompresses with matching geometry counts and finite pedestrian segments',()=>{
  let buildings=0, roads=0, walks=0, places=0;
  for(const entry of index.tiles) {
    const [tile,bytes]=unpack('assets/metro/metro-'+entry.id+'.bin.gz');
    assert.equal(bytes,entry.count*12,entry.id);
    assert.equal(tile.count,entry.count);
    assert.equal(tile.roads.filter(([cls])=>cls<7).length,entry.roads);
    assert.deepEqual(tile.bounds,entry.bounds);
    for(const [,x,z,u,v] of tile.walks || [])assert(Math.hypot(x-u,z-v)>13);
    buildings+=tile.count;
    roads+=entry.roads;
    walks+=tile.walks?.length||0;
    places+=tile.places?.length||0;
  }
  assert(buildings>1500000 && roads>700000 && walks>1000 && places>1000);
});

const view={height:950,eco:false,tall:{intersectsBox:()=>true},world:{intersectsBox:()=>true}};
const origin=new THREE.Vector3();

test('district selection uses distance tiers and limits normal and eco views',()=>{
  const entries=Array.from({length:80},(_,i)=>({box:new THREE.Box3(
    new THREE.Vector3(i*200,0,0),new THREE.Vector3(i*200+5,20,5))})).reverse();
  const picked=selectTiles(entries,origin,view);
  assert.equal(picked.length,48);
  assert.deepEqual([picked[0].tier,picked[15].tier,picked[35].tier],[1,2,3]);
  const eco=selectTiles(entries,origin,{...view,eco:true});
  assert.equal(eco.length,20);
  assert(eco.every(p=>p.tier>=2));
  assert(!selectTiles(entries,origin,{...view,height:16000}).length);
  assert(!selectTiles(entries,new THREE.Vector3(-17000,0,0),view).length);
});

test('panning cancels obsolete requests and releases meshes and local indexes on eviction',async()=>{
  const group=new THREE.Group(),asset=new THREE.BoxGeometry();
  const tiles=[{id:'a',bounds:[0,0,100,100]},{id:'b',bounds:[30000,0,30100,100]}];
  const pending=new Map(), events=[];
  asset.addEventListener('dispose',()=>events.push('dispose'));
  const step=streamDistricts(tiles,(tile,scope)=>{
    events.push('mount '+tile);
    scope.add(group,new THREE.Box3(),()=>new THREE.Mesh(asset));
    return ()=>events.push('detach '+tile);
  },({id},signal)=>new Promise(resolve=>pending.set(id,{signal,resolve})));
  const east=new THREE.Vector3(30000,0,0);
  step(view,origin,true);
  step(view,east,true);
  assert(pending.get('a').signal.aborted);
  pending.get('a').resolve('a');
  pending.get('b').resolve('b');
  await Promise.resolve();
  step(view,east,false);
  assert.equal(group.children.length,1);
  step({...view,height:80000},east,true);
  assert.equal(group.children.length,0);
  assert.deepEqual(events,['mount b','dispose','detach b']);
});
