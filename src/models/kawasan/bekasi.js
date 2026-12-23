import * as THREE from 'three';
import { at, glaze, layers, shrub, side, sign, soft, trees } from '../bsd-landmarks.js';
import { grow, mass, rect, vec, walls, wordmark } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { gable, hip } from '../roofs.js';

// Landmarks of Bekasi and Cikarang after photos and satellite imagery.
// Outlines are from Overture Maps and OpenStreetMap; most heights are estimates.
export const plans={
  // The mall without the hotel, simplified from the mapped outline.
  smb:[18292,4983.6,0.2884,496,263,22,[[-18,131,50,92,73,84,100,67,181,17,177,8,200,-6,196,-15,248,-46,210.5,-105,197,-104.5,153.5,-81.5,112,-67,105,-82,88,-103,60,-77,25,-70,-5,-60,-38,-25,-24,-6,-45,22,-63,25,-167,-78,-153,-110,-153,-133,-235,-133,-248,-120,-248,-80,-225,-62,-221,-40,-70,103,-43,90]]],
  smbWest:[18169,5091.3,-0.4743,257.1,57.2,17,[[-116.8,3.9,-82,4.4,-82.4,27,34.9,28.6,35.3,4.8,120.3,5.9,125.4,-1.1,128.5,-13.2,87.1,-25.7,85.6,-28.6,-128.5,-28.6,-125.2,-22.9,-121.9,-10.9,-122,-0.7]]],
  grandMetro:[16509.7,7537.2,0.0358,262.1,109.2,24,[[18.5,-51.5,11.1,-39.5,10.3,-33.9,0.7,-32.9,-4,-34.7,-42.7,-28.2,-42.9,-33.1,-131.1,-31.4,-131,-14.8,-107.7,-4.4,-40,-7.3,-32.9,-1.3,-32.8,8.2,-30.7,12.3,-25.7,16.1,-18.8,17.1,-12.2,14.2,-3.1,23.5,37.5,23.2,35.8,50.4,39.9,54.6,126.2,54.6,129.1,52.5,131.1,48.1,130.2,-23.4,127.9,-29.6,123,-34.3,116.5,-37.9,108.9,-38.4,100.7,-34.2,90.7,-42.6,35,-54.6,26,-54.2]]],
  galaxyPark:[15188.2,9892.2,1.4696,184.8,104.6,17,[[-87.4,-32.9,-91.4,-21.5,-87.8,-21,-88.1,-14.4,-92.4,-13.6,-91.5,16.3,50,10.8,50.7,41.9,53.9,41.7,54.5,52.3,92.4,50.4,92.4,-48.6,54.8,-48.3,51.1,-51.5,47.3,-52.3,43.7,-51,42.2,-47.8,-52.7,-45.8,-52.5,-39.8,-54.2,-39.7,-59.8,-50.1,-69.7,-45.9,-63.1,-35.9,-68.6,-31.1,-75.7,-35,-80,-29.3]]],
  megaBks:[17493.4,7586.1,-0.225,204.8,158.3,22,[[-101.6,-78.7,-102.4,-53.3,-94.9,-53.3,-96.1,16.6,-73.8,17.2,-73.8,24.2,-28.7,25.2,-29.4,46.1,-49.9,47.8,-57.9,52,-61.2,56.6,-63,62.8,-61.9,68.6,-55.6,76.7,-51.6,79.1,-41.1,78.9,-32.9,73.8,-26.2,66.4,31.3,67.6,98,71.1,102.4,-6.1,102.4,-73.3,79.7,-75.3,-67.7,-79.1]]],
  megaSantika:[17560.6,7591.9,-0.2533,52.6,48,34,[[26.3,-24,-25.9,-23.3,-26.3,24,24.3,24]]],
  pakuwonBella:[16990.5,8332.1,-0.3672,70.5,16.7,150,[[35.3,-8.4,-35.2,-8.4,-35.3,8.4,30.6,8.4,30.7,2.1,35.2,2.1]]],
  pakuwonCelia:[17020.6,8270.8,0.7736,77.6,16.3,150,[[38.7,-8.1,-38.8,-8.1,-38.7,8.1,38.8,8.1]]],
  pakuwonAmor:[17079.2,8309.8,0.4515,72.3,17.5,150,[[-36.2,-8.8,-36.1,8.8,36.2,8.8,36.1,-8.8]]],
  pakuwonVista:[17108.7,8222.2,-0.1608,63.1,16.7,150,[[31.5,8.4,31.6,-8.4,-31.5,-8.4,-31.6,8.4]]],
  pakuwonOffice:[17171,8256.5,-1.1138,52,14.6,120,[[25.9,7.3,26,-7.3,-25.9,-7.3,-26,7.3]]],
  pakuwonOfficeBase:[17148.6,8262,-1.1138,48.3,30.5,55,[[24.1,-12.5,21.5,-12.5,21.5,-15.2,-18.8,-15.2,-18.8,-13.9,-24,-13.9,-24.1,15.2,24,15.2]]],
  trans_lspr:[20152.3,7540.9,-0.674,68.7,26,52,[[-11.1,11.3,33.9,13,34.4,3.4,29.3,3.2,27,-3.5,3,-4.4,3.4,-12.7,-4.9,-13,-5.2,-7.3,-32.2,-8.3,-32.3,-5.6,-34.4,-5.7,-33.5,12.1,-11.1,13]]],
  trans_ruby:[20244.3,7694.2,0.8359,54.3,32.7,118,[[-13.2,4.8,-13.2,-1.2,13.3,-1.2,13.4,16.4,27.1,16.4,26.9,-16.4,-19.1,-16.4,-19.1,-15,-27.1,-15,-27,4.8]]],
  trans_jade:[20183.3,7680.7,-0.7279,43.3,33,118,[[-7.7,-2.3,21.5,-2.3,21.6,-16.5,-21.4,-16.5,-21.6,16.5,-7.8,16.5]]],
  trans_sapphire:[20168.7,7706.9,-0.7351,56.3,34.3,118,[[10.3,17.1,10.3,16.3,17.6,16.2,17.6,8.6,28.1,8.5,28.1,-17.1,13.6,-17,13.6,2.2,-28.1,2.5,-28.1,16.5]]],
  trans_diamond:[20229.2,7628.4,0.8359,53.3,42.8,118,[[-18.6,-21.4,-18.6,-20,-26.7,-20,-26.4,21.4,-12.6,21.4,-12.9,-7.8,12.6,-7.8,12.8,21.4,26.7,21.4,26.4,-20,19.3,-20,19.3,-21.4]]],
  trans_emerald:[20300.6,7638.4,0.8358,53.3,43.1,118,[[-26.4,20.4,-19.5,20.4,-19.4,21.5,19.2,21.6,19.2,20.4,26.7,20.4,26.4,-11.9,24.4,-11.9,24.4,-17.8,20.6,-17.8,20.5,-21.6,12.6,-21.6,12.9,7.9,-12.6,7.9,-12.8,-21.6,-26.7,-21.6]]],
  trans_garage:[20164.3,7630.4,0.836,65.2,14.5,12,[[32.6,7.2,32.5,-7.2,-32.6,-7.2,-32.5,7.2]]],
  trans_shops:[20195.2,7577.5,-0.7113,41.4,14.4,8,[[-20.7,-2.5,-20.7,7.2,20.6,7.2,20.7,-7.2,4.2,-7.2,4.2,-5.8,-3.4,-5.8,-3.4,-4.1,-12.2,-4.1,-12.2,-2.5]]],
  barkah:[18196.6,6588.7,-0.4682,45.7,41.6,14,[[22.8,20.8,22.8,-20.8,14,-20.8,14,-15.1,-22.8,-14.8,-22.8,15.7,14.5,15.5,14.6,20.8]]],
  orangeBurbank:[36475.7,16570.4,-0.9212,47.9,39.7,135,[[24,19.8,24,-19.8,-24,-19.5,-24,-3.1,16.1,-3.4,16.1,19.8]]],
  orangePasadena:[36502.7,16605.8,-0.9212,41,39.7,135,[[-20.5,-19.8,-20.5,19.9,20.5,19.6,20.5,2.3,-11.6,2.5,-11.6,-19.9]]],
  orangeGlendale:[36456.4,16509,-0.8806,39.9,27.5,150,[[-19.8,-13.7,-19.9,13.7,19.8,13.7,19.9,-13.7]]],
  orangeNewport:[36448.8,16435.6,-0.8806,38.4,25.8,150,[[-19,-12.9,-19.2,12.9,19,12.9,19.2,-12.9]]],
  orangeIrvine:[36466.7,16704.6,0.6561,46.9,41.5,128,[[-23.5,20.4,23.5,20.7,23.5,-20.7,15.1,-20.7,15.1,4.8,-23.5,4.6]]],
  orangeWestwood:[36501.6,16677.8,-0.9143,41.5,40.9,128,[[-20.5,-20.5,-20.7,20.5,20.7,20.5,20.7,10.6,-4.7,10.6,-4.4,-20.5]]],
  livingShops1:[34813,13107,-0.0196,25,15.2,6,[[12.5,-7.6,-12.5,-7.6,-12.5,7.6,12.5,7.6]]],
  livingShops2:[34856.3,13105.8,0.0142,26.8,14.8,6,[[13.4,-7.4,-13.4,-7.4,-13.4,7.4,13.4,7.4]]],
  livingShops3:[34882,13105.1,0.014,22.1,14.8,6,[[11.1,-7.4,-11.1,-7.4,-11.1,7.4,11.1,7.4]]],
};
Object.assign(footprints,plans);

// Clears mapped buildings whose centre lies in the notch of an L-shaped outline.
const cores=(plan,parts,r)=>{
  const [x,z,angle]=footprints[plan],c=Math.cos(angle),s=Math.sin(angle);
  const spots=parts.map(id=>footprints[id]).map(([a,b])=>[(a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c]);
  return (u,v)=>spots.some(p=>Math.hypot(u-p[0],v-p[1])<r);
};

const pi=Math.PI,white=0xf4f2ec,leaf=0x6f9550,cream=0xeee4cf,steel=0xcfd5d6;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),bowl=new THREE.CylinderGeometry(.5,.39,1,32),tube=new THREE.CylinderGeometry(.5,.5,1,8);
const disc=new THREE.CylinderGeometry(.5,.5,1,14);
const dome=new THREE.SphereGeometry(.5,28,9,0,2*pi,0,pi/2),dot=new THREE.SphereGeometry(.5,14,5,0,2*pi,0,pi/2),half=new THREE.CylinderGeometry(.5,.5,1,16,1,false,-pi/2,pi).rotateZ(pi/2);
const arch=new THREE.CircleGeometry(.5,24,0,pi),ring=new THREE.TorusGeometry(.5,.03,6,32).rotateX(pi/2),bead=new THREE.SphereGeometry(.5,14,10);
const solid=points=>new THREE.ExtrudeGeometry(new THREE.Shape(vec(points)),{depth:1,bevelEnabled:false});
const blade=solid([[0,0],[1,0],[1,.3],[.82,.7],[.45,.93],[0,1]]);
const pediment=solid([[-.5,0],[.5,0],[0,1]]).translate(0,0,-.5);
// White band of a pavilion, rising from the ground on the left; its mirror image follows.
const sweep=Array.from({length:9},(_,i)=>{const a=pi-i*pi/16;return [-.06+.44*Math.cos(a),.1+.9*Math.sin(a)];});
const curl=[[-.5,0],...sweep,[.5,.86],[.5,.74],...sweep.slice().reverse().map(([x,y])=>[-.06+(x+.06)*.78,.1+(y-.1)*.8]),[-.38,0]];
const swoosh=solid(curl),hsoows=solid(curl.map(([x,y])=>[-x,y]).reverse());
const petal=new THREE.ExtrudeGeometry((()=>{
  const s=new THREE.Shape(vec([[0,0],[.5,.42],[.32,.72],[0,1],[-.32,.72],[-.5,.42]]));
  s.holes.push(new THREE.Path(vec([[0,.12],[-.4,.43],[-.26,.68],[0,.9],[.26,.68],[.4,.43]])));return s;
})(),{depth:.05,bevelEnabled:false});
// A gate wall with a round opening.
const gate=new THREE.ExtrudeGeometry((()=>{
  const s=new THREE.Shape(vec([[-.5,0],[-.33,0],...Array.from({length:17},(_,i)=>{const a=pi+.55-(pi+1.1)*i/16;return [.36*Math.cos(a),.36+.38*Math.sin(a)];}),[.33,0],[.5,0],[.5,1],[-.5,1]]));
  return s;
})(),{depth:.1,bevelEnabled:false});
const plain=(wall,roof=wall,parapet=0)=>({style:'plain',wall,roof,parapet});
const roll=(i,j,n)=>Math.abs((i*7919+j*104729+i*j*31)%997)%n;
const oval=(x,z,w,d,yaw=0,n=28)=>vec(Array.from({length:n},(_,i)=>{
  const a=i/n*2*pi,u=w/2*Math.cos(a),v=d/2*Math.sin(a);
  return [x+u*Math.cos(yaw)+v*Math.sin(yaw),z-u*Math.sin(yaw)+v*Math.cos(yaw)];
}));
// Upright strips on every wall of an outline.
function ribs(k,path,y0,y1,step,color,w=.4,d=.5,min=6){
  if(k.detail)walls(path,(a,b,len,x,z,yaw)=>{
    if(len<min)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/step));
    for(let i=0;i<=n;i++)f(typeof color==='function'?color(i):color,(i/n-.5)*(len-w),(y0+y1)/2,d/2-.05,w,y1-y0,d);
  });
}
const band=(k,path,y,h,out,color,roof=color)=>mass(k,grow(path,out),y-h/2,y+h/2,plain(color,roof));
// Rows of windows on one wall.
function windows(k,f,y0,y1,rows,n,w,h,color,out=.12,len=f.len){
  const g=k.frame(f.x,f.z,f.yaw),lit=k.frame(f.x,f.z,f.yaw,true);
  if(!k.detail){for(let j=0;j<rows;j+=2)g(color,0,y0+(j+.5)*(y1-y0)/rows,out,len*.9,h,.2);return;}
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++)
    (roll(i,j,9)===4?lit:g)(roll(i,j,9)===4?0xffdf9f:color,((i+.5)/n-.5)*len,y0+(j+.5)*(y1-y0)/rows,out,w,h,.2);
}
// A flat canopy on round posts in front of a wall.
function porch(k,f,u,y,out,w,d,color=white,posts=3){
  const g=k.frame(f.x,f.z,f.yaw);g(color,u,y,out,w,.8,d);
  for(let i=0;i<posts;i++){const [x,z]=at(f,u+(posts>1?i/(posts-1)-.5:0)*(w-2.4),out+d/2-1.4);k.shape(tube,steel,x,y/2,z,.9,y,.9);}
}
function solar(k,x,z,y,w,d,yaw=0){
  const f=k.frame(x,z,yaw),n=k.detail?Math.max(2,Math.round(w/5)):1;
  for(let i=0;i<n;i++)f(0x36434f,((i+.5)/n-.5)*w,y,0,w/n-.8,.25,d);
}
// Shop windows, dark by day and all lit at night.
function glow(k,x,z,yaw,len,y0,y1,out=.45,bay=4.6){
  const m=k.m,i=m.next,n=Math.max(1,Math.round(len/bay)),c=Math.cos(yaw),s=Math.sin(yaw);
  m.c.setHex(0x3d4c54);
  for(const [u,y,a,b] of [[1,y0,0,0],[-1,y0,n,0],[-1,y1,n,1],[1,y1,0,1]])m.vertex(x+c*u*len/2+s*out,y,z-s*u*len/2+c*out,a,b,2);
  m.indices.push(i,i+2,i+1,i,i+3,i+2);
}
// Surfaces under floodlights: plain by day, softly lit at night.
const flood=(k,x,z,yaw)=>k.frame(x,z,yaw,6);
const lamp=(k,geo,color,x,y,z,w,h,d,yaw=0)=>k.m.shape(geo,color,x,y,z,w,h,d,yaw,false,6);
// Heavy letters that stay readable from afar, also on the distant model.
function bold(k,text,x,y,z,height,yaw,color){
  const near={...k,detail:true},c=Math.cos(yaw),s=Math.sin(yaw);
  for(let i=-1;i<2;i++)wordmark(near,text,x+c*i*height*.035+s*(i+1)*.06,y,z-s*i*height*.035+c*(i+1)*.06,height,yaw,color);
}
const cars=[0xf2f2ee,0x23272b,0xa8adb0,0xb0322c,0x31518c];
function parked(k,x,z,y,n,rows,gap,seed=1){
  if(k.detail)for(let j=0;j<rows;j++)for(let i=0;i<n;i++)if(roll(i+seed,j,5)>1){k.box(cars[roll(i,j+seed,5)],x+i*3,y+.75,z+j*gap,1.9,1.1,4.2);k.box(0x2e3a42,x+i*3,y+1.45,z+j*gap,1.7,.5,2.2);}
}

