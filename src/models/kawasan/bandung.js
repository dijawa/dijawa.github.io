import * as THREE from 'three';
import { grow, mass, rect, vec, walls } from '../bumn/kit.js';
import { at, glaze, local, shrub, sign, soft, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { gable } from '../roofs.js';
import { circle, columns, facet, hipped, pitched, round, row, slab, spot, steps, wall } from './bogor.js';

// Landmarks of Bandung and the Whoosh stations after photos and satellite
// imagery. Outlines are from OpenStreetMap; most heights are estimates.
export const plans={
  sate:[86727.0,79751.0,0.0,116.0,78.0,20.0,[[-58.0,39.0,-58.0,-39.0,58.0,-39.0,58.0,39.0]]],
  raya:[85336.3,81851.7,1.1958,104.1,100.3,5,[[-32.8,-49.8,11.9,-50.2,12.8,16.5,51.5,16.6,52.0,50.2,-51.7,50.2,-52.0,17.1,-31.9,16.9]]],
  merdeka:[85706.7,81789.3,1.2465,63.1,41.1,5,[[27.9,-15.1,31.6,14.4,17.8,15.9,15.6,20.4,13.1,20.5,10.0,20.4,6.8,18.3,-11.1,20.5,-16.7,18.7,-20.8,15.7,-23.4,11.5,-28.4,-5.0,-31.6,-10.8,-29.9,-15.1,-30.5,-16.8,-13.7,-20.5,-7.4,3.7,1.3,2.0,0.7,-9.1,21.9,-12.5,21.9,-14.4]]],
  merdekaHall:[85675.7,81774.3,1.4434,75.8,40.6,5,[[36.9,-20.3,37.9,20.3,27.2,19.9,27.6,-4.7,12.1,-5.1,11.7,10.5,-37.6,10.2,-37.9,-20.3]]],
  homann:[85795.3,81867.5,-0.0508,81.5,26.7,15,[[40.7,-12.6,40.3,13.4,-29.4,9.8,-29.3,13.4,-35.2,13.1,-34.8,10.1,-40.7,9.8,-40.4,-6.1,8.5,-3.3,8.3,-6.8,32.2,-5.7,33.0,-13.4]]],
  stasiunBdg:[84905.0,81020.0,-0.045,200.0,124.0,14.0,[[-100.0,62.0,-100.0,-62.0,100.0,-62.0,100.0,62.0]]],
  tsm:[88657.1,82179.0,1.1028,225.5,195.1,5,[[-67.1,-27.2,35.7,-57.2,43.1,-31.0,47.5,-32.6,40.7,-59.1,47.3,-61.7,61.9,-87.7,95.8,-97.6,112.8,-88.8,112.8,82.1,63.8,97.6,41.9,22.8,24.9,12.8,-21.1,30.0,-17.3,44.1,-75.9,65.1,-96.7,70.9,-111.2,69.6,-112.8,40.5,-80.4,34.1,-80.2,29.3,-77.8,23.5,-71.5,20.3,-64.4,20.0,-56.2,23.2,-52.3,21.9]]],
  tsmEast:[88703.0,82290.0,1.3454,273.0,102.3,5,[[119.1,-51.2,133.1,-37.3,136.5,40.5,111.9,41.2,65.1,47.7,-61.6,51.2,-61.9,47.0,-118.7,49.7,-136.5,-27.9,-135.6,-31.8,-131.0,-38.3,-114.6,-51.2,-109.8,-51.1,-53.5,-34.7,-26.7,-28.7,-13.0,-23.9,8.6,-24.6,70.6,-30.9,70.3,-45.5]]],
  tsmSouth:[88683.3,82378.8,-0.1605,106.5,92.9,5,[[53.2,-46.5,52.3,-26.0,48.1,-25.9,46.6,46.5,-25.1,45.5,-35.2,42.4,-41.4,37.5,-53.2,20.3,-52.8,15.4,-35.8,-32.0]]],
  transHotel:[88655.9,82453.0,-0.1784,84.7,61.2,74,[[-35.0,28.8,-39.2,25.9,-42.0,20.5,-42.3,15.1,-38.4,3.7,-30.5,-6.1,-26.2,-9.3,-14.8,-13.1,-8.7,-19.0,-5.0,-25.7,-4.1,-30.6,42.3,-30.6,22.3,29.2,-7.1,19.6,-18.8,28.3,-23.9,30.4,-28.7,30.6]]],
  jabbar:[96140.0,84792.0,-0.434,190.0,112.0,45.0,[[-95.0,56.0,-95.0,-56.0,95.0,-56.0,95.0,56.0]]],
  gbla:[97049.0,85822.0,1.5708,306.0,232.0,40.0,[[-153.0,116.0,-153.0,-116.0,153.0,-116.0,153.0,116.0]]],
  aulaBarat:[85736.2,78624.3,0.026,62.0,38.0,16.0,[[-31.0,19.0,-31.0,-19.0,31.0,-19.0,31.0,19.0]]],
  aulaTimur:[85872.2,78615.7,0.0,66.0,36.0,16.0,[[-33.0,18.0,-33.0,-18.0,33.0,-18.0,33.0,18.0]]],
  monju:[86700.0,78722.0,0.0,84.0,84.0,36.0,[[-42.0,42.0,-42.0,-42.0,42.0,-42.0,42.0,42.0]]],
  geologi:[87025.0,79515.0,0.01,137.0,100.0,17.0,[[-68.5,50.0,-68.5,-50.0,68.5,-50.0,68.5,50.0]]],
  isola:[84020.0,75168.0,0.0,38.0,34.0,20.0,[[-19.0,17.0,-19.0,-17.0,19.0,-17.0,19.0,17.0]]],
  bosscha:[86421.0,71110.0,0.0,20.0,20.0,14.0,[[-10.0,10.0,-10.0,-10.0,10.0,-10.0,10.0,10.0]]],
  pusdai:[87514.5,79467.1,1.1638,132.1,110.5,5,[[58.5,-20.9,59.1,-7.6,64.1,-7.8,66.0,54.7,39.3,55.3,37.8,-0.3,33.0,0.4,32.0,-24.3,23.8,-24.0,24.6,10.6,19.5,10.8,19.3,19.3,14.3,19.5,13.7,10.7,-18.8,11.1,-18.7,14.3,-31.1,15.2,-31.2,10.7,-49.4,11.4,-49.2,31.4,-66.0,30.9,-66.0,1.1,-60.2,1.2,-61.6,-28.6,-64.7,-28.5,-65.6,-42.4,-58.7,-53.1,-1.2,-55.3,5.2,-43.2,11.0,-43.1,12.0,-30.6,53.2,-31.5,54.0,-20.9]]],
  pasupati:[85309.0,79410.0,0.54,8.0,8.0,50.0,[[-4.0,4.0,-4.0,-4.0,4.0,-4.0,4.0,4.0]]],
  whooshHalim:[5462.7,7132.2,0.2349,440.0,84.0,32.0,[[-220.0,42.0,-220.0,-42.0,220.0,-42.0,220.0,42.0]]],
  whooshKarawang:[42481.1,20283.4,-0.7468,370.0,44.0,24.0,[[-185.0,22.0,-185.0,-22.0,185.0,-22.0,185.0,22.0]]],
  whooshPadalarang:[73251.1,73063.3,-0.7332,330.0,44.0,24.0,[[-165.0,22.0,-165.0,-22.0,165.0,-22.0,165.0,22.0]]],
  whooshTegalluar:[97342.5,86511.3,0.505,470.0,52.0,26.0,[[-235.0,26.0,-235.0,-26.0,235.0,-26.0,235.0,26.0]]],
  karawangHall:[42519.9,20255.4,-0.7426,160.4,41.6,11,[[-75.8,20.8,-80.2,-20.8,80.2,-20.8,76.6,20.1]]],
  padalarangHall:[73177.8,73051.4,-0.7484,127.2,49.8,11,[[-63.6,24.9,-63.6,-24.9,63.6,-24.9,62.8,24.9]]],
  tegalluarHall:[97400.6,86544.6,0.5038,169.8,63.4,5,[[84.6,-31.7,84.9,31.7,-84.6,31.7,-84.9,-31.7]]],
  halimHall:[5615.6,7171.3,0.2279,65.9,34.5,5,[[-33.0,17.2,-32.9,-17.2,32.3,-17.2,33.0,1.1,0.6,17.2]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf4f2ec,cream=0xece2cc,shingle=0x4c4540,pane=0x3d5663,stone=0xc9c6bb,steel=0xd5dadb;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.44,.5,1,10),taper=new THREE.CylinderGeometry(.32,.5,1,12);
const dome=new THREE.SphereGeometry(.5,28,9,0,2*pi,0,pi/2),ball=new THREE.SphereGeometry(.5,12,8),spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),cone=new THREE.ConeGeometry(.5,1,14);
// Half a barrel along local X, one unit wide and half a unit high.
const barrel=new THREE.CylinderGeometry(.5,.5,1,18,1,false,0,pi).rotateZ(pi/2);

// Gedung Sate, 1920. Its front looks north to Gasibu square.
function sate(k){
  const d=k.detail,arch=(f,n,y,w,h,step)=>row(k,f,n,y,w,h,{geo:round,color:pane,trim:0xfaf8f1,step});
  const wing=(x,z,w,l,h,rise)=>{
    mass(k,rect(x,z,w,l),0,h,{style:'plain',wall:white,roof:shingle,parapet:0});
    walls(rect(x,z,w,l),(a,b,len,u,v,yaw)=>{
      const f=wall(u,v,yaw,len),g=k.frame(u,v,yaw),n=Math.max(2,Math.round(len/(d?3.7:8)));
      g(0x8d867a,0,.9,.18,len+.36,1.8,.5);g(0xe3dccb,0,h*.5,.1,len+.2,.45,.3);
      row(k,f,n,2.3,d?1.7:4,h*.27,{color:pane,step:(len-2)/n});
      arch(f,n,h*.56,d?1.9:4.4,h*.32,(len-2)/n);
    });
    hipped(k,x,z,w+2,l+2,h,rise,shingle,{over:1.4});
  };
  wing(-29.5,-17,53,30,14.5,6.4);wing(29.5,-17,53,30,14.5,6.4);wing(0,16,38,40,13.5,5.4);
  // Middle block with the great arched entrance.
  mass(k,rect(0,-18,22,37),0,19,{style:'plain',wall:white,roof:shingle,parapet:0});
  const front=wall(0,-36.6,pi,22);
  arch(front,3,1.6,4.2,8.4,6.4);arch(front,5,12.4,2.1,4.2,3.9);
  k.frame(0,-36.6,pi)(0x8d867a,0,.8,.3,22.6,1.6,.8);
  steps(k,front,17,6,1.6,.6);
  hipped(k,0,-18,24,39,19,5.2,shingle,{over:1.2});
  // Tower with stacked roofs like a Balinese meru, and the six balls on a skewer.
  k.box(white,0,23.5,-18,12,9,12);
  for(const y of [0,pi/2,pi,-pi/2])row(k,wall(6*Math.sin(y),-18+6*Math.cos(y),y,12),3,22.8,1.9,3.6,{geo:round,color:pane,step:3.4});
  k.shape(spire,shingle,0,30.4,-18,16.4,4.8,16.4);
  k.box(white,0,31.6,-18,7,3.4,7);
  k.shape(spire,shingle,0,35.2,-18,10.4,4.4,10.4);
  k.box(white,0,36,-18,3.6,2.4,3.6);
  k.shape(spire,shingle,0,38.6,-18,6.4,3.4,6.4);
  k.box(0xd9b24a,0,42,-18,.24,6,.24);
  for(let i=0;i<6;i++)k.shape(ball,0xe6c35c,0,40.2+i*.86,-18,.78,.72,.78);
  // Forecourt towards the road.
  k.box(0xd8d2c4,0,.12,-48,30,.24,20);
  if(d)for(const s of [-1,1]){for(const u of [22,33,44])shrub(k,s*u,0,-41,2.6);k.box(0xd9dddf,s*13,5.5,-56,.16,11,.16);}
  k.box(0xd5222a,13.95,10.4,-56,1.8,.66,.07);k.box(white,13.95,9.75,-56,1.8,.66,.07);
}

// Bandung Grand Mosque with the lawn of the square in front of it.
function raya(k,p){
  const d=k.detail,put=(x,z)=>local(p,x,z);
  mass(k,p.path,0,11,{style:'plain',wall:0xe9e4d6,roof:0x596267,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=wall(x,z,yaw,len),n=Math.max(2,Math.round(len/6.4));
    k.frame(x,z,yaw)(0xb8a06a,0,10.2,.2,len+.3,.7,.5);
    row(k,f,n,.6,4,7.4,{geo:round,color:pane,trim:white,step:(len-2)/n});
  });
  const cupola=(x,z,w,h,c,base)=>{
    const [u,v]=put(x,z);
    k.shape(drum,white,u,base+1.6,v,w*1.07,3.2,w*1.07);
    k.shape(dome,c,u,base+3.1,v,w,h*2,w);
    if(d)for(let i=0;i<12;i++){const t=i*pi/12;for(let j=-5;j<5;j++){const q=a=>[u+Math.cos(t)*w*.505*Math.sin(a),base+3.1+h*1.01*Math.cos(a),v+Math.sin(t)*w*.505*Math.sin(a)];k.beam(0xd2cfc4,q(j*pi/10),q((j+1)*pi/10),.2);}}
    k.box(0xe2c15a,u,base+h+4.8,v,.3,4,.3);
  };
  cupola(85295,81848,27,12,0xf0eee6,11);cupola(85372,81840,10,5,0xe3cd86,12);cupola(85353,81893,11,5.4,0xe3cd86,12);
  // Twin minarets, 81 m high.
  for(const [x,z] of [[85383,81858],[85345,81940]]){
    const [u,v]=put(x,z);
    k.box(0xe5e0d3,u,3,v,11,6,11);
    k.shape(drum,white,u,33,v,6.6,56,6.6);
    if(d)for(let i=0;i<10;i++){const a=i*pi/5;k.box(0xdcd7ca,u+3.35*Math.cos(a),33,v+3.35*Math.sin(a),.5,54,.5);}
    for(const [y,w] of [[24,8.4],[43,8.4],[60,11.6]]){k.shape(drum,0xe9e6dc,u,y,v,w,1.4,w);if(d)k.shape(drum,0x8fb3bd,u,y+1.4,v,w-.4,1.2,w-.4);}
    k.shape(drum,pane,u,64,v,7.6,5.4,7.6);k.shape(drum,white,u,67.2,v,10,1,10);
    k.shape(dome,0xe3cd86,u,67.6,v,7.4,11,7.4);k.box(0xe2c15a,u,76,v,.32,8,.32);
  }
  // Synthetic lawn, flower beds and the shelter along its far side.
  const lawn=spot(p,85427,81869,-.31);
  mass(k,slab(lawn,63,57),0,1.3,{style:'plain',wall:stone,roof:0xd3cdbd,parapet:0});
  mass(k,slab(lawn,57,51),1.3,1.5,{style:'plain',wall:0x4a8038,roof:0x4f8a3b,parapet:0});
  const beds=spot(p,85417,81909,-.12);
  for(let i=0;i<(d?9:3);i++)for(let j=0;j<3;j++){const [u,v]=at(beds,(i-(d?4:1))*(d?6.4:19),(j-1)*6);k.box(j%2?0x7da34a:0xb5553f,u,1,v,d?5.2:17,.9,4.6);}
  trees(k,spot(p,85428,81833,-.12),6,12,0,9);trees(k,spot(p,85480,81870,-1.45),6,11,0,9);
}

// Gedung Merdeka, venue of the 1955 Asian-African Conference.
function merdeka(k,p){
  const d=k.detail;
  const lay=(id,h,roof)=>{
    const path=id===p.id?p.path:p.parts[id];
    mass(k,path,0,h,{style:'plain',wall:0xf7f5ee,roof,parapet:1.6});
    walls(path,(a,b,len,x,z,yaw)=>{
      if(len<3)return;
      const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/4));
      g(0x6d6a65,0,.6,.12,len+.2,1.2,.3);g(0xdedacd,0,h-1.6,.3,len+.5,.5,.9);
      row(k,f,n,2,1.9,3.4,{color:pane,step:(len-1.6)/n});row(k,f,n,7.2,1.9,2.6,{color:pane,step:(len-1.6)/n});
    });
  };
  lay(p.id,12.5,0x9ea6a8);lay('merdekaHall',15,0x4d443f);
  const hall=spot(p,85668,81772,1.4434);
  k.shape(gable,0x5a4b44,hall.x-0,15.6,hall.z,58,5,19,hall.yaw);
  // The name faces Jalan Asia-Afrika, behind a row of flags.
  const south=spot(p,85703,81812,-.12);
  k.frame(south.x,south.z,south.yaw)(0xf0ede3,0,5,1.6,34,.6,4.4);
  sign(k,south,'GEDUNG MERDEKA',10.4,1.8,'#3b3a36',2.4,-4);
  if(d)for(let i=0;i<14;i++){
    const [u,v]=at(south,-42+i*5.6,4);
    k.box(0xe3e5e4,u,4.6,v,.14,9.2,.14);
    const c=[0xd5222a,0x1f64a8,0x2f8a4a,0xe5b32c,0xf4f2ec][i%5],q=[0xf4f2ec,0xe5b32c,0xd5222a,0x2f8a4a,0x1f64a8][i%5];
    k.box(c,u+.95,8.5,v,1.8,.6,.06);k.box(q,u+.95,7.9,v,1.8,.6,.06);
  }
}

