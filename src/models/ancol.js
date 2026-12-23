import * as THREE from 'three';
import { wheel } from './destinations.js';
import { builder } from './venues.js';
import { mapBounds } from '../viewport.js';
import { glow, mass, vec, walls, wordmark } from './bumn/kit.js';
import { gable, hip } from './roofs.js';

// Local metres, +Z towards the southern entrance. Terrain, pools, paths and
// piers are streamed separately from the OpenFreeMap coastal layer.
const ivory=0xffedd2, clay=0xb85233, teal=0x137f90, blue=0x2667a1, gold=0xf5b72c;
const cylinder=new THREE.CylinderGeometry(.5,.5,1,16);
const cone=new THREE.ConeGeometry(.5,1,8);
const crown=new THREE.IcosahedronGeometry(.5,0);
const canopy=new THREE.SphereGeometry(.5,18,8,0,2*Math.PI,0,Math.PI/2);
const tau=2*Math.PI;
// Halls of Dunia Fantasi: centre, angle, width, depth, height and outline.
const halls={
  boneka:[-547.4,-6464.2,0.9359,102.7,58.3,16,[[-26.1,20.9,22.7,20.2,29.9,28.3,36.2,29.2,50.9,15.6,51.3,9.7,18.1,-24.0,18.1,-28.8,-9.9,-29.2,-10.5,-24.3,-24.3,-18.0,-50.4,8.3,-51.3,14.0,-34.5,29.2]]],
  grey:[-257.9,-6440.0,-1.4275,37.1,33.9,8,[[-18.6,2.8,-17.6,17.0,17.9,17.0,18.0,1.8,14.9,1.8,15.0,-6.0,18.0,-6.0,18.6,-16.9,9.9,-17.0,9.3,-13.2,7.5,-13.2,6.8,-6.5,-3.7,2.0,-10.5,-4.3]]],
  gate:[-272.7,-6344.8,0.1144,125.1,105.2,16,[[47.3,14.4,52.6,11.1,49.2,7.0,53.9,4.5,59.1,-0.8,61.8,-6.7,62.6,-13.4,60.5,-21.3,57.1,-26.3,50.3,-31.2,49.8,-33.1,41.1,-34.7,42.4,-52.6,-62.6,-52.6,-61.7,-27.8,-43.9,-27.6,-41.9,4.2,-29.0,3.9,-26.7,52.6,22.8,51.8,22.7,36.3,35.1,36.8,44.8,24.9,52.3,25.4,52.4,21.8,47.1,21.2]]],
  red:[-448.4,-6229.5,0.1289,104.4,64.2,16,[[-36.6,-15.9,-49.3,-15.8,-52.2,7.9,-49.2,32.1,52.2,32.1,52.1,-17.7,43.2,-17.7,43.2,-24.3,37.1,-24.3,37.1,-28.4,15.8,-28.4,15.8,-32.1,5.1,-32.1,5.1,-28.6,-16.6,-28.6,-16.6,-26.5,-36.6,-26.5,-39.8,-21.7]]],
  shop:[-199.8,-6182.4,0.4609,113.8,49.1,9,[[9.9,9.0,10.9,11.5,15.8,10.5,15.2,8.5,17.4,8.1,16.0,3.2,18.5,2.7,19.6,6.5,22.3,5.8,24.1,13.2,27.6,12.2,49.1,24.6,56.9,9.4,39.9,-0.1,41.0,-2.5,34.5,-6.2,33.3,-4.2,29.5,-12.1,15.4,-7.5,13.2,-13.9,9.7,-13.0,6.8,-24.6,1.4,-22.8,4.4,-11.9,1.7,-11.3,-1.9,-22.3,-11.1,-20.0,-8.8,-10.4,-11.6,-9.8,-12.6,-12.9,-30.5,-7.6,-29.4,-1.8,-56.9,6.7,-51.7,24.6,-23.3,16.1,-24.2,13.7,-2.4,7.4,-0.1,15.9,8.6,13.4,7.6,9.6]]],
  long:[-242.9,-6245.4,-0.017,87.7,28.1,12,[[-43.8,-1.5,-41.3,14.1,-12.3,9.8,-13.3,2.6,11.7,-1.8,11.2,-5.3,27.9,-7.4,36.7,14.1,43.8,11.0,36.0,-8.8,27.7,-14.1]]],
  small:[-142.1,-6250.2,0.9205,34.0,19.9,7,[[11.1,10.0,11.1,-1.5,17.0,-1.5,17.0,-8.9,11.1,-8.9,11.1,-10.0,-17.0,-10.0,-16.9,7.0,1.4,7.0,1.5,10.0]]],
  side:[-241.7,-6271.6,0.1522,58.2,33.2,12,[[4.8,-8.5,-28.6,-8.8,-29.1,16.6,24.6,16.6,20.3,12.1,29.1,2.9,29.1,-1.6,23.7,-1.8,24.4,-13.3,20.3,-13.8,20.4,-16.3,11.8,-16.6,11.7,-13.3,4.9,-13.5]]],
  square:[-192.3,-6282.8,0.9215,65.1,53.9,14,[[-32.5,-9.7,-31.9,26.9,26.4,26.9,27.1,13.2,32.5,13.5,32.5,-3.2,27.4,-3.5,27.5,-17.2,20.7,-16.7,11.3,-26.9,3.0,-19.5,-1.4,-23.9,-16.6,-9.8]]],
  thaia:[-320.7,-6299.1,-1.4323,34.2,20.6,9,[[-8.3,-4.3,-8.9,10.0,16.8,10.3,17.1,-2.9,14.3,-10.3,10.5,-7.0,4.8,-7.1,4.8,-9.7,-17.1,-9.7,-17.1,-4.4]]],
  thaib:[-343.2,-6298.4,-1.4627,45.7,19.7,9,[[-10.4,5.2,-10.4,3.6,-5.1,3.6,-5.1,6.3,2.6,6.3,2.6,3.7,7.7,3.7,7.7,5.6,10.4,5.6,10.4,7.1,15.1,7.0,15.1,9.8,20.6,9.8,20.6,4.9,22.8,4.9,22.8,-5.2,21.3,-5.1,21.3,-9.8,16.7,-9.8,16.7,-6.6,-18.5,-6.5,-18.5,-2.1,-22.8,-2.1,-22.8,3.2,-18.6,3.2,-18.6,8.6,-13.6,8.6,-13.5,5.2]]],
  white:[-540.6,-6294.6,-1.433,70.0,24.4,9,[[-35.0,12.2,32.5,12.2,32.5,11.2,35.0,11.2,35.0,3.2,32.5,3.2,32.5,-12.2,23.2,-12.2,23.2,-3.0,-26.0,-3.0,-26.0,-12.0,-34.9,-12.0]]],
  white2:[-56.5,-6378.6,0.0007,42.9,24.6,7,[[-5.5,-12.3,-5.5,-5.7,-21.4,-2.1,-21.4,9.2,-4.8,12.3,9.1,12.3,21.4,9.2,21.4,-2.1,5.7,-5.7,5.7,-12.3]]],
};
const near=(...spots)=>(x,z)=>spots.some(([u,v,r])=>Math.hypot(x-u,z-v)<r);
const rides=near([-49,-36,24],[-35,-158,15],[-52,-69,24],[80,121,17],[-113,-26,14],[185,-73,24],[220,151,8],[-70,50,17],[-195,-43,14],[102,-48,12],[172,-168,58],[172,-106,30],[-82,-125,46],[150,170,36]);
export const reserveGarden={
  dufan:(x,z)=>rides(x,z)||Object.values(halls).some(([cx,cz,a,w,d])=>{
    const u=x-cx-318,v=z-cz-6345,c=Math.cos(a),q=Math.sin(a);
    return Math.abs(u*c-v*q)<w/2+3 && Math.abs(u*q+v*c)<d/2+3;
  }),
  atlantis:near([-100,-76,34],[117,57,34],[-24,11,16],[21,30,10])
};