function summarecon(k,p){
  const round=k.detail?drum:disc,cap=k.detail?dome:dot;
  // A long cream mall with oval halls behind tent shells, the second phase west of it.
  const axis=.43,skin=0xeee3cf,teal=0x4c9c97,front=k.frame(0,0,axis+pi);
  const body=vec([[-18,131],[50,92],[73,84],[100,67],[181,17],[177,8],[200,-6],[196,-15],[248,-46],[210.5,-105],[197,-104.5],[153.5,-81.5],[112,-67],[57,-37],[8,-3],[-45,22],[-62,30],[-72,50],[-60,70],[-43,90]]);
  const two=vec([[-64,101],[-215,-41],[-190,-74],[-167,-77],[-68,22],[-80,44],[-66,72],[-52,94]]);
  mass(k,body,0,18,plain(skin,0xd9d5ca,1.2));mass(k,two,0,17,plain(0xd8c3a4,0xc9c5bb,1.2));
  const west=p.parts.smbWest;mass(k,west,0,16,plain(0xd8c3a4,0xcfc4ae,1.2));
  for(const [path,wood] of [[body,0xb79a72],[two,0x8a5a45],[west,0x8a5a45]])walls(path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?9:30));
    f(0x47555c,0,2.6,.1,len-.6,4.6,.3);glow(k,x,z,yaw,len-.6-.8,0.7,4.6);f(white,0,5.6,1.5,len,.7,3.2);
    for(let i=0;i<n;i++)f(roll(i,n,3)?0xf7f0e2:wood,((i+.5)/n-.5)*len,11.4,.14,len/n-1.2,8.2,.3);
  });
  const box=(x,z,y,h,w,d,color,yaw=axis)=>k.frame(x,z,yaw)(color,0,y+h/2,0,w,h,d);
  box(202,-60,18,7,58,62,0xf6f1e6);box(127,10,18,5.5,92,40,0xf3eee3);box(135,4,23.5,.5,24,9,0x4a555c);box(45,58,18,3,60,34,0xefe9dc);
  for(const [x,z,w,d] of [[95,-24,76,11],[-9,32,70,11]]){const g=k.frame(x,z,axis);g(white,0,19.2,0,w+3,2.4,d+3);solar(k,x,z,20.6,w,d,axis);}
  for(const [x,z,w] of [[167,-29,26],[0,53,26],[-17,90,27]]){k.frame(x,z,axis)(white,0,19,0,w+4,2,w+4);solar(k,x,z,20.2,w,w,axis);}
  for(const [x,z,w,d] of [[42,5,35,38],[148,-55,31,33]]){k.shape(round,0x7ba0a8,x,20.6,z,w-3,5,d-3,axis);k.shape(round,white,x,23.4,z,w+1,1,d+1,axis);solar(k,x,z,24.1,w*.55,d*.62,axis);}
  // The tall ring on columns at the corner of both phases.
  k.shape(round,0x86a9ae,-58,13,48,24,26,33,-.25);k.shape(round,white,-58,27.4,48,32,1.8,42,-.25);solar(k,-58,48,28.5,16,26,-.25);
  if(k.detail)for(let i=0;i<14;i++){const a=i/7*pi;k.shape(tube,white,-58+14*Math.cos(a),13,48+18.6*Math.sin(a),.9,27,.9);}
  // The entrance tent: five creased petals run down from the mall to a nose at the drop-off.
  const spot=(u,o)=>[-Math.cos(axis)*u-Math.sin(axis)*o,Math.sin(axis)*u-Math.cos(axis)*o];
  const across=k.detail?6:3,along=k.detail?9:4;
  for(let j=0;j<5;j++){
    const m=k.m,start=m.next;m.c.setHex(0xf8f3e6);
    for(let a=0;a<=along;a++)for(let b=0;b<=across;b++){
      const q=a/along,t=-1+2*(j+b/across)/5,ridge=Math.sin(b/across*pi),[x,z]=spot(-36+t*(29-22*q**1.5+5*Math.sin(pi*q)),15.6+37*q+2.4*ridge*q);
      m.vertex(x,8.4+8.6*(1-t*t)*(1-q**1.7)+2.2*Math.sin(pi*q)+2.2*ridge*(1-.45*q)-4.6*Math.abs(t)**3*(1-q),z);
    }
    const w=across+1;for(let a=0;a<along;a++)for(let b=0;b<across;b++){const i=start+a*w+b;m.indices.push(i,i+w,i+1,i+1,i+w,i+w+1);}
  }
  for(const [u,o] of [[-58,22],[-14,22],[-54,34],[-18,34],[-44,46],[-28,46]]){const [x,z]=spot(u,o);k.beam(white,[x,0,z],[x,7.4,z],.45);}
  // Garden pavilions: teal rooms below a white band that sweeps up from the ground.
  const pavilion=(u,o,w,d,h,flip)=>{
    const [x,z]=spot(u,o),f=k.frame(x,z,axis+pi);
    f(teal,flip*w*.12,h*.4,0,w*.7,h*.8,d*.86);f(0xd9d5c8,flip*w*.12,h*.84,-1,w*.62,.5,d*.7);
    glow(k,...spot(u+flip*w*.12,o),axis+pi,w*.62,.5,h*.55,d*.43+.2,3);
    k.shape(flip>0?swoosh:hsoows,0xfaf7ee,x+Math.sin(axis+pi)*-d/2,.1,z+Math.cos(axis+pi)*-d/2,w,h,d,axis+pi);
  };
  pavilion(-55,45,22,14,9,1);pavilion(-17,45,22,14,9,-1);pavilion(13,28,24,15,9,-1);pavilion(-82,40,26,16,9,1);pavilion(-116,42,24,17,9.5,1);
  for(const [x,z] of [[-10,-30],[44,-58],[44,-48],[72,-60],[86,-62],[104,-70],[0,-52]])k.tree(x,z,8);
  // Second phase: grey vaults above the lanes and the pool terrace.
  for(const [x,z,w,d,h] of [[-172,-28,92,38,13],[-106,34,78,40,13],[-122,-23,120,17,8]]){k.shape(half,0xb9bcbc,x,17.6,z,w,h,d,-.77);if(k.detail)for(let i=-3;i<=3;i++)k.frame(x+i*w/8*Math.cos(.77),z+i*w/8*Math.sin(.77),-.77)(0x8d9294,0,17.5+h/2,0,.5,.4,d*.3);}
  mass(k,vec([[-244,-82],[-244,-119],[-233,-129],[-157,-129],[-157,-111],[-172,-82],[-218,-56]]),0,1,plain(0xcdbd9f,0xd3c6ad));
  k.shape(round,0x46a9b8,-196,1.1,-118,60,.3,18);k.shape(round,leaf,-212,1.2,-88,36,.4,26);k.shape(cap,0xf6f3ea,-224,1.2,-103,16,12,28,.2);
  if(k.detail)for(let i=0;i<8;i++)k.tree(-236+i*9,-76-(i%3)*9,6);
  // Lettering on the garden side; frame positions run against the axis.
  // The hall band with green glass, the name and the five-petal flower above it.
  flood(k,0,0,axis+pi)(0xd8d2c2,-39,20.5,15,56,5.4,2.4);front(0x8cc7a4,-39,20,16.25,50,3.4,.2);
  const text=(u,o,y,t,h,color)=>{const [x,z]=spot(u,o);bold(k,t,x,y,z,h,axis+pi,color);};
  text(-39,17,28,'MAL BEKASI',8,'#7a2a12');text(-39,17,34.4,'SUMMARECON',3.8,'#7a2a12');
  for(const [i,c] of [0xd8262c,0xf08a1c,0x2f9a48,0x2468b0,0x6a3a94].entries()){const a=(i-2)*.5,q=t=>{const [x,z]=spot(-39-Math.sin(a)*t,17);return [x,36.6+Math.cos(a)*t,z];};k.beam(c,q(.4),q(5),1);}
  text(-104,16.4,14.6,'XXI',6,'#8a1512');text(-86,16.4,14.6,'IMAX',5.4,'#1260b4');text(-150,17.2,15,'STAR',4,'#b81a14');text(8,-4,21.6,'FOODHALL',4.4,'#c81a1a');text(38,-9,21.8,'ACE',5,'#cc0f18');
  front(white,-94,14.6,14.8,38,7,2);front(white,-150,14.6,15.8,18,5,2);
}

function harris(k,p){
  // White slab with teal bays, orange lines, a pergola crown and a low wing.
  const h=70,teal=0x5fa3ad,orange=0xe8652a,slab=rect(0,0,48.6,16.6),wing=rect(-14.5,-20.5,19,24);
  mass(k,slab,0,h,{style:'punched',wall:0xf3f2ee,glass:teal,trim:0xe4e5e2,floor:3.6,bay:4,roof:0xb7b8b3,parapet:1.4});
  mass(k,wing,0,26,{style:'punched',wall:0xf3f2ee,glass:teal,trim:0xe4e5e2,floor:3.7,bay:4,roof:0xc9b996,parapet:1.4});
  for(const s of [-1,1]){
    const f=k.frame(0,s*8.3,s<0?pi:0),g=(c,u,...r)=>f(c,s*u,...r);
    g(0x6fb1bb,20.6,h/2+7,.25,5.4,h-16,.5);if(k.detail)for(let j=5;j<20;j++)g(white,20.6,j*3.6,.45,5.6,.7,.4);
    g(orange,15.4,h/2+4,.6,1,h-20,.9);g(orange,18.8,h-5.6,.6,7.8,1,.9);
    g(orange,-20,h/2+2,.6,1,h-30,.9);g(orange,-22,h-12.5,.6,5,1,.9);
    for(let i=0;i<(k.detail?7:3);i++)g(white,-22+i*(k.detail?7.4:22),h+2.6,-2.6,1,1,6.6);
    g(white,0,h+3.2,.5,49.4,1,1);
    for(const u of [-24,24])g(white,u,h+1.4,.5,1,3,1);
  }
  for(const s of [-1,1])k.frame(s*24.3,0,s*pi/2)(white,0,h+3.2,.3,17.4,1,1);
  k.box(0xd8d8d2,-2,h+2.4,2,22,4.4,8);
  k.box(0x55bcae,-12,26.5,-25,9,.4,11);
  // Rounded lobby behind copper louvres.
  for(let i=0;i<8;i++){const a=(i+.5)/8*pi;glow(k,19+9.7*Math.cos(a),-9-8.2*Math.sin(a),pi/2+a,3.4,5.8,12.6,.35,9);}
  k.shape(drum,0x4c4038,19,6.6,-9,20,13.2,17);k.shape(drum,white,19,13.6,-9,21.5,1.1,18.5);k.shape(drum,0x9a5a34,19,5,-9,21,.8,18);
  if(k.detail)for(let i=0;i<13;i++){const a=i/12*pi;k.shape(tube,i%2?0xc9702f:0x8d6a4a,19+10.4*Math.cos(a),7.6,-9-8.8*Math.sin(a),.7,10,.7);}
  k.box(white,3,5.2,-15,16,.8,11);for(const x of [-3.5,9.5])k.box(orange,x,2.5,-19,.8,5,.8);
  bold(k,'HARRIS',-14.5,30,-32,4.8,pi,'#d8380e');bold(k,'HARRIS',12,h+6.8,-8.8,5.6,pi,'#d8380e');bold(k,'HARRIS',-12,h+6.8,8.8,5.6,0,'#d8380e');
}

function azhar(k,p){
  // Brick prayer hall with sunk windows, a white gate with a round opening, a clock minaret.
  const brick=0xb5623f,dark=0x9a4f33,hall=rect(-9.7,-4.6,15.6,24.8);
  mass(k,p.path,0,4.6,plain(brick,0xb87a5a,.7));
  mass(k,hall,0,15.5,plain(brick,0xb9b2a5,1.2));k.box(0x9aa1a3,-10.4,16.4,-4.6,3,1.2,19);
  walls(hall,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/4);
    for(let j=0;j<4;j++)for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*(len-1);f(j%2?dark:0xc47350,u,3.6+j*3.2,.18,len/n-.6,1.5,.4);if((i+j)%2){f(0x4a3d38,u,5.1+j*3.2,.1,1.5,1.1,.24);if(i%3)glow(k,x+Math.cos(yaw)*u,z-Math.sin(yaw)*u,yaw,1.3,4.65+j*3.2,5.55+j*3.2,.38);}}
    if(k.detail)for(let j=0;j<7;j++)f(0xa85a3a,0,2+j*2.1,.06,len,.14,.16);
  });
  for(const [x,z,w,d] of [[-1.2,1,1.4,24],[4.6,13.4,13,2.6]])k.box(white,x,5.6,z,w,2.4,d);
  k.shape(gate,0xefebe2,-9.4,0,15.6,17,8.6,14);k.shape(gate,0x6e7276,-9.4,0,17.05,13.2,7.6,1.2);k.box(0x3a3532,-9.4,3,15.7,11,6,.3);for(let i=0;i<8;i++)glow(k,-9.4,16.95,0,10.2*Math.sqrt(1-((i+.5)/8)**2),.3+i*.68,.98+i*.68,.32,99);
  k.box(0xefebe2,-19.6,1.2,2,.6,2.4,30);
  wordmark(k,'MASJID RAYA AL-AZHAR',-9.7,13.6,8.1,1.25,0,'#e9e9e6');wordmark(k,'SUMMARECON BEKASI',-9.7,12.1,8.1,1,0,'#e9e9e6');
  const x=-22,z=-21;
  k.shape(drum,leaf,x+1,.3,z+2,14,.5,14);
  mass(k,rect(x,z,3.6,3.6),0,24,plain(brick,dark));for(let j=0;j<(k.detail?10:4);j++)k.box(dark,x,2+j*(k.detail?2.3:6),z,3.9,.5,3.9);
  k.box(0xc47350,x,25.6,z,4.6,3.4,4.6);for(let i=0;i<4;i++){const a=i*pi/2,s=Math.sin(a),c=Math.cos(a);lamp(k,drum,0xf4f1e8,x+s*2.2,25.6,z+c*2.2,Math.abs(c)>.5?2.6:.4,2.6,Math.abs(s)>.5?2.6:.4);}
  k.shape(tube,dark,x,28,z,3,1.6,3);k.shape(bead,0xb8693d,x,30.4,z,4,4,4);k.beam(0xd8b26a,[x,32,z],[x,34.6,z],.12);
  if(k.detail)for(let i=0;i<4;i++)k.tree(-21,-9+i*8,5);
}

