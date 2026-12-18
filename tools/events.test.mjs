import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { setupEvents, eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { Viewport } from '../src/viewport.js';

function element() {
  const classes = new Set();
  return {
    children: [], style: { setProperty() {} }, offsetWidth: 150,
    classList: { toggle(key, value = !classes.has(key)) {
      if (value) classes.add(key);
      else classes.delete(key);
      return value;
    } },
    append(...nodes) { this.children.push(...nodes); },
    setAttribute() {},
    remove() { document.body.children = document.body.children.filter(node => node !== this); }
  };
}

test('simulated events have independent meshes, pins and camera targets', t => {
  const containers = { demoSites: element(), otherSites: element(), layers: { click() {} } };
  globalThis.document = { body: element(), getElementById: id => containers[id], createElement: element };
  globalThis.innerWidth = 375;
  globalThis.innerHeight = 720;
  t.after(() => {
    delete globalThis.document;
    delete globalThis.innerWidth;
    delete globalThis.innerHeight;
  });
  const scene = new THREE.Scene();
  let target;
  const events = setupEvents(scene, site => { target = site.point; });
  const rows = [...containers.demoSites.children, ...containers.otherSites.children];
  assert.equal(rows.length, 6);
  assert.equal(events.active.size, 0);
  const meshes = [];
  for (const {children: [toggle, focus]} of rows) {
    if (meshes.length) toggle.onclick();
    // Lihat also enables an inactive event and never turns one off.
    focus.onclick();
    focus.onclick();
    const mesh = scene.children.at(-1);
    assert.ok(mesh.position.equals(target));
    const crowd=mesh.getObjectByName('Pejalan kaki');
    assert.ok(crowd.isInstancedMesh && crowd.count <= crowd.instanceMatrix.count);
    assert.ok(events.occupied(target.x,target.z));
    meshes.push(mesh);
  }
  assert.equal(new Set(meshes).size, 6);
  const camera = new THREE.OrthographicCamera(-150000,150000,150000,-150000,1,50000);
  camera.position.set(0,20000,0);
  camera.lookAt(0,0,0);
  const view=new Viewport();
  view.sync(camera,2,300000,false,false);
  events.update(camera,view,.1);
  for(const site of eventSites)assert.ok(events.occupied(site.x,site.z));
  assert.ok(meshes.every((m,i)=>!m.visible && Math.abs(m.position.y-eventSites[i].base*2-.025)<.001));
  const pins = document.body.children;
  assert.equal(pins.length, 6);
  assert.ok(pins.every(pin => !pin.hidden));
  assert.equal(new Set(pins.map(pin => pin.style.top)).size, 6);
  for (const i of [0,3,1,5,2,4]) {
    rows[i].children[0].onclick();
    assert.ok(!scene.children.includes(meshes[i]));
    assert.ok(!document.body.children.includes(pins[i]));
    assert.equal(scene.children.length, events.active.size);
    assert.equal(document.body.children.length, events.active.size);
  }
  assert.equal(events.active.size, 0);
  assert.ok(!events.occupied(target.x,target.z));
  rows[0].children[0].onclick();
  assert.equal(scene.children[0], meshes[0]);
});

test('crowds keep moving inside their footprints through full walking circuits',()=>{
  for(const site of eventSites){
    const {group,update}=eventScene(site);
    const mesh=group.getObjectByName('Pejalan kaki');
    const m=new THREE.Matrix4(),v=new THREE.Vector3();
    const origins=Array.from({length:mesh.count},(_,i)=>{
      mesh.getMatrixAt(i,m);
      return new THREE.Vector3().setFromMatrixPosition(m);
    });
    const moving=new Set();
    const phase=mesh.geometry.attributes.aAnim0;
    const start=phase.array.slice();
    for(let t=.25;t<=50;t+=.25){
      update(t);
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,m);
        v.setFromMatrixPosition(m);
        assert.ok(Math.abs(v.x)<=site.w && Math.abs(v.z)<=site.d && v.y>=0,site.name);
        if(v.distanceTo(origins[i])>1)moving.add(i);
      }
    }
    assert.ok(moving.size>=8,site.name);
    assert.notDeepEqual(phase.array,start);
  }
});

test('Senayan demonstrators stay between the outer gate and the cycle lane',()=>{
  const site=eventSites.find(s=>s.id==='dpr');
  const {group,update}=eventScene(site);
  group.position.set(site.x,site.base,site.z);
  const crowd=group.getObjectByName('Pejalan kaki');
  const m=new THREE.Matrix4(),p=new THREE.Vector3();
  // Surveyed axes of the gate in the Jakarta tile. Positive depth faces the road.
  for(let t=0;t<50;t+=.5){
    update(t);
    for(let i=0;i<crowd.count;i++){
      crowd.getMatrixAt(i,m);
      group.localToWorld(p.setFromMatrixPosition(m));
      const dx=p.x+3560,dz=p.z-2958;
      const depth=.784*dx-.621*dz,along=-.621*dx-.784*dz;
      assert.ok(depth>11 && depth<20 && along>-19 && along<7);
    }
  }
});
