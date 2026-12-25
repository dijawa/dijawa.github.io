import * as THREE from 'three';
import { at, sign } from '../bsd-landmarks.js';
import { grow, mass, vec, wordmark } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, spot, steps, wall } from '../kawasan/bogor.js';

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
  teratai:[265333.45,138204.81,0,46,46,117,[[-9.5,-23,9.5,-23,23,-9.5,23,9.5,9.5,23,-9.5,23,-23,9.5,-23,-9.5]]],
  alunBrebes:[243672.1,76207.8,-.17,104.8,88.8,14,[[-52.4,-22.8,-52.3,-38.4,-48,-44.4,45.9,-33.9,52.4,-26.9,52.3,39.2,47.4,44.4,-42.8,44.2,-49.7,34.9]]],
  brebesMasjid:[243583.3,76208.6,1.4502,54.1,31,20,[[26.2,-4.5,8.4,-3.6,7.9,-15.5,-16.2,-15,-16.2,-5.4,-27.1,-4.7,-26.2,15.5,27.1,12.4]]],
  brebesMenara:[243596,76243,1.4502,6,6,31,[[-3,-3,3,-3,3,3,-3,3]]],
  guciForest:[257790,111528,-1.042,60,48,20,[[-30,-24,30,-24,30,24,-30,24]]],
  alunPemalang:[281714,78389.8,-.06,116.9,126.5,8,[[-18.5,-62.7,37.7,-61.1,45.9,-57.3,49.4,-50.9,58.4,34,55.9,46.3,47,52.2,-28.9,63.2,-40.4,58,-44.7,46.8,-58.4,-50.3,-51.3,-60.9,-41.1,-63.2]]],
  pemalangMasjid:[281591,78426.7,1.1526,34,28,18,[[-11.6,-14,11.6,-14,11.6,14,-11.6,14]]],
  pemalangSerambi:[281624,78422,1.51,32,27,42,[[-16,-13.5,16,-13.5,16,13.5,-16,13.5]]],
  alunKajen:[305058.5,93480.6,-.0985,208,207.6,14,[[-103.7,-103.7,-104,103.8,103.7,103.8,104,-103.8]]],
  kajenMasjid:[304903.7,93453.4,1.1027,75.9,35.5,27,[[-37.9,-13.2,-37.8,4.9,-34.7,4.9,-35.2,10.1,-16.1,10.7,-16.5,17.7,23.9,17.7,23.9,10.5,37.2,10.6,37.9,-12.6,20.3,-13.7,18.6,-15.7,-14.2,-17.7,-15.2,-12.4]]],
  soedirman:[278353.7,134634.9,-.55,10.4,10.4,11,[[-5.1,-2.1,-2.1,-5.1,2.1,-5.1,5.1,-2.1,5.1,2.1,2.1,5.1,-2.1,5.1,-5.1,2.1]]],
  wijck:[296874.7,156761.1,-1.287,83.5,83.6,10,[[19.2,41.8,41.8,13.8,39,-19,12.3,-41.8,-19.3,-39.4,-41.8,-15.9,-41.7,20.6,-18.5,41.8]]]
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

const lathe=(p,n=20)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
const drum=new THREE.CylinderGeometry(.5,.5,1,28),octa=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),ball=new THREE.SphereGeometry(.5,12,8),cone=new THREE.ConeGeometry(.5,1,9),rock=new THREE.DodecahedronGeometry(.5,0),puff=new THREE.IcosahedronGeometry(.5,1);
// Unit profiles: bulbous dome, ribless half dome, finial, lidded water jar.
const onion=lathe([[.38,0],[.47,.12],[.5,.3],[.46,.52],[.34,.72],[.16,.88],[.04,.95],[0,1]]),half=lathe([[.5,0],[.47,.3],[.36,.66],[.18,.92],[0,1]]),
  tip=lathe([[.12,0],[.12,.2],[.4,.32],[.12,.44],[.28,.54],[.08,.64],[0,1]],8),jar=lathe([[.22,0],[.4,.14],[.5,.36],[.36,.56],[.2,.64],[.34,.72],[.36,.78],[.14,.86],[.12,.95],[0,1]],12);
const shapeOf=(points,depth=1)=>new THREE.ExtrudeGeometry(new THREE.Shape(points.map(q=>new THREE.Vector2(...q))),{depth,bevelEnabled:false}).translate(0,0,-depth/2);
const lancet=shapeOf([[-.5,0],[.5,0],[.5,.6],[.36,.78],[.12,.88],[0,1],[-.12,.88],[-.36,.78],[-.5,.6]]);
const lawn=0x77964f,paving=0xc3b8a4,granite=0x5f676a,gilt=0xddb337;

// The same tools in the axes of a building s that stands on a larger site.
function turned(k,s){
  const F=k.frame(s.x,s.z,s.yaw),go=(x,z)=>at(s,x,z);
  const m=Object.create(k.m,{vertex:{value:(x,y,z,...r)=>{const [a,b]=go(x,z);k.m.vertex(a,y,b,...r);}},
    group:{value:{add(o){const [a,b]=go(o.position.x,o.position.z);o.position.x=a;o.position.z=b;o.rotation.y+=s.yaw;k.m.group.add(o);}}}});
  return {...k,m,box:F,frame:(x,z,yaw=0)=>k.frame(...go(x,z),yaw+s.yaw),
    shape:(g,c,x,y,z,w,h,d,yaw=0)=>{const [a,b]=go(x,z);k.shape(g,c,a,y,b,w,h,d,yaw+s.yaw);},
    beam:(c,a,b,r)=>{const [p,q]=[a,b].map(v=>{const [x,z]=go(v[0],v[2]);return [x,v[1],z];});k.beam(c,p,q,r);}};
}
const part=(k,p,key)=>{const [x,z,a]=plans[key];return turned(k,spot(p,x,z,a));};
const flat=(k,path,y0,y1,color,wall=color)=>mass(k,path,y0,y1,{style:'plain',wall,roof:color,parapet:0});
// Paving along a line of [u,v] points, laid as one ribbon.
function trail(k,points,w,y,color){
  const e=points.map((p,i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l*w/2,(a[0]-b[0])/l*w/2];
    return [[p[0]+n[0],y,p[1]+n[1]],[p[0]-n[0],y,p[1]-n[1]]];
  });
  for(let i=1;i<e.length;i++)facet(k,color,[e[i-1][0],e[i][0],e[i][1],e[i-1][1]]);
}
const arc=(x,z,r,from,to,n=16)=>Array.from({length:n+1},(_,i)=>{const a=from+(to-from)*i/n;return [x+r*Math.sin(a),z+r*Math.cos(a)];});
function pool(k,path,y,color){
  const m=k.m,n=m.next;m.c.setHex(color);
  for(const q of path)m.vertex(q.x,y,q.y,q.x,q.y,4);
  for(const t of THREE.ShapeUtils.triangulateShape(path,[])){
    const [a,b,c]=t.map(i=>path[i]),up=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<0;
    m.indices.push(n+t[0],n+t[up?1:2],n+t[up?2:1]);
  }
}
// Broad shade trees given by their place on the map.
function shade(k,p,list,h=11){
  for(const [x,z] of list){
    const q=spot(p,x,z),s=h*(.85+.3*Math.abs(Math.sin(x*7+z)));
    k.box(0x6b5139,q.x,s*.22,q.z,.65,s*.44,.65);
    k.shape(k.detail?puff:rock,(x+z|0)%2?0x477a3f:0x5a8b45,q.x,s*.62,q.z,s*.95,s*.62,s*.95);
    if(k.detail)k.shape(puff,0x6d9a4d,q.x+s*.22,s*.76,q.z+s*.1,s*.55,s*.42,s*.55);
  }
}
const jets=(k,x,z,y,h,r,n=8)=>{for(let i=0;i<n;i++){const a=i*2*pi/n;const q=(t,e)=>[x+r*t*Math.sin(a),y+h*e,z+r*t*Math.cos(a)];k.beam(0xe8f4f6,q(1,0),q(.86,.8),.05);k.beam(0xe8f4f6,q(.86,.8),q(.7,.95),.05);k.beam(0xe8f4f6,q(.7,.95),q(.55,.1),.05);}};

