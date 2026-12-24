import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { portals } from '../suramadu.js';
import { facet, hipped, round } from '../kawasan/bogor.js';

// Axis between the midpoints of OSM ways 34156658 and 34156659.
const x0=657972,z0=110859.5,angle=Math.atan2(5438,358),half=Math.hypot(5438,358)/2;
const group='Madura',pi=Math.PI,white=0xf6f1de,stone=0xb8b9af,steel=0x495967,gold=0xe7ad39,
  clay=0xa7482e,red=0xbf3631,glass=0x28516b,wood=0x703c29,leaf=0x75a551;
const sides=[-1,1],drum=new THREE.CylinderGeometry(.5,.5,1,24),cone=new THREE.ConeGeometry(.5,1,12);

export const plans={
  suramadu:[x0,z0,angle,5450,30,146,[[-2725,-15,2725,-15,2725,15,-2725,15]]],
  kamal:[651485,109876,0,180,209,16,[[-46,-98,67,-98,67,-32,110,-16,149,54,149,111,130,111,96,52,89,9,35,3,42,31,26,31,18,0,9,0,9,35,-12,35,-12,-11,-46,-18]]],
  ujung:[652966,112466,pi,141,246,16,[[-8,-46,15,-86,79,-90,94,-8,127,162,51,162,40,106,24,81,17,22,-8,2]]],
  // Keep roadside vegetation out of the water across the coastal seam.
  ujungMouth:[652956,112166,0,150,86,1,[[-75,-43,75,-43,75,43,-75,43]]],
  agungBangkalan:[654194,93728,1.2105,41,51,32,[[-16,-16,16,-16,16,15,20,15,20,35,-20,35,-20,15,-16,15]]],
  trunojoyo:[651548.46,104777.51,-.0378,57.83,53.43,43,[[-20.1,-26.7,-28.9,-20.4,-28.9,20,-20.6,26.7,17.7,25.8,27.9,18.4,28.9,-22.6,19.7,-26.7]]],
  alunSampang:[708939.1,111336.1,1.0723,174.3,173.1,25,[[86.4,-86.6,87.2,86.6,-87.2,86.6,-85,-85.3]]],
  alunPamekasan:[735695,108261.14,-.0949,181,177,21,[[-80.8,-84.8,-71.8,-88.5,70.5,-88.5,82.9,-83.5,86.9,-77.1,90.5,-44.1,89.3,61,86.9,72,81.4,82.1,62.8,88.5,-81.8,84.1,-90.4,80.3]]],
  pamelingan:[735517.48,112005.08,1.1977,232.5,135.2,35,[[49,59,77,55,98,41,112,20,116,-4,111,-28,98,-49,77,-63,51,-68,-52,-68,-78,-62,-99,-49,-113,-27,-116,-3,-111,20,-98,41,-77,55,-51,59]]],
  keratonSumenep:[777777.63,91426.81,-.155,114.23,92.95,18,[[-53.5,40.1,-57.1,-38,31.1,-46.5,57.1,-25.7,55.8,46.5,15.4,46.5]]],
  agungSumenep:[777328.84,91395.98,1.3987,71.07,51.07,25,[[35.4,-23,35.5,12.3,17.3,12.3,17.3,25.5,-18,25.5,-18.1,13,-35.4,13,-35.5,-22.6,-17.3,-22.6,-17.3,-25.5,18.5,-25.5,18.5,-23]]],
  kalianget:[786842,96680,.81,224,60,16,[[-112,-28,112,-28,112,2,62,2,57,13,27,13,27,4,-112,4]]]
};
Object.assign(footprints,plans);

// The 1,458 m southern causeway is shorter than the northern one.
// Sample the very same ramps for the mesh and the six through lanes.
const centre=-180,span=217;
const profile=[[-half-2,0],[-half+4,0],[-half+330,7],[centre-1081,7],[centre-409,32],
  [centre-span,37],[centre+span,37],[centre+409,32],[centre+1081,7],[half-330,7],[half-4,0],[half+2,0]];
