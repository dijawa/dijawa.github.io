import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { footprints } from '../../district-plans.js';
import { facet, hipped, pitched, round, row, wall } from '../../kawasan/bogor.js';

// Local metres from OSM outlines. Heights and facade details estimated from photographs.
export const plans={
  pasarGede:[442322.3,153425.1,-1.99,88.3,68.3,18,[[-44.2,-34.1,-37.8,23.1,33.4,34.1,44.2,26.8,42.9,-32.3]]],
  manahan:[439514.4,151927,-1.51,241.2,191.9,34,[[-91,67.5,-71.6,81.9,-52.3,91.4,-31.7,96,41.6,95.8,61.9,89,79.8,77.6,93.7,64.5,105.1,50.3,115.3,30.7,120.6,11.5,120.5,-16.1,112.7,-39.1,99.7,-59.1,85.7,-72.9,66.7,-85.2,40.4,-94.1,-27.9,-96,-47.6,-93.3,-63.3,-87,-78.3,-78.4,-93.5,-65.8,-107.1,-48.8,-117.2,-29.3,-120.6,0.7,-116.2,24.5,-106.7,46.3]]],
  tjolomadoe:[433246.2,149593.2,-0.2,123.5,141.9,40,[[-33.9,23,-61.8,23.1,-61.7,70.9,55.8,70.4,55.8,56.4,61.8,56.4,61.7,-3.3,21.7,-3.2,21.7,-9.8,61.6,-10,61.6,-70.9,-34,-70.5]]],
  pagelaranSolo:[441943.2,154193.5,2.92,72.9,63.7,15,[[35.4,19.6,36.4,-31.7,-36.4,-31.9,-35.9,-1.4,-33.4,-1.3,-33,20.9,-6.3,20.6,-6.3,24.2,-13.4,24.3,-13.3,31.9,12.8,31.7,12.8,24.3,4.7,24,5,20.7]]],
  vastenburg:[442244,153749,-.235,247,185,13,[[-113,-76,-123,-87,-96,-92,-91,-84,91,-84,101,-92,123,-85,112,-67,112,67,123,85,99,92,91,84,-91,84,-101,92,-123,85,-112,67]]],
  sitiSolo:[441923,154246,2.92,28,23,14,[[-14,-11,14,-11,14,11,-14,11]]]
};
Object.assign(footprints,plans);
const pi=Math.PI,white=0xf7f3e7,clay=0xa7482a,cream=0xe9d29d,slate=0x344352,glass=0x325561,
  green=0x487449,gold=0xe5af3f,blue=0x3974a3,steel=0x8499a4;
const disc=new THREE.CylinderGeometry(.5,.5,1,20),ball=new THREE.IcosahedronGeometry(.5,1);
const group='Yogyakarta dan Solo';

