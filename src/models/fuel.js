import * as THREE from 'three';
import { builder } from './venues.js';
import { signAtlas } from './dining.js';
import { motorcycle } from './shops.js';
import { lettering, pertaminaMark } from './pgn-sign.js';

// Petrol and gas stations after photos of the ones in Jakarta. Half widths and
// half depths of the plots, as in tools/build_fuel.py. The last is the narrow
// one in the PGN campus.
export const forecourts=[[20,15],[15,12],[11,9],[9,13]];
export const fuelLots=rows=>rows.map(([x,n,a,,size])=>[x,n,a,'fuel',...forecourts[size]]);

const white=0xf7f8f4,pale=0xe3e6e2,grey=0x8d979b,steel=0xc4cbcd,coal=0x23292d,glass=0x35576a,paving=0xa7a69e,asphalt=0x7f8180;
const red=0xe0202b,yellow=0xfbce07,shellRed=0xdd1d21,green=0x00853f,lime=0x99cc00,blue=0x1b5fc4,navy=0x173a72,orange=0xf0532d;
const sky=0x28a8dd,leafy=0x4f8f3c,amber=0xffa53a,lamp=0xfff3d6;

// name, attendants' shirts, canopy edge from the bottom up, pump base, lane
// sign, its text colour, products and the shop.
export const brands={
  pertamina:{name:'SPBU Pertamina',shirt:0xd8232c,edge:[[white,.45],[red,.98,.12],[red,.1]],base:red,lane:red,ink:'#fff',floor:0xa8423c,
    kinds:['PERTAMAX','PERTALITE','DEXLITE','TURBO 98'],board:['PERTAMAX TURBO','PERTAMAX','PERTALITE','DEXLITE','PERTAMINA DEX'],shop:['BRIGHT Store','#e1251b'],trim:red},
  shell:{name:'SPBU Shell',shirt:0xe8b90c,edge:[[white,.5],[shellRed,.17,.06],[yellow,.6,.06],[white,.2]],base:yellow,lane:0xb5121b,ink:'#fff',floor:0x9d9c93,
    kinds:['V-Power','Super','V-Power Nitro+','Diesel'],board:['V-Power Nitro+','V-Power','Super','V-Power Diesel'],shop:['Shell SELECT','#efb700'],trim:yellow},
  bp:{name:'SPBU bp',shirt:0x0b8a43,edge:[[white,.42],[green,.3,.06],[lime,.22,.06],[green,.34,.06],[white,.12]],base:green,lane:green,ink:'#d8f24a',floor:0x979a97,
    kinds:['bp Ultimate','bp 92','bp Diesel','bp 95'],board:['bp Ultimate','bp 95','bp 92','bp Diesel'],shop:['bp shop','#00713a'],trim:green},
  vivo:{name:'SPBU Vivo',shirt:0x1d3f7d,edge:[[white,.28],[blue,.84,.05],[white,.26]],base:navy,lane:navy,ink:'#fff',floor:0x9b9d9c,
    kinds:['Revvo 92','Revvo 95','Revvo 90','Primus'],board:['Revvo 95','Revvo 92','Revvo 90','Primus Diesel'],shop:['VIVO Mart','#173a72'],trim:navy},
  gas:{name:'SPBG',shirt:0x1f62b4,edge:[[white,.55],[sky,.42,.06],[0x8cc63f,.2,.06],[white,.24]],base:sky,lane:sky,ink:'#fff',floor:0x4d93b8,
    kinds:['BBG','CNG','BBG','CNG'],board:['BBG · CNG','BAJAJ','BUS','MOBIL'],shop:['KANTOR SPBG','#1b7fb0'],trim:sky},
  mobil:{name:'SPBU Mobil',shirt:0x0a3f9a,edge:[[white,.6],[0x0a3f9a,.55,.05],[red,.12]],base:0x0a3f9a,lane:0x0a3f9a,ink:'#fff',floor:0x9b9d9c,
    kinds:['92','95','Diesel','92'],board:['RON 92','RON 95','Diesel'],shop:['Mobil Mart','#0a3f9a'],trim:0x0a3f9a}
};
export const stationName=([,,,brand,,code,name])=>{
  const extra=code||name;
  return brands[brand].name+(extra?' '+extra:'');
};

