import * as THREE from 'three';
import { builder, signPanel } from './venues.js';

const ivory=0xf1ebdb, tile=0xb65534, basalt=0x465260, glass=0x356780, brass=0xd29842;
const drum=new THREE.CylinderGeometry(.5,.5,1,28);
const globe=new THREE.SphereGeometry(.5,24,16);
const dome=new THREE.SphereGeometry(.5,24,10,0,Math.PI*2,0,Math.PI/2);
const hip=new THREE.ConeGeometry(.7071,1,4).rotateY(Math.PI/4);
const spire=new THREE.ConeGeometry(.5,1,8);
const leaf=new THREE.IcosahedronGeometry(.5,0);
const ring=new THREE.TorusGeometry(.5,.018,5,56);
const tau=Math.PI*2;

function kit(m,detail){
  const box=m.frame(0,0,0);
  const shape=(geo,color,x,y,z,w,h,d,angle=0)=>m.shape(geo,color,x,y,z,w,h,d,angle);
  function beam(color,a,b,r){
    const v=new THREE.Vector3(...a),end=new THREE.Vector3(...b),dir=end.clone().sub(v);
    const length=dir.length(),mid=v.add(end).multiplyScalar(.5);
    const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
    const rod=new THREE.CylinderGeometry(r,r,length,detail?7:4).applyQuaternion(q);
    shape(rod,color,mid.x,mid.y,mid.z,1,1,1);
    rod.dispose();
  }
  function text(name,x,y,z,w,angle=0,color='#24475c'){
    if(!detail || typeof document==='undefined')return;
    const sign=signPanel(name,color,w,w*.16);
    sign.position.set(x,y,z);
    sign.rotation.y=angle;
    m.group.add(sign);
  }
  function building(x,z,w,d,h,paint=ivory,cap=tile,angle=0,base=.4){
    const front=m.frame(x,z,angle);
    front(paint,0,base+h/2,0,w,h,d);
    if(cap)shape(hip,cap,x,base+h+Math.min(h*.3,4),z,w+2,Math.min(h*.6,8),d+2,angle);
    else front(basalt,0,base+h,0,w+.6,.55,d+.6);
    const floors=Math.max(1,Math.round(h/4));
    for(const side of [-1,1]){
      if(!detail){front(glass,0,base+h*.5,side*d/2,w*.9,h*.58,.24);continue;}
      for(let k=0;k<floors;k++){
        front(glass,0,base+h*(k+.53)/floors,side*d/2,w*.94,h*.63/floors,.21);
        if(!cap)front(paint,0,base+h*(k+.2)/floors,side*(d/2+.3),w,.3,.9);
      }
      const spans=Math.max(1,Math.floor(w/4));
      for(let k=0;k<=spans;k++)front(paint,(k/spans-.5)*w*.95,base+h/2,side*(d/2+.1),cap?1.1:.44,h,.45);
    }
  }
  function tree(x,z,h=9){
    box(0x694839,x,h*.34,z,.55,h*.68,.55);
    shape(leaf,Math.sin(x)>0?0x3a7241:0x629548,x,h*.8,z,h*.68,h*.8,h*.66);
  }
  function lake(x,z,w,d){
    shape(drum,0xb4ba94,x,.65,z,w+3,.8,d+3);
    m.shape(drum,0x338d9b,x,1,z,w,.3,d,0,true);
  }
  return {box,beam,shape,building,tree,lake,text,detail};
}

