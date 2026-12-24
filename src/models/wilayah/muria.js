import * as THREE from 'three';
import { at, sign } from '../bsd-landmarks.js';
import { grow, mass } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, spot, steps, wall } from '../kawasan/bogor.js';

// Landmarks around mount Muria, Lasem and Blora after photos. Outlines are from
// OpenStreetMap, or from satellite imagery where the map has none. The front of
// each faces +z. Dimensions in metres; most heights are estimates.
export const plans={
  alunPati:[465364.9,63257.4,1.3999,133,79.6,8,[[47.7,39.8,54.9,39,64.4,31.2,66.5,24.4,65.2,-23.9,59.9,-34.1,48.2,-38.1,-50.3,-39.8,-62.8,-35.6,-66.5,-29.2,-64.6,21.7,-56.6,34.3,-43.2,38.8]]],
  patiMasjid:[465272,63279.6,1.0937,39.4,43.7,20,[[19.7,20,17.6,-15.8,16.1,-21.9,-19.7,-20.5,-16.8,21.9]]],
  patiMenara:[465306,63255.5,1.0937,6.4,6.4,40,[[-3.2,-3.2,3.2,-3.2,3.2,3.2,-3.2,3.2]]],
  demakAgung:[420802.7,78858.67,1.3723,62.3,47,22,[[3,-10,2.9,-23.5,-31.1,-23.5,-31,23.5,4.7,23.5,4.6,2.3,31.1,2.3,31.1,-10]]],
  demakMenara:[420833,78889,1.3723,11.4,11.4,24,[[-5.7,5.7,5.7,5.7,5.7,-5.7,-5.7,-5.7]]],
  menaraKudus:[442420,68864,1.3968,42,57,19,[[-20.5,26.5,-20.5,10,-12,-6,-12,-30.5,11,-30.5,11,24.5,-4,24.5,-4,26.5]]],
  menaraUtara:[442403.27,68840.14,2.9829,16,12.8,9,[[8,6.4,8,-6.4,-8,-6.4,-8,6.4]]],
  menaraSelatan:[442396.84,68880.53,-.174,17.5,14.5,9,[[-8.7,-7.2,-8.8,5.2,-6.6,5.2,-6.6,7.3,-.4,7.3,-.4,2.2,8.7,2.2,8.8,-7.3]]],
  kretekKudus:[442975.37,71314.87,1.1925,41,41,15,[[-6,20.5,6,20.5,6,16.5,16.5,16.5,16.5,6,20.5,6,20.5,-6,16.5,-6,16.5,-16.5,6,-16.5,6,-20.5,-6,-20.5,-6,-16.5,-16.5,-16.5,-16.5,-6,-20.5,-6,-20.5,6,-16.5,6,-16.5,16.5,-6,16.5]]],
  kretekPatung:[442999,71324.3,1.1925,15,11,7,[[-7.5,5.5,7.5,5.5,7.5,-5.5,-7.5,-5.5]]],
  kartiniJepara:[424119.03,45048.23,-.5934,16.4,15.2,8,[[-8.2,7.6,8.2,7.6,8.2,-7.6,-8.2,-7.6]]],
  jeparaA:[424109.59,45031.87,-2.1444,33.9,15.3,9,[[16.9,7.7,16.8,-7.7,-16.9,-7.7,-16.8,7.7]]],
  jeparaC:[424128.16,45032.95,1.0038,16.3,14.5,8,[[-8.2,-7.3,-8.1,7.3,8.2,7.3,8.1,-7.3]]],
  jeparaD:[424137.92,45057.85,-2.1211,21.5,12.4,8,[[-10.7,6.2,10.7,6.2,10.7,-6.2,-10.7,-6.2]]],
  jeparaE:[424151.18,45068.85,.9684,15.8,13.2,8,[[-7.9,-6.6,-7.8,6.6,7.9,6.6,7.8,-6.6]]],
  jeparaF:[424161.98,45079.1,.9818,13.2,12.8,8,[[6.5,-6.4,-6.6,-6.4,-6.5,6.4,6.6,6.4]]],
  jeparaGapura:[424111.8,45059,-.5934,16,2.4,9,[[-8,1.2,8,1.2,8,-1.2,-8,-1.2]]],
  tuguKartini:[423969,45780,0,7.6,7.6,10,[[-3.8,3.8,3.8,3.8,3.8,-3.8,-3.8,-3.8]]],
  kartiniRembang:[499705.39,58131.07,-3.0469,36.3,72.1,12,[[3.9,36.1,3.9,30.1,13.2,30.3,13.7,6.5,6.5,6.3,6.4,3.1,9,3.2,9,4.9,15.5,5,15.5,1.1,17.7,1.1,18.2,-29,3.5,-29.4,3.4,-36.1,-6.5,-36.1,-6.4,-29.7,-18.2,-29.8,-17.8,2.5,-15.6,2.6,-15.6,4.3,-9.2,4.4,-9.3,2.7,-6.5,2.8,-6.5,5.8,-14,5.7,-14.6,30,-4.9,30.1,-4.8,35.9]]],
  rembangGerbang:[499698.5,58024,-3.0469,14,11,8,[[-7,5.5,7,5.5,7,-5.5,-7,-5.5]]],
  lasemJami:[510445.75,57139.88,1.3814,44,40,31,[[-21.5,21,21.5,21,21.5,-17,-21.5,-17]]],
  lasemLama:[510421.76,57135.44,1.3951,18.8,15.1,15,[[9.4,-7.6,-9.4,-7.6,-9.3,7.3,9.4,7.6]]],
  lawangOmbo:[510031.97,56807.83,-1.5974,34.1,33.5,9,[[17.1,16.8,17.1,6.4,8.4,6.4,8.4,-7.6,10.7,-7.5,10.7,-16.8,-4.2,-16.8,-4.2,-8.4,3.9,-8.4,3.9,4.4,-17.1,4.4,-17.1,16.8]]],
  bledugKuwu:[474350,103535,0,240,120,10,[Array.from({length:24},(_,i)=>[120*Math.cos(i*Math.PI/12),60*Math.sin(i*Math.PI/12)]).flat()]],
  cepuKA:[526312.04,107577.96,-2.5303,50.6,11.7,9,[[5.8,5.8,5.7,2.9,25.3,2.9,25.2,-5.8,-25.3,-5.8,-25.2,1.6,-4.3,1.6,-4.2,5.8]]],
  cepuPeron:[526319.59,107591.31,-2.5129,59,18.3,12,[[-29.3,9.1,29.5,9.1,29.3,-9.1,-29.5,-9.1]]]
};
Object.assign(footprints,plans);
const group='Muria dan Blora',pi=Math.PI,white=0xf5f3ea,cream=0xf0dfb4,stone=0xbdb8aa,dark=0x2d3338,glass=0x33505f,tile=0xb4583a,maroon=0x74382c,
  shingle=0x4a4745,brick=0xb2532f,clay=0x96422a,pale=0xc4683e,bronze=0x48433d,wood=0x5a3728,steel=0xc3cacb,silver=0xb9c1c6,gold=0xc9a13d,red=0xd3262b;
const post=new THREE.CylinderGeometry(.5,.5,1,10),disc=new THREE.CylinderGeometry(.5,.5,1,18).rotateX(pi/2),ball=new THREE.SphereGeometry(.5,12,8),
  half=new THREE.SphereGeometry(.5,24,9,0,2*pi,0,pi/2),octa=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),puff=new THREE.IcosahedronGeometry(.5,1),rock=new THREE.DodecahedronGeometry(.5,0),
  drape=new THREE.CylinderGeometry(.3,.5,1,9);
const lathe=(p,n=18)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
// Unit profiles: bulbous dome, tall dome, finial.
const onion=lathe([[.34,0],[.45,.12],[.5,.3],[.46,.5],[.32,.7],[.14,.85],[.04,.94],[0,1]]),egg=lathe([[.44,0],[.5,.2],[.48,.45],[.38,.7],[.2,.9],[0,1]],14),
  finial=lathe([[.5,0],[.5,.1],[.22,.16],[.36,.3],[.36,.36],[.14,.44],[.24,.56],[.1,.66],[0,1]],10);
const shapeOf=points=>new THREE.ExtrudeGeometry(new THREE.Shape(points.map(q=>new THREE.Vector2(...q))),{depth:1,bevelEnabled:false});
// Pointed arch outline: half width a, springing b, top c.
const ogive=(a,b,c,n=7)=>{const q=Array.from({length:n+1},(_,i)=>{const t=i/n;return [a*(1-t**2.1),b+(c-b)*t];});return [[a,0],...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[-a,0]];};
const lancet=shapeOf([[-.5,0],[.5,0],[.5,.5],[.36,.7],[0,1],[-.36,.7],[-.5,.5]]);