// Brebes: the shallot monument on its corner, the mosque with twin domes in the west.
const bulb=[...[[2.7,0],[3.7,.8],[4.5,2],[4.95,3.4],[5,4.6],[4.75,5.8],[4.3,6.7],[3.9,7.4]],...[[3.9,7.4],[4.3,6.7],[4.75,5.8],[5,4.6],[4.95,3.4],[4.5,2],[3.7,.8],[2.7,0]].map(([x,y])=>[-x,y])];
// Leaves of the shallot: foot from a to b, tip at (c, top).
const leaves=[[3.9,3.1,3,10.4],[3.1,2.4,2.1,12],[2.4,1.7,1.2,13.4]].map(([a,b,c,t])=>shapeOf([[b,7.4],[a,7.4],[(a+c)/2+.05,8.7+(t-10)*.25],[c,t],[(b+c)/2-.12,8.7+(t-10)*.3]],1));
const stem=shapeOf([[-1.75,7.4],[-1.05,7.4],[0,12],[1.05,7.4],[1.75,7.4],[.5,12.4],[0,15],[-.5,12.4]],1.2),bulbShape=shapeOf(bulb,1.7),mirror=leaves.map(g=>{const h=g.clone().rotateY(pi);return h;});
function brebes(k,p){
  const at=(x,z,r)=>spot(p,x,z,r);
  flat(k,p.path,0,.5,paving,0x8d8a80);
  flat(k,grow(p.path,-5.5),.5,.72,lawn);
  shade(k,p,[[243633,76171],[243633,76183],[243630,76196],[243628,76209],[243625,76222],[243624,76235],[243634,76240],[243645,76242],[243656,76246],[243683,76250],[243694,76247],[243705,76250],[243707,76239],[243709,76227],[243711,76214],[243667,76184]]);
  const flagAt=at(243670,76244);
  k.frame(flagAt.x,flagAt.z,flagAt.yaw)(paving,0,.8,0,9,.6,9);k.box(stone,flagAt.x,1.4,flagAt.z,2.4,.8,2.4);
  k.box(0xe4e6e4,flagAt.x,8,flagAt.z,.14,13,.14);
  for(let i=0;i<2;i++)k.box(i?red:white,flagAt.x+1.1,13.4+i*.7,flagAt.z,2.1,.7,.06);
  // Two halves of a red shallot make the gate on the main road.
  for(const [x,z,s] of [[243672.5,76178,-1],[243687.5,76182,1]]){
    const g=turned(k,at(x,z,normal(-.27,.96)));
    for(let i=0;i<3;i++){
      const a=[0xb4476a,0xd8879c,0xc7607f][i];
      g.shape(gateHalf,a,s*(1.9-i*.75),.7,i*.5-.5,s*(4.6-i*1.1),5.8-i*.7,1.1-i*.2);
    }
  }
  // Monument: white shallot, steel panel, medallion between the leaves.
  const c=at(243712,76193),t=turned(k,at(243712,76193,normal(.97,.24)));
  k.shape(drum,paving,c.x,.62,c.z,18,.5,18);k.shape(drum,0x5f8a45,c.x,.9,c.z,15,.5,15);k.shape(drum,0xcfc9bb,c.x,1.05,c.z,11,.6,11);
  t.shape(bulbShape,0xf4f4f0,0,1.2,0,1,1,1);t.shape(stem,0xffffff,0,1.2,0,1,1,1);
  leaves.forEach((g,i)=>{t.shape(g,i%2?0xe2e4e2:0xf4f4f0,0,1.2,0,1,1,1);t.shape(mirror[i],i%2?0xe2e4e2:0xf4f4f0,0,1.2,0,1,1,1);});
  for(const s of [-1,1]){
    const f=t.frame(0,0,s>0?0:pi);
    f(0xdadcda,0,5.3,.95,7.9,4.6,.2);f(0xaab2b6,0,5.3,1.15,7,3.7,.2);
    if(k.detail)for(let i=0;i<7;i++)for(const j of [-1.2,-.5,.6,1.2])f(j>0?0x7d878c:0xc9d0d3,(i-3)*.95,5.3+j,1.27,.55,.34,.1);
    t.shape(new THREE.CylinderGeometry(.5,.5,1,12).rotateX(pi/2),0xe6e4da,0,10,s*.5,2,2,.5);
    f(gilt,0,10,.8,.8,.8,.1);
  }
  masjidBrebes(k,p);
}
const gateHalf=shapeOf([[-.5,0],[.42,0],[.5,.3],[.42,.62],[.2,.86],[.02,1],[-.06,.8],[-.3,.62],[-.42,.4]]),normal=(x,z)=>Math.atan2(x,z);

