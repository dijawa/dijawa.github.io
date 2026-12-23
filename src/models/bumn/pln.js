import { emblem, fence, flags, grow, guardPost, mass, paint, plant, rect, walls, wordmark } from './kit.js';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py.
export const plans={
  plnPusat_main:[-3482.5,6535.6,0.008,83.3,23.6,63,[[-36.1,-11.8,35.1,-11.8,35.1,-9.4,41.6,-9.4,41.5,9.5,36.1,9.4,36.1,11.8,-37.5,11.8,-37.5,8.8,-41.6,8.8,-41.5,-9.5,-36.1,-9.4]]],
  plnPusat_side:[-3536.5,6582.2,0.0,79.6,23.0,5,[[-36.2,-10.3,39.8,-11.5,39.8,11.5,-39.8,11.5,-36.2,9.1]]],
  plnPusat_link:[-3479.2,6574.1,-1.5596,53.6,35.7,5,[[-26.8,-17.8,19.8,-17.8,19.7,-10.7,26.8,-10.6,26.5,17.8,-26.6,17.8]]],
  plnPusat_hall:[-3575.1,6540.9,-1.5708,30.1,29.7,5,[[-14.4,14.8,-15.0,-14.2,15.0,-14.8,15.0,14.8]]],
  plnPusat_west:[-3583.4,6576.3,-1.5708,30.1,21.4,5,[[-15.0,-10.7,15.0,-10.7,15.0,10.7,-15.0,9.5]]],
  plnJaya:[-208.8,-86.5,0.1135,37.0,31.4,37,[[-18.0,-15.7,18.5,-15.7,18.5,15.7,-18.5,15.1]]],
  plnGambir:[-255.5,-73.9,0.0943,25.2,20.7,5,[[-12.4,-10.4,12.6,-10.4,12.5,9.8,-12.6,10.4]]],
  plnCempaka:[4432.0,7.5,1.5178,56.3,18.4,5,[[28.1,-9.2,27.9,8.6,-28.1,9.2,-27.9,-9.2]]],
  plnBandengan:[-4205.0,-4958.7,-1.4783,45.2,23.3,8,[[-22.4,11.6,-22.6,-11.6,22.4,-11.6,22.6,11.6]]],
  plnBulungan:[-4121.0,6428.0,-1.5708,64.8,41.0,11,[[-32.4,20.5,-32.4,-9.8,-5.3,-9.2,-5.3,-20.5,17.1,-19.3,32.4,-3.3,32.4,18.1,-5.3,18.1,-5.3,20.5]]],
  plnBintaro:[-12425.8,10308.9,0.0413,30.6,29.7,8,[[15.1,-10.5,15.3,14.9,1.0,14.9,0.8,6.6,-15.3,6.5,-15.0,-14.7,-4.9,-14.9,-5.3,-4.9,0.7,-5.2,0.9,-10.5]]],
  plnCengkareng:[-14627.6,-3037.0,-1.5244,38.5,21.4,8,[[-19.1,10.7,-19.3,-10.7,19.1,-10.7,19.3,10.7]]],
  plnKebonJeruk:[-9609.7,1819.9,-0.0414,44.0,43.3,5,[[22.0,21.6,-22.0,21.6,-21.8,-16.1,-2.7,-15.7,-3.0,-21.6,22.0,-21.5]]],
  plnPriok:[6365.1,-6629.6,0.0,34.4,33.0,5,[[-17.2,-16.5,17.2,-16.5,17.2,16.5,-17.2,16.5]]],
  plnUptPriok:[6347.6,-6588.3,-1.5289,28.5,23.2,5,[[-14.1,11.6,-14.3,-11.6,14.1,-11.6,14.3,11.6]]],
  plnMarunda:[10061.3,-5899.0,-0.9722,22.5,15.8,15,[[-11.2,7.9,-11.2,-7.9,10.9,-7.9,11.2,7.4]]],
  plnJatinegara:[3692.9,4431.0,0.0457,22.0,13.0,15,[[-11.0,-6.5,11.0,-6.1,11.0,6.3,-11.0,6.5]]],
  plnKramat:[4093.3,11312.4,-0.2909,39.0,28.4,15,[[-19.3,-14.2,19.1,-14.0,19.5,14.2,-19.5,14.2]]],
  plnCiracas:[4540.9,16033.2,1.2456,57.5,36.8,11,[[28.7,-18.1,28.8,0.7,-8.7,0.2,-8.8,18.4,-28.8,18.2,-28.8,-15.0,-3.8,-14.6,-3.8,-18.4]]],
  plnLenteng:[26.6,8074.8,0.3477,40.2,30.4,5,[[19.7,-15.2,20.1,15.1,4.9,15.2,4.8,3.2,-19.8,3.1,-20.1,-15.2]]],
  plnPondokGede:[10544.4,11263.8,-0.2739,32.7,17.7,5,[[16.3,-8.9,16.4,8.9,-16.3,8.9,-16.4,-8.9]]],
  plnPondokKopi:[12319.9,3737.9,0.0,33.2,18.3,5,[[-16.6,-9.1,16.6,-8.5,16.0,9.1,-16.6,9.1]]],
  plnCikokol:[-22487.3,-1031.3,-0.6649,28.8,24.8,5,[[-14.3,-12.4,14.4,-12.4,14.3,12.4,-14.4,12.4]]],
  plnSerpong:[-18900.9,12105.5,0.061,48.2,15.4,9,[[-19.2,-5.3,-19.1,-7.6,19.0,-7.7,18.9,-5.9,23.6,-5.6,24.1,6.2,19.3,6.5,19.2,7.7,-19.4,7.7,-19.3,6.5,-24.1,6.2,-24.0,-5.6]]],
  plnDepok:[-923.9,26224.4,-0.5552,33.5,21.0,5,[[-16.8,-10.5,16.8,-10.5,16.5,10.5,-16.5,10.2]]],
  plnBogor:[-2888.0,43236.9,-0.035,55.4,30.4,5,[[-22.8,-15.2,27.7,-15.2,23.8,8.5,-12.6,2.7,-15.2,15.2,-27.7,13.3]]],
  plnPamulang:[-12869.4,18077.7,0.128,32.3,18.4,5,[[-16.2,-9.2,16.2,-9.2,16.2,9.2,-16.2,9.2]]],
  plnBekasi:[19403.4,7891.0,0.477,42.0,28.0,14.0,[[-21.0,14.0,-21.0,-14.0,21.0,-14.0,21.0,14.0]]],
  plnCiputat:[-9479.0,17796.7,1.5708,33.0,18.0,13.0,[[-16.5,9.0,-16.5,-9.0,16.5,-9.0,16.5,9.0]]],
  plnCiputat_b:[-9499.6,17796.7,1.5708,43.0,15.0,10.0,[[-21.5,7.5,-21.5,-7.5,21.5,-7.5,21.5,7.5]]],
  plnCikupa:[-36702.0,4732.0,-0.747,40.0,17.0,12.0,[[-20.0,8.5,-20.0,-8.5,20.0,-8.5,20.0,8.5]]],
  plnCikarang:[37933.0,20289.0,0.315,46.0,32.0,18.0,[[-23.0,16.0,-23.0,-16.0,23.0,-16.0,23.0,16.0]]],
  plnBanten:[-21318.6,359.3,1.52,50.0,23.0,26.0,[[-25.0,11.5,-25.0,-11.5,25.0,-11.5,25.0,11.5]]],
  plnBanten_b:[-21312.0,333.0,1.52,17.0,17.0,9.0,[[-8.5,8.5,-8.5,-8.5,8.5,-8.5,8.5,8.5]]],
  plnBanten_c:[-21319.7,304.0,1.52,31.0,29.0,11.0,[[-15.5,14.5,-15.5,-14.5,15.5,-14.5,15.5,14.5]]],
  plnUip:[-5151.1,17971.4,1.2906,26.1,20.3,5,[[12.7,-10.1,13.0,10.1,-12.7,10.1,-13.0,-10.1]]],
  plnUip_b:[-5145.1,17942.2,1.3138,28.1,19.0,5,[[14.0,-9.5,14.1,9.5,-14.0,9.5,-14.1,-9.5]]],
  plnUip_c:[-5180.8,17999.9,1.27,42.5,29.8,5,[[21.3,-14.9,21.3,14.9,-20.7,14.9,-21.3,-14.8]]],
  plnP2b:[-5484.9,18464.4,1.4413,48.8,36.5,5,[[-24.3,-17.9,24.4,-18.3,24.4,18.3,-24.4,18.0]]],
  plnP2b_b:[-5473.0,18410.0,-0.1,70.0,36.0,14.0,[[-35.0,18.0,-35.0,-18.0,35.0,-18.0,35.0,18.0]]],
  plnIp:[-710.5,6163.1,1.0267,45.6,44.4,37,[[22.8,-22.2,22.8,22.2,-22.8,22.0,-22.5,-21.9]]],
  plnEnjiniring:[-2916.5,7055.9,0.1866,38.8,28.8,11,[[-19.4,-13.9,19.4,-14.4,19.4,14.4,-19.3,14.3]]],
  plnPusenlis:[-2980.5,791.2,-1.5708,66.0,27.9,8,[[19.5,-9.2,19.5,-12.2,32.4,-12.8,33.0,11.6,20.0,12.2,20.0,3.3,-21.2,3.9,-21.2,14.0,-32.4,14.0,-33.0,-14.0,-21.2,-14.0,-21.2,-8.6]]],
  plnMenara:[-12028.8,-1425.9,-0.0288,66.3,46.6,37,[[8.4,-20.9,25.6,-20.9,25.4,-6.1,33.1,-6.3,33.0,10.2,22.3,10.5,22.7,22.3,-33.1,23.3,-32.7,-23.3,8.3,-23.3]]],
  plnPuslitbang:[-57.1,8138.1,0.333,56.1,21.8,8,[[16.0,-7.6,28.1,-7.8,27.9,10.9,-28.0,10.9,-28.1,-7.2,4.8,-7.7,4.6,-10.9,15.9,-10.7]]],
  plnPusertif:[-194.6,8305.8,0.3616,40.0,18.3,11,[[-20.0,-9.1,20.0,-9.1,20.0,9.1,-20.0,9.1]]],
  plnPusertif_b:[-169.4,8259.5,0.3612,71.9,19.6,5,[[-36.0,-9.8,35.5,-9.3,36.0,9.8,-35.8,9.8]]],
  plnRagunan:[-1870.2,13218.9,1.4455,66.1,64.4,15,[[33.1,-29.7,32.4,-2.1,26.1,4.7,29.6,18.6,15.4,28.2,8.4,20.1,-2.5,32.2,-31.0,32.2,-33.1,-2.8,-15.5,-0.3,1.9,-13.2,0.7,-32.2]]],
  plnRagunan_b:[-1791.8,13223.9,1.4277,43.4,42.9,5,[[14.5,-0.1,14.6,21.4,-21.7,21.3,-21.7,-15.9,0.4,-15.5,3.2,-12.3,12.6,-21.4,21.7,-12.0,12.3,-2.8]]],
  plnRagunan_c:[-1710.1,13251.8,-0.1249,52.1,49.1,8,[[-26.1,-24.5,26.0,-24.5,26.1,-14.4,23.0,-14.7,23.2,24.5,-2.0,24.1,-1.7,21.7,-20.3,21.7,-19.9,10.3,11.2,10.0,10.7,-13.1,-25.8,-13.3]]],
  plnSlipi:[-4248.2,1402.4,-1.4645,89.5,24.7,33,[[-44.6,8.0,-44.8,-12.4,44.8,-12.4,44.5,12.1,7.7,12.4,7.6,8.2]]],
  plnIps:[961.7,9412.7,0.0531,33.3,16.5,5,[[-16.6,-8.3,16.6,-8.3,16.4,8.3,-16.3,7.7]]],
  plnUptCawang:[3548.3,9027.5,-0.626,67.4,25.4,5,[[-33.6,12.7,-33.7,-12.7,33.7,-12.7,33.4,12.2]]],
  plnUptBogor:[-4264.1,45279.4,0.0126,47.3,30.6,8,[[-23.3,-15.3,23.6,-15.3,23.3,15.3,15.5,15.2,15.6,8.1,6.1,8.0,6.0,15.1,-23.6,15.3]]],
  plnGunungPutri:[15217.4,25021.0,0.0216,27.3,26.5,11,[[-13.3,-2.6,-13.7,-13.3,13.6,-13.3,13.7,13.3,1.8,12.4,1.5,-1.1]]],
  plnCibitung:[32708.6,9458.1,0.1288,27.7,19.6,5,[[-13.7,-9.8,13.8,-9.8,13.7,9.8,-13.8,9.8]]],
  plnBogorBarat:[-8666.6,37004.0,-1.5159,32.8,22.1,5,[[-8.1,-4.0,-7.7,-11.1,-2.5,-10.8,-2.2,-4.2,16.1,-4.4,16.4,11.1,-16.0,11.1,-16.4,-3.8]]],
  plnBabelan:[22522.5,406.9,1.4171,31.2,14.4,4,[[15.6,-7.2,15.4,7.2,-15.6,7.2,-15.4,-7.2]]],
  plnBogorKota:[-4987.3,45882.9,-0.223,51.1,24.9,8,[[-25.6,-12.3,25.6,-12.4,25.1,12.4,9.9,12.3,9.7,6.3,-7.4,5.9,-7.4,11.3,-25.6,11.8]]],
  plnBekasiKota:[17541.1,6380.9,-0.0746,55.7,20.7,5,[[-27.9,-10.3,27.5,-10.3,27.9,10.3,-27.5,10.3]]],
  plnMustika:[21953.4,15368.0,-0.03,31.0,16.0,6.0,[[-15.5,8.0,-15.5,-8.0,15.5,-8.0,15.5,8.0]]],
  plnSepatan:[-29253.0,-7709.0,-0.28,33.0,19.0,8.0,[[-16.5,9.5,-16.5,-9.5,16.5,-9.5,16.5,9.5]]],
  plnJaringan:[-21567.5,1245.6,-0.7819,22.6,9.6,5,[[-11.2,-4.4,10.9,-4.8,11.3,4.8,-11.3,4.8]]],
};

