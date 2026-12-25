import * as THREE from 'three';
import { at, sign } from '../../bsd-landmarks.js';
import { mass, rect, vec, walls } from '../../bumn/kit.js';
import { footprints } from '../../district-plans.js';
import { facet, hipped, pitched, round, row, spot, steps, wall } from '../../kawasan/bogor.js';

// More landmarks of the city of Yogyakarta and the tower of its airport. Outlines from
// OpenStreetMap and satellite imagery, +z is the front. Most heights are estimates
// from photographs; the cone (31.8 m) and the airport tower (48.5 m) are published.
export const plans={
  bentengVre:[390806.5,178978.2,-1.6370,172.3,174.5,12,[[81,-49,83.9,-86.6,48.6,-81.7,42.4,-69.6,25.7,-72.4,-46,-69.6,-51.8,-82,-86.1,-87.2,-81.7,-49.7,-71,-47.7,-72.4,-24.1,-72.4,24.8,-71.2,47.2,-82.3,52.6,-86.2,87.2,-51.3,83.3,-47,71.8,-31.9,72.5,6.8,72.1,22.6,72.8,45.7,70.2,50.2,81.8,67.9,84.8,86.2,86.4,82,49.4,70.5,45.2,71.1,29.8,69,-45.3]]],
  gedungAgung:[390526.0,178969.1,1.4884,58.4,51.3,12,[[26.7,-25.6,-14.2,-25.6,-14.2,-24.4,-29.2,-24.4,-29.2,-19.1,-19.1,-19.1,-19.1,-10.7,-27.3,-10.7,-27.3,-4,-19,-4,-19,13.9,-21.1,13.9,-21.1,22.8,-14.5,22.8,-14.5,25.6,22,25.6,22,23.5,29.2,23.5,29.2,14.2,26.7,14.2]]],
  gedungAgungBlk:[390469.5,178959.8,1.4884,24.9,63.0,8,[[12.4,-31.5,-12.4,-31.5,-12.4,-6.9,-9.9,-6.9,-9.8,31.5,9.5,31.5,9.5,-7.1,12.4,-7.1]]],
  gedungAgungTmn:[390591.6,178968.4,1.4884,40.3,56.8,2,[[8.1,-28.4,-9.9,-27.9,-19.3,-20.1,-20.1,-6,-17.2,17.8,-7.6,24.1,.8,28.4,9.7,27.7,14.5,24.3,18.6,13.9,20.1,-4.3,16.9,-19.1]]],
  titikNolYk:[390613.7,179065.6,-0.1292,35.1,50.5,2,[[4.8,-25.3,4.8,-16.9,-17.5,22.6,-17.3,25.3,-1,23.1,3.7,21.2,11.8,15.4,17.1,7.6,17.5,-22.1,13.9,-25.1]]],
  titikNolTimur:[390657.4,179065.6,-0.1292,31.2,51.0,2,[[15.1,19.5,7.7,8.2,7.9,6,5.8,2.8,3.7,1.9,-5.5,-12.7,-5.6,-25.5,-15.6,-25.1,-15,8.7,-13.7,13.4,-11.7,16.7,-6.3,22.4,1,25.5,15.6,24.2]]],
  bniNol:[390591.5,179117.5,3.0124,49.5,33.6,18,[[24.8,12.2,24.8,-15.5,-24.8,-16.8,-24.6,11.9,-21.3,14.9,-10.7,14.1,-10.6,15.8,-8.3,15.6,-8.2,16.8,-2.9,16.3,-3,14.1]]],
  posNol:[390669.1,179145.0,3.0235,50.6,52.3,16,[[25.3,23.4,25.2,-10.1,15.4,-9.8,15.6,-1.5,-4.3,-1.6,-4.9,-16.3,24.3,-16.2,24.4,-25.6,-6.7,-26.2,-6.8,-24.9,-23.2,-25.1,-23.4,7.4,-25.2,7.5,-25.3,23.9,-14.5,23.8,-14.3,26.2,-7.9,26.1,-8,23.7,3.5,23.6,3.5,26.2,11,26.1,11,23.6]]],
  soMaret:[390693.0,179058.5,-1.1470,48.6,47.7,9,[[-27.8,-.5,-14.2,-18.5,-3.5,-20.2,20.8,-6,15.6,20.2,.2,27.5,-20.1,23.9]]],
  alunKidul:[390459.9,180253.6,-0.1800,127.8,133.5,22,[[-56.1,66.7,52.8,65.2,60,61.9,63.7,55.6,63.9,-59.8,61.7,-64.8,56.6,-66.7,-56,-62.8,-61.8,-59.4,-63.9,-53.8,-63.7,58.3,-61.5,64.4]]],
  sasanaHinggil:[390479.6,180154.4,-0.1504,32.3,60.5,10,[[-13.7,13.1,-5.6,13.1,-5.5,30.3,4.6,30.2,4.5,12.4,11.8,12.4,11.7,-23.6,16.2,-23.7,16.2,-30.3,-16.2,-30.1,-16.1,-22.6,-13.8,-22.6]]],
  monjali:[391171.9,173374.7,-0.1758,69.5,69.2,32,[[-34.3,-26.3,-34.4,-5.2,-33.1,-5.2,-33.1,-3.1,-31.7,-3.1,-31.7,3.9,-33.1,3.9,-33.1,5.4,-34.7,5.4,-34.7,25,-30.5,25,-30.5,29.7,-25.8,29.7,-25.8,34.6,25.4,34.6,25.5,30.6,29.8,30.6,29.8,26.3,33.9,26.3,34,6.4,32.6,6.4,32.6,5.2,29.9,5.2,30,-2.4,33.2,-2.4,33.2,-4.1,34.7,-4.1,34.7,-25.2,30.6,-25.2,30.6,-29.9,26.3,-29.9,26.3,-34.6,-24.9,-34.6,-24.8,-30.8,-29.5,-30.2,-29.3,-26.4]]],
  balairungUgm:[392157.1,175401.3,2.8530,129.7,89.6,18,[[64.8,-44.8,-64.2,-44.8,-64.1,-21.7,-60.8,-21.8,-61.2,17.4,-64.7,17.3,-64.8,40.9,-15,41.1,-14.8,44.8,14,44.7,13.9,41.3,64,41.1,64.5,18.4,61.4,18.4,61.5,-21.7,64.7,-21.7]]],
  menaraYia:[357558.0,190282.0,1.9234,79.3,79.0,49,[[32,10.1,33.1,-1.4,29.6,-12.4,8.4,-37.4,-22.5,-33.5,-33.9,-29.5,-46.2,-19.1,-39.4,-6,-18.3,20.3,8.9,39.5,14.5,41.6]]]
};
// A rectangle in the axes of another plan: a bridge, a forecourt.
const beside=(id,base,u,v,w,d,h=2)=>{
  const [x,z,a]=plans[base],c=Math.cos(a),s=Math.sin(a);
  plans[id]=[x+u*c+v*s,z-u*s+v*c,a,w,d,h,[[-w/2,-d/2,w/2,-d/2,w/2,d/2,-w/2,d/2]]];
};
beside('vredeburgJbt','bentengVre',-2,84.5,9,25);
beside('monjaliS','monjali',-1,46.2,16,23);beside('monjaliU','monjali',0,-40.5,15,11.6);
beside('monjaliT','monjali',40.7,.2,12,8);beside('monjaliB','monjali',-40.7,-.4,12,8);
beside('balairungTmn','balairungUgm',-3,64,44,17);
plans.papanMalioboro=[390781.2,177846.4,-.13,3.4,3.4,5,[[-1.7,-1.7,1.7,-1.7,1.7,1.7,-1.7,1.7]]];
Object.assign(footprints,plans);

