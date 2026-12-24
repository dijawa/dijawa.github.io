import * as THREE from 'three';
import { sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../kawasan/bogor.js';

// Local frames from OpenStreetMap ways; the lotus tower stands on its node.
// The front of each building faces +z. Dimensions in metres. Heights and
// details above the plans are estimates from photographs.
export const plans={
  tegalKA:[255366.47,75852.54,-1.5645,83.8,11.7,15,[[-41.9,1.3,-41.9,-5.9,41.9,-5.9,41.9,-.4,30.3,-.4,30.3,.9,4.2,.9,4.2,5.9,-7.2,5.9,-7.2,1.3]]],
  peronTegal:[255382.21,75853.11,-1.5645,85.4,18.7,8,[[-42.7,9.4,-42.7,-9.2,42.7,-9.4,42.7,9.2]]],
  birao:[255259.7,75778.52,.0213,106.5,27.5,20,[[-53.3,-13.7,-53.3,8.3,-12,8.3,-12,13.7,11.8,13.7,11.7,8.4,53.3,8.4,53.3,-13.7,14.6,-13.7]]],
  museumBatik:[314357.83,77097.83,-2.2109,49.4,39.3,13,[[-24.3,17.8,22.6,19.6,24.7,-19.6,-24.7,-19.6]]],
  pwtKA:[264157.99,136844.48,1.7075,88.1,14,11,[[44,-7,44,3.2,3.2,3.2,3.2,7,-18.7,7,-18.7,2.4,-44,2.5,-44,-7]]],
  peronPwt:[264145.29,136890.01,1.7075,181.5,42.5,8,[[-.6,11.8,-.7,21.2,-90.7,21.2,-90.6,-21.2,33.3,-21.2,33.2,-9.3,90.7,-9.3,90.7,9.5,87.4,9.5,87.4,11.8]]],
  cilacapKA:[240373.03,171879.24,1.5538,68.4,28.4,22,[[34.2,-14.2,34.2,7.8,18.5,7.8,18.5,14.2,-14.3,14.2,-14.3,7.5,-34.2,7.5,-34.2,-14.2]]],
  teratai:[265333.45,138204.81,0,46,46,117,[[-9.5,-23,9.5,-23,23,-9.5,23,9.5,9.5,23,-9.5,23,-23,9.5,-23,-9.5]]]
};
Object.assign(footprints,plans);
const group='Jawa Tengah Barat',pi=Math.PI,white=0xf5f3ea,cream=0xf0d9a4,stone=0xb5b3a8,dado=0x5a5f63,glass=0x33505f,
  tile=0x66352a,rust=0x582d24,steel=0x6a757d,dark=0x2d3338,red=0xd3262b,blue=0x24418c,wood=0x6a4630;
const post=new THREE.CylinderGeometry(.5,.5,1,14);

// Platform roof on two lines of posts beside the tracks.
function canopy(k,x,z,len,wide,y,color,lines){
  pitched(k,x,z,len,wide,y,1.1,color);
  const n=Math.round(len/(k.detail?9:18));
  for(const v of lines)for(let i=0;i<=n;i++){
    const u=x-len/2+2+i*(len-4)/n;
    k.box(steel,u,y/2,v,.26,y,.26);
    if(k.detail)for(const s of [-1,1])k.beam(steel,[u,y-1.3,v],[u+s*1.3,y,v],.07);
  }
}
const kai=(k,x,y,z,name,h=1.5)=>{
  sign(k,wall(x,z,0,10),'KAI',y,h,'#2b4aa0',.1,-h*2);
  sign(k,wall(x,z,0,10),name,y,h*.86,'#f4f4f2',.1,h*2.1);
};

// Tegal: long low wings, a two-storey hall with an arched window and a roof lantern.
function tegal(k){
  const {box}=k;
  for(const [x,w] of [[-26,31.8],[23.6,36.6]]){
    box(white,x,2.4,-2.6,w,4.8,6.4);
    box(dado,x,.6,-2.6,w+.16,1.2,6.56);
    pitched(k,x,-2.4,w+1.4,9.6,4.7,2.9,tile);
    pitched(k,x,-2.4,w*.5,4.6,6.5,1.65,rust);
    row(k,wall(x,.6,0,w),Math.round(w/4),1.2,1.9,2.4,{color:glass,trim:white});
    box(steel,x,3.75,2.5,w,.2,3.8);
    for(let i=0;i<=5;i++)box(white,x+(i/5-.5)*(w-1),1.85,4.2,.26,3.7,.26);
  }
  box(white,-1.5,2.3,0,18,4.6,11.8);
  box(dado,-1.5,.65,.05,18.2,1.3,11.9);
  row(k,wall(-1.5,5.9,0,18),5,.1,2.5,3.6,{color:dark,trim:stone,geo:round,step:3.45});
  box(0x2f6fa3,-1.5,3.9,6.2,3.4,.7,.2);
  box(steel,-1.5,4.75,1.3,19.4,.3,14);
  // Upper hall with cut corners.
  box(white,-1.5,7.4,0,12.6,5.4,9.4);
  box(white,-1.5,7.4,0,15,5.4,6.2);
  for(const s of [-1,1]){
    facet(k,white,[[-1.5+s*6.3,4.8,4.7],[-1.5+s*7.5,4.8,3.1],[-1.5+s*7.5,10.1,3.1],[-1.5+s*6.3,10.1,4.7]],[s,0,1]);
    row(k,wall(-1.5+s*4.4,4.7,0,3),1,5.6,2.3,3.2,{color:glass,trim:0xffffff});
    row(k,wall(-1.5+s*7.5,0,s*pi/2,6),2,6.2,1.1,2.1,{color:glass,trim:0xffffff,step:2.6});
    box(wood,-1.5+s*7.4,9.6,0,1.6,.24,8);
  }
  row(k,wall(-1.5,4.7,0,5),1,5.6,3.5,3.9,{color:glass,trim:0xffffff,geo:round});
  for(let i=-1;i<=1;i++)box(white,-1.5+i*1.1,7.2,5.05,.12,3.2,.12);
  hipped(k,-1.5,0,15.4,10.4,10.1,4.6,tile,{over:1.2});
  facet(k,tile,[[-4.4,10.2,6],[-1.5,11.9,6],[-1.5,11.9,2.6],[-4.4,10.2,4.2]]);
  facet(k,tile,[[1.4,10.2,6],[-1.5,11.9,6],[-1.5,11.9,2.6],[1.4,10.2,4.2]]);
  facet(k,white,[[-3.9,10.1,5.8],[.9,10.1,5.8],[-1.5,11.6,5.8]],[0,0,1]);
  box(stone,-1.5,14.6,0,2.7,1.1,1.8);
  hipped(k,-1.5,0,3,2.1,15.1,1.3,rust,{over:.55});
  box(dark,-1.5,17,0,.09,1.8,.09);
  kai(k,-.6,5.5,6.6,'Tegal',1.35);
  box(stone,9.5,5.5,13,.11,11,.11);
  for(let i=0;i<2;i++)box(i?red:white,10.7,9.7+i*.75,13,2.3,.75,.06);
  box(0x8f9698,0,.35,-7.6,84,.7,3);
  box(0xe4b63c,0,.72,-8.8,84,.05,.22);
  canopy(k,.7,-15.8,85,18.4,6.7,0x7d868a,[-7.3,-23.6]);
}

// Birao, the office of the Semarang–Cheribon steam tram: arcades between towers.
function birao(k){
  const {box}=k,roof=0x633329;
  for(const s of [-1,1]){
    const x=s*34;
    box(white,x,5.3,-2.7,38.4,10.6,18);
    box(dado,x,.55,-2.7,38.7,1.1,18.3);
    pitched(k,x,-2.7,39.6,20,10.5,5.6,roof);
    for(const [z,yaw] of [[6.3,0],[-11.7,pi]]){
      row(k,wall(x,z,yaw,37),k.detail?11:6,1.1,2.1,3.7,{color:0x3a4a50,trim:0xffffff,geo:round});
      row(k,wall(x,z,yaw,37),k.detail?11:6,6.6,2.1,2.5,{color:glass,trim:0xffffff});
      box(white,x,5.9,z*1.04,38.6,.35,1.1);
    }
    if(k.detail)for(let i=-1;i<=1;i++){
      box(white,x+i*11,12.7,4.5,2.6,2,3);
      row(k,wall(x+i*11,6,0,2),1,12,1.5,1.1,{color:glass});
      pitched(k,x+i*11,4,3.8,3.4,13.6,1,roof,pi/2);
    }
    // Square stair towers with a stepped crown on both sides of the entrance.
    box(white,s*14,8.8,-1,7.6,17.6,12);
    box(dado,s*14,.55,-1,7.9,1.1,12.3);
    box(white,s*14,18.6,-1.6,6,2,8.4);
    box(stone,s*14,17.6,-1,8.2,.45,12.6);
    box(stone,s*14,19.7,-1.6,6.5,.3,8.9);
    row(k,wall(s*14,5,0,7),1,1.4,2.2,4,{color:glass,trim:0xffffff,geo:round});
    row(k,wall(s*14,5,0,7),1,7.4,2,4.4,{color:glass,trim:0xffffff});
    row(k,wall(s*14,5,0,5),3,14.2,.7,1.4,{color:dark});
    row(k,wall(s*17.8,-1,s*pi/2,10),2,12.7,1.2,2,{color:glass});
    // End pavilions.
    box(white,s*50.8,6,-2.7,5,12,21.5);
    pitched(k,s*50.8,-2.7,23,6.6,12,3,roof,pi/2);
    row(k,wall(s*50.8,8.05,0,4),1,6.8,2,3,{color:glass,trim:0xffffff,geo:round});
  }
  box(white,0,6.6,1,20.8,13.2,24);
  box(dado,0,.55,1,21,1.1,24.3);
  hipped(k,0,0,21,23,13.2,5,roof,{over:.6});
  row(k,wall(0,13,0,20),5,1.1,2.4,4.1,{color:0x3a4a50,trim:0xffffff,geo:round});
  row(k,wall(0,13,0,20),5,7.4,2.3,3.6,{color:glass,trim:0xffffff});
  box(wood,0,5.9,15.2,9.6,.35,4.6);
  for(const s of [-1,1]){
    box(white,s*4.2,3,16.9,.45,5.7,.45);
    box(white,s*9.7,7.4,13.2,1,13.6,.7);
  }
  steps(k,wall(0,13.2,0,8),8,4,1.05,0,.5);
  box(white,0,-.2+7.05,14,20,.24,1.7);
}

// Former town hall: one tiled storey around a court, a bowed bay over the door.
function batik(k){
  const {box}=k,pebble=0x3c3b3a,roof=0x8c3d27;
  box(0xb9b4a6,0,.12,-1,46,.24,36);
  const wing=(x,z,w,d,turn,open=[1])=>{
    box(cream,x,3.4,z,w,6.8,d);
    box(pebble,x,.75,z,w+.2,1.5,d+.2);
    box(white,x,5.7,z,w+.24,.18,d+.24);
    hipped(k,x,z,w,d,6.8,Math.min(w,d)*.27,roof,{over:1});
    const long=turn?d:w,n=Math.round(long/3.4);
    for(const s of open){
      const f=turn?wall(x+s*w/2,z,s*pi/2,long):wall(x,z+s*d/2,s>0?0:pi,long);
      row(k,f,n,1.8,1.75,2.7,{color:0x4b3a2d,trim:cream});
      row(k,f,n,4.75,1.75,.55,{color:0x4b3a2d});
    }
  };
  wing(0,12.5,46,11,false,[1,-1]);
  wing(0,-14,46,10,false,[1,-1]);
  for(const s of [-1,1])wing(s*18,-.7,10,16,true,[-1,1]);
  box(0x7d9857,0,.3,-1,23,.16,13);
  // Entrance pavilion.
  box(cream,0,4.8,14.5,13.6,9.6,10);
  box(pebble,0,.75,14.5,13.8,1.5,10.2);
  hipped(k,0,12.4,14,9.6,9.7,2.6,roof,{over:.7});
  for(const s of [-1,1]){
    box(cream,s*5.9,4.9,19.7,1.8,9.8,1.2);
    box(pebble,s*5.9,.8,19.72,1.95,1.6,1.3);
    box(white,s*5.9,9.1,19.7,2.1,.3,1.5);
    k.shape(post,cream,s*5.9,9.85,19.7,1.5,1,1.3);
    if(k.detail)for(let i=0;i<4;i++)box(0xdcc48c,s*5.9,6.4+i*.55,19.75,1.9,.12,1.25);
  }
  // Bow window of five lights.
  const bow=u=>19.6+1.5*(1-(u/5)**2);
  for(let i=0;i<5;i++){
    const a=-4.6+i*1.84,b=a+1.84,m=(a+b)/2,yaw=-Math.atan2(bow(b)-bow(a),b-a),f=k.frame(m,(bow(a)+bow(b))/2,yaw);
    f(cream,0,4.35,-.6,1.95,.9,1.5);f(0x4b3a2d,0,6,-.6,1.6,2.4,1.4);f(cream,0,7.45,-.6,1.95,.6,1.5);
    f(cream,-.92,6,-.55,.2,2.4,1.5);f(cream,.92,6,-.55,.2,2.4,1.5);f(cream,0,6.4,.12,1.8,.1,.12);
  }
  box(0x8a6a3a,0,8.5,19.55,9.6,1.7,.6);
  sign(k,wall(-1.7,19.9,0,4),'MUSEUM',9.02,.42,'#ffffff',.05);
  sign(k,wall(0,19.9,0,8),'BATIK',8.25,.95,'#ffffff',.05);
  // Segmental parapet.
  const top=u=>9.7+1.25*(1-(u/6.6)**2);
  for(let i=0;i<10;i++){
    const a=-6.6+i*1.32,b=a+1.32;
    facet(k,cream,[[a,9.3,20],[b,9.3,20],[b,top(b),20],[a,top(a),20]],[0,0,1]);
    facet(k,white,[[a,top(a),20.35],[b,top(b),20.35],[b,top(b),19],[a,top(a),19]]);
    facet(k,white,[[a,top(a)-.3,20.35],[b,top(b)-.3,20.35],[b,top(b),20.35],[a,top(a),20.35]],[0,0,1]);
    facet(k,cream,[[a,9.3,19],[b,9.3,19],[b,top(b),19],[a,top(a),19]],[0,0,-1]);
  }
  box(dark,0,1.9,19.6,3,3.4,.2);
  for(const s of [-1,1])for(let i=0;i<2;i++)box(cream,s*(2.2+i*.8),2,19.7+i*.3,.5,3.7,.4);
  steps(k,wall(0,19.6,0,6),6,3,.6,0,.45);
  box(stone,0,12.8,18.5,.1,4.4,.1);
  for(let i=0;i<2;i++)box(i?red:white,.95,13.5+i*.55,18.5,1.8,.55,.05);
}

// Purwokerto: a flat grey verandah before the hipped hall, long platform roofs.
function purwokerto(k){
  const {box}=k,grey=0x7e868a;
  for(const [x,w] of [[-31.4,25],[23.6,40.6]]){
    box(white,x,2.3,-2.2,w,4.6,9.4);
    box(dado,x,.55,-2.2,w+.16,1.1,9.56);
    pitched(k,x,-2.2,w+1,11.6,4.6,2.5,tile);
    row(k,wall(x,2.5,0,w),Math.round(w/4.2),1.3,2.2,2.2,{color:glass,trim:0xffffff});
  }
  box(white,-7.8,3,-1.2,22,6,11.4);
  hipped(k,-7.8,-1,22,12,6.1,3.9,tile,{over:1.5});
  row(k,wall(-7.8,4.5,0,20),5,.2,3,3.1,{color:dark,trim:stone});
  box(grey,-7.8,4.55,9.2,38,.95,10.2);
  box(0xc9cccc,-7.8,5.06,9.2,37.6,.1,9.8);
  for(let i=0;i<=6;i++){
    const x=-26+i*6.1;
    box(0x8d9497,x,2.05,13.4,.85,4.1,.85);
    box(0x8d9497,x,2.05,6,.6,4.1,.6);
    if(i<6&&i!==3){
      box(0xb39a62,x+3.05,1.25,13.5,5.2,.1,.12);
      box(0xb39a62,x+3.05,.3,13.5,5.2,.1,.12);
      if(k.detail)for(let j=0;j<9;j++)box(0xb39a62,x+.8+j*.56,.78,13.5,.08,.9,.08);
    }
  }
  kai(k,-4.6,5.75,13.9,'Purwokerto',1.35);
  box(0x92989a,-46,.35,-9.4,178,.7,4.4);
  box(0xe4b63c,-46,.72,-11.4,178,.05,.24);
  box(0x92989a,-46,.35,-25.4,178,.7,2.6);
  canopy(k,-46,-9.6,176,6.6,5.8,0x7d868a,[-8.2]);
  canopy(k,-46,-25.4,176,8.6,5.8,0x7d868a,[-25.4]);
}

// Cilacap, rebuilt in 1943: a flat colonnade and a clock tower.
function cilacap(k){
  const {box}=k,pale=0xe9edf1,trim=0x8f9aa6;
  for(const [x,w] of [[-24.6,19],[26.4,15.6]]){
    box(pale,x,2.1,3.9,w,4.2,7);
    box(dado,x,.5,3.9,w+.14,1,7.14);
    pitched(k,x,3.9,w+.8,8.6,4.2,1.7,0x874233);
    row(k,wall(x,7.4,0,w),Math.round(w/3.6),1.3,1.9,1.7,{color:glass,trim:0xffffff});
  }
  box(pale,2.1,4.4,5.6,32.8,8.8,10.6);
  box(dado,2.1,.6,5.6,33,1.2,10.8);
  box(pale,2.1,8.9,7.3,34,1.1,14.6);
  box(trim,2.1,9.5,7.3,34.5,.24,15.1);
  for(let i=0;i<9;i++){
    if(i===4)continue;
    const x=-13.6+i*3.93;
    box(pale,x,4.3,13.7,.95,8.4,.95);
    box(dado,x,.9,13.7,1.05,1.8,1.05);
    if(i<8)row(k,wall(x+1.96,10.9,0,3),1,2.2,1.5,4.2,{color:glass,trim:0xffffff});
  }
  // Fins over the entrance and its canopy.
  for(let i=0;i<7;i++)box(i%2?dark:0xffffff,-.3+i*.78,6.6,11.3,.4,3,.9);
  box(dark,2.1,1.9,11,4.4,3.7,.2);
  box(trim,2.1,4.4,13.8,8.6,.4,6.6);
  for(const s of [-1,1])k.shape(post,pale,2.1+s*3.4,2.1,16.2,.42,4.2,.42);
  sign(k,wall(2.1,14.95,0,16),'STASIUN CILACAP',9.95,1.05,'#c2322b',.06);
  // Tower, slightly battered, with its round clock.
  const at=(y,s,t)=>[-17.2+s*(2.7-y*.026),y,9.6+t*(2.5-y*.024)];
  for(const [a,b] of [[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])
    facet(k,pale,[at(0,...a),at(0,...b),at(21,...b),at(21,...a)],[a[0]+b[0],0,a[1]+b[1]]);
  box(trim,-17.2,21.1,9.6,4.7,.4,4.4);
  for(let i=0;i<4;i++){
    const yaw=i*pi/2,f=k.frame(-17.2,9.6,yaw),o=i%2?2.25:2.05;
    const g=new THREE.CylinderGeometry(.5,.5,1,20).rotateX(pi/2);
    k.shape(g,trim,-17.2+Math.sin(yaw)*o,18.4,9.6+Math.cos(yaw)*o,2.3,2.3,.3,yaw);
    k.shape(g,0xffffff,-17.2+Math.sin(yaw)*(o+.1),18.4,9.6+Math.cos(yaw)*(o+.1),1.9,1.9,.3,yaw);
    f(dark,0,18.75,o+.3,.1,.8,.05);f(dark,.28,18.4,o+.3,.6,.1,.05);f(dark,0,16.2,o,.4,1,.2);
  }
  box(0x92989a,0,.35,-1.5,68,.7,2.6);
  box(0x92989a,0,.35,-11.6,68,.7,4);
  canopy(k,0,-6.9,67,13.6,5.8,0x7d868a,[-.6,-12.4]);
}

// The lotus tower: a glass skirt inside red petals, a gridded shaft, a glazed
// deck and three rings of petals up to 117 m.
function lotus(k){
  const {box}=k,concrete=0xd8d2c4,grid=0xb3ab9a,leaf=0x44615c,pane=0x2c6f9d,n=k.detail?32:16;
  const radius=y=>y<30?6.9+9.6*(1-y/30)**2.1:6.9-.7*Math.sin(Math.min(1,(y-30)/56)*pi);
  const spot=(r,a,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
  const band=(y0,y1,r0,r1,color,m=n)=>{
    for(let i=0;i<m;i++){
      const a=i*2*pi/m,b=(i+1)*2*pi/m,c=(a+b)/2;
      facet(k,color,[spot(r0,a,y0),spot(r0,b,y0),spot(r1,b,y1),spot(r1,a,y1)],[Math.sin(c),0,Math.cos(c)]);
    }
  };
  k.shape(post,0xc8c4b8,0,.25,0,46,.5,46);
  k.shape(post,0xa9604c,0,.32,0,39,.6,39);
  for(const [y0,y1,color] of [[.6,6,pane],[6,12,pane],[12,17,pane],[17,24,concrete],[24,30,concrete]])band(y0,y1,radius(y0),radius(y1),color);
  for(let i=0;i<8;i++){
    const y=30+i*7;
    band(y,y+7,radius(y),radius(y+7),concrete);
    band(y+.1,y+.7,radius(y)+.14,radius(y)+.14,grid);
    const m=16;
    if(k.detail)for(let j=0;j<m;j++){
      const a=(j+.5)*2*pi/m,f=k.frame(...[0,2].map(q=>spot(radius(y+3.5)+.02,a,0)[q]),a);
      f(0x7f8f93,0,y+2.4,0,1.5,1.9,.18);f(0x7f8f93,0,y+5.2,0,1.5,1.9,.18);
    }
  }
  for(let j=0;j<16;j++){
    const a=j*2*pi/16;
    for(let i=0;i<6;i++)k.beam(i<3?0xe7e4da:concrete,spot(radius(i*5)+.12,a,Math.max(.6,i*5)),spot(radius(i*5+5)+.12,a,i*5+5),i<3?.2:.32);
  }
  // Glazed decks with a ring that lights up.
  band(86,89.5,6.9,9.6,concrete);
  k.shape(post,0xe9e6dd,0,89.7,0,19.8,.6,19.8);
  band(90,94,9.5,9.9,0x5fa8b8);
  for(let j=0;j<24;j++){const a=j*pi/12;k.beam(white,spot(9.6,a,90),spot(10,a,94),.11);}
  k.shape(post,0xe9e6dd,0,94.2,0,20.4,.7,20.4);
  k.shape(post,0x7db7a8,0,95,0,17.6,1.2,17.6);
  band(95.4,99,8.6,8.2,0x5fa8b8);
  k.shape(post,leaf,0,99.2,0,17,.5,17);
  // Petals: a keel, a broad shoulder and a pointed tip.
  const petal=(a,base,r0,r1,y1,r2,y2,wide,color)=>{
    const s=wide/2,p=(r,y,u)=>[Math.sin(a)*r+Math.cos(a)*u,y,Math.cos(a)*r-Math.sin(a)*u];
    const foot=p(r0,base,0),keel=p(r1+.7,(base+y1)/2+.6,0),tip=p(r2,y2,0);
    for(const e of [-1,1]){
      const edge=p(r1-.5,y1,e*s),low=p(r0,base+.4,e*s*.45);
      const up=[Math.sin(a),-.4,Math.cos(a)];
      for(const [out,c] of [[up,color],[up.map(v=>-v),0x5b7a72]]){
        facet(k,c,[foot,low,keel],out);facet(k,c,[low,edge,keel],out);facet(k,c,[keel,edge,tip],out);
      }
      if(k.detail){k.beam(0x8fb0a4,edge,tip,.11);k.beam(0x8fb0a4,low,edge,.11);}
    }
    k.beam(0x8fb0a4,foot,keel,.13);k.beam(0x8fb0a4,keel,tip,.13);
  };
  for(let i=0;i<8;i++){
    const a=i*pi/4;
    petal(a+pi/8,95.5,8.6,12.4,98.4,15.6,100.4,8.4,leaf);
    petal(a,97.8,7.8,11,103,14,107.6,8.8,0x4b6b65);
    petal(a+pi/8,99,5.6,8.2,107,9.6,113,7.6,0x54766f);
  }
  for(let i=0;i<4;i++)petal(i*pi/2,99.5,2.6,4.8,109,1,117,6.4,0x5d8179);
  // Red petal gateways around the skirt.
  for(let i=0;i<4;i++){
    const a=i*pi/2,g=(u,y,out)=>[Math.sin(a)*out+Math.cos(a)*u,y,Math.cos(a)*out-Math.sin(a)*u];
    const side=t=>6.4*Math.sin(Math.min(1,.28+t*.95)*pi)**.75*(t<1?1:0);
    for(const s of [-1,1])for(let j=0;j<8;j++){
      const t=j/8,u=(j+1)/8,q=(t,d,out)=>g(s*Math.max(0,side(t)-d),.4+22*t,out-t*3.2);
      const w=t=>1.9*(1-t*.55);
      for(const [out,dir] of [[20.2,1],[18.6,-1]])
        facet(k,red,[q(t,0,out),q(u,0,out),q(u,w(u),out),q(t,w(t),out)],[Math.sin(a)*dir,0,Math.cos(a)*dir]);
      facet(k,0xb01e23,[q(t,0,20.2),q(u,0,20.2),q(u,0,18.6),q(t,0,18.6)],[Math.cos(a)*s,.2,-Math.sin(a)*s]);
      facet(k,0xb01e23,[q(t,w(t),20.2),q(u,w(u),20.2),q(u,w(u),18.6),q(t,w(t),18.6)],[-Math.cos(a)*s,-.2,Math.sin(a)*s]);
    }
    const door=k.frame(Math.sin(a)*16.4,Math.cos(a)*16.4,a);
    door(0xe9e6dd,0,4.6,1,7,.4,4.4);door(dark,0,2.4,.4,4.6,4,1);
  }
  box(dark,0,117,0,.1,2,.1);
}

export const rows=[
  {group,id:'tegalKA',name:'Stasiun Tegal',kind:'transit',h:18,parts:['peronTegal'],pad:12,draw:tegal,view:{zoom:92,bearing:-68,pitch:21}},
  {group,id:'birao',name:'Gedung Birao Tegal',alias:['Gedung SCS','Lawang Satus'],kind:'culture',h:20,pad:10,draw:birao,view:{zoom:118,bearing:24,pitch:22}},
  {group,id:'museumBatik',name:'Museum Batik Pekalongan',kind:'culture',h:15.5,pad:9,draw:batik,view:{zoom:66,bearing:-105,pitch:26}},
  {group,id:'pwtKA',name:'Stasiun Purwokerto',kind:'transit',h:12,parts:['peronPwt'],pad:12,draw:purwokerto,view:{zoom:112,bearing:78,pitch:24}},
  {group,id:'teratai',name:'Menara Teratai Purwokerto',alias:['Menara Pandang Teratai Purwokerto','Menara Pandang Teratai'],kind:'landmark',h:118,pad:12,draw:lotus,view:{zoom:175,bearing:28,pitch:14}},
  {group,id:'cilacapKA',name:'Stasiun Cilacap',kind:'transit',h:23,pad:12,draw:cilacap,view:{zoom:78,bearing:70,pitch:19}}
];
export const stationSites={'ka:TG':'tegalKA','ka:PWT':'pwtKA','ka:CP':'cilacapKA'};