function grandMetro(k,p){
  // A copper ribbon waves past white halls, with a flared glass drum at one end.
  const copper=0xc05a2e;
  const body=vec([[-43,-33],[10,-34],[17,-44],[29,-49],[41,-45],[50,-32],[86,-26],[129,-24],[130,50],[126,55],[40,55],[37,50],[37,22],[-4,22],[-13,14],[-21,17],[-32,10],[-34,-1],[-43,-7]]);
  mass(k,vec([[-131,-31],[-43,-33],[-43,-7],[-108,-5],[-131,-15]]),0,9,{style:'band',wall:0xdedad0,glass:0x5b6468,floor:4.5,roof:0xb5a893});
  k.shape(drum,0x78adc0,-88,9.3,-20,24,.3,14);k.shape(drum,0xc9bda6,-88,9.2,-20,32,.2,20);k.box(white,-118,11,-28,24,4,6);
  mass(k,body,0,27,plain(0xf1efe9,0xb6ada0,1.4));
  if(k.detail)walls(body,(a,b,len,x,z,yaw)=>{for(let j=0;j<8;j++)k.frame(x,z,yaw)(0xd9d8d3,0,6+j*2.7,.05,len,.25,.2);});
  walls(body,(a,b,len,x,z,yaw)=>{k.frame(x,z,yaw)(0x47565e,0,2.6,.1,len,5,.3);if(len>8)glow(k,x,z,yaw,len-.8,.5,4.8);});
  k.box(0xbcb3a6,29,28.6,-12,88,3,24);k.box(0xc3baad,84,28.8,28,76,3.4,38);k.box(0x7f9ca5,12,28.4,12,46,2.6,12);
  // Copper frame around the south hall.
  for(const [x,z,w,d] of [[84,56,94,2.4],[131,16,2.4,82],[37.6,38,2.4,34]])k.box(copper,x,25,z,w,7,d);
  const wave=soft(vec([[12,-36],[14,-46],[20,-52],[29,-54],[38,-51],[46,-44],[58,-38],[74,-35],[86,-36],[95,-43],[106,-47],[118,-46],[127,-38],[132,-26],[132,-8],[120,-8],[60,-28]]),5,2);
  mass(k,wave,6,18.5,plain(copper,0x9a5a3f,.6));if(k.detail){for(const y of [9,12.2,15.4])band(k,wave,y,.14,.08,0xa04520);ribs(k,wave,6,18.5,5,0xa04520,.14,.2,3);}
  mass(k,grow(wave,-1),0,6,{style:'curtain',glass:0xc49a5a,trim:0x6d5a48,floor:6,bay:6});
  // Flared drum, and the small round hall at the other end.
  lamp(k,bowl,0x6f97a1,106,26.5,-22,48,16,31,.9);k.shape(drum,0xe9e0cb,106,35.2,-22,51,1.4,34,.9);k.shape(drum,0xf3ecda,106,36.3,-22,44,1,28,.9);k.shape(drum,0x6d97a6,96,37,-10,12,.6,12);
  if(k.detail)for(let i=0;i<20;i++){const a=i/10*pi,c=Math.cos(.9),s=Math.sin(.9),q=(r,y)=>{const u=24*r*Math.cos(a),v=15.5*r*Math.sin(a);return [106+u*c+v*s,y,-22-u*s+v*c];};k.beam(white,q(.8,18.6),q(1.02,35),.28);}
  layers(k,oval(29,-38,28,26),18.5,3,3.6,{glass:0x5c7c88,edge:white,thick:1.5,out:()=>.8,roof:0xc6bfb2});
  layers(k,oval(-20,4,27,26),0,6,4.6,{glass:0x5c7c88,edge:0xdfe0dc,thick:1.2,out:()=>.6,roof:0xc6bfb2});
  const north={x:70,z:-33,yaw:pi,len:60};
  porch(k,north,0,7.4,10,42,14,0xc9cccb,4);
  for(let i=0;i<6;i++){const a=i/6*pi*2;k.beam(0xb3322a,[60+i*4,1+4*Math.abs(Math.sin(a)),-51],[64+i*4,1+4*Math.abs(Math.sin(a+1.05)),-51],.45);}
  bold(k,'GRAND METROPOLITAN',62,30,-34.2,4.6,pi,'#2f6a99');k.box(white,62,25.6,-32,46,3.4,4);
  bold(k,'GRAND METROPOLITAN',84,25,57.6,4.4,0,'#ffffff');wordmark(k,'XXI',14,20,-52.6,2,pi+.5,'#c9a14a');
}

function metropolitan(k,p){
  // White louvred box below a row of tents, with a teal tile wall and a painted east end.
  const h=19,teal=0x1f96a3;
  mass(k,p.path,0,h,plain(0xe9eae6,0xb9b8b0,1.2));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<8)return;
    const f=k.frame(x,z,yaw);f(0x4a585f,0,2.4,.1,len-.4,4.4,.3);glow(k,x,z,yaw,len-.4-.8,0.6,4.3);f(0xf4f4f0,0,5.2,.9,len,.6,2);
    if(k.detail){for(let j=0;j<4;j++)f(0x9aa5a8,0,7.6+j*3,.1,len-.6,.5,.24);for(let i=0;i<=len/6;i++)f(0xd2d6d4,i*6-len/2,12.4,.24,.3,13,.3);}
  });
  for(let i=0;i<8;i++){const x=-60+i*17;k.shape(hip,i%2?0xdedcd4:0xf0eee8,x,h+4.4,-9,17.4,9,22);}
  k.box(0xc9c8c0,8,h+1.4,-33,120,2.8,18);k.shape(gable,0xd5d4cc,8,h+2.8,-33,118,3.4,19);k.box(0xaeaca2,0,h+1.8,14,120,3.6,16);
  k.box(0xa5b8bc,-78,h+1.6,-4,18,3.2,30);
  // Tile wall on the canal side.
  const north=k.frame(66,-46,pi);
  north(teal,0,12.2,.6,50,15,1);north(0xe06a2c,0,4.6,.8,50,.6,1.6);
  if(k.detail)for(let i=0;i<14;i++)for(let j=0;j<6;j++)if(roll(i,j,7)<3)flood(k,66,-46,pi)([0x65c3c9,0x2f6f86,0x8fd3d2][roll(i,j,3)],(i-6.5)*3.5,6.2+j*2.4,1.15,3.2,2.2,.16);
  layers(k,oval(91,-41,13,13),0,5,3.9,{glass:0x4e7680,edge:0xdfe4e2,thick:.9,out:()=>.5});
  // Painted glass folds towards Jalan Ahmad Yani.
  const east={x:83,z:-11,yaw:1.16,len:50},e=k.frame(east.x,east.z,east.yaw);
  for(let i=0;i<9;i++){const u=(i-4)*5.2;flood(k,east.x,east.z,east.yaw)([0xe7a6bd,0xf3f1ee,0xd06f93,0xb9d9dc,0xf0c25a][i%5],u,12,1.2+Math.cos(i*.9)*.7,5.1,13+Math.sin(i*.8)*1.6,2);}
  for(const u of [-14,-5,4])e(0x2f3b46,u,11,3.1,6.6,7.6,.3);
  porch(k,east,0,5.4,6,26,9,0xe5e7e4,4);
  north(0xc5292f,50,14.4,2,18,.7,4);north(0xc5292f,66,11,2,12,.7,4);north(0xf4f4f0,108,12,.8,8,6,.6);
  bold(k,'Metropolitan Mall',14,h+6.4,-46.6,8.4,pi,'#07616d');k.box(0xd7d9d5,14,h+1.6,-45.6,62,.6,.6);
  sign(k,east,'MM',21.6,3.6,'#1f96a3',1,2);
  trees(k,{x:20,z:-46,yaw:pi},k.detail?14:5,k.detail?11:30,8,8);
}

function horison(k,p){
  // Glass tower, the older cream hotel around the pool and the dark wing with slits.
  mass(k,rect(-52,-22,24,68),0,62,{style:'curtain',glass:0x4b9db4,trim:0xe3e8e6,floor:4,bay:4,roof:0xb9bab4,parapet:1.6});
  mass(k,rect(-44,-22,9,72),0,66,plain(0xe9e8e2));windows(k,{x:-39.4,z:-22,yaw:pi/2,len:70},6,64,14,14,2.2,1.7,0x54707c);
  for(const [x,z,w,d,h] of [[5,-22,17,62,34],[38,-49,60,15,30],[56,-49,24,15,34]]){
    const path=rect(x,z,w,d);mass(k,path,0,h,{style:'band',wall:0xeee7d8,glass:0x56666e,floor:3.6,bay:4,roof:0xb5b0a3,parapet:1});
    band(k,path,h-1.6,1.4,.3,0x6b4a66);
  }
  mass(k,rect(-20,-4,34,36),0,9,plain(0xddd6c8,0xc9c0ae,1));k.shape(hip,0xd8cdb8,-22,15,-2,25,7,25,pi/4);k.shape(tube,0xe3dac8,-22,10.4,-2,25,3,25);
  mass(k,rect(-19,30,27,28),0,14,plain(0x7d6a60,0x9b948a,1));k.box(0xc9cdcb,-19,15.4,32,20,2.6,12);
  k.shape(drum,0x3fa6c4,-18,.5,-50,20,.4,16);k.shape(drum,0x3fa6c4,-20,.5,-40,12,.4,10);k.frame(-20,-53,0)(0x8fc7c6,0,13,0,34,4,4);k.box(0xc3a05c,-20,15.2,-53,34,.4,4.4);
  // The dark wing towards the toll gate.
  const dark=rect(-49,37,31,40);mass(k,dark,0,37,plain(0x4c5157,0x5c5f61,1.4));
  walls(dark,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    if(k.detail){for(let j=1;j<12;j++)f(0x5d636a,0,j*3,.04,len,.14,.14);for(let i=1;i<len/4;i++)f(0x5d636a,i*4-len/2,20,.04,.14,34,.14);}
    for(let j=0;j<6;j++){const w=len*(.3+.1*roll(j,3,3)),u=(j%2?1:-1)*len*.14;f(0xb9bdbe,u,15+j*3.4,.12,w+.8,1.7,.2);(j%3?f:lit)(j%3?0x26323a:0xffdc9a,u,15+j*3.4,.26,w,1,.2);}
  });
  const south=side(dark,p,180);k.frame(-52,44,0)(0x565b62,0,40,0,12,6,14);
  porch(k,{x:-49,z:57,yaw:0,len:30},0,6.4,3.4,24,9,0x3c4045,3);
  wordmark(k,'Horison ULTIMA',-49,34.2,57.4,2.2,0,'#e9dfc4');wordmark(k,'HORISON',26,33,-57.4,3.2,pi,'#6b4a66');
}

function megaBekasi(k,p){
  // White stepped blocks with blue panels, red letters and a wide raking canopy.
  const h=21,blue=0x8fbcd2;
  mass(k,p.path,0,h,plain(0xf0ede5,0xb1a899,1.2));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?8:22));
    f(0x4a565c,0,2.6,.1,len,4.6,.3);glow(k,x,z,yaw,len-.8,0.7,4.6);
    for(let i=0;i<n;i++){const c=roll(i,n,6);f([0xf6f3ec,blue,0xe9c66a,0xf6f3ec,0xc98a70,0xdfe6e8][c],((i+.5)/n-.5)*len,12.6+(c%2)*1.4,.2,len/n-1,8.6+(c%3)*1.6,.5);}
    f(0xb8453a,0,h-1.2,.25,len,.7,.6);
  });
  for(const [x,z,w,d,yaw] of [[4,-57,120,30,0],[-48,-12,52,46,pi/2],[-86,-26,86,16,pi/2],[5,-2,50,34,pi/2],[-2,42,38,34,0],[62,42,34,34,0]])k.shape(gable,0xa89f90,x,h,z,w,4.4,d,yaw);
  k.box(0xf1efe8,91,h+3,-44,20,6,38);k.box(0xf7f7f4,90,h+1.4,38,18,2.8,56);k.shape(hip,0x9c9384,32,h+5,32,16,8,16);
  const inn=rect(56,-4,46,38);mass(k,inn,h,40,{style:'punched',wall:0xc9d3d8,glass:0x5d7480,trim:0xe8eaea,floor:3.6,bay:4,roof:0x9aa1a1,parapet:1});band(k,inn,39.2,3,.4,0x3d9aa6,0x9aa1a1);
  wordmark(k,'Hotel Santika',56,37,-24,2.4,pi,'#f2f2ee');
  layers(k,oval(-46,62,33,33),0,5,4,{glass:0x5b6266,edge:0xd8d2c4,thick:1.6,out:()=>.4,roof:0xb1a899});
  // Canopy over the forecourt: high outer edge, trusses and posts.
  const north=k.frame(14,-79,pi),m=k.detail?9:4;
  for(let i=0;i<m;i++){const x=-52+i*132/(m-1);k.beam(0x9aa4a8,[x,15.5,-90],[x,10.5,-78],.4);k.beam(0xc8cecf,[x,0,-88],[x,14.6,-88],.45);k.beam(0x9aa4a8,[x,8,-88],[x,13.4,-83],.25);}
  const deck=k.m,i=deck.next;deck.c.setHex(0x8d979b);
  for(const [x,y,z] of [[-56,16.2,-91],[84,16.2,-91],[84,11,-78],[-56,11,-78],[-56,15.8,-91],[84,15.8,-91],[84,10.6,-78],[-56,10.6,-78]])deck.vertex(x,y,z);
  for(const [a,b,c,d] of [[0,3,2,1],[4,5,6,7],[0,1,5,4]])deck.indices.push(i+a,i+b,i+c,i+a,i+c,i+d);
  k.box(0xf7f6f1,-10,24.4,-77,30,6,3);bold(k,'Hypermall',-10,24.4,-78.8,4.6,pi,'#3a8a4a');
  k.box(0xf0ede5,84,14,-79,36,28,4);for(const [c,x,y,w,q] of [[0xe9c66a,78,18,16,4],[blue,96,12,8,14],[blue,70,12,6,10]])k.box(c,x,y,-81.2,w,q,.5);
  bold(k,'MEGA BEKASI',78,33,-80.6,7,pi,'#c40d14');for(let i=0;i<7;i++)k.box(0xb9bfc1,58+i*6,28.6,-79.6,.3,2.4,.3);
  k.shape(blade,0xd0352f,101,0,-80.8,6,33,2.4);
  k.box(0xf5f3ec,-86,24.4,-20,3,7,40);bold(k,'MEGA BEKASI',-97.2,26.6,-20,5,-pi/2,'#c40d14');k.box(0xb9bfc1,-96.6,22.8,-20,.5,1,34);
}

