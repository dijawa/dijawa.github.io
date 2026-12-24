import * as THREE from 'three';
import { mass, vec, walls } from '../bumn/kit.js';
import { at, sign, soft } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, spot, steps, wall } from '../kawasan/bogor.js';

// Local frames from OpenStreetMap ways at Merak, Banten Lama and Karian.
// Dimensions in metres. Heights and details above the plans are estimates.
export const plans={
  pelabuhanMerak:[-92455.3,-27144.3,1.0786,257.5,98.6,19.0,[[60.1,-45.9,57.6,-48.9,53.6,-49.3,-113.1,-48.6,-128.2,-34.1,-128.8,-31.9,-92.4,3.5,-89.6,4.5,-85.8,4.8,-78.8,2.3,-62.7,-11.1,-59.2,-11.0,-53.3,-6.3,-50.8,-5.8,-44.1,-6.9,-37.6,-10.9,-34.2,-10.2,24.8,48.3,26.7,49.3,29.8,48.6,31.0,47.3,46.3,2.8,127.4,33.5,128.8,29.0,48.3,-1.8,50.0,-7.2,58.4,0.8,64.9,3.4,67.1,-0.5,52.2,-16.6,60.1,-43.2]]],
  stasiunMerak:[-92777.5,-27750.0,-0.4032,44.9,12.6,9.0,[[-22.4,-6.3,-22.5,6.3,22.4,6.3,22.5,-6.3]]],
  masjidBanten:[-75373.2,-16051.3,-0.1523,42.2,36.5,20.0,[[-21.0,-18.3,21.1,-18.3,21.1,12.5,8.4,12.5,8.4,18.3,-21.1,18.3]]],
  menaraBanten:[-75334.6,-16039.9,-0.0692,11.0,10.9,24.0,[[-4.9,2.6,-5.5,-0.9,-2.4,-5.0,1.2,-5.4,2.9,-4.6,5.2,-1.8,5.1,1.9,2.8,4.7,-2.4,5.0]]],
  surosowan:[-75194.9,-15814.1,-0.2077,316.2,146.1,4.0,[[-153.4,-73.0,-130.1,-69.4,-128.8,-61.3,-5.4,-57.0,-2.2,-61.6,4.6,-63.8,10.7,-61.3,13.7,-56.9,134.2,-53.2,134.0,-61.3,158.1,-67.8,155.4,-46.9,149.6,-47.0,149.4,49.3,155.4,49.8,158.1,71.8,136.1,65.4,135.8,56.1,11.7,57.5,8.3,63.4,2.5,65.9,-5.5,64.0,-9.2,58.5,-134.9,60.0,-134.5,69.4,-158.1,73.0,-155.5,52.8,-147.8,52.2,-144.5,-51.5,-150.9,-52.1]]],
  speelwijk:[-75759.5,-16578.2,-0.4196,156.6,141.9,6.0,[[-78.3,-55.8,-62.5,-55.4,-63.2,-70.9,-23.3,-70.9,-23.1,-55.9,44.4,-55.7,44.0,-65.8,68.7,-69.4,65.0,-44.0,54.3,-43.1,56.2,34.6,70.8,35.1,78.3,70.9,42.0,64.1,40.7,52.5,-21.4,49.1,-23.1,58.2,-45.2,61.0,-47.2,-41.7,-69.3,-42.1]]],
  karian:[-60938.9,25755.7,-0.5168,478.0,211.7,32.0,[[-236.8,41.9,-239.0,-34.5,-237.3,-63.0,-152.9,-105.8,14.7,-105.8,51.6,-98.0,86.6,-78.3,110.9,-41.7,157.9,-35.5,196.4,-17.3,223.3,13.3,239.0,66.0,228.4,76.7,190.3,35.0,150.1,23.2,-15.2,63.2,-76.7,105.8,-132.4,105.8,-174.3,40.2]]],
};
Object.assign(footprints,plans);

