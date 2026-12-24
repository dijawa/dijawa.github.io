import * as THREE from 'three';
import { mass, vec, walls } from '../bumn/kit.js';
import { at, sign, soft } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { embankment, facet, hipped, pitched, round, row, spot, steps, wall } from '../kawasan/bogor.js';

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
  mercusuarAnyer:[-105127,-12216.5,-2.62,18,18,62,[[9,0,7.8,4.5,4.5,7.8,0,9,-4.5,7.8,-7.8,4.5,-9,0,-7.8,-4.5,-4.5,-7.8,-0,-9,4.5,-7.8,7.8,-4.5]]],
  nolAnyer:[-105163,-12259,-2.62,14,14,9,[[7,0,6.1,3.5,3.5,6.1,0,7,-3.5,6.1,-6.1,3.5,-7,0,-6.1,-3.5,-3.5,-6.1,-0,-7,3.5,-6.1,6.1,-3.5]]],
  masjidPandeglang:[-80879,14112,1.1605,48.4,41,31,[[-24.2,-17.4,23.4,-18.4,23.4,20.5,-24.2,20.5]]],
  alunPandeglang:[-80620,14210,-0.3016,192,198,17,[[-74,-84,8,-73,90,-58,96,-47,85.5,35,76,97,42,99,-60,87,-66,52,-73.6,30,-73.6,-32]]],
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
  // The reservoir is on the -v side. A straight crest from hill to hill.
  embankment(k,{from:-250,to:200,top:39,width:10,up:{run:2.2,drop:6,colors:[light,rock]},down:{run:2,drop:6,colors:[rock,light]},road:steel});
  for(const s of [-1,1])k.beam(white,[-245,40.1,s*4.7],[190,40.1,s*4.7],.25);
  if(k.detail)k.beam(gold,[-240,39.1,0],[190,39.1,0],.12);
  const out=spot(p,-61168,25610,-.5),g=k.frame(out.x,out.z,out.yaw);
  const point=(x,y,z)=>{const [u,v]=at(out,x,z);return [u,y,v];};
  // The gates stand at the shore of the reservoir, the chute runs west to the river.
  const bed=v=>Math.max(...[-22,0,22].map(u=>k.ground(...at(out,u,v)))),course=[[-90,31]];
  for(let v=-66;v<=174;v+=24)course.push([v,Math.min(course.at(-1)[1]-.4,bed(v)+1.2)]);
  for(let i=1;i<course.length;i++){
    const [a,y]=course[i-1],[b,h]=course[i];
    for(const x of [-22,0,22])k.beam(concrete,point(x,y+1,a),point(x,h+1,b),2.3);
    for(const x of [-11,11]){
      facet(k,0xaccdd0,[point(x-10,y,a),point(x+10,y,a),point(x+10,h,b),point(x-10,h,b)]);
      if(k.detail)for(let n=-1;n<=1;n++)k.beam(white,point(x+n*5,y+.2,a),point(x+n*5,h+.2,b),.26);
    }
  }
  for(const x of [-22,0,22])g(concrete,x,33,-94,3.8,20,14);
  for(const x of [-11,11]){g(0x2b87b5,x,35,-96,18,8,2);g(concrete,x,27,-95,18,9,6);g(white,x,40.6,-94,19,1.6,4);}
  g(navy,0,44.4,-94,50,3,7);
  for(let i=0;i<4;i++){
    const y=k.ground(...at(out,-60,-30+i*16));
    g(white,-60,y+2,-30+i*16,11,6,12);g(tile,-60,y+5.4,-30+i*16,12,.8,13);
  }
}

