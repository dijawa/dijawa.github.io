import * as THREE from 'three';
import { flags, grow, mass, rect, walls, within, wordmark } from './bumn/kit.js';
import { footprints } from './district-plans.js';
import { gable } from './roofs.js';

// Landmarks of Pantai Indah Kapuk 1 and 2. Outlines are from OpenStreetMap by
// way of Overture; circles and the mosque follow satellite imagery and photos.
const ring=(x,z,r,n=24)=>[x,z,0,r*2,r*2,5,[Array.from({length:n},(_,i)=>[r*Math.cos(i/n*2*Math.PI),r*Math.sin(i/n*2*Math.PI)]).flat().map(v=>+v.toFixed(1))]];
const box=(x,z,a,w,d)=>[x,z,a,w,d,5,[[-w/2,-d/2,w/2,-d/2,w/2,d/2,-w/2,d/2]]];
export const plans={
  nice_main:[-15817.8,-13883.5,1.0406,516.4,373.8,5,[[-63.9,-164.9,-258.2,-116.4,-255.6,-60.1,-251.2,-41.8,-254.9,-40.9,-239.4,24.6,-236.0,32.8,-230.6,36.2,-221.3,36.4,-176.2,25.1,-168.2,27.1,-160.2,26.3,-152.8,23.3,-146.7,17.8,-79.6,1.0,-71.6,3.3,-63.4,2.7,-56.0,-0.8,-50.1,-6.3,-21.6,-13.5,-21.9,186.6,20.9,186.9,20.9,167.9,58.4,168.2,58.4,147.1,223.6,148.4,232.4,112.5,233.0,74.3,236.6,74.4,237.0,48.8,239.7,49.2,244.3,16.8,241.0,16.3,245.0,1.1,240.5,-0.1,258.2,-68.2,254.8,-69.1,257.4,-114.6,60.7,-166.8,64.6,-182.0,46.2,-186.9,41.7,-181.7,-44.8,-181.3,-48.5,-186.9,-68.2,-181.9]]],
  nice_a:[-15958.4,-13812.3,1.2857,203.6,121.2,5,[[-101.3,60.6,101.8,60.6,101.3,-60.6,-101.8,-60.6]]],
  nice_b:[-15822.3,-14041.2,0.7813,203.1,123.2,5,[[-101.6,-61.6,-100.7,61.6,101.6,61.6,100.7,-61.6]]],
  nice_c:[-15671.7,-13931.1,1.0331,190.8,91.2,5,[[-94.9,45.6,95.4,45.6,94.8,-45.6,-95.4,-45.6]]],
  nice_lobby:[-15570.1,-13927.6,1.0108,112.5,40.3,5,[[40.7,-1.7,35.9,-8.7,35.6,-20.1,-56.3,-18.3,-55.7,4.0,-50.9,4.0,-50.7,12.4,-12.1,11.7,37.4,20.1,52.7,20.1,56.3,-1.5]]],
  syariah_main:[-14073.6,-12754.6,-1.2556,109.3,108.7,5,[[0.4,54.4,54.2,54.4,54.7,-54.4,-54.6,-54.4,-54.7,-31.8,-52.6,-31.7,-39.3,-17.3,-20.3,-3.2,-11.9,5.5,-6.6,16.0,-5.1,30.3,-1.4,30.3,-1.4,40.8,0.5,40.8]]],
  gkt_main:[-14529.3,-14934.6,1.19,116.7,96.8,5,[[-41.9,35.6,-34.9,48.4,58.4,48.4,57.9,-48.4,-31.7,-48.4,-38.6,-38.0,-43.4,-23.6,-57.3,-24.0,-58.4,20.8,-44.4,21.2]]],
  brassey_main:[-9502.8,-10460.3,-0.8101,97.6,68.0,5,[[13.2,-24.9,-48.8,-24.4,-48.8,25.9,-30.3,25.8,-30.3,29.4,29.7,29.0,29.7,34.0,35.3,33.9,35.3,18.2,48.8,18.1,48.8,-8.7,35.4,-8.6,35.4,-28.4,30.6,-28.4,30.6,-24.2,19.5,-24.1,19.5,-34.0,13.2,-33.9]]],
  brassey_range:[-9550.8,-10609.3,-0.4784,56.4,33.7,5,[[28.2,8.2,27.8,-4.5,24.6,-16.8,9.6,-13.8,-1.9,-13.2,-13.5,-14.1,-23.9,-16.8,-28.2,-3.2,-24.6,-2.1,-25.5,0.8,-14.0,11.1,-0.2,11.6,-0.0,16.8,8.6,16.5,8.5,11.2,17.4,10.9,17.4,10.0,21.5,9.8,21.4,8.5]]],
  jingsi_hall:[-10694.0,-8174.2,-0.4124,111.8,63.7,5,[[38.6,-31.9,-55.6,-31.9,-55.9,31.9,37.9,31.5,38.3,17.2,54.7,17.7,55.9,-21.9,38.5,-22.4]]],
  jingsi_north:[-10677.4,-8232.1,-0.3728,91.6,34.1,5,[[45.8,-17.0,-45.7,-17.0,-45.8,17.0,45.7,17.0]]],
  jingsi_mid:[-10731.0,-8130.6,-0.3769,78.7,35.3,5,[[39.3,-17.7,-39.2,-17.7,-39.3,17.7,39.2,17.7]]],
  jingsi_west:[-10760.8,-8076.7,-0.3983,93.0,58.5,5,[[46.5,-29.2,-46.2,-29.2,-46.5,29.2,46.2,29.2]]],
  jingsi_south:[-10690.5,-8048.7,1.1168,63.9,50.9,5,[[32.0,25.5,31.7,-25.5,-32.0,-25.5,-24.4,0.9,-4.8,19.3,11.0,25.4]]],
  jingsi_school:[-10857.2,-8132.9,-0.4943,110.0,84.1,5,[[-54.5,-41.0,-55.0,42.0,54.5,42.0,55.0,-41.2,25.9,-41.2,25.7,6.2,16.2,6.2,16.4,-42.0,-12.5,-42.0,-12.8,6.2,-25.8,6.2,-25.5,-41.0]]],
  coast_a:[-10745.0,-8719.8,-0.5635,133.0,71.1,5,[[34.9,-35.5,4.7,-26.1,8.0,-15.3,17.3,-18.2,18.3,-14.9,13.5,-13.4,-13.0,-13.2,-17.8,-14.7,-16.7,-18.1,-7.7,-15.3,-4.2,-26.2,-34.0,-35.5,-37.5,-24.6,-28.6,-21.8,-29.7,-18.4,-38.3,-21.1,-40.9,-17.5,-45.0,-20.0,-63.0,5.5,-66.5,15.6,-49.2,28.4,-49.6,29.9,-30.4,35.5,-29.7,33.4,28.9,32.4,29.7,34.8,48.9,28.6,48.5,27.6,66.5,14.6,63.1,5.4,47.3,-16.4,46.1,-15.5,43.4,-19.2,41.4,-17.9,39.0,-21.3,30.2,-18.6,29.2,-22.0,38.2,-24.8]]],
  coast_b:[-10640.0,-8733.1,0.806,132.8,71.2,5,[[-49.4,29.9,-30.1,35.6,-29.4,33.4,29.1,32.5,29.9,34.9,49.0,28.6,48.6,27.7,66.4,14.6,62.9,5.4,46.9,-16.5,45.6,-15.5,42.9,-19.3,40.9,-17.9,38.4,-21.4,29.8,-18.6,28.7,-22.0,37.6,-24.9,34.2,-35.6,4.1,-26.1,7.6,-15.4,16.8,-18.3,17.9,-14.9,13.1,-13.4,-13.3,-13.2,-18.2,-14.7,-17.1,-18.2,-8.1,-15.3,-4.7,-26.3,-34.7,-35.6,-38.0,-24.7,-29.0,-21.9,-30.0,-18.4,-38.7,-21.1,-41.3,-17.5,-45.4,-20.0,-63.0,5.5,-66.4,15.6,-48.9,28.5]]],
  coast_liberty:[-10539.5,-8699.9,-0.0914,45.3,34.8,5,[[-20.1,-11.9,-22.7,17.4,21.8,17.4,22.7,-15.3,21.4,-15.4,21.4,-17.4,-17.4,-15.7,-17.6,-12.2]]],
  coast_eiffel:[-10514.0,-8647.3,-0.1093,46.6,41.3,5,[[23.2,19.8,23.3,-19.6,22.1,-20.6,-22.2,-20.6,-23.2,-19.6,-23.3,16.7,-22.3,20.6,22.0,20.6]]],
  asahikawa_main:[-17296.1,-13699.0,1.2191,88.5,61.0,5,[[7.0,-15.1,6.9,-30.5,-5.4,-30.5,-5.4,-15.1,-31.7,-15.1,-31.7,-30.5,-44.2,-30.5,-44.0,30.5,-31.5,30.5,-31.6,-2.5,-5.3,-2.5,-5.2,30.5,7.2,30.5,7.0,-2.5,32.3,-2.5,32.5,30.5,44.2,30.5,44.0,-30.5,32.2,-30.5,32.3,-15.1]]],
  idd_g:[-14534.4,-14661.0,-0.5038,60.1,36.3,5,[[-29.9,-18.2,-30.1,18.2,29.9,18.2,30.1,-18.2]]],
  idd_a:[-14693.0,-14776.1,1.0613,143.0,69.3,5,[[71.4,-34.7,-71.5,-34.7,-71.1,34.7,-60.1,34.7,-53.9,24.4,-54.2,-12.2,71.5,-12.1]]],
  idd_b:[-14652.5,-14767.6,1.0613,136.2,23.2,5,[[68.1,11.6,68.0,-11.6,-59.7,-11.6,-68.1,0.3,-68.0,11.6]]],
  idd_c:[-14660.8,-14583.4,1.0613,149.0,37.1,5,[[74.5,18.5,74.3,-18.5,-74.5,-18.5,-70.5,18.5]]],
  idd_d:[-14634.8,-14534.6,1.0613,48.1,38.9,5,[[23.8,-19.5,-24.0,-19.5,-23.8,19.5,24.0,19.5]]],
  idd_e:[-14591.0,-14510.6,1.0613,48.1,38.9,5,[[23.8,-19.5,-24.0,-19.5,-23.8,19.5,24.0,19.5]]],
  idd_f:[-14575.4,-14587.3,-0.5039,71.6,36.9,5,[[35.8,-18.4,-35.6,-18.4,-35.8,18.4,35.6,18.4]]],
  idd_h:[-14579.3,-14729.6,1.0613,143.4,36.9,5,[[71.5,-18.4,-71.7,-18.4,-71.5,18.4,71.7,18.4]]],
  idd_i:[-14478.0,-14718.3,1.0613,41.8,37.1,5,[[-4.9,-18.6,-20.9,-18.6,-20.7,18.6,20.9,18.6,20.7,-9.5,-4.8,-9.5]]],
  idd_j:[-14516.7,-14739.7,1.0669,41.0,38.4,5,[[20.5,-19.0,-20.5,-19.2,-20.5,19.1,-4.8,19.2,-4.8,10.1,20.5,10.3]]],
  idd_k:[-14533.3,-14514.7,1.0613,132.3,36.4,5,[[-65.9,18.2,66.1,18.2,65.9,-18.2,-66.1,-18.2]]],
  idd_l:[-14453.9,-14659.5,1.0613,156.1,36.8,5,[[78.0,18.4,77.8,-18.4,-78.0,-18.4,-77.8,18.4]]],
  idd_m:[-14661.2,-14816.7,1.0617,36.7,29.8,5,[[18.2,-14.9,-18.4,-14.9,-18.2,14.9,18.4,14.9]]],
  idd_n:[-14690.9,-14764.4,1.0609,43.1,23.7,5,[[21.4,-11.8,-21.6,-11.8,-21.4,11.8,21.6,11.8]]],
  idd_o:[-14660.9,-14680.6,-0.5039,77.0,19.5,5,[[-38.4,-9.8,-38.5,9.8,38.4,9.8,38.5,-9.8]]],
  idd_resto:[-14490.1,-14447.5,-0.5038,50.6,41.1,5,[[-25.1,-20.5,-25.3,20.5,21.2,20.5,21.3,14.3,25.1,14.3,25.3,-20.5]]],
  // Three air-supported domes: centre, rotation, length, width.
  spike_main:[-15139.7,-12746.3,0.4537,214,96,5,[[-107,-30,-60,-48,0,-30,60,-48,107,-20,107,28,60,46,0,30,-60,40,-107,26]]],
  statue_main:ring(-13854,-12606,37),
  ikhlas_main:box(-11061,-10372,-.43,46,46),
};
Object.assign(footprints,plans);