export function palm(k,x,z,h=10){
  k.shape(cylinder,0x99714e,x,h/2,z,.48,h,.48);
  for(let j=0;j<3;j++){
    const t=j*Math.PI/3;
    k.shape(crown,j%2?0x527e37:0x73a246,x,h,z,9,1.35,1.9,t);
  }
}

// Sample a smooth path into the shared mesh instead of one draw per segment.
function track(k,points,color,radius,closed=false){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),closed);
  const n=points.length*(k.detail?7:3);
  const tube=new THREE.TubeGeometry(curve,n,radius,k.detail?7:4,closed);
  k.shape(tube,color,0,0,0,1,1,1);
  tube.dispose();
  return curve;
}

const placed=([x,z,a,,,,[ring]],ox,oz,grow=1)=>{
  const c=Math.cos(a)*grow,q=Math.sin(a)*grow,path=[];
  for(let i=0;i<ring.length;i+=2)path.push([x-ox+ring[i]*c+ring[i+1]*q,z-oz-ring[i]*q+ring[i+1]*c]);
  return vec(path);
};
const facet=new THREE.CylinderGeometry(.5,.5,1,12), flare=new THREE.CylinderGeometry(.5,.18,1,12);
const pyramid=new THREE.ConeGeometry(.5,1,4).rotateY(Math.PI/4);
const barrel=new THREE.CylinderGeometry(.5,.5,1,16,1,false,-Math.PI/2,Math.PI).rotateZ(Math.PI/2);
const ring=new THREE.TorusGeometry(.5,.012,5,40);