// Four sloping sides between two rectangles, with a dark eave board.
function tier(k,x,z,w,d,y,w1,d1,y1,color,eave=wood){
  for(const s of [-1,1]){
    facet(k,color,[[x-w/2,y,z+s*d/2],[x+w/2,y,z+s*d/2],[x+w1/2,y1,z+s*d1/2],[x-w1/2,y1,z+s*d1/2]]);
    facet(k,color,[[x+s*w/2,y,z-d/2],[x+s*w/2,y,z+d/2],[x+s*w1/2,y1,z+d1/2],[x+s*w1/2,y1,z-d1/2]]);
    if(k.detail)for(const e of [-1,1])k.beam(eave,[x+s*w/2,y+.1,z+e*d/2],[x+s*w1/2,y1+.08,z+e*d1/2],.12);
  }
  k.box(eave,x,y-.14,z,w-.1,.3,d-.1);
}
const mustaka=(k,x,y,z,w,h,c=gold)=>k.detail?k.shape(finial,c,x,y,z,w,h,w):k.box(c,x,y+h/2,z,w*.4,h,w*.4);
const flag=(k,x,z,h,y=0)=>{k.shape(post,0xe4e6e4,x,y+h/2,z,.12,h,.12);k.box(red,x+.85,y+h-.4,z,1.6,.55,.05);k.box(white,x+.85,y+h-.95,z,1.6,.55,.05);};
// Hall on a mapped outline that is part of a larger site.
function hall(k,p,key,h,rise,{color=tile,walls=white,over=1,shutter=glass,cut=1}={}){
  const [x,z,a,w,d]=plans[key],s=spot(p,x,z,a),f=k.frame(s.x,s.z,s.yaw);
  f(walls,0,h/2,0,w,h,d);f(stone,0,.35,0,w+.2,.7,d+.2);
  hipped(k,s.x,s.z,w,d,h,rise,color,{yaw:s.yaw,over,cut});
  for(let i=0;i<4;i++){
    const yaw=s.yaw+i*pi/2,l=i%2?d:w,o=(i%2?w:d)/2;
    row(k,wall(s.x+Math.sin(yaw)*o,s.z+Math.cos(yaw)*o,yaw,l),Math.round(l/4),1.2,1.7,2.2,{color:shutter,trim:0xffffff});
  }
  return s;
}
// A bronze figure in a long skirt; arms end at the given points.
function person(k,x,y,z,s,{arms=[],hat,sit,yaw=0,color=bronze}={}){
  const c=Math.cos(yaw),n=Math.sin(yaw),at=(u,v,w)=>[x+(u*c+w*n)*s,y+v*s,z+(w*c-u*n)*s];
  const put=(g,u,v,w,a,b,d)=>{const q=at(u,v,w);k.shape(g,color,...q,a*s,b*s,d*s,yaw);};
  const e=sit?.55:0;
  sit?put(drape,0,.2,.14,.95,.4,1):put(drape,0,.45,0,.5,.9,.42);
  put(octa,0,1.13-e,0,.44,.5,.27);put(ball,0,1.56-e,0,.24,.32,.27);put(ball,0,1.62-e,-.1,.24,.2,.22);
  if(hat)put(half,0,1.62-e,0,.62,.3,.62);
  for(const [i,a] of [[-1,arms[0]||[-.34,.72-e*.6,.14]],[1,arms[1]||[.34,.72-e*.6,.14]]])k.beam(color,at(i*.2,1.32-e,0),at(...a),.065*s);
}

// Great Mosque of Demak: a wide tiled hall under three roofs, the porch in front
// and the iron minaret of 1932 on the square.
function demak(k,p){
  const {box}=k,c=-13.1;
  box(stone,c,.3,0,36,.6,47);
  box(white,c,2.7,-7.6,32,4.4,29);
  row(k,wall(c,6.9,0,31),5,.6,2.1,3.2,{color:wood,trim:0x8fa89a});
  for(const s of [-1,1])row(k,wall(c+s*16,-7.6,s*pi/2,28),6,1.4,1.5,2.2,{color:wood,trim:0x8fa89a});
  row(k,wall(c,-22.1,pi,31),6,1.4,1.5,2.2,{color:wood,trim:0x8fa89a});
  for(let i=0;i<=8;i++)for(const v of [22.3,15.5])if(v>20||i%2===0){
    const u=c-16.8+i*4.2;
    box(white,u,2.6,v,.55,4.2,.55);box(dark,u,1.1,v,.7,1.1,.7);
  }
  for(const s of [-1,1])for(let i=0;i<9;i++)box(white,c+s*16.9,2.6,-21.5+i*4.7,.45,4.2,.45);
  // Lower roof of porch and hall in one sweep, then the two upper roofs.
  tier(k,c,0,37.4,49,4.9,16,20,11.1,shingle,0xd9d5b8);
  box(dark,c,11.2,0,16.2,.36,20.2);
  box(wood,c,11.8,-1.5,14.4,1.2,14.4);
  tier(k,c,-1.5,16.6,16.6,12.1,8.6,8.6,16,shingle);
  box(wood,c,16.4,-1.5,7.9,1.2,7.9);
  if(k.detail)for(let i=0;i<4;i++)row(k,wall(c+Math.sin(i*pi/2)*3.95,-1.5+Math.cos(i*pi/2)*3.95,i*pi/2,7.6),5,16.05,.9,.7,{color:0xa9c0b4});
  tier(k,c,-1.5,10.6,10.6,16.9,.6,.6,21.6,shingle);
  mustaka(k,c,21.4,-1.5,1.1,2.5,0x8c5a34);
  // North wing.
  box(white,17.9,1.9,-3.8,26,3.8,11.6);
  hipped(k,17.9,-3.8,26,11.6,3.8,2.7,shingle,{over:.5});
  row(k,wall(17.9,2,0,26),7,1,1.6,2.1,{color:glass,trim:0xffffff});
  // Minaret: four lattice legs, stairs, a square canopy and an octagonal cabin.
  const [mx,mz]=plans.demakMenara,{x,z}=spot(p,mx,mz),leg=y=>2.6-.045*y;
  box(stone,x,.5,z,7.4,1,7.4);
  const corner=(i,y)=>[x+[-1,1,1,-1][i%4]*leg(y),y,z+[-1,-1,1,1][i%4]*leg(y)];
  const levels=[1,5,8.6,11.8,14.8,17.6];
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const a=levels[j],b=levels[j+1];
    k.beam(steel,corner(i,a),corner(i,b),.14);k.beam(steel,corner(i,b),corner(i+1,b),.09);
    if(k.detail){k.beam(steel,corner(i,a),corner(i+1,b),.07);k.beam(steel,corner(i+1,a),corner(i,b),.07);}
  }
  for(let j=0;j<5;j++)k.beam(0x6e7a7c,[x+(j%2?1.3:-1.3),levels[j],z],[x+(j%2?-1.3:1.3),levels[j+1],z],.3);
  for(const [y,w] of [[8.6,6.6],[17.6,6]]){
    box(0x7f8a8a,x,y,z,w,.25,w);
    for(let i=0;i<4;i++){const f=k.frame(x,z,i*pi/2);f(steel,0,y+1.1,w/2,w,.09,.09);if(k.detail)for(let j=0;j<9;j++)f(steel,(j/8-.5)*w,y+.6,w/2,.06,1,.06);}
  }
  tier(k,x,z,11,11,11.9,3,3,13,0x8a9292,0x5e686a);
  k.shape(octa,0x4d8a7c,x,19.2,z,3.9,3,3.9);
  for(let i=0;i<8;i++){const a=i*pi/4+pi/8;row(k,wall(x+Math.sin(a)*1.8,z+Math.cos(a)*1.8,a,1.4),1,18.2,.85,1.8,{color:glass});}
  k.shape(octa,0x6f7b7c,x,20.8,z,5.4,.3,5.4);k.shape(octa,0x5b9585,x,21.2,z,3.9,.6,3.9);
  k.shape(onion,silver,x,21.4,z,4.4,3,4.4);
  k.beam(0x7c4a34,[x,24.2,z],[x,26.3,z],.07);k.box(0x7c4a34,x+.25,25.9,z,.55,.12,.1);
}

