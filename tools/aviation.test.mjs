import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { aviationHandler, positions, schedule } from './aviation.mjs';
import { estimates, flightHistory, observation } from './cgk-history.mjs';
import { parked, pose, prepare, simulation, wib } from '../src/airport-traffic.js';
import { airliner, identify, types } from '../src/models/airliners.js';
import { strips } from '../src/cgk-layout.js';
import { airport, flightLabel } from '../src/airport.js';

test('CGK aircraft fit all seven family dimensions and have valid geometry',()=>{
  assert.deepEqual(Object.values(strips).map(s=>s.length),[3600,3660,3000]);
  for(const [type,[length,width]] of Object.entries(types)){
    const model=airliner(type,'GA');
    const size=new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    assert(Math.abs(length-size.z)<1 && Math.abs(width-size.x)<1,type);
    const g=model.children[0].geometry;
    for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite));
    g.dispose();
    assert.equal(identify({model:type,number:'GIA710'}).type,type);
  }
});

test('all three arrival and departure paths stay continuous through minute and day changes',()=>{
  const phases=new Set(),strips=new Set(),day=86400000;
  let prev=new Map();
  for(let min=-6;min<6;min++){
    const base=(min+1440)%1440*60000;
    const rows=simulation(base);
    for(let sec=0;sec<60;sec++){
      const current=new Map();
      for(const row of rows){
        const p=pose(row,(base+sec*1000)%day);
        if(!p)continue;
        phases.add(p.phase);
        strips.add(row.strip);
        const point=new THREE.Vector3(p.x,p.y,p.z);
        assert(Number.isFinite(p.yaw)&&p.y>=1.5&&p.speed<=320);
        if(prev.has(row.id))assert(point.distanceTo(prev.get(row.id))<87,row.id);
        for(const other of current.values())assert(point.distanceTo(other)>65,'aircraft separation');
        current.set(row.id,point);
      }
      prev=current;
    }
  }
  assert.equal(strips.size,3);
  for(const name of ['Parkir','Mendarat','Antre landasan','Lepas landas','Pushback','Mengudara','Pendekatan'])
    assert(phases.has(name),name);
});

const movement={scheduledTime:{utc:'2026-12-18 17:01'},revisedTime:{utc:'2026-12-18T17:05Z'},terminal:'3',gate:'A6'};
const sample={number:'GA 101',departure:{airport:{iata:'DPS'}},arrival:movement,airline:{iata:'GA'},aircraft:{model:'Airbus A330'}};
const board={arrivals:[sample,sample,{...sample,number:'GA 999',status:'Canceled'}],
  departures:[{number:'ID 345',movement:{...movement,airport:{iata:'SUB'}}}]};

test('AeroDataBox arrival, departure, codeshare duplicate, cancellation and revised WIB times',()=>{
  const rows=prepare(schedule(board));
  assert.equal(rows.length,3);
  assert.equal(rows[0].other,'SUB');
  assert.equal(rows[1].other,'DPS');
  assert.equal(rows[1].gate,'A6');
  assert.equal(wib(rows[1].time),'00:05');
  assert.equal(wib(rows[1].scheduled),'00:01');
  assert.equal(pose(rows[2],rows[2].time),undefined);
  assert.equal(prepare([rows[1]],rows)[0].stand,rows[1].stand);
});

test('ADS-B tracking filters stale or malformed positions, converts units and expires',()=>{
  const now=Date.now();
  const a={hex:'a100',flight:'GIA77 ',t:'B738',lat:-6.126,lon:106.656,track:90,gs:100,alt_baro:1000,seen_pos:1};
  const data={now,ac:[a,{...a,seen_pos:100},{...a,lat:null}]};
  const [row,...other]=positions(data,now);
  assert.equal(other.length,0);
  assert.throws(()=>positions(data,now+70000));
  assert.equal(identify(row).code,'GA');
  assert.equal(identify(row).type,'B737');
  assert(Math.abs(pose(row,now).speed-185.2)<.01);
  assert(pose(row,now+5000).x>pose(row,now).x);
  assert.equal(pose(row,now+46000),undefined);
});

