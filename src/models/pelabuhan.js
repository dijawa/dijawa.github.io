import * as THREE from 'three';
import {
  UPPER_CHAT, UPPER_PHONE, UPPER_WORK_GUARD, UPPER_HAIL_WAVE,
  PROFILE_CONSTRUCTION, deterministicSeedHash as random
} from './human-rig-bat.js';
import { deckOver } from '../flyovers.js';

// A container terminal on the empty pier of Tanjung Priok. Local +X runs east
// along the quay, local -Z is the open sea. All motion follows from the time
// alone, so trucks, cranes and ships always agree with each other.
const pi=Math.PI, {sin,cos,abs,floor,max,min}=Math;
const clamp=THREE.MathUtils.clamp, smooth=THREE.MathUtils.smoothstep, lerp=THREE.MathUtils.lerp;
const white=0xf3f0e6, steel=0x435361, dark=0x25292e, yellow=0xf4b51c, red=0xc93c2c, blue=0x1f6fa3, orange=0xee6a24, concrete=0xa3a7a3;
const paint=[0xc8412f,0x13827e,0x21588f,0xe5a032,0xb9c4cc,0x7a2f3a,0x2f7d4c];
const box=new THREE.BoxGeometry(), drum=new THREE.CylinderGeometry(.5,.5,1,12), wheel=drum.clone().rotateX(pi/2), ball=new THREE.SphereGeometry(.5,12,8);
export const QUAY=-62, WATER=-6.45;

// ------------------------------------------------------------------ schedule
// Fifteen trucks stand on the slots of one loop and move up a slot each step.
export const STEP=10, SLOTS=15, SPACING=44, CRANES=[-94,-50,-6,38,82], ROUND=200;
const MOVE=.6, PLACE=.8, LANE=QUAY+15, BACK=LANE+76, HALF=133, R=14;
const straight=2*(HALF-R), side=76-2*R, arc=pi*R/2;
export function track(d){
  d=((d%(SLOTS*SPACING))+SLOTS*SPACING)%(SLOTS*SPACING);
  // The corners are a little longer than the arc, so the loop closes exactly.
  const corner=(SLOTS*SPACING-2*straight-2*side)/4,legs=[straight,corner,side,corner];
  let k=0;
  for(;d>legs[k%4]&&k<7;k++)d-=legs[k%4];
  const u=d/legs[k%4]*(k%2?pi/2:1);
  switch(k){
    case 0:return {x:HALF-R-d,z:LANE,heading:pi};
    case 1:return {x:-HALF+R-R*sin(u),z:LANE+R-R*cos(u),heading:pi+u};
    case 2:return {x:-HALF,z:LANE+R+d,heading:1.5*pi};
    case 3:return {x:-HALF+R-R*cos(u),z:BACK-R+R*sin(u),heading:1.5*pi+u};
    case 4:return {x:-HALF+R+d,z:BACK,heading:2*pi};
    case 5:return {x:HALF-R+R*sin(u),z:BACK-R+R*cos(u),heading:2*pi+u};
    case 6:return {x:HALF,z:BACK-R-d,heading:2.5*pi};
    default:return {x:HALF-R+R*cos(u),z:LANE+R-R*sin(u),heading:2.5*pi+u};
  }
}
const first=HALF-R-CRANES[4];
const mod=(a,n)=>((a%n)+n)%n;
const ease=t=>smooth(t/STEP-floor(t/STEP),0,MOVE);
export const truckAt=(i,t)=>track(first+SPACING*(i+floor(t/STEP)-1+ease(t)));
// Truck i belongs to crane i mod 5 and to the yard crane behind it.
const quaySlot=j=>4-j, yardSlot=j=>11-j;
export const yardX=j=>track(first+SPACING*yardSlot(j)).x;