// Cikoneng: a twelve-sided iron tower of 1885, 58 m high, with its plaque and
// windows towards the sea. The quay in front marks kilometre nought.
const rough=new THREE.IcosahedronGeometry(.5),orb=new THREE.SphereGeometry(.5,14,10),dodeca=new THREE.CylinderGeometry(.5,.5,1,12).rotateY(pi/12);
const shaft=new THREE.CylinderGeometry(3.5/18.4,.5,1,12,1,true).rotateY(pi/12),pole=new THREE.CylinderGeometry(.5,.5,1,8);
function mercusuar(k,p){
  const {box,shape}=k,iron=0xf7f6f1,shade=0xdcdcd6,face=y=>(4.6-2.85*(y-.8)/51.2)*Math.cos(pi/12);
  shape(dodeca,stone,0,.2,0,13,.4,13);shape(dodeca,shade,0,.6,0,10.6,.5,10.6);
  shape(shaft,iron,0,26.4,0,9.2,51.2,9.2);
  if(k.detail)for(const y of [8,15,22,29,36,43])shape(dodeca,shade,0,y,0,(4.61-2.85*(y-.8)/51.2)*2,.12,(4.61-2.85*(y-.8)/51.2)*2);
  for(let i=0;i<9;i++){
    const y=9.4+i*4.8,f=k.frame(0,0,0),w=i>6?.7:1;
    f(iron,0,y,face(y)+.05,w+.5,1.5,.34);f(ink,0,y,face(y)+.16,w,1.05,.3);f(iron,0,y,face(y)+.2,.1,1.05,.3);
    if(i%2)k.frame(0,0,pi)(ink,0,y,face(y)+.02,.8,.9,.3);
  }
  // Arched door, its hood, the plaque and the lamp above.
  k.shape(round,shade,0,.85,face(2)+.12,2.5,3.7,.5);k.shape(round,0x2c5a60,0,.85,face(2)+.32,1.7,3.1,.4);
  box(iron,0,2.3,face(2)+.42,.12,2.9,.4);
  for(let i=-3;i<=3;i++)box(iron,i*.44,5.15-.045*i*i,face(5)+.2,.48,.2,.75);
  box(ink,0,6.4,face(6.4)+.1,2,1.35,.3);box(white,0,6.4,face(6.4)+.17,1.8,1.15,.3);
  sign(k,wall(0,0,0,2),'Z.M. WILLEM III',6.62,.3,'#20262b',face(6.4)+.36);sign(k,wall(0,0,0,2),'1885',6.12,.36,'#20262b',face(6.4)+.36);
  // Gallery on brackets, lantern and vane.
  for(let i=0;i<12;i++){const a=i*pi/6,r=k.frame(0,0,a);r(iron,0,51.3,1.95,.16,1.2,1);if(k.detail){r(iron,0,53.4,2.72,.09,1.2,.09);r(iron,0,53.95,2.65,1.45,.09,.09);r(iron,0,53.4,2.65,1.45,.06,.06);}}
  shape(dodeca,iron,0,52.4,0,5.8,.4,5.8);shape(dodeca,iron,0,53.2,0,3,1.3,3);
  shape(dodeca,0x7fa9b5,0,54.9,0,2.6,2.2,2.6);
  for(let i=0;i<6;i++)k.frame(0,0,i*pi/3)(iron,0,54.9,1.3,.12,2.2,.12);
  k.light(0xffe7a0,0,54.9,0,.9,1.3,.9);
  shape(dodeca,shade,0,56.1,0,3.3,.3,3.3);shape(dome,iron,0,56.2,0,3,2.4,3);shape(orb,iron,0,57.6,0,.6,.6,.6);box(ink,0,58.2,0,.07,1.2,.07);
  for(const [u,v,h] of [[-7.3,2.4,12],[7.2,-3.4,11],[-4,-7.4,10]])palm(k,u,v,h);
  shape(pole,white,6.6,4.5,4.4,.12,9,.12);box(0xd0202b,7.3,8.5,4.4,1.4,.45,.05);box(0xffffff,7.3,8.05,4.4,1.4,.45,.05);
  // Round terrace with the red letters and a globe held up in a hand.
  const {x,z}=spot(p,...plans.nolAnyer),buff=0xe3d2a0;
  shape(dodeca,stone,x,.3,z,13.6,.6,13.6);shape(drumA,buff,x,1,z,11.4,1.5,11.4);shape(drumA,0xf0e9d8,x,1.8,z,11,.12,11);
  for(const s of [-1,1])for(const t of [0,1])box(0x6a2f22,x-3.4+s*1.6,3.2,z-3.8+t*2.4,.3,2.8,.3);
  for(let i=0;i<7;i++)box(0x7a3828,x-5.1+i*.57,4.75,z-2.6,.14,.2,3.4);
  for(const t of [0,1])box(0x6a2f22,x-3.4,4.55,z-3.8+t*2.4,4,.22,.2);
  shape(taper,0xc98a5e,x-.6,3,z-.8,.9,2.4,.9);for(let i=0;i<4;i++)box(0xc98a5e,x-.6+Math.cos(i*pi/2)*.6,4.3,z-.8+Math.sin(i*pi/2)*.6,.3,1,.3);
  shape(orb,0x2a2522,x-.6,5.6,z-.8,3,3,3);shape(orb,0xc4592a,x-.35,5.75,z-.72,2.66,2.7,2.94);
  sign(k,wall(x,z+4.3,0,9),'Titik NOL Km',2.95,1.5,'#d8202a',0);sign(k,wall(x,z+4.3,pi,9),'Titik NOL Km',2.95,1.5,'#d8202a',.05);
  for(let i=-4;i<=4;i++)box(steel,x+i,2.05,z+4.25,.06,.5,.06);
}
const drumA=new THREE.CylinderGeometry(.5,.5,1,28);

