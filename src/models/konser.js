import { groundShader } from '../relief.js';
import * as THREE from 'three';
import { builder } from './venues.js';
import {
  UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD,
  PROFILE_MUSICIAN, PROFILE_CONSTRUCTION, PROFILE_PKL, PROFILE_TOURIST, deterministicSeedHash as random
} from './human-rig-bat.js';

// A concert of a made-up band inside Jakarta International Stadium. Local -Z
// is the stage end. Local height 0 is the pitch and the plaza at the east gate.
const BASE=1.8;
export const place=[2772.5,-6199.5,BASE,-1.32,200,150,60,20,35,'Jakarta International Stadium',
  {reach:330,far:4200,detail:760,view:[2774,-6232,128,11,42,11],portrait:[2773,-6231,108,6,47,8],start:20}];

const pi=Math.PI, tau=2*pi, {sin,cos,abs,min,max,floor,hypot,exp}=Math;
const smooth=THREE.MathUtils.smoothstep, clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const mod=(a,n)=>((a%n)+n)%n;

// One clock for light, screens, jumps and music: 120 beats a minute.
export const BEAT=.5, BAR=2, LOOP=144;
export const ACTS=[['hitungan',0],['pembukaan',10],['cepat',26],['pelan',58],['menanjak',98],['klimaks',106],['gelap',138]];
export const actAt=T=>{let i=ACTS.length-1;while(ACTS[i][1]>T)i--;return i;};
const steps=(from,to,by)=>Array.from({length:floor((to-from)/by)+1},(_,i)=>from+i*by);
export const FLAMES=[10,12,14,18,22,...steps(26,54,4),...steps(106,136,2)];
export const PUFFS=[10,26,42,106,114,122,130], CONFETTI=[10,106,122];
// Seconds since the last hit of a list, or a large number.
function since(list,T){let age=99;for(const t of list)if(t<=T)age=T-t;return age;}
const within=(T,a,b,c,d)=>smooth(T,a,b)*(1-smooth(T,c,d));

// Pairs of colours, a new one on every fourth bar.
const pairs=[[0xffb347,0xff3b2f],[0x18d8ff,0xff2f9e],[0x9a5bff,0x45ffb0],[0xff7a2a,0x16c9c0],[0xff3fa4,0x3f6bff],
  [0x2a5cf0,0xffa860],[0x6a45f0,0xff8fb0],[0xdfe9ff,0x4f86ff],[0xff3528,0xffc23f],[0xffd05a,0xff4fa0],[0xff2b2b,0xffffff]].map(p=>p.map(c=>new THREE.Color(c)));
const paletteAt=T=>T<10?7:T<26?0:T<58?1+floor((T-26)/8)%4:T<98?5+floor((T-58)/16)%2:T<106?7:T<138?[8,9,4,10][floor((T-106)/8)]:7;

// Everything that is on at second T of the round.
export function levels(T,out={}){
  const beat=T/BEAT,f=beat%1,kick=exp(-3.2*f);
  out.beat=beat;out.kick=kick;out.act=actAt(T);
  out.jump=max(.9*within(T,10,10.6,24,26.5),within(T,26,27,56.5,59),.35*within(T,99,104,105.3,105.8),1.1*within(T,106,106.5,136.5,138.6));
  out.sway=within(T,59,64,97,100);
  out.phone=max(.3*(1-smooth(T,9.4,10)),.3*smooth(T,139,143.5),within(T,62,74,97,101));
  out.stick=max(.25*(1-smooth(T,9.4,10)),.25*smooth(T,139,143.5),within(T,10,10.4,58,62),.07*within(T,60,66,97,99),within(T,99,105,105.4,105.9),within(T,106,106.2,137,139));
  const show=max(within(T,10,10.15,56.5,59),.34*within(T,57,61,98,99),.55*within(T,98,99,104.8,105.4),1.1*within(T,106,106.15,136.6,138.4));
  out.level=show*(out.sway>.5?.92+.08*kick:.72+.28*kick);
  out.laser=max(within(T,30,30.4,57,58),.6*within(T,99,101,104.8,105.3),within(T,110,110.3,136,138));
  out.spark=within(T,106,106.3,136,138);
  return out;
}

// The bowl of the stadium as its model draws it, see `stadium` in regional-icons.js.
const TOP=66;
export function curve(t,r){
  const x=abs(sin(t)),z=abs(cos(t)),d=r*z<=41*x?r/x:41*z+Math.sqrt(r*r-41*41*x*x);
  return [sin(t)*d,cos(t)*d];
}
const oval=(t,r)=>[sin(t)*r,cos(t)*(11+r)];
const seat=(t,u)=>{const a=curve(t,50),b=oval(t,132);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)];};
const inside=(x,z,r)=>hypot(x,max(0,abs(z)-41))<r;

// Stage plan in metres.
const DECK=2.5, FLOOR=.12, FRONT=-43, BACK=-66, RUN=2.2, B=[0,-8,6.2];
export const onStage=(x,z)=>(abs(x)<26&&z>BACK&&z<FRONT)||(abs(x)<RUN&&z>=FRONT&&z<B[1])||hypot(x-B[0],z-B[1])<B[2];
const taken=(x,z)=>z<FRONT+5.2||(abs(x)<RUN+1.5&&z<B[1])||hypot(x-B[0],z-B[1])<B[2]+1.6
  ||(abs(x)<7.4&&z>20.4&&z<32)||(abs(x)<7&&abs(z-52.5)<4)||towers.some(([a,b])=>max(abs(x-a),abs(z-b))<2.4)
  ||abs(abs(x)-19)<.9||abs(z-15.5)<1;
const towers=[[-27,8],[27,8],[-27,40],[27,40]];

// Where every member of the audience stands. Shuffled, so any first part of the
// list is an even, thinner crowd.
export function audience(){
  const list=[];
  let n=0;
  for(let j=0;j<131;j++)for(let i=0;i<94;i++){
    n++;
    const z=-38+j*.94+.5*(random(n,1)-.5),x=(i-46.5)*.94+.5*(random(n,2)-.5);
    if(!inside(x,z,44.4)||taken(x,z))continue;
    // Tight at the barricade, looser at the back.
    if(random(n,3)>1.1-.34*smooth(z,-10,75))continue;
    list.push([x,0,z]);
  }
  const floorCount=list.length;
  for(let i=0;i<30;i++){
    if(i===10||i===20)continue;
    for(let t=random(i,7)*.01;t<tau;){
      const f=.25+.5*random(n,4),[x,z]=seat(t,(i+f)/30),[a,b]=seat(t+.001,(i+f)/30);
      const speed=hypot(a-x,b-z)/.001;
      n++;
      // Aisles are painted on every eighth part, and black cloth covers the seats behind the stage.
      if(floor(t/tau*128)%8&&abs(t-pi)>.24&&random(n,5)<.93)list.push([x,2+(TOP-7)*i/30+1.967*.38*f,z]);
      t+=(1.18+.3*random(n,6))/speed;
    }
  }
  const order=(from,to)=>list.slice(from,to).map((p,i)=>[random(i+from,8),p]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);
  return {floor:order(0,floorCount),stands:order(floorCount)};
}

// The singer walks down the runway for the slow song, and back for the climax.
export function singer(T,out={}){
  const u=clamp((T-34)/20,0,1)-clamp((T-99)/20,0,1);
  out.moving=u>0&&u<1;out.back=T>=99;
  out.z=-46.2+38.2*u;
  out.x=2.2*sin(T*pi/8)*(1-smooth(T,30,33.8)+smooth(T,119.2,123));
  out.walked=(clamp((T-34)/20,0,1)+clamp((T-99)/20,0,1))*38.2;
  return out;
}

// Moving heads and lasers. Every period divides the round, so nothing jumps at its end.
export const HEADS=48, LASERS=24;
const hero={},turn=(T,period,phase=0)=>sin(tau*T/period+phase);
export function beam(i,T,scale,L,o){
  o.tone=i%2;o.width=.055;
  if(i<16){
    // The rear truss draws fans in the sky, inside the opening of the roof.
    const u=(i-7.5)/7.5,quick=1-L.sway;
    o.x=u*24;o.y=25;o.z=-61;o.length=125;
    o.dx=u*(.14+.26*turn(T,16))+.2*quick*turn(T,4,i*.42)+.12*turn(T,8,i*.8);
    o.dy=1;o.dz=.72+.14*turn(T,8,i*.3)+.07*quick*turn(T,4,i*pi);
    const count=T<10?.4*smooth(T*1.7,i,i+1)*(1-smooth(T,9.5,9.9)):0;
    o.level=max(count,L.level*(L.sway>.5?.8:.55+.45*abs(turn(T,4,i*pi/4))));
  }else if(i<26){
    // Towards the audience. The same spots light the people, see `uSpot`.
    const j=i-16,s=j%2?1:-1,k=floor(j/2);
    o.x=s*(5+5*k);o.y=22.5;o.z=-44.5;
    const a=s*(6+6.5*k)+9*turn(T,8,j*1.3),b=-14+k*9+15*turn(T,16,j*2.1)+4*turn(T,4,j);
    o.dx=a-o.x;o.dy=1.4-o.y;o.dz=b-o.z;o.length=hypot(o.dx,o.dy,o.dz);o.width=.085;
    o.level=L.level*(1-.75*L.sway);
  }else if(i<34){
    // Search lights on the two long beams of the roof.
    const j=i-26,s=j%2?1:-1,k=floor(j/2);
    o.x=s*66;o.y=(70.7-BASE)*scale;o.z=-78+k*52;o.length=250;o.width=.04;
    o.dx=s*(.3+.28*turn(T,16,k*.9))*(1-.8*L.sway);o.dy=1;o.dz=.45*turn(T,12,k*1.3+s*.4)*(1-.7*L.sway)+(k-1.5)*.16;
    o.level=.85*L.level;
  }else if(i<46){
    // A crown behind the mountain of the backdrop.
    const a=((i-34)/11-.5)*2.15;
    o.x=9*sin(a);o.y=16+9*cos(a);o.z=-67.5;o.length=48;o.width=.05;
    o.dx=sin(a+.1*turn(T,8,i));o.dy=cos(a)+.12;o.dz=.1;
    o.level=1.15*L.level*(.5+.5*(L.sway>.5?.8:abs(turn(T,4,abs(i-39.5)*.5))));
  }else if(i<48){
    // Follow spots on the singer.
    singer(T,hero);
    o.x=i===46?-26:26;o.y=21;o.z=-42;o.dx=hero.x-o.x;o.dy=DECK+1-o.y;o.dz=hero.z-o.z;
    o.length=1.5*hypot(o.dx,o.dy,o.dz);o.width=.03;o.tone=2;
    o.level=.42*smooth(T,10,10.3)*(1-smooth(T,137,139));
  }else{
    const j=i-48,s=j<12?-1:1,k=j%12,a=((k/11)-.5)*1.25+.25*s*turn(T,8),e=.2+.17*turn(T,4,s)+.05*turn(T,16,k);
    o.x=s*25;o.y=21;o.z=-57;o.length=112;o.width=0;
    o.dx=sin(a-s*.16)*cos(e);o.dy=sin(e);o.dz=cos(a-s*.16)*cos(e);
    o.tone=s>0?1:0;o.level=.8*L.laser*(floor(T/BEAT/2+k)%3?1:.35);
  }
  const n=hypot(o.dx,o.dy,o.dz);o.dx/=n;o.dy/=n;o.dz/=n;
  return o;
}

// Small shells above the roof: [second, x, height, z, radius, palette].
export const SHELLS=[[10,-60,150,-40],[10.4,60,150,-40],[11,0,175,-60]].map((s,i)=>[...s,30,i]);
for(let i=0;i<22;i++)SHELLS.push([108+i*1.32,(random(i,31)-.5)*190,128+58*random(i,32),-50+(random(i,33)-.5)*90,27+18*random(i,34),i]);

