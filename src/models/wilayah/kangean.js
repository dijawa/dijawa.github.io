import { footprints } from '../district-plans.js';
import { local, sign } from '../bsd-landmarks.js';
import { hipped, pitched, wall } from '../kawasan/bogor.js';
import { airstrip, ball, band, boat, cone, drum, farBall, glass, grey, jetty, kerb, pi, plane, ship, sides, white } from './pulau/bagian.js';

const group='Sapudi, Raas dan Kangean',steel=0xb9c0c2,pale=0xe9dfbd,maroon=0x8c2f3f;
export const plans={
  batuGuluk:[928912,72966,.38,24,30,12,[[-10,-14,10,-14,10,6,-10,6]]],
  kilangPagerungan:[1006560,85905,-.62,190,130,26,[[-95,-65,95,-65,95,65,-95,65]]]
};
Object.assign(footprints,plans);

// Welcome arch at the foot of the pier, between two port offices.
function gate(k,p){
  const {box,frame,detail,tree}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at),pillar=0xe8ebe6;
  const [ax,az]=at([928909,72968]),g=frame(ax,az,0);
  for(const s of sides){
    g(0x6d7577,s*5,1.2,0,2,2.2,2);g(pillar,s*5,4.8,0,1.7,5.4,1.7);
    for(let i=0;i<4;i++)g(pillar,s*(5+i*.18),6+i*.55,0,2+i*.35,.3,1.9);
    g(0x2d6a55,s*5,4,1,.7,.8,.1);
  }
  g(pillar,0,7,0,9,1.6,1.1);g(0xb23a48,0,6.5,.62,3.4,.5,.1);
  const n=detail?12:6;
  for(let i=0;i<n;i++){
    const a=(i/n-.5)*1.7,b=((i+1)/n-.5)*1.7,q=t=>[ax+Math.sin(t)*7.4,4.3+Math.cos(t)*5.3,az];
    k.beam(pillar,q(a),q(b),.55);
  }
  sign(k,wall(ax,az,0,10),'bankjatim',7.1,.75,'#a02a3a',.62);
  sign(k,wall(ax,az,pi,10),'SELAMAT JALAN',7.1,.75,'#24475c',.62);
  sign(k,wall(ax,az,0,12),'SELAMAT DATANG DI PULAU KANGEAN',8.9,.62,'#24475c',.75);
  for(const [x,z,w,d] of [[928920,72944,25,12],[928896,72954,17,10]]){
    const [u,v]=at([x,z]),f=frame(u,v,0);
    f(0x9db9cf,0,2.4,0,w,4,d);for(const s of sides)f(glass,0,2.4,s*(d/2+.05),w-4,1.5,.16);
    hipped(k,u,v,w+1,d+1,4.5,3.6,maroon);
  }
  // The pier runs 150 m over the shallows to the deep water.
  jetty(k,path([[928910,72970],[928957,73108]]),4,{rail:white});
  jetty(k,path([[928940,73124],[928987,73098]]),10);
  ship(k,...at([928970,73120]),.12,30,0xd98a2b,{fast:true});boat(k,...at([928971,73097]),.12,13);boat(k,...at([929022,72972]),.6,14,0x3d8d57);
  for(const q of [[928886,72948],[928944,72945],[928889,72965]])tree(...at(q),8);
}

