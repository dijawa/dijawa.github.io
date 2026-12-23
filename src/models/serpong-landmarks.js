import * as THREE from 'three';
import { grow, mass, rect, vec, walls, wordmark } from './bumn/kit.js';
import { at, glaze, layers, local, shrub, side, sign, soft, trees } from './bsd-landmarks.js';
import { footprints } from './district-plans.js';
import { gable, hip } from './roofs.js';

// Landmarks of Alam Sutera and Gading Serpong after photos and satellite
// imagery. Outlines are from Overture Maps and OpenStreetMap; the storey
// heights are estimates.
export const plans={
  hspBethsaida:[-23536.6,8132.5,0.9137,63.3,51.9,38,[[6.1,25.9,31.6,25.9,26.9,-25.3,-31.6,-25.9,-30.5,23.4,-20.7,23.2,-20.7,24.2]]],
  livingWorld:[-20077.1,7037.7,0.075,290.9,253.0,22,[[-138.0,59.4,-145.5,109.6,-142.0,122.5,-137.4,125.3,-130.6,126.5,-120.2,122.3,-117.4,118.0,-116.8,114.0,-87.0,118.4,-85.9,114.1,-81.7,114.8,-76.4,83.4,-74.5,83.7,-72.2,70.2,-78.2,69.5,-76.8,60.8,-60.0,63.9,-55.3,37.0,-56.8,28.2,-62.6,27.2,-61.5,18.2,-69.3,-2.6,-65.8,-4.3,-64.5,-1.0,-47.5,-3.0,17.7,-12.9,21.3,12.9,55.6,7.5,50.7,-19.7,72.9,-21.4,139.4,-43.0,138.2,-48.6,145.5,-49.7,134.4,-93.8,140.1,-95.4,134.9,-118.4,126.7,-116.7,121.3,-126.5,54.3,-115.3,52.7,-109.3,46.4,-107.6,45.3,-110.8,35.5,-110.5,38.7,-121.4,28.0,-125.9,20.9,-118.2,18.3,-121.4,-1.4,-117.4,-7.3,-115.0,-27.1,-116.9,-36.2,-116.1,-47.9,-112.2,-49.1,-114.9,-73.2,-119.9,-77.0,-114.8,-90.9,-126.5,-100.7,-120.0,-97.4,-101.9,-100.6,-101.0,-105.7,-90.3,-108.0,-78.8,-113.0,-75.0,-114.0,-70.1,-117.4,-70.4,-135.7,46.6,-133.0,47.2,-134.8,59.9]]],
  sms:[-22896.4,6582.0,1.2411,457.8,186.6,18,[[150.8,57.1,151.3,35.8,180.8,35.8,180.9,44.3,202.8,44.0,204.0,39.9,210.0,42.6,215.4,33.3,225.4,29.2,224.8,27.2,226.5,26.2,224.1,21.1,226.7,19.9,228.9,-55.4,198.2,-55.8,198.2,-64.7,173.4,-64.4,173.3,-84.5,119.9,-85.8,120.3,-91.3,57.4,-93.3,54.8,-14.4,-8.9,-16.7,-7.8,-70.7,-104.3,-76.3,-147.1,-62.8,-131.8,-13.4,-160.4,-4.6,-163.9,-15.8,-183.4,-9.8,-186.1,-18.2,-228.9,-5.0,-208.6,52.5,-203.3,50.8,-191.8,86.2,-177.9,80.1,-168.5,80.8,-156.0,77.9,-146.0,71.5,-136.0,67.8,-137.0,65.1,-132.0,63.4,-130.2,68.9,-130.1,75.1,-127.3,78.4,-126.0,82.9,-120.8,84.6,-117.2,88.7,-111.0,89.7,-105.4,93.1,-102.2,89.0,-94.1,93.3,-88.0,79.0,-69.6,75.7,-70.0,74.0,-60.0,73.1,-61.8,54.2,-59.6,44.2,-55.7,39.8,-50.9,38.3,-46.5,41.0,-40.5,37.1,-33.4,35.5,-23.0,38.1,-15.1,46.1,-17.5,48.2,-16.3,51.3,-16.4,74.0,-0.7,74.3,-0.7,76.8,43.0,77.8,42.8,57.9,44.9,57.7,47.6,60.6,50.4,60.0,53.1,62.0,55.6,61.0,59.5,62.3,71.5,57.6,71.9,54.3,74.3,53.7,75.8,50.7,78.2,49.9,80.5,44.4,79.7,41.0,109.1,42.2,109.0,38.9,111.5,39.0,111.7,34.7,120.1,34.8,119.1,56.8,76.4,56.0,76.1,93.0,110.6,93.3,111.1,74.2,129.6,74.8,130.0,58.4,141.9,58.6,141.7,75.2,177.0,74.5,177.3,57.6]]],
  atriaResidence:[-23035.6,6920.4,0.4664,52.5,21.4,74,[[26.1,-10.7,-26.2,-10.7,-26.1,10.7,26.2,10.7]]],
  atria_podium:[-22953.0,6957.9,0.8895,63.0,47.9,20,[[12.3,-24.0,-31.5,-24.0,-31.2,24.0,31.5,24.0,31.3,-11.6,12.4,-11.6]]],
  basilea:[-21255.9,8495.1,-1.1261,106.3,69.4,24,[[7.3,-32.8,1.0,-27.8,-8.4,-33.0,-11.6,-27.2,-20.5,-32.1,-33.5,-8.4,-24.6,-3.5,-30.0,6.8,-41.2,0.7,-47.7,1.9,-51.6,5.3,-53.2,12.1,-50.0,17.9,-34.5,25.6,-28.5,24.8,-24.0,21.4,-18.0,30.9,-11.4,34.7,5.4,33.8,14.9,28.2,26.7,34.7,30.9,27.1,40.1,32.2,53.2,8.4,43.9,3.3,47.5,-3.2,36.4,-9.3,36.3,-18.2,33.8,-24.6,30.1,-29.2,22.7,-33.5,15.1,-34.7]]],
  laurensius:[-19551.2,6679.5,0.8932,51.2,34.5,22,[[25.4,-17.3,-17.5,-17.3,-17.4,-11.4,-25.6,-11.4,-25.5,6.9,-15.0,6.9,-15.0,17.2,25.6,17.3]]],
  plazaSummarecon:[-22814.6,6981.2,-0.6734,35.8,32.7,36,[[17.9,-16.3,-15.0,-16.3,-15.1,-4.5,-17.7,-4.5,-17.9,16.3,17.7,16.3]]],
  jhl_tower:[-23757.3,8202.4,-0.5849,66.1,28.7,60,[[16.6,-14.3,-19.7,-14.3,-25.2,-12.7,-30.3,-9.1,-33.1,-3.7,-33.0,2.6,-30.2,7.2,-20.9,13.2,15.0,14.3,24.2,12.3,29.6,7.9,33.1,2.4,32.3,-3.0,28.5,-9.1,21.9,-13.2]]],
  ibis_tower:[-23081.6,7397.3,-0.2365,58.9,18.1,62,[[29.5,-9.0,-29.4,-9.0,-29.5,9.0,29.4,9.0]]],
  ibis_unity:[-23068.0,7351.4,-0.2166,53.8,34.5,18,[[26.9,-17.3,-26.8,-17.3,-26.9,17.3,26.8,17.3]]],
  mtown_b:[-23216.2,6943.9,0.7246,59.7,14.0,63,[[29.8,-1.3,24.0,-1.3,23.9,-7.0,-24.1,-7.0,-24.0,-1.4,-29.9,-1.3,-29.8,7.0,29.9,7.0]]],
  mtown_c:[-23263.7,6985.9,0.7246,59.7,14.0,63,[[29.8,-1.3,24.0,-1.3,23.9,-7.0,-24.1,-7.0,-24.0,-1.4,-29.9,-1.4,-29.8,7.0,29.9,7.0]]],
  mtown_d:[-23311.0,6984.7,-0.8253,59.7,14.0,63,[[29.8,-1.4,24.0,-1.4,24.1,-7.0,-23.9,-7.0,-24.0,-1.4,-29.8,-1.4,-29.8,7.0,29.8,7.0]]],
  mtown_e:[-23308.6,6937.6,0.719,59.7,14.0,63,[[-29.8,1.3,-24.0,1.3,-23.9,7.0,24.1,7.0,24.0,1.3,29.9,1.4,29.8,-7.0,-29.9,-7.0]]],
  mtown_f:[-23260.0,6895.0,0.719,59.7,14.0,63,[[-29.8,1.3,-24.0,1.4,-23.9,7.0,24.1,7.0,24.0,1.4,29.9,1.4,29.8,-7.0,-29.9,-7.0]]],
  pradita_two:[-24042.3,8704.3,-0.3244,57.5,42.0,18,[[28.8,-21.0,-28.6,-21.0,-28.8,21.0,28.6,21.0]]],
  carstensz_a:[-22675.8,9756.2,0.4374,70.1,21.0,121,[[-35.0,-10.5,-34.9,10.5,28.6,10.5,35.0,-10.5]]],
  carstensz_b:[-22665.9,9789.5,0.4373,59.4,21.3,115,[[-29.7,-10.6,-29.6,10.6,23.1,10.6,29.7,-10.6]]],
  carstensz_c:[-22655.3,9824.5,0.4372,48.6,25.4,110,[[-24.3,-12.7,-24.2,12.7,-9.7,12.7,-9.8,-0.1,6.4,-0.1,2.0,12.7,16.5,12.7,24.3,-12.7]]],
  carstensz_d:[-22647.0,9851.3,0.4373,40.7,30.1,110,[[11.1,15.1,20.3,-15.1,-20.3,-15.1,-20.2,15.1]]],
  // Traced from satellite imagery, the map has no outline here.
  ikea:[-19028,4245,0.109,186,136,22,[[-93,-40,93,-40,93,40,60,40,60,66,-80,66,-80,40,-93,40]]]
};
Object.assign(footprints,plans);