// Courses of the brick tower: bottom, top, width.
const courses=[[4.6,5.2,10.4],[5.2,5.7,9.8],[5.7,7.2,9.2],[7.2,7.6,9.7],[7.6,8,10.1],[8,8.4,9.6],[8.4,9.6,9],[9.6,10,9.4],[10,10.4,8.7],[10.4,10.8,8],[10.8,11.2,7.3],[11.2,13.2,6.5],[13.2,13.5,7],[13.5,14.6,6.5],[14.6,15,7],[15,15.4,7.5],[15.4,15.8,8],[15.8,16.2,8.5]];
// Menara Kudus and the Al-Aqsha mosque: a brick temple tower with a tiled
// pavilion, the domed porch and the old roofs in three tiers behind.
function kudus(k,p){
  const {box}=k,x=-13.4,z=19.2;
  hall(k,p,'menaraUtara',4.6,3.6,{color:tile});hall(k,p,'menaraSelatan',4.4,3.4,{color:tile});
  // Old prayer hall and its front hall.
  box(white,-1.2,2.6,-18.2,20,5.2,22.6);
  tier(k,-1.2,-18.2,22.4,24.2,5.2,10,11,9.4,maroon,cream);
  box(wood,-1.2,9.8,-18.2,9.2,1.2,10);
  tier(k,-1.2,-18.2,11.4,12.2,10.3,5,5.4,13,maroon,cream);
  box(wood,-1.2,13.3,-18.2,4.4,1,4.8);
  tier(k,-1.2,-18.2,6.4,6.8,13.7,.4,.4,17,maroon,cream);
  mustaka(k,-1.2,16.8,-18.2,.9,1.9);
  for(const s of [-1,1])row(k,wall(-1.2+s*10,-18.2,s*pi/2,22),5,1.2,1.6,2.6,{color:glass,trim:wood});
  box(white,.2,2.4,-1.3,21,4.8,10.6);
  hipped(k,.2,-1.3,21,10.6,4.8,4,maroon,{over:.35});
  row(k,wall(-10.3,-1.3,-pi/2,10),3,1,1.8,2.6,{color:glass,trim:wood});
  // Domed porch.
  const u=2.6,v=11.4;
  box(white,u,5.2,v,16.6,8,14.6);box(stone,u,.4,v,16.8,.8,14.8);
  box(white,u+1,5.4,19.4,8.4,8.6,3);
  box(dark,u+1,2.6,20.96,5,4,.2);
  const crest=(cx,cz,w,d,y)=>{
    box(0x4a2a26,cx,y,cz,w+.4,1,d+.4);
    if(k.detail)for(let i=0;i<4;i++){const l=i%2?d:w,o=(i%2?w:d)/2+.2,f=k.frame(cx,cz,i*pi/2),n=Math.round(l/.85);for(let j=0;j<n;j++)f(0x33201f,((j+.5)/n-.5)*l,y+.65,o,.42,.4,.34);}
  };
  crest(u,v,16.6,14.6,9.4);crest(u+1,19.4,8.4,3,10);
  for(const s of [-1,1]){
    row(k,wall(u+s*8.3,v,s*pi/2,14),4,5.1,2.1,2.3,{geo:lancet,color:glass,trim:0xffffff});
    row(k,wall(u+s*8.3,v,s*pi/2,14),4,1,1.8,3,{color:dark});
    row(k,wall(u+s*6.3+.2,18.7,0,3.6),1,5.1,2.1,2.3,{geo:lancet,color:glass,trim:0xffffff});
    for(let i=0;i<2;i++)k.shape(post,0xe9e4c8,u+s*(5.4+i*2.2),2.4,19.6,.6,4,.6);
    // Slender turrets with grey bands.
    const m=u+1+s*4.3,n=21.6;
    k.shape(post,white,m,6.4,n,1.5,12.8,1.5);
    if(k.detail)for(let i=0;i<4;i++)k.shape(post,0x8d8672,m,1.6+i*1.5,n,1.62,.8,1.62);
    for(const y of [7.5,12.9])k.shape(post,0x4a2a26,m,y,n,2,.5,2);
    k.shape(octa,cream,m,13.6,n,1.2,1.1,1.2);k.shape(post,0x4a2a26,m,14.25,n,1.7,.25,1.7);
    k.shape(onion,silver,m,14.3,n,1.8,1.7,1.8);k.box(silver,m,16.2,n,.1,.9,.1);
  }
  row(k,wall(u+1,20.9,0,6),1,4.9,4.6,2.4,{geo:lancet,color:glass,trim:0xffffff});
  box(dark,u+1,8.3,21,6.4,1.9,.3);
  sign(k,wall(u+1,21.2,0,6),'المسجد الأقصى',8.65,.82,'#ffffff',.06);
  sign(k,wall(u+1,21.2,0,6),'منارة قدس',7.75,.6,'#ffffff',.06);
  k.shape(post,white,u,10.3,10.8,11,1.2,11);
  k.shape(half,silver,u,10.8,10.8,10.6,14,10.6);
  if(k.detail)for(let i=0;i<18;i++)for(let j=0;j<6;j++){
    const a=i*pi/9,q=t=>[u+Math.sin(a)*5.34*Math.cos(t),10.8+7.05*Math.sin(t),10.8+Math.cos(a)*5.34*Math.cos(t)];
    k.beam(0x87919a,q(j*pi/12),q((j+1)*pi/12),.06);
  }
  mustaka(k,u,17.7,10.8,1,2.2,silver);
  // Walled court under the tower.
  box(brick,x,2.2,z,13.4,4.4,13.8);box(clay,x,.5,z,13.8,1,14.2);
  for(let i=0;i<3;i++)box(i%2?brick:clay,x,3.7+i*.34,z,13.6+i*.3,.3,14+i*.3);
  for(let i=0;i<4;i++){
    const f=k.frame(x,z,i*pi/2),o=(i%2?6.7:6.9)+.05;
    if(k.detail)for(let j=-1;j<=1;j++){f(clay,j*4,2.2,o,3.2,1.9,.16);f(pale,j*4,2.2,o+.06,2.7,1.4,.16);}
  }
  courses.forEach(([a,b,w],i)=>{box(i%2?clay:brick,x,(a+b)/2,z,w,b-a,w);});
  for(let i=0;i<4;i++){
    const yaw=i*pi/2,f=k.frame(x,z,yaw),dish=(c,u,y,o,s)=>k.shape(disc,c,x+Math.cos(yaw)*u+Math.sin(yaw)*o,y,z-Math.sin(yaw)*u+Math.cos(yaw)*o,s,s,.14,yaw);
    if(k.detail){
      for(let j=-1;j<=2;j++)f(pale,(j-.5)*2,6.45,4.6,1.4,.9,.16);
      for(let j=-4;j<=4;j++){dish(0xdfe6ea,j*.92,9,4.52,.56);dish(0x3f6a9a,j*.92,9,4.57,.28);}
      dish(0xdfe6ea,0,6.45,4.72,.56);
      for(const s of [-1,1])f(pale,s*2.1,12.2,3.26,1.3,1.2,.16);
    }
    // Niche on the shaft and the block that carries the clock.
    f(clay,0,12.4,3.3,1.5,2.4,.4);f(dark,0,12.3,3.46,.7,1.5,.16);if(k.detail)dish(0xdfe6ea,0,12.4,3.56,.4);
    f(clay,0,14.1,3.5,1.9,.5,.8);f(pale,0,15.3,3.9,2.6,1.4,.9);
    f(wood,0,17.2,4,1.9,2,.3);if(k.detail)dish(0x3a2a22,0,17.2,4.2,1.7);dish(0xf4f2e8,0,17.2,4.26,1.45);
    f(dark,0,17.45,4.36,.08,.5,.05);f(dark,.17,17.1,4.36,.36,.08,.05);
    for(const s of [-1,1]){f(wood,s*3.9,17.2,3.9,.3,2,.3);f(wood,s*2,17.2,3.9,.22,2,.22);}
    f(wood,0,16.6,4,7.8,.12,.12);
  }
  box(wood,x,17.1,z,2.4,2,2.4);
  tier(k,x,z,10.8,10.8,18.2,6.2,6.2,19.7,shingle);
  tier(k,x,z,6.6,6.6,20,.5,.5,22.3,shingle);
  if(k.detail)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])for(let i=1;i<6;i++)box(brick,x+a*(5.4-i*.44),18.45+i*.27,z+b*(5.4-i*.44),.2,.5,.2);
  mustaka(k,x,22.1,z,1,1.6);box(gold,x,23.5,z,1.3,.14,.14);
  // Brick gates to the street: one with a roof, one split.
  const pier=(a,b,s,h)=>{for(let i=0;i<5;i++)box(i%2?clay:brick,a+s*i*.16,h*(i+.5)/5,b,1.9-i*.32,h/5+.02,1.9-i*.26);};
  box(brick,-4.8,2.3,22,.9,4.6,1.6);box(brick,-1.9,2.3,22,.9,4.6,1.6);
  box(brick,-3.35,4,22,3.8,1.4,1.6);row(k,wall(-3.35,22.8,0,2),1,.05,1.9,3.1,{geo:round,color:dark});
  for(let i=0;i<3;i++)box(i%2?clay:brick,-3.35,4.9+i*.42,22,3.4-i*.8,.42,1.7-i*.2);
  for(const s of [-1,1])pier(3.6+s*2.4,23.4,s,4.4);
  box(clay,-.4,.7,23.3,2.6,1.4,.6);box(clay,8.7,.7,23.3,3.2,1.4,.6);
}

