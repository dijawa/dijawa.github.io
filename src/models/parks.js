import * as THREE from 'three';
import { palm } from './ancol.js';

const white=0xfff3db, red=0xba392c, clay=0xb95631, gold=0xf5b333, blue=0x236487;
const slate=0x354755, timber=0x875237, leaf=0x508445, jade=0x246e68, tau=Math.PI*2;
const drum=new THREE.CylinderGeometry(.5,.5,1,20);
const cone=new THREE.ConeGeometry(.5,1,10);
const hip=new THREE.ConeGeometry(.7071,1,4).rotateY(Math.PI/4);
const ball=new THREE.SphereGeometry(.5,12,8);
const rock=new THREE.DodecahedronGeometry(.5);

function loop(k,x,z,w,d,color,h,r){
  const point=a=>[x+w*Math.cos(a),h,z+d*Math.sin(a)];
  const n=k.detail?32:16;
  for(let i=0;i<n;i++)k.beam(color,point(tau*i/n),point(tau*(i+1)/n),r);
}

// The traffic renderer supplies both road surfaces on this channel crossing.
export function islandBridge(k){
  const {box}=k;
  box(0x9a988f,0,.1,0,132,1.6,35);
  for(const side of [-1,1]){
    box(white,0,1.25,side*17.3,132,1.5,.66);
    for(let j=-2;j<=2;j++)box(0x88857a,j*24,-3,side*9,2.5,6,5);
    if(k.detail)for(let i=-30;i<=30;i++)box(slate,i*2,2.1,side*17.3,.15,.85,.16);
    box(jade,0,2.5,side*17.3,132,.22,.3);
  }
}

function cove(k){
  const {box,shape,building,text}=k;
  box(0xd9bf97,0,1,0,207,1.3,29);
  for(let i=-5;i<=5;i++){
    const x=i*18;
    building(x,-5,15,12,i%2?8:6,i%2?white:0xe6b781,i%3?clay:slate);
    palm(k,x+7,8,9+i%3);
    if(k.detail)for(let j=-1;j<=1;j++)shape(cone,i%2?clay:white,x+4*j,3.9,5,4,2,4);
  }
  // Arched pedestrian bridge and a stepped waterfront stage.
  for(let i=-18;i<=18;i++){
    const t=i/18,y=2+4*(1-t*t),x=i*2;
    box(white,x,y,19,2.1,.85,6);
    for(const s of [-1,1]){
      box(white,x,y+.8,19+s*3,.38,1.6,.38);
      box(red,x,y+1.65,19+s*3,2.12,.2,.45);
    }
  }
  for(let i=0;i<4;i++)shape(drum,i%2?white:0xcb9970,-64,1+i*.5,16,25-i*3,.9,23-i*3);
  box(0xa48063,0,-2,-1,206,5,29);
  for(let i=-6;i<=6;i++)box(timber,i*16,-1,14,1,8,1);
  for(const side of [-1,1]){
    box(0xd9bf97,side*36,1,18,8,1.5,10);
    for(const x of [12,28])box(timber,side*x,-.7,19,1.6,8,5);
  }
  shape(drum,timber,-64,-2,16,23,6,21);
  text('COVE AT BATAVIA',0,8,1.3,16);
}

function chinatown(k){
  const {box,building,shape,text}=k;
  box(0xccbca2,0,.8,0,137,1,55);
  for(const side of [-1,1])for(let j=-3;j<=3;j++){
    const x=j*18,z=side*17;
    building(x,z,17,16,7+j%2,j%2?0xecce9e:white,slate);
    box(red,x,5,z-side*8.2,17,.65,.8);
    for(const a of [-6,6]){
      box(red,x+a,4,z-side*8.6,.67,7,.67);
      shape(ball,red,x+a,5.9,z-side*9.6,1.55,1.9,1.55);
    }
  }
  for(const x of [-60,60]){
    for(const z of [-7,7])box(red,x,6,z,1.8,12,1.8);
    box(gold,x,10,0,3,1.5,20);
    for(let j=0;j<2;j++)shape(hip,jade,x,12+j*3,0,8-j,4,25-j*8);
  }
  text('PANTJORAN',60+1.6,9.8,0,13,Math.PI/2,'#9a251d');
}

