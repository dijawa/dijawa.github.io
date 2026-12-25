import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { restoreGrades } from '../src/metro.js';
import { along, at } from '../src/arcade/roads.js';
import { wrap } from '../src/arcade/drive.js';
import { leftLane } from '../src/arcade/stage.js';
import { bestTrip, createMudik, homes, leaves, legScore, loadPieces, planScore, rests, tanks, trip } from '../src/arcade/mudik.js';
import { decodeChallenge, encodeChallenge } from '../src/challenge.js';

const root=new URL('../',import.meta.url),raw=file=>gunzipSync(readFileSync(new URL(file,root)));
const meta=file=>{const b=raw(file);return JSON.parse(b.toString('utf8',4,4+b.readUInt32LE()));};
const first=meta('data/metro.bin.gz').tiles,grades=restoreGrades(JSON.parse(raw('data/grades.bin.gz'))),flow=JSON.parse(raw('data/traffic.bin.gz'));
for(const tile of first){tile.grades=grades[tile.id];tile.flow=flow[tile.id];}
// The browser would ask the server for these files.
globalThis.fetch=async url=>new Response(readFileSync(new URL(String(url).replace(/^.*?((?:data|assets)\/)/,'$1').replace(/\?.*/,''),root)));

test('a good plan arrives sooner and rested, a bad one costs points',()=>{
  for(const [id,home] of Object.entries(homes)){
    const best=bestTrip(home),all=[];
    assert.ok(Number.isFinite(best),id);
    for(const l of Object.values(leaves))for(const t of Object.values(tanks))for(const r of Object.values(rests)){
      const run=trip(home,l,t,r);
      assert.equal(run.legs.length,4,id);
      assert.ok(run.legs.every((leg,i)=>!i||leg.clock>run.legs[i-1].clock),id);
      assert.ok(run.hours>1&&run.hours<24,id+' '+run.hours);
      all.push(planScore(run,best));
    }
    assert.equal(Math.max(...all),400,id);
    assert.ok(Math.min(...all)<300,id);
  }
  const far=homes.surabaya,none=trip(far,leaves.pagi,tanks.separuh,rests.tanpa);
  assert.ok(none.empty>0&&none.tired>1);
  assert.equal(trip(far,leaves.pagi,tanks.penuh,rests.sering).empty,0);
  assert.equal(legScore(20,30,0),200);
  assert.equal(legScore(60,30,9),0);
});

test('every town can be reached over three toll roads and its own streets',async()=>{
  const view={eye:new THREE.Vector3(),forward:new THREE.Vector3()};
  const pieces=Object.fromEntries(await Promise.all(Object.entries(homes).map(async([id,home])=>[id,await loadPieces(home,()=>first)])));
  for(const id of Object.keys(homes)){
    let shown,done,undone=0;
    const said=[],quiet=()=>{},traffic={touching:()=>null};
    const stage={time:0,signs:{target:quiet,path:quiet},hud:{goal:quiet,meter:quiet,stats:quiet,speed:quiet,say:t=>said.push(t),dark:t=>said.push(t)},show(g){shown=g;}};
    const game=createMudik({stage,traffic,sound:quiet,aspect:()=>1,tiles:()=>first,conditions:()=>()=>undone++,load:async()=>pieces[id]});
    game.adopt(id+'-2-0-1');
    assert.equal(game.option(),id+'-2-0-1');
    assert.equal(game.play(quiet),false);
    await game.prepare().done;
    assert.equal(game.prepare(),null);
    assert.equal(game.play(result=>{done=result;}),true);
    let old=null,time=0;
    for(;time<420&&!done;time+=1/30){
      const m=shown.map(),{s}=along(m.line,m.x,m.n),q=at(m.line,s+14),t=Math.atan2(q.dn,q.dx);
      const row=pieces[id].find(p=>p.to.x===m.dots[0].x&&p.to.n===m.dots[0].n),road=row.graph.nearest(q.x,q.n,40),lane=road?leftLane(road.s):0;
      const e=wrap(Math.atan2(q.n+Math.cos(t)*lane-m.n,q.x-Math.sin(t)*lane-m.x)-m.heading);
      const speed=old?Math.hypot(m.x-old.x,m.n-old.n)*30:0;
      old=m;
      const slow=row.town&&Math.abs(e)>.35&&speed>5;
      if(shown.step(1/30,{steer:Math.max(-1,Math.min(1,-e*2.4)),gas:!slow,brake:slow},view)===false)shown.end();
      assert.ok([...view.eye.toArray(),...view.forward.toArray()].every(Number.isFinite),id);
    }
    assert.ok(done,id+' never arrived: '+said.slice(-3).join(' / '));
    assert.ok(done.score>1000,id+' '+done.score+' '+JSON.stringify(done.rows));
    assert.equal(done.rows.length,7);
    assert.match(done.lines[0],/^Sampai di /);
    assert.equal(undone,4);
    assert.ok(time<270,id+' '+time);
  }
});

test('a link brings the whole plan along, and nothing else',()=>{
  const game=createMudik({stage:{},traffic:{},tiles:()=>[]});
  for(const text of ['malang-3-1-2','bandung-0-0-0']){
    game.adopt(text);
    const link={id:'mudik',score:1040,option:game.option(),seed:9};
    assert.equal(link.option,text);
    assert.deepEqual(decodeChallenge(encodeChallenge(link)),link);
  }
  for(const text of ['malang-9-1-2','atlantis-0-0-0','constructor-0-0-0','semarang'])game.adopt(text);
  assert.equal(game.option(),'bandung-0-0-0');
  assert.equal(game.places.length,3);
});
