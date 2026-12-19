import * as THREE from 'three';

import { strips } from '../cgk-layout.js';

const concrete=0xb8bdb9, blue=0x294e65, yellow=0xffc947, white=0xf5f4eb;
const cylinder=new THREE.CylinderGeometry(.5,.5,1,18);
const tanker=cylinder.clone().rotateZ(Math.PI/2);
const flare=new THREE.CylinderGeometry(.5,.24,1,16);
const vault=new THREE.CylinderGeometry(.5,.5,1,18,1,false,Math.PI/2,Math.PI).rotateX(Math.PI/2);

const markings={
  0:['111','101','101','101','111'],2:['111','001','111','100','111'],
  4:['101','101','111','001','001'],5:['111','100','111','001','111'],
  6:['111','100','111','101','111'],7:['111','001','010','010','010'],
  L:['100','100','100','100','111'],R:['110','101','110','101','101']
};
function threshold(box,label,half,dir){
  for(const [i,char] of [...label].entries()){
    for(const [r,line] of markings[char].entries()){
      for(let c=0;c<3;c++)if(line[c]==='1'){
        const x=half-(i===2?82:119)+r*5;
        const z=(i===2?0:i===0?-7:7)+(c-1)*2.9;
        box(white,-dir*x,1.34,dir*z,5.03,.08,2.93);
      }
    }
  }
}

export function runway({box,light,detail,frame},id){
  const half=strips[id].length/2,south=id==='southStrip',third=id==='thirdStrip';
  box(0x505961,0,.78,0,half*2,1,60);
  box(0x78828a,0,.72,146,2*half-80,.9,34);
  box(yellow,0,1.2,146,2*half-80,.08,1);
  const exits=third?[-1391,-810,0,640,1230,1391]:[-1640,-1230,-820,-410,0,410,820,1230,1640];
  for(const x of exits){
    const length=third?146:south?(x>=0&&x<=410?480:146):x>=-820?580:146;
    box(0x727d85,x,.7,length/2,32,.82,length);
    box(yellow,x,1.15,length/2,1,.06,length);
    if(third && (x===-1391||x===1230)){
      box(0x737e85,x,.68,397,34,.78,502);
      box(yellow,x,1.1,397,1,.06,502);
    }
    for(const sign of [-1,1]){
      const turn=frame(x+sign*18,126,sign*.785);
      turn(0x737e85,0,.69,0,25,.79,52);
    }
  }
  const ends=strips[id].code.split('/');
  if(south)ends.reverse();
  threshold(box,ends[0],half,1);
  threshold(box,ends[1],half,-1);
  for(let x=-half+152;x<half-140;x+=50)box(white,x,1.32,0,26,.07,1.25);
  for(const s of [-1,1]){
    box(white,0,1.32,s*28,2*half-10,.07,.82);
    for(let i=0;i<12;i++)box(white,(half-33)*s,1.33,(i-5.5)*4,30,.08,2.1);
    for(let j=0;j<2;j++)box(white,(half-325)*s,1.33,j?13:-13,45,.08,6);
    for(let x=-half;x<=half;x+=detail?55:110){
      light(0xfff2ce,x,1.7,s*30,2.4,.85,1.4);
      if(x<half-40 && x>-half+40)light(0x427aff,x,1.4,146+s*16,1.9,.7,1.4);
    }
    for(let j=-5;j<=5;j++)light(0x47ffae,s*(half-7),1.6,j*5,1.8,.55,2.5);
    for(let j=1;j<=12;j++)light(j<4?0xff4e3a:0xffdfac,s*(half+j*30),1.7,0,2,.65,j%4?5:25);
  }
}

export function apron({box,light,actor},id){
  const n=+id.at(-1),wide=n===3,w=wide?1290:745;
  box(0x899294,0,.82,202,w,.72,76);
  box(yellow,0,1.55,206,w,.1,.8);
  // Complete the turn from the outboard north taxi links to T2 and T3.
  if(n!==1){
    const edge=wide?670:400;
    box(0x899294,edge-14,.78,206,62,.72,34);
    box(yellow,edge-14,1.56,206,32,.1,.8);
  }
  for(let i=-3;i<=3;i++){
    const x=i*w/7;
    box(concrete,x,10,97,.85,20,.85);
    light(0xffedbf,x,20,97,6,1,2);
    for(let j=0;j<4;j++)box(white,x+j*3,1.62,163,.36,.12,11);
  }
  // Service road runs behind the parked aircraft.
  for(let i=0;i<3;i++){
    actor(({box,shape,light})=>{
      const paint=[0xf8bd30,0x1ca5b5,white][i];
      const length=[4,12,8][i];
      box(paint,0,1,0,length,1.1,2.5);
      box(white,length/2-1,1.94,0,2,1.5,2.45);
      box(blue,length/2-1,2.12,0,2.04,.76,2.48);
      if(i===1)box(blue,0,2.12,0,11.8,1.2,2.42);
      if(i===2)shape(tanker,white,-1,2.2,0,5.8,2.3,2.3);
      if(!i)for(let j=1;j<=3;j++){
        box(blue,-j*3.7,.68,0,3.6,.3,1.7);
        box(0xc4cbd1,-j*3.7,1.32,0,3,1.25,1.6);
      }
      for(const side of [-1,1])for(const x of [-1,1])box(0x233138,x*(length/2-.85),.55,side*1.1,.95,.95,.45);
      light(0xffd361,length/2-1,2.8,0,.46,.33,.45);
    },(g,t)=>{
      const a=t*.027+i*2.09;
      g.position.set((w/2-18)*Math.sin(a),1.54,178+6*Math.cos(a));
      g.rotation.y=Math.atan2(6*Math.sin(a),(w/2-18)*Math.cos(a));
    });
  }
}

