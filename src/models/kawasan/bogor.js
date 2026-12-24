import * as THREE from 'three';
import { grow, mass, placed, rect, vec, walls, within, wordmark } from '../bumn/kit.js';
import { at, glaze, local, shrub, side, sign, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { gable } from '../roofs.js';

// Landmarks of Bogor and Sentul after photos and satellite imagery.
// Outlines are from Overture Maps and OpenStreetMap; most heights are estimates.
export const plans={
  botani:[-3075.7,46456.1,0.257,233.3,116.1,18,[[116.7,48.3,111.6,-58.0,-66.9,-50.4,-67.2,-55.4,-73.9,-55.1,-74.1,-58.0,-97.8,-57.0,-97.5,-50.7,-114.2,-50.0,-113.5,-34.4,-116.7,-34.3,-116.2,-25.5,-114.2,5.6,-110.8,5.5,-110.5,13.6,-100.7,13.2,-100.5,16.2,-60.4,14.5,-60.3,16.4,-13.3,14.4,-12.6,30.9,-7.5,30.7,-6.4,54.4,-1.3,54.2,-1.1,58.0,21.0,57.1,20.8,52.4,73.3,48.5]]],
  zebaoth:[-4485.6,46058.6,0.3387,38.4,22.3,12,[[-15.1,-11.1,-15.1,-6.0,-17.5,-6.0,-17.5,-0.3,-19.2,-0.3,-19.2,5.6,-15.8,5.6,-15.8,8.6,-9.9,8.6,-9.9,11.1,3.6,11.1,3.6,8.2,11.1,8.2,11.1,6.0,19.2,6.0,19.1,-11.1]]],
  salak_wings:[-4573.8,45671.9,1.1145,71.3,67.5,20,[[-15.8,-10.0,35.4,-10.8,35.6,-33.7,-23.3,-33.7,-24.3,-24.0,-35.6,-23.9,-33.7,27.5,-24.2,27.3,-23.8,30.6,8.1,32.4,8.1,33.7,19.6,33.1,19.2,26.6,25.9,25.7,25.9,-9.9,0.9,-10.0,2.4,21.5,-15.1,20.9]]],
  stasiunBogor:[-4887.1,45668.1,1.4533,87.6,20.5,12,[[-6.6,4.0,-6.6,10.3,4.8,10.2,4.8,4.0,9.5,4.0,9.5,1.4,27.2,1.4,27.2,4.4,30.5,4.4,30.5,9.1,40.2,9.1,40.2,4.5,43.8,4.5,43.8,-10.3,-43.8,-10.3,-43.8,4.2,-41.1,4.2,-41.0,8.4,-32.1,8.4,-32.1,4.2,-29.4,4.1,-29.5,1.6,-10.8,1.4,-10.8,4.0]]],
  agungBogor:[-4802.8,45565.7,-0.5432,70.4,62.8,18,[[12.8,26.2,21.8,26.2,21.9,14.1,30.9,14.1,31.0,8.7,35.1,8.7,35.2,-8.2,32.1,-8.2,32.2,-14.1,20.6,-14.1,20.7,-26.7,8.3,-26.6,8.3,-31.4,-20.0,-31.4,-20.1,-24.7,-31.7,-24.7,-31.7,-12.9,-35.0,-12.9,-35.2,14.6,-30.3,14.6,-30.4,26.9,-18.8,26.9,-18.8,31.4,12.7,31.4]]],
  sicc_tower:[1458.8,41866.5,-0.4526,46.5,21.5,62,[[-19.9,5.3,-22.1,5.9,-10.1,10.7,3.3,10.7,17.5,4.8,20.3,2.4,19.4,0.1,23.2,-0.3,22.6,-4.0,20.5,-6.9,19.6,-6.0,8.9,-9.9,-3.2,-10.7,-10.5,-9.3,-23.2,-3.7,-21.4,-2.9,-21.8,0.9]]],
  azzikra_north:[870.3,41466.3,-0.4296,20.9,19.6,8,[[10.4,9.8,10.5,-9.8,-10.4,-9.8,-10.5,9.8]]],
  azzikra_east:[901.4,41482.8,-0.44,29.8,19.9,8,[[14.9,9.9,14.9,-9.9,-14.9,-9.9,-14.9,9.9]]],
  azzikra_west:[840.0,41532.4,-0.4301,20.9,19.0,8,[[10.5,9.5,10.5,-9.5,-10.5,-9.5,-10.5,9.5]]],
  azzikra_south:[871.4,41546.8,-0.4296,29.3,19.0,8,[[14.6,9.5,14.6,-9.5,-14.6,-9.5,-14.6,9.5]]],
  azzikra_minaret:[901.9,41559.1,1.159,10.1,10.0,50,[[5.0,-5.0,-5.0,-5.0,-5.0,5.0,5.0,5.0]]],
  anggrek:[-3529.5,45789.7,-1.5624,75.4,21.4,8,[[-37.7,-7.4,-37.7,6.8,-7.4,6.7,-7.4,10.7,9.3,10.7,9.3,5.4,37.7,5.4,37.7,-7.6,8.9,-7.6,8.9,-10.7,-9.8,-10.7,-9.8,-7.3]]],
  anggrek_south:[-3584.3,45814.8,0.0293,64.0,24.5,12,[[32.0,-12.3,-22.1,-12.1,-31.9,4.0,-32.0,12.3,23.3,12.3,31.8,4.4]]],
  anggrek_north:[-3591.1,45770.2,0.0325,52.6,27.1,12,[[-11.6,13.6,25.5,12.9,26.3,-4.6,17.3,-13.6,-25.8,-13.6,-26.3,-1.3,-16.9,12.6,-11.6,12.7]]],
  anggrek_hall:[-3552.2,45769.9,-1.5588,59.2,18.0,7,[[1.0,9.0,6.9,9.0,6.9,2.8,14.4,2.8,14.4,8.3,29.6,8.3,29.6,-7.1,14.3,-7.1,14.3,-1.3,11.3,-1.3,11.3,-9.0,-29.6,-9.0,-29.6,3.1,-24.9,3.1,-24.9,7.7,1.0,7.7]]],
  krbGate:[-4027.1,46576.0,0.0942,19.0,17.7,10,[[6.5,-8.9,-6.9,-8.9,-6.9,-3.8,-9.5,-3.8,-9.5,5.1,-6.0,5.1,-6.0,8.8,6.1,8.9,6.1,5.3,9.5,5.3,9.5,-4.9,6.5,-4.9]]],
  pakuan_main:[-2516.5,46247.8,-0.9633,87.2,34.9,16,[[-43.4,-11.7,-43.6,17.5,43.4,17.5,43.6,-11.5,23.4,-11.4,23.4,-16.6,16.6,-16.6,16.6,-11.8,-20.8,-11.8,-20.8,-17.4,-27.5,-17.5,-27.6,-11.7]]],
  raya_porch:[-2900.5,47117.3,-0.4655,39.3,18.1,6,[[19.7,-9.1,-19.6,-9.1,-19.7,9.1,19.5,9.1]]],
  zebaoth_wing:[-4466.5,46071.8,-1.198,19.9,10.0,7,[[9.9,5.0,9.9,-5.0,-9.9,-5.0,-9.9,5.0]]],
  // Traced from satellite imagery, the map has no outline here.
  masjidRayaBgr:[-2936.5,47102,-0.48,29,31,12,[[-14.5,15.5,14.5,15.5,14.5,-15.5,-14.5,-15.5]]],
  raya_office:[-2899,47141.5,-0.48,22,18,16,[[-11,9,11,9,11,-9,-11,-9]]],
  azzikra:[870,41509,-0.405,53,53,8,[[-26.5,26.5,26.5,26.5,26.5,-26.5,-26.5,-26.5]]],
  salapanGate:[-3363,46437.5,0.722,56,5,14,[[-28,2.5,28,2.5,28,-2.5,-28,-2.5]]],
  surkenGate:[-4011,46658.6,0.37,21,3,12,[[-10.5,1.5,10.5,1.5,10.5,-1.5,-10.5,-1.5]]]
};
Object.assign(footprints,plans);

const pi=Math.PI,drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.44,.5,1,10),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
const dome=new THREE.SphereGeometry(.5,24,8,0,2*pi,0,pi/2),onion=new THREE.LatheGeometry([[.36,0],[.47,.14],[.5,.3],[.45,.5],[.32,.68],[.15,.84],[.04,.94],[0,1]].map(p=>new THREE.Vector2(...p)),18);
const cone=new THREE.ConeGeometry(.5,1,16),spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),ball=new THREE.SphereGeometry(.5,10,7),hat=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8),taper=new THREE.CylinderGeometry(.28,.5,1,8).rotateY(pi/8),mound=new THREE.CylinderGeometry(.46,.5,1,40),blob=new THREE.IcosahedronGeometry(.5,1);
// Openings one unit wide and high, standing on the origin.
const opening=points=>new THREE.ExtrudeGeometry(new THREE.Shape(points.map(p=>new THREE.Vector2(...p))),{depth:1,bevelEnabled:false});
export const round=opening([[-.5,0],[.5,0],[.5,.66],...[1,2,3,4,5,6,7].map(i=>[.5*Math.cos(i*pi/8),.66+.34*Math.sin(i*pi/8)]),[-.5,.66]]);
const lancet=opening([[-.5,0],[.5,0],[.5,.55],[.36,.8],[0,1],[-.36,.8],[-.5,.55]]);
const white=0xf6f4ee,tile=0xa8472f,brown=0x74483a,slate=0x59616a,pane=0x3d5663,dark=0x2f3a42;
export const circle=(x,z,w,d,n=32)=>vec(Array.from({length:n},(_,i)=>[x+w/2*Math.cos(i/n*2*pi),z+d/2*Math.sin(i/n*2*pi)]));
// Place a part by its scene position and turn, as measured on the imagery.
export function spot(p,x,z,turn=p.angle){const [u,v]=local(p,x,z);return {x:u,z:v,yaw:turn-p.angle};}
export const slab=(s,w,d)=>[[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([u,v])=>new THREE.Vector2(...at(s,u,v)));

// A flat face that looks along `out`, whichever way its corners run.
export function facet(k,color,points,out=[0,1,0]){
  const [a,b,c]=points,m=k.m,n=m.next;
  const u=b.map((v,i)=>v-a[i]),v=c.map((q,i)=>q-a[i]),dot=(u[1]*v[2]-u[2]*v[1])*out[0]+(u[2]*v[0]-u[0]*v[2])*out[1]+(u[0]*v[1]-u[1]*v[0])*out[2];
  m.c.setHex(color);for(const p of points)m.vertex(...p);
  for(let i=2;i<points.length;i++)dot>0?m.indices.push(n,n+i-1,n+i):m.indices.push(n,n+i,n+i-1);
}
// The same tools, `dy` higher: for what stands on a terrace.
export function raised(k,dy) {
  const m=Object.create(k.m,{vertex:{value:(a,y,b,...r)=>k.m.vertex(a,y+dy,b,...r)}});
  const lift=f=>(color,u,y,...r)=>f(color,u,y+dy,...r);
  return {...k,m,box:lift(k.box),frame:(...at)=>lift(k.frame(...at)),
    shape:(g,c,x,y,...r)=>k.shape(g,c,x,y+dy,...r),
    beam:(c,a,b,...r)=>k.beam(c,[a[0],a[1]+dy,a[2]],[b[0],b[1]+dy,b[2]],...r),
    tree(x,z,h=9){k.box(0x694839,x,h*.34+dy,z,.55,h*.68,.55);k.shape(crown,Math.sin(x)>0?0x3a7241:0x629548,x,h*.8+dy,z,h*.68,h*.8,h*.66);}};
}
const crown=new THREE.IcosahedronGeometry(.5,1);
// A dam of earth or stone along u, from `from` to `to`. Its crest is level at
// `top` and `width` wide; the sides fall until they reach the ground. `up` faces
// -v and `down` +v, both {run, steps, colors}: metres out for each metre down.
export function embankment(k,{from,to,top,width,up,down,road=0x727983}) {
  const step=k.detail?12:24,n=Math.max(1,Math.round((to-from)/step)),h=width/2;
  const u=i=>from+(to-from)*i/n;
  const under=[...Array(n+1)].map((_,i)=>Math.min(k.ground(u(i),-h),k.ground(u(i),h)));
  const rows=[[-1,up],[1,down]].map(([s,{run,drop=7}])=>under.map((_,i)=>{
    const line=[[u(i),top,s*h]];
    for(let j=1;j<24;j++){
      const y=top-j*drop,v=s*(h+j*drop*run),g=k.ground(u(i),v);
      const [,b,a]=line.at(-1),before=b-k.ground(u(i),a);
      if(y<=g-.5||before<=0){
        // Where the side meets the ground, a little below it.
        const t=before<=0?0:Math.min(1,before/(before-y+g));
        line.push([u(i),b+(y-b)*t-.8,a+(v-a)*t]);
        break;
      }
      line.push([u(i),y,v]);
    }
    return line;
  }));
  const at=(line,j)=>line[Math.min(j,line.length-1)];
  for(let i=0;i<n;i++){
    if(under[i]>top&&under[i+1]>top)continue;
    facet(k,road,[[u(i),top,-h],[u(i+1),top,-h],[u(i+1),top,h],[u(i),top,h]]);
    rows.forEach((side,s)=>{
      const {colors}=s?down:up,a=side[i],b=side[i+1];
      for(let j=1;j<Math.max(a.length,b.length);j++){
        const q=[at(a,j-1),at(b,j-1),at(b,j),at(a,j)].filter((p,x,all)=>all.findIndex(o=>o.every((c,y)=>Math.abs(c-p[y])<1e-6))===x);
        // The four corners are seldom in one plane.
        for(let x=2;x<q.length;x++)facet(k,colors[j%colors.length],[q[0],q[x-1],q[x]]);
      }
    });
  }
}
// Hipped roof with a ridge along the longer side. `cut` below one leaves a flat top.
export function hipped(k,x,z,w,d,y,rise,color,{yaw=0,over=1,cut=1,eave=white}={}){
  const a=w/2+over,b=d/2+over,r=Math.min(a,b)*cut,c=a-r,e=b-r,p=(u,v,h)=>{const [s,t]=at({x,z,yaw},u,v);return [s,h,t];};
  for(const s of [-1,1]){
    facet(k,color,[p(-a,s*b,y),p(a,s*b,y),p(c,s*e,y+rise),p(-c,s*e,y+rise)]);
    facet(k,color,[p(s*a,-b,y),p(s*a,b,y),p(s*c,e,y+rise),p(s*c,-e,y+rise)]);
  }
  if(cut<1)facet(k,color,[p(-c,-e,y+rise),p(c,-e,y+rise),p(c,e,y+rise),p(-c,e,y+rise)]);
  k.frame(x,z,yaw)(eave,0,y-.2,0,2*a-.1,.36,2*b-.1);
}
// Open pitched roof, ridge along local X, so the wall behind each end stays in view.
export function pitched(k,x,z,len,span,y,rise,color,yaw=0){
  const p=(u,v,h)=>{const [s,t]=at({x,z,yaw},u,v);return [s,h,t];},a=len/2,b=span/2;
  for(const s of [-1,1]){
    const q=h=>[p(-a,s*b,y+h),p(a,s*b,y+h),p(a,0,y+rise+h),p(-a,0,y+rise+h)];
    facet(k,color,q(.35));facet(k,color,q(0),[0,-1,0]);
    const [g,e]=[q(.35),q(0)],out=[Math.sin(yaw)*s,0,Math.cos(yaw)*s];facet(k,color,[g[0],g[1],e[1],e[0]],out);
    for(const [i,j,m] of [[1,2,1],[0,3,-1]])facet(k,color,[g[i],g[j],e[j],e[i]],[Math.cos(yaw)*m,0,-Math.sin(yaw)*m]);
  }
}
// Curved Chinese roof whose ridge and eaves sweep up at both ends.
function swept(k,x,z,w,d,y,rise,color,{yaw=0,ridge=0xd9b24a,lift=1}={}){
  const n=k.detail?10:4,q=(t,s,h)=>{const [u,v]=at({x,z,yaw},t*w/2,s);return [u,h,v];},up=t=>lift*Math.abs(t)**3;
  for(let i=0;i<n;i++){
    const t=2*i/n-1,g=t+2/n;
    for(const s of [-1,1]){
      facet(k,color,[q(t,s*d/2,y+up(t)*.8),q(g,s*d/2,y+up(g)*.8),q(g,s*d*.22,y+rise*.45+up(g)*.8),q(t,s*d*.22,y+rise*.45+up(t)*.8)]);
      facet(k,color,[q(t,s*d*.22,y+rise*.45+up(t)*.8),q(g,s*d*.22,y+rise*.45+up(g)*.8),q(g,0,y+rise+up(g)),q(t,0,y+rise+up(t))]);
    }
    k.beam(ridge,q(t,0,y+rise+up(t)+.15),q(g,0,y+rise+up(g)+.15),.28);
  }
  for(const s of [-1,1]){
    facet(k,0xd8b98f,[q(s,-d/2,y+lift*.8),q(s,d/2,y+lift*.8),q(s,0,y+rise+lift)],[Math.cos(yaw)*s,0,-Math.sin(yaw)*s]);
    if(k.detail)for(const e of [-1,1]){k.beam(ridge,q(s,0,y+rise+lift),q(s,e*d*.22,y+rise*.45+lift*.8),.17);k.beam(ridge,q(s,e*d*.22,y+rise*.45+lift*.8),q(s*1.02,e*d*.53,y+lift*1.1),.17);}
  }
}
export const wall=(x,z,yaw,len)=>({x,z,yaw,len});
// Dark glass by day, a warm room after dusk.
const cube=new THREE.BoxGeometry(),turned=new THREE.Matrix4(),corner=new THREE.Vector3();
export function pour(k,geo,x,y,z,w,h,d,yaw){
  const m=k.m,n=m.next,q=geo.attributes.position;turned.makeRotationY(yaw).scale(corner.set(w,h,d)).setPosition(x,y,z);
  for(let i=0;i<q.count;i++){corner.fromBufferAttribute(q,i).applyMatrix4(turned);m.vertex(corner.x,corner.y,corner.z,.5,.5,2);}
  for(let i=0,j=geo.index?.array;i<(j?.length??q.count);i++)m.indices.push(n+(j?j[i]:i));
}
const glow=(k,f)=>(u,y,out,w,h,d)=>{const [x,z]=at(f,u,out);pour(k,cube,x,y,z,w,h,d,f.yaw);};
// Clear or bluish glass counts as a window, shutters and stone do not.
const glassy=c=>(c&255)>=(c>>16)&&(c>>8&255)<0xa0;
const occupied=(x,y,z)=>{const h=Math.sin(x*12.9+y*37.7+z*78.2)*43758.5;return h-Math.floor(h)<.46;};
// A row of openings on a wall; arches fall back to boxes from far away.
export function row(k,f,n,y,w,h,{color=pane,trim,step,geo,out=.1,u=0,depth=.16}={}){
  const g=k.frame(f.x,f.z,f.yaw),gap=step??f.len/n;
  for(let i=0;i<n;i++){
    const a=u+(i-(n-1)/2)*gap,on=glassy(color)&&occupied(...at(f,a,y),y);
    if(geo&&k.detail){
      const [x,z]=at(f,a,out);
      if(trim)k.shape(geo,trim,x,y-.15,z,w+.5,h+.4,depth,f.yaw);
      const [x1,z1]=at(f,a,out+depth*.6);on?pour(k,geo,x1,y,z1,w,h,depth,f.yaw):k.shape(geo,color,x1,y,z1,w,h,depth,f.yaw);
    }else{
      if(trim&&k.detail)g(trim,a,y+h/2,out+depth/2,w+.5,h+.4,depth);
      on?glow(k,f)(a,y+h/2,out+depth,w,h,depth):g(color,a,y+h/2,out+depth,w,h,depth);
    }
  }
}
export function columns(k,f,n,step,y,h,r,{color=white,out=0,u=0}={}){
  for(let i=0;i<n;i++){
    const [x,z]=at(f,u+(i-(n-1)/2)*step,out);
    k.shape(post,color,x,y+h/2,z,2*r,h,2*r);
    if(k.detail){const g=k.frame(x,z,f.yaw);g(color,0,y+.25,0,r*2.7,.5,r*2.7);g(color,0,y+h-.2,0,r*2.7,.45,r*2.7);}
  }
}
// Triangular gable front over a portico.
export function pediment(k,f,y,w,rise,depth,out,{color=white,roof,field}={}){
  const c=at(f,0,out-depth/2);
  k.shape(gable,color,c[0],y,c[1],depth,rise,w,f.yaw+pi/2);
  if(roof){const b=at(f,0,out-depth/2-.3);pitched(k,b[0],b[1],depth+.6,w+1.2,y+.05,rise+.15,roof,f.yaw+pi/2);}
  if(field&&k.detail){const g=at(f,0,out+.02);k.shape(gable,field,g[0],y+.5,g[1],.2,rise*.72,w*.74,f.yaw+pi/2);}
}
export function steps(k,f,w,n,y,out,run=.7){const g=k.frame(f.x,f.z,f.yaw);for(let i=0;i<n;i++)g(0xcfcabd,0,y*(i+.5)/n,out+(n-i)*run/2,w+(n-i)*.3,y/n+.02,(n-i)*run);}
function crest(k,f,y,out,s=1){const g=k.frame(f.x,f.z,f.yaw);g(0xd6a63a,0,y,out,.7*s,1*s,.2);for(const e of [-1,1]){g(0xd6a63a,e*.75*s,y+.25*s,out,.9*s,.75*s,.16);g(0xd6a63a,e*.45*s,y-.4*s,out,.5*s,.4*s,.16);}}

// Bogor Palace, drawn from regional-icons.js: x runs east, z south.
export function palace(k){
  const d=k.detail,grey=0xc9ccc8,shade=0x55635f;
  const wing=(x,z,w,l,h,{roof=tile,rise=4,cut=1}={})=>{
    mass(k,rect(x,z,w,l),0,h,{style:'plain',wall:white,roof:grey,parapet:1.1});
    walls(rect(x,z,w,l),(a,b,len,u,v,yaw)=>{
      const f=wall(u,v,yaw,len),g=k.frame(u,v,yaw),n=Math.max(1,Math.round(len/(d?4:12)));
      g(0xe4e0d4,0,.75,.2,len+.4,1.5,.5);g(white,0,h-.5,.5,len+1.2,.6,1.2);
      row(k,f,n,2.4,d?1.7:5,h*.52,{color:shade,trim:0xffffff,step:(len-1.5)/n});
    });
    hipped(k,x,z,w-2.6,l-2.6,h+.4,rise,roof,{over:0,cut});
  };
  // Main block: a broad hipped roof between pairs of long ridges.
  wing(.5,5.5,57,37,11,{rise:.4,cut:.1});
  hipped(k,.5,3,29,33,11.4,5.6,tile,{over:0,cut:.72});
  for(const s of [-1,1])for(const u of [18.2,24.6])k.shape(gable,tile,.5+s*u,11.4,5.5,34,2.8,6,pi/2);
  // Balustraded lantern with the golden dome.
  k.box(white,.5,16.6,7.4,20,2.4,9.4);
  if(d)for(const s of [-1,1]){k.box(white,.5,19,7.4+s*4.6,20,.18,.18);k.box(white,.5+s*9.9,19,7.4,.18,.18,9.4);for(let i=0;i<=16;i++)k.box(white,.5+(i-8)*1.24,18.4,7.4+s*4.6,.14,1.2,.14);}
  k.shape(octagon,white,.5,20.2,7.4,7.6,5,7.6);k.shape(octagon,white,.5,22.9,7.4,9,.5,9);
  for(let i=0;i<8;i++)row(k,wall(.5+3.5*Math.sin(i*pi/4),7.4+3.5*Math.cos(i*pi/4),i*pi/4,2.6),1,18.7,1.5,3.4,{geo:round,color:shade,out:0});
  k.shape(dome,0xe0a92e,.5,23.1,7.4,7.8,7,7.8);
  if(d)for(let i=0;i<8;i++){const a=i*pi/8;for(let j=-4;j<4;j++){const q=t=>[.5+Math.cos(a)*4*Math.sin(t),23.1+3.6*Math.cos(t),7.4+Math.sin(a)*4*Math.sin(t)];k.beam(0xb9801e,q(j*pi/8),q((j+1)*pi/8),.12);}}
  k.shape(ball,0xe0a92e,.5,26.8,7.4,1.1,1,1.1);k.box(0xe0a92e,.5,28.6,7.4,.22,3.2,.22);
  // Six-columned portico towards the great lawn and the pond.
  k.box(0xe9e6dc,0,.8,-21,29,1.6,16);k.box(white,0,10.7,-21,29,1.8,16);
  columns(k,wall(0,-28.2,pi,29),6,5.3,1.6,8.2,.75,{});
  for(const s of [-1,1])columns(k,wall(s*13.4,-19.5,s*pi/2,12),3,5,1.6,8.2,.75);
  pediment(k,wall(0,-29,pi),11.6,28.4,4.6,1.2,0);k.shape(gable,grey,0,11.6,-20.6,15.6,4.5,28.6,pi/2);
  crest(k,wall(0,-29,pi),13.2,.12,1.1);steps(k,wall(0,-29,pi),11,5,1.6,0);
  // Southern portico with its sloping drives.
  k.box(0xe9e6dc,1,.8,34,20,1.6,20);k.box(white,1,10.3,34,20.6,1.6,20.6);pour(k,cube,1,5.6,27,17,7.6,5,0);
  columns(k,wall(1,43.2,0,20),6,3.6,1.6,8,.65);for(const s of [-1,1])columns(k,wall(1+s*9.3,33,s*pi/2,18),4,4.4,1.6,8,.65);
  hipped(k,1,33,17,18,11,4,tile,{over:0});steps(k,wall(1,44,0),12,5,1.6,0);
  // Wings, joined by white colonnades.
  wing(-53.5,-6.5,27,39,9,{rise:2.4,cut:.35});for(let i=0;i<4;i++)k.shape(gable,tile,-53.5,11.6,-18.5+i*8,17,2.2,6);
  wing(53,-11,27,37,9,{rise:3,cut:.35});for(let i=0;i<3;i++)k.shape(gable,tile,53,12,-18.5+i*7.5,12,1.8,5);
  wing(52,-33,13,7.4,7.6,{rise:2.4});
  wing(-84,8.5,12,22,6.5,{rise:3});wing(-101,8.5,5.6,22,5,{rise:1.8});wing(93,3,27,17.5,6.5,{rise:3.6,roof:0xa03a34});
  for(const [a,b,h] of [[-40.4,-28,7.5],[29,39.6,7.5],[-78,-67,5.5],[66.4,79.6,5.5]]){
    const m=(a+b)/2,w=b-a;k.box(0xe9e6dc,m,.6,6,w,1.2,5);k.box(white,m,h,6,w,.8,5.8);
    for(const s of [-1,1])columns(k,wall(m,6+s*2.2,0,w),d?4:2,w/(d?4:2),1.2,h-1.6,.35);
  }
  if(d){for(const s of [-1,1])for(const [u,v] of [[34,-17],[36,22],[16,-34],[74,-20]]){shrub(k,s*u,0,v,3);shrub(k,s*u+3,0,v+2,2);}
    k.shape(post,0xdadcda,17,8,-33,.24,16,.24);k.box(0xd5222a,18.2,15,-33,2.2,.8,.08);k.box(white,18.2,14.2,-33,2.2,.8,.08);}
}

function botani(k,p){
  // Cream mall with an orange band, pale green sheds, a parking deck and the hotel slab.
  const cream=0xe3d3b3,green=0xb9d2c6,h=16;
  mass(k,p.path,0,h,{style:'plain',wall:cream,roof:0xb7ad9d,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),east=x>45;
    f(0x5b5148,0,2.4,.1,len,4.2,.3);
    if(east){for(let i=0;i<4;i++)f(0x6f675c,0,4.6+i*3.4,.12,len-.6,1.5,.3);return;}
    f(0xd9793a,0,h-2.2,.2,len+.2,1.1,.4);f(0xc9b48e,0,h-.2,.4,len+.6,.8,.8);
    if(len>14&&k.detail)for(let i=1;i<len/6;i++)f(0xd3c19d,i*6-len/2,9.6,.08,.3,9,.2);
  });
  const put=(x,z,w,l,h1,c,rise=0)=>{const s=spot(p,x,z),path=slab(s,w,l);mass(k,path,h,h1,{style:'plain',wall:0xd8ded8,roof:c,parapet:0});if(rise)k.shape(gable,c,s.x,h1,s.z,l,rise,w,s.yaw+pi/2);return s;};
  put(-3052,46456,40,96,19.5,green,1.8);put(-3078,46466,26,58,18.5,0xc6dacf,1.2);put(-3107,46446,46,28,18,green);
  put(-2999,46432,58,92,17.4,0xb5a698,1.4);put(-3162,46465,32,44,17,0xa99c8c);
  const tower=spot(p,-3130,46437),path=slab(tower,55,17);
  mass(k,path,h,43,{style:'plain',wall:0xeee7d6,roof:0xa9c2b7,parapet:1.4});
  for(const s of [-1,1]){
    const [x,z]=at(tower,0,s*8.5),f=wall(x,z,tower.yaw+(s<0?pi:0),55),g=k.frame(x,z,f.yaw);
    for(let j=0;j<7;j++){row(k,f,k.detail?13:4,18+j*3.5,k.detail?2.4:10,2,{color:0x4d6470,step:k.detail?4:13});if(k.detail)g(0xcdb995,0,17.4+j*3.5,.2,54,.4,.5);}
    for(const u of [-26.4,0,26.4])g(0xb98a5e,u,29.6,.35,2.2,27,.7);
  }
  { const [x,z]=at(tower,0,0);k.frame(x,z,tower.yaw)(0x8fb0a5,3,44.6,0,30,3,8); }
  // Entrance hall on the side of the Kujang monument.
  const f=side(p.path,p,262),g=k.frame(f.x,f.z,f.yaw);
  g(cream,0,h/2+1,1.2,44,h+2,2.4);g(0xd9793a,0,11.2,2.6,40,2.4,.5);
  if(k.detail)for(let i=-5;i<=5;i++)g(0xcdb994,i*3.6,8.6,2.6,.5,2,.5);
  g(0xe9dfca,0,6.6,8,34,1.2,13);for(const u of [-15,-9,-3,3,9,15])g(0x6b4f3b,u,3,13,1.1,6,1.1);glow(k,f)(0,3,2.6,30,5.4,.3);
  sign(k,f,'BOTANI SQUARE',14.6,3,'#3f7d45',2.7);
  const s2=side(p.path,p,165);sign(k,s2,'BOTANI SQUARE',12,2.4,'#3f7d45',.5);
  trees(k,f,6,11,27,9);
}

