import * as THREE from 'three';

import { flag } from './street-life.js';
const tank=new THREE.CylinderGeometry(.83,.83,1.77,10);
const cream=0xf7eed6,coal=0x34393d,glass=0x33536a,red=0xbb462b,gold=0xffb730;
const round=new THREE.IcosahedronGeometry(.5,1);
const tyre=new THREE.CylinderGeometry(.31,.31,.16,10).rotateZ(Math.PI/2);
const canopy=new THREE.ConeGeometry(.5,1,8);

export function parking(box,x,z,count,y=1.14){
  const colors=[cream,0x34414c,0x9f3727,0x88959b,0x1a5d84];
  box(0x838481,x,y-.26,z,count*2.8,.52,5.4);
  for(let i=0;i<count;i++){
    const u=x+(i-(count-1)/2)*2.8;
    box(cream,u-1.34,y+.03,z,.09,.06,5);
    if(i%6===3)continue;
    const color=colors[i%5];
    box(coal,u,y+.29,z,1.86,.45,3.64);
    box(color,u,y+.65,z,1.84,.63,4.28);
    box(glass,u,y+1.14,z-.22,1.68,.57,2.78);
    box(color,u,y+1.46,z-.22,1.64,.15,2.47);
    for(const side of [-1,1])box(cream,u+side*.61,y+.74,z+2.15,.42,.22,.08);
  }
}

function person(k,x,z,color,helmet=false){
  k.box(coal,x,1.52,z,.37,.81,.28);
  k.box(color,x,2.17,z,.54,.68,.34);
  k.shape(round,helmet?0x138544:0xb57b50,x,2.72,z,.44,.45,.44);
  if(helmet)k.box(coal,x,2.73,z+.17,.35,.15,.1);
}
export function streetLife(k,x,z){
  const {box,shape}=k;
  for(let i=0;i<3;i++){
    const u=x+i*1.6;
    for(const v of [-.62,.62])shape(tyre,coal,u,1.46,z+v,1,1,1);
    box(i===1?red:coal,u,1.76,z,.48,.41,1.54);
    box(0x229957,u,2,z+.56,.5,.53,.22);
    box(cream,u,2.1,z+.69,.3,.16,.05);
    person(k,u+.52,z-.34,0x14804a,true);
  }
  for(const i of [0,1]){
    const u=x-3-i*3.5,color=i?red:0x138783;
    box(color,u,1.94,z,1.8,.81,.89);
    box(0xb9dddb,u,2.53,z,1.53,.57,.77);
    box(gold,u,2.9,z,1.97,.14,1.1);
    box(coal,u,3.18,z,.07,1.48,.07);
    shape(canopy,color,u,4,z,3.14,1.07,3.14);
    for(const s of [-1,1])shape(round,coal,u,1.49,z+s*.48,.73,.73,.16);
    person(k,u+.9,z-.83,cream);
    if(k.detail)k.text(i?'SATE':'BAKSO',u,2,z+.46,1.38);
  }
}

// Road-facing plots selected from low-rise blocks in the regional tiles.
// Each row holds an estate, a village and a commercial frontage.
const plots=[
  [[-9451,5631,4.648],[-9521,5869,1.429],[-9531,7220,3.937]],
  [[-13828,12424,-3.044],[-14294,12165,3.12],[-14943,12279,.829]],
  [[-4242,22797,5.814],[-4105,23778,3.165],[-3421,22868,6.178]],
  [[-1917,42719,1.157],[-1503,42196,2.972],[-2667,41641,2.147]],
  [[26545,12365,-1.9],[26841,10181,1.316],[27123,10447,-2.005]],
  [[2182,31308,5.663],[2109,30382,6.099],[3341,29927,.723]]
];
const styles=[
  ['cluster','Kompleks perumahan · Gerbang keamanan',34,28,estate],
  ['kampung','Kampung · Gang dan musala',27,22,village],
  ['ruko','Ruko · Warung, bengkel dan minimarket',23,11,shops]
];
export const housing=plots.flatMap((row,i)=>row.map((pose,j)=>{
  const [id,name,w,d,draw]=styles[j];
  const label=id==='kampung' && i===4?'Masjid lingkungan · Kampung Bekasi':i===j?name:'';
  return [id+i,label,...pose,w,d,19,draw,'landmark'];
}));

function estate(k){
  const {box,building,tree,text}=k;
  box(0xa4b578,0,.55,0,68,.7,56);
  box(0x75797b,0,1,0,8,.25,56);
  for(const s of [-1,1]){
    box(cream,19.5*s,1.65,26,28,1.8,.42);
    box(0x746256,s*5,3.2,24,1.4,5.4,2);
    for(let j=-2;j<=2;j++){
      const z=j*9.7-2;
      building(s*15,z,8,12,5,cream,0x825043,-s*Math.PI/2);
      building(s*28,z,8,10,4,0xe2b179,0x535459,-s*Math.PI/2);
      box(0xdad3be,6.4*s,1,z,5,.25,4);
      tree(s*7,z+3.4,5);
    }
  }
  box(0x7c8681,0,1,-2,4,.26,1);
  box(0x475553,0,5.8,24,12,1.4,3.8);
  text('TAMAN ASRI',0,5.8,25.94,7);
  building(.1,21,2.5,3.8,3,cream,red);
  for(let j=0;j<6;j++)box(j%2?cream:red,-1.7-j*.51,2,23,.51,.17,.15);
}

