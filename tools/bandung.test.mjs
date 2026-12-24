import test from 'node:test';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { hillHeight, volcanoHeight, volcano } from '../src/hills.js';
import { buildTrains } from '../src/models/trains.js';
import { clockText } from '../src/timetable.js';
import { elevation, prepareNetwork, samplePath } from '../src/transit.js';
import { footprints } from '../src/models/district-plans.js';
import { rows, stationSites } from '../src/models/wilayah/bandung.js';

const load=path=>{
  const buf=gunzipSync(readFileSync(new URL('../'+path,import.meta.url)));
  // The map index starts with the length of its JSON, the timetable is plain JSON.
  return JSON.parse(buf[0]===123?buf:buf.toString('utf8',4,4+buf.readUInt32LE(0)));
};
const network=prepareNetwork(load('data/transit.bin.gz')),index=load('data/metro.bin.gz');
const whoosh=network.routes.find(r=>r.mode==='whoosh');

test('Whoosh runs from Halim to Tegalluar and back all day',()=>{
  const [path]=whoosh.paths;
  assert.ok(path.length>135000&&path.length<145000);
  assert.deepEqual(path.calls.map(c=>c[0]),['halim','karawang','padalarang','tegalluar'].map(n=>'whoosh:'+n));
  const pairs=whoosh.runs.map(r=>r.calls[0].name+' '+r.calls.at(-1).name);
  assert.equal(pairs.filter(n=>n.startsWith('Halim')).length,31);
  assert.equal(pairs.filter(n=>n.endsWith('Halim')).length,31);
  assert.equal(whoosh.runs.length,62);
  // Between half an hour and an hour from end to end, below 350 km/h on average.
  for(const run of whoosh.runs){
    const time=run.calls.at(-1).arrive-run.calls[0].depart;
    assert.ok(time>1800&&time<3600,run.id+' '+time);
  }
});

test('the line stays above ground after the tunnel at Halim and passes under every hill',()=>{
  const point={},path=whoosh.paths[0];
  let over=0;
  for(let s=0;s<path.length;s+=50){
    samplePath(path,s,point);
    const y=elevation(whoosh,point.x,point.n);
    assert.ok(Number.isFinite(y));
    if(point.x>11000)assert.ok(y>8,String(point.x));
    for(const [half,height,line] of index.hills){
      const near=line.some((x,i)=>i%2===0&&Math.hypot(x-point.x,line[i+1]-point.n)<half);
      if(near&&height>40){over++;break;}
    }
  }
  assert.ok(over>200);
  assert.equal(index.hills.length,12);
});

test('hills meet the ground at their edges',()=>{
  assert.equal(hillHeight(900,100,0,0,0,0),0);
  assert.equal(hillHeight(900,100,450,1,0,0),0);
  assert.ok(hillHeight(900,100,450,0,70000,-70000)>40);
  assert.equal(volcanoHeight(volcano.x+volcano.a,volcano.n),0);
  let top=0;
  for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
    const h=volcanoHeight(volcano.x+i*volcano.a/20,volcano.n+j*volcano.b/20);
    assert.ok(Number.isFinite(h)&&h>=0,`${i} ${j} ${h}`);top=Math.max(top,h);
  }
  assert.ok(top>400);
});

test('each Whoosh station and landmark stands on the map',()=>{
  for(const [stop,id] of Object.entries(stationSites)){
    const [x,z]=footprints[rows.find(r=>r.id===id).plan||id],s=network.stops[stop];
    assert.ok(Math.hypot(s.x-x,s.n+z)<120,stop);
  }
  for(const {id,plan} of rows){
    const [x,z]=footprints[plan||id];
    assert.ok(index.tiles.some(({bounds:[w,s,e,n]})=>x>w&&x<e&&-z>s&&-z<n),id);
  }
});

test('the cars of the red train are complete and the cab has a nose',()=>{
  const {G,CAR_DIMS}=buildTrains();
  for(const name of ['hsrHead','hsrMid','hsrMidP','hsrTail']){
    const at=G[name].attributes.position.array;
    assert.ok(at.length>300&&at.every(Number.isFinite),name);
  }
  assert.ok(CAR_DIMS.hsrCab.front>CAR_DIMS.hsrMid.front);
});

test('the local train of Bandung follows the working timetable to Cicalengka',()=>{
  const route=network.routes.find(r=>r.id==='kai:bandung');
  assert.equal(route.runs.length,38);
  assert.equal(route.paths[0].calls.length,22);
  const run=route.runs.find(r=>r.id==='405'),bandung=run.calls.find(c=>c.name==='Bandung');
  assert.equal(run.from,'Cicalengka');assert.equal(run.to,'Padalarang');
  assert.equal(clockText(run.start),'04:35');assert.equal(clockText(bandung.depart),'05:42');
  const late=route.runs.find(r=>r.id==='403');
  assert.equal(late.to,'Purwakarta');
  assert.equal(late.end,86400+14*60);
  assert.ok(!late.calls.some(c=>c.name==='Gadobangkong'));
  assert.equal(clockText(run.calls.find(c=>c.name==='Haurpugur').depart),'04:41');
  assert.ok(route.runs.every(r=>r.calls.every((c,i,a)=>c.depart>=c.arrive&&(!i||c.arrive>a[i-1].depart&&Math.abs(c.at-a[i-1].at)/(c.arrive-a[i-1].depart)<34))));
});
