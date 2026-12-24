import * as THREE from 'three';
import { at, sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, raised, round, row, spot, steps, wall } from '../kawasan/bogor.js';

// OSM station halls, mosque, railway bridge and runway. Dimensions in metres.
// The coast is sampled from the same land boundary as the regional overview.
export const plans={
  garutKA:[118236.66,114116.57,-.0266,88.8,13.5,14,[[-44.4,6.8,-44.4,-6.8,44.4,-6.8,44.4,6.7]]],
  cibatuKA:[126646.23,101586.28,.3155,62.6,11.4,9,[[-31.3,-5.7,-31.3,3.9,1.8,3.9,1.8,5.7,8.4,5.7,8.4,3.8,31.3,3.9,31.3,-5.6]]],
  tasikKA:[153688.21,126144.90,-.876,74,16.5,13,[[-36.9,-8.3,-37,.7,-26.6,.7,-26.6,4.7,-9.7,4.7,-9.7,8.3,5.1,8.3,5.1,3.5,36.9,3.5,37,-6,28.9,-6,29,-8.3]]],
  agungGarut:[117935.41,114404.41,1.1395,51.6,50.2,38,[[25.5,-25.1,25.8,25.1,-25.5,25.1,-25.8,-25.1]]],
  cirahong:[164030.84,128085.49,1.4337,202,9,10,[[-101,-4.5,-52,-4.5,52,-4.5,101,-4.5,101,4.5,52,4.5,-52,4.5,-101,4.5]]],
  cangkuang:[119944.5,101877.2,1.57,4.7,4.7,8,[[-2.35,-2.35,2.35,-2.35,2.35,2.35,.63,2.35,.63,3.85,-.63,3.85,-.63,2.35,-2.35,2.35]]],
  naga:[128051.6,130375.4,0,130,150,9,[[-77,68,-73,17,-40,1,-22,-50,31,-65,43,-8,39,45,34,69,-57,76]]],
  nusawiru:[183034.35,170097.83,.3055,1403,30,20,[[-701.5,-15,701.5,-15,701.5,15,-701.5,15]]],
  apronNusa:[182969.04,170229.76,.3063,284,183,1,[[-111.6,-65.8,-141.8,-91.5,-129.5,6.4,-131.8,91.5,-98.5,89.8,-98.4,67.8,127.6,68.3,128,-74.1,141.8,-91,93.6,-90.9,102.8,-84.1]]],
  pantaiPgd:[201427,167758,-1.18,400,86,13,[[-200,65.8,-100,39.1,0,15.1,100,4,200,22.7,200,-10,100,-21,0,-12,-100,8,-200,12]]],
  alunCiamis:[168006.5,126622.5,0,135,99,14,[[-67.5,35.5,-64.5,-30.5,-60.5,-38.5,-53.5,-46.5,-42.5,-49.5,51.5,-49.5,58.5,-47.5,62.5,-43.5,64.5,-38.5,67.5,38.5,65.5,43.5,61.5,48.5,-51.5,49.5,-62.5,45.5]]],
  masjidCms:[167781.5,126624.5,0,73,46,28,[[-25.5,-22.5,-0.5,-13.5,36.5,-13.5,36.5,23.5,-10.5,21.5,-36.5,8.5]]],
  menaraCms:[167822,126598.5,0,11,11,36,[[-5.5,-5.5,5.5,-5.5,5.5,5.5,-5.5,5.5]]],
  menaraCms2:[167821,126651.5,0,11,11,36,[[-5.5,-5.5,5.5,-5.5,5.5,5.5,-5.5,5.5]]],
  banjarKA:[188941.4,132123.91,-.0323,92,16.6,12,[[-46,-8.2,46,-8.2,46,8.4,-46,8.4]]],
  peronBjr:[188935.34,132111.94,-.0484,86,8.8,8,[[-43,-4.4,43,-4.4,43,4.4,-43,4.4]]]
};
Object.assign(footprints,plans);
const group='Priangan Timur',pi=Math.PI,white=0xf5f2e7,steel=0x586471,blue=0x223e63,glass=0x344b58,
  terra=0x974b34,stone=0xa6a6a0,black=0x363636,gold=0xedb640,wood=0x845639,green=0x32735b;
