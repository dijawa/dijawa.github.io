import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { parking } from './neighborhoods.js';

const pi=Math.PI,cream=0xf6f3e8,steel=0x3a4c53,wood=0x86502e,gold=0xffc46e;
const disk=new THREE.CylinderGeometry(.5,.5,1,32);
const roof=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
const parasol=new THREE.ConeGeometry(.5,1,8);
const bush=new THREE.IcosahedronGeometry(.5,1);

function table(k,x,z,base,shade){
  k.box(wood,x,base+.46,z,.18,.9,.18);
  k.box(0xd8b486,x,base+.93,z,1.7,.12,.92);
  for(const s of [-1,1])k.box(0x754831,x,base+.26,z+s*.87,1.58,.52,.36);
  if(shade){
    k.box(steel,x,base+1.6,z,.08,3,.08);
    k.shape(parasol,shade,x,base+3.12,z,3.5,.95,3.5);
  }
}

function path(k,points,width,y=.47,color=0xd9c7ac,rail=false){
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[u,v]=points[i],d=Math.hypot(u-x,v-z);
    const angle=Math.atan2(z-v,u-x),line=k.frame(x,z,angle);
    line(color,d/2,y-.17,0,d+.24,.34,width);
    if(!k.detail||!rail)continue;
    for(const side of [-1,1]){
      line(wood,d/2,y+1,side*width*.48,d,.11,.13);
      for(let j=0;j<d;j+=3.5)line(steel,j,y+.52,side*width*.48,.1,1.04,.1);
      k.frame(x,z,angle,true)(gold,d/2,y-.1,side*width*.5,d,.14,.1);
    }
  }
}

// The great fabric canopy over the court: a tall point with a scalloped hem.
const canopy=(()=>{
  const pos=[],n=16,m=5,at=(i,j)=>{
    const a=i/n*2*pi,t=j/m,r=t*(i%2?.86:1);
    return [r*.5*Math.cos(a),(1-t)**2.1+(j===m&&i%2?.07:0),r*.5*Math.sin(a)];
  };
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);
    pos.push(...a,...b,...c,...a,...c,...d,...a,...c,...b,...a,...d,...c);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  return geo;
})();
function tent(k,x,z,r,h){
  k.shape(canopy,0xf0e9da,x,6,z,r*2,h-6,r*2);
  k.box(steel,x,h/2,z,.5,h,.5);
  k.light(0xd98be0,x,7.5,z,r*.7,.3,r*.7);
  k.shape(disk,0xcdb896,x,.55,z,r*1.8,.3,r*1.8);
  for(let i=0;i<8;i++){
    const a=i/4*pi;
    k.box(steel,x+Math.cos(a)*r*.98,3.2,z+Math.sin(a)*r*.98,.4,6.4,.4);
    if(k.detail)table(k,x+Math.cos(a)*r*.55,z+Math.sin(a)*r*.55,1.2);
  }
}

