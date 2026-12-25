import * as THREE from 'three';
import { at, sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import * as kotaSolo from './kota/solo.js';
import * as kotaYogya from './kota/yogya.js';
import { embankment, facet, hipped, pitched, raised, round, row, spot, steps, wall } from '../kawasan/bogor.js';

// Landmarks of Yogyakarta and Surakarta. Outlines from OpenStreetMap and satellite
// imagery, +z is the front of each. Most heights are estimates from photographs.
export const plans={
  ...kotaYogya.plans,...kotaSolo.plans,
  tuguJogja:[390888,177055,-.1,10,10,15,[[-5,-5,5,-5,5,5,-5,5]]],
  terasMalioboro:[390585.1,178799.8,1.4876,23.5,54.9,15,[[11.7,-27.4,-11.7,-27.4,-11.7,27.4,11.7,27.4]]],
  beringharjo:[390714.1,178805.2,-1.7001,71.5,58.9,13,[[-35.7,29.4,35.7,29.4,33.7,-29.4,-34.6,-27.3]]],
  kratonYk:[390576.7,179541.3,3.0324,52.2,49.6,12,[[26.1,-24.8,12.9,-24.8,12.8,-1.7,-4.6,-1.7,-4.6,-24.7,-26,-24.7,-26.1,24.8,26,24.8]]],
  sitiHinggilYk:[390565.3,179624.9,3.0024,39.2,45.6,12,[[10,22.8,19.5,22.7,19.6,-22.8,-19.6,-22.4,-19.6,22.6,-10.8,22.7]]],
  // Two walled courts between the gates: Kamandungan and Srimanganti.
  kebenYk:[390552,179706,3.0367,110,96,9,[[53,46,-54.5,46,-54.5,-48,53,-48]]],
  jeneYk:[390497.5,179763.1,1.4143,22.4,38.5,9,[[11.2,13.5,11.2,-19.2,-11.2,-19.3,-11.2,13.6,-3.4,13.7,-3.4,19.2,5.8,19.3,5.8,13.5]]],
  kedhatonYk:[390504.7,179791.9,1.4161,32,86.6,15,[[14,-43.3,-15.5,-43.3,-15.5,42.5,14,42.5]]],
  tamanSari:[389996.5,180046,2.9531,26,79,12,[[13.5,38,-12.5,38,-12.5,14,-55.5,14,-55.5,-17,-12.5,-17,-12.5,-41,13.5,-41]]],
  pulauKenanga:[390091.6,179929.7,2.9559,51,16.5,10,[[25.5,-8.3,-25.4,-8.3,-25.5,8.3,25.4,8.3]]],
  sumurGumuling:[390018.1,179914.1,2.4401,21.5,21.4,6,[[1.6,-10.7,-5.5,-9.2,-10.1,-3.5,-10.1,3.7,-5.6,9.3,1.5,10.7,7.6,7.7,10.8,1.6,9.7,-5,4.8,-9.7]]],
  yogyaKA:[390503.2,177755.1,1.4784,22.3,88.3,15,[[11.1,-44.1,-11.1,-44.1,-11.1,23.2,-7.9,23.2,-7.9,44.1,7.3,44.1,7.3,23.8,11.1,23.8]]],
  yogyaSelatan:[390458.4,177803.8,-.0707,139.4,31.5,8,[[69.7,-15.7,-69.7,-15.7,-69.7,7.8,-2.5,7.8,-2.5,14.6,11.3,14.6,11.4,4.9,32,5,31.9,15.7,40.7,15.7,40.7,14.1,68.1,14.1,68.1,-11.4]]],
  yogyaPeron:[390468.8,177775.1,-.0717,214.7,27.5,8,[[-107.2,-11.6,-107.4,13.1,107.3,13.7,107.4,-10.7,56.1,-13.7,-59.4,-13.2]]],
  yogyaUtara:[390457.7,177735.7,-.0745,204,19.3,8,[[-59.2,-9.7,-59.2,-3.7,-101.9,-3.9,-102,1.1,-29.3,1.5,-29.3,9.5,2.8,9.7,71.5,4.4,101.9,7.8,102,-9.7]]],
  prambanan:[404639.5,173640.5,1.5826,186,180,47,[[-93,-80,93,-80,93,100,-93,100]]],
  sewu:[404812.1,172744.4,1.5847,190.6,174.7,30,[[-94.5,-87.4,-95.3,87.4,93.3,86.8,95.3,-87.4]]],
  ratuBoko:[404314.9,175562.1,-1.5992,60,42,9,[[-30,-15,30,-15,30,14.5,5.5,14.5,5.5,26,-5.5,26,-5.5,14.5,-30,14.5]]],
  yia:[356786.8,189944.3,2.7856,466,303.8,20,[[233,-109.6,191.2,-109.3,191.2,-151.9,173.9,-151.8,173.9,-109.1,101,-108.6,101,-151.9,83.7,-151.8,83.6,-109.1,10.1,-108.6,10.1,-151.9,-7.2,-151.8,-7.2,-109.1,-80,-108.6,-80,-151.9,-97.3,-151.8,-97.3,-109.1,-170.4,-108.6,-170.4,-151.9,-187.7,-151.8,-187.7,-107.8,-233,-107.5,-233,-34.3,-111.3,-35.1,-111.3,151.9,82.1,150.9,82.7,-32.8,233,-33.8]]],
  yiaKanopi:[356870.5,189763.5,2.7906,214.8,94.4,20,[[106.7,47.2,107.4,-47.2,-106.7,-47.2,-107.4,47.2]]],
  yiaRunway:[356595,190582.5,-.3486,3250,46,1,[[-1625,23,1625,23,1625,-23,-1625,-23]]],
  soloBalapan:[441156.6,152093.7,.1989,57,33,15,[[28.4,-7.4,28.5,-12.5,26.3,-13.8,26.3,-16.5,-28.5,-16.5,-28.4,-8.5,-18.6,-8.7,-18.5,.9,-10.3,.9,-10.3,7.8,8.9,7.9,8.9,16.5,17.5,16.5,17.5,8.7,24.8,8.7,24.7,-3.5]]],
  balapanPeron:[441133.7,152064.1,.2129,255.2,39.8,15,[[-127.6,-5.9,-127.6,19.3,-12.2,19.9,42.9,16.9,127.6,19.9,127.6,-10.8,122.2,-19.9,7.7,-19.9,7.3,-12.5,-33.9,-12.7,-33.9,-5.5]]],
  kratonSolo:[441901.2,154345.1,2.798,86.6,24.8,9,[[-43.2,-5.7,-43.3,5.6,-5.6,5.6,-5.6,12.4,12.9,12.4,12.9,6.2,43.2,6.2,43.3,-5.2,12.7,-5.2,12.7,-12.4,-5.2,-12.4,-5.3,-5.8]]],
  sanggaBuwana:[441907.7,154384.1,2.7203,14.8,14.8,30,[[7.4,-3.2,3,-7.1,-2.5,-7.4,-7.4,-3.2,-7.1,3.1,-3.3,7.3,2.8,7.4,7.4,3.1]]],
  sewakaSolo:[441835.5,154435,1.2331,91.4,104.6,10,[[-41.9,43,-1.1,41.6,-.4,45,5.6,44.7,6.2,52.3,27.6,51,27.1,43.1,36.5,42.2,35.6,.8,45.7,.3,45.7,-52.3,4.5,-49,4.4,-52.3,-24.5,-50.7,-24,-47.7,-28.2,-47.1,-27.9,-7.5,-45.7,-6.4,-44.4,8.4,-8,6,-7.9,9.1,-3.4,8.2,-2.9,12.5,-43.4,14.8]]],
  mangkunegaran:[441350.3,153113.2,-.2717,63.4,51.9,15,[[31.7,-25.4,19,-26,-31.7,-25.1,-31.3,25.2,31.7,26]]],
  mangkuPringgitan:[441361.7,153081.3,-.2717,27.3,16.3,9,[[-13.5,7.9,13.7,8.2,12.2,-8.2,-13.7,-8.2]]],
  mangkuKiri:[441331.3,153064,-.2717,28.5,16.4,9,[[14.3,8.2,11.3,-7.8,-13.8,-8.2,-14.3,-3,-11.4,.6,-11.2,8.2]]],
  mangkuKanan:[441393.2,153082.3,-.2717,27.3,17.4,9,[[-10.7,-7.5,-13.6,-.8,-13.6,8.6,10.1,8.7,9.4,-.2,13.6,-3.4,13.5,-8.7]]],
  mangkuDalem:[441365.8,153058.1,-.2717,45,32.4,13,[[-22.2,-16.2,-22.5,-.3,-18.1,16.2,19.6,14.6,22.4,7.9,22.5,-16.1]]],
  mangkuTaman:[441338,153157.4,-.2717,68,24,2,[[-34,-12,34,-12,34,12,-34,12]]],
  zayedSolo:[441783.6,151844.5,1.1439,77.1,122.1,30,[[-2.3,-60,-4.2,-60,-4.2,-58.5,-11,-58.5,-11,-52.6,-34.7,-52.6,-34.6,-41.6,-38.5,-41.6,-38.4,-22.5,-35.1,-22.5,-34.7,44.9,-36.3,44.9,-36.2,60.5,-21,60.5,-21.1,59.1,-9.4,59.2,-9.4,61,9.8,61.1,9.8,59.3,21.5,59.4,21.5,60.7,36.5,60.8,36.5,45.5,34.9,45.4,34.9,-22.1,38.5,-22.1,38.5,-41.2,34.6,-41.2,34.6,-52.3,10.9,-52.4,10.9,-58.3]]],
  candiSukuh:[475456.2,159860.8,-1.5504,52.6,122.3,7,[[-19.8,51.5,7.5,61.2,20.9,45.3,25.2,4.8,26.3,-61.2,-26.3,-60.5,-26.3,14.7]]],
  candiCetho:[478353,156339.2,-1.8656,30,189,13,[[-15,-97,15,-97,15,92,-15,92]]],
  adiSoemarmo:[433187,147243,-2.9273,311.4,153.6,24,[[133.3,-43.6,140.2,-42.2,150.4,-32.8,107.4,14.2,111.2,25.2,95.7,25.9,95.1,38.1,83.8,42.8,76,31.9,76.1,21.7,63,20.9,18.4,23.5,18.3,33.7,-4.9,31.7,-6.1,23.2,-69.6,23.7,-71.5,-5.3,-99.9,-6.4,-117.7,0,-134.9,-.7,-157.1,-11.7,-157.3,-34.2,-133.4,-45.4,-119.1,-45.4,-69.1,-30.4,-60.2,-38.7,-59.6,-69.3,-147.7,-69,-145.7,-106.4,154.1,-110.8]]],
  apronSoc:[433381,147364.6,-2.9273,663.1,141.4,1,[[331.6,70.7,330.6,-70.7,-331.6,-70.5,-331,70.4]]],
  landasanSoc:[434059,147558,0.2193,2596.2,45.9,1,[[1298.1,22.9,-1297.9,22.2,-1298.1,-22.9,1297.9,-22.2]]],
  tuguKartasura:[431797.5,151349.4,1.3963,10.3,10.2,10,[[.9,5.1,-2.3,4.7,-4.6,2.4,-5.1,-.7,-3.7,-3.6,-.9,-5.1,2.3,-4.7,4.6,-2.4,5.1,.7,3.7,3.6]]],
  museumSangiran:[442585,140877,0.0000,95.5,59.5,24,[[-42.5,30,-42,9,-38,-5,-25,-16,-7,-23.5,9,-25.5,22,-21,49,-9,53,-4,41,2,43,26,21,30,-5,33,-15,34,-25,19]]],
  gadingSangiran:[442669,140893,2.4700,11,3.2,9,[[-5.5,-1.6,5.5,-1.6,5.5,1.6,-5.5,1.6]]],
  gajahMungkur:[452666,183238,-0.1980,112.7,297.7,44,[[-39.8,25.3,-38.2,-2.5,-29.8,-16.5,-16.5,-.8,-15.9,-43.7,-9.4,-250,9.7,-251.8,18.8,-58.8,20.4,-20.4,42.5,-21.8,64.3,-35.3,72.9,-12.6,66.3,45.9,46.7,39.6,24.3,19.6,20,8.2,-18.8,7.9,-34.5,31.4]]],
  tubuhWonogiri:[453030,183026,0.5667,732.1,18.3,44,[[-354.6,-5.2,377.4,-6.4,375.8,9.2,-353.7,12]]],
  makamImogiri:[394062,192252,-0.3330,300.3,164,16,[[114.8,53.4,171.3,48.7,177.2,-23.2,48.4,-28.4,44.3,-52.4,28.3,-71.2,33.2,-84.5,21.6,-99.5,6.2,-98.4,-4.8,-87.2,-5.2,-67,-19.6,-56.7,-21.9,-32.6,-100.7,-40.3,-113,-32.9,-119.4,12.7,-123.1,44.7,-105.3,53.4,-25.6,57.5,9.6,64.4,45.3,60.5]]],
  tanggaImogiri:[394015.7,192368.7,-1.2500,163.5,144.2,4,[[78.6,72.1,62.1,55,39,35.8,20.3,15.9,16.5,8.3,-7.4,-2.3,-34.1,-26.5,-53.1,-42.2,-81.7,-67,-77.9,-72.1,-49.3,-47.3,-30.3,-31.5,-3.6,-7.3,20,4.2,25.1,11.1,42.8,30.7,65.9,50,81.7,65.8]]],
  pantaiParangtritis:[386800,203811,-.3069,512,155,9,[[-250,-6,-210,-34,-150,-50,-80,-50,-68,-3,-28,-3,-18,-64,40,-52,95,-46,240,-34,255,3,235,32,200,50,135,40,75,46,0,75,-105,92,-215,64]]],
  pantaiBaron:[410950,215340,0.0000,440,696,16,[[-338,595,-344,420,-310,350,-250,315,-212,260,-234,180,-242,80,-192,60,-150,118,-115,80,-90,30,-62,-50,-82,-92,40,-82,88,-38,86,5,40,50,12,140,4,220,20,280,70,340,96,420,96,544,58,530,-19,521,-97,526,-207,562,-273,604]]],
  mercuBaron:[411019.4,215588.2,-.29,34,56,42,[[-17,-42,12,-42,14,-12,16,10,-13,14,-14,-24]]],
  masjidPajimatan:[393957.5,192470.5,.06,26,24,14,[[-13,-12,13,-12,13,12,-13,12]]],
  pltaWonogiri:[452785.9,183053.2,-.7308,38.9,26.9,10,[[-19.5,-13.5,19.5,-13.5,19.5,13.5,-19.5,13.5]]],
  tangkiWonogiri:[452726,183142,-.198,30,20,12,[[-8,-9,24,-6,24,7,8,9,-8,9]]]
};
Object.assign(footprints,plans);

const group='Yogyakarta dan Solo',pi=Math.PI,tau=2*pi,white=0xf5f2ea,tile=0xa34a36,slate=0x57534f,gold=0xd9a93a,dark=0x2f2b28,glass=0x3d5b66,
  stone=0x645f57,ledge=0x7d776b,deep=0x4a4640,green=0x2f6b53,blue=0x3f9fc4,grass=0x75984d,paving=0xc6bfb0;
const V=(a,b)=>new THREE.Vector2(a,b),turned=(points,n)=>new THREE.LatheGeometry(points.map(p=>V(...p)),n);
const drum=new THREE.CylinderGeometry(.5,.5,1,20),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),pyramid=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),cone=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8);
const ratna=turned([[.5,0],[.47,.4],[.2,.68],[0,1]],5),bell=turned([[.5,0],[.46,.38],[.28,.6],[.09,.68],[0,1]],7);
const swell=[[.44,0],[.5,.17],[.49,.36],[.42,.56],[.3,.73],[.15,.87],[0,1]],onion=[turned(swell.filter((p,i)=>i%2===0),7),turned(swell,10),turned(swell,24)],rock=new THREE.IcosahedronGeometry(.5,1);
onion.pad=new THREE.SphereGeometry(.5,8,3,0,tau,0,pi/2);const cube=new THREE.BoxGeometry(),disc=new THREE.CylinderGeometry(.5,.5,1,8).rotateX(pi/2),wedge=new THREE.ConeGeometry(.5,1,3);

// A kit in the frame of another plan, so that each building keeps its own axes.
function on(k,p,id){
  const [px,pz,angle]=plans[id],s=spot(p,px,pz,angle),q=(x,z)=>at(s,x,z),m=Object.create(k.m);
  m.vertex=(x,y,z,...r)=>{const [a,b]=q(x,z);k.m.vertex(a,y,b,...r);};
  m.shape=(geo,c,x,y,z,w,h,d,yaw=0,...r)=>{const [a,b]=q(x,z);k.m.shape(geo,c,a,y,b,w,h,d,yaw+s.yaw,...r);};
  m.frame=(x,z,yaw,lit)=>{const [a,b]=q(x,z);return k.m.frame(a,b,yaw+s.yaw,lit);};
  m.group={add(o){const [a,b]=q(o.position.x,o.position.z);o.position.x=a;o.position.z=b;o.rotation.y+=s.yaw;k.m.group.add(o);}};
  return {...k,m,frame:m.frame,shape:m.shape,box:m.frame(0,0,0),tree:(x,z,h)=>k.tree(...q(x,z),h),
    beam(c,a,b,r){const [i,j]=q(a[0],a[2]),[e,f]=q(b[0],b[2]);k.beam(c,[i,a[1],j],[e,b[1],f],r);}};
}
const water=(k,x,z,w,d,y=.5)=>k.m.shape(cube,0x2f8f93,x,y,z,w,.2,d,0,true);
const range=(n,f)=>{for(let i=0;i<n;i++)f(i);};
const both=f=>{f(-1);f(1);};

// Javanese roof: a flat skirt around a steep crown, on open posts or walls.
function joglo(k,x,z,w,d,y,crown,color,{skirt=.5,low=1.6,post=0x4d3527,walls,floor=.6,over=1,gap=.55,rim=0xe9e2d0}={}){
  const a=Math.min(w,d)/2+over,cut=a*skirt,w1=w+2*over-2*cut,d1=d+2*over-2*cut;
  k.box(0x8f887b,x,floor/2,z,w,floor,d);
  hipped(k,x,z,w,d,y,low,color,{over,cut:skirt,eave:rim});
  k.box(rim,x,y+low+gap/2-.1,z,w1-.5,gap+.3,d1-.5);
  hipped(k,x,z,w1,d1,y+low+gap,crown,color,{over:.25,eave:rim});
  if(walls){k.box(walls,x,y/2,z,w-1,y,d-1);return;}
  for(const [u,v,s,top] of [[w-1.2,d-1.2,k.detail?4.4:12,y+.15],[w1-1.6,d1-1.6,k.detail?5:14,y+low]]){
    const n=Math.max(1,Math.round(u/s)),m=Math.max(1,Math.round(v/s));
    range(n+1,i=>both(e=>k.box(post,x+(i/n-.5)*u,(top+floor)/2,z+e*v/2,.34,top-floor,.34)));
    range(m-1,i=>both(e=>k.box(post,x+e*u/2,(top+floor)/2,z+((i+1)/m-.5)*v,.34,top-floor,.34)));
  }
}
const hall=(k,x,z,w,d,y,rise,wallColor,roof,n=Math.round(w/4),o={})=>{
  k.box(wallColor,x,y/2,z,w,y,d);hipped(k,x,z,w,d,y,rise,roof,{over:1,...o});
  for(const yaw of [0,pi])row(k,wall(x,z+(yaw?-1:1)*d/2,yaw,w),n,.5,1.5,y*.58,{color:glass});
};
const gableFront=(k,x,z,w,y,rise,color,depth=.5)=>{
  for(const s of [1,-1])facet(k,color,[[x-w/2,y,z+s*depth/2],[x+w/2,y,z+s*depth/2],[x,y+rise,z+s*depth/2]],[0,0,s]);
  both(s=>facet(k,color,[[x+s*w/2,y,z-depth/2],[x+s*w/2,y,z+depth/2],[x,y+rise,z+depth/2],[x,y+rise,z-depth/2]],[s,1,0]));
};

