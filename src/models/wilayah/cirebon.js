import * as THREE from 'three';
import { mass, rect, vec, walls } from '../bumn/kit.js';
import { at, glaze, local, shrub, sign, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { embankment, facet, hipped, pitched, raised, round, row, slab, spot, steps, wall } from '../kawasan/bogor.js';

// Landmarks of Cirebon and the airport of Kertajati after photos and satellite
// imagery. Outlines are from OpenStreetMap; most heights are estimates.
export const plans={
  balaiCrb:[190647.1,58132.0,1.8620,77.9,43.6,5,[[-19.0,-12.1,-17.9,-1.1,-23.3,-0.5,-23.5,-2.1,-38.9,-0.5,-38.4,6.2,-17.4,4.0,-16.3,14.8,-3.9,16.3,-1.3,19.1,2.1,21.8,5.2,21.3,7.7,18.1,7.5,15.1,17.9,13.3,17.6,11.2,21.7,10.8,20.6,-0.2,38.9,-1.8,37.3,-18.2,24.3,-16.8,25.5,-5.8,20.1,-5.3,19.0,-16.1,5.7,-14.8,3.9,-18.9,0.8,-21.8,-2.9,-21.4,-5.1,-18.1,-6.0,-15.9,-5.9,-13.5]]],
  stasiunCrb:[190393.8,57908.7,1.8550,146.9,31.0,5,[[-73.3,13.1,73.4,3,72.6,-15.5,-72.6,-6.6]]],
  stasiunCrbPeron:[190408.7,58043.1,1.8550,269.9,21.5,5,[[134.7,-10.7,-134.9,5.2,-134.6,10.7,134.9,-5.1]]],
  sitiInggil:[192090,60237,0.05,46,40,6,[[-23,20,23,20,23,-20,-23,-20]]],
  keratonHall:[192118,60440,0.05,52,60,9,[[-26,30,26,30,26,-30,-26,-30]]],
  taqwa:[190709.0,58451.9,-0.2880,65.0,49.5,5,[[24.6,-8.7,24.8,-11.5,18.1,-12.1,19.1,-21.2,-16.2,-24.7,-18.0,-9.9,-19.9,1.7,-19.6,3.7,-32.5,13.8,-29.4,18.7,-22.8,19.3,21.3,24.7,22.4,12.4,29.4,9.5,32.5,-1.2,29.0,-8.2]]],
  taqwaHall:[190723.3,58418.3,-0.2880,59.2,31.4,5,[[-24.2,-14.2,-27.8,-10.5,-29.6,6.5,-20.0,8.0,-20.3,11.5,21.7,15.7,22.7,5.8,28.7,6.3,29.6,-2.7,23.1,-3.3,24.1,-12.6,-2.0,-15.7]]],
  taqwaMinaret:[190691.8,58485.9,-0.2880,13,13,9,[[-6.5,6.5,6.5,6.5,6.5,-6.5,-6.5,-6.5]]],
  sunyaragi:[189062,61345,-0.04,92,46,8,[[-46,23,46,23,46,-23,-46,-23]]],
  bat:[192006.5,59474.9,-1.1370,103.2,137.3,5,[[38.4,18.9,42.5,-3.5,51.6,-52.3,-45.8,-68.6,-50.4,-42.9,-51.6,-14.6,-49.8,15.4,-42.3,65.1,29.2,68.6]]],
  ciptaRasa:[192002.0,60174.1,-0.2880,52.7,42.3,5,[[17.4,21.2,17.7,13.3,25.5,13.5,26.4,-12.9,18.6,-13.2,18.8,-20.2,-15.4,-21.2,-15.6,-16.0,-25.2,-16.3,-26.4,19.9]]],
  kertajati:[146403.9,52055.1,0.6800,268.1,270.5,5,[[98,-132,134,-135,134,-112,112,-112,112,-87,96,-87,98,35,64,35,65,133,-77,135,-79,38,-113,38,-116,-84,-133,-83,-134,-128]]],
  // The runway, 3000 m, and its long taxiway in the axes of the terminal.
  kertajatiRunway:[147243,51535,-0.8706,3040,62,1,[[-1520,31,1520,31,1520,-31,-1520,-31]]],
  // The port is an island that the map does not have.
  pelabuhanPatimban:[118942.4,5039.1,-.4157,1231.1,1517.4,36,[[-587.8,93.2,-608.5,291.5,-611.8,388,-615.5,755.9,170.5,758.7,615.3,755.8,615.5,134.9,249.1,129.4,246,86,-63.3,86,-74.9,108.4,-73.2,-320.8,-68.3,-758,-567,-758.7,-579,-154.4]]],
  patimbanJembatan:[117888.0,5958.0,0,442.9,960.9,6,[[-210.5,480.5,221.5,-475.5,210.5,-480.5,-221.5,475.5]]],
  patimbanDermaga:[118576.2,6334.7,0,454.5,1080.0,6,[[-221.2,540.0,162.8,-126.0,227.3,-276.4,205.3,-540.0,198.3,-539.4,220.3,-277.1,156.7,-129.4,-227.3,536.5]]],
  jatigede:[139328.5,74565,3.14159,1567,550,30,[[780.5,-265,398.5,-170,128.5,-90,28.5,-80,-231.5,-90,-241.5,-125,-321.5,-125,-326.5,-100,-571.5,-200,-761.5,-275,-783.5,-235,-571.5,-140,-391.5,-45,-331.5,-25,-326.5,275,-261.5,275,-246.5,65,-71.5,85,58.5,45,278.5,-75,428.5,-125,783.5,-225]]],
  alunSumedang:[120147,75003,0,128,114,14,[[-64,-57,57,-52,64,-46,62,30,58,41,46,52,33,56,-56,57,-61,53]]],
  masjidSmd:[120031.5,75000,0,49,52,28,[[-24.5,-26,24.5,-26,24.5,26,-24.5,26]]],
  geusanUlun:[120167.5,75159,-1.5708,32,45,12,[[-16,-22.5,16,-22.5,16,22.5,-16,22.5]]],
  bumiKaler:[120213,75151.5,0,24,25,9,[[-12,-12.5,12,-12.5,12,12.5,-12,12.5]]],
  // The map has the whole museum garden as one building.
  geusanTaman:[120204.5,75175,0,106,131,10,[[-28,-25,-17,-25,-16,-41,-4,-43,-1,-59,47,-65,53,62,-33,66,-35,2,-28,1]]],
  astanaGunungJati:[188694.2,54195.6,.326,97.9,164,28,[[-6.3,-82,49,-58,30.6,14.9,42,25.1,29.1,82,-15.8,64.7,-45.1,39,-49,-12,-22.5,-55.8]]],
  linggarjati:[181473.5,77387.2,1.4994,25.6,25,12,[[-12.8,-12.5,12.8,-12.5,12.8,31,-12.8,31]]],
  linggarB:[181454.39,77384.02,1.4201,15.8,5.9,6,[[7.9,2.9,7.9,-2.9,-7.9,-2.9,-7.9,2.9]]],
  linggarC:[181447.73,77381.12,1.4188,11.8,5.6,6,[[5.9,-2.8,-5.9,-2.8,-5.9,2.8,5.9,2.8]]],
  linggarD:[181462.82,77366.52,3.0818,13.7,8.8,6,[[6.8,4.4,6.8,-4.4,2.9,-4.4,2.9,-.5,-6.8,-.5,-6.8,4.4]]],
  kilangBalongan:[172502.7,21748.1,.5603,1530.8,1928.8,95,[[337.6,-921.5,294.2,-927.5,-58.1,-964.4,-462.8,-960.9,-673.7,-963.4,-765.4,-666.8,-758.4,197,-717.3,366.8,-461.3,775.3,-254.1,964.4,-153.9,673.1,4,665.9,160,586.7,690,250,690,175,765.4,-634.3,583,-847.9,583.3,-906.7,358,-918.2]]]
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf7f5ee,brick=0xa4492f,clay=0xa8472f,shingle=0x4a3529,pane=0x3d5663,dark=0x2f3a42,teak=0x5b3a26;
const spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),ball=new THREE.SphereGeometry(.5,12,8),rock=new THREE.DodecahedronGeometry(.5,0);
const drum=new THREE.CylinderGeometry(.5,.5,1,28),onion=new THREE.LatheGeometry([[.36,0],[.47,.14],[.5,.3],[.45,.5],[.32,.68],[.15,.84],[.04,.94],[0,1]].map(p=>new THREE.Vector2(...p)),16);
// Upper half of a lying cylinder: one wide, half high, along local Z.
const half=new THREE.CylinderGeometry(.5,.5,1,12,1,false,pi/2,pi).rotateX(pi/2);

// City hall of 1927: white blocks that step up to the middle, a round porch and
// two square towers with golden shrimps, the sign of the city.
function balai(k,p){
  mass(k,p.path,0,8.6,{style:'plain',wall:white,roof:0x8fa9a0,parapet:.9});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const f=wall(x,z,yaw,len),n=Math.max(2,Math.round(len/3.4));
    row(k,f,n,1.2,1.5,2.3,{color:pane,trim:white,step:(len-1.4)/n});row(k,f,n,5,1.5,2.2,{color:pane,trim:white,step:(len-1.4)/n});
  });
  mass(k,rect(1,0,27,25),0,12.6,{style:'plain',wall:white,roof:0x5fa798,parapet:1});
  row(k,wall(1,12.5,0,27),7,9.4,1.6,2.1,{color:pane,trim:white,step:3.3});
  for(const s of [-1,1]){
    const u=1+s*10.8;
    k.box(white,u,8,11.4,5.4,16,5.4);k.box(white,u,16.7,11.4,3.8,1.4,3.8);
    row(k,wall(u,14.1,0,5),3,2,.8,12,{color:pane,step:1.4});
    // Four shrimps climb each tower.
    for(const [a,b] of [[-1.9,0],[1.9,0],[0,1.9],[0,-1.9]]){k.beam(0xd8a83a,[u+a*1.4,15.9,11.4+b*1.4],[u+a*.5,18.7,11.4+b*.5],.42);if(k.detail)k.beam(0xd8a83a,[u+a*1.4,15.9,11.4+b*1.4],[u+a*1.9,17.1,11.4+b*1.9],.2);}
  }
  k.shape(drum,white,3,2.4,17,10,4.8,9);k.shape(drum,0x8fa9a0,3,5,17,10.8,.5,9.8);
  row(k,wall(3,21.7,0,8),3,.4,1.7,3.6,{color:dark,step:2.4});
  sign(k,wall(1,12.5,0,20),'BALAI KOTA',7.6,1,'#3a3a34',.35);
  for(const u of [-28,-14,16,30])shrub(k,u,0,24,2.8);
}