function masjidBrebes(k,p){
  const m=part(k,p,'brebesMasjid'),{box}=m,x=-9.2,lattice=0xa3472f,pale=0xeceae2;
  box(pale,x,5,-.8,34.6,10,27);box(granite,x,.6,-.8,34.8,1.2,27.2);
  box(0xb9b7ae,x,10.1,-.8,33.4,.3,26);
  pitched(m,x-2,-5,16,6,10.2,2,rust);
  // North wing with offices.
  box(pale,17.8,4,4,18.6,8,16);box(granite,17.8,.5,4,18.8,1,16.2);box(0xb9b7ae,17.8,8.1,4,19,.3,16.4);
  for(const y of [1.4,4.8])row(m,wall(17.8,12,0,18),5,y,1.9,2.1,{color:glass,trim:0xffffff});
  // Wings: three tall ogee bays of red lattice between white piers.
  const crest=(u,w,y,v)=>{box(granite,u,y-.55,v,w,1.1,.5);box(white,u,y-1.2,v+.08,w,.25,.5);
    const n=Math.round(w/(k.detail?1.15:2.6)),e=w/n;
    for(let i=0;i<n;i++){const a=u-w/2+e*(i+.5);box(gilt,a,y+.22,v,e*.78,.45,.4);if(k.detail)box(gilt,a,y+.62,v,e*.36,.4,.4);}};
  for(const s of [-1,1]){
    const c=x+s*12.1;
    crest(c,10.4,10.4,13);
    for(let i=-1;i<=1;i++){
      const u=c+i*3.2;
      m.shape(lancet,white,u,.9,12.9,2.95,8,.5);m.shape(lancet,lattice,u,1,13.05,2.4,7.4,.5);
      m.shape(lancet,white,u,.9,13.2,2.2,3.2,.5);m.shape(lancet,wood,u,.9,13.32,1.6,2.6,.5);
      box(dark,u,1.9,13.6,.7,2,.1);
      if(k.detail)for(let j=0;j<4;j++)for(const e of [-1,1])m.beam(0xd9907a,[u-e*1.05,4+j*.95,13.36],[u+e*1.05,5.2+j*.95,13.36],.05);
    }
    for(let i=0;i<4;i++){box(white,c+(i-1.5)*3.2,4.7,13.2,.42,9.4,.8);box(granite,c+(i-1.5)*3.2,.8,13.25,.55,1.6,.9);}
    // Dome on a grey drum with a golden ring.
    const d=x+s*11.5;
    m.shape(drum,granite,d,11.4,4,8,2.6,8);m.shape(drum,gilt,d,12.8,4,7.7,.25,7.7);
    if(k.detail)for(let i=0;i<14;i++){const a=i*pi/7;m.frame(d+4*Math.sin(a),4+4*Math.cos(a),a)(0xe4c777,0,11.7,0,.6,.9,.12);}
    m.shape(onion,0xf7f7f4,d,12.85,4,8.6,6.6,8.6);m.shape(tip,0xf7f7f4,d,19.2,4,1.5,3,1.5);
  }
  // Granite gate, stepping up in the middle.
  box(granite,x,5.4,12.6,14,10.8,2.4);crest(x-5.2,3.6,11.4,13.9);crest(x+5.2,3.6,11.4,13.9);
  box(0x666f72,x,6.3,13.1,7.2,12.6,2.4);crest(x,7.4,13.3,14.4);
  sign(m,wall(x,14.36,0,7),'MASJID AGUNG BREBES',10.6,.72,'#ffffff',.06);
  m.shape(lancet,0xe9e7dd,x,.6,14.2,5.2,8.6,.5);m.shape(lancet,granite,x,.6,14.32,4.5,7.9,.5);
  box(0x1f7a4c,x,5.7,14.62,4.3,1.3,.12);
  if(k.detail){for(let i=0;i<9;i++)box(gilt,x-1.8+i*.45,5.7+(i%3-1)*.2,14.7,.3,.55,.06);
    for(let i=-2;i<=2;i++)m.beam(gilt,[x,6.4,14.64],[x+i*.62,8.1-Math.abs(i)*.35,14.64],.09);}
  box(0x26423a,x,2.6,14.6,3.6,4,.14);
  for(const s of [-1,1]){m.shape(lancet,white,x+s*5.2,2.6,13.7,1.6,3.6,.4);m.shape(lancet,lattice,x+s*5.2,2.8,13.8,1.1,3,.4);}
  // Minaret at the southern corner of the street.
  const t=part(k,p,'brebesMenara');
  t.box(granite,0,1.5,0,5,3,5);t.box(0xe6e9e2,0,11,0,3.5,17,3.5);
  for(const s of [-1,1])for(const e of [-1,1])t.box(granite,s*1.7,11,e*1.7,.6,17,.6);
  for(let i=0;i<4;i++){
    const f=t.frame(0,0,i*pi/2);
    for(const y of [6,10,14])f(dark,0,y,1.76,.7,1.5,.1);
    f(white,0,20.7,2.4,5,1.3,.3);for(const u of [-1.5,-.5,.5,1.5])f(dark,u,20.8,2.52,.45,.55,.1);
  }
  t.box(granite,0,19.7,0,4.6,.7,4.6);
  t.shape(octa,0xe6e9e2,0,23.4,0,3,6,3);t.shape(octa,granite,0,26.5,0,3.7,.5,3.7);
  t.shape(onion,0xf7f7f4,0,26.7,0,3.2,3,3.2);t.shape(tip,0xf7f7f4,0,29.6,0,.7,1.8,.7);
}

// Guci: hot pools among tall pines, with stone water jars around the rim.
function guci(k){
  const {box,shape}=k,lava=0x67655f,wet=0x4c4b48;
  flat(k,vec([[-30,-24],[30,-24],[30,24],[-30,24]]),0,.3,0x8f8a7c);
  const main=vec([[-23,-7],[-19,-9.5],[2,-9.5],[8,-6],[11.5,-3],[11,1.5],[6,4],[-4,4.5],[-12,6],[-20,5.5],[-24,1]]);
  flat(k,grow(main,.9),.3,1,lava);pool(k,main,1.16,0x2c5560);
  const kids=arc(20,5,1,0,2*pi,18).slice(0,-1).map(([x,z])=>[20+(x-20)*5.6,5+(z-5)*7]);
  flat(k,arc(19,7,1,0,2*pi,18).slice(0,-1).reverse().map(([x,z])=>new THREE.Vector2(19+(x-19)*9.5,7+(z-7)*11)),.3,.52,0xa95f45);
  flat(k,grow(vec(kids),.6),.5,.95,wet);pool(k,vec(kids),1.1,0x46b7ad);
  const pot=(x,z,s=1)=>{box(lava,x,1.15,z,1.15*s,1.7,1.15*s);k.detail?shape(jar,0x8a8780,x,2,z,1.8*s,2*s,1.8*s):shape(rock,0x8a8780,x,2.8,z,1.6*s,1.5*s,1.6*s);};
  const rim=(path,gap)=>{for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],l=a.distanceTo(b),n=Math.max(1,Math.round(l/gap));for(let j=0;j<n;j++){const q=a.clone().lerp(b,j/n);pot(q.x,q.y);}}};
  rim(grow(main,.6),k.detail?4.6:9);rim(grow(vec(kids),.4).filter((_,i)=>i%3===0),40);
  // Small stone shrines standing in the water.
  for(const [x,z] of [[-13,-3],[-6,-4.5],[1,-2]]){
    for(let i=0;i<5;i++)box(i%2?0x7b776e:lava,x,1.3+i*.75,z,2.6-i*.42,.8,2.6-i*.42);
    shape(cone,lava,x,5.5,z,1.1,1.6,1.1);
    if(k.detail)for(let i=0;i<4;i++)k.beam(0xe9f5f6,[x+1.1*Math.sin(i*pi/2),2.6,z+1.1*Math.cos(i*pi/2)],[x+2.2*Math.sin(i*pi/2),1.2,z+2.2*Math.cos(i*pi/2)],.08);
  }
  // Terrace of wooden cabins behind a lava-stone wall.
  box(lava,-13,1.5,-19,33,2.5,9);box(0x7f9a56,-13,2.8,-19,32.4,.16,8.4);
  for(let i=0;i<5;i++){
    const x=-26+i*6.5;
    box(0x9c6a3e,x,4.8,-19.4,4.2,3.4,4);box(wood,x,3.2,-16.9,4.6,.3,1.6);
    hipped(k,x,-19.2,4.2,4.6,6.5,2.1,0xa98a5c,{over:.9,eave:wood});
    row(k,wall(x,-17.4,0,4),2,3.7,.9,1.8,{color:glass,trim:0xd8b98a,step:1.8});
    if(k.detail){box(wood,x,4.3,-16.2,4.6,.12,.12);for(const s of [-1,0,1])box(wood,x+s*2.2,3.8,-16.2,.12,1,.12);}
  }
  for(let i=0;i<8;i++)box(0x7b776e,-1,2.6-i*.3,-14.2+i*.55,4.5,.3,.7);
  // Changing rooms with two green slides through the stone wall.
  box(lava,11,2.6,-17,12,4.8,11);box(0xdad3bd,11,5.2,-17,13,.4,12);
  box(dark,8.5,2.3,-11.4,5.4,3.4,.2);
  for(const s of [-1,1])for(let i=0;i<5;i++)facet(k,0x9ad03a,[[8.5+s*1.3-.75,3.2-i*.4,-11.2+i*.75],[8.5+s*1.3+.75,3.2-i*.4,-11.2+i*.75],[8.5+s*1.3+.75,2.8-i*.4,-10.45+i*.75],[8.5+s*1.3-.75,2.8-i*.4,-10.45+i*.75]]);
  // Thatched shelters along the deck.
  for(const [x,z] of [[-22,14],[-14,15.5],[-6,14],[2,15.5],[8,19],[27,-6],[27.4,-13]]){
    for(const s of [-1,1])for(const t of [-1,1])box(wood,x+s*1.2,1.5,z+t*1.2,.18,2.6,.18);
    box(0xa8814f,x,1.1,z,2.2,.12,1);shape(cone,0xc9ab6d,x,3.7,z,4.8,2,4.8);
  }
  box(wood,-14,3.6,22.8,11,2.1,.25);for(const s of [-1,1])box(wood,-14+s*5.1,1.6,22.8,.4,3,.4);
  sign(k,wall(-14,22.95,0,11),'GUCI FOREST',3.6,1.2,'#f6e6b8',.05);
  // Pines: bare trunks under narrow crowns.
  const pines=[[-27,-12],[-28,-3],[-27.5,7],[-26,18],[-18,19],[-9,10],[-10,20],[-2,9],[-2,20],[5,9],[13,14],[12,20.5],[21,20],[27.5,16],[27,3],[14.5,-6],[20.5,-9],[21,-20],[27,-19],[3.5,-13],[-17,-12],[-8,-12.5],[-29,-22],[3.2,-21.5],[-19.5,10.5],[28,9.5]];
  for(const [x,z] of pines){
    const h=15.5+3.6*Math.abs(Math.sin(x*3+z));
    shape(cone,0x6d4c37,x,h*.4,z,.9,h*.8,.9);
    const n=k.detail?6:2;
    for(let i=0;i<n;i++){const t=i/n,w=4.3-3*t;shape(rock,i%2?0x43693f:0x557f48,x+Math.sin(i*2.4+x)*w*.16,h*(.56+t*.44),z+Math.cos(i*2.4+x)*w*.16,w,h*(k.detail?.15:.34),w,i);}
  }
}

