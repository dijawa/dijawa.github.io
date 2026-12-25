import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { peaks, registered } from '../src/landmark-list.js';
import regional from '../src/models/wilayah.json' with {type:'json'};
import { sourceName, voiceFor } from '../src/cerita.js';
import { landmarkAt } from '../src/interact.js';
import { pause, themeOf, themes } from '../src/tema.js';
import { timeline } from '../src/tour-path.js';
import { translate } from '../src/locales/english.js';

const at=new URL('../src/cerita/',import.meta.url);
const cities=readdirSync(at).map(f=>f.replace('.json',''));
const stories=Object.fromEntries(cities.map(c=>[c,JSON.parse(readFileSync(new URL(c+'.json',at)))]));
const places=[...registered().map(([id,city,name])=>({id,city,name})),...peaks];
const words=t=>t.trim().split(/\s+/).length;
// What is wrong with a story. Nothing, when it may be shown.
function faults(row){
  const out=[];
  if(!row?.sumber?.length)out.push('tanpa sumber');
  else if(!row.sumber.every(u=>/^https?:\/\/[^/\s]+\/\S+$/.test(u)))out.push('sumber bukan tautan');
  const n=words(row?.id??'');
  if(n<40||n>80)out.push(n+' kata');
  const e=words(row?.en??'');
  if(e<20||e>80)out.push(e+' kata Inggris');
  return out;
}

test('a story without a source, or one that is too long or too short, is refused',()=>{
  const id=Array(50).fill('kata').join(' '),en=Array(30).fill('word').join(' '),sumber=['https://id.wikipedia.org/wiki/Monas'];
  assert.deepEqual(faults({id,en,sumber}),[]);
  for(const bad of [{id,en},{id,en,sumber:[]},{id,en,sumber:['buku lama']},{id:id+' '+id,en,sumber},{id:'Pendek.',en,sumber}])
    assert.equal(faults(bad).length,1);
});

test('every story has a source and a length that fits the card',()=>{
  for(const [city,rows] of Object.entries(stories))for(const [id,row] of Object.entries(rows))
    assert.deepEqual(faults(row),[],city+'/'+id);
});

test('every landmark of a region and every icon of Jakarta has a story in its own file',()=>{
  const own=new Set(regional.flatMap(r=>r.landmarks.map(l=>l.id)));
  const missing=places.filter(p=>p.city!=='gunung'&&(own.has(p.id)||p.city==='jakarta')&&!stories[p.city]?.[p.id]).map(p=>p.id);
  assert.deepEqual(missing,[]);
  const known=new Set(places.map(p=>p.city+'/'+p.id));
  for(const [city,rows] of Object.entries(stories))for(const id of Object.keys(rows))assert.ok(known.has(city+'/'+id),city+'/'+id);
});

test('six tours have six to twelve different stops, each with a story',()=>{
  const all=new Map(places.map(p=>[p.id,p]));
  assert.equal(themes.length,6);
  for(const {id,name,note,stops} of themes){
    assert.match('#tur='+id,/^#tur=[a-z-]{2,20}$/);
    assert.ok(stops.length>=6&&stops.length<=12&&new Set(stops).size===stops.length,id);
    for(const stop of stops){
      assert.ok(all.has(stop),stop);
      assert.ok(stories[all.get(stop).city][stop],stop);
    }
    for(const text of [name,note])assert.notEqual(translate(text,true),text,text);
  }
  assert.equal(themeOf('tidak-ada'),undefined);
});

test('a themed tour rests long enough to read and can move on early',()=>{
  const stops=[0,3000,9000].map(x=>({name:'a',x,y:0,z:0,height:400,bearing:0,elevation:40}));
  const line=timeline(stops,1,false,pause);
  assert.ok(line.at(pause-.1).rest&&line.at(pause-.1).index===0);
  assert.ok(!line.at(line.leave[0]+.05).rest);
  assert.equal(line.leave.length,3);
  assert.equal(line.leave[2],line.seconds);
});

test('the card finds its place by name or by the outline, and not a namesake far away',()=>{
  const box=(x,z,r)=>[x-r,z-r,x+r,z-r,x+r,z+r,x-r,z+r];
  const list=[{id:'a',name:'Masjid Agung',x:0,z:0},{id:'b',name:'Masjid Agung',x:90000,z:0},{id:'c',name:'Gedung Sate',x:500,z:0}];
  const tap=(name,x,z=0,r=30)=>landmarkAt(list,{name,x,z,span:r*2,ring:box(x,z,r)})?.id;
  assert.equal(tap('Masjid Agung · Demak',90020),'b');
  assert.equal(tap('Gedung perkantoran',505),'c');
  assert.equal(tap('Gedung perkantoran',800),undefined);
  assert.equal(tap('Masjid Agung',40000),undefined);
});

test('reading aloud needs a voice of the language on the device',()=>{
  const v=(lang,localService)=>({lang,localService});
  assert.equal(voiceFor([v('en-US',true),v('ms-MY',true)],'id'),null);
  assert.equal(voiceFor([v('id-ID',false),v('id_ID',true)],'id').lang,'id_ID');
  assert.equal(voiceFor([v('in_ID',true)],'id').lang,'in_ID');
  assert.equal(sourceName('https://id.wikipedia.org/wiki/Monas'),'Wikipedia');
  assert.equal(sourceName('https://www.example.go.id/a'),'example.go.id');
});

test('the stories stay out of the first download',()=>{
  const shell=['app.js','index.html'].map(f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')).join('');
  for(const row of [stories.jakarta.monas,stories.gunung['gunung-merapi']])assert.ok(!shell.includes(row.id.slice(0,40)));
});