// ---------- things that stand still ----------
const drum=new THREE.CylinderGeometry(.5,.5,1,40), can=new THREE.CylinderGeometry(.5,.5,1,12), wheel=can.clone().rotateX(pi/2);
const cone=new THREE.ConeGeometry(.5,1,10), tent=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4), ball=new THREE.IcosahedronGeometry(.5,1), box=new THREE.BoxGeometry();
const black=0x1b1e24, steel=0x59626c, silver=0x9aa4ad, white=0xf2f1ea, orange=0xee7435, red=0xc93a32, teal=0x147d86, gold=0xf0b03c, paving=0xb9b2a4, cloth=0x23262e;

// The mountain of the shadow play, as outline points from the foot to the tip.
const leaf=(()=>{
  const p=[];
  for(let i=0;i<=26;i++){const u=i/26;p.push([9.6*(u<.12?.62+.38*smooth(u,0,.12):Math.pow(max(0,1-Math.pow((u-.12)/.88,1.55)),.86)),27*u]);}
  return p;
})();
function leafShape(grow=0){
  const shape=new THREE.Shape();
  shape.moveTo(-leaf[0][0]-grow,-grow);
  for(const [x,y] of leaf)shape.lineTo(-x-grow*(y<26),y+(y>26?grow*1.6:0));
  for(const [x,y] of [...leaf].reverse())shape.lineTo(x+grow*(y<26),y+(y>26?grow*1.6:0));
  shape.lineTo(leaf[0][0]+grow,-grow);
  return shape;
}
// Screens beside it: x, foot, width, height.
const walls=[];
for(const s of [-1,1])for(let i=0;i<4;i++)walls.push([s*(11.8+3.65*i),4.2,3.4,15-2.3*i]);
const SIDE=[34.5,5,-55.5,13,9.6];

function truss(k,a,b,r=.55){
  const n=max(2,Math.round(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/2.4)),tall=abs(b[1]-a[1])>1;
  const corner=(p,u,v)=>tall?[p[0]+u*r,p[1],p[2]+v*r]:[p[0],p[1]+u*r,p[2]+v*r];
  for(const u of [-1,1])for(const v of [-1,1])k.beam(silver,corner(a,u,v),corner(b,u,v),.075);
  const at=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  for(let i=0;i<n;i++)for(const v of [-1,1]){const s=i%2?1:-1;k.beam(silver,corner(at(i/n),s,v),corner(at((i+1)/n),-s,v),.045);}
}
// Speakers hang in a curve that bends towards the first rows.
function speakers(k,x,z,y,n,angle=0){
  const face=k.frame(x,z,angle);
  for(let i=0;i<n;i++){
    const u=i/n;
    face(black,0,y-i*.78,-.9*u*u,2.1,.68,1.2);
    face(0x3a4048,0,y-i*.78,.61-.9*u*u,1.86,.42,.05);
  }
  face(steel,0,y+.62,0,2.3,.2,1.5);
}
function stall(k,x,z,w,color,name,goods){
  const lit=k.m.frame(0,0,0,6);
  for(const a of [-1,1])for(const b of [-1,1])k.box(silver,x+a*2.1,1.35,z+b*w/2,.1,2.7,.1);
  k.shape(tent,color,x,3.4,z,5,1.5,w+.8);k.box(white,x,2.68,z,4.7,.22,w+.5);
  lit(0x6d4a33,x+1.5,.55,z,.9,1.1,w-.5);
  k.light(0xffe2b0,x+.3,2.5,z,.25,.12,w-1);
  k.text(name,x+2.42,2.3,z,w-1,pi/2,'#'+new THREE.Color(color).getHexString());
  for(let i=0;i<8;i++){const v=(i/7-.5)*(w-1.3);goods(lit,x,z+v,i);}
}
function bus(k,x,z,color,name){
  const b=k.frame(x,z,pi/2),n=k.m.frame(x,z,pi/2,6);
  for(const u of [-3.9,3.7])for(const v of [-1,1])k.shape(wheel.clone().rotateY(pi/2),black,x+v*1.12,.52,z+u,.34,1.04,1.04);
  b(color,0,1.02,0,11.8,1.1,2.5);n(0x24333d,0,2.1,0,11.7,1.1,2.44);b(color,0,2.95,0,11.8,.62,2.5);b(white,0,3.33,0,9.4,.2,1.9);
  for(let i=-4;i<=4;i++)b(color,i*1.3,2.1,0,.13,1.1,2.52);
  for(const v of [-1,1]){k.light(0xfff0c8,x+v*.85,.95,z-5.93,.4,.24,.05);k.light(0xff3a2a,x+v*.95,1,z+5.93,.3,.24,.05);}
  k.light(0xffc65a,x,2.98,z-5.93,1.7,.34,.05);
  k.text(name,x+1.28,2.96,z,5.4,pi/2,'#'+new THREE.Color(color).getHexString());
}
function taxi(k,x,z,color){
  const b=k.frame(x,z,pi/2);
  for(const u of [-1.4,1.4])for(const v of [-1,1])k.shape(wheel.clone().rotateY(pi/2),black,x+v*.8,.34,z+u,.22,.68,.68);
  b(color,0,.68,0,4.5,.62,1.78);b(0x24333d,-.1,1.2,0,2.3,.5,1.56);b(color,-.1,1.48,0,2,.12,1.54);
  k.light(0xffe07a,x,1.64,z,.22,.2,.6);
  for(const v of [-.6,.6]){k.light(0xfff0c8,x+v,.72,z-2.26,.32,.18,.04);k.light(0xff3a2a,x+v,.74,z+2.26,.3,.16,.04);}
}

function stagework(k){
  const lit=k.m.frame(0,0,0,8),shape=(geo,color,x,y,z,w,h,d,a=0)=>k.m.shape(geo,color,x,y,z,w,h,d,a,false,8);
  // Panels protect the whole pitch and its track.
  k.box(0x555c63,0,0,0,91.6,2*FLOOR,82);
  for(const s of [-1,1])k.shape(drum,0x555c63,0,0,s*41,91.6,2*FLOOR,91.6);
  // Deck, runway and the round second stage.
  k.box(cloth,0,DECK/2,(FRONT+BACK)/2,52,DECK,FRONT-BACK);
  lit(0x2c303a,0,DECK+.03,(FRONT+BACK)/2,51.4,.06,FRONT-BACK-.6);
  k.box(cloth,0,DECK/2,(FRONT+B[1])/2,2*RUN,DECK,B[1]-FRONT);lit(0x2c303a,0,DECK+.03,(FRONT+B[1])/2,2*RUN-.5,.06,B[1]-FRONT);
  k.shape(drum,cloth,B[0],DECK/2,B[1],2*B[2],DECK,2*B[2]);shape(drum,0x343945,B[0],DECK+.05,B[1],2*B[2]-.6,.1,2*B[2]-.6);
  // Wings with stairs to the floor.
  for(const s of [-1,1]){
    k.box(cloth,s*33,1.1,-51,14,2.2,9);lit(0x2c303a,s*33,2.22,-51,13.6,.05,8.6);
    for(let i=0;i<5;i++)k.box(steel,s*(40.6+i*.5),(2-i*.4)/2,-51,.5,2-i*.4,4);
  }
  // Risers. The middle one also hides the goal of the football pitch.
  lit(0x3a3f4c,0,DECK+.75,-52.6,9.6,1.5,6);
  for(const s of [-1,1])lit(0x343945,s*14.5,DECK+.35,-53,11,.7,5);
  drums(k,shape);
  // Keyboards on the left, a rack of bronze gongs and a metallophone on the right.
  for(const x of [-16.5,-13]){lit(black,x,DECK+1.65,-51.6,2.1,.16,.55);lit(white,x,DECK+1.75,-51.45,1.9,.05,.24);for(const s of [-.7,.7])k.beam(silver,[x+s,DECK+.7,-51.9],[x-s,DECK+1.6,-51.4],.04);}
  for(const s of [-2.1,2.1])lit(0x8a2f22,15.2+s,DECK+1.9,-54.4,.2,2.4,.2);
  lit(0x8a2f22,15.2,DECK+3.1,-54.4,5,.24,.3);
  for(const [x,r] of [[14.1,1.3],[15.9,1]]){k.m.shape(can.clone().rotateX(pi/2),gold,x,DECK+2.1,-54.4,r,r,.16,0,false,8);k.m.shape(ball,0xffd070,x,DECK+2.1,-54.28,.3,.3,.2,0,false,8);}
  lit(0x8a2f22,15,DECK+1.05,-51.6,3,.5,.8);for(let i=0;i<8;i++)lit(gold,13.75+i*.36,DECK+1.36,-51.6,.27,.08,.7-.03*i);
  for(const s of [-1,1])for(let i=0;i<3;i++){const x=s*(19.2+i*1.9);k.beam(silver,[x,DECK,-49.6],[x,DECK+1.5,-49.4],.03);shape(ball,black,x,DECK+1.56,-49.36,.16,.16,.22);}
  for(const x of [-7,-3.5,3.5,7]){const w=k.m.frame(x,-44.4,0,8);w(black,0,DECK+.25,0,1,.45,.6);}
  // Towers, the front and the rear truss.
  for(const s of [-1,1]){
    truss(k,[s*27.5,0,-45],[s*27.5,24,-45]);truss(k,[s*27.5,0,-63],[s*27.5,27,-63]);truss(k,[s*27.5,24,-62.4],[s*27.5,24,-45]);
    speakers(k,s*30.4,-44,21.5,14,s*.16);speakers(k,s*40.5,-49,17,10,s*.5);
    truss(k,[s*40.5,2.2,-50.5],[s*40.5,18.4,-50.5],.4);
    truss(k,[s*29.4,16,-56],[s*41.4,16,-56],.35);
    k.box(black,s*SIDE[0],SIDE[1]+SIDE[4]/2,SIDE[2]-.35,SIDE[3]+.7,SIDE[4]+.7,.5);
    for(let i=0;i<6;i++)for(let j=0;j<2;j++)k.box(black,s*(6.4+i*3.4),.7+j*1.2,FRONT+.7,2.6,1.1,1.2);
  }
  truss(k,[-27.5,24,-45],[27.5,24,-45],.7);truss(k,[-27.5,27,-63],[27.5,27,-63],.6);
  for(const y of [8,14,20])k.beam(silver,[-27.5,y,-63.6],[27.5,y,-63.6],.09);
  for(let i=0;i<16;i++)k.box(black,(i-7.5)*3.2,25.6,-61,.8,1,.8);
  for(let i=0;i<10;i++)k.box(black,(i%2?1:-1)*(5+5*floor(i/2)),22.9,-44.5,.9,.9,.9);
  // Backs and frames of the screens, and bulbs along the mountain.
  const back=new THREE.ExtrudeGeometry(leafShape(.55),{depth:.5,bevelEnabled:false});
  k.shape(back,black,0,DECK+1.4,-63.2,1,1,1);
  for(const [x,y,w,h] of walls)k.box(black,x,y+h/2,-62.5,w+.3,h+.3,.4);
  for(const [i,[x,y]] of leaf.entries())if(i%2===0&&y<26.5)for(const s of [-1,1])k.light(0xffd58a,s*(x+.3),DECK+1.4+y,-62.62,.26,.26,.16);
  // Jets for fire and mist on the front edge.
  for(const x of JETS)k.box(steel,x,DECK+.3,FRONT-.4,.55,.5,.55);

  // Barricade along the pit and the runway.
  const fence=(x,z,w,along)=>{
    k.box(silver,x,1.15,z,along?.08:w,.1,along?w:.08);k.box(steel,x,.62,z,along?.05:w,.9,along?w:.05);
    k.box(steel,x,.16,z+(along?0:-.45),along?1:w,.08,along?w:.9);
  };
  for(let i=0;i<9;i++)for(const s of [-1,1])fence(s*(6.2+i*4),FRONT+4.5,3.9);
  for(let i=0;i<6;i++)for(const s of [-1,1])fence(s*(RUN+1.3),-36.4+i*4,3.9,true);
  for(let i=0;i<16;i++){const a=-pi/2+.55+i*(tau-1.1)/15,r=B[2]+1.3;k.m.frame(B[0]+r*cos(a),B[1]+r*sin(a),pi/2-a)(steel,0,.62,0,2.4,1,.07);}
  // Delay towers and the tent of the sound and light desks.
  for(const [x,z] of towers){
    truss(k,[x,FLOOR,z],[x,15,z],.7);speakers(k,x,z+.2,14.4,7);
    k.box(steel,x,.4,z,4,.6,4);for(const s of [-1,1]){k.box(steel,x+s*2.1,1,z,.08,1,4.2);k.box(steel,x,1,z+s*2.1,4.2,1,.08);}
  }
  k.box(cloth,0,.55,26,13,1,9.6);
  for(const s of [-1,1])for(const v of [22,30])k.box(silver,s*6,3,v,.16,5,.16);
  k.box(0x30353e,0,5.5,26,13.6,.3,9.4);k.box(0x3d444f,0,5.8,26,11,.3,7);
  for(const x of [-3.6,0,3.6]){lit(black,x,1.75,23.4,3,.9,1.3);k.light(0x6fc7ff,x,2.35,23.7,2.3,.08,.5);k.light(0x8affc0,x,2.8,22.9,1.2,.6,.06);}
  // A raised platform for wheelchairs stands over the other goal.
  k.box(cloth,0,1.4,52.5,12,2.7,5);k.box(silver,0,3.6,50.1,12,.1,.1);for(let i=0;i<7;i++)k.box(silver,-6+i*2,3.2,50.1,.08,.9,.08);
  for(let i=0;i<10;i++)k.box(steel,7+i*1,1.35-i*.13,53,1.02,2.6-i*.26,2);
}
const JETS=[-23,-17.8,-12.6,-7.4,-3.4,3.4,7.4,12.6,17.8,23];
function drums(k,shape){
  const y=DECK+1.5,z=-52;
  k.m.shape(can.clone().rotateX(pi/2),red,0,y+.6,z,1.2,1.2,.7,0,false,8);k.m.shape(can.clone().rotateX(pi/2),white,0,y+.6,z+.36,1.05,1.05,.04,0,false,8);
  for(const [x,h,r,d] of [[-1.2,.8,.7,.3],[1.3,.7,.85,.2],[-.5,1.35,.6,.1],[.5,1.35,.62,.1]]){shape(can,red,x,y+h,z-d,r,.45,r);shape(can,white,x,y+h+.23,z-d,r*.94,.03,r*.94);}
  for(const [x,h,d] of [[-1.9,1.7,-.2],[1.95,1.8,-.3],[-1.2,2,-.8],[1.2,2,-.9]]){shape(can,gold,x,y+h,z+d,1.05,.05,1.05);k.beam(silver,[x,y,z+d],[x,y+h,z+d],.03);}
}

