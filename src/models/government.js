import * as THREE from 'three';
import { flag } from './street-life.js';
import { townHall } from './kawasan/bogor.js';

// These landmarks already have detailed geometry in the central Jakarta tiles.
export const governmentViews={
  bumn:['Gedung BP BUMN · Kementerian BUMN',-1061,54,136,197,26,45],
  parliament:['Gedung MPR DPR DPD RI · Nusantara Senayan',-3922,3218,266,51,32,21],
  mk:['Mahkamah Konstitusi · MK',-1447,-845,151,117,35,26],
  ma:['Mahkamah Agung · MA',-962,-1196,188,130,37,32],
  istanaMerdeka:['Istana Merdeka',-1216,-1220,145,15,36,10],
  balaiDKI:['Balai Kota DKI Jakarta',-723,9,210,175,39,26],
  kemenlu:['Kementerian Luar Negeri RI',-136,-747,214,25,46,19],
  kemenkeu:['Kementerian Keuangan RI',411,-1022,204,45,45,20],
  pusatOffice:['Kantor Wali Kota Jakarta Pusat',-1814,-875,214,26,40,22]
};

const white=0xf4f0e6,slate=0x374859,glass=0x356378,red=0xbd2634;
const hip=new THREE.ConeGeometry(.707,1,4).rotateY(Math.PI/4);

// The stepped roof follows the twelve vertices of the original office tile.
const danantaraRoof=[[-13,30],[2,20],[5,24],[17,10],[20,15],[32,1],
  [12,-29],[-4,-18],[-7,-24],[-18,-9],[-22,-14],[-32,1]];
function danantara(k){
  const {box,frame,text,detail}=k;
  const roof=new THREE.ShapeGeometry(new THREE.Shape(danantaraRoof.map(([x,z])=>new THREE.Vector2(x,-z))));
  roof.rotateX(-Math.PI/2);
  k.shape(roof,0xb9c1c6,0,103,0,1.055,1,1.055);
  roof.dispose();
  for(let i=0;i<danantaraRoof.length;i++){
    const [x,z]=danantaraRoof[i],[a,b]=danantaraRoof[(i+1)%danantaraRoof.length];
    const angle=Math.atan2(z-b,a-x),w=Math.hypot(a-x,b-z)*1.055;
    const u=(x+a)*.5275,v=(z+b)*.5275;
    const face=frame(u,v,angle);
    face(0x365567,0,58,0,w+.44,90,.7);
    face(0xc6b996,0,100.6,0,w+.8,5,1.13);
    for(let j=0;j<23;j++)face(0x8a9eaa,0,18+j*3.56,.41,w+.38,.58,.34);
    if(detail){
      const count=Math.ceil(w/3);
      for(let j=0;j<count;j++)face(0xd7d8ce,w*(j/count-.5),58,.54,.23,80,.27);
    }
    if(w>30){
      face(slate,0,98,.68,27,5.7,.45);
      text('DANANTARA INDONESIA',u+Math.sin(angle),98,v+Math.cos(angle),25,angle,'#25384b');
      face(red,0,95.4,1,26,.44,.18);
    }
  }
  box(0x85929a,0,105,0,22,4,15);
  for(const s of [-1,1])box(slate,7*s,107,0,5,.85,11);
}

// Skin the original tower in place. Its rounded outline crosses four
// compressed tile boundaries, so the facade must load independently of them.
const outline=[[-1,-17.8],[-10,-17.3],[-18.5,-16.3],[-27,-13.8],[-28.5,-9.3],[-29.5,-4.3],
  [-29.5,.7],[-28.5,5.7],[-27,10.7],[-25,15.2],[-17,16.7],[-9,17.7],[-.5,17.7],[8,17.2],
  [16.5,16.2],[24.5,14.2],[26.5,9.7],[28,4.7],[28.5,-.3],[28,-4.3],[27,-8.3],[25.5,-11.8],
  [23.5,-15.3],[15.5,-16.8],[7,-17.8]];
