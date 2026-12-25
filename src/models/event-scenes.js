import * as THREE from 'three';
import { makePeople } from '../pedestrians.js';
import { destination } from './destinations.js';
import { builder } from './venues.js';
import { createFireworks } from './fireworks.js';
import { plans, rally, turmoil } from './demo.js';
import { natal, candles, churchLights, bells } from './natal.js';
import { padam, workLight } from './padam.js';
import { pelabuhan, floodlight, portCues } from './pelabuhan.js';
import * as laga from './laga.js';
import * as banjir from './banjir.js';
import * as kebakaran from './kebakaran.js';
import * as lomba from './lomba.js';
import * as konser from './konser.js';
import { powerCues } from '../outage.js';
import { imlek, capgomeh, festoon, lionDrum } from './imlek.js';
import {
  CLIP_IDLE, CLIP_WALK, CLIP_STRIDE_CYCLE_M, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_DINE,
  UPPER_CARRY_TRAY, UPPER_PHONE, UPPER_WORK_GUARD, PROFILE_RESIDENT, PROFILE_MUSICIAN, PROFILE_PKL, PROFILE_EXECUTIVE,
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

function concert(k,add,site,title='HUT JAKARTA'){
  k.box(dark,0,.55,-6.7,15,1.1,6);
  k.box(0x92254d,0,3.47,-9.58,14.8,5.1,.28);
  k.box(teal,0,6.18,-6.7,15.6,.5,6.55);
  k.text(title,0,6.12,-3.36,7.5,0,'#92254d');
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

// The stage of the city birthday with a countdown, a larger crowd behind it,
// and trumpet and balloon sellers at the sides.
function newYear(k,add,site){
  concert(k,add,site,'TAHUN BARU');
  for(let i=0;i<78;i++){
    const x=(i%13-6)*1.13+.4*(random(i,51)-.5),z=8.9+Math.floor(i/13)*.92+.35*random(i,52);
    add(x,z,pi/2-x*.05,i%3?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{
      const beat=t*3.6+random(i,53)*6;
      p.lean=.15*Math.sin(beat);
      p.weight=.6+.4*Math.sin(beat*.5);
      p.y=i%6===0 ? .2*Math.max(0,Math.sin(beat)) : 0;
    });
  }
  for(const s of [-1,1]){
    const x=s*10.6,z=3;
    k.box(0x9c572e,x,.55,z,1.5,1.1,2.6);
    k.box(s<0?red:teal,x,2.5,z,2.1,.12,3.2);
    for(const a of [-1,1])for(const b of [-1,1])k.box(dark,x+a*.95,1.3,z+b*1.5,.07,2.5,.07);
    k.light(0xffd589,x,2.36,z,.18,.12,2.6);
    // Paper trumpets stand upright on the cart.
    for(let j=0;j<12;j++)k.shape(fringe,[gold,red,teal,0xc44fa0][j%4],x+(j%3-1)*.42,1.55,z-1.05+Math.floor(j/3)*.7,.26,.95,.26);
    for(let j=0;j<7;j++){
      const a=j*2.4,bx=x+.75*Math.cos(a),bz=z+1.9+.6*Math.sin(a),y=3.6+j*.24;
      k.shape(sphere,[red,gold,0x4fb3ff,0xff7ab8][j%4],bx,y,bz,.72,.86,.72);
      k.beam(ivory,[bx,y-.4,bz],[x,1.2,z+1.7],.012);
    }
    add(x-s*1.5,z,s>0?pi:0,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
    add(x-s*2.6,z+.7,s>0?0:pi,UPPER_CHAT);
  }
}

// The next first of January in Jakarta, or this one during January.
export function newYearNumber(date=new Date()){
  const [year,month]=new Date(date.getTime()+7*3600e3).toISOString().split('-').map(Number);
  return month>1?year+1:year;
}
// What the screen on the stage says at a time of the diorama clock.
export function countdownText(minutes,year){
  if(minutes<720)return [String(year),'SELAMAT TAHUN BARU'];
  const left=Math.max(1,Math.ceil((1440-minutes)*60-1e-6));
  if(left<=10)return [String(left),''];
  const two=n=>String(n).padStart(2,'0');
  return [(left>=3600?two(Math.floor(left/3600))+':':'')+two(Math.floor(left/60)%60)+':'+two(left%60),'MENUJU '+year];
}
function countdown(group){
  if(typeof window==='undefined')return;
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=160;
  const ctx=canvas.getContext('2d'),map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  const screen=new THREE.Mesh(new THREE.PlaneGeometry(11.6,3.63),new THREE.MeshBasicMaterial({map}));
  screen.position.set(0,3.85,-9.12);
  group.add(screen);
  const year=newYearNumber();
  let shown;
  return minutes=>{
    const [big,small]=countdownText(minutes,year);
    if(shown===big+small)return;
    shown=big+small;
    ctx.fillStyle='#160b2c';ctx.fillRect(0,0,512,160);
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#ffd45e';ctx.font='800 '+(small?92:140)+'px "Segoe UI",system-ui,sans-serif';
    ctx.fillText(big,256,small?64:86);
    ctx.fillStyle='#ffffff';ctx.font='700 32px "Segoe UI",system-ui,sans-serif';
    ctx.fillText(small,256,134);
    map.needsUpdate=true;
  };
}

// Phone lights of the people on the lawns, only for views from far away.
function crowdLights(){
  const pos=[];
  for(let i=0;pos.length<2100;i++){
    const x=(random(i,61)-.5)*250,z=(random(i,62)-.5)*250,r=Math.max(Math.abs(x),Math.abs(z));
    // The ring of paths around the plaza of the monument.
    if(r>66&&r<122)pos.push(x,1.7,z);
  }
  const geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const lights=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xb9a37c,size:1.25,sizeAttenuation:false,transparent:true}));
  lights.frustumCulled=false;
  return lights;
}

