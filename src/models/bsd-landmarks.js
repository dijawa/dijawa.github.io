import * as THREE from 'three';
import { grow, mass, rect, vec, walls, wordmark } from './bumn/kit.js';
import { footprints } from './district-plans.js';
import { gable, hip } from './roofs.js';

// Landmarks of BSD City after photos and satellite imagery. Outlines are from
// Overture Maps and OpenStreetMap; the storey heights are estimates.
export const plans={
  swiss_associate:[-16101.7,14236.7,-1.4987,40.5,39.6,5,[[10.0,-19.8,-19.9,-19.8,-20.2,19.8,20.2,12.9,18.4,-3.0,10.0,-2.5]]],
  swiss_podium:[-16089.9,14195.8,-1.2668,43.6,40.9,5,[[-21.8,20.5,15.9,19.0,20.7,-0.3,21.8,-16.7,4.6,-20.5,-21.8,-17.6]]],
  prasmul_library:[-21592.9,13211.1,-0.7035,61.3,35.2,5,[[-6.9,-16.7,-18.0,-12.9,-25.2,-8.4,-29.6,-2.6,-30.6,4.1,-27.6,9.5,-20.1,14.6,-8.6,17.6,4.6,17.6,17.8,13.5,23.7,10.2,28.0,5.8,30.6,0.3,30.5,-4.8,21.6,-13.6,3.3,-17.6]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,drum=new THREE.CylinderGeometry(.5,.5,1,32),half=new THREE.CylinderGeometry(.5,.5,1,16,1,false,-pi/2,pi).rotateZ(pi/2);
const slit=new THREE.ExtrudeGeometry(new THREE.Shape(vec([[-.5,-.5],[.42,-.5],[.5,.5],[-.42,.5]])),{depth:1,bevelEnabled:false});
const sail=new THREE.ExtrudeGeometry(new THREE.Shape(vec([[0,0],[7,0],[7,9],[0,20]])),{depth:1.2,bevelEnabled:false}),swirl=new THREE.TorusGeometry(.5,.16,6,18);
const white=0xf4f2ec,leaf=0x6f9550;

// The wall of an outline that looks towards a compass bearing (90 is east).
export function side(path,p,bearing){
  const t=bearing*pi/180,yaw=Math.atan2(Math.sin(t),-Math.cos(t))-p.angle;
  let best;
  walls(path,(a,b,len,x,z,y)=>{
    const score=len*Math.max(0,Math.cos(y-yaw))**3;
    if(!best||score>best.score)best={x,z,yaw:y,len,score};
  });
  return best;
}
export const at=(f,u,out)=>[f.x+Math.cos(f.yaw)*u+Math.sin(f.yaw)*out,f.z-Math.sin(f.yaw)*u+Math.cos(f.yaw)*out];
export function sign(k,f,text,y,height,color='#ffffff',out=1,u=0){const [x,z]=at(f,u,out);wordmark(k,text,x,y,z,height,f.yaw,color);}
export const local=(p,x,z)=>{const a=x-p.x,b=z-p.z,c=Math.cos(p.angle),s=Math.sin(p.angle);return [a*c-b*s,a*s+b*c];};

// Round the corners of an outline.
export function soft(path,radius,n=4){
  const out=[];
  path.forEach((b,i)=>{
    const a=path[(i+path.length-1)%path.length],c=path[(i+1)%path.length];
    const r=Math.min(radius,a.distanceTo(b)*.45,c.distanceTo(b)*.45),p=b.clone().lerp(a,r/a.distanceTo(b)),q=b.clone().lerp(c,r/c.distanceTo(b));
    for(let j=0;j<=n;j++){const t=j/n;out.push(p.clone().lerp(b,t).lerp(b.clone().lerp(q,t),t));}
  });
  return out;
}
// Glass storeys between projecting floor edges.
export function layers(k,path,y0,floors,tall,{glass,edge,thick=1.1,out=()=>1.4,roof=0xb9bab4,blades=0}){
  mass(k,path,y0,y0+floors*tall,{style:'plain',wall:glass,roof,parapet:0});
  glaze(k,path,y0,y0+floors*tall,glass,tall);
  for(let i=1;i<=floors;i++){
    mass(k,grow(path,out(i)),y0+i*tall-thick/2,y0+i*tall+thick/2,{style:'plain',wall:edge,roof:i===floors?roof:edge,parapet:0});
    if(k.detail)for(let j=1;j<=blades;j++){
      const y=y0+(i-1)*tall+thick/2+(tall-thick)*j/(blades+1);
      walls(path,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(edge,0,y,.75,len+.5,.16,.9));
    }
  }
}
// Window glass that lights up at night, just outside a wall.
export function glaze(k,path,y0,y1,glass,tall,bay=3.4){
  walls(path,(p,q,len,x,z,yaw)=>{
    const m=k.m,i=m.next,n=Math.max(1,Math.round(len/bay)),f=Math.max(1,Math.round((y1-y0)/tall)),u=Math.sin(yaw)*.06,v=Math.cos(yaw)*.06;
    m.c.setHex(glass);
    m.vertex(p.x+u,y0,p.y+v,0,0,1);m.vertex(q.x+u,y0,q.y+v,n,0,1);m.vertex(q.x+u,y1,q.y+v,n,f,1);m.vertex(p.x+u,y1,p.y+v,0,f,1);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
  });
}
const bush=new THREE.IcosahedronGeometry(.5,0);
export function shrub(k,x,y,z,r=3){k.shape(bush,(x+z)%2>0?0x5d8a43:0x4a7a3b,x,y+r*.4,z,r*1.3,r,r*1.2);}
export function trees(k,f,n,step,out,h=7){for(let i=0;i<n;i++)k.tree(...at(f,(i-(n-1)/2)*step,out),h+i%2);}

function sinarmas(k,p){
  // Two rounded wings of white rings around a glazed lobby, gardens on top.
  const path=soft(p.path,5,3);
  k.shape(drum,0xcfc9ba,-2,.3,-30,54,.5,22);
  layers(k,path,0,5,4.3,{glass:0x3f8088,edge:0xe9e5d9,thick:1.5,out:i=>i%2?2.6:1.5,roof:0x7d9660});
  if(k.detail)for(let i=1;i<=5;i++)mass(k,grow(path,i%2?3.1:2),i*4.3-1.5,i*4.3-1.2,{style:'plain',wall:0xc9b48f,roof:0xc9b48f,parapet:0});
  for(const s of [-1,1]){
    k.shape(drum,0x54413a,s*26,23.7,0,17,3.6,46);k.shape(drum,white,s*26,25.9,0,19.5,.9,49);
    if(k.detail){
      k.box(0x5d7384,s*26,26.5,0,8,.3,32);
      for(let i=0;i<10;i++){const a=i/10*2*pi;shrub(k,s*26+Math.cos(a)*11.6,22,Math.sin(a)*28,3.6);}
    }
  }
  // Curved entrance canopy on the plaza side.
  for(let i=-6;i<=6;i++)k.box(white,i*2.1,7.5+2*Math.cos(i*.2),-31,1.2,.35,14);
  for(const u of [-11,11])k.box(0xd7dada,u,4,-36,.6,8,.6);
  const f=side(p.path,p,90);
  sign(k,{...f,x:26,z:-37},'sinarmas land',19.6,2,'#d5222a',4);
}

function unilever(k,p){
  // Four wings behind grey louvre blades, planted decks and a stepped top.
  const path=soft(p.path,5,3),edge=0x747b84,glass=0x4f7b98;
  layers(k,path,0,3,4.6,{glass,edge,blades:4,out:i=>[0,1.8,1.1,2][i],roof:leaf});
  const upper=grow(path,-3.2);
  layers(k,upper,13.8,1,4.6,{glass,edge,blades:4,out:()=>1.5,roof:leaf});
  const top=grow(path,-7);
  layers(k,top,18.4,1,4.2,{glass,edge,blades:3,out:()=>1.4,roof:0xa9adab});
  for(const x of [-13,11])k.box(0xe6ebea,x,23.6,0,19,1.4,15);
  if(k.detail)walls(grow(path,-1.6),(a,b,len,x,z,yaw)=>{
    for(let i=0;i<Math.floor(len/6);i++){const [u,v]=at({x,z,yaw},(i+.5)*6-len/2,0);k.shape(drum,0x5e8a45,u,15,v,2.6,2.2,1.4,yaw);k.box(0xb59a6c,u,15.6,v,.14,3.4,.14);}
  });
  const f=side(p.path,p,147);
  k.frame(...at(f,0,6),f.yaw)(0xdfe5e6,0,6,0,f.len*.5,.5,12);
  sign(k,f,'Unilever',21,2.4,'#ffffff',.5);
  trees(k,f,8,8,14);
}

function traveloka(k,p){
  // A block with round corners, silver bands and a glass roof over the atrium.
  const path=soft(p.path,14,5);
  layers(k,path,0,6,3.9,{glass:0x4d6a72,edge:0xd6dad8,thick:1.3,out:i=>.5+(6-i)*.45,roof:0xc3bcae});
  k.box(0xf1f4f3,9,25.2,1,84,2.4,25);
  for(let i=0;i<(k.detail?15:5);i++)k.box(0xc8d1d2,9-39+i*(k.detail?5.6:19),26.6,1,.5,.5,25.4);
  if(k.detail)for(let i=-2;i<=2;i++)k.box(0xc8d1d2,9,26.6,1+i*5,84,.4,.4);
  for(const [x,z,w,d] of [[-12,-29,34,22],[26,-23,28,13],[12,32,46,20],[-34,30,18,24],[-37,-22,12,36]]){
    k.box(leaf,x,24.3,z,w,.6,d);
    if(k.detail)for(let i=0;i<4;i++)shrub(k,x+((i%2)-.5)*w*.6,24.6,z+((i>>1)-.5)*d*.5,3);
  }
  const f=side(p.path,p,180);
  sign(k,f,'traveloka',21.4,2.6,'#1b7ac4',3.2);
  trees(k,f,9,8,12);
}

function monash(k,p){
  // Pale concrete cut by slanted windows, lifted on round columns.
  const path=soft(p.path,5,3),shade=0x2a3338,skin=0xbfc2c0;
  mass(k,grow(path,-3.5),0,5,{style:'curtain',glass:0x3d5560,trim:0x8a9296,floor:5,bay:5,roof:skin});
  mass(k,path,5,28,{style:'plain',wall:skin,roof:0xc7c5bd,parapet:1.2});
  walls(path,(a,b,len,x,z,yaw)=>{
    if(len<4)return;
    const f=k.frame(x,z,yaw,false),n=Math.max(1,Math.round(len/19)),w=len/n;
    for(let j=0;j<6;j++)for(let i=0;i<n;i++){
      const u=(i+.5)*w-len/2+(j%2?1:-1)*w*.06,[c,d]=at({x,z,yaw},u,.06);
      k.shape(slit,shade,c,7.6+j*3.75,d,w*.84,1.8,.2,yaw);
      if(k.detail&&(i*3+j)%4)k.frame(x,z,yaw,true)(0xffe2a8,u,7.6+j*3.75,.3,w*.5,.5,.06);
    }
    if(k.detail&&len>12)for(let i=0;i<=n;i++)f(0xb3b7b6,(i/n-.5)*(len-2),2.5,-.8,1,5,1);
  });
  k.box(0xe5e8e6,-2,29.6,-22,62,1.2,8);k.box(0xe5e8e6,-8,29.6,19,56,1.2,8);
  k.box(0x3a5f8c,16,30.2,-2,9,2.6,7);
  const f=side(p.path,p,180);
  sign(k,f,'MONASH University',26.3,1.9,'#2b3036',.6);
  sign(k,side(p.path,p,0),'MONASH University',26.3,1.9,'#2b3036',.6);
  trees(k,f,7,8,9);
}

function junction(k,p){
  // Long pastel mall between two glass drums with coloured slats.
  const colors=[0xa8c98a,0xf0d58a,0xe9b28f,0x9cc4c9,0xd9d3c4];
  mass(k,p.path,0,20,{style:'plain',wall:0xe9e4d6,roof:0xaaa79e,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<23)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/14),w=len/n;
    for(let j=0;j<n;j++){
      const u=(j+.5)*w-len/2;
      f(colors[j%5],u,12.6,.5,w-.6,14.4,1.1);
      f(0x4b6b7b,u,12,1,w*.5,8,.4);
      if(k.detail)for(let i=0;i<3;i++)f(white,u,9.6+i*2.6,1.15,w*.5,.3,.4);
    }
    f(0x3f4d57,0,2.4,.4,len-1,4,.5);f(0x5e7f93,0,5.2,2.4,len,.4,5);
    k.frame(x,z,yaw,true)(0xffcf8a,0,4.8,3.4,len-2,.2,.2);
  });
  for(const s of [-1,1]){
    const x=s<0?-126.5:128.5,z=s<0?-13:7,ring=Array.from({length:28},(_,i)=>[x+16.6*Math.cos(i/14*pi),z+15.6*Math.sin(i/14*pi)]);
    mass(k,vec(ring),0,31,{style:'plain',wall:0x2c5874,roof:0x8c979b,parapet:1.6});
    glaze(k,vec(ring),0,31,0x2f6486,3.9,3.6);
    for(let i=1;i<8;i++)k.shape(drum,0x4a7894,x,i*3.9,z,33.6,.25,31.6);
    if(k.detail)for(let i=0;i<34;i++){
      const a=i*2.4,f=k.frame(x+16.7*Math.sin(a),z+15.7*Math.cos(a),a);
      f([0xe2574c,0xf0c24b,0x6fb7d8,0xe98fae,0x8fc26a][i%5],0,6+(i*7)%23,.2,4.2,.4,.3);
    }
    const a=s*pi/2;
    wordmark(k,'BSD Junction',x+s*17.4,26.5,z,3.4,a,'#ffffff');
    k.shape(swirl,0xf0a030,x+s*17.2,27,z+s*14.4,3.6,3.6,3.6,a);
  }
  for(const x of [-78,-29,20,69]){k.box(0xc4b79c,x,21.2,0,36,2.2,9);if(k.detail)for(let j=-2;j<=2;j++)k.box(0x8d9599,x+j*6,22.8,0,4,1,7);}
  if(k.detail)for(let i=-7;i<=7;i++)k.tree(i*14,-46+Math.max(i,0)*3,7+i%3);
}

function itc(k,p){
  // Glazed white mall. The drum at the corner has a flared steel crown.
  mass(k,p.path,0,19,{style:'plain',wall:0xe4e2da,roof:0xb7ab98,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<18)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?4:12));
    f(0x86a9ad,0,11.6,.3,len-3,7.4,.5);f(0x4a6068,0,3,.3,len-2,4.6,.5);
    for(let j=0;j<=n;j++)f(white,(j/n-.5)*(len-3),11.6,.7,.22,7.4,.4);
    f(white,0,8,1.6,len,.7,3.6);f(0xc8372f,0,6.4,2.2,len*.7,.8,1.4);
    k.frame(x,z,yaw,true)(0xffd694,0,5.6,2,len-4,.2,.3);
    f(0x2e8c86,-len*.4,16.6,.6,len*.18,4,.9);f(0xb9453c,len*.4,16.6,.6,len*.18,4,.9);
  });
  for(let i=0;i<9;i++)k.box(0xcbbfae,-66+i*18,20.6,6,8,2,84);
  k.box(0xb0a593,0,22,6,150,1.4,7);
  const x=-95,z=41;
  const ring=Array.from({length:24},(_,i)=>[x+13.8*Math.cos(i/12*pi),z+13.8*Math.sin(i/12*pi)]);
  mass(k,vec(ring),0,29,{style:'plain',wall:0x6d97a6,roof:0xd8dcda,parapet:0});glaze(k,vec(ring),0,29,0x6d97a6,4,2.4);
  for(let i=1;i<7;i++)k.shape(drum,white,x,i*4.3,z,28.2,.35,28.2);
  const n=k.detail?18:9;
  for(let i=0;i<n;i++){
    const a=i/n*2*pi,q=(r,y)=>[x+r*Math.cos(a),y,z+r*Math.sin(a)];
    k.beam(0x7f8b93,q(14.2,0),q(14.2,24),.28);k.beam(0x7f8b93,q(14.2,24),q(18.6,33),.28);
    const e=a+2*pi/n,o=r=>[x+r*Math.cos(e),33,z+r*Math.sin(e)];k.beam(0xa7b0b5,q(18.6,33),o(18.6),.32);k.beam(0xa7b0b5,q(16.4,33),o(16.4),.2);
  }
  const f=side(p.path,p,320),s=at(f,10,-1);
  k.frame(...s,f.yaw)(0x2b3b8f,0,24,0,.6,8,.6);
  wordmark(k,'ITC',s[0]+Math.sin(f.yaw)*.8,27,s[1]+Math.cos(f.yaw)*.8,5.4,f.yaw,'#2b3b8f');
  wordmark(k,'BSD',s[0]+Math.sin(f.yaw)*.8,22.8,s[1]+Math.cos(f.yaw)*.8,2.2,f.yaw,'#c8372f');
  trees(k,f,9,10,12);
}