const dome=new THREE.SphereGeometry(.5,24,10,0,pi*2,0,pi/2);
const ball=new THREE.SphereGeometry(.5,18,10),lowball=new THREE.SphereGeometry(.5,8,5);
const crown=new THREE.IcosahedronGeometry(.5,0),cap=new THREE.ConeGeometry(.5,1,10);
function station(k,p,o){
  const {box}=k,garut=o.id==='garutKA',tasik=o.id==='tasikKA';
  const w=garut?88:tasik?73:62,d=garut?13:tasik?12:9,h=garut?9:5,mid=garut?0:tasik?-2:5;
  const label=garut?'GARUT':tasik?'TASIKMALAYA':'CIBATU',z=garut?0:tasik?-2:-1;
  box(white,0,h/2,z,w,h,d);
  box(stone,0,.55,z,w+.25,1.1,d+.25);
  pitched(k,0,z,w+2,d+2,h,garut?1:2.25,garut||tasik?steel:terra);
  const front=z+d/2;
  for(const s of [-1,1]){
    const x=mid+s*(w/4+4)-mid/2,len=w/2-10-s*mid;
    row(k,wall(x,front,0,len),garut?9:6,1,2.35,2.72,{trim:stone,color:glass});
    if(garut)row(k,wall(x,front,0,len),8,5.55,2.15,2.13,{trim:steel,color:0x95a2a9});
    for(let j=0;j<5;j++)box(garut?steel:white,x+(j-2)*len/5,h/2,front+.22,.4,h,.52);
  }
  box(steel,0,4.35,front+.34,w+.4,.42,1.22);
  const gate=garut?17:tasik?19:8;
  box(white,mid,h*.53,front+1.5,gate,h*1.06,3);
  row(k,wall(mid,front+3,0,gate),3,.2,gate*.24,3.7,{geo:garut?round:null,color:glass});
  if(garut){
    box(white,0,9.7,6,17,3,7);
    k.shape(dome,0xb8bdc3,0,11,6,16,5.6,7);
    for(const y of [9.6,11.1])box(steel,0,y,6,18,.43,8);
    for(let i=-2;i<=2;i++)box(glass,2*i,8,9.6,1,.78,.22);
    box(steel,0,6.8,15,.09,13.6,.09);
    for(let i=0;i<2;i++)box(i?0xc72b26:white,1.5,12+i*.76,15,3,.76,.08);
  }else if(tasik){
    for(let i=0;i<4;i++){
      box(white,mid,6.1+1.5*i,4,15-i*2,1.7,10-i);
      row(k,wall(mid,9-i*.5,0,12-i*2),5,5.65+1.5*i,1,.69,{color:glass});
      box(steel,mid,6.96+1.5*i,4,17-i*2,.29,11-i);
    }
  }else{
    pitched(k,mid,6,11,10,5.45,2.2,steel,pi/2);
    facet(k,white,[[mid-5,5.45,11],[mid+5,5.45,11],[mid,7.65,11]],[0,0,1]);
  }
  const canopy=front+4.7;
  box(steel,mid,4.4,canopy,gate+2,.28,4.8);
  for(const s of [-1,1])box(white,mid+s*gate*.44,2.2,canopy+1.7,.57,4.4,.57);
  box(white,mid,5.1,canopy+2.26,gate+1,1.28,.26);
  sign(k,wall(mid,canopy+2.4,0,gate),label,5.12,garut||tasik?1.03:.72,'#233864',.06);
  const back=z-d/2-1.15;
  box(stone,0,.34,back,110,.68,2.65);
  box(gold,0,.7,back-1,110,.045,.18);
  pitched(k,0,back,108,4.2,4.7,.68,steel);
  for(let i=-8;i<=8;i++){
    box(white,6.4*i,2.66,back,.2,4.5,.2);
    if(k.detail)for(const s of [-1,1])k.beam(steel,[6.4*i,3.7,back],[6.4*i,4.8,back+s*1.6],.057);
  }
  box(blue,0,3.4,back-.15,11,1.28,.25);
  sign(k,wall(0,back-.29,pi,11),label,3.4,.8,'#ffffff',.05);
}

function mosque(k){
  const {box}=k,cream=0xe5c580;
  box(cream,0,5.3,0,44,10.6,44);
  hipped(k,0,0,47,47,10.5,6.5,terra,{cut:.54});
  k.shape(dome,0xc4d4d0,0,17,0,21,17,21);
  for(let i=0;i<(k.detail?20:10);i++){
    const a=i*2*pi/(k.detail?20:10);
    for(let j=0;j<6;j++){
      const rib=t=>[10.54*Math.cos(a)*Math.cos(t),17+8.56*Math.sin(t),10.54*Math.sin(a)*Math.cos(t)];
      k.beam(steel,rib(j*pi/12),rib((j+1)*pi/12),.069);
    }
  }
  for(let i=0;i<4;i++){
    const yaw=i*pi/2,f=k.frame(0,0,yaw);
    row(k,wall(22*Math.sin(yaw),22*Math.cos(yaw),yaw,32),7,1,3.3,7.4,{color:glass,trim:white,geo:round});
    f(white,0,9,23,34,.6,4);
    for(let j=-3;j<=3;j++){
      f(stone,j*4.8,5,24,.78,10,.76);
      f(black,j*4.8,1.2,24,1.22,2.4,1.2);
    }
  }
  for(const x of [-21,21])for(const z of [-21,21]){
    box(cream,x,14,z,6.7,28,6.7);
    for(const [y,w] of [[6,8],[16,7.8],[27,7.6],[29,5.6]])box(black,x,y,z,w,.65,w);
    box(cream,x,28,z,5,2,5);
    for(let i=0;i<4;i++){
      const f=k.frame(x,z,i*pi/2);
      f(steel,0,11,3.4,.45,9.6,.12);
      f(steel,0,21,3.43,1.2,1.2,.12);
      for(const s of [-1,1])f(glass,s*1.3,5,3.42,1.35,1.66,.15);
    }
    for(let i=0;i<8;i++){
      const a=i*pi/4,q=y=>[x+Math.cos(a)*1.6,y,z+Math.sin(a)*1.6];
      k.beam(steel,q(29),q(31),.08);k.beam(steel,q(31),[x,36,z],.085);
    }
  }
  steps(k,wall(0,24,0,32),31,6,1.25,0,.51);
  box(green,0,8.8,24.8,14,1.9,.38);
  sign(k,wall(0,25,0,14),'MASJID AGUNG GARUT',8.8,.76,'#ffe8ac',.04);
}

