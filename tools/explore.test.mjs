import test from 'node:test';
import assert from 'node:assert/strict';
import {cabPosition,favoriteList} from '../src/explore.js';
import {calendar,scheduled,cityPresets,cityLife} from '../src/city-life.js';
import {basins,depthAt,runoff,floodShader} from '../src/runoff.js';
import {Group} from 'three';

test('water accumulates during a storm, drains gradually and stays inside catchments',()=>{
  const high=runoff(0,true,18);
  assert.equal(high,1);
  assert.equal(runoff(1,false,30),0);
  assert.ok(runoff(1,false,1)>.9);
  for(const [,x,z,r] of basins){
    assert.equal(depthAt(x,z,high),.36);
    assert.ok(depthAt(x+.6*r,z,high)<.36);
    assert.equal(depthAt(x+r,z,high),0);
    assert.equal(depthAt(x,z,0),0);
  }
  assert.doesNotMatch(floodShader,/\d+\.\d*\./);
});

test('daily activities respect school hours, Friday, weekends and WIB midnight',()=>{
  const date=calendar(Date.parse('2026-12-31T16:58Z'));
  assert.equal(date.date,'12-31');
  assert.ok(scheduled('school',6.9,'work',date));
  assert.ok(scheduled('school',14,'work',date));
  assert.ok(!scheduled('school',14,'weekend',date));
  assert.ok(scheduled('jumat',12,'friday',date));
  assert.ok(!scheduled('jumat',13.2,'friday',date));
  assert.ok(!scheduled('takjil',17,'work',date));
  assert.ok(scheduled('takjil',17,'work',{...date,ramadan:true}));
  assert.ok(scheduled('saturday',19,'weekend',{...date,saturday:true}));
  assert.ok(!scheduled('concert',14,'weekend',date));
  assert.ok(scheduled('match',16,'weekend',date));
});

test('city shortcuts reveal their scenes, with finite positions for people, props and processions',()=>{
  const jumps=new Map();
  cityPresets(jumps);
  const life=cityLife(new Group());
  const view={scale:1,height:27,visible:()=>true};
  const types=new Set();
  function draw(...args){assert.ok(args.slice(0,4).every(Number.isFinite));}
  const actors={person:(id,...p)=>draw(...p),vehicle(type,...p){types.add(type);draw(...p);},box:draw,light:draw,round:draw};
  for(const id of ['newyear','mudik','takbiran','natal','imlek','capgomeh','padam','port','laga','banjir','kebakaran','lomba','konser'])assert.equal(jumps.get('event-'+id).event,id);
  assert.equal([...jumps.values()].filter(j=>/Kembang api/.test(j.name)).length,1);
  for(const {view:pose,scene,h} of jumps.values()){
    assert.ok(pose.every(Number.isFinite));
    if(!scene)continue;
    assert.ok(scheduled(scene,h,'work',{},scene),scene);
    life.update(view,actors,5,h,'work',1,scene);
  }
  let drawn=0;
  const count={...actors,person(){drawn++;},box(){drawn++;}};
  life.update(view,count,5,10,'work',1,'ondel',(x,z)=>x===-884&&z===-578);
  const without=drawn;
  life.update(view,count,5,10,'work',1,'ondel');
  assert.ok(drawn-without>without,'a protest clears the performers');
  for(const type of ['truckDump','vanCommuter','patwal','mpvLux','moto'])assert.ok(types.has(type));
});

test('cab sits at the leading end on its own track in either direction',()=>{
  const run={path:{points:[0,0,1000,0],dist:[0,1000]},route:{mode:'lrt'},distance:500,cars:Array(6),spacing:18.5,dir:1};
  const east=cabPosition(run,1);
  run.dir=-1;
  const west=cabPosition(run,1);
  assert.ok(east.x>555 && west.x<445);
  assert.equal(east.z,-west.z);
  assert.equal(east.dx,1);
  assert.equal(west.dx,-1);
  assert.ok(east.y>13.8);
});

test('saved camera poses round trip and broken entries are ignored',()=>{
  const valid={name:'Monas',pos:[5,10,15],tgt:[1,2,3]};
  assert.deepEqual(favoriteList(JSON.stringify([valid,{...valid,tgt:[1,null,3]}])),[valid]);
  assert.deepEqual(favoriteList('bad json'),[]);
});
