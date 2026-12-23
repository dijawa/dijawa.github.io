import * as THREE from 'three';
import {
  UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD,
  PROFILE_CONSTRUCTION, PROFILE_PKL, PROFILE_CHILD, deterministicSeedHash as random
} from './human-rig-bat.js';
import { feederTimes, roundTime } from '../outage.js';

// The crew of the power company in a side street of Menteng. Local +X runs
// north along the street, local -Z is the paved yard beside it.
const pi=Math.PI, {sin,cos}=Math;
const white=0xf2f4f3, blue=0x0b72a8, yellow=0xf4c51c, dark=0x25292e, grey=0x8d969b, concrete=0xb9b6ac, wood=0x7a5230, orange=0xf06a22;
const box=new THREE.BoxGeometry(), drum=new THREE.CylinderGeometry(.5,.5,1,14), wheel=drum.clone().rotateX(pi/2);
const cone=new THREE.ConeGeometry(.5,1,10), ball=new THREE.SphereGeometry(.5,10,7);

// Lamps on a battery or a generator, which the power cut leaves on.
const battery=(k,geo,color,x,y,z,w,h,d,angle=0)=>k.m.shape(geo,color,x,y,z,w,h,d,angle,false,7);
export const bolt=[-1,-6.1];
// What stands in the light of the work lamps.
const inLight=k=>({...k,
  box:(color,x,y,z,w,h,d)=>k.m.shape(box,color,x,y,z,w,h,d,0,false,8),
  shape:(geo,color,x,y,z,w,h,d,angle=0)=>k.m.shape(geo,color,x,y,z,w,h,d,angle,false,8)});

function truck(k,x,z){
  for(const u of [-2.15,1.75])for(const v of [-1,1])k.shape(wheel,dark,x+u,.46,z+v*.95,.92,.92,.28);
  k.box(dark,x,.72,z,6.1,.24,1.8);
  k.box(white,x+2.25,1.6,z,1.65,1.6,2.05);
  k.box(0x24404f,x+2.62,1.98,z,.95,.62,2.09);
  k.box(blue,x-.85,1.25,z,4.3,.8,2.1);k.box(yellow,x-.85,1.25,z,4.32,.17,2.13);
  for(const v of [-1,1])k.text('PLN',x-.6,1.4,z+v*1.08,1.5,v>0?0:pi,'#0b72a8');
  for(const v of [-.65,.65])battery(k,box,0xfff1c4,x+3.09,1.05,z+v,.06,.24,.36);
  // Outriggers and the turntable.
  for(const u of [-2.9,.6])for(const v of [-1,1]){k.box(yellow,x+u,.5,z+v*1.35,.2,.9,.2);k.box(dark,x+u,.05,z+v*1.35,.5,.1,.5);}
  k.shape(drum,yellow,x-1.4,1.95,z,.9,.6,.9);
}
function pickup(k,x,z){
  for(const u of [-1.45,1.45])for(const v of [-1,1])k.shape(wheel,dark,x+u,.36,z+v*.76,.72,.72,.22);
  k.box(white,x,.78,z,4.7,.55,1.65);k.box(white,x+.45,1.35,z,1.9,.65,1.5);k.box(0x24404f,x+.45,1.4,z,1.94,.42,1.53);
  k.box(yellow,x,.78,z,4.72,.12,1.68);
  for(const v of [-.35,.35])k.beam(grey,[x-2.3,1.75,z+v],[x+1.9,1.86,z+v],.04);
  for(let i=0;i<9;i++)k.beam(grey,[x-2.1+i*.45,1.77,z-.35],[x-2.1+i*.45,1.77,z+.35],.025);
}

// A transformer on two poles, as on most streets of the city.
function transformer(k){
  const [x,z]=bolt;
  for(const u of [-1.35,1.35]){
    k.shape(drum,concrete,x+u,4.8,z,.3,9.6,.3);
    k.box(yellow,x+u,1.5,z,.33,.5,.33);
  }
  k.box(grey,x,4.6,z,3.3,.16,1);k.box(grey,x,8.6,z,3.4,.14,.14);
  k.box(0x77858a,x,5.55,z,1.5,1.6,.95);
  for(let i=0;i<7;i++)for(const v of [-1,1])k.box(0x66757b,x-.6+i*.2,5.5,z+v*.58,.06,1.25,.22);
  for(const u of [-.45,0,.45]){k.shape(drum,0x8a4a2f,x+u,6.6,z,.14,.55,.14);k.beam(dark,[x+u,6.9,z],[x+u*2.6,8.6,z],.025);}
  k.box(grey,x+1.35,2.1,z+.4,.75,1.1,.4);
  // Lines that leave to both sides.
  for(const u of [-1,1])for(const v of [-.05,.05,.15])k.beam(dark,[x+u*1.4,8.7+v,z+v],[x+u*15,8.1+v,z+.8+v],.02);
}