test('server coalesces concurrent requests and keeps credentials out of JSON',async()=>{
  let calls=0;
  const handler=aviationHandler('local-test',async(url,options)=>{
    calls++;
    assert.equal(options.headers['X-Api-Key'],'local-test');
    assert.match(url,/airports\/iata\/CGK/);
    return {ok:true,json:async()=>board};
  });
  const sink={writeHead(status){return {end:text=>({status,text})}}};
  const results=await Promise.all([handler('schedule',sink),handler('schedule',sink)]);
  assert.equal(calls,1);
  assert(results.every(r=>r.status===200&&!r.text.includes('local-test')));
});

const approach={number:'BTK6267',model:'A320',lat:-6.096714,lon:106.758696,
  track:248,knots:137,alt:1800,rate:-640,at:Date.parse('2026-12-19T04:18Z')};
const climb={...approach,number:'CTV422',lat:-6.170792,lon:106.573109,knots:230,alt:2550,rate:2784};

test('CGK estimates accept low aligned arrivals and departures and reject overflights',()=>{
  const a=observation(approach),b=observation(climb);
  assert(a.arrival&&a.time>approach.at);
  assert(!b.arrival&&b.time<climb.at);
  for(const data of [{alt:10000},{alt:'ground'},{track:160},{lat:-6.01},{rate:1600},{knots:0},{number:'PK-ABC'}])
    assert.equal(observation({...approach,...data}),undefined);
  const rows=prepare(estimates([a,b],approach.at));
  assert.deepEqual(rows.map(row=>pose(row,approach.at).phase),['Mengudara','Pendekatan']);
  for(const row of rows)assert(Math.abs(pose(row,row.runwayTime).y-1.55)<1e-5);
});

test('history uses separate days, wraps midnight WIB, prefers current observation and expires',()=>{
  const now=Date.parse('2026-12-19T17:00Z'),day=86400000;
  const event={number:'BTK6267',arrival:true,time:now-day-2*60000};
  const past=[event,{...event,time:now-2*day+4*60000}];
  assert.equal(estimates([event,event],now).length,0);
  assert.equal(estimates([event,{...past[1],arrival:false}],now).length,0);
  const [row]=estimates(past,now);
  assert.equal(row.days,2);
  assert.equal(wib(row.time),'00:01');
  assert.equal(row.observed,false);
  assert.equal(estimates([...past,{...event,time:now}],now)[0].time,now);
  assert.equal(estimates(past,now+14*day).length,0);
  const history=flightHistory();
  history.record([approach,approach],approach.at);
  history.record([{...approach,at:approach.at+20000}],approach.at+20000);
  assert.equal(history.board(approach.at+day).rows.length,0);
});

test('keyless board shares radar cache with Live and uses history during outages',async()=>{
  let calls=0;
  const handler=aviationHandler('',async(url,{headers})=>{
    calls++;
    assert.match(url,/api\.adsb\.lol/);
    assert.equal(headers['X-Api-Key'],undefined);
    return {ok:true,json:async()=>({now:Date.now(),ac:[{...approach,hex:'abc123',flight:approach.number,
      seen_pos:1,alt_baro:approach.alt,gs:approach.knots,baro_rate:approach.rate}]})};
  });
  const sink={writeHead(status){assert.equal(status,200);return {end:JSON.parse}}};
  const [board,live]=await Promise.all([handler('schedule',sink),handler('live',sink)]);
  assert.equal(calls,1);
  assert.equal(board.source,'estimate');
  assert.equal(board.rows[0].observed,true);
  assert.equal(board.rows[0].lat,undefined);
  assert.equal(live.rows[0].lat,approach.lat);
  const history=flightHistory();
  for(const days of [2,1])history.record([{...approach,at:Date.now()-days*86400000}],Date.now());
  const offline=aviationHandler('',async()=>{throw Error('offline');},history);
  const result=await offline('schedule',sink);
  assert(result.offline);
  assert.equal(result.rows[0].days,2);
  assert.equal(result.rows[0].observed,false);
});

