import { groundShader } from '../relief.js';
import * as THREE from 'three';
import { G } from '../shaders.js';
import { NOISE } from '../materials/architecture.js';
import { builder } from './venues.js';
import { buildCarBody } from './car-bodies.js';
import { CLIP_JOG, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_DINE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD,
  PROFILE_RESIDENT, PROFILE_SATPAM, PROFILE_CONSTRUCTION, PROFILE_CHILD, PROFILE_PKL, deterministicSeedHash as random } from './human-rig-bat.js';

// A fictional flood in the bend of the Ciliwung at Kampung Pulo, opposite
// Kampung Melayu. Nobody is hurt: everyone on a roof is fetched by boat.
// World metres in the tables, the group stands at CX, CZ with its axes on the map.
const CX=3290, CZ=4660;
export const place=[CX,CZ,0,0,170,138,60,40,37,'Kampung Pulo, Kampung Melayu',
  {road:true,reach:330,far:4200,detail:1500,closure:[170,117],view:[3340,4746,82,36,40,2],portrait:[3334,4742,98,30,42,2],start:15.75,weather:'rain'}];

const {sin,cos,min,max,hypot,floor,abs,PI:pi}=Math;
const ease=THREE.MathUtils.smoothstep,clamp=THREE.MathUtils.clamp,lerp=THREE.MathUtils.lerp,mod=(a,b)=>((a%b)+b)%b;
const dark=0x202a3b,white=0xf4f1e6,orange=0xf26a1b,navy=0x29394a,steel=0x59646c,wood=0x8a6239,blue=0x2b6cb0,red=0xc8322b,yellow=0xf0b429;

// --- the story, one round of 150 seconds.
export const ROUND=150;
const LOW=-.45, HIGH=.8;
// Height of the water in metres above the streets.
export function level(e){
  const t=mod(e,ROUND),swell=.025*sin(e*.5);
  return lerp(lerp(.2,HIGH,ease(t,0,28)),LOW,ease(t,86,122))+.65*ease(t,138,ROUND)+swell*ease(t,20,34)*(1-ease(t,80,92));
}
// Mud shows where the water has been, until the next flood washes over it.
export const mud=e=>{const t=mod(e,ROUND);return ease(t,84,92)*(1-ease(t,136,147));};

// --- the ground. The river as mapped, the houses of the map around it.
const RIVER=[
  [3173,4800,3163,4825,3184,4867,3144,4868,3138,4814,3144,4788,3160,4778,3198,4772,3283,4775,3299,4768,3328,4721,3325,4684,3314,4649,3278,4618,
    3232,4571,3197,4520,3170,4492,3148,4462,3124,4417,3099,4400,3110,4380,3128,4380,3160,4428,3257,4549,3322,4619,3345,4648,3363,4685,3366,4701,
    3365,4737,3357,4759,3350,4770,3334,4787,3311,4795,3269,4802],
  [3270,5080,3248,5027,3144,4868,3184,4867,3195,4888,3205,4897,3234,4954,3292,5043,3300,5080]];
// Centre x, z, length, depth, angle and wall height, as in assets/metro.
export const houses=[
  [3186.5,4725.5,14.75,9.5,1.571,5],[3134.5,4753,15.5,6.5,4.623,5],[3158,4720.5,12,7,-0.05,5],[3142.5,4729,17.75,5.5,-1.671,5],
  [3148,4736.5,16.25,5.25,-1.608,5],[3136,4726,14.75,6,1.571,5],[3128.5,4780,9.75,9.75,1.324,5],[3155,4652,11.75,8.25,1.5,5],
  [3157,4670.5,14.75,7,1.571,5],[3134.5,4669,16.5,14.75,1.571,5],[3140,4701.5,19.5,6.5,1.571,5],[3164,4702,18.25,5.25,-1.636,5],
  [3175.5,4697,11.25,7.75,1.571,5],[3186,4710.5,10,8.25,1.571,5],[3192,4669,19.5,12.5,1.601,5],[3167,4668.5,14.75,11.25,-1.518,5],
  [3177,4649.5,11.5,8.25,0.052,5],[3192.5,4653,10.5,8.25,1.63,5],[3167.5,4635,14,10.75,0.253,5],[3163,4619,16.5,9,-2.924,5],
  [3133.5,4625,12.75,7.25,-1.381,5],[3147,4620,13.75,6.5,1.658,5],[3155,4574,14.75,13.75,-1.158,5],[3131.5,4599.5,20,11.25,1.919,5],
  [3147.5,4552.5,22.75,12.75,-1.163,5],[3200,4603,13.25,8.5,2.001,5],[3164,4553.5,11,9.25,0.509,5],[3128.5,4556,12,11.25,0.49,5],
  [3426,4560,25,16.5,0.094,5],[3341,4574.5,62,22.5,2.596,5],[3209.5,4567,14.25,11.25,0.49,5],[3216.5,4577.5,16,8.75,0.461,5],
  [3199.5,4588,12,7.5,-1.104,5],[3223,4585.5,16.75,9.75,0.445,5],[3229,4593.5,17,8.75,0.477,5],[3241,4608.5,13.25,11.5,-2.519,5],
  [3253,4639,13.25,7.25,-1.291,5],[3228.5,4634,15.5,6,-2.87,5],[3221,4620.5,17.75,15.5,-1.194,5],[3220.5,4675.5,13,8.25,1.571,5],
  [3233.5,4674.5,11.25,7.75,1.571,5],[3205,4675,16,7.75,-1.534,5],[3215,4701,21.25,7.75,-1.599,5],[3204.5,4694.5,13.25,6.75,-1.707,5],
  [3200,4717.5,11,9.5,-0.11,5],[3226.5,4702,22.75,10.75,-1.597,5],[3248.5,4673,18.5,15.25,-3.071,5],[3250,4707.5,26.75,6.5,1.548,5],
  [3238,4703,23.75,9,1.505,5],[3270,4708,25.5,10,-1.618,5],[3258.5,4707.5,26,6.5,1.571,5],[3263,4659.5,11.5,11.5,0.206,5],
  [3277.5,4658,14.75,6,0.282,5],[3293,4653,14.25,7,0.083,5],[3297,4669.5,24.75,12,-1.449,5],[3286,4672,13,7.25,-1.434,5],
  [3296,4703.5,19.5,7.75,1.571,5],[3306.5,4702.5,14.25,7,1.571,5],[3356.5,4616.5,63,23.5,2.581,5],[3423.5,4601.5,18.25,7.75,0.132,5],
  [3410,4573,16.25,9,-1.423,5],[3421,4593.5,21.5,7.25,0.137,5],[3418.5,4735.5,62,13.5,-1.299,5],[3393.5,4698,13,6.75,1.851,5],
  [3395.5,4673.5,26,13,0.324,5],[3406.5,4693,23.25,17.75,-1.28,5],[3390,4665,32.25,5,-2.845,5],[3391.5,4733.5,16.75,6.75,-2.855,5],
  [3414,4777.5,14,8.75,-1.261,5],[3428,4769,17,5.5,0.286,5],[3394,4740.5,15,6.75,-2.86,5],[3407.5,4742.5,54,8.75,-1.292,5],[3298,4724,13.75,6,0,5],
  [3302,4732.5,14.25,6.5,3.1,5],[3288.5,4745,12.5,7,1.571,5],[3276.5,4735.5,17.5,8.25,-1.467,5],[3248,4744,25.5,9.5,1.633,5],
  [3235.5,4725.5,13,7.75,1.571,5],[3218,4727,24,5.25,3.018,5],[3222,4719.5,18.25,6.5,-0.132,5],[3224.5,4736.5,14.5,8.25,-0.123,5],
  [3200.5,4729,10.5,8.25,1.571,5],[3209.5,4751.5,14.75,7.5,-1.857,5],[3200.5,4750,10,8.5,1.384,5],[3235.5,4747.5,18.25,6.5,1.571,5],
  [3220.5,4753,12,10.75,-0.05,5],[3154,4756.5,26,12,2.981,6],[3283,4708,24.25,13,1.546,6],[3356.5,4558,14.75,11,-2.073,9],
  [3316.5,4553.5,17.75,7.5,3.41,9],[3294,4547.5,19.75,12.25,-1.104,9],[3387,4651.5,23.5,20.75,3.402,21]
];
// The banks beyond the detailed part, in pairs, away from the flood. The brown
// water thins out along them into the colour of the map.
const FAR=[
  [3125.6,4420,3156.8,4420,3118,4396,3144,4389,3110,4368,3132,4359,3096,4319,3121,4315,3081,4297,3107,4284,3061,4281,3076,4261,3036,4273,3043,4252,
    3002,4269,3001,4249,2967,4276,2958,4266,2946,4298,2925,4298,2938,4322,2909,4325,2939,4341,2907,4338,2964,4385,2938,4385,2968,4401,2943,4405,
    2966,4426,2941,4422,2960,4444,2936,4435,2935,4476,2926,4447],
  [3230.3,5000,3264,5000,3248,5027,3282,5028,3258,5045,3293,5045,3267,5062,3297,5071,3268,5100,3298,5100,3269,5168,3300,5168,3270,5235,3302,5241,
    3259,5265,3284,5276,3217,5319,3236,5333,3174,5356,3194,5378,3133,5418,3155,5426,3118,5448,3137,5452,3109,5485,3128,5486,3117,5511,3138,5513,
    3143,5546,3166,5546,3209,5587,3235,5583]];
const STEP=1.5,X0=3096,Z0=4420,NX=246,NZ=390,COARSE=6;
function bank(x,z){
  let best=1e9,inside=false;
  for(const p of RIVER)for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    const a=p[j],b=p[j+1],u=p[i]-a,v=p[i+1]-b,s=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1);
    best=min(best,(x-a-u*s)**2+(z-b-v*s)**2);
    if((p[i+1]>z)!==(b>z)&&x<(a-p[i])*(z-p[i+1])/(b-p[i+1])+p[i])inside=!inside;
  }
  return (inside?-1:1)*Math.sqrt(best);
}
function noise(x,z){
  const i=floor(x),j=floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>random(a*157+b*3571,7);
  return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v);
}
const blob=(x,z,a,b,r,s,from,to)=>1-ease(hypot((x-a)/r,(z-b)/s),from,to);
// How far the flood reaches: not under the bridge, and less far downstream.
const reach=z=>ease(z,4432,4505)*(1-ease(z,4784,4824));
function rise(x,z,shore){
  if(shore<2.5)return -.55+max(shore,-12)*.12+.55*ease(shore,0,2.5);
  const n=noise(x*.11,z*.11)*.7+noise(x*.31+40,z*.31)*.3-.5;
  let e=min(2,(z>4785&&x>3165?.25:.062)*(shore-2.5))+.34*n;
  // The low village inside the bend, and the lanes to Jatinegara Barat.
  e=lerp(e,.07+.16*n,blob(x,z,3243,4700,90,80,.8,1.14));
  e=lerp(e,.17+.42*ease(x,3350,3432)+.25*n,blob(x,z,3390,4648,47,46,.75,1.15));
  // The camp is on higher ground.
  return e+1.7*blob(x,z,3394,4774,40,33,.8,1.12);
}
let made;
export function ground(){
  if(made)return made;
  const shore=[],nx=Math.ceil(NX*STEP/COARSE)+2,nz=Math.ceil(NZ*STEP/COARSE)+2;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)shore.push(bank(X0+i*COARSE,Z0+j*COARSE));
  const height=new Float32Array(NX*NZ),wall=new Float32Array(NX*NZ).fill(6);
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){
    const u=i*STEP/COARSE,v=j*STEP/COARSE,a=floor(u),b=floor(v),k=b*nx+a;
    const s=lerp(lerp(shore[k],shore[k+1],u-a),lerp(shore[k+nx],shore[k+nx+1],u-a),v-b);
    height[j*NX+i]=rise(X0+i*STEP,Z0+j*STEP,s);
  }
  // Distance to the nearest wall, for the foam around the houses.
  for(const [x,z,w,d,a] of houses){
    const r=hypot(w,d)/2+6,c=cos(a),s=sin(a);
    for(let j=max(0,floor((z-r-Z0)/STEP));j<min(NZ,(z+r-Z0)/STEP);j++)for(let i=max(0,floor((x-r-X0)/STEP));i<min(NX,(x+r-X0)/STEP);i++){
      const p=X0+i*STEP-x,q=Z0+j*STEP-z,u=abs(p*c-q*s)-w/2,v=abs(p*s+q*c)-d/2;
      const far=hypot(max(u,0),max(v,0))+min(max(u,v),0);
      wall[j*NX+i]=min(wall[j*NX+i],far);
    }
  }
  return made={height,wall};
}
export function elevation(x,z){
  const {height}=ground(),u=clamp((x-X0)/STEP,0,NX-1.001),v=clamp((z-Z0)/STEP,0,NZ-1.001),i=floor(u),j=floor(v),k=j*NX+i;
  return lerp(lerp(height[k],height[k+1],u-i),lerp(height[k+NX],height[k+NX+1],u-i),v-j);
}
// The streets of the map lie up to 1.2 m above the ground, more in a storm.
const BASE=1.32;
const base=()=>BASE+.36*G.uFlood.value;
// Depth of the water, and the height of its surface or of the mud. The surface
// is level where it is deep and runs out on the street at its edge, as in the shader.
export const depth=(x,z,e)=>lerp(LOW,level(e),reach(z))-elevation(x,z);
export function surface(x,z,e){
  const up=lerp(LOW,level(e),reach(z)),g=elevation(x,z);
  return base()+max(up-max(0,g)*(1-ease(up-g,.15,.6)),min(g,0));
}

