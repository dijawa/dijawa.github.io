import * as THREE from 'three';

const pi=Math.PI;
export const hip=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
// Truncated pyramid: half as wide at the top.
export const trapeze=new THREE.CylinderGeometry(Math.SQRT1_2*.56,Math.SQRT1_2,1,4).rotateY(pi/4);
function sheet(...faces){
  const pos=[];
  for(const [a,...rest] of faces)for(let i=1;i<rest.length;i++)pos.push(...a,...rest[i-1],...rest[i]);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  return geo;
}
// Pitched roof along local X: eaves at zero, ridge at one, unit span.
const h=.5;
export const gable=sheet(
  [[-h,0,h],[h,0,h],[h,1,0],[-h,1,0]],[[h,0,-h],[-h,0,-h],[-h,1,0],[h,1,0]],
  [[h,0,h],[h,0,-h],[h,1,0]],[[-h,0,-h],[-h,0,h],[-h,1,0]]);
// Minangkabau gonjong: a saddle ridge that sweeps up into two horns.
export const horns=(()=>{
  const faces=[],n=12,at=i=>{
    const t=2*i/n-1,q=Math.abs(t);
    return [t/2,.2+.8*q**2.7,.18*q**3,h*(1-.82*q**2)];
  };
  for(let i=0;i<n;i++){
    const [x,y,e,d]=at(i),[u,v,f,g]=at(i+1);
    faces.push([[x,e,d],[u,f,g],[u,v,0],[x,y,0]],[[u,f,-g],[x,e,-d],[x,y,0],[u,v,0]]);
  }
  return sheet(...faces);
})();
// Two crossed windmill sails facing local Z.
export const sails=[1,-1].map(s=>new THREE.BoxGeometry(1,.13,.02).rotateZ(s*pi/4));
