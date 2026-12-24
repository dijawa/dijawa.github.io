import * as THREE from 'three';
import { mass } from '../bumn/kit.js';
import { sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../kawasan/bogor.js';

// OSM ways 285843873, 1123676979, 777966162 and 1361608393. Heights estimated.
// The path at Situ Gunung includes the approaches on both sides.
export const plans={
  stasiunSmi:[10455.38,82216.57,-.2568,66.7,13.7,9,[[-33.3,-4.8,-5.4,-4.8,-5.4,-6.8,2.3,-6.8,12.4,-6.8,12.4,-4.9,33.3,-4.9,33.3,6.8,31,6.8,-28.9,6.8,-33.3,6.8]]],
  juangSmi:[10224.62,81548.37,-.809,49.8,31.6,15,[[-16.7,-15.8,-16.8,-3.7,-24.8,-3.7,-24.9,15.8,24.7,15.8,24.9,-15.8]]],
  agungRatu:[-31516.73,89213.75,-.8964,47.2,45.5,35,[[-23.6,-.2,-11.5,17.5,1.8,11.6,2.8,13.7,3.9,13.2,9.3,11.1,19.4,22.8,23.6,22.2,23.6,19.4,15.5,-2.9,23.6,-6,19.5,-16.7,11,-13.3,6.8,-22.8,-17.7,-11.9,-14.9,-4.6]]],
  situGunung:[10516.21,71696.27,.6335,443.6,2,48,[[-221.8,-1,-121.5,-1,121.5,-1,221.8,-1,221.8,1,121.5,1,-121.5,1,-221.8,1]]]
};
Object.assign(footprints,plans);
const pi=Math.PI,ivory=0xf7f4e9,plaster=0xe8e2d5,slate=0x414b54,glass=0x293d45,steel=0x65747a,
  stone=0xb5b3a6,wood=0x91633b,teal=0x10998a,forest=0x196254,gold=0xe3b43c,inkBlue=0x273956;
const cap=new THREE.SphereGeometry(.5,28,12,0,2*pi,0,pi/2);
const shaft=new THREE.CylinderGeometry(.5,.5,1,12);
const finial=new THREE.ConeGeometry(.5,1,12);

function station(k,p){
  const {box}=k,front=wall(3.5,-6.8,pi,18);
  mass(k,p.path,0,5.2,{style:'plain',wall:ivory,roof:slate,parapet:0});
  pitched(k,0,1,69,14.6,5.2,2.55,steel);
  box(ivory,3.5,3.2,-.1,18,6.4,13.5);
  pitched(k,3.5,0,15.4,19.2,6.35,2.5,slate,pi/2);
  facet(k,ivory,[[-6.1,6.35,-7.7],[13.1,6.35,-7.7],[3.5,8.85,-7.7]],[0,0,-1]);
  box(ivory,3.5,5.8,-7.23,18,1.25,1);
  row(k,front,3,.46,2.95,4.64,{geo:round,color:glass,trim:stone,step:4.6});
  box(steel,3.5,5.3,-8.95,16.8,.2,3.8);
  box(slate,3.5,4.28,-10.95,5.5,.95,.24);
  sign(k,front,'SUKABUMI',6.63,1.04,'#283044',1.06);
  sign(k,front,'SUKABUMI',4.32,.51,'#ffffff',4.33);
  for(const s of [-1,1]){
    const x=s<0?-19.4:22.9,w=s<0?27:20;
    row(k,wall(x,-4.9,pi,w),s<0?7:5,1.1,1.68,2.7,{color:glass,trim:stone});
    box(steel,x,4.45,-6.4,w,.22,3.9);
    box(slate,x,.63,-4.9,w,1.25,.2);
    k.beam(slate,[3.5+7.5*s,5.28,-10.8],[3.5+7.5*s,6.22,-7.7],.065);
    for(let i=-1;i<=1;i++)box(0x788983,3.5+s*4.6+i*.85,1.84,-7.24,.74,2.76,.17);
    if(k.detail)for(let j=0;j<5;j++)box(ivory,3.5+s*4.6,1+j*.49,-7.34,2.4,.05,.04);
  }
  steps(k,front,15,3,.45,.37,.42);
  box(stone,0,.36,8,111,.72,2.8);
  box(gold,0,.736,9,109,.035,.27);
  pitched(k,0,7.9,105,5.9,4.6,.85,steel);
  for(let i=-8;i<=8;i++){
    const x=i*6.25;
    box(ivory,x,2.7,8.5,.25,4,.25);
    box(slate,x,1.28,8.5,.34,1.2,.34);
    if(k.detail)for(const s of [-1,1])k.beam(steel,[x,3.58,8.5],[x+s*1.6,4.65,8.5],.075);
  }
  row(k,wall(0,6.8,0,64),12,.9,2.15,3.05,{geo:round,color:glass,step:5.1});
  box(inkBlue,0,3.95,8.67,9,1.25,.25);
  sign(k,wall(0,8.8,0,9),'SUKABUMI',3.93,.78,'#ffffff',.06);
  if(k.detail)for(let i=-5;i<=5;i++)box(0xd4d6dd,i*2.5,.3,-12,.22,.6,.22);
}

function juang(k,p){
  const {box}=k,blue=0x394968,base=0x504e4c;
  mass(k,p.path,0,11.45,{style:'plain',wall:ivory,roof:stone,parapet:.45});
  hipped(k,3.75,-1,36,25,11.5,3.3,0x806255,{over:0});
  box(base,0,.6,15.9,49.6,1.2,.33);
  for(const s of [-1,1]){
    for(const x of [s*13.4,s*22.1]){
      const f=wall(x,16.82,0,5);
      box(plaster,x,6.52,15.84,5.35,13.04,2.04);
      box(ivory,x,12.78,16,5.86,.44,2.5);
      box(0xd1cbbd,x,12.33,16,5.7,.19,2.44);
      row(k,f,1,1.08,1.35,10.25,{geo:round,trim:ivory,color:0xdcd6c7,out:.2});
      for(let j=-3;j<=3;j++)box(ivory,x+j*.78,13.28,16.8,.41,.58,.7);
    }
    for(const x of [s*7.65,s*17.7])for(const y of [1.55,6.68]){
      row(k,wall(x,15.91,0,4.2),2,y+1.95,1.35,.95,{geo:round,color:glass,step:1.76});
      box(ivory,x,y+1.87,16.44,4.3,.18,1.27);
      for(const side of [-1,1]){
        box(glass,x+.88*side,y+.9,15.99,1.38,1.74,.22);
        if(k.detail){
          box(ivory,x+.88*side,y+.9,16.14,.105,1.75,.11);
          box(ivory,x+.88*side,y+.9,16.14,1.46,.1,.12);
        }
      }
    }
    row(k,wall(s*17.7,16.1,0,3),1,.06,2.52,3.55,{geo:round,color:0x403736});
    box(ivory,5.1*s,2.57,22.58,.79,5.14,.79);
    box(stone,5.1*s,.58,22.58,1.16,1.16,1.16);
    row(k,wall(24.9*s,0,s*pi/2,23),6,2,1.4,3.8,{color:glass,trim:stone,step:3.7});
  }
  for(let i=-13;i<=13;i++)box(ivory,i*.78,11.96,15.59,.42,.52,.5);
  box(0x382d24,0,2.32,16.1,9,4.64,.4);
  box(plaster,0,5.23,19.7,13,.5,8.6);
  pitched(k,0,19.7,8.8,13.2,5.5,3.47,blue,pi/2);
  facet(k,ivory,[[-6.6,5.5,24.1],[6.6,5.5,24.1],[0,8.97,24.1]],[0,0,1]);
  box(forest,0,6.73,24.19,1.15,1.24,.14);
  box(gold,0,6.85,24.3,.58,.66,.08);
  sign(k,wall(0,15.86,0,22),'G E D U N G   J U A N G   4 5',12.99,1.05,'#45382c',.4);
  sign(k,wall(0,15.86,0,18),'PEMERINTAH KOTA',10.47,.62,'#292b30',.18);
  sign(k,wall(0,15.86,0,18),'SUKABUMI',9.39,.9,'#292b30',.18);
  if(k.detail){
    box(steel,-15,7.3,28,.13,14.6,.13);
    for(let i=0;i<2;i++)box(i?0xcf2d31:ivory,-13.27,13+i*.88,28,3.42,.88,.1);
    for(const s of [-1,1])for(let i=0;i<5;i++)box(0x48643a,s*(8+i*2),.56,25,1.94,1.1,1.15);
  }
}
// Green galleries, a broad white central dome and two unequal towers.
function mosque(k,p){
  const yaw=2.01,c=Math.cos(yaw),s=Math.sin(yaw),f=k.frame(-1,-2,yaw);
  const place=(u,v)=>[-1+c*u+s*v,-2-s*u+c*v];
  mass(k,p.path,0,1.1,{style:'plain',wall:stone,roof:plaster,parapet:0});
  f(forest,0,6.8,0,30,12,27);
  for(let j=0;j<4;j++){
    const a=yaw+j*pi/2,len=j%2?27:30,depth=j%2?15:13.5;
    const face=wall(-1+depth*Math.sin(a),-2+depth*Math.cos(a),a,len);
    for(const y of [1.1,6.8]){
      row(k,face,9,y,2.24,4.4,{geo:round,trim:teal,color:glass,step:len/9});
      k.frame(-1,-2,a)(teal,0,y+.56,depth+.42,len+.7,1.08,.52);
      if(k.detail)for(let i=-4;i<=4;i++)k.frame(-1,-2,a)(ivory,i*len/9,y+3,depth+.36,.13,3,.18);
    }
    for(let i=-5;i<=5;i++)k.frame(-1,-2,a)(plaster,i*len/10,6.7,depth+.55,.32,12.6,.52);
  }
  for(const y of [6.4,12.4]){
    f(ivory,0,y,0,32,.44,29);
    f(teal,0,y+.53,0,32.3,.65,29.3);
  }
  hipped(k,-1,-2,32,29,13.4,2.1,forest,{yaw,cut:.34});
  k.shape(shaft,plaster,-1,15.4,-2,21,1.8,21);
  k.shape(cap,ivory,-1,16,-2,22,15,22);
  k.shape(finial,gold,-1,24.25,-2,1.1,3,1.1);
  const [x,z]=place(0,18);
  f(inkBlue,0,3.2,14,8,6,.75);
  for(const side of [-1,1]){
    f(ivory,side*5,7.45,20,.92,14.9,.92);
    f(stone,side*5,1.1,20,1.48,2.2,1.48);
    f(ivory,side*4.75,13.5,17,1.24,2.8,6.3);
  }
  for(let j=0;j<18;j++){
    const arch=t=>{const [u,v]=place(5*Math.cos(t),20);return [u,11.4+3.2*Math.sin(t),v];};
    k.beam(ivory,arch(j*pi/18),arch((j+1)*pi/18),.52);
  }
  hipped(k,x,z,12,8,15.1,1.85,forest,{yaw});
  steps(k,wall(x,z,yaw,12),9.8,6,1.1,2,.41);
  for(const side of [-1,1]){
    const [a,b]=place(side*17,side>0?15:14),height=side>0?33:16;
    const g=k.frame(a,b,yaw);
    g(slate,0,3,0,5,6,5);
    for(let j=0;j<4;j++){
      const turn=yaw+j*pi/2,face=k.frame(a,b,turn);
      face(ivory,0,height/2+.3,0,3.4,height,3.4);
      for(let t=0;t<4;t++){
        const h=(height-6)/4;
        face(0x244d50,0,5+(t+.5)*h,1.72,1.24,h-.52,.12);
        face(stone,0,5+t*h,1.76,3.8,.25,.35);
      }
      for(const i of [-1,1]){
        const point=(r,y)=>[a+i*r*Math.cos(turn)+r*Math.sin(turn),y,b-i*r*Math.sin(turn)+r*Math.cos(turn)];
        k.beam(ivory,point(2.8,1),point(1.46,height),.44);
      }
    }
    k.shape(shaft,stone,a,height,b,4.68,.52,4.68);
    k.shape(cap,ivory,a,height+.22,b,4.94,5,4.94);
    k.shape(finial,gold,a,height+3.15,b,.5,1.6,.5);
  }
  sign(k,wall(x,z,yaw,10),'MASJID AGUNG',6.6,.67,'#f6df87',2.5);
}

// The flat map cannot cut a ravine. Two forested spurs carry the timber
// approach paths, with a 243 m suspended deck and steel stays between them.
function bridge(k){
  const half=121.5,height=35,deck=x=>height-6.8*(1-(x/half)**2);
  const woodDark=0x684739,wire=0x565d5c;
  const spans=k.detail?72:24;
  const step=2*half/spans;
  for(let i=0;i<spans;i++){
    const x=-half+i*step,b=x+step,y=deck(x),v=deck(b);
    facet(k,i%3?wood:woodDark,[[x,y,-.95],[x,y,.95],[b,v,.95],[b,v,-.95]]);
    facet(k,woodDark,[[x,y-.16,-.95],[x,y-.16,.95],[b,v-.16,.95],[b,v-.16,-.95]],[0,-1,0]);
    for(const s of [-1,1]){
      const rail=(h,r,color)=>k.beam(color,[x,y+h,s*.93],[b,v+h,s*.93],r);
      rail(-.08,.115,wire);rail(1.34,.095,plaster);
      if(k.detail){
        for(let j=1;j<=3;j++)rail(.33*j,.026,wire);
        k.beam(slate,[x,y,s*.93],[x,y+1.38,s*.93],.048);
        k.beam(gold,[x,y+.025,s*.72],[b,v+.025,s*.72],.045);
      }
      if(!k.detail||i%2===0){
        const cable=u=>deck(u)+1.65+7.9*(u/half)**2;
        const q=x+step*(k.detail?2:1);
        k.beam(steel,[x,cable(x),s*1.34],[q,cable(q),s*1.34],.111);
        k.beam(steel,[x,cable(x),s*1.34],[x,y,s*.93],.065);
      }
    }
  }
  for(const side of [-1,1]){
    const x=side*half;
    const ridge=(u,z)=>height*Math.max(0,1-(u<5?(u-5)**2/43**2:((u-5)/95)**1.55)-(z/43)**2);
    const point=(u,z)=>[x+side*u,ridge(u,z)-.6,z];
    for(let i=-5;i<13;i++)for(let j=-6;j<6;j++){
      const u=i*8,z=j*8;
      facet(k,[0x425f31,0x4b6c38,0x506e39][(i+j+12)%3],[point(u,z),point(u+8,z),point(u+8,z+8),point(u,z+8)]);
    }
    for(let i=0;i<(k.detail?148:36);i++){
      const u=-32+i*57%121,z=(i*73%75)-37;
      if(Math.abs(z)<5)continue;
      const y=ridge(u,z),r=4+(i%5)*.81;
      k.shape(leaf,[0x2c593b,0x406b37,0x57783a,0x386044][i%4],x+side*u,Math.max(y+r*.39,r*.66),z,r*1.42,r*1.32,r*1.4);
    }
    // Follow the steep ends of the ridge without gaps between planks.
    const path=(u,z)=>[x+side*u,ridge(u,0)+.28,z];
    for(let i=0;i<25;i++){
      const u=i*4;
      facet(k,i%2?woodDark:wood,[path(u,-1.08),path(u,1.08),path(u+4,1.08),path(u+4,-1.08)]);
    }
    k.box(wood,x,height-.21,0,7,.51,5);
    for(const s of [-1,1]){
      k.box(woodDark,x,height+4.8,s*1.63,.64,10,.64);
      k.beam(wire,[x,height+9.55,s*1.35],[x+side*25,height-1,s*2.3],.14);
      k.beam(wood,[x,height+5,s*1.63],[x,height+7.65,-s*1.63],.12);
    }
    k.box(woodDark,x,height+9.2,0,1,.54,4);
    hipped(k,x,0,4.4,4.4,height+9.8,2.32,woodDark,{over:.45});
  }
}
const leaf=new THREE.IcosahedronGeometry(.5,0);
const group='Sukabumi';
export const rows=[
  {group,id:'stasiunSmi',name:'Stasiun Sukabumi',kind:'transit',h:10,pad:24,draw:station,view:{zoom:79,bearing:178,pitch:23}},
  {group,id:'juangSmi',name:'Gedung Juang ’45 Sukabumi',alias:['Gedung Juang 45'],kind:'culture',h:16,pad:16,draw:juang,view:{zoom:72,bearing:-29,pitch:22}},
  {group,id:'agungRatu',name:'Masjid Agung Palabuhanratu',alias:['Masjid Agung Pelabuhan Ratu'],kind:'culture',h:38,pad:14,draw:mosque,keep:(u,v)=>Math.abs(u)<21&&Math.abs(v)<20,view:{zoom:103,bearing:45,pitch:24}},
  {group,id:'situGunung',name:'Jembatan Gantung Situ Gunung',alias:['Situ Gunung Suspension Bridge'],kind:'park',h:48,pad:53,draw:bridge,keep:(u,v)=>Math.abs(v)<4||Math.abs(Math.abs(u)-140)<60&&Math.abs(v)<35,view:{zoom:283,bearing:55,pitch:22,scaled:false}}
];
export const stationSites={'ka:SI':'stasiunSmi'};
