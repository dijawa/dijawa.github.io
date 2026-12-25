import { UPPER_CHAT, UPPER_DINE, UPPER_HAIL_WAVE, UPPER_PHONE, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_ELDER, deterministicSeedHash as random } from '../human-rig-bat.js';
import { box, cos, drum, floor, mould, pi, sin, wear, wrap } from './_alat.js';
import { luggage } from './antre.js';

// Crowds with their bags in front of a station or along the coaches of a bus
// terminal. Local +Z faces the street. `yard` is half the length and the width.
const white=0xf3f1ea, blue=0x2456a6, dark=0x23282d, mats=[0x3a7ca8,0xb8483b,0x4d8a55,0xc99a3a];
export const ROUND=60;
export function draw(k,add,site) {
  const [w,d]=site.yard,b=-d+3.2;
  k.box(0x9ba09f,0,-.03,0,2*w,.08,2*d);
  // The arch with the name, and two tents with rows of chairs.
  for(const s of [-1,1])k.box(blue,s*6,2.6,b-1.4,.5,5.2,.5);
  k.box(blue,0,5.1,b-1.4,12.5,1.3,.4);k.text(site.sign,0,5.1,b-1.18,11.4,0,'#2456a6');
  k.box(0x0f4f49,0,3.98,b-1.4,11.4,.56,.2);k.text('MUDIK AMAN SAMPAI TUJUAN',0,3.98,b-1.28,6.4,0,'#0f4f49');
  // A queue between ropes that turns twice before the gate.
  const lane=Math.min(9,w*.5);
  for(let r=0;r<4;r++)for(let i=0;i<=6;i++){
    const x=-lane+i*lane/3,z=b+1+r*1.5;
    k.shape(drum,0xc9ccd0,x,.5,z,.06,1,.06);
    if(i<6&&!(r%2?i===0:i===5)||r===0||r===3)if(i<6)k.box(0x1f4f93,x+lane/6,.92,z,lane/3,.05,.03);
  }
  for(let i=0;i<48;i++){
    const r=floor(i/16),u=(i%16)/15,s=r%2?-1:1;
    add(s*(lane*(1-2*u)),b+1.75+r*1.5,s>0?0:pi,[UPPER_PHONE,0,UPPER_CHAT][i%3],(p,t)=>{p.lean=.03*sin(t*.8+i);},false,i%9===5?PROFILE_CHILD:i%11===7?PROFILE_ELDER:undefined).bag=i%2===0;
  }
  for(const s of [-1,1]){
    const x=s*(w-6),z=b+3;
    for(const a of [-1,1])for(const c of [-1,1])k.box(white,x+a*4,1.4,z+c*2.6,.1,2.8,.1);
    k.box(s<0?0x2d8a57:blue,x,2.95,z,8.6,.2,5.8);k.box(white,x,2.55,z+2.92,8.2,.6,.06);
    k.text(s<0?'RUANG TUNGGU MUDIK':'POSKO KESEHATAN',x,2.55,z+2.96,7.2,0,'#173f86');
    for(let i=0;i<14;i++){
      const u=x-3+(i%7),v=z-1.2+floor(i/7)*1.7;
      k.box(0x36618f,u,.45,v,.5,.07,.5);k.box(0x36618f,u,.75,v-.24,.5,.6,.06);
      if(i%4!==2)add(u,v+.42,-pi/2,[UPPER_PHONE,UPPER_CHAT,UPPER_DINE][i%3]);
    }
  }
  // Families on mats with everything they bring home.
  const free=Math.max(1,floor((2*w-6)/4.4));
  for(let i=0;i<free*2;i++){
    const x=-w+4+(i%free)*4.4+.8*(random(i,1)-.5),z=d-5.4+floor(i/free)*3+.4*(random(i,2)-.5);
    if(z>d-1.2)continue;
    k.box(mats[i%4],x,.04,z,2.7,.03,1.9);
    k.box([0xc09258,0x3a6ea5][i%2],x+.9,.26,z-.55,.6,.44,.44);k.box(0x8b3a44,x+.35,.22,z-.6,.4,.36,.34);
    for(let j=0;j<4;j++)add(x-1+j*.52,z+(j%2?.45:-.3),j%2?pi/2:-pi/2,j%2?UPPER_CHAT:UPPER_DINE,null,false,j===3&&i%2?PROFILE_CHILD:undefined);
  }
  // Newcomers stream in from the street, wave and turn to the queue.
  const lap=2*w-4;
  for(let i=0;i<40;i++){
    const speed=.75+.35*random(i,7),z=1.2+2.6*random(i,8),s=i%2?1:-1;
    add(0,z,s>0?0:pi,i%5?0:UPPER_HAIL_WAVE,(p,t)=>{
      const at=wrap(i*lap/40+t*speed,lap);
      p.x=s*(at-lap/2);p.z=z+.3*sin(at*.4+i);p.distance=200+t*speed;p.size=Math.max(.001,Math.min(1,Math.min(at,lap-at)/2));
    },false,i%9===4?PROFILE_CHILD:undefined).carry=i%3!==1;
  }
  for(let i=0;i<4;i++)add(-3+i*2,b-.2,-pi/2,i%2?UPPER_WORK_GUARD:UPPER_HAIL_WAVE,(p,t)=>{p.weight=.5+.4*sin(t*1.6+i);},true);
}
const trolley=mould(({shape,rod})=>{
  shape(box,0xa53a46,-.42,.36,.2,.24,.56,.4);rod(0x9aa0a4,[-.36,.62,.2],[-.16,.94,.2],.012);
  for(const s of [-1,1])shape(box,0x222222,-.42,.05,.2+s*.14,.08,.09,.04);
  shape(box,0x3a6ea5,-.2,1.2,0,.2,.44,.32);
});
export function live(site,group,people) {
  const worn=[wear(group,people.filter(p=>p.bag),luggage,{name:'Bawaan'}),wear(group,people.filter(p=>p.carry),trolley,{name:'Koper'})];
  const [w,d]=site.yard;
  return {update(t){for(const f of worn)f(t);},
    queue(a) {
      // Coaches stand ready beside the yard of a terminal.
      if(site.coaches)for(let i=0;i<floor(2*w/14.5);i++)a.vehicle('busCoach',-w+8+i*14.5,0,d+2.2,pi,[0xb4392f,0x2f6bb0,0x2d8a57,0xd98a1f][i%4]);
      else for(let i=0;i<5;i++)a.vehicle(i%2?'taxi':'mpv',-w+4+i*6.4,0,d+1.6,pi,i%2?0x3f8fd0:0xd9dad5,true);
    }};
}
export const sounds={};
