import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hunt, extras, cities, resolveLandmarks } from '../src/landmark-list.js';
import { direction, question, shuffled, raised } from '../src/games.js';
import { validProps, shapes, types, limit } from '../src/props.js';
import { siteCatalog } from '../src/models/sites.js';
import { icons } from '../src/models/regional-icons.js';
import { badges, createCollection, levelOf } from '../src/koleksi.js';
import { decodeChallenge, encodeChallenge, seeded } from '../src/challenge.js';
import { venueViews } from '../src/models/venues.js';

const catalog=siteCatalog({stops:{},routes:[]});
const all=resolveLandmarks([...hunt,...extras],catalog,icons,venueViews);

test('every game location still has a model and a camera view',()=>{
  const missing=[...hunt,...extras].filter(([id])=>!all.some(p=>p.id===id)).map(([id])=>id);
  assert.deepEqual(missing,[]);
  assert.equal(new Set(all.map(p=>p.id)).size,all.length);
  assert.equal(new Set(all.map(p=>p.name)).size,all.length);
  for(const p of all){
    assert.ok(cities[p.city],p.id);
    assert.ok(p.view.slice(0,5).every(Number.isFinite),p.id);
    assert.ok(Math.hypot(p.view[0]-p.x,p.view[1]-p.z)<900,p.id+' camera looks elsewhere');
  }
  for(const [id,,name,clue] of hunt)assert.ok(clue.length>12&&!clue.includes(name),id+' gives itself away');
});

test('hunt targets never overlap',()=>{
  const icon=all.slice(0,hunt.length);
  for(const a of icon)for(const b of icon)if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>40,a.id+' '+b.id);
});

test('each question has four options, one answer and no neighbour of it',()=>{
  for(const answer of all){
    const options=question(answer,all);
    assert.equal(new Set(options).size,4);
    assert.ok(options.includes(answer));
    for(const o of options)if(o!==answer)assert.ok(Math.hypot(o.x-answer.x,o.z-answer.z)>1500);
  }
  assert.deepEqual(shuffled([1,2,3]).sort(),[1,2,3]);
});

test('the quiz camera shifts towards the viewer, not to the side',()=>{
  const [x,z,...rest]=raised([0,0,300,90,30,5],.6);
  assert.ok(x>150&&x<260&&Math.abs(z)<1e-9);
  assert.deepEqual(rest,[300,90,30,5]);
});

test('hints name the direction as seen on the map',()=>{
  const o={x:0,z:0};
  assert.equal(direction(o,{x:0,z:-2500}).text,'2,5 km ke arah utara');
  assert.equal(direction(o,{x:600,z:0}).text,'600 m ke arah timur');
  assert.equal(direction(o,{x:-20000,z:20000}).text,'28 km ke arah barat daya');
  assert.equal(direction(o,{x:-900,z:-900}).text,'1,3 km ke arah barat laut');
});

test('damaged saved objects are dropped and the amount is capped',()=>{
  const ok={type:'tree',x:1,y:.1,z:2,turn:0,scale:1};
  assert.deepEqual(validProps(null),[]);
  assert.deepEqual(validProps([ok,null,{...ok,type:'toString'},{...ok,x:'1'},{...ok,scale:500},{...ok,y:-4}]),[ok]);
  assert.equal(validProps([{...ok,type:'sign',text:'a'.repeat(90)}])[0].text.length,24);
  assert.equal(validProps(Array(500).fill(ok)).length,limit);
});

test('placed objects stand on the ground with finite geometry',()=>{
  assert.deepEqual(Object.keys(shapes),Object.keys(types));
  for(const make of Object.values(shapes)){
    const g=make();
    g.computeBoundingBox();
    assert.ok(g.attributes.position.array.every(Number.isFinite));
    assert.equal(g.attributes.color.count,g.attributes.position.count);
    assert.ok(g.boundingBox.min.y>-.1&&g.boundingBox.min.y<.1);
  }
});

test('the page has every element the games use',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of ['gameBar','gameText','gameExtra','gameButtons','gameTitle','gameClose','playTour','tourFrame','playHunt','playQuiz','playBuild'])
    assert.ok(html.includes('id="'+id+'"'),id);
});

test('a landmark joins the collection when the map rests on it',()=>{
  const places=all,news=[],medals=[],saved={value:{},set(v){saved.value=v;}};
  const c=createCollection({places,store:()=>saved,onNew:(p,n,m,level)=>news.push([p.id,n,level]),onBadge:b=>medals.push(b.id)});
  let time=0;
  const rest=(p,more={},s=2)=>{for(let i=0;i<s*2;i++)c.look({x:p.x,z:p.z,height:p.view[2],time:time+=500,...more});};
  const monas=places[0];
  rest(monas,{},9);
  assert.equal(c.total,0,'the first view does not count');
  rest(places[1],{height:9000},4);
  assert.equal(c.total,0,'too far away');
  rest(places[1]);rest(monas,{},.5);
  assert.deepEqual(news.map(r=>r[0]),[places[1].id]);
  for(const id of Object.keys(cities))rest(places.find(p=>p.city===id));
  assert.ok(medals.includes('keliling')&&!medals.includes('malam'));
  for(const p of places)rest(p,{night:true,rain:true},3);
  assert.equal(c.total,places.length);
  assert.deepEqual(new Set(medals),new Set(badges.map(b=>b.id)));
  assert.ok(news.some(r=>r[2]==='Emas'));
  // Every place can be reached with its own camera, also on a phone.
  for(const aspect of [.5,1.7])for(const p of places){
    const v=raised(p.view,aspect),one=createCollection({places:[p],store:()=>({value:{},set(x){this.value=x;}})});
    one.look({x:0,z:0,height:1,time:0});
    for(let i=0;i<4;i++)one.look({x:v[0],z:v[1],height:v[2]*Math.max(1,1.35/aspect),time:i*600,aspect});
    assert.equal(one.total,1,p.id+' '+aspect);
  }
});

test('three levels per city',()=>{
  assert.equal(levelOf(0,9),null);assert.equal(levelOf(2,9),null);
  assert.equal(levelOf(3,9)[0],'Perunggu');assert.equal(levelOf(6,9)[0],'Perak');assert.equal(levelOf(9,9)[0],'Emas');
});

test('a quiz from a link has the same questions and answers',()=>{
  const round=()=>{const roll=seeded(99),q=shuffled(all,roll).slice(0,8);return q.map(p=>[p.id,...question(p,all,roll).map(o=>o.id)]);};
  assert.deepEqual(round(),round());
  assert.deepEqual(decodeChallenge(encodeChallenge({id:'quiz',score:6,seed:99})),{id:'quiz',score:6,seed:99});
});