// ------------------------------------------------------------------- logos
const solid=(points,holes=[])=>{
  const shape=new THREE.Shape(points.map(([x,y])=>new THREE.Vector2(x,y)));
  shape.holes=holes.map(h=>new THREE.Path(h.map(([x,y])=>new THREE.Vector2(x,y))));
  return new THREE.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false});
};
const ring=(n,r)=>Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,q=typeof r==='function'?r(i,t):r;return [q*Math.cos(t),q*Math.sin(t)];});
const once=make=>{let made;return ()=>made??=make();};
// The Shell scallop: seven ribs in a fan above a short foot.
const fan=(r,base)=>{
  const top=Array.from({length:43},(_,i)=>{
    const t=Math.PI*(-.06+1.12*i/42),k=r*(.93+.07*Math.abs(Math.sin(i/42*Math.PI*7)));
    return [k*Math.cos(t),k*Math.sin(t)-.12];
  });
  return [...top,[-base,-.8*r],[base,-.8*r]];
};
const scallop=once(()=>[[shellRed,solid(fan(1,.34)),.06],[yellow,solid(fan(.88,.26)),.1],
  ...[-3,-2,-1,0,1,2,3].map(i=>{
    const t=Math.PI/2+i*.4,x=Math.cos(t)*.76,y=Math.sin(t)*.76-.1,w=.032;
    return [shellRed,solid([[i*.035-.012,-.6],[i*.035+.012,-.6],[x+w,y],[x-w,y]]),.13];
  })]);
// The bp sunflower: petals in three rings around a white heart.
const flower=(r,turn)=>ring(72,(i)=>r*(.8+.2*Math.abs(Math.cos((i/72+turn/36)*Math.PI*18))));
const helios=once(()=>[[white,solid(ring(28,1.12)),.05],[green,solid(flower(1,0)),.08],[lime,solid(flower(.78,1)),.11],
  [0xffe600,solid(flower(.56,0)),.14],[white,solid(ring(20,.32)),.17]]);
// Vivo's bird, a dark wing over an orange one.
const bird=once(()=>[[navy,solid([[-1,.95],[-.35,.62],[.5,.6],[.95,.95],[.7,.2],[.1,-.2],[-.25,-.75],[-.3,-.1],[-.75,.3]]),.1],
  [orange,solid([[.86,.28],[.3,-.05],[-.02,-.95],[.45,-.6],[.78,-.12]]),.12],[white,solid([[-.45,.42],[.45,.4],[.1,.12],[-.3,.1]]),.14]]);
const flame=once(()=>[[sky,solid([[0,1],[.5,.35],[.62,-.2],[.35,-.75],[0,-.95],[-.35,-.75],[-.62,-.2],[-.35,.2],[-.2,.55]]),.1],
  [0x8cc63f,solid([[.03,.3],[.3,-.15],[.27,-.55],[0,-.78],[-.27,-.55],[-.24,-.2]]),.14]]);
const marks={pertamina:pertaminaMark,shell:scallop,bp:helios,vivo:bird,gas:flame,mobil:()=>[]};
const word=once(()=>{
  const v=x=>solid([[x,1],[x+.24,1],[x+.42,.32],[x+.6,1],[x+.84,1],[x+.53,0],[x+.31,0]]);
  const o=ring(24,1).map(([a,b])=>[2.72+a*.46,.5+b*.5]),hole=ring(24,1).map(([a,b])=>[2.72+a*.22,.5+b*.27]);
  return [v(0),solid([[.94,0],[1.17,0],[1.17,.72],[.94,.72]]),solid([[.94,.82],[1.17,.82],[1.17,1.05],[.94,1.05]]),v(1.27),solid(o,[hole])];
});