const pi=Math.PI,drum=new THREE.CylinderGeometry(.5,.5,1,32),dome=new THREE.SphereGeometry(.5,40,12,0,2*pi,0,pi/2);
const ball=new THREE.SphereGeometry(.5,14,10),cone=new THREE.ConeGeometry(.5,1,24),body=new THREE.CylinderGeometry(.36,.5,1,12);
const slab=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);

// Position of another plan in the local axes of `base`.
function seat(key,base){
  const [x,z,a,w,d]=footprints[key],[X,Z,A]=footprints[base],c=Math.cos(A),s=Math.sin(A);
  return {x:(x-X)*c-(z-Z)*s,z:(x-X)*s+(z-Z)*c,yaw:a-A,w,d};
}
// The wall of an outline that looks towards a world bearing (0 north, 90 east).
function side(path,p,bearing){
  const t=bearing*pi/180,yaw=Math.atan2(Math.sin(t),-Math.cos(t))-p.angle;
  let best;
  walls(path,(a,b,len,x,z,y)=>{
    const score=len*Math.max(0,Math.cos(y-yaw))**3;
    if(!best||score>best.score)best={x,z,yaw:y,len,score};
  });
  return best;
}
const at=(f,u,out)=>[f.x+Math.cos(f.yaw)*u+Math.sin(f.yaw)*out,f.z-Math.sin(f.yaw)*u+Math.cos(f.yaw)*out];
function sign(k,f,text,y,height,color='#ffffff',out=1){const [x,z]=at(f,0,out);wordmark(k,text,x,y,z,height,f.yaw,color);}

