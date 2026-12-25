import * as THREE from 'three';
import {sign} from '../../bsd-landmarks.js';
import {hipped,wall} from '../../kawasan/bogor.js';

// OSM 403418102, 321771591, 5078898525, 1376419270 and 1220221787.
// Keep the existing roads between the falls, campground and maze.
export const plans={
  museumAngkut:[629082,187676,0,282,195,27,[[-129,-98,140,-48,131,97,-141,45]]],
  bns:[630770,189614,.35,102,426,37,[[-39,-216,47,-195,35,-122,36,0,48,115,43,206,-41,195,-39,50,-47,-77,-27,-78,-27,-94,-48,-94]]],
  cobanRondo:[624397,188310,0,186,294,93,[[-88,80,-82,-58,-36,-93,-13,-211,28,-214,15,-75,76,-43,90,72]]],
  labirinRondo:[625296,186488,-.078,42,42,9,[[-21,-21,21,-21,21,21,-21,21]]],
  kemahRondo:[625098,186748,0,436,236,25,[[-218,1,-206,-118,7,-104,7,-68,216,-64,187,22,60,57,39,118,-144,80,-193,44]]]
};

const tau=Math.PI*2,cream=0xffedcc,brick=0xb34d30,slate=0x354454,glass=0x274c62,
  gold=0xffb535,red=0xea3448,teal=0x1f9c99,pine=0x235438,wood=0x88603e;
const colors=[red,gold,0x41ceef,0xfa65ac,0x8ddd53,0x9467ff];
const disk=new THREE.CylinderGeometry(.5,.5,1,12),cone=new THREE.ConeGeometry(.5,1,8),
  rock=new THREE.IcosahedronGeometry(.5),orb=new THREE.SphereGeometry(.5,10,6);
function path(k,points,w=4,c=0xc4a582){
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[a,b]=points[i];
    k.frame((x+a)/2,(z+b)/2,Math.atan2(z-b,a-x))(c,0,.34,0,Math.hypot(a-x,b-z)+1,.46,w);
  }
}
function pineTree(k,x,z,h){
  k.box(wood,x,h*.32,z,.8,h*.64,.8);
  k.shape(cone,pine,x,h*.68,z,h*.44,h*.8,h*.44);
  if(k.detail)k.shape(cone,0x457345,x,h*.86,z,h*.31,h*.55,h*.31);
}

// The original rooftop plane and hall stand at the east end of the grounds.
export function exhibits(k){
  const {box,building,shape,tree}=k;
  // Floating market and pedestrian bridge in front of the exhibition halls.
  k.lake(67,46,95,63);
  for(let i=0;i<12;i++){
    const a=i*tau/12,x=67+46*Math.cos(a),z=46+30*Math.sin(a);
    if(i===5||i===9)continue;
    box(wood,x,3,z,9,5,8);
    hipped(k,x,z,10,9,5.4,4,i%3?brick:wood);
    if(k.detail)for(const s of [-3,3])box(cream,x+s,3,z-4,.36,5,.36);
  }
  box(wood,63,2,46,5,.7,64);
  for(const s of [-1,1])box(cream,63+s*2.4,3,46,.28,.35,64);
  for(let i=0;i<5;i++){
    const x=32+i*16,z=45+12*Math.sin(i*3.7);
    shape(rock,colors[i],x,1.6,z,8,1.8,3,i*.7);
  }
  // Gangster Town, rows of shopfronts and period cars.
  path(k,[[-102,-37],[-108,30],[-42,39],[5,39],[22,25]],11,0x54565a);
  for(const side of [-1,1])for(let i=0;i<7;i++){
    const x=-104+side*12,z=-34+i*9,h=8+i%3*3;
    box([brick,cream,0x84948b,0xd69059][(i+side+1)%4],x,h/2,z,12,h,8.8);
    box(slate,x,h,z,12.6,.7,9);
    box(glass,x-side*6,3,z,.25,4,7);
    if(k.detail)for(let j=7;j<h;j+=3)for(const t of [-2,0,2])box(glass,x-side*6,j,z+t,.35,1.7,1.3);
    if(i%2===0){
      box(side>0?red:slate,x-side*9,1,z,2.4,1.2,5);
      box(cream,x-side*9,2,z,2,1,2.8);
    }
  }
  // Palace courtyard, enclosed galleries and glazed roofs.
  for(const s of [-1,1])building(-53+s*25,2,23,61,13,cream,slate,-.11);
  box(cream,-53,8,-32,74,16,15);
  box(slate,-53,16,-32,76,1,16);
  box(cream,-53,17,-30,23,5,17);
  for(let i=-8;i<=8;i++){
    box(glass,-53+i*4,10,-24,2,7,.3);
    box(cream,-55+i*4,7,-23,1,14,1.3);
  }
  shape(disk,0x4f9caa,-53,1,2,15,1,15);
  shape(orb,cream,-53,3,2,3,6,3);
  building(-58,-58,100,31,12,slate,brick,-.16);
  building(14,-23,27,52,11,cream,slate,-.13);
  building(44,-22,28,50,12,cream,0xa7aaa8,-.13);
  for(let i=0;i<19;i++)tree(-119+13*i,-82+i*2.25,9+i%3);
  for(let i=0;i<12;i++)tree(-124+i*11,41+i*1.8,8+i%4);
}

