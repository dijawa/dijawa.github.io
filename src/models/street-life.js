import * as THREE from 'three';
import { motorcycle, shop, brands } from './shops.js';

const white=0xf7eed9,glass=0x315168,coal=0x30343d,red=0xc73a28,green=0x177858;
const blue=0x2476a5,gold=0xf3b53f,wood=0x945f3d;
const ball=new THREE.IcosahedronGeometry(.5,1);
const wheel=new THREE.CylinderGeometry(.5,.5,1,10).rotateZ(Math.PI/2);
const umbrella=new THREE.ConeGeometry(.5,1,8);
const barrel=new THREE.CylinderGeometry(.5,.5,1,12);

const dining={
  warteg:['Warteg',green],padang:['Rumah Makan Padang',red],lele:['Pecel Lele',gold],
  angkringan:['Angkringan',wood],warkop:['Warkop',0x284c77],kopi:['Kedai Kopi',0x684937],
  fastfood:['Restoran cepat saji',red]
};
const civic={
  police:['Kantor Polisi',0x53493e],polsek:['Polsek',0x53493e],pospol:['Pos Polisi',0x53493e],
  fire_station:['Pemadam Kebakaran',red],hospital:['Rumah Sakit',0x0d8d84],
  puskesmas:['Puskesmas',green],clinic:['Klinik',0x167789],
  sd:['Sekolah SD',red],smp:['Sekolah SMP',blue],sma:['Sekolah SMA',0x7292ae],
  lurah:['Kantor Kelurahan',0x8a472d],camat:['Kantor Kecamatan',0x83513c],
  bank:['Bank',blue],atm:['ATM Center',blue],bus_stop:['Halte Angkot',green],ojek:['Pangkalan Ojek',green],
  tps:['TPS · Truk sampah',0x3e7665]
};
const parcel={jne:['JNE',blue],jnt:['J&T Express',red],sicepat:['SiCepat',0xb72638]};
export const collections=[
  ['Minimarket dan apotek',brands],['Kuliner',dining],['Fasilitas umum',civic],
  ['Ekspedisi',parcel],['Aktivitas warga',{market:['Pasar pagi dan pasar malam']}]
];

export function flag(k,x,z,h=7){
  k.box(0x969c9c,x,1+h/2,z,.09,h,.09);
  for(let i=0;i<5;i++)for(const j of [0,1]){
    k.box(j?white:red,x+.23+i*.43,h+.69-j*.62-.04*i,z+.14*Math.sin(i*1.5),.45,.63,.12);
  }
}

function person(k,x,z,shirt,pants=coal,size=1,bag=false){
  const {box,shape}=k;
  for(const s of [-1,1]){
    box(pants,x+s*.115*size,1.1+.38*size,z+s*.06,.17*size,.79*size,.2*size);
    box(shirt,x+s*.24*size,1.1+1.11*size,z,.14*size,.54*size,.18*size);
  }
  box(shirt,x,1.1+1.1*size,z,.43*size,.72*size,.3*size);
  shape(ball,0xbc8055,x,1.1+1.63*size,z,.41*size,.47*size,.41*size);
  shape(ball,coal,x,1.1+1.77*size,z-.02,.44*size,.25*size,.43*size);
  if(bag)box(pants,x+.21,1.1+size,z+.1,.33*size,.37*size,.31*size);
}

function table(k,x,z){
  k.box(wood,x,1.99,z,1.85,.13,.8);
  for(const s of [-1,1]){
    k.box(coal,x+s*.69,1.56,z,.14,.86,.48);
    k.box(wood,x,1.38,z+.82*s,1.64,.48,.35);
    k.shape(barrel,white,x+s*.48,2.09,z,.35,.08,.35);
  }
}

function cart(k,x,z,title,color){
  const {box,shape,text}=k;
  box(color,x,1.99,z,2.06,.84,.92);
  box(0xb1d4d3,x,2.76,z,1.94,.76,.88);
  for(const s of [-1,1]){
    shape(wheel,coal,x+s*1.04,1.49,z,.75,.13,.75);
    box(wood,x+s*.9,2.79,z+.46,.09,1,.12);
  }
  box(color,x,3.24,z,2.34,.19,1.32);
  box(wood,x,2.56,z+.51,1.95,.08,.1);
  text(title,x,2.05,z+.48,1.81);
  person(k,x-.4,z-.87,white);
}