// Keep the train on the top chord. The lower deck carries the narrow road.
function bridge(k){
  const {box,beam}=k,iron=0x344848;
  box(wood,0,1.05,0,202,.36,4.2);
  box(iron,0,8.1,0,202,.58,9.4);
  for(const z of [-4.25,4.25]){
    box(iron,0,1.1,z,202,.45,.42);
    for(let j=0;j<=24;j++){
      const x=(j-12)*101/12;
      box(iron,x,4.5,z,.35,7.2,.4);
      if(j<24){
        beam(iron,[x,1.1,z],[x+101/12,8.1,z],.16);
        if(k.detail)beam(iron,[x,8.1,z],[x+101/12,1.1,z],.14);
      }
      if(j%8===0)box(stone,x,3.94,z,1.8,7.88,1.65);
      box(white,x,8.88,z,.1,1.21,.1);
    }
    box(white,0,9.45,z,202,.12,.12);
  }
  // Stone abutments cut into both rims, and the piers down into the gorge.
  for(const s of [-1,1]){
    const x=s*100,y=Math.min(k.ground(x,-5),k.ground(x,5),k.ground(x-s*9,0));
    box(stone,x+s*4,(y+6.9)/2-1,0,12,8.9-y,11.4);
    for(const v of [-1,1])box(0x68824d,x+s*6,(y+7.6)/2-1,v*7.4,16,9.6-y,3.6);
  }
  for(const x of [-67.3,-33.7,0,33.7,67.3]){
    const y=k.ground(x,0),h=.9-y;
    if(h>2)for(const q of [-1,1])for(const z of [-3.6,3.6]){
      beam(iron,[x+q*3,y-1,z*1.35],[x+q*1.2,.9,z],.3);
      if(k.detail)for(let j=0;j<Math.floor(h/7);j++)beam(iron,[x+q*3-q*1.8*j*7/h,y+j*7,z*1.3],[x-q*3+q*1.8*(j+1)*7/h,y+j*7+7,z*1.2],.1);
    }
    if(h>2)box(stone,x,y,0,10,3,13);
  }
  for(let j=-10;j<10;j++){
    const at=(i,z)=>[i*10.1,8.47,z+1.4*(i/10)**6];
    for(const z of [-2.8,-1.3,1.3,2.8])beam(black,at(j,z),at(j+1,z),.09);
    if(k.detail)for(let t=0;t<10;t++)box(wood,(j+t/10)*10.1,8.41,0,.26,.12,8);
  }
}

function temple(k){
  const {box}=k,andesite=0x615e57;
  box(0x75914d,0,.08,0,15,.16,15);
  for(const [y,w,h] of [[0,4.7,.3],[.3,4.5,.33],[.63,4,.79],[1.42,4.5,.25],[1.67,2.9,2.63],[4.3,3.6,.35],[4.65,3.1,.58],[5.23,2.7,.58],[5.81,2.1,.55],[6.36,1.48,.5],[6.86,.9,.54],[7.4,.5,.46]]){
    box(andesite,0,y+h/2,0,w,h,w);
    box(0x888479,0,y+h-.06,0,w+.09,.12,w+.09);
    if(y>=4.3&&y<=6.36)for(const x of [-1,1])for(const z of [-1,1]){
      box(black,x*(w/2-.25),y+h+.1,z*(w/2-.25),.5,.42,.5);
      box(andesite,x*(w/2-.25),y+h+.44,z*(w/2-.25),.28,.36,.28);
    }
  }
  box(0x201f1e,0,2.77,1.51,1.07,2.2,.14);
  for(const s of [-1,1]){
    box(0x827d74,s*.72,2.9,1.64,.35,2.46,.45);
    for(let i=0;i<5;i++)box(andesite,s*.76,.93-i*.16,2.16+i*.35,.3,1.6-i*.27,.4);
  }
  steps(k,wall(0,1.64,0,2),.94,6,1.67,0,.38);
  if(k.detail)for(let i=0;i<8;i++)box(0x514f49,0,1.77+i*.31,0,2.93,.018,2.93);
}