function dufan(k){
  // Attractions stand where they do in the park, in metres from its middle.
  const {shape,box,beam,detail}=k,red=0xc43a34,thai=0x2fa39c;
  const hall=(id,h,wall,roof,style='plain')=>{const path=placed(halls[id],-318,-6345);mass(k,path,0,h,{style,wall,glass:0x6f8088,floor:5,bay:5,roof,parapet:.6});return path;};
  const peak=(id,y,color,rise,part=1,u=0)=>{const [x,z,a,w,d]=halls[id],e=a,p=x+318+u*Math.cos(e),q=z+6345-u*Math.sin(e);shape(gable,color,p,y,q,w*part,rise,d+1,e);};
  // Indoor halls keep their plain steel roofs; the fronts are painted.
  // Steel sheds: ribbed roofs with a ridge vent, painted panels between piers
  // and a few doors that stay lit in the evening.
  const paints=[0xd98b5f,0x6fa3b5,0xe3bd62,0x8fae7a,0xb98aa6],pastel=0xf4ecd9;
  const dress=(path,h,shift=0)=>walls(path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(detail?8.5:22)));
    f(0x9a8870,0,.8,.12,len,1.6,.3);f(pastel,0,h-.7,.2,len,1.1,.6);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*len,j=Math.abs(i+shift);
      f(paints[j%5],u,h*.58,.12,len/n-2.2,h*.42,.3);
      if(j%3===1){f(0x4b4a48,u,1.9,.18,4.6,3.8,.3);glow(k,{x,z,yaw},u,.3,.42,4,3.2,2);}
    }
    if(detail)for(let i=0;i<=n;i++)f(pastel,(i/n-.5)*len,h/2,.25,.8,h,.6);
  });
  const shed=(x,z,len,deep,y,rise,color,turn)=>{
    shape(gable,color,x,y,z,len,rise,deep,turn);
    const c=Math.cos(turn),q=Math.sin(turn),n=detail?Math.round(len/6):3;
    for(let i=0;i<=n;i++){const u=(i/n-.5)*(len-.6);shape(gable,0xd9d4c5,x+u*c,y+.16,z-u*q,.4,rise,deep+.1,turn);}
    k.frame(x,z,turn)(0xd4cfbf,0,y+rise+.1,0,len*.86,1,2.4);
    for(let i=0;detail&&i<5;i++){const u=(i-2)*len*.17,v=deep*.24;shape(cylinder,0xe2e0d6,x+u*c+v*q,y+rise*.52+.6,z-u*q+v*c,1.8,1.4,1.8);}
  };
  dress(hall('gate',14,0xe9dfcb,0xa9a18e),14);shed(40,0,102,52,14,3.4,0xb3ab98,.114+Math.PI/2);shed(76,-30,58,26,14,2.2,0xd3d1c8,.114+Math.PI/2);
  k.frame(8,-22,.114+Math.PI/2)(0x85806f,0,14.5,0,54,1,13);
  dress(hall('square',13,0xe8d9bb,0xbab09a),13,2);shed(halls.square[0]+318,halls.square[1]+6345,50,36,13,2,0xc2b8a2,halls.square[2]);
  hall('grey',7,0xd8dcdc,0xc3c8c8);
  hall('side',9,0xe4dccb,0xb7b3a4);hall('long',6,0xede3cf,0xd6d2c6);hall('small',7,0xd9b98f,0x7a4640);peak('small',7,0x8a4d45,3,.8);
  hall('white',7,0xefece2,0xf1f0ea);hall('white2',6,0xefece2,0xf0ede4);
  dress(hall('red',13,0xe9d3bb,0xb5473f),12,1);
  for(const [u,w,y] of [[-36,32,12.4],[17,70,14]]){
    const [x,z,a]=halls.red,at=(e,o)=>[x+318+e*Math.cos(a)+o*Math.sin(a),z+6345-e*Math.sin(a)+o*Math.cos(a)],[p,q]=at(u,4);
    shape(gable,0xbb4a41,p,y,q,w,4,50,a);
    for(let i=0;i<=(detail?w/7:2);i++){const [e,o]=at(u+(i/Math.floor(detail?w/7:2)-.5)*(w-1),4);shape(gable,0xcf6a5c,e,y+.16,o,.4,4,50.1,a);}
  }
  box(0xe0e2df,-82,6.5,-125,54,13,60);dress(vec([[-109,-155],[-109,-95],[-55,-95],[-55,-155]]),13,3);shed(-82,-125,60,55,13,2.6,0xc4c6bf,Math.PI/2);
  // Istana Boneka: a pastel castle front along the canal of its forecourt.
  const fx=-245,fz=-78,gx=-203,gz=-129;
  hall('boneka',12,0xf3dcc6,0xa29a86);
  const castle=k.frame((fx+gx)/2+5,(fz+gz)/2+4,.88),tones=[0xf2a7bd,0x8ec6d8,0xf5d06b,0xb7d58c,0xc9a6d6];
  for(let i=-4;i<=4;i++){
    const h=20-Math.abs(i)*1.7,t=.88,x=(fx+gx)/2+5+i*7*Math.cos(t),z=(fz+gz)/2+4-i*7*Math.sin(t);
    castle(tones[(i+4)%5],i*7,h/2,0,6.4,h,5);shape(cone,[teal,gold,red][(i+6)%3],x,h+3.4,z,7,7,7,t);
    if(detail)castle(0xfff6e2,i*7,h*.6,2.6,2.2,3.4,.3);glow(k,{x,z,yaw:t},0,h*.6-1.3,2.86,1.5,2.6);
  }
  castle(0xfff3dc,0,4,3.2,14,8,2);castle(0x40354a,0,3,4.3,6,6,.3);
  wordmark(k,'ISTANA BONEKA',(fx+gx)/2+5+4.6*Math.sin(.88),9.6,(fz+gz)/2+4+4.6*Math.cos(.88),2.4,.88,'#c4353a');
  // Bianglala turns in a north-south plane above the Thai pavilions.
  wheelNS(k,-49,-36,17);
  for(const id of ['thaia','thaib']){hall(id,6,0xf0dfc0,0xc05a32);peak(id,6,0xd9703a,6,1);peak(id,8.6,0xe58b45,5,.55);}
  for(const [x,z] of [[-32,-44],[-32,-28]]){
    for(const s of [-1,1])for(const t of [-1,1])box(red,x+s*4,2,z+t*5,.6,4,.6);
    shape(gable,red,x,4,z,14,5.4,12,Math.PI/2);shape(gable,thai,x,4.5,z,12.4,5.4,12.4,Math.PI/2);
    for(const s of [-1,1])for(const t of [-1,1])beam(gold,[x+s*6.2,4.6,z+t*7],[x,10.6,z+t*7],.32);
  }
  if(detail)for(const [x,z] of [[-24,-52],[-24,-36],[-24,-20]]){shape(cylinder,0xf5efdf,x,1.5,z,3,3,3);shape(cone,0xf5efdf,x,5,z,2.6,4.4,2.6);shape(cone,gold,x,8,z,.7,2.4,.7);}
  // Halilintar: orange steel with its lift hill and a pair of corkscrews.
  const curve=track(k,[[171,5,-178],[171,7,-196],[176,17,-206],[190,22,-204],[197,17,-190],[196,5,-166],[195,7,-150],[190,13,-146],[187,8,-141],[192,4,-136],[196,8,-131],[191,13,-126],[187,8,-121],[190,4,-112],[182,6,-106],[172,9,-112],[170,5,-128],[171,4,-155]],0xe2622f,.75,true);
  for(let i=0;i<(detail?36:16);i++){const p=curve.getPointAt(i/(detail?36:16));beam(0xd9d4c4,[p.x,.4,p.z],p.toArray(),.32);}
  if(detail)track(k,curve.getSpacedPoints(60).slice(0,-1).map(p=>[p.x+1.1,p.y+.2,p.z]),0xf0a040,.3,true);
  box(0xe07a9c,171,6,-177,7,.8,18);for(const s of [-1,1])for(const t of [-1,0,1])box(0xe9e3d4,171+s*3,3,-177+t*8,.5,6,.5);
  for(let i=0;i<5;i++)box(i?0x2c5fa8:gold,171,5,-150+i*3.4,1.7,1.4,3);
  // Kora-Kora: long ship under white lattice legs.
  for(const s of [-1,1])for(const t of [-1,1]){beam(0xf0efe8,[-52+s*5,1,-69+t*10],[-52+s*3,19,-69],.6);if(detail)beam(0xf0efe8,[-52+s*4.2,7,-69+t*6.6],[-52+s*4.2,7,-69-t*6.6],.3);}
  for(let j=-5;j<=5;j++){const a=j*.13,y=20-15*Math.cos(a),z=-69+15*Math.sin(a);box(0x8d4a2c,-52,y,z,4.2-Math.abs(j)*.32,2.6,2.5);box(j%2?gold:red,-52,y+1.4,z,3.4,.8,2);}
  for(const t of [-1,1]){beam(0x8d4a2c,[-52,8,-69+t*10],[-52,14,-69+t*13],.7);shape(crown,gold,-52,14.8,-69+t*13,2.4,2.8,2.4);beam(0xd9d4c4,[-52,19,-69],[-52,7,-69+t*8],.4);}
  // Ontang-anting: painted crown on a stout pillar, chairs flying out.
  swing(k,80,121);
  // Hysteria and Turbo Drop.
  for(const s of [-1,1])for(const t of [-1,1])beam(red,[-35+s*2.2,0,-158+t*2.2],[-35+s*1.4,46,-158+t*1.4],.55);
  for(let y=5;y<46;y+=detail?5:11)for(const t of [-1,1])beam(0xf2c33c,[-37,y,-158+t*1.9],[-33,y+4,-158+t*1.9],.3);
  shape(cylinder,gold,-35,47,-158,5,1.6,5);shape(facet,0x2b6fb0,-35,15,-158,9,2.2,9);
  shape(cylinder,0xf1efe6,220,17,151,2.6,34,2.6);shape(cylinder,red,220,23,151,7,2,7);shape(cone,0x2b6fb0,220,36,151,4,4,4);
  // Tornado, carousels, round ride and the river rapids.
  for(const s of [-1,1])beam(0x2b6fb0,[-113+s*8,0,-26],[-113+s*6,15,-26],1);beam(gold,[-119,15,-26],[-107,15,-26],1.2);box(red,-113,11,-26,11,2,3);
  for(const [x,z,d,roof,h] of [[-70,50,28,0xb5473f,12],[102,-48,22,0xe9e2d0,8]]){
    shape(facet,0xe9d9b8,x,.8,z,d+6,1.6,d+6);shape(facet,ivory,x,h*.45,z,d*.3,h*.8,d*.3);
    for(let i=0;i<12;i++){const a=tau*i/12;k.light(0xffcf7a,x+d*.5*Math.cos(a),h*.72+.95,z+d*.5*Math.sin(a),.6,.6,.6);shape(cylinder,gold,x+d*.4*Math.cos(a),h*.35,z+d*.4*Math.sin(a),.3,h*.7,.3);if(detail)box(tones[i%5],x+d*.4*Math.cos(a),2.6,z+d*.4*Math.sin(a),1.2,1.4,1.2);}
    shape(facet,gold,x,h*.72,z,d,1.6,d);shape(cone,roof,x,h*.72+3.2,z,d,5,d);
  }
  shape(facet,0xe3b98a,-195,.8,-43,26,1.6,26);for(let i=0;i<8;i++){const a=tau*i/8;beam(red,[-195,4,-43],[-195+9*Math.cos(a),3+i%3,-43+9*Math.sin(a)],.4);shape(crown,tones[i%5],-195+9*Math.cos(a),3+i%3,-43+9*Math.sin(a),3,2,3);}
  for(let i=0;i<9;i++){const a=tau*i/9;shape(crown,i%2?0x9a8f7c:0x7f7768,185+15*Math.cos(a),2.2+i%3,-73+13*Math.sin(a),6,5+i%3*2,6);}
  // Entrance hall: stepped cream towers and orange awnings on the plaza.
  hall('shop',7,0xeadfc6,0xddd6c5);
  const A=halls.shop[2],E=k.frame(118.2,162.6,A);
  for(let i=0;i<5;i++){const u=-40+i*21,h=11+i%2*2.4;E(0xe7dcc2,u,h/2,9,9,h,8);E(0xf3ebd6,u,h+.3,9,10.4,.9,9.4);E(0xd9ccb0,u,h+1.6,9,6.4,2,6);E(0xf3ebd6,u,h+2.8,9,7.6,.6,7.2);}
  E(0xf5edd8,2,6.6,14,92,1,5);for(let i=0;i<4;i++)glow(k,{x:118.2,z:162.6,yaw:A},-29.5+i*21,.5,13.3,9,4.6,3);for(let i=0;i<8;i++)k.light(0xffd48a,118.2+(-38+i*11)*Math.cos(A)+15*Math.sin(A),5.8,162.6-(-38+i*11)*Math.sin(A)+15*Math.cos(A),1.4,.3,1.4);
  wordmark(k,'DUNIA FANTASI',118.2+2*Math.cos(A)+17*Math.sin(A),9.4,162.6-2*Math.sin(A)+17*Math.cos(A),4.6,A,'#d3392f');
  for(let i=0;i<(detail?18:9);i++){const x=128+i%6*6,z=174+Math.floor(i/6)*6-i%6*3;shape(cone,i%3?0xe8803a:red,x,3.6,z,5,1.8,5);shape(cylinder,ivory,x,1.6,z,.25,3.2,.25);}
  for(const [x,z] of [[-140,-30],[-28,80],[134,110],[60,-120],[-160,40],[30,190],[230,60]])for(let i=-2;i<=2;i++)k.tree(x+i*7,z+3*Math.sin(i*3+x),8+2*Math.sin(i));
}