const group='Yogyakarta dan Solo',pi=Math.PI,tau=2*pi,white=0xf5f2ea,cream=0xe9dfc6,orange=0xc8683c,brown=0x6f5145,soot=0x55504d,dark=0x2f2b28,glass=0x3d5b66,
  green=0x24604a,lawn=0x7c9f52,paving=0xc6bfb0,brick=0x9c5b49,red=0xa8402f,gold=0xd9a93a,basalt=0x34363a;
const V=(a,b)=>new THREE.Vector2(a,b),turned=(points,n)=>new THREE.LatheGeometry(points.map(p=>V(...p)),n);
const drum=new THREE.CylinderGeometry(.5,.5,1,20),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),taper=new THREE.CylinderGeometry(.3,.5,1,8),cone=new THREE.ConeGeometry(.5,1,8),
  dome=new THREE.SphereGeometry(.5,10,5,0,tau,0,pi/2),ball=new THREE.SphereGeometry(.5,8,6),leaf=new THREE.IcosahedronGeometry(.5,1);
const range=(n,f)=>{for(let i=0;i<n;i++)f(i);},both=f=>{f(-1);f(1);};
const plain={style:'plain',parapet:0};
const slab=(k,path,h,color,y=0)=>mass(k,path,y,y+h,{...plain,wall:color,roof:color});
const box=(k,color,x,z,w,d,h,y=0)=>k.box(color,x,y+h/2,z,w,h,d);

// The kit in the frame of another plan, so that each building keeps its own axes.
function on(k,p,id){
  const [px,pz,angle]=plans[id],s=spot(p,px,pz,angle),q=(x,z)=>at(s,x,z),m=Object.create(k.m);
  m.vertex=(x,y,z,...r)=>{const [a,b]=q(x,z);k.m.vertex(a,y,b,...r);};
  m.shape=(geo,c,x,y,z,w,h,d,yaw=0,...r)=>{const [a,b]=q(x,z);k.m.shape(geo,c,a,y,b,w,h,d,yaw+s.yaw,...r);};
  m.frame=(x,z,yaw,lit)=>{const [a,b]=q(x,z);return k.m.frame(a,b,yaw+s.yaw,lit);};
  m.group={add(o){const [a,b]=q(o.position.x,o.position.z);o.position.x=a;o.position.z=b;o.rotation.y+=s.yaw;k.m.group.add(o);}};
  return {...k,m,frame:m.frame,shape:m.shape,box:m.frame(0,0,0),tree:(x,z,h)=>k.tree(...q(x,z),h),
    beam(c,a,b,r){const [i,j]=q(a[0],a[2]),[e,f]=q(b[0],b[2]);k.beam(c,[i,a[1],j],[e,b[1],f],r);}};
}
// The outline of a plan in its own axes.
const own=id=>{const [r]=plans[id][6];return vec(Array.from({length:r.length/2},(_,i)=>[r[2*i],r[2*i+1]]));};
function flag(k,x,z,h,base=.25){
  k.shape(taper,0xf2f2ee,x,base+h/2,z,.42,h,.42);k.shape(ball,gold,x,base+h+.15,z,.5,.5,.5);
  box(k,0xc8202f,x+1.35,z,2.5,.1,.85,h-1.1);box(k,0xffffff,x+1.35,z,2.5,.1,.85,h-1.95);
}
// A royal palm: grey trunk and drooping fronds.
function palm(k,x,z,h){
  k.shape(taper,0x9b9284,x,h/2,z,.9,h,.9);
  const n=k.detail?9:3;
  range(n,i=>{const a=i*tau/n+x,c=Math.cos(a),s=Math.sin(a),p=[x+c*1.7,h+1,z+s*1.7];k.beam(0x4f8240,[x,h-.1,z],p,.24);k.beam(0x5e9149,p,[x+c*3.2,h-.3,z+s*3.2],.2);});
}
// Plain walls under a tiled hip roof, with a row of shutters.
function house(k,x,z,w,d,yaw,h,roof,{rise=Math.min(w,d)*.3,wallColor=white,over=.9,step=4}={}){
  k.frame(x,z,yaw)(wallColor,0,h/2,0,w,h,d);hipped(k,x,z,w,d,h,rise,roof,{yaw,over});
  if(!k.detail)return;
  const f=(a,b,t,len)=>{const [u,v]=at({x,z,yaw},a,b);row(k,wall(u,v,yaw+t,len),Math.max(1,Math.round(len/step)),h*.3,1.2,h*.42,{color:0x5d7468});};
  f(0,d/2,0,w);f(0,-d/2,pi,w);f(w/2,0,pi/2,d);f(-w/2,0,-pi/2,d);
}

// Fort Vredeburg, 1787: white ramparts with four arrow bastions around the barracks.
const barracks=[[-55.9,10.9,18,64,7.2,orange],[-23.5,9.5,17.4,65,7.2,orange],[25.6,19.9,16.4,39,7.2,orange],[26,-11.8,21.8,23,7.2,orange],
  [29.5,55,46,11,4.6,brown],[-33.5,51.7,46,7,4.4,0x8a4636],[-43.9,-43.6,15,24,4.6,orange],[55.9,10.7,11,37,4.4,soot],[-64.5,-61.5,11,25,4.6,soot],[60,-23.6,7,41,4.2,soot],
  [36.5,-45.4,11,22,4.6,soot],[26.3,-47,7,20,4.2,soot],[-62.6,64.4,11,8,3.8,orange,-.71],[62.6,64.2,9,11.5,3.8,orange,-.65],[56.3,-58.9,9.5,9,4.2,soot,-.77],[-32.3,-60.1,11,7,3.6,orange]];
