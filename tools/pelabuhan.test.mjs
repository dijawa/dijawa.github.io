import test from 'node:test';
import assert from 'node:assert/strict';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { CRANES, QUAY, ROUND, SLOTS, SPACING, STEP, hoist, loaded, portCues, shipAt, spreader, track, truckAt, yardX } from '../src/models/pelabuhan.js';

test('the loop of the trucks closes and keeps them apart',()=>{
  const lap=SLOTS*SPACING;
  let last=track(0);
  for(let d=.5;d<=lap;d+=.5){
    const p=track(d);
    assert.ok(Math.hypot(p.x-last.x,p.z-last.z)<.6,String(d));
    assert.ok(Math.cos(p.heading-last.heading)>.99);
    last=p;
  }
  for(let t=0;t<150;t+=.7)for(let i=0;i<SLOTS;i++){
    const a=truckAt(i,t),b=truckAt((i+1)%SLOTS,t);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>25);
  }
});

test('every box is handed over between crane, truck and yard crane',()=>{
  let landed=0,picked=0;
  for(let i=0;i<SLOTS;i++){
    const j=i%5;let before=loaded(i,0);
    for(let t=.05;t<ROUND*3;t+=.05){
      const has=loaded(i,t),p=truckAt(i,t);
      if(has!==before){
        const crane=has?spreader(j,t-.1):hoist(j,t+.05),x=has?CRANES[j]:yardX(j);
        assert.ok(crane.held&&Math.abs(p.x-x)<.01&&Math.abs(p.z-crane.z)<.01&&crane.y<1.6,[i,t,has,JSON.stringify([p,x,crane])].join());
        has?landed++:picked++;
      }
      before=has;
    }
  }
  assert.ok(landed>40&&Math.abs(landed-picked)<=SLOTS,[landed,picked].join());
});

test('spreaders move without jumps and the feeder is there when they reach it',()=>{
  for(let j=0;j<5;j++)for(let t=0;t<ROUND*2;t+=.05){
    for(const f of [spreader,hoist]){
      const a=f(j,t),b=f(j,t+.05);
      assert.ok(Math.abs(a.y-b.y)<.5&&Math.abs(a.z-b.z)<.5,[f.name,j,t].join());
    }
    if(j>2&&spreader(j,t).z<QUAY-2){const s=shipAt(t);assert.ok(Math.abs(s.x-72)<.01&&Math.abs(s.z-QUAY+11.5)<.01,String(t));}
  }
  for(let t=0;t<ROUND;t+=.1){
    const a=shipAt(t),b=shipAt(t+.1);
    assert.ok(a.size<.05||b.size<.05||Math.hypot(a.x-b.x,a.z-b.z)<4,String(t));
    assert.ok(a.z<=QUAY-11.4);
  }
});

test('the port sounds its horn twice in a round and lights up at night',()=>{
  const site={...eventSites.find(s=>s.id==='port'),elapsed:0},cue=portCues(site),heard=[];
  for(;site.elapsed<ROUND;site.elapsed+=1/30){const c=cue();if(c)heard.push(c);}
  assert.equal(heard.filter(c=>c==='horn').length,2);
  assert.ok(heard.filter(c=>c==='clank').length>=12&&heard.includes('beep'));
  const scene=eventScene(site);
  scene.stage(.02,{night:1,scale:1.4});
  assert.ok(scene.group.getObjectByName('Lampu sorot').visible);
  assert.ok(STEP>0);
});