function wheelNS(k,x,z,r){
  const {beam,shape,box,detail}=k,y=r+4,n=detail?28:14;
  for(const s of [-1,1]){
    shape(ring,0xf0b52c,x+s*1.6,y,z,2*r,2*r,20,Math.PI/2);shape(ring,0xb93438,x+s*1.6,y,z,1.3*r,1.3*r,16,Math.PI/2);
    for(const t of [-1,1])beam(0xb02c33,[x+s*5,.5,z+t*r*.55],[x+s*2.2,y,z],.8);
    k.shape(facet,0x3f9fd6,x+s*2.9,y,z,.1,.1,.1);k.frame(x+s*2.6,z,Math.PI/2)(0x3f9fd6,0,y,0,4.6,4.6,.8);
  }
  for(let i=0;i<n;i++){
    const a=tau*i/n,b=y+r*Math.sin(a),c=z+r*Math.cos(a);
    beam(i%2?0xb93438:0xf0b52c,[x-1.4,y,z],[x-1.6,b,c],.14);if(detail)beam(0xb93438,[x+1.4,y,z],[x+1.6,b,c],.14);
    shape(cylinder,[0xd34832,0xe3aa35,0x2688ab,0x4f9a57][i%4],x,b-1.6,c,2.2,1.3,2.2);shape(cone,0x55585c,x,b-.1,c,2.8,1,2.8);k.light(0xffd27a,x+1.8,b,c,.5,.5,.5);
  }
}