function breeze(k,blocks,shell){
  const tenants={breezeMarket:'RANCH MARKET',breezeFood:'FOOD COURT',breezeBar:'Q BILLIARD',
    breezeBrew:'BREW & BARREL',breezeLake:'BEBEK BENGIL',breezeCinema:'XXI'};
  // The lake and Cisadane are already in the regional water layer.
  for(const [id,p] of blocks){
    const {w,d,angle}=p,x=p.x+20027,z=p.z-13278;
    const dining=w<56,h=id==='breezeCinema'?15:dining?5.4:8;
    if(id==='breezeCourt')continue;
    const cap=id==='breezeCinema'?0x626d75:0x40342f;
    shell(k,p,h,dining?0x795640:0xc5aa89,wood,'mall',cap,true);
    const frame=k.frame(x,z,angle);
    if(k.detail&&tenants[id]){
      const side=z<0?1:-1,reach=side*(d/2+.52),width=Math.min(15,w*.62);
      frame(steel,0,3.55,reach,width,2.5,.68);
      k.text(tenants[id],x+Math.sin(angle)*(reach+side*.4),3.55,z+Math.cos(angle)*(reach+side*.4),
        width,side===1?angle:angle+pi,'#394c40');
      for(let j=-2;j<=2;j++){
        const u=j*width*.27;
        frame(0x547d44,u,.96,reach+side*1.5,2.4,1.32,1.1);
        k.frame(x,z,angle,true)(gold,u,2.14,reach+side*.43,1.9,.15,.22);
      }
    }
    if(dining||id==='breezeMarket'){
      k.shape(roof,cap,x,h+2.8,z,w+2,5.9,d+2,angle);
      frame(0x4c392e,0,h+5.11,0,w*.23,.67,.78);
      if(k.detail)for(const side of [-1,1]){
        frame(0xbd966a,0,h-.64,side*d*.5,w,.27,.68);
        k.frame(x,z,angle,true)(gold,0,h-1,side*(d*.5+.18),w*.89,.2,.26);
        for(let j=-2;j<=2;j++)frame(wood,j*w*.23,h/2,side*d*.5,.33,h,.38);
      }
    }else if(p.mask(x,z)){
      frame(0x93918a,0,h+.5,0,w*.4,1,d*.19);
      if(k.detail)for(let j=-2;j<=2;j++)frame(0xc0bbb2,j*6,h+1.5,0,4.6,1.2,5);
    }
  }
  tent(k,18,68,27,23);tent(k,66,70,27,27);
  const shore=[[-115,-53],[-92,-16],[-65,6],[-43,11],[-14,19],[11,23],[34,31],[48,19],[71,35]];
  path(k,shore,4.4,1.18,0xa67c52,true);
  path(k,[[-14,19],[-9,-3],[0,-22],[20,-26]],4,1.21,0xae8862,true);
  path(k,[[-92,-16],[-96,24],[-72,35],[-46,47],[-27,57]],5);
  path(k,[[-110,-73],[-86,-57],[-57,-39],[-24,-26],[0,-22]],4,1.13,0xb59165,true);
  k.box(0x8a6542,-9,1,-3,16,.52,13);
  k.box(0x60412c,-9,2.43,-6,14,2.58,.48);
  for(const side of [-1,1])k.text('THE BREEZE',-9,2.55,-6+side*.31,13,side===1?0:pi,'#3c563d');
  // Leave the water and the public paths open between the two planted banks.
  const banks=[
    [-128,-58,-124,-11],[-115,-14,-96,7],[-72,-40,-29,-37],
    [-51,-78,-10,-53],[8,-65,65,-28],[77,-55,115,-43],
    [-6,-29,37,-17],[-51,17,-26,24],[-17,25,19,34],
    [-133,46,-113,81],[-64,79,-28,105],[28,101,78,91],[113,55,130,92]
  ];
  for(const [x,z,u,v] of banks){
    const count=Math.ceil(Math.hypot(x-u,z-v)/(k.detail?4:9));
    for(let j=0;j<count;j++){
      const a=x+(u-x)*j/count+Math.cos(j*7)*2,b=z+(v-z)*j/count+Math.sin(j*4)*3;
      if(blocks.some(([,p])=>p.mask(a,b)||p.mask(a+3,b)||p.mask(a-3,b)))continue;
      const h=8+Math.sin(a)*2;
      k.tree(a,b,h);
      if(k.detail){
        k.shape(bush,0x356e3b,a-1.4,h*.72,b+1.5,6,5,6);
        k.shape(bush,0x678745,a+1.8,h*.9,b,4,4.4,5);
      }
    }
  }
  if(!k.detail)return;
  for(const [x,z] of [[-14,0],[-9,0],[-4,0],[-51,13],[-39,16],[19,30],[26,32]])
    table(k,x,z,1.24,cream);
  for(const [x,z] of [[-99,1],[-95,11],[-72,14],[-36,20],[-21,25],[12,29],[46,29],[67,21],
    [-107,-42],[-118,-59],[-79,-51],[-39,-40],[-26,-39],[30,-20],[58,6],[-80,65],[-45,84]]){
    k.tree(x,z,7+3*Math.sin(x)**2);
    k.shape(bush,0x508248,x+2,1.4,z,5,3,4);
  }
}