export function facilities({box,shape,light,text,detail},id){
  if(id==='cgkTower'){
    shape(cylinder,concrete,0,6,0,44,12,44);
    shape(cylinder,white,0,34,0,14,66,14);
    shape(flare,concrete,0,64,0,31,11,31);
    shape(cylinder,blue,0,72,0,29,7,29);
    shape(cylinder,white,0,76,0,33,1.5,33);
    box(blue,0,81,0,.9,11,.9);
    light(0xff4747,0,87,0,1.5,1.5,1.5);
    for(let j=0;j<12;j++)box(white,14*Math.cos(j*Math.PI/6),72,14*Math.sin(j*Math.PI/6),.6,7,.6);
    return;
  }
  const cargo=id==='cgkCargo';
  box(0x939c9b,0,.59,0,755,1,330);
  for(let i=-1;i<=1;i++){
    const x=i*239,z=-54,h=cargo?15:33;
    box(concrete,x,h/2,z,225,h,151);
    if(!cargo)shape(vault,0xc4dce4,x,h,z,229,34,153);
    else box(blue,x,h,z,230,1,155);
    box(blue,x,h*.5,22,210,h*.86,1);
    for(let j=-5;j<=5;j++){
      box(white,x+j*19,h*.5,23,1.2,h,2);
      if(cargo)for(let row=0;row<3;row++)box([0xd16d41,0x2b7787,white][(j+row+6)%3],x+j*18,3,50+row*14,13,4,5);
      if(detail)light(0xffe6ae,x+j*19,h-1,24,3,.65,1);
    }
    text(cargo?'KARGO':'GMF AEROASIA',x,h-2,24.5,56);
    box(yellow,x,1.2,99,.9,.12,128);
  }
}

export function skytrain({box,frame,actor,text}){
  // T1 – integrated station – T2 – T3. Coordinates relative to the north runway.
  const stops=[[-460,1615],[-642,1260],[-420,822],[1080,925]];
  const route=new THREE.CatmullRomCurve3(stops.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'catmullrom',.26);
  for(let j=0;j<100;j++){
    const p=route.getPoint(j/100),q=route.getPoint((j+1)/100);
    const rail=frame((p.x+q.x)/2,(p.z+q.z)/2,Math.atan2(p.z-q.z,q.x-p.x));
    rail(concrete,0,10,0,p.distanceTo(q)+1,1.2,8);
    for(const side of [-2,2])rail(blue,0,10.7,side,p.distanceTo(q)+1,.3,1.7);
    if(j%3===0)rail(concrete,0,5,0,2,10,3);
  }
  stops.forEach(([x,z],i)=>{
    const a=route.getTangent(i/3),station=frame(x,z,Math.atan2(-a.z,a.x));
    station(blue,0,9,0,69,3,15);
    station(white,0,16,0,73,1,17);
    for(const j of [-30,-15,0,15,30])for(const side of [-7,7])station(concrete,j,8,side,.8,16,.8);
    text(['T1','KA BANDARA','T2','T3'][i],x,17,z,13);
  });
  for(const side of [-1,1])actor(({box,light})=>{
    for(let i=-1;i<=1;i++){
      box(white,i*12,1.9,0,11.7,3.4,2.9);
      box(blue,i*12,2.3,0,11.75,1.3,2.97);
      box(0xe99823,i*12,.98,0,11.75,.4,3);
    }
    for(const end of [-18,18])light(0xffedbd,end,1,0,.2,.3,2);
  },(g,t)=>{
    const time=(t+(side>0?180:0))%360,u=Math.min(time,360-time);
    const i=u<45?0:u<95?1:2,start=[0,45,95][i],end=[45,95,180][i];
    const f=(i+THREE.MathUtils.smoothstep(u,start+5,end-5))/3;
    const p=route.getPoint(f),a=route.getTangent(f);
    g.position.set(p.x-side*2*a.z,10.8,p.z+side*2*a.x);
    g.rotation.y=Math.atan2(-a.z,a.x);
  });
}
