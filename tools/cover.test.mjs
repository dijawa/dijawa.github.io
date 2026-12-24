import test from 'node:test';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { CELL, KIND, SIDE, SQUARE, covers, decodeKinds, kindAt, monthOf, streamCover } from '../src/cover.js';
import { groveTrees } from '../src/dki.js';

const KX=110672.82753326274,at=(lon,lat)=>({x:(lon-106.83514670871315)*KX,z:-(lat+6.181184035345233)*110540});
const loaded=[],read=async path=>{loaded.push(path);return new Uint8Array(gunzipSync(readFileSync(path.split('?')[0])));};
const update=streamCover(()=>{},read);
async function go(place,size=2000){
  for(const now of [0,1e5]){update(place,size,now);do await new Promise(r=>setTimeout(r,5));while(update.busy());}
}
const share=(p,kind,reach=1500)=>{
  let hit=0,all=0;
  for(let x=-reach;x<=reach;x+=CELL)for(let n=-reach;n<=reach;n+=CELL){all++;hit+=[kind].flat().includes(kindAt(p.x+x,-p.z+n));}
  return hit/all;
};

test('the centre of Jakarta loads none of it',async()=>{
  await go({x:-884,z:-640},2000);
  assert.equal(loaded.length,0);
});

test('known rice land, tea, salt and forest are what they are',async()=>{
  for(const [name,lon,lat,kind,least] of [['Karawang',107.42,-6.22,KIND.rice,.7],['Indramayu',108.32,-6.45,KIND.rice,.6],['Demak',110.68,-6.90,KIND.rice,.4],
    ['Ngawi',111.40,-7.42,KIND.rice,.5],['teh Malabar',107.654,-7.2789,KIND.tea,.6],['garam Pati',111.17,-6.7046,KIND.salt,.5],
    ['Gunung Gede',106.96,-6.77,KIND.forest,.8],['tambak Demak',110.52,-6.86,[KIND.pond,KIND.mangrove],.4]]){
    const p=at(lon,lat);
    await go(p);
    assert.ok(share(p,kind)>=least,name+' '+share(p,kind).toFixed(2));
  }
  const city=at(110.42,-6.985);
  await go(city);
  assert.ok(share(city,KIND.rice)<.03,'Semarang');
});

test('files are small, complete and in one format',()=>{
  const files=readdirSync('assets/cover'),raw=gunzipSync(readFileSync('data/cover.bin.gz')),end=4+raw.readUInt32LE(0);
  const meta=JSON.parse(raw.subarray(4,end));
  assert.deepEqual(files.sort(),meta.squares.map(s=>s.join('_')+'.bin.gz').sort());
  assert.equal(raw.length-end,meta.width*meta.height*4);
  const size=files.reduce((sum,f)=>sum+statSync('assets/cover/'+f).size,statSync('data/cover.bin.gz').size);
  assert.ok(size<15e6,size+'');
  assert.ok(statSync('data/cover.bin.gz').size<130e3);
  for(const f of files.filter((f,i)=>i%60===0)){
    const kinds=decodeKinds(gunzipSync(readFileSync('assets/cover/'+f)));
    assert.equal(kinds.length,SIDE*SIDE);
    assert.ok(kinds.every(k=>k<=9)&&kinds.some(k=>k>0),f);
  }
  assert.throws(()=>decodeKinds(new Uint8Array(3)));
});

test('dense trees grow in woods and gardens only, outside of roads, water and houses',async()=>{
  const p=at(106.96,-6.77);
  await go(p);
  const x=Math.round(p.x),y=Math.round(-p.z),bounds=[x-300,y-300,x+300,y+300];
  assert.ok(covers(bounds)&&!covers([x-3*SQUARE,y,x,y+9]));
  const tile={x,y,bounds,blocks:[0,0,160,160,0,60],roads:[[4,[x-300,y+100,x+300,y+100]]],water:[[x-300,y-300,x-200,y-300,x-200,y+300,x-300,y+300]],green:[]};
  const inside=(r,e,n)=>e>r[0]&&e<r[2]&&n>r[1]&&n<r[5];
  const trees=groveTrees(tile,inside,()=>true,()=>KIND.forest);
  assert.ok(trees.length/2>300&&trees.length/2<900,trees.length/2+'');
  for(let i=0;i<trees.length;i+=2){
    const e=trees[i]-x,n=trees[i+1]-y;
    assert.ok(e>-200&&Math.abs(n-100)>3&&Math.hypot(e,n)>20,e+' '+n);
  }
  assert.deepEqual(trees,groveTrees(tile,inside,()=>true,()=>KIND.forest));
  assert.equal(groveTrees(tile,inside,()=>true,()=>KIND.rice).length,0);
  assert.equal(groveTrees(tile,inside,()=>false,()=>KIND.forest).length,0);
});

test('the season follows the calendar of Jakarta',()=>{
  assert.equal(monthOf(new Date('2026-12-31T17:30:00Z')),0);
  assert.ok(Math.abs(monthOf(new Date('2026-06-16T05:00:00Z'))-5.48)<.01);
});
