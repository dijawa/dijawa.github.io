import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { createTraffic, slowLane } from '../src/traffic.js';
import { streetLanes, distances, steer } from '../src/lanes.js';
import { TrafficSpace, overlaps, footprint } from '../src/traffic-space.js';
import { junctions } from '../src/junctions.js';
import { decodeJakpus } from '../src/jakpus.js';
import { decodeFlyovers, deckIndex } from '../src/flyovers.js';
import { Viewport } from '../src/viewport.js';
import { createFleet, familyCars, roadModel } from '../src/models/fleet.js';
import { carriageMotion } from '../src/models/carriages.js';

test('one-way links stay directed at forks, two-way traffic keeps left and closed roads stay empty',()=>{
  const link=(a,b,flow)=>({pts:[a,0,b,0],cls:2,flow});
  const ramps=[...streetLanes([link(0,20,'>'),link(40,20,'<'),link(60,40,'>'),link(60,80,'x')])];
  assert.deepEqual(ramps.map(({p,dir})=>[p[0],p.at(-2),dir]),[[0,40,1],[60,40,1]]);
  const reverse=[...streetLanes([link(0,40,'-')])];
  assert.equal(reverse.length,3);
  assert(reverse.every(({p,dir})=>p[0]>p.at(-2)&&dir===1));
  const street=[...streetLanes([link(0,40,'.')])];
  assert.equal(new Set(street.map(l=>l.dir)).size,2);
  assert(street.every(({p,dir})=>p[1]*dir>0));
});

test('steering stays continuous through short consecutive corners',()=>{
  const p=[0,0,20,0,20,3,40,3],d=distances(p);
  let prev;
  for(let k=0;k<400;k++){
    const s=12+k*.05;
    const pose=steer({p,d},s<20?0:s<23?1:2,s,5,{});
    assert(Math.abs(Math.hypot(pose.ux,pose.un)-1)<1e-8);
    if(prev){
      assert(Math.hypot(pose.x-prev.x,pose.n-prev.n)<=.05001);
      assert(prev.ux*pose.ux+prev.un*pose.un>.9998);
    }
    prev=pose;
  }
});

test('cross traffic yields across grid cells, clears after passage and ignores a separate deck',()=>{
  const space=new TrafficSpace();
  const car={id:1,x:13,n:0,y:1,ux:1,un:0,dir:1,l:2.72,w:1.16};
  const truck={...car,id:2,x:18,n:-4,ux:0,un:1,l:4.6,w:1.45};
  space.insert(truck);
  assert(!overlaps(car,truck));
  assert.equal(space.blocker(car,car),truck);
  assert.equal(space.blocker({...car,y:8},car),null);
  space.begin();
  assert.equal(space.blocker(car,car),null);
  assert(!space.locked(car,truck,5));
  assert(space.locked(truck,car,5));
});

test('close-up junctions queue only at entrances and turn toward legal exits',()=>{
  const rows=[[14,0,0,12,'-'],[-14,0,Math.PI,12,'+'],[0,14,Math.PI/2,12,'x']];
  const scene=junctions([[0,0,rows]]);
  let entered=0,exited=0;
  const actors={box(){},light(){},person(){},vehicle(type,x,y,z,a){
    assert(Math.cos(a)<-.99);
    if(x>14)entered++;
    if(x< -14)exited++;
  }};
  for(let i=0;i<300;i++)scene.begin({height:70,visible:()=>true},actors,.05,i/20,i/20,.4,0,1);
  assert(entered&&exited);
});