function beach(k,id){
  const {box,shape,text,building,detail}=k;
  const end=id==='landsEnd';
  for(let i=-6;i<=6;i++){
    const x=i*22,z=-15+Math.cos(i*1.6)*4;
    if(i!==0){
      const color=end?(i%2?blue:0x6996ab):[0xbc744d,0xe3ab6c,0x538784][(i+6)%3];
      const h=6+Math.abs(i%3)*1.6;
      building(x,z,17,15,h,i%2?white:0xe9c99c,color);
      if(i%3===0)shape(hip,color,x,h+5,z,13,6,12);
      box(0xdab184,x,1.1,z+11,20,1.3,8);
      for(const side of [-1,1]){
        box(white,x+side*7,3,z+13,.4,4,.4);
        shape(cone,white,x+side*4,4,z+11,5,1.8,5);
      }
    }
    palm(k,x+8,z+13,10+i%3);
    if(i===0)continue;
    if(!end){
      palm(k,x-5,25,11);
      box(0xd6ae71,x,1.1,10,21,1,11);
      for(let t=-1;t<=1;t++){
        shape(drum,white,x+t*6,2.4,10,2.1,1.4,2.1);
        shape(cone,i%2?0xf59259:0x35949c,x+t*6,4.2,10,4.6,2,4.6);
      }
    }
    for(let j=0;j<(detail?3:1);j++){
      const u=x+j*6-6,v=(end?25:46)+5*Math.sin(i)+j%2*6;
      shape(drum,timber,u,2,v,.22,3,.22);
      shape(cone,end?blue:(j%2?0xec8d64:0xf0cf86),u,4,v,4.8,2.3,4.8);
      if(detail)for(const side of [-1,1])box(white,u+side*1.3,1,v+2,1,.55,2.6);
    }
  }
  if(end){
    // Tapered white and blue lighthouse beside the long pier.
    for(let i=0;i<7;i++)shape(drum,i%2?blue:white,11,3+i*4,6,13-i,4.15,13-i);
    shape(drum,blue,11,29,6,11,1.2,11);
    shape(drum,0xffcf59,11,32,6,6,5,6);
    shape(cone,blue,11,36,6,10,5,10);
    for(let i=0;i<8;i++)box(white,11+3*Math.cos(tau*i/8),32,6+3*Math.sin(tau*i/8),.45,5,.45);
    text("LAND'S END",-13,5,2,19,0,'#226187');
  }else{
    for(const x of [-10,10])box(timber,x,5,4,.9,10,.9);
    box(0xec7957,0,9,4,25,4,1);
    text('ALOHA',0,9,4.6,19,0,'#e15d39');
    for(let i=-2;i<=2;i++){
      shape(ball,[gold,blue,red,0xf99b76,jade][i+2],i*1.8,3,10,1.5,5.6,.57);
    }
  }
}

function mangrove(k){
  const {box,tree,shape}=k;
  for(let i=-4;i<=4;i++){
    const x=i*16,z=9*Math.sin(i*.75);
    if(i<4){
      const dz=9*Math.sin((i+1)*.75)-z;
      const section=k.frame(x+8,z+dz/2,-Math.atan2(dz,16));
      const length=Math.hypot(16,dz)+.9;
      section(timber,0,1.9,0,length,.8,4);
      for(const side of [-1,1])section(0xbd8955,0,3.3,side*1.8,length,.3,.3);
    }
    for(const s of [-1,1]){
      box(timber,x+s*6,1.6,z,1,4,1);
      tree(x+s*4,z+8*s,10+i%3);
    }
    if(i%2)continue;
    box(timber,x,2,z-11,13,.5,18);
    box(0xd1a367,x,4.5,z-13,9,5,9);
    shape(hip,0x775036,x,10,z-13,14,8,14);
    box(slate,x,4,z-8.4,4,4,.4);
  }
}