function lamp(k,c,x,y,z,w,h=w){
  k.m.shape(rock,c,x,y,z,w,h,w,0,false,true);
}
function carousel(k,x,z,r){
  k.shape(disk,red,x,1,z,2*r,1.5,2*r);
  k.shape(disk,gold,x,6,z,3,12,3);
  k.shape(cone,0xef436d,x,13,z,r*2.25,7,r*2.25);
  for(let i=0;i<12;i++){
    const a=i*tau/12,u=x+r*.85*Math.cos(a),v=z+r*.85*Math.sin(a);
    k.light(gold,u,6,v,.3,9,.3);
    lamp(k,colors[i%6],u,10,v,1.6);
    k.box(cream,u,3.5,v,3,1.6,1.6);
  }
}
export function nightPark(k){
  const {box,tree,shape,light}=k;
  path(k,[[0,-190],[0,-101],[-19,-72],[-19,-15],[0,21],[2,86],[2,170]],7);
  // Entrance faces the west-side lane. The bright letters sit above the booths.
  const f=k.frame(-20,-82,-Math.PI/2);
  f(slate,0,10,0,36,6,4);
  for(const s of [-1,1])f(red,15*s,5,0,5,10,5);
  sign(k,wall(-20,-82,-Math.PI/2,35),'BATU NIGHT SPECTACULAR',10,2,'#ffe44a',2.2);
  // Lampion Garden: winding paths, lantern arches, flower beds.
  for(let i=0;i<25;i++){
    const z=-194+i*4,x=14*Math.sin(i*.44);
    for(const s of [-1,1]){
      const u=x+s*7;
      box(wood,u,2,z,.3,4,.3);
      lamp(k,colors[(i+(s+1)*2)%6],u,4,z,2.6,3.6);
      if(k.detail)lamp(k,gold,u,2.4,z,.7,1.6);
    }
    if(i%4===0)for(let j=1;j<8;j++)lamp(k,colors[j%6],x+7*Math.cos(j*Math.PI/8),4+7*Math.sin(j*Math.PI/8),z,1.7);
    tree(i%2?32:-31,z,10+i%5);
  }
  for(let i=0;i<7;i++){
    const x=i%2?23:-24,z=-187+i*13;
    for(let j=0;j<6;j++)lamp(k,colors[i%6],x+3*Math.cos(j*tau/6),2,z+3*Math.sin(j*tau/6),3);
    lamp(k,cream,x,3,z,3.5);
  }
  // A lit elevated loop with a train following the tangent.
  const track=new THREE.CatmullRomCurve3([[-32,-49,8],[-12,-65,15],[21,-57,8],[20,-33,6],[25,-5,21],[3,5,10],[-29,-8,6]]
    .map(([x,z,y])=>new THREE.Vector3(x,y,z)),true);
  k.m.shape(new THREE.TubeGeometry(track,k.detail?96:36,.45,5,true),0x50dfff,0,0,0,1,1,1,0,false,true);
  for(let i=0;i<18;i++){
    const p=track.getPointAt(i/18);
    box(slate,p.x,p.y/2,p.z,.6,p.y,.6);
    if(k.detail)light(red,p.x,p.y/2,p.z,.75,p.y*.8,.75);
  }
  if(k.detail)for(let i=0;i<3;i++)k.actor(g=>{
    g.box(red,0,1.1,0,4.5,1.6,2.7);
    g.light(gold,0,1,0,4.6,.5,2.8);
    g.box(slate,0,2,0,3,.7,2);
  },(o,t)=>{
    const u=(1+t/27-i*.022)%1;
    o.position.copy(track.getPointAt(u));
    o.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),track.getTangentAt(u));
  });
  carousel(k,14,28,13);
  carousel(k,-21,50,10);
  // Chair swing, with the roof, cables and seats rotating together.
  shape(disk,0x62368b,-9,15,10,4,30,4);
  shape(cone,gold,-9,33,10,19,7,19);
  const ride=g=>{
    for(let i=0;i<12;i++){
      const a=i*tau/12,x=13*Math.sin(a),z=13*Math.cos(a);
      g.beam(cream,[x*.6,30,z*.6],[x,19,z],.12);
      g.light(colors[i%6],x,19,z,2,1.4,2);
      lamp(g,gold,x*.6,30,z*.6,1.2);
    }
  };
  if(k.detail)k.actor(ride,(o,t)=>{o.position.set(-9,0,10);o.rotation.y=t*.54;});
  for(const [x,z,w,d,h] of [[-10,87,45,37,10],[8,150,61,82,14],[18,-80,25,26,9]]){
    box(0x815b8b,x,h/2,z,w,h,d);
    hipped(k,x,z,w,d,h,4,slate);
    for(const s of [-1,1])light(s<0?gold:teal,x,h,z+s*d/2,w,.6,.5);
  }
  for(let i=0;i<24;i++)lamp(k,colors[i%6],-34+i*3,6,108,1.5);
}