// Tugu Pal Putih, 15 m, rebuilt in 1889: white with gilded panels.
function tugu(k){
  const {box}=k;
  k.shape(drum,0x6f9a50,0,.12,0,10,.24,10);
  for(const [y,w,h] of [[.2,6.4,.5],[.7,5.4,.5],[1.2,4.6,.4]])box(white,0,y+h/2,0,w,h,w);
  const taper=(y0,y1,a,b,c=white)=>range(4,i=>{
    const f=i*pi/2,p=(u,r,y)=>[Math.cos(f)*u+Math.sin(f)*r,y,-Math.sin(f)*u+Math.cos(f)*r];
    facet(k,c,[p(-a,a,y0),p(a,a,y0),p(b,b,y1),p(-b,b,y1)],[Math.sin(f),0,Math.cos(f)]);
  });
  taper(1.6,3.1,2,1.65);box(gold,0,3.15,0,3.45,.14,3.45);
  box(white,0,4.4,0,2.9,2.4,2.9);
  range(4,i=>{
    const f=k.frame(0,0,i*pi/2);
    f(gold,0,4.4,1.45,1.5,1.7,.16);f(white,0,4.4,1.5,1.05,1.2,.18);f(gold,0,4.4,1.56,.35,.5,.16);
    f(gold,0,5.72,1.6,3.3,.16,.18);
    if(k.detail){range(4,j=>f(gold,0,6.9+j*1.05,1.02-j*.12,.16,.5,.16));range(5,j=>f(gold,(j-2)*.7,5.95,1.6,.34,.3,.14));}
  });
  box(white,0,5.75,0,3.3,.45,3.3);box(white,0,6.1,0,2.7,.4,2.7);
  taper(6.3,11,1.05,.55);
  k.shape(octagon,white,0,11.15,0,1.7,.5,1.7);k.shape(octagon,gold,0,11.45,0,1.95,.14,1.95);k.shape(octagon,white,0,11.75,0,1.4,.5,1.4);
  range(8,i=>k.shape(ratna,gold,Math.sin(i*pi/4)*.8,11.5,Math.cos(i*pi/4)*.8,.3,.6,.3));
  // Twisted spire like a unicorn's horn.
  k.shape(cone,white,0,13.5,0,1,3,1);
  range(k.detail?14:4,i=>{const n=k.detail?14:4,t=i/n;k.shape(octagon,gold,0,12.05+t*2.9,0,1.02-t*.9,.09,1.02-t*.9,i*.4);});
}

// Teras Malioboro 1: a frame of battered cream piers before a glazed gable.
function teras(k){
  const {box}=k,sand=0xe2cfae,roof=0x9aa1a4;
  box(0xd8d2c6,0,4.8,-5,23,9.6,44);
  pitched(k,0,-3.6,47,24.4,9.8,5,roof,pi/2);
  pitched(k,0,-5,38,5,14.9,1,0x6b7276,pi/2);box(dark,0,14.4,-5,3.6,1.6,37);
  facet(k,0x5d7d8a,[[-11,9.6,19.4],[11,9.6,19.4],[0,14.3,19.4]],[0,0,1]);
  both(s=>{k.beam(0x4a4541,[s*12.2,9.9,20],[0,15,20],.45);row(k,wall(s*11.5,-5,s*pi/2,42),9,2,3,5,{color:glass});});
  for(const u of [-6.6,-3.3,0,3.3,6.6])box(0xe9e6de,u,9.4+(11-Math.abs(u))*.21,19.6,.16,(11-Math.abs(u))*.42,.16);
  box(glass,0,3.2,19.5,21,5.8,.4);
  box(sand,0,7.2,23.3,23,1.3,2);box(0xf2ecdf,0,6.45,21.5,22,.25,4);
  // Piers lean inwards at the top.
  for(const u of [-10.6,-7,-3.4,3.4,7,10.6]){
    const tall=Math.abs(u)<4?9.6:8,b=.95;
    for(const [n,q] of [[[0,0,1],[[-b,25.4],[b,25.4]]],[[1,0,0],[[b,25.4],[b,22.4]]],[[-1,0,0],[[-b,25.4],[-b,22.4]]]])
      facet(k,sand,[[u+q[0][0],0,q[0][1]],[u+q[1][0],0,q[1][1]],[u+q[1][0],tall,q[1][1]-(q[1][1]>25?1.1:0)],[u+q[0][0],tall,q[0][1]-(q[0][1]>25?1.1:0)]],n);
    box(sand,u,tall+.1,23.3,2.3,.4,2.4);
  }
  box(sand,0,8.6,23.3,7,2,1.8);if(k.detail)range(13,i=>box(sand,(i-6)*.55,9.95,24,.36,.4,.4));
  sign(k,wall(0,24.3,0,8),'teras malioboro',8.55,.56,'#6b4a2c',.12);
  box(dark,0,2.2,19.8,4.6,4.2,.4);
  range(5,i=>box(0xe8e4da,0,.15+i*.15,23.4-i*.35,6,.3+i*.3-.02*i,4.8-i*.7));
}

// Pasar Beringharjo: white art deco front with louvred towers, long market roofs.
function pasar(k){
  const {box}=k,roof=0x7d8386;
  box(0xdedacf,0,3.6,-3,68,7.2,52);
  range(5,i=>{pitched(k,(i-2)*13.6,-3,53,13,7.4,2.6,roof,pi/2);box(0x676d70,(i-2)*13.6,10.3,-3,2.6,.8,48);});
  box(white,0,3.2,25.6,68,6.4,5);box(0xd8d2c2,0,6.6,25.8,69,.5,5.8);
  both(s=>{
    row(k,wall(s*22.5,28.1,0,24),6,.4,3,3,{color:0x6a5a4a});box(0xe7e1d2,s*22.5,4.4,29,24,.25,2);
    box(white,s*5.8,6.2,25.6,6.6,12.4,7);box(white,s*5.6,12.5,25.8,8,.5,8.4);
    row(k,wall(s*5.8,29.1,0,6.6),3,7.5,1.1,3.8,{color:0xb9b7ad,trim:0xffffff});
    if(k.detail)range(9,i=>box(white,s*5.8,7.7+i*.43,29.45,5.4,.12,.2));
    box(white,s*10,2.8,28.2,3,5.6,2);box(0x4b443c,s*6.1,2.6,29.4,2,2.6,.3);
  });
  box(white,0,5.4,25,6,10.8,5);box(dark,0,2,28,4.4,4,.6);
  // Low gabled porch.
  pitched(k,0,29.3,4,17,5.3,1.7,0xeeeae0,pi/2);gableFront(k,0,31.1,16.6,5.25,1.7,white,.3);
  both(s=>k.beam(white,[s*8,5.2,30.8],[s*4.4,3.4,29.2],.22));
  box(dark,0,9.4,29.5,8.6,2.6,.35);
  sign(k,wall(0,29.7,0,8),'Pasar Beringharjo',9.8,.9,'#ffffff',.06);sign(k,wall(0,29.7,0,8),'Jl. Margo Mulyo, Yogyakarta',8.7,.5,'#ffffff',.06);
  k.shape(ratna,dark,0,10.7,29.5,1.6,1,.4);
}

// Keraton Yogyakarta from the northern square to the Kedhaton.
function kratonYogya(k,p){
  const {box}=k,pale=0xe8eadf;
  // Pagelaran: a wide hall with a pedimented porch and two wings.
  joglo(k,0,11.6,50,24,5.2,4.6,tile,{skirt:.45,low:1.8,post:green,rim:pale});
  both(s=>joglo(k,s*19.3,-12.8,12.4,22,4.8,2.6,tile,{skirt:.4,low:1.2,post:green,rim:pale}));
  gableFront(k,0,25.6,15.5,7.1,3.6,white,.8);box(white,0,6.3,25.4,16.6,1.7,1.4);box(green,0,7.2,25.4,17,.2,1.7);box(green,0,5.5,25.4,16.8,.14,1.6);
  k.shape(disc,gold,0,8.4,26.1,1.5,1.7,.2);
  both(s=>{k.beam(green,[s*7.9,7.2,26],[0,10.8,26],.16);k.beam(gold,[s*1,8,26.15],[s*4.2,7.6,26.15],.13);for(const e of [6.2,7.9]){k.shape(drum,white,s*e,2.9,25.4,.8,5.4,.8);box(green,s*e,5.2,25.4,1.1,.5,1.1);}k.shape(ratna,white,s*8.2,7.4,25.4,.7,1.3,.7);});
  // Siti Hinggil, the high terrace.
  const a=on(k,p,'sitiHinggilYk');
  a.box(0xcfc8b6,0,.8,0,38.6,1.6,44.6);a.box(white,0,1.7,22,38.6,1.4,.5);
  joglo(a,0,-3,33,34,6.4,5.6,slate,{skirt:.36,low:1.5,post:green,rim:tile,floor:1.8});
  joglo(a,0,18.4,9,6,5.4,2.2,slate,{skirt:.4,low:.8,post:green,floor:1.8});
  steps(a,wall(0,22.3,0,9),7,5,1.6,0,.4);
  // Keben court with Bangsal Ponconiti, then Srimanganti and Trajumas.
  const b=on(k,p,'kebenYk');
  const run=(x0,z0,x1,z1,h=3.6)=>{const l=Math.hypot(x1-x0,z1-z0),g=b.frame((x0+x1)/2,(z0+z1)/2,Math.atan2(z0-z1,x1-x0));g(white,0,h/2,0,l,h,.7);g(0xd8d3c6,0,h+.15,0,l+.2,.3,1.1);};
  run(52,44,5,44);run(-8,44,-53,44);run(52,-7,1.4,-7);run(-11.4,-7,-53,-7);run(52,-46,3,-46);run(-9,-46,-20,-46);run(52,44,52,33);run(52,25,52,-46);run(-53,44,-53,33);run(-53,25,-53,-24);
  const gate=(x,z)=>{both(s=>b.box(white,x+s*3.6,2.8,z,2.4,5.6,5));b.box(white,x,5.2,z,9.6,1.2,4.4);hipped(b,x,z,9,5.4,5.8,2.6,slate,{over:.9});b.box(0x7a4a2e,x,2.3,z-.4,4.8,4.4,.3);gableFront(b,x,z+3.2,5,5.8,1.7,white,.3);b.box(gold,x,6.4,z+3.45,.9,.8,.16);};
  gate(-1.5,42);gate(-5,-7);gate(-3,-45);
  joglo(b,-3,13.5,25,20,4.2,3.4,tile,{skirt:.5,low:1.6,post:green});joglo(b,-3.6,.8,13,7,4,1.4,tile,{skirt:.4,low:.9,post:green});
  joglo(b,20,-26,25,26,4.6,4.6,slate,{skirt:.4,low:1.4,post:green,rim:tile});joglo(b,-26.2,-30.4,20,17,4.4,3.6,slate,{skirt:.4,low:1.2,post:green});
  if(k.detail)for(const [x,z] of [[33,30],[33,14],[22,20],[-33,28],[-32,12],[-42,22],[38,-14],[-45,-16]])b.tree(x,z,9);
  // Yellow house, Bangsal Kencana and Dalem Prabayeksa.
  const c=on(k,p,'jeneYk');
  hall(c,0,-3,21,31.6,5.6,2.6,0xf0dfa4,0xc48a63,5,{cut:.45});c.box(0x55666c,0,8,-3,9,1,18);
  hall(c,1.2,16.4,8,5,4.6,1.6,0xf0dfa4,0xc48a63,3);
  const d=on(k,p,'kedhatonYk');
  joglo(d,-1,-22.4,28,41,5,7.6,slate,{skirt:.28,low:1.3,walls:0xe9dfc2,rim:tile});row(d,wall(13,-22.4,pi/2,38),8,.8,1.6,2.8,{color:0x3f5a45});
  hipped(d,-1,5.5,27,12,5,3,slate,{over:.8});d.box(0xe9dfc2,-1,2.5,5.5,25,5,10);
  joglo(d,-1,28,27,26,4.6,5.6,slate,{skirt:.42,low:1.5,post:0x7a3d2a,rim:0xe6cf86});
}

// Taman Sari: walled baths, the tower between the pools and the gate courts.
function tamanSari(k,p){
  const {box}=k,plaster=0xd9c3a9,old=0xb99a80,pale=0xe9dfcf,shingle=0xcfc4b2;
  box(0xb9ab95,.5,.15,-1.5,25,.3,78);
  const pool=(x,z,w,d)=>{box(pale,x,.45,z,w+2.4,.5,d+2.4);water(k,x,z,w,d,.72);if(k.detail)both(s=>range(4,i=>{k.shape(ratna,old,x+s*(w/2+1.7),.6,z+(i/3-.5)*d,1.1,1,1.1);k.shape(rock,0x4d7a3c,x+s*(w/2+1.7),1.9,z+(i/3-.5)*d,1.3,1.2,1.3);}));range(2,i=>k.shape(ratna,0x8a7a68,x+(i-.5)*w*.55,.7,z,1.6,.7,1.6));};
  pool(-.5,17.1,14,18.5);pool(-.5,-5,11.5,14.5);pool(-.5,-29.3,10.5,9);
  const run=(x0,z0,x1,z1,h=4.6)=>{const l=Math.hypot(x1-x0,z1-z0),g=k.frame((x0+x1)/2,(z0+z1)/2,Math.atan2(z0-z1,x1-x0));g(old,0,h/2,0,l,h,1);g(pale,0,h+.15,0,l+.2,.35,1.5);};
  run(12.5,37,12.5,1.6);run(12.5,-6,12.5,-39.6);run(-11.6,37,-11.6,1.5);run(-11.6,-4.5,-11.6,-39.6);run(-11.6,-39.6,12.5,-39.6);
  // Changing rooms at the north end, tower wing between the pools.
  box(plaster,-.5,2.4,33.4,20,4.8,6);pitched(k,-.5,33.4,20.6,7.4,4.8,2.4,pale);row(k,wall(-.5,30.4,pi,18),4,1,1.4,2.2,{color:dark});
  box(plaster,-.5,2.2,-16.6,20,4.4,6);hipped(k,-.5,-16.6,20,6,4.4,1.9,shingle,{over:.5});
  box(pale,-.5,5.6,-16.8,5.6,11.2,5.4);box(plaster,-.5,8,-16.8,6.1,.35,5.9);box(plaster,-.5,11.2,-16.8,6.3,.4,6.1);hipped(k,-.5,-16.8,5.6,5.4,11.4,2,shingle,{over:.6});
  for(const yaw of [0,pi]){
    const s=yaw?-1:1,z=-16.7+s*4.3;
    row(k,wall(-.5,-16.8+s*2.7,yaw,5),1,8.8,1.3,1.5,{color:dark,trim:white});row(k,wall(-.5,-16.8+s*2.7,yaw,5),1,6.4,1.1,1.2,{color:dark,trim:white});
    box(pale,-.5,2.3,z,4.6,4.6,2.6);gableFront(k,-.5,z+s*1.2,5.4,4.6,2.2,pale,.5);row(k,wall(-.5,z+s*1.3,yaw,4),1,.6,1.6,2.8,{color:dark,geo:round,trim:white});
    steps(k,wall(-.5,z+s*1.4,yaw,3),2.6,4,.9,0,.4);both(e=>row(k,wall(-.5+e*6.6,-16.6+s*3,yaw,6),2,1,1.1,1.7,{color:dark,trim:pale}));
  }
  // Carved gates in the long walls.
  const gate=(j,x,z,yaw,w=6.4,h=5.4)=>{
    const f=j.frame(x,z,yaw),q={x,z,yaw};
    both(s=>{f(old,s*w*.34,h/2,0,w*.32,h,3);f(pale,s*w*.42,h+.4,0,w*.16,.9,2.4);});f(old,0,h-.6,0,w,1.2,3);
    for(const s of [1,-1]){
      const v=(u,y)=>{const [a,b]=at(q,u,s*1.55);return [a,y,b];},n=[Math.sin(yaw)*s,0,Math.cos(yaw)*s];
      facet(j,pale,[v(-w*.36,h),v(w*.36,h),v(w*.12,h+1.9),v(0,h+2.9),v(-w*.12,h+1.9)],n);
      row(j,wall(...at(q,0,s*1.5),yaw+(s<0?pi:0),3),1,.3,w*.34,h*.68,{color:dark,geo:round,trim:pale,out:.05});
      const [a,b]=at(q,0,s*1.65);j.shape(rock,old,a,h+.9,b,1.6,1.5,.6,yaw);
    }
    pitched(j,...at(q,0,0),2.6,w*.66,h+.1,2.4,shingle,yaw+pi/2);
  };
  gate(k,12.2,-2.4,pi/2);gate(k,-14.2,-1.4,pi/2,7);
  for(const [x,z] of [[-22.9,8],[-37.3,8],[-21.1,-11],[-37.1,-10]]){box(pale,x,2,z,6.6,4,6.6);hipped(k,x,z,6.6,6.6,4,2.6,shingle,{over:.7});for(const yaw of [0,pi])row(k,wall(x,z+(yaw?-3.3:3.3),yaw,6),1,.4,1.5,2.6,{color:dark,trim:white});}
  box(grass,-29.5,.1,-1.2,31,.2,28);box(paving,-29.5,.25,-1.4,31,.2,3);
  gate(k,-49.5,-1.2,pi/2,11,6.6);both(s=>{box(pale,-49.5,2.4,-1.2+s*7.2,8,4.8,4);steps(k,wall(-45,-1.2+s*7,pi/2,3),2.6,6,4,.4,.5);});
  // Ruined water palace on its hill and the ring-shaped mosque.
  const a=on(k,p,'pulauKenanga'),brick=0xa98468;
  const ruin=(x,z,w,d,h)=>{
    for(const [u,v,l,t] of [[0,d/2,w,0],[0,-d/2,w,0],[w/2,0,d,1],[-w/2,0,d,1]]){
      const g=a.frame(x+u,z+v,t*pi/2),n=Math.max(1,Math.round(l/4));
      g(plaster,0,h*.18,0,l,h*.36,.9);g(plaster,0,h*.92,0,l,h*.16,.9);g(brick,0,h*.5,0,l,.35,1.2);
      range(n+1,i=>g(plaster,(i/n-.5)*(l-1.3),h*.6,0,1.4,h*.5,.9));
      if(k.detail)range(Math.round(l/1.7),i=>g(brick,(i+.5)*1.7-l/2,h+.1+(i*7%5)*.13,0,1.6,.3+(i*7%5)*.26,.8));
    }
  };
  a.box(0x9c8a72,0,.4,0,50,.8,16);
  for(const [x,w,h] of [[-19.5,10,8.6],[-7.5,12,7],[7,14,9.4],[19.8,9.6,7.8]])ruin(x,0,w,12.6,h);
  const b=on(k,p,'sumurGumuling'),n=k.detail?20:10,ringAt=(r,i,y)=>[Math.sin(i/n*tau)*r,y,Math.cos(i/n*tau)*r];
  range(n,i=>{
    const m=(i+.5)/n*tau,o=[Math.sin(m),0,Math.cos(m)];
    for(const [r,s] of [[10.2,1],[4.6,-1]])facet(b,old,[ringAt(r,i,0),ringAt(r,i+1,0),ringAt(r,i+1,5.4),ringAt(r,i,5.4)],o.map(v=>v*s));
    facet(b,shingle,[ringAt(10.7,i,5.2),ringAt(10.7,i+1,5.2),ringAt(7.4,i+1,7),ringAt(7.4,i,7)]);
    facet(b,shingle,[ringAt(4.2,i,5.4),ringAt(4.2,i+1,5.4),ringAt(7.4,i+1,7),ringAt(7.4,i,7)]);
    if(i%2)b.frame(o[0]*10.1,o[2]*10.1,m)(dark,0,3.4,0,1.1,1.6,.4);
  });
  // Four stairs meet above the well.
  range(4,i=>range(6,j=>b.frame(0,0,i*pi/2+pi/4)(plaster,0,.25+j*.25,3.9-j*.45,1.2,.5+j*.5,.45)));b.box(plaster,0,2.9,0,2.6,.4,2.6);
}