function castle(k){
  const {shape,box,building,text}=k;
  const pink=0xe5979f,roof=0xb62b3b;
  building(0,-6,46,21,14,pink,roof);
  for(const x of [-23,23])building(x,6,11,24,10,0xe8afa8,roof);
  for(const [x,z,h,w] of [[0,-8,29,16],[-14,-11,22,9],[14,-11,22,9],[-24,16,15,11],[24,16,15,11],[0,10,16,14]]){
    shape(drum,pink,x,h/2,z,w,h,w);
    shape(drum,white,x,h-1,z,w+1.5,2,w+1.5);
    shape(cone,roof,x,h+w*.56,z,w+2,w*1.18,w+2);
    shape(ball,gold,x,h+w*1.15,z,1.7,1.7,1.7);
    for(let j=0;j<8;j++)k.frame(x,z,j*tau/8)(slate,0,h-5,w/2,1.65,4,.4);
  }
  box(white,0,4,16,13,8,2);
  box(0x793b42,0,3,17.1,7,6,.2);
  text('ISTANA ANAK',0,8.4,17.3,13,0,'#962741');
}

function pavilions(k,id){
  const {box,shape,building,text}=k;
  if(id==='tuguApi'){
    shape(drum,0xdec8ac,0,1,0,43,1,43);
    shape(drum,0x438ea6,0,1.6,0,38,.45,38);
    for(let j=0;j<5;j++)k.frame(0,0,tau*j/5)(white,0,9,2,3,17,3);
    for(let j=0;j<5;j++)shape(cone,gold,2*Math.sin(tau*j/5),22,2*Math.cos(tau*j/5),4,10+j,4);
  }else if(id==='sasono'){
    for(let i=-1;i<=1;i++){
      const x=i*50;
      building(x,0,49,53,i?10:14,white,clay);
      for(let j=0;j<3;j++)shape(hip,clay,x,15+j*5,0,47-j*13,10,51-j*13);
    }
    text('SASONO UTOMO',-48,10,27,26);
  }else if(id==='sumbar'){
    building(0,0,40,15,8,0xb86734,null);
    for(let j=-20;j<=20;j++){
      const h=11+10*(Math.abs(j)/20)**3;
      box(slate,j,h,0,1.15,2,18);
      box(gold,j,h,9,.98,.4,.48);
    }
    for(const x of [-17,17,-8,8])shape(cone,slate,x,17,0,7,13,16);
    text('SUMATERA BARAT',0,7,7.9,17,0,'#9d382c');
  }else{
    const bali=id==='bali';
    building(0,0,bali?22:48,bali?19:30,bali?6:13,clay,slate);
    for(const side of [-1,1]){
      const x=side*(bali?17:22),z=bali?8:14;
      box(clay,x,4,z,7,8,7);
      for(let i=0;i<(bali?7:4);i++){
        const w=12-i*1.2;
        shape(hip,slate,x,9+i*2.4,z,w,4,w);
      }
    }
    if(!bali){
      for(let j=0;j<3;j++)shape(hip,slate,0,18+4*j,0,40-j*10,8,24-j*6);
      text('MUSEUM INDONESIA',0,10,15.6,26);
    }
  }
}

