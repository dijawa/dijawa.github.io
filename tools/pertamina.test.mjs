import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile, tileScale } from '../src/details.js';
import { clearGrounds, grounds } from '../src/models/pertamina.js';
import { ll } from '../src/jakpus.js';

test('the detailed tile gives up the old Graha Pertamina and the houses on its fence, and no more',async()=>{
  await MeshoptDecoder.ready;
  const [x,n]=ll(106.82752125,-6.1836195),center=new THREE.Vector3(x+768,0,-n-768);
  for(const layer of 'mbd'){
    const bytes=gunzipSync(readFileSync(new URL('../assets/landmarks/'+layer+'1_-1.bin.gz',import.meta.url)));
    const geometry=decodeTile(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),layer==='b');
    const pos=geometry.attributes.position,total=geometry.index.count;
    clearGrounds(geometry,center,tileScale,layer==='b');
    const index=geometry.index.array;
    assert.ok(index.length<total&&index.length>total*.8,layer);
    for(const i of index){
      const a=center.x+pos.getX(i)*tileScale.x,b=center.z+pos.getZ(i)*tileScale.z,y=pos.getY(i)*tileScale.y;
      if(y>12)assert.ok(!(a>-364&&a<-257&&b>-414&&b<-356),layer+' tower');
      if(layer==='b')assert.ok(!(a>-396&&a<-369&&b>-412&&b<-364),'house on the fence');
    }
    // Other tiles are left alone.
    const kept=geometry.index;
    clearGrounds(geometry,new THREE.Vector3(5000,0,5000),tileScale,true);
    assert.equal(geometry.index,kept);
  }
  assert.ok(grounds.length>8);
});