// Ar-Rahman: twin square minarets behind a long arcade, green drums on top.
function masjidAgung(k){
  const {box}=k,disc=k.detail?drumA:octagon,ivory=0xf6efdf,sand=0xe2cda6,rust=0x7c3a2c,teal=0x1f5a57,green=0x1f8a6d;
  const crown=(x,z,w,d,y)=>{box(rust,x,y,z,w+.7,.35,d+.7);box(sand,x,y-.35,z,w+.35,.4,d+.35);};
  box(stone,0,.3,0,47,.6,35);
  // Side wings and the long front arcade below flat roofs.
  for(const s of [-1,1]){box(sand,s*17.3,2.9,-3,12,5,28);box(0xb7b2a5,s*17.3,5.45,-3,12.2,.2,28.2);crown(s*17.3,-3,12,28,5.3);row(k,wall(s*23.3,-3,s*pi/2,27),6,1.6,2.6,2.6,{geo:round,color:teal,trim:ivory});}
  box(sand,0,2.7,14,46.6,4.4,5.6);box(0xb7b2a5,0,5.12,14,46.6,.15,5.6);crown(0,14,46.6,5.6,5);
  row(k,wall(-14.2,16.8,0,17),4,1.3,2.8,2.6,{geo:round,color:teal,trim:ivory,step:4.3});row(k,wall(14.2,16.8,0,17),4,1.3,2.8,2.6,{geo:round,color:teal,trim:ivory,step:4.3});
  for(let i=0;i<9;i++)for(const s of [-1,1])if(i<4)box(teal,s*(5.7+i*4.3+(i>3?1:0)),2.7,16.85,.22,2.4,.12);
  for(const s of [-1,1])for(let i=0;i<(k.detail?30:0);i++)box(ivory,s*(5.2+i*.6),1,17.6,.14,.7,.14);
  for(const s of [-1,1])box(ivory,s*14,1.4,17.6,18.2,.14,.26);
  box(sand,-21.4,3.6,15.2,4.6,6.6,4.8);crown(-21.4,15.2,4.6,4.8,7.1);box(teal,-21.4,3.6,17.66,2,3.6,.12);
  // Hall of two tiers with the golden dome.
  box(sand,0,5.6,-1.5,24,10.4,23);crown(0,-1.5,24,23,10.8);box(ivory,0,12.1,1,17,2.4,16);crown(0,1,17,16,13.4);
  for(const s of [-1,1]){row(k,wall(s*6.7,10,0,5),1,5.9,3.6,3,{geo:round,color:teal,trim:ivory});box(teal,s*6.6,9.8,10.05,4.4,.9,.14);row(k,wall(s*12,-1.5,s*pi/2,22),5,6,2.2,3,{geo:round,color:teal,trim:ivory});}
  row(k,wall(0,-13,pi,22),5,6,2.2,3,{geo:round,color:teal,trim:ivory});
  k.shape(disc,ivory,-.3,14,2.6,11.8,1,11.8);k.shape(dome,0xc79a2e,-.3,14.4,2.6,11.4,10.4,11.4);
  if(k.detail)for(let i=0;i<8;i++)for(let j=0;j<4;j++){const q=a=>[-.3+5.76*Math.cos(a)*Math.cos(i*pi/4),14.4+5.26*Math.sin(a),2.6+5.76*Math.cos(a)*Math.sin(i*pi/4)];k.beam(0xa87c22,q(j*pi/8),q((j+1)*pi/8),.06);}
  k.beam(gold,[-.3,19.5,2.6],[-.3,21.6,2.6],.09);k.shape(orb,gold,-.3,20.6,2.6,.6,.6,.6);
  // Portal: stepped frames around a lattice and a pointed door.
  box(sand,0,5.6,17.1,8,10.4,3.6);crown(0,17.1,8,3.6,10.9);
  for(const [w,h,o,c] of [[5.6,8,.06,ivory],[4.9,7.6,.14,rust],[4.6,7.4,.22,ivory],[3.7,6.9,.3,teal]])box(c,0,.6+h/2,18.9+o,w,h,.14);
  if(k.detail)for(let i=-3;i<=3;i++)box(green,i*.5,6,19.32,.08,2.8,.05);
  for(let i=0;i<4;i++)box(green,0,4.9+i*.7,19.32,3.4,.08,.05);
  k.shape(round,ivory,0,.6,19.3,3.3,4.3,.16);k.shape(round,0x2b2320,0,.6,19.42,2.7,3.9,.12);
  for(const s of [-1,1])box(ink,s*3.3,4,19,.4,1,.4);
  steps(k,wall(0,18.9,0,6),6,4,.7,0,.4);
  sign(k,wall(0,18.9,0,8),'MASJID AGUNG AR-RAHMAN',9.85,.5,'#6b3022',.06);sign(k,wall(0,18.9,0,8),'KABUPATEN PANDEGLANG',9.2,.4,'#6b3022',.06);
  for(const s of [-1,1]){
    const x=s*9.6,z=11.6,tier=(w,y,h)=>box(ivory,x,y+h/2,z,w,h,w);
    tier(5.8,.6,16.8);crown(x,z,5.8,5.8,17.4);tier(5.1,17.4,7.6);crown(x,z,5.1,5.1,25);tier(3.6,25,2.4);crown(x,z,3.6,3.6,27.4);
    k.shape(disc,green,x,28.3,z,3.7,1.5,3.7);k.shape(dome,green,x,29,z,3.7,1.9,3.7);
    for(let i=0;i<(k.detail?4:2);i++){
      const f=k.frame(x,z,i*pi/2),at2=(y,w,h,c,o,u=0)=>f(c,u,y,o,w,h,.12);
      at2(13.2,1.5,3.4,teal,2.94);if(k.detail)for(let j=-2;j<=2;j++)at2(9.4,.2,3.6,sand,2.94,j*.36);else at2(9.4,1.8,3.6,sand,2.94);
      f(ivory,0,21,2.6,1.9,6,.18);k.shape(round,teal,x+Math.sin(i*pi/2)*2.74,20.4,z+Math.cos(i*pi/2)*2.74,1.2,2.4,.12,i*pi/2);
      at2(19.1,1.2,1.7,sand,2.74);for(let j=-1;j<=1;j+=k.detail?1:3)at2(23.6,.22,1.4,teal,2.72,j*.6);
      k.shape(round,teal,x+Math.sin(i*pi/2)*1.84,25.7,z+Math.cos(i*pi/2)*1.84,.9,.9,.1,i*pi/2);
    }
  }
  box(0x7d2f28,-13.6,.7,19.6,16.5,.6,1);box(0x7d2f28,13.6,.7,19.6,16.5,.6,1);for(const s of [-1,1]){box(0x4c7a3a,s*13.6,1.3,19.6,16.3,.7,.8);for(const u of [6.4,14.5])palm(k,s*u,19.6,4.6);}
}