// Open ribs let the canopy, footpaths and birds remain visible from above.
function aviary(k,x,z,w,d,h){
  const {beam,shape,detail}=k;
  const ribs=detail?12:6, steps=detail?7:4;
  for(let i=0;i<ribs;i++){
    const a=tau*i/ribs;
    const at=t=>[x+w*Math.cos(a)*Math.cos(t),1+h*Math.sin(t),z+d*Math.sin(a)*Math.cos(t)];
    for(let j=0;j<steps;j++)beam(j%3===0?jade:slate,at(j*1.57/steps),at((j+1)*1.57/steps),.19);
    if(i%2===0)k.tree(x+w*.58*Math.cos(a),z+d*.58*Math.sin(a),h*.49);
  }
  loop(k,x,z,w,d,jade,1,.54);
  loop(k,x,z,.8*w,.8*d,slate,h*.6+1,.17);
  if(detail)for(let i=0;i<14;i++){
    const a=x+.62*w*Math.cos(i*4),b=z+.6*d*Math.sin(i*3),y=5+(i%5);
    shape(ball,[red,gold,blue][i%3],a,y,b,.72,.8,1.55);
    for(const side of [-1,1])beam([blue,red,leaf][i%3],[a,y,b],[a+side*1.2,y+.4,b-.32],.19);
    shape(ball,gold,a,y+.24,b+.83,.43,.37,.47);
  }
}

function birdPark(k,id){
  if(id==='birdsTMII'){
    for(let i=-1;i<=1;i++)aviary(k,54*i,9*Math.cos(i*3),25,24,30);
    return;
  }
  const {building,box,text}=k;
  // Coordinates relative to the centre of the lake at Pondok Ranji.
  building(6,-94,29,17,6,0xdba561,jade);
  text('AVIARY PARK',6,6,-85,21,0,'#21614c');
  aviary(k,-39,15,19,31,25);
  aviary(k,-47,69,15,17,16);
  for(let i=0;i<4;i++){
    const x=35-i*1.25,z=-7+i*24;
    building(x,z,19,14,5,0xdda568,i%2?timber:jade,1.5);
    box(timber,x-9,1.5,z,5,1,21);
    palm(k,x+5,z+10,9);
  }
  const deck=k.frame(5.75,-33.5,-.594);
  deck(0xb07a4a,0,1.6,0,38,1,3.5);
  for(const side of [-1,1]){
    deck(timber,0,3,side*1.6,38,.21,.21);
    for(let i=-6;i<=6;i++)deck(timber,i*3,1.65,side*1.6,.25,3,.25);
  }
  for(let i=0;i<6;i++)palm(k,-24+i*9,-76,10+i%3);
  for(let i=0;i<15;i++){
    const z=-22+7*i;
    k.tree(48+4*Math.cos(i*7),z,8+i%5);
    if(z<43)k.tree(-60+2*Math.sin(i),z,10+i%4);
  }
}

function zoo(k,id){
  const {shape,box,beam,tree,building,text}=k;
  if(id==='schmutzer'){
    // The primate trail runs around the mapped pond.
    loop(k,0,0,49,55,timber,2,1.85);
    for(let i=0;i<18;i++){
      const a=tau*i/18,x=49*Math.cos(a),z=55*Math.sin(a);
      box(timber,x,1.7,z,.65,3.4,.65);
      tree(x*1.21,z*1.15,10+i%6);
      if(i%4===0)shape(rock,0x766958,x*.76,3.5,z*.69,12,7,10);
    }
    building(-6,-55,32,13,7,0xc69d68,0x65442b);
    text('SCHMUTZER',-6,6,-48.2,23,0,'#396041');
    for(let j=0;j<12;j++)tree(-22+4*j,-31+j%3*5,9+j%4);
    for(let j=0;j<6;j++){
      const x=-25+9*j;
      box(timber,x,6,33,.77,11,.77);
      if(j<5)beam(0x774a29,[x,10,33],[x+9,8,33],.18);
      if(j%2===0){
        shape(ball,0x573c2e,x,6,34,2.1,3.4,1.8);
        shape(ball,0xb95732,x,7.6,34,1.6,1.7,1.7);
        for(const s of [-1,1])beam(0xa84422,[x+s,6.7,34],[x+s*1.4,9,33],.39);
      }
    }
  }else if(id==='pelikan'){
    // Two islands occupy the middle of this moat. Leave the mapped banks visible.
    for(let i=0;i<15;i++){
      const x=13*Math.cos(i*2.3),z=17*Math.sin(i*4);
      shape(ball,white,x,1.5,z,1.3,1.1,2.4);
      beam(white,[x,1.6,z+.55],[x,2.65,z+.6],.24);
      shape(ball,gold,x,2.55,z+1.27,.45,.45,1.48);
    }
    for(let i=0;i<14;i++)tree(36*Math.cos(tau*i/14),44*Math.sin(tau*i/14),9+i%4);
    for(let i=0;i<7;i++)tree(6*Math.cos(i),15*Math.sin(i),5+i%4);
  }else{
    for(const x of [-28,28]){
      building(x,0,19,12,5,0xe0c895,jade);
      for(const s of [-1,1])palm(k,x+10*s,-8,10);
    }
    for(const x of [-17,17])box(0x845330,x,6,0,3,12,4);
    box(jade,0,11,0,38,4,4);
    text('TAMAN MARGASATWA RAGUNAN',0,11,2.1,33,0,'#265838');
    for(let j=-2;j<=2;j++)box(white,5*j,2,0,2,3.5,3.6);
  }
}