function salapan(k,p){
  // Curved white colonnade of ten columns with a domed rotunda at each end.
  const n=10,bend=u=>3-3*(u/27)**2,yaw=u=>-Math.atan(-6*u/729),spotAt=u=>({x:u,z:bend(u),yaw:yaw(u)});
  for(let i=0;i<18;i++){
    const u=(i-8.5)*3.13,s=spotAt(u),g=k.frame(s.x,s.z,s.yaw);
    g(0xc9c5ba,0,.4,0,3.24,.8,6);g(0xdcd9cf,0,.95,0,3.2,.35,4);
    g(white,0,12.1,0,3.24,1.9,2.2);g(white,0,13.3,0,3.26,.55,3.1);g(0xe6e3da,0,11,0,3.2,.35,2.6);
  }
  for(let i=0;i<n;i++){
    const s=spotAt((i-4.5)*6),g=k.frame(s.x,s.z,s.yaw);
    g(white,0,1.7,0,2.5,1.2,2.5);k.shape(cone,white,s.x,3.2,s.z,3.2,-2.4,3.2);k.shape(post,white,s.x,6.2,s.z,1.7,8.6,1.7);for(const e of [-1,1])k.frame(s.x,s.z,s.yaw,true)(0xf2dcae,0,2.42,e*1.05,1.2,.25,.3);g(white,0,10.6,0,2.3,.5,2.3);
  }
  [...'DI NU KIWARI NGANCIK NU BIHARI SEJA AYEUNA SAMPEUREUN JAGA'.matchAll(/\S+/g)].forEach((m,i,all)=>{
    const total=58,u=(m.index+m[0].length/2-total/2)*.84,s=spotAt(u);
    for(const e of [1,-1]){const r=spotAt(u*e),[x,z]=at(r,0,e*1.22);wordmark(k,m[0],x,12.1,z,1.15,r.yaw+(e<0?pi:0),'#4a4f55');}
  });
  for(const [x,z] of [[-3390.5,46456.5],[-3340,46410]]){
    const s=spot(p,x,z);
    for(let i=0;i<3;i++)k.shape(drum,0xcbc7bc,s.x,.2+i*.35,s.z,8.4-i*.8,.4,8.4-i*.8);
    k.box(0xdcd9cf,(s.x+Math.sign(s.x)*27)/2,.5,(s.z+bend(27))/2,Math.abs(s.x)-24,.5,3);
    for(let i=0;i<8;i++){const a=(i+.5)*pi/4,q=[s.x+2.7*Math.sin(a),s.z+2.7*Math.cos(a)];k.shape(post,white,q[0],3.8,q[1],.8,5.6,.8);}
    k.shape(drum,white,s.x,7.1,s.z,7,1.2,7);k.shape(drum,white,s.x,7.8,s.z,7.8,.35,7.8);k.shape(dome,0xe9e7df,s.x,7.9,s.z,6.4,3.4,6.4);
  }
}

