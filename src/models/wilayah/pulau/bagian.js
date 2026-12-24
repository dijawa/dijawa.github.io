import * as THREE from 'three';
import { mass, vec } from '../../bumn/kit.js';
import { local } from '../../bsd-landmarks.js';
import { facet, hipped } from '../../kawasan/bogor.js';

// What the ports and airfields of the small islands have in common. Places are
// scene metres, turned into the axes of the plan by `local`.
export const pi=Math.PI,sides=[-1,1];
export const white=0xf6f3ea,grey=0xa9adae,dark=0x34383a,glass=0x2c5266,tile=0xd9713f,concrete=0xb7b1a3,asphalt=0x55595c,yellow=0xf2b81f;
// Round parts seen from afar need fewer sides.
export const farBall=new THREE.SphereGeometry(.5,8,6);
export const drum=new THREE.CylinderGeometry(.5,.5,1,24),ball=new THREE.SphereGeometry(.5,18,12),cone=new THREE.ConeGeometry(.5,1,16);
const hull=(()=>{
  const s=new THREE.Shape([[-.5,-.46],[.2,-.5],[.38,-.3],[.5,0],[.38,.3],[.2,.5],[-.5,.46]].map(p=>new THREE.Vector2(...p)));
  return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).rotateX(pi/2);
})();

// A flat strip along an open line of local points.
export function band(k,color,line,width,y){
  for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[c,d]=line[i],len=Math.hypot(c-a,d-b)||1,u=-(d-b)/len*width/2,v=(c-a)/len*width/2;
    facet(k,color,[[a+u,y,b+v],[c+u,y,d+v],[c-u,y,d-v],[a-u,y,b-v]]);
  }
}
// Raised ground in the sea, from below the water to the height of the island.
export const quay=(k,path,top=.8)=>mass(k,vec(path),-7,top,{style:'plain',wall:0x8d877a,roof:concrete,parapet:0});

// A concrete pier on piles.
export function jetty(k,line,width,{deck=concrete,top=1,rail}={}){
  for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[c,d]=line[i],len=Math.hypot(c-a,d-b),yaw=Math.atan2(b-d,c-a),g=k.frame((a+c)/2,(b+d)/2,yaw);
    g(deck,0,top-.35,0,len+width*.5,.7,width);
    const n=Math.max(1,Math.round(len/(k.detail?9:22)));
    for(let j=0;j<=n;j++)for(const s of sides)g(0x85837b,(j/n-.5)*len,top-4,s*(width/2-.7),.7,7,.7);
    if(rail&&k.detail)for(const s of sides){g(rail,0,top+1,s*width/2,len,.1,.1);for(let j=0;j<=n*3;j++)g(rail,(j/n/3-.5)*len,top+.5,s*width/2,.12,1,.12);}
  }
}

export function airstrip(k,p,[ax,az],[bx,bz],codes,width=30){
  const a=local(p,ax,az),b=local(p,bx,bz),len=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/len,(b[1]-a[1])/len];
  const q=(u,v)=>[a[0]+d[0]*u-d[1]*v,a[1]+d[1]*u+d[0]*v],line=(u,v,w,x,wide,y=.86)=>band(k,white,[q(u,v),q(w,x)],wide,y);
  band(k,asphalt,[q(-20,0),q(len+20,0)],width,.72);
  for(const s of sides)line(0,s*(width/2-1),len,s*(width/2-1),.7);
  for(let u=70;u<len-90;u+=50)line(u,0,u+28,0,.6);
  for(const s of [0,1])for(let i=0;i<8;i++){
    const v=(i-3.5)*(width-5)/8;
    line(s?len-3:3,v,s?len-27:27,v,1.7);
  }
  if(k.detail)for(let u=0;u<=len;u+=50)for(const s of sides){const [x,z]=q(u,s*(width/2+1));k.box(0xffe2a0,x,.95,z,.5,.5,.5);}
  return {q,len};
}

