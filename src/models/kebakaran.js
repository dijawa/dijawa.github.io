import * as THREE from 'three';
import { CLIP_WALK, CLIP_JOG, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD,
  PROFILE_RESIDENT, PROFILE_CHILD, PROFILE_ELDER, PROFILE_CONSTRUCTION, PROFILE_SATPAM, deterministicSeedHash as random } from './human-rig-bat.js';

// A fictional fire in the packed kampung of Krukut, Taman Sari, where nobody is
// hurt. Local +Z faces the street and the river Krukut, local +X runs north
// along the street. The houses are the ones of the regional tile.
export const place=[-2648,-3130,0,70,59,53,125,-6,41,'Krukut, Taman Sari',
  {road:true,reach:190,far:2600,detail:1100,closure:[62,34],view:[-2647,-3130,100,62,40,8],portrait:[-2654,-3132,150,66,42,13],start:17.6}];

const pi=Math.PI,{sin,cos,min,max,abs,hypot,floor}=Math;
const clamp=THREE.MathUtils.clamp,ease=THREE.MathUtils.smoothstep;
// One round of the story. The scene opens a few seconds after the first flame.
export const LAP=170,LEAD=12;
export const clock=t=>((t+LEAD)%LAP+LAP)%LAP;

// Mapped houses near the fire: [x,z,length,width,turn], five metres to the eaves.
export const houses=[[-11.54,-11.23,10.75,10.5,-1.51],[-8.76,-2.13,12.25,7,.056],[.51,-10.3,13,8.75,.025],
  [-11.07,-23.11,11.75,8.75,-1.526],[-2.78,-26.66,10,8.75,-1.523],[-10.85,8.21,12.5,10,-1.527],
  [-2.6,8.93,15.5,7.5,-1.53],[4.53,9.52,16.5,7,-1.553],[-31.23,-2.47,11.5,7.5,.09],[-31.79,-11.31,11.75,10.5,.064],
  [-32.34,-20.15,11.75,8,.041],[22.98,-9.96,17.5,10.25,-.066],[22.3,-.13,10,9.75,-.085],[22.3,11.57,13.5,10.5,1.518],
  [21.4,-21.62,14,7.5,-.002],[-1.46,-42.03,13.75,8,.039],[-15.43,-43.87,13.75,6.25,.039]]
  .map(([x,z,w,d,a])=>({x,z,w,d,a,h:5,rise:min(1.8,d*.22),ridge:.26}));
// Shacks between them, which the map leaves out: [x,z,length,width,turn,eaves].
export const shacks=[[-23.1,-32.6,5.4,4.2,1.55,3.1],[-23.2,-26,5.6,4.4,1.6,3.4],[-23.1,-19.4,5.2,4.3,1.56,2.9],[-23.2,-13,5.6,4.2,1.6,3.3],
  [-23.1,-6.6,5.2,4.4,1.55,3],[-16.4,-34.6,5.2,4.6,.06,3.2],[-10.4,-34.2,5.4,4.4,0,2.9],[-4.4,-35,5,4.4,.05,3.3],[4.5,-28.6,4.6,3.6,1.5,3],[1.6,-35.4,4.6,4,0,2.8]]
  .map(([x,z,w,d,a,h])=>({x,z,w,d,a,h:h+.6,rise:.95,ridge:.5}));
// When each roof catches fire, how long it takes, when it is out and how much burns.
const burns=[[houses[0],0,15,126,1],[houses[1],20,14,112,1],[houses[2],30,14,117,1],[houses[3],25,14,124,1],[houses[4],42,12,118,1],
  [houses[5],54,10,90,.42],[shacks[3],35,9,104,1],[shacks[2],46,9,110,1],[shacks[6],56,9,108,1]];
export const fires=burns.map(([house,from,rise,out,most])=>({house,from,rise,out,most}));
export const flame=(f,c)=>f.most*ease(c,f.from,f.from+f.rise)*(1-ease(c,f.out-24,f.out));
export const blaze=c=>fires.reduce((s,f)=>s+flame(f,c),0)/7.4;

// --- the ground: the street and the lanes lie above the soil of the yards.
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v),0,1);return hypot(x-a[0]-u*t,z-a[1]-v*t);};
const ways=[[4.5,1.12,[[-61.4,21.3],[15.1,21.1],[100.3,35.9]]],[3,.92,[[15.1,21.1],[11.6,-14.9],[-1.5,-112.3]]],[3,.92,[[11.6,-14.9],[55.8,-19.2]]],
  [3,.92,[[-45.2,-33.6],[-39,21.6]]],[3,.92,[[-57.1,50.6],[-15.8,47.3],[20.3,50.1],[52,55.5]]]];
const pads=[[-25.8,8.6,-21.5,1.6],[-25.8,6,-38,-21.5],[-36.6,-15.6,1.6,16.8]];
export function ground(x,z){
  let y=0;
  for(const [a,b,c,d] of pads)y=max(y,.6*clamp(1+2*min(x-a,b-x,z-c,d-z),0,1));
  for(const [r,h,p] of ways)for(let i=1;i<p.length;i++)y=max(y,h*clamp((r+.5-seg(x,z,p[i-1],p[i]))*2,0,1));
  return y;
}