function rise(u){
  for(let i=1;i<profile.length;i++){
    const [b,y]=profile[i];
    if(u<=b){
      const [a,h]=profile[i-1];
      return h+(y-h)*(u-a)/(b-a);
    }
  }
  return 0;
}
const samples=profile.slice(1,-2).flatMap(([a],i)=>{
  const b=profile[i+2][0],n=Math.ceil((b-a)/80);
  return Array.from({length:n},(_,j)=>a+(b-a)*j/n);
});
export const crossing={
  rise:(x,n)=>rise((x-x0)*Math.cos(angle)+(n+z0)*Math.sin(angle)),
  roads:portals.map(([from,to],i)=>{
    const dir=i%2?-1:1;
    const pts=[...samples,half-4].map(u=>{
      const t=.5+u*dir/(2*half),blend=Math.min(1,(half-Math.abs(u))/90);
      const v=(i<2?5:12.2)*-dir;
      const x=x0+u*Math.cos(angle)+v*Math.sin(angle),n=-z0+u*Math.sin(angle)-v*Math.cos(angle);
      return [x*blend+(from[0]+t*(to[0]-from[0]))*(1-blend),
              n*blend+(from[1]+t*(to[1]-from[1]))*(1-blend)];
    });
    if(dir<0)pts.reverse();
    return {cls:i<2?1:3,flow:'+',pts:Float32Array.from([from,...pts,to].flat())};
  })
};

function bridge(k){
  const {box,beam,detail}=k;
  k.m.group.userData.crossing=crossing;
  const surface=u=>rise(u)+1.2;
  function strip(a,b,z,w,y,color){
    const h=surface(a)+y,j=surface(b)+y;
    facet(k,color,[[a,h,z-w/2],[b,j,z-w/2],[b,j,z+w/2],[a,h,z+w/2]]);
  }
  for(let i=1;i<profile.length;i++){
    const a=profile[i-1][0],b=profile[i][0];
    strip(a,b,0,30,0,0x505862);
    strip(a,b,0,1,.04,stone);
    for(const s of sides){
      const z=s*15;
      facet(k,stone,[[a,surface(a)-2,z],[b,surface(b)-2,z],[b,surface(b)+.75,z],[a,surface(a)+.75,z]],[0,0,s]);
      strip(a,b,s*14.75,.52,.76,white);
      strip(a,b,s*10,.23,.04,white);
      strip(a,b,s*.77,.18,.04,gold);
      if(detail)for(let u=a;u<b;u+=14)strip(u,Math.min(u+6,b),s*5,.17,.05,white);
    }
  }
  for(const s of sides){
    for(let i=0;i<=9;i++){
      const u=centre+s*(409+i*672/9),h=surface(u)-1;
      box(stone,u,h/2,0,5,h,16);
      box(white,u,h-1,0,7,2,28);
    }
    for(let u=centre+s*1121;Math.abs(u)<half-95;u+=40*s){
      const h=surface(u)-1;
      if(detail)for(const t of sides)box(stone,u,h/2,t*8,2.1,h,3);
      else box(stone,u,h/2,0,2.5,h,16);
      box(stone,u,h-.5,0,3,1,27);
    }
    const u=centre+s*span;
    box(stone,u,3,0,22,6,53);
    for(const t of sides){
      const foot=t*20,neck=t*12;
      beam(white,[u,5,foot],[u,88,neck],3.6);
      beam(white,[u,88,neck],[u,145,neck],3.4);
      box(red,u,145,neck,6,2,6);
      for(const side of sides)for(let j=1;j<=18;j+=detail?1:2){
        const end=u+side*(24+j*(side===s?9:10.5));
        beam(0xd95235,[u,88+3*j,neck],[end,surface(end)+.3,t*14.6],detail?.22:.45);
      }
    }
    for(const y of [35,86,142])box(white,u,y,0,7,5,y===35?36:24);
  }
  if(detail)for(let u=-half+25;u<half;u+=48){
    const y=surface(u);
    box(steel,u,y+4,0,.21,8,.21);
    box(steel,u,y+8,0,.22,.2,5.6);
    for(const s of sides)k.light(white,u,y+7.9,s*2.6,.6,.21,1);
  }
}