function plaza(k){
  // A podium level with the pitch, cut along the wall of the stadium and the car park.
  const edge=z=>138*Math.sqrt(max(0,1-(z/149)**2));
  for(let z=-62;z<104;z+=4){
    const a=edge(abs(z+2)>abs(z)?z:z+4)-1.4,b=z<-14?166:z<70?196:181;
    k.box(paving,(a+b)/2,-.85,z+2,b-a,1.7,4);
    if(z%8===2)k.box(0xa59d8e,(a+b)/2,.01,z+2,b-a,.04,.3);
    for(let i=0;i<3;i++)k.box(0xa59d8e,b+.25+i*.5,-1-i*.22,z+2,.5,1.4-i*.42,4);
  }
  // The gate: a lit arch, turnstiles and rails between the queues.
  const lit=k.m.frame(0,0,0,6);
  for(const z of [-5.6,41.6]){k.box(orange,152,4.2,z,1.6,8.4,1.6);k.light(0xffd9a0,152.85,4.4,z,.06,6.6,.5);}
  k.box(orange,152,8.4,18,2,2.4,48.6);k.text('GEMA NUSANTARA',153.03,8.4,9,20,pi/2,'#8b2147');k.text('GERBANG TIMUR',153.03,8.4,30.5,16,pi/2,'#0f5f68');
  for(let i=0;i<=8;i++){
    const z=-1.4+i*4.6;
    lit(steel,152,.55,z,2.4,1.1,.5);k.light(i%2?0x7dffb0:0x7ad8ff,152,1.14,z,1.2,.06,.3);
    for(let x=156;x<182;x+=3.2)k.box(silver,x,.5,z,.07,1,.07);
    k.box(silver,168.4,1,z,25.6,.06,.06);
  }
  for(let i=0;i<4;i++){k.box(0x3b2a26,edge(18)-.9,3,2+i*11,2.4,6,6);k.m.frame(0,0,0,6)(0xe0a266,edge(18)+.36,2.9,2+i*11,.06,5,4.8);}
  // Merchandise north of the gate, food and first aid south of it.
  const shirt=(l,x,z,i)=>{l([black,red,white,teal,gold][i%5],x-1.5,1.7,z,.1,.85,.72);if(i%2)l([red,black,teal][i%3],x+1.5,1.2,z,.6,.18,.5);};
  const lamp=(l,x,z,i)=>{for(let j=0;j<2;j++)k.light(i%2?0x55e0ff:0xff6ab8,x+1.3+j*.3,1.4,z,.07,.5,.07);l(black,x-1.5,1.6,z,.1,.9,.6);};
  stall(k,147,-14,8,red,'KAUS TUR',shirt);stall(k,146,-25,8,0x7a3f98,'LIGHTSTICK',lamp);stall(k,144.5,-36,8,teal,'POSTER & TOPI',shirt);
  const food=(l,x,z,i)=>{k.shape(can,[orange,gold,0x6aa84f][i%3],x+1.5,1.25,z,.4,.3,.4);if(i%3===0)l(white,x-1.5,1.4,z,.5,.8,.7);};
  stall(k,146,54,8,orange,'NASI GORENG',food);stall(k,144,65,8,0x5b8f3c,'ES TEH',food);stall(k,141,76,8,0xb5562b,'SATE AYAM',food);
  k.box(white,143,1.4,90,7,2.8,7);k.shape(tent,white,143,3.7,90,8,2,8);k.box(red,146.56,1.7,90,.08,1.6,.5);k.box(red,146.56,1.7,90,.08,.5,1.6);
  // A photo wall with letters as tall as a person, lamps and benches.
  k.box(black,164,2.1,-13,.4,4.2,13);k.text('GEMA NUSANTARA',164.24,2.3,-13,12.4,pi/2,'#8b2147');
  for(const [x,z] of [[160,-30],[160,-52],[176,-8],[176,46],[190,-10],[190,64],[162,60],[162,82],[176,96]]){
    k.beam(steel,[x,0,z],[x,8.6,z],.09);for(const s of [-1,1]){k.box(steel,x+s*.6,8.6,z,1.1,.1,.24);k.light(0xffe0b0,x+s*.85,8.5,z,.7,.1,.3);}
  }
  for(const z of [52,60,68,76])for(const x of [156,168]){k.box(0x8b5e3c,x,.8,z,1.6,.1,1.2);k.box(steel,x,.4,z,.2,.8,.2);}
  for(const [i,z] of [-6,9,24].entries())bus(k,191.4,z,[0x2169ad,red,0x2169ad][i],'BUS PENONTON');
  for(let i=0;i<5;i++)taxi(k,191.4,36+i*6.2,i%3===1?white:0x3f9bd8);
  for(const z of [52,76,90])for(const x of [172])k.box(gold,x,.5,z,.1,1,3);
}