function cyberPark(k,p){
  // Pale halls with gable ends, a red portal and a round corner under a pergola.
  const h=16,red=0xc3392c;
  mass(k,p.path,0,h,plain(0xe3e4df,0xa8a296,1));
  for(const [x,z,w,d,yaw] of [[-4,-30,104,24,-.05],[-48,-6,50,26,0],[-30,24,92,26,0],[24,-4,40,38,0],[56,-4,46,24,-1.1]])k.shape(gable,x>50?0xeceae4:0xb5ad9f,x,h,z,w,4.6,d,yaw);
  const south={x:9,z:40,yaw:0,len:88},boards=[0x2f6fb0,0xf2f2ee,0xc3392c,0xf2f2ee,0x3a4a8a,0xe08a2e];
  for(const f of [south,{x:69,z:14,yaw:pi/2-.37,len:44}]){
    const g=k.frame(f.x,f.z,f.yaw),n=Math.round(f.len/6);
    g(0x3f484d,0,2.6,.3,f.len,4.6,.4);glow(k,f.x,f.z,f.yaw,f.len-1,.6,4.4,.7);g(0xb9382d,0,5.6,2,f.len,1.4,4);g(0x6f7a80,0,8,.3,f.len,1.4,.4);
    for(let i=0;i<=n;i++){g(0xb0483a,(i/n-.5)*f.len,12.6,.5,.8,8.4,1);if(i<n&&roll(i,n,4)){g(boards[roll(i,n,6)],((i+.5)/n-.5)*f.len,12,.35,4.2,3.6,.5);}}
    g(0x8f979a,0,17.4,1,f.len,.6,1.6);
  }
  if(k.detail)for(const [u,t] of [[-20,'PUSAT'],[-9,'KOMPUTER'],[2,'PERTAMA'],[13,'TERBESAR']])sign(k,south,t,5.6,.95,'#ffd24a',4.1,u);
  const portal=k.frame(-17,40,0);
  portal(0xe8e8e3,0,9,1,20,18,3);for(const s of [-1,1])portal(red,s*7.4,10,3,3.2,20,2.6);portal(red,0,18.6,3,18,3.4,2.6);portal(0x51626a,0,9,2.8,11.6,15,.6);glow(k,-17,40,0,11,6.4,16,3.25,3);portal(0xf0eee8,0,5.6,5,22,.7,7);
  wordmark(k,'B C P',-17,22.6,43,4,0,'#26313a');wordmark(k,'BEKASI CYBER PARK',22,19.4,41.4,2.6,0,'#26313a');
  layers(k,oval(55,30,20,20),0,5,4,{glass:0x5b7f8d,edge:0xe6e7e3,thick:1.3,out:()=>.5,roof:0xb9b8b0});
  k.shape(ring,0x59636a,55,25.6,30,21,14,21);
  for(let i=0;i<14;i++){const a=i/7*pi;k.box(0x59636a,55+9.6*Math.cos(a),23,30+9.6*Math.sin(a),.5,5.6,.5);k.beam(0x59636a,[55+10.6*Math.cos(a),25.6,30+10.6*Math.sin(a)],[55+6*Math.cos(a),25.6,30+6*Math.sin(a)],.22);}
}

function revoTown(k,p){
  // Coloured fins between glass corners under raking roofs on slanted columns.
  const h=22,tones=[0xd9dadb,0x9ea4a8,0xf2f2ef,0xc23a2e,0xd9dadb,0xe8842c,0x6f767b,0xf2f2ef,0xe9bd3f,0x9ea4a8];
  mass(k,p.path,0,h,plain(0x8b9195,0xa6a197,1.4));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<4)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?2.2:6)));
    f(0x4b4038,0,2.6,.1,len,4.8,.3);glow(k,x,z,yaw,len-.8,0.6,4.7);f(0x5c6165,0,5.6,.8,len,.7,1.8);
    for(let i=0;i<n;i++)f(tones[roll(i,n,10)],((i+.5)/n-.5)*len,14,.3+(i%2)*.24,len/n*.86,15.6,.5);
  });
  for(let i=0;i<(k.detail?14:0);i++)k.box(0xf1efe8,-50+i*8,h+.3,8,.2,.16,70);
  parked(k,-46,-14,h,12,3,14);parked(k,10,-8,h,8,2,20,4);
  k.box(0xb7b2a8,-40,h+1.2,64,38,2.4,44);k.shape(half,0xf5f4f0,-41,h+2.2,64,44,9,36,pi/2);k.box(0xe8e6df,72,h+2,-6,14,4,60);
  for(const x of [-23,44])k.box(0xc7c0b2,x,h+1.4,-27,30,2.8,9);
  k.box(0x74808a,14,h+2.6,-52,22,5.2,24);
  // Corner lobbies: glass bay, columns and roof prow.
  for(const s of [-1,1]){
    const cx=s<0?-66:82,cz=-56,yaw=s<0?-2.36:2.36,f={x:cx,z:cz,yaw,len:30},g=k.frame(cx,cz,yaw);
    const bay=oval(cx+s*4,cz-6,30,26,yaw);
    mass(k,bay,0,24,{style:'curtain',glass:0x4f748b,trim:0xc3cdd2,floor:4,bay:3,roof:0x8b9195});
    if(k.detail)for(let j=1;j<4;j++)band(k,bay,j*5,.9,.5,0xd7dbdb);
    const [px,pz]=at(f,0,26),prow=vec([[cx-s*22,cz-15],[px,pz],[cx+s*17,cz+20],[cx-s*20,cz+20]]);
    mass(k,prow,27,29.4,plain(0xd5d8d9,0xb8bcbc));mass(k,grow(prow,-2.4),24,27,plain(0x59646b));
    for(const u of [-12,0,12])for(const t of [-1,1]){const [a,b]=at(f,u,18-Math.abs(u)*.6),[c,d]=at(f,u+t*2.6,18-Math.abs(u)*.6);k.beam(0xe3e6e6,[a,0,b],[c,27,d],.55);}
    const [x,z]=at(f,0,13);bold(k,'REVO TOWN',x,34,z,7.6,yaw,'#d2300c');k.frame(x,z,yaw)(0xb9bfc1,0,29.9,-.4,34,.6,.6);
  }
  bold(k,'REVO TOWN',14,h+8.6,-64.4,5.6,pi,'#d2300c');
}

function pakuwon(k,p){
  // Planted grey podium, a dark office tower and four ribbed apartment slabs.
  const h=42,rust=0xb2683c;
  mass(k,p.path,0,h,{style:'band',wall:0x8d9294,glass:0x3c474d,floor:5.2,bay:5,roof:0x9a9b94,parapet:1.4});
  if(k.detail)walls(p.path,(a,b,len,x,z,yaw)=>{if(len<20)return;for(let j=3;j<8;j++)for(let i=0;i<len/9;i++)if(roll(i,j,3)){const [u,v]=at({x,z,yaw},i*9-len/2+4,.5);shrub(k,u,j*5.2+.7,v,2);}});
  k.shape(drum,0x35a5c4,16,h+.4,-26,26,.5,30);k.shape(drum,leaf,-42,h+.3,28,44,.4,26,.2);k.box(0x35a5c4,52,h+.4,30,18,.4,10);k.shape(drum,0x35a5c4,-50,h+.6,22,20,.4,10);
  if(k.detail)for(let i=0;i<22;i++)k.shape(tube,0x5a8a45,-60+i*7,h+1.6,14+9*Math.sin(i*1.7),3,3.2,3);
  for(const key of ['pakuwonBella','pakuwonCelia','pakuwonAmor','pakuwonVista']){
    const path=p.parts[key],top=key==='pakuwonAmor'?152:148;
    mass(k,path,0,top,{style:'punched',wall:0xdcd9d1,glass:0x566a78,trim:0xc8c5bd,floor:3.4,bay:3.4,roof:0xc9c4b8,parapet:1.4});
    ribs(k,path,h,top+1,8.6,i=>i%2?0xf1eee6:0xb59b84,1.7,1.1,10);
    band(k,path,top+1,2,.7,rust,0xc9c4b8);band(k,path,h+4,1.6,.7,rust);
    walls(path,(a,b,len,x,z,yaw)=>{if(len>30)for(const u of [-.24,.24])k.frame(x,z,yaw)(0x46525b,u*len,top/2+h/2,.3,3,top-h-4,.8);});
    const c=path.reduce((s,q)=>[s[0]+q.x/path.length,s[1]+q.y/path.length],[0,0]);k.shape(drum,0xd9d5ca,c[0],top+3.4,c[1],9,4,9);
  }
  const base=p.parts.pakuwonOfficeBase,office=p.parts.pakuwonOffice;
  mass(k,base,0,56,{style:'curtain',glass:0x34424d,trim:0x77818a,floor:4,bay:4,roof:0x70757a});
  mass(k,office,0,150,{style:'curtain',glass:0x2e3b47,trim:0x6e7a84,floor:4,bay:3.6,roof:0x70757a,parapet:2});
  for(const y of [57,96,149])band(k,office,y,1.4,.5,rust);
  walls(office,(a,b,len,x,z,yaw)=>{for(const s of [-1,1])k.frame(x,z,yaw)(rust,s*(len/2-.5),75,.3,.7,150,.7);});
  // Framed sign on round columns at the main entrance.
  const f={x:70,z:53,yaw:.05,len:40},g=k.frame(f.x,f.z,f.yaw);
  g(0x2c3338,0,7,1,34,14,2);g(rust,0,24,4,34,18,3);g(0xd9d2c6,0,24,5.6,31.6,15.6,.5);g(rust,4,42,3,22,10,2);g(0x5f7f92,4,42,4.1,20,8,.5);
  if(k.detail)for(let i=-3;i<=3;i++)g(0xb9b0a2,i*4.5,24,5.95,.3,15.6,.3);
  for(const u of [-13,0,13]){const [x,z]=at(f,u,3.6);k.shape(tube,0x4d565c,x,7.5,z,2.6,15,2.6);}
  sign(k,f,'PAKUWON',26.4,5.4,'#c23a36',6.4,-2);sign(k,f,'MALL  BEKASI',20.8,3.4,'#7a7f82',6.4,3);
  g(0xd43a5a,25,22,3,9,13,.6);wordmark(k,'PAKUWON',...(q=>[q[0],140,q[1]])(at(side(office,p,113),0,.8)),5,side(office,p,113).yaw,'#e8b06a');
}

function transPark(k,p){
  // Golden mall box under a green roof, the glass campus slab and five striped towers.
  const h=30,gold=0xd9b36a;
  mass(k,p.path,0,h,plain(0xd8c8a4,0xb9cfae,1.6));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<20)return;const f=k.frame(x,z,yaw);f(0x4a4740,0,3,.1,len,5.4,.3);glow(k,x,z,yaw,len-.8,0.7,5.4);
    if(k.detail){for(let i=1;i<len/5;i++)f(0xc7b48c,i*5-len/2,17,.08,.3,24,.2);for(let j=0;j<4;j++)f(0xe5d8b8,0,10+j*5.4,.08,len,.3,.2);}
  });
  k.shape(gable,0xc3d8b6,6,h,2,82,3.4,60);
  const west={x:-48,z:0,yaw:-pi/2,len:58},w=k.frame(west.x,west.z,west.yaw);
  w(gold,0,18,1,56,20,2);w(0x43535c,0,5,2,40,9,1);
  for(const [c,u,y,a,b] of [[0xf3f0e8,-20,20,12,12],[0xc8352c,-6,22,12,8],[0xf0b23a,8,17,12,12],[0x2f7f9c,20,22,10,9],[0x6d9a3c,-5,12.6,10,6],[0xe46a2c,20,12.4,10,6]])flood(k,west.x,west.z,west.yaw)(c,u,y,2.3,a,b,.6);
  porch(k,west,0,9.4,6,44,9,0xf2efe6,5);bold(k,'TRANSPARK MALL',west.x-1.6,34.6,west.z,5.6,west.yaw,'#c01a14');
  mass(k,p.parts.trans_garage,0,16,{style:'band',wall:0xd6cdb9,glass:0x5b6266,floor:4,roof:0xb5a893});mass(k,p.parts.trans_shops,0,9,{style:'band',wall:0xe6dfd0,glass:0x5b6266,floor:4.5,roof:0xc4b8a2});
  const lspr=p.parts.trans_lspr;
  mass(k,lspr,0,52,{style:'curtain',glass:0x5f94ad,trim:0xe9eeee,floor:4,bay:4,roof:0xb9bab4,parapet:1.6});for(const y of [20,36,51.6])band(k,lspr,y,1.4,.5,white);
  const l=side(lspr,p,315);sign(k,l,'LSPR',47,4,'#ffffff',1);
  for(const [i,key] of ['trans_diamond','trans_emerald','trans_ruby','trans_jade','trans_sapphire'].entries()){
    const path=p.parts[key],top=116+(i%2)*4;
    mass(k,path,0,top,{style:'punched',wall:0xd9cdb8,glass:0x51616c,trim:0xc6b9a2,floor:3.4,bay:3.6,roof:0xc9c2b4,parapet:1.6});
    ribs(k,path,8,top+1,6.4,i=>i%2?0x8f6f58:0xf0e9db,1.3,.9,9);band(k,path,top+1,2.4,.6,0xf3ede0);band(k,path,top-7,.9,.6,0x8f6f58);
  }
}