// Hotel Savoy Homann, streamlined Art Deco of 1939.
function homann(k,p){
  const path=soft(p.path,5,3),h=17;
  mass(k,path,0,h,{style:'plain',wall:0xf5f0e4,roof:0xb9bab4,parapet:1});
  for(let i=0;i<4;i++){
    const y=3.8+i*3.7;
    mass(k,grow(path,.55),y+2.4,y+3.1,{style:'plain',wall:0xfffdf6,roof:0xfffdf6,parapet:0});
    glaze(k,grow(path,.1),y,y+2.2,0x40545c,2.2,3);
  }
  // Slim tower that breaks the bands.
  const front=spot(p,85822,81857,p.angle+pi),[x,z]=at(front,0,-1);
  k.box(0xf5f0e4,x,14.5,z,5,29,6);k.box(0xfffdf6,x,29.4,z,6.4,.8,7.2);k.box(0xf5f0e4,x,31.4,z,3,3.6,3.6);
  for(let i=0;i<3;i++)k.box(0x40545c,x-1.2+i*1.2,16,z-3.05,.5,21,.2);
  const name=spot(p,85790,81857,p.angle+pi);
  sign(k,name,'SAVOY HOMANN',19.4,2.3,'#7d2f25',1.4,-2);
  k.frame(name.x,name.z,name.yaw)(0xfffdf6,2,4,3,24,.7,7);
}