// Local centre, length, width and roof direction of the OSM houses.
const homes=[[-68,54,15,4,-0.07],
  [-66,36,11,5,-0.07],
  [-66,45,11,6,-0.07],
  [-65,20,11,5,-0.07],
  [-64,28,13,5,-0.07],
  [-62,59,11,4,-0.07],
  [-56,69,17,7,-0.07],
  [-52,18,7,3,-0.07],
  [-52,23,9,3,-0.07],
  [-51,30,11,5,-0.07],
  [-51,56,8,5,-0.07],
  [-50,39,12,5,-0.07],
  [-50,47,11,6,-0.07],
  [-41,19,9,5,-0.07],
  [-39,12,11,3,-0.07],
  [-37,7,11,4,-0.07],
  [-37,39,9,4,-0.07],
  [-37,47,11,4,-0.07],
  [-37,55,11,6,-0.07],
  [-36,33,11,4,-0.07],
  [-33,0,13,6,-0.07],
  [-33,26,10,4,-0.07],
  [-30,-10,10,5,-0.07],
  [-25,52,9,4,-0.07],
  [-24,-31,10,3,-0.07],
  [-24,-24,11,6,-0.07],
  [-24,14,9,5,-0.07],
  [-24,20,9,4,-0.07],
  [-24,43,10,7,-0.07],
  [-23,-37,7,5,0.04],
  [-23,36,10,3,-0.07],
  [-22,-48,10,5,0.0],
  [-22,7,7,5,-0.07],
  [-21,-63,9,3,-0.05],
  [-21,-55,9,5,-0.02],
  [-19,-1,10,5,-0.07],
  [-14,19,7,4,-0.07],
  [-14,26,8,5,-0.07],
  [-14,32,7,3,-0.07],
  [-13,10,7,6,1.5],
  [-13,38,8,3,-0.07],
  [-13,45,7,4,-0.07],
  [-13,51,7,4,-0.07],
  [-12,-35,7,4,-0.07],
  [-11,-46,8,5,-0.07],
  [-11,-40,8,3,-0.07],
  [-10,-54,7,4,-0.07],
  [-10,59,9,5,-0.07],
  [-9,-10,11,10,1.17],
  [-8,-61,7,5,-0.1],
  [-6,26,6,5,1.5],
  [-6,45,5,4,-0.07],
  [-5,-23,17,9,-0.34],
  [-5,11,7,6,1.5],
  [-5,19,6,4,-0.07],
  [-4,-33,7,4,-0.07],
  [-4,51,6,3,-0.07],
  [-3,-38,7,4,-0.07],
  [-2,-45,6,5,-0.07],
  [0,-60,6,5,-0.09],
  [1,38,5,4,-0.07],
  [2,19,6,4,-0.07],
  [2,27,6,6,1.5],
  [2,33,6,4,-0.07],
  [3,-31,5,4,-0.07],
  [3,11,8,5,1.5],
  [5,-44,5,5,1.5],
  [5,-37,5,4,-0.07],
  [6,-58,5,4,-0.27],
  [6,-51,6,4,-0.16],
  [6,62,7,5,-0.07],
  [8,45,6,4,-0.07],
  [9,27,6,5,-0.07],
  [10,12,9,4,1.5],
  [11,-34,7,5,-0.07],
  [12,-41,7,6,-0.07],
  [14,62,5,5,-0.07],
  [15,-22,7,4,-0.07],
  [15,-7,14,9,-0.14],
  [15,45,5,4,-0.07],
  [16,13,6,5,1.5],
  [16,21,5,5,1.5],
  [16,28,6,5,1.5],
  [16,51,5,4,-0.07],
  [17,-63,7,7,-0.15],
  [19,-39,6,5,1.5],
  [19,-32,6,4,-0.07],
  [19,-27,6,3,-0.07],
  [20,62,6,4,1.5],
  [23,22,7,5,-0.07],
  [23,40,6,3,-0.07],
  [23,46,7,4,-0.07],
  [24,-20,8,5,-0.07],
  [24,13,7,5,1.5],
  [24,52,7,4,-0.07],
  [25,-47,7,5,-0.07],
  [26,-53,7,4,-0.11],
  [27,-59,7,4,0.0],
  [27,-37,7,5,-0.07],
  [27,61,6,4,1.5],
  [28,-31,8,4,-0.07],
  [32,36,10,4,-0.07],
  [33,-7,10,9,-0.14],
  [33,22,10,6,-0.07],
  [33,30,12,5,-0.07],
  [34,14,10,5,-0.07]];
function village(k){
  const {box}=k;
  for(const [i,[x,z,w,d,yaw]] of homes.entries()){
    const f=k.frame(x,z,yaw),height=d>=8?4.7:3.22;
    f(wood,0,.4,0,w-.4,.68,d-.4);
    f(white,0,(height+.75)/2,0,w,height-.75,d);
    pitched(k,x,z,w+1,d+1,height,d*.36,i%4?0x393731:0x544942,yaw);
    f(black,0,height+d*.36+.27,0,w+1.36,.26,.32);
    if(k.detail){
      for(const s of [-1,1]){
        f(wood,s*w*.46,1.94,d*.5,.16,2.7,.16);
        f(black,s*w*.28,2.1,d*.5,.9,.83,.12);
      }
      f(wood,0,1.78,d*.5,1.1,2.1,.16);
      f(stone,0,.45,d*.5+.3,1.45,.8,.68);
    }
  }
  for(let j=0;j<29;j++){
    const x=49+8*Math.sin(j),z=j*5-66,h=6+(j%6);
    box(wood,x,h/2,z,.44,h,.44);
    k.shape(crown,j%2?0x2a6043:0x537537,x,h,z,7,8,7);
  }
}

function beach(k){
  const {box,beam}=k;
  const coast=[65.8,59.1,52.5,45.8,39.1,32.5,25.8,19.1,15.1,12.3,9.5,6.7,4,8.4,13.1,17.9,22.7];
  const width=[48,42,38,35,30,28,26,25,24,23,23,23,23,26,29,32,35];
  for(let i=0;i<16;i++){
    const x=i*25-200,z=coast[i],b=coast[i+1];
    const shore=u=>z+(b-z)*u/25;
    facet(k,0xe6c78c,[[x,.23,z-width[i]],[x+25,.23,b-width[i+1]],[x+25,.23,b-5],[x,.23,z-5]]);
    // Slope the wet sand down to the sea plane, five metres below land.
    for(const [start,end,y,h,c] of [[-5,1,.23,.12,0xc7ac75],[1,6,.12,-4.9,0xb59c70],[6,8,-4.9,-5.1,0xe3eee5]]){
      facet(k,c,[[x,y,z+start],[x+25,y,b+start],[x+25,h,b+end],[x,h,z+end]]);
    }
    const h=7+i%5;
    beam(wood,[x,0,z-22],[x+2,h,z-20],.26);
    for(let j=0;j<9;j++){
      const a=j*2*pi/9;
      const tip=(u,v,t)=>[x+2+u*Math.cos(a)-v*Math.sin(a),h+t,z-20+u*Math.sin(a)+v*Math.cos(a)];
      for(const s of [-1,1])facet(k,j%2?green:0x5a883d,[tip(0,0,0),tip(2,s*.65,1.1),tip(4.8,0,-.56)]);
    }
    for(let j=0;j<3;j++){
      const u=x+j*6.5,v=shore(j*6.5)-10-(i+j)%3;
      box(wood,u,1.23,v,.1,2.44,.1);
      k.shape(cap,[0xda5942,0xeaba3b,0x3492b0][(i+j)%3],u,2.6,v,4,1.12,4);
      box(0x3881a5,u,.32,v+1,2.9,.1,1);
    }
    if(i%3===0){
      const boat=k.frame(x+12,shore(12)+14,.18);
      const f=(color,u,y,...rest)=>boat(color,u,y-5,...rest);
      f(0x287ba1,0,.31,0,9,.65,1.4);
      for(const s of [-1,1]){
        f(gold,0,.7,s*.68,9,.17,.12);
        f(white,0,.2,s*2,6,.2,.17);
        f(wood,s*2,.72,0,.13,.13,4.4);
      }
      f(0xc84934,0,1.84,0,4,.21,1.8);
      for(const s of [-1,1])f(white,s*1.7,1.27,0,.1,1.24,.1);
    }
  }
}

