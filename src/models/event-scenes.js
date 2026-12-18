import * as THREE from 'three';
import { makePeople } from '../pedestrians.js';
import { destination } from './destinations.js';
import { builder } from './venues.js';
import {
  CLIP_IDLE, CLIP_WALK, CLIP_STRIDE_CYCLE_M, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_DINE,
  UPPER_CARRY_TRAY, PROFILE_RESIDENT, PROFILE_MUSICIAN, PROFILE_PKL, PROFILE_EXECUTIVE,
  createHumanGeometry, deterministicSeedHash as random, generateContinuousHumanTraits, packAgeBuildRain
} from './human-rig-bat.js';

const pi=Math.PI, red=0xda243b, ivory=0xfff6e0, gold=0xffbc3e, dark=0x202a3b, teal=0x007d78;
const sphere=new THREE.IcosahedronGeometry(.5,1);
const drum=new THREE.CylinderGeometry(.5,.5,1,12);
const fringe=new THREE.ConeGeometry(.5,1,4).rotateZ(pi);

// An oval with straight sides and tangent semicircles. Heading follows
// the tangent, so the walkers turn without reversing or jumping at the seam.
function circuit(half,radius,z,count,speed){
  const straight=half*2,arc=pi*radius,lap=2*(straight+arc);
  return (p,t,i)=>{
    const travel=t*speed, d=(lap*i/count+travel)%lap;
    const side=d<lap/2?1:-1, u=d% (lap/2);
    const a=Math.max(0,u-straight)/radius;
    p.x=side*(u<straight?u-half:half+radius*Math.sin(a));
    p.z=z-side*radius*Math.cos(a);
    p.heading=(side>0?0:pi)-a;
    p.distance=travel;
  };
}

function procession(add,half,radius,z,count,speed,uniform=false){
  const step=circuit(half,radius,z,count,speed);
  for(let i=0;i<count;i++){
    add(0,0,0,uniform?0:i%4===1?UPPER_CHAT:0,(p,t)=>step(p,t,i),uniform);
  }
}

function rally(k,add,site){
  const narrow=site.id==='hi',rows=narrow?2:4;
  const gap=narrow ? .95 : 1.14, half=narrow?7:8;
  const messages=['DAMAI','SUARA KAMI','DIALOG','ASPIRASI'];
  let board=0;
  for(let j=0;j<rows;j++)for(let i=-6;i<=6;i++){
    const n=(i+6)+13*j,phase=random(n,41)*2*pi;
    const x=i*1.09+.36*(random(n,3)-.5),z=(j-(rows-1)/2)*gap+.29*(random(n,4)-.5);
    const sign=(i+6+2*j)%5===0 && j%2===0;
    const heading=pi/2-.04*x+.3*Math.sin(phase);
    const p=add(x,z,heading,sign||n%3===1?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{
      p.heading=heading+.16*Math.sin(t*1.4+phase);
      p.lean=.08*Math.sin(t*2.7+phase);
      if(!sign && n%3===1)p.weight=.55+.45*Math.sin(t*1.55+phase);
    });
    if(!sign)continue;
    const num=board++,color=[0xa52c48,teal,0x514294,0xbd501c][num%4];
    k.actor(panel=>{
      panel.box(0x966537,0,.05,0,.055,1.42,.055);
      panel.box(color,0,.78,0,1.23,.68,.07);
      for(const side of [-1,1]){
        panel.box(ivory,0,.54,side*.041,.91,.036,.01);
        panel.text(messages[num%4],0,.82,.044*side,1.14,side>0?0:pi,'#'+color.toString(16).padStart(6,'0'));
      }
    },(g,t)=>{
      g.position.set(p.x+.28,1.88*p.scale+.11*Math.sin(t*3+phase),p.z-.25);
      g.rotation.set(.06*Math.cos(t*2+phase),p.heading-pi/2,.16*Math.sin(t*3+phase));
    });
  }
  procession(add,half,narrow?1.78:3,0,narrow?21:30,1.04);
  // The outer apron at Senayan has a low divider behind the assembly.
  if(site.id==='dpr'){
    k.box(0x284439,0,1.42,-5.06,8.7,1.12,.22);
    k.text('DPR  •  MPR  RI',0,1.44,-4.935,5.35,0,'#284439');
    for(const x of [-4.2,4.2])k.box(gold,x,1.42,-4.93,.08,1.08,.04);
  }
  for(const side of [-1,1]){
    const x=side*7.64;
    k.box(dark,x,.58,0,.49,1.16,.52);
    for(const y of [.35,.83])k.shape(sphere,0x485266,x,y,.25,.35,.35,.09);
  }
}