// Low colonial walls: dark plinth, framed openings and a bracketed eave.
function lowWalls(k,path,h,{color=white,base=dark,gap=4.5,w=1.7,wh=2.3,y=1.7,win=pane,trim,skip=()=>false,geo}={}){
  mass(k,path,0,h,{style:'plain',wall:color,roof:0xa8a49a,parapet:0});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw);g(base,0,.6,.06,len+.15,1.2,.3);
    if(len<4||skip(f))return;
    const n=Math.max(1,Math.round(len/(k.detail?gap:gap*3)));row(k,f,n,y,k.detail?w:w*2.4,wh,{color:win,trim,geo});
  });
}

function zoologi(k){
  // Single-storey wings around two courts, brown tiles, white walls and blue posts.
  const blue=0x24487c,roof=0x74403a,wing=(x,z,w,d,c=roof)=>{lowWalls(k,rect(x,z,w,d),4.6,{win:0x7f9a94,trim:0x5f7c78,w:2.4});hipped(k,x,z,w,d,4.7,4,c,{over:1.4});};
  wing(17,0,12.5,47);wing(-1,-19,24,9.5);wing(-1,19,24,9.5);wing(-14,0,9.5,46,0x8d6a62);wing(1,0,9,29);
  k.box(0x5f8fc4,-7,4.6,0,6,.4,28);
  // Entrance canopy on Jalan Juanda.
  const f=wall(23.3,2,pi/2,47),g=k.frame(f.x,f.z,f.yaw);
  g(roof,0,4.7,3.2,15,.4,6.6);columns(k,f,4,4.4,.2,4.4,.28,{color:blue,out:5.8});g(0x31454f,0,2.4,.4,8,3.8,.3);
  if(k.detail)for(let i=-6;i<=6;i++)if(Math.abs(i)>2){const [x,z]=at(f,i*3.2,.2),[u,v]=at(f,i*3.2,1.7);k.beam(blue,[x,3,z],[u,4.5,v],.1);}
  sign(k,f,'MUSEUM ZOOLOGI BOGOR',5.7,1.15,'#24487c',6.7);
  k.frame(...at(f,0,6.4),f.yaw)(white,0,5.6,-.1,14,1.5,.3);
  trees(k,f,4,12,10,8);
}

function soil(k,p){
  // Long low hall with brown shutters and a stepped stone portico in the middle.
  const f=wall(0,-8.9,pi,43),g=k.frame(f.x,f.z,f.yaw),red=0x7d4437,stone=0xe5e1d6;
  lowWalls(k,p.path,5.6,{base:0x7b7a72,win:red,trim:0xd8cfbd,w:1.8,wh:2.9,y:1.5,skip:q=>Math.abs(q.yaw-pi)<.1||Math.abs(q.yaw+pi)<.1});
  for(const s of [-1,1])row(k,wall(s*14,-8.9,pi,15),k.detail?4:2,1.5,k.detail?1.8:4,2.9,{color:red,trim:0xd8cfbd,step:k.detail?3.7:7});
  hipped(k,0,0,43,17.6,5.7,5.2,0xa04a34,{over:1.3,eave:0x5b3a2c});
  if(k.detail)for(let i=-10;i<=10;i++)if(Math.abs(i)>2){const [x,z]=at(f,i*2.05,.1),[u,v]=at(f,i*2.05,1.2);k.beam(0x5b3a2c,[x,4.4,z],[u,5.5,v],.09);}
  // Portico: four square piers, frieze and a scrolled crest with finials.
  g(stone,0,6.9,2.6,12,2.6,5.4);g(0xcfcabd,0,5.5,2.6,12.4,.4,5.8);g(0xcfcabd,0,8.3,2.6,12.6,.4,5.9);
  for(const u of [-5.2,-1.8,1.8,5.2])g(stone,u,2.8,4.6,1.1,5.6,1.1);glow(k,f)(0,2.6,.2,8.6,5,.3);
  g(stone,0,9.2,4.8,7.6,1.6,.7);g(stone,0,10.4,4.8,4.6,1.2,.7);g(stone,0,11.4,4.8,2.2,1.1,.7);
  for(const [u,y] of [[-5.6,9.1],[5.6,9.1],[-3.4,10.5],[3.4,10.5],[0,12.6]]){const [x,z]=at(f,u,4.8);k.shape(cone,stone,x,y,z,.8,1.3,.8);}
  const c=at(f,0,5.2);k.shape(ball,0xb6b1a4,c[0],10,c[1],1.3,1.3,.5,f.yaw);
  sign(k,f,'MUSEUM',7.4,.95,'#5d5a52',5.42);sign(k,f,'TANAH DAN PERTANIAN',6.3,.75,'#5d5a52',5.42);
  for(const u of [-17,17])k.tree(...at(f,u,5),7);
}

function peta(k){
  // Cream barracks with a long grey roof and a wide gabled gatehouse to the east.
  const cream=0xeee3c0,roof=0x9a9c96,f=wall(0,-13.1,pi,36),g=k.frame(f.x,f.z,f.yaw);
  lowWalls(k,rect(0,6,90.6,14),5.4,{color:cream,base:0x25282a,win:0x4b6b52,trim:0xd9cba4,gap:5,w:1.6,wh:2.2,y:2.2});
  for(const s of [-1,1]){pitched(k,s*31.8,6,29,17,5.3,3.7,roof);k.shape(gable,cream,s*45,5.4,6,.5,3.4,14);}
  mass(k,rect(.3,-.2,35,26),0,5.6,{style:'plain',wall:cream,roof,parapet:0});
  k.shape(gable,cream,.3,5.6,-12.6,1,6.4,35,pi/2);k.shape(gable,cream,.3,5.6,12.2,.8,6.4,35,pi/2);pitched(k,.3,-.4,28.6,39,5.4,6.9,0x7d817d,pi/2);
  g(0x25282a,0,.6,.06,35.2,1.2,.3);
  // Stepped arch, name on its ring and louvres under the ridge.
  k.shape(round,cream,.3,0,-13.9,9.6,9.4,.8);k.shape(round,0x2f5a45,.3,0,-14.1,8,8.4,.9);pour(k,round,.3,0,-14.25,6.4,7.4,.95,0);
  if(k.detail){for(let i=-6;i<=6;i++)if(Math.abs(i)>0)g(0x39423f,i*1.15,9.9-Math.abs(i)*.42,.16,.7,1.1,.2);
    for(const s of [-1,1]){row(k,wall(.3+s*8.6,-13.1,pi,6),2,1.4,2,3.4,{geo:round,color:0xe0d3ab,trim:0xf6eed4,step:5});g(cream,s*17.2,4,.4,1.6,8,1);}
    g(0xd6a63a,0,9.3,1.5,.9,.9,.2);}
  [...'MUSEUM P.E.T.A'].forEach((c,i,all)=>{const a=(i-(all.length-1)/2)*.17;if(c!==' ')wordmark(k,c,.3-4.35*Math.sin(a),4.75+4.3*Math.cos(a)-.2,-14.95,.8,pi,'#f3ead0');});
  // Statue of the PETA fighter on its black plinth.
  const [x,z]=at(f,9,15);k.box(0x24282b,x,1.6,z,3.2,3.2,2.8);k.box(0x33383b,x,3.4,z,3.6,.4,3.2);
  const b=0x6b4a38;for(const s of [-1,1])k.beam(b,[x+s*.6,3.6,z-s*.3],[x+s*.2,5.3,z],.24);k.box(b,x,6,z,.95,1.6,.6);k.shape(ball,b,x,7.2,z,.65,.75,.65);k.beam(b,[x+.5,6.6,z],[x+.9,8.4,z],.17);k.beam(b,[x-.5,6.6,z],[x-.9,5.2,z],.16);k.beam(0x51555a,[x-.9,5.4,z],[x-1.3,3.8,z],.09);
  for(const u of [-22,22])k.tree(...at(f,u,8),9);
}