function kpk(k){
  const {box,frame,text,detail}=k;
  box(0xb0b4b7,3,12,1,72,24,45);
  box(slate,0,45,0,48,45,27);
  for(let i=0;i<outline.length;i++){
    const [x,z]=outline[i],[a,b]=outline[(i+1)%outline.length];
    const pane=frame((x+a)*.52,(z+b)*.52,Math.atan2(z-b,a-x));
    const w=Math.hypot(a-x,b-z)*1.04;
    pane(0x28495d,0,45.8,0,w+.32,44,.64);
    const centre=Math.abs(x+a)<19 && Math.abs(z+b)>26;
    for(let j=0;j<12;j++){
      const y=24.4+j*3.68;
      pane(centre?glass:j%3===2?red:white,0,y,.39,w+.19,j%3===2?1.55:.75,.34);
    }
    if(detail)for(let j=-1;j<=1;j++)pane(slate,j*w/3,46,.45,.13,43,.24);
    pane(white,0,68.3,.28,w+.25,1.4,.72);
  }
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      box(glass,3,3.6+j*4.4,1+s*22.56,70,2.74,.38);
      box(j%2?white:red,3,5.5+j*4.4,1+s*22.85,72,1.18,.47);
      box(j%2?red:slate,3+s*36,4+j*4.4,1,.6,1.57,44);
    }
    box(white,0,56,19.25*s,13,22,.86);
    text('KPK',0,61,s*19.76,12,s===1?0:Math.PI,'#bd2332');
  }
  box(white,0,68.4,0,50,.75,29);
  box(slate,4,70,0,20,3,10);
  box(white,-5,6,26,29,1,7);
  for(const x of [-17,7])box(slate,x,3,28,.55,6,.55);
  text('KOMISI PEMBERANTASAN KORUPSI',-5,9,24.23,24);
  flag(k,14,27,12);
}

// Building centres, orientation and dimensions from the regional block tiles.
const offices=[
  ['jakbar','Kantor Wali Kota Jakarta Barat',-10790.5,509,3.116,70,40,41],
  ['jaksel','Kantor Wali Kota Jakarta Selatan',-3033,7369.5,.993,100,76,59],
  ['jakut','Kantor Wali Kota Jakarta Utara',6303.5,-6734,1.588,68,47,55],
  ['jaktim','Kantor Wali Kota Jakarta Timur',12101,3623,1.571,104,51,30],
  ['tangerang','Pusat Pemerintahan · Balai Kota Tangerang',-21534,-1085.5,3.317,102,137,21],
  ['tangsel','Balai Kota Tangerang Selatan',-14059.5,15635.5,-1.741,45,39,28],
  ['bogor','Balai Kota Bogor',-4588.5,45752.5,-.356,45,30,8],
  ['depok','Balai Kota Depok',-1542,23476,1.191,61,40,30],
  ['bekasi','Balai Kota Bekasi',17722.5,6058,3.049,64,68,25],
  ['kejagung','Kejaksaan Agung RI',-4126,6603.5,1.571,89,48,80]
];
function office(k,id){
  const [,name,,,,w,d,h]=offices.find(row=>row[0]===id);
  const {box,building,shape,text}=k;
  const traditional=id==='tangerang',cap=traditional?0x8d4731:null;
  const accent=id==='bekasi'?0x287c65:id==='depok'?0x527e78:0xa17b47;
  const base=Math.min(13,h*.6);
  building(0,-d*.14,w*.94,d*.63,base,white,cap);
  if(id==='tangerang'||id==='bekasi'){
    for(const s of [-1,1])building(s*w*.39,d*.18,w*.17,d*.51,base,white,cap);
  }
  building(0,-d*.04,w*.59,d*.47,h,traditional?white:0xc7bca7,cap);
  if(!traditional){
    box(glass,0,h*.54,d*.211,w*.23,h*.93,1.6);
    for(const s of [-1,1])for(let j=0;j<4;j++)box(white,s*(.138+j*.044)*w,h*.53,d*.213,.85,h*.99,2.5);
    shape(hip,accent,0,h+2.5,-d*.04,w*.62,5,d*.51);
  }
  for(let i=-3;i<=3;i++)box(white,i*w*.053,base*.51,d*.3,.88,base,1.02);
  box(accent,0,base,d*.265,w*.42,1.13,d*.17);
  text(name.replace('Kantor Wali Kota','WALI KOTA').replace('Pusat Pemerintahan · ','').toUpperCase(),
    0,base+.3,d*.354,Math.min(w*.4,24),0,'#264554');
  flag(k,-w*.24,d*.37,Math.min(14,base+3));
  for(const s of [-1,1])for(let i=0;i<3;i++)k.tree(s*w*(.29+i*.077),d*.44,6+i);
}
export const governmentSites=[
  ['danantara','Wisma Danantara Indonesia · Plaza Mandiri',-2300,4853,0,36,34,110,danantara,'office'],
  ['kpk','Gedung Merah Putih KPK · Komisi Pemberantasan Korupsi',-476,2941,0,41,31,73,kpk,'office'],
  ...offices.map(([id,name,x,z,a,w,d,h])=>['office-'+id,name,x,z,a,w/2,d/2,h+9,k=>id==='bogor'?townHall(k):office(k,id),'office'])
];
