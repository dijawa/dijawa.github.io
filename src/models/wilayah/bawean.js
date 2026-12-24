import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { local, sign } from '../bsd-landmarks.js';
import { hipped, round, row, wall } from '../kawasan/bogor.js';
import { airstrip, asphalt, ball, band, boat, concrete, cone, dark, drum, glass, grey, jetty, joglo, kerb, pi, plane, quay, ship, sides, tile, white, yellow } from './pulau/bagian.js';

const group='Bawean',cream=0xefe7d2,green=0x2d6a55,gold=0xd9a93a,bud=new THREE.OctahedronGeometry(.5,1);
export const plans={
  pelabuhanBawean:[643325,-36316,0,27,27,12,[[-11,-13,13,-13,13,13,-11,13]]],
  masjidSangkapura:[644416.5,-37126.5,-.42,32,31,26,[[-16,-15.5,16,-15.5,16,15.5,-16,15.5]]],
  harunThohir:[646535,-50365,0,28,17,8,[[-14,-8.5,14,-8.5,14,8.5,-14,8.5]]]
};
Object.assign(footprints,plans);

function port(k,p){
  const {box,detail,tree}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at);
  quay(k,path([[643360,-36432],[643349,-36398],[643302,-36372],[643289,-36298],[643327,-36251],[643332,-36222],[643341,-36222],[643346,-36255],[643356,-36330],[643368,-36432]]));
  jetty(k,path([[643408,-36745],[643385,-36640],[643364,-36430]]),9);
  jetty(k,path([[643336,-36224],[643322,-36210],[643302,-36201],[643262,-36199]]),7,{rail:white});
  // Breasting dolphins on both sides of the ferry.
  for(const [x,z] of [[643197,-36215],[643221,-36206],[643234,-36206],[643252,-36206],[643269,-36213],[643268,-36186]]){const [u,v]=at([x,z]);k.shape(drum,concrete,u,-3,v,5,8,5);}
  band(k,yellow,path([[643197,-36215],[643221,-36208],[643269,-36213]]),1,1.1);
  ship(k,...at([643230,-36196]),0,54,0x23497d);
  // Clay-roofed terminal between two lawns.
  box(cream,0,2.8,0,18,4.4,18);
  for(const s of sides){box(glass,0,2.8,s*9.1,13,2.2,.2);box(glass,s*9.1,2.8,0,.2,2.2,13);for(const t of sides)box(white,s*11,2.4,t*11,.5,4,.5);}
  joglo(k,0,0,22,22,4.8,tile);
  sign(k,wall(0,12.2,0,20),'PELABUHAN BAWEAN',4.1,1.1,'#1d4f9c',.6);
  for(const [x,z,w,d] of [[643332,-36341,22,12],[643327,-36288,17,18]]){const [u,v]=at([x,z]);box(0x7ea052,u,.95,v,w,.3,d);tree(u,v,6);if(detail)tree(u+6,v-3,5);}
  for(let i=0;i<(detail?9:4);i++)box([white,0x3a5b83,0xb93a32,grey][i%4],-17,1.6,-52+i*6.5,4.2,1.4,1.9);
  for(const [x,z,yaw,c] of [[643262,-36132,.1,0x2b66b0],[643265,-36300,1.2,0x3d8d57],[643400,-36420,1.5,0xd64035]])boat(k,...at([x,z]),yaw,12,c);
}

const roundTower=(k,x,z,y,h)=>{
  const {shape}=k;
  shape(drum,white,x,y+h/2,z,3,h,3);shape(drum,green,x,y+h*.6,z,3.3,h*.16,3.3);shape(drum,white,x,y+h,z,3.9,.4,3.9);
  shape(drum,white,x,y+h+1.2,z,2.2,2.4,2.2);shape(drum,green,x,y+h+1.5,z,2.3,1,2.3);
  shape(ball,white,x,y+h+2.7,z,2.6,2.6,2.6);shape(cone,gold,x,y+h+4.6,z,.4,1.5,.4);
};
// Three receding storeys under a dark steel dome, behind an arcade with a tiled gate.
function mosque(k){
  const {box,shape,detail}=k;
  box(0xd8d2c4,0,.4,0,32,.5,31);
  for(const [w,y,h] of [[23,.5,5.4],[20,6.4,4.2],[14,11,3.2]]){
    box(white,-2,y+h/2,-1,w,h,w);
    for(const s of sides)for(const f of [wall(-2,-1+s*w/2,s<0?pi:0,w),wall(-2+s*w/2,-1,s*pi/2,w)])
      row(k,f,Math.round(w/3.2),y+.7,1.6,h-1.5,{geo:round,color:0x4a2f26,trim:0xe7dcbc,step:3});
    box(green,-2,y+h+.15,-1,w+2.2,.3,w+2.2);box(white,-2,y+h+.45,-1,w+2.6,.4,w+2.6);
    for(const s of sides){box(0xe9e5da,-2,y+h+1.1,-1+s*(w/2+1),w+2,.9,.25);box(0xe9e5da,-2+s*(w/2+1),y+h+1.1,-1,.25,.9,w+2);
      for(let i=0,n=detail?6:2;i<=n;i++){const u=(i/n-.5)*(w+2);shape(bud,gold,-2+u,y+h+2,-1+s*(w/2+1),.8,1.1,.8);shape(bud,gold,-2+s*(w/2+1),y+h+2,-1+u,.8,1.1,.8);}}
  }
  shape(drum,white,-2,15.6,-1,8,2.2,8);shape(ball,0x554b4c,-2,20,-1,10.4,9.6,10.4);shape(cone,0x8a6a3e,-2,25.8,-1,1,2.6,1);
  if(detail)for(let i=0;i<16;i++){const a=i/16*2*pi;k.beam(0x6d6163,[-2+Math.cos(a)*5.1,18.6,-1+Math.sin(a)*5.1],[-2+Math.cos(a)*3.5,23.5,-1+Math.sin(a)*3.5],.07);}
  // Gate towards the square, striped black and white, with a gilded frame.
  const f=wall(15.4,0,pi/2,30),g=k.frame(15.4,0,pi/2);
  for(const s of sides){
    g(white,s*3.4,4,0,2.2,8,2.4);if(detail)for(let i=0;i<4;i++)g(0x232a2b,s*3.4,.9+i*.9,0,2.26,.4,2.46);
    g(white,s*9.4,3.8,0,9.8,.5,1.6);
    for(let i=0;i<4;i++){g(white,s*(5.6+i*2.7),2.1,0,.5,3.4,.9);g(green,s*(5.6+i*2.7),1,0,.56,.5,.96);}
    roundTower(k,15.4,s*14,.4,8.6);roundTower(k,13,s*4,.4,10.4);
  }
  g(0xc6a244,0,7.2,0,5,1.6,2.5);g(white,0,8.6,0,9.6,1.2,2.8);g(green,0,8,1.45,9,.22,.1);
  row(k,f,1,.5,4.2,6.2,{geo:round,color:0x3b4a45,trim:0xd6b24c,out:1.3});
  sign(k,wall(15.4,-9,pi/2,12),"MASJID JAMI' SA'ADATUDDARAIN",4.8,.8,'#2d6a55',1);
}

