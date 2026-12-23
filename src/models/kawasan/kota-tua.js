import * as THREE from 'three';
import { grow, mass, rect, vec, walls, within, wordmark } from '../bumn/kit.js';
import { at, local, shrub, side, sign, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { gable, hip } from '../roofs.js';

// Landmarks of Kota Tua and Glodok after photos and satellite imagery.
// Outlines are from Overture Maps and OpenStreetMap; most heights are estimates.
export const plans={
  fatahillah:[-2410.2,-5077.5,0.2321,103.5,37.0,26,[[2.5,-16.0,2.4,-18.5,-9.4,-18.1,-9.3,-15.6,-51.7,-14.1,-51.2,2.8,28.7,0.3,28.6,-3.7,40.8,-4.1,41.6,18.5,51.7,18.2,50.5,-18.5]]],
  museumWayang:[-2530.3,-5121.0,0.2753,87.0,12.1,16,[[43.5,-6.1,-43.5,-6.1,-43.5,6.1,43.5,6.1]]],
  mwayang_south:[-2526.9,-5109.2,0.2753,87.0,12.3,16,[[43.5,-6.2,-43.5,-6.2,-43.5,6.2,43.5,6.2]]],
  museumSeniRupa:[-2289.7,-5187.8,-1.2986,72.2,67.8,14,[[23.5,26.6,23.4,29.0,36.1,29.0,36.1,20.0,34.4,20.0,34.6,-33.9,-34.2,-33.9,-34.4,20.0,-36.1,20.0,-36.1,29.0,-23.5,29.0,-23.5,26.6,-7.5,26.6,-7.5,33.9,9.7,33.9,9.7,26.6]]],
  cafeBatavia:[-2476.8,-5177.8,-1.2846,26.2,22.6,14,[[13.1,11.3,13.1,-11.3,-13.0,-11.3,-13.1,11.3]]],
  gedungJasindo:[-2461.9,-5196.8,-1.2845,37.3,16.8,22,[[-18.7,8.4,18.6,8.4,18.7,-8.4,-18.6,-8.4]]],
  dasaadMusin:[-2471.7,-5220.2,-1.2845,24.7,22.4,20,[[-12.3,-11.2,-12.3,11.2,12.3,11.2,12.3,5.6,6.5,5.6,6.6,-11.2]]],
  kantorPosKota:[-2417.9,-5221.1,-1.2758,54.9,51.0,16,[[-27.3,-25.5,-27.4,25.5,27.3,25.5,27.4,-25.5]]],
  bank:[-2473.9,-4863.6,-1.3033,102.6,84.0,24,[[-11.5,-39.9,-15.1,-34.9,-37.8,-34.5,-41.2,-35.1,-41.8,-36.7,-51.3,-37.5,-51.3,42.0,50.3,42.0,50.4,22.0,18.5,22.1,18.6,-0.0,15.5,0.1,15.6,-4.1,51.3,-3.8,50.8,-36.7,38.9,-36.6,36.1,-34.5,10.2,-34.3,9.4,-38.2,4.2,-42.0,-8.6,-41.8]]],
  museumMandiri:[-2434.7,-4759.4,-1.2842,98.4,82.9,22,[[-34.8,40.2,-32.3,40.1,-30.5,37.6,-26.4,37.6,-26.4,-6.7,-8.7,-6.7,-8.7,-0.7,9.6,-0.7,9.6,-6.8,27.7,-6.9,27.7,37.2,31.7,37.2,33.0,40.3,36.1,41.5,39.0,40.1,40.2,37.2,49.2,37.1,49.2,-38.8,45.1,-41.5,30.5,-41.4,27.7,-38.7,27.7,-33.4,9.1,-33.4,5.5,-37.3,-4.7,-37.2,-9.7,-33.3,-26.4,-33.2,-26.4,-38.5,-49.2,-38.5,-49.2,37.7,-36.8,37.6]]],
  stasiunKota:[-2209.1,-4840.9,0.307,209.7,112.8,24,[[-56.6,-51.9,-56.5,-56.0,-78.8,-56.4,-78.9,-53.2,-94.5,-53.5,-94.6,-43.4,-92.9,-43.4,-93.3,-14.4,-104.5,-14.6,-104.9,12.3,-94.4,12.5,-94.9,41.1,-96.6,41.1,-96.8,52.2,-79.6,52.5,-79.6,56.0,-59.0,56.4,-58.9,53.5,104.9,56.4,104.2,49.1,-56.5,46.7,-54.8,-44.5,66.3,-42.4,66.4,-49.8]]],
  tokoMerah:[-2657.9,-4996.4,0.2484,56.3,26.2,18,[[-4.2,8.9,8.3,9.0,8.3,13.0,28.1,13.0,28.1,-13.0,8.3,-13.0,8.3,-8.1,-4.2,-8.2,-4.2,-13.0,-28.1,-13.1,-28.1,13.1,-4.2,13.0]]],
  charteredBank:[-2664.2,-4925.6,0.2496,103.2,21.9,22,[[49.7,5.2,49.7,-9.1,5.6,-9.4,5.6,-10.9,-3.6,-11.0,-3.6,-9.0,-51.2,-9.7,-51.6,5.8,-46.6,11.0,49.1,11.0,51.6,8.8,51.3,6.6]]],
  bahari:[-2975.9,-6024.8,-0.8054,155.5,14.0,14,[[-77.8,7.0,77.8,7.0,77.3,-6.1,14.5,-7.0,-77.6,-4.0]]],
  bahari_west:[-3006.6,-6014.7,-1.1312,132.1,29.2,14,[[-62.6,14.6,-12.7,-1.1,63.0,14.6,66.1,1.2,-14.3,-14.6,-66.1,3.2]]],
  bahari_yard:[-2973.2,-5979.5,-1.3391,46.4,14.9,12,[[-23.0,-7.2,-23.2,7.5,23.2,7.5,23.2,-7.5]]],
  menaraSyahbandar:[-2884.4,-5935.1,0.2278,10.8,5.4,22,[[5.4,-2.7,-5.4,-2.7,-5.4,2.7,5.4,2.7]]],
  galanganVoc:[-2904.2,-5843.1,-1.3326,71.2,16.7,14,[[-35.4,7.4,35.4,8.4,35.6,-8.4,-35.6,-8.4]]],
  galangan_south:[-2890.5,-5782.1,-1.3345,54.1,14.7,14,[[-26.9,-7.3,-27.1,7.3,26.9,7.3,27.1,-7.3]]],
  mercureBatavia:[-2783.0,-5392.5,0.2709,88.2,77.6,46,[[-34.2,32.9,18.1,33.7,32.3,18.8,32.3,38.8,44.1,38.8,44.1,-38.8,32.4,-38.8,32.6,-19.0,17.6,-33.9,-12.0,-33.5,-36.1,-9.3,-44.1,-9.3,-44.1,9.5,-42.5,9.6,-42.9,23.9]]],
  chinatownPoint:[-2418.7,-4455.1,-0.4825,81.1,59.9,32,[[-25.7,-13.4,-25.8,-10.4,-40.0,-11.0,-40.6,29.9,40.6,29.9,40.2,-27.3,32.2,-26.8,32.2,-28.6,20.9,-29.5,-23.6,-29.9,-22.3,-13.5]]],
  ccp_tower:[-2393.4,-4483.3,-0.4743,24.4,14.7,92,[[-11.7,0.1,-12.2,7.4,11.6,7.4,12.2,5.4,11.4,0.6,8.8,-3.5,4.8,-6.3,0.1,-7.4,-4.8,-6.5,-8.9,-3.9]]],
  arsipNasional:[-2037.2,-3023.8,-1.4537,24.9,22.7,15,[[-12.4,-11.3,-12.4,11.3,12.4,11.3,12.4,-11.3]]],
  gerejaSion:[-1914.1,-4751.1,-1.2508,53.4,27.2,16,[[-26.6,-13.6,-26.7,13.6,10.4,13.6,10.4,4.3,26.7,4.3,26.7,-4.9,10.0,-4.9,10.1,-13.6]]],
  luarBatang:[-3172.6,-6344.8,-0.0541,37.8,37.7,14,[[-18.9,17.2,1.5,17.2,1.5,18.8,14.5,18.8,14.5,0.8,18.9,0.8,18.9,-18.8,-0.1,-18.8,-0.1,-8.3,-18.9,-8.3]]],
  harcoGlodok:[-2137.6,-4190.8,-1.2903,91.1,80.6,40,[[-45.5,-19.2,-45.6,30.1,-34.7,40.3,38.4,40.3,45.6,32.8,45.5,10.7,36.8,2.4,27.2,2.8,27.4,-5.8,30.9,-11.2,31.4,-16.5,29.8,-22.2,22.6,-29.1,17.3,-30.3,12.3,-29.6,8.8,-28.1,6.1,-25.1,6.0,-30.8,-17.7,-31.3,-17.4,-40.1,-30.4,-40.3,-30.7,-32.0,-32.2,-31.9]]],
  mangga_bridge:[-1250.5,-4941.6,-1.4019,82.8,23.8,15,[[-36.9,-5.4,-37.3,11.8,41.4,11.9,41.3,-11.9,-41.3,-11.9,-41.4,-5.2]]],
  luar_minaret_s:[-3197.7,-6306.9,0.1491,7.9,6.7,50,[[-3.9,3.3,3.9,3.3,3.9,-3.3,-3.9,-3.3]]],
  // Traced from satellite imagery, the map has no usable outline here.
  luar_minaret_n:[-3186.0,-6362.0,-1.5708,8.0,8.0,50,[[-4.0,4.0,-4.0,-4.0,4.0,-4.0,4.0,4.0]]],
  arsip_north:[-2077.0,-3041.5,-0.05,40.4,7.0,6,[[-20.2,-3.5,19.9,-3.5,20.2,3.5,-19.9,3.5]]],
  arsip_south:[-2070.0,-2998.5,0.0526,38.4,7.0,6,[[-18.8,-3.5,19.2,-3.5,18.8,3.5,-19.2,3.5]]],
  arsip_pavn:[-2038.5,-3047.5,-1.5708,13.0,13.0,8,[[-6.5,6.5,-6.5,-6.5,6.5,-6.5,6.5,6.5]]],
  arsip_pavs:[-2036.0,-2999.5,0.0,14.0,11.0,8,[[-7.0,-5.5,7.0,-5.5,7.0,5.5,-7.0,5.5]]],
  arsip_rear:[-2113.5,-3018.0,-1.5027,45.1,14.0,9,[[-22.5,7.0,-21.6,-7.0,22.5,-7.0,21.6,7.0]]],
  kotaIntan:[-2719.5,-5517.2,0.3339,31.2,4.0,10,[[-15.6,2.0,15.5,2.0,15.6,-2.0,-15.5,-2.0]]],
  gapuraPancoran:[-2286.5,-4289.5,0.8782,17.5,2.3,12,[[-8.8,-1.2,8.8,-1.2,8.8,1.2,-8.8,1.2]]],
  gerejaFatima:[-2552.8,-4130.5,-0.1644,66.6,35.8,12,[[-33.3,-17.9,33.3,-17.9,31.4,17.9,-32.0,16.3]]],
  dharmaBhakti:[-2476.5,-4128.0,1.2779,47.5,33.2,14,[[22.1,-16.6,23.8,16.6,-23.8,16.5,-23.8,-16.4]]],
  toasebio:[-2584.0,-4247.0,1.1479,22.4,20.6,22,[[11.2,10.3,-10.7,10.3,-11.2,-10.3,10.7,-10.3]]]
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf4f1e8,cream=0xe9dfc8,tile=0xb4603c,rust=0x9d5136,pane=0x3c5f73,shade=0x2f5a45,wood=0x5e3a28,grey=0xc9cbc6;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.42,.5,1,10),eight=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
const dome=new THREE.SphereGeometry(.5,20,8,0,2*pi,0,pi/2),point=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8);
// Half cylinders: a barrel roof along x, and a round window head facing z.
const barrel=new THREE.CylinderGeometry(.5,.5,1,20,1,false,0,pi).rotateZ(pi/2),head=new THREE.CylinderGeometry(.5,.5,1,16,1,false,-pi/2,pi).rotateX(-pi/2);
const north=(x,z)=>({x,z,yaw:pi}),south=(x,z)=>({x,z,yaw:0}),east=(x,z)=>({x,z,yaw:pi/2}),west=(x,z)=>({x,z,yaw:-pi/2});
const frame=(k,f,lit)=>k.frame(f.x,f.z,f.yaw,lit);
const traced=(p,points)=>vec(points.map(([x,z])=>local(p,x,z)));
const block=(k,path,y0,y1,wall,roof=rust,parapet=0)=>mass(k,path,y0,y1,{style:'plain',wall,roof,parapet});
const put=(k,geo,color,f,u,y,out,w,h,d,turn=0,lit=false)=>{const [x,z]=at(f,u,out);k.shape(geo,color,x,y,z,w,h,d,f.yaw+turn,false,lit);};
const lantern=(k,color,f,u,y,out,w,h,d)=>put(k,dome,color,f,u,y,out,w,h,d,0,true);
// Small warm lamp, and a steady share of rooms with the light on.
const bulb=(k,x,y,z,s=.5)=>k.light(0xffd18a,x,y,z,s,s,s);
const lived=(f,u,y,share)=>{const v=Math.sin(f.x*12.9+f.z*78.2+u*37.7+y*4.1)*43758.5;return v-Math.floor(v)<share;};
// Glass that is dark by day and warm at night: the centre of a shop pane
// (style 2) in the shared facade shader. `d` is its depth behind the face.
function lamp(k,f,u,y,out,w,h,{arch=false,d=.22}={}){
  const m=k.m,o=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2]];
  if(arch)for(let i=1;i<6;i++)o.push([w/2*Math.cos(i*pi/6),h/2+w/2*Math.sin(i*pi/6)]);
  o.push([-w/2,h/2]);m.c.setHex(pane);
  const add=(list)=>{
    const i=m.next;
    for(const [a,b,c] of list){const [x,z]=at(f,u+a,out-c);m.vertex(x,y+b,z,.5,.5,2);}
    for(let j=2;j<list.length;j++)m.indices.push(i,i+j-1,i+j);
  };
  add(o.map(([a,b])=>[a,b,0]));
  o.forEach(([a,b],i)=>{const [c,e]=o[(i+1)%o.length];add([[a,b,0],[a,b,d],[c,e,d],[c,e,0]]);});
}
// Ribbon window with some of its rooms lit.
function strip(k,f,len,y,h,color,{out=.14,share=.34,room=6}={}){
  const n=Math.max(1,Math.round(len/(k.detail?room:room*2.4)));
  frame(k,f)(color,0,y,out,len,h,.26);
  for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len;if(lived(f,u,y,share))lamp(k,f,u,y,out+.3,len/n-.5,h-.2);}
}