test('DPR interchange uses mapped directions and distinct vehicle footprints while moving and paused',()=>{
  const read=name=>gunzipSync(readFileSync(new URL('../data/'+name+'.bin.gz',import.meta.url)));
  const {roads}=decodeJakpus(read('jakpus'));
  const flow=JSON.parse(read('traffic')).core, decks=decodeFlyovers(JSON.parse(read('flyovers')));
  assert.equal(flow.length,roads.length);
  for(const i of [2,6,41,44,49,50,53,223,224])assert.equal(flow[i],'+');
  for(const i of [43,45,46,48,51,52,54])assert.equal(flow[i],'>');
  assert.equal(flow[55],'r');
  roads.forEach((r,i)=>r.flow=flow[i]);
  const world=new THREE.Group(),target=new THREE.Vector3(-3100,0,3440);
  const nearby=roads.filter(r=>r.cls<=3 && r.pts.some((x,i)=>i%2===0 && Math.hypot(x-target.x,r.pts[i+1]+target.z)<350));
  const traffic=createTraffic(world,nearby,null,[],decks,deckIndex(decks));
  const camera=new THREE.OrthographicCamera(-215,215,145,-145,1,2000),view=new Viewport();
  camera.position.copy(target).setY(400);camera.lookAt(target);
  view.sync(camera,1,290,false,false);
  let initial;
  for(let frame=0;frame<=150;frame++){
    const count=traffic.update(view,frame===0,target,frame<2?0:1/30,.15,8,'work',1,{update(){}});
    assert(count>60);
    const vehicles=[];
    for(const mesh of world.children)if(mesh.isInstancedMesh && mesh.name && mesh.name!=='trailer' && mesh.count){
      const m=mesh.instanceMatrix.array,[l,w]=footprint(mesh.name);
      for(let k=0;k<mesh.count*16;k+=16){
        const h=Math.hypot(m[k],m[k+2]);
        const v={x:m[k+12],y:m[k+13],n:-m[k+14],ux:m[k]/h,un:-m[k+2]/h,l:l-.001,w:w-.001};
        assert(Object.values(v).every(Number.isFinite));
        for(const other of vehicles)assert(!overlaps(v,other));
        vehicles.push(v);
      }
    }
    assert.equal(vehicles.length,count);
    if(frame===0)initial=vehicles;
    if(frame===1)assert.deepEqual(vehicles,initial);
    if(frame===150)assert.notDeepEqual(vehicles,initial);
  }
});

test('commuter cars and scooters dominate and BBG is the common bajaj',()=>{
  const tally=new Map();
  for(let id=0;id<10000;id++) for(const moto of [true,false]) {
    const type=roadModel(id,3,moto,false);
    tally.set(type,(tally.get(type)||0)+1);
  }
  const total=(...names)=>names.reduce((n,key)=>n+tally.get(key),0);
  assert(total(...familyCars)>7000);
  assert(total('moto','motoOjol','motoMaxi','motoPillion')>7500);
  assert(tally.get('bebek')>0);
  assert(tally.get('bajaj')>tally.get('bajajOrg'));
  for(let cls=0;cls<=3;cls++) for(let lane=0;lane<6;lane++) {
    assert.equal(slowLane(cls,lane,0),false);
    if(cls<3)assert(!roadModel(1,cls,false,false).startsWith('bajaj'));
  }
  assert.equal(slowLane(4,0,0),false);
  assert.equal(slowLane(4,1,0),false);
});

test('carriages have rotating spokes and articulated legs for a full pedal cycle',()=>{
  const world=new THREE.Group(), motion=carriageMotion(world,1);
  let previous;
  for(let step=0;step<65;step++) {
    motion.reset();
    for(const type of ['andong','becak'])motion.draw(type,new THREE.Matrix4(),step/16);
    motion.commit();
    const current=world.children.map(mesh=>{
      assert(mesh.count>0 && mesh.count<=mesh.instanceMatrix.count);
      const data=mesh.instanceMatrix.array.slice(0,mesh.count*16);
      assert(data.every(Number.isFinite));
      return data;
    });
    if(previous)current.forEach((data,i)=>assert.notDeepEqual(data,previous[i]));
    previous=current;
  }
});

