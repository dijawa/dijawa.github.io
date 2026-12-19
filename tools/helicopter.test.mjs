import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as THREE from 'three';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {decodeJakpus,ll,monasView} from '../src/jakpus.js';
import {decodeTile,tileScale} from '../src/details.js';
import {createHelicopter,flightPose,hover,pad,shutdown,touchdown} from '../src/models/helicopter.js';

test('Monas flyover starts in frame on landscape and portrait displays',()=>{
  const {center:[x,n],height,bearing,elevation,fov,aspect}=monasView;
  const target=new THREE.Vector3(x,0,-n);
  for(const ratio of [16/9,9/19]){
    const camera=new THREE.PerspectiveCamera(fov,ratio,1,40000);
    const distance=height*Math.max(1,aspect/ratio)/(2*Math.tan(fov*Math.PI/360));
    camera.position.setFromSphericalCoords(distance,(90-elevation)*Math.PI/180,bearing*Math.PI/180).add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    for(let t=0;t<12;t+=.5){
      const p=flightPose(t).position.project(camera);
      assert(Math.abs(p.x)<.75&&Math.abs(p.y)<.75&&Math.abs(p.z)<1);
    }
  }
  const p=flightPose(7.4).position;
  assert(Math.hypot(p.x+884,p.z+640)<5&&p.y>170);
});

test('helicopter clears the towers and approaches the roof used in both detail levels',async()=>{
  const unpack=file=>gunzipSync(readFileSync(new URL('../'+file+'.bin.gz',import.meta.url)));
  const building=decodeJakpus(unpack('data/jakpus')).buildings[pad.building];
  assert.equal(building.h,pad.roof);
  const [east,north]=ll(106.82752125,-6.1836195);
  await MeshoptDecoder.ready;
  // Bin the high points of the detailed skyline spanning Thamrin and HI.
  const heights=new Map();
  for(const tile of [1,2]){
    const buffer=new Uint8Array(unpack('assets/landmarks/m-1_'+tile)).buffer;
    const geo=decodeTile(buffer,false),pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const y=pos.getY(i)*tileScale.y;
      if(y<150)continue;
      const x=east-768+pos.getX(i)*tileScale.x;
      const z=-north+tile*768+pos.getZ(i)*tileScale.z;
      const key=Math.floor(x/8)*10000+Math.floor(z/8);
      heights.set(key,Math.max(heights.get(key)||0,y));
    }
    geo.dispose();
  }
  let previous=flightPose(0).position,roof=0;
  for(let t=.1;t<=hover;t+=.1){
    const {position:p,yaw,bank,pitch}=flightPose(t);
    assert([yaw,bank,pitch].every(Number.isFinite));
    assert(p.distanceTo(previous)<4.4);
    previous=p;
    roof=0;
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      const key=(Math.floor(p.x/8)+i)*10000+Math.floor(p.z/8)+j;
      roof=Math.max(roof,heights.get(key)||0);
    }
    assert(p.y>roof+15);
  }
  assert(roof>=pad.roof&&roof<pad.deck);
});

test('vertical descent, skid contact, rotor stop, parked state and replay',()=>{
  const world=new THREE.Group(),tall=new THREE.Group();
  const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})});
  globalThis.document={createElement:()=>({getContext:()=>ctx})};
  let helicopter;
  try{helicopter=createHelicopter(world,tall,new THREE.Texture());}
  finally{delete globalThis.document;}
  const craft=world.children[0],main=craft.children[1],tail=craft.children[3];
  helicopter.update(hover);
  const hoverY=craft.position.y;
  helicopter.update(touchdown-hover);
  assert(hoverY>craft.position.y+10);
  assert(Math.hypot(craft.position.x-pad.x,craft.position.z-pad.z)<.001);
  assert(!helicopter.ended);
  helicopter.update(shutdown-touchdown);
  const angles=[main.rotation.y,tail.rotation.z];
  assert(helicopter.ended);
  for(const scale of [1,1.7,3]){
    tall.scale.y=scale;
    helicopter.update(200);
    world.updateMatrixWorld();
    const bounds=new THREE.Box3().setFromObject(craft.children[0],true);
    assert(Math.abs(bounds.min.y-pad.deck*scale)<.001);
    assert.deepEqual([main.rotation.y,tail.rotation.z],angles);
  }
  helicopter.replay(true);
  assert(!helicopter.ended&&craft.position.z>1100);
  helicopter.replay();
  assert.equal(craft.position.z,-775);
});
