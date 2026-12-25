import * as THREE from 'three';
import { at, sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, raised, round, row, wall } from '../kawasan/bogor.js';
import * as kota from './kota/surabaya.js';

// Local metres from OSM outlines. The old and new Gubeng halls straddle
// the tracks. Keep a separate mask for each so trains can pass between them.
export const plans={
  ...kota.plans,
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
  suroboyo:[659812.5556,116806.2933,-1.1529,646.1892,112.7123,29,[[-294.4,23.5,-271,-6.9,-243.8,-27.3,-215.5,-39.7,-186.5,-45.3,-174.9,-45.1,-163.3,-44.4,320.7,65.1,329,63.3,332.9,55.6,330.8,49.2,325.1,45.6,-159.6,-64,-173.8,-65.1,-205.6,-62.6,-238.8,-52.9,-274,-30.9,-294.2,-10.7,-311.6,13.3,-331.8,53.2,-331.7,59,-328.4,63.7,-321,65.8,-314.4,62.1]]],
  // Without an outline on the map: traced from satellite imagery.
  masjidTuban:[578689.6,78903.7,1.266,54,60,46,[[-26,-22,-9,-22,-9,-28,9,-28,9,-22,26,-22,26,6,21,6,21,31,-21,31,-21,6,-26,6]]],
  kwanSingBio:[577205.17,77889.29,2.4677,102,89.5,17,[[-51,-44.7,51,-44.7,51,-20.5,50,10.2,35.2,10.2,35,12,26.4,12,26.4,43.8,-51,44.7]]],
  alunBojonegoro:[558354,107034,-.0286,193,222,20,[[-95,-108,96,-108,95.5,109.5,26,108.5,-93.5,107.5]]],
  masjidDarussalam:[558197.56,107034.22,1.4127,31,58,24,[[-15,-26,15,-26,15,32,-15,32]]],
  baharilamongan:[611551,75764,-.07,164,44,25,[[-29,-13,31,-11,39,-10,54,-3,70,6,85,15,69,27,50,17.5,38,9,32,9,32,15,16,15,16,22,-14,22,-14,15,-28,15,-28,4,-42,8,-50,12.5,-57,20,-66,31,-79,26,-70,8,-61.5,-5,-42,-10]]],
  ringinContong:[597945.5,150033,0,30,38,26,[[-14.5,-16,-11,-19,4,-19,9.5,-15,13.5,-8,14,-1,12.5,10,10,16,4,17,-1.5,15,-8,6,-13,-3]]],
  museumTebuireng:[597573.76,157792.05,2.925,65,58,31,[[-32.5,-23.5,-10,-22,4,-26,32,-27,32,25,14,31,-14,31,-32.5,21]]],
  alunMojokerto:[619414,141711,0,135,139,46,[[-60,-65,63.5,-65.5,67,-59,69,71.5,-65,73,-64.5,-58]]]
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

const brick=0xa65238,leafy=0x3f7a3c,jade=0x3b8d84,maroon=0x7a3a40,moss=0x46682f,shell=0xd9572f;
// Round parts with fewer sides for the far model.
const coarse=new Map([[cyl,new THREE.CylinderGeometry(.5,.5,1,8)],[tip,new THREE.ConeGeometry(.5,1,6)],[ball,new THREE.SphereGeometry(.5,8,5)]]);
const thin=draw=>(k,p)=>draw(k.detail?k:{...k,shape:(g,...a)=>k.shape(coarse.get(g)??g,...a)},p);
// Kerbs and paving have to clear the lawn and the asphalt of the map.
const above=(draw,dy)=>thin((k,p)=>draw({...raised(k,dy),tree:k.tree},p));
// The same tools with their origin at x, z and turned by yaw.
function moved(k,x,z,yaw=0){
  const p=(u,v)=>at({x,z,yaw},u,v);
  const m=Object.create(k.m,{vertex:{value:(a,y,b,...r)=>{const [u,v]=p(a,b);k.m.vertex(u,y,v,...r);}}});
  return {...k,m,face:(u,v,a,len)=>wall(...p(u,v),yaw+a,len),box:k.frame(x,z,yaw),frame:(u,v,a=0)=>k.frame(...p(u,v),yaw+a),
    shape(g,c,u,y,v,w,h,d,a=0){const [s,t]=p(u,v);k.shape(g,c,s,y,t,w,h,d,yaw+a);},
    beam(c,a,b,r){const [u,v]=p(a[0],a[2]),[s,t]=p(b[0],b[2]);k.beam(c,[u,a[1],v],[s,b[1],t],r);},
    tree(u,v,h){k.tree(...p(u,v),h);}};
}
// A dome of diamonds; `paint` picks a colour by column and row.
function diamonds(k,x,y,z,r,h,paint,bulge=.06){
  const n=k.detail?16:10,m=k.detail?8:6;
  const q=(i,j)=>{const a=(i+j%2*.5)*2*pi/n,t=j/m,e=r*(Math.cos(t*pi/2)**.8+bulge*Math.sin(t*pi*1.6));return [x+e*Math.sin(a),y+h*t,z+e*Math.cos(a)];};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const o=j%2,up=q(i+o,j+1);
    facet(k,paint(i,j,0),[q(i,j),q(i+1,j),up],[up[0]-x,.5,up[2]-z]);
    if(j<m-1)facet(k,paint(i,j,1),[q(i+1,j),q(i+1+o,j+1),up],[up[0]-x,.5,up[2]-z]);
  }
  k.shape(tip,gold,x,y+h+r*.2,z,r*.13,r*.7,r*.13);
}
// A chain of rods through the points, thinner towards the end.
function limb(k,c,points,r0,r1=r0){
  for(let i=1;i<points.length;i++)k.beam(c,points[i-1],points[i],r0+(r1-r0)*(i-.5)/(points.length-1));
}