const white=0xf6f1df,stone=0xc9c3ab,tile=0xb44526,teak=0x583628,ink=0x253441,glass=0x285269,
  navy=0x17416b,orange=0xf29722,gold=0xe3b248,steel=0x63707a,pi=Math.PI;
const octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
const taper=new THREE.CylinderGeometry(.364,.5,1,8).rotateY(pi/8);
const dome=new THREE.SphereGeometry(.5,24,8,0,2*pi,0,pi/2);
const tip=new THREE.ConeGeometry(.5,1,8);
const along=(k,a,b)=>k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]));

function palm(k,x,z,h){
  k.beam(0x917555,[x,0,z],[x+.35,h,z],.23);
  for(let j=0;j<9;j++){
    const a=j*2.4,r=h*(.26+.05*(j%3));
    const q=(u,v,y)=>[x+.35+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a)];
    const crown=q(0,0,h),mid=q(r*.55,0,h+1.1),end=q(r,0,h-1+j%3);
    for(const s of [-1,1]){
      const edge=q(r*.54,.57*s,h+.68),color=[0x668037,0x486c35,0x85a34a][j%3];
      facet(k,color,[crown,mid,edge]);
      facet(k,color,[mid,end,edge]);
    }
  }
}

// Double-ended vehicle deck, painted waterline, open ramps and twin wheelhouses.
function roRo(k){
  const hull=vec([[-53,-5],[-44,-10],[44,-10],[53,-5],[53,5],[44,10],[-44,10],[-53,5]]);
  mass(k,hull,-2,.6,{style:'plain',wall:0xa33024,roof:navy,parapet:0});
  mass(k,hull,.6,3.6,{style:'plain',wall:navy,roof:0x438c93,parapet:.6});
  for(const s of [-1,1]){
    k.box(white,0,5.9,s*9,78,4.6,1.4);
    k.box(orange,0,4.6,s*9.78,76,.55,.2);
    k.box(steel,51*s,5.6,0,1,5,9);
    for(let j=-2;j<=2;j++)k.box(orange,s*50.3,5.7,2*j,.5,5.3,.24);
    k.box(white,s*30,14.3,0,10,3.7,20);
    k.box(glass,s*30,15,0,10.4,1.6,20.3);
    k.box(white,s*30,16.4,0,11.6,.7,21);
    k.box(white,s*29,19,0,.42,6,.42);
    k.box(ink,s*29,20,0,.45,.3,4);
    k.box(orange,0,15.3,s*6,7,5,3.8);
    k.box(ink,0,18,s*6,7.1,1,3.9);
    for(let i=-5;i<=5;i++)k.box(ink,i*6.6,6.5,s*9.74,4.7,1.9,.25);
    for(let i=-2;i<=2;i++){
      k.box(orange,i*9,13.5,7.3*s,6,1.2,2.7);
      if(k.detail)k.box(white,i*9,14.2,7.3*s,5.1,.45,2.1);
    }
  }
  k.box(white,0,8.4,0,83,1,19);
  k.box(white,0,10.6,0,69,4.4,16);
  k.box(glass,0,11,0,69.5,1.8,16.2);
  k.box(white,0,13,0,73,.65,18);
  if(k.detail)for(let i=-15;i<=15;i++)k.box(white,i*2.2,11,0,.26,2,16.5);
}

