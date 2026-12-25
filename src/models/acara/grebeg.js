import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_ELDER, PROFILE_MUSICIAN, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, box, clamp, cone, cos, drum, floor, many, max, min, mould, pi, rattle, reed, rounds, sin, thump, way, wear, wrap } from './_alat.js';

// Grebeg of the palace of Yogyakarta: soldiers walk ahead of the gunungan, hills
// of rice, beans and peppers, from the front hall over the northern square to
// the gate of the great mosque. Mapped by OpenStreetMap. World axes, metres.
export const path=way([47,58, 55,20, 57,-16, 50,-40, 30,-51, 0,-54, -40,-57, -88,-60]);
export const PACE=.78;
const LAP=path.length, red=0xb81f27, gold=0xe2ab38, dark=0x24232b, white=0xf4efe2;

// Name, jacket, hat, trousers of the hat's shape, flag. Colours after the units.
export const units=[
  {name:'Wirabraja',coat:0xc0202a,hat:'cabai',flag:[0xf4efe2,0xc0202a]},
  {name:'Dhaeng',coat:0xf0ebdd,hat:'mancung',flag:[0xf4efe2,0xc0202a]},
  {name:'Patangpuluh',coat:0x7a8798,hat:'mancung',flag:[0x24232b,0xc0202a]},
  {name:'Ketanggung',coat:0x474b5c,hat:'mancung',flag:[0x24232b,0xf4efe2]},
  {name:'Surakarsa',coat:0xf5f1e6,hat:'blangkon',flag:[0x2c6e4a,0xf4efe2]}
];
export const LONG=15.5, HILLS=['kakung','estri','gepak','darat','pawuhan'];
const place=(offset,t)=>wrap(t*PACE-offset,LAP);

export function draw(k,add,site) {
  const walk=(offset,side,gesture,options={})=>{
    const p=add(0,0,0,gesture,(q,t)=>{
      const d=place(offset,t);
      path.at(d,q,side);
      q.size=path.fade(d);q.distance=400+t*PACE;q.weight=options.weight??.8;
    },false,options.profile);
    Object.assign(p,{offset,side,...options});
    return p;
  };
  units.forEach((u,i)=>{
    const from=i*LONG+(i===4?HILLS.length*12.5:0);
    walk(from,0,UPPER_WORK_GUARD,{tint:u.coat,unit:u,role:'perwira'});
    walk(from+1.8,0,UPPER_HAIL_WAVE,{tint:u.coat,unit:u,role:'panji'});
    for(const s of [-1,1])walk(from+3.3,s*.75,UPPER_CARRY_TRAY,{tint:u.coat,unit:u,role:'tambur',profile:PROFILE_MUSICIAN});
    walk(from+3.3,0,UPPER_PHONE,{tint:u.coat,unit:u,role:'suling',profile:PROFILE_MUSICIAN});
    for(let row=0;row<5;row++)for(const s of [-1.5,-.5,.5,1.5])walk(from+5.2+row*1.55,s*1.05,UPPER_CARRY_TRAY,{tint:u.coat,unit:u,role:'tombak'});
  });
  // Every hill rests on the shoulders of bearers in red.
  HILLS.forEach((kind,i)=>{
    const from=4*LONG+4+i*12.5;
    for(const u of [-2.5,-1.7,1.7,2.5])for(const s of [-.85,.85])walk(from+u,s,UPPER_HAIL_WAVE,{tint:0xc23327,role:'pemikul',weight:.55});
    for(const s of [-1.9,1.9])walk(from,s,0,{tint:0x2b2f4a,role:'abdi',profile:PROFILE_ELDER});
  });
  // The public behind a line, on both sides of the way.
  for(let i=0;i<150;i++){
    const s=i%2?1:-1,d=9+floor(i/2)*(LAP-24)/75+1.2*random(i,1),p={};
    path.at(d,p,s*(4.6+2.6*random(i,2)));
    const n=add(p.x,p.z,p.heading+(s>0?pi/2:-pi/2),[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT,UPPER_PHONE][i%4],(q,t)=>{q.lean=.04*sin(t*1.7+i);q.weight=.55+.4*sin(t+i*2);},false,i%8===3?PROFILE_CHILD:undefined);
    n.crowd=true;
  }
  const a={},b={};
  for(const s of [-1,1])for(let d=8;d<LAP-12;d+=6){
    path.at(d,a,s*4);path.at(d+6,b,s*4);
    k.box(0xd9c9a0,a.x,.55,a.z,.07,1.1,.07);
    k.beam(0xf3ead2,[a.x,1,a.z],[b.x,1,b.z],.022);
  }
  // Umbul-umbul where the way leaves the palace and where it reaches the mosque.
  for(const d of [4,16,28,LAP-34,LAP-22])for(const s of [-1,1]){
    path.at(d,a,s*8.6);
    k.beam(0xb98f4c,[a.x,0,a.z],[a.x,6.6,a.z],.05);
    for(let j=0;j<6;j++)k.box([red,gold,0x2c6e4a][(d+j)%3],a.x+.36-.03*j,5.9-j*.62,a.z,.62-.07*j,.6,.03);
  }
}