function plaza(k,p){
  // Beige panels with a dark line, an orange sail and a light blue corner.
  mass(k,p.path,0,17,{style:'plain',wall:0xdcd2bf,roof:0xc2ad8c,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x3c4650,0,14.6,.1,len,1,.4);f(0x6f8ba0,0,8.6,.1,len,.7,.4);
    if(len<9)return;
    f(0x4a5a62,0,2.6,.2,len-2,4,.4);f(0xb93a34,0,5.2,1.6,len*.6,.5,3);
    k.frame(x,z,yaw,true)(0xffd694,0,4.8,.5,len-3,.2,.2);
    if(k.detail)for(let j=1;j<len/4;j++)f(0xc9beaa,j*4-len/2,11,.12,.14,6,.2);
  });
  k.box(0x5d8fae,-2,18.6,0,9,1.6,58);if(k.detail)for(let i=-7;i<=7;i++)k.box(0xdfe8ea,-2,19.5,i*4,9.2,.2,.3);
  for(const x of [-32,16]){k.box(0xb39f80,x,18.2,0,.6,1,50);k.box(0xb39f80,x+12,18.2,0,.6,1,50);}
  const f=side(p.path,p,79),g=k.frame(f.x,f.z,f.yaw);
  k.shape(sail,0xd9772f,...(([a,b])=>[a,2,b])(at(f,-f.len*.36,.6)),1,1,1,f.yaw-pi/2.4);
  g(0x8fc6d8,f.len*.38,10,.5,f.len*.2,20,2);
  for(const [u,c] of [[-6,0xd2452f],[0,0xe0802f],[6,0x26292d]])g(c,u,10.6,.5,4,3.4,.4);
  sign(k,f,'BSD PLAZA',16.6,2.6,'#c23a2c',1);
  trees(k,f,6,9,13);
}