// Station of 1912 with two towers. The platforms and their roofs lie behind it.
function stasiun(k,p){
  mass(k,rect(0,1.5,118,13),0,6.4,{style:'plain',wall:white,roof:clay,parapet:0});
  for(const s of [-1,1]){hipped(k,s*37,1.5,44,13,6.4,4.6,clay,{over:1.1});row(k,wall(s*37,8,0,42),9,.6,2.2,4.2,{geo:round,color:pane,trim:white,step:4.4});}
  // Middle hall with a large arched window between the towers.
  mass(k,rect(0,2.5,30,17),0,11,{style:'plain',wall:white,roof:clay,parapet:0});
  pitched(k,0,2.5,19,30,11,6,clay,pi/2);
  facet(k,white,[[-15,11,11],[15,11,11],[0,16.6,11]],[0,0,1]);
  row(k,wall(0,11,0,26),3,.3,4.2,4.6,{geo:round,color:pane,trim:0xe3dccb,step:6.4});
  row(k,wall(0,11,0,26),1,6.6,10,6.4,{geo:round,color:pane,trim:0xe3dccb});
  sign(k,wall(0,11,0,26),'CIREBON',5.7,1.3,'#26323a',.4);
  for(const s of [-1,1]){
    k.box(white,s*17.4,8,7.4,7,16,7);k.box(0xe3dccb,s*17.4,16.2,7.4,7.7,.5,7.7);
    row(k,wall(s*17.4,10.9,0,7),2,11.6,1.3,3,{geo:round,color:pane,step:2.6});row(k,wall(s*17.4,10.9,0,7),1,1,2,4,{geo:round,color:pane});
    k.shape(spire,clay,s*17.4,19.2,7.4,8.6,5.6,8.6);k.box(0xd9b24a,s*17.4,22.6,7.4,.2,1.8,.2);
    sign(k,wall(s*17.4,10.9,0,7),s<0?'KAARTJES':'BAGAGE',9.8,.8,'#26323a',.3);
  }
  // Glass porch along the drive, taxi lane and the wide roof over the platforms.
  k.box(0x9db8bf,0,4.6,14.6,74,.22,5.4);for(let i=-6;i<=6;i++)k.box(white,i*6,2.3,17,.3,4.6,.3);
  pitched(k,-4,-17,82,24,7.4,3,0xc9c2b2);
  for(let i=-4;i<=4;i++)for(const s of [-1,1])k.box(0x8b9499,i*9.4-4,3.7,-17+s*8,.5,7.4,.5);
  k.box(0xc9c6bd,-4,.55,-16.5,140,1,9);
  // The other platforms run on for 270 m on slim posts.
  const far=spot(p,190408.7,58043.1,1.855+.0588),part=(u,y,v,w,h,d,c)=>{const [x,z]=at(far,u,v);k.frame(x,z,far.yaw)(c,0,y,0,w,h,d);};
  for(const v of [-5.5,5.5]){part(0,.55,v,262,1,6,0xc9c6bd);part(0,5.6,v,230,.35,7.4,0xb9bfc0);part(0,6,v,230,.5,1,0x9aa2a5);for(let i=-9;i<=9;i++)part(i*12,3.2,v,.35,4.8,.35,0x7d878c);}
  if(k.detail)for(let i=0;i<9;i++)k.tree((i-4)*15,24,5.5+i%2);
}

// Sultan's palace: the terrace of red brick with five open halls, and the
// white palace with its broad tiled roof further south.
function keraton(k,p){
  mass(k,rect(0,0,46,40),0,1.1,{style:'plain',wall:brick,roof:0xb9a88d,parapet:0});
  const wallRun=(x0,z0,x1,z1)=>{
    const len=Math.hypot(x1-x0,z1-z0),yaw=Math.atan2(z0-z1,x1-x0),g=k.frame((x0+x1)/2,(z0+z1)/2,yaw);
    g(brick,0,1.9,0,len,3.8,.9);g(0x8a3a25,0,3.9,0,len+.3,.35,1.3);
    const n=Math.max(1,Math.round(len/5.5));for(let i=0;i<=n;i++){const u=(i/n-.5)*len;g(brick,u,2.4,0,1.5,4.8,1.5);g(0x8a3a25,u,5,0,1.1,.7,1.1);}
  };
  wallRun(-23,-20,-4,-20);wallRun(4,-20,23,-20);wallRun(-23,20,-4,20);wallRun(4,20,23,20);wallRun(-23,-20,-23,20);wallRun(23,-20,23,20);
  // Split gates without a roof, stepped like those of Majapahit.
  for(const z of [-20,20])for(const s of [-1,1])for(let i=0;i<5;i++)k.box(i%2?0x8a3a25:brick,s*(4.4+i*.42),1.1+i*1.5,z,3-i*.5,1.55,2.6-i*.3);
  const joglo=(x,z,w,d,h,peak)=>{
    k.box(0xc9b391,x,1.3,z,w,.4,d);
    const n=w>9?4:2;for(let i=0;i<n;i++)for(const s of [-1,1])k.box(teak,x+(i/(n-1)-.5)*(w-1.6),h/2+1.2,z+s*(d/2-.8),.34,h,.34);
    hipped(k,x,z,w,d,h+1.2,1.6,shingle,{over:1,cut:.55,eave:teak});hipped(k,x,z,w*.52,d*.52,h+2.6,peak,shingle,{over:.2,eave:teak});
  };
  joglo(0,3,13,13,4,3.6);joglo(-14,3,8,9,3.4,2.4);joglo(14,3,8,9,3.4,2.4);joglo(-13,-11,7,7,3,2);joglo(13,-11,7,7,3,2);
  // The palace lies two hundred metres behind the terrace.
  const h=spot(p,192118,60440,.05),g=(u,v)=>at(h,u,v),box=(c,u,y,v,a,b,d)=>{const [x,z]=g(u,v);k.box(c,x,y,z,a,b,d);};
  for(const [u,v,w,d,y,r] of [[0,10,44,20,5.4,5],[0,-9,30,19,5.4,6],[0,-23,20,10,4.6,3.4]]){
    const [x,z]=g(u,v);mass(k,rect(x,z,w,d),0,y,{style:'plain',wall:white,roof:clay,parapet:0});hipped(k,x,z,w,d,y,r,clay,{over:1.5});
    row(k,wall(x,z-d/2,pi,w),Math.max(3,Math.round(w/4)),.4,1.7,3.4,{geo:round,color:pane,trim:white});
    row(k,wall(x,z+d/2,0,w),Math.max(3,Math.round(w/4)),.4,1.7,3.4,{geo:round,color:pane,trim:white});
  }
  for(const s of [-1,1]){box(0xf7f5ee,s*3.4,1,-33,2.2,1.4,3.2);box(0xf7f5ee,s*3.4,2.2,-34.2,1.2,1.4,1.2);}
  const [x,z]=g(0,-42);k.shape(drum,0x6f934f,x,.3,z,20,.6,20);trees(k,wall(x,z,0,20),3,6,0,6);
  if(k.detail)for(let i=0;i<8;i++)for(const s of [-1,1])k.tree(s*(30+i%3*5),30+i*20,8+i%3);
}

// Great mosque: broad red roofs in two tiers and a tall slender minaret.
function taqwa(k,p){
  mass(k,p.path,0,9,{style:'plain',wall:white,roof:0xe4ddcb,parapet:.8});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len>7)row(k,wall(x,z,yaw,len),Math.max(2,Math.round(len/4.4)),.8,2.6,6.4,{geo:round,color:pane,trim:0xd9c79c,step:(len-1.4)/Math.max(2,Math.round(len/4.4))});});
  hipped(k,-1,0,37,43,9.2,6.4,clay,{over:1.6,cut:.62});
  mass(k,rect(-1,0,17,19),13,17.4,{style:'plain',wall:white,roof:clay,parapet:0});
  hipped(k,-1,0,17,19,17.4,6,clay,{over:1.4});
  for(const a of [-1,1])for(const b of [-1,1]){k.box(white,-1+a*13,13.6,b*15,2.4,4.6,2.4);k.shape(onion,0x3c4a50,-1+a*13,15.9,b*15,3.2,3.6,3.2);}
  k.shape(onion,0xd8b04a,-1,23,0,2.6,4,2.6);
  hipped(k,23,2,16,15,9.2,3.6,clay,{over:1});
  // Hall of the Islamic centre on the north side.
  mass(k,p.parts.taqwaHall,0,9.4,{style:'plain',wall:white,roof:0xd9d5c9,parapet:.8});
  walls(p.parts.taqwaHall,(a,b,len,x,z,yaw)=>{if(len>8)row(k,wall(x,z,yaw,len),Math.round(len/4),1,2.2,6.4,{color:pane,trim:white,step:(len-1.4)/Math.round(len/4)});});
  const h=spot(p,190714,58412);hipped(k,h.x,h.z,38,25,9.6,5.4,clay,{over:1});
  // Minaret, 65 m.
  const m=spot(p,190691.8,58485.9),y=(c,a,b,w)=>k.box(c,m.x,(a+b)/2,m.z,w,b-a,w);
  y(0x4a5054,0,8,9);y(0xd9d5c9,8,34,5.4);
  for(const q of [18,27,36,45]){y(0x4a5054,q,q+.9,7.6);if(k.detail)y(0x9fb0b4,q+.9,q+1.9,7.2);}
  y(0xd9d5c9,34,49,4.6);k.shape(drum,0xd9d5c9,m.x,51,m.z,3.6,5,3.6);k.shape(onion,0x3c4a50,m.x,53,m.z,5,6.4,5);k.box(0xd8b04a,m.x,61.4,m.z,.35,5.6,.35);
  for(const q of [0,pi/2,pi,-pi/2])row(k,wall(m.x+2.72*Math.sin(q),m.z+2.72*Math.cos(q),q,5),1,10,1.4,6.6,{geo:round,color:dark});
  sign(k,wall(28,17,0,16),'AT-TAQWA',5,1.4,'#b58a2c',.4);
}