// Rest area on the toll road during the exodus, with the cones of the
// contraflow. Local +Z faces the road, the reversed lane lies beside the median.
const lane=[[-417,45],[-341,49.9],[-264,54.9],[-196,60.3],[396,60.3]];
const cone=new THREE.ConeGeometry(.5,1,8);
function exodus(k,add,site){
  let ahead=0;
  for(let i=1;i<lane.length;i++){
    const [x,z]=lane[i-1],[u,v]=lane[i],length=Math.hypot(u-x,v-z);
    for(;ahead<length;ahead+=6.5){
      const a=x+(u-x)*ahead/length,b=z+(v-z)*ahead/length;
      k.box(dark,a,.1,b,.46,.06,.46);
      k.shape(cone,0xff6a1f,a,.5,b,.38,.8,.38);
      k.shape(cone,ivory,a,.58,b,.27,.24,.27);
    }
    ahead-=length;
  }
  // Overflow parking between the forecourt and the slip road.
  k.box(0x5b6167,0,-.02,27.4,66,.1,13.4);
  for(let x=-31.5;x<=31.5;x+=3)k.box(ivory,x,.04,23.4,.1,.02,4.8);
  k.box(0xffb21f,0,.04,26.4,64,.02,.12);
  // Police post, a banner across the way in and a board for the full car park.
  const x=28,z=15.4;
  for(const a of [-1,1])for(const b of [-1,1])k.box(ivory,x+a*2.7,1.35,z+b*1.6,.1,2.7,.1);
  k.box(0x2456a6,x,2.78,z,6,.22,3.8);
  k.shape(fringe.clone().rotateZ(pi),0x2f6fd0,x,3.35,z,7.6,1,4.8);
  k.box(0xffffff,x,2.45,z+1.93,5.8,.62,.08);
  k.text('POS PELAYANAN LEBARAN',x,2.45,z+1.98,5.5,0,'#173f86');
  k.box(0x8a5a36,x,.8,z+.9,2.8,.08,.8);
  for(const s of [-1,1])k.box(dark,s*7.4,2.7,20.6,.16,5.4,.16);
  k.box(teal,0,4.7,20.6,14.9,1.25,.1);
  k.text('SELAMAT MUDIK',0,4.7,20.67,13.2,0,'#007d78');
  k.box(dark,12.2,1.1,20.4,.12,2.2,.12);
  k.box(red,12.2,2.35,20.4,3.5,1.05,.12);
  k.text('PARKIR PENUH',12.2,2.35,20.48,3.2,0,'#da243b');
  // Families rest on mats beside the cars, others queue or stroll.
  for(let i=0;i<7;i++){
    const u=-4.5+i*4.1+(i>1?5:0),v=18.3+.5*random(i,71);
    if(u>25)continue;
    k.box([0x3a7ca8,0xb8483b,0x4d8a55][i%3],u,.05,v,2.6,.04,1.9);
    k.box([0xc56a2c,0x3a6ea5][i%2],u+.8,.27,v-.5,.6,.42,.42);
    for(let j=0;j<4;j++)add(u-.8+j*.5,v+(j%2?.45:-.4),j%2?pi/2:-pi/2,j%2?UPPER_CHAT:UPPER_DINE);
  }
  for(let i=0;i<14;i++)add(8+i*.86,14.6,0,i%3?0:UPPER_PHONE,(p,t)=>{p.lean=.05*Math.sin(t+i);});
  for(const [u,v,a] of [[-2.6,25.6,pi/2],[7.5,26.6,pi],[23.5,18.9,pi/2]])add(u,v,a,UPPER_WORK_GUARD,null,true);
  for(let i=0;i<4;i++)add(x-1.2+i*.8,z-.1,pi/2,UPPER_CHAT,null,true);
  procession(add,25,1.1,13.2,22,1.05);
}