function nice(k,p){
  // Three exhibition halls behind a long lobby with wooden fins.
  mass(k,p.path,0,12,{style:'fins',wall:0xe9e2d4,glass:0x7b5f43,trim:0xd8b486,floor:6,bay:k.detail?6:24,roof:0xcfd1ce,parapet:1.4});
  for(const key of ['nice_a','nice_b','nice_c']){
    const s=seat(key,'nice_main'),f=k.frame(s.x,s.z,s.yaw),n=k.detail?14:5;
    mass(k,p.parts[key],12,25,{style:'plain',wall:0xf2f0ea,roof:0xe6e8e6,parapet:1.2});
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*s.w;
      f(0xc4cacb,u,25.9,0,1.6,1.8,s.d-4);
      if(k.detail)for(const v of [-1,1])f(0xdedad0,u,18.5,v*(s.d/2+.4),1,13,.9);
    }
    k.frame(s.x,s.z,s.yaw,true)(0xf5b26b,0,13,0,s.w+.8,.5,s.d+.8);
  }
  const lobby=side(p.parts.nice_lobby,p,120);
  mass(k,grow(p.parts.nice_lobby,1),0,19,{style:'curtain',glass:0x5c8397,trim:0xeceae2,floor:6,bay:7,roof:0xe2e3df,parapet:1.4});
  k.frame(...at(lobby,0,7),lobby.yaw)(0xf4f2ec,0,8.6,0,lobby.len*.8,1,14);
  sign(k,lobby,'NICE PIK2',15.2,5,'#ffffff',2.2);
  const front=side(p.parts.nice_a,p,205);
  sign(k,front,'NUSANTARA INTERNATIONAL CONVENTION EXHIBITION',20.5,3.2,'#8a5a2c',1.4);
}