// Bandung station: the green north hall, the shed over the tracks and the south hall.
function stasiun(k,p){
  const d=k.detail,put=(x,z,w,l)=>{const s=spot(p,x,z);return {...s,path:slab(s,w,l)};};
  const north=put(84925,80974,80,24);
  mass(k,north.path,0,7,{style:'plain',wall:0xf3efe4,roof:0x5f7a6a,parapet:0});
  walls(north.path,(a,b,len,x,z,yaw)=>row(k,wall(x,z,yaw,len),Math.max(2,Math.round(len/5.5)),.6,3,5,{geo:round,color:pane,trim:white,step:(len-3)/Math.max(2,Math.round(len/5.5))}));
  hipped(k,north.x,north.z,82,26,7,6.4,0x5f7a6a,{yaw:north.yaw});
  const lobby=put(84925,80964,24,20);
  mass(k,lobby.path,0,11,{style:'plain',wall:0xf3efe4,roof:0x5f7a6a,parapet:0});
  hipped(k,lobby.x,lobby.z,25,21,11,6,0x5f7a6a,{yaw:lobby.yaw});
  const f={x:at(lobby,0,-10)[0],z:at(lobby,0,-10)[1],yaw:lobby.yaw+pi,len:24};
  row(k,f,3,.5,4.6,7,{geo:round,color:pane,trim:white,step:7});sign(k,f,'STASIUN BANDUNG',9.4,1.5,'#27506b',.6);
  const south=put(84890,81076,186,17);
  mass(k,south.path,0,6.4,{style:'plain',wall:0xeae7da,roof:0x86b7a4,parapet:.6});
  walls(south.path,(a,b,len,x,z,yaw)=>{if(len>40)row(k,wall(x,z,yaw,len),Math.round(len/7),.6,4.2,4,{color:pane,step:(len-4)/Math.round(len/7)});});
  hipped(k,south.x,south.z,187,18,6.8,3.4,0x86b7a4,{yaw:south.yaw});
  const porch=put(84912,81085,20,14);mass(k,porch.path,7.4,8.6,{style:'plain',wall:white,roof:0xd8dcd6,parapet:0});
  for(const [u,v] of [[-8,5],[8,5],[-8,-5],[8,-5]]){const [x,z]=at(porch,u,v);k.box(white,x,3.7,z,.8,7.4,.8);}
  const g={x:at(south,0,8.5)[0],z:at(south,0,8.5)[1],yaw:south.yaw,len:186};sign(k,g,'STASIUN BANDUNG',9.4,1.7,'#27506b',8,22);
  // Sheds on slender columns, open to the trains.
  const roof=(x,z,w,l,y,n)=>{
    const s=spot(p,x,z);
    for(let i=0;i<n;i++){
      const [a,b]=at(s,0,((i+.5)/n-.5)*l);
      pitched(k,a,b,w,l/n,y,1.7,0xe9ecea,s.yaw);
      for(let j=0;j<=(d?12:4);j++){const [u,v]=at({x:a,z:b,yaw:s.yaw},(j/(d?12:4)-.5)*(w-4),l/n/2-.5);k.box(0x78868b,u,y/2,v,.4,y,.4);}
    }
  };
  roof(84898,81035,120,20,7.6,2);roof(84892,81056,118,13,7,1);roof(84880,81006,70,6,5.4,1);roof(84895,81017,96,6,5.4,1);
  for(const [x,z,w,l] of [[84880,81006,130,5],[84895,81017,150,5]]){const s=put(x,z,w,l);mass(k,s.path,0,1.1,{style:'plain',wall:0xc3c9c5,roof:0xb7b9b1,parapet:0});}
}

