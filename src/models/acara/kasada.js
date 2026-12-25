import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_CARRY_TRAY, PROFILE_ELDER, PROFILE_CHILD, deterministicSeedHash as random } from '../human-rig-bat.js';
import { heightAt, summits } from '../../relief.js';
import { ball, box, bronze, clamp, cone, cos, drum, floor, many, max, min, mould, pi, reed, roof, rounds, sin, step, way, wear, wrap } from './_alat.js';

// Yadnya Kasada: the Tengger people pray in Pura Luhur Poten at night and bring
// harvest to the rim of Bromo before the sun comes up. The footpath, the stairs
// and the rim are from OpenStreetMap; world axes, metres from the temple.
const gold=0xe3b341, white=0xf7f2e6, black=0x25262b, bamboo=0xb9924e;
export const TRAIL=way([0,46, -2,60, -14,120, -25,179, -27,238, -56,322, -63,363, -72,466, -57,534, -119,565, -150,589, -140,650, -141,670, -158,736]);
// The crest above the stairs, west to east.
export const RIM=[-212,752, -186,742, -158,737, -130,733, -104,734, -78,741];
export const PACE=.95, WALKERS=84;
const YAW=.045, turn=(x,z)=>[x*cos(YAW)+z*sin(YAW),-x*sin(YAW)+z*cos(YAW)];
// People stand on the slope of the volcano, which has a mesh of its own.
export const slopeAt=(site,x,z)=>{
  const top=summits.height(site.x+x,site.z+z);
  return top?max(0,top-heightAt(site.x+x,site.z+z)-site.base):0;
};

