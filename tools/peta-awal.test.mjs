import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { lens, reach, unfold } from '../src/peta-awal.js';
import { monasView } from '../src/jakpus.js';
import { decodeView, encodeView } from '../src/share-view.js';

const file=new URL('../data/awal.bin.gz',import.meta.url),outline=JSON.parse(gunzipSync(readFileSync(file)));
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');

// The same camera as vista() in main.js.
function camera(v,w,h,fit){
  const c=new THREE.PerspectiveCamera(monasView.fov,w/h,5,160000),r=THREE.MathUtils.degToRad;
  const d=v.height/(2*Math.tan(r(c.fov/2)))*(fit?Math.max(1,monasView.aspect/c.aspect):1),t=new THREE.Vector3(v.x,v.y,v.z);
  c.position.setFromSphericalCoords(d,r(90-v.elevation),r(v.bearing)).add(t);
  c.lookAt(t);c.updateMatrixWorld();
  return c;
}

test('the first map looks through the camera of the 3D map',()=>{
  const [mx,mn]=monasView.center,hash=encodeView({x:-7200,y:3,z:9100,height:640,bearing:212,elevation:27,minutes:900});
  for(const [w,h] of [[1200,750],[390,844]])for(const [address,v] of [['',{...monasView,x:mx,y:0,z:-mn}],[hash,decodeView(hash)]]){
    const cam=lens(address,w,h),real=camera(v,w,h,!address);
    for(const [dx,dn,y] of [[0,0,0],[180,-90,0],[-240,310,45],[60,40,120]]){
      const x=v.x+dx,n=-v.z+dn,[px,py]=cam.to(x,n,y),q=new THREE.Vector3(x,y,-n).project(real);
      assert.ok(Math.hypot(px-(q.x+1)/2*w,py-(1-q.y)/2*h)<.5,`${address} ${dx} ${dn}`);
      if(!y){const [gx,gn]=cam.ground(px,py);assert.ok(Math.hypot(gx-x,gn-n)<.5);}
    }
    const [west,south,east,north]=reach(cam);
    assert.ok(west<v.x&&east>v.x&&south<-v.z&&north>-v.z);
  }
});

test('the outline of the region is small and names every tile file',()=>{
  assert.ok(statSync(file).size<260000);
  assert.ok(outline.tiles.length>1000&&outline.land.length>50&&outline.roads.length===3);
  for(const [id,x0,n0,x1,n1] of outline.tiles){
    assert.ok(statSync(new URL('../assets/metro/metro-'+id+'.bin.gz',import.meta.url)).size,id);
    assert.ok(x0<x1&&n0<n1,id);
  }
  assert.deepEqual(unfold([1,2,3,-1],8),[8,16,32,8]);
});

test('the page draws a real map at once, without a picture or a loading bar',()=>{
  assert.match(html,/<script id="petaAwalKode">/);
  assert.match(html,/<canvas id="petaAwal">/);
  assert.doesNotMatch(html,/assets\/loading\/|loadBar|id="loader"/);
});