// Sosoro has two rounded triangular courts, a round skylight and a triangular one.
function sosoro(k){
  const wing=soft(vec([[-126,-32],[-111,-48],[62,-48],[29,51],[-34,-10],[-55,-8],[-89,7]]),10);
  const band=(path,y,h,color,roof=color)=>mass(k,path,y,y+h,{style:'plain',wall:color,roof,parapet:0});
  band(wing,0,4,stone);
  mass(k,wing,4,15,{style:'curtain',glass,trim:white,bay:3.2,floor:5,roof:white,parapet:.7});
  band(wing,7.5,2.9,orange);
  band(wing,14.8,1.2,white,0xbfc6c5);
  walls(wing,(a,b,len,x,z,yaw)=>{
    if(len<10)return;
    const f=k.frame(x,z,yaw);
    f(navy,0,6.9,.35,len,1,.9);
    f(white,0,15.6,.4,len,1.2,1.3);
    for(let i=1;i<len/5;i++)f(white,-len/2+5*i,12.6,.2,.28,4.5,.7);
  });
  for(const [u,v,w] of [[-85,-23,32],[17,-12,63]]){
    if(u<0){
      k.shape(dome,0x3197bf,u,16,v,w,12,w);
      if(k.detail)for(let j=0;j<12;j++){
        const phi=j*pi/6;
        const rib=a=>[u+16.1*Math.cos(phi)*Math.cos(a),16+6.1*Math.sin(a),v+16.1*Math.sin(phi)*Math.cos(a)];
        for(let n=0;n<6;n++)k.beam(white,rib(n*pi/12),rib((n+1)*pi/12),.095);
      }
    }
    else{
      const base=[[-23,-34],[46,-34],[26,27]];
      base.forEach(([x,z],i)=>{
        const [a,b]=base[(i+1)%3];
        facet(k,0x4d9db8,[[x,16.3,z],[a,16.3,b],[u,22,v]]);
        k.beam(white,[x,16.5,z],[u,22.2,v],.48);
        if(k.detail)for(let j=1;j<8;j++){
          const t=j/8;
          k.beam(0x9ecbd2,[x+(a-x)*t,16.4,z+(b-z)*t],[u,22.1,v],.12);
          k.beam(0x9ecbd2,[x+(u-x)*t,16.4+5.7*t,z+(v-z)*t],[a+(u-a)*t,16.4+5.7*t,b+(v-b)*t],.1);
        }
      });
    }
  }
  for(const path of [[[-114,-41],[51,-41],[27,39],[-32,-17],[-62,-17],[-89,-1]], [[-111,-37],[45,-37]]]){
    const line=path.length>2?soft(vec(path),9):vec(path);
    for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i];
      along(k,a.toArray(),b.toArray())(navy,0,16.6,0,a.distanceTo(b)+.4,1,3);
    }
  }
  sign(k,wall(-30,-48,pi,100),'SOSORO   MERAK',12.6,2.5,'#ffffff',.7);
  // Covered pedestrian bridge to the land side, and the linkspan at berth 6.
  const bridge=along(k,[46,0],[128,31]);
  bridge(white,0,7,0,88,1,6);bridge(steel,0,10.6,0,89,.6,6.4);
  for(let i=-4;i<=4;i++)bridge(white,i*10,5.3,0,.7,10.6,5);
  k.box(0x919899,-64,.35,-66,179,.7,36);
  k.box(steel,-1,-.35,-96,16,2.1,12);
  k.box(steel,-64,-2.4,-84,179,5.3,2.2);
  for(const x of [-7,5])for(const z of [-91,-101])k.box(ink,x,-2.7,z,1.4,5.8,1.4);
  for(const u of [-143,-106,-65,-22]){
    k.box(ink,u,.8,-85,3,2.3,2.4);
    k.box(orange,u,2,-82,2.4,1.3,2.4);
    k.box(steel,u,6,-72,.38,12,.38);
    k.light(white,u,12,-72,1.9,.35,.9);
  }
  if(k.detail)for(let i=0;i<12;i++){
    const u=-138+i*10;
    k.box([white,steel,navy,0xbf4534][i%4],u,1.35,-61,4.7,1.5,2.1);
    k.box(glass,u,2.2,-61,2.8,.8,1.9);
  }
  const route=new THREE.CatmullRomCurve3([[-64,-98],[-160,-103],[-226,-111],[-327,-227],[-445,-427]].map(([x,z])=>new THREE.Vector3(x,0,z)));
  k.actor(roRo,(ship,t)=>{
    const phase=(1-Math.cos(t*pi/95))/2,f=THREE.MathUtils.smoothstep(phase,.08,1);
    const dir=route.getTangentAt(f);
    ship.position.copy(route.getPointAt(f));ship.position.y=-5+.14*Math.sin(t*1.26);
    ship.rotation.set(.012*Math.sin(t),Math.atan2(dir.z,-dir.x),.006*Math.sin(t*.83),'YXZ');
  });
}

