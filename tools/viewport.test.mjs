import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Viewport, mapBounds, commitInstances } from '../src/viewport.js';
import { partitionTile, selectParts } from '../src/details.js';

test('perspective, orthographic and height scale use current frame matrices',()=>{
  const view=new Viewport();
  const perspective=new THREE.PerspectiveCamera(60,1,1,100);
  const ortho=new THREE.OrthographicCamera(-4,4,4,-4,1,100);
  assert(view.sync(perspective,1,10,false,false));
  assert(view.visible(5,0,-10,.1));
  assert(!view.visible(0,0,10,1));
  assert(!view.sync(perspective,1,10,false,false));
  assert(view.sync(ortho,1,10,false,false));
  assert(!view.visible(5,0,-10,.1));
  assert(view.visible(0,3,-10,.1));
  view.sync(ortho,2,10,false,false);
  assert(!view.visible(0,3,-10,.1));
  assert(view.visible(0,3,-10,.1,false));
  ortho.position.x=10;
  view.sync(ortho,2,10,false,false);
  assert(view.visible(10,0,-10,.1));
  assert(!view.visible(0,0,-10,.1));
});

test('a tile crossing the edge is retained, released on exit and rebuilt on return',()=>{
  const view=new Viewport(),parent=new THREE.Group();
  const camera=new THREE.OrthographicCamera(-4,4,4,-4,1,100);
  let created=0,disposed=0;
  view.add(parent,mapBounds([3,10,20,15],2),()=>{
    const geometry=new THREE.BoxGeometry();
    geometry.addEventListener('dispose',()=>disposed++);
    created++;
    return new THREE.Mesh(geometry);
  });
  function move(x) {
    camera.position.x=x;
    view.sync(camera,1,10,false,false);
    view.update();
  }
  move(-10);
  assert.equal(created,0);
  move(0);
  move(1);
  assert.equal(created,1);
  move(-10);
  assert.equal(disposed,1);
  assert.equal(parent.children.length,0);
  move(0);
  assert.equal(created,2);
});

test('culling one instanced batch preserves shared geometry and material',()=>{
  const view=new Viewport(),parent=new THREE.Group();
  const geometry=new THREE.BoxGeometry(),material=new THREE.MeshBasicMaterial();
  const mesh=new THREE.InstancedMesh(geometry,material,3);
  for(const shared of [geometry,material])shared.addEventListener('dispose',()=>assert.fail('shared asset released'));
  let disposed=false;
  mesh.addEventListener('dispose',()=>disposed=true);
  const camera=new THREE.OrthographicCamera(-4,4,4,-4,1,100);
  view.add(parent,mapBounds([-1,4,1,5],1),()=>mesh);
  view.sync(camera,1,10,false,false);
  view.update();
  mesh.count=1;
  commitInstances(mesh);
  assert.equal(mesh.instanceMatrix.updateRanges[0].count,16);
  mesh.count=0;
  commitInstances(mesh);
  assert(!mesh.visible);
  camera.position.x=20;
  view.sync(camera,1,10,false,false);
  view.update();
  assert(disposed);
});

test('visible index ranges exclude off-screen blocks without cutting crossing triangles',()=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Int16BufferAttribute([
    300*48,0,0, 301*48,0,0, 300*48,64,0,
    -300*48,0,0, 0,0,0, 0,64,0
  ],3));
  g.setIndex([0,1,2,3,4,5]);
  const mesh=new THREE.Mesh(g,[]);
  partitionTile(g,new THREE.Vector3(0,0,-10));
  const view=new Viewport();
  view.sync(new THREE.OrthographicCamera(-4,4,4,-4,1,100),1,10,false,false);
  selectParts(mesh,view.world);
  assert.equal(g.groups.length,1);
  const {start,count}=g.groups[0];
  assert.deepEqual([...g.index.array.slice(start,start+count)],[3,4,5]);
});

test('a riding camera checks the city again only after a real move and never misses what is on screen',()=>{
  const view=new Viewport(),camera=new THREE.PerspectiveCamera(56,1.6,.3,900),exact=new Viewport();
  let checks=0;
  for(let i=0;i<300;i++){
    camera.position.set(i*.6,40+Math.sin(i/20)*3,-i*.2);
    camera.rotation.set(-.3,Math.sin(i/40)*.8,0,'YXZ');
    checks+=view.sync(camera,1,80,false,false,true);
    exact.sync(camera,1,80,false,false);
    for(let k=0;k<60;k++){
      const a=k*.7+i,x=camera.position.x+Math.cos(a)*k*14,z=camera.position.z+Math.sin(a)*k*14;
      if(exact.visible(x,2,z,1,false))assert(view.visible(x,2,z,1,false),'missing at step '+i);
    }
  }
  assert(checks>10&&checks<200,String(checks));
  assert(view.beyond(camera.position.x+500,camera.position.z,380));
  assert(!view.beyond(camera.position.x+300,camera.position.z,380));
  assert.equal(view.sync(camera,1,80,false,false),true);
  assert.equal(view.beyond(1e6,0,380),false);
});