function ferryTerminal(k,p,{id}){
  const {box,beam,building,text}=k,kamal=id==='kamal';
  // Coordinates in the frame of the active ramp. Ujung follows the
  // west bank of the basin. Kamal has two other slips to the east.
  const quay=kamal?[[-46,-98],[83,-98],[99,-19],[98,12],[20,3],[0,-8],[-46,-15]]:
    [[-7,-29],[2,-85],[75,-88],[93,-8],[125,161],[65,161],[19,0]];
  facet(k,0x999a93,quay.map(([x,z])=>[x,1.5,z]));
  for(let i=0;i<quay.length;i++){
    const [a,b]=quay[i],[c,d]=quay[(i+1)%quay.length];
    facet(k,stone,[[a,1.5,b],[c,1.5,d],[c,-.2,d],[a,-.2,b]],[d-b,0,a-c]);
  }
  function slip(x,z,active){
    const tip=active&&kamal?-2.45:active?3.12:1.7;
    const start=active?30:19;
    const at=(x1,h,d)=>[x+x1,h,z+d];
    facet(k,0x586472,[at(-5,1.54,-start),at(5,1.54,-start),at(5,tip,0),at(-5,tip,0)]);
    for(const s of sides){
      for(const a of [0,-start]){
        const y=a?1.54:tip;
        box(steel,x+s*5.9,y-2,z+a,1.5,5,2);
        box(gold,x+s*5.9,y+.55,z+a,1.5,.32,2);
      }
      beam(gold,at(5*s,1.54,-start),at(5*s,tip,0),.35);
      for(const h of [1,1.6])beam(gold,at(5*s,1.54+h,-start),at(5*s,tip+h,0),.09);
      for(let i=0;i<10;i++){
        const y=tip+(1.54-tip)*i/10;
        box(gold,x+s*5,y+.8,z-i*start/10,.14,1.6,.14);
      }
      box(gold,x+s*6,6+tip,z-2,.85,13,.94);
      beam(gold,at(6*s,2,-11),at(6*s,tip+10,-2),.22);
      box(steel,x+s*6,tip+12,z-2,1.6,1.4,2);
    }
    box(gold,x,tip+11.5,z-2,13,1,.92);
    if(k.detail){
      for(let j=-6;j<6;j+=2)beam(steel,at(j,tip+11,-1.5),at(j+2,tip+12,-1.5),.09);
      for(const s of sides){
        beam(steel,at(4*s,tip+.2,0),at(4*s,tip+11,-2),.07);
        for(let j=0;j<4;j++)box(0x273138,x+s*5.9,tip-.6-j*.55,z+1,1.35,.37,.53);
      }
    }
    const side=kamal?-1:1;
    box(stone,x+side*11,1,z-12,10,1,19);
    for(const a of sides)for(const b of sides)box(steel,x+side*11+4*a,-1.7,z-12+8*b,1,6,1);
    building(x+side*11,z-13,7,7,3.5,white,clay,0,1.5);
  }
  if(kamal){
    box(stone,0,.9,-6,14,1.2,20);
    box(stone,35,.65,2,14,1.7,22);
    k.frame(117,39,.38)(stone,0,.85,0,14,1.3,114);
    slip(0,34,true);slip(38,31,false);slip(140,109,false);
    building(-28,-48,25,39,5,white,clay,0,1.5);
    building(64,-69,29,22,7,0xf1e7c9,clay,0,1.5);
  }else{
    slip(0,0,true);slip(29,85,false);slip(54,156,false);
    building(50,-8,28,19,6,white,clay,0,1.5);
    building(40,-54,31,13,5,0xeadaaf,0x357491,0,1.5);
    for(let j=0;j<3;j++)box(stone,16+j*25,1,8+j*74,11,1,37);
    for(let j=0;j<2;j++){
      const walk=k.frame(41+j*24,49+j*71,.32);
      walk(stone,0,1,0,10,1.2,76);
      walk(0x407d96,0,4.7,0,3,.4,75);
      for(let u=-35;u<=35;u+=7){
        walk(steel,0,3,u,.22,3.2,.22);
        walk(steel,-4.8,1,u,.5,2,.9);
        walk(gold,-4.8,2,u,.5,.33,.9);
      }
      for(let i=0;i<5;i++)walk(i%2?white:gold,19,1.55,10*i-24,18,.12,.26);
      if(k.detail)for(let i=0;i<9;i++){
        walk([steel,red,white,glass][i%4],18,2.5,i*5-23,5,1.75,2.25);
        walk(glass,18,3.4,i*5-23,2.9,.7,2);
      }
    }
  }
  // Ticket lanes and a blue covered walk beside the vehicle queue.
  const dir=kamal?-1:1,gate=kamal?-83:-69,queue=kamal?11:8;
  for(let i=-2;i<=2;i++){
    const x=queue+i*4;
    box(white,x,1.57,gate+22,.16,.07,42);
    if(i%2===0)box(0x296887,x,3.6,gate,1.4,4.2,3);
    for(let j=0;j<4&&i<2;j++){
      const z=gate+9+j*7;
      if(i===-2||i===1){
        box(steel,x+2,2.05,z,.7,1,2);
        box(j%2?red:leaf,x+2,2.54,z,.65,.5,1);
      }else{
        box([white,steel,red,0x497ea3][j],x+2,2.24,z,2,1.25,4.4);
        box(glass,x+2,3,z,1.9,.64,2.6);
      }
    }
  }
  box(0x296887,queue,6,gate,21,.72,7);
  box(white,queue,5.5,gate+3.5,21,1.75,.3);
  text(kamal?'ASDP   KAMAL':'ASDP   UJUNG',queue,5.5,gate+3.7,17);
  for(let i=0;i<5;i++){
    const x=kamal?50:66+i*10,z=kamal?-91+i*19:-64+i*50;
    box(steel,x,5.6,z,.29,8.3,.29);
    box(steel,x,9.7,z,3.6,.19,.23);
    for(const side of sides)k.light(white,x+side*1.6,9.55,z,.65,.17,.35);
  }
  if(k.detail)for(let j=0;j<18;j++){
    const x=dir*(11+(j%3)*.72),z=gate+3+j*1.9;
    box(steel,x,1.9,z,.36,.76,.35);
    box([red,white,gold,glass][j%4],x,2.55,z,.5,.62,.38);
    box(0xbd8452,x,3,z,.32,.34,.33);
  }
  const end=kamal?10:-8;
  for(let z=gate;z<end;z+=6){
    box(stone,dir*12,1.23,z,3.1,.63,6.02);
    box(steel,dir*12,3.1,z,.23,3.3,.23);
    box(0x4f8296,dir*12,4.8,z,3.3,.31,6.1);
    if(k.detail)for(const s of sides)box(gold,dir*12+s*1.3,2.55,z,.12,.14,6.1);
  }
}