// --- ways through the scene, by distance.
function track(points,rounded=.5,closed=false){
  const curve=new THREE.CatmullRomCurve3(points.map(([x,z,y=0])=>new THREE.Vector3(x,y,z)),closed,'catmullrom',rounded);
  const length=curve.getLength(),n=Math.ceil(length*1.5),at=curve.getSpacedPoints(n);
  return {length,at(d,out){
    const u=clamp(d/length,0,1)*n,i=min(n-1,floor(u)),f=u-i,near=closed?k=>at[mod(k,n)]:k=>at[clamp(k,0,n)],a=at[i],b=at[i+1],p=near(i-2),q=near(i+3);
    out.x=lerp(a.x,b.x,f);out.z=lerp(a.z,b.z,f);out.y=lerp(a.y,b.y,f);
    // Direction over a few points, so that bends turn smoothly.
    const c=near(i-1),e=near(i+2),dx=lerp(b.x-p.x+a.x-c.x,q.x-a.x+e.x-b.x,f),dz=lerp(b.z-p.z+a.z-c.z,q.z-a.z+e.z-b.z,f);
    out.heading=Math.atan2(-dz,dx);
    return out;
  }};
}
// Boats: [leaves, arrives, leaves again, is back] on a way from the jetty to a roof.
const wayA=track([[3352.8,4756.4],[3345,4745.5],[3332,4739.5],[3320,4738],[3314.4,4730.6]]);
const wayB=track([[3352.8,4756.4],[3345,4745.5],[3337,4726],[3325,4709.5],[3315.6,4702.5]]);
const wayC=track([[3342.6,4768.4],[3330,4750],[3324,4727],[3319,4704],[3313,4690.5],[3301,4685.2],[3280,4685],[3249,4684.8]]);
const wayR=track([[3347,4672],[3337,4654],[3318,4630],[3288,4600],[3262,4572]]);
export const trips=[
  [[4,17,33,46,wayA],[66,79,92,105,wayB]],
  [[9,34,52,75,wayC]],
  [[4,34,39,69,wayR],[77,107,112,142,wayR]]
];
const TURN=3.4;
export function boatAt(i,e,out={}){
  const t=mod(e,ROUND),rows=trips[i];
  let k=rows.findLastIndex(r=>t>=r[0]-TURN);
  // Before the first trip the boat still lies as it came back from the last.
  const first=k<0;if(first)k=0;
  const [a,b,c,d,way]=rows[k];
  const u=t<c?ease(t,a,b):1-ease(t,c,d);
  way.at(way.length*u,out);
  const turn=first?0:ease(t,a-TURN,a)+ease(t,c-TURN,c);
  out.heading+=pi*(1+turn);
  out.going=t<c?t>a&&t<b?1:0:t<d?1:0;
  out.speed=out.going?way.length*6/((t<c?b-a:d-c))*(u*(1-u)):0;
  out.y=surface(out.x,out.z,e)+.05*sin(e*1.7+i*2);
  return out;
}
// Others who work on the water: a fourth rubber boat and two rafts on slow
// rounds, and a raft with parcels that is hauled along a rope over the river.
const loops=[[3345.5,4697,8.5,9,-.19,0],null,[3309.5,4777,8,5,.12,1],[3331,4776.5,6.5,4,-.14,4]];
export const VESSELS=trips.length+loops.length, ROPE=[[3311.6,4719],[3365.6,4719]];
const RAFT=4;
export function vesselAt(i,e,out={}){
  if(i<trips.length)return boatAt(i,e,out);
  if(i===RAFT){
    const t=mod(e,ROUND),go=(a,b)=>ease(t,a,b),west=go(28,42)-go(46,60)+.55*(go(106,120)-go(124,138));
    out.x=lerp(3360,3318.6,west);out.z=ROPE[0][1]+.25*sin(e*.7);out.heading=.04*sin(e*.5);
    out.speed=t>28&&t<42||t>46&&t<60||t>106&&t<120||t>124&&t<138?1.4:0;
  }else{
    const [x,z,a,b,w,start]=loops[i-trips.length],u=e*w+start;
    out.x=x+a*cos(u);out.z=z+b*sin(u);
    out.heading=Math.atan2(-b*cos(u)*w,-a*sin(u)*w);out.speed=abs(w)*hypot(a*sin(u),b*cos(u));
  }
  out.going=out.speed>.1?1:0;
  out.y=surface(out.x,out.z,e)+.04*sin(e*1.5+i*2);
  return out;
}
// Boats and their crews are drawn a little larger than life, to be read from the air.
const BIG=1.25,TALL=1.18;
const seats=[[.75,.42],[.75,-.42],[-.35,.45],[-.35,-.45],[-1.1,-.35]];
function aboard(boat,u,v,p){
  p.x=boat.x+(cos(boat.heading)*u+sin(boat.heading)*v)*BIG-CX;
  p.z=boat.z+(cos(boat.heading)*v-sin(boat.heading)*u)*BIG-CZ;
  p.y=max(0,boat.y-.02);
}

// People who wait on a roof: the house, which way down, and the trip that fetches them.
export const rescues=[
  {house:[3302,4732.5],boat:0,trip:0,ladder:[3309.3,4732.2],count:4,end:[3379,4763]},
  {house:[3306.5,4702.5],boat:0,trip:1,ladder:[3310.4,4702.5],count:3,end:[3386,4764.5]},
  {house:[3248.5,4673],boat:1,trip:0,ladder:[3249.2,4680.9],count:5,end:[3377,4768]}
];
const jetties=[[3356.2,4757,3364.6,4758.2],[3346.4,4769.4,3358,4771.4]];
const homeWays=rescues.map(({boat,end},i)=>{
  const [,,x,z]=jetties[boat];
  return track([[jetties[boat][0],jetties[boat][1],2.5],[x-1,z,2.5],[x+1.6,z+.3,1.2],[x+7.6,z+.8,1.2],[x+10.5,z+1,.06],[...end,.06]],.2);
});

// Slow files of people through the water. `y` is the street under them.
const files=[
  // From the flooded lanes north of the tower to the camp.
  {way:track([[3325,4617],[3336,4631],[3353,4657],[3369,4681],[3375.6,4704],[3374.4,4724],[3371.6,4744],[3373.5,4752],[3378,4757],[3381,4761.5]]),y:1.2,slots:16,speed:.62,side:1.1},
  // Out of the village along the southern bank, to the dry road in the west.
  {way:track([[3315.5,4746],[3312.5,4754.5],[3301,4759.6],[3289,4766],[3274,4769.4],[3230,4768.8],[3166,4767.6],[3151,4776],[3135,4791]]),y:1.2,slots:16,speed:.55,side:-1.2},
  {way:track([[3236,4685],[3208,4685.2],[3170,4686],[3128,4687.2]]),y:.92,slots:4,speed:.5,side:.8}
];
const spot={};
function inFile(f,j,e,out){
  const L=f.way.length,d=mod(j*L/f.slots+1.5*random(j,f.slots)+e*f.speed,L);
  f.way.at(d,out);
  out.size=clamp(min(d,L-d)/3,.001,1);
  const side=f.side*(j%2?1:-.6)+.5*sin(e*.2+j);
  out.x+=sin(out.heading)*side;out.z+=cos(out.heading)*side;
  return out;
}
// Nobody stands deeper than the waist: the bed of the street hides in the brown water.
const footing=(x,z,e,street,most=.92)=>max(street+.24*(1-ease(elevation(x,z),.72,1)),surface(x,z,e)-most);
const kindOf=(f,j)=>j%4===1?'cart':j%4===3?'tube':'walk';

function carBody(k,kind,x,y,z,angle,color,pitch=0,roll=0){
  const geo=buildCarBody(kind,false,false),p=geo.attributes.position,c=geo.attributes.color,paint=geo.attributes.aPaint;
  const q=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(roll,angle,pitch,'YZX')),v=new THREE.Vector3(),tint=new THREE.Color(color);
  const {m}=k,start=m.next;
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(q);
    m.c.fromBufferAttribute(c,i);
    if(paint.getX(i)===1)m.c.multiply(tint);
    m.vertex(v.x+x-CX,v.y+y,v.z+z-CZ);
  }
  if(geo.index)for(const i of geo.index.array)m.indices.push(start+i);
  else for(let i=0;i<p.count;i++)m.indices.push(start+i);
  geo.dispose();
}
const ball=new THREE.IcosahedronGeometry(.5,1),drum=new THREE.CylinderGeometry(.5,.5,1,14),wheel=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(pi/2);
const leaf=new THREE.IcosahedronGeometry(.5,0);
// A ridge roof, one metre in each direction.
const gable=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([
  -.5,0,.5, .5,0,.5, .5,1,0,  -.5,0,.5, .5,1,0, -.5,1,0,  .5,0,-.5, -.5,0,-.5, -.5,1,0,  .5,0,-.5, -.5,1,0, .5,1,0,
  -.5,0,-.5, -.5,0,.5, -.5,1,0,  .5,0,.5, .5,0,-.5, .5,1,0],3));

function motorbike(box,shape,color){
  for(const u of [-.62,.62])shape(wheel,0x15171a,u,.3,0,.6,.6,.12);
  box(color,.05,.62,0,.95,.26,.26);box(dark,-.35,.84,0,.72,.12,.27);box(color,.52,.72,0,.2,.5,.3);
  box(steel,.62,1.05,0,.08,.1,.66);box(color,-.68,.72,0,.3,.14,.22);
}
function tent(k,x,z,angle,w,d,color,trim){
  const f=k.frame(x-CX,z-CZ,angle),s=(c,u,y,v,a,b,e)=>k.shape(gable,c,x-CX+cos(angle)*u+sin(angle)*v,y,z-CZ-sin(angle)*u+cos(angle)*v,a,b,e,angle);
  f(0x9aa09a,0,.06,0,w+.4,.1,d+.4);
  s(color,0,1.75,0,w+.5,1.25,d+.7);
  for(const v of [-1,1]){f(color,0,.95,v*d/2,w,1.7,.08);f(trim,0,1.72,v*(d/2+.33),w+.5,.16,.05);for(const u of [-.25,.25])f(0xdfeef2,u*w,1.15,v*(d/2+.05),w*.17,.62,.04);}
  // One gable stays open.
  f(color,-w/2,.95,0,.08,1.7,d);f(0x2a2f33,w/2-.5,.95,0,.06,1.7,d*.94);
  for(const v of [-1,1])f(color,w/2,.95,v*d*.36,.08,1.7,d*.28);
  k.light(0xffdf9e,x-CX+cos(angle)*(w/2-.4),1.95,z-CZ-sin(angle)*(w/2-.4),.35,.2,.35);
}

