import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { encodeView, decodeView } from '../src/share.js';
import { cropFrame, shotRatio } from '../src/photo.js';
import { boxRing, inRing, extent, footprintIndex, blockAt, outlineGeometry } from '../src/footprints.js';
import { pickMover, reaction } from '../src/interact.js';
import { createBirds } from '../src/models/birds.js';

test('a link can hold every view from Banten to Banyuwangi and Madura',()=>{
  for(const [x,z,height] of [[190645,58130,2000],[860000,240000,120],[345000,110000,1130000],[-170000,70000,500]]){
    const back=decodeView(encodeView({x,y:0,z,height,bearing:0,elevation:40,minutes:500}));
    assert.ok(back&&Math.abs(back.x-x)<1&&Math.abs(back.z-z)<1&&back.height===height,x+','+z);
  }
});

test('a shared link restores the camera, clock and weather',()=>{
  const view={x:-884.2,y:12.5,z:-640.8,height:340,bearing:-48.3,elevation:35,minutes:461.7,weather:'rain'};
  const back=decodeView(encodeView(view));
  for(const k of ['x','y','z'])assert.ok(Math.abs(back[k]-view[k])<.12,k);
  assert.equal(back.height,340);
  assert.equal(back.bearing,311.7);
  assert.equal(back.minutes,461);
  assert.equal(back.weather,'rain');
  assert.equal(decodeView(encodeView({...view,weather:'auto'})).weather,undefined);
});

test('damaged or hostile links are ignored',()=>{
  for(const s of ['','#','#lihat=','#lihat=1,2,3','#lihat=-6.2,106.8,0,340,48,','#lihat=-6.2,106.8,0,NaN,48,35',
    '#lihat=51,0,0,340,48,35','#lihat=-6.2,106.8,0,1e99,48,35','#lihat=-6.2,106.8,0,340,48,-20'])assert.equal(decodeView(s),null,s);
  const odd=decodeView('#lihat=-6.2,106.8,0,340,48,35&jam=2561&cuaca="><script>');
  assert.ok(odd);
  assert.equal(odd.minutes,undefined);
  assert.equal(odd.weather,undefined);
});

test('photo crops stay centred inside the screen and keep their shape',()=>{
  for(const [w,h] of [[1440,900],[390,844]])for(const r of [1,.8,.5625]){
    const f=cropFrame(w,h,r);
    assert.ok(Math.abs(f.w/f.h-r)<1e-9&&f.w<=w+1e-9&&f.h<=h+1e-9);
    assert.ok(Math.abs(f.x*2+f.w-w)<1e-9);
  }
  // The controls cover the bottom 200 pixels.
  const raised=cropFrame(390,844,1,200);
  assert.ok(raised.y>=0&&raised.y+raised.h<=644);
  assert.equal(cropFrame(390,664,.5625,200).y,0);
  assert.deepEqual(cropFrame(390,844,0),{x:0,y:0,w:390,h:844});
  assert.equal(shotRatio({w:390,h:844},1.5,3),2160/844);
  assert.equal(shotRatio({w:200,h:200},1.5,3),3);
});

test('taps find the building under the finger, and the tower on a podium',()=>{
  const at=footprintIndex([{h:12,rings:[[0,0,60,0,60,40,0,40]]},{h:90,rings:[[10,10,30,10,30,30,10,30]]}]);
  assert.equal(at(50,-20).h,12);
  assert.equal(at(20,-20).h,90);
  assert.equal(at(20,20),null);
  const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial(),1);
  mesh.position.set(1000,0,-500);
  mesh.setMatrixAt(0,new THREE.Matrix4().makeRotationY(.5).scale(new THREE.Vector3(30,20,10)).setPosition(5,0,7));
  const b=blockAt([mesh],1005,-493);
  assert.equal(Math.round(b.h),20);
  const expected=boxRing(1005,-493,.5,15,5);
  b.ring.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<1e-3));
  const c=Math.cos(.5),s=Math.sin(.5);
  assert.ok(blockAt([mesh],1005+14*c,-493-14*s));
  assert.ok(inRing(expected,1005+14*c,-493-14*s));
  assert.equal(blockAt([mesh],1005+14*c,-493+14*s),null);
});

test('the outline surrounds the walls and has finite vertices',()=>{
  const ring=boxRing(100,-200,.3,20,12),geo=outlineGeometry(ring,30);
  geo.computeBoundingBox();
  const e=extent(ring),{min,max}=geo.boundingBox;
  assert.ok(max.x>e.x&&max.x-min.x>extent(ring).span);
  assert.ok(max.y>30&&max.y<33);
  assert.ok(geo.attributes.position.array.every(Number.isFinite));
  assert.ok(Math.max(...geo.index.array)<geo.attributes.position.count);
});

test('moving objects answer in their own voice, unless a wall hides them',()=>{
  assert.equal(reaction('motoOjol').sound,'moto');
  assert.equal(reaction('motor').sound,'moto');
  assert.equal(reaction('mobil').sound,'car');
  assert.equal(reaction('truckFire').sound,'siren');
  assert.equal(reaction('busSingle').sound,'bus');
  assert.ok(reaction('Pejalan kaki').person);
  const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial(),2);
  mesh.name='mpv';
  mesh.setMatrixAt(0,new THREE.Matrix4().setPosition(10,0,0));
  mesh.setMatrixAt(1,new THREE.Matrix4().setPosition(40,0,0));
  const project=p=>({x:p.x,y:0,distance:100});
  assert.equal(pickMover([mesh],project,38,0,1,10,Infinity).x,40);
  assert.equal(pickMover([mesh],project,200,0,1,10,Infinity),null);
  assert.equal(pickMover([mesh],project,38,0,1,10,90),null);
});

test('startled birds leave and clean up after themselves',()=>{
  const birds=createBirds(new THREE.Group());
  birds.scare(new THREE.Vector3(5,8,5),200);
  for(let i=0;i<30;i++)birds.update(1/30);
  assert.equal(birds.mesh.count,14);
  assert.ok(birds.mesh.instanceMatrix.array.every(Number.isFinite));
  for(let i=0;i<160;i++)birds.update(1/30);
  assert.equal(birds.mesh.count,0);
  assert.equal(birds.mesh.visible,false);
});
