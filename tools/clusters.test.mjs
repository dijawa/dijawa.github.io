import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { roofOf } from '../src/dki.js';

const read=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
const index=(buf=>JSON.parse(buf.subarray(4,4+buf.readUInt32LE(0))))(read('data/metro.bin.gz'));
const rows=index.tiles.filter(({count,bounds:[w,s,e,n]})=>count&&w<-15600&&e>-27150&&s<-5250&&n>-19600).flatMap(({id,count})=>{
  const buf=read(`assets/metro/metro-${id}.bin.gz`),end=4+buf.readUInt32LE(0),{x,y}=JSON.parse(buf.subarray(4,end));
  const b=new Int16Array(buf.buffer.slice(buf.byteOffset+end,buf.byteOffset+buf.length));
  assert.equal(b.length/6,count,id);
  return Array.from({length:count},(_,i)=>({x:x+b[i*6]/2,z:-y-b[i*6+1]/2,h:b[i*6+5]/10,roof:roofOf(b[i*6+4])}));
});
const near=(x,z,r)=>rows.filter(b=>Math.hypot(b.x-x,b.z-z)<r);

test('housing in Alam Sutera, Gading Serpong and BSD is filled in',()=>{
  // Alam Sutera had almost no houses east of the lake.
  for(const [name,x,z,least] of [['Alam Sutera timur',-18300,7700,1500],['Gading Serpong',-23300,8700,1200],['BSD',-20900,14300,1200]])
    assert.ok(near(x,z,500).length>=least,`${name}: ${near(x,z,500).length}`);
});

test('kampungs have more clay roofs than the grey roofed clusters',()=>{
  const clay=list=>list.filter(b=>b.roof&&b.roof[0]>b.roof[2]*2).length/list.length;
  const kampung=clay(near(-18900,15300,250)),cluster=clay(near(-23700,8800,150));
  assert.ok(kampung>.4&&cluster<.15,`${kampung} ${cluster}`);
});

test('towers above a podium keep their height',()=>{
  for(const [name,x,z,h] of [['Branz BSD',-21221,13151,100],['Tower Khan',-24788,7384,90],['Ibis Styles',-20385,13816,45],['Tower Cattleya',-17572,14789,100]])
    assert.ok(near(x,z,20).some(b=>b.h>=h),name);
});