// Yellow panel, three blue waves and a red bolt.
const wave=y=>[...Array.from({length:9},(_,i)=>[-.36+i*.09,y+.045*Math.sin(i*Math.PI/4)]),...Array.from({length:9},(_,i)=>[.36-i*.09,y-.075+.045*Math.sin((8-i)*Math.PI/4)])];
const logo=[[0xffe200,[[-.37,-.5],[.37,-.5],[.37,.5],[-.37,.5]]],...[.2,0,-.2].map(y=>[0x00a2e0,wave(y)]),
  [0xe2231a,[[-.02,.47],[.13,.47],[.05,.09],[.19,.09],[-.09,-.47],[-.01,-.06],[-.17,-.06]]]];
export const plnMark=(k,x,y,z,size,yaw=0)=>emblem(k,'pln',logo,x,y,z,size,yaw);
const cyan=0x0b9bd0,yellow=0xffd400,brown=0x6b4b3e,red=0xb4492f,deg=Math.PI/180;

// The longest wall towards a compass direction: 0 south, 90 east, 180 north.
function front(p,facing){
  let best;
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const score=Math.min(len,40)*(.2+Math.cos(yaw+p.angle-facing*deg))+.25*(x*Math.sin(facing*deg-p.angle)+z*Math.cos(facing*deg-p.angle));
    if(!best||score>best.score)best={score,x,z,yaw,len};
  });
  return best;
}
const at=({x,z,yaw},u,out)=>[x+Math.cos(yaw)*u+Math.sin(yaw)*out,z-Math.sin(yaw)*u+Math.cos(yaw)*out];

