import * as THREE from 'three';
import { wheel } from './destinations.js';
import { builder } from './venues.js';
import { mapBounds } from '../viewport.js';

// Local metres, +Z towards the southern entrance. Terrain, pools, paths and
// piers are streamed separately from the OpenFreeMap coastal layer.
const ivory=0xffedd2, clay=0xb85233, teal=0x137f90, blue=0x2667a1, gold=0xf5b72c;
const cylinder=new THREE.CylinderGeometry(.5,.5,1,16);
const cone=new THREE.ConeGeometry(.5,1,8);
const crown=new THREE.IcosahedronGeometry(.5,0);
const canopy=new THREE.SphereGeometry(.5,18,8,0,2*Math.PI,0,Math.PI/2);
const tau=2*Math.PI;
export const reserveGarden={
  dufan:(x,z)=> (x>62 && z<0) || Math.hypot(x+96,z+139)<40 ||
    (Math.abs(x-38)<64 && Math.abs(z+14)<54) || (x>145 && z>80) ||
    (x< -180 && z< -66) || Math.hypot(x+175,z+38)<25 || Math.hypot(x+48,z-82)<22 ||
    Math.hypot(x+111,z+12)<16,
  atlantis:(x,z)=>z< -82 || Math.hypot(x+36,z+47)<26 || Math.hypot(x-52,z-6)<27 || Math.hypot(x-2,z-72)<24
};

export function palm(k,x,z,h=10){
  k.shape(cylinder,0x99714e,x,h/2,z,.48,h,.48);
  for(let j=0;j<3;j++){
    const t=j*Math.PI/3;
    k.shape(crown,j%2?0x527e37:0x73a246,x,h,z,9,1.35,1.9,t);
  }
}

// Sample a smooth path into the shared mesh instead of one draw per segment.
function track(k,points,color,radius,closed=false){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),closed);
  const n=points.length*(k.detail?7:3);
  const tube=new THREE.TubeGeometry(curve,n,radius,k.detail?7:4,closed);
  k.shape(tube,color,0,0,0,1,1,1);
  tube.dispose();
  return curve;
}

function dufan(k){
  const {building,shape,box,beam,text}=k;
  shape(cylinder,0xcbb799,-96,.84,-139,73,.35,46);
  wheel(k,-96,-139,27);
  // Istana Boneka, the indoor halls, and the colourful Dunia Kartun skyline.
  building(-218,-119,61,69,12,ivory,null,.18);
  for(let i=-3;i<=3;i++){
    const h=27-Math.abs(i)*4;
    box(i%2?0xf6aac5:ivory,-214+i*8,h/2,-83,8,h,9);
    shape(cone,i%2?teal:gold,-214+i*8,h+4,-83,9,9,9);
  }
  text('ISTANA BONEKA',-214,8,-78,29);
  building(38,-14,106,86,15,0xe4bb88,0xa94e35,.08);
  for(let i=-2;i<=2;i++){
    const x=38+i*20;
    box(i%2?ivory:0xffcf74,x,7,31-i*1.6,18,14,11);
    shape(cone,i%2?teal:clay,x,18,31-i*1.6,17,11,17);
  }
  building(-126,97,89,53,12,ivory,0xa74630,.12);
  building(126,148,86,34,11,0xf8c481,0x457a9a,.19);
  building(134,53,50,52,12,ivory,clay,-.42);
  building(230,-43,60,26,13,0xffdfa9,teal);
  for(let i=0;i<7;i++){
    const x=154+i*14,h=12+(i*7)%13;
    shape(cylinder,[ivory,0xf9a274,0x78b8c7][i%3],x,h/2,102,13,h,12);
    shape(cone,[teal,clay,gold][i%3],x,h+6,102,15,13,14);
  }
  text('DUNIA FANTASI',196,12,109,40);
  const curve=track(k,[[78,6,-119],[148,30,-170],[201,13,-147],[178,5,-110],
    [122,14,-77],[164,9,-37],[199,18,-66],[131,6,-133],[89,12,-151]],0xe53524,1.2,true);
  for(let i=0;i<32;i++){
    const p=curve.getPointAt(i/32);
    beam(0x306687,[p.x,.4,p.z],p.toArray(),.65);
    if(i%2===0)beam(teal,[p.x+6,.4,p.z+4],p.toArray(),.45);
  }
  // Carousel, pendulum and vertical drop tower.
  shape(cylinder,ivory,-48,4,82,30,7,30);
  shape(cone,clay,-48,12,82,34,11,34);
  for(const s of [-1,1])for(const t of [-1,1])
    beam(blue,[-175+s*10,1,-38+t*9],[-175,24,-38+t*9],1);
  for(let j=-4;j<=4;j++){
    const a=j*.072;
    const x=-175+20*Math.sin(a),y=24-20*Math.cos(a);
    box(clay,x,y,-38,3.5,3,14);
    box(ivory,x,y+1.6,-38,3.6,.58,14.3);
    if(j%2===0)for(const s of [-1,1])beam(gold,[-175,24,-38+s*8],[x,y,-38+s*6],.36);
  }
  shape(cylinder,teal,-111,7,-12,3,14,3);
  shape(cone,clay,-111,16,-12,23,6,23);
  for(let j=0;j<16;j++){
    const a=tau*j/16,c=Math.cos(a),s=Math.sin(a);
    const seat=[-111+13*c,6,-12+13*s];
    beam(ivory,[-111+9*c,13,-12+9*s],seat,.11);
    k.frame(seat[0],seat[2],-a)(j%2?gold:teal,0,6,0,1.3,1,2);
  }
  shape(cylinder,ivory,59,29,93,3,56,3);
  shape(cylinder,clay,59,43,93,9,3,9);
  shape(cone,gold,59,59,93,5,6,5);
  for(const [x,z] of [[-220,52],[-33,-114],[35,86],[94,126],[-243,-40],[203,55],[-84,28]]){
    for(let i=-2;i<=2;i++)k.tree(x+i*8,z+3*Math.sin(i*3+x),8+2*Math.sin(i));
  }
}