// Trans Studio Mall with the indoor theme park, and the hotel beside it.
function trans(k,p){
  mass(k,p.path,0,24,{style:'plain',wall:0xefe3cd,roof:0xd7d0c1,parapet:1.6});
  const band=(path,h,c)=>walls(path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/12);
    f(0x4f6f7d,0,3,.1,len-1,4.4,.3);f(c,0,h-3,.25,len+.3,2,.5);
    if(k.detail)for(let i=0;i<=n;i++)f(0xd9b98a,(i/n-.5)*(len-1),h/2+2,.2,1.4,h-6,.6);
  });
  band(p.path,24,0xb8452f);
  mass(k,p.parts.tsmEast,0,28,{style:'plain',wall:0xe7d8bd,roof:0xb7b3a8,parapet:1.6});band(p.parts.tsmEast,28,0x3a5a8c);
  mass(k,p.parts.tsmSouth,0,30,{style:'plain',wall:0xd9c7a6,roof:0x5b656b,parapet:1.6});band(p.parts.tsmSouth,30,0x3a5a8c);
  for(const [x,z,w,l] of [[88722,82170,58,36],[88716,82238,46,42],[88712,82352,58,60]]){const s=spot(p,x,z,-.18);mass(k,slab(s,w,l),24,31.4,{style:'plain',wall:0xc9ccc6,roof:0x3c4b58,parapet:0});}
  // Round lobby under a glass dome at the plaza.
  const [u,v]=local(p,88658,82272);
  k.shape(drum,0xefe3cd,u,14,v,27,28,27);k.shape(drum,0xb8452f,u,27,v,28,1.6,28);k.shape(dome,0x9ec0cc,u,28,v,24,18,24);
  const face=spot(p,88650,82290,-pi/2-.18);
  sign(k,face,'TRANS STUDIO',21,4.6,'#b8322a',4,0);
}
function transHotel(k,p){
  const path=soft(p.path,8,3);
  mass(k,path,0,14,{style:'band',wall:0xe9dcc4,glass:0x506873,roof:0xb7b3a8});
  layers18(k,grow(path,-3),14,74);
}
function layers18(k,path,y0,y1){
  mass(k,path,y0,y1,{style:'band',wall:0xe8d9bd,glass:0x4a6572,trim:0xcdb68c,floor:3.6,bay:3.4,roof:0xb9b2a3,parapet:2});
  mass(k,grow(path,-6),y1,y1+7,{style:'plain',wall:0xd8c49c,roof:0x9b7f57,parapet:1});
}

// Al Jabbar: a pyramid of glass fish scales in a lake, 99 m minarets around it.
function jabbar(k,p){
  const d=k.detail,put=(x,z)=>local(p,x,z),[cx,cz]=put(96102,84776),half=49,top=41;
  k.box(0xd9d6cc,12,.7,0,206,1.4,118);k.box(0xe8e5dc,46,1.55,0,98,.3,96);
  // Eight steps of triangular scales, alternately clear and dark.
  const n=8,ring=[0xf5f6f3,0x76838a,0xdfe4e4,0x59666d];
  const profile=i=>{const t=i/n*pi/2;return [half*(.06+.94*Math.cos(t)**.82),2+(top-2)*Math.sin(t)**1.12];};
  for(let i=0;i<n;i++){
    const [a,y]=profile(i),[b,h]=profile(i+1),count=Math.max(2,Math.round(a/6.2));
    k.box(0x66737a,cx,(y+h)/2,cz,b*1.94,h-y,b*1.94);
    for(let s=0;s<4;s++){
      const c=Math.cos(s*pi/2),q=Math.sin(s*pi/2),w=(u,v,e)=>[cx+u*c+v*q,e,cz-u*q+v*c],out=[q,.9,c];
      for(let j=0;j<count;j++){
        const l=(j/count-.5)*2*a,r=((j+1)/count-.5)*2*a,m=(l+r)/2,up=m*b/a;
        // Each scale folds along its middle and leans out at the foot.
        facet(k,ring[(i*2)%4],[w(l,a,y),w(m,a+1.7,y+.2),w(up,b,h+.8)],out);
        facet(k,ring[(i*2+1)%4],[w(m,a+1.7,y+.2),w(r,a,y),w(up,b,h+.8)],out);
        if(j)facet(k,ring[2],[w(l,a,y),w(l*b/a+(b/count),b,h),w(l*b/a-(b/count),b,h)],out);
      }
    }
  }
  k.shape(spire,0xf7f8f5,cx,top+3.6,cz,9,9,9);k.box(0xd8b74e,cx,top+11,cz,.4,7,.4);
  if(d)for(let s=0;s<4;s++)row(k,wall(cx+half*Math.sin(s*pi/2),cz+half*Math.cos(s*pi/2),s*pi/2,96),12,1.6,4.6,5,{geo:round,color:0x43606b,step:7.8});
  // Arcade around the plaza with four small pavilions.
  for(const [x,z,w,l] of [[46,54.5,98,7],[46,-54.5,98,7],[95,0,7,102]]){k.box(0xf3f1ea,x,6.6,z,w,1.4,l);
    const long=Math.max(w,l),m=d?Math.round(long/6):6;for(let i=0;i<=m;i++){const u=(i/m-.5)*(long-1);for(const s of [-1,1])w>l?k.box(0xe9e7df,x+u,3.8,z+s*2.9,.7,5,.7):k.box(0xe9e7df,x+s*2.9,3.8,z+u,.7,5,.7);if(d)k.shape(spire,0xf7f6f1,w>l?x+u:x,8.4,w>l?z:z+u,5.2,2.2,5.2);}}
  for(const z of [-36,36]){k.shape(spire,0xf5f6f3,11,11,z,15,9,15);k.box(0xe9e7df,11,4,z,10,5,10);}
  for(const [x,z] of [[96063,84662],[95989,84811],[96223,84734],[96150,84892]]){
    const [u,v]=put(x,z);
    k.shape(drum,0xcfcabb,u,.6,v,17,1.2,17);
    k.shape(taper,0xf1f1ec,u,42,v,8,83,8);
    if(d)for(let i=0;i<8;i++){const a=i*pi/4;k.beam(0xc3cacc,[u+4*Math.cos(a),2,v+4*Math.sin(a)],[u+2.7*Math.cos(a+.8),82,v+2.7*Math.sin(a+.8)],.45);}
    k.shape(drum,0x5d6b72,u,84.4,v,6.6,2.4,6.6);k.shape(cone,0xf6f6f2,u,91.6,v,5.6,13,5.6);k.box(0xd8b74e,u,99,v,.35,4,.35);
  }
}

