import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { hipped, wall } from '../../kawasan/bogor.js';

// East and south in metres, 90 m south of the original entry marker.
// OSM way 190371511, clipped along the western service lane and the
// northern access road. Keep the parking area and Jalan Kartika outside.
export const parkPlan=[629676.2,188268,0,306,308,36,[[
  -114,91,-77,106,21,125,87,133,139,136,146,51,147,13,138,-4,
  121,-19,119,-35,126,-57,163,-114,174,-158,174,-168,112,-168,
  95,-162,68,-131,46,-116,33,-112,33,-107,10,-106,-4,-103,
  -25,-92,-34,-89,-60,-93,-79,-91,-100,-83,-108,-76,-114,-15
]]];

const tau=Math.PI*2,cream=0xffefcd,gold=0xffc329,red=0xd43230,blue=0x2472bb,
  teal=0x159d9e,purple=0x7544a5,steel=0x586574,clay=0xb45432;
const distantDrum=new THREE.CylinderGeometry(.5,.5,1,8);
const drum=new THREE.CylinderGeometry(.5,.5,1,20),ball=new THREE.SphereGeometry(.5,12,8),
  cone=new THREE.ConeGeometry(.5,1,12),leaf=new THREE.IcosahedronGeometry(.5,0);
const around=(x,z,r,a)=>[x+r*Math.cos(a),z+r*Math.sin(a)];

// The entrance faces the plaza, oblique to the north edge of the site.
function entrance(k){
  const yaw=-2.87,c=Math.cos(yaw),s=Math.sin(yaw),f=k.frame(0,-87,yaw);
  const point=(u,y,v)=>[u*c+v*s,y,-87-u*s+v*c];
  f(0xd7b59b,0,.25,5,54,.5,16);
  for(const side of [-1,1]){
    f(purple,side*15,4,0,15,8,5);
    f(0xa98ed9,side*20,8,0,5,3,4);
    f(teal,side*9,4,3,3,8,3);
    for(let i=0;i<4;i++)f(i%2?gold:clay,side*(12+i*2.6),2,2.7,2.4,4,.4);
  }
  f(0x372953,0,3,-2,16,6,1);
  f(red,0,7.5,2,34,3.9,3);
  f(gold,0,5.6,3.4,34,.35,.5);
  for(let i=-3;i<=3;i++)f(cream,i*2,1.2,4,.15,2.4,3);
  sign(k,wall(0,-87,yaw,34),'Jawa Timur Park I',7.6,3.25,'#ffdc34',3.65);
  if(!k.detail)return;
  // Decorative rails and stars above the ticket gates.
  for(let i=0;i<32;i++){
    const rail=(j,h)=>point(j-16,10.4+h+1.45*Math.sin(j*.38),.2);
    for(const h of [0,1])k.beam(red,rail(i,h),rail(i+1,h),.15);
    k.beam(gold,rail(i,0),rail(i,1),.1);
  }
  for(const u of [-19,-10,-3,5,16]){
    const y=12+Math.cos(u);
    for(let i=0;i<5;i++){
      const a=i*tau/5;
      k.beam(gold,point(u,y,3),point(u+1.7*Math.sin(a),y+1.7*Math.cos(a),3),.38);
    }
  }
  k.shape(k.detail?drum:distantDrum,cream,-5,.65,-97,7,.8,7);
  k.shape(k.detail?drum:distantDrum,teal,-5,1.1,-97,6,.2,6);
  k.shape(k.detail?drum:distantDrum,clay,-5,2,-97,1,3,1);
  k.shape(k.detail?drum:distantDrum,gold,-5,3,-97,3,.4,3);
}

// Museum Tubuh, with its entrance through the mouth facing the plaza.
function museum(k){
  const yaw=-1.95,skin=0xb96b46,hair=0x27313b;
  const f=k.frame(38,-91,yaw);
  function oval(color,u,y,v,w,h,d){
    k.shape(k.detail?ball:leaf,color,38+Math.cos(yaw)*u+Math.sin(yaw)*v,y,-91-Math.sin(yaw)*u+Math.cos(yaw)*v,w,h,d,yaw);
  }
  f(0xc9ac8f,0,.31,10,31,.6,18);
  oval(hair,0,10,-1,25,21,23);
  oval(cream,0,9,4,21,19,15);
  oval(gold,0,17,1,23,2,21);
  oval(hair,0,19,0,16,6,15);
  oval(cream,0,8,11,5,3,4);
  for(const s of [-1,1]){
    oval(skin,s*12,6,2,8,13,12);
    oval(gold,s*12,7,2,8.5,2,12.5);
    oval(red,s*3.7,12,10,5,5.6,1.8);
    oval(cream,s*3.7,12,10.6,3.8,4,1.5);
    oval(hair,s*3.6,12,11.4,2,2.8,.9);
    for(let i=0;i<4;i++)oval(skin,s*(7+i*1.5),4,10-i,2,9-i,3);
  }
  f(red,0,3,10,11,6,3);
  f(hair,0,2.4,11.6,9,4.8,.5);
  sign(k,wall(38,-91,yaw,11),'MUSEUM TUBUH',5.36,1.03,'#ffefae',11.65);
}

