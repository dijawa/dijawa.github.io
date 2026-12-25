import * as THREE from 'three';
import { builder } from './venues.js';
import { gable, hip, sails, trapeze } from './roofs.js';
import { KIND } from '../cover.js';

const pi=Math.PI,box=new THREE.BoxGeometry(),drum=new THREE.CylinderGeometry(.5,.5,1,10),dome=new THREE.SphereGeometry(.5,14,7,0,pi*2,0,pi/2);
const chimney=new THREE.CylinderGeometry(.32,.5,1,14),cone=new THREE.ConeGeometry(.5,1,10);
// An arched roof over a factory hall, unit span along Z.
const vault=new THREE.CylinderGeometry(.5,.5,1,12,1,false,-pi/2,pi).rotateZ(pi/2).rotateY(pi/2);
const cream=0xf0eadc,white=0xf5f3ec,dark=0x29343a,steps=0xc9bfae,wood=0x6d4a2f,grass=0x6f8f45,clay=[0xa9573a,0x9a5f42,0xb5673f,0x8c5a45];
// Roofs and walls of the public buildings in each look of src/rumah.js.
const tone={banten:[0x8f4f38,0xdfe8dc],sunda:[0x8a4f39,0xe9e3d2],baduy:[0x6d5c47,0x9a7b52],jawa:[0xa85a3a,0xefe8d8],timur:[0x9c4d34,0xe6ebe2],
  madura:[0xc0683c,0xe9f0e4],tengger:[0x8d9aa0,0xe8d9a8],osing:[0x935f42,0xefe3cb]};
// Fractions that stay with a place, for a green dome here and a blue one there.
const pick=(list,x,n)=>list[Math.abs(Math.round(x)*31+Math.round(n)*17)%list.length];