const pi=Math.PI,drum=new THREE.CylinderGeometry(.5,.5,1,32),half=new THREE.CylinderGeometry(.5,.5,1,16,1,false,-pi/2,pi).rotateZ(pi/2);
const dome=new THREE.SphereGeometry(.5,28,8,0,2*pi,0,pi/2),pointed=new THREE.ConeGeometry(.5,1,8),facet=new THREE.CylinderGeometry(.42,.5,1,6),loop=new THREE.TorusGeometry(.38,.12,6,20);
const white=0xf3f2ed,leaf=0x6f9550,wood=0x9a6238;
const circle=(x,z,w,d,yaw=0,n=28)=>vec(Array.from({length:n},(_,i)=>{
  const a=i/n*2*pi,u=w/2*Math.cos(a),v=d/2*Math.sin(a);
  return [x+u*Math.cos(yaw)+v*Math.sin(yaw),z-u*Math.sin(yaw)+v*Math.cos(yaw)];
}));
// Place a part by its scene position and turn, as measured on the imagery.
function spot(p,x,z,turn=0){const [u,v]=local(p,x,z);return {x:u,z:v,yaw:turn-p.angle};}
const roll=(i,j,n)=>Math.abs((i*7919+j*104729+i*j*31)%997)%n;

// Small windows scattered over a closed wall.
function scatter(k,path,y0,y1,{step=3.4,bay=3.2,w=1.1,h=1.3,odds=3,color=0x2f3a42}){
  const thin=k.detail?1:3;
  walls(path,(a,b,len,x,z,yaw)=>{
    if(len<4)return;
    const n=Math.floor((len-1.5)/bay/thin),f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    for(let j=0;j<Math.floor((y1-y0-1)/step/thin);j++)for(let i=0;i<n;i++){
      const r=roll(i+Math.round(x*3),j,12);
      if(r<odds)continue;
      (r===5&&k.detail?lit:f)(r===5?0xffdc9a:color,((i+.5)/n-.5)*(len-1.5)+(r%3-1)*.6,y0+(j+.8)*step*thin,.06,w*(r%4===0?1.7:1)*Math.min(thin,2),h*Math.min(thin,2),.16);
    }
  });
}

function alamSutera(k,p){
  // Low curved mall between two oval anchors, tied by a round hall.
  const wall=0xddd2bd;
  mass(k,p.path,0,17,{style:'plain',wall,roof:0xb7ac98,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x4c5a60,0,2.6,.15,len,4.4,.3);f(0x8a7a66,0,16.4,.3,len+.2,1,.6);if(k.detail)f(0x9c8f7c,0,5.4,.6,len+.4,.7,1.2);
    if(len>14&&k.detail)for(let i=1;i<len/7;i++)f(0xc4b79f,i*7-len/2,11,.12,.25,10,.2);
  });
  const put=(x,z,turn)=>spot(p,x,z,turn);
  for(const [x,z,w,d,turn] of [[-20256,4591,98,80,.2],[-19975,4412,96,76,1]]){
    const s=put(x,z,turn),ring=circle(s.x,s.z,w,d,s.yaw,k.detail?32:16);
    mass(k,ring,17,24,{style:'fins',glass:0x8d7f6b,trim:0xe4dac6,floor:7,bay:k.detail?5:12,roof:0xa79d8a,parapet:1.4});
    k.frame(s.x,s.z,s.yaw)(0xe9e2cc,0,25.4,0,w*.5,2.6,d*.46);k.frame(s.x,s.z,s.yaw)(0xded6bf,w*.1,26.2,d*.12,w*.26,3,d*.4);
  }
  const roofs=[[-20168,4578,112,13,.08],[-20019,4482,120,14,.99],[-19990,4514,88,30,.99]];
  for(const [x,z,w,d,turn] of roofs){const s=put(x,z,turn);k.shape(half,0xece6d2,s.x,17.4,s.z,w,9,d,s.yaw);}
  const annex=put(-20219,4535,.06);k.shape(half,0xe6dfc6,annex.x,17.2,annex.z,94,8,32,annex.yaw);
  // The round hall and its white shells over the drop-off.
  const hall=put(-20081,4553);
  k.shape(drum,0x6f8f9c,hall.x,20,hall.z,37,6.4,37);k.shape(drum,0xf0ead6,hall.x,23.6,hall.z,41,1,41);k.shape(dome,0xe9e2cb,hall.x,24,hall.z,37,8,37);
  for(const [x,z,w,d,turn,y] of [[-20109,4533,54,17,.7,15],[-20056,4604,24,16,-.6,9],[-20064,4594,20,14,.5,11],[-20046,4614,20,14,1.2,7.5]]){
    const s=put(x,z,turn);k.shape(dome,0xfafaf6,s.x,y,s.z,w,7,d,s.yaw);
    if(y<13)for(const e of [-1,1]){const [u,v]=at(s,e*w*.3,0);k.beam(0xd9dcdc,[u,0,v],[u,y+1,v],.5);}
  }
  for(const [x,z] of [[-20070,4637],[-20030,4611]]){const s=put(x,z);k.shape(drum,0x5d7480,s.x,3,s.z,17,6,17);k.shape(drum,white,s.x,6.4,s.z,21,.9,21);k.shape(dome,0xe9e2cb,s.x,6.8,s.z,19,4,19);}
  const sg=put(-20050,4583,-.75);wordmark(k,'mall @ alam sutera',sg.x,19.6,sg.z,3.6,sg.yaw,'#7a3b2a');
}

function outlets(k,p){
  // Open-air ring of two shopping floors around planted courts.
  mass(k,p.path,0,.7,{style:'plain',wall:0xb7a58e,roof:0xc7b59b,parapet:0});
  const blocks=[[11.8,-57,97,26,1],[-82,-59,50,28],[-92,-10,28,66],[-56,46,92,24],[48,48,86,24],[92,-6,28,72],[90,-60,34,26],[-29,6,38,40,1],[37,4,42,38,1]];
  for(const [i,[x,z,w,d,tall]] of blocks.entries()){
    const path=rect(x,z,w,d),top=tall?20:17;
    mass(k,path,.7,7,{style:'curtain',glass:0x6d5a48,trim:0x8b6d50,floor:6,bay:k.detail?5:14,roof:0xd9cdb8,parapet:0});
    mass(k,grow(path,1.8),7,8.4,{style:'plain',wall:wood,roof:0xb98f63,parapet:0});
    mass(k,path,8.4,top-1.4,{style:'band',wall:i%2?0xc77f63:0xe8dccb,glass:0x7f6a55,floor:7,bay:6,roof:0xd8ccb6,parapet:0});
    mass(k,grow(path,2.2),top-1.4,top,{style:'plain',wall:0xf2ede2,roof:0xcfc2aa,parapet:.8});
    k.box(0xb8b0a0,x-w*.2,top+1.2,z,w*.22,2.4,d*.4);
  }
  if(k.detail)for(const [x,z] of [[-60,24],[-60,-26],[-20,-32],[4,-34],[30,-34],[64,-18],[64,20],[4,18],[4,-6],[-8,28],[20,30]]){k.tree(x,z,6+(x&1));shrub(k,x+3,.7,z+2,2);}
  const f=side(p.path,p,172),g=k.frame(-5,64,0);
  g(white,0,9.4,0,20,1,12);for(const u of [-8,0,8])g(0xcaa987,u,4.8,4,.8,8.6,.8);
  wordmark(k,'JAKARTA PREMIUM OUTLETS',-5,11.6,70.2,2.5,0,'#5a3a2a');
  wordmark(k,'PREMIUM OUTLETS',11.8,14.5,-72.4,3,pi,'#5a3a2a');
  trees(k,f,8,12,10);
}

function ikea(k,p){
  // The blue box with yellow letters, a parking deck and the pylon at the toll road.
  const blue=0x1b4fa3,yellow='#ffd900',hall=rect(0,0,186,80);
  mass(k,rect(-10,53,140,26),0,8,{style:'plain',wall:0x9aa1a6,roof:0xa8a59d,parapet:1.2});
  mass(k,hall,0,22,{style:'plain',wall:blue,roof:0xe8e5dc,parapet:1});
  walls(hall,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x2b3340,0,2.6,.1,len-2,4.6,.3);
    if(k.detail)for(let i=1;i<len/6;i++)f(0x1a4690,i*6-len/2,13,.06,.2,17,.16);
  });
  for(let i=0;i<4;i++)k.shape(gable,i%2?0xefece4:0xe3e0d7,0,22,-30+i*20,185,2.6,20);
  const east=k.frame(93,0,pi/2);
  east(0x35506b,14,11,.4,26,3.4,.4);east(0x9fb0bd,14,13.2,1.6,27,.3,2.6);east(0xffd400,-20,4.6,3,20,9,7);east(0x2c3f55,-20,3.6,6.6,15,6,.3);
  wordmark(k,'IKEA',93.5,16.6,2,8,pi/2,yellow);wordmark(k,'IKEA',-30,14.5,-40.6,11,pi,yellow);wordmark(k,'IKEA',40,14.5,40.6,9,0,yellow);
  // Outdoor escape stairs.
  if(k.detail)for(const s of [-1,1])for(let j=0;j<4;j++)k.box(0x5f6d7c,95,4+j*4.6,s*31+(j%2?2:-2),3,.4,8);
  const [x,z]=[86,-64];
  for(let i=0;i<3;i++){
    const a=i*2*pi/3+.4,b=a+2*pi/3,m=(a+b)/2,q=(t,r,y)=>[x+r*Math.sin(t),y,z+r*Math.cos(t)];
    k.beam(0xc7ced4,q(a,8,0),q(a,8,46),1.2);
    for(let y=6;y<34;y+=7){k.beam(0xaab4bc,q(a,8,y),q(b,8,y+7),.4);k.beam(0xaab4bc,q(a,8,y),q(b,8,y),.4);}
    k.frame(x+4*Math.sin(m),z+4*Math.cos(m),m)(blue,0,41,0,15,9,.8);
    wordmark(k,'IKEA',x+4.7*Math.sin(m),41,z+4.7*Math.cos(m),5,m,yellow);
  }
}

function emc(k,p){
  // White wards with square windows, teal mesh at the ends, blue glass strips.
  const h=28,teal=0x2fa79a;
  mass(k,p.path,0,h,{style:'punched',wall:white,glass:0x3f5f78,trim:0xdfe3e2,floor:4.4,bay:3.4,roof:0x8d9698,parapet:1.4});
  const f=side(p.path,p,325),g=k.frame(f.x,f.z,f.yaw);
  for(const s of [-1,1]){
    g(teal,s*(f.len/2-7),16,.7,15,h-3,1);k.frame(s*56.2,-14,s*pi/2)(teal,0,16,.4,20,h-3,.9);
    if(k.detail)for(let i=-3;i<=3;i++)g(0x58c3b6,s*(f.len/2-7)+i*2,16,1.3,.2,h-3,.2);
    g(0x7e8d99,s*24,15,.8,7,h-1,1.2);g(0x3f78a8,s*24,15,1.5,3,h-3,.4);
  }
  g(white,0,h+1.6,-1,46,4,3);g(0x59656c,0,3,.4,f.len-34,5.4,.5);
  const c=k.frame(...at(f,0,8),f.yaw);c(white,0,6,0,34,1,14);for(const u of [-14,14])c(0xc9d0d0,u,3,5,1,6,1);
  sign(k,f,'emc',h+1.8,3.2,'#16907f',.9,2);g(0x16907f,-6.4,h+1.8,.9,3,1,.3);g(0x16907f,-6.4,h+1.8,.9,1,3,.3);
  for(const x of [-44,43])k.box(0x707c82,x,h+1.6,8,14,3,18);
  trees(k,f,9,11,18,9);
}

