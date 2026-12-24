import * as THREE from 'three';
import { sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, wall } from '../kawasan/bogor.js';

// Local metres from OSM outlines. The old and new Gubeng halls straddle
// the tracks. Keep a separate mask for each so trains can pass between them.
export const plans={
  tuguPahlawan:[653265.7,117689.2,-.129,60,60,42,[[-30,-30,30,-30,30,30,-30,30]]],
  museum10:[653274.6,117642.8,-.129,63,42,9,[[-31,-14,31,-14,31,14,16,14,16,21,-21,21,-21,14,-31,14]]],
  hotelMajapahit:[653529.5466,119253.2928,0.8287,173.1765,143.9116,14,[[-43.1,-71.9,81.4,-72,86.5,-49,86.6,-6.6,81.5,6.7,49.9,5.3,51.9,27,46.3,34.9,52.4,60,2.9,72,-8.1,33.9,23.2,25.8,20.4,11,25.1,2.7,-26.2,2.6,-26.6,10.1,-32,13.1,-86.6,19.4,-76.3,-17.8,-62.1,-12.8,-58.6,-41.5,-52.7,-42.9,-50.3,-50.2,-66,-55.3,-59.9,-72.0]]],
  grahadi:[653879.2762,119578.8869,-0.3157,146.9613,86.2278,17,[[-71.4,-41.8,55.3,-43.1,55.3,-36.7,73.5,-36.8,73.5,-11.5,68.2,-11.5,68.2,21.4,73.4,21.3,73.4,43,54.8,43.1,54.9,-16.3,28.8,-16.2,28.8,-11.9,19.5,-11.8,19.5,0.8,9.9,0.9,9.9,8.1,-1.7,8.2,-1.7,1.3,-10.3,1.3,-10.3,-11.3,-21.5,-11.2,-21.5,-15.5,-48.1,-15.3,-47.8,40.4,-70.8,40.5,-70.9,23.8,-73.5,23.1,-73.5,-18.1,-64.2,-18.3,-64,-21.1,-71,-21.2]]],
  gubeng:[654902.0796,119844.2417,1.5095,103.0887,46.5963,18,[[-47.6,-5.2,-47.6,11.4,-28.4,11.4,-28.4,17.1,-23.5,17.1,-23.5,22,-16.1,22,-16.2,17,-8.5,17,-8.4,23.3,10.9,23.3,10.9,16.9,20,16.9,20,21.2,28.6,21.1,28.6,17.1,36.6,17.1,36.6,13.8,51.5,13.8,51.5,-16.5,27.6,-16.6,27.7,-8.2,10.9,-8.2,10.8,-16.1,-1.1,-16,-1.1,-23.3,-12,-23.3,-12,-14.1,-6.4,-14.1,-6.4,-8.3,-22.8,-8.3,-22.8,-20.3,-51.5,-20.3,-51.5,-5.2]]],
  gubengLama:[654831.2767,119854.1593,1.4829,177.6306,14.582,12,[[88.8,7.3,88.8,1.4,78.4,1.5,78.2,-5.5,74.9,-7.3,69.3,-7.2,67.1,-3,-88.8,-2.6,-88.7,7.3]]],
  pasarTuri:[652529.0829,117951.701,0.7126,134.9966,23.8403,15,[[-67.5,-11.9,67.4,-11.9,67.5,-6.1,57.9,-6.1,58.1,11.9,-52.2,11.9,-52.3,7.2,-61.7,7.2,-61.7,3,-67.4,3.0]]],
  akbarSby:[650761.3946,127693.8264,1.2649,208.1964,136.7288,99,[[90.5,-64.8,88.3,-58.8,57.1,-35,17.6,-41.6,18.6,-47.8,-44,-58.1,-45.6,-48.1,-88.5,-55.2,-104.1,43.9,-57.5,51.6,-58.9,60.8,-43.7,63.3,-42.4,54.7,-15.8,59,-16.9,65.8,-1.3,68.4,0,60,51.3,68.4,66.9,-32.1,93.2,-51.9,98.5,-52.2,104,-56.6,104.1,-62.7,99.8,-67.7,94.9,-68.4]]],
  ampel:[653815.1575,115932.7962,1.4268,139.7395,93.1142,34,[[-69.9,3.1,-61,5.4,-68.4,34.9,-23.5,46.6,-18.5,26.8,57.6,46.6,68.2,4.3,60.1,2.2,69.9,-36.4,30.9,-46.6,21.1,-7.7,-61.7,-29.2]]],
  perak:[652707.7997,112263.7961,0.1541,178.1656,50.4331,26,[[77.4,-25.2,88.9,-16.5,89.1,14.4,-35.2,15.6,-33.6,24.5,-59.8,25.2,-59.7,17.2,-78,16.7,-89.1,-2.8,-85.3,-13.9,-78.4,-21.1,-66.4,-25.2]]],
  bungTomo:[640531.9707,115185.8206,1.2712,266.3751,214.6353,42,[[120.1,66.6,127.3,54.6,123.9,52.5,133.2,18.8,129.7,-20.7,123.2,-37.7,128.8,-39.7,103.3,-74.3,68.9,-93.5,43.2,-104.5,-37.5,-107.3,-37.9,-103.3,-82.8,-91.5,-105.3,-76.1,-127.9,-46,-122.7,-44,-133.2,-10.4,-132.8,29.9,-126.5,55.6,-108.9,79.4,-90.1,93.8,-63.5,104.2,50.6,107.3,83.7,97.7,101.9,87.0]]],
  juanda:[659629.3433,131952.4717,-0.1606,802.1591,128.4845,28,[[62.6,59.8,34.7,63.2,34.7,59.8,11.9,63.2,12,59.8,1.4,59.8,1.4,64.2,-152,64.2,-151.9,59.8,-155.7,63.2,-175.1,63.2,-175.1,59.8,-197.8,63.2,-197.8,59.8,-242.6,63.2,-242.6,59.8,-265.4,63.2,-265.4,59.8,-325.9,63.2,-325.9,59.8,-344.2,59.8,-344.2,63.2,-366.9,59.8,-366.9,63.2,-386.3,63.2,-386.2,59.8,-401.1,59.8,-401,34.4,-278,34.4,-278,23.2,-282.7,23.2,-282.6,-0.5,-286,-0.5,-286,-9.6,-281.2,-9.6,-279.4,-17,-294.1,-17,-294,-30.3,-274,-30.3,-273.9,-46.4,-244.1,-46.4,-244.1,-64.2,-228.4,-64.2,-228.4,-46.4,-205.7,-46.4,-205.7,-30.3,-183.6,-30.3,-183.6,-46.4,-153.9,-46.4,-153.9,-64.2,-137.8,-64.2,-137.8,-46.4,-107.9,-46.4,-108,-30.3,-3.4,-30.3,-3.4,-46.4,18.7,-46.4,18.8,-64.2,34.7,-64.2,34.6,-46.4,57.1,-46.4,57.1,-30.3,79.1,-30.3,79.1,-46.4,101.8,-46.4,101.8,-64.2,118.3,-64.2,118.3,-46.4,140.5,-46.4,140.5,-31.1,400.8,-31.1,400.7,0.8,371.4,0.8,371.3,28.1,401.1,28.1,401,62.8,257.5,62.9,253.8,59.8,253.8,63.4,242.5,59.8,242.4,63.2,223.1,63.3,219.7,59.8,219.7,63.2,200.4,63.3,200.4,59.8,182.1,59.8,182.1,63.2,162.8,63.3,159.4,59.8,159.4,63.2,140,63.2,140.1,59.8,114.3,59.8,114.3,63.2,95,63.2,91.6,59.8,91.6,63.2,72.3,63.3,72.3,59.8]]],
  juandaRunway:[659629.3433,131952.4717,-0.1606,3168,45,1,[[-2431,667.5,737,667.5,737,712.5,-2431,712.5]]],
  juandaApron:[659629.3433,131952.4717,-0.1606,1400,171,1,[[-841,64.5,559,64.5,559,235.5,-841,235.5]]],
  museumMajapahit:[613722.734,152420.7667,-0.1505,39.9968,37.2013,14,[[-19.9,-18.6,20,-18.6,19.9,18.6,-20,18.6]]],
  suroboyo:[659812.5556,116806.2933,-1.1529,646.1892,112.7123,29,[[-294.4,23.5,-271,-6.9,-243.8,-27.3,-215.5,-39.7,-186.5,-45.3,-174.9,-45.1,-163.3,-44.4,320.7,65.1,329,63.3,332.9,55.6,330.8,49.2,325.1,45.6,-159.6,-64,-173.8,-65.1,-205.6,-62.6,-238.8,-52.9,-274,-30.9,-294.2,-10.7,-311.6,13.3,-331.8,53.2,-331.7,59,-328.4,63.7,-321,65.8,-314.4,62.1]]]
};
Object.assign(footprints,plans);
const group='Surabaya dan Sekitarnya',pi=Math.PI;
const white=0xf7f3e6,cream=0xf1d49c,clay=0x9f4531,slate=0x354555,steel=0x83969e,
  blue=0x22589a,glass=0x31677c,green=0x3c7954,gold=0xdca540,teal=0x168781;
