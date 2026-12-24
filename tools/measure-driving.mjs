// Fixed DPR/MPR view, 60 seconds at 30 updates per second. Run separately
// from the short unit tests. Exclude vehicles leaving the camera at the edge.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { decodeJakpus } from '../src/jakpus.js';
import { decodeFlyovers, deckIndex } from '../src/flyovers.js';
import { createTraffic } from '../src/traffic.js';
import { TrafficSpace } from '../src/traffic-space.js';
import { Viewport } from '../src/viewport.js';

const read=name=>gunzipSync(readFileSync(new URL('../data/'+name+'.bin.gz',import.meta.url)));
const {roads}=decodeJakpus(read('jakpus'));
const flow=JSON.parse(read('traffic')).core,decks=decodeFlyovers(JSON.parse(read('flyovers')));
roads.forEach((r,i)=>r.flow=flow[i]);
const cycles=new Set();
class Monitor extends TrafficSpace{
  locked(vehicle,other,dt){
    const cycle=super.locked(vehicle,other,dt);
    if(cycle)cycles.add(vehicle);
    return cycle;
  }
}
const space=new Monitor(),view=new Viewport(),target=new THREE.Vector3(-3100,0,3440);
const camera=new THREE.OrthographicCamera(-215,215,145,-145,1,2000);
camera.position.copy(target).setY(400);
camera.lookAt(target);
view.sync(camera,1,290,false,false);
const traffic=createTraffic(new THREE.Group(),roads,null,[],decks,deckIndex(decks),null,space);
const last=new WeakMap();
let prior=[],disappearances=0,transfers=0,laneChanges=0,hardStops=0;
for(let i=0;i<=1800;i++){
  traffic.update(view,i===0,target,i?1/30:0,.30,8,'work',1,{update(){}});
  const current=new Set(space.previous);
  for(const v of prior){
    if(!current.has(v) && Math.abs(v.x-target.x)<180 && Math.abs(v.n+target.z)<110)disappearances++;
  }
  for(const v of current){
    const before=last.get(v);
    if(before && before.path!==v.owner){
      if(before.path.axis===v.owner.axis)laneChanges++;
      else transfers++;
    }
    if(before?.speed>5 && v.speed===0)hardStops++;
    last.set(v,{speed:v.speed,path:v.owner});
  }
  prior=current;
}
console.log({transfers,laneChanges,hardStops,disappearances,vehiclesInWaitCycles:cycles.size,
  waitingOverFourSeconds:space.previous.filter(v=>v.wait>4).length});