function slope(k,color,...points){
  const m=k.m,i=m.next;
  m.c.setHex(color);
  for(const [x,y,z] of points)m.vertex(x,y,z);
  for(let j=2;j<points.length;j++)m.indices.push(i,i+j-1,i+j);
}
// Hipped (or gabled) tile roof with pale ridges; w runs along the frame.
function tiles(k,f,w,d,y,h,color=tile,{over=.9,open=false,flat=0,cap=0xd9c3a4,top=color}={}){
  if(d>w)return tiles(k,{...f,yaw:f.yaw+pi/2},d,w,y,h,color,{over,open,flat,cap,top});
  const a=w/2+over,b=d/2+over,r=open?a:Math.max(flat,a-b+flat),P=(u,v,t)=>{const [x,z]=at(f,u,v);return [x,t,z];};
  for(const s of [-1,1]){
    slope(k,color,P(-s*a,s*b,y),P(s*a,s*b,y),P(s*r,s*flat,y+h),P(-s*r,s*flat,y+h));
    slope(k,open?white:color,P(s*a,s*b,y),P(s*a,-s*b,y),P(s*r,-s*flat,y+h),P(s*r,s*flat,y+h));
    if(k.detail&&cap)for(const t of open?[]:[-1,1])k.beam(cap,P(s*a,t*b,y+.1),P(s*r,t*flat,y+h+.1),.16);
  }
  if(flat)slope(k,top,P(-r,flat,y+h),P(r,flat,y+h),P(r,-flat,y+h),P(-r,-flat,y+h));
  else if(k.detail&&cap)k.beam(cap,P(-r,0,y+h+.1),P(r,0,y+h+.1),.24);
  slope(k,color,P(-a,b,y-.05),P(a,b,y-.05),P(a,-b,y-.05),P(-a,-b,y-.05));
}
// Hokkien roof: concave slopes, ridge and eaves sweeping up at both ends.
function swallow(k,f,w,d,y,h,color=0xa8542f,ridge=0xe4dccb,{lift=1.6,end=white}={}){
  const n=k.detail?10:4,a=w/2,b=d/2,P=(t,s)=>{
    const [x,z]=at(f,t*a,s*b),q=Math.abs(s),rise=lift*Math.abs(t)**3;
    return [x,y+h*((1-q)*.55+(1-q)**2*.45)+rise*(1-.55*q),z];
  };
  for(const s of [-1,1])for(let i=0;i<n;i++){
    const t=2*i/n-1,u=2*(i+1)/n-1;
    slope(k,color,P(t,s),P(u,s),P(u,s*.5),P(t,s*.5));slope(k,color,P(t,s*.5),P(u,s*.5),P(u,0),P(t,0));
    if(s>0)k.beam(ridge,P(t,0),P(u,0),.34);
  }
  for(const t of [-1,1]){
    slope(k,end,P(t*.94,1),P(t*.94,.5),P(t*.94,0),P(t*.94,-.5),P(t*.94,-1));
    if(k.detail)for(const s of [-1,1]){k.beam(ridge,P(t,0),P(t,s*.5),.24);k.beam(ridge,P(t,s*.5),P(t,s),.24);}
  }
}
// A row of windows: n openings over a length, with surround, shutters or an arched head.
function windows(k,f,len,n,y,w,h,{rim=0,arch=false,shut=0,cross=0,out=.1,skip,share=.42}={}){
  const g=frame(k,f);
  for(let i=0;i<n;i++){
    if(skip?.(i))continue;
    const u=((i+.5)/n-.5)*len;
    if(rim&&k.detail){g(rim,u,y,out,w+.55,h+.55,.24);if(arch)put(k,head,rim,f,u,y+h/2,out,w+.6,w+.6,.24);}
    if(lived(f,u,y,share))lamp(k,f,u,y,out+.23,w,h,{arch});
    else{g(pane,u,y,out+.12,w,h,.22);if(arch)put(k,head,pane,f,u,y+h/2,out+.12,w,w,.22);}
    if(!k.detail)continue;
    if(cross){g(cross,u,y,out+.24,.12,h,.1);g(cross,u,y+h*.18,out+.24,w,.12,.1);}
    if(shut)for(const s of [-1,1])g(shut,u+s*w*.74,y,out+.14,w*.44,h,.2);
  }
}
const gables=new Map();
// A gable front drawn as an outline in the plane of a wall.
function front(k,name,f,color,points,depth=.8,out=0){
  if(!gables.has(name))gables.set(name,new THREE.ExtrudeGeometry(new THREE.Shape(vec(points)),{depth:1,bevelEnabled:false}));
  put(k,gables.get(name),color,f,0,0,out,1,1,depth);
}
function pediment(k,f,w,y,h,color=white,depth=1,out=0){
  const n='tri'+w+'/'+h;
  if(!gables.has(n))gables.set(n,new THREE.ExtrudeGeometry(new THREE.Shape(vec([[-w/2,0],[w/2,0],[0,h]])),{depth:1,bevelEnabled:false}));
  put(k,gables.get(n),color,f,0,y,out,1,1,depth);
}
const columns=(k,f,xs,y0,y1,d,color=white,out=0)=>{for(const u of xs){put(k,post,color,f,u,(y0+y1)/2,out,d,y1-y0,d);if(k.detail){frame(k,f)(color,u,y1-.2,out,d*1.35,.4,d*1.35);frame(k,f)(color,u,y0+.2,out,d*1.35,.4,d*1.35);}}};
const spread=(n,w)=>Array.from({length:n},(_,i)=>(i/(n-1)-.5)*w);
const cornice=(k,path,y,color=white,by=.5,t=.6)=>block(k,grow(path,by),y-t/2,y+t/2,color,color);
// The same band as separate strips, for blocks round an open court.
const band=(k,path,y,color=white,by=.5,t=.6)=>walls(grow(path,by/2),(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(color,0,y,0,len+by,t,by));
function flag(k,f,u,y,out,h=5){
  const g=frame(k,f);
  g(0xd8dcdc,u,y+h/2,out,.14,h,.14);g(0xd5222a,u+1.1,y+h-.5,out,2,.65,.08);g(0xf7f5ef,u+1.1,y+h-1.15,out,2,.65,.08);
}

// Taman Fatahillah, the stone square between the museums, in world metres.
const square=[[-2489,-5151],[-2387,-5179],[-2365,-5122],[-2357,-5108],[-2461,-5081],[-2476,-5084]].map(([x,z])=>{
  const [a,b]=local({x:plans.fatahillah[0],z:plans.fatahillah[1],angle:plans.fatahillah[2]},x,z);return new THREE.Vector2(a,b);
});
function fatahillah(k,p){
  // Old town hall: long white front, green windows, dormers and the cupola.
  const bx=-.6,bz=-7.6,f=north(bx,-15.9),g=frame(k,f);
  block(k,rect(bx,bz,74,16.6),0,12.6,white);cornice(k,rect(bx,bz,74,16.6),12.5);
  tiles(k,south(bx,bz),74,16.6,12.8,6.4,tile,{over:1.1});
  for(const y of [3.4,9.2]){
    for(const s of [-1,1])windows(k,{...f,x:bx+s*22.4},29,k.detail?7:4,y,1.8,y<5?3.4:3,{rim:0xffffff,shut:shade,cross:0xdfe3da});
    windows(k,south(bx,.7),70,k.detail?16:8,y,1.7,3,{shut:shade});
  }
  g(0xdcd6c8,0,.5,.2,74.4,1,.6);g(0xe5dfd0,0,6.4,.1,74.2,.35,.4);
  for(const s of [-1,1])for(const u of [12,26]){
    const d={x:bx+s*u,z:-14.2,yaw:pi};frame(k,d)(white,0,14.8,0,2,2.2,2.4);frame(k,d)(shade,0,14.9,1.22,1.1,1.3,.14);pediment(k,d,2.6,15.9,1.1,white,2.6,-1.2);
  }
  for(const s of [-1,1])k.box(white,bx+s*37.2,20,bz,1.4,2.6,2);
  // Portico with a loggia over three arches.
  const o=north(bx,-19.6),q=frame(k,o);
  block(k,rect(bx,-17.6,15,4.2),0,12.8,white,white);pediment(k,o,16.6,13,4.6,white,5,-4.4);pediment(k,o,13,13.6,3,0xd9d3c5,.1,.62);
  windows(k,o,12.6,3,2.4,2.7,4,{arch:true,rim:0xe5dfd0});windows(k,o,12.6,3,9.6,2.7,4.4,{cross:white});
  columns(k,o,spread(4,13.4),7.2,12.6,.9,white,.5);q(white,0,6.9,.6,15.6,.8,1.6);q(white,0,12.8,.6,16.4,.7,1.6);
  for(let i=0;i<4;i++)q(0xc9c2b2,0,.9-i*.22,1+i*.6,11,.22,1.4+i*.3);
  // Octagonal cupola with a slate dome and weather vane.
  put(k,eight,0x8b9aa0,south(bx,bz),0,19.3,0,5.4,2,5.4);put(k,eight,0xdfe3e0,south(bx,bz),0,21.6,0,4,3.4,4);
  for(let i=0;i<8;i++){const a=i*pi/4;k.frame(bx+Math.sin(a)*1.9,bz+Math.cos(a)*1.9,a)(0x3d4d50,0,21.7,0,.9,2.4,.16);}
  put(k,eight,0x8b9aa0,south(bx,bz),0,23.5,0,5,.5,5);k.shape(dome,0x71848c,bx,23.7,bz,4.4,4.6,4.4);k.shape(post,0x71848c,bx,26.7,bz,.7,1.8,.7);k.shape(point,0xc9a04e,bx,28.6,bz,.4,2.2,.4);
  // Lower wings at both ends.
  for(const [x,z,w,d] of [[-44.6,-6.4,14,16],[44,-11.2,13.4,14],[45.8,7.2,10.6,22]]){
    block(k,rect(x,z,w,d),0,6.6,white);tiles(k,south(x,z),w,d,6.7,4.2,0xb96844);
    windows(k,north(x,z-d/2),w,z>0?0:3,3.2,1.7,2.8,{shut:shade});windows(k,south(x,z+d/2),w,3,3.2,1.6,2.6,{shut:shade});
  }
  windows(k,east(51.1,1),30,6,3.2,1.6,2.6,{shut:shade});windows(k,west(-51.6,-6.4),14,3,3.2,1.6,2.6,{shut:shade});
  // Water house on the square, where the pale bands of the paving meet.
  const [x,z]=local(p,-2434,-5137);
  mass(k,square,0,.16,{style:'plain',wall:0xa39a89,roof:0xa39a89,parapet:0});
  k.shape(eight,0xc9c1af,x,.18,z,14,.1,14);
  for(const [a,b] of [[-2487,-5150],[-2449,-5161],[-2404,-5170],[-2387,-5152],[-2375,-5110],[-2425,-5104],[-2447,-5108],[-2478,-5124]]){
    const [u,v]=local(p,a,b);k.frame((x+u)/2,(z+v)/2,Math.atan2(u-x,v-z))(0xc9c1af,0,.17,0,1,.1,Math.hypot(u-x,v-z));
  }
  k.shape(eight,0xb9b4a6,x,.25,z,9,.5,9);k.shape(eight,white,x,2,z,4.6,3.4,4.6);k.shape(eight,0xe5dfd0,x,3.9,z,5.4,.5,5.4);k.shape(dome,0xe9e4d6,x,4.1,z,4.6,3.4,4.6);k.shape(point,0xc9a04e,x,6.4,z,.5,1.4,.5);
  for(let i=0;i<4;i++){const a=i*pi/2-p.angle;k.frame(x+Math.sin(a)*2.15,z+Math.cos(a)*2.15,a)(0x4e5a55,0,1.5,0,1.1,2,.2);}
  if(k.detail)for(const s of [-1,1]){const c={x:bx+s*13,z:-23,yaw:pi};frame(k,c)(0x4d5254,0,.7,0,.8,.8,3.2);frame(k,c)(0x8d897c,0,.3,0,1.6,.6,2);}
}

function wayang(k,p){
  // Two white gabled houses side by side on the square.
  const a=east(43.5,0),b=east(43.5,12.3),h=9.4;
  for(const [f,z] of [[a,0],[b,12.3]]){block(k,rect(0,z,87,12),0,h,white);tiles(k,south(0,z),86,12,h,5,tile,{over:.1,open:true});}
  // North house: taller, broad shoulders and a balcony.
  front(k,'wayangNorth',a,white,[[-6.1,0],[6.1,0],[6.1,10],[5.2,10],[1.9,14.2],[1.9,15.3],[1.2,16],[-1.2,16],[-1.9,15.3],[-1.9,14.2],[-5.2,10],[-6.1,10]],1.1,-.2);
  front(k,'wayangSouth',b,white,[[-6.1,0],[6.1,0],[6.1,9.4],[5.4,9.4],[1.1,13.8],[.7,14.8],[.45,15.2],[.45,16.2],[-.45,16.2],[-.45,15.2],[-.7,14.8],[-1.1,13.8],[-5.4,9.4],[-6.1,9.4]],1.1,-.2);
  const g=frame(k,a),q=frame(k,b),s={rim:0xffffff,out:.95};
  windows(k,{...a,x:a.x,z:0},9.6,3,2.6,1.5,2.7,{...s,skip:i=>i===1});windows(k,a,9.6,3,7.4,1.4,2.7,{...s,skip:i=>i===1});
  windows(k,a,1,1,12.3,1.6,1.6,{...s,shut:shade});windows(k,a,1,1,7.6,1.7,3,{...s});
  g(0x26302b,0,2.2,1.1,2,4.3,.3);g(0x2c3a34,0,4.9,2,4.2,.25,2.2);g(white,0,6,1.7,3.4,.9,1.6);g(0x2c3a34,0,9.5,1.7,3,.25,1.6);
  windows(k,b,10.2,3,7.5,1.7,2.8,{...s,arch:true,cross:0x2c4537});windows(k,{...b,z:b.z-1.7},6.8,2,2.6,1.7,2.8,{...s,cross:0x2c4537});
  windows(k,b,1,1,11.6,1.6,1.7,{...s});
  // The southern house has the museum door under a small pediment.
  const door={...b,z:b.z+3.8};frame(k,door)(0x24302a,0,2,1,1.6,3.6,.3);columns(k,door,[-1.2,1.2],0,3.9,.4,white,1.3);frame(k,door)(white,0,4.1,1.3,3.2,.4,.9);pediment(k,door,3.4,4.3,1,white,.9,.8);
  for(const f of [g,q])f(0xe2dccd,0,5.3,.95,12,.3,.3);
  frame(k,b)(0x1f5fa8,-5.4,5.6,1.15,3.4,1.8,.25);wordmark(k,'Museum',44.95,6.1,17.7,.6,pi/2);wordmark(k,'Wayang',44.95,5.35,17.7,.7,pi/2);
  frame(k,b)(0x8a8d8a,4.9,8.6,2,.1,.1,2.4);flag(k,b,4.9,6.6,2.2,3.2);
  for(const [f,z] of [[north,-6.05],[south,18.35]])windows(k,f(0,z),82,k.detail?14:7,6.6,1.5,2.2);
  }

function seniRupa(k,p){
  // Former court of justice: low wings, a Doric temple front, garden courts.
  const bar=(x,z,w,d,h=6.6)=>{block(k,rect(x,z,w,d),0,h,white);tiles(k,south(x,z),w,d,h+.1,3.6,0xc0694a,{over:.8});};
  k.box(0x6f9450,0,.12,-6,60,.2,44);
  bar(-29.8,-9,8.6,48);bar(-2,-9,17,48);bar(30,-9,8.6,48);
  const wing=rect(0,22,71.6,10);block(k,wing,0,8,white);cornice(k,wing,8);tiles(k,south(0,22),70,9,8.3,2.6,0xc0694a,{over:.1});
  for(const s of [-1,1]){block(k,rect(s*30,24.5,12,9),0,9,white);cornice(k,rect(s*30,24.5,12,9),9);tiles(k,south(s*30,24.5),11,8,9.3,2,0xc0694a,{over:0});}
  for(const s of [-1,1]){
    const f=south(s*16.2,27.1),e=south(s*30,29.05);
    windows(k,f,15,4,2.9,1.7,3.5,{rim:0xffffff,cross:0xb9cabd});windows(k,f,15,4,6.4,1.5,.9);
    windows(k,e,10,3,2.9,1.7,3.5,{rim:0xffffff,cross:0xb9cabd});windows(k,e,10,3,6.6,1.5,.9);
    frame(k,f)(0xe1dccf,0,5,.15,15.4,.3,.3);
    windows(k,{x:s*34.4,z:-8,yaw:s*pi/2},46,k.detail?11:5,3,1.6,2.9,{shut:shade});
  }
  for(const [x,s] of [[-25.4,1],[-10.6,-1],[6.6,1],[25.6,-1]])windows(k,{x,z:-9,yaw:s*pi/2},44,k.detail?10:4,2.9,1.5,2.8);
  // Portico: eight fluted columns under a wide pediment.
  const f=south(1.1,34.4);
  k.box(0xd8d3c6,1.1,.5,31.5,21,1,8.4);for(let i=0;i<3;i++)k.box(0xcdc7b8,1.1,.65-i*.25,36.2+i*.7,22+i,.3,.9);
  block(k,rect(1.1,28.4,19,3.4),0,9.4,0xe9e4d6,white);columns(k,f,spread(8,17.6),1,9.4,1.25,white,-.4);
  frame(k,f)(white,0,10,-3,20.4,1.4,7.6);frame(k,f)(0xe2dccd,0,10.9,-3,21.2,.4,8.4);pediment(k,f,21.2,11.1,3.5,white,12,-11);pediment(k,f,16.6,11.5,2.4,0xdcd6c7,.12,1.03);
  windows(k,{...f,z:30.2},16,3,4,2.2,5);
  wordmark(k,'MUSEUM SENI RUPA DAN KERAMIK',1.1,10,35.35,.95,0,'#4b5750');
  if(k.detail)for(const [x,z] of [[-19,-20],[-17,-6],[-20,6],[12,-22],[14,-9],[18,2],[13,10]])k.tree(x,z,7+x%2);
  if(k.detail)for(const s of [-1,1])for(let i=0;i<2;i++){const [x,z]=[1+s*(13+i*9),41];k.shape(post,0x9b8a70,x,4.5,z,.6,9,.6);for(let j=0;j<6;j++){const a=j*pi/3;k.beam(0x5d8a48,[x,9,z],[x+2.4*Math.sin(a),8.2,z+2.4*Math.cos(a)],.28);}}
}

function cafeBatavia(k,p){
  // Dark green cafe front under an awning, timber louvre floor above.
  const c=rect(0,0,26,22.4);
  block(k,c,0,4.6,0xe5dcc6);block(k,c,4.6,9.4,0xeadfc4);cornice(k,c,4.8,0xf3ecda,.4,.5);cornice(k,c,9.4,0xf3ecda,.9,.3);
  for(const s of [-1,1])tiles(k,south(s*6.5,0),13,22.4,9.6,3.8,0xc4704b,{over:1});
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},g=frame(k,f),n=Math.round(len/(k.detail?1.9:4.5)),shop=yaw>.5||Math.abs(yaw)>2.6;
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*(len-1.4);k.frame(x,z,yaw,6)(i%4===1?0xd8c79a:0x5c4433,u,7,.12,len/n*.8,3.4,.26);}
    if(k.detail)for(let i=0;i<=n;i+=2)g(0xf3ecda,(i/n-.5)*(len-1.4),7,.3,.3,4,.34);
    g(0x4a3428,0,5.35,.3,len-1,.2,.3);
    if(!shop){windows(k,f,len,5,2.4,1.8,3.2,{shut:shade});return;}
    g(0x23493a,0,2,.12,len-1,3.9,.3);strip(k,f,len-3,2,2.6,0x5f756a,{out:.3,share:.6,room:3});
    for(let i=0;i<6;i++)g(0x1d4032,(i/5-.5)*(len-2),2,.42,.35,3.9,.2);
    const [u0,v0]=at(f,-len/2,.4),[u1,v1]=at(f,len/2,.4),[u2,v2]=at(f,len/2,3),[u3,v3]=at(f,-len/2,3);
    slope(k,0x2d6b4c,[u0,4.5,v0],[u1,4.5,v1],[u2,3.3,v2],[u3,3.3,v3]);g(0x2d6b4c,0,3.05,3,len,.55,.1);
    sign(k,f,'CAFE BATAVIA',3.95,1.15,'#ffffff',3);
    if(k.detail)for(const u of [-8,8]){const [a,b]=at(f,u,5);k.shape(point,0x2d6b4c,a,2.7,b,3,.8,3);k.box(0xd9d5c9,a,1.3,b,.12,2.6,.12);}
  });
  flag(k,east(13,0),0,6,1.3,3.4);
}