// Closed tubular track with paired rails, sleepers, and a bank of cars.
function coaster(k,points,color){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),true);
  const count=k.detail?96:20;
  const path=curve.getSpacedPoints(count);
  for(let i=0;i<count;i++){
    const p=path[i];
    if(i%(k.detail?4:2)===0)k.beam(steel,[p.x,0,p.z],p.toArray(),.34);
    if(k.detail){
      const v=curve.getTangentAt(i/count);
      k.beam(cream,[p.x-v.z,p.y,p.z+v.x],[p.x+v.z,p.y,p.z-v.x],.14);
    }
  }
  for(const side of k.detail?[-1,1]:[0]){
    const rail=path.slice(0,-1).map((p,i)=>{
      const v=curve.getTangentAt(i/count);
      return new THREE.Vector3(p.x+v.z*side*.83,p.y,p.z-v.x*side*.83);
    });
    k.shape(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail,true),count,.32,5,true),color,0,0,0,1,1,1);
  }
  const car=new THREE.BoxGeometry(),length=curve.getLength();
  for(let i=0;i<5;i++){
    const t=.22+i*2.4/length,p=curve.getPointAt(t),v=curve.getTangentAt(t);
    k.shape(car,i%2?red:gold,p.x,p.y+.95,p.z,2,1.3,2.1,Math.atan2(v.x,v.z));
  }
}

function waterPark(k){
  const {shape,box}=k;
  // Two lobes of the waterboom and the smaller eastern pool.
  for(const [x,z,w,d] of [[-22,64,65,41],[-19,40,36,26],[34,70,43,18]]){
    shape(k.detail?drum:distantDrum,0xe3cfac,x,.55,z,w+5,.8,d+5);
  }
  for(const [x,z,w,d,y] of [[-22,64,65,41,1],[-19,40,36,26,1.06],[34,70,43,18,1]]){
    k.m.shape(k.detail?drum:distantDrum,0x34c6d4,x,y,z,w,.35,d,0,true);
  }
  for(const [x,z] of [[-34,69],[-23,35]]){
    for(const s of [-1,1])box(cream,x+s*2,5,z,1,10,4);
    box(clay,x,10,z,7,1,6);
    shape(cone,red,x,12,z,9,4,8);
    if(!k.detail)continue;
    const points=Array.from({length:19},(_,i)=>{
      const a=i*tau/14;
      return new THREE.Vector3(x+7*Math.sin(a),10-i*.45,z+5*Math.cos(a));
    });
    shape(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),36,.88,7),gold,0,0,0,1,1,1);
  }
  for(let i=0;i<4;i++)k.beam([red,gold,blue,cream][i],[-7+i*2,8,79],[-11+i*2,1.4,61],.95);
  for(let i=0;i<11;i++){
    const x=-33+i*3.8,z=49+Math.sin(i*.5)*3;
    box(cream,x,1.4,z,4,1,3);
    shape(k.detail?drum:distantDrum,steel,x,3,z,.18,3,.18);
    shape(cone,i%2?red:cream,x,4.5,z,3.6,1.2,3.6);
  }
}

function skySwing(k,x,z){
  k.shape(k.detail?drum:distantDrum,red,x,1,z,20,2,20);
  k.shape(k.detail?drum:distantDrum,gold,x,15,z,3,30,3);
  k.shape(cone,red,x,32,z,22,6,22);
  k.shape(ball,gold,x,35,z,2,2,2);
  const ride=g=>{
    g.shape(k.detail?drum:distantDrum,blue,0,29,0,22,2,22);
    for(let i=0;i<16;i++){
      const a=i*tau/16,[u,v]=around(0,0,13,a);
      g.beam(cream,[u*.76,28,v*.76],[u,18,v],.095);
      g.box(i%2?gold:red,u,18,v,1.8,1.2,1.6);
      g.beam(gold,[0,35,0],[u*.8,30,v*.8],.23);
    }
  };
  if(k.detail)k.actor(ride,(obj,t)=>{obj.position.set(x,0,z);obj.rotation.y=t*.48;});
  else k.shape(k.detail?drum:distantDrum,blue,x,29,z,22,2,22);
}