export function draw(k,add,site){
  const {box,shape,light}=k,now=()=>site.elapsed??0;
  const at=(x,z,a)=>k.frame(x-CX,z-CZ,a),put=(geo,c,x,y,z,w,h,d,a=0)=>shape(geo,c,x-CX,y,z-CZ,w,h,d,a);
  const beam=(c,a,b,r)=>k.beam(c,[a[0]-CX,a[1],a[2]-CZ],[b[0]-CX,b[1],b[2]-CZ],r);
  const text=(s,x,y,z,w,a,c)=>k.text(s,x-CX,y,z-CZ,w,a,c);

  // Stranded cars and motorbikes. Some have been lifted and turned by the water.
  for(const [kind,x,z,a,c,p,r] of [['mpv',3288,4771.6,.35,0xd8d6cf,.02,.05],['hatch',3252,4771.6,.12,0xb5352c,-.05,.02],['car',3206,4766.2,3.2,0x2f5f96,.03,-.04],
    ['suv',3309.4,4751,1.1,0x23282d,.04,.03],['mpv',3222,4683.2,.06,0x8d949a,-.03,.04],['hatch',3168,4688,3.05,0xe0b03a,0,.02],
    ['car',3346,4641.5,-.95,0xe9e7df,.03,.03],['mpv',3372.4,4692,-1.25,0x7b2d2a,-.03,.02],
    ['sedan',3413,4637,-1.85,0xcfd3d6,0,0],['mpv',3417.5,4651,-1.83,0x3a4a5c,0,0],['pickup',3412.5,4660.5,-1.95,0xd8d2c0,.02,0]])
    carBody(k,kind,x,x>3400?1.2:1.16,z,a,c,p,r);
  for(let i=0;i<11;i++){
    const [x,z,a]=i<6?[3190+i*2.3,4682.9,1.2]:[3297-(i-6)*2.1,4762.6+(i-6)*1.15,.9],q=a+.5*(random(i,3)-.5);
    const f=at(x,z,q),lean=i%4===2;
    motorbike((c,u,y,v,w,h,d)=>f(c,u,(lean?.55:1)*y+1.05,v+(lean?y*.7:0),w,h,d),(g,c,u,y,v,w,h,d)=>put(g,c,x+cos(q)*u+sin(q)*v,(lean?.55:1)*y+1.05,z-sin(q)*u+cos(q)*v,w,h*(lean?.6:1),d,q),[red,0x1f4f8f,0x24282c,white][i%4]);
  }

  // Two jetties of drums and planks over a wall of sandbags.
  for(const [x,z,u,v] of jetties){
    const a=Math.atan2(-(v-z),u-x),l=hypot(u-x,v-z),f=at((x+u)/2,(z+v)/2,a);
    f(0xa77c4c,0,2.42,0,l,.12,1.9);
    for(let i=0;i<l;i+=.8)f(0x7d5a35,i-l/2+.4,2.5,0,.08,.05,1.9);
    for(let i=0;i<=l;i+=l/3)for(const s of [-1,1]){put(drum,blue,x+cos(a)*i+sin(a)*s*.62,1.9,z-sin(a)*i+cos(a)*s*.62,.58,.88,.58);f(wood,i-l/2,1.8,s*1,.1,3.2,.1);}
    for(const s of [-1,1])f(orange,0,3.4,s,l,.06,.06);
    // Steps to the road.
    for(let i=0;i<4;i++)f(0x8a6239,l/2+.25+i*.35,2.25-i*.29,0,.36,.12,1.7);
  }
  const dyke=track([[3372.5,4741.5],[3366,4742.4],[3362.4,4747],[3361.6,4756],[3357.4,4770],[3352.4,4784],[3347.5,4794]],.3);
  for(let i=0;i<dyke.length/.78;i++)for(let r=0;r<4;r++){
    dyke.at((i+.5*(r%2))*.78,spot);
    // The openings for the jetties.
    if(r>1&&jetties.some(([,,u,v])=>hypot(spot.x-u+2,spot.z-v+.3)<1.5))continue;
    const wide=(r<2?[.45,-.35][r]:0);
    put(ball,[0xcfc4a2,0xbfb28e,0xd8cfb2][(i+r)%3],spot.x+sin(spot.heading)*wide,1.0+r*.3+(r>0?.05:0),spot.z+cos(spot.heading)*wide,.92,.42,.6,spot.heading+.2*(random(i,r)-.5));
  }

  // The rope over the river, high enough for the boats, and a line to hold on to
  // along the drowned road.
  const strand=(pts,sag,c,thick)=>{
    for(let i=1;i<pts.length;i++){
      const [a,b]=[pts[i-1],pts[i]],n=8,on=u=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-sag*4*u*(1-u),lerp(a[2],b[2],u)];
      for(let j=0;j<n;j++){beam(c,on(j/n),on((j+1)/n),thick);if(sag>.3&&j){const [x,y,z]=on(j/n);put(ball,j%2?orange:white,x,y-.22,z,.34,.5,.34);}}
    }
    for(const [x,y,z] of pts){put(drum,0x9b7446,x,y/2+.3,z,.24,y+.6,.24);put(drum,orange,x,y-.5,z,.3,.5,.3);}
  };
  strand(ROPE.map(([x,z])=>[x,5.9,z]),.7,0xe9dcae,.1);
  strand([[3368.3,2.95,4689],[3370.6,2.95,4700],[3370.9,2.95,4712],[3369.8,2.95,4726]],.14,0xf0c04a,.09);

  // The camp on the dry ground.
  tent(k,3383,4756,-.32,7.6,5.2,orange,white);
  tent(k,3394.5,4756.5,-pi/2-.1,8.6,5.4,0x3f78a8,white);
  tent(k,3398.5,4770.5,pi-.3,8,5.4,0xe9e4d4,0xc8322b);
  text('POSKO PENGUNGSIAN',3381.4,3.2,4761.1,6.4,.2,'#c84a12');
  for(const s of [-1,1]){const [x,z]=[3381.4+s*3.3*cos(.2),4761-s*3.3*sin(.2)];put(drum,steel,x,1.9,z,.1,3.8,.1);}
  // Public kitchen: an open canopy, big pots on burners, crates and gas bottles.
  const K=[3386,4776.5],a=.22,f=at(...K,a),kp=(u,v)=>[K[0]+cos(a)*u+sin(a)*v,K[1]-sin(a)*u+cos(a)*v];
  f(0x8d938c,0,.06,0,10.4,.1,6.2);
  put(gable,0x2d7d6b,...[kp(0,-1.5)[0],2.8,kp(0,-1.5)[1]],10.6,.9,3.6,a);
  for(const u of [-5,0,5])for(const v of [-3.1,.1]){const [x,z]=kp(u,v);put(drum,white,x,1.4,z,.1,2.8,.1);}
  f(0xb98a57,0,.9,-1.9,9,.1,1);f(0xd9c7a0,-1,.86,1.9,7.4,.1,.9);
  for(let i=0;i<4;i++){
    const [x,z]=kp(-3.2+i*2.1,.95);
    put(drum,0x3b3f44,x,.35,z,.8,.6,.8);put(drum,0xb8bec2,x,.95,z,1.1,.7,1.1);put(drum,[0xf2ecda,0xc9812f,0xf2ecda,0x9a4a22][i],x,1.29,z,.96,.04,.96);
    light(0x5aa8ff,x-CX,.63,z-CZ,.72,.06,.72);
  }
  for(let i=0;i<9;i++){const [x,z]=kp(-4+i,-1.9);put(i%3?ball:drum,[0xd8d2bd,0xc65a28,0x6e9440][i%3],x,1.1,z,.5,.34,.5);}
  for(let i=0;i<7;i++){const [x,z]=kp(-4+i*.95,1.9);put(drum,white,x,.98,z,.4,.14,.4);}
  for(let i=0;i<4;i++){const [x,z]=kp(4.5,-1.6+i*.6);put(drum,0x4a9b4e,x,.42,z,.42,.72,.42);}
  text('DAPUR UMUM',...[kp(0,.34)[0],2.75,kp(0,.34)[1]],5.6,a,'#1f6b5b');
  for(const u of [-2.6,2.6]){const [x,z]=kp(u,0);light(0xffe2a6,x-CX,2.7,z-CZ,.9,.1,.16);}
  // Water tank, aid parcels and mats.
  put(drum,orange,3376.4,1.15,4783.6,2,2.1,2);put(drum,0xd9d9d2,3376.4,2.25,4783.6,.7,.2,.7);
  for(let i=0;i<16;i++)at(3393.6+i%4*.95,4783+floor(i/8)*.95,.1*(i%3-1))(i%5===2?white:[0xb98a57,0xa7794a][i%2],0,.42+floor(i/4)%2*.68,0,.86,.66,.86);
  for(const [x,z,c] of [[3375.4,4773.5,0x3a7ca8],[3375.6,4778.2,0xb8483b],[3391.2,4766.2,0x4d8a55]]){
    at(x,z,.3)(c,0,.07,0,3.4,.06,2.4);at(x+1,z-.6,.5)(0xc56a2c,0,.3,0,.7,.42,.45);
  }
  for(const [x,z] of [[3388.4,4764.8],[3378.4,4772],[3391.6,4779.6],[3367.4,4764.8],[3359.4,4786]]){
    const y=x<3372?1.1:0;
    put(drum,steel,x,y+2.4,z,.12,4.8,.12);at(x,z,.6)(dark,0,y+4.85,0,1.5,.16,.4);
    for(const s of [-1,1])light(0xfff0c8,x-CX+s*.45,y+4.74,z-CZ-s*.3,.5,.1,.36);
  }

  // Ambulance and patrol car on the closed road, and the pump truck at its edge.
  carBody(k,'ambulance',3363.8,1.2,4775.4,1.88,0xffffff);
  carBody(k,'patwal',3355.8,1.2,4792.4,1.7,0xffffff);
  const P=at(3368.4,4748.6,1.38);
  P(red,2.5,2.25,0,1.8,1.9,2.2);P(0x14202a,3.35,2.6,0,.14,.8,1.9);P(0x14202a,2.6,2.65,0,.9,.6,2.24);P(dark,0,1.55,0,6.4,.3,1.9);
  P(red,-.9,2,0,4.6,.8,2.2);P(white,-.9,2.02,0,4.64,.16,2.24);P(steel,-1.7,2.9,0,2.2,1,1.5);P(yellow,.3,2.85,0,1.2,.9,1.3);
  for(const u of [2.3,-1.9])for(const v of [-.95,.95]){const [x,z]=[3368.4+cos(1.38)*u+sin(1.38)*v,4748.6-sin(1.38)*u+cos(1.38)*v];put(wheel,0x15171a,x,1.66,z,.92,.92,.34,1.38);put(wheel,0x9aa3a8,x,1.66,z,.42,.42,.4,1.38);}
  // Suction hoses lie in the flooded road, the nozzle points at the river.
  const hoses=[[[3367.2,2.9,4746],[3367.6,2.2,4742],[3368.8,1.5,4738.6],[3368,1.35,4732]],[[3368.3,2.9,4746.6],[3370.2,2.1,4742],[3371.4,1.5,4737],[3372,1.35,4730]]];
  for(const h of hoses)for(let i=1;i<h.length;i++)beam(0x2f7fc4,h[i-1],h[i],.17);
  beam(steel,[3367.4,3.3,4749.6],[3365.2,4.0,4748.4],.14);beam(orange,[3365.2,4.0,4748.4],[3364.3,4.25,4747.9],.2);

  // Signs that close the roads.
  const board=(x,z,q,words,color,w=4.6)=>{
    const g=at(x,z,q);
    for(const s of [-1,1])g(steel,s*w*.42,2.2,0,.12,2.4,.12);
    g(Number('0x'+color.slice(1)),0,3.1,0,w,w*.24,.12);
    text(words,x+sin(q)*.08,3.1,z+cos(q)*.08,w*.96,q,color);
    for(let i=-2;i<=2;i++){g(i%2?white:orange,i*1.1,1.72,.5,1.1,.3,.14);if(i%2)g(dark,i*1.1,1.4,.5,.1,.7,.5);}
  };
  board(3355.5,4785.5,.62,'BANJIR',"#c8322b",5);
  board(3446.6,4767.4,.35,'BANJIR',"#c8322b",5);
  board(3437,4765.4,.35,'JALAN DITUTUP',"#1d3f6e",5);
  board(3150.5,4771,.9,'BANJIR',"#c8322b",5);

  // The evacuation truck laps the closed avenue and wades through its low end.
  const lane=track([[3447,4738],[3434.6,4693],[3424.6,4656],[3419,4636],[3411.4,4633.4],[3408.6,4641],[3414.6,4662],[3424.6,4699],[3436,4740],[3443,4746]],.5,true);
  const truck=(e,out)=>lane.at(mod(e*3.1+30,lane.length),out);
  k.actor(g=>{
    const olive=0x54633d;
    g.box(olive,2.5,1.75,0,1.7,1.7,2.3);g.box(0x14202a,3.32,2.1,0,.12,.7,1.9);g.box(0x14202a,2.6,2.1,0,.8,.56,2.34);g.box(olive,3.55,1.2,0,.5,.7,2.2);
    g.box(dark,-.1,.95,0,7,.26,1.9);g.box(olive,-1.2,1.3,0,5.2,.4,2.4);
    for(const s of [-1,1]){g.box(olive,-1.2,1.95,s*1.18,5.2,.12,.08);g.box(olive,-1.2,1.65,s*1.18,5.2,.12,.08);for(let i=0;i<5;i++)g.box(olive,-3.7+i*1.25,1.75,s*1.18,.1,.9,.1);
      g.light(0xfff2c4,3.82,1.25,s*.8,.06,.24,.34);g.text('EVAKUASI',-1.2,1.3,s*1.22,3,s>0?0:pi,'#54633d');}
    for(const u of [2.4,-1.5,-2.8])for(const s of [-1,1]){g.shape(wheel,0x15171a,u,.52,s*.98,1.04,1.04,.36);g.shape(wheel,0x7d8785,u,.52,s*1.12,.5,.5,.2);}
  },g=>{truck(now(),spot);g.position.set(spot.x-CX,1.2,spot.z-CZ);g.rotation.y=spot.heading;});

  // ---------------------------------------------------------------- people
  const person=(x,z,h,g,move,profile=PROFILE_RESIDENT,tint)=>{
    const p=add(x-CX,z-CZ,h,g,move,false,profile);
    if(tint)p.tint=tint;
    return p;
  };
  const sar=0xff6a1a;
  const pose={};
  for(let i=0;i<6;i++){
    const u=-3+(i%4)*1.1,v=i<4?.62:-.62;
    person(3440,4720,0,i%3?0:UPPER_HAIL_WAVE,p=>{truck(now(),pose);p.x=pose.x+cos(pose.heading)*u+sin(pose.heading)*v-CX;p.z=pose.z-sin(pose.heading)*u+cos(pose.heading)*v-CZ;p.y=2.72;p.heading=pose.heading+(v>0?-1.2:1.2);p.weight=.6;},
      i===0?PROFILE_SATPAM:PROFILE_RESIDENT,i===0?0x54633d:undefined);
  }
  // Boat crews: one looks out at the bow, one steers.
  for(let i=0;i<trips.length;i++)for(const [u,v] of [[1.6,0],[-1.75,.25]])person(3350,4750,0,u>0?UPPER_WORK_GUARD:UPPER_CARRY_TRAY,p=>{
    const b=boatAt(i,now(),pose);aboard(b,u,v,p);p.heading=b.heading;p.lean=u>0?.1*sin(now()*1.3+i):.12;p.weight=u>0?.35+.35*sin(now()*.9+i):.7;p.size=TALL;
  },PROFILE_CONSTRUCTION,sar);
  // The patrol always has two people on board who were found upstream.
  for(const j of [2,3])person(3350,4700,0,j%2?UPPER_CHAT:0,p=>{const b=boatAt(2,now(),pose);aboard(b,...seats[j],p);p.heading=b.heading+.3;p.size=TALL;},PROFILE_RESIDENT);
  // The others afloat. On a raft one poles or hauls, the rest hold what they saved.
  for(let i=trips.length;i<VESSELS;i++)for(const [j,[u,v]] of (i===3?[[1.6,0],[-1.75,.25],[.5,.42],[-.4,-.42]]:[[-1.35,.35],[.95,-.5],[1.3,.55]]).entries()){
    const crew=j===0||i===3&&j===1,child=i>RAFT&&j===2;
    person(3340,4720,0,crew?UPPER_WORK_GUARD:j%2?UPPER_HAIL_WAVE:UPPER_CARRY_TRAY,p=>{
      const e=now(),b=vesselAt(i,e,pose);aboard(b,u,v,p);p.y+=i===3?0:.3;p.size=TALL;
      p.heading=b.heading+(crew?0:.8*(j-1.5));p.weight=.5+.4*sin(e*1.2+i*2+j);p.lean=crew?.1+.1*sin(e*1.6+i):.03*sin(e+j);
    },child?PROFILE_CHILD:crew?PROFILE_CONSTRUCTION:PROFILE_RESIDENT,crew||i===RAFT?sar:undefined);
  }
  // Families on the roofs wave, climb down the ladder, ride and walk to the camp.
  for(const [n,r] of rescues.entries()){
    const [hx,hz]=r.house,row=houses.find(h=>h[0]===hx&&h[1]===hz),[,,w,,a,h]=row,[lx,lz]=r.ladder;
    const [,come,leave,back]=trips[r.boat][r.trip],way=homeWays[n];
    for(let j=0;j<r.count;j++){
      const s=(j-(r.count-1)/2)*min(1.3,w*.5/r.count),x=hx+cos(a)*s,z=hz-sin(a)*s,down=come+.6+j*(leave-come-TURN-3.2)/r.count,off=back+.8+j*1.7;
      const child=j===r.count-1;
      person(x,z,0,UPPER_HAIL_WAVE,p=>{
        const e=now(),t=mod(e,ROUND),up=r.scale??1,roof=h*1.34*up-.06;
        p.size=min(1-ease(t,134+j*.4,137+j*.4)+ease(t,141+j*.5,145+j*.5),1);
        p.distance=0;p.clip=undefined;p.weight=1;p.lean=0;
        if(t<down||t>=139){
          p.x=x-CX;p.z=z-CZ;p.y=roof;p.heading=-.7+.5*sin(e*.6+j*2);p.lean=.12*sin(e*2.2+j);p.weight=.55+.45*sin(e*1.3+j*1.7);
        }else if(t<off){
          // Along the roof to the ladder, down it, and to a seat.
          const b=boatAt(r.boat,e,pose);
          aboard(b,...seats[j],p);
          const u=ease(t,down,down+1.6),v=ease(t,down+1.6,down+3);
          if(v<1){
            const qx=lerp(x,lx,u)-CX,qz=lerp(z,lz,u)-CZ,qy=lerp(roof,h*up+.1,u);
            p.heading=Math.atan2(-(p.z-qz),p.x-qx);
            p.x=lerp(qx,p.x,v);p.z=lerp(qz,p.z,v);p.y=lerp(qy,p.y,v);p.distance=.1+4*(u+v);
          }else p.heading=b.heading+.7+.4*(j%2?1:-1);
          p.weight=t<leave?.4:0;p.size=lerp(1,TALL,v);
        }else{
          const go=min((t-off)*1.25,way.length-j*1.05),step=ease(t,off,off+1);
          way.at(max(0,go),spot);
          const b=boatAt(r.boat,e,pose);aboard(b,...seats[j],p);
          p.x=lerp(p.x,spot.x-CX,step);p.z=lerp(p.z,spot.z-CZ,step);p.y=lerp(p.y,spot.y,step);p.size=lerp(TALL,1,step);
          const rest=go>=way.length-j*1.05;
          p.heading=rest?-pi/2+1.2*sin(j*2):spot.heading;p.distance=rest?0:.1+go;p.weight=rest?.6:0;
        }
      },child?PROFILE_CHILD:PROFILE_RESIDENT);
    }
  }
  // Three who stay on the ridge of the largest house and look out.
  for(let j=0;j<3;j++)person(3283.05,4705+j*2.6,j-.6,[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT][j],p=>{p.y=6*1.34*(rescues[0].scale??1)-.06;p.weight=.6+.4*sin(now()*.8+j);});

  // Files of waders, with a cart or a tube at every other place.
  for(const [n,file] of files.entries())for(let j=0;j<file.slots;j++){
    const kind=kindOf(n,j);
    const wade=(u,v,gesture,profile,extra)=>{
      const p=person(3300,4700,0,gesture,p=>{
        const e=now();inFile(file,j,e,spot);
        p.heading=spot.heading;p.size=spot.size;p.distance=5+e*file.speed;p.lean=kind==='walk'?.05:.16;
        const x=spot.x+cos(spot.heading)*u+sin(spot.heading)*v,z=spot.z-sin(spot.heading)*u+cos(spot.heading)*v;
        p.x=x-CX;p.z=z-CZ;p.y=footing(x,z,e,n===0&&x>3375.5&&z>4752?.06+1.14*ease(x,3378,3375.5):file.y,profile===PROFILE_CHILD?.6:.92);
        if(extra)p.y=max(p.y,cargo(x,z,e,file)+.12);
      },profile);
      p.wade=!extra;
      return p;
    };
    if(kind==='walk'){const head=(j/2+n)%3>=1;wade(0,0,head?UPPER_HAIL_WAVE:UPPER_CARRY_TRAY,PROFILE_RESIDENT).load=head?'head':'arms';if(j%8===0)wade(-.5,.75,0,PROFILE_CHILD);}
    else if(kind==='cart'){wade(-1.75,.2,UPPER_CARRY_TRAY,PROFILE_RESIDENT);wade(1.6,.1,UPPER_CARRY_TRAY,PROFILE_PKL);}
    else{wade(-1,0,UPPER_CARRY_TRAY,PROFILE_RESIDENT);wade(0,0,UPPER_CHAT,PROFILE_CHILD,true);}
  }
  // Children play where the water ends.
  for(let i=0;i<8;i++){
    const r=1.3+1.7*random(i,21),x=3371.5+(i%4-1.5)*1.5,z=4734.4+floor(i/4)*2.6,w=(i%2?1:-1)*(.62+.3*random(i,22));
    const p=person(x,z,0,i%3?UPPER_HAIL_WAVE:0,p=>{
      const e=now(),b=e*w+i,hop=max(0,sin(e*4.2+i*1.9));
      p.x=x+r*cos(b)-CX;p.z=z+.75*r*sin(b)-CZ;p.heading=Math.atan2(-.75*r*cos(b)*w,-r*sin(b)*w);
      p.distance=3+e*r*abs(w);p.clip=CLIP_JOG;p.weight=.5+.5*hop;
      p.y=footing(p.x+CX,p.z+CZ,e,1.2,.42)+.16*hop;
    },PROFILE_CHILD);
    p.wade=true;
  }
  // Camp: a line for rice, cooks, medics, families and volunteers who carry boxes.
  for(let i=0;i<8;i++){const [x,z]=kp(4.6-i*1.05,4.2+.25*sin(i*2));person(x,z,a+(i<2?pi/2:0),i===0?UPPER_CARRY_TRAY:i%4===2?UPPER_PHONE:i%4===3?UPPER_CHAT:0,p=>{p.lean=.04*sin(now()+i);});}
  for(let i=0;i<4;i++){const [x,z]=kp(-3.2+i*2.1,-.15);person(x,z,a-pi/2,UPPER_WORK_GUARD,p=>{p.lean=.1+.06*sin(now()*2.6+i);},PROFILE_PKL,i%2?0xf2efe6:0x2d7d6b);}
  for(let i=0;i<3;i++){const [x,z]=kp(-3+i*2.6,2.75);person(x,z,a-pi/2,UPPER_CARRY_TRAY,null,PROFILE_PKL,0xf2efe6);}
  for(const [i,[x,z]] of [[3374.6,4773],[3376.2,4774.2],[3375.8,4772.6],[3374.8,4778],[3376.4,4778.6],[3391.8,4766.8]].entries())
    person(x,z,i*2.1,i%3?UPPER_CHAT:UPPER_DINE,p=>{p.lean=.05*sin(now()*.9+i);},i%3===2?PROFILE_CHILD:PROFILE_RESIDENT);
  const rounds=track([[3372,4764],[3380,4766.4],[3389,4769],[3393,4778.6],[3391,4781.4],[3379,4782],[3374.6,4776],[3371.6,4768]],.5,true);
  for(let i=0;i<5;i++)person(3380,4768,0,i%2?UPPER_CARRY_TRAY:UPPER_CHAT,p=>{
    const d=i*rounds.length/5+now()*1.05;rounds.at(mod(d,rounds.length),spot);
    p.x=spot.x-CX;p.z=spot.z-CZ;p.heading=spot.heading;p.distance=9+d;p.y=1.14*(1-ease(spot.x,3371.4,3374.6))+.06;
  },PROFILE_RESIDENT,i%2?sar:undefined);
  for(const [x,z,h,g,c] of [[3365.6,4757.6,2.8,UPPER_HAIL_WAVE,sar],[3359.4,4772.6,2.9,UPPER_WORK_GUARD,sar],[3366,4760.4,3.1,UPPER_CHAT,0xf4f4ee],[3361.8,4777.8,1.2,UPPER_CHAT,0xf4f4ee],
    [3357,4783,-.9,UPPER_WORK_GUARD,navy],[3358.6,4788.4,-1.2,UPPER_PHONE,navy],[3366.6,4744.4,2.5,UPPER_WORK_GUARD,yellow],[3370.8,4751.4,.6,UPPER_CHAT,yellow],[3444,4771,-1,UPPER_WORK_GUARD,navy],[3152.6,4774.2,-.5,UPPER_WORK_GUARD,navy]])
    person(x,z,h,g,p=>{p.weight=.6+.4*sin(now()*.8+x);p.y=1.2;},PROFILE_SATPAM,c);
  for(let i=0;i<5;i++)person(3363.6-i*1.5,4762.5+i*3.8,pi-.4,[UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT,0][i%4],p=>{p.y=1.2;p.lean=.05*sin(now()*1.1+i);});
  // When the water has gone, neighbours come out and push the mud away.
  for(let i=0;i<8;i++){
    const [x,z,h]=i<5?[3303-i*9,4684+(i%2)*2,i%2?0:pi]:i<7?[3270-(i-5)*15,4768+(i%3),i%2?pi:0]:[3317,4706,pi/2];
    person(x,z,h,UPPER_CARRY_TRAY,p=>{
      const e=now(),t=mod(e,ROUND),u=sin(e*1.5+i),d=.9*sin(e*.23+i*2);
      p.size=max(.001,ease(t,109+i*.35,113+i*.35)*(1-ease(t,137,141)));
      p.x=x+cos(h)*(d+.18*u)-CX;p.z=z-sin(h)*(d+.18*u)-CZ;p.y=1.2;p.lean=.2+.14*u;p.weight=1;
    },PROFILE_CONSTRUCTION);
  }
}
// Carts and tubes ride higher than the people who push them.
const cargo=(x,z,e,f)=>max(1.2,surface(x,z,e)-.12);