function jasindo(k,p){
  // White office with slender window groups under a tall tiled roof.
  const h=15.4,c=p.path;
  block(k,c,0,h,0xf1eee4);cornice(k,c,4.9,0xe6e1d3,.35,.5);cornice(k,c,h,0xf6f3ea,1.3,.5);
  tiles(k,south(0,0),37.3,16.8,h+.3,6.2,0xb65f43,{over:1.6});
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},g=frame(k,f),n=Math.round(len/5.2);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*(len-1.6);
      for(const [y,t] of [[2.6,2.8],[7.4,3.2],[12,3.2]])windows(k,{...f,x:at(f,u,0)[0],z:at(f,u,0)[1]},3.4,k.detail?3:1,y,k.detail?.75:2.6,t);
      if(k.detail)g(0xe6e1d3,u,9.7,.2,3.6,.5,.3);
    }
    if(k.detail)for(let i=0;i<=n;i++)g(0xfaf8f1,(i/n-.5)*(len-1.6),9.9,.15,.6,9.6,.5);
  });
  for(const s of [-1,1]){k.box(0xb65f43,s*9.4,21.7,0,1.7,2.4,1.7);k.shape(hip,0x7e8a88,s*9.4,23.6,0,2.4,1.5,2.4);k.shape(point,0x7e8a88,s*9.4,24.6,0,.25,1.2,.25);}
  for(const s of [-1,1])for(const u of [-3,3]){const f={x:u,z:s*5.4,yaw:s>0?0:pi};frame(k,f)(0x8d4a35,0,18,0,2.4,1,1.8);}
  wordmark(k,'GEDOENG JASINDO',19.3,14.1,0,1.1,pi/2,'#4d5250');wordmark(k,'GEDOENG JASINDO',0,14.1,-9.05,1.1,pi,'#4d5250');
}

function dasaad(k,p){
  // Corner tower with an open lookout, broad eaves on exposed rafters.
  const c=p.path,h=13.6,red=0x9a5a38;
  block(k,c,0,h,0xf3f1ea);cornice(k,c,4.6,0xe3dfd2,.3,.4);
  tiles(k,south(-2.9,-2.8),18.8,16.8,h+.2,3.4,0xbb6643,{over:1.5});tiles(k,south(0,8.4),24.6,5.6,h+.2,2.2,0xbb6643,{over:1.3});
  walls(c,(a,b,len,x,z,yaw)=>{
    if(len<6)return;
    const f={x,z,yaw},n=Math.round(len/4.2);
    for(const [y,t] of [[2.4,2.6],[6.8,2.8],[11,2.4]])windows(k,f,len-1.4,n,y,2,t,{rim:0x8a5233,cross:0xe7dfcf});
    if(k.detail)for(let i=0;i<len/1.5;i++)frame(k,f)(0xe8e3d6,(i+.5)*1.5-len/2,h-.1,.9,.3,.35,1.6);
  });
  const t=rect(-9.6,-8.6,6.2,6.2);
  block(k,t,0,18.6,0xf6f4ee,0xf6f4ee,.6);cornice(k,t,14.2,0xe3dfd2,.35,.4);k.shape(hip,red,-9.6,19.9,-8.6,6.8,1.6,6.8);k.shape(point,0xb9793f,-9.6,21.2,-8.6,.4,1.2,.4);
  walls(t,(a,b,len,x,z,yaw)=>{const f={x,z,yaw};windows(k,f,1,1,16.8,3.6,1.9);windows(k,f,3.6,2,10.8,1.1,2.4,{rim:0x8a5233});windows(k,f,3.6,2,6.6,1.1,2.6,{rim:0x8a5233});});
  wordmark(k,'DASAAD MUSIN BUILDING',2.4,4.7,-11.75,.75,pi,'#5b4a3c');wordmark(k,'DASAAD MUSIN CONCERN',-12.85,4.7,2,.75,-pi/2,'#5b4a3c');
}

function kantorPos(k,p){
  // Post office: white bands and piers round a court, raised centre block.
  const h=10.4,W=27.3,D=25.5,roof=0xb7b8b2;
  k.box(0x7c9a62,0,.12,0,20,.2,18);
  for(const [x,z,w,d] of [[-18.7,0,17.2,51],[18.7,0,17.2,51],[0,-17.6,20.4,15.8],[0,17.6,20.4,15.8]]){block(k,rect(x,z,w,d),0,h,white,roof);tiles(k,south(x,z),w,d,h+.5,2.2,roof,{over:.2,cap:0xcfd0ca});}
  band(k,p.path,h+.1,0xfaf8f2,1,.7);band(k,p.path,5.3,0xfaf8f2,.7,.5);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},n=Math.round(len/(k.detail?3.2:7));
    for(const y of [2.7,7.8])windows(k,f,len-2,n,y,k.detail?2:4.6,3.2,{cross:0xe4e4de});
    if(k.detail)for(let i=0;i<=n;i++)frame(k,f)(0xfaf8f2,(i/n-.5)*(len-2),5.4,.2,.6,10.2,.7);
  });
  const f=east(W,0),g=frame(k,f);
  g(white,0,6.8,-3,19,13.6,8);g(0xfaf8f2,0,13.7,-3,20.4,.6,9.4);g(white,0,14.6,-1.4,11,1.6,3);
  windows(k,{...f,x:W+1},16.6,k.detail?7:4,9.2,1.4,5.2,{cross:0xe4e4de});windows(k,{...f,x:W+1},14,3,2.6,3,4.2);
  g(0xfaf8f2,0,5.4,2.4,18,.5,3.4);for(const u of [-6,0,6])g(0xe15a2b,u,4.6,4,2.2,.5,.1);
  for(const s of [-1,1])g(white,s*(D-4),6.1,0,8.4,12.2,2.4);
  wordmark(k,'POS IND',W+.5,14.7,0,1.3,pi/2,'#e15a2b');wordmark(k,'KANTOR POS',W+1.25,12.7,0,.9,pi/2,'#5a4a42');flag(k,f,0,15.2,-2,6);
  trees(k,f,6,9.4,9,6);
}

function bankIndonesia(k,p){
  // Neo-renaissance bank round two courts, red tile skirts and mint flats.
  const h=11.6,mint=0xa9d6c4,red=0xa24f3c,bars=[[0,-20.6,102,32.4],[-.5,33,101.4,18],[-44.6,9.5,13.2,29],[10.8,9.5,14,29]];
  k.box(0xcbb794,-17,.12,10,40,.2,30);k.box(0xcbb794,34,.12,9,32,.2,26);
  for(const [x,z,w,d] of bars){block(k,rect(x,z,w,d),0,h,white);tiles(k,south(x,z),w,d,h+.3,3.4,red,{over:.6,flat:Math.min(w,d)*.24,top:mint,cap:0xe9dccb});}
  if(k.detail)k.shape(eight,0xdedccd,-17,.6,10,5,1,5);
  const ring=vec([[-51,-36.8],[-51,42],[50.2,42],[50.2,24],[51,-4.4],[51,-36.8]]);
  for(const path of [rect(0,-20.6,102,32.4),rect(-.5,33,101.4,18)])cornice(k,path,h,0xfaf8f1,.7,.6);
  for(const [f,len] of [[north(-31.6,-36.8),38],[north(30.6,-36.8),40],[west(-51,2),76],[south(-.5,42),98],[east(51,-20.6),30],[east(50.2,33),16]]){
    const n=Math.round(len/(k.detail?4.2:8.5)),g=frame(k,f);
    windows(k,f,len,n,3.1,1.8,2.8,{rim:0xffffff,arch:true});windows(k,f,len,n,8.2,1.9,3.2,{rim:0xffffff,cross:0xe9e6da});
    g(0xe3dfd2,0,5.6,.2,len,.5,.5);g(0xdcd7c8,0,.7,.2,len,1.4,.6);
    if(k.detail)for(let i=0;i<=n;i++)g(0xfaf8f1,(i/n-.5)*len,8.4,.2,.6,5.4,.45);
  }
  for(const [x,z] of [[-50,41],[-22,42],[49,41],[-50,-36]]){k.shape(drum,white,x,h+2.4,z,3,3.4,3);k.shape(dome,0xe2ded0,x,h+4,z,3.4,2.6,3.4);}
  // Entrance: four ionic columns between two stepped towers.
  const f=north(-.8,-41.6),g=frame(k,f);
  g(white,0,7.4,-5,24.4,14.8,10.6);g(0xfaf8f1,0,15,-5,25.4,.7,11.6);g(white,0,16.8,-5.5,15,3,8);g(0xfaf8f1,0,18.4,-5.5,16,.5,9);tiles(k,{...f,z:-36},14,7.6,18.6,2.4,red);
  g(0x434c4a,0,8,.35,12.6,7,.2);columns(k,f,spread(4,12),4.6,11.6,1.15,white,1.4);g(white,0,12.4,1,15,1.5,2.4);g(white,0,2.2,1.4,14.6,4.4,2.6);
  for(let i=-1;i<=1;i++){lamp(k,f,i*4,8,.58,2.4,5.6);if(k.detail)for(const u of [-.4,.4])g(0xe9e6da,i*4+u,8,.62,.12,5.6,.1);}
  if(k.detail)for(let i=-2;i<=2;i++)g(0x7d8783,i*2.6,16.8,-1.45,1.4,1.3,.12);
  for(const s of [-1,1]){g(white,s*10.2,8.4,1.2,4.6,16.8,3);g(0xfaf8f1,s*10.2,17,1.2,5.4,.5,3.8);g(0x56605c,s*10.2,8,2.75,1,6,.14);flag(k,f,s*10.2,17.2,1,6);}
  g(0x1f2422,0,2.6,2.9,13,3.2,.3);wordmark(k,'MUSEUM',-.8,3.4,-44.75,1.05,pi,'#d8b45a');wordmark(k,'BANK INDONESIA',-.8,1.95,-44.75,1.05,pi,'#d8b45a');
}