function stasiun(k,p){
  mass(k,p.path,0,4.7,{style:'plain',wall:white,roof:tile,parapet:0});
  hipped(k,0,0,45,12.6,4.7,4.2,tile,{over:1.4});
  for(const s of [-1,1]){
    const f=wall(0,6.3*s,s===1?0:pi,44);
    row(k,f,13,1.2,2.2,2.4,{color:ink,trim:stone,step:3.35});
    k.box(steel,0,.58,6.33*s,45,1.16,.19);
    for(let i=-6;i<=6;i++){
      const x=i*3.45;
      k.box(white,x,2.5,7.6*s,.36,5,.36);
      k.box(ink,x,.87,7.6*s,.48,1.74,.48);
      if(k.detail)k.beam(teak,[x,3.6,7.6*s],[x+1.25,4.6,7.6*s],.09);
    }
  }
  // Existing tracks run at +10, +14 and on the approach behind the building.
  k.box(stone,0,.36,7.15,82,.72,2.5);
  k.box(gold,0,.74,8.05,82,.04,.32);
  k.box(steel,0,4.6,7.65,77,.24,3.4);
  for(const s of [-1,1])for(const x of [25,31,37])k.box(white,s*x,2.6,7.6,.26,4,.26);
  pitched(k,0,-7,10,10.5,4.6,3.2,0x687575,pi/2);
  facet(k,white,[[-5.25,4.6,-12],[5.25,4.6,-12],[0,7.8,-12]],[0,0,-1]);
  for(const x of [-4.7,4.7])k.box(white,x,2.4,-11.55,.55,4.8,.55);
  k.box(teak,0,2,-6.55,3.5,4,.5);
  k.box(white,0,4.65,-12,10.4,1.2,.36);
  sign(k,wall(0,-12,pi,10),'KAI  Merak',5.1,.97,'#244e79',.3);
  sign(k,wall(0,6.4,0,9),'MERAK',4,.78,'#1d3958',.23);
  for(const s of [-1,1])palm(k,s*10,-8.9,10);
  if(!k.detail)k.box(steel,26,10,-5,.35,20,.35);
  else{
    // Lattice mast beside the tiled station building.
    for(const s of [-1,1]){
      k.beam(steel,[26+s*1.2,.2,-5],[26+s*.42,17,-5],.095);
      for(let j=0;j<7;j++)k.beam(j%2?white:0xb64532,[26+s*(1.2-j*.11),j*2.4,-5],[26-s*(1.09-j*.11),j*2.4+2.4,-5],.07);
    }
    k.beam(steel,[26,16,-5],[26,20,-5],.1);
  }
  if(k.detail)for(const x of [-16,-9,9,16]){
    k.box(teak,x,1.35,6.95,4,.18,.7);
    for(const i of [-1,1])k.box(ink,x+i*1.6,1,6.95,.16,.7,.55);
  }
}