// --------------------------------------------------------------- moving parts
function model(drawing){
  const part=builder(0,0),shape=part.shape;
  drawing({box:part.frame(0,0,0),light:part.frame(0,0,0,true),shape,part});
  const mesh=part.finish().children[0];
  return [mesh.geometry,mesh.material];
}
function rubberBoat({box,light,shape}){
  const tube=(a,b,r)=>{
    const v=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(v),geo=new THREE.CapsuleGeometry(r,d.length(),3,9);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()));
    shape(geo,orange,v.x+d.x/2,v.y+d.y/2,v.z+d.z/2,1,1,1);geo.dispose();
  };
  for(const s of [-1,1]){
    tube([-2.4,.26,s*.92],[1.5,.26,s*.92],.31);tube([1.5,.28,s*.92],[2.55,.46,s*.28],.29);
    box(white,-.4,.34,s*1.22,2.1,.2,.04);box(0x2a2f33,-.3,.56,s*.92,3.4,.05,.1);
    for(let i=0;i<4;i++)box(dark,-2+i*1.1,.42,s*1.2,.1,.14,.1);
  }
  tube([2.55,.46,-.28],[2.55,.46,.28],.28);
  box(0x3b4248,-.2,.12,0,4.6,.1,1.5);box(0x5d666c,-2.35,.42,0,.16,.6,1.5);
  for(const u of [-1.3,.5])box(0x4d565c,u,.42,0,.34,.1,1.5);
  // Outboard motor and a lamp at the bow.
  box(0x15181b,-2.72,.82,.0,.55,.55,.42);box(red,-2.72,1.12,0,.5,.06,.38);box(0x15181b,-2.7,.3,0,.16,.9,.16);box(0x15181b,-2.2,.95,.16,.7,.07,.07);
  light(0xfff3cc,2.72,.72,0,.16,.16,.3);
}
// Drums under bamboo, with what a family could save. The mast holds the rope.
function raftModel({box,shape}){
  for(const s of [-1,1])for(let i=0;i<4;i++){const g=drum.clone().rotateX(pi/2);shape(g,i%2?blue:0x2f7f8f,-1.65+i*1.1,.1,s*.62,.62,.62,1);g.dispose();}
  for(let i=0;i<9;i++)box(i%2?0xc2a05c:0xa98645,0,.44,-1+i*.25,4.7,.1,.2);
  for(const u of [-1.9,0,1.9])box(wood,u,.36,0,.14,.1,2.2);
  box(0xd9a7a0,.1,.62,.55,1.5,.22,.8);box(0x6a7fa8,-.1,.95,.5,.8,.45,.6);shape(ball,0xc8322b,-.45,.78,-.55,.7,.6,.6);shape(ball,0xe0b03a,.15,.74,-.6,.6,.5,.5);
  shape(drum,0x5fae4f,-.95,.8,-.75,.36,.6,.36);box(0xb98a57,2,.75,.1,.5,.5,.6);
}
function bundle({box,shape}){
  shape(ball,0xffffff,0,.24,0,.92,.52,.7);shape(ball,0xe9e4da,.05,.48,0,.3,.26,.24);box(0xdcd6ca,0,.22,0,.12,.5,.72);
}
function cartModel({box,shape}){
  box(0x2f6f9f,0,.62,0,2.2,.5,1.2);box(0x24557b,0,.9,0,2.3,.07,1.3);
  for(const s of [-1,1]){shape(wheel,0x17191c,-.2,.34,s*.72,.72,.72,.1);box(wood,-1.5,.95,s*.42,1.1,.07,.07);}
  // A mattress, a television, a gas bottle, bags and a plastic chair.
  box(0xd9a7a0,-.1,1.02,.0,1.9,.2,1.1);box(0x6a7fa8,-.45,1.38,0,.9,.55,.7);box(0x15181b,.45,1.4,-.2,.16,.6,.8);
  shape(drum,0x5fae4f,.85,1.3,.3,.4,.6,.4);shape(ball,0xc8322b,.1,1.35,.4,.6,.5,.5);shape(ball,0xe0b03a,-.5,1.8,.05,.7,.45,.55);
}
function debrisKinds(){
  return [
    ['Kasur dan papan',({box})=>{box(0xffffff,0,0,0,1.9,.2,1.1);box(0xdfe3ea,0,.02,0,1.92,.05,1.12);},26],
    ['Galon hanyut',({shape})=>{shape(drum,0x9fd6ff,0,0,0,.34,.5,.34);shape(drum,0x9fd6ff,0,.3,0,.14,.14,.14);shape(drum,0x3c78b8,0,.37,0,.16,.07,.16);},26],
    ['Sampah hanyut',({box,shape})=>{shape(leaf,0xffffff,0,0,0,.6,.22,.42);shape(leaf,0xcfcfcf,.35,0,.2,.3,.2,.34);box(0xe8e8e8,-.35,.02,-.12,.34,.06,.22);},76]
  ];
}
const drift=track([[3159,4794],[3172,4787.6],[3230,4786],[3285,4785],[3318,4776],[3336,4762],[3346,4734],[3347,4702],[3336,4664],[3318,4640],[3276,4596],[3228,4544],[3178,4478],[3150,4438]]);
// Where a piece floats: with the stream, or to and fro between the houses.
const pools=[[3275,4685],[3228,4766],[3262,4753],[3283,4728],[3318,4712],[3212,4690],[3180,4678],[3345,4655],[3366,4715],[3300,4640],[3268,4722],[3195,4742],[3380,4715],[3400,4642],[3312.5,4742],[3362,4709],[3360.5,4738],[3308,4715]];
export function pieceAt(i,e,out){
  if(i%5<3){
    // In rafts of rubbish that the stream has swept together.
    const L=drift.length,c=floor(random(i,31)*9),d=mod((c/9+.03*(random(i,36)-.5))*L+e*(1.6+.3*random(c,32)),L);
    drift.at(d,out);
    const side=(random(c,33)-.5)*17+4.4*(random(i,33)-.5)+.5*sin(e*.16+i);
    out.x+=sin(out.heading)*side;out.z+=cos(out.heading)*side;
    out.size=clamp(min(d,L-d)/12,.001,1);
  }else{
    const [x,z]=pools[i%pools.length],a=e*.045+i*2.4,r=.9+1.5*random(i,34);
    out.x=x+r*cos(a)*1.2;out.z=z+r*.6*sin(a*1.3);out.size=1;
  }
  out.y=surface(out.x,out.z,e);
  out.heading=i*1.7+.35*e*(random(i,35)-.5)*2+.4*sin(e*.4+i);
  return out;
}