function cafe(k,id){
  const [title,color]=dining[id],tent=id==='angkringan'||id==='lele';
  const {box,text,shape,light,beam}=k;
  box(0xb8aa91,0,.74,0,14,.72,12);
  if(tent){
    for(const s of [-1,1]){
      box(color,s*2.9,4.65,-1,5.85,.24,8.9);
      for(const z of [-4.8,3.2])box(coal,s*5.55,2.9,z,.15,3.9,.15);
    }
    box(white,0,3.99,3.3,11.6,1.24,.13);
    for(let i=-4;i<=4;i++)light(0xffc871,i*1.18,3.17,3.34,.23,.26,.23);
    cart(k,-3,1,id==='lele'?'LELE':'SATE',color);
  }else{
    box(id==='kopi'?wood:white,0,3.45,-2.52,12.96,4.92,6.47);
    box(glass,0,3.08,.74,11.8,3.81,.17);
    box(color,0,5.12,1.7,13.25,.32,2.4);
    box(color,0,5.92,2.77,13.25,1.45,.38);
    if(id==='padang'){
      for(const s of [-1,1])for(let i=0;i<9;i++){
        const a=i/8,b=(i+1)/8;
        box(0x994828,s*(a+b)*3.45,6.51+1.5*a**3,2.41,.89,.62+3*a**3,.42);
        beam(0x743622,[s*a*6.9,6.8+a**3*3,2.52],[s*b*6.9,6.8+b**3*3,2.52],.24);
      }
    }
    if(id==='fastfood')for(let i=-5;i<=5;i++)box(i%2?red:white,i*1.16,4.87,2.93,1.16,.43,.2);
    box(wood,-3,1.82,1.28,4.81,1.47,1.13);
    for(let i=-5;i<=5;i++)shape(barrel,i%2?white:gold,-3+i*.39,2.66,1.4,.33,.22,.33);
    person(k,-2,.93,white);
  }
  text(title.toUpperCase(),0,tent?4:5.93,tent?3.38:2.99,tent?7:8.46,0,'#373e36');
  if(!k.detail)return;
  for(const x of [1.05,4.13]){
    table(k,x,2.26);
    person(k,x+.65,3.23,x>2?blue:red,coal,.86);
  }
  for(let j=0;j<3;j++)motorcycle(box,-5+j*1.25,4.48,[blue,coal,red][j]);
  if(id==='kopi'||tent)shape(umbrella,color,4,4.41,2,3.86,1.4,3.86);
}

function market(k){
  const {box,shape,actor}=k;
  box(0xb8ac95,0,.75,0,42,.7,30);
  for(const s of [-1,1])for(let i=-3;i<=3;i++){
    const x=i*5.6,z=s*8.4,col=[red,blue,gold,green][(i+3)%4];
    box(wood,x,1.64,z,4.7,1.18,1.4);
    for(const side of [-1,1])box(coal,x+2.2*side,2.94,z,.1,3.8,.1);
    box(col,x,4.84,z,5.52,.24,5.1);
    for(let j=-2;j<=2;j++){
      box(wood,x+j*.87,2.28,z,.78,.22,1.21);
      shape(ball,[green,gold,red][(i+j+6)%3],x+j*.87,2.52,z,.74,.52,1.13);
    }
    person(k,x,z+1.1*s,col);
  }
  if(!k.detail)return;
  for(const [i,name] of ['BAKSO','MI AYAM','SATE','NASI GORENG'].entries())cart(k,i*10-15,12,name,i%2?red:blue);
  actor(part=>{
    for(let i=-8;i<=8;i++){
      const x=i*2.3;
      person(part,x,-5+(i+8)%4*.78,white,blue,.94,true);
      part.box(wood,x,1.4,-2,.98,.66,.75);
    }
  },(g,t,h)=>{g.visible=h>=4 && h<12;});
  actor(part=>{
    for(let i=-8;i<=8;i++){
      const x=i*2.28;
      part.light(i%2?0xffbb43:0xe54334,x,5.86-Math.cos(i*.8)*.4,5.69,.51,.63,.53);
      part.light(0xffbb43,x,4.51,-5.74,.74,.18,.34);
      person(part,x,4-(i+8)%3, i%2?red:green,coal,.95,true);
    }
    for(const x of [-12,0,12])table(part,x,2);
    for(const x of [-19,19])part.box(coal,x,3.7,5.69,.16,5.4,.16);
    part.box(coal,0,6.35,5.69,38,.09,.09);
  },(g,t,h)=>{g.visible=h>=17||h<1;});
  actor(part=>cart(part,0,0,'BAKSO',green),(g,t)=>g.position.x=16*Math.sin(t*.069));
}

// Parked service vehicles share the forecourt with the public building.
export function serviceVan(k,x,z,kind,color){
  const {box,light}=k;
  const long=kind==='fire_station'||kind==='tps',l=long?7:4.6;
  const emergency=['police','polsek','fire_station','hospital','puskesmas'].includes(kind);
  const paint=kind==='tps'?0xe7792a:kind==='fire_station'?red:white;
  box(coal,x,1.55,z,l,.45,1.86);
  box(paint,x,2.16,z,l,.88,1.99);
  box(glass,x+l/2-.86,2.94,z,1.73,.76,1.91);
  box(paint,x+l/2-.86,3.38,z,1.84,.15,2);
  box(paint,x-.9,3,z,l-1.85,long?1.85:1.18,1.97);
  box(color,x,2.24,z,l+.02,.29,2.03);
  for(const s of [-1,1])for(const v of [-1,1])box(coal,x+s*(l/2-.92),1.56,z+v*.9,.88,.82,.34);
  if(emergency)light(kind.startsWith('pol')?blue:red,x+l/2-.84,3.58,z,1,.25,1.4);
  if(kind==='fire_station')for(const s of [-1,1])box(white,x-.8,4.1,z+s*.42,5.3,.18,.12);
  if(parcel[kind])k.text(parcel[kind][0],x-.91,3,z+1.01,2.54,0,kind==='jne'?'#11569a':'#bc293c');
}