function atlantis(k){
  // Pools follow the separate swimming_pool polygons, including the lazy river.
  const {shape,building,box,text}=k;
  for(const [x,z,h] of [[-36,-47,18],[52,6,24],[2,72,12]]){
    shape(cylinder,0xe6be85,x,h/2,z,10,h,10);
    shape(cylinder,ivory,x,h,z,14,2,14);
    shape(cone,clay,x,h+5,z,15,8,15);
    for(let lane=0;lane<2;lane++){
      const points=[];
      for(let i=0;i<=16;i++){
        const f=i/16,t=f*tau*1.45+lane*Math.PI,r=7+f*15;
        points.push([x+r*Math.cos(t),1.9+(h-2)*(1-f),z+r*Math.sin(t)]);
      }
      const exit=z<0?[-45,-67]:z>50?[31,62]:[6,-23];
      points.push([exit[0]+lane*3,1.25,exit[1]]);
      track(k,points,lane?gold:0xe05033,1.35);
      for(const i of [4,8,12]){
        const [a,b,c]=points[i];
        k.beam(ivory,[a,.6,c],[a,b,c],.48);
      }
    }
  }
  building(6,-95,54,13,6,ivory,clay);
  for(const x of [-22,22])building(x,-95,10,16,11,0xe0b476,clay);
  box(teal,0,8,-87.5,34,4,.5);
  text('ATLANTIS',0,8,-87,26);
  for(let i=0;i<9;i++){
    const x=-74+i*8,z=20+Math.cos(i)*5;
    palm(k,x,z);
    shape(cone,i%2?clay:gold,x,3,z+6,6,2,6);
  }
}

function aquarium(k){
  const {shape,box,building,text}=k;
  building(1,-12,91,68,13,0xccddd9,null,.04);
  shape(cylinder,0x317b98,0,7,13,111,13,66);
  shape(canopy,0x79b3bf,0,13,13,111,21,66);
  for(let i=-4;i<=4;i++){
    const t=i*.29;
    box(ivory,50*Math.sin(t),6,14+31*Math.cos(t),2,11,2);
  }
  box(blue,0,9,44,57,4,13);
  box(0xf38329,0,11,51,58,1.3,1.1);
  text('SEA WORLD ANCOL',0,9,51,35);
  for(const s of [-1,1])for(let i=0;i<4;i++)palm(k,s*(32+i*7),39-i*6);
}

function samudra(k){
  const {shape,box,building,lake,text}=k;
  // Semi-circular terraces facing the performance pool.
  shape(cylinder,0xdac7a6,0,1,0,67,1,60);
  lake(0,-7,40,29);
  for(let i=0;i<15;i++){
    const a=(i-7)*.191;
    const row=k.frame(0,0,a);
    for(let j=0;j<5;j++)row(j%2?teal:blue,0,2+j*1.4,12+j*3,3+j*.6,2,3.4);
    row(ivory,0,7,27,.7,14,.7);
    row(i%2?ivory:0x72bcbc,0,14,20,6.4,1.2,19);
  }
  building(1,-24,34,10,8,0xf3d699,teal);
  building(-19,42,16,9,5,ivory,blue);
  box(blue,0,8,37,32,5,2);
  for(const x of [-14,14])box(ivory,x,3,37,1,6,1);
  text('SAMUDRA',0,8,38.2,26);
}

