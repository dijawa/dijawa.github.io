import test from 'node:test';
import assert from 'node:assert/strict';
import { bitrateFor, choose, clear, likeness } from '../src/encoding.js';

test('a blurred encoder is passed over for one that keeps the detail',async()=>{
  const quality={hardware:21,software:39,variable:45},tried=[];
  const measure=async name=>{tried.push(name);return quality[name];};
  assert.deepEqual(await choose(Object.keys(quality),measure),{config:'software',quality:39});
  assert.deepEqual(tried,['hardware','software']);
  quality.software=26;quality.variable=0;
  assert.equal((await choose(Object.keys(quality),measure)).config,'software','the best of a poor lot');
  assert.equal(await choose(['a'],async()=>0),null);
});

test('likeness ignores a colour shift but not lost detail',()=>{
  const picture=f=>Uint8ClampedArray.from({length:4096*4},(_,i)=>i%4===3?255:f(i>>2));
  const detail=i=>60+i*7919%97;
  const a=picture(detail);
  assert.ok(likeness(picture(i=>detail(i)*.9+12),a)>50);
  assert.ok(likeness(picture(i=>108),a)<clear);
});

test('more frames cost more bits, but not in proportion',()=>{
  const half=bitrateFor(1920,1080,30),full=bitrateFor(1920,1080,60);
  assert.ok(full>half&&full<half*2&&full<5e7);
});