function bankMandiri(k,p){
  // Trading company of 1933: stepped centre with tall slits, long loggias.
  const wall=0xd7e1e6,pale=0xf6f7f5,h=14,roof=0xa9aca6;
  block(k,p.path,0,h,wall,roof,1.2);cornice(k,p.path,h+1,pale,.6,.5);
  for(const [x,z,w,d] of [[0,-20,70,13],[-37.8,2,12,58],[38.6,2,12,58]]){block(k,rect(x,z,w,d),h,h+2.6,0xd9dcd9,roof);tiles(k,south(x,z),w,d,h+2.7,1.6,0x9fa29c,{over:.5,cap:0xbfc2bc});}
  const s={rim:pale};
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const f={x,z,yaw},g=frame(k,f),n=Math.max(2,Math.round(len/(k.detail?3.8:8)));
    windows(k,f,len-1,n,3,2,3.6,s);windows(k,f,len-1,n,9.6,1.7,5,s);g(pale,0,5.9,.4,len,.6,1);
    if(k.detail)for(let i=0;i<=n;i++)g(pale,(i/n-.5)*(len-1),9.6,.25,.5,6.4,.6);
  });
  const f=north(.4,-37.4),g=frame(k,f);
  g(wall,0,9.4,-2,15,18.8,7);g(pale,0,19,-2,16,.7,8);g(wall,0,20.3,-2,11.4,2,6);g(pale,0,21.4,-2,12,.4,6.6);
  for(const e of [-1,1]){g(wall,e*10.6,7.6,-1.4,6.4,15.2,6);g(pale,e*10.6,15.4,-1.4,7,.5,6.6);g(0x36454c,e*10.6,9.4,1.7,.8,5,.14);g(0x27323a,e*10.6,2.6,1.7,2.8,4.6,.2);}
  for(let i=-2;i<=2;i++){lamp(k,f,i*2.3,8,1.7,1.1,8.4);g(0x33434b,i*2.3,17,1.6,1.1,2.2,.2);}
  g(pale,0,14.2,1.9,14.4,2.8,.6);wordmark(k,'NEDERLANDSCHE',.4,14.85,-39.65,.95,pi,'#27323a');wordmark(k,'HANDEL-MAATSCHAPPIJ N.V.',.4,13.6,-39.65,.95,pi,'#27323a');
  g(0xcfd2ce,0,.6,3,12,1.2,2.8);g(0x27323a,0,2.4,1.7,5,2.6,.2);wordmark(k,'MUSEUM MANDIRI',.4,5.1,-39.5,.9,pi,'#1f4f8f');
  for(const e of [-1,1])flag(k,f,e*10.6,15.6,-1,5);
  k.box(0x7c9a62,0,.14,8,50,.24,24);if(k.detail)for(let i=0;i<4;i++)k.tree(-18+i*12,8+i%2*6,6);
}

function stasiunKota(k,p){
  // Beos: two long white floors, the great arched window and barrel halls.
  const trim=0x7f97a3,dark=0x3d4c55,pale=0xf6f5f0,h=11.6;
  for(const s of [-1,1]){
    const c=rect(-83.4,s*33.4,25,39.4);
    block(k,c,0,h,pale,0xdcdcd6,1);cornice(k,c,h+.6,trim,.5,.5);cornice(k,c,5.8,trim,.35,.4);
    const f=west(-95.9,s*33.4),n=k.detail?9:5;
    windows(k,f,37,n,8.8,2.9,2,{cross:pale});windows(k,f,37,n,3.6,2.9,2.4,{cross:pale});frame(k,f)(dark,0,.8,.2,39.2,1.6,.4);frame(k,f)(0x8f7d6b,0,2,.1,39.2,.8,.4);
    if(k.detail)for(let i=0;i<=n;i++)frame(k,f)(trim,(i/n-.5)*37,8.7,.2,.5,2.6,.4);
    // Stair towers beside the hall.
    k.box(pale,-94.5,7.2,s*17,6,14.4,6.4);k.box(trim,-94.5,14.6,s*17,6.6,.5,7);k.box(0x4d6470,-97.6,8.6,s*17,.2,7,1.4);
    const e={x:-83.4,z:s*53.2,yaw:s>0?0:pi};windows(k,e,20,4,8.6,2.9,2.2);frame(k,e)(trim,0,5,2,15,.5,4);windows(k,e,14,3,2.4,2.8,3.8);
  }
  // Long concourse roof behind the front and the cross hall.
  block(k,rect(-64,0,13.6,106),0,9,pale,0xd5d6d1);k.shape(barrel,0xe4e6e3,-64,9,0,106,13,14.4,pi/2);
  block(k,rect(-54,0,6,106),0,6,0xd9d6cc,0x9b5a45);
  block(k,rect(-81.5,-1.2,46.6,25),0,9.4,pale,0xd5d6d1);k.shape(barrel,0xeceeeb,-81.4,9.4,-1.2,46.8,22,23.6);
  const f=west(-105,-1.2),g=frame(k,f);
  put(k,head,trim,f,0,9.4,.3,25,23.4,.9);put(k,head,pale,f,0,9.4,.55,23.4,21.8,1);put(k,head,trim,f,0,9.4,.8,18.6,18,.9);put(k,head,dark,f,0,9.4,1,17,16.4,.8);
  g(pale,0,4.7,.4,25,9.4,1);g(dark,0,8.6,1,17,2.6,.8);
  const l=k.frame(f.x,f.z,f.yaw,6);
  for(const u of [-3.4,0,3.4])l(0x8fa9b3,u,11.6,1.35,2.6,6.4,.14);for(const u of [-6.4,6.4])l(0x8fa9b3,u,10.4,1.35,2,3.4,.14);l(0x8fa9b3,0,16,1.35,6,1.4,.14);
  if(k.detail){for(let i=-4;i<=4;i++)g(pale,i*1.7,9+(1-(i/5)**2)*3.6,1.5,.18,(1-(i/5)**2)*7.6+1.6,.12);for(const y of [10,12.4,14.8])g(pale,0,y,1.5,y>14?9.6:14.4-(y-10)*.8,.18,.12);}
  g(pale,0,6.2,3.6,24,.9,6.4);g(trim,0,6.85,3.6,24.6,.4,7);g(pale,0,7.6,6.4,19,1.5,.4);wordmark(k,'STASIUN JAKARTAKOTA',-111.7,7.65,-1.2,1.35,-pi/2,'#2c3a42');
  for(const u of [-11,-5.5,5.5,11])g(0x8f7d6b,u,2.9,6,.9,5.8,.9);g(dark,0,2.7,1,19,5,.4);l(0xd9c08a,0,2.6,1.25,17,4,.1);
  // Platform awnings along both sides of the tracks.
  for(const [x,z,w,d] of [[7,-47,118,6],[24,52.6,158,6.4]]){k.box(0xd8d9d4,x,5.6,z,w,.5,d);for(let i=0;i<(k.detail?16:6);i++)k.box(0x7f8a8e,x-w/2+4+i*(w-8)/(k.detail?15:5),2.8,z,.35,5.6,.35);k.box(0xb9b5a9,x,.55,z,w,1.1,d-1);}
}

function tokoMerah(k,p){
  // The red shop: brick front, dark timber sashes, one steep tiled roof.
  const brick=0xb87a75,frameColor=0x4d2f2a,h=11.4;
  const main=rect(18.2,0,19.8,26);
  block(k,main,0,h,brick);cornice(k,main,h,frameColor,.55,.6);tiles(k,{x:18.2,z:0,yaw:pi/2},26,19.8,h+.3,7,0xc06a49,{over:.35,open:true});
  for(const s of [-1,1]){const e={x:18.2,z:s*13.05,yaw:s>0?0:pi};pediment(k,e,20.6,h+.2,7.5,brick,.5,-.1);k.box(white,18.2,h+8,s*13,1.2,1.4,1);k.box(white,27.8,h+1,s*13,.9,1.6,.9);}
  block(k,rect(2,.4,13,17),0,8.6,cream);tiles(k,south(2,.4),13,17,8.7,4.4,0xb1603f);block(k,rect(-16.2,0,24,26),0,8.8,0xe5d3c4);tiles(k,south(-16.2,0),24,26,8.9,6,0xb1603f);
  const f=east(28.1,0),g=frame(k,f),s={rim:frameColor,cross:0x8d7a68};
  windows(k,f,24.6,6,8.2,2,3.5,{...s});windows(k,f,24.6,6,3.1,2,4.4,{...s,skip:i=>i===2||i===3});
  for(const u of [-2.05,2.05]){g(frameColor,u,3,.2,2.9,6,.3);g(0x8a5a33,u,2.4,.38,2.1,4.4,.2);g(0x3a4543,u,5.1,.38,2.1,1,.2);if(k.detail)for(const e of [-.55,.55])g(0xb98a4b,u+e,2.3,.5,.7,3,.1);}
  g(0x6f3539,0,.4,.2,26.4,.8,.5);g(0x9c5054,0,5.95,.12,26,.25,.3);
  if(k.detail)for(let i=1;i<14;i++)g(0xc98084,0,i*.8,.06,25.9,.07,.1);
  for(const z of [-13,13])windows(k,{x:18.2,z,yaw:z>0?0:pi},17,4,8.2,1.7,3,{...s});
  windows(k,south(-16.2,13.05),22,5,4.4,1.8,3,{shut:shade});windows(k,north(-16.2,-13.05),22,5,4.4,1.8,3,{shut:shade});
  wordmark(k,'TOKO MERAH',28.5,6.55,-8.6,.6,pi/2,'#f1dfd3');
}

function chartered(k,p){
  // Rusticated white bank with an arcade and a round corner under a copper dome.
  const h=15.2,stone=0xf0eee6,c=p.path;
  block(k,c,0,h,stone,0xb8b4a8,1.1);cornice(k,c,h,0xfaf8f1,.8,.7);cornice(k,c,4.9,0xfaf8f1,.4,.5);
  tiles(k,south(-3,.2),90,16.4,h+.2,5.4,0xb65c3e,{over:.1});
  walls(c,(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const f={x,z,yaw},g=frame(k,f),n=Math.max(2,Math.round(len/(k.detail?4.4:9))),arcade=len>60&&Math.abs(yaw)<.3;
    windows(k,f,len-2,n,2.2,arcade?2.6:1.8,arcade?2.2:2.8,{rim:0xfaf8f1,arch:arcade});
    for(const y of [7.4,12])windows(k,f,len-2,n,y,2.2,3,{rim:0xfaf8f1,cross:0xe5e2d7});
    if(k.detail){for(let i=1;i<6;i++)g(0xdedacb,0,i*.85,.08,len,.1,.12);for(let i=0;i<=n;i++)g(0xfaf8f1,(i/n-.5)*(len-2),9.8,.2,.7,9.2,.5);}
  });
  for(const [x,w] of [[-30,14],[14,14]]){const f=south(x,11);frame(k,f)(stone,0,8.4,.7,w,16.8,1.6);frame(k,f)(0xfaf8f1,0,17,.7,w+.8,.5,2.2);windows(k,{...f,z:12.5},w-2,3,7.6,2.2,3,{cross:0xe5e2d7});windows(k,{...f,z:12.5},w-2,3,12,2.2,3,{cross:0xe5e2d7});windows(k,{...f,z:12.5},w-2,3,2.2,2.6,2.2,{arch:true});}
  const x=47.4,z=6.8;
  k.shape(drum,stone,x,8.2,z,11,16.4,11);for(const [y,d] of [[15.6,12.6],[5,11.8],[16.6,12.2]])k.shape(drum,0xfaf8f1,x,y,z,d,.6,d);
  for(let i=0;i<5;i++){const a=-.45+i*.62,f={x:x+Math.sin(a)*5.5,z:z+Math.cos(a)*5.5,yaw:a};for(const y of [2.6,7.6,12.2])windows(k,f,1,1,y,1.5,3);}
  k.shape(drum,0xf6f4ec,x,19,z,8,4.8,8);k.shape(drum,0xfaf8f1,x,21.5,z,9.2,.5,9.2);for(let i=0;i<8;i++){const a=i*pi/4;k.frame(x+4*Math.sin(a),z+4*Math.cos(a),a)(0x515b58,0,19.2,0,1.3,2.6,.24);}
  k.shape(dome,0xb4714a,x,21.7,z,8.4,8.6,8.4);k.shape(post,0xe9e6da,x,26.6,z,1.1,1.8,1.1);k.shape(point,0xb4714a,x,28.2,z,.9,1.8,.9);
}

function kotaIntan(k,p){
  // Dutch drawbridge: humped timber deck, two portals with balance beams.
  const red=0x7a3c30,dark=0x5e2c24,deck=u=>1.5+1.7*(1-(u/12)**2),top=8.6;
  for(const s of [-1,1]){k.box(0xb1a998,s*13.6,.8,0,4,1.6,6);k.box(0x9b9484,s*9.2,.7,0,1.6,1.4,5);}
  const n=k.detail?12:6;
  for(let i=0;i<n;i++){
    const a=-12+24*i/n,b=a+24/n;
    for(const v of [-1.9,-.95,0,.95,1.9])k.beam(v?0x8a4a3a:red,[a,deck(a),v],[b,deck(b),v],.5);
    for(const s of [-1,1]){k.beam(red,[a,deck(a)+1.3,s*2.2],[b,deck(b)+1.3,s*2.2],.12);if(k.detail){k.beam(red,[a,deck(a)+.75,s*2.2],[b,deck(b)+.75,s*2.2],.08);k.box(red,a,deck(a)+.7,s*2.2,.18,1.5,.18);}}
  }
  for(const s of [-1,1]){
    const x=s*8.2;
    for(const v of [-1,1]){
      k.box(red,x,4.4,v*2.5,.75,8.8,.75);k.beam(dark,[x+s*4.6,1.2,v*2.6],[x,6.4,v*2.5],.2);
      // Balance beams reach over the water and carry the leaf by chains.
      k.beam(red,[x+s*6.2,top-.6,v*2.2],[x-s*7,top+1.2,v*2.2],.34);k.beam(dark,[x+s*5.4,top-2.6,v*2.2],[x-s*5.6,top-1.6,v*2.2],.22);
      k.beam(0x4a4a48,[x-s*6.6,top+1.1,v*2.2],[x-s*7.4,deck(.8)+.2,v*2.1],.07);
    }
    for(const v of [-1,1]){bulb(k,x,top-1.8,v*1.9,.4);bulb(k,s*12.6,2.6,v*2.2,.4);bulb(k,s*4,deck(4)+1.45,v*2.2,.3);}
    k.box(red,x,top,0,.8,.7,6.4);k.box(dark,x,top-1.4,0,.5,.45,5);k.box(red,x+s*5.8,top-.7,0,.8,1.1,4.6);
    if(k.detail)for(const v of [-1,1])k.beam(red,[x,5.8,v*2.4],[x,7.1,v*1.1],.2);
  }
}