// Local X runs along the street, local Z faces it.
// With glow, everything it draws is lit at night.
function kit(m,signs,x,z,a,detail,glow=0){
  const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
  return {
    detail,box:m.frame(x,z,a,glow),light:m.frame(x,z,a,true),
    shape(geo,color,u,y,v,w,h,d,turn=0){const [p,q]=at(u,v);m.shape(geo,color,p,y,q,w,h,d,a+turn,false,glow);},
    text(label,bg,fg,u,y,v,w,h,turn=0){if(detail){const [p,q]=at(u,v);signs.add(label,bg,fg,p,y,q,w,h,a+turn);}},
    turned(u,v,turn){const [p,q]=at(u,v);return kit(m,signs,p,q,a+turn,detail,glow);},
    lit:()=>kit(m,signs,x,z,a,detail,6)
  };
}
const css=color=>'#'+color.toString(16).padStart(6,'0');
const logo=(k,brand,u,y,v,r)=>{
  for(const [color,geo,d] of marks[brand]())if(k.detail||d<.13)k.shape(geo,color,u,y,v,r,r,d);
};

// ------------------------------------------------------------------ canopy
const under=6.2;
function fascia(k,key,w,h,y){
  // One side of the canopy edge, facing local Z.
  const mid=y+.92;
  if(key==='pertamina'){
    // The slanted white corner with the mark, then the raised letters.
    const f=Math.min(1,(w-.6)/10.4),u=w/2-3.3*f;
    k.shape(slab(),white,u-4.75*f,y+.42,.03,3.1*f,1.16,.14);
    logo(k,key,u-4.6*f,mid+.1,.17,.72*Math.max(f,.8));
    if(k.detail)k.shape(lettering('PERTAMINA',1),white,u,mid-.3*f,.2,.72*f,.62*f,.14);
  }else if(key==='shell')logo(k,key,w/2-1.9,y+.95,.08,1.08);
  else if(key==='bp')logo(k,key,w/2-1.9,y+.78,.08,.98);
  else if(key==='vivo'){
    k.box(white,w/2-4.6,y+.72,.06,5.2,1.6,.24);
    k.box(white,-w/2+.7,y+.69,.03,1.4,1.38,.2);
    k.box(white,w/2-.7,y+.69,.03,1.4,1.38,.2);
    logo(k,key,w/2-6.3,y+.74,.18,.58);
    for(const part of word())k.shape(part,orange,w/2-5.45,y+.32,.2,.95,.82,.12);
  }else if(key==='gas'){
    k.box(white,w/2-3.6,y+.75,.06,5.6,1.5,.24);
    logo(k,key,w/2-5.5,y+.77,.18,.62);
    k.text('SPBG','#f7f8f4','#1675a8',w/2-2.8,y+.76,.2,3.4,1.1);
  }else k.text('Mobil','#f7f8f4','#0a3f9a',w/2-3,y+.3,.12,3.4,.56);
}
const slab=once(()=>solid([[-.42,0],[.5,0],[.42,1],[-.5,1]]));

export function canopy(plain,key,{u=0,v=0,w,d,islands}){
  const k=plain.lit(),b=brands[key],{box,light,detail}=k;
  let y=under;
  for(const [color,h,out=0] of b.edge){
    box(color,u,y+h/2,v,w+out*2,h,d+out*2);
    y+=h;
  }
  plain.box(pale,u,y+.05,v,w-1,.1,d-1);
  if(detail){
    // Ceiling lights.
    for(const i of islands)for(const s of [-1,1])for(const t of [-1,1])light(lamp,u+i+t*2,under-.02,v+s*d*.24,.9,.06,.5);
  }
  for(const [p,q,turn,length] of [[u,v+d/2+.08,0,w],[u+w/2+.08,v,Math.PI/2,d],[u-w/2-.08,v,-Math.PI/2,d],...(detail?[[u,v-d/2-.08,Math.PI,w]]:[])])
    fascia(k.turned(p,q,turn),key,length,0,under);
  const long=Math.min(d*.62,7.6);
  box(b.floor,u,1.13,v,w*.94,.05,d*.92);
  islands.forEach((i,n)=>island(k,key,u+i,v,long,n));
}