// Masjid Agung Tuban: a square hall between two long wings, under three blue
// domes with yellow lattice and six minarets.
function tuban(k){
  const {box,shape,detail}=k,sky=0x6fb2dd,royal=0x2263b4,navy=0x1c4377,lime=0xc6cf78,sun=0xe9cf4e,pink=0xe0a394;
  const weave=(i,j,t)=>j<1?royal:j<5&&t===j%2?sun:0x234c86;
  const dome=(x,y,z,r)=>{shape(cyl,sky,x,y+r*.25,z,r*1.95,r*.5,r*1.95);diamonds(k,x,y+r*.5,z,r,r*1.45,weave);};
  const minaret=(x,z,h,r)=>{
    shape(cyl,pink,x,h*.27,z,r*2,h*.54,r*2);
    if(detail)for(let i=1;i<5;i++)shape(cyl,i%2?royal:lime,x,h*(.12*i),z,r*2.12,h*.014,r*2.12);
    for(const [y,w,a,c] of [[.53,2.5,.02,lime],[.56,2.9,.035,sky],[.61,1.7,.08,sun],[.66,2.3,.022,lime],[.69,1.5,.05,royal],[.725,2,.02,sun]])shape(cyl,c,x,h*y,z,r*w,h*a,r*w);
    shape(tip,royal,x,h*.86,z,r*1.7,h*.26,r*1.7);
  };
  const frame=(x,z,yaw,w,h,door)=>{
    const f=k.frame(x,z,yaw);
    f(lime,0,h/2,0,w,h,.3);f(royal,0,h-.5,.1,w,1,.5);
    for(const s of [-1,1])f(royal,s*(w/2-.4),h/2,.1,.8,h,.5);
    row(k,wall(x,z,yaw,w),1,.7,door,h*.62,{geo:round,color:0x173a63,trim:sky,out:.3});
  };
  box(0xd9d5cb,0,.35,2,46,.7,56);
  box(sky,0,6,-10,50,12,22);box(royal,0,12.2,-10,50.6,.6,22.6);box(0xdfe8ec,0,12.6,-10,48,.4,20);
  box(sky,0,5,-24.5,16,10,6);
  box(sky,0,14,-9,20,5,19);box(royal,0,16.7,-9,20.8,.5,19.8);
  dome(0,17,-9,7.2);
  for(const s of [-1,1]){
    dome(s*17,12.6,-10,4.5);
    for(const z of [-19,1])minaret(s*11,z,z>0?33:30,1.45);
    minaret(s*22.6,3,44,1.95);
    // Wing with an arcade towards the court and a tiled gatehouse in front.
    box(sky,s*14.4,5,12,11,10,24);box(royal,s*14.4,10.2,12,11.6,.5,24.6);
    row(k,wall(s*8.9,10,-s*pi/2,18),5,1.2,2.3,5.4,{geo:round,color:0x1b3550,trim:white});
    row(k,wall(s*19.9,12,s*pi/2,20),5,1.2,2.4,6.4,{geo:round,color:0x4f8fc4,trim:lime});
    box(sky,s*14.4,6.2,21.4,12,12.4,10);box(white,s*14.4,12.6,21.4,12.8,.4,10.8);
    frame(s*14.4,26.6,0,11.6,12,3.6);frame(s*8.2,21.4,-s*pi/2,9.4,12,2.6);frame(s*20.6,21.4,s*pi/2,9.4,12,2.6);
    shape(cyl,sky,s*14.4,13.3,21.4,6,1.2,6);diamonds(k,s*14.4,13.8,21.4,3.5,4.6,()=>navy,.3);
    if(detail)for(const a of [-1,1])for(const b of [-1,1])shape(ball,gold,s*14.4+a*5.8,13.3,21.4+b*4.8,1.1,1.1,1.1);
  }
  // Entrance arcade with a stepped crest.
  box(sky,0,4.6,2.4,17.6,8.4,3.4);
  row(k,wall(0,4.1,0,17),5,.9,2.3,5,{geo:round,color:0x1b3550,trim:white,step:3.4});
  box(0xd58b4c,0,7.8,4.2,17.6,1,.4);box(royal,0,9,2.4,18,.5,4);
  for(let i=0;i<4;i++)box(i%2?0xcfe0ea:sky,0,9.9+i*1.1,3.6,9-i*2.4,1.1,.8);
  for(let i=0;i<4;i++)box(0xd8d6ce,0,.15+i*.28,29.5-i*.9,30,.3,2);
  sign(k,wall(0,27.2,0,30),'Masjid Agung Tuban',2.5,1.9,'#ffffff',.2);
  box(0xc4c0b4,0,1.1,26.4,25,.6,.6);
}

// Roof with gilded ridges and corners that sweep up.
function eaves(k,x,z,w,d,y,rise,c,over=1){
  hipped(k,x,z,w,d,y,rise,c,{over});
  const a=w/2+over,b=d/2+over,r=Math.min(a,b);
  if(k.detail)for(const s of [-1,1])for(const t of [-1,1])limb(k,0xd9a83e,[[x+s*(a-r),y+rise+.1,z+t*(b-r)],[x+s*a,y+.1,z+t*b],[x+s*(a+.7),y+1,z+t*(b+.7)]],.16);
  if(a!==b)k.beam(0xd9a83e,[x-(a-r),y+rise+.15,z-(b-r)],[x+(a-r),y+rise+.15,z+(b-r)],.2);
}
// Crab seen from the front: a claw is [shoulder, elbow, wrist], its fingers bend by `curl`.
function crab(k,{c,belly,claw=c,dark,y,z,s,claws,legs,curl,palm}){
  const {shape,detail}=k,p=(a,m=1)=>[a[0]*s*m,y+a[1]*s,z+a[2]*s];
  shape(ball,c,0,y+.3*s,z,8.4*s,3*s,5.6*s);shape(ball,belly,0,y-.35*s,z+.5*s,7*s,2.2*s,5*s);
  for(const m of [-1,1]){
    k.beam(dark,p([m*.9,.5,2.2]),p([m*1.1,1,2.7]),.16*s);shape(ball,dark,m*1.15*s,y+1.05*s,z+2.7*s,.85*s,.75*s,.8*s);
    for(let i=0;i<(detail?5:0);i++)shape(ball,belly,m*(1.6+i*.55)*s,y+(.5-i*.02)*s,z+(2.5-i*.42)*s,.5*s,.45*s,.6*s);
    limb(k,c,claws.map(a=>p(a,m)),.62*s,.5*s);
    const e=claws.at(-1),[x,h,v]=p(e,m),[a,b,d]=palm;
    shape(ball,claw,x+m*a*.28*s,h+b*.3*s,v,Math.abs(a)*s,Math.abs(b)*s,d*s);
    for(const [q,f] of curl){
      const line=q.map(t=>p([e[0]+t[0],e[1]+t[1],e[2]+t[2]],m));
      limb(k,f?claw:belly,line,.42*s,.1*s);
    }
    for(const leg of k.detail?legs:legs.slice(0,2))limb(k,c,leg.map(t=>p(t,m)),.34*s,.13*s);
  }
}

