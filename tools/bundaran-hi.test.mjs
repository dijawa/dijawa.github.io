import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { EDGE, POOL, STEP, bowl, clearBasin, middle, roundabout } from '../src/models/bundaran-hi.js';

const scale=new THREE.Vector3(1,1,1),center=new THREE.Vector3(middle.x,0,middle.z);
// One triangle for each row: distance from the middle, height, colour.
function tile(rows){
  const pos=[],color=[];
  for(const [r,y,c] of rows)for(const d of [0,.4,.8]){pos.push(r,y,d);color.push(...c);}
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(color),3,true));
  g.setIndex(new THREE.BufferAttribute(Uint16Array.from(pos.keys()).slice(0,rows.length*3),1));
  return g;
}
const stone=[203,199,190],column=[209,202,185],bronze=[111,83,55];

test('the old floor goes, the monument, lamps and streets stay',()=>{
  const g=tile([[40,1.8,stone],[5,1.7,column],[3,2.1,bronze],[48.5,5.6,stone],[60,1.8,stone],[2,20,column]]);
  clearBasin(g,center,scale);
  assert.deepEqual([...g.index.array],[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]);
  const at=k=>[...g.attributes.color.array.slice(k*3,k*3+3)];
  assert.deepEqual(at(3),column);
  assert.notDeepEqual(at(15),column);
});

test('a tile elsewhere keeps everything',()=>{
  const g=tile([[40,1.8,stone]]);
  clearBasin(g,new THREE.Vector3(middle.x+768,0,middle.z),scale);
  assert.equal(g.index.count,3);
});

test('the arcs of water rise and fall within the pool',()=>{
  const path=bowl();
  assert.ok(path.every(([r,y])=>r>6.1&&r<POOL&&y>=1.4&&y<9));
  assert.ok(path.every(([r],i)=>!i||r>path[i-1][0]));
  assert.ok(Math.abs(path[0][1]-path.at(-1)[1])<1e-6);
});

test('the stone faces up and stays inside its edge',()=>{
  const [floor]=roundabout().children,{position,normal}=floor.geometry.attributes;
  let up=0;
  for(let i=0;i<position.count;i++){
    const r=Math.hypot(position.getX(i),position.getZ(i));
    assert.ok(r<=EDGE+1e-3&&r>=POOL-1e-3);
    if(r>POOL+1&&r<STEP-.1&&Math.abs(normal.getY(i))>.5)assert.ok(normal.getY(i)>0);
    if(normal.getY(i)>.9)up++;
  }
  assert.ok(up>1000);
});