// Museum Kretek: a red joglo roof with a porch on each side, and the bronze
// group of cigarette makers on the lawn.
function kretek(k,p){
  const {box}=k,roof=0xb23a3c;
  box(stone,0,.2,0,30,.4,30);box(white,0,1.9,0,24,3.4,24);
  for(let i=0;i<4;i++){
    const f=k.frame(0,0,i*pi/2);
    row(k,wall(Math.sin(i*pi/2)*12,Math.cos(i*pi/2)*12,i*pi/2,23),7,.5,2.3,2.7,{color:i?0xe4ddcb:0xefeae0,trim:0x6d6a64});
    for(let j=0;j<8;j++)f(0x6a6660,-14+j*4,1.9,14.3,.4,3.3,.4);
    // Porch.
    for(const s of [-1,1])f(0x6a6660,s*4.6,1.9,19.4,.4,3.3,.4);
    const q=(u,y,v)=>{const a=i*pi/2;return [u*Math.cos(a)+v*Math.sin(a),y,v*Math.cos(a)-u*Math.sin(a)];};
    facet(k,roof,[q(-5.6,3.5,20.3),q(5.6,3.5,20.3),q(0,5.7,14.8)]);
    for(const s of [-1,1])facet(k,roof,[q(s*5.6,3.5,20.3),q(s*5.6,3.5,15.6),q(0,5.7,11)  ,q(0,5.7,14.8)]);
    f(0x4c3a34,0,3.36,18,11,.26,4.6);
  }
  box(dark,0,1.9,12.2,5,3.2,.3);
  tier(k,0,0,32.6,32.6,3.6,10.4,10.4,9.6,roof,0x6b2a2c);
  box(0x4c3a34,0,10,0,9.4,1.5,9.4);
  tier(k,0,0,13.8,13.8,10.6,1.6,1.6,14.9,roof,0x6b2a2c);
  // Statue: a slab on legs, five figures around a barrel, the name in front.
  const s=spot(p,442999,71324.3),x=s.x,z=s.z,step=(w,d,y,h,c)=>box(c,x,y+h/2,z,w,h,d);
  step(6.4,5.2,0,.3,stone);
  for(const a of [-1,1])for(const b of [-1,1])box(0x57534f,x+a*1.9,1.3,z+b*1.4,.9,2.2,.9);
  step(6,4.4,2.4,.5,0x57534f);step(3.6,2.6,2.9,.4,bronze);
  k.shape(post,bronze,x,3.8,z,1.4,1.1,1.4);
  person(k,x,4.3,z,1.6,{hat:1,arms:[[-.5,.95,.15],[.5,1.05,.2]]});
  person(k,x-1.2,3.2,z+.7,1.4,{sit:1,yaw:.5});person(k,x+1.2,3.2,z+.7,1.4,{sit:1,yaw:-.5});
  person(k,x-2,2.9,z-.5,1.35,{yaw:.7});person(k,x+2,2.9,z-.5,1.35,{yaw:-.7});
  k.shape(post,0x5d4a38,x+.2,3.3,z+1.5,1,.6,.8);
  box(0x2b2a2a,x,.95,z+4.2,5,1.5,.4);
  sign(k,wall(x,z+4.4,0,5),'MUSEUM KRETEK',1.32,.48,'#d58a5a',.05);sign(k,wall(x,z+4.4,0,5),'KUDUS',.78,.48,'#d58a5a',.05);
  for(const a of [-1,1])for(let i=0;i<3;i++)box(0x4d7a35,x+a*(5-i*.15),.3+i*.45,z+3.6-i*1.1,3.6-i*.5,.62+i*.35,.8);
  flag(k,x,z-4.6,8);
}

// The panel over the pointed arch of the museum gate in Jepara.
const gate=shapeOf([[-4.1,0],[-4.1,7.2],[4.1,7.2],[4.1,0],...ogive(3.5,1.6,6.1)]),rim=shapeOf([...ogive(3.5,1.6,6.1),...ogive(3.05,1.5,5.55).reverse()]),crown=shapeOf([[-3.8,0],[3.8,0],[0,1.4]]);
function jepara(k,p){
  const {box}=k,blue=0x3c4668,sand=0xd9bd92,brown=0x7a3f24;
  hall(k,p,'jeparaA',5,4.6,{color:tile,walls:cream});
  for(const [key,h,r] of [['jeparaC',4.4,4.2],['jeparaD',4.6,4],['jeparaE',4.4,4],['jeparaF',4.2,3.8]])hall(k,p,key,h,r,{color:0xc9693f,walls:cream,over:.8});
  // Open pendopo between the two wings.
  box(stone,0,.25,0,15.6,.5,14.6);
  for(const u of [-7,-2.6,2.6,7])for(const v of [-6.4,-2.6,2.6,6.4])if(Math.abs(u)>6||Math.abs(v)>6||k.detail){box(brown,u,2.2,v,.34,3.5,.34);box(0xc9803f,u,.85,v,.66,.8,.66);}
  tier(k,0,0,16.8,15.8,4,7,6.4,5.7,0xc9693f);tier(k,0,0,7,6.4,5.75,2.6,.3,8.4,0xc9693f);
  box(brown,0,2.1,-6.7,14,3.2,.2);
  // Gate, seen from the street.
  const g=spot(p,424111.8,45059),x=g.x,z=g.z,put=(geo,c,y,d,o)=>k.shape(geo,c,x,y,z+o,1,1,d);
  put(gate,blue,0,.6,-.3);put(rim,sand,0,1.3,-.65);
  for(const s of [-1,1]){
    box(sand,x+s*4.35,4.5,z,.7,9,1.1);
    for(let i=0;i<4;i++)box(i%2?clay:0xa8392c,x+s*(5.9+i*.28),(5.8-i*1.35)/2,z,2.3,5.8-i*1.35,1.7+i*.14);
    box(clay,x+s*5.9,5.95,z,2.6,.35,1.9);
    box(blue,x+s*5.7,3.1,z+.95,1.1,3.7,.14);
    if(k.detail){
      for(let i=0;i<5;i++)k.shape(ball,0x8a90b4,x+s*5.7,1.7+i*.7,z+1.02,.7,.5,.1);
      for(let i=0;i<3;i++)k.shape(ball,0x8a90b4,x+s*(2.6+i*.45),6.4-i*.85,z+.32,.9,.6,.14);
      k.shape(ball,0x8a90b4,x+s*1.2,8.75,z+.2,1.5,.55,.5);
    }
  }
  box(sand,x,7.7,z,8.1,.95,1);put(crown,blue,8.3,.6,-.3);
  for(const s of [-1,1])k.beam(sand,[x+s*4.1,8.25,z],[x,9.85,z],.2);
  sign(k,wall(x,z+.5,0,8),'MUSEUM R.A KARTINI',7.7,.72,'#eef3fb',.06);
}

// Kartini with a torch and a schoolgirl beside her, on the roundabout.
function tugu(k){
  const {box}=k,green=0x4f6b5c;
  k.shape(post,0xd8d6cd,0,.2,0,7.4,.4,7.4);k.shape(post,0x6f934f,0,.35,0,6.6,.4,6.6);
  box(green,0,1.1,0,4.2,1.4,3);box(0x34423f,0,2.4,0,3.7,1.3,2.6);box(green,0,3.3,0,4.1,.6,2.9);
  if(k.detail){
    for(let i=0;i<7;i++)for(const y of [1.1,3.3])k.shape(ball,0x9db3a2,(i-3)*.56,y,y>2?1.46:1.51,.44,.36,.12);
    for(const a of [-1,1])for(const b of [-1,1]){k.shape(drape,0x31302f,a*2.6,.95,b*1.9,1,.9,1);k.shape(puff,b>0?0xc65a86:0x5d8a3f,a*2.6,1.8,b*1.9,1.2,1.1,1.2);}
  }
  box(0x1f2526,0,2.4,1.34,2.6,1,.1);
  person(k,-.35,3.6,0,2.75,{arms:[[-1.15,1.62,.15],[.55,.75,.1]]});
  k.beam(bronze,[-3.4,7.95,.4],[-3.75,8.45,.42],.13);k.shape(onion,bronze,-3.8,8.4,.42,.5,.75,.5);
  person(k,1.15,3.6,.1,1.75,{arms:[[-.3,1.1,.1],[.2,.8,.3]]});
}

// Museum R.A. Kartini in Rembang, once the regent's house: white walls, round
// columns and green shutters under broad tiled roofs.
function rembang(k){
  const {box}=k,green=0x1f5550,roof=0xa9583c,col=(u,v,h=4.4)=>{k.shape(post,white,u,h/2,v,.8,h,.8);if(k.detail){box(white,u,.25,v,1.15,.5,1.15);box(white,u,h-.12,v,1.1,.24,1.1);}};
  const doors=(f,n)=>{row(k,f,n,.7,1.7,2.9,{color:green,trim:0xe8e6dc});if(k.detail)row(k,f,n*2,1,.2,2.2,{color:gold,out:.22,step:f.len/n/2});};
  box(0xb0705a,-.4,.3,18,27.4,.6,24);box(0xb0705a,0,.3,-14,36,.6,31);
  // Front: open pendopo with a small porch towards the square.
  for(let i=0;i<7;i++)col(-13.4+i*4.4,28.9);
  for(const s of [-1,1])for(let i=0;i<5;i++)col(-.3+s*13.3,9.2+i*4.2);
  box(white,-.4,2.4,13,20,4.2,12);
  doors(wall(-.4,19,0,20),5);for(const s of [-1,1])doors(wall(-.4+s*10,13,s*pi/2,11),3);
  tier(k,-.4,18,28.8,25.4,4.7,12,9,7.4,roof,green);tier(k,-.4,18,12.2,9.2,7.45,5,.4,10.8,roof,0xe9e4da);
  for(const s of [-1,1])for(const v of [31.5,35])col(-.4+s*3.9,v,4);
  hipped(k,-.4,32.6,8.6,7.4,4.1,2,roof,{yaw:0,over:.5,eave:green});
  // Link and main house.
  box(white,0,2.2,3.4,13,4.4,7);
  box(white,0,2.5,-14,29,5,24);
  for(const s of [-1,1]){for(let i=0;i<8;i++)col(s*17.2,-28+i*4.1);doors(wall(s*14.5,-14,s*pi/2,23),6);}
  for(let i=0;i<8;i++)col(-17.2+i*4.9,-28.6);
  doors(wall(0,-26,pi,28),7);
  tier(k,0,-14,37.6,32.4,4.8,18,13.4,8,roof,green);tier(k,0,-14,18.2,13.6,8.05,6.4,.4,12.3,roof,0xe9e4da);
  box(white,-1.5,2,-32.6,9,4,6.6);hipped(k,-1.5,-32.4,9,7,4,2,roof,{over:.5,eave:green});
  steps(k,wall(-.4,35.6,0,8),7,3,.6,-.2,.4);
  person(k,-3.2,.6,25,1.15,{});
}
// Its street gate: four square columns under a double roof.
function gerbang(k){
  const {box}=k,green=0x1f5550,x=0,z=0,brown=0x69483c;
  for(const s of [-1,1]){
    box(white,x+s*4.4,2.1,z,3.9,4.2,7.6);
    for(const q of [0,pi])row(k,wall(x+s*4.4,z+(q?-3.8:3.8),q,3),1,1.3,1.3,1.4,{color:0x3b5560,trim:0xffffff});
    for(const b of [-1,1])for(const u of [2.6,6.2])box(white,x+s*u,2.1,z+b*4.8,.7,4.2,.7);
    box(green,x+s*2.3,1.7,z,.2,3.2,6.6);
  }
  box(white,x,3.75,z,5,.9,7.6);box(green,x,3.2,z+3.7,5,.24,.3);
  tier(k,x,z,14.6,11.6,4.4,7.6,5.6,5.7,brown,0xc9cfd2);tier(k,x,z,8.6,6.4,6,2.8,.3,7.9,brown,0xc9cfd2);
  box(white,x,3.65,z+4.9,4.6,.75,.4);sign(k,wall(x,z+5.1,0,5),'MUSEUM R A KARTINI',3.66,.42,'#5f5a52',.05);
  flag(k,x-8,z+3,11);
}