function hotelSalak(k,p){
  // White colonial front with verandas under a double red roof, newer wings behind.
  const h=11.6,f=wall(0,10.9,0,46),g=k.frame(f.x,f.z,0),front=0xf5efe0;
  mass(k,p.path,0,h,{style:'plain',wall:front,roof:0xb5a894,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<6)return;const q=wall(x,z,yaw,len),e=k.frame(x,z,yaw),n=Math.round(len/(k.detail?3.8:11));
    for(const [y,t] of [[1,2.5],[4.7,2.4],[8.2,2.3]])row(k,q,n,y,k.detail?2.2:7,t,{color:y<8?0x5a4a3c:0x4a5b62,trim:0xfdfaf0});
    e(0xfbf7ec,0,4.1,.6,len,.5,1.4);e(0xfbf7ec,0,7.6,.5,len,.4,1.2);
  });
  k.shape(gable,tile,0,7.6,11.4,48,1.6,3.6);
  if(k.detail)for(let i=-6;i<=6;i++)g(0xfbf7ec,i*3.8,3.8,1.1,.45,7.6,.45);
  hipped(k,0,0,52,21.4,h,1.6,tile,{over:1.6,cut:.18});hipped(k,0,0,47,16.4,h+2,5.4,0xa9452f,{over:1});
  g(front,0,2.4,5,15,4.8,8);g(0x6b5443,0,2.2,9.1,11,3.6,.2);g(0xfbf7ec,0,5,5,16.4,.7,9.6);g(0xfbf7ec,0,5.9,9.4,16,.9,.4);for(const u of [-7,-2.4,2.4,7])g(0xfbf7ec,u,2.4,9.2,.8,4.8,.8);
  sign(k,f,'HOTEL SALAK',6.9,1.5,'#7a4a2c',9.4);
  // Five-storey wings around the pool, with a dark hipped penthouse.
  const wings=p.parts.salak_wings;
  mass(k,wings,0,18.5,{style:'punched',wall:0xf2f0ea,glass:0x5d7480,trim:0xdcd8cd,floor:3.7,bay:4,roof:0xbdb7a9,parapet:1.2});
  walls(wings,(a,b,len,x,z,yaw)=>{if(len<8)return;const q=wall(x,z,yaw,len),n=Math.round(len/(k.detail?4:14));for(let j=1;j<5;j++)row(k,q,n,j*3.7+.8,k.detail?1.8:9,1.7,{color:0x52666f});if(k.detail)row(k,q,n,.6,2.4,2.4,{color:0x4a4a44});});
  const top=spot(p,-4603,45682,1.1145);k.frame(top.x,top.z,top.yaw)(0xf2f0ea,0,20,0,14,3,24);hipped(k,top.x,top.z,14,24,21.5,3,0x54504b,{yaw:top.yaw,over:1.2});
  const pool=spot(p,-4569,45681,1.1145);k.frame(pool.x,pool.z,pool.yaw)(0x35b3cf,0,.35,0,14,.3,7);
  k.shape(post,0xdadcda,0,8,31,.24,16,.24);k.box(0xd5222a,1.1,15,31,2,.75,.08);k.box(white,1.1,14.3,31,2,.75,.08);
  for(const u of [-20,-13,13,20])k.tree(u,20,8);
}

function cathedral(k,p){
  // White neo-gothic church: gabled west front, dormered aisles, tower on the north corner.
  const skin=0xeef0f0,roof=0x8c3a2e,glass=0x54697a,h=11.5;
  mass(k,rect(-2,0,46,12),0,h,{style:'plain',wall:skin,roof,parapet:0});k.shape(gable,roof,-1.4,h,0,46,7.6,13.6);
  const apse=circle(20.5,0,12,12,16);mass(k,apse,0,h,{style:'plain',wall:skin,roof,parapet:0});k.shape(cone,roof,20.8,h+3.8,0,13.4,7.6,13.4);
  mass(k,circle(19.5,0,20.5,20.5,20),0,6.2,{style:'plain',wall:skin,roof:0x7d352b,parapet:.5});
  for(const s of [-1,1]){
    const f=wall(-3,s*10.4,s>0?0:pi,42);
    mass(k,rect(-3,s*8.2,42,4.6),0,6.4,{style:'plain',wall:skin,roof,parapet:0});
    facet(k,roof,[[-24,6.4,s*10.9],[18,6.4,s*10.9],[18,9.6,s*6],[-24,9.6,s*6]]);
    const n=7;
    for(let i=0;i<n;i++){
      const x=-3+(i-3)*5.8;
      k.shape(gable,roof,x,6.4,s*8.3,5,3.2,4.4,pi/2);k.shape(gable,skin,x,6.4,s*10.6,.5,2.8,4,pi/2);
      if(k.detail){k.box(skin,x+2.9,3.8,s*11,1,7.6,1.4);k.shape(cone,skin,x+2.9,8.2,s*11,1.1,1.4,1.1);}
    }
    row(k,f,n,1.8,2,5,{geo:lancet,color:glass,trim:0xffffff,step:5.8});
    if(k.detail)row(k,wall(-3,s*6,f.yaw,42),n,9.2,1.2,2,{geo:lancet,color:glass,step:5.8,out:.2});
  }
  // West front with its stepped gable, niche and cross.
  const f=wall(-25.6,1.5,-pi/2,15),g=k.frame(f.x,f.z,f.yaw);
  g(skin,0,6,-.4,15,12,1.4);k.shape(gable,skin,-25.2,12,1.5,1.4,9.4,15,0);
  for(const u of [-7.4,7.4,-3.9,3.9]){const t=Math.abs(u)>5?11.6:14.6;g(0xf8f9f8,u,t/2,.7,1,t,1.1);const [x,z]=at(f,u,.7);k.shape(gable,0xffffff,x,t,z,1.4,1.1,1.4,f.yaw);}
  row(k,f,1,0,4.6,7,{geo:lancet,color:0xdfe3e3,trim:0xffffff,out:.35});row(k,f,1,0,3,5.4,{geo:lancet,color:0x5b2f22,out:.7});
  row(k,f,1,8.4,1.9,3.6,{geo:lancet,color:0x2e3a44,trim:0xffffff,out:.3});if(k.detail)g(0xffffff,0,9.8,.75,.5,1.9,.3);
  row(k,f,2,3,1,4,{geo:lancet,color:0xd2d8da,step:11.2});row(k,f,3,14,.9,2.6,{geo:lancet,color:0xcfd6d8,step:2.4});
  g(0xffffff,0,22.2,-.3,.5,2.8,.5);g(0xffffff,0,22.5,-.3,1.9,.5,.5);steps(k,f,9,5,1.2,.4);
  // Bell tower with louvres below a wide dark spire.
  k.box(skin,-23,11.5,-9.4,5.8,23,5.8);k.box(0xffffff,-23,16.4,-9.4,6.2,.5,6.2);k.box(0xffffff,-23,23.3,-9.4,6.6,.7,6.6);
  k.shape(spire,0x4b4038,-23,27.8,-9.4,7.8,8.4,7.8);k.box(0x6b6f72,-23,32.6,-9.4,.2,2,.2);
  for(let i=0;i<4;i++){const q=wall(-23+2.9*Math.sin(i*pi/2),-9.4+2.9*Math.cos(i*pi/2),i*pi/2,5.8);row(k,q,2,18,1.5,3.8,{geo:lancet,color:0x5a666e,step:2.3});if(k.detail){row(k,q,1,8,1,4.6,{geo:lancet,color:glass});for(const u of [-2.6,2.6])k.frame(q.x,q.z,q.yaw)(0xffffff,u,8,.2,.8,16,.5);}}
  // Small red-roofed baptistery on the other corner.
  k.shape(octagon,skin,-22.6,2.6,11.6,5.6,5.2,5.6);k.shape(cone,0xa33b30,-22.6,6.8,11.6,6.6,3.4,6.6);
  trees(k,wall(0,15,0,40),4,9,3,8);
}

function zebaoth(k,p){
  // Brick tower rising from a cream gable, steep red roof with rows of dormers.
  const cream=0xe9d6b4,brick=0x8d5244,roof=0x91483a,axis=1.4;
  mass(k,rect(-1,axis,30,17),1.4,6.2,{style:'plain',wall:cream,roof,parapet:0});mass(k,rect(-1,axis,30.4,17.4),0,1.5,{style:'plain',wall:brick,roof:brick,parapet:0});
  k.shape(gable,roof,-.6,6.2,axis,30.6,9.6,19);
  mass(k,rect(13.4,-2.5,11,17),0,6.6,{style:'plain',wall:cream,roof,parapet:0});hipped(k,13.4,-2.5,11,17,6.6,6.4,roof,{over:.9});
  const annex=p.parts.zebaoth_wing;
  mass(k,annex,0,4,{style:'plain',wall:cream,roof,parapet:0});
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const x=-7+i*4.6,z=axis+s*7.4;
    k.box(cream,x,7.4,z,2.8,2.6,3);k.shape(gable,roof,x,8.7,z-s*1.2,6.6,2,3.6,pi/2);k.box(pane,x,7.5,z+s*1.6,1.7,1.6,.2);
    if(k.detail){k.box(pane,x,3.8,axis+s*8.6,1.6,2.8,.2);k.box(brick,x+2.3,3.4,axis+s*8.8,.7,5,.8);}
  }
  // West front.
  const f=wall(-16.2,axis,-pi/2,18),g=k.frame(f.x,f.z,f.yaw);
  g(cream,0,3.4,0,18,6.8,1);k.shape(gable,cream,-16.2,6.8,axis,1,9.8,18.6);
  for(const s of [-1,1]){k.beam(brick,[-16.7,6.6,axis+s*9.6],[-16.7,16.2,axis+s*.4],.32);g(brick,s*8.9,1.2,.2,1.4,2.4,1.4);row(k,wall(-16.2,axis+s*6,-pi/2,4),1,3,1,2.6,{geo:lancet,color:dark,out:.45});}
  const t=wall(-19.2,axis,-pi/2,6.6),e=k.frame(-16.6,axis,-pi/2);
  e(brick,0,13.4,0,6.6,26.8,6);for(const s of [-1,1]){e(brick,s*3.4,9.4,0,1.2,18.8,6.8);e(cream,s*3.4,19,0,1.3,.6,7);}
  e(cream,0,27,0,7.2,.6,6.6);k.shape(spire,roof,-16.6,28.7,axis,6.8,2.9,6.4);k.box(0xd8c9a4,-16.6,30.6,axis,.2,1.4,.2);k.box(0xd8c9a4,-16.6,30.7,axis,.2,.2,.9);
  for(let i=0;i<4;i++){const q=wall(-16.6+(i%2?3.02:0)*(i===1?1:-1),axis+(i%2?0:3.32)*(i===0?1:-1),i*pi/2,6);row(k,q,3,21.4,.85,3.6,{color:dark,step:1.5,trim:cream});if(i!==1)row(k,q,3,8.4,.8,12,{color:cream,step:1.5});}
  row(k,t,1,0,4.2,5,{geo:round,color:cream,out:-.05});row(k,t,1,0,2.8,4,{geo:round,color:0x46352c,out:.2});steps(k,t,5,3,.6,.3);
  if(k.detail)for(let i=-1;i<=1;i++)k.frame(t.x,t.z,t.yaw)(0x4a3b30,i*1.4,6.4,.25,.7,1.4,.2);
}

function dhanagun(k,p){
  // Hok Tek Bio: swept roofs around a small court, fronted by an open yard.
  const red=0xb3281f,gold=0xe2b13f,terra=0xb5563a;
  k.box(0x8b877f,-2,.25,-7,20,.5,13);k.box(0xc3b9a6,3,.35,1,17,.7,20);
  const hall=(x,z,w,d,h,r,yaw=0,lift=1)=>{const f=k.frame(x,z,yaw);f(red,0,h/2+.5,0,w,h,d);f(0x5c1f1a,0,1.3,0,w+.2,1,d+.2);f(gold,0,h+.3,0,w+.3,.4,d+.3);swept(k,x,z,w+1.6,d+2.6,h+.5,r,terra,{yaw,lift});};
  hall(3,8,15,7,5.4,3.4);hall(-4,2,2.6,9,3.6,1.2,0,.3);hall(10,2,2.6,9,3.6,1.2,0,.3);
  // Entrance hall with red columns, lanterns and dragons on the ridge.
  k.box(0x4a201a,3,2.9,-3.4,13,4.4,3.4);k.box(gold,3,4.9,-7.2,13.4,.6,.5);
  for(let i=0;i<4;i++)k.shape(post,red,3+(i-1.5)*4.2,2.9,-8,.8,4.6,.8);
  k.box(0xe9d9a8,3,2.5,-5.3,3.2,3.6,.3);k.box(0x34150f,3,2.4,-5.5,2.4,3.2,.2);for(const s of [-1,1])k.m.frame(3+s*4,-5.3,0,6)(0xd9b45a,0,3.2,0,2.6,1.8,.25);
  swept(k,3,-5,16.4,10.4,5.4,3.6,0xb8644a,{lift:1.7});
  if(k.detail){
    for(const s of [-1,1])for(let i=0;i<6;i++)k.beam(i%2?0x2f8f5a:0x3b6fb0,[3+s*(1.6+i*.8),9.7+.4*Math.sin(i*1.7),-5],[3+s*(2.4+i*.8),9.7+.4*Math.sin((i+1)*1.7),-5],.24);
    k.shape(ball,gold,3,10,-5,1,1.1,1);
    for(let i=0;i<7;i++){k.m.shape(ball,0xd8322a,3+(i-3)*2,4.1,-8.9,.8,.9,.8,0,false,5);k.box(gold,3+(i-3)*2,3.5,-8.9,.12,.5,.12);}
    for(const s of [-1,1]){k.box(0x7d7a73,3+s*4.6,1.2,-10.4,1.5,1.4,1.5);k.shape(ball,0x6d6a64,3+s*4.6,2.7,-10.4,1.3,1.9,1.5);}
    k.shape(drum,0x9b6f2c,3,1.3,-10.6,1.5,1.2,1.5);
  }
  // Two small pavilions with stacked roofs flank the yard.
  for(const s of [-1,1]){const x=3+s*8.4,z=-11.4;k.box(red,x,1.9,z,2.8,3.2,2.8);k.box(0x5d2620,x,1.7,z-1.45,1.3,1.9,.1);k.shape(spire,0x7c3b2d,x,4.1,z,4.4,1.4,4.4);k.box(gold,x,4.9,z,1.6,1,1.6);k.shape(spire,0x7c3b2d,x,6,z,2.9,1.4,2.9);k.shape(ball,gold,x,6.9,z,.5,.6,.5);}
  // Side galleries along Jalan Suryakencana.
  hall(-13,.4,25,5,4,2.6,pi/2,.5);hall(-7.6,5,14,3.4,3.6,1.8,pi/2,.3);
  wordmark(k,'VIHARA DHANAGUN',3,5.7,-10.4,.9,pi,'#7a1a14');
}

function lawangSurken(k){
  // Red double-roofed gate over the start of Jalan Suryakencana.
  const red=0xc02c22,gold='#f0c34a';
  for(const s of [-1,1]){
    for(const e of [-1,1]){k.box(red,s*7.4+e*1.1,4,0,.75,8,1.1);k.box(0xd8d3c6,s*7.4+e*1.1,.6,0,1.2,1.2,1.6);}
    k.box(0xb8261d,s*7.4,5.4,0,3,1,.8);k.box(0x2c5fa0,s*7.4,2.6,0,1.4,2.4,.3);
    swept(k,s*8.6,0,4.6,3.6,7.4,1.3,0xb23a2c,{ridge:0xf2ead8,lift:.6});
    k.box(0x9d9a90,s*7.4,.7,1.9,1.6,1.4,1.4);k.shape(ball,0xe2dccb,s*7.4,2.1,1.9,1.1,1.7,1.4);
  }
  k.box(red,0,7,0,14.4,.8,.9);k.box(red,0,8.9,0,14.4,.6,.9);for(const u of [-6,6])k.box(red,u,8,0,.5,1.6,.8);
  k.box(0x6d1812,0,8,0,11.2,1.3,.7);k.box(0xd9a63a,0,8,0,11.5,1.5,.4);
  for(const s of [-1,1])wordmark(k,'LAWANG SURYAKANCANA',0,8,s*.42,.8,s>0?0:pi,gold);
  swept(k,0,0,16.6,4.6,9.4,1.5,0xb23a2c,{ridge:0xf2ead8,lift:.9});
  if(k.detail)for(let i=0;i<11;i++){k.m.shape(ball,0xe03a2c,(i-5)*1.18,5.9,0,.8,.95,.8,0,false,5);k.box(0xd9a63a,(i-5)*1.18,5.3,0,.12,.45,.12);}
}