// The pool is at the map pin. The river and the access path run north.
// A faceted cliff tapers back into the forest behind the 84 m drop.
export function falls(k){
  const {shape,detail,box}=k;
  for(let i=-10;i<=10;i++){
    const x=i*7,z=13-.007*x*x,h=84-23*Math.pow(Math.abs(i/10),2)+3*Math.sin(i*7);
    for(let j=0;j<4;j++){
      const y=h*(j+.5)/4,v=z+2*Math.sin(i*4+j*2);
      shape(rock,[0x53483d,0x635749,0x454741,0x596541][(i+12+j)%4],x,y+6.5,v+15,19,h*.48,33,i*.31);
      box(0x514f43,x,y,v+20,9,h*.26,37);
      if(detail&&Math.abs(i)>1)shape(rock,0x46632d,x,y+4,v-1,12,6,9,i);
    }
    for(let j=0;j<3;j++){
      const y=h*(1-j*.24);
      shape(rock,0x356036,x,y-6,z+15+j*19,25,26,32,i);
      if(detail)shape(cone,pine,x,y+6,z+15+j*19,9,18,9);
    }
  }
  // Layered ribbons and foam. Only the spray moves at close range.
  for(let i=-4;i<=4;i++){
    const points=[new THREE.Vector3(i*.54,84,19),new THREE.Vector3(i*.55,83,10),
      new THREE.Vector3(i*.6,71,6),new THREE.Vector3(i*.72,42,3),new THREE.Vector3(i*1.17,2,-1)];
    shape(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),detail?22:8,.72,5),i%2?0xe8fdff:0xb1deea,0,0,0,1,1,1);
  }
  k.lake(0,-9,36,24);
  for(let i=0;i<26;i++){
    const x=10*Math.sin(i*7),z=-5+5*Math.cos(i*4);
    shape(rock,0xe3f6f5,x,2,z,4,3+i%5,4,i);
  }
  if(detail)for(let i=0;i<6;i++)k.actor(g=>{
    for(let j=0;j<8;j++)g.shape(rock,0xe7f7ff,5*Math.cos(j*4),j*1.7,0,.5,2.6,.6);
  },(o,t)=>o.position.set(0,2+(80-(t*28+i*13)%80)*.83,-1+(80-(t*28+i*13)%80)*.09));
  path(k,[[0,-15],[2,-40],[13,-63],[4,-104],[10,-153],[8,-203]],8,0x67afba);
  path(k,[[-18,-21],[-24,-56],[-7,-93],[-1,-132],[0,-185],[8,-207]],3.6);
  box(wood,-16,1.4,-24,15,1,9);
  for(let i=0;i<8;i++)box(cream,-23+i*2,2.5,-20,.35,2,.35);
  box(wood,-16,3.4,-20,15,.3,.4);
  for(const [x,z] of [[-34,-43],[25,-58],[0,-168]]){
    for(const a of [-3,3])for(const b of [-3,3])box(wood,x+a,3,z+b,.4,6,.4);
    hipped(k,x,z,8,8,6,4,brick);
  }
  for(const side of [-1,1])for(let i=0;i<45;i+=detail?1:2){
    const x=side*(30+(i*19)%48),z=-66+(i*23)%99;
    pineTree(k,x,z,14+i%12);
    shape(rock,0x365a2e,x,6,z,16,15,16,i);
    if(detail)pineTree(k,side*14+6,-77-i*2.9,10+i%9);
  }
  for(let i=0;i<20;i++)shape(rock,0x656259,Math.cos(i*tau/20)*19,1.8,-8+13*Math.sin(i*tau/20),4,3,4,i);
}