// The five shapes, each on a red litter with a cloth. Local +X is ahead.
function hill(kind) {
  return mould(({shape,rod})=>{
    const {random:r}={random};
    for(const s of [-.85,.85])rod(0x8a5a30,[-3.1,1.42,s],[3.1,1.42,s],.06);
    shape(box,red,0,1.5,0,2.5,.2,1.9);shape(box,gold,0,1.62,0,2.56,.05,1.96);
    shape(box,0x7c1b20,0,1.2,0,2.3,.5,1.75);
    const ring=(y,radius,count,colors,w,h,tilt=0)=>{
      for(let i=0;i<count;i++){const a=i/count*2*pi+y*3;shape(ball,colors[i%colors.length],radius*cos(a),1.65+y,radius*sin(a),w,h,w,[tilt*sin(a),0,-tilt*cos(a)]);}
    };
    if(kind==='kakung') {
      // Long beans and red peppers up to a narrow top.
      shape(new THREE.ConeGeometry(.9,2.5,12),0x2f6b2c,0,2.95,0);
      for(let j=0;j<9;j++)ring(.12+j*.26,.92-j*.092,20-j,j%2?[0x3f8a37,0x5aa345]:[0x3a7f33,0x2f6b2c,0xc62b24],.17,.42,.25);
      shape(ball,white,0,4.25,0,.3,.36,.3);
      for(let i=0;i<7;i++){const a=i/7*2*pi;rod(0xc62b24,[0,4.2,0],[.42*cos(a),4.62,.42*sin(a)],.03);}
    } else if(kind==='estri') {
      // Narrow at the foot, a wide crown of coloured rice cakes.
      shape(new THREE.CylinderGeometry(1.02,.5,1.7,14),0x5e7f3a,0,2.5,0);
      for(let j=0;j<6;j++)ring(.15+j*.29,.55+j*.09,14+j*2,[0xf3e9cf,0xd94f7a,0x4f9a55,0xe8b53b],.21,.12);
      shape(new THREE.SphereGeometry(1.02,14,6,0,2*pi,0,pi/2),0xe9dcb8,0,3.35,0,1,.55,1);
      for(let j=0;j<3;j++)ring(1.8+j*.17,.9-j*.27,14-j*3,[0xd94f7a,0xf6f0dd,0x7a3f8f],.22,.12);
      shape(cone,gold,0,4.15,0,.22,.5,.22);
    } else if(kind==='gepak') {
      for(let j=0;j<4;j++)ring(.15+j*.27,.86-j*.18,18-j*3,[0xe8b53b,0xd94f7a,0x4f9a55,0xf6f0dd,0x7a3f8f],.28,.2);
      shape(ball,0xf3e9cf,0,2.2,0,1.5,1.3,1.5);
    } else if(kind==='darat') {
      shape(drum,0x4d7a36,0,1.95,0,1.8,.6,1.7);
      for(let j=0;j<3;j++)ring(.55+j*.24,.8-j*.24,15-j*3,[0xf6f0dd,0x2c2420,0xe8b53b],.25,.17);
      shape(ball,white,0,2.75,0,.6,.5,.6);
    } else {
      shape(new THREE.ConeGeometry(.82,1.5,11),0xc9a24e,0,2.4,0);
      for(let j=0;j<5;j++)ring(.1+j*.26,.84-j*.15,16-j*2,[0x4d8a3d,0xd9b45c,0x9c6b2f],.22,.2);
      shape(cone,0x4d8a3d,0,3.35,0,.3,.6,.3);
    }
    // Fringe of palm leaf around the litter.
    for(let i=0;i<26;i++){const u=-1.2+floor(i/2)*.2,s=i%2?1:-1;shape(cone,0xe6d27a,u,1.02,s*.92,.09,.34,.05,[pi,0,0]);}
  });
}
const hats={
  // A hat like a red pepper, bent at the tip.
  cabai:mould(({shape,rod})=>{shape(new THREE.CylinderGeometry(.05,.125,.26,9),0xc0202a,0,1.83,0);shape(cone,0xc0202a,.03,2.02,0,.1,.2,.1,[0,0,-.5]);shape(drum,gold,0,1.72,0,.26,.03,.26);}),
  // Black, high in front and behind.
  mancung:mould(({shape})=>{shape(drum,dark,0,1.77,0,.25,.1,.24);shape(cone,dark,.08,1.92,0,.12,.28,.2,[0,0,-.2]);shape(cone,dark,-.08,1.88,0,.1,.2,.18,[0,0,.2]);shape(drum,gold,0,1.73,0,.262,.025,.25);}),
  blangkon:mould(({shape})=>{shape(ball,0x3b2a22,0,1.72,0,.25,.19,.24);shape(ball,0x3b2a22,-.11,1.68,0,.1,.1,.1);})
};
// Sash and dagger at the back, the cloth over the hips.
const dress=mould(({shape,rod})=>{
  shape(new THREE.CylinderGeometry(.165,.215,.34,10),0x5b3a26,0,.86,0);shape(new THREE.CylinderGeometry(.168,.168,.09,10),0xb8862f,0,1.04,0);
  rod(0x3a2415,[-.17,.95,-.1],[-.2,1.24,.08],.022);shape(ball,gold,-.2,1.25,.09,.06,.06,.06);
});
const spear=mould(({shape,rod})=>{rod(0x6b4022,[.24,.35,.27],[.2,2.75,.27],.018);shape(cone,0xc9ccd2,.2,2.88,.27,.07,.28,.03);shape(ball,red,.2,2.7,.27,.09,.12,.09);});
const tabor=mould(({shape})=>{shape(drum,0xa33425,.3,.98,0,.38,.3,.38);shape(drum,0xf0e6cc,.3,1.14,0,.36,.03,.36);shape(drum,gold,.3,.84,0,.4,.03,.4);});
const flute=mould(({rod})=>{rod(0xc9a05a,[.14,1.5,-.04],[.16,1.47,.42],.014);});