function vredeburg(k,p){
  const {box:b}=k,path=p.path;
  slab(k,rect(-2,0,9,134),.14,0x8b8880);slab(k,rect(1.5,-24.5,130,6),.12,0x8b8880);
  slab(k,rect(-19,-49,22,29),.18,lawn);slab(k,rect(14,-49,16,29),.18,lawn);
  walls(path,(a,q,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),gate=Math.abs(x+2)<8&&z>60;
    if(gate)return;
    f(white,0,2.4,-.9,len+.5,4.8,1.8);f(0xdcd7cb,0,4.95,-.9,len+.8,.3,2.2);
    f(0x7d8a5a,0,1.5,-3.2,Math.max(1,len-4),3,3);
  });
  // The wall is one long side here: the two halves leave the gate free.
  both(s=>{b(white,s*20.6-2,2.4,71.6,29,4.8,1.8);b(0xdcd7cb,s*20.6-2,4.95,71.6,29.3,.3,2.2);});
  for(const [x,z] of [[81,-83],[-82,-83],[-82,83],[82,82.5]]){k.shape(drum,white,x,3.4,z,3.2,6.8,3.2);k.shape(dome,0xdcd7cb,x,6.8,z,3.7,2.6,3.7);if(k.detail)range(4,i=>k.frame(x,z,i*pi/2)(dark,0,5.6,1.62,.6,.9,.1));}
  for(const [x,z,w,d,h,c,yaw=0] of barracks)house(k,x,z,w,d,yaw,h,c);
  // Gatehouse with its pedimented portal.
  b(white,-2,3.4,67.6,13.4,6.8,10);b(0xded8ca,-2,7.6,67.6,12.6,1.8,9.2);hipped(k,-2,67.6,13,9.6,8.4,3.8,0xa8573f,{over:1.1});
  if(k.detail)both(s=>k.beam(0x7a4636,[s*1.7-2,12.25,67.6],[s*7.5-2,8.5,73.4],.16));
  const g=k.frame(-2,72.6,0);
  g(white,0,3.2,.6,8.6,6.4,1.4);k.shape(round,dark,-2,.2,73.1,3.4,3.9,1);
  for(const x of [-4,-2.75,2.75,4]){k.shape(drum,white,x-2,3,74.2,.85,5.2,.85);g(white,x,.5,1.6,1.1,.6,1.1);}
  g(white,0,6,1.2,10,.9,2.4);g(0xdcd7cb,0,6.55,1.3,10.6,.22,2.8);
  facet(k,white,[[-7.2,6.66,75.1],[3.2,6.66,75.1],[-2,8.2,75.1]],[0,0,1]);
  both(s=>facet(k,0xdcd7cb,[[-2+s*5.4,6.62,75.3],[-2+s*5.4,6.62,72],[-2,8.35,72],[-2,8.35,75.3]],[s,2,0]));
  sign(k,wall(-2,75.01,0,1),'VREDEBURG',6.02,.62,'#3a3632',.05);
  // Causeway across the moat.
  const w=on(k,p,'vredeburgJbt');
  box(w,brick,0,0,5,24.6,.55);
  both(s=>{for(const z of [-8,-2.5,3,8.5])w.box(white,s*3.1,.95,z,1.4,1.5,1.4);w.box(white,s*3.1,.85,.2,.5,.9,17);if(k.detail)for(const z of [-8,-2.5,3,8.5])w.box(0xdcd7cb,s*3.1,1.8,z,1.7,.22,1.7);});
  for(const [x,z,h] of [[-7,-22,9],[-7,-8,10],[-7,6,9],[7,-26,8],[7,22,9],[68,55,9],[-70,55,8],[44,-8,6]])k.tree(x,z,h);
}

// Gedung Agung, the state palace: three hipped roofs behind a long white veranda.
function agung(k,p){
  const {box:b}=k,m=6,pale=0xdfe6e4;
  slab(k,rect(m,-1,46,48),.5,0xb9b3a6);
  b(white,m,3.4,-5,44,5.8,40);
  range(3,i=>hipped(k,m+(i-1)*14.6,-5,14.2,40,6.6,4.8,brown,{over:.3}));
  b(white,m,6.4,-5,44.6,.9,40.6);
  // Veranda under a lean-to roof.
  facet(k,soot,[[m-20,4.6,23.6],[m+20,4.6,23.6],[m+20,6.5,15.4],[m-20,6.5,15.4]],[0,1,.2]);
  b(white,m,4.45,23.2,40,.35,.5);b(pale,m,2.5,19.5,38,4,.4);b(0xe7d3b4,m,7.1,15.2,41,1.7,.5);b(white,m,8,15.2,41.6,.3,.9);
  row(k,wall(m,19.7,0,38),k.detail?13:5,.7,k.detail?1.7:4,2.9,{color:0x7d948f,trim:0xffffff});
  range(k.detail?14:6,i=>{const n=k.detail?13:5;k.shape(octagon,white,m+(i/n-.5)*39,2.4,23,.6,4.2,.6);});
  // Golden Garuda over the entrance.
  b(gold,m,8.6,15.6,.8,1.5,.2);both(s=>{b(gold,m+s*.9,8.9,15.6,1.1,1,.18);b(gold,m+s*.5,8.1,15.6,.6,.4,.18);});
  both(s=>{const x=m+s*22.6;b(white,x,3.5,19,5.4,7,8.4);b(0xe7e1d2,x,7.15,19,6.2,.4,9.2);b(white,x,7.7,19,5.2,.8,8.2);k.shape(round,0x6b7a78,x,.4,22.6,2.8,4.6,.75);both(e=>b(white,x+e*2.1,3.6,23.35,.6,6.6,.4));});
  b(white,-24,2.3,-9,8,4.6,26);hipped(k,-24,-9,8,26,4.6,2.6,soot);
  steps(k,wall(m,23.6,0,1),9,3,.5,.1,.5);
  const r=on(k,p,'gedungAgungBlk');house(r,0,0,18,62,0,5,0x7b736c,{rise:5});
  // Forecourt: oval lawn, flagpole and the temple guardian.
  const t=on(k,p,'gedungAgungTmn');
  slab(t,own('gedungAgungTmn'),.22,lawn);
  t.shape(drum,0xd8d2c4,1,.35,13,2.4,.5,2.4);flag(t,1,13,19);
  t.box(0x5b7f45,1,.55,20.5,9,.7,4.4);t.box(0xb9a98a,1,.7,20.5,4,1.3,3.4);
  const stone=0xb08860;
  t.shape(ball,stone,1,2.3,20.4,2.5,2.4,2);t.shape(ball,stone,1,3.9,20.5,1.5,1.5,1.4);t.shape(dome,0x96714c,1,4.2,20.4,1.7,1.1,1.6);
  both(s=>{t.shape(ball,stone,1+s*1,1.6,21,1.2,1,1.7);t.shape(ball,stone,1+s*1.2,2.5,20.8,.7,1.5,.8);});t.beam(stone,[2.6,1.4,21.4],[2.5,4,21.1],.22);
  for(const [x,z,h] of [[-16,2,5],[-14,12,5],[15,-10,5]])t.tree(x,z,h);
}