// The eve of Lebaran: floats with a bedug between rows of torch bearers. Every
// file goes round a long lap, and shrinks away where the street is closed.
const LAP=184,PACE=1.05,FLOATS=3;
const place=(offset,t)=>((offset+t*PACE)%LAP+LAP)%LAP-LAP/2;
const fade=x=>THREE.MathUtils.clamp((LAP/2-Math.abs(x))/5,.001,1);
const green=0x14703a,brass=0xe0a93a;
function float(g,i){
  // Lit by its own lamps.
  const shape=(geo,color,x,y,z,w,h,d)=>g.m.shape(geo,color,x,y,z,w,h,d,0,false,6);
  g={...g,shape,box:g.m.frame(0,0,0,6)};
  g.box(i%2?0xe8e8e2:0x2f6fae,2.9,1.25,0,1.7,1.7,2.1);
  g.box(0x1d2935,3.1,1.75,0,1.4,.6,2.13);
  g.box(0x3b3f45,0,.62,0,7.4,.3,2);
  g.box(green,-1,1.02,0,5.9,.52,2.4);
  g.box(brass,-1,1.3,0,6,.07,2.5);
  for(const x of [2.7,-2.6])for(const s of [-1,1])g.shape(sphere,0x17191c,x,.45,s*.95,.9,.9,.36);
  for(const s of [-1,1]){
    g.light(0xfff2c4,3.78,1,s*.7,.08,.22,.34);
    for(let j=0;j<12;j++)g.light([0x7dff9a,0xffd45e,0xffffff][j%3],-3.8+j*.5,1.42,s*1.24,.13,.13,.13);
    g.text('TAKBIRAN',-1,1.02,s*1.22,4.6,s>0?0:pi,'#14703a');
  }
  // A small mosque at the tail and the bedug on its frame in front of it.
  g.box(ivory,-3.1,2.05,0,1.3,1.4,1.7);
  g.light(0xffc65a,-2.42,1.95,0,.04,.9,.6);
  g.shape(sphere,green,-3.1,2.95,0,1.5,1.5,1.5);
  g.shape(cone,brass,-3.1,3.95,0,.16,.6,.16);
  for(const s of [-1,1]){
    g.box(ivory,-3.1,2.55,s*1,.26,2.4,.26);
    g.shape(cone,green,-3.1,4.05,s*1,.42,.7,.42);
  }
  for(const s of [-1,1])g.box(0x6b3d20,.1,1.9,s*.75,1.3,1.1,.12);
  g.shape(barrel,0x8c4a22,.1,2.32,0,1.25,1.25,1.7);
  for(const s of [-1,1]){
    g.shape(barrel,0xf0dfc0,.1,2.32,s*.87,1.13,1.13,.06);
    g.shape(barrel,brass,.1,2.32,s*.78,1.31,1.31,.08);
  }
}
const barrel=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(pi/2);
function takbiran(k,add){
  for(let i=0;i<FLOATS;i++){
    const start=i*LAP/FLOATS;
    k.actor(g=>float(g,i),(g,t)=>{
      const x=place(start,t);
      g.position.set(x,0,0);g.scale.setScalar(fade(x));
    });
    const ride=(u,v,heading,gesture,y,beat)=>add(0,v,heading,gesture,(p,t)=>{
      const x=place(start,t);
      p.x=x+u*fade(x);p.y=y*fade(x);p.size=fade(x);
      if(beat)p.weight=.35+.65*Math.abs(Math.sin(t*5.2+v));
    });
    for(const s of [-1,1])ride(.1,s*1.08,s*pi/2,UPPER_HAIL_WAVE,1.34,true);
    ride(1.35,.5,0,UPPER_HAIL_WAVE,1.34);ride(1.4,-.45,0,UPPER_CHAT,1.34);ride(-1.5,.55,.3,UPPER_HAIL_WAVE,1.34);
    // Torch bearers walk in three files behind the float.
    for(let j=0;j<22;j++)for(const side of [-1,0,1]){
      const n=i*66+j*3+side+1,offset=start-7-j*2.25+.7*(random(n,81)-.5),z=side*2.15+.5*(random(n,82)-.5);
      add(0,z,0,(n%5)?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{
        p.x=place(offset,t);p.size=fade(p.x);p.distance=300+t*PACE;p.weight=.8;
        p.lean=.03*Math.sin(t*2+n);
      }).torch=n%5!==0;
    }
  }
  // Onlookers on both kerbs, under strings of lamps.
  for(let i=0;i<64;i++){
    const s=i%2?1:-1,x=-58+Math.floor(i/2)*3.7+1.6*random(i,91);
    add(x,s*(5.7+1.2*random(i,92)),s*pi/2,i%3?UPPER_HAIL_WAVE:UPPER_PHONE,(p,t)=>{
      if(i%3)p.weight=.5+.5*Math.sin(t*1.7+i);
    });
  }
  for(const s of [-1,1])for(let x=-80;x<=80;x+=16){
    k.box(dark,x,2.6,s*5.1,.09,5.2,.09);
    k.shape(sphere,s>0?green:brass,x,5.3,s*5.1,.34,.34,.34);
    if(x<80)for(let j=1;j<16;j++)
      k.light([0x7dff9a,0xffd45e,0xfff4d8][j%3],x+j,5.1-1.1*Math.sin(j/16*pi),s*5.1,.16,.16,.16);
  }
}
// Lamps on the dome and the minaret of the mosque, and pools of light on the
// street. Heights follow the slider of the landmark tiles.
function illumination(site){
  const group=new THREE.Group(),pos=[],colors=[],color=new THREE.Color();
  const lamp=(x,y,z,hex)=>{pos.push(x,y,z);color.setHex(hex);colors.push(color.r,color.g,color.b);};
  const warm=0xffd98a,mint=0x8dffb0;
  const domes=[[-467.8,35.4,-1260,23,18.6,16],[-397,37,-1222,7.4,8.8,8]];
  for(const [x,y,z,r,h,ribs] of domes){
    for(let i=0;i<ribs;i++)for(let j=0;j<15;j++){
      const a=i/ribs*2*pi,b=j/15*pi/2;
      lamp(x+r*Math.cos(b)*Math.cos(a),y+h*Math.sin(b),z+r*Math.cos(b)*Math.sin(a),i%2?mint:warm);
    }
    for(let i=0;i<ribs*6;i++)lamp(x+(r+.4)*Math.cos(i/ribs/3*pi),y-.6,z+(r+.4)*Math.sin(i/ribs/3*pi),0xffffff);
  }
  const [mx,mz]=[-411.8,-1090];
  for(let y=4;y<68;y+=1.5)for(let i=0;i<4;i++)lamp(mx+3*Math.cos(i*pi/2+y*.09),y,mz+3*Math.sin(i*pi/2+y*.09),i%2?mint:warm);
  for(let y=70;y<97;y+=1.3)lamp(mx,y,mz,warm);
  const strings=new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3)).setAttribute('color',new THREE.Float32BufferAttribute(colors,3)),
    new THREE.PointsMaterial({vertexColors:true,size:2.1,sizeAttenuation:false,transparent:true,depthWrite:false}));
  // Floodlight from below: bright at the foot, gone at the top.
  const glow=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const shade=(geo,hex,level)=>{
    const p=geo.attributes.position,c=[];
    for(let i=0;i<p.count;i++){color.setHex(hex).multiplyScalar(level(p.getX(i),p.getY(i),p.getZ(i)));c.push(color.r,color.g,color.b);}
    return geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  };
  for(const [x,y,z,r,h] of domes){
    const shell=new THREE.Mesh(shade(new THREE.SphereGeometry(1,28,8,0,2*pi,0,pi/2),0x9fd8a4,(a,b)=>.5-.4*b),glow);
    shell.scale.set(r+.5,h+.5,r+.5);shell.position.set(x,y,z);
    group.add(shell);
  }
  const shaft=new THREE.Mesh(shade(new THREE.CylinderGeometry(3.2,3.2,66,14,8,true).translate(0,34,0),0xffdc9a,(a,b)=>.7-.5*b/68),glow);
  shaft.position.set(mx,0,mz);
  group.add(strings,shaft);
  // Street lamps and torches light the road.
  const pool=new THREE.Mesh(shade(new THREE.PlaneGeometry(176,17,44,6).rotateX(-pi/2),0xffa84a,(x,y,z)=>
    .42*Math.max(0,1-(x/88)**2)*Math.max(0,1-(z/8.5)**2)*(.75+.25*Math.cos(x*pi/8))),glow);
  pool.position.set(0,.09,0);
  const holder=new THREE.Group();
  holder.rotation.y=-site.angle;
  holder.add(group);
  // World coordinates inside the group of the event.
  group.position.set(-site.x,0,-site.z);
  const all=new THREE.Group().add(holder,pool);
  return {group:all,update(night,scale){
    all.visible=night>.02;
    holder.scale.y=scale;holder.position.y=-site.base;
    strings.material.opacity=night;
    glow.color.setScalar(night);
  }};
}
// Strokes of the bedug within one bar of 2.4 seconds.
const strokes=[0,.6,.9,1.2,1.8,2.1];
function bedug(){
  let last=-1;
  return t=>{
    const at=Math.floor(t/2.4)*6+strokes.findLastIndex(s=>s<=t%2.4+1e-9);
    const hit=at!==last&&last>=0;
    last=at;
    return hit;
  };
}
// One bamboo torch in the raised right hand of each bearer.
function torches(group,bearers){
  const stick=new THREE.InstancedMesh(new THREE.CylinderGeometry(.025,.032,1.15,5),new THREE.MeshLambertMaterial({color:0xa07a3c}),bearers.length);
  const flame=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({color:0xffa62b}),bearers.length);
  const m=new THREE.Matrix4(),s=new THREE.Vector3();
  stick.frustumCulled=flame.frustumCulled=false;
  stick.name='Obor';
  group.add(stick,flame);
  return t=>{
    for(const [i,p] of bearers.entries()){
      const k=p.hidden?.001:p.size,x=p.x+.16*k,z=p.z+.3*k,y=p.scale*k;
      stick.setMatrixAt(i,m.makeScale(k,k,k).setPosition(x,1.95*y,z));
      const flicker=1+.22*Math.sin(t*11+i*2.1);
      flame.setMatrixAt(i,m.makeScale(.2*k,.42*k*flicker,.2*k).setPosition(x,1.95*y+.72*k,z));
    }
    stick.instanceMatrix.needsUpdate=flame.instanceMatrix.needsUpdate=true;
  };
}

