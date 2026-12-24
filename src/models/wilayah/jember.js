import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { sign } from '../bsd-landmarks.js';
import { facet, hipped, pitched, round, row, wall } from '../kawasan/bogor.js';

const group='Bromo dan Jember',pi=Math.PI,sides=[-1,1];
const white=0xfff5df,ivory=0xf5e5bd,slate=0x434d56,wood=0x673d26,glass=0x275064,
  tile=0x9e4231,green=0x236343,stone=0x797363,gold=0xe9ba4b;
const column=new THREE.CylinderGeometry(.5,.5,1,20);
const stack=new THREE.CylinderGeometry(.32,.5,1,20);
const medallion=column.clone().rotateZ(pi/2);
const crag=new THREE.IcosahedronGeometry(.5,0);
const rect=(w,d)=>[-w,-d,w,-d,w,d,-w,d];

// Local axes of OSM buildings and platform roofs. Keep both tracks clear.
export const plans={
  stasiunProbolinggo:[706183.25,172634.89,-.1033,74.5,26.2,15,[[-37,3,-37,-8,23.3,-8,23.4,-12.7,37.1,-13,37.2,0,24.1,.2,23.8,2.6,13.7,3.1,13.5,7.2,8.1,7.2,7.8,4.2,5.5,4.5,5.9,3.3,.6,3.2,.1,4.5,-9.4,4.9,-9.8,1.3]]],
  peronPB:[706187.47,172619.38,-.1015,40.6,14.8,9,[rect(20.3,7.4)]],
  stasiunJember:[760162.37,219261.38,.8385,71,24.3,15,[[-35.5,-12,35.5,-12,35.5,6.5,-4,6.5,-4,12,-21,12,-21,6.5,-35.5,6.5]]],
  peronJR:[760133.09,219261.55,.8376,223.6,13,10,[rect(111.8,6.5)]],
  unej:[761609.33,219323.43,-.3961,136,91.4,27,[[-68,35,-56,28,-56,-23,-68,-31,-57,-46,-37,-31,-34,-15,-19,-17,-18,-25,24,-28,24,-38,43,-40,44,-27,65,-29,67,-5,61,-5,62,14,44,15,45,28,20,30,20,22,-32,22,-37,33,-57,45]]],
  poten:[677212,193694,.045,94,106,16,[rect(47,53)]],
  pltuPaiton:[745246,169223.5,.161,530,220,213,[[-265,-88,-98,-88,-98,-110,116,-110,116,-79,235,-79,235,79,116,79,116,110,-98,110,-98,88,-265,88]]],
  papuma:[743492,249210,0,146,140,66,[[-74,35,-66,-58,15,-72,72,-44,46,8,46,47,33,61,18,68,2,67,-10,62,-27,41,-39,34]]]
};
Object.assign(footprints,plans);

function station(k,p,{id}){
  const {box,detail,beam}=k,jr=id==='stasiunJember',x=jr?-12:2;
  const z=jr?6.5:3,roof=jr?slate:tile;
  box(ivory,0,3.6,z-6,71,7.2,12);
  hipped(k,0,z-6,72,13,7.2,3.7,roof);
  for(const s of sides){
    row(k,wall(0,z-6+s*6,s<0?pi:0,68),19,.9,1.8,4.5,{geo:jr?undefined:round,trim:white,color:glass});
    box(white,0,5.9,z-6+s*6,72,.4,.4);
  }
  box(white,x,4.6,z+1,18,9.2,8);
  facet(k,white,[[x-9,9.2,z+5],[x+9,9.2,z+5],[x,14,z+5]],[0,0,1]);
  pitched(k,x,z+1,10,19,9.1,5,roof,pi/2);
  row(k,wall(x,z+5,0,16),4,.4,2.7,5.6,{geo:jr?undefined:round,color:glass});
  if(jr){
    box(wood,x,5.9,z+6.1,19,.38,3.5);
    for(const t of [-8,-4,0,4,8])box(white,x+t,3,z+7.4,.42,6,.42);
    for(let t=-2;t<=2;t++)box(wood,x+t*1.2,10.8,z+5.12,.6,2.2-Math.abs(t)*.56,.18);
  }
  sign(k,wall(x,z+5.1,0,17),jr?'JEMBER':'PROBOLINGGO',7.25,1.33,'#182d60',.13);
  box(wood,x,10,z+5.1,4,.24,.18);
  box(white,0,4.6,z+1.6,71,.36,3.5);
  if(detail)for(let j=-8;j<=8;j++){
    const u=j*4.2;
    if(Math.abs(x-u)<10)continue;
    box(wood,u,2.3,z+3,.22,4.6,.22);
    for(const s of sides)beam(wood,[u,3.6,z+3],[u+s*.9,4.5,z+3],.13);
  }
  const a=jr?-19.5:2.6,b=jr?-21.6:-16,length=jr?223:41;
  pitched(k,a,b,length,13,7.8,1.7,slate);
  const span=jr?16:4;
  for(let i=0;i<span;i++){
    const u=a+length*((i+.5)/span-.5);
    box(slate,u,3.95,b+5.6,.32,7.9,.32);
    if(detail)beam(white,[u,5.4,b+5.6],[u,8.5,b-3.8],.27);
  }
}

