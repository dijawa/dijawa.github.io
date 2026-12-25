import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { streetLanes, distances } from '../src/lanes.js';
import { integrateDecks, junctionCurve, joinPose } from '../src/traffic-routes.js';
import { connect, RoadGraph } from '../src/road-graph.js';
import { TrafficSpace } from '../src/traffic-space.js';
import { driver, drive, arrive, curveLimit, vehicleDetails } from '../src/driving.js';
import { createTraffic } from '../src/traffic.js';
import { parkingPose } from '../src/parking.js';

const link=(a,b,cls=2)=>({pts:[a,0,b,0],flow:'+',cls});
function lanes(rows){
  const paths=[...streetLanes(rows)];
  for(const path of paths){path.d=distances(path.p);path.first=0;}
  return paths;
}
function vehicle(owner,type='car',id=15){
  const v={owner,x:0,n:owner.off,y:1.2,dir:owner.dir,s:0,ux:1,un:0,speed:9,id};
  driver(v,type);
  return v;
}

test('direction and height restrict route choices, and both halves of a turning curve agree',()=>{
  const paths=lanes([link(0,90),{pts:[90,0,90,100],flow:'+',cls:3},link(90,200,1)]);
  const p=paths[0];
  for(const q of paths)if(q.cls===1)q.heights=[8,8];
  connect(paths);
  const route=p.exits;
  assert(route.length);
  assert(route.every(e=>e.path.cls===3 && !e.path.moto));
  const curve=junctionCurve(p,route[0]),a={},b={};
  joinPose(curve,-1e-6,1,a);
  joinPose(curve,1e-6,1,b);
  assert(Math.hypot(a.x-b.x,a.n-b.n)<.00001);
  assert(a.ux*b.ux+a.un*b.un>.9999);
  const bend=lanes([{pts:[0,0,20,0,20,70],cls:3,flow:'+'}])[0];
  assert(curveLimit(bend,14,vehicle(bend))<8);
});

test('a mapped bridge replaces the middle of the route, keeping both approaches and excluding the other carriageway',()=>{
  const paths=lanes([link(0,220),link(221,-1)]);
  const deck={lanes:2,sections:[[50,0,0,0,4],[95,0,7,0,4],[150,0,0,0,4]]};
  assert(integrateDecks(paths,[deck]).has(deck));
  for(const path of paths){
    if(path.axis[0]===221)assert.equal(path.heights,undefined);
    else{
      assert.deepEqual([...path.heights],[0,0,7,0,0]);
      assert.equal(path.p[0],0);
      assert.equal(path.p.at(-2),220);
    }
  }
});

test('camera keeps the exact car and motorcycle through a change of road class',()=>{
  for(const moto of [false,true]){
    const world=new THREE.Group(),target=new THREE.Vector3(45,0,0);
    // The road ends out of sight.
    const view={eco:false,height:120,world:{intersectsBox:()=>true},visible:x=>x<600};
    const traffic=createTraffic(world,[link(0,180),link(180,650,3)],null,[]);
    const follow=traffic.follow={moto,last:null};
    const tick=i=>traffic.update(view,i%7===0,target,1/30,.16,8,'work',1,{update(){}});
    tick(0);
    assert.ok(follow.last);
    const original=follow.last.vehicle;
    assert.equal(original.owner.cls,2);
    for(let i=1;i<750 && original.owner.cls===2;i++){
      tick(i);
      assert.equal(follow.last.vehicle,original);
      assert.equal(follow.last.missed,0);
    }
    assert.equal(original.owner.cls,3);
    tick(751);
    assert.equal(follow.last.vehicle,original);
    assert.equal(follow.last.missed,0);
  }
});

test('merging approaches yield before the junction and a separated deck stays clear',()=>{
  const paths=lanes([link(0,100),{pts:[100,-90,100,0],cls:2,flow:'+'},link(100,170,3)]);
  connect(paths);
  const a=vehicle(paths[0]),b=vehicle(paths[3]);
  a.exit=a.owner.exits[0];b.exit=b.owner.exits[0];
  const space=new TrafficSpace();
  space.reserve(a,8);space.reserve(b,20);
  assert(!space.mustYield(a,8));
  assert(space.mustYield(b,20));
  b.y=8;
  assert(!space.mustYield(b,20));
});

