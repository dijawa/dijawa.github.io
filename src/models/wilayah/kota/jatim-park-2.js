import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { facet, hipped, wall } from '../../kawasan/bogor.js';

// Metres east/south from a point 55 m west of Pohon Inn. Simplified from
// OSM 403418105, excluding Eco Green Park and the eastern parking lots.
export const zooPlan=[630137,188744.4,0,405,344,43,[[
  -258,-9,-194,-52,-194,-137,-120,-148,-40,-146,53,-150,67,-112,
  71,-85,92,-55,81,-30,76,7,87,15,117,-1,144,26,128,46,139,62,
  65,139,33,151,5,158,-39,171,-99,166,-142,176,-180,188,-240,193,
  -256,155,-268,94,-261,49
]]];

const tau=2*Math.PI,ivory=0xfff4d7,stone=0xd6c4a6,roof=0x909991,glass=0x263d43,
  gold=0xf3b632,bark=0x754329,clay=0xb95232,leaf=0x497e35;
const distantDrum=new THREE.CylinderGeometry(.5,.5,1,8);
const drum=new THREE.CylinderGeometry(.5,.5,1,16),ball=new THREE.SphereGeometry(.5,12,8),
  tuft=new THREE.IcosahedronGeometry(.5,0),cap=new THREE.ConeGeometry(.5,1,12);
const radial=(x,z,a,r)=>[x+r*Math.sin(a),z+r*Math.cos(a)];

// Portico faces northeast. The rectangular hall and projecting entrance
// follow way 403418111. Cornices, statuary and heights are visual estimates.
function museum(k){
  const yaw=3*Math.PI/4,f=k.frame(73,72,yaw);
  const point=(u,y,v)=>[73+(v-u)*Math.SQRT1_2,y,72-(v+u)*Math.SQRT1_2];
  f(stone,0,1,0,62,2,99);
  f(ivory,0,10,0,60,18,97);
  for(const s of [-1,1]){
    f(roof,s*15,19.6,0,29,1.4,96);
    for(let j=0;j<11;j++){
      const v=j*8.6-43;
      f(stone,30*s,10,v,1,16,1.3);
      if(k.detail)f(glass,30*s,11,v+3.8,1,7,3);
    }
    f(stone,0,18.5,s*48,62,1.2,2);
    f(ivory,s*29.8,19.6,0,1.7,2.5,99);
  }
  for(let i=0;i<6;i++)f(stone,0,.2+i*.35,65-i,29,.4,1.4);
  f(ivory,0,1,54,27,2,13);
  f(glass,0,8,48.7,11,12,.55);
  for(const u of [-5,-2,2,5])f(ivory,u,8,49,.4,12,.4);
  for(const u of [-11.5,-7,-2.5,2.5,7,11.5]){
    k.shape(k.detail?drum:distantDrum,ivory,...point(u,11,59),1.9,18,1.9);
    for(const y of [2.4,3.2,19,19.8])f(y===3.2?stone:ivory,u,y,59,2.5,.75,2.5);
  }
  f(stone,0,20.5,54,29,1.2,15);
  f(ivory,0,21.5,54,30,1,16);
  const ridge=point(0,28,62);
  facet(k,ivory,[point(-15,22,62),ridge,point(15,22,62)],[1,0,-1]);
  for(const s of [-1,1]){
    facet(k,stone,[point(15*s,22,62),ridge,point(0,28,45),point(15*s,22,45)]);
    k.beam(ivory,ridge,point(s*15,22,62),.52);
    const x=s*21;
    f(stone,x,1,54,11,2,10);
    // Elephant statues with flared ears, tusks and a lowered trunk.
    const grey=0x73808b;
    k.shape(k.detail?ball:tuft,grey,...point(x,7,54),8,9,10,yaw);
    k.shape(k.detail?ball:tuft,grey,...point(x,9,58),6,6,5,yaw);
    for(const side of [-1,1]){
      k.shape(k.detail?ball:tuft,grey,...point(x+side*3,9,57),5,7,2,yaw);
      for(const v of [52,56])k.shape(k.detail?drum:distantDrum,grey,...point(x+side*2,4,v),2,5,2);
      k.beam(ivory,point(x+side*1.4,8,60),point(x+side*2,6,62),.34);
    }
    k.beam(grey,point(x,9,60),point(x,4,61),.8);
    k.beam(grey,point(x,4,61),point(x+1,3,62),.6);
  }
  sign(k,wall(73,72,yaw,28),'MUSEUM SATWA',23.4,1.95,'#43525b',62.2);
}

