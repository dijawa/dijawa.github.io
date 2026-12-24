import test from 'node:test';
import { restoreGrades } from '../src/metro.js';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { calendarDay, daysToLebaran, exodus, seasons, restCrowd, NORMAL, PACKED, EMPTY } from '../src/lebaran.js';
import { setupEvents, eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { regionalDeck } from '../src/flyovers.js';
import { createTraffic, deckLanes } from '../src/traffic.js';
import { TrafficSpace } from '../src/traffic-space.js';
import { Viewport } from '../src/viewport.js';

const wib=text=>Date.parse(text+'+07:00');

test('the calendar counts down to Lebaran and picks the events of the day',()=>{
  // 1 Syawal 1448 falls on 10 March 2027 in the civil calendar.
  assert.equal(daysToLebaran(wib('2027-03-10T12:00')),0);
  assert.equal(daysToLebaran(wib('2027-03-09T00:01')),1);
  assert.equal(daysToLebaran(wib('2027-03-03T12:00')),7);
  assert.equal(daysToLebaran(wib('2027-03-02T12:00')),null);
  assert.equal(daysToLebaran(wib('2027-03-11T12:00')),null);
  const on=(id,text,h)=>seasons[id](calendarDay(wib(text)),h);
  assert.ok(on('mudik','2027-03-05T12:00',12));
  assert.ok(!on('mudik','2027-03-10T12:00',12));
  assert.ok(on('takbiran','2027-03-09T19:30',19.5)&&on('takbiran','2027-03-10T00:30',.5));
  assert.ok(!on('takbiran','2027-03-09T12:00',12)&&!on('takbiran','2027-03-08T20:00',20));
  assert.ok(on('newyear','2026-12-31T20:00',20)&&on('newyear','2027-01-01T00:20',.33));
  assert.ok(!on('newyear','2026-12-31T12:00',12)&&!on('newyear','2027-01-01T05:00',5)&&!on('newyear','2026-12-30T23:59',23.99));
});

test('seasonal events switch themselves on and leave manual choices alone',t=>{
  const element=()=>{
    const classes=new Set();
    return {children:[],style:{setProperty(){}},offsetWidth:150,classList:{toggle(k){return classes.delete(k)?false:!!classes.add(k);}},
      append(...n){this.children.push(...n);},querySelector(){return null;},insertAdjacentHTML(){},setAttribute(){},remove(){}};
  };
  const parts={demoSites:element(),otherSites:element(),eventMenu:{click(){}}},now=Date.now;
  globalThis.document={body:element(),getElementById:id=>parts[id],createElement:element};
  t.after(()=>{delete globalThis.document;Date.now=now;});
  const events=setupEvents(new THREE.Scene(),()=>{});
  const camera=new THREE.OrthographicCamera(-100,100,100,-100,1,9000),view=new Viewport();
  camera.position.set(0,2000,0);camera.lookAt(0,0,0);
  view.sync(camera,1,2000,false,false);
  const at=(text,h)=>{Date.now=()=>wib(text);events.update(camera,view,.1,{minutes:h*60});return [...events.active].map(e=>e.id).join();};
  assert.equal(at('2026-12-31T12:00',12),'');
  assert.equal(at('2026-12-31T23:00',23),'newyear');
  assert.equal(at('2027-01-01T01:30',1.5),'');
  assert.equal(events.mood,undefined);
  assert.equal(at('2027-03-09T20:00',20),'mudik,takbiran');
  assert.equal(events.mood,exodus);
  // Switched off by hand: it stays off for the rest of the evening.
  const row=parts.otherSites.children.find(r=>r.children[0].textContent==='Malam Takbiran');
  row.children[0].onclick();
  assert.equal(at('2027-03-09T21:00',21),'mudik');
  // Switched on by hand on an ordinary day: it is not switched off.
  assert.equal(at('2027-03-10T09:00',9),'');
  row.children[0].onclick();
  assert.equal(at('2027-03-12T09:00',9),'takbiran');
});

function tollLanes(){
  const unpack=f=>gunzipSync(readFileSync(new URL('../'+f,import.meta.url)));
  const grades=restoreGrades(JSON.parse(unpack('data/grades.bin.gz'))),lanes=[];
  for(const id of ['13063-8477','13063-8478']){
    const raw=unpack('assets/metro/metro-'+id+'.bin.gz'),meta=JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)));
    meta.roads.forEach(([cls,pts],i)=>{
      const g=grades[id]?.[i];
      if(cls===0&&g&&Math.abs(g[0])===3)for(const l of deckLanes(regionalDeck(new Float32Array(pts),g)))lanes.push({...l,cls});
    });
  }
  return lanes;
}