// Klenteng Kwan Sing Bio: the crab gate faces the sea, courts and green halls lie behind.
function kwan(k){
  const {box,shape,detail}=k,scarlet=0xc92f2b,orange=0xc2582c,lacquer=0xd9a83e;
  box(0xb0554a,-12.3,.2,16,77.4,.4,55);box(0xb0554a,37,.2,-5.3,28,.4,30);box(0x9d9c94,0,.18,-33,102,.36,23.5);
  // Long green hall at the back, three galleries and a raised centre.
  box(0xe9dfc8,1,6.4,-32.6,94,12.8,17);
  for(const s of [-1,1])row(k,wall(1,-32.6+s*8.5,s>0?0:pi,90),detail?26:6,1,2.2,2.2,{color:0x51382c,trim:scarlet});
  for(let i=1;i<3;i++){
    const y=i*4.2;box(moss,1,y,-32.6,99,.4,21.5);box(lacquer,1,y+.28,-32.6,99.4,.18,21.9);
    for(const s of [-1,1])row(k,wall(1,-32.6+s*8.5,s>0?0:pi,90),detail?26:6,y+1,2.2,2.2,{color:0x51382c,trim:scarlet});
  }
  eaves(k,1,-32.6,98,21,12.8,4.4,moss);
  box(0xefe6d2,1,16.6,-32.6,16,5.6,9);box(scarlet,1,19,-32.6,16.4,.4,9.4);eaves(k,1,-32.6,16,9,19.4,2.6,moss,1.6);
  // Purple halls to the sides and the grey one beside the court.
  for(const [x,z,w,d,h] of [[-35.5,21.5,30,30,7],[37,-9.5,25,21,7]]){
    box(0xe8d9bd,x,h/2,z,w,h,d);eaves(k,x,z,w,d,h,6,maroon);
    for(const [f,l] of [[wall(x,z+d/2,0,w),w],[wall(x,z-d/2,pi,w),w]])row(k,f,Math.round(l/5),.6,2.6,4.4,{color:0x5a2d25,trim:scarlet});
  }
  box(0xdccfb2,-35.5,2.6,40.4,30,5.2,7);box(maroon,-35.5,5.4,40.4,30.6,.4,7.8);
  box(0xd6d4cc,-35.3,3,-7,29,6,25);pitched(k,-35.3,-7,30,26,6,2.4,0xb8bbb9);
  box(0xe8d9bd,42.5,2.2,5.6,14,4.4,8);pitched(k,42.5,5.6,15,9,4.4,1.6,maroon);
  // Two corridors around the first court.
  for(const [x,z,len,w] of [[-16.2,8.5,56,7],[20.5,11.5,64,8]]){
    pitched(k,x,z,len,w,4.2,1.5,0xcf6250,pi/2);
    for(let i=0,n=detail?12:3;i<=n;i++)for(const s of [-1,1])box(scarlet,x+s*(w/2-.6),2.1,z+(i/n-.5)*(len-2),.4,4.2,.4);
  }
  for(const [x,z,w,d,y] of [[.8,31,9,8,4.4],[1.2,17,10,14,3.8],[2.4,-10,9,9,4]]){
    for(const s of [-1,1])for(const t of [-1,1])shape(cyl,scarlet,x+s*(w/2-.6),y/2,z+t*(d/2-.6),.6,y,.6);
    if(d>9||z<0)box(0xefe3c8,x,1.7,z,w-3,3.4,d-3);
    box(lacquer,x,y-.2,z,w,.5,d);eaves(k,x,z,w,d,y,2.6,z>30?0xd9793f:0xb5503f);
  }
  for(const x of [-8,11])for(const z of [2,8,20,28,34])if(detail||z===20)k.tree(x,z,5+z%3);
  // Crab gate.
  const g=moved(k,-.6,40.2),pillar=(u,h,w)=>{g.box(orange,u,h/2,0,w,h,w);g.box(0x8c3a20,u,.4,0,w+.2,.8,w+.2);};
  for(const s of [-1,1]){
    pillar(s*3.2,6.4,1);pillar(s*7,4.6,.9);
    g.box(scarlet,s*5.1,3.8,0,3.2,.8,.5);
    for(let i=0;i<(detail?9:3);i++)g.box(0xb9b4a8,s*(3.9+i*(detail?.3:1.1)),1.7,0,.08,3,.08);
    hipped(g,s*7,0,7.4,2.6,4.7,1.1,0x9c4440,{over:.4,eave:scarlet});hipped(g,s*6.2,0,5,1.8,5.9,.9,0x9c4440,{over:.3,eave:scarlet});
    limb(g,scarlet,[[s*10.8,5,1.4],[s*11.8,6,1.7]],.2);limb(g,scarlet,[[s*5.8,7,.9],[s*7,7.3,1.1],[s*7.6,8.2,1.1]],.34,.22);
    // Murals of a black and a white horse.
    g.box(0x57b3ad,s*11.4,1.9,0,6.4,3.8,.5);g.box(0x9c4440,s*11.4,4.1,0,7,.5,1.6);
    const h=s<0?0x22262a:0xf6f4ee;
    g.shape(ball,h,s*11.4,1.8,.3,2.2,1,.3);limb(g,h,[[s*10.6,2,.35],[s*10,3,.35],[s*9.5,2.8,.35]],.24,.12);
    for(const u of [-.8,-.5,.5,.8])g.beam(h,[s*11.4+u,1.6,.35],[s*11.4+u*1.5,.6,.35],.1);
  }
  g.box(0x2c7a63,0,5.2,0,5.6,2.4,.5);
  facet(g,0xe2574c,[[-2.1,4.2,.3],[2.1,4.2,.3],[1.5,5.6,.3],[0,6.5,.3],[-1.5,5.6,.3]],[0,0,1]);
  g.box(scarlet,0,3.7,.1,5.6,.9,.6);sign(g,g.face(0,.4,0,6),'KWAN SING BIO',3.7,.5,'#f0c34b',.06);
  g.box(scarlet,0,6.9,0,9.4,1.2,1.6);g.box(white,0,6.9,.82,8.6,.8,.1);
  for(let i=-1;i<2;i++)g.shape(ball,0x26323a,i*1.3,6.9,.9,.7,.7,.2);
  g.box(0x8d8b86,0,8,0,6.6,1.1,1.6);for(const s of [-1,1])g.box(scarlet,s*4,8,0,1,1.4,2);
  eaves(g,0,0,9.6,3,8.6,1.4,maroon,.8);
  crab(g,{c:jade,belly:0xb9ae84,claw:0x69a595,dark:0x25463f,y:10.7,z:.2,s:.78,palm:[1.5,1.9,1.3],
    claws:[[3,.2,1],[4.9,.7,1.2],[5.2,1.9,1]],
    curl:[[[[-.2,1,0],[-.9,1.9,0],[-2,2.3,0],[-3,2,0]],1],[[[-.6,.4,0],[-1.7,.8,0],[-2.7,1.3,0]],0]],
    legs:[[[2.6,0,.4],[4.6,.4,.6],[6.2,-1.4,1]],[[2.6,0,-.2],[4.8,.6,-.2],[6.8,-1.6,.1]],[[2.4,0,-.8],[4.6,.7,-1],[6.4,-1.5,-1]]]});
  for(const s of [-1,1]){shape(cyl,scarlet,-.6+s*11,5,42.6,.2,10,.2);shape(ball,lacquer,-.6+s*11,10,42.6,.5,.5,.5);}
}