function hospital(k,blocks,shell){
  const white=0xf0f5f4,green=0x187769;
  for(const [id,p] of blocks){
    const tower=id==='ekaTower';
    shell(k,p,p.h,white,0x6d9894,'health',0xb5bebc,true);
    const u=p.x+18320,v=p.z-12972;
    const box=k.frame(u,v,p.angle);
    if(tower){
      for(const s of [-1,1]){
        box(0x4c6872,5,20,s*18,98,39,.44);
        for(let j=1;j<=11;j++)box(white,5,j*3.6,s*18.3,99,.86,.91);
        if(k.detail)for(let j=0;j<18;j++)box(white,-41+j*5.54,64,s*18.32,.59,48,.68);
        box(green,2,87,s*18.4,105,1.25,.73);
      }
      box(white,0,90,0,62,4,21);
      for(let i=-3;i<=3;i++)box(steel,i*7,93,0,5,2,6);
      box(white,56,62,0,.49,44,34);
      box(0x327b77,56.3,62,0,.45,44,10);
      for(let i=0;i<10;i++)box(0xb0c4c2,56.6,41+i*3.65,0,.2,.33,10);
      box(white,56,81,0,.8,11,33);
      k.text('EKA HOSPITAL',u+1.3,81,v+56.65,29,.023,'#176955');
    }else if(id==='ekaMain'){
      box(0x2b8580,0,4,11.9,72,8,.8);
      box(white,0,17,12.4,35,6,1.12);
      k.text('EKA HOSPITAL',u+.42,17,v+13.12,23,.03,'#147260');
      box(white,0,5.6,17,26,.74,12);
      for(const i of [-11,11])box(steel,i,2.8,21,.6,5.6,.6);
      k.light(0x55dfb3,u-22,11,v+13.7,4,1.15,.48);
      k.light(0x55dfb3,u-22,11,v+13.7,1.15,4,.48);
      k.text('IGD 24 JAM',u-22,6,v+13.7,13,.03,'#bd2a30');
    }else{
      for(let i=-3;i<=3;i++)box(steel,10*i,7.7,0,5,1.5,6);
    }
  }
  k.box(0xced2ca,5,.19,43,76,.46,16);
  k.box(0x727775,6,.17,57,85,.46,12);
  if(k.detail){
    parking(k.box,39,44,5,.81);
    for(let j=0;j<8;j++)k.box(cream,6,.44,52+j*1.32,4,.05,.48);
    for(let j=0;j<7;j++)k.tree(-55+j*7,44,8);
  }
}

function bosgil(k){
  k.box(0xdfd8c9,0,.18,3,21,.46,27);
  k.box(0xe2e1db,0,3.5,-10,21,7,.4);
  for(const s of [-1,1])k.box(steel,s*10.3,3.5,0,.5,7,20.8);
  k.box(0x8c9193,0,7.4,0,21.4,.55,21.2);
  for(let i=-3;i<=3;i++)k.box(cream,0,6.9,3*i,20.8,.25,.29);
  k.box(0xc41f29,0,7.2,10.64,21.5,6,.47);
  k.box(0x28242b,0,7.2,10.97,21.12,5.65,.28);
  k.text('NASI MANDHI',2.2,8.8,11.19,8.8,0,'#302b2b');
  k.text('BosGiL',2.2,7.01,11.2,13.7,0,'#b51f27');
  k.text('AYAM & KAMBING',2.2,5.24,11.18,8.6,0,'#302b2b');
  k.shape(bush,0xc92630,-7.35,7.12,11.22,4.48,4.48,.28);
  k.light(cream,-8.04,7.12,11.42,.31,2.76,.08);
  for(const y of [5.9,7.12,8.34])k.light(cream,-7.47,y,11.42,1.35,.3,.08);
  for(const y of [6.51,7.73]){
    k.light(cream,-6.55,y,11.42,.31,.8,.08);
    for(const s of [-1,1])k.light(cream,-6.73,y+s*.45,11.42,.38,.35,.08);
  }
  k.light(0xffedc5,0,4.22,10.9,20.6,.18,.5);
  k.box(0xb6242b,6,1.04,7,6,1.26,1.18);
  k.box(cream,6,1.73,7,6.2,.15,1.3);
  if(k.detail){
    for(const x of [-7,-3,2,6])for(const z of [-6,-2,2,6]){
      if(z===6&&x>0)continue;
      table(k,x,z,.41);
      k.light(0xfff3db,x,6.72,z,2.7,.14,.37);
    }
    parking(k.box,-7,19,2,.62);
    for(const side of [-1,1])k.tree(side*11,15,6);
  }
}