// Roof over a platform: posts stand on the platform between the tracks.
function canopy(k,z,x0,x1,w,y,color,slope=0,posts=[0]){
  const x=(x0+x1)/2,l=x1-x0,yaw=-Math.atan2(slope,l),n=Math.round(l/(k.detail?10:26));
  pitched(k,x,z,l,w,y,.9,color,yaw);
  for(const v of posts){
    k.frame(x,z+v,yaw)(0x9a9d9b,0,.35,0,l,.7,2.4);if(k.detail)both(s=>k.frame(x,z+v,yaw)(0xe4b63c,0,.72,s*.95,l-1,.06,.22));
    range(n+1,i=>{const u=x0+1.5+i*(l-3)/n;k.box(0x5d6a6c,u,(y+.6)/2,z+v+((u-x)/l)*slope,.26,y-.6,.26);});
  }
}
const kai=(k,x,z,y,name,h,color,u)=>{sign(k,wall(x,z,0,20),'KAI',y,h,'#2b4aa0',.1,-u);sign(k,wall(x,z,0,20),name,y,h*.86,color,.1,h*1.1);};

// Stasiun Yogyakarta: the art deco front looks east from the island between
// the tracks; brown train sheds behind it, a flat modern hall to the south.
function yogya(k,p){
  const {box}=k,rust=0x8a5a3c,zinc=0xb9bcba;
  box(white,-.3,4.9,36,15.2,9.8,16.2);box(white,-.3,5.3,43.8,6.6,11.4,1.2);
  facet(k,white,[[-3.6,11,44.4],[3,11,44.4],[2.4,11.6,44.4],[-.3,12,44.4],[-3,11.6,44.4]],[0,0,1]);facet(k,white,[[-3.6,11,43.2],[3,11,43.2],[2.4,11.6,43.2],[-.3,12,43.2],[-3,11.6,43.2]],[0,0,-1]);
  box(0xdcdad2,-.3,9.9,36,15.7,.3,16.8);
  both(s=>{const f=wall(-.3+s*5.4,44.1,0,3.6);row(k,f,3,1.2,.7,1.9,{color:0x3f4a48,step:1.1});row(k,f,3,4,.75,3.4,{color:0xc3c8c6,trim:white,step:1.1});box(white,-.3+s*3.7,5.6,44.5,.7,11.2,.8);});
  row(k,wall(-.3,44.4,0,5),6,5,.5,2.8,{color:0x3b4433,step:.72});box(0xeceae2,-.3,4.5,45.2,5.6,.35,1.8);box(0x4a3a28,-.3,1.7,44.5,4,3.3,.3);
  sign(k,wall(-.3,44.4,0,8),'YOGYAKARTA',8.9,.95,'#c2562f',.14);
  // Old island building and its great shed.
  box(white,0,3.6,-10,20,7.2,66);both(s=>row(k,wall(s*10,-10,s*pi/2,64),k.detail?14:7,.4,2.2,4.4,{color:glass,trim:white,geo:round}));
  pitched(k,0,-12,58,23,9.4,4.6,rust,pi/2);box(0x744a31,0,13.8,-12,4,.9,52);both(s=>box(0xd7d3c8,s*9.6,8.3,-12,.5,2.3,58));
  pitched(k,0,21,11,20,8,3,zinc,pi/2);
  const a=on(k,p,'yogyaUtara');
  canopy(a,-2.3,-98,100,6.4,5.6,zinc);canopy(a,-9.1,-54,100,4.6,5.4,zinc,.3);canopy(a,4.8,4,70,4,5.8,zinc,1);
  const slab=(j,x,z,w,d,y,rise,c)=>{for(const s of [1,-1])facet(j,c,[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y+rise,z+d/2],[x-w/2,y+rise,z+d/2]].map(q=>[q[0],q[1]+(s>0?.3:0),q[2]]),[0,s,0]);j.box(0x5d4334,x,y+rise+.1,z+d/2,w,.7,.3);j.box(0x5d4334,x,y+.1,z-d/2,w,.7,.3);};
  slab(a,14,-1,58,17.5,7.2,1.8,rust);slab(a,-14,-1,24,17,7.4,.6,zinc);
  const b=on(k,p,'yogyaPeron');
  canopy(b,-6.5,-104,104,3.6,5.6,zinc,.2);canopy(b,-.1,-104,104,5.2,5.6,zinc,.8);canopy(b,6.1,-104,104,5.4,5.6,zinc,1);canopy(b,12.2,-104,104,3.8,5.6,zinc,2);
  slab(b,24,-4,62,17,9,-1.8,rust);
  if(k.detail)range(6,i=>b.box(0xe6e2d4,0+i*9,8.9,-4,1.2,.5,9));
  // Southern hall, skylights and the forecourt canopy with free letters.
  const c=on(k,p,'yogyaSelatan'),pale=0xdfe1de;
  c.box(0xcdd3d3,-1,2.8,-5,132,5.6,17);c.box(pale,-1,5.9,-5,137,.7,20.6);row(c,wall(-1,3.5,0,130),k.detail?26:12,.5,3.8,3.6,{color:glass});
  if(k.detail)range(20,i=>c.box(0x37474d,-64+i*3.4,6.35,-12,2.4,.3,2.6));
  c.box(pale,4.4,5,9,13.4,.6,10.4);both(s=>c.box(white,4.4+s*5.5,2.4,13,.7,4.8,.7));
  c.box(white,50,6.6,9.4,35,1.3,9);c.box(0x4b4f50,50,7.4,8.4,16,.7,6);
  range(5,i=>c.box(0xe9ebe8,35+i*7.5,3,12.6,.9,6,.9));
  sign(c,wall(50,13.9,0,30),'STASIUN YOGYAKARTA',8.2,1.7,'#dfe6ea',.05);
}

// Tier with stepped corners, as the ground plan of the temples.
function cross(k,c,x,y,z,w,h){
  if(!k.detail){k.box(c,x,y+h/2,z,w*.86,h,w*.86);return;}
  k.box(c,x,y+h/2,z,w,h,w*.56);k.box(c,x,y+h/2,z,w*.56,h,w);if(w>4)k.box(c,x,y+h/2-.04,z,w*.8,h,w*.8);
}
// Hindu temple: moulded foot, two-storey cella, shrinking storeys full of ratna.
function candi(k,x,z,{h,foot,f,w,body,n,doors=1,yaw=0}){
  const far=!k.detail,top=h*.87,N=far?w>10?5:w>5?4:2:n;
  cross(k,stone,x,0,z,foot,f*.8);cross(k,ledge,x,f*.8,z,foot*1.02,f*.2);
  if(!far){
    cross(k,ledge,x,0,z,foot*1.03,f*.18);
    // Parapet with small ratna around the terrace.
    if(foot>12)range(4,i=>{const g=k.frame(x,z,i*pi/2),r=foot*.49,s=foot/32;both(e=>{g(stone,e*foot*.165,f+s*.8,r,foot*.21,s*1.6,s*.8);g(stone,e*foot*.34,f+s*.8,foot*.39,foot*.12,s*1.6,s*.8);
      for(const [u,v] of foot>25?[[.09,.49],[.17,.49],[.25,.49],[.34,.4],[.39,.39]]:foot>16?[[.1,.49],[.25,.49],[.39,.39]]:[[.12,.49],[.39,.39]]){const [a,b]=at({x,z,yaw:i*pi/2},e*foot*u,foot*v);k.shape(ratna,ledge,a,f+s*1.5,b,s*1.9,s*2.9,s*1.9);}});});
  }
  const b=body-f,s=w/17;
  if(far)cross(k,stone,x,f,z,w,b);else{
  cross(k,ledge,x,f,z,w*1.12,b*.12);cross(k,stone,x,f+b*.12,z,w,b*.4);cross(k,ledge,x,f+b*.5,z,w*1.07,b*.06);cross(k,stone,x,f+b*.56,z,w*.98,b*.36);cross(k,ledge,x,f+b*.92,z,w*1.1,b*.08);}
  if(!far&&w>10)range(4,i=>{const g=k.frame(x,z,i*pi/2);both(e=>{g(deep,e*w*.19,f+b*.32,w*.5,w*.075,b*.24,.3);g(deep,e*w*.19,f+b*.74,w*.49,w*.075,b*.2,.3);});});
  range(4,i=>{
    if(far?i||w<10:i&&w<5)return;
    const g=k.frame(x,z,i*pi/2),real=i%4===0||doors>1,r=w*.5;
    g(stone,0,f+b*.24,r+w*.06,w*.27,b*.48,w*.14);g(ledge,0,f+b*.5,r+w*.06,w*.31,b*.05,w*.18);g(dark,0,f+b*.2,r+w*.12,w*.11,b*.34,w*.05);
    if(!far){const [a,c]=at({x,z,yaw:i*pi/2},0,r+w*.06);k.shape(ratna,stone,a,f+b*.52,c,w*.2,b*.32,w*.14,i*pi/2);}
    if(real){const m=far?3:7,l=f*1.05;range(m,j=>g(ledge,0,f*(j+.5)/m/1,foot*.5+(1-(j+.5)/m)*l-l/m,w*.15+.9*s,f/m+.05,l/m*2));both(e=>g(stone,e*(w*.12+.6*s),f*.42,foot*.5+l*.36,.5*s+.2,f*.84,l*.75));}
  });
  range(N,i=>{
    const t=i/N,u=(i+1)/N,y0=body+(top-body)*(1-(1-t)**1.2),y1=body+(top-body)*(1-(1-u)**1.2),v=w*(1-.77*t**1.08),q=y1-y0;
    if(far){cross(k,i%2?ledge:stone,x,y0,z,v*1.04,q);return;}
    cross(k,ledge,x,y0,z,v*1.04,q*.16);cross(k,stone,x,y0+q*.16,z,v*.86,q*.66);cross(k,ledge,x,y0+q*.8,z,v*.95,q*.2);
    range(4,j=>{for(const [a,b] of [[.42,.42],...(w>8?[[0,.52]]:[]),...(w>10&&v>5?[[.24,.52],[-.24,.52]]:[])]){const [m,o]=at({x,z,yaw:j*pi/2},v*a,v*b*.97);k.shape(ratna,i%2?stone:ledge,m,y0+q*.12,o,v*.13+.12,q*(a?.95:1.15),v*.13+.12);}});
  });
  cross(k,ledge,x,top,z,w*.24,h*.012);k.shape(ratna,stone,x,top,z,w*.24,h*.13,w*.24);
}
// Five faces of a block, for ruins seen from afar.
const plinth=(k,c,x,z,w,h,d=w)=>{const p=(a,b,y)=>[x+a*w/2,y,z+b*d/2];facet(k,c,[p(-1,-1,h),p(1,-1,h),p(1,1,h),p(-1,1,h)]);both(s=>{facet(k,c,[p(-1,s,0),p(1,s,0),p(1,s,h),p(-1,s,h)],[0,0,s]);facet(k,c,[p(s,-1,0),p(s,1,0),p(s,1,h),p(s,-1,h)],[s,0,0]);});};
const chance=(i,j,s=1)=>{const q=Math.sin(i*12.9+j*78.2+s*37.7)*43758.5;return q-Math.floor(q);};
// Trees and low courtyard wall with four gates.
function court(k,a,b,h,gap,side){
  for(const [x,z,l,t] of [[0,b,a,0],[0,-b,a,0],[a,0,b,1],[-a,0,b,1]]){
    const g=k.frame(x,z,t*pi/2),o=t?-side:1.2;
    both(s=>{const n=l-gap-s*o,m=o+s*(gap+n/2);g(stone,m,h/2,0,n,h,1.6);g(ledge,m,h+.1,0,n,.25,2);g(stone,o+s*(gap+.6),h*.9,0,2,h*1.8,2.6);const [u,v]=at({x,z,yaw:t*pi/2},o+s*(gap+.6),0);if(k.detail)k.shape(ratna,ledge,u,h*1.8,v,1.9,h*.9,1.9);});
  }
}

function prambanan(k){
  court(k,54.5,54.5,2,2.4,2.8);
  k.box(0xada592,0,.1,0,107,.2,107);
  candi(k,2.6,-15.9,{h:47,foot:32,f:4,w:17.5,body:17,n:7,doors:4});
  for(const u of [39.2,-34.4])candi(k,u,-16.5,{h:33,foot:21.6,f:3,w:12,body:12.5,n:6});
  for(const [u,v,h] of [[1.7,32.6,25],[-35.2,32.8,22],[39.2,33.3,22]])candi({...k,frame:(x,z,a)=>k.frame(x,z,a+pi)},u,v,{h,foot:13.6,f:2.4,w:8.4,body:h*.4,n:5});
  for(const u of [-44.8,46.9])candi(k,u,10.2,{h:16,foot:6.9,f:1.2,w:4.6,body:6.2,n:4});
  if(k.detail)for(const u of [-28,28])for(const v of [-46,44])k.tree(u*1.6,v,7);
  // 224 lesser temples in four squares. Few stand again, most are plinths.
  range(4,r=>{
    const n=12+2*r,half=61.3+r*11.1;
    range(n,i=>range(4,s=>{
      if(i===n-1)return;
      const [u,v]=at({x:s%2?0:1.2,z:s%2?2.8:0,yaw:s*pi/2},(i/(n-1)*2-1)*half,half);
      if(v<-78||Math.abs(u)>90)return;
      const q=chance(i+r*20,s);
      if(!r&&(s===0&&(i===5||i===6||i===10)||s===1&&i===0||s===2&&i===5||s===3&&i===10)){candi(k,u,v,{h:14,foot:6.2,f:1.3,w:4.2,body:6,n:3});return;}
      if(!k.detail){plinth(k,deep,u,v,6,1.4);return;}
      k.box(stone,u,.45,v,6.4,.9,6.4);
      if(q>.25)k.box(deep,u+(q-.5),1.1+q*.7,v-(q-.5),4+q,1+q*1.6,4.6-q);
      if(q>.7)k.box(ledge,u-.6,2.4+q,v+.5,2.2,1.2,1.8);
    }));
  });
}

// Candi Sewu: five towers on a cross, ringed by apit and 240 perwara temples.
function sewu(k){
  const x=2.2,z=-1;
  const shrine=(u,v,w,y,h,o={})=>{
    cross(k,stone,u,o.base??0,v,w,y-(o.base??0));cross(k,ledge,u,y,v,w*1.1,h*.035);
    const n=o.n??3,rise=(h-y)*.62;
    range(n,i=>{const t=i/n,q=rise/n,s=w*(1-.62*t);cross(k,i%2?ledge:stone,u,y+q*i+h*.03,v,s*.92,q);if(k.detail)range(4,j=>{const [a,b]=at({x:u,z:v,yaw:j*pi/2},s*.4,s*.4);k.shape(bell,ledge,a,y+q*i+h*.03+q*.3,b,s*.22,q*1.25,s*.22);const [c,d]=at({x:u,z:v,yaw:j*pi/2},0,s*.48);k.shape(bell,ledge,c,y+q*i+h*.03+q*.3,d,s*.2,q*1.1,s*.2);});});
    k.shape(bell,stone,u,y+rise+h*.02,v,w*.46,h-y-rise-h*.02,w*.46);
  };
  k.box(0x9a917f,x,.1,z,46,.2,45);
  cross(k,stone,x,0,z,28.4,2.2);cross(k,ledge,x,2.2,z,28.8,.3);
  shrine(x,z,14,13.5,30,{base:2.4,n:4});
  range(4,i=>{
    const [u,v]=at({x,z,yaw:i*pi/2},0,9.6),g=k.frame(x,z,i*pi/2);
    shrine(u,v,7.4,10.4,20,{base:2.4});
    g(stone,0,5.1,14,4,5.2,2.2);g(dark,0,4.9,15.2,1.7,4,.2);both(s=>g(ledge,s*1.4,5,15.1,.6,4.8,.5));
    const [a,b]=at({x,z,yaw:i*pi/2},0,14);k.shape(ratna,ledge,a,7.6,b,3.4,2.8,2,i*pi/2);
    range(k.detail?6:2,j=>{const n=k.detail?6:2;g(ledge,0,(j+.5)*2.4/n,17.8-(j+.5)*2.4/n,3,2.4/n+.05,1.6);});
  });
  // Eight apit temples; the eastern pair stands complete.
  for(const [u,v] of [[12,53],[-12,53],[12,-53],[-12,-53],[57,11],[57,-11],[-57,11],[-57,-11]]){
    const full=v===53;cross(k,stone,x+u,0,v,9,1.2);
    if(full)shrine(x+u,v,6,6.4,13.5,{base:1.2,n:3});else{cross(k,stone,x+u,1.2,v,5.4,2.4+chance(u,v)*2);k.box(ledge,x+u+.8,4,v-.5,3,1.4,2.6);}
  }
  for(const [r,a,b,n,m] of [[0,25.5,26,8,8],[1,39.3,39.2,12,12],[2,73.8,68,22,20],[3,80.8,75,24,22]]){
    const put=(u,v,i,s)=>{
      const q=chance(i+r*30,s),g=x+u,y=1.6+q*(r<2?3:1.8);
      if(!k.detail){if(r!==2)plinth(k,q>.5?stone:deep,g-(r>2&&s>3?(s-4)*3.5:0),v-(r>2&&s<4?s*3.5:0),r>2&&s>3?12.4:5.4,y,r>2&&s<4?12.2:5.2);return;}
      k.box(stone,g,.5,v,5.8,1,5.6);k.box(q>.5?stone:deep,g,1+y/2,v,4.4,y,4.2);
      if(r<2&&q>.52||q>.93){k.box(ledge,g,1.2+y,v,5,.45,4.8);k.box(stone,g,2.1+y,v,3.4,1.5,3.2);k.shape(bell,ledge,g,2.8+y,v,2.1,3.2,2.1);}
      else if(q>.35)k.box(ledge,g-.6,1.3+y,v+.4,2.4,.8,2.2);
    };
    range(n,i=>both(s=>put((i/(n-1)*2-1)*a-(r>1&&s>0&&i===n/2-1?1.5:0)-(r>1&&s>0?1:0),s*b,i,s)));range(m-2,i=>both(s=>{const v=((i+1)/(m-1)*2-1)*b;(r<2||s<0||Math.abs(v-42.4)>3.4)&&put(s*a,v,i,s+4);}));
  }
  // Kneeling guardians at the eastern way.
  both(s=>{const g=x+s*4;k.box(ledge,g,.5,84,2,1,2);k.shape(rock,stone,g,1.9,84,1.8,2.2,1.9);k.shape(rock,stone,g,3.3,84.1,1.1,1.2,1.1);});
}

// Ratu Boko: two gates one behind the other, with three and five doorways.
function boko(k){
  const {box}=k,pale=0x8d8576,moss=0x6f8f4a;
  box(0x9b937f,0,1.1,3.6,16,2.2,20.4);box(moss,-19,0,3.4,22,4,20);box(moss,19,0,3.4,22,4,20);
  both(s=>{box(pale,s*19,.85,13.8,22,3.7,.9);box(pale,s*19,2.1,-6.8,22,4.2,.9);box(moss,s*19,1.75,-11,22,3.5,8);});
  box(0x9b937f,0,1.9,-10.8,16,3.8,8.4);
  const door=(x,z,y,w,h,roofed,d=3)=>{
    both(s=>box(stone,x+s*(w/2+.45),y+h/2,z,.9,h,d));box(ledge,x,y+h+.3,z,w+2.4,.6,d+.5);
    box(pale,x,y+.1,z,w+2.2,.2,d+.4);
    if(roofed){const t=w+1.9;for(const [i,s] of [[0,1],[1,.78],[2,.56],[3,.32]])box(i%2?ledge:stone,x,y+h+.6+i*h*.13+h*.065,z,t*s,h*.13,d*s);k.shape(ratna,ledge,x,y+h*1.1+.6,z,t*.3,h*.34,t*.3);}
  };
  // Outer gate, seen first from the west.
  door(0,9.4,2.2,1.9,4,true);both(s=>door(s*4.3,9.4,2.2,1.4,3.3,true,2.6));
  // Inner gate: the middle doorway has lost its roof.
  door(0,-8.6,3.8,2.7,4.9,false,3.2);both(s=>{door(s*4.5,-8.6,3.8,1.5,3.5,true);door(s*7.6,-8.6,3.8,.95,2.4,true,2.2);});
  const flight=(x,z,w,y0,y1,l)=>{const n=k.detail?9:3,h=y1-y0;range(n,i=>box(ledge,x,y0+h*(i+.5)/n-h/n*.02,z+l*(1-(i+.5)/n),w,h/n+.04,l/n));if(k.detail)range(n,i=>i&&box(deep,x,y0+h*i/n/2,z+l*(1-(i+.5)/n),w,h*i/n,l/n-.04));both(s=>{box(pale,x+s*(w/2+.4),y0+h*.35,z+l*.55,.7,h*.7,l*.9);box(pale,x+s*(w/2+.4),y0+h*.75,z+l*.2,.7,h*.6,l*.4);});};
  flight(0,14,4.4,0,2.2,5);both(s=>flight(s*5.6,13.8,2,0,2.2,4));
  flight(0,-6.5,4,2.2,3.8,3.6);both(s=>flight(s*5,-6.5,1.8,2.2,3.8,3));
  box(0xb3ab98,0,.08,22.5,4.6,.16,7);
  if(k.detail)for(const [x,z] of [[-25,4],[25,0],[-22,-11],[24,-11]])k.tree(x,z,8);
}