// Square Kufic on the front of the mosque: مسجد جامع لاسم, as cells [x,y,w,h].
const kufic=[[0,0,26.5,1],[27.4,0,28.6,1],[0,1,1,5],[55,1,1,6],
  [2,2,3,1],[2,3,1,3],[4,3,1,1],[3,4,8.4,1],[6.2,2,1,2],[8.2,2,1,2],[10.4,2,1,2],[2,6,13.5,1],[12.4,2,1,4],[14.5,2,1,4],[15.5,2,2.2,1],
  [17.6,4,8.8,1],[17.6,5,1,2],[19.2,2,1,2],[20.2,2,2.2,1],[23.5,2,2.9,1],[23.5,3,1,1],[25.4,3,1,1],[18.6,6,10.6,1],
  [27.4,1,1,3],[27.4,4,6.2,1],[29.4,2,4.2,1],[32.6,3,1,1],[30.5,6,1,1],
  [35.2,2,3,1],[37.2,3,1,1],[35.2,4,18.4,1],[39.4,2,4,1],[42.4,3,1,1],[44.6,2,1,2],[46.6,2,1,2],[48.6,2,1,2],[50.7,2,2.9,1],[50.7,3,1,1],[52.6,3,1,1],[33.4,6,21.6,1]];
// Great mosque of Lasem: terracotta front, gallery under broad red roofs in three
// tiers, two onion-topped minarets; the old green-tiled mosque stands behind.
function lasem(k,p){
  const {box}=k,terra=0xb45f45,roof=0x8c3c33,band=(y,h,c,o=0)=>box(c,0,y,0,38+o,h,34+o);
  // Roof ends that curl up at the corners.
  const curl=(x,z,w,d,y,s,c)=>{if(k.detail)for(const a of [-1,1])for(const b of [-1,1])k.beam(c,[x+a*w/2,y,z+b*d/2],[x+a*(w/2+.2*s),y+.75*s,z+b*(d/2+.2*s)],.14*s);};
  box(terra,0,3.4,-2,37,6.8,28);band(7,.7,white,.4);band(9,3.4,terra);band(11,.7,white,.5);
  for(let i=0;i<4;i++){
    const yaw=i*pi/2,l=i%2?34:38,o=i%2?19:17,f=k.frame(0,0,yaw);
    for(let j=0;j<9;j++)f(white,(j/8-.5)*(l-1),3.4,o-.4,.7,6.7,.7);
    row(k,wall(Math.sin(yaw)*(i%2?18.5:i?16:12),Math.cos(yaw)*(i%2?18.5:i?16:12),yaw,l-4),7,.5,2.6,4.6,{color:0x2f4a4a,trim:white});
    f(clay,0,12.1,o-.2,l,1.3,.16);if(k.detail)for(let j=0;j<=20;j++)f(terra,(j/20-.5)*l,12.1,o-.1,.3,1.5,.34);
  }
  // Inscription: relief cells in white.
  const u=.47;
  box(terra,0,9.05,17.1,29,3.7,.5);
  for(const [a,b,w,h] of kufic)box(white,(a+w/2-28)*u,10.68-(b+h/2)*u,17.38,w*u,h*u,.2);
  // Gallery and roofs around the middle of the block.
  box(0x4d3f3a,0,12.9,0,25,3.4,25);
  for(let i=0;i<4;i++){const f=k.frame(0,0,i*pi/2);for(let j=0;j<8;j++)f(white,(j/7-.5)*28,12.9,14,.5,3.3,.5);row(k,wall(Math.sin(i*pi/2)*12.5,Math.cos(i*pi/2)*12.5,i*pi/2,24),7,11.6,2.4,2.6,{color:glass,trim:0x7a5140});}
  tier(k,0,0,31,31,14.6,22,22,16.9,roof,0x7c3a2e);curl(0,0,31,31,14.6,1.3,0x7c3a2e);
  box(0x5b3a30,0,17,0,21,1,21);
  tier(k,0,0,24,24,17.4,7.4,7.4,22,roof,0x7c3a2e);curl(0,0,24,24,17.4,1.2,0x7c3a2e);
  box(0x5b3a30,0,22.5,0,7,1.2,7);
  tier(k,0,0,9.8,9.8,23,3.4,3.4,26,roof,0x7c3a2e);tier(k,0,0,3.4,3.4,26,1,1,28.7,roof,0x7c3a2e);curl(0,0,9.8,9.8,23,1.1,0x7c3a2e);
  mustaka(k,0,28.5,0,1.5,3,0xb8733c);
  for(const s of [-1,1]){
    const x=s*18.8,z=18.2,ring=(c,y0,y1,w)=>k.shape(octa,c,x,(y0+y1)/2,z,w,y1-y0,w);
    ring(white,0,14,3);for(const y of [7,11.2])ring(terra,y,y+.4,3.3);
    for(let i=0;i<8;i++){const a=i*pi/4;row(k,wall(x+Math.sin(a)*1.4,z+Math.cos(a)*1.4,a,1),1,8.2,.65,2.5,{geo:round,color:0x5d5a34,trim:gold});}
    ring(gold,14,14.4,3.4);ring(terra,14.4,14.9,3.6);ring(white,14.9,17,3.3);ring(gold,17,17.4,4.2);ring(terra,15.8,16,3.7);
    if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4;k.shape(disc,dark,x+Math.sin(a)*1.56,16.5,z+Math.cos(a)*1.56,.6,.6,.12,a);k.box(dark,x+Math.sin(a)*1.55,15.35,z+Math.cos(a)*1.55,.45,.45,.45);}
    k.shape(octa,gold,x,17.6,z,4.8,.3,4.8);k.shape(egg,white,x,17.7,z,3.7,3.7,3.7);
    mustaka(k,x,21.2,z,.6,1.7,0x6d6a4a);
    // Gate posts on the forecourt.
    const q=s*3.6;box(terra,q,1.6,20.2,1.5,3.2,1.5);box(white,q,3.5,20.2,1.7,.7,1.7);box(dark,q,3.95,20.2,1.9,.16,1.9);k.shape(egg,white,q,4,20.2,1.3,1.3,1.3);
    row(k,wall(q,20.95,0,1),1,.6,.55,1.9,{geo:round,color:white});
  }
  // Old mosque and the small green dome between the two.
  const o=spot(p,510421.76,57135.44),green=0x3f7a42;
  box(white,o.x,2.4,o.z,18,4.8,15);row(k,wall(o.x,o.z-7.5,pi,18),5,1,1.7,2.8,{color:wood,trim:white});
  for(const s of [-1,1])row(k,wall(o.x+s*9,o.z,s*pi/2,15),4,1,1.7,2.8,{color:wood,trim:white});
  tier(k,o.x,o.z,20,16.6,4.9,9,8.2,8.4,green,0x7a3a30);box(wood,o.x,8.9,o.z,8.2,1.1,7.4);
  tier(k,o.x,o.z,10.8,9.8,9.4,3.2,3,13,green,0x7a3a30);tier(k,o.x,o.z,3.2,3,13,.6,.6,15,green,0x7a3a30);curl(o.x,o.z,10.8,9.8,9.4,1.1,0x7a3a30);
  mustaka(k,o.x,14.8,o.z,1,2.1,0x8a3a30);
}