export function draw(k,add,site){
  stagework(k);plaza(k);
  const now=()=>site.elapsed%LOOP,L={},shine=()=>site.show??1;
  const S={};
  // ---- the band ----
  const lead=add(0,-46.2,-pi/2,UPPER_HAIL_WAVE,p=>{
    const T=now();singer(T,S);
    p.x=S.x;p.z=S.z;p.y=DECK+.08;p.distance=S.moving?S.walked+.01:0;
    p.heading=S.moving?(S.back?pi/2:-pi/2):-pi/2+(T>54&&T<99?tau*smooth(T,60,96):.35*turn(T,8));
    p.weight=.55+.45*sin(T*pi/2);p.lean=.12*turn(T,2);p.size=1.5;
  },false,PROFILE_MUSICIAN);
  lead.tint=0xffd36b;
  const band=(x,z,y,gesture,tint,swing=.16)=>{
    const p=add(x,z,-pi/2,gesture,q=>{const T=now();levels(T,L);q.lean=swing*turn(T,L.sway>.5?4:1,x);q.weight=.6+.4*sin(T*tau+x);q.y=DECK+y;q.size=1.4;},false,PROFILE_MUSICIAN);
    p.tint=tint;return p;
  };
  band(0,-53.4,1.5,UPPER_HAIL_WAVE,0xe4574b,.1);
  for(const x of [-16.5,-13])band(x,-52.4,.7,UPPER_CARRY_TRAY,0x49c2c9);
  band(15,-52.7,.7,UPPER_CARRY_TRAY,0xe0a93a);band(18.2,-54.2,.7,UPPER_HAIL_WAVE,0xe0a93a);
  site.players=[band(-8.4,-47.6,.06,UPPER_CARRY_TRAY,0xb74bd0,.2),band(8.4,-47.6,.06,UPPER_CARRY_TRAY,0x3f8ee0,.2)];
  for(let i=0;i<3;i++){band(-19.2-i*1.9,-50.4,.06,UPPER_HAIL_WAVE,0xf4efe2,.14);band(19.2+i*1.9,-50.4,.06,UPPER_CHAT,0xf4efe2,.14);}
  // Dancers leave through the wings before the slow song.
  for(let i=0;i<10;i++){
    const s=i%2?1:-1,k0=floor(i/2),x=s*(5.2+3.1*k0),z=-45.2-1.1*(k0%2);
    const p=add(x,z,-pi/2,UPPER_HAIL_WAVE,q=>{
      const T=now(),off=smooth(T,56,62)-smooth(T,98,104),moving=off>0&&off<1;
      q.x=x+off*s*(26.5-abs(x))+(1-off)*.9*turn(T,4);q.z=z-3.4*sin(pi*off)-(1-off)*.7*turn(T,8,k0);
      q.size=1.35*max(.001,min(1,(1-off)*6))*(shine()>.4?1:.001);
      const f=T/BEAT%1;
      q.y=DECK+.06+(moving||T<10||T>138?0:.42*4*f*(1-f)*(k0%2===floor(T/BEAT/4)%2?1:.3));
      q.distance=moving?.01+off*21:0;q.heading=moving?(s>0?0:pi)+(T>90?pi:0):-pi/2+.5*turn(T,4,k0);
      q.weight=.5+.5*turn(T,1,i);
    },false,PROFILE_MUSICIAN);
    p.tint=[0xff5a7a,0xffc044][k0%2];
  }
  // ---- people at work ----
  for(let i=0;i<14;i++){const s=i%2?1:-1,x=s*(5+floor(i/2)*5.4);const p=add(x,FRONT+3,-pi/2,UPPER_WORK_GUARD,q=>{q.y=FLOOR;q.heading=-pi/2+.4*sin(site.elapsed*.4+i);},false,PROFILE_CONSTRUCTION);p.tint=0xe8d23f;}
  for(let i=0;i<4;i++){const s=i%2?1:-1;add(s*3,-30+floor(i/2)*12,s>0?0:pi,UPPER_WORK_GUARD,null,false,PROFILE_CONSTRUCTION).y=FLOOR;}
  for(const x of [-3.6,0,3.6,5])add(x,24.6,pi/2,UPPER_CARRY_TRAY).y=1.05;
  for(const x of [-4,-1.5,1.5,4])add(x,51.6,pi/2,UPPER_HAIL_WAVE).y=2.75;
  // Medics walk behind the fence.
  for(let i=0;i<2;i++){const p=add(0,0,0,UPPER_CARRY_TRAY,q=>{
    const u=mod(site.elapsed/64+i*.5,1),out=u<.5,v=out?u*2:2-2*u;
    q.x=-42+34*v;q.z=FRONT+1.9+i*.5;q.y=FLOOR;q.heading=out?0:pi;q.distance=.01+68*u;
  },false,PROFILE_CONSTRUCTION);p.tint=0xf4f4f4;}

  // ---- outside: queues through the gate, stalls, arrivals ----
  for(let i=0;i<24;i++){
    const row=i%8,z=1+row*4.6+.5*(random(i,41)-.5),offset=floor(i/8)*14+6*random(i,42),pace=.62+.06*(row%3);
    const p=add(0,z,pi,i%5===0?UPPER_PHONE:i%4===0?UPPER_CHAT:0,q=>{
      const d=mod(offset+site.elapsed*pace,42);
      q.x=182-d;q.z=z;q.distance=d+.01;q.size=clamp(min(d,42-d)/1.2,.001,1);
    },false,PROFILE_TOURIST);
    if(i%3===0)p.tint=[0x24262c,0xb8324a,0x2b8f98][i%9/3|0];
  }
  for(let i=0;i<8;i++)add(153.2,-1.4+i*4.6+.9,0,i%2?UPPER_WORK_GUARD:UPPER_CARRY_TRAY,null,false,PROFILE_CONSTRUCTION).tint=0xf08a2c;
  for(const [n,[x,z]] of [[147,-14],[146,-25],[144.5,-36],[146,54],[144,65],[141,76]].entries()){
    add(x+.2,z+1,0,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
    for(let i=0;i<3;i++)add(x+3.5+random(n,i)*.8,z-2+i*2,pi+.5*(random(n,i+5)-.5),i%2?UPPER_CHAT:UPPER_PHONE,null,false,PROFILE_TOURIST);
  }
  for(let i=0;i<5;i++)add(166.5+.7*(i%2),-17+i*1.8,pi*(i%2?.9:1.1),i%2?UPPER_HAIL_WAVE:UPPER_PHONE,null,false,PROFILE_TOURIST);
  for(let i=0;i<16;i++){
    const way=i%2?1:-1,x=[171,174,185,187][i%4],speed=1+.4*random(i,51),lap=i%4<2?56:70,from=i%4<2?47:-8;
    add(x,0,0,i%3?0:UPPER_CHAT,q=>{
      const d=mod(random(i,52)*lap+site.elapsed*speed,lap);
      q.x=x+.5*sin(i);q.z=way>0?from+d:from+lap-d;q.heading=way>0?-pi/2:pi/2;q.distance=d+.01;q.size=clamp(min(d,lap-d),.001,1);
    },false,PROFILE_TOURIST);
  }
}

// ---------- light, screens and the crowd ----------
const OUT='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
const COMMON=`
uniform float uT,uBeat,uNight,uFill,uScale,uJump,uSway,uPhone,uStick,uLevel,uKick,uPixels,uGain;
uniform vec3 uMain,uAccent;
float lift(float h){return (h-${BASE.toFixed(2)})*uScale-.025;}
// Height of the jump and the sideways swing. Sound takes time to reach the back.
vec2 dance(vec3 p,vec2 r){
  float b=uBeat-length(p.xz-vec2(0.,-44.))*.0045-.12*r.x,f=fract(b);
  float keen=smoothstep(.0,.35,uJump-r.y*.75);
  return vec2(keen*(.24+.4*r.x)*4.*f*(1.-f),uSway*.34*sin(.7854*b+p.x*.03));
}`;

// Two sorts of people: with raised arms on the pitch, simpler ones on the seats.
function person(sides,arms){
  const pos=[],part=[],index=[];
  const push=(x,y,z,k)=>{pos.push(x,y,z);part.push(k);return part.length-1;};
  const ring=(y,rx,rz,k)=>Array.from({length:sides},(_,i)=>{const a=(i+.5)*tau/sides;return push(cos(a)*rx,y,sin(a)*rz,k);});
  const a=ring(0,.2,.26,0),b=ring(1.42,.2,.36,0),c=ring(1.62,.2,.2,1),low=push(0,1.38,0,1),top=push(0,1.86,0,1);
  for(let i=0;i<sides;i++){
    const j=(i+1)%sides;
    index.push(a[i],b[i],a[j],a[j],b[i],b[j],low,c[i],c[j],c[i],top,c[j]);
  }
  if(arms)for(const s of [-1,1]){const u=push(0,1.34,s*.2,2),v=push(.03,1.3,s*.34,2),w=push(.1,2,s*.36,3);index.push(u,v,w);}
  const geo=new THREE.InstancedBufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('aPart',new THREE.Float32BufferAttribute(part,1));
  geo.setIndex(index);
  return geo;
}
const crowdVertex=COMMON+`
attribute float aPart;attribute vec3 aSpot;attribute vec4 aLook;
uniform float uWalk;
uniform vec4 uSpot[10];uniform vec3 uSpotColor[10];
varying vec3 vColor;
vec3 dress(float r){
  float k=floor(r*11.);
  return k<3.?vec3(.045,.045,.055):k<4.?vec3(.55,.08,.09):k<5.?vec3(.78,.76,.7):k<6.?vec3(.08,.2,.42):k<7.?vec3(.6,.36,.1):k<8.?vec3(.05,.35,.36):k<9.?vec3(.42,.16,.42):k<10.?vec3(.62,.6,.62):vec3(.7,.2,.3);
}
void main(){
  if(aLook.x>uFill){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec2 r=aLook.yz;
  // Below zero: people who shuffle through the gate outside.
  bool queue=aSpot.y<-.5;
  vec2 d=queue?vec2(0.):dance(aSpot,r);
  vec3 p=position;
  float up=queue?0.:clamp(max(uJump*step(r.y,.62),uSway*step(r.x,.7)),0.,1.);
  if(aPart>2.5)p.y=mix(.8,1.98,up);
  p.z+=d.y*p.y*.55;
  float a=aLook.w,c=cos(a),s=sin(a),big=1.04+.16*r.x;
  vec3 at=vec3(aSpot.x,aSpot.y>.5?lift(aSpot.y):${FLOOR},aSpot.z);
  if(queue){float way=mod(aSpot.x-uWalk*.5,30.);at=vec3(153.+way,.03*abs(sin(uWalk*4.+r.x*9.)),aSpot.z);big*=min(1.,min(way,30.-way)*1.5);}
  at+=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*big;
  at.y+=d.x;
  vec3 cloth=dress(fract(r.x*7.31+r.y*3.7)),skin=mix(vec3(.5,.29,.18),vec3(.3,.16,.09),r.y);
  vec3 hair=r.y>.68?dress(fract(r.x*17.3))*1.15+.05:vec3(.03,.025,.025);
  vec3 base=aPart>1.5?skin:aPart>.5?(position.y<1.6?skin:hair):mix(vec3(.06,.07,.1),cloth,smoothstep(.55,.8,position.y));
  float shade=.55+.45*smoothstep(.2,1.8,position.y)-.12*sin(a+position.x*4.);
  vec3 light=vec3(1.45,1.38,1.26)*(1.-uNight)+vec3(.045,.055,.09)*uNight;
  // The stage lights the first rows, moving heads pick out groups further away.
  float far=length(aSpot.xz-vec2(0.,-44.));
  vec3 wash=uMain*(1.5*exp(-far*.026)+.3)+uAccent*.3*(.5+.5*sin(atan(aSpot.z,aSpot.x)*3.+uBeat*.7854));
  light+=wash*uLevel*uNight*(1.-.72*uSway);
  for(int i=0;i<10;i++){float q=length(aSpot.xz-uSpot[i].xy)/uSpot[i].z;light+=uSpotColor[i]*(aSpot.y>.5?0.:uSpot[i].w*exp(-q*q*1.6));}
  if(queue)light=mix(light,vec3(1.,.8,.55)*.75,uNight);
  light+=vec3(.5,.42,.32)*uPhone*uSway*uNight*.12;
  vColor=(base+.035*uNight)*light*shade*mix(1.,uGain,uNight);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
}`;
const plainFragment='varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.);'+OUT+'}';

const lightVertex=COMMON+`
attribute vec3 aSpot;attribute vec4 aLook;
varying vec3 vColor;varying float vPhone;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec3(0.);vPhone=0.;
  if(aLook.x>uFill||uNight<.05)return;
  vec2 r=aLook.yz;vec2 d=dance(aSpot,r);
  float a=aLook.w,far=length(aSpot.xz-vec2(0.,-44.)),around=atan(aSpot.x,aSpot.z);
  vec3 at=vec3(aSpot.x,(aSpot.y>.5?lift(aSpot.y):${FLOOR})+2.05+d.x+.12*sin(uBeat*3.14159+r.x*2.)*uJump,aSpot.z);
  // The arm swings sideways, seen from the stage.
  float swing=uSway*.95*sin(.7854*uBeat+aSpot.x*.03)+uJump*.35*sin(1.5708*uBeat+r.x);
  at.xz+=vec2(-sin(a),-cos(a))*-swing;
  float isPhone=step(r.x,aSpot.y>.5?.46:.33);
  // Phones light up from the stage outwards.
  float on=smoothstep(0.,.12,uPhone*1.35-far/150.-.18*r.y+(uSway<.02?.35*step(.8,r.y)*uPhone:0.));
  float phone=on*isPhone*(.8+.2*sin(uT*2.+r.y*40.))*(uSway>.02?1.:.55);
  // Lightsticks switch together: sectors, rings and a wave that runs around.
  float bar=floor(uBeat/16.),mode=mod(bar,3.);
  float band=mode<.5?step(.5,fract(around*1.5915+floor(uBeat)*.5)):mode<1.5?step(.5,fract(far*.05-uBeat*.25)):step(.35,.5+.5*sin(around*3.-uBeat*.7854));
  vec3 hue=mix(uMain,uAccent,band);
  float stick=uStick*(r.x>.38?1.:0.)*(.45+.55*mix(1.,uKick,uJump));
  vColor=(vec3(1.,.84,.6)*phone*1.35+hue*stick*(1.-phone)*1.9)*uGain*uNight;
  vPhone=phone;
  float glow=max(phone,stick);
  if(glow<.03)return;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
  float size=mix(.78,.56,phone)*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor*=min(1.,.42+size*.42);
  gl_PointSize=clamp(size,1.3,13.);
}`;
const dotFragment=`varying vec3 vColor;varying float vPhone;
void main(){float d=length(gl_PointCoord-.5)*2.,a=1.-smoothstep(.1,1.,d);if(a<.08)discard;gl_FragColor=vec4(vColor*(a+a*a),1.);${OUT}}`;

const beamVertex=`
attribute vec3 aColor;varying vec3 vColor;varying float vAlong,vEdge;
void main(){
  vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);
  vec3 axis=normalize((modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz);
  vec3 n=normalize((modelViewMatrix*instanceMatrix*vec4(normal.x,0.,normal.z,0.)).xyz),eye=normalize(-w.xyz);
  // Look across the axis, so the cone is brightest in its middle.
  vec3 side=normalize(eye-axis*dot(eye,axis));
  vEdge=max(0.,dot(n,side));vAlong=position.y;vColor=aColor;
  gl_Position=projectionMatrix*w;
}`;
const beamFragment=`uniform float uGain;varying vec3 vColor;varying float vAlong,vEdge;
void main(){float f=pow(vEdge,1.7)*pow(1.-vAlong,1.35)*(1.+2.2*exp(-vAlong*22.));gl_FragColor=vec4(vColor*f*uGain,1.);${OUT}}`;

// Screens: every panel shows a part of one picture, in metres on the wall.
const ledVertex='attribute vec3 aWall;varying vec3 vWall;varying vec2 vUv;void main(){vWall=aWall;vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const ledFragment=`
uniform float uT,uBeat,uKick,uNight,uGain,uAct,uIn,uLed;uniform vec3 uMain,uAccent;uniform sampler2D uText;
varying vec3 vWall;varying vec2 vUv;
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
// A performer of 1.8 units: singer, or guitarist when g is 1.
float figure(vec2 p,float g){
  float s=sin(uBeat*1.5708+g*2.),h=abs(sin(uBeat*3.1416))*.05;
  p.y-=h;p.x-=.07*s*p.y;
  float d=length(p-vec2(0.,1.6))-.145;
  d=min(d,seg(p,vec2(0.,.9),vec2(0.,1.28))-.17);
  d=min(d,seg(p,vec2(-.07,.85),vec2(-.2-.05*s,0.))-.075);d=min(d,seg(p,vec2(.07,.85),vec2(.22,0.))-.075);
  if(g<.5){
    d=min(d,seg(p,vec2(.17,1.32),vec2(.4,1.14))-.05);d=min(d,seg(p,vec2(.4,1.14),vec2(.16,1.5))-.05);
    d=min(d,seg(p,vec2(-.17,1.32),vec2(-.42,1.5+.1*s))-.05);d=min(d,seg(p,vec2(-.42,1.5+.1*s),vec2(-.52+.14*s,1.9))-.045);
  }else{
    d=min(d,seg(p,vec2(-.12,.92),vec2(.06,1.))-.17);d=min(d,seg(p,vec2(0.,.98),vec2(.72,1.3))-.035);
    d=min(d,seg(p,vec2(.17,1.32),vec2(.45,1.17))-.05);d=min(d,seg(p,vec2(-.17,1.32),vec2(-.3,1.))-.05);
  }
  return 1.-smoothstep(0.,.025,d);
}
// Kawung, the batik of four petals.
float kawung(vec2 p){vec2 a=abs(fract(p)-.5);float u=(a.x+a.y)*.7071-.35,v=(a.x-a.y)*.7071,d=length(vec2(u*.62,v))-.125;return smoothstep(.03,-.01,d)*(1.-.75*smoothstep(-.02,-.07,d));}
float text(vec2 uv,vec4 cell){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 0.;return texture2D(uText,cell.xy+uv*cell.zw).r;}
float digit(vec2 p,float n){ // p in -1..1, n from 1 to 10
  float k=n-1.;return text(p*.5+.5,vec4(mod(k,5.)*.2,.75-floor(k/5.)*.25,.2,.25));
}
void main(){
  float id=vWall.z;vec2 p=vWall.xy;
  bool leaf=id<.5,wall=id>.5&&id<1.5,side=id>1.5&&id<2.5;
  vec2 c=p-vec2(0.,11.);float r=length(c),a=atan(c.x,c.y);
  vec2 q=side?vec2((vUv.x-.5)*2.9,vUv.y*2.05-.1):vec2(0.);
  vec3 dark=mix(uMain,uAccent,.3)*.06,col=dark;
  if(uAct<.5){
    float n=ceil(10.-uIn),f=fract(uIn);
    float ring=smoothstep(.35,0.,abs(r-f*26.))*(1.-f);
    col=uMain*(.05+.12*kawung(p*.32)*(1.-f)+.5*ring);
    float big=leaf?digit(c/vec2(5.4,6.8),n):side?digit((vUv-.5)*vec2(3.2,2.3),n):0.;
    col=mix(col,vec3(1.,.96,.88)*(1.25-.5*f),big);
    if(leaf)col+=uAccent*.6*smoothstep(.4,0.,abs(r-8.4))*step(a/6.2832+.5,1.-f);
  }else if(uAct<1.5){
    float ray=smoothstep(.1,.5,sin(a*12.+uIn*1.6)),burst=exp(-uIn*.9);
    col=mix(uAccent*.55,uMain,ray*(.4+.6*uKick))*(.55+.5*sin(r*.55-uIn*6.));
    col=max(col,vec3(1.,.8,.5)*burst);
    if(wall)col=mix(col*.35,vec3(1.),text(vec2((p.x<0.?p.x+24.5:p.x-10.1)/14.4,(p.y-.2)/3.4),p.x<0.?vec4(0.,.375,.5,.125):vec4(.5,.375,.5,.125)));
    if(side)col=mix(col*.5,vec3(1.),text((vUv-vec2(.04,.32))/vec2(.92,.36),vec4(0.,.25,1.,.125)));
    if(leaf)col=mix(col,vec3(.03,.0,.02),figure((p-vec2(0.,1.4))/8.5,0.));
  }else if(uAct<2.5){
    float k=floor(p.x/1.22),h=.32+.6*abs(sin(k*1.7+floor(uBeat*2.)*1.3))*(.55+.45*uKick);
    if(wall)col=mix(uMain,uAccent,p.y/15.)*step(p.y/15.,h)*step(.12,fract(p.x/1.22))*step(.18,fract(p.y/.8))+dark;
    else{
      float ring=.5+.5*sin(r*1.5-uBeat*1.5708+.6*sin(a*6.));
      col=mix(uMain,uAccent,ring)*(.25+.75*smoothstep(.35,.75,ring))*(.7+.4*uKick);
      col+=.25*uAccent*kawung(c*.24*mat2(.7071,.7071,-.7071,.7071)+uBeat*.03);
      if(leaf){float who=max(figure((p-vec2(-3.4,.5))/5.4,1.),max(figure((p-vec2(3.6,.5))/5.4,1.),figure((p-vec2(0.,1.5))/6.8,0.)));col=mix(col,vec3(.02,.0,.04),who);}
    }
    if(side){float g=step(.5,fract(uBeat/16.));col=mix(mix(uAccent,uMain,vUv.y)*(.6+.4*uKick),vec3(.02,.0,.05),figure(q*vec2(1.,.92)+vec2(0.,.15),abs(g-step(0.,vWall.x))));}
  }else if(uAct<3.5){
    float wave=0.;for(int i=0;i<4;i++){float f=float(i);wave+=smoothstep(.35,0.,abs(p.y-2.5-f*1.7-1.1*sin(p.x*.17+uT*(.35+.1*f)+f)))*.4;}
    vec2 s=floor(p*2.4);float star=step(.965,fract(sin(dot(s,vec2(12.9,78.2)))*43758.5))*(.5+.5*sin(uT*1.6+s.x*3.));
    col=mix(uMain*.13,uAccent*.24,smoothstep(16.,0.,p.y))+uMain*wave+vec3(1.,.95,.85)*star*.8*step(8.,p.y);
    if(leaf){float moon=smoothstep(5.2,4.9,r);col=mix(col,vec3(1.,.86,.64)*(.68+.08*sin(r*3.+a*2.)),moon);col+=uAccent*.35*exp(-max(0.,r-5.)*.4);col=mix(col,vec3(.02,.02,.05),figure((p-vec2(0.,4.8))/5.,0.));}
    if(side){col=mix(mix(uAccent*.42,uMain*.24,vUv.y),vec3(.02,.02,.06),figure(q*.72+vec2(-.06,.72),0.));}
  }else if(uAct<4.5){
    float speed=2.+uIn*1.1,line=smoothstep(.55,.95,sin(r*1.1-uIn*speed*2.2));
    col=mix(uAccent*.2,vec3(1.),line*(.25+uIn*.08))*(1.-smoothstep(7.,7.4,uIn));
  }else if(uAct<5.5){
    float ray=smoothstep(-.1,.6,sin(a*10.-uBeat*.7854)),pet=kawung(c*.2+vec2(0.,-uBeat*.05));
    float fire=smoothstep(.0,1.,1.2-p.y/16.+.35*sin(p.x*.8+uT*5.)*sin(p.y*.5-uT*7.));
    col=mix(uAccent,uMain,ray)*(.45+.6*uKick)+vec3(1.,.8,.4)*pet*.55;
    if(wall)col=mix(uAccent*.25,mix(uMain,uAccent,fire),fire)*(.7+.4*uKick);
    if(wall&&fract(uBeat/16.)>.5)col=mix(col*.3,vec3(1.),text(vec2((p.x<0.?p.x+24.5:p.x-10.1)/14.4,(p.y-.2)/3.4),p.x<0.?vec4(0.,.375,.5,.125):vec4(.5,.375,.5,.125)));
    if(leaf)col=mix(col,vec3(.04,.0,.0),figure((p-vec2(0.,1.2))/9.,0.));
    if(side)col=mix(mix(uAccent,uMain,vUv.y)*(.6+.5*uKick),vec3(.04,.0,.02),figure(q*vec2(1.,.92)+vec2(0.,.15),step(0.,vWall.x)));
  }else if(uAct<6.5){
    float out_=1.-smoothstep(4.2,5.8,uIn);
    col=dark*.4*out_;
    if(side)col+=vec3(1.,.9,.75)*out_*text((vUv-vec2(.05,.34))/vec2(.9,.3),vec4(0.,.125,1.,.125));
    if(leaf)col+=uMain*.5*out_*smoothstep(.3,0.,abs(r-7.))+vec3(.4,.35,.3)*out_*kawung(p*.32)*.3;
  }else{
    // Sound check: a test card.
    float b=floor((vUv.x)*7.);vec3 bars=vec3(step(mod(b,4.),1.5),step(b,3.5),step(mod(b,2.),.5));
    col=side?mix(bars*.7,vec3(.06),step(vUv.y,.42)):vec3(.05,.07,.1)+vec3(.1,.35,.4)*step(.94,max(fract(p.x*.5),fract(p.y*.5)));
    if(side)col=mix(col,vec3(1.),text((vUv-vec2(.05,.04))/vec2(.9,.32),vec4(0.,0.,1.,.125)));
    if(leaf)col+=vec3(.5,.7,.7)*smoothstep(.25,0.,min(abs(r-6.),min(abs(c.x),abs(c.y))))*step(r,7.);
  }
  // Light strips on the edges of the stage.
  if(id>2.5){float run=smoothstep(.2,.9,.5+.5*sin(p.x*.9-uBeat*3.1416));col=mix(uAccent*.25,uMain,run)*(uAct<.5?.25:uAct>5.5?.2:uAct>2.5&&uAct<3.5?.45:.5+.7*uKick);}
  // Lamps of the screen, only where they are large enough.
  vec2 g=abs(fract(p*4.)-.5),w=fwidth(p*4.);float fine=1.-smoothstep(.25,.7,max(w.x,w.y));
  col*=mix(1.,1.25*smoothstep(.5,.3,max(g.x,g.y)),fine*.7);
  gl_FragColor=vec4(col*uLed*mix(1.15,1.2*uGain,uNight),1.);${OUT}
}`;

// Fire, sparks and shells add light. The position of each point follows from the clock.
const sparkVertex=`
uniform float uT,uPixels,uGain,uNight,uFlame,uPick,uSpark,uScale;uniform vec3 uMain;
attribute vec4 aHome,aSeed;attribute vec4 aTint; // aHome.w kind
varying vec3 vColor;
void main(){
  vec3 p=aHome.xyz;float glow=0.,size=.4,kind=aHome.w;vec3 col=vec3(1.);
  if(kind<.5){
    float age=uFlame-aSeed.x*.75,u=age/(.5+.4*aSeed.y);
    if(age>0.&&u<1.&&(uPick<.5||abs(aTint.w-uPick)<.5)){
      p.y+=(9.5+5.*aSeed.z)*(1.-(1.-u)*(1.-u));
      float wide=.25+1.5*u;p.x+=(aSeed.w-.5)*wide+.4*sin(uT*9.+aSeed.x*30.)*u;p.z+=(fract(aSeed.w*7.7)-.5)*wide;
      glow=(1.-u*u)*.5;size=1.7+2.6*u*(1.2-u);
      col=mix(vec3(1.,.56,.16),vec3(1.,.13,.02),smoothstep(.05,.75,u));
    }
  }else if(kind<1.5){
    float u=fract(uT*.9+aSeed.x),t=u*1.5;
    if(uSpark>.02){
      p+=vec3((aSeed.y-.5)*3.2,8.5+4.*aSeed.z,(aSeed.w-.5)*3.)*t;p.y-=5.6*t*t;
      glow=uSpark*(1.-u)*(p.y>2.4?1.2:0.);size=.3;col=vec3(1.,.8,.45);
    }
  }else{
    float age=uT-aTint.w,rise=1.3;
    float lag=aSeed.w*.32;
    if(age>0.&&age<rise){float u=(age-aSeed.w*.35)/rise;if(u>0.&&aSeed.w<.35){p.y=mix(66.*uScale,p.y,1.-(1.-u)*(1.-u));p.x+=.5*sin(age*19.);glow=(1.-aSeed.w*2.6);size=1.1;col=vec3(1.,.75,.42);}}
    else if(age>=rise){
      float t=age-rise-lag,life=2.6;
      if(t>0.&&t<life){
        p+=aSeed.xyz*(1.-exp(-1.9*t));p.y-=3.2*t*t;
        float u=t/life;glow=(1.-u*u)*(1.-aSeed.w*.6)*2.1+3.5*exp(-t*8.);
        if(u>.5)glow*=.35+.65*step(.5,fract(sin(floor(t*15.)+aSeed.x*9.)*43758.5));
        size=1.9;col=mix(aTint.rgb,vec3(1.,.85,.6),exp(-t*5.));
      }
    }
  }
  if(glow<.02){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec3(0.);return;}
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  float px=size*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor=col*glow*uGain*uNight*min(1.,.35+px*.35);
  gl_PointSize=clamp(px,1.5,70.);
}`;
const sparkFragment=`varying vec3 vColor;void main(){float a=1.-smoothstep(0.,1.,length(gl_PointCoord-.5)*2.);if(a<.03)discard;gl_FragColor=vec4(vColor*a,1.);${OUT}}`;
// Mist from the jets and paper from the cannons.
const mistVertex=`
uniform float uT,uPixels,uGain,uNight,uPuff,uConfetti,uLevel;uniform vec3 uMain,uAccent;
attribute vec4 aHome,aSeed;varying vec4 vColor;varying float vPaper;
void main(){
  vec3 p=aHome.xyz;float size=0.,alpha=0.;vec3 col=vec3(1.);vPaper=aHome.w;
  if(aHome.w<.5){
    float age=uPuff-aSeed.x*.7,u=age/1.9;
    if(age>0.&&u<1.){
      float q=1.-exp(-3.4*u);
      p+=vec3((aSeed.y-.5)*3.6*u+u*u*1.4,13.*q*(.65+.35*aSeed.z)+u*1.5,(aSeed.w-.5)*3.6*u);
      size=.8+4.6*u;alpha=.3*(1.-u)*smoothstep(0.,.08,u);
      col=mix(vec3(.8),mix(uMain,vec3(1.),.45)*(.35+.65*uLevel),uNight);
    }
  }else{
    float age=uConfetti-aSeed.x*.5;
    if(age>0.&&age<15.){
      float q=1.-exp(-1.5*age),fall=max(0.,age-1.1);
      float side=p.x>1.?-1.:p.x<-1.?1.:0.;
      p+=vec3(side*19.+(aSeed.y-.5)*62.,17.+16.*aSeed.z,24.+(aSeed.w-.5)*56.)*q;
      p.y-=fall*(1.75+.7*aSeed.x);
      p.xz+=vec2(sin(age*1.7+aSeed.y*40.),cos(age*1.4+aSeed.w*40.))*.9;
      if(p.y>.3){
        size=.42;alpha=1.;float flip=abs(sin(age*(5.+4.*aSeed.y)+aSeed.w*30.));
        float k=floor(aSeed.w*5.);
        col=(k<1.?vec3(1.,.2,.16):k<2.?vec3(1.,.96,.9):k<3.?vec3(1.,.74,.2):k<4.?uMain:uAccent)*(.25+.95*flip)*mix(1.,.35+.9*uLevel,uNight);
      }
    }
  }
  if(alpha<.01){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec4(0.);return;}
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  float px=size*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor=vec4(col*mix(1.,uGain,uNight),alpha);gl_PointSize=clamp(px,1.6,90.);
}`;
const mistFragment=`varying vec4 vColor;varying float vPaper;
void main(){vec2 q=gl_PointCoord-.5;float a=vPaper>.5?1.:1.-smoothstep(0.,1.,length(q)*2.);if(a<.02||(vPaper>.5&&abs(q.x)>.32))discard;gl_FragColor=vec4(vColor.rgb,vColor.a*a);${OUT}}`;

// Pools of light on the stage, the lit shell of the stadium and the haze above it.
const glowVertex=COMMON+`
attribute vec4 aGlow; // strength, tone, kind, place along the ring
varying vec4 vGlow;varying float vHigh;
void main(){vGlow=aGlow;vec3 p=position;vHigh=p.y;if(aGlow.z>.5&&aGlow.z<3.5)p.y=lift(p.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const glowFragment=`uniform float uFar,uBeat,uLevel,uNight,uGain,uKick,uSway,uPhone;uniform vec3 uMain,uAccent;varying vec4 vGlow;varying float vHigh;
void main(){
  float k=vGlow.x;vec3 col=mix(uMain,uAccent,vGlow.y);
  if(vGlow.z>3.5)col=vec3(1.,.74,.45);
  else if(vGlow.z>2.5)k*=uFar*(.12+uLevel);
  else if(vGlow.z>1.5)k*=.12+uLevel;
  else if(vGlow.z>.5){
    // Tall lamps between the ribs of the wall chase the beat around it.
    float cell=fract(vGlow.w*96.),n=floor(vGlow.w*96.);
    float run=.5+.5*sin(n*.3927-uBeat*1.5708*(1.-uSway)-uBeat*.3927*uSway);
    float bar=.5+.5*sin(n*2.4)*.6;
    col=mix(uMain,uAccent,run);
    k*=smoothstep(.0,.3,cell)*smoothstep(1.,.7,cell)*(.12+(.25+run*(.45+.55*uKick))*min(1.,uLevel*1.4+uSway*.4))*(.6+.4*bar);
  }else k*=uLevel;
  gl_FragColor=vec4(col*k*uGain*uNight,1.);${OUT}
}`;

function textures(){
  if(typeof window==='undefined')return new THREE.DataTexture(new Uint8Array(4),1,1);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#000';ctx.fillRect(0,0,512,512);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  const face='"Segoe UI",system-ui,sans-serif';
  for(let i=0;i<10;i++){ctx.font='800 '+(i===9?84:122)+'px '+face;ctx.fillText(String(i+1),51.2+(i%5)*102.4,68+floor(i/5)*128,100);}
  const line=(text,x,y,w,px)=>{ctx.font='800 '+px+'px '+face;ctx.fillText(text,x,y+34,w);};
  line('GEMA',128,256,236,66);line('NUSANTARA',384,256,248,62);
  line('GEMA NUSANTARA',256,320,500,62);line('TERIMA KASIH',256,384,500,62);line('CEK SUARA',256,448,500,62);
  const map=new THREE.CanvasTexture(canvas);
  map.generateMipmaps=true;
  return map;
}

function merge(parts,names){
  const geo=new THREE.BufferGeometry(),index=[],data=Object.fromEntries(names.map(([n])=>[n,[]]));
  let start=0;
  for(const part of parts){
    for(const [n] of names)for(const v of part.getAttribute(n).array)data[n].push(v);
    for(const j of part.index.array)index.push(j+start);
    start+=part.getAttribute('position').count;
  }
  for(const [n,size] of names)geo.setAttribute(n,new THREE.Float32BufferAttribute(data[n],size));
  return geo.setIndex(index);
}

function screens(){
  const parts=[],wall=(geo,id,fn)=>{
    const p=geo.getAttribute('position'),w=[];
    for(let i=0;i<p.count;i++){const [x,y]=fn(p.getX(i),p.getY(i),p.getZ(i),i);w.push(x,y,id);}
    geo.setAttribute('aWall',new THREE.Float32BufferAttribute(w,3));
    if(!geo.index)geo.setIndex([...Array(p.count).keys()]);
    parts.push(geo);
  };
  wall(new THREE.ShapeGeometry(leafShape(),1).translate(0,DECK+1.4,-62.62),0,(x,y)=>[x,y-DECK-1.4]);
  for(const [x,y,w,h] of walls)wall(new THREE.PlaneGeometry(w,h).translate(x,y+h/2,-62.24),1,(a,b)=>[a,b-4.2]);
  for(const s of [-1,1])wall(new THREE.PlaneGeometry(SIDE[3],SIDE[4]).translate(s*SIDE[0],SIDE[1]+SIDE[4]/2,SIDE[2]),2,(a,b)=>[a,b]);
  // Strips along the front of the deck, the runway and the second stage.
  for(const s of [-1,1]){
    wall(new THREE.PlaneGeometry(26-RUN,.7).translate(s*(26+RUN)/2,DECK-.5,FRONT+.06),3,x=>[abs(x),0]);
    wall(new THREE.PlaneGeometry(B[1]-B[2]-FRONT,.7).rotateY(s*pi/2).translate(s*(RUN+.06),DECK-.5,(B[1]-B[2]+FRONT)/2),3,(x,y,z)=>[z-FRONT,0]);
  }
  wall(new THREE.CylinderGeometry(B[2]+.06,B[2]+.06,.7,36,1,true).translate(B[0],DECK-.5,B[1]),3,(x,y,z)=>[30+z-B[1],0]);
  return merge(parts,[['position',3],['uv',2],['aWall',3]]);
}

function glowGeometry(){
  const parts=[],put=(geo,kind,tone,fn)=>{
    const p=geo.getAttribute('position'),g=[];
    for(let i=0;i<p.count;i++){const [k,along=0]=fn(p.getX(i),p.getY(i),p.getZ(i),i);g.push(k,tone,kind,along);}
    geo.setAttribute('aGlow',new THREE.Float32BufferAttribute(g,4));parts.push(geo);
  };
  const pool=(x,y,z,w,d,tone,level)=>put(new THREE.PlaneGeometry(w,d,12,12).rotateX(-pi/2).translate(x,y,z),0,tone,(a,b,c)=>[level*max(0,1-hypot((a-x)/w*2,(c-z)/d*2))**1.4]);
  pool(-13,DECK+.12,-50,30,18,0,.6);pool(13,DECK+.12,-50,30,18,1,.6);pool(0,DECK+.14,-48,20,12,0,.5);
  pool(B[0],DECK+.16,B[1],13,13,1,.7);pool(0,FLOOR+.06,-34,92,26,0,.25);
  const ring=(n,rows,fn,kind,tone)=>{
    const pos=[],index=[],strength=[];
    for(let j=0;j<rows.length;j++)for(let i=0;i<=n;i++){const [x,z]=fn(i/n*tau,rows[j][0]);pos.push(x,rows[j][1],z);strength.push([rows[j][2],i/n]);}
    for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;index.push(a,a+1,b,b,a+1,b+1);}
    const geo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3)).setIndex(index);
    put(geo,kind,tone,(x,y,z,i)=>strength[i]);
  };
  // Lamps of the gate and the stalls on the plaza.
  for(const [x,z,w,d,k] of [[166,18,46,64,.34],[152,-26,30,44,.26],[151,66,30,46,.26],[186,20,24,70,.14],[166,-13,16,20,.2]])
    put(new THREE.PlaneGeometry(w,d,10,10).rotateX(-pi/2).translate(x,.06+k*.1,z),4,0,(a,b,c)=>[k*max(0,1-hypot((a-x)/w*2,(c-z)/d*2))**1.2]);
  // Wall of the stadium, the rim of the opening, and lit haze that rises out of it.
  ring(384,[[137.5,5,.15],[137.5,22,.5],[137.5,46,.42],[137.5,63,.1]],oval,1,0);
  ring(96,[[67,68.9,.4],[69.5,69.3,.12],[78,69.5,0]],oval,2,0);
  // Light of the stage on the seats.
  ring(96,[[0,4.4,.08],[.3,22,.06],[.7,45,.02],[.95,60,0]],seat,2,1);
  ring(96,[[66,69,.13],[58,82,.06],[46,104,0]],oval,3,1);
  return merge(parts,[['position',3],['aGlow',4]]);
}

