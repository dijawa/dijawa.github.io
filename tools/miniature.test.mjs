import test from 'node:test';
import assert from 'node:assert/strict';
import { planYards, yardLayer } from '../src/models/yards.js';
import { FinishShader } from '../src/shaders.js';

const widths=[22,20,16,12,9,6,4.5,4.2,9];
const inside=(r,x,y)=>{
  let c=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
    if((r[i+1]>y)!==(r[j+1]>y) && x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;
  return c;
};
// Offsets are half metres, sizes quarter metres, heights decimetres.
const house=(x,n,w=10,d=8,h=4)=>[x*2,n*2,w*4,d*4,0,h*10];
const tile=(extra={})=>({x:0,y:0,bounds:[-100,-100,100,100],water:[],
  roads:[[5,[-100,-14,100,-14]]],
  blocks:Int16Array.from([-60,-30,0,30,60].flatMap(x=>house(x,0))),...extra});

// Sample the length of each fence, hedge and driveway.
function points({boxes}){
  return boxes.flatMap(([x,n,a,length])=>[-.45,-.2,0,.2,.45].map(t=>[x+Math.cos(a)*length*t,n+Math.sin(a)*length*t]));
}

test('low houses get yards that stay off roads, buildings and water',()=>{
  const pond=[-100,14,100,14,100,60,-100,60];
  const t=tile({water:[pond]}),plan=planYards(t,widths,inside,()=>false);
  assert.ok(plan.boxes.length>=8);
  assert.ok(plan.shrubs.length>10);
  const all=[...points(plan),...plan.shrubs];
  for(const [x,n] of all){
    assert.ok(Math.abs(n+14)>=3,'road');
    assert.ok(!inside(pond,x,n),'water');
    for(let i=0;i<t.blocks.length;i+=6)
      assert.ok(Math.abs(x-t.blocks[i]/2)>=4||Math.abs(n)>=3,'building');
  }
});

test('towers get no fence, reserved places stay clear and plans are repeatable',()=>{
  const tower=tile({blocks:Int16Array.from(house(0,0,20,20,60))});
  assert.equal(planYards(tower,widths,inside,()=>false).boxes.length,0);
  assert.deepEqual(planYards(tile(),widths,inside,()=>true),{boxes:[],shrubs:[]});
  assert.deepEqual(planYards(tile(),widths,inside,()=>false),planYards(tile(),widths,inside,()=>false));
});

test('yards outside the camera are not drawn',()=>{
  const plan=planYards(tile(),widths,inside,()=>false),group=yardLayer(0,0,plan);
  const count=()=>group.children.reduce((n,m)=>n+m.count,0);
  group.userData.update({world:{intersectsBox:()=>true}});
  assert.equal(count(),plan.boxes.length+plan.shrubs.length);
  group.userData.update({world:{intersectsBox:()=>false}});
  assert.equal(count(),0);
});

test('the miniature finish works from camera depth and converts output itself',()=>{
  const {uniforms,fragmentShader}=FinishShader;
  for(const key of ['tDiffuse','tDepth','uRange','uOrtho','uFocus','uView','uNight','uAmt'])assert.ok(key in uniforms,key);
  assert.match(fragmentShader,/<tonemapping_fragment>/);
  assert.match(fragmentShader,/<colorspace_fragment>/);
});
