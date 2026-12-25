import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_MUSICIAN, deterministicSeedHash as random } from '../human-rig-bat.js';
import { abs, ball, box, bronze, cheer, clamp, cone, cos, disc, drum, floor, max, min, mould, pi, rattle, reed, rounds, sin, step, thump, wear, wrap } from './_alat.js';

// Reog on the town square of Ponorogo, in the order of the stage: warok, jathil on
// woven horses, bujang ganong, Klana Sewandana and the peacock masks at the end.
// Only the roles of the dance, nobody in particular. Local -Z faces the regency hall.
export const ROUND=96, W=15, D=9;
const red=0xc22a2a, gold=0xe8b23a, black=0x1d1d22, white=0xf5efe1, green=0x1e7a55;
// When each group dances in the middle; outside of it they wait at the back.
export const ACTS={warok:[2,20],jathil:[18,42],ganong:[38,56],klana:[52,70],barong:[62,94]};
const on=(act,u)=>step(u,ACTS[act][0],ACTS[act][0]+3)*(1-step(u,ACTS[act][1]-3,ACTS[act][1]));
const face=(dx,dz)=>Math.atan2(-dz,dx);
const FLOOR=.62;

export function draw(k,add,site) {
  k.box(0x8a5a34,0,.3,0,W*2,.58,D*2);k.box(0xa87042,0,.6,0,W*2-.2,.04,D*2-.2);
  for(let i=-14;i<=14;i++)k.box(0x8f5d36,i,.625,0,.05,.012,D*2-.3);
  k.box(red,0,.32,-D-.02,W*2,.5,.05);for(let i=-7;i<=7;i++)k.shape(cone,gold,i*2,.3,-D-.06,.8,.42,.05,pi);
  for(const s of [-1,1])for(let i=0;i<3;i++)k.box(0x8a5a34,s*(W+.3+i*.34),.24-i*.08+.01,3,.34,.46-i*.16,3);
  // The backdrop is an open gate with peacock feathers, not a wall.
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)k.box([0x8e2f27,0xa63b2d][i%2],s*(9.6-i*.26),1.1+i*1.05,D-.7,3-i*.5,1.05,1.3-i*.12);
    k.shape(cone,gold,s*8.5,6.7,D-.7,.6,1.1,.6);
    k.box(black,s*13.6,3,D-.6,.12,6,.12);
    for(let i=0;i<6;i++)k.box([red,gold,black][i%3],s*13.6+.32,5.7-i*.62,D-.6,.6-.06*i,.58,.03);
  }
  k.box(black,0,6.2,D-.7,14.4,1.3,.3);k.box(gold,0,5.5,D-.72,14.5,.08,.34);
  k.text('REOG PONOROGO',0,6.2,D-.9,11,pi,'#a3202f');
  k.text('REOG PONOROGO',0,6.2,D-.5,11,0,'#a3202f');
  // Lamps on four poles.
  for(const x of [-W-1.6,W+1.6])for(const z of [-D-1.4,D+1]){
    k.box(0x4b5058,x,3.6,z,.16,7.2,.16);k.box(0x33373d,x,7.2,z,1.7,.12,.12);
    for(let i=0;i<4;i++)k.light(0xffe6b0,x+(i-1.5)*.42,7,z,.3,.3,.22);
  }
  // Rope in front of the audience.
  for(const s of [-1,1])for(let z=-D-6;z<=D+6;z+=3)k.box(0xb9a27a,s*(W+5),.5,z,.07,1,.07);
  for(let x=-W-5;x<=W+5;x+=2.5)k.box(0xb9a27a,x,.5,-D-6,.07,1,.07);
  k.box(0xe8dcc0,0,.95,-D-6,W*2+10,.035,.035);for(const s of [-1,1])k.box(0xe8dcc0,s*(W+5),.95,0,.035,.035,D*2+12);
  // Gamelan on the right side of the gate: frames, gongs, kettles.
  k.box(0x7b4a2a,11.4,2.35,5.4,4,.14,.14);for(const s of [-1,1])k.box(0x7b4a2a,11.4+s*2,1.5,5.4,.14,1.8,.14);
  k.shape(disc,0xb9812c,10.5,1.6,5.4,1.15,1.15,.18);k.shape(ball,gold,10.5,1.6,5.27,.26,.26,.18);k.shape(disc,0xb9812c,12.3,1.7,5.4,.8,.8,.16);k.shape(ball,gold,12.3,1.7,5.28,.2,.2,.16);
  for(let i=0;i<3;i++){k.box(0x8e2f27,-9-i*1.5,.88,5.2,1.15,.5,1.15);k.shape(drum,0xc79a3a,-9-i*1.5,1.24,5.2,.66,.3,.66);k.shape(ball,gold,-9-i*1.5,1.42,5.2,.2,.16,.2);}

  const u=()=>(site.elapsed??0)%ROUND;
  const dance=(role,i,move,gesture,profile)=>{
    const p=add(0,0,0,gesture,(q,t)=>{q.y=FLOOR;q.weight=1;q.size=1;q.lean=0;q.distance=0;move(q,u(),t);},false,profile);
    p.role=role;p.n=i;
    return p;
  };
  // Moves between a place at the back and a place in the dance.
  const go=(q,back,x,z,w,heading)=>{
    q.x=back[0]+(x-back[0])*w;q.z=back[1]+(z-back[1])*w;
    q.heading=heading;
    if(w>.02&&w<.98)q.distance=50+w*9;
  };
  for(let i=0;i<10;i++)dance('warok',i,(q,v,t)=>{
    const s=i%2?1:-1,row=floor(i/2),w=on('warok',v),stomp=abs(sin(v*2.6));
    go(q,[s*(13.2-.9*(row%2)),-3.5+row*1.7],s*(1.6+row*1.9),-3.4+(row%2)*2.8+.6*sin(v*1.3+row),w,pi/2+w*.4*sin(v*1.3));
    q.y+=.14*w*stomp;q.lean=.16*w*sin(v*2.6);
  },i%2?UPPER_WORK_GUARD:UPPER_HAIL_WAVE).tint=black;
  for(let i=0;i<12;i++)dance('jathil',i,(q,v,t)=>{
    const w=on('jathil',v),s=i%2?1:-1,a=i/12*2*pi+v*.42,wide=1-.45*step(v,30,33);
    const x=8.4*wide*cos(a),z=-1+4.8*wide*sin(a);
    go(q,[s*(4.2+.95*floor(i/2)),D-1.6],x,z,w,w>.5?face(-8.4*sin(a),4.8*cos(a)):pi/2);
    q.y+=.24*w*abs(sin(v*4.2+i%3));q.lean=.1*w*sin(v*4.2);
  },UPPER_CARRY_TRAY).tint=i%2?white:0xf0d9a0;
  for(let i=0;i<4;i++)dance('ganong',i,(q,v,t)=>{
    const w=on('ganong',v),s=i%2?1:-1,b=v*1.5+i*pi/2;
    go(q,[s*(7.4+floor(i/2)),D-2.6],6*sin(b*.6+i),-2+3.8*cos(b*.8),w,face(cos(b),-sin(b*.7)));
    // High leaps, with a full turn in the air now and then.
    const hop=wrap(v*1.15+i*.25,1);
    q.y+=w*1.15*4*hop*(1-hop);if(w>.5)q.heading+=step(hop,.1,.9)*2*pi*(floor(v*1.15+i*.25)%2);
    q.lean=.2*w*sin(b*3);
  },UPPER_HAIL_WAVE).tint=red;
  dance('klana',0,(q,v,t)=>{
    const w=on('klana',v);
    go(q,[0,D-2],3.6*sin(v*.5),-3+1.8*cos(v*.7),w,pi/2+w*1.1*sin(v*.9));
    q.y+=.08*w*abs(sin(v*2.2));q.lean=.1*w*sin(v*2.2);
  },UPPER_HAIL_WAVE).tint=0x7a1d2a;
  for(let i=0;i<5;i++)dance('barong',i,(q,v,t)=>{
    const w=on('barong',v),x=(i-2)*4.7,b=v*1.05+i*.35;
    go(q,[(i-2)*2.4,D-2.9],x+.9*sin(b),-3.3+1.3*abs(i-2)*.8+.9*cos(b*.8),w,pi/2+w*(.75*sin(b)+(v>78&&v<84?2*pi*step(v,78,84):0)));
    q.weight=.3;
  },UPPER_CARRY_TRAY).tint=black;
  // The band.
  for(let i=0;i<11;i++){
    const right=i<4,x=right?9.6+i*1.2:-12.6+(i-4)*.95,z=right?6.6:i%2?6.5:4;
    const p=add(x,z,pi/2,i%4===3?UPPER_PHONE:UPPER_CARRY_TRAY,(q,t)=>{q.y=FLOOR;q.weight=.55+.45*abs(sin(t*4.6+i*1.7));q.lean=.05*sin(t*2.3+i);},false,PROFILE_MUSICIAN);
    p.role=i%4===3?'slompret':'pengrawit';p.n=i;p.tint=black;
  }
  // The audience on three sides; the side of the gate stays open.
  const seen=(x,z,i)=>{
    const p=add(x,z,face(-x*.7,-2-z*.75),[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT,UPPER_PHONE,UPPER_HAIL_WAVE][i%5],(q,t)=>{
      const high=on('ganong',u());
      q.lean=.05*sin(t*1.5+i);q.weight=i%5===1||i%5===4?.12+.88*max(high,step(u(),88,90)*(1-step(u(),94,96)))*(.6+.4*sin(t*7+i)):.7;
    },false,i%8===5?PROFILE_CHILD:undefined);
    p.guest=true;
  };
  let n=0;
  for(let row=0;row<5;row++){
    for(let x=-19;x<=19;x+=1.18)seen(x+.4*(random(n,1)-.5),-D-7-row*1.25-.4*random(n,2),n++);
    if(row<3)for(const s of [-1,1])for(let z=-D-4;z<=D+3;z+=1.3)seen(s*(W+6+row*1.2+.3*random(n,1)),z,n++);
  }
}