const flat=(k,a,b,w,y,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*w/2,z=(b[0]-a[0])/l*w/2;facet(k,c,[[a[0]+x,y,a[1]+z],[b[0]+x,y,b[1]+z],[b[0]-x,y,b[1]-z],[a[0]-x,y,a[1]-z]]);};
// Yogyakarta International Airport: cushioned roofs after the kawung batik,
// a glazed canopy above the drive, five fixed bridges and the runway.
function airport(k,p){
  const {box}=k,roof=0xefe6cf,cloud=0xf7f0de,pave=0xb9b4a8;
  facet(k,pave,[[-634,.5,-267],[-635,.5,-110],[600,.5,-110],[601,.5,-268]]);
  const taxi=[[[-100,-268],[-1,-315],[0,-473]],[[-190,-268],[-853,-321],[-852,-467],[-1592,-463],[-1640,-500],[-1645,-640]],[[600,-268],[720,-477]],[[-852,-476],[1496,-483],[1640,-489],[1655,-540],[1560,-650]],[[592,-478],[623,-540],[463,-636],[319,-662]],[[-688,-476],[-725,-540],[-559,-629],[-414,-657]]];
  for(const path of taxi)range(path.length-1,i=>{flat(k,path[i],path[i+1],24,.45,0x8c8a83);flat(k,path[i],path[i+1],.9,.62,0xe2b93b);});
  const r=on(k,p,'yiaRunway');
  flat(r,[-1628,0],[1628,0],46,.6,0x55595b);
  both(s=>{flat(r,[-1625,s*21.5],[1625,s*21.5],.9,.76,white);range(8,i=>flat(r,[s*1618,-18+i*5.1],[s*1588,-18+i*5.1],2.4,.78,white));for(const v of [-9,9])flat(r,[s*1330,v],[s*1270,v],7,.78,white);});
  range(k.detail?52:0,i=>flat(r,[-1540+i*60,0],[-1510+i*60,0],.9,.78,white));
  if(k.detail)range(54,i=>both(s=>r.box(0xffe2a0,(i/53-.5)*3250,.9,s*24,.7,.7,.7)));
  // Gate hall along the apron, then the main hall.
  const glazed=(x,z,w,d,h)=>{box(0xe6e0d0,x,h/2,z,w,h,d);for(const [u,v,l,yaw] of [[x,z+d/2,w,0],[x,z-d/2,w,pi],[x+w/2,z,d,pi/2],[x-w/2,z,d,-pi/2]]){
    const g=k.frame(u,v,yaw),n=Math.round(l/(k.detail?12:40));g(0x4f7480,0,h*.56,.2,l-2,h*.62,.3);range(n+1,i=>g(cloud,(i/n-.5)*(l-1),h*.52,.45,.9,h*.98,.8));g(0x9aa7a6,0,h*.42,.5,l,.5,.7);}};
  glazed(0,-71.5,458,70,13);box(roof,0,13.9,-71.5,466,1.8,75);
  glazed(-14.6,58,188,184,17);box(roof,-14.6,18,58,194,2,187);
  const pads=(x,z,w,d,n,m,y,rise,c)=>range(n,i=>range(m,j=>{const u=x+((i+.5)/n-.5)*w,v=z+((j+.5)/m-.5)*d;k.shape(onion.pad,c,u,y,v,w/n*1.08,rise*2,d/m*1.08);}));
  const f=k.detail?1:.3;
  pads(-14.6,58,190,182,10*f,10*f,18.7,2.6,cloud);
  if(k.detail){pads(0,-71.5,456,68,22,3,14.5,1.4,cloud);for(const [u,v] of [[-60,100],[25,100],[-15,60],[-60,20],[30,20],[-14,110]])box(0x7a8d92,u,21,v,7,1.6,7);}
  for(const u of [-179,-88.7,1.4,92.4,182.6]){
    box(0xd9dcda,u,7.9,-128,17,5.6,38);box(0x6f8b93,u,8.2,-128,17.3,2.6,37);
    for(const z of [-113,-143])box(0x8f9597,u,2.6,z,3,5.2,2);
    for(const s of [-1,1])k.beam(0xc9cdca,[u+s*3,7.4,-147],[u+s*3-(s<0?34:8),5.4,s<0?-150:-178],1.7);
  }
  // Kawung canopy on tree columns; the columns keep clear of the three drives.
  const c=on(k,p,'yiaKanopi'),steel=0xd8d2c2;
  c.box(steel,0,18.6,47,214,1.6,1.2);c.box(steel,0,18.6,-47,214,1.6,1.2);both(s=>c.box(steel,s*106.6,18.6,0,1.2,1.6,94));
  if(!k.detail)c.box(0x9fc0c6,0,18.8,0,212,.6,93);
  const n=k.detail?12:8,m=k.detail?5:3,cw=213/n,cd=93/m;
  range(n,i=>range(m,j=>{const u=((i+.5)/n-.5)*213,v=((j+.5)/m-.5)*93;
    if(k.detail)c.shape(octagon,0x9fc0c6,u,19,v,cw*.99,.5,cd*.99);c.shape(onion.pad,0xc3d6d6,u,19.2,v,cw*.86,5,cd*.86);
    if(k.detail){c.box(steel,u+cw/2,18.6,v,1.5,1.3,cd);c.box(steel,u,18.6,v+cd/2,cw,1.3,1.5);}}));
  range(k.detail?7:4,i=>{const q=k.detail?6:3,u=(i/q-.5)*188;for(const v of [-37,6.5,41]){c.shape(drum,steel,u,5,v,1.7,10,1.7);if(k.detail)for(const a of [[-7,-5],[7,-5],[-7,5],[7,5]])c.beam(steel,[u,9.5,v],[u+a[0],18,v+Math.max(-1e3,Math.min(47-v,a[1]))],.55);}});
  sign(c,wall(0,47.7,0,200),'YOGYAKARTA INTERNATIONAL AIRPORT',19.6,3,'#8a5a22',.2);
}

// Solo Balapan: a tiered louvred roof over the hall of 1927, a tiled porch.
function balapan(k,p){
  const {box}=k,louvre=0x3b464b,pale=0xdedfda;
  box(0xe9e6dc,-13,2.4,-8.5,30,4.8,14);hipped(k,-13,-8.6,30,15,4.8,2.4,0xa0523b,{over:.6});row(k,wall(-13,-1.5,0,28),7,.5,2.6,3.2,{color:glass,trim:white});
  box(0xe9e6dc,12.6,2.9,-3.6,26,5.8,23);row(k,wall(12.6,7.9,0,26),7,.4,2.8,3.9,{color:0x4a4038,trim:0xc9beab});
  box(pale,8,5.6,2.4,36,.9,12.4);box(0x8d8f8c,8,6.1,2.4,36.4,.16,12.8);
  // Three open tiers of slats, then a hip with a tall finial.
  range(3,i=>{const w=25-i*2.2;box(0xcfcabd,12.6,6.5+i*1.35,-3.6,w-2,1.3,w-4);hipped(k,12.6,-3.6,w,w-2,6.8+i*1.35,.75,louvre,{over:.6,cut:.12,eave:0xa7adab});});
  hipped(k,12.6,-3.6,19.6,17.6,10.9,4,0x6d7466,{over:.8});hipped(k,12.6,-3.6,2.6,2,14.6,1.1,0x6d7466,{over:.4});box(gold,12.6,17,-3.6,.12,3,.12);
  // Drop-off porch shaped as a small pendopo.
  both(s=>range(2,i=>{box(0x9ba39f,13.2+s*3.9,1.1,10.4+i*5.2,.9,2.2,.9);box(white,13.2+s*3.9,2.9,10.4+i*5.2,.7,1.8,.7);}));
  box(white,13.2,4.1,12.7,9.6,.8,8.4);hipped(k,13.2,12.7,8.4,7.2,4.6,2.6,0xb4553d,{over:.7});k.shape(ratna,0xb4553d,13.2,7,12.7,.7,.9,.7);
  kai(k,14.2,17,5.45,'Solobalapan',1.1,'#eef1f4',3.1);
  sign(k,wall(-2,8.1,0,20),'STASIUN SOLO BALAPAN',5.6,.55,'#24457c',.6);
  const a=on(k,p,'balapanPeron'),zinc=0xe4e6e3;
  canopy(a,17,-125,125,4.4,6,zinc,1.6);canopy(a,12.3,-125,125,3.2,5.9,0xc7ccca,1.6);canopy(a,6.1,-124,120,8,6.6,zinc,1.8);canopy(a,.1,-124,120,3.2,5.8,0xc7ccca,1.8);
  canopy(a,-6.6,-30,120,4.6,6,zinc,.3);
  a.box(0xe9e6dc,64,2.5,-14.4,108,5,8);pitched(a,64,-14.4,112,10.4,5,2,0x9a5640);row(a,wall(64,-10.4,0,104),k.detail?20:9,.4,2,3.2,{color:glass,trim:white});
}

// Keraton Surakarta: blue Kori Kamandungan, the tower Panggung Sangga Buwana
// and the halls around the Sasana Sewaka.
function kratonSolo(k,p){
  const {box}=k,pale=0x7cc3dc,grey=0x6f6d6a;
  both(s=>{const x=s>0?27.8:-25.2,w=s>0?30:37;box(white,x,2.1,0,w,4.2,9);pitched(k,x,0,w+1,12,4.2,3.4,grey);row(k,wall(x,4.5,0,w),k.detail?9:5,.4,1.7,2.9,{color:blue,trim:white});});
  box(white,3.6,2.8,-5,17,5.6,13);hipped(k,3.6,-3,18,17,5.4,4,grey,{over:.6});
  // Open porch: scalloped arches under a carved crest with two dragons.
  const zf=12.2;
  box(pale,3.6,5.4,8.4,19,.7,8);box(blue,3.6,5.9,zf,19.6,.5,.7);pitched(k,3.6,8,18.6,8.6,5.8,1.2,grey);
  range(4,i=>{const x=-5.4+i*6;box(blue,x,2.6,zf-.2,.4,5.2,.4);box(white,x,.3,zf-.2,.9,.6,.9);if(i<3&&k.detail)both(s=>{k.beam(blue,[x+3-s*2.8,3.7,zf-.2],[x+3-s*1.5,4.9,zf-.2],.16);k.beam(pale,[x+3-s*1.6,4.9,zf-.2],[x+3,4.6,zf-.2],.14);});});
  row(k,wall(3.6,1.6,0,17),4,.3,2.6,3.9,{color:0xd9d59a,trim:blue});
  const crest=u=>u>7.6?1.5:u>3.6?.55+.5*Math.cos((u-3.6)*1.2):1.2+1.5*(1-u/3.6);
  range(16,i=>{const a=-9.6+i*1.2,b=a+1.2,y=6.1;for(const s of [1,-1])facet(k,i%2?pale:blue,[[3.6+a,y,zf+s*.2],[3.6+b,y,zf+s*.2],[3.6+b,y+crest(Math.abs(b)),zf+s*.2],[3.6+a,y+crest(Math.abs(a)),zf+s*.2]],[0,0,s]);
    if(k.detail){k.shape(ratna,i%3?blue:white,3.6+a+.6,y+crest(Math.abs(a+.6))-.1,zf,.6,.7,.4);k.shape(rock,white,3.6+a+.6,y+.45,zf+.22,.5,.4,.2);}});
  box(dark,3.6,7.2,zf+.3,.9,1,.2);both(s=>k.shape(rock,white,3.6+s*8.4,1.4,zf+.7,1,1.8,1));
  // Octagonal tower of four storeys.
  const t=on(k,p,'sanggaBuwana');
  for(const [y,h,w] of [[0,7.5,12.6],[7.5,6.5,12.2],[14.6,5.6,9.4]])t.shape(octagon,white,0,y+h/2,0,w,h,w);
  for(const [y,w] of [[7.3,13],[13.9,13.2]])t.shape(octagon,0xd9d5ca,0,y,0,w,.5,w);
  if(k.detail)range(8,i=>{const a=i*pi/4+pi/8,[u,v]=[Math.sin(a)*5.85,Math.cos(a)*5.85];range(12,j=>t.frame(u,v,a)(0xdedacf,0,.8+j*1.1,.1,1.1,.55,.7));});
  range(8,i=>{const a=i*pi/4,f=r=>wall(Math.sin(a)*r,Math.cos(a)*r,a,4);for(const [y,r] of [[2,5.75],[9,5.6]])if(i%2===0)row(t,f(r),1,y,1.4,2.8,{color:0x5d8aa6,trim:white,geo:round});row(t,f(4.3),1,15.4,1.4,3,{color:0x5d8aa6,trim:white});
    const g=t.frame(Math.sin(a)*6.4,Math.cos(a)*6.4,a);g(blue,0,15.3,0,5.3,.12,.12);g(blue,0,14.7,0,5.3,.1,.1);if(k.detail)range(6,j=>g(blue,(j-2.5)*.9,14.75,0,.08,1.1,.08));
    const b=a+pi/8;t.beam(blue,[Math.sin(b)*6.9,14.2,Math.cos(b)*6.9],[Math.sin(b)*6.9,20.2,Math.cos(b)*6.9],.13);});
  t.shape(octagon,0xc9d6da,0,14.25,0,14,.3,14);
  const roofRing=(y0,y1,a,b,c)=>range(8,i=>{const e=(i*2-1)*pi/8,f=e+pi/4,q=(r,g,y)=>[Math.sin(g)*r,y,Math.cos(g)*r];facet(t,c,[q(a,e,y0),q(a,f,y0),q(b,f,y1),q(b,e,y1)],[Math.sin(e+pi/8),1,Math.cos(e+pi/8)]);});
  t.shape(octagon,pale,0,20.2,0,14.6,.3,14.6);roofRing(20.3,21.6,7.6,4.6,grey);
  t.shape(octagon,white,0,22.1,0,7.6,1.6,7.6);range(8,i=>row(t,wall(Math.sin(i*pi/4)*3.5,Math.cos(i*pi/4)*3.5,i*pi/4,2),1,21.8,1,.9,{color:0x5d8aa6}));
  roofRing(22.8,27.2,4.7,.35,0x4c4a4b);k.detail&&range(8,i=>{const b=i*pi/4+pi/8;t.beam(0x8f999c,[Math.sin(b)*4.6,23,Math.cos(b)*4.6],[Math.sin(b)*.4,27.2,Math.cos(b)*.4],.1);});
  t.shape(ratna,gold,0,27.1,0,1,1.3,1);t.box(dark,0,28.9,0,.12,1.6,.12);t.shape(rock,gold,.15,29.8,0,1.5,.7,.3);
  // Inner palace, roof by roof from the satellite image.
  const s=on(k,p,'sewakaSolo'),origin={x:plans.sewakaSolo[0],z:plans.sewakaSolo[1],angle:plans.sewakaSolo[2]};
  const place=(x,z)=>{const q=spot(origin,x,z,0);return [q.x,q.z];};
  joglo(s,...place(441873,154428),36,31,5,6.2,0x5f6468,{skirt:.42,low:1.6,post:blue,rim:pale});
  for(const [x,z,w,d,y,r,c] of [[441849,154421,31,13,5,3,0xb5674f],[441814,154413,27,33,6,7,0x7a7469],[441827.6,154431,28,20,5,4.4,0x6f6b64],[441835,154391,13,19,4.6,2.6,0x8b8578],[441809,154388,15,19,4.6,3.2,0x7a7469],[441827.6,154465,33,10,4.4,2.6,0xb5674f],[441806,154433,18,17,4.8,4,0x6f6b64]])hall(s,...place(x,z),w,d,y,r,white,c);
  joglo(s,...place(441855.6,154464),38,22,4.8,4.4,0x8fa3a4,{skirt:.45,low:1.4,post:blue,rim:pale});
}

// Pura Mangkunegaran: the largest pendopo of Java behind its gilded porch.
function mangku(k,p){
  const {box}=k,shingle=0x6d6963,metal=0xd9dcd8,teal=0x3f6f63;
  box(0x8f887b,0,.5,0,60,1,49);
  // Zinc verandah, broad hip, steep crown.
  hipped(k,0,0,62,50.5,4.6,.7,metal,{over:.4,cut:.18,eave:teal});
  hipped(k,0,-1,53,42,5.6,3.6,shingle,{over:.3,cut:.52,eave:teal});hipped(k,0,-1,30.2,18.8,9.4,4.3,shingle,{over:.3,cut:.78,eave:shingle});
  box(shingle,0,13.9,-1,15.6,.6,2.8);hipped(k,0,-1,14.6,3.4,14,1,shingle,{over:.3});k.beam(dark,[0,15,-1],[0,17,-1],.06);
  for(const [w,d,s] of [[60,48.4,k.detail?5:15],[42,31,k.detail?6:16],[14,10,7]]){
    const n=Math.round(w/s),m=Math.round(d/s),c=w<20?0x8a5a35:teal,h=w<20?9:w<50?6.4:4.6;
    range(n+1,i=>both(e=>{const x=(i/n-.5)*w;k.box(c,x,h/2,e*d/2-(w<50?1:0),.3,h,.3);if(k.detail&&w>50)k.box(gold,x,1.4,e*d/2,.55,.7,.55);}));
    range(m-1,i=>both(e=>k.box(c,e*w/2,h/2,((i+1)/m-.5)*d-(w<50?1:0),.3,h,.3)));
  }
  // Gilded gable of the porch.
  box(0xb98f35,0,4.7,27.5,14.4,.8,5.4);gableFront(k,0,30,14.6,5.1,2.5,gold,.4);pitched(k,0,27.4,5.6,14.6,5.1,2.4,shingle,pi/2);both(s=>{for(const v of [25.4,29.6])k.box(gold,s*6.5,2.3,v,.4,4.6,.4);k.beam(0xf0cf6c,[s*7.3,5.2,30.3],[0,7.7,30.3],.18);k.shape(ratna,0xf0cf6c,s*2,5.6,30.3,1.5,1.1,.5);});k.shape(ratna,0xf0cf6c,0,5.6,30.3,1.8,2.2,.5);
  const j=(id,x,z,w,d,y,r,c=shingle,o={})=>joglo(on(k,p,id),x,z,w,d,y,r,c,{skirt:.3,low:1.2,walls:0xeceade,...o});
  j('mangkuPringgitan',0,0,25,14.6,5.4,4.4,0x7a766d,{walls:0,post:teal});j('mangkuKiri',1,1,21,14,5,3);j('mangkuKanan',-1.4,.6,21,14,5,3);j('mangkuDalem',0,-1,41,28,6,8.4,0x8b857a,{skirt:.24});
  // Round lawns and the lobed fountain.
  const t=on(k,p,'mangkuTaman');
  t.box(0xd9d5ca,0,.1,0,66,.2,23);both(s=>{t.box(0x6fa03f,s*20.5,.25,0,22,.2,20);t.shape(drum,0x6fa03f,s*31,.25,0,4,.2,20);});
  range(8,i=>{const a=i*pi/4;t.shape(drum,white,Math.sin(a)*3.6,.6,Math.cos(a)*3.6,5,.9,5);});t.m.shape(drum,0x3b7a6a,0,1.1,0,10,.2,10,0,true);t.shape(bell,gold,0,1.1,0,1.2,3,1.2);
}