function bandar(k){
  const [,,angle,w,d]=footprints.bandarMarket;
  const [hx,hz,ha,hw,hd]=footprints.bandarHall;
  const dx=hx+20429,dz=hz-6866;
  const a=dx*Math.cos(angle)-dz*Math.sin(angle),b=dx*Math.sin(angle)+dz*Math.cos(angle);
  k.box(0xd1bda1,0,.14,0,47,.46,34);
  k.box(0xf3efe6,-4,2.8,-7.3,w,5.6,d);
  k.shape(roof,0x8f3a2c,-4,7.7,-7.3,w+2,4.6,d+2);
  k.box(wood,-4,5.7,1,26,.54,7);
  k.box(0xb8322a,-4,5,4.56,20,2.6,.27);
  k.text('Bandar Djakarta',-4,5.45,4.74,11,0,'#ffffff');
  k.text('PASAR IKAN',-4,4.18,4.77,7.5,0,'#ffe2a0');
  for(let j=-2;j<=2;j++){
    const x=-4+j*4.6;
    k.box(wood,x,2.87,3.7,.21,5.72,.21);
    k.box(steel,x,.85,0,3.9,1.1,1.7);
    k.light(0x4796a1,x,1.74,0,3.9,.72,1.7);
    k.shape(bush,0xd63c2e,x,3.63,4.3,.8,1.03,.8);
  }
  k.lake(14,-5,16,18);
  k.shape(roof,0x8f3a2c,a,6.2,b,hw+1,4.6,hd+1,ha-angle);
  const hall=k.frame(a,b,ha-angle);
  hall(wood,0,1.1,0,hw,.6,hd);
  for(const s of [-1,1])for(const t of [-1,1])hall(wood,s*6,2.7,t*5,.36,3.7,.36);
  if(k.detail)for(const i of [-1,0,1])table(k,a+i*3,b,1.4);
  for(const [x,z] of [[14,-10],[15,-2],[-18,10],[-8,11]]){
    k.box(wood,x,1.17,z,7,.48,6);
    k.shape(roof,0xb28a50,x,5.85,z,8,3.7,7.4);
    for(const s of [-1,1])for(const t of [-1,1])k.box(wood,x+s*3,2.81,z+t*2.48,.22,3.86,.22);
    if(k.detail)table(k,x,z,1.41);
    k.light(gold,x,4,z,1,.4,1);
  }
  path(k,[[11,-9],[8,-9],[8,10],[11,10]],2.1,1.48,wood);
  for(let j=0;j<6;j++)for(const side of [-1,1])k.tree(side*22,-14+j*5.4,7+j%3);
  if(k.detail)for(const i of [-3,-2,1,2,3])k.tree(i*5,17,5+i%2);
}

export function bsdSites(region,site,entrances,outline,shell,edges){
  // A compound uses one culling volume, but only suppresses individual
  // footprints. Retain the surrounding vegetation and intervening buildings.
  function compound(id,name,kind,x,z,w,d,h,draw,camera){
    const blocks=Object.keys(footprints).filter(key=>key.startsWith(id)).map(key=>[key,outline(key,[x,z])]);
    site(region,id,name,kind,x,z,0,w,d,h,k=>draw(k,blocks,shell),{
      // Some concave footprints have their original block centre in a recess.
      mask:(u,v)=>blocks.some(([,p])=>p.mask(u,v)||(Math.abs(u+x-p.x)<.6&&Math.abs(v+z-p.z)<.6)),...camera
    });
  }
  compound('breeze','The Breeze BSD', 'mall',-20027,13278,161,235,28,breeze,
    {zoom:318,bearing:154,pitch:44,portrait:[650,162,47]});
  compound('eka','Eka Hospital BSD','health',-18320,12972,89,79,95,hospital,
    {zoom:204,bearing:27,pitch:31});
  const office=outline('unilever'),mall=outline('bsdJunction');
  const food=outline('bosgil');
  site(region,'bosgil','Nasi Mandhi BosGiL BSD','culture',food.x,food.z,food.angle-pi/2,
    14,23,11,bosgil,{zoom:39,bearing:-9,pitch:16,mask:(u,v)=>food.mask(-v,u)||v>10});
  site(region,'bandarDjakarta','Bandar Djakarta · Flavor Bliss Alam Sutera','culture',-20429,6866,footprints.bandarMarket[2],
    26,20,12,bandar,{zoom:63,bearing:48,pitch:32});
  entrances.push(
    {kind:'health',x:-18307,z:13018,angle:0,w:21},
    {kind:'culture',x:food.x+Math.sin(food.angle-pi/2)*8,z:food.z+Math.cos(food.angle-pi/2)*8,angle:food.angle-pi/2,w:12},
    {kind:'office',x:office.x+29,z:office.z+32,angle:office.angle,w:15},
    {kind:'mall',x:mall.x+39,z:mall.z-28,angle:1.44,w:23}
  );
}
