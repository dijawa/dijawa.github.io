import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { WALK, medianSpots, walkLines, yardAround, yardsOf } from '../src/pavements.js';
import { PLAIN, STEPS, treeDetail, treeGroup } from '../src/trees.js';
import { raised } from '../src/transit-layer.js';

test('a pavement lies on both sides of a main road, not of an alley',()=>{
  const pts=[0,0,100,0];
  assert.deepEqual(walkLines([{pts,w:12},{pts,w:4.5}]),[{pts,w:12+2*WALK}]);
});

test('hedges stand in the free strip between two carriageways',()=>{
  const spots=medianSpots([{pts:[0,0,200,0],w:10},{pts:[200,20,0,20],w:14}]);
  assert.ok(spots.length>20);
  for(const [,n,,half] of spots){
    // The strip runs from 5 to 13 m.
    assert.ok(Math.abs(n-9)<1e-6);
    assert.ok(n-half>5&&n+half<13);
  }
});

test('roads that touch, lie far apart or cross have no hedge',()=>{
  assert.equal(medianSpots([{pts:[0,0,200,0],w:10},{pts:[0,10.5,200,10.5],w:10}]).length,0);
  assert.equal(medianSpots([{pts:[0,0,200,0],w:10},{pts:[0,60,200,60],w:10}]).length,0);
  assert.equal(medianSpots([{pts:[0,0,200,0],w:10},{pts:[100,-90,100,90],w:10}]).length,0);
});

test('a side street and a bridge leave the median open',()=>{
  const pair=[{pts:[0,0,200,0],w:10},{pts:[0,20,200,20],w:10}],crossing={pts:[100,-60,100,80],w:9};
  const open=medianSpots([...pair,crossing]);
  assert.ok(open.length<medianSpots(pair).length);
  assert.ok(open.every(([x])=>Math.abs(x-100)>5));
  assert.equal(medianSpots(pair,()=>true).length,0);
});

test('only offices, malls and halls have a paved yard',()=>{
  // x, north, width, depth, angle, height as in a map tile.
  const tower=[20,40,120,100,500,600],house=[0,0,40,36,0,60],hall=[0,0,240,160,0,80];
  const yards=yardsOf(Int16Array.from([...tower,...house,...hall]),1000,2000);
  assert.equal(yards.length,2);
  const [x,n,w,d,a]=yards[0];
  assert.deepEqual([x,n,a],[1010,2020,.5]);
  assert.ok(w>15&&w<=27&&d>12.5&&d<=24.5);
});

test('the yard of a polygon follows its longest wall',()=>{
  const c=Math.cos(.4),s=Math.sin(.4),at=(u,v)=>[50+u*c-v*s,70+u*s+v*c];
  const [x,n,w,d,a]=yardAround([...at(-20,-10),...at(20,-10),...at(20,10),...at(-20,10)],40);
  assert.ok(Math.hypot(x-50,n-70)<1e-9);
  assert.ok(Math.abs(Math.sin(a-.4))<1e-9);
  assert.ok(Math.abs(w-20-(d-10))<1e-9&&w>20);
  assert.equal(yardAround([0,0,8,0,8,8,0,8],6),null);
});

test('trees lose detail with distance, and a full mesh passes the rest on',()=>{
  assert.equal(treeDetail(10),0);
  STEPS.forEach((step,i)=>assert.equal(treeDetail(step),i+1));
  const kinds=Array.from({length:PLAIN+1},()=>new THREE.BoxGeometry());
  const group=treeGroup(kinds,new THREE.MeshBasicMaterial(),500),matrix=new THREE.Matrix4();
  assert.equal(group.children.length,1);
  group.begin();
  for(let i=0;i<500;i++)group.put(matrix,0);
  group.end(true);
  assert.equal(group.children.reduce((n,m)=>n+m.count,0),500);
  assert.ok(group.children.every(m=>m.count<=m.instanceMatrix.count));
});

test('a girder carries only the raised part of a line',()=>{
  const pts=[0,0,10,0,20,0,30,0,40,0];
  const out=raised([{pts,w:8}],x=>x<15?1:13);
  assert.deepEqual(out,[{pts:[20,0,30,0,40,0],w:8}]);
});
