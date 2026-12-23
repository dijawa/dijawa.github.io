import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile, tileScale } from '../src/details.js';
import { ll } from '../src/jakpus.js';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import {
  anniversary, ROUND, LAPS, PULL, clocks, sack, sackRun, clog, clogRun, egg, eggRun, winnerOf, plank, pull, tug, tries, REACH, climber, pole, sounds
} from '../src/models/lomba.js';

const config=eventSites.find(s=>s.id==='lomba');
const show=()=>{const site={...config,elapsed:0};return {site,scene:eventScene(site)};};

test('the banner counts the years since 1945 on the calendar of Jakarta',()=>{
  assert.equal(anniversary(Date.parse('2026-08-17T00:00:00+07:00')),81);
  assert.equal(anniversary(Date.parse('2027-01-01T00:01:00+07:00')),82);
  assert.equal(anniversary(Date.parse('2026-12-31T23:59:00+07:00')),81);
});

test('every race has one winner in time, a stumble does not win, and all return to the start',()=>{
  const o={};
  for(const [name,race,run,end] of [['sack',sack,sackRun,sack.x+sack.hop*sack.hops],['clog',clog,clogRun,clog.x+clog.cycles*1.36],['egg',egg,eggRun,egg.x+egg.length]]){
    const best=new Set();
    for(let n=0;n<12;n++){
      const t0=[...Array(LAPS)].findIndex((_,s)=>clocks[name](s)<1)+n*LAPS,w=winnerOf(name,t0+3);
      best.add(w.best);
      assert.ok(w.time>8&&w.time<21,name+' '+w.time);
      let falls=0;
      for(let i=0;i<race.count;i++){
        let x;
        for(let u=0;u<LAPS;u+=.05){
          run(i,t0+u,o);
          if(x!==undefined)assert.ok(Math.abs(o.x-x)<.55,name+' jumps at '+u);
          x=o.x;
          if((o.fall||o.v)>.3){falls++;assert.ok(!o.done&&i!==w.best,name+' winner fell');}
          assert.ok(o.x>=race.x-.01&&o.x<=end+.01);
        }
        run(i,t0+LAPS-.5,o);
        assert.ok(Math.abs(o.x-race.x)<.6,name+' is back');
      }
      assert.ok(falls>20,name+' somebody stumbles');
    }
    assert.ok(best.size>1,name+' has other winners');
  }
});

test('a clog lies still while the foot on it carries the weight',()=>{
  for(const side of [0,1])for(let n=1;n<9;n++){
    const from=(n+side*.5)*1.36;
    for(let f=0;f<.5;f+=.05)assert.ok(Math.abs(plank(from+f*1.36,side)-plank(from,side))<1e-9);
    assert.ok(Math.abs(plank(from+1.36,side)-plank(from,side)-1.36)<1e-9);
  }
});

test('the tug of war sways, is won by each side in turn and starts again in the middle',()=>{
  const at=(u,n)=>u-10+n*PULL;
  assert.ok(pull(at(38,1))*pull(at(38,2))<0&&Math.abs(pull(at(38,1)))>2.4);
  for(let t=0;t<2*PULL;t+=.05)assert.ok(Math.abs(pull(t+.05)-pull(t))<.2);
  assert.ok(Math.abs(pull(at(1,1)))<1e-6);
});

test('the climbers slide down twice and reach the prizes at the third attempt',()=>{
  const o={},top=t=>{let y=0;for(let i=0;i<9;i++)y=Math.max(y,climber(i,t,o).y);return y;};
  const when=q=>(q-9+ROUND)%ROUND;
  for(const {slip} of tries)if(slip){assert.ok(top(when(slip-.3))>3.5);assert.ok(top(when(slip+2.5))<.1);}
  assert.ok(Math.abs(top(when(REACH))+1.84-pole.ring)<.7,'hand at the ring');
  assert.ok(top(when(122))<.1);
  for(let i=0;i<9;i++){
    let last;
    for(let t=0;t<=2*ROUND;t+=.05){
      const {angle,radius,y}=climber(i,t,o),p=new THREE.Vector3(radius*Math.cos(angle),y,radius*Math.sin(angle));
      if(last)assert.ok(p.distanceTo(last)<.6,`climber ${i} jumps at ${t}`);
      assert.ok(radius>.35,'outside the pole');
      last=p;
    }
  }
});

