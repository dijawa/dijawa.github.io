import test from 'node:test';
import assert from 'node:assert/strict';
import { rows as all } from '../src/models/wilayah/surabaya.js';
import { plans, rows } from '../src/models/wilayah/kota/surabaya.js';
import { destination } from '../src/models/destinations.js';
import { planned } from '../src/models/bumn/kit.js';
import { outline } from '../src/models/districts.js';

const build=(row,detail)=>{
  const g=destination({...row,...planned(row,outline),x:0,z:0,angle:0},detail);
  let triangles=0,low=Infinity,high=-Infinity;
  g.traverse(m=>{
    if(!m.isMesh)return;
    triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3;
    m.geometry.computeBoundingBox();
    low=Math.min(low,m.geometry.boundingBox.min.y);high=Math.max(high,m.geometry.boundingBox.max.y);
  });
  return {triangles,low,high};
};

test('the city of Surabaya has its own landmarks',()=>{
  assert.equal(rows.length,9);
  for(const row of rows){
    assert.ok(all.includes(row)&&plans[row.id],row.id);
    assert.equal(all.filter(r=>r.id===row.id).length,1);
  }
});

test('models of Surabaya stay light and stand on the ground',()=>{
  for(const row of rows){
    const near=build(row,true),far=build(row,false);
    assert.ok(near.triangles<40000&&far.triangles<4000,`${row.id} ${near.triangles} ${far.triangles}`);
    assert.ok(near.low>-1&&near.high<=row.h&&near.high>row.h*.75,`${row.id} ${near.low} ${near.high}`);
  }
});

test('mapped buildings below the new models go away',()=>{
  const cleared=(id,x,z)=>{
    const row=rows.find(r=>r.id===id),p=planned(row,outline),c=Math.cos(p.angle),s=Math.sin(p.angle),a=x-p.x,b=z-p.z;
    return p.mask(a*c-b*s,a*s+b*c);
  };
  // The Cigar building, La Viz, a tower of Tunjungan Plaza; not the neighbours.
  assert.ok(cleared('kotaLama',653177,116668)&&cleared('pakuwonMall',646140,122596)&&cleared('tunjungan',653480,119434));
  assert.ok(!cleared('tunjungan',653530,119250)&&!cleared('kotaLama',653144,116585)&&!cleared('chengHoo',654273,118397));
});