function sparkGeometry(){
  const home=[],seed=[],tint=[];
  JETS.forEach((x,j)=>{for(let i=0;i<54;i++){home.push(x,DECK+.5,FRONT-.4,0);seed.push(random(i,j+60),random(i,j+61.5),random(i,j+80),random(i,j+90));tint.push(1,1,1,1+j%2);}});
  for(const [j,[x,z]] of [[-25,-44],[25,-44],[-25,-58],[25,-58],[-4.4,-4],[4.4,-4]].entries())
    for(let i=0;i<46;i++){home.push(x,DECK+.3,z,1);seed.push(random(i,j+100),random(i,j+110),random(i,j+120),random(i,j+130));tint.push(1,1,1,0);}
  for(const [j,[at,x,y,z,r,c]] of SHELLS.entries())for(let i=0;i<46;i++){
    const v=1-2*(i+.5)/46,w=Math.sqrt(1-v*v),a=i*2.39996+j,c1=pairs[[0,1,3,8,9,4,2][c%7]][i%5?0:1];
    for(let q=0;q<3;q++){home.push(x,y,z,2);seed.push(cos(a)*w*r,v*r,sin(a)*w*r,q/3);tint.push(c1.r,c1.g,c1.b,at);}
  }
  const n=home.length/4,geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
  for(const [name,data] of [['aHome',home],['aSeed',seed],['aTint',tint]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,4));
  return geo;
}
function mistGeometry(){
  const home=[],seed=[];
  [-20.4,-15.2,-10,10,15.2,20.4].forEach((x,j)=>{for(let i=0;i<34;i++){home.push(x,DECK+.4,FRONT-.5,0);seed.push(random(i,j+140),random(i,j+150),random(i,j+160),random(i,j+170));}});
  for(let i=0;i<2100;i++){home.push([-25,0,25][i%3],DECK+.6,i%3===1?B[1]:-46,1);seed.push(random(i,181),random(i,182),random(i,183),random(i,184));}
  const n=home.length/4,geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
  geo.setAttribute('aHome',new THREE.Float32BufferAttribute(home,4));geo.setAttribute('aSeed',new THREE.Float32BufferAttribute(seed,4));
  return geo;
}
function guitar(){
  const m=builder(0,0),b=m.frame(0,0,0,8);
  m.shape(ball,0xb23a2f,-.18,0,0,.52,.44,.14,0,false,8);m.shape(ball,0xb23a2f,.1,.02,0,.4,.34,.14,0,false,8);
  b(0x3a2417,.55,.03,.03,.9,.07,.06);b(black,1.05,.03,.03,.2,.13,.05);b(white,-.02,0,.075,.5,.05,.02);
  return m.finish().children[0];
}