// Kilometre zero: the crossing's two paved corners between the bank, the post office
// and the monument to the attack of 1 March 1949.
function lamp(k,x,z){
  if(!k.detail){k.box(green,x,2.9,z,.36,5.8,.36);k.box(0xfff1c8,x,6,z,1.4,.8,1.4);return;}
  k.shape(octagon,green,x,.5,z,.7,1,.7);k.shape(taper,green,x,2.9,z,.36,5.2,.36);k.shape(ball,gold,x,2,z,.45,.3,.45);
  range(4,i=>{const a=i*pi/2,c=Math.cos(a)*1.05,s=Math.sin(a)*1.05;k.beam(green,[x,4.6,z],[x+c,5.2,z+s],.07);k.shape(octagon,0xfff1c8,x+c,5.6,z+s,.5,.75,.5);k.shape(cone,green,x+c,6.15,z+s,.7,.4,.7);});
  k.shape(octagon,0xfff1c8,x,6.1,z,.55,.8,.55);k.shape(cone,green,x,6.75,z,.75,.5,.75);
}
const seat=(k,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0x9b6a3f,0,.72,0,2.1,.12,.7);both(s=>f(dark,s*.95,.55,0,.12,.7,.75));};
function bank(k){
  const roof=0x84432f,top=0xe4e0d5,path=own('bniNol').slice(0,5).concat(vec([[24.8,14.1]]));
  mass(k,path,0,13,{...plain,wall:white,roof:0x9a938a});
  for(const [x,z,w,d] of [[0,7.4,47,12],[0,-10,47,12],[-18,-1.6,12,30],[18.5,-1.6,11,30]])hipped(k,x,z,w,d,13.2,4.6,roof,{over:.1});
  walls(path,(a,q,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?3.6:6))),w=wall(x,z,yaw,len);
    f(top,0,13.3,0,len+.4,.8,.7);f(top,0,.5,.1,len+.2,1,.5);
    if(len<4)return;
    row(k,w,n,1.3,1.9,3.2,{color:0x48525a});row(k,w,n,9.1,k.detail?1.8:2.2,1.9,{color:0x37424a});
    if(!k.detail)return;
    range(n+1,i=>f(white,(i/n-.5)*(len-.6),6.9,.3,.5,12.6,.6));
    // Pierced ornament between the storeys.
    range(n,i=>range(3,j=>f(0xd5d0c3,((i+.5)/n-.5)*len+(j-1)*.55,7,.1,.3,2.2,.14)));
    f(top,0,5.2,.12,len,.25,.3);f(top,0,8.7,.12,len,.25,.3);
  });
  // Stair tower over the corner entrance.
  const t=k.frame(-6.6,12.4,0);
  t(white,0,9.5,0,8,19,9.4);t(top,0,19.1,0,8.8,.6,10.2);hipped(k,-6.6,12.4,8,9.4,19.3,5,roof,{over:.8});
  both(s=>t(white,s*3.3,9.3,4.75,1.1,18.6,.6));t(0xd5d0c3,0,11.5,4.75,2.6,8.4,.14);if(k.detail)range(9,i=>t(white,0,7.8+i*.95,4.86,2.4,.22,.12));
  t(dark,0,2.2,4.8,3.4,4.2,.2);t(0xd8432c,0,4.9,5.4,5.6,1.1,1.2);t(0xffffff,-1.5,4.9,6.05,2.4,.8,.08);t(0xffffff,0,17,4.95,3.4,1.5,.3);
  sign(k,wall(-6.6,17.2,0,1),'BNI',17,1.15,'#0b6b75',.35);sign(k,wall(-6.6,18.4,0,1),'BNI',4.9,.65,'#0b6b75',.12,-1.5);sign(k,wall(-6.6,18.4,0,1),'YOGYAKARTA',4.9,.42,'#ffffff',.12,1.3);
}
function post(k){
  const wallColor=0xe6e2d6,trim=0xc9572f,roof=0x5d534d;
  const wing=(x,z,w,d,h=10)=>{box(k,wallColor,x,z,w,d,h);hipped(k,x,z,w,d,h,4.8,roof,{over:.8});};
  wing(0,16,49,14);wing(18,-10,14,30);wing(-16.5,-9,15.5,32);box(k,0x6d9b84,1,-3,19,24,4.6);box(k,wallColor,1,-3,18.6,23.6,4.4);
  for(const [x,z,yaw,len,bays] of [[0,23,0,49,13],[24.5,16,pi/2,14,3],[25,-10,pi/2,30,8],[-24.3,-4,-pi/2,38,10]]){
    const w=wall(x,z,yaw,len),n=k.detail?bays:Math.ceil(bays/2),f=k.frame(x,z,yaw);
    row(k,w,n,1.2,1.8,2.6,{color:glass,trim:0xffffff});row(k,w,n,6,1.8,2.3,{color:glass,trim:0xffffff});
    f(trim,0,5.2,.12,len,.22,.2);f(0xf7f4ea,0,9.8,.2,len+.6,.5,.7);f(trim,0,.5,.12,len,1,.2);
  }
  // Raised centre with three great arches.
  box(k,0xefe9da,0,22.6,17,3,11.6);box(k,0xffffff,0,22.6,17.8,3.6,.5,11.5);
  range(3,i=>{const x=(i-1)*4.8;if(k.detail)k.shape(round,0xffffff,x,5.9,24,4.1,4.6,.3);k.shape(round,glass,x,6,24.15,3.3,4,.3);if(k.detail)range(3,j=>box(k,0xffffff,x+(j-1)*.9,24.5,.12,.1,3.2,6));k.shape(round,dark,x,0,24,3,3.7,.3);});
  box(k,0x8d9296,0,24.9,19,3.4,.35,4.7);box(k,trim,0,24.2,17.2,.2,.25,5.5);both(s=>box(k,white,s*8.6,26.2,.35,.35,4.7));
  sign(k,wall(0,24.6,0,1),'KANTOR POS',11,.8,'#c9572f',-.35);
}
// Wayang mountain, the crown of the monument.
const gunungan=new THREE.ExtrudeGeometry(new THREE.Shape([[-.34,0],[.34,0],[.36,.2],[.5,.36],[.36,.55],[.16,.78],[0,1],[-.16,.78],[-.36,.55],[-.5,.36],[-.36,.2]].map(p=>V(...p))),{depth:.3,bevelEnabled:false});
function attack(k){
  const {box:b}=k,relief=0x46484c;
  slab(k,own('soMaret'),.2,0x8d8f90);
  range(5,i=>b(basalt,0,.2+i*.2,-6,13-i*.7,.42,14-i*1.3));
  b(basalt,0,.75,-9.5,30,1.1,8);
  b(basalt,0,3,-8.6,10,4.6,4.4);b(relief,0,3.2,-6.3,1.5,2.6,.2);
  both(s=>{b(basalt,s*6.6,2.6,-9,3.4,3.8,3.4);b(white,s*2.9,3.7,-6.33,.8,.5,.08);
    const f=k.frame(s*12.6,-7.6,-s*.32);f(basalt,0,2.1,0,9.4,3.2,1);f(relief,0,2.2,.52,8.6,1.9,.12);f(basalt,0,3.8,0,9.8,.3,1.4);});
  b(white,0,3,-12.6,27,5.6,.8);b(basalt,0,5.9,-12.6,27.4,.3,1.1);
  b(white,0,5.9,-10.4,12.4,2.6,.6);b(basalt,0,7.25,-10.4,12.8,.25,.9);b(white,0,7.6,-10.4,9,1.4,.6);b(basalt,0,8.35,-10.4,9.3,.25,.9);
  k.shape(gunungan,0x4c5a50,0,7.4,-9.9,4,5.4,1);k.shape(gunungan,0x6a7a68,0,7.9,-9.6,2.8,4.1,.9);
  for(const [x,h] of [[-4,2.5],[-2.1,2.6],[0,3],[2.1,2.6],[4,2.5]]){
    const z=x?-7.6:-7.2,c=0x3f4640;k.shape(taper,c,x,5.3+h*.3,z,.9,h*.62,.7);k.shape(ball,c,x,5.3+h*.76,z,.55,.6,.55);
    k.shape(cone,c,x,5.3+h*.88,z,.75,.3,.75);k.beam(c,[x,5.3+h*.52,z],[x+.75,5.3+h*(x?.4:.95),z+.5],.12);
  }
  both(s=>{const [x,z]=[s*11.5,4];k.shape(octagon,0x5d8048,x,.6,z,4,.8,4);k.shape(taper,0xc9ccca,x,7,z,.4,13,.4);});
}
function nol(k,p){
  const stone=0xcdbfab;
  slab(k,p.path,.26,stone);slab(k,p.parts.titikNolTimur,.26,stone);
  // Stone balls keep the cars out along both curbs.
  if(k.detail){
    for(const [x,z] of [[17,-18],[16.7,-12],[16.4,-6],[16,0],[15.8,5.5],[13.6,10.4],[10.4,14.8],[6,18.2],[1,20.7],[-4.5,22]])k.shape(ball,0xc9bda6,x,.65,z,1,1,1);
    const e=on(k,p,'titikNolTimur');
    for(const [x,z] of [[-14.6,-19],[-14.4,-12],[-14.2,-5],[-14,2],[-13.6,8.5],[-11.6,14],[-8,18.6],[-3.4,22],[2.4,23.9],[8.6,23.8]])e.shape(ball,0xc9bda6,x,.65,z,1,1,1);
    for(const [x,z,a] of [[-10,-8,1.4],[-9.5,1,1.4],[-3,10,.8],[4,16,.5]])seat(e,x,z,a);
    for(const [x,z,a] of [[11,-16,1.6],[10,-7,1.6],[6,3,-.7],[0,10,-.7],[-7,17,-.6]])seat(k,x,z,a);
  }
  const e=on(k,p,'titikNolTimur');
  for(const [x,z] of [[13,-20],[13,0],[3,16]])lamp(k,x,z);for(const [x,z] of [[-11.5,-18],[-11,5],[3,20]])lamp(e,x,z);
  for(const [x,z,h] of [[7,-12,7],[2,1,6.5],[-6,11,6]])k.tree(x,z,h);for(const [x,z,h] of [[-9,-12,7],[-6,2,6],[1,9,6]])e.tree(x,z,h);
  bank(on(k,p,'bniNol'));post(on(k,p,'posNol'));attack(on(k,p,'soMaret'));
}