function carolus(k,p){
  // White frame filled with grey, white and orange panels.
  const h=23,colors=[0xf4f4f1,0xaeb4ba,0xf4f4f1,0xe8692c,0x8f969d,0xf4f4f1,0xc9cdd1];
  mass(k,p.path,0,h,{style:'plain',wall:white,roof:0xbdbfbb,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true),n=Math.max(2,Math.round(len/(k.detail?5.2:10)));
    f(0x5d6f78,0,2.6,.1,len-1.4,4,.3);f(white,0,5,1.2,len,.6,2.6);
    for(let j=0;j<4;j++)for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*(len-2),y=7.4+j*4.1,q=roll(i+Math.round(x),j,7);
      f(colors[q],u,y,.12,(len-2)/n,4.1,.3);(roll(i,j,5)===1&&k.detail?lit:f)(roll(i,j,5)===1?0xffe2a8:0x3d5a68,u,y+.2,.32,1.9,1.8,.2);
    }
  });
  k.box(0xe8692c,-6.4,4,1,6,8,9);wordmark(k,'EMERGENCY',-3.3,8.8,1.4,1.5,pi/2,'#d8352c');
  k.box(0x8d9498,-19,h+2.4,-16,12,4.2,14);
  const f=side(p.path,p,0);wordmark(k,'RS St. Carolus',0,h-2,-26.9,2.2,pi,'#c4452b');
  k.shape(drum,leaf,8,.35,14,24,.6,18);if(k.detail)for(let i=0;i<8;i++)shrub(k,8+9*Math.cos(i*pi/4),.5,14+7*Math.sin(i*pi/4),1.6);
  trees(k,f,5,10,9);
}

function tentrem(k,p){
  // Sandstone tower with tall dark windows, stepped at the corners.
  const stone=0xd3c19c,dark=0x4a463d,pier=0xc7b38c;
  mass(k,p.path,0,14,{style:'grid',wall:stone,glass:dark,trim:stone,floor:7,bay:6,roof:0xa79c84});
  const slab=(path,y1)=>mass(k,path,14,y1,{style:'fins',glass:dark,trim:pier,floor:3.6,bay:k.detail?4:9,roof:0xb5ab96,parapet:1.6});
  slab(rect(-15,0,44,32),60);slab(rect(-15,0,34,36),66);slab(rect(-15,0,24,29),71);
  for(const [x,z] of [[-36,-15],[-36,15],[6,-15],[6,15]])k.box(stone,x,37.5,z,4,47,5);
  for(const s of [-1,1]){k.box(stone,-32,40.5,s*17,3,53,3);k.box(stone,2,40.5,s*17,3,53,3);k.box(0xe0d2b2,-15,66.6,s*18.2,34,1.4,1);}
  k.box(0x46b6c9,24,14.5,-3,20,.4,9);k.box(0xe6dcc6,24,14.3,6,24,.5,8);
  if(k.detail)for(let i=0;i<9;i++)shrub(k,9+i*3.4,14,15.5,2.4);
  const f=side(p.path,p,323);
  k.frame(...at(f,0,8),f.yaw)(0x8b6f4d,0,6.8,0,20,.8,14);for(const u of [-8,8])k.frame(...at(f,u,13),f.yaw)(stone,0,3.4,0,1.2,6.8,1.2);
  wordmark(k,'HOTEL TENTREM',-15,68.6,14.8,2.2,0,'#5a4326');wordmark(k,'HOTEL TENTREM',-15,68.6,-14.8,2.2,pi,'#5a4326');
  trees(k,side(p.path,p,227),7,9,9,8);
}

function mercure(k,p){
  // White rooms under broad flat canopies, a warm glass lobby and a roof pool.
  mass(k,p.path,0,11,{style:'curtain',glass:0xc8a45e,trim:0xf0eee6,floor:5.5,bay:4,roof:0xd9d6cc});
  glaze(k,grow(p.path,.12),0,11,0xd8b56c,5.5,4);
  mass(k,grow(p.path,1.8),11,12,{style:'plain',wall:white,roof:0xcdbfa6,parapet:0});
  const rooms={style:'band',wall:white,glass:0x5d6d77,floor:3.5,bay:3.6,roof:0xe7e5de,parapet:.8};
  mass(k,rect(-3,17,52,17),12,35,rooms);mass(k,rect(-20,-9,18,36),12,35,rooms);
  for(const [x,z,w,d] of [[-3,17,60,25],[-20,-12,26,42]]){k.box(0xf7f6f1,x,38.6,z,w,.9,d);if(k.detail)for(const u of [-.42,0,.42])k.box(white,x+u*w*.86,36.6,z,1,3.6,1);}
  k.box(0x37b4cc,12,12.3,-9,18,.4,9);k.box(0xb08a5c,8,12.2,-19,30,.3,9);
  k.box(0xc4242b,23.4,31,17,.5,3.2,4.6);
  const f=side(p.path,p,325),g=k.frame(...at(f,0,8),f.yaw);
  g(white,0,6.4,0,f.len-2,.8,14);for(let i=-4;i<=4;i++)g(0xe3e0d6,i*6.4,3.2,6,.8,6.4,.8);
  sign(k,f,'Mercure HOTEL',42,3,'#c03a8c',-4,2);wordmark(k,'Mercure HOTEL',-3,41.2,27,3,0,'#c03a8c');trees(k,f,6,10,19);
}

function binus(k,p){
  // Stacked beige blocks with scattered slits around a dark glass core.
  const skin=0xcfc6b2,slits={step:2.3,bay:3.6,w:2.5,h:.55,odds:4,color:0x4a4a48};
  const block=(path,y0,y1,wall=skin)=>{mass(k,path,y0,y1,{style:'plain',wall,roof:0xaaa391,parapet:1});scatter(k,path,y0+2,y1-1,slits);};
  mass(k,p.path,0,5,{style:'curtain',glass:0x46545c,trim:0x9b9485,floor:5,bay:5,roof:0xaaa391});
  block(p.path,5,20);
  block(rect(-30,-7,24,34),20,31,0xc4bba7);block(rect(33,2,22,44),20,33);block(rect(6,-19,34,13),20,29,0xddd5c2);
  mass(k,rect(6,0,25,22),20,84,{style:'curtain',glass:0x39444c,trim:0x5d666c,floor:4,bay:4,roof:0x8b8d8a});
  block(rect(12,4,18,24),20,46);block(rect(13,3,17,24),48,66,0xd9d1bd);block(rect(12,4,17,23),68,90);
  block(rect(-3,-4,16,20),20,40);block(rect(-4,-5,14,19),43,60,0xc4bba7);block(rect(-2,-4,11,18),74,86,0x5e6468);
  mass(k,rect(5,17.5,20,15),0,30,{style:'curtain',glass:0x557387,trim:0x9fb1bb,floor:4,bay:3,roof:0x9aa1a1});
  wordmark(k,'BINUS',12,86.6,15.8,3,0,'#ffffff');wordmark(k,'BINUS',20.8,86.6,4,3,pi/2,'#ffffff');wordmark(k,'BINUS UNIVERSITY',12,86.6,-7.8,2,pi,'#ffffff');
  trees(k,side(p.path,p,158),8,9,10);
}

function livingWorld(k,p){
  // Two long halls joined by a round plaza hall with glazed, petal-shaped roofs.
  const skin=0xdccaa6;
  mass(k,p.path,0,21,{style:'plain',wall:skin,roof:0xb9b0a0,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x4a5960,0,2.7,.1,len,4.6,.3);f(0xf1efe8,0,5.6,.8,len+.3,.8,1.8);
    if(len<20||!k.detail)return;
    for(let i=1;i<len/6;i++)f(0xc7b58f,i*6-len/2,13.5,.07,.18,14,.14);
    // White grid with glass, tenants' boards beside it.
    if(len>24){glaze2(k,x,z,yaw,Math.min(len*.4,34),7,19);for(let i=-2;i<=2;i++)f(0xf4f3ee,i*Math.min(len*.4,34)/5,13,.3,.5,12.6,.5);
      [0x7d2a33,0xf2f2ee,0x2c6c9c].forEach((c,i)=>f(c,len*.32+(i%2)*4-2,9+i*4,.4,7,3,.4));}
  });
  const put=(x,z,turn)=>spot(p,x,z,turn);
  const west=put(-20157,7030,pi/2+.06),east=put(-19975,6956,.27),south=put(-20161,7124,.03);
  k.shape(half,0xdcc9b2,west.x,21,west.z,132,13,54,west.yaw);k.shape(half,0xdcc9b2,east.x,21,east.z,112,15,58,east.yaw);
  k.frame(south.x,south.z,south.yaw)(0xe9e4d8,0,22.6,0,62,3,48);
  const hall=put(-20094,6987);
  k.shape(drum,0x7ea1ad,hall.x,24,hall.z,84,7,72);k.shape(drum,0xe6d5bf,hall.x,28,hall.z,90,1.2,77);k.shape(dome,0xe0cdb6,hall.x,28.4,hall.z,86,8,73);
  if(k.detail)for(let i=0;i<26;i++){const a=i/26*2*pi;shrub(k,hall.x+45*Math.cos(a),27,hall.z+38.5*Math.sin(a),1.8);}
  for(const [x,z,w,d,turn] of [[-20149,6944,72,30,-.82],[-20057,6940,64,25,1.15]]){
    const s=put(x,z,turn);
    k.shape(dome,0xeadcc8,s.x,19,s.z,w,19,d,s.yaw);k.shape(dome,0xa9cdd2,s.x,19.3,s.z,w*.8,19.4,d*.26,s.yaw);
    k.shape(drum,0x6d94a3,s.x,9.6,s.z,w*.84,19.2,d*.84,s.yaw);
    for(const e of [-1,1]){const [u,v]=at(s,e*w*.44,0);k.beam(white,[u,0,v],[u,20,v],.7);}
  }
  const s=put(-20100,6946);wordmark(k,'LIVING WORLD',s.x,25,s.z,5.4,s.yaw+pi,'#6a3d93');
  const c=k.frame(s.x,s.z,s.yaw+pi);c(white,0,7,7,44,1,12);for(const u of [-18,0,18])c(0xd7dcdc,u,3.5,11,1,7,1);
}
// A lit window field standing just off a wall.
function glaze2(k,x,z,yaw,w,y0,y1,color=0x6f9bb0){
  const [a,b]=at({x,z,yaw},w/2,.2),[c,d]=at({x,z,yaw},-w/2,.2),m=k.m,i=m.next,n=Math.max(1,Math.round(w/3)),f=Math.max(1,Math.round((y1-y0)/4));
  m.c.setHex(color);
  m.vertex(c,y0,d,0,0,1);m.vertex(a,y0,b,n,0,1);m.vertex(a,y1,b,n,f,1);m.vertex(c,y1,d,0,f,1);
  m.indices.push(i,i+1,i+2,i,i+2,i+3);
}