function campus(k){
  const {box,shape,detail}=k;
  for(const s of sides){
    box(ivory,13,9,s*18,92,18,16);
    hipped(k,13,s*18,93,17,18,5,tile);
    for(let i=0;i<4;i++)row(k,wall(13,26*s,s<0?pi:0,88),21,1.1+4.3*i,2.8,2.6,{color:glass});
  }
  box(white,-25,10,0,30,20,45);
  hipped(k,-25,0,32,46,20,6,tile);
  // Curved west colonnade, facing Taman Rektorat.
  for(let i=-6;i<=6;i++){
    const a=i*.18,x=-16-40*Math.cos(a),z=40*Math.sin(a),yaw=a-pi/2;
    box(white,x,10,z,7.6,20,12,yaw);
    for(let j=0;j<4;j++){
      const y=4.7*j;
      box(green,x-6*Math.cos(a),y+4.2,z+6*Math.sin(a),8,.9,.7,yaw);
      box(glass,x-6*Math.cos(a),y+2.25,z+6*Math.sin(a),6.6,2.9,.3,yaw);
    }
    if(detail)shape(column,white,x-7*Math.cos(a),10,z+7*Math.sin(a),1.1,20,1.1);
    box(tile,x,20.3,z,8.6,1,15,yaw);
  }
  box(green,-63,12,0,1,23,18);
  shape(medallion,gold,-63.7,17,0,.6,6,6);
  sign(k,wall(-64,0,-pi/2,18),'UNIVERSITAS JEMBER',11.6,1.05,'#ffffff',.1);
  box(white,-63,6,0,13,.7,22);
  for(const s of sides)shape(column,white,-68,3,s*9,1,6,1);
}

function temple(k){
  const {box,detail}=k;
  box(0xc4ad84,0,.38,0,94,.35,106);
  for(const s of sides)box(stone,s*46,1.7,0,1.4,2.6,105);
  for(const z of [-52,-19,16,52]){
    for(const s of sides){
      box(stone,s*25,1.8,z,42,2.6,1.3);
      box(0x363534,s*25,3.2,z,43,.35,1.6);
      for(let j=0;j<6;j++)box(j%2?stone:slate,s*(4.5-j*.21),1.28+j*1.19,z,5-j*.7,1.25,4.8-j*.67);
      if(detail)for(let i=1;i<7;i++)box(slate,s*i*7,2,z,1.3,3.2,1.7);
    }
  }
  for(const [x,z,w,d,n] of [[-17,-17,39,5,1],[-14,17,10,10,5],[26,28,9,9,3],
    [23,-34,10,10,3],[-29,35,15,10,1],[-29,-36,13,9,1],[26,0,13,7,1]]){
    box(stone,x,1.1,z,w+1,1.3,d+1);
    for(const s of sides)for(const t of sides)box(wood,x+s*(w/2-1),3.3,z+t*(d/2-1),.47,3.4,.47);
    box(wood,x,4+n,z,w*.43,n*2,d*.43);
    for(let i=0;i<n;i++)hipped(k,x,z,w-i*1.42,d-i*1.42,5+i*2.15,2.4,0x302e2a,{eave:wood});
    box(gold,x,5.9+n*2.15,z,.42,1.4,.42);
  }
}