const cyl=new THREE.CylinderGeometry(.5,.5,1,24),tip=new THREE.ConeGeometry(.5,1,12),
  ball=new THREE.SphereGeometry(.5,16,10),bush=new THREE.IcosahedronGeometry(.5,0);
function garden(k,x,z,n,step){
  for(let i=0;i<n;i++){
    const u=x+i*step;
    k.box(0x654832,u,2,z,.6,4,.6);
    k.shape(bush,green,u,5,z,5,5,5);
  }
}
function tugu(k){
  const {box,shape}=k;
  for(const [y,w,c] of [[.4,49,0xded2c0],[.6,35,green],[.8,23,0xf2dec1],[1,16,steel],[1.4,13,teal]])
    shape(cyl,c,0,y,0,w,.5,w);
  shape(cyl,teal,0,2.9,0,11,3,11);
  shape(cyl,gold,0,4.4,0,11.5,.4,11.5);
  // Ten flutes, narrowing to the gold finial.
  shape(new THREE.CylinderGeometry(1.55,3.9,34,10),white,0,21.6,0,1,1,1);
  for(let i=0;i<10;i++){
    const a=i*pi/5,x=Math.sin(a),z=Math.cos(a);
    k.beam(0xdad9cf,[3.9*x,4.5,3.9*z],[1.55*x,38.6,1.55*z],.28);
    shape(tip,gold,5*x,5,5*z,1.1,2,1.1);
  }
  shape(tip,gold,0,40,0,3.3,3.4,3.3);
  box(0xc1b8a4,2,1,-47,61,2,30);
  for(const x of [-17,21])hipped(k,x,-47,21,21,2,6,glass);
  for(const s of [-1,1])garden(k,-24,25*s,7,8);
}
function hotel(k){
  const {box}=k;
  for(const [x,z,w,d] of [[13,-61,137,19],[72,-26,18,53],[-42,-30,17,47],[15,-7,110,17],[37,16,16,38],[24,46,49,32]]){
    box(cream,x,4.5,z,w,9,d);
    hipped(k,x,z,w,d,9,3,clay);
    for(const y of [.8,5.3])row(k,wall(x,z+d/2,0,w-2),Math.floor(w/4),y,2,2.8,{trim:white,color:slate});
    box(white,x,4.6,z,w+.7,.55,d+.7);
  }
  box(white,-63,5.4,0,41,10.8,26);
  box(slate,-63,3,13,24,6,.5);
  box(0xcbb99b,-63,5.1,16,33,.6,7);
  for(const x of [-79,-47]){
    box(white,x,6.6,13,5,13.2,5);
    for(const y of [11,12,13])box(cream,x,y,13,5.6,.3,5.6);
  }
  sign(k,wall(-63,13.4,0,25),'HOTEL MAJAPAHIT',8,1.55,'#563d28',.1);
  box(0x94ac69,14,.35,-33,96,.4,32);
  garden(k,-26,-44,9,10);garden(k,-26,-21,9,10);
}
function grahadi(k){
  const {box}=k;
  for(const [x,z,w,d,h] of [[0,-29,141,21,7],[64,5,17,73,7],[-62,1,16,65,7],[0,-9,61,33,11]]){
    box(white,x,h/2,z,w,h,d);
    hipped(k,x,z,w,d,h,h*.45,clay);
    for(const y of h>8?[.6,6.4]:[1])row(k,wall(x,z+d/2,0,w-1),Math.floor(w/5),y,2.5,3.9,{color:slate,trim:cream});
  }
  box(white,0,6,13,43,1.1,13);
  for(const x of [-20,-16,-9,-5,5,9,16,20]){
    k.shape(cyl,white,x,3,18,1.3,6,1.3);
    box(cream,x,5.3,18,1.7,.5,1.7);
  }
  for(let i=0;i<5;i++)box(0xcebfad,0,.1+i*.15,23-i,32,.24,1.1);
  garden(k,-49,28,3,7);garden(k,35,28,3,7);
  box(steel,0,10,35,.18,20,.18);box(0xc42820,2.2,19.4,35,4.4,1.2,.15);box(white,2.2,18.2,35,4.4,1.2,.15);
}
function platforms(k,z,n,length){
  for(let i=0;i<n;i++){
    const v=z-i*13;
    pitched(k,0,v,length,11,8,2,steel);
    for(let j=-5;j<=5;j++){
      const x=j*length/11;
      k.box(slate,x,4,v,.35,8,.35);
      if(k.detail)for(const s of [-1,1])k.beam(white,[x,5,v],[x,8,v+5*s],.23);
    }
  }
}
function gubeng(k){
  const {box}=k;
  box(cream,0,5,5,94,10,20);hipped(k,0,5,94,20,10,5,clay);
  row(k,wall(0,15,0,90),22,1,3,7,{trim:white,color:glass});
  box(white,0,7,15,35,14,14);hipped(k,0,15,36,16,14,4,clay);
  box(glass,0,6,22,25,10,.3);
  for(let i=-2;i<=2;i++)box(white,6*i,6,22.4,.8,12,.8);
  sign(k,wall(0,22.6,0,30),'SURABAYA GUBENG',12.4,1.45,'#172e63',.1);
  platforms(k,-12,4,159);
  // The older gabled entrance faces west.
  box(white,-13,3.5,-68,171,7,10);
  pitched(k,-13,-68,173,12,7,3,slate);
  row(k,wall(-13,-73,pi,163),31,.6,2.7,4.6,{geo:round,trim:cream});
  box(white,-13,4.5,-74,23,9,6);
  facet(k,white,[[-25,9,-77],[-1,9,-77],[-13,13,-77]],[0,0,-1]);
  pitched(k,-13,-73,10,25,9,4,slate,pi/2);
  sign(k,wall(-13,-77,pi,22),'SURABAYA GUBENG',6.8,1.2,'#9f391c',.1);
}
function turi(k){
  const {box}=k;
  box(white,0,3.4,0,115,6.8,19);
  row(k,wall(0,9.5,0,111),27,.7,3,4.7,{color:glass,trim:cream});
  hipped(k,0,0,117,20,6.8,4,clay);
  pitched(k,0,-5,50,44,9,6,steel,pi/2);
  facet(k,clay,[[-22,9,20],[22,9,20],[0,15,20]],[0,0,1]);
  box(blue,0,7.8,19.6,41,2.6,.7);
  sign(k,wall(0,20,0,39),'SURABAYA PASAR TURI',7.8,1.65,'#fffafa',.1);
  for(const x of [-20,-17,17,20])box(cream,x,4,19,.8,8,.8);
  platforms(k,-21,3,206);
}