// Royal retreat built like caves of dark coral stone, with walls, stairs and
// small brick rooms between the rocks.
function sunyaragi(k){
  const n=k.detail?1:0,stone=[0x54483d,0x463b33,0x605245,0x3b332d];
  const hill=(x,z,w,d,h,seed)=>{
    const many=n?22:9;
    for(let i=0;i<many;i++){
      const a=i*2.4+seed,r=Math.sqrt(i/many)*.42,q=1-r*1.5,s=.34+.2*Math.abs(Math.sin(i*7.1+seed));
      k.shape(rock,stone[(i+seed)%4|0],x+Math.cos(a)*r*w,h*(.2+q*.3),z+Math.sin(a)*r*d,w*s,h*(.4+.5*q),d*s*1.2,a);
    }
    k.shape(rock,stone[1],x,h*.55,z,w*.3,h*.9,d*.34,seed);
  };
  k.box(0x8c9a5a,0,.18,0,90,.3,44);
  hill(27,-4,26,26,12,1);hill(8,-9,20,17,9,2);hill(-12,-10,17,15,7,3);hill(-32,-8,15,16,7.6,4);hill(38,10,13,12,7,5);
  const wallAt=(x,z,w,d,h)=>{k.box(0x84705d,x,h/2,z,w,h,d);if(n)for(let i=0;i<w/3;i++)k.box(0x5a4c41,x-w/2+1.5+i*3,h+.35,z,1,.7,d+.1);};
  wallAt(-20,4,40,1.1,2.4);wallAt(-20,14,40,1.1,1.8);wallAt(12,8,22,1.1,2.8);wallAt(0,9,1.1,11,2.2);wallAt(-40,9,1.1,11,2.2);
  // The square gate house and doorways into the rock.
  for(const [x,z,w,h] of [[27,9,7,6],[-30,3,5,4.6],[7,1,5,4.4]]){k.box(0x9a5b41,x,h/2,z,w,h,w*.8);k.box(0x1f1a17,x,h*.36,z+w*.41,w*.36,h*.72,.2);k.shape(spire,shingle,x,h+1.2,z,w*1.15,2.4,w);}
  k.box(0x3f6b68,-20,.4,9,36,.2,8);
  if(n)for(let i=0;i<9;i++)shrub(k,-40+i*10,0,20,2.4);
}

// Cigarette factory of 1924 with a white art deco front.
function bat(k){
  const shed=(x,z,l,w,h,rise,roof=clay)=>{mass(k,rect(x,z,l,w),0,h,{style:'plain',wall:white,roof,parapet:0});hipped(k,x,z,l,w,h,rise,roof,{over:.8});for(const s of [-1,1])row(k,wall(x,z+s*w/2,s>0?0:pi,l),Math.round(l/5),1.2,3,h*.3,{color:pane,trim:white});for(const s of [-1,1])row(k,wall(x,z+s*w/2,s>0?0:pi,l),Math.round(l/5),h*.56,3,h*.28,{color:pane,trim:white});};
  shed(-8,44,82,40,11,7);k.box(0xf0ede6,-8,17.4,42,68,1.2,9);
  shed(-6,2,88,21,11,6);
  mass(k,rect(-6,18,80,9),0,8,{style:'plain',wall:white,roof:0xc9b9a2,parapet:.5});
  shed(-20,-50,58,17,7,3,0xe9e8e3);shed(33,-43,15,32,6.5,3.6,0xd2693f);shed(6,-24,26,13,7,.4,0x8a8d86);
  // Front towards the street: high middle part, pilasters and rounded corner.
  const f=wall(39.5,28,pi/2,72),g=k.frame(f.x,f.z,f.yaw);
  g(white,0,6.6,0,72,13.2,2.6);g(white,0,8.4,.5,26,16.8,2.8);g(white,0,17.2,.5,14,1.6,2.8);
  for(let i=-8;i<=8;i++)if(Math.abs(i)>3)g(0xe2ddd0,i*4.1,6.8,1.5,.9,13.6,.6);
  for(let i=-3;i<=3;i++)g(0xe2ddd0,i*3.9,8.6,2.1,.8,16.4,.6);
  row(k,f,17,1.3,2.5,3.4,{color:pane,step:4.1,out:1.4});row(k,f,17,6.6,2.5,3.8,{color:pane,step:4.1,out:1.4});
  g(0x3a6f9c,0,5.4,2.6,70,.4,2.2);
  sign(k,f,'BRITISH AMERICAN TOBACCO',14.4,1.3,'#3b3a36',2.1);
}

// Mosque of 1498 without a minaret: a three-tier hall of teak and long porches
// inside a wall of red brick.
function ciptaRasa(k,p){
  mass(k,p.path,0,3.6,{style:'plain',wall:0x9c4a33,roof:0x5a4334,parapet:0});
  hipped(k,-12.5,0,25,31,4,4.4,shingle,{over:1.6,cut:.42,eave:teak});
  mass(k,rect(-12.5,0,14.6,20),7.4,9.4,{style:'plain',wall:teak,roof:shingle,parapet:0});
  hipped(k,-12.5,0,15,20.6,9.4,3,shingle,{over:.8,cut:.45,eave:teak});
  hipped(k,-12.5,0,8.6,13,12.6,4,shingle,{over:.6,eave:teak});
  for(const u of [6.8,19])pitched(k,u,0,33,12.6,4,4,shingle,pi/2);
  k.box(0xb9bec0,12.9,4.6,0,.5,.4,33);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const g=k.frame(x,z,yaw),n=Math.round(len/4.4);
    g(brick,0,1.6,4,len+7,3.2,.8);g(0x8a3a25,0,3.4,4,len+7.3,.4,1.2);
    for(let i=0;i<=n;i++){g(brick,(i/n-.5)*(len+7),2.1,4,1.2,4.2,1.2);if(k.detail)g(0xe9e4d4,(i/n-.5)*(len+7),2.6,4.65,.5,.5,.1);}
  });
  // Main gate on the east side.
  const g=k.frame(31,2,pi/2);g(brick,0,3.4,0,7,6.8,2);g(0x1f1a17,0,2,1.02,2.6,4,.1);g(0x8a3a25,0,7,0,8,.6,2.6);g(brick,0,7.8,0,4.6,1.2,1.8);g(0x8a3a25,0,8.6,0,2.6,.6,1.4);
}

// Kertajati: ten long vaults like the tail of a peacock, the pier with its
// bridges, the apron, the taxiways and the runway of 3000 m.
const taxi=[
  [[774,-1073],[779,-812],[784,-520],[802,342],[826,1584],[847,1621],[885,1638],[960,1637],[1008,1600],[1017,1564]],
  [[784,-520],[289,-510],[-351,-501]],[[784,-520],[931,-523],[960,-505],[976,-478]],[[777,-911],[799,-936],[836,-924],[893,-831],[949,-715],[974,-604]],
  [[815,1031],[842,1058],[872,1046],[949,908],[989,786],[1000,710]],[[774,-1073],[800,-1200],[900,-1250],[961,-1260]]];
function kertajati(k,p){
  const slope=0xf3efe6,grey=0x8f9597;
  // Measured from the centre used for the ground: 25.9 m east and 18 m south.
  const o=spot(p,146378,52037),q=([a,b])=>[a+o.x,b+o.z];
  const line=(a,b,w,y,c)=>{
    const len=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/len*w/2,nz=(b[0]-a[0])/len*w/2;
    facet(k,c,[[a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz],[a[0]-nx,y,a[1]-nz]]);
  };
  const apron=[[-363,-128],[-370,-413],[310,-425],[317,-133]].map(q);facet(k,0xc3b9a4,apron.map(([x,z])=>[x,.55,z]));
  for(const path of taxi)for(let i=1;i<path.length;i++){line(q(path[i-1]),q(path[i]),25,.5,0x6d7274);line(q(path[i-1]),q(path[i]),.9,.62,0xe2b93b);}
  const r=spot(p,147243,51535,-.8706),e=(u,v)=>at(r,u,v);
  line(e(-1520,0),e(1520,0),60,.62,0x53585b);
  for(const s of [-1,1]){
    line(e(-1500,s*28),e(1500,s*28),.9,.72,white);
    for(let i=0;i<8;i++)line(e(s*1492,-24.5+i*7),e(s*1462,-24.5+i*7),2.6,.74,white);
    for(const v of [-10,10])line(e(s*1190,v),e(s*1130,v),8,.74,white);
  }
  for(let i=0;i<48;i++)line(e(-1410+i*60,0),e(-1380+i*60,0),.9,.74,white);
  for(let i=0;i<(k.detail?51:26);i++)for(const s of [-1,1]){const [x,z]=e((i/(k.detail?50:25)-.5)*3000,s*31);k.box(0xffe2a0,x,.9,z,.7,.7,.7);}
  for(let i=0;i<14;i++){const u=-300+i*46,[x,z]=q([u,-150]),[a,b]=q([u,-215]);line([x,z],[a,b],.7,.68,0xe2b93b);}
  // Pier along the apron.
  const pier=q([-3,-96]),hall=q([0,0]);
  mass(k,rect(pier[0],pier[1],246,40),0,15,{style:'plain',wall:0xe9e6dc,roof:slope,parapet:0});
  glaze(k,rect(pier[0],pier[1],246.4,40.4),5,13.4,0x4d7484,8.4,4);
  k.box(slope,pier[0],15.8,pier[1],252,1.6,43);
  // Vaults that rise in three waves towards the entrance.
  mass(k,rect(hall[0],hall[1]-20,212,110),0,16,{style:'plain',wall:0xe4e0d4,roof:slope,parapet:0});
  glaze(k,rect(hall[0],hall[1]-20,212.4,110.4),4,15,0x4d7484,11,4.4);
  for(let i=0;i<10;i++){
    const u=hall[0]+(i-4.5)*21.2,m=Math.abs(i-4.5),len=112-(4.5-m)*9;
    k.shape(half,i%2?0xefe9dc:slope,u,16+(4.5-m)*.7,hall[1]-76+len/2,21,15,len,0);
    k.shape(half,slope,u,18+(4.5-m)*.9,hall[1]-62,17,20,26,0);
    if(k.detail){k.box(0x3f6272,u,20+(4.5-m)*.7,hall[1]-76+len+.2,12,3.4,.3);k.shape(ball,0x3f6272,u,27.8+(4.5-m)*.9,hall[1]-62,5,1.6,12);}
  }
  const wide=[hall[0]-1,hall[1]+75];
  mass(k,rect(...wide,132,116),0,17,{style:'plain',wall:0xe4e0d4,roof:slope,parapet:0});
  glaze(k,rect(...wide,132.4,116.4),4,15.4,0x4d7484,11.4,4.4);
  k.box(slope,wide[0],18,wide[1]+4,142,2,126);
  for(let i=0;i<13;i++)k.beam(0xd8b04a,[wide[0]+(i-6)*10.6,17,wide[1]+66],[wide[0]+(i-6)*10.6,3,wide[1]+60],.5);
  const face=wall(wide[0],wide[1]+67,0,130);
  sign(k,face,'BANDAR UDARA INTERNASIONAL JAWA BARAT KERTAJATI',18.1,1.7,'#1d4f6b',.4);
  // Raised drive in front of the doors, bridges to the aircraft, control tower.
  k.box(0xa8a59b,wide[0],5.4,wide[1]+80,190,1,14);for(let i=-4;i<=4;i++)k.box(0x9c998f,wide[0]+i*20,2.6,wide[1]+80,2,5.2,2);
  for(let i=0;i<7;i++){const u=pier[0]+(i-3)*34;k.box(0xdfe3e2,u,6.4,pier[1]-31,4,3.2,24);k.box(grey,u,6.2,pier[1]-43,6,3.6,6);k.box(grey,u,2.4,pier[1]-41,1.4,4.8,1.4);}
  const tower=spot(p,146003,51546);
  k.box(0xe9e6dc,tower.x,15,tower.z,7,30,7);k.box(0x3f6272,tower.x,31.6,tower.z,11,4,11);k.box(slope,tower.x,34.2,tower.z,12.4,1,12.4);
  if(k.detail){for(let i=0;i<10;i++)for(const s of [-1,1])k.tree(hall[0]+s*(92+i%3*9),hall[1]+60+i*9,6+i%3);}
}

