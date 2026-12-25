import test from 'node:test';
import assert from 'node:assert/strict';
import { Group } from 'three';
import { createNature } from '../src/alam.js';

test('regional effects follow daylight, distance and the low detail setting',()=>{
  const world=new Group(),update=createNature(world);
  const visible=(x,z,h,eco=false,height=2200)=>{
    update(.1,{x,z},height,h,h<5||h>=18?1:0,eco);
    return world.children.filter(m=>m.visible);
  };
  const kinds=(...args)=>visible(...args).map(m=>m.material.uniforms.kind.value);
  assert.deepEqual(kinds(0,0,6),[]);
  const [mist]=visible(340081,113394,6);
  assert.equal(mist.material.uniforms.kind.value,1);
  assert.ok(Math.hypot(mist.position.x-340081,mist.position.z-113394)<500);
  assert.deepEqual(kinds(340081,113394,12),[]);
  assert.deepEqual(kinds(677080,194641,6),[0,0,1]);
  assert.deepEqual(kinds(677080,194641,12),[0,0]);
  assert.deepEqual(kinds(677080,194641,6,false,80000),[]);
  assert.deepEqual(kinds(819737,207463,12),[2]);
  assert.deepEqual(kinds(819737,207463,22),[2,3]);
  const [vent]=visible(390530,179445,9);
  assert.equal(vent.geometry.instanceCount,40);
  assert.equal(visible(390530,179445,9,true)[0].geometry.instanceCount,13);
});