// The south square: two old banyans, each in a white fence, on bare trodden sand.
function banyan(k,x,z,r,h,seed){
  const n=k.detail?13:6,bark=0x7a6a55;
  k.shape(taper,bark,x,h*.24,z,r*.34,h*.5,r*.34);
  range(n,i=>{
    const a=i*2.4+seed,q=.09+.2*((i*.618)%1),c=Math.cos(a),s=Math.sin(a);
    k.beam(i%2?bark:0x8c7a62,[x+c*r*q*.9,.1,z+s*r*q*.9],[x+c*r*(q+.22),h*.62,z+s*r*(q+.22)],r*.024+.09);
  });
  const lobe=(a,q,y,w,t,c)=>k.shape(leaf,c,x+Math.cos(a)*r*q,h*y,z+Math.sin(a)*r*q,r*w,h*t,r*w,a);
  range(k.detail?11:6,i=>lobe(i*tau/(k.detail?11:6)+seed,.68,.6+.07*(i%2),k.detail?.6:.76,.38,i%2?0x2e5a33:0x376a3a));
  range(6,i=>lobe(i*tau/6+seed*2,.38,.78,.72,.38,i%2?0x3d7440:0x34663a));lobe(0,.05,.85,.9,.3,0x447c44);
  if(k.detail)range(26,i=>lobe(i*2.4+seed,.2+.78*((i*.382)%1),.92-.32*((i*.382)%1)**1.7,.36,.23,i%3?0x4a8347:0x2f5f34));
  // Square fence with round-headed panels.
  const e=r*.52;
  range(4,i=>{
    const [u,v]=[Math.sin(i*pi/2)*e,Math.cos(i*pi/2)*e],f=k.frame(x+u,z+v,i*pi/2),m=k.detail?6:1;
    f(white,0,.45,0,2*e+.5,.9,.5);f(white,0,2,0,2*e+.4,.22,.4);
    range(m,j=>{const a=((j+.5)/m-.5)*2*e;f(white,a-e/m,1.3,0,.45,2.3,.5);if(k.detail){f(white,a,2.25,0,2*e/m-.8,.45,.34);f(white,a-.45,1.45,0,.16,1.1,.2);f(white,a+.45,1.45,0,.16,1.1,.2);}});
  });
}
function kidul(k,p){
  const sand=0xb39b70;
  slab(k,p.path,.14,0x9b9a92);
  const inner=p.path.map(v=>v.clone().multiplyScalar(.972));slab(k,inner,.09,sand,.14);
  // Worn grass in patches and the path from the hall to the trees.
  for(const [x,z,w,d,a] of [[36,-36,40,34,.2],[-38,-34,36,40,.5],[-36,34,40,36,-.2],[34,36,44,32,.4]])k.shape(drum,0x9a9a5c,x,.25,z,w,.06,d,a);
  slab(k,rect(1,-34,6,60),.03,0xa9a294,.27);
  banyan(k,-14,9,13.5,13,.4);banyan(k,8.5,9,18.5,18,1.7);
  // Sasana Hinggil Dwi Abad, the hall at the north edge.
  const s=on(k,p,'sasanaHinggil'),post=0x2d6a52;
  box(s,0xb6b0a4,-1,-6,27,38,.7);box(s,white,-1,-26.4,32,7,4.6);box(s,0xe9e4d6,-1,-9,18,27,4.6);
  hipped(s,-1,-7,25.4,40,4.8,2,orange,{over:.9,cut:.34});hipped(s,-1,-7,17.6,32,6.9,6.2,orange,{over:.3});hipped(s,-1,-26.6,32,7,4.6,2.2,orange,{over:.6});
  pitched(s,-.5,16,9,11,4.6,2.4,orange,pi/2);hipped(s,-.5,25,9.4,8.6,4.2,3.2,orange,{over:.9});box(s,0xb6b0a4,-.5,21,9,17,.4);
  both(e=>{range(k.detail?8:4,i=>s.box(post,-1+e*12,2.6,-22+i*34/(k.detail?7:3),.4,4.4,.4));for(const z of [14,18.5,21.5,28.5])s.box(post,-.5+e*4.1,2.2,z,.38,4.2,.38);});
}