// The board that shows the height of the river. One centimetre is one centimetre.
function gauge(){
  const group=new THREE.Group();
  group.name='Tiang duga';
  const [geo,mat]=model(({box})=>{for(const s of [-1,1])box(steel,s*.82,2.2,-.1,.14,6,.14);box(white,0,2.35,-.05,1.7,5,.08);box(dark,0,5.05,-.05,1.9,.14,.2);});
  const frame=new THREE.Mesh(geo,mat);frame.castShadow=true;group.add(frame);
  if(typeof window!=='undefined'){
    const canvas=document.createElement('canvas');canvas.width=168;canvas.height=512;
    const c=canvas.getContext('2d'),y=cm=>512*(1210-cm)/480;
    const bands=[[1210,950,'#d3322b'],[950,900,'#ee7d1c'],[900,830,'#f3c531'],[830,730,'#3f9a57']];
    c.fillStyle='#fbfaf4';c.fillRect(0,0,168,512);
    for(const [a,b,color] of bands){c.fillStyle=color;c.fillRect(0,y(a),44,y(b)-y(a));}
    c.fillStyle='#16202a';c.textAlign='right';c.textBaseline='middle';c.font='800 46px sans-serif';
    for(let cm=740;cm<=1200;cm+=10){const long=cm%50===0;c.fillRect(44,y(cm)-(long?2.5:1),long?30:16,long?5:2.4);if(long&&cm<1200)c.fillText(String(cm),164,y(cm)+2);}
    const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1.66,4.8),new THREE.MeshLambertMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.12}));
    face.position.set(0,2.42,.0);group.add(face);
  }
  group.position.set(3359.6-CX,0,4731-CZ);group.rotation.y=.72;
  return group;
}