function port(k){
  const {box,building,text}=k,w=215;
  box(stone,0,1,-12,w,2,30);
  const x=37;
  building(-55,-19,60,15,6,white,0x4880a1,0,2);
  text('PELABUHAN KALIANGET',-55,6.4,-11,24);
  for(let i=-w/2+3;i<w/2;i+=7){
    box(steel,i,1,3.2,1.6,2.3,.8);
    box(gold,i,2.6,2,.27,1.3,.27);
  }
  const end=6;
  box(steel,x,2,end-3,12,.6,14);
  for(const s of sides){
    box(gold,x+s*5,8,end,.9,14,.9);
    box(steel,x+s*5,15,end,2,1.6,2);
    k.beam(gold,[x+s*5,2,end-9],[x+s*5,12,end],.23);
    box(gold,x+s*5,3.1,end-6,.24,.25,11);
  }
  box(gold,x,14,end,10,1,.9);
  // Roll-on ramp, open vehicle deck and raised wheelhouse.
  const ship=k.frame(x,end+26,0);
  ship(0x263e56,0,1,0,13,2,48);
  ship(red,0,.45,0,13.2,.7,48.3);
  ship(white,0,6.5,0,13,.9,45);
  for(const s of sides){
    for(let i=-4;i<=4;i++)ship(white,6*s,4,i*5,.7,4,.8);
    ship(white,s*6,7.4,0,.4,1.1,45);
    ship(0x347eba,s*6,5.8,0,.8,1.2,42);
  }
  ship(white,0,8.4,3,11,3,29);
  ship(glass,0,9,3,11.1,1.2,29.2);
  ship(white,0,10.8,12,12,2.2,8);
  ship(glass,0,11.3,12,12.2,1,8.1);
  ship(steel,0,13,10,.4,6,.4);
  if(k.detail)for(let i=-2;i<=2;i++)ship(i%2?steel:gold,2,3.3,i*6,3,2.5,5);
}