// The feeder at the eastern berth comes in, is worked on and leaves again.
const DOCKED=40, CAST=152;
const docked=t=>mod(t,ROUND)>=DOCKED&&mod(t,ROUND)<=CAST;
// A job of 50 seconds starts and ends when a box lands on a truck.
const jobStart=(j,t,slot)=>{
  const at=(mod(slot-j,5)+PLACE)*STEP;
  return floor((t-at)/(5*STEP))*5*STEP+at;
};
export const works=(j,start)=>j<3||docked(start)&&docked(start+30)&&mod(start,ROUND)<mod(start+30,ROUND);
export function loaded(i,t){
  const j=i%5,n=floor(t/STEP),f=t/STEP-n,e=mod(i+n-quaySlot(j),SLOTS);
  if(e>7||e===0&&f<PLACE||e===7&&f>=PLACE)return false;
  return works(j,(n-e+PLACE)*STEP-5*STEP);
}
export function shipAt(t){
  const u=mod(t,ROUND),berth={x:72,z:QUAY-11.5};
  if(u<DOCKED){
    const go=1-(1-u/25)**2;
    return {x:u<25?lerp(480,berth.x,go):berth.x,z:lerp(QUAY-95,berth.z,smooth(u,23,DOCKED-2)),size:smooth(u,0,3)};
  }
  const v=u-CAST;
  if(v<0)return {...berth,size:1};
  return {x:berth.x-(v>13?.45*(v-13)**2:0),z:lerp(berth.z,QUAY-95,smooth(v,2,17)),size:1-smooth(u,ROUND-8,ROUND-5)};
}
// Horns, the crane alarm and boxes that land, as heard from the quay.
export function portCues(site){
  let last;
  return ()=>{
    const t=site.elapsed??0,from=last;
    last=t;
    if(from===undefined||t<from||t-from>1)return;
    const passed=s=>floor((t-s)/ROUND)>floor((from-s)/ROUND);
    if(passed(4)||passed(CAST+1))return 'horn';
    for(let j=0;j<5;j++){
      const a=jobStart(j,from,quaySlot(j)),b=jobStart(j,t,quaySlot(j));
      if(a!==b&&works(j,a))return 'clank';
      if(works(j,b)&&from-b<23&&t-b>=23)return 'beep';
    }
  };
}

// -------------------------------------------------------------------- models
// Floodlights keep the whole terminal visible at night.
const Y=new THREE.Vector3(0,1,0);
const inLight=k=>({...k,
  beam(color,a,b,r){
    const from=new THREE.Vector3(...a),to=new THREE.Vector3(...b),dir=to.clone().sub(from),n=dir.length(),mid=from.add(to).multiplyScalar(.5);
    const rod=new THREE.CylinderGeometry(r,r,n,6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y,dir.divideScalar(n)));
    k.m.shape(rod,color,mid.x,mid.y,mid.z,1,1,1,0,false,8);
    rod.dispose();
  },
  box:(color,x,y,z,w,h,d)=>k.m.shape(box,color,x,y,z,w,h,d,0,false,8),
  shape:(geo,color,x,y,z,w,h,d,angle=0)=>k.m.shape(geo,color,x,y,z,w,h,d,angle,false,8)});
