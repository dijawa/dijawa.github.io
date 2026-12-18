import test from 'node:test';
import assert from 'node:assert/strict';
import { soundMix } from '../src/city-audio.js';

const roads={car:12,moto:7,level:.75,pan:-6};

test('traffic ambience follows the visible vehicle types and fades with zoom',()=>{
  const busy=soundMix(roads,'sun',8,180);
  const high=soundMix(roads,'sun',8,1400);
  assert.ok(busy.car>high.car && busy.moto>high.moto && busy.horn>high.horn);
  assert.ok(busy.side<0 && busy.side>=-1);
  assert.equal(soundMix({...roads,moto:0},'sun',8,180).moto,0);
  const clear=soundMix({car:0,moto:0,level:0,pan:0},'sun',8,180);
  assert.equal(clear.car+clear.moto+clear.horn,0);
  assert.equal(clear.side,0);
  assert.ok(clear.bird>busy.bird);
});

test('birds, night animals and weather effects follow the scene clock and rainfall',()=>{
  const morning=soundMix(roads,'sun',6,200);
  const night=soundMix(roads,'sun',21,200);
  const drizzle=soundMix(roads,'rain',6,200,.35);
  const storm=soundMix(roads,'storm',21,200);
  assert.ok(morning.bird>0 && morning.night===0 && morning.rain===0);
  assert.ok(night.night>0 && night.bird===0);
  assert.ok(drizzle.bird===0 && drizzle.rain>0 && !drizzle.storm);
  assert.ok(storm.night===0 && storm.rain>drizzle.rain && storm.storm);
});
