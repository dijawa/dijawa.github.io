import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { smallBlocks, smallFile } from '../src/kecil.js';
import { codeAt, lookOf } from '../src/rumah.js';
import { kotaRegion } from '../src/kota.js';
import { prefixes, regionOf } from './regions.mjs';
import { overviews } from './kecil-tiles.mjs';

const folder=new URL('../assets/kecil/',import.meta.url),files=readdirSync(folder);
const read=name=>new Uint8Array(gunzipSync(readFileSync(new URL(name+'.bin.gz',folder))));
const entries=overviews().filter(e=>lookOf(e)&&kotaRegion(e));

test('every tile of the countryside finds its file, and every file its region',()=>{
  const names=new Set(files.map(f=>f.replace('.bin.gz',''))),table=prefixes(),used=new Set();
  for(const e of entries){
    const name=smallFile(e);
    assert.ok(names.has(name),e.id+' '+name);
    used.add(name);
  }
  assert.equal(used.size,names.size);
  assert.ok(files.length<3000);
  for(const f of files)assert.equal(regionOf('assets/kecil/'+f,table),f.split('-')[0]);
  const sizes=files.map(f=>readFileSync(new URL(f,folder)).length),total=sizes.reduce((a,b)=>a+b);
  assert.ok(total<60e6&&Math.max(...sizes)<400000,total+' '+Math.max(...sizes));
});

test('small houses stand in their tile, off the buildings that were there',()=>{
  let count=0,shown=0;
  for(const e of entries.filter((_,i)=>i%60===0)){
    const raw=gunzipSync(readFileSync(new URL('../assets/'+(e.folder??'metro')+'/metro-'+e.id+'.bin.gz',import.meta.url))),end=4+raw.readUInt32LE(),tile=JSON.parse(raw.toString('utf8',4,end));
    const small=smallBlocks(read(smallFile(e)),e,tile);
    count+=small.length/6;
    const old=[];
    for(let i=end;i<raw.length;i+=12)old.push([raw.readInt16LE(i)/2+tile.x,raw.readInt16LE(i+2)/2+tile.y,raw.readInt16LE(i+4)/8,raw.readInt16LE(i+6)/8,raw.readInt16LE(i+8)/1000]);
    const near=new Map();
    for(const o of old){const k=Math.floor(o[0]/100)+','+Math.floor(o[1]/100);if(!near.has(k))near.set(k,[]);near.get(k).push(o);}
    for(let j=0;j<small.length;j+=6){
      const x=tile.x+small[j]/2,n=tile.y+small[j+1]/2,w=small[j+2]/4,d=small[j+3]/4;
      assert.ok(x>=e.bounds[0]-1&&x<=e.bounds[2]+1&&n>=e.bounds[1]-1&&n<=e.bounds[3]+1,e.id);
      assert.ok(w*d>30&&w*d<170&&Math.min(w,d)>=3.4&&Math.max(w,d)<=22,[w,d].join());
      assert.ok(codeAt(small[j+4])>=0&&small[j+5]>=32&&small[j+5]<40);
      for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const [p,q,a,b,t] of near.get((Math.floor(x/100)+u)+','+(Math.floor(n/100)+v))??[]){
        const c=Math.cos(t),s=Math.sin(t);
        // No closer than the short half of the small house.
        const r=Math.min(w,d)/2-.8;
        if(Math.hypot(Math.max(0,Math.abs((x-p)*c+(n-q)*s)-a),Math.max(0,Math.abs((n-q)*c-(x-p)*s)-b))<r)shown++;
      }
    }
  }
  assert.ok(count>50000,count);
  assert.equal(shown,0);
});
