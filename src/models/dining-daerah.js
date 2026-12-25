import * as THREE from 'three';
import { gable, trapeze } from './roofs.js';

// Kitchens as they look in one part of Java, on the plots of dining.js. The
// first form is a free-standing lot, the second a narrow front in a row.
const cream=0xf3e6cb,wood=0x8a5530,dark=0x4a3020,coal=0x2b3036,white=0xf8f3e8,brick=0xa94b32,tile=0x9c4c30,glass=0x3b6172,brass=0xd9a441,warm=0xffd08a,steel=0xbfc8ca;
const pot=new THREE.CylinderGeometry(.5,.4,1,10),lump=new THREE.IcosahedronGeometry(.5,0);
// Hipped roof with a long ridge along local X.
const limas=(()=>{
  const e=[[-.5,0,.5],[.5,0,.5],[.5,0,-.5],[-.5,0,-.5]],a=[-.27,1,0],b=[.27,1,0];
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute([e[0],e[1],b,e[0],b,a,e[2],e[3],a,e[2],a,b,e[1],e[2],b,e[3],e[0],a].flat(),3));
  return geo;
})();

// A cart with three kettles on charcoal, benches around it and mats beside it.
function hik(k,[,,,,accent],sign,seed,wide){
  const {box,shape,light,detail}=k,u=wide?-2.6:0,cloth=[accent,0x2f6fae,0xc4522c][seed%3];
  for(const s of [-1,1])for(const v of [-1.5,2.3])box(coal,u+s*2.9,2.5,v,.09,2.9,.09);
  shape(gable,cloth,u,3.75,.4,6.5,1.05,4.6);
  box(wood,u,2,.2,2.9,.75,1.25);
  box(dark,u,2.42,.2,3.1,.1,1.5);
  box(cream,u,3.35,2.5,5.4,.95,.05);
  sign(u,3.35,2.56,5.2,.85);
  for(const s of [-1,1])box(wood,u,1.62,.2+s*1.35,3.2,.12,.38);
  light(warm,u,3.4,.2,.24,.24,.24);
  if(wide)for(let j=0;j<2;j++){
    box([0xc99a4e,0xb5573f][j],3.4,1.16,-3+j*4.3,5,.05,3.3);
    box(wood,3.4,1.42,-3+j*4.3,2.4,.1,.9);
  }
  if(!detail)return;
  for(let i=0;i<3;i++){
    shape(pot,steel,u-.95+i*.55,2.72,-.05,.44,.5,.44);
    light(0xff6a2a,u-.95+i*.55,2.49,-.05,.36,.06,.36);
  }
  // Small parcels of rice and skewers on trays.
  for(let i=0;i<8;i++)shape(lump,i%3?0xb58a4a:0x5f8a3d,u+.5+i%4*.27,2.54,.05+(i>>2)*.4,.24,.18,.24,i);
  for(const s of [-1,1])box(coal,u+s*1.25,1.5,-.35,.12,.8,.12);
  for(const s of [-1,1])for(const v of [-.3,.75])box(coal,u+s*1.3,1.38,.2+(v>0?1.35:-1.35),.08,.45,.3);
  if(wide)for(let j=0;j<2;j++)for(let i=0;i<4;i++)shape(pot,[white,0x8a4a2a][i%2],2.6+i*.55,1.54,-3+j*4.3,.17,.17,.17);
}

// Two doors, a glass case full of dishes between them, and tiles on the wall.
function wartegal(k,[,,,wall,accent],sign,seed,wide){
  const {box,shape,light,detail}=k,w=wide?12.4:6.7,paint=[wall,0x8cc3d8,0xa9d3a0][seed%3];
  box(paint,0,3,-1.6,w,3.9,6.6);
  shape(gable,seed%2?tile:0x74808a,0,4.95,-1.5,w+1,2.1,8.6);
  box(white,0,1.75,1.74,w,1.3,.08);
  box(glass,0,2.95,1.76,w*.52,1.35,.1);
  for(const s of [-1,1])box(dark,s*w*.37,2.5,1.76,w*.14,2.75,.1);
  box(accent,0,4.45,2,w+.2,1.15,.24);
  sign(0,4.45,2.15,w*.97,1.02);
  box(accent,0,3.78,2.6,w+.2,.1,1.5);
  box(wood,0,1.6,2.9,w*.55,.12,.45);
  light(warm,0,3.62,1.86,w*.5,.08,.08);
  if(!detail)return;
  for(let i=0;i<9;i++){
    const x=(i-4)*w*.054;
    for(const y of [2.55,3.05]){
      box(white,x,y,1.86,w*.044,.05,.24);
      shape(lump,[0xc9502c,0x5f8a3d,0xe0b04a,0x7a4a2c][(i+(y>3)*2)%4],x,y+.12,1.87,w*.036,.2,.2);
    }
  }
  for(let i=-6;i<=6;i++)box(paint,i*w*.075,1.75,1.8,.04,1.25,.02);
  for(const s of [-1,1])box(accent,s*w*.37,3.72,1.82,w*.16,.35,.05);
  for(const s of [-1,1])box(coal,s*w*.22,1.36,2.9,.1,.5,.4);
}