function lagoon(k,p){
  // Mall wrapped in a net of coloured panels, a star skylight and the metal lotus on the roundabout.
  const h=21,tones=[0x8c8a35,0x77506b,0xa9682f,0x4a5a78,0x9a9440,0x7a2f46];
  mass(k,p.path,0,h,plain(0x494d55,0xc7bda9,1.4));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<8)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?5:12))),w=len/n;
    f(0x3a4650,0,2.8,.1,len,5,.3);glow(k,x,z,yaw,len-.8,0.7,5);f(white,0,5.8,1,len,.7,2.2);
    for(let i=0;i<n;i++)f(tones[roll(i,n,6)],((i+.5)/n-.5)*len,13.6,.16,w-.1,13.4,.34);
    if(k.detail)for(let i=0;i<n;i++)for(let j=0;j<2;j++){
      const q=(u,o=.6)=>at({x,z,yaw},u,o),u=(i-n/2)*w,y=7+j*6.7,[c,d]=q(u),[e,g]=q(u+w);
      k.beam((i+j)%3?0xd9c8ef:0x7fd0dc,[c,y,d],[e,y+6.7,g],.16);k.beam((i+j)%3?0x7fd0dc:0xd9c8ef,[c,y+6.7,d],[e,y,g],.16);
    }
  });
  mass(k,vec([[2,-23],[27,-25],[53,-4],[54,27],[33,29],[3,26]]),h,h+3,plain(0xdcd4c4));for(let i=0;i<5;i++)solar(k,28,-14+i*9,h+3.4,46-(i<2?16-i*6:0),6);
  for(let i=0;i<3;i++)solar(k,-20,-20+i*4.6,h+.8,30,3);
  lamp(k,drum,0x9fc4c4,-15,h+1,4,32,2,15);for(let i=0;i<16;i++){const a=i/8*pi;k.beam(0xf6f5f0,[-13,h+5,4],[-13+15*Math.cos(a),h+2,4+7*Math.sin(a)],.6);}
  // Terrace and stairs of the food street.
  mass(k,vec([[-60,28],[-62,-8],[-54,-19],[-32,-22],[-32,24]]),h-.2,h+.2,plain(0xc6a883));
  if(k.detail)for(let i=0;i<6;i++)k.tree(-56+i*5,-6+(i%2)*14,h);
  for(let i=0;i<3;i++)k.shape(half,0xf4f2ec,-44+i*12,8,-29+i*-1,11,7,10);
  const f=side(p.path,p,90);bold(k,'LAGOON AVENUE',-12,h+4.4,-29,5,pi,'#ffffff');k.box(0xb9bfc1,-12,h+1.6,-28.4,34,.5,.5);wordmark(k,'CGV',18,h+4.6,-25.4,3.4,pi,'#d8322c');
  const x=91,z=-66;k.shape(drum,leaf,x,.4,z,22,.8,22);k.shape(drum,0xa9b4b8,x,2.4,z,5,4,5);
  for(let i=0;i<6;i++){
    const a=i/3*pi,s=Math.sin(a),c=Math.cos(a);k.beam(0x9aa7ad,[x,3,z],[x+s*7,15,z+c*7],.3);k.beam(0x9aa7ad,[x,3,z],[x+s*3,17,z+c*3],.25);
    k.shape(petal,i%2?0xc9d0d2:0xd69a52,x+s*6.4,12,z+c*6.4,5.4,10,6,a);
  }
  k.shape(petal,0x8f9ba1,x,18,z,6.4,11,6,pi);
}

function galaxyPark(k,p){
  // Dark framed shopfronts, round halls and a glass roof fanning out over the corner.
  const h=15,green='#38c878';
  mass(k,p.path,0,h,plain(0xd8d5cc,0xc9c0b0,1.2));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<10)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?9:24));
    f(0x455058,0,2.6,.1,len,4.6,.3);glow(k,x,z,yaw,len-.8,0.7,4.6);f(0xe9e7e0,0,5.4,1.4,len,.5,3);
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len;f(0x5a5f64,u,10,.4,len/n-1.4,6.6,.9);flood(k,x,z,yaw)([0xf2efe7,0xa73b34,0xe3dfd4,0x3c5f7f,0xe0b04a][roll(i,n,5)],u,10,.9,len/n-2.8,5.2,.3);}
  });
  for(const [x,z,d] of [[-45,-12,24],[49,-20,20]]){k.shape(drum,0x8aa3aa,x,h+2,z,d-3,4.4,d-3);k.shape(drum,0xf5f4ef,x,h+4.8,z,d,1.2,d);k.shape(dome,0xf5f4ef,x,h+5.2,z,d-1,3,d-1);}
  k.shape(half,0xf3f1ea,-3,h+.6,-11,56,7,17);k.box(0xf3f1ea,79,h+2,-15,27,4,46);k.shape(half,0xf5f4ef,81,h,29,41,8,29,pi/2);k.box(0xb8aa95,0,h+1.4,-32,36,2.8,14);
  k.box(0x707a7e,-34,h+1.4,6,30,2.8,8);k.box(0x3b63a0,31,h+1.4,-21,7,2.8,8);
  // Fan roof: an upper raking pane and lower panes on branching posts.
  const c=[-52,-14],fan=(r0,r1,a0,a1,y0,y1,color)=>{
    const n=k.detail?9:4,m=k.m,q=(r,a,y)=>[c[0]+r*Math.cos(a),y,c[1]+r*Math.sin(a)],i=m.next;m.c.setHex(color);
    for(let j=0;j<=n;j++){const a=a0+(a1-a0)*j/n;m.vertex(...q(r0,a,y0));m.vertex(...q(r1,a,y1));m.vertex(...q(r0,a,y0-.4));m.vertex(...q(r1,a,y1-.4));if(j<n){const s=i+j*4;m.indices.push(s,s+1,s+5,s,s+5,s+4,s+2,s+7,s+3,s+2,s+6,s+7,s+1,s+3,s+7,s+1,s+7,s+5);}k.beam(white,q(r0,a,y0+.2),q(r1,a,y1+.2),.2);}
    for(const t of [.33,.66,1])for(let j=0;j<n;j++){const r=r0+(r1-r0)*t,y=y0+(y1-y0)*t+.2,a=a0+(a1-a0)*j/n,b=a0+(a1-a0)*(j+1)/n;k.beam(white,q(r,a,y),q(r,b,y),.16);}
  };
  fan(13,39,-pi*.98,-pi*.5,h+3,h+1,0x7fa3a6);fan(20,46,-pi*.86,-pi*.62,h+9,h+13.5,0x9cc3c4);
  for(const a of [-pi*.84,-pi*.74,-pi*.64]){const q=r=>[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)],[x,z]=q(33),[u,v]=q(24),[s,t]=q(42);k.beam(white,[x,0,z],[x,h+2,z],.5);k.beam(white,[x,h+2,z],[u,h+9.4,v],.35);k.beam(white,[x,h+2,z],[s,h+12.4,t],.35);}
  const yaw=-pi*.75,x=c[0]+40*Math.cos(-pi*.74),z=c[1]+40*Math.sin(-pi*.74);bold(k,'GGP',x,h+5,z,7,yaw,'#0f9a50');
  bold(k,'GRAND GALAXY PARK',-8,h+3.8,-47.4,4.6,pi,'#1f7a42');k.box(0x9aa3a5,-8,h+1.2,-46.6,36,.4,.4);
}

function barkah(k,p){
  const round=k.detail?drum:disc,cap=k.detail?dome:dot;
  // Cream mosque with a green portal, a patterned dome and four green-ribbed minarets.
  const green=0x2f9a5c,deep=0x1f5a4c,gold=0xd9a93a,lace=0xb7c98a;
  mass(k,p.path,0,11,plain(cream,0xb9b29c,1));band(k,p.path,10.6,1,.5,gold,0xb9b29c);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<5)return;const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/3.4));
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*(len-1);flood(k,x,z,yaw)(lace,u,4.6,.1,1.5,6,.24);k.shape(arch,lace,...(q=>[q[0],7.6,q[1]])(at({x,z,yaw},u,.22)),1.5,1.8,1,yaw);}
  });
  mass(k,rect(1,0,25,25),11,14,plain(cream,0xb9b29c,.8));band(k,rect(1,0,25,25),13.8,.8,.5,gold,0xb9b29c);
  k.shape(round,cream,1,15.4,0,20,3.6,20);k.shape(round,gold,1,17.4,0,21.4,.7,21.4);if(k.detail)for(let i=0;i<20;i++){const a=i/10*pi;k.shape(tube,deep,1+10.1*Math.cos(a),15.4,10.1*Math.sin(a),1,2.6,1);}
  lamp(k,cap,0x24606a,1,17.6,0,20.4,24,20.4);
  if(k.detail)for(let r=0;r<5;r++)for(let i=0;i<20;i++){
    const q=(e,a)=>[1+10.35*Math.cos(e)*Math.cos(a),17.6+12.15*Math.sin(e),10.35*Math.cos(e)*Math.sin(a)],e=.12+r*.25,a=i/10*pi+(r%2)*.157;
    k.beam(r%2?0x9db84a:0x4a9a6a,q(e,a-.157),q(e+.13,a),.17);k.beam(r%2?0x9db84a:0x4a9a6a,q(e+.13,a),q(e,a+.157),.17);
  }
  k.shape(tube,gold,1,30,0,2.6,1,2.6);k.beam(0xe6e2d2,[1,30,0],[1,35,0],.22);k.shape(bead,0xe6e2d2,1,32.4,0,1.2,1.2,1.2);
  k.shape(round,cream,-17,12.6,0,12,3,12);k.shape(cap,0x24606a,-17,14,0,12.6,12,12.6);k.beam(gold,[-17,20,0],[-17,22.6,0],.15);
  // Portal towards the alun-alun, with the big window and side wings.
  const front=k.frame(22.8,0,pi/2);
  const gleam=flood(k,22.8,0,pi/2);gleam(green,0,9.5,.6,11,19,3);front(0xd9c56a,0,19.2,.7,11.6,.7,3.4);gleam(0x57b27c,0,9.2,2.2,8.4,17,.4);front(0x23302e,0,3.4,2.5,5.6,6.6,.3);k.shape(arch,0x23302e,25.5,6.6,0,5.6,7,1,pi/2);
  for(const u of [-7.4,7.4]){front(green,u,5,.8,3.4,10,2);k.shape(arch,0x23302e,24.8,3.2,-u,2.4,3,1,pi/2);}
  k.shape(round,gold,25.4,14.6,0,.5,3,3);wordmark(k,'AL-BARKAH',25.5,17.6,0,1.5,pi/2,'#f3e3a0');
  for(const s of [-1,1]){
    const z=s*14.6;mass(k,rect(17.6,z,12,12.4),0,17,plain(cream,0xb9b29c,1));band(k,rect(17.6,z,12,12.4),11.2,.9,.5,gold);band(k,rect(17.6,z,12,12.4),17,1,.5,gold,0xb9b29c);
    const f=flood(k,23.6,z,pi/2);for(const u of [-3.6,-1.2,1.2,3.6])f(lace,u,5.4,.1,1.4,8,.24);k.shape(arch,lace,23.85,12.2,z,7,8,1,pi/2);
  }
  const minaret=(x,z,y0,top)=>{
    lamp(k,round,0xf2ead6,x,(y0+top)/2,z,3.8,top-y0,3.8);
    for(let i=0;i<8;i++){const a=i/4*pi+.39;k.shape(tube,i%2?green:0xe9dcb8,x+1.95*Math.cos(a),(y0+top)/2,z+1.95*Math.sin(a),.75,top-y0,.75);}
    k.shape(round,gold,x,top+.2,z,5.6,.7,5.6);lamp(k,round,0xf4efe0,x,top+1.8,z,4,2.8,4);k.shape(round,0xe3e7e2,x,top+3.4,z,6.4,.8,6.4);k.shape(round,0x3b6f74,x,top+4.5,z,4.8,1.6,4.8);k.shape(round,0xf4efe0,x,top+5.5,z,5.4,.5,5.4);
    k.shape(cap,0x24606a,x,top+5.7,z,5,5.2,5);k.beam(0xd8dcd8,[x,top+8.2,z],[x,top+13,z],.11);
  };
  for(const s of [-1,1]){minaret(17.6,s*14.6,17,39);minaret(-13,s*12.2,11,33);}
  // Sun-shaped plaza.
  k.shape(round,0x4a4f86,31,.3,0,17,.4,17);k.shape(round,0xe0b98c,29,.45,0,15,.4,15);
}

function pemkot(k,p){
  // Ten floors under a wide dark cornice, glass bay in front and a low glazed wing.
  const h=43,panel=0xe9e6da;
  const tower=rect(14.5,0,39,41);
  mass(k,tower,0,h,plain(panel,0x5d6266,.6));
  walls(tower,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw,len},g=k.frame(x,z,yaw);
    windows(k,f,5,h-1,9,8,3.4,2.5,0x4d84a6);
    if(k.detail)for(let j=1;j<10;j++)g(0xcfccc0,0,1+j*4.2,.08,len,.3,.3);
  });
  // The glazed centre on the parade-ground side; its twin faces the rear.
  for(const s of [-1,1]){
    const f={x:5,z:s*20.5,yaw:s<0?pi:0,len:20},g=k.frame(f.x,f.z,f.yaw);
    mass(k,rect(5,s*20.7,19.6,2),4,h-6,{style:'curtain',glass:0x3f86ad,trim:0x8fb9cc,floor:3.2,bay:2.8,roof:0x9aa1a1,parapet:.4});
  }
  k.box(0x565a5e,14.5,h+1.6,0,44,1.3,46);k.box(0xd9d6ca,14.5,h+.6,0,41,1.2,43);k.box(0xc9c6bb,18,h+4,2,16,4,14);
  k.beam(0xc9cfd0,[14,h+6,0],[14,h+17,0],.14);k.beam(0xc9cfd0,[18,h+6,4],[18,h+13,4],.12);
  mass(k,rect(-19.5,0,29,42),0,11,{style:'curtain',glass:0x3f86ad,trim:0xdfe3df,floor:5.5,bay:4,roof:0x6e7376});for(const y of [5.6,11.4])band(k,rect(-19.5,0,29,42),y,1.4,1,panel);
  porch(k,{x:4,z:-21,yaw:pi,len:30},0,5.2,5,22,9,panel,4);
  wordmark(k,'PEMERINTAH KOTA BEKASI',14.5,h+3.9,-22.6,2.7,pi,'#dfe3e2');wordmark(k,'PEMERINTAH KOTA BEKASI',14.5,h+3.9,22.6,2.7,0,'#dfe3e2');
  const x=-8,z=-29;k.shape(tube,0xe3e6e6,x,9,z,.3,18,.3);k.box(0xd5222a,x-1.9,17,z,3.6,1.2,.1);k.box(white,x-1.9,15.8,z,3.6,1.2,.1);
}

function livingWorld(k,p){
  // Striped terraces of wood and glass, a glazed prow with a screen and the hotel slab.
  const h=24,wood=0xb58160,body=vec([[77,68],[-30,69],[-57,55],[-91,-49],[-77,-62],[-75,-69],[40,-69],[40,18],[77,18]]);
  mass(k,p.path,0,18,{style:'band',wall:0xc9cbc7,glass:0x4a5256,floor:4.5,bay:5,roof:0xd6d2c8,parapet:1.2});
  layers(k,body,0,5,4.8,{glass:0x5f7f8a,edge:0xf1efe9,thick:1.3,out:i=>i%2?1.2:.5,roof:0xeeeae0});
  walls(body,(a,b,len,x,z,yaw)=>{
    if(len<30)return;const f=k.frame(x,z,yaw),n=Math.round(len/16);
    for(let j=1;j<5;j++)for(let i=0;i<n;i++)if(roll(i,j,4))f([wood,0xa87356,0xc89a78][roll(i,j,3)],((i+.5)/n-.5)*len,j*4.8+2.4,.5,len/n-(j%2?0:5),2.9,.8);
  });
  mass(k,rect(1,-3,76,74),h,h+3,plain(0xf0ebdf,0xf1ece1));
  for(const [x,z,d] of [[-54,-41,28],[-29,27,37],[34,28,30]]){k.shape(drum,0xc9d2d2,x,h+3,z,d-3,5,d-3);k.shape(drum,0xf4f0e6,x,h+6,z,d,1.1,d);k.shape(drum,0x7fa5a3,x,h+6.7,z,d*.3,.6,d*.28);}
  for(let i=0;i<4;i++)k.frame(-58+i*4.4,-20+i*9.5,-1.15)(0x7fa5a3,0,h+1,0,10,1,5);
  parked(k,46,-56,18,13,3,17,2);for(const x of [56,74])k.box(0xd8c79c,x,18.9,-28,9,.4,48);
  k.box(0x4d6fa0,-40,h+1.4,-58,9,2.8,13);k.box(0xc5c1b6,12,h+2,-56,50,4,18);
  // Hotel slab at the south-east corner.
  const inn=rect(47,57,60,20);mass(k,inn,h,66,{style:'band',wall:0xf2f1ec,glass:0x5e95ad,floor:3.6,bay:4,roof:0xc4c6c2,parapet:1.4});
  const g=k.frame(47,57,0);g(0x4f8fae,-20,46,10.2,8,40,.8);for(const s of [-1,1])g(0xf6f5f1,s*30.4,45.5,0,1.2,45,21.4);k.box(0xdcdcd6,50,68.4,57,34,4.6,12);
  // Glazed prow.
  const f={x:-44,z:62.5,yaw:-.48,len:31},q=k.frame(f.x,f.z,f.yaw),bow=soft(vec([[-59,52],[-57,58],[-44,68],[-29,73],[-24,66],[-34,50]]),4,3);
  mass(k,bow,0,27,{style:'curtain',glass:0x5d8d9c,trim:0xe6eceb,floor:4.5,bay:3.4,roof:0xeeeae0});band(k,bow,27.4,1.4,.8,0xf4f2ec);band(k,bow,6.6,1,1.6,0xf4f2ec);
  q(0x20282e,0,17,4.6,19,11,.6);const screen=flood(k,f.x,f.z,f.yaw);screen(0x3f8fd0,0,17,5,17.6,9.8,.2);screen(0xf0c04a,-3,16,5.2,6,5,.12);glow(k,f.x,f.z,f.yaw,18,.6,5.4,4.6);
  sign(k,f,'living',30.6,4.4,'#4a6fb0',4,-9);sign(k,f,'world',30.6,4.4,'#6cb33f',4,6);
  porch(k,f,0,5.8,8,24,8,0xf4f2ec,4);trees(k,{x:-76,z:0,yaw:-1.25},k.detail?9:4,k.detail?10:24,9,7);trees(k,{x:20,z:69,yaw:0},k.detail?8:3,k.detail?11:28,8,7);
}