// Service pickup with a ladder on the rack.
function pickup(k,x,z,yaw,lift=false){
  const f=k.frame(x,z,yaw);
  f(0xf4f3ee,0,.95,0,1.8,.75,4.6);f(0xf4f3ee,0,1.65,.55,1.65,.75,1.7);f(paint.dark,0,1.68,.55,1.7,.45,1.5);
  f(cyan,0,.95,0,1.86,.2,4.2);f(paint.dark,0,.42,0,1.85,.5,3.9);
  if(lift){f(yellow,0,2.1,-1,.5,1.2,.5);f(yellow,0,2.75,0,.32,.32,3.6);}
  else f(0xb9bfc2,.4,2.15,-.2,.5,.1,4);
}

// One storey block for a service office. `o`: body height, style, colours,
// facing (front), roof (colour of a tiled roof, rise in `rise`), lot (cars).
function kantor(k,p,o){
  const {body,style='band',wall=paint.white,glass=paint.blueGlass,trim=wall,facing=0,roof,rise=4,run,sign='PLN',label,lot=4,floor=4,bay=4,canopy=true,stripe=true,reach=9}=o;
  mass(k,p.path,0,body,{style,wall,glass,trim,floor,bay,parapet:roof?0:1.1,roof:0x9aa1a3});
  if(roof)pitched(k,p.path,body+.15,rise,run??Math.max(2,p.d/2-1),roof);
  else if(p.mask(0,0))plant(k,0,0,body,Math.min(9,p.w*.25),Math.min(6,p.d*.3));
  const e=front(p,facing),f=k.frame(e.x,e.z,e.yaw),lit=k.frame(e.x,e.z,e.yaw,true),w=Math.min(13,e.len*.5);
  if(stripe){f(cyan,0,body-.7,.32,e.len+.3,.9,.4);f(yellow,0,body-1.35,.3,e.len+.3,.28,.36);}
  if(canopy){
    f(paint.darkGlass,0,1.8,.3,w*.8,3.4,.4);
    f(paint.white,0,3.9,2.7,w,.5,5.4);f(cyan,0,3.95,5.5,w+.1,.62,.24);
    for(const s of [-1,1])f(paint.white,s*w*.44,1.85,4.9,.4,3.7,.4);
    lit(paint.gold,0,3.58,2.7,w*.8,.12,4.2);
  }
  // The lettering stands on the front edge and stays readable from the road.
  const share=.85+.5*sign.length,size=Math.max(1.6,Math.min(4.2,Math.max(2.6,e.len*.12),e.len*.86/share)),y=roof?body+size/2-.4:body+1.1+size/2,out=roof?1.6:.2;
  const half=share*size/2,[mx,mz]=at(e,.37*size-half,out),[tx,tz]=at(e,half-.25*size*sign.length,out+.05);
  if(!roof)for(const s of [-.6,.6])f(paint.steel,s*half,body+1.3,0,.2,1.6,.2);
  plnMark(k,mx,y,mz,size,e.yaw);
  wordmark(k,sign,tx,y,tz,size*.8,e.yaw,'#02507f');
  if(label){const [lx,lz]=at(e,0,5.72);wordmark(k,label,lx,4.95,lz,1.05,e.yaw,'#1d4f73');}
  if(!lot||!k.detail)return;
  for(let i=0;i<lot;i++){
    const u=(i<lot/2?-1:1)*(w/2+2.2+(i%Math.ceil(lot/2))*2.9);
    if(Math.abs(u)>e.len/2+3)continue;
    const [x,z]=at(e,u,reach*.5);pickup(k,x,z,e.yaw,i%3===1);
  }
}

