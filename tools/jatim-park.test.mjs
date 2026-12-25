import test from 'node:test';
import assert from 'node:assert/strict';
import { rows } from '../src/models/wilayah/kota/malang.js';
import { fitSites, siteCatalog } from '../src/models/sites.js';
import { attach } from '../src/models/regional-models.js';
import { destination } from '../src/models/destinations.js';

test('Jatim Park 2 has its own view, zoo and museum without masking neighbouring sites',()=>{
  const {sites,jumps}=siteCatalog({stops:{}});
  const park=sites.find(s=>s.id==='jatimPark2');
  assert.ok(park.alias.includes('Batu Secret Zoo'));
  assert.notDeepEqual(jumps.get(park.id).view,jumps.get('jatimPark').view);
  assert.ok(!park.contains(park.x,park.z));
  attach(rows,sites);
  for(const [x,z] of [[630192,188744],[630210,188816],[630180,188696],[629913,188880]])
    assert.ok(park.contains(x,z),[x,z].join());
  for(const [x,z] of [[629676,188178],[629908,188634],[630340,188720]])
    assert.ok(!park.contains(x,z),[x,z].join());
  for(const detail of [false,true]){
    const model=destination(park,detail);
    model.traverse(o=>{
      if(o.isMesh)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
    });
  }
});

test('Jatim Park covers the plaza and rides but keeps the approach road and parking',()=>{
  const {sites}=siteCatalog({stops:{}});
  attach(rows,sites);
  const park=sites.find(s=>s.id==='jatimPark');
  const inside=(x,z)=>park.contains(629676.2+x,188178+z);
  for(const [x,z] of [[0,0],[38,-1],[-22,155],[111,157],[-102,116]])
    assert.ok(inside(x,z),[x,z].join());
  for(const [x,z] of [[-74,-40],[-117,76],[1,-20],[153,156]])
    assert.ok(!inside(x,z),[x,z].join());
  const tile={bounds:[629500,-188400,629900,-188000],blocks:new Int16Array(),
    places:[['The Bagong Adventure Museum Tubuh',629580,188197,'culture',1,8]]};
  fitSites(tile,[park],()=>false);
  assert.deepEqual(tile.places[0].slice(1),[park.x+38,park.z-91,'culture',1,23]);
  for(const detail of [false,true]){
    const model=destination(park,detail);
    model.traverse(o=>{
      if(o.isMesh)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
    });
    assert.equal(model.userData.ticks?.length??0,detail?1:0);
  }
});

test('Jatim Park 3 keeps the car park clear and animates the train only up close',()=>{
  const {sites,jumps}=siteCatalog({stops:{}});
  const park=sites.find(s=>s.id==='jatimPark3');
  assert.ok(park.alias.includes('Dino Park'));
  assert.ok(park.alias.includes('The Legend Star'));
  assert.notDeepEqual(jumps.get(park.id).view,jumps.get('jatimPark2').view);
  assert.ok(jumps.get(park.id).portrait);
  attach(rows,sites);
  for(const [x,z] of [[-138,-206],[-12,-107],[52,-50],[39,10],[-93,158],[164,-10]])
    assert.ok(park.contains(park.x+x,park.z+z),[x,z].join());
  for(const [x,z] of [[57,-173],[-150,-62],[-91,0],[0,-265]])
    assert.ok(!park.contains(park.x+x,park.z+z),[x,z].join());
  assert.equal(destination(park,false).userData.ticks?.length??0,0);
  const model=destination(park,true),ticks=model.userData.ticks;
  assert.equal(ticks.length,3);
  const before=model.children.map(o=>o.position.clone());
  for(const tick of ticks)tick(2);
  assert.equal(model.children.filter((o,i)=>o.position.distanceTo(before[i])>1).length,3);
});
