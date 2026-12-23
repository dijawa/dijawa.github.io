import { apron } from './airfield.js';
﻿import * as THREE from 'three';
import { glow, wordmark } from './bumn/kit.js';

const silver=0xd7dddf,white=0xf2f0e6,glass=0x315468,red=0xa34d30,steps=0x9da3a3;
const roof=new THREE.ConeGeometry(.7071,1,4).rotateY(Math.PI/4);
const barrel=new THREE.CylinderGeometry(.5,.5,1,24,1,false,0,Math.PI).rotateZ(Math.PI/2);
const round=new THREE.CylinderGeometry(.5,.5,1,16);
const body=new THREE.SphereGeometry(.5,16,8);

// The orientation comes from the timetable trace. Leave the central pair of
// through tracks clear of supports and put the ticket hall on the land side.
// Options: at/wide/d place the ticket hall; far moves it beyond other tracks;
// bend follows a platform kink [along,across]; canopy limits the platform roof;
// cap is the roof over a bridge concourse; depth is the reserved half depth.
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
  'Bekasi':['bekasiRail',0xd9532c,184,'bridge',-1,{at:46,wide:86,depth:44}],
  'Cikarang':['cikarangRail',0x436c9a,174,'vault',1],
  'Rangkasbitung':['rangkasRail',0x306278,188,'vault',-1],
  'Bandara Soekarno-Hatta':['airportRail',0x3e899d,152,'airport',1],
  'Citeras':['citerasRail',0x3f7f6a,132,'gable',1,{wide:30}],
  'Maja':['majaRail',0x3a6f9c,200,'bridge',1,{cap:'vault'}],
  'Cikoya':['cikoyaRail',0xa8602f,132,'gable',1,{wide:32,d:9}],
  'Tigaraksa':['tigaraksaRail',0x3c7a86,140,'bridge',1,{cap:'hip',wide:46,d:8}],
  'Tenjo':['tenjoRail',0x4f7f4c,132,'gable',-1,{wide:34,at:8}],
  'Daru':['daruRail',0x9a5a36,132,'gable',-1,{wide:30}],
  'Cilejit':['cilejitRail',0x2f7f8c,136,'flat',-1,{wide:36}],
  'Parung Panjang':['parungRail',0x35698f,152,'bridge',1,{cap:'hip'}],
  'Jatake':['jatakeRail',0xb0793a,148,'bridge',1,{cap:'flat',far:50,depth:70}],
  'Cicayur':['cicayurRail',0x56833f,132,'flat',1,{wide:30,d:9}],
  'Tanah Tinggi':['tinggiRail',0xb0602f,136,'gable',1],
  'Batu Ceper':['ceperRail',0x2f7a92,132,'bridge',1,{cap:'vault',far:51,depth:66,bend:[[-66,0],[0,0],[27,-5.1],[66,-5.1]]}],
  'Poris':['porisRail',0x7a5a9a,132,'gable',-1,{wide:30,at:-24,d:9}],
  'Bojonggede':['bojongRail',0x3f8450,140,'gable',1,{wide:36,at:-10,d:6.4,skybridge:-24}],
  'Cilebut':['cilebutRail',0xb8743a,140,'gable',1,{wide:38,at:6,bend:[[-70,3],[-8,0],[70,0]]}],
  'Pondok Rajeg':['rajegRail',0x3a86a0,132,'flat',1,{wide:44}],
  'Cibinong':['cibinongRail',0xa5512f,132,'gable',1,{wide:34,at:-4}],
  'Nambo':['namboRail',0x5b7d8f,136,'gable',-1,{wide:44}],
  'Kranji':['kranjiRail',0x3a6ca0,144,'bridge',1,{cap:'hip'}],
  'Bekasi Timur':['timurRail',0xa9b7bd,144,'bridge',1,{cap:'flat',bend:[[-72,0],[0,0],[32,-1.1],[72,-1.1]]}],
  'Tambun':['tambunRail',0x2f7f74,136,'bridge',1,{cap:'vault',d:9}],
  'Cibitung':['cibitungRail',0x4a7fae,132,'bridge',1,{cap:'flat',canopy:[-46,66]}],
  'Metland Telagamurni':['telagaRail',0x6a8f3f,140,'bridge',-1,{cap:'hip'}],
  'Harjamukti':['harjamuktiRail',0xb93a33,136,'lrt',1],
  'Jatibening Baru':['jatibeningRail',0xb93a33,136,'lrt',-1],
  'Cikunir 1':['cikunirSatu',0xb93a33,136,'lrt',-1,{at:-26,bend:[[-68,0],[0,0],[68,-2.4]]}],
  'Cikunir 2':['cikunirDua',0xb93a33,136,'lrt',-1],
  'Bekasi Barat':['bekasiBarat',0xb93a33,136,'lrt',-1,{at:-26,bend:[[-68,0],[0,0],[33,-6.6],[68,-8.4]]}]
};
// Local pieces between the kinks, each with its own frame along the track.
function pieces(bend,length,draw){
  const path=bend??[[-length/2,0],[length/2,0]];
  for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],[u,v]=path[i];
    draw((a+u)/2,(b+v)/2,Math.hypot(u-a,v-b),-Math.atan2(v-b,u-a));
  }
}