// Whitewashed VOC warehouse: thick walls, small shutters, steep roof with dormers.
function warehouse(k,f,w,d,{h=6.2,rise=6,wall=white,roof=0xb8603f,shut=0x4a3a30,gap=5.6,doors=0}={}){
  const [x,z]=[f.x,f.z],c=vec([[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([u,v])=>at(f,u,v)));
  block(k,c,0,h,wall);tiles(k,f,w,d,h+.1,rise,roof,{over:1,flat:0});
  for(const s of [-1,1]){
    const [a,b]=at(f,0,s*d/2),e={x:a,z:b,yaw:f.yaw+(s>0?0:pi)},n=Math.max(2,Math.round(w/(k.detail?gap:gap*2.4))),g=frame(k,e);
    windows(k,e,w-3,n,1.9,1.4,1.7,{shut,skip:doors?i=>i%doors===doors>>1:undefined});windows(k,e,w-3,n,4.9,1.2,1.1);
    if(doors)for(let i=doors>>1;i<n;i+=doors)windows(k,{...e,x:at(e,((i+.5)/n-.5)*(w-3),0)[0],z:at(e,((i+.5)/n-.5)*(w-3),0)[1]},1,1,1.6,2.2,2.6,{arch:true,rim:0xd8d2c4});
    g(0xd6d0c1,0,.4,.1,w,.8,.4);
    if(k.detail)for(let i=0;i<w/11-1;i++){
      const [u,v]=at(f,(i+1)*11-w/2,s*d*.27),q={x:u,z:v,yaw:e.yaw},y=h+rise*.46;
      frame(k,q)(roof,0,y+.5,0,1.7,1.4,2.4);frame(k,q)(0x2f2a26,0,y+.5,1.22,1.1,.8,.1);
      const l=(m,o,t)=>{const [j,o2]=at(q,m,o);return [j,t,o2];};slope(k,rust,l(-1.2,1.7,y+1.15),l(1.2,1.7,y+1.15),l(1.2,-1.6,y+1.8),l(-1.2,-1.6,y+1.8));
    }
  }
}
function bahari(k,p){
  // Three spice warehouses along the old city wall.
  warehouse(k,south(0,.4),154,13.4,{doors:7});
  const [a,b]=[[[-3042,-6065],[-3005,-6032]],[[-3000.5,-6030],[-2985,-5954]]].map(e=>e.map(([x,z])=>local(p,x,z)));
  for(const [u,v] of [a,b])warehouse(k,{x:(u[0]+v[0])/2,z:(u[1]+v[1])/2,yaw:Math.atan2(u[1]-v[1],v[0]-u[0])},Math.hypot(v[0]-u[0],v[1]-u[1])-1,12.4,{doors:5});
  const [x,z]=local(p,-2973.2,-5979.5);warehouse(k,{x,z,yaw:-1.3391-p.angle},46,14.4,{doors:4});
  // Remains of the city wall beside the street.
  k.box(0xbfb6a4,2,1.6,-15.6,150,3.2,1);if(k.detail)for(let i=0;i<5;i++)k.box(white,-60+i*30,2.6,-15.6,2.2,5.2,2);
  const f=north(0,-6.4);wordmark(k,'MUSEUM BAHARI',0,5.5,-6.75,1.3,pi,'#4a3a30');
}
function syahbandar(k,p){
  // White harbour lookout that tapers up to a red timber cabin.
  const red=0x8e4436;
  const story=(y0,y1,a,b)=>{const q=(s,y)=>[[-s,y,s],[s,y,s],[s,y,-s],[-s,y,-s]],A=q(a,y0),B=q(b,y1);for(let i=0;i<4;i++){const j=(i+1)%4;slope(k,0xf5f3ec,A[i],A[j],B[j],B[i]);}};
  story(0,14,3.9,3.3);for(const y of [4.6,9])k.box(0xe4e0d3,0,y,0,7.9-y*.08,.3,7.9-y*.08);
  k.box(white,0,14.2,0,8,.6,8);k.box(0x6d6a60,0,13.8,0,7.4,.3,7.4);k.box(red,0,16.3,0,6.2,3.6,6.2);k.box(0x7a372b,0,18.2,0,7,.4,7);k.shape(hip,red,0,19.4,0,7.6,2.2,7.6);k.shape(point,0xd9d5c9,0,21,0,.3,1.6,.3);
  for(let i=0;i<4;i++){
    const a=i*pi/2,f=y=>({x:Math.sin(a)*(3.9-y*.043),z:Math.cos(a)*(3.9-y*.043),yaw:a});
    windows(k,f(6.6),1,1,6.6,1.1,1.9,{shut:0x3f9488});windows(k,f(11.4),1,1,11.4,1.1,1.9,{shut:0x3f9488});
    lamp(k,{x:Math.sin(a)*3.1,z:Math.cos(a)*3.1,yaw:a},0,16.5,.16,3.4,1.6);
  }
  k.box(0x3a4a3f,0,1.3,4,1.5,2.6,.2);
  // Signboard, flag and shade trees.
  const g=south(-1,4.6);
  k.box(0x2f8f8c,-9,2.6,0,5.4,2.2,.3);for(const u of [-11,-7])k.box(0x8a8f8c,u,1.4,0,.2,2.8,.2);wordmark(k,'MENARA',-9,3.1,.22,.7);wordmark(k,'SYAHBANDAR',-9,2.2,.22,.7);
  flag(k,g,-3,0,.4,7);for(const [x,z] of [[-9,-6],[9,-6]])k.tree(x,z,7);
}
function galangan(k,p){
  // Two long shipyard sheds with the porch of Gedong Galangan.
  const other=p.parts.galangan_south,c=other.reduce(([x,z],v)=>[x+v.x/4,z+v.y/4],[0,0]),o={wall:0xf0e3c4,shut:0x9a5a38,gap:4.6,h:6.6,rise:6};
  warehouse(k,south(0,0),70,16,{...o,roof:0xb0603f});warehouse(k,south(c[0],c[1]),53.6,14.2,{...o,roof:0xc56b43});
  const f=south(8,8.3),g=frame(k,f);
  columns(k,f,[-3.4,3.4],0,3.7,.75,0xa9cfc0,3);columns(k,f,[-3.4,3.4],0,3.7,.75,0xa9cfc0,.6);g(0xf4efe0,0,4.4,1.8,9,1.5,4.2);pediment(k,f,9,5.1,1,0xf4efe0,4,-.2);g(0x8a4c2c,0,1.8,.25,3.6,3.6,.3);
  wordmark(k,'GEDONG  GALANGAN',8,4.4,12.35,.75,0,'#5b4a3c');
  const l=north(0,-16);k.box(0x7b9a5c,6,.12,-19,78,.2,20);trees(k,l,7,10,4,6);
}

function mercureBatavia(k,p){
  // White hotel ring round an open court, arched centrepiece and arcaded porch.
  const y0=5.4,h=34,clay=0x9b5a4a,outer=vec([[-34,32.6],[17.8,33.2],[32,18.6],[32,-18.8],[17.4,-33.6],[-12,-33.2],[-42.6,-3],[-42.6,23.6]].reverse());
  const inner=grow(outer,-15);
  k.box(0x6f9450,-6,.2,0,44,.3,36);
  outer.forEach((a,i)=>{
    const b=outer[(i+1)%outer.length],c=inner[(i+1)%inner.length],d=inner[i];
    mass(k,[a,b,c,d],y0,h,{style:'plain',wall:white,roof:0xc9c5ba,parapet:0});block(k,[a,b,c,d],0,y0,0xe5e0d2);
    slope(k,clay,[a.x,h+.2,a.y],[b.x,h+.2,b.y],...[[b,c],[a,d]].map(([o,n])=>{const q=o.clone().lerp(n,.22);return [q.x,h+3,q.y];}));
  });
  band(k,outer,h-3.6,0xfaf8f1,.9,.6);band(k,outer,h+.1,0xfaf8f1,1.2,.5);band(k,outer,8.6,0xfaf8f1,.8,.5);
  for(const [path,side] of [[outer,1],[inner,-1]])walls(path,(a,b,len,x,z,yaw)=>{
    if(len<6)return;
    const f={x,z,yaw:side>0?yaw:yaw+pi},n=Math.max(1,Math.round(len/(k.detail?4.6:9.5))),g=frame(k,f);
    for(let j=0;j<7;j++)if(k.detail||j%2===0)windows(k,f,len-2,n,10.8+j*3.3,k.detail?2.6:5.4,k.detail?1.7:2.6,{rim:0x7a4c3e});
    windows(k,f,len-2,n,4.6,2.4,3.4,{arch:side>0});
    if(k.detail&&side>0)for(let i=0;i<=n;i++)g(0xfaf8f1,(i/n-.5)*(len-2),20,.3,.7,22,.6);
  });
  // Street wing with an arcade and balustrade, open in the middle for cars.
  for(const s of [-1,1])for(const [c0,c1] of [[13,37.6]]){
    const z=s*(c0+c1)/2,len=c1-c0,c=rect(38.4,z,11,len);block(k,c,0,10,white,0xd8d3c5,1);cornice(k,c,10.2,0xfaf8f1,.5,.5);cornice(k,c,5.2,0xfaf8f1,.4,.4);
    const f=east(43.9,z);windows(k,f,len,5,2.2,2.9,2.6,{arch:true});windows(k,f,len,5,7.1,2,2.4,{arch:true,rim:0x7a4c3e});if(k.detail)for(let i=0;i<5;i++)frame(k,f)(0xfaf8f1,((i+.5)/5-.5)*len,5.9,.6,3,.9,.9);
  }
  k.box(white,38.4,7.7,0,11.4,5.4,26);k.box(0xfaf8f1,38.4,10.6,0,12.2,.5,26.6);for(const z of [-12,-4.4,4.4,12])k.box(white,43,2.6,z,1.6,5.2,1.4);
  const lobby=east(44.2,0);put(k,head,0xfaf8f1,lobby,0,10,-.3,14,14,1);put(k,head,0x7f97a0,lobby,0,10,.75,10.6,10.6,.2);windows(k,lobby,11,3,8,2.6,3.4,{out:.05});
  // Tall Palladian bay with a round gable.
  const f=east(32.4,0),g=frame(k,f);
  g(white,0,(h+3)/2+2,-2,17,h-1,6);put(k,head,white,f,0,h+4,-2,17,17,6);put(k,head,0xfaf8f1,f,0,h+4,1.05,17.6,17.6,.5);put(k,head,0x8ba0a6,f,0,h+4.4,1.5,11,11,.24);
  for(let j=0;j<7;j++)windows(k,{...f,x:33.4},13,3,11+j*3.4,2.6,2.2,{rim:0x7a4c3e});g(0xfaf8f1,0,h+3.6,1.4,18,.7,1);
  for(const s of [-1,1])g(0xfaf8f1,s*7.8,21,1.3,1,26,.7);
  wordmark(k,'Mercure HOTEL',23.6,h+4.6,24.6,2.6,pi/4,'#5d5a78');wordmark(k,'Mercure',-8,h+4.6,30.6,2.4,0,'#5d5a78');
}

const gold='#e2b64a';
function fatima(k,p){
  // Hokkien mansion turned church: swallowtail hall, red porch, side wings.
  const red=0xb5342c,wall=0xefe2c0,pale=0xe9e2d0;
  k.box(0xb6ab98,0,.12,0,63,.2,33);
  const f=west(-24,-.6),g=frame(k,f);
  block(k,rect(-23,-.6,12,20),0,5.2,wall);swallow(k,f,23,14.4,5.3,5.2,0xa9583a,pale,{lift:1.9});
  // Porch on red columns with a painted steel awning.
  g(red,0,4.7,8.6,24.4,.35,3.6);for(const u of spread(6,22))put(k,post,red,f,u,2.4,9.6,.5,4.6,.5);
  for(const u of spread(5,18)){const [x,z]=at(f,u,9);bulb(k,x,4.3,z,.4);}
  const d=west(-29,-.6);frame(k,d)(0x2d1a16,0,1.9,.1,3.2,3.6,.24);for(const s of [-1,1]){frame(k,d)(0xc63a2c,s*2,1.9,.24,1,3.6,.2);windows(k,d,14,2,2.3,2,2,{rim:0xd9a441});}
  frame(k,d)(0xf3ead4,0,4.35,.3,9,.9,.2);wordmark(k,'GEREJA KATOLIK ST. MARIA DE FATIMA',-29.45,4.35,-.6,.52,-pi/2,'#b5232a');
  k.box(0x8f9698,-23.6,12.2,-.6,.28,3.6,.28);k.box(0x8f9698,-23.6,12.8,-.6,.28,.28,2.2);
  // Nave, rear hall and the cloister round the garden.
  block(k,rect(-8,-.6,18,20),0,6,wall);tiles(k,{x:-8,z:-.6,yaw:0},18,20,6.1,3,0x8d8f8a,{over:.5,cap:0xb3b4ae});
  block(k,rect(5.6,-.6,9,20),0,6,wall);swallow(k,west(5.6,-.6),22,11,6.1,3.8,0xa9583a,pale,{lift:1.2});
  for(const [x,z,w,dd] of [[-3,-15,52,5],[-3,14,50,5],[27,-1,10,32]]){block(k,rect(x,z,w,dd),0,3.8,wall);tiles(k,south(x,z),w,dd,3.9,2.4,0xb0512f,{open:true,over:.6});}
  windows(k,north(-3,-12.4),46,k.detail?9:4,2,1.5,1.8);windows(k,west(21.9,-1),24,5,2,1.5,2);
  for(const s of [-1,1]){const x=-32,z=-.6+s*4.6;k.box(0xb7b5ad,x,.9,z,1.5,1.8,1.5);k.box(0xa5a49d,x,2.4,z,1.1,1.3,1.4);k.box(0xa5a49d,x-.3,3.2,z,1,.9,1);}
  k.tree(15,-6,6);if(k.detail){shrub(k,14,.2,4,2);shrub(k,17,.2,1,1.8);k.box(0x5a94b5,16,1.3,7.5,4,2.6,2.6);k.box(0xf2f3f0,15,1.6,6.2,.6,1.6,.5);}
}
function dharma(k,p){
  // Kim Tek Ie: gate, forecourt, red main hall between two long cell wings.
  const red=0xb93229,yellow=0xe0b040,tiled=0xb0532f;
  k.box(0xb3a894,0,.12,0,44,.2,31);
  for(const s of [-1,1]){const c=rect(0,s*12.8,46,6.2);block(k,c,0,4.4,0xe7c46a);tiles(k,south(0,s*12.8),46,6.2,4.5,2.8,tiled,{open:true,over:.6});windows(k,{x:0,z:s*9.7,yaw:s>0?pi:0},42,k.detail?9:4,1.9,1.4,2.4,{rim:red});}
  const hall=west(4,0),d=west(-3.8,0);
  block(k,rect(4,0,15,14.6),0,6,red);swallow(k,hall,18.4,19,6.1,4.6,0xb7582f,yellow,{lift:1.8,end:red});swallow(k,west(4,0),9,8,10.2,2.4,0xb7582f,yellow,{lift:1.3,end:red});
  for(const u of spread(4,14)){put(k,post,0xc83a2c,d,u,3,3,.6,6,.6);if(k.detail)lantern(k,0xe04a35,d,u+1.6,4.6,3,.8,1.2,.8);}
  frame(k,d)(0x3a1712,0,2.2,.1,3,4.2,.2);frame(k,d)(0xd9a441,0,5,.2,6,.9,.2);windows(k,d,13,2,2.6,2,2,{rim:yellow});
  block(k,rect(18,0,8,13),0,5,red);swallow(k,west(18,0),15,10,5.1,3.2,tiled,yellow,{lift:1.2,end:red});
  k.shape(drum,0x8c7440,-9,1.1,0,1.9,1.4,1.9);for(const s of [-1,1])k.shape(drum,0xd9a441,-9,1.9,s*4,.8,3,.8);
  for(const v of [-9,-3,3,9])bulb(k,-20.6,4.2,v,.4);
  // Painted triple gate on the south side.
  const f=west(-22.4,0),g=frame(k,f);
  g(0xc9c5bb,0,2.9,0,12,5.8,1.2);g(0x2a2220,0,1.7,.1,3.2,3.4,1.3);g(red,0,4.4,.7,5,1.3,.14);for(const s of [-1,1]){g(0xf0ebdc,s*4.3,4.4,.7,2,1.2,.14);g(0xc9c5bb,s*9.4,1.9,0,7,3.8,1);swallow(k,{...f,z:s*9.4},7.2,2.6,3.9,1.1,0x3d8a57,yellow,{lift:.7,end:red});}
  swallow(k,f,13.4,3.8,6,1.3,0x3d8a57,red,{lift:1.1,end:red});g(red,0,7.4,0,9,1,1.1);swallow(k,f,10.8,3.2,7.9,1.6,0xd9a441,red,{lift:1.3,end:red});put(k,dome,0xc8402e,f,0,9.4,0,.9,1.6,.9);
  wordmark(k,'WIHARA DHARMA BHAKTI',-23.15,5.45,0,.62,-pi/2,'#c2261f');wordmark(k,'KIM TEK IE',-23.2,4.4,0,.8,-pi/2,gold);
}
function toasebio(k,p){
  // Ornate double-eaved porch in front of the red temple block.
  const red=0xb3262b,yellow=0xe3b23f,f=south(0,9.4);
  const b=rect(0,-4.4,20.6,11);
  block(k,b,0,18,red,0x8d8a80,1);for(const s of [-1,1])k.box(red,s*8.4,19.8,1,2.4,1.8,.6);
  const w=south(0,1.1);
  for(const y of [10,14.4]){windows(k,{...w,x:0},5.4,1,y,5,2.4,{rim:yellow});windows(k,w,17.4,2,y,1.3,2.4,{rim:yellow});}
  wordmark(k,'VIHARA DHARMA JAYA TOASEBIO',0,17,1.35,.9,0,gold);
  windows(k,north(0,-9.95),18,4,10,1.6,2.2,{rim:yellow});windows(k,north(0,-9.95),18,4,14.4,1.6,2.2,{rim:yellow});
  block(k,rect(0,3.4,20,4.8),0,4.2,0x8f1f22);swallow(k,south(0,3.6),20.6,6.6,4.3,2.4,0xb0432f,yellow,{lift:1,end:red});frame(k,south(0,5.9))(0x231412,0,1.9,.05,8,3.6,.2);
  for(const u of [-3.1,3.1])for(const v of [-2.6,.4])put(k,post,0xc4302c,f,u,2.4,v,.75,4.8,.75);
  swallow(k,{...f,z:8.2},9.6,5.8,4.9,1.7,0xc05a35,yellow,{lift:1.3,end:red});frame(k,{...f,z:8.2})(yellow,0,6.9,0,5.6,.9,2.8);swallow(k,{...f,z:8.2},7.4,4.6,7.3,1.9,0xc05a35,yellow,{lift:1.5,end:red});put(k,dome,0xd4482f,{...f,z:8.2},0,9.2,0,1.2,1.6,1.2);
  for(const s of [-1,1]){lamp(k,south(0,6.1),s*5.6,2,0,3,2.6);bulb(k,s*1.6,4.6,10.6,.4);}
  k.shape(drum,0xa88a3f,0,1.2,8,1.5,2.4,1.5);if(k.detail)for(const s of [-1,1])for(let i=0;i<4;i++)lantern(k,0xe04a35,f,s*(4.6+i*1.4),3.2,-3.4,.8,1.1,.8);
}

function chinatownPoint(k,p){
  // Cream mall trimmed with tiled eaves and gilt fretwork, flats behind.
  const wall=0xf1e7cf,roof=0xb65f3c,h=25,gilt=0xd4a73c,c=p.path;
  block(k,c,0,h,wall,0xbfb8a8);
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},g=frame(k,f),n=Math.max(1,Math.round(len/(k.detail?7:14)));
    if(len<4)return;
    for(let j=0;j<4;j++)windows(k,f,len-2,n,7.6+j*4.9,k.detail?4.2:8,2.6,{rim:gilt});
    g(0x4f4138,0,2.5,.15,len-1.4,4.6,.3);k.frame(x,z,yaw,6)(0xe4c98c,0,2.3,.34,len-4,3,.1);
    for(const y of [5.4,15.4])g(0xb0402f,0,y,.5,len,.5,1);
    if(k.detail)for(let i=0;i<len/1.6;i++)g(gilt,(i+.5)*1.6-len/2,h-1.1,1.3,.9,1.1,.14);
    const q=(u,o,y)=>{const [s,t]=at(f,u,o);return [s,y,t];};
    slope(k,roof,q(-len/2-1.6,2,h-.4),q(len/2+1.6,2,h-.4),q(len/2-2.4,-2.6,h+2.2),q(-len/2+2.4,-2.6,h+2.2));
  });
  block(k,rect(-3,14,66,18),h,h+4,wall);k.shape(gable,0x6f9fba,-3,h+4,14,68,3.6,20);
  k.box(0x3f9fb6,2,h+.5,-3,26,.4,9);
  for(const s of [-1,1]){block(k,rect(s*35,24,8,9),h,h+5,wall);swallow(k,south(s*35,24),11,11,h+5,3.4,roof,0xe9dfc8,{lift:1.4,end:wall});}
  // Apartment slab over the back of the podium.
  const t=rect(9,-20.4,45,14),H=84,l=rect(25,-10,13,12);
  for(const [path,top] of [[t,H],[l,H-6]]){mass(k,path,h,top,{style:'band',wall:0xf0eadb,glass:0x5f7a86,floor:3.2,bay:3.4,roof:0xb8b2a4,parapet:1.4});walls(path,(a,b,len,x,z,yaw)=>{const g=frame(k,{x,z,yaw});for(let i=0;i<=Math.round(len/7.4);i++)g(i%2?0xe2d3a4:0xf7f3e8,(i/Math.round(len/7.4)-.5)*len,(h+top)/2,.4,1.2,top-h,.9);});}
  k.box(0xf0eadb,4,H+2.6,-20.4,20,5,9);k.shape(hip,roof,4,H+6,-20.4,23,3,12);
  // Main door on Jalan Pancoran with the wall of gold letters.
  const f=side(c,p,208),g=frame(k,f);
  g(0xf6efdc,0,8.6,1.4,26,17,3);for(const s of [-1,1]){g(0x7e2b22,s*4.2,3.4,3.1,6,6,.3);g(0x33403f,s*4.2,3.3,3.3,5,5,.2);}swallow(k,{...f,x:at(f,0,2)[0],z:at(f,0,2)[1]},30,8,17.2,3,roof,0xe9dfc8,{lift:1.8,end:wall});g(gilt,0,13.4,3.1,12,2,.3);
  g(0x7d8182,0,1.4,9,36,2.8,1.2);sign(k,f,'PANCORAN CHINATOWN POINT',3.6,1.9,'#caa24a',9.8);sign(k,f,'PANCORAN CHINATOWN POINT',10.6,1.5,'#8e2f25',3.2);
}
function gapura(k,p){
  // Grey stone gate over Jalan Pancoran, tiered timber roof, brown name boards.
  const stone=0xa9adab,dark=0x4d463f,board=0x5b3524;
  for(const u of [-8.1,-5.3,5.3,8.1]){k.box(0x8f9391,u,.6,0,1.3,1.2,1.9);k.box(stone,u,4,0,.85,8,.95);if(k.detail)for(let i=0;i<5;i++)k.box(i%2?0x969a98:0xbcc0be,u,1.8+i*1.2,0,1,.35,1.1);}
  for(const s of [-1,1]){k.box(stone,s*6.7,5,0,3,.7,.8);k.box(stone,s*6.7,6.5,0,3,.4,.8);k.box(0x8f9391,s*6.7,5.8,0,2.2,.9,.4);tiles(k,south(s*6.8,0),4.2,2.2,7.4,1.2,0xb66a48,{over:.3});}
  for(const [y,h] of [[5.9,.7],[7.1,1],[8.5,.7]])k.box(stone,0,y,0,10.6,h,.7);
  if(k.detail)for(let i=-6;i<=6;i++)k.box(0xbcc0be,i*.8,5.2-.02*i*i*.8,0,.5,.8+.03*i*i,.5);
  for(const s of [-1,1]){
    const f={x:0,z:s*.4,yaw:s>0?0:pi},g=frame(k,f);
    g(board,0,8.5,.2,7.4,.85,.3);g(board,0,7.15,.2,9,1.15,.3);g(board,0,5.95,.2,8,.75,.3);
    for(const [t,y,h] of [['SELAMAT DATANG',8.5,.55],['KAWASAN GLODOK PANCORAN',7.15,.5],['CHINATOWN JAKARTA',5.95,.5]])sign(k,f,t,y,h,'#f0d9a0',.42);
  }
  for(let i=0;i<6;i++)k.box(dark,(i-2.5)*2,9.3,0,.3,.5,3.2);
  for(const u of [-6.7,-3.6,0,3.6,6.7])for(const s of [-1,1])bulb(k,u,Math.abs(u)>6?4.5:5.4,s*.55,.35);
  swallow(k,south(0,0),13.4,4.4,9.5,1.5,dark,0x7d756b,{lift:.8,end:dark});
}

