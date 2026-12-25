import test from 'node:test';
import assert from 'node:assert/strict';
import { rows } from '../src/models/wilayah/malang.js';
import { siteCatalog } from '../src/models/sites.js';
import { attach } from '../src/models/regional-models.js';
import { destination } from '../src/models/destinations.js';

test('Prigen searches lead to the safari before the distant highway gate',()=>{
  const {sites,jumps}=siteCatalog({stops:{}});
  const park=jumps.get('safariPrigen'),gate=jumps.get('gadingPrigen');
  assert.ok(park.alias.includes('Taman Safari 2 Prigen'));
  assert.equal([...jumps].find(([,j])=>j.name.includes('Taman Safari Prigen'))[0],'safariPrigen');
  assert.ok(Math.hypot(park.view[0]-gate.view[0],park.view[1]-gate.view[1])>6000);
  attach(rows,sites);
  for(const id of ['safariPrigen','rekreasiPrigen','baobabPrigen']){
    const site=sites.find(s=>s.id===id);
    assert.ok(site.contains(site.x,site.z),id);
    assert.ok(!site.contains(...gate.view.slice(0,2)));
    assert.ok(jumps.get(id).portrait);
    for(const detail of [false,true]){
      const model=destination(site,detail);
      const ticks=model.userData.ticks??[];
      assert.equal(ticks.length,detail&&id==='safariPrigen'?12:0);
      for(const t of [0,725]){
        for(const tick of ticks)tick(t);
        model.updateMatrixWorld(true);
        model.traverse(o=>{
          assert.ok(o.matrixWorld.elements.every(Number.isFinite));
          if(o.isMesh)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
        });
      }
    }
  }
});
