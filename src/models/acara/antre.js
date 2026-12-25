import { UPPER_CHAT, UPPER_DINE, UPPER_HAIL_WAVE, UPPER_PHONE, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_PKL, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, box, clamp, cone, cos, drum, floor, mould, pi, sin, wear, wrap } from './_alat.js';

// Travellers wait for the ferry during the exodus: lanes of motorcycles, cars,
// coaches and lorries that move up when a deck has room. Local +X is the way to
// the ships. `yard` holds half the length and half the width in metres.
const grey=0x5b6167, white=0xf3f1ea, blue=0x2456a6, yellow=0xffb21f, dark=0x23282d;
export const ROUND=32;
const paints=[0xf2f2ee,0x23272c,0xb9bec1,0x9a2f2a,0x35506e,0xe7e8e4,0x6a7075];
// Kind, metres between two vehicles, and where the lane lies across the yard.
export function lanes({yard:[,d]}) {
  const kinds=['moto','moto','mpv','mpv','mpv','busCoach','mpv','mpv','truckBak','mpv'],width=3.7;
  const count=Math.min(kinds.length,floor((2*d-7)/width));
  return Array.from({length:count},(_,i)=>({kind:kinds[i],pitch:{moto:3.1,mpv:6.1,busCoach:13.6,truckBak:9.4}[kinds[i]],z:-d+3+i*width,turn:i*7.3%ROUND}));
}

export function draw(k,add,site) {
  const [w,d]=site.yard,rows=lanes(site);
  k.box(grey,0,-.02,0,2*w,.1,2*d);
  rows.forEach(({z,kind},i)=>{
    for(let x=-w+4;x<w-9;x+=6)k.box(white,x,.045,z+1.85,2.6,.02,.1);
    k.box(dark,w-7.5,2.5,z+1.85,.12,5,.12);
    k.box(kind==='moto'?0x2c7f4e:kind==='mpv'?blue:0xa5402c,w-7.4,4.7,z,.1,.95,3);
    k.text(kind==='moto'?'MOTOR':kind==='mpv'?'MOBIL '+i:kind==='busCoach'?'BUS':'TRUK',w-7.46,4.7,z,2.6,-pi/2,kind==='moto'?'#2c7f4e':kind==='mpv'?'#2456a6':'#a5402c');
  });
  k.box(dark,w-7.5,5.3,0,.16,.16,2*d-2);
  // The way in with a banner, and an information board.
  for(const s of [-1,1])k.box(dark,-w+1.2,3,s*(d-1),.18,6,.18);
  k.box(0x007d78,-w+1.2,5.3,0,.1,1.3,2*d-2);
  k.text(site.sign,-w+1.12,5.3,0,Math.min(26,2*d-5),-pi/2,'#007d78');
  k.text('SELAMAT JALAN',-w+1.28,5.3,0,Math.min(20,2*d-6),pi/2,'#007d78');
  // Lamp posts, the yard works around the clock.
  for(const s of [-1,1])for(let i=0;i<4;i++){const x=-w+9+i*(2*w-20)/3,z=s*(d-.7);k.box(dark,x,3.6,z,.14,7.2,.14);k.box(dark,x,7.2,z-s*.8,.12,.12,1.7);k.light(0xfff1cf,x,7.08,z-s*1.4,.9,.1,.5);}
  // A post for health and safety beside the free strip.
  const u=-w*.45,v=d-2.6;
  for(const a of [-1,1])for(const b of [-1,1])k.box(white,u+a*3,1.35,v+b*1.7,.1,2.7,.1);
  k.box(blue,u,2.8,v,6.6,.2,4);k.box(white,u,2.45,v-2.02,6.4,.6,.06);
  k.text('POSKO MUDIK',u,2.45,v-2.06,5.4,pi,'#173f86');
  k.box(0x8a5a36,u,.8,v-1,3,.08,.8);
  // Stalls with drinks and noodles.
  for(const [i,x] of [0,1,2].map(i=>[i,u+11+i*6])){
    k.box([0xc0392b,0x2d8a57,0xe08a1e][i],x,2.3,v,3.2,.14,2.6);
    for(const a of [-1,1])k.box(dark,x+a*1.5,1.15,v+1.1,.06,2.3,.06);
    k.box(0x8a5a36,x,.55,v-.2,2.6,1.1,1.1);
    for(let j=0;j<6;j++)k.shape(drum,[0x3d8b55,0xd9b45c,0xb8483b][j%3],x-1+j*.4,1.24,v-.2,.17,.3,.17);
    add(x,v+.75,pi/2,0,null,false,PROFILE_PKL);
    for(let j=0;j<4;j++)add(x-1.2+j*.8,v-1.5-.3*random(i*9+j,3),-pi/2,j%2?UPPER_DINE:UPPER_CHAT);
  }
  for(let i=0;i<3;i++)add(u-1+i,v+.1,pi/2,UPPER_CHAT,null,true);
  // Families stretch their legs between the lanes. Nobody stands where cars move.
  rows.forEach(({z,kind},r)=>{
    if(kind==='busCoach'||kind==='truckBak')return;
    for(let i=0;i<floor(w/2.6);i++){
      const n=r*50+i,x=-w+6+i*5+1.6*random(n,1);
      if(x>w-11)break;
      add(x,z+1.85+.16*(random(n,2)-.5),random(n,4)*2*pi,[UPPER_CHAT,UPPER_PHONE,0,UPPER_HAIL_WAVE][n%4],(p,t)=>{p.lean=.04*sin(t*.9+n);p.weight=.5+.4*sin(t*.6+n);},false,n%6===4?PROFILE_CHILD:undefined).bag=n%3===0;
    }
  });
  // Staff at the head of the lanes wave them on.
  for(let i=0;i<3;i++)add(w-4.6,-d+6+i*(2*d-12)/2,pi,i%2?UPPER_HAIL_WAVE:UPPER_WORK_GUARD,(p,t)=>{p.weight=.45+.5*Math.abs(sin(t*1.8+i));},true);
}