test('nobody jumps, leaves the lot or sinks into the ground, and nobody hides in the pole or the stage',()=>{
  const {site,scene}=show(),mesh=scene.group.getObjectByName('Pejalan kaki'),m=new THREE.Matrix4(),p=new THREE.Vector3(),last=[];
  assert.ok(mesh.count>180&&mesh.count<=250,String(mesh.count));
  for(let t=0;t<=ROUND+20;t+=.1){
    site.elapsed=t;scene.update(t);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,m);p.setFromMatrixPosition(m);
      const size=Math.hypot(m.elements[0],m.elements[1],m.elements[2]);
      assert.ok(Number.isFinite(p.x+p.y+p.z+size),'finite');
      assert.ok(Math.abs(p.x)<=site.w&&Math.abs(p.z)<=site.d&&p.y>=0,`${i} at ${t}: ${p.toArray()}`);
      const before=last[i]??=new THREE.Vector3().copy(p);
      if(size>.1)assert.ok(p.distanceTo(before)<.95,`${i} jumps at ${t}`);
      before.copy(p);
    }
    for(const a of mesh.geometry.attributes.aAnim0.array)if(!Number.isFinite(a))assert.fail('animation at '+t);
  }
});

test('the sacks, clogs and spoons stay with their people and the rope in the hands',()=>{
  const {site,scene}=show(),m=new THREE.Matrix4(),p=new THREE.Vector3();
  const sacks=scene.group.getObjectByName('Karung'),rope=scene.group.getObjectByName('Tambang');
  for(let t=1;t<18;t+=.5){
    site.elapsed=t;scene.update(t);
    for(let i=0;i<sacks.count;i++){sacks.getMatrixAt(i,m);p.setFromMatrixPosition(m);assert.ok(Math.abs(p.x-sackRun(i,t,{}).x)<.5);}
  }
  site.elapsed=8;scene.update(8);
  assert.ok(rope.scale.y>.97&&Math.abs(rope.position.x-tug.x-pull(8))<1e-6);
  site.elapsed=32;scene.update(32);
  assert.ok(rope.scale.y<.05,'the rope lies on the ground');
  let calls=0;
  scene.group.traverse(o=>{if(o.isMesh||o.isPoints)calls++;});
  assert.ok(calls<=20,String(calls));
  // The view of the whole field stays below 400 thousand triangles.
  scene.stage(.1,{night:0,minutes:600,height:55,scale:1,eco:false});
  let triangles=0;
  scene.group.traverse(o=>{if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);});
  assert.ok(triangles<4e5,String(triangles));
  // Economy mode drops spectators, never the people of a game.
  const crowd=scene.group.getObjectByName('Pejalan kaki'),all=crowd.count;
  scene.update(32,true);
  assert.ok(crowd.count<all*.75&&crowd.count>90);
});

test('whistles, cheers, the march and the groans are heard at their moments',()=>{
  const {site,scene}=show(),heard={};
  for(let t=0;t<ROUND;t+=1/30){
    site.elapsed=t;
    const cue=scene.cue();
    if(cue){(heard[cue]??=[]).push(t);assert.equal(typeof sounds[cue],'function',cue);}
  }
  for(const name of Object.keys(sounds))assert.ok(heard[name],name);
  assert.equal(heard.menang.length,1);
  assert.equal(heard.yah.length,2);
  assert.ok(Math.abs(heard.menang[0]-(REACH-9))<.1);
  assert.ok(heard.peluit.length>=13);
  assert.ok(heard.mars1[0]<1);
  // Nothing is played late after a pause or twice after a restart.
  site.elapsed=500;assert.equal(scene.cue(),undefined);
  site.elapsed=0;scene.cue();
});

test('the lot is empty on the detailed map and the houses of the kampung stand around it',async()=>{
  await MeshoptDecoder.ready;
  const [x,n]=ll(106.82752125,-6.1836195),cx=x-768,cz=-n+9*768,c=Math.cos(config.angle),s=Math.sin(config.angle);
  let around=0;
  for(const layer of 'mbd'){
    const bytes=gunzipSync(readFileSync(new URL('../assets/landmarks/'+layer+'-1_9.bin.gz',import.meta.url)));
    const {index,attributes:{position}}=decodeTile(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),layer==='b');
    for(let i=0;i<index.count;i+=3){
      // Corners, edges and the middle of every triangle.
      const p=[0,1,2].map(j=>{const v=index.getX(i+j),a=cx+position.getX(v)*tileScale.x-config.x,b=cz+position.getZ(v)*tileScale.z-config.z;return [a*c-b*s,a*s+b*c,position.getY(v)*tileScale.y];});
      for(const [u,v,w] of [[1,0,0],[0,1,0],[0,0,1],[.5,.5,0],[0,.5,.5],[.5,0,.5],[1/3,1/3,1/3]]){
        const at=k=>p[0][k]*u+p[1][k]*v+p[2][k]*w,a=Math.abs(at(0)),b=Math.abs(at(1));
        assert.ok(a>config.w||b>config.d,`${layer} ${at(0)},${at(1)},${at(2)}`);
        if(a<config.w+25&&b<config.d+25&&at(2)>3&&at(2)<9)around++;
      }
    }
  }
  assert.ok(around>2000,String(around));
});
