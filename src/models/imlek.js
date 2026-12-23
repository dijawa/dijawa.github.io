import * as THREE from 'three';
import {
  UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_DINE, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD,
  PROFILE_MUSICIAN, PROFILE_PKL, PROFILE_CHILD, deterministicSeedHash as random
} from './human-rig-bat.js';

// Chinese New Year in the courtyard of Pantjoran PIK, and the Cap Go Meh parade
// on Jalan Pancoran in Glodok. Both have lions, a dragon and a drum.
const pi=Math.PI, {sin,cos}=Math, red=0xc9241f, gold=0xf6b832, ivory=0xfff3dc, dark=0x26282e, jade=0x1f7d68, wood=0x7a4527;
const ball=new THREE.SphereGeometry(.5,12,9), drum=new THREE.CylinderGeometry(.5,.5,1,14), cone=new THREE.ConeGeometry(.5,1,8);
const roof=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4), disc=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(pi/2);
const blossom=new THREE.IcosahedronGeometry(.5,0);

export function zodiac(year){
  return ['TIKUS','KERBAU','MACAN','KELINCI','NAGA','ULAR','KUDA','KAMBING','MONYET','AYAM','ANJING','BABI'][(year-4)%12];
}
const thisYear=()=>{const d=new Date(Date.now()+7*3600e3);return d.getUTCFullYear()+(d.getUTCMonth()>2?1:0);};

// The inner lamps make lanterns, lions and dragons visible at night.
const glowing=(m,level=6)=>(geo,color,x,y,z,w,h,d,angle=0)=>m.shape(geo,color,x,y,z,w,h,d,angle,false,level);
function lantern(k,x,y,z,size=.8,color=red){
  const s=glowing(k.m);
  s(ball,color,x,y,z,size,size*.82,size);
  for(const v of [-1,1])s(drum,gold,x,y+v*size*.4,z,size*.45,size*.12,size*.45);
  s(cone,gold,x,y-size*.75,z,size*.16,size*.5,size*.16);
}
// A rope that sags between two points, with lanterns on it.
function garland(k,a,b,count,sag,size){
  const at=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-sag*sin(u*pi),a[2]+(b[2]-a[2])*u];
  for(let i=0;i<6;i++)k.beam(dark,at(i/6),at((i+1)/6),.02);
  for(let i=1;i<=count;i++){
    const [x,y,z]=at(i/(count+1));
    lantern(k,x,y-size*.65,z,size,i%3===2?gold:red);
  }
}

// Two dancers under one costume: the cloth hides them down to the knees.
function costume(k,color,trim){
  const s=glowing(k.m);
  // One smooth cloth over both backs, with bands and a shaggy hem.
  s(ball,color,-.62,1.36,0,2.9,1.2,1.16);
  for(const x of [-1.45,-.75,-.05]){
    const r=Math.sqrt(1-((x+.62)/1.45)**2);
    s(ball,trim,x,1.38,0,.2,1.25*r,1.22*r);
  }
  for(let i=0;i<9;i++)for(const v of [-1,1]){
    const x=-1.75+i*.27;
    s(cone.clone().rotateX(pi),i%2?ivory:trim,x,.86,v*.47,.3,.5,.18);
  }
  // The head: brow, eyes, horn, ears and a beard around the open mouth.
  s(ball,color,1.05,1.86,0,1.35,1.3,1.5);
  // The mane frames the face.
  for(let i=0;i<11;i++){const w=-.5+i*.414;s(ball,i%2?ivory:trim,.72,1.86+.68*sin(w),.76*cos(w),.36,.34,.34);}
  s(ball,ivory,1.45,1.55,0,.95,.36,1.2);
  s(ball,dark,1.66,1.64,0,.5,.2,.85);
  s(ball,trim,1.42,2.2,0,.75,.36,1.24);
  s(cone,gold,1.05,2.6,0,.28,.55,.28);
  s(ball,gold,1.82,1.86,0,.26,.24,.3);
  for(const v of [-1,1]){
    s(ball,ivory,1.62,2.04,v*.34,.34,.36,.34);
    s(ball,dark,1.77,2.05,v*.34,.13,.17,.17);
    s(ball,trim,.95,2.3,v*.66,.34,.4,.16);
    s(ball,ivory,1.35,1.4,v*.5,.6,.3,.26);
  }
}
function lion(k,add,color,trim,path){
  k.actor(g=>costume(g,color,trim),(g,t)=>{
    const p=path(t);
    g.position.set(p.x,p.y,p.z);g.rotation.set(0,p.heading,(p.pitch??0)+.05*sin(t*7),'YXZ');
    g.scale.setScalar(p.size??1);
  });
  for(const back of [0,1])add(0,0,0,UPPER_HAIL_WAVE,(q,t)=>{
    const p=path(t),d=back?-1.05:.55;
    q.x=p.x+d*cos(p.heading);q.z=p.z-d*sin(p.heading);q.y=Math.max(0,p.y+d*sin(p.pitch??0));
    q.heading=p.heading;q.size=(p.size??1)*.86;q.distance=p.distance??t*.9;q.weight=.2;
  }).tint=color;
}