function masjid(k,p){
  // The timber hall is set back behind a veranda. Five roofs get smaller
  // and steeper towards the gold finial.
  mass(k,p.path,0,.8,{style:'plain',wall:stone,roof:0xe8ddc7,parapet:0});
  k.box(white,-3,2.8,0,29,4.3,27);
  for(const s of [-1,1]){
    row(k,wall(-3,13.5*s,s===1?0:pi,28),7,1.1,2.1,3.1,{geo:round,color:teak,trim:stone});
    for(let i=-5;i<=5;i++){
      k.box(teak,i*3.8,2.6,16*s,.38,4,.38);
      k.box(white,i*3.8,1.1,16*s,.68,1.1,.68);
    }
    for(let i=-3;i<=3;i++)k.box(teak,s*19,2.6,i*4,.45,4,.45);
  }
  row(k,wall(11.5,0,pi/2,27),5,.9,2.8,3.5,{geo:round,color:teak,trim:stone});
  for(const [w,d,y,h,cut] of [[42,36,4.3,4.9,.31],[30,26,9.45,5.7,.71],[9,9,15.5,2.2,.63],[4.8,4.8,18.1,1.5,.63],[2.8,2.8,19.9,1.5,1]]){
    k.box(teak,0,y-.26,0,w,.55,d);
    hipped(k,0,0,w,d,y,h,tile,{over:.84,cut,eave:teak});
    if(k.detail)for(const s of [-1,1])for(const t of [-1,1]){
      const a=w/2+.84,b=d/2+.84,r=Math.min(a,b)*cut;
      k.beam(0x893c28,[s*a,y+.08,t*b],[s*(a-r),y+h+.08,t*(b-r)],.14);
    }
  }
  k.shape(tip,gold,0,22,0,1.1,2,1.1);
  steps(k,wall(21,0,pi/2,9),8,4,.8,0);
  // Free-standing octagonal lighthouse-like minaret, with corbelled gallery.
  const {x,z}=spot(p,plans.menaraBanten[0],plans.menaraBanten[1]);
  const tier=(geo,c,y,h,w)=>k.shape(geo,c,x,y+h/2,z,w,h,w);
  tier(octagon,stone,0,.65,11.6);
  tier(taper,white,.65,14.7,10.7);
  for(const [y,w,h,c] of [[1,10.9,.38,stone],[2,10.8,.24,white],[3,10.4,.3,white],[14,8.2,.3,stone],[14.6,8.5,.4,white],[15.2,9.1,.5,stone],[15.7,9.9,.55,white],[16.25,10.3,.34,ink],[16.6,10.6,.4,white],[17,6,2.5,white],[19.5,7,.32,stone],[19.82,4.7,1.9,white]]){
    tier(octagon,c,y,h,w);
  }
  k.shape(dome,white,x,21.7,z,4.9,3.8,4.9);
  tier(tip,gold,23.4,1.1,.74);
  for(let i=0;i<8;i++){
    const yaw=i*pi/4,f=k.frame(x,z,yaw);
    f(steel,0,18.1,4.75,4,.11,.11);
    for(let j=-2;j<=2;j++)f(steel,j*.79,17.55,4.75,.065,1.1,.065);
    f(ink,0,18.2,2.77,.6,1.15,.15);
    f(teak,0,8+(i%3)*1.5,4.26-(i%3)*.14,.28,.54,.12);
    if(k.detail)for(let j=-2;j<=2;j++)f(stone,j*.59,2.35,4.86,.26,.52,.16);
  }
  k.box(teak,x,1.74,z+4.85,1.6,2.7,.35);
  steps(k,wall(x,z+5,0,3),2.5,3,.65,0);
  for(let j=-2;j<=2;j++)palm(k,28+j*8,-22,10+Math.cos(j));
}

function ramparts(k,p,fort){
  const stoneWall=fort?0x716f62:0x904b36,cap=fort?0x999681:0xb26947;
  mass(k,p.path,0,.38,{style:'plain',wall:stoneWall,roof:fort?0x819854:0x859b4d,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),high=fort?3.9:2.8;
    const gate=len>70&&z<0&&x>0;
    const segments=gate?[[-len/4-1.8,len/2-3.6],[len/4+1.8,len/2-3.6]]:[[0,len]];
    for(const [u,w] of segments){
      f(stoneWall,u,high/2,0,w+.5,high,fort?3.8:4.8);
      f(cap,u,high,-.5,w+.6,.35,fort?3:4.2);
      f(0x6d783e,u,high+.21,-.8,w,.16,2.1);
      if(k.detail)for(let i=0;i<Math.floor(w/4);i++){
        const q=u-w/2+2+4*i;
        f(i%2?cap:0x706051,q,high*.38+.5*Math.sin(i*7),fort?1.92:2.42,2+.5*Math.sin(i*3),.45,.15);
      }
    }
    if(gate){
      for(const s of [-1,1])f(stoneWall,s*4.2,2.4,0,2,4.8,5.2);
      if(fort)f(cap,0,4.6,0,10.4,1,4.8);
    }
  });
}