function swing(k,x,z){
  const {shape,beam,detail}=k,n=detail?24:12;
  shape(facet,0xe9d9b8,x,.4,z,30,.8,30);shape(cylinder,0xf4ecd6,x,4,z,6.4,7,6.4);shape(cylinder,0xc8385c,x,9.6,z,5.2,4.4,5.2);shape(cylinder,0x2f8c5f,x,13.6,z,5,3.8,5);
  shape(flare,0xe58a35,x,17.4,z,21,4.2,21);k.m.shape(facet,0xf3e6bd,x,20.8,z,22,3,22,0,false,6);shape(facet,gold,x,22.5,z,22.6,.5,22.6);shape(cone,0xe9a8a0,x,24,z,21,2.8,21);
  for(let i=0;i<n;i++){
    const a=tau*i/n,b=[x+16.4*Math.cos(a),11,z+16.4*Math.sin(a)];
    if(i<12)k.frame(x+10.8*Math.cos(tau*(i+.5)/12),z+10.8*Math.sin(tau*(i+.5)/12),Math.PI/2-tau*(i+.5)/12)(i%2?0x5b9ec4:0x77a86a,0,20.8,.1,4,2,.3);
    beam(0xd8d8d2,[x+10*Math.cos(a),19,z+10*Math.sin(a)],b,.09);k.frame(b[0],b[2],-a)(0xa52b31,0,10.6,0,1.2,1.2,1.4);
  }
}

function atlantis(k){
  // Pools follow the separate swimming_pool polygons, including the lazy river.
  const {shape,box,beam,detail}=k,stoneTone=0xd9cdb2,orange=0xe88b35,aqua=0x7fc4d6,roof=0x3f8fb8;
  // Racing slides and closed tubes from the tower at the west pool.
  for(const s of [-1,1])for(const t of [-1,1])box(0xe5e3da,-115+s*3,8,-91+t*3,.8,16,.8);
  for(const y of [5.4,10.8,15.6])box(0xcfd0c8,-115,y,-91,8,.5,8);shape(pyramid,0xd9694a,-115,19.6,-91,13,4,13);for(const s of [-1,1])for(const t of [-1,1])box(0xe5e3da,-115+s*3,17,-91+t*3,.4,3,.4);
  for(let i=0;i<4;i++)track(k,[[-111+i*1.6,15,-87-i*1.6],[-104+i*1.6,9.4,-79-i*1.6],[-99+i*1.6,8.6,-74-i*1.6],[-91+i*1.6,3.4,-65-i*1.6],[-83+i*1.6,1.2,-57-i*1.6]],i%2?0xf3f3ee:0x6fb7dc,.8);
  for(const [x,y,z] of [[-103,8,-79],[-96,6,-73],[-89,2.4,-65]])beam(0xe5e3da,[x,.4,z],[x,y,z],.5);
  track(k,[[-114,14,-95],[-113,13,-106],[-106,12,-109],[-102,11,-104],[-108,10,-101],[-112,8.6,-107],[-105,7,-113],[-96,5,-114],[-94,3.6,-108],[-102,2.6,-114],[-98,1.4,-119]],0xf0b6a6,1.2);
  track(k,[[-119,14,-91],[-130,12,-91],[-133,10,-98],[-128,8,-104],[-122,6,-100],[-126,4,-94],[-132,1.6,-98]],0xf3d9c4,1.2);
  // Water castle under its tipping bucket.
  const X=117,Z=57;
  shape(cylinder,0x9fd0dc,X,.9,Z,50,.5,46);
  for(const [u,v,h,w] of [[-10,-3,11,7],[9,1,13,8],[-1,6,8,6]]){
    for(const s of [-1,1])for(const t of [-1,1])shape(cylinder,stoneTone,X+u+s*w*.4,h/2,Z+v+t*w*.4,1.2,h,1.2);
    for(let y=4;y<=h;y+=4.4)box(0xb9c6b4,X+u,y,Z+v,w+1.6,.8,w+1.6);
    if(u)for(const s of [-1,1])for(const t of [-1,1])box(stoneTone,X+u+s*w*.38,h+1.7,Z+v+t*w*.38,.4,3.4,.4);
    if(u){shape(pyramid,roof,X+u,h+4.8,Z+v,w*1.75,3,w*1.75);shape(cylinder,0x9a5a3c,X+u,h+7.4,Z+v,.4,2.6,.4);}
  }
  for(const s of [-1,1])beam(0xe9e6da,[X-1+s*4,8,Z+4],[X-1+s*2,19,Z+4],.5);
  for(let i=0;i<10;i++)k.light(0xffd48a,X+24*Math.cos(tau*i/10),2.6,Z+21.5*Math.sin(tau*i/10),.6,.6,.6);
  shape(crown,0xc9c4b2,X-1,15,Z+4,4.6,4.4,4.6);box(0x2d6f92,X-1,20.4,Z+4,10,3,1);for(const e of [0,1])wordmark(k,'ATLANTIS',X-1,20.4,Z+4+(e?-.7:.7),1.6,e*Math.PI,'#eaf4f2');
  track(k,[[X-13,11,Z-3],[X-20,10,Z-8],[X-23,8,Z],[X-18,6,Z+8],[X-22,4,Z+14],[X-16,1.6,Z+18]],aqua,1.3);
  track(k,[[X+13,12,Z+1],[X+22,11,Z-3],[X+25,9.6,Z+5],[X+18,8.2,Z+9],[X+13,7,Z+3],[X+20,5.4,Z-1],[X+25,3.8,Z+8],[X+17,1.6,Z+15]],orange,1.5);
  track(k,[[X-1,8,Z-8],[X-6,7,Z-15],[X+4,5.4,Z-19],[X+11,4,Z-14],[X+6,1.6,Z-9]],0x3155a6,1.3);
  shape(cylinder,0x2b4fae,X-4,2.6,Z+17,8,4,8);
  for(const [u,v,h] of [[19,3,8],[22,4,4],[-20,3,7]])shape(cylinder,0x9fb9a4,X+u,h/2,Z+v,.9,h,.9);
  for(let i=0;i<4;i++)shape(crown,0x5fa37a,X+19,15+i*1.7,Z+3,3.4-i*.7,2.2,3.4-i*.7);shape(cylinder,0x9fb9a4,X+19,7.4,Z+3,1.1,14.6,1.1);
  // White shelter, the wave-pool wall and sunshades by the lagoon.
  box(0xeceae2,-24,2.2,11,17,4.2,14);box(0xfaf9f4,-24,4.8,11,22,.7,19);box(0x52585c,-24,5.4,11,11,.4,10);
  box(0xa5553c,21,3,29,13,6,3);
  for(let i=0;i<(detail?14:7);i++){const x=-62+i*9,z=34+Math.cos(i)*5;palm(k,x,z);shape(cone,i%2?0xf0e8d4:gold,x,3,z+6,6,2,6);shape(cylinder,ivory,x,1.4,z+6,.2,2.8,.2);if(i%2)k.light(0xffd48a,x,2.2,z+6,.7,.5,.7);}
}