function container(k,x,y,z,i){
  k.box(paint[mod(i,paint.length)],x,y+1.3,z,12,2.56,2.42);
  if(!k.detail)return;
  for(const s of [-1,1]){
    k.box(steel,x+6.01*s,y+1.3,z,.06,2.3,.1);
    k.box(white,x-3.6,y+1.75,z+1.23*s,2.6,.55,.04);
  }
}
// The bow points at +X, the deck lies at y=0 of the hull.
function hull(length,beam,depth){
  const s=new THREE.Shape(),a=length/2,b=beam/2;
  s.moveTo(-a,-b*.8);s.lineTo(-a+4,-b);s.lineTo(a-beam*1.1,-b);
  s.quadraticCurveTo(a-beam*.35,-b*.8,a,0);s.quadraticCurveTo(a-beam*.35,b*.8,a-beam*1.1,b);
  s.lineTo(-a+4,b);s.lineTo(-a,b*.8);s.closePath();
  return new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:8}).rotateX(pi/2);
}
function vessel(k,{length,beam,color,name,rows,high,seed}){
  const deck=5;
  k.shape(hull(length,beam,deck+.4),color,0,deck,0,1,1,1);
  k.shape(hull(length-.4,beam+.12,3.2),0x8f2f26,0,-.1,0,1,1,1);
  k.shape(hull(length,beam,.5),white,0,deck+.55,0,1.002,1,1.01);
  k.shape(hull(length-1.6,beam-1.2,.2),0x8a4d3d,0,deck+.68,0,1,1,1);
  const stern=-length/2+11;
  k.box(white,stern,deck+7,0,9,14,beam*.82);
  for(let i=0;i<4;i++)k.box(0x274152,stern+.1,deck+3+i*3,0,9.1,1,beam*.74);
  k.box(white,stern+.6,deck+14.6,0,8,1.4,beam*1.04);k.box(0x1b2f3c,stern+1.5,deck+13.4,0,8,1.3,beam*.86);
  k.box(color,stern-6.4,deck+7,0,3.6,12,5);k.box(yellow,stern-6.4,deck+11,0,3.7,1.6,5.1);
  k.beam(white,[stern,deck+15,0],[stern,deck+21,0],.2);k.beam(white,[length/2-9,deck,0],[length/2-9,deck+9,0],.22);
  for(const s of [-1,1]){k.light(s<0?0xff4a3a:0x5dff8a,stern+2,deck+14.8,s*beam*.52,.5,.5,.3);k.text(name,length*.22,2.5,s*(beam/2+.09),18,s>0?0:pi,'#'+color.toString(16).padStart(6,'0'));}
  k.light(0xfff2cf,stern,deck+21,0,.5,.5,.5);
  // Boxes in bays, with one low bay where the crane is at work.
  const bays=floor((length-46)/13.2),from=stern+12.6;
  for(let i=0;i<bays;i++)for(let r=0;r<rows;r++){
    const top=1+floor(high*random(seed+i,r));
    for(let h=0;h<top;h++)container(k,from+i*13.2,deck+.7+h*2.62,(r-(rows-1)/2)*2.5,floor(random(seed+i*31,r*7+h)*97));
  }
}
function tug(k){
  k.shape(hull(20,7.4,3),0x1d2f45,0,1.9,0,1,1,1);k.shape(hull(20,7.4,.5),dark,0,2.3,0,1.03,1,1.08);
  k.box(0x9a4a2c,-1,2.2,0,15,.3,6);k.box(white,1.4,3.9,0,7,3.2,4.6);k.box(white,2,6.4,0,4,2,3.8);k.box(0x1b2f3c,2.05,6.6,0,4.06,1,3.86);
  for(const s of [-1,1])k.shape(drum,orange,-3.4,5,s*1.3,1.1,3.4,1.1);
  k.beam(white,[2,7.4,0],[2,11,0],.14);k.light(0xffe9b8,2,11,0,.35,.35,.35);
}
// Foam behind a hull that moves.
function wake(k,w){
  const geo=new THREE.PlaneGeometry(1,1).rotateX(-pi/2);
  for(const s of [-1,1])k.shape(geo,0xa9d5d8,-8,.12,s*w*.42,26,1,w*.16,s*.16);
  k.shape(geo,0x86bcc4,-9,.1,0,20,1,w*.5);
}
function lorry(k,cab){
  for(const x of [-5,-3.7,3.2,7.6])for(const s of [-1,1])k.shape(wheel,dark,x,.5,s*1.02,1,1,.4);
  k.box(dark,-.2,1.05,0,12.6,.3,1.5);k.box(steel,6.2,.95,0,4.4,.35,1.6);
  k.box(cab,7.5,2.25,0,2.3,2.4,2.4);k.box(0x1d3140,8.45,2.6,0,.5,1,2.15);k.box(cab,6.6,3.6,0,1.4,.4,2.2);
  for(const s of [-1,1]){k.light(0xfff3cf,8.69,1.4,s*.85,.06,.28,.4);k.light(0xff4030,-6.52,1.1,s*.9,.06,.2,.35);}
}