function publicBuilding(k,id,w,d){
  const [name,color]=civic[id]??parcel[id];
  const {box,light,building,text,detail}=k;
  const school=['sd','smp','sma'].includes(id),medical=['hospital','puskesmas','clinic'].includes(id);
  const fire=id==='fire_station',courier=!!parcel[id];
  const h=id==='hospital'?21:school?10:fire?9:w<8?5:8;
  box(0xb0aaa0,0,.75,0,w*2,.72,d*2);
  if(id==='tps'||id==='ojek'||id==='bus_stop'){
    box(color,0,4.5,-1,w*1.93,.36,d);
    box(white,0,2.8,-d*.64,w*1.87,3.35,.24);
    for(const s of [-1,1])box(coal,s*w*.91,2.8,-.4,.16,3.5,.16);
    text(name.split(' ·')[0],0,4.19,d*.5-.87,w*1.54);
    if(id==='tps'){
      for(let j=-2;j<=2;j++)box(j%2?green:gold,j*2,2,-1,1.8,1.83,2.2);
      serviceVan(k,1,3.73,'tps',green);
    }else{
      box(wood,0,1.53,-1,6,.93,.66);
      for(let j=-1;j<=1;j++){
        if(id==='ojek')motorcycle(box,j*1.91,.96,green);
        if(id==='ojek')person(k,j*1.91+.61,.03,green);
      }
    }
    return;
  }
  const flat=medical||fire||courier||id==='bank'||id==='atm';
  if(courier){
    box(white,0,3.42,-2.28,12.81,4.86,6);
    box(0x808789,0,5.96,-2.28,13.2,.31,6.45);
    for(let i=-5;i<=5;i++)box(color,i*1.18,6.17,-2.28,.14,.14,6.34);
    box(coal,-2.6,2.87,.79,5.9,3.8,.24);
    box(glass,3.33,2.94,.82,5.33,3.75,.27);
    for(const s of [-1,1])for(let j=0;j<3;j++){
      box(gold,-2.64+s*1.36,1.75+j*.82,.94,2.52,.15,.63);
      for(let b=0;b<3;b++)box(0xc49a66,-3.44+s*1.36+b*.81,2.09+j*.82,.97,.69,.57,.46);
    }
  }else building(0,-d*.41,w*1.81,d*.95,h,white,flat?null:0x9c4733,0,1);
  const front=d*.065+.76;
  box(color,0,h+.4,front,w*1.86,1.95,.54);
  text(name.toUpperCase(),0,h+.42,front+.31,Math.min(w*1.68,12),0,'#24465a');
  box(color,0,4.6,front+1.17,w*1.5,.34,2.74);
  if(medical){
    for(const [a,b] of [[3,1],[1,3]])light(red,0,h+3.1,front,a,b,.42);
  }
  if(!detail)return;
  if(id==='lurah'||id==='camat'){
    for(const x of [-1,1])box(coal,w*.62+x*2,2.7,d*.87,.13,3.3,.15);
    box(white,w*.62,3.48,d*.87,4.6,2.33,.13);
    box(red,w*.62,4.38,d*.87+.09,4.61,.45,.1);
    text('AYO GOTONG ROYONG',w*.62,3.5,d*.87+.12,4.42);
  }
  if(school||id==='lurah'||id==='camat')flag(k,-w*.67,d*.73,8);
  if(school){
    box(0x598374,0,1.16,9,21,.1,10);
    for(const s of [-1,1])box(white,0,1.24,9+s*4.65,20,.08,.14);
    for(let i=0;i<9;i++)person(k,(i%3-1)*1.54,6+Math.floor(i/3)*2,white,color,id==='sd'?.72:.9,true);
    person(k,6,7,0xc49b70);
  }else if(id==='bank'||id==='atm'){
    for(let i=-1;i<=1;i++){
      box(blue,i*1.76,2.31,front+.6,1.32,2.43,1.05);
      light(0x70c7bb,i*1.76,2.55,front+1.15,.88,.51,.12);
      text('ATM',i*1.76,3.24,front+1.16,1);
    }
  }else if(fire||medical||id==='polsek'||id==='police'||courier){
    serviceVan(k,-w*.29,d*.68,id,medical?red:color);
    if(fire)serviceVan(k,5,d*.68,id,color);
    if(courier)for(let j=0;j<5;j++)box(0xbc894f,2+j%3,1.49+.73*Math.floor(j/3),3.75,.89,.72,.86);
  }
  if(!school&&id!=='atm'&&id!=='bank')for(let i=0;i<2;i++)person(k,w*.6-i*.91,d*.52,i?white:blue,coal,.96,true);
}

export function lifeModel(k,id,w,d){
  if(brands[id]){
    shop({...k,text:(label,bg,x,y,z,width)=>k.text(label,x,y,z,width,0,bg)},id);
  }else if(dining[id])cafe(k,id);
  else if(id==='market')market(k);
  else publicBuilding(k,id,w,d);
}