// Patimban: quays, the yards for new cars and containers and the offices with
// green roofs. World places come from satellite imagery.
const paintwork=[0xeef0ef,0xc7cdd1,0x25292d,0xb3322c,0xeef0ef,0x6d767c],boxes=[0xb5452f,0x2e5f8f,0xd8a23a,0x3f7d5a,0xc9ccc8,0x7a3b3a];
const flat=(k,c,y,...points)=>facet(k,c,points.map(([u,v])=>[u,y,v]));
const along=(k,a,b)=>k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]));
function patimban(k,p){
  const {box,beam,detail}=k,ring=vec([[-588,93],[-609,291],[-612,388],[-615.5,756],[170,758],[615,755.8],[615.5,135],[249,129],[-75,127],[-73,-321],[-68,-758],[-567,-758],[-579,-154]]);
  mass(k,ring,-7,2.4,{style:'plain',wall:0x8c8a82,roof:0xb9b0a0,parapet:0});
  const yard=0x777b7d,line=0xdfe0dc;
  flat(k,yard,2.6,[-483,-147],[-338,-147],[-394,724],[-600,724],[-594,300],[-575,112]);
  flat(k,yard,2.6,[-380,132],[212,132],[212,520],[-380,628]);
  flat(k,0xc9c5ba,2.6,[-420,-352],[-100,-352],[-100,108],[-390,108]);
  flat(k,0x8f9290,2.6,[-560,-352],[-440,-352],[-440,-180],[-560,-180]);
  flat(k,0xcdc9bf,2.6,[222,148],[600,148],[600,740],[222,740]);
  flat(k,0xa59a86,2.6,[-550,-740],[-110,-740],[-110,-372],[-550,-372]);
  // Quay edges with bollards, and lanes between the yards.
  for(const [x,z,w,d] of [[270,137,690,9],[-71,-325,9,860],[606,445,9,610]])box(0xd9d5ca,x,2.75,z,w,.6,d);
  if(detail)for(let i=-6;i<=20;i++){box(0xe0b23a,i*30-20,3.4,134,2.2,1,1.2);if(i>=0&&i<15)box(0xe0b23a,-68.5,3.4,-740+i*52,1.2,1,2.2);}
  if(detail)for(const v of [230,330,430])box(line,-84,2.72,v,586,.1,1.2);
  for(const u of [-310,-160,-10,130])box(line,u,2.72,380,1.2,.1,480);
  // Cars ready for export.
  for(const [u,v,n,m,odd] of [[-233,178,13,9,0],[-233,282,13,9,1],[-85,180,13,9,3],[62,180,11,9,5],[-335,280,4,18,2],[-85,282,13,9,4],[62,380,11,9,1]]){
    if(!detail){for(let j=0;j<m;j+=3)box(paintwork[(j+odd)%2],u,3.2,v+(j-(m-1)/2)*8.6,n*9,1.5,9);continue;}
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)box(paintwork[(j*7+odd+(i*i*3+j)%5)%6],u+(i-(n-1)/2)*9.4,3.4,v+(j-(m-1)/2)*8.6,7.6,1.6,3.2);
  }
  // Container stacks in ten long rows.
  for(let i=0;i<10;i++)for(let j=0;j<(detail?9:3);j++){
    const n=detail?9:3,h=2.6*(1+(i*5+j*3)%4);
    box(boxes[(i*2+j*3+i*j)%6],-374+i*27,2.6+h/2,-110+(j-(n-1)/2)*171/n+15,12,h,171/n-1.4);
    if(detail&&h>5)box(boxes[(i+j*5+1)%6],-374+i*27,3.9,-110+(j-4)*19+15,12.2,2.5,17.8);
  }
  // Offices, customs and the halls beside them.
  const block=(u,v,w,d,h,roof)=>{box(0xf1efe7,u,2.4+h/2,v,w,h,d);hipped(k,u,v,w,d,2.4+h,Math.min(4,d*.22),roof,{over:1.4,cut:.7});for(const s of [-1,1])row(k,wall(u,v+s*d/2,s>0?0:pi,w),Math.round(w/8),4.4,5,h*.45,{color:pane});};
  for(const [u,v] of [[-330,650],[-241,651],[-150,650],[-238,693]])block(u,v,82,14,8,0x6fae9c);
  block(-8,686,56,46,11,0xe9ebe7);block(100,622,36,16,8,0xc9a35a);block(100,590,34,14,7,0x6fae9c);block(-10,590,40,18,7,0xdfe1dc);
  sign(k,wall(-241,658,0,82),'PELABUHAN PATIMBAN',9.2,2.3,'#1c4d7a',.4);
  trees(k,wall(-240,672,0,250),detail?16:6,detail?16:44,0,8);
  // Lamp masts.
  for(const [u,v] of [[-390,-20],[-250,-20],[-110,-20],[-390,-210],[-250,-210],[-380,200],[-160,230],[130,230],[-160,430],[130,430],[-500,150],[-500,420],[300,300],[480,300],[300,560],[480,560]])if(detail||u>0){beam(0xb9c0c2,[u,2.4,v],[u,32,v],.5);box(0xdfe5e6,u,32.6,v,5,1.2,5);}
  // The access bridge of a kilometre and the older trestle, both down to the shore.
  for(const [line,w] of [[[[-598.1, 1791.0], [-588.9, 741.9]],11],[[[200.5, 1916.1], [282.8, 1151.8], [281.2, 989.6], [154.9, 757.9]],6]])for(let i=1;i<line.length;i++){
    const [[a,b],[c,d]]=[line[i-1],line[i]],n=Math.hypot(c-a,d-b),deck=along(k,[a,b],[c,d]);
    deck(0xc9c5ba,0,2.2,0,n,.9,w);deck(0x6f7375,0,2.72,0,n,.12,w-1.6);
    for(const s of [-1,1])deck(0xe4e1d8,0,3.1,s*(w/2-.3),n,.9,.4);
    for(let j=1,m=Math.round(n/(detail?30:90));j<m;j++)deck(0xaaa69b,(j/m-.5)*n,-2,0,1.6,7.6,w*.7);
  }
  // Car carrier with its stern ramp down on the quay.
  const hull=vec([[-52,122],[-54,120],[-54,93],[-52,91],[112,91],[134,100],[140,106.5],[134,113],[112,122]]);
  mass(k,hull,-3,3,{style:'plain',wall:0x7a2f2b,roof:0x7a2f2b,parapet:0});mass(k,hull,3,11,{style:'plain',wall:0x24476b,roof:0x24476b,parapet:0});
  mass(k,hull,11,27,{style:'plain',wall:0xf3f3ee,roof:0xdfe3e1,parapet:1});
  for(const s of [-1,1])row(k,wall(28,106.5+s*15.5,s>0?0:pi,156),detail?26:9,20,2.2,1.3,{color:0x55707f});
  box(0xf6f6f2,100,29,106.5,16,5,27);row(k,wall(108,106.5,pi/2,27),7,29.2,2.6,1.6,{color:glassy});
  box(0x24476b,-34,30.5,106.5,9,8,7);box(0xf3f3ee,-34,31.5,106.5,9.2,1.6,7.2);
  facet(k,0x8b9499,[[-50,11,122.6],[-34,11,122.6],[-34,3.2,140],[-50,3.2,140]]);box(0x2f3a42,-42,7.2,122.4,16,7,.5);
}
const glassy=0x3f5f6d;