// Monumen Jogja Kembali: a cone 31.8 m high on a notched platform among four ponds.
function monjali(k,p){
  const {box:b}=k,face=0xe6d9bf,shade=0xd3c5aa,slate=0x4a5156;
  // Battered platform walls.
  const base=p.path,top=base.map(v=>v.clone().multiplyScalar(.9));
  base.forEach((a,i)=>{const j=(i+1)%base.length,q=base[j],c=top[i],d=top[j],n=[(a.x+q.x),0,(a.y+q.y)],e=[q.y-a.y,.2,a.x-q.x],s=e[0]*n[0]+e[2]*n[2]<0?-1:1;
    facet(k,i%2?face:shade,[[a.x,0,a.y],[q.x,0,q.y],[d.x,4.6,d.y],[c.x,4.6,c.y]],[e[0]*s,.2,e[2]*s]);});
  mass(k,top,4.4,4.62,{...plain,wall:face,roof:face});
  const mid=base.map(v=>v.clone().multiplyScalar(.78));mass(k,mid,4.6,6,{...plain,wall:shade,roof:0xe0d3b8});
  // Shell in courses, a little proud of each other.
  const n=k.detail?56:28,r=y=>23.3*(1-(y-6)/26.6);
  range(6,i=>{const a=6+i*4.17,z=a+4.17;k.shape(k.detail?shell[i]:shellFar[i],i%2?0xe9dfc8:0xe3d8bf,0,0,0,1,1,1);if(k.detail&&i)k.shape(ring,0xbdb197,0,a,0,2*r(a)+.16,.14,2*r(a)+.16);});
  k.shape(drum,slate,0,31.1,0,1.9,.5,1.9);k.beam(0x8b9196,[0,31,0],[0,33.6,0],.09);
  // The dark cleft that splits the cone, front and back.
  both(s=>{
    const w=5.1,q=(u,y,e=0)=>[u,y,s*(r(y)+.5+e)];
    facet(k,slate,[q(-w,6),q(w,6),q(.75,31),q(-.75,31)],[0,.3,s]);
    both(e=>{facet(k,0xf0e7d2,[q(e*w,6),q(e*(w+.45),6,-.1),q(e*1.05,31,-.1),q(e*.75,31)],[e*.2,.3,s]);facet(k,0xcdbf9f,[q(e*(w+.45),6,-.1),[e*(w+.45),6,s*(r(6)-1.8)],[e*1.05,31,s*(r(31)-.6)],q(e*1.05,31,-.1)],[e,0,0]);});
    if(k.detail)range(9,i=>{const y=8.4+i*2.4,t=(y-6)/25;k.beam(0x2e3438,q(-(w*(1-t)+.7*t),y,.04),q(w*(1-t)+.7*t,y,.04),.07);});
    b(dark,0,7.6,s*23.2,7.4,3.2,1.6);both(e=>b(0xcdbf9f,e*3.9,7.6,s*23.6,.5,3.2,1.8));
    // Broad stair, then the red causeway.
    const m=k.detail?14:5,z1=s>0?37.5:36.5;
    range(m,i=>b(i%2?0xd8cbb0:0xc9bb9e,0,6*(i+.5)/m,s*(z1-i*(z1-24)/m-(z1-24)/m/2),9.4,6/m+.12,(z1-24)/m+.1));
    range(m,i=>i&&b(0xc9bb9e,0,3*i/m,s*(z1-i*(z1-24)/m-(z1-24)/m/2),9.3,6*i/m,(z1-24)/m));
    both(e=>facet(k,shade,[[e*4.8,0,s*(z1+.6)],[e*4.8,6.6,s*23.6],[e*4.8,0,s*23.6]],[e,0,0]));
    both(e=>facet(k,face,[[e*4.8,.5,s*(z1+.6)],[e*5.7,.5,s*(z1+.6)],[e*5.7,6.6,s*23.6],[e*4.8,6.6,s*23.6]],[0,1,s*.4]));
    both(e=>facet(k,shade,[[e*5.7,0,s*(z1+.6)],[e*5.7,.5,s*(z1+.6)],[e*5.7,6.6,s*23.6],[e*5.7,0,s*23.6]],[e,0,0]));
    facet(k,shade,[[-5.7,0,s*(z1+.6)],[-4.8,0,s*(z1+.6)],[-4.8,.5,s*(z1+.6)],[-5.7,.5,s*(z1+.6)]],[0,0,s]);facet(k,shade,[[5.7,0,s*(z1+.6)],[4.8,0,s*(z1+.6)],[4.8,.5,s*(z1+.6)],[5.7,.5,s*(z1+.6)]],[0,0,s]);
  });
  const f=on(k,p,'monjaliS');box(f,0xb9ae98,0,0,15.6,22.6,.3);box(f,red,0,.4,9.6,21.6,.12,.3);both(s=>{box(f,cream,s*1.8,.4,.5,21.6,.06,.42);box(f,cream,s*7.2,0,.7,22,.9,.3);if(k.detail)range(6,i=>f.shape(ball,white,s*7.2,1.5,-9.5+i*3.8,.7,.7,.7));});
  const g=on(k,p,'monjaliU');box(g,0xb9ae98,0,0,14.6,11.2,.3);box(g,red,0,0,12,10.6,.12,.3);
  // Covered museum entrances on the two sides.
  for(const id of ['monjaliT','monjaliB']){const h=on(k,p,id);box(h,0xb9ae98,0,0,12,7.4,.3);both(s=>range(3,i=>h.box(cream,(i-1)*5,1.9,s*2.7,.4,3.4,.4)));pitched(h,0,0,12.6,7,3.6,1.9,0xa8512f);}
}
const course=(i,n)=>{const r=y=>23.3*(1-(y-6)/26.6),a=6+i*4.17;return turned([[r(a),a],[r(a+4.17),a+4.17]],n);};
const shell=[0,1,2,3,4,5].map(i=>course(i,56)),shellFar=[0,1,2,3,4,5].map(i=>course(i,28)),ring=new THREE.CylinderGeometry(.5,.5,1,56,1,true);

