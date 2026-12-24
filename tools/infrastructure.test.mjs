import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { Viewport, release } from '../src/viewport.js';
import { prepareNetwork, samplePath, elevation } from '../src/transit.js';
import { timetable, tripPosition } from '../src/timetable.js';
import { gateOpening, infrastructure, lotIndex } from '../src/infrastructure.js';
import { streets, catenary, motorwayEdges } from '../src/models/utilities.js';
import { regionalDeck } from '../src/flyovers.js';
import { clipYard } from '../src/dki.js';

const read=file=>JSON.parse(gunzipSync(readFileSync(new URL('../data/'+file+'.bin.gz',import.meta.url))));
const data={...read('infrastructure'),dining:read('dining'),fuel:read('fuel')},network=prepareNetwork(read('transit'));
const world=new THREE.Group(),view=new Viewport(),jumps=new Map();
const controls=infrastructure(data,world,view,network,jumps);
const schedule=timetable(network.routes);
function runs(t){
  const active=[];
  schedule(t,['weekday','weekday'],(run,time)=>{
    if(run.route.mode!=='krl')return;
    tripPosition(run,time,run);
    active.push({...run,cars:Array(8),spacing:20.5});
  });
  return active;
}
function focus(id,height=100,eco=false){
  const {view:[x,z]}=jumps.get(id);
  const camera=new THREE.PerspectiveCamera(30,1,1,3000);
  camera.position.set(x,160,z+105);
  camera.lookAt(x,0,z);
  view.sync(camera,1,height,eco,true);
  view.update();
  return [x,-z];
}

test('infrastructure covers the six urban centres and spans both carriageways on divided roads',()=>{
  for(const [x,n] of [[0,0],[-4000,-46000],[-1000,-23000],[-23000,0],[-14000,-12000],[18000,-6500]]){
    for(const key of ['toll','lots','sign','cross','signals','power'])
      assert(data[key].some(([u,v])=>Math.hypot(x-u,n-v)<7500),key);
  }
  const [x,z]=jumps.get('jpo').view;
  const bridge=data.jpo.find(row=>row[0]===x&&row[1]===-z);
  assert(bridge[3]>28);
});

test('every crossing is tied to a nearby ground-level service, including shared traces',()=>{
  assert(data.cross.length>100);
  for(const [x,n,,,offset,refs] of data.cross){
    assert(refs.length>0 && offset>=7);
    for(const [id,k,at] of refs){
      const route=network.routes.find(r=>r.id===id);
      const path=route.paths[k],p=samplePath(path,path.move?.(at)??at,{});
      assert(Math.hypot(p.x-x,p.n-n)<8.2,id);
      assert(elevation(route,x,n)<2,id);
    }
  }
});

test('approach, last car, opposing train and clock seek all determine barrier position',()=>{
  const path={},refs=[[path,500]];
  const train=(distance,dir=1)=>({distance,dir,path,cars:Array(8),spacing:20.5});
  assert.equal(gateOpening(refs,[train(100)]),1);
  assert.equal(gateOpening(refs,[train(273)]),.5);
  assert.equal(gateOpening(refs,[train(500)]),0);
  assert.equal(gateOpening(refs,[train(590)]),0);
  assert.equal(gateOpening(refs,[train(650),train(600,-1)]),0);
  assert.equal(gateOpening(refs,[train(650)]),1);
  assert.equal(gateOpening(refs,[train(727,-1)]),.5);
  assert.equal(gateOpening(refs,[]),1);
});

test('scheduled KRL 1634F and 1645 block both approaches, leave elevated traffic alone, then reopen',()=>{
  const [x,n]=focus('gateRail');
  const [,,angle,,offset]=data.cross.find(p=>p[0]===x&&p[1]===n);
  const u=Math.cos(angle),v=Math.sin(angle);
  const at=(d,y=1.2,sign=1)=>controls.vehicle(x-d*u*sign,n-d*v*sign,u*sign,v*sign,y);
  for(const t of [27709,28091]){
    controls.begin(t,runs(t));
    assert.equal(at(0),false);
    assert(at(offset+4).stopped && at(offset+4,1.2,-1).stopped);
    assert.equal(at(0,9),undefined);
    controls.begin(t+35,runs(t+35));
    assert.equal(at(0),undefined);
  }
  focus('gateRail',5000);
  assert.equal(world.children.length,0);
});