function heritage(k,id){
  const {box,building,shape,text,detail}=k;
  if(id==='bahari'){
    for(let i=-1;i<=1;i++){
      building(0,i*20,114-Math.abs(i)*17,14,9,0xe3dac6,0x9e432d);
      for(let j=-4;j<=4;j++)box(0x42645b,j*10,2.6,i*20+7.4,3.3,4,.4);
    }
    building(52,19,11,12,18);
    return;
  }
  const bank=id==='bank';
  const w=bank?78:99,h=bank?16:13;
  box(0xb5ad9b,0,.65,0,w+4,.7,79);
  building(0,0,w,bank?21:25,h,ivory,bank?0x747e75:tile);
  for(const s of [-1,1]){
    building(s*(w/2-7),-22,14,35,h-1,ivory,bank?0x747e75:tile);
    if(bank)building(s*(w/2-7),6,17,18,18,ivory,0x6c7a72);
  }
  if(bank)building(0,-38,w,13,14,ivory,0x626e68);
  box(ivory,0,h*.5,12,23,h,5);
  box(0x405850,0,h*.46,14.6,18,h*.85,.4);
  for(let i=-3;i<=3;i++)shape(drum,ivory,i*3.3,h*.46,15.4,1.1,h*.92,1.1);
  box(ivory,0,h,15,24,1.6,4);
  shape(hip,ivory,0,h+2.9,14,24,5,5);
  if(!bank){
    shape(drum,ivory,0,24,0,6,8,6);
    shape(dome,0x344b4e,0,28,0,7,7,7);
    shape(spire,brass,0,34,0,1,6,1);
    if(detail)for(let i=-4;i<=4;i++)box(0x2f5448,i*9,2.8,12.9,3.5,5,.55);
  }
  text(bank?'BANK INDONESIA':'MUSEUM SEJARAH JAKARTA',0,h,17.1,13);
}

function wheel(k,x,z,r){
  const {shape,beam,box,detail}=k,y=r+5;
  for(const s of [-1,1]){
    shape(ring,ivory,x,y,z+s*1.7,2*r,2*r,20);
    for(const t of [-1,1])beam(0xc34831,[x+t*r*.49,1,z+s*5],[x,y,z+s*2],.78);
  }
  const n=detail?24:12;
  for(let i=0;i<n;i++){
    const u=tau*i/n,a=x+Math.cos(u)*r,b=y+Math.sin(u)*r;
    beam(ivory,[x,y,z],[a,b,z],.17);
    box([0xd34832,0xe3aa35,0x2688ab][i%3],a,b-1,z,2.7,2.4,4.3);
    box(0x385562,a,b-.8,z,2.82,1,4.35);
  }
  shape(globe,brass,x,y,z,6,6,5);
}