// Chinese roof on a gabled wall: the ridge curls up in two swallow tails.
function swallow(k,x,z,len,span,y,rise,color,{lift=1.1,ridge=0xe8d5cc}={}){
  const n=k.detail?14:6,up=t=>lift*Math.abs(t)**3.2,q=(t,s,h)=>[x+t*len/2,h,z+s];
  for(let i=0;i<n;i++){
    const a=2*i/n-1,b=a+2/n;
    for(const s of [-1,1]){
      const e=s*span/2,eave=t=>y+up(t)*.35,mid=t=>y+rise*.42+up(t)*.55,top=t=>y+rise+up(t)*.8;
      facet(k,color,[q(a,e,eave(a)),q(b,e,eave(b)),q(b,e*.5,mid(b)),q(a,e*.5,mid(a))]);
      facet(k,color,[q(a,e*.5,mid(a)),q(b,e*.5,mid(b)),q(b,0,top(b)),q(a,0,top(a))]);
      facet(k,wood,[q(a,e,eave(a)-.12),q(b,e,eave(b)-.12),q(b,0,top(b)-.3),q(a,0,top(a)-.3)],[0,-1,0]);
    }
    const h=t=>y+rise+up(t)*1.25;
    facet(k,ridge,[q(a,.28,h(a)-.35),q(b,.28,h(b)-.35),q(b,.28,h(b)+.45),q(a,.28,h(a)+.45)],[0,0,1]);
    facet(k,ridge,[q(a,-.28,h(a)-.35),q(b,-.28,h(b)-.35),q(b,-.28,h(b)+.45),q(a,-.28,h(a)+.45)],[0,0,-1]);
    facet(k,0xb98a80,[q(a,-.28,h(a)+.45),q(b,-.28,h(b)+.45),q(b,.28,h(b)+.45),q(a,.28,h(a)+.45)]);
  }
  // Gable walls and the white bands that close the tiles.
  for(const s of [-1,1]){
    const g=.96,p=(v,h)=>[x+s*g*len/2,h,z+v],e=span*.42,o=lift*.3;
    facet(k,white,[p(-e,y-.1),p(e,y-.1),p(e,y+rise*.12+o),p(span/4,y+rise*.42+o),p(0,y+rise+o*2),p(-span/4,y+rise*.42+o),p(-e,y+rise*.12+o)],[s,0,0]);
    for(const b of [-1,1])for(const [v,h,w,j] of [[span/2,y+lift*.35,span/4,y+rise*.42+lift*.55],[span/4,y+rise*.42+lift*.55,0,y+rise+lift*.8]])
      k.beam(ridge,[x+s*len/2,h+.12,z+b*v],[x+s*len/2,j+.12,z+b*w],.2);
  }
}
// Lawang Ombo, a merchant's house of the opium trade: a long front house with a
// veranda, and a house of two storeys with a balcony behind the court.
function ombo(k){
  const {box}=k,plum=0x5a3a3c,roof=0x7a4032,grille=(f,n,y=1.6)=>{row(k,f,n,y,1.4,2,{color:dark,trim:0xd8c9a8});if(k.detail)row(k,f,n*5,y+.1,.09,1.8,{color:0xd9b877,out:.3,step:.26});};
  // Front house, higher part and low wing with open posts.
  box(plum,-1,.25,10.6,31.6,.5,12);box(plum,12.4,.25,11.6,8.8,.5,10);
  box(white,1,2.7,10.4,17.6,5,9.6);
  swallow(k,1,10.4,19.4,12,5.1,3.2,roof);
  for(const u of [-4.4,1,6.4])grille(wall(u,15.2,0,1.4),1);
  row(k,wall(1,5.6,pi,17),1,.5,2,3.2,{color:dark,trim:wood});for(const u of [-5,7])grille(wall(u,5.6,pi,1.4),1);
  box(white,-12.4,2.1,9,8.6,3.8,7);
  row(k,wall(-12.4,12.5,0,8.6),3,.5,1.4,2.7,{color:dark,trim:wood});
  swallow(k,-12.4,10.4,9.2,12,3.9,2.7,roof,{lift:.9});
  for(let i=0;i<4;i++){box(0xc8a06a,-16+i*2.5,2.1,15.4,.24,3.6,.24);if(k.detail&&i<3){k.shape(post,0xb0643c,-14.8+i*2.5,.8,15.9,.6,.6,.6);k.shape(puff,0x4d7a35,-14.8+i*2.5,1.5,15.9,1,1,1);}}
  box(white,12.6,2,11.4,8,3.6,8.4);swallow(k,12.6,11.4,8.8,10,3.8,2.5,roof,{lift:.8});
  for(const u of [10.8,14.4])grille(wall(u,15.6,0,1.4),1,1.2);
  // Court and the rear house of two storeys.
  box(0xa9735a,6.1,.1,-2,4.3,.2,12.6);
  const x=3.2,z=-12.9;
  box(plum,x,.4,z+.8,14.8,.8,9.2);steps(k,wall(x,z+5.3,0,9),8,3,.8,-.1,.3);
  box(cream,x,4.35,z-.3,14,7.3,6.6);
  row(k,wall(x,z+3,0,4),1,.8,2.2,3.3,{color:dark,trim:wood});for(const s of [-1,1])grille(wall(x+s*4.4,z+3,0,1.4),1);
  for(const u of [-6.6,-3,3,6.6])box(plum,x+u,2.45,z+4.9,.5,3.3,.5);
  // Tiled skirt over the porch, balcony with white balusters.
  facet(k,0xb0735c,[[x-7.6,4.3,z+5.5],[x+7.6,4.3,z+5.5],[x+7.6,5.4,z+3.6],[x-7.6,5.4,z+3.6]]);
  box(wood,x,4.2,z+5.3,15,.24,.3);box(cream,x,5.4,z+3.4,14.6,.3,1);
  box(white,x,6.55,z+3.7,14.6,.16,.3);box(white,x,5.7,z+3.7,14.6,.16,.3);
  for(let i=0;i<=(k.detail?32:8);i++)k.shape(k.detail?egg:post,white,x-7.1+i*14.2/(k.detail?32:8),k.detail?5.75:6.1,z+3.7,.24,.76,.24);
  row(k,wall(x,z+3,0,14),3,5.8,1.6,2,{color:dark,trim:wood});
  for(const u of [-7,-2.4,2.4,7])box(white,x+u,6.85,z+3.7,.28,2.3,.28);
  row(k,wall(x,z-3.6,pi,14),4,1.6,1.3,1.8,{color:dark,trim:wood});row(k,wall(x,z-3.6,pi,14),4,5.8,1.3,1.8,{color:dark,trim:wood});
  swallow(k,x,z+.2,16,9.4,7.9,2.1,roof,{lift:1});
}

// Bledug Kuwu: two round craters of wet grey mud in a salty flat. One bubble is
// about to burst, the other just has.
const lump=(()=>{const g=lathe([[.62,0],[.55,.1],[.5,.3],[.47,.55],[.38,.78],[.22,.94],[0,1]],22),q=g.attributes.position;
  for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(z,x),s=1+.07*Math.sin(a*5+y*7)+.05*Math.sin(a*9-y*13);q.setXYZ(i,x*s,y,z*s);}
  g.computeVertexNormals();return g;})();
function kuwu(k){
  const mud=0x6a6963,wet=0x4b4c49,crust=0xa39f92,n=k.detail?72:24;
  const blot=(x,z,a,b,y,c,rough,seed)=>{
    const r=i=>{const t=i*2*pi/n;return 1+rough*(Math.sin(t*3+seed)*.5+Math.sin(t*7+seed*2)*.3+Math.sin(t*13+seed*3)*.2);},q=(i,h,g=1)=>{const t=i*2*pi/n;return [x+a*r(i)*g*Math.cos(t),h,z+b*r(i)*g*Math.sin(t)];};
    for(let i=0;i<n;i++){facet(k,c,[[x,y,z],q(i,y),q(i+1,y)]);facet(k,c,[q(i,y),q(i+1,y),q(i+1,Math.max(.02,y-.3),1.012),q(i,Math.max(.02,y-.3),1.012)],[0,1,0]);}
  };
  blot(0,0,112,55,.15,0x8d897c,.07,1);
  for(const [x,z,s,seed] of [[45,0,1,2],[-70,2,.62,5]]){
    let y=.3;
    for(const [r,c] of [[52,0x827f74],[49,crust],[46.5,0x7f7c72],[44,crust],[41,0x88857a],[38.5,crust],[35,mud],[30,0x5a5a55],[21,wet]]){blot(x,z,r*s,r*s*.98,y,c,r>31?.045:.02,seed+r);y+=.15;}
  }
  // Cracked plates of old mud around the craters.
  if(k.detail)for(let i=0;i<150;i++){
    const a=i*2.4,t=.55+.42*((i*.618)%1),x=108*t*Math.cos(a),z=52*t*Math.sin(a);
    if(Math.hypot(x-45,z)<54||Math.hypot(x+70,z-2)<34)continue;
    k.shape(rock,i%3?crust:0x6f6d65,x,.2,z,2.4+i%4,.3,1.2+i%3*.6,a);
  }
  // The large bubble, torn open over a ball of steam.
  const top=1.4,x=45;
  k.shape(lump,mud,x,top,0,15,4.8,15);k.shape(lump,wet,x+.6,top-.6,.5,20,1.8,19);
  for(const [u,y,v,s] of [[0,5.2,0,9.4],[-1.8,7,1,6],[2,7.4,-.6,5.6],[.3,8.6,.4,4.4],[8.5,2.6,-1.5,6],[11.5,2.2,-2.5,5],[7.6,4.2,-2,4.6],[13.6,1.8,-2,3.2]])k.shape(puff,0xf0f1ef,x+u,top+y,v,s,s*.9,s);
  const m=k.detail?54:14;
  for(let i=0;i<m;i++){
    const a=i*2.399,h=(i+.5)/m,r=4.7*Math.sqrt(1-(h*.86)**2)+.35,s=.4+Math.abs(Math.sin(i*127.1)*438.5%1)**3*2.2;
    k.shape(rock,i%4?0x3c3b38:mud,x+Math.cos(a)*r,top+3.6+h*6+s*.3,Math.sin(a)*r,s*1.3,s*.9,s,a);
  }
  // The other crater: a closed dome, and two small ones.
  k.shape(lump,mud,-70,1.4,2,9,3.7,9);k.shape(lump,wet,-70,1.1,2,12,1.2,12);
  k.shape(lump,0x77756e,-62,1.2,-4,3,1,3);k.shape(lump,0x77756e,32,1.2,9,4,1.3,4);
  // Salt makers: split bamboo with brine, and their blue awnings.
  if(k.detail)for(let i=0;i<5;i++){
    const f=k.frame(-24+i*13,-46+(i%2)*3-Math.abs(i-2)*-1.5,.2*i);
    for(let j=0;j<6;j++)f(j%2?0xd9cfb0:0xf2f0e6,j*.8,.8,0,.3,.14,4);
    for(const s of [-1,1])f(wood,2,.55,s*1.7,5,.12,.12);
    if(i%2){f(0x2f62b0,-2.2,2.2,0,2.6,.1,2.6);for(const s of [-1,1])f(wood,-2.2+s*1.2,1.2,1.2,.1,2.1,.1);}
  }
}