export function maze(k){
  const {box,shape}=k;
  box(0xcab78b,0,.32,0,42,.6,42);
  const hedge=(x,z,w,d)=>{
    box(0x285426,x,1.6,z,w,2.6,d);
    box(0x659431,x,2.9,z,w+.1,.42,d+.1);
  };
  // Offset openings on successive sides lead to the viewing platform.
  for(let i=0;i<5;i++){
    const r=20-i*3.5;
    for(const s of [-1,1]){
      if(i%4===(s===1?0:2)){
        for(const j of [-1,1])hedge(j*(r+1.6)/2,s*r,r-1.6,1.25);
      }else hedge(0,s*r,2*r,1.25);
      if(i%4===(s===1?1:3)){
        for(const j of [-1,1])hedge(s*r,j*(r+1.6)/2,1.25,r-1.6);
      }else hedge(s*r,0,1.25,2*r);
    }
  }
  for(let i=0;i<4;i++){
    const r=18.25-i*3.5;
    hedge(i%2?r:-r,4,1.25,3.5);
  }
  for(const x of [-2,2])for(const z of [-2,2])box(wood,x,3, z,.42,6,.42);
  box(wood,0,3,0,5,.5,5);
  shape(cone,brick,0,7,0,8,3,8);
}

const tent=new THREE.CylinderGeometry(.2,.5,1,4);
export function camp(k){
  path(k,[[-197,-24],[-103,-17],[-23,-24],[64,-16],[139,-21],[196,-36]],5);
  for(let i=0;i<32;i++){
    const x=-168+i%8*45,z=-70+Math.floor(i/8)*43+8*Math.sin(i*5);
    if(Math.abs(z+21)<9||x>0&&z< -58)continue;
    const a=i*.83;
    k.shape(tent,colors[i%6],x,2,z,11,4,10,a);
    k.frame(x,z,a)(slate,0,1.3,3,2,2.6,1);
  }
  for(let i=0;i<100;i++){
    const x=-185+i%25*15,z=[-49,38,-8,8][i%4]+10*Math.sin(i*7);
    if(Math.abs(x-73)>9)pineTree(k,x,z,14+i%10);
  }
  for(let i=0;i<8;i++)pineTree(k,-112+i*20,65,21);
  k.building(13,8,25,15,7,wood,brick);
}

export const rows=[
  {id:'bns',name:'Batu Night Spectacular',alias:['BNS','Batu Night Spectaculer','Lampion Garden'],kind:'park',h:37,draw:nightPark,view:{zoom:356,bearing:284,pitch:43,portrait:[483,193,52]}},
  {id:'cobanRondo',name:'Air Terjun Coban Rondo',alias:['Cuban Rondo','Coban Rondo Pujon'],kind:'landmark',h:106,draw:falls,view:{zoom:152,bearing:173,pitch:23,portrait:[220,180,22]}},
  {id:'labirinRondo',name:'Taman Labirin Coban Rondo',alias:['Labirin Pujon'],kind:'park',h:9,draw:maze,view:{zoom:64,bearing:7,pitch:58,portrait:[109,5,60]}},
  {id:'kemahRondo',name:'Bumi Perkemahan Coban Rondo',alias:['Camping Ground Coban Rondo'],kind:'park',h:28,draw:camp,view:{zoom:324,bearing:15,pitch:43,portrait:[670,80,50]}}
].map(row=>({...row,group:'Malang dan Kediri',view:{...row.view,scaled:false}}));