function serpongMall(k,p){
  // Three mall phases with round halls and white tents over the Downtown Walk.
  mass(k,p.path,0,18,{style:'plain',wall:0xd9d2c4,roof:0xa9a295,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x4d5a60,0,2.6,.1,len,4.4,.3);f(0x8a6b4c,0,5.4,1.4,len+.2,.5,3);
    if(len<18)return;
    f(0xb7ad9b,0,16.6,.3,len,1.6,.6);
    if(k.detail){glaze2(k,x,z,yaw,len*.34,7,14);[0xb6433a,0xe9e6de,0x3f6f58].forEach((c,i)=>f(c,(i-1)*len*.12+len*.31,11.5,.4,len*.1,4,.4));}
  });
  const put=(x,z,turn=0)=>spot(p,x,z,turn);
  for(const [x,z,w,d,h,turn,color] of [[-22925,6470,70,86,5,-.35,0xc9bfae],[-22905,6440,46,30,8,-.35,0xd6ccba],[-22890,6498,34,30,7,-.35,0xb9b0a1],[-22960,6612,42,84,3,-.1,0x4a5058],[-22918,6652,26,60,4,-.1,0x3f464e],[-22914,6752,44,44,5,0,0xcfc6b6]]){
    const s=put(x,z,turn);k.frame(s.x,s.z,s.yaw)(color,0,18+h/2,0,w,h,d);
  }
  const strip=put(-22877,6556,1.2);k.shape(half,0xc3cdd2,strip.x,18,strip.z,86,10,22,strip.yaw);
  if(k.detail)for(let i=-8;i<=8;i++){const [u,v]=at(strip,i*5,0);k.frame(u,v,strip.yaw)(0x4a5866,0,22.9,0,3,.3,6);}
  for(const [x,z,d] of [[-22838,6449,27],[-22895,6614,43],[-22916,6718,27]]){const s=put(x,z);k.shape(drum,0x7b98a3,s.x,20.4,s.z,d,5,d);k.shape(drum,0xe9e2d5,s.x,23.2,s.z,d+3,.9,d+3);k.shape(dome,0xd9cfbf,s.x,23.5,s.z,d,5,d);}
  for(const [x,z,w,d,turn] of [[-22835,6541,46,30,1.45],[-22864,6637,46,19,1.35],[-22866,6715,44,33,0],[-22803,6481,46,24,1.3]]){
    const s=put(x,z,turn);k.shape(dome,0xfbfaf5,s.x,7.5,s.z,w,11,d,s.yaw);k.shape(drum,0x8b6f52,s.x,.4,s.z,w*.9,.6,d*.9,s.yaw);
    for(let i=0;i<6;i++){const a=i/3*pi+.4,[u,v]=[Math.cos(a)*w*.44,Math.sin(a)*d*.44],[x1,z1]=[s.x+u*Math.cos(s.yaw)+v*Math.sin(s.yaw),s.z-u*Math.sin(s.yaw)+v*Math.cos(s.yaw)];k.beam(0xd8dcdc,[x1,0,z1],[x1,8.6,z1],.5);}
  }
  const f=put(-22838,6462,pi/2);sign(k,f,'SUMMARECON MALL SERPONG',21,3.4,'#d9731f',17,-10);
}

function broadway(k,p){
  // A New York street: brick fronts with pale window surrounds and bulb letters.
  mass(k,p.path,0,9,{style:'plain',wall:0x8d5a45,roof:0xb2aa9b,parapet:1.2});
  k.shape(half,0xf5f4ef,0,9,-5,96,7,18);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<8)return;
    const f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true),n=Math.round(len/7);
    f(0xe5dccb,0,9.4,.5,len+.4,.9,1);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*len;
      f([0x8d5a45,0x6e4a3d,0xa86a4d,0x5b5450][i%4],u,4.6,.2,len/n-.3,8.4,.4);
      f(0xe9e2d3,u,3,.5,4.6,5.4,.3);lit(0xffcf8a,u,2.6,.7,3.6,4.2,.12);
      if(k.detail){f([0x2f4d3f,0x8f2f2a,0x26292d][i%3],u,5.6,1.4,4.8,.3,2);for(const s of [-1,1])f(0xe9e2d3,u+s*1.5,7.6,.45,1.2,1.7,.2);}
    }
  });
  const f=side(p.path,p,110);
  [...'BROADWAY'].forEach((c,i)=>{const [x,z]=at(f,(i-3.5)*3.2,5);wordmark(k,c,x,3.2,z,4.2,f.yaw,['#3f9a4c','#e07a2a','#f0b93a','#d8452f'][i%4]);});
  k.frame(...at(f,0,5),f.yaw)(0x2c2d30,0,.6,-.5,27,1,.8);
}

function pasarDelapan(k,p){
  // Two big pale ridges with green shop roofs all round.
  const green=0x93ab92;
  mass(k,p.path,0,5,{style:'plain',wall:0xefe7d8,roof:0x9da79a,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?6:18));
    f(0xb0715c,0,4.9,.9,len+.8,.5,2);
    for(let i=0;i<n;i++)f(i%5===2?0x3d4a50:0x8a8f8c,((i+.5)/n-.5)*len,2.1,.1,len/n-1,3.4,.3);
  });
  for(const s of [-1,1]){
    k.shape(gable,green,0,5,s*31.5,143,5,15);k.shape(gable,green,s*65,5,0,78,5,13,pi/2);
    k.box(0xf0eadc,0,8.4,s*12-1,112,6.8,23);k.shape(gable,0xd9d2c6,0,11.8,s*12-1,116,5.4,25);k.box(0xbeb7aa,0,17,s*12-1,112,.8,2.4);
  }
  const f=side(p.path,p,255);
  k.frame(...at(f,0,3),f.yaw)(0xb0715c,0,6.6,0,24,3.2,1);sign(k,f,'PASAR DELAPAN',6.6,2.2,'#ffffff',3.7);
}

function pasarParamount(k,p){
  // Long pale roofs between two rows of painted shophouses.
  mass(k,p.path,0,7,{style:'plain',wall:0xe9e4da,roof:0xc3b9aa,parapet:0});
  for(let i=0;i<4;i++)k.shape(gable,i%2?0xd3cabb:0xe0d8ca,2,8+(i%3?2.6:0),-19+i*13,132,4,13.4);
  for(const z of [-6,7])k.box(0xd8d0c2,2,8.8,z,130,3.6,12);
  const colors=[0xf1efe9,0x4a9a62,0x9cc0de,0xf0c9b8,0xe9ddc4];
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<20)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?5:14)),w=len/n;
    for(let i=0;i<n;i++){
      const u=(i+.5)*w-len/2,c=colors[roll(i,Math.round(z),5)];
      f(c,u,5.6,-2.4,w-.2,11.2+(i%2)*.8,5.4);f(0x39444b,u,2.1,.4,w-1,3.6,.2);f([0xb8322f,0x2f5e9e,0x33363a][i%3],u,4.6,1,w-.6,.9,1.4);
      if(k.detail)f(0x6d7d86,u,8,.36,w*.5,2.4,.2);
    }
  });
  for(const [t,label] of [[142,'PINTU SELATAN'],[322,'PASAR MODERN PARAMOUNT']]){const f=side(p.path,p,t);k.frame(...at(f,0,1),f.yaw)(0x2f62a8,0,9.4,0,label.length*1.25,2.4,.8);sign(k,f,label,9.4,1.5,'#ffffff',1.6);}
}

function royal(k,p){
  // Dark glass box in a white rim, with a round white corner.
  mass(k,p.path,0,60,{style:'curtain',glass:0x1d3340,trim:0x33505e,floor:4,bay:3,roof:0xc6c4ba,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len>6){const f=k.frame(x,z,yaw);f(white,0,61.4,0,len,3,.9);f(0xdfe2e0,0,2.4,.6,len,4.8,1);}});
  k.shape(drum,0xe9eae6,20,31,-17,13,62,13);k.shape(drum,white,20,63,-17,16,1.2,16);
  for(let i=1;k.detail&&i<15;i++)k.shape(drum,0x33505e,20,i*4,-17,13.2,1.4,13.2);
  k.box(0x8a9296,-12,62.6,4,16,5,14);k.box(0x4d86b8,-14,61.4,-10,12,2.4,8);
  const f=side(p.path,p,180);k.frame(...at(f,0,6),f.yaw)(white,0,5.4,0,20,.8,12);
  sign(k,f,'ROYAL DENTAL HOSPITAL',57,2,'#ffffff',.7);trees(k,f,5,8,14);
}