// Cepu: a low white station with hipped roofs, and the wide timber train shed
// that spans the first track, with a louvred lantern on its ridge.
function cepu(k,p){
  const {box}=k,roof=0x6a3a2f;
  box(white,0,2.3,-2.1,50.4,4.6,7.4);box(0x5a5f63,0,.6,-2.1,50.6,1.2,7.6);
  for(const [u,w] of [[-15,20.4],[15.4,19.8]]){
    hipped(k,u,-2.1,w,7.4,4.6,2.8,roof,{over:.55});
    row(k,wall(u,1.6,0,w),5,1.3,1.5,2.3,{color:glass,trim:0xffffff});
  }
  // Higher hall in the middle with the entrance.
  box(white,.7,3.2,0,10,6.4,11.4);box(0x5a5f63,.7,.6,0,10.2,1.2,11.6);
  hipped(k,.7,0,10,11.4,6.4,3.8,roof,{over:.6});
  box(dark,.7,1.8,5.75,4,3.4,.12);box(0x77838a,.7,4,6,8,.26,1.6);
  row(k,wall(.7,5.7,0,9),4,4.7,1.3,1,{color:glass,trim:0xffffff});
  sign(k,wall(.7,5.7,0,9),'STASIUN CEPU',6,.7,'#2b4aa0',.1);
  // Shed: posts on both platforms, clear of the tracks.
  const s=spot(p,526319.59,107591.31,-2.5129),F=k.frame(s.x,s.z,s.yaw),c=Math.cos(s.yaw),n=Math.sin(s.yaw),q=(u,y,v)=>[s.x+u*c+v*n,y,s.z-u*n+v*c],L=58.4,
    rust=0x74403a,board=0xdad7cb,out=[c,0,-n];
  F(0x92989a,0,.35,4.7,L,.7,4.6);F(0xe4b63c,0,.74,2.6,L,.06,.26);
  F(0x92989a,0,.35,-7.7,L,.7,2.4);F(0xe4b63c,0,.74,-6.7,L,.06,.24);
  for(const v of [8.6,4.3,-7.6]){const m=k.detail?12:6;for(let i=0;i<=m;i++){const u=(i/m-.5)*(L-1);F(0x4b4f52,u,3.05,v,.26,6.1,.26);if(k.detail&&v!==8.6)for(const e of [-1,1])k.beam(0x4b4f52,q(u,5,v),q(u,5.9,v+e*1.2),.08);}}
  const slope=(v0,y0,v1,y1,len)=>{
    facet(k,rust,[q(-len/2,y0,v0),q(len/2,y0,v0),q(len/2,y1,v1),q(-len/2,y1,v1)]);
    facet(k,0x4a4e50,[q(-len/2,y0-.25,v0),q(len/2,y0-.25,v0),q(len/2,y1-.25,v1),q(-len/2,y1-.25,v1)],[0,-1,0]);
    for(const e of [-1,1])k.beam(0xa9604e,q(e*len/2,y0-.05,v0),q(e*len/2,y1-.05,v1),.24);
  };
  for(const e of [-1,1]){
    slope(e*9.3,6.1,e*2.3,9.2,L);slope(e*3.3,10.3,0,11.8,L-1);
    F(0x59666b,0,9.7,e*2.2,L-1.4,1.3,.14);
    // Boarded gable: chamfered opening, lattice lights, louvres.
    const u=e*(L/2-.5),g=(pts,color=board,o=0)=>{for(const d of [-1,1])facet(k,color,pts.map(([v,y])=>q(u+e*o,y,v)),out.map(w=>w*d));};
    g([[-9.1,6],[9.1,6],[2.3,9],[-2.3,9]]);g([[-9.1,6],[-8.9,4.6],[-7.4,5.9]]);g([[9.1,6],[8.9,4.6],[7.4,5.9]]);
    g([[-2.3,9],[2.3,9],[2.3,10.5],[0,11.6],[-2.3,10.5]]);
    if(k.detail){
      const f=k.frame(...[0,2].map(i=>q(u,0,0)[i]),s.yaw+e*pi/2);
      for(let j=0;j<8;j++){f(0x3e4d55,(j-3.5)*1.06,7.55,.12,.9,1.1,.16);if(j%2)f(board,(j-3.5)*1.06,7.55,.2,.9,.08,.12);}
      for(let j=0;j<4;j++)f(0x5d6b72,(j-1.5)*1.02,9.6,.12,.86,1.5,.16);
      f(white,0,6.65,.3,3.4,.95,.2);
    }
    const w=q(u+e*.45,0,0);sign(k,wall(w[0],w[2],s.yaw+e*pi/2,4),'CEPU',6.65,.8,'#24418c',.02,.3);
  }
}