const draw={
  // The village mosque: a hall under a roof of two or three tiers with a crown,
  // or a dome on the newer ones, a porch to the east and a small minaret.
  masjid({part,roof,x,n,w,d,near,colors:[red,wall]}) {
    const h=4.2,side=Math.min(w,d),old=pick([1,0,1],x,n);
    part(box,steps,0,.2,0,w*2+.8,.4,d*2+.8);
    part(box,wall,0,h/2,-d*.12,w*1.9,h,d*1.7);
    if(near)for(const s of [-1,1])for(const t of [-.6,-.15,.3])part(box,dark,s*w*.955,h*.52,t*d,.1,1.9,.9);
    part(box,white,0,h*.86,d*.86,w*1.9,.4,d*.26);
    if(near)for(let i=-2;i<=2;i++)part(box,white,i*w*.44,h*.42,d*.93,.32,h*.84,.32);
    else part(box,0x8c8b80,0,h*.4,d*.8,w*1.7,h*.7,.1);
    if(old){
      roof(trapeze,red,h,w*2.16,side*.5,d*2.16);
      part(box,white,0,h+side*.56,0,w*1.02,side*.16,d*1.02);
      roof(hip,red,h+side*.62,w*1.3,side*.62,d*1.3);
      part(drum,0xd9c88f,0,h+side*1.3,0,.18,side*.24,.18);
    }else{
      part(box,wall,0,h+.25,0,w*2,.7,d*2);
      const green=pick([0x2f7a55,0x3b79a6,0x5a8f4c,0xb9c0c2],x,n);
      part(drum,white,0,h+side*.14+.5,0,side*1.05,side*.3,side*1.05);
      part(dome,green,0,h+side*.28+.5,0,side*1.12,side*1.3,side*1.12);
      part(drum,0xe0c46a,0,h+side*.95+.8,0,.14,1.2,.14);
    }
    const t=side*.17,top=h+side*1.5;
    part(box,wall,w-t,top/2,d-t,t*2,top,t*2);
    part(box,white,w-t,top,d-t,t*2.7,.4,t*2.7);
    part(old?hip:dome,old?red:0x3f8361,w-t,top+(old?t*1.2:.2),d-t,t*2.6,t*2.6,t*2.6);
  },
  // A prayer house: one hipped roof with a little crown, and a porch.
  musala({part,roof,x,n,w,d,near,colors:[red,wall]}) {
    const h=3,tint=pick([wall,0xd5e6d8,0xdfe7ef,cream],x,n);
    part(box,steps,0,.2,0,w*2+.4,.4,d*2+.4);
    part(box,tint,0,h/2,-d*.17,w*1.86,h,d*1.6);
    roof(hip,red,h-.05,w*2.2,Math.min(w,d)*.78,d*2.2);
    part(drum,0xd6dada,0,h+Math.min(w,d)*.8,0,.5,.7,.5);
    if(near){
      for(const s of [-1,-.34,.34,1])part(box,white,s*w*.88,h/2,d*.9,.2,h,.2);
      part(box,0x3c6b52,0,1.4,d*.64,1.3,2.2,.1);
      for(const s of [-1,1])part(box,dark,s*w*.55,1.7,d*.64,.9,1,.1);
    }
  },
  // A primary school: rows of classrooms with a gallery, a yard and the flag.
  sekolah({part,x,n,w,d,near,colors:[red]}) {
    const wide=d>9,deep=wide?3.7:d*.9,h=3.5,tint=pick([0xf1e6c5,0xe9efe4,0xe5ebf2,0xf3dcc2],x,n),rows=wide?[[0,-d+deep+.4,w,0]]:[[0,-d*.08,w,0]];
    if(wide){
      part(box,0xbfae8c,0,.08,deep*.6,w*1.94,.16,(d-deep)*1.86);
      const wing=d-deep-.8;
      if(w>11&&wing>4)rows.push([-w+3.4,deep+.6,wing,pi/2]);
      part(drum,0xdfe3e3,w*.3,3.6,d*.3,.12,7.2,.12);
      part(box,0xd0222b,w*.3+.65,6.9,d*.3,1.2,.42,.05);part(box,0xffffff,w*.3+.65,6.48,d*.3,1.2,.42,.05);
    }
    for(const [u,v,half,a] of rows){
      const own=wide&&a?3:deep,c=Math.cos(a),s=Math.sin(a),at=(shape,color,p,y,q,l,t,m)=>part(shape,color,u+c*p+s*q,y,v-s*p+c*q,l,t,m,a);
      at(box,steps,0,.2,0,half*2,.4,own*2);
      at(box,tint,0,h/2,-own*.2,half*1.94,h,own*1.5);
      at(box,0xb5463c,0,.75,-own*.2,half*1.95,.7,own*1.51);
      at(gable,red,0,h-.05,0,half*2.06,own*.62,own*2.2);
      if(near)for(let p=-half+1.6;p<half-1;p+=3){
        at(box,dark,p,2,own*.56,1.5,1.05,.08);
        at(box,white,p+1.4,h/2,own*.93,.16,h,.16);
      }
    }
  },
  // The office of the village head: an open pendopo in front of the rooms.
  balai({part,roof,x,n,w,d,near,colors:[red,wall],look}) {
    const h=3.6,joglo=look==='jawa'||look==='timur'||look==='osing',deep=d*.9;
    part(box,0xd8d0c0,0,.25,0,w*2,.5,d*2);
    part(box,wall,0,h/2,-d*.62,w*1.9,h,d*.62);
    part(gable,red,0,h,-d*.62,w*2.05,d*.36,d*.9);
    const z=d*.3,half=Math.min(w*.9,deep);
    if(near)for(const i of [-1,-.33,.33,1])for(const s of [-1,1]){part(box,0x7a4a2c,i*half*.86,h/2,z+s*d*.54,.26,h,.26);}
    else part(box,0x7d6a55,0,h/2,z,half*1.5,h*.9,d*.9);
    part(trapeze,red,0,h+half*.14,z,half*2.2,half*.3,d*1.4);
    if(joglo){part(trapeze,red,0,h+half*.55,z,half*1.1,half*.55,d*.72);part(box,red,0,h+half*.84,z,half*.62,.3,.5);}
    else part(hip,red,0,h+half*.48,z,half*1.24,half*.4,d*.8);
    part(drum,0xdfe3e3,-w*.92,3.5,d*.92,.12,7,.12);
    part(box,0xd0222b,-w*.92+.6,6.7,d*.92,1.1,.38,.05);part(box,0xffffff,-w*.92+.6,6.32,d*.92,1.1,.38,.05);
  },
  // Headstones in rows below old frangipani trees.
  makam({part,x,n,w,d,near}) {
    part(box,0x7f9455,0,.12,0,w*2,.24,d*2);
    for(const [u,v,l,m] of [[0,-d,w*2,.25],[-w,0,.25,d*2],[w,0,.25,d*2],[-w*.56,d,w*.88,.25],[w*.56,d,w*.88,.25]])part(box,0xd5d0c2,u,.5,v,l,1,m);
    if(near)for(let u=-w+2;u<w-1.5;u+=2.6)for(let v=-d+2.4;v<d-2;v+=3.6)if((Math.round(u*7+v*13+x)&3)){
      part(box,pick([0xd9d6cc,0x9fa39c,0xe8e6df],u*9,v*7),u,.38,v,1,.28,2.1);
      part(box,0xeceae2,u,.7,v-.95,.42,.75,.1);
    }
    for(const [u,v] of [[-w*.6,-d*.45],[w*.5,d*.35]]){part(drum,0x6b5842,u,1.4,v,.45,2.8,.45);part(ball,0x56783a,u,3.9,v,4.6,3.2,4.6);}
  },
  // The football field with worn goal mouths.
  lapangan({part,w,d,near}) {
    part(box,grass,0,.14,0,w*2,.28,d*2);
    for(const s of [-1,1]){
      part(drum,0xa79468,s*w*.86,.2,0,w*.2,.24,d*.5);
      const x=s*w*.92,goal=Math.min(3.66,d*.4);
      for(const t of [-1,1])part(box,0xffffff,x,1.2,t*goal,.16,2.4,.16);
      part(box,0xffffff,x,2.4,0,.16,.16,goal*2);
      if(near)part(box,0xe6eadb,s*w*.93,.3,0,.14,.04,d*1.86);
    }
    if(near){for(const s of [-1,1])part(box,0xe6eadb,0,.3,s*d*.93,w*1.86,.04,.14);part(box,0xe6eadb,0,.3,0,.14,.04,d*1.86);}
  },
  // The guard post with its bamboo benches and the slit drum.
  ronda({part,roof,w,d,near,colors:[red]}) {
    part(box,steps,0,.25,0,w*2,.5,d*2);
    for(const s of [-1,1])for(const t of [-1,1])part(box,wood,s*w*.86,1.4,t*d*.86,.16,2.3,.16);
    part(box,pick([0xb7452f,0x3f7a58,0x33699b],w,d),0,1,-d*.88,w*1.8,1,.1);
    roof(hip,red,2.5,w*2.7,1.05,d*2.7);
    if(near)part(drum,0x7a5433,w*.9,1.6,d*1.05,.26,.95,.26);
  },
  // A sugar mill: long halls side by side, iron sheds and the tall chimney.
  gula({part,x,n,w,d,near}) {
    const count=Math.max(2,Math.round(d/9)),deep=d*2/count,h=9;
    for(let i=0;i<count;i++){
      const z=-d+deep*(i+.5),top=h+(i%2)*2.4;
      part(box,pick([0xe9e2d0,0xdcd6c6,0xcfd2cb],x+i,n),0,top/2,z,w*2,top,deep);
      part(gable,pick([0x8a4e3a,0x7c6f64,0x9a9d98],x+i*3,n),0,top,z,w*2.03,deep*.34,deep*1.04);
      if(near)for(const s of [-1,1]){part(box,dark,s*w,top*.62,z,.12,top*.3,deep*.5);part(box,0x4a4038,s*w,2.1,z,.14,4.2,deep*.28);}
    }
    if(near)for(let u=-w+4;u<w-2;u+=5)part(box,dark,u,h*.6,d+.03,2.2,2.4,.1);
    for(const [u,tall] of [[w*.45,46],[w*.45+7,38]]){
      part(chimney,0xded5c2,u,tall/2,-d*.45,4.2,tall,4.2);
      for(const t of [.86,.95])part(drum,0xa84b34,u,tall*t,-d*.45,3.3,.9,3.3);
    }
  },
  // A factory of the belts at Karawang and Gresik: bays with roof lights.
  pabrik({part,x,n,w,d,near}) {
    const h=9.5,bays=Math.max(1,Math.round(d/11)),deep=d*2/bays,skin=pick([0xdfe3e2,0xcfd8dc,0xe7e1d2,0xd2dcd3],x,n),band=pick([0x2c66a0,0xb0413a,0x3d7f5c,0x4e5b66,0xd08a2e],x+3,n);
    part(box,skin,0,h/2,0,w*2,h,d*2);
    part(box,band,0,h-.9,0,w*2+.12,1.1,d*2+.12);
    for(let i=0;i<bays;i++){
      const z=-d+deep*(i+.5);
      if(pick([0,1],x,n))part(vault,0xc3cacc,0,h,z,deep,deep*.28,w*2,pi/2);
      else part(gable,0xaeb8bb,0,h,z,w*2.01,deep*.17,deep);
      if(near)for(let u=-w+6;u<w-4;u+=9)part(drum,0x8e999c,u,h+deep*.17+.3,z,1.3,1.1,1.3);
    }
    const doors=Math.max(1,Math.floor(w/9));
    if(near)for(let i=0;i<doors;i++){
      const u=(i-(doors-1)/2)*8;
      part(box,0x7f8c90,u,2.4,d+.05,4.6,4.6,.12);part(box,band,u,5.1,d+.9,5.4,.18,1.9);
    }
    part(box,0x8fb0ba,-w*.72,3.4,d+.06,w*.34,3.4,.14);
  },
  // Boats of the fishing village on the sand, fish on racks and a shelter.
  nelayan({part,x,n,w,d,near}) {
    for(let i=0;i<9;i++){
      const u=-w+3+i*(w*2-6)/8,color=pick([0x2f7fb5,0xd7483c,0xf0c544,0x3f9a63,0xf2f2ee],x+i*5,n),a=.12*((i*7)%5-2),v=d*.55+(i%3)*1.4;
      part(box,color,u,.75,v,1.25,.8,5.4,a);
      for(const s of [-1,1])part(cone,color,u+Math.sin(a)*s*3.6,.85+.25,v+Math.cos(a)*s*3.6,1.2,1.5,1.3,a);
      part(box,0x9a7448,u,1.16,v,.8,.1,4.4,a);
      if(near)for(const s of [-1,1]){part(box,0xe8dfc6,u+s*1.7,.8,v,.12,.12,5.6,a);part(box,wood,u,1.3,v+s*1.5,3.6,.08,.08,a);}
    }
    for(let i=0;i<4;i++){
      const u=-w*.8+i*w*.42;
      part(box,0xc7bfa8,u,.95,-d*.4,4.8,.08,2);
      if(near)for(const s of [-1,1])part(box,wood,u+s*2,.48,-d*.4,.1,.96,1.7);
    }
    for(const s of [-1,1])for(const t of [-1,1])part(box,wood,w*.76+s*2.4,1.4,-d*.45+t*1.9,.18,2.8,.18);
    part(gable,0x96785a,w*.76,2.8,-d*.45,6.2,1.5,5);
  }
};
const ball=new THREE.IcosahedronGeometry(.5,1);
export const drawn=Object.keys(draw);