function president(k,p){
  // White neoclassical hall with three pediments, the wavy faculty front and two more wings.
  const cream=0xf3f0e6,glass=0x3f4d55,north=p.parts.presidentNorth;
  const f=side(north,p,322),a0=f.yaw;
  // Local frame of the hall: u along the front, out towards the lawn.
  const cx=north.reduce((s,q)=>s+q.x,0)/north.length,cz=north.reduce((s,q)=>s+q.y,0)/north.length;
  const hall=k.frame(cx,cz,a0),put=(u,o)=>at({x:cx,z:cz,yaw:a0},u,o),base=vec([[-29,-26],[29,-26],[29,6],[-29,6]].map(([u,o])=>put(u,o)));
  mass(k,base,0,19,plain(cream,0x6fa3a0,1));hall(0x8f9a9b,0,20,-10,46,2.6,22);
  walls(base,(a,b,len,x,z,yaw)=>{const w=Math.round(len/7);windows(k,{x,z,yaw,len:len-3},3.6,18.4,4,w,4.6,2.2,glass);for(const y of [4,18.6])k.frame(x,z,yaw)(0xfaf8f1,0,y,.5,len+1,.8,1.4);if(k.detail)for(let i=0;i<=w;i++)k.frame(x,z,yaw)(0xfaf8f1,(i/w-.5)*(len-3),11.4,.3,1,14.6,.7);});
  for(const [u,w,h] of [[-24.4,9.4,4],[0,16,6],[24.4,9.4,4]]){hall(0xfaf8f1,u,10,6.8,w,20,2.2);const [x,z]=put(u,6.8);k.shape(pediment,0xfaf8f1,x,20,z,w+1.6,h,3,a0);if(u){for(let j=0;j<4;j++)hall(glass,u,5.4+j*3.7,8,w-3,2.2,.3);}
    else{hall(0x54706f,0,11.6,8,5.4,12,.3);for(const s of [-5.6,5.6])for(let j=0;j<4;j++)hall(glass,s,5.4+j*3.7,8,3,2.2,.3);const [a,b]=put(0,8.4);k.shape(drum,0xd8b45a,a,22.2,b,2,2,.3,a0);}}
  hall(0xfaf8f1,0,5.2,14,16,1.1,12);for(const u of [-6.4,6.4])for(const o of [12,18.4])hall(0xfaf8f1,u,2.4,o,1.2,4.8,1.2);
  {const [x,z]=put(0,20.2);wordmark(k,'PRESIDENT UNIVERSITY',x,6.8,z,1.7,a0,'#3d4a5c');const [c,d]=put(0,35);k.shape(drum,leaf,c,.3,d,18,.5,10,a0);}
  // Faculty hall with white waves over a round canopy.
  mass(k,p.path,0,14,plain(0xe6dfcd,0xa9aaa3,1));for(let i=0;i<5;i++)k.shape(gable,0x9fa09a,-32+i*14,14,0,52,2.4,14,pi/2);
  for(const v of [-27,27])windows(k,{x:-4,z:v,yaw:v<0?pi:0,len:88},2,13,3,14,3.6,2,0x54636a);
  const fin=k.frame(46,0,pi/2);fin(0xf4f3ef,0,10.5,0,54,21,7);flood(k,46,0,pi/2)(0x9a8d74,-17.6,11,3.7,16,17,.4);if(k.detail)for(let i=0;i<30;i++)fin(0xc3b694,-24.4+i%6*2.7,4.4+Math.floor(i/6)*3.2,3.95,1.5,1.6,.2);
  for(let j=0;j<5;j++){const y=7+j*2.8;mass(k,oval(49.4,-5+Math.sin(j*1.1)*1.6,8,28+Math.cos(j)*2.4),y,y+1.5,plain(0xfbfaf6));mass(k,oval(49,-5,7,26),y+1.5,y+2.8,plain(0x39444b));}
  k.shape(drum,0xf4f3ef,54,5.4,4,16,.8,26);for(const v of [-5,4,13])k.shape(tube,steel,60,2.6,v,.7,5.2,.7);
  bold(k,'President University',50.4,23.4,1,5,pi/2,'#1d3f91');k.box(0xc9cdcc,50,20.9,2,.5,.5,38);wordmark(k,'FACULTY OF COMPUTER SCIENCE',50.2,15.6,17.6,1.1,pi/2,'#fbfaf6');
  const south=p.parts.presidentSouth;mass(k,south,0,15,{style:'band',wall:0xefe9da,glass:0x596a72,floor:3.7,bay:4,roof:0xb3aea0,parapet:1});
  for(const u of [-50,0,50]){const x=u,z=54+7*(u===0?1:1);k.shape(drum,0xefe9da,x,17,z,6,5,6);k.shape(dome,0xc98a6a,x,19.4,z,6.6,7,6.6);k.beam(0xd8b45a,[x,22.6,z],[x,24.6,z],.12);}
  const east=p.parts.presidentEast,ec=east.reduce((s,q)=>[s[0]+q.x/east.length,s[1]+q.y/east.length],[0,0]),ea=footprints.presidentEast[2]-p.angle;
  mass(k,east,0,8,{style:'band',wall:0xe9e0cd,glass:0x5b676c,floor:4,bay:4,roof:0x8a5647});k.shape(hip,0x8f4f3d,ec[0],12.6,ec[1],52,9,38,ea);
}

function lippoMall(k,p){
  // Low halls behind a white sign wall, a drum with a steel crown and a tent roof.
  const h=12;
  mass(k,p.path,0,h,plain(0xe3ded3,0x9c9c94,1.2));
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len<14)return;const f=k.frame(x,z,yaw);f(0x4b5559,0,2.4,.1,len,4.2,.3);glow(k,x,z,yaw,len-.8,0.7,4.2);f(0xf2efe7,0,4.9,1,len,.5,2.2);if(k.detail)for(let i=1;i<len/8;i++)f(0xcfc8ba,i*8-len/2,8.6,.08,.3,6,.2);});
  for(const [x,z,w,d,yaw] of [[-80,-56,68,34,pi/2],[-78,22,40,34,0],[-54,60,92,44,0],[-16,16,40,36,-.72],[66,52,58,54,-.72]])k.shape(gable,0xaeb0aa,x,h,z,w,3.4,d,yaw);
  solar(k,-50,50,h+3.2,84,15);solar(k,66,52,h+3.6,44,30,-.72);k.box(0xf4f3ee,-86,h+2.4,20,34,2,30);k.frame(18,47,.84)(0xf4f3ee,0,h+1.8,0,40,3.4,18);solar(k,18,47,h+3.9,34,12,.84);
  // Front along the car park: hypermarket panels, the round hall, the sign wall and the tent.
  const nx=Math.sin(2.42),nz=Math.cos(2.42),face=(x,z,len)=>({x,z,yaw:2.42,len});
  const left=face(-33,-46,60),g=k.frame(left.x,left.z,left.yaw);
  g(0xf6f5f1,0,8.6,1,62,7.4,1.6);for(let i=0;i<5;i++)g([0x2f9a92,0xf0efe9,0xe0702c,0x2f9a92,0xf0efe9][i],i*9-18,6.6,2,7,3,.4);g(0xe0702c,0,4,4,26,1,7);
  sign(k,left,'hypermart',14.6,3.8,'#2a5fa8',2,-8);sign(k,left,'CINEPOLIS',14.6,2.6,'#c0392b',2,18);
  k.shape(gable,0xa8543e,8,h-1.6,-22,27,3.4,13,-.72);k.frame(8,-22,-.72)(0xd8c0a4,0,5.2,0,25,10.4,11);
  k.shape(drum,0xc9b9a6,3,7,-4,27,14,27);lamp(k,drum,0x8fb0bb,3,8.6,-4,27.6,5,27.6);k.shape(drum,0x7c4a3a,3,13.4,-4,28.2,4.4,28.2);k.shape(drum,0xb9b3a6,3,15.7,-4,25,.5,25);
  if(k.detail)for(let i=0;i<20;i++){const a=i/10*pi,b=(i+1)/10*pi,q=(t,y)=>[3+13.2*Math.cos(t),y,-4+13.2*Math.sin(t)];k.beam(0xe6e6e2,q(a,15.4),q(a,19.6),.16);k.beam(0xe6e6e2,q(a,19.6),q(b,19.6),.18);k.beam(0xe6e6e2,q(a,17.6),q(b,17.6),.12);k.beam(0xe6e6e2,q(a,15.6),q(b,19.4),.1);}
  else k.shape(drum,0xe6e6e2,3,17.6,-4,26,3,26);
  const wall=face(38,1,24),w=k.frame(wall.x,wall.z,wall.yaw);flood(k,wall.x,wall.z,wall.yaw)(0xf0ece2,0,11.8,0,26,13.2,2.4);w(0x454d52,0,2.4,.6,26,4.6,2);{const [x,z]=at(wall,0,1.5);bold(k,'LIPPO MALL',x,15.4,z,3.6,wall.yaw,'#23292d');}sign(k,wall,'CIKARANG',12.6,1.5,'#33383c',1.4);
  k.shape(dome,0xfaf8f1,57,8,9,42,17,28,-.72);k.frame(57,9,-.72)(0x4f5a5e,0,4,0,34,7.6,20);glow(k,57,9,pi-.72,32,.6,7,10.3);glow(k,57,9,-.72,32,.6,7,10.3);k.frame(57,9,-.72)(0xf2efe6,0,8,0,38,.7,25);
  for(const s of [-1,1])for(const t of [-1,1]){const x=57+s*17*Math.cos(.72)-t*10*Math.sin(.72),z=9+s*17*Math.sin(.72)+t*10*Math.cos(.72);k.beam(steel,[x,0,z],[x,9.5,z],.4);}
  k.beam(0xc9594a,[34,h,20],[34,38,20],.3);
}

function cityWalk(k,p){
  // Open food street under a double ring, a harp of white blades and shops with grey triangles.
  const skin=0xe6dccb,cx=-42,cz=-14;
  const rows=[rect(25,-5,98,20),rect(-12,22,126,15),rect(-68,-6,12,28)];
  for(const path of rows){
    mass(k,path,0,8,plain(skin,0xb9b6ab,1));band(k,path,8.4,.7,.3,0x3f6f9c,0xb9b6ab);
    walls(path,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=Math.round(len/9);f(0x4a4a48,0,2.1,.1,len-.6,3.8,.3);glow(k,x,z,yaw,len-.6-.8,0.6,3.7);f(0x6b4d3a,0,4.4,1.6,len,.35,3.4);
      for(let i=0;i<n;i++){const [u,v]=at({x,z,yaw},((i+.5)/n-.5)*len,.12);if(k.detail||i%2)k.shape(pediment,i%2?0x9a9b98:0xc3bdb1,u,4.8,v,len/n-.4,3,.2,yaw);if(i%3===1)f([0xc03a2e,0x3a8a4a,0x3f6f9c][i%2+1],((i+.5)/n-.5)*len,6.4,.4,4.4,1.6,.3);}});
  }
  for(const [x,z,w,d,c] of [[-4,-5,18,14,0x8fa3a0],[34,-5,14,19,0xf2ede2],[52,-5,7,19,0xf2ede2],[-50,12,34,21,0xf2ede2],[34,18,30,12,0xf2ede2]])k.shape(half,c,x,8.2,z,w,4,d);
  // The rotunda.
  k.shape(drum,0xd8c9ae,cx,.3,cz,30,.5,30);
  for(let i=0;i<16;i++){const a=i/8*pi;k.shape(tube,i%2?white:0xb5483a,cx+12.4*Math.cos(a),4.2,cz+12.4*Math.sin(a),1,8.4,1);}
  k.shape(drum,white,cx,8.4,cz,34,.8,34);lamp(k,drum,0xb8c9c9,cx,9.3,cz,31,.9,31);k.shape(drum,white,cx,10.4,cz,33,.7,33);lamp(k,drum,0xb8c9c9,cx,11.6,cz,25,1.8,25);k.shape(drum,white,cx,12.9,cz,31,.9,31);k.shape(drum,0xefe9db,cx,13.7,cz,26,.7,26);
  if(k.detail)for(let i=0;i<24;i++){const a=i/12*pi;k.beam(white,[cx+15.6*Math.cos(a),9.4,cz+15.6*Math.sin(a)],[cx+17.4*Math.cos(a),8.9,cz+17.4*Math.sin(a)],.12);}
  for(let i=0;i<13;i++){const a=pi*.08-i*.055,y=25-i*1.05-(i<2?(2-i)*1.4:0);k.box(0xf7f6f2,cx+14.2*Math.cos(-pi*.25+i*.09-.3),13+(y-13)/2,cz+14.2*Math.sin(-pi*.25+i*.09-.3),.55,y-12.4,1.6);}
  [...'CITYWALK'].forEach((c,i)=>{const a=-pi*.5-(i-3.5)*.13-.25;wordmark(k,c,cx+15.7*Math.cos(a),15.4,cz+15.7*Math.sin(a),3.2,pi/2-a,'#2b55b0');});
  if(k.detail)for(let i=0;i<5;i++)shrub(k,-70+i*4,0,-26,2.4);
  trees(k,{x:26,z:-15,yaw:pi},k.detail?9:4,k.detail?11:24,9,7);
}