// Jatigede: a rock-fill crest of 1.7 km that bends twice, with the four gates
// of the spillway in it. Zero is 250 m above the sea and the lake is at ten.
const crest=[[140099,74816],[139918,74745],[139720,74662],[139637,74635],[139554,74628],[139308,74615],[139254,74615],[139203,74627],[139071,74672],[138934,74712],[138548,74818]];
function jatigede(k,p){
  const {detail}=k,line=crest.map(c=>local(p,...c)),run=[0];
  for(let i=1;i<line.length;i++)run.push(run[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));
  const on=s=>{let i=1;while(i<line.length-1&&run[i]<s)i++;const t=(s-run[i-1])/(run[i]-run[i-1]);return line[i].map((v,j)=>line[i-1][j]+(v-line[i-1][j])*t);};
  // Along and across the bent crest instead of straight on.
  const warp=(s,v)=>{const [a,b]=[on(Math.max(0,s-45)),on(Math.min(run.at(-1),s+45))],l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=on(s);return [c[0]-(b[1]-a[1])/l*v,c[1]+(b[0]-a[0])/l*v];};
  const bent={...k,ground:(s,v)=>k.ground(...warp(s,v)),m:Object.create(k.m,{vertex:{value:(s,y,v,...r)=>{const [a,b]=warp(s,v);k.m.vertex(a,y,b,...r);}}})};
  const rock=[0x7f796d,0x8b8478,0x787268],o=spot(p,139612,74632,pi-.03),mid=run.at(-1)-0;
  let gate=0,best=1e9;for(let s=0;s<mid;s+=4){const [a,b]=on(s),e=Math.hypot(a-o.x,b-o.z);if(e<best){best=e;gate=s;}}
  for(const [from,to] of [[0,gate-34],[gate+34,mid]]){
    embankment(bent,{from,to,top:15,width:12,up:{run:2.1,drop:6,colors:rock},down:{run:1.9,drop:9,colors:rock},road:0x6f7579});
    const n=Math.round((to-from)/(detail?24:80));
    for(let i=0;i<n;i++)for(const v of [-5.6,5.6]){
      const a=warp(from+(to-from)*i/n,v),b=warp(from+(to-from)*(i+1)/n,v);
      k.beam(0xe3e1d8,[a[0],15.8,a[1]],[b[0],15.8,b[1]],.3);
      if(detail&&i%2&&v>0){k.beam(0xaab0b0,[a[0],15,a[1]],[a[0],22,a[1]],.12);}
    }
  }
  // Concrete spillway: piers, radial gates and the chute down to the basin.
  const g=k.frame(o.x,o.z,o.yaw),q=(u,y,v)=>{const [a,b]=at(o,u,v);return [a,y,b];},grey=0xb9b5a8,pale=0xcfcbbd;
  g(grey,0,-18,-4,68,50,17);g(0x6f7579,0,14.4,-3,70,1.2,11);
  for(let i=0;i<5;i++){const u=(i-2)*16;g(pale,u,-4,8,3.4,38,30);g(pale,u,1,-17,3.4,28,12);}
  for(let i=0;i<4;i++){
    const u=(i-1.5)*16;
    for(let j=0;j<3;j++)facet(k,0x55646c,[q(u-6.3,-2+j*4,8-j*j*.9),q(u+6.3,-2+j*4,8-j*j*.9),q(u+6.3,2+j*4,8-(j+1)**2*.9),q(u-6.3,2+j*4,8-(j+1)**2*.9)],[0,.4,1]);
    if(detail)for(const s of [-1,1])k.beam(0xc23b30,q(u+s*6,3,8),q(u+s*6.4,5,19),.4);
  }
  const floor=[[8,-2,33],[24,-9,33],[60,-34,32],[104,-56,30],[190,-60,27],[268,-68,25],[304,-84,25],[330,-86,25]];
  for(let i=1;i<floor.length;i++){
    const [a,y,w]=floor[i-1],[b,h,x]=floor[i],foam=i===3||i===7;
    facet(k,i<3?0xa9a596:foam?0xeef3f0:0x4f6a63,[q(-w,y,a),q(w,y,a),q(x,h,b),q(-x,h,b)]);
    for(const s of [-1,1]){
      const t=i<4?11:14,b0=i<6?-12:-3,e=[[w,x,b0,b0],[w,x,t,t],[w+3,x+3,t,t],[w+3,x+3,b0,b0]].map(([m,n,c,d])=>[q(s*m,y+c,a),q(s*n,h+d,b)]);
      for(let j=1;j<4;j++)facet(k,j===2?pale:grey,[e[j-1][0],e[j-1][1],e[j][1],e[j][0]],j===2?[0,1,0]:[j===1?-s*Math.cos(o.yaw):s*Math.cos(o.yaw),0,0]);
    }
  }
  g(pale,0,-62,267,54,3,3);
  // Yellow gate house with maroon roofs on the piers, and its neighbours.
  const house=(u,v,w,d,y,h,roof=0x7a2430)=>{g(0xe0a93a,u,y+h/2,v,w,h,d);g(0x55302a,u,y+.6,v,w+.3,1.2,d+.3);const [a,b]=at(o,u,v);hipped(k,a,b,w,d,y+h,3.6,roof,{yaw:o.yaw,over:1.5,eave:0x5a1d25});for(const s of [-1,1]){const [m,n]=at(o,u,v+s*d/2);row(k,wall(m,n,o.yaw+(s>0?0:pi),w),Math.round(w/3.6),y+2,1.9,2.2,{color:pane,trim:0xf1ead8});}};
  house(0,15,66,9,15,5.4);
  g(pale,0,14.4,15,70,1.2,12);
  house(-28,-21,26,15,15,6);g(pale,-28,3,-21,28,24,17);
  g(0x2d62a6,-6,20,-13,1.2,10,1.2);g(0x2d62a6,4,20,-13,1.2,10,1.2);g(0x2d62a6,-1,25.4,-13,13,2.6,5);
  // Intake tower in the lake.
  const t=spot(p,139588,74686,pi-.03),f=k.frame(t.x,t.z,t.yaw);
  for(const a of [-1,1])for(const b of [-1,1])f(pale,a*4,-14,b*4,1.6,66,1.6);
  for(const y of [12,16.6])f(pale,0,y,0,11,.8,11);f(0xe0a93a,0,21,0,10,5,10);hipped(k,t.x,t.z,10,10,23.5,3,0x7a2430,{yaw:t.yaw,over:1.2});f(grey,0,15.4,26,2.4,.6,44);
}

const roundtree=(k,x,z,h,y=0)=>(y?raised(k,y):k).tree(x,z,h);
// A cube whose top is rounded on all four sides.
const cushion=new THREE.LatheGeometry([[1,0],[1,.45],[.95,.64],[.82,.82],[.6,.95],[.42,1],[0,1]].map(([r,y])=>new THREE.Vector2(r*Math.SQRT1_2,y)),4).rotateY(pi/4);
// Alun-alun of Sumedang: the Lingga monument of 1922 between old trees, and the
// great mosque with its green roofs in three tiers on the west side.
function alunSmd(low,p){
  // The square lies just above the grass of the map.
  const k=raised(low,.6);const {box,shape,detail}=k,stone=0xc2ab7f,rubble=0x6d6a61,lawn=0x6f974f,green=0x1f6b4a;
  mass(k,p.path,-.9,.22,{style:'plain',wall:0xcabda4,roof:0xcdbfa6,parapet:0});
  for(const [u,v,w,d] of [[-42,-36,34,38],[-46,22,24,18],[-44,42,28,22],[-2,-6,0,0],[52,-22,14,46],[43,36,22,22],[14,-46,56,9]])if(w)shape(drum,lawn,u,.3,v,w,.3,d);
  shape(drum,lawn,-4,.32,-2,48,.3,44);shape(drum,0xcdbfa6,-4,.42,0,25,.3,25);
  // Curved terraces in the north-east, a paved stage and flags in the south.
  for(let i=0;i<4;i++)shape(drum,i%2?0xb8a98d:0xdfd4bd,31+i*2,.35+i*.3,-24+i*1.4,30-i*7,.4+i*.35,26-i*6);
  box(0x8d8a83,-6,.5,42,26,.6,12);box(0xb8a98d,-6,.8,46,18,.6,5);
  if(detail)for(const u of [-25,-21,-17,14,18,22])k.beam(0xd8dcdb,[u,0,53],[u,9,53],.12);
  // Lingga: a round terrace, four stairs and a copper dome.
  const x=-4,z=0;
  shape(drum,0x4e7a3a,x,.75,z,20,1,20);shape(drum,rubble,x,1.5,z,14.6,2.4,14.6);shape(drum,stone,x,2.8,z,15,.35,15);
  const n=detail?32:0;
  for(let i=0;i<n;i++){const a=i*2*pi/n;if(Math.abs(Math.sin(2*a))<.36)continue;box(stone,x+7.1*Math.cos(a),3.5,z+7.1*Math.sin(a),.42,1.1,.42);}
  if(detail)for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=i*pi/2+.24+j*.27,q=t=>[x+7.1*Math.cos(t),4.15,z+7.1*Math.sin(t)];k.beam(stone,q(a),q(a+.27),.26);}
  for(let i=0;i<4;i++){
    const a=i*pi/2,f=wall(x+7*Math.sin(a),z+7*Math.cos(a),a,4),g=k.frame(f.x,f.z,a);
    steps(k,f,3.6,detail?7:3,2.9,-.4,.6);
    for(const s of [-1,1])k.beam(stone,[...at(f,s*2.1,.2)].flatMap((v,j)=>j?[3.1,v]:[v]),[...at(f,s*2.1,4)].flatMap((v,j)=>j?[.3,v]:[v]),.34);
    if(detail){g(0xf1f0ea,0,6.2,-3.72,2.3,1.3,.14);g(0x8a7b5c,0,4.3,-3.8,5.8,.12,.1);}
  }
  shape(cushion,stone,x,2.9,z,6.4,5,6.4);box(stone,x,8,z,3.6,.9,3.6);shape(ball,0xa86f5c,x,8.4,z,2.7,2.7,2.7);
  {const k=low,{shape}=k;
  // Great mosque: it faces east, towards the square.
  const m=spot(p,120028.5,75000.5,pi/2),g=k.frame(m.x,m.z,m.yaw),h=(w,d,y,r,c)=>hipped(k,m.x,m.z,w,d,y,r,green,{yaw:m.yaw,over:1.3,cut:c,eave:0xe9efe6});
  g(0xd9d4c8,0,.5,3,50,1,44);
  g(white,0,3.6,0,31,5.4,31);h(31,31,6.4,6.6,.6);
  g(white,0,13.4,0,12.4,1.5,12.4);h(12.4,12.4,14.1,4,.62);g(white,0,18.5,0,5.6,1.3,5.6);h(5.2,5.2,19,4,1);
  const [a,b]=[m.x,m.z];shape(ball,0xd8a83a,a,23.4,b,1,1,1);k.beam(0xd8a83a,[a,23,b],[a,25.2,b],.14);
  if(detail)for(const w of [12.5,5.7])for(let i=0;i<4;i++)row(k,wall(a+w/2*Math.sin(i*pi/2),b+w/2*Math.cos(i*pi/2),i*pi/2,w),w>9?6:3,w>9?12.9:18.2,w/9,.8,{color:pane});
  // Wide porch with white arches on brown columns.
  g(white,0,6.6,15.5,46,2,15);g(0xe6e1d4,0,7.7,15.5,46.6,.4,15.6);g(0x3a3b36,0,3.3,9.6,44,4.6,.6);
  const [c,e]=at(m,0,22.8);
  row(k,wall(c,e,m.yaw,46),11,1.1,3.5,4.7,{geo:round,color:0x4a3a30,step:4.1});
  for(let i=0;i<12;i++){const u=(i-5.5)*4.1;g(0x6b3324,u,2.4,23.2,.7,2.8,.7);if(detail)g(white,u,4.3,23.2,1.1,1,.9);}
  sign(k,wall(c,e,m.yaw,46),'MASJID AGUNG SUMEDANG',6.8,1.05,'#a8783a',.4);
  for(const s of [-1,1]){const [u,v]=at(m,s*19,15.5);hipped(k,u,v,7,7,8,3.4,green,{over:.5,eave:0xe9efe6});shape(ball,0xd8a83a,u,11.6,v,.5,.8,.5);}
  }
  // Old trees.
  for(const [u,v,t] of [[-52,-45,13],[-38,-48,14],[-28,-38,13],[-50,-28,12],[-36,-24,12],[-20,-50,10],[-24,-14,11],[-20,8,12],[-8,-20,13],[8,-18,13],[16,-4,12],[12,14,12],[-6,20,12],[-54,24,11],[-42,28,12],[-50,44,13],[-36,46,12],[50,-42,11],[36,-48,11],[20,-48,11],[4,-50,11],[53,-28,11],[52,-12,11],[53,4,10],[48,30,12],[38,42,11],[52,20,10]])if(detail||t>12)roundtree(k,u,v,t);
}