// Everything in a cell becomes one mesh. Rows [x, north, angle, kind, w, d].
export function desaCell(rows,near,look='jawa') {
  const m=builder(0,0);
  for(const [x,n,a,kind,w,d] of rows){
    const c=Math.cos(a),s=Math.sin(a);
    const part=(geo,color,u,y,v,l,h,t,turn=0)=>m.shape(geo,color,x+c*u+s*v,y,-n-s*u+c*v,l,h,t,a+turn);
    // The low cone is drawn around its middle, the gable from its foot.
    const roof=(geo,color,y,l,h,t)=>part(geo,color,0,y+h/2,0,l,h,t);
    const colors=[...tone[look]??tone.jawa];
    colors[0]=pick([colors[0],colors[0],pick(clay,x,n)],x,n);
    draw[kind]({part,roof,x,n,w,d,near,colors,look});
  }
  return m.finish();
}

// Salt pans as they are worked in the dry season: heaps of salt on the banks,
// small windmills that pump, and huts. In the wet months only mills and huts.
// The map often calls the pans of Madura ponds: `ponds` works those as well.
export function saltWorks({bounds:[west,south,east,north]},kindAt,taken,dry,ponds=false) {
  const boxes=[],shrubs=[],step=42;
  for(let j=Math.ceil(south/step);j*step<north;j++)for(let i=Math.ceil(west/step);i*step<east;i++){
    const x=i*step,n=j*step;
    const kind=kindAt(x,n);
    if(kind!==KIND.salt&&!(ponds&&kind===KIND.pond)||taken(x,-n))continue;
    const k=Math.abs(i*31+j*17)%9;
    if(dry&&k%2===0)for(let t=0;t<5;t++)shrubs.push([x-9+t*4.4,n+(t%2),t,1.35,1.5,1.35,0xf4f5f2]);
    if(k===1||k===5){
      boxes.push([x+12,n+9,0,.18,5.4,.18,wood]);
      for(const [w,h] of [[3,.3],[.3,3]])boxes.push([x+12,n+8.8,0,w,h,.08,0xe9e6dc,5.4-h/2]);
    }
    if(k===7){boxes.push([x-12,n+10,.3,4,2.1,3,0x9b8055]);boxes.push([x-12,n+10,.3,4.8,.5,3.8,0x6a5946,2.1]);}
  }
  return {boxes,shrubs};
}

