import { UPPER_CHAT, UPPER_HAIL_WAVE, UPPER_PHONE, UPPER_WORK_GUARD, deterministicSeedHash as random } from '../human-rig-bat.js';
import { box, cone, mould, pi, sin, wear } from './_alat.js';

// The toll plaza where the one-way system ends or begins. Local +X runs along
// the road to the east, the two carriageways lie between z -13 and z +13.
const dark=0x23282d, white=0xf3f1ea, blue=0x2456a6, orange=0xff6a1f, teal=0x007d78;
export const ROUND=30;
export function draw(k,add) {
  // A gantry over all lanes. Its board shows both directions of the season.
  for(const s of [-1,1])k.box(0x8d959b,-34,4.4,s*15.6,.5,8.8,.5);
  k.box(0x8d959b,-34,8.5,0,.5,.6,31.6);
  k.box(teal,-34,7.3,0,.24,1.9,24);
  k.text('SATU ARAH KM 70 – KM 414',-34.14,7.62,0,21,-pi/2,'#007d78');
  k.text('SATU ARAH KM 414 – KM 70',-33.86,7.62,0,21,pi/2,'#007d78');
  k.box(0xffd23c,-34,6.75,0,.26,.34,21);
  // Cones along the shoulders guide everybody towards the gates.
  for(const s of [-1,1])for(let i=0;i<34;i++){
    const x=-66+i*2.3,z=s*(14.3+.06*Math.max(0,i-22));
    k.box(dark,x,.05,z,.44,.06,.44);k.shape(cone,orange,x,.45,z,.36,.78,.36);k.shape(cone,white,x,.52,z,.26,.26,.26);
  }
  // Command post on the southern shoulder.
  const x=-14,z=21.5;
  k.box(0x6b7177,-15,-.02,21.6,46,.1,12.4);
  for(const a of [-1,1])for(const b of [-1,1])k.box(white,x+a*4,1.4,z+b*2.2,.1,2.8,.1);
  k.box(blue,x,2.9,z,8.6,.22,5);k.box(white,x,2.5,z-2.52,8.2,.66,.06);
  k.text('POS PENGAMANAN MUDIK',x,2.5,z-2.56,7.6,pi,'#173f86');
  k.box(0x8a5a36,x,.8,z-.6,4,.08,.9);k.box(0x30363b,x-1,1.1,z-.6,.7,.5,.08);k.box(0x30363b,x+1,1.1,z-.6,.7,.5,.08);
  k.box(dark,-27,2.2,18,.14,4.4,.14);k.box(0xc0392b,-27,3.7,18,.12,1.5,3.6);
  k.text('LAJU PELAN',-27.1,3.7,18,3.2,-pi/2,'#c0392b');k.text('LAJU PELAN',-26.9,3.7,18,3.2,pi/2,'#c0392b');
  for(let i=0;i<5;i++)add(x-2+i,z+.4,pi/2,i%2?UPPER_CHAT:UPPER_PHONE,null,true);
  for(let i=0;i<9;i++)add(-31+i*3.7,16.1,pi/2,i%3?UPPER_WORK_GUARD:UPPER_HAIL_WAVE,(p,t)=>{p.weight=.4+.55*Math.abs(sin(t*1.9+i*.8));},true).vest=true;
  for(let i=0;i<6;i++)add(-24+i*3.7,-16.2,-pi/2,i%2?UPPER_WORK_GUARD:UPPER_HAIL_WAVE,(p,t)=>{p.weight=.4+.55*Math.abs(sin(t*1.7+i));},true).vest=true;
  // Reporters and families of the officers.
  for(let i=0;i<12;i++)add(-6+i*.95,17.6+1.4*random(i,2),pi/2+.5*(random(i,3)-.5),[UPPER_PHONE,UPPER_CHAT,0][i%3],(p,t)=>{p.lean=.03*sin(t+i);});
}
const vest=mould(({shape})=>{shape(box,0xf4d21c,0,1.22,0,.25,.46,.4);shape(box,0xe9edf0,0,1.14,0,.255,.05,.405);shape(box,0xe9edf0,0,1.3,0,.255,.05,.405);});
export function live(site,group,people) {
  return {
    update:wear(group,people.filter(p=>p.vest),vest,{glow:.5,name:'Rompi'}),
    queue(a,t) {
      ['patwal','patwal','ambulance','truckBak','mpv'].forEach((type,i)=>a.vehicle(type,-34+i*7.2,0,26,0,type==='truckBak'?0xf08a24:0xffffff,false,0,type==='patwal'?1.83:type==='ambulance'?2.55:0));
      for(let i=0;i<5;i++)a.vehicle('motoSport',4+i*1.7,0,25.6,pi/2,0x29394a);
    }
  };
}
export const sounds={};