// Wisata Bahari Lamongan: an orange crab over the door of the long blue front.
function bahari(k){
  const {box,detail}=k,azure=0x2f6fc8,deep=0x2150a8,pale=0x5aa9de,pane=0x8fb1b8;
  // Curved wings, two storeys behind a row of piers.
  const wing=(line,h)=>{
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[c,d]=line[i],len=Math.hypot(c-a,d-b),g=k.frame((a+c)/2,(b+d)/2,Math.atan2(b-d,c-a));
      g(pale,0,h/2,-1,len+1.4,h,13);g(azure,0,h*.78,5.7,len+.6,h*.44,.6);g(0xb9b8ae,0,h+.15,-1,len+1.6,.3,13.4);
      g(0xd8b84a,0,3.9,6.4,len+1,.3,2.2);
      const n=Math.max(1,Math.round(len/(detail?4:9)));
      for(let j=0;j<n;j++){const u=((j+.5)/n-.5)*len;g(0x2b3a44,u,1.8,5.6,len/n-1,3.2,.3);g(pane,u,5,5.8,len/n-.7,1.5,.3);g(deep,u-len/n/2,2.7,6.3,.5,5.4,.7);}
    }
  };
  wing([[30,.5],[45,4],[59,11.5],[76,20.6]],9);wing([[-27,-3],[-44,.5],[-58,9],[-70,24]],9);
  for(const s of [-1,1]){
    const x=s*20.3;
    box(pale,x,4,1,18.6,8,25);box(azure,x,9.6,13.2,18.8,s>0?7.4:6,.7);box(s>0?deep:azure,x,8.2,1,18.6,3,24.4);box(0xb9b8ae,x,9.8,1,18.4,.3,24);
    box(0xd8b84a,x,3,14.2,18.6,.3,1.2);
    row(k,wall(x,13.5,0,18),5,.3,2.6,2.4,{color:0x2b3a44});row(k,wall(x,13.5,0,18),5,3.7,2.9,2,{color:pane,trim:azure});
    for(let i=0;i<6;i++)box(deep,x+(i-2.5)*3.65,3,14,.45,6,.8);
  }
  box(deep,.5,8,0,22,16,25);box(0xb9b8ae,.5,16.1,0,21.6,.3,24.6);
  // Porch below the crab.
  box(azure,0,6.8,14.4,17,1.8,5);box(0x20262b,-1,3,12.7,8,5.8,.3);
  for(const x of [-8,-5.4,3.4,6.6])box(azure,x,3,16,.9,6,.9);
  for(const x of [-6.7,5])box(pane,x,2.8,15.6,1.8,3.6,.3);
  box(pale,10.4,3.6,15.2,6.6,7.2,1.4);box(0xdfeee6,12,4,16,2.8,4.6,.2);box(deep,8.6,3.6,16,1.8,2.4,.2);
  box(0xc9c6ba,-1,.3,17.6,9,.6,2);
  sign(k,wall(20.5,13.6,0,18),'wisata',12,1.7,'#e8b93c',.1,-5.6);sign(k,wall(20.5,13.6,0,18),'bahari lamongan',9.8,1.7,'#e8b93c',.1,.2);
  [['W','#2438c8'],['B','#d8262c'],['L','#f1c62e']].forEach(([t,c],i)=>sign(k,wall(-20.3,13.6,0,18),t,9.6,2.2,c,.1,-2+i*2.8));
  // Seaweed behind the shell.
  for(let i=0;i<9;i++){
    const x=-6.6+i*1.75,h=5+3.4*Math.sin((i+.6)/9*pi),b=13.2+i%2*.7;
    // Flat blades that taper in an S.
    for(let j=0;j<5;j++){
      const q=(n,e)=>[x+.55*Math.sin(n*1.5+i)+e*(1.15-n*.22),12.5+h*n/5,b];
      for(const o of [1,-1])facet(k,j<3?0x2f9a5b:j<4?0x8fbb55:0xd9cf5c,[q(j,-1),q(j,1),q(j+1,1),q(j+1,-1)],[0,0,o]);
    }
  }
  crab(k,{c:shell,belly:0xe6b392,claw:0xd44a26,dark:0x2a2320,y:12,z:15.4,s:1.62,palm:[-3.1,-2.1,1.9],
    claws:[[3.2,0,1.2],[5.2,.1,2],[5.4,-1.6,2.5]],
    curl:[[[[-.8,-.9,.3],[-2,-1.7,.5],[-3.4,-1.7,.5],[-4.1,-1.1,.4]],1],[[[-1,.1,.3],[-2.3,.3,.4],[-3.5,-.3,.4]],1],[[[-1.4,-.5,.3],[-2.6,-.7,.4]],0]],
    legs:[[[3.4,.7,0],[6,1.6,.4],[8,-.4,.9],[8.6,-2.6,1]],[[3.4,.5,.4],[5.8,.9,.9],[7.1,-1,1.4],[6.7,-3.2,1.5]],[[3,1,-.4],[4.2,2.3,-.2]]]});
  // Striped lobster on the east wing.
  const e=moved(k,52,13.6,-.42);
  for(let i=0;i<8;i++)e.shape(ball,i%2?0x3b4a44:0xb9c3a6,-5+i*1.25,8.6+Math.sin(i*.45)*.9,1,1.9,2.3-i*.12,2.1);
  for(const s of [-1,1])limb(e,0x4f5f56,[[-5,8.6,1.4],[-7.6,9+s,2],[-9.4,8.4+s*1.6,1.8]],.42,.2);
  for(let i=0;i<4;i++)limb(e,0xcdd35c,[[5+i*1.5,8,.9],[5.6+i*1.5,10.5,.9],[4.8+i*1.5,13.4+i%2,.9]],.6,.15);
}

