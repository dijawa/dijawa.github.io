import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { gbkLanes } from '../src/gbk.js';
import { CLIP_JOG } from '../src/models/human-rig-bat.js';
import { Viewport } from '../src/viewport.js';
import { categories } from '../src/places.js';
import { activity, createPedestrians } from '../src/pedestrians.js';

const [places,routes] = JSON.parse(gunzipSync(readFileSync(new URL('../data/places.bin.gz',import.meta.url))));

test('named DKI locations and local walking routes have valid coordinates and categories',()=>{
  const names = new Set();
  for (const [name,x,z,kind,rank,y] of places) {
    assert.ok(categories[kind] && name.trim() && [1,2,3].includes(rank));
    assert.ok([x,z,y].every(Number.isFinite) && y>0);
    const id = [name,x,z].join('/');
    assert(!names.has(id));
    names.add(id);
  }
  for (const kind of ['office','mall','station','apartments','hotel','market']) {
    assert(places.filter(p=>p[3]===kind).length>20,kind);
    if(kind!=='apartments') assert(routes.some(r=>r[0]===kind),kind);
  }
  for (const [kind,x,z,a,b,...rest] of routes) {
    assert(categories[kind] && !rest.length);
    const length = Math.hypot(a-x,b-z);
    assert(length>13 && length<105);
  }
});

test('simulation peaks depend on venue, time and day',()=>{
  assert(activity('market',7,'work')>activity('market',19,'work'));
  assert(activity('mall',19,'work')>activity('mall',7,'work'));
  assert(activity('office',8,'work')>activity('office',8,'cfd'));
  assert(activity('monas',9,'cfd')>activity('monas',9,'work'));
});

test('walkers move, stay in view, respond to weather and disappear at zero density or distant zoom',()=>{
  const world = new THREE.Group(), view = new Viewport();
  const camera = new THREE.OrthographicCamera(-85,85,85,-85,1,1000);
  camera.position.set(-884,300,-640);
  camera.lookAt(-884,0,-640);
  const update = createPedestrians(world,routes);
  function frame(density=1,weather='sun',height=170) {
    const changed = view.sync(camera,1,height,false,false);
    update(view,changed,.1,7,'work',weather,density);
    return world.getObjectByName('Pejalan kaki');
  }
  const mesh = frame();
  const count = mesh.count;
  assert(count>100 && count<=720);
  const prev = mesh.instanceMatrix.array.slice();
  assert.notDeepEqual(frame().instanceMatrix.array,prev);
  const p = new THREE.Vector3();
  for(let i=0;i<mesh.count;i++){
    p.fromArray(mesh.instanceMatrix.array,i*16+12);
    assert(view.visible(p.x,p.y+1,p.z,1.3,false));
  }
  assert(frame(1,'storm').count<count);
  const far = mesh.geometry;
  const near = frame(1,'sun',30).geometry;
  assert(near.index.count > far.index.count);
  for (const name of ['aAnim0','aAnim1','aMeta']) {
    assert.equal(near.getAttribute(name),far.getAttribute(name));
  }
  assert.equal(frame().geometry,far);
  assert.equal(frame(0).visible,false);
  assert.equal(frame().count,count);
  assert.equal(frame(1,'sun',4000).visible,false);
  camera.position.x+=300000;
  assert.equal(frame().visible,false);
});
test('GBK routes stay on the oval and athletics track with continuous lap transitions',()=>{
  const loops = gbkLanes();
  assert(loops.some(l=>l.length>900) && loops.some(l=>l.length<450));
  const a={}, b={};
  for (const lane of loops) {
    for (let i=0;i<=200;i++) {
      const d=lane.length*i/200;
      lane.sample(d,a);
      lane.sample(d+.2,b);
      const c=Math.cos(.0379), s=Math.sin(.0379);
      const x=(a.x-lane.x)*c+(a.z-lane.z)*s;
      const z=(a.z-lane.z)*c-(a.x-lane.x)*s;
      if (lane.length>900) {
        assert(Math.hypot(x/137.8,z/164.96)>1 && Math.hypot(x/151.15,z/180.9)<1);
      } else {
        const r=Math.hypot(x,Math.max(0,Math.abs(z)-42.2));
        assert(r>36.5 && r<46.3);
      }
      assert(Math.abs((b.x-a.x)*a.dx+(b.z-a.z)*a.dz-.2)<.002);
    }
    lane.sample(lane.length-.1,a);
    lane.sample(.1,b);
    assert(Math.hypot(b.x-a.x,b.z-a.z)<.202);
    assert(a.dx*b.dx+a.dz*b.dz>.999);
  }
});

test('GBK runners jog, peak in the morning and evening and follow rendering and density controls',()=>{
  const world = new THREE.Group(), view = new Viewport();
  const camera = new THREE.OrthographicCamera(-230,230,230,-230,1,1000);
  camera.position.set(-3601,300,4134);
  camera.lookAt(-3601,0,4134);
  const update = createPedestrians(world,[]);
  function frame(hour=7,density=1,weather='sun',eco=false) {
    update(view,view.sync(camera,1,400,eco,false),.1,hour,'work',weather,density);
    return world.getObjectByName('Pejalan kaki');
  }
  const mesh=frame(), count=mesh.count;
  assert(count>200);
  for(let i=0;i<count;i++) assert.equal(mesh.geometry.getAttribute('aAnim0').getX(i),CLIP_JOG);
  const prev=mesh.instanceMatrix.array.slice();
  assert.notDeepEqual(frame().instanceMatrix.array,prev);
  const noon=frame(12).count;
  assert(noon<count && frame(17.5).count>noon);
  assert(frame(7,1,'storm').count<count);
  assert.equal(frame(7,0).count,0);
  assert.equal(frame().count,count);
  assert.equal(frame(7,1,'sun',true).count,0);
  view.phone=true;
  frame();
  const mobileCount=frame(7,1,'sun',true).count;
  assert(mobileCount>0 && mobileCount<=170);
  camera.position.x+=2000;
  assert.equal(frame().count,0);
});