// The sheet of water and the mud it leaves.
function water(){
  const {height,wall}=ground(),data=new Uint16Array(NX*NZ*2),half=THREE.DataUtils.toHalfFloat;
  for(let i=0;i<height.length;i++){data[i*2]=half(height[i]);data[i*2+1]=half(wall[i]);}
  const field=new THREE.DataTexture(data,NX,NZ,THREE.RGFormat,THREE.HalfFloatType);
  field.minFilter=field.magFilter=THREE.LinearFilter;field.needsUpdate=true;
  const cell=4,nx=floor((NX-1)*STEP/cell),nz=floor((NZ-1)*STEP/cell),pos=[],flow=[],floors=[],index=[],ids=new Map();
  // The stream follows the middle of the river and slows down among the houses.
  const line=[];for(let d=0;d<=drift.length;d+=9){const p=drift.at(d,{});line.push([p.x,p.z,cos(p.heading),-sin(p.heading)]);}
  const vertex=(i,j)=>{
    const key=j*(nx+1)+i;
    if(ids.has(key))return ids.get(key);
    const x=X0+i*cell,z=Z0+j*cell;let best=1e9,row;
    for(const r of line){const d=(x-r[0])**2+(z-r[1])**2;if(d<best){best=d;row=r;}}
    const speed=lerp(.22,1,1-ease(Math.sqrt(best),13,34));
    ids.set(key,pos.length/3);
    pos.push(x-CX,0,z-CZ);flow.push(row[2]*speed,row[3]*speed,reach(z),1);floors.push(-9);
    return pos.length/3-1;
  };
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const x=X0+i*cell,z=Z0+j*cell,low=min(elevation(x,z),elevation(x+cell,z),elevation(x,z+cell),elevation(x+cell,z+cell),elevation(x+cell/2,z+cell/2));
    if(low>lerp(LOW,HIGH+.06,reach(z+cell/2))+.04)continue;
    const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i,j+1),d=vertex(i+1,j+1);
    index.push(a,c,b,b,c,d);
  }
  // Two ribbons carry the colour on, up and down the river.
  for(const [n,row] of FAR.entries()){
    const line=side=>{const p=[];for(let i=0;i<row.length;i+=4)p.push([row[i+side],row[i+side+1]]);return track(p,.4);};
    const a=line(0),b=line(2),rows=90,at={},to={};
    for(let i=0;i<=rows;i++){
      const u=i/rows;a.at(a.length*u,at);b.at(b.length*u,to);
      const dx=to.x-at.x,dz=to.z-at.z,l=hypot(dx,dz),way=n?-.7:.7;
      // From dry bank to dry bank, deep in the middle.
      for(const [v,g] of [[-3/l,.1],[0,-.55],[.45,-1.9],[.55,-1.9],[1,-.55],[1+3/l,.1]]){
        pos.push(at.x+dx*v-CX,0,at.z+dz*v-CZ);floors.push(g);
        flow.push(cos(at.heading)*way,-sin(at.heading)*way,0,1-ease(u,0,1));
        const k=pos.length/3-1;
        if(i&&v<1.0001)index.push(...(n?[k-6,k,k-5,k,k+1,k-5]:[k-6,k-5,k,k,k-5,k+1]));
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('aBed',new THREE.Float32BufferAttribute(floors,1));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(pos.map((_,i)=>i%3===1?1:0),3));
  geo.setAttribute('aFlow',new THREE.Float32BufferAttribute(flow,4));
  geo.setIndex(index);
  const own={uField:{value:field},uLevel:{value:.2},uMud:{value:0},uBase:{value:BASE},uLift:{value:0},uClock:{value:0},
    uLamps:{value:Array.from({length:8},()=>new THREE.Vector4())}};
  const material=new THREE.MeshLambertMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,own,{uOnlyDepth:{value:0},uNight:G.uNight,uWet:G.uWet,uHorizon:G.uHorizon,uZenith:G.uZenith,uSunDir:G.uSunDir,uSunCol:G.uSunCol,uSunAmt:G.uSunAmt});
    const shared=`uniform sampler2D uField;uniform float uLevel,uBase,uLift;varying vec3 vAt;varying vec4 vFlow;varying float vBed;
      vec2 fieldAt(vec2 p){return texture2D(uField,((p-vec2(${X0}.,${Z0}.))/${STEP.toFixed(2)}+.5)/vec2(${NX}.,${NZ}.)).rg;}\n`;
    s.vertexShader='attribute vec4 aFlow;attribute float aBed;\n'+shared+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec2 here=(modelMatrix*vec4(position,1.)).xz;
      float g=aBed>-5.?aBed:fieldAt(here).r,up=mix(${LOW.toFixed(2)},uLevel,aFlow.z);
      transformed.y+=uBase+uLift+max(up-max(0.,g)*(1.-smoothstep(.15,.6,up-g)),min(g,0.));
      vAt=vec3(here.x,transformed.y,here.y);vFlow=aFlow;vBed=aBed;`);
    s.fragmentShader=shared+`uniform float uMud,uClock,uNight,uWet,uSunAmt;uniform vec3 uHorizon,uZenith,uSunDir,uSunCol;uniform vec4 uLamps[8];
      ${NOISE}
      uniform float uOnlyDepth;vec2 slope;float foam,sheet,soil,thick,crest,mirror;
      // Two copies of a pattern that travel with the stream and take turns.
      float carried(vec2 p,vec2 v,float scale,float rate){
        float a=fract(uClock*rate),b=fract(a+.5),w=abs(a*2.-1.);
        return mix(vnoise((p-v*a/rate)*scale),vnoise((p-v*b/rate)*scale+37.),w);
      }
      // Slope of smooth noise, so that a wave costs one look instead of three.
      vec2 lean(vec2 p){
        vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);
        float a=hash12(i),b=hash12(i+vec2(1.,0.)),c=hash12(i+vec2(0.,1.)),e=hash12(i+vec2(1.,1.));
        return d*vec2(mix(b-a,e-c,u.y),mix(c-a,e-b,u.x));
      }
      // Ripples lie across the stream: short along it, long over it.
      vec2 ripple(vec2 p,vec2 along,float pace,float scale,float turn){
        vec2 a=vec2(along.x*cos(turn)-along.y*sin(turn),along.x*sin(turn)+along.y*cos(turn)),b=vec2(-a.y,a.x);
        vec2 q=vec2(dot(p,a)-pace*uClock,dot(p,b)*.55)*scale,g=lean(q);
        return a*g.x+b*g.y*.55;
      }
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 p=vAt.xz,f=vBed>-5.?vec2(vBed,6.):fieldAt(p),v=vFlow.xy*2.1;
      float px=max(length(dFdx(p)),length(dFdy(p))),near=1.-smoothstep(.12,.7,px),mid=1.-smoothstep(.4,2.6,px);
      float ragged=vBed>-5.?0.:(vnoise(p*.85)-.5)*.13+(vnoise(p*2.9)-.5)*.06*near;
      float up=mix(${LOW.toFixed(2)},uLevel,vFlow.z);
      thick=up-f.r+ragged*step(-.4,f.r);
      sheet=smoothstep(.0,.13,thick);
      if(uOnlyDepth>.5&&sheet<.6)discard;
      float deep=smoothstep(.1,2.3,thick),lead=length(vFlow.xy),wallAt=max(f.g,0.);
      vec2 along=normalize(v+vec2(1e-4));
      // One direction for the whole reach keeps the crests from shearing.
      vec2 wind=normalize(vec2(.55,-.83));
      float silt=carried(p,v,.045,.05),thread=carried(vec2(dot(p,along),dot(p,vec2(-along.y,along.x))*3.),vec2(lead*2.1,0.),.16,.12);
      slope=ripple(p,wind,.55,.42,.0)*.075*(1.-smoothstep(.9,3.,px))
        +ripple(p,wind,.75,1.05,.55)*.100*(1.-smoothstep(.35,1.1,px))
        +ripple(p,wind,.95,2.3,-.45)*.095*(1.-smoothstep(.16,.5,px))
        +ripple(p,wind,1.2,5.1,.2)*.080*(1.-smoothstep(.07,.22,px));
      slope*=.65+.5*lead;
      crest=length(slope)*4.;
      // Waves run out from the walls, and foam clings to them.
      float skin=exp(-wallAt*.9)*step(-.3,f.r)*step(wallAt,5.5);
      float ringed=sin(wallAt*5.6-uClock*2.4+vnoise(p*.5)*6.);
      slope+=wind*ringed*.10*skin*near;
      vec2 cellAt=fract(p*.72)-.5;float drop=length(cellAt);
      slope+=cellAt*uWet*sin(drop*34.-uClock*12.)*(1.-smoothstep(.1,.46,drop))*.8*near;
      float lace=vnoise(p*3.1-v*uClock*.12)*.6+vnoise(p*7.3+uClock*.2)*.4;
      foam=smoothstep(.62,.95,exp(-wallAt*2.6)*step(wallAt,5.5)*.75+.5*lace);
      foam=max(foam,skin*.35*smoothstep(.86,1.,ringed)*smoothstep(.35,.7,lace)*near);
      foam=max(foam,smoothstep(.73,.86,thread)*smoothstep(.45,.95,lead)*smoothstep(.45,.75,lace)*.5*near);
      foam=max(foam,(1.-smoothstep(.01,.07,abs(thick-.05)))*.55*step(-.3,f.r)*step(vBed,-5.)*smoothstep(.35,.62,lace));
      vec3 shallow=vec3(.165,.112,.060),body=vec3(.112,.070,.034),dim=vec3(.062,.043,.025);
      vec3 tone=mix(mix(shallow,body,smoothstep(.0,.45,thick)),dim,deep*.85);
      tone*=.82+.34*silt;
      // The feet of the houses stand on their dark image.
      vec3 eye=normalize(vAt-cameraPosition);
      vec2 out2=eye.xz/max(length(eye.xz),.05);float climb=-eye.y/max(length(eye.xz),.05);
      mirror=0.;
      if(f.g<5.9&&vBed<-5.)for(int i=0;i<4;i++){
        float t=.35+float(i)*1.25;
        float hit=1.-smoothstep(-.1,.5,fieldAt(p+out2*t+slope*t*1.3).g);
        mirror=max(mirror,hit*(1.-smoothstep(3.8,5.4,t*climb)));
      }
      tone*=1.-.42*mirror;
      tone=mix(tone,vec3(.36,.33,.28),foam*.8)*mix(1.,.15,uNight);
      float cover=sheet*mix(.55,.985,smoothstep(.02,.45,thick));
      cover=max(cover,foam*sheet*.95);
      // Mud keeps the shape of the highest water.
      float high=mix(${LOW.toFixed(2)},${HIGH.toFixed(2)},vFlow.z)-f.r+ragged;
      float lump=vnoise(p*.55)*.6+vnoise(p*2.1)*.4;
      soil=uMud*smoothstep(-.02,.12,high)*step(-.32,f.r)*(1.-sheet)*smoothstep(.12,.42,lump+.5*high);
      vec3 clay=mix(vec3(.105,.066,.036),vec3(.175,.120,.072),lump)*(.82+.36*vnoise(p*7.)*near+.18*(1.-near));
      float puddle=smoothstep(.60,.70,vnoise(p*.21+9.))*soil;
      clay=mix(clay,vec3(.085,.055,.032),puddle);
      float total=max(cover,soil*.9);
      if(total*vFlow.w<.012)discard;
      diffuseColor.rgb=mix(clay,tone,clamp(sheet/max(total,.001),0.,1.));
      diffuseColor.a=total*vFlow.w;`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      {
        vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),V=normalize(vAt-cameraPosition),R=reflect(V,N);
        float facing=clamp(dot(-V,N),0.,1.),fres=.045+.955*pow(1.-facing,3.6);
        float gloss=sheet*(1.-.85*foam)+.5*smoothstep(.60,.70,vnoise(vAt.xz*.21+9.))*soil+.12*soil;
        // Pale at the horizon, deeper blue above; walls hide a part of it.
        vec3 sky=mix(uHorizon,uZenith,smoothstep(.0,.95,R.y));
        sky=mix(vec3(dot(sky,vec3(.3,.6,.1))),sky,.7);
        totalEmissiveRadiance+=sky*vec3(1.04,.98,.90)*gloss*fres*1.15*(1.-.85*mirror)*(1.-.72*uNight);
        // The sun breaks into sparks on the short waves.
        float sun=max(dot(R,uSunDir),0.);
        totalEmissiveRadiance+=uSunCol*uSunAmt*(min(pow(sun,260.)*2.2,.9)+pow(sun,40.)*.07)*gloss*(1.-mirror);
        totalEmissiveRadiance+=uNight*gloss*(vec3(.003,.005,.010)*(1.+2.*crest)+vec3(.060,.032,.011)*mirror*smoothstep(.35,.85,vnoise(vAt.xz*.8+slope*6.)));
        if(uNight>.02)for(int i=0;i<8;i++){
          vec3 d=uLamps[i].xyz-vAt;float far=length(d);
          float path=pow(max(dot(R,d/far),0.),110.)*4.+pow(max(dot(R,d/far),0.),18.)*.16;
          totalEmissiveRadiance+=vec3(1.,.70,.36)*uNight*uLamps[i].w*gloss*(path*(.6+.8*crest)+.16/(1.+far*far*.03))/(1.+far*.035);
        }
      }`);
  };
  material.customProgramCacheKey=()=>'banjir-air';
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Air banjir';mesh.receiveShadow=true;mesh.renderOrder=2;mesh.frustumCulled=false;
  // The deep part also covers the depth, so that the contact shadows of the
  // final pass do not draw the drowned kerbs on the water.
  const cover=material.clone();
  cover.colorWrite=false;cover.depthWrite=true;
  cover.onBeforeCompile=s=>{material.onBeforeCompile(s);s.uniforms.uOnlyDepth={value:1};};
  cover.customProgramCacheKey=material.customProgramCacheKey;
  const bed=new THREE.Mesh(geo,cover);
  bed.name='Kedalaman air';bed.renderOrder=2.5;bed.frustumCulled=false;
  mesh.add(bed);
  return {mesh,own};
}