function akbar(k){
  const {shape,box}=k;
  box(cream,-9,7,0,158,14,96);
  box(white,-9,14,0,162,1.5,99);
  for(const s of [-1,1]){
    row(k,wall(-9,s*48.1,s>0?0:pi,150),21,1,5.2,11,{geo:round,color:glass,trim:white});
    for(let i=-9;i<=9;i++)box(white,-9+8*i,7,50*s,1.2,14,2);
  }
  for(const x of [-71,53])for(const z of [-37,37]){
    box(cream,x,9,z,28,18,30);
    box(white,x,18,z,30,1,32);
    row(k,wall(x,z+15,0,23),3,2,5,13,{geo:round,color:glass,trim:white});
    shape(ball,teal,x,18,z,23,15,23);
    shape(tip,gold,x,26,z,1.5,4,1.5);
  }
  // The pointed blue-green dome has a diagonal diamond pattern.
  const n=k.detail?48:24;
  const point=(i,j)=>{
    const a=(i+(j%2)*.5)*2*pi/n,t=j/12,r=29*Math.sqrt(1-t*t);
    return [-9+r*Math.sin(a),15+36*t,r*Math.cos(a)];
  };
  for(let j=0;j<12;j++)for(let i=0;i<n;i++){
    const f=j%2?-1:0;
    facet(k,(i+j)%2?0x177491:0x1d8a99,[point(i,j),point(i+1,j),point(i-f,j+1)]);
    if(j<11)facet(k,0x226780,[point(i,j),point(i-f,j+1),point(i-1-f,j+1)]);
  }
  shape(tip,gold,-9,53,0,1.4,6,1.4);
  shape(cyl,cream,88,41,26,8,82,8);
  for(const [y,d,h,c] of [[81,14,3,white],[85,11,5,glass],[88,14,1,white],[92,5,7,teal]])
    shape(cyl,c,88,y,26,d,h,d);
  shape(tip,gold,88,97,26,4,5,4);
}
function ampel(k){
  for(const [x,z,w,d] of [[-32,-2,61,43],[30,13,62,38],[48,-22,30,29],[-43,26,38,20]]){
    k.box(cream,x,3.5,z,w,7,d);
    row(k,wall(x,z+d/2,0,w-3),Math.floor(w/5),.4,3.4,5.5,{geo:round,color:teal,trim:white});
    for(let i=0;i<(d>35?3:1);i++){
      const y=7+i*4,s=1-i*.26;
      k.box(0x584430,x,y-.5,z,w*s,1,d*s);
      hipped(k,x,z,w*s,d*s,y,i===2?7:5,0x53624f,{over:2});
    }
  }
  for(const [y,w,h,c] of [[14,7,28,white],[28,10,2,green],[31,7,4,teal]])
    k.shape(cyl,c,7,y,-19,w,h,w);
  k.shape(tip,green,7,35,-19,10,5,10);
  for(let i=0;i<4;i++)k.box(slate,7,7+5*i,-15.5,1,2,.3);
}
function bridge(k){
  const {beam,box}=k;
  // The curved approach lies offshore. Follow the deck all the way back to land.
  const path=[[-322,56],[-296,7],[-267,-23],[-236,-43],[-218,-49],[-187,-55],[-162,-54],[323,55]];
  for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[u,v]=path[i],a=Math.atan2(v-z,u-x),l=Math.hypot(u-x,v-z);
    const f=k.frame((x+u)/2,(z+v)/2,-a);
    f(slate,0,6,0,l+2,1.5,17);
    for(const s of [-1,1])f(white,0,7.25,s*8,l+3,1,.46);
    for(let j=0;j<Math.ceil(l/29);j++){
      const t=-l/2+j*l/Math.ceil(l/29);
      f(steel,t,2.5,0,2.4,6,9);
      f(white,t,5,0,3,.7,16);
      f(white,t,6.8,0,6,.1,.22);
    }
  }
  const at=(x,y,z)=>[-162+x*.975-z*.219,y,-54+x*.219+z*.975];
  for(const side of [-1,1])for(let i=0;i<24;i++){
    const p=j=>at(132+j*6,7+22*Math.sin(pi*j/24),side*9);
    beam(white,p(i),p(i+1),1.45);
    if(i%2&&i>1)beam(steel,p(i),at(132+i*6,7,side*8),.31);
    if(i%3===0)beam(steel,p(i),at(132+i*6,7+22*Math.sin(pi*i/24),-side*9),.6);
  }
  box(teal,-194,5,-70,18,1,15);
  hipped(k,-194,-70,16,15,10,7,green);
  for(const x of [-201,-187])for(const z of [-64,-76])box(white,x,5,z,.65,10,.65);
}
function perak(k){
  const {box}=k;
  box(white,0,10,-4,168,20,39);
  for(const s of [-1,1]){
    const f=wall(0,-4+19.6*s,s===1?0:pi,162);
    row(k,f,40,1,3.7,7,{color:glass});
    for(let i=-19;i<=19;i++)for(let j=0;j<3;j++)
      box((i+j)%2?blue:0x6ca8ca,i*4,11+2*j,f.z,3.98,1.96,.35);
  }
  box(white,0,8,20,126,1,11);
  for(let i=-6;i<=6;i++)box(steel,i*10,4,24,1,8,1);
  box(blue,0,22,-4,92,4,19);
  sign(k,wall(0,15.8,0,118),'GAPURA SURYA NUSANTARA',18,2.5,'#123867',.1);
  box(0xb5b4ab,0,.45,-45,238,.9,41);
  for(let i=-8;i<=8;i++)box(gold,i*13,1.25,-63,1.7,1.3,1.7);
}
function stadium(k){
  const {box,beam}=k;
  k.shape(cyl,0xa0543f,0,.65,0,171,.5,117);
  for(let i=-5;i<=5;i++)box(i%2?0x52944d:0x609d4d,i*9.6,1,0,9.62,.2,68);
  for(const z of [-34,34])box(white,0,1.15,z,105,.12,.3);
  for(const x of [-52.5,0,52.5])box(white,x,1.15,0,.3,.12,68);
  for(const s of [-1,1])box(white,s*53,2.3,0,1.3,2.4,7);
  const n=k.detail?80:48,p=(a,w,d,h)=>[w*Math.cos(a),h,d*Math.sin(a)];
  for(let i=0;i<n;i++){
    const a=i*2*pi/n,b=(i+1)*2*pi/n;
    for(const [w,d,h,u,v,y,c] of [[86,59,2,102,76,14,0x498c68],[102,76,14,106,80,14,white],
        [106,80,15,125,98,28,0x407a63],[134,108,35,94,71,38,0xc7cfce]]){
      facet(k,c,[p(a,w,d,h),p(b,w,d,h),p(b,u,v,y),p(a,u,v,y)]);
    }
    facet(k,i%4?white:glass,[p(a,126,100,0),p(b,126,100,0),p(b,126,100,29),p(a,126,100,29)],[Math.cos(a),0,Math.sin(a)]);
    beam(steel,p(a,126,100,0),p(a,132,106,35),1.4);
    beam(white,p(a,134,108,35),p(a,94,71,38),1.1);
    beam(blue,p(a,134,108,35),p(b,134,108,35),2);
  }
}
function juanda(k){
  const {box}=k;
  box(0xb8babe,-141,.32,150,1400,.4,171);
  box(slate,-847,.43,690,3168,.22,45);
  for(let i=-38;i<=38;i++)box(white,-847+i*40,.6,690,20,.08,.75);
  box(glass,0,7,42,798,14,37);
  box(cream,0,8,-9,392,16,75);
  for(let i=-9;i<=9;i++){
    hipped(k,i*41,42,40,38,14,6,clay);
    box(white,i*41,8,64,7,6,12);
    box(steel,i*41,8,78,5,4,22);
    if(i%3===0){
      const x=i*41;
      k.shape(ball,white,x,4.5,116,5,5,39);
      box(steel,x,4,119,36,.9,5);
      box(blue,x,8,132,1,9,6);
      box(white,x,7,131,13,.8,3);
    }
  }
  for(let i=-4;i<=4;i++)hipped(k,i*44,-7,43,73,16,7,clay);
  box(white,0,14,-48,157,11,4);
  sign(k,wall(0,-50.1,pi,149),'BANDAR UDARA INTERNASIONAL JUANDA',14,4.3,'#146a59',.1);
}
function museum(k){
  const {box}=k;
  box(cream,0,4,0,40,8,36);
  hipped(k,0,0,40,36,8,7,clay);
  box(cream,0,15,0,18,2,13);
  hipped(k,0,0,18,13,16,4,clay);
  for(const s of [-1,1]){
    box(clay,s*13,4,18.2,11,4,.7);
    for(let i=0;i<4;i++)box(0xc46b4d,s*13,2.6+i*.9,18.6,10,.33,.34);
    box(0x733625,s*6,3,23,.8,6,.8);
  }
  box(slate,0,3,18.2,10,6,.6);
  hipped(k,0,20,14,10,6,4,clay);
  sign(k,wall(0,24,0,12),'MUSEUM MAJAPAHIT',5.5,.75,'#5e2e1a',.1);
}

