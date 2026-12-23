import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { calendarDay, daysOfImlek, seasons } from '../src/lebaran.js';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { lionDrum, poles, zodiac } from '../src/models/imlek.js';

const wib=text=>Date.parse(text+'+07:00');
test('Imlek and Cap Go Meh fall on their own days',()=>{
  assert.equal(daysOfImlek(wib('2027-02-05T23:59')),null);
  assert.equal(daysOfImlek(wib('2027-02-06T00:01')),0);
  assert.equal(daysOfImlek(wib('2027-02-20T12:00')),14);
  assert.equal(daysOfImlek(wib('2027-02-21T00:01')),null);
  const on=(id,text,h)=>!!seasons[id](calendarDay(wib(text)),h);
  assert.ok(on('imlek','2027-02-06T10:00',10)&&on('imlek','2027-02-08T21:00',21)&&!on('imlek','2027-02-09T10:00',10));
  assert.ok(!on('imlek','2027-02-06T23:00',23)&&!on('imlek','2027-01-06T12:00',12));
  assert.ok(on('capgomeh','2027-02-20T16:00',16)&&!on('capgomeh','2027-02-20T10:00',10)&&!on('capgomeh','2027-02-19T16:00',16));
  assert.deepEqual([2024,2026,2027,2032].map(zodiac),['NAGA','KUDA','KAMBING','TIKUS']);
});

test('the dragon stays in one piece and inside its street or courtyard',()=>{
  for(const id of ['imlek','capgomeh']){
    const site=eventSites.find(s=>s.id===id),{group,update}=eventScene(site),body=group.getObjectByName('Liong');
    assert.ok(body.count>45);
    const m=new THREE.Matrix4(),p=new THREE.Vector3(),last=new THREE.Vector3(),scale=new THREE.Vector3(),q=new THREE.Quaternion();
    for(let t=0;t<180;t+=2.3){
      update(t);
      for(let i=0;i<body.count;i++){
        body.getMatrixAt(i,m);m.decompose(p,q,scale);
        assert.ok(Number.isFinite(p.x+p.y+p.z+q.x+scale.x),id);
        assert.ok(Math.abs(p.x)<=site.w&&Math.abs(p.z)<6.6&&p.y<4,id+' '+p.toArray());
        // The parts touch, except where the parade starts over.
        if(i&&Math.abs(p.x-last.x)<50)assert.ok(p.distanceTo(last)<.75,id+' '+p.distanceTo(last));
        last.copy(p);
      }
    }
    assert.ok(!site.closure||site.closure[0]>=site.w);
  }
});

test('the lion poles stay below the garlands and the drum keeps its bar',()=>{
  assert.ok(poles.every(([x,h],i)=>h<3&&(!i||x-poles[i-1][0]<2.3)));
  const drum=lionDrum(),hits=[];
  for(let t=0;t<2.72*4;t+=.01)hits.push(drum(t));
  assert.equal(hits.filter(h=>h===2).length,23);
  assert.ok(hits.filter(h=>h===1).length>=24);
});