// Masjid Raya Sheikh Zayed, a small sister of the Grand Mosque in Abu Dhabi.
function zayed(k){
  const {box}=k,pure=0xf8f7f3,marble=0xd9d8d2,pool=0x1f3f73,d=k.detail,D=d?drum:octagon;
  const dome=(x,z,r,y,o={})=>{
    const h=o.drum??r*.9,c=o.color??marble,n=r>4?12:4;
    if(!d&&r<2.2)return;
    k.shape(D,pure,x,y+h/2,z,r*1.88,h,r*1.88);if(d)k.shape(D,pure,x,y+h,z,r*2.1,r*.12,r*2.1);
    if(d)range(n,i=>{const a=i/n*tau,f=wall(x+Math.sin(a)*r*.93,z+Math.cos(a)*r*.93,a,1);row(k,f,1,y+h*.15,r*2.7/n,h*.68,{color:r>4?0x8a7f5a:0xb9b9b4,out:0,depth:.2});});
    k.shape(onion[d?r<2.6?1:2:0],c,x,y+h,z,r*2,r*1.95,r*2);
    if(d||r>6)k.shape(ratna,gold,x,y+h+r*1.88,z,r*.2+.1,r*.36+.3,r*.2+.1);
  };
  const crown=(x,z,w,l,y)=>{box(pure,x,y+.35,z,w,.7,l);if(d&&w<40)for(const [u,v,q,t] of [[x,z+l/2,w,0],[x,z-l/2,w,1],[x+w/2,z,l,2],[x-w/2,z,l,3]]){const n=Math.round(q/3.4),g=k.frame(u,v,t>1?pi/2:0);range(n,i=>g(pure,(i+.5)*q/n-q/2,y+1,0,1.1,.9,.3));}};
  const doors=(x,z,yaw,w,n,y,a,h)=>row(k,wall(x,z,yaw,w),n,y,a,h,{color:0x6f5a2c,trim:0xece9df,geo:round});
  const jewels=(x,z,yaw,n,m,y,s=1)=>{if(d){const g=k.frame(x,z,yaw);range(n,i=>range(m,j=>(i+j)%2||g(0xb98a4a,(i-(n-1)/2)*s,y+j*s,.05,.42*s,.42*s,.16)));}};
  // Reflecting pools at the foot of both arcades.
  both(s=>{k.m.shape(cube,pool,s*34.4,.15,11,3,.3,66,0,true);box(0xe9e5da,s*30.4,.2,11.5,5,.4,68);});
  box(0xeae6dc,0,.2,24,50,.4,44);
  // Prayer hall with the main dome and two side domes on square blocks.
  box(pure,0,7,-24,46,14,54);crown(0,-24,46,54,14);box(pure,0,6,-55,21,12,7);
  both(s=>{row(k,wall(s*23,-24,s*pi/2,50),k.detail?8:3,8.6,1.8,3.2,{color:0xc0a253,trim:pure,geo:round});});
  box(pure,0,16.5,-28.8,22,5,22);range(d?4:0,i=>{const [x,z]=at({x:0,z:-28.8,yaw:i*pi/2+pi/4},0,12.6);dome(x,z,1.7,17.5,{drum:2.2});});
  range(8,i=>{const [x,z]=at({x:0,z:-28.8,yaw:i*pi/4+pi/8},0,9.4);d&&dome(x,z,1.05,19,{drum:1.6});});
  dome(0,-28.8,8.4,19,{drum:5.6});
  both(s=>{
    const x=s*29.4,z=-29.5;box(pure,x,7.2,z,17.5,14.4,18);crown(x,z,17.5,18,14.4);box(pure,x,16.5,z,13,4.2,13);k.shape(octagon,pure,x,19.4,z,12.6,2.6,12.6);
    range(4,i=>{const [a,b]=at({x,z,yaw:i*pi/2+pi/4},0,8);dome(a,b,1.15,16.4,{drum:1.6});});
    dome(x,z,5,20.6,{drum:3});dome(s*30.6,-46.8,2.4,8.5,{drum:2});box(pure,s*29.6,4.2,-46.8,9,8.6,9);
    if(d)doors(x+s*8.75,z,s*pi/2,12,3,.8,2,4.6);jewels(x+s*8.8,z,s*pi/2,11,3,7.6);
    // Arcade: twin columns with gilded capitals under round arches.
    box(pure,s*29.4,3.6,13,9.4,7.2,67);box(pure,s*31,8,13,8,1.6,67);crown(s*29.4,13,9.8,67,8.4);
    range(6,i=>dome(s*30,-15.5+i*11.8,2.25,8.8,{drum:2,color:pure}));
    row(k,wall(s*34.15,13,s*pi/2,66),k.detail?20:6,.7,2.2,4.9,{color:0x8e8c86,geo:round});if(d)row(k,wall(s*24.7,24,-s*pi/2,40),k.detail?12:6,.6,2,4.9,{color:0x8e8c86,geo:round});
    if(d)range(23,i=>{const g=k.frame(s*34.6,-20+i*3,0);g(pure,0,2.4,0,.55,4,.55);g(gold,0,4.4,0,.72,.7,.72);});
    // Corner halls on the entrance side.
    box(pure,s*29,7,53.2,15,14,15);crown(s*29,53.2,15,15,14);
    for(const [a,b,yaw] of [[s*29,60.7,0],[s*36.5,53.2,s*pi/2]]){if(d)doors(a,b,yaw,9,3,.8,1.9,3.8);doors(a,b,yaw,9,3,7.6,1.7,3.6);both(e=>{const [u,v]=at({x:a,z:b,yaw},e*5.8,0);jewels(u,v,yaw,3,8,4,.8);});}
    box(pure,s*15.6,3.6,52,12,7.2,9);crown(s*15.6,52,12,9,7.2);dome(s*14.6,52,2.4,7.9,{drum:2.2,color:pure});row(k,wall(s*15.6,56.6,0,11),3,.7,2.2,4.8,{color:0x8e8c86,geo:round});
    dome(s*14.4,5.5,2.1,6.5,{color:pure});box(pure,s*14.4,3.2,4.5,12,6.4,7);
  });
  // Portal of the hall and the entrance pavilion.
  box(pure,0,5.6,6.5,15,11.2,13);crown(0,6.5,15,13,11.2);dome(0,9.4,5,11.9,{drum:3.2});doors(0,13,0,13,3,.8,2.4,6.2);
  box(pure,0,6,52.4,19.5,12,17.4);crown(0,52.4,19.5,17.4,12);dome(0,53.6,4.4,12.7,{drum:2.8,color:pure});both(s=>both(e=>dome(s*7.4,53.6+e*6.2,1.1,12.7,{drum:1.3,color:pure})));
  for(const [z,yaw] of [[61.1,0],[43.7,pi]]){doors(0,z,yaw,15,3,.6,2.6,6);jewels(0,z,yaw,15,4,8.2,.85);}
  // Four minarets: square, octagon, fluted shaft, lantern and gold finial.
  for(const [x,z] of [[22.1,15.6],[22.1,47],[-22.3,15.6],[-22.3,47]]){
    box(pure,x,10.5,z,6.4,21,6.4);k.shape(octagon,pure,x,22.4,z,6.7,3,6.7);k.shape(octagon,pure,x,28.5,z,5.4,10,5.4);
    for(const [y,w] of [[33.4,8],[46.4,6],[57.2,4.2]]){if(!d&&y>50)continue;if(d)k.shape(octagon,marble,x,y-1,z,w*.82,1.2,w*.82);k.shape(octagon,pure,x,y,z,w,.6,w);if(d)range(8,i=>{const a=i*pi/4;k.frame(x+Math.sin(a)*w*.45,z+Math.cos(a)*w*.45,a)(0xc9a24a,0,y+1.1,0,w*.37,.14,.12);k.box(0xc9a24a,x+Math.sin(a+pi/8)*w*.48,y+.8,z+Math.cos(a+pi/8)*w*.48,.12,1.2,.12);});}
    k.shape(octagon,pure,x,39.8,z,4.2,12.6,4.2);k.shape(drum,pure,x,51.8,z,3.1,10.4,3.1);k.shape(octagon,pure,x,59,z,1.9,3.4,1.9);
    if(d)range(4,i=>{const a=i*pi/2;for(const y of [9,15.4])row(k,wall(x+Math.sin(a)*3.2,z+Math.cos(a)*3.2,a,4),1,y,1.2,2.6,{color:0x70644a,trim:marble,geo:round});});
    if(d)k.shape(rock,gold,x,61.6,z,1.7,2,1.7);k.shape(ratna,gold,x,62.4,z,.8,3.6,.8);
  }
}

// Candi Sukuh: a truncated pyramid with a steep stair, three low terraces west of it.
function sukuh(k){
  const {box}=k,red=0x80695a,pale=0x9a8271,shade=0x64534a,lawn=0x7fa04c;
  // Three terraces that climb east; heights count from the court of the shrine.
  const second=-7.4,first=-11.9,low=raised(k,first),middle=raised(k,second);
  const ax=-4.7,gx=-12.4;
  for(const [z,l,w,y] of [[-26,68,46,.5],[-29,56,44,1]]){box(lawn,1,y-.25,z,w,.5,l);for(const [x,v,a,b] of [[1,z+l/2,w,.8],[1-w/2,z,.8,l],[1+w/2,z,.8,l]])box(red,x,y-.15,v,a,.9,b);}
  box(red,ax,.62,-19.5,4,1,17);
  // The two lower terraces with their walls, and the stairs between them.
  for(const [z,l,w,y] of [[8.5,29,46,second],[44,36,46,first]]){
    box(lawn,1,y-3.6,z,w,7.6,l);
    for(const s of [-1,1])box(red,1+s*w/2,y-3.4,z,.9,8.2,l);
    box(red,1,y-3.4,z+l/2,w,8.2,.9);
  }
  const climb=(x,z0,z1,y0,y1,w)=>{const n=k.detail?14:5,run=(z0-z1)/n,h=y1-y0;range(n,i=>box(ledge,x,(y0+y0+h*(i+1)/n)/2-.5,z0-run*(i+.5),w,h*(i+1)/n+1,run+.02));both(s=>facet(k,pale,[[x+s*(w/2+.1),y0+.3,z0],[x+s*(w/2+.9),y0+.3,z0],[x+s*(w/2+.9),y1+.5,z1],[x+s*(w/2+.1),y1+.5,z1]]));};
  for(const [z,y,h,x] of [[-6,1,-second,ax],[23,second+.2,second-first,-8]]){
    both(s=>{const a=s<0?-22:x+2,b=s<0?x-2:24;range(k.detail?4:2,i=>box(i%2?red:shade,(a+b)/2,y-h*(i+.5)/(k.detail?4:2)-.2,z+.2+i*.5,b-a,h/(k.detail?4:2)+.05,1.2));});
  }
  climb(ax,8,-6,second+.2,1,3.4);climb(-8,34,23,first+.2,second+.2,3.2);
  k.frame(-10,41,Math.atan2(-3,14))(paving,0,first+.25,0,2.4,.14,14);
  k.frame(-6.4,15.5,Math.atan2(-3.3,15))(paving,0,second+.25,0,2.4,.14,15);
  // Great pyramid.
  const cz=-37.6,n=k.detail?11:4,h=6.2,y0=1;
  range(n,i=>{const t=i/n,s=16.2-7.4*t;box(i%2?red:shade,ax,y0+h*(i+.5)/n,cz,s,h/n+.02,s*.96);});
  box(pale,ax,y0+h+.25,cz,9.4,.5,9.2);box(red,ax,y0+h+.7,cz,8.8,.4,8.6);box(shade,ax,y0+h+1.1,cz,1,.6,1);
  // Stair cut between two sloping cheeks.
  range(k.detail?12:4,i=>{const m=k.detail?12:4,t=(i+.5)/m;box(dark,ax,y0+(h-.3)*t/2,cz+8.7-3.9*t-.1,1.5,(h-.3)*t,3.9/m);});
  both(s=>{const u=ax+s*1.45;for(const e of [-1,1])facet(k,pale,[[u+e*.6,y0,cz+9.3],[u+e*.6,y0,cz+4],[u+e*.6,y0+h+.3,cz+4],[u+e*.6,y0+h+.3,cz+4.9]],[e,0,0]);facet(k,pale,[[u-.6,y0,cz+9.3],[u+.6,y0,cz+9.3],[u+.6,y0+h+.3,cz+4.9],[u-.6,y0+h+.3,cz+4.9]],[0,.6,1]);facet(k,ledge,[[u-.6,y0+h+.3,cz+4.9],[u+.6,y0+h+.3,cz+4.9],[u+.6,y0+h+.3,cz+4],[u-.6,y0+h+.3,cz+4]]);});
  // Small shrine, relief slabs, obelisk and giant statues in front.
  box(red,ax-6.4,2,-25.5,3.6,2,4.6);box(pale,ax-6.4,3.7,-25.5,2.8,1.6,3.2);box(shade,ax-6.4,4.8,-25.5,2,.7,2.2);box(dark,ax-6.4,2.9,-23.15,.7,1.4,.2);
  box(red,ax+7,1.5,-25,5,1,7);k.shape(ratna,pale,ax+7.6,2,-26.4,1.8,3.8,1.2);box(pale,ax+6,3,-22.2,.7,2.2,.6);
  range(4,i=>{box(pale,ax-14.5-i%2*.4,2,-27+i*3.4,.5,2,2.6);box(pale,ax+13,2,-28+i*3.6,.5,2,2.6);});
  both(s=>{const u=ax+s*3.4;box(shade,u,1.3,-19,1.4,.6,1.4);k.shape(rock,red,u,2.6,-19,1.5,2.2,1.3);k.shape(rock,red,u,3.8,-18.9,1.1,1.1,1.1);box(red,u,2.3,-18.2,.4,1.6,.4);});
  range(3,i=>{k.shape(rock,shade,ax+(i-1)*2.1,1.5,-27.6,2.2,.9,1.9);k.shape(drum,pale,ax+(i-1)*2.1,1.95,-27.6,1.7,.24,1.7);});
  // Paduraksa gate on the first terrace, seen from the west.
  const gz=45;range(4,i=>both(s=>low.box(i%2?pale:red,gx+s*(2.3-i*.12),.6+i*1,gz,2.7-i*.42,1.02,4.4-i*.4)));
  low.box(shade,gx,4.4,gz,4,.8,3.2);range(3,i=>low.box(i%2?red:pale,gx,5.05+i*.5,gz,3.4-i*.8,.5,2.9-i*.5));low.box(dark,gx,2,gz,1.2,3.9,2.6);
  steps(low,wall(gx,gz+2.2,0,2),1.6,4,.8,0,.4);
  // Middle gate ruins and the green lawns.
  both(s=>{middle.box(red,-8+s*2.6,1.2,21,1.8,2.4,2.2);middle.box(pale,-8+s*2.6,2.6,21,1.2,.6,1.5);});
  if(k.detail)for(const [x,z,q] of [[-18,30,6.5],[-20,19,6],[19,-4,7],[20,-50,7],[-18,-54,7],[14,22,6],[8,40,6.5]])k.tree(x,z,q);
}

// Candi Cetho: terraces in line up the slope of Lawu, split gates and a cubic shrine.
function cetho(k){
  const {box}=k,mossy=0x6f6d66,pale=0x8f8b80,lawn=0x7fa04c,step=3.6;
  const levels=[[84,68],[68,46],[46,24],[24,-2],[-2,-22],[-22,-39],[-39,-57],[-57,-71],[-71,-96]];
  const top=v=>{const i=levels.findIndex(([a,b])=>v<=a&&v>=b);return i<0?0:(i+1)*step;};
  levels.forEach(([a,b],i)=>{
    const y=(i+1)*step,l=a-b,z=(a+b)/2;
    box(lawn,0,y-2.6,z,29,5.2,l);box(mossy,0,y-2.4,a,29.4,5.04,1);both(s=>box(mossy,s*14.5,y-2.4,z,.8,5.04,l));
    box(0xa39a87,0,y+.05,z,3,.12,l-1.2);
    // A stair in front of every wall, its lowest step on the terrace below.
    const n=k.detail?12:4,q=6/n;
    range(n,j=>box(pale,0,y-step+(step*(j+1)/n-.4)/2,a+6.4-q*(j+.5),2.8,step*(j+1)/n+.4,q+.02));
    both(s=>facet(k,mossy,[[s*1.5,y-step+.5,a+6.6],[s*2.3,y-step+.5,a+6.6],[s*2.3,y+.5,a+.4],[s*1.5,y+.5,a+.4]]));
    both(s=>facet(k,mossy,[[s*2.3,y-step-.4,a+6.6],[s*2.3,y-step+.5,a+6.6],[s*2.3,y+.5,a+.4],[s*2.3,y-step-.4,a+.4]],[s,0,0]));
  });
  // Split gate: each half is a stepped blade with a sheer inner face.
  const split=(v,h,g)=>both(s=>{const y=top(v-1),n=k.detail?8:4;box(mossy,s*(g+1.5),y+h*.06,v,3.2,h*.12,3);range(n,i=>{const t=i/n,w=2.7*(1-t)**.8+.3,q=h*.88/n;box(i%2?pale:mossy,s*(g+w/2),y+h*.12+q*(i+.5),v,w,q+.01,2.2*(1-t*.7));if(k.detail&&i<7)box(mossy,s*(g+w+.05),y+h*.12+q*(i+.95),v,.4,.5,.5);});});
  split(82.6,8.2,1.25);split(-23,4.2,1.1);split(-40.4,4.6,1.1);split(-58,4,1);split(-72,4,1);
  const pavilion=(x,z,w,d,h=3,r=3.4)=>{const y=top(z);box(pale,x,y+.4,z,w-.4,.8,d-.4);for(const a of [-1,1])for(const b of k.detail?[-1,0,1]:[-1,1])box(0x6a4630,x+a*(w/2-.9),y+.8+h/2,z+b*(d/2-.9),.24,h,.24);hipped(k,x,z,w,d,y+h+.8,.9,0x4d4a4a,{over:.5,cut:.3,eave:0x6a4630});hipped(k,x,z,w*.74,d*.76,y+h+1.7,r,0x4d4a4a,{over:.1,eave:0x6a4630});};
  both(s=>{pavilion(s*8.2,-28,7,7.4,2.8,2.8);pavilion(s*8.2,-46,7.8,10,3,3);pavilion(s*10,-62,4.6,5.6,2.6,2);pavilion(s*10,-74,4.4,4.2,2.6,1.8);pavilion(s*11,76,6,6,2.6,2.4);k.shape(rock,mossy,s*3.4,top(-19)+1,-19,1.3,2,1.3);k.shape(rock,mossy,s*3.4,top(-19)+2.1,-19,.9,.9,.9);});
  pavilion(-9,30,6.8,7);
  // Stone turtle, disc and triangle laid on the ground.
  const y=top(10);range(12,i=>{const a=i*pi/6;box(mossy,Math.sin(a)*3.2,y+.25,10+Math.cos(a)*3.2,1.7,.5,1.5);});k.shape(drum,pale,0,y+.3,10,4,.6,4);k.shape(rock,mossy,0,y+.4,14.6,1.8,.9,2.2);for(const a of [-1,1])for(const b of [-1,1])k.shape(rock,mossy,a*3.6,y+.3,10+b*3,2,.7,1.4);
  k.shape(wedge,pale,0,y+.35,17.6,3.4,.7,3.4,pi);
  // Main shrine: a truncated pyramid of two stages with a stair.
  const b=9*step;range(6,i=>box(i%2?pale:mossy,0,b+.4+i*.8,-87,12.8-i*.62,.82,12.4-i*.62));box(pale,0,b+5.1,-87,10,.5,9.6);range(3,i=>box(i%2?pale:mossy,0,b+5.7+i*.6,-87,5.6-i*.8,.62,5.4-i*.8));box(mossy,0,b+7.4,-87,1.6,1,1.6);
  range(6,i=>box(pale,0,b+(i+1)*.4,-80.2-i*.42+.9,2,(i+1)*.8,.44));both(s=>box(mossy,s*1.5,b+2,-80.2,.8,4,2.6));
  if(k.detail)for(const [x,z] of [[13,60],[-13,58],[-13,40],[12.5,36],[13,4],[-13,0],[12.8,-12],[-13,-90],[13,-90]]){const h=5.5;box(0x5a4632,x,top(z)+h*.2,z,.4,h*.4,.4);k.shape(cone,0x3f6e3c,x,top(z)+h*.62,z,2.6,h*.85,2.6);}
}

