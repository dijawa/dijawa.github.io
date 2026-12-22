import test from 'node:test';
import assert from 'node:assert/strict';
import { setupCityAudio, soundMix } from '../src/city-audio.js';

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

test('a protest is heard close by, and its sirens and crowd fade with distance',()=>{
  const demo={...roads,crowd:1,siren:.6};
  assert.ok(soundMix(demo,'sun',12,56).crowd>.9);
  assert.ok(soundMix(demo,'sun',12,56).crowd>soundMix(demo,'sun',12,600).crowd);
  assert.equal(soundMix(roads,'sun',12,56).crowd,0);
});

test('sound comes back on an iPhone after another app interrupted it',async()=>{
  const listeners={};
  const button=()=>({classList:{toggle(){}},dataset:{}});
  const parts={masterSound:button(),sound:button(),volume:{valueAsNumber:60},volumeValue:{}};
  const buttons=[{...button(),dataset:{audio:'car'}}];
  // Any audio node or parameter: every method returns another one.
  const node=()=>new Proxy(function(){},{get:(t,k)=>k==='then'?undefined:k==='getChannelData'?()=>[]:t[k]??=node(),apply:node,set:()=>true});
  let ctx,resumed=0;
  class AudioContext{
    constructor(){
      ctx=this;
      return new Proxy(this,{get:(t,k)=>k in t?t[k]:node()});
    }
    state='suspended';currentTime=0;sampleRate=1;
    addEventListener(type,run){this.changed=run;}
    resume(){resumed++;this.state='running';return Promise.resolve();}
    suspend(){this.state='suspended';return Promise.resolve();}
  }
  const session={type:'auto'},old={};
  const globals={window:{AudioContext},AudioContext,navigator:{audioSession:session},document:{
    hidden:false,getElementById:id=>parts[id],querySelectorAll:()=>buttons,addEventListener:(type,run)=>{listeners[type]=run;}
  },localStorage:{getItem:()=>null,setItem(){}}};
  for(const [name,value] of Object.entries(globals)){
    old[name]=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{value,configurable:true,writable:true});
  }
  try{
    setupCityAudio(()=>{});
    listeners.touchend();
    assert.equal(ctx.state,'running');
    assert.equal(session.type,'playback','plays in silent mode');
    ctx.state='interrupted';
    listeners.touchend();
    assert.equal(ctx.state,'running');
    assert.equal(resumed,2);
    parts.masterSound.onclick();
    assert.equal(session.type,'auto','other apps get their sound back');
    await new Promise(done=>setTimeout(done,150));
    assert.equal(ctx.state,'suspended');
    parts.masterSound.onclick();
    listeners.click();
    assert.equal(ctx.state,'running');
  }finally{
    for(const [name,d] of Object.entries(old))d?Object.defineProperty(globalThis,name,d):delete globalThis[name];
  }
});