function aquarium(k){
  // Blue spiral of roofs around the glazed main tank, open to the north-west.
  const {shape,box,detail}=k,cx=-7,cz=2,n=detail?22:12,at=(u,v)=>[cx-.7071*u-.7071*v,cz-.7071*u+.7071*v];
  const sky=0x6f9ac4,deep=0x4674b4,trim=0x37659c;
  const arc=(r,q,a,b,m)=>{const o=[];for(let i=0;i<=m;i++){const t=a+(b-a)*i/m;o.push([cx+r*Math.cos(t),cz+r*Math.sin(t)]);}for(let i=m;i>=0;i--){const t=a+(b-a)*i/m;o.push([cx+q*Math.cos(t),cz+q*Math.sin(t)]);}return vec(o);};
  const quarter=Math.PI/4,plan=(u,v,w,d)=>vec([[u-w/2,v-d/2],[u-w/2,v+d/2],[u+w/2,v+d/2],[u+w/2,v-d/2]].map(([a,b])=>at(a,b)));
  const look=(wall,roof)=>({style:'band',wall,glass:0x55798f,floor:5,roof,parapet:.9});
  mass(k,arc(46,28,-quarter,3*quarter,n),0,9,look(0xdfe8ec,sky));mass(k,arc(28.4,11,-quarter,3*quarter,n),0,13,look(0xcfdde4,0x7da5cb));
  mass(k,plan(21,22,42,22),0,11,look(0xdfe8ec,0x86aed0));mass(k,plan(12,36,24,13),0,8,look(0xdfe8ec,0x8f9dd0));
  mass(k,plan(24,-19,44,16),0,11,look(0xcfdde4,deep));mass(k,plan(32,-35,34,14),0,9,{style:'plain',wall:0xe9ecec,roof:0xfbfbf8,parapet:.6});
  // Greenhouse roof over the tank with its rounded brown end.
  mass(k,plan(22,0,46,20),0,16,{style:'curtain',glass:0x4f7f8f,trim:0xc9c6b4,floor:5,bay:5,roof:0x2f5f68,parapet:0});
  {const [x,z]=at(22,0);k.m.shape(gable,0x4b929a,x,16,z,46,5,20,-quarter,false,6);
  for(let i=0;i<=(detail?10:4);i++){const [u,v]=at(-1+i*46/(detail?10:4),0);shape(gable,0xd9d3bd,u,16.3,v,.6,5.1,20.6,-quarter);}}
  shape(cylinder,0xb3a58c,cx,8.5,cz,22,17,22);shape(cone,0x9c8263,cx,18.6,cz,22,4.4,22);
  if(detail)for(let i=0;i<8;i++){const t=-quarter+i*Math.PI/7;k.beam(0x5f86b0,[cx+11*Math.cos(t),13.9,cz+11*Math.sin(t)],[cx+28*Math.cos(t),13.9,cz+28*Math.sin(t)],.3);k.beam(0x5f86b0,[cx+28*Math.cos(t),9.9,cz+28*Math.sin(t)],[cx+46*Math.cos(t),9.9,cz+46*Math.sin(t)],.3);}
  // Barrel-vaulted entrance and the orange arch on the south path.
  const e=k.frame(49,-8,Math.PI/2-.12);
  for(const s of [-1,1])for(let i=0;i<4;i++)e(0xe9ecec,s*6,4,-9+i*7,.8,8,.8);
  shape(barrel,0x6b98c8,49,8,-8,28,11,13,.12);e(trim,0,8.4,13,13,1.2,.6);e(0x2a4f86,0,3.6,-8,11,7,.6);glow(k,{x:49,z:-8,yaw:Math.PI/2-.12},0,.5,-7.4,10.4,6,4);for(let i=0;i<4;i++)k.light(0xffdca0,49+(i*6-8),8.2,-8-(i*6-8)*.12,1.2,.3,1.2);
  wordmark(k,'SeaWorld',63.4,10.6,-9.7,2.8,Math.PI/2-.12,'#f3f7f8');
  for(const s of [-1,1]){shape(cylinder,gold,10+s*9,4.5,52,1.4,9,1.4);}
  const m=detail?14:7,q=(i,o)=>[10+10.5*(i/m*2-1),8.6+(5.4+o)*Math.sin(Math.PI*i/m),52];
  for(let i=0;i<m;i++){k.beam(0xe8702a,q(i,0),q(i+1,0),.4);k.beam(0xe8702a,q(i,1.8),q(i+1,1.8),.4);if(detail)k.beam(0xe8702a,q(i,0),q(i,1.8),.22);}
  wordmark(k,'SeaWorld',10,10.4,52.4,2.6,0,'#1f5fa8');box(0xe8702a,10,8.6,52,19,.5,.5);
  for(const s of [-1,1])for(let i=0;i<4;i++)palm(k,30+i*7+s,38-i*6+s*4);
}

