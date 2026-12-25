import test from 'node:test';
import assert from 'node:assert/strict';
import { rows } from '../src/models/wilayah/kota/malang.js';
import { fitSites, siteCatalog } from '../src/models/sites.js';
import { attach } from '../src/models/regional-models.js';
import { destination } from '../src/models/destinations.js';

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