function leisure(k,id){
  const {box,shape,beam,tree,building,lake,detail,text}=k;
  if(id==='dufan'){
    shape(drum,0xc5b095,-47,.81,-7,60,.95,53);
    box(0xb5a184,4,.94,31,154,.5,6);
    box(0xb5a184,-47,.93,18,7,.48,28);
    wheel(k,-47,-7,27);
    for(let i=0;i<4;i++){
      const x=38+i*14,h=12+5*Math.cos(i*2);
      shape(drum,0xffddb2,x,h/2,42,10,h,10);
      shape(spire,i%2?0x298bb9:tile,x,h+5,42,12,11,12);
    }
    const n=detail?100:42;
    const point=t=>[41+56*Math.cos(t),15+10*Math.cos(3*t)+3*Math.sin(t*5),-18+30*Math.sin(t*2)];
    for(let i=0;i<n;i++){
      const a=point(tau*i/n);
      beam(0xc53928,a,point(tau*(i+1)/n),.88);
      if(i%2===0)beam(0x28687d,[a[0],.4,a[2]],a,.42);
    }
    text('DUNIA FANTASI',58,10,48,25);
  }else if(id==='keong'){
    shape(drum,0xd5bf94,0,3,0,76,6,45);
    for(let i=0;i<9;i++){
      const size=47-4*i;
      shape(dome,i%2?0xf6b720:0xe5a122,-14+5.8*i,5,0,size*.71,size*1.4,size);
    }
    for(let i=0;i<4;i++)shape(globe,i%2?0xe7b839:0xbb7117,-14,13,19+i*.65,24-5*i,24-5*i,8);
    box(glass,13,4,19,28,6,4);
    text('KEONG EMAS',14,5,21.2,18);
  }else if(id==='pagoda'){
    shape(drum,0xded6c1,0,1.4,0,33,2.8,33);
    for(let i=0;i<8;i++){
      const w=17-i*1.12,y=3+i*4.6;
      shape(drum,0xb23121,0,y+2,0,w,4.2,w);
      shape(spire,0x324e50,0,y+5,0,w+6,4.5,w+6);
      for(let j=0;j<8;j++){
        const a=tau*j/8;
        miter(a,w,y);
      }
    }
    function miter(a,w,y){
      const dir=[Math.sin(a),Math.cos(a)];
      box(brass,dir[0]*w/2,y+1.7,dir[1]*w/2,.5,3.4,.5);
      if(detail)shape(globe,brass,dir[0]*(w+6)/2,y+3,dir[1]*(w+6)/2,.85,1.2,.85);
    }
    shape(spire,brass,0,43,0,2,9,2);
  }else if(id==='breeze'){
    lake(0,-3,80,45);
    for(const side of [-1,1])for(let i=-2;i<=2;i++){
      const x=23*i,z=side*(35-1.4*i*i);
      building(x,z,20,14,7+i%2,0xb69671,0x525758,-side*i*.09);
      box(0xe7dcca,x,.85,z-side*9,22,1.1,5);
    }
    box(0x956037,-10,1.8,0,4,1,53);
    text('THE BREEZE',0,7,43,16);
  }else if(id==='devoyage'){
    lake(0,0,72,24);
    for(let i=-4;i<=4;i++)building(i*8,-18,7.7,10,8+2*Math.cos(i),[0xe5bc68,0x83a6ab,0xd18468][(i+6)%3],tile);
    for(const s of [-1,1])for(const t of [-1,1])beam(basalt,[s*7,0,22+t*7],[0,33,22],.72);
    for(let i=0;i<3;i++)box(basalt,0,9+i*10,22,12-i*4,.92,12-i*4);
    building(-30,18,10,10,13);
    for(const s of [-1,1])beam(ivory,[-30-s*7,6,24],[-30+s*7,20,24],.65);
  }else{
    const zoo=id==='ragunan',orchard=id==='mekarsari',garden=id==='botanical';
    if(!orchard && !zoo)lake(0,0,garden?89:64,garden?57:36);
    for(let i=0;i<(detail?40:20);i++){
      const a=tau*i/(detail?40:20);
      tree((65+4*Math.cos(i*5))*Math.cos(a),(45+4*Math.sin(i*7))*Math.sin(a),7+4*Math.sin(i*2)**2);
    }
    for(let i=0;i<32;i++){
      const a=tau*i/32;
      beam(0xc8bea1,[57*Math.cos(a),.6,39*Math.sin(a)],[57*Math.cos(a+tau/32),.6,39*Math.sin(a+tau/32)],1.5);
    }
    if(garden){
      for(let i=-2;i<=2;i++)building(i*13,-36,12,9,i===0?10:6,ivory,0x52634b);
      for(let i=0;i<25;i++)shape(drum,0x689941,32*Math.sin(i*3),1.3,18*Math.cos(i*7),2,.12,2);
      box(0x994d3b,25,1.7,0,4,1,57);
    }else if(zoo){
      lake(-28,0,39,27);
      for(let i=-2;i<=2;i++){
        const x=i*19;
        shape(drum,0xe1caa3,x,3.5,-28,13,7,13);
        shape(spire,0x826546,x,9,-28,18,6,18);
        for(let j=0;j<6;j++)box(0x574739,x+6.5*Math.sin(j*tau/6),4,-28+6.5*Math.cos(j*tau/6),.68,7,.68);
      }
      for(const [x,z] of [[16,-8],[34,3],[13,9]]){
        const skin=0x87817d;
        shape(globe,skin,x,3,z,4,4.3,6);
        shape(globe,skin,x,3.7,z+2.7,3.2,3,3);
        for(const s of [-1,1]){
          shape(globe,skin,x+s*1.7,4,z+2.4,2,2.8,1.2);
          for(const u of [-1,1])shape(drum,skin,x+s,1.5,z+u*1.35,.9,2.5,.9);
        }
        beam(skin,[x,4,z+3],[x,1.5,z+4.8],.44);
      }
      for(const x of [-27,27]) {
        box(0x806447,x,5,29,3,10,3);
        shape(leaf,0x589253,x,12,29,10,6,10);
      }
      box(0x416948,0,9,29,56,4,2);
      text('RAGUNAN',0,9,30.2,23);
    }else if(orchard){
      lake(0,1,73,33);
      for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)tree(i*11,26+j*7,7);
      for(let i=0;i<6;i++)box(0xb98e5c,0,2+i*3,-28,32-i*4,3.2,22-i*2);
      box(0x6bc2cd,0,9,-16,5,17,1);
      for(let i=0;i<3;i++)shape(globe,[tile,brass,0x648936][i],24+7*i,5,-22,8,9,8);
    }else{
      for(let i=-3;i<=3;i++)for(let j=0;j<3;j++){
        const x=i*10,z=-31+9*j;
        box(0xb7814f,x,4,z,.5,7,.55);
        if(i<3)beam(0x8b6030,[x,5,z],[x+10,5,z],.24);
        if(j<2)beam(0x8b6030,[x,5,z],[x,5,z+9],.24);
        if(detail)tree(x+2,z,4.4);
      }
      for(let j=0;j<5;j++)box([0x6a9c4a,0x9dba51][j%2],-8,1.1,j*4+22,60,.6,3.8);
      for(let i=-4;i<=4;i++)beam(ivory,[i*8,1,-25],[i*8+5,7+3*Math.cos(i),-34],.6);
      building(40,15,17,10,8,0xc99267,0x56636e);
      for(let i=0;i<4;i++)box([tile,brass,glass,0x5f946d][i],50,3+i*2,16,3,2.5,10);
    }
  }
}