// The body follows `path(d,t)`, the place that lies `d` metres behind the head.
const spine=new THREE.CylinderGeometry(.5,.5,1,10,1).rotateZ(pi/2);
const matrix=new THREE.Matrix4(), turn=new THREE.Matrix4(), size=new THREE.Vector3(), a=new THREE.Vector3(), b=new THREE.Vector3();
const forward=new THREE.Vector3(), up=new THREE.Vector3(), side=new THREE.Vector3(), Y=new THREE.Vector3(0,1,0);
function along(path,d,t,scale,geometryScale){
  const p=path(d,t),q=path(d-.12,t),r=path(d+.12,t);
  a.set(q.x,q.y,q.z);b.set(r.x,r.y,r.z);
  forward.copy(a).sub(b).normalize();
  side.crossVectors(forward,Y).normalize();up.crossVectors(side,forward);
  turn.makeBasis(forward,up,side);
  return matrix.copy(turn).scale(size.copy(geometryScale).multiplyScalar(scale*p.size)).setPosition(p.x,p.y,p.z);
}
function dragon(k,add,path,{length=21,color=red,trim=gold,bearers=9}={}){
  const count=Math.round(length/.38),group=k.m.group;
  const skin=new THREE.MeshLambertMaterial({emissive:0x4a1505}),fin=new THREE.MeshLambertMaterial({color:trim,emissive:0x5a3a08});
  const body=new THREE.InstancedMesh(spine,skin,count),fins=new THREE.InstancedMesh(cone,fin,count);
  const sticks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.03,.03,1,5),new THREE.MeshLambertMaterial({color:0x8d6335}),bearers);
  body.name='Liong';
  const paint=new THREE.Color();
  for(let i=0;i<count;i++)body.setColorAt(i,paint.setHex(i%4===3?trim:i%4===1?0xe4502a:color));
  body.frustumCulled=fins.frustumCulled=sticks.frustumCulled=false;
  body.castShadow=true;
  group.add(body,fins,sticks);
  const place=(g,p,q)=>{
    g.position.set(p.x,p.y,p.z);
    g.rotation.set(0,Math.atan2(-(p.z-q.z),p.x-q.x),0);
    g.scale.setScalar(p.size);
  };
  // The head with a mane, horns, whiskers and an open jaw.
  k.actor(g=>{
    const s=glowing(g.m);
    s(ball,color,.35,.1,0,1.35,1,1.1);s(ball,trim,1.05,.18,0,1.05,.42,.72);s(ball,0x7c0f12,1,-.12,0,.85,.3,.55);
    s(ball,trim,.9,-.32,0,.95,.24,.62);s(ball,ivory,1.45,.34,0,.24,.2,.5);
    for(const v of [-1,1]){
      s(ball,ivory,.78,.48,v*.32,.36,.36,.3);s(ball,dark,.93,.5,v*.34,.16,.18,.18);
      g.beam(gold,[.2,.5,v*.28],[-.55,1.2,v*.5],.06);g.beam(gold,[-.2,.88,v*.4],[-.1,1.3,v*.62],.04);
      g.beam(ivory,[1.4,.2,v*.3],[1.9,.55,v*.8],.025);
      for(let i=0;i<4;i++)s(cone,i%2?0xf26a2e:jade,-.2-.1*i,.35-i*.2,v*(.5+.06*i),.3,.55,.3);
    }
  },(g,t)=>place(g,path(0,t),path(.5,t)));
  k.actor(g=>{const s=glowing(g.m);for(const v of [-1,0,1])s(cone,v?0xf26a2e:trim,-.4,.12,v*.3,.4,1,.3);s(ball,color,0,0,0,.8,.5,.5);},
    (g,t)=>place(g,path(length,t),path(length+.5,t)));
  // The pearl that the dragon chases, on a pole of its own.
  k.actor(g=>{glowing(g.m,5)(ball,0xffe08a,0,.4,0,.62,.62,.62);g.beam(0x8d6335,[0,.1,0],[0,-1.3,0],.03);},
    (g,t)=>{const p=path(-2.7,t);g.position.set(p.x,p.y+.25*sin(t*4),p.z);g.scale.setScalar(p.size);});
  const carry=(d,tint)=>{
    add(0,0,0,UPPER_HAIL_WAVE,(q,t)=>{
      const p=path(d,t),r=path(d+.5,t);
      q.x=p.x;q.z=p.z;q.size=p.size;q.heading=Math.atan2(-(p.z-r.z),p.x-r.x);q.distance=100+t*1.1;q.weight=.55;
    }).tint=tint;
  };
  carry(-2.7,gold);
  const gap=length/(bearers-1);
  for(let i=0;i<bearers;i++)carry(i*gap,i%2?0xd8322a:0xf0b43c);
  const segment=new THREE.Vector3(),spike=new THREE.Vector3(.24,.5,.2);
  (group.userData.ticks??=[]).push(t=>{
    for(let i=0;i<count;i++){
      const d=.1+i*.38,girth=.78*Math.min(1,.5+(length-d)*.12);
      body.setMatrixAt(i,along(path,d,t,1,segment.set(.44,girth,girth)));
      along(path,d,t,1,spike);
      up.multiplyScalar(girth*.6);
      matrix.elements[12]+=up.x;matrix.elements[13]+=up.y;matrix.elements[14]+=up.z;
      fins.setMatrixAt(i,matrix);
    }
    for(let i=0;i<bearers;i++){
      const p=path(i*gap,t),low=.95*p.size;
      sticks.setMatrixAt(i,matrix.makeScale(p.size,Math.max(.01,p.y-low),p.size).setPosition(p.x+.18*p.size,(p.y+low)/2,p.z));
    }
    body.instanceMatrix.needsUpdate=fins.instanceMatrix.needsUpdate=sticks.instanceMatrix.needsUpdate=true;
  });
}