// Pandeglang's square from the satellite: a football field between two gardens,
// the long pavilion in the west, sports courts and plazas in the east.
function alunPandeglang(k,p){
  const {box,shape}=k,disc=k.detail?drumA:octagon,body=k.detail?orb:rough,lawn=0x6f9743,pave=0xd9cbb2,brick=0xb5653f,wood=0x5f4632;
  const flat=(c,u,v,w,d,y=.5,yaw=0)=>k.frame(u,v,yaw)(c,0,y/2,0,w,y,d);
  mass(k,p.path,0,.3,{style:'plain',wall:stone,roof:lawn,parapet:0});
  flat(0x9a7d54,-13,4.3,60,49,.42);flat(0x86a24d,-13,4.3,44,33,.56);
  for(const [u,v,w,d] of [[-13,-19.6,58,.3],[-13,28.2,58,.3],[-42,4.3,.3,47.8],[16,4.3,.3,47.8],[-13,4.3,.3,47.8]])flat(0xf1eee2,u,v,w,d,.7);
  shape(disc,0xf1eee2,-13,.32,4.3,12,.62,12);shape(disc,0x86a24d,-13,.35,4.3,11.4,.66,11.4);
  for(const s of [-1,1]){const u=-13+s*28.6;for(const t of [-1,1])box(0xffffff,u,1.7,4.3+t*3.6,.16,2.5,.16);box(0xffffff,u,2.95,4.3,.16,.16,7.3);}
  flat(0xb4553b,-39.4,3,3,46,.78);flat(0x3f7f45,-50,3,7.6,52,.5);flat(0xa7b0b5,-59.6,-1,4,100,.55);
  // Clipped hedges, round gardens and their paths.
  for(const [v,a,b] of [[-23.6,-52,19],[37.2,-46,28]])for(let u=a;u<b;u+=8.2)if(Math.abs(u+4+17)>5)box(0x5c5a35,u+4,1.1,v,7.4,1.7,2);
  for(const [v,d,c] of [[-51.3,1,brick],[62,-1,pave]]){
    flat(pave,-17,v+d*13,2.4,20);shape(disc,pave,-17,.3,v,15.4,.6,15.4);shape(disc,0x6c8f3e,-17,.42,v,7,.7,7);shape(disc,brick,-17,.8,v,3.6,1,3.6);
    if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4+.4;box(0x5f8b3b,-17+Math.sin(a)*2.6,1.1,v+Math.cos(a)*2.6,1.1,.8,1.1);if(i%2)box(wood,-17+Math.sin(a)*6.6,.95,v+Math.cos(a)*6.6,1.9,.35,.7);}
    k.tree(-17,v,6);
  }
  for(const s of [-1,1])for(let i=0;i<5;i++)flat(brick,-17+s*(9+i*3.6),-51+3*Math.sin(i*1.3),4,2,.5,s*.5*Math.cos(i*1.3));
  for(const v of [-26.1,32.1]){shape(disc,0xd7b277,-40,.36,v,12,.7,12);for(const s of [-1,1])box(0xf4f2ea,-40+s*2.2,1,v,.8,.9,4.4);box(0xf4f2ea,-40,1,v,3.8,.9,.8);}
  // Pavilion of the square: 59 m of tiled roof on posts, open to the field.
  box(0xd8d0c0,-68.4,.8,-1.4,8.4,1,58);hipped(k,-68.4,-1.4,8.8,58,5.2,3.1,0x93402d,{over:1.1});pitched(k,-68.4,2,10.6,9,6.4,2.7,0x93402d);
  facet(k,ivoryP,[[-63,6.4,-2.2],[-63,6.4,6.2],[-63,8.9,2]],[1,0,0]);
  for(let i=0;i<13;i+=k.detail?1:3)for(const s of [-1,1])box(ivoryP,-68.4+s*3.9,3.2,-29+i*4.6,.4,3.9,.4);
  box(ivoryP,-72.2,2.4,-1.4,.3,2.6,56);for(let i=0;i<3;i++)box(0xbdb6a6,-62.9+i*.7,.9-i*.22,-1.4,.7,1.1-i*.25,56);
  hipped(k,-69.6,-61,5,11.6,3.6,1.2,0x9aa1a3);box(ivoryP,-69.6,1.9,-61,4.4,3.3,11);
  // Courts, in the colours of the satellite picture.
  const court=(u,v,w,d,yaw,out,inner)=>{flat(out,u,v,w,d,.5,yaw);const g=k.frame(u,v,yaw);for(const [a,b,e,f] of inner){g(0xf4f4ee,a,.33,b,e+.4,.6,f+.4);g(0x3f5f94,a,.36,b,e,.64,f);if(k.detail)g(0xf4f4ee,a,.38,b,e,.66,.16);}return g;};
  court(61,-42.4,31.4,27,-.09,0xe09a5c,[[-7.6,0,8.6,17.4],[7.6,0,8.6,17.4]]);
  for(const [u,v,w,d,out,ring] of [[54,-11.6,14.6,28,0x5b7396,0xd3bf62],[47.4,42.6,19.4,40,0xb7634d,0xd98d55]]){
    const g=court(u,v,w,d,-.08,out,[[0,0,w-3.4,d-5]]);
    for(const s of [-1,1]){g(ring,0,.4,s*(d/2-5.2),4.2,.7,5.4);g(steel,0,1.9,s*(d/2-.8),.24,3.4,.24);g(0xffffff,0,3.7,s*(d/2-1.7),1.9,1.2,.12);g(orange,0,3.4,s*(d/2-2.1),.5,.07,.5);}
  }
  // Civic plazas: pale paving, a stage, and steps towards the road.
  flat(pave,49,16,29,14,.6,-.13);flat(0xa79c8c,49,16,13,7,.74,-.13);
  flat(0xe6dccb,73,20,24,17,.6,-.13);for(let i=0;i<4;i++)flat(0xd1c5b1,82.5+i*.8,21,1,30-i,.95-i*.2,-.03);
  flat(0xece4d4,73,19.8,21,1,2.6,-.17);
  flat(pave,46.4,80,23,25,.55,-.12);for(const a of [pi/4,-pi/4])flat(0x9b8f7c,46.4,80,27,1.6,.7,a-.12);shape(disc,0x9b8f7c,46.4,.4,80,8,.8,8);
  for(let i=0;i<6;i++){const g=k.frame(38+i*3.4,62.6,-.1);g(white,0,1.9,0,.4,2.9,.4);}box(white,46.4,3.4,62.5,18,.35,.6);
  for(const [u,v,c] of [[40,74,0xd84d3b],[53,86,0x3a7fb8]]){box(c,u,1.6,v,.3,2.2,.3);k.beam(0xf0b83a,[u,2.7,v],[u+3,.7,v+.6],.4);box(c,u-1,2.7,v,2,.2,1.6);}
  // Clock tower by the northern road.
  flat(0xd9a996,30.7,-64,13,12,.55,-.44);
  const t=k.frame(30.7,-64,-.44);t(stone,0,1.1,0,3.4,1.4,3.4);t(ivoryP,0,4.6,0,1.9,6,1.9);t(0x93402d,0,7.8,0,2.5,.4,2.5);t(ivoryP,0,9.1,0,2.2,2.2,2.2);
  for(let i=0;i<4;i++){const a=i*pi/2-.44;shape(dial,0xffffff,30.7+Math.sin(a)*1.12,9.1,-64+Math.cos(a)*1.12,1.6,1.6,.1,a);const f=k.frame(30.7,-64,a);f(ink,0,9.35,1.2,.1,.6,.06);f(ink,.2,9.1,1.2,.45,.1,.06);}
  hipped(k,30.7,-64,2.4,2.4,10.3,1.6,0x93402d,{yaw:-.44,over:.4});
  // The one-horned rhino of Ujung Kulon.
  const u=14,v=87,hide=0x59605f;flat(0xe6d3c0,u,v,12,10,.55,-.42);box(0xf3efe6,u,1.3,v,5.6,2,3);box(stone,u,2.4,v,5,.25,2.5);
  shape(body,hide,u,4.4,v,4.4,2.5,2.1);shape(body,hide,u+1.5,4.5,v,1.9,2.6,2.2);shape(body,hide,u-1.5,4.4,v,1.9,2.5,2.2);shape(body,hide,u+2.6,4.2,v,2,1.4,1.2);
  for(const a of [-1.4,1.4])for(const s of [-1,1])box(hide,u+a,3.1,v+s*.6,.6,1.4,.55);k.shape(tip,0xe8e2d0,u+3.3,5.1,v,.4,1.1,.4);for(const s of [-1,1])k.shape(tip,hide,u+2.1,5.1,v+s*.45,.35,.7,.35);
  for(const [x,z,h] of [[-46,-66,10],[-34,-70,9],[-28,-72,11],[-4,-66,10],[6,-62,9],[13,-50,9],[16,-36,11],[25,-34,10],[27,-20,9],[29,-12,11],[28,-2,10],[40,-60,9],[82,-34,11],[78,-16,9],[74,-4,10],[74,34,10],[64,30,9],[25,46,10],[22,56,11],[8,74,10],[-26,78,8],[-40,72,8],[-52,52,10],[-55,66,9],[26,82,10],[64,54,11],[66,72,9],[70,88,8],[-48,-40,8]])k.tree(x,z,h);
}
const ivoryP=0xf1eadb,dial=new THREE.CylinderGeometry(.5,.5,1,18).rotateX(pi/2);