function teraskota(k,p){
  // White hipped roof with solar panels, dark frames and a glazed corner.
  mass(k,p.path,0,19,{style:'plain',wall:0xd8cbb2,roof:0x8f9290,parapet:.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/11);
    f(0x34383c,0,2.8,.3,len-1,4.6,.5);f(0x9c3a33,0,5.8,1.8,len-1,.5,3.8);
    for(let j=0;j<=n;j++)f(0x4a4540,(j/n-.5)*(len-1),9.5,.8,.7,19,.8);
    for(let j=0;j<n;j+=2)f(0xf0e2b8,((j+.5)/n-.5)*len,12.6,.5,len/n*.7,9,.4);
    f(0x4a4540,0,18.4,.8,len,.8,1);k.frame(x,z,yaw,true)(0xffcf8a,0,5.3,2.2,len-3,.2,.3);
  });
  k.shape(gable,0xeeefec,0,19.4,0,82,6.4,56);
  for(const s of [-1,1])k.shape(hip,0xe4e6e3,s*41,22.6,0,38,6.4,56);
  if(k.detail)for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<2;j++)k.box(0x3d4c5c,(j-.5)*36,25.1-i*1.94,s*(5+i*8.5),32,.35,2.4);
  const f=side(p.path,p,270),g=k.frame(f.x,f.z,f.yaw);
  g(0xe9d9a4,0,12,2.6,40,12,5);k.frame(f.x,f.z,f.yaw,true)(0xffe2a0,0,12,5.12,38,10.6,.1);
  for(let i=-5;i<=5;i++)g(0x3a3836,i*4,12,5.2,.4,12.4,.4);
  for(const y of [6,9,18])g(0x3a3836,0,y,5.2,40.4,.4,.5);
  g(0x26292d,0,21,3.8,30,5,1.2);k.frame(f.x,f.z,f.yaw,true)(0x5fd8d2,0,21,4.5,28.6,4.2,.1);
  sign(k,f,'TERASKOTA',8,3.2,'#ffffff',5.8);
}