// Pemalang: letters by the road, the fountain, a giant pineapple and the white mosque.
function pemalang(k,p){
  const at=(x,z,r)=>spot(p,x,z,r),W=(x,z)=>{const q=at(x,z);return [q.x,q.z];};
  flat(k,p.path,0,.4,paving,0x9a5a4a);flat(k,grow(p.path,-5),.4,.56,0x92995d);
  trail(k,[W(281664,78378),W(281767,78378)],4.4,.72,paving);
  trail(k,[W(281718,78330),W(281719.7,78352)],7,.72,0xa8604f);
  trail(k,[W(281720,78388),W(281722,78443)],5,.72,paving);
  const f=at(281719.7,78359.3),n=at(281720,78384);
  k.shape(drum,paving,f.x,.45,f.z+3,37,.5,34);k.shape(drum,0xcabfa9,n.x,.5,n.z+1,20,.52,20);
  // Octagonal steps with a star and the green basin.
  k.shape(octa,0x9b7f68,f.x,.75,f.z,21.6,.7,21.6);k.shape(octa,0xdccfb0,f.x,.95,f.z,20.4,.7,20.4);k.shape(octa,0xc4ae88,f.x,1.25,f.z,14.6,.6,14.6);
  k.shape(octa,0xe6dcc2,f.x,1.5,f.z,10.6,.8,10.6);k.m.shape(octa,0x3f7f6c,f.x,1.92,f.z,9.2,.12,9.2,0,true);
  for(let i=0;i<4;i++)k.frame(f.x,f.z,i*pi/2)(0x8b6a52,0,1.6,7.6,5,.8,1.6);
  k.shape(octa,0xe6dcc2,f.x,2.2,f.z,1.6,1,1.6);if(k.detail){jets(k,f.x,f.z,2,1.9,3.4,12);k.beam(0xe8f4f6,[f.x,2.6,f.z],[f.x,5.2,f.z],.14);}
  // Pineapple with studded skin and a crown of leaves.
  k.shape(octa,0xe9e4d6,n.x,1.1,n.z,3,1.2,3);k.shape(ball,0xd98f22,n.x,3.5,n.z,2.7,3.9,2.7);
  if(k.detail)for(let j=0;j<7;j++)for(let i=0;i<10;i++){
    const a=(i+j%2/2)*pi/5,t=(j-3)*.36,r=1.36*Math.cos(t);k.shape(rock,j%2?0xf0b23a:0xe5a12d,n.x+r*Math.sin(a),3.5+1.95*Math.sin(t),n.z+r*Math.cos(a),.42,.42,.42);
  }
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){const a=(i+j/2)*2*pi/7,r=1.5-j*.5,b=[Math.sin(a),Math.cos(a)];
    facet(k,j%2?0x3f8a3c:0x579f43,[[n.x+b[1]*.3,5.1,n.z-b[0]*.3],[n.x-b[1]*.3,5.1,n.z+b[0]*.3],[n.x+b[0]*r,6.3+j*.55,n.z+b[1]*r]],[b[0],.6,b[1]]);
    facet(k,0x35702f,[[n.x+b[1]*.3,5.1,n.z-b[0]*.3],[n.x-b[1]*.3,5.1,n.z+b[0]*.3],[n.x+b[0]*r,6.3+j*.55,n.z+b[1]*r]],[-b[0],-.6,-b[1]]);}
  // Colourful letters over a blue wave on a stone wall.
  const l=turned(k,at(281703,78334.5,pi-.06));
  l.box(0x9a5148,0,.6,1.6,16,.5,3.4);l.box(0x87938f,0,1.7,0,14.4,2.4,.8);l.box(0xcfc6b4,0,2.98,0,14.8,.16,1.1);
  l.shape(shapeOf([[-7,0],[7,0],[6.6,1.5],[4.4,1.7],[1.8,.9],[-.6,.5],[-2.6,1],[-4.6,.4]],.3),0x3aa0e6,0,3.06,0,1,1,1);
  [['P',-5.7,2.6,'#2f8fe0'],['e',-4.1,2.2,'#d84a6b'],['m',-2.2,2.2,'#2a9d6f'],['a',-.35,2.3,'#f2b21c'],['l',.95,3,'#2c9be8'],['a',2.2,2.3,'#2f6fd6'],['n',3.85,2.4,'#2a3f9d'],['g',5.6,3.5,'#c92f4d']]
    .forEach(([c,u,h,color],i)=>{for(const s of [1,-1])wordmark(l,c,s*u*1,4.4+i*.16+(c==='g'?.1:0),s*.28,h,s>0?0:pi,color,'italic bold');});
  if(!k.detail)for(let i=0;i<8;i++)l.box([0x2f8fe0,0xd84a6b,0x2a9d6f,0xf2b21c,0x2c9be8,0x2f6fd6,0x2a3f9d,0xc92f4d][i],-5.7+i*1.6,4.4+i*.16,0,1.2,1.7,.3);
  shade(k,p,[[281668,78336],[281677,78345],[281690,78348],[281669,78353],[281683,78358],[281672,78368],[281742,78341],[281754,78348],[281746,78360],[281758,78366],[281673,78392],[281684,78398],[281676,78408],[281688,78412],[281678,78424],[281689,78430],[281748,78394],[281758,78402],[281752,78414],[281760,78424],[281746,78430]],12);
  masjidPemalang(k,p);
}
function masjidPemalang(k,p){
  const m=part(k,p,'pemalangMasjid'),{box}=m,grey=0x8d959c,pale=0xf2f3f1,screen=0xc4cbcd;
  // Prayer hall: walls that lean out between slanting fins, a glazed top floor.
  const z=-5.5,a=8,b=9.6,out=t=>[[-a,-a],[a,-a],[a,a],[-a,a]].map(([x,y])=>[x*t/a,y*t/a]);
  box(pale,0,2.6,z,17,5.2,17);
  for(let i=0;i<4;i++){
    const f=turned(m,{x:0,z,yaw:i*pi/2});
    facet(f,screen,[[-a,5,a],[a,5,a],[b,11.4,b],[-b,11.4,b]],[0,0,1]);
    for(let j=0;j<=(k.detail?8:4);j++){const t=j/(k.detail?4:2)-1;f.beam(pale,[t*a,5,a+.1],[t*b,11.4,b+.25],.2);}
    if(k.detail)for(let y=0;y<5;y++)for(let x=0;x<16;x++)f.frame(-7.5+x,a+.3+y*.3,0)(0x5b6a72,0,5.9+y*1.15,0,.42,.6,.1);
    row(f,wall(0,8.3,0,15),7,12.5,1.7,1.5,{color:0x3f7fa6,out:.05,step:2.2});
    row(f,wall(0,8.5,0,15),4,.8,2.4,3.4,{color:glass,trim:0xffffff});
  }
  box(pale,0,11.7,z,20.4,.7,20.4);box(pale,0,13.3,z,16.6,2.8,16.6);box(pale,0,14.9,z,19,.6,19);
  hipped(m,0,z,13,13,15.2,2.2,0x4d5459,{over:0});m.shape(tip,0xb6bcc0,0,17.2,z,1.1,1.8,1.1);
  // Grey cube with a square of Kufic lines, and the white porch.
  box(grey,6.6,6,8.4,10,12,11);box(pale,-5,2.8,8.4,13.2,5.6,11);box(0xd9dbd8,-5,5.7,8.4,14,.4,12);
  for(const [x,y,yaw] of [[6.6,14,0],[11.7,8.4,pi/2]]){const f=m.frame(x,y,yaw);f(pale,0,8.6,0,4.4,4.4,.2);
    if(k.detail)for(let i=0;i<5;i++){f(grey,0,7+i*.8,.12,3.7,.3,.1);f(grey,-1.6+i*.8,7.4+i%2*1.2,.12,.3,1.5,.1);}}
  row(m,wall(-5,13.9,0,12),4,.6,2.2,4,{color:dark,trim:0xffffff});
  // Forecourt with the street pergola and the tall minaret.
  const s=part(k,p,'pemalangSerambi');
  s.box(0xc9cac6,0,.15,0,32,.3,27);
  s.box(pale,-1.5,5.6,8.4,29,.6,8);s.box(grey,-1.5,5.95,8.4,27,.12,6);
  for(let i=0;i<=8;i++)for(const v of [5,11.8])s.box(pale,-15.4+i*3.45,2.8,v,.5,5.4,.5);
  s.box(pale,-15.4,2.8,8.4,.5,5.2,7);
  sign(s,wall(-6,12.45,0,8),'MASJID AGUNG',4.1,1,'#6b6f72',.1);sign(s,wall(-6,12.45,0,8),'Nurul Kalam Pemalang',2.9,.8,'#6b6f72',.1);
  for(let i=0;i<=16;i++)s.box(0xa4aaad,-15.5+i*1.95,.9,13.2,.08,1.2,.08);s.box(0xa4aaad,0,1.5,13.2,31.4,.08,.08);
  const t=turned(s,{x:12.4,z:-7,yaw:0});
  t.box(pale,0,19,0,5,38,5);t.box(grey,0,4,0,5.6,8,5.6);t.box(dark,0,2.2,2.85,2.6,4,.1);
  for(let i=0;i<4;i++){const f=t.frame(0,0,i*pi/2);f(screen,0,23,2.52,2.8,28,.12);if(k.detail)for(let y=0;y<20;y++)f(y%2?0x7e8b93:pale,0,10+y*1.38,2.62,y%2?1.8:2.5,.5,.1);}
  t.box(grey,0,38.3,0,5.4,.6,5.4);t.box(pale,0,39.8,0,3.4,2.4,3.4);t.shape(tip,0xb6bcc0,0,41,0,1,1.8,1);
}

