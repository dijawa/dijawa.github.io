import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { addFlyovers, deckGeometry, deckHeight, regionalDeck } from '../src/flyovers.js';
import { createTraffic } from '../src/traffic.js';
import { Viewport } from '../src/viewport.js';
import { restoreGrades } from '../src/metro.js';

function read(file) {
  return gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
}
function unpack(file) {
  const bytes=read(file);
  return JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE(0)));
}
const grades=restoreGrades(JSON.parse(read('data/grades.bin.gz')));
test('grade deltas restore sparse road indices and keep pier clearances in metres',()=>{
  const profiles={3:[-2,0,[0,7.2,90.07,0],[23,31]],10:[1,1,[0,0,130.04,7.2]]};
  const data=restoreGrades({old:profiles,new:[[3,-2,0,[0,720,9007,0],[23,31]],[7,1,1,[0,0,13004,720]]]});
  assert.deepEqual(data.new,profiles);
  assert.deepEqual(data.old,profiles);
});

const tile=id=>unpack('assets/metro/metro-'+id+'.bin.gz');

test('regional road profiles match tile geometry and share heights at endpoints',()=>{
  const ids=new Set(unpack('data/metro.bin.gz').tiles.map(t=>t.id));
  const endpoints=new Map();
  let raised=0,lowered=0;
  for(const [id,profiles] of Object.entries(grades)) {
    assert(ids.has(id),id);
    const {roads}=tile(id);
    for(const [i,profile] of Object.entries(profiles)) {
      const [cls,pts]=roads[i];
      const label=id+'/'+i;
      assert(cls<7,label);
      const {sections,lanes}=regionalDeck(pts,profile);
      assert(sections.length>=2,label);
      if(profile[1])assert.equal(lanes,0);
      let length=0;
      for(const [j,p] of sections.entries()) {
        assert(p.every(Number.isFinite) && Math.hypot(p[3],p[4])>0,label);
        if(!j)continue;
        const a=sections[j-1],d=Math.hypot(p[0]-a[0],p[1]-a[1]);
        length+=d;
        assert(d>0 && Math.abs(p[2]-a[2])<=.131*d+.012,label);
      }
      assert(Math.abs(length-profile[2].at(-2))<.01,label);
      for(const [x,n,h] of [sections[0],sections.at(-1)]) {
        const key=x+','+n;
        if(endpoints.has(key))assert(Math.abs(h-endpoints.get(key))<.01,label);
        endpoints.set(key,h);
      }
      if(sections.some(p=>p[2]>0))raised++;
      if(sections.some(p=>p[2]<0))lowered++;
    }
  }
  assert(raised>10000 && lowered>600);
});

test('mapped crossings include all eight regional jurisdictions and two levels at Serpong',()=>{
  for(const [id,i,height] of [
    ['13052-8492',1242,5], // Kota Bogor
    ['13049-8487',851,5],  // Kab. Bogor
    ['13053-8483',1974,5], // Depok
    ['13061-8476',1751,5], // Kota Bekasi
    ['13068-8478',811,5],  // Kab. Bekasi
    ['13045-8474',1290,4], // Kota Tangerang
    ['13035-8469',219,5],  // Kab. Tangerang
    ['13049-8478',1934,5], // Tangerang Selatan
    ['13048-8479',2273,6],['13048-8479',2281,13],
    ['13046-8479',1266,5]  // Rawa Buntu over the KRL tracks
  ]) {
    const {sections}=regionalDeck(tile(id).roads[i][1],grades[id][i]);
    assert(sections.every(p=>p[2]>=height),id+'/'+i);
  }
});

test('the road below the Rawa Buntu railway has retaining walls, a ground opening and traffic',()=>{
  const id='13047-8479',i=1443;
  const deck=regionalDeck(tile(id).roads[i][1],grades[id][i]);
  const world=new THREE.Group(), view=new Viewport();
  const target=new THREE.Vector3(-17040,0,14410);
  const camera=new THREE.OrthographicCamera(-120,120,120,-120,1,1000);
  camera.position.copy(target).setY(400);
  camera.lookAt(target);
  view.sync(camera,2,240,false,true);
  addFlyovers(world,view,[deck]);
  view.update();
  const mesh=world.children[0];
  assert(mesh.children[0].material.stencilWrite);
  assert.equal(mesh.children[0].material.colorWrite,false);
  mesh.geometry.computeBoundingBox();
  assert(mesh.geometry.boundingBox.min.y<-4);
  assert(mesh.geometry.boundingBox.max.y>=1.19);
  const traffic=createTraffic(world,[],null,[]);
  const detach=traffic.addRoads(id,[],[deck]);
  const update=()=>traffic.update(view,false,target,0,1,8,'work',1,{update(){}});
  assert(update()>0);
  const ys=[];
  for(const o of world.children)if(o.isInstancedMesh)
    for(let j=0;j<o.count;j++)ys.push(o.instanceMatrix.array[16*j+13]);
  assert(Math.min(...ys)<-4 && Math.max(...ys)>1);
  assert.equal(deckHeight(-5.7,1),deckHeight(-5.7,3));
  detach();
  assert.equal(update(),0);
});

test('bridge supports stay clear of a lower crossing',()=>{
  const bridge=regionalDeck([0,0,100,0],[2,0,[0,7,100,7],[15,45]]);
  const geo=deckGeometry([bridge]);
  const pos=geo.attributes.position;
  const bases=[];
  for(let i=0;i<pos.count;i++)if(pos.getY(i)===0)bases.push(pos.getX(i));
  assert(bases.length && bases.every(x=>x>44));
});
