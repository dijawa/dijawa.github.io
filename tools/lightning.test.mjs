import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createLightning, boltPath, pulse, LIFE } from '../src/lightning.js';
import { airQuality, ispu } from '../src/air-quality.js';
import { sceneWeather } from '../src/weather.js';
import { bmkgAt } from '../src/bmkg.js';

const seeded=(s=7)=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;

test('a bolt runs from the cloud to the ground and its flash stays gentle',()=>{
  const paths=boltPath(600,seeded());
  assert.deepEqual(paths[0][0][1],600);
  assert.ok(paths[0].at(-1).every(v=>Math.abs(v)<1e-9));
  assert.ok(paths.flat(2).every(Number.isFinite)&&paths.flat().every(p=>p[1]>=0));
  let peaks=0;
  for(let t=.005;t<LIFE;t+=.005)if(pulse(t)>pulse(t-.005)&&pulse(t)>=pulse(t+.005))peaks++;
  assert.equal(peaks,2);
  for(let t=0;t<1;t+=.01)assert.ok(pulse(t,true)<=.4);
});

test('strikes come only in a storm, seconds apart, and thunder follows each of them',()=>{
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),target=new THREE.Vector3(100,0,200);
  camera.position.set(100,500,900);camera.lookAt(target);camera.updateMatrixWorld();
  const bolt=createLightning(scene,{random:seeded(3)}),view={camera,target,height:600},starts=[];
  let heard=0,before=0;
  for(let t=0;t<120;t+=1/30){
    const level=bolt.update(1/30,true,view,l=>{heard++;assert.ok(l>0&&l<=1);});
    if(level>.5&&before===0){
      starts.push(t);
      assert.ok(bolt.group.visible&&bolt.group.position.z<target.z&&bolt.group.position.distanceTo(target)<900);
    }
    before=level;
  }
  assert.ok(starts.length>=11&&starts.length<=30&&Math.abs(starts.length-heard)<=1,[starts.length,heard].join());
  assert.ok(starts.every((t,i)=>!i||t-starts[i-1]>3.9));
  assert.equal(bolt.update(.03,false,view),0);
  assert.equal(bolt.group.visible,false);
});

test('Otomatis has a storm inside the afternoon rain',()=>{
  assert.equal(sceneWeather('auto',860).mode,'rain');
  assert.equal(sceneWeather('auto',890).mode,'storm');
  assert.equal(sceneWeather('auto',910).mode,'rain');
});

test('smog is dry and hazy, and the index follows its official classes',()=>{
  const smog=sceneWeather('smog',440);
  assert.ok(!smog.wet&&smog.haze===1);
  assert.equal(sceneWeather('sun',440).haze,undefined);
  const hazy=bmkgAt([{datetime:'2026-12-17T17:00:00Z',weather:10}],Date.parse('2026-12-18T00:04:00+07:00'),4,true);
  assert.equal(sceneWeather('realtime',4,hazy).haze,.7);
  assert.deepEqual([0,15.5,55.4,150.4,250.4].map(p=>ispu(p).value),[0,50,100,200,300]);
  assert.deepEqual([10,30,120,200,400].map(p=>ispu(p).name),['BAIK','SEDANG','TIDAK SEHAT','SANGAT TIDAK SEHAT','BERBAHAYA']);
  for(let m=0;m<1440;m+=30){
    assert.equal(airQuality('smog',m).name,'TIDAK SEHAT');
    assert.equal(airQuality('rain',m).name,'BAIK');
  }
  assert.ok(airQuality('smog',450).value>airQuality('smog',810).value);
});