// Ringin Contong: the Dutch water tower and the banyan on one traffic island.
function contong(k,p){
  const {box,shape,beam,detail}=k,yellow=0xe8cf62,emerald=0x1f8a55,cobalt=0x27509c,stone=0x73777a;
  const island=(by,y,c)=>facet(k,c,p.path.map(v=>[v.x*by,y,v.y*by]));
  p.path.forEach((a,i)=>{
    const b=p.path[(i+1)%p.path.length],n=Math.max(1,Math.round(Math.hypot(b.x-a.x,b.y-a.y)/1.5)),yaw=Math.atan2(a.y-b.y,b.x-a.x);
    for(let j=0;j<n;j++){const t=(j+.5)/n,f=k.frame((a.x+(b.x-a.x)*t)*.985,(a.y+(b.y-a.y)*t)*.985,yaw);f(j%2?white:0x2d63b8,0,.25,0,1.5,.5,.5);}
    const f=k.frame((a.x+b.x)*.445,(a.y+b.y)*.445,yaw);f(0xcfcf6a,0,.7,0,n*1.3,1.1,.4);f(0xd77f4e,0,1.35,0,n*1.32,.2,.6);
  });
  island(.98,.2,0xb9a996);island(.88,.6,leafy);
  const X=.5,Z=8.5,r=y=>4-.8*y/17;
  for(const [y,w,h] of [[.9,11,1.8],[2.4,10,1.6]])shape(cyl,stone,X,y,Z,w,h,w);
  shape(cyl,emerald,X,3.3,Z,10.2,.3,10.2);
  for(let i=0;i<8;i++){
    const a=(i+.5)*pi/4,q=(y,o=0)=>[X+Math.sin(a)*(r(y)+o),y,Z+Math.cos(a)*(r(y)+o)],b=a+pi/4,n=y=>[X+Math.sin(b)*r(y),y,Z+Math.cos(b)*r(y)];
    beam(yellow,q(3.2),q(17.4),.42);
    for(const y of [7.4,10.8,14.2])beam(emerald,q(y),n(y),.3);
    if(detail)beam(cobalt,q(3.4,.45),q(17,.45),.12);
  }
  shape(cyl,cobalt,X,10,Z,2,14,2);shape(cyl,yellow,X,5,Z,3.2,3.6,3.2);
  const n=16,tank=(y0,y1,r0,r1,c)=>{for(let i=0;i<n;i++){const a=i*2*pi/n,b=a+2*pi/n,q=(a,r,y)=>[X+Math.sin(a)*r,y,Z+Math.cos(a)*r];facet(k,c,[q(a,r0,y0),q(b,r0,y0),q(b,r1,y1),q(a,r1,y1)],[Math.sin(a+.2),0,Math.cos(a+.2)]);}};
  shape(cyl,emerald,X,17.5,Z,8.6,.5,8.6);tank(17.7,19,3.6,4.9,emerald);tank(19,23.6,4.9,4.9,yellow);
  for(let i=0;i<n;i++){const a=i*2*pi/n;beam(cobalt,[X+Math.sin(a)*4.95,18.6,Z+Math.cos(a)*4.95],[X+Math.sin(a)*4.95,23.7,Z+Math.cos(a)*4.95],.15);}
  shape(cyl,0x8f8a3f,X,21.4,Z,9.95,.16,9.95);shape(cyl,emerald,X,23.9,Z,11.2,.5,11.2);
  k.shape(new THREE.ConeGeometry(.5,1,16),0x3f9b6a,X,24.6,Z,10.6,1,10.6);
  // Banyan with its hanging roots.
  for(let i=0;i<9;i++){const a=i*.7;beam(0x5d4a3a,[Math.sin(a)*(1+i%3),.6,-7+Math.cos(a)*(1+i%3)],[Math.sin(a)*3.4,8,-7+Math.cos(a)*3.4],.3);}
  for(const [x,y,z,w,h] of [[0,8.4,-7,19,9],[-6,7,-9,12,8],[6,7.2,-5,12.6,8.4],[-4,7,-2,11,7.6],[3,7,-12,11.6,8],[-1,12.4,-8,12,7],[4,10.6,-8,10,7]])
    shape(new THREE.IcosahedronGeometry(.5,1),x>0?0x3a6b34:0x44793b,x,y,z,w,h,w);
  box(stone,1.4,1.5,15.4,7.6,1.8,.5);sign(k,wall(1.4,15.65,0,10),'RINGIN CONTONG',1.55,.8,'#f7f4e6',.1);
  if(detail)for(let i=0;i<8;i++){const x=6.2+i%4*1.1,z=-1+i*1.5;box(0xd5d8d6,x,3.6,z,.09,6.4,.09);box([0xd3262b,0x24418c,0xf1c62e,white][i%4],x+.35,5.6,z,.7,2,.06);}
}

// Museum Islam Indonesia: a cut pyramid, white tiles on one half and a dark
// lattice on the other, with terraces in the gap between them.
function minha(k){
  const {box,beam,detail}=k,tile=0xe9ded5,seam=0xb9aaa0,char=0x3f464c,slab=0x5a6268,H=28;
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  box(0xbdbcb4,0,.25,-1,58,.5,45);
  for(let i=0;i<4;i++)box(0xa9aaa5,0,.2+i*.32,29.6-i*1.1,26-i,.4,2.6);
  box(0xa9aaa5,0,.7,24.4,24,1.4,6);
  const A=[4.5,H,0],B=[10.5,H,0];
  const face=(c,a,b,d,out,line)=>{
    facet(k,c,[a,b,d],out);
    // Courses of tiles, or the crossing bars of the lattice.
    const n=detail?18:6,up=out.map(v=>v*.14);
    const q=(p)=>p.map((v,i)=>v+up[i]);
    for(let i=1;i<n;i++){
      const t=i/n;
      if(line)beam(line,q(mix(a,b,t)),q(mix(a,d,t)),.07);
      else{beam(slab,q(mix(b,d,t)),q(mix(a,d,t)),.17);beam(slab,q(mix(b,d,t)),q(mix(b,a,t)),.17);}
    }
  };
  face(tile,A,[-31.5,.5,-21],[-31.5,.5,19],[-.6,.8,0],seam);
  for(const s of [-1,1]){
    const nw=[-31.5,.5,s>0?19:-21],n=[-10,.5,s*21],e=[3,.5,s*23.5],w=[31,.5,s*24];
    face(tile,A,nw,n,[0,.7,s*.7],seam);
    face(char,B,e,w,[0,.7,s*.7]);
    beam(tile,A,nw,.35);beam(slab,B,w,.6);
    // Dark cheeks of the cut and the grey frame with its strip of glass.
    facet(k,char,[A,n,[-10,.5,0],[4.5,.5,0]],[1,0,0]);facet(k,char,[B,e,[3,.5,0],[10.5,.5,0]],[-1,0,0]);
    beam(char,A,n,.55);beam(slab,B,e,.75);
    facet(k,0x9fb4bb,[mix(B,e,.12),e,[1.6,.5,s*21],mix([9,H,0],[1.6,.5,s*21],.12)],[-.6,.3,s]);
    for(let i=0;i<5;i++){
      const y=.5+i*4.6,t=1-y/H,u=mix([4.5,0],[-10,0],t)[0]+.4,v=mix([9.5,0],[2.4,0],t)[0]-.4,d=s*(20*t-1.2),m=(u+v)/2,l=v-u;
      box(char,m,y+2.3,d-s*2,l,4.6,4);box(0xb9ccd0,m,y+2.6,d+s*.1,l*.9,2.6,.3);
      if(i){box(slab,m,y-.1,d+s*1.4,l+.6,1,3);box(0xe4e7e6,m,y+1.5,d+s*2.7,l,.1,.1);if(detail)for(let j=0;j<=6;j++)box(0xe4e7e6,u+l*j/6,y+.95,d+s*2.7,.07,1.1,.07);}
    }
  }
  // West side: lattice above a white skylight.
  facet(k,char,[B,[31,.5,-24],[31,.5,24]],[.8,.6,0]);
  facet(k,0xf2f1ec,[[24.6,8.9,-15],[30.8,1,-15],[30.8,1,17],[24.6,8.9,17]],[.8,.6,0]);
  box(0xf1efe9,7.6,H-1.6,0,3.8,6,4.4);box(slab,10.4,H-1.8,0,2,5.4,5);
  box(0x4f5a4c,-3.4,3.6,25.2,20.5,5.6,.5);
  ['MUSEUM','ISLAM  INDONESIA',"K.H. Hasyim Asy'ari"].forEach((t,i)=>sign(k,wall(-3.4,25,0,24),t,5.8-i*1.25,1.1,'#f4f5f2',.55));
  for(let i=0;i<8;i++)k.shape(bush,i%2?0xd9b83c:0x5f8f45,-12+i*2.5,1.6,27,2.2,1.2,1.4);
}

