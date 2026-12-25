import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { setupEvents, eventSites } from '../src/events.js';
import { eventScene, countdownText, newYearNumber } from '../src/models/event-scenes.js';
import { plans } from '../src/models/demo.js';
import { createFireworks } from '../src/models/fireworks.js';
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
    querySelector() { return null; }, insertAdjacentHTML() {},
    append(...nodes) { this.children.push(...nodes); },
    setAttribute() {},
    remove() { document.body.children = document.body.children.filter(node => node !== this); }
  };
}

test('simulated events have independent meshes, pins and camera targets', async t => {
  const containers = { demoSites: element(), otherSites: element(), eventMenu: { click() {} }, eventLabels: element() };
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
  assert.equal(rows.length, 19);
  assert.equal(events.active.size, 0);
  const meshes = [];
  for (const {children: [toggle, focus]} of rows) {
    if (meshes.length) toggle.onclick();
    // Lihat also enables an inactive event and never turns one off.
    focus.onclick();
    focus.onclick();
    await Promise.all([...events.active].map(site=>site.coming));
    const mesh = scene.children.at(-1);
    assert.ok(mesh.position.equals(target));
    const crowd=mesh.getObjectByName('Pejalan kaki');
    assert.ok(crowd.isInstancedMesh && crowd.count <= crowd.instanceMatrix.count);
    assert.ok(events.occupied(target.x,target.z));
    meshes.push(mesh);
  }
  assert.equal(new Set(meshes).size, 19);
  const camera = new THREE.OrthographicCamera(-150000,150000,150000,-150000,1,50000);
  camera.position.set(0,20000,0);
  camera.lookAt(0,0,0);
  const view=new Viewport();
  view.sync(camera,2,300000,false,false);
  events.update(camera,view,.1);
  for(const site of eventSites)assert.ok(events.occupied(site.x,site.z));
  assert.ok(meshes.every((m,i)=>!m.visible && Math.abs(m.position.y-(eventSites[i].road?eventSites[i].base:eventSites[i].base*2+.025))<.001));
  const pins = document.body.children;
  assert.equal(pins.length, 19);
  // Labels are off until the switch turns all of them on.
  assert.ok(pins.every(pin => pin.hidden));
  containers.eventLabels.onclick();
  events.update(camera,view,.1);
  assert.ok(pins.every(pin => !pin.hidden));
  assert.equal(new Set(pins.map(pin => pin.style.top)).size, 19);
  for (const i of [0,3,8,6,11,9,1,7,12,13,18,16,14,17,15,5,10,2,4]) {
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

test('the palace ceremony hoists the flag before the flypast and resets on the next march',()=>{
  const site=eventSites.find(s=>s.id==='august');
  assert.equal(site.location,'Istana Merdeka, Jakarta');
  assert.ok(Math.hypot(site.x+1208,site.z+1143)<5);
  const {group,update}=eventScene(site);
  const flag=group.getObjectByName('Merah Putih');
  const planes=group.getObjectByName('Lintas udara');
  const low=flag.position.y;
  assert.ok(!planes.visible);
  update(30);
  assert.ok(flag.position.y>low+12);
  update(35);
  assert.ok(planes.visible);
  update(62);
  assert.ok(!planes.visible);
  assert.equal(flag.position.y,low);
});

test('Jakarta birthday and Betawi food crowds use separate loops on all sides of Monas',()=>{
  for(const id of ['hut','betawi']){
    const site=eventSites.find(s=>s.id===id);
    assert.deepEqual([site.x,site.z,site.location],[-884,-640,'Monas']);
    const {group,update}=eventScene(site);
    const crowd=group.getObjectByName('Pejalan kaki'),matrix=new THREE.Matrix4();
    if(id==='betawi'){
      // Each stall has a seller, seven shoppers and two diners.
      assert.equal(crowd.count,72*10+216);
      update(1,true);
      assert.equal(crowd.count,72*6+216);
      update(2,false);
      assert.equal(crowd.count,72*10+216);
    }
    for(const t of [0,15,65]){
      update(t);
      const sides=new Set();
      for(let i=0;i<crowd.count;i++){
        crowd.getMatrixAt(i,matrix);
        const {x,z}=new THREE.Vector3().setFromMatrixPosition(matrix);
        const radius=Math.max(Math.abs(x),Math.abs(z));
        assert.ok(id==='hut'?radius>=34&&radius<=57:radius>=58&&radius<=68);
        sides.add(Math.abs(x)>Math.abs(z)?Math.sign(x):2*Math.sign(z));
      }
      assert.equal(sides.size,4);
    }
  }
});

test('crowds keep moving inside their footprints through full walking circuits',()=>{
  for(const config of eventSites){
    const site={...config,elapsed:0},{group,update}=eventScene(site);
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
      site.elapsed=t;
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

test('the crowd stays before the barricade and the police behind it, at every site',()=>{
  for(const site of eventSites.filter(s=>s.kind==='demo')){
    const {group,update,fleet}=eventScene(site),plan=plans[site.id];
    const crowd=group.getObjectByName('Pejalan kaki'),helmets=group.getObjectByName('Helm'),shields=group.getObjectByName('Tameng');
    assert.ok(crowd.count-helmets.count>420,site.name+' '+(crowd.count-helmets.count));
    assert.ok(shields.count>=20&&helmets.count>shields.count);
    const m=new THREE.Matrix4(),p=new THREE.Vector3(),read=(mesh,i)=>{mesh.getMatrixAt(i,m);return p.setFromMatrixPosition(m);};
    // Police sit at the front of the batch, so economy mode never drops them.
    for(let t=0;t<95;t+=1.7){
      update(t);
      for(let i=0;i<crowd.count;i++){
        read(crowd,i);
        assert.ok(Number.isFinite(p.x+p.y+p.z));
        if(p.x>plan.front[0]&&p.x<plan.front[1]&&i>=crowd.count*.6)assert.ok(p.z>plan.line,site.name);
      }
      for(let i=0;i<shields.count;i++)assert.ok(read(shields,i).z<plan.line+.2||Math.abs(p.x)>plan.front[1]);
    }
    update(3,true);
    assert.ok(crowd.count<helmets.count+crowd.instanceMatrix.count*.6&&crowd.count>helmets.count);
    for(const type of ['truck','cannon','armour','command'])assert.ok(plan.trucks.some(r=>r[0]===type),type);
    for(const type of ['patwal','ambulance','motoSport'])assert.ok(fleet.some(r=>r[0]===type),type);
    for(const [,x,z] of [...plan.trucks,...fleet])assert.ok(Math.abs(x)<=site.w+2&&Math.abs(z)<=(site.closure?.[1]??site.d)+9,site.name);
  }
});

test('the new year screen counts down with the clock of the diorama',()=>{
  assert.deepEqual(countdownText(1200,2027),['04:00:00','MENUJU 2027']);
  assert.deepEqual(countdownText(1440-15/60,2027),['00:15','MENUJU 2027']);
  assert.deepEqual(countdownText(1440-10/60,2027),['10','']);
  assert.deepEqual(countdownText(1439.999,2027),['1','']);
  assert.deepEqual(countdownText(0,2027),['2027','SELAMAT TAHUN BARU']);
  // Midnight in Jakarta is 17.00 UTC.
  assert.equal(newYearNumber(new Date('2026-12-31T16:59:00Z')),2027);
  assert.equal(newYearNumber(new Date('2026-12-31T17:01:00Z')),2027);
  assert.equal(newYearNumber(new Date('2027-02-01T05:00:00Z')),2028);
});

test('fireworks wait for the night, pause for the count and peak at midnight',()=>{
  const run=(from,seconds,night)=>{
    const show=createFireworks();
    let bursts=0;
    const launched=new Set();
    for(let t=0;t<seconds;t+=1/30){
      if(show.update(1/30,(from+t/60)%1440,night))bursts++;
      for(const v of show.shells)if(v.w>0){
        launched.add(v.w+','+v.x+','+v.z);
        // Never through the tower, never outside the park.
        assert.ok(Math.hypot(v.x,v.z)>60&&Math.hypot(v.x,v.z)<180&&v.y>100&&v.y<240);
      }
    }
    return {bursts,shells:launched.size};
  };
  assert.equal(run(720,30,0).shells,0);
  const evening=run(1200,40,1).shells,midnight=run(1,40,1).shells;
  assert.ok(evening>10&&midnight>evening*3,[evening,midnight].join());
  assert.equal(run(1440-9/60,8,1).shells,0);
  assert.ok(run(1440-1/60,2,1).shells>=8);
});
