import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile, partitionTile, selectParts, tileScale, lightenTile } from '../src/details.js';
import { Viewport, QuickFrustum } from '../src/viewport.js';
import { frameQueue, frameShare } from '../src/performance.js';

await MeshoptDecoder.ready;

test('a tile answers taps the same after its arrays are gone',()=>{
  const raw=gunzipSync(readFileSync('assets/landmarks/b-1_-1.bin.gz'));
  const buffer=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),center=new THREE.Vector3(5000,0,5000);
  const make=()=>{
    const geometry=decodeTile(buffer,true);
    partitionTile(geometry,center);
    const mesh=new THREE.Mesh(geometry,[new THREE.MeshBasicMaterial()]),parent=new THREE.Group();
    parent.scale.y=1.4;parent.add(mesh);
    mesh.position.copy(center);mesh.scale.copy(tileScale);
    selectParts(mesh,{intersectsBox:()=>true});
    parent.updateMatrixWorld(true);
    return mesh;
  };
  const full=make(),light=make();
  lightenTile(light,buffer,true,center,()=>0);
  const {geometry}=light;
  for(const a of [geometry.index,...Object.values(geometry.attributes)]){
    a.onUploadCallback();
    assert.equal(a.array,null);
  }
  let hits=0;
  for(let i=0;i<60;i++){
    const from=new THREE.Vector3(4700+i*10,600,5300),to=new THREE.Vector3(4650+(i*83)%700,0,4650+(i*47)%700);
    const ray=new THREE.Raycaster(from,to.sub(from).normalize());
    const [a]=ray.intersectObject(full),[b]=ray.intersectObject(light);
    assert.equal(!!a,!!b);
    if(!a)continue;
    hits++;
    assert.ok(a.point.distanceTo(b.point)<1e-6);
    assert.equal(b.object,light);
  }
  assert.ok(hits>5,String(hits));
});

test('the quick box test agrees with Three.js',()=>{
  const camera=new THREE.PerspectiveCamera(35,1.6,10,5000);
  camera.position.set(300,400,500);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const matrix=new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const quick=new QuickFrustum().setFromProjectionMatrix(matrix),slow=new THREE.Frustum().setFromProjectionMatrix(matrix);
  let seen=0;
  for(let i=0;i<3000;i++){
    const min=new THREE.Vector3((i*137)%4000-2000,(i*31)%300-100,(i*271)%4000-2000);
    const box=new THREE.Box3(min,min.clone().addScalar(1+i%200));
    assert.equal(quick.intersectsBox(box),slow.intersectsBox(box));
    seen+=quick.intersectsBox(box);
  }
  assert.ok(seen>50&&seen<2900);
});

test('new layers past the time limit follow in later frames',()=>{
  const view=new Viewport(),parent=new THREE.Group(),all={intersectsBox:()=>true};
  for(let i=0;i<4;i++)view.add(parent,new THREE.Box3(),()=>new THREE.Group());
  const frame={world:all,tall:all};
  for(let made=1;made<=4;made++){
    assert.equal(view.update(frame,-Infinity),true);
    assert.equal(parent.children.length,made);
    assert.equal(view.waiting,made<4);
  }
  assert.equal(view.update(frame,-Infinity),false);
});

test('queued work is divided over frames, also after an error',async()=>{
  const frames=[];
  let now=0;
  const later=frameQueue(f=>frames.push(f),()=>now),log=[];
  const jobs=[1,2,3,4].map(n=>later(()=>{now+=5;log.push(n);if(n===2)throw Error('x');return n;}));
  const failed=assert.rejects(jobs[1]);
  assert.equal(frames.length,1);
  frames.shift()();
  assert.deepEqual(log,[1,2]);
  frames.shift()();
  assert.deepEqual(log,[1,2,3,4]);
  assert.equal(frames.length,0);
  await failed;
  assert.equal(await jobs[3],4);
  assert.equal(frameShare(16),8);
  assert.equal(frameShare(200),80);
});

test('the canvas has no unused samples and a lost context loads the view again',()=>{
  const main=readFileSync('src/main.js','utf8');
  assert.match(main,/antialias:false, depth:phone, stencil:phone/);
  assert.match(main,/webglcontextrestored/);
});