function island(k,key,u,v,long,n){
  const b=brands[key],{box,light,detail}=k;
  box(0xb9b9b1,u,1.24,v,1.5,.26,long+1.2);
  if(detail)box(key==='pertamina'?red:yellow,u,1.2,v,1.58,.16,long+1.28);
  for(const s of [-1,1]){
    const z=v+s*(long/2-.1);
    box(white,u,3.75,z,.56,4.9,.56);
    if(key==='bp')box(green,u,5.2,z,.6,2,.6);
    if(key==='vivo')box(navy,u,2.3,z,.6,2,.6);
    if(key==='gas')box(sky,u,1.95,z,.6,1.2,.6);
    if(key==='shell'&&detail)box(yellow,u,3.6,z,.59,.7,.59);
    if(key==='pertamina'){
      box(red,u,2.3,z,.6,2,.6);
      if(detail)[blue,white,0x57ab3d].forEach((c,j)=>box(c,u-.16+j*.12,3.75,z+s*.29,.1,4.8,.03));
    }
  }
  for(const s of [-1,1])dispenser(k,key,u,v+s*long*.2);
  // Lane signs hang below the canopy at both ends of an island.
  const kind=b.kinds[n%b.kinds.length];
  for(const s of detail?[-1,1]:[1]){
    const z=v+s*(long/2+.25);
    box(b.lane,u,4.75,z,3.1,.95,.2);
    if(key!=='shell')box(white,u,4.22,z,3.1,.12,.22);
    k.text((n+1)+'   '+kind,css(b.lane),b.ink,u,4.78,z+s*.12,3,.82,s<0?Math.PI:0);
  }
  if(!detail)return;
  box(red,u+.5,1.72,v+long/2-.7,.22,.62,.22);
  box(key==='bp'?green:key==='shell'?yellow:grey,u-.35,1.78,v,.5,.85,.5);
  for(const s of [-1,1])for(const t of [-.55,.55]){
    box(orange,u+t,1.62,v+s*(long/2+1.15),.16,.95,.16);
    box(white,u+t,1.78,v+s*(long/2+1.15),.175,.16,.175);
  }
}

function dispenser(k,key,u,v){
  const b=brands[key],{box,light,detail}=k;
  box(b.base,u,1.86,v,.62,1,1.35);
  box(key==='bp'||key==='vivo'?coal:white,u,2.8,v,.6,.92,1.32);
  box(key==='bp'?lime:key==='shell'?white:b.base,u,3.42,v,.66,.34,1.42);
  if(!detail)return;
  for(const s of [-1,1]){
    const x=u+s*.32;
    box(0x18222a,x,2.98,v,.03,.36,.62);
    light(0x9fe6d0,x+s*.012,3.02,v,.02,.12,.44);
    if(key==='gas'){
      // A pressure gauge and a single thick hose.
      box(0xdfe3e2,x,2.55,v+.35,.05,.3,.3);
      box(coal,x+s*.1,2,v-.4,.1,1.5,.1);
      box(steel,x+s*.12,2.45,v-.2,.14,.16,.4);
      continue;
    }
    [red,green,0x2b61b0,key==='shell'?shellRed:amber].forEach((c,j)=>{
      const z=v-.48+j*.32;
      box(c,x+s*.05,2.42,z,.1,.3,.13);
      box(coal,x+s*.09,1.92,z+.07,.045,.95,.045);
      box(coal,x+s*.09,1.46,z,.045,.05,.19);
    });
  }
  if(key==='shell')box(shellRed,u,1.55,v,.64,.3,1.37);
  if(key==='bp')box(lime,u,2.24,v,.64,.1,1.37);
  if(key==='vivo')box(orange,u,2.24,v,.64,.08,1.37);
}