export function padam(k,add,site){
  const now=()=>roundTime(site.elapsed),[off,on]=feederTimes(0);
  const dead=t=>t>=off&&t<on+.4;
  const lamp=inLight(k);
  transformer(lamp);
  for(const u of [-1,1])k.shape(drum,concrete,bolt[0]+u*15,4.3,bolt[1]+.8,.26,8.6,.26);
  const tx=-1.6,tz=-.9;
  truck(lamp,tx,tz);
  pickup(lamp,8.6,-1.6);
  // The arm reaches the transformer and comes down once the light is back.
  const reachOf=t=>THREE.MathUtils.smoothstep(t,off+5,off+12)*(1-THREE.MathUtils.smoothstep(t,on+4,on+9));
  const foot=new THREE.Vector3(tx-1.4,2.2,tz),hand=new THREE.Vector3(),low=new THREE.Vector3(tx+2.2,2.9,tz),high=new THREE.Vector3(bolt[0]-.2,5,bolt[1]+1.75);
  const elbow=new THREE.Vector3(),place=()=>{
    const r=reachOf(now());
    hand.lerpVectors(low,high,r);hand.y+=1.4*sin(r*pi);
    return elbow.addVectors(foot,hand).multiplyScalar(.5).add(new THREE.Vector3(0,1.5+1.2*r,0));
  };
  const arm=(end,from,to)=>k.actor(g=>inLight(g).box(yellow,.5,0,0,1,end,end),g=>{
    place();const a=from(),b=to(),d=b.clone().sub(a),n=d.length();
    g.position.copy(a);g.scale.set(n,1,1);g.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),d.divideScalar(n));
  });
  arm(.3,()=>foot,()=>elbow);arm(.22,()=>elbow,()=>hand);
  k.actor(g=>{
    for(const [x,z,w,d] of [[-.5,0,.08,1],[.5,0,.08,1],[0,-.5,1,.08],[0,.5,1,.08]])inLight(g).box(white,x,.5,z,w,1,d);
    g.box(yellow,0,0,0,1.05,.1,1.05);
    battery(g,box,0xfff6d8,-.42,1.12,-.42,.22,.16,.16);
  },g=>{place();g.position.copy(hand);});
  const lineman=add(0,0,pi/2,UPPER_HAIL_WAVE,p=>{
    place();p.x=hand.x;p.z=hand.z;p.y=hand.y+.06;p.weight=.35+.65*reachOf(now());
  },false,PROFILE_CONSTRUCTION);
  lineman.tint=blue;
  // Amber beacon on the cab.
  k.actor(g=>battery(g,drum,0xffa21c,0,0,0,.3,.2,.3),(g,t)=>{
    g.position.set(tx+2.2,2.52,tz);g.scale.setScalar(t%.9<.45?1.2:.55);
  });
  // The bang of the fuse and the smoke after it.
  for(let i=0;i<10;i++)k.actor(g=>battery(g,ball,i%2?0xfff3b0:0xffa02c,0,0,0,.2,.2,.2),g=>{
    const u=(now()-off)/1.5,a=i*2.4;
    g.visible=u>=0&&u<1;
    g.position.set(bolt[0]+2.1*u*cos(a),6.8+(1.6+random(i,3)*2)*u-6.5*u*u,bolt[1]+2.1*u*sin(a));
    g.scale.setScalar(Math.max(.001,1.3-u));
  });
  for(let i=0;i<6;i++)k.actor(g=>g.shape(ball,0x6d7072,0,0,0,1,1,1),g=>{
    const t=now(),u=((t-off)*.22+i/6)%1;
    g.visible=t>off+.5&&t<off+12;
    g.position.set(bolt[0]+u*1.4,6.6+u*4.5,bolt[1]+.4*sin(i*3+u*4));
    g.scale.setScalar(.15+1.3*u*(1-u)*2);
  });
  // Work lamps on a tripod with a generator behind them.
  for(const [x,z] of [[-5.6,-4.1],[4.2,-4.3]]){
    for(let i=0;i<3;i++)k.beam(dark,[x,1.5,z],[x+.6*cos(i*2.1),0,z+.6*sin(i*2.1)],.03);
    k.beam(dark,[x,1.4,z],[x,2.7,z],.035);
    k.box(yellow,x,2.8,z,.75,.42,.2);battery(k,box,0xfffbe8,x,2.8,z-.12,.64,.32,.05);
  }
  const genset=(x,z)=>{
    k.box(0xc8322a,x,.55,z,1.1,.62,.7);k.box(dark,x,.16,z,1.2,.1,.8);k.box(dark,x+.4,.95,z,.3,.2,.3);
    for(const v of [-1,1])k.beam(dark,[x-.6,.1,z+v*.36],[x-.6,1.02,z+v*.36],.03);
  };
  genset(6.2,-4.6);
  for(const x of [-7.4,-6,5.4,12.6])for(const z of [-2.8,2.4]){
    k.shape(cone,orange,x,.4,z,.46,.8,.46);k.shape(drum,white,x,.42,z,.27,.14,.27);k.box(dark,x,.03,z,.5,.06,.5);
  }
  k.box(yellow,-8.6,1.05,0,.08,.8,2.6);k.text('ADA PERBAIKAN LISTRIK',-8.66,1.05,0,2.5,-pi/2,'#8a5a00');
  for(const v of [-1.1,1.1])k.box(dark,-8.6,.4,v,.08,.8,.08);
  // The crew on the ground.
  for(const [x,z,h,g] of [[-2.9,-3.6,pi/2,UPPER_WORK_GUARD],[.8,-3.8,pi/2,UPPER_CHAT],[2.4,-5.2,pi,UPPER_CHAT],[-7.6,1.4,pi,UPPER_WORK_GUARD],[11.2,-.1,0,UPPER_WORK_GUARD],[5.4,-3.3,pi,UPPER_CARRY_TRAY]]){
    const p=add(x,z,h,g,null,false,PROFILE_CONSTRUCTION);
    p.tint=blue;
  }

  // A coffee stall, lit by its bulb or by a lantern when that one is dead.
  const sx=7.4,sz=-8.6;
  k.box(wood,sx,.5,sz,3.4,1,1);k.box(blue,sx,2.75,sz,4.2,.1,2.6);
  for(const u of [-1.9,1.9])for(const v of [-1.1,1.1])k.box(wood,sx+u,1.35,sz+v,.09,2.7,.09);
  k.box(yellow,sx,2.45,sz+1.28,4,.5,.05);k.text('WARKOP',sx,2.45,sz+1.32,2.2,0,'#a3331d');
  k.light(0xffe2a0,sx+.9,2.55,sz,.18,.22,.18);
  battery(k,drum,0xfff0c0,sx-.8,1.2,sz,.18,.36,.18);
  for(let i=0;i<7;i++)k.shape(drum,[0xb5472f,white,0x3b7a4f][i%3],sx-1.4+i*.42,1.13,sz-.25,.15,.28,.15);
  k.box(wood,sx,.45,sz+1.9,3.2,.09,.4);for(const u of [-1.4,1.4])k.box(wood,sx+u,.22,sz+1.9,.08,.44,.36);
  add(sx+.4,sz-.95,-pi/2,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
  genset(sx+3,sz+.4);

  // Neighbours leave their houses with candles and phones, and cheer at the end.
  for(let i=0;i<34;i++){
    const row=i%2,x=-13+i*.72+.4*random(i,81),z=row?-9.4-1.9*random(i,82):3.7+1.4*random(i,83);
    if(row&&Math.abs(x-sx)<2.8)continue;
    const child=i%8===5,p=add(x,z,row?-pi/2:pi/2,UPPER_PHONE,q=>{
      const t=now(),glad=t>on+.4&&t<on+8;
      q.gesture=glad?UPPER_HAIL_WAVE:i%3?UPPER_PHONE:UPPER_CHAT;
      q.y=glad?.22*Math.abs(sin(t*6+i)):0;
      // They walk out of their houses one by one, and back when it is over.
      const out=THREE.MathUtils.clamp((t-off-2-9*random(i,84))/3,0,1),back=THREE.MathUtils.clamp((t-on-9-4*random(i,85))/3,0,1);
      const u=out-back,far=1-u,way=(row?i%4<2:i%4<1)?1:-1;
      q.x=x+way*(row?2.6:1)*far;q.z=z+(row?-.4:2.8)*far;
      q.size=THREE.MathUtils.clamp(u*5,.001,1);
      const face=row?-pi/2:pi/2,dx=-way*(row?2.6:1),dz=row?.4:-2.8,sign=back>0?-1:1;
      q.heading=u>0&&u<1?Math.atan2(-dz*sign,dx*sign):face;
      q.distance=(out+back)*2.9;
    },false,child?PROFILE_CHILD:undefined);
    const side=row?1:-1,torch=i%3;
    k.actor(g=>battery(g,torch?box:ball,torch?0xe8f4ff:0xffc35a,0,0,0,torch?.13:.12,torch?.2:.17,.05+.07*!torch),g=>{
      const t=now();
      g.visible=p.size>.5&&dead(t);
      g.position.set(p.x+.06,(child?.8:1.22)+p.y,p.z+side*.42);
    });
  }
}

// The pool of the work lamps, the headlights and the lantern of the stall.
export function workLight(){
  const pools=[[-1,-5.4,7.5,1],[4.2,-1.4,5,.6],[7.2,-7.6,4,.55]];
  const geo=new THREE.PlaneGeometry(34,24,52,38).rotateX(-pi/2),p=geo.attributes.position,c=[],color=new THREE.Color();
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i)-3;
    p.setZ(i,z);
    let level=0;
    for(const [u,v,r,s] of pools)level+=s*Math.exp(-((x-u)**2+(z-v)**2)/(r*r)*2.4);
    const edge=Math.max(0,1-(x/17)**4)*Math.max(0,1-((z+3)/12)**4);
    color.setHex(0xffe0a6).multiplyScalar(.5*level*edge);c.push(color.r,color.g,color.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const group=new THREE.Mesh(geo,material);
  group.name='Lampu kerja';group.position.y=.1;
  return {group,update(night){group.visible=night>.02;material.color.setScalar(night);}};
}