function promenade(k){
  for(const [x,z] of [[-122,13],[130,14]]){
    k.building(x,z,28,32,6,ivory,0x916349,.06);
    for(const side of [-1,1])palm(k,x+side*15,z-12,11);
  }
  for(const x of [1,13])for(const z of [-74,-61])k.box(ivory,x,4,z,.65,6,.65);
  k.shape(cone,0x99563a,7,9,-67,22,6,22);
  for(let i=0;i<8;i++){
    const x=155+i*13,z=24-i*4;
    palm(k,x,z+9,8+i%3);
    k.shape(cylinder,ivory,x,1.6,z,.22,3,.22);
    k.shape(cone,i%2?gold:clay,x,3.5,z,5,2,5);
    if(k.detail)for(const side of [-1,1]){
      k.frame(x+side*1.4,z,.23)(ivory,0,.86,0,.84,.41,2.6);
      k.frame(x+side*1.4,z,.23)(teal,0,1.15,.91,.79,.37,.61);
    }
  }
  for(let j=-4;j<=4;j++){
    const x=j*19;
    k.box(0x905c3a,x,1.2,17,6,.5,1.1);
    k.box(0x905c3a,x,1.75,17.5,6,.84,.18);
    k.box(teal,x-4,3,17,.21,5,.21);
    k.light(0xffd797,x-4,5.6,17,.87,.68,.87);
  }
}

function cottages(k){
  const {building,text}=k;
  building(-125,-67,41,42,10,ivory,clay,.08);
  building(-66,-50,36,27,7,ivory,clay,.21);
  building(-21,-2,41,18,7,ivory,clay,.09);
  text('PUTRI DUYUNG',-125,7,-43,32,.08);
  // Rows of chalets along both sides of the narrow peninsula.
  for(const [x,z,n,a] of [[-135,25,7,-.34],[-51,54,4,-.39],[12,80,4,-.21],[61,87,5,.23],
    [117,63,4,.72],[143,24,5,1.76],[-41,-65,4,-.08],[20,-71,4,.1],[73,-65,5,-.1],
    [-1,-39,3,-.05],[48,64,4,.15],[4,40,4,-.14],[-76,18,4,.02],[50,-39,3,.03]]){
    for(let i=0;i<n;i++){
      const e=x+10*i*Math.cos(a),s=z-10*i*Math.sin(a);
      building(e,s,7.5,10,4.5,ivory,i%3?0x99462e:0xbd643e,a);
      if(i%3===0)palm(k,e,s-10,9);
    }
  }
  for(let i=0;i<12;i++)k.tree(54+33*Math.cos(tau*i/12),-3+25*Math.sin(tau*i/12),9);
  for(let i=0;i<7;i++)palm(k,-135+i*11,-28,11);
}

function waterfrontHotel(k,id){
  const {building,text}=k;
  if(id==='discoveryAncol'){
    building(-28,5,94,30,29,ivory,clay,Math.PI/2+.11);
    building(10,42,85,24,25,ivory,clay,.12);
    building(25,-36,66,24,17,ivory,clay,-.21);
    text('DISCOVERY',10,19,56,28);
  }else{
    building(-20,11,124,28,28,ivory,clay,.04);
    for(const x of [-75,-29])building(x,-17,24,43,26,ivory,clay);
    building(136,-7,104,56,14,ivory,clay,.08);
    text('MERCURE',-20,20,26,28);
  }
}

function market(k){
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if((!i && !j) || (i===2 && j===2))continue;
    k.building(i*21,j*19,15,12,4.5,ivory,(i+j)%3?clay:0x6a493a,.12);
  }
  k.shape(cone,clay,0,7,0,20,8,20);
  k.text('PASAR SENI',0,6,47,23);
}

function marina(k){
  const docks=[[-687,6870],[-684,6833],[-678,6792],[-672,6752],[-652,6717],
    [-650,6675],[-645,6634],[-644,6595],[-638,6557]];
  for(const [j,[e,n]] of docks.entries()){
    const x=e+679,z=6725-n;
    for(let i=-1;i<=1;i++)for(const side of [-1,1]){
      if((i+j+side)%4===0)continue;
      const boat=k.frame(x+i*10,z+side*11-i,.12);
      boat(ivory,0,.9,0,5,1.3,15);
      boat(blue,0,1.7,0,5.1,.65,14);
      boat(0xb9d3dc,0,2.9,1,4,2,8);
      boat(ivory,0,4,1,4.6,.46,9);
      if(k.detail && side>0)boat(ivory,0,7,0,.14,10,.14);
    }
  }
}