// Peacock feathers on a rattan frame above the face of a tiger, 2.3 metres high.
// The dancer bites into a strap, so everything moves with the head.
export const merak=mould(({shape,rod,sheet})=>{
  const back=0x2f5a3c,feather=[0x2f7d52,0x3b9364,0x256a47,0x4aa06b];
  for(let j=0;j<4;j++)for(let i=0;i<=22-j*3;i++){
    const count=22-j*3,a=pi*(.5+(i/count-.5)*(1.12-.08*j)),r=2.28-.42*j,c=cos(a)*r*.82,h=sin(a)*r;
    const b=.05-.03*j,color=feather[(i+j)%4];
    sheet(color,[b,1.95,c*.12],[b,2+h*.93,c-.1],[b+.01,2+h,c],[b,2+h*.93,c+.1]);
    shape(ball,0xc9a13c,b+.02,2+h*.94,c,.04,.17,.14);shape(ball,0x1f6fae,b+.035,2+h*.94,c,.04,.11,.095);shape(ball,0x142457,b+.05,2+h*.94,c,.04,.06,.055);
  }
  sheet(back,...Array.from({length:15},(_,i)=>{const a=i/14*pi;return [-.04,2+2.05*sin(a),1.66*cos(a)];}));
  // The peacock itself in the middle, with a string of beads.
  shape(ball,0x1c5fa8,.16,2.95,0,.3,.6,.3);rod(0x1c5fa8,[.17,3.1,0],[.3,3.55,0],.06);shape(ball,0x1c5fa8,.33,3.6,0,.16,.14,.12);shape(cone,gold,.46,3.6,0,.05,.14,.05,[0,0,-pi/2]);
  for(const s of [-1,1])for(let i=0;i<9;i++)shape(ball,i%2?gold:white,.24,2.35+.6*sin(i/8*pi*.5),s*(.12+i*.1),.07,.07,.07);
  // Tiger head: orange with black stripes, white cheeks, a black mane.
  shape(ball,black,-.02,1.85,0,.62,.95,1.12);
  shape(ball,0xdf8427,.2,1.86,0,.62,.68,.82);shape(ball,white,.44,1.68,0,.3,.36,.6);shape(ball,0x8e1f1f,.52,1.58,0,.24,.13,.42);shape(ball,0x2a1a18,.6,1.83,0,.12,.1,.18);
  for(const s of [-1,1]){
    shape(ball,0xdf8427,.1,2.2,s*.33,.14,.22,.22);shape(ball,0xffffff,.45,1.98,s*.18,.13,.15,.17);shape(ball,0x15130f,.51,1.98,s*.18,.06,.08,.08);
    for(let i=0;i<3;i++)rod(black,[.36-.12*i,2.13-.06*i,s*(.12+.1*i)],[.3-.12*i,2.02-.08*i,s*(.28+.08*i)],.018);
    for(let i=0;i<3;i++)shape(cone,white,.61,1.6,s*(.04+.07*i),.04,.09,.04,[pi,0,0]);
  }
  // Red cloth covers the shoulders of the dancer.
  shape(new THREE.CylinderGeometry(.24,.34,.55,10,1,true),red,0,1.15,0);shape(new THREE.CylinderGeometry(.345,.345,.06,10,1,true),gold,0,.9,0);
});
const horse=mould(({shape,rod,sheet})=>{
  // Flat plaited bamboo, worn at the hip.
  for(const s of [-.27,.27]){
    sheet(white,[-.62,.62,s],[.5,.62,s],[.58,.95,s],[-.05,1,s],[-.62,.98,s]);
    sheet(white,[.42,.9,s],[.62,.9,s],[.84,1.4,s],[.66,1.52,s],[.5,1.35,s]);
    sheet(white,[.66,1.52,s],[.62,1.32,s],[.98,1.16,s],[1.04,1.26,s]);
    rod(red,[-.62,.62,s],[.5,.62,s],.02);rod(red,[.5,1.35,s],[.4,1,s],.03);rod(black,[.66,1.54,s],[.44,1.05,s],.035);shape(ball,black,.8,1.36,s,.04,.05,.03);
    for(let i=0;i<4;i++)shape(ball,i%2?gold:red,-.4+i*.24,.8,s*1.04,.12,.12,.03);
  }
  rod(black,[-.62,.95,0],[-.95,.55,0],.05);
  // Headcloth, sash.
  shape(drum,black,0,1.69,0,.25,.09,.23);shape(cone,gold,.06,1.82,0,.12,.2,.2);shape(new THREE.CylinderGeometry(.18,.2,.1,10),red,0,1.02,0);
});
const warok=mould(({shape,rod})=>{
  shape(new THREE.CylinderGeometry(.19,.27,.55,10),black,0,.72,0);shape(new THREE.CylinderGeometry(.19,.19,.12,10),0x9c2424,0,1.02,0);
  // The thick white cord in front.
  for(const s of [-.05,.05])for(let i=0;i<6;i++)shape(ball,white,.24,.98-i*.1,s,.09,.12,.09);
  shape(drum,black,0,1.7,0,.27,.1,.25);shape(cone,black,-.05,1.82,0,.2,.2,.2);shape(ball,0x2a211d,.1,1.5,0,.09,.14,.16);
});
const ganong=mould(({shape,rod})=>{
  shape(ball,0xb8241f,.07,1.57,0,.24,.3,.27);shape(ball,0xb8241f,.23,1.56,0,.13,.08,.07);
  for(const s of [-1,1]){shape(ball,white,.18,1.62,s*.065,.07,.08,.08);shape(ball,0x111111,.215,1.62,s*.065,.03,.04,.04);}
  // Long black hair over the back.
  shape(ball,black,-.04,1.68,0,.33,.3,.37);shape(ball,black,-.17,1.4,0,.16,.62,.34);
  shape(box,black,.02,1.18,0,.3,.42,.38);shape(box,red,.02,1.4,0,.31,.05,.39);shape(box,gold,.02,.98,0,.31,.04,.39);
});
const klana=mould(({shape,rod})=>{
  shape(ball,0xc0302a,.06,1.57,0,.22,.27,.23);shape(drum,gold,0,1.72,0,.28,.08,.27);shape(cone,gold,0,1.93,0,.22,.4,.22);for(const s of [-1,1])shape(cone,gold,-.02,1.76,s*.15,.08,.26,.05,[s*.4,0,0]);
  shape(new THREE.CylinderGeometry(.2,.28,.5,10),green,0,.78,0);shape(new THREE.CylinderGeometry(.21,.21,.1,10),gold,0,1.05,0);shape(new THREE.CylinderGeometry(.14,.24,.13,10),gold,0,1.36,0);
  // The whip Samandiman, held up.
  rod(gold,[.16,1.75,.3],[.24,2.15,.3],.025);rod(red,[.24,2.15,.3],[.55,2.45,.32],.016);rod(red,[.55,2.45,.32],[.95,2.3,.34],.012);
});
const blangkon=mould(({shape})=>{shape(drum,black,0,1.7,0,.26,.11,.24);shape(ball,red,-.13,1.68,0,.08,.08,.08);});
const slompret=mould(({rod,shape})=>{rod(0x5c3518,[.13,1.5,0],[.44,1.4,0],.017);shape(cone,gold,.5,1.38,0,.12,.13,.12,[0,0,1.8]);});
const kendang=mould(({shape})=>{shape(new THREE.CylinderGeometry(.19,.23,.72,12).rotateX(pi/2),0x8e2f27,.36,1,0);for(const s of [-1,1])shape(disc,0xf0e6cc,.36,1,s*.36,s>0?.4:.46,s>0?.4:.46,.02);});

