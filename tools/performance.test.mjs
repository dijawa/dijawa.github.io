import test from 'node:test';
import assert from 'node:assert/strict';
import { phoneProfile, renderRatio, nearLandmark, createEase, adaptiveQuality } from '../src/performance.js';

test('a phone starts in the light profile in either orientation, a narrow desktop does not',()=>{
  assert.equal(phoneProfile(true,390,844),true);
  assert.equal(phoneProfile(true,844,390),true);
  assert.equal(phoneProfile(false,390,844),false);
  assert.equal(phoneProfile(true,1280,800),false);
});

test('mobile pixel budgets apply only to the 3D canvas and allow higher detail on demand',()=>{
  for(const [w,h] of [[390,844],[412,750],[844,390]]){
    const standard=renderRatio(true,true,3,w,h);
    assert(standard>=1.7 && standard<=1.8);
    assert(renderRatio(true,false,3,w,h)>standard);
    assert.equal(renderRatio(true,true,1,w,h),1);
  }
  for(const eco of [true,false]){
    const ratio=renderRatio(true,eco,3,1200,600);
    const pixels=Math.floor(1200*ratio)*Math.floor(600*ratio);
    assert(pixels<=(eco?960000:1600000));
  }
  assert.equal(renderRatio(false,false,2,1920,1080),1.75);
  assert.equal(renderRatio(false,true,2,1920,1080),1);
});

test('nearby landmark tiles survive small zoom and pan changes but leave the wide view',()=>{
  assert(nearLandmark(Math.hypot(384,384),2454,false));
  assert(!nearLandmark(630,2454,false));
  assert(nearLandmark(630,2750,true));
  assert(!nearLandmark(700,2454,true));
  assert(!nearLandmark(10,3000,true));
});

test('a slow game draws fewer pixels in steps and returns to full size afterwards',()=>{
  const ease=createEase();
  for(let i=0;i<200;i++)assert.equal(ease(16,true),1);
  let least=1;
  for(let i=0;i<300;i++)least=ease(40,true);
  assert.equal(least,.64);
  assert.equal(ease(40,false),1);
  // A single hiccup changes nothing.
  for(let i=0;i<50;i++)assert.equal(ease(i%10?16:90,true),1);
});

test('eco adjusts in small steps, recovers after sustained headroom and resets for photos',()=>{
  const auto=adaptiveQuality();
  assert.equal(auto(5000,true),1);
  let before=1;
  for(let i=0;i<300;i++){
    const q=auto(80,true);
    assert.ok(q<=before&&before-q<.05&&q>=.45);
    before=q;
  }
  assert.ok(before<.5);
  assert.equal(auto(33,true),before);
  for(let i=0;i<1100;i++)auto(33,true);
  assert.equal(auto(33,true),1);
  assert.ok(auto(800,true)<1);
  assert.equal(auto(80,false),1);
});