function airport(k){
  const {box}=k;
  box(steel,0,.13,0,1403,.26,30);
  box(stone,-103,.11,124,257,.22,115);
  for(const s of [-1,1]){
    box(white,0,.28,s*14,1400,.04,.42);
    box(stone,-105+s*107,.12,46,20,.24,68);
    for(let j=-4;j<=4;j++)box(white,s*680,.28,j*2.7,28,.035,1.46);
    for(const side of [-1,1])box(white,s*548,.28,side*6.5,29,.035,4);
  }
  for(let j=-15;j<=15;j++)box(white,41*j,.28,0,20,.04,.6);
  for(let i=0;i<5;i++){
    const x=-202+i*48;
    box(gold,x,.23,121,.22,.02,55);
    box(gold,x,.23,148,10,.02,.28);
  }
  for(const x of [-218,-121]){
    box(0xcbcbd0,x,6,207,42,12,50);
    box(steel,x,5.6,181.8,38,11,.35);
    pitched(k,x,207,54,45,12,4,0x919393,pi/2);
    if(k.detail)for(let i=-5;i<=5;i++)box(stone,x+i*3.3,5.4,181.5,.13,10,.18);
  }
  box(white,-60,3,203,58,6,24);
  row(k,wall(-60,191,pi,56),16,.6,2.62,4.6,{color:glass});
  hipped(k,-60,203,59,26,6,5,terra);
  for(const x of [-80,-60,-40])pitched(k,x,198,31,14,6,5.8,terra,pi/2);
  box(steel,-60,4.1,188,58,.25,6);
  for(let j=-6;j<=6;j++)box(white,-60+j*4.6,2,186,.28,4,.28);
  sign(k,wall(-60,185,pi,32),'NUSAWIRU',5.15,1.68,'#ffffff',.35);
  box(white,5,7.4,197,6,14.8,6);
  box(glass,5,16,197,8,3,8);
  hipped(k,5,197,8,8,17.5,2.25,terra);
  // A parked twin-engine turboprop on the apron.
  const f=k.frame(-58,135,pi/2);
  f(white,0,2,0,15,2,2.2);f(blue,0,1.58,0,15.1,.45,2.24);
  f(white,0,3.1,0,2.4,.24,17);f(blue,-7,4,0,2,3,.24);
  f(white,-6,3,0,1.8,.24,6);f(glass,6,2.45,0,2,.64,2.27);
  for(const s of [-1,1]){
    f(blue,1,2.7,s*3,3.5,1.17,1.14);
    f(black,2.85,2.7,s*3,.11,3,.2);
    f(black,0,.68,s*1.2,.61,1.2,.27);
    for(let i=-4;i<5;i++)f(glass,i,2.43,s*1.1,.55,.51,.12);
  }
}