// Gelora Bandung Lautan Api. The ring of a stadium, on a rounded rectangle.
const oval=(a,b,n=56)=>Array.from({length:n},(_,i)=>{const t=i/n*2*pi,c=Math.cos(t),s=Math.sin(t),r=1/Math.pow(Math.abs(c)**2.7+Math.abs(s)**2.7,1/2.7);return [a*r*c,b*r*s];});
function gbla(k){
  const n=k.detail?72:36;
  const belt=(color,a,b,y0,c,e,y1,wave=0,up=false)=>{
    const p=oval(a,b,n),q=oval(c,e,n),lift=i=>{const t=i/n*2*pi;return wave*Math.abs(Math.sin(t))**1.5;};
    for(let i=0;i<n;i++){const j=(i+1)%n,out=up?[0,1,0]:[p[i][0],0,p[i][1]];
      facet(k,color,[[p[i][0],y0+lift(i)*(y0>20),p[i][1]],[p[j][0],y0+lift(j)*(y0>20),p[j][1]],[q[j][0],y1+lift(j),q[j][1]],[q[i][0],y1+lift(i),q[i][1]]],out);}
  };
  // Outer glazing, stands in the club's blue, then the white roof.
  belt(0xc9ccc9,140,105,0,143,109,7);belt(0x50707f,143,109,7,147,113,22,0);
  belt(0xd8dcda,148,114,20,148,114,24.5);
  belt(0x2b5fa8,88,57,2.2,112,82,12,0,true);belt(0xdadcd6,112,82,12,113,83,15,0,true);belt(0x2b5fa8,113,83,15,138,107,27,0,true);
  belt(0xf3f5f3,148,114,24.5,136,103,33,5,true);belt(0xe8ebea,136,103,33,106,74,31,5,true);
  belt(0xb8bfc2,106,74,29.4,106,74,31,5);
  // Track and pitch, twelve mown stripes.
  mass(k,vec(oval(87,56,n)),0,.5,{style:'plain',wall:0xa5533f,roof:0xb25a43,parapet:0});
  k.box(0x5d9a3c,0,.62,0,112,.3,72);
  for(let i=0;i<6;i++)k.box(0x6aa945,-48+i*19.2,.7,0,8.75,.2,70);
  for(const [x,z,w,l] of [[0,34,105,.4],[0,-34,105,.4],[52.5,0,.4,68],[-52.5,0,.4,68],[0,0,.4,68]])k.box(white,x,.86,z,w,.1,l);
  if(k.detail)for(let i=0;i<n;i+=3){const p=oval(147.6,113.6,n)[i],q=oval(141,106,n)[i];k.beam(0xe3e6e4,[p[0],0,p[1]],[q[0],30,q[1]],1);}
}

// Aula Barat and Aula Timur of ITB, 1920, with roofs like upturned boats.
function aula(k,p){
  const d=k.detail,w=p.w,l=p.d;
  const tier=(a,b,y,h,rise)=>{
    k.box(cream,0,y+h/2,0,a,h,b);
    if(d)for(const s of [-1,1])row(k,wall(0,s*b/2,s>0?0:pi,a),Math.round(a/4),y+.5,2.4,h-1,{color:pane,step:(a-3)/Math.round(a/4)});
    // The ridge sags in the middle and climbs to both gables.
    const m=d?8:2,q=t=>rise*(.68+.32*t*t),e=t=>.8*t*t;
    for(let i=0;i<m;i++){
      const s=2*i/m-1,t=s+2/m,u=a/2+2.2;
      for(const v of [-1,1])facet(k,0x54453b,[[s*u,y+h+e(s),v*(b/2+1.8)],[t*u,y+h+e(t),v*(b/2+1.8)],[t*u*1.04,y+h+q(t),0],[s*u*1.04,y+h+q(s),0]]);
    }
    for(const s of [-1,1])facet(k,0x8a6a4e,[[s*(a/2+1.6),y+h+.7,-b/2-1.6],[s*(a/2+1.6),y+h+.7,b/2+1.6],[s*(a/2+1.8),y+h+rise*.98,0]],[s,0,0]);
  };
  k.box(0x8f8b82,0,.5,0,w+2,1,l+2);
  tier(w*.98,l*.52,1,4.4,7);tier(w*.62,l*.94,1,4.8,7.6);tier(w*.44,l*.5,7,3.4,6.4);
  columns(k,wall(0,l/2+1.4,0,w*.5),7,4.6,1,4.6,.45,{color:0xa39c8e});columns(k,wall(0,-l/2-1.4,pi,w*.5),7,4.6,1,4.6,.45,{color:0xa39c8e});
}

// Monument of the People's Struggle: bamboo stakes merged with a gunungan.
function monju(k){
  const d=k.detail,blade=(x,z,w,l,h,yaw,lean)=>{
    const f={x,z,yaw},q=(u,v,y)=>{const [a,b]=at(f,u,v);return [a,y,b];},m=d?9:4;
    const wide=t=>1-.86*Math.pow(t,1.9),off=t=>lean*t*t;
    for(let i=0;i<m;i++){
      const s=i/m,t=(i+1)/m,a=w/2*wide(s),b=w/2*wide(t),e=l/2*(1-.6*s),g=l/2*(1-.6*t),c=i%2?0xf1efe8:0xe6e3da;
      for(const v of [-1,1]){
        facet(k,c,[q(-a,v*e+off(s),1.4+h*s),q(a,v*e+off(s),1.4+h*s),q(b,v*g+off(t),1.4+h*t),q(-b,v*g+off(t),1.4+h*t)],[Math.sin(yaw)*v,.2,Math.cos(yaw)*v]);
        facet(k,0xcfccc2,[q(v*a,-e+off(s),1.4+h*s),q(v*a,e+off(s),1.4+h*s),q(v*b,g+off(t),1.4+h*t),q(v*b,-g+off(t),1.4+h*t)],[Math.cos(yaw)*v,.2,-Math.sin(yaw)*v]);
      }
    }
  };
  k.shape(drum,0xbeb6a5,0,.3,8,82,.6,72);k.shape(drum,0x9b8f7a,0,.62,8,66,.1,58);k.shape(drum,0x3d4244,0,1,0,38,1.2,38);
  blade(0,-6,13,5.5,33,0,2.5);blade(-9,3,11,5,27,2.1,2.5);blade(9,3,11,5,27,-2.1,2.5);
  blade(-4,-3,7,4,24,.8,1.5);blade(5,-2,7,4,24,-.8,1.5);
  // Curved relief wall behind it.
  const m=d?20:8;for(let i=0;i<m;i++){const a=pi*(1.02+(i+.5)/m*.96),r=30;k.box&&k.frame(r*Math.cos(a),r*Math.sin(a),-a-pi/2)(0xb1a48c,0,2.4,0,r*pi*.97/m+.3,4.8,2);}
  steps(k,wall(0,21,0,30),18,4,1.4,-1.4);
}