function spike(k){
  // Air-supported white domes joined by a low canopy.
  const pods=[[-15194.4,-12702.7,.4458,100.6,55.7,20],[-15159.4,-12771.1,0,45.5,45.5,17],[-15082.5,-12765.7,.4614,102.9,59.5,21]];
  const [X,Z,A]=plans.spike_main,c=Math.cos(A),s=Math.sin(A);
  k.shape(drum,0xd9d6cc,0,.35,3,60,.5,46);
  k.shape(drum,0xf6f6f2,0,5.2,3,42,.9,28);
  for(const [x,z] of [[-14,-4],[14,-4],[-12,11],[12,11]])k.shape(drum,0xdfe2e2,x,2.6,z,.8,5,.8);
  for(const [x,z,a,w,d,h] of pods){
    const u=(x-X)*c-(z-Z)*s,v=(x-X)*s+(z-Z)*c,yaw=a-A;
    k.shape(drum,0xcfd3d2,u,1.1,v,w+1.6,2.2,d+1.6,yaw);
    k.m.shape(dome,0xf7f8f6,u,2,v,w,h*2-4,d,yaw,false,6);
    if(!k.detail)continue;
    // Cable net over the membrane.
    const point=(e,f)=>{                    // e along, f across, both -1..1
      const r=Math.max(0,1-e*e-f*f),lx=e*w/2,lz=f*d/2;
      return [u+lx*Math.cos(yaw)+lz*Math.sin(yaw),2.15+Math.sqrt(r)*(h-2),v-lx*Math.sin(yaw)+lz*Math.cos(yaw)];
    };
    const line=fn=>{for(let i=0;i<14;i++)k.beam(0xc3cbcf,fn(i/14*2-1),fn((i+1)/14*2-1),.09);};
    for(let i=-3;i<=3;i++){
      const t=i/4,q=Math.sqrt(1-t*t);
      line(m=>point(t,m*q));line(m=>point(m*q,t));
    }
  }
  k.box(0x2f6fb0,0,4.5,22,17,5,1.2);wordmark(k,'SPIKE AIR DOME',0,4.7,22.8,2.1,0,'#ffffff');
}

// A tower whose roof follows `top(p)`, in blue glass with a white lattice.
function lattice(k,path,y0,top,glass,mesh,plain){
  const m=k.m,start=m.next;
  m.c.setHex(0xdfe5e6);
  for(const q of path)m.vertex(q.x,top(q),q.y);
  for(const t of THREE.ShapeUtils.triangulateShape(path,[])){
    const [a,b,c]=t.map(i=>path[i]),up=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<0;
    m.indices.push(start+t[0],start+t[up?1:2],start+t[up?2:1]);
  }
  const cell=k.detail?11:22,rise=k.detail?15:30,floors=y=>(y-y0)/4;
  walls(path,(a,b,len,x,z,yaw)=>{
    const i=m.next,A=top(a),B=top(b),n=len/3.4;
    m.c.setHex(glass);
    m.vertex(a.x,y0,a.y,0,0,1);m.vertex(b.x,y0,b.y,n,0,1);m.vertex(b.x,B,b.y,n,floors(B),1);m.vertex(a.x,A,a.y,0,floors(A),1);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
    const on=(u,y)=>{const t=u/len;return [a.x+(b.x-a.x)*t+Math.sin(yaw)*.35,y,a.y+(b.y-a.y)*t+Math.cos(yaw)*.35];};
    k.beam(mesh,on(0,A),on(len,B),.6);
    if(plain(a,b)){                             // the narrow edges of each leaf
      const f=k.frame(x,z,yaw);
      f(0xe9ecec,0,(y0+Math.min(A,B))/2,.2,len,Math.min(A,B)-y0,.8);
      return;
    }
    const cells=Math.max(1,Math.round(len/cell));
    for(let y=y0;y<Math.max(A,B);y+=rise)for(let j=0;j<cells;j++)for(const s of [0,1]){
      const u0=(j+s)/cells*len,u1=(j+1-s)/cells*len,cap=u=>A+(B-A)*u/len,y1=y+rise;
      if(y>=cap(u0))continue;
      const t=Math.min(1,(cap(u0)-y)/Math.max(rise-(cap(u1)-cap(u0)),1));
      k.beam(mesh,on(u0,y),on(u0+(u1-u0)*t,y+(y1-y)*t),.42);
    }
  });
}
function syariah(k,p){
  mass(k,p.path,0,9,{style:'curtain',glass:0x6d8794,trim:0xf3f1ea,floor:4.5,bay:6,roof:0xd2cfc4});
  mass(k,p.path.map(q=>new THREE.Vector2(q.x*.8,q.y*.8)),9,18,{style:'fins',glass:0x55707e,trim:0x8fa1ab,floor:4.5,bay:5,roof:0x7f9a62});
  mass(k,p.path.map(q=>new THREE.Vector2(q.x*.6,q.y*.6)),18,26,{style:'fins',glass:0x55707e,trim:0x8fa1ab,floor:4,bay:5,roof:0x7f9a62});
  const [,,A]=plans.syariah_main,c=Math.cos(A),s=Math.sin(A);
  // Two leaves with flat backs; their curved sides face each other.
  const axis=[38,58],l=Math.hypot(...axis),ax=(axis[0]*c-axis[1]*s)/l,az=(axis[0]*s+axis[1]*c)/l;
  for(const t of [-1,1]){
    const cx=t*ax*31,cz=t*az*31,path=[];
    const put=(along,out)=>path.push(new THREE.Vector2(cx-az*along+t*ax*out,cz+ax*along+t*az*out));
    put(-25,14);put(25,14);put(27,6);
    for(let i=1;i<8;i++)put(27*Math.cos(i/8*pi),6-22*Math.sin(i/8*pi));
    put(-27,6);
    lattice(k,path,0,q=>124+15*t*((-az*(q.x-cx)+ax*(q.y-cz))/27),0x4f86a8,0xe9f0f2,
      (a,b)=>[path[0],path[1],path[2],path.at(-1)].includes(a)&&[path[0],path[1],path[2],path.at(-1)].includes(b)&&a.distanceTo(b)<12);
  }
  const f=side(p.path,p,60);
  k.frame(...at(f,0,4),f.yaw)(0xf3f1ea,0,7,0,f.len*.7,.9,8);
  sign(k,f,'MENARA SYARIAH',10.4,2.6,'#ffffff',1.6);
  for(let i=-3;i<=3;i++)k.tree(...at(f,i*8,13),7);
}