// Glasshouse: pale panes between white ribs under a shallow ridge.
function glasshouse(k,path,s,len,w,h,rise){
  const glass=0x9fbcc4,rib=0xf0f3f2;
  mass(k,path,0,h,{style:'plain',wall:glass,roof:glass,parapet:0});
  walls(path,(a,b,l,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0xc9c4b6,0,.5,.1,l,1,.3);f(rib,0,h,.1,l+.2,.35,.4);f(rib,0,h*.55,.08,l,.18,.2);if(k.detail)for(let i=0;i<=l/2.6;i++)f(rib,i*2.6-l/2,h/2,.08,.16,h,.2);});
  k.shape(gable,0xb4cbd1,s.x,h,s.z,len,rise,w,s.yaw);
  const n=k.detail?Math.round(len/3.2):4,g=k.frame(s.x,s.z,s.yaw);k.m.frame(s.x,s.z,s.yaw,6)(0xf2dcae,0,h+rise,0,len,.35,.6);
  for(let i=0;i<=n;i++)for(const e of [-1,1]){const u=(i/n-.5)*len,[x,z]=at(s,u,e*w/2),[a,b]=at(s,u,0);k.beam(rib,[x,h+.12,z],[a,h+rise+.12,b],.13);}
}
function anggrek(k,p){
  // The old orchid house around its dark octagon, two large glasshouses to the west.
  for(const [u,l] of [[-22.6,30],[23.4,28.6]])glasshouse(k,rect(u,-.6,l,13.6),{x:u,z:-.6,yaw:0},l,14.4,4.2,3);
  k.shape(octagon,white,0,2.8,0,18,5.6,18);k.shape(hat,0x4d4742,0,7.4,0,23,4,23);k.shape(octagon,white,0,9,0,8,1.8,8);k.shape(hat,0x4d4742,0,11,0,10.5,3,10.5);
  for(let i=0;i<8;i++)row(k,wall(8.3*Math.sin(i*pi/4),8.3*Math.cos(i*pi/4),i*pi/4,6.6),2,.8,2,3.8,{color:0x6d8a80,out:.1,step:2.6});
  sign(k,wall(0,0,-pi/2,18),'GRIYA ANGGREK',6.2,1,'#3f6d4b',10.2);
  const n=spot(p,-3591,45770.5,.0325),s=spot(p,-3584.3,45815,.0293);
  glasshouse(k,p.parts.anggrek_north,n,49,25,8,3.6);glasshouse(k,p.parts.anggrek_south,s,54,23,8,3.6);
  mass(k,p.parts.anggrek_hall,0,6,{style:'plain',wall:white,roof:0xd6d3c8,parapet:.9});
  const h=spot(p,-3552,45755,-1.5588);k.shape(gable,0xc9c8c0,h.x,6.2,h.z,26,2.6,9,h.yaw);
  walls(p.parts.anggrek_hall,(a,b,len,x,z,yaw)=>{if(len>6)row(k,wall(x,z,yaw,len),Math.round(len/(k.detail?4:12)),1.6,k.detail?1.8:6,2.6,{color:pane});});
  const gate=spot(p,-3588,45793);k.shape(drum,0xc8c2b2,gate.x,.2,gate.z,17,.4,19);
  if(k.detail)for(let i=0;i<16;i++){const c=[0xd45a9a,0xf0c24a,0x9d63b8,0xf2efe6][i%4],[x,z]=at({x:-8,z:0,yaw:0},(i%8-3.5)*6,-(i>>3)*2.4);if(Math.abs(x)>1)k.shape(blob,c,x,.6,z+13,1.6,1.2,1.6);}
}

function stasiun(k){
  // The 1881 station: a two-storey hall with an arched porch, low wings and end pavilions.
  const pale=0xe6eef0,arch=0xe0b064,grey=0xa5a8a6,trim=0xffffff,door=0x55707c;
  const block=(x,z,w,d,h,rise)=>{mass(k,rect(x,z,w,d),0,h,{style:'plain',wall:pale,roof:grey,parapet:0});hipped(k,x,z,w,d,h,rise,grey,{over:.9});k.box(0x9fb0b6,x,.5,z,w+.2,1,d+.2);};
  block(-.6,-2.2,20.3,12.4,11.4,3);
  for(const s of [-1,1]){
    const x=s*19-.8;mass(k,rect(x,-3.4,18.6,9.8),0,6,{style:'plain',wall:pale,roof:grey,parapet:.8});k.shape(gable,grey,x,6,-3.6,18.6,2.4,9);
    row(k,wall(x,1.5,0,18.6),k.detail?5:3,0,k.detail?2.7:4.4,4.3,{geo:round,color:arch,trim,step:k.detail?3.6:6});
    if(k.detail)row(k,wall(x,1.5,0,18.6),5,0,1.7,3.4,{geo:round,color:0x3b4a50,step:3.6,out:.3});
    const e=s*35.8;block(e,-3,15.6,14.4,6.6,2.4);k.box(pale,e,2.7,6.4,9.4,5.4,4.6);pitched(k,e,6.4,5.8,10.4,5.3,2.1,grey,pi/2);k.shape(gable,trim,e,5.4,8.5,.3,1.7,9.2,pi/2);
    row(k,wall(e,8.7,0,9),3,.2,2.1,4,{geo:round,color:arch,trim,step:2.9});
  }
  const f=wall(-.6,4,0,20);
  row(k,f,5,7.3,1.6,2.8,{geo:round,color:0xb5703a,trim,step:3.7});k.box(trim,-.6,6.4,4,20.6,.5,.6);k.box(trim,-.6,11,4,20.6,.6,.7);
  // Porch of three arches below a low pediment.
  k.box(pale,-.9,3,7.2,11.6,6,6.2);k.box(trim,-.9,6.1,7.2,12.4,.5,7);pitched(k,-.9,7.2,7.6,12.8,6.2,2.3,grey,pi/2);k.shape(gable,trim,-.9,6.3,10.3,.4,2,11.8,pi/2);
  row(k,wall(-.9,10.3,0,11.6),3,.2,2.7,4.6,{geo:round,color:0x32434b,trim,step:3.6});
  for(const s of [-1,1])row(k,wall(-.9+s*5.8,7.2,s*pi/2,6),1,.2,2.7,4.4,{geo:round,color:door,trim});
  wordmark(k,'1881',-.9,7,10.66,.9,0,'#5b6b72');sign(k,f,'STASIUN BOGOR',9.9+.55,.8,'#35505e',.45);
  steps(k,wall(-.9,10.3,0),11,3,.5,.1);
  for(const s of [-1,1])for(let i=0;i<4;i++)k.tree(s*(12+i*8),15,7+i%2);
}

function masjidRaya(k,p){
  // White prayer hall with stepped roof and dome, a wide porch and the arcaded minaret block.
  const skin=0xeceae2,stone=0xd3d4d2,pale=0xf5f3ec;
  mass(k,p.path,0,10,{style:'plain',wall:skin,roof:0xd9d7cd,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{const f=wall(x,z,yaw,len);row(k,f,k.detail?6:3,1.2,k.detail?2.6:5,6,{geo:round,color:0x5e7a80,trim:0xffffff,step:len/(k.detail?6.4:3.2)});k.frame(x,z,yaw)(0xffffff,0,9.4,.3,len+.6,.7,.8);});
  hipped(k,0,0,25,27,10.6,3,pale,{over:0,cut:.3});k.box(skin,0,14.2,0,17,1.6,18);hipped(k,0,0,17,18,15,2.6,pale,{over:.6,cut:.35});
  k.shape(drum,skin,0,18,0,11,1.4,11);k.shape(onion,0xf8f7f2,0,18.6,0,12.4,9.6,12.4);k.box(0xd6a63a,0,28.8,0,.2,2,.2);
  for(const z of [-9,8.5]){k.shape(octagon,skin,16.6,5.6,z,4,11.2,4);k.shape(onion,0xf8f7f2,16.6,11.2,z,4.4,4,4.4);}
  const q=spot(p,-2900.5,47117.3,-.4655),porch=p.parts.raya_porch;
  mass(k,porch,5,6.2,{style:'plain',wall:pale,roof:0xaaa79f,parapet:.7});mass(k,grow(porch,-3),0,5,{style:'plain',wall:0x8f8a80,roof:0xaaa79f,parapet:0});
  walls(grow(porch,-.6),(a,b,len,x,z,yaw)=>{const n=Math.round(len/(k.detail?4.4:9));for(let i=0;i<=n;i++)k.frame(x,z,yaw)(0xb98a72,(i/n-.5)*(len-.8),2.5,-.3,.8,5,.8);});
  // Office tiers: arches between stout columns, then the octagonal clock tower.
  const t=spot(p,-2899,47141.5,-.48);
  for(const [w,d,y,h] of [[22,18,0,5.8],[21,17,5.8,5.4],[14,12,11.2,4.2]]){
    const path=slab(t,w,d);
    mass(k,path,y,y+h,{style:'plain',wall:stone,roof:0xb9b9b4,parapet:0});
    walls(path,(a,b,len,x,z,yaw)=>{
      const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw),n=Math.max(2,Math.round(len/4.2)),gap=len/n;
      row(k,f,n,y+.5,2.5,h-1.6,{geo:round,color:0x3f4d52,trim:0xf0f0ec,step:gap});g(0xf2f1ec,0,y+h-.2,.5,len+1.4,.55,1.5);g(0xf2f1ec,0,y+h+.4,.6,len+1.2,.5,.3);
      if(k.detail)for(let i=0;i<=n;i++){const [u,v]=at(f,(i/n-.5)*len,.4);k.shape(post,0xe6e5df,u,y+h/2-.2,v,.9,h-.4,.9);}
    });
  }
  const o=(c,y,w,h)=>k.shape(octagon,c,t.x,y+h/2,t.z,w,h,w,t.yaw);
  o(stone,15.4,7,3);o(0xf2f1ec,18.4,7.8,.6);o(0xe4e4de,19,5.4,8);o(0xf2f1ec,27,7,.6);o(0xf2f1ec,27.6,6.8,.9);o(0xe4e4de,28,4.2,8);o(0xf2f1ec,36,5.6,.6);o(0xe4e4de,36.6,3,2.4);k.shape(onion,0xf8f7f2,t.x,39,t.z,3.8,4,3.8);k.box(0xd6a63a,t.x,43.4,t.z,.15,1.8,.15);
  for(let i=0;i<8;i++){const a=t.yaw+i*pi/4,f=wall(t.x+2.5*Math.sin(a),t.z+2.5*Math.cos(a),a,2);row(k,f,1,20.2,1.1,4.6,{geo:round,color:0x586a70});if(i%2===0&&k.detail){const [x,z]=at(f,0,.08);k.shape(ball,0xf7f6f0,x,25.6,z,1.5,1.5,.3,a);k.shape(ball,0x37424a,x,25.6,z,.9,.9,.42,a);}}
  trees(k,wall(8,-16,pi),4,8,10,8);
}

function masjidAgung(k,p){
  // White faceted walls with lattice arches under a wide batik-patterned roof.
  const skin=0xf4f4f1,lattice=0xb5bcc0,purple=0x4b4076,tan=0xd2a878,h=14;
  const inner=grow(p.path,-2);
  mass(k,inner,0,h+1.6,{style:'plain',wall:skin,roof:0xd8d6ce,parapet:0});
  walls(inner,(a,b,len,x,z,yaw)=>{
    if(len<4)return;
    const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    g(0xd9d8d2,0,.5,.1,len+.2,1,.3);
    if(len>24){for(let i=-2;i<=2;i++){glazeBand(k,{x:at(f,i*len/5.6,.15)[0],z:at(f,i*len/5.6,.15)[1],yaw,len:len/7.2},1.6,13.2,0x4c6673,2,1);if(k.detail){for(const u of [-1,0,1])g(0xf4f4f1,i*len/5.6+u*len/23,7.4,.35,.18,11.6,.2);g(0xf4f4f1,i*len/5.6,5.6,.35,len/7.2,.2,.2);}}lit(0xffd89a,0,1.8,.2,len*.3,2.4,.3);}
    else{const w=Math.min(4.6,len*.55);row(k,f,1,1.2,w,11.4,{geo:lancet,color:0x6f7c84,trim:0xffffff});
      if(k.detail)for(let i=0;i<7;i++)for(const s of [-1,1]){const q=at(f,0,.42);k.beam(0xf7f7f4,[...((o)=>[o[0],2+i*1.25,o[1]])(at(f,-s*w*.42,.42))],[...((o)=>[o[0],3.25+i*1.25,o[1]])(at(f,s*w*.42,.42))],.07);}}
  });
  // Batik roof: large purple diamonds on tan, small ones between them.
  const pattern=(w,d,y,rise,cut,over,size)=>{
    hipped(k,0,0,w,d,y,rise,tan,{over,cut,eave:0xeceae4});
    const A=w/2+over,B=d/2+over,r=Math.min(A,B)*cut;
    for(let s=0;s<4;s++){
      const a=s%2?B:A,b=s%2?A:B,yaw=s*pi/2,rows=Math.max(1,Math.round(r/size)),v=r/rows;
      const q=(u,t,up)=>{const [x,z]=at({x:0,z:0,yaw},u,b-t);return [x,y+rise*t/r+up,z];};
      const mark=(u,t,e,c,up,g=e*v/size)=>{if(Math.abs(u)+e*.8<a-t)facet(k,c,[q(u-e,t,up),q(u,t-g,up),q(u+e,t,up),q(u,t+g,up)]);};
      for(let j=0;j<rows;j++)for(let i=-6;i<=6;i++){
        mark((i+j%2/2)*size,(j+.5)*v,size*.46,purple,.15,Math.min(.62*v,(j+.5)*v,r-(j+.5)*v));
        if(!k.detail)continue;
        const u=(i+.5+j%2/2)*size,t=(j+.5)*v;for(const [e,g] of [[0,0],[-.2,0],[.2,0],[0,-.2],[0,.2]])mark(u+e*size,t+g*v,size*.075,0x7b5a4c,.16);
      }
    }
  };
  pattern(66,59,h+1.8,5,.56,2,9.2);k.box(skin,0,h+7.4,0,31,1.4,25);pattern(30,24,h+8.2,6,1,1.2,6.4);
  k.box(0xc9ced0,0,h+15,0,.4,2.6,.4);k.shape(ball,0xd6a63a,0,h+16.4,0,.9,.9,.9);
  // Minaret by the square, with a glazed onion lantern.
  const m=spot(p,-4808,45611),o=(c,y,w,hh)=>k.shape(octagon,c,m.x,y+hh/2,m.z,w,hh,w);
  o(skin,0,11,5);o(0xe2e2dc,5,8,.7);o(skin,5.7,6.4,26);o(0xffffff,31.7,9,.8);o(0xffffff,32.5,8.6,1);o(skin,33,5.4,6);o(0xffffff,39,7,.6);k.shape(onion,0x9db7c4,m.x,39.6,m.z,6.4,8,6.4);k.box(0xd6a63a,m.x,48.4,m.z,.2,2.4,.2);
  for(let i=0;i<8;i++){const a=i*pi/4,f=wall(m.x+2.96*Math.sin(a),m.z+2.96*Math.cos(a),a,2.6);row(k,f,1,8,1.3,21,{geo:lancet,color:lattice});row(k,wall(m.x+2.5*Math.sin(a),m.z+2.5*Math.cos(a),a,2),1,33.8,1.1,4.2,{geo:lancet,color:0x4c6673});}
  trees(k,side(p.path,p,200),5,10,9,8);
}