function trembesi(k,p){
  // Timber podium, dark storeys, an overhanging glass box and a slim tower.
  mass(k,p.path,0,5,{style:'curtain',glass:0x42525a,trim:0x5a5148,floor:5,bay:6,roof:0x9b9488});
  mass(k,grow(p.path,.4),5,24,{style:'fins',glass:0x6b4a36,trim:0xa97450,floor:4.7,bay:k.detail?4:14,roof:0x7f9660});
  if(k.detail){k.box(0xd8c34a,-30,14,19.6,9,7,.8);walls(grow(p.path,.8),(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0x54443a,0,14.5,.1,len,.8,.5));}
  mass(k,rect(4,0,78,31),24,38,{style:'fins',glass:0x39424a,trim:0x5d5650,floor:4.7,bay:k.detail?4:13,roof:0x6f6a64});
  mass(k,rect(14,1,62,40),38,80,{style:'band',wall:0xe3ebee,glass:0x7fa9c2,floor:4.2,bay:4,roof:0x8e6b4d,parapet:0});
  k.box(0xa35f35,14,81,1,68,1,46);k.box(0x5a4a40,14,82.6,1,56,2.4,34);k.box(0x6b4a36,14,37.4,1,58,1.2,38);
  k.box(0x2f3b44,34,60,21.4,10,12,1);
  mass(k,rect(-15,-5,38,20),24,117,{style:'grid',wall:0x4d5054,glass:0x3b4a54,trim:0x4d5054,floor:3.5,bay:3.4,roof:0x8b8f90,parapet:2.4});
  const f=side(p.path,p,249);
  sign(k,f,'TREMBESI',9.5,2.4,'#f1e3c8',1.8);
  trees(k,f,9,9,9,8);
}

function zuri(k,p){
  // White classical hotel: ten storeys, a red bay and dark hipped roofs.
  const style={style:'punched',wall:white,glass:0x6d7d86,trim:0xe3dfd4,floor:3.5,bay:3.6,roof:0xd8d4c8,parapet:.6};
  mass(k,rect(-19,6,21,29),0,16,style);mass(k,rect(1,4,20,22),0,9,style);mass(k,rect(20.4,0,17,42),0,37,style);
  const dark=0x40373a;
  k.shape(hip,dark,-19,19.7,6,24,6.6,32);k.shape(hip,dark,1,11.7,-1,13,4.6,12);
  for(const z of [-11,11]){k.shape(hip,dark,20.4,40.4,z,20,6,22);if(k.detail)k.box(white,20.4,43.6,z,1.4,1.4,1.4);}
  k.box(0x9c3440,20.4,20,21.2,3.4,33,.6);k.box(0x9c3440,11.7,20,0,.6,33,4.4);
  for(const [x,w,z,d] of [[20.4,18.4,0,43.4],[-19,22.4,6,30.4]])k.box(0xe6e1d5,x,x>0?36.8:15.8,z,w,.8,d);
  k.box(0x3f9fc0,1,9.7,10,16,.3,7);
  const mast=[20.4,0];for(const s of [-1,1])k.beam(0xb9bdbd,[mast[0]+s,40,mast[1]],[mast[0]+s*.3,53,mast[1]],.16);
  wordmark(k,'Grand Zuri',11.2,34.4,6,2.6,-pi/2,'#40373a');wordmark(k,'Grand Zuri',20.4,34.4,21.9,2.6,0,'#40373a');
  for(let i=-3;i<=3;i++)k.shape(drum,white,-19+i*2.8,3,21.4,.8,6,.8);
  k.box(white,-19,6.3,21.4,20,.8,3);trees(k,{x:-10,z:26,yaw:0},5,6,0);
}