// Balairung, the head office of Gadjah Mada University: colonnades three floors high.
function balairung(k,p){
  const {box:b}=k,wallColor=0xe9e0c4,stone=0x77756f,roof=0x8c4436;
  const wing=(x,z,w,d,h=12.6,rise=5.6)=>{b(wallColor,x,h/2,z,w,h,d);hipped(k,x,z,w,d,h,rise,roof,{over:1.5});};
  wing(0,30,126,17);wing(0,-33.5,126,18.5);wing(56,-2,11,50,12.2,3.8);wing(-56,-2,11,50,12.2,3.8);
  hipped(k,0,22,27,33,13,7.4,roof,{over:1});b(wallColor,0,6.4,16,25,12.8,14);
  k.shape(octagon,white,0,20.7,22,1.2,1.4,1.2);k.shape(cone,white,0,22.1,22,1,1.8,1);
  // Verandas: floors, slender pillars and doors behind.
  const gallery=(x,z,yaw,len,out=2.6)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?3.6:16));
    for(const y of [4.3,8.4]){f(white,0,y,out/2,len,.4,out);f(0xd9cfae,0,y+.75,out-.1,len,.9,.16);}
    f(0xcfc8b8,0,.3,out/2,len,.6,out);f(white,0,12.3,out/2,len+.4,.6,out+.5);
    range(n+1,i=>f(white,(i/n-.5)*len,6.4,out,k.detail?.5:.9,12,.6));
    range(3,j=>row(k,wall(x,z,yaw,len),n,1+j*4.1,k.detail?2:7,2.4,{color:glass}));
  };
  both(s=>gallery(s*39,38.5,0,47));gallery(0,-24.2,0,100);both(s=>gallery(s*24+s*12,21.4,pi,48,1.6));
  row(k,wall(0,-42.8,pi,122),k.detail?36:8,1.4,k.detail?1.7:5,2.2,{color:glass});for(const y of [5.5,9.6])row(k,wall(0,-42.8,pi,122),k.detail?36:8,y,k.detail?1.7:5,2.2,{color:glass});
  both(s=>{for(const y of [1.4,5.5,9.3])row(k,wall(s*61.6,-2,s*pi/2,46),k.detail?13:4,y,k.detail?1.7:5,2,{color:glass});});
  // Portico: stone arches below, tall pillars and arched doors above.
  b(stone,0,2.3,40.8,28.6,4.6,5);b(white,0,4.75,41,29.6,.5,6);b(wallColor,0,8.6,39.4,27,7.6,2);
  range(7,i=>{const x=(i-3)*4;if(k.detail)k.shape(round,0xf2ead2,x,.5,43.2,2.8,3.6,.25);k.shape(round,dark,x,.5,43.35,2.2,3.2,.25);});
  range(5,i=>{const x=(i-2)*3.6;if(k.detail)k.shape(round,0xffffff,x,5.6,40.2,2.3,4.6,.3);k.shape(round,0x4f6d74,x,5.6,40.4,1.7,4.1,.3);});
  range(k.detail?14:8,i=>{const n=k.detail?13:7,x=(i/n-.5)*27.4;b(white,x,8.8,43.4,.55,7.7,.55);});
  b(white,0,12.9,41.4,29.6,.8,6);hipped(k,0,36,28,16,13.3,4.6,roof,{over:1});
  steps(k,wall(0,43.4,0,1),18,k.detail?5:2,.9,.1,.5);
  slab(k,rect(0,-1,100,38),.14,0x8b8880);for(const x of [-33,0,33])slab(k,rect(x,-4,x?28:16,24),.24,lawn);
  k.shape(octagon,0x62605b,0,.6,-4,5,1,5);
  // Lawn with the flag, palms and stone urns.
  const g=on(k,p,'balairungTmn');
  slab(g,rect(0,0,30,16.6),.2,lawn);both(s=>g.shape(drum,lawn,s*15,.1,0,13,.2,16.6));
  g.shape(octagon,0xc9c4b8,0,.4,0,3,.8,3);flag(g,0,0,15,.6);
  both(s=>{palm(g,s*9,1,9);palm(g,s*17,-1,8);g.shape(cone,0x7c4a3a,s*4.6,1,6.4,1.2,1.4,1.2);g.shape(leaf,0x9db45a,s*4.6,2.1,6.4,1.6,1.1,1.6);});
}

// The street sign of Malioboro: a green board with two lanterns, read from both sides.
// Javanese letters as short strokes, simplified: "Jl. Malioboro".
const script=[[0,1,2,1],[0,1,2],[0,1,1,2],[0,1,2,1],[1,2,1],[0,1,2],[0,1,1,2],[1,2,1]];
function papan(k){
  const {box:b}=k,leafy=0x1f6b4e,pale=0xeef3ec;
  b(0xb8b0a2,0,.12,0,3.3,.24,3.3);b(0x4d4f50,0,.42,0,1.2,.6,1.2);
  k.shape(octagon,leafy,0,.95,0,.62,.6,.62);k.shape(taper,leafy,0,2.2,0,.3,2.6,.3);
  for(const y of [1.3,2.15,3.2]){k.shape(octagon,gold,0,y,0,.36,.09,.36);}
  b(leafy,0,4.1,0,2.7,.98,.16);b(0x174f3a,0,4.62,0,2.86,.1,.26);b(0x174f3a,0,3.58,0,2.86,.1,.26);both(s=>b(0x174f3a,s*1.38,4.1,0,.1,1.1,.26));
  k.shape(octagon,leafy,0,4.8,0,.34,.3,.34);k.shape(ball,leafy,0,5.05,0,.3,.3,.3);k.shape(cone,gold,0,5.35,0,.14,.4,.14);
  both(s=>{
    // Curled bracket and hanging lantern.
    const arc=[[.08,2.9],[.5,3],[.78,3.25],[.84,3.5]];arc.slice(1).forEach((q,i)=>k.beam(leafy,[s*arc[i][0],arc[i][1],0],[s*q[0],q[1],0],.045));
    k.beam(leafy,[s*.1,3.4,0],[s*1.12,3.36,0],.04);
    k.shape(cone,leafy,s*1.12,3.3,0,.46,.24,.46);k.shape(octagon,0xffedb8,s*1.12,2.99,0,.32,.4,.32);k.shape(octagon,leafy,s*1.12,2.76,0,.2,.1,.2);
    const f=wall(0,0,s>0?0:pi,1),g=k.frame(0,0,f.yaw);
    g(pale,0,4.52,.09,2.56,.03,.02);g(pale,0,3.68,.09,2.56,.03,.02);
    sign(k,f,'JL. MALIOBORO',4.27,.3,'#f4f7ee',.12);
    if(k.detail)script.forEach((marks,i)=>marks.forEach((m,j)=>{const x=(i-3.5)*.27+(j-1.5)*.055;g(pale,x,3.88+(m===1?.02:0),.1,.026,m===0?.1:.15,.02);if(m===1)g(pale,x+.027,3.955,.1,.06,.024,.02);}));
  });
}