function fort(k){
  const {box,shape}=k;
  box(0x9ca568,0,.27,0,222,.54,168);
  for(const s of [-1,1]){
    box(white,0,2.6,s*83,225,5.2,3);
    box(0x756950,0,5.3,s*83,225,.48,3.4);
    for(const t of [-1,1]){
      box(white,s*111,2.6,45*t,3,5.2,76);
      box(0x756950,s*111,5.3,45*t,3.4,.48,76);
      k.frame(s*107,t*79,.25*s*t)(cream,0,3,0,28,6,19);
      for(let i=0;i<8;i++)shape(ball,green,s*(26+10*i),4,t*72,9,10,9);
    }
    const f=k.frame(s*111,0,s*pi/2);
    for(const t of [-1,1]){
      f(white,t*6,3.3,0,6,6.6,6);
      f(cream,t*6,6.7,0,6.4,.5,7);
      f(slate,t*5.7,2.6,3.1,2,3.8,.3);
    }
    f(white,0,6,0,9,2,6);
    f(white,0,8.7,0,12,3.5,5);
    for(let i=-2;i<=2;i++)f(slate,i*2.3,8.5,2.55,1.3,2,.2);
    hipped(k,s*111,0,12,6,10.5,2.5,clay,{yaw:pi/2});
    sign(k,wall(s*114.1,0,s*pi/2,9),'VASTENBURG',6,.75,'#524937',.1);
  }
  box(0xd8c7a9,0,.65,0,218,.12,8);
}
function market(k){
  const {box}=k;
  for(let i=-1;i<=1;i++){
    box(cream,i*26,5,-4,25,10,52);
    pitched(k,i*26,-4,54,26,10,5,0x594b42,pi/2);
    for(const y of [.6,5.7])row(k,wall(i*26,22,0,25),6,y,3,3.5,{color:glass,trim:white});
    box(white,i*26,5,23,26,.55,3);
  }
  box(white,0,7.3,24,30,14.6,8);
  box(slate,0,2.4,28.1,21,4.8,.3);
  row(k,wall(0,28,0,24),7,6,2.3,7,{geo:round,color:glass,trim:cream});
  hipped(k,0,24,32,13,14.5,3.6,0x514c45);
  box(clay,0,5,29,25,.6,3);
  sign(k,wall(0,28.2,0,25),'PASAR GEDE',13.7,1,'#67432a',.1);
}
function stadium(k){
  const {box,beam}=k;
  k.shape(disc,0xb86248,0,.47,0,175,.6,116);
  for(let j=-5;j<=5;j++)box(j%2?0x4c9b58:0x60a956,j*9.55,.82,0,9.56,.12,68);
  for(const s of [-1,1]){
    box(white,s*52.5,.95,0,.2,.1,68);
    box(white,0,.95,s*34,105,.1,.2);
    box(white,s*53,2.1,0,1,2.3,7.3);
  }
  box(white,0,.95,0,.2,.1,68);
  const n=k.detail?80:32,p=(a,w,d,y)=>[w*Math.cos(a),y,d*Math.sin(a)];
  for(let i=0;i<n;i++){
    const a=i*2*pi/n,b=(i+1)*2*pi/n;
    for(const [w,d,h,u,v,y,c] of [[85,55,1,100,72,12,blue],[100,72,12,114,91,23,i%5?gold:clay],[121,96,28,89,64,32,white]]){
      facet(k,c,[p(a,w,d,h),p(b,w,d,h),p(b,u,v,y),p(a,u,v,y)]);
    }
    facet(k,i%2?0xd5a56c:slate,[p(a,116,92,0),p(b,116,92,0),p(b,116,92,24),p(a,116,92,24)],[Math.cos(a),0,Math.sin(a)]);
    beam(steel,p(a,116,92,0),p(a,120,95,28),1.3);
    beam(steel,p(a,121,96,28),p(a,89,64,32),.65);
    beam(slate,p(a,121,96,28),p(b,121,96,28),2.4);
    if(k.detail)beam(gold,p(a,117,93,3),p(b,117,93,21),1);
  }
}
function mill(k){
  const {box,shape}=k;
  for(const [x,z,w,d] of [[-48,47,26,46],[-19,0,28,138],[11,0,28,138],[42,30,30,59],[42,-40,30,57]]){
    box(white,x,6,z,w,12,d);
    pitched(k,x,z,d+1,w+1,12,5,steel,pi/2);
    for(const s of [-1,1]){
      const f=z+s*d/2;
      facet(k,cream,[[x-w/2,12,f],[x+w/2,12,f],[x,17,f]],[0,0,s]);
      row(k,wall(x,f,s>0?0:pi,w-2),6,1,2.6,9,{color:glass,trim:cream,geo:round});
      for(let j=-2;j<=2;j++)box(slate,x+3*j,13.5,f,1.8,2,.4);
    }
  }
  shape(new THREE.CylinderGeometry(2,3.6,40,16),0x976449,-48,20,8,1,1,1);
  for(const y of [8,19,31,39])shape(disc,slate,-48,y,8,7.7-y*.08,.5,7.7-y*.08);
  box(white,-5,6,70,31,12,4);
  sign(k,wall(-5,72,0,28),'DE TJOLOMADOE',8.5,1.85,'#213644',.1);
}
function pavilion(k){
  const {box}=k;
  box(0xd3c7a9,0,1,-5,72,2,51);
  for(let i=0;i<6;i++)box(0xd3c7a9,0,.2+i*.3,31-i,26,.4,1.5);
  for(const z of [-26,-4,18])for(let i=-5;i<=5;i++){
    box(0x236059,i*6.8,5,z,.7,7,.7);
    box(gold,i*6.8,8,z,1.2,.85,1.2);
  }
  pitched(k,0,-5,54,73,8.5,7,0x6e899c,pi/2);
  facet(k,0x407baa,[[-36,8.5,22],[36,8.5,22],[0,15.5,22]],[0,0,1]);
  for(let i=-7;i<=7;i++)k.shape(ball,gold,i*4,10.7-Math.abs(i)*.23,22.3,1.8,1.6,.36);
  box(cream,8,1.8,-56,27,3.6,22);
  for(const x of [-4,20])for(const z of [-65,-47])box(0x216357,x,6,z,.7,6,.7);
  hipped(k,8,-56,27,22,9,3,clay);
  hipped(k,8,-56,13,10,11,4,slate);
}
export const rows=[
  {group,id:'vastenburg',name:'Benteng Vastenburg',alias:['Fort Vastenburg'],kind:'culture',h:13.1,draw:fort,view:{zoom:258,bearing:-69,pitch:32}},
  {group,id:'pasarGede',name:'Pasar Gede Solo',alias:['Pasar Gede Hardjonagoro'],kind:'culture',h:18.2,draw:market,view:{zoom:108,bearing:-91,pitch:17}},
  {group,id:'manahan',name:'Stadion Manahan',kind:'landmark',h:33,draw:stadium,view:{zoom:274,bearing:46,pitch:38}},
  {group,id:'tjolomadoe',name:'De Tjolomadoe',alias:['Pabrik Gula Colomadu'],kind:'culture',h:40,draw:mill,view:{zoom:179,bearing:16,pitch:30}},
  {group,id:'pagelaranSolo',name:'Pagelaran dan Siti Hinggil Surakarta',alias:['Siti Hinggil Solo'],kind:'culture',h:16,parts:['sitiSolo'],draw:pavilion,view:{zoom:92,bearing:172,pitch:25}}
];