// Gas plant and airfield. Buildings of the camp stay with the map.
function plant(k,p){
  const {box,shape,frame,detail,beam}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at);
  const round=detail?ball:farBall;
  airstrip(k,p,[1006276,85415],[1007010,85940],['12','30']);
  band(k,0x676c6e,path([[1006620,85630],[1006545,85740]]),14,.68);
  kerb(k,path([[1006496,85735],[1006530,85706],[1006565,85740],[1006530,85772]]),0x676c6e,.7);
  plane(k,...at([1006532,85738]),2.4,0xc4302b);
  // Two pale storage tanks inside their earth walls.
  for(const q of [[1006672,85913],[1006763,85974]]){
    const [u,v]=at(q);
    band(k,0xa08a6b,[[u-34,v-34],[u+34,v-34],[u+34,v+34],[u-34,v+34],[u-34,v-34]],4,1.4);
    shape(drum,pale,u,7.4,v,33,14,33);shape(drum,0xd2c69f,u,14.5,v,33.6,.5,33.6);shape(cone,pale,u,15.9,v,33,2.6,33);
    if(detail)for(let i=0;i<14;i++){const a=i/14*1.6,b=(i+1)/14*1.6;beam(grey,[u+Math.cos(a)*17,.6+i,v+Math.sin(a)*17],[u+Math.cos(b)*17,1.6+i,v+Math.sin(b)*17],.18);}
  }
  // Process trains: columns, vessels and coolers on racks.
  kerb(k,[[-90,-24],[20,-24],[20,48],[-90,48]],0xaaa294,.6);
  for(let j=0;j<3;j++){
    const v=-12+j*24;
    for(let i=0;i<(detail?13:7);i++){const u=-84+i*(detail?8:16);for(const s of sides)box(grey,u,3.4,v+s*2.4,.4,6,.4);box(grey,u,6.4,v,.4,.4,5.4);}
    for(const s of [-1.6,-.6,.5,1.6])beam(j%2?0xd8b24a:steel,[-86,6.9,v+s],[14,6.9,v+s],.32);
    for(let i=0;i<3;i++){
      const u=-72+i*33+j*5;
      shape(drum,steel,u,9+i*1.6,v+8,2.6,17+i*3,2.6);shape(round,steel,u,17.6+i*3.1,v+8,2.6,2,2.6);
      if(detail)for(const y of [6,11,16])box(0xe0b83e,u,y,v+8,3.8,.18,3.8);
      frame(u+11,v+8,0)(white,0,3,0,11,2.6,2.6);for(const s of sides){shape(round,white,u+11+s*5.5,3,v+8,2.4,2.6,2.6);box(grey,u+11+s*3.4,1.2,v+8,.6,2,2.2);}
    }
  }
  for(const [u,v,w,d,h] of [[-60,57,32,13,6],[-18,57,24,12,5],[14,58,18,13,7]]){box(0xdfe3e0,u,h/2+.4,v,w,h,d);pitched(k,u,v,w+1,d+1,h+.4,2.2,0x8ca2ad);}
  // Flare on a lattice mast, east of the tanks.
  const [fx,fz]=at([1006905,86080]);
  for(const s of sides)for(const t of sides)beam(0xc4443a,[fx+s*3,.4,fz+t*3],[fx+s*.4,33,fz+t*.4],.16);
  beam(steel,[fx,.4,fz],[fx,35,fz],.4);shape(cone,0xff9b3d,fx,37.4,fz,1.8,4.6,1.8);
  band(k,0x8f8a7e,path([[1006700,85990],[1006905,86080]]),2,.9);
  // The causeway and its loading berth in the lagoon.
  jetty(k,path([[1006412,86070],[1006385,86190],[1006345,86330],[1006305,86490]]),9,{deck:0xc0b39c,rail:white});
  jetty(k,path([[1006278,86484],[1006335,86500]]),14);
  ship(k,...at([1006301,86506]),.35,38,0x3d6b52);
  sign(k,wall(...at([1006520,85790]),0,20),'PAGERUNGAN',5,1.2,'#24475c',.2);
}

const near=(q,list)=>{
  const [x,z,t]=q,c=Math.cos(t),s=Math.sin(t),rows=list.map(([a,b,r])=>[(a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c,r]);
  return (u,v)=>rows.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);
};
export const rows=[
  {group,id:'batuGuluk',name:'Pelabuhan Batu Guluk · Kangean',alias:['Pelabuhan Kangean','Selamat Datang di Pulau Kangean'],kind:'transit',h:12,pad:190,minY:-9,
    keep:near(plans.batuGuluk,[[928920,72944,15],[928896,72954,11],[928913,72972,9]]),draw:gate,view:{zoom:95,bearing:195,pitch:18,scaled:false}},
  {group,id:'kilangPagerungan',name:'Kilang Gas dan Bandara Pagerungan',alias:['Pagerungan Besar','Kangean Energy'],kind:'transit',h:40,pad:640,minY:-9,
    keep:near(plans.kilangPagerungan,[[1006672,85913,22],[1006763,85974,22],[1006532,85738,16]]),draw:plant,view:{zoom:420,bearing:-20,pitch:27,scaled:false}}
];
export const stationSites={};
