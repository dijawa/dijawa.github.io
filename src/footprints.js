import * as THREE from 'three';
import { settle } from './origin.js';

// Rings hold world x and z pairs.
export function inRing(r,x,z){
  let c=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
    if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;
  return c;
}

// Half extents w and d, turned the same way as a mesh with rotation.y.
export function boxRing(x,z,angle,w,d){
  const c=Math.cos(angle),s=Math.sin(angle);
  return [[-w,-d],[w,-d],[w,d],[-w,d]].flatMap(([u,v])=>[x+u*c+v*s,z-u*s+v*c]);
}

export function extent(ring){
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
  for(let i=0;i<ring.length;i+=2){
    x0=Math.min(x0,ring[i]);x1=Math.max(x1,ring[i]);
    z0=Math.min(z0,ring[i+1]);z1=Math.max(z1,ring[i+1]);
  }
  return {x:(x0+x1)/2,z:(z0+z1)/2,span:Math.max(x1-x0,z1-z0)};
}

// Mapped outlines of the city centre, indexed on the first tap.
export function footprintIndex(buildings,size=80){
  const grid=new Map();
  for(const b of buildings){
    const ring=Array.from(b.rings[0],(v,i)=>i%2?-v:v),e=extent(ring),r=e.span/2;
    const row={ring,h:b.h};
    for(let i=Math.floor((e.x-r)/size);i<=Math.floor((e.x+r)/size);i++)
      for(let j=Math.floor((e.z-r)/size);j<=Math.floor((e.z+r)/size);j++){
        const key=i+','+j;
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push(row);
      }
  }
  // A tower can stand on a podium with its own outline. The tallest one wins.
  return (x,z)=>{
    let best=null;
    for(const row of grid.get(Math.floor(x/size)+','+Math.floor(z/size))??[])
      if((!best||row.h>best.h)&&inRing(row.ring,x,z))best=row;
    return best;
  };
}

const matrix=new THREE.Matrix4();
export function instanceBox(mesh,i){
  mesh.getMatrixAt(i,matrix);
  const e=matrix.elements;
  return {ring:boxRing(e[12]+mesh.position.x,e[14]+mesh.position.z,Math.atan2(-e[2],e[0]),
    Math.hypot(e[0],e[2])/2,Math.hypot(e[8],e[10])/2),h:e[5]};
}

// Regional blocks are stored as instances of one unit box.
export function blockAt(meshes,x,z){
  let best=null;
  for(const mesh of meshes)for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matrix);
    const e=matrix.elements,dx=x-e[12]-mesh.position.x,dz=z-e[14]-mesh.position.z;
    const w=e[0]**2+e[2]**2,d=e[8]**2+e[10]**2;
    if(Math.abs(dx*e[0]+dz*e[2])>w/2||Math.abs(dx*e[8]+dz*e[10])>d/2)continue;
    if(!best||e[5]>best.h)best=instanceBox(mesh,i);
  }
  return best;
}

export function describe(h){
  const floors=Math.max(1,Math.round(h/3.5));
  return {title:h<12?'Bangunan rendah':h<40?'Gedung':'Gedung tinggi',
    size:h<4?'':'± '+Math.round(h)+' m, sekitar '+floors+' lantai di model'};
}

// A glowing curtain just outside the walls, brighter along the roof and base.
export function outlineGeometry(ring,h){
  const {x,z,span}=extent(ring),edge=Math.max(.35,Math.min(2.5,span*.014));
  const grow=1+Math.max(.7,span*.012)/(span/2||1);
  const points=[],pos=[],alpha=[],index=[];
  for(let i=0;i<ring.length;i+=2)points.push([x+(ring[i]-x)*grow,z+(ring[i+1]-z)*grow]);
  const top=h+edge;
  const rows=[[.3,1],[.3+edge,1],[.3+edge,.34],[top-edge,.1],[top-edge,1],[top,1]];
  points.forEach(([a,b],i)=>{
    const [c,d]=points[(i+1)%points.length],at=pos.length/3;
    for(const [y,o] of rows){pos.push(a,y,b,c,y,d);alpha.push(1,1,1,o,1,1,1,o);}
    for(let k=0;k<rows.length-1;k++){
      const n=at+k*2;
      index.push(n,n+1,n+3,n,n+3,n+2);
    }
  });
  const geo=new THREE.BufferGeometry();
  geo.userData.home=settle(pos);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(alpha,4));
  geo.setIndex(index);
  return geo;
}