// Sloped roof over any outline, flat where the slopes would meet.
function pitched(k,path,y,rise,run,color){
  const {m}=k,low=grow(path,.9),high=grow(path,-run);
  m.c.setHex(color);
  low.forEach((a,i)=>{
    const j=(i+1)%low.length,b=low[j],c=high[j],d=high[i],n=m.next;
    m.vertex(a.x,y,a.y);m.vertex(b.x,y,b.y);m.vertex(c.x,y+rise,c.y);m.vertex(d.x,y+rise,d.y);
    m.indices.push(n,n+2,n+1,n,n+3,n+2);
  });
  mass(k,high,y+rise-.12,y+rise+.02,{style:'plain',wall:color,roof:color,parapet:0});
  walls(low,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0xd9d2c2,0,y-.05,-.25,len,.3,.5));
}


function pusat(k,p){
  const {plnPusat_side:side,plnPusat_link:link,plnPusat_hall:hall,plnPusat_west:west}=p.parts;
  // Main tower: pale vertical blades between two solid ends.
  mass(k,p.path,0,6,{style:'curtain',wall:paint.white,glass:paint.darkGlass,trim:0xc9c9c2,parapet:0});
  mass(k,grow(p.path,.4),6,60,{style:'fins',wall:0xeceae2,glass:0x3d5e6c,trim:0xefede6,floor:3.9,bay:3.6});
  k.box(0xe6e3d9,0,63,0,62,6,16);
  for(const s of [-1,1]){
    k.box(0xf1efe8,s*39,33,0,6.4,55,20.4);
    plnMark(k,-22*s,63.2,s*8.1,7,s>0?0:Math.PI);
    wordmark(k,'PLN',-9*s,63.2,s*8.25,5,s>0?0:Math.PI,'#02507f');
  }
  plant(k,16,0,66,16,9);
  // Lower wing under a long blue roof.
  mass(k,link,0,17,{style:'band',wall:0xe9e6dc,glass:0x4c7180});
  mass(k,side,0,30,{style:'band',wall:0xefece3,glass:0x47707f,floor:4.2,parapet:0});
  pitched(k,side,30.1,4.5,9.6,0x2456b8);
  mass(k,hall,0,12,{style:'grid',wall:0xf1eee6,glass:0x466c7a,trim:0xf5f3ec,bay:6});
  mass(k,west,0,9,{style:'punched',wall:0xe7e3d8});
  // Entrance to the square between the wings.
  k.box(paint.slate,-14,5.2,14.6,20,.7,6);k.light(paint.gold,-14,4.8,14.6,19,.15,5.4);
  for(const x of [-23,-5])k.box(paint.white,x,2.5,17,.7,5,.7);
  k.box(paint.paving,-52,.2,8,40,.3,38);
  flags(k,-52,-6,3,13);
  fence(k,[[-112,-24],[-20,-24],[44,-24]],[0,30,12]);
  guardPost(k,-74,-19);
  if(k.detail)for(let i=0;i<9;i++)k.tree(-104+i*17,-20.5,8);
}

// Ridwan Rais: a square slab of ribbon windows with a sloped glass front.
function jaya(k,p){
  mass(k,p.path,0,5,{style:'curtain',wall:paint.white,glass:paint.darkGlass,trim:0xd8d5cb,parapet:0});
  mass(k,grow(p.path,.7),5,40,{style:'band',wall:0xeae6db,glass:0x3c6272,floor:3.9});
  for(const x of [-18,18])for(const z of [-15,15])k.box(0xd9d4c6,x,21,z,2.4,42,2.4);
  k.box(0xe7e3d8,0,43,0,24,5.4,18);
  k.box(cyan,0,45.9,0,24.6,.5,18.6);
  for(const [x,z,yaw] of [[0,9.1,0],[0,-9.1,Math.PI],[-12.1,0,-Math.PI/2],[12.1,0,Math.PI/2]]){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    plnMark(k,x-c*5,43,z+s*5,4.4,yaw);
    wordmark(k,'PLN',x+c*2.4+s*.05,43,z-s*2.4+c*.05,3.4,yaw,'#02507f');
  }
  plant(k,0,0,46.1,9,6);
  // Porch towards Jalan Ridwan Rais.
  k.box(paint.white,-21.5,4.6,0,7,.6,16);k.light(paint.gold,-21.5,4.2,0,6,.14,14);
  for(const z of [-7,7])k.box(paint.white,-24.4,2.2,z,.6,4.4,.6);
  wordmark(k,'UNIT INDUK DISTRIBUSI JAKARTA RAYA',-25.1,5.4,0,1.1,-Math.PI/2,'#1d4f73');
}
// The colonial office of the Batavia electricity company next to it.
function gambir(k,p){
  mass(k,p.path,0,8.4,{style:'punched',wall:0xf2ede0,trim:0xd7cdb8,floor:4.2,bay:3.4,parapet:0});
  pitched(k,p.path,8.5,5.6,8.4,red);
  k.box(0xf2ede0,-12.4,5.6,0,1.8,11.2,7);k.box(0xf7f3e8,-13.4,2.2,0,2.6,4.4,5);
  k.box(red,-12.4,11.4,0,2.4,.5,7.6);
  for(const z of [-2,0,2])k.box(paint.dark,-13.4,6.6,z,.2,2.6,1.1);
  k.box(paint.dark,-14.75,1.7,0,.12,3,2);
  wordmark(k,'PLN',-13.45,9.4,0,1.5,-Math.PI/2,'#02507f');
}

