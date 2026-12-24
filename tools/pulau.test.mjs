// Karimunjawa, Bawean, Masalembu and the islands east of Madura.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { mapOf, mountains, regions } from '../src/regions.js';
import { islandAt, islandPose, islands } from '../src/feri.js';

const file=p=>new URL('../'+p,import.meta.url);
const read=name=>{const raw=gunzipSync(readFileSync(file(`data/${name}.bin.gz`)));return JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));};
const names=['karimunjawa','bawean','kangean','masalembu'],maps=Object.fromEntries(names.map(n=>[n,read('metro-'+n)]));
const inside=(land,x,n)=>land.some(r=>{
  let hit=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>n)!==(r[j+1]>n)&&x<r[i]+(n-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1]))hit=!hit;
  return hit;
});

test('every island group is complete, on land and finds its own small map',()=>{
  for(const [name,isles,buildings] of [['karimunjawa',23,4500],['bawean',5,33000],['kangean',75,135000],['masalembu',4,14000]]){
    const area=regions.find(r=>r.id===name),map=maps[name];
    assert.equal(map.land.length,isles,name);
    assert.ok(map.tiles.length<3000);
    assert.deepEqual(readdirSync(file(`assets/metro-${name}/`)).sort(),map.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
    assert.ok(map.tiles.reduce((n,t)=>n+t.count,0)>buildings,name);
    for(const [id,[label,lon,lat]] of Object.entries(area.places)){
      const [x,n]=ll(lon,lat);
      assert.ok(inside(map.land,x,n)||id==='kastoba',label);
      assert.equal(mapOf(x,-n,1000),name,label);
    }
  }
});

test('the island areas leave the older regions alone and the overview reaches them all',()=>{
  const java=read('java'),[w,h,x0,n0,cell]=java.grid;
  const old=regions.filter(r=>r.overview&&!names.includes(r.id)).flatMap(r=>read(r.overview).land);
  for(const name of names){
    for(const ring of maps[name].land)for(let i=0;i<ring.length;i+=2){
      const [x,n]=[ring[i],ring[i+1]];
      assert.ok(x>x0&&x<x0+w*cell&&n>n0&&n<n0+h*cell,name);
      if(i%20===0)assert.ok(!inside(old,x,n),name);
    }
  }
});

test('landmarks stand on their own island',async()=>{
  const ids=[];
  for(const name of names.slice(0,3)){
    const {plans,rows}=await import(`../src/models/wilayah/${name}.js`);
    for(const {id} of rows){
      const [x,z]=plans[id];ids.push(id);
      assert.equal(mapOf(x,z,1000),name,id);
      // The Bawean terminal is on a platform in the sea.
      assert.equal(inside(maps[name].land,x,-z),id!=='pelabuhanBawean',id);
    }
  }
  assert.equal(ids.length,9);
  for(const [id,name] of [['karimunjawaBesar','karimunjawa'],['bawean','bawean']]){
    const {x,n}=mountains.find(m=>m.id===id);
    assert.equal(mapOf(x,-n,1000),name,id);
  }
});

test('the island ships keep to the sea, sail out and back and wait in between',()=>{
  const land=regions.filter(r=>['muria','surabaya','madura','karimunjawa','bawean'].includes(r.id)).flatMap(r=>read(r.overview).land);
  for(const run of islands){
    const {out,back,length,line}=run,at=m=>islandAt(m,run);
    assert.equal(at(0).progress,0);assert.equal(at(out).progress,0);
    assert.ok(Math.abs(at(out+length/2).progress-.5)<1e-9);
    assert.equal(at(out+length).progress,1);assert.equal(at(back).progress,1);
    assert.equal(at(back+length).progress,0);assert.equal(at(1439).progress,0);
    let last;
    for(let m=0;m<1440;m++){
      const {progress,moving}=at(m),{p}=islandPose(line,progress);
      assert.equal(moving,m>out&&m<out+length||m>back&&m<back+length);
      if(last)assert.ok(p.distanceTo(last)<1200,run.name+' '+m);
      assert.ok(!inside(land,p.x,-p.z),run.name+' '+m);
      last=p;
    }
  }
});
