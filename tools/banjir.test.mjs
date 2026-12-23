import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as THREE from 'three';
import {eventSites} from '../src/events.js';
import {eventScene} from '../src/models/event-scenes.js';
import {ROUND,level,mud,depth,surface,elevation,houses,trips,VESSELS,vesselAt,pieceAt,rescues,sounds} from '../src/models/banjir.js';

const config=eventSites.find(s=>s.id==='banjir');
const open=()=>{const site={...config,elapsed:0};return {site,...eventScene(site)};};
const places=mesh=>{
  const m=new THREE.Matrix4();
  return Array.from({length:mesh.count},(_,i)=>{mesh.getMatrixAt(i,m);return new THREE.Vector3().setFromMatrixPosition(m);});
};

test('the houses of the flood are those of the map',()=>{
  const raw=gunzipSync(readFileSync(new URL('../assets/metro/metro-jk156.bin.gz',import.meta.url)));
  const size=raw.readUInt32LE(0),meta=JSON.parse(raw.subarray(4,4+size)),blocks=new Int16Array(raw.buffer.slice(raw.byteOffset+4+size,raw.byteOffset+raw.length));
  const mapped=new Set();
  for(let i=0;i<blocks.length;i+=6)mapped.add((meta.x+blocks[i]/2)+','+-(meta.y+blocks[i+1]/2)+','+blocks[i+5]/10);
  assert.ok(houses.length>80);
  for(const [x,z,,,,h] of houses)assert.ok(mapped.has(x+','+z+','+h),x+','+z);
});

test('the water rises to the windows, stays, sinks slowly and leaves mud',()=>{
  // From the river into the village, never over the camp or the bridge.
  const village=[[3250,4685],[3308,4668],[3230,4769],[3290,4728]];
  for(const [x,z] of village){
    assert.ok(depth(x,z,45)>.5&&surface(x,z,45)>1.9&&surface(x,z,45)<2.4,x+','+z);
    assert.ok(depth(x,z,128)<-.1);
  }
  for(const [x,z] of [[3383,4756],[3386,4776],[3398,4770],[3365,4775],[3400,4790]])for(let e=0;e<ROUND;e+=3)assert.ok(depth(x,z,e)<0);
  for(let e=0;e<ROUND;e+=3)assert.ok(surface(3155,4836,e)<1);
  assert.ok(level(30)-level(0)>.5&&level(80)>.7&&level(104)>0&&level(125)<-.4);
  assert.ok(mud(60)===0&&mud(125)===1&&mud(0)===0&&mud(149)===0);
  for(let e=0;e<2*ROUND;e+=.1){
    assert.ok(abs(level(e+.1)-level(e))<.02,'level '+e);
    assert.ok(abs(mud(e+.1)-mud(e))<.03);
  }
  // Level where it is deep, on the street where it ends.
  assert.ok(abs(surface(3250,4685,45)-surface(3280,4685,45))<.05);
});
const {abs}=Math;

test('boats and rafts keep their speed, their distance and enough water under them',()=>{
  const a={},b={};
  for(let i=0;i<VESSELS;i++)for(let e=0;e<ROUND*2;e+=.1){
    vesselAt(i,e,a);vesselAt(i,e+.1,b);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<1.25,'boat '+i+' at '+e);
    assert.ok(abs(Math.atan2(Math.sin(a.heading-b.heading),Math.cos(a.heading-b.heading)))<.32,'turn of boat '+i+' at '+e.toFixed(1));
    assert.ok(depth(a.x,a.z,e)>.12,'aground '+i+' at '+e.toFixed(1));
    for(let j=i+1;j<VESSELS;j++){vesselAt(j,e,b);assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>(i<3&&j<3?5.4:6),i+' meets '+j+' at '+e.toFixed(1));}
    for(const [x,z,w,d,angle] of houses){
      const u=(a.x-x)*Math.cos(angle)-(a.z-z)*Math.sin(angle),v=(a.x-x)*Math.sin(angle)+(a.z-z)*Math.cos(angle);
      assert.ok(abs(u)>w/2+1||abs(v)>d/2+1,'boat '+i+' in a house at '+e.toFixed(1));
    }
  }
});

test('everyone stays inside the site, moves without jumps and leaves the roofs',()=>{
  const {site,group,update}=open(),crowd=group.getObjectByName('Pejalan kaki');
  assert.ok(crowd.count>=120&&crowd.count<=250,''+crowd.count);
  const m=new THREE.Matrix4(),size=new THREE.Vector3(),read=()=>places(crowd).map((p,i)=>{crowd.getMatrixAt(i,m);p.size=size.setFromMatrixScale(m).y;return p;});
  const roofed=()=>read().filter(p=>p.y>5&&p.size>.3).length,at=e=>{site.elapsed=e;update(e);};
  at(2);const start=roofed();
  assert.equal(start,rescues.reduce((n,r)=>n+r.count,0)+3);
  at(95);assert.equal(roofed(),3);
  at(ROUND+2);assert.equal(roofed(),start);
  let before;
  for(let e=0;e<ROUND+10;e+=.1){
    at(e);
    const row=read();
    for(const [i,p] of row.entries()){
      assert.ok(Number.isFinite(p.x+p.y+p.z)&&abs(p.x)<=site.w&&abs(p.z)<=site.d&&p.y>=0,i+' at '+e);
      if(before&&p.size>.1&&before[i].size>.1)assert.ok(p.distanceTo(before[i])<1.6,'person '+i+' at '+e.toFixed(1)+' '+p.distanceTo(before[i]).toFixed(2));
    }
    before=row;
  }
});

test('nobody in the water stands deeper than the chest, and things float on it',()=>{
  const {site,group,update}=open(),crowd=group.getObjectByName('Pejalan kaki');
  for(const e of [0,20,45,70,100]){
    site.elapsed=e;update(e);
    for(const p of places(crowd)){
      const x=p.x+site.x,z=p.z+site.z;
      if(elevation(x,z)<-.3||depth(x,z,e)<.1)continue;
      assert.ok(surface(x,z,e)-p.y<1.3,x.toFixed()+','+z.toFixed()+' '+(surface(x,z,e)-p.y).toFixed(2));
    }
  }
  const a={},b={};
  for(let i=0;i<128;i++)for(let e=0;e<200;e+=.25){
    pieceAt(i,e,a);pieceAt(i,e+.25,b);
    assert.ok(abs(a.y-surface(a.x,a.z,e))<1e-6);
    if(a.size>.1&&b.size>.1)assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<2.6,i+' at '+e);
  }
});

test('the scene is light enough and every sound is heard',()=>{
  const {site,group,update,stage,cue,sounds:voices}=open();
  assert.equal(voices,sounds);
  let triangles=0,own=0;
  group.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,n=(g.index?.count??g.attributes.position.count)/3;triangles+=n*(o.isInstancedMesh?o.count:g.instanceCount??1);});
  for(const o of group.children.at(-1).children)o.traverse(c=>{if(c.isMesh)own++;});
  assert.ok(triangles<400000,''+triangles);assert.ok(own<=20,''+own);
  const heard=new Set();
  for(let e=0;e<60;e+=1/30){site.elapsed=e;const name=cue();if(name)heard.add(name);}
  assert.deepEqual([...heard].sort(),Object.keys(sounds).sort());
  for(const night of [0,1])for(const height of [60,300,2000]){update(10,height>300);stage(.02,{minutes:600,night,height,scale:1.4,eco:height>300});}
  assert.ok(!group.getObjectByName('Riak').visible&&group.getObjectByName('Air banjir').visible);
});