function ceremony(k,add){
  k.box(0xf3eae2,0,.16,-7,2.8,.32,2.4);
  k.box(red,0,.39,-7,1.75,.16,1.63);
  k.shape(drum,ivory,0,5.3,-7,.13,10.6,.13);
  k.shape(sphere,gold,0,10.66,-7,.25,.25,.25);
  for(let row=0;row<6;row++)for(let col=-4;col<=4;col++){
    const x=col*1.32+(col>=0?.65:-.65);
    add(x,row*1.38-1.75,pi/2,0,(p,t)=>{p.lean=.025*Math.sin(t*1.25);},true);
  }
  add(0,-2.65,-pi/2,0,null,true);
  for(const x of [-1.95,1.95])add(x,-7,Math.sign(x)>0?pi:0,UPPER_CHAT,null,true);
  procession(add,7.7,1,-4.55,8,1.25,true);
}

// Separate vertices along the seam keep the red and white bands sharp.
function flag(group){
  const geo=new THREE.PlaneGeometry(3,2,20,2).toNonIndexed();
  const pos=geo.attributes.position,colors=[];
  for(let i=0;i<pos.count;i+=3){
    const color=new THREE.Color(pos.getY(i)+pos.getY(i+1)+pos.getY(i+2)>0?red:0xffffff);
    for(let j=0;j<3;j++)colors.push(color.r,color.g,color.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const cloth=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true}));
  cloth.position.set(1.5,0,-7);
  group.add(cloth);
  return t=>{
    const phase=(t%38)/38;
    const lift=THREE.MathUtils.smoothstep(phase,0,.34)-THREE.MathUtils.smoothstep(phase,.78,1);
    cloth.position.y=2.55+6.8*lift;
    for(let i=0;i<pos.count;i++){
      const u=(pos.getX(i)+1.5)/3;
      pos.setZ(i,u*(.34*Math.sin(u*8-t*4)+.1*Math.sin(u*13-t*6+pos.getY(i))));
    }
    pos.needsUpdate=true;
    geo.computeVertexNormals();
  };
}

function concert(k,add){
  k.box(dark,0,.55,-6.7,15,1.1,6);
  k.box(0x92254d,0,3.47,-9.58,14.8,5.1,.28);
  k.box(teal,0,6.18,-6.7,15.6,.5,6.55);
  k.text('HUT JAKARTA',0,6.12,-3.36,7.5,0,'#92254d');
  for(let i=-12;i<=12;i++){
    k.shape(fringe,gold,i*.6,5.65,-3.53,.76,.6,.36);
    k.light(i%2?0xffd378:0xff7798,i*.6,5.65,-3.92,.25,.2,.26);
  }
  for(const s of [-1,1]){
    k.box(gold,s*7,3.5,-4,.2,5,.2);
    k.box(dark,s*6.2,1.58,-4.34,1.2,3.16,.92);
    for(let j=0;j<3;j++)k.shape(sphere,0x4b5261,s*6.2,.55+j,-3.87,.79,.79,.14);
    for(let j=0;j<4;j++)k.box(j%2?gold:teal,s*(4.6+.66*j),3.54,-9.38,.36,3-.44*j,.17);
  }
  for(let i=-2;i<=2;i++){
    const p=add(i*1.76,i===0?-4.7:-6.4,-pi/2,i%2?UPPER_CHAT:UPPER_HAIL_WAVE,(p,t)=>{
      p.lean=.23*Math.sin(t*4.4+i);
      p.heading=-pi/2+.4*Math.sin(t*2+i);
    },false,PROFILE_MUSICIAN);
    p.y=1.1;
    if(i%2)k.shape(drum,0xbd6336,i*1.76,1.6,-5.86,.82,1,.82);
  }
  for(let i=0;i<74;i++){
    const x=(i%13-6)*1.11+.43*(random(i,1)-.5),z=Math.floor(i/13)*1.25-1.64+.5*random(i,2);
    add(x,z,pi/2-x*.074,i%4?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{
      const beat=t*4.4+random(i,32)*1.8;
      p.lean=.19*Math.sin(beat);
      p.weight=.65+.35*Math.sin(beat*.5);
      p.y=i%5===0 ? .23*Math.max(0,Math.sin(beat)) : 0;
    });
  }
  procession(add,7.3,1.05,7.45,14,1.12);
}