// Kajen: an open Koran within a golden ring, the skate park and the mosque.
const crescent=new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape().absarc(0,0,5,0,2*pi);s.holes.push(new THREE.Path().absarc(0,.55,3.95,0,2*pi,true));return s;})(),{depth:1.5,bevelEnabled:false,curveSegments:24}).translate(0,0,-.75);
function kajen(k,p){
  const at=(x,z,r)=>spot(p,x,z,r),W=(x,z)=>{const q=at(x,z);return [q.x,q.z];},T=(q,w,c,y=.52)=>trail(k,q,w,y,c),earth=0xb3744c;
  flat(k,p.path,0,.35,lawn,0x9a9385);
  // Running track of red earth, sports court and the walk to the southern road.
  const o=at(305065,93414),r=16;
  T([...arc(o.x+34,o.z,r,pi,0,12),...arc(o.x-34,o.z,r,0,-pi,12),[o.x+34,o.z-r]],3.4,earth);
  T([W(304985,93458),W(305010,93478),W(305046,93484)],9,0xa88558,.5);
  const c=at(304993,93541.5);k.frame(c.x,c.z,c.yaw)(0xb4b0a6,0,.45,0,51,.3,37);k.frame(c.x,c.z,c.yaw)(0x3f9a6e,0,.72,0,40,.1,27);
  k.frame(c.x,c.z,c.yaw)(white,0,.85,0,.2,.05,27);for(const s of [-1,1])for(const g of [0,1])k.frame(c.x,c.z,c.yaw)(white,g?0:s*19.9,.85,g?s*13.4:0,g?40:.2,.05,g?.2:27);
  for(let i=0;i<4;i++)T([W(305050.6-i*.7,93497+i*21),W(305050-i*.7,93518+i*21-3)],i===1?6:6.4,i%2?0xc99d86:0xd8c3a6,.62);
  // Skate park: grey spirals round a yellow bowl.
  const v=at(305078,93531),y=at(305108,93508);
  for(const [q,w] of [[17,4.4],[24,4.6]])T(arc(v.x,v.z,q,-2.5,1.3,18),w,0xa7a193,.6);
  T([...arc(y.x,y.z,8,-2.2,1.2,10),[y.x+5,y.z+16],[y.x+12,y.z+24],[y.x+18,y.z+30]],9,0xe0bd55,.7);
  T([...arc(y.x,y.z,16,-2.4,1.5,12),[y.x+22,y.z+18],[y.x+26,y.z+34]],4.2,0xd9cbb2,.6);
  // Yellow gate of four folded leaves, set crosswise.
  const g=at(305048,93558);
  for(let i=0;i<4;i++){
    const f=turned(k,{x:g.x,z:g.z,yaw:g.yaw+pi/4+i*pi/2});
    for(const s of [-1,1]){const e=f.frame(s*1.7,3.4,s*pi/4);
      e(white,0,2.9,0,3.6,5.2,.4);e(0xf0bd2b,0,2.9,0,2.9,4.6,.62);
      for(const d of [1,-1]){e(0xb5452f,0,3.9,d*.36,.7,1.4,.1);e(dark,s*-.7,1.2,d*.36,1.2,1.8,.1);}}
  }
  const q=at(305052,93519.5),m=turned(k,at(305052,93519.5,.0));
  k.shape(drum,0xd2b79f,q.x,.45,q.z,21,.5,21);k.shape(drum,0x3c4042,q.x,.7,q.z,14.4,.9,14.4);k.m.shape(drum,0x4b8f92,q.x,1.12,q.z,13.6,.16,13.6,0,true);
  m.shape(drum,0x3c4042,0,1.1,0,4,.8,4);
  if(k.detail)jets(k,q.x,q.z,1.1,1,5.4,16);
  m.shape(octa,0xddd6c8,0,4.6,0,1.55,7.4,1.55);m.shape(drum,gilt,0,8.4,0,2.9,.3,2.9);
  m.shape(crescent,0xd2a740,0,8.6,0,1,1,1);
  // The open book on its rest.
  const s=[[0,8.7],[2.1,11.4],[1.65,11.75],[-.35,9.25]],b=[[0,8.7],[-2.6,9.4],[-2.5,9.9],[-.1,9.35]];
  for(const [l,out] of [[s,-1],[b,1]]){
    const G=shapeOf(l,3.1);m.shape(G,0xefe9da,0,0,0,1,1,1);
    const d=l===s?[.42,-.33]:[-.07,-.3],h=shapeOf([l[0],l[1],[l[1][0]+d[0]*.5,l[1][1]+d[1]*.5],[l[0][0]+d[0]*.5,l[0][1]+d[1]*.5]],3.3);m.shape(h,l===s?0x6f5638:0x7b848b,0,0,0,1,1,1);
  }
  if(k.detail)for(let i=0;i<8;i++)m.beam(0x8b8574,[-.6-i*.25,9.62+i*.045,-1.3],[-.6-i*.25,9.62+i*.045,1.3],.04);
  for(const z of [-8.6,8.6])for(const x of [-6,6]){m.box(dark,x,1.05,z,2.6,.12,.7);m.box(dark,x,1.5,z+Math.sign(z)*.35,2.6,.6,.08);}
  shade(k,p,[[304969,93375],[304985,93373],[305012,93374],[305032,93378],[305062,93378],[305113,93382],[305160,93392],[304968,93408],[304966,93425],[304956,93470],[305050,93475],[305158,93425],[305157,93440],[305152,93480],[305149,93505],[305147,93530],[305143,93560],[304958,93565],[304996,93568],[305108,93548]],12);
  if(k.detail)for(let i=0;i<16;i++){const [x,z]=W(305012+i*8.4,93576+i*.83);k.shape(cone,0x3f6f3c,x,2.6,z,1.7,5,1.7);}
  masjidKajen(k,p);
}
function masjidKajen(k,p){
  const m=part(k,p,'kajenMasjid'),{box}=m,cream=0xf1e5cb,coral=0xd8926f;
  const block=(x,z,w,d,h)=>{box(cream,x,h/2,z,w,h,d);box(coral,x,.5,z,w+.3,1,d+.3);box(coral,x,h-.5,z,w+.3,.3,d+.3);box(coral,x,h,z,w+.7,.5,d+.7);
    if(k.detail)for(let y=2;y<h-1;y+=1.3)box(0xd9cbb0,x,y,z,w+.1,.1,d+.1);};
  block(28.6,-2,16.6,22,8.6);block(-25.6,-3.6,19,18,8.6);block(2.4,-3,34.6,26,9.6);
  box(0xdedacb,2.4,9.95,-3,31,.3,23);
  for(const x of [27.4,-24.6]){
    m.shape(drum,0xc9c5b8,x,9.3,-3.4,11.4,1.2,11.4);m.shape(half,0xefeee8,x,9.8,-3.4,10.4,4.6,10.4);m.shape(tip,gilt,x,14.3,-3.4,.8,1.8,.8);
    if(k.detail)for(let i=0;i<16;i++){const a=i*pi/8,q=(r,y)=>[x+r*5.25*Math.sin(a),9.8+y*4.6,-3.4+r*5.25*Math.cos(a)];m.beam(0xc3c2ba,q(1,0),q(.95,.3),.07);m.beam(0xc3c2ba,q(.95,.3),q(.73,.66),.07);m.beam(0xc3c2ba,q(.73,.66),q(.37,.92),.07);}
  }
  box(cream,2.4,11,-2,20,2,20);hipped(m,2.4,-2,19,19,12,10.5,0x7d4a3f,{over:1.4,eave:coral});m.shape(tip,0xd8d9d6,2.4,22.2,-2,1.3,2.6,1.3);
  // Arcade between two portals.
  box(cream,3.4,6.6,13.4,37,1.8,7.4);box(coral,3.4,7.6,13.4,37.6,.35,8);box(0x39423f,3.4,8.1,15.6,14,.8,.3);
  for(let i=0;i<=7;i++){
    const x=-9.6+i*3.7;
    if(i<7&&!k.detail)m.box(coral,x+1.85,5.3,16.8,3.7,1.2,.9);
    if(i<7&&k.detail){m.shape(arch,coral,x+1.85,0,16.7,1,1,.9);m.shape(arch,cream,x+1.85,.02,17,.94,.97,.7);}
    m.box(cream,x,2,17,.62,4,.62);if(k.detail)for(const [y,h] of [[.4,.8],[3.9,.4]])m.shape(octa,coral,x,y,17,1,h,1);
  }
  box(dark,3.4,2.6,10.4,30,4.6,.3);
  for(const [x,t] of [[-13.4,-1],[20.6,1]]){
    box(cream,x,4.6,14.2,6,9.2,7.4);box(coral,x,9.2,14.2,6.6,.4,8);box(coral,x,.5,14.2,6.2,1,7.6);
    row(m,wall(x,17.9,0,5),1,.4,2.4,4.6,{color:dark,trim:coral,geo:round});box(0x5d9a92,x,7.2,17.95,1.5,2.2,.12);
    // Minarets: square foot, flared octagon galleries, a columned lantern.
    const u=x+t*7.6,z=8.4;
    box(cream,u,6.6,z,5,13.2,5);box(coral,u,13.2,z,5.6,.5,5.6);for(const s of [-1,1])box(coral,u+s*2.3,6.4,z+2.4,.6,12.8,.4);
    for(const [y0,y1,a,b,c] of [[13.4,15,3.4,3.4,cream],[15,17,3.4,5.6,coral],[17,17.8,5.6,5.6,cream],[17.8,19.4,2.6,2.4,cream],[19.4,20.4,2.4,3.6,coral],[20.4,20.9,3.6,3.6,cream],[23.2,23.8,3,3,coral]]){
      const e=[a,b].map(d=>Array.from({length:8},(_,i)=>[u+d/2*Math.sin((i+.5)*pi/4),z+d/2*Math.cos((i+.5)*pi/4)]));
      for(let i=0;i<8;i++){const j=(i+1)%8;facet(m,c,[[e[0][i][0],y0,e[0][i][1]],[e[0][j][0],y0,e[0][j][1]],[e[1][j][0],y1,e[1][j][1]],[e[1][i][0],y1,e[1][i][1]]],[Math.sin((i+1)*pi/4),0,Math.cos((i+1)*pi/4)]);}
      m.shape(octa,c,u,y1-.05,z,b,.1,b);
    }
    for(let i=0;i<8;i+=k.detail?1:2)m.shape(octa,cream,u+1.1*Math.sin(i*pi/4),22,z+1.1*Math.cos(i*pi/4),.3,2.4,.3);
    m.shape(onion,coral,u,23.8,z,2.6,2.6,2.6);m.shape(tip,gilt,u,26.2,z,.6,1.4,.6);
  }
}
const arch=shapeOf([[-1.85,3.9],[-1.55,3.9],...[1,2,3,4,5,6,7].map(i=>[-1.55*Math.cos(i*pi/8),3.9+1.55*Math.sin(i*pi/8)]),[1.55,3.9],[1.85,3.9],[1.85,5.9],[-1.85,5.9]]);