const eight=new THREE.CylinderGeometry(.5*1.0824,.5*1.0824,1,8).rotateY(pi/8),flare=new THREE.CylinderGeometry(.5*1.0824,.3*1.0824,1,8).rotateY(pi/8),disc=new THREE.CylinderGeometry(.5,.5,1,32);
// Tall window with a pointed head, in unit size.
const point=new THREE.ExtrudeGeometry(new THREE.Shape([[-.5,0],[.5,0],[.5,.8],[0,1],[-.5,.8]].map(v=>new THREE.Vector2(...v))),{depth:1,bevelEnabled:false});
const palm=(k,x,z,h)=>{k.beam(wood,[x,0,z],[x,h,z],.24);const n=k.detail?9:5;for(let i=0;i<n;i++){const a=i*2*pi/n,q=(r,y)=>[x+Math.cos(a)*r,h+y,z+Math.sin(a)*r];k.beam(0x5a883d,q(0,0),q(1.4,.7),.17);k.beam(0x4f7a3b,q(1.4,.7),q(2.7,-.5),.15);}};
// Ciamis: the fountain square and, across the street, the great mosque between
// its two minarets. Plan and paving follow satellite imagery.
function ciamis(low,p){
  // The square lies just above the grass of the map.
  const k=raised(low,.6),{box,shape,detail}=k,grass=0x5f9a45,pave=0x9a948c,brick=0xc25b36,cream=0xeee6d3,leaf=0x2f6b55,pink=0xc45aa8;
  const orb=detail?ball:lowball,plate=detail?disc:eight;
  const flat=(c,y,...v)=>facet(k,c,v.map(([a,b])=>[a,y,b]));
  // Lawns round a loop path, and the avenue with hedges through the middle.
  const loop=(a,b,y,c,r)=>flat(c,y,...[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,t],j)=>Array.from({length:7},(_,i)=>{const w=(j+i/6)*pi/2;return [s*(a-r)+r*Math.cos(w),t*(b-r)+r*Math.sin(w)];})));
  {const q=p.path.map(v=>[v.x,v.y]);flat(0x5a9341,.12,...q);q.forEach((a,i)=>{const b=q[(i+1)%q.length],t=Math.sign(a[0]*b[1]-a[1]*b[0]);facet(k,0xd8d2c5,[[...a],[...b]].flatMap(([x,z],j)=>j?[[x,-.6,z],[x,.12,z]]:[[x,.12,z],[x,-.6,z]]),[(b[1]-a[1])*t,0,(a[0]-b[0])*t]);});}
  loop(54,40,.28,pave,22);loop(49,35.5,.44,grass,18);
  box(pave,0,.52,0,98,.2,13);
  for(const s of [-1,1])for(const [u,w] of [[-38,22],[28,42]]){box(0x3d7436,u,.9,s*7.2,w,1,1.2);box(0xd9d4c6,u,.7,s*.6,w,.2,.3);}
  const x=-10,z=-1;
  shape(eight,pave,x,.6,z,33,.5,33);
  for(let i=0;i<4;i++)if(detail||i%3===0)shape(eight,i%2?0xd8d2c5:0xbab3a6,x,.95+i*.3,z,24-i*2.4,.3,24-i*2.4);
  for(let i=0;i<4;i++){const a=i*pi/2+pi/4,f=k.frame(x+13.6*Math.cos(a),z-13.6*Math.sin(a),a+pi/2);f(0x8f4a86,0,1.4,0,8,1.1,.7);}
  // Fountain: a cream bowl, purple petals, then a green and a red dish.
  shape(plate,cream,x,2.8,z,8.6,1.8,8.6);k.m.shape(plate,0x58a9b8,x,3.62,z,7.8,.3,7.8,0,true);shape(flare,cream,x,4.2,z,5,1.9,5);
  shape(plate,pink,x,5.2,z,6.4,.5,6.4);
  for(let i=0;i<(detail?14:7);i++){const a=i*2*pi/(detail?14:7);shape(crown,i%2?0xd77cc0:0xa64592,x+3.2*Math.cos(a),5.2,z+3.2*Math.sin(a),1.3,.9,1.3);}
  shape(plate,0xe4c14a,x,5.9,z,1.8,1.2,1.8);shape(flare,0x4f9d5a,x,6.7,z,3.8,.6,3.8);shape(plate,cream,x,7.5,z,1,1.3,1);shape(flare,0xb8433a,x,8.3,z,2.4,.5,2.4);k.beam(0xdfe9ea,[x,8.5,z],[x,10.2,z],.14);
  // West wall with the name and a bed of brick, and the brick crescent opposite.
  const arc=(a,b,l,bow,y,c)=>{for(let i=-5;i<5;i++){const q=(j,e)=>[e-bow*(j/5)**2,j*l/5];flat(c,y,q(i,a),q(i+1,a),q(i+1,b),q(i,b));}};
  arc(-65,-58,24,-1.5,.5,cream);arc(-58,-53,25,-2,.6,brick);arc(52,61,26,-5,.5,brick);
  box(cream,-62.4,1.4,0,.9,2.2,40);for(const s of [-1,1]){shape(plate,cream,-62,1.6,s*24,4.4,2.8,4.4);shape(orb,pink,-62,3,s*24,5.6,5.2,5.6);}
  sign(k,wall(-62.9,0,-pi/2,40),'ALUN-ALUN CIAMIS',1.45,1.7,'#8f2f7d',.1);
  for(let i=0;i<10;i++)for(const s of [-1,1]){const u=-44+i*10.2;if(detail||(i+s)%5===0)k.tree(u,s*44.6,7+(i*3+s)%3);}
  for(const [u,v,h] of [[-20,-28,12],[-8,-31,12],[-14,30,11],[-2,32,12],[-55,-37,10],[-56,40,11],[56,-38,10],[58,38,10]])k.tree(u,v,h);
  if(detail)for(const u of [-40,-32,16,26,36])for(const s of [-1,1])palm(k,u,s*10.5,5.2);
  {const k=low,{box,shape}=k,flat=(c,y,...v)=>facet(k,c,v.map(([a,b])=>[a,y,b]));
  // Mosque hall below the great dome, turned towards Mecca.
  const o=spot(p,167764.5,126624,-.372),g=k.frame(o.x,o.z,o.yaw+pi/2),h=wall(o.x,o.z,o.yaw+pi/2,30);
  const tall=(f,n,w,y,e,gap,out=.05)=>{for(let i=0;i<n;i++){const [a,b]=at(f,(i-(n-1)/2)*gap,out);if(detail)shape(point,0xc9a85a,a,y-.25,b,w+.7,e+.6,.22,f.yaw);shape(point,0x2d6a58,a,y,b,w,e,.36,f.yaw);}};
  g(cream,0,5.4,0,30,10.8,25);g(leaf,0,10.2,0,31.4,.8,26.4);g(0xddd3bd,0,11,0,29.4,1,24.4);g(0x8d8f8b,0,11.4,0,28.6,.3,23.6);
  for(let i=0;i<4;i++){const a=i*pi/2,[u,v]=at(h,Math.sin(a)*15,Math.cos(a)*12.5);tall(wall(u,v,h.yaw+a,i%2?25:30),i%2?4:5,2,1.6,7.4,i%2?5.6:5.6);}
  const [du,dv]=at(h,0,-1);
  shape(plate,cream,du,12.4,dv,18.6,2,18.6);shape(plate,0xc9a85a,du,13.3,dv,18.9,.35,18.9);shape(orb,leaf,du,14.6,dv,18.2,19,18.2);
  // Gold star over the crown and gold triangles above the drum.
  const on=(t,e,b=.12)=>[du+(9.1+b)*Math.cos(e)*Math.cos(t),14.6+(9.5+b)*Math.sin(e),dv+(9.1+b)*Math.cos(e)*Math.sin(t)];
  const n=detail?12:6;for(let i=0;i<n;i++){const t=i*2*pi/n,w=pi/n;for(const [a,b,c] of [[on(t-w,1.22),on(t+w,1.22),on(t,.78)],[on(t-w*.8,.12),on(t+w*.8,.12),on(t,.5)]])facet(k,0xd8b04a,[a,b,c]);facet(k,0xd8b04a,[on(t-w,1.22),on(t+w,1.22),on(t,1.56)]);}
  k.beam(0xd8b04a,[du,24,dv],[du,27,dv],.16);shape(orb,0xd8b04a,du,25,dv,.9,.9,.9);
  for(const a of [-1,1])for(const b of [-1,1]){const [u,v]=at(h,a*13.6,b*11.1);shape(eight,cream,u,12.4,v,3,3,3);shape(eight,leaf,u,14,v,3.5,.35,3.5);shape(orb,leaf,u,14.8,v,2.6,3.2,2.6);if(detail)k.beam(0xd8b04a,[u,16,v],[u,17.4,v],.09);}
  // Wide porch: flat roof with a green edge on pointed arches.
  const q=(X,Z)=>{const e=spot(p,X,Z,0);return [e.x,e.z];},roof=[q(167780.5,126613.5),q(167795.5,126615),q(167795.5,126644),q(167771.5,126643.5)];
  const slabs=(y0,y1,c,t)=>{flat(t,y1,...roof);for(let i=0;i<4;i++){const [a,b]=[roof[i],roof[(i+1)%4]];facet(k,c,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[b[1]-a[1],0,a[0]-b[0]]);}};
  slabs(5,6.2,leaf,leaf);slabs(6.2,7.1,cream,0xd9d4c6);slabs(0,.8,0xcfcabd,0xe3ddcf);
  const e=spot(p,167795.5,126629.5,pi/2),f=wall(e.x,e.z,e.yaw,29);
  box(cream,e.x-7,2.9,e.z+.2,9,4.3,24);
  for(let i=0;i<7;i++){const [u,v]=at(f,(i-3)*4.7,-.5);box(cream,u,2.9,v,.8,4.2,.8);}
  tall(wall(e.x-2.5,e.z+.2,pi/2,24),5,3,.85,3.8,4.7);
  sign(k,f,'MASJID AGUNG CIAMIS',6.55,.75,'#2f6b55',.12);steps(k,f,24,3,.8,0,.5);
  // Red and grey stripes of the forecourt.
  const c=spot(p,167807,126629.5,0);for(let i=0;i<12;i++)box(i%2?0xb8726a:0x8d8681,c.x+.6,.2,c.z+(i-5.5)*2.9,15,.24,2.9);
  // Twin minarets of stone with green pointed windows and a wide gallery.
  for(const [X,Z] of [[167822,126598.5],[167821,126651.5]]){
    const m=spot(p,X,Z,0),t=(color,y,d,u,b=eight)=>shape(b,color,m.x,y+u/2,m.z,d,u,d);
    t(0xcfc4ae,0,9.4,1);t(cream,1,7,17);if(detail)for(let i=0;i<6;i++)t(0xb98f74,3.4+i*2.5,7.06,.22);
    for(let i=0;i<4;i++){const a=i*pi/2,w=wall(m.x+3.5*Math.sin(a),m.z+3.5*Math.cos(a),a,3);shape(point,leaf,w.x,2.2,w.z,2,14.4,.3,a);const [u,v]=at(w,0,.3);if(detail)shape(point,0x46606a,u,2.8,v,1.1,12.8,.12,a);}
    t(0xcdbfa4,17.6,11.6,2.6,flare);t(cream,20.2,11.6,1.8);t(leaf,22,12,.4);t(cream,22.4,8,1.6);t(leaf,24,8.8,.35);t(cream,24.3,5.6,2);t(leaf,26.3,6,.3);
    t(cream,26.6,3.2,4.2);for(let i=0;i<(detail?8:4);i++){const a=i*pi/(detail?4:2);if(detail)shape(point,leaf,m.x+1.6*Math.sin(a),27,m.z+1.6*Math.cos(a),.7,3.4,.12,a);}
    t(leaf,30.8,4,.35);t(cream,31.1,2.6,1.4);t(leaf,32.5,3,.25);shape(orb,0x3c5e6a,m.x,33.6,m.z,1.9,3,1.9);k.beam(0xc9d2d2,[m.x,35,m.z],[m.x,36.4,m.z],.09);
  }
  }
}