export function live(site,group,people) {
  const of=f=>people.filter(f),worn=[
    wear(group,of(p=>p.unit),dress),
    ...Object.entries(hats).map(([name,g])=>wear(group,of(p=>p.unit?.hat===name||name==='blangkon'&&(p.role==='abdi'||p.role==='pemikul')),g,{name:'Topi '+name})),
    wear(group,of(p=>p.role==='tombak'),spear,{name:'Tombak'}),wear(group,of(p=>p.role==='tambur'),tabor),wear(group,of(p=>p.role==='suling'),flute),
    ...units.map(u=>wear(group,of(p=>p.role==='panji'&&p.unit===u),mould(({rod,sheet,shape})=>{
      const [a,b]=u.flag;
      rod(0x6b4022,[.2,.9,.27],[.2,3.5,.27],.022);shape(cone,gold,.2,3.6,.27,.09,.24,.09);
      sheet(a,[.18,3.4,.27],[.18,2.45,.27],[-1.2,2.45,.3],[-1.2,3.4,.3]);
      for(const s of [-.012,.012])sheet(b,[-.15,3.2,.285+s],[-.15,2.65,.285+s],[-.85,2.65,.29+s],[-.85,3.2,.29+s]);
    }),{sway:(p,t)=>.05*sin(t*2)}))
  ];
  const litters=HILLS.map(kind=>many(group,hill(kind),1,undefined,'Gunungan '+kind)),at={};
  return {
    update(t) {
      for(const w of worn)w(t);
      litters.forEach((mesh,i)=>{
        const d=place(4*LONG+4+i*12.5,t),k=path.fade(d);
        path.at(d,at);
        mesh.put(0,at.x,.03*k*sin(t*7.2),at.z,at.heading,k,k,k,0,.012*sin(t*3.6));
        mesh.sent();
      });
    },
    hear:900,
    cue:rounds(site,9.6,[[.1,'mars'],[4.9,'mars2']])
  };
}
// A slow march of side drums, bass drum and flutes, made for this scene.
function march(kit,near,tune) {
  const t=kit.ctx.currentTime+.02,beat=.6;
  for(let i=0;i<8;i++){
    if(i%2===0)thump(kit,t+i*beat,near*.7,84);
    for(const [u,v] of [[0,1],[.5,.45],[.75,.6]])rattle(kit,t+(i+u)*beat,near*v,.07);
  }
  tune.forEach(([at,length,n])=>reed(kit,t+at*beat,length*beat*.95,587*2**(n/12),near,true));
}
export const sounds={
  mars:(kit,near)=>march(kit,near,[[0,1,0],[1,1,1],[2,1.5,5],[3.5,.5,7],[4,1,8],[5,1,7],[6,2,5]]),
  mars2:(kit,near)=>march(kit,near,[[0,1,8],[1,1,7],[2,1.5,5],[3.5,.5,1],[4,1,5],[5,1,1],[6,2,0]])
};