// Srimanganti of 1706 with its arcade under a low metal roof, and the wooden
// Bumi Kaler behind it.
function geusan(k,p){
  const {box,detail}=k,wood=0x7b4a2f,metal=0x6f8f84,dadoes=0x3a3d3c;
  // The front, +z, looks west to the drive.
  box(white,0,2.7,3,30,5,32);box(dadoes,0,.6,3,30.3,1.2,32.3);box(white,0,2.7,-13,24,5,16);box(dadoes,0,.6,-13,24.3,1.2,16.3);
  hipped(k,0,7,29,17,5.2,6.2,clay,{over:.8});hipped(k,0,-9,24,27,5.2,5.6,0xb5532f,{over:.8});
  // Arcade: broad arches between stout round columns.
  const f=wall(0,19,0,30);
  row(k,f,8,1,2.7,3,{geo:round,color:dark,trim:white,step:3.6});
  facet(k,metal,[[-16.4,5.5,14],[16.4,5.5,14],[16.4,3.9,21.8],[-16.4,3.9,21.8]]);facet(k,0x55706a,[[-16.4,5.3,14],[16.4,5.3,14],[16.4,3.7,21.8],[-16.4,3.7,21.8]],[0,-1,0]);
  box(0x8d5a3a,0,3.75,21.7,32.8,.25,.16);
  if(detail)for(let i=-4;i<=4;i++){k.shape(drum,white,i*3.6,1.9,19.5,.9,3.8,.9);k.shape(drum,dadoes,i*3.6,.5,19.5,1.3,1,1.3);}
  // Windows with green sun roofs along both sides.
  for(const s of [-1,1]){
    const w=wall(s*15,3,s*pi/2,30),g=k.frame(w.x,w.z,w.yaw);
    row(k,w,5,1.5,1.7,2.6,{color:0x3f5a4c,trim:0xffffff,step:5.6});
    for(let i=-2;i<=2;i++){const q=(u,o,y)=>{const [a,b]=at(w,u,o);return [a,y,b];};facet(k,metal,[q(i*5.6-1.6,.1,4.7),q(i*5.6+1.6,.1,4.7),q(i*5.6+1.6,1.6,3.8),q(i*5.6-1.6,1.6,3.8)]);}
    g(0x6b6f6a,0,.25,.9,31,.5,1.6);
  }
  // Red and white sign at the corner of the ramp.
  k.frame(16.8,20.6,.5)(0xc8332b,0,2.6,0,1.9,4.6,.3);k.frame(16.8,20.6,.5)(0xf1efe8,-.25,2.2,.2,1.2,3.6,.2);box(0x9b9a94,13,.45,22.6,8,.5,1.8);
  sign(k,wall(0,21.8,0,32),'MUSEUM PRABU GEUSAN ULUN',4.65,.8,'#f7f3e4',.2);
  // Pavilions and old trees of the garden, after satellite imagery.
  for(const [X,Z,w,d,h] of [[120192,75189,11.6,18.5,3.6],[120212,75183.5,17,11.6,3.6],[120238,75207,15,8.4,3.2],[120239,75153.5,6.6,6.6,2.8],[120186.6,75131,5,19,3]]){
    const o=spot(p,X,Z,0),g=k.frame(o.x,o.z,o.yaw);
    g(0xa9a79c,0,.2,0,w,.4,d);
    if(w>7){g(white,0,h/2,0,w-2,h,d-2);g(dadoes,0,.5,0,w-1.8,1,d-1.8);for(const s of [-1,1])row(k,wall(...at(o,0,s*(d/2-1)),o.yaw+(s>0?0:pi),w-2),Math.round(w/4),1.2,1.5,1.9,{color:0x4aa278,trim:wood});}
    for(const a of [-1,1])for(const b of [-1,1])g(wood,a*(w/2-.3),h/2,b*(d/2-.3),.28,h,.28);
    hipped(k,o.x,o.z,w,d,h,Math.min(w,d)*.3,clay,{yaw:o.yaw,over:.4,eave:0x6b4630});
  }
  for(const [i,[X,Z]] of [[195,132],[194,152],[196,166],[204,170],[230,162],[232,140],[246,150],[246,168],[234,176],[246,186],[232,192],[244,196],[204,197],[186,207],[192,216],[180,214],[204,222],[216,212],[222,226],[186,230],[208,234],[238,232],[250,216],[178,226]].entries())if(detail||i%3===0){const o=spot(p,120000+X,75000+Z,0);k.tree(o.x,o.z,7+i*5%4);}
  // Bumi Kaler, a teak house on short posts.
  const o=spot(p,120213,75150.5,pi),g=k.frame(o.x,o.z,o.yaw);
  g(0xa9a79c,0,.35,0,22,.7,20);g(0xd9c39a,0,2.9,-1,18,4,15);g(wood,0,1.2,-1,18.3,.6,15.3);
  hipped(k,o.x,o.z,20,18,4.9,4.6,clay,{yaw:o.yaw,over:.9,eave:0x6b4630});
  for(let i=0;i<(detail?7:4);i++)g(wood,(i/(detail?6:3)-.5)*19,2.8,8.8,.35,4.2,.35);
  for(const [v,t] of [[6.5,0],[-8.5,pi]])row(k,wall(...at(o,0,v),o.yaw+t,18),5,1.3,1.6,2.7,{color:0x4c6b57,trim:wood});
}

// Astana Gunung Sembung: white split gates, the porch below the hill where
// plates from China cover the wall, and terraces up to the tomb.
function astana(k,p){
  const {box,shape,detail}=k,lime=0xf3f1ea,old=0xd9d6ca,to=(x,z,yaw)=>spot(p,x,z,yaw);
  const hill=to(188687,54165),court=0xb9ab95;
  mass(k,p.path,-.3,.15,{style:'plain',wall:0x8a8d62,roof:0x73834c,parapet:0});
  // Paving in front of the porch and up to the gate.
  facet(k,court,[[-30,.3,42],[32,.3,42],[32,.3,54],[-30,.3,49]]);facet(k,court,[[20,.32,54],[32,.32,54],[31,.32,76],[22,.32,74]]);
  // The wooded hill in three steps with white walls.
  for(const [w,d,y,h] of [[70,74,0,4.6],[52,54,4.6,4.4],[33,33,9,3.4]]){
    shape(slope,0x5d7a3e,hill.x,y+h/2,hill.z,w,h,d);
    const n=detail?28:8,a=w*.43,b=d*.43;
    for(let i=0;i<n;i++){const q=t=>[hill.x+a*Math.cos(t),y+h+.4,hill.z+b*Math.sin(t)],t=i*2*pi/n;if(Math.abs(Math.atan2(Math.cos(t),Math.sin(t)))>.16)k.beam(lime,q(t),q(t+2*pi/n),.5);}
  }
  // Stairs from the porch to the tomb.
  for(let i=0;i<(detail?24:8);i++){const n=detail?24:8,t=(i+.5)/n;box(old,hill.x,(1-t)*12.4+.2,hill.z+12+t*26,4,.7,27/n+.3);}
  // The tomb below a grey roof in two tiers.
  const top=raised(k,12.4),j=k.frame(hill.x,hill.z,0);
  top.box(lime,hill.x,.4,hill.z,16,.8,16);top.box(lime,hill.x,2.6,hill.z-1,9.4,4,9.4);
  for(const a of [-1,0,1])for(const b of [-1,1]){j(teak,a*5.8,14.8,b*5.8,.35,4.4,.35);}
  hipped(k,hill.x,hill.z,13,13,17,2.6,0x77736c,{over:1,cut:.5,eave:teak});hipped(k,hill.x,hill.z,7,7,19.6,3.6,0x77736c,{over:.4,eave:teak});shape(ball,0xd8b04a,hill.x,23.6,hill.z,.7,1.2,.7);
  const house=to(188673,54177);top.box(lime,house.x,0,house.z,7,5,6);
  // Porch: open halls on teak posts below long tiled roofs.
  const hall=(x,z,w,d,y,r,turn=0)=>{
    const o=to(x,z),a=o.x,b=o.z;hipped(k,a,b,turn?d:w,turn?w:d,y,r,turn?0xa04a30:clay,{over:1,eave:teak,yaw:turn?pi/2:0});
    const n=Math.max(1,Math.round(w/(detail?4:12)));for(let i=0;i<=n;i++)for(const s of [-1,1])box(teak,a+(i/n-.5)*(w-1),y/2,b+s*(d/2-.5),.36,y,.36);
    box(0xcbbfa8,a,.4,b,w,.5,d);
  };
  hall(188721,54222.5,20.6,15,4.6,4.4);hall(188736.6,54219,10.3,18.6,5,3.8,1);hall(188707.4,54227,7.8,15,4.4,2.8,1);hall(188692,54230.5,12,8,4,2.4);hall(188677.5,54236,18,8,4,3);
  // White wall with the gate Pasujudan; saucers and plates in rows.
  const w=to(188718,54221.5),face=(u,y,s,c,out=.4)=>k.shape(dish,c,w.x+u,y,w.z+out,s,s,.24);
  box(lime,w.x+4,2.6,w.z,46,4.6,.7);box(lime,w.x,5,w.z,14,1.2,.8);box(lime,w.x,2.9,w.z+.2,5.4,5.4,.8);
  box(0x4a2d22,w.x,2.4,w.z+.7,2.7,4.2,.24);for(const [s,h] of [[1.9,.5],[1.1,1]])box(0x4a2d22,w.x,4.5+h/2,w.z+.7,s,h,.24);
  if(detail)for(let i=0;i<52;i++){const u=-18.4+(i%26)*1.72,y=i<26?3.7:2.5;if(Math.abs(u)>3)face(u,y+.3*Math.sin(i*2.4),.7+.3*(i%3),[0x2f5f98,0x4f86a8,0x6b8f55,0xb58a3a,0x355d86][i%5]);}
  for(const s of [-1,1]){box(old,w.x+s*11,1.1,w.z+.8,16,.5,1);shape(ball,0x54504a,w.x+s*3.6,1.2,w.z+1.4,1.3,1.7,1.3);}
  // Split gate at the head of the street, white with blue-grey balls.
  const e=to(188741.5,54259,0),g=k.frame(e.x,e.z,e.yaw);
  const knob=(u,y,r)=>{if(!detail)return;const [a,b]=at(e,u,0);shape(ball,0x8ba0ab,a,y,b,r,r,r);};
  for(const s of [-1,1]){
    for(const [i,[y,h,a,b]] of [[0,1.3,2.6,2.6],[1.3,1.6,2,2],[2.9,.4,2.8,2.6],[3.3,1.5,1.7,1.7],[4.8,.4,2.5,2.3],[5.2,.9,1.4,1.5],[6.1,.35,1.8,1.8],[6.45,.7,.9,1]].entries())g(i%2&&i>1?lime:i?old:lime,s*(1.4+a/2),y+h/2+.15,0,a,h,b);
    knob(s*1.95,7.7,.8);
    // Lower side pillars with round ears, and the wall to them.
    for(const [y,h,a] of [[0,1.6,1.9],[1.6,1.2,1.4],[2.8,.35,2],[3.15,.6,1.1]])g(lime,s*6.2,y+h/2+.15,0,a,h,a);
    knob(s*6.2,4.5,.6);{const [a,b]=at(e,s*4.9,.1);shape(ring,old,a,2.7,b,1.7,1.7,1.7,e.yaw);}
    g(lime,s*4.6,1.2,0,2.6,2,.7);
  }
  // White graves and the frangipani of the lower yard.
  if(detail)for(let i=0;i<34;i++){const u=-26+(i%9)*5+(i%2),v=45+Math.floor(i/9)*4.4;if(u<16&&v<49+(u+30)*.32)box(i%3?lime:0xa6a294,u,.6,v,.8,.9,1.9);}
  const n=detail?46:11;
  for(let i=0;i<n;i++){
    const a=i*2.4,r=.5+.5*((i*7)%n)/n,u=hill.x+Math.cos(a)*r*35,v=hill.z+Math.sin(a)*r*37;
    if(Math.abs(u-hill.x)<4.6&&v>hill.z||r<.56&&Math.sin(a)>.2)continue;
    roundtree(k,u,v,7.5+i%4,r>.86?3.2:r>.66?6.8:9.2);
  }
  for(const [u,v,h] of [[-22,47,9],[-10,53,9],[4,52,10],[12,61,9]])roundtree(k,u,v,h);
}
const slope=new THREE.CylinderGeometry(.41,.5,1,28),dish=new THREE.CylinderGeometry(.5,.36,1,12).rotateX(pi/2),ring=new THREE.LatheGeometry([0,1,2,3,4,5,6].map(i=>new THREE.Vector2(.36+.14*Math.cos(i*pi/3),.14*Math.sin(i*pi/3))),14).rotateX(pi/2);