// Bamboo at the edge of the hamlet, rows of vegetables beside a house and, in
// the months of harvest, rice that dries on mats in the sun.
export function gardenPlan(tile,look,free,rand,month) {
  const boxes=[],shrubs=[],{blocks,x,y}=tile;
  const harvest=month>=2&&month<5||month>=6.5&&month<9,thick={sunda:.13,baduy:.3,jawa:.1,timur:.07,osing:.1,banten:.08,madura:.03,tengger:0}[look]??.07;
  for(let j=0;j<blocks.length;j+=6){
    const w=blocks[j+2]/8,d=blocks[j+3]/8,a=blocks[j+4]/1000,e=x+blocks[j]/2,n=y+blocks[j+1]/2;
    if(blocks[j+5]>90||w*d>90)continue;
    const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[e+u*c-v*s,n+u*s+v*c],what=rand();
    const side=rand()<.5?-1:1,[p,q]=at(side*(w+4.6),(rand()-.5)*d);
    if(!free(p,q)||!free(p+1.8,q)||!free(p-1.8,q)||!free(p,q+1.8)||!free(p,q-1.8))continue;
    if(what<thick)for(let k=0;k<6;k++){
      const t=k*1.05;
      shrubs.push([p+Math.cos(t)*1.25,q+Math.sin(t)*1.25,t,1,4.2+rand()*1.8,1,rand()<.5?0x7f9b46:0x93a951]);
    }else if(what<thick+.2){
      const tint=look==='tengger'?[0x5f9e4f,0x86b25b,0x4c8a4a]:[0x5b8a3c,0x74994a,0x4f7a3a];
      for(let k=-1;k<=1;k++){
        const [u,v]=at(side*(w+4.6),k*1.3);
        boxes.push([u,v,a,3.8,.42,.62,tint[k+1]]);
      }
    }else if(harvest&&look!=='tengger'&&look!=='baduy'&&what<thick+.36){
      boxes.push([p,q,a,3.4,.05,2.6,0x3a6fa5]);boxes.push([p,q,a,3.1,.09,2.3,0xd3a848]);
    }
  }
  return {boxes,shrubs};
}

