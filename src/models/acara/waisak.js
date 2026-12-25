import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_CARRY_TRAY, PROFILE_ELDER, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, box, bronze, clamp, cone, cos, drum, floor, many, max, min, mould, pi, rounds, sin, step, wear } from './_alat.js';

// The evening of Waisak on the lawn of Taman Lumbini, with the temple behind the
// altar. The congregation prays with candles, then paper lanterns rise together.
// Local -Z faces the temple, 280 metres away.
const gold=0xe0ae3e, white=0xfbf6ea, wood=0x7b4a2a, stone=0x8d887c, saffron=[0xc8611c,0xb5521a,0x9c3d1c,0xd27a24];
const FLAG=[0x2b5fb0,0xf2c53a,0xc8342c,0xffffff,0xe8812c];
export const ROUND=130;
// The Buddhist era counts from 544 before our era.
export const era=(now=Date.now())=>new Date(now+7*3600e3).getUTCFullYear()+544;

function altar(k) {
  k.box(stone,0,.3,-25,22,.6,7);k.box(white,0,.62,-25,21,.06,6.4);
  for(let i=0;i<3;i++)k.box([wood,0x8a552f,0x9a6236][i],0,.95+i*.55,-26.2-i*.5,12-i*3,.62,1.5);
  for(let i=0;i<3;i++)k.box(gold,0,1.24+i*.55,-25.44-i*.5,12-i*3,.05,.04);
  // The wheel of the teaching.
  for(let i=0;i<32;i++){const a=i/32*2*pi;k.light(gold,1.45*cos(a),4.3+1.45*sin(a),-27.4,.3,.3,.16);}
  for(let i=0;i<8;i++){const a=i/8*2*pi;k.beam(gold,[.25*cos(a),4.3+.25*sin(a),-27.4],[1.4*cos(a),4.3+1.4*sin(a),-27.4],.06);k.shape(ball,gold,1.72*cos(a),4.3+1.72*sin(a),-27.4,.26,.26,.2);}
  k.shape(ball,gold,0,4.3,-27.4,.6,.6,.3);k.beam(gold,[0,2.3,-27.4],[0,2.9,-27.4],.16);
  // Flowers, candles and incense.
  for(let i=0;i<46;i++)k.shape(ball,[0xffffff,0xf4c430,0xf08bb0,0xf6e7c1][i%4],(i%23-11)*.5+.2*random(i,3),1.34+floor(i/23)*.56,-25.5-floor(i/23)*.5,.34,.3,.34);
  for(let i=-6;i<=6;i++)if(i){k.shape(drum,0xfff3d2,i*.85,.86,-23.2,.12,.42,.12);k.light(0xffc65a,i*.85,1.14,-23.2,.09,.17,.09);}
  k.text('WAISAK '+era()+' BE',0,.36,-21.45,8,0,'#8a5a12');
  // Poles with the flag of six bands, along the lawn.
  for(const s of [-1,1])for(let i=0;i<7;i++){
    const x=s*24.5,z=-24+i*7.4;
    k.box(0xd9d2c2,x,2.8,z,.09,5.6,.09);
    for(let j=0;j<5;j++)k.box(FLAG[j],x+s*(.2+j*.3),5,z,.3,1.1,.03);
    for(let j=0;j<5;j++)k.box(FLAG[j],x+s*1.7,4.56+j*.22,z,.3,.22,.03);
    k.shape(cone,gold,x,5.75,z,.16,.3,.16);
  }
}

const lamps=[];
export function draw(k,add,site) {
  altar(k);
  // Monks in front, the congregation behind them in white, an aisle in the middle.
  const facing=(x,z,gesture,tint,extra)=>{
    const n=x*7+z*3,p=add(x,z,pi/2,gesture,(q,t)=>{
      const u=(site.elapsed??0)%ROUND;
      // Heads bow at the end of the prayer, and all look up to the lanterns.
      q.lean=.32*step(u,20,24)*(1-step(u,34,38))+.02*sin(t*.7+n)-.1*step(u,46,52)*(1-step(u,104,112));
      q.weight=.85;
    },false,extra);
    p.tint=tint;
    return p;
  };
  for(let row=0;row<4;row++)for(let col=0;col<14;col++){
    const x=(col-6.5)*1.25+Math.sign(col-6.5)*1.2,z=-18+row*1.5;
    facing(x,z,UPPER_CARRY_TRAY,saffron[(row+col)%4],PROFILE_ELDER).monk=true;
  }
  for(let row=0;row<11;row++)for(let col=0;col<18;col++){
    const n=row*18+col,x=(col-8.5)*1.55+Math.sign(col-8.5)*1.2+.3*(random(n,1)-.5),z=-10+row*1.95+.4*(random(n,2)-.5);
    const p=facing(x,z,UPPER_CARRY_TRAY,n%5===2?0xe9dcc3:n%11===4?0xdfe5ea:0xfaf6ec);
    p.candle=n%3!==2;
  }
  // Those who let the lanterns go stand around the lawn.
  lamps.length=0;
  for(let i=0;i<34;i++){
    const s=i%2?1:-1,x=s*(18+1.4*(floor(i/2)%2)),z=-14+floor(i/2)*1.95;
    const p=add(x,z,s*pi/2+pi/2+(s>0?pi/2:-pi/2),UPPER_HAIL_WAVE,(q,t)=>{const u=(site.elapsed??0)%ROUND;q.weight=.35+.65*step(u,30,40)*(1-step(u,60,66));});
    p.heading=s>0?pi:0;p.tint=i%3?0xf5efe2:0xc9b38a;
    lamps.push([x-s*.55,z]);
  }
  // Guests walk quietly along the path at the back.
  for(let i=0;i<16;i++)add(0,16+i%2*1.6,i%2?pi:0,UPPER_CHAT,(q,t)=>{
    const lap=42,d=(i*2.7+t*.8)%lap;
    q.x=(i%2?-1:1)*(d-lap/2);q.distance=20+t*.8;q.size=clamp(min(d,lap-d)/1.5,.001,1);
  });
}