// Linggarjati: the white house of November 1946 on its stone plinth, with
// green shutters, tiled hips and the pond in front of the steps.
function linggar(k,p){
  const {box,detail}=k,stone=0x8d9088,shutter=0x4aa278,roof=0x8a4a35;
  const part=(x,z,w,d,h,r,y=1)=>{
    box(stone,x,.7,z,w+.3,1.4,d+.3);box(white,x,y+h/2,z,w,h,d);hipped(k,x,z,w,d,y+h,r,roof,{over:1.1,eave:0xe9e4d6});
  };
  part(.5,-1,18,20,4.8,4.6);part(-5,5.5,11,13,4.5,3.6);part(7.2,-5,11,10,4.5,3.4);part(-8,2,9,11,4.3,2.8);
  part(5,6,8,9,4.3,2.8);
  // Service wings behind the house.
  for(const [X,Z,a,w,d,e=0] of [[181454.39,77384.02,1.4201,15.2,5.3],[181447.73,77381.12,1.4188,11.2,5],[181462.82,77366.52,3.0818,13,4.4,2]]){
    const o=spot(p,X,Z,a),g=k.frame(o.x,o.z,o.yaw),[u,v]=at(o,0,e);
    g(white,0,1.7,e,w,3.4,d);g(stone,0,.5,e,w+.2,1,d+.2);hipped(k,u,v,w,d,3.4,1.9,roof,{yaw:o.yaw,over:.4,eave:0xe9e4d6});
    for(const s of [-1,1]){const [m,n]=at(o,0,e+s*d/2);row(k,wall(m,n,o.yaw+(s>0?0:pi),w),4,1.4,1.2,1.4,{color:shutter,trim:0xffffff});}
  }
  const open=(f,n,w)=>row(k,f,n,2.5,w,1.9,{color:shutter,trim:0xffffff});
  open(wall(-5,12,0,11),3,1.9);open(wall(5,10.5,0,8),2,2);open(wall(12.7,-5,pi/2,10),2,2);open(wall(9,6,pi/2,9),2,1.8);open(wall(-12.5,2,-pi/2,11),3,1.8);open(wall(-10.5,8,-pi/2,6),1,1.8);open(wall(.5,-11,pi,18),5,1.7);
  // Veranda and yellow steps in the corner between the wings.
  box(stone,.8,.65,14,25,1.3,4.6);box(0xcfcabd,.8,1.35,14,25,.12,4.6);
  if(detail)for(let i=0;i<=20;i++)if(i<7||i>9)box(0xdcd8cb,-11.6+i*1.24,1.8,16.1,.3,.8,.3);
  for(const [u,w] of [[-7.8,7.2],[6.4,13]])box(0xdcd8cb,u,2.25,16.1,w,.18,.45);
  row(k,wall(.5,9.2,0,3),1,1.4,2.2,3,{color:shutter,trim:0xffffff});
  steps(k,wall(-1.6,16.3,0,3),2.8,5,1.3,0,.5);box(0xd9a83a,-3.4,.9,17.4,.4,1.3,2.6);box(0xd9a83a,.2,.9,17.4,.4,1.3,2.6);
  // Oval pond, the path and the palms of the garden.
  k.shape(drum,0x7b9b55,0,.1,24,25,.16,13);k.shape(drum,stone,-5.5,.4,24.5,12,.6,7.6);k.m.shape(drum,0x3f7f80,-5.5,.62,24.5,10.6,.3,6.2,0,true);k.shape(drum,0x5d8a43,-5.5,.9,24.5,3,.5,2);
  box(0xc9bfa8,2.6,.24,24.4,2.2,.14,12.6);
  const palm=(u,v,h)=>{k.beam(0x6f5a45,[u,0,v],[u,h,v],.42);const n=detail?14:6;for(let i=0;i<n;i++){const a=i*2*pi/n,q=(r,y)=>[u+Math.cos(a)*r,h+y,v+Math.sin(a)*r];k.beam(0x4f7f3b,q(0,0),q(2,1),.22);k.beam(0x5c8c43,q(2,1),q(3.8,-.5),.2);}};
  palm(-1.4,20.6,6.2);k.tree(10.4,26,7);k.tree(-11.4,29,6);
  for(const [u,v] of [[-11,18.6],[6,19.4],[9.6,19.4],[5.4,28.6],[-9,29.4]])shrub(k,u,0,v,1.7);
}