function candraNaya(k,p){
  // Superblock towers around the low swallowtail house of the Khouw family.
  const pale=0xe9e8df,yellow=0xe0b64a,glass=0x587788;
  k.box(0xb9b1a3,0,.2,0,183.6,.4,47);
  const slab=(x,w,h,face)=>{
    const c=rect(x,0,w,28);
    mass(k,c,20,h,{style:'band',wall:pale,glass,floor:3.3,bay:3.4,roof:0xb3b0a5,parapet:1.4});
    walls(c,(a,b,len,x1,z1,yaw)=>{const g=k.frame(x1,z1,yaw),n=Math.round(len/7);for(let i=0;i<=n;i++)g(i%2?0xf6f4ec:pale,(i/n-.5)*(len-1),(20+h)/2,.5,1.6,h-20,1.1);g(yellow,0,23,.7,len+.8,4,1.2);g(0xf6f4ec,0,h+.6,.4,len+.6,2.4,1);});
    k.box(pale,x,h+3.6,0,w*.5,6,13);k.box(yellow,x,h+6.9,0,w*.54,.8,14.4);
  };
  for(const [x,w] of [[-52,80],[70,44]]){
    const c=rect(x,0,w,45);
    mass(k,c,.4,20,{style:'band',wall:0xf2efe4,glass:0x5a6c70,floor:4.6,bay:4,roof:0xbab5a8,parapet:1.2});
    walls(c,(a,b,len,x1,z1,yaw)=>{const g=k.frame(x1,z1,yaw);for(const y of [9.6,19.4])g(yellow,0,y,.6,len+1,1.1,1.6);if(k.detail)for(let i=0;i<len/4;i++)g(0x6d4a35,(i+.5)*4-len/2,14.6,.45,1.6,3.4,.24);});
  }
  slab(-66,36,104);slab(-23,34,104);slab(68,38,110);
  // The hall faces Jalan Gajah Mada across a paved court.
  const red=0x9c3a2a,wall=0xf3efe4,ridge=0xd9d3c4,tiled=0xa65b3c;
  k.box(0xc9b99c,17,.45,0,59,.15,45);
  const f=east(25,0),d=east(27.1,0),g=frame(k,d);
  block(k,rect(22,0,10,22),.4,5,wall);swallow(k,east(24,0),25.4,14.6,5.1,4.6,tiled,ridge,{lift:2,end:wall});
  g(0x3a2a22,0,2.6,.1,2.6,3.9,.2);windows(k,d,17,2,2.8,2.4,2.4,{rim:0x3a2a22,cross:0x6d5a44});for(const u of [-9.6,-3,3,9.6]){g(0x3a2a22,u,2.7,3,.5,4.6,.5);if(k.detail&&Math.abs(u)<4)lantern(k,0xd4382c,d,u+Math.sign(u)*1.5,3.8,3,.9,1.1,.9);}
  for(const s of [-1,1])g(0xe6e2d6,s*6.6,1,3.4,6.2,.9,.12);
  block(k,rect(3,0,9,22),.4,5.4,wall);swallow(k,east(3,0),24,12.6,5.5,3.8,tiled,ridge,{lift:1.7,end:wall});
  for(const s of [-1,1]){const c=rect(12,s*17,32,6.4);block(k,c,.4,4,wall);tiles(k,south(12,s*17),32,6.4,4.1,2.4,tiled,{open:true,over:.6});windows(k,{x:12,z:s*13.75,yaw:s>0?pi:0},28,6,2.2,1.5,2,{rim:red});}
  k.shape(drum,0x9fa49a,12,.8,0,6,.8,6);k.shape(drum,0x3e93a3,12,1.25,0,5.2,.12,5.2);
  if(k.detail)for(const [x,z] of [[38,-15],[42,14],[36,17]])k.tree(x,z,6);
  for(const z of [-9,-4.6,4.6,9])bulb(k,29.4,4.6,z,.4);wordmark(k,'CANDRA NAYA',28.7,5.05,0,.7,pi/2,'#7a2f22');wordmark(k,'GREEN CENTRAL CITY',93.2,15,0,2.6,pi/2,'#3c6a4b');
}

