import * as THREE from 'three';

const silver=0xd7dddf,white=0xf2f0e6,glass=0x315468,red=0xa34d30;
const roof=new THREE.ConeGeometry(.7071,1,4).rotateY(Math.PI/4);
const barrel=new THREE.CylinderGeometry(.5,.5,1,24,1,false,0,Math.PI).rotateZ(Math.PI/2);
const round=new THREE.CylinderGeometry(.5,.5,1,16);
const body=new THREE.SphereGeometry(.5,16,8);

// The orientation comes from the timetable trace. Leave the central pair of
// through tracks clear of supports and put the ticket hall on the land side.
export const stations={
  'Bogor':['bogorRail',0x556e56,162,'heritage',1],
  'Depok Baru':['depokRail',0x247580,132,'gable',-1],
  'Tangerang':['tangerangRail',0xc07035,142,'heritage',-1],
  'Serpong':['serpongRail',0x446c90,148,'gable',1],
  'Rawa Buntu':['rawaRail',0x728952,156,'bridge',1],
  'Sudimara':['sudimaraRail',0xa56031,126,'gable',1],
  'Bekasi':['bekasiRail',0x316782,184,'bridge',-1],
  'Cikarang':['cikarangRail',0x436c9a,174,'vault',1],
  'Rangkasbitung':['rangkasRail',0x306278,188,'vault',-1],
  'Bandara Soekarno-Hatta':['airportRail',0x3e899d,152,'airport',1]
};
export function station({box,shape,building,text,detail},id){
  const [name,[,accent,length,style,side]]=Object.entries(stations).find(([,p])=>p[0]===id);
  const classic=style==='heritage',modern=style==='vault'||style==='bridge'||style==='airport';
  const width=modern?23:16;
  if(style==='airport')for(const s of [-1,1]){
    box(0x807e77,0,.87,s*2.05,185,1.2,3.8);
    for(const r of [-1,1])box(silver,0,1.5,s*2.05+r*.75,185,.15,.11);
  }
  for(const s of [-1,1]){
    box(0xaba49a,0,1.46,5.9*s,length,1.9,3.9);
    box(0xffc54a,0,2.48,4.18*s,length,.09,.26);
    box(silver,0,7.7,6*s,length,.55,5);
    if(detail)for(let i=-length/2+4;i<length/2;i+=8){
      box(white,i,5,7*s,.35,5.3,.38);
      box(accent,i,7.3,6*s,.36,.3,4.8);
      box(accent,i,2.84,6.5*s,2,.8,.61);
    }
  }
  if(style==='vault'||style==='airport'){
    shape(barrel,style==='airport'?silver:0x7294ab,0,8,0,length*.94,8,24);
    for(let i=-4;i<=4;i++)box(white,i*length*.095,8,0,.75,1,24);
    box(glass,0,12,0,length*.88,.52,3);
  }else if(style==='bridge'){
    building(0,0,48,27,6,silver,null,0,8);
    for(const s of [-1,1]){
      box(white,s*18,4.6,10*side,5,8,4);
      box(accent,0,13.1,s*13.7,49,.65,.4);
    }
  }else if(classic){
    shape(roof,red,0,10,0,length*.82,5,18);
    for(const x of [-28,28])shape(roof,red,x,13,0,17,6,18);
  }else{
    for(const s of [-1,1])shape(roof,accent,0,8.85,s*6,length,2.4,6);
  }
  const z=side*(width/2+6),wide=modern?64:classic?58:46;
  building(0,z,wide,11,modern?10:7,white,classic?red:null);
  box(accent,0,6,z+side*6,wide,2.8,1.1);
  box(white,0,4.3,z+side*8,wide*.72,.46,5);
  if(classic){
    building(0,z+side*2,14,13,11,white,red);
    shape(round,0x554343,0,10,z+side*8.8,3,.5,3,0);
  }
  text('STASIUN '+name.toUpperCase(),0,6,z+side*(classic?9:6.7),20,side<0?Math.PI:0);
}

function jet({box,shape,detail},x,z,i){
  const paint=[0x1c7697,0xac4136,0x2a4e87][i%3];
  shape(body,white,x,4.4,z,5.6,5.8,41);
  for(const s of [-1,1]){
    box(silver,x+s*10,4,z+1,21,.68,5,-s*.37);
    box(silver,x+s*4,6,z+15,10,.5,3,-s*.34);
    shape(body,paint,x+s*7,2.7,z-3,2.6,2.6,5);
    if(detail)for(let j=-6;j<=5;j++)box(glass,x+s*2.65,5,z+j*1.35,.24,.54,.55);
  }
  box(paint,x,8,z+15,.6,8,6);
  box(glass,x,5.6,z-17,3,.8,1.3);
}

export function terminal(k,id){
  const {box,shape,text,detail}=k;
  const modern=id==='terminal3', w=modern?1180:626;
  box(0x999d9d,0,.88,72,w+132,1.2,237);
  box(glass,0,10,0,w,19,modern?92:64);
  box(white,0,7,0,w+4,1,modern?98:71);
  if(modern){
    for(let i=0;i<30;i++){
      const x=(i-14.5)*39.5;
      box(silver,x,20,0,39.3,3,104);
      box(white,x+18,22,0,1.6,1,103);
      box(0x6c8b96,x,21.7,0,7,.55,72);
    }
  }else{
    for(let i=-5;i<=5;i++){
      shape(roof,red,i*56,24,0,58,11,77);
      shape(roof,0x82442f,i*56,29,0,30,7,34);
    }
    if(id==='terminal2'){
      for(let i=-1;i<=1;i++){
        const x=i*210;
        box(glass,x,14,-34,101,27,30);
        shape(roof,0x843727,x,31,-34,108,13,42);
        for(let j=-4;j<=4;j++)box(white,x+j*11,14,-49,1.4,24,1.5);
      }
    }
  }
  const gates=modern?16:9;
  for(let i=0;i<gates;i++){
    const x=((i+.5)/gates-.5)*w;
    box(silver,x,6.5,60,6,5,65);
    box(glass,x,7,63,6.3,2,58);
    if(!modern){
      shape(round,white,x,7,80,29,13,29);
      shape(roof,red,x,17,80,35,8,35);
    }
    if(detail){
      box(0xe9c95d,x,1.56,131,.6,.12,76);
      for(let j=-2;j<=2;j++)box(white,x+j*10,10,modern?-46:-32,1,20,2);
    }
    if(i%3!==1)jet(k,x,118,i);
  }
  text('TERMINAL '+id.slice(-1),0,14,modern?46.8:32.8,47);
}

export function runway({box,detail},id){
  const south=id==='southStrip';
  box(0x555d63,0,.78,0,3650,1,60);
  box(0x81878a,0,.71,146,3460,.91,32);
  box(0xf1c859,0,1.23,146,3440,.1,1);
  for(let i=-4;i<=4;i++){
    const join=(south ? i>=0 && i<=1 : i>=-1 && i<=4);
    const length=join ? (south ? 510 : i>0 ? 636 : 530) : 146;
    box(0x737a7c,i*410,.69,length/2,30,.81,length);
    box(0xf1c859,i*410,1.18,length/2,1,.08,length);
  }
  for(const s of [-1,1]){
    box(white,0,1.34,s*28,3640,.12,.75);
    if(detail)for(let i=0;i<10;i++)box(white,1785*s,1.35,(i-4.5)*4,27,.13,2);
  }
  for(let x=-1750;x<=1750;x+=50)box(white,x,1.35,0,25,.14,1.2);
}