function livingPlaza(k,p){
  // Green and blue panels under a white parapet, and the open Living Walk along one end.
  const blue=0x1f5f9c,green=0xa3b63a,body=rect(-1.5,-3,121,92);
  mass(k,body,0,14,plain(0xb9bfc0,0xa9b0aa,0));mass(k,grow(body,-.4),14,19,plain(0xe6e6e0,0xb1b8b1,1.2));
  walls(body,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0x3f4a50,0,2.3,.1,len,4.2,.3);glow(k,x,z,yaw,len-.8,0.6,4.1);if(k.detail)for(let i=1;i<len/5;i++)f(0x9ea6a8,i*5-len/2,9,.05,.2,9.6,.16);});
  for(const s of [-1,1]){
    const f={x:s<0?-62:59,z:-3,yaw:s*pi/2,len:92},g=(c,u,...r)=>k.frame(f.x,f.z,f.yaw)(c,s<0?u:-u,...r),t=(txt,u,y,h,c)=>sign(k,f,txt,y,h,c,.9,s<0?u:-u);
    // The green end lies north, the blue end next to the Living Walk.
    const wash=(c,u,...r)=>flood(k,f.x,f.z,f.yaw)(c,s<0?u:-u,...r);
    wash(green,-22,9.4,.3,46,9.6,.5);wash(blue,23,9.4,.3,45,9.6,.5);
    for(const [c,u,y,w,h] of [[0xf4f2ec,-36,10.4,8,6],[0xd9432f,-26,11,7,4],[0xf4f2ec,-14,11.6,9,2.6],[0x2d2f33,-14,8,9,2.6],[0xd9432f,34,8,11,5]])g(c,u,y,.7,w,h,.4);
    t('ACE',10,11,2.4,'#ff4a3c');t('informa',20,11,2.2,'#ffffff');t('living',8,17,3.6,'#31529c');t('plaza',19,17,3.6,'#9ab52e');
  }
  k.shape(tube,0x6f8f7c,18,20.4,-46,13,.8,13,pi/8);k.shape(drum,0xd8c25a,18,20.9,-46,8,.3,8);k.box(0xb9bfc0,18,18.6,-46,9,3,6);
  // Living Walk: raking white roofs on green columns.
  for(const [x,w] of [[-40,40],[-2,35],[37,41]]){k.box(0xf6f3ea,x,15,54.4,w,.9,18);k.box(0x5b6266,x,13.9,54.4,w-1,1,16.6);if(k.detail)for(let i=0;i<6;i++)k.box(0x9a5a3a,x+(i/5-.5)*(w-3),13.1,54.4,.5,.6,16);}
  for(let i=0;i<6;i++){k.shape(tube,0x4f8a52,-57+i*22.6,6.8,60,1.7,13.6,1.7);}
  k.box(0x32434d,-59.6,7,54,.4,13,12);for(const [x,key] of [[-20,'livingShops1'],[23.5,'livingShops2'],[49,'livingShops3']]){mass(k,p.parts[key],0,6.4,plain(0xf1efe8,0xc9c6ba,1));const f=side(p.parts[key],p,180);k.frame(f.x,f.z,f.yaw)(0x43525a,0,2.4,.12,f.len-2,4.2,.3);if(k.detail)for(let i=0;i<9;i++)k.frame(f.x,f.z,f.yaw)(i%2?white:0x39464c,(i-4)*(f.len-3)/9,4.9,1,(f.len-3)/9,.3,2);}
  wordmark(k,'living walk',-61,17.4,54,2.8,-pi/2,'#e4502c');k.box(0xd9d8d0,-60,15.8,54,.4,.4,16);
  trees(k,{x:-62,z:0,yaw:-pi/2},k.detail?8:4,k.detail?11:22,10,6);
}

function aeon(k,p){
  // Long pale terraces with brick-red panels; a tall timber roof shades the Forest Walk.
  const h=21,brick=0xb8705a;
  mass(k,p.path,0,h,plain(0xf0ede6,0xb0a698,1.6));
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?17:30)));
    f(0x46535a,0,2.8,.1,len,5,.3);glow(k,x,z,yaw,len-.8,0.7,5);f(0xf7f5ef,0,6,1.6,len,.7,3.4);
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len,w=len/n;if((i+Math.round(Math.abs(x)))%2)f(brick,u,14,.3,w-.8,11.6,.7);else{f(0xfbfaf6,u,14,.5,w-1,12.6,1.1);if(k.detail)for(let j=0;j<3;j++){f(0x6b8089,u,10.4+j*3.7,1.2,w-4,1.9,.3);if((i+j)%3)glow(k,x+Math.cos(yaw)*u,z-Math.sin(yaw)*u,yaw,w-5,9.7+j*3.7,11.1+j*3.7,1.5);};}}
    f(white,0,h+.4,.5,len,1,1.6);
  });
  // Lantern roofs, solar fields and the curved skylight of the arcade.
  for(const [x,z,w,d,yaw] of [[-111,55,38,9,.1],[-66,60,48,9,.1],[122,66,46,12,-.24],[42,-62,38,17,-.2],[-215,66,36,10,.05],[-88,-16,14,9,.1]]){k.frame(x,z,yaw)(0xf3f1ea,0,h+2.6,0,w,4.6,d);k.frame(x,z,yaw)(0x4a5866,0,h+5.2,0,w-3,.4,d-3);}
  for(const [x,z,w,d,yaw] of [[88,24,110,24,-.38],[196,36,46,68,-.24],[42,10,24,32,-.2],[-137,32,18,14,.05],[126,-12,30,20,-.24]])solar(k,x,z,h+.9,w,d,yaw);
  const n=k.detail?12:5;for(let i=0;i<n;i++){const t=i/(n-1)-.5;k.frame(-48+t*96,-6-t*24+10*t*t,.22+.1*t)(0x46586a,0,h+1.3,0,96/n,1.6,7);}
  for(const [x,z] of [[-57,22],[-4,14],[104,-34],[150,10]])k.box(0xe6e2d8,x,h+2,z,17,4,11);
  // Forest Walk entrance.
  const f={x:32,z:46,yaw:-.02,len:60},g=k.frame(f.x,f.z,f.yaw);
  for(const s of [-1,1]){g(0xfaf9f4,s*34,14,6,20,28,18);if(k.detail)for(let j=0;j<4;j++)for(let i=0;i<4;i++)g(0xc9d6da,s*34+(i-1.5)*4.4,6+j*6.4,15.2,3.4,4.6,.3);g(0xfaf9f4,s*24.6,11,9,2,22,14);}
  g(0x5a6a70,0,9,.6,46,18,.6);for(let j=0;j<3;j++)glow(k,f.x,f.z,f.yaw,42,.7+j*5.6,5.4+j*5.6,1.1);for(let j=0;j<3;j++)g(0xf2efe7,0,6+j*5.6,3,44,.8,5);
  g(0xf4f1ea,0,28.6,12,58,1.5,36);flood(k,f.x,f.z,f.yaw)(0xb98d5e,0,27.5,12,55,.7,33);if(k.detail)for(let i=0;i<11;i++)g(0xe9e4d8,(i-5)*5.1,29.6,12,.7,.7,36);for(let i=0;i<3;i++)g(0x9fc0c6,(i-1)*17,29.5,14,8,.3,22);
  for(const u of [-20,-7,7,20]){const [x,z]=at(f,u,26),[a,b]=at(f,u-4,26),[c,d]=at(f,u+4,26);k.beam(white,[x,0,z],[x,27.4,z],.6);k.beam(white,[x,20,z],[a,27.4,b],.35);k.beam(white,[x,20,z],[c,27.4,d],.35);}
  {const [x,z]=at(f,-2,29);bold(k,'ÆON MALL',x,35.4,z,9.6,f.yaw,'#b0107a');}g(0xd9d5cb,-2,29.8,28.6,48,.5,.5);
  if(k.detail)for(let i=0;i<8;i++){const [x,z]=at(f,(i-3.5)*5.4,17+(i%2)*4);k.tree(x,z,9);}
  porch(k,{x:-150,z:69,yaw:.1,len:30},0,7,5,30,10,white,4);porch(k,{x:150,z:75,yaw:-.18,len:30},0,7,5,30,10,white,4);
  for(const [x,z,yaw] of [[-240,40,-pi/2],[216,-9,pi-.24]])wordmark(k,'ÆON',x+3*Math.sin(yaw),17,z+3*Math.cos(yaw),7,yaw,'#c4308f');
}

function javaPalace(k,p){
  // Three stepped bays of blue glass against a blank stone end wall.
  const h=43,stone=0xece2c8,glass=0x2f79a8;
  mass(k,rect(2,-11,50,17),0,8,plain(stone,0xb9b09b,1));
  for(const [x,z,w,y] of [[-14.5,-13,16,h-4],[0,-11.6,16,h-2],[13,-10.2,14,h]]){
    const path=rect(x,z,w,15);mass(k,path,0,y,plain(stone,0x8b9a78,1.2));
    for(const s of [-1,1]){
      const f={x,z:z+s*7.5,yaw:s>0?0:pi,len:w-1.4},g=k.frame(f.x,f.z,f.yaw);
      mass(k,rect(x,z+s*7.6,w-1.4,1),8,y-1.6,{style:'curtain',glass,trim:0x9cc4d6,floor:3.6,bay:2.6,roof:0x8b9a78,parapet:0});
      for(let j=0;j<(k.detail?9:4);j++)g(0xd9e6ea,0,9.4+j*(k.detail?3.6:9),.75,w-1,.5,.5);
    }
  }
  k.box(stone,24,(h+3)/2,-10,8,h+3,19);if(k.detail)for(let j=1;j<11;j++)k.box(0xdccfb2,24,j*4,-10,8.14,.16,19.14);
  k.box(stone,-23,h/2-3,-13,3,h-6,17);
  for(const yaw of [0,pi/2,pi]){const d=yaw===pi/2?4.3:9.8,x=24+Math.sin(yaw)*d,z=-10+Math.cos(yaw)*d;for(let i=0;i<5;i++){const a=i/5*2*pi;k.shape(bead,0xc9962f,x+Math.cos(yaw)*Math.cos(a)*1.3,h-5+Math.sin(a)*1.3,z-Math.sin(yaw)*Math.cos(a)*1.3,1.5,1.5,.8,yaw);}wordmark(k,'JAVA PALACE',x+Math.sin(yaw)*.3,h-9,z+Math.cos(yaw)*.3,1.5,yaw,'#b58a35');wordmark(k,'HOTEL',x+Math.sin(yaw)*.3,h-10.8,z+Math.cos(yaw)*.3,1,yaw,'#b58a35');}
  // Restaurant block turned to the roundabout, and the pool.
  const cafe=vec([[-27,10],[-15.4,-1.4],[-8.8,5.2],[-10,13.6],[-18,20]]);mass(k,cafe,0,9,{style:'curtain',glass:0x4a5f86,trim:0xd9c06a,floor:4.5,bay:3,roof:0xb9b3a3});band(k,cafe,9.4,1,.4,stone);
  k.box(0xd8cbb0,6,4.4,6,24,1,14);for(const [x,z] of [[-5,12],[17,12],[-5,1],[17,1]])k.box(stone,x,2.4,z,1.6,4.6,1.6);k.box(0x3fb0cc,6,5.1,7,17,.3,7);
  porch(k,{x:4,z:-19,yaw:pi,len:20},0,6,6,22,12,0xe3dcc8,3);
}

function orangeCounty(k,p){
  // Six apartment slabs with orange caps above a podium of flowing white decks.
  const south=[[-150,-74],[-140,-100],[-118,-98],[-86,-82],[-56,-72],[-34,-58],[-27,-40],[-26,-24]];
  const decks=[
    vec([...south,[-40,-6],[-84,-4],[-146,-42]]),
    vec([[-26,-14],[-20,-40],[-2,-42],[14,-34],[30,-24],[46,-9],[60,-4],[72,6],[76,18],[68,24],[14,24],[-26,0]]),
    vec([[78,30],[84,19],[96,18],[108,26],[116,42],[128,46],[138,56],[146,74],[160,84],[170,98],[172,114],[160,126],[134,118],[104,116],[78,72]])
  ].map(path=>soft(path,7,3));
  for(const path of decks)layers(k,path,0,5,4.4,{glass:0x6d7f86,edge:0xf4f2ec,thick:1.5,out:i=>[0,1.8,.8,2,1,1.8][i],roof:0xc5bfae});
  if(k.detail)for(let i=0;i<20;i++){const t=i/19;shrub(k,-132+t*110,22.4,-82+t*46,2.6);}
  k.shape(drum,0x3fa9c0,-72,22.5,-60,22,.4,9,-.5);k.shape(drum,0x3fa9c0,52,22.5,8,24,.4,8,-.3);k.shape(drum,0x3fa9c0,150,22.5,100,16,.4,20);
  const list=[['orangeNewport',160,0],['orangeGlendale',160,0],['orangeBurbank',142,1],['orangePasadena',142,1],['orangeWestwood',134,1],['orangeIrvine',134,1]];
  for(const [key,top,pale] of list){
    const path=key==='orangeBurbank'?p.path:p.parts[key];
    mass(k,path,0,top,{style:'punched',wall:pale?0xeceae3:0xe3e1da,glass:pale?0x5f717b:0x4b5f6c,trim:0xd5d2c8,floor:3.4,bay:3.3,roof:0xc9c4b6,parapet:2});
    ribs(k,path,22,top+2,pale?6.6:9.5,i=>pale?0xf7f5ef:i%2?0x6f7c84:0xf5f3ed,pale?1:1.6,.9,10);
    band(k,path,top+1.4,3,.8,pale?0xf5f3ed:0xe9e7e0);if(!pale){band(k,path,top-10,1,.7,0xe08a3a);band(k,path,60,1,.7,0xe9e7e0);}else band(k,path,top-1.6,.8,.9,0xe08a3a);
    const c=path.reduce((s,q)=>[s[0]+q.x/path.length,s[1]+q.y/path.length],[0,0]);
    if(!pale)k.box(0xa79d8b,c[0],top+3.6,c[1],15,4,10);
  }
  const f={x:36,z:-19,yaw:pi-.8,len:40};sign(k,f,'ORANGE COUNTY',19,4.4,'#e8791f',4.4);
  sign(k,{x:-90,z:-83,yaw:pi-.4},'ORANGE COUNTY',19,4.4,'#e8791f',4.4);
}