// ----------------------------------------------------------- price board
export function totem(k,key,code,u,v,h){
  const b=brands[key],t=k.lit().turned(u,v,.42),{box,light,detail}=t,w=h*.31,base=1.1;
  const body={pertamina:white,shell:white,bp:green,vivo:0x1c56a8,gas:white,mobil:white}[key];
  box(0x9a9c98,0,base+.2,0,w+.9,.45,1.4);
  box(body,0,base+h/2,0,w,h,.5);
  if(key==='pertamina')for(const s of [-1,1])box(0x57ab3d,s*(w/2+.05),base+h/2,0,.1,h,.54);
  if(key==='vivo')box(white,0,base+h*.85,0,w+.04,h*.3,.54);
  if(key==='gas')box(sky,0,base+h*.12,0,w+.04,h*.24,.54);
  if(key==='shell')box(yellow,0,base+h*.13,0,w+.04,h*.26,.54);
  if(key==='mobil')box(0x0a3f9a,0,base+h*.1,0,w+.04,h*.2,.54);
  const faces=detail?[0,Math.PI]:[0];
  for(const turn of faces){
    const f=t.turned(0,0,turn),z=.29;
    if(key==='pertamina'){
      logo(f,key,-w*.27,base+h*.9,z,w*.17);
      f.text('PERTAMINA','#f7f8f4','#1b1d20',w*.13,base+h*.895,z+.02,w*.62,h*.055);
      f.text('PASTI PAS!','#f7f8f4','#d8232c',0,base+h*.815,z+.02,w*.8,h*.055);
      f.text(code||'SPBU',code?'#57ab3d':'#2160ae','#fff',0,base+h*.735,z+.02,w*.96,h*.07);
    }else{
      if(marks[key]().length)logo(f,key,0,base+h*.87,z,w*.34);
      if(key==='vivo'){
        logo(f,key,0,base+h*.89,z,w*.26);
        for(const part of word())f.shape(part,orange,-w*.3,base+h*.73,z+.02,w*.19,h*.05,.06);
      }
      if(key==='bp')f.text('bp','#00853f','#fff',0,base+h*.7,z+.02,w*.7,h*.08);
      if(key==='gas')f.text('SPBG','#f7f8f4','#1675a8',0,base+h*.7,z+.02,w*.86,h*.09);
      if(key==='mobil')f.text('Mobil','#f7f8f4','#0a3f9a',0,base+h*.86,z+.02,w*.86,h*.12);
    }
    const rows=b.board,step=h*.078,plate=key==='pertamina'?'#d8232c':key==='shell'?'#f7f8f4':key==='vivo'?'#173a72':key==='bp'?'#006b33':'#1b7fb0';
    rows.forEach((label,i)=>{
      const y=base+h*.65-i*step;
      f.box(parseInt(plate.slice(1),16),0,y,z-.02,w*.94,step*.86,.05);
      f.text(label,plate,plate==='#f7f8f4'?'#c4161c':'#fff',-w*.17,y,z+.02,w*.58,step*.7);
      f.box(0x15191c,w*.3,y,z+.01,w*.28,step*.62,.05);
      if(detail)for(let j=0;j<4;j++)f.light(key==='vivo'||key==='shell'?0xff3b28:amber,w*.215+j*w*.056,y,z+.045,w*.034,step*.34,.02);
    });
    if(key==='pertamina')f.text('TERIMA KASIH','#d8232c','#fff',0,base+h*.1,z+.02,w*.94,h*.06);
  }
}

// --------------------------------------------------------------- buildings
function shop(k,key,u,v,w,d,tall){
  const b=brands[key],{box,light,detail}=k,front=v+d/2;
  const wall=key==='vivo'?0xaeb6bb:white,h=4.1;
  box(wall,u,1.1+h/2,v,w,h,d);
  box(0x9da19f,u,1.15+h,v,w-.5,.16,d-.5);
  const bright=k.lit().box;
  box(glass,u-w*.08,2.75,front+.03,w*.74,2.9,.1);
  // Sign band above the glazing.
  bright(key==='shell'?white:b.trim,u,1.1+h-.1,front+.35,w+.3,1.05,.8);
  if(key==='shell'){bright(yellow,u,1.1+h+.22,front+.38,w+.34,.42,.82);bright(shellRed,u,1.1+h-.05,front+.38,w+.34,.1,.84);}
  if(key==='bp')bright(lime,u,1.1+h-.5,front+.36,w+.32,.16,.84);
  if(key==='pertamina')box(white,u,1.1+h-.58,front+.36,w+.32,.14,.84);
  const [title,paint]=b.shop;
  k.text(title,paint,'#fff',u-w*.18,1.1+h-.12,front+.83,Math.min(w*.5,5.4),.78);
  if(!detail)return;
  for(let i=0;i<=6;i++)box(pale,u-w*.45+i*w*.123,2.75,front+.09,.1,2.95,.08);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)
    bright([red,yellow,green,blue,white][(i+j*2)%5],u-w*.36+i*w*.123,1.75+j*.6,front+.1,w*.07,.3,.05);
  light(lamp,u-w*.08,4.3,front+.2,w*.7,.06,.2);
  // Cash machines beside the entrance.
  for(let i=0;i<2;i++){
    box([0x1d5fa8,0xf0a31c][i],u+w*.37+i*1.05-.5,2.3,front+.45,.9,2.3,.8);
    light(0x9fd6e8,u+w*.37+i*1.05-.5,2.6,front+.87,.5,.36,.03);
  }
  k.text('ATM','#1d5fa8','#fff',u+w*.37,3.6,front+.87,1.9,.42);
  box(steel,u+w*.2,1.1+h+.55,v-.4,1.5,.8,1.1);
  box(steel,u-w*.25,1.1+h+.55,v-.6,1.2,.8,1);
}

