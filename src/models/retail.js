import * as THREE from 'three';

// Scheme, cladding, trim, illuminated entrance name and approach bearing.
export const designs = {
  'Plaza Bintaro Jaya':['arcade',0xf3d6ae,0xa74830,'BINTARO PLAZA',45],
  'Grand Galaxy Park':['garden',0xe8e3cd,0x568132,'GRAND GALAXY PARK',-85],
  'Pondok Indah Mall 1':['arcade',0xe2c19f,0x915347,'PONDOK INDAH 1',-85],
  'Pondok Indah Mall 2':['barrel',0xd5d8d7,0x26798c,'PONDOK INDAH 2',87],
  'Pondok Indah Mall 3':['ribbons',0xe5e2da,0x88704a,'PONDOK INDAH 3',42],
  'Gandaria City':['fins',0xc9b7a8,0x8c382e,'GANDARIA CITY',80],
  'Kota Kasablanka':['ribbons',0xf4e4cf,0xb4522d,'KOTA KASABLANKA',93],
  'Summarecon Mall Kelapa Gading':['arcade',0xe7cda5,0x93563b,'KELAPA GADING',-120],
  'PIK Avenue':['fins',0xd4d3cc,0x766044,'PIK AVENUE',-68],
  'QBig':['sheds',0x444953,0xc42a41,'QBIG BSD CITY',-110],
  'Summarecon Mall Serpong':['arcade',0xe6bc89,0x813d28,'SUMMARECON SERPONG',28],
  'Living World Alam Sutera':['garden',0xe6e1cd,0x39764d,'LIVING WORLD',-36],
  'Supermall Karawaci':['barrel',0xe6ceb5,0x574885,'SUPERMAL KARAWACI',148],
  'Bintaro Xchange Mall 1':['garden',0xe3dbcb,0x366b61,'BINTARO XCHANGE',45],
  'Bintaro Xchange Mall 2':['fins',0xcbb9a2,0x6f4733,'BXCHANGE 2',-40],
  'Summarecon Mall Bekasi':['garden',0xe6ccb0,0xa55b2c,'SUMMARECON BEKASI',-122],
  'Grand Metropolitan':['ribbons',0xd7d9dc,0x284969,'GRAND METROPOLITAN',-164],
  'Trans Studio Mall Cibubur':['studio',0xebdfcb,0x94353c,'TRANS STUDIO',-164],
  'Botani Square':['barrel',0xc8d2bd,0x3a674c,'BOTANI SQUARE',-75],
  'Cibinong City Mall 1':['ribbons',0xe7d8bb,0x884830,'CIBINONG CITY',-178],
  'Cibinong City Mall 2':['fins',0xd4cbc2,0x305964,'CCM 2',-154],
  'Pullman Ciawi Vimala Hills Resort':['villa',0xd9c5a8,0x604635,'PULLMAN CIAWI',50],
  'Sheraton Jakarta Soekarno-Hatta Airport':['terrace',0xf2e5d1,0x645347,'SHERATON',-44]
};
const white=0xf5f2e9,blue=0x45788b;
const arch=new THREE.CylinderGeometry(.5,.5,1,20,1,false,-Math.PI/2,Math.PI).rotateX(-Math.PI/2);
const roof=new THREE.ConeGeometry(.707,1,4).rotateY(Math.PI/4);
const sphere=new THREE.SphereGeometry(.5,24,10,0,Math.PI*2,0,Math.PI/2);
const shrub=new THREE.IcosahedronGeometry(.5,0);