test('flight board follows aircraft, labels estimates, handles empty feeds and clears the scene',async()=>{
  class Element {
    dataset={}; children=[]; hidden=true;
    setAttribute(){}
    querySelector(){return null;}insertAdjacentHTML(){}
    append(...nodes){this.children.push(...nodes);}
    replaceChildren(...nodes){this.children=nodes;}
    get childElementCount(){return this.children.length;}
  }
  const controls=new Map();
  const get=id=>{
    if(!controls.has(id))controls.set(id,new Element());
    return controls.get(id);
  };
  const originalFetch=globalThis.fetch;
  globalThis.document={getElementById:get,createElement:()=>new Element()};
  try{
    const world=new THREE.Group();
    let follow;
    const state={clock:'play'},scheduleButton=new Element();
    scheduleButton.dataset.feed='schedule';
    get('cgkModes').append(scheduleButton);
    const markers=[];
    const app=airport(world,{addEventListener(){}},state,fn=>{follow=fn;},markers);
    app.show();
    app.update({x:-20000,z:-6200},461,Date.now());
    assert(world.children.length>parked().length);
    assert.equal(markers.length,world.children.length);
    const parkedLabel=markers.find(m=>m.id.startsWith('cgk:park'));
    assert.match(parkedLabel.time,/Gate/);
    assert.equal(parkedLabel.pose.phase,'Parkir');
    parkedLabel.follow();
    assert.equal(follow().x,parkedLabel.pose.x);
    get('cgkToggle').onclick();
    app.show();
    get('cgkList').children[0].onclick();
    assert.equal(get('cgkFollow').hidden,false);
    get('cgkFollow').onclick();
    assert(follow().isVector3);
    get('cgkToggle').onclick();
    assert.equal(follow,null);
    state.clock='live';
    const center={x:-20000,z:-6200},now=Date.now();
    let response={source:'estimate',updated:now,rows:[],persistent:true};
    globalThis.fetch=async()=>({ok:true,json:async()=>response});
    scheduleButton.onclick();
    app.show();
    app.update(center,461,now);
    await new Promise(resolve=>setImmediate(resolve));
    app.update(center,461,now+50);
    assert.match(get('cgkNote').textContent,/simulasi WIB/);
    assert(world.children.length>parked().length);
    response={...response,updated:now+16000,rows:estimates([observation({...approach,at:now})],now)};
    app.update(center,461,now+16000);
    await new Promise(resolve=>setImmediate(resolve));
    app.update(center,461,now+16100);
    assert.match(get('cgkNote').textContent,/Perkiraan/);
    get('cgkList').children[0].onclick();
    assert.match(get('cgkName').textContent,/BTK6267/);
    assert.doesNotMatch(get('cgkName').textContent,/undefined/);
    assert.match(get('cgkInfo').textContent,/posisi ADS-B/);
    app.update({x:0,z:0},461,Date.now());
    assert.equal(world.children.length,0);
  }finally{delete globalThis.document;globalThis.fetch=originalFetch;}
});

test('CGK labels distinguish arrival, departure and unscheduled aircraft',()=>{
  const row={number:'GA 123',code:'GA',model:'B737',other:'Bali',time:90*60000};
  assert.equal(flightLabel(row,true).summary,'CGK → Bali');
  assert.equal(flightLabel({...row,arrival:true},true).summary,'Bali → CGK');
  assert.equal(flightLabel(row,true).time,'01:30');
  assert.equal(flightLabel(row,false).time,'08:30');
  const live=flightLabel({number:'GIA123',lat:-6});
  assert.equal(live.summary,'Garuda Indonesia');
  assert.equal(live.time,'');
});