test('drivers brake progressively, queue behind a leader and pull aside for emergency vehicles',()=>{
  const [p]=lanes([link(0,300,3)]);
  const v=vehicle(p),ahead=vehicle(p,'mpv',81),rescue=vehicle(p,'ambulance',82);
  assert.notEqual(v.headway,vehicle(p,'car',550).headway);
  ahead.x=14;ahead.speed=0;
  rescue.x=-8;
  const space=new TrafficSpace();
  space.insert(ahead);space.insert(v);
  const dt=.05;
  drive(v,p,space,12,dt,.3,.1);
  assert(v.brake && v.speed<9 && v.speed>=9-4.8*dt);
  assert.equal(v.leader,ahead);
  space.insert(rescue);v.check=0;
  drive(v,p,space,12,dt,.3,.1);
  assert(v.yielding && v.nextShift>0);
  let lights=0;
  vehicleDetails(rescue,{light(){lights++;}},.3);
  assert(lights>0);
});

test('angkot pulls over, opens the door, exchanges passengers and continues',()=>{
  const p=lanes([link(0,400,3)])[1],v=vehicle(p,'angkot',4);
  const space=new TrafficSpace();
  let doors=0,people=0,stopped=0;
  const cast={box(){doors++;},person(){people++;},light(){}};
  for(let i=0;i<500;i++){
    const step=drive(v,p,space,10,.05,.2,.1);
    arrive(v,p,v.s+step);
    if(v.stop && v.speed===0){
      stopped+=.05;
      assert(v.shift>1);
      vehicleDetails(v,cast,i*.05);
    }
  }
  assert(doors && people && stopped>5);
  assert(!v.stop && v.speed>5 && v.shift===0);
});

test('a bike filters only with room between slow queues, then returns',()=>{
  const paths=lanes([link(0,300)]),p=paths[2];
  const v=vehicle(p,'moto',4),space=new TrafficSpace();
  v.mileage=8;v.speed=2;
  const front=vehicle(p,'moto',5);
  front.x=12;front.speed=1;
  space.insert(v);space.insert(front);
  for(const q of p.parallel)q.cars=[{speed:2,x:8,n:q.off}];
  drive(v,p,space,9,.1,.3,.1);
  assert(v.change && !v.change.to);
  space.begin();
  let min=0;
  for(let i=0;i<125;i++){
    const step=drive(v,p,space,9,.1,.3,.1);
    arrive(v,p,v.s+step);
    min=Math.min(min,v.shift);
  }
  assert(min< -3 && v.shift===0 && !v.change);
});

test('parking manoeuvres keep position and heading when reversing out of a bay',()=>{
  for(const kind of ['garage','rest','fuel']){
    const a=parkingPose(kind,12),b=parkingPose(kind,18);
    assert.equal(a.x,b.x);assert.equal(a.z,b.z);
    assert(a.brake);
    for(const t of kind==='garage'?[11,20,26]:[11,20,26,36]){
      const prev=parkingPose(kind,t-.001),next=parkingPose(kind,t+.001);
      assert(Math.hypot(next.x-prev.x,next.z-prev.z)<.02);
      assert(Math.cos(next.angle-prev.angle)>.98);
    }
  }
});

test('the PGN car stays clear of the buildings on its way',()=>{
  // Gedung C with its porch, the west tower with its canopy and the parked row.
  const solid=[[-81,-26,-9.5,12.5],[-57.5,-49,12.5,17.6],[-17,17,-20.5,25.4]];
  for(let t=0;t<36;t+=.1){
    const {x,z}=parkingPose('garage',t);
    for(const [x0,x1,z0,z1] of solid)
      assert.ok(x<x0-1||x>x1+1||z<z0-1||z>z1+1,[t,x,z].join());
  }
});

test('unloading a loop removes repeated marks but preserves a connecting road',()=>{
  const loop={axis:[0,0,10,0,10,10,0,0]},side={axis:[10,0,30,0]};
  const graph=new RoadGraph([loop,side]);
  graph.remove([loop]);
  assert.equal(graph.nodes.size,2);
  for(const rows of graph.nodes.values())assert.deepEqual(rows.map(([row])=>row.axis),[side.axis]);
  graph.remove([side]);
  assert.equal(graph.nodes.size,0);
});