test('local traffic includes slower unlit carriages at close zoom in eco mode',()=>{
  const world=new THREE.Group(), target=new THREE.Vector3();
  const traffic=createTraffic(world,[{cls:5,pts:[0,0,200,0,400,0,600,0]}],null,[]);
  traffic.head.opacity=1;
  // The eastbound side at seed zero is a slow lane.
  const view={eco:true,height:160,world:{intersectsBox:()=>true},visible:(x,y,z)=>z<0};
  const sound={};
  const frame=(dt,density)=>traffic.update(view,true,target,dt,density,8,'work',1,{update(){}},sound);
  const count=frame(0,.6);
  const slow=['andong','becak'].map(name=>world.getObjectByName(name));
  assert(slow.every(m=>m.count>0));
  assert.equal(slow[0].count+slow[1].count,count);
  assert.equal(world.children.find(o=>o.isPoints).geometry.drawRange.count,0);
  assert.equal(sound.car+sound.moto,0);
  const x=slow[0].instanceMatrix.array[12];
  frame(.1,.6);
  const delta=slow[0].instanceMatrix.array[12]-x;
  assert(delta>0 && delta<=.321);
  assert.equal(frame(.1,0),0);
  assert(world.children.every(mesh=>!mesh.visible));
});

test('cars seen from far above move in small steps, not on every frame',()=>{
  const world=new THREE.Group(),target=new THREE.Vector3(),sound={};
  const traffic=createTraffic(world,[{cls:2,pts:[0,0,400,0,800,0,1200,0]}],null,[]);
  const all={intersectsBox:()=>true},view={eco:false,height:2600,scale:1,world:all,tall:all,visible:()=>true,previous:new THREE.Matrix4()};
  const cars=world.getObjectByName('mobil');
  let transits=0,moves=0,loud=0,last;
  for(let i=0;i<60;i++){
    const count=traffic.update(view,i===0,target,1/60,.6,8,'work',1,{update(){transits++;}},sound);
    assert.ok(count>0);
    if(sound.car>0)loud++;
    const x=cars.instanceMatrix.array[12];
    if(last!==undefined&&x!==last){moves++;assert.ok(Math.abs(x-last)<3||cars.count<count);}
    last=x;
  }
  assert.equal(transits,60);
  assert.equal(loud,60);
  assert.ok(moves>=8&&moves<=16,String(moves));
});

test('every vehicle on the road has a model, and lorries stay on the main roads',()=>{
  const names=new Set(createFleet(new THREE.Group()).names),types=new Set();
  for(let cls=0;cls<=5;cls++)for(let id=0;id<20000;id++)for(const moto of [true,false]){
    const type=roadModel(id,cls,moto,false);
    if(cls>1)assert.notEqual(type,'semi');
    types.add(type);
  }
  for(const type of ['semi','truckBak','pikap',...familyCars])assert(types.has(type),type);
  for(const type of [...types,'trailer'])assert(names.has(type),type);
});

test('the container of an articulated truck turns behind its tractor',()=>{
  const world=new THREE.Group(),target=new THREE.Vector3(),pts=[-400,0];
  for(let a=0;a<=90;a+=6)pts.push(60*Math.sin(a*Math.PI/180),60-60*Math.cos(a*Math.PI/180));
  pts.push(60,460);
  const traffic=createTraffic(world,[{cls:0,oneWay:true,lanes:3,pts}],null,[]);
  const view={height:160,world:{intersectsBox:()=>true},visible:()=>true};
  let swing=0,seen=0;
  for(let frame=0;frame<900;frame++){
    traffic.update(view,frame===0,target,frame<2?0:1/20,.3,8,'work',1,{update(){}});
    const [semi,trailer]=['semi','trailer'].map(n=>world.children.find(m=>m.name===n));
    if(!semi)continue;
    assert.equal(semi.count,trailer.count);
    for(let k=0;k<semi.count*16;k+=16){
      const a=semi.instanceMatrix.array,b=trailer.instanceMatrix.array;
      // The kingpin sits on the fifth wheel.
      assert(Math.hypot(a[k+12]+a[k]*3.7-b[k+12],a[k+14]+a[k+2]*3.7-b[k+14])<.05);
      const angle=Math.acos(Math.min(1,a[k]*b[k]+a[k+2]*b[k+2]));
      assert(angle<1.2,''+angle);
      swing=Math.max(swing,angle);seen++;
    }
  }
  assert(seen>50,'seen '+seen);
  assert(swing>.05,'swing '+swing);
});