// Doors open in the afternoon and the last seats fill just before the show.
export const filled=(minutes,night)=>clamp(max(smooth(night,.1,.5),.12+.3*smooth(minutes,840,1020)*(1-smooth(minutes,1380,1439))+.6*smooth(minutes,1000,1090)),0,1);

export function live(site,group,people){
  const root=new THREE.Group();
  root.name='Konser';
  const L=levels(0),color=()=>({value:new THREE.Color()}),num=(v=0)=>({value:v});
  const U={uT:num(),uWalk:num(),uBeat:num(),uNight:num(1),uFill:num(1),uScale:num(1),uJump:num(),uSway:num(),uPhone:num(),uStick:num(),uLevel:num(),uKick:num(),
    uPixels:num(400),uGain:num(1),uMain:color(),uAccent:color(),uAct:num(),uIn:num(),uLed:num(1),uText:{value:textures()},
    uFlame:num(99),uPick:num(),uFar:num(),uSpark:num(),uPuff:num(99),uConfetti:num(99),
    uSpot:{value:Array.from({length:10},()=>new THREE.Vector4(0,0,6,0))},uSpotColor:{value:Array.from({length:10},()=>new THREE.Color())}};
  const add=(object,name,order=0)=>{object.name=name;object.frustumCulled=false;object.renderOrder=order;root.add(object);return object;};
  const shader=(vertexShader,fragmentShader,options={})=>groundShader({vertexShader,fragmentShader,uniforms:U,...options});
  const light={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};

  // The crowd, and a lamp in the hand of most people.
  const {floor:pitch,stands}=audience(),all=[...pitch,...stands];
  const looks=all.map((p,i)=>{
    const l=[random(i,13),random(i,11),random(i,12),Math.atan2(p[2]+45,-p[0])+.3*(random(i,14)-.5)];
    // In the afternoon the first ones wait at the barricade.
    if(i<pitch.length)l[0]=clamp(.55*l[0]+.5*smooth(p[2],-38,30),.001,.999);
    return l;
  });
  // Eight queues at the gate, two abreast.
  const line=[],lineLooks=[];
  for(let i=0;i<400;i++){
    const row=i%8,k=floor(i/8);
    line.push([k*.6+.35*random(i,43),-1,1.9+row*4.6+(k%2?.62:-.62)-.9+.4*random(i,44)]);
    lineLooks.push([0,random(i,45),random(i,46),pi+.4*(random(i,47)-.5)]);
  }
  const crowdMaterial=shader(crowdVertex,plainFragment,{side:THREE.DoubleSide});
  const crowds=[[person(4,true),[...line,...pitch],[...lineLooks,...looks.slice(0,pitch.length)],'Penonton lapangan'],[person(3,false),stands,looks.slice(pitch.length),'Penonton tribun']].map(([geo,spots,seen,name])=>{
    geo.setAttribute('aSpot',new THREE.InstancedBufferAttribute(new Float32Array(spots.flat()),3));
    geo.setAttribute('aLook',new THREE.InstancedBufferAttribute(new Float32Array(seen.flat()),4));
    return [add(new THREE.Mesh(geo,crowdMaterial),name),geo.instanceCount=spots.length];
  });
  const held=new THREE.BufferGeometry();
  held.setAttribute('position',new THREE.BufferAttribute(new Float32Array(all.flat()),3));
  held.setAttribute('aSpot',held.getAttribute('position'));
  held.setAttribute('aLook',new THREE.BufferAttribute(new Float32Array(looks.flat()),4));
  const lamps=add(new THREE.Points(held,shader(lightVertex,dotFragment,{transparent:true,blending:THREE.AdditiveBlending})),'Lautan lampu',2);

  const led=add(new THREE.Mesh(screens(),shader(ledVertex,ledFragment,{side:THREE.DoubleSide})),'Layar LED');
  const glow=add(new THREE.Mesh(glowGeometry(),shader(glowVertex,glowFragment,{...light,side:THREE.DoubleSide})),'Cahaya stadion',3);
  // Unit cone along +Y, opened by the scale of each instance.
  const ray=new THREE.CylinderGeometry(1,.02,1,14,1,true).translate(0,.5,0);
  const beams=add(new THREE.InstancedMesh(ray,shader(beamVertex,beamFragment,light),HEADS+LASERS),'Lampu sorot',4);
  const tint=new THREE.InstancedBufferAttribute(new Float32Array((HEADS+LASERS)*3),3).setUsage(THREE.DynamicDrawUsage);
  ray.setAttribute('aColor',tint);
  beams.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const mist=add(new THREE.Points(mistGeometry(),shader(mistVertex,mistFragment,{transparent:true,depthWrite:false})),'Kabut dan konfeti',5);
  const sparks=add(new THREE.Points(sparkGeometry(),shader(sparkVertex,sparkFragment,light)),'Api dan kembang api',6);
  const body=guitar(),guitars=add(new THREE.InstancedMesh(body.geometry,body.material,2),'Gitar');
  const buffer=new THREE.Vector2();
  // The first mesh to be drawn reads the size and the exposure of the picture.
  crowds[0][0].onBeforeRender=renderer=>{
    const target=renderer.getRenderTarget();
    U.uPixels.value=(target?target.height:renderer.getDrawingBufferSize(buffer).y)/2;
    U.uGain.value=Math.pow(1.26/max(1,renderer.toneMappingExposure),.85);
  };

  const o={},m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),dir=new THREE.Vector3(),at=new THREE.Vector3(),size=new THREE.Vector3(),tilt=new THREE.Quaternion(),zed=new THREE.Vector3(0,0,1);
  function stage(dt,{minutes,night,height,scale,eco}){
    const T=site.elapsed%LOOP,show=smooth(night,.2,.55),on=show>.5;
    site.show=show;
    levels(T,L);
    U.uT.value=T;U.uWalk.value=site.elapsed;U.uBeat.value=L.beat;U.uNight.value=night;U.uScale.value=scale;U.uFill.value=filled(minutes,night);
    U.uJump.value=L.jump*show;U.uSway.value=L.sway*show;U.uPhone.value=L.phone*show;U.uStick.value=L.stick*show;U.uLevel.value=L.level*show;U.uKick.value=L.kick;
    const pair=pairs[paletteAt(T)];
    U.uMain.value.copy(pair[0]);U.uAccent.value.copy(pair[1]);
    U.uAct.value=on?L.act:7;U.uIn.value=T-ACTS[L.act][1];U.uLed.value=on?1:.75;
    U.uFlame.value=on?since(FLAMES,T):99;U.uPick.value=T<26||T>=134||T<106.5&&T>=106?0:1+floor(T/2)%2;U.uSpark.value=on?L.spark:0;
    U.uPuff.value=on?since(PUFFS,T):99;U.uConfetti.value=on?since(CONFETTI,T):99;
    U.uFar.value=smooth(height,170,420);
    const near=height<950,part=height>420?(eco?.3:.55):eco?.5:1;
    for(const [mesh,n] of crowds){mesh.visible=height<1700;mesh.geometry.instanceCount=floor(n*part);}
    led.visible=guitars.visible=height<1700;guitars.visible=near;
    const lit=show>.01;
    lamps.visible=glow.visible=beams.visible=lit;
    lamps.geometry.setDrawRange(0,height>1500?pitch.length:Infinity);
    mist.visible=on&&near&&(U.uPuff.value<3||U.uConfetti.value<15.6);sparks.visible=on&&(U.uFlame.value<1.7||L.spark>.02||T<16);
    if(lit){
      for(let i=0;i<HEADS+LASERS;i++){
        beam(i,T,scale,L,o);
        const laser=i>=HEADS,wide=laser?.09:o.width*o.length,k=o.level*show*(laser?1.1:i>=26&&i<34?.42:.5),c=o.tone===2?null:pair[o.tone];
        q.setFromUnitVectors(up,dir.set(o.dx,o.dy,o.dz));
        beams.setMatrixAt(i,m.compose(at.set(o.x,o.y,o.z),q,size.set(wide,o.length,wide)));
        tint.setXYZ(i,(c?c.r:1)*k,(c?c.g:.94)*k,(c?c.b:.82)*k);
        if(i>=16&&i<26){
          U.uSpot.value[i-16].set(o.x+o.dx*o.length,o.z+o.dz*o.length,6.5,1.7*o.level*show);
          U.uSpotColor.value[i-16].copy(c);
        }
      }
      beams.instanceMatrix.needsUpdate=tint.needsUpdate=true;
      beams.count=eco?HEADS:HEADS+LASERS;
    }
    if(near){
      for(const [i,p] of site.players.entries()){
        q.setFromAxisAngle(zed,.42+.5*p.lean);
        guitars.setMatrixAt(i,m.compose(at.set(p.x+.05,p.y+1.5,p.z+.38),q,size.setScalar(1.6)));
      }
      guitars.instanceMatrix.needsUpdate=true;
    }
  }
  stage(0,{minutes:1200,night:1,height:200,scale:1,eco:false});
  site.show=1;

  // The music is written bar by bar, so it stays with the light on a slow machine too.
  let last=-1;
  function cue(){
    const T=site.elapsed%LOOP,bar=floor(T/BAR);
    if(bar===last)return;
    last=bar;
    if(T-bar*BAR>.35)return;
    if((site.show??1)>.5)return 'bar'+bar;
    if(bar%9===2)return 'cek';
  }
  return {group:root,stage,cue,hear:1900,glow:night=>1+3.4*night};
}