const FRONT=QUAY+5, REAR=QUAY+27, TOP=33, HOLD=9, REST=1.3;
function quayCrane(k,x,j){
  const color=j<3?0x2f7fb0:yellow;
  for(const s of [-1,1]){
    for(const z of [FRONT,REAR]){
      k.box(steel,x+s*8,.9,z,2.4,1.6,4.6);
      for(const v of [-1.5,1.5])k.shape(wheel.clone().rotateY(pi/2),dark,x+s*8,.4,z+v,.5,.8,.8);
      k.beam(color,[x+s*8,1.6,z],[x+s*5.4,TOP,z],1.15);
    }
    k.box(color,x+s*7.6,12,(FRONT+REAR)/2,1,1.3,22);
    k.beam(color,[x+s*7.7,12.6,REAR],[x+s*5.8,TOP,FRONT],.6);
    k.box(color,x+s*3.4,TOP,(FRONT+REAR)/2+7,1.1,1.8,44);
    k.beam(color,[x+s*4.6,TOP,FRONT],[x+s*1.4,TOP+17,FRONT+1],.9);k.beam(color,[x+s*1.4,TOP+17,FRONT+1],[x+s*3.4,TOP,REAR+14],.45);
    k.box(yellow,x+s*8,2.4,FRONT,1.4,1.2,1.4);
    k.light(0xfff4d2,x+s*4.6,TOP-1.3,FRONT+2,.9,.35,.9);k.light(0xfff4d2,x+s*4.6,TOP-1.3,REAR,.9,.35,.9);
  }
  for(const z of [FRONT,REAR])k.box(color,x,TOP,z,13,1.6,1.5);
  k.box(color,x,TOP+17,FRONT+1,3.6,1.2,1.2);k.box(white,x,TOP+2.9,REAR+10,8,4,10);
  k.light(0xff3b30,x,TOP+18,FRONT+1,.6,.6,.6);
  k.text('PRIOK 0'+(j+1),x,TOP+2.9,REAR+15.1,6.6,0,'#1d5478');
}
// The path of the spreader: from the truck over the ship and back.
export function spreader(j,t){
  const start=jobStart(j,t,quaySlot(j)),u=t-start,on=works(j,start),land=LANE,sea=QUAY-(j<3?14:11.5);
  const from=works(j,start-50)?REST:HOLD;
  if(!on)return {z:land,y:lerp(from,HOLD,smooth(u,0,3)),held:false,on};
  const deck=6.2,z=u<15?lerp(land,sea,smooth(u,3,12)):lerp(sea,land,smooth(u,24,35));
  const y=u<12?lerp(from,24,smooth(u,0,5)):u<18?lerp(24,deck,smooth(u,12,17.5)):u<36?lerp(deck,24,smooth(u,19,25)):lerp(24,HOLD,smooth(u,36,41))-(HOLD-REST)*smooth(u,46.5,49.8);
  return {z,y,held:u>18.5,on};
}
function yardCrane(k,x){
  for(const s of [-1,1])for(const z of [BACK-4,BACK+20]){
    k.box(orange,x+s*5,1.6,z,3.6,1,1.1);
    for(const v of [-1.1,1.1])k.shape(wheel,dark,x+s*5+v,.75,z,1.5,1.5,.7);
    k.box(orange,x+s*5,9.6,z,.9,15.4,.9);
  }
  for(const s of [-1,1])k.box(orange,x+s*5,17.4,BACK+8,1,1.5,25.4);
  for(const z of [BACK-4,BACK+20])k.box(orange,x,17.2,z,10.8,1,.9);
  k.box(white,x+5.6,4,BACK-4,1.2,2.6,2.4);
  for(const s of [-1,1])k.light(0xfff4d2,x+s*3.4,16.4,BACK+8,.7,.3,.7);
}
const CELL=BACK+13;
export function hoist(j,t){
  const start=jobStart(j,t,yardSlot(j)),u=t-start,had=works(j,start-7*STEP-50);
  const z=u<20?lerp(BACK,CELL,smooth(u,4,11)):lerp(CELL,BACK,smooth(u,24,32));
  const y=u<11?lerp(REST,12,smooth(u,0,4)):u<18?lerp(12,2.7,smooth(u,11,16)):u<38?lerp(2.7,12,smooth(u,18,23)):lerp(12,HOLD,smooth(u,38,42))-(HOLD-REST)*smooth(u,46.5,49.8);
  return {z,y,held:had&&u<17};
}