function samudra(k){
  // Show arena under a dark faceted roof; the way in is a ruined stone arch.
  const {shape,box,detail}=k,X=2,Z=8,n=10,r=23.5;
  shape(facet,0xd9cfb8,X,3.6,Z,40,7.2,40);
  const p=(i,q,y)=>[X+q*Math.cos((i+.5)/n*tau),y,Z+q*Math.sin((i+.5)/n*tau)];
  const m=k.m;
  for(let i=0;i<n;i++){
    const a=p(i,r,8+i%2*2.2),b=p(i+1,r,8+(i+1)%2*2.2),c=p(i,6,14),d=p(i+1,6,14),s=m.next;
    m.c.setHex(i%2?0x55595d:0x494d52);for(const v of [a,b,d,c])m.vertex(...v);m.indices.push(s,s+1,s+2,s,s+2,s+3);
    k.beam(0xdedfdb,a,c,.35);
    shape(cylinder,0xcfcabb,a[0],a[1]/2,a[2],1,a[1],1);
  }
  for(let i=0;i<24;i++)if(i%4){const a=(i+.5)/24*tau;glow(k,{x:X+19.6*Math.sin(a),z:Z+19.6*Math.cos(a),yaw:a},0,1,.6,3,4.4,1);}
  k.m.shape(facet,0x3c5a86,X,14.2,Z,12.6,.9,12.6,0,false,6);
  // Rough courses stepping up to broken corners.
  const gx=-9,gz=44,stone=[0x8a7866,0x786757,0x9a8874];
  for(let j=0;j<(detail?11:6);j++){
    const size=detail?1.2:2.2,y=(j+.5)*size,half=11.4-y*.2,inner=y<6.6?4.6:y<11?Math.sqrt(Math.max(0,1-((y-6.6)/4.6)**2))*4.6:0;
    for(const s of [-1,1])box(stone[(j+(s>0?1:0))%3],gx+s*(half+inner)/2,y,gz,half-inner,size+.02,4.4-y*.08);
  }
  for(const s of [-1,1]){box(stone[1],gx+s*7.8,13.9,gz,4,1.6,3.4);box(stone[2],gx+s*8.4,15,gz,2.6,1.4,3.2);box(stone[0],gx+s*5.2,3,gz+2.8,1.6,6,1.4);}
  box(0x4a3c34,gx,8.6,gz+.6,8.4,4.2,.6);wordmark(k,'SAMUDRA',gx,8.4,gz+1.1,1.5,0,'#2fc0bd');
  for(const s of [-1,1]){k.light(0xffc46a,gx+s*5.2,6.5,gz+2.8,1,.8,1);k.light(0xffc46a,gx+s*3.6,5.8,gz,.6,.6,2);}
  for(const s of [-1,1])for(let i=0;i<3;i++)palm(k,gx+s*(15+i*5),gz+1-i*4,9);
}

function promenade(k){
  for(const [x,z] of [[-122,13],[130,14]]){
    k.building(x,z,28,32,6,ivory,0x916349,.06);
    for(const side of [-1,1])palm(k,x+side*15,z-12,11);
  }
  for(const x of [1,13])for(const z of [-74,-61])k.box(ivory,x,4,z,.65,6,.65);
  k.shape(cone,0x99563a,7,9,-67,22,6,22);
  for(let i=0;i<8;i++){
    const x=155+i*13,z=24-i*4;
    palm(k,x,z+9,8+i%3);
    k.shape(cylinder,ivory,x,1.6,z,.22,3,.22);
    k.shape(cone,i%2?gold:clay,x,3.5,z,5,2,5);
    if(k.detail)for(const side of [-1,1]){
      k.frame(x+side*1.4,z,.23)(ivory,0,.86,0,.84,.41,2.6);
      k.frame(x+side*1.4,z,.23)(teal,0,1.15,.91,.79,.37,.61);
    }
  }
  for(let j=-4;j<=4;j++){
    const x=j*19;
    k.box(0x905c3a,x,1.2,17,6,.5,1.1);
    k.box(0x905c3a,x,1.75,17.5,6,.84,.18);
    k.box(teal,x-4,3,17,.21,5,.21);
    k.light(0xffd797,x-4,5.6,17,.87,.68,.87);
  }
}

function cottages(k){
  const {building,text}=k;
  building(-125,-67,41,42,10,ivory,clay,.08);
  building(-66,-50,36,27,7,ivory,clay,.21);
  building(-21,-2,41,18,7,ivory,clay,.09);
  text('PUTRI DUYUNG',-125,7,-43,32,.08);
  // Rows of chalets along both sides of the narrow peninsula.
  for(const [x,z,n,a] of [[-135,25,7,-.34],[-51,54,4,-.39],[12,80,4,-.21],[61,87,5,.23],
    [117,63,4,.72],[143,24,5,1.76],[-41,-65,4,-.08],[20,-71,4,.1],[73,-65,5,-.1],
    [-1,-39,3,-.05],[48,64,4,.15],[4,40,4,-.14],[-76,18,4,.02],[50,-39,3,.03]]){
    for(let i=0;i<n;i++){
      const e=x+10*i*Math.cos(a),s=z-10*i*Math.sin(a);
      building(e,s,7.5,10,4.5,ivory,i%3?0x99462e:0xbd643e,a);
      if(i%3===0)palm(k,e,s-10,9);
    }
  }
  for(let i=0;i<12;i++)k.tree(54+33*Math.cos(tau*i/12),-3+25*Math.sin(tau*i/12),9);
  for(let i=0;i<7;i++)palm(k,-135+i*11,-28,11);
}

