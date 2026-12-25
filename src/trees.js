import * as THREE from 'three';
import { commitInstances } from './viewport.js';

// A tree close to the camera has every branch, further away a few cards of
// leaves are enough. What counts is how many metres the screen shows where the
// tree stands, so a long lens and a wide one look alike.
// Steps from all branches to four crossed cards.
export const STEPS=[60,260,700];
export const PLAIN=STEPS.length;
// How many trees of one layer may have that much detail. The rest falls back.
const MOST=[40,400,2000];

export const treeDetail=span=>{
  let detail=0;
  while(detail<PLAIN&&span>=STEPS[detail])detail++;
  return detail;
};

// `kinds` holds the geometry of one kind of tree: all details first, the
// simplest last. Every detail is drawn in one call. Phones and power saving
// only ever fill the last one.
export function treeGroup(kinds,material,count) {
  const group=new THREE.Group();
  const add=(geometry,most)=>{
    const mesh=new THREE.InstancedMesh(geometry,material,Math.max(1,Math.min(count,most)));
    mesh.count=0;
    mesh.visible=false;
    mesh.receiveShadow=true;
    group.add(mesh);
    return mesh;
  };
  // The matrices of the finer meshes only take memory once a tree needs them.
  const meshes=[...MOST.map(()=>null),add(kinds[PLAIN],count)];
  const limits=[...MOST,count];
  return Object.assign(group,{
    begin(){for(const mesh of meshes)if(mesh)mesh.count=0;},
    put(matrix,detail){
      while(detail<PLAIN&&meshes[detail]&&meshes[detail].count>=limits[detail])detail++;
      const mesh=meshes[detail]??=add(kinds[detail],limits[detail]);
      mesh.setMatrixAt(mesh.count++,matrix);
    },
    end(shadow){
      for(const mesh of meshes)if(mesh){
        mesh.castShadow=shadow;
        commitInstances(mesh);
      }
    }
  });
}