function office(k,key,u,v,w,d){
  const b=brands[key],{box,detail}=k,front=v+d/2,h=6.9;
  box(white,u,1.1+h/2,v,w,h,d);
  box(b.trim,u,1.1+h+.1,v,w+.5,.5,d+.5);
  box(0xb4b7b3,u,1.1+h+.3,v,w+.1,.16,d+.1);
  box(key==='pertamina'?0xe9703a:b.trim,u,4.45,front+.05,w+.1,.5,.2);
  if(!detail)return;
  for(let i=0;i<3;i++){
    const x=u-w*.31+i*w*.31;
    box(glass,x,6,front+.04,w*.22,1.5,.08);
    box(0x7b8a90,x,2.35,front+.04,w*.2,2.4,.08);
    box(pale,x,6,front+.1,.07,1.5,.05);
  }
  k.text('TOILET','#2160ae','#fff',u-w*.24,3.88,front+.16,w*.4,.5);
  k.text('MUSALA','#1f7a45','#fff',u+w*.24,3.88,front+.16,w*.4,.5);
}

const drum=new THREE.CylinderGeometry(.5,.5,1,14).rotateZ(Math.PI/2);
function compressors(k,u,v,w,d){
  // Compressor containers, a rack of storage cylinders and the vent stack.
  const {box,light,detail}=k;
  box(0xb4b6b0,u,1.2,v,w,.25,d);
  for(let i=0;i<2;i++){
    const x=u-w*.28+i*w*.3;
    box(i?0xe9eceb:sky,x,2.75,v,w*.25,2.9,d*.72);
    box(grey,x,4.3,v,w*.16,.35,d*.4);
    if(detail)for(let j=0;j<5;j++)box(0x5a6a72,x-w*.08+j*w*.04,2.9,v+d*.365,w*.025,1.7,.05);
  }
  const rows=detail?4:2,size=detail?.62:1.24;
  for(let i=0;i<rows;i++)for(let j=0;j<rows;j++)
    k.shape(drum,i%2?0xe8b32a:0xf0c94a,u+w*.35,1.75+j*size*1.05,v-d*.3+i*size*1.1,w*.24,size,size);
  for(const s of [-1,1])box(steel,u+w*.35+s*w*.1,2.6,v,.12,2.8,d*.72);
  box(steel,u+w*.49,5,v-d*.3,.2,7.8,.2);
  // Yellow guard rail along the front.
  for(const y of [1.75,2.3])box(yellow,u,y,v+d/2,w,.09,.09);
  if(detail)for(let i=0;i<=10;i++)box(yellow,u-w/2+i*w/10,1.75,v+d/2,.09,1.2,.09);
  k.text('GAS BERTEKANAN TINGGI','#f4c21a','#1b1d20',u-w*.12,3.4,v+d*.37,w*.5,.5);
  light(0xfff3d6,u,4.6,v+d*.37,w*.3,.06,.1);
}