function hotel(k){
  const {shape,beam}=k;
  shape(k.detail?drum:distantDrum,bark,55,15,0,33,30,33);
  for(let i=0;i<16;i+=k.detail?1:2){
    const a=i*tau/16,[x,z]=radial(55,0,a,16),[u,v]=radial(55,0,a,22);
    const color=[0x905433,0x613c29,0x9c6242][i%3];
    if(k.detail&&i!==5&&i!==6)beam(color,[u,.5,v],[x,8,z],1.8);
    beam(color,[x,7,z],[x,30+i%4,z],1.05);
    const f=k.frame(55,0,a+tau/32);
    if(!k.detail)f(glass,0,16,16.25,4.6,22,.35);
    else for(let j=0;j<6;j++){
      f(glass,0,6+j*4,16.25,4.6,2.7,.35);
      if(k.detail)f(0xbd8754,0,4.6+j*4,16.5,5.1,.38,1.1);
    }
    const h=33+Math.sin(i*5)*3;
    if(k.detail)beam(color,[x,25,z],[u,h,v],1.65);
    shape(tuft,i%2?leaf:0x6d963c,u,h+1,v,12,8,11);
    shape(tuft,0x3f7539,x,h+3,z,14,9,13);
  }
  shape(tuft,leaf,55,34,0,32,11,32);
  for(const [x,z,h] of [[46,0,39],[56,-5,42],[65,4,38]])
    shape(tuft,0x548433,x,h-3,z,17,10,15);
  const front=k.frame(55,0,2.22);
  front(0x432818,0,4,18,18,4,1);
  front(bark,0,2,19,19,.6,6);
  front(glass,0,1,18,9,2,1);
  sign(k,wall(55,0,2.22,18),'POHON INN',4,2.15,'#ffde74',18.6);
}

function zooGate(k){
  const yaw=2.25,f=k.frame(47,-48,yaw);
  f(0xb08052,0,5,-7,40,10,17);
  hipped(k,47-7*Math.sin(yaw),-48-7*Math.cos(yaw),40,17,10,6,clay,{yaw});
  for(const u of [-17,-10,-3,3,10,17]){
    f(bark,u,4,4,1.4,8,2);
    f(0xe1b479,u,2,4,2.3,4,3);
  }
  f(0x264e32,0,9,4,38,5,3);
  f(gold,0,6.5,4,38,.4,3.2);
  sign(k,wall(47,-48,yaw,38),'BATU SECRET ZOO',9,3.1,'#fff1a4',5.7);
  for(let i=0;i<12;i++){
    const x=32+i*2.5;
    k.shape(tuft,i%2?leaf:0x659442,x,14+Math.sin(i)*2,-60+i*2.2,8,7,8);
  }
}

function wildlife(k){
  const {shape,beam}=k;
  for(const [x,z] of [[-128,4],[-119,11],[-116,-1],[-125,15]]){
    shape(ball,ivory,x,2.4,z,1.7,1.8,3.6);
    for(const s of [-1,1])for(const t of [-1,1])
      beam(glass,[x+s*.48,.6,z+t*1.2],[x+s*.48,2.4,z+t],.16);
    for(let j=-2;j<=2;j++)shape(ball,glass,x,2.4,z+j*.47,1.78-j*j*.06,1.88-j*j*.06,.29);
    beam(ivory,[x,2.6,z+1],[x,3.9,z+1.65],.48);
    shape(ball,ivory,x,4,z+2,1,1.1,1.6);
    shape(ball,glass,x,3.9,z+2.65,.85,.8,.6);
  }
  for(const [x,z] of [[-144,-74],[-133,-63],[-148,-61]]){
    const hide=0x777775;
    shape(ball,hide,x,3.3,z,4,4,6);
    shape(ball,hide,x,4,z+2.6,3.5,3.3,3);
    for(const s of [-1,1]){
      shape(ball,hide,x+s*1.5,4.3,z+2,2.1,3.5,1.3);
      for(const t of [-1,1])shape(k.detail?drum:distantDrum,hide,x+s,1.9,z+t*1.65,1,3,1);
      beam(ivory,[x+s*.65,3.5,z+3.7],[x+s*.9,2.9,z+4.8],.13);
    }
    beam(hide,[x,4,z+3.7],[x,1.2,z+4.3],.4);
  }
  for(const [x,z] of [[-29,2],[-20,11],[-17,-4]]){
    shape(ball,0x744630,x,1.6,z,1.5,2,1.5);
    shape(ball,0x422b23,x,2.8,z,1.3,1.3,1.3);
    beam(0x744630,[x,1.3,z],[x-1,2.6,z-1],.15);
  }
}

