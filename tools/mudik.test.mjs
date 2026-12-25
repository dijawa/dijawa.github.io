import test from 'node:test';
import assert from 'node:assert/strict';
import { daysToLebaran, calendarDay, seasons, NORMAL, PACKED, CLOSED, EMPTY } from '../src/lebaran.js';
import { ways, wayOf, nearest, oneWay, outward, homeward, density, levelOf, LEVELS, flowLines, ONE_WAY } from '../src/mudik.js';

const wib=text=>Date.parse(text+'+07:00');

test('one file sets the date, other years follow the calendar',()=>{
  assert.equal(daysToLebaran(wib('2027-03-10T00:01')),0);
  assert.equal(daysToLebaran(wib('2027-03-18T12:00')),-8);
  assert.equal(daysToLebaran(wib('2027-03-19T12:00')),null);
  // Another decision of the government moves the whole season.
  assert.equal(daysToLebaran(wib('2027-03-10T12:00'),[Date.parse('2027-03-11')/86400000]),1);
  assert.equal(daysToLebaran(wib('2027-03-03T12:00'),[Date.parse('2027-03-11')/86400000]),null);
  // 1 Syawal 1449 falls near 27 February 2028.
  assert.ok(Math.abs(daysToLebaran(wib('2028-02-27T12:00')))<=1);
  const on=(id,text,h=12)=>seasons[id](calendarDay(wib(text+'T12:00')),h);
  assert.ok(on('mudik','2027-03-03')&&on('mudik','2027-03-09')&&!on('mudik','2027-03-10'));
  assert.ok(!on('balik','2027-03-11')&&on('balik','2027-03-12')&&on('balik','2027-03-18')&&!on('balik','2027-03-19'));
  assert.ok(on('salat','2027-03-09',20)&&on('salat','2027-03-10',7)&&!on('salat','2027-03-10',11)&&!on('salat','2027-03-11',7));
  assert.ok(on('ketupat','2027-03-17',9)&&!on('ketupat','2027-03-16',9));
});

test('the ways reach from Merak to Probolinggo and to Ketapang without a gap',()=>{
  const km=id=>wayOf(id).length/1000;
  assert.ok(km('trans')>820&&km('trans')<870);
  assert.ok(km('merak')>90&&km('merak')<105);
  for(const {p,id} of ways)for(let i=2;i<p.length;i+=2)
    assert.ok(Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])<10000,id+' '+i);
  // The toll plaza at Kalikangkung is kilometre 414.
  const gate=nearest(385349,-89137,0);
  assert.equal(gate.way.id,'trans');
  assert.ok(Math.abs(gate.at/1000-414)<12,String(gate.at));
});

const road=(way,at,forward,extra={})=>{
  const {p,d}=wayOf(way);
  let i=1;
  while(d[i]<at)i++;
  const points=[p[i*2-2],p[i*2-1],p[i*2],p[i*2+1]];
  return {cls:wayOf(way).cls,p:points,axis:points,dir:forward?1:-1,...extra};
};
test('traffic is dense away from Jakarta before Lebaran and back again after it',()=>{
  for(const [id,at] of [['trans',600000],['merak',50000],['bandung',30000],['pantura',200000],['ketapang',90000]]){
    assert.deepEqual(outward(road(id,at,true)),{flow:PACKED,flip:false},id);
    assert.deepEqual(outward(road(id,at,false)),{flow:NORMAL,flip:false},id);
    assert.deepEqual(homeward(road(id,at,false)),{flow:PACKED,flip:false},id);
    assert.deepEqual(homeward(road(id,at,true)),{flow:NORMAL,flip:false},id);
  }
  // Both carriageways lead one way between Cikampek and Semarang, without ramps against it.
  assert.deepEqual(outward(road('trans',200000,false)),{flow:PACKED,flip:true});
  assert.deepEqual(outward(road('trans',200000,false,{ramp:true})),{flow:CLOSED,flip:false});
  assert.deepEqual(homeward(road('trans',200000,true)),{flow:PACKED,flip:true});
  assert.ok(!oneWay(wayOf('trans'),ONE_WAY[0]-1)&&!oneWay(wayOf('merak'),200000));
  // A reversed lane keeps its verdict.
  const lane=road('trans',200000,false);
  assert.ok(outward({...lane,baseDir:lane.dir,dir:-lane.dir}).flip);
  // Streets elsewhere keep their own flow, the centre of Jakarta empties.
  assert.equal(outward({cls:0,p:[90000,-300000,91000,-300000],dir:1}).flow,NORMAL);
  assert.equal(outward({cls:2,p:[600000,-100000,600300,-100000],dir:1}).flow,NORMAL);
  assert.equal(outward({cls:2,p:[-1300,-1500,-1300,500],dir:1}).flow,EMPTY);
});

test('the map changes with the hour and shows every level',()=>{
  const seen=new Set();
  for(const {id,length} of ways)for(let km=0;km<length/1000;km+=5)for(let h=0;h<24;h++)for(const back of [false,true]){
    const load=density(id,km,h,back);
    assert.ok(load>=.12&&load<=1);
    seen.add(levelOf(load));
  }
  assert.equal(seen.size,LEVELS.length);
  assert.ok(density('trans',60,20)>density('trans',60,13)+.2);
  assert.ok(density('trans',20,20)>density('trans',600,20));
  const lines=flowLines(),state={height:300000,pixels:700,hour:20,back:false,on:true};
  assert.ok(lines.update(.1,state)&&lines.mesh.visible);
  const before=[...lines.mesh.geometry.attributes.color.array.slice(0,3000)];
  lines.update(.1,{...state,hour:13});
  assert.notDeepEqual([...lines.mesh.geometry.attributes.color.array.slice(0,3000)],before);
  assert.ok(lines.mesh.geometry.index.count/3<12000);
  assert.ok(!lines.update(.1,{...state,height:2000})&&!lines.mesh.visible);
  assert.ok(!lines.update(.1,{...state,on:false}));
});