function plant(k){
  const {box,shape,detail,beam}=k;
  const blue=0x3073a2;
  // Turbine hall and twin bank of boilers, west of the coal yard.
  box(0x9e9b92,0,.55,0,525,.8,217);
  box(white,0,17,0,69,34,211);
  pitched(k,0,0,215,73,34,6,blue,pi/2);
  for(const s of sides){
    const z=s*54;
    box(0x93acb8,71,32,z,61,64,83);
    box(blue,72,69,z,56,11,84);
    box(slate,110,18,z,32,36,50);
    box(white,174,14,z,35,28,43);
    shape(stack,white,145,106,z,20,212,20);
    for(let i=0;i<4;i++)shape(column,tile,145,205-i*15,z,13.6+i*.52,7.5,13.6+i*.52);
    shape(column,slate,145,212,z,11,.4,11);
    for(let i=-2;i<=2;i++){
      box(blue,-35,19,z+18*i,1,15,13);
      if(detail){
        box(white,40,35,z+18*i,1.4,70,1.4);
        for(let j=0;j<5;j++)beam(white,[39,12*j,z+18*i-8],[39,12*j+12,z+18*i+8],1);
      }
    }
    for(let j=0;j<4;j++){
      const x=-120-35*j;
      box(slate,x,9,z,25,18,50);
      for(let i=-2;i<=2;i++)box(white,x,21,z+i*9,19,6,3);
    }
    beam(slate,[114,32,z],[145,13,z],9);
    beam(blue,[-245,18,z],[0,34,z],4);
  }
}

function cape(k){
  const {shape,box,tree,detail}=k;
  // The islets are smaller than the map's island cutoff. The three largest
  // outcrops follow the holes in the OpenFreeMap ocean polygons.
  for(const [x,z,w,d,h] of [[-6,-14,132,158,32],[144,15,118,126,63],
    [195,106,68,58,27],[-203,191,177,204,56],[382,-94,141,88,37],[344,60,38,31,14]]){
    for(let j=0;j<7;j++){
      const a=j*2.4,u=x+Math.cos(a)*w*.18,v=z+Math.sin(a)*d*.18;
      const y=h*(.59+.26*Math.cos(3*a));
      shape(crag,j%2?0x706861:0x968a76,u,y*.44,v,w*.78,y*1.06,d*.79,a);
      shape(crag,j%2?0x547431:0x365929,u,y*.83,v,w*.54,y*.51,d*.55,a);
    }
  }
  box(wood,0,31,-4,15,1.4,14);
  for(const s of sides)for(const t of sides)box(wood,s*6,30,-4+t*5,.68,12,.68);
  hipped(k,0,-4,15,14,36,6,tile);
  if(detail)for(let i=0;i<18;i++){
    const a=i*.34;
    tree(47*Math.cos(a),-13+55*Math.sin(a),11+i%4);
  }
}

export const rows=[
  {group,id:'stasiunProbolinggo',name:'Stasiun Probolinggo',kind:'transit',h:15,parts:['peronPB'],draw:station,view:{zoom:77,bearing:15,pitch:21,scaled:false}},
  {group,id:'stasiunJember',name:'Stasiun Jember',kind:'transit',h:15,parts:['peronJR'],draw:station,view:{zoom:95,bearing:67,pitch:23,scaled:false}},
  {group,id:'unej',name:'Universitas Jember',alias:['Rektorat UNEJ'],kind:'campus',h:27,draw:campus,view:{zoom:184,bearing:264,pitch:21,scaled:false}},
  {group,id:'poten',name:'Pura Luhur Poten',alias:['Sanggar Agung Poten'],kind:'culture',h:18,draw:temple,view:{zoom:178,bearing:156,pitch:28,scaled:false}},
  {group,id:'pltuPaiton',name:'PLTU Paiton',kind:'landmark',h:213,draw:plant,view:{zoom:535,bearing:325,pitch:22,scaled:false}},
  {group,id:'papuma',name:'Tanjung Papuma',alias:['Pantai Papuma','Siti Hinggil'],kind:'park',h:66,pad:420,draw:cape,view:{zoom:694,bearing:25,pitch:32,scaled:false}}
];
export const stationSites={'ka:PB':'stasiunProbolinggo','ka:JR':'stasiunJember'};