// The viaduct and its rails belong to the transit layer. Everything here
// wraps around that deck at its fixed elevation.
function lrtStation(k,name,accent,length,side,{at=0,bend}){
  const {box,shape,building,text,detail,frame}=k;
  pieces(bend,length,(x,z,len,yaw)=>{
    const f=frame(x,z,yaw);
    f(0xaab2b4,0,12.75,0,len+.6,1.1,15.8);
    for(const s of [-1,1]){
      f(0xd0d2cd,0,14.02,s*5.9,len,1.44,3.9);
      f(0xffc54a,0,14.76,s*4.2,len,.05,.26);
      f(white,0,15.4,s*8,len+.4,3.4,.3);
      f(accent,0,17.3,s*8,len+.4,.5,.42);
      const n=Math.max(1,Math.round(len/(detail?8.5:22)));
      for(let i=0;i<=n;i++){
        f(white,(i/n-.5)*(len-1),17,s*7.7,.4,5,.4);
        if(i%3===0)f(0xb5bbbb,(i/n-.5)*(len-3),6.2,s*6.9,1.5,12.4,1.5);
      }
      if(detail)for(let u=-len/2+6;u<len/2-3;u+=11)f(0x47545c,u,15.1,s*6.9,2.6,.6,.7);
    }
    shape(barrel,0xd9dee0,x,19.1,z,bend?len+1.6:len,6.6,18.4,yaw);
    f(glass,0,22.35,0,len*.94,.3,3);
    if(detail)for(let u=-len/2+4;u<len/2;u+=11)
      for(const s of [-1,1])f(accent,u,19.3,s*9.2,1.2,1,.4);
  });
  // Paid concourse under the platforms, with its street entrance.
  const z=side*15.3;
  building(at,0,52,16.6,4.6,white,null,0,7.5);
  box(accent,at,12.35,side*8.5,53,.6,.6);
  building(at-10,z,15,9.6,12,white,null);
  box(accent,at-10,13,z,16,.7,10.6);
  box(glass,at+6,9.6,side*12,16,3.6,4);
  box(glass,at+7,6,z+side*2.4,18,3.2,.3);
  box(steps,at+7,4.4,z,20,.5,4.6);
  for(let i=0;i<3;i++)box(silver,at+(i*8),2.2,z,.7,4.4,.7);
  text('STASIUN LRT '+name.toUpperCase(),at+7,15.4,side*8.3,19,side<0?Math.PI:0,'#b93a33');
}