function festival(k,add){
  const dishes=['Kerak Telor','Soto Betawi','Bir Pletok','Asinan','Nasi Uduk','Kue Rangi'];
  const colors=[0xde5336,teal,0xe29216,0x37874b,0xb43658,0x1969a1];
  for(let i=0;i<6;i++){
    const s=i<3?-1:1, x=(i%3-1)*5.45,z=s*6.32,col=colors[i];
    k.box(0x9c572e,x,.5,z-s,4.48,1,1.05);
    k.box(col,x,.71,z-s*1.53,4.48,.35,.04);
    for(const a of [-1,1])for(const b of [-1,1])k.box(dark,x+a*2.1,1.48,z+b*1.26,.085,2.96,.085);
    for(let j=-4;j<=4;j++){
      k.box(j%2?ivory:col,x+j*.54,3.02,z,.54,.14,3.63);
      for(const b of [-1,1])k.box(j%2?ivory:col,x+j*.54,2.85,z+b*1.79,.54,.34,.12);
    }
    for(const a of [-1,1])k.text(dishes[i],x,2.61,z+a*1.89,3.15,a===1?0:pi,'#603927');
    k.light(0xffd589,x,2.82,z,3.7,.12,.17);
    for(let j=-2;j<=2;j++){
      k.shape(drum,ivory,x+j*.75,1.08,z-s,.54,.14,.54);
      k.shape(sphere,j%2?gold:0x699c37,x+j*.75,1.19,z-s,.47,.29,.46);
    }
    add(x,z,s*pi/2,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
    for(let j=-1;j<=1;j++)add(x+j*1.13,s*(3.94+random(i,j)*.27),-s*pi/2,j?UPPER_DINE:UPPER_CHAT);
  }
  for(let j=-4;j<=4;j++){
    const y=3.7+j*j*.05;
    k.beam(dark,[j*2-1,y+.025-j*.05,0],[j*2+1,y+.025+j*.05,0],.024);
    k.light(j%2?0xffcd61:0xfa7954,j*2,y-.16,0,.24,.32,.24);
  }
  for(const s of [-1,1]){
    k.box(dark,s*9,2.38,0,.1,4.76,.1);
    k.text('KULINER BETAWI',0,3.22,s*.08,6,s>0?0:pi,'#006e65');
  }
  procession(add,6.1,2.31,0,27,1.11);
  for(let i=-3;i<=3;i++)add(i*1.48,.35*Math.sin(i),i%2?0:pi,UPPER_DINE);
}

const draw={demo:rally,food:festival,birthday:concert,ceremony};

// The landmark detail layer containing the iron bars is omitted in eco mode.
function gateRails(){
  const m=builder(0,0),box=m.frame(0,-8.5,0);
  for(let i=-48;i<=48;i++)box(dark,i*.25,1.77,0,.052,2.62,.06);
  for(const h of [.51,2.94])box(dark,0,h,0,24,.1,.1);
  return m.finish();
}

export function eventScene(site){
  const people=[];
  function add(x,z,heading,gesture,move,uniform=false,profile=PROFILE_RESIDENT){
    const seed=site.seed+people.length;
    const look=generateContinuousHumanTraits(seed,0,uniform?PROFILE_EXECUTIVE:profile,.5,false);
    const p={x,z,y:0,heading,gesture,move,look,phase:uniform?0:random(seed,20),
      scale:uniform?1:look.scaleY,uniform,distance:0,lean:0,weight:1};
    people.push(p);
    return p;
  }
  const group=destination({...site,x:0,z:0,draw:k=>draw[site.kind](k,add,site)},typeof window!=='undefined');
  const rails=site.id==='dpr'?gateRails():null;
  if(rails)group.add(rails);
  const wave=site.kind==='ceremony'?flag(group):null;
  const batch=makePeople(group,people.length,createHumanGeometry());
  const [anim,upper,meta]=batch.attrs,mesh=batch.people;
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3(),color=new THREE.Color();
  batch.shadows.count=mesh.count=people.length;
  mesh.frustumCulled=false;
  for(const [i,p] of people.entries()){
    const a=p.look;
    mesh.setColorAt(i,p.uniform?color.setHex(0xffffff):color.fromArray(a.rgb));
    meta.setXYZW(i,a.seed24,packAgeBuildRain(a.ageNorm,a.buildNorm,0),p.uniform?PROFILE_EXECUTIVE:a.traitWord,.82+.37*p.phase);
  }
  function update(t,eco=false){
    if(rails)rails.visible=eco;
    for(let i=0;i<people.length;i++){
      const p=people[i];
      p.move?.(p,t);
      matrix.makeRotationY(p.heading).scale(scale.set(p.look.scaleX,p.scale,p.look.scaleZ)).setPosition(p.x,p.y,p.z);
      mesh.setMatrixAt(i,matrix);
      batch.shadows.setMatrixAt(i,matrix.makeScale(1.24,1,.89).setPosition(p.x,p.y+.015,p.z));
      const walking=p.distance>0;
      const phase=walking?p.distance/(CLIP_STRIDE_CYCLE_M[CLIP_WALK]*p.scale):t*.45;
      anim.setXYZW(i,walking?CLIP_WALK:CLIP_IDLE,(phase+p.phase)%1,0,0);
      upper.setXYZW(i,p.gesture,p.weight,p.lean,0);
    }
    anim.needsUpdate=upper.needsUpdate=mesh.instanceMatrix.needsUpdate=batch.shadows.instanceMatrix.needsUpdate=true;
    for(const tick of group.userData.ticks??[])tick(t);
    wave?.(t);
  }
  update(0);
  return {group,update};
}