function village(k,id){
  const mosque=Number(id.at(-1))%2===0;
  const {box,building,tree,shape}=k;
  box(0xbca98a,0,.66,0,54,.85,44);
  for(const s of [-1,1]){
    box(cream,s*2,3.38,21,.74,4.62,.9);
    box(red,s*2,5.77,21,1.16,.46,1.24);
    box(coal,s*1.89,1.13,0,.41,.08,39);
    if(k.detail)flag(k,s*3,20,5.4);
  }
  box(red,0,5.37,21,4.4,.96,.82);
  k.text('SELAMAT DATANG',0,5.37,21.45,4.1);
  for(const s of [-1,1]){
    box(0xd4c8ad,s*13,1.1,0,25,.12,2.8);
    for(const j of [s,2*s]){
      for(const i of [-2,-1,1,2]){
        if(i>0 && j===2)continue;
        const u=i*11.6-Math.sign(i)*4.6,z=j*10-Math.sign(j)*3.55;
        const h=3.4+.44*((i*j+5)%4);
        building(u,z,9.4,7.8,h,i%2?cream:0xe8bd91,[0x985438,0x904728,0xc66943][(i+j+5)%3],0,1);
        if(k.detail){
          if(i*j%2===0){
            for(const side of [-1,1])box(coal,u+1.5+side*.61,h+2,z,.14,2.93,.14);
            shape(tank,0xdc712d,u+1.5,h+4,z,1,1,1);
          }else{
            box(coal,u,h+3.1,z,.09,4.6,.09);
            for(let b=-2;b<=2;b++)box(coal,u,h+5.36,z+b*.24,1.42,.06,.07);
            box(coal,u,h+5.36,z,.07,.07,1.34);
          }
          box(cream,u-2,h,z-Math.sign(j)*4.16,1.38,.69,.44);
          box(coal,u-2,h,z-Math.sign(j)*4.41,.86,.41,.06);
          if(j===-1){
            k.beam(coal,[u-3,3.04,-1.72],[u+3,3.04,-1.72],.035);
            for(const t of [-1,1])box(0x804728,u+t*3,2,-1.72,.08,2.3,.09);
            for(let t=0;t<5;t++)box([red,cream,glass,gold,0x41854e][t],u-2+t,2.59,-1.72,.74,.95,.09);
          }
        }
        if(k.detail)box(0x498077,u,3.5,z-Math.sign(j)*4.33,5,.17,1.25);
      }
    }
    tree(s*24,-2,7);
  }
  building(13,16,15,9,mosque?8:5,cream,null);
  if(mosque){
    shape(canopy,0x246653,13,10,16,16,4,11);
    shape(canopy,0x33886e,13,12,16,10,4,8);
    box(gold,13,14,16,.23,2,.23);
    for(let i=-2;i<=2;i++)box(cream,13+i*3,4.6,21,.35,8,.35);
  }else{
    shape(round,0x239175,13,6,16,8,7,8);
    box(gold,13,10,16,.23,2,.23);
  }
  box(cream,23,6,16,1.8,12,1.8);
  shape(canopy,0x239175,23,13,16,3,3,3);
  k.text(mosque?'MASJID':'MUSALA',13,mosque?7:4.9,21.3,6);
}

function shops(k){
  const {box,building,text}=k;
  box(0xc4b8a1,0,.64,0,46,1,22);
  const names=['WARUNG NASI','BENGKEL','TOKO CAT','MINIMARKET','APOTEK','KOPI'];
  for(let i=0;i<6;i++){
    const x=(i-2.5)*7.42,h=4*[2,2,3,4,3,2][i],color=[red,glass,gold,0x255dac,0x35826c,0x945438][i];
    building(x,-3.4,7.35,13,h,i%2?cream:0xf2c580,null,0,1);
    box(color,x,5,3.53,7.35,1.5,.65);
    box(color,x,4.1,4.45,7.36,.2,2.7);
    text(names[i],x,5,3.89,6.85);
    if(i===1)for(let j=0;j<3;j++)box(coal,x+2,1.36+.44*j,4,1,.4,1);
    if(i===3)for(let j=0;j<3;j++)box([red,gold,glass][j],x,6+j*.23,3.5,7.3,.23,.41);
  }
  streetLife(k,-10,8);
  parking(box,12,7.8,6);
}