export const rows=[
  {group,id:'tuguPahlawan',name:'Tugu Pahlawan',alias:['Museum Sepuluh Nopember'],kind:'landmark',h:42,parts:['museum10'],draw:tugu,view:{zoom:112,bearing:14,pitch:27}},
  {group,id:'hotelMajapahit',name:'Hotel Majapahit',alias:['Hotel Yamato'],kind:'culture',h:14,draw:hotel,view:{zoom:137,bearing:9,pitch:31}},
  {group,id:'grahadi',name:'Gedung Negara Grahadi',kind:'culture',h:20,draw:grahadi,view:{zoom:109,bearing:-9,pitch:22}},
  {group,id:'gubeng',name:'Stasiun Surabaya Gubeng',alias:['Stasiun Gubeng'],kind:'transit',h:18,parts:['gubengLama'],draw:gubeng,view:{zoom:113,bearing:75,pitch:26}},
  {group,id:'pasarTuri',name:'Stasiun Surabaya Pasar Turi',alias:['Stasiun Pasar Turi','Surabaya Pasarturi'],kind:'transit',h:16,pad:42,draw:turi,view:{zoom:108,bearing:57,pitch:23}},
  {group,id:'akbarSby',name:'Masjid Nasional Al-Akbar',alias:['Masjid Al Akbar Surabaya'],kind:'culture',h:100,draw:akbar,view:{zoom:202,bearing:61,pitch:23}},
  {group,id:'ampel',name:'Masjid Agung Sunan Ampel',kind:'culture',h:38,draw:ampel,view:{zoom:132,bearing:99,pitch:26}},
  {group,id:'suroboyo',name:'Jembatan Suroboyo',alias:['Jembatan Kenjeran'],kind:'landmark',h:31,draw:bridge,view:{zoom:393,bearing:112,pitch:29,scaled:false}},
  {group,id:'perak',name:'Pelabuhan Tanjung Perak',alias:['Gapura Surya Nusantara','Surabaya North Quay'],kind:'transit',h:24,pad:39,draw:perak,view:{zoom:162,bearing:27,pitch:24}},
  {group,id:'bungTomo',name:'Stadion Gelora Bung Tomo',alias:['Stadion GBT'],kind:'landmark',h:40,draw:stadium,view:{zoom:295,bearing:55,pitch:39}},
  {group,id:'juanda',name:'Bandara Internasional Juanda',kind:'transit',h:24,parts:['juandaRunway','juandaApron'],draw:juanda,view:{zoom:662,bearing:9,pitch:27,scaled:false}},
  {group,id:'museumMajapahit',name:'Museum Majapahit',alias:['Museum Trowulan'],kind:'culture',h:20,draw:museum,view:{zoom:58,bearing:11,pitch:24}}
];
export const stationSites={'ka:SGU':'gubeng','ka:SBI':'pasarTuri'};