// Banjar: long tiled station with a higher hall, and the old shed over the
// first platform. The front, +z, looks south.
function banjar(k,p){
  const {box,beam,detail}=k,tile=0x6f4a3c,dado=0x5a6873,line=0xb8452f,iron=0x8b969c;
  const part=(x,z,w,d,h)=>{box(white,x,h/2,z,w,h,d);box(dado,x,.65,z,w+.2,1.3,d+.2);box(line,x,1.42,z,w+.24,.16,d+.24);};
  part(0,-2.8,90,10.4,4.1);pitched(k,0,-2.8,92,12.6,4,2.6,tile);
  for(const x of [-39,37]){part(x,2.6,x<0?12:14,10,4.1);hipped(k,x,2.4,x<0?12:14,11,4.1,2.8,tile,{over:.7,eave:line});}
  part(4,-1.6,29,12.6,5.4);hipped(k,4,-1.6,29,12.6,5.4,4.4,tile,{over:1.1,eave:line});
  // Lower roof over the doors with the name board standing on it.
  const f=wall(4,4.7,0,29);
  facet(k,tile,[[-11.6,4.7,4.6],[15.6,4.7,4.6],[16,3.7,7.6],[-12,3.7,7.6]]);facet(k,0x8a7a6a,[[-11.6,4.5,4.6],[15.6,4.5,4.6],[16,3.5,7.6],[-12,3.5,7.6]],[0,-1,0]);box(line,2,3.6,7.6,28.2,.3,.16);
  for(const x of [-11,-4,3,10,15])box(white,x,1.85,7,.42,3.7,.42);
  box(0xdfe7ee,1,5.35,7,9.2,1.9,.24);for(const s of [-1,1])box(white,1+s*3.4,4.3,6.9,.18,1.4,.18);
  sign(k,wall(1,7.1,0,9),'BANJAR',5.35,1.1,'#2466a8',.04);
  row(k,f,3,.15,5.2,3.1,{color:0x3a4043,trim:white,u:-5,step:6.4});row(k,f,1,1.4,5,1.8,{color:glass,trim:white,u:11});
  if(detail)for(const u of [-11.4,-5,1.4])for(let i=-4;i<=4;i++)box(0xd8dcda,4+u+i*.56,1.5,5.1,.09,2.6,.09);
  for(const [x,w,n] of [[-22,21,5],[24.5,11,3]])row(k,wall(x,2.4,0,w),n,1.5,2.3,1.7,{color:glass,trim:0xffffff});
  for(const x of [-39,37])row(k,wall(x,7.6,0,12),3,1.5,1.8,1.7,{color:glass,trim:0xffffff});
  row(k,wall(0,-8,pi,88),detail?20:8,.95,1.6,2.3,{color:0x51666c,trim:0xffffff});
  // Platform shed: posts, brackets and a raised middle roof of grey sheets.
  const o=spot(p,188935.34,132111.94,-.0484),g=k.frame(o.x,o.z,o.yaw),q=(u,y,v)=>{const [a,b]=at(o,u,v);return [a,y,b];};
  g(stone,0,.4,0,86,.8,8.6);g(gold,0,.83,-3.7,86,.06,.25);
  pitched(k,o.x,o.z,85,8.6,4.6,1.9,iron,o.yaw);{const [a,b]=at(o,0,0);pitched(k,a,b,72,3.4,6.3,.9,0x7a868d,o.yaw);}
  for(const s of [-1,1])g(0x9fb0ba,0,6.2,s*1.5,71,.8,.12);
  const m=detail?15:8;for(let i=0;i<m;i++)for(const s of [-1,1]){const u=(i/(m-1)-.5)*82;g(0xaab4b8,u,2.7,s*3.5,.24,4,.24);if(detail){beam(iron,q(u,3.6,s*3.5),q(u+1,4.7,s*3.5),.07);beam(iron,q(u,3.6,s*3.5),q(u-1,4.7,s*3.5),.07);}}
  for(const s of [-1,1]){
    facet(k,0x9fb0ba,[q(s*42.3,4.7,-4),q(s*42.3,4.7,4),q(s*42.3,6.6,0)],[s*Math.cos(o.yaw),0,0]);
    g(0xf5f5f0,s*42.6,5.1,0,.16,1.5,3.8);const [a,b]=at(o,s*42.7,0);sign(k,wall(a,b,o.yaw+s*pi/2,4),'Banjar',5.1,.9,'#59636a',.03);
  }
}