export function draw(k,add,site) {
  const spot=(x,z)=>turn(x,z);
  // Cloth in white and yellow, umbrellas and penjor in the yards.
  for(const [x,z] of [[-7,47],[7,47],[-7,24],[7,24],[-7,-12],[7,-12],[-7,-26],[7,-26]]) {
    const [a,b]=spot(x,z),s=Math.sign(x);
    let last=[a,0,b];
    for(let i=1;i<=9;i++){
      const u=i/9,at=[a-s*2.3*u*u*u,8.2*sin(u*pi*.56),b];
      k.beam(bamboo,last,at,.07-.04*u);
      if(i>3)k.box(i%2?0xe9d98a:0xf6efcf,at[0],at[1]-.36,b,.05,.6,.26);
      last=at;
    }
    k.box(0xf2e7b8,last[0],last[1]-.75,b,.3,.9,.3);k.box(gold,last[0],last[1]-1.3,b,.16,.3,.16);
  }
  for(const [x,z,c] of [[-4,-28,gold],[4,-28,white],[-4,-37,white],[4,-37,gold],[-9.5,-4,gold],[9.5,-4,white]]){
    const [a,b]=spot(x,z);
    k.box(0x6a4a2a,a,1.9,b,.07,3.8,.07);k.shape(cone,c,a,3.75,b,2,.62,2);k.shape(drum,c===gold?white:gold,a,3.38,b,2,.2,2);k.shape(ball,gold,a,4.12,b,.16,.2,.16);
  }
  // Long tables with the offerings: maize, potatoes, cabbages, flowers.
  for(const [x,z,w] of [[0,-41,17],[0,-9,13]]){
    const [a,b]=spot(x,z);
    k.box(0x7b5631,a,.95,b,w,.1,1.6);k.box(white,a,.7,b+.81,w,.55,.04);k.box(gold,a,.5,b+.84,w,.12,.03);
    for(let i=0;i<w*5;i++){
      const u=(i+.5)/(w*5)-.5,c=[0x7fae4c,0xe6b93f,0xd9782f,0xf4efe0,0xc7453a,0x9a6b3a][i%6],s=.24+.16*random(i,2);
      k.shape(i%6===3?cone:ball,c,a+u*(w-.5),1.05+s*.4,b-.5+1*random(i,3),s,s*(i%6===3?2.2:1),s);
    }
    for(let i=0;i<9;i++)k.light(0xffc262,a+(i-4)*w/9.4,1.3,b+.66,.08,.15,.08);
  }
  for(let i=0;i<22;i++){const s=i%2?1:-1,[a,b]=spot(s*10.5,-46+floor(i/2)*9.2);if(Math.abs(b+18)>4&&Math.abs(b-16)>4){k.box(bamboo,a,.75,b,.08,1.5,.08);k.light(0xffb347,a,1.72,b,.17,.32,.17);}}

  // Those who pray face the inner yard in the north, in white, black and yellow.
  const pray=(x,z,extra)=>{
    const [a,b]=spot(x,z),n=x*5+z*3,p=add(a,b,pi/2-YAW,UPPER_CARRY_TRAY,(q,t)=>{
      const u=((site.elapsed??0)+3*random(n,1))%60;
      q.lean=.38*step(u,22,26)*(1-step(u,36,41))+.02*sin(t*.6+n);q.weight=.92;
    },false,extra);
    p.tint=[white,black,0x8a6d3b,white,0x4a3b5c][floor(random(n,2)*5)];p.sarong=random(n,3)<.75;p.pious=true;
    return p;
  };
  for(let row=0;row<9;row++)for(let col=0;col<12;col++){
    const x=(col-5.5)*1.25+Math.sign(col-5.5)*.9;
    pray(x,-6.4+row*1.9,col%5===1?PROFILE_ELDER:undefined);
    if(row<7)pray(x,28+row*2.6);
  }
  for(let i=0;i<8;i++){const p=pray((i-3.5)*1.7,-37.6,PROFILE_ELDER);p.tint=white;p.shaman=true;}

  // The way to the crater, in groups with a torch or a carrying pole.
  for(let i=0;i<WALKERS;i++){
    const slot=floor(i/3)*TRAIL.length/(WALKERS/3)+(i%3)*1.5,side=(i%3-1)*.75;
    const p=add(0,0,0,i%3===1?UPPER_HAIL_WAVE:i%3?UPPER_CHAT:UPPER_CARRY_TRAY,(q,t)=>{
      const d=wrap(slot+t*PACE,TRAIL.length);
      TRAIL.at(d,q,side*(1-.4*step(d,TRAIL.length-90,TRAIL.length-70)));
      q.y=slopeAt(site,q.x,q.z);q.distance=300+t*PACE;q.size=TRAIL.fade(d);q.weight=.6;q.lean=d>TRAIL.length-70?-.12:0;
    },false,i%13===7?PROFILE_CHILD:undefined);
    p.walk=i;p.tint=[black,0x5b3d2a,0x374a63,white,0x6b2f38][i%5];p.sarong=true;p.torch=i%3===1;p.pole=i%6===0;
  }
  // On the rim they face the crater in the south.
  for(let i=0;i<54;i++){
    const u=(i+.5)/54*(RIM.length/2-1),j=floor(u),f=u-j,x=RIM[j*2]+(RIM[j*2+2]-RIM[j*2])*f,z=RIM[j*2+1]+(RIM[j*2+3]-RIM[j*2+1])*f-(i%2)*1.4;
    const p=add(x,z,-pi/2+.3*(random(i,4)-.5),i%4===0?UPPER_HAIL_WAVE:UPPER_CARRY_TRAY,(q,t)=>{
      q.y=slopeAt(site,x,z);q.lean=.04*sin(t+i);
      if(i%4===0)q.weight=.3+.7*step(sin(t*2*pi/9+i),.3,.95);
    });
    p.tint=[black,0x5b3d2a,white,0x374a63][i%4];p.sarong=true;p.rim=i;p.lamp=i%5===2;
  }
}