// Pati: lettered plaza and green field, the pleated dome and minaret of Baitunnur behind.
function turned(k,s){
  const F=k.frame(s.x,s.z,s.yaw),go=(x,z)=>at(s,x,z);
  const m=Object.create(k.m,{vertex:{value:(x,y,z,...r)=>{const [a,b]=go(x,z);k.m.vertex(a,y,b,...r);}}});
  return {...k,m,box:F,frame:(x,z,yaw=0)=>k.frame(...go(x,z),yaw+s.yaw),shape:(g,c,x,y,z,w,h,d,yaw=0)=>{const [a,b]=go(x,z);k.shape(g,c,a,y,b,w,h,d,yaw+s.yaw);},
    beam:(c,a,b,r)=>{const [p,q]=[a,b].map(v=>{const [x,z]=go(v[0],v[2]);return [x,v[1],z];});k.beam(c,p,q,r);}};
}
function pati(k,p){
  const {box,shape}=k,slate=0x6d7276,sand=0xd6c5a5,flat=(path,y0,y1,color,wall=color)=>mass(k,path,y0,y1,{style:'plain',wall,roof:color,parapet:0}),V=l=>l.map(q=>new THREE.Vector2(...q));
  const strip=(l,w,y,c)=>{for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]];facet(k,c,[[a[0],y,a[1]-w/2],[b[0],y,b[1]-w/2],[b[0],y,b[1]+w/2],[a[0],y,a[1]+w/2]]);}};
  flat(p.path,0,.35,sand,0x8f8a80);flat(grow(p.path,-4),.35,.5,0x86a05a);
  const field=V([[-45,-20],[-39,-27],[34,-27],[41,-21],[41,16],[35,22],[-39,22],[-45,16]]);
  flat(grow(field,2.4),.5,.66,0xa8614d);flat(field,.66,.82,0x6fa248);
  // Eastern plaza: grey and sand zigzags before the curved row of letters.
  flat(V([[-20,24.8],[30,24.8],[30,37.2],[-20,35.6]]),.5,.7,sand);
  for(let j=0;j<4;j++)strip(Array.from({length:21},(_,i)=>[-19+i*2.4,27.2+j*2.3+(i%2?.55:-.55)]),1,.88,j%2?0x9a8f7f:slate);
  for(let i=0;i<8;i++){
    const u=5.8+(i-3.5)*2.15,v=31.2+((i-3.5)/3.5)**2*1.3,f=k.frame(u,v,(3.5-i)*.045);
    f(white,0,.95,.2,2.2,.3,2.2);for(let j=0;j<(k.detail?6:1);j++)f(k.detail?[0xb5613a,0xe0b45a,0x5a6a58][(i+j)%3]:0xb5813f,k.detail?-.9+j*.36:0,1.2,.1,k.detail?.34:2.1,.5,1.7);
  }
  for(const [w,u,a,o] of [['ALUN-',.2,.12,.6],['ALUN',6.3,0,.05],['PATI',12.1,-.12,.6]])for(let j=0;j<4;j++)
    sign(k,{x:u,z:31+o,yaw:a},w,2.6,1.95,j===3?'#e9edf0':'#8d9499',j*.14);
  if(!k.detail)box(0xd8dcdf,5.8,2.6,31.2,15.6,2,.4);
  for(const u of [-5.5,17]){
    box(sand,u,1,32,4.4,.7,4);box(0x5f8a3f,u,1.4,32,3.9,.2,3.5);box(wood,u,2.2,32,.3,1.8,.3);
    for(const [a,y,b,s] of [[0,3.9,0,2.2],[-.9,3,.3,1.6],[.9,3.1,-.3,1.7]])shape(puff,0x3d6b38,u+a,y,32+b,s,s*.7,s);
  }
  // Northern stage with its flagpole.
  flat(V([[42,-10],[60,-14],[60,20],[42,15]]),.5,.72,0xdccdb2);
  flat(V(Array.from({length:13},(_,i)=>[41-7.5*Math.sin(i*pi/12),4.5-7.5*Math.cos(i*pi/12)])),.82,1.05,0xd9b9a2);
  for(let i=0;i<5;i++)strip([[44+i*3,-2],[45.5+i*3,4],[44+i*3,10]],1,.9,0x9b8e7a);
  flag(k,37,4.5,13,.8);
  const tree=(u,v,h)=>{box(0x6b5139,u,h*.22,v,.6,h*.44,.6);shape(k.detail?puff:rock,(u*7+v|0)%2?0x477a3f:0x5c8c46,u,h*.62,v,h*.9,h*.62,h*.9);if(k.detail)shape(puff,0x6f9b4c,u+h*.2,h*.76,v+h*.1,h*.5,h*.4,h*.5);};
  for(const [x,z] of [[465349,63201],[465401,63207],[465399,63222],[465398,63236],[465387,63279],[465385,63292],[465337,63256],[465341,63238],[465343,63222],[465332,63281],[465326,63300],[465328,63313],[465346,63307],[465360,63309],[465378,63315],[465387,63307]]){const q=spot(p,x,z);tree(q.x,q.z,10+Math.abs(Math.sin(x+z))*3);}
  for(const [u,v,h] of [[-3,25.5,5],[3.5,25,7.4],[8,25.7,5.6],[12.5,25,7],[17,25.6,6.4]])tree(u,v,h);
  for(const u of [-41,37]){box(0xb9bec1,u,8,-30,.3,15.4,.3);box(0xdfe3e4,u,15.6,-29.7,2.4,.9,.4);}
  mosque(k,p);
}
function mosque(k,p){
  const [x,z,a]=plans.patiMasjid,m=turned(k,spot(p,x,z,a)),{box,shape}=m,red=0x9d463a,green=0x3a5147;
  box(stone,-.6,.3,0,38,.6,40);box(white,0,4.4,0,26,8.2,26);
  for(let i=0;i<4;i++){
    const f=wall(13*Math.sin(i*pi/2),13*Math.cos(i*pi/2),i*pi/2,25);
    row(m,f,7,.8,2.3,3.2,{color:dark,trim:0xffffff});row(m,f,k.detail?12:6,5.2,1.3,1.9,{color:glass,trim:0xffffff});
  }
  // Concrete lattice that shades the terrace all round.
  for(const s of [-1,1]){
    box(white,-.6,4.9,s*20,38,.5,.6);box(white,-.6+s*18.6,4.9,0,.6,.5,40);
    for(let i=0;i<=6;i++){const u=-18.6+i*6;box(white,u,4.9,s*16.6,.4,.42,7);box(white,u,2.6,s*20,.45,4.4,.45);}
    for(let i=0;i<=6;i++){const v=-19.5+i*6.5;box(white,-.6+s*15.8,4.9,v,5.4,.42,.4);box(white,-.6+s*18.6,2.6,v,.45,4.4,.45);}
    box(white,-.6,4.9,s*16.4,38,.4,.4);
  }
  box(white,0,8.7,0,29,.6,29);tier(m,0,0,29.5,29.5,9.1,16.6,16.6,13.4,red,white);box(white,0,13.7,0,16.4,.7,16.4);
  // Dome of deep pleats, like a folded parasol.
  const n=k.detail?16:10,line=[[6.6,14],[7.2,15.6],[7,17.4],[5.9,19.2],[3.9,20.6],[1.2,21.4]],q=(r,y,i)=>{const w=r*(i%2?1.04:.86),t=i*pi/n;return [w*Math.sin(t),y,w*Math.cos(t)];};
  for(let j=1;j<line.length;j++)for(let i=0;i<2*n;i++)facet(m,i%2?green:0x4c6659,[q(...line[j-1],i),q(...line[j-1],i+1),q(...line[j],i+1),q(...line[j],i)],[Math.sin((i+.5)*pi/n),.4,Math.cos((i+.5)*pi/n)]);
  shape(half,green,0,21.2,0,2.6,1.2,2.6);mustaka(m,0,22,0,1.2,2.8,silver);
  // Minaret: grooved shaft, ribbed middle, flared gallery, green dome.
  const [mx,mz,ma]=plans.patiMenara,t=turned(k,spot(p,mx,mz,ma)),g=0xd9dbd6;
  t.box(stone,0,.4,0,6,.8,6);t.shape(octa,g,0,9,0,4.4,16.6,4.4);t.shape(octa,dark,0,17.4,0,5,.8,5);t.shape(octa,0xa89a88,0,21.6,0,3.7,7.8,3.7);
  for(let i=0;i<8;i++){
    const w=i*pi/4,f=t.frame(2.05*Math.sin(w),2.05*Math.cos(w),w),e=t.frame(1.75*Math.sin(w),1.75*Math.cos(w),w);
    f(0x4b545a,0,5,.02,.5,7,.14);f(0x4b545a,0,13.4,.02,.5,5.6,.14);e(0xe4ded0,0,21.6,.02,.35,7.6,.14);
    t.frame(2.2*Math.sin(w),2.2*Math.cos(w),w)(0x4c6a5c,0,28.1,0,.4,3.2,.7);
  }
  for(const [y,h,w,c] of [[25.8,.6,4.2,g],[26.3,.5,5,g],[28.1,3.2,3.6,g],[29.9,.5,5.8,g],[30.5,.7,6.2,0x4c6a5c],[32.6,3.6,2.9,g],[34.5,.4,3.9,g]])t.shape(octa,c,0,y,0,w,h,w);
  t.shape(egg,0x3c8a4d,0,34.7,0,3.4,3.2,3.4);mustaka(t,0,37.7,0,.8,1.9);
}

export const rows=[
  {group,id:'alunPati',name:'Alun-Alun Pati',alias:['Simpang Lima Pati','Masjid Agung Baitunnur Pati'],kind:'landmark',h:40,parts:['patiMasjid','patiMenara'],pad:6,draw:pati,view:{zoom:135,bearing:84,pitch:23}},
  {group,id:'demakAgung',name:'Masjid Agung Demak',kind:'culture',h:27,parts:['demakMenara'],pad:4,draw:demak,view:{zoom:90,bearing:88,pitch:18}},
  {group,id:'menaraKudus',name:'Menara Kudus',alias:['Masjid Al-Aqsha Kudus','Masjid Menara Kudus','Masjid Al-Aqsa'],kind:'culture',h:24.5,parts:['menaraUtara','menaraSelatan'],pad:3,draw:kudus,view:{zoom:66,bearing:52,pitch:19}},
  {group,id:'kretekKudus',name:'Museum Kretek Kudus',alias:['Museum Kretek'],kind:'culture',h:15.5,parts:['kretekPatung'],pad:3,draw:kretek,view:{zoom:62,bearing:52,pitch:20}},
  {group,id:'kartiniJepara',name:'Museum R.A. Kartini Jepara',alias:['Museum RA.Kartini'],kind:'culture',h:10.5,parts:['jeparaA','jeparaC','jeparaD','jeparaE','jeparaF','jeparaGapura'],pad:3,draw:jepara,view:{zoom:64,bearing:-22,pitch:25}},
  {group,id:'tuguKartini',name:'Tugu Kartini Jepara',alias:['Tugu Kartini'],kind:'landmark',h:10,pad:1,draw:tugu,view:{zoom:20,bearing:20,pitch:14}},
  {group,id:'kartiniRembang',name:'Museum R.A. Kartini Rembang',alias:['Museum R.A. Kartini'],kind:'culture',h:13,pad:3,draw:rembang,view:{zoom:78,bearing:208,pitch:22}},
  {group,id:'rembangGerbang',name:'Gerbang Museum R.A. Kartini Rembang',kind:'culture',h:11.5,pad:2,draw:gerbang,view:{zoom:26,bearing:202,pitch:14}},
  {group,id:'lasemJami',name:"Masjid Jami' Lasem",alias:["Masjid Jami' Baiturrahman Lasem"],kind:'culture',h:32,parts:['lasemLama'],pad:3,draw:lasem,view:{zoom:80,bearing:58,pitch:17}},
  {group,id:'lawangOmbo',name:'Lawang Ombo Lasem',alias:['Rumah Candu Lasem'],kind:'culture',h:12,pad:2,draw:ombo,view:{zoom:46,bearing:-60,pitch:24}},
  {group,id:'bledugKuwu',name:'Bledug Kuwu',kind:'landmark',h:12.5,pad:2,draw:kuwu,view:{zoom:120,bearing:15,pitch:18}},
  {group,id:'cepuKA',name:'Stasiun Cepu',kind:'transit',h:12.5,parts:['cepuPeron'],pad:2,draw:cepu,view:{zoom:60,bearing:298,pitch:15}}
];
export const stationSites={'ka:CU':'cepuKA'};