// Layout from the park's visitor map (jtp.id/jatimpark1/peta/) and OSM.
// Heights, roof profiles and individual ride paths are approximations.
export function park(k){
  const {shape,box,tree}=k;
  const hall=(x,z,w,d,h,color,yaw=0)=>{
    const f=k.frame(x,z,yaw);
    f(cream,0,h/2,0,w,h,d);
    hipped(k,x,z,w,d,h,Math.min(5,d*.22),color,{yaw});
    for(const s of [-1,1])f(0x436270,0,h*.54,s*d/2,w*.94,h*.37,.3);
  };
  const path=(width,...points)=>{
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i];
      k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x))(0xd8bc92,0,.24,0,Math.hypot(u-x,v-z)+1,.38,width);
    }
  };
  path(7,[0,-88],[-10,-61],[22,-37],[40,-19],[39,-6],[19,13],[20,38],[44,52],[72,48],[82,32]);
  path(6,[40,-19],[17,-23],[-33,-33],[-54,-26],[-70,0],[-90,19],[-94,45],[-76,57],[-73,90],[-14,110],[28,115],[53,93],[87,97],[94,70],[82,32],[80,-5],[40,-19]);
  path(5,[-92,24],[-54,24],[-5,27],[20,38]);
  path(5,[10,39],[12,75],[9,92],[28,115]);
  // Exhibition halls, covered market, and the history garden.
  for(let i=0;i<3;i++)hall(-92+i*16,-47-i*4,15,60,9+i%2,0x9a7260,.24);
  hall(-40,-62,17,42,8,clay,.24);
  hall(5,-62,43,22,9,0x925132,.27);
  hall(68,-101,48,25,10,0x6f9295,.32);
  hall(66,-45,24,17,7,clay,.32);
  hall(139,-142,49,25,8,0x899a91,.07);
  for(let i=0;i<5;i++){
    const x=101+i%2*20,z=-60-i*18;
    for(let j=0;j<5;j++)box(0x9b8269,x,1+j*2,z,12-j*2,2,12-j*2);
    shape(cone,steel,x,12,z,5,5,5);
  }
  // Round gallery and arcade roofs.
  shape(k.detail?drum:distantDrum,0xc77b4a,-23,2,-3,38,4,38);
  shape(cone,0x6c514a,-23,10,-3,38,15,38);
  for(let i=0;i<16;i++){
    const [x,z]=around(-23,-3,19,i*tau/16);
    k.beam(0x916043,[x,4,z],[-23,17,-3],.58);
  }
  shape(k.detail?drum:distantDrum,0x482d24,-23,15,-3,9,2,9);
  shape(k.detail?drum:distantDrum,0xf36921,-23,16,-3,7,.4,7);
  for(const [x,z] of [[58,-11],[43,19],[7,9],[-63,41],[-44,8]]){
    shape(k.detail?drum:distantDrum,0xffce75,x,3,z,16,6,16);
    shape(cone,teal,x,9,z,19,6,19);
  }
  hall(-38,20,22,10,6,clay,.6);
  hall(35,52,26,10,6,clay,.12);
  hall(-97,73,20,34,7,teal);
  hall(61,114,38,23,7,0x719da3);
  hall(112,106,36,22,6,clay);
  entrance(k);
  museum(k);
  waterPark(k);
  coaster(k,[[-107,7,12],[-102,14,-2],[-94,17,4],[-96,8,21],[-100,4,42],[-109,7,43],[-111,11,34]],0xe97822);
  coaster(k,[[92,5,12],[114,15,-3],[135,25,16],[131,9,47],[112,6,41],[98,14,26],[92,9,40],[82,4,28]],0x29825d);
  skySwing(k,111,67);
  // Flying Tornado on the southern rim.
  for(const x of [-58,-30]){
    for(const s of [-1,1])k.beam(red,[x,0,93+s*6],[x,21,93],1.1);
    k.beam(gold,[x,21,93],[x,11,101],1.4);
  }
  k.beam(steel,[-59,11,101],[-29,11,101],1);
  for(let i=0;i<14;i++)box(i%2?red:gold,-57+i*2,12,101,1.7,3,3);
  for(const [x,z,r] of [[63,22,13],[-67,9,9],[65,72,8],[10,-7,10]]){
    shape(k.detail?drum:distantDrum,blue,x,.8,z,2*r,1.5,2*r);
    shape(cone,x===63?red:x<0?gold:purple,x,8,z,2*r,6,2*r);
    if(!k.detail)continue;
    for(let i=0;i<12;i++){
      const [u,v]=around(x,z,r*.83,i*tau/12);
      box(cream,u,3.4,v,.4,5,.4);
      box(i%2?gold:teal,u,2,v,2,1.7,2);
      k.beam(cream,[x,11,z],[u,5.6,v],.27);
    }
  }
  for(const [x,z,n,dx,dz] of [[-104,-76,6,-1,10],[-92,-88,7,9,0],[-81,-14,6,4,-3],
    [-5,-38,7,8,-1],[33,-103,9,9,-5],[91,-40,7,4,-9],[125,4,5,-2,-10],
    [-76,96,22,9,1.5],[-61,31,6,0,9],[139,23,12,-.3,9],[22,82,8,7,1],
    [-1,18,6,-10,-1],[74,-24,7,0,9],[-80,3,6,0,8],[51,38,5,7,-1],
    [-48,-31,6,8,-2],[23,-58,5,2,7],[47,-32,6,7,2],
    [-57,80,8,8,1],[52,82,5,9,1],[95,55,5,0,8],[88,-74,7,2,-8]]){
    for(let i=0;i<n;i+=k.detail?1:2){
      const u=x+i*dx+Math.sin(i*13)*2,v=z+i*dz+Math.cos(i*7)*2;
      tree(u,v,9+3*Math.cos(i*2));
      if(k.detail)shape(leaf,0x679943,u+2,2,v+2,6,5,6);
    }
  }
}