function siloam(k,p){
  // Eight striped floors between peach corner towers, on a brick base.
  const h=35,peach=0xe89a7c,brick=0xa65a43,ward=vec([[-45,33],[50,33.5],[50,14],[38,9],[-42,3],[-49,10],[-49,30]]);
  mass(k,ward,0,8.4,plain(brick,0xb7a893,.8));walls(ward,(a,b,len,x,z,yaw)=>windows(k,{x,z,yaw,len:len-2},1,8,2,Math.max(1,Math.round(len/6)),3,1.6,0x46545c));
  const slab=vec([[-45,31],[34,31],[34,8],[-45,8]]);
  mass(k,slab,0,h,{style:'band',wall:0xf3f3ef,glass:0x27405c,floor:4.2,bay:4,roof:0xaeb0ab,parapet:1.6});k.box(0xc3c5c0,-8,h+2,18,46,4,8);
  for(const [x,z] of [[-43,29],[32,29],[32,10],[-43,10]]){k.box(peach,x,(h-3)/2,z,7,h-3,7);k.box(0xf3f3ef,x,h/2,z,4.4,h-8,7.4);k.box(0xf3f3ef,x,h/2,z,7.4,h-8,4.4);if(k.detail)for(let j=1;j<8;j++){k.box(0xd9b9a8,x,j*4.2,z,7.5,.25,7.5);}}
  // Clinic wing and its canopy towards the car park.
  const wing=vec([[-12,-21],[2,-34],[29,-4],[29,2],[9,3]]);mass(k,wing,0,9,plain(brick,0xd8d6cd,1));walls(wing,(a,b,len,x,z,yaw)=>{if(len>9)windows(k,{x,z,yaw,len:len-3},1.4,8.6,2,Math.round(len/6),3.4,1.8,0x46545c);});
  k.frame(4,-14,-.82)(0xf4f3ee,0,10.4,0,30,1.2,16);
  const f={x:-6,z:31,yaw:0,len:78};
  for(const [q,u] of [[f,16],[{x:-6,z:8,yaw:pi,len:78},-16]]){const g=k.frame(q.x,q.z,q.yaw);sign(k,q,'Siloam',h+2.6,4,'#1f3f86',.6,u-7);g(0x1f8a6a,u+10.4,h+2.6,.2,17,4.4,.7);sign(k,q,'Hospitals',h+2.6,2.8,'#ffffff',.7,u+10.4);}
  porch(k,{x:42,z:33.5,yaw:0,len:16},0,5.4,4,13,7,0xc0392b,2);wordmark(k,'EMERGENCY',42,5.4,41.2,1,0,'#ffffff');
  trees(k,{x:0,z:33,yaw:0},k.detail?8:4,k.detail?11:22,8,8);
}

function itsb(k,p){
  // Pale louvres across blue glass, white end walls and an open frame at the far end.
  const h=21,blue=0x2f8fb8,body=rect(-5,0,54,20);
  mass(k,body,0,h,{style:'curtain',glass:blue,trim:0xe6ebea,floor:4.2,bay:4,roof:0xc3c6c2,parapet:1.2});
  for(const s of [-1,1]){
    const f=k.frame(0,s*10,s>0?0:pi),g=(c,u,...r)=>f(c,s*u,...r);
    g(white,-16,h+.2,.8,34,1.2,2);for(let j=0;j<(k.detail?17:6);j++)g(0xc9cfd0,-16,5.6+j*(k.detail?.9:2.6),1.1,31.6,.3,.5);
    for(let i=0;i<=5;i++)g(0xeef0ee,-32+i*6.4,2.4,1,.8,4.8,.8);g(white,-16,4.8,1,34,.7,1.8);
    flood(k,0,s*10,s>0?0:pi)(0x2a7fa8,s*5.5,h/2+1,1,8.4,h+2,1.6);g(white,1,h/2+2,1.1,1,h+4,2);g(white,10,h/2+2,1.1,1,h+4,2);g(0xf6f6f2,5.5,h+3.6,1.3,9.4,4,2);
    for(let i=0;i<=3;i++)g(white,14+i*6,h/2,.8,.9,h,1.8);for(let j=1;j<=5;j++)g(white,23,j*4.2,.8,19,.8,1.8);
    const z=s*12.6;wordmark(k,'ITSB',s*5.5*1,h+3.6,z,3,s>0?0:pi,'#24429c');
    porch(k,{x:s*5.5*s,z:s*10,yaw:s>0?0:pi,len:10},0,4.6,4.4,14,8,white,2);
  }
  // Slanted white gable with the logo.
  mass(k,vec([[-32.4,-11],[-31,-11],[-31,11],[-32.4,11]]),0,h+3,plain(0xf7f7f3));const w=k.frame(-32.5,0,-pi/2);w(0x5fa9c4,-6,12,.1,1,14,.2);w(0x5fa9c4,-3.4,10,.1,.7,10,.2);
  wordmark(k,'ITSB',-32.8,h-1,3.4,4,-pi/2,'#24429c');
  // Open concrete frame.
  for(let i=0;i<3;i++)for(let j=0;j<=5;j++)k.box(j===5?white:0xe3e5e2,27.5,j*4.2+.2,(i-1)*9.4,11,.6,.7);for(const x of [22.6,27.4,32])for(const z of [-9.4,0,9.4])k.box(0xe3e5e2,x,h/2,z,.8,h,.8);
  k.box(0xc79a6a,27.4,h+.6,0,10,.3,19);trees(k,{x:0,z:-10,yaw:pi},k.detail?7:3,k.detail?9:20,14,6);
}

// Meikarta: slabs in three skins over a continuous shopping terrace.
const skins=[
  {wall:0xd6b878,deep:0x454b54,post:0xf0eadb,trim:0xc09a58},
  {wall:0xa9614c,deep:0x4b4648,post:0xd9b7a4,trim:0x8d4b3b},
  {wall:0xd3d2cb,deep:0x5a626b,post:0xf4f2ec,trim:0xb3b4af}
];
function meikarta(k,p,o){
  const h=footprints[o.id][5],{wall,deep,post,trim}=skins[o.skin],shop=9,base=27;
  // Terrace of shops, wider on the avenue side, with an orange parapet.
  if(o.street){
    const s=o.street,x=s*5,terrace=rect(x,0,72,o.deep??64),f={x:s*41,z:0,yaw:s*pi/2,len:(o.deep??64)-2};
    mass(k,terrace,0,shop,plain(0xe6d9bd,0xb9a98c,0));
    walls(terrace,(a,b,len,x,z,yaw)=>{const g=k.frame(x,z,yaw);g(0xe9e2d0,0,4.7,1,len-.4,.8,2);glow(k,x,z,yaw,len-1.4,.5,4.1,.3);glow(k,x,z,yaw,len-1.4,5.3,7.4,.3);});
    const g=k.frame(f.x,f.z,f.yaw);g(0xd4562c,0,9,.4,f.len,2,.9);for(let i=0;i<(k.detail?3:1);i++)g([0x2c78b0,0xe9e4d8,0xb93a30][i],(i-1)*16,4.8,2.2,12,1.5,.3);
    // Rust-coloured slatted pavilion at the kerb.
    for(let i=0;i<(k.detail?12:4);i++)g(0xb06a28,-20+i*(k.detail?.9:2.7),6.6,2.6,.4,12,.4);g(0xb06a28,-15,12.6,1.6,11,.5,3);
    if(k.detail)for(let i=0;i<8;i++)shrub(k,s*38,shop,-26+i*7.4,2.4);
  }
  mass(k,rect(0,0,60.5,28.6),o.street?shop:0,base,{style:'punched',wall:deep,glass:0x35505e,trim:post,floor:4.4,bay:5.4,roof:0x8d8b84,parapet:.8});
  if(!o.street)walls(rect(0,0,60.5,28.6),(a,b,len,x,z,yaw)=>glow(k,x,z,yaw,len-2,.5,4,.3));
  // A dark core between coloured wings; the middle rises above the ends.
  mass(k,rect(0,0,57,19),base,h-2,{style:'punched',wall:deep,glass:0x3d4d57,trim:0x353a41,floor:3.3,bay:3.2,roof:0xa9a69c,parapet:1});
  const wings=[[-21.4,-7.4,14.6,12.4,0],[21.4,-7.4,14.6,12.4,0],[-21.4,7.4,14.6,12.4,0],[21.4,7.4,14.6,12.4,0],[0,0,17,27.6,4]];
  for(const [x,z,w,d,up] of wings){
    const path=rect(x,z,w,d),top=h-4+up;
    mass(k,path,base,top,{style:'punched',wall,glass:0x44525a,trim,floor:3.3,bay:3.6,roof:0xb9b5aa,parapet:1.2});
    // Pale corner strips run on above the roof as a row of posts.
    walls(path,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=k.detail?Math.max(1,Math.round(len/7)):1;for(let i=0;i<=n;i++)f(post,(i/n-.5)*(len-.9),(base+top+4.6)/2,.2,1,top+4.6-base,.9);});
  }
  k.box(0xb9b5aa,0,h+1.6,0,11,3.2,9);
  if(o.crown)k.shape(drum,0xb3b0a6,14,h+2.4,0,17,.9,17);
  if(o.name){
    bold(k,'MEIKARTA',42.5,13.6,8,5.4,pi/2,'#f08a1a');k.box(0xb9bfc1,42,10.6,8,.5,.5,30);
    bold(k,'DISTRICT 1',44.6,3.4,-24,3.2,pi/2,'#d98a1e');
  }
}
const towers=['trans_ruby','trans_jade','trans_sapphire','trans_diamond','trans_emerald'];
const bks='Bekasi',mall='Pusat belanja';
// Rows as in bumn/index.js, with the kind and menu group of each place.
export const rows=[
  {id:'smb',group:mall,name:'Summarecon Mall Bekasi',kind:'mall',h:43,parts:['smbWest'],draw:summarecon,view:{zoom:400,bearing:-166,pitch:34},alias:['Mal Summarecon Bekasi','SMB']},
  {id:'harrisBks',group:bks,name:'HARRIS Hotel & Conventions Bekasi',kind:'hotel',h:79,pad:26,draw:harris,view:{zoom:190,bearing:207,pitch:20}},
  {id:'azharSmb',group:bks,name:'Masjid Raya Al Azhar Summarecon Bekasi',kind:'culture',h:36,draw:azhar,view:{zoom:95,bearing:40,pitch:24}},
  {id:'grandMetro',group:mall,name:'Grand Metropolitan',kind:'mall',h:39,draw:grandMetro,view:{zoom:290,bearing:168,pitch:30}},
  {id:'metropolitan',group:bks,name:'Metropolitan Mall Bekasi · Kalimalang',kind:'mall',h:32,draw:metropolitan,view:{zoom:240,bearing:160,pitch:32}},
  {id:'horison',group:bks,name:'Hotel Horison Bekasi · Kalimalang',kind:'hotel',h:68,draw:horison,view:{zoom:215,bearing:-20,pitch:26}},
  {id:'mega',plan:'megaBks',parts:['megaSantika'],group:bks,name:'Mega Bekasi Hypermall',kind:'mall',h:42,draw:megaBekasi,view:{zoom:270,bearing:178,pitch:32}},
  {id:'cyber',group:bks,name:'Bekasi Cyber Park',kind:'mall',h:28,draw:cyberPark,view:{zoom:205,bearing:38,pitch:32}},
  {id:'revo',group:bks,name:'Revo Town · Bekasi',kind:'mall',h:33,draw:revoTown,view:{zoom:250,bearing:66,pitch:22}},
  {id:'pakuwon',parts:['pakuwonBella','pakuwonCelia','pakuwonAmor','pakuwonVista','pakuwonOffice','pakuwonOfficeBase'],group:bks,name:'Pakuwon Mall Bekasi',kind:'mall',h:160,draw:pakuwon,view:{zoom:420,bearing:58,pitch:28}},
  {id:'transPark',parts:['trans_lspr','trans_garage','trans_shops',...towers],group:bks,name:'Trans Park Mall Juanda Bekasi',kind:'mall',h:126,keep:cores('transPark',towers,16),draw:transPark,view:{zoom:330,bearing:-110,pitch:26}},
  {id:'lagoon',group:bks,name:'Lagoon Avenue Bekasi',kind:'mall',h:31,pad:46,draw:lagoon,view:{zoom:200,bearing:118,pitch:28}},
  {id:'galaxyPark',group:mall,name:'Grand Galaxy Park',kind:'mall',h:31,draw:galaxyPark,view:{zoom:210,bearing:-70,pitch:32}},
  {id:'barkah',group:bks,name:'Masjid Agung Al-Barkah Bekasi',kind:'culture',h:54,pad:20,draw:barkah,view:{zoom:135,bearing:70,pitch:22}},
  {id:'pemkotBekasi',group:bks,name:'Gedung 10 Lantai Pemerintah Kota Bekasi',kind:'office',h:62,draw:pemkot,view:{zoom:145,bearing:155,pitch:24},alias:['Kantor Wali Kota Bekasi']},
  {id:'lwGrand',group:bks,name:'Living World Grand Wisata Tambun',kind:'mall',h:72,pad:18,draw:livingWorld,view:{zoom:270,bearing:-42,pitch:28}},
  {id:'president',parts:['presidentNorth','presidentSouth','presidentEast'],group:bks,name:'President University · Kota Jababeka',kind:'campus',h:28,pad:24,draw:president,view:{zoom:270,bearing:118,pitch:30}},
  {id:'lippoCik',group:bks,name:'Mall Lippo Cikarang',kind:'mall',h:39,draw:lippoMall,view:{zoom:235,bearing:188,pitch:34},alias:['Lippo Mall Cikarang']},
  {id:'citywalkCik',group:bks,name:'CityWalk Lippo Cikarang',kind:'mall',h:26,draw:cityWalk,view:{zoom:150,bearing:152,pitch:30}},
  {id:'livingJab',parts:['livingShops1','livingShops2','livingShops3'],group:bks,name:'Living Plaza Jababeka · Cikarang',kind:'mall',h:23,draw:livingPlaza,view:{zoom:190,bearing:-62,pitch:28}},
  {id:'aeonDelta',group:bks,name:'AEON Mall Deltamas',kind:'mall',h:39.5,pad:22,draw:aeon,view:{zoom:330,bearing:-14,pitch:32}},
  {id:'javaPalace',group:bks,name:'Java Palace Hotel · Jababeka',kind:'hotel',h:48,pad:16,draw:javaPalace,view:{zoom:140,bearing:30,pitch:22}},
  {id:'orangeCounty',plan:'orangeBurbank',parts:['orangePasadena','orangeGlendale','orangeNewport','orangeWestwood','orangeIrvine'],group:bks,name:'Orange County · Lippo Cikarang',kind:'apartments',h:167,pad:30,keep:cores('orangeBurbank',['orangeBurbank','orangePasadena','orangeIrvine','orangeWestwood'],15),draw:orangeCounty,view:{zoom:420,bearing:110,pitch:26}},
  {id:'siloamCik',group:bks,name:'Siloam Hospitals Lippo Cikarang',kind:'health',h:41,draw:siloam,view:{zoom:165,bearing:-55,pitch:26}},
  {id:'kmpItsb',pad:14,group:bks,name:'Institut Teknologi Sains Bandung',kind:'campus',h:27,draw:itsb,view:{zoom:120,bearing:-140,pitch:24}}
];
// [skin, avenue side, terrace depth, helipad]: the western row faces east.
const slabs={
  meik1:[0,1],meik3:[0,1],meik4:[0,1,70],meik6:[2,1,72],meik9:[2,1,60,true],
  meik0:[0,-1],meik2:[0,-1],meik5:[0,-1],meik7:[1,-1],meik8:[1,-1,60],meikEast1:[1,-1,58],
  meikEast3:[1],meikEast0:[1],meikEast2:[1]
};
for(const [id,[skin,street,deep,crown]] of Object.entries(slabs)){
  const main=id==='meik4';
  rows.push({id,group:bks,name:main?'Meikarta · Lippo Cikarang':'',kind:'apartments',h:footprints[id][5]+6,pad:20,draw:meikarta,skin,street,deep,crown,
    view:{zoom:main?440:300,bearing:main?150:40,pitch:30}});
}
