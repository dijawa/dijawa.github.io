import * as THREE from 'three';
import { palm } from './ancol.js';

const white=0xfaf3dc,blue=0x267798,red=0xce4631,steel=0x435361,wood=0x995936;
const paint=[red,0x13827e,0x21588f,0xe5a032,0xb9c4cc];
const taper=new THREE.CylinderGeometry(.34,.5,1,12);
const dome=new THREE.SphereGeometry(.5,12,8);

function container(k,x,y,z,i){
  k.box(paint[i%5],x,y,z,12,2.65,2.5);
  if(k.detail)for(const s of [-1,1]){
    k.box(steel,x+6*s,y,z,.08,2.54,.12);
    k.box(white,x-4,y+.38,z+1.26*s,2.4,.64,.05);
  }
}

export function freight(k,id){
  const {box,beam,building,actor,text}=k;
  const dock=id==='priok',factory=id==='jababeka';
  box(0x909594,0,.5,-55,292,1.5,114);
  if(factory){
    for(let j=0;j<4;j++){
      building(-50+j*48,-73,46,68,14,0xd4d5cd,0x5e8192);
      for(let i=-1;i<=1;i++)box(steel,-50+j*48+i*12,5,-38,9,8,1);
    }
    for(let i=0;i<3;i++){
      k.shape(taper,white,-107+i*14,15,-84,13,30,13);
      box(red,-107+i*14,32,-84,4,4,4);
    }
    text('JABABEKA',44,14,-37,32);
  }else{
    for(let i=-9;i<=9;i++)for(let j=0;j<5;j++){
      const h=1+Math.abs(i*3+j*7)%4;
      for(let l=0;l<h;l++)container(k,i*14,2.6+2.67*l,-99+j*10,Math.abs(i+2*j+3*l));
    }
  }
  for(const x of [-84,0,84]){
    const color=dock?0x29799d:0xe78a19;
    for(const s of [-1,1])for(const z of [-35,-6]){
      box(steel,x+s*9,2,z,3,3,6);
      beam(color,[x+s*9,2,z],[x+s*6,32,z],1.4);
      if(dock)beam(white,[x+s*6,52,-6],[x+s*6,32,z< -10?-42:44],.46);
    }
    for(const s of [-1,1]){
      box(color,x+s*6,32,dock?1:-20,2.3,3,dock?92:48);
      if(dock)box(color,x+s*6,42,-6,2,21,2);
    }
    for(let j=-4;j<=(dock?4:0);j++)box(color,x,32,j*10,13,2,1.3);
    box(white,x,30,-37,12,5,8);
    box(steel,x,30,-32,10,2,2);
    box(steel,x,2.1,-24,13,1.5,3);
    box(red,x+8,3,-24,3,3.6,3);
    box(steel,x+8,3.7,-24,3.1,1.2,3.1);
    if(!dock)for(const s of [-1,1])container(k,x+s*17,2.59,-12,s+3);
    const loadPosition=new THREE.Vector3();
    actor(part=>{
      container(part,0,0,0,3);
      part.box(steel,0,1.75,0,12,.88,2.5);
    },(load,t)=>{
      const cycle=(t+Math.abs(x)/9+(x>0?7:0))%28;
      const u=Math.min(cycle,28-cycle);
      const z=THREE.MathUtils.lerp(-24,dock?23:-12,THREE.MathUtils.smoothstep(u,4,10));
      const y=4.24+11*THREE.MathUtils.smoothstep(u,0,4)-(dock?9:12.63)*THREE.MathUtils.smoothstep(u,10,14);
      load.position.set(x,y,z);
      loadPosition.copy(load.position);
    });
    actor(part=>{
      for(const s of [-1,1])part.box(steel,s*5,.5,0,.22,1,.22);
    },cable=>{
      cable.position.copy(loadPosition);
      cable.position.y+=2;
      cable.scale.y=32-cable.position.y;
    });
  }
  if(!dock)return;
  // A berthed freighter and a separate passenger route in the next lane.
  box(steel,0,-2,23,222,10,32);
  box(red,0,-4,23,223,3,32.3);
  for(const s of [-1,1])k.shape(dome,steel,s*110,-2,23,28,10,32);
  for(let i=-7;i<=7;i++)for(let j=-3;j<=3;j++){
    if(i%6===0 && Math.abs(j)<2)continue;
    for(let h=0;h<(i*j%2?2:3);h++)container(k,i*14,4.36+h*2.68,23+j*4,Math.abs(i+j+h));
  }
  box(white,-96,14,23,12,10,27);
  box(steel,-96,18,23,13,2,28);
  box(white,-96,20,23,15,1,29);
  sail(k,true,102,85);
}

