import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_MUSICIAN, PROFILE_PKL, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, box, cheer, clamp, cone, cos, drum, fabric, floor, lerp, many, max, min, mould, pi, rattle, reed, roof, rounds, sin, step, thump, wear } from './_alat.js';

// Bull race on the field of Pangarengan, Sampang. OpenStreetMap has its outline,
// 223 by 50 metres. Two teams run along local +X, a pair of bulls and a light
// wooden sledge for each. Nobody hits the animals here.
export const ROUND=46, GO=9, START=-86, FINISH=86, LANE=5.2;
const gold=0xe9b13a, red=0xc9262b, wood=0x8b5a31, cream=0xf6ecd4;
const PAINT=[[red,gold],[0x1f7a4d,0xf0d25a],[0x2a4fa0,0xf3f0e4],[0x7c2a86,0xf0a63c]];

// Metres that team 0 or 1 has run at second `u` of round `n`.
export function run(team,n,u) {
  const top=12.6+.9*random(n*2+team,3)+(team===n%2?.5:0),v=max(0,u-GO),rise=2.6;
  const free=v<rise?top*v*v/(2*rise):top*(v-rise/2),brake=FINISH-START+2;
  if(free<=brake)return free;
  // Behind the line they slow down over 16 metres.
  const w=(free-brake)/top;
  return brake+15*(1-Math.exp(-w*top/15));
}
export const speed=(team,n,u)=>(run(team,n,u+.05)-run(team,n,u-.05))/.1;
// Teams walk to the start, race and leave behind the line.
export function pose(team,t,out) {
  const u=((t%ROUND)+ROUND)%ROUND,n=floor(t/ROUND);
  out.u=u;out.n=n;
  const enter=step(u,0,5.5);
  out.x=u<GO?START-11*(1-enter):START+run(team,n,u);
  out.z=(team?1:-1)*LANE;
  out.v=u<GO?(u<5.5?11*6*(u/5.5)*(1-u/5.5)/5.5:0):speed(team,n,u);
  out.gone=u<GO?enter*11:11+run(team,n,u);
  out.size=min(step(u,0,.8),1-step(u,40,41.5));
  return out;
}
export const winner=n=>run(0,n,GO+12)>run(1,n,GO+12)?0:1;

