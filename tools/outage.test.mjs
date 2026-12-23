import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { G } from '../src/shaders.js';
import { area, cutPower, feeder, feederTimes, outage, powerCues, powered, OFF, ON, ROUND } from '../src/outage.js';

test('seven feeders fail and return one by one, the rest of the city keeps its light',()=>{
  const seen=new Set();
  for(let x=-1200;x<=1200;x+=60)for(let z=-1200;z<=1200;z+=60){const k=feeder(area.x+x,area.z+z);if(k!==null)seen.add(k);}
  assert.deepEqual([...seen].sort(),[0,1,2,3,4,5,6]);
  assert.equal(feeder(-884,-640),null); // Monas
  const times=[...seen].map(feederTimes);
  assert.equal(new Set(times.map(t=>t[1])).size,7);
  assert.ok(times.every(([off,on])=>off>=OFF&&off<ON&&on>=ON&&on+10<ROUND));
  const site=eventSites.find(s=>s.id==='padam');
  assert.equal(feeder(site.x,site.z),0);
  // Shaders read the same value.
  assert.equal(G.uOutage,outage);
  assert.ok(powered(site.x,site.z));
  for(const [t,live] of [[1,true],[30,false],[ON+1,false],[70,true],[ROUND+30,false]]){
    cutPower({elapsed:t});
    assert.equal(powered(site.x,site.z),live,String(t));
    assert.ok(powered(-884,-640));
  }
  cutPower(undefined);
  assert.ok(powered(site.x,site.z));
});

test('the bang comes first, then the generator, then the cheers',()=>{
  const site={elapsed:0},cue=powerCues(site),heard=[];
  for(;site.elapsed<ROUND*2;site.elapsed+=1/30){const c=cue();if(c)heard.push(c);}
  const order=heard.filter(c=>c!=='run');
  assert.deepEqual(order,['off','on','off','on']);
  assert.ok(heard.filter(c=>c==='run').length>30&&heard[1]==='run');
});

test('the crew repairs the transformer while the neighbours wait outside',()=>{
  const site={...eventSites.find(s=>s.id==='padam'),elapsed:0},scene=eventScene(site),crowd=scene.group.getObjectByName('Pejalan kaki');
  const m=new THREE.Matrix4(),p=new THREE.Vector3();
  const look=t=>{
    site.elapsed=t;scene.update(t);
    let people=0,top=0;
    for(let i=0;i<crowd.count;i++){
      crowd.getMatrixAt(i,m);p.setFromMatrixPosition(m);
      assert.ok(Number.isFinite(p.x+p.y+p.z)&&Math.abs(p.x)<site.w&&Math.abs(p.z)<site.d);
      if(m.getMaxScaleOnAxis()>.4)people++;
      top=Math.max(top,p.y);
    }
    return {people,top};
  };
  const before=look(2),during=look(30),after=look(73);
  assert.ok(during.people>before.people+25&&after.people===before.people,[before.people,during.people,after.people].join());
  assert.ok(during.top>4.5&&before.top<3.2);
  scene.stage(.02,{night:1,scale:1.4});
  assert.ok(scene.group.getObjectByName('Lampu kerja').visible);
});