// Paper lanterns: lit near the ground, then up in a long line with the wind.
const COUNT=300, RISE=1.35;
export function lantern(i,u,out) {
  const first=lamps.length||34,at=lamps[i%first]??[0,0],group=floor(i/first),near=group===0;
  const start=42+group*4.2+3.4*random(i,5),v=u-start;
  const x=near?at[0]:-20+40*random(i,6),z=near?at[1]:-17+36*random(i,7);
  const h=v<=0?0:RISE*(v-1.2*(1-Math.exp(-v/1.2)));
  out.y=(near?1.75:1.9)+h;
  out.x=x+h*.16*(1+.4*random(i,8))+.9*sin(u*.3+i)*step(h,2,14);
  out.z=z-h*.1*(1+random(i,9))+.9*cos(u*.26+i*2)*step(h,2,14);
  // The paper fills with warm air. High up the flame goes out.
  out.size=step(u,start-(near?16:5),start-(near?10:1.5))*(1-step(v,58,70));
  out.v=v;
  return out;
}
export function live(site,group,people) {
  const paper=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true});
  const shell=mould(({shape})=>{
    shape(new THREE.CylinderGeometry(.42,.3,.95,9,1,true),0xffb455,0,0,0);
    shape(new THREE.SphereGeometry(.42,9,3,0,2*pi,0,pi/2),0xf08a35,0,.47,0,1,.4,1);
    shape(ball,0xfff0b8,0,-.36,0,.3,.24,.3);
  });
  // Bright at the flame, darker at the top.
  const c=shell.attributes.color,p=shell.attributes.position;
  for(let i=0;i<p.count;i++){const k=1.1-.42*(p.getY(i)+.5);c.setXYZ(i,c.getX(i)*k,c.getY(i)*k,c.getZ(i)*k*.9);}
  const flock=many(group,shell,COUNT,paper,'Lampion');
  flock.castShadow=false;
  const robes=wear(group,people.filter(p=>p.monk),mould(({shape})=>{
    // The robe leaves the right shoulder free and falls to the ankles.
    shape(new THREE.CylinderGeometry(.2,.31,1.02,10),0xb8551d,0,.66,0);
    shape(new THREE.CylinderGeometry(.21,.22,.34,10),0xd0702a,0,1.2,-.05,1,1,1.1,[.22,0,0]);
    shape(ball,0xb98a63,0,1.66,0,.21,.22,.19);
  }));
  const out={};
  return {
    update(t,eco) {
      const u=(site.elapsed??0)%ROUND,count=eco?COUNT*.45:COUNT;
      for(let i=0;i<COUNT;i++){
        lantern(i,u,out);
        const k=i<count?out.size*(1+.04*sin(t*3+i)):0;
        flock.put(i,out.x,out.y,out.z,i,k,k,k,.06*sin(t+i),.06*cos(t*.8+i));
      }
      flock.sent();robes(t);
    },
    stage(dt,{night}) {flock.visible=night>.12;paper.opacity=clamp(night*1.6,0,1);},
    glow:night=>1+1.5*night,
    hear:900,
    cue:rounds(site,ROUND,[[3,'genta'],[12,'genta'],[21,'genta'],[33,'genta'],[42,'genta'],[62,'genta'],[84,'genta'],[108,'genta']])
  };
}
export const sounds={
  // One stroke on a singing bowl.
  genta(kit,near){const t=kit.ctx.currentTime+.02;bronze(kit,t,174,near,6);bronze(kit,t+.02,261,near*.45,4.5);}
};
