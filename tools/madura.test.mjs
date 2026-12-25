import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { mapOf,regions } from '../src/regions.js';
import { crossing,rows } from '../src/models/wilayah/madura.js';
import { roadCells } from '../src/traffic.js';
import { junctionCurve,sampleLane } from '../src/traffic-routes.js';
import { connect } from '../src/road-graph.js';
import { arrive,position } from '../src/driving.js';
import { baliAt, baliPose, crossing as strait, ferryAt, interval, latest, sailings, vesselPose } from '../src/feri.js';

function read(path){
  const raw=gunzipSync(readFileSync(new URL('../'+path+'.bin.gz',import.meta.url)));
  return JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
}
const region=regions.find(r=>r.id==='madura'),index=read('data/metro-madura');

test('Jokotole follows the WIB clock, alternates berths and stays in Kamal overnight',()=>{
  assert.equal(sailings.length,14);
  for(const minute of [0,359,1170,1439]){
    const state=ferryAt(minute);
    assert.equal(state.run,null);
    assert.equal(state.next.depart,360);
    assert.equal(state.progress,0);
  }
  for(const [i,r] of sailings.entries()){
    assert.equal(r.depart,360+i*60);
    assert.equal(r.from,i%2?'Ujung':'Kamal');
    assert.equal(ferryAt(r.depart).progress,i%2);
    assert.equal(ferryAt(r.depart+15).progress,.5);
    assert.equal(ferryAt(r.arrive-.01).run,r);
    assert.equal(ferryAt(r.arrive).run,null);
    assert.equal(ferryAt(r.arrive).progress,1-i%2);
    assert.equal(ferryAt(r.arrive).next.from,r.to);
    for(let j=1;j<30;j++){
      const delta=ferryAt(r.depart+j).progress-ferryAt(r.depart+j-1).progress;
      assert.ok(i%2?delta<0:delta>0);
    }
  }
  const start=vesselPose(0).p,end=vesselPose(1).p;
  assert.deepEqual(start.toArray(),[651485,-5,109931]);
  assert.ok(Math.abs(end.x-652966)<.01&&Math.abs(end.z-112445)<.01&&Math.abs(end.y-.6)<.01);
  let prev=start;
  for(let second=1;second<=1800;second++){
    const a=ferryAt(360+second/60),b=ferryAt(450-second/60);
    assert.ok(Math.abs(a.progress-b.progress)<1e-9);
    const {p,yaw}=vesselPose(a.progress);
    assert.ok(Number.isFinite(yaw)&&p.distanceTo(prev)<3);
    prev=p;
  }
});
function landAt(x,n){
  return index.land.findIndex(r=>{
    let inside=false;
    for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
      if((r[i+1]>n)!==(r[j+1]>n)&&x<r[i]+(n-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1]))inside=!inside;
    return inside;
  });
}

test('Madura has five separate nearby islands, filled villages and no railway',()=>{
  assert.equal(index.land.length,6);
  const islands=new Set();
  for(const [name,lon,lat] of Object.values(region.places)){
    const [x,n]=ll(lon,lat),part=landAt(x,n);
    assert.ok(part>=0,name);
    islands.add(part);
    assert.equal(mapOf(x,-n,2100),'madura',name);
  }
  assert.equal(islands.size,6);
  for(const xy of [[114.32,-7.12],[114.58,-7.14],[115.35,-6.94],[114.43,-5.58]])
    assert.equal(landAt(...ll(...xy)),-1);
  const counts=new Array(6).fill(0);
  let rural=0;
  for(const tile of index.tiles){
    const {x,y,roads,count}=read('assets/metro-madura/metro-'+tile.id);
    assert.ok(roads.every(([cls])=>cls!==7),tile.id);
    const part=landAt(x,y);
    if(part>=0)counts[part]+=count;
    if(x>675000&&x<696000&&y>-104000&&y< -92000)rural+=count;
  }
  assert.ok(counts.every(n=>n>500),counts.join());
  assert.ok(rural>20000);
  assert.equal(rows.length,11);
});

