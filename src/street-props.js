import * as THREE from 'three';
import { roaming } from './origin.js';
import { commitInstances } from './viewport.js';

export function instances(world,geometry,material,capacity){
  const mesh=roaming(new THREE.InstancedMesh(geometry,material,capacity));
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count=0;
  world.add(mesh);
  const m=new THREE.Matrix4(),scale=new THREE.Vector3(),color=new THREE.Color();
  return {
    mesh,
    draw(x,y,z,angle,w,h,d,tint){
      if(mesh.count>=capacity)return;
      m.makeRotationY(angle).scale(scale.set(w,h,d)).setPosition(x,y,z);
      mesh.setMatrixAt(mesh.count,m);
      mesh.setColorAt(mesh.count++,color.setHex(tint));
    },
    reset(){mesh.count=0;},
    commit(){commitInstances(mesh);}
  };
}

export function umbrellas(world,capacity){
  const cloth=instances(world,new THREE.ConeGeometry(.5,1,10),new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),capacity);
  const rods=instances(world,new THREE.CylinderGeometry(.5,.5,1,5),new THREE.MeshLambertMaterial(),capacity);
  const palette=[0xf0b42e,0x3286ad,0xe05352,0x274469,0x4eaa88];
  return {
    reset(){cloth.reset();rods.reset();},
    draw(x,y,z,angle,scale,i){
      const s=Math.sin(angle),c=Math.cos(angle);
      x+=.13*c+.16*s; z+=.16*c-.13*s;
      cloth.draw(x,y+2.03*scale,z,angle,1.24,.36,1.24,palette[i%5]);
      rods.draw(x,y+1.64*scale,z,0,.024,scale,.024,0x333d46);
    },
    commit(){cloth.commit();rods.commit();}
  };
}