test('toll gates respond independently and close again after traffic leaves',()=>{
  const [x,n]=focus('gateTol');
  const [,,a,count,pitch]=data.toll.find(r=>r[0]===x&&r[1]===n);
  const group=world.children.find(o=>o.position.x===x&&o.position.z===-n);
  const pivots=group.children.slice(0,count);
  controls.end(1);
  controls.vehicle(x-Math.sin(a)*pitch,n+Math.cos(a)*pitch,Math.cos(a),Math.sin(a),1.2);
  controls.end(.1);
  assert(Math.abs(pivots[0].rotation.x)>1.3);
  assert.equal(Math.abs(pivots[1].rotation.x),0);
  controls.end(1);controls.end(1);
  assert.equal(Math.abs(pivots[0].rotation.x),0);
});

test('a signal changes from green to red and stops only the incoming direction',()=>{
  const [x,n]=focus('apill');
  const [u,v,a]=data.signals.find(row=>row[0]===x&&row[1]===n)[2][0];
  const dx=Math.cos(a),dn=Math.sin(a);
  const approach=sign=>controls.vehicle(u+dx*4.5,v+dn*4.5,sign*dx,sign*dn,1.2);
  const start=56-Math.floor(Math.abs(x+n))%56;
  controls.begin(start,[]);
  assert.equal(approach(-1),undefined);
  controls.begin(start+28,[]);
  assert(approach(-1).stopped);
  assert.equal(approach(1),undefined);
});

test('the depot hides duplicate map rails but keeps both approaches and adjacent lines',()=>{
  const yard={x:0,z:0,angle:0};
  assert.deepEqual(clipYard([-280,0,300,0],yard),[[-280,0,-181,0],[181,0,300,0]]);
  assert.deepEqual(clipYard([-90,0,90,0],yard),[]);
  assert.deepEqual(clipYard([-90,45,90,45],yard),[[-90,45,90,45]]);
  const rotated=clipYard([0,-240,0,240],{...yard,angle:Math.PI/2});
  assert.equal(rotated.length,2);
  assert(Math.abs(rotated[0][3]+181)<1e-6);
});

test('new presets build finite geometry, release cells and preserve mobile close-ups',()=>{
  for(const id of ['gateRail','gateTol','apill','jpo','restArea','spbu-pertamina','spbu-shell','spbu-bp','spbu-vivo','spbu-gas','miniShop','sutet']){
    focus(id,135,true);
    assert(world.children.length,id);
    world.traverse(o=>{
      if(o.geometry)assert(o.geometry.attributes.position.array.every(Number.isFinite),id);
      if(o.instanceMatrix)assert(o.instanceMatrix.array.every(Number.isFinite),id);
    });
    focus(id,5000);
    assert.equal(world.children.length,0);
  }
  const occupied=lotIndex(data.lots);
  for(const [x,n] of data.lots)assert(occupied(x,n));
  assert(!occupied(0,99000));
});

test('overhead wire stays continuous across a crossing without piers in the roadway',()=>{
  const line={pts:[0,0,100,0],w:16,gaps:[[10,30]]};
  const group=catenary([line],()=>1.53,[{x:19,n:0,radius:13}]);
  const wire=group.children.find(o=>o.isLineSegments);
  assert.equal(wire.geometry.attributes.position.getX(0),0);
  assert.equal(wire.geometry.attributes.position.getX(wire.geometry.attributes.position.count-1),100);
  const deck=regionalDeck(line.pts,[3,0,[0,0,100,0]]);
  for(const g of [group,streets([line]),motorwayEdges([deck])]){
    const mesh=g.children.find(o=>o.isInstancedMesh);
    assert(mesh.count>0);
    if(g!==group)assert.equal(g.children.length,1);
    if(g===group)for(let i=0;i<mesh.count;i++)assert(mesh.instanceMatrix.array[i*16+12]>30);
    release(g);
  }
});