function keraton(k,p){
  ramparts(k,p,false);
  // Exposed brick footings and the sunken bathing pool Rara Denok.
  function court(x,z,w,d,h){
    for(const s of [-1,1]){
      k.box(0x9f553a,x,h/2+.38,z+s*d/2,w,h,1.3);
      k.box(0xb16649,x+s*w/2,h/2+.38,z,1.3,h,d);
    }
  }
  for(const [x,z,w,d] of [[-85,9,80,56],[-6,7,66,72],[52,-18,42,35],[53,25,35,28],[104,6,44,73]]){
    court(x,z,w,d,1.25);
    for(let i=-1;i<=1;i++)court(x+i*w*.285,z-d*.26,w*.24,d*.36,.86);
    for(const s of [-1,1])for(let i=-3;i<=3;i++)k.box(stone,x+i*w*.12,1.2,z+s*d*.41,1.2,1.8,1.2);
  }
  court(-83,18,32,18,1.4);
  k.box(0x52877a,-83,.56,18,30.8,.32,16.8);
  k.box(0xb88160,-83,1.1,18,8,1.5,6);
  steps(k,wall(-83,21,0,4),4,5,1.7,0);
  for(let i=0;i<8;i++)k.box(0x956044,-128+i*13,1.05,-36,8,1.4,6);
  for(const x of [-129,122])for(const z of [-42,43])k.tree(x,z,9);
}

function benteng(k,p){
  ramparts(k,p,true);
  // Stone casemates and the sentry post still standing above the bastion.
  for(const [x,z,w] of [[-41,-47,57],[27,-46,41],[6,43,49]]){
    k.box(0x65665e,x,2.3,z,w,4.6,10);
    k.box(0x778347,x,4.68,z,w+.2,.38,10.3);
    const f=wall(x,z-Math.sign(z)*5,z<0?0:pi,w);
    row(k,f,Math.floor(w/7),.42,2.65,3.55,{geo:round,trim:stone,color:0x252521});
  }
  for(const [x,z] of [[-38,24],[30,-21],[-22,-8]])for(const s of [-1,1]){
    k.box(0x8a816c,x,1.4,z+s*7,15,2.6,1.2);
    k.box(0x6b695c,x+s*7,1.2,z,1.3,2,14);
  }
  k.shape(octagon,0x989684,65,6.3,62,5.2,5.8,5.2);
  k.shape(tip,0xafa58e,65,10.9,62,5.9,3.6,5.9);
  for(let i=0;i<4;i++)k.frame(65,62,i*pi/2)(ink,0,6.6,2.39,1.12,1.95,.18);
  for(let i=0;i<12;i++)k.box(0xa39b83,48+i*1.3,.52+i*.15,53,1.35,.72+i*.3,3.2);
  for(const [x,z] of [[-34,-30],[-30,33],[36,32],[46,-25]])k.tree(x,z,11);
}

