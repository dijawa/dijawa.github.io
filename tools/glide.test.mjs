import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createGlide, glideButton } from '../src/glide.js';

const up=new THREE.Vector3(0,1,0);
const run=(glide,offset,seconds,fps=60,near=1,far=1e6)=>{
  const steps=[];
  for(let i=0;i<Math.round(seconds*fps);i++){const before=offset.clone();glide.step(1/fps,offset,up,near,far);steps.push(before.distanceTo(offset));}
  return steps;
};

test('a tap eases in and out, and ends at the same place at any frame rate',()=>{
  for(const fps of [20,30,60,120]){
    const glide=createGlide(),offset=new THREE.Vector3(0,300,400);
    glide.tap(.32,-.33);
    const steps=run(glide,offset,1.6,fps),top=steps.indexOf(Math.max(...steps));
    if(fps>=60)assert.ok(top>1&&steps[0]<steps[top]*.6,fps+' starts gently');
    assert.ok(steps.at(-1)<1e-6&&!glide.moving);
    assert.ok(Math.abs(offset.length()-500*Math.exp(-.33))<.1,fps+' '+offset.length());
    assert.ok(Math.abs(Math.atan2(offset.x,offset.z)-.32)<.001);
  }
});

test('quick taps add up, and opposite taps cancel out',()=>{
  const glide=createGlide(),offset=new THREE.Vector3(0,300,400);
  for(let i=0;i<4;i++){glide.tap(.32,0);run(glide,offset,.08);}
  run(glide,offset,2);
  assert.ok(Math.abs(Math.atan2(offset.x,offset.z)-1.28)<.001);
  glide.tap(0,.33);run(glide,offset,.1);glide.tap(0,-.33);run(glide,offset,2);
  assert.ok(Math.abs(offset.length()-500)<.1);
});

test('holding moves steadily, release coasts to a stop, and limits leave no backlog',()=>{
  const glide=createGlide(),offset=new THREE.Vector3(0,300,400);
  glide.hold(0,-1.5);run(glide,offset,.6);
  const a=offset.length();run(glide,offset,.5);
  assert.ok(Math.abs(Math.log(offset.length()/a)+.75)<.02);
  run(glide,offset,20,60,50);
  assert.ok(Math.abs(offset.length()-50)<.2);
  glide.release();glide.tap(0,.33);run(glide,offset,1.6,60,50);
  assert.ok(offset.length()>68);
  glide.tap(.32,0);glide.stop();
  assert.equal(glide.step(.02,offset,up,1,1e6),false);
});

test('a button counts one press once, whether by pointer or keyboard',async()=>{
  const listeners={},button={addEventListener:(type,f)=>{listeners[type]=f;}},calls=[];
  const glide={tap:(...v)=>calls.push(['tap',...v]),hold:(...v)=>calls.push(['hold',...v]),release:()=>calls.push(['release'])};
  glideButton(button,glide,[1,0],[2,0],()=>{});
  listeners.pointerdown({button:0,pointerId:4});listeners.pointerup({pointerId:4});listeners.click({detail:1});
  assert.deepEqual(calls,[['tap',1,0],['release']]);
  listeners.click({detail:0});
  assert.equal(calls.length,3);
  listeners.pointerdown({button:0,pointerId:5});
  await new Promise(done=>setTimeout(done,340));
  listeners.lostpointercapture({pointerId:5});
  assert.deepEqual(calls.slice(3),[['tap',1,0],['hold',2,0],['release']]);
  listeners.pointerdown({button:2,pointerId:6});
  assert.equal(calls.length,6);
});
