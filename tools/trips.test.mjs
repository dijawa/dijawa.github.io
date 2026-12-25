import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { count } from './measure-traffic.mjs';
import { streetLanes, distances } from '../src/lanes.js';
import { RoadGraph, connect } from '../src/road-graph.js';
import { TrafficSpace } from '../src/traffic-space.js';
import { arrive, choose, drive, driver, position } from '../src/driving.js';
import { sampleLane } from '../src/traffic-routes.js';
import { away, hired, nextLeg, placeIndex, story, temperOf, tempers } from '../src/trips.js';
import { createTraffic } from '../src/traffic.js';
import { Viewport } from '../src/viewport.js';
import { translate } from '../src/locales/english.js';

const link=(pts,flow,cls=2)=>({pts,flow,cls});
function lanes(rows){
  const paths=[...streetLanes(rows)];
  for(const p of paths){p.d=distances(p.p);p.first=0;p.last=p.d.length-1;}
  return paths;
}
function vehicle(owner,type='car',id=15){
  const v={owner,x:0,n:0,y:1.2,dir:owner.dir,s:owner.dir>0?.1:owner.d.at(-1)-.1,ux:1,un:0,speed:8,id};
  driver(v,type);
  return v;
}
// Drives one vehicle alone and returns the largest jump between two steps.
function ride(v,space,seconds,each){
  let jump=0;
  const pose=sampleLane(v.owner,v.s,{});
  v.x=pose.x;v.n=pose.n;v.ux=pose.ux;v.un=pose.un;
  for(let i=0;i<seconds*20;i++){
    const p=v.owner,s=Math.min(p.d.at(-1)-.00001,Math.max(.00001,v.s+drive(v,p,space,10,.05,.3,.1)*p.dir)),q=sampleLane(p,s,{});
    position(v,p,s,q);
    jump=Math.max(jump,Math.hypot(q.x-v.x,q.n-v.n));
    v.x=q.x;v.n=q.n;v.ux=q.ux;v.un=q.un;
    arrive(v,p,s);
    each?.(v);
  }
  return jump;
}

for(const name of ['dpr','thamrin','pancoran','menteng','monas'])test('nobody appears or vanishes in view, and the same vehicles are there when the camera returns: '+name,()=>{
  const r=count(name,{seconds:25});
  assert.ok(r.mean>40,String(r.mean));
  assert.equal(r.gone,0,JSON.stringify(r.where));
  assert.equal(r.born,0,JSON.stringify(r.where));
  assert.ok(r.kept>.85,String(r.kept));
  assert.ok(r.stuck<r.last*.05,r.stuck+' of '+r.last);
});

test('rush hour keeps moving, nobody is locked at a junction for longer than a minute',()=>{
  for(const name of ['dpr','monas']){
    const r=count(name,{seconds:90,fps:20});
    assert.equal(r.gone+r.born,0,JSON.stringify(r.where));
    assert.ok(r.stuck<r.last*.02,r.stuck+' of '+r.last+' at '+name);
  }
});

test('at a dead end a vehicle turns round, and at the end of a one-way road it waits',()=>{
  const two=lanes([link([0,0,200,0],'.',3)]);
  connect(two);
  const p=two.find(q=>!q.moto&&q.dir>0),v=vehicle(p);
  assert.ok(ride(v,new TrafficSpace(),45)<1);
  assert.equal(v.owner.dir,-1);
  assert.equal(v.owner.axis,p.axis);
  const one=lanes([link([0,0,120,0],'+')]);
  connect(one);
  const w=vehicle(one[0]);
  assert.ok(ride(w,new TrafficSpace(),40)<1);
  assert.equal(w.owner,one[0]);
  assert.equal(w.speed,0);
  assert.ok(one[0].d.at(-1)-w.s>.05);
});

test('a road that passes a side street lets vehicles turn into it halfway',()=>{
  const paths=lanes([link([0,0,150,0,300,0],'+'),link([150,0,150,200],'+',3),link([150,200,400,200],'+',2)]);
  connect(paths);
  const p=paths.find(q=>q.cls===2&&!q.moto),side=q=>q.cls===3;
  assert.ok(paths.some(q=>q.cls===2&&!q.moto&&q.forks.some(f=>!f.must&&f.links.some(l=>side(l.path)))));
  const inner=paths.filter(q=>q.cls===2&&!q.moto).find(q=>q.forks.some(f=>!f.must));
  const took=goal=>{
    const v=vehicle(inner);v.x=0;v.n=0;v.trip={task:'pergi',to:goal,end:Infinity};
    choose(v,inner);
    return !!v.exit&&side(v.exit.path);
  };
  assert.ok(took({x:150,n:2000}));
  assert.ok(!took({x:3000,n:0}));
  assert.ok(p);
});

test('links of a region go when the region goes',()=>{
  const west=lanes([link([0,0,100,0],'+')]),east=lanes([link([100,0,200,0],'+')]);
  const graph=new RoadGraph(west);
  graph.add(east);
  connect([...west,...east],graph);
  assert.ok(west[0].exits.some(l=>east.includes(l.path)));
  graph.remove(east);
  connect(west,graph);
  assert.ok(!west[0].exits);
});