// Geological Museum, 1929.
function geologi(k){
  const d=k.detail,h=10,slate=0x47474a;
  const wing=(x,z,w,l,y=h,rise=6)=>{
    mass(k,rect(x,z,w,l),0,y,{style:'plain',wall:0xf3efe4,roof:slate,parapet:0});
    walls(rect(x,z,w,l),(a,b,len,u,v,yaw)=>{
      const n=Math.max(2,Math.round(len/(d?4.2:9))),f=wall(u,v,yaw,len),g=k.frame(u,v,yaw);
      g(0x7c776d,0,.7,.15,len+.3,1.4,.4);g(0xe0d9c8,0,y*.52,.12,len+.2,.4,.3);
      row(k,f,n,2,d?2:4.6,2.8,{color:pane,step:(len-2)/n});row(k,f,n,y*.6,d?2:4.6,2.6,{color:pane,step:(len-2)/n});
    });
    hipped(k,x,z,w+1,l+1,y,rise,slate,{over:1.2});
  };
  wing(0,29,122,20);wing(-58,2,20,72);wing(58,2,20,72);wing(-2,-8,18,50,9,5);wing(-34,-12,14,40,8,4);wing(30,-12,16,44,8,4);
  // Raised porch in the middle of the south front.
  mass(k,rect(0,38,26,14),0,14,{style:'plain',wall:0xf6f3ea,roof:slate,parapet:0});hipped(k,0,37,28,18,14,6.4,slate,{over:1});
  const f=wall(0,45,0,26);row(k,f,3,1.4,4.4,8.4,{geo:round,color:pane,trim:white,step:7.6});steps(k,f,20,5,1.4,.2);
  sign(k,f,'MUSEUM GEOLOGI',12.4,1.7,'#3f3a33',.5);
  if(d)for(const s of [-1,1])for(const u of [20,34,48])shrub(k,s*u,0,44,2.6);
}

// Villa Isola, 1933. White terraces that curve towards the garden in the south.
function isola(k){
  const terrace=(r,s,y0,y1,z=0)=>{
    // Half a circle to the south, stepped back to the north.
    const path=vec([[-r,-s],[r,-s],...Array.from({length:13},(_,i)=>{const a=i*pi/12;return [r*Math.cos(a),r*.92*Math.sin(a)];})].map(([x,v])=>[x,v+z]));
    mass(k,path,y0,y1,{style:'plain',wall:0xfbfaf5,roof:0xe2e0d8,parapet:1});
    mass(k,grow(path,.45),y1-.5,y1+.1,{style:'plain',wall:white,roof:white,parapet:0});
    if(y1-y0>3)glaze(k,grow(path,.08),y0+1.1,y1-1.3,0x46606b,2.4,2.6);
  };
  k.box(0xcac4b5,0,.3,0,44,.6,38);
  terrace(17,12,0,5);terrace(14.6,11,5,9.6,-.8);terrace(11.6,10,9.6,14,-1.6);terrace(6.4,6,14,17.4,-2.6);
  k.box(0xfbfaf5,-11,7.6,-12,7,15.2,7);k.box(0x46606b,-11,8,-15.6,2,11,.2);k.box(0xfbfaf5,9,6,-13.4,9,12,5);
  k.box(0xfbfaf5,0,4,-16,14,.7,8);for(const s of [-1,1])k.box(white,s*6,2,-19,.7,4,.7);
  // Round steps and the pond in the garden.
  for(let i=0;i<4;i++)k.shape(drum,i%2?0xb9b4a4:0xd3cebe,0,.9-i*.22,25,20+i*9,.24,12+i*7);
  k.shape(drum,0x3f6f7c,0,.36,38,19,.3,9);
}

// The Zeiss dome of Bosscha Observatory near Lembang.
function bosscha(k){
  const d=k.detail;
  k.shape(drum,0xb8b3a5,0,.4,0,18,.8,18);k.shape(drum,0xf4f3ee,0,3.6,0,14.4,6.6,14.4);k.shape(drum,0xd9dad6,0,6.9,0,15.4,.7,15.4);
  k.shape(dome,0xdfe4e6,0,7.2,0,14.6,14.6,14.6);
  if(d)for(let i=0;i<9;i++){const t=i*pi/9;for(let j=-6;j<6;j++){const q=a=>[Math.cos(t)*7.34*Math.sin(a),7.2+7.34*Math.cos(a),Math.sin(t)*7.34*Math.sin(a)];k.beam(0xb7bfc3,q(j*pi/12),q((j+1)*pi/12),.12);}}
  // The slit with the telescope looking out.
  for(let j=0;j<8;j++){const q=(x,a)=>[x,7.2+7.42*Math.cos(a),7.42*Math.sin(a)],a=.12+j*.14,b=a+.14;facet(k,0x2c3439,[q(-1.1,a),q(1.1,a),q(1.1,b),q(-1.1,b)],[0,Math.cos(a),Math.sin(a)]);}
  k.beam(0xf4f3ee,[0,8,0],[0,14.6,5.4],1.1);
  for(let i=0;i<8;i++){const a=i*pi/4+pi/8;k.frame(7.2*Math.sin(a),7.2*Math.cos(a),a)(pane,0,4,.05,1.2,2.6,.2);}
  k.box(0xf4f3ee,0,2.6,8.4,4.2,5.2,3.6);k.box(0x5a4332,0,1.8,10.3,1.8,3.4,.2);steps(k,wall(0,10.2,0,4),3,3,.8,.2);
}

