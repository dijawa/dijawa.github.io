import * as THREE from 'three';

// Positions on the graphics card have 24 bits. Beyond 262 km from Monas that is
// steps of 3 cm and more, enough to make a street tremble. Everything out there
// is stored and drawn from an origin nearby. The first map keeps its own.
const NEAR=230000, STEP=131072;
export const home=v=>Math.abs(v)<NEAR?0:Math.floor(v/STEP+.5)*STEP;

// The origin of the current picture, for the shaders.
export const shift={value:new THREE.Vector2()};

// Take the positions x,y,z of one mesh back to their origin, before they are
// rounded. place() then puts the mesh there.
export function settle(positions) {
  const x=home(positions[0]??0),z=home(positions[2]??0);
  if(x||z)for(let i=0;i<positions.length;i+=3){positions[i]-=x;positions[i+2]-=z;}
  return {x,z};
}
export function place(mesh,at) {
  if(at)mesh.position.set(at.x,0,at.z);
  return mesh;
}

// Instances that move are written in scene metres from the first one on. They
// share the origin of the first one, so an update always starts there.
export function roaming(mesh) {
  mesh.setMatrixAt=(i,matrix)=>{
    const e=matrix.elements,array=mesh.instanceMatrix.array,at=i*16;
    if(!i)mesh.position.set(home(e[12]),0,home(e[14]));
    matrix.toArray(array,at);
    array[at+12]=e[12]-mesh.position.x;
    array[at+14]=e[14]-mesh.position.z;
  };
  return mesh;
}

// Draw with the scene and the camera moved to the origin near `at`, what the
// picture shows. Outside of
// `draw` every position is in scene metres from Monas again.
let drawn=null;
export const originMoved=at=>shift.value.x!==home(at.x)||shift.value.y!==home(at.z);
export function drawNearby(scene,camera,at,draw) {
  const {position}=camera,x=home(at.x),z=home(at.z);
  shift.value.set(x,z);
  if(!x&&!z)return draw();
  const was=position.clone();
  scene.position.set(-x,0,-z);
  position.x-=x;position.z-=z;
  draw();
  scene.position.set(0,0,0);
  position.copy(was);
  camera.updateMatrixWorld();
  drawn=scene;
}
// Before a ray is tested against meshes: their matrices are those of the picture.
export function inSceneMetres() {
  drawn?.updateMatrixWorld();
  drawn=null;
}

// Shader side. `vWPos` counts from the origin of the mesh, which never changes,
// so patterns stay where they are. vHome.xy is that origin and vHome.zw leads
// from it to the origin of the picture.
export const HOME_VERTEX=/* glsl */`
float homeOf(float v){return abs(v)<${NEAR.toFixed(1)} ? 0. : floor(v/${STEP.toFixed(1)}+.5)*${STEP.toFixed(1)};}
vec4 homeOf(vec3 anchor){
  vec2 at=vec2(homeOf(anchor.x+uShift.x),homeOf(anchor.z+uShift.y));
  return vec4(at,uShift-at);
}
`;