// Habitat sequence and visitor areas based on jtp.id/batusecretzoo/map/.
// Paths are schematic, leaving the mapped service roads in place.
function habitats(k){
  const {shape,box,beam,tree}=k;
  function trail(points,width=4){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i];
      k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x))(0xd1b181,0,.34,0,Math.hypot(u-x,v-z)+1,.4,width);
    }
  }
  trail([[44,-42],[11,-21],[-23,-26],[-54,-14],[-53,24],[-17,38],[12,25],[33,39]]);
  trail([[-49,-15],[-97,-22],[-143,-4],[-190,-17],[-230,9],[-213,48],[-159,55],[-114,37],[-85,21],[-52,23]]);
  trail([[-211,50],[-242,84],[-237,143],[-199,163],[-152,157],[-101,128],[-56,142],[-21,103],[5,70]],6);
  trail([[-92,-24],[-92,-83],[-132,-110],[-176,-94],[-181,-53],[-143,-4]]);
  for(const [x,z,rx,rz] of [[-21,6,25,21],[-120,7,24,17],[-137,-70,32,24],
    [-192,16,24,22],[-76,98,34,24],[-7,125,16,17],[-167,115,29,24]]){
    shape(k.detail?drum:distantDrum,0xb8b367,x,.5,z,rx*2,.52,rz*2);
    const pt=(i,y)=>[x+rx*Math.cos(i*tau/16),y,z+rz*Math.sin(i*tau/16)];
    for(let i=0;i<16;i++){
      if(k.detail)box(bark,...pt(i,1.5),.48,3,.48);
      if(k.detail)beam(bark,pt(i,2.6),pt(i+1,2.6),.16);
      if(i%(k.detail?3:6)===0)tree(...radial(x,z,i*tau/16,Math.min(rx,rz)*.73),10+i%5);
    }
    const u=x+rx*.45;
    for(const a of [-4,4])for(const b of [-3,3])box(bark,u+a,3,z+b,.65,6,.65);
    hipped(k,u,z,11,9,6,4,0x926337);
  }
  // Giraffe feeding paddock.
  for(const [x,z,h] of [[-83,94,6],[-72,101,5],[-79,106,4]]){
    shape(k.detail?ball:tuft,0xe8ac4b,x,h*.46,z,2.4,2.8,4);
    for(const s of [-1,1])for(const a of [-1,1])
      beam(0xa97531,[x+s*.75,.6,z+a*1.2],[x+s*.65,h*.5,z+a],.23);
    beam(0xe8ac4b,[x,h*.5,z+1],[x,h+1,z+2],.53);
    shape(k.detail?ball:tuft,0xb4712d,x,h+1,z+2.5,1.4,1.5,2);
  }
  if(k.detail)wildlife(k);
  // The lagoon itself is already supplied by the regional water layer.
  shape(k.detail?drum:distantDrum,leaf,-139,1.5,93,17,1,20);
  tree(-139,94,15);
  // Fantasy Land pool, slides and shade umbrellas.
  shape(k.detail?drum:distantDrum,ivory,-224,.55,136,42,.75,35);
  k.m.shape(k.detail?drum:distantDrum,0x3dc5dd,-224,1,136,38,.35,32,0,true);
  for(let i=0;i<3;i++)beam([gold,clay,0x2e8dbe][i],[-221+i*3,9,122],[-227+i*3,1.4,139],1.1);
  box(0xa45c31,-218,5,120,10,9,5);
  for(let i=0;i<6;i++){
    const x=-237+5*i;
    box(bark,x,2,155,.3,4,.3);
    shape(cap,i%2?clay:gold,x,4,155,5,2,5);
  }
  // Tree belts between exhibits and beside the southern boundary.
  for(const [x,z,n,dx,dz] of [[-183,-131,22,10,-.4],[-185,-126,10,0,10],
    [-68,-120,10,.7,10],[-43,-118,9,10,-.8],[-239,-12,10,11,-2],
    [-248,6,15,-.6,11],[-235,177,18,11,-1.1],[-50,154,7,10,-.7],
    [-186,72,14,11,-.8],[-100,-9,7,0,9],[12,-14,6,.9,10],[-54,-109,9,10,.2],
    [-55,75,9,2,8],[-159,-44,6,11,-1],[-231,81,7,10,-1],[-8,-51,5,8,-1]]){
    for(let i=0;i<n;i+=k.detail?1:3){
      const u=x+i*dx+3*Math.cos(i*4),v=z+i*dz+3*Math.sin(i*2);
      tree(u,v,13+5*Math.sin(i*7));
      if(k.detail)shape(tuft,i%2?0x668e3c:0x356a39,u+3,5,v+3,10,10,11);
    }
  }
}

export function secretZoo(k){
  museum(k);
  hotel(k);
  zooGate(k);
  habitats(k);
  // Forecourt, ticket booths and the covered halls behind the entrance.
  k.frame(88,-16,2.35)(0xd9c5a2,0,.2,0,106,.36,44);
  for(const [x,z] of [[93,1],[61,-31],[98,7],[67,-25]]){
    k.shape(k.detail?drum:distantDrum,stone,x,.5,z,5,1,5);
    k.shape(k.detail?drum:distantDrum,bark,x,3,z,.35,6,.35);
    k.shape(cap,x%2?gold:clay,x,6,z,6,2,6);
  }
  for(const [x,z,w,d,h] of [[10,-81,43,29,9],[-99,-120,29,23,8],[-233,42,23,18,7],
    [-214,89,24,14,6],[7,95,17,21,7],[97,-51,23,9,4]]){
    k.box(0xce9b61,x,h/2,z,w,h,d);
    hipped(k,x,z,w,d,h,4,clay);
  }
  for(let i=0;i<9;i++){
    const x=71+i*5,z=-47+i*5;
    k.shape(k.detail?drum:distantDrum,0xb8a489,x,.6,z,4,.9,4);
    k.tree(x,z,8);
  }
}