function swiss(k,p){
  // White apartment wings, the taupe hotel block and the blue Associate Tower.
  const punched=(path,h,wall,trim)=>mass(k,path,0,h,{style:'punched',wall,glass:0x5b6c76,trim,floor:3.4,bay:3.2,roof:0xc6c5bd,parapet:1.6});
  punched(vec([[-11,-9.6],[-8,-8.9],[-9,-4.7],[11.7,-.3],[15.6,-17.8],[29.5,-14.5],[24,11.6],[26.4,12.3],[25.3,17.8],[-11,10.1]]),79,0xf1f1ec,0xdfe2df);
  const low=vec([[-10.5,9.8],[-12,9.9],[-13.7,17.8],[-29.5,14.1],[-24.5,-8.8],[-22.6,-8.4],[-21.9,-12.1],[-10.5,-9.4]]);
  mass(k,low,0,48,{style:'punched',wall:0xa9a694,glass:0xe6e7df,trim:0x8f8c7b,floor:3.6,bay:3,roof:0xb9b7aa,parapet:1.6});
  mass(k,grow(p.path,1),0,7,{style:'curtain',glass:0x3e555f,trim:0x6b7378,floor:7,bay:5,roof:0x9ca09d});
  k.box(0xe5e6e1,18,82,-3,8,5,14);
  const blue={style:'band',wall:0x2f7fae,glass:0x1f5f8c,trim:0x9fd0e6,floor:4,bay:4,roof:0xdfe3e2,parapet:1.4};
  mass(k,p.parts.swiss_podium,0,8,{style:'curtain',glass:0x3e6f8c,trim:0xd6dcdc,floor:4,bay:6,roof:0xb9bcb6});
  mass(k,p.parts.swiss_associate,0,74,blue);
  const f=side(low,p,232);
  sign(k,f,'Swiss-Belhotel',45.6,2.2,'#ffffff',.6);
  sign(k,side(p.parts.swiss_associate,p,232),'ASSOCIATE TOWER',70,1.9,'#ffffff',.8);
  trees(k,f,5,7,12);
}

function ramada(k,p){
  // Pale tower with dark window strips, a red corner and a lit steel crown.
  mass(k,grow(p.path,1.2),0,16,{style:'grid',wall:0xc9bfb2,glass:0x5a5d60,trim:0xb7ab9c,floor:4,bay:5,roof:0x9b9a94});
  mass(k,p.path,16,109,{style:'punched',wall:0xe1dbd2,glass:0x3f474e,trim:0xcfc8bd,floor:3.4,bay:3.4,roof:0xb1b1ac,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw);
    f(0x9e3a36,len/2-1.8,64,.3,3.2,94,.8);
    if(len>28){f(0x9e3a36,0,64,.3,1.6,94,.6);f(0x5a3b38,0,78,.5,len*.6,3.4,.9);}
  });
  walls(grow(p.path,-1),(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);f(0xc8554a,0,114,0,len,.8,.8);k.frame(x,z,yaw,true)(0xffb27a,0,113,.4,len,.3,.2);
    for(let j=0;j<=Math.round(len/6);j++)f(0xa9a39b,(j/Math.round(len/6||1)-.5)*len,111.5,0,.4,5,.4);
  });
  const f=side(p.path,p,251);
  sign(k,f,'RAMADA',105,3.4,'#ffffff',1.2);sign(k,f,'RAMADA SUITES',12.6,1.9,'#ffffff',2.4);
  trees(k,f,5,7,12);
}

function prasmul(k,p){
  // Pale campus: gridded slabs, a tall hall and the curved timber library.
  const grid={style:'grid',wall:0xe9e6dc,glass:0x5d6b70,trim:0xf0ede4,floor:4,bay:4.6,roof:0xc2b8a6};
  mass(k,p.path,0,16,grid);mass(k,p.parts.prasmulNorth,0,16,{...grid,wall:0xdfd6c4,trim:0xe6dfce});
  mass(k,p.parts.prasmulTower,16,39,grid);
  const [,,a]=footprints.prasmulTower,q=local(p,-21626.7,13088.4);
  k.frame(...q,a-p.angle)(0x8f999f,0,42,0,20,4,12);k.frame(...q,a-p.angle)(white,0,44.3,0,30,.7,18);
  // Navy auditorium roof with a round skylight.
  const b=local(p,-21690,13108),n=k.frame(...b,footprints.prasmulNorth[2]-p.angle);
  n(0x2b3a5e,0,17.6,0,30,2.4,46);k.shape(drum,0xe6ecec,b[0],19.2,b[1],11,1.4,11);
  const oval=soft(p.parts.prasmul_library,6,3),turn=footprints.prasmul_library[2]-p.angle,c=local(p,plans.prasmul_library[0],plans.prasmul_library[1]);
  for(let i=0;i<4;i++)mass(k,grow(oval,i%2?.9:-.2),i*3.8,i*3.8+3.1,{style:'plain',wall:0xb79f80,roof:0x8f8068,parapet:0});
  mass(k,grow(oval,-1),0,15.6,{style:'curtain',glass:0x4b4f4c,trim:0x7f715c,floor:3.8,bay:4,roof:0xa99a82,parapet:.8});
  const f=k.frame(...c,turn);f(0x46566b,0,16.4,0,22,.5,12);if(k.detail)for(let i=-2;i<=2;i++)f(0xd9d6cc,i*4.4,16.8,0,.4,.3,12);
  const e=side(p.path,p,230);
  sign(k,e,'PRASETIYA MULYA',13.6,2.2,'#1f3a63',1);
  k.frame(...at(e,0,4),e.yaw)(white,0,5.4,0,20,.7,8);trees(k,e,6,8,12);
}

function atma(k,p){
  // Two eight storey slabs with white balconies, brick ends and a timber porch.
  mass(k,p.path,0,33,{style:'plain',wall:0x8e918f,roof:0xb5ada0,parapet:1.2});glaze(k,p.path,0,33,0x74797a,4.1,4);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<8)return;
    const f=k.frame(x,z,yaw);
    if(len<16.5&&len>13){f(0xa4553b,0,16.5,.2,len+.3,33,.6);if(k.detail)for(let j=1;j<8;j++)f(0x87432e,0,j*4.1,.6,len+.3,.18,.1);return;}
    for(let j=1;j<=8;j++){
      f(white,0,j*4.1-.2,.9,len,1,2.2);
      if(k.detail){f(0x33383b,0,j*4.1+1.3,1.9,len,.1,.1);if(j<8)for(let i=0;i<len/9;i++)f(0x55514c,((i*2+j)%Math.ceil(len/4.5)+.5)*4.5-len/2,j*4.1+1.7,1.5,3,2.9,.2);}
    }
  });
  mass(k,p.parts.atmaEast,0,14,{style:'fins',wall:0xb98a68,glass:0x5c5047,trim:0xb06f4a,floor:4.6,bay:5,roof:0xb3a08a});
  const f=side(p.path,p,325),g=k.frame(...at(f,0,8),f.yaw);
  g(0x7b5536,0,8,0,30,.5,15);if(k.detail)for(let i=-14;i<=14;i++)g(0xb98452,i,8.6,0,.35,.6,16);
  for(const u of [-13,-4,4,13])g(0x5d4632,u,4,6,.6,8,.6);
  k.frame(...at(f,0,17),f.yaw)(0x8a5a3f,0,1.6,0,20,2.4,.8);sign(k,f,'ATMA JAYA',2,2,'#ffffff',17.6);
  trees(k,f,5,9,20);
}