test('an ojol looks for a passenger, picks them up, delivers them and starts again',()=>{
  const ring=lanes([link([0,0,1500,0],'.',3),link([1500,0,1500,900],'.',3),link([1500,900,0,900],'.',3),link([0,900,0,0],'.',3)]);
  connect(ring);
  for(const type of ['motoOjol','taxi']){
    const p=ring.find(q=>q.moto===(type==='motoOjol')&&q.dir>0);
    const v=vehicle(p,type,30),tasks=[],stops=new Set();
    ride(v,new TrafficSpace(),420,()=>{
      if(tasks.at(-1)!==v.trip.task)tasks.push(v.trip.task);
      if(v.stop?.elapsed>1)stops.add(v.trip.task);
    });
    assert.deepEqual(tasks.slice(0,4),['cari','jemput','antar','cari'],type);
    assert.deepEqual([...stops].sort(),['antar','jemput'],type);
    assert.ok(hired(type));
  }
});

test('drivers head for a named place nearby, heavy vehicles stay on the large roads',()=>{
  const find=placeIndex([{name:'Pasar Baru',x:1200,z:-100},{name:'Jauh',x:90000,z:0}]);
  let named=0;
  for(let id=0;id<200;id++){
    const v={id,type:'car',x:0,n:0,mileage:0};
    nextLeg(v,find);
    if(!v.trip.to.name)continue;
    named++;
    assert.equal(v.trip.to.name,'Pasar Baru');
    assert.ok(away(v,1,0)<.1&&away(v,-1,0)>1.9);
    v.temper=tempers.biasa;
    assert.match(story(v),/menuju Pasar Baru$/);
    assert.match(translate(story(v)),/heading for Pasar Baru$/);
  }
  assert.ok(named>20);
  const paths=lanes([link([0,0,100,0],'+'),link([100,0,100,300],'+',5),link([100,0,300,-20],'+',2)]);
  connect(paths);
  for(let id=0;id<60;id++){
    const v=vehicle(paths[0],'semi',id);
    v.trip={task:'kirim',to:{x:100,n:3000},end:Infinity};
    choose(v,paths[0]);
    assert.equal(v.exit.path.cls,2);
  }
});

test('patient and hurried drivers differ in speed, distance and how soon they overtake',()=>{
  const seen=new Set();
  for(let id=0;id<300;id++)seen.add(temperOf(id,'mpv'));
  assert.equal(seen.size,3);
  const [p]=lanes([link([0,0,900,0],'+')]);
  const pick=t=>{for(let id=0;;id++)if(temperOf(id,'mpv')===t)return vehicle(p,'mpv',id);};
  const calm=pick(tempers.sabar),fast=pick(tempers.buru);
  assert.ok(fast.factor>calm.factor*1.2&&fast.headway<calm.headway*.8&&fast.accel>calm.accel);
  assert.notEqual(temperOf(4,'truckTank'),tempers.buru);
});

test('traffic in front of a closed street stops or turns round instead of driving into it',()=>{
  const world=new THREE.Group(),target=new THREE.Vector3(200,0,0),view=new Viewport();
  const camera=new THREE.OrthographicCamera(-215,215,145,-145,1,2000);
  camera.position.copy(target).setY(400);camera.lookAt(target);
  view.sync(camera,1,290,false,false);
  let on=false;
  const covers=(x,z)=>on&&x>250&&x<330&&Math.abs(z)<20;
  const cast={box(){},light(){},person(){},vehicle(){},greet(){}};
  const activity={begin(){},end(){},covers,slowdown:()=>1,bodies:[],shut:()=>false,actors:cast};
  const space=new TrafficSpace();
  const traffic=createTraffic(world,[link([-400,0,800,0],'.',3)],null,[],[],undefined,{activity,vehicle:()=>null},space);
  const tick=first=>traffic.update(view,first,target,1/20,.3,8,'work',1,{update(){}});
  tick(true);
  for(let i=0;i<40;i++)tick();
  on=true;tick();tick();
  let prior=new Set(space.previous),turned=0;
  const dirs=new Map([...prior].map(v=>[v,v.dir]));
  for(let i=0;i<900;i++){
    tick();
    const now=new Set(space.previous);
    for(const v of prior)if(!now.has(v))assert.ok(Math.abs(v.x-200)>205,`${v.type} vanished at ${v.x}`);
    for(const v of now){
      if(!prior.has(v)){assert.ok(Math.abs(v.x-200)>195,`${v.type} appeared at ${v.x}`);dirs.set(v,v.dir);}
      if(!v.join&&!v.exit)assert.ok(!covers(v.x,-v.n));
      if(dirs.get(v)!==v.dir){turned++;dirs.set(v,v.dir);}
    }
    prior=now;
  }
  assert.ok(turned>2,String(turned));
});