// Pusdai, the Islamic centre with green pyramid roofs around courtyards.
function pusdai(k,p){
  const green=0x44665a;
  mass(k,p.path,0,8,{style:'plain',wall:0xf2efe5,roof:0xdcd9cd,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len>8){const n=Math.max(2,Math.round(len/5));row(k,wall(x,z,yaw,len),n,.7,3,5.4,{geo:round,color:pane,trim:white,step:(len-1.6)/n});}});
  // Prayer hall: three stepped pyramids over a square plan.
  const hall=spot(p,87485,79486,-.43);
  for(const [w,y,h] of [[50,8,6],[34,12.5,6.6],[18,17.6,9]]){k.shape(spire,green,hall.x,y+h/2+.6,hall.z,w*1.05,h,w*1.05,hall.yaw);mass(k,slab(hall,w*.62,w*.62),y+1,y+h*.86,{style:'plain',wall:0xf5f3ea,roof:green,parapet:0});}
  k.box(0xd8b74e,hall.x,29,hall.z,.35,5,.35);
  for(let i=0;i<4;i++)for(const s of [-1,1]){const [u,v]=at(hall,(i-1.5)*14,s*32);k.shape(spire,green,u,10.6,v,13,5.4,13,hall.yaw);}
  const north=spot(p,87553,79431,-.38);for(let i=0;i<4;i++){const [u,v]=at(north,(i-1.5)*17,0);k.shape(spire,green,u,11,v,18,6,18,north.yaw);}
  const [u,v]=local(p,87530,79510);k.box(0xf4f1e7,u,16,v,4.4,32,4.4);k.shape(spire,green,u,34.6,v,6.6,6,6.6);k.box(0xd8b74e,u,39,v,.3,3.6,.3);
}

// The pylon of Pasupati bridge between both carriageways, 10 and 9 stays.
function pasupati(k){
  const deck=8.6,top=46;
  for(const s of [-1,1])k.beam(0xf1f1ec,[0,0,s*3.4],[0,deck+9,s*1.3],2.4);
  k.box(0xf1f1ec,0,30,0,3.1,32,3.1);k.box(0xc8352c,0,top-3,0,3.3,7,3.3);k.shape(spire,0xc8352c,0,top+2,0,3.3,3.4,3.3);
  for(let i=0;i<10;i++){
    k.beam(0xe8e4d6,[0,top-1.8-i*1.7,0],[-13-i*7.4,deck,0],.3);
    if(i<9)k.beam(0xe8e4d6,[0,top-1.8-i*1.7,0],[13+i*7.4,deck,0],.3);
  }
}

// Whoosh stations. The tracks lie 12.6 m up along local X.
const rail=12.6;
function platforms(k,len,out,width){
  // Two platforms on columns beside the girder of the viaduct.
  for(const s of [-1,1]){
    const z=s*(3.75+width/2);
    k.box(0xc7cbc9,0,rail+.38,z,len,1.1,width);k.box(0xe8c33d,0,rail+.95,s*4.25,len,.06,.35);
    k.box(0xaeb6b8,0,rail-1.5,s*(6+width/2),len,2.6,width-4);
    const n=Math.round(len/(k.detail?18:55));
    for(let i=0;i<=n;i++)k.box(0xb3babd,(i/n-.5)*(len-6),(rail-2)/2,s*(4.6+width/2),1.8,rail-2,1.8);
    if(k.detail)k.box(0x8fb0bb,0,rail+1.6,s*(3.6+width),len,1.3,.12);
    if(k.detail)for(let i=0;i<Math.round(len/42);i++)k.box(0x53636b,(i+.5)*42-len/2,rail+1.35,z+s*.6,5,.5,.7);
  }
}
// Long flat canopies on Y columns, as at Karawang, Padalarang and Tegalluar.
function canopies(k,len,width,color=0xeef1f0,y=rail+8.4){
  for(const s of [-1,1]){
    const z=s*(2.6+width/2);
    facet(k,color,[[-len/2,y+1.5,s*2.6],[len/2,y+1.5,s*2.6],[len/2,y,s*(2.6+width)],[-len/2,y,s*(2.6+width)]]);
    facet(k,0xd5dadb,[[-len/2,y+1,s*2.6],[len/2,y+1,s*2.6],[len/2,y-.5,s*(2.6+width)],[-len/2,y-.5,s*(2.6+width)]],[0,-1,0]);
    k.box(0xc8202c,0,y-.1,s*(2.6+width),len,.9,.3);k.box(steel,0,y+1.2,s*2.6,len,.7,.3);
    const n=Math.round(len/(k.detail?16:55));
    for(let i=0;i<=n;i++)k.box(steel,(i/n-.5)*(len-5),(rail+y)/2+.5,z+s*.6,.6,y-rail,.6);
  }
}
// Glass hall between white fins, with a gently arched roof.
function hall(k,p,id,h,{name='',front=0,rise=5,roof=0xe9eceb}={}){
  const path=p.parts[id],[x,z,yaw,w,d]=footprints[id],s=spot(p,x,z,yaw);
  mass(k,path,0,h,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:5.5,bay:5,roof,parapet:0});
  k.shape(barrel,roof,s.x,h,s.z,w+7,rise*2,d+7,s.yaw);
  mass(k,grow(path,3),h-.9,h+.3,{style:'plain',wall:white,roof,parapet:0});
  const f={x:at(s,0,front*d/2)[0],z:at(s,0,front*d/2)[1],yaw:s.yaw+(front<0?pi:0),len:w};
  if(k.detail)for(let i=0;i<=Math.round(w/10);i++)k.frame(f.x,f.z,f.yaw)(0xf3f5f4,(i/Math.round(w/10)-.5)*w,h/2,2,.7,h,3);
  k.frame(f.x,f.z,f.yaw)(0xc8202c,0,h+.2,3.2,w*.5,.7,.5);
  if(name)sign(k,f,name,h-2.6,2.6,'#ffffff',3.8);
  k.frame(f.x,f.z,f.yaw)(0xd3d1c7,0,.12,14,w,.24,26);
}
function halim(k,p){
  platforms(k,430,0,13);
  // Concourse under the tracks and the vaulted roof in three overlapping shells.
  mass(k,rect(0,-8,240,62),0,rail-3.4,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:4.6,bay:6,roof:0xc7cbc9,parapet:0});
  for(const [x,w,d,y] of [[-140,92,70,9],[132,112,68,9],[-6,212,78,12]]){
    // An open shell: the skin outside, a pale ceiling inside.
    const n=k.detail?16:8;
    for(let i=0;i<n;i++){
      const a=i*pi/n,b=(i+1)*pi/n,q=(t,e)=>[-Math.cos(t)*(d/2+e),rail+3+(y+e)*Math.sin(t)];
      const [[z0,y0],[z1,y1]]=[q(a,0),q(b,0)];
      facet(k,0xeef1f1,[[x-w/2,y0,z0-4],[x+w/2,y0,z0-4],[x+w/2,y1,z1-4],[x-w/2,y1,z1-4]],[0,Math.sin((a+b)/2)+.01,-Math.cos((a+b)/2)]);
      const [[u0,v0],[u1,v1]]=[q(a,-.8),q(b,-.8)];
      facet(k,0xcfd5d5,[[x-w/2,v0,u0-4],[x+w/2,v0,u0-4],[x+w/2,v1,u1-4],[x-w/2,v1,u1-4]],[0,-Math.sin((a+b)/2)-.01,Math.cos((a+b)/2)]);
      for(const s of [-1,1]){k.beam(0xffffff,[x+s*w/2,y0,z0-4],[x+s*w/2,y1,z1-4],1.1);}
    }
    if(k.detail)for(let i=0;i<Math.floor(w/26);i++)for(const s of [-1,1]){const t=pi/2+s*.5;k.box(0x53707c,x+(i-(Math.floor(w/26)-1)/2)*26,rail+3.2+y*Math.sin(t),-Math.cos(t)*d/2-4,9,.6,3.6);}
    for(const s of [-1,1])for(let i=0;i<=(k.detail?8:3);i++)k.box(steel,x+(i/(k.detail?8:3)-.5)*(w-4),(rail+4)/2,s*d/2-4,1.2,rail+4,1.2);
  }
  const f=wall(-20,34,0,200);
  k.frame(f.x,f.z,f.yaw)(white,0,rail+1,1,206,2.4,1);sign(k,f,'WHOOSH  ·  STASIUN HALIM',rail+1.2,3,'#c8202c',1.8);
  k.box(0xd3d1c7,-20,.12,50,190,.24,28);
  // Covered bridge towards the LRT station.
  const [u,v]=local(p,5588,7158);k.beam(0xdfe3e2,[88,9.6,30],[u+4,9.6,v+4],5);
  mass(k,p.parts.halimHall,0,12,{style:'band',wall:0xe9ecea,glass:0x4d7484,floor:4,roof:0x6d7a80});
}
function karawang(k,p){platforms(k,366,0,10);canopies(k,360,12.5);hall(k,p,'karawangHall',18,{name:'STASIUN KARAWANG',front:-1,rise:4});link(k,p,'karawangHall');}
function padalarang(k,p){platforms(k,326,0,10);canopies(k,300,11);hall(k,p,'padalarangHall',22,{name:'STASIUN PADALARANG',front:1,rise:5});link(k,p,'padalarangHall');}
function tegalluar(k,p){platforms(k,462,0,14);canopies(k,460,20);hall(k,p,'tegalluarHall',21,{name:'STASIUN TEGALLUAR SUMMARECON',front:1,rise:6});link(k,p,'tegalluarHall');}
// Glass bridge from the hall to the platforms.
function link(k,p,id){const [x,z]=footprints[id],[u,v]=local(p,x,z);k.beam(0x7fa3b0,[u,rail+3.4,v],[u,rail+3.4,Math.sign(v)*9],5);}