// Match the dry sand (+0.4 m) to the sea plane (-5 m). The index ring
// winds clockwise in east/north coordinates, so its left normal faces out.
function sandbank(edges){
  const m=builder(0,0);
  for(const edge of edges){
    for(let i=0;i<edge.length;i+=2){
      const j=Math.max(0,i-2),l=Math.min(edge.length-2,i+2);
      const dx=edge[l]-edge[j],dn=edge[l+1]-edge[j+1];
      const len=Math.hypot(dx,dn)||1, start=m.next;
      for(const [off,y,color] of [[-.7,.48,0xe7ce98],[7,-4.6,0xb09e73],[8,-4.8,0x528e83],[19,-5.1,0x0b485f]]){
        m.c.setHex(color);
        m.vertex(edge[i]-off*dn/len,y,-edge[i+1]-off*dx/len);
      }
      if(i)for(let v=start;v<start+3;v++)m.indices.push(v-4,v-3,v,v,v-3,v+1);
    }
  }
  const group=m.finish();
  group.children[0].castShadow=false;
  return group;
}

function pierEdges(polygons,detail){
  const m=builder(0,0);
  for(const [ring] of polygons){
    for(let i=0;i<ring.length;i+=2){
      const j=(i+2)%ring.length, x=ring[i],n=ring[i+1],dx=ring[j]-x,dn=ring[j+1]-n;
      const len=Math.hypot(dx,dn);
      if(!len)continue;
      const along=m.frame(x,-n,Math.atan2(dn,dx));
      along(0x84563b,len/2,1,0,len,.79,.33);
      const count=Math.ceil(len/8);
      for(let t=0;t<count;t++){
        along(0x665446,t*len/count,-1.9,0,.57,6.6,.57);
        if(detail)along(ivory,t*len/count,2,0,.18,1.2,.18);
      }
      if(detail)along(ivory,len/2,2.57,0,len,.16,.16);
    }
  }
  return m.finish();
}

export function addShore(viewport,world,coast){
  viewport.batch(world,coast.edges,e=>mapBounds(e,1,21),sandbank,{level:v=>v.height<12000?1:0});
  viewport.batch(world,coast.pier,([r])=>mapBounds(r,3,6),
    (rows,mode)=>pierEdges(rows,mode===2),{level:v=>v.height>4500?0:!v.eco && v.height<1100?2:1});
}

// Elevated route A–B–C crosses other sites. It must never erase their buildings.
export function gondola(k,id){
  const mini=id==='cableTMII';
  const points=mini?[[6161,13522],[7417,13267],[6028,13175]]:[[-298,-6637],[362,-6612],[673,-6138]];
  for(let j=0;j<2;j++){
    const [x,z]=points[j],[u,v]=points[j+1];
    const spans=mini?9:5, cars=mini?20:11, segments=4*spans;
    const at=t=>[x+(u-x)*t,28-2.5*Math.sin(Math.PI*t*spans)**2,z+(v-z)*t];
    for(let i=0;i<spans;i++){
      const [a,,b]=at(i/spans);
      k.shape(cylinder,0x8b9799,a,14,b,1.2,28,1.2);
      k.box(ivory,a,28,b,6,.7,2);
    }
    for(let i=0;i<segments;i++)k.beam(0x3a4041,at(i/segments),at((i+1)/segments),.15);
    for(let i=0;i<cars;i++){
      const [a,h,b]=at((i+.5)/cars);
      k.box(0x555451,a,h-1,b,.25,2,.25);
      k.box([clay,teal,gold][i%3],a,h-3,b,3.4,3,3.4);
      k.box(0x213b4c,a,h-2.86,b,3.55,1.5,3.55);
    }
  }
  for(const [x,z] of points){
    k.building(x,z,23,12,8,ivory,teal,0,18);
    for(const s of [-1,1])k.box(ivory,x+s*8,9,z,2,18,6);
  }
}

export const ancolSites=[
  ['dufan','Dunia Fantasi · Ancol',-318,-6330,0,260,190,64,dufan,'culture'],
  ['atlantis','Atlantis Water Adventures',425,-6310,0,87,109,35,atlantis,'culture'],
  ['seaworld','SeaWorld Ancol',856,-6120,0,62,54,27,aquarium,'culture'],
  ['samudra','Samudra Ancol',831,-6280,0,38,49,16,samudra,'culture'],
  ['putriDuyung','Putri Duyung Ancol',712,-6568,0,162,95,19,cottages,'hotel'],
  ['discoveryAncol','Discovery Hotel Ancol',-452,-6091,0,73,63,39,waterfrontHotel,'hotel'],
  ['mercureAncol','Mercure Hotel Ancol',170,-6530,0,191,51,38,waterfrontHotel,'hotel'],
  ['pasarSeni','Pasar Seni Ancol',425,-6090,0,57,52,13,market,'market'],
  ['marinaAncol','Marina Ancol',-679,-6725,0,55,192,13,marina,'transit'],
  ['pantaiAncol','Pantai dan dermaga Ancol',1390,-6820,0,252,110,15,promenade,'culture']
];