export function live(site,group,people) {
  const cloth=mould(({shape})=>{
    // A sarong tied over the shoulders, as worn in the cold of Tengger.
    shape(new THREE.CylinderGeometry(.17,.31,.62,10,1,true),0x6b4a7c,0,1.17,0);shape(new THREE.CylinderGeometry(.312,.312,.07,10,1,true),0xd8b35a,0,.95,0);
    shape(new THREE.CylinderGeometry(.265,.27,.05,10,1,true),0x2f3f63,0,1.08,0);
  });
  const band=mould(({shape})=>{shape(drum,0x3a2a22,0,1.69,0,.25,.1,.23);shape(cone,0x3a2a22,-.02,1.8,0,.16,.15,.15);shape(drum,gold,0,1.65,0,.255,.025,.235);});
  const crown=mould(({shape})=>{shape(drum,white,0,1.72,0,.26,.14,.25);shape(drum,gold,0,1.8,0,.265,.03,.255);shape(box,gold,.07,1.08,0,.3,.72,.09,[0,0,.06]);});
  // Ongkek: a bent bamboo frame hung with leaves, maize and fruit.
  const pole=mould(({shape,rod})=>{
    rod(0xa9853f,[0,1.4,-1],[0,1.4,1],.03);
    for(const s of [-1,1]){
      for(let i=0;i<9;i++){const a=i/8*pi;shape(ball,[0x5f9440,0x7fae4c,0xe6b93f][i%3],.02,.75+.62*sin(a),s*(.95+.42*cos(a)),.2,.26,.2);}
      for(let i=0;i<12;i++)shape(ball,[0xe6b93f,0xd9782f,0xc7453a,0xf1ead4,0x7a4f9a][i%5],.16*sin(i*2.4),.58+.4*random(i,5),s*(.95+.26*cos(i*2.4)),.17,.17,.17);
      shape(cone,0xf4efe0,0,1.55,s*.95,.14,.34,.14);
    }
  });
  const brand=mould(({rod})=>rod(0x6b4022,[.16,1.2,.3],[.16,2.05,.3],.028));
  const at=f=>people.filter(f),torch=at(p=>p.torch||p.lamp),throwers=at(p=>p.rim%4===0);
  const worn=[wear(group,at(p=>p.sarong),cloth,{name:'Sarung'}),wear(group,at(p=>!p.shaman&&p.phase!==0&&(p.pious||p.walk%2===0||p.rim%2===0)),band),wear(group,at(p=>p.shaman),crown),
    wear(group,at(p=>p.pole),pole,{name:'Ongkek'}),wear(group,torch,brand)];
  const flame=many(group,new THREE.OctahedronGeometry(.5),torch.length,new THREE.MeshBasicMaterial({color:0xffb04a}),'Obor');
  flame.castShadow=false;
  const harvest=mould(({shape})=>{shape(ball,0x7fae4c,0,0,0,.24,.22,.24);shape(ball,0xe6b93f,.15,.04,.05,.14,.26,.14);shape(ball,0xc7453a,-.12,.05,.08,.15,.15,.15);});
  const gifts=many(group,harvest,throwers.length,undefined,'Hasil bumi');
  let night=1;
  return {
    update(t) {
      for(const w of worn)w(t);
      torch.forEach((p,i)=>{
        const k=p.hidden?0:p.size,c=cos(p.heading),s=sin(p.heading),x=p.x+.16*c+.3*s,z=p.z-.16*s+.3*c;
        flame.put(i,x,p.y+2.22*k*p.scale,z,0,k*.17,k*(.34+.07*sin(t*11+i*2)),k*.17);
      });
      flame.sent();
      // Harvest leaves the hands in a low arc and lands on the inner slope.
      throwers.forEach((p,i)=>{
        const u=wrap(t+p.rim*9/(2*pi),9)-2.1,fly=clamp(u,0,3),x=p.x+.35*sin(i)*fly,z=p.z+.4+2.9*fly;
        const y=p.y+1.75+1.7*fly-3.1*fly*fly,ground=slopeAt(site,x,z);
        gifts.put(i,x,max(y,ground+.1),z,i+fly*3,p.hidden||u<-1.4||u>3.4?0:1,1,1,fly*2);
      });
      gifts.sent();
    },
    stage(dt,s) {night=s.night;flame.visible=night>.08;},
    glow:n=>1+1.1*n,
    hear:900,
    cue:rounds(site,32,[[1,'gamelan'],[9,'gamelan'],[17,'gamelan'],[25,'gamelan']])
  };
}
export const sounds={
  // Slow bronze keys and a gong, in a scale of five notes.
  gamelan(kit,near) {
    const t=kit.ctx.currentTime+.02,scale=[0,1.2,2.6,7,8.1,12];
    bronze(kit,t,98,near*1.1,5);
    [0,2,3,4,3,2,1,0].forEach((n,i)=>bronze(kit,t+.1+i*.92,392*2**(scale[n]/12),near*.42,1.7));
    reed(kit,t+3.6,2.6,392*2**(7/12),near*.6,true);
  }
};