function banten(k,p){
  const {plnBanten_b:b,plnBanten_c:c}=p.parts;
  mass(k,p.path,0,22,{style:'band',wall:0xf2f0ea,glass:0x467786,floor:3.8});
  // The pyramid skylight that shows on the satellite picture.
  pitched(k,rect(-2,0,13,13),23.2,5,6.2,0x8b9296);
  mass(k,b,0,9,{style:'curtain',glass:0x4c8291,trim:0xe8e8e4});
  mass(k,c,0,10,{style:'band',wall:0xf5f4ef,glass:0x59808d});
  // Front to Jalan Jenderal Sudirman in the east.
  k.box(cyan,0,21.3,11.95,50.4,1,.4);k.box(yellow,0,20.5,11.92,50.4,.35,.34);
  plnMark(k,-6,26.2,11.2,5.4);wordmark(k,'PLN',3.2,26.2,11.3,4.4,0,'#02507f');
  k.box(paint.white,-4,4.7,15,18,.6,6.6);k.box(cyan,-4,4.75,18.4,18.2,.7,.3);k.light(paint.gold,-4,4.3,15,16,.14,5.6);
  for(const x of [-12,4])k.box(paint.white,x,2.2,17.6,.6,4.4,.6);
  wordmark(k,'UNIT INDUK DISTRIBUSI BANTEN',-4,5.9,18.4,1.2,0,'#1d4f73');
  if(k.detail)for(let i=0;i<7;i++)pickup(k,-20+i*3.2+(i>2?16:0),21.5,0,i%3===0);
  flags(k,14,17,3,11);
}

function gandul(k,p){
  const {plnUip_b:b,plnUip_c:c}=p.parts;
  mass(k,p.path,0,12,{style:'band',wall:0xefece2,glass:0x4a7482});
  mass(k,b,0,12.6,{style:'curtain',wall:0xefece2,glass:0x4a7f92,trim:0xe9e9e4});
  mass(k,c,0,10,{style:'punched',wall:0xf2f0ea,parapet:0});
  pitched(k,c,10.1,3,13,0xe4e6e5);
  // Porte-cochere on the car park to the west.
  k.box(paint.white,0,4.6,-15,12,.6,8);k.box(cyan,0,4.65,-19.1,12.2,.7,.3);
  for(const x of [-5,5])k.box(paint.white,x,2.2,-18.4,.6,4.4,.6);
  plnMark(k,3.2,15,-9.6,4,Math.PI);wordmark(k,'PLN',-3,15,-9.7,3.2,Math.PI,'#02507f');
  wordmark(k,'UIP JAWA BAGIAN BARAT',0,5.6,-19.2,1.05,Math.PI,'#1d4f73');
}
// Load dispatch centre: a dark block with a ring of offices around the control room.
function p2b(k,p){
  const ring=p.parts.plnP2b_b;
  mass(k,p.path,0,14,{style:'curtain',wall:0xded9cc,glass:0x35505e,trim:0xc9c5b8,roof:0x5e686d});
  k.box(0x59646a,-4,16.6,-3,30,5,20);
  k.box(0xe6e2d6,-4,19.3,-3,30.8,.5,20.8);
  mass(k,ring,0,15,{style:'band',wall:0xe9e6dc,glass:0x4c7788});
  const c=ring.reduce((s,q)=>[s[0]+q.x/ring.length,s[1]+q.y/ring.length],[0,0]),f=k.frame(c[0],c[1],-.1-p.angle);
  f(0x3f4a50,6,15.15,0,28,.4,26);f(0x7c9aa6,29,15.4,0,9,.8,30);f(0xd5d2c7,-20,16.6,0,22,3,16);
  if(k.detail)for(let i=0;i<5;i++)f(0x38566a,-26+i*3,18.4,-2,2.2,.2,9);
  // Microwave mast of the control centre.
  const x=-4,z=-3,y=19.5;
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.beam(a>0?0xd44a35:0xf2f0ea,[x+a*2,y,z+b*2],[x+a*.4,y+16,z+b*.4],.26);
  for(let i=1;i<5;i++)k.box(0xc9cdcf,x,y+i*3.2,z,4-i*.7,.2,4-i*.7);
  k.light(0xff4539,x,y+16.3,z,.6,.6,.6);
  plnMark(k,0,17.2,18.8,4);wordmark(k,'PUSAT PENGATUR BEBAN',0,5.2,18.75,1.7,0,'#ffffff');
}