test('only the median lane of the ground level road to Jakarta is reversed',()=>{
  const lanes=tollLanes();
  let flipped=0;
  for(const lane of lanes){
    const {flow,flip}=exodus(lane),east=(lane.p.at(-2)-lane.p[0])*lane.dir>0;
    assert.equal(flow,east||flip?PACKED:NORMAL,JSON.stringify([lane.p.slice(0,2),lane.p.slice(-2),lane.dir,flow]));
    if(!flip)continue;
    flipped++;
    assert.ok(!east&&lane.track===2);
    assert.ok(Math.max(...lane.heights)<10);
  }
  assert.ok(flipped>=3);
  // A reversed lane keeps its verdict once its direction has changed.
  const lane=lanes.find(l=>exodus(l).flip);
  assert.ok(exodus({...lane,baseDir:lane.dir,dir:-lane.dir}).flip);
  assert.equal(exodus({cls:1,p:[-1300,-1500,-1300,500],dir:1}).flow,EMPTY);
  assert.equal(exodus({cls:2,p:[22000,-9000,22300,-9100],dir:1}).flow,NORMAL);
});

test('vehicles in the reversed lane really turn round, and back again afterwards',()=>{
  // Fresh each run: the westbound carriageway past the rest area.
  const deck=regionalDeck(new Float32Array([23600,-10245,21700,-9574]),[3,0,[0,0,2015,0]]);
  const world=new THREE.Group(),space=new TrafficSpace(),traffic=createTraffic(world,[],null,[],[],undefined,undefined,space);
  traffic.addRoads('toll',[],[{...deck,cls:0}]);
  const camera=new THREE.OrthographicCamera(-150,150,150,-150,1,9000),view=new Viewport(),target=new THREE.Vector3(22650,0,9909.5);
  camera.position.set(22650,2000,9909.5);camera.up.set(0,0,-1);camera.lookAt(target);camera.updateMatrixWorld();
  view.sync(camera,1,300,false,false);
  const headings=mood=>{
    const seen=new Map(),count=[0,0,0];
    for(let i=0;i<90;i++){
      traffic.update(view,i===0,target,1/30,.6,10,'work',1,{running:[],update(){}},undefined,{active:new Set(),mood});
      if(i<30)continue;
      for(const v of space.previous){
        const old=seen.get(v);
        if(old!==undefined&&Math.abs(v.x-old)>.001)count[v.owner.track]+=Math.sign(v.x-old);
        seen.set(v,v.x);
      }
    }
    return count.map(Math.sign);
  };
  assert.deepEqual(headings(),[-1,-1,-1]);
  assert.deepEqual(headings(exodus),[-1,-1,1]);
  assert.deepEqual(headings(),[-1,-1,-1]);
});

test('the parade closes its street, carries torches and beats the bedug in time',()=>{
  const site=eventSites.find(s=>s.id==='takbiran'),scene=eventScene(site);
  const torches=scene.group.getObjectByName('Obor');
  assert.ok(torches.count>120);
  scene.update(12.5);
  const m=new THREE.Matrix4(),p=new THREE.Vector3();
  for(let i=0;i<torches.count;i++){
    torches.getMatrixAt(i,m);p.setFromMatrixPosition(m);
    assert.ok(Math.abs(p.z)<3.6&&p.y>=0&&p.y<3);
  }
  assert.ok(site.closure[0]>=site.w);
  let beats=0;
  for(let t=0;t<24;t+=1/60)if(scene.beat(t))beats++;
  assert.ok(beats>=58&&beats<=60,beats);
  scene.stage(.02,{night:1,scale:1.4});
});

test('parked cars at the rest area leave the way in free',()=>{
  const cars=[];
  restCrowd({box(){},vehicle:(type,x,y,z)=>cars.push([type,x,z])},3);
  assert.ok(cars.length>20&&cars.some(c=>c[0]==='busCoach'));
  assert.deepEqual(cars.filter(([,x,z])=>z<25&&Math.abs(x-1.5)<2.9),[]);
});