// The same kit, but `ground` too answers in the frame of the other plan.
function onGround(k,p,id){const [x,z,t]=plans[id],s=spot(p,x,z,t);return {...on(k,p,id),ground:(u,v)=>k.ground(...at(s,u,v))};}
// A straight strip from a to b: covered walks, bridges, walls.
const lane=(k,a,b,w,y,h,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]))(c,0,y,0,l,h,w);return l;};
// A block on a convex outline, u and v in pairs.
function block(k,list,y0,y1,top,side){
  const q=list.map(([u,v])=>[u,y1,v]),n=q.length,mu=list.reduce((s,p)=>s+p[0],0)/n,mv=list.reduce((s,p)=>s+p[1],0)/n;facet(k,top,q);
  range(n,i=>{const [a,b]=[list[i],list[(i+1)%n]],d=[b[1]-a[1],0,a[0]-b[0]],s=d[0]*(a[0]-mu)+d[2]*(a[1]-mv)<0?-1:1;facet(k,side,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],d.map(v=>v*s));});
}
const pond=(k,points,y,c=0x1d6b7c)=>{const m=k.m,n=m.next,[a,b,e]=points,up=(b[1]-a[1])*(e[0]-a[0])-(b[0]-a[0])*(e[1]-a[1])>0;m.c.setHex(c);for(const [u,v] of points)m.vertex(u,y,v,u,v,4);for(let i=2;i<points.length;i++)up?m.indices.push(n,n+i-1,n+i):m.indices.push(n,n+i,n+i-1);};
// Letters that lie on a slope, `tilt` back from upright.
const lay=(k,text,x,y,z,h,yaw,tilt,color)=>sign({...k,m:{group:{add(o){o.rotation.order='YXZ';o.rotation.x=-tilt;k.m.group.add(o);}}}},wall(x,z,yaw,1),text,y,h,color,0);

// Adi Soemarmo: a cross of red tiled roofs behind a gabled porch, a pier with
// two pyramids along the apron, white covered walks to the car park. +u is west.
function soemarmo(k,p){
  const {box}=k,roof=0xb24a2c,brown=0x93402f,pink=0xc0614a,pale=0xf0e8d6,grey=0x7a858c,walk=0xf2f3f0;
  const wing=(x,z,w,d,y,rise,c,o={})=>{box(pale,x,y/2,z,w-2,y,d-2);box(grey,x,.5,z,w-1.8,1,d-1.8);for(const [f,l] of [[wall(x,z+d/2-1,0),w],[wall(x,z-d/2+1,pi),w],[wall(x+w/2-1,z,pi/2),d],[wall(x-w/2+1,z,-pi/2),d]]){const n=Math.max(1,Math.round((l-4)/(k.detail?5:20)));row(k,{...f,len:l-3},n,1.3,(l-4)/n-1,y-3,{color:0x44626e});}hipped(k,x,z,w-2,d-2,y,rise,c,{over:1.4,...o});};
  // Flat roofs between the wings.
  for(const [x,z,w,d,h] of [[0,-24,150,36,5.6],[96,-26,58,30,5.6],[86,6,34,44,5.4],[-82,-17,34,8,4.4]]){box(pale,x,h/2,z,w,h,d);box(0xb9b5a8,x,h+.2,z,w+.6,.5,d+.6);}
  wing(41,-1,38,32,8,5.4,brown);wing(-36,-3,46,28,8,5.4,brown);
  // Main hall: a wide skirt around the steep joglo crown.
  wing(0,-1,44,36,8.6,4.6,roof,{cut:.5});box(pale,0,13.6,-1,23,1.6,15);hipped(k,0,-1,23,15,14.2,8.6,roof,{over:1.4});box(gold,0,23,-1,.3,1.2,.3);
  wing(92.6,-49.4,82,24,8.4,6,pink);if(k.detail)for(const u of [66,80,96,108])box(0x4a4b4a,u,11.6,-44,6,.5,3.4);
  wing(-1.4,-54,54,14,8,4,brown);for(const u of [40.5,-43]){wing(u,-54,29,28,9,4.4,roof,{cut:.42});hipped(k,u,-54,17.6,16.6,13.8,5.4,roof,{over:.6});}
  wing(87,-2,38,18,6.6,5,pink);wing(90,23,12,30,6.4,4.4,pink);wing(-83,-17,30,7,4.6,2,brown);
  // The small older cross in the east.
  wing(-126,-23,50,24,6,5.6,brown);wing(-126,-22,20,42,6,6.4,brown);
  // Porch: grey columns, a tiled skirt and a gable with a carved field.
  const z=27;
  for(const u of [-8,-3.4,3.4,8])for(const v of k.detail?[z-6,z+5]:[z+5]){box(grey,u,2.2,v,1.3,4.4,1.3);box(pale,u,5.6,v,1.1,2.6,1.1);both(s=>k.beam(pale,[u,5.4,v],[u+s*1.8,7.4,v],.16));}
  box(pale,0,6.4,z+5,17.4,2,.7);hipped(k,0,z,18,13,7.4,2.2,roof,{over:2,cut:.36,eave:brown});
  box(grey,0,9.9,z,16,1.4,11);facet(k,0xe8d3a0,[[-7.6,10.4,z+5.8],[7.6,10.4,z+5.8],[0,14.4,z+5.8]],[0,0,1]);
  pitched(k,0,z,15,19,10,5.2,roof,pi/2);both(s=>k.beam(0x7a3323,[s*9.6,10,z+7.6],[0,15.5,z+7.6],.3));
  if(k.detail){range(3,i=>k.shape(disc,0xd2b679,(i-1)*2.9,11.5+(i%2)*.8,z+5.9,1.8,1.8,.16));
    sign(k,wall(0,z+5.4,0),'BANDAR UDARA',6.95,.62,'#3a3a3a',.1);sign(k,wall(0,z+5.4,0),'ADI SOEMARMO',6.05,.95,'#3a3a3a',.1);}
  // Drop-off canopy and covered walks.
  for(const [x,w] of [[36,50],[-38.5,57]]){pitched(k,x,22,w,8,4.6,1,0xb8424a);range(Math.round(w/8),i=>box(grey,x-w/2+4+i*8,2.3,25,.35,4.6,.35));}
  for(const [a,b] of [[[69,50.8],[-67,52]],[[41.7,53],[42.4,27]],[[-41.4,54],[-40.8,27]],[[2,134],[2.7,96]],[[2.7,96],[.5,73]],[[.5,73],[0,34]],[[18,134],[-3,135.4]]]){
    const l=lane(k,a,b,5,4,.35,walk);lane(k,a,b,3,4.35,.4,walk);const n=Math.round(l/(k.detail?9:30));range(n+1,i=>{const t=i/n;box(0x9aa3a6,a[0]+(b[0]-a[0])*t,1.9,a[1]+(b[1]-a[1])*t,.3,3.8,.3);});}
  // Boarding bridges.
  for(const path of [[[44.7,-68],[44.3,-90],[19,-99]],[[-41.6,-68],[-41.8,-89],[-54,-95]],[[-60,-65],[-128,-65],[-128.6,-86],[-144,-86]],[[-128.6,-86],[-112,-96]],[[131.8,-62],[134,-95],[106,-98]],[[134,-98],[117,-115]]])range(path.length-1,i=>{const [a,b]=[path[i],path[i+1]];lane(k,a,b,3.4,6,3,0xd6d8d2);lane(k,a,b,3.6,6.3,1.1,0x5d7a86);box(0x8f9597,b[0],2.3,b[1],1.6,4.6,1.6);});
  // Apron, two taxiways and the runway 08/26.
  facet(k,0xbdb5a4,[[167.8,.4,-89.4],[167.9,.4,-230.6],[-495.3,.4,-230.6],[-494.7,.4,-89.7]]);
  for(const q of [[[70,-228],[73,-454],[87,-492]],[[-175,-228],[-179,-447],[-190,-492]]])range(2,i=>{flat(k,q[i],q[i+1],22,.45,0x77797a);flat(k,q[i],q[i+1],.8,.62,0xe2b93b);});
  flat(k,[160,-222],[-488,-222],.8,.6,0xe2b93b);
  const r=on(k,p,'landasanSoc');flat(r,[-1298,0],[1298,0],45,.6,0x55595b);
  both(s=>{flat(r,[-1296,s*21],[1296,s*21],.9,.78,white);range(8,i=>flat(r,[s*1290,-18+i*5.1],[s*1260,-18+i*5.1],2.4,.8,white));});range(k.detail?42:0,i=>flat(r,[-1230+i*60,0],[-1200+i*60,0],.9,.8,white));
}