function farm(k){
  const {building,box,beam,shape,tree,text}=k;

  for(let i=-3;i<=3;i++){
    box(i%2?0x6f9b39:0x92b536,-52,1.1,i*7,43,.6,6.25);
    if(k.detail)for(let j=-4;j<=4;j++){
      const x=-52+j*4;
      box(leaf,x,2,i*7,.24,1.7,.24);
      shape(ball,gold,x,2.95,i*7,1.5,1.5,.7);
    }
  }
  for(const z of [-35,35])box(0xe6c898,0,1,z,160,.37,4);
  for(const x of [-78,-26,27,78])box(0xe6c898,x,1,0,4,.4,69);
  building(-53,-46,21,12,6,red,0x574943);
  text('THE FARM',-53,5,-39.7,14,0,'#aa3c31');
  for(let i=0;i<3;i++){
    const x=36+i*14;
    for(let j=0;j<3;j++){
      const z=-20+j*16;
      box(timber,x,5,z,.8,9,.8);
      box(0xbd7945,x,6,z,4,1,4);
      if(i<2)beam(timber,[x,6,z],[x+14,6,z],.4);
      if(j<2)beam(timber,[x,6,z],[x,6,z+16],.52);
      if(i===1)shape(cone,red,x,11,z,8,6,8);
    }
  }
  for(let j=0;j<5;j++)box([blue,red,gold,jade,clay][j],70,3+j*1.4,22,6,1.4,12);
  loop(k,0,0,21,28,timber,2,.46);
  for(let i=0;i<7;i++){
    const x=12*Math.sin(i*3),z=15*Math.cos(i*4),coat=i%2?white:0xc4844e;
    shape(ball,coat,x,2.6,z,2,2,3.6);
    shape(ball,coat,x,4,z+1.3,1.2,3.6,1.2);
    shape(ball,coat,x,5.6,z+1.6,1.4,1.3,1.7);
    for(const a of [-.58,.58])for(const b of [-1,1])box(coat,x+a,1.7,z+b,.4,1.9,.42);
  }
  for(let i=-5;i<=5;i++)for(const s of [-1,1]){
    if(s<0 ? i===-3 || i===-4 : i>=-1 && i<=2)continue;
    tree(i*15,s*48,8+i%3);
    tree(i*15-5,s*44,6+i%2);
  }
  building(6,49,41,11,6,0xdfb880,slate);
  text('SCIENTIA SQUARE PARK',6,5,55,29,0,'#477636');
}