// --- routes
function route(pts){
  const at=[0];
  for(let i=1;i<pts.length;i++)at.push(at[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const length=at.at(-1);
  return {pts,length,put(d,out){
    d=clamp(d,0,length);
    let i=1;while(i<pts.length-1&&at[i]<d)i++;
    const f=(d-at[i-1])/(at[i]-at[i-1]||1);
    out.x=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f;out.z=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;
    return out;
  }};
}
const A={x:0,z:0},B={x:0,z:0};
// The heading looks a little ahead and behind, which rounds the corners.
function along(r,d,reach){r.put(d-reach,A);r.put(d+reach,B);return Math.atan2(A.z-B.z,B.x-A.x);}
const swing=(a,b,f)=>{let d=(b-a)%(2*pi);if(d>pi)d-=2*pi;if(d<-pi)d+=2*pi;return a+d*f;};

// The vehicles: [seconds, metres along the route], and which way they face.
const left=route([[-57.5,23.35],[-41,23.35],[-30,20.4],[-23,19.35],[3,19.3],[9,19.15],[19,19.75],[57.5,26.4]]);
const right=route([[57.5,30.5],[15.1,23.2],[-24,23],[-57.5,23.35]]);
const patrol=route([[-57.5,23.4],[-27,24.1],[-13,22.7],[10,21.8],[21,20.1],[57.5,26.4]]);
const fleet=[
  {type:'fire',path:left,name:'01',keys:[[20,0],[33,66,1],[36,66],[41,60.6],[152,60.6],[163,left.length,-1]]},
  {type:'fire',path:left,name:'02',keys:[[31,0],[42,50.6,1],[154,50.6],[166,left.length,-1]]},
  {type:'fire',path:right,name:'03',keys:[[38,0],[47,31,1],[153,31],[165,right.length,-1]]},
  {type:'medic',path:right,name:'',keys:[[46,0],[54,20,1],[155,20],[167,right.length,-1]]},
  {type:'police',path:patrol,name:'',keys:[[11,0],[19,30.5,1],[141,30.5],[149,0,-1]]}
];
export const vehicles=fleet;
// Where the beacon sits on the roof of each: along the vehicle, and its height.
const beacon={fire:[2.7,3.1],medic:[.9,2.6],police:[-.2,1.75]};
export function drive(v,c,out){
  const {keys,path}=v;
  let d=keys[0][1];
  for(let i=1;i<keys.length;i++){
    const [from,a]=keys[i-1],[to,b,mode]=keys[i];
    if(c<=from)break;
    const u=min(1,(c-from)/(to-from));
    d=a+(b-a)*(mode===1?1-(1-u)**2:mode===-1?u*u:u*u*(3-2*u));
  }
  path.put(d,out);
  out.angle=along(path,d,2.6);
  out.size=clamp(min(d,path.length-d)/5,.001,1);
  return out;
}

// --- water: [nozzle x,y,z, first aim x,y,z, second aim x,y,z, arc, on, off]
export const jets=[
  [-9.2,5.1,19.3, -9.4,6.6,-1.6, -12.6,7,-9.5, 6.5,60,114],
  [3,2.35,-2.7, -.6,6.4,-9.6, -7.6,6.9,-10.6, 2.6,59,120],
  [1.9,2.35,-18, -9,6.6,-22, -3,6.6,-25.4, 2.6,64,134],
  [-19.3,2.35,4.4, -10,6.4,-3, -11.8,7,-12, 3.6,57,138],
  [29,5.1,25.7, 2.4,6.5,-9, -1.5,6.4,-24, 10,63,112],
  // The last bucket of the chain, thrown again and again.
  [-1.2,2,-3.7, -4.2,4.6,-4.6, -3.6,5.6,-6.4, .7,13,55]];
const wet=(j,c)=>ease(c,j[10],j[10]+2)*(1-ease(c,j[11]-2,j[11]));
const hoses=[[[6.8,18.2],[9.6,18],[12.4,16.6],[12,8],[10.4,0],[8.6,-2.4],[3.2,-2.75]],
  [[7.2,19],[10.6,18.8],[13.2,16],[12.8,6],[10.8,-8],[8.6,-16.4],[2.2,-18]],
  [[-10.6,18.2],[-15.2,17.8],[-18.2,15],[-17.6,9],[-19,4.4]],[[26,26.6],[25.4,27.4],[25.2,28.6]]];
const rolled=[[43,55,140,149],[45,60,140,149],[46,55,140,148],[50,53,140,144]];

// --- colours
const red=0xc4161c,white=0xf3efe6,dark=0x1d2126,glass=0x223c4a,yellow=0xf6c21a,steel=0x8b959b,zinc=0x9aa0a0,rust=0x96593a,wood=0x7b5638,orange=0xf0661f;
const cube=new THREE.BoxGeometry();
// What stands under the street lamps stays readable at night.
const inLight=k=>({...k,box:(c,x,y,z,w,h,d)=>k.m.shape(cube,c,x,y,z,w,h,d,0,false,8),shape:(geo,c,x,y,z,w,h,d,a=0)=>k.m.shape(geo,c,x,y,z,w,h,d,a,false,8)});
const drum=new THREE.CylinderGeometry(.5,.5,1,12),wheel=drum.clone().rotateX(pi/2),coil=new THREE.TorusGeometry(.5,.13,6,12);

function truck(g,name){
  const {box,shape,light}=g;
  for(const u of [2.55,-1.55,-2.75])for(const s of [-1,1]){shape(wheel,0x15181b,u,.5,s*.98,1,1,.32);shape(wheel,0xb8bec1,u,.5,s*1.13,.5,.5,.08);}
  box(dark,-.1,.66,0,7.7,.3,1.9);
  box(red,2.75,1.72,0,2.1,1.95,2.3);box(glass,3.05,2.12,0,1.56,.72,2.34);box(glass,3.79,2.1,0,.06,.78,2);
  box(white,2.75,1.2,0,2.14,.2,2.34);box(white,3.9,.72,0,.2,.34,2.3);
  box(red,-1.2,1.86,0,5.4,2.05,2.36);box(white,-1.2,1.42,0,5.44,.22,2.4);box(yellow,-1.2,1.14,0,5.44,.1,2.4);
  // Roller shutters, the pump panel and the ladder on the roof.
  for(const s of [-1,1]){
    for(const u of [-3.1,-.05])box(zinc,u,2.15,s*1.19,1.25,1.1,.05);
    for(let i=0;i<4;i++)box(0x7c8587,-3.1,1.78+i*.25,s*1.22,1.25,.03,.03);
    shape(coil,0xd8b13a,.72,1.95,s*1.2,.7,.7,.5);
    light(0xfff0c2,3.98,1.12,s*.82,.08,.24,.36);light(0xff3b22,-3.94,1.1,s*.95,.06,.24,.26);
    box(steel,-1.4,3.14,s*.38,5.2,.1,.09);
    g.text('PEMADAM',-1.55,2.62,s*1.22,2.5,s>0?0:pi,'#a51118');
  }
  for(let i=0;i<11;i++)box(steel,-3.9+i*.5,3.14,0,.07,.07,.76);
  box(dark,2.7,2.78,0,.44,.14,1.6);light(0xff2a22,2.7,2.93,-.45,.36,.18,.6);light(0x2a7dff,2.7,2.93,.45,.36,.18,.6);
  // The monitor behind the cab.
  shape(drum,steel,1.1,3.2,0,.46,.6,.46);g.beam(0xd9a72c,[1.1,3.5,0],[.7,4,0],.1);
  g.text(name,2.75,1.7,1.18,.9,0,'#a51118');
}
function van(g){
  const {box,shape,light}=g;
  for(const u of [1.6,-1.5])for(const s of [-1,1]){shape(wheel,0x15181b,u,.38,s*.86,.76,.76,.26);shape(wheel,0xb8bec1,u,.38,s*.98,.38,.38,.07);}
  box(white,-.45,1.42,0,4.1,1.75,1.95);box(white,2,1.02,0,1.2,.95,1.9);box(glass,1.72,1.72,0,.8,.66,1.86);
  box(red,-.45,1.22,0,4.12,.26,1.98);box(0x2f7d4a,-.45,.94,0,4.12,.1,1.98);
  for(const s of [-1,1]){box(red,-1,1.84,s*.985,.6,.18,.02);box(red,-1,1.84,s*.985,.18,.6,.02);light(0xfff0c2,2.61,1,s*.7,.05,.22,.32);}
  box(dark,.9,2.36,0,.36,.12,1.3);light(0xff2a22,.9,2.48,-.36,.3,.15,.5);light(0x2a7dff,.9,2.48,.36,.3,.15,.5);
}
function patrolCar(g){
  const {box,shape,light}=g;
  for(const u of [1.4,-1.35])for(const s of [-1,1]){shape(wheel,0x15181b,u,.34,s*.78,.68,.68,.24);shape(wheel,0xb8bec1,u,.34,s*.9,.34,.34,.06);}
  box(0x35383f,0,.72,0,4.4,.58,1.74);box(0x35383f,-.25,1.24,0,2.2,.5,1.56);box(glass,-.25,1.25,0,2.24,.36,1.6);box(yellow,0,.68,0,4.42,.12,1.77);
  for(const s of [-1,1])light(0xfff0c2,2.21,.78,s*.62,.04,.16,.3);
  box(dark,-.2,1.54,0,.3,.1,1.1);light(0x2a7dff,-.2,1.64,0,.26,.14,1);
}
function motorbike(g,color){
  const {box,shape}=g;
  for(const u of [.62,-.6])shape(wheel,0x15181b,u,.3,0,.6,.6,.12);
  box(color,.05,.52,0,.7,.3,.24);box(dark,-.38,.76,0,.8,.12,.26);box(color,.5,.74,0,.18,.5,.22);box(dark,.48,1.02,0,.08,.06,.62);box(color,-.55,.56,0,.5,.18,.2);
}

// A gable or hip roof over walls. Every face carries metres of its own.
function hull({x,z,w,d,a,h,rise,ridge},grow,emit){
  const c=cos(a),s=sin(a),W=w/2+grow,D=d/2+grow,r=w*ridge+(ridge===.5?grow:0),H=h+grow*.8,T=H+rise;
  const at=(u,y,v)=>[x+c*u+s*v,y,z-s*u+c*v,u,v];
  const p=[at(-W,H,-D),at(-W,H,D),at(W,H,D),at(W,H,-D)],l=at(-r,T,0),q=at(r,T,0),foot=v=>[v[0],0,v[2],v[3],v[4]];
  const face=(roof,...t)=>emit(roof,...t);
  for(let i=0;i<4;i++){const m=p[i],n=p[(i+1)%4];face(0,m,foot(m),foot(n));face(0,m,foot(n),n);}
  face(1,p[1],p[2],q);face(1,p[1],q,l);face(1,p[3],p[0],l);face(1,p[3],l,q);face(2,p[0],p[1],l);face(2,p[2],p[3],q);
}
// Height of the roof above a point of the house.
function roofAt({w,d,h,rise,ridge},u,v){return h+rise*clamp(min(1-2*abs(v)/d,(.5-abs(u)/w)/max(.001,.5-ridge)),0,1);}
const spot=({x,z,a},u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v];

// A shack with a roof of loose sheets, a door, a window and an awning.
function shack(k,b,i){
  const {x,z,w,d,a,h,rise}=b,front=k.frame(x,z,a),wall=[0xb9a58a,0x7f9b8d,0xc3b6a0,0x9c7a5a,0x8aa0ab][i%5],base=.55,m=k.m;
  front(wall,0,(h+base)/2,0,w,h-base,d);
  for(let j=0;j<4;j++)front(0x6d5a48,0,base+.35+j*(h-base-.3)/4,0,w+.03,.05,d+.03);
  const side=random(i,3)<.5?1:-1;
  front(0x5a3d2a,-w*.2,base+.95,side*d/2,.85,1.9,.09);front(0x2b343a,w*.22,base+1.35,side*d/2,.9,.7,.07);
  front([0x2f6fae,0xb54a32,0x3d8060][i%3],0,h-.35,side*(d/2+.5),w*.8,.05,1.05);
  // Sheets of zinc and rust, one tone after the other.
  const n=9,c=cos(a),s=sin(a),L=w/2+.25,D=d/2+.3,low=h-rise*.6/d,at=(u,y,v)=>m.vertex(x+c*u+s*v,y,z-s*u+c*v);
  for(let j=0;j<n;j++){
    const u=-L+2*L*j/n,v=u+2*L/n,lift=.03*(j%2),t=random(i*17+j,5);
    m.c.setHex(t<.3?rust:t<.42&&i%3===1?0x3a78b0:j%2?zinc:0x868d8e);
    for(const e of [1,-1]){
      const q=m.next;
      at(u,low+lift,e*D);at(v,low+lift,e*D);at(v,h+rise+lift+.03,0);at(u,h+rise+lift+.03,0);
      m.indices.push(...(e>0?[q,q+1,q+2,q,q+2,q+3]:[q,q+2,q+1,q,q+3,q+2]));
    }
  }
  for(let j=0;j<3;j++){const [p,o]=spot(b,(j-1)*w*.3,(j%2?1:-1)*d*.22);k.shape(coil,0x17191b,p,h+rise*.6+.08,o,.5,.9,.5,j);}
}

// The people walk along legs: [second, points, speed, heading at the end].
function walker(add,now,legs,{gesture=0,busy=gesture,fade=false,profile,still,turn=0}={}){
  for(const l of legs){l.path=route(l.pts);l.end=l.at+l.path.length/l.speed;}
  const [x,z]=legs[0].pts[0];
  const p=add(x,z,turn,gesture,(p,t)=>{
    const c=now();
    let leg=null,heading=turn;
    for(const l of legs){if(c<l.at)break;leg=l;}
    p.distance=0;p.clip=CLIP_WALK;p.gesture=gesture;p.weight=1;p.lean=0;
    let shown=fade?.001:1;
    if(!leg){p.x=x;p.z=z;}
    else{
      const run=min(leg.path.length,(c-leg.at)*leg.speed);
      leg.path.put(run,p);
      const from=legs[legs.indexOf(leg)-1]?.turn??turn,to=leg.turn??0;
      heading=leg.path.length<.05?to:swing(from,swing(along(leg.path,run,.5),to,ease(run,leg.path.length-.9,leg.path.length)),ease(c,leg.at-.01,leg.at+.45));
      if(c<leg.end){p.distance=.02+run;p.gesture=busy;p.clip=leg.speed>2?CLIP_JOG:CLIP_WALK;}
      if(fade)shown=clamp(leg===legs[0]?run/1.6:leg===legs.at(-1)?(leg.path.length-run)/1.6:1,.001,1);
    }
    p.heading=heading;p.size=shown;p.carry=c;
    if(!p.distance)still?.(p,t,c);
    p.y=ground(p.x,p.z);
  },false,profile);
  p.y=ground(x,z);
  return p;
}

// From the river to the fire, hand to hand.
const chain=route([[15.4,24.7],[15.6,17.4],[14.4,8],[12.8,-1],[9.4,-3.6],[3,-4],[-.4,-3.8]]);
const HANDS=24,step=chain.length/(HANDS-1);
export const CHAIN=[13,56];
const passing=c=>ease(c,CHAIN[0]-1,CHAIN[0]+2)*(1-ease(c,CHAIN[1]-1,CHAIN[1]+1));
const BEAT=1.15;

export function draw(k,add,site){
  const now=()=>clock(site.elapsed),{box,shape,beam}=k;
  // --- the paved yards between the houses
  for(const [i,[a,b,c,d]] of pads.entries())box([0x9d9484,0x958c7d,0xa39a89][i],(a+b)/2,.25,(c+d)/2,b-a,.7,d-c);
  for(let i=0;i<34;i++){
    const u=-35+random(i,41)*18,v=2.6+random(i,42)*13.4;
    if(i<16)box([0x8d8576,0xb0a796][i%2],u,.603+.0015*i,v,1.6+random(i,43)*2.4,.012,1.2+random(i,44)*2);
  }
  // --- shacks, their height follows the slider like the houses
  k.actor(g=>{for(const [i,b] of shacks.entries())shack(g,b,i);},g=>{g.scale.y=site.tall??1;});
  // --- the gate of the lane, with a bar that is too low for a fire engine
  const gx=[11.35,16.35],gz=16.4,gy=.95;
  {const {box}=inLight(k);
  for(const u of gx){box(0xe8e1cf,u,gy+1.75,gz,.42,3.6,.42);box(0x2f7d4a,u,gy+.5,gz,.5,1.1,.5);box(0x2f7d4a,u,gy+3.6,gz,.56,.14,.56);}
  box(0x2f7d4a,13.85,gy+3.95,gz,5.7,.8,.24);box(yellow,13.85,gy+4.4,gz,5.9,.1,.32);
  for(const s of [-1,1])k.text('GANG MELATI',13.85,gy+3.95,gz+s*.13,4.6,s>0?0:pi,'#1f6a3b');}
  for(let i=0;i<9;i++)box(i%2?dark:yellow,11.85+i*.5,gy+2.35,gz+.02,.5,.18,.14);
  k.text('MAKS 2,1 M',13.85,gy+2.75,gz+.08,1.7,0,'#b3261e');
  // --- poles of the kampung with a tangle of cables
  const poles=[[9.3,3.4],[7.5,-20.6],[-17,-29.8],[-16.7,1.2],[-35.4,14.6]];
  for(const [u,v] of poles){const y=ground(u,v);shape(drum,0x8a8d8a,u,y+3.7,v,.2,7.4,.2);box(0x6d706e,u,y+6.9,v,.9,.09,.09);box(0x4c5254,u+.18,y+4.6,v,.3,.5,.26);}
  for(let i=1;i<poles.length;i++)for(let j=0;j<3;j++){
    const [a,b]=poles[i-1],[c,d]=poles[i],y0=ground(a,b)+6.95-j*.14,y1=ground(c,d)+6.95-j*.14;
    for(let q=0;q<6;q++){
      const f=q/6,g=(q+1)/6,o=(j-1)*.35,y=t=>y0+(y1-y0)*t-(1.1+.3*j)*4*t*(1-t);
      beam(dark,[a+(c-a)*f+o,y(f),b+(d-b)*f],[a+(c-a)*g+o,y(g),b+(d-b)*g],.018);
    }
  }
  // --- water tanks, drums, washing and carts
  for(const [i,[u,v]] of [[-18,-31.4],[-25,-29.4],[6.6,-23],[-34.6,2.8],[8.2,1.2]].entries()){
    const y=ground(u,v),c=[0xf07a21,0x2d74b8,0xf07a21,0x2d74b8,0xe9e4d8][i];
    for(const a of [-.5,.5])for(const b of [-.5,.5])box(steel,u+a,y+.8,v+b,.08,1.6,.08);
    shape(drum,c,u,y+2.25,v,1.25,1.3,1.25);shape(drum,c,u,y+2.96,v,.6,.14,.6);
  }
  for(const [i,[u,v]] of [[8.9,-6.2],[8.3,-7],[-19.6,-23],[-17,-6.4],[-26.4,5],[8.8,7.4]].entries())shape(drum,[0x2d74b8,0x39414a,0xb5452f][i%3],u,ground(u,v)+.45,v,.6,.9,.6);
  for(const [a,b,c,d] of [[-19.8,-21,-19.8,-14.6],[1.4,-.6,7.4,-.4],[-34.8,6,-34.8,11]]){
    const y=ground(a,b);
    for(const [u,v] of [[a,b],[c,d]])box(wood,u,y+1,v,.09,2,.09);
    beam(0xd9d4c8,[a,y+1.95,b],[c,y+1.95,d],.015);
    for(let i=0;i<6;i++){const f=(i+.6)/6.2,along=abs(c-a)>abs(d-b);box([0xe8e2d5,0xc9412f,0x3b78b5,0xe5b23a,0x51915e,0xb56aa0][i],a+(c-a)*f,y+1.95-.4,b+(d-b)*f,along?.62:.04,.75,along?.04:.62);}
  }
  for(let i=0;i<9;i++){
    const [u,v]=i<4?[17.6+i*.72,19.1+i*.1]:[-34.6+(i-4)*.75,15.4];
    const y=ground(u,v),t=pi/2+.12*sin(i*3),c=[0xb3202a,0x2a2e33,0x2f6fae,0xe7e3da][i%4],fr=k.frame(u,v,t);
    for(const q of [.62,-.6])shape(wheel,0x15181b,u+cos(t)*q,y+.3,v-sin(t)*q,.6,.6,.12,t);
    fr(c,.05,y+.52,0,.7,.3,.24);fr(dark,-.38,y+.76,0,.8,.12,.26);fr(c,.5,y+.74,0,.18,.5,.22);fr(dark,.48,y+1.02,0,.08,.06,.62);
  }
  // A food cart left at the kerb.
  {const u=20.6,v=22.4,y=1.1;box(0x2f6fae,u,y+.8,v-3.4,1.9,.9,.9);box(0xdfe9ee,u,y+1.6,v-3.4,1.7,.7,.8);box(0xe5b23a,u,y+2.15,v-3.4,2.3,.1,1.4);for(const s of [-1,1])shape(wheel,0x15181b,u+s*.6,y+.3,v-2.95,.6,.6,.1);k.text('BAKSO',u,y+.85,v-2.93,1.6,0,'#1f5a90');}

  // --- vehicles
  const pose={};
  for(const v of fleet)k.actor(g=>v.type==='fire'?truck(inLight(g),v.name):v.type==='medic'?van(inLight(g)):patrolCar(inLight(g)),g=>{
    drive(v,now(),pose);
    g.visible=pose.size>.01;g.position.set(pose.x,1.14,pose.z);g.rotation.y=pose.angle;g.scale.setScalar(pose.size);
  });
  // --- the yellow line, up once every engine has passed
  k.actor(g=>{
    for(const [a,b,c,d] of [[-33.6,16.4,-33.6,25.2],[44.6,22.4,43,30.2]]){
      const n=3,len=hypot(c-a,d-b),t=Math.atan2(a-c,d-b)*-1,f=g.frame((a+c)/2,(b+d)/2,t);
      for(let i=0;i<=n;i++){const u=a+(c-a)*i/n,v=b+(d-b)*i/n;g.shape(drum,orange,u,.5,v,.12,1,.12);g.shape(drum,dark,u,.04,v,.5,.08,.5);}
      for(let i=0;i<18;i++)f(i%2?dark:yellow,0,.86,(i-8.5)*len/18,.03,.16,len/18);
    }
  },g=>{const c=now(),u=ease(c,57,59)*(1-ease(c,140,142));g.visible=u>.02;g.position.y=1.14;g.scale.y=max(.02,u);});

  // --- the residents, out of the lanes with what they can carry
  const wild=(p,t)=>{p.lean=.05*sin(t*1.3+p.phase*7);};
  const west=[[-18.6,-29],[-18.2,-22],[-18.4,-15],[-18.3,-9],[-18.4,-3.5],[5.4,-19.4],[3.4,-17],[6.4,-1.2],[4.6,-.6],[3.8,-24.6]];
  for(let i=0;i<34;i++){
    const w=i%2,q=w?i%5:5+i%5,[hx,hz]=west[q],home=[hx+1.1*(random(i,11)-.5),hz+2*(random(i,12)-.5)];
    const speed=2.3+random(i,13)*.7,at=w?1+floor(i/2)*2.5*(.8+.4*random(i,14)):1+floor(i/2)*1.55*(.8+.4*random(i,14));
    let pts;
    if(w){
      const j=floor(i/2),spotX=-34.4+(j%5)*2.6+2*random(i,15),spotZ=3.6+floor(j/5)*3.1+2.2*random(i,16);
      pts=[home,[-18.2+.6*random(i,17),-1],[-18.6,4.6],[-20.4,spotZ],[spotX,spotZ]];
    }else{
      const j=floor(i/2),far=9-j*1.75,mouth=13.1+random(i,18)*1.6;
      pts=[home,...(hz<-10?[[8.4,-17],[10.2,-9]]:[[9.6,-1.5]]),[12.4,6],[mouth,17],[mouth-1.4,22.6],[far+2,24.75],[far,24.9+.3*random(i,19)]];
    }
    const load=i%3?1+i%7:0,turn=w?.6+.9*random(i,20):pi/2+.8*(random(i,20)-.5);
    const go={at,pts,speed,turn},back={at:w?139+random(i,21)*7:132.5+random(i,21)*2.4,pts:[...pts].reverse(),speed:w?2.1:2.7,turn:-turn};
    const p=walker(add,now,[go,back],{gesture:load?UPPER_CARRY_TRAY:0,turn:-turn,profile:[PROFILE_RESIDENT,PROFILE_RESIDENT,PROFILE_ELDER,PROFILE_CHILD][i%7<4?0:i%7-3],
      still(p,t,c){
        // The load stands on the ground now.
        const after=c>go.end&&c<back.at;
        p.gesture=after?(c>126&&c<134?UPPER_HAIL_WAVE:[UPPER_CHAT,UPPER_HAIL_WAVE,UPPER_PHONE,0][i%4]):p.gesture;
        p.weight=p.gesture===UPPER_HAIL_WAVE?.5+.5*sin(t*3+i):1;p.lean=.05*sin(t*1.3+i);
      }});
    if(load)p.load={kind:load,go,back,turn};
  }
  // --- the chain of buckets
  const spotAt={x:0,z:0};
  for(let i=0;i<HANDS;i++){
    chain.put(i*step,spotAt);
    // They stand on both sides of the line and the buckets pass between them.
    const line=along(chain,i*step,.6),face=line+pi/2*(i%2?1:-1),slot=[spotAt.x-.44*cos(face),spotAt.z+.44*sin(face)];
    const first=[slot[0]+(random(i,31)-.5)*2.2,slot[1]+(i<4?-3-random(i,32)*2:(random(i,32)-.5)*3)];
    if(i>15)first[1]=min(max(first[1],-4.9),.2);
    // Later they make way for the hoses and watch from the wall of the lane.
    const rest=3+i*.72,trail=[slot];
    for(let d=i*step-1.6;d>rest;d-=1.6){chain.put(d,spotAt);trail.push([spotAt.x,spotAt.z]);}
    chain.put(rest,spotAt);
    if(spotAt.z>16)trail.push([15.6,19.6],[22.6+i*.75,20.7+.5*(i%2)]);else trail.push([spotAt.x+.75,spotAt.z]);
    const turn=i%3?1.9:pi/2;
    walker(add,now,[{at:7.4+random(i,33)*2,pts:[first,slot],speed:1.5,turn:face},{at:CHAIN[1]+.4+(HANDS-i)*.06,pts:trail,speed:1.7,turn},
      {at:139.5+random(i,34)*3.5,pts:[...trail].reverse().slice(0,-1).concat([first]),speed:1.6,turn}],{turn,still(p,t,c){
        const w=passing(c);
        if(c>CHAIN[0]-2&&c<CHAIN[1]+.4){
          p.gesture=UPPER_CARRY_TRAY;p.weight=w;
          p.heading=face-(i%2?1:-1)*.85*w*cos(pi*(c/BEAT-i));p.lean=.12*w*sin(pi*(c/BEAT-i));
        }else{p.gesture=c>126&&c<134||i%3===0?UPPER_HAIL_WAVE:i%3===1?UPPER_CHAT:0;p.weight=.5+.5*sin(t*4+i);}
      }});
  }
  // --- the crews, one behind the other on each hose
  const crew=[[0,0,[8.3,19.3]],[1,0,[8.5,20.2]],[2,1,[-12,18.7]]];
  for(const [h,from,door] of crew)for(let i=0;i<3;i++){
    const [on,out]=rolled[h],path=route(hoses[h]),pts=[door];
    const end=path.length-i*1.35-(i?.3:.15);
    for(let d=3;d<end-1;d+=2){path.put(d,spotAt);pts.push([spotAt.x+.35*(i-1),spotAt.z]);}
    path.put(end,spotAt);pts.push([spotAt.x,spotAt.z]);
    const len=route(pts).length,j=jets[[1,2,3][h]],aim=c=>Math.atan2(-(sway(j,c,5)-spotZ),sway(j,c,3)-spotX),spotX=pts.at(-1)[0],spotZ=pts.at(-1)[1];
    const p=walker(add,now,[{at:on+i*.5,pts,speed:len/(out-on-1),turn:aim(out)},{at:138.3+i*.4,pts:[...pts].reverse(),speed:len/10.5,turn:0}],
      {gesture:UPPER_WORK_GUARD,fade:true,profile:PROFILE_CONSTRUCTION,still(p,t,c){if(p.size>.5&&c<138.3){p.heading=aim(c);p.lean=.1+.03*sin(t*9+i);}}});
    p.tint=h===1?0xd9661f:0x25324a;p.helmet=true;
  }
  // Pump operators, the commander, medics and the police.
  const post=(at,x,z,sx,sz,turn,gesture,tint,helmet,till=145,speed=1.7)=>{
    const p=walker(add,now,[{at,pts:[[sx,sz],[x,z]],speed,turn},{at:till,pts:[[x,z],[sx,sz]],speed,turn}],{gesture:0,fade:true,turn,profile:PROFILE_SATPAM,
      still(p,t,c){p.gesture=c>126&&c<133?UPPER_HAIL_WAVE:gesture;p.weight=gesture===UPPER_HAIL_WAVE?.6+.4*sin(t*4+x):1;p.lean=.03*sin(t*1.1+x);}});
    p.tint=tint;p.helmet=helmet;
  };
  post(44,-.6,21.5,-2.6,20.9,pi/2,UPPER_WORK_GUARD,0x25324a,true);post(45,-10.6,21.5,-8.6,20.9,pi/2,UPPER_WORK_GUARD,0x25324a,true);
  post(50,25,28.4,26.6,26.9,-pi/2,UPPER_WORK_GUARD,0xd9661f,true);post(43,9.6,21.6,5,21.1,.9,UPPER_HAIL_WAVE,0xe8e2d2,true);
  post(50,28.2,22.9,27.6,23.6,pi/2,UPPER_WORK_GUARD,0xd9661f,true);post(47,-14.8,18.4,-11.6,18,2,UPPER_HAIL_WAVE,0x25324a,true);
  post(57,33.2,27.2,34.7,26.9,2.4,UPPER_CHAT,0xe9efe9,false);post(57.5,33.4,25.7,34.7,25.8,-2.4,UPPER_CHAT,0xe9efe9,false);post(58,36.4,24.3,35.4,25,1.6,UPPER_PHONE,0xe9efe9,false);
  post(20,-31.3,25,-29.8,24.9,pi,UPPER_HAIL_WAVE,0x4a4238,false,136);post(19.1,-32.6,17.6,-29.9,22.6,pi,UPPER_WORK_GUARD,0x4a4238,false,136,2.8);
  post(22.6,41.2,23.9,38.6,21.4,-.2,UPPER_HAIL_WAVE,0x4a4238,false);post(23,42.6,22.4,38.6,21.4,0,UPPER_WORK_GUARD,0x4a4238,false);

  // --- onlookers at both ends of the street and on the other bank
  const bank=u=>(u<-15.8?47.3+(-15.8-u)*.08:47.3+(u+15.8)*.0776)-1.7;
  for(let i=0;i<78;i++){
    let to,from,way,turn;
    if(i<20){
      const u=-39.9+(i%4)*1.15+.5*random(i,51),v=5+floor(i/4)*3+1.6*random(i,52);
      to=[u,v];from=[-44.2,-24];way=[[-42.6,-10],[-40.4,2]];turn=.55+.3*random(i,53);
    }else if(i<44){
      const j=i-20,u=46.4+(j%6)*1.75+.7*random(i,51),road=21.1+(u-15.1)*.1737;
      to=[u,road-4.2-floor(j/6)*1.02-.25*random(i,52)];from=[58.2,to[1]+1.2];way=[];turn=pi-.35+.3*random(i,53);
    }else{
      const j=i-44,u=-36+j*1.62+.8*random(i,51);
      to=[u,bank(u)+(j%3===2?1.3:0)+.3*random(i,52)];const s=u<-8?-1:1;from=[s*57,bank(0)+(s<0?4.6:5.2)];way=[[s*(s<0?46:36),bank(0)+(s<0?3.6:4.4)]];
      turn=pi/2+Math.atan2(u+8,60)*1.1+.2*(random(i,53)-.5);
    }
    const speed=1.25+.5*random(i,55),phone=i%5!==0&&i%5!==3,resident=random(i,54)<.5;
    const mood=(p,t,c)=>{
      p.gesture=c>126.5&&c<134&&i%4?UPPER_HAIL_WAVE:phone?UPPER_PHONE:i%5?UPPER_CHAT:UPPER_HAIL_WAVE;
      p.weight=p.gesture===UPPER_HAIL_WAVE?.5+.5*sin(t*(c>126&&c<134?7:2.4)+i):1;p.lean=.04*sin(t*1.2+i);
    };
    // Half of them live here and never leave, the others come to look.
    const p=resident?walker(add,now,[{at:0,pts:[to,[to[0]+.01,to[1]]],speed:9,turn}],{turn,still:mood,profile:i%6?PROFILE_RESIDENT:PROFILE_CHILD})
      :walker(add,now,[{at:9+random(i,56)*30,pts:[from,...way,to],speed:speed+.9,turn},{at:138+random(i,57)*5,pts:[to,...[...way].reverse(),from],speed:max(speed+.9,route([from,...way,to]).length/23),turn}],{fade:true,turn,still:mood});
    p.phone=phone;p.watch=turn;
  }
}

// Where a jet points: it wanders between its two aims.
function sway(j,c,axis){const f=.5+.5*sin(c*.42+j[0]);return j[axis]+(j[axis+3]-j[axis])*f;}

const NOISE=`
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*vnoise(p)+.28*vnoise(p*2.1+7.3)+.17*vnoise(p*4.3+3.1);}
`;
// aLife: the second a spot catches fire, the seconds it takes to grow, the second
// it is out, and its strength. The same curve as flame() above.
const LIFE=`
uniform float uT,uTime,uScale,uNight,uFar;
float fire(vec4 l,float t){return l.w*smoothstep(l.x,l.x+l.y,t)*(1.-smoothstep(l.z-24.,l.z,t));}
`;
const SCREEN='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
const wind=[1,-.28];

export function live(site,group,people){
  const now=()=>clock(site.elapsed),own=new THREE.Group();
  own.name='Api kampung';
  const shared={uT:{value:0},uTime:{value:0},uScale:{value:1},uNight:{value:0},uFar:{value:1}};
  const uFire={value:fires.map(f=>new THREE.Vector4(f.house.x,f.house.h+.8,f.house.z,0))};
  const quad=new THREE.PlaneGeometry(1,1);
  // Billboards with attributes of their own, moved by the graphics card.
  function sprites(name,rows,attributes,material,order){
    const geo=new THREE.InstancedBufferGeometry();
    geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);
    let at=0;
    for(const [key,size] of attributes){const from=at;geo.setAttribute(key,new THREE.InstancedBufferAttribute(Float32Array.from(rows.flatMap(r=>r.slice(from,from+size))),size));at+=size;}
    geo.instanceCount=rows.length;
    const mesh=new THREE.Mesh(geo,material);
    mesh.name=name;mesh.frustumCulled=false;mesh.renderOrder=order;
    own.add(mesh);
    return mesh;
  }
  const blend={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};

  // --- flames on the roofs and out of the windows
  const tongues=[],puffs=[],sparks=[];
  for(const [i,f] of fires.entries()){
    const b=f.house,big=b.ridge<.5,area=b.w*b.d,count=Math.round(big?26*f.most+4:11);
    for(let j=0;j<count;j++){
      const s=i*97+j,side=j%5===4&&f.most===1;
      let u=(random(s,61)-.5)*b.w*.86,v=(random(s,62)-.5)*b.d*.86;
      // The front row only burns along the edge that faces the fire.
      if(f.most<1){u=(-.46+.16*random(s,61))*b.w;}
      if(side){if(j%2)u=b.w*.51*(j%4<2?1:-1);else v=b.d*.52;}
      const y=side?b.h*.62:roofAt(b,u,v)-.25,[x,z]=spot(b,u,v),late=hypot(u,v)/b.w*12*random(s,63);
      const size=(big?3.7:2.5)*(.6+.8*random(s,64))*(side?.66:1);
      tongues.push([x,y,z,random(s,65),size,.65+.7*random(s,66),0,f.from+late,f.rise*.7,f.out-late*.8,min(1,f.most*1.8)]);
    }
    // A wide halo for each house, the light in the smoke.
    if(big&&f.most===1)tongues.push([b.x,b.h+2.2,b.z,random(i,67),19,0,1,f.from,f.rise,f.out,.8]);
    const thick=Math.round(big?(i?54:100)*(f.most<1?.35:1):24);
    for(let j=0;j<thick;j++){
      const s=i*131+j,[x,z]=spot(b,(random(s,71)-.5)*b.w*.6,(random(s,72)-.5)*b.d*.6);
      puffs.push([x,b.h+1.6,z,(j+random(s,73)*.8)/thick,big?1:.72,0,random(s,74),f.from-3,f.rise+4,f.out+8,min(1,f.most*1.5)]);
    }
    // Steam where the water lands, and wisps while it cools.
    const mist=big?13:6;
    for(let j=0;j<mist;j++){
      const s=i*151+j,[x,z]=spot(b,(random(s,75)-.5)*b.w*.8,(random(s,76)-.5)*b.d*.8);
      puffs.push([x,b.h+.6,z,(j+random(s,77)*.8)/mist,big?1:.7,1,random(s,78),max(60,f.from+22),9,f.out+46,1]);
    }
    for(let j=0;j<(big?20:9);j++){
      const s=i*171+j,[x,z]=spot(b,(random(s,81)-.5)*b.w*.8,(random(s,82)-.5)*b.d*.8);
      sparks.push([x,b.h+1.4,z,random(s,83),random(s,84),random(s,85),f.from,f.rise,f.out,f.most]);
    }
  }
  // In an even mix any part of the rows will do on a weak device.
  const mix=(i,j)=>random(i.key,111)-random(j.key,111);
  puffs.forEach((p,i)=>{p.key=i;});puffs.sort(mix);
  const uniforms={...shared};
  sprites('Lidah api',tongues,[['aPos',3],['aSeed',4],['aLife',4]],new THREE.ShaderMaterial({...blend,uniforms,
    vertexShader:LIFE+`
attribute vec3 aPos;attribute vec4 aSeed,aLife;varying vec2 vUv;varying vec3 vHeat;
void main(){
  float e=fire(aLife,uT);vUv=uv;vHeat=vec3(e,aSeed.x*31.,aSeed.w);
  if(e<.015){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec3 p=aPos;p.y*=uScale;
  if(aSeed.w>.5){
    vec4 w=modelMatrix*vec4(p,1.);
    w.xyz+=(right*position.x+up*position.y)*aSeed.y*(.7+.3*e)*uFar;
    gl_Position=projectionMatrix*viewMatrix*w;return;
  }
  float u=fract(uTime*aSeed.z+aSeed.x),s=aSeed.y*(.6+.4*uFar)*(.3+.7*e)*pow(sin(3.1416*min(1.,u+.12)),.55);
  p.y+=u*1.3*e;
  float h=position.y+.42;
  p.x+=${wind[0].toFixed(2)}*h*h*s*.62+.25*sin(uTime*5.+aSeed.x*40.)*h;p.z+=${wind[1].toFixed(2)}*h*h*s*.62;
  vec4 w=modelMatrix*vec4(p,1.);
  w.xyz+=right*position.x*s*(.95+.5*fract(aSeed.x*7.))+normalize(vec3(0.,1.,0.)+up*.35)*h*s*(1.05+.85*fract(aSeed.x*13.));
  gl_Position=projectionMatrix*viewMatrix*w;
}`,
    fragmentShader:NOISE+`uniform float uTime,uNight;varying vec2 vUv;varying vec3 vHeat;
void main(){
  vec2 p=vec2(vUv.x*2.-1.,vUv.y);
  if(vHeat.z>.5){
    float d=length(vUv-.5)*2.,g=pow(max(0.,1.-d),2.2)*vHeat.x*(.05+.07*uNight)*(.86+.14*sin(uTime*9.+vHeat.y));
    gl_FragColor=vec4(vec3(1.,.27,.03)*g,0.);
  }else{
  // A bright body whose tip is torn into tongues that rise and let go.
  float n=fbm(vec2(p.x*1.1+vHeat.y,p.y*1.35-uTime*1.15)),m=fbm(vec2(p.x*2.1-vHeat.y,p.y*2.-uTime*1.9));
  float w=.8*sqrt(max(0.,1.-p.y))*smoothstep(-.12,.24,p.y);
  float d=w-abs(p.x+(n-.5)*1.5*p.y)-(m-.2)*1.35*p.y;
  float a=smoothstep(.0,.1,d);
  if(a<.01)discard;
  float heat=clamp(d*1.35+.24-p.y*.4+(m-.5)*.6,0.,1.);
  vec3 c=mix(vec3(.4,.035,.0),vec3(.92,.17,.0),smoothstep(.0,.2,heat));
  c=mix(c,vec3(1.3,.5,.004),smoothstep(.18,.42,heat));c=mix(c,vec3(1.8,1.2,.14),smoothstep(.42,.78,heat));
  a*=smoothstep(0.,.25,vHeat.x);
  // The night adds a bloom of its own.
  gl_FragColor=vec4(c*a*(1.-.42*uNight),a*.94);
  }`+SCREEN+'}'}),7);

  // --- smoke. The strength belongs to the second a puff left the roof.
  const smokeRows=[['aPos',3],['aSeed',4],['aLife',4]],smoke=new THREE.ShaderMaterial({...blend,uniforms,
    vertexShader:LIFE+`
attribute vec3 aPos;attribute vec4 aSeed,aLife;varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone;varying vec3 vEye;varying vec4 vSheet;varying vec2 vProj;
void main(){
  bool steam=aSeed.z>.5;
  float life=steam?8.:24.,k=uTime/life+aSeed.x,u=fract(k),age=u*life,turn=floor(k);
  float r=fract(sin(turn*12.7+aSeed.w*91.7)*4375.5),born=mod(uT-age,${LAP}.);
  float e=fire(aLife,born);
  vUv=uv;
  if(e<.02){gl_Position=vec4(2.,2.,2.,1.);return;}
  float big=aSeed.y*(.55+.45*e);
  vec3 p=aPos;p.y*=uScale;
  float up=steam?17.*(1.-exp(-age/5.)):128.*(1.-exp(-age/15.))*(.82+.3*r);
  p.y+=up*big;
  float drift=(steam?.42:.47)*pow(age,1.5)*(.86+.28*r);
  p.x+=${wind[0].toFixed(2)}*drift+(r-.5)*age*.36+sin(age*.8+r*20.)*.09*age;
  p.z+=${wind[1].toFixed(2)}*drift+(fract(r*7.)-.5)*age*.34;
  float size=(steam?3.4+1.7*age:5.2+1.25*age)*big*(.85+.3*fract(r*13.));
  // Seen from afar the column is drawn larger, like a landmark on a map.
  p=aPos+(p-aPos)*uFar;size*=uFar;
  float cooled=smoothstep(66.,112.,born);
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),top=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  float a=r*6.28+age*.08*(r-.5);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
  vec4 w=modelMatrix*vec4(p,1.);
  w.xyz+=(right*q.x+top*q.y)*size;
  vec4 eye=viewMatrix*w;gl_Position=projectionMatrix*eye;vEye=eye.xyz;
  // The sheet through the column that stands for the depth of all puffs.
  vec3 back=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]),face=normalize(back+normalize(vec3(back.x,.0001,back.z)));
  vSheet.xyz=mat3(viewMatrix)*face;
  vSheet.w=dot(vSheet.xyz,(viewMatrix*modelMatrix*vec4(-6.,6.,-14.,1.)).xyz);
  vProj=vec2(projectionMatrix[2][2],projectionMatrix[3][2]);
  float fade=smoothstep(0.,.05,u)*(1.-smoothstep(steam?.3:.6,1.,u));
  vPuff=vec4(fade*sqrt(e)*(steam?-.25:mix(1.,.55,cooled)),r*17.+aSeed.w*9.,u,a);
  // Dark soot first, grey once the water is on, white steam at the end.
  vec3 day=steam?vec3(.86,.87,.87):mix(vec3(.012,.011,.011),vec3(.5,.49,.48),cooled*.85+.1*u);
  vTone=day*mix(1.,steam?.2:.3,uNight);
  float glow=fire(aLife,uT)*exp(-up/6.)*(.08+.4*uNight);
  vTone+=vec3(1.,.22,.03)*glow*(steam?.4:.75);
}`,
    fragmentShader:NOISE+`varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone,vEye;varying vec4 vSheet;varying vec2 vProj;uniform float uNight;
void main(){
  vec2 p=vUv*2.-1.;float d=dot(p,p);if(d>1.)discard;
  float n=fbm(p*1.5+vPuff.y);
  float a=smoothstep(.0,vPuff.x<.0?.8:.34,(1.-d)*1.3-(1.-n)*(.78+.2*vPuff.z))*abs(vPuff.x);
  #ifdef CORE
  if(a<.5)discard;
  float z=vEye.z*vSheet.w/min(-.0001,dot(vSheet.xyz,vEye));
  gl_FragDepth=clamp(.5-.5*(vProj.x*z+vProj.y)/z,0.,1.);
  #endif
  if(a<.008)discard;
  // Billows catch the light from above.
  float c=cos(vPuff.w),s=sin(vPuff.w);float high=(s*p.x+c*p.y);
  vec3 col=vTone*(.72+.75*n)+vec3(.02,.018,.017)*(1.-.8*uNight)*smoothstep(-.1,.9,high+(n-.5)*1.3);
  gl_FragColor=vec4(col*a,a);`+SCREEN+'}'});
  const smokeMesh=sprites('Asap',puffs,smokeRows,smoke,5);
  // The thick part also writes a depth afterwards: the lens effect draws the
  // creases of the city by depth, and they would show through the smoke. All
  // puffs share one smooth sheet, so that no puff gets an outline of its own.
  const core=smoke.clone();
  Object.assign(core,{uniforms,defines:{CORE:1},colorWrite:false,depthWrite:true});
  const coreMesh=new THREE.Mesh(smokeMesh.geometry,core);
  coreMesh.name='Inti asap';coreMesh.frustumCulled=false;coreMesh.renderOrder=11;own.add(coreMesh);

  // --- embers
  const emberMesh=sprites('Bara',sparks,[['aPos',3],['aSeed',3],['aLife',4]],new THREE.ShaderMaterial({...blend,uniforms,
    vertexShader:LIFE+`
attribute vec3 aPos,aSeed;attribute vec4 aLife;varying vec2 vUv;varying float vHot;
void main(){
  float life=3.+3.*aSeed.y,k=uTime/life+aSeed.x,u=fract(k),age=u*life;
  float r=fract(sin(floor(k)*7.1+aSeed.z*77.)*4375.5),e=fire(aLife,mod(uT-age,${LAP}.));
  vUv=uv;vHot=e*(1.-u*u)*(.6+.4*sin(uTime*13.+aSeed.z*50.));
  if(e<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 p=aPos;p.y=p.y*uScale+age*(2.8+2.4*r);
  p.x+=${wind[0].toFixed(2)}*age*age*.34+sin(age*2.3+r*30.)*(.5+.3*age);p.z+=(r-.5)*age*2.4+cos(age*1.9+aSeed.z*20.)*.6;
  vec4 c=viewMatrix*modelMatrix*vec4(p,1.);
  // Never thinner than a pixel or so, or they vanish from afar.
  float size=max(.17,-c.z*.0011/projectionMatrix[1][1]*2.4);
  c.xy+=position.xy*size;
  gl_Position=projectionMatrix*c;
}`,
    fragmentShader:'varying vec2 vUv;varying float vHot;void main(){float a=1.-smoothstep(.4,1.,length(vUv-.5)*2.);gl_FragColor=vec4(vec3(2.6,.95,.18)*a*vHot,a*vHot*.4);'+SCREEN+'}'}),8);

  // --- charred shells that fit over the houses, and the light of the fire on
  // the walls, the ground and the river around them.
  const char={pos:[],nrm:[],aLife:[],aFace:[]},lightPos=[],lightNrm=[],a=new THREE.Vector3(),b=new THREE.Vector3(),q=new THREE.Vector3();
  const normal=(p,s,r)=>a.set(s[0]-p[0],s[1]-p[1],s[2]-p[2]).cross(b.set(r[0]-p[0],r[1]-p[1],r[2]-p[2])).normalize();
  const bar=new THREE.BoxGeometry().toNonIndexed(),turn=new THREE.Matrix4(),tilt=new THREE.Euler();
  for(const [i,f] of fires.entries()){
    const {house}=f;
    hull(house,.09,(roof,...t)=>{
      const n=normal(...t);
      for(const p of t){char.pos.push(p[0],p[1],p[2]);char.nrm.push(n.x,n.y,n.z);char.aLife.push(f.from,f.rise,f.out,f.most);char.aFace.push(p[3],p[4],roof,i*7.3+(f.most<1?100:0));}
    });
    // Rafters that stick out of the burnt roof.
    if(f.most===1)for(let j=0;j<(house.ridge<.5?8:4);j++){
      const s=i*37+j,u=(random(s,91)-.5)*house.w*.72,v=(random(s,92)-.5)*house.d*.62,[x,z]=spot(house,u,v),y=roofAt(house,u,v)+.32;
      turn.makeRotationFromEuler(tilt.set((random(s,93)-.5)*1.5,house.a+(j%2)*pi/2,(random(s,94)-.5)*1.1));
      for(let v=0;v<bar.attributes.position.count;v++){
        a.fromBufferAttribute(bar.attributes.position,v).multiply(q.set(2.3+random(s,95)*1.6,.17,.17)).applyMatrix4(turn);
        b.fromBufferAttribute(bar.attributes.normal,v).transformDirection(turn);
        char.pos.push(x+a.x,y+a.y,z+a.z);char.nrm.push(b.x,b.y,b.z);char.aLife.push(f.from,f.rise,f.out,f.most);char.aFace.push(j,0,3,i*7.3);
      }
    }
  }
  const charGeo=new THREE.BufferGeometry();
  for(const [key,values,size] of [['position',char.pos,3],['normal',char.nrm,3],['aLife',char.aLife,4],['aFace',char.aFace,4]])charGeo.setAttribute(key,new THREE.Float32BufferAttribute(values,size));
  const charMat=new THREE.MeshLambertMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  charMat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,shared);
    shader.vertexShader='attribute vec4 aLife,aFace;varying vec4 vFace;varying vec3 vBurn,vAt;\n'+LIFE+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vFace=aFace;vAt=position;
      float lost=1.-smoothstep(${LAP-17}.,${LAP-5}.,uT);
      vBurn=vec3(smoothstep(aLife.x+3.,aLife.x+aLife.y+13.,uT)*lost,fire(aLife,uT),lost);`);
    shader.fragmentShader='varying vec4 vFace;varying vec3 vBurn,vAt;uniform float uTime;\n'+NOISE+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      bool wall=vFace.z<.5,roof=vFace.z>.5&&vFace.z<2.5;
      vec2 m=wall?vec2(vFace.x+vFace.y,vAt.y*1.1):vFace.xy;
      float n=fbm(m*.42+vFace.w),fine=fbm(m*2.3+vFace.w);
      float b=vBurn.x;
      // The front row keeps most of its roof.
      if(vFace.w>90.)b*=smoothstep(1.5,-6.5,vAt.z-7.)*.95;
      float edge=b*1.5-n-.28*fine-(wall?.42-.08*vAt.y:0.);
      if(roof||wall){if(edge<0.)discard;}else if(b<.72+.03*vFace.x)discard;
      vec3 soot=mix(vec3(.021,.018,.017),vec3(.115,.108,.1),smoothstep(.45,.8,fine)*(wall?.5:.8));
      float hot=0.;
      if(roof){
        // Holes between the battens, where the tiles have fallen in.
        float along=vFace.z<1.5?vFace.x:vFace.y,down=vFace.z<1.5?vFace.y:vFace.x;
        float hole=smoothstep(.02,.06,edge-.34-.3*vnoise(m*.55+vFace.w*2.));
        float bat=max(step(abs(fract(along/.95)-.5),.09),step(abs(fract(down/1.7)-.5),.045));
        soot=mix(soot,mix(vec3(.004),vec3(.075,.052,.04),bat),hole);
        hot=hole*(1.-bat)*smoothstep(.3,.85,vnoise(m*.8+vec2(uTime*.22,-uTime*.3)))*.9;
      }else if(wall){
        vec2 w=vec2(fract((vFace.x+vFace.y)/2.7)-.5,vAt.y);
        float pane=step(abs(w.x),.2)*step(1.5,w.y)*step(w.y,3.1);
        soot=mix(soot,vec3(.004),pane);hot=pane*smoothstep(.15,.8,vnoise(vec2(w.x*5.+vFace.w,w.y*1.6-uTime*2.6))+.35-.22*(w.y-1.5))*1.1;
      }
      float vein=smoothstep(.1,.0,abs(fbm(m*1.3+vFace.w+3.)-.47))*.8;
      float rim=exp(-max(edge,0.)*15.);
      diffuseColor.rgb=soot;
      totalEmissiveRadiance+=(vec3(1.1,.16,.008)*(rim*.95+vein*.4)+vec3(1.25,.24,.012)*hot)*vBurn.y*(.8+.2*sin(uTime*7.+vFace.w+n*9.));`);
  };
  const charMesh=new THREE.Mesh(charGeo,charMat);
  charMesh.name='Atap hangus';charMesh.receiveShadow=true;charMesh.frustumCulled=false;

  const lit=(p,s,r,n)=>{for(const v of [p,s,r]){lightPos.push(v[0],v[1],v[2]);lightNrm.push(n.x,n.y,n.z);}};
  for(const house of [...houses,...shacks])hull(house,.06,(roof,...t)=>lit(...t,normal(...t)));
  const NX=56,NZ=56,X0=-47,Z0=-40,SX=1.5,SZ=1.5,level=(i,j)=>{const x=X0+i*SX,z=Z0+j*SZ;return [x,z>26.4&&z<44?.78:ground(x,z)+.07,z];},water=new THREE.Vector3(0,2,0),flat=new THREE.Vector3(0,1,0);
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){
    const p=level(i,j),r=level(i+1,j),s=level(i,j+1),t=level(i+1,j+1),z=Z0+(j+.5)*SZ,n=z>26.4&&z<44?water:flat;
    lit(p,s,t,n);lit(p,t,r,n);
  }
  const lightGeo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(lightPos,3)).setAttribute('normal',new THREE.Float32BufferAttribute(lightNrm,3));
  const lightMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,
    uniforms:{...shared,uFire},
    vertexShader:'varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:NOISE+`uniform vec4 uFire[${fires.length}];uniform float uNight,uTime;varying vec3 vP,vN;