const markets={
  // Retail front: tenants' boards, ribbon windows and a dark shop line.
  shell(k,path,h,{wall,line,glass=0x566a72,floors=4,boards=[]}){
    mass(k,path,0,h,{style:'plain',wall,roof:0xb1ab9d,parapet:1.3});
    walls(path,(a,b,len,x,z,yaw)=>{
      const f={x,z,yaw},g=frame(k,f);
      g(0x3f4c52,0,2.4,.15,len,4.2,.3);
      if(line)g(line,0,h+.9,.25,len+.5,1,.8);
      if(len<14)return;
      for(let j=1;j<floors;j++)strip(k,f,len-3,5+(j-.35)*(h-5)/(floors-1),1.5,glass);
      if(k.detail)for(let i=0;i<=len/9;i++)g(wall,(i/Math.floor(len/9)-.5)*(len-1),h/2+2,.3,.9,h-5,.6);
      if(boards.length&&len>30&&k.detail)boards.forEach((c,i)=>g(c,((i+.5)/boards.length-.5)*len*.7,h*.62,.6,7,4,.4));
    });
  }
};
function pasarPagi(k,p){
  // Grey wholesale block edged in red, drum-shaped red bays on the street.
  const red=0xc6402f,h=27,f=south(40,38);
  markets.shell(k,p.path,h,{wall:0xdedbd1,line:red,floors:6});
  const g=(w,u,v)=>{
    const b=south(u,v),q=frame(k,b);
    q(red,0,(h+3)/2,-.4,w,h+3,5);put(k,head,red,b,0,h+3,-.4,w,w,5);q(0xb9c6c8,0,h/2+3,2.2,w*.62,h-8,.4);put(k,head,0xb9c6c8,b,0,h+1,2.2,w*.62,w*.62,.4);
    if(k.detail)for(let j=0;j<5;j++)q(red,0,8+j*4,2.5,w*.62,.4,.3);
  };
  for(const [x,z] of [[-38.6,35.4],[60,37]])g(9,x,z);
  // The arched entrance with the red pepper sign.
  const [u,v]=[3.4,38.6],e={x:u,z:v,yaw:0},q=frame(k,e);
  q(red,0,5,1.6,17,10,5);put(k,head,red,e,0,10,1.6,17,17,5);put(k,head,0x23282b,e,0,9.4,4.2,13,13,.2);q(0x23282b,0,3.4,4.2,12,6.8,.2);put(k,head,0xf0f1ee,e,0,9.6,4.4,6.4,6.4,.2);q(0x2f7d4f,.4,11.2,4.6,1.6,1.8,.1);q(red,-.5,11.4,4.6,1.2,2,.12);
  q(0xe9ebe8,0,8.5,4.6,15,1.7,.3);wordmark(k,'PASAR PAGI MANGGA DUA',u,8.5,v+4.85,1.05,0,'#b8322a');q(red,0,(h+3)/2+4,-1.6,8,h-6,5);
  // Car deck on the roof with long red ridges, taller block at the back.
  const s=(x,z,w,d,y,c,t=-.0)=>{const [a,b]=local(p,x,z);k.frame(a,b,t)(c,0,h+y/2,0,w,y,d);return [a,b];};
  const r=local(p,-1397,-4984);k.shape(barrel,red,r[0],h+.4,r[1],86,7,7);const r2=local(p,-1392,-4973);k.shape(barrel,red,r2[0],h+.4,r2[1],18,7,7,pi/2);
  s(-1490,-5001,42,14,5,0xeceae3);s(-1420,-5018,14,16,4,0xa9a498);s(-1338,-5032,38,30,9,0x7f97a3);s(-1338,-5032,30,22,11,0xe4e6e3);s(-1375,-5023,16,20,5,0xb9bdb9);
  if(k.detail)for(let i=0;i<26;i++){const c=[0xf2f2ef,0x35393c,0x9aa0a4,0xa33a30][i%4],a=-100+i%13*12,b=i<13?-14:8;if(b>0&&a<20)continue;k.box(c,a,h+.7,b,4.2,1.3,1.9);}
  trees(k,f,5,13,9);trees(k,south(-64,29),5,11,7);
}
function itcMangdu(k,p){
  // Long white halls, two spiral car ramps and the red roof lettered MANGGA DUA.
  const h=22,green=0x4f8f78;
  markets.shell(k,p.path,h,{wall:0xeae9e2,line:green,floors:5,boards:[0x1f5ca3,0xc8402f,0xe0a83a]});
  const q=(x,z)=>local(p,x,z),turn=.06;
  // Red hall at the back.
  const a=q(-1141,-5096),c=rect(a[0],a[1],120,30);
  mass(k,c,h,31,{style:'band',wall:0xe3ddd0,glass:0x5f7a80,floor:4.5,bay:4,roof:0xa9432d,parapet:0});tiles(k,south(a[0],a[1]),120,30,31,6,0xb44a31,{over:1,flat:3,cap:0});
  if(k.detail)for(const [s,t] of [[1,0],[-1,pi]]){
    wordmark(k,'MANGGA DUA',a[0]+4,35,a[1]+s*8.4,9,t,'#f4efe6');const m=k.m.group.children.at(-1);if(m){m.rotation.order='YXZ';m.rotation.x=-Math.atan2(12,6);}
  }
  for(const [x,z,w,d,r] of [[-1222,-5030,56,24,6],[-1168,-5036,66,22,6],[-1168,-5010,60,18,5]]){const [u,v]=q(x,z);k.box(0xf0f1ee,u,h+1.6,v,w,3.2,d);k.shape(gable,0xf7f8f6,u,h+3.2,v,w+2,r,d+2);}
  const s=q(-1194,-5028);k.shape(gable,0xf7f8f6,s[0],h+3.4,s[1],44,7,14,pi/2);k.shape(point,0x8a9590,s[0],h+11,s[1],12,2.6,12);
  const e=q(-1270,-5032);k.box(0xe2ded1,e[0],h+3,e[1],34,6,60);k.shape(hip,0xf2efe7,e[0],h+8,e[1],36,4,62);k.box(0x7fa3ad,e[0]+4,h+9.6,e[1],7,2.4,30);
  // Office wing with a helipad beside the eastern entrance.
  const o=q(-1088,-5050),t=rect(o[0],o[1],38,40);
  mass(k,t,h,45,{style:'curtain',glass:0x4d8f86,trim:0xd5ddd8,floor:3.8,bay:3.8,roof:0xb7b8ae,parapet:1.4});k.shape(drum,0x8fae72,o[0],46.4,o[1],16,.5,16);k.shape(drum,0xe9d25a,o[0],46.7,o[1],9,.2,9);k.shape(drum,0x8fae72,o[0],46.9,o[1],7.6,.2,7.6);
  for(const [x,z] of [[-1237,-5068],[-1099,-5127]]){
    const [u,v]=q(x,z);
    for(let j=0;j<6;j++){k.shape(drum,0xa9a79c,u,3.4+j*4.2,v,33-(j%2)*.3,1.1,33-(j%2)*.3);k.shape(drum,0x4b4f4c,u,1.4+j*4.2,v,30,2.9,30);}
    k.shape(drum,0x6d706b,u,25,v,33.4,1,33.4);k.shape(drum,0x3a3e3c,u,25.6,v,9,.3,9);k.shape(drum,0xc9c7bb,u,25.7,v,6,1,6);
  }
  const n=[-12.1,69.4],g=frame(k,{x:n[0],z:n[1],yaw:0});
  g(0x8a4a35,0,4.4,2,40,.8,14);for(const u of [-16,-6,6,16])g(0x5f3a30,u,2.2,7,1.8,4.4,1.8);g(0xe9e3cf,0,6.4,4,38,.4,18);if(k.detail)for(let i=-9;i<=9;i++)g(0xb9bdb6,i*2,7,4,.16,.8,18);
  g(0xf2f3ef,0,15,.6,34,12,2.2);wordmark(k,'ITC',n[0],18,n[1]+1.9,5,0,'#1f5ca3');wordmark(k,'MANGGA DUA',n[0],13,n[1]+1.9,3.4,0,'#1f5ca3');
  trees(k,south(-72,66),5,12,6);trees(k,south(58,69),5,13,6);
}
function mallMangdu(k,p){
  // Pale halls with skylights, terracotta turrets and the shopping bridge.
  const clay=0xc05a3a,h=20;
  markets.shell(k,p.path,h,{wall:0xe9e0cf,line:clay,floors:4,boards:[0x2b66a8,0xc8402f,0xe0a83a,0x3f8a63]});
  const q=(x,z)=>local(p,x,z);
  for(const [x,z,w,d] of [[-1322,-4876,46,26],[-1270,-4878,34,30],[-1186,-4893,78,20],[-1190,-4874,68,14]]){const [u,v]=q(x,z);k.box(0xd9d6cd,u,h+2,v,w,4,d);k.shape(gable,0xeceee9,u,h+4,v,w+1.6,3.6,d+1.6);if(k.detail)for(const s of [-1,1])k.box(0xb9c8cb,u+s*w*.24,h+6.2,v+2,5,1.2,3);}
  const o=q(-1238,-4874);k.shape(eight,0xd9d6cd,o[0],h+2,o[1],17,4,17);k.shape(point,0xaebfc2,o[0],h+5.6,o[1],18,3.4,18);
  for(const [x,z,r] of [[-1243,-4897,15],[-1142,-4911,12],[-1132,-4857,11]]){const [u,v]=q(x,z);k.shape(eight,0xeadfca,u,h/2+3,v,r,h+6,r);k.shape(eight,clay,u,h+6.2,v,r+1.4,.8,r+1.4);k.shape(point,x<-1200?0x8a4336:clay,u,h+9.4,v,r+1,5.6,r+1);for(let j=0;j<3;j++)k.shape(eight,0x5f7680,u,7+j*5.4,v,r+.3,2.2,r+.3);}
  // Two floors of shops across Jalan Mangga Dua Raya.
  const b=p.parts.mangga_bridge,c=b.reduce(([x,z],v)=>[x+v.x/b.length,z+v.y/b.length],[0,0]),m={x:c[0],z:c[1]-1,yaw:pi/2-.06};
  const span=vec([[-41,8.6],[41,8.6],[41,-8.6],[-41,-8.6]].map(([u,v])=>at(m,u,v)));
  mass(k,span,8,17,{style:'band',wall:0xe9e0cf,glass:0x5f7680,floor:4.5,bay:4,roof:0xc9c6bb,parapet:0});put(k,barrel,0xdde2df,m,0,17,0,82,8,17.2);cornice(k,span,8,clay,.4,.8);
  for(const u of [-39,-13,13,39])for(const v of [-7,7])put(k,post,0xc9c2b2,m,u,4,v,1.6,8,1.6);
  for(const s of [-1,1])sign(k,{...m,yaw:m.yaw+(s>0?0:pi)},'MANGGA DUA MALL',14.9,2,'#b8432c',8.8);
  const f=side(p.path,p,349),g=frame(k,{...f,x:-20});g(0xf4eee0,0,13,1,34,12,2.4);g(clay,0,19.6,1,35,1.2,3);sign(k,{...f,x:-20},'MANGGA DUA MALL',14,3,'#b8432c',2.3);g(0xf4eee0,0,5.8,6,30,.9,11);for(const u of [-13,0,13])g(0xc9c2b2,u,2.7,10.6,1.2,5.4,1.2);
  trees(k,f,9,13,14);
}
function lindeteves(k,p){
  // Blue-roofed trade centre with a red curved corner and glass street front.
  const red=0xc3202a,h=36,c=p.path;
  mass(k,c,0,h,{style:'plain',wall:0xd9dbd7,roof:0xa8a69b,parapet:1.2});
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},g=frame(k,f),street=yaw<-1&&yaw>-2;
    for(let j=0;j<7;j++)strip(k,f,len-4,8.4+j*4,street?3.2:1.6,street?0x3f6f92:0x66757a);
    g(0x3f4950,0,2.6,.2,len,4.6,.4);g(0xeceee9,0,5.7,.6,len+.6,1,1.4);g(0xeceee9,0,h+.4,.2,len+.4,1.8,.7);
    if(k.detail)for(let i=0;i<=len/8;i++)g(street?0xaeb9bd:0xe4e5e0,(i/Math.floor(len/8)-.5)*(len-2),21,.35,.6,30,.7);
    if(street&&k.detail)for(const [u,y,w,q] of [[-30,17,14,0xe07b2d],[-12,26,18,0xd9dbd7],[12,13,14,0xe07b2d]])g(q,u,y,.5,w,6,.3);
  });
  // L-shaped blue roof, maroon roofs behind, cooling plant between them.
  tiles(k,{x:-56,z:0,yaw:pi/2},122,46,h+1.2,6,0x4d92c9,{over:0,cap:0x9cc4e2});tiles(k,south(-18,-41),110,42,h+1.2,5.4,0x4a8cc4,{over:0,cap:0x9cc4e2});
  tiles(k,{x:56,z:-34,yaw:0},44,56,h+1.2,4,0x8b4433,{over:0,cap:0xa86a55});
  for(let i=0;i<(k.detail?6:2);i++)k.box(0x8b9294,-22+(i%6)*5.4,h+2.4,18,3,3.4,34);k.box(0xe5e4dc,20,h+3.4,40,30,5,20);
  const x=-76,z=54.6;
  k.shape(drum,red,x,24.6,z,26,38,26);for(let j=0;j<7;j++)k.shape(drum,j%2?0xe9b7a0:0x9fc7c4,x,12.6+j*4.6,z,26.3,.8,26.3);
  k.shape(drum,0xa3161f,x,44,z,26.6,.8,26.6);k.shape(drum,0xeceee9,x,5.8,z,29,1,29);k.shape(drum,0x4a565c,x,2.8,z,23,5.4,23);
  const f=west(-83.6,-10);{const q=frame(k,f);q(0x2b5d86,0,h-2.6,.5,34,5,.4);q(0xf1f2ef,-34,30,.5,20,4.4,.4);}sign(k,f,'LTC GLODOK',h-2.6,4,'#ffffff',.9);
  // Tall navy panel with the letters LTC beside the red corner.
  const l=west(-83.4,31),q=frame(k,l);q(0x1f3f86,0,25,1,15,38,2.4);for(const s of [-1,1])q(0xf1f2ef,s*8.2,24.4,.9,1.4,36.8,2.6);q(0x2d55a6,0,8,2.3,15,.8,.2);sign(k,l,'LTC',39.4,5.4,'#ffffff',2.5);
  sign(k,{...f,z:-44},'favehotel',30,3,'#e52b86',.95);trees(k,f,7,12,12,7);
}
function harcoGlodok(k,p){
  // Slanted red screen with a mosaic of panels, hotel block behind.
  const red=0xa5303a,line=0x4b2329,tower=traced(p,[[-2168,-4212],[-2161,-4227],[-2126,-4236],[-2113,-4228],[-2099,-4190],[-2106,-4170],[-2122,-4150],[-2141,-4144],[-2150,-4151]]);
  mass(k,p.path,0,9,{style:'curtain',glass:0x4e5a5c,trim:0xb9b7ae,floor:4.5,bay:5,roof:0xa9a69a});
  mass(k,grow(tower,-.4),9,40,{style:'band',wall:0xe4e2da,glass:0x586b74,floor:3.2,bay:3.4,roof:0xcfc8b6,parapet:1.4});
  const f=south(-1,39.6),g=frame(k,f),P=(u,y,o)=>{const [x,z]=at(f,u,o);return [x,y,z];},lean=y=>.4+(y-9)*.14;
  slope(k,red,P(-34,9,lean(9)),P(34,9,lean(9)),P(38,30,lean(30)),P(-38,30,lean(30)));for(const s of [-1,1])slope(k,line,P(s*34,9,lean(9)),P(s*38,30,lean(30)),P(s*38,30,-9),P(s*34,9,-9));slope(k,0x8f8d84,P(-38,30,lean(30)),P(38,30,lean(30)),P(38,30,-9),P(-38,30,-9));
  const tilePanel=(color,u,y,w,h,o=.14)=>slope(k,color,P(u-w/2,y-h/2,lean(y-h/2)+o),P(u+w/2,y-h/2,lean(y-h/2)+o),P(u+w/2,y+h/2,lean(y+h/2)+o),P(u-w/2,y+h/2,lean(y+h/2)+o));
  for(const a of [[0x4a5426,2,27.4,36,3.6],[0xd9a43a,24,24,3,11.6],[0xe6e6e1,-24,15.4,3.4,10],[0xe6e6e1,-4,15.8,6,8.4],[0xe6e6e1,13,14.8,14,5.4],[0xd9a43a,3,14.4,3.4,4.6],[0xa9c0dc,8,22.6,16,2.6],[0xa9c0dc,-24,23.4,9,2.2],[0xe6e6e1,33,22,10,3]])tilePanel(...a);
  if(k.detail){for(const y of [12,18.4,21,25.2])tilePanel(line,0,y,69+(y-9)*.38,.22,.1);for(const u of [-30,-18,-9,19,28])tilePanel(line,u,19.5,.24,20.4,.1);}
  g(0xd9dbd6,0,8.4,5,66,.9,12);for(const u of spread(7,58))put(k,post,0xb9bcb8,f,u,4,9,.9,8,.9);for(let i=0;i<4;i++)g(0xb7b3a8,0,1.6-i*.45,10+i*1,26,.45,1.2);
  strip(k,{...f,z:40.4},62,5,4.4,0x4e5a5c,{share:.6,room:5});for(const u of spread(7,58)){const [x,z]=at(f,u,9.6);bulb(k,x,7.7,z,.7);}
  wordmark(k,'HARCO GLODOK',-1,10,50.3,1.9,0,'#ffffff');sign(k,side(tower,p,250),'HARCOSKY',36,2.6,'#8e2f35',.7);
}