export const rows=[
  {group,id:'agungGarut',name:'Masjid Agung Garut',kind:'culture',h:37,draw:mosque,view:{zoom:90,bearing:75,pitch:22}},
  {group,id:'garutKA',name:'Stasiun Garut',kind:'transit',h:14,pad:19,draw:station,view:{zoom:85,bearing:12,pitch:21}},
  {group,id:'cibatuKA',name:'Stasiun Cibatu',kind:'transit',h:9,pad:28,draw:station,view:{zoom:64,bearing:34,pitch:20}},
  {group,id:'tasikKA',name:'Stasiun Tasikmalaya',kind:'transit',h:13,pad:25,draw:station,view:{zoom:75,bearing:-34,pitch:21}},
  {group,id:'cirahong',base:213.6,name:'Jembatan Cirahong',kind:'transit',h:10,pad:146,draw:bridge,view:{zoom:182,bearing:115,pitch:16,scaled:false}},
  {group,id:'pantaiPgd',name:'Pantai Barat Pangandaran',alias:['Pantai Pangandaran'],kind:'park',h:13,pad:22,draw:beach,view:{scaled:false,minY:-6,zoom:213,bearing:-47,pitch:28}},
  {group,id:'nusawiru',name:'Bandara Nusawiru',kind:'transit',h:20,parts:['apronNusa'],keep:(x,z)=>z>171&&z<239&&x>-245&&x<14,pad:64,draw:airport,view:{zoom:666,bearing:179,pitch:37}},
  {group,id:'cangkuang',name:'Candi Cangkuang',kind:'culture',h:8,pad:9,draw:temple,view:{zoom:22,bearing:116,pitch:19}},
  {group,id:'naga',name:'Kampung Naga',kind:'culture',h:16,pad:16,draw:village,view:{zoom:159,bearing:36,pitch:34}},
  {group,id:'alunCiamis',name:'Alun-Alun Ciamis · Masjid Agung',alias:['Masjid Agung Ciamis','Taman Raflesia Ciamis'],kind:'culture',h:37,pad:3,parts:['masjidCms','menaraCms','menaraCms2'],draw:ciamis,view:{zoom:235,bearing:112,pitch:30}},
  {group,id:'banjarKA',name:'Stasiun Banjar',kind:'transit',h:11,pad:2,parts:['peronBjr'],draw:banjar,view:{zoom:68,bearing:-28,pitch:22}}
];
export const stationSites={'ka:GRT':'garutKA','ka:CB':'cibatuKA','ka:TSM':'tasikKA','ka:BJR':'banjarKA'};
