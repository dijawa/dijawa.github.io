import { emblem, fence, flags, grow, guardPost, mass, paint, plant, rect, walls, wordmark } from './kit.js';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py.
export const plans={
  plnPusat_main:[-3482.5,6535.6,0.008,83.3,23.6,63,[[-36.1,-11.8,35.1,-11.8,35.1,-9.4,41.6,-9.4,41.5,9.5,36.1,9.4,36.1,11.8,-37.5,11.8,-37.5,8.8,-41.6,8.8,-41.5,-9.5,-36.1,-9.4]]],
  plnPusat_side:[-3536.5,6582.2,0.0,79.6,23.0,5,[[-36.2,-10.3,39.8,-11.5,39.8,11.5,-39.8,11.5,-36.2,9.1]]],
  plnPusat_link:[-3479.2,6574.1,-1.5596,53.6,35.7,5,[[-26.8,-17.8,19.8,-17.8,19.7,-10.7,26.8,-10.6,26.5,17.8,-26.6,17.8]]],
  plnPusat_hall:[-3575.1,6540.9,-1.5708,30.1,29.7,5,[[-14.4,14.8,-15.0,-14.2,15.0,-14.8,15.0,14.8]]],
  plnPusat_west:[-3583.4,6576.3,-1.5708,30.1,21.4,5,[[-15.0,-10.7,15.0,-10.7,15.0,10.7,-15.0,9.5]]],
};

// Yellow panel, three blue waves and a red bolt.
const wave=y=>[...Array.from({length:9},(_,i)=>[-.36+i*.09,y+.045*Math.sin(i*Math.PI/4)]),...Array.from({length:9},(_,i)=>[.36-i*.09,y-.075+.045*Math.sin((8-i)*Math.PI/4)])];
const logo=[[0xffe200,[[-.37,-.5],[.37,-.5],[.37,.5],[-.37,.5]]],...[.2,0,-.2].map(y=>[0x00a2e0,wave(y)]),
  [0xe2231a,[[-.02,.47],[.13,.47],[.05,.09],[.19,.09],[-.09,-.47],[-.01,-.06],[-.17,-.06]]]];
export const plnMark=(k,x,y,z,size,yaw=0)=>emblem(k,'pln',logo,x,y,z,size,yaw);

function pusat(k,p){
  const {plnPusat_side:side,plnPusat_link:link,plnPusat_hall:hall,plnPusat_west:west}=p.parts;
  // Main tower: pale vertical blades between two solid ends.
  mass(k,p.path,0,6,{style:'curtain',wall:paint.white,glass:paint.darkGlass,trim:0xc9c9c2,parapet:0});
  mass(k,grow(p.path,.4),6,60,{style:'fins',wall:0xeceae2,glass:0x3d5e6c,trim:0xefede6,floor:3.9,bay:3.6});
  k.box(0xe6e3d9,0,63,0,62,6,16);
  for(const s of [-1,1]){
    k.box(0xf1efe8,s*39,33,0,6.4,55,20.4);
    plnMark(k,-22,63.2,s*8.1,7,s>0?0:Math.PI);
    wordmark(k,'PLN',-9,63.2,s*8.25,5,s>0?0:Math.PI,'#0b7fb8');
  }
  plant(k,16,0,66,16,9);
  // Lower wing under a long blue roof.
  mass(k,link,0,17,{style:'band',wall:0xe9e6dc,glass:0x4c7180});
  mass(k,side,0,30,{style:'band',wall:0xefece3,glass:0x47707f,floor:4.2,parapet:0});
  const c=side.reduce((s,q)=>[s[0]+q.x/side.length,s[1]+q.y/side.length],[0,0]),r=k.frame(c[0],c[1],0);
  for(let i=0;i<5;i++)r(i%2?0x2456b8:0x1f4dab,0,30.6+i,0,80,1.05,23-i*4.6);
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

export const offices=[
  {id:'plnPusat',plan:'plnPusat_main',parts:['plnPusat_side','plnPusat_link','plnPusat_hall','plnPusat_west'],name:'PLN Kantor Pusat · Trunojoyo',
    h:70,draw:pusat,view:{zoom:270,bearing:-38,pitch:28},alias:['PLN Pusat','PT PLN (Persero)','Kantor Pusat PLN']}
];