// ---------- music, written for this scene ----------
const D3=146.832,hz=n=>D3*Math.pow(2,n/12);
// Chords as semitones above D: verse, slow song, climax.
const chords={cepat:[[0,3,7,10],[-4,0,3,7],[5,8,12,15],[7,10,14,17]],pelan:[[-4,0,3,7],[3,7,10,14],[0,3,7,10],[-2,2,5,9]],klimaks:[[-4,0,3,8],[-2,2,5,10],[0,3,7,12],[3,7,10,15]]};
// A five-note scale close to pelog for the metallophone, eight strokes in a bar.
const pelog=[0,1,5,7,8,12,13,17,19,20];
const bronze=[[0,3,2,4,3,5,4,2],[5,4,2,3,1,2,0,1],[0,2,4,7,5,4,3,2],[4,5,7,5,4,2,1,0]];
// The hook: [eighth, length, semitone] over two bars.
const hook=[[0,1,12],[1,2,15],[3,1,14],[4,3,10],[8,1,10],[9,1,12],[10,2,7],[12,1,8],[13,3,5]],high=[[0,2,15],[2,1,17],[3,2,19],[5,3,15],[8,2,14],[10,1,17],[11,2,22],[13,3,19]];
const croon=[[0,3,12],[3,1,10],[4,4,7],[8,2,8],[10,2,10],[12,4,15],[16,3,14],[19,1,12],[20,4,10],[24,2,5],[26,6,7]];
const waves=new WeakMap();
function instruments(kit,near){
  const {ctx,bus,noise,note}=kit;
  if(!waves.has(ctx)){
    const make=list=>ctx.createPeriodicWave(new Float32Array(list.length),Float32Array.from(list));
    waves.set(ctx,{saw:make([0,1,.5,.33,.25,.2,.16,.14,.12,.1,.09,.08]),soft:make([0,1,.28,.12,.05]),hollow:make([0,1,0,.33,0,.2,0,.1])});
  }
  const wave=waves.get(ctx),gain=near*.62;
  const filter=(type,f,Q=.7,out=bus)=>{const node=ctx.createBiquadFilter();node.type=type;node.frequency.value=f;node.Q.value=Q;node.connect(out);return node;};
  const hiss=(t,length,volume,type,f,to=f,attack=.002)=>{
    const source=ctx.createBufferSource(),shape=filter(type,f,type==='bandpass'?.8:.7),level=ctx.createGain();
    source.buffer=noise;source.loop=true;
    shape.frequency.setValueAtTime(f,t);if(to!==f)shape.frequency.exponentialRampToValueAtTime(to,t+length);
    level.gain.setValueAtTime(.0001,t);level.gain.linearRampToValueAtTime(volume*gain,t+attack);level.gain.exponentialRampToValueAtTime(.0004,t+length);
    source.connect(level).connect(shape);source.start(t,kit.random(0,3));source.stop(t+length+.02);
  };
  const tone=(w,t,length,f,volume,side=0,attack=.02,out=bus)=>note(out,w,t,length,Array.isArray(f)?f:[f,f],volume*gain,side,side,attack);
  return {
    kick:(t,v=1)=>{tone('sine',t,.26,[165,62,47,42],.42*v,0,.01);hiss(t,.02,.09*v,'highpass',3000);},
    snare:(t,v=1)=>{hiss(t,.19,.17*v,'bandpass',1900);tone('sine',t,.1,[230,160],.12*v,0,.02);},
    clap:(t,v=1)=>{for(const d of [0,.013,.027])hiss(t+d,.11,.09*v,'bandpass',1300);},
    hat:(t,v=1)=>hiss(t,.045,.06*v,'highpass',8200),
    crash:(t,v=1)=>hiss(t,1.7,.13*v,'highpass',5200),
    rise:(t,length,v=1)=>hiss(t,length,.1*v,'bandpass',500,5200,length*.95),
    boom:(t,v=1)=>{hiss(t,1.3,.4*v,'lowpass',240,70);tone('sine',t,.9,[80,38],.32*v,0,.01);},
    bass:(t,length,n,v=1)=>{tone(wave.hollow,t,length,hz(n-24),.15*v,0,.04);tone('sine',t,length,hz(n-24),.13*v,0,.04);},
    // Held chords step back on every beat, as they do on a dance floor.
    pad:(t,length,chord,v=1,f=1500,pump=true)=>{
      const level=ctx.createGain(),shape=filter('lowpass',f,.8,level);
      level.connect(bus);level.gain.setValueAtTime(1,t);
      if(pump)for(let i=0;i<length/BEAT;i++){level.gain.setValueAtTime(.25,t+i*BEAT);level.gain.linearRampToValueAtTime(1,t+i*BEAT+.32);}
      for(const [i,n] of chord.entries())for(const d of [-.0035,.0035])tone(wave.saw,t,length,hz(n)*(1+d),.019*v,(i%2?.5:-.5)+d*40,.06,shape);
    },
    stab:(t,chord,v=1)=>{const shape=filter('lowpass',3200);for(const n of chord)tone(wave.saw,t,.17,hz(n+12),.024*v,0,.04,shape);},
    lead:(t,length,n,v=1)=>{const shape=filter('lowpass',2900,1.2);for(const d of [-.004,.004])tone(wave.saw,t,length*.96,hz(n+12)*(1+d),.034*v,d*30,.05,shape);tone(wave.hollow,t,length*.96,hz(n),.03*v,0,.05,shape);},
    // A sung vowel with a slow vibrato.
    voice:(t,length,n,v=1,side=0)=>{const shape=filter('bandpass',760,.7),f=hz(n+12),bend=[f*.97,f];for(let i=1;i<length*5;i++)bend.push(f*(1+(i%2?.007:-.007)));tone(wave.saw,t,length,bend,.075*v,side,.12,shape);tone(wave.soft,t,length,bend,.03*v,side,.12);},
    // Bronze: partials that do not fit together.
    bronze:(t,n,v=1,side=0)=>{for(const [r,a,l] of [[1,.055,.9],[2.76,.018,.4],[5.4,.007,.16]]){const osc=ctx.createOscillator(),level=ctx.createGain(),pan=ctx.createStereoPanner();osc.frequency.value=hz(n+12)*r;level.gain.setValueAtTime(a*v*gain,t);level.gain.exponentialRampToValueAtTime(.0002,t+l);pan.pan.value=side;osc.connect(level).connect(pan).connect(bus);osc.start(t);osc.stop(t+l);}},
    crowd:(t,length,v=1,swell=.3)=>{
      hiss(t,length,.15*v,'bandpass',900,1150,length*swell);hiss(t,length,.06*v,'bandpass',2300,2700,length*swell);
      for(let i=0;i<5*v;i++){const f=kit.random(260,520),s=t+kit.random(0,length*.6);tone(wave.soft,s,kit.random(.4,.9),[f,f*1.35,f*1.25,f*.9],.012*v,kit.random(-.9,.9),.2);}
    }
  };
}
export function playBar(kit,near,bar){
  const i=instruments(kit,near),t=kit.ctx.currentTime+.03,T=bar*BAR,act=ACTS[actAt(T)][0],n=bar-ACTS[actAt(T)][1]/BAR,at=e=>t+e*BEAT/2;
  const melody=(tune,length,play)=>{const from=n%length*8;for(const [e,l,s] of tune)if(e>=from&&e<from+8)play(at(e-from),l*BEAT/2,s);};
  const beatFour=(clap=true)=>{for(let b=0;b<4;b++){i.kick(at(b*2));if(b%2){i.snare(at(b*2));if(clap)i.clap(at(b*2),.7);}i.hat(at(b*2+1));i.hat(at(b*2+.5),.4);i.hat(at(b*2+1.5),.4);}};
  const line=(root,v=1)=>{for(const [e,l,s] of [[0,1.4,0],[2,.9,0],[3,.9,12],[5,.9,0],[6,.9,7],[7,.9,12]])i.bass(at(e),l*BEAT/2,root+s,v);};
  if(act==='hitungan'){
    // A heart beat for every number, and a crowd that cannot wait.
    for(const e of [0,4]){i.kick(at(e),.8);i.kick(at(e+.8),.4);i.bronze(at(e),n>3?12:7,1.2);if(n>2)i.snare(at(e+2),.35);}
    i.crowd(t,2.2,.5+.16*n);i.pad(t,2,[-12,-5],.8+.2*n,420+160*n,false);
    if(n===3)i.rise(t,4,1.2);
  }else if(act==='pembukaan'){
    const c=chords.klimaks[n%4];
    if(n===0){i.boom(t,1.2);i.crash(t,1.2);i.crowd(t,4,1.6,.05);}
    if(n===1||n===2||n===4||n===6)i.boom(t,.35);
    beatFour(false);line(c[0]);i.pad(t,2,c,1.1,1900);
    bronze[n%4].forEach((s,e)=>i.bronze(at(e),pelog[s],1.1,e%2?.4:-.4));
    if(n>3)melody(hook,2,(s,l,m)=>i.lead(s,l,m,.8));
    if(n===7){i.rise(t,2);i.crowd(t,2,.8);}
  }else if(act==='cepat'){
    const c=chords.cepat[n%4],calm=n>=8&&n<12;
    if(n%8===0){i.crash(t);i.crowd(t,3,.9,.1);}
    if(calm){for(let b=0;b<4;b++){i.kick(at(b*2),.8);i.clap(at(b*2+(b%2?0:0)),b%2?1:0.001);}}else beatFour();
    line(c[0]);i.pad(t,2,c,.8,calm?900:1500);
    for(const e of [1,3,4.5,6])i.stab(at(e),c,calm?.5:1);
    if(n>=4)melody(calm?high:hook,2,(s,l,m)=>calm?i.voice(s,l,m-12,1):i.lead(s,l,m,.9));
    if(n%4>1)bronze[(n>>2)%4].forEach((s,e)=>{if(e%2)i.bronze(at(e),pelog[s]+12,.7,.5);});
    if(n===15)for(let e=0;e<8;e++)i.snare(at(4+e/2),.3+e*.07);
  }else if(act==='pelan'){
    const c=chords.pelan[n%4],full=n>=8;
    if(n===0){i.crash(t,.6);i.crowd(t,4,.8,.2);}
    i.pad(t,2.1,c,full?1:.7,full?1100:700,false);i.bass(t,1.9,c[0],full?.8:.5);
    [0,2,1,3,2,3,1,2].forEach((s,e)=>i.bronze(at(e),c[s],.6+.2*(e===0),e%2?.35:-.35));
    if(full){i.kick(t,.6);i.kick(at(5),.35);i.snare(at(4),.45);for(const e of [2,6])i.hat(at(e),.7);}
    if(n>=2)melody(croon,4,(s,l,m)=>{i.voice(s,l,m-12,1.1);
      // The audience sings the last lines along.
      if(n>=12)for(const [d,side] of [[.02,-.7],[.05,.7],[.035,0]])i.voice(s+d,l,m-12,.45,side);});
    if(n%4===3)i.crowd(t,2.4,.45,.5);
  }else if(act==='menanjak'){
    const count=[4,8,16,16][n];
    for(let e=0;e<count;e++)if(n<3||e<12)i.snare(t+e*BAR/count,.25+.5*(n*2+2*e/count)/8);
    if(n<3)for(let b=0;b<4;b++)i.kick(at(b*2),.8);
    if(n===0){i.rise(t,7.4,1.5);i.crowd(t,7.4,1.1,.9);}
    i.pad(t,n===3?1.5:2,[-4,0,3,7].map(s=>s+n*2),1,900+700*n);
  }else if(act==='klimaks'){
    const c=chords.klimaks[n%4];
    if(n===0||n===8){i.boom(t,n?.8:1.2);i.crowd(t,4,1.5,.05);}
    if(n%4===0)i.crash(t);
    if(n%3===1)i.boom(at(3),.3);
    beatFour();line(c[0]);i.pad(t,2,[...c,c[1]+12],1.15,2300);
    for(const e of [1,3,5,7])i.stab(at(e),c,.8);
    melody(n%8<4?hook:high,2,(s,l,m)=>{i.lead(s,l,m,1.05);if(n>=8)i.voice(s,l,m-12,.8,-.4);});
    bronze[n%4].forEach((s,e)=>i.bronze(at(e),pelog[s]+(n>=8?12:0),.8,e%2?.6:-.6));
    if(n===15){for(let e=0;e<8;e++)i.snare(at(4+e/2),.4+e*.06);}
  }else{
    if(n===0){i.boom(t,1);i.crash(t,1.4);i.pad(t,3.6,[0,3,7,12,15],1.5,1800,false);i.bass(t,3,0);i.crowd(t,6,1.7,.08);}
    else i.crowd(t,2.4,1-.25*n,.3);
    for(let e=0;e<14;e++)i.clap(t+kit.random(0,2),.2);
  }
}
export const sounds={cek(kit,near){
  const i=instruments(kit,near*.6),t=kit.ctx.currentTime+.03;
  for(let b=0;b<4;b++)i.kick(t+b*.6,.8);
  for(const [e,n] of [[3,0],[3.6,7],[4.2,12]])i.lead(t+e,.5,n,.8);
}};
for(let bar=0;bar<LOOP/BAR;bar++)sounds['bar'+bar]=(kit,near)=>playBar(kit,near,bar);