// Bekasi: a wide concourse above all tracks, east of the middle of the
// platforms, under one long wave of silver roof with four skylight strips.
const wave=(()=>{
  const n=20,y=t=>4.6*Math.sin(Math.PI*Math.min(1,t*.8+.12))+.35*Math.cos(t*8*Math.PI),top=Array.from({length:n+1},(_,i)=>new THREE.Vector2(i/n-.5,y(i/n)));
  const shape=new THREE.Shape([...top,...top.slice().reverse().map(p=>new THREE.Vector2(p.x,p.y-.8))]);
  return Object.assign(new THREE.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}).translate(0,0,-.5).rotateY(Math.PI/2),{height:y});
})();
function bekasiHall(k){
  const {box,shape,beam,detail,m}=k,u=48,v=-11.5,w=60,d=55,orange=0xd9532c;
  box(0xb9bdbb,u,8.7,v,w,1,d);
  for(const s of [-1,1]){
    box(0xe9ebe8,u,10.4,v+s*d/2,w,2.6,.6);box(0xe9ebe8,u+s*w/2,10.4,v,.6,2.6,d);
    box(orange,u,9,v+s*(d/2+.1),w,.5,.7);
    // Glazed upper wall, lit from inside at night.
    const face=m.frame(u,v,s>0?0:Math.PI),n=detail?12:4;
    for(let i=0;i<n;i++)face(glass,((i+.5)/n-.5)*w,13.2,d/2-.3,w/n-.5,3.2,.3);
    m.frame(u,v,s>0?0:Math.PI,6)(0xf0d9a4,0,13.2,d/2-.7,w-1,2.6,.2);
    glow(k,{x:u,z:v+s*(d/2-.12),yaw:s>0?0:Math.PI},0,11.9,0,w-1,2.7,15);
    glow(k,{x:u+s*(w/2-.12),z:v,yaw:s*Math.PI/2},0,11.9,0,d-1,2.7,14);
    const end=m.frame(u,v,s*Math.PI/2);
    for(let i=0;i<n;i++)end(glass,((i+.5)/n-.5)*d,13.2,w/2-.3,d/n-.5,3.2,.3);
  }
  shape(wave,0xcfd3d2,u,14.6,v,w+7,1,d+8);
  for(const t of [.2,.42,.58,.8]){
    const y=14.9+wave.height(t),z=v-(t-.5)*(d+8);
    box(glass,u,y,z,34,.7,1.9);
    // The hall lights shine through the panes after dark.
    const j=m.next;m.c.setHex(glass);
    for(const [a,b] of [[0,1],[1,1],[1,0],[0,0]])m.vertex(u+(a-.5)*33.4,y+.37,z+(b-.5)*1.6,a*17,.5,2);
    m.indices.push(j,j+1,j+2,j,j+2,j+3);
  }
  // Columns only between the tracks and along both edges.
  for(const z of [-37,-7.7,7.7,15.2])for(let i=0;i<(detail?6:3);i++){
    const x=u-w/2+2+i*(w-4)/(detail?5:2);box(silver,x,4.3,z,1,8.4,1);
  }
  if(detail)for(let i=0;i<7;i++)for(const s of [-1,1]){const x=u+(i/6-.5)*(w-2),z=v+s*(d/2+.4);beam(white,[x,9,z],[x,14.6,z+s*2.6],.22);}
  // Stair from the forecourt, between orange pylons under its own canopy.
  const z=-36;
  for(let i=0;i<9;i++)box(steps,16-i*2,8-i*.95,z,2.1,.9,7);
  for(const s of [-1,1]){beam(silver,[17,10,z+s*3.6],[-1,1.6,z+s*3.6],.16);box(orange,-2.6,4,z+s*4.3,1.6,8,1.4);}
  box(white,-2.6,7.4,z,1.2,1.2,7.4);beam(silver,[-6,9,z],[18,14,z],.5);
  for(let i=0;i<8;i++)box(0xdde0de,-4+i*2.9,9.8+i*.62,z,3,.35,10);
  for(const s of [-1,1])wordmark({...k,detail:true},'STASIUN BEKASI',u,11.2,v+s*(d/2+.8),3,s>0?0:Math.PI,'#d0321c');
}

export function station(k,id){
  const {box,shape,building,text,detail,frame}=k;
  const [name,[,accent,length,style,side,opt={}]]=Object.entries(stations).find(([,p])=>p[0]===id);
  if(style==='lrt')return lrtStation(k,name,accent,length,side,opt);
  const classic=style==='heritage',modern=['vault','bridge','airport','hub'].includes(style);
  const width=modern?23:16;
  if(style==='airport')for(const s of [-1,1]){
    box(0x807e77,0,.87,s*2.05,185,1.2,3.8);
    for(const r of [-1,1])box(silver,0,1.5,s*2.05+r*.75,185,.15,.11);
  }
  if(opt.bend||opt.canopy)pieces(opt.bend,length,(x,v,len,yaw)=>{
    const f=frame(x,v,yaw),[a,b]=opt.canopy??[-len/2,len/2];
    for(const s of [-1,1]){
      f(0xaba49a,0,1.46,5.9*s,len+.5,1.9,3.9);
      f(0xffc54a,0,2.48,4.18*s,len,.09,.26);
      f(silver,(a+b)/2,7.7,6*s,b-a+.5,.55,5);
      if(!modern)shape(roof,accent,x+6*s*Math.sin(yaw),8.85,v+6*s*Math.cos(yaw),len,2.4,6,yaw);
      if(detail)for(let i=a+4;i<b;i+=8){
        f(white,i,5,7*s,.35,5.3,.38);
        f(accent,i,7.3,6*s,.36,.3,4.8);
        f(accent,i,2.84,6.5*s,2,.8,.61);
      }
    }
  });
  else for(const s of [-1,1]){
    box(0xaba49a,0,1.46,5.9*s,length,1.9,3.9);
    box(0xffc54a,0,2.48,4.18*s,length,.09,.26);
    box(silver,0,7.7,6*s,length,.55,5);
    if(detail)for(let i=-length/2+4;i<length/2;i+=8){
      box(white,i,5,7*s,.35,5.3,.38);
      box(accent,i,7.3,6*s,.36,.3,4.8);
      box(accent,i,2.84,6.5*s,2,.8,.61);
    }
  }
  if(id==='bekasiRail')return bekasiHall(k);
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
    if(opt.cap==='vault')shape(barrel,0x8fa6b2,0,14.3,0,51,8,29);
    if(opt.cap==='hip')for(const x of [-17,0,17]){
      shape(roof,0x8b989c,x,16.8,0,17.6,5.2,31);
      box(accent,x,14.4,0,17.4,.6,31.4);
    }
    if(opt.cap==='flat'){
      box(white,0,15.3,0,40,2,20);
      box(0xd9dedf,0,16.7,0,55,.8,31);
      box(accent,0,16.6,0,55.6,.45,31.6);
      for(const x of [-18,-6,6,18])box(glass,x,17.2,0,5,.4,23);
    }
  }else if(classic){
    shape(roof,red,0,10,0,length*.82,5,18);
    for(const x of [-28,28])shape(roof,red,x,13,0,17,6,18);
  }else if(!opt.bend){
    if(style==='gable')for(const s of [-1,1])shape(roof,accent,0,8.85,s*6,length,2.4,6);
  }
  if(id in extras)return hall(k,name,accent,style,side,opt,width);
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

