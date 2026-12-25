import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { fields, flights, flightPose, flightBoard, links, mountFlights } from '../src/models/angkutan/penerbangan.js';
import { shell } from '../src/models/angkutan/bandara.js';

test('both airport boards share a unique daily flight and matching gate times',()=>{
  const rows=flights();
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  for(const [a,b] of links)for(const [x,y] of [[a,b],[b,a]]){
    const trips=rows.filter(r=>r.from.iata===x&&r.to.iata===y);
    assert.ok(trips.length>=3,x+y);
    if(x==='HLP'&&y==='BDO')assert.ok(trips.length>=12&&trips.every(r=>r.type==='AT72'));
  }
  for(const a of fields){
    const board=flightBoard(a);
    const used=[];
    for(const {row,arrival,time} of board){
      assert.equal(time,arrival?Math.round(row.park):row.leave);
      assert.equal(arrival?row.to:row.from,a);
      assert.ok(row.leave<row.climbAt&&row.climbAt<row.finalAt&&row.finalAt<row.land&&row.land<row.park&&row.end<1440);
      const at=arrival?row.land:row.leave+row.track.a.leaving.at(-1).t/60;
      assert.ok(used.every(t=>Math.abs(t-at)>=2));
      used.push(at);
    }
  }
});

test('continuous gate-to-gate poses at both runway joins and throughout cruise',()=>{
  for(const row of flights()){
    const at=t=>flightPose(row,t,()=>100);
    assert.equal(at(row.leave-.01),null);
    assert.equal(at(row.leave).phase,'Pushback');
    assert.equal(at(row.land-.1).phase,'Pendekatan');
    assert.equal(at(row.park+.1).phase,'Parkir');
    assert.equal(at(row.end+.01),null);
    for(const t of [row.climbAt,row.finalAt]){
      const p=at(t-1e-6),q=at(t+1e-6);
      assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<.1,row.key);
      assert.ok(Math.abs(p.speed-q.speed)<.1);
    }
    for(let t=row.leave;t<row.end;t+=.5){
      const p=at(t);
      assert.ok(Number.isFinite(p.x+p.z+p.y+p.pitch+p.yaw+p.speed)&&p.y>=0,row.key);
    }
    assert.equal(at((row.climbAt+row.finalAt)/2).phase,'Jelajah');
  }
});

test('ATR propellers rotate separately and a moving flight retains its label outside both airport tiles',()=>{
  const group=shell('AT72','XX'),before=group.children[0].instanceMatrix.array.slice();
  group.userData.spin(.34);
  assert.notDeepEqual(group.children[0].instanceMatrix.array,before);
  const world=new THREE.Group(),markers=[],view={add:()=>{}};
  const update=mountFlights(view,world,markers,()=>{});
  const row=flights().find(r=>r.from.iata==='HLP'&&r.to.iata==='BDO');
  let label;
  for(const t of [row.leave,(row.climbAt+row.finalAt)/2,row.park+1]){
    markers.length=0;
    update(t,flightPose(row,t));
    const current=markers.find(r=>r.id===row.key);
    assert.ok(current);
    label??=current;
    assert.equal(current,label);
  }
  update(0,{x:0,z:0});
  assert.equal(world.children.length,0);
});

test('extra runway and apron footprints clear generated obstacles only on the pavement',async()=>{
  const {fitSites}=await import('../src/models/sites.js');
  const {airfields}=await import('../src/models/java-airfields.js');
  for(const a of airfields){
    const {x,z,angle,gate,apron}=a;
    const tile={x,y:-z,bounds:[x-1500,-z-1500,x+1500,-z+1500],blocks:new Int16Array([0,0,20,20,0,60,2800,2800,20,20,0,60])};
    const cleared=fitSites(tile,[],()=>false);
    assert.equal(tile.blocks.length,6);
    assert.ok(cleared(x+gate*Math.cos(angle)+apron*Math.sin(angle),z-gate*Math.sin(angle)+apron*Math.cos(angle)));
    assert.ok(!cleared(x+1400,z-1400));
  }
});

test('cruise uses feet above sea level, route direction and aircraft limits',()=>{
  const limits={A320:39100,B737:41000,AT72:25000};
  const seen=new Set();
  for(const row of flights()){
    const t=row.climbAt+(row.track.stages[1].t+row.track.stages[1].time/2)/60;
    const p=flightPose(row,t,()=>800),q=flightPose(row,t,()=>0);
    assert.equal(p.phase,'Jelajah');
    assert.equal(p.altitudeFt,q.altitudeFt);
    assert.ok(Math.abs(q.y-p.y-800)<1e-6);
    assert.ok(p.altitudeFt<=limits[row.type]);
    const key=row.from.iata+row.to.iata+row.type;
    const ft={CGKSUBA320:35000,SUBCGKA320:34000,HLPBDOAT72:11000,BDOHLPAT72:10000}[key];
    if(ft){seen.add(key);assert.equal(p.altitudeFt,ft);}
  }
  assert.equal(seen.size,4);
});