// A rucksack in front of the feet and a cardboard box tied with string.
export const luggage=mould(({shape,rod})=>{
  shape(box,0x3a6ea5,.42,.24,-.16,.3,.46,.34);shape(ball,0x2d5682,.42,.46,-.16,.3,.16,.32);
  shape(box,0xc09258,.42,.17,.24,.36,.32,.4);shape(box,0xe9dcb8,.42,.17,.24,.37,.33,.05);
});

export function live(site,group,people) {
  const bags=wear(group,people.filter(p=>p.bag),luggage,{name:'Bawaan'}),rows=lanes(site),[w]=site.yard;
  return {
    update:bags,
    // Vehicles of the street, see street-activity.js.
    queue(a,t) {
      rows.forEach(({kind,pitch,z,turn},r)=>{
        const clock=t+turn,round=floor(clock/ROUND),move=clamp((clock%ROUND)/4.5,0,1),front=w-12;
        const pairs=kind==='moto'?[-.75,.75]:[0];
        for(let i=0;front-i*pitch>-w+4;i++){
          const x=front-(i+1)*pitch+move*pitch,n=wrap((i-round)*5+r*3,91);
          if(x>front-.2||x<-w+4)continue;
          pairs.forEach((side,j)=>{
            const type=kind==='moto'?['motoPillion','moto','motoSport'][(n+j)%3]:kind==='mpv'?['mpv','car','suv','mpv','hatch'][n%5]:kind;
            a.vehicle(type,x+(j%2)*.7,0,z+side,0,kind==='busCoach'?[0xb4392f,0x2f6bb0,0x2d8a57][n%3]:paints[(n+j)%7],move===1&&kind!=='moto');
            if(kind==='moto')a.box(x+(j%2)*.7-.72,1.02,z+side,0,.42,.4,.5,[0xc56a2c,0x3a6ea5,0x4f7a45][(n+j)%3]);
            else if(kind==='mpv'&&n%3===0)a.box(x,1.95,z,0,1.45,.4,1.05,[0x3a6ea5,0xc56a2c,0x4f7a45][n%3]);
          });
        }
      });
    }
  };
}
export const sounds={};