// Ticket hall of the outer stations, kept inside the room beside the line.
const extras=Object.fromEntries(Object.values(stations).filter(p=>p[5]).map(p=>[p[0],true]));
function hall(k,name,accent,style,side,{at=0,wide=style==='bridge'?54:46,d=11,far,skybridge},width){
  const {box,shape,building,text,detail}=k;
  const inner=width/2+.5,z=side*(far??inner+d/2),turn=side<0?Math.PI:0;
  const title='STASIUN '+name.toUpperCase();
  if(far){
    // The link clears the parallel tracks; its legs stand at both ends.
    const end=far-14,mid=(13+end)/2;
    building(at,z,42,28,14,white,null);
    box(0xd9dedf,at,15,z,44,.8,30);
    box(accent,at,14.8,z,44.8,.4,30.8);
    for(const x of [-13,0,13])box(glass,at+x,15.6,z,5,.5,20);
    text(title,-15,11,side*14.4,17,turn);
    box(glass,at,8,z+side*14.2,30,11,.5);
    box(white,at,4.6,z+side*15.4,34,.5,3);
    box(glass,at,10.3,side*mid,8,4,end-13);
    box(accent,at,12.6,side*mid,9,.5,end-13);
    for(const s of [-1,1])box(white,at+s*3.2,4.4,side*(end-1.4),1,8,1.4);
    text(title,at,12.4,z+side*14.8,24,turn);
    return;
  }
  const front=z+side*d/2,h=style==='bridge'?9:style==='flat'?6.4:5.6;
  building(at,z,wide,d,h,white,null);
  if(style==='bridge')box(accent,at,h+.9,z,wide+1.4,.7,d+.8);
  else if(style==='flat'){
    box(glass,at,h+1,z,wide*.86,1.3,d*.7);
    box(white,at,h+2,z+side*.6,wide+7,.7,d+3.4);
    box(accent,at,h+2.45,z+side*.6,wide+7.4,.3,d+3.8);
    for(const s of [-1,1])box(accent,at+s*(wide/2+2.6),4.2,front+side*1.2,.7,8.4,.7);
  }else{
    shape(roof,accent,at,h+2.1,z,wide+2,3.6,d+1.6);
    shape(roof,accent,at,h+3,z+side*.7,wide*.36,4.4,d+1.6);
  }
  box(accent,at,style==='bridge'?6:5.1,front+side*.4,Math.min(wide,24),2.9,.8);
  box(white,at,3.5,front+side*1.3,wide*.72,.35,2.6);
  if(detail)for(const s of [-1,0,1])box(silver,at+s*wide*.33,1.9,front+side*2.3,.25,3.2,.25);
  text(title,at,style==='bridge'?6:5.1,front+side*.95,Math.min(18,wide*.55),turn);
  if(skybridge!==undefined){
    box(silver,skybridge,8.6,0,4.4,.5,25);
    box(glass,skybridge,9.9,0,4,2,25);
    box(accent,skybridge,11.3,0,5.2,.4,26);
    for(const s of [-1,1])building(skybridge,s*12.4,6,4.6,11,white,null);
  }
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
  box(0x606970,0,.65,-106,w,.8,93);
  box(white,0,10,-60,w*.86,1,24);
  for(let i=-8;i<=8;i++){
    const x=i*w/20;
    box(silver,x,5,-66,1.4,10,1.4);
    if(detail)for(let j=0;j<8;j++){
      const u=x+(j-4)*3.2;
      box(white,u,1.1,-130,.16,.1,19);
      if((i+j)%3)box([white,glass,red,silver][(i+j+12)%4],u+1.5,1.94,-134,2,1.64,4.6);
    }
  }
  apron(k,id);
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
    if(detail){
      box(glass,x,6.8,95,7,5,9);
      box(silver,x-3,4.4,100,2,7,2);
      k.light(0xffefce,x,9.6,95,4,.6,1);
    }
  }
  text('TERMINAL '+id.slice(-1),0,14,modern?46.8:32.8,47);
}