// A prayer house at the west end and the kitchen across the swept yard, as in a
// tanean lanjhang of Madura; the rice barn of the Baduy and of Priangan. Only
// where nothing else stands. Rows as in houseLayer.
const beside={madura:[['langgar',1,.5,4.4,4.2],['dapur',.7,1,6.4,3.6]],sunda:[['leuit',.1,.2,3.2,2.8]],baduy:[['leuit',.5,.3,3,2.6]]};
export function annexes(rows,look,open,chance) {
  const out=[],yards=[];
  for(const [,x,n,a,w,d,roof,wall] of rows)for(const [form,share,where,l,t] of beside[look]??[]){
    if(chance(x,n,form.length)>=share*(look==='madura'?.75:1))continue;
    // Local +Z is the front, west is to the left of a house that looks south.
    const u=form==='dapur'?w*.1:-(w/2+l/2+1.4),v=form==='dapur'?d/2+t/2+6.5:d*where,c=Math.cos(a),s=Math.sin(a);
    const e=x+c*u+s*v,f=n+s*u-c*v;
    if(!open(e,f,Math.hypot(l,t)/2+.8))continue;
    // A kitchen looks back at the house.
    out.push([form,e,f,form==='dapur'?a+pi:a,l,t,roof,wall]);
    if(form==='dapur')yards.push([x+s*(d/2+3.2),n-c*(d/2+3.2),a,w,.06,5.6,0xc9a77c]);
  }
  return {out,yards};
}
