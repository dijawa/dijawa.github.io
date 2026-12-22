import test from 'node:test';
import assert from 'node:assert/strict';
import { leg, maxStops, timeline, validStops } from '../src/tour-path.js';
import { videoSize, videoType, renderScale } from '../src/recorder.js';

const monas={name:'Monas',x:-884,y:62,z:-640,height:340,bearing:350,elevation:25};
const hi={name:'Bundaran HI',x:-1370,y:53,z:1480,height:600,bearing:20,elevation:35};
const bogor={name:'Kebun Raya Bogor',x:-4042,y:5,z:45630,height:1380,bearing:26,elevation:50};
const close=(a,b)=>{for(const k of ['x','y','z','height','elevation'])assert.ok(Math.abs(a[k]-b[k])<1e-3*Math.max(1,Math.abs(b[k])),k+' '+a[k]+' '+b[k]);};

test('a flight starts and ends exactly at its stops and turns the short way',()=>{
  for(const [a,b] of [[monas,hi],[hi,bogor],[bogor,monas],[monas,{...monas,height:3000}],[monas,monas]]){
    const l=leg(a,b);
    assert.ok(l.seconds>=1.8&&l.seconds<=13);
    close(l.view(0),a);close(l.view(1),b);
    for(let t=0;t<=1;t+=.05)assert.ok(Object.values(l.view(t)).every(Number.isFinite));
  }
  assert.ok(Math.abs(leg(monas,hi).view(1).bearing-380)<1e-6);
});

test('long flights rise above the city and never jump between frames',()=>{
  const l=leg(monas,bogor);
  assert.ok(l.view(.5).height>15000);
  assert.ok(l.view(.5).elevation>50);
  let before=l.view(0);
  for(let i=1;i<=l.seconds*60;i++){
    const v=l.view(i/l.seconds/60);
    assert.ok(Math.hypot(v.x-before.x,v.z-before.z)<Math.min(v.height,before.height)*.06,'step '+i);
    before=v;
  }
});

test('the timeline visits every stop in order and tempo only changes its length',()=>{
  const stops=[monas,hi,bogor],slow=timeline(stops,.6),fast=timeline(stops,1.7);
  assert.ok(Math.abs(slow.seconds*.6-fast.seconds*1.7)<1e-6);
  let last=0;
  for(let t=0;t<fast.seconds;t+=.1){
    const {index}=fast.at(t);
    assert.ok(index===last||index===last+1);
    last=index;
  }
  assert.equal(last,2);
  close(fast.at(0).view,monas);close(fast.at(fast.seconds).view,bogor);
});

test('damaged saved stops are dropped and the amount is capped',()=>{
  assert.deepEqual(validStops('x'),[]);
  assert.deepEqual(validStops([monas,null,{...monas,x:'1'},{...monas,height:0},{...monas,elevation:120}]),[monas]);
  assert.equal(validStops(Array(50).fill(monas)).length,maxStops);
});

test('videos have even sides, at most Full HD, and prefer MP4',()=>{
  assert.deepEqual(videoSize(2400,1187),[1920,950]);
  assert.deepEqual(videoSize(667,1187),[668,1188]);
  assert.match(videoType(false,()=>true),/^video\/mp4/);
  assert.match(videoType(true,()=>true),/mp4a/);
  assert.equal(videoType(true,t=>t.startsWith('video/webm')),'video/webm;codecs=vp9,opus');
  assert.equal(videoType(false,()=>false),'');
});

test('a render is Full HD unless that costs too many pixels',()=>{
  assert.equal(1920/(1920*renderScale(1920,1080,0,false)),1);
  const [w,h,ratio]=[1440,800,9/16],k=renderScale(w,h,ratio,false);
  assert.ok(k>1&&w*h*k*k<=9e6+1);
  assert.equal(1000*renderScale(1600,1000,1,false),1080);
  assert.ok(390*844*renderScale(390,844,0,true)**2<=4e6+1);
});

test('only pictures made by the page are kept with a stop',()=>{
  const stop={name:'A',x:0,y:0,z:0,height:300,bearing:0,elevation:30};
  const kept=thumb=>validStops([{...stop,thumb}])[0].thumb;
  assert.equal(kept('data:image/jpeg;base64,AAAA'),'data:image/jpeg;base64,AAAA');
  for(const bad of ['https://example.com/a.jpg','data:image/svg+xml;base64,AAAA',7,undefined])assert.equal(kept(bad),undefined);
});