function mosque(k,p,{id}){
  const {box,shape}=k,sum=id==='agungSumenep',paint=sum?0xf6ce56:white;
  box(white,0,1,0,33,2,32);
  box(0xeee0bc,0,5,-3,31,8,25);
  for(let i=-3;i<=3;i++){
    shape(round,wood,i*4.2,1,9.5,3,6,.2);
    box(paint,i*4.2,4.5,14,.7,9,.7);
  }
  for(const s of sides)for(let i=-3;i<=3;i++)box(wood,s*15.6,4.5,i*3.5,1,7,.65);
  hipped(k,0,-1,34,31,9,5,clay,{cut:.54});
  hipped(k,0,-1,21,19,14,4,clay,{cut:.5});
  hipped(k,0,-1,11,11,18,5,clay);
  box(gold,0,23.8,-1,.36,2.1,.36);
  for(const s of sides){
    if(sum){
      k.building(s*25,-4,16,29,6,white,clay);
      box(paint,s*25,3,12,16,6,1);
      for(let i=-1;i<=1;i++)shape(round,wood,s*25+i*4.6,.5,12.6,3,4.6,.22);
    }else{
      const x=s*19;
      shape(drum,white,x,13,25,3,26,3);
      for(const h of [19,26,29])shape(drum,0x379485,x,h,25,4.4,.95,4.4);
      shape(drum,glass,x,27.5,25,2.5,2.6,2.5);
      shape(cone,0x388e7a,x,30.5,25,4,3,4);
    }
  }
  if(!sum){
    for(let i=0;i<6;i++)box(stone,0,1-i*.15,30+i,33,1.9-i*.29,1.1);
    for(let i=-3;i<=3;i++)box(white,i*5,4.5,28,.9,7,.9);
    box(white,0,8,22,35,1,17);
    box(steel,0,7.8,30.56,13,1.1,.14);
    k.text('MASJID AGUNG BANGKALAN',0,7.8,30.7,12);
    return;
  }
  // Yellow three-arch gate on the eastern edge facing Taman Bunga.
  for(const i of [-1,0,1]){
    const x=i*10,h=i?8:11;
    box(white,x,h/2,23,10,h,3);
    for(const j of [0,1])shape(round,j?wood:gold,x,0,24.5+j*.12,(i?4.5:7)-j,h-1-j*.6,.15);
    box(gold,x,h,23,10.3,.55,3.6);
    for(const s of sides)box(paint,x+s*4.35,h/2,24.7,.6,h,.8);
  }
  box(white,0,13,23,8,4,3.8);
  for(const i of [-1,0,1])shape(round,glass,i*2.3,11.4,25,1.65,3,.16);
  hipped(k,0,23,8,5,15,4,gold);
  k.text('MASJID AGUNG SUMENEP',0,10,25.1,8);
}

function university(k){
  const {box}=k;
  box(white,0,3,0,54,6,42);
  hipped(k,0,0,54,42,6,4,clay,{cut:.42});
  box(glass,0,22,-2,36,30,32);
  for(const s of sides){
    box(white,s*19,22,-2,6,30,35);
    for(const z of [-18,14])for(const x of [9,16])box(white,s*x,22,z,1.4,30,2);
    box(steel,s*21,22,16,2,30,1);
  }
  for(let i=0;i<8;i++)box(stone,0,8+4*i,-2,37,.45,33);
  box(white,0,36,-2,46,2,37);
  hipped(k,0,-2,30,26,37,6,clay);
  box(white,0,36,16,18,5,2);
  k.text('UNIVERSITAS TRUNOJOYO MADURA',0,36,17.2,16);
  for(let i=-3;i<=3;i++)box(white,i*3.7,3.4,24,.85,6.8,.85);
  hipped(k,0,23,25,8,6.8,3,clay);
}