function barrel(k,x,y,z,r=.62){
  const s=glowing(k.m);
  s(drum,red,x,y,z,r*2,1,r*2);
  for(const v of [-1,1])s(drum,v>0?ivory:gold,x,y+v*.51,z,r*1.96,.06,r*1.96);
  for(let i=0;i<10;i++)s(ball,gold,x+r*cos(i*pi/5),y+.36,z+r*sin(i*pi/5),.1,.1,.1);
}

// ---------------------------------------------------------------- Pantjoran
// The courtyard is 120 metres long and 15 wide, between two rows of shops.
export const poles=[[-6,1.1],[-3.9,1.7],[-1.8,2.3],[.3,2.6],[2.4,2.1],[4.5,1.5]];
function hop(t,shift,z){
  // Forth over the poles and back, with a rest before every jump.
  const n=poles.length-1,u=(t/1.5+shift)%(2*n),leg=Math.floor(u),f=THREE.MathUtils.smoothstep(u-leg,.45,1);
  const i=leg<n?leg:2*n-leg,j=leg<n?leg+1:2*n-leg-1,[x,h]=poles[i],[v,g]=poles[j],way=leg<n?0:pi;
  // Turn round on the last pole.
  const last=leg===n-1||leg===2*n-1,heading=last?way+pi*THREE.MathUtils.smoothstep(u-leg,.85,1):way;
  return {x:x+(v-x)*f,y:h+(g-h)*f+.7*sin(f*pi)+.05,z,heading,pitch:.35*sin(f*pi)*(f<.5?1:-1),distance:t*.35};
}
export function imlek(k,add){
  const year=thisYear();
  for(let x=-52;x<=52;x+=6.5)garland(k,[x,7,-7.9],[x,7,7.9],5,1.1,.86);
  for(const s of [-1,1])for(let x=-52;x<52;x+=13)garland(k,[x,6.1,s*7.6],[x+13,6.1,s*7.6],4,.7,.6);
  for(const s of [-1,1]){
    k.box(red,s*46,5.4,0,.16,1.5,11);
    k.text('GONG XI FA CAI',s*46+.1,5.4,0,9.2,pi/2,'#a5161a');k.text('GONG XI FA CAI',s*46-.1,5.4,0,9.2,-pi/2,'#a5161a');
    for(const v of [-1,1])k.box(gold,s*46,3.1,v*5.6,.2,6.2,.2);
  }
  // Poles for the lions, in front of the drum stage.
  k.box(0x8c1a1c,-.75,.05,0,16,.1,6);
  for(const [x,h] of poles)for(const z of [-1.5,1.5]){
    k.shape(drum,dark,x,h/2,z,.14,h,.14);
    k.shape(drum,gold,x,h,z,.62,.1,.62);
  }
  lion(k,add,0xe0322b,gold,t=>hop(t,0,-1.5));
  lion(k,add,0xf2b01e,0xe8542a,t=>hop(t,5,1.5));
  const greet=(cx,color,trim,turnBy)=>lion(k,add,color,trim,t=>{
    const w=t*.42+turnBy;
    return {x:cx+3.1*cos(w),y:0,z:2.1*sin(w),heading:-Math.atan2(2.1*cos(w),-3.1*sin(w)),pitch:.12*sin(t*3),distance:t*1.05};
  });
  greet(-19.5,0x2d8a56,gold,0);
  // The stage with drum, gong and cymbals, and the sign of the year.
  const sx=-12.6;
  k.box(0x5a1b1d,sx,.35,0,4,.7,8);
  k.box(red,sx-1.9,2.9,0,.2,4.4,8.4);
  k.text('TAHUN '+zodiac(year),sx-1.78,3.9,0,7,pi/2,'#8e1216');k.text(String(year),sx-1.78,2.6,0,4.2,pi/2,'#b8860b');
  barrel(k,sx+.6,1.2,0);
  k.box(wood,sx-.4,2,-2.6,.1,2.6,1.7);k.shape(disc.clone().rotateY(pi/2),gold,sx-.3,2.1,-2.6,.1,1.3,1.3);
  for(const [x,z,g] of [[-.35,0,UPPER_HAIL_WAVE],[.35,-2.6,UPPER_HAIL_WAVE],[.3,1.9,UPPER_CHAT],[.3,3,UPPER_CHAT]]){
    const p=add(sx+x,z,x<0?0:.2,g,(q,t)=>{q.weight=.3+.7*Math.abs(sin(t*8+z));q.lean=.08*sin(t*8);},false,PROFILE_MUSICIAN);
    p.y=.7;p.tint=0xd8322a;
  }
  // The dragon circles in the other half of the courtyard.
  dragon(k,add,(d,t)=>{
    const w=t*.15-d/8.2;
    return {x:23+10.5*cos(w),y:2.35+.36*sin(d*.95-t*3),z:4.1*sin(w)+.5*sin(d*1.1-t*2.4),size:1};
  },{length:20});
  // Stalls with cakes, oranges and red envelopes.
  const goods=['KUE KERANJANG','JERUK','ANGPAO','BAKPAO','LAMPION','TEH'];
  for(let i=0;i<6;i++){
    const s=i%2?1:-1,x=-42+Math.floor(i/2)*6.6,z=s*5.3;
    k.box(wood,x,.5,z,4.4,1,1.1);k.box(i%3?red:jade,x,.62,z-s*.57,4.4,.7,.05);
    for(const u of [-2.1,2.1])k.box(dark,x+u,1.4,z+s*.9,.08,2.8,.08);
    k.m.shape(roof,i%2?red:gold,x,3.1,z+s*.2,5,.9,2.8,0,false,6);
    k.text(goods[i],x,2.45,z-s*.95,3.4,s>0?pi:0,'#8e1216');
    k.light(0xffd58c,x,2.72,z,3.4,.08,.14);
    for(let j=-2;j<=2;j++)for(const v of [-.25,.25])k.shape(ball,[0xf08a1c,0x8a4a1f,red,ivory,gold,jade][i],x+j*.75,1.13,z+v,.42,.32,.36);
    add(x,z+s*1.1,s*pi/2,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);
    for(let j=-1;j<=1;j++)add(x+j*1.2,z-s*1.4,-s*pi/2,j?UPPER_DINE:UPPER_CHAT);
  }
  // Mei hwa trees and pots of oranges.
  for(const [x,z] of [[-25.5,-5.6],[-25.5,5.6],[9.4,-6],[9.4,6],[38.5,-5.6],[38.5,5.6]]){
    k.shape(drum,red,x,.4,z,1.3,.8,1.3);k.beam(wood,[x,.7,z],[x+.15,2.3,z],.09);
    for(let i=0;i<5;i++)k.beam(wood,[x+.1,1.5+i*.15,z],[x+1.1*cos(i*1.3),2.7+.3*(i%3),z+1.1*sin(i*1.3)],.04);
    for(let i=0;i<34;i++){
      const r=1.35*Math.sqrt(random(i,x+40)),w=i*2.4;
      k.shape(blossom,i%4?0xf06c93:0xffc3d2,x+r*cos(w),2.4+1.1*random(i,z+9),z+r*sin(w),.3,.3,.3);
    }
  }
  // The audience along the shops, and children who hold out envelopes.
  for(let i=0;i<88;i++){
    const s=i%2?1:-1,u=Math.floor(i/2)/44,x=-22.5+u*60,z=s*(5.5+1.4*random(i,31));
    if(Math.abs(x-9.4)<1.2||Math.abs(x+12.6)<2.6)continue;
    add(x+.4*random(i,32),z,s*pi/2,[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT][i%3],(p,t)=>{p.lean=.05*sin(t*2+i);},false,i%7?undefined:PROFILE_CHILD);
  }
  for(let i=0;i<9;i++){
    const w=-1.1+i*.27;
    add(-19.5+5*cos(w),4.4*sin(w),pi-w,UPPER_CARRY_TRAY,null,false,PROFILE_CHILD);
  }
  // People stroll between the gates.
  for(let i=0;i<30;i++){
    const way=i%2?1:-1,lap=22,from=way>0?-52:-30,speed=.8+.25*random(i,41);
    add(0,0,way>0?0:pi,i%3===1?UPPER_CHAT:0,(p,t)=>{
      const d=(lap*i/30*7.3+t*speed)%lap;
      p.x=from+way*d;p.z=(way>0?1.2:-1.2)+1.1*(random(i,42)-.5);p.distance=50+t*speed;
      p.size=THREE.MathUtils.clamp(Math.min(d,lap-d)/1.2,.001,1);
    });
  }
}