function figure(k,x,z,yaw,suit,trousers){
  const c=Math.cos(yaw),s=Math.sin(yaw),put=(geo,color,u,y,v,w,h,d)=>k.shape(geo,color,x+u*c+v*s,y,z-u*s+v*c,w,h,d,yaw);
  for(const e of [-1,1]){
    put(body,trousers,e*.75,8.6,0,1.35,4.6,1.5);put(ball,trousers,e*.75,6.6,.5,1.2,.8,2.1);
    put(body,suit,e*1.75,12.2,.1,1,4.2,1.1);put(ball,suit,e*1.75,10.1,.4,.9,.9,.9);
  }
  put(body,suit,0,12.1,0,3.2,5,2.1);put(ball,suit,0,14.3,0,3.5,1.5,1.9);
  put(ball,suit,0,15.8,.05,1.45,1.9,1.5);put(drum,trousers,0,16.75,0,1.5,.85,1.55);
}
function statue(k){
  // Paved roundabout with radial gardens; the bronze pair is 17 m high.
  k.shape(drum,0xc9a98b,0,.55,0,74,.7,74);k.shape(drum,0xe3d6c2,0,.75,0,66,.6,66);
  for(let i=0;i<12;i++){
    const a=i/12*2*pi;
    k.frame(Math.cos(a)*25,Math.sin(a)*25,-a)(0x8a5c44,0,1.1,0,12,.5,2.2);
    k.frame(Math.cos(a+.26)*25.5,Math.sin(a+.26)*25.5,-a-.26)(0x6f9550,0,1.05,0,9,.6,6.5);
    if(k.detail&&i%2)k.tree(Math.cos(a+.26)*31,Math.sin(a+.26)*31,4);
  }
  k.shape(drum,0xd9cdb9,0,1.5,0,26,1.4,26);k.shape(drum,0xf0ebe0,0,2.8,0,16,1.6,16);
  k.shape(drum,0x7d6a58,0,4.9,0,11,3,11);k.shape(drum,0xf0ebe0,0,6.2,0,11.8,.5,11.8);
  figure(k,-2.4,0,.05,0x7a5733,0x4f3a25);figure(k,2.4,.2,-.05,0x7a5733,0x4f3a25);
  wordmark(k,'SOEKARNO · HATTA',0,4.8,5.65,1.1,0,'#f3dfae');
}

// Rows of showrooms: white halls, dark shopfronts, grey roofs and planted courts.
const iddHalls=['a','b','c','d','e','f','h','i','j','k','l','m','n','o'];
function idd(k,p){
  const hall=(path,s,i)=>{
    mass(k,path,0,10.5,{style:'plain',wall:i%5===2?0x3f4448:0xf1efe8,roof:0xb9bdbc,parapet:1.2});
    const full=within(path,s.x,s.z);
    walls(path,(a,b,len,x,z,yaw)=>{
      if(len<9)return;
      const w=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/9));
      w(0x24333b,0,2.6,.15,len-1.2,4.2,.4);w(0x2d2f31,0,5.1,1.4,len-1,.4,3);
      if(k.detail)for(let j=0;j<=n;j++)w(0xf1efe8,(j/n-.5)*(len-1),2.6,.3,.5,4.2,.6);
      k.frame(x,z,yaw,true)(0xffc98a,0,4.85,.4,len-2,.16,.3);
    });
    if(full&&s.d>30)for(const v of [-1,1])k.shape(gable,0x5d666b,s.x+Math.sin(s.yaw)*v*s.d*.23,11.3,s.z+Math.cos(s.yaw)*v*s.d*.23,s.w*.9,2.6,s.d*.4,s.yaw);
    else if(full)k.shape(gable,0x5d666b,s.x,11.3,s.z,s.w*.92,2.4,s.d*.72,s.yaw);
  };
  hall(p.path,{x:0,z:0,yaw:0,w:p.w,d:p.d},0);
  iddHalls.forEach((key,i)=>hall(p.parts['idd_'+key],seat('idd_'+key,'idd_g'),i+1));
  // Bandar Djakarta: a square restaurant around a court.
  const r=seat('idd_resto','idd_g'),rf=k.frame(r.x,r.z,r.yaw);
  mass(k,p.parts.idd_resto,0,9,{style:'band',wall:0xf4efe4,glass:0x5b4a38,floor:4.5,roof:0xece7da});
  rf(0x3a3530,0,10,0,14,.5,14);
  const front=side(p.parts.idd_c,p,205);
  sign(k,front,'INDONESIA DESIGN DISTRICT',8,2.2,'#2a2f33',1.2);
  if(k.detail)for(let i=0;i<26;i++){
    const x=((i*37)%150)-75,z=((i*53)%150)-75;
    if(!within(p.path,x,z)&&!Object.values(p.parts).some(q=>within(grow(q,3),x,z)))k.tree(x,z,6+i%3);
  }
}