function intermoda(k,p){
  // Market under two long barrel roofs, shaded by green awnings.
  mass(k,p.path,0,8,{style:'plain',wall:0xeceae2,roof:0xbdb7aa,parapet:.6});
  const n=k.detail?15:7;
  for(const s of [-1,1]){
    const z=3+s*10.6,x=-20;
    k.shape(half,0xd6d1c6,x,8.4,z,148,14,21);
    for(let i=0;i<=n;i++)k.shape(half,0xb5afa3,x-74+i/n*148,8.4,z,.7,14.7,21.6);
    if(k.detail)for(let i=0;i<14;i++)k.box(0xe9f0f0,x-68+i*10.4,15.2,z,3.4,.6,3.4);
    for(const e of [-1,1]){
      k.shape(half,0x8fb0b8,x+e*74.2,8.6,z,.5,12.6,19.4);
      if(k.detail)for(let i=-3;i<=3;i++)k.box(white,x+e*74.6,8.6+Math.sqrt(1-(i/3.6)**2)*3.1,z+i*2.7,.3,Math.sqrt(1-(i/3.6)**2)*6.2,.3);
    }
  }
  for(const z of [6,18])k.shape(half,0xcfcabd,78,8.2,z,38,8,11);
  for(const s of [-1,1])for(let i=0;i<(k.detail?16:5);i++){
    const w=k.detail?9:28,f=k.frame(-88+(i+.5)*w,3+s*25.5,s>0?0:pi);
    f(0x2f8a64,0,4.6,1.6,w-.6,.35,4.4);f(0x3f4f55,0,2.4,.4,w-1.4,3.8,.4);f(0x2f8a64,0,4,3.7,w-.6,1,.2);
  }
  for(const [x,yaw] of [[-95.2,-pi/2],[54.9,pi/2]])wordmark(k,'PASAR MODERN',x,14.6,3,2.8,yaw,'#d8352c');
  wordmark(k,'PASAR MODERN INTERMODA',-20,6.8,29.4,1.7,0,'#d8352c');
}

function santika(k,p){
  // Bowed slab in pale blue grey under a white cornice that glows at night.
  mass(k,p.path,5,40,{style:'punched',wall:0xc3ccd2,glass:0x4a6272,trim:0xaebac2,floor:3.5,bay:3,roof:0xb7b9b4,parapet:0});
  mass(k,grow(p.path,1.6),0,5,{style:'curtain',glass:0x557080,trim:white,floor:5,bay:5,roof:0xd9d8d0});
  mass(k,grow(p.path,-2),40,43,{style:'band',wall:0xd9dee0,glass:0x4a6272,floor:3,roof:0xb7b9b4,parapet:0});
  mass(k,grow(p.path,1.6),43,44,{style:'plain',wall:0xf6f4ee,roof:0xd4d3cb,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len>8)k.frame(x,z,yaw,true)(0xffdf9a,0,42.6,.9,len,.3,.2);
    if(k.detail&&len>16)for(let j=0;j<=len/3;j++)k.frame(x,z,yaw)(0xd5dce0,j*3-len/2,22.5,.35,.3,35,.6);
  });
  const f=side(p.path,p,270);
  k.frame(...at(f,0,6),f.yaw)(white,0,5.6,0,22,.7,11);
  sign(k,f,'Hotel Santika Premiere',37.6,2,'#ffffff',1);trees(k,f,5,9,16);
}

function columbia(k,p){
  // White hospital with blue glass, a braced corner tower and flat caps.
  mass(k,p.path,0,24,{style:'punched',wall:0xf2f3f0,glass:0x3f7fae,trim:0x3fa3a0,floor:4,bay:4.6,roof:0xb9bbb5});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<17)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/9);
    for(let j=0;j<n;j++)f(j%2?0x2f6fa8:0x5b9cc6,((j+.5)/n-.5)*len,14,.3,len/n*.62,15,.5);
    f(0x3fa3a0,0,5,.4,len,1.1,.8);f(white,0,22.6,.5,len,2.6,1);
  });
  const braced=(x,z,w,top)=>{
    k.box(0x4b83ad,x,top/2,z,w-.8,top,w-.8);k.box(white,x,4.5,z,w+.4,9,w+.4);k.box(white,x,top+.6,z,w+3.4,1.2,w+3.4);
    for(let i=0;i<4;i++){
      const a=i*pi/2,f={x:x+Math.sin(a)*w/2,z:z+Math.cos(a)*w/2,yaw:a},q=(u,y)=>{const [c,d]=at(f,u*w/2,.1);return [c,y,d];};
      for(const s of [-1,1]){k.beam(white,q(s,9),q(s,top),.5);k.beam(white,q(-s*.95,9.6),q(s*.95,top-1),.42);k.beam(white,q(s*.2,9.6),q(s*.95,(top+9)/2),.34);k.beam(white,q(-s*.95,(top+9)/2),q(s*.2,top-1),.34);}
    }
  };
  braced(-28.5,-15.6,11,30);
  const f0=k.frame(2,-22,0);f0(0x2f6fa8,0,16,0,22,31,15);for(const u of [-11,-3.6,3.6,11])f0(0x5fb3ad,u,16,-7.7,.7,31,.4);
  for(let i=1;i<8;i++)f0(0x8fc0dc,0,i*4,0,22.3,.25,15.3);k.box(white,2,32.2,-22,26,1.2,19);
  k.box(0x6b7a84,46,14,-15,12,28,12);k.box(white,46,28.6,-15,15,1.1,15);
  const f=side(p.path,p,358);
  wordmark(k,'COLUMBIA ASIA',-15.6,21.6,-22.3,2.4,pi,'#1f6fa3');
  k.box(white,2,5.4,-34,24,.8,9);wordmark(k,'RUMAH SAKIT COLUMBIA ASIA',2,6.9,-38.6,1.5,pi,'#1f6fa3');
  trees(k,f,4,12,10);
}

