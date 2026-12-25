import test from 'node:test';
import assert from 'node:assert/strict';
import {rows} from '../src/models/wilayah/malang.js';
import {siteCatalog} from '../src/models/sites.js';
import {attach} from '../src/models/regional-models.js';
import {destination} from '../src/models/destinations.js';

test('Batu attractions keep distinct camera targets and animate only at close range',()=>{
  const {sites,jumps}=siteCatalog({stops:{}});
  attach(rows,sites);
  const counts={museumAngkut:0,bns:4,cobanRondo:6,labirinRondo:0,kemahRondo:0};
  const parks=Object.keys(counts).map(id=>sites.find(s=>s.id===id));
  for(const site of parks){
    assert.ok(jumps.get(site.id).view,site.id);
    for(const other of parks)assert.equal(site.contains(other.x,other.z),site===other,site.id);
    for(const detail of [false,true]){
      const model=destination(site,detail);
      assert.equal(model.userData.ticks?.length??0,detail?counts[site.id]:0,site.id);
      model.traverse(o=>{
        if(o.isMesh)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite),site.id);
      });
    }
  }
});