function laurensius(k,p){
  // Grey neo-gothic church: long nave, crossing lantern and twin spires.
  const stone=0x9ea4a9,pale=0xc9ccce,slate=0x5d676f;
  mass(k,p.path,0,5,{style:'plain',wall:0x767c81,roof:0x9a9d9a,parapet:.8});
  mass(k,rect(3,0,42,17),5,17,{style:'plain',wall:stone,roof:slate,parapet:0});k.shape(gable,slate,3,17,0,43,8,18.4);
  mass(k,rect(-7,0,14,31),5,16,{style:'plain',wall:stone,roof:slate,parapet:0});k.shape(gable,slate,-7,16,0,31.6,7.4,15,pi/2);
  const apse=circle(-19,0,14,14,0,10);mass(k,apse,5,15,{style:'plain',wall:stone,roof:slate,parapet:0});k.shape(pointed,slate,-19,18,0,15,6,15);
  k.shape(drum,pale,-7,24,0,11,7,11);k.shape(pointed,slate,-7,32.5,0,13,10,13);k.box(0xd9b45a,-7,39,0,.3,3,.3);k.box(0xd9b45a,-7,39.4,0,1.5,.3,.3);
  // Pointed windows between buttresses.
  const arch=(x,z,yaw,w,h,y)=>{
    k.frame(x,z,yaw)(pale,0,y+h/2,.12,w+.8,h,.3);k.shape(gable,pale,...(([a,b])=>[a,y+h,b])(at({x,z,yaw},0,.12)),w+.8,w,.3,yaw);
    k.frame(x,z,yaw,true)(0x5f86c4,0,y+h/2,.3,w,h-.4,.14);k.shape(gable,0x5f86c4,...(([a,b])=>[a,y+h-.2,b])(at({x,z,yaw},0,.32)),w,w*.8,.14,yaw);
  };
  for(const s of [-1,1])for(let i=0;i<6;i++){
    const x=3.6+i*3.7,yaw=s>0?0:pi;
    if(k.detail||i%2)arch(x,s*8.5,yaw,1.7,5,8.4);
    k.box(pale,x+1.85,11,s*9.2,.8,12,1.6);k.shape(hip,pale,x+1.85,18,s*9.2,1,2.4,1);
  }
  for(const s of [-1,1])arch(-7,s*15.5,s>0?0:pi,4,5,7);
  for(const s of [-1,1]){k.box(stone,24,15.5,s*8.6,5,21,5);k.box(pale,24,26.4,s*8.6,5.6,.9,5.6);k.shape(pointed,slate,24,33,s*8.6,5.6,13,5.6);if(k.detail)for(const e of [-1,1])for(const g of [-1,1])k.shape(hip,pale,24+e*2.4,28.2,s*8.6+g*2.4,.9,3,.9);k.box(0xd9b45a,24,40.4,s*8.6,.25,2.2,.25);}
  arch(24.2,0,pi/2,5,6,8);k.shape(drum,0x4f7db8,24.9,20,0,.4,.4,.4);
  for(let i=0;i<6;i++)k.box(0xb1b3b1,28+i*.9,2.4-i*.45,0,.9,4.8-i*.9,12);
  if(k.detail)for(const s of [-1,1])for(let i=0;i<5;i++)k.tree(-14+i*9,s*23,7+i%2*2);
}

function atria(k,p){
  // White pleated mesh over a glazed lobby, stepped tower behind.
  const base=p.parts.atria_podium,mesh=0xe8eae8;
  mass(k,grow(base,-4),0,6,{style:'curtain',glass:0xd2ad68,trim:0xb9b3a4,floor:6,bay:5,roof:0xc6c8c3,parapet:0});glaze(k,grow(base,-3.9),0,6,0xd8b56c,6,5);
  mass(k,base,6,21,{style:'fins',glass:0xb7bfc1,trim:mesh,floor:15,bay:k.detail?3:9,roof:0xc2c5c0,parapet:.8});
  if(k.detail)walls(base,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let i=1;i<len/5;i++)f(0xcfd4d4,i*5-len/2,13.5,.7,1.1,15,.5);});
  mass(k,p.path,0,49,{style:'band',wall:0xe9ebea,glass:0x8c999f,floor:3.6,bay:3.4,roof:0xc8cac6,parapet:1.4});
  k.box(0xe9ebea,-13,51,0,13,6,14);k.box(0xdcdfdd,8,49.8,0,14,3,12);
  const f=side(base,p,321),g=k.frame(...at(f,-6,7),f.yaw);
  g(0xc9a878,0,6.3,0,44,1,16);for(let i=-3;i<=3;i++)g(0xe6e2d8,i*6.4,3,6,1,6,1);
  sign(k,f,'Atria',14.5,4.6,'#c69a52',1.4,-10);trees(k,f,4,14,20);
}
function residences(k,p){
  // Pale front in a maroon frame under a flared roof.
  const maroon=0x4a2328;
  mass(k,p.path,0,70,{style:'punched',wall:0xe9e4cf,glass:0x6d7f84,trim:0xd8d2bc,floor:3.5,bay:3.3,roof:0xb9b6ac,parapet:0});
  for(const s of [-1,1]){k.box(maroon,s*24.8,36,0,3.4,72,22.4);for(let j=1;k.detail&&j<20;j++)k.box(0x75424a,s*26.6,j*3.5,0,.3,.5,20);}
  for(const s of [-1,1]){const f=k.frame(0,s*10.7,s>0?0:pi);for(const y of [17,45,66])f(maroon,0,y,.4,47,1.6,1);for(const u of [-12,0,12])f(0x5c3036,u,36,.3,.9,68,.7);f(0x4d5fae,0,6,.5,47,1,1);}
  k.box(maroon,0,71.4,0,56,2,26);k.box(0x33191d,0,72.8,0,60,.8,29);
  for(const s of [-1,1])wordmark(k,'ATRIA RESIDENCES',0,69.4,s*13.2,2.8,s>0?0:pi,'#f3ead8');
  wordmark(k,'ATRIA',26.8,60,0,3,pi/2,'#f3ead8');trees(k,side(p.path,p,153),5,9,9);
}

function fame(k,p){
  // Greige slab on a folded maroon base, split by a purple glass strip.
  const maroon=0x5a2a3c;
  mass(k,p.path,12,34,{style:'punched',wall:0xb9a79c,glass:0xe2d3a8,trim:0xa99789,floor:3.7,bay:5,roof:0x9c948c,parapet:1.4});
  mass(k,grow(p.path,3),0,5,{style:'curtain',glass:0x5d4d55,trim:maroon,floor:5,bay:5,roof:maroon,parapet:0});
  for(let i=0;i<4;i++)mass(k,grow(p.path,4.6-i*1.3),5+i*2,7.2+i*2,{style:'plain',wall:[0x4a2133,0x5a2a3c,0x693449,0x5a2a3c][i],roof:maroon,parapet:0});
  k.box(maroon,0,35.4,0,48.6,1.4,16);k.box(0xa39187,-20,24,0,8,29,16.4);
  for(const s of [-1,1]){
    const f=k.frame(3,s*7.6,s>0?0:pi);f(0x4b3552,0,24,.3,4.6,23,1);k.frame(3,s*7.6,s>0?0:pi,true)(0xb58ae0,0,24,.95,1,22,.1);
    f(0xf3ecff,0,36.6,.8,4.4,1.4,.5);f(0xf3ecff,0,36.6,.8,1.4,4.6,.5);wordmark(k,'fame hotel',3,32,s*8.6,2,s>0?0:pi,'#ffffff');
  }
  const f=side(p.path,p,310);k.frame(...at(f,4,9),f.yaw)(maroon,0,5.6,0,26,1,12);trees(k,f,5,9,18);
}

function ibis(k,p){
  // Pale slab with small windows and a ribbed red curve, dark tower behind.
  mass(k,p.path,0,50,{style:'plain',wall:0xc3cad2,roof:0xaeb4b8,parapet:1.4});
  scatter(k,p.path,8,49,{step:3.4,bay:3.3,w:1.4,h:1.4,odds:0,color:0x4b5a68});
  for(let j=0;j<(k.detail?16:6);j++){const t=j/(k.detail?15:5),bow=Math.sin(t*pi)*2.4;for(const s of [-1])k.box(j%2?0x7c3530:0x9b4438,-17+bow*.4,50*(j+.5)/(k.detail?16:6)+.1,s*(7.2+bow*.4),9+bow,50/(k.detail?16:6)+.1,2.6);}
  for(let i=0;k.detail&&i<5;i++)k.box(0x5e2925,-20.4+i*1.9,27,-9,.4,48,.5);
  k.box(0xd8322c,-15,48,-9.8,7,4.4,1);wordmark(k,'ibis',-15,48.1,-10.4,3.4,pi,'#ffffff');k.box(0xd8322c,-13.6,20,-9.6,1.6,11,.6);
  wordmark(k,'HOTEL',2,53,-7,3,pi,'#e0452f');
  mass(k,p.parts.ibis_tower,0,64,{style:'band',wall:0x24282e,glass:0x5f6c78,floor:4,bay:3.5,roof:0x6f7478,parapet:2.4});
  walls(p.parts.ibis_tower,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let j=2;j<16;j+=k.detail?2:5)f(0xd9dcdc,0,j*4,.4,len*.62,1.1,.4);});
  mass(k,p.parts.ibis_unity,0,15,{style:'grid',wall:0x6c7176,glass:0x3a4650,trim:0x878c90,floor:5,bay:6,roof:0x8d9296});
  trees(k,side(p.parts.ibis_unity,p,280),4,8,7);
}

// M-Town slabs around the pool: grey panels, white edges, yellow frames.
function mtown(k,path,frame=0xf0a92c){
  mass(k,path,0,63,{style:'punched',wall:0xe9ecf1,glass:0x55626e,trim:0xc4c9d2,floor:3.5,bay:3.2,roof:0xc3c6c6,parapet:1.6});
  walls(path,(a,b,len,x,z,yaw)=>{
    if(len<20)return;
    const f=k.frame(x,z,yaw);
    if(k.detail)for(const u of [-.34,0,.34]){f(0x9aa2b0,len*u,30,.1,len*.09,58,.18);}
    if(frame){f(frame,0,52,.4,len*.8,1.4,1);for(const s of [-1,1])f(frame,s*len*.4,27,.4,1.4,51,1);}
  });
}
function vega(k,p){
  for(const path of [p.path,p.parts.mtown_b,p.parts.mtown_c,p.parts.mtown_f])mtown(k,path);
  const pool=spot(p,-23256,6932,.72),f=k.frame(pool.x,pool.z,pool.yaw);
  f(0xd8cdb9,0,.3,0,40,.6,30);f(0x2f8fd0,0,.7,0,32,.3,21);
  if(k.detail){for(let i=0;i<6;i++){const [x,z]=at(pool,-17+i*7,13);k.tree(x,z,6);}f(0xe8c02e,-12,2.4,8,1,4.4,1);f(0xd8352c,-9,2,8,6,.6,1.2);}
  const s=side(p.path,p,37);sign(k,s,'VEGA HOTEL',58,3,'#ffffff',1);sign(k,side(p.path,p,217),'VEGA HOTEL',58,3,'#2f5f9a',1);
}