const group='Banten';
export const rows=[
  {group,id:'pelabuhanMerak',name:'Pelabuhan Merak · Terminal Sosoro',alias:['Dermaga Eksekutif Merak','Feri Merak'],kind:'transit',h:23,pad:460,draw:sosoro,view:{scaled:false,minY:-9,zoom:325,bearing:268,pitch:42}},
  {group,id:'stasiunMerak',name:'Stasiun Merak',kind:'transit',h:21,pad:15,draw:stasiun,view:{zoom:61,bearing:160,pitch:24}},
  {group,id:'masjidBanten',name:'Masjid Agung Banten',alias:['Menara Masjid Agung Banten'],kind:'culture',parts:['menaraBanten'],h:25,pad:8,draw:masjid,view:{zoom:113,bearing:64,pitch:24}},
  {group,id:'surosowan',name:'Keraton Surosowan',alias:['Benteng Diamant'],kind:'culture',h:11,pad:5,draw:keraton,view:{zoom:388,bearing:172,pitch:52}},
  {group,id:'speelwijk',name:'Benteng Speelwijk',kind:'culture',h:13,pad:8,draw:benteng,view:{zoom:215,bearing:42,pitch:42}},
  {group,id:'karian',base:33.5,name:'Bendungan Karian',alias:['Waduk Karian'],kind:'landmark',h:47,pad:88,keep:(x,z)=>x< -205&&x> -310&&Math.abs(z)<148,draw:karian,view:{zoom:620,bearing:203,pitch:35}},
  {group,id:'mercusuarAnyer',name:'Mercusuar Cikoneng · Anyer',alias:['Mercusuar Anyer','Titik Nol Jalan Raya Pos'],kind:'landmark',h:60,parts:['nolAnyer'],pad:3,draw:mercusuar,view:{zoom:88,bearing:-128,pitch:14}},
  {group,id:'masjidPandeglang',name:'Masjid Agung Ar-Rahman Pandeglang',kind:'culture',h:32,pad:3,draw:masjidAgung,view:{zoom:78,bearing:52,pitch:17}},
  {group,id:'alunPandeglang',name:'Alun-Alun Pandeglang',alias:['Tugu Jam Pandeglang','Patung Badak Bercula Satu'],kind:'park',h:15,pad:3,draw:alunPandeglang,view:{zoom:205,bearing:18,pitch:48}}
];
export const stationSites={'ka:MER':'stasiunMerak'};
