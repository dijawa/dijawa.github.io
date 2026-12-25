import { dinoPark, dinoPlan } from './jatim-park-3.js';
import { park, parkPlan } from './jatim-park.js';
import { secretZoo, zooPlan } from './jatim-park-2.js';
import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { footprints } from '../../district-plans.js';
import { facet, hipped, pitched, round, row, wall } from '../../kawasan/bogor.js';

// Local metres from OSM outlines. Heights and facade details estimated from photographs.
export const plans={
  malangKA:[642110.9,198568.9,-1.51,89.8,16.2,14,[[-15.6,3.1,-44.9,3.2,-44.9,-7.8,44.9,-8.1,44.9,-1.6,42.4,-1.6,42.4,1.3,39,4.6,33.4,2.8,31.6,-0.7,4.9,-0.4,4.9,5.5,1.7,5.5,1.7,8,-9.5,8.1,-9.5,5.6,-15.6,5.6]]],
  malangTimur:[642210.8,198679.6,-1.5,87,31.2,14,[[-43.5,15.6,43.5,15.5,43.5,-15.6,-43.5,-14.2]]],
  merdekaMl:[641425.5,199130.3,1.32,173.8,144.3,16,[[86.8,-58.8,80,47.9,74.9,60.3,61.7,64.8,-63.7,72,-75.8,71.6,-84.8,64.1,-86.9,55.6,-82.7,-61,-77.7,-68,-68.6,-70.6,72.7,-72.1,82.3,-66.7]]],
  alunBatu:[629926.4,186806.8,0.01,126.4,70.8,28,[[-53.8,-35.4,24.3,-31.7,38.2,-24,47.1,-10.7,63.2,30,55.3,35.2,-54.5,35.4,-59.1,33.7,-62.2,30.3,-63.2,-17.6,-57.1,-34.1]]],
  ijenMl:[640694.8,197604,-1.9,20.4,44.5,28,[[9.9,21.7,-10.1,22.2,-10.1,-12.8,-6.2,-13.2,-5.9,-19.2,-3.4,-21.5,0.8,-22.2,4,-19.4,4.3,-12.8,8.8,-12.8,8.7,-8.9,10.2,-9.0]]],
  jodipan:[642192.6,199221,-0.71,192.4,51.1,15,[[-96.2,-25.1,-72.9,-23.5,-18.5,-25.5,0.6,-23.6,8.3,-22.1,8.8,-15.9,18.5,-16.7,37,-9.9,54.1,-9.4,65.6,-11.8,79.7,-21.7,96.2,-1.4,69.5,13,63.4,7.3,35.3,17.9,22.9,16.4,-5.7,20,-18.6,25.5,-25.3,10.2,-65.9,-1.6,-84.9,-2.9,-85.4,1.1,-87.7,1.1]]],
  rektoratUb:[639462.5,195783.1,1.388,38,38,33,[[-19,-18,19,-18,19,18,11,18,11,19,-11,19,-11,18,-19,18]]],
  jatimPark:parkPlan,
  jatimPark2:zooPlan,
  jatimPark3:dinoPlan,
  kacaNgalam:[642207.3,199187.1,.75,23,3,15,[[-12,-2,12,-2,12,2,-12,2]]]
};
Object.assign(footprints,plans);
const pi=Math.PI,white=0xf7f3e7,clay=0xa7482a,cream=0xe9d29d,slate=0x344352,glass=0x325561,
  green=0x487449,gold=0xe5af3f,blue=0x3974a3,steel=0x8499a4;
