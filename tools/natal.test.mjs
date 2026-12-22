import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { calendarDay, seasons } from '../src/lebaran.js';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { bells, carol, roundLength } from '../src/models/natal.js';

test('Christmas starts on the eve and ends on the evening of the day',()=>{
  const on=(text,h)=>!!seasons.natal(calendarDay(Date.parse(text+'+07:00')),h);
  assert.ok(on('2026-12-24T19:00',19)&&on('2026-12-25T00:10',.2)&&on('2026-12-25T12:00',12));
  assert.ok(!on('2026-12-24T12:00',12)&&!on('2026-12-25T23:00',23)&&!on('2026-12-23T20:00',20)&&!on('2026-12-26T09:00',9));
});

test('the bells toll six times and then play the whole carol, once per round',()=>{
  // 24 bars in three-four time.
  assert.equal(carol.reduce((n,[,beats])=>n+beats,0),72);
  const next=bells(),notes=[];
  assert.equal(next(0),undefined);
  for(let t=1/60;t<roundLength;t+=1/60){const n=next(t);if(n!==undefined)notes.push(n);}
  assert.deepEqual(notes.slice(0,5),[0,0,0,0,0]);
  assert.equal(notes.length,5+carol.length);
  assert.ok(notes.slice(5).every(hz=>hz>500&&hz<1500));
  // Not a burst of missed notes after a pause.
  assert.notEqual(next(roundLength*2+4),undefined);
  assert.equal(next(roundLength*2+4.01),undefined);
});

test('worshippers carry candles and nobody stands in the tree or the way in',()=>{
  const site=eventSites.find(s=>s.id==='natal'),scene=eventScene(site);
  const crowd=scene.group.getObjectByName('Pejalan kaki'),lights=scene.group.getObjectByName('Lilin');
  assert.ok(crowd.count>210&&lights.count>60,[crowd.count,lights.count].join());
  const m=new THREE.Matrix4(),p=new THREE.Vector3(),aisle=new Set();
  for(let t=0;t<30;t+=.5){
    scene.update(t);
    for(let i=0;i<crowd.count;i++){
      crowd.getMatrixAt(i,m);p.setFromMatrixPosition(m);
      assert.ok(Math.hypot(p.x+19.5,p.z+.5)>3.9);
      if(Math.abs(p.x)<1.6&&p.z>-8&&p.z<11)aisle.add(i);
    }
  }
  // Only the 18 late arrivals use the aisle.
  assert.equal(aisle.size,18);
  scene.stage(.02,{night:1,scale:1.4});
  assert.ok(scene.group.getObjectByName('Lampu gereja'));
});