export function signature(m,design,edge,h,r,detail,signPanel){
  const [type,,accent,title]=design;
  const {a,b,angle,length}=edge;
  const face=m.frame(a,b,angle), top=m.frame(0,0,angle);
  const w=Math.min(48,length*.88),s=Math.min(34,r*.84);
  const lift=type==='studio'?10:4;
  const y=h+lift/2;
  if(type==='arcade'||type==='villa'){
    m.shape(roof,accent,0,h+3.8,0,s*1.85,8,s*.95,angle);
    if(detail)for(let i=-3;i<=3;i++){
      face(white,w*i/7,h*.44,1.9,1,h*.88,2.2);
      face(accent,w*i/7,h*.86,2.2,w/7,1.3,4);
    }
  }else if(type==='garden'){
    top(0x77964b,0,h+.45,0,s*1.56,.9,s*1.24);
    top(0xcab698,0,h+1,0,s*1.6,.2,4);
    top(0xcab698,0,h+1.04,0,3,.2,s*1.24);
    if(detail)for(const side of [-1,1])for(let i=-3;i<=3;i++){
      const x=i*s*.21,z=side*s*.48;
      top(0x81573b,x,h+2,z,.4,3,.4);
      m.shape(shrub,i%2?0x38633e:0x508552,x*Math.cos(angle)+z*Math.sin(angle),h+4,z*Math.cos(angle)-x*Math.sin(angle),4,4,4);
    }
  }else if(type==='sheds'){
    for(let i=-2;i<=2;i++){
      top(white,0,h+.65,s*i*.27,s*1.4,1.1,s*.22);
      top(blue,0,h+1.28,s*i*.27,s*1.32,.2,s*.105);
      face(i%2?accent:white,w*i/5,h*.59,1.5,w*.18,h*.78,2.8);
    }
  }else if(type==='barrel'){
    m.shape(arch,blue,0,h,0,s,10,s*1.45,angle);
    if(detail)for(let i=-4;i<=4;i++)top(white,0,h+3.1,s*i*.16,s*.8,.35,.42);
  }else if(type==='studio'){
    top(0x663333,0,y,0,s*1.6,lift,s*1.1);
    m.shape(sphere,0xd1b16c,0,h+lift,0,s*.78,15,s*.78);
    for(const u of [-.65,.65])top(accent,s*u,h+7,0,4,14,4);
  }else if(type==='fins'){
    m.shape(sphere,blue,0,h,0,s*1.53,13,s*1.22,angle);
    if(detail)for(let i=-8;i<=8;i++)
      face(i%3?accent:white,i*w/17,h*.6,2,.7,h*.79,2.4);
  }else{
    const count=type==='terrace'?2:4;
    for(let i=0;i<count;i++){
      const width=s*(1.52-i*.18);
      top(i%2?white:blue,0,h+.52+i,0,width,1.1,width*.68);
    }
    for(let i=0;i<3;i++)face(i===1?accent:white,0,h*(.45+.18*i),1.3,w+2,.84,3+i);
  }
  if(!detail)return;
  // Recessed plant decks and screened ventilation banks at the two ends
  // of the roof. Keep both inside the inscribed circle of the footprint.
  for(const side of [-1,1]){
    const z=s*side*.88;
    top(0x767f80,0,h+.34,z,s*1.2,.6,s*.24);
    for(let i=-2;i<=2;i++){
      top(0xd2d5ce,i*s*.21,h+1,z,s*.18,1.3,s*.18);
      top(0x5f6969,i*s*.21,h+1.69,z,s*.13,.1,s*.12);
    }
  }
  const awning=Math.min(9,w*.25);
  face(blue,0,h*.42,1,w,h*.78,1.9);
  for(let i=-6;i<=6;i++)face(white,w*i/12,h*.42,2.05,.22,h*.79,.19);
  face(white,0,5.2,awning/2+2,w*1.1,.68,awning);
  face(accent,0,5.2,awning+2,w*1.1,.54,.17);
  for(const f of [-.44,.44])face(white,w*f,2.65,awning,.54,5.3,.54);
  face(accent,0,h-.6,2.5,w,4,2.1);
  if(typeof document!=='undefined'){
    const sign=signPanel(title,'#'+accent.toString(16).padStart(6,'0'),Math.min(26,w*.96),3.55);
    sign.position.set(a+Math.sin(angle)*3.61,h-.6,b+Math.cos(angle)*3.61);
    sign.rotation.y=angle;
    m.group.add(sign);
  }
}