function gkt(k,p){
  // Church with an eight-sided white hall above a stepped podium.
  mass(k,p.path,0,14,{style:'fins',wall:0xe8e2d6,glass:0x5d7683,trim:0xf3efe6,floor:4.7,bay:6,roof:0xb8b7af});
  const [X,Z,A]=plans.gkt_main,dx=-14515-X,dz=-14957-Z,x=dx*Math.cos(A)-dz*Math.sin(A),z=dx*Math.sin(A)+dz*Math.cos(A);
  k.shape(slab,0xefeae0,x,18.5,z,76,9,76);k.shape(slab,0x55707e,x,21.2,z,76.6,1.8,76.6);
  k.shape(slab,0xf8f7f3,x,23.4,z,80,1.4,80);k.shape(new THREE.ConeGeometry(.5,1,8).rotateY(pi/8),0xf8f7f3,x,27,z,79,6,79);
  k.shape(drum,0xf1e6c8,x,31,z,2,2.6,2);k.box(0xd9b25e,x,36,z,.7,8,.7);k.box(0xd9b25e,x,37.6,z,4,.7,.7);
  const f=side(p.path,p,195);
  k.frame(...at(f,0,5),f.yaw)(0xf8f7f3,0,8,0,f.len*.6,1,11);
  for(const e of [-1,0,1])k.shape(drum,0xf8f7f3,...(([a,b])=>[a,4,b])(at(f,e*f.len*.26,9.5)),1.2,8,1.2);
  sign(k,f,'GKT PIK2',11.4,3,'#6d4f24',1.3);
}

function ikhlas(k){
  // Cream walls with pointed arcades, a tall gilded portal, a lattice dome and
  // two banded minarets. The front is local +z.
  const sand=0xd8cfb9,granite=0x6e716d,gold=0xc9993f,cream=0xf3ead2;
  k.box(0xd9d3c4,0,.5,0,46,.8,46);
  mass(k,rect(0,-2,35,33),.8,9,{style:'plain',wall:sand,roof:0xb9b4a6,parapet:0});
  k.box(granite,0,9.6,-2,37.5,1.5,35.5);k.box(gold,0,8.6,-2,36,.35,34);k.box(granite,0,10.6,-2,33,.9,31);
  const arch=new THREE.Shape();
  arch.moveTo(-.5,0);arch.lineTo(-.5,.62);arch.quadraticCurveTo(-.46,.86,0,1);arch.quadraticCurveTo(.46,.86,.5,.62);arch.lineTo(.5,0);
  const door=new THREE.ExtrudeGeometry(arch,{depth:.1,bevelEnabled:false,curveSegments:6}),put=(x,z,yaw,w,h,color,out)=>
    k.shape(door,color,x+Math.sin(yaw)*out,.9,z+Math.cos(yaw)*out,w,h,2,yaw);
  for(const [yaw,x,z,n,span] of [[0,0,14.5,8,33],[pi/2,17.5,-2,7,31],[-pi/2,-17.5,-2,7,31],[pi,0,-18.5,7,33]])
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*span,a=x+Math.cos(yaw)*u,b=z-Math.sin(yaw)*u;
      if(!yaw&&Math.abs(u)<7)continue;
      put(a,b,yaw,3.5,6.4,0x55666a,.02);put(a,b,yaw,3,5.8,cream,.06);put(a,b,yaw,2.5,5.2,0x3a3128,.1);
      if(k.detail)k.shape(drum,gold,a+Math.cos(yaw)*span/n/2,3.2,b-Math.sin(yaw)*span/n/2,.6,5,.6);
    }
  // Portal.
  k.box(granite,0,7.2,16.4,14.6,12.8,5);k.box(granite,0,14,16.4,15.6,1.3,6);k.box(gold,0,13.1,16.4,15,.35,5.5);
  k.box(0x31434a,0,6.9,18.95,12.8,11.8,.2);k.box(gold,0,6.4,19.05,10,10.8,.2);
  k.light(0xffc878,0,13.2,17.6,14,.18,5);for(const x of [-1,1])k.light(0xffc878,x*17.8,8.3,-2,.2,.2,33);
  k.light(0xffc878,0,8.3,14.8,34,.2,.2);
  if(k.detail)for(let i=0;i<9;i++)for(const x of [-5.7,5.7])k.box(0xe2c88f,x,1.8+i*1.25,19.12,.75,.75,.14);
  put(0,17.1,0,8.2,9.4,cream,2);put(0,17.1,0,7,8.4,0x2b241e,2.1);
  // Drum and dome.
  k.shape(drum,sand,0,12.6,-2,25,3.6,25);k.shape(drum,gold,0,14.4,-2,26.6,.5,26.6);k.shape(drum,granite,0,14.8,-2,25.6,.4,25.6);
  // Floodlit at night.
  k.m.shape(dome,cream,0,15,-2,23,15,23,0,false,6);
  if(k.detail)for(const s of [-1,1])for(let i=0;i<14;i++){
    const spot=t=>{const a=i/14*2*pi+s*t*1.1,r=11.55*Math.cos(t*pi/2);return [r*Math.cos(a),15+7.55*Math.sin(t*pi/2),-2+r*Math.sin(a)];};
    for(let j=0;j<7;j++)k.beam(0xd9ad58,spot(j/7.6),spot((j+1)/7.6),.13);
  }
  k.shape(drum,gold,0,24.4,-2,.35,4.6,.35);for(const [y,r] of [[23,1.2],[24.6,.8],[25.8,.5]])k.shape(ball,gold,0,y,-2,r,r,r);
  // Minarets.
  for(const s of [-1,1]){
    const x=s*15.5,z=11;
    k.m.shape(slab,sand,x,9,z,4.6,16.4,4.6,0,false,6);
    for(const [y,w] of [[17.4,6],[23.4,5],[28,4]]){k.shape(slab,gold,x,y-.4,z,w-.5,.4,w-.5);k.shape(slab,granite,x,y,z,w,.6,w);}
    k.shape(slab,0xcfc5ad,x,20.4,z,3.7,5.6,3.7);k.shape(slab,sand,x,25.7,z,2.9,4.2,2.9);
    k.shape(dome,cream,x,28.2,z,3.2,5,3.2);k.shape(drum,gold,x,32,z,.22,3.4,.22);
    if(k.detail)for(let i=0;i<8;i++){const a=i/8*2*pi;k.shape(drum,cream,x+Math.cos(a)*2.4,18.6,z+Math.sin(a)*2.4,.3,2,.3);}
  }
  for(const [x,z] of [[-20,19],[20,19],[-11,21.5],[11,21.5]])k.tree(x,z,7);
}