// Tower of the airport: a clad shaft that flares to a blue collar, among glass wings.
const north=vec([[8.4,-37.4],[17,-28],[23,-17],[26.6,-4],[27.3,6.9],[26,17],[23.2,26.7],[18,37],[9.5,41],[9.5,30],[11.5,16],[10.5,4],[6.5,-8],[-1.6,-18.7]]),
  east=vec([[1,-3.4],[1,7],[-2.6,12.9],[-9,13],[-15.5,11.6],[-22,8.8],[-28.3,4.5],[-34.5,-.8],[-39.4,-6],[-43.4,-12],[-46.2,-19.1],[-33.9,-29.5],[-30,-18],[-12,-12]]);
const shaft=turned([[7.3,0],[6.5,8],[5.9,20],[5.7,34],[5.9,37]],20),collar=turned([[5.9,36.6],[6.6,37],[6.6,40],[6.1,40.2]],24),cab=turned([[5.5,40],[6.5,43.6]],16),brim=turned([[6.4,43.4],[7.9,43.6],[8,45.4],[7.3,46],[0,46]],24);
function menara(k){
  const {box:b}=k,panel=0xd9d5cb,frame=0xf0f2ef,x0=-20.5,z0=-26;
  for(const [path,h] of [[north,13],[east,13]]){
    mass(k,path,0,h,{style:'curtain',wall:frame,trim:frame,glass:0xa9cfd0,roof:0x8d8f8c,floor:4.3,bay:k.detail?3.4:9,parapet:1.2});
    walls(path,(a,q,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(frame,0,h+.2,.5,len+.7,.5,1.4);if(k.detail){f(frame,0,4.3,.3,len+.3,.3,.8);f(frame,0,8.6,.3,len+.3,.3,.8);}});
  }
  // Canopy over the gate between the wings, and links to the tower.
  b(frame,4,5,12,16,.6,12);for(const x of [-2.5,10.5])b(frame,x,2.5,17,.4,5,.4);
  k.beam(0x9aa5a8,[x0,9.4,z0],[-4,9.4,-21],2);k.beam(0x9aa5a8,[x0,9.4,z0],[-29,9.4,-20],2);
  k.shape(shaft,panel,x0,0,z0,1,1,1);
  if(k.detail)range(20,i=>{const a=i*tau/20,c=Math.sin(a),s=Math.cos(a);k.beam(0xbdb9ae,[x0+c*7.28,.1,z0+s*7.28],[x0+c*6.48,8,z0+s*6.48],.05);k.beam(0xbdb9ae,[x0+c*6.48,8,z0+s*6.48],[x0+c*5.7,34,z0+s*5.7],.05);});
  k.shape(collar,0x1f5fae,x0,0,z0,1,1,1);k.shape(drum,0xd9d5cb,x0,40.15,z0,12.8,.3,12.8);
  k.shape(cab,0x22343d,x0,0,z0,1,1,1);k.shape(brim,frame,x0,0,z0,1,1,1);
  range(12,i=>{const a=i*pi/6,c=Math.sin(a),s=Math.cos(a);k.beam(frame,[x0+c*6.3,40.2,z0+s*6.3],[x0+c*7,43.6,z0+s*7],.16);});
  // Crown of lightning rods in zigzag.
  const m=k.detail?18:9;range(m,i=>{const q=j=>[x0+Math.sin(j*tau/m)*7.6,45.6,z0+Math.cos(j*tau/m)*7.6],a=(i+.5)*tau/m,tip=[x0+Math.sin(a)*8.6,48.5,z0+Math.cos(a)*8.6];k.beam(frame,q(i),tip,.07);k.beam(frame,q(i+1),tip,.07);});
  k.beam(0xb8bcbc,[x0,46,z0],[x0,49,z0],.1);
  // Round AirNav badge and its lattice on the south end.
  range(5,i=>b(frame,-43.5+i*1.9,15.4,-17,.14,4.4,.14));range(4,i=>b(frame,-39.7,13.7+i*1.2,-17,7.8,.12,.14));
  k.beam(0x1b57a6,[-32,17,-16.8],[-32,17,-16.2],2.9);k.beam(0x8b9196,[-32,13,-16.6],[-32,15,-16.6],.2);
  if(k.detail){range(8,i=>{const t=i/7;b(0xffffff,-34.2+t*4.4,15.6+2.9*t*t,-16.1,.75,.35,.1);});sign(k,wall(-32,-16.1,0,1),'AirNav',17,.95,'#ffffff',.14);}
  for(const [x,z,h] of [[-6,-33,6],[-14,24,6],[3,24,6],[-26,16,6],[15,-37,5]])palm(k,x,z,h);
}

export const rows=[
  {group,id:'bentengVre',name:'Benteng Vredeburg',alias:['Museum Benteng Vredeburg','Fort Vredeburg'],kind:'culture',h:14.5,parts:['vredeburgJbt'],pad:2,draw:vredeburg,view:{zoom:150,bearing:-66,pitch:32}},
  {group,id:'gedungAgung',name:'Gedung Agung',alias:['Istana Kepresidenan Yogyakarta','Istana Yogyakarta'],kind:'culture',h:20.5,parts:['gedungAgungBlk','gedungAgungTmn'],pad:2,draw:agung,view:{zoom:92,bearing:68,pitch:22}},
  {group,id:'titikNolYk',name:'Titik Nol Kilometer Yogyakarta',alias:['Titik Nol Kilometer','Nol Kilometer','Monumen Serangan Umum 1 Maret','Kantor Pos Besar Yogyakarta'],kind:'landmark',h:25.5,parts:['titikNolTimur','bniNol','posNol','soMaret'],pad:2,draw:nol,view:{zoom:118,bearing:222,pitch:30}},
  {group,id:'alunKidul',name:'Alun-Alun Kidul',alias:['Alun-Alun Selatan','Beringin Kembar','Masangin','Sasana Hinggil Dwi Abad'],kind:'park',h:19.5,parts:['sasanaHinggil'],pad:1,draw:kidul,view:{zoom:96,bearing:-12,pitch:20}},
  {group,id:'monjali',name:'Monumen Jogja Kembali',alias:['Monjali','Monumen Yogya Kembali'],kind:'culture',h:34,parts:['monjaliS','monjaliU','monjaliT','monjaliB'],pad:1,draw:monjali,view:{zoom:86,bearing:18,pitch:22}},
  {group,id:'balairungUgm',name:'Balairung UGM',alias:['Balairung','Gedung Pusat UGM','Universitas Gadjah Mada'],kind:'campus',h:24,parts:['balairungTmn'],pad:2,draw:balairung,view:{zoom:120,bearing:142,pitch:24}},
  {group,id:'papanMalioboro',name:'Papan Nama Jalan Malioboro',alias:['Plang Jalan Malioboro','Jalan Malioboro'],kind:'landmark',h:5.7,pad:.5,extra:4,draw:papan,view:{zoom:6,bearing:159,pitch:10}},
  {group,id:'menaraYia',name:'Menara Pengawas YIA',alias:['Menara ATC YIA','AirNav Yogyakarta'],kind:'transit',h:49.5,pad:2,draw:menara,view:{zoom:92,bearing:96,pitch:16}}
];