export function live(site,group,people) {
  const of=(...roles)=>people.filter(p=>roles.includes(p.role)),v=()=>(site.elapsed??0)%ROUND;
  const worn=[
    wear(group,of('barong'),merak,{name:'Dadak merak',glow:.4,sway:(p,t)=>on('barong',v())*.34*sin(v()*2.1+p.n*.7)}),
    wear(group,of('jathil'),horse,{name:'Kuda lumping',glow:.35}),wear(group,of('warok'),warok),wear(group,of('ganong'),ganong),wear(group,of('klana'),klana,{glow:.35}),
    wear(group,of('slompret','pengrawit'),blangkon),wear(group,of('slompret'),slompret),wear(group,of('pengrawit').filter(p=>p.n<7&&p.n>3),kendang)
  ];
  return {
    update(t) {for(const w of worn)w(t);},
    glow:night=>1+1.6*night,
    hear:900,
    cue:rounds(site,ROUND,[...Array.from({length:19},(_,i)=>[.3+i*5,i%2?'reog2':'reog']),[45,'sorak'],[88.4,'sorak']])
  };
}
// Drum, two kettles in turn, gong and a reed. A tune made for this scene.
function play(kit,near,tune) {
  const t=kit.ctx.currentTime+.02,beat=.3125;
  for(let i=0;i<16;i++){
    if(i%8===0)bronze(kit,t+i*beat,96,near,2.6);
    bronze(kit,t+i*beat,i%2?466:392,near*.42,.5);
    if(i%4!==3)thump(kit,t+i*beat,near*(i%4?.4:.75),i%4===2?150:100);
    if(i%4===2)rattle(kit,t+(i+.5)*beat,near*.4,.06,1100);
  }
  tune.forEach(([at,length,n])=>reed(kit,t+at*beat,length*beat*.96,587*2**(n/12),near*.9));
}
export const sounds={
  reog:(kit,near)=>play(kit,near,[[0,3,7],[3,1,8],[4,2,7],[6,2,3],[8,4,1],[12,4,0]]),
  reog2:(kit,near)=>play(kit,near,[[0,2,0],[2,2,1],[4,3,3],[7,1,7],[8,2,8],[10,2,7],[12,4,3]]),
  sorak(kit,near){cheer(kit,kit.ctx.currentTime+.02,3.4,near);}
};
