import { test } from 'node:test';
import assert from 'node:assert/strict';
import { continuations, railLines, ribbonGeometry, stitchLines, markJunctions, splitLines, streetLampPositions, lampSpacing } from '../src/ribbons.js';

const row=(pts,w=10)=>({pts,w});
const geometry=(line,kind='major')=>ribbonGeometry([line],1,kind);

test('street lamps alternate kerbs and stay aligned with asphalt across tile cuts',()=>{
  const d=lampSpacing;
  const lines=[row([0,0,d,0,2*d,0,3*d,0,4*d,0],16)];
  const expected=[.5*d,7,-7,1.5*d,7,7,2.5*d,7,-7,3.5*d,7,7];
  assert.deepEqual(streetLampPositions(lines),expected);
  assert.deepEqual(streetLampPositions(splitLines(lines,d)),expected);
  const bend=[row([0,0,0,0,0,2*d,2*d,2*d],12)];
  const positions=streetLampPositions(bend);
  assert.equal(positions.length,12);
  assert(positions.every(Number.isFinite));
  assert.deepEqual(positions.slice(0,3),[-5,7,-.5*d]);
});

test('two-way stitching preserves input and stops at junctions and width changes',()=>{
  const roads=[row([10,0,20,0]),row([10,0,0,0]),row([20,10,20,0]),row([20,10,20,30],16)];
  const joined=stitchLines(roads);
  assert.equal(joined.length,2);
  assert.deepEqual([...joined[0].pts],[0,0,10,0,20,0,20,10]);
  assert.deepEqual(roads[1].pts,[10,0,0,0]);
  roads.push(row([10,0,10,12]));
  assert.equal(stitchLines(roads).length,4);
});

test('river bends share sections, have continuous UVs and keep both banks apart',()=>{
  const g=geometry(row([0,0,40,0,40,40]),'river');
  const {position:p,aRd:uv}=g.attributes;
  assert.ok(p.count>12);
  assert.equal(g.index.count,12*(p.count/3-1));
  for(let j=0;j<p.count;j+=3){
    const width=j===0 || j===p.count-3 ? 7 : 10; // ujung menyempit
    assert.ok(Math.abs(Math.hypot(p.getX(j)-p.getX(j+2),p.getZ(j)-p.getZ(j+2))-width)<1e-4);
    assert.equal(uv.getY(j),-5);
    assert.equal(uv.getY(j+1),0);
    assert.equal(uv.getY(j+2),5);
    if(j) assert.ok(uv.getX(j)>uv.getX(j-3));
  }
});

test('short bends, repeated points, loops and slopes produce finite geometry',()=>{
  for(const pts of [[0,0,0,0,1,0,1,1,1,1,2,1],[0,0,12,0,0,0],[0,0,0,0]]){
    const g=geometry(row(pts),'river');
    assert.ok(g.attributes.position.array.every(Number.isFinite));
    assert.ok(g.index.array.every(i=>i<g.attributes.position.count));
  }
  const loop=row([0,0,40,0,40,40,0,40,0,0]);
  const g=ribbonGeometry([loop],x=>x/2,'rail');
  const p=g.attributes.position.array;
  assert.deepEqual(p.slice(0,6),p.slice(-6));
  for(let i=0;i<p.length;i+=3) assert.equal(p[i+1],p[i]/2);
});

test('a crossing without shared nodes suppresses paint only around the intersection',()=>{
  const roads=[row([-60,0,60,0]),row([0,-60,0,60],16),row([30,-60,30,60])];
  markJunctions(roads);
  assert.equal(roads[0].gaps.length,2);
  assert.equal(roads[1].gaps.length,1);
  const {aPaint,position}=geometry(roads[0]).attributes;
  const dark=[];
  for(let i=0;i<aPaint.count;i+=3) if(aPaint.getX(i)===0) dark.push(position.getX(i));
  assert.equal(dark.length,4);
  assert.ok(dark[0]<-8 && dark[1]>8 && dark[2]<25 && dark[3]>35);
  assert.equal(aPaint.getX(0),1);
  assert.equal(aPaint.getX(aPaint.count-1),1);
});

test('segments drawn in separate cells have identical edges, height and marking phase',()=>{
  const road=row([0,0,100,0,130,32,260,32,305,66,455,66]);
  const crossing=row([115,0,115,50]);
  markJunctions([road,crossing]);
  const parts=splitLines([road],90).map(r=>geometry(r));
  assert.ok(parts.length>1);
  for(let i=1;i<parts.length;i++) for(const name of ['position','aRd','aPaint']){
    const a=parts[i-1].attributes[name],b=parts[i].attributes[name];
    assert.deepEqual(a.array.slice(-3*a.itemSize),b.array.slice(0,3*b.itemSize));
  }
});

test('facing track fragments join without merging parallel or elevated lines',()=>{
  const track=pts=>row(pts,4.2);
  const a=track([0,0,10,0]),b=track([25,0,50,0]),c=track([25,4,50,4]);
  assert.equal(railLines([a,b,c]).length,2);
  assert.equal(continuations([a,c],28).length,0);
  assert.equal(continuations([a,{...b,high:[7,7]}],28).length,0);
  const turnout=railLines([track([0,0,100,0]),track([0,7,30,4])]);
  assert(Math.abs(turnout[1].pts.at(-1))<.01);
  const {position}=geometry(a,'rail').attributes;
  assert(position.getY(1)>position.getY(0));
});