export function draw(k,add,site) {
  const now=()=>site.elapsed??0;
  // Rails of bamboo, start and finish.
  for(const s of [-1,1]){
    for(let x=-104;x<=104;x+=8)k.box(0xc7a660,x,.6,s*10.4,.1,1.2,.1);
    for(const y of [.55,1.1])k.box(0xd2b36e,0,y,s*10.4,208,.07,.07);
    for(let i=0;i<14;i++){
      const x=-97.5+i*15,[a,b]=PAINT[i%4];
      k.beam(0xb98f4c,[x,0,s*11.6],[x,6.4,s*11.6],.045);
      for(let j=0;j<7;j++)k.box(j%2?b:a,x+.34-.02*j,5.9-j*.55,s*11.6,.6-.06*j,.54,.03);
    }
  }
  k.box(cream,START+4,.03,0,.35,.02,20);k.box(red,FINISH,.03,0,.5,.02,20);
  for(let i=0;i<20;i++)k.box(i%2?0x22252b:0xffffff,FINISH+.8,.035,-9.5+i,.7,.02,1);
  for(const x of [START+4,FINISH])for(const s of [-1,1])k.box(red,x,2.6,s*10.9,.2,5.2,.2);
  k.box(red,FINISH,5,0,.16,1.2,21.8);k.text('KARAPAN SAPI',FINISH-.12,5,0,8,-pi/2,'#a3202f');k.text('KARAPAN SAPI',FINISH+.12,5,0,8,pi/2,'#a3202f');
  k.box(0x1f7a4d,START+4,4.8,0,.14,.9,21.8);k.text('MULAI',START+4.1,4.8,0,4.6,pi/2,'#1f7a4d');
  // Tents of the judges and the band beside the finish.
  for(const [x,z,color] of [[70,17.5,0xf3efe4],[82,17.5,red],[-60,-17.5,0x2a4fa0]]){
    const s=Math.sign(z);
    for(const a of [-1,1])for(const b of [-1,1])k.box(0x5c6168,x+a*3.8,1.4,z+b*2.2,.09,2.8,.09);
    k.shape(roof,color,x,3.4,z,8.4,1.3,5.2);k.box(wood,x,.75,z-s*1.2,5.4,.09,.9);
  }
  // Jockeys stand on the sledge between the bulls.
  for(const team of [0,1]){
    const p=add(0,0,0,UPPER_CARRY_TRAY,(q,t)=>{
      const o=pose(team,now(),q.o??={});
      q.x=o.x-1.75;q.z=o.z;q.y=.42*o.size+(o.v>1?.05*Math.abs(sin(o.gone*2.1)):0);q.size=max(.001,o.size*.88);q.lean=-.22*clamp(o.v/10,0,1);q.weight=1;
    },false,PROFILE_CHILD);
    p.jockey=team;p.tint=team?0x2a4fa0:red;
    // Two helpers hold the pair until the start.
    for(const s of [-1,1]){
      const h=add(0,0,pi,UPPER_WORK_GUARD,(q,t)=>{
        const o=pose(team,now(),q.o??={}),back=step(o.u,GO-1.2,GO+.6);
        q.x=START+2.6-11*(1-step(o.u,0,5.5))*(o.u<GO?1:0);q.z=o.z+s*(1.1+2.1*back);q.heading=s>0?pi*.75:-pi*.75;q.size=1;
        q.distance=o.u<5.5?30+o.gone:0;if(q.distance)q.heading=0;
        q.gesture=o.u>GO?UPPER_HAIL_WAVE:UPPER_WORK_GUARD;
      });
      h.tint=0x23262d;h.helper=true;
    }
  }
  const judge=add(START+5.5,-8.8,pi/2,UPPER_HAIL_WAVE,(q,t)=>{const u=now()%ROUND;q.weight=step(u,GO-3,GO-1)*(1-step(u,GO+.2,GO+1.4));});
  judge.tint=0xffffff;judge.flag=true;
  const line=add(FINISH+1.5,8.8,-pi/2,UPPER_HAIL_WAVE,(q,t)=>{const u=now()%ROUND;q.weight=step(u,GO+12,GO+13)*(1-step(u,GO+18,GO+20));});
  line.tint=0xffffff;line.flag=true;
  // The saronen band, with reeds, drums and a gong.
  for(let i=0;i<9;i++){
    const p=add(78+(i%5)*1.7,16.2+floor(i/5)*1.7,pi/2,i%3===0?UPPER_PHONE:UPPER_CARRY_TRAY,(q,t)=>{q.weight=.6+.4*Math.abs(sin(t*5+i));q.lean=.05*sin(t*2.5+i);},false,PROFILE_MUSICIAN);
    p.band=i%3;p.tint=[red,gold][i%2];
  }
  // Spectators, most of them near both ends. They cheer as the teams pass.
  for(let i=0;i<230;i++){
    const s=i%2?1:-1,x=-98+196*((floor(i/2)+.5+.6*random(i,1))/115),z=s*(12.4+(i%6<3?0:1.4)+(i%6===5?1.3:0)+.5*random(i,2));
    if(Math.abs(z)>14.4&&(x>64&&s>0||x<-55&&x>-65&&s<0))continue;
    const p=add(x,z,s*pi/2,i%5===2?UPPER_PHONE:UPPER_HAIL_WAVE,(q,t)=>{
      const o=pose(0,now(),q.o??={}),near=1-step(Math.abs(o.x-x),12,42),run=o.u>GO&&o.u<GO+18;
      q.weight=i%5===2?.8:run?.25+.75*near:.18;q.y=run&&i%3===0?.22*near*max(0,sin(t*8+i)):0;
      q.lean=.12*(run?near:0)*sin(t*6+i);
    },false,i%9===4?PROFILE_CHILD:undefined);
    if(i%7===0)p.tint=[red,0xf4efe2][i%2];
  }
  for(let i=0;i<4;i++)add(-60+(i-1.5)*1.5,-16.6,pi/2,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
}

// Madura cattle: red-brown, light legs, short horns. Harness in the team's colours.
const bull=(a,b)=>mould(({shape,rod})=>{
  const skin=0x9a5630,dusk=0x7f4526,pale=0xe2cfae;
  shape(ball,skin,0,1.02,0,1.75,.82,.68);shape(ball,skin,.55,1.2,0,.85,.78,.62);shape(ball,dusk,.42,1.52,0,.5,.34,.34);shape(ball,skin,-.62,1.05,0,.66,.8,.66);
  shape(ball,skin,.98,1.3,0,.62,.5,.36,[0,0,.5]);shape(ball,dusk,1.3,1.42,0,.52,.32,.29,[0,0,-.45]);shape(ball,0x3a2a22,1.5,1.32,0,.17,.17,.19);
  for(const s of [-1,1]){
    shape(cone,0xe9dfc6,1.17,1.68,s*.16,.08,.3,.08,[s*.35,0,.12]);shape(ball,dusk,1.1,1.5,s*.23,.12,.1,.2);shape(ball,0x18120f,1.4,1.5,s*.125,.06,.06,.05);
  }
  rod(dusk,[-.93,1.2,0],[-1.12,.62,0],.03);shape(ball,0x2a1c15,-1.13,.55,0,.1,.2,.1);
  // Collar, forehead ornament and cloth over the back.
  shape(new THREE.TorusGeometry(.33,.05,6,14),b,.76,1.2,0,1,1,1,[0,pi/2,0]);
  shape(box,a,-.05,1.4,0,.75,.1,.46);shape(box,b,-.05,1.36,0,.82,.05,.52);
  shape(cone,a,1.24,1.75,0,.1,.32,.18);shape(ball,b,1.22,1.6,0,.12,.12,.26);
  for(let i=0;i<5;i++)shape(ball,i%2?a:b,.72+.03*i,.86-.02*i,(i-2)*.1,.09,.12,.09);
  shape(ball,pale,-.05,.68,0,.95,.18,.42);
});
const leg=mould(({shape})=>{shape(drum,0x8f502c,0,-.26,0,.17,.52,.17);shape(drum,0xe2cfae,0,-.62,0,.1,.36,.1);shape(drum,0x2c2320,0,-.82,0,.13,.08,.13);});
const sledge=mould(({rod,shape})=>{
  // Two poles run from the yoke to the ground behind the jockey.
  for(const s of [-.22,.22])rod(wood,[.55,1.12,s],[-2.45,.1,s*1.3],.05);
  for(const x of [-1.95,-1.6,-1.2])rod(0xa87542,[x,.34+(x+1.95)*.3,-.34],[x,.34+(x+1.95)*.3,.34],.04);
  rod(wood,[.52,1.42,-1.05],[.52,1.42,1.05],.06);
  for(const s of [-1.05,1.05])shape(ball,gold,.52,1.42,s,.14,.14,.14);
});
const LEGS=[[.52,-.17],[.52,.17],[-.6,-.17],[-.6,.17]];

export function live(site,group,people) {
  // Four bulls race; two pairs in full dress wait behind the start.
  const herds=PAINT.map(([a,b],i)=>many(group,bull(a,b),2,undefined,i<2?'Sapi':'Sapi hias')),legs=many(group,leg,32),sledges=many(group,sledge,4);
  const dust=many(group,new THREE.IcosahedronGeometry(.5,1),40,new THREE.MeshLambertMaterial({color:0xcdb48c,transparent:true,opacity:.2,depthWrite:false}),'Debu');
  const cloth=mould(({rod,sheet})=>{rod(0xd9d0bb,[.16,1.75,.3],[.2,2.9,.3],.015);sheet(red,[.2,2.88,.3],[.2,2.35,.3],[-.55,2.35,.3],[-.55,2.88,.3]);});
  const horn=mould(({rod,shape})=>{rod(0x5c3518,[.12,1.52,0],[.5,1.4,0],.02);shape(cone,gold,.56,1.38,0,.14,.16,.14,[0,0,1.8]);});
  const kettle=mould(({shape})=>{shape(drum,0xa33425,.36,1,0,.42,.4,.42);shape(drum,0xf0e6cc,.36,1.21,0,.4,.03,.4);});
  const cap=mould(({shape})=>{shape(ball,0x1c1d22,0,1.7,0,.25,.17,.24);shape(box,red,0,1.68,0,.25,.04,.25);});
  const worn=[wear(group,people.filter(p=>p.flag),cloth),wear(group,people.filter(p=>p.band===0),horn),wear(group,people.filter(p=>p.band>0),kettle),
    wear(group,people.filter(p=>p.band!==undefined||p.helper||p.jockey!==undefined),cap)];
  const o={};
  return {
    update(t,eco) {
      const now=site.elapsed??0;
      let l=0,puff=0;
      const animal=(mesh,i,x,y,z,k,stride,swing,pitch)=>{
        mesh.put(i,x,y,z,0,k,k,k,pitch);
        LEGS.forEach(([u,v],j)=>{
          // In a gallop the front and the hind legs move almost in pairs.
          const a=swing*sin(stride+(j>1?2.4:0)+(j%2?.5:0));
          legs.put(l++,x+u*k,y+.9*k,z+v*k,0,k,k,k,a);
        });
      };
      for(const team of [0,1]){
        pose(team,now,o);
        const k=max(o.size,.001),fast=clamp(o.v/9,0,1),stride=o.gone*(fast>.3?1.75:3.4),paint=herds[(o.n*2+team)%2===0?0:1];
        for(const i of [0,1]){
          const mesh=herds[team];
          animal(mesh,i,o.x+.05*sin(stride+i),(.03+.13*fast*Math.abs(sin(stride*.5+i*.4)))*k,o.z+(i?.62:-.62)*k,k,stride+i*.6,(o.v>.2?.3+.5*fast:0)*k,.09*fast*sin(stride+i*.5));
        }
        sledges.put(team,o.x-.1,.02,o.z,0,k);
        for(let j=0;j<20;j++){
          const age=((now*1.6+j/20)%1),alive=fast*(eco&&j%2?0:1),s=(.3+1.5*age)*alive*(1-age);
          dust.put(puff++,o.x-2.4-age*o.v*.55+.4*random(j,1),.12+.8*age,o.z+(random(j,2)-.5)*(1+1.6*age),j,s,s*.75,s);
        }
      }
      for(const g of [0,1]){
        const x=-101.5,z=g?5.4:-5.4;
        for(const i of [0,1])animal(herds[2+g],i,x+.02*sin(t+i),0,z+(i?.62:-.62),1,0,0,.02*sin(t*.8+i+g));
        sledges.put(2+g,x-.1,.02,z,0,1);
      }
      for(const mesh of [...herds,legs,sledges,dust])mesh.sent();
      for(const w of worn)w(t);
    },
    hear:1000,
    cue:rounds(site,ROUND,[[.5,'saronen'],[4.6,'saronen'],[GO,'mulai'],[GO+3,'derap'],[GO+5.4,'derap'],[GO+7.8,'derap'],[GO+10.2,'derap'],[GO+13,'menang'],[29,'saronen'],[33.2,'saronen'],[37.4,'saronen'],[41.6,'saronen']])
  };
}
const beatOf=(kit,near,t,length)=>{for(let i=0;i<length;i++){if(i%4===0)thump(kit,t+i*.24,near*.6,105);rattle(kit,t+i*.24,near*(i%2?.35:.6),.05,1500);}};
export const sounds={
  saronen(kit,near) {
    const t=kit.ctx.currentTime+.02,tune=[0,2,5,7,5,9,7,5,2,5,0,2,-3,0,2,0];
    beatOf(kit,near,t,16);
    tune.forEach((n,i)=>reed(kit,t+i*.24,.25,622*2**(n/12),near));
  },
  mulai(kit,near) {const t=kit.ctx.currentTime+.02;cheer(kit,t,2.6,near);thump(kit,t,near,120);rattle(kit,t,near,.2,1200);},
  derap(kit,near) {const t=kit.ctx.currentTime+.02;for(let i=0;i<14;i++)rattle(kit,t+i*.17+(i%3)*.02,near*.55,.05,420);cheer(kit,t,2.5,near*.7);},
  menang(kit,near) {const t=kit.ctx.currentTime+.02;cheer(kit,t,4.4,near*1.2);beatOf(kit,near,t+.6,16);}
};
