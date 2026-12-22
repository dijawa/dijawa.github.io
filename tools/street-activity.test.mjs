import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { prepareNetwork } from '../src/transit.js';
import { follow, signalPhase, junctions } from '../src/junctions.js';
import { boardingPhase, boardingTarget, passengers, services } from '../src/boarding.js';
import { diversion, incidents, respond } from '../src/incidents.js';
import * as THREE from 'three';
import { bridgePose, streetActivity } from '../src/street-activity.js';

test('crosswalk interval is protected from both directions of traffic',()=>{
  const angles=[0,Math.PI/2,Math.PI,-Math.PI/2];
  const roads=angles.map(a=>[14*Math.cos(a),14*Math.sin(a),a,16]);
  const scene=junctions([[0,0,roads]]);
  const view={height:55,visible:()=>true};
  let walking=0,brakes=0,turns=0;
  const actors={box(){},light(){},person(seed,x,y,z,a,travel,gesture,profile){
    if(profile!==undefined)return; // Vendors walk along the kerb, outside the crossing.
    if(travel!==null){
      assert.equal(signalPhase(t,0,0,0).color,0);
      assert.equal(signalPhase(t,0,0,1).color,0);
      walking++;
    }
  },vehicle(type,x,y,z,a,color,braking,turn){
    assert.ok([x,y,z,a].every(Number.isFinite));
    if(braking)brakes++;
    if(turn)turns++;
  }};
  let t=0;
  for(let i=0;i<1120;i++){
    t=i/20;
    assert.ok(!signalPhase(t,0,0,0).color||!signalPhase(t,0,0,1).color);
    scene.begin(view,actors,.05,t,t,.4,1,1);
  }
  assert.ok(walking&&brakes&&turns);
  assert.ok(scene.covers(10,2));
  assert.ok(!scene.covers(70,2));
});

test('cars decelerate and keep their bumper spacing when stopping and restarting',()=>{
  let speed=8,room=25,slowing=false;
  for(let i=0;i<150;i++){
    const next=follow(speed,room,9,.05);
    if(next<speed&&next>0)slowing=true;
    speed=next;
    room-=speed*.05;
    assert.ok(room>=-1e-8);
  }
  assert.ok(slowing&&room<.01&&speed===0);
  assert.ok(follow(speed,Infinity,9,.05)>0);
  assert.ok(follow(speed,Infinity,9,.05)<1);
});

test('bridge traversal uses both staircases and stays on the deck over traffic',()=>{
  for(const width of [12,22]){
    const points=Array.from({length:1000},(_,i)=>bridgePose(width,i*.1));
    assert.ok(points.some(p=>p.x<-14&&p.y<1.8));
    assert.ok(points.some(p=>p.x>14&&p.y<1.8));
    assert.ok(points.filter(p=>Math.abs(p.z)<width/2).every(p=>p.y>8&&Math.abs(p.x)<1));
    for(let i=1;i<points.length;i++)assert.ok(Math.abs(points[i-1].y-points[i].y)<.35);
  }
});

test('all four boarding shortcuts find an above-ground stop on each calendar',()=>{
  const network=prepareNetwork(JSON.parse(gunzipSync(readFileSync(new URL('../data/transit.bin.gz',import.meta.url)))));
  for(const mode of Object.keys(services))for(const day of ['weekday','weekend']){
    const target=boardingTarget(network,mode,day,27660);
    assert.ok(target?.view.every(Number.isFinite),mode);
    assert.ok(target.view[5]>2);
    assert.ok(network.routes.some(r=>r.mode===mode&&r.runs.some(run=>
      [day,'daily'].includes(run.day)&&run.calls.some(c=>c.arrive+run.shift===target.start&&c.depart-c.arrive>=9))));
  }
});

test('passengers alight before others board, with doors closed outside dwell',()=>{
  const call={arrive:40,depart:60};
  assert.equal(boardingPhase(call,39),null);
  assert.equal(boardingPhase(call,61),null);
  assert.equal(boardingPhase(call,40).open,0);
  assert.equal(boardingPhase(call,60).open,0);
  for(let t=40;t<=60;t+=.1){
    const p=boardingPhase(call,t);
    if(p.enter>0)assert.equal(p.exit,1);
    if(p.enter>0&&p.enter<1||p.exit>0&&p.exit<1)assert.equal(p.open,1);
  }
  let doorCount=0,people=0;
  const actors={box(){},light(){doorCount++;},person(){people++;}};
  const run={route:{mode:'mrt'},call,atTime:45};
  passengers(actors,run,{},0,2,1,0,0);
  assert.equal(doorCount,0);
  run.stopped=true;
  passengers(actors,run,{},0,2,1,0,0);
  assert.equal(doorCount,4);
  assert.ok(people>=8);
});

test('road closures merge lanes and passing vehicles clear the ambulance',()=>{
  for(const outer of [true,false]){
    assert.equal(diversion(0,outer,null),-1.55);
    assert.ok(Math.abs(diversion(0,outer,0)+3.7)>2);
  }
  for(const site of incidents){
    const sound={siren:0},types=new Set();
    const actors={box(){},light(){},person(){},vehicle(type,...pose){
      assert.ok(pose.slice(0,4).every(Number.isFinite));
      types.add(type);
    }};
    for(let elapsed=0;elapsed<40;elapsed+=.5)respond({...site,elapsed},actors,sound,site,.2);
    assert.ok(types.has(({fire:'truckFire',medic:'ambulance',crash:'patwal',works:'truckDump'})[site.id]));
    assert.equal(sound.siren>0,site.id!=='works');
  }
});

test('street shortcuts work together, rain gear clears and a demo slows nearby lanes only',()=>{
  const world=new THREE.Group(),jumps=new Map();
  const data={signals:[],jpo:[],life:[],lots:[]};
  const activity=streetActivity(world,data,{stops:{}},jumps);
  const demo={id:'dpr',kind:'demo',x:12,z:10};
  const traffic=new Set();
  const fleet={draw(v){traffic.add(v.type);return true;}};
  // Look at the pickup streets only: visitors at every entrance in the region
  // together exceed the number of people drawn in one frame.
  const streets=[...jumps].filter(([id])=>id.startsWith('pickup-')).map(([,p])=>p);
  const view={height:25,scale:1,visible:(x,y,z)=>streets.some(p=>Math.hypot(p.view[0]-x,p.view[1]-z)<120)};
  for(const preset of streets)preset.onVisit();
  const events={active:new Set([demo])};
  function render(wet){
    activity.begin(view,fleet,.1,.25,wet,{x:0,z:0},{},events,60,1,'work');
    activity.end();
  }
  render(.55);
  assert.ok(activity.slowdown(12,10)<.5);
  assert.equal(activity.slowdown(1000,2000),1);
  for(const key of ['mikro','angkot','busSingle','motoOjol'])assert.ok(traffic.has(key),key);
  const gear=world.children.find(m=>m.geometry?.type==='ConeGeometry');
  assert.ok(gear.count>0);
  events.active.clear();
  render(1);
  assert.equal(gear.count,0);
  assert.equal(activity.slowdown(12,10),1);
});
