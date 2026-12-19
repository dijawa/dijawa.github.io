import * as THREE from 'three';
import { footprints } from './district-plans.js';

const wood=0x81452a,clay=0xab4732,slate=0x424545,cream=0xefd7a6,gold=0xf6b832;
const hip=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4);
const drum=new THREE.CylinderGeometry(.5,.5,1,28);
const orb=new THREE.SphereGeometry(.5,16,10);
const tent=new THREE.ConeGeometry(.5,1,12);
const pavilions=[
  ['Jambi',wood,'ridge'],['DKI Jakarta',0x406742,'tier'],['Lampung',clay,'ridge'],
  ['Nanggroe Aceh Darussalam',wood,'ridge'],['Kalimantan Barat',slate,'long'],
  ['Kepulauan Riau',0x486a4f,'tier'],['Sumatera Selatan',clay,'tier'],
  ['Sumatera Utara',slate,'saddle'],['Bengkulu',0x773f2f,'ridge'],
  ['Jawa Barat',0x6c5343,'ridge'],['Jawa Tengah',clay,'tier'],['Jawa Timur',clay,'tier'],
  ['Yogyakarta',0x654437,'tier'],['Kalimantan Tengah',wood,'long'],
  ['Sulawesi Utara',clay,'ridge'],['Maluku',wood,'long'],['Sulawesi Tengah',slate,'peak'],
  ['Sulawesi Tenggara',wood,'tier'],['Nusa Tenggara Barat',wood,'peak'],
  ['Kalimantan Timur',slate,'long'],['Sulawesi Selatan',0x8a3729,'saddle'],
  ['Nusa Tenggara Timur',0x574338,'peak'],['Kalimantan Selatan',wood,'ridge']
];
const museums=[
  ['Dunia Air Tawar','aquarium'],['Penerangan dan Informasi','antenna'],
  ['Keprajuritan Indonesia','fort'],['Pusaka','keris'],['Asmat','cone'],
  ['Batik Indonesia','batik'],['Fauna Indonesia Komodo dan Taman Reptil','komodo'],
  ['Perangko','tile'],['Minyak dan Gas Graha Widya Patra','derrick'],
  ['Listrik dan Energi Baru','pylon'],['Peragaan Ilmu Pengetahuan dan Teknologi','science'],
  ['Hakka Indonesia','round']
];

function pavilion(k,{w,d},h,color,type){
  if(type==='saddle'){
    for(let i=-12;i<=12;i++){
      const f=i/12,y=h+3+7*f*f;
      k.box(color,i*w/24,y,0,w/24+.1,1.5,d+2);
      for(const s of [-1,1])k.box(clay,i*w/24,y-.55,s*(d/2+1),w/24+.1,.54,.34);
    }
  }else if(type==='peak'){
    k.shape(hip,color,0,h+6,0,w+1,12,d+1);
  }else{
    const tiers=type==='tier'?3:1;
    for(let j=0;j<tiers;j++){
      const f=1-j*.26;
      k.shape(hip,color,0,h+3+j*3,0,w*f+2,6.4,d*f+2);
    }
    if(type!=='tier')k.box(color,0,h+5.7,0,w*.78,1,1.4);
    if(type==='long')for(const s of [-1,1])k.beam(gold,[s*w*.36,h+6,0],[s*w*.49,h+9,0],.32);
  }
  for(const side of [-1,1]){
    const z=side*d*.5;
    k.box(wood,0,h-.15,z,w+1,.45,.75);
    if(k.detail)for(let j=-5;j<=5;j++){
      k.box(wood,w*j/11,h/2,z,.38,h,.55);
      k.light(gold,w*j/11,h-.56,z+side*.33,.24,.36,.18);
    }
  }
}

function exhibit(k,p,h,type){
  const {w,d}=p;
  if(type==='komodo'){
    k.shape(orb,0x788264,0,h,0,54,19,35);
    k.shape(orb,0x718368,27,h+4,0,19,10,12);
    for(const s of [-1,1]){
      k.shape(orb,0x293126,30,h+6,s*5,1.6,1.8,1.6);
      for(const x of [-15,15])k.beam(0x778364,[x,h,10*s],[x-4,3,23*s],3);
    }
    k.beam(0x728266,[-23,h,0],[-41,3,11],3.6);
  }else if(type==='round'){
    k.shape(drum,0xc9a277,0,h,0,46,6,46);
    k.shape(drum,slate,0,h+3,0,48,1,48);
    k.shape(drum,0x806447,0,h+3.6,0,27,.3,27);
  }else if(type==='fort'){
    for(const a of [-1,1])for(const b of [-1,1]){
      k.shape(drum,0xab8960,a*w*.4,h*.61,b*d*.4,11,h*1.3,11);
      k.shape(tent,clay,a*w*.4,h*1.24+3,b*d*.4,13,7,13);
    }
  }else if(['antenna','derrick','pylon'].includes(type)){
    for(const a of [-1,1])for(const b of [-1,1])k.beam(slate,[a*6,h,b*6],[a,h+24,b],.47);
    for(let j=0;j<5;j++)k.box(type==='antenna'?clay:slate,0,h+4+j*4,0,14-j*2,.55,12-j*2);
    k.light(0xff4e31,0,h+25,0,.8,1,.8);
  }else if(type==='keris'){
    k.shape(hip,slate,0,h+4,0,w+1,8,d+1);
    for(let j=0;j<14;j++)k.box(gold,Math.sin(j),h+8+j,0,3-j*.15,1.3,.72);
  }else if(type==='cone'){
    for(let j=-1;j<=1;j++)k.shape(tent,wood,j*21,h+6,0,24,14,25);
  }else if(type==='science'||type==='aquarium'){
    k.shape(orb,0x497f93,0,h,0,w*.69,Math.min(d,19),d*.73);
  }else{
    k.shape(hip,clay,0,h+4,0,w,8,d);
    if(type==='batik')for(let i=-6;i<=6;i++)k.box(i%2?wood:cream,i*4,h+1,0,3.7,2,31);
  }
}

export function tmiiSites(building){
  for(const [name,color,type] of pavilions){
    const id='tm'+name.replace(/ /g,'');
    const [,z]=footprints[id];
    building('Jakarta',id,'Anjungan '+name+' · TMII','culture',name.toUpperCase(),cream,color,7,z<13312?0:Math.PI,
      {compact:true,secondary:true,extra:14,draw:(k,p,h)=>pavilion(k,p,h,color,type),camera:{zoom:87,pitch:37}});
  }
  for(const [name,type] of museums){
    const id='tm'+name.replace(/ /g,'');
    const short=name.split(' ').slice(0,2).join(' ');
    building('Jakarta',id,(type==='science'?'Pusat ':'Museum ')+name+' · TMII','culture',
      short.toUpperCase(),0xded3be,0x655143,10,Math.PI,{compact:true,extra:26,draw:(k,p,h)=>exhibit(k,p,h,type)});
  }
}