function indonesiaPower(k,p){
  mass(k,p.path,0,8,{style:'curtain',wall:0xe6e2d6,glass:paint.darkGlass,trim:0xcfcabc});
  mass(k,rect(0,0,37,36),8,43,{style:'band',wall:0xe8e4d8,glass:0x3f6877,floor:3.9});
  // Blue glass corner bays rise over the roof.
  for(const [x,z] of [[17,17],[-17,-17]])mass(k,rect(x,z,9,9),8,46,{style:'curtain',glass:0x3f86a8,trim:0xcfe0e6,floor:3.9});
  k.box(0xe8e4d8,0,46,0,20,6,16);
  for(const s of [-1,1]){plnMark(k,-6.6*s,46.2,s*8.1,4,s>0?0:Math.PI);wordmark(k,'INDONESIA POWER',2.2*s,46.2,s*8.2,1.6,s>0?0:Math.PI,'#02507f');}
  plant(k,0,0,49,10,7);
}
function menara(k,p){
  mass(k,p.path,0,9,{style:'grid',wall:0xeeebe2,glass:0x3d6b80,trim:0xf2f0e9,bay:6});
  mass(k,rect(6,-2,38,28),9,47,{style:'curtain',wall:0xeeebe2,glass:0x3c7da0,trim:0xdfe7ea,floor:3.8});
  k.box(0xf1efe8,-14,28.5,-2,4,39,29);k.box(0xf1efe8,26,28.5,-2,3,39,20);
  k.box(0xf1efe8,5,50,-2,24,6,16);
  for(const s of [-1,1]){plnMark(k,5-8*s,50.2,-2+s*8.1,4.6,s>0?0:Math.PI);wordmark(k,'IT PLN',5+2.6*s,50.2,-2+s*8.2,3.4,s>0?0:Math.PI,'#02507f');}
  wordmark(k,'MENARA PLN',-14,6.6,24.2,1.9,0,'#1d4f73');
}
// Learning centre at Slipi: tower at the south end, long hall under a pale blue roof.
function slipi(k,p){
  const hall=rect(-21,-1.5,46,18),tower=rect(23,-.5,38,20);
  mass(k,p.path,0,4,{style:'plain',wall:0xd9d5c9,parapet:0});
  mass(k,hall,4,14,{style:'band',wall:0xf0eee6,glass:0x51788a,parapet:0});
  pitched(k,hall,14.1,3.4,8.4,0xa9c8d8);
  mass(k,tower,4,34,{style:'band',wall:0xeeece4,glass:0x33586a,floor:3.8});
  k.box(cyan,23,33.2,-11,38.2,1.2,.6);k.box(0xf1efe8,3.6,19,-.5,3,31,20.6);
  plant(k,23,0,34,12,8);
  // Jalan S. Parman runs along the east side, which is -z here.
  const f=k.frame(23,-10.5,Math.PI);
  f(paint.white,0,4.7,3,16,.6,6);f(cyan,0,4.75,6,16.2,.7,.3);for(const s of [-7,7])f(paint.white,s,2.2,5.4,.6,4.4,.6);
  plnMark(k,29,37.4,-10.3,4.6,Math.PI);wordmark(k,'PLN',21,37.4,-10.4,3.8,Math.PI,'#02507f');
  wordmark(k,'CORPORATE UNIVERSITY',23,6,-16.75,1.4,Math.PI,'#1d4f73');
}
// Three buildings of the training centre between the trees.
function ragunan(k,p){
  const {plnRagunan_b:hall,plnRagunan_c:court}=p.parts;
  mass(k,p.path,0,13,{style:'punched',wall:0xeee7d8,trim:0xd6c9b0,floor:3.6,parapet:0});
  pitched(k,p.path,13.1,3.6,5,0xa8998c);
  mass(k,hall,0,8,{style:'grid',wall:0xefe9dc,glass:0x4a7a90,parapet:0});
  pitched(k,hall,8.1,4,8,0xc26a48);
  const c=hall.reduce((s,q)=>[s[0]+q.x/hall.length,s[1]+q.y/hall.length],[0,0]),f=k.frame(c[0],c[1],0);
  for(let i=0;i<4;i++)f(i%2?0x7fb4d6:0x5f9cc6,0,12.6+i*1.1,0,14-i*3.6,1.1,14-i*3.6);
  mass(k,court,0,9,{style:'punched',wall:0xeee7d8,trim:0xd6c9b0,floor:3.6,parapet:0});
  pitched(k,court,9.1,2.6,3.2,red);
  const e=front(p,180);
  const [x,z]=at(e,0,.6);plnMark(k,x,9.6,z,3.4,e.yaw);
  const [u,v]=at(e,0,.6);wordmark(k,'PUSDIKLAT PLN',u,6.4,v,1.6,e.yaw,'#1d4f73');
}
function pusenlis(k,p){
  mass(k,p.path,0,8.6,{style:'punched',wall:0xf3efe3,trim:0xd9d0bc,floor:4.3,bay:3.3,parapet:0});
  pitched(k,p.path,8.7,4.4,6.2,red);
  const e=front(p,0),f=k.frame(e.x,e.z,e.yaw);
  f(0xf6f2e7,0,3.9,1.4,8,.5,3);for(const s of [-1,1])f(0xf6f2e7,s*3.5,1.9,2.6,.6,3.8,.6);f(paint.dark,0,1.7,.25,3,3.2,.3);
  const [x,z]=at(e,0,.7);plnMark(k,x,6.4,z,2.2,e.yaw);
}
function litbang(k,p){
  mass(k,p.path,0,10,{style:'band',wall:0xefece2,glass:0x4b7484,parapet:0});
  pitched(k,p.path,10.1,2.2,5.6,0x9ba3a4);
  if(k.detail)for(let i=0;i<9;i++)k.box(0x22384a,-2+i*3,12.7,-2,2.6,.18,6);
  const e=front(p,180),[x,z]=at(e,0,.6);plnMark(k,x,7.4,z,3,e.yaw);
  const [u,v]=at(e,0,.6);wordmark(k,'PUSLITBANG KETENAGALISTRIKAN',u,4.4,v,1.2,e.yaw,'#1d4f73');
}
function pusertif(k,p,o){
  kantor(k,p,o);
  mass(k,p.parts.plnPusertif_b,0,9,{style:'band',wall:0xece7da,glass:0x557987,parapet:0});
  pitched(k,p.parts.plnPusertif_b,9.1,3,8,0xb7b3a6);
}
function ciputat(k,p,o){kantor(k,p,o);mass(k,p.parts.plnCiputat_b,0,9.6,{style:'punched',wall:0xe9e6dc});}
function bekasi(k,p,o){
  kantor(k,p,o);
  // Two brown pitched roofs either side of a glazed spine.
  for(const [x,z] of [[-8,-6],[-2,8]])pitched(k,rect(x,z,21,10),o.body+.2,3,4.7,brown);
  k.box(0x8fb0bd,14,o.body+.9,0,9,1.8,24);
}

