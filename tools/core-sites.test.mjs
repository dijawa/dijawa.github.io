import assert from 'node:assert/strict';
import test from 'node:test';
import { coreSite } from '../src/models/sites.js';
import { districts } from '../src/models/districts.js';

// The plain rule, asked of every site.
const slow=(x,z,h)=>districts.some(s=>{
  if(!s.core||!s.clear&&h>s.h+5)return false;
  const dx=x-s.x,dz=z-s.z,c=Math.cos(s.angle),r=Math.sin(s.angle),u=dx*c-dz*r,v=dx*r+dz*c;
  return Math.abs(u)<s.w&&Math.abs(v)<s.d&&(!s.mask||s.mask(u,v));
});

test('the squares find the same central sites as asking every one',()=>{
  let hits=0;
  for(const s of districts.filter(s=>s.core))for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)for(const h of [0,400]){
    const x=s.x+i*s.w/5,z=s.z+j*s.d/5,found=coreSite(x,z,h);
    assert.equal(found,slow(x,z,h),`${s.id} ${i} ${j} ${h}`);
    hits+=found;
  }
  assert.ok(hits>500);
});