// Bogor town hall, drawn from government.js: the entrance looks along local x.
export function townHall(k){
  const trim=0xffffff,roof=0x7d5140,win=0x5f747c;
  for(const [x,z,w,d] of [[0,0,34,30],[-3,0,38,12]])mass(k,rect(x,z,w,d),0,6.4,{style:'plain',wall:white,roof:0xb7afa2,parapet:0});
  walls(rect(0,0,34,30),(a,b,len,x,z,yaw)=>{const f=wall(x,z,yaw,len);row(k,f,k.detail?7:3,1.2,k.detail?1.7:5,3.6,{color:win,trim,step:len/(k.detail?7.4:3.3)});k.frame(x,z,yaw)(trim,0,6.1,.2,len+.5,.6,.7);k.frame(x,z,yaw)(0x9a9890,0,.4,.1,len+.2,.8,.3);});
  hipped(k,0,0,34,30,6.6,1,roof,{over:1.4,cut:.12});hipped(k,0,0,31,27,7.5,5,0x74493a,{over:.6});
  const f=wall(17,0,pi/2,30),g=k.frame(17,0,pi/2);
  g(trim,0,5.8,2.6,15,1.2,6);pediment(k,f,6.4,15.4,3.2,5.8,5.6,{color:trim,roof:0x74493a});columns(k,f,6,2.7,.6,4.7,.45,{out:4.9});g(0xd5d2c8,0,.3,2.8,15.4,.6,6);glow(k,f)(0,2.8,.25,11,4,.2);
  crest(k,f,7.4,5.75,.55);sign(k,f,'BALAI KOTA BOGOR',5.8,.95,'#4b4336',5.75);
  k.box(0xe2ddd0,-19.5,2.8,0,5,5.6,11);hipped(k,-19.5,0,5,11,5.6,1.6,roof,{over:.5});
  k.shape(post,0xdadcda,22.4,5.6,9,.2,11,.2);k.box(0xd5222a,22.4,10.6,10,.08,.7,1.9);k.box(white,22.4,9.9,10,.08,.7,1.9);
}

function ipb(k,p){
  // Dark stone walls below a white window band, brown tiled roofs, pale framed entrances.
  const stone=0x3a3b40,roof=0x6d4636,cream=0xd9cba6;
  const bars=[[-13,45.5,64,17,1],[43.5,31.5,71,21,1],[-16.5,-10,13,88],[-48,-5,12,98],[-67,38,24,12],[-67,14,23,12],[-67,-20,22,11],[-66,-44,24,14]];
  for(const [x,z,w,d,main] of bars){
    const path=rect(x,z,w,d),h=main?9:7.6;
    mass(k,path,0,h,{style:'plain',wall:stone,roof:0x8d8478,parapet:0});
    walls(path,(a,b,len,x1,z1,yaw)=>{
      const f=wall(x1,z1,yaw,len),g=k.frame(x1,z1,yaw);
      g(0xf1ede2,0,h-2.1,.12,len+.2,3.2,.3);g(0xf1ede2,0,h*.5,.16,len+.3,.35,.4);
      const n=Math.round(len/(k.detail?2.9:9));if(!n)return;row(k,f,n,h-3.3,k.detail?1.9:7,2.1,{color:0x46565e,out:.2});if(k.detail)row(k,f,n,1.3,1.6,2,{color:0x6d7f86});
    });
    hipped(k,x,z,w,d,h,main?5:4.4,roof,{over:1.5});
  }
  // Entrance towers: black stone, tall pale frame and a flat brown hipped cap.
  for(const u of [-37,11]){
    k.box(0x2c2d31,u,5.8,55,13,11.6,7);hipped(k,u,55,13,7,11.6,2.8,roof,{over:1.4});
    const f=wall(u,58.5,0,13),g=k.frame(u,58.5,0);
    g(cream,0,5,.3,5.6,10,.6);g(0x3f4b50,0,4.8,.5,3.4,9.2,.5);if(k.detail)for(let i=1;i<6;i++)g(cream,0,i*1.6,.85,3.4,.25,.2);
    g(0xf1ede2,0,10.4,.2,13.2,.5,.4);
  }
  sign(k,wall(-13,54,0,60),'IPB UNIVERSITY',6.1,1.7,'#23447e',.7);
  for(const s of [0,1,2,3,4,5])k.tree(-52+s*15+(s>2?6:0),66,8+s%2);
}

function sicc(k,p){
  // Flared oval bowl of rough stone on a grass mound, with a pergola of white fins to the east.
  const {w,d}=p,ring=(a,r,y)=>[w/2*r*Math.cos(a),y,d/2*r*Math.sin(a)],n=k.detail?72:28,stone=[0x8f8472,0x9d917d,0x867b6b,0xa89b86];
  k.shape(mound,0x6f9550,0,2.6,0,w+16,5.2,d+16);
  for(let j=0,m=k.detail?6:2;j<m;j++)for(let i=0;i<n;i++){
    const a=i/n*2*pi,b=(i+1)/n*2*pi,r=y=>.9+.1*Math.max(0,(y-4)/17),y0=4+17*j/m,y1=4+17*(j+1)/m;
    facet(k,stone[(i*7+j*3+(i*i+j)%5)%4],[ring(a,r(y0),y0),ring(b,r(y0),y0),ring(b,r(y1),y1),ring(a,r(y1),y1)],[Math.cos((a+b)/2),0,Math.sin((a+b)/2)]);
  }
  k.shape(drum,0x6f6a60,0,21.1,0,w,.5,d);k.shape(drum,0xc9beaa,0,21.6,0,w*.92,1,d*.92);k.shape(dome,0xd3c8b4,0,21.9,0,w*.91,3.4,d*.91);
  if(k.detail)for(let i=0;i<40;i++){const a=i/40*2*pi,q=ring(a,.96,21.9);k.box(0x8d897f,q[0],q[1],q[2],2,1,2);}
  // Fins radiate from the glazed foyer, crossed by curved rails.
  for(let i=0;i<9;i++){const a=.62+i*.235,c=ring(a,.98,0),o=[c[0]*1.02+22*Math.cos(a)*.72,0,c[2]+22*Math.sin(a)];k.beam(0xf0eee6,[c[0],10.5,c[2]],[o[0],8.6,o[2]],.6);k.beam(0xdedbd1,[o[0],0,o[2]],[o[0],8.8,o[2]],.45);}
  for(let j=0;j<(k.detail?6:3);j++)for(let i=0;i<8;i++){const t=(j+1)/(k.detail?7:4),q=i=>{const a=.62+i*.235,c=ring(a,.98,0);return [c[0]+(c[0]*.02+22*Math.cos(a)*.72)*t,10.5-1.9*t+.7,c[2]+22*Math.sin(a)*t];};k.beam(0xe8e6de,q(i),q(i+1),.28);}
  for(let i=0;i<6;i++){const a=.95+i*.25,q=ring(a,.955,0),yaw=Math.atan2(q[0]/(w*w),q[2]/(d*d));glow(k,{x:q[0],z:q[2],yaw})(0,6.4,.4,11.5,8,1);if(k.detail)for(let j=-3;j<=3;j++)k.frame(q[0],q[2],yaw)(0xc9ced0,j*1.6,6.4,1,.16,8,.2);}
  // Letters follow the curve of the bowl, one by one.
  const name=k.detail?'SENTUL INTERNATIONAL CONVENTION CENTER':'';
  let turn=pi/2+(name.length-1)/2*.034;
  for(const c of name){const e=ring(turn,.98,0),yaw=Math.atan2(e[0]/(w*w),e[2]/(d*d));if(c!==' ')wordmark(k,c,e[0]+Math.sin(yaw),15,e[2]+Math.cos(yaw),3.2,yaw,'#ffffff');turn-=.034;}
  // Office tower with an almond plan behind curved glass screens.
  const t=p.parts.sicc_tower,s=spot(p,1458.8,41866.5,-.4526);
  mass(k,t,0,62,{style:'curtain',glass:0x5d8494,trim:0xbccad0,floor:3.65,bay:3,roof:0xa8a496,parapet:0});glaze(k,grow(t,.15),0,62,0x64899a,3.65,3);
  for(let y=4;y<62;y+=k.detail?7.3:29)mass(k,grow(t,.7),y,y+.6,{style:'plain',wall:0xe4e8e8,roof:0xe4e8e8,parapet:0});
  walls(t,(a,b,len,x,z,yaw)=>{if(len>9)k.frame(x,z,yaw)(0xb9cdd4,0,63.6,.3,len+.6,4,.5);});
  k.frame(s.x,s.z,s.yaw)(0x8e9291,0,63.4,0,14,2.8,8);k.frame(s.x,s.z,s.yaw)(0xeeece4,2,4.6,-13,16,.7,7);for(const u of [-5,9])k.frame(s.x,s.z,s.yaw)(0xd6d9d6,u,2.3,-15.6,.6,4.6,.6);
}

function aeon(k,p){
  // Mall of grey and white panels with the magenta AEON corner, four slab towers behind.
  const magenta=0xc4137c,grey=0x565d66,panel=0xdcdfe0,h=23;
  mass(k,p.path,0,h,{style:'plain',wall:0xb5babd,roof:0xaaa497,parapet:1.2});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<4)return;const f=k.frame(x,z,yaw),south=z>20,n=Math.max(1,Math.round(len/(k.detail?6:16)));
    f(0x3d4a52,0,2.8,.1,len,5,.3);f(0xf1f1ee,0,5.8,1.2,len+.2,.7,2.8);
    if(x<-20||!south)for(let j=0;j<(k.detail?4:2);j++)for(let i=0;i<n;i++){const r=(i*5+j*3+(i*j)%4)%5;f([grey,panel,0x7c848c,panel,0x6a727a][r],((i+.5)/n-.5)*len,k.detail?8.4+j*4:10.5+j*8,.16,len/n-.25,k.detail?3.8:7.6,.3);}
    else{glazeBand(k,{x:at({x,z,yaw},0,.15)[0],z:at({x,z,yaw},0,.15)[1],yaw,len:len-.4},6.5,19.5,0x7fa3b0,2,1);if(k.detail)for(let i=0;i<=n;i++)f(0xeef0ee,(i/n-.5)*len,13,.4,.3,13,.3);f(0xf1f1ee,0,20.4,1,len+.4,1.6,2.2);}
  });
  // AEON corner on the southwest.
  k.box(magenta,-152,14.6,33.4,28,21.6,13);k.box(magenta,-163.4,14.6,14,6.4,21.6,50);
  wordmark(k,'ÆON',-151,20,40.15,6.4,0,'#ffffff');wordmark(k,'ÆON',-166.85,20,30,6.4,-pi/2,'#ffffff');
  mass(k,rect(-120,11,86,54),h,26.5,{style:'plain',wall:panel,roof:0xd9ccb2,parapet:.9});
  // Turned cinema block with its white rim.
  const c={x:18,z:37,yaw:pi/4+.35},cinema=slab(c,38,38);
  mass(k,cinema,4,30,{style:'plain',wall:0x383d44,roof:0x4a4f55,parapet:0});mass(k,grow(cinema,.9),29,31.4,{style:'plain',wall:0xf3f3f0,roof:0x5a5e62,parapet:0});
  for(let i=0;i<4;i++){const a=c.yaw+i*pi/2,x=c.x+19*Math.sin(a),z=c.z+19*Math.cos(a),f=k.frame(x,z,a),lit=k.frame(x,z,a,true);if(k.detail)for(let j=-9;j<=9;j++)lit(0xbcd0ea,j*1.8,15,.2,.35,9,.3);glow(k,{x,z,yaw:a})(0,6.5,.2,34,4.6,.3);}
  { const a=c.yaw,f=wall(c.x+19*Math.sin(a),c.z+19*Math.cos(a),a);sign(k,f,'XXI',24.6,5,'#f6cf2f',.5);const b=c.yaw-pi/2,g=wall(c.x+19*Math.sin(b),c.z+19*Math.cos(b),b);sign(k,g,'AEON MALL',24.6,3.8,'#ffffff',.5); }
  // White shells over the lobby and the oval skylight.
  k.shape(dome,0xfafaf7,24,h+4,8,26,9,15,.4);k.shape(dome,0xf3f3ef,-20,h+1,3,90,4,9,.08);
  k.shape(drum,0xf3f1ea,103,h+1.4,-1,31,2,25);k.shape(drum,0x5c7680,103,h+2.1,-1,26,1.4,20);
  k.shape(drum,0x6f9550,142,h+.8,8,22,.6,24);
  // Apartment slabs over the northern edge.
  for(const [u,w,top] of [[-153,66,112],[-73,58,104],[6,58,104],[89,58,104]]){
    const path=rect(u,-64,w,25);
    mass(k,path,h,top,{style:'plain',wall:0xe9e7e1,roof:0xb7b4aa,parapet:0});
    walls(path,(a,b,len,x,z,yaw)=>{
      const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw),n=Math.round(len/(k.detail?8.2:16)),gap=len/n,lines=k.detail?Math.floor((top-h-6)/6.6):5,tall=(top-h-4)/lines;
      for(let i=0;i<n;i++){const [a,b]=at(f,(i+.5)*gap-len/2,.1);glazeBand(k,{x:a,z:b,yaw,len:gap*.62},h,top-4,i%2?0x8e979d:0x6a757d,1,2,lines*2);}
      for(let j=0;j<lines;j++){g(0xf3f1eb,0,h+3+j*tall,.24,len+.3,k.detail?1.1:2,.4);if(k.detail)g(0xf3f1eb,0,h+3+(j+.5)*tall,.24,len+.3,.9,.4);}
      g(0xffffff,0,top+1,.1,len+.2,5,.6);
    });
    k.box(0x8f979b,u,top+2.4,-64,w*.4,4,10);
  }
  trees(k,{x:-60,z:56,yaw:0},7,14,0,7);
}