// Twin Otter: high wing, two propellers, fixed wheels.
export function plane(k,x,z,yaw,stripe){
  const g=k.frame(x,z,yaw),at=(u,v)=>[x+Math.cos(yaw)*u+Math.sin(yaw)*v,z-Math.sin(yaw)*u+Math.cos(yaw)*v];
  const tube=(color,u,y,w,h,d)=>k.shape(ball,color,...[at(u,0)].flatMap(([a,b])=>[a,y,b]),w,h,d,yaw);
  g(white,.4,2.5,0,8.6,1.75,1.7);tube(white,4.8,2.35,4.6,1.7,1.65);tube(white,-4.8,2.9,7,1.3,1.1);
  g(stripe,-.2,2.25,0,9.4,.24,1.74);g(glass,4.3,2.95,0,1.1,.6,1.6);
  if(k.detail)for(let i=0;i<6;i++)g(glass,-2.9+i*1.1,2.85,0,.55,.5,1.74);
  g(white,.9,3.7,0,2,.24,19.8);
  for(const s of sides){
    g(white,1.9,3.4,s*2.9,2.7,.75,.75);g(dark,3.3,3.4,s*2.9,.12,.24,2.5);g(dark,3.3,3.4,s*2.9,.12,2.5,.24);
    g(dark,.4,.95,s*1.8,.75,.75,.35);g(grey,.4,1.5,s*1.5,.25,.3,1.2);
  }
  g(dark,4.6,.95,0,.6,.6,.3);g(grey,4.6,1.4,0,.15,.8,.15);
  g(white,-7.4,4.6,0,1.7,2.8,.2);g(stripe,-7.5,5.4,0,1.5,.9,.24);g(white,-7.3,4.4,0,1.4,.16,6.3);
}

// A small wooden boat of the islands, white with a painted band.
export function boat(k,x,z,yaw,len,colour=0x2b66b0){
  const y=-5,g=k.frame(x,z,yaw),w=len*.24;
  k.shape(hull,white,x,y+1.4,z,len,1.7,w,yaw);k.shape(hull,colour,x,y+1,z,len*1.01,.4,w*1.03,yaw);
  g(white,-len*.16,y+2.1,0,len*.42,1.5,w*.7);g(0x33464e,-len*.16,y+2.2,0,len*.4,.6,w*.72);g(colour,-len*.16,y+2.95,0,len*.48,.18,w*.86);
}
// Passenger ship or car ferry at its berth.
export function ship(k,x,z,yaw,len,colour,{fast=false}={}){
  const y=-5,g=k.frame(x,z,yaw),w=len*(fast?.2:.26);
  k.shape(hull,colour,x,y+2.6,z,len,3.2,w,yaw);k.shape(hull,white,x,y+3.8,z,len,1.2,w,yaw);
  if(fast){g(white,-len*.08,y+5,0,len*.66,2.4,w*.86);g(0x243844,-len*.06,y+5.3,0,len*.66,.9,w*.88);g(white,len*.05,y+6.9,0,len*.3,1.4,w*.6);g(0x243844,len*.08,y+7,0,len*.26,.6,w*.62);return;}
  g(white,-len*.05,y+5.6,0,len*.78,3.6,w*.94);g(0x243844,-len*.05,y+5.9,0,len*.74,1.1,w*.96);
  g(white,len*.14,y+8.7,0,len*.3,2.6,w*.92);g(0x243844,len*.17,y+9,0,len*.26,.9,w*.94);
  g(0x4d8c62,-len*.24,y+7.5,0,len*.38,.2,w*.86);g(colour,-len*.1,y+9.4,0,len*.08,4,w*.24);
  g(grey,len*.14,y+12,0,.4,4,.4);
  for(const s of sides)for(let i=0;i<3;i++)g(0xf37021,-len*(.12+i*.1),y+8.3,s*w*.4,3,1.2,1.1);
}

// Joglo roof: a wide low skirt and a steep crown.
export function joglo(k,x,z,w,d,y,color=tile,yaw=0){
  hipped(k,x,z,w,d,y,1.9,color,{yaw,over:1.4,cut:.3});
  hipped(k,x,z,w*.62,d*.62,y+1.9,3.6,color,{yaw,over:.2,cut:.72});
}
export const kerb=(k,path,color,y)=>facet(k,color,path.map(([x,z])=>[x,y,z]));