const bdg='Bandung',whoosh='Kereta cepat Whoosh';
export const stationSites={'whoosh:halim':'whooshHalim','whoosh:karawang':'whooshKarawang','whoosh:padalarang':'whooshPadalarang','whoosh:tegalluar':'whooshTegalluar','bdg:bandung':'stasiunBdg'};
export const rows=[
  {id:'gedungSate',plan:'sate',group:bdg,name:'Gedung Sate',kind:'culture',h:46,pad:92,keep:(u,v)=>v<-30&&v>-128&&Math.abs(u)<34,draw:sate,view:{zoom:180,bearing:200,pitch:28}},
  {id:'rayaBdg',plan:'raya',group:bdg,name:'Masjid Raya Bandung · Alun-alun',kind:'culture',h:82,pad:82,keep:(u,v)=>v>18&&Math.abs(u)<62,draw:raya,view:{zoom:235,bearing:62,pitch:32}},
  {id:'merdeka',group:bdg,name:'Gedung Merdeka · Museum Konferensi Asia-Afrika',kind:'culture',h:23,pad:20,parts:['merdekaHall'],draw:merdeka,view:{zoom:120,bearing:22,pitch:30}},
  {id:'homann',group:bdg,name:'Hotel Savoy Homann',kind:'hotel',h:34,draw:homann,view:{zoom:115,bearing:196,pitch:28}},
  {id:'stasiunBdg',group:bdg,name:'Stasiun Bandung',kind:'transit',h:18,draw:stasiun,view:{zoom:220,bearing:205,pitch:34}},
  {id:'tsmBdg',plan:'tsm',group:bdg,name:'Trans Studio Mall Bandung',kind:'mall',h:48,parts:['tsmEast','tsmSouth'],draw:trans,view:{zoom:420,bearing:-62,pitch:34}},
  {id:'transHotel',group:bdg,name:'The Trans Luxury Hotel',kind:'hotel',h:84,draw:transHotel,view:{zoom:230,bearing:-40,pitch:28}},
  {id:'jabbar',group:bdg,name:'Masjid Raya Al Jabbar',kind:'culture',h:101,pad:95,draw:jabbar,view:{zoom:330,bearing:-112,pitch:26}},
  {id:'gbla',group:bdg,name:'Stadion Gelora Bandung Lautan Api · GBLA',kind:'culture',h:40,draw:gbla,view:{zoom:400,bearing:35,pitch:38}},
  {id:'aulaBarat',group:bdg,name:'Aula Barat ITB',kind:'campus',h:22,draw:aula,view:{zoom:130,bearing:28,pitch:30}},
  {id:'aulaTimur',group:bdg,name:'Aula Timur ITB',kind:'campus',h:22,draw:aula,view:{zoom:130,bearing:-28,pitch:30}},
  {id:'monju',group:bdg,name:'Monumen Perjuangan Rakyat Jawa Barat',kind:'culture',h:36,draw:monju,view:{zoom:130,bearing:14,pitch:28}},
  {id:'museumGeologi',plan:'geologi',group:bdg,name:'Museum Geologi',kind:'culture',h:22,draw:geologi,view:{zoom:175,bearing:18,pitch:32}},
  {id:'isola',group:bdg,name:'Villa Isola · Bumi Siliwangi UPI',kind:'culture',h:19,pad:28,keep:(u,v)=>v>0&&v<46&&Math.abs(u)<17,draw:isola,view:{zoom:92,bearing:22,pitch:30}},
  {id:'bosscha',group:bdg,name:'Observatorium Bosscha · Lembang',kind:'culture',h:16,draw:bosscha,view:{zoom:62,bearing:28,pitch:24}},
  {id:'pusdai',group:bdg,name:'Pusdai Jawa Barat',kind:'culture',h:42,draw:pusdai,view:{zoom:190,bearing:-150,pitch:36}},
  {id:'pasupati',group:bdg,name:'Jembatan Pasupati',kind:'culture',h:50,pad:80,draw:pasupati,view:{zoom:190,bearing:-10,pitch:24}},
  {id:'whooshHalim',group:whoosh,name:'Stasiun Whoosh Halim',kind:'transit',h:32,parts:['halimHall'],draw:halim,view:{zoom:310,bearing:25,pitch:30}},
  {id:'whooshKarawang',group:whoosh,name:'Stasiun Whoosh Karawang',kind:'transit',h:26,parts:['karawangHall'],draw:karawang,view:{zoom:270,bearing:150,pitch:32}},
  {id:'whooshPadalarang',group:whoosh,name:'Stasiun Whoosh Padalarang',kind:'transit',h:28,parts:['padalarangHall'],draw:padalarang,view:{zoom:260,bearing:-62,pitch:32}},
  {id:'whooshTegalluar',group:whoosh,name:'Stasiun Whoosh Tegalluar Summarecon',kind:'transit',h:28,parts:['tegalluarHall'],draw:tegalluar,view:{zoom:310,bearing:55,pitch:32}}
];