const bush=new THREE.IcosahedronGeometry(.5,0);
function station(m,signs,[x,n,a,key,size,code],detail){
  const k=kit(m,signs,x,-n,a,detail),{box,shape}=k,[W,D]=forecourts[size],b=brands[key];
  box(paving,0,.84,0,W*2,.55,D*2);
  box(asphalt,0,1.12,D*.25,W*1.9,.03,D*1.4);
  // Entrance and exit on either side of a planted strip with the price board.
  const strip=W*.78;
  box(0xc6c5bb,0,1.25,D-1.1,strip,.4,1.7);
  box(leafy,0,1.5,D-1.1,strip-.4,.3,1.3);
  // Wall along the back and both sides.
  box(0xd3d1c6,0,2,-D+.15,W*2,1.9,.24);
  const narrow=size===3;
  for(const s of narrow?[-1]:[-1,1])box(0xd3d1c6,s*(W-.12),1.8,-D*.42,.24,1.5,D*1.1);
  const cd=[12.5,10,8,17][size],cw=[25,19.5,13,12.5][size],cv=[2.6,1.8,1.6,-2][size],lanes=[[-8,0,8],[-6,0,6],[0],[0]][size];
  canopy(k,key,{v:cv,w:cw,d:cd,islands:lanes});
  const depth=[6,4.8,3.2,2.2][size],back=-D+.5+depth/2;
  if(narrow){
    compressors(k,0,back,W*1.8,depth);
    // The small white roof over the gate.
    box(white,5.6,4.7,9.2,6,.35,6.4);
    for(const s of [-1,1])for(const t of [-1,1])box(steel,5.6+s*2.7,2.8,9.2+t*2.9,.18,3.6,.18);
  }else if(key==='gas')compressors(k,W*.2,back,W*1.3,depth);
  if(narrow);
  else if(key==='gas')shop(k,key,-W*.7,back,W*.45,depth);
  else if(size===2)shop(k,key,0,back,W*1.5,depth);
  else{
    shop(k,key,-W*.3,back,W*1.15,depth);
    office(k,key,W*.62,back,W*.56,depth);
  }
  totem(k,key,code,.9-strip/2,D-1.2,[9.4,8.6,7.2,7.6][size]);
  if(!detail)return;
  for(let i=0;i<Math.floor(strip/1.5)-2;i++)shape(bush,[leafy,0x6aa544,0xb8443a][i%3],strip/2-.9-i*1.5,1.85,D-1.1,1.15,.9,1.05,i);
  for(let i=0;i<3;i++){
    box(0xe9ecec,strip/2-3.5+i*1.1,6.2,D-1.9,.09,10,.09);
    box([red,b.trim,white][i],strip/2-3.05+i*1.1,10.8,D-1.9,.8,.55,.03);
    if(!i)box(white,strip/2-3.05,10.4,D-1.9,.8,.28,.032);
  }
  // Painted arrows for the way in and out, and the lids of the tanks.
  for(const s of [-1,1]){
    const u=s*(W-(W-strip/2)/2);
    box(white,u,1.15,D-3.4,.28,.03,2.2);
    for(const t of [-1,1])k.turned(u+t*.3,D-(s<0?4.3:2.5),t*(s<0?-.7:.7)).box(white,0,1.15,0,.26,.03,1.1);
  }
  for(let i=0;i<3;i++)box([0x2b61b0,green,yellow][i],W*.72,1.14,-D*.1+i*1.5,.9,.04,.9);
  // Air and nitrogen, then parked motorcycles by the shop.
  if(size<2){
    box(0x2fa34a,W-1.3,2,D*.2,.9,1.8,.9);
    k.text('NITROGEN','#2fa34a','#fff',W-1.76,2.5,D*.2,.86,.4,-Math.PI/2);
    box(steel,W-1.1,2.6,D*.2-1.6,.09,3,.09);
  }
  if(size<2)for(let i=0;i<4;i++)motorcycle(box,-W*.84+i*1.05,back+depth/2+1.5,[red,coal,white,0x2a6da5][i]);
}

export function fuelCell(rows,detail){
  const m=builder(0,0),signs=signAtlas();
  for(const row of rows)station(m,signs,row,detail);
  const group=m.finish();
  signs.finish(group);
  return group;
}
// The forecourt of a rest area, on the plot that its own model draws.
export function restForecourt(m,signs,[x,n,a,,brand='pertamina'],detail){
  const k=kit(m,signs,x,-n,a,detail);
  canopy(k,brand,{u:-16,v:6,w:21,d:12,islands:[-7,0,7]});
  totem(k,brand,'',-3,17.5,9.4);
}