// Tugu Kartasura: a flared pillar with Garuda above a ring of four fighters.
function kartasura(k){
  const {box,beam}=k,bronze=0x4a4038,skin=0x6a5a48;
  range(20,i=>{const a=i*pi/10;box(i%2?0x2b2b2b:0xf2f0ea,Math.sin(a)*4.7,.25,Math.cos(a)*4.7,1.46,.5,.55,a);});
  k.shape(drum,0xe6d8b4,0,.55,0,8.6,1.1,8.6);k.shape(drum,0x58783c,0,1.1,0,8,.3,8);
  range(k.detail?26:10,i=>{const n=k.detail?26:10,a=i*tau/n;k.shape(rock,i%3?0xd8324e:0x4f7a36,Math.sin(a)*3.5,1.35,Math.cos(a)*3.5,1,.9,1);});
  k.shape(octagon,bronze,0,1.3,0,4.6,1,4.6);k.shape(octagon,0x3a332d,0,1.9,0,3.8,.4,3.8);
  // Pillar, square and swept out at the foot.
  const w=[[2,1.05],[2.5,.76],[3.3,.58],[4.4,.5],[8,.47],[8.15,.62],[8.4,.62]];
  range(w.length-1,i=>{const [[y,a],[t,b]]=[w[i],w[i+1]];for(const [s,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=(u,r,h)=>c?[u*r,h,c*r]:[s*r,h,u*r];facet(k,0xe9dcb8,[q(-1,a,y),q(1,a,y),q(1,b,t),q(-1,b,t)],[s,.1,c]);}});facet(k,gold,[[-.62,8.4,-.62],[.62,8.4,-.62],[.62,8.4,.62],[-.62,8.4,.62]]);
  // Shield of five fields and the bird with raised wings.
  const shield=(r,z,c)=>facet(k,c,[[-r,7.9,z],[r,7.9,z],[r,7,z],[0,6.4-(r-.5),z],[-r,7,z]],[0,0,1]);shield(.62,.58,gold);shield(.52,.62,0x2f7d3e);
  box(0xc92a2a,-.25,7.6,.65,.44,.46,.04);box(white,.25,7.6,.65,.44,.46,.04);box(white,-.25,7.1,.65,.44,.46,.04);box(0xc92a2a,.25,7.1,.65,.44,.46,.04);box(0x222222,0,7.35,.69,.36,.36,.04);
  const bird=0xb08a3e;k.shape(rock,bird,0,8.95,.1,.7,1.2,.6);k.shape(rock,bird,.06,9.65,.2,.36,.42,.4);box(gold,.2,9.62,.4,.12,.1,.3);
  both(s=>range(5,i=>beam(i%2?0x9a7631:bird,[s*.25,9-i*.1,.05],[s*(.42+i*.15),10.4-i*.24,-.05],.12)));
  // Fighters: soldier, prince, standard-bearer, soldier.
  const man=(a,r,coat,legs,hat,arms)=>{const f=k.frame(Math.sin(a)*r,Math.cos(a)*r,a),P=(u,y,v)=>{const [x,z]=at({x:Math.sin(a)*r,z:Math.cos(a)*r,yaw:a},u,v);return [x,2.1+y,z];};
    if(legs===gold){f(0xc79a3d,0,2.75,0,.62,1.3,.5);f(0x4a3018,0,2.75,.27,.2,1.3,.04);}else both(s=>beam(legs,P(s*.22,0,s*.18),P(s*.12,1.25,0),.15));
    f(coat,0,3.85,0,.68,1,.42);beam(skin,P(0,2.2,0),P(0,2.5,0),.1);k.shape(rock,skin,...P(0,2.52,.02),.36,.44,.38);
    if(hat)k.shape(onion.pad,hat,...P(0,2.56,0),.52,.46,.52);
    for(const [u,y,v,e,g,h] of arms){beam(coat,P(u>0?.36:-.36,2.1,0),P(u,y,v),.1);beam(skin,P(u,y,v),P(e,g,h),.08);}return P;};
  man(-pi/2,1.35,0x3f5238,0x3f5238,0x3f5238,[[-.8,1.9,.4,-1.1,2.1,.9],[.5,1.6,.4,.1,1.7,.8]]);
  man(0,1.4,bronze,gold,0x2e2723,[[-.55,1.6,.1,-.2,1.35,.35],[.55,1.6,.1,.2,1.35,.35]]);
  const P=man(pi/2,1.35,bronze,0x54463a,0x7a3a30,[[.6,2.5,.3,.7,3.1,.4],[-.6,1.6,.3,-.3,1.4,.6]]);beam(0x54463a,P(.7,1.2,.4),P(.7,5,.4),.05);
  const [x,y,v]=P(.7,4.95,.4);both(s=>{facet(k,0xc92a2a,[[x,y,v],[x,y-.5,v],[x+1.4,y-.65,v+.2],[x+1.4,y-.15,v+.2]],[0,0,s]);facet(k,white,[[x,y-.5,v],[x,y-1,v],[x+1.4,y-1.15,v+.2],[x+1.4,y-.65,v+.2]],[0,0,s]);});
  const Q=man(pi,1.35,0x3f5238,0x3f5238,0x3f5238,[[-.5,1.7,.5,.1,1.7,.7],[.5,1.6,.3,.2,1.6,.7]]);beam(0x2a2724,Q(-.6,1.5,.5),Q(.5,2,.8),.06);
}

// Sangiran: a ribbed golden cone among flat grey terraces, and the tusk gate.
function sangiran(k,p){
  const {box,beam}=k,n=k.detail?40:16,deck=0x6d6e6c,wallc=0xb9b8b2,cone=0xd8964a;
  // Terraced wings around the north and the two slabs in the south.
  const o=[[-41,17],[-41.5,8],[-37,-5],[-25,-15.5],[-7,-22.5],[8,-24.5]],q=[[-29,17],[-28,6],[-21,-2],[-14,-7],[-5,-13],[7,-13]];
  range(5,i=>block(k,[o[i],o[i+1],q[i+1],q[i]],0,5.2,i%2?deck:0x767774,wallc));
  block(k,[[8,-12],[9,-24],[21,-19],[33,-6],[15,7]],0,5,0x595b59,wallc);block(k,[[34,-13],[41,-11],[50,-4],[50,-2],[42,1],[34,-4]],0,3.2,0xa8483c,wallc);
  range(5,i=>lane(k,o[i],o[i+1],.7,5.8,1.3,white));const e=[[9,-24.6],[16,-22.2],[23,-18],[29,-12],[34,-5]];range(4,i=>lane(k,e[i],e[i+1],.9,4,8,0xf1efe8));
  block(k,[[-24,7],[-13,5],[-6,28],[-14,32]],0,8,0x9aa0a2,0xd5d4ce);block(k,[[15,9],[26,8],[26,25],[18,27]],0,7,0x9aa0a2,0xd5d4ce);
  range(4,i=>box(0x3f7fa8,-9.6+i*2.1,4,9.4+i*5.8,.5,5,4.6,.3));block(k,[[-6,11],[14,9],[14,18],[-3,20]],0,5.4,0x7f9ba6,0x3f6f8c);if(k.detail)range(6,i=>lane(k,[-5+i*3.6,11],[-3.6+i*3.4,20],.25,5.55,.2,white));
  range(8,i=>{const a=(i-3.5)*pi/8,b=a+pi/8;block(k,[[26,16.5],[26+Math.cos(a-pi/16)*13,16.5+Math.sin(a-pi/16)*8.5],[26+Math.cos(b-pi/16)*13,16.5+Math.sin(b-pi/16)*8.5]],0,5.6,0x4a4c4b,0xe6e4dc);});
  // The cone on its glazed drum.
  k.shape(n>20?new THREE.CylinderGeometry(.5,.5,1,n):drum,0x4c4a47,0,2.7,0,26,5.4,26);k.shape(drum,wallc,0,5.5,0,27,.5,27);if(k.detail)range(24,i=>{const a=i*tau/24;box(0x47606a,Math.sin(a)*13.05,3,Math.cos(a)*13.05,2.4,3.4,.2,a);});
  k.shape(new THREE.CylinderGeometry(.115,.5,1,n,1,true),cone,0,13.4,0,23.4,15.4,23.4);
  range(k.detail?40:0,i=>{const a=i*tau/40,s=Math.sin(a),c=Math.cos(a);beam(i%2?0xb87836:0xe6ab62,[s*11.7,5.75,c*11.7],[s*2.75,21.1,c*2.75],.13);});
  k.shape(drum,0xa9a59b,0,21.6,0,6,1.2,6);k.shape(drum,0xe9e7e0,0,22.4,0,5,.6,5);
  // Granite wall with the walking figure at the entrance.
  const w=wall(19,-21.2,2.62,14),f=k.frame(w.x,w.z,w.yaw);f(0x56585a,0,3.2,1.1,13,5.6,.6);f(0x3e4042,0,.6,1.2,13.2,1.2,.8);
  if(k.detail){for(const [u,y,a,b] of [[-5.3,5.1,.5,.6],[-5.2,4.2,.6,1.3],[-5.45,3,.3,1.4],[-4.9,3,.3,1.3]])f(0xf4f3ee,u,y,1.45,a,b,.1);sign(k,w,'MUSEUM MANUSIA PURBA SANGIRAN',4.5,.62,'#f4f3ee',1.5,.9);sign(k,w,'The Homeland of Java Man',3.5,.7,'#f4f3ee',1.5,.9);}
  for(const [x,z] of [[-32,24],[-22,31],[0,29],[9,29]])k.tree(x,z,8);
  // Two crossing tusks over the way in.
  const g=on(k,p,'gadingSangiran'),t=k.detail?12:5;
  both(s=>{g.shape(drum,0xe9ddc2,s*4.2,.3,0,2.4,.6,2.4);g.shape(drum,0x4d4f50,s*4.2,1.2,0,2,1.3,2);g.shape(drum,0xe9ddc2,s*4.2,2,0,2.3,.5,2.3);
    const c=i=>{const a=i/t*1.68;return [s*4.2*Math.cos(a),2.2+6.5*Math.sin(a),s*.24];};range(t,i=>g.beam(i>t*.7?0xf6f0df:0xe9dcbd,c(i),c(i+1),.58*(1-i/t)**.6+.12));
    g.box(0x5b5b57,s*2.75,1.5,-.9,.8,3,.8);});
  g.box(0xe5e3dc,0,3.5,-.9,6.6,1.1,.5);sign(g,wall(0,-.6,0),'MUSEUM PURBAKALA',3.8,.38,'#4a4a48',.05);sign(g,wall(0,-.6,0),'SANGIRAN',3.33,.52,'#4a4a48',.05);
}

// Wonogiri dam, y 0 at 112 m. The chute runs north (-v) from four gates, the
// rockfill dam goes off to the north-east, the reservoir lies in the south.
function wonogiri(k,p){
  const {box,beam}=k,blue=0x2d6fc4,dull=0x8d8b83,dark2=0x6f6e68,road=0x8f8a80,grassy=0x5f7d3e,floorAt=v=>15+(v+10)*.05,west=v=>-15.5-v*.029,east=v=>18+v*.0375;
  const d=onGround(k,p,'tubuhWonogiri');
  embankment(d,{from:-350,to:356,top:30,width:9,up:{run:2,colors:[0x7f8a55,0x8d7d68,0x857562]},down:{run:2.2,colors:[0x9b8f7c,0x8b806f]},road});
  // The rounded end of the dam beside the spillway.
  const cone2=range2(k.detail?13:7,i=>{const a=i*pi/(k.detail?12:6),x=-Math.sin(a),z=Math.cos(a);let l=0;while(l<90&&29.9-l/2.1>d.ground(-350+x*l,z*(4.5+l))-.4)l+=1.5;return [-350+x*l,29.9-l/2.1,z*(4.5+l)];});
  range(cone2.length-1,i=>facet(d,0x928672,[[-350,29.9,i<cone2.length/2-1?4.5:-4.5],cone2[i],cone2[i+1]]));
  if(k.detail)range(47,i=>both(s=>d.box(i%2?0xf0eee6:0x4f8a4a,-326+i*14.8,30.5,s*4.1,1,1,.3)));range(k.detail?12:0,i=>d.beam(0xb8bcbd,[-320+i*60,30,3.8],[-320+i*60,36,3.8],.12));
  // Chute: floor, side walls and the banks behind them.
  const n=k.detail?16:6;
  range(n,i=>{const a=-10-240*i/n,b=-10-240*(i+1)/n,fa=floorAt(a),fb=floorAt(b),h=v=>floorAt(v)+10.5+v*.018;
    facet(k,i%2?0xa19b8c:0x979183,[[west(a),fa,a],[east(a),fa,a],[east(b),fb,b],[west(b),fb,b]]);
    for(const [e,s] of [[west,-1],[east,1]]){facet(k,dull,[[e(a),fa,a],[e(b),fb,b],[e(b),h(b),b],[e(a),h(a),a]],[-s,0,0]);facet(k,0xb7b4a9,[[e(a),h(a),a],[e(b),h(b),b],[e(b)+s,h(b),b],[e(a)+s,h(a),a]]);
      const g=v=>k.ground(e(v)+s*17,v)-.6;facet(k,grassy,[[e(a)+s,h(a),a],[e(b)+s,h(b),b],[e(b)+s*17,g(b),b]]);facet(k,grassy,[[e(a)+s,h(a),a],[e(b)+s*17,g(b),b],[e(a)+s*17,g(a),a]]);}});
  // Weir, piers, radial gates, the road bridge and the hoist deck.
  box(dull,1.2,14,-5,36,10,12);facet(k,dull,[[-16,19,-11],[18,19,-11],[17.6,14.5,-22],[-15,14.5,-22]],[0,1,-1]);
  range(5,i=>{const u=-16.6+i*8.8;box(0xa3a095,u,19,-1,1.5,20,21);box(0xa3a095,u,28.2,-9,1.3,2,6);
    if(i<4){range(5,j=>{const a=-.5+j*.25;box(blue,u+4.4,23.2+Math.sin(a)*8,-1+(Math.cos(a)-1)*8,7.3,2.1,.4);});
      const c=u+4.4;box(0x3f7fd0,c,30.2,-7.5,4.6,1.4,2);both(s=>k.shape(disc,blue,c+s*2.6,30.6,-7.5,1.8,1.8,.7,pi/2));}});
  box(0xb0ada2,1,29.2,-7.6,37,.7,5.4);box(road,1,29.6,3.6,41,.9,8);both(s=>{const v=3.6+s*3.8;box(blue,1,31,v,40,.16,.12);range(k.detail?19:7,i=>box(0xeceae2,-18.6+i*39/(k.detail?18:6),30.5,v,.3,1.1,.3));});
  box(0xf1f0ea,1,34,-7.6,38.6,.3,5.6);both(s=>range(k.detail?10:4,i=>box(0xb8403a,-17.6+i*37.2/(k.detail?9:3),31.8,-7.6+s*2.4,.22,4.4,.22)));
  hipped(k,20.6,-4.1,4,4,33,1.4,blue,{over:.5});box(0xdfe3e6,20.6,31.5,-4.1,3.4,3,3.4);
  // Level yard of the intake behind its curved wall, and the yard in the west.
  const y=30.06,wallRing=(list,c)=>range(list.length-1,i=>{const [a,b]=[list[i],list[i+1]],m=[b[1]-a[1],0,a[0]-b[0]];for(const s of [1,-1])facet(k,c,[[a[0],12,a[1]],[b[0],12,b[1]],[b[0],y,b[1]],[a[0],y,a[1]]],m.map(v=>v*s));});
  const yard=[[18,-1.6],[32.5,-10.6],[68.4,-45.3],[80,-38.5],[68,-11.6],[59.6,12.5],[60.6,48],[44.5,39],[28.6,25.9],[20.8,12.1]],lot=[[-19.8,3],[-29.6,-10.4],[-38.9,-41.2],[-47.7,-39.4],[-39.2,28.3],[-26.3,21.6],[-18.4,9.8]];
  facet(k,road,[yard[0],yard[1],yard[4],yard[5],yard[7],yard[8],yard[9]].map(([u,v])=>[u,y,v]));facet(k,road,[yard[1],yard[2],yard[3],yard[4]].map(([u,v])=>[u,y,v]));facet(k,0x9a8f6a,[yard[5],yard[6],yard[7]].map(([u,v])=>[u,y,v]));
  facet(k,0x6c6b69,[lot[0],lot[1],lot[4],lot[5],lot[6]].map(([u,v])=>[u,y,v]));facet(k,0x6c6b69,[lot[1],lot[2],lot[3],lot[4]].map(([u,v])=>[u,y,v]));
  wallRing([...yard,yard[0]],dark2);wallRing([...lot,lot[0]],dark2);
  if(k.detail)for(const l of [yard.slice(5),lot.slice(4)])range(l.length-1,i=>lane(k,l[i],l[i+1],.2,y+1,.14,blue));
  // Intake tower: portal, red gate, overhanging hoist room and outside stairs.
  const t=k.frame(47.7,3.7,-pi/2+.1),b2=0x245aa6;both(s=>{t(blue,s*3.7,y+4.4,0,1.4,8.8,7.4);t(b2,s*3.7,y+4.4,3.75,.7,8.8,.3);});t(0xb23a32,0,y+3.6,2.2,6,7.2,.4);t(blue,0,y+7.6,2.4,6,1.2,.6);
  t(b2,0,y+9.2,0,10.6,.7,9);t(0x3c7ccc,0,y+11,0,10,3.2,8.4);row(k,at({x:47.7,z:3.7,yaw:-pi/2+.1},0,4.2).reduce((o,v,i)=>({...o,[i?'z':'x']:v}),{yaw:-pi/2+.1,len:9}),4,y+10.2,1.5,1.6,{color:glass});
  t(b2,0,y+13.1,0,12,1,10.4);t(0xc9ced2,0,y+13.75,0,10.8,.4,9.2);range(3,i=>{t(blue,6.6,y+1.8+i*2.8,(i%2?1:-1)*1.2,2.6,1.1,4.6);t(b2,6.6,y+2.8+i*2.8,(i%2?-1:1)*2.6,2.6,1.2,2);});
  // Surge tank on the knoll.
  const g=k.ground(40,-106)-1;k.shape(new THREE.CylinderGeometry(.5,.5,1,k.detail?28:14,1,true),0x3a78c8,40,g+5,-106,17.4,9,17.4);k.shape(drum,0xd6dade,40,g+9.6,-106,18.2,.5,18.2);k.shape(drum,0x20303a,40,g+9.7,-106,16,.5,16);
  if(k.detail)range(14,i=>{const a=i*tau/14;box(0xdfe3e6,40+Math.sin(a)*8.8,g+5,-106+Math.cos(a)*8.8,.5,9,.3,a);});k.frame(58,-101,-.8)(0x3468c0,0,k.ground(58,-101)+1.4,0,8.6,3.4,5);
  // Stone terraces with the name of the dam, read from the water.
  const lift=(u,v)=>k.ground(u,v)+1.8;
  const m=k.detail?14:5,us=[-86,-78,-68.6,-59,-50];range(m,i=>{const a=32+140*i/m,b=32+140*(i+1)/m;range(4,j=>facet(k,j%2?0x8a7a66:0x67665f,[[us[j],lift(us[j],a),a],[us[j+1],lift(us[j+1],a),a],[us[j+1],lift(us[j+1],b),b],[us[j],lift(us[j],b),b]]));});
  for(const [word,u,v,h] of [['BENDUNGAN',-73.4,142,5.6],['SERBAGUNA',-73.4,80,5.6],['WONOGIRI',-63.8,106.6,5.6]]){const up=k.ground(u-4,v),low=k.ground(u+4,v),tilt=Math.atan2(8,Math.max(.1,up-low));lay(k,word,u,Math.max((up+low)/2,k.ground(u,v),k.ground(u,v+18),k.ground(u,v-18))+2.7,v,h,pi/2,tilt,'#f7f6f0');}
  // Floating boom.
  const f=[[88,52],[125,64],[134,150],[85,150],[37,164]],l=k.ground(100,110)+.9;range(4,i=>beam(0xe0762c,[f[i][0],l,f[i][1]],[f[i+1][0],l,f[i+1][1]],.5));
  // Power house below the dam.
  const h=onGround(k,p,'pltaWonogiri'),e=Math.max(h.ground(-15,0),h.ground(15,0),h.ground(0,10),h.ground(0,-10));h.box(white,0,e+2,0,37,14,25);row(h,wall(0,12.5,0,36),8,e+3,2.6,2.4,{color:glass});row(h,wall(0,-12.5,pi,36),8,e+3,2.6,2.4,{color:glass});pitched(h,0,0,39,27,e+9,2.6,0xb4453c);
  lay(h,'P  L  T  A',0,e+10.9,6.8,5,0,1.36,'#ffffff');
}

// Imogiri, y 0 at 130 m: walled courts of the royal graves along the ridge, the
// split brick gate and the long stair down to the mosque of Pajimatan.
function imogiri(k,p){
  const {box}=k,brick=0x8e4a34,old=0x6f3d2e,roof=0x9c4a34,tiled=0x7d3e30,top=(x,z,w,d)=>Math.max(...[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4],[0,0]].map(([a,b])=>k.ground(x+a*w,z+b*d)))+.3;
  const court=(x,z,w,d,c,h=2.2)=>{const y=top(x,z,w,d);box(0xa79e8e,x,y-3.8,z,w,8,d);both(s=>{box(c,x,y+h/2,z+s*d/2,w+.6,h,.7);box(c,x+s*w/2,y+h/2,z,.7,h,d);if(k.detail){box(0xcfc6b2,x,y+h+.12,z+s*d/2,w+1,.3,1);box(0xcfc6b2,x+s*w/2,y+h+.12,z,1,.3,d);}});return y;};
  // A tomb house: walls and a roof in two steps.
  const house=(x,z,w,d,y,c,w1=0xe8dfcb)=>{box(w1,x,y+1.7,z,w-2,3.4,d-2);if(k.detail)row(k,wall(x,z+d/2-1,0,w-3),3,y+.3,1.4,2.4,{color:0x5a3a26});hipped(k,x,z,w-2,d-2,y+3.4,1.5,c,{over:1,cut:.5,eave:0x5a3a26});hipped(k,x,z,w/2,d/2,y+5.1,3,c,{over:.3,eave:0x5a3a26});};
  // Sultan Agung on the summit, the courts of Surakarta in the west and of Yogyakarta in the east.
  let y=court(10.8,-82,21,22,0x8a8378,2.8);house(10.8,-83,13,13,y,roof);
  y=court(30.5,-43.4,19,25,brick);house(30.5,-46,15,15,y,roof);y=court(-29,-22.8,23,24,brick);house(-29,-25,18,15,y,roof);
  y=court(-59,-20.8,25,25,brick);both(s=>house(-59+s*6,-23,12,17,y,roof));y=court(-93.5,-19.5,31,26,0x9a9488);house(-93.5,-20,27,21,y,0x8f9498);
  y=court(72.8,-22,21,23,brick);house(72.8,-24,17,16,y,0xc0603a);y=court(96.9,-16.6,17,18,0x8a8378);house(96.9,-18,12,12,y,0x55504d);y=court(50.7,-18.6,18,18,brick);house(50.7,-20,14,13,y,0x5d5652);
  // The new eastern garden: white walls in steps down the slope.
  for(const u of [127.5,158.5]){y=court(u,-10,30.6,27,0xe9e6dc);k.box(0xbcae92,u,y+.12,-10,28,.2,24);hipped(k,u,-10,9,9,y+3.2,3.2,0x4e4a48,{over:.6});both(s=>both(t=>box(0x5a3a26,u+s*4,y+1.6,-10+t*4,.4,3.2,.4)));}
  range(4,i=>{const v=9.4+i*10.4;for(const u of [127.5,158.5]){const y=top(u,v,30,10);box(0xb0a48c,u,y-3.9,v,30.6,8,10.2);box(0xf0eee6,u,y+.4,v+5,30.8,2.2,.6);both(s=>box(0xf0eee6,u+s*15.3,y+.5,v,.6,2,10.4));if(i===2)hipped(k,u,v,22,6.4,y+2.6,1.6,0x4e4a48,{over:.3});}});
  const small=[-105,7,-80,-1,-86,34,-72,30,-80,44,-58,41,-33,26,-21,42,-54,17,30,6,45,15,58,14,49,31,65,34,77,34,92,15,91,36,85,1,103,28,18,2,-14,-6,12,40,30,38];
  range(small.length/2,i=>{const x=small[2*i],z=small[2*i+1],w=7.4+i%3*1.4,y=top(x,z,w,7);box(i%4?0xd9cdb6:brick,x,y,z,w-1,5,6);hipped(k,x,z,w-1,6,y+2.5,2.2,i%3?roof:tiled,{over:.7,eave:0x5a3a26});});
  // Outer wall in front.
  const rim=[[-105,53],[-65,55.5],[-26,57],[-6,58]],rim2=[[6,61],[45,60],[78,55],[111,53]];for(const l of [rim,rim2])range(l.length-1,i=>{const [a,b]=[l[i],l[i+1]],n=k.detail?5:1;range(n,j=>{const q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],u=q(j/n),v=q((j+1)/n),h=Math.max(k.ground(...u),k.ground(...v));lane(k,u,v,.8,h-.4,4,0xcfcabd);});});
  // Supit Urang: two stepped blades of old brick, and the pavilion behind.
  const gx=.9,gz=19.6,gy=top(gx,gz,12,6);box(0x8f877a,gx,gy-2.9,gz,15,6,7);
  both(s=>{const n=k.detail?9:4;range(n,i=>{const t=i/n,w=3.5*(1-t)**.75+.7,h=6.4/n;box(i%2?old:brick,gx+s*(1.1+w/2),gy+h*(i+.5),gz,w,h+.01,2.6-t*1.1);if(k.detail)box(0x5c4a40,gx+s*(1.1+w/2),gy+h*(i+1)-.1,gz,w+.35,.2,2.9-t*1.1);});box(0xd8d0c0,gx+s*3,gy+.9,gz+1.36,1.3,1.2,.12);box(brick,gx+s*6.6,gy+1,gz,3.6,2.4,1);box(old,gx+s*8.5,gy+1.4,gz,.9,3.2,1.2);});
  hipped(k,gx,gz-6.5,4.4,3.6,gy+2.5,1.8,0xc98a8c,{over:.5,cut:.8,eave:0x6a4630});both(s=>both(t=>box(0x6a4630,gx+s*2,gy+1,gz-6.5+t*1.6,.25,3,.25)));
  // The stair, never steeper than the hill under it.
  const path=[[-6.8,250],[-11.7,232.7],[-12,228],[-8.4,207.7],[-7.1,178],[-2.7,151.6],[.3,143.6],[-5.1,118],[-2.2,82.4],[-1,57.5],[.9,23.4]],leg=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),all=leg.reduce((a,b)=>a+b),m=k.detail?150:40;
  const point=t=>{let d=t*all,i=0;while(i<leg.length-1&&d>leg[i])d-=leg[i++];const q=d/leg[i],[a,b]=[path[i],path[i+1]];return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];};
  let h=-1e3;const deck=range2(m+1,i=>{const [u,v]=point(i/m);h=Math.max(h,k.ground(u,v)+.35);return [u,h,v];});deck[m][1]=Math.max(deck[m][1],gy);
  range(m,i=>{const [a,b]=[deck[i],deck[i+1]],A=[a[0],a[2]],B=[b[0],b[2]],w=[A,B].map(q=>q);lane(k,...w,5.2,(a[1]+b[1])/2-1.2,2.8,i%2?0xc4bdac:0xb3ac9b);const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,x=(B[1]-A[1])/l*2.9,z=-(B[0]-A[0])/l*2.9;both(s=>k.beam(0xe2ddcf,[A[0]+x*s,a[1]+.9,A[1]+z*s],[B[0]+x*s,b[1]+.9,B[1]+z*s],.36));});
  if(k.detail)range(26,i=>{const [u,v]=point((i+1)/28),s=i%2?1:-1,x=u+s*(7+i%3*2);raised(k,k.ground(x,v)-.3).tree(x,v,9+i%4);});
  // Mosque of Pajimatan: a pyramid roof in two tiers and a front gallery.
  const g=onGround(k,p,'masjidPajimatan'),e=Math.max(...[[-9,-8],[9,-8],[-9,8],[9,8]].map(q=>g.ground(...q)))+.4;
  g.box(0x9c968a,0,e-1.8,0,22,4,20);g.box(0xf1eee4,0,e+1.9,-3,15,3.8,12.6);row(g,wall(0,3.3,0,14),5,e+.3,1.5,2.6,{color:0x4b3a2d});hipped(g,0,-3,15,12.6,e+3.8,2,roof,{over:1.2,cut:.5});hipped(g,0,-3,8.4,7.4,e+6.2,3.6,roof,{over:.5});g.box(gold,0,e+10,-3,.3,1.2,.3);
  hipped(g,0,6.4,16,6,e+3.2,1.4,tiled,{over:.6,cut:.6});range(6,i=>g.box(0xf1eee4,-7.5+i*3,e+1.7,9,.34,3.2,.34));
}
const range2=(n,f)=>Array.from({length:n},(_,i)=>f(i));

