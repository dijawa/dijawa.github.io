import * as THREE from 'three';
import { serviceVan } from './street-life.js';

const red=0xbd462c,blue=0x2a658a,gold=0xe9a528,steel=0x3f5058,white=0xe5e4db;
const cylinder=new THREE.CylinderGeometry(.5,.5,1,12);
const tyre=new THREE.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2);
const cloud=new THREE.IcosahedronGeometry(.5,1);

function forklift(k){
  k.box(gold,0,1.94,0,2.63,1.02,1.53);
  k.box(steel,-.79,2.62,0,1.2,.73,1.38);
  for(const s of [-1,1]){
    for(const i of [-1,1])k.shape(tyre,0x292e36,i*.87,1.61,s*.73,.87,.87,.31);
    k.box(steel,1.39,3, s*.55,.2,3.61,.17);
    k.box(steel,-.9,3.09,s*.63,.11,1.95,.11);
  }
  k.box(gold,-.15,4,0,2.02,.19,1.6);
  k.box(blue,.18,2.9,0,.61,.93,.61);
  k.shape(cloud,gold,.23,3.59,0,.51,.51,.51);
}

function trailer(k){
  const {box,shape}=k;
  box(steel,0,2.09,0,16,.65,2.6);
  box(blue,-1.76,3.83,0,12.4,2.87,2.56);
  for(let i=-15;i<=15;i++)box(0x427ca0,-1.76+i*.39,3.85,0,.11,2.74,2.66);
  box(white,6.37,3.36,0,3.25,3.16,2.62);
  box(steel,6.95,3.94,0,2.24,1.2,2.68);
  for(const s of [-1,1]){
    for(const i of [-7,-5.7,-4.4,3.4,4.6,7])shape(tyre,0x292f34,i,1.72,s*1.22,1.16,1.16,.35);
    box(0xffdfa5,8.04,2.4,s*.78,.12,.32,.54);
  }
}

const parks=[
  ['mm2100','MM2100',27290,12776,-.331,blue],
  ['ejip','EJIP',31574,16420,1.224,0x297b72],
  ['deltaSilicon','Delta Silicon',32138,14062,1.114,red]
];

function factory(k,id){
  const {box,shape,text,actor,detail}=k;
  const [,name,,,,color]=parks.find(p=>p[0]===id);
  box(0x939594,0,.72,0,166,.9,100);
  const count=id==='ejip'?3:4;
  for(let i=0;i<count;i++){
    const width=136/count,x=(i+.5)*width-68;
    box(white,x,8,-20,width-.3,15,49);
    box(color,x,13,4.6,width,3,.61);
    box(steel,x,9,4.67,width-1.4,2,.48);
    for(const s of [-1,1]){
      box(steel,x+s*8,4.45,4.81,6.6,6.6,.44);
      box(0x869195,x+s*8,4.1,5.1,5.6,5.8,.22);
      for(let j=0;j<6;j++)box(gold,x+s*8,1.21,6+j*3,.19,.09,1.81);
    }
    box(0x718995,x,16,-20,width-.2,1.26,50);
    if(detail)for(let j=-2;j<=2;j++)box(0xb4cfda,x+j*width*.18,16.77,-20,1.8,.34,44);
  }
  text(name.toUpperCase(),0,13,5.01,23,0,'#214755');
  for(const s of [-1,1]){
    const x=s*74;
    shape(cylinder,white,x,17,-26,5,34,5);
    for(let i=0;i<3;i++)shape(cylinder,red,x,33-i*5,-26,5.1,2.5,5.1);
    // Drift and expand successive puffs, shrinking before the next cycle.
    actor(part=>{
      for(let i=0;i<3;i++)part.shape(cloud,i?0xc2c6c6:0xd3d4d0,i*2,i,0,6,5,6);
    },(g,t)=>{
      const f=(t*.13+(s>0?.45:0))%1;
      g.position.set(x-f*f*10,34+15*f,-26+2*Math.sin(5*f));
      g.scale.setScalar(1.45*Math.sin(f*Math.PI));
    });
  }
  for(const x of [-61,54])for(let j=0;j<6;j++){
    box(j%2?0xb4824e:0xc89862,x+j%3*2.6,2.2+Math.floor(j/3)*2.1,19,2.42,2,3.8);
  }
  for(const [i,type] of ['jne','jnt','sicepat'].entries())serviceVan(k,-39+i*10,13,type,color);
  actor(trailer,(g,t)=>{
    const a=t*.068;
    g.position.set(62*Math.sin(a),0,35+9*Math.cos(a));
    g.rotation.y=Math.atan2(9*Math.sin(a),62*Math.cos(a));
  });
  for(const s of [-1,1]){
    const travel=t=>s*(18+23*Math.sin(t*.12));
    actor(forklift,(g,t)=>{g.position.set(travel(t),0,s>0?21:17);g.rotation.y=s<0?Math.PI:0;});
    actor(part=>{
      part.box(steel,0,0,0,2.12,.18,1.41);
      part.box(0xba8a52,0,.71,0,1.94,1.31,1.34);
      part.box(white,0,.71,0,.17,1.34,1.4);
    },(g,t)=>g.position.set(travel(t)+s*2.4,1.49+1.57*Math.cos(t*.12)**8,s>0?21:17));
  }
  for(let i=-6;i<=6;i++)k.tree(i*11,47,6+i%2);
}

export const industrialSites=parks.map(([id,name,x,z,angle])=>
  [id,'Kawasan Industri '+name+' · Gudang dan pabrik',x,z,angle,85,52,55,factory,'landmark']);