function palace(k){
  const {box}=k;
  box(0xddd1ad,0,.4,0,101,.7,77);
  for(const s of sides){
    k.building(s*38,-8,15,49,5,white,clay);
    box(white,26*s,2,38,42,4,1.5);
    box(clay,26*s,4,38,43,.8,2.3);
    for(let i=0;i<5;i++)k.tree(27*s,10+i*6,7+i%2);
  }
  k.building(0,-28,51,17,6,white,clay);
  box(white,0,1,0,45,1,33);
  box(red,0,1.6,0,12,.15,30);
  for(const s of sides)for(let i=-4;i<=4;i++){
    const x=i*5,z=14*s;
    box(wood,x,4.7,z,.75,6.8,.75);
    for(const y of [2,7.3])box(gold,x,y,z,1.2,.9,1.2);
  }
  hipped(k,0,0,46,33,8,5,clay,{cut:.57});
  hipped(k,0,0,25,15,13,5,clay);
  for(const s of sides){
    box(white,s*6,3,38,5,6,4);
    hipped(k,s*6,38,5,4,6,2,clay);
  }
  box(wood,0,6,38,9,1,4);
  hipped(k,0,38,9,4,7,3,clay);
}


function square(k,p,{id}){
  const {box,shape,tree}=k,sampang=id==='alunSampang';
  box(0xdac59e,0,.45,0,164,.3,164);
  for(const s of sides)for(const t of sides){
    box(leaf,s*40,.65,t*40,66,.18,66);
    for(let i=1;i<=6;i++){
      tree(s*68,t*i*10,7+i%4);
      tree(s*i*10,t*68,7+i%4);
    }
  }
  if(sampang){
    box(leaf,0,.8,0,115,.25,101);
    box(stone,0,1,61,92,1,19);
    for(const s of sides){
      const x=s*8;
      box(white,x,12,61,3,24,3);
      for(let i=0;i<5;i++)box(gold,x,2+i*4,61,3.3,.38,3.3);
      shape(cone,gold,x,24,61,3.5,2,3.5);
      for(const t of sides){
        k.beam(white,[s*36,1,62],[s*36+t*4,8,62],.95);
        k.beam(gold,[s*36+t*4,8,62],[s*36+t*3,13,62],.53);
      }
    }
    box(steel,0,3.2,65,55,4,1);
    k.text('ALUN ALUN TRUNOJOYO',0,3.2,65.6,49);
  }else{
    shape(drum,0xd1b887,0,.9,0,87,.4,87);
    shape(drum,leaf,0,1.2,0,67,.3,67);
    shape(drum,0x53adbc,0,1.5,0,36,.4,36);
    shape(drum,stone,0,2,0,16,2,16);
    // Five raised blades of the Arek Lancor monument.
    for(let i=0;i<5;i++){
      const a=i*2*pi/5,c=Math.cos(a),s=Math.sin(a);
      const point=(x,y,z)=>[x*c+z*s,y,z*c-x*s];
      for(const side of sides)facet(k,white,[[0,3],[4,4],[6,12],[3,20],[3.4,13],[1,8]].map(([x,y])=>point(x,y,.38*side)),[side*s,0,side*c]);
      for(const [x,y,u,v] of [[0,3,4,4],[4,4,6,12],[6,12,3,20]])k.beam(white,point(x,y,0),point(u,v,0),.48);
      k.beam(gold,point(0,3,0),point(1.2,14,0),.55);
    }
  }
}