// General Soedirman in his long coat, one foot on the rocks above the lettered plinth.
function soedirman(k,p){
  const {shape,box,beam}=k,iron=0x4d4541,light=0x5d544d,shadow=0x3b3532;
  // The road around it lies some 1.2 m above the site.
  flat(k,p.path,0,1.5,0xd9d6cc,0x2f3234);flat(k,grow(p.path,-.5),1.4,1.65,0x4f7f3c);
  if(k.detail)for(let i=0;i<14;i++){const a=i*pi/7;shape(puff,i%2?0x3f7037:0xc7a93d,4*Math.sin(a),1.75,4*Math.cos(a),1,.6,1);}
  box(0x202224,0,2.4,0,4.2,3.4,3.7);box(0x2b2e30,0,4.15,0,4.4,.2,3.9);
  if(k.detail)for(let i=0;i<4;i++){const l=i%2?3.7:4.2,o=i%2?2.1:1.85;for(let j=0;j<18;j++)k.frame(0,0,i*pi/2)(0x34383a,(j/17-.5)*(l-.1),2.4,o+.02,.09,3.4,.08);}
  [['PANGLIMA BESAR',3.72,.36],['JENDERAL SOEDIRMAN',3.2,.33],['LAHIR 24 JANUARI 1916',2.7,.28],['DESA BANTAR BARANG',2.3,.28],['PURBALINGGA',1.92,.28]].forEach(([t,y,h])=>sign(k,wall(0,1.85,0,4),t,y,h,'#e3a63c',.1));
  for(const [x,y,z,w,h,d,a] of [[0,4.7,0,3.5,1.5,3,.3],[-.8,5.1,.3,1.9,1.4,1.9,.9],[.9,5,-.2,1.9,1.3,2,1.8],[.1,5.6,-.2,2.2,1.4,1.8,.5],[-.65,6,.45,1.4,1.1,1.3,1.2],[.6,5.7,.3,1.5,1,1.3,2.4]])shape(rock,y>5.3?light:shadow,x,y,z,w,h,d,a);
  // Figure 4.7 m tall; the left side of the viewer is his right.
  const y=6.05;
  beam(iron,[.28,y+.05,0],[.24,y+1.15,.02],.24);beam(iron,[.24,y+1.15,.02],[.2,y+2.2,-.05],.29);
  beam(iron,[-.6,y+.75,.62],[-.52,y+1.65,.5],.22);beam(iron,[-.52,y+1.65,.5],[-.18,y+2.15,-.02],.29);
  box(shadow,.3,y+.05,.18,.42,.26,.85);box(shadow,-.62,y+.68,.85,.42,.26,.85);
  const ringAt=(h,w,d,c=0)=>Array.from({length:10},(_,i)=>{const a=(i/9-.5)*2*pi*.86+pi;return [c+w*Math.sin(a),y+h,d*Math.cos(a)-.05];});
  const coat=[ringAt(.35,1,.7,.3),ringAt(1.2,.82,.6,.14),ringAt(2.2,.62,.45),ringAt(3,.74,.44),ringAt(3.62,.7,.36),ringAt(3.86,.28,.24)];
  for(let j=1;j<coat.length;j++)for(let i=0;i<9;i++){const q=[coat[j-1][i],coat[j-1][i+1],coat[j][i+1],coat[j][i]],o=[q[0][0]+q[1][0],0,q[0][2]+q[1][2]];
    facet(k,(i+j)%2?iron:light,q,o);facet(k,shadow,q,o.map(v=>-v));}
  shape(ball,iron,0,y+2.95,-.02,1.15,1.9,.72);box(light,0,y+2.25,.3,.9,.16,.2);
  for(const s of [-1,1])beam(light,[s*.12,y+3.75,.24],[s*.42,y+2.5,.42],.1);
  // Right hand on the knee, left arm hanging with the folds of the coat.
  beam(iron,[-.66,y+3.55,0],[-1,y+2.7,.14],.2);beam(iron,[-1,y+2.7,.14],[-.6,y+1.95,.55],.17);shape(ball,light,-.58,y+1.86,.6,.3,.28,.34);
  beam(iron,[.66,y+3.55,0],[.98,y+2.65,.05],.2);beam(iron,[.98,y+2.65,.05],[.9,y+1.85,.28],.17);shape(ball,light,.9,y+1.72,.32,.28,.32,.3);
  shape(post,iron,0,y+3.98,.02,.3,.4,.3);shape(ball,light,0,y+4.38,.04,.52,.68,.58);box(light,0,y+4.34,.34,.1,.16,.1);
  shape(half,shadow,0,y+4.44,-.02,.6,.36,.64);
  for(const s of [-1,1])for(const z of [3.4])beam(dark,[s*3,.8,z-1],[s*2.7,3.4,z-.6],.05);
}