// Names of the same offices on the base map.
const older={plnCempaka:['PT PLN Area Pelayanan Jaringan Cempaka Putih'],plnBandengan:['Kantor PLN Cab Penjaringan'],plnMarunda:['PLN Area Marunda'],
  plnKramat:['Gedung PLN'],plnCiracas:['PT PLN Area Ciracas'],plnIps:['Pertamina'],plnUptPriok:['PT PLN APP Utara'],
  // The education office itself is 100 m further north.
  plnBogor:['Pemerintah Kota Bogor Dinas Pendidikan']};
const V=(bearing,zoom=120,pitch=33)=>({zoom,bearing,pitch});
const up3=(id,name,facing,opt={},view)=>({id,name,h:(opt.roof?opt.body+(opt.rise??4)+1:opt.body+6.5),draw:kantor,facing,alias:older[id],view:view??V(facing+22),...opt});
export const offices=[
  {id:'plnPusat',plan:'plnPusat_main',parts:['plnPusat_side','plnPusat_link','plnPusat_hall','plnPusat_west'],name:'PLN Kantor Pusat · Trunojoyo',
    h:71,draw:pusat,view:{zoom:270,bearing:-38,pitch:28},alias:['Perusahaan Listrik Negara - Kantor Pusat','Kantor PLN Pusat','PLN Pusat','PT PLN (Persero)','PLN Head Office']},
  {id:'plnJaya',name:'PLN Unit Induk Distribusi Jakarta Raya · Gambir',h:51,draw:jaya,pad:22,view:V(-62,190,30),alias:['PLN Distribusi Jakarta Raya']},
  {id:'plnGambir',name:'Gedung PLN Gambir · UP3 Menteng',h:15,draw:gambir,view:V(-68,105,34),alias:['PLN Gambir','PLN Disjaya UP3 Menteng']},
  {id:'plnBanten',parts:['plnBanten_b','plnBanten_c'],name:'PLN Unit Induk Distribusi Banten · Cikokol',h:31,draw:banten,pad:20,view:V(48,185,34),
    alias:['PLN Kantor Distribusi Banten','PLN UID Banten'],keep:(u,v)=>u>34&&u<62&&v>4&&v<28},
  {id:'plnUip',parts:['plnUip_b','plnUip_c'],name:'PLN Unit Induk Pembangunan Jawa Bagian Barat · Gandul',h:18,draw:gandul,pad:20,view:V(-70,175,36)},
  {id:'plnP2b',parts:['plnP2b_b'],name:'PLN Pusat Pengatur Beban Jawa Bali · Gandul',h:37,draw:p2b,view:V(118,215,34),alias:['Pln Uip2b','PLN Transmisi Jawa Bagian Barat']},
  // Service units (UP3) of Jakarta.
  up3('plnCempaka','PLN UP3 Cempaka Putih',90,{body:16,wall:0xe9e6dc,label:'UP3 CEMPAKA PUTIH'}),
  up3('plnBandengan','PLN UP3 Bandengan',0,{body:12,style:'punched',wall:0xefeade,trim:0xd8cfb8,roof:0xa9afae,rise:4.5,label:'UP3 BANDENGAN',lot:0}),
  up3('plnBulungan','PLN UP3 Bulungan · Kebayoran Baru',60,{body:16,wall:0xe4dfd2,glass:0x3f6675,label:'UP3 BULUNGAN',lot:2},V(68,165,32)),
  up3('plnBintaro','PLN UP3 Bintaro',90,{body:19,style:'curtain',glass:0x3a7fa6,trim:0xdce5e8,label:'UP3 BINTARO',lot:2},V(50,125)),
  up3('plnCengkareng','PLN UP3 Cengkareng',90,{body:9,style:'punched',wall:0xf1ede2,trim:0xd6cdb8,roof:0x8c5a45,label:'UP3 CENGKARENG'}),
  up3('plnKebonJeruk','PLN UP3 Kebon Jeruk · Intercon',180,{body:12,style:'punched',wall:0xe8e2d5,trim:0xcfc5b0,bay:5,label:'UP3 KEBON JERUK',lot:2}),
  up3('plnPriok','PLN UP3 Tanjung Priok',90,{body:15,style:'grid',wall:0xf0eee6,glass:0x47748a,trim:0xf3f1ea,label:'UP3 TANJUNG PRIOK',reach:12}),
  up3('plnUptPriok','PLN UPT Jakarta Utara · Tanjung Priok',90,{body:9,style:'band',wall:0xdfe1da,roof:0x5b6a5e,rise:2.5,label:'UPT JAKARTA UTARA',lot:0},V(48)),
  up3('plnMarunda','PLN UP3 Marunda · Cilincing',35,{body:15,style:'band',wall:0xeceae3,glass:0x4a88a5,label:'UP3 MARUNDA'}),
  up3('plnJatinegara','PLN UP3 Jatinegara',-90,{body:32,style:'band',wall:0xf2f0ea,glass:0x44626d,floor:3.8,label:'UP3 JATINEGARA',lot:2},V(-60,140,30)),
  up3('plnKramat','PLN UP3 Kramat Jati',-90,{body:19,wall:0xf0ede3,glass:0x3f6776,label:'UP3 KRAMAT JATI'},V(-62,150)),
  up3('plnCiracas','PLN UP3 Ciracas',90,{body:15,wall:0xefece3,label:'UP3 CIRACAS'},V(112,150)),
  up3('plnLenteng','PLN UP3 Lenteng Agung · Duren Tiga',180,{body:9,style:'punched',wall:0xf0eadc,trim:0xd8ccb4,roof:brown,run:6.2,rise:3.6,label:'UP3 LENTENG AGUNG'}),
  up3('plnPondokGede','PLN UP3 Pondok Gede',0,{body:12,wall:0xf1efe8,label:'UP3 PONDOK GEDE'}),
  up3('plnPondokKopi','PLN UP3 Pondok Kopi · Cakung',0,{body:15,wall:0xe9e5d9,label:'UP3 PONDOK KOPI'}),
  // Banten and West Java.
  up3('plnCiputat','PLN UP3 Ciputat',90,{parts:['plnCiputat_b'],body:13,draw:ciputat,style:'curtain',glass:0x46809a,label:'UP3 CIPUTAT',lot:4}),
  up3('plnCikokol','PLN UP3 Cikokol · Daan Mogot',-55,{body:16,wall:0xf0eee7,glass:0x41707f,label:'UP3 CIKOKOL'}),
  up3('plnSerpong','PLN UP3 Serpong · BSD',0,{body:13,wall:0xe6e3d9,glass:0x4b7a8b,label:'UP3 SERPONG',lot:8},V(24,140)),
  up3('plnCikupa','PLN UP3 Cikupa',135,{body:12,wall:0xecebe5,label:'UP3 CIKUPA'},V(150)),
  up3('plnBekasi','PLN UP3 Bekasi',90,{body:12,draw:bekasi,wall:0xf0ebdf,label:'UP3 BEKASI',lot:6},V(85,150,38)),
  up3('plnCikarang','PLN UP3 Cikarang · Deltamas',18,{body:16,style:'curtain',glass:0x3f86a4,trim:0xe3e8e8,label:'UP3 CIKARANG',lot:8},V(38,155)),
  up3('plnDepok','PLN UP3 Depok · Grand Depok City',-32,{body:9,style:'punched',wall:0xf1ece0,trim:0xd7ccb5,roof:0x5b4a42,label:'UP3 DEPOK'},V(-12)),
  up3('plnBogor','PLN UP3 Bogor · Pajajaran',-90,{body:16,wall:0xefece3,glass:0x4a7d92,label:'UP3 BOGOR'},V(-62,150)),
  up3('plnGunungPutri','PLN UP3 Gunung Putri · Cileungsi',180,{body:12,wall:0xf0eee6,label:'UP3 GUNUNG PUTRI',lot:4},V(202)),
  // Customer service units with a building of their own.
  up3('plnPamulang','PLN ULP Pamulang',180,{body:12,wall:0xf3f1ea,label:'ULP PAMULANG'}),
  up3('plnBekasiKota','PLN ULP Bekasi Kota',-90,{body:7.5,style:'punched',wall:0xf0e9da,trim:0xd6caaf,roof:brown,rise:4.6,label:'ULP BEKASI KOTA',lot:0}),
  up3('plnCibitung','PLN ULP Cibitung',0,{body:8,wall:0xefece4,label:'ULP CIBITUNG'}),
  up3('plnBabelan','PLN ULP Babelan',90,{body:4.6,style:'punched',wall:0xf2ede0,roof:0x55443c,rise:3.2,label:'ULP BABELAN',lot:2,stripe:false}),
  up3('plnMustika','PLN ULP Mustika Jaya',0,{body:4.8,style:'punched',wall:0xf2ede0,roof:brown,rise:3.6,label:'ULP MUSTIKA JAYA',stripe:false}),
  up3('plnBogorBarat','PLN ULP Bogor Barat',90,{body:5,style:'punched',wall:0xefeadd,roof:0x6f6158,run:3.2,rise:3,label:'ULP BOGOR BARAT',stripe:false}),
  up3('plnBogorKota','PLN ULP Bogor Kota · Kapten Muslihat',180,{body:8.4,style:'punched',wall:0xf3eee1,trim:0xd8ccb4,roof:red,run:5.5,rise:4,label:'ULP BOGOR KOTA',lot:0},V(160,140)),
  up3('plnSepatan','PLN ULP Sepatan',-16,{body:8,wall:0xedeae0,label:'ULP SEPATAN'}),
  up3('plnJaringan','PLN Area Jaringan Tangerang · Cikokol',-45,{body:8,style:'curtain',glass:0x4a86a3,trim:0xeeeeea,label:'JARINGAN TANGERANG',lot:0}),
  // Transmission units and subsidiaries.
  up3('plnUptCawang','PLN UPT Cawang · Cililitan',-35,{body:16,wall:0xe3dfd3,glass:0x4a6d78,label:'UPT CAWANG',lot:2},V(-12,170)),
  up3('plnUptBogor','PLN UPT Bogor · Sudirman',90,{body:11,wall:0xf3f2ee,glass:0x567f8e,label:'UPT BOGOR',lot:2},V(112,140)),
  {id:'plnIp',name:'PLN Indonesia Power · Gatot Subroto',h:54,draw:indonesiaPower,view:V(-96,215,28),alias:['Gedung PLN','PLN Indonesia Power']},
  up3('plnIps','PLN Indonesia Power Services · Pasar Minggu',0,{body:20,style:'curtain',glass:0x3a5f73,trim:0xc9d2d5,sign:'IP SERVICES',stripe:false,canopy:false,lot:0},V(35,140)),
  up3('plnEnjiniring','PLN Enjiniring · Wijaya',180,{body:12,style:'punched',wall:0xefe9db,trim:0xd6c9b0,roof:0xb96a3f,rise:4,run:8,label:'PLN ENJINIRING',lot:0,stripe:false},V(160)),
  {id:'plnPusenlis',name:'PLN Pusenlis · KS Tubun',h:14,draw:pusenlis,view:V(28,155,40)},
  {id:'plnMenara',name:'Menara PLN · Institut Teknologi PLN',h:57,draw:menara,view:V(-32,215,28),alias:['Kampus Utama Institut Teknologi PLN (ITPLN)','Sekolah Tinggi Teknik PLN','STT PLN Jakarta','Institut Teknologi PLN','STT PLN']},
  {id:'plnPuslitbang',name:'PLN Puslitbang · Duren Tiga',h:14,draw:litbang,view:V(160,140,40)},
  {...up3('plnPusertif','PLN Pusertif · Duren Tiga',0,{body:12,wall:0xf1f1ed,glass:0x4f7f95,label:'PUSERTIF'},V(28,170,40)),parts:['plnPusertif_b'],draw:pusertif},
  {id:'plnRagunan',parts:['plnRagunan_b','plnRagunan_c'],name:'PLN Pusdiklat · Ragunan',h:20,draw:ragunan,alias:['Pusdiklat PLN'],view:V(150,275,42)},
  {id:'plnSlipi',name:'PLN Corporate University · Slipi',h:41,draw:slipi,view:V(110,215,30),alias:['PLN Udiklat SlipiJaya Jakarta','PLN Corporate University']}
];