function matana(k,p){
  // Curved blue glass podium with the letters on its rim, towers behind.
  mass(k,p.path,0,5,{style:'curtain',glass:0x7fb0a8,trim:0xd9dedb,floor:5,bay:4,roof:0xbfc3c0,parapet:0});
  const bow=soft(p.path,9,4);
  mass(k,bow,5,24,{style:'plain',wall:0x1f7fae,roof:0xb9beba,parapet:0});glaze(k,bow,5,24,0x2b8ec4,3.8,3.2);
  walls(bow,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(white,0,24.6,.3,len+.5,1.4,1.2);f(0xdfe7e6,0,5,1.2,len+.6,.4,2.8);if(k.detail)for(let y=9;y<24;y+=3.8)f(0x17658e,0,y,.12,len,.16,.14);});
  for(const path of [p.parts.mtown_d,p.parts.mtown_e])mtown(k,path,0);
  const f=side(p.path,p,138.6);
  sign(k,f,'MATANA UNIVERSITY',27.4,3.6,'#f4efe0',.6);sign(k,side(p.path,p,48),'MATANA UNIVERSITY',27.4,3,'#f4efe0',.6);
  k.frame(...at(f,0,1),f.yaw)(0xf4f1e6,0,33,0,5,5,.5);k.frame(...at(f,0,1),f.yaw)(0x2b3f86,0,33,.3,3.4,3.4,.3);k.frame(...at(f,0,1),f.yaw)(0xe0b64a,0,33,.5,.6,2.6,.3);k.frame(...at(f,0,1),f.yaw)(0xe0b64a,0,33.4,.5,1.8,.6,.3);
  trees(k,f,6,7,8);
}

function episode(k,p){
  // Taupe tower pierced by small square windows, a curved glass cleft.
  const skin=0x857b71,tower=rect(22.5,0,35,30),wing=vec([[-40,15],[4,15],[4,-12],[-40,-13]]);
  mass(k,grow(p.path,.8),0,6,{style:'curtain',glass:0x4d5558,trim:0x6b6259,floor:6,bay:5,roof:0x77706a});
  mass(k,wing,6,42,{style:'band',wall:0x6f675f,glass:0x8c7a58,floor:4,bay:4,roof:0x8f8a83,parapet:3});
  mass(k,tower,6,84,{style:'plain',wall:skin,roof:0x6d675f,parapet:3});
  scatter(k,tower,8,82,{step:2.7,bay:2.5,w:.9,h:1.2,odds:3,color:0x2c3338});
  walls(tower,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),m=k.detail?18:6;
    if(len<32)return;
    for(let j=0;j<m;j++){const t=(j+.5)/m,w=4+10*(1-t)**2.2;f(0x5f7f86,-3+w*.2,6+t*78,.16,w,78/m+.05,.5);f(0xe6e9e6,-3+w*.2,6+t*78-39/m,.4,w,.4,.7);for(const s of [-1,1])f(0x7da394,-3+w*.2+s*(w/2+.3),6+t*78,.5,.6,78/m+.05,.8);}
  });
  for(let i=0;k.detail&&i<9;i++)k.box(0xffcf7a,6+i*4.1,86.4,15,.3,.4,.3);
  for(const [x,z,yaw] of [[33,15.8,0],[33,-15.8,pi]]){k.frame(x,z,yaw)(0xf0efe9,0,76,0,7,8,.4);wordmark(k,'EPISODE',x,74.6,z+Math.sign(z)*.4,1.3,yaw,'#2c3338');k.frame(x,z,yaw)(0x2c3338,0,77.6,.3,4,2.6,.2);}
  wordmark(k,'EPISODE',40.7,81,0,3,pi/2,'#ffffff');
  trees(k,side(p.path,p,70),7,9,9);
}

// Solitaire: a globe of glass floors in a swirling white net above terraces.
const profile=[[.3,0],[.41,.1],[.47,.22],[.5,.4],[.5,.55],[.47,.7],[.39,.84],[.25,.95],[0,1]];
const globe=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),36);
const radius=y=>{for(let i=1;i<profile.length;i++){const [a,b]=profile[i-1],[c,d]=profile[i];if(y<=d)return a+(c-a)*(y-b)/(d-b);}return 0;};
function solitaire(k,p){
  const path=soft(p.path,5,3);
  mass(k,path,0,6,{style:'curtain',glass:0xd0a765,trim:0x6d5a45,floor:6,bay:4,roof:0x8d7d69,parapet:0});glaze(k,grow(path,.1),0,6,0xd8b56c,6,4);
  mass(k,grow(path,1),6,11,{style:'plain',wall:0x5e8fc0,roof:0x9a8a74,parapet:0});
  walls(grow(path,1.1),(a,b,len,x,z,yaw)=>{if(len>3)k.frame(x,z,yaw,true)(roll(Math.round(x),1,3)?0x6fc4e8:0xb78ae6,0,8.5,.1,len,4,.12);});
  layers(k,path,11,1,6,{glass:0x6c5a48,edge:0xcdb795,thick:1.6,out:()=>2.2,roof:0xa79a86});
  const [cx,cz,w,h,d,y0]=[0,-6,60,52,49,17],q=(a,y,out=.5)=>[cx+(w*radius(y)+out)*Math.cos(a),y0+y*h,cz+(d*radius(y)+out)*Math.sin(a)];
  k.shape(globe,0x5a4a40,cx,y0,cz,w,h,d);
  const floors=k.detail?14:6,n=k.detail?30:14;
  for(let j=1;j<floors;j++)for(let i=0;i<n;i++)k.beam(j%2?0xd9a860:0x8d7760,q(i/n*2*pi,j/floors*.96,.1),q((i+1)/n*2*pi,j/floors*.96,.1),.5);
  const arms=k.detail?16:9,steps=k.detail?9:5;
  for(const turn of [-1.5,1.1])for(let i=0;i<arms;i++)for(let j=0;j<steps;j++){
    const y=t=>.02+.94*t/steps,a=t=>i/arms*2*pi+turn*t/steps+.12*Math.sin(i*2.4+t);
    k.beam(0xf6f3fa,q(a(j),y(j)),q(a(j+1),y(j+1)),.62);
  }
  for(let i=0;i<8;i++){const a=i/4*pi;k.beam(0xe8d6b4,[cx+14*Math.cos(a),11,cz+9*Math.sin(a)],[cx+16*Math.cos(a),22,cz+11*Math.sin(a)],1);}
  const f=side(p.path,p,145);sign(k,f,'JHL SOLITAIRE',15,2.6,'#ffffff',2.8);
  if(k.detail)for(let i=0;i<10;i++)shrub(k,-30+i*6.4,17,-20+(i%2)*2,2.2);
  trees(k,f,6,9,9);
}

function digitalCenter(k,p){
  // Smooth white panels cut by a rising grey wave, tent roofs on the park side.
  const grey=0x8b9199;
  mass(k,p.path,0,20,{style:'plain',wall:0xf6f6f4,roof:0xc2bfb6,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    f(0x3c464c,0,2.2,.1,len-1,3.8,.3);
    if(len<30)return;
    const m=k.detail?40:14;
    for(let i=0;i<m;i++){
      const t=(i+.5)/m,rise=1/(1+Math.exp((t-.34)*22)),low=9+6.8*(1-rise);
      f(grey,(t-.5)*len,(low+20)/2,.1,len/m+.05,20-low,.3);
    }
    if(k.detail)for(let i=1;i<len/9;i++)f(0xdfe0de,i*9-len/2,8,.06,.14,11,.12);
  });
  for(const [x,w] of [[-36,44],[14,40]]){k.box(0xb9bdbb,x,21.4,10,w,2.4,40);if(k.detail)for(let i=0;i<5;i++)k.box(0x33475f,x,22.9,-6+i*8,w-3,.3,5);}
  k.box(0xe4e3de,50,22,-14,30,4,40);
  for(let i=0;i<9;i++)k.shape(gable,0xf7f5ee,-58+i*9.4,9,-29,14,4.6,9.4,pi/2);
  const f=side(p.path,p,72),g=k.frame(f.x,f.z,f.yaw);
  g(0x5c4b34,-6,14,1,13,8.6,1);sign(k,f,'SUMMARECON',16.4,1.5,'#f1d9a2',1.7,-6);sign(k,f,'DIGITAL',14,2.2,'#f1d9a2',1.7,-6);sign(k,f,'CENTER',11.6,2,'#f1d9a2',1.7,-6);
  sign(k,f,'SDC',18.6,4.4,'#a52a35',.9,16);g(0x5a9c3a,-38,13,.9,18,10,.8);g(0x4a6f8f,42,10,1,8,15,1);
  for(let i=0;i<4;i++)g(white,10+i*7,10,.8,1.2,15,1.4);
  k.frame(...at(f,16,6),f.yaw)(0x3f474c,0,5,0,40,1,11);trees(k,f,9,13,16);
}