// Fort Van der Wijck: eight red-brick ranges of two storeys round a sandy court.
function fort(k){
  const [O,I]=[[[19.2,41.7],[41.7,13.7],[39,-19],[12.3,-41.7],[-19.3,-39.4],[-41.7,-15.9],[-41.6,20.5],[-18.5,41.7]],[[6.4,25.9],[25.9,3.2],[25.1,-6.6],[1.2,-23.5],[-9.4,-22.8],[-26.5,-1],[-26.8,6.4],[-4.6,26.8]]].map(l=>l.map(q=>new THREE.Vector2(...q)));
  const brick=0xbd4638,deep=0x9c2f27,roof=0x9a6660,H=9.2,mix=(a,b,t)=>[a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t],n=k.detail?9:4;
  flat(k,I,.05,.3,0xc2b48f);k.shape(drum,0xaca083,0,.33,1,15,.12,15);k.shape(drum,0xd2c69f,0,.45,1,7,.12,7);
  for(let i=0;i<8;i++){
    const j=(i+1)%8,V=(q,y)=>[q[0],y,q[1]],o0=O[i],o1=O[j],i0=I[i],i1=I[j];
    const side=(a,b,inside)=>{
      const len=a.distanceTo(b),mid=[(a.x+b.x)/2,(a.y+b.y)/2];let yaw=Math.atan2(b.y-a.y,-(b.x-a.x))+pi/2;
      yaw=Math.atan2(-(b.y-a.y),b.x-a.x);if((Math.sin(yaw)*mid[0]+Math.cos(yaw)*mid[1]>0)===inside)yaw+=pi;
      const f=wall(...mid,yaw,len),g=k.frame(...mid,yaw);
      facet(k,brick,[[a.x,0,a.y],[b.x,0,b.y],[b.x,H,b.y],[a.x,H,a.y]],[Math.sin(yaw),0,Math.cos(yaw)]);
      g(deep,0,H+.2,-.3,len+.5,.9,1.3);g(0xd8705c,0,H-.55,.08,len,.22,.3);g(deep,0,4.7,.06,len,.28,.24);g(0x8f8a80,0,.35,.05,len,.7,.25);
      const m=Math.max(1,Math.round(len/6.2)),gate=len>24&&i%2===1,step=len/m;
      for(let t=0;t<m;t++){
        const u=(t-(m-1)/2)*step;
        row(k,f,1,5.7,1.5,2.1,{u,color:0x46302b,trim:0xe4d5c4,geo:round});
        if(!(gate&&Math.abs(u)<3.5))row(k,f,1,1.4,inside?1.9:1.2,inside?2.6:1.6,{u,color:0x46302b,trim:inside?deep:0xe4d5c4,geo:round});
        if(k.detail&&!inside)g(0xd9d2c4,u,7.95,.35,2.1,.12,.8);
      }
      if(gate){row(k,f,1,.1,3.6,4,{color:0x2a2220,trim:0x4b4744,geo:round,depth:.3});}
      if(k.detail)for(const s of [-1,1])g(deep,s*(len/2-.4),4.6,.1,.8,9,.35);
      return f;
    };
    const f=side(o0,o1,false);side(i0,i1,true);
    // A walk along the parapet, then brick vaults that run across the range.
    const e0=mix(o0,i0,.26),e1=mix(o1,i1,.26);
    facet(k,0xa67c72,[V([o0.x,o0.y],H+.3),V([o1.x,o1.y],H+.3),V(e1,H+.3),V(e0,H+.3)]);
    const E0=new THREE.Vector2(...e0),E1=new THREE.Vector2(...e1);
    for(let t=0;t<n;t++){
      const a=t/n,b=(t+1)/n,c=(a+b)/2;
      for(const [u,h,v,w,shadeOf] of [[a,H,c,H+1.1,roof],[c,H+1.1,b,H,0x865650]])facet(k,shadeOf,[V(mix(E0,E1,u),h+.35),V(mix(E0,E1,v),w+.35),V(mix(i0,i1,v),w+.35),V(mix(i0,i1,u),h+.35)]);
      facet(k,deep,[V(mix(E0,E1,a),H+.3),V(mix(E0,E1,b),H+.3),V(mix(E0,E1,c),H+1.45)],[Math.sin(f.yaw),0,Math.cos(f.yaw)]);
    }
    // Rails of the little roof train.
    for(const t of [.1,.16]){const a=mix(o0,i0,t),b=mix(o1,i1,t);k.beam(0x4c4f52,V(a,H+.5),V(b,H+.5),.09);}
    if(i===7){
      const g=k.frame(f.x,f.z,f.yaw);
      g(0x35657f,0,H+1.9,-.2,15,1.2,.25);for(const s of [-1,0,1])g(steel,s*6.6,H+1,-.4,.2,1.8,.2);
      sign(k,f,'KERETA WISATA ATAS BENTENG',H+1.9,.85,'#ffffff',-.02);
      for(let c=0;c<4;c++){const u=9.5+c*2.35;g(0x2f5f9e,u,H+1.05,-2.4,2,.7,1.3);g(0x37b5b0,u,H+2.3,-2.4,2.2,.14,1.6);for(const s of [-1,1])for(const z of [-1,1])g(white,u+s*.9,H+1.8,-2.4+z*.6,.08,1,.08);}
      g(0xb9b5aa,0,H+1.7,-9,9,.2,5);for(const s of [-1,1])for(const z of [-11,-7])g(steel,s*4,H+1,z,.16,1.5,.16);
    }
  }
  k.box(0x8c9497,17,H+1.4,16.5,2,2.2,2);k.shape(cone,0x6d7579,17,H+2.9,16.5,2.8,.9,2.8);
}