function airport(k,p){
  const {box,shape,detail,tree}=k,at=([x,z])=>local(p,x,z);
  airstrip(k,p,[646302,-50588],[647230,-50567],['09','27']);
  band(k,0x7b8486,[[646534,-50580],[646534,-50478]].map(at),17,.68);
  kerb(k,[[646484,-50481],[646584,-50481],[646584,-50401],[646484,-50401]].map(at),0x7b8486,.7);
  plane(k,...at([646530,-50440]),2.6,0x2b66b0);
  band(k,0x8b8f8c,[[646534,-50401],[646534,-50375]].map(at),5,.6);
  // Low terminal with a brown roof and a car park.
  box(cream,0,2.4,0,25,3.8,14);
  for(const s of sides){box(glass,0,2.3,s*7.1,19,2.2,.2);for(let i=0;i<6;i++)box(white,(i-2.5)*5,2.2,s*8.6,.4,3.8,.4);}
  hipped(k,0,0,27,16,4.4,4.2,0x6d4436,{over:1});
  sign(k,wall(0,9.6,0,24),'BANDARA HARUN THOHIR',5,1,'#ffffff',.6);
  kerb(k,[[646492,-50350],[646572,-50350],[646572,-50326],[646492,-50326]].map(at),asphalt,.6);
  const [sx,sz]=at([646592,-50369]);box(cream,sx,2,sz,15,3.2,11);hipped(k,sx,sz,16,12,3.8,3,0x6d4436);
  // Gate on the access road: a blue and red beam over a small guard tower.
  const [gx,gz]=at([646529,-50312]);
  for(const s of sides)box(grey,gx+s*12,3.4,gz,1.2,6.8,1.2);
  for(const s of sides){box(0xd8564a,gx+s*7,6.9,gz,13,1,1);box(0x2f7fb8,gx+s*12.4,7.6,gz,2.4,2,1.2);}
  box(0x2f7fb8,gx,7.7,gz,6.4,.9,1.1);box(white,gx,2,gz,3,3.6,2.6);box(dark,gx,4,gz,3.8,.4,3.4);box(white,gx,5.2,gz,1.8,2,1.6);
  sign(k,wall(gx,gz,0,24),'BANDAR UDARA HARUN THOHIR BAWEAN',6.9,.75,'#f2d24a',.62);
  band(k,asphalt,[[646529,-50326],[646529,-50296]].map(at),9,.6);
  for(let i=0;i<6;i++)for(const s of sides)tree(s*(21+i*7),25+i%2*8,5+i%3);
}

const round9=p=>(u,v)=>p.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);
export const rows=[
  {group,id:'pelabuhanBawean',name:'Pelabuhan Bawean · Sangkapura',alias:['Pelabuhan Sangkapura','Dermaga Bawean'],kind:'transit',h:11,pad:460,minY:-9,draw:port,view:{zoom:215,bearing:-30,pitch:27,scaled:false}},
  {group,id:'masjidSangkapura',name:"Masjid Jami' Sangkapura",alias:["Masjid Sa'adatuddarain Bawean"],kind:'landmark',h:28,pad:3,draw:mosque,view:{zoom:62,bearing:92,pitch:20,scaled:false}},
  {group,id:'harunThohir',name:'Bandara Harun Thohir',alias:['BXW','Bandara Bawean'],kind:'transit',h:10,pad:710,keep:round9([[57,-4,13],[-6,53,8]]),draw:airport,view:{zoom:135,bearing:28,pitch:24,scaled:false}}
];
export const stationSites={};