function coast(k,p){
  // Four angled apartment towers around the pool, and two office towers.
  for(const path of [p.path,p.parts.coast_b])
    mass(k,path,0,15,{style:'band',wall:0xefe9dc,glass:0x55788a,floor:3.8,roof:0xc9875a});
  const [X,Z,A]=plans.coast_a,c=Math.cos(A),s=Math.sin(A),loc=(x,z)=>[(x-X)*c-(z-Z)*s,(x-X)*s+(z-Z)*c],hub=loc(-10690,-8800);
  for(const [x,z,h] of [[-10781,-8726,117],[-10722,-8694,121],[-10654,-8702,121],[-10611,-8745,117]]){
    const [u,v]=loc(x,z),yaw=Math.atan2(hub[0]-u,hub[1]-v),q=(a,b)=>new THREE.Vector2(u+a*Math.cos(yaw)+b*Math.sin(yaw),v-a*Math.sin(yaw)+b*Math.cos(yaw));
    const wing=[q(-23,7),q(0,-2),q(23,7),q(27,-6),q(8,-14),q(8,-22),q(-8,-22),q(-8,-14),q(-27,-6)];
    mass(k,wing,15,h,{style:'band',wall:0xf3efe6,glass:0x4d6f80,trim:0xf3efe6,floor:3.5,roof:0xbfc3c2});
    const f=k.frame(u,v,yaw);
    f(0x8d6b52,0,(h+15)/2,-1.7,3,h-15,1.6);f(0x8d6b52,0,h/2+9,-22.2,7,h-16,.9);
    f(0xe5e1d8,0,h+3,-13,15,6,14);f(0x7b8a90,0,h+6.3,-13,17,.7,16);
  }
  for(const [key,name] of [['coast_liberty','LIBERTY'],['coast_eiffel','EIFFEL']]){
    const path=p.parts[key],f=side(path,p,95);
    mass(k,path,0,120,{style:'curtain',glass:0x4d7d94,trim:0xe9ecec,floor:4,bay:4.6,roof:0xaeb4b4,parapet:3});
    walls(path,(a,b,len,x,z,yaw)=>{if(len>9)k.frame(x,z,yaw)(0xeceeec,0,60,.3,2.2,121,.9);});
    sign(k,f,name,115,4,'#ffffff',1.2);
  }
}

function jingsi(k,p){
  // Pale stone halls. Two roof slopes meet like the character for "person".
  const stone=0xd3cdc1,dark=0x6b6862;
  const all=[['',p.path,{x:0,z:0,yaw:0,w:p.w,d:p.d},32],['north',null,null,22],['mid',null,null,24],['west',null,null,21],['south',null,null,14],['school',null,null,24]];
  for(const [key,own,where,h] of all){
    const id='jingsi_'+key,path=own??p.parts[id],s=where??seat(id,'jingsi_hall');
    mass(k,path,0,h,{style:key?'band':'grid',wall:stone,glass:0x4b6069,trim:0xe3ded3,floor:4,bay:6,roof:0xa8a296,parapet:.8});
    k.shape(gable,dark,s.x,h+.4,s.z,s.w*(key==='school'?.8:.98),key?5.5:9,s.d*(key==='south'?.5:.86),s.yaw);
    if(!key)for(const e of [-1,1])k.shape(gable,0x7d7a72,s.x+e*s.w*.33,h+2.4,s.z,s.w*.2,10,s.d*.98,s.yaw);
  }
  const f=side(p.path,p,112),[x,z]=at(f,0,9);
  k.shape(gable,dark,x,14,z,16,5,f.len*.62,f.yaw);
  for(const e of [-1.5,-.5,.5,1.5])k.shape(drum,0xe9e4d8,...(([a,b])=>[a,7,b])(at(f,e*f.len*.17,14)),1.7,14,1.7);
  sign(k,f,'TZU CHI CENTER',11.6,1.9,'#4f4a40',1.6);
  flags(k,...at(f,0,24),3,10,f.yaw);
}