// Derive the shore lanes from the published tiles, so changed rounding,
// direction or a second elevated ramp at either end breaks the test.
function approaches(area,key){
  const id=area+key;
  const tile=read('assets/metro-'+area+'/metro-'+id);
  const entry=read('data/metro-'+area).tiles.find(t=>t.id===id);
  return tile.roads.flatMap(([cls,pts],i)=>(cls===1||cls===3)&&!entry.grades?.[i]?
    [{cls,pts,flow:entry.flow?.[i]}]:[]);
}
function paths(roads,rise){
  const cells=roadCells(roads,[],rise);
  if(rise)assert.ok(cells.every(c=>!c.scaled));
  return [...new Set(cells.flatMap(c=>c.rows.map(r=>r.path)))];
}

test('cars and motorcycles cross Suramadu in both directions without a step at either end',()=>{
  const bridge=paths(crossing.roads,crossing.rise);
  const shore=[...paths(approaches('surabaya','13324-8520')),...paths(approaches('madura','13324-8518'))];
  connect([...bridge,...shore]);
  assert.equal(bridge.length,6);
  assert.equal(bridge.filter(p=>p.moto).length,2);
  for(const lane of bridge){
    assert.ok(lane.d.at(-1)>5400&&lane.d.at(-1)<5500);
    assert.equal(lane.heights[0],0);
    assert.equal(lane.heights.at(-1),0);
    assert.equal(Math.max(...lane.heights),37);
    for(let i=1;i<lane.d.length;i++){
      const len=lane.d[i]-lane.d[i-1];
      assert.ok(len>0&&len<82);
      assert.ok(Math.abs(lane.heights[i]-lane.heights[i-1])<len*.04);
    }
    const from=shore.find(p=>p.lane===lane.lane&&p.exits?.some(e=>e.path===lane));
    const to=lane.exits?.find(e=>e.path.lane===lane.lane)?.path;
    assert.ok(from&&shore.includes(to));
    const car={owner:from,dir:1,s:0,mileage:0,shift:0,nextShift:0};
    for(const [p,q] of [[from,lane],[lane,to]]){
      const end=p.d.at(-1)-.00001;
      const exit=p.exits.find(e=>e.path===q);
      car.exit={...exit,curve:junctionCurve(p,exit)};
      const a=sampleLane(p,end,{});
      position(car,p,end,a);
      arrive(car,p,end);
      assert.equal(car.owner,q);
      const b=sampleLane(q,car.s,{});
      position(car,q,car.s,b);
      assert.ok(Math.hypot(a.x-b.x,a.n-b.n)<.001);
    }
  }
});

test('four ships cross the Bali Strait day and night without meeting on one course',()=>{
  const coast=read('data/metro-ujungtimur').land;
  const ashore=(x,n)=>coast.some(r=>{
    let odd=false;
    for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
      if((r[i+1]>n)!==(r[j+1]>n)&&x<r[i]+(n-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1]))odd=!odd;
    return odd;
  });
  for(let t=0;t<1440;t+=interval){
    const run=baliAt(t+.01,latest(t));
    assert.ok(run.moving&&run.from==='Ketapang'&&Math.abs(run.depart-t)<1e-9&&Math.abs(run.arrive-t-strait)<1e-9);
  }
  let before;
  // The pattern repeats after two hours, also across midnight.
  for(let t=1380;t<=1500;t+=.25){
    const fleet=[0,1,2,3].map(i=>baliAt(t%1440,i)),at=fleet.map(run=>baliPose(run).p);
    assert.ok(fleet.filter(r=>!r.moving&&r.to==='Ketapang').length<=1);
    at.forEach((p,i)=>{
      assert.equal(p.y,-5);
      assert.ok(!ashore(p.x,-p.z));
      for(let j=0;j<i;j++)assert.ok(p.distanceTo(at[j])>60,`${t} ${i} ${j}`);
      if(before)assert.ok(p.distanceTo(before[i])<40);
    });
    before=at;
  }
});