function campus(k,id){
  const {box,shape,building,text}=k;
  if(id==='rector'){
    building(0,0,39,39,29,0xb16c4f,null);
    for(let i=0;i<3;i++)shape(hip,0x643e36,0,33+6*i,0,48-i*13,11,48-i*13);
    for(const s of [-1,1])for(let i=-2;i<=2;i++)
      box(0xbf7754,i*8,15,s*20,1.9,30,1.5);
    text('UNIVERSITAS INDONESIA',0,24,21,21);
  }else{
    for(const s of [-1,1]){
      building(s*35,0,19,103,19,0xd8ab85,null);
      building(0,s*46,53,13,17,0xe8c8a6,null);
    }
    for(let i=-20;i<=20;i++)box(0xb47856,2*i,12,54,.9,22,2);
    box(0xb47856,0,23,54,83,1.2,3);
    text('UIII',0,17,55.3,15);
  }
}

function hotel(k,id){
  const {building,box,lake,tree,text}=k;
  if(id==='aston'){
    for(const side of [-1,1])building(side*32,0,20,64,24,0xdec594,tile);
    building(0,-23,46,18,18,ivory,tile);
    lake(0,10,24,39);
    for(let i=-2;i<=2;i++)tree(-17,9+i*9,7);
    text('ASTON BOGOR',0,14,-13.6,16);
    return;
  }
  const hilton=id==='hilton',h=hilton?63:68,base=hilton?1:22,w=47;
  building(0,0,w,17,h,hilton?0x937458:ivory,null,0,base);
  for(let i=-2;i<=2;i++)box(hilton?0x543f37:0x496881,i*w/5,h/2+base,9.2,1.8,h,1);
  box(glass,0,h+base,0,w+1,5,18.5);
  text(hilton?'DoubleTree':'NOVOTEL',0,h+base,9.4,18);
}

export function destination(site,detail){
  const m=builder(site.x,site.z),k=kit(m,detail);
  site.draw(k,site.id);
  const g=m.finish();
  g.name=site.name;
  g.rotation.y=site.angle;
  return g;
}
export {heritage,leisure,campus,hotel};