// Alun-alun Bojonegoro: a grove of old trees around the fountain, the parade
// ground with its stage, and the mosque across the street.
function bojonegoro(k,p){
  const {box,shape,detail,tree}=k,lawn=(c,y,...q)=>facet(k,c,q.map(([u,v])=>[u,y,v])),pave=0xc7b9a6;
  facet(k,0x6f9a4b,p.path.map(v=>[v.x,.25,v.y]));
  lawn(0x7fae52,.42,[-76,28],[88,28],[88,92],[-76,92]);
  for(const [x,z,w,d] of [[0,-106.6,184,2.4],[0,106,186,2.2],[-93,0,2.2,208],[94,0,2.2,208],[-5,16,178,4]])box(pave,x,.32,z,w,.3,d);
  // Paved court with three planters, the octagonal pool and its pergola.
  lawn(pave,.5,[-21,-84],[-12,-88],[0,-85],[13,-54],[8,-46],[-6,-43],[-16,-52],[-23,-66]);
  const eight=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),six=new THREE.CylinderGeometry(.5,.5,1,6);
  shape(eight,0x7b8f7a,1,1,-62,16,1.2,16);shape(eight,0x4a8fa6,1,1.35,-62,14.4,.7,14.4);
  shape(eight,0xb0584a,1,1.6,-62,4,1.6,4);
  for(let i=0;i<8;i++){const a=i*pi/4;limb(k,0xdaf0f4,[[1+Math.sin(a)*1.4,2.2,-62+Math.cos(a)*1.4],[1+Math.sin(a)*2.4,6.4,-62+Math.cos(a)*2.4],[1+Math.sin(a)*5,1.8,-62+Math.cos(a)*5]],.16,.08);}
  for(const [x,z] of [[-9.6,-72],[-9.6,-52],[10.4,-52]]){shape(six,0x6d8f63,x,1,z,9.6,1.1,9.6);shape(ball,0x86b13c,x,1.5,z,8,3.6,8);}
  for(let i=0;i<7;i++){const a=2.1+i*.36,x=1+Math.sin(a)*12.5,z=-62+Math.cos(a)*12.5;box(0xefe2cf,x,2.4,z,.7,4.8,.7);const f=k.frame(x,z,a);f(0xc8323a,0,5,0,4.8,.5,.5);if(detail)for(let j=-2;j<3;j++)f(0xc8323a,j,5.4,0,.2,.25,2.4);}
  for(const [x,z] of [[-61,-38.3],[-43,-31]]){shape(cyl,0x567f3c,x,.9,z,10,.9,10);shape(cyl,0x9dc254,x,1.1,z,8,.9,8);shape(cyl,0x567f3c,x,1.4,z,4,.9,4);}
  // Stage, flag and the red-roofed stand on the parade ground.
  box(0xd9d2c2,-17,.6,87,20,.7,18);box(0xd9d2c2,-17.6,.5,67,3.6,.4,24);box(0xcbb9a0,-18,.8,97,50,1.2,4);
  box(0xefe6d3,-18,2.4,103,52,4,6);pitched(k,-18,103,55,10,4.4,2.6,0x9a3b2c);
  for(let i=0;i<11;i+=detail?1:5)box(0xf3ede0,-18+(i-5)*5,2.2,98.8,.45,4.4,.45);
  box(0xdcdedd,-17.6,7,76,.2,14,.2);box(0xd3262b,-16.3,13.2,76,2.5,.8,.08);box(white,-16.3,12.4,76,2.5,.8,.08);
  const grown=(x,z,h)=>{box(0x5f4a38,x,h*.3,z,.9,h*.6,.9);shape(bush,Math.sin(x+z)>0?0x3c7038:0x4f8a41,x,h*.72,z,h*1.15,h*.62,h*1.1);};
  // The grove: four blocks and a belt around the field.
  const step=detail?11:26;
  for(let x=-88;x<=90;x+=step)for(let z=-101;z<=102;z+=step){
    const n=Math.sin(x*3.1+z*1.7)*43.7,j=n-Math.floor(n),u=x+(j-.5)*5,v=z+(.5-j)*5;
    const open=Math.hypot(u+2,(v+65)*.9)<26||Math.hypot(u+54,v+40)<17||v>22&&v<112&&u>-80&&u<89||Math.abs(v-16)<4||u<-88||u>89;
    if(!open)grown(u,v,(detail?12:20)+j*4);
  }
  for(let v=30;v<104;v+=detail?9:24)for(const u of [-85,-79,92])tree(u,v,10+v%4);
  // Masjid Agung Darussalam faces the square: tall portal, three arches, green dome.
  const q=p.parts.masjidDarussalam,c=[0,1].map(i=>q.reduce((s,v)=>s+(i?v.y:v.x),0)/q.length);
  const m=moved(k,...at({x:c[0],z:c[1],yaw:0},-3,0),1.4413),sand=0xd9bd98,buff=0xeadbc4;
  m.box(buff,0,5,-3,29,10,50);m.box(0xe8e4da,0,10.2,-3,29.6,.5,50.6);
  pitched(m,0,-21,15,19,10.3,1.6,0xc3cfca,pi/2);
  for(const s of [-1,1])row(m,wall(s*14.5,-3,s*pi/2,48),9,1,2.4,6,{geo:round,color:0x4a5f5c,trim:sand});
  m.box(sand,0,6.6,24.5,29.4,13.2,5);m.box(buff,0,12.9,24.7,30.4,.9,5.8);
  for(const s of [-1,1]){m.box(buff,s*13.2,6.4,26.8,3.2,12.8,1.4);m.box(0xa9b894,s*4.6,5,27.1,.8,9.4,.4);}
  row(m,wall(0,27,0,24),1,.5,5.6,7.4,{geo:round,color:0x2b2420,trim:0xc79a6c,out:.1});
  for(const s of [-1,1])row(m,wall(s*7.8,27,0,8),1,.5,4,6.4,{geo:round,color:0x2b2420,trim:0xc79a6c,out:.1});
  m.box(0xc79a6c,0,9.2,27.3,20.4,.6,.8);sign(m,m.face(0,27,0,24),'Masjid Agung Darussalam',11,1.2,'#ffffff',.2);
  m.shape(cyl,buff,0,11.4,12,14.6,2.4,14.6);diamonds(m,0,12.4,12,7,9.4,(i,j,t)=>(i+j+t)%2?white:0x3e8f5c,.04);
  for(const s of [-1,1])for(const z of [2,22]){m.shape(cyl,buff,s*12,12,z,2.6,3.6,2.6);diamonds(m,s*12,13.8,z,1.7,2.4,(i,j,t)=>t?white:0x3e8f5c,.04);}
}