function bellanova(k,p){
  // Country mall: two cream towers beside an arched green glass front.
  const cream=0xeee4cd,roof=0x7c4a3a,h=11;
  mass(k,p.path,0,h,{style:'plain',wall:cream,roof:0x9b9a90,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw);if(len<8)return;
    g(0xb9a684,0,.8,.1,len,1.6,.3);g(0xcbb68f,0,h-.3,.3,len+.4,.6,.8);
    row(k,f,Math.round(len/(k.detail?6.5:17)),1.8,k.detail?3.4:9,5.4,{geo:round,color:0x5a7478,trim:0xfaf4e4,step:len/Math.round(len/(k.detail?6.5:17))*.98});
  });
  // Roof deck: football pitch, long shed and small tiled roofs.
  k.box(0x3f8f4a,4,h+.5,8,34,.5,52);if(k.detail){for(let i=0;i<5;i++)k.box(0x4fa259,4,h+.85,-12+i*10,34,.1,5);for(const s of [-1,1])k.box(white,4+s*15.6,h+1,8,.3,.1,46);k.box(white,4,h+1,8,31,.1,.3);for(const s of [-1,1]){k.box(0xe9e9e4,4,h+3.4,8+s*24,6,.2,.2);for(const e of [-1,1])k.box(0xe9e9e4,4+e*3,h+2,8+s*24,.2,2.8,.2);}}
  mass(k,rect(-44,-32,24,56),h,16,{style:'plain',wall:0xe6e3da,roof:0xc9c7bd,parapet:0});k.shape(gable,0xd1cfc4,-44,16,-32,58,3.6,26,pi/2);
  mass(k,rect(-15,-36,24,44),h,13.4,{style:'plain',wall:0xe1d7c0,roof,parapet:0});hipped(k,-15,-36,24,44,13.4,3.4,roof,{over:.8});
  mass(k,rect(-38,54,80,16),h,14,{style:'plain',wall:0xe1d7c0,roof:0xbcb7aa,parapet:0});k.shape(gable,0xc4c0b4,-38,14,54,82,2.6,18);
  // Entrance towards the boulevard.
  const f=wall(-24,-75,pi,46),g=k.frame(f.x,f.z,pi);
  k.shape(round,0xf3ead5,-24,0,-77.4,37,21,3);k.m.shape(round,0x2f8a68,-24,1,-78,34,19,1.2,0,false,6);
  if(k.detail){for(let i=-5;i<=5;i++)g(0xbfe0d0,i*3,(18-Math.abs(i)*Math.abs(i)*.17)/2+1,3.2,.22,17-i*i*.17,.2);for(const y of [7,10,13])g(0xbfe0d0,0,y,3.2,32,.22,.2);}
  for(const s of [-1,1]){
    const [x,z]=at(f,s*23,1.4),t=k.frame(x,z,pi);
    t(cream,0,11,0,9.4,22,9.4);t(0xb8a27b,0,2.5,0,9.8,5,9.8);t(0xfaf4e4,0,15.4,0,10,.6,10);t(0xfaf4e4,0,22,0,10.4,.8,10.4);hipped(k,x,z,9.4,9.4,22.4,4.6,roof,{over:1});
    for(let i=0;i<4;i++)row(k,wall(x+4.7*Math.sin(i*pi/2),z+4.7*Math.cos(i*pi/2),i*pi/2,9),2,16.8,1.7,3.8,{geo:round,color:0x4b5f66,trim:0xfaf4e4,step:3.6});
  }
  g(0xe8ebe8,0,6.4,9,38,.5,12);g(0x9db0ad,0,6.8,9,37,.3,11);for(const u of [-17,-6,6,17])g(0xf4f3ee,u,3.2,14,.7,6.4,.7);
  sign(k,f,'BELLANOVA',12.6,4.2,'#ffffff',3.7);sign(k,f,'COUNTRY MALL',8.9,1.7,'#ffffff',3.7);
  // White belvedere on the southern corner.
  k.box(0xf6f3ea,70,9,50,13,18,13);k.box(0xffffff,70,18.2,50,14,.6,14);k.shape(octagon,0xf6f3ea,70,20.4,50,7,4.4,7);k.shape(dome,0xe9e6dc,70,22.6,50,7.6,4,7.6);
  trees(k,f,6,14,24,8);
}

function azzikra(k,p){
  // Deep red skirts of tile around a white terrace, five domes and a tall white minaret.
  const skin=0xf7f6f1,roof=0xb4573f,shade=0x5d7772;
  mass(k,grow(p.path,-4.4),0,7,{style:'plain',wall:skin,roof:0xb7ada0,parapet:0});
  walls(grow(p.path,-4.4),(a,b,len,x,z,yaw)=>row(k,wall(x,z,yaw,len),k.detail?9:4,.8,k.detail?3:6,5,{geo:round,color:shade,trim:0xffffff,step:len/(k.detail?9.5:4.2)}));
  walls(grow(p.path,-.8),(a,b,len,x,z,yaw)=>{for(let i=0,n=k.detail?10:4;i<=n;i++)k.frame(x,z,yaw)(skin,(i/n-.5)*(len-1),3,-.3,.7,6,.7);});
  hipped(k,0,0,53,53,6.2,7,roof,{over:.8,cut:.4,eave:0xf1eee4});
  for(const [key,yaw] of [['azzikra_north',0],['azzikra_east',0],['azzikra_west',0],['azzikra_south',0]]){
    const c=p.parts[key].reduce((s,q)=>[s[0]+q.x/4,s[1]+q.y/4],[0,0]),[w,d]=key.endsWith('east')||key.endsWith('south')?[29,19]:[21,19];
    mass(k,grow(p.parts[key],-2),0,5,{style:'plain',wall:skin,roof:0xb7ada0,parapet:0});hipped(k,c[0],c[1],w,d,5.2,6,0xa94f39,{yaw,over:.4,eave:0xf1eee4});
    for(const s of [-1,1])row(k,wall(c[0],c[1]+s*(d/2-2),s>0?0:pi,w-4),4,1,2.2,3.2,{geo:round,color:shade,step:(w-4)/4.4});
  }
  // Terrace with its drum, white tent roof and domes.
  k.box(skin,0,14.6,0,34,3,33);if(k.detail)for(const s of [-1,1]){k.box(0xffffff,0,16.4,s*16.4,34.4,.7,.5);k.box(0xffffff,s*16.9,16.4,0,.5,.7,33);}
  k.box(skin,0,17.6,0,21,3.6,21);for(let i=0;i<4;i++)row(k,wall(10.5*Math.sin(i*pi/2),10.5*Math.cos(i*pi/2),i*pi/2,21),6,16.4,1.8,2.2,{geo:round,color:shade,step:3.2});
  hipped(k,0,0,21,21,19.6,4,0xf3f2ec,{over:.8,cut:.55,eave:0xffffff});k.shape(octagon,skin,0,24.4,0,9.4,2.4,9.4);k.shape(onion,0xfcfcf9,0,25.4,0,10.6,8.2,10.6);k.box(0xd6a63a,0,34,0,.2,2,.2);
  for(let i=0;i<4;i++){const a=i*pi/2,x=13.4*Math.sin(a),z=13.4*Math.cos(a);k.box(skin,x,17.6,z,6.6,3.4,6.6);k.box(0xffffff,x,19.4,z,7.2,.4,7.2);k.shape(onion,0xfcfcf9,x,19.5,z,5.2,4.6,5.2);}
  sign(k,wall(17,0,pi/2),'AZ-ZIKRA',14.8,1.9,'#2f7f56',.15);sign(k,wall(0,16.5,0),'AZ-ZIKRA',14.8,1.9,'#2f7f56',.15);
  // Entrance terrace with two tent canopies.
  k.box(0xd9d2c4,30,.5,3,9,1,34);
  for(const [x,z] of [[911.5,41522],[907,41533]]){const s=spot(p,x,z,-.405);k.shape(spire,0xfbfaf5,s.x,7,s.z,10,3.6,10);for(const [u,v] of [[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6]])k.box(0xe2e3df,s.x+u,2.7,s.z+v,.3,5.4,.3);}
  const m=spot(p,901.9,41559.1),o=(c,y,w,h)=>k.shape(octagon,c,m.x,y+h/2,m.z,w,h,w);
  o(skin,0,8.4,7);k.shape(taper,skin,m.x,10,m.z,8.4,6,8.4);o(skin,13,4.6,21);o(0xffffff,20,5.2,.6);o(0xffffff,27,5.2,.6);k.shape(taper,skin,m.x,35.4,m.z,8,-3,8);o(0xffffff,36.9,8.2,1.1);
  k.box(0x7f9698,m.x,40,m.z,3.6,4.4,3.6);for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]])k.box(0xffffff,m.x+u*2.2,40,m.z+v*2.2,.7,4.6,.7);k.box(0xffffff,m.x,42.6,m.z,6.6,.7,6.6);k.shape(spire,0xfcfcf9,m.x,43.9,m.z,6.2,2,6.2);k.shape(spire,0xfcfcf9,m.x,48.6,m.z,4.2,9.4,4.2);k.box(0xb9bfc1,m.x,54.4,m.z,.2,3,.2);
  trees(k,{x:-34,z:4,yaw:pi/2},5,10,0,9);
}

function keboen(k,p){
  // Long white mall whose metal panels wrap the corner on Jalan Pajajaran.
  const panel=0xdfe2e2,glass=0x557885,h=21;
  const path=softened(p.path,9);
  mass(k,path,0,5.6,{style:'curtain',glass:0x3f5a62,trim:0x9aa4a6,floor:5.6,bay:4,roof:0xb0b2ae});
  mass(k,grow(path,1.7),5.6,8.4,{style:'plain',wall:0xc9cecf,roof:0xb9bdbd,parapet:0});
  mass(k,path,8.4,h,{style:'plain',wall:panel,roof:0x9fa2a0,parapet:1.2});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),front=x<-96||z<-10&&x<20;
    if(front||len<8){glazeBand(k,wall(x,z,yaw,len),8.6,12.4,glass);if(k.detail)f(0xf4f5f4,0,10.5,.35,len,.16,.2);}
    f(0xf4f5f4,0,h-.2,.25,len+.3,.9,.6);
    if(len>8&&k.detail)for(let i=1;i<len/7;i++){f(0xb9bfc0,i*7-len/2,16.4,.08,.18,7.4,.16);if(!front)f(0x6d868f,(i-.5)*7-len/2,14,.12,3.4,1.4,.2);}
    if(len>60)for(let i=0;i<4;i++)f([0xb23a34,0x3f8f5c,0xe0a43a,0x2f6c9c][i],(i-1.5)*len*.2+len*.08,15.8,.3,9,5,.3);
  });
  // Roof: pale sheds, helipad above the entrance and the court beside the ramp.
  for(const [x,z,w,d,c] of [[-3310,45806,36,30,0xb9aca0],[-3255,45790,62,30,0xc3b8ab]]){const s=spot(p,x,z);mass(k,slab(s,w,d),h,24,{style:'plain',wall:0xd9d9d3,roof:c,parapet:0});k.shape(gable,c,s.x,24,s.z,w,1.6,d,s.yaw);}
  k.shape(drum,0x5f7f55,-101,h+.5,2,18,.5,18);k.shape(drum,0xe6e4da,-101,h+.8,2,14,.3,14);if(k.detail){k.box(0x4d6a45,-103,h+1.05,2,1,.1,7);k.box(0x4d6a45,-99,h+1.05,2,1,.1,7);k.box(0x4d6a45,-101,h+1.05,2,4,.1,1);}
  k.box(0x3f78a8,86,h+.5,3,18,.4,28);
  for(let i=0;i<9;i++){const a=-pi/2+i*pi/8;k.frame(104+15*Math.cos(a),-1+14*Math.sin(a),-a+pi/2)(0xf1f2f0,0,h+1.8,0,6.2,3.6,1);}
  const f=wall(-120,0,-pi/2,30);
  k.frame(f.x,f.z,f.yaw)(0xeef0ef,0,17,.5,31,8.4,1.2);
  sign(k,f,'LIPPO PLAZA',18.4,3.6,'#6b7478',1.4);sign(k,f,'KEBOEN RAYA BOGOR',15,2,'#6b7478',1.4);
  sign(k,side(p.path,p,12),'LIPPO PLAZA KEBOEN RAYA',17.6,2.6,'#6b7478',.7,80);
  trees(k,f,4,8,10,8);
}
const softened=(path,r)=>{const out=[];path.forEach((b,i)=>{const a=path[(i+path.length-1)%path.length],c=path[(i+1)%path.length],s=Math.min(r,a.distanceTo(b)*.45,b.distanceTo(c)*.45);if(s<3){out.push(b);return;}for(let j=0;j<=3;j++){const t=j/3,p=b.clone().lerp(a,s/a.distanceTo(b)),q=b.clone().lerp(c,s/b.distanceTo(c));out.push(p.lerp(b,t).lerp(b.clone().lerp(q,t),t));}});return out;};
// A lit window band standing just off a wall.
function glazeBand(k,f,y0,y1,color,style=1,bays=Math.max(1,Math.round(f.len/3)),rows=1){
  const [a,b]=at(f,f.len/2,.16),[c,d]=at(f,-f.len/2,.16),m=k.m,i=m.next;
  m.c.setHex(color);m.vertex(c,y0,d,0,0,style);m.vertex(a,y0,b,bays,0,style);m.vertex(a,y1,b,bays,rows,style);m.vertex(c,y1,d,0,rows,style);m.indices.push(i,i+1,i+2,i,i+2,i+3);
}

