import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { setupEvents } from '../src/events.js';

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
  const events = setupEvents(scene, (lon,lat) => new THREE.Vector3(lon,0,lat), p => { target = p; });
  const rows = [...containers.demoSites.children, ...containers.otherSites.children];
  assert.equal(rows.length, 6);
  assert.equal(events.active.size, 0);
  const meshes = [];
  for (const {children: [toggle, focus]} of rows) {
    toggle.onclick();
    focus.onclick();
    const mesh = scene.children.at(-1);
    assert.ok(mesh.position.equals(target));
    assert.ok(mesh.isInstancedMesh && mesh.count <= mesh.instanceMatrix.count);
    meshes.push(mesh);
  }
  assert.equal(new Set(meshes).size, 6);
  assert.equal(new Set(meshes.map(mesh => mesh.count)).size, 4);
  const camera = new THREE.OrthographicCamera(-100,100,100,-100,1,300);
  camera.position.set(106.8,100,0);
  camera.lookAt(106.8,0,0);
  camera.updateMatrixWorld();
  events.update(camera);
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
  rows[0].children[0].onclick();
  assert.equal(scene.children[0], meshes[0]);
});