// Strip of sand from `inland` to `sea` that slopes down to the sea, five metres below.
function strand(k,list,dry,wet){
  range(list.length-1,i=>{const [u,a,b]=list[i],[x,c,d]=list[i+1];
    for(const [p,q,h,t,s] of [[null,-14,.3,.26,dry],[-14,0,.26,.18,wet],[0,5,.18,-1.7,wet],[5,11,-1.7,-4.7,wet],[10.4,12.8,-4.66,-4.95,0xeef2ee]]){const z=(v,e)=>e===null?v[0]:v[1]+e;facet(k,s,[[u,h,z([a,b],p)],[x,h,z([c,d],p)],[x,t,z([c,d],q)],[u,t,z([a,b],q)]]);}});
}
// Parangtritis: grey volcanic sand, long rows of umbrellas, blue stalls below the
// casuarinas, pony carts at the water. +v is the sea.
function parangtritis(k){
  const {box,beam}=k,sand=0xa79a86,shore=[[-250,2],[-233,18],[-215,33],[-180,55],[-140,72],[-105,82],[0,69],[75,40],[135,34],[165,35],[195,27],[225,14],[255,1]],sea=u=>{const i=Math.max(1,shore.findIndex(q=>q[0]>=u)),[a,b]=[shore[i-1],shore[i]];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]);};
  const us=[-250,-233,-215,-180,-140,-105,-85,-70,-50,-28,-15,0,25,50,75,105,135,170,200,220,235,248,255],inner=u=>u<-240||u>250?-1:u>-80&&u<-20?-2:u<-80?-34:-30;
  strand(k,us.map(u=>[u,inner(u),Math.max(sea(u),inner(u)+3)]),sand,0x776d62);
  // Umbrellas with mats, as they stand in rows on the photograph from above.
  const hues=[0xf2e8cf,0xe8c84a,0xd8573f,0x3f8fc0,0xf0ead8],cap=k.detail?cone:pyramid;
  for(const [a,b,c,d,n] of [[-104,66,-58,66,17],[-56,66,-1,55,19],[2,44,27,34,9],[35,25,59,22,9],[69,22,135,12,20]])range(k.detail?n:n/3|0,i=>{const t=i/(k.detail?n-1:(n/3|0)-1),u=a+(c-a)*t,v=b+(d-b)*t+Math.sin(i*2.4)*.5;
    box(0xe9e2d2,u,1.1,v,.1,2.2,.1);k.shape(cap,hues[i*7%5],u,2.5,v,2.9,.9,2.9);if(k.detail)box(i%2?0x5f7f9a:0xb4553c,u,.42,v+1.2,1.7,.1,1.4);});
  // Stalls under blue sheets, casuarinas behind.
  const stalls=[-139,-41,-128,-42,-116,-45,-59,-27,-22,-58,-13,-54,-3,-48,6,-46,15,-44,25,-45,37,-42,52,-37,70,-38,84,-40,132,-30,160,-30,190,-28,-165,-38,-190,-32];
  range(stalls.length/2,i=>{const u=stalls[2*i],v=stalls[2*i+1],f=k.frame(u,v,(i%3-1)*.14),c=i%5===2?0xd9643f:i%2?0x2f50b8:0x3a63c8;for(const a of [-3.2,3.2])for(const b of k.detail?[-2,2]:[])f(0x7a5a3c,a,1.4,b,.16,2.8,.16);f(c,0,2.75,1.1,7.6,.14,2.7);f(i%2?0x2846a4:0x3158b8,0,3,-1.2,7.6,.14,2.6);f(0x8a6a48,0,.55,.4,5.6,.9,1);});
  range(k.detail?38:12,i=>{const n=k.detail?38:12,u=-205+i*430/n;if(u>-85&&u<-15)return;const v=(u<-80?-45:u<40?-60:-50)+i%3*3,h=8+i%4;if(v<-52&&u<-20)return;box(0x6a4f3a,u,h*.25,v,.4,h*.5,.4);k.shape(cone,i%2?0x3d6240:0x4b7348,u,h*.62,v,4.6,h*.8,4.6);});
  // Pony carts with a scalloped roof.
  for(const [u,v,yaw] of [[-120,74,.3],[-30,52,2.9],[14,58,.2],[50,34,-.2],[100,26,3],[150,28,.1],[-72,76,.1]]){const f=k.frame(u,v,yaw),P=(a,y,b)=>{const [x,z]=at({x:u,z:v,yaw},a,b);return [x,y,z];},c=u%4?0x2f7a48:0xb23a32;
    f(c,-1.5,1.25,0,2,.6,1.3);f(0x2b2622,-1.5,1.65,0,1.7,.3,1.1);f(0xe3b93c,-1.4,2.95,0,2.7,.14,1.7);f(c,-1.4,2.8,0,2.8,.16,1.8);for(const a of [-2.3,-.6])both(s=>f(0xe3b93c,a,2.1,s*.6,.07,1.5,.07));
    both(s=>{k.shape(disc,0x8a2f28,...P(-1.5,.85,s*.8),1.5,1.5,.1,yaw);k.beam(c,P(-.6,1.1,s*.45),P(2.1,1.3,s*.4),.06);});
    f(0x7a4a2c,1.6,1.5,0,1.5,.62,.52);k.beam(0x7a4a2c,P(2.2,1.6,0),P(2.75,2.35,0),.22);f(0x6b3f25,2.95,2.4,0,.55,.28,.26);for(const a of [1,2.2])both(s=>f(0x5f3a24,a,.7,s*.18,.14,1.1,.14));}
  if(k.detail)range(44,i=>{const u=-170+i*8.2+Math.sin(i*5)*3,v=sea(u)-6-Math.abs(Math.sin(i*3.1))*26,c=[0xd24b3e,0x2e6fb0,0xf1eee6,0xe3b93c,0x3c3c44][i%5];box(0x3a3f4c,u,.65,v,.34,.8,.26);box(c,u,1.3,v,.46,.6,.3);k.shape(rock,0x8a6248,u,1.78,v,.28,.32,.28);});
}

// Baron: a drowned valley between limestone cliffs, a river pool behind the bar of
// sand, blue outriggers and the white lighthouse on the eastern cliff.
function baron(k,p){
  const {box,beam}=k,sand=0xb8916a,wet=0x8d6f55,sea=0x10475a;
  const lay2=(c,y,q)=>facet(k,c,q.map(([u,v])=>[u,y,v]));
  pond(k,[[-62,-50],[-84,-92],[-15,-66],[40,-80],[82,-55],[60,-30],[-10,-18],[-45,-36]],.55,0x3f8a90);
  lay2(sand,.8,[[-10,-20],[-62,-46],[-66,-20]]);lay2(sand,.8,[[-10,-20],[-62,-46],[-45,-34]]);
  const bar=[[-46,70,77],[-34,60,79],[-20,-66,82],[-8,-70,88],[4,-76,86],[16,-82,72],[28,-88,56],[40,-94,36]],up=(u,v)=>[u,Math.max(.8,k.ground(u,v)+.45),v];
  range(7,i=>{const [a,b,c]=bar[i],[d,e,f]=bar[i+1],n=i<2?3:9;if(i===1){range(3,j=>facet(k,sand,[up(60+j*19/3,a),up(60+(j+1)*19/3,a),up(60+(j+1)*22/3,d),up(60+j*22/3,d)]));facet(k,sand,[[60,.8,-34],[60,.8,-20],[-10,.8,-20]]);return;}
    range(n,j=>facet(k,sand,[up(b+(c-b)*j/n,a),up(b+(c-b)*(j+1)/n,a),up(e+(f-e)*(j+1)/n,d),up(e+(f-e)*j/n,d)]));});
  facet(k,wet,[[-94,.8,40],[36,.8,40],[18,.3,84],[-122,.3,82]]);facet(k,wet,[[-240,.9,62],[-190,.9,56],[-172,.3,92],[-242,.3,108]]);
  // The sea in the bay, out to the coast of the map.
  const rows=[[82,-122,20],[118,-150,14],[180,-238,8],[260,-216,8],[285,-222,24],[318,-256,56],[352,-316,76],[420,-348,98],[480,-348,100]];
  range(8,i=>{const [a,b,c]=rows[i],[d,e,f]=rows[i+1];pond(k,[[b,a],[c,a],[f,d],[e,d]],.4,sea);});pond(k,[[-242,102],[-172,90],[-150,118],[-238,180]],.4,sea);
  const rim=[[-348,593],[-273,604],[-207,562],[-97,526],[-19,521],[58,530],[100,545]];range(6,i=>{const [a,b]=[rim[i],rim[i+1]];pond(k,[[a[0],480],[b[0],480],b,a],.4,sea);facet(k,0x15506a,[[a[0],.4,a[1]],[b[0],.4,b[1]],[b[0],-4.9,b[1]+7],[a[0],-4.9,a[1]+7]]);});
  // Surf: broken lines across the bay and along the eastern cliff.
  range(k.detail?5:2,j=>range(14,i=>{const u=-140+i*11,w=v=>94+j*19+Math.sin(v*.035+j*2)*7;if(chance(i,j)>.2)facet(k,0xe6efec,[[u,.62,w(u)],[u+11,.62,w(u+11)],[u+11,.62,w(u+11)+1+chance(j,i+1)*1.6],[u,.62,w(u)+1+chance(j,i)*1.6]]);}));
  range(k.detail?22:0,i=>{const q=i/22,v=250+q*230,u=v<285?8:v<350?24+(v-285)*.8:78+(v-350)*.15;k.shape(rock,0xeef3f0,u-4-chance(i,3)*12,.45,v,9+chance(i,5)*8,.7,12);});
  // Limestone foot of the cliffs.
  const cliff=[[90,8],[64,34],[40,48],[22,86],[14,118],[8,180],[7,260],[24,286],[56,318],[76,352],[-94,34],[-122,80],[-150,122],[-172,92],[-238,180],[-216,260],[-256,318],[-316,352]];
  range(cliff.length,i=>{const [u,v]=cliff[i];range(k.detail?4:1,j=>{const s=5+chance(i,j)*7,s2=u>-60?1:-1,x=u+s2*(1+chance(j,i)*5),z=v+(j-1.5)*8;k.shape(rock,j%2?0x8b8069:0xa3967a,x,s*.18,z,s,s*1.1,s*1.3);});});
  // Blue outriggers drawn up on the bar and in the pool.
  const boat=(u,v,yaw,i)=>{const o=Math.max(0,k.ground(u,v)-.6),f0=k.frame(u,v,yaw),f=(c,a,y,...r)=>f0(c,a,y+o,...r),c=i%4===3?0xeef0ec:i%2?0x2a86c4:0x3aa0d6,P=(a,y,b)=>{const [x,z]=at({x:u,z:v,yaw},a,b);return [x,y+o,z];};f(c,0,1.35,0,6,.75,1.05);f(0x7a5236,0,1.76,0,5.4,.08,.7);both(s=>{beam(c,P(s*2.8,1.35,0),P(s*4.6,2,0),.32);if(k.detail){beam(0xf3f1e8,P(-3,1.05,s*2),P(3,1.05,s*2),.12);beam(0xe6c15a,P(s*1.6,1.85,-2),P(s*1.6,1.85,2),.08);}});};
  range(k.detail?20:6,i=>{const n=k.detail?20:6;boat(-56+i*120/n,-8+Math.sin(i*1.7)*2,1.5+Math.sin(i)*.12,i);});range(k.detail?14:5,i=>boat(-60+i*(k.detail?8:22),18+i%2*2,1.62,i+1));range(k.detail?5:2,i=>boat(-60+i*7,-58-i%2*7,.3+i*.2,i));
  if(k.detail)range(8,i=>{const u=66+i%2*7,v=-30+i*6.6,o=Math.max(.8,k.ground(u,v));box(0xe9e2d2,u,o+1.1,v,.1,2.2,.1);k.shape(cone,[0xd8573f,0xe8c84a,0x3f8fc0][i%3],u,o+2.4,v,3,.9,3);});
  // Lighthouse, 40 m: three octagonal stages with ring galleries, red-roofed quarters.
  const g=onGround(k,p,'mercuBaron'),y=Math.max(...[[-6,-6],[6,-6],[-6,6],[6,6],[0,0]].map(q=>g.ground(...q)))+.6,oct=(c,h,t,r,q=r)=>g.shape(new THREE.CylinderGeometry(q,r,1,8).rotateY(pi/8),c,0,y+h+t/2,0,1,t,1),pale=0xf3f3ee;
  g.box(0x8a8578,0,y-3,-9,27,6.2,38);g.box(0xd8cfa8,0,y+.4,-9,26,.4,37);both(s=>{g.box(pale,s*13.2,y+1.2,-9,.25,1.3,37.6);g.box(pale,0,y+1.2,-9+s*18.8,26.4,1.3,.25);});
  let r=4.7,h=0;for(const [t,q] of [[9.6,4.4],[9.8,3.95],[9.4,3.5],[7.6,3.2]]){oct(pale,h,t,r,q);const a=q;h+=t;oct(0xe2e4df,h-1.3,1.3,a,a+1.1);oct(pale,h,.35,a+1.25);if(k.detail)range(8,i=>{const b=i*pi/4+pi/8,c=(i+1)*pi/4+pi/8;g.beam(0xc9d2d6,[Math.sin(b)*(a+1.1),y+h+1.4,Math.cos(b)*(a+1.1)],[Math.sin(c)*(a+1.1),y+h+1.4,Math.cos(c)*(a+1.1)],.07);g.beam(0xc9d2d6,[Math.sin(b)*(a+1.1),y+h+.3,Math.cos(b)*(a+1.1)],[Math.sin(b)*(a+1.1),y+h+1.4,Math.cos(b)*(a+1.1)],.07);
      const e=i*pi/4,m=(r+q)/2*.924+.02;for(const j of i%2?[.3,.72]:[.5]){const f=g.frame(Math.sin(e)*m,Math.cos(e)*m,e);f(0x4a6470,0,y+h-t+t*j,.05,.7,1.2,.4);}});r=a-.05;}
  oct(0x50585c,h+.35,2.4,1.9);oct(0x9fc4cc,h+.9,1.5,2);oct(0x2f3538,h+2.7,1.1,2.2,.7);g.beam(0x2f3538,[0,y+h+3.6,0],[0,y+h+5.4,0],.08);
  for(const [u,v,w,d] of [[-5.5,-11.5,11,9],[6,-13,11,10],[-1,-31.4,21,9.6]]){const e=v<-25?Math.max(g.ground(u-8,v),g.ground(u+8,v),y-2):y;g.box(pale,u,e+.6,v,w,6,d);row(g,wall(u,v-d/2,pi,w),2,e+1,1.5,1.5,{color:glass});row(g,wall(u,v+d/2,0,w),2,e+1,1.5,1.5,{color:glass});hipped(g,u,v,w,d,e+3.6,2.6,0xb0432f,{over:1});}
}

export const rows=[
  {group,id:'tuguJogja',name:'Tugu Yogyakarta',alias:['Tugu Pal Putih Yogyakarta','Tugu Jogja','Tugu Pal Putih'],kind:'landmark',h:15.5,pad:20,keep:(u,v)=>Math.hypot(u,v)<20,draw:tugu,view:{zoom:24,bearing:24,pitch:32}},
  {group,id:'terasMalioboro',name:'Teras Malioboro 1',alias:['Malioboro'],kind:'market',h:16.5,pad:2,draw:teras,view:{zoom:52,bearing:66,pitch:18}},
  {group,id:'beringharjo',name:'Pasar Beringharjo',kind:'market',h:13,pad:3,draw:pasar,view:{zoom:70,bearing:-76,pitch:20}},
  {group,id:'kratonYk',name:'Keraton Yogyakarta',alias:['Karaton Ngayogyakarta Hadiningrat','Bangsal Pagelaran'],kind:'culture',h:15.5,parts:['sitiHinggilYk','kebenYk','jeneYk','kedhatonYk'],pad:2,draw:kratonYogya,view:{zoom:120,bearing:160,pitch:26}},
  {group,id:'tamanSari',name:'Taman Sari Yogyakarta',alias:['Taman Sari Water Castle','Water castle Tamansari','Tamansari'],kind:'culture',h:14,parts:['pulauKenanga','sumurGumuling'],pad:2,draw:tamanSari,view:{zoom:62,bearing:-158,pitch:32}},
  {group,id:'yogyaKA',name:'Stasiun Yogyakarta',alias:['Stasiun Tugu Yogyakarta','Stasiun Tugu'],kind:'transit',h:15.5,parts:['yogyaSelatan','yogyaPeron','yogyaUtara'],pad:3,draw:yogya,view:{zoom:88,bearing:62,pitch:20}},
  {group,id:'prambanan',name:'Candi Prambanan',alias:['Candi Rara Jonggrang','Candi Siwa'],kind:'culture',h:47.5,pad:4,draw:prambanan,view:{zoom:122,bearing:58,pitch:17}},
  {group,id:'sewu',name:'Candi Sewu',kind:'culture',h:30.5,pad:3,draw:sewu,view:{zoom:112,bearing:64,pitch:24}},
  {group,id:'ratuBoko',base:197.3,name:'Gapura Ratu Boko',alias:['Keraton Ratu Boko','Kawasan Candi Ratu Boko'],kind:'culture',h:11,pad:2,draw:boko,view:{zoom:42,bearing:-72,pitch:16}},
  {group,id:'yia',name:'Bandara YIA · Kulon Progo',alias:['Bandara Internasional Yogyakarta','Yogyakarta International Airport'],kind:'transit',h:25,parts:['yiaKanopi','yiaRunway'],pad:6,draw:airport,view:{zoom:330,bearing:150,pitch:26}},
  {group,id:'soloBalapan',name:'Stasiun Solo Balapan',kind:'transit',h:19,parts:['balapanPeron'],pad:3,draw:balapan,view:{zoom:66,bearing:28,pitch:18}},
  {group,id:'kratonSolo',name:'Keraton Surakarta · Sangga Buwana',alias:['Karaton Surakarta','Keraton Surakarta Hadiningrat','Panggung Sangga Buwana'],kind:'culture',h:30.5,parts:['sanggaBuwana','sewakaSolo'],pad:2,draw:kratonSolo,view:{zoom:74,bearing:178,pitch:20}},
  {group,id:'mangkunegaran',name:'Pura Mangkunegaran',alias:['Pendhapa Ageng'],kind:'culture',h:17.2,parts:['mangkuPringgitan','mangkuKiri','mangkuKanan','mangkuDalem','mangkuTaman'],pad:4,draw:mangku,view:{zoom:74,bearing:6,pitch:20}},
  {group,id:'zayedSolo',name:'Masjid Raya Sheikh Zayed',alias:['Masjid Sheikh Zayed Solo'],kind:'culture',h:66.5,pad:5,draw:zayed,view:{zoom:118,bearing:34,pitch:24}},
  {group,id:'candiSukuh',base:1175.7,name:'Candi Sukuh',kind:'culture',h:9,pad:1,draw:sukuh,view:{zoom:66,bearing:-64,pitch:22}},
  {group,id:'candiCetho',base:1452,name:'Candi Cetho',alias:['Candi Ceto'],kind:'culture',h:41,pad:1,draw:cetho,view:{zoom:100,bearing:-72,pitch:26}},
  {group,id:'adiSoemarmo',name:'Bandara Adi Soemarmo · Boyolali',alias:['Bandar Udara Adi Soemarmo','Bandar Udara Adi Sumarmo','Adi Soemarmo International Airport'],kind:'transit',h:25,parts:['apronSoc','landasanSoc'],pad:3,draw:soemarmo,view:{zoom:230,bearing:190,pitch:27}},
  {group,id:'tuguKartasura',name:'Tugu Kartasura',alias:['Bundaran Kartasura'],kind:'landmark',h:11,pad:1,draw:kartasura,view:{zoom:15,bearing:96,pitch:15}},
  {group,id:'museumSangiran',name:'Museum Manusia Purba Sangiran',alias:['Museum Sangiran','Museum Purbakala Sangiran'],kind:'culture',h:24,parts:['gadingSangiran'],pad:1,draw:sangiran,view:{zoom:74,bearing:128,pitch:27}},
  {group,id:'gajahMungkur',base:112,name:'Waduk Gajah Mungkur · Wonogiri',alias:['Waduk Gajah Mungkur','Bendungan Serbaguna Wonogiri','Bendungan Wonogiri'],kind:'landmark',h:46,parts:['tubuhWonogiri','pltaWonogiri','tangkiWonogiri'],pad:60,draw:wonogiri,view:{zoom:210,bearing:60,pitch:24}},
  {group,id:'makamImogiri',base:130,name:'Makam Raja-Raja Imogiri',alias:['Makam Imogiri','Pajimatan Imogiri','Makam Sultan Agung'],kind:'culture',h:14.2,parts:['tanggaImogiri','masjidPajimatan'],pad:2,draw:imogiri,view:{zoom:190,bearing:-10,pitch:33}},
  {group,id:'pantaiParangtritis',name:'Pantai Parangtritis',alias:['Parangtritis'],kind:'park',h:12,pad:4,draw:parangtritis,view:{minY:-6,zoom:150,bearing:32,pitch:24}},
  {group,id:'pantaiBaron',base:0,name:'Pantai Baron · Gunungkidul',alias:['Pantai Baron','Mercusuar Tanjung Baron','Mercusuar Baron'],kind:'park',h:43,parts:['mercuBaron'],pad:4,draw:baron,view:{minY:-6,zoom:300,bearing:152,pitch:22}},
  ...kotaYogya.rows,...kotaSolo.rows
];
export const stationSites={'ka:YK':'yogyaKA','ka:SLO':'soloBalapan'};