// Glass wall with a sloping top edge.
function slanted(k,path,y0,top,color,floor=4,bay=3.4){
  const m=k.m;
  walls(path,(p,q,len)=>{
    const i=m.next,n=Math.max(1,len/bay),a=top(p.x,p.y),b=top(q.x,q.y);
    m.c.setHex(color);
    m.vertex(p.x,y0,p.y,0,0,1);m.vertex(q.x,y0,q.y,n,0,1);m.vertex(q.x,b,q.y,n,(b-y0)/floor,1);m.vertex(p.x,a,p.y,0,(a-y0)/floor,1);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
  });
  const s=m.next;m.c.setHex(0xaeb9bd);
  for(const v of path)m.vertex(v.x,top(v.x,v.y),v.y);
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(path,[])){
    const [p,q,r]=[path[a],path[b],path[c]],up=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0;
    m.indices.push(s+a,s+(up?b:c),s+(up?c:b));
  }
}
function multimedia(k,p){
  // Bowed blue wing with white floors beside the obliquely cut glass tower.
  const wing=vec([[39,13],[78,7],[84,35],[52,41],[21,40],[-11,34],[-40,20],[-55,38],[-64,31],[-71,41],[-79,35],[-71,25],[-84,14],[-57,-19],[-44,-9],[-24,-10],[-7,2],[5,-12],[18,-3],[7,10]]);
  mass(k,wing,0,6,{style:'curtain',glass:0x74919c,trim:0xe9ecea,floor:6,bay:5,roof:0xd9dbd6,parapet:0});
  mass(k,grow(wing,1),6,24,{style:'band',wall:0xf0f2f0,glass:0x2f8fc4,floor:4.5,bay:4,roof:0xe6e6e1,parapet:1});
  for(let i=0;i<9;i++){const t=i/8,x=-24+t*98,z=20+14*Math.sin(t*pi)*.7-t*4;k.box(0x34475c,x,25,z+4,7,.4,15);}
  const [cx,cz]=[-35,-27],oval=circle(cx,cz,30,25,.4,28),top=(x,z)=>51+(x-cx)*.55-(z-cz)*.35;
  slanted(k,oval,0,top,0x2f95cc);
  for(let j=1;j<14;j++)if(k.detail||j%4===0)walls(oval,(a,b,len,x,z,yaw)=>{if(j*3.9<top(x,z)-1)k.frame(x,z,yaw)(0xbfe0ee,0,j*3.9,.05,len+.1,.24,.2);});
  // The white rib that winds down across the glass.
  const n=20;for(let i=0;i<n;i++){const q=t=>{const a=2.6-t*2.9,u=15.6*Math.cos(a),v=13*Math.sin(a),x=cx+u*Math.cos(.4)+v*Math.sin(.4),z=cz-u*Math.sin(.4)+v*Math.cos(.4);return [x,44-t*42,z];};k.beam(white,q(i/n),q((i+1)/n),.9);}
  const f=side(oval,p,350);sign(k,f,'UMN',40,4,'#dff1fa',1);
}

function bethsaida(k,p){
  // Teal glass and white bands meet at a bright blue corner.
  const blue=0x1c6fc4,teal=0x2b86a3;
  mass(k,p.path,0,33,{style:'band',wall:0xf4f5f4,glass:teal,floor:4,bay:4,roof:0xb9bcb8,parapet:1.4});
  mass(k,rect(1,-14,20,26.6),0,36,{style:'curtain',glass:teal,trim:0x7fb8c9,floor:4,bay:3,roof:0xb9bcb8});mass(k,rect(15,-2,29,22),0,36,{style:'curtain',glass:teal,trim:0x7fb8c9,floor:4,bay:3,roof:0xb9bcb8});
  const corner=rect(20,-18,17,17);
  mass(k,corner,0,42,{style:'curtain',glass:blue,trim:0x3f8ad6,floor:3.2,bay:2.6,roof:0xc6c9c6,parapet:1});
  k.box(white,10.8,21.4,-26.6,1.8,43,1.8);k.box(white,28.8,21.4,-9.2,1.8,43,1.8);k.box(0xdfe4e4,28.8,3,-18,1,6,18);
  for(const [x,z,yaw] of [[20,-26.7,pi],[28.7,-18,pi/2]]){
    const f=k.frame(x,z,yaw);
    for(let i=-2;i<=2;i++)f(i%2?0xc5323a:0xf3f3f1,0,34+i*.8,.2,4.6,.6,.3);f(0xc5323a,0,34,.3,1.4,7.4,.4);f(0xf3f3f1,0,34.6,.6,.8,3,.2);
    const [a,b]=at({x,z,yaw},0,.5);wordmark(k,'BETHSAIDA',a,27.6,b,2.3,yaw,'#ffffff');
  }
  k.box(0xe9eceb,31,4.6,8,9,8,28);k.box(0x33404a,16,5.4,-32,18,.8,10);for(const u of [9,23])k.box(0xd9dddd,u,2.6,-35,.8,5.2,.8);
  k.box(0x8d9598,-14,36,6,16,4,12);if(k.detail)for(const u of [-2,1,4])k.beam(0xaeb4b8,[u,37,-6],[u,47,-6],.2);
  trees(k,side(p.path,p,322),6,9,10);
}

function qubika(k,p){
  // Dark frame with hanging gardens and a faceted glass end.
  mass(k,p.path,0,20,{style:'grid',wall:0x4b4d4a,glass:0x6d7470,trim:0x3a3d3b,floor:4,bay:4,roof:0x77796f});
  const thin=k.detail?1:3;
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/2.6/thin);
    for(let j=1;j<5;j++)for(let i=0;i<n;i++){
      const r=roll(i+Math.round(z),j,6),u=((i+.5)/n-.5)*len;
      if(r<4)f([0x5f8a4a,0x47703c,0x7ba05c,0x55603f][r],u,j*4+.2-(r%3)*.4,.8,2*thin,1.4+(r%3)*1.1,.8);
      else if(r===4)f(0x8a6a4a,u,j*4+1.6,.7,1.8*thin,2.6,.4);
    }
    f(0x4a4d49,0,20.6,.4,len+.6,1,1);
  });
  k.shape(facet,0x7f9d9c,16,12.4,14,11,24.8,11);
  if(k.detail)for(let i=0;i<6;i++){const a=i/3*pi+pi/6;k.beam(0x3c4745,[16+5.4*Math.sin(a),0,14+5.4*Math.cos(a)],[16+4.6*Math.sin(a),25,14+4.6*Math.cos(a)],.3);}
  const f=side(p.path,p,160);sign(k,side(p.path,p,110),'Qubika',10,2.4,'#e0332b',1.6);
  k.box(0x3f86a0,-6,20.4,-4,14,.4,6);trees(k,f,4,7,7,5);
}

function polytechnic(k,p){
  // Perforated white metal wrapped round a curved end, pixels drifting across.
  const path=soft(p.path,9,5),glass=0xdfe2e2;
  mass(k,grow(p.path,-2.4),0,5,{style:'curtain',glass:0x556068,trim:0xc6caca,floor:5,bay:4,roof:0xc2c4c0,parapet:0});
  mass(k,path,5,26,{style:'plain',wall:glass,roof:0xc2c5c2,parapet:.8});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    if(k.detail)for(let y=8;y<26;y+=3)f(0xc7cbcb,0,y,.05,len,.12,.12);
    f(white,0,26.4,.2,len+.2,.8,.5);
    if(len<16)return;
    const n=Math.round(len/(k.detail?1.3:4)),m=k.detail?16:5;
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const t=i/n,y=(j+.5)/m;
      if(roll(i,j,10)<9*Math.max(0,1-Math.abs(y-.72+t*.5)*3.6))f(0x434c52,(t-.5)*len+.6,6+y*17,.06,k.detail?1.1:3,k.detail?.5:1.4,.12);
    }
  });
  const f=side(p.path,p,322);
  sign(k,f,'multimedia nusantara polytechnic',23.4,1.15,'#1f4f86',.8,2);k.shape(loop,0x1f5f9c,...(([a,b])=>[a,23.4,b])(at(f,-f.len*.5,.4)),3.4,3.4,3.4,f.yaw);
  trees(k,f,6,8,9);
}

function carstensz(k,p){
  // Dark ribbed metal in shifting waves below four charcoal towers.
  const dark=0x4d5157,edge=0x6a6f76;
  mass(k,p.path,0,5,{style:'curtain',glass:0x5f6a70,trim:0x3f4449,floor:5,bay:5,roof:0x8d9092,parapet:0});
  for(let j=0;j<4;j++){
    const ring=grow(p.path,j%2?1.8:.4);
    mass(k,ring,5+j*6.4,10.6+j*6.4,{style:'plain',wall:j%2?0x5a5f66:dark,roof:0x7d8083,parapet:0});
    walls(ring,(a,b,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw);
      k.frame(x,z,yaw)(0x262a2e,0,11+j*6.4,-.6,len,.9,.4);
      if(k.detail)for(let i=1;i<7;i++)f(edge,0,5+j*6.4+i*.8,.1,len,.16,.2);
    });
  }
  mass(k,p.path,30,32,{style:'plain',wall:0x3f4449,roof:0x8f9290,parapet:1});
  for(const [i,key] of ['carstensz_a','carstensz_b','carstensz_c','carstensz_d'].entries()){
    const path=p.parts[key],top=[121,115,110,110][i];
    mass(k,path,31,top,{style:'grid',wall:0x4a4e54,glass:0x6f7a82,trim:0x55595f,floor:3.1,bay:k.detail?4:9,roof:0x6f7376,parapet:0});
    walls(path,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0xdadcd9,0,top+.8,-1,len,1.8,3);if(k.detail&&len>12)for(let j=0;j<24;j+=2)for(let u=-1;u<=1;u+=2)f(0x33373c,u*len*.26+(j%4?2:-2),34+j*3.1,.7,3.2,1.2,1.3);});
  }
  if(k.detail)for(let i=0;i<14;i++)shrub(k,-60+i*8.5,32,-30+(i%3),2.4);
  const f=side(p.path,p,p.angle<0?98:80);
  for(const t of [98,278]){const e=side(p.path,p,t);sign(k,e,'CARSTENSZ',26.6,4,'#f0f0ee',2.6);}
  trees(k,f,8,12,8);
}

function pradita(k,p){
  // Grey and white grid buildings with an orange portal.
  for(const [i,path] of [p.path,p.parts.pradita_two].entries()){
    mass(k,path,0,20,{style:'band',wall:i?0x6f7d86:0x8b9399,glass:0x47555e,floor:4.6,bay:4,roof:0xdeddd6,parapet:1.2});
    walls(path,(a,b,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw);
      f(0xf2f2ee,len*.3,11,.4,len*.34,17,.8);for(let j=1;k.detail&&j<5;j++)f(0x47555e,len*.3,1.4+j*4,.85,len*.3,1.8,.2);
      f(white,0,20.6,.3,len+.4,1.4,1);
    });
    const [x,z]=path.reduce(([a,b],v)=>[a+v.x/path.length,b+v.y/path.length],[0,0]);
    for(const [a,b] of [[-15,-11],[15,-11],[-15,11],[15,11]])k.box(0xeceae2,x+a,21.6,z+b,18,2.4,12);
    k.box(0x5c686e,x,21.4,z,10,2,30);
  }
  const f=side(p.path,p,72),g=k.frame(f.x,f.z,f.yaw);
  g(0xd9652a,-f.len*.36,11,.8,8,21,2);for(let j=1;j<5;j++)g(0xa94a1c,-f.len*.36,j*4.2,1.9,7,.3,.2);g(0xd9652a,-f.len*.36,5,5,14,1,9);
  sign(k,f,'Pradita University',17,2.4,'#ffffff',1.2,4);trees(k,f,6,9,14);
}

