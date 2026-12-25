import { UPPER_CARRY_TRAY, UPPER_CHAT, UPPER_DINE, UPPER_HAIL_WAVE, UPPER_PHONE, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_ELDER, PROFILE_MUSICIAN, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, bead, box, bronze, cone, cos, drum, floor, many, mould, pi, rattle, rounds, sin, thump, wear } from './_alat.js';

// Lebaran ketupat on the shore of Jepara, a week after Idulfitri: hills of rice
// cakes in woven palm leaf, food for everybody and decorated fishing boats.
// Local -Z faces the sea. `boats` lists their places in local metres.
const leaf=0xb9c65a, pale=0xe6e09a, gold=0xe2ab38, red=0xb8322a, wood=0x8a5a30, green=0x2c7a4b;
export const ROUND=40;
const hill=mould(({shape,rod})=>{
  for(const s of [-.85,.85])rod(wood,[-2.8,1,s],[2.8,1,s],.06);
  shape(box,red,0,1.08,0,2.4,.16,2);shape(box,gold,0,1.18,0,2.44,.05,2.04);
  shape(cone,0x6d8f3c,0,2.75,0,1.9,3.1,1.9);
  for(let j=0;j<10;j++){
    const n=17-j,r=1.02-j*.095,y=1.42+j*.28;
    for(let i=0;i<n;i++){const a=i/n*2*pi+j*.4;shape(bead,(i+j)%3?leaf:pale,r*cos(a),y,r*sin(a),.3,.36,.3,[0,a,0]);}
  }
  shape(ball,0xf6f0dd,0,4.35,0,.34,.4,.34);
  for(let i=0;i<6;i++){const a=i/6*2*pi;rod([red,gold,green][i%3],[0,4.4,0],[.55*cos(a),4.95,.55*sin(a)],.025);}
});
// A wooden boat of nine metres with a high bow, striped and full of flags.
const boat=mould(({shape,rod,sheet})=>{
  for(const s of [-1,1]){
    sheet(0x2c74b3,[-3.6,.1,s*.7],[3.2,.1,s*.7],[4.7,1.5,0],[3.4,1.15,s*1.2],[-4,1,s*1.15]);
    sheet(0xf2efe4,[-4,1,s*1.16],[3.4,1.15,s*1.21],[4.72,1.52,0],[3.4,1.35,s*1.22],[-4,1.2,s*1.17]);
    sheet(red,[-4,1.2,s*1.17],[3.4,1.35,s*1.22],[4.75,1.75,0],[3.4,1.48,s*1.23],[-4,1.32,s*1.18]);
  }
  sheet(0x9b6a3c,[-4,.8,-1.1],[3.3,.9,-1.1],[4.5,1.3,0],[3.3,.9,1.1],[-4,.8,1.1]);sheet(0x2c74b3,[-4,.1,-.7],[-4,1.3,-1.17],[-4,1.3,1.17],[-4,.1,.7]);
  for(const x of [-3,-.6])for(const s of [-1,1])rod(wood,[x,.9,s*.95],[x,2.5,s*.95],.05);
  shape(box,0xe08a1e,-1.8,2.55,0,3,.1,2.3);
  rod(wood,[1.4,.9,0],[1.4,5.2,0],.06);
  for(const [x,y] of [[4.7,1.75],[-4,2.4]])for(let i=1;i<9;i++){const f=i/9;shape(cone,[red,gold,green,0xf5f2ea][i%4],1.4+(x-1.4)*f,5.1+(y-5.1)*f-.25,0,.36,.5,.04,[pi,0,0]);}
});