// Karian: a rock-fill embankment. On the flat map only its exposed downstream
// face rises. The spillway lies on the western abutment, towards the Ciujung.
function karian(k,p){
  const rock=0x968674,light=0xb3a491,concrete=0xc3c3b6;
  const sections=[[-235,38,9,22],[-155,94,32,98],[-70,101,39,106],[22,52,34,102],[105,31,23,50],[193,27,8,22]];
  function course([x,a,h,b],s,f){
    return [x,.35+h*(1-f),s*(5+f*((s>0?a:b)-5))];
  }
  for(let i=1;i<sections.length;i++){
    const l=sections[i-1],r=sections[i];
    for(const s of [-1,1]){
      const a=f=>course(l,s,f),b=f=>course(r,s,f);
      for(let n=0;n<6;n++){
        const f=n/6,g=(n+1)/6;
        facet(k,n%2?light:rock,[a(f),b(f),b(g),a(g)]);
        const u=a(f),v=b(f);
        k.beam(stone,u,v,.48);
      }
      const u=a(0),v=b(0);
      for(const q of [u,v])q[1]+=1.1;
      k.beam(white,u,v,.25);
    }
    facet(k,steel,[course(l,-1,0),course(r,-1,0),course(r,1,0),course(l,1,0)]);
    k.beam(gold,[l[0],l[2]+.5,0],[r[0],r[2]+.5,0],.12);
  }
  for(const a of [sections[0],sections.at(-1)]){
    facet(k,rock,[course(a,-1,1),course(a,1,1),course(a,1,0),course(a,-1,0)],[Math.sign(a[0]),0,0]);
  }
  const out=spot(p,-61168,25610,-.5),g=k.frame(out.x,out.z,out.yaw);
  const point=(x,y,z)=>{const [u,v]=at(out,x,z);return [u,y,v];};
  for(const x of [-22,0,22]){
    k.beam(concrete,point(x,1.65,-105),point(x,26,56),2.3);
    g(concrete,x,14,54,3.8,28,18);
    g(navy,x,30,54,3.3,10,5);
  }
  for(const x of [-11,11]){
    facet(k,0xaccdd0,[point(x-10,.6,-105),point(x+10,.6,-105),point(x+10,25,56),point(x-10,25,56)]);
    g(0x2b87b5,x,21,56,18,12,3);
    g(white,x,33.5,54,19,1.6,4);
    if(k.detail)for(let i=-2;i<=2;i++)k.beam(white,point(x+i*3,1,-105),point(x+i*3,25.4,55),.26);
  }
  g(navy,0,36,54,50,2,7);
  for(let i=0;i<4;i++)g(white,40+i*16,3,36,12,6,11);
  for(let i=0;i<4;i++)g(tile,40+i*16,6.4,36,13,.8,12);
}

const group='Banten';
export const rows=[
  {group,id:'pelabuhanMerak',name:'Pelabuhan Merak Â· Terminal Sosoro',alias:['Dermaga Eksekutif Merak','Feri Merak'],kind:'transit',h:23,pad:460,draw:sosoro,view:{scaled:false,minY:-9,zoom:325,bearing:268,pitch:42}},
  {group,id:'stasiunMerak',name:'Stasiun Merak',kind:'transit',h:21,pad:15,draw:stasiun,view:{zoom:61,bearing:160,pitch:24}},
  {group,id:'masjidBanten',name:'Masjid Agung Banten',alias:['Menara Masjid Agung Banten'],kind:'culture',parts:['menaraBanten'],h:25,pad:8,draw:masjid,view:{zoom:113,bearing:64,pitch:24}},
  {group,id:'surosowan',name:'Keraton Surosowan',alias:['Benteng Diamant'],kind:'culture',h:11,pad:5,draw:keraton,view:{zoom:388,bearing:172,pitch:52}},
  {group,id:'speelwijk',name:'Benteng Speelwijk',kind:'culture',h:13,pad:8,draw:benteng,view:{zoom:215,bearing:42,pitch:42}},
  {group,id:'karian',name:'Bendungan Karian',alias:['Waduk Karian'],kind:'landmark',h:41,pad:88,keep:(x,z)=>x< -205&&x> -310&&Math.abs(z)<148,draw:karian,view:{zoom:620,bearing:203,pitch:35}}
];
export const stationSites={'ka:MER':'stasiunMerak'};