// ------------------------------------------------------------------- Glodok
// Everything moves along local +X on one long lap and shrinks away at its ends.
const LAP=152, PACE=.85, HALF=LAP/2;
const at=(offset,t)=>((offset+t*PACE)%LAP+LAP)%LAP-HALF;
const fade=x=>THREE.MathUtils.clamp((HALF-Math.abs(x))/5,.001,1);
// A litter with the statue of a deity on the shoulders of eight people.
function litter(g,i){
  const s=glowing(g.m),color=[red,jade,0x6a2a86][i];
  for(const v of [-1,1])g.box(wood,0,1.42,v*.55,4.4,.11,.11);
  s(new THREE.BoxGeometry(),color,0,1.6,0,1.5,.3,1.3);
  for(const u of [-1,1])for(const v of [-1,1])s(drum,gold,u*.6,2.35,v*.5,.09,1.3,.09);
  s(ball,ivory,0,2.65,0,.3,.34,.3);s(cone,gold,0,2.15,0,.75,.95,.75);
  s(roof,color,0,3.3,0,2,.7,1.8);s(roof,gold,0,3.75,0,1.1,.5,1);s(ball,gold,0,4.05,0,.22,.3,.22);
  for(const u of [-1,1])for(const v of [-1,1])lantern(g,u*.85,2.75,v*.75,.3);
}
function pennant(color){
  const geo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,1.25,0,-1.7,.62,.12,0,0,0],3));
  return g=>{
    g.beam(wood,[0,-1.2,0],[0,1.5,0],.03);
    for(const z of [0,.01]){const flat=geo.clone();if(z)flat.setIndex([0,2,1]);glowing(g.m)(flat,color,0,.2,z,1,1,1);}
    glowing(g.m)(ball,gold,0,1.55,0,.14,.2,.14);
  };
}
export function capgomeh(k,add){
  const marching=(offset,z,gesture,tint,bob=0)=>{
    const p=add(0,z,0,gesture,(q,t)=>{
      q.x=at(offset,t);q.size=fade(q.x);q.distance=300+t*PACE;q.weight=.75;
      q.z=z+bob*sin(t*2.1);
    });
    if(tint)p.tint=tint;
  };
  // Banner at the head of the parade.
  k.actor(g=>{
    g.box(red,0,1.9,0,.08,1.1,5.4);
    g.text('CAP GO MEH GLODOK',.06,1.9,0,5.2,pi/2,'#a5161a');g.text('CAP GO MEH GLODOK',-.06,1.9,0,5.2,-pi/2,'#a5161a');
    for(const z of [-2.6,0,2.6])g.beam(gold,[-.05,.6,z],[-.05,2.6,z],.035);
  },(g,t)=>{const x=at(0,t);g.position.x=x;g.scale.setScalar(fade(x));});
  for(const z of [-2.6,0,2.6])marching(-.35,z,UPPER_HAIL_WAVE,red);
  // Flag bearers in two files.
  for(let i=0;i<10;i++)for(const s of [-1,1]){
    const offset=-4-i*1.9,z=s*2.4;
    k.actor(pennant([red,gold,jade,0x6a2a86,0xe8702a][(i+(s>0?2:0))%5]),(g,t)=>{
      const x=at(offset,t),f=fade(x);
      g.position.set(x+.15,2.2*f,z+.3);g.scale.setScalar(f);g.rotation.y=.25*sin(t*2+i);
    });
    marching(offset,z,UPPER_HAIL_WAVE,s>0?0xe9b53a:0xd8322a);
  }
  dragon(k,add,(d,t)=>{
    const x=at(-28-d,t);
    return {x,y:(2.35+.42*sin(d*.9-t*3.2))*(.2+.8*fade(x)),z:1.9*sin(d*.42-t*1.6),size:fade(x)};
  },{length:24,bearers:11});
  // The drum cart, pushed by four.
  k.actor(g=>{
    g.box(wood,0,.75,0,3,.2,1.9);g.box(red,0,.58,0,3.05,.3,1.95);
    for(const u of [-1,1])for(const v of [-1,1])g.shape(disc,dark,u*1.05,.38,v*1,.76,.76,.14);
    barrel(g,.2,1.4,0,.72);
    for(const v of [-1,1])g.box(gold,-1.3,2,v*.85,.08,2.4,.08);
    g.box(red,-1.3,3,0,.1,.7,1.8);lantern(g,-1.3,2.3,-.85,.5);lantern(g,-1.3,2.3,.85,.5);
  },(g,t)=>{const x=at(-60,t);g.position.x=x;g.scale.setScalar(fade(x));});
  for(const [u,z] of [[-2,-.6],[-2,.6],[.2,-1.7],[.2,1.7],[1.8,-1.6],[1.8,1.6]])marching(-60+u,z,UPPER_HAIL_WAVE,red);
  // Lions leap from side to side.
  for(const [i,[color,trim]] of [[0xe0322b,gold],[0xf2b01e,0xe8542a],[0xf4f0e8,0x2d6fb0],[0x2d8a56,gold]].entries()){
    const offset=-68-Math.floor(i/2)*5.5,z=i%2?1.7:-1.7;
    lion(k,add,color,trim,t=>{
      const x=at(offset,t),leap=Math.max(0,sin(t*1.7+i*1.6));
      return {x,y:.35*leap*fade(x),z:z+.6*sin(t*.9+i),heading:.35*sin(t*1.3+i),pitch:.3*leap,size:fade(x),distance:t*PACE};
    });
  }
  // Three deities from the temples of Petak Sembilan.
  for(let i=0;i<3;i++){
    const offset=-86-i*9.5;
    k.actor(g=>litter(g,i),(g,t)=>{
      const x=at(offset,t);
      g.position.set(x,.05*Math.abs(sin(t*5+i)),.35*sin(t*1.9+i));g.rotation.set(.06*sin(t*3+i),.08*sin(t*1.4+i),0);
      g.scale.setScalar(fade(x));
    });
    for(const u of [-1.9,-.95,.95,1.9])for(const v of [-.55,.55])marching(offset+u,v,UPPER_HAIL_WAVE,[0xd8322a,0x1f7d68,0x6a2a86][i],.17);
    for(const v of [-2.5,2.5])marching(offset+3.2,v,UPPER_WORK_GUARD);
  }
  // Lantern bearers and people who join at the end.
  for(let i=0;i<30;i++)marching(-114-i*.85,(i%3-1)*2+.6*(random(i,61)-.5),i%4?UPPER_CHAT:UPPER_PHONE);
  // Garlands over the street and the crowd on both sides.
  for(let x=-66;x<=66;x+=12){
    for(const s of [-1,1])k.box(red,x,3.2,s*5.4,.12,6.4,.12);
    garland(k,[x,6.3,-5.4],[x,6.3,5.4],4,.9,.8);
  }
  for(let i=0;i<120;i++){
    const s=i%2?1:-1,x=-70+Math.floor(i/2)*2.35+1.1*random(i,71);
    add(x,s*(5.6+1*random(i,72)),s*pi/2,[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT][i%3],(p,t)=>{p.lean=.04*sin(t*2+i);},false,i%9?undefined:PROFILE_CHILD);
  }
  for(const x of [-73,73])for(const z of [-3,0,3])add(x,z,x>0?0:pi,UPPER_WORK_GUARD,null,true);
}

// Pools of lantern light on the ground.
export function festoon(site){
  const w=site.kind==='imlek'?118:150,d=site.kind==='imlek'?17:14;
  const geo=new THREE.PlaneGeometry(w,d,50,8).rotateX(-pi/2),p=geo.attributes.position,c=[],color=new THREE.Color();
  for(let i=0;i<p.count;i++){
    const level=.42*Math.max(0,1-(2*p.getX(i)/w)**4)*Math.max(0,1-(2*p.getZ(i)/d)**2)*(.8+.2*cos(p.getX(i)));
    color.setHex(0xff8a4a).multiplyScalar(level);c.push(color.r,color.g,color.b);
  }
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const group=new THREE.Mesh(geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3)),material);
  group.position.y=.12;
  return {group,update(night){group.visible=night>.02;material.color.setScalar(night);}};
}

// The lion drum: 1 is a stroke, 2 a stroke with cymbals.
const bar=[2,0,1,1,2,0,2,0,1,1,1,1,2,0,2,2], STEP=.17;
export function lionDrum(){
  let last;
  return t=>{
    const n=Math.floor(t/STEP),hit=last!==undefined&&n!==last?bar[n%bar.length]:0;
    last=n;
    return hit;
  };
}