// Alun-alun Mojokerto: Tugu Wiraraja, a twisted golden pillar on a brick
// pedestal shaped after Candi Sukuh.
function wiraraja(k,p){
  const {box,shape,detail,tree}=k,face=(c,y,...q)=>facet(k,c,q.map(([u,v])=>[u,y,v])),red=0xa4492f,pave=0xb3a894,lace=0xe9e2d3,ochre=0xd9a637;
  facet(k,0x7fa552,p.path.map(v=>[v.x,.2,v.y]));
  face(0xa59f94,.4,[-59,-42],[-37,-42],[-24,-20],[-24,16],[-37,34],[-59,34]);
  face(0xb7785f,.4,[-14,57],[17,57],[21,62],[21,71],[-14,71]);
  for(const [x,z,w,d] of [[1.5,-43,13,40],[1.5,41,13,32],[48,-3,8,52],[-62,0,3,134],[2,-63.6,124,3],[2,71.6,130,2.4],[66,3,3,128]])box(pave,x,.32,z,w,.24,d);
  shape(cyl,pave,1.5,.5,-1,29,.6,29);
  // Pedestal with ramps to the north and south, stairs and a door to the west.
  const T=2.5,Z=-1,q=(s,t,f)=>[T+s*(7-2.6*f),13*f,Z+t*(9.5-5*f)];
  for(const [a,b] of [[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])
    facet(k,a[0]+b[0]?red:0x944029,[q(...a,0),q(...b,0),q(...b,1),q(...a,1)],[a[0]+b[0],.4,a[1]+b[1]]);
  box(0xb85c3e,T,13.3,Z,10.4,.8,10.4);box(red,T,14,Z,8.4,.8,8.4);
  for(const s of [-1,1]){
    for(const w of [-1,1]){
      const u=w*2.4,r=(a,y,b)=>[u+1.5+a,y,Z+s*b];
      for(const e of [-.5,.5])facet(k,red,[r(e,.6,7),r(e,8.4,7),r(e,8.4,9),r(e,1.4,25),r(e,.6,25)],[e,0,0]);
      facet(k,0xb85c3e,[r(-.5,8.4,7),r(.5,8.4,7),r(.5,8.4,9),r(-.5,8.4,9)]);facet(k,0xb85c3e,[r(-.5,8.4,9),r(.5,8.4,9),r(.5,1.4,25),r(-.5,1.4,25)]);
    }
    for(let i=0;i<(detail?16:6);i++){const n=detail?16:6,y=7*(1-i/n);box(0x9d9488,1.5,y/2+.3,Z+s*(8+(i+.5)*17/n),3.8,y,17/n+.02);}
    // Brick wing of the door, white lace on the corners.
    box(red,-6.4,4.8,Z+s*4.6,6,9.6,4.2);box(0xb85c3e,-6.4,9.8,Z+s*4.6,6.6,.6,4.8);
    for(let i=0;i<4;i++)box(lace,-9.5,8.6-i*.9,Z+s*(5.8-i*.5),.2,.8,2.2-i*.5);
    for(let i=0;i<4;i++)box(lace,T-5.05+i*.1,12.4-i*.7,Z+s*(3.9-i*.35),.4,.6,1.8-i*.4);
    box(red,-13,2,Z+s*3.6,8,4,.8);box(0xb85c3e,-13,4.15,Z+s*3.6,8.4,.3,1.2);
  }
  box(red,-5.6,8.9,Z,5.2,1.6,5.4);box(0x1f1a18,-7.6,5.4,Z,.4,5.6,5);box(red,-8,5.4,Z,.7,5.6,.8);
  for(let i=0;i<8;i++)box(0x9d9488,-16.6+i,.3+i*.17,Z,1.05,.6+i*.34,6.4);
  // Lotus and the pillar, one full turn on its way up.
  for(let r=0;r<(detail?2:1);r++)for(let i=0;i<10;i++){
    const a=(i+r*.5)*pi/5,c=(o,y,b=0)=>[T+Math.sin(a+b)*o,y,Z+Math.cos(a+b)*o],m=r?.8:0;
    for(const s of [-1,1]){facet(k,r?ochre:0xb9862a,[c(1.6,14.4+m*2),c(3.4-m,15.4+m*2,s*.3),c(3.9-m,17+m*2)],[Math.sin(a),.2,Math.cos(a)]);facet(k,0x8f6720,[c(1.6,14.4+m*2),c(3.4-m,15.4+m*2,s*.3),c(3.9-m,17+m*2)],[-Math.sin(a),.8,-Math.cos(a)]);}
  }
  const n=detail?30:10,m=detail?12:6,ring=(i,j)=>{const t=i/n,b=j*2*pi/m,o=(2.1-t*1.05)*(1+.17*Math.cos(3*b)),a=b+t*pi*2.2;return [T+Math.sin(a)*o,16+t*25,Z+Math.cos(a)*o];};
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const g=[ring(i,j),ring(i,j+1),ring(i+1,j+1),ring(i+1,j)],c=g[0];facet(k,Math.cos(3*(j+.5)*2*pi/m)>0?0xe8b94a:0xc08c2c,g,[c[0]-T,0,c[2]-Z]);}
  shape(cyl,ochre,T,41.2,Z,2.7,.5,2.7);shape(ball,0xe8b94a,T,42.2,Z,1.7,2,1.7);shape(tip,0xf3e3b0,T,44.1,Z,.8,2.6,.8);
  // Split gates of brick: a pair with long walls to the west, others north and south.
  const split=(x,z,yaw,gap)=>{const f=k.frame(x,z,yaw);for(const s of [-1,1])for(let i=0;i<5;i++)f(i%2?0xb85c3e:red,s*(gap+2.4-i*.42),.9+i*1.25,0,4-i*.84,1.3,2-i*.2);};
  split(4,-62,0,3);split(3,70,0,3);
  for(const [v,s] of [[-19.5,-1],[13,1]]){
    box(red,-43,3,v,8,6,1.4);box(0xb85c3e,-43,6.2,v,8.6,.4,2);
    for(let i=0;i<5;i++){box(red,-47,2.6+i*.25,v+s*(2+i*4),1.2,5.2+i*.5,4);for(let j=0;j<(detail?3:1);j++)box(lace,-47.7,4.4+i*.4-j*.8,v+s*(1.4+i*4+j),.2,.7,1.4);}
  }
  for(const [x,z] of [[-51,-53],[59,60]]){box(red,x,.5,z,14,.7,13);for(let i=0;i<3;i++)box(i%2?0xb85c3e:red,x,1.2+i*.9,z,5-i*1.4,1,5-i*1.4);}
  // Three open halls along the east side.
  for(const z of [-18.5,-3,13.4]){
    box(0xc9b79f,59,.5,z,15,.7,14.6);
    for(const s of [-1,1])for(const t of [-1,0,1])box(0x9a4a30,59+s*6.4,2.4,z+t*6,.6,4.2,.6);
    hipped(k,59,z,14.4,14,4.5,2,0xcf6f3a,{over:.8,cut:.45});hipped(k,59,z,7.6,7.2,6.6,3.6,0xcf6f3a,{over:.4});
  }
  shape(cyl,0x7d97ad,33,.7,-13,12,.8,12);for(let i=0;i<8;i++)box(0x4f7fa8,33+Math.sin(i*pi/4)*4.6,1.6,-13+Math.cos(i*pi/4)*4.6,1,1.6,1);
  const step=detail?9:19;
  for(let x=-56;x<60;x+=step)for(let z=-59;z<68;z+=step){
    const g=Math.sin(x*2.3+z*1.1)*31.7,j=g-Math.floor(g),u=x+j*4,v=z-j*4;
    const wood=u<-7&&u>-52&&(v<-31&&!(u<-41&&v<-44)||v>36&&v<66&&u<-17)||u>12&&u<48&&(v<-34||v>36&&v<66)||u>-24&&u<-16&&Math.abs(v)>20;
    if(wood)tree(u,v,(detail?8:13)+j*4);
  }
  for(let i=0;i<7;i++)for(const x of [-7,10])for(const s of [-1,1]){
    const z=s*(29+i*5);if(!detail&&i%3||z>55)continue;
    k.beam(0x8a7a66,[x,.4,z],[x,8,z],.18);for(let j=0;j<5;j++){const a=j*1.26;if(!detail){k.beam(leafy,[x,8,z],[x+Math.sin(a)*2.2,7.9,z+Math.cos(a)*2.2],.3);continue;}limb(k,leafy,[[x,8,z],[x+Math.sin(a)*1.4,8.5,z+Math.cos(a)*1.4],[x+Math.sin(a)*2.4,7.2,z+Math.cos(a)*2.4]],.3,.12);}
  }
}


