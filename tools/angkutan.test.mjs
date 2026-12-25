import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { prepareNetwork, addRoutes, elevation, samplePath } from '../src/transit.js';
import { services } from '../src/models/angkutan/index.js';
import { airports, movements, aircraftPose, regionalLabel, spanOf, board } from '../src/models/angkutan/bandara.js';
import { buildNetwork, pick, exits } from '../src/arcade/rute.js';
import { seeded } from '../src/challenge.js';

const data=prepareNetwork(JSON.parse(gunzipSync(readFileSync(new URL('../data/transit.bin.gz',import.meta.url)))));
const extra=services();
addRoutes(data,extra);
const buses=extra.routes.filter(r=>r.mode==='bus');

test('each city bus follows an OSM path with ordered calls and simulated departures',()=>{
  assert.equal(buses.length,18);
  let bridges=0;
  for(const r of buses){
    assert.match(r.source,/Perkiraan/);
    for(const [i,p] of r.paths.entries()){
      assert.ok(p.osm&&p.calls.length>=2);
      const runs=r.runs.filter(run=>run.direction===i);
      assert.equal(runs.length,61);
      assert.equal(runs[1].start-runs[0].start,900);
      let at=-1;
      for(const [id,d] of p.calls){
        assert.ok(d>at&&d<=p.length+.1);
        assert.ok(data.stops[id].routes.includes(r));
        at=d;
      }
      for(const [a,b] of p.spans){
        const pos=samplePath(p,(a+b)/2,{},true);
        assert.ok(elevation(r,pos.x,pos.n)>4,r.name);
        bridges++;
      }
    }
  }
  assert.ok(bridges>0);
});

test('five city networks offer playable questions in the mapped direction',()=>{
  for(const city of ['Surabaya','Semarang','Solo','Yogyakarta','Bandung']){
    const {stations}=buildNetwork(data,city),dice=seeded(42);
    for(let i=0;i<5;i++){
      const task=pick(stations,2,dice)??pick(stations,1,dice);
      assert.ok(task,city);
      for(const {line,from,to} of task.best.legs){
        assert.ok(line.path.indexOf(from)<line.path.indexOf(to),city);
        assert.ok(exits(line,from,task.to).some(e=>e.s===to),city);
      }
    }
  }
});

test('additional trains share mainline tracks and have valid stop times',()=>{
  const count=id=>data.routes.find(r=>r.id==='kai:'+id).runs.length;
  assert.deepEqual(['indro','babat','blorasura','barang'].map(count),[8,4,4,12]);
  for(const r of extra.routes.filter(r=>r.mode==='kai'))for(const run of r.runs){
    assert.ok(run.end>run.start);
    for(const c of run.calls)assert.ok(c.at>=0&&c.at<run.path.length+1,r.name);
  }
});

test('each simulated flight lands, parks, takes off and leaves the scene',()=>{
  assert.equal(airports.length,6);
  for(const field of airports){
    const rows=movements(field);
    assert.equal(board(field).length,rows.length*2);
    for(const row of rows){
      const [start,end]=spanOf(row),at=t=>aircraftPose(row,t,()=>0);
      const inbound=regionalLabel(row,at(row.land),false);
      const outbound=regionalLabel(row,at(row.leave),true);
      assert.equal(inbound.id,outbound.id);
      assert.ok(inbound.summary.startsWith(row.other+' → '));
      assert.ok(outbound.summary.endsWith(' → '+row.other));
      assert.notEqual(inbound.time,outbound.time);
      assert.equal(at(start-1),null);
      assert.ok(at(row.land-1).height>0);
      assert.equal(at(row.leave-1).phase,'Parkir');
      assert.ok(at(end-1).height>0);
      assert.equal(at(end+1),null);
      for(let t=start+.01;t<end;t+=.5){
        const p=at(t);
        assert.ok(Number.isFinite(p.x+p.z+p.y+p.pitch+p.yaw),row.key);
      }
    }
  }
});