// Brown marks on the walls up to the highest water.
function stains(){
  const wet=houses.filter(([x,z,w,d])=>elevation(x,z)<HIGH*reach(z)-.1);
  const material=new THREE.MeshLambertMaterial({color:0x6a4526,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const own={uMud:{value:0}};
  material.onBeforeCompile=s=>{
    s.uniforms.uMud=own.uMud;
    s.vertexShader='varying vec3 vAt;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvAt=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='uniform float uMud;varying vec3 vAt;\n'+NOISE+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float edge=${(BASE+HIGH).toFixed(2)}-.12+.22*vnoise(vec2((vAt.x+vAt.z)*.9,3.));
      diffuseColor.a*=uMud*(1.-smoothstep(edge-.12,edge,vAt.y))*(.45+.45*vnoise(vec2((vAt.x+vAt.z)*1.7,vAt.y*2.5)));
      diffuseColor.rgb*=.8+.5*vnoise(vec2((vAt.x-vAt.z)*2.,vAt.y*4.));`);
  };
  const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,2.5,1).translate(0,1.25,0),material,wet.length),m=new THREE.Matrix4(),s=new THREE.Vector3();
  for(const [i,[x,z,w,d,a]] of wet.entries())mesh.setMatrixAt(i,m.makeRotationY(a).scale(s.set(w+.08,1,d+.08)).setPosition(x-CX,0,z-CZ));
  mesh.name='Bekas air';mesh.renderOrder=1;mesh.frustumCulled=false;
  return {mesh,own};
}

// Rings around people in the water and the wash of the boats, on one sheet each.
function ripples(count){
  const geo=new THREE.PlaneGeometry(1,1).rotateX(-pi/2),kind=new THREE.InstancedBufferAttribute(new Float32Array(count*2),2);
  geo.setAttribute('aKind',kind);
  const material=new THREE.MeshLambertMaterial({color:0xd9d2c4,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12});
  const own={uClock:{value:0}};
  material.onBeforeCompile=s=>{
    s.uniforms.uClock=own.uClock;
    s.vertexShader='attribute vec2 aKind;varying vec2 vUvw,vKind;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvUvw=uv*2.-1.;vKind=aKind;');
    s.fragmentShader='uniform float uClock;varying vec2 vUvw,vKind;\n'+NOISE+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float r=length(vUvw),a;
      if(vKind.x<.5){
        float bend=vnoise(vUvw*1.6+vKind.y*31.+uClock*.3);
        a=smoothstep(.45,1.,sin(r*9.+bend*4.-uClock*3.6+vKind.y*9.))*smoothstep(1.,.3,r)*smoothstep(.2,.4,r)*(.15+.75*bend)*.62
          +.55*smoothstep(.36,.22,r+.1*bend)*smoothstep(.08,.2,r);
      }else{
        // Local +X is the bow. Two arms open behind it around churned water.
        float back=(.62-vUvw.x)/1.62,arm=abs(abs(vUvw.y)-back*.82);
        float churn=vnoise(vec2(vUvw.x*9.+uClock*5.,vUvw.y*7.+vKind.y*9.));
        // Short waves run across between the arms.
        float across=smoothstep(.55,1.,sin(back*30.-uClock*1.5+abs(vUvw.y)*5.))*smoothstep(.02,.1,back)*step(abs(vUvw.y),back*.82)*(1.-back)*.30;
        a=step(0.,back)*(across+smoothstep(.075,.01,arm)*(1.-back)*(.25+.95*vnoise(vec2(vUvw.x*13.+uClock*2.,vUvw.y*4.)))*.85+smoothstep(.30,.0,abs(vUvw.y)/(.35+back))*(1.-back)*(.25+.75*churn)*.75);
        a*=smoothstep(1.,.86,abs(vUvw.y))*vKind.y;
      }
      diffuseColor.a*=a;if(diffuseColor.a<.01)discard;`);
  };
  const mesh=new THREE.InstancedMesh(geo,material,count);
  mesh.name='Riak';mesh.renderOrder=3;mesh.frustumCulled=false;
  return {mesh,own,kind};
}

// Jet of the pump, its splash, spray of the children and steam of the kitchen.
function spray(){
  const JET=130,HIT=46,PLAY=36,STEAM=22,n=JET+HIT+PLAY+STEAM;
  const from=new Float32Array(n*3),speed=new Float32Array(n*3),meta=new Float32Array(n*4);
  const nozzle=[3364.2-CX,4.3,4747.8-CZ],aim=[3346-CX,1.9,4739-CZ],flight=1.35;
  for(let i=0;i<n;i++){
    const r=s=>random(i,s)-.5;
    let a,v,life,size,kind;
    if(i<JET){a=nozzle;v=[(aim[0]-a[0])/flight+r(1)*.9,(aim[1]-a[1])/flight+4.9*flight+r(2)*.7,(aim[2]-a[2])/flight+r(3)*.9];life=flight;size=.17+.3*random(i,4);kind=0;}
    else if(i<JET+HIT){a=[aim[0]+r(1)*2,aim[1],aim[2]+r(2)*2];v=[r(3)*3.4-1,2.2+2*random(i,5),r(4)*3.4];life=.75;size=.5+.5*random(i,6);kind=0;}
    else if(i<JET+HIT+PLAY){a=[3371.6-CX+r(1)*7,1.65,4735.6-CZ+r(2)*6];v=[r(3)*2,2.4+random(i,5),r(4)*2];life=.62;size=.13+.1*random(i,6);kind=1;}
    else{const u=-3.2+(i%4)*2.1,q=.22;a=[3386+cos(q)*u+sin(q)*.95-CX+r(1)*.5,1.4,4776.5-sin(q)*u+cos(q)*.95-CZ+r(2)*.5];v=[.35,.62+.3*random(i,5),-.2];life=3.6;size=.7+.4*random(i,6);kind=2;}
    from.set(a,i*3);speed.set(v,i*3);meta.set([kind,random(i,7),life,size],i*4);
  }
  const geo=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));
  geo.instanceCount=n;
  geo.setAttribute('aFrom',new THREE.InstancedBufferAttribute(from,3));geo.setAttribute('aSpeed',new THREE.InstancedBufferAttribute(speed,3));geo.setAttribute('aMeta',new THREE.InstancedBufferAttribute(meta,4));
  const own={uClock:{value:0},uPump:{value:1},uPlay:{value:1},uNight:G.uNight,uSunAmt:G.uSunAmt};
  const material=groundShader({transparent:true,depthWrite:false,uniforms:own,vertexShader:`
    attribute vec3 aFrom,aSpeed;attribute vec4 aMeta;uniform float uClock,uPump,uPlay;varying vec2 vUvw;varying float vA,vKind;
    void main(){
      float u=fract(uClock/aMeta.z+aMeta.y),s=u*aMeta.z;vKind=aMeta.x;
      vec3 p=aFrom+aSpeed*s;p.y-=vKind<1.5?4.9*s*s:0.;
      float on=vKind<.5?uPump:vKind<1.5?uPlay:1.;
      float size=aMeta.w*(vKind<.5?.45+1.1*u:vKind<1.5?1.:.5+1.6*u)*on;
      vA=vKind<.5?.78*(1.-.55*u):vKind<1.5?.8*(1.-u):.30*smoothstep(0.,.2,u)*(1.-u);
      vUvw=position.xy*2.;
      vec4 at=modelViewMatrix*vec4(p,1.);at.xy+=position.xy*size;
      gl_Position=projectionMatrix*at;
    }`,fragmentShader:`
    uniform float uNight,uSunAmt;varying vec2 vUvw;varying float vA,vKind;
    void main(){
      float r=length(vUvw);if(r>1.)discard;
      vec3 c=vKind>1.5?vec3(.86):mix(vec3(.60,.50,.37),vec3(.88,.84,.76),.5);
      gl_FragColor=vec4(c*mix(.48+.52*min(1.,uSunAmt),.30,uNight),vA*(1.-r*r)*(vKind>1.5?1.:1.25));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Semburan';mesh.renderOrder=4;mesh.frustumCulled=false;
  return {mesh,own};
}

export function live(site,group,people){
  const root=new THREE.Group(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),turn=new THREE.Euler(0,0,0,'YXZ'),v=new THREE.Vector3(),s=new THREE.Vector3(),color=new THREE.Color(),at={};
  const batch=(name,drawing,n,cast=true)=>{
    const mesh=new THREE.InstancedMesh(...model(drawing),n);
    mesh.name=name;mesh.frustumCulled=false;mesh.castShadow=cast;mesh.receiveShadow=true;root.add(mesh);
    return mesh;
  };
  const set=(mesh,i,x,y,z,yaw,size=1,pitch=0,roll=0,wide=size)=>
    mesh.setMatrixAt(i,m.compose(v.set(x-CX,y,z-CZ),q.setFromEuler(turn.set(roll,yaw,pitch)),s.set(size,size,wide)));
  const sea=water(),marks=stains();
  root.add(sea.mesh,marks.mesh);
  const boats=batch('Perahu karet',rubberBoat,trips.length+1),rafts=batch('Rakit',raftModel,VESSELS-RAFT);
  const loads=files.flatMap((f,n)=>Array.from({length:f.slots},(_,j)=>[f,j,kindOf(n,j)]));
  const carts=loads.filter(r=>r[2]==='cart'),rings=loads.filter(r=>r[2]==='tube');
  const cart=batch('Gerobak',cartModel,carts.length);
  const tube=batch('Ban',({shape})=>{const t=new THREE.TorusGeometry(.62,.23,7,16).rotateX(pi/2);shape(t,0x1b1e21,0,.12,0,1,1,1);t.dispose();},rings.length);
  const kinds=debrisKinds().map(([name,drawing,n],k)=>{
    const mesh=batch(name,drawing,n,k<1);
    const palette=[[0xe7dccb,0x8fa9c9,0xd99a94,0xa77c4c,0xb68a5a,0xf2f2ec],[0xffffff,0xe6f2ff],[0xe7e4da,0x2f6fb0,0xc8322b,0x5f8a3f,0x45742f,0x6d4a2b,0xe0b03a]][k];
    for(let i=0;i<n;i++)mesh.setColorAt(i,color.setHex(palette[floor(random(i,41+k)*palette.length)]));
    return mesh;
  });
  // Ladders, plants and bundles on the roofs follow the height slider.
  const roofs=new THREE.Mesh(...model(({box,shape,part})=>{
    for(const {house,ladder:[x,z],count} of rescues){
      const [hx,hz,w,,a,h]=houses.find(r=>r[0]===house[0]&&r[1]===house[1]),out=Math.atan2(x-hx,z-hz),side=abs(x-hx)>abs(z-hz)?[Math.sign(x-hx),0]:[0,Math.sign(z-hz)];
      const n=part.frame(x-CX,z-CZ,Math.atan2(side[0],side[1]));
      for(let i=0;i<10;i++){const u=i/9;n(0xc9a15f,0,.9+u*(h-.4),.95*(1-u),.62,.07,.07);for(const e of [-1,1])n(0xb98d4c,e*.31,.9+u*(h-.4),.95*(1-u),.07,.52,.09);}
      const r=part.frame(hx-CX,hz-CZ,a);
      for(let i=0;i<4;i++)r([0x3a6ea5,0xc56a2c,0xd8d2bd,0x7a3f8a][i],(i-1.5)*1.1+count*.1,h*1.34-.32,i%2?.75:-.7,.62,.5,.5);
    }
  }));
  roofs.name='Atap';roofs.castShadow=true;root.add(roofs,gauge());
  const waders=people.filter(p=>p.wade),wash=ripples(waders.length+VESSELS);
  const loaded=people.filter(p=>p.load),bags=batch('Bungkusan',bundle,loaded.length);
  loaded.forEach((p,i)=>bags.setColorAt(i,color.setHex([0xc8322b,0x2f6fb0,0xe8c14a,0xe9e6dc,0x3f8f6a,0xc56a2c][i%6])));
  const splash=spray();
  root.add(wash.mesh,splash.mesh);
  waders.forEach((p,i)=>wash.kind.setXY(i,0,random(i,51)));
  // Light on the ground of the camp and ahead of the boats, only at night.
  const disc=new THREE.CircleGeometry(1,28).rotateX(-pi/2),shade=[];
  for(let i=0;i<disc.attributes.position.count;i++){const l=i?0:1;shade.push(l,l*.72,l*.4);}
  disc.setAttribute('color',new THREE.Float32BufferAttribute(shade,3));
  const spots=[[3381,4766,13],[3390,4779,12],[3368,4757,12],[3359,4776,11],[3356,4789,9]];
  const glow=new THREE.InstancedMesh(disc,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-12,polygonOffsetUnits:-30}),spots.length+trips.length+1);
  glow.name='Cahaya lampu';glow.renderOrder=5;glow.frustumCulled=false;
  spots.forEach(([x,z,r],i)=>glow.setMatrixAt(i,m.makeScale(r,1,r).setPosition(x-CX,x<3372?1.36:.2,z-CZ)));
  // Flashing lights of the ambulance, the patrol car and the pump truck.
  const beacons=[[3363.3,3.75,4777,2],[3363.9,3.75,4777.2,2],[3355.4,3.0,4792.2,1],[3356.4,3.0,4792.3,0],[3368.5,4.5,4746.0,0],[3369.4,4.5,4746.2,0]];
  const flash=new THREE.InstancedMesh(new THREE.BoxGeometry(.42,.24,.42),new THREE.MeshBasicMaterial(),beacons.length);
  beacons.forEach(([x,y,z],i)=>{flash.setMatrixAt(i,m.makeTranslation(x-CX,y,z-CZ));flash.setColorAt(i,color.setHex(0xffffff));});
  flash.name='Lampu sirene';flash.frustumCulled=false;
  root.add(glow,flash);
  const lamps=sea.own.uLamps.value;
  [[3367,6,4763],[3358,6,4786],[3378,5,4771],[3388,5,4762]].forEach(([x,y,z],i)=>lamps[i].set(x,y,z,i<2?1:.55));
  const now=()=>site.elapsed??0;
  const close=[boats,rafts,bags,cart,tube,...kinds,wash.mesh,splash.mesh,roofs,flash];

  function update(t,eco=false){
    const e=now();
    for(let i=0;i<VESSELS;i++){
      const b=vesselAt(i,e,at),raft=i>=RAFT,c=cos(b.heading),n=sin(b.heading),k=waders.length+i;
      const tilt=.02*sin(e*2.1+i)+(raft?0:.045*b.speed/6);
      set(raft?rafts:boats,raft?i-RAFT:i,b.x,b.y-.1,b.z,b.heading,BIG,tilt,.03*sin(e*1.6+i*2));
      wash.kind.setXY(k,1,clamp(b.speed/(raft?3.4:3),0,1));
      const l=raft?9:17,w=raft?5:8;
      wash.mesh.setMatrixAt(k,m.makeRotationY(b.heading).scale(s.set(l,1,w)).setPosition(b.x-c*l*.21-CX,b.y+.05,b.z+n*l*.21-CZ));
      if(raft)continue;
      glow.setMatrixAt(spots.length+i,m.makeRotationY(b.heading).scale(s.set(7,1,3)).setPosition(b.x+c*7.8-CX,b.y+.12,b.z-n*7.8-CZ));
      lamps[4+i].set(b.x+c*3.2,b.y+1.1,b.z-n*3.2,.7);
    }
    for(const [i,p] of loaded.entries()){
      const top=p.load==='head',u=top?0:.34;
      m.compose(v.set(p.x+cos(p.heading)*u,p.y+(top?1.68:.98)*p.scale*p.size,p.z-sin(p.heading)*u),q.setFromEuler(turn.set(.05*sin(e*1.7+i),p.heading+(top?pi/2:0),0)),s.setScalar(p.size*(top?1:.72)));
      bags.setMatrixAt(i,m);
    }
    rafts.instanceMatrix.needsUpdate=bags.instanceMatrix.needsUpdate=true;
    carts.forEach(([f,j],i)=>{inFile(f,j,e,at);set(cart,i,at.x,cargo(at.x,at.z,e,f)-.38,at.z,at.heading,at.size,.03*sin(e*2+i),.03*sin(e*1.3+i));});
    rings.forEach(([f,j],i)=>{inFile(f,j,e,at);set(tube,i,at.x,cargo(at.x,at.z,e,f)+.08,at.z,at.heading,at.size,.06*sin(e*1.9+i),.06*sin(e*1.4+i));});
    let id=0;
    for(const [k,mesh] of kinds.entries()){
      for(let i=0;i<mesh.count;i++,id++){
        pieceAt(id,e,at);
        set(mesh,i,at.x,at.y+(k===1?.06:.05),at.z,at.heading,at.size*(k===2?.8+.9*random(i,61):k===0&&i%3===2?.62:1),k===1?1.35:.06*sin(e*1.3+i),k===1?.2*sin(e+i):.05*sin(e*1.7+i),at.size*(k===0&&i%3===1?.35:k===2?1.1:1));
      }
      mesh.instanceMatrix.needsUpdate=true;
    }
    for(const [i,p] of waders.entries()){
      const y=surface(p.x+CX,p.z+CZ,e),sunk=ease(y-p.y,.12,.4)*p.size;
      wash.mesh.setMatrixAt(i,m.makeScale(max(.001,2.5*sunk),1,max(.001,2.5*sunk)).setPosition(p.x,y+.035,p.z));
    }
    boats.instanceMatrix.needsUpdate=cart.instanceMatrix.needsUpdate=tube.instanceMatrix.needsUpdate=wash.mesh.instanceMatrix.needsUpdate=wash.kind.needsUpdate=glow.instanceMatrix.needsUpdate=true;
    for(let i=0;i<beacons.length;i++){
      const on=(e*2.3+i*.5)%1<.42;
      flash.setColorAt(i,color.setHex(on?[0xff2a1c,0x2f7dff,i%2?0xff2a1c:0x2f7dff][beacons[i][3]]:0x2a1518));
    }
    flash.instanceColor.needsUpdate=true;
  }
  function stage(dt,{height,scale,night}){
    const e=now(),u=sea.own,t=mod(e,ROUND);
    u.uClock.value=wash.own.uClock.value=splash.own.uClock.value=e;
    u.uLevel.value=level(e);u.uMud.value=marks.own.uMud.value=mud(e);u.uBase.value=base();
    // Lift the sheet a little in distant views, where depth is coarse.
    u.uLift.value=max(0,height-420)*.0006;
    marks.mesh.visible=u.uMud.value>.01&&height<900;
    splash.own.uPump.value=ease(t,16,18)*(1-ease(t,128,131));
    splash.own.uPlay.value=ease(depth(3371.6,4734,e),.03,.2);
    for(const o of close)o.visible=height<1300;
    roofs.scale.y=scale;
    for(const r of rescues)r.scale=scale;
    glow.visible=night>.02&&height<1300;glow.material.color.setScalar(.2*night);
  }
  stage(0,{height:200,scale:1,night:0});
  update(0);
  return {group:root,update,stage,cue:cues(site),hear:950,glow:night=>1+1.5*night};
}

// --- sounds, on the clock of the scene.
const rota=[['air',2.6,0],['perahu',2.1,1.3],['toa',19,5],['sirene',31,14],['riuh',11,8.5]];
function cues(site){
  const last=rota.map(()=>-1);
  return ()=>{
    const e=site.elapsed??0;
    for(let i=0;i<rota.length;i++){
      const [name,every,start]=rota[i],n=floor((e-start)/every);
      if(n===last[i]||n<0){if(n<0)last[i]=-1;continue;}
      last[i]=n;
      // Nobody calls or needs a boat once the water has gone.
      const t=mod(e,ROUND);
      if(name!=='air'&&t>108&&t<146&&name!=='riuh')continue;
      return name;
    }
  };
}
function rush({ctx,bus,noise,random:any},type,from,to,q,volume,length,side){
  const t=ctx.currentTime+.02,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
  source.buffer=noise;filter.type=type;filter.Q.value=q;
  filter.frequency.setValueAtTime(from,t);filter.frequency.linearRampToValueAtTime(to,t+length);
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+length*.35);gain.gain.linearRampToValueAtTime(0,t+length);
  stereo.pan.value=side;
  source.loop=true;
  source.connect(filter).connect(gain).connect(stereo).connect(bus);
  source.start(t,any(0,2));source.stop(t+length+.02);
}
export const sounds={
  // The river: a low roar, with lapping water that wanders from side to side.
  air(kit,near){
    rush(kit,'lowpass',210,330,.7,.34*near,4.2,0);
    rush(kit,'bandpass',620,430,.8,.075*near,3.4,kit.random(-.6,.6));
    rush(kit,'bandpass',1500,900,1.6,.028*near,1.1,kit.random(-.8,.8));
  },
  // A two-stroke outboard.
  perahu({ctx,bus,horn,note},near){
    const t=ctx.currentTime+.02,side=.5*sin(t*.4);
    for(const [hz,volume] of [[78,.05],[79.7,.045],[156,.02]])note(bus,horn,t,2.5,[hz*.96,hz*1.04,hz,hz*1.02],volume*near,side,side*.6,.18);
  },
  // An officer with a megaphone: a chime and a short sentence without words.
  toa({ctx,bus,horn,note,random:any},near){
    const t=ctx.currentTime+.02;
    note(bus,'sine',t,.4,[660,660],.05*near,.2,.2,.05);note(bus,'sine',t+.32,.6,[523,523],.05*near,.2,.2,.05);
    for(let i=0;i<11;i++){const hz=any(170,215)*(i%4===3?.88:1);if(i!==5)note(bus,horn,t+1.1+i*.2,.17,[hz,hz*1.08,hz*.95],.04*near,.2,.2,.2);}
  },
  sirene({ctx,bus,note},near){
    const t=ctx.currentTime+.02;
    note(bus,'sine',t,6.2,[520,930,520,930,520,930,480],.05*near,-.4,.3,.08);
    note(bus,'sine',t,6.2,[1040,1860,1040,1860,1040,1860,960],.012*near,-.4,.3,.08);
  },
  // Children who shout with joy, and splashes.
  riuh(kit,near){
    const {ctx,bus,note,random:any}=kit,t=ctx.currentTime+.02;
    for(let i=0;i<5;i++){const hz=any(520,820);note(bus,'sine',t+any(0,1.6),any(.18,.4),[hz,hz*1.3,hz*1.1],.014*near,any(-.6,.6),0,.2);}
    rush(kit,'bandpass',2200,900,1.1,.06*near,.5,any(-.5,.5));
  }
};