// Scenes that bring their own moving parts, see `live` in each file.
const shows={laga,banjir,kebakaran,lomba,konser};
const draw={demo:rally,food:festival,birthday:concert,ceremony,newyear:newYear,mudik:exodus,takbiran,natal,imlek,capgomeh,padam,port:pelabuhan};

// The landmark detail layer containing the iron bars is omitted in eco mode.
function gateRails(){
  const m=builder(0,0),box=m.frame(0,-8.5,0);
  for(let i=-48;i<=48;i++)box(dark,i*.25,1.77,0,.052,2.62,.06);
  for(const h of [.51,2.94])box(dark,0,h,0,24,.1,.1);
  return m.finish();
}

// The scenes of far regions come as `module`, with the same parts as in `shows`.
export function eventScene(site,module=shows[site.kind]){
  const people=[];
  function add(x,z,heading,gesture,move,uniform=false,profile=PROFILE_RESIDENT){
    const seed=site.seed+people.length;
    const look=generateContinuousHumanTraits(seed,0,uniform?PROFILE_EXECUTIVE:profile,.5,false);
    const p={x,z,y:0,heading,gesture,move,look,phase:uniform?0:random(seed,20),
      scale:uniform?1:look.scaleY,uniform,distance:0,lean:0,weight:1,size:1};
    people.push(p);
    return p;
  }
  const group=destination({...site,x:0,z:0,draw:k=>(draw[site.kind]??module.draw)(k,add,site)},typeof window!=='undefined');
  const rails=site.id==='dpr'?gateRails():null;
  if(rails)group.add(rails);
  const wave=site.kind==='ceremony'?flag(group):null;
  const show=site.kind==='newyear'?createFireworks():null,screen=show&&countdown(group),sky=show&&new THREE.Group();
  if(show){
    // The fireworks stand around the monument and keep the axes of the map.
    const [dx,dz]=site.monument,c=Math.cos(site.angle),s=Math.sin(site.angle);
    const lights=crowdLights();
    sky.add(show.group,lights);
    sky.position.set(dx*c-dz*s,0,dx*s+dz*c);
    sky.rotation.y=-site.angle;
    sky.userData.lights=lights;
  }
  const bearers=people.filter(p=>p.torch),fire=bearers.length?torches(group,bearers):null;
  const lunar=site.kind==='imlek'||site.kind==='capgomeh';
  const lit=people.filter(p=>p.candle),glimmer=lit.length?candles(group,lit):null;
  const lights=site.kind==='takbiran'?illumination(site):site.kind==='natal'?churchLights(site):lunar?festoon(site):site.kind==='padam'?workLight():site.kind==='port'?floodlight():null;
  if(lights)group.add(lights.group);
  // In economy mode only the first part is drawn: police, then a thinner crowd.
  if(site.kind==='demo')people.sort((a,b)=>(a.rank??0)-(b.rank??0));
  const chaos=site.kind==='demo'?turmoil(site,group,people):null;
  const batch=makePeople(group,people.length,createHumanGeometry());
  const [anim,upper,meta]=batch.attrs,mesh=batch.people;
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3(),color=new THREE.Color();
  batch.shadows.count=mesh.count=people.length;
  mesh.frustumCulled=false;
  for(const [i,p] of people.entries()){
    const a=p.look;
    mesh.setColorAt(i,p.uniform?color.setHex(0xffffff):p.tint?color.setHex(p.tint):color.fromArray(a.rgb));
    meta.setXYZW(i,a.seed24,packAgeBuildRain(a.ageNorm,a.buildNorm,0),p.uniform?PROFILE_EXECUTIVE:a.traitWord,.82+.37*p.phase);
  }
  const own=module?.live(site,group,people);
  if(own?.group)group.add(own.group);
  let bright=1,thin=false;
  function update(t,eco=false){
    if(rails)rails.visible=eco;
    if(chaos||site.region)batch.shadows.count=mesh.count=eco?Math.ceil(people.length*.6):people.length;
    if(site.region&&thin!==eco){thin=eco;people.forEach((p,i)=>{p.hidden=i>=mesh.count;});}
    for(let i=0;i<people.length;i++){
      const p=people[i];
      p.move?.(p,t);
      matrix.makeRotationY(p.heading).scale(scale.set(p.look.scaleX,p.scale,p.look.scaleZ).multiplyScalar(p.size)).setPosition(p.x,p.y,p.z);
      mesh.setMatrixAt(i,matrix);
      batch.shadows.setMatrixAt(i,matrix.makeScale(1.24*p.size,1,.89*p.size).setPosition(p.x,p.y+.015,p.z));
      const walking=p.distance>0;
      const clip=walking?p.clip??CLIP_WALK:CLIP_IDLE;
      const phase=walking?p.distance/(CLIP_STRIDE_CYCLE_M[clip]*p.scale):t*.45;
      anim.setXYZW(i,clip,(phase+p.phase)%1,0,0);
      upper.setXYZW(i,p.gesture,p.weight,p.lean,0);
    }
    anim.needsUpdate=upper.needsUpdate=mesh.instanceMatrix.needsUpdate=batch.shadows.instanceMatrix.needsUpdate=true;
    for(const tick of group.userData.ticks??[])tick(t);
    wave?.(t);
    fire?.(t);
    glimmer?.(t);
    chaos?.(t);
    own?.update?.(t,eco);
  }
  // Everything on the ground hides from far away, the sky does not.
  const ground=[...group.children];
  function stage(dt,{minutes,night,height,scale,eco}){
    screen?.(minutes);
    sky.scale.y=scale;
    sky.userData.lights.visible=height>170&&night>.5;
    for(const child of ground)child.visible=height<900;
    return show.update(dt,minutes,night,eco);
  }
  if(sky)group.add(sky);
  update(0);
  if(own)return {group,update,sounds:module.sounds,cue:own.cue,hear:own.hear,queue:own.queue,stage(dt,view){
    own.stage?.(dt,view);
    brighten(own.glow?.(view.night)??1+1.2*view.night);
  }};
  return {group,update,...(chaos&&{fleet:plans[site.id].fleet}),...(show&&{stage,show}),...(lights&&{...(site.kind==='natal'?{toll:bells()}:site.kind==='padam'?{cue:powerCues(site)}:site.kind==='port'?{cue:portCues(site)}:{beat:lunar?lionDrum():bedug(),loud:lunar?.42:1}),stage(dt,{night,scale}){
    lights.update(night,scale);
    // Torches and lamps brighten the clothes of the crowd.
    brighten(1+2.4*night);
  }})};
  function brighten(k){
    if(Math.abs(k-bright)<.02)return;
    bright=k;
    for(const [i,p] of people.entries())mesh.setColorAt(i,(p.uniform?color.setHex(0xffffff):p.tint?color.setHex(p.tint):color.fromArray(p.look.rgb)).multiplyScalar(k));
    mesh.instanceColor.needsUpdate=true;
  }
}
