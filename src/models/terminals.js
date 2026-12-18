import * as THREE from 'three';

const silver=0xd7dddf,white=0xf2f0e6,glass=0x315468,red=0xa34d30;
const roof=new THREE.ConeGeometry(.7071,1,4).rotateY(Math.PI/4);
const barrel=new THREE.CylinderGeometry(.5,.5,1,24,1,false,0,Math.PI).rotateZ(Math.PI/2);
const round=new THREE.CylinderGeometry(.5,.5,1,16);
const body=new THREE.SphereGeometry(.5,16,8);

// The orientation comes from the timetable trace. Leave the central pair of
// through tracks clear of supports and put the ticket hall on the land side.
export const stations={
  'Jurangmangu':['jurangmanguRail',0x338672,152,'bridge',-1],
  'Pondok Ranji':['ranjiRail',0xb85634,142,'gable',1],
  'Cisauk':['cisaukRail',0x45869e,168,'bridge',1],
  'Manggarai':['manggaraiRail',0x355672,192,'hub',1],
  'Tanah Abang':['abangRail',0x397975,176,'hub',-1],
  'Jatinegara':['jatinegaraRail',0xa94a2d,180,'vault',1],
  'Universitas Indonesia':['uiRail',0xbf8325,156,'gable',1],
  'Pondok Cina':['cinaRail',0x466790,150,'bridge',-1],
  'Citayam':['citayamRail',0x338477,144,'gable',1],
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
  const classic=style==='heritage',modern=['vault','bridge','airport','hub'].includes(style);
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
  // The two carriageways of the Tanah Abang flyover pass diagonally above
  // the centre of the platforms. Keep the upper hall entirely to one side.
  if(id==='abangRail'){
    building(-19,0,24,21,5.8,white,null,0,8.2);
    for(const s of [-1,1]){
      box(accent,-19,13.6,s*10.8,24,.8,.6);
      for(const x of [-29,-9])box(silver,x,4.4,s*9,1.4,8,1.4);
    }
    shape(roof,accent,-19,15.5,0,25,3,23);
    building(-19,-17,24,11,10,white,null);
    box(accent,-19,6,-23,24,2.8,1.1);
    box(white,-19,4.3,-25,22,.46,5);
    text('STASIUN TANAH ABANG',-19,6,-23.7,19,Math.PI);
    return;
  }
  if(style==='hub'){
    const span=length*.76;
    building(0,0,span,22,6,white,null,0,8.3);
    for(const s of [-1,1]){
      box(accent,0,13.9,s*11.5,span,.8,.6);
      for(let x=-60;x<=60;x+=15)box(silver,x,4.4,s*9.6,1.4,8,1.4);
    }
    for(const s of [-1,1]){
      box(0x948c80,0,14.9,s*3,length,.8,4);
      for(const d of [-.75,.75])box(silver,0,15.4,s*3+d,length,.16,.16);
      box(white,0,15.25,s*7,length,1.8,4);
      for(let x=-84;x<=84;x+=14)box(accent,x,18,s*8,.6,5,.6);
    }
    shape(barrel,silver,0,20,0,length,5,20);
  }else if(style==='vault'||style==='airport'){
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
  if(style==='bridge' && ['cisaukRail','jurangmanguRail','cinaRail'].includes(id)){
    const end=id==='cisaukRail'?54:39;
    box(glass,0,10,-side*end/2,6,3.8,end);
    box(accent,0,12,-side*end/2,7,.45,end);
    building(0,-side*end,9,8,12,silver,null);
    for(let i=15;i<end;i+=7){
      box(white,0,4.2,-side*i,1,8,1.4);
      for(const s of [-1,1])box(white,s*3,10,-side*i,.25,4,.25);
    }
  }
  if(id==='uiRail'||id==='ranjiRail'||id==='citayamRail'||id==='jatinegaraRail'){
    const count=id==='uiRail'?3:id==='ranjiRail'?2:1;
    for(let i=0;i<count;i++)shape(roof,id==='uiRail'?red:accent,(i-(count-1)/2)*16,modern?13:10,z,18,6,14);
  }
  if(classic){
    building(0,z+side*2,14,13,11,white,red);
    shape(round,0x554343,0,10,z+side*8.8,3,.5,3,0);
  }
  text('STASIUN '+name.toUpperCase(),0,6,z+side*(classic?9:6.7),20,side<0?Math.PI:0);
}

export function depot({box,beam,building,text,detail}){
  box(0x8c8b80,0,.83,0,362,1.52,70);
  building(-90,25,57,12,7,white,red);
  text('DEPO KRL DEPOK',-90,6,31.35,17);
  for(let i=-3;i<=3;i++){
    const z=i*5.4;
    box(0x645d55,0,1.7,z,272,.3,3.8);
    for(const d of [-.75,.75]){
      box(silver,0,1.93,z+d,272,.18,.15);
      for(const s of [-1,1])beam(silver,[136*s,1.93,z+d],[180*s,1.93,d],.1);
    }
    if(i===0||i===2)continue;
    for(let j=0;j<8;j++){
      const x=-43+j*20.4+(i%2?23:0);
      box(silver,x,3.72,z,20,3.5,3.1);
      box(0x596675,x,5.52,z,13,.48,1.96);
      box(i<0?0xb93529:0x287784,x,2.84,z,20,.48,3.17);
      box(glass,x,4.15,z,20.06,1.14,3.14);
      if(detail)for(let k=-8;k<=8;k+=4)box(white,x+k,3.9,z,.45,2.8,3.19);
      if(j===0||j===7)box(0xc34230,x+(j?10:-10),3,z,.23,1.5,3.15);
    }
  }
  for(let i=-1;i<=1;i++){
    const z=i*11;
    for(const s of [-1,1])box(white,-95,5.5,z+5.45*s,77,8.8,.35);
    box(0x598496,-95,10,z,79,.7,11);
    box(silver,-95,10.45,z,71,.3,1.8);
  }
}

function airfoil(points,depth){
  const outline=new THREE.Shape(points.map(([x,y])=>new THREE.Vector2(x,y)));
  return new THREE.ExtrudeGeometry(outline,{depth,bevelEnabled:false}).translate(0,0,-depth/2);
}
const wings=airfoil([[-19,7],[-19,5],[-2,-4],[2,-4],[19,5],[19,7],[0,4]],.55).rotateX(Math.PI/2);
const tail=airfoil([[9,5],[16,13],[18,13],[18,5]],.53).rotateY(-Math.PI/2);
const intake=new THREE.CylinderGeometry(1,1,.25,12).rotateX(Math.PI/2);

export function jet({box,shape,detail},x,z,i){
  const paint=[0x1c7697,0xac4136,0x2a4e87][i%3];
  shape(body,white,x,4.4,z,5.6,5.8,41);
  shape(wings,silver,x,4,z,1,1,1);
  shape(wings,silver,x,6,z+14,.42,.62,.51);
  shape(tail,paint,x,0,z,1,1,1);
  for(const s of [-1,1]){
    box(paint,x+s*19,4.64,z+6,.24,1.8,2);
    shape(body,paint,x+s*7,2.94,z-2,2.9,2.9,5.5);
    shape(intake,glass,x+s*7,2.94,z-4,1,1,1);
    if(detail)for(let j=-10;j<=9;j++){
      const offset=2.8*Math.sqrt(.95-(j/20.5)**2);
      box(glass,x+s*offset,5,z+j,.24,.54,.49);
    }
  }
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
