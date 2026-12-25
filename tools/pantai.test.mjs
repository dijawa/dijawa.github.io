import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { addMouths, beachGeometry, coastSquares } from '../src/pantai.js';

const island=[1000,1000,5000,1000,5000,5000,1000,5000].map(v=>v+300000);
const heights=made=>Array.from({length:made.geo.attributes.position.count},(_,i)=>made.geo.attributes.position.getY(i));

test('sand slopes from the land to below the sea, outside of the land',()=>{
  const coast=coastSquares([island]);
  let triangles=0;
  for(const key of coast.squares.keys()){
    const made=beachGeometry(coast,key);
    if(!made)continue;
    triangles+=made.geo.index.count/3;
    const p=made.geo.attributes.position;
    heights(made).forEach((y,i)=>{
      const x=p.getX(i)+made.at[0]-300000,n=-(p.getZ(i)+made.at[2])-300000,inside=x>1000&&x<5000&&n>1000&&n<5000;
      assert.ok(y<-5.2||y>=-5.2&&y<1);
      if(y<-1)assert.ok(!inside,[x,n,y].join());
    });
    assert.ok(Math.min(...heights(made))<-5&&made.geo.attributes.normal.array.every(Number.isFinite));
  }
  assert.ok(triangles>7000&&triangles<12000,triangles);
});

test('no sand on a border between two regions and water at the mouth of a river',()=>{
  const other=[5000,1000,9000,1000,9000,5000,5000,5000].map(v=>v+300000),coast=coastSquares([island,other]);
  const at=(x,n,blue=false)=>{
    for(const key of coast.squares.keys()){
      const made=beachGeometry(coast,key),p=made?.geo.attributes.position;
      for(let i=0;i<(p?.count??0);i++)if(Math.hypot(p.getX(i)+made.at[0]-300000-x,-(p.getZ(i)+made.at[2])-300000-n)<14&&(made.geo.attributes.color.getZ(i)>made.geo.attributes.color.getX(i))===blue&&p.getY(i)>0)return true;
    }
    return false;
  };
  assert.ok(!at(5000,3000)&&at(3000,1000)&&at(1000,3000));
  const remove=addMouths('uji',[300900,300900,301200,303200],[[300900,302900,301200,302900,301200,303100,300900,303100]]);
  assert.ok(at(1000,3000,true)&&!at(1000,3000)&&at(1000,2000));
  remove();
  assert.ok(at(1000,3000));
});

test('the whole coast of Java has light pieces, quick to make',()=>{
  const root=new URL('../data/',import.meta.url),rings=[];
  for(const f of readdirSync(root).filter(f=>/^metro.*\.gz$/.test(f))){
    const b=gunzipSync(readFileSync(new URL(f,root)));
    rings.push(...JSON.parse(b.toString('utf8',4,4+b.readUInt32LE())).land);
  }
  const coast=coastSquares(rings),keys=[...coast.squares.keys()];
  assert.ok(keys.length<3000,keys.length);
  let most=0,sandy=0,slowest=0;
  for(const key of keys.filter((_,i)=>i%6===0)){
    const start=performance.now(),made=beachGeometry(coast,key);
    slowest=Math.max(slowest,performance.now()-start);
    if(made){sandy++;most=Math.max(most,made.geo.index.count/3);}
  }
  assert.ok(sandy>80&&most<60000&&slowest<400,[keys.length,sandy,most,slowest].join());
});