export const rows=[
  {group,id:'tegalKA',name:'Stasiun Tegal',kind:'transit',h:18,parts:['peronTegal'],pad:12,draw:tegal,view:{zoom:92,bearing:-68,pitch:21}},
  {group,id:'birao',name:'Gedung Birao Tegal',alias:['Gedung SCS','Lawang Satus'],kind:'culture',h:20,pad:10,draw:birao,view:{zoom:118,bearing:24,pitch:22}},
  {group,id:'museumBatik',name:'Museum Batik Pekalongan',kind:'culture',h:15.5,pad:9,draw:batik,view:{zoom:66,bearing:-105,pitch:26}},
  {group,id:'pwtKA',name:'Stasiun Purwokerto',kind:'transit',h:12,parts:['peronPwt'],pad:12,draw:purwokerto,view:{zoom:112,bearing:78,pitch:24}},
  {group,id:'teratai',name:'Menara Teratai Purwokerto',alias:['Menara Pandang Teratai Purwokerto','Menara Pandang Teratai'],kind:'landmark',h:118,pad:12,draw:lotus,view:{zoom:175,bearing:28,pitch:14}},
  {group,id:'cilacapKA',name:'Stasiun Cilacap',kind:'transit',h:23,pad:12,draw:cilacap,view:{zoom:78,bearing:70,pitch:19}},
  {group,id:'alunBrebes',name:'Alun-Alun Brebes',alias:['Masjid Agung Brebes','Tugu Bawang Merah dan Telur Asin'],kind:'landmark',h:32,parts:['brebesMasjid','brebesMenara'],pad:6,draw:brebes,view:{zoom:132,bearing:98,pitch:24}},
  {group,id:'guciForest',name:'Pemandian Air Panas Guci',alias:['Guci Forest','Pemandian Guci Tegal'],kind:'landmark',h:20,pad:4,draw:guci,view:{zoom:66,bearing:-52,pitch:30}},
  {group,id:'alunPemalang',name:'Alun-Alun Pemalang',alias:['Masjid Agung Nurul Kalam','Patung Nanas Pemalang'],kind:'landmark',h:43,parts:['pemalangMasjid','pemalangSerambi'],pad:6,draw:pemalang,view:{zoom:150,bearing:118,pitch:26}},
  {group,id:'alunKajen',name:'Alun-Alun Kajen',alias:['Tugu Al-Quran Kajen','Masjid Agung Al-Muhtaram Kajen'],kind:'landmark',h:28,parts:['kajenMasjid'],pad:6,draw:kajen,view:{zoom:205,bearing:48,pitch:26}},
  {group,id:'soedirman',name:'Patung Jenderal Soedirman Purbalingga',kind:'culture',h:11.5,pad:3,draw:soedirman,view:{zoom:19,bearing:-24,pitch:9}},
  {group:'Semarang dan Kedu',id:'wijck',name:'Benteng Van der Wijck',alias:['Benteng Gombong'],kind:'culture',h:13,pad:5,draw:fort,view:{zoom:96,bearing:-62,pitch:32}}
];
export const stationSites={'ka:TG':'tegalKA','ka:PWT':'pwtKA','ka:CP':'cilacapKA'};