function arsip(k,p){
  // Reynier de Klerk's country house with red shutters and garden pavilions.
  const red=0x93302f,h=10.2,c=rect(0,0,24.6,22.4),pale=0xf4f1e9;
  block(k,c,0,h,pale);cornice(k,c,h,0xe2dccd,1.1,.5);tiles(k,south(0,0),24.6,22.4,h+.3,6.2,0xb75f3d,{over:1.5,flat:.1});
  for(const s of [-1,1]){k.box(0xe9e4d8,s*4,h+7,0,.8,1.6,.8);k.shape(point,0xd9d5c9,s*4,h+8.3,0,.3,1.4,.3);}
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},g=frame(k,f),o={rim:0xffffff,shut:red};
    windows(k,f,len-1,7,7.6,1.4,2.9,o);windows(k,f,len-1,7,2.8,1.4,3.2,{...o,skip:i=>i===3});g(red,0,2.4,.2,2.2,4.6,.3);g(0xe0d9c9,0,4.9,.2,3.4,.5,.6);g(0xddd6c7,0,5.2,.1,len,.3,.3);g(0xcfc7b7,0,.4,.2,len+.4,.8,.6);
  });
  const part=(key,h1,r)=>{
    const o=p.parts[key],c1=o.reduce(([x,z],v)=>[x+v.x/4,z+v.y/4],[0,0]),w=o[0].distanceTo(o[1]),d=o[1].distanceTo(o[2]),f={x:c1[0],z:c1[1],yaw:Math.atan2(o[0].y-o[1].y,o[1].x-o[0].x)};
    block(k,o,0,h1,pale);tiles(k,f,w,d,h1+.1,r,0xb75f3d,{over:1});walls(o,(a,b,len,x,z,yaw)=>windows(k,{x,z,yaw},len-1,Math.max(1,Math.round(len/(k.detail?4.4:9))),2.3,1.4,2.4,{shut:red}));return f;
  };
  part('arsip_north',4,2.8);part('arsip_south',4,2.8);part('arsip_pavn',4.6,3.8);part('arsip_pavs',4.6,3.6);part('arsip_rear',7,3.6);
  // Lawns behind the house and towards Jalan Gajah Mada, with the name wall.
  const [x,z]=local(p,-2079,-3020);k.box(0x7da05b,x,.12,z,30,.2,46);
  const f=north(0,-22),g=frame(k,f);k.shape(drum,0x7da05b,0,.25,-29,27,.4,32);k.box(0xb8a58b,0,.14,-28,38,.18,40);k.shape(drum,0xd6cfbf,0,.6,-26,3,.5,3);
  k.box(0xd8dcdc,0,8,-24,.2,16,.2);const s=north(0,-46);frame(k,s)(0x8e2f2b,0,1.5,0,15,3,.9);frame(k,s)(0x24282a,0,1.4,.5,14,2.4,.14);wordmark(k,'ARSIP NASIONAL',0,1.9,-46.65,.95,pi,'#e4d3a3');wordmark(k,'REPUBLIK INDONESIA',0,.9,-46.65,.75,pi,'#e4d3a3');
  if(k.detail)for(const [a,b] of [[-16,-38],[16,-38],[-17,-24],[17,-24],[12,34],[-12,40]])k.tree(a,b,7+a%2);
}
function sion(k,p){
  // Portuguese church outside the walls: plain hall, tall arched windows, hipped roof.
  const h=11.4,c=rect(-8.2,0,37,27.2),brown=0x7a4b35,pale=0xf5f2ea;
  block(k,c,0,h,pale);cornice(k,c,h,0x4d5a60,1.1,.5);tiles(k,south(-8.2,0),37,27.2,h+.3,8.6,0xc06a45,{over:1.5});
  walls(c,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw},n=len>30?5:3,g=frame(k,f);
    windows(k,f,len-3,n,5.2,2.4,4.4,{rim:brown,arch:true,cross:0xb98d6a,skip:i=>len>30&&i===2});g(0xd8d2c4,0,.5,.1,len,1,.4);
    if(len<30)return;
    g(brown,0,1.9,.2,2.7,3.6,.3);put(k,head,brown,f,0,3.7,.2,2.7,2.7,.3);for(const s of [-1,1])g(pale,s*1.9,2.6,.4,.6,5.2,.7);g(pale,0,5.4,.4,4.8,.6,.9);pediment(k,f,5,5.7,1.3,pale,.7,.1);
    windows(k,f,1,1,8.6,2.2,1.4,{rim:brown,arch:true});g(0xf7f7f3,0,8.8,.4,.24,1.8,.1);g(0xf7f7f3,0,9,.4,1.1,.24,.1);
  });
  const v=rect(18.4,-.3,16.4,9.2);block(k,v,0,5.4,pale);tiles(k,south(18.4,-.3),16.4,9.2,5.5,3.8,0xc06a45);windows(k,south(18.4,4.35),14,3,2.6,1.6,2.4);
  // Bell frame and clipped garden on the path side.
  const f=south(-8.2,13.6);k.box(0xb8a58b,-8.2,.12,24,5,.2,20);for(const s of [-1,1]){k.box(0x7d9f5b,-8.2+s*10,.15,24,14,.25,17);if(k.detail)for(let i=0;i<4;i++)k.shape(point,0x3f7440,-8.2+s*(4.4+i%2*4),1.8,17+i*4,2,3.4,2);}
  for(const s of [-1,1])k.box(0xe9e4d8,14+s*1.6,3,16,.7,6,.7);k.box(brown,14,6,16,4.4,.5,1);k.shape(dome,0x8d7440,14,3.9,16,1.8,2.2,1.8);
  trees(k,{...f,x:-8},4,11,30,7);
}
function luarBatang(k,p){
  // Two pyramid roofs over the prayer hall and shrine, twin tall minarets.
  const pale=0xf4f3ea,green=0x3f8f6a;
  const half=(x,z,w,d,h,r)=>{const c=rect(x,z,w,d);block(k,c,0,h,pale);cornice(k,c,h,0xe3e6dc,1,.5);tiles(k,south(x,z),w,d,h+.3,r,0xd0744c,{over:1.2,cap:0xf0dfc8});k.shape(dome,0xd9b45a,x,h+r,z,1.1,1.6,1.1);k.box(0xd9b45a,x,h+r+1.6,z,.18,1.8,.18);
    walls(c,(a,b,len,x1,z1,yaw)=>{const f={x:x1,z:z1,yaw},n=Math.round(len/3.8);windows(k,f,len-1,n,2.4,2.4,2.8,{rim:0xffffff,arch:true});frame(k,f)(green,0,5.3,.2,len,.35,.4);});};
  half(-8.4,5,20.4,20.4,7,8);half(9,-8.4,17.6,17.6,7,6.6);
  block(k,rect(8.4,9.8,12.4,17.4),0,5.4,pale,0x9fb3b4,1);windows(k,east(14.6,9.8),16,4,2.4,2.4,2.8,{arch:true});
  for(const key of ['luar_minaret_n','luar_minaret_s']){
    const o=p.parts[key],[x,z]=o.reduce(([a,b],v)=>[a+v.x/4,b+v.y/4],[0,0]);
    k.box(pale,x,3.2,z,6.6,6.4,6.6);
    for(const [y0,y1,d] of [[6.4,18,5],[18,29,4.3],[29,37,3.6]]){k.shape(eight,pale,x,(y0+y1)/2,z,d,y1-y0,d);k.shape(eight,0xe7dcb4,x,y1,z,d+2.4,.7,d+2.4);if(k.detail){k.shape(eight,green,x,y1+.75,z,d+2.1,.8,d+2.1);k.shape(eight,pale,x,y1+.8,z,d+1.7,.9,d+1.7);}for(let i=0;i<4;i++){const a=i*pi/2;k.frame(x+Math.sin(a)*d*.47,z+Math.cos(a)*d*.47,a)(green,0,(y0+y1)/2+1,0,.9,3,.24);}}
    for(const y of [19.6,30.6,38.6])for(let i=0;i<4;i++){const a=i*pi/2+pi/4;bulb(k,x+1.9*Math.sin(a),y,z+1.9*Math.cos(a),.5);}
    k.shape(point,pale,x,43.4,z,3.8,12.8,3.8);k.shape(dome,0xd9b45a,x,49.4,z,.8,1,.8);
  }
}

const art='Jakarta · Seni dan sejarah',mall='Jakarta · Pusat belanja',old='Wisata dan museum';
// Rows as in bumn/index.js, with the kind and menu group of each place.
export const rows=[
  {id:'fatahillah',group:old,name:'Museum Sejarah Jakarta · Fatahillah, Kota Tua',kind:'culture',h:30,pad:112,draw:fatahillah,view:{zoom:130,bearing:165,pitch:26},alias:['Museum Fatahillah','Museum Sejarah Jakarta','Taman Fatahillah'],keep:(u,v)=>within(square,u,v)},
  {id:'museumWayang',group:art,name:'Museum Wayang · Kota Tua',kind:'culture',h:17,parts:['mwayang_south'],draw:wayang,view:{zoom:85,bearing:65,pitch:24},alias:['Museum Wayang']},
  {id:'museumSeniRupa',group:art,name:'Museum Seni Rupa dan Keramik',kind:'culture',h:15.5,pad:16,draw:seniRupa,view:{zoom:125,bearing:-95,pitch:28}},
  {id:'cafeBatavia',group:art,name:'Cafe Batavia · Taman Fatahillah',kind:'culture',h:14.5,draw:cafeBatavia,view:{zoom:70,bearing:40,pitch:26},alias:['Cafe Batavia']},
  {id:'gedungJasindo',group:art,name:'Gedoeng Jasindo · Taman Fatahillah',kind:'office',h:26,draw:jasindo,view:{zoom:85,bearing:45,pitch:24},alias:['Gedoeng Jasindo']},
  {id:'dasaadMusin',group:art,name:'Gedung Dasaad Musin · Kota Tua',kind:'office',h:22.8,draw:dasaad,view:{zoom:80,bearing:135,pitch:24}},
  {id:'kantorPosKota',group:art,name:'Kantor Pos Kota Tua',kind:'office',h:22,pad:15,draw:kantorPos,view:{zoom:115,bearing:-5,pitch:28},alias:['Pos Indonesia']},
  {id:'bank',group:old,name:'Museum Bank Indonesia',kind:'culture',h:24,pad:16,draw:bankIndonesia,view:{zoom:165,bearing:95,pitch:30}},
  {id:'museumMandiri',group:art,name:'Museum Bank Mandiri · Kota Tua',kind:'culture',h:23,pad:16,draw:bankMandiri,view:{zoom:155,bearing:95,pitch:30},alias:['Museum Bank Mandiri','Museum Mandiri']},
  {id:'stasiunKota',group:'Bandara dan stasiun',name:'Stasiun Jakarta Kota · Beos',kind:'transit',h:21.8,pad:16,draw:stasiunKota,view:{zoom:290,bearing:-70,pitch:32},alias:['Stasiun Jakarta Kota']},
  {id:'tokoMerah',group:art,name:'Toko Merah · Kali Besar',kind:'culture',h:20.5,draw:tokoMerah,view:{zoom:85,bearing:75,pitch:24},alias:['Toko Merah']},
  {id:'charteredBank',group:art,name:'Gedung Chartered Bank · Kali Besar',kind:'office',h:30,draw:chartered,view:{zoom:125,bearing:40,pitch:24},alias:['Gedung Bank Mandiri (d/h Chartered Bank)']},
  {id:'kotaIntan',group:art,name:'Jembatan Kota Intan',kind:'landmark',h:10.6,draw:kotaIntan,view:{zoom:55,bearing:-10,pitch:20},alias:['Jembatan Kota Intan']},
  {id:'bahari',group:old,name:'Museum Bahari',kind:'culture',h:13.2,parts:['bahari_west','bahari_yard'],pad:20,draw:bahari,view:{zoom:190,bearing:150,pitch:34}},
  {id:'menaraSyahbandar',group:art,name:'Menara Syahbandar · Pasar Ikan',kind:'landmark',h:22.2,pad:9,draw:syahbandar,view:{zoom:60,bearing:-15,pitch:18},alias:['Menara Syahbandar']},
  {id:'galanganVoc',group:art,name:'Galangan VOC',kind:'culture',h:13.6,parts:['galangan_south'],pad:16,draw:galangan,view:{zoom:140,bearing:-70,pitch:32},alias:['Galangan VOC','Bekas Galangan Kapal VOC']},
  {id:'mercureBatavia',group:'Hotel dan resor',name:'Mercure Jakarta Batavia',kind:'hotel',h:47.5,draw:mercureBatavia,view:{zoom:150,bearing:60,pitch:26},alias:['Mercure Jakarta Batavia','Mercure Jakarta Batavia Hotel']},
  {id:'gerejaFatima',group:art,name:'Gereja Santa Maria de Fatima · Glodok',kind:'culture',h:14.4,pad:8,draw:fatima,view:{zoom:90,bearing:-105,pitch:34}},
  {id:'dharmaBhakti',group:art,name:'Vihara Dharma Bhakti · Kim Tek Ie',kind:'culture',h:15,pad:9,draw:dharma,view:{zoom:80,bearing:-5,pitch:30},alias:['Yayasan Wihara Dharma Bhakti','Vihara Dharma Bhakti']},
  {id:'toasebio',group:art,name:'Vihara Dharma Jaya Toasebio',kind:'culture',h:21,pad:5,draw:toasebio,view:{zoom:62,bearing:72,pitch:24}},
  {id:'chinatownPoint',group:mall,name:'Pancoran Chinatown Point',kind:'mall',h:92,draw:chinatownPoint,parts:['ccp_tower'],view:{zoom:165,bearing:-10,pitch:22},alias:['Pancoran Chinatown Point']},
  {id:'gapuraPancoran',group:art,name:'Gapura Pecinan Glodok Pancoran',kind:'landmark',h:12.4,pad:5,draw:gapura,view:{zoom:52,bearing:-128,pitch:28}},
  {id:'candraNaya',plan:'centralCity',group:art,name:'Candra Naya old Chinese house',kind:'culture',h:118,draw:candraNaya,view:{zoom:150,bearing:14,pitch:44}},
  {id:'pasarPagi',group:mall,name:'Pasar Pagi Mangga Dua',kind:'mall',h:40,pad:16,draw:pasarPagi,view:{zoom:230,bearing:10,pitch:30}},
  {id:'itcMangdu',group:mall,name:'ITC Mangga Dua',kind:'mall',h:48,draw:itcMangdu,view:{zoom:255,bearing:12,pitch:36}},
  {id:'malMangdu',group:mall,name:'Mal Mangga Dua',kind:'mall',h:34,parts:['mangga_bridge'],draw:mallMangdu,view:{zoom:235,bearing:200,pitch:34}},
  {id:'lindeteves',group:mall,name:'Lindeteves Trade Center',kind:'mall',h:46,draw:lindeteves,view:{zoom:215,bearing:-98,pitch:34},alias:['LTC Glodok Hayam Wuruk']},
  {id:'harcoGlodok',group:mall,name:'Harco Glodok',kind:'mall',h:43,pad:16,draw:harcoGlodok,view:{zoom:140,bearing:-85,pitch:24},alias:['Harco Glodok']},
  {id:'arsipNasional',group:art,name:'Gedung Arsip Nasional · Gajah Mada',kind:'culture',h:19.8,parts:['arsip_north','arsip_south','arsip_pavn','arsip_pavs','arsip_rear'],pad:12,draw:arsip,view:{zoom:120,bearing:80,pitch:28},alias:['Gedung Arsip Nasional RI','Gedung Arsip Nasional Republik Indonesia']},
  {id:'gerejaSion',group:art,name:'Gereja Sion',kind:'culture',h:21,pad:26,draw:sion,view:{zoom:95,bearing:-60,pitch:28},alias:['GPIB Sion']},
  {id:'luarBatang',group:art,name:'Masjid Keramat Luar Batang',kind:'culture',h:51,parts:['luar_minaret_n','luar_minaret_s'],pad:8,draw:luarBatang,view:{zoom:105,bearing:55,pitch:26},alias:['Masjid Jami Keramat Luar Batang']}
];