function stadium(k){
  const {box,beam}=k;
  const point=(i,r,h)=>[Math.sign(Math.cos(i))*49+r*Math.cos(i),h,r*Math.sin(i)-3];
  const n=k.detail?80:32;
  for(let i=0;i<n;i++){
    const a=(i+.5)*2*pi/n,b=(i+1.5)*2*pi/n;
    for(const [r,h,q,y,color] of [[.1,1,47,1,0xb05b42],[47,1,51,4,stone],[51,4,56,7,red],
      [56,7,61,10,white],[61,10,66,13,red],[66,13,67,13,stone],[67,13,67,0,0xc3bcae]])
      facet(k,color,[point(a,r,h),point(b,r,h),point(b,q,y),point(a,q,y)],
        q===r?[Math.cos(a),0,Math.sin(a)]:[0,1,0]);
  }
  box(0xb05b42,0,.8,-3,99,.38,92);
  for(let i=-5;i<=5;i++)box(i%2?0x4c9949:0x65a151,i*9.57,1.1,-3,9.58,.15,68);
  for(const s of sides){
    box(white,0,1.2,-3+s*34,105,.1,.3);
    box(white,s*52.5,1.2,-3,.3,.1,68);
    box(white,s*36,1.2,-3,.3,.1,40);
    for(const t of sides){
      box(white,44*s,1.2,-3+t*20,16,.1,.3);
      beam(steel,[s*82,0,t*56],[s*82,32,t*56],.8);
      box(steel,s*82,32,t*56,10,5,1);
      k.light(white,s*82,32,t*55.4,9,4,.4);
    }
  }
  box(white,0,1.2,-3,.3,.1,68);
  box(glass,0,8,-65,86,16,10);
  for(let i=-6;i<=6;i++)box(stone,i*7,8,-70,1,16,1);
  box(0xe0e3df,0,18,-58,92,1.4,28);
  k.text('GELORA RATU PAMELINGAN',0,13,-70.6,54,pi);
}

export const rows=[
  {group,id:'suramadu',name:'Jembatan Suramadu',kind:'landmark',h:146,draw:bridge,view:{zoom:675,bearing:48,pitch:17,portrait:[980,21,25],scaled:false}},
  {group,id:'kamal',name:'Pelabuhan Kamal',alias:['Feri Kamal','KMP Jokotole'],kind:'transit',h:16,draw:ferryTerminal,view:{zoom:184,bearing:49,pitch:30,scaled:false,minY:-7}},
  {group,id:'ujung',name:'Pelabuhan Ujung Surabaya',alias:['Feri Ujung'],kind:'transit',h:16,parts:['ujungMouth'],draw:ferryTerminal,view:{zoom:188,bearing:119,pitch:33,scaled:false,minY:-7}},
  {group,id:'agungBangkalan',name:'Masjid Agung Bangkalan',kind:'culture',h:32,draw:mosque,view:{zoom:78,bearing:86,pitch:25}},
  {group,id:'trunojoyo',name:'Universitas Trunojoyo Madura',alias:['Rektorat UTM'],kind:'campus',h:43,draw:university,view:{zoom:92,bearing:17,pitch:24}},
  {group,id:'alunSampang',name:'Alun-Alun Sampang',alias:['Alun-Alun Trunojoyo','Lapangan Wijaya Kusuma'],kind:'park',h:25,draw:square,view:{zoom:185,bearing:105,pitch:24}},
  {group,id:'alunPamekasan',name:'Alun-Alun Pamekasan',alias:['Arek Lancor','Monumen Arek Lancor Pamekasan'],kind:'park',h:21,draw:square,view:{zoom:108,bearing:24,pitch:36}},
  {group,id:'pamelingan',name:'Stadion Gelora Ratu Pamelingan',alias:['Stadion Gelora Madura Ratu Pamelingan'],kind:'landmark',h:35,draw:stadium,view:{zoom:228,bearing:33,pitch:40}},
  {group,id:'keratonSumenep',name:'Keraton Sumenep',kind:'culture',h:18,draw:palace,view:{zoom:108,bearing:10,pitch:30}},
  {group,id:'agungSumenep',name:'Masjid Agung Sumenep',alias:["Masjid Agung Jami' Sumenep"],kind:'culture',h:25,draw:mosque,view:{zoom:84,bearing:92,pitch:24}},
  {group,id:'kalianget',name:'Pelabuhan Kalianget',kind:'transit',h:16,draw:port,pad:65,view:{zoom:183,bearing:18,pitch:28,scaled:false}}
];