export const rows=[
  ...kota.rows,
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
  {group,id:'museumMajapahit',name:'Museum Majapahit',alias:['Museum Trowulan'],kind:'culture',h:20,draw:museum,view:{zoom:58,bearing:11,pitch:24}},
  {group,id:'masjidTuban',name:'Masjid Agung Tuban',kind:'culture',h:46,pad:6,draw:thin(tuban),view:{zoom:92,bearing:92,pitch:17}},
  {group,id:'kwanSingBio',name:'Klenteng Kwan Sing Bio',alias:['Kelenteng Kwan Sing Bio Tuban','Klenteng Tuban'],kind:'culture',h:23,pad:5,draw:thin(kwan),view:{zoom:92,bearing:154,pitch:24}},
  {group,id:'alunBojonegoro',name:'Alun-Alun Bojonegoro',alias:['Alun-Alun Kabupaten Bojonegoro','Masjid Agung Darussalam Bojonegoro'],kind:'park',h:27,parts:['masjidDarussalam'],pad:8,draw:above(bojonegoro,.5),view:{zoom:190,bearing:62,pitch:34}},
  {group,id:'baharilamongan',name:'Wisata Bahari Lamongan',alias:['WBL','Tanjung Kodok'],kind:'landmark',h:25,pad:6,draw:thin(bahari),view:{zoom:82,bearing:10,pitch:15}},
  {group,id:'ringinContong',name:'Ringin Contong',alias:['Taman Kota Ringin Contong','Menara Air Jombang'],kind:'landmark',h:26,pad:4,draw:above(contong,.6),view:{zoom:52,bearing:28,pitch:16}},
  {group,id:'museumTebuireng',name:'Museum Islam Indonesia · Tebuireng',alias:['Pesantren Tebuireng',"Museum Islam Indonesia KH Hasyim Asy'ari"],kind:'culture',h:31,pad:6,draw:minha,view:{zoom:72,bearing:176,pitch:18}},
  {group,id:'alunMojokerto',name:'Alun-Alun Mojokerto · Tugu Wiraraja',alias:['Alun-Alun Mojokerto','Alun-Alun Wiraraja'],kind:'park',h:46,pad:6,draw:above(wiraraja,.5),view:{zoom:128,bearing:-72,pitch:22}}
];
export const stationSites={'ka:SGU':'gubeng','ka:SBI':'pasarTuri'};