const disc=new THREE.CylinderGeometry(.5,.5,1,20),ball=new THREE.IcosahedronGeometry(.5,1);
const group='Malang dan Kediri';
function tree(k,x,z,h){
  k.box(0x6c4737,x,h*.26,z,.68,h*.52,.68);
  k.shape(ball,green,x,h*.7,z,h*.79,h*.65,h*.76);
}
function station(k){
  const {box}=k;
  // The Kertanegara entrance and the new hall east of the railway.
  box(cream,0,3.6,-2,89,7.2,10);
  box(white,0,7.4,-2,90,.5,12);
  row(k,wall(0,3,0,87),24,1,2.2,4.7,{color:glass,trim:white});
  box(white,-5,6.6,3,26,13.2,10);
  box(slate,-5,2.1,8,17,4.2,.5);
  box(white,-5,13.4,3,28,.6,12);
  row(k,wall(-5,8,0,18),6,5,2.7,7.4,{color:glass});
  for(const y of [4.3,6.9,9.5,12.1])box(steel,-5,y,8.6,19,.3,1.2);
  sign(k,wall(-5,8.7,0,21),'KAI  MALANG',3.7,.92,'#fff0d6',.1);
  for(const z of [-15,-29,-43]){
    pitched(k,43,z,160,11,7,2,steel);
    for(let i=-6;i<=6;i++)box(slate,43+i*12,3.5,z,.3,7,.3);
  }
  box(glass,116,5,-93,85,10,29);
  for(let i=-4;i<=4;i++){
    pitched(k,116+9*i,-93,31,9,10,3,white,pi/2);
    box(white,116+9*i,5,-108,.85,10,.9);
  }
  sign(k,wall(116,-109,pi,32),'STASIUN MALANG',7,1.3,'#ffffff',.1);
}
function fountain(k,x,z,d){
  k.shape(disc,white,x,.5,z,d,1,d);
  k.shape(disc,0x60b9c7,x,1,z,d-2,.3,d-2);
  for(let i=0;i<10;i++){
    const a=i*pi/5;
    k.beam(0xbae5eb,[x+d*.32*Math.cos(a),1,z+d*.32*Math.sin(a)],[x,4.2,z],.18);
  }
}
function square(k){
  const {box}=k;
  box(0x8faa58,0,.23,0,157,.46,121);
  for(const s of [-1,1]){
    box(0xdcc6a1,0,.5,s*52,145,.16,5);
    box(0xdcc6a1,s*69,.5,0,5,.16,104);
    for(let i=-5;i<=5;i++){
      tree(k,i*13,s*43,9+(i*i%7));
      tree(k,i*13,s*58,8+(i*i%6));
    }
    for(const i of [-2,-1,1,2])tree(k,s*62,i*14,10);
    for(let i=-3;i<=3;i++)box(0x99603b,i*15,.92,48*s,4,1,1);
  }
  box(0xdac8ab,0,.5,0,143,.17,5);
  box(0xdac8ab,0,.5,0,5,.17,110);
  fountain(k,0,0,32);
  box(white,0,1,62,40,1.6,.6);
  sign(k,wall(0,62.4,0,39),'ALUN ALUN MALANG',1,1.6,'#c33d23',.13);
}
function church(k){
  const {box,shape}=k;
  box(cream,0,6,0,18,12,40);
  pitched(k,0,0,43,19,12,7,clay,pi/2);
  facet(k,cream,[[-9,12,20],[9,12,20],[0,19,20]],[0,0,1]);
  row(k,wall(0,20,0,10),3,.6,2.6,7,{geo:round,color:slate,trim:white});
  for(const s of [-1,1]){
    row(k,wall(9*s,0,s*pi/2,36),7,2,2.5,7,{geo:round,color:glass,trim:white});
    box(white,7.5*s,10,18,5,20,6);
    box(slate,7.5*s,16,21.1,2.5,5,.2);
    shape(new THREE.ConeGeometry(.5,1,4),clay,7.5*s,23.5,18,8,8,8);
    box(white,7.5*s,28,18,.16,2,.16);box(white,7.5*s,28.3,18,1.2,.15,.16);
    for(let i=-2;i<=2;i++)tree(k,13*s,i*9,9);
  }
}
function village(k){
  const {box,beam}=k;
  const colours=[0xf4c744,0x3fa4b8,0xa751a2,0x42aa77,0xef743b,0xc93660,0x4581da];
  // Follow the strip of houses on the south bank. Stepped rows leave the river clear.
  for(let i=-10;i<=10;i++)for(let j=0;j<3;j++){
    const x=i*8.4+j*.9,z=(i<0?-16:-5)+j*9;
    if((i<-4&&j>1)||(i>7&&j===2)||(i<0&&i>=-3&&j===0))continue;
    const h=4+((i+13)*7+j*3)%6;
    box(colours[(i+12+j*3)%7],x,h/2,z,7.8,h,8.2);
    pitched(k,x,z,8,8.6,h,1.9,colours[(i+14+j)%7]);
    if(k.detail)row(k,wall(x,z+4.1,0,6),2,1,1.7,2.3,{trim:white,color:glass});
  }
  // Jembatan Kaca Ngalam crosses almost at right angles to the settlement.
  box(0x73c1d2,-11,5,-35,2.8,.6,23);
  for(const s of [-1,1]){
    const x=-11+s*1.5;
    for(const z of [-46,-24]){
      box(gold,x,6.6,z,.52,13.2,.52);
      box(gold,-11,13,z,3.6,.4,.4);
    }
    for(let i=-5;i<=5;i++){
      const y=7.2+5.6*(i/5)**2,z=-35+i*2.2;
      box(gold,x,(y+5)/2,z,.11,y-5,.11);
      if(i<5)beam(gold,[x,y,z],[x,7.2+5.6*((i+1)/5)**2,z+2.2],.22);
    }
  }
}
function campus(k){
  const {box}=k;
  box(cream,0,9,0,36,18,34);
  box(white,0,20,0,26,10,27);
  for(const a of [0,pi/2,pi,-pi/2]){
    const f=k.frame(0,0,a);
    for(const y of [1,5.4,9.8,14.2,19]){
      const d=y>18?13.6:18;
      row(k,wall(Math.sin(a)*d,Math.cos(a)*d,a,2*d-3),9,y,2.3,3.2,{color:glass,trim:cream});
      f(white,0,y+3.5,d,2*d,.4,1);
    }
  }
  hipped(k,0,0,27,27,25,6,clay);
  box(gold,0,32,0,.4,3,.4);
  box(slate,0,6,21,16,1,10);
  for(const s of [-1,1])box(white,7*s,3,25,1,6,1);
  sign(k,wall(0,26.1,0,16),'UNIVERSITAS BRAWIJAYA',5.9,.85,'#f9c95a',.1);
}
function batu(k){
  const {box,beam,shape}=k;
  box(0x8ba95b,-5,.2,0,92,.4,53);
  fountain(k,14,9,17);
  for(let i=-4;i<=4;i++)tree(k,-8+i*10,-22,8);
  const n=20,p=(i,z)=>[-25+13*Math.cos(i*2*pi/n),15+13*Math.sin(i*2*pi/n),z];
  for(const s of [-1,1]){
    for(const t of [-1,1])beam(white,[-25,15,s*3],[-25+7*t,0,s*5],.6);
    for(let i=0;i<n;i++){
      beam(white,p(i,s*2),p(i+1,s*2),.36);
      beam(steel,[-25,15,s*2],p(i,s*2),.15);
    }
  }
  for(let i=0;i<n;i++){
    const [x,y]=p(i,0);
    shape(ball,[clay,blue,gold,green][i%4],x,y-.7,0,2.8,2.5,4.5);
  }
  shape(ball,0x92be38,14,6,9,6,5,6);
  box(0x71451e,14,8.6,9,.5,1.6,.5);
}
export const rows=[
  {group,id:'malangKA',name:'Stasiun Malang',alias:['Malang Kota Baru'],kind:'transit',h:14,parts:['malangTimur'],draw:station,view:{zoom:155,bearing:-74,pitch:24}},
  {group,id:'merdekaMl',name:'Alun-Alun Merdeka Malang',alias:['Alun-Alun Malang'],kind:'park',h:14,draw:square,view:{zoom:149,bearing:48,pitch:32}},
  {group,id:'ijenMl',name:'Jalan Ijen · Katedral Malang',alias:['Katedral Santa Perawan Maria Gunung Karmel','Ijen Boulevard'],kind:'culture',h:29.1,draw:church,view:{zoom:78,bearing:-123,pitch:20}},
  {group,id:'jodipan',name:'Kampung Warna-Warni Jodipan',alias:['Jembatan Kaca Ngalam'],kind:'culture',h:13.4,parts:['kacaNgalam'],draw:village,view:{zoom:124,bearing:145,pitch:33}},
  {group,id:'rektoratUb',name:'Rektorat Universitas Brawijaya',alias:['Rektorat UB'],kind:'campus',h:34,draw:campus,view:{zoom:71,bearing:61,pitch:21}},
  {group,id:'jatimPark',name:'Jawa Timur Park 1',alias:['Jatim Park 1'],kind:'park',h:36,pad:5,draw:park,view:{zoom:305,bearing:194,pitch:43,scaled:false,portrait:[385,188,52]}},
  {group,id:'jatimPark2',name:'Jawa Timur Park 2',alias:['Jatim Park 2','Jatim Park II','Batu Secret Zoo','Museum Satwa','Hotel Pohon Inn'],kind:'park',h:45,pad:6,draw:secretZoo,view:{zoom:375,bearing:123,pitch:34,scaled:false,portrait:[615,95,40]}},
  {group,id:'jatimPark3',name:'Jawa Timur Park 3',alias:['Jatim Park 3','Jatim Park III','Dino Park','Dino Mall','The Legend Star','Senyum World Hotel'],kind:'park',h:45,pad:6,draw:dinoPark,view:{zoom:480,bearing:153,pitch:44,scaled:false,portrait:[1030,208,52]}},
  {group,id:'alunBatu',name:'Alun-Alun Batu',alias:['Bianglala Batu'],kind:'park',h:29,draw:batu,view:{zoom:90,bearing:22,pitch:21}}
];