function garden(k,id){
  const {box,shape,building,text}=k;
  if(id==='lawang'){
    for(let i=0;i<3;i++)box(0xc9c5b6,0,.6+i*.3,0,59-i, .38,8-i*1.4);
    for(let i=0;i<10;i++){
      const x=(i-4.5)*6;
      box(white,x,2,0,2.7,2,2.7);
      shape(drum,white,x,6,0,1.7,7,1.7);
      box(white,x,9.7,0,2.9,1,2.9);
    }
    box(white,0,11,0,57,2.3,3);
    box(0xe9dcbc,0,12.4,0,58,.55,3.5);
    text('LAWANG SALAPAN',0,11,1.54,14,0,'#867c69');
  }else{
    for(let i=-1;i<=1;i++){
      const x=i*18;
      building(x,0,16,31,6,white,null);
      shape(hip,0x699e9c,x,9,0,17,6,32);
      for(let j=-5;j<=5;j++)box(white,x+j*1.42,3.5,15.7,.31,6,.4);
    }
    text('GRIYA ANGGREK',0,5,16.1,14,0,'#476f56');
    for(let i=-6;i<=6;i++)for(let j=0;j<3;j++)shape(ball,[0xe07baf,0xf6bd54,0xb884d2][j],i*4,1.6,21+j*3,3.4,2,2.8);
  }
}

// Same local frame as the other landmarks. Camera-only overviews must not
// clear any surrounding buildings, particularly around the two large lakes.
export const parkViews={
  pik1:['PIK 1 · Pantai Indah Kapuk & Golf Island',-10230,-10145,640,-43,54,3],
  pik2:['PIK 2 · Pantai Pasir Putih',-13430,-12720,1300,105,49,1],
  tmii:['Taman Mini Indonesia Indah · TMII',6800,13365,1180,5,57,2],
  nusantara:['Danau Archipelago · Miniatur Nusantara',6800,13312,422,4,67,1],
  ragunan:['Taman Margasatwa Ragunan',-1480,14420,1090,58,55,2],
  botanical:['Kebun Raya Bogor',-3954,46109,1090,22,58,1]
};

export const parkSites=[
  ['cove','Cove at Batavia · PIK 1',-10303,-10352,-2.20,105,30,18,cove],
  ['pantjoran','Pantjoran Chinatown · PIK 1',-10189,-10143,-.73,69,29,18,chinatown],
  ['mangrove','Taman Wisata Alam Mangrove Angke Kapuk',-11079,-8435,.44,75,30,17,mangrove],
  ['aloha','Aloha · PIK 2',-13289,-12112,2.05,149,63,18,beach],
  ['landsEnd',"Land’s End · PIK 2",-13593,-13303,1.76,149,33,39,beach],
  ['istanaAnak','Istana Anak Indonesia · TMII',7206,13356,-1.57,31,27,49,castle],
  ['tuguApi','Tugu Api Pancasila · TMII',6055,13362,0,22,22,31,pavilions],
  ['sasono','Sasono Utomo · TMII',6181,13363,0,75,28,31,pavilions],
  ['museumIndonesia','Museum Indonesia · TMII',6226,13233,0,30,22,31,pavilions],
  ['sumbar','Anjungan Sumatera Barat · TMII',6557,13156,0,24,12,24,pavilions],
  ['bali','Anjungan Bali · TMII',6891,13506,Math.PI,25,16,26,pavilions],
  ['birdsTMII','Taman Burung · TMII',7513,13145,0,81,35,33,birdPark],
  ['schmutzer','Pusat Primata Schmutzer · Ragunan',-1586,14655,0,65,70,22,zoo],
  ['pelikan','Danau Pelikan · Ragunan',-1467,14176,0,43,50,14,zoo],
  ['ragunanGate','Gerbang Utara Ragunan',-1651,13841,Math.PI,43,15,15,zoo],
  ['scientia','Scientia Square Park · Serpong',-24348,8404,-.31,88,57,17,farm],
  ['aviary','Aviary Park Indonesia · Bintaro',-10509,10550,0,65,106,28,birdPark],
  ['lawang','Lawang Salapan · Bogor',-3366,46435,.65,30,5,14,garden],
  ['anggrek','Griya Anggrek · Kebun Raya Bogor',-3529,45790,0,29,29,15,garden]
];