function ararasa(k,p){
  // Bent white hall. A ribbon window runs into a concrete wave above the shops.
  mass(k,p.path,0,13,{style:'plain',wall:0xdedbd2,roof:0xf2f1ec,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<22)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/6);
    f(0x2f3a40,0,2.8,.3,len-1,4.6,.5);f(0x4b423a,0,5.4,2.4,len-1,.4,5);
    k.frame(x,z,yaw,true)(0xffcf8a,0,5,3,len-3,.2,.3);
    f(0x3e5561,-len*.1,10,.4,len*.76,2,.4);f(0xc9c6bd,0,12.6,1,len,1.6,2.2);f(0xc9c6bd,0,7.9,.8,len,1.2,1.8);
    if(k.detail)for(let j=0;j<n;j++){
      f(0xc9c6bd,((j+.5)/n-.5)*len*.76-len*.1,10,.62,.3,2,.2);
      f([0xf0c33c,0xc9382f,0x2d5e9c,0x3b8f4b,0xe07b2f,0x2a2a2c][j%6],((j+.5)/n-.5)*len,6.6,1.9,3,1.4,.3);
    }
  });
  const f=side(p.path,p,241);
  [...'ARARASA'].forEach((c,i)=>{const [x,z]=at(f,(i-3)*4.1,13);wordmark(k,c,x,2.6,z,4.2,f.yaw,['#22c03a','#f4f4f0','#22c03a','#f4f4f0','#d9e04a','#f4f4f0','#22c03a'][i]);});
  k.frame(...at(f,0,12.4),f.yaw)(0x55803f,0,.7,0,32,1.2,1);
}

function starlet(k,p){
  // White hotel framed in orange, with a red fin at the corner.
  mass(k,p.path,8,27,{style:'plain',wall:0xf5f2ea,roof:0xc4c0b6,parapet:1.2});
  mass(k,grow(p.path,1),0,8,{style:'curtain',glass:0x5f7680,trim:0xd5632d,floor:4,bay:3.4,roof:0xd0ccc0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    f(0xe2632a,0,8.6,1,len+2,1,2.4);f(0xe2632a,0,27.4,.6,len+.8,1.1,1.6);lit(0xffa860,0,9.3,2,len,.2,.2);
    for(let j=0;j<5;j++)for(let i=0;i<4;i++){const u=((i+.5)/4-.5)*(len-3);f(0x3c4a54,u,11.6+j*3.4,.1,3.6,1.5,.3);f(0xe2632a,u+2.4,11.6+j*3.4,.15,1.1,1.5,.4);}
  });
  const f=side(p.path,p,149),g=k.frame(f.x,f.z,f.yaw);
  g(0xd0431f,-f.len/2-.8,15.5,.6,1.8,31,5);k.frame(f.x,f.z,f.yaw,true)(0xffb060,-f.len/2-.8,15,3.2,.3,28,.1);
  sign(k,f,'Starlet',30.4,2.6,'#ffc53a',.2,-f.len*.28);sign(k,f,'STARLET HOTEL',6.6,1.4,'#ffffff',2.8);trees(k,f,3,8,10);
}

function sapphire(k,p){
  // Navy glass and white bays; orange beams on the roof, a golden porch.
  mass(k,p.path,0,29,{style:'curtain',glass:0x1f4a78,trim:0x2b3f58,floor:3.6,bay:3,roof:0x9a9c9a,parapet:1.4});
  const f=side(p.path,p,156),g=k.frame(f.x,f.z,f.yaw),span=f.len;
  g(0xdfe5e6,1.5,16.5,.4,span*.72,22,.8);
  for(let j=0;j<6;j++)for(let i=0;i<5;i++)g(0x3f86b8,1.5+((i+.5)/5-.5)*span*.68,8.2+j*3.6,.9,1.7,1.9,.3);
  for(const u of [-.44,-.38,-.32])g(0xd8cf9a,span*u,16.5,.9,.3,30,.4);
  g(0x1b2f4d,-span*.4,18,.2,span*.2,36,1.2);k.shape(drum,0xf4f4ee,...(([a,b])=>[a,33,b])(at(f,-span*.4,.9)),3.4,.3,3.4,f.yaw);
  for(let i=-5;i<=5;i++)g(0xe2742d,1.5+i*2,30.8,-3,.7,.6,9);k.frame(f.x,f.z,f.yaw,true)(0xff9c4a,1.5,30.2,1,20,.3,.2);
  const c=k.frame(...at(f,0,6),f.yaw);c(0xd9a441,0,6.4,0,20,.6,11);c(0xc38a2e,0,7.3,0,15,1.4,8);
  for(const u of [-8.5,8.5])c(0xe8d9b0,u,3.2,4,.9,6.4,.9);k.frame(...at(f,0,6),f.yaw,true)(0xffd27a,0,6,0,18,.15,9);
  sign(k,f,'Sapphire Sky',9.4,1.7,'#ffffff',12.2);trees(k,f,4,8,13);
}

function bri(k,p){
  // White frame with blue windows; ribs rise above the roof.
  mass(k,p.path,0,37,{style:'plain',wall:white,roof:0xb9bbb5,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=5;
    glazePanel(k,x,z,yaw,len-2.4,5,36);
    for(let i=0;i<=n;i++)f(white,(i/n-.5)*(len-1.6),20,.5,.9,i%2?39:42,1.1);
    for(let j=0;j<=9;j++)f(white,0,3.6+j*3.6,.35,len,.8,.6);
  });
  k.box(0xe8e8e2,0,39.6,-2,11,5,9);
  const f=side(p.path,p,248);
  k.frame(...at(f,0,6),f.yaw)(0x1d57a0,0,5,0,18,1.2,10);k.frame(...at(f,0,6),f.yaw)(0xe58a2c,0,5.8,0,18.4,.4,10.4);
  for(const u of [-8,8])k.frame(...at(f,u,10),f.yaw)(white,0,2.2,0,.6,4.4,.6);
  sign(k,f,'BANK BRI',5.1,1,'#ffffff',11.2);sign(k,f,'BRI',34.6,2.6,'#1d57a0',1.4);trees(k,f,4,7,14);
}
function glazePanel(k,x,z,yaw,w,y0,y1){
  const [a,b]=at({x,z,yaw},w/2,.12),[c,d]=at({x,z,yaw},-w/2,.12),m=k.m,i=m.next,n=Math.round(w/2.4),f=Math.round((y1-y0)/3.6);
  m.c.setHex(0x2f6ea8);
  m.vertex(c,y0,d,0,0,1);m.vertex(a,y0,b,n,0,1);m.vertex(a,y1,b,n,f,1);m.vertex(c,y1,d,0,f,1);
  m.indices.push(i,i+1,i+2,i,i+2,i+3);
}

