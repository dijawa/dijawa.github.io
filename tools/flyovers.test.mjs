import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { decodeFlyovers, deckGeometry, deckHeight, deckIndex, roadLevel } from '../src/flyovers.js';
import { createTraffic, deckLanes } from '../src/traffic.js';
import { elevation, prepareNetwork, samplePath } from '../src/transit.js';
import { Viewport } from '../src/viewport.js';

const read=name=>JSON.parse(gunzipSync(readFileSync(new URL('../data/'+name+'.bin.gz',import.meta.url))));
const paths=decodeFlyovers(read('flyovers'));

test('deck deltas retain centimetres and start from zero on each road',()=>{
  const packed=[{cm:[-120,355,0,245,-10, 43,-15,4,-2,7]},{cm:[10,20,30,40,50]}];
  const decoded=[{sections:[[-1.2,3.55,0,2.45,-.1],[-.77,3.4,.04,2.43,-.03]]},
    {sections:[[.1,.2,.3,.4,.5]]}];
  assert.deepEqual(decodeFlyovers(packed),decoded);
  assert.deepEqual(decodeFlyovers(decoded),decoded);
});

test('every mapped deck has continuous asphalt between both parapets',()=>{
  const areas=new Set();
  for(const path of paths) {
    const {lanes,sections,regional,busOnly}=path;
    assert(sections.length>=2 && Number.isInteger(lanes));
    if(busOnly)assert.equal(lanes,0);
    const geo=deckGeometry([path],1,false);
    const pos=geo.getAttribute('position');
    assert.equal(pos.count,sections.length*2);
    assert.equal(geo.index.count,(sections.length-1)*6);
    for(const [i,[x,n,h,dx,dn]] of sections.entries()) {
      assert(h>=0 && Math.hypot(dx,dn)>0);
      if(i)assert(Math.hypot(x-sections[i-1][0],n-sections[i-1][1])>0);
      for(let j=0;j<=1;j++) {
        const side=j*2-1;
        const point=new THREE.Vector3().fromBufferAttribute(pos,2*i+j);
        assert(point.distanceTo(new THREE.Vector3(x+dx*side,roadLevel+h,-n-dn*side))<.003);
      }
      if(!lanes || h<4)continue;
      if(regional && x>5000)areas.add('east');
      if(regional && n>4000)areas.add('north');
      if(regional && n< -10000)areas.add('south');
      if(regional && x< -7500)areas.add('west');
      if(Math.hypot(x+5170,n-1560)<50)areas.add('Grogol');
      if(Math.hypot(x+2510,n+4220)<200)areas.add('Semanggi');
      if(Math.hypot(x+3820,n-1670)<60)areas.add('Roxy');
    }
    geo.dispose();
  }
  assert.equal(areas.size,7);
});

test('all driveable paths have vehicle lanes within the deck, including bends and tapers',()=>{
  for(const path of paths) {
    const lanes=[...deckLanes(path)];
    assert.equal(lanes.length,path.lanes);
    if(!path.lanes)continue;
    assert.equal(new Set(lanes.map(l=>l.dir)).size,path.twoWay ? 2 : 1);
    for(const {p,heights} of lanes) {
      assert.equal(p.length,path.sections.length*2);
      path.sections.forEach(([x,n,h,dx,dn],i)=>{
        assert(Math.abs(heights[i]-h)<.001);
        assert(Math.hypot(p[2*i]-x,p[2*i+1]-n)<Math.hypot(dx,dn));
      });
    }
  }
});

test('only parallel base-map traffic is excluded at elevated crossings',()=>{
  const index=deckIndex([{sections:[[0,0,7,0,4],[8,0,7,0,4]]}]);
  assert(index(4,2,1,0));
  assert(index(4,2,-1,0));
  assert(!index(4,0,0,1));
  assert(!index(4,14,1,0));
  assert(index(4,6));
});

test('vehicles and their lights follow ramp height, direction and scale across traffic cells',()=>{
  const sections=Array.from({length:101},(_,i)=>[i*4,0,i*.1,0,4]);
  const view=new Viewport(), world=new THREE.Group(), target=new THREE.Vector3(200,0,0);
  const camera=new THREE.OrthographicCamera(-230,230,80,-80,1,1500);
  camera.position.set(200,400,0);camera.lookAt(target);
  const traffic=createTraffic(world,[],null,[],[{sections,lanes:2,twoWay:true}]);
  traffic.head.opacity=1;
  function frame(scale,density) {
    const changed=view.sync(camera,scale,160,true,true);
    return traffic.update(view,changed,target,.2,density,8,'work',1,{update(){}});
  }
  let last;
  for(const scale of [1,2.4,3]) {
    const count=frame(scale,.82);
    assert(count>60);
    const batches=world.children.filter(o=>o.isInstancedMesh && o.count);
    assert.equal(batches.reduce((sum,m)=>sum+m.count,0),count);
    const lights=world.children.find(o=>o.isPoints).geometry;
    assert.equal(lights.drawRange.count,count*2);
    // Lights follow road order, while close vehicles are grouped by model.
    const a=lights.attributes.position;
    const pairs=Array.from({length:count},(_,i)=>2*i);
    const matrix=new THREE.Matrix4(), dirs=new Set();
    for(const cars of batches)for(let i=0;i<cars.count;i++) {
      cars.getMatrixAt(i,matrix);
      const {elements:m}=matrix;
      // At either end of this lone deck the vehicles turn round.
      if(m[12]<14||m[12]>386)continue;
      const dir=Math.sign(m[0]);
      dirs.add(dir);
      assert.equal(m[14],-2*dir);
      assert.equal(Math.sign(m[1]),dir);
      assert(Math.abs(m[13]-deckHeight(m[12]/40,scale))<.001);
      const match=pairs.findIndex(j=>a.getZ(j)===m[14] && Math.abs((a.getX(j)+a.getX(j+1))/2-m[12])<.001);
      assert.notEqual(match,-1);
      const [j]=pairs.splice(match,1);
      assert(Math.abs((a.getY(j)+a.getY(j+1))/2-m[13]-.8)<.001);
      assert.equal(Math.sign(a.getY(j)-a.getY(j+1)),dir);
    }
    assert.equal(dirs.size,2);
    assert.notEqual(last,matrix.elements[12]);
    last=matrix.elements[12];
  }
  assert.equal(frame(1,0),0);
});

test('both TransJakarta 13 directions use the dedicated deck and retain ordered stops',()=>{
  const network=prepareNetwork(read('transit'),paths);
  const route=network.routes.find(r=>r.id==='tj:13');
  assert(route.deck.length>100);
  for(const path of route.paths) {
    let prev=-1;
    for(const [key,at] of path.calls) {
      const p=samplePath(path,at,{}), stop=network.stops[key];
      assert(Math.hypot(p.x-stop.x,p.n-stop.n)<50);
      assert(at>prev && at<=path.length+.1);
      prev=at;
    }
    const i=path.points.findIndex((x,j)=>j%2===0 && Math.abs(x+2400)<4);
    assert(i>=0);
    const x=path.points[i],n=path.points[i+1];
    assert(elevation(route,x,n)>23);
    assert(elevation(route,x,n,2)>46);
  }
});
