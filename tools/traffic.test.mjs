import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createTraffic, slowLane } from '../src/traffic.js';
import { roadModel } from '../src/models/fleet.js';
import { carriageMotion } from '../src/models/carriages.js';

test('commuter cars and scooters dominate and BBG is the common bajaj',()=>{
  const tally=new Map();
  for(let id=0;id<10000;id++) for(const moto of [true,false]) {
    const type=roadModel(id,3,moto,false);
    tally.set(type,(tally.get(type)||0)+1);
  }
  const total=(...names)=>names.reduce((n,key)=>n+tally.get(key),0);
  assert(total('mpv','car','hatch','suv')>7000);
  assert(total('moto','motoOjol','motoMaxi','motoPillion')>7500);
  assert(tally.get('bebek')>0);
  assert(tally.get('bajaj')>tally.get('bajajOrg'));
  for(let cls=0;cls<=3;cls++) for(let lane=0;lane<6;lane++) {
    assert.equal(slowLane(cls,lane,0),false);
    if(cls<3)assert(!roadModel(1,cls,false,false).startsWith('bajaj'));
  }
  assert.equal(slowLane(4,0,0),false);
  assert.equal(slowLane(4,1,0),false);
});

test('carriages have rotating spokes and articulated legs for a full pedal cycle',()=>{
  const world=new THREE.Group(), motion=carriageMotion(world,1);
  let previous;
  for(let step=0;step<65;step++) {
    motion.reset();
    for(const type of ['andong','becak'])motion.draw(type,new THREE.Matrix4(),step/16);
    motion.commit();
    const current=world.children.map(mesh=>{
      assert(mesh.count>0 && mesh.count<=mesh.instanceMatrix.count);
      const data=mesh.instanceMatrix.array.slice(0,mesh.count*16);
      assert(data.every(Number.isFinite));
      return data;
    });
    if(previous)current.forEach((data,i)=>assert.notDeepEqual(data,previous[i]));
    previous=current;
  }
});

test('local traffic includes slower unlit carriages at close zoom in eco mode',()=>{
  const world=new THREE.Group(), target=new THREE.Vector3();
  const traffic=createTraffic(world,[{cls:5,pts:[0,0,200,0,400,0,600,0]}],null,[]);
  traffic.head.opacity=1;
  // The eastbound side at seed zero is a slow lane.
  const view={eco:true,height:160,world:{intersectsBox:()=>true},visible:(x,y,z)=>z<0};
  const sound={};
  const frame=(dt,density)=>traffic.update(view,true,target,dt,density,8,'work',1,{update(){}},sound);
  const count=frame(0,.6);
  const slow=['andong','becak'].map(name=>world.getObjectByName(name));
  assert(slow.every(m=>m.count>0));
  assert.equal(slow[0].count+slow[1].count,count);
  assert.equal(world.children.find(o=>o.isPoints).geometry.drawRange.count,0);
  assert.equal(sound.car+sound.moto,0);
  const x=slow[0].instanceMatrix.array[12];
  frame(.1,.6);
  const delta=slow[0].instanceMatrix.array[12]-x;
  assert(delta>0 && delta<=.321);
  assert.equal(frame(.1,0),0);
  assert(world.children.every(mesh=>!mesh.visible));
});