void main(){
  bool water=vN.y>1.5;float sum=0.;vec3 n=normalize(vN);
  float ripple=water?smoothstep(.35,.75,vnoise(vec2(vP.x*.9+sin(uTime*.7+vP.z)*.5,vP.z*2.6-uTime*1.3))):0.;
  for(int i=0;i<${fires.length};i++){
    vec4 f=uFire[i];if(f.w<.01)continue;
    vec3 l=f.xyz-vP;float d=dot(l,l);
    if(water)sum+=f.w*ripple*exp(-l.x*l.x*.016)*.42*exp((26.-vP.z)*.06);
    else sum+=f.w*(max(0.,dot(n,l)/sqrt(d))*.85+.15)*22./(26.+d);
  }
  float g=sum*(.1+.44*uNight);if(g<.004)discard;
  gl_FragColor=vec4(vec3(1.,.29,.035)*g,1.);`+SCREEN+'}'});
  const lightMesh=new THREE.Mesh(lightGeo,lightMat);
  lightMesh.name='Cahaya api';lightMesh.renderOrder=2;lightMesh.frustumCulled=false;
  const tall=new THREE.Group();
  tall.add(charMesh,lightMesh);own.add(tall);

  // --- hoses that unroll, all in one mesh
  const tubes={pos:[],nrm:[],aRun:[]};
  for(const [i,pts] of hoses.entries()){
    const curve=new THREE.CatmullRomCurve3(pts.map(([x,z],j)=>new THREE.Vector3(x,i===3?(j?j===1?1.05:.5:1.7):ground(x,z)+.08,z)),false,'centripetal');
    const n=i===3?10:70,tube=new THREE.TubeGeometry(curve,n,i===3?.13:.085,5);
    // Lay it on the ground, over the kerbs. The nozzle end rises to the hands.
    const p=tube.attributes.position,w=tube.attributes.uv;
    for(let v=0;v<p.count;v++){const s=w.getX(v);if(i<3){const c=curve.getPointAt(s);p.setY(v,p.getY(v)-c.y+ground(c.x,c.z)+.09+1.1*ease(s,.955,1));}}
    tube.computeVertexNormals();
    for(const v of tube.index.array){tubes.pos.push(p.getX(v),p.getY(v),p.getZ(v));tubes.nrm.push(tube.attributes.normal.getX(v),tube.attributes.normal.getY(v),tube.attributes.normal.getZ(v));tubes.aRun.push(w.getX(v),i);}
  }
  const hoseGeo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(tubes.pos,3)).setAttribute('normal',new THREE.Float32BufferAttribute(tubes.nrm,3)).setAttribute('aRun',new THREE.Float32BufferAttribute(tubes.aRun,2));
  const uRoll={value:new THREE.Vector4()},hoseMat=new THREE.MeshLambertMaterial({color:0xd8b55a});
  hoseMat.onBeforeCompile=shader=>{
    shader.uniforms.uRoll=uRoll;
    shader.vertexShader='attribute vec2 aRun;varying vec2 vRun;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRun=aRun;');
    shader.fragmentShader='varying vec2 vRun;uniform vec4 uRoll;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      int i=int(vRun.y+.5);if(vRun.x>uRoll[i]-.0005)discard;
      if(i==3)diffuseColor.rgb=vec3(.03);else if(i==1)diffuseColor.rgb=vec3(.55,.06,.04);`);
  };
  const hoseMesh=new THREE.Mesh(hoseGeo,hoseMat);
  hoseMesh.name='Selang';hoseMesh.receiveShadow=true;hoseMesh.frustumCulled=false;own.add(hoseMesh);

  // --- water: a ribbon for the solid part of each jet, and drops around it
  const drops=[];
  for(const [i,j] of jets.entries()){
    const bucket=i===5,n=bucket?26:90;
    if(!bucket)for(let s=0;s<14;s++)drops.push([s/14,1/14,i,0,...j.slice(0,3),j[9],...j.slice(3,6),j[10],...j.slice(6,9),j[11]]);
    for(let s=0;s<n;s++)drops.push([random(i*300+s,101),random(i*300+s,102),i,bucket?2:1,...j.slice(0,3),j[9],...j.slice(3,6),j[10],...j.slice(6,9),j[11]]);
  }
  const waterMesh=sprites('Semprotan air',drops,[['aDrop',4],['aFrom',4],['aAim',4],['aNext',4]],new THREE.ShaderMaterial({...blend,uniforms,
    vertexShader:LIFE+`
attribute vec4 aDrop,aFrom,aAim,aNext;varying vec2 vUv;varying vec4 vLook;
vec3 path(float q,float t){
  vec3 to=mix(aAim.xyz,aNext.xyz,.5+.5*sin(t*.42+aFrom.x)),o=aFrom.xyz;to.y*=uScale;
  vec3 p=mix(o,to,q);p.y+=aFrom.w*4.*q*(1.-q);return p;
}
void main(){
  float fly=.9+aFrom.w*.09;vUv=uv;
  vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  vec4 w;float a=1.;
  if(aDrop.w<.5){
    float q=aDrop.x+uv.y*aDrop.y,t=uT-q*fly;
    a=smoothstep(aAim.w,aAim.w+.3,t)*(1.-smoothstep(aNext.w-.3,aNext.w,t))*(1.-.75*q*q);
    vec3 p=path(q,t),d=normalize(path(q+.02,t)-path(q-.02,t)),s=normalize(cross(d,eye-p));
    p+=s*position.x*(.24+.75*q*q);
    w=modelMatrix*vec4(p,1.);vLook=vec4(a*.9,q,0.,0.);
  }else{
    bool bucket=aDrop.w>1.5;
    float k=bucket?uT/${(BEAT*2).toFixed(2)}:uTime/(fly*1.25)+aDrop.x,u=fract(k),q=bucket?u*2.2-aDrop.x*.35:u*1.25;
    float t=uT-(bucket?0.:min(q,1.)*fly);
    a=bucket?step(0.,q)*step(q,1.05):1.;
    a*=smoothstep(aAim.w,aAim.w+.3,t)*(1.-smoothstep(aNext.w-.3,aNext.w,t));
    float r=fract(aDrop.y*7.+floor(k)*.37),r2=fract(r*13.7),spread=bucket?.7*q:.12+1.5*q*q;
    vec3 p=path(min(q,1.),t)+(vec3(r,r2,fract(r2*17.))-.5)*spread;
    // Past the roof it splashes up and falls back.
    float over=max(0.,q-1.);p+=vec3((r-.5)*16.,(2.6-over*20.)*2.*r2,(r2-.5)*16.)*over;
    p.y-=bucket?0.:.6*q*q*r;
    w=modelMatrix*vec4(p,1.);
    vec4 c=viewMatrix*w;c.xy+=position.xy*(bucket?.26:.17+.42*q*r)*(1.-over*1.5);
    vLook=vec4(a*(bucket?.8:.55),q,1.,0.);
    gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*c;return;
  }
  gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;
}`,
    fragmentShader:NOISE+`uniform float uTime,uNight;varying vec2 vUv;varying vec4 vLook;
void main(){
  float a=vLook.x;
  if(vLook.z<.5){float e=1.-abs(vUv.x*2.-1.);a*=smoothstep(0.,.5,e)*(.62+.6*vnoise(vec2(vUv.x*3.,vLook.y*26.-uTime*17.)));}
  else a*=1.-smoothstep(.25,1.,length(vUv-.5)*2.);
  a=min(a,1.);if(a<.01)discard;
  vec3 c=mix(vec3(.8,.93,1.),vec3(.4,.5,.6),uNight)+vec3(.5,.22,.06)*uNight*smoothstep(.45,1.,vLook.y);
  gl_FragColor=vec4(c*a,a*.8);`+SCREEN+'}'}),6);

  // --- rotating beacons and the screens of the phones
  const halo=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`varying vec2 vUv;varying vec3 vC;void main(){vUv=uv;vC=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(instanceMatrix[0].xyz);c.z+=.5;gl_Position=projectionMatrix*c;}`,
    fragmentShader:'varying vec2 vUv;varying vec3 vC;void main(){float d=max(0.,1.-length(vUv-.5)*2.);gl_FragColor=vec4(vC*(d*d*.8+pow(d,9.)*2.),1.);'+SCREEN+'}'});
  const watchers=people.filter(p=>p.phone),lamps=new THREE.InstancedMesh(quad,halo,fleet.length*2+watchers.length);
  lamps.name='Lampu rotator';lamps.frustumCulled=false;lamps.renderOrder=9;
  const color=new THREE.Color(),m=new THREE.Matrix4(),pose={x:0,z:0},rgb=[new THREE.Color(1,.05,.03),new THREE.Color(.06,.22,1),new THREE.Color(.3,.42,.5)];
  for(let i=0;i<lamps.count;i++)lamps.setColorAt(i,rgb[i<fleet.length*2?fleet[i>>1].type==='police'?1:i%2:2]);
  own.add(lamps);

  // --- helmets, buckets and the goods of the residents
  const batch=(name,geo,colors)=>{
    const mesh=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial(),colors.length);
    mesh.name=name;mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;
    colors.forEach((c,i)=>{mesh.setColorAt(i,color.setHex(c));mesh.setMatrixAt(i,m.makeScale(0,0,0));});
    own.add(mesh);
    return mesh;
  };
  const crew=people.filter(p=>p.helmet),helmets=batch('Helm',new THREE.SphereGeometry(.17,10,6,0,2*pi,0,pi*.56),crew.map((p,i)=>i%4===3?0xf2ede0:0xf2c318));
  const BUCKETS=floor(HANDS/2),pails=batch('Ember',new THREE.CylinderGeometry(.25,.18,.4,10,1),Array.from({length:BUCKETS},(_,i)=>[0xd23b2e,0x2b72c4,0x2f9b57,0xf2c21c][i%4]));
  // [length, height, depth, colour, height in the hands]
  const goods=[null,[1.7,.26,.85,0xd9c7b0],[.95,.6,.16,0x22262b],[.6,.5,.45,0xb5452f],[.7,.45,.5,0x3b78b5],[.5,1.15,.5,0xe9e4d8],[.75,.55,.55,0xb48a4a],[.36,.62,.36,0x5fa04a]];
  const movers=people.filter(p=>p.load),cargo=batch('Barang',new THREE.BoxGeometry(),movers.map(p=>goods[p.load.kind][3]));
  for(const v of [helmets,pails,cargo,lamps])v.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const v=new THREE.Vector3(),hand={x:0,z:0};

  function sync(){
    const c=now();
    shared.uT.value=c;shared.uTime.value=site.elapsed%7200;
    for(let i=0;i<fires.length;i++)uFire.value[i].w=flame(fires[i],c)*(fires[i].house.ridge<.5?1:.5)*(.84+.1*sin(site.elapsed*8.3+i*2.1)+.08*sin(site.elapsed*13.7+i*4.7));
    for(let i=0;i<4;i++){const r=rolled[i];uRoll.value.setComponent(i,ease(c,r[0],r[1])*(1-ease(c,r[2],r[3])));}
    hoseMesh.visible=c>43&&c<149;
  }
  function update(t,eco){
    sync();
    const c=now();
    for(let i=0;i<fleet.length;i++){
      drive(fleet[i],c,pose);
      const high=beacon[fleet[i].type],on=c>fleet[i].keys[0][0]&&c<fleet[i].keys.at(-1)[0];
      for(let j=0;j<2;j++){
        const phase=site.elapsed*7.5+i*1.7+j*pi,s=on?pose.size*max(0,sin(phase))*(2.3+2.6*shared.uNight.value):0,o=(j?1:-1)*.5;
        m.makeScale(s,s,s).setPosition(pose.x+cos(pose.angle)*high[0]+sin(pose.angle)*o,1.14+high[1],pose.z-sin(pose.angle)*high[0]+cos(pose.angle)*o);
        lamps.setMatrixAt(i*2+j,m);
      }
    }
    for(let i=0;i<watchers.length;i++){
      const p=watchers[i],s=p.gesture===UPPER_PHONE&&!p.distance?p.size*.75*shared.uNight.value:0;
      m.makeScale(s,s,s).setPosition(p.x+cos(p.heading)*.3,p.y+1.45*p.scale,p.z-sin(p.heading)*.3);
      lamps.setMatrixAt(fleet.length*2+i,m);
    }
    lamps.instanceMatrix.needsUpdate=true;
    for(let i=0;i<crew.length;i++){
      const p=crew[i],s=p.size*1.06;
      m.makeRotationY(p.heading).scale(v.set(s,s,s)).setPosition(p.x+cos(p.heading)*(.03+p.lean*.6),p.y+1.62*p.scale*p.size,p.z-sin(p.heading)*(.03+p.lean*.6));
      helmets.setMatrixAt(i,m);
    }
    helmets.instanceMatrix.needsUpdate=true;
    // Two hands to a bucket: it waits, then swings on to the next pair.
    const w=passing(c),run=c/BEAT;
    for(let i=0;i<BUCKETS;i++){
      const beat=run+i*2,whole=floor(beat),f=ease(beat-whole,.3,.95),s=(whole%HANDS+f)*step;
      chain.put(s,hand);
      const k=w*clamp(min(s,chain.length+.3-s)*2.5,0,1);
      m.makeScale(k,k,k).setPosition(hand.x,ground(hand.x,hand.z)+.98-.16*sin(pi*f),hand.z);
      pails.setMatrixAt(i,m);
    }
    pails.instanceMatrix.needsUpdate=true;pails.visible=w>0;
    for(let i=0;i<movers.length;i++){
      const p=movers[i],{kind,go,back}=p.load,[l,h,d]=goods[kind],down=ease(c,go.end,go.end+.7)*(1-ease(c,back.at-.8,back.at));
      const reach=.46+.2*down,y=p.y+(.98*p.scale)*(1-down)+h/2*down;
      m.makeRotationY(p.heading+pi/2).scale(v.set(l,h,d)).setPosition(p.x+cos(p.heading)*reach,y,p.z-sin(p.heading)*reach);
      cargo.setMatrixAt(i,m);
    }
    cargo.instanceMatrix.needsUpdate=true;
  }
  let folk;
  function stage(dt,{night,height,scale,eco}){
    sync();
    shared.uNight.value=night;shared.uFar.value=1+1.9*ease(height,150,950);shared.uScale.value=scale;site.tall=scale;tall.scale.y=scale;
    const near=height<750;
    folk??=[...group.children.filter(o=>o.isInstancedMesh),helmets,pails,cargo];
    for(const mesh of folk)mesh.visible=near;
    pails.visible=near&&passing(now())>0;
    emberMesh.visible=!eco||near;waterMesh.visible=height<1400;
    smokeMesh.geometry.instanceCount=eco?floor(puffs.length*.55):puffs.length;coreMesh.visible=!eco||height>300;
  }

  // --- what is heard, one cue a frame
  const last={};
  function every(name,seconds,c){
    const n=floor(c/seconds);
    if(last[name]===n)return false;
    const first=last[name]===undefined;last[name]=n;
    return !first;
  }
  let before;
  function cue(){
    const t=site.elapsed,c=now(),from=before;
    before=c;
    if(from===undefined||c<from||c-from>1)return;
    if(from<126.6&&c>=126.6)return 'cheer';
    if(from<34&&c>=34||from<43&&c>=43)return 'horn';
    // Read all clocks, so that none of them runs late after a silence.
    const siren=every('siren',2.4,t),spray=every('spray',1.6,t+.7),shout=every('shout',4.3,t+.4),crackle=every('crackle',.42,t+.2);
    if(siren&&c>8&&c<56)return 'siren';
    if(spray&&jets.some((j,i)=>i<5&&c>j[10]&&c<j[11]))return 'spray';
    if(shout&&c<60)return 'shout';
    if(crackle&&blaze(c)>.06)return c>64&&random(floor(t*7),7)<.3?'hiss':'crackle';
  }
  sync();
  return {group:own,update,stage,cue,hear:1300,glow:night=>1+night*(.7+1.1*min(1,blaze(now())*1.4))};
}

