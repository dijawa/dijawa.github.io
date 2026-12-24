import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { cutRing, drawNearby, home, inSceneMetres, originMoved, roaming, settle, shift } from '../src/origin.js';
import { ribbonGeometry } from '../src/ribbons.js';

const area=r=>{let s=0;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length;s+=r[i]*r[j+1]-r[j]*r[i+1];}return s/2;};

test('the map from Rangkasbitung to Cirebon keeps its origin',()=>{
  for(const v of [0,-65000,112636,205000,-229999,229999])assert.equal(home(v),0);
  for(const v of [230001,860000,-260000,980000])assert.ok(Math.abs(v-home(v))<=65536,'dekat titik asal '+v);
});

test('far geometry keeps millimetres',()=>{
  const lines=[{w:9,pts:[860000.123,-240000.456,860100.123,-240000.456]}],g=ribbonGeometry(lines,1,'major');
  const at=g.userData.home,p=g.attributes.position;
  assert.equal(at.x,home(860000));
  assert.equal(at.z,home(240000));
  let nearest=Infinity;
  for(let i=0;i<p.count;i++)nearest=Math.min(nearest,Math.abs(p.getX(i)+at.x-860100.123));
  assert.ok(nearest<.005,'selisih '+nearest);
  const near=[5,1,7];
  assert.deepEqual(settle(near),{x:0,z:0});
  assert.deepEqual(near,[5,1,7]);
});

test('moving instances are written from the origin of the first one',()=>{
  const mesh=roaming(new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial(),2)),m=new THREE.Matrix4();
  for(const x of [860000.017,12.5]){
    mesh.setMatrixAt(0,m.makeTranslation(x,1,240000.017));
    mesh.setMatrixAt(1,m.makeTranslation(x+3,1,240001));
    mesh.getMatrixAt(1,m);
    assert.ok(Math.abs(m.elements[12]+mesh.position.x-x-3)<.005);
    assert.ok(Math.abs(m.elements[14]+mesh.position.z-240001)<.005);
  }
});

test('an outline is cut where the origin changes and loses no land',()=>{
  const ring=[100000,-100000,900000,-100000,900000,-280000,500000,-200000,100000,-280000],parts=cutRing(ring);
  assert.ok(parts.length>6);
  assert.ok(Math.abs(parts.reduce((s,p)=>s+area(p),0)-area(ring))<1);
  for(const p of parts)for(const axis of [0,1]){
    const v=p.filter((_,i)=>i%2===axis),mid=(Math.min(...v)+Math.max(...v))/2;
    assert.ok(v.every(c=>Math.abs(c-home(mid))<=131072||!home(mid)));
  }
  const near=[0,0,200000,0,200000,-90000];
  assert.deepEqual(cutRing(near),[near]);
});

test('the picture is drawn near its origin and everything else stays in scene metres',()=>{
  const scene=new THREE.Scene(),mesh=new THREE.Mesh(),camera=new THREE.PerspectiveCamera();
  scene.add(mesh);
  mesh.position.set(860010,0,240000);camera.position.set(860000,5,240000);
  assert.ok(originMoved(camera.position));
  let relative;
  drawNearby(scene,camera,camera.position,()=>{
    scene.updateMatrixWorld();camera.updateMatrixWorld();
    relative=[mesh.matrixWorld.elements[12],camera.matrixWorld.elements[12]];
  });
  assert.ok(relative.every(v=>Math.abs(v)<65600));
  assert.equal(relative[0]-relative[1],10);
  assert.equal(camera.position.x,860000);
  assert.equal(camera.matrixWorld.elements[12],860000);
  inSceneMetres();
  assert.equal(mesh.matrixWorld.elements[12],860010);
  assert.equal(shift.value.x,home(860000));
  camera.position.set(100,5,100);
  drawNearby(scene,camera,camera.position,()=>{});
  assert.equal(shift.value.x,0);
});