export function pelabuhan(world,add,site){
  const k=inLight(world),now=()=>site.elapsed??0;
  const actor=(draw,animate)=>world.actor(g=>draw(inLight(g)),g=>animate(g,now()));
  const mask=deckOver(280,124);
  mask.position.y=-.5;
  k.m.group.add(mask);
  // The deck of the terminal, the quay wall, rails and painted lanes.
  k.box(concrete,0,-1,0,280,2,124);
  k.box(0x7c817e,0,-4.4,QUAY-.2,280,8.8,1.4);
  for(let x=-136;x<=136;x+=8){k.box(dark,x,-2.6,QUAY-1.1,1.6,3.6,.9);if(x%16===8)k.shape(drum,yellow,x,.45,QUAY+1.4,.8,.9,.8);}
  k.box(yellow,0,.02,QUAY+2.6,278,.05,.25);
  for(const z of [FRONT,REAR])k.box(steel,0,.05,z,276,.1,.24);
  for(const z of [LANE,BACK])for(const s of [-1,1])for(let x=-114;x<=114;x+=9)k.box(white,x,.02,z+s*2.3,4,.05,.16);
  for(const s of [-1,1])for(let z=LANE+R;z<BACK-R;z+=8)k.box(white,s*(HALF-2.5),.02,z+3,.16,.05,4);

  for(const [j,x] of CRANES.entries()){
    quayCrane(k,x,j);
    // The boom stands up while there is no ship below it.
    const reach=35;
    actor(g=>{
      const color=j<3?0x2f7fb0:yellow;
      for(const s of [-1,1])g.box(color,s*3.4,0,-reach/2,1.1,1.7,reach);
      for(let i=1;i<=5;i++)g.box(color,0,0,-i*7+.5,6.8,.8,.7);
      for(const s of [-1,1])g.light(0xfff4d2,s*3.4,-1.1,-reach*.75,.8,.3,.8);
    },(g,t)=>{
      const u=mod(t,ROUND),up=j<3?0:max(1-smooth(u,DOCKED-2,DOCKED+6),smooth(u,CAST-9,CAST-1));
      g.position.set(x,TOP,FRONT-1);g.rotation.x=1.25*up;
    });
    actor(g=>{g.box(red,0,TOP-1.8,0,6,1.2,3.6);g.box(white,2.4,TOP-3.6,2.6,1.8,2.4,2);g.box(0x1b2f3c,2.4,TOP-3.8,1.55,1.7,1.6,.1);},
      (g,t)=>g.position.set(x,0,spreader(j,t).z));
    actor(g=>{for(const u of [-3.6,3.6])for(const v of [-.8,.8])g.box(dark,u,.5,v,.12,1,.12);},(g,t)=>{
      const p=spreader(j,t);g.position.set(x,p.y+3.2,p.z);g.scale.y=max(.1,TOP-2.4-p.y-3.2);
    });
    actor(g=>{g.box(yellow,0,2.95,0,12.1,.5,1.5);for(const s of [-1,1])g.box(yellow,s*5.8,2.85,0,.4,.6,2.5);},
      (g,t)=>{const p=spreader(j,t);g.position.set(x,p.y,p.z);});
    actor(g=>container(g,0,0,0,j*3+1),(g,t)=>{const p=spreader(j,t);g.visible=p.held;g.position.set(x,p.y,p.z);});

    const yx=yardX(j);
    yardCrane(k,yx);
    actor(g=>{g.box(red,0,17.8,0,8,1,2.6);},(g,t)=>g.position.set(yx,0,hoist(j,t).z));
    actor(g=>{for(const u of [-3.4,3.4])g.box(dark,u,.5,0,.12,1,.5);},(g,t)=>{const p=hoist(j,t);g.position.set(yx,p.y+3.1,p.z);g.scale.y=max(.1,14-p.y);});
    actor(g=>g.box(yellow,0,2.9,0,12.1,.5,2.3),(g,t)=>{const p=hoist(j,t);g.position.set(yx,p.y,p.z);});
    actor(g=>container(g,0,0,0,j*3+1),(g,t)=>{const p=hoist(j,t);g.visible=p.held;g.position.set(yx,p.y,p.z);});
    // Stacks beside the lane, with a gap for the box that comes next.
    for(const [r,z] of [[0,BACK+6.4],[1,BACK+9.3],[2,CELL+.2],[3,BACK+16.3]])for(let h=0;h<(r===2?1:1+floor(3.4*random(j+40,r)));h++)container(k,yx,h*2.62,z,floor(97*random(j*5+r,h)));
  }
  // The storage yard in the middle of the loop.
  for(let i=-7;i<=7;i++)for(let r=0;r<9;r++){
    if(i%5===0||r===4)continue;
    const z=REAR+13.5+r*3.1,n=floor(4.6*random(i+60,floor(r/2)));
    for(let h=0;h<n;h++)container(k,i*14.4,h*2.62,z,floor(97*random(i*9+r,h+3)));
  }
  // Floodlight masts, the office and the gate on the southern lane.
  for(const x of [-116,0,116])for(const z of [REAR+6,BACK-10]){
    k.beam(steel,[x,0,z],[x,27,z],.6);k.box(steel,x,27,z,4,.5,4);
    for(const s of [-1,1]){world.light(0xfff6da,x+s*1.6,27.4,z,.7,.9,3);world.light(0xfff6da,x,27.4,z+s*1.6,3,.9,.7);}
  }
  const GATE=71, OUT=56.5;
  for(const z of [OUT-3.6,OUT+3.6])k.box(white,GATE,3.4,z,1.2,6.8,1);
  k.box(blue,GATE,7.6,OUT,3,2,9.4);k.text('TANJUNG PRIOK',GATE-1.55,7.6,OUT,8.6,-pi/2,'#1f6fa3');k.text('TANJUNG PRIOK',GATE+1.55,7.6,OUT,8.6,pi/2,'#1f6fa3');
  k.box(white,GATE-3,1.5,OUT-3.6,3,3,1.6);k.box(0x1b2f3c,GATE-3,1.9,OUT-3.6,3.05,1,1.65);

  // Terminal trucks on the loop.
  for(let i=0;i<SLOTS;i++){
    const pose=(g,t)=>{const p=truckAt(i,t);g.position.set(p.x,0,p.z);g.rotation.y=p.heading;};
    actor(g=>lorry(g,[orange,white,blue][i%3]),pose);
    actor(g=>container(g,0,0,0,(i%5)*3+1),(g,t)=>{pose(g,t);g.position.y=REST;g.visible=loaded(i,t);});
  }
  // Lorries from outside queue for the gate and move up one by one.
  const LINE=15;
  const queue=(i,t)=>{
    const n=floor(t/8),x=-127+17*mod(i+n+smooth(t/8-n,.1,.5)-1,LINE);
    return {x,size:clamp(min(x+128,129-x)/6,.001,1)};
  };
  for(let i=0;i<LINE;i++)actor(g=>{lorry(g,[0x2c5f9e,0xb23a2f,0xe4e1d6,0x3a7d56][i%4]);if(i%4)container(g,0,REST,0,i*5+2);},
    (g,t)=>{const p=queue(i,t);g.position.set(p.x,0,OUT);g.scale.setScalar(p.size);});
  actor(g=>{g.box(red,0,0,3,.16,.16,6);g.box(white,0,0,2,.17,.17,.9);g.box(white,0,0,4.4,.17,.17,.9);},(g,t)=>{
    const u=mod(t,8)/8;
    g.position.set(GATE-1,1.2,OUT-3);g.rotation.x=-1.35*(smooth(u,0,.1)-smooth(u,.55,.7));
  });

  // Ships. The large one stays, the feeder comes and goes between two tugs.
  const float=(g,t,i,x,z)=>{g.position.set(x,WATER+.12*sin(t*.7+i),z);g.rotation.x=.006*sin(t*.55+i);};
  actor(g=>vessel(g,{length:142,beam:25,color:0x1c4e80,name:'NUSANTARA',rows:9,high:4.4,seed:11}),(g,t)=>float(g,t,0,-48,QUAY-14.6));
  for(const [x,z] of [[-110,-1],[-104,1],[12,-1],[20,1]])k.beam(white,[x,-.9,QUAY-3.2],[x+z*9,.6,QUAY+1.4],.07);
  actor(g=>{vessel(g,{length:98,beam:19,color:0x8c2f2a,name:'BAHARI',rows:6,high:3.4,seed:71});},(g,t)=>{
    const p=shipAt(t);float(g,t,2,p.x,p.z);g.rotation.y=pi;g.scale.setScalar(max(.001,p.size));
  });
  const sail=(draw,width,pose)=>{
    actor(draw,(g,t)=>{const p=pose(t);float(g,t,width,p.x,p.z);g.rotation.y=p.heading;g.scale.setScalar(max(.001,p.size??1));});
    actor(g=>wake(g,width),(g,t)=>{
      const p=pose(t),q=pose(t-.3),speed=min(1,Math.hypot(p.x-q.x,p.z-q.z)/2.2);
      g.visible=speed>.12&&(p.size??1)>.5;
      g.position.set(p.x-cos(p.heading)*p.half,WATER,p.z+sin(p.heading)*p.half);g.rotation.y=p.heading;g.scale.set(.3+.9*speed,1,1);
    });
  };
  for(const s of [-1,1])sail(tug,7.4,t=>{
    const p=shipAt(t),u=mod(t,ROUND);
    // Beside the ship at sea, against its side at the berth, waiting in between.
    const push=u<100?smooth(u,17,23)*(1-smooth(u,DOCKED,DOCKED+7)):smooth(u,CAST-10,CAST-3)*(1-smooth(u,CAST+16,CAST+22));
    const wait=u<100?smooth(u,DOCKED+2,DOCKED+14):u<CAST-3?1-smooth(u,CAST-16,CAST-4):0;
    const sea={x:p.x+s*26-10,z:p.z-24-s*3},side={x:p.x+s*24,z:p.z-20.2};
    const x=lerp(sea.x,side.x,push),z=lerp(sea.z,side.z,push);
    return {x:lerp(x,72+s*26,wait),z:lerp(z,QUAY-74+s*5,wait),heading:lerp(pi,1.5*pi,push),size:p.size,half:10};
  });
  // More ships wait at anchor for a berth.
  for(const [i,[x,z,a,length,color,name]] of [[-190,-262,.5,120,0x2d5c46,'SAMUDRA'],[120,-300,.35,136,0x3b3f49,'KATULISTIWA'],[330,-240,.62,104,0x1f6fa3,'CENDANA']].entries())
    actor(g=>vessel(g,{length,beam:20,color,name,rows:7,high:3.6,seed:200+i*40}),(g,t)=>{float(g,t,i+4,x,z);g.rotation.y=a+.04*sin(t*.05+i);});
  sail(g=>{
    g.shape(hull(13,4,1.8),orange,0,1,0,1,1,1);g.box(white,-.5,2.1,0,5,2,2.8);g.box(0x1b2f3c,-.4,2.4,0,5.05,.8,2.85);
  },4,t=>{const w=t*.07;return {x:40+190*cos(w),z:-188+22*sin(w),heading:Math.atan2(-22*cos(w),-190*sin(w)),half:6};});

  // Dockers on the quay, guards at the gate and people who walk along the fence.
  const crew=(x,z,h,g,move)=>{const p=add(x,z,h,g,move,false,PROFILE_CONSTRUCTION);p.tint=random(floor(x*7),z)>.5?0xf07a28:0xd8e04a;return p;};
  for(const [j,x] of CRANES.entries()){
    crew(x+10.4,QUAY+3.6,pi/2,UPPER_WORK_GUARD);crew(x-10.5,QUAY+3.8,.4,UPPER_CHAT);crew(x-11.6,QUAY+4.4,-2.6,UPPER_CHAT);
    crew(x+9.6,LANE+4,pi/2,UPPER_HAIL_WAVE,(p,t)=>{p.weight=.25+.75*(t-jobStart(j,t,quaySlot(j))>45);});
    crew(yardX(j)-8,BACK-6,-pi/2,j%2?UPPER_PHONE:UPPER_WORK_GUARD);
  }
  for(let i=0;i<16;i++){
    const lap=236,way=i%2?1:-1,speed=1.15+.3*random(i,9);
    crew(0,0,way>0?0:pi,i%3?0:UPPER_CHAT,(p,t)=>{
      const d=mod(lap*i/16+t*speed,lap);
      p.x=way*(d-lap/2);p.z=REAR+3.4+(i%4)*.7;p.distance=20+t*speed;p.size=clamp(min(d,lap-d),.001,1);
    });
  }
  for(const [x,z,h] of [[GATE-5,OUT-4.2,pi],[GATE+3,OUT-4.4,pi],[GATE-7,OUT+4,pi]])crew(x,z,h,UPPER_WORK_GUARD);
}

// The floodlit ground, and the light of the cranes on the water beside them.
export function floodlight(){
  const geo=new THREE.PlaneGeometry(280,124,56,24).rotateX(-pi/2),p=geo.attributes.position,c=[],color=new THREE.Color();
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i);
    let level=.1;
    for(const u of [-116,0,116])for(const v of [REAR+6,BACK-10])level+=.42*Math.exp(-((x-u)**2+(z-v)**2)/1300);
    for(const u of CRANES)level+=.4*Math.exp(-((x-u)**2/240+(z-LANE)**2/260));
    level*=max(0,1-(x/140)**8)*max(0,1-(z/62)**8);
    color.setHex(0xffe6bd).multiplyScalar(min(.62,level));c.push(color.r,color.g,color.b);
  }
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const group=new THREE.Mesh(geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3)),material);
  group.name='Lampu sorot';group.position.y=.12;
  return {group,update(night){group.visible=night>.02;material.color.setScalar(night);}};
}