function sail(k,ferry,z,r){
  const w=ferry?54:11,d=ferry?13:3.3,h=ferry?4:1.4;
  k.actor(part=>{
    const {box,shape}=part;
    shape(dome,blue,0,0,0,w,h*1.8,d);
    box(white,-w*.04,h*.58,0,w*.82,h*.54,d*.8);
    box(steel,-w*.08,h,0,w*.58,h*.5,d*.68);
    box(white,-w*.08,h*1.29,0,w*.64,h*.14,d*.74);
    if(ferry){
      box(red,-17,7,0,4,5,4);
      for(let j=-6;j<=6;j++)box(white,j*2-4,4,0,.54,2,d*.7);
    }
    for(const s of [-1,1])part.frame(-w*.63,s*d*.46,-s*.24)(0xa6d7cd,0,.16,0,w*.6,.19,d*.14);
  },(boat,t)=>{
    const a=t*(ferry?.052:.21);
    boat.position.set(r*Math.sin(a),-4.87+.14*Math.sin(t*2),z+r*.33*Math.cos(a));
    boat.rotation.y=Math.atan2(.33*Math.sin(a),Math.cos(a));
  });
}

export function kelapa(k){
  const {box,beam,building}=k;
  box(0xafa695,0,-2,-10,136,7,26);
  building(0,-17,78,10,7,0xe3ceb0,red);
  for(let i=-2;i<=2;i++){
    const x=i*25;
    k.shape(dome,i%2?wood:blue,x,-3,24,13,8,41);
    box(white,x,-.6,24,11,.78,32);
    box(wood,x,2,13,8,5,10);
    box(i%2?blue:red,x,5,13,10,1,11);
    for(const v of [22,34]){
      box(wood,x,11,v,.65,23,.65);
      beam(white,[x,21,v],[x,0,v+10],.13);
      beam(white,[x,21,v],[x,0,v-10],.13);
      beam(wood,[x,18,v-6],[x,21,v+4],.28);
    }
    beam(wood,[x,0,38],[x,5,51],.38);
  }
  sail(k,false,83,54);
}

export function pramuka(k){
  const {box,building,shape,beam}=k;
  box(0xb7895d,0,.48,38,8,1,102);
  box(wood,0,.5,87,104,1,6);
  for(let i=-4;i<=4;i++){
    box(wood,i*12,-2,87,1,7,1);
    box(wood,0,-2,41+i*10,1,7,1);
    if(!i)continue;
    box(wood,i*12,.5,77,3,.8,20);
    building(i*12,64,8,9,4,0xe4bc81,0x8c4827,0,1);
    for(const s of [-1,1])box(wood,i*12+s*3,-2,64,.55,7,.55);
  }
  for(let i=0;i<4;i++){
    const z=23+i*9;
    shape(dome,[red,blue][i%2],-13,-4,z,16,3,3.5);
    box(white,-14,-2.8,z,6,1,3);
    box(wood,-13,.35,z,.24,7,.24);
    for(const s of [-1,1]){
      box(wood,-13,-4.4,z+3*s,11,.46,.46);
      beam(white,[-13,-2.9,z],[-13,-4.4,z+3*s],.13);
    }
  }
  for(let i=0;i<3;i++)shape(taper,i===1?red:white,46,i*9+.5,87,10-i*1.7,9,10-i*1.7);
  box(steel,46,23.5,87,8,1,8);
  shape(dome,0xffc234,46,26,87,5,5,5);
  shape(taper,red,46,29,87,6,2,6);
  for(const s of [-1,1])palm(k,s*8,-10,11);
  sail(k,false,136,80);
}