// Balongan: tanks after the map, spheres for gas, process units between their
// roads and the flares by the sea. Heights are estimates.
const tanks='124,-327,44 -148,-529,41,1 -155,-665,41,1 131,-202,41 252,-208,41 -134,-329,40,1 -127,-175,40,1 219,-601,35 -310,625,34 228,-496,34 -392,628,34 236,-366,32,1 213,-702,31,1 -58,-670,29,1 -608,-332,29,1 -613,-408,29,1 -49,-535,28,1 -450,-600,27 -629,-639,27,1 -452,-685,27 -388,-687,27 -381,-607,27,1 -702,-634,27,1 -703,-706,27 -633,-710,27 -370,-372,25,1 -417,-86,25 -421,-184,25 -349,-90,25 -356,-189,25 -636,-106,22 -574,-110,22 -621,-511,21 -681,-509,21 -242,613,19 -674,-26,18 -568,-35,18 -620,-33,18 -624,-565,15 -686,-560,15 -575,-209,12 -670,-390,12 -704,-388,12 -606,-205,12 -700,-343,12 -665,-345,12 -608,-237,12 -576,-239,12 -69,-918,10,2 -160,-876,10,2 -69,-884,10,2 -184,-875,10,2 -36,-919,10,2 -186,-837,10,2 -213,-840,10,2 -128,-841,10,2 -158,-840,10,2 -67,-850,10,2 -36,-885,10,2 0,-887,10,2 2,-854,10,2 -216,-872,10,2 -124,-879,10,2 -34,-852,10,2 -380,-554,9 -347,-242,8 -290,58,8 -287,38,8 -260,54,6';
const units=[[-618,102,23,119],[-541,105,19,110],[-475,148,40,49],[-476,319,21,103],[-366,120,60,130],[-270,130,46,120],[-107,60,40,110],[-30,80,38,120],[-150,362,70,24],[-307,444,75,29],[-117,460,40,64],[-174,456,30,56],[-582,360,40,48],[-245,320,60,60],[60,470,50,60]];
function kilang(k,p){
  const {box,beam,shape,detail}=k,steel=0x9aa3a6,silver=0xc6cccd,rust=0x9d8877;
  const parts=tanks.split(' ').map(t=>t.split(',').map(Number));
  for(const [u,v,r,kind] of parts){
    if(kind===2){
      if(!detail){shape(crown8,0xe3e7e6,u,r,v,2*r,2*r,2*r);continue;}
      for(let i=0;i<4;i++){const a=(i+.5)*pi/2;box(silver,u+Math.cos(a)*r*.8,r*.6,v+Math.sin(a)*r*.8,.7,r*1.2,.7);}
      shape(sphere,0xe3e7e6,u,r+2,v,2*r,2*r,2*r);continue;
    }
    const h=r>16?14:r>10?12:9;
    if(detail&&r>12)box(0x8f7d62,u,.2,v,2*r+9,.4,2*r+9);shape(detail?kerb:tube,kind?(detail?0xd8d2c6:0xb99a82):0xeff0ec,u,h/2,v,2*r,h,2*r);
    if(detail)shape(kerb,kind?0xa86f4e:0xf7f7f3,u,h+.1,v,2*r-1,kind?.5:1,2*r-1);
    if(detail&&r>16){const q=(t,y)=>[u+Math.cos(t+u)*(r+.7),y,v+Math.sin(t+u)*(r+.7)];beam(steel,q(0,0),q(.4,h/2),.4);beam(steel,q(.4,h/2),q(.8,h),.4);}
  }
  const vessel=(u,v,r,h,c=silver)=>{if(!detail)return box(c,u,h/2+r/2,v,1.8*r,h+r,1.8*r);shape(tube,c,u,h/2,v,2*r,h,2*r);shape(sphere,c,u,h,v,2*r,2*r,2*r);if(detail)for(const y of r>1.5?[.5,.85]:[])shape(tube,steel,u,y*h,v,2*r+2.4,.4,2*r+2.4);box(steel,u+r+.6,h/2,v,.6,h,.6);};
  const frame=(u,v,w,d,h)=>{if(!detail)return box(0xa79a8e,u,h/2,v,w,h,d);const n=Math.round(h/7);for(const a of [-1,1])for(const b of [-1,0,1])box(rust,u+a*w/2,h/2,v+b*d/2,.8,h,.8);for(let i=1;i<=n;i++)box(i%2?steel:rust,u,i*h/n,v,w+1,.7,d+1);if(detail)for(let i=0;i<n;i++)shape(lying,silver,u,Math.max(w*.27,(i+.45)*h/n),v,w*.6,w*.5,d*.7);};
  units.forEach(([u,v,w,d],j)=>{
    box(0xaeaba3,u,.2,v,w+6,.4,d+6);
    const n=Math.max(2,Math.round(d/26)),wide=w>d;
    const m=wide?Math.max(2,Math.round(w/26)):n;
    for(let i=0;i<m;i++){
      const s=((i+.5)/m-.5)*(wide?w:d),a=u+(wide?s:-w*.18),b=v+(wide?-d*.18:s),e=(i*5+j*3)%4,x=u+(wide?s:w*.3),z=v+(wide?d*.3:s);
      if(e<2)frame(a,b,8,13,14+(i*7+j*5)%3*7);else shape(lying,silver,a,5,b,6,6,15);
      vessel(x,z,2.1+(i+j)%3*.8,26+(i*11+j*7)%5*6.5,(i+j)%3?silver:0xe3e5e1);
      if(detail)vessel(x+4,z+5,1.1,15+(i*3+j)%4*4);
    }
    // Furnace with its own stack.
    if(j%3===0){box(0x8b8178,u,7,v+(wide?0:d/2-6),10,9,8);vessel(u,v+(wide?0:d/2-6),1.2,34,0xb7b0a4);}
  });
  // Catalytic cracker: the reactor beside the wide regenerator.
  frame(-134,328,18,20,42);vessel(-122,316,6,46,0xd5d8d5);vessel(-146,314,3.6,58,0xe3e5e1);beam(silver,[-146,56,314],[-122,50,316],1.5);beam(silver,[-122,34,316],[-108,14,330],1.3);
  // Pipe racks along the roads.
  for(const [a,b,c,d] of [[-232,-900,-215,-330],[-502,-760,-470,205],[-640,222,150,190],[-227,178,-196,408],[-62,175,-22,405]]){
    const l=Math.hypot(c-a,d-b),yaw=Math.atan2(-(d-b),c-a),f=k.frame((a+c)/2,(b+d)/2,yaw),n=Math.round(l/36);
    if(!detail){f(silver,0,5.6,0,l,1,8);continue;}
    for(let i=0;i<5;i++)f([silver,0xe0b23a,steel,silver,0xb9643f][i],0,5.2+i%2*1.3,(i-2)*1.7,l,.8,.9);
    for(let i=0;i<=n;i++)f(rust,(i/n-.5)*l,2.5,0,.7,5,9);
  }
  for(const [a,b,c,d] of [[158,150,359,349],[158,140,521,330],[158,130,671,206]])for(const o of [0,2.4])beam(silver,[a,2.4,b+o],[c,2.4,d+o],.7);
  // Halls, offices and boilers.
  for(const [u,v,w,d,h] of [[-13,-44,60,60,11],[-134,-37,46,64,11],[-192,-36,40,62,10],[-88,-38,36,62,10],[-285,486,116,20,12],[-239,762,88,24,8],[-588,-820,30,34,9]]){box(0xe6e7e2,u,h/2,v,w,h,d);pitched(k,u,v,w+1,d+1,h,3,0xd3d9da);}
  // Striped chimneys of the power house and the heaters.
  for(const [u,v,h] of [[-346,535,52],[-308,538,52],[-262,535,52],[-227,527,52],[-129,383,46],[-171,383,46],[13,520,38],[21,518,38],[38,517,38],[55,517,38]])if(!detail)box(h>40?0xd07a66:0xc4c8c6,u,h/2,v,4,h,4);else for(let i=0;i<5;i++)shape(tube,i%2?0xf2f1ec:h>40?0xc4432f:0xb9bfbf,u,(i+.5)*h/5,v,5.4-i*.6,h/5,5.4-i*.6);
  // Flares: slim stacks held by guys, with the flame on top.
  for(const [u,v,h] of [[359,349,64],[521,337,76],[671,206,76]]){
    for(let i=0;i<6;i++)shape(tube,i%2?0xf2f1ec:0xc4432f,u,(i+.5)*h/6,v,2.6,h/6,2.6);
    for(let i=0;i<3;i++){const a=i*2*pi/3+.4;beam(steel,[u,h*.8,v],[u+Math.cos(a)*16,0,v+Math.sin(a)*16],.22);}
    k.m.shape(ball,0xf59a2c,u,h+5,v,4.6,11,4.6,0,false,true);k.m.shape(ball,0xffd36a,u+1,h+3.6,v,3,6,3,0,false,true);
  }
}
const crown8=new THREE.IcosahedronGeometry(.5,0),kerb=new THREE.CylinderGeometry(.5,.5,1,16),sphere=new THREE.SphereGeometry(.5,8,6),tube=new THREE.CylinderGeometry(.5,.5,1,8),lying=new THREE.CylinderGeometry(.5,.5,1,8).rotateX(pi/2);

const crb='Cirebon';
export const rows=[
  {id:'balaiCrb',group:crb,name:'Balai Kota Cirebon',kind:'culture',h:20,pad:10,draw:balai,view:{zoom:110,bearing:78,pitch:28}},
  {id:'stasiunCrb',group:crb,name:'Stasiun Cirebon · Kejaksan',kind:'transit',h:25,pad:22,parts:['stasiunCrbPeron'],keep:(u,v)=>v<0&&v>-34&&Math.abs(u)<74||u<-60&&v<-4&&v>-42,draw:stasiun,view:{zoom:130,bearing:92,pitch:26}},
  {id:'kasepuhan',plan:'sitiInggil',group:crb,name:'Keraton Kasepuhan',kind:'culture',h:15,pad:14,parts:['keratonHall'],keep:(u,v)=>Math.abs(u)<9&&v>0&&v<190||Math.abs(u)<30&&Math.abs(v)<28,draw:keraton,view:{zoom:120,bearing:160,pitch:36}},
  {id:'taqwa',group:crb,name:'Masjid Raya At-Taqwa Cirebon',kind:'culture',h:65,pad:12,parts:['taqwaHall','taqwaMinaret'],draw:taqwa,view:{zoom:190,bearing:120,pitch:26}},
  {id:'sunyaragi',group:crb,name:'Gua Sunyaragi',kind:'culture',h:12.5,pad:6,draw:sunyaragi,view:{zoom:110,bearing:14,pitch:30}},
  {id:'batCrb',plan:'bat',group:crb,name:'Gedung BAT Cirebon',kind:'culture',h:20,pad:8,draw:bat,view:{zoom:175,bearing:48,pitch:32}},
  {id:'ciptaRasa',group:crb,name:'Masjid Agung Sang Cipta Rasa',kind:'culture',h:18,pad:12,keep:(u,v)=>Math.abs(u)<37&&Math.abs(v)<31,draw:ciptaRasa,view:{zoom:105,bearing:62,pitch:34}},
  {id:'kertajati',group:crb,name:'Bandara Kertajati · BIJB',kind:'transit',h:38,pad:12,parts:['kertajatiRunway'],draw:kertajati,view:{zoom:520,bearing:62,pitch:34}},
  {id:'pelabuhanPatimban',group:'Cianjur, Purwakarta dan Subang',name:'Pelabuhan Patimban',kind:'transit',h:37,pad:30,parts:['patimbanJembatan','patimbanDermaga'],minY:-9,draw:patimban,view:{zoom:900,bearing:200,pitch:34,scaled:false}},
  {id:'jatigede',base:250,group:crb,name:'Bendungan Jatigede',alias:['Waduk Jatigede'],kind:'landmark',h:28,pad:20,minY:-120,draw:jatigede,view:{zoom:620,bearing:158,pitch:28,scaled:false}},
  {id:'alunSumedang',group:crb,name:'Alun-Alun Sumedang · Monumen Lingga',alias:['Masjid Agung Sumedang','Monumen Lingga'],kind:'culture',h:26,pad:3,parts:['masjidSmd'],draw:alunSmd,view:{zoom:150,bearing:58,pitch:34}},
  {id:'geusanUlun',group:crb,name:'Museum Prabu Geusan Ulun',alias:['Gedung Srimanganti'],kind:'culture',h:12.5,pad:2,parts:['bumiKaler','geusanTaman'],draw:geusan,view:{zoom:72,bearing:-122,pitch:24}},
  {id:'astanaGunungJati',group:crb,name:'Makam Sunan Gunung Jati',alias:['Astana Gunung Sembung'],kind:'culture',h:27,pad:3,draw:astana,view:{zoom:150,bearing:22,pitch:30}},
  {id:'kilangBalongan',group:crb,name:'Kilang Balongan',alias:['Pertamina RU VI Balongan'],kind:'landmark',h:92,pad:5,draw:kilang,view:{zoom:680,bearing:28,pitch:30,scaled:false}},
  {id:'linggarjati',group:crb,name:'Gedung Perundingan Linggarjati',alias:['Museum Linggarjati'],kind:'culture',h:11,pad:3,parts:['linggarB','linggarC','linggarD'],draw:linggar,view:{zoom:52,bearing:62,pitch:24}}
];
export const stationSites={'ka:CN':'stasiunCrb'};