function plazaSummarecon(k,p){
  // White blocks with scattered windows either side of green glass and a tall fin.
  mass(k,p.path,0,6,{style:'curtain',glass:0x4f8a80,trim:0xcfd9d5,floor:6,bay:4,roof:0xc6cac5});
  for(const x of [-11,12]){const b=rect(x,0,13,31);mass(k,b,6,31,{style:'plain',wall:0xf1f2ef,roof:0xc4c7c2,parapet:1.4});scatter(k,b,7,30,{step:3.8,bay:2.8,w:1,h:1.6,odds:3,color:0x3f5a58});}
  mass(k,rect(0,0,14,29),6,35,{style:'curtain',glass:0x4f9184,trim:0xa9cfc4,floor:3.8,bay:2.6,roof:0xb9c0bb});
  k.box(0xe6e8e4,4,24,0,2.6,48,33.6);
  for(const [x,yaw] of [[2.6,-pi/2],[5.4,pi/2]]){k.frame(x,-9,yaw)(0xe58a2c,-4*Math.sign(yaw),43,.1,2.4,2.4,.2);wordmark(k,'summarecon',x+Math.sign(yaw)*.15,43,4,2.2,yaw,'#4a5358');}
  k.box(0x3f4a4d,0,6.6,20,24,.8,10);k.box(0x4a4038,-15,3.6,26,11,6,1);wordmark(k,'Plaza Summarecon',0,8,25.2,1.8,0,'#e58a2c');
  trees(k,{x:0,z:16,yaw:0},4,10,16);trees(k,{x:0,z:-16,yaw:pi},4,9,8);
}

function cathedral(k,p){
  // White elliptical shell over the auditorium, glazed porch and the garden.
  const c=spot(p,-21247,8494),oval=circle(c.x,c.z,70,52,c.yaw,36);
  mass(k,grow(p.path,-1.5),0,6,{style:'curtain',glass:0x6f8f99,trim:0xe4e6e3,floor:6,bay:5,roof:0xd9d6cc,parapet:.6});
  mass(k,oval,6,17,{style:'fins',glass:0x7e98a3,trim:0xf0f1ee,floor:5.5,bay:k.detail?4:9,roof:0xe6e6e1,parapet:0});
  k.shape(drum,0xffffff,c.x,17.6,c.z,75,1.4,57,c.yaw);k.shape(dome,0xfafaf7,c.x,18.2,c.z,72,13,54,c.yaw);
  const porch=spot(p,-21247,8528),g=k.frame(porch.x,porch.z,porch.yaw);
  g(0x9fc3cd,0,6,0,30,12,9);g(white,0,12.4,2,36,.9,16);for(let i=-4;i<=4;i++)g(white,i*4,6,5,.4,12,.5);
  if(k.detail)for(let i=0;i<6;i++)g(0xcfccc2,0,1.3-i*.25,11+i*1.1,30,.4,1.1);
  // Garden chapel: glass sheets folding up to a ridge, between two curved ponds.
  const garden=spot(p,-21245,8574),q=k.frame(garden.x,garden.z,garden.yaw);
  q(0x5f8a48,0,.2,0,58,.4,62);k.shape(drum,0xb7a78c,garden.x,.45,garden.z-0,30,.5,38,garden.yaw);
  for(let i=0;i<7;i++){const [x,z]=at(garden,0,-10+i*3.4);k.shape(gable,i%2?0xcfe3e6:0xe4eff0,x,1.2,z,18-i*1.1,11-i*.9,3.6,garden.yaw+0);}
  for(const s of [-1,1])for(let i=0;i<7;i++){const a=-1.1+i*.37,[x,z]=at(garden,s*20*Math.cos(a),20*Math.sin(a)*1.1);k.frame(x,z,garden.yaw)(0x3aa6ae,0,.7,0,3,.5,8);}
  for(const s of [-1,1])for(let i=0;i<(k.detail?7:0);i++){const [x,z]=at(garden,s*27,-26+i*9);k.tree(x,z,8+i%2);}
  const front=spot(p,-21247,8537.5);wordmark(k,'CHRIST CATHEDRAL',front.x,14.2,front.z,2.6,front.yaw,'#4a5a66');
}

const bsd='Tangerang Selatan dan BSD',tng='Tangerang';
// Rows as in bumn/index.js, with the kind and menu group of each place.
export const serpongLandmarks=[
  {id:'alsut',group:tng,name:'Mall @ Alam Sutera',kind:'mall',h:34,draw:alamSutera,view:{zoom:430,bearing:28,pitch:38}},
  {id:'jpoMall',group:tng,name:'Jakarta Premium Outlets',kind:'mall',h:24,draw:outlets,view:{zoom:260,bearing:20,pitch:42}},
  {id:'ikea',group:tng,name:'IKEA Alam Sutera',kind:'mall',h:47,draw:ikea,view:{zoom:235,bearing:110,pitch:28}},
  {id:'livingWorld',group:'Pusat belanja',name:'Living World Alam Sutera',kind:'mall',h:41,pad:24,draw:livingWorld,view:{zoom:330,bearing:172,pitch:36}},
  {id:'broadway',group:tng,name:'Broadway Alam Sutera · Flavor Bliss',kind:'mall',h:14,draw:broadway,view:{zoom:120,bearing:70,pitch:30}},
  {id:'psrDelapan',group:tng,name:'Pasar Delapan · Alam Sutera',kind:'mall',h:19,draw:pasarDelapan,view:{zoom:175,bearing:-75,pitch:36}},
  {id:'emcAlsut',group:bsd,name:'RS EMC Alam Sutera',kind:'health',h:33,draw:emc,view:{zoom:150,bearing:225,pitch:25},pad:26},
  {id:'carolusSrp',group:bsd,name:'RS St. Carolus Summarecon Serpong',kind:'health',h:30,draw:carolus,view:{zoom:115,bearing:38,pitch:28}},
  {id:'tentrem',group:bsd,name:'Hotel Tentrem Jakarta · Alam Sutera',kind:'hotel',h:75,draw:tentrem,view:{zoom:165,bearing:-118,pitch:22}},
  {id:'mercureAls',group:bsd,name:'Mercure Serpong Alam Sutera',kind:'hotel',h:45,pad:24,draw:mercure,view:{zoom:125,bearing:212,pitch:26}},
  {id:'binusAlsut',group:bsd,name:'Binus University Alam Sutera',kind:'campus',h:93,draw:binus,view:{zoom:190,bearing:40,pitch:22}},
  {id:'laurensius',group:bsd,name:'Gereja Santo Laurensius · Alam Sutera',kind:'culture',h:43,draw:laurensius,view:{zoom:95,bearing:95,pitch:26}},
  {id:'hspRoyal',group:tng,name:'Royal Dental Hospital',kind:'health',h:67,draw:royal,view:{zoom:150,bearing:35,pitch:24}},
  {id:'sms',group:'Pusat belanja',name:'Summarecon Mall Serpong',kind:'mall',h:31,draw:serpongMall,view:{zoom:430,bearing:62,pitch:40}},
  {id:'plazaSummarecon',group:tng,name:'Plaza Summarecon Serpong',kind:'office',h:50,draw:plazaSummarecon,view:{zoom:110,bearing:-20,pitch:24}},
  {id:'atriaGs',group:tng,name:'Atria Hotel Gading Serpong',kind:'hotel',h:56,parts:['atria_podium'],pad:24,draw:atria,view:{zoom:140,bearing:165,pitch:22}},
  {id:'atriaResidence',group:tng,name:'Atria Residences Gading Serpong',kind:'hotel',h:75,draw:residences,view:{zoom:155,bearing:215,pitch:20}},
  {id:'fameGs',group:tng,name:'Fame Hotel Gading Serpong',kind:'hotel',h:41,pad:20,draw:fame,view:{zoom:115,bearing:-100,pitch:22}},
  {id:'ibisGs',group:tng,name:'Hotel Ibis Gading Serpong',kind:'hotel',h:68,parts:['ibis_tower','ibis_unity'],draw:ibis,view:{zoom:150,bearing:-155,pitch:22}},
  {id:'vegaGs',group:tng,name:'Vega Hotel Gading Serpong',kind:'hotel',h:66,parts:['mtown_b','mtown_c','mtown_f'],draw:vega,view:{zoom:220,bearing:125,pitch:30}},
  {id:'matana',group:tng,name:'Matana University',kind:'campus',h:66,parts:['mtown_d','mtown_e'],draw:matana,view:{zoom:190,bearing:60,pitch:24}},
  {id:'episode',group:tng,name:'Episode Gading Serpong',kind:'hotel',h:88,draw:episode,view:{zoom:175,bearing:100,pitch:20}},
  {id:'jhl',group:tng,name:'JHL Solitaire Hotel · Gading Serpong',kind:'hotel',h:73,parts:['jhl_tower'],draw:solitaire,view:{zoom:150,bearing:60,pitch:20}},
  {id:'sdc',group:tng,name:'Scientia Digital Center',kind:'mall',h:25,draw:digitalCenter,view:{zoom:180,bearing:85,pitch:28}},
  {id:'umnBase',group:tng,name:'',kind:'campus',h:64,draw:multimedia},
  {id:'hspBethsaida',group:tng,name:'Bethsaida Hospital',kind:'health',h:48,pad:16,draw:bethsaida,view:{zoom:130,bearing:182,pitch:24}},
  {id:'htlQubika',group:tng,name:'Qubika Hotel',kind:'hotel',h:27,draw:qubika,view:{zoom:90,bearing:50,pitch:24}},
  {id:'kmpMnp',group:tng,name:'Politeknik Multimedia Nusantara',kind:'campus',h:29,draw:polytechnic,view:{zoom:100,bearing:205,pitch:24}},
  {id:'carstensz',group:tng,name:'Carstensz Mall · Gading Serpong',kind:'mall',h:124,parts:['carstensz_a','carstensz_b','carstensz_c','carstensz_d'],draw:carstensz,view:{zoom:270,bearing:-60,pitch:26}},
  {id:'pradita',group:tng,name:'Pradita University',kind:'campus',h:25,parts:['pradita_two'],draw:pradita,view:{zoom:170,bearing:95,pitch:32}},
  {id:'psrParamount',group:tng,name:'Pasar Modern Paramount · Gading Serpong',kind:'mall',h:17,draw:pasarParamount,view:{zoom:160,bearing:20,pitch:36}},
  {id:'basilea',group:tng,name:'Christ Cathedral · Gading Serpong',kind:'culture',h:28,pad:50,draw:cathedral,view:{zoom:190,bearing:20,pitch:32}}
];