function ris(k,p){
  // Cream walls, a maroon portal with slats, brick ends and a white hip roof.
  mass(k,p.path,0,20,{style:'punched',wall:0xe9dcc0,glass:0x5c6a70,trim:0xddcfb2,floor:4,bay:5,roof:0xd9d7cf,parapet:.6});
  k.shape(hip,0xe9e8e1,0,22.6,0,34,4.8,30);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    for(const s of [-1,1]){f(0x6e2a2b,s*(len/2-3.4),12,.6,1,17,1.4);f(0xa8593f,s*(len/2-1.4),12,.2,2.8,16,.7);}
    f(0x6e2a2b,0,19.8,.6,len,1,1.4);f(0x6e2a2b,0,5.4,1,len,.8,2.2);
  });
  const f=side(p.path,p,165),g=k.frame(f.x,f.z,f.yaw);
  g(0xd8c8a8,-4,12.8,.5,9,13,.5);for(let i=0;i<8;i++)g(0x5a2325,-7.6+i*1.03,12.8,1,.35,13,.8);
  const c=k.frame(...at(f,0,7),f.yaw);c(0x6e2a2b,0,5.6,0,26,1.4,13);c(0xe9dcc0,0,4.8,0,25,.2,12);
  for(const u of [-11,0,11])c(0xe9dcc0,u,2.4,5,.9,4.8,.9);
  sign(k,f,'RIS HOSPITAL',7.6,2,'#d4262e',13.4,-3);k.frame(...at(f,8,13.6),f.yaw)(0xd4262e,0,5.6,0,7,1.2,.2);sign(k,f,'EMERGENCY',5.6,.9,'#ffffff',13.9,8);
}

// Rows as in bumn/index.js, with the kind of each place.
export const bsdLandmarks=[
  {id:'sml',name:'Sinar Mas Land Plaza · BSD',kind:'office',h:27.5,draw:sinarmas,view:{zoom:150,bearing:70,pitch:32}},
  {id:'unilever',name:'Grha Unilever · Green Office Park BSD',kind:'office',h:25,pad:16,draw:unilever,view:{zoom:165,bearing:33,pitch:30}},
  {id:'gop',name:'Green Office Park · Traveloka Campus',kind:'office',h:33,draw:traveloka,view:{zoom:175,bearing:20,pitch:36}},
  {id:'monash',name:'Monash University Indonesia · BSD',kind:'campus',h:33,draw:monash,view:{zoom:145,bearing:20,pitch:27}},
  {id:'bsdJunction',name:'BSD Junction',kind:'mall',h:34,pad:10,draw:junction,view:{zoom:249,bearing:42,pitch:29}},
  {id:'itc',name:'ITC BSD',kind:'mall',h:34,draw:itc,view:{zoom:230,bearing:-140,pitch:32}},
  {id:'plazaBsd',name:'BSD Plaza',kind:'mall',h:23,draw:plaza,view:{zoom:130,bearing:75,pitch:30}},
  {id:'tera',name:'TerasKota BSD',kind:'mall',h:27,draw:teraskota,view:{zoom:165,bearing:-62,pitch:32}},
  {id:'trembesi',name:'Trembesi Hotel BSD',kind:'hotel',h:120.5,draw:trembesi,view:{zoom:235,bearing:-50,pitch:22}},
  {id:'zuri',name:'Grand Zuri BSD City',kind:'hotel',h:54,pad:8,draw:zuri,view:{zoom:120,bearing:-40,pitch:26}},
  {id:'swissSerpong',parts:['swiss_associate','swiss_podium'],name:'Swiss-Belhotel Serpong',kind:'hotel',h:85.5,draw:swiss,view:{zoom:205,bearing:-42,pitch:20}},
  {id:'ramadaSrp',name:'Ramada Suites Serpong',kind:'hotel',h:115.5,draw:ramada,view:{zoom:215,bearing:-65,pitch:22}},
  {id:'prasmul',parts:['prasmulNorth','prasmulTower','prasmul_library'],name:'Universitas Prasetiya Mulya · Kampus BSD',kind:'campus',h:45,draw:prasmul,view:{zoom:260,bearing:35,pitch:36}},
  {id:'atma',parts:['atmaEast'],name:'Universitas Katolik Indonesia Atma Jaya · BSD',kind:'campus',h:36,pad:22,draw:atma,view:{zoom:150,bearing:-120,pitch:28}},
  {id:'intermoda',name:'Pasar Modern Intermoda BSD · Cisauk',kind:'market',h:17,draw:intermoda,view:{zoom:215,bearing:45,pitch:34}},
  {id:'santikaIce',name:'Hotel Santika Premiere · ICE BSD',kind:'hotel',h:45,pad:18,draw:santika,view:{zoom:135,bearing:-70,pitch:24}},
  {id:'medikaBsd',name:'RS Columbia Asia BSD (RS Medika BSD)',kind:'health',h:33,draw:columbia,view:{zoom:130,bearing:158,pitch:24},alias:['RS Medika BSD']},
  {id:'ararasa',name:'Ararasa BSD',kind:'mall',h:15,pad:16,draw:ararasa,view:{zoom:165,bearing:-45,pitch:27}},
  {id:'htlStarletBsd',name:'Starlet Hotel',kind:'hotel',h:33,draw:starlet,view:{zoom:85,bearing:48,pitch:22}},
  {id:'sapphire',name:'Sapphire Sky Hotel & Conference',kind:'hotel',h:37,draw:sapphire,view:{zoom:95,bearing:0,pitch:22}},
  {id:'menaraBri',name:'Menara BRI BSD',kind:'office',h:43,pad:16,draw:bri,view:{zoom:105,bearing:-105,pitch:20}},
  {id:'risHospital',name:'Rumah Sakit RIS',kind:'health',h:26,pad:16,draw:ris,view:{zoom:92,bearing:38,pitch:24}}
];