function tradeMall(k,p){
  // Triangular block on the Juanda junction with a round car ramp, after satellite imagery.
  const cream=0xe6d5b2,rust=0xb9603f,h=20;
  mass(k,p.path,0,h,{style:'plain',wall:cream,roof:0xb7aa94,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);f(0x4c5a60,0,2.6,.1,len,4.6,.3);f(rust,0,5.6,.6,len+.4,1,1.6);f(rust,0,h-.6,.3,len+.3,1.2,.8);
    if(len<10)return;for(let j=0;j<3;j++)glazeBand(k,{x:at({x,z,yaw},0,.1)[0],z:at({x,z,yaw},0,.1)[1],yaw,len:len*.86},7.6+j*3.7,9.2+j*3.7,0x5f7d88);
    if(k.detail)for(let i=0;i<=len/8;i++)f(0xd2bd94,i*8-len/2,12.4,.3,1,12.6,.7);
  });
  mass(k,rect(-50,22,54,48),h,26,{style:'plain',wall:0xe3d9c4,roof:0xb9b3a8,parapet:1});k.shape(gable,0xbeb8ad,-50,26,22,54,2.4,46);
  // Helical ramp around an open core.
  for(let i=0;i<5;i++){k.shape(drum,i%2?0xcdbd9c:0xd9caaa,-63,3+i*4.6,-33,30,1.5,30);k.shape(drum,0x5c5a55,-63,1.4+i*4.6,-33,27,2.4,27);}
  k.shape(drum,0xc9bb9d,-63,24.6,-33,30,1.4,30);k.shape(drum,0x3f4143,-63,25.4,-33,11,.3,11);
  if(k.detail)for(let i=0;i<20;i++){const a=i*pi/10;k.box(0xe9dfc9,-63+14.6*Math.cos(a),13,-33+14.6*Math.sin(a),.8,24,.8);}
  // Curved screen above the northeastern corner.
  for(let i=0;i<9;i++){const a=-1.15+i*.3;k.frame(56+22*Math.cos(a),17+25*Math.sin(a),-a+pi/2)(i%2?0xf2ead8:0xe9ddc4,0,h+2.6,0,7,5,1);}
  for(const [x,z,w,d,c] of [[-5,2,18,9,0x7fa8b0],[-12,-14,10,18,0x5f86a8],[28,14,12,6,0x9aa39f]]){k.box(0xd9d2c2,x,h+1.4,z,w+1.4,2.4,d+1.4);k.box(c,x,h+2.8,z,w,.5,d);}
  const f=side(p.path,p,60);sign(k,wall(80,14,pi/2),'BTM',14.6,6,'#c03a2c',1.6);
  const s=side(p.path,p,133);sign(k,s,'BOGOR TRADE MALL',h-3.4,3,'#c03a2c',.7,12);const w=side(p.path,p,313);sign(k,w,'BOGOR TRADE MALL',h-3.4,2.6,'#c03a2c',.7);
}

function pakuan(k,p){
  // Two white teaching blocks tied by green raking struts and yellow panels.
  const green=0x1f9a63,yellow=0xf0bf2f,h=16;
  for(const [z,d] of [[-3.8,15],[10.6,13.6]]){
    const path=rect(0,z,87,d);
    mass(k,path,0,h,{style:'plain',wall:0xf3f4f0,roof:0xd3d6d3,parapet:0});k.shape(gable,z<0?0xb3b8b8:0xe3e5e2,0,h,z,88.6,2.2,d+1.4);
  }
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<14)return;const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw);
    for(let j=0;j<4;j++){row(k,f,Math.round(len/(k.detail?3.4:12)),1+j*3.9,k.detail?2.6:10,2.1,{color:0x4d7280,out:.12});g(0xffffff,0,j*3.9+3.9,.9,len,.6,2);if(k.detail)g(0xaeb8b8,0,j*3.9+.9,1.7,len,.12,.12);}
  });
  for(const [s,z] of [[pi,-11.8],[0,17.5]]){
    const f=wall(0,z,s,87),g=k.frame(0,z,s);
    for(const u of [-31,-8,15,34]){
      for(const e of [-1,1]){const p0=at(f,u+e*.6,3.4),p1=at(f,u+e*4.6,2.2);k.beam(green,[p0[0],0,p0[1]],[p1[0],h-1,p1[1]],.42);}
      g(green,u,h-.6,1.8,11,1.4,2.6);
    }
  }
  // Main front with tall coloured fins and a black gabled porch.
  const f=wall(-2,-11.8,pi,87),g=k.frame(-2,-11.8,pi);
  for(const [u,c] of [[-9,green],[-5.4,0x6a7078],[-1.8,yellow],[1.8,green],[5.4,0x6a7078],[9,yellow]])g(c,u,9.8,2.6,3.5,15.6,1);
  g(0xffffff,0,h+1.8,2.8,24,1.2,1.6);g(0xd6a63a,0,h-1.4,3.3,1.6,1.6,.2);
  sign(k,f,'UNIVERSITAS PAKUAN',h+1.8,1.3,'#1f7a4c',3.75);
  g(0x3b3f42,0,2,6.6,7,4,6);const c=at(f,0,6.8);k.shape(gable,0x25282b,c[0],4,c[1],8,5.4,9.4,pi/2);const q=at(f,0,10.95);k.shape(gable,green,q[0],4.4,q[1],.2,3.6,5.6,pi/2);
  trees(k,f,8,10,14,7);
}

function krbGate(k,p){
  // Stone pavilion under crossed red gables at the head of the steps, white gate piers beside it.
  const stone=0xa9aaa6,trim=0xe9e7df,red=0xa8432f;
  mass(k,grow(p.path,2),0,2,{style:'plain',wall:0x8f918d,roof:0xc4c1b6,parapet:.8});
  mass(k,p.path,2,7.2,{style:'plain',wall:stone,roof:0xb9b6ab,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{const g=k.frame(x,z,yaw);g(trim,0,7,.2,len+.5,.6,.7);if(len>8)row(k,wall(x,z,yaw,len),3,2.4,2,3.8,{geo:round,color:0x4a4f4f,trim,step:3.4});else if(len>4)row(k,wall(x,z,yaw,len),1,2.8,1.6,3,{geo:round,color:0x4a4f4f,trim});});
  pitched(k,0,0,20.4,14.6,7.2,4,red,pi/2);pitched(k,0,0,21.6,11,7.2,3.2,red);
  for(const s of [-1,1]){k.shape(gable,trim,0,7.3,s*9.4,.4,3.5,13,pi/2);k.shape(gable,trim,s*10,7.3,0,.4,2.8,9.6);}
  const f=wall(0,8.9,0,13);
  columns(k,f,4,3.8,2,5,.42,{color:trim,out:2.2});k.box(trim,0,7,10.6,13.6,.7,3.4);wordmark(k,'KEBUN RAYA',0,8.4,18.6-8.95,1.05,0,'#4d5450');
  steps(k,wall(0,12,0),9,7,2,.2,.6);
  // Curved balustrade of the forecourt.
  for(let i=0;i<(k.detail?20:8);i++){const n=k.detail?20:8,a=.42+(i+.5)/n*(pi-.84),x=20*Math.cos(a),z=2+16*Math.sin(a);if(Math.abs(x)<4)continue;k.frame(x,z,Math.atan2(Math.cos(a)*16,Math.sin(a)*20))(trim,0,.9,0,50/n*.95,1.5,.5);}
  // Piers with black Ganesha reliefs and stone urns.
  for(const [x,z] of [[-4050,46598],[-4042,46591.5]]){
    const s=spot(p,x,z,-.7),g=k.frame(s.x,s.z,s.yaw);
    g(trim,0,.5,0,3,1,3);g(white,0,3,0,2.4,5,2.4);g(trim,0,5.7,0,3,.5,3);g(trim,0,6.1,0,2.3,.4,2.3);k.shape(drum,trim,s.x,6.7,s.z,.7,.9,.7);k.shape(ball,trim,s.x,7.7,s.z,1.7,1.5,1.7);
    for(const yaw of [s.yaw,s.yaw+pi])row(k,wall(s.x+1.2*Math.sin(yaw),s.z+1.2*Math.cos(yaw),yaw,2),1,1.2,1.4,3.6,{geo:round,color:0x2a2826,trim:0xffffff,out:.02});
  }
  for(const [u,v] of [[-15,-4],[15,-3],[16,8],[-13,-11],[13,-11]])k.tree(u,v,9);
}

const bog='Bogor';
// Keep trees off the roofs of several wings.
const clear=(plan,keys,r)=>{const paths=keys.map(key=>grow(placed(key,plan),r));return (u,v)=>paths.some(path=>within(path,u,v));};
// Rows as in bumn/index.js, with the kind and menu group of each place.
export const rows=[
  {id:'botani',group:bog,name:'Botani Square',kind:'mall',h:48,pad:30,draw:botani,view:{zoom:270,bearing:-28,pitch:34}},
  {id:'krbGate',group:bog,name:'Gerbang Utama Kebun Raya Bogor',kind:'culture',h:12,pad:22,keep:(u,v)=>Math.abs(u)<27&&v>-14,draw:krbGate,view:{zoom:78,bearing:22,pitch:28}},
  {id:'lawang',plan:'salapanGate',group:'Wisata dan museum',name:'Lawang Salapan · Bogor',kind:'culture',h:14,pad:16,keep:(u,v)=>v<5&&v>-34,draw:salapan,view:{zoom:84,bearing:61,pitch:34}},
  {id:'zoologi',group:bog,name:'Museum Zoologi Bogor',kind:'culture',h:11,pad:16,draw:zoologi,view:{zoom:96,bearing:62,pitch:36}},
  {id:'iknTanah',group:bog,name:'Museum Tanah dan Pertanian · Bogor',kind:'culture',h:14,draw:soil,view:{zoom:78,bearing:-158,pitch:24}},
  {id:'museumPeta',group:bog,name:'Museum Pembela Tanah Air · PETA Bogor',kind:'culture',h:14,pad:22,draw:peta,view:{zoom:110,bearing:72,pitch:24}},
  {id:'salakHeritage',group:bog,name:'Hotel Salak The Heritage · Bogor',kind:'hotel',h:26,parts:['salak_wings'],keep:(u,v)=>Math.hypot(u-(7),v-(-43))<9,draw:hotelSalak,view:{zoom:135,bearing:48,pitch:28},pad:24},
  {id:'katedralBgr',group:bog,name:'Gereja Beatae Mariae Virginis (BMV) Katedral Bogor',kind:'culture',h:34.5,draw:cathedral,view:{zoom:98,bearing:-48,pitch:24}},
  {id:'zebaoth',group:bog,name:'GPIB Zebaoth · Gereja Ayam Bogor',kind:'culture',h:32,pad:26,parts:['zebaoth_wing'],draw:zebaoth,view:{zoom:92,bearing:-38,pitch:24}},
  {id:'dhanagun',group:bog,name:'Vihara Dhanagun · Surya Kencana Bogor',kind:'culture',h:12,draw:dhanagun,view:{zoom:66,bearing:180,pitch:30}},
  {id:'lawangSurken',plan:'surkenGate',group:bog,name:'Lawang Suryakancana · Bogor',kind:'culture',h:13,draw:lawangSurken,view:{zoom:44,bearing:200,pitch:16}},
  {id:'anggrek',group:'Wisata dan museum',name:'Griya Anggrek · Kebun Raya Bogor',kind:'culture',h:13,parts:['anggrek_north','anggrek_south','anggrek_hall'],pad:24,keep:clear('anggrek',['anggrek','anggrek_north','anggrek_south','anggrek_hall'],9),draw:anggrek,view:{zoom:135,bearing:-28,pitch:40}},
  {id:'stasiunBogor',group:bog,name:'Stasiun Bogor · Bangunan 1881',kind:'transit',h:15,draw:stasiun,view:{zoom:105,bearing:78,pitch:24}},
  {id:'masjidRayaBgr',group:bog,name:"Masjid Raya Al-Mi'raj · Bogor",kind:'culture',h:45,parts:['raya_porch','raya_office'],pad:22,draw:masjidRaya,view:{zoom:150,bearing:112,pitch:28}},
  {id:'agungBogor',group:bog,name:'Masjid Agung Kota Bogor',kind:'culture',h:50,pad:20,draw:masjidAgung,view:{zoom:140,bearing:62,pitch:32}},
  {id:'ipbBaranang',group:bog,name:'IPB · Kampus Baranangsiang',kind:'campus',h:16,pad:18,keep:(u,v)=>Math.hypot(u-(-1),v-(4))<6,draw:ipb,view:{zoom:190,bearing:-68,pitch:30}},
  {id:'pakuan',group:bog,name:'Universitas Pakuan',kind:'campus',h:19,plan:'pakuan_main',pad:16,draw:pakuan,view:{zoom:115,bearing:140,pitch:26}},
  {id:'btm',group:bog,name:'Bogor Trade Mall · BTM',kind:'mall',h:30,draw:tradeMall,view:{zoom:200,bearing:75,pitch:36}},
  {id:'keboen',group:bog,name:'Lippo Plaza Keboen Raya Bogor',kind:'mall',h:27,draw:keboen,view:{zoom:230,bearing:-118,pitch:30}},
  {id:'siccHall',group:bog,name:'Sentul International Convention Center · SICC',kind:'culture',h:67,pad:24,parts:['sicc_tower'],draw:sicc,view:{zoom:240,bearing:72,pitch:28}},
  {id:'aeonSentul',group:bog,name:'AEON Mall Sentul City',kind:'mall',h:118,draw:aeon,view:{zoom:420,bearing:-24,pitch:26}},
  {id:'bellanova',group:bog,name:'Bellanova Country Mall · Sentul',kind:'mall',h:28,draw:bellanova,view:{zoom:285,bearing:172,pitch:25},pad:28},
  {id:'azzikra',group:bog,name:'Masjid Az-Zikra · Sentul',kind:'culture',h:57,parts:['azzikra_north','azzikra_east','azzikra_west','azzikra_south','azzikra_minaret'],draw:azzikra,view:{zoom:150,bearing:60,pitch:30}}
];