export function draw(k,add,site) {
  const [w,d]=site.yard;
  for(const s of [-1,1]){k.box(wood,s*4.6,2.6,d-1,.2,5.2,.2);for(let i=0;i<6;i++)k.shape(bead,i%2?leaf:pale,s*4.6,.9+i*.75,d-1.25,.34,.42,.34);}
  k.box(green,0,4.8,d-1,9.6,1,.12);k.text('LEBARAN KETUPAT JEPARA',0,4.8,d-.92,8.6,0,'#2c7a4b');
  // Tables with ketupat, lepet, opor and drinks.
  for(let i=0;i<4;i++){
    const x=(i<2?-1:1)*(w-2.4),z=-d+4+(i%2)*6;
    k.box([red,green,0xe08a1e,0x2c74b3][i],x,2.4,z,3.4,.12,3.6);
    for(const a of [-1,1])for(const b of [-1,1])k.box(0x49535a,x+a*1.55,1.2,z+b*1.6,.07,2.4,.07);
    k.box(0xf5f2ea,x,.8,z,1.3,.08,3);
    for(let j=0;j<10;j++)k.shape(j%3===2?drum:bead,j%3===2?0xd9c48a:j%2?leaf:pale,x-.4+(j%3)*.4,.95,z-1.3+j*.28,.24,.24,.24);
    for(let j=0;j<5;j++)add(x-Math.sign(x)*1.2,z-1.3+j*.65,x<0?pi:0,j%2?UPPER_DINE:UPPER_CARRY_TRAY,null,false,j===4?PROFILE_CHILD:undefined);
    add(x+Math.sign(x)*1,z,x<0?0:pi,UPPER_WORK_GUARD);
  }
  // Bearers beside the two hills, elders in front, everybody else around them.
  for(const s of [-1,1])for(const u of [-2.4,2.4])for(const v of [-.9,.9])add(s*4+u,-1+v,pi/2,UPPER_WORK_GUARD).tint=red;
  for(let i=0;i<6;i++)add(-2.5+i,-d+2.6,-pi/2,0,null,false,PROFILE_ELDER).tint=0xf5f2ea;
  for(let r=0,n=0;r<4;r++)for(let i=0;i<24;i++,n++){
    const a=pi*(.04+.92*(i+.5*(r%2))/24),x=(w-5.2-r*.2)*cos(a)*(.78+r*.09),z=1.6+(d-4.4)*sin(a)*(.5+r*.15);
    add(x,z,Math.atan2(z+1,-x),[UPPER_HAIL_WAVE,UPPER_PHONE,UPPER_CHAT][n%3],(p,t)=>{p.weight=.5+.4*sin(t*1.5+n);p.lean=.04*sin(t+n);},false,n%7===2?PROFILE_CHILD:undefined);
  }
  for(let i=0;i<4;i++){
    const x=-3+i*2,z=-d+.9;
    k.shape(drum,0x8c4a22,x,.7,z,.62,.9,.62);k.shape(drum,0xf0dfc0,x,1.17,z,.6,.04,.6);
    add(x,z-.75,-pi/2,UPPER_CARRY_TRAY,(p,t)=>{p.weight=.4+.6*Math.abs(sin(t*4+i));},false,PROFILE_MUSICIAN).tint=green;
  }
  // Two or three on board of every boat.
  site.boats.forEach(([x,z,a],i)=>{
    for(let j=0;j<3;j++){
      const u=[2.2,.4,-3][j];
      add(0,0,a,j?UPPER_HAIL_WAVE:0,(p,t)=>{const q=bob(site,i,t);p.x=q.x+cos(q.a)*u;p.z=q.z-sin(q.a)*u;p.y=q.y+.85;p.heading=q.a+(j===1?pi/2:0);p.weight=.5+.4*sin(t*2+j);}).tint=[red,gold,0x2c74b3][j];
    }
  });
}
function bob(site,i,t) {
  const [x,z,a]=site.boats[i],u=5*sin(t*.09+i*1.7);
  return {x:x+cos(a)*u,z:z-sin(a)*u,y:site.sea+.09*sin(t*.9+i*2),a:a+.04*sin(t*.3+i)};
}
export function live(site,group) {
  const hills=many(group,hill,2,undefined,'Gunungan ketupat'),boats=many(group,boat,site.boats.length,undefined,'Perahu hias');
  for(const i of [0,1])hills.put(i,i?4:-4,0,-1,0);
  hills.sent();
  return {update(t){
      site.boats.forEach((_,i)=>{const q=bob(site,i,t);boats.put(i,q.x,q.y,q.z,q.a,1,1,1,.02*sin(t*.8+i),.035*sin(t*1.1+i));});
      boats.sent();
    },hear:700,cue:rounds(site,6.4,[[.1,'rebana'],[3.3,'rebana']])};
}
export const sounds={
  rebana:(kit,near)=>{const t=kit.ctx.currentTime+.02;for(const [u,v] of [[0,1],[.4,.5],[.6,.5],[.8,1],[1.2,.5],[1.6,1],[2,.5],[2.2,.5],[2.4,1]]){thump(kit,t+u,near*.5*v,150);rattle(kit,t+u,near*.5*v,.06,3200);}bronze(kit,t,140,near*.4,2.4);}
};