function brassey(k,p){
  // Glass clubhouse under one wide roof, and the bays of the driving range.
  mass(k,p.path,0,9.6,{style:'curtain',glass:0x5b7c86,trim:0xd9d2c4,floor:4.8,bay:5,roof:0xb8b2a4,parapet:0});
  const wide=grow(p.path,3.2);
  mass(k,wide,9.6,11,{style:'plain',wall:0xf4f1e9,roof:0x8c8f8c,parapet:0});
  mass(k,p.path.map(v=>new THREE.Vector2(v.x*.55,v.y*.55)),11,13.4,{style:'band',wall:0xe9e3d6,glass:0x5b7c86,floor:2.4,roof:0x767b7a});
  mass(k,p.parts.brassey_range,0,8,{style:'band',wall:0xe9e3d6,glass:0x36464c,floor:4,roof:0x8c8f8c});
  const f=side(p.path,p,200);
  sign(k,f,'THE BRASSEY',7.6,1.8,'#ffffff',1.2);
  for(let i=-2;i<=2;i++)k.tree(...at(f,i*9,11),7);
}

function osaka(k,p){
  mass(k,p.path,0,113,{style:'punched',wall:0xf1eee6,glass:0x46606e,trim:0xd8d2c6,floor:3.6,bay:3.6,roof:0xc3c6c4,parapet:2});
  k.box(0x9aa3a6,0,116,0,24,5,14);
  const f=side(p.path,p,150);
  sign(k,f,'OSAKA PIK2',106,5,'#b8322c',1.2);
}

export const pikGroup='Kawasan PIK 1 dan PIK 2';
const parts=(name,...keys)=>keys.map(key=>name+'_'+key);
// Rows as in bumn/index.js, with the kind of each place.
export const landmarks=[
  {id:'nicePik',plan:'nice_main',parts:parts('nice','a','b','c','lobby'),name:'NICE PIK 2 · Nusantara International Convention Exhibition',kind:'culture',h:28,draw:nice,view:{zoom:640,bearing:35,pitch:36},
    alias:['Nusantara International Convention Exhibition','NICE PIK2','Hall A','Hall B','Hall C']},
  {id:'spikeDome',plan:'spike_main',name:'SPIKE Air Dome · PIK 2',kind:'culture',h:23,pad:10,keep:(u,v)=>Math.abs(u)<106&&Math.abs(v)<46,draw:spike,view:{zoom:270,bearing:25,pitch:35},alias:['Dome A','Dome B','Dome C']},
  {id:'menaraSyariah',plan:'syariah_main',name:'Menara Syariah · PIK 2',kind:'office',h:141,draw:syariah,view:{zoom:330,bearing:120,pitch:20},alias:['Menara Syariah']},
  {id:'patungPik',plan:'statue_main',name:'Patung Soekarno-Hatta · PIK 2',kind:'culture',h:18,pad:2,draw:statue,view:{zoom:110,bearing:20,pitch:28}},
  {id:'designDistrict',plan:'idd_g',parts:parts('idd',...iddHalls,'resto'),name:'Indonesia Design District · PIK 2',kind:'mall',h:15,draw:idd,view:{zoom:420,bearing:-25,pitch:40},alias:['Indonesia Design District','IDD PIK 2']},
  {id:'gktPik',plan:'gkt_main',name:'Gereja GKT · PIK 2',kind:'culture',h:41,draw:gkt,view:{zoom:235,bearing:-15,pitch:33},alias:['GKT PIK2 - Gereja Kemah Tabernakel']},
  {id:'osakaPik',plan:'asahikawa_main',name:'Osaka · Tower Asahikawa · PIK 2',kind:'landmark',h:121,draw:osaka,view:{zoom:270,bearing:30,pitch:24},alias:['Tower Asahikawa']},
  {id:'ikhlasPik',plan:'ikhlas_main',name:'Masjid Al-Ikhlas · PIK 1',kind:'culture',h:34.5,pad:26,keep:(u,v)=>Math.hypot(u,v)<47,draw:ikhlas,view:{zoom:105,bearing:-12,pitch:27},alias:['MASJID AL-IKHLAS PIK','Masjid Al-Ikhlas PIK','Masjid Al-Ikhlas']},
  {id:'goldCoast',plan:'coast_a',parts:parts('coast','b','liberty','eiffel'),name:'Gold Coast · PIK 1',kind:'landmark',h:128,draw:coast,view:{zoom:380,bearing:10,pitch:26},alias:['Gold Coast Apartment','Gold Coast','Liberty Tower','Eiffel Tower']},
  {id:'tzuChiCenter',plan:'jingsi_hall',parts:parts('jingsi','north','mid','west','south','school'),name:'Tzu Chi Center · Aula Jing Si · PIK 1',kind:'culture',h:45,draw:jingsi,view:{zoom:300,bearing:68,pitch:33},alias:['Tzu Chi School','Aula Jing Si','Tzu Chi Center']},
  {id:'brasseyPik',plan:'brassey_main',parts:['brassey_range'],name:'The Brassey · Clubhouse Golf Island PIK 1',kind:'culture',h:15,draw:brassey,view:{zoom:260,bearing:-20,pitch:38},alias:['The Brassey Club House','Driving Range Sedayu Indo Golf']}
];