function market(k){
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if((!i && !j) || (i===2 && j===2))continue;
    k.building(i*21,j*19,15,12,4.5,ivory,(i+j)%3?clay:0x6a493a,.12);
  }
  k.shape(cone,clay,0,7,0,20,8,20);
  k.text('PASAR SENI',0,6,47,23);
}

function marina(k){
  const docks=[[-687,6870],[-684,6833],[-678,6792],[-672,6752],[-652,6717],
    [-650,6675],[-645,6634],[-644,6595],[-638,6557]];
  for(const [j,[e,n]] of docks.entries()){
    const x=e+679,z=6725-n;
    for(let i=-1;i<=1;i++)for(const side of [-1,1]){
      if((i+j+side)%4===0)continue;
      const boat=k.frame(x+i*10,z+side*11-i,.12);
      boat(ivory,0,.9,0,5,1.3,15);
      boat(blue,0,1.7,0,5.1,.65,14);
      boat(0xb9d3dc,0,2.9,1,4,2,8);
      boat(ivory,0,4,1,4.6,.46,9);
      if(k.detail && side>0)boat(ivory,0,7,0,.14,10,.14);
    }
  }
}

// Match the dry sand (+0.4 m) to the sea plane (-5 m). The index ring
// winds clockwise in east/north coordinates, so its left normal faces out.
function sandbank(edges){
  const m=builder(0,0);
  for(const edge of edges){
    for(let i=0;i<edge.length;i+=2){
      const j=Math.max(0,i-2),l=Math.min(edge.length-2,i+2);
      const dx=edge[l]-edge[j],dn=edge[l+1]-edge[j+1];
      const len=Math.hypot(dx,dn)||1, start=m.next;
      for(const [off,y,color] of [[-.7,.48,0xe7ce98],[7,-4.6,0xb09e73],[8,-4.8,0x528e83],[19,-5.1,0x0b485f]]){
        m.c.setHex(color);
        m.vertex(edge[i]-off*dn/len,y,-edge[i+1]-off*dx/len);
      }
      if(i)for(let v=start;v<start+3;v++)m.indices.push(v-4,v-3,v,v,v-3,v+1);
    }
  }
  const group=m.finish();
  group.children[0].castShadow=false;
  return group;
}

function pierEdges(polygons,detail){
  const m=builder(0,0);
  for(const [ring] of polygons){
    for(let i=0;i<ring.length;i+=2){
      const j=(i+2)%ring.length, x=ring[i],n=ring[i+1],dx=ring[j]-x,dn=ring[j+1]-n;
      const len=Math.hypot(dx,dn);
      if(!len)continue;
      const along=m.frame(x,-n,Math.atan2(dn,dx));
      along(0x84563b,len/2,1,0,len,.79,.33);
      const count=Math.ceil(len/8);
      for(let t=0;t<count;t++){
        along(0x665446,t*len/count,-1.9,0,.57,6.6,.57);
        if(detail)along(ivory,t*len/count,2,0,.18,1.2,.18);
      }
      if(detail)along(ivory,len/2,2.57,0,len,.16,.16);
    }
  }
  return m.finish();
}

export function addShore(viewport,world,coast){
  viewport.batch(world,coast.edges,e=>mapBounds(e,1,21),sandbank,{level:v=>v.height<12000?1:0});
  viewport.batch(world,coast.pier,([r])=>mapBounds(r,3,6),
    (rows,mode)=>pierEdges(rows,mode===2),{level:v=>v.height>4500?0:!v.eco && v.height<1100?2:1});
}

// Elevated route A–B–C crosses other sites. It must never erase their buildings.
export function gondola(k,id){
  const mini=id==='cableTMII';
  const points=mini?[[6161,13522],[7417,13267],[6028,13175]]:[[-298,-6637],[362,-6612],[673,-6138]];
  for(let j=0;j<2;j++){
    const [x,z]=points[j],[u,v]=points[j+1];
    const spans=mini?9:5, cars=mini?20:11, segments=4*spans;
    const at=t=>[x+(u-x)*t,28-2.5*Math.sin(Math.PI*t*spans)**2,z+(v-z)*t];
    for(let i=0;i<spans;i++){
      const [a,,b]=at(i/spans);
      k.shape(cylinder,0x8b9799,a,14,b,1.2,28,1.2);
      k.box(ivory,a,28,b,6,.7,2);
    }
    for(let i=0;i<segments;i++)k.beam(0x3a4041,at(i/segments),at((i+1)/segments),.15);
    for(let i=0;i<cars;i++){
      const [a,h,b]=at((i+.5)/cars);
      k.box(0x555451,a,h-1,b,.25,2,.25);
      k.box([clay,teal,gold][i%3],a,h-3,b,3.4,3,3.4);
      k.box(0x213b4c,a,h-2.86,b,3.55,1.5,3.55);
    }
  }
  for(const [x,z] of points){
    k.building(x,z,23,12,8,ivory,teal,0,18);
    for(const s of [-1,1])k.box(ivory,x+s*8,9,z,2,18,6);
  }
}

export const ancolSites=[
  ['dufan','Dunia Fantasi · Ancol',-318,-6345,0,285,210,64,dufan,'culture'],
  ['atlantis','Atlantis Water Adventures',425,-6310,0,142,122,35,atlantis,'culture'],
  ['seaworld','SeaWorld Ancol',856,-6120,0,62,60,27,aquarium,'culture'],
  ['samudra','Samudra Ancol',831,-6280,0,38,49,16,samudra,'culture'],
  ['putriDuyung','Putri Duyung Ancol',712,-6568,0,162,95,19,cottages,'hotel'],
  ['pasarSeni','Pasar Seni Ancol',425,-6090,0,57,52,13,market,'market'],
  ['marinaAncol','Marina Ancol',-679,-6725,0,55,192,13,marina,'transit'],
  ['pantaiAncol','Pantai dan dermaga Ancol',1390,-6820,0,252,110,15,promenade,'culture']
];