// Central Java: a hall of teak posts below a long hipped roof, carved panels behind.
function limasan(k,[,,,wall,accent],sign,seed,wide){
  const {box,shape,light,detail}=k,w=wide?12.6:6.7;
  box(0xb0603f,0,1.18,.6,w,.16,9);
  box(wall,0,2.9,-3.3,w,3.6,4);
  for(const s of [-1,1])for(const u of wide?[.16,.47]:[.45])for(const v of [-.6,3.8])box(wood,s*w*u,2.85,v,.24,3.4,.24);
  shape(trapeze,tile,0,5.15,-.5,w+1.6,1.3,10.6);
  shape(limas,tile,0,5.8,-.5,w*.63,1.9,6.2);
  box(dark,0,4.45,3.85,w,.3,.24);
  box(accent,0,3.85,3.95,w*.66,.95,.14);
  sign(0,3.85,4.04,w*.64,.86);
  light(warm,0,4.2,1.4,w*.5,.08,.08);
  box(wood,0,2.65,-1.26,w*.9,2.9,.1);
  if(!detail)return;
  for(let i=0;i<8;i++){
    const x=(i-3.5)*w*.108;
    box(dark,x,2.65,-1.19,w*.09,2.6,.05);
    box(brass,x,3.4,-1.15,w*.06,.7,.03);
  }
  for(const s of [-1,1]){
    box(wood,s*w*.24,1.75,1.7,w*.3,.12,1);
    for(const v of [.8,2.6])box(dark,s*w*.24,1.45,v,w*.3,.42,.35);
    shape(pot,brick,s*w*.47,1.6,4.6,.7,.8,.7);
    shape(lump,0x4f7d43,s*w*.47,2.4,4.6,.95,1.1,.95);
  }
}

// East Java: a brick split gate as of Majapahit before a broad tiled house.
function pendopo(k,[,,,wall,accent],sign,seed,wide){
  const {box,shape,light,detail}=k,w=wide?12.6:6.7;
  box(wall,0,2.95,-2.6,w,3.7,5.6);
  shape(gable,tile,0,4.8,-2.3,w+1,2.7,8);
  box(glass,-w*.16,2.6,.24,w*.5,2.5,.1);
  box(dark,w*.3,2.5,.24,w*.2,2.75,.1);
  box(accent,0,4.35,1.2,w*.84,1.05,.18);
  sign(0,4.35,1.31,w*.82,.94);
  light(warm,0,3.72,.4,w*.8,.08,.08);
  const g=w*.36;
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const d=1.3-i*.28;
    box(i%2?0xbd5a3c:brick,s*(g+d/2),1.6+i*.72,4.3,d,.74,1.15-i*.18);
    if(detail)box(cream,s*(g+d/2),1.94+i*.72,4.3,d+.12,.09,1.25-i*.18);
  }
  if(!detail)return;
  for(const s of [-1,1])for(let i=0;i<(wide?3:1);i++)shape(lump,[0x4f7d43,0x6b9a48][i%2],s*(g-.8-i*.9),1.5,4.5,.8,.8,.8,i);
  for(let i=0;i<4;i++)box(wood,-w*.34+i*w*.12,2.6,.32,.08,2.5,.08);
  box(wood,-w*.2,1.8,2.2,w*.4,.12,.8);
}

// The seller of sate from Madura cooks on a cart in the shape of a boat.
function madura(k,[,,,,accent],sign,seed,wide){
  const {box,shape,light,detail}=k,w=wide?10.6:6.4;
  for(const s of [-1,1])for(const v of [-3.6,1.2])box(coal,s*w*.47,2.7,v,.1,3.3,.1);
  for(let i=0;i<(detail?8:2);i++){const n=detail?8:2;box(i%2?white:accent,(i-(n-1)/2)*w/n,4.4,-1.2,w/n,.1,5.6);}
  box(cream,0,3.6,1.7,w*.92,1.2,.05);
  sign(0,3.6,1.76,w*.9,1.08);
  const u=wide?-2:0;
  for(const [y,l,c] of [[1.75,2.6,accent],[2.05,3.2,white],[2.35,3.9,accent]])box(c,u,y,3.2,l,.31,1.15);
  for(const s of [-1,1])box(accent,u+s*2,2.85,3.2,.3,.9,.4);
  light(0xff6a2a,u-.5,2.54,3.2,1.6,.07,.5);
  if(!wide)return;
  box(wood,2.4,1.85,-1.4,4,.12,.9);
  for(const v of [-2.3,-.5])box(0xb5442a,2.4,1.45,v,4,.55,.36);
  if(!detail)return;
  for(let i=0;i<9;i++)box(0x8a4a2a,u-1.2+i*.17,2.62,3.2,.05,.07,.75);
  for(let i=0;i<5;i++)shape(pot,i%2?white:0x7a4a2c,1+i*.7,2,-1.4,.3,.18,.3);
}

export const daerah={hik,wartegal,limasan,pendopo,madura};