// A burst of noise through a filter, the base of the fire and of the water.
function burst({ctx,bus,noise,random},type,hz,q,volume,at,length,attack=.004){
  const t=ctx.currentTime+.02+at,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
  source.buffer=noise;filter.type=type;filter.frequency.value=hz;filter.Q.value=q;
  gain.gain.setValueAtTime(.0001,t);
  gain.gain.linearRampToValueAtTime(max(.0002,volume),t+attack);
  gain.gain.exponentialRampToValueAtTime(.0001,t+length);
  stereo.pan.value=random(-.6,.6);
  source.connect(filter).connect(gain).connect(stereo).connect(bus);
  source.start(t,random(0,1.5));source.stop(t+length+.02);
}
export const sounds={
  // The two tones of a fire engine, a little out of step with each other.
  siren({ctx,bus,note},near){
    const t=ctx.currentTime+.02,v=.05*near;
    note(bus,'sine',t,2.35,[520,980,980,520],v,-.5,.4,.06);
    note(bus,'sine',t+.04,2.3,[528,995,990,524],v*.55,-.5,.4,.06);
  },
  horn({ctx,bus,horn,note},near){
    const t=ctx.currentTime+.02;
    for(const [at,length] of [[0,.38],[.5,.75]])for(const [hz,v] of [[262,.075],[330,.055]])note(bus,horn,t+at,length,[hz*.98,hz,hz*.985],v*near,-.1,.1,.06);
  },
  crackle(kit,near){
    burst(kit,'lowpass',190,.8,.2*near,0,.7,.2);
    for(let i=0;i<4;i++)burst(kit,'bandpass',kit.random(1400,4200),1.6,kit.random(.05,.2)*near,kit.random(0,.4),kit.random(.02,.06));
  },
  hiss(kit,near){burst(kit,'highpass',3600,.5,.05*near,0,.6,.18);},
  spray(kit,near){burst(kit,'bandpass',1900,.45,.11*near,0,1.95,.35);burst(kit,'highpass',4200,.4,.03*near,0,1.9,.4);},
  // Two voices call out: a-pi, a-pi.
  shout({ctx,bus,horn,note,random},near){
    const t=ctx.currentTime+.02;
    for(let i=0;i<2;i++){
      const hz=random(210,330),side=random(-.6,.6),at=t+i*random(.3,.7);
      note(bus,horn,at,.2,[hz,hz*1.12],.028*near,side,side,.2);note(bus,horn,at+.22,.34,[hz*1.35,hz*1.5,hz*1.15],.034*near,side,side,.14);
    }
  },
  cheer(kit,near){
    const {ctx,bus,horn,note,random}=kit,t=ctx.currentTime+.02;
    for(let i=0;i<13;i++){const hz=i%3?random(220,360):random(130,190),at=t+random(0,.6),side=random(-.8,.8);note(bus,horn,at,random(.7,1.4),[hz*.9,hz*1.3,hz*1.35,hz],.02*near,side,side,.2);}
    for(let i=0;i<34;i++)burst(kit,'bandpass',random(1100,1900),1.4,.09*near,.5+random(0,3),.07);
  }
};
