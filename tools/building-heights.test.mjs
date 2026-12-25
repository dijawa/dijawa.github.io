import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';

const file=path=>new URL('../'+path,import.meta.url);
const unpack=path=>{
  const bytes=gunzipSync(readFileSync(file(path+'.bin.gz'))),end=4+bytes.readUInt32LE();
  return {meta:JSON.parse(bytes.toString('utf8',4,end)),rows:new Int16Array(bytes.buffer.slice(bytes.byteOffset+end,bytes.byteOffset+bytes.length))};
};
const list=JSON.parse(readFileSync(file('tools/building_heights.json')));
const maps={},cache={};
const near=(region,x,n,reach)=>(maps[region]??=unpack('data/metro-'+region).meta).tiles
  .filter(({bounds:[w,s,e,t]})=>w<x+reach&&e>x-reach&&s<n+reach&&t>n-reach)
  .flatMap(tile=>cache[tile.id]??=(()=>{
    const {meta,rows}=unpack(`assets/metro-${region}/metro-${tile.id}`),out=[];
    assert.equal(rows.length,6*meta.count,tile.id);
    assert.equal(tile.count,meta.count,tile.id);
    for(let i=0;i<rows.length;i+=6)out.push({x:meta.x+rows[i]/2,n:meta.y+rows[i+1]/2,w:rows[i+2]/4,d:rows[i+3]/4,a:rows[i+4]/1000,h:rows[i+5]/10});
    return out;
  })());
const holds=(b,x,n)=>{
  const c=Math.cos(b.a),s=Math.sin(b.a),u=(x-b.x)*c+(n-b.n)*s,v=(n-b.n)*c-(x-b.x)*s;
  return Math.abs(u)<=b.w/2+.5&&Math.abs(v)<=b.d/2+.5;
};

test('every corrected height is in the tiles, with its source',()=>{
  assert.ok(list.length>100);
  for(const r of list){
    assert.ok(r.source&&typeof r.estimate==='boolean'&&r.height>=3&&r.height<=210,r.name);
    const [x,n]=ll(r.lon,r.lat);
    assert.ok(near(r.region,x,n,260).some(b=>holds(b,x,n)&&Math.abs(b.h-r.height)<.06),r.name);
  }
});

test('the tallest building of each city is the one in the sources',()=>{
  for(const [region,name,height,lon,lat,reach] of [
    ['surabaya','Tunjungan Plaza 5',201,112.735,-7.28,12000],
    ['semarang','Star Hotel',103,110.42,-7.0,9000],
    ['jogjasolo','The Alana Yogyakarta',69,110.37,-7.79,8000],
    ['jogjasolo','Alila Solo',124,110.82,-7.57,6000]
  ]){
    const [x,n]=ll(lon,lat),row=list.find(r=>r.name===name),[a,b]=ll(row.lon,row.lat);
    const top=near(region,x,n,reach).filter(o=>Math.hypot(o.x-x,o.n-n)<reach).reduce((p,q)=>q.h>p.h?q:p);
    assert.equal(top.h,height,name);
    assert.ok(Math.hypot(top.x-a,top.n-b)<30,name);
  }
});
