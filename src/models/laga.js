import { groundShader } from '../relief.js';
import * as THREE from 'three';
import { builder } from './venues.js';
import { G } from '../shaders.js';
import { JAMMED, NORMAL } from '../lebaran.js';
import {
  CLIP_WALK, CLIP_JOG, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_WORK_GUARD,
  PROFILE_JOGGER, PROFILE_OFFICE, PROFILE_CHILD, deterministicSeedHash as random, generateContinuousHumanTraits
} from './human-rig-bat.js';

// A night match in the main stadium. Local +Z is the southern goal, -X the main
// stand. The stands, the roof and the pitch were measured on the detailed tiles.
export const place=[-3601.47,4134.28,1.66,-2.1715,150,180,60,20,35,'Stadion Utama Gelora Bung Karno',
  {reach:560,far:4200,detail:1700,view:[-3606,4122,140,32,40,10],portrait:[-3600,4126,150,24,43,8],start:19.5}];

const pi=Math.PI,tau=2*pi,{sin,cos,min,max,abs,floor,hypot,exp}=Math;
const clamp=(v,a=0,b=1)=>min(b,max(a,v)),lerp=(a,b,u)=>a+(b-a)*u,mod=(a,n)=>((a%n)+n)%n;
const smooth=(v,a,b)=>{const u=clamp((v-a)/(b-a));return u*u*(3-2*u);};
const hold=(t,a,b,rise=2,fall=2)=>smooth(t,a,a+rise)*(1-smooth(t,b,b+fall));
const BASE=place[2],GRASS=1.83,FOOT=.15;

// ---------------------------------------------------------------- the story
// One round in seconds. Ninety minutes are played between KICK and WHISTLE.
export const LOOP=180,KICK=18,WHISTLE=127,TUNNEL=[-60.6,0];
const HOME=0,AWAY=1;
// Touches of the ball: second, team, player, x, z. A goal: second, 'goal', team, x, height.
const touches=[
  [18,0,9,0,0],[19.3,0,6,3,-9],[21.4,0,3,9,-27],[23.8,0,4,27,-15],[26,0,7,17,3],[28.4,0,10,28,20],[31,0,10,29,38],[33.4,0,9,2,43],[34.3,'goal',0,-2.2,1.5],
  [47,1,9,0,0],[48.4,1,6,-3,10],[50.6,1,1,-19,19],[53,1,8,-25,0],[55.6,1,8,-27,-19],[57.6,0,2,-13,-35],[59.8,0,5,-16,-17],[62.2,0,8,-25,6],[64.6,0,8,-24,25],[66.6,0,6,-7,31],[67.8,1,0,2.6,49.6],
  [71,1,3,14,31],[73.2,1,7,13,13],[75.4,1,10,25,-9],[78,1,10,23,-29],[80,1,9,3,-41],[80.9,'goal',1,2.5,.9],
  [92,0,9,0,0],[93.2,0,7,6,-9],[95.2,0,2,-9,-25],[97.4,0,1,-26,-12],[99.6,0,5,-16,5],[101.6,0,8,-27,20],[103.8,0,8,-26,34],[105.4,0,6,-10,31],[107,0,10,17,36],[108.6,0,9,3,43],[109.4,'goal',0,2.4,1.9],
  [121,1,9,0,0],[122.4,1,6,3,8],[124.4,1,5,-14,14],[126.4,1,7,8,10]
];
export const goals=touches.filter(k=>k[1]==='goal').map(([t,,team])=>({t,team}));
const starts=[18,47,92,121];
export const roundTime=t=>mod(t,LOOP);
// The score and the clock of the match at a second of the round.
export function scoreAt(t){
  let home=0,away=0;
  if(t<174)for(const g of goals)if(t>=g.t)g.team===HOME?home++:away++;
  return [home,away];
}
export const minuteAt=t=>t<KICK||t>=174?0:min(90,floor((t-KICK)/(WHISTLE-KICK)*90)+1);
export function boardText(t){
  for(const g of goals)if(t>=g.t&&t<g.t+7)return g.team===HOME?'GOOOL!':'GOL TAMU';
  return t<KICK||t>=160?'SELAMAT DATANG':t<WHISTLE?minuteAt(t)+"'":t<132?'PELUIT AKHIR':'TERIMA KASIH';
}

// ---------------------------------------------------------------- the match
// Formation in the direction of play: goalkeeper, four, three, three.
const shape=[[0,-49.5],[-24,-22],[-8,-27],[8,-27],[24,-22],[-14,-6],[0,-11],[14,-6],[-24,13],[0,17],[24,13]];
const STEP=.1,STEPS=LOOP/STEP,MEN=25,WIDTH=5; // x, z, heading, distance, speed
const lineup=i=>i<22?[(i<11?-1:1)*(3.3+1.25*(i%11)),3]:[(i-23)*1.25,3];
const corner=k=>k===0?[-27,46]:k===1?[26,-46]:[-28,45];

// Played once with simple rules and speed limits, then only read. Therefore
// every second of the round always looks the same.
let film;
export function match(){
  if(film)return film;
  const men=new Float32Array((STEPS+1)*MEN*WIDTH),ball=new Float32Array((STEPS+1)*3);
  const pos=Array.from({length:MEN},(_,i)=>lineup(i)),vel=pos.map(()=>[0,0]),aim=[0,0];
  const plan=touches.map(k=>k[1]==='goal'?{t:k[0],goal:true,x:k[3],y:k[4],z:k[2]===HOME?54:-54}:{t:k[0],man:k[1]*11+k[2],x:k[3],z:k[4]});
  const spot=[];
  for(let s=0;s<=STEPS;s++){
    const t=s*STEP;
    let i=plan.findLastIndex(k=>k.t<=t);
    const a=plan[max(0,i)],b=plan[min(plan.length-1,max(0,i)+1)],live=starts.some(k=>t>=k&&t<(goals.find(g=>g.t>k)?.t??WHISTLE));
    const u=a===b||t<a.t?0:smooth(t,a.t,b.t),bx=live?lerp(a.x,b.x,u):0,bz=live?lerp(a.z,b.z,u):0;
    // The ball the players read is a little ahead of the real one.
    spot.push([bx,bz]);
  }
  const at=t=>spot[clamp(Math.round(t/STEP),0,STEPS)];
  const target=(i,t)=>{
    const team=floor(i/11),n=i%11,dir=team===HOME?1:-1;
    if(t<11.5||t>=160)return t>=160&&t<161+.42*n+(i>21?.2:0)?TUNNEL:lineup(i);
    if(i>=22){
      if(t>=WHISTLE+7)return TUNNEL;
      const [x,z]=at(t+.4);
      if(i===22)return t<KICK||t>=WHISTLE?[4,6]:[x*.7+7,z*.75-dir*4];
      // The assistants run along their half of the touchline.
      const side=i===23?1:-1;
      return [side*35.1,side>0?clamp(z,0,48):clamp(z,-48,0)];
    }
    if(t>=WHISTLE){
      if(team===AWAY)return t<WHISTLE+3?[pos[i][0],pos[i][1]]:TUNNEL;
      // The home side thanks the northern stand in one line, then goes in.
      return t<143?[-19+n*3.2,-59]:TUNNEL;
    }
    const goal=goals.findLast(g=>t>=g.t),since=goal?t-goal.t:99,k=goals.indexOf(goal);
    const next=starts.find(v=>v>t);
    if(goal&&since<6.2&&!(next===undefined)){
      if(team===goal.team&&n){
        const [cx,cz]=corner(k),far=hypot(cx-pos[i][0],cz-pos[i][1]);
        if(n===9)return [cx,cz];
        if(n>4||far<46)return [cx+2.1*cos(n*.7),cz+2.1*sin(n*.7)];
      }
      return [pos[i][0]*.995,pos[i][1]*.995];
    }
    const [x,z]=at(t+.5),[sx,sz]=shape[n],between=next!==undefined&&(!goal?t<KICK:since<99&&t>=goal.t);
    if(between){
      const kicker=plan.find(p=>p.t===next)?.man===i;
      return kicker?[-.3,-dir*.5]:[sx*.9,n?dir*min(sz*.9-2,n===9?-11:-3):-dir*48];
    }
    const attack=plan.findLast(p=>p.t<=t+.5&&!p.goal)?.man<11?HOME:AWAY,push=attack===team?6:-3;
    if(!n)return [clamp(x*.13,-3,3),-dir*(49.6-max(0,z*dir)*.17)];
    const fx=clamp(sx*(attack===team?1:.78)+x*.3+1.4*sin(t*.5+i*2.1),-32,32);
    const fz=clamp(dir*(sz+push)+z*.52+1.4*cos(t*.43+i*1.7),-47,47);
    return [fx,fz];
  };
  let chaser=-1;
  for(let s=0;s<=STEPS;s++){
    const t=s*STEP,[bx,bz]=at(t),inPlay=starts.some(k=>t>=k&&t<(goals.find(g=>g.t>k)?.t??WHISTLE));
    // The nearest defender closes the ball down but leaves the touch alone.
    const owner=plan.findLast(p=>p.t<=t+.6&&!p.goal)?.man??0,rival=owner<11?11:0;
    let best=1e9;
    chaser=-1;
    if(inPlay)for(let i=rival+1;i<rival+11;i++){const d=hypot(pos[i][0]-bx,pos[i][1]-bz);if(d<best){best=d;chaser=i;}}
    for(let i=0;i<MEN;i++){
      const p=pos[i],v=vel[i];
      [aim[0],aim[1]]=target(i,t);
      if(i===chaser){const way=rival?1:-1;aim[0]=bx*.94+1.2;aim[1]=clamp(bz+way*2.6,-49,49);}
      if(inPlay||t<KICK&&t>KICK-3)for(const k of plan){
        if(k.man!==i)continue;
        const next=plan[plan.indexOf(k)+1]?.t??k.t+1,far=hypot(k.x-shape[i%11][0],k.z)>22?8.5:4.6,before=plan[plan.indexOf(k)-1],open=before?.man===i?before.t:k.t-far,w=smooth(t,open,lerp(open,k.t,.6))*(1-smooth(t,next-.4,next+1.6));
        aim[0]=lerp(aim[0],k.x,w);aim[1]=lerp(aim[1],k.z,w);
      }
      const dx=aim[0]-p[0],dz=aim[1]-p[1],d=hypot(dx,dz);
      const calm=t<KICK?4.6:t>=WHISTLE?5.4:7.6,want=min(calm,d*1.7),ax=d?dx/d*want-v[0]:-v[0],az=d?dz/d*want-v[1]:-v[1];
      const force=min(1,9*STEP/(hypot(ax,az)||1));
      v[0]+=ax*force;v[1]+=az*force;
    }
    // Keep shoulders apart, except in the tunnel.
    for(let i=0;i<MEN;i++)for(let j=i+1;j<MEN;j++){
      const dx=pos[i][0]-pos[j][0],dz=pos[i][1]-pos[j][1],d=hypot(dx,dz)||.01;
      if(d>1.15||pos[i][0]<-56)continue;
      const f=(1.15-d)/d*.35;
      pos[i][0]+=dx*f;pos[i][1]+=dz*f;pos[j][0]-=dx*f;pos[j][1]-=dz*f;
    }
    for(let i=0;i<MEN;i++){
      const p=pos[i],v=vel[i],o=(s*MEN+i)*WIDTH;
      if(s){p[0]+=v[0]*STEP;p[1]+=v[1]*STEP;}
      const home=lineup(i),end=smooth(t,LOOP-2,LOOP-.2);
      men[o]=lerp(p[0],home[0],end);men[o+1]=lerp(p[1],home[1],end);
    }
  }
  // Directions and distances follow from the smoothed tracks.
  for(let i=0;i<MEN;i++){
    let heading=-pi/2,far=0;
    for(let s=0;s<=STEPS;s++){
      const o=(s*MEN+i)*WIDTH,q=max(0,s-2)*MEN*WIDTH+i*WIDTH,r=min(STEPS,s+2)*MEN*WIDTH+i*WIDTH,t=s*STEP;
      const dx=men[r]-men[q],dz=men[r+1]-men[q+1],speed=hypot(dx,dz)/(4*STEP),[bx,bz]=at(t);
      let want=t<11||t>174?-pi/2:t>=WHISTLE&&t<143&&i<11?pi/2:Math.atan2(-(bz-men[o+1]),bx-men[o]);
      if(speed>.9)want=Math.atan2(-dz,dx);
      const turn=mod(want-heading+pi,tau)-pi;
      if(s)heading+=clamp(turn*.35,-.6,.6);
      if(s)far+=hypot(men[o]-men[o-MEN*WIDTH],men[o+1]-men[o-MEN*WIDTH+1]);
      men[o+2]=heading;men[o+3]=far;men[o+4]=speed;
    }
    // The last and the first frame are the same pose.
    const last=(STEPS*MEN+i)*WIDTH;
    for(let s=STEPS-15;s<=STEPS;s++){
      const o=(s*MEN+i)*WIDTH,whole=Math.round((men[last+2]+pi/2)/tau)*tau-pi/2;
      men[o+2]=lerp(men[o+2],whole,(s-STEPS+15)/15);
    }
  }
  const foot=(man,t,out)=>{
    const s=clamp(Math.round(t/STEP),0,STEPS),o=(s*MEN+man)*WIDTH;
    out[0]=men[o]+.75*cos(men[o+2]);out[1]=men[o+1]-.75*sin(men[o+2]);
    return out;
  };
  const A=[0,0],B=[0,0];
  for(let s=0;s<=STEPS;s++){
    const t=s*STEP,o=s*3,i=plan.findLastIndex(k=>k.t<=t),a=plan[i],b=plan[i+1];
    let x=0,y=.3,z=0;
    if(a?.goal){
      // It drops in the net, then somebody kicks it back to the middle.
      const u=t-a.t,back=smooth(u,7,10.6);
      x=lerp(a.x,0,back);z=lerp(a.z+Math.sign(a.z)*.35*smooth(u,0,.2),0,back);
      y=.3+max(0,a.y-4.9*u*u)*(u<.8)+5*sin(back*pi);
    }else if(a){
      foot(a.man,t,A);x=A[0];z=A[1];
      if(b&&b.man!==a.man){
        const end=b.goal?[b.x,b.z]:foot(b.man,b.t,B),far=hypot(end[0]-a.x,end[1]-a.z);
        const go=max(a.t+.25,b.t-max(.45,far/(b.goal?24:16)));
        if(t>go){
          foot(a.man,go,A);
          const u=(t-go)/(b.t-go);
          x=lerp(A[0],end[0],u);z=lerp(A[1],end[1],u);
          y=.3+(b.goal?(b.y-.3)*u:0)+(far>20&&!b.goal?far*.13:.25)*sin(u*pi);
        }
      }else if(!b){const u=smooth(t,WHISTLE,WHISTLE+3);x=lerp(x,0,u);z=lerp(z,0,u);}
      if(!b&&t>WHISTLE){x=lerp(8,0,smooth(t,WHISTLE,WHISTLE+3));z=lerp(10,0,smooth(t,WHISTLE,WHISTLE+3));}
    }
    ball[o]=x;ball[o+1]=y;ball[o+2]=z;
  }
  return film={men,ball,plan};
}
const track=(table,width,offset,t)=>{
  const s=roundTime(t)/STEP,i=min(STEPS-1,floor(s)),u=s-i,a=i*width+offset;
  return table[a]+(table[a+width]-table[a])*u;
};
export function ballAt(t,out=new THREE.Vector3()){
  const {ball}=match();
  return out.set(track(ball,3,0,t),track(ball,3,1,t),track(ball,3,2,t));
}
export function manAt(i,t,out={}){
  const {men}=match(),row=MEN*WIDTH,o=i*WIDTH;
  out.x=track(men,row,o,t);out.z=track(men,row,o+1,t);out.heading=track(men,row,o+2,t);
  out.distance=track(men,row,o+3,t);out.speed=track(men,row,o+4,t);
  return out;
}

// ---------------------------------------------------------------- the stands
// [inner half width, height of the tread]. The half length is always 28 more.
export const tiers=[[64,2.38],[66,3.22],[68,4.06],[70,4.92],[72,5.77],[74,6.63],[76,7.47],[78,8.31],[80,9.17],
  [82,9.77],[84,10.83],[86,11.89],[88,12.94],[90,14],[92,15.06],[94,16.11],[96,17.17],
  [98,17.77],[99.875,19.06],[101.75,20.38],[103.625,21.67],[105.5,22.97],[107.375,24.27],[109.25,25.56]];
const LONG=28,VISITORS=[5.02,5.3];
const treadAt=a=>{
  const i=clamp(tiers.findLastIndex(r=>r[0]<=a),0,tiers.length-2),[p,h]=tiers[i],[q,g]=tiers[i+1];
  return lerp(h,g,clamp((a-p)/(q-p)));
};
// Seats at even distances along every row, with stairs in between.
export function seats(){
  const list=[];
  for(const [row,[inner,h]] of tiers.entries())for(const line of [0,1]){
    const a=inner+(line?1.45:.55),b=a+LONG,steps=1440,at=[0];
    for(let i=1;i<=steps;i++){
      const u=(i-.5)/steps*tau;
      at.push(at[i-1]+hypot(a*sin(u),b*cos(u))*tau/steps);
    }
    const whole=at[steps],count=floor(whole/.84);
    for(let j=0,i=0;j<count;j++){
      const n=row*4096+line*2048+j,s=(j+.3*random(n,1))*whole/count;
      while(at[i+1]<s)i++;
      const u=(i+(s-at[i])/(at[i+1]-at[i]))/steps*tau;
      // Forty stairs, and the mouth of the tunnel under the main stand.
      const stair=abs(mod(u/tau*40+.5,1)-.5)*whole/40;
      if(stair<.8||row<4&&abs(u-pi)<.05||random(n,2)<.03)continue;
      list.push([a*cos(u),h+.05-BASE,b*sin(u),u,(row*2+line)/(tiers.length*2-1),random(n,3),random(n,4)]);
    }
  }
  return list;
}

// Shared numbers of the shaders, written once per frame.
const uniforms={
  uT:{value:0},uScale:{value:1},uNight:G.uNight,uSun:G.uSunCol,uExpose:{value:1},uPixels:{value:400},
  uFill:{value:1},uJump:{value:0},uArms:{value:0},uWave:{value:0},uWaveOn:{value:0},uTifo:{value:0},uClap:{value:0},
  uAway:{value:0},uTorch:{value:0},uFlash:{value:.3},uGoal:{value:99},uParty:{value:99},uFlag:{value:0},uSad:{value:0},
  uOut:{value:-99},uIn:{value:-99},uBall:{value:new THREE.Vector3()},uPulse:{value:0},uFar:{value:0}
};
const common=`
uniform float uT,uScale,uNight,uExpose,uFill,uJump,uArms,uWave,uWaveOn,uTifo,uClap,uAway,uTorch,uFlash,uGoal,uParty,uFlag,uSad,uOut,uIn,uPulse,uPixels,uFar;
uniform vec3 uSun,uBall;
float fall(float a,float b,float v){return 1.-smoothstep(a,b,v);}
float hash(float n){return fract(sin(n)*43758.5453);}
float lift(float y){return y*uScale-.025;}
// Lamps under the roof at night, a shaded stand by day.
vec3 lit(float shade){return mix(uSun*.5+.18,vec3(1.,.97,.9)*.68*shade,uNight);}
`;
const ending=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;
const shader=(vertexShader,fragmentShader,extra={})=>groundShader({uniforms:{...uniforms,...extra.uniforms},
  vertexShader:common+vertexShader,fragmentShader:common+fragmentShader.replace('//END',ending),
  ...Object.fromEntries(Object.entries(extra).filter(([k])=>k!=='uniforms'))});

// A person is a card with a body drawn on it. `P` is in metres.
const person=`
varying vec2 vP;varying vec3 vShirt,vSkin,vHair,vLight;varying float vArm,vItem,vCard;varying vec3 vCardColor;
`;
const cloth=`
vec3 shirt(float h,float home){
  vec3 red=mix(vec3(.66,.008,.02),vec3(.42,.004,.014),step(.82,fract(h*17.)));
  vec3 other=h<.80?vec3(.80,.77,.72):h<.86?vec3(.04,.05,.08):h<.90?vec3(.08,.13,.34):h<.94?vec3(.85,.52,.08):h<.97?vec3(.10,.30,.22):vec3(.5,.52,.55);
  return h<.64?red:other;
}
void look(float h,float g){
  vSkin=mix(vec3(.50,.27,.15),vec3(.72,.44,.28),hash(h*91.));
  vHair=g<.74?vec3(.02,.018,.02):g<.82?vec3(.75,.05,.07):g<.9?vec3(.82,.78,.72):vec3(.12,.12,.2);
}
void body(vec4 mv,vec2 p,float size){
  // Upright, but never quite edge-on when seen from above.
  vec3 up=normalize(mix((modelViewMatrix*vec4(0.,1.,0.,0.)).xyz,vec3(0.,1.,0.),.42));
  mv.xyz+=vec3(1.,0.,0.)*p.x*size+up*p.y*size;
  gl_Position=projectionMatrix*mv;
}
`;
const bodyFragment=person+`
float capsule(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.))-r;}
void main(){
  vec2 p=vec2(abs(vP.x),vP.y);
  float px=fwidth(vP.y),away=smoothstep(.16,.4,px);
  float head=length(p-vec2(0.,1.58))-.165,torso=max(p.x-.235-.03*(p.y-1.),abs(p.y-1.09)-.33)-.03;
  float legs=max(p.x-.17,abs(p.y-.4)-.4);
  vec2 hand=mix(vec2(.33,.82),vec2(.38,2.02),vArm);
  float arm=capsule(p,vec2(.23,1.32),hand,.062);
  float sd=min(min(head,torso),min(legs,arm));
  vec3 c=vec3(.05,.055,.075);
  if(torso<.01)c=vShirt*(.82+.25*(vP.y-.8));
  if(arm<.0&&torso>.0)c=length(p-hand)<.42-.25*vArm?vSkin:vShirt;
  if(head<.0)c=vP.y>1.6?vHair:vSkin;
  // A scarf between two raised hands.
  float scarf=max(abs(p.y-2.02)-.1,p.x-.46);
  if(vItem>.5&&vArm>.55){sd=min(sd,scarf);if(scarf<0.)c=vP.y>2.02?vec3(.8,.02,.04):vec3(.92);}
  if(vCard>.02){
    float card=max(p.x-.46,abs(p.y-1.25)-.62*vCard);
    sd=min(sd,card);if(card<0.)c=vCardColor;
  }
  if(sd>away*.24)discard;
  // Small on the screen it becomes one colour, which does not shimmer.
  c=mix(c,vCard>.5?vCardColor:mix(vShirt,vSkin,.22),away);
  gl_FragColor=vec4(c*vLight*uExpose,1.);
  //END
}`;
const quad=()=>{
  const g=new THREE.InstancedBufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));
  g.setIndex([0,1,2,0,2,3]);
  return g;
};
const instanced=(geometry,values,count)=>{
  for(const [name,size,list] of values)geometry.setAttribute(name,new THREE.InstancedBufferAttribute(new Float32Array(list),size));
  geometry.instanceCount=count;
  return geometry;
};
const mesh=(geometry,material,name,order=0)=>{
  const m=new THREE.Mesh(geometry,material);
  m.name=name;m.frustumCulled=false;m.renderOrder=order;
  return m;
};

// The word that thousands of cards make, once in every quarter of the ring.
function cards(){
  if(typeof window==='undefined'){
    const map=new THREE.DataTexture(new Uint8Array([200,20,30,255]),1,1);
    map.needsUpdate=true;return map;
  }
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=64;
  const c=canvas.getContext('2d');
  c.fillStyle='#c80010';c.fillRect(0,0,512,64);
  c.fillStyle='#fff';c.font='900 58px Arial,Helvetica,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.setTransform(1.42,0,0,1,0,0);
  c.fillText('INDONESIA',256/1.42,33,330);
  const map=new THREE.CanvasTexture(canvas);
  map.wrapS=THREE.RepeatWrapping;map.generateMipmaps=false;map.minFilter=THREE.LinearFilter;
  return map;
}

function crowd(){
  // In a mixed order, so that a part of the instances is still a full stadium.
  const all=seats(),order=all.map((_,i)=>i).sort((a,b)=>all[a][6]-all[b][6]);
  const seat=[],look=[];
  for(const i of order){const [x,y,z,u,v,h]=all[i];seat.push(x,y,z,u);look.push(v,h,random(i,7),u>VISITORS[0]&&u<VISITORS[1]?1:0);}
  const material=shader(`
attribute vec4 aSeat,aLook;uniform sampler2D uCards;
`+person+cloth+`
void main(){
  float u=aSeat.w,row=aLook.x,h=aLook.y,g=aLook.z,away=aLook.w,home=1.-away;
  // Everybody has a moment to leave and to come back.
  float here=smoothstep(h*.92,h*.92+.05,uFill);
  float gap=abs(mod(u-uWave+3.14159,6.28319)-3.14159);
  float wave=uWaveOn*exp(-gap*gap*22.)*step(h,.93);
  float joy=home*uJump+away*uAway,beat=uT*(6.6+g*.8)+h*6.28;
  float hop=joy*(.25+.75*abs(sin(beat)))*step(g,.55+joy);
  // Songs swing the arms section by section.
  float song=home*uArms*smoothstep(.35,.8,sin(floor(u*6.4)*2.4+uT*.21)*.5+.5)*(.55+.45*sin(uT*4.2+g*1.3))*step(h,.8);
  float clap=home*uClap*step(h,.95);
  vArm=clamp(max(max(wave*1.5,song),max(joy*1.9*step(g,.86),clap)),0.,1.)*(1.-.8*uSad*home);
  vItem=home*step(g,.24);
  vCard=home*uTifo*smoothstep(0.,.12,uTifo*1.15-g*.12);
  vCardColor=texture2D(uCards,vec2(u/1.5708,row/.47)).rgb;
  if(row>.47)vCardColor=row>.62?vec3(.80):vec3(.62,.004,.016);vCardColor*=vec3(.92,.6,.75);
  vCardColor*=.95+.12*g;
  vShirt=mix(shirt(h,home),mix(vec3(.05,.2,.72),vec3(.9),step(.8,h)),away);look(h,g);
  // The front rows stand in the light of the pitch, the last ones in shadow.
  vLight=lit(1.12-.5*row+.12*g);
  float red=home*uNight*fall(0.,12.,uGoal)*exp(-pow((u-4.25)*1.1,2.));
  vLight*=mix(vec3(1.),vec3(1.7,.6,.5),red);
  float size=(1.05+.16*h)*here;
  vec2 p=vec2(position.x*1.06,position.y*2.2);
  vP=p;
  vec4 mv=modelViewMatrix*vec4(aSeat.x+.1*sin(beat*.5)*joy,lift(aSeat.y)+hop*.55-(1.-max(wave,min(1.,joy+uTifo+clap)))*.22*step(.35,g),aSeat.z,1.);
  body(mv,p,size);
  if(here<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,bodyFragment,{uniforms:{uCards:{value:cards()}},side:THREE.DoubleSide});
  const count=order.length,m=mesh(instanced(quad(),[['aSeat',4,seat],['aLook',4,look]],count),material,'Penonton');
  // Phones: a flash now and then, and all of them at once for the slow song.
  const pick=[],kind=[];
  for(let j=0;j<4200;j++){const i=floor(random(j,31)*all.length),s=all[i];pick.push(s[0],s[1],s[2]);kind.push(s[3],random(j,32),random(j,33));}
  const phones=new THREE.BufferGeometry();
  phones.setAttribute('position',new THREE.Float32BufferAttribute(pick,3));
  phones.setAttribute('aKind',new THREE.Float32BufferAttribute(kind,3));
  const points=new THREE.Points(phones,shader(`
attribute vec3 aKind;varying vec3 vColor;
void main(){
  float slot=floor(uT*7.+aKind.y*7.),shot=step(1.-.035*uFlash,hash(slot*.137+aKind.z*91.7))*(1.-uTifo*.7);
  float torch=uTorch*step(aKind.y,.85)*(.7+.3*sin(uT*1.6+aKind.x*5.));
  float level=max(shot*1.7,torch*.95)*step(aKind.z,uFill)*(.25+.75*uNight);
  vColor=mix(vec3(.75,.88,1.),vec3(1.,.95,.84),torch)*level;
  vec4 p=vec4(position.x+.35*uTorch*sin(uT*1.6),lift(position.y)+1.9,position.z,1.);
  gl_Position=level<.03?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*p;
  gl_PointSize=clamp((.55+shot*1.5)*uPixels*projectionMatrix[1][1]/gl_Position.w,1.5,16.);
}`,`varying vec3 vColor;
void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vColor*(1.-smoothstep(.15,1.,d))*uExpose,1.);
//END
}`,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  points.name='Lampu ponsel';points.frustumCulled=false;points.renderOrder=4;
  return {m,points,count};
}

// Treads and risers just above those of the tile. The tile is dark at night and
// is not loaded at all on phones, where these are the only stands.
function bowl(){
  const pos=[],tone=[],index=[],N=180;
  const red=[.42,.035,.035],pale=[.55,.5,.46],dark=[.12,.1,.1];
  const ring=(a,h,c)=>{
    const start=pos.length/3;
    for(let i=0;i<=N;i++){const u=i/N*tau;pos.push(a*cos(u),h+.05-BASE,(a+LONG)*sin(u));tone.push(...c);}
    return start;
  };
  const strip=(a,b)=>{for(let i=0;i<N;i++)index.push(a+i,b+i,a+i+1,a+i+1,b+i,b+i+1);};
  for(const [i,[a,h]] of tiers.entries()){
    const below=i?tiers[i-1][1]:GRASS,out=tiers[i+1]?.[0]??111,c=i===9||i===17?pale:red;
    strip(ring(a-.03,below,dark),ring(a-.03,h,c));
    strip(ring(a-.03,h,c),ring(out-.03,h,c));
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('aTone',new THREE.Float32BufferAttribute(tone,3));
  g.setIndex(index);
  return mesh(g,shader(`attribute vec3 aTone;varying vec3 vTone;varying float vU;
void main(){vU=atan(position.z/(length(position.xz)+1.),position.x/(length(position.xz)+1.));vTone=aTone*lit(1.-.012*position.y);
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}`,
  `varying vec3 vTone;varying float vU;void main(){gl_FragColor=vec4(vTone*uExpose,1.);
//END
}`,{side:THREE.DoubleSide}),'Tribun');
}

// Grass with crisp lines and the running track, both under the lamps. By day
// only the lines are drawn, so that the shade of the roof stays visible.
function field(){
  const g=new THREE.CircleGeometry(1,72).rotateX(-pi/2).scale(63.4,1,91.4);
  const material=shader(`varying vec2 vXZ;void main(){vXZ=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(${(GRASS-BASE).toFixed(3)}),position.z,1.);}`,`
varying vec2 vXZ;
float line(float d,float w,float px){return 1.-smoothstep(w,w+px,abs(d));}
float boxed(vec2 p,vec2 c,vec2 h,float px){vec2 q=abs(p-c)-h;return line(max(q.x,q.y),.09,px);}
void main(){
  vec2 p=vXZ,a=abs(p);float px=max(length(fwidth(p))*.7,.02),r=length(p);
  float marks=0.;
  marks=max(marks,boxed(p,vec2(0.),vec2(34.,52.5),px));
  marks=max(marks,line(p.y,.09,px)*step(a.x,34.));
  marks=max(marks,line(r-9.15,.09,px));
  marks=max(marks,1.-smoothstep(.3,.3+px,r));
  vec2 q=vec2(p.x,a.y);
  marks=max(marks,boxed(q,vec2(0.,44.25),vec2(20.16,8.25),px));
  marks=max(marks,boxed(q,vec2(0.,49.75),vec2(9.16,2.75),px));
  marks=max(marks,1.-smoothstep(.25,.25+px,length(q-vec2(0.,41.5))));
  marks=max(marks,line(length(q-vec2(0.,41.5))-9.15,.09,px)*step(q.y,36.));
  marks=max(marks,line(length(a-vec2(34.,52.5))-1.,.08,px)*step(a.x,34.)*step(a.y,52.5));
  float pitch=step(max(a.x-34.6,a.y-53.1),0.);
  // Mown bands and a chequer across them.
  float band=step(.5,fract(p.y/17.5)),cross=step(.5,fract(p.x/17.));
  vec3 grass=mix(vec3(.012,.125,.014),vec3(.022,.2,.022),band*.75+cross*.25);
  grass*=.94+.12*hash(floor(p.x*3.)+floor(p.y*3.)*57.);
  float d=length(vec2(p.x,max(0.,a.y-42.2))),n=(d-36.5)/1.22;
  float lane=step(d,46.3)*step(36.4,d)*(1.-smoothstep(.04,.04+px,abs(fract(n+.5)-.5)));
  vec3 ground=mix(vec3(.235,.022,.012),vec3(.5,.42,.36),lane*(1.-pitch));
  ground=mix(ground,grass,pitch);
  // Soft pools where the lamps of the roof meet, and the shade under the ball.
  float light=(1.02-.22*pow(length(p/vec2(63.,91.)),2.))*(1.+.05*uPulse);
  float ball=length((p-uBall.xz)/vec2(1.));
  ground*=1.-.55*(1.-smoothstep(.25,.75,ball))*pitch;
  vec3 c=mix(ground,vec3(.9,.93,.88),marks*.92)*light;
  c=mix(c,vec3(c.r*1.7+.1,c.g*.6,c.b*.6),uNight*.4*fall(1.,11.,uGoal)*smoothstep(10.,60.,-p.y));
  float day=marks;
  gl_FragColor=vec4(mix(vec3(.9)*uSun,c,uNight)*uExpose,mix(day*.9,1.,uNight));
  //END
}`,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  return mesh(g,material,'Lapangan',1);
}

// Everything that only adds light: lamps and running lights on the roof, the
// haze over the opening, the washed facade and the lanterns of the way out.
const underside=u=>28.06+3.41*cos(u)**2,topside=u=>32.19+3.79*cos(u)**2;
const WAY=[]; // the way to the station in local coordinates, filled below
function glow(){
  const pos=[],kind=[],index=[];
  const band=(k,N,bottom,top)=>{
    const start=pos.length/3;
    for(let i=0;i<=N;i++){
      const u=i/N*tau;
      for(const [v,[a,b,y]] of [[0,bottom(u)],[1,top(u)]]){pos.push(a*cos(u),y-BASE,b*sin(u));kind.push(u,v,k);}
      if(i<N){const s=start+i*2;index.push(s,s+1,s+2,s+2,s+1,s+3);}
    }
  };
  band(1,240,u=>[66.2,96.2,underside(u)-.2],u=>[66.2,96.2,underside(u)+1.5]);      // floodlights
  band(2,240,u=>[66.1,96.1,underside(u)+2],u=>[66.1,96.1,underside(u)+3.4]);      // running lights inside
  band(2,240,u=>[67.4,97.4,topside(u)+.25],u=>[69.6,99.6,topside(u)+.3]);         // and on the edge
  band(2,240,u=>[136.4,164.4,underside(u)+4.1],u=>[136.4,164.4,underside(u)+5.2]);
  band(3,120,u=>[135.6,163.6,1.7],u=>[135.6,163.6,underside(u)+3.4]);             // facade
  band(4,96,u=>[67,97,topside(u)],u=>[92,124,topside(u)+58]);                     // haze
  band(5,96,u=>[27,42,2.4],u=>[65.5,95.5,underside(u)]);                          // beams
  band(6,120,u=>[137,165,1.62],u=>[151,179,1.62]);                                // the ring outside
  const disc=(x,z,r,k)=>{
    const s=pos.length/3;
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){pos.push(x+a*r,1.6-BASE,z+b*r);kind.push(a,b,k);}
    index.push(s,s+2,s+1,s,s+3,s+2);
  };
  for(let i=1;i<WAY.length;i++){
    const [x,z]=WAY[i-1],[u,v]=WAY[i],n=Math.round(hypot(u-x,v-z)/17);
    for(let j=0;j<n;j++)disc(lerp(x,u,(j+.5)/n),lerp(z,v,(j+.5)/n),11,7);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('aKind',new THREE.Float32BufferAttribute(kind,3));
  g.setIndex(index);
  const material=shader(`attribute vec3 aKind;varying vec3 vK;void main(){vK=aKind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}`,`
varying vec3 vK;
void main(){
  float u=vK.x,v=vK.y;vec3 red=vec3(1.,.012,.025),white=vec3(1.,.9,.8),c=vec3(0.);
  float party=max(fall(0.,12.,uGoal),fall(2.,14.,uParty)),blink=.5+.5*sin(uT*15.);
  if(vK.z<1.5){
    float n=u*19.0986,lamp=fall(.36,.46,abs(fract(n)-.5))*smoothstep(0.,.15,v)*fall(.85,1.,v);
    c=vec3(1.,.96,.88)*(lamp*1.5+.03);
  }else if(vK.z<2.5){
    // Red and white run round the roof, together with the wave of the crowd.
    float run=u*3.8197-uT*.5,s=smoothstep(.45,.55,abs(fract(run)-.5)*2.);
    c=mix(red*1.1,white*.55,s)*(.55+.45*sin(3.14159*v));
    float gap=abs(mod(u-uWave+3.14159,6.28319)-3.14159);
    c+=white*uWaveOn*exp(-gap*gap*22.)*1.4;
    c*=1.+party*blink*.6;
  }else if(vK.z<3.5){
    float panel=floor(u*3.8197-uT*.12),fin=.55+.45*pow(abs(sin(u*48.)),3.);
    c=mix(red,white*.8,step(.5,fract(panel*.5)))*pow(1.-v,1.5)*.42*fin*(1.+party*blink*.8);
  }else if(vK.z<4.5){
    c=mix(vec3(1.,.93,.82),red,party*.75)*pow(1.-v,2.6)*(.018+.075*uFar)*(1.+party*(2.-uFar));
  }else if(vK.z<5.5){
    c=vec3(1.,.95,.86)*pow(v,2.)*.022*(.55+.45*pow(abs(sin(u*12.)),2.));
  }else if(vK.z<6.5){
    c=vec3(1.,.72,.42)*.075*sin(3.14159*v)*(.7+.3*sin(u*60.));
  }else{
    float f=max(0.,1.-length(vK.xy));c=vec3(1.,.66,.34)*(f*f*.32+step(.965,f)*2.);
  }
  gl_FragColor=vec4(c*uNight*uExpose,1.);
  //END
}`,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  return mesh(g,material,'Cahaya stadion',3);
}

// Flags: small ones on sticks everywhere, and two that a whole block carries.
const GIANTS=[[4.36,.17],[3.34,.2],[1.05,.2]];
function flags(){
  const small=new THREE.PlaneGeometry(1,1,7,2).toNonIndexed(),pole=new THREE.PlaneGeometry(.03,1);
  const pos=[],part=[];
  for(let i=0;i<small.attributes.position.count;i+=3){
    // Whole triangles in one colour keep the border between red and white sharp.
    const p=small.attributes.position,top=p.getY(i)+p.getY(i+1)+p.getY(i+2)>0?1:0;
    for(let j=0;j<3;j++){pos.push(p.getX(i+j)+.5,p.getY(i+j)+.5,0);part.push(top);}
  }
  const q=pole.toNonIndexed().attributes.position;
  for(let i=0;i<q.count;i++){pos.push(q.getX(i),q.getY(i)+.5,0);part.push(2);}
  const g=new THREE.InstancedBufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('aPart',new THREE.Float32BufferAttribute(part,1));
  const seat=[],kind=[],N=360;
  for(let i=0;i<N;i++){
    const u=random(i,41)*tau,a=65+31*random(i,42)**1.4;
    if(u>VISITORS[0]-.04&&u<VISITORS[1]+.04||GIANTS.some(([c,half])=>abs(u-c)<half+.03))continue;
    seat.push(a*cos(u),treadAt(a)-BASE,(a+LONG)*sin(u),u);kind.push(random(i,43),random(i,44));
  }
  instanced(g,[['aSeat',4,seat],['aKind',2,kind]],kind.length/2);
  return mesh(g,shader(`attribute float aPart;attribute vec4 aSeat;attribute vec2 aKind;varying vec3 vColor;
void main(){
  float big=aKind.x>.86?1.75:1.,h=aKind.y,t=uT*(2.1+h)+h*40.;
  vec2 s=vec2(2.5,1.55)*big;float tall=3.4*big;
  vec3 p=aPart>1.5?vec3(position.x*big,position.y*tall,0.):vec3(position.x*s.x,tall-s.y+position.y*s.y,0.);
  if(aPart<1.5){float k=position.x;p.z=k*(.34*sin(k*6.-uT*7.+h*20.)+.12*sin(k*11.-uT*9.+position.y*2.));p.y-=k*k*.25;p.x*=.95;}
  // The bearer swings the stick from side to side.
  float a=(.28+.4*min(1.,uJump+uArms*.5))*sin(t);
  p.xy=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));
  vec2 along=normalize(vec2(-sin(aSeat.w),cos(aSeat.w))),out2=vec2(-along.y,along.x);
  float here=step(h*.9,uFill)*(1.-uTifo);
  vec3 w=vec3(aSeat.x+along.x*p.x+out2.x*p.z,lift(aSeat.y)+.9+p.y,aSeat.z+along.y*p.x+out2.y*p.z);
  if(here<.5)w=vec3(aSeat.x,-9.,aSeat.z);
  vColor=(aPart>1.5?vec3(.35,.3,.25):aPart>.5?vec3(.72,.008,.02):vec3(.85))*lit(1.05)*(.88+.3*p.z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:THREE.DoubleSide}),'Bendera');
}
function giants(){
  const pos=[],kind=[],index=[],W=36,H=18;
  for(const [center,half] of GIANTS){
    const from=65.2,to=86;
    // Two layers of points along the middle keep the seam sharp.
    for(const side of [0,1]){
      const start=pos.length/3;
      for(let j=0;j<=H/2;j++)for(let i=0;i<=W;i++){
        const v=(side+j/(H/2))/2;
        pos.push(center+(i/W*2-1)*half,from+(to-from)*v,v);kind.push(side,i/W);
      }
      for(let j=0;j<H/2;j++)for(let i=0;i<W;i++){const s=start+j*(W+1)+i;index.push(s,s+1,s+W+1,s+1,s+W+2,s+W+1);}
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('aKind',new THREE.Float32BufferAttribute(kind,2));
  g.setIndex(index);
  return mesh(g,shader(`attribute vec2 aKind;varying vec3 vColor;
void main(){
  // Rolled out from the top row downwards, on the hands of the block.
  float v=1.-(1.-position.z)*uFlag,a=mix(86.,65.2,1.-v),u=position.x;
  float h=a<82.?2.38+(a-64.)*.424:a<98.?9.77+(a-82.)*.529:17.77;
  float wave=.42*sin(u*46.+uT*3.1+a*.35)+.3*sin(a*.7-uT*4.3+u*20.);
  vec3 p=vec3(a*cos(u),lift(h-1.66)+2.75+wave,(a+28.)*sin(u));
  float slope=.42*cos(u*46.+uT*3.1+a*.35)+.3*cos(a*.7-uT*4.3+u*20.);
  vColor=(aKind.x>.5?vec3(.66,.006,.018):vec3(.74,.73,.71))*lit(1.02)*(.88+.2*slope);
  gl_Position=uFlag<.01?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:THREE.DoubleSide}),'Bendera raksasa');
}

// Flares in the north-western stand: red smoke that drifts over the pitch. Not in
// the south, where it would show through the roof in front of the camera.
export const flares=[3.6,3.72,3.84,3.96,4.08,4.2,3.66,4.02];
function smoke(){
  const from=[],kind=[],N=420;
  for(let i=0;i<N;i++){
    const f=i%flares.length,u=flares[f]+.1*(random(i,52)-.5),a=67+8*random(f,53);
    from.push(a*cos(u),treadAt(a)-BASE+1.6,(a+LONG)*sin(u));kind.push(random(i,54),random(i,55),i<flares.length*3?1:0);
  }
  return mesh(instanced(quad(),[['aFrom',3,from],['aKind',3,kind]],N),shader(`attribute vec3 aFrom,aKind;varying vec2 vP;varying vec4 vColor;varying float vSeed;
void main(){
  float hot=aKind.z,age=uGoal-(hot>.5?aKind.x*.8:pow(aKind.x,1.7)*8.),life=hot>.5?9.5:8.5,k=clamp(age/life,0.,1.);
  vP=position.xy*2.-vec2(0.,1.);
  vec3 p=aFrom;p.y=lift(p.y);
  float size;
  if(hot>.5){
    size=(2.6+1.*sin(uT*37.+aKind.y*30.))*step(0.,age)*step(age,life);p.y+=.6;p.x+=(aKind.y-.5)*.8;
    vColor=vec4(vec3(3.2,.75,.45)*(1.-k*.4),0.);
  }else{
    vec2 inward=-normalize(aFrom.xz);
    p.xz+=inward*(k*17.+3.*sin(k*5.+aKind.y*20.))+vec2(5.,1.5)*k*k;
    p.y+=1.5+21.*k*(1.6-k)*(.55+.6*aKind.y);
    size=age>0.&&k<1.?2.6+15.*k:0.;
    float alpha=smoothstep(0.,.08,k)*(1.-smoothstep(.45,1.,k))*.72;
    vColor=vec4(mix(vec3(1.35,.13,.09),vec3(.85,.33,.32),k)*(mix(.75,.6,uNight)+.5*exp(-k*6.)),alpha);
  }
  // Pulled towards the eye by its own size, or the slope of the stand would cut it.
  vec4 mv=modelViewMatrix*vec4(p,1.);mv.xy+=vP*size*.5;mv.z+=size*1.3+7.;
  vSeed=aKind.y*40.+uT*.35;
  gl_Position=size<=0.?vec4(2.,2.,2.,1.):projectionMatrix*mv;
}`,`varying vec2 vP;varying vec4 vColor;varying float vSeed;
void main(){
  float d=length(vP),f=fall(.1,1.,d);
  // Curls, so that a cloud does not look like a pile of discs.
  if(vColor.a>0.)f*=.62+.38*sin(vP.x*4.3+vSeed+2.*sin(vP.y*3.1+vSeed))*sin(vP.y*4.7-vSeed*.7);
  float a=vColor.a*f;
  vec3 c=vColor.a>0.?vColor.rgb*a:vColor.rgb*(f*f*.6+fall(.1,.28,d));
  gl_FragColor=vec4(c*uExpose,a);
  //END
}`,{transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor}),'Asap suar',6);
}
function confetti(){
  const from=[],kind=[],N=2600;
  for(let i=0;i<N;i++){
    const u=random(i,61)*tau,r=Math.sqrt(random(i,62));
    from.push(60*r*cos(u),20+12*random(i,63),88*r*sin(u));kind.push(random(i,64),random(i,65));
  }
  return mesh(instanced(quad(),[['aFrom',3,from],['aKind',2,kind]],N),shader(`attribute vec3 aFrom;attribute vec2 aKind;varying vec3 vColor;
void main(){
  float h=aKind.x,g=aKind.y,age=uParty-h*5.,fall=2.1+1.5*g;
  // Shot up from the edge of the pitch, then a slow flutter down.
  float up=1.-exp(-age*2.2),y=aFrom.y*up-fall*max(0.,age-.7);
  vec3 p=vec3(aFrom.x*(.35+.65*up)+1.6*sin(age*1.7+h*30.),y,aFrom.z*(.35+.65*up)+1.6*cos(age*1.4+g*30.));
  float a=age*(3.+4.*g)+h*50.,b=age*2.3+g*40.,size=.34+.3*g;
  vec2 q=vec2(position.x,position.y-.5)*size;
  p+=vec3(q.x*cos(a),q.y*sin(b)+q.x*sin(a)*.7,q.y*cos(b)+q.x*sin(a)*.7);
  float shine=.6+.75*abs(sin(a+b));
  vColor=(h<.42?vec3(.95,.02,.05):h<.8?vec3(1.):vec3(1.,.66,.12))*lit(1.1)*shine;
  gl_Position=age<0.||y<.1?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:THREE.DoubleSide}),'Konfeti');
}

// ---------------------------------------------------------------- outside
// The paved walk from the south-eastern gate to the Istora station on Jalan
// Sudirman, round the monument halfway. World coordinates, from the tile.
export const station=[-3208,4663];
const walk=[[-3507,4256],[-3490,4280],[-3329,4499],[-3307,4504],[-3303,4526],[-3308,4532],station];
{
  const a=place[3]*pi/180,c=cos(a),s=sin(a);
  for(const [x,z] of walk){const dx=x-place[0],dz=z-place[1];WAY.push([dx*c-dz*s,dx*s+dz*c]);}
}
const ROUTE=22;
// Half way round the ring on both sides, then the walk.
function routes(){
  const goal=Math.atan2(WAY[0][1]/174,WAY[0][0]/146),list=[];
  for(const side of [-1,1]){
    const path=[];
    for(let i=0;i<ROUTE-WAY.length;i++){const u=goal+side*(1-i/(ROUTE-WAY.length))*2.7;path.push([146*cos(u),174*sin(u)]);}
    path.push(...WAY);
    let far=0;
    for(const [i,p] of path.entries()){if(i)far+=hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]);list.push(new THREE.Vector3(p[0],p[1],far));}
  }
  return list;
}
function leaving(){
  const list=routes(),N=3200,at=[],kind=[],lengths=[list[ROUTE-1].z,list[2*ROUTE-1].z],gate=ROUTE-WAY.length;
  for(let i=0;i<N;i++){
    const side=i%2,back=i%5===0?1:0;
    // Half of them on the ring, half on the walk behind it.
    const from=list[side*ROUTE+gate].z,u=random(i,71);
    at.push(i%4<2?u*from:from+u*(lengths[side]-from),side,back,(random(i,72)-.5));kind.push(random(i,73),random(i,74));
  }
  return mesh(instanced(quad(),[['aAt',4,at],['aKind',2,kind]],N),shader(`attribute vec4 aAt;attribute vec2 aKind;
uniform vec3 uRoute[${2*ROUTE}];
`+person+cloth+`
void main(){
  int first=aAt.y>.5?${ROUTE}:0;
  float whole=uRoute[first+${ROUTE-1}].z,h=aKind.x,g=aKind.y,back=aAt.z;
  // The front of the stream comes along faster than a single person walks.
  float t=back>.5?uIn:uOut,front=t*34.,speed=1.35+.5*g;
  float start=aAt.x,s=back>.5?start-t*speed:start+t*speed;
  float reach=back>.5?(whole-start)*.6:max(0.,start-uRoute[first+${ROUTE-WAY.length}].z)+60.*h;
  float here=t<-50.?0.:smoothstep(0.,14.,front-reach)*(1.-smoothstep(0.,14.,front-reach-34.*(back>.5?11.5:18.+3.*h)));
  here*=smoothstep(0.,4.,s)*smoothstep(0.,6.,whole-s);
  s=clamp(s,0.,whole-.01);
  vec2 a=uRoute[first].xy,b=a;float from=0.,to=1.;
  for(int i=1;i<${ROUTE};i++){vec3 q=uRoute[first+i-1],r=uRoute[first+i];if(s>=q.z&&s<=r.z){a=q.xy;b=r.xy;from=q.z;to=r.z;}}
  vec2 way=normalize(b-a),across=vec2(-way.y,way.x),xz=mix(a,b,(s-from)/(to-from))+across*(aAt.w*8.+(back>.5?1.3:0.));
  vShirt=shirt(h,1.);look(h,g);
  vArm=step(.9,g)*(.6+.4*sin(uT*5.+h*30.));vItem=step(.95,g);vCard=0.;vCardColor=vec3(0.);
  vLight=mix(uSun*.75+.2,vec3(.95,.72,.5)*(.42+.25*h),uNight);
  vec2 p=vec2(position.x*1.06,position.y*2.2);vP=p;
  // Steps show as a sway from foot to foot.
  float step1=s*4.2+h*20.;p.x+=.05*sin(step1)*position.y;
  body(modelViewMatrix*vec4(xz.x,lift(-.13)+.05*abs(sin(step1)),xz.y,1.),p,(1.05+.15*h)*here);
  if(here<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,bodyFragment,{uniforms:{uRoute:{value:list}},side:THREE.DoubleSide}),'Penonton pulang');
}

// ---------------------------------------------------------------- the boards
function panels(group){
  const board=mesh(new THREE.BufferGeometry(),null,'Papan skor'),wide=512,high=208,led=32;
  const pos=[],uv=[],scroll=[],index=[];
  const face=(a,b,y0,y1,u0,u1,v0,v1,move)=>{
    const s=pos.length/3;
    pos.push(a[0],y0,a[1],b[0],y0,b[1],b[0],y1,b[1],a[0],y1,a[1]);
    uv.push(u0,v0,u1,v0,u1,v1,u0,v1);scroll.push(move,move,move,move);
    index.push(s,s+1,s+2,s,s+2,s+3);
  };
  const edge=led/(high+led);
  for(const s of [-1,1])face([s*13,s*92.6],[-s*13,s*92.6],17.4,27.6,0,1,edge,1,0);
  // Advertising boards round the pitch, a scrolling line of text.
  for(const s of [-1,1]){
    face([s*37.4,-s*-50],[s*37.4,-s*50],.1,1.35,0,2.6,0,edge,1);
    face([s*30,s*57],[-s*30,s*57],.1,1.35,0,1.6,0,edge,1);
  }
  const g=board.geometry;
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('aScroll',new THREE.Float32BufferAttribute(scroll,1));
  g.setIndex(index);
  const dom=typeof window!=='undefined',canvas=dom?document.createElement('canvas'):null;
  let map=new THREE.DataTexture(new Uint8Array([90,8,16,255]),1,1),c;
  if(dom){
    canvas.width=wide;canvas.height=high+led;c=canvas.getContext('2d');
    map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=THREE.LinearFilter;
  }
  map.needsUpdate=true;
  board.material=shader(`attribute float aScroll;varying vec2 vUv;varying float vMove;
void main(){vUv=uv;vMove=aScroll;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,mix(lift(position.y),position.y,aScroll),position.z,1.);}`,
  `uniform sampler2D uMap;varying vec2 vUv;varying float vMove;
void main(){
  // The back of an advertising board carries the same text.
  vec2 q=vUv;if(vMove>.5)q.x=fract((gl_FrontFacing?q.x:-q.x)+uT*.06);
  vec3 c=texture2D(uMap,q).rgb*(gl_FrontFacing||vMove>.5?1.:.0);
  if(vMove>.5)c*=1.+.8*fall(0.,7.,uGoal)*sin(uT*18.);
  gl_FragColor=vec4(c*mix(.8,1.12,uNight)*uExpose,1.);
  //END
}`,{uniforms:{uMap:{value:map}},side:THREE.DoubleSide});
  group.add(board);
  let shown='';
  return t=>{
    if(!c)return;
    const [home,away]=scoreAt(t),text=boardText(t),flash=text[0]==='G'&&floor(t*3)%2;
    const key=home+text+away+(flash?'!':'');
    if(key===shown)return;
    shown=key;
    c.fillStyle=flash?'#c8101e':'#0b0f1c';c.fillRect(0,0,wide,high);
    c.fillStyle='#c8101e';c.fillRect(0,0,wide/2,10);c.fillStyle='#f4f4f0';c.fillRect(wide/2,0,wide/2,10);
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#fff';c.font='800 34px Arial,sans-serif';
    c.fillText('INDONESIA',118,42,220);c.fillText('TAMU',396,42,200);
    c.fillStyle='#ffd45e';c.font='900 100px Arial,sans-serif';
    c.fillText(home,118,108);c.fillText(away,396,108);c.fillText('-',257,100);
    c.fillStyle='#7dffb0';c.font='800 44px Arial,sans-serif';c.fillText(text,256,180,480);
    if(shown.length&&!c.led){
      c.led=true;
      c.fillStyle='#b80d1b';c.fillRect(0,high,wide,led);
      c.fillStyle='#fff';c.fillRect(0,high+led-5,wide,5);
      c.font='800 23px Arial,sans-serif';c.fillText('AYO INDONESIA  \u2605  SATU SUARA  \u2605',256,high+led/2-1,500);
    }
    map.needsUpdate=true;
  };
}

// ---------------------------------------------------------------- fixed parts
const pole=new THREE.CylinderGeometry(.5,.5,1,8),ball=new THREE.IcosahedronGeometry(.5,2);
const white=0xf4f4f0,steel=0x8d989f,ink=0x1d2530,red=0xc8101e,blue=0x1c4fc4;
// Lit by the lamps of the stadium at night.
const inLight=k=>({box:(c,x,y,z,w,h,d,a=0)=>k.m.shape(cube,c,x,y,z,w,h,d,a,false,8),
  shape:(g,c,x,y,z,w,h,d,a=0)=>k.m.shape(g,c,x,y,z,w,h,d,a,false,8)});
const cube=new THREE.BoxGeometry();
export const GOAL=[3.66,2.44,52.5]; // half width, height, line
function goalFrame(s,dir){
  const [w,h,z]=GOAL,y=FOOT;
  for(const x of [-w,w]){s.shape(pole,white,x,y+h/2,dir*z,.2,h,.2);s.box(white,x,y+.05,dir*(z+1.1),.07,.07,2.2);s.box(steel,x,y+h/2,dir*(z+2.2),.07,h,.07);}
  s.box(white,0,y+h,dir*z,2*w+.2,.2,.2);s.box(steel,0,y+.05,dir*(z+2.2),2*w,.07,.07);s.box(steel,0,y+h-.05,dir*(z+2.2),2*w,.05,.05);
  // Net: threads at the back, on top and at the sides.
  for(let i=1;i<12;i++){const x=-w+i*w/6;s.box(0xd8dcdc,x,y+h/2,dir*(z+2.2),.03,h,.03);s.box(0xd8dcdc,x,y+h-.03,dir*(z+1.1),.03,.03,2.2);}
  for(let i=1;i<5;i++)s.box(0xd8dcdc,0,y+i*h/5,dir*(z+2.2),2*w,.03,.03);
  for(const x of [-w,w]){for(let i=1;i<5;i++)s.box(0xd8dcdc,x,y+i*h/5,dir*(z+1.1),.03,.03,2.2);for(let i=1;i<4;i++)s.box(0xd8dcdc,x,y+h/2,dir*(z+i*.55),.03,h,.03);}
}

// Grown men in shorts, bare-headed.
function athlete(i){
  for(let seed=9100+i*53;;seed++){
    const look=generateContinuousHumanTraits(seed,0,PROFILE_JOGGER,.5,false);
    if(look.ageBand===2&&(look.seed24>>>16&255)>130&&look.scaleY>.98)return look;
  }
}
export function draw(k,add,site){
  const s=inLight(k),now=()=>roundTime(site.elapsed??0);
  goalFrame(s,1);goalFrame(s,-1);
  for(const x of [-34,34])for(const z of [-52.5,52.5]){s.shape(pole,white,x,FOOT+.75,z,.06,1.5,.06);s.box(red,x+.24,FOOT+1.32,z,.46,.32,.03);}
  // Two dugouts before the main stand, and the mouth of the tunnel between them.
  for(const z of [-13,13]){
    s.box(ink,-42.2,.28,z,2.4,.24,9);s.box(z<0?red:blue,-43.2,1.15,z,.14,1.9,9);
    s.box(0xbfd0d8,-42.4,2.12,z,1.9,.08,9);
    for(const e of [-4.5,4.5])s.box(0xbfd0d8,-42.4,1.15,z+e,1.8,1.9,.08);
    for(let i=0;i<8;i++)s.box(white,-42.6,.62,z-3.7+i*1.05,.55,.5,.6);
  }
  s.box(red,-61.4,2.9,0,3.6,.3,6);
  for(const z of [-2.9,2.9])s.box(white,-61.4,1.4,z,3.6,2.8,.25);
  s.box(ink,-63,1.4,0,.3,2.7,5.6);
  s.box(red,-51,.08,0,17,.05,2.6);
  // Camera crews on low platforms.
  for(const [x,z] of [[40.5,0],[-39.6,-34],[39.6,40],[-12,-60],[12,60]]){
    s.box(ink,x,.45,z,1.8,.7,1.8);s.shape(pole,ink,x,1.5,z,.09,1.5,.09);s.box(0x39424d,x,2.35,z,.4,.4,.95,x*x>z*z?pi/2:0);
  }

  // Players and referees read their tracks. A little larger than life, as they
  // have to be found from far above.
  const pose={};
  for(let i=0;i<MEN;i++){
    const team=floor(i/11),keeper=i%11===0&&i<22;
    const p=add(0,0,-pi/2,0,q=>{
      const t=now();
      manAt(i,t,pose);
      q.x=pose.x;q.z=pose.z;q.heading=pose.heading;
      const inside=hypot(pose.x-TUNNEL[0],pose.z-TUNNEL[1]);
      q.size=1.55*(t>WHISTLE?clamp((inside-.9)/2,.001,1):1);
      q.distance=pose.speed>.35?1+pose.distance/1.55:0;
      q.clip=pose.speed>2?CLIP_JOG:CLIP_WALK;
      const goal=goals.findLast(g=>t>=g.t),since=goal?t-goal.t:99;
      const glad=i<22&&(since<6.4&&goal.team===team||team===HOME&&t>=WHISTLE&&t<145);
      q.gesture=glad||i===22&&(t<KICK&&t>KICK-1.5)?UPPER_HAIL_WAVE:0;
      q.weight=glad?.7+.3*sin(t*6+i):1;
      q.y=FOOT+(glad&&pose.speed<1.6?.42*abs(sin(t*6.2+(t>WHISTLE?0:i*.9))):0);
      q.lean=clamp(pose.speed*.018,0,.14);
    },false,PROFILE_JOGGER);
    p.look=athlete(i);p.scale=p.look.scaleY;p.tint=i>21?0xe8d21a:keeper?(team?0xf08a18:0x24b04a):team?0x2f66e8:0xe0121f;
  }
  // Substitutes and coaches, who jump up at a goal of their own.
  for(const team of [0,1])for(let i=0;i<9;i++){
    const coach=i===8,z=(team?13:-13)-3.7+i*1.05;
    const p=add(coach?-39.4:-41.2,coach?(team?8:-8):z,0,coach?UPPER_CHAT:0,q=>{
      const t=now(),goal=goals.findLast(g=>t>=g.t),glad=goal&&goal.team===team&&t-goal.t<9||!team&&t>=WHISTLE&&t<142;
      q.gesture=glad?UPPER_HAIL_WAVE:coach?UPPER_CHAT:i%4===0?UPPER_WORK_GUARD:0;
      q.y=.12+(coach?0:.28)+(glad?.4*abs(sin(t*6+i)):0);
      if(coach){q.z=(team?8:-8)+2.6*sin(t*tau/30+team);q.distance=20+t;q.heading=cos(t*tau/30+team)>0?-pi/2:pi/2;}
    },false,coach?PROFILE_OFFICE:PROFILE_JOGGER);
    p.tint=coach?0x2a313c:team?0x27488f:0xb01a26;
  }
  // Stewards face the stands, photographers sit behind the goals.
  for(let i=0;i<26;i++){
    const u=(i+.5)/26*tau;
    if(abs(u-pi)<.1)continue;
    add(60.6*cos(u),88.4*sin(u),Math.atan2(-sin(u),cos(u)),UPPER_WORK_GUARD,null).tint=0xf2a01e;
  }
  for(let i=0;i<14;i++){const e=i%2?1:-1,x=(i-6.5)*2.4+(i<7?-5:5);add(x,e*58.6,e*pi/2,UPPER_PHONE,null).tint=0x5fb7a0;}
  for(let i=0;i<6;i++){const e=i%2?1:-1,z=(floor(i/2)-1)*30;add(e*36.2,z,e>0?pi:0,0,null,false,PROFILE_CHILD).tint=0xffffff;}

  const at=new THREE.Vector3();
  k.actor(g=>{g.m.shape(ball,0xffffff,0,0,0,.62,.62,.62,0,false,7);},g=>{ballAt(now(),at);g.position.set(at.x,at.y+FOOT,at.z);g.rotation.set(at.z*1.6,0,-at.x*1.6);});
}

// ---------------------------------------------------------------- the mood
const claps=[133,135.2,137.2,138.9,140.3,141.4,142.2,142.9,143.5];
const waves=[[20.5,33],[57,77],[94,106]];
export function mood(t,u=uniforms){
  const [first,second,third]=goals,home=t>=third.t?t-third.t:t>=first.t?t-first.t:99,away=t>=second.t?t-second.t:99;
  const fever=g=>g<0?0:smooth(g,0,.35)*(1-smooth(g,6,11.5));
  u.uT.value=t;
  u.uGoal.value=t>=WHISTLE&&t<150?t-WHISTLE+.01:home;
  u.uParty.value=t>=WHISTLE?t-WHISTLE:t>=third.t?t-third.t:99;
  u.uJump.value=max(fever(home),.75*hold(t,WHISTLE,131,.4,1.5),.1*hold(t,KICK,126));
  u.uAway.value=max(fever(away),.12);
  u.uSad.value=hold(t,second.t,87,.4,4);
  u.uTifo.value=t<20?1-smooth(t,11,14.5):smooth(t,170.5,176);
  u.uArms.value=hold(t,14,125,3,2)*(1-u.uSad.value);
  let clap=0;
  for(const c of claps)if(t>=c)clap=exp(-(t-c)*3.4);
  // Hands go up slowly before every clap.
  const next=claps.find(c=>c>t);
  if(next&&t>132)clap=max(clap,smooth(t,next-.7,next));
  u.uClap.value=clap;
  u.uWaveOn.value=0;
  for(const [a,b] of waves)u.uWaveOn.value+=hold(t,a,b,2,2);
  u.uWave.value=mod(3.1+t*tau/9,tau);
  u.uFill.value=t<100?1:1-.95*smooth(t,139,161)+.95*smooth(t,161,175.5);
  u.uTorch.value=max(hold(t,143,152,3,6),.35*(t<20?1-smooth(t,10,14):smooth(t,172,178)));
  u.uFlash.value=.35+.9*max(u.uJump.value*1.2,u.uTifo.value)+.5*hold(t,KICK-1,KICK+3,.5,3);
  u.uFlag.value=max(hold(t,17,40,3,3),hold(t,88,125,3,3));
  u.uOut.value=t>=138&&t<176?t-138:-99;
  u.uIn.value=t>=158?t-158:t<8?t+LOOP-158:-99;
  u.uPulse.value=home<8||t>=WHISTLE&&t<135?sin(t*15):0;
  return u;
}

export function live(site){
  const group=new THREE.Group(),people=crowd(),lamps=glow(),fumes=smoke(),bits=confetti(),sticks=flags(),big=giants(),out=leaving();
  // Frames and hangers of the score boards follow the height of the roof.
  const m=builder(0,0),frame=(c,x,y,z,w,h,d)=>m.shape(cube,c,x,y,z,w,h,d,0,false,8);
  for(const s of [-1,1]){
    frame(ink,0,22.5,s*93.2,27.4,11.4,1);
    for(const x of [-10,10])frame(steel,x,29.6,s*93.6,.35,4,.35);
    for(const x of [-14.4,14.4])frame(0x2a3340,x,22.4,s*93.3,1.6,8,1.4);
  }
  const frames=m.finish();
  group.add(bowl(),people.m,people.points,field(),lamps,sticks,big,fumes,bits,out,frames);
  const show=panels(group),buffer=new THREE.Vector2(),all=people.count,watch=crier(site);
  // Phones raise the exposure at night, which is meant for dark streets.
  people.m.onBeforeRender=renderer=>{
    const target=renderer.getRenderTarget();
    uniforms.uPixels.value=(target?target.height:renderer.getDrawingBufferSize(buffer).y)/2;
    uniforms.uExpose.value=min(1,1.26/renderer.toneMappingExposure);
  };
  const refresh=()=>{
    const t=roundTime(site.elapsed??0),u=mood(t);
    ballAt(t,u.uBall.value);
    fumes.visible=u.uGoal.value<19;bits.visible=u.uParty.value<24;big.visible=u.uFlag.value>.01;
    out.visible=u.uOut.value>-50||u.uIn.value>-50;
    show(t);
  };
  refresh();
  return {group,cue:watch,hear:1900,
    update(){ballAt(roundTime(site.elapsed??0),uniforms.uBall.value);},
    stage(dt,{scale,eco,height}){
      uniforms.uScale.value=scale;uniforms.uFar.value=smooth(height,380,1300);frames.scale.y=scale;
      people.m.geometry.instanceCount=eco?floor(all*.6):all;
      out.geometry.instanceCount=eco?1700:3200;
      refresh();
    },
    glow:night=>1+6*night};
}

// ---------------------------------------------------------------- the traffic
// Everybody who watches the match has come by road.
const JAM={flow:JAMMED,flip:false},FREE={flow:NORMAL,flip:false};
export function traffic(path){
  if(path.cls>2)return FREE;
  const p=path.axis??path.p,last=p.length-2,x=(p[0]+p[last])/2,n=(p[1]+p[last+1])/2;
  return hypot(x-place[0],n+place[1])<1500?JAM:FREE;
}

// ---------------------------------------------------------------- the sound
export const cues=[];
{
  const say=(t,name)=>cues.push([t,name]);
  for(let t=.4;t<LOOP;t+=3)say(t,t>150&&t<166?'sepi':'riuh');
  for(let t=2;t<KICK-3;t+=2.4)say(t,'yel');
  for(const [a,b] of [[20,33],[49,66],[70,79],[93,107],[122.4,126]])for(let t=a;t<b;t+=2.4)say(t,'tambur');
  for(const t of starts)say(t-.25,'peluit');
  for(const g of goals)say(g.t+.05,g.team===HOME?'gol':'kecewa');
  say(67.7,'nyaris');say(goals[0].t+3.4,'yel');say(goals[2].t+3.4,'yel');say(goals[2].t+5.8,'yel');
  say(WHISTLE,'usai');say(WHISTLE+1,'gol');
  for(const t of claps)say(t,'tepuk');
  cues.sort((a,b)=>a[0]-b[0]);
}
function crier(site){
  let last=0,i=0;
  return ()=>{
    const t=roundTime(site.elapsed??0);
    // After a jump or a long pause old cues are dropped, not played in a burst.
    if(t<last||t-last>1.5)i=cues.findIndex(c=>c[0]>=t-(t<last&&t<1?t:0));
    last=t;
    if(i<0||i>=cues.length||cues[i][0]>t)return;
    return cues[i++][1];
  };
}
// Noise shaped like thousands of throats: [filter hertz, sharpness, volume].
function roar({ctx,bus,noise,random},level,{attack=.5,length=3.6,bend=1,bands=[[430,.9,.5],[850,1.2,.32],[1700,1.1,.12]]}={}){
  const t=ctx.currentTime+.02;
  for(const [hz,q,volume] of bands){
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=noise;source.loop=true;filter.type='bandpass';filter.Q.value=q;
    filter.frequency.setValueAtTime(hz,t);filter.frequency.linearRampToValueAtTime(hz*bend,t+length);
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume*level,t+attack);
    gain.gain.setTargetAtTime(0,t+length*.55,length*.16);
    source.connect(filter).connect(gain).connect(bus);
    source.start(t,random(0,3));source.stop(t+length*1.5);
  }
}
function thump({note,bus,random},t,level,hz=92){
  note(bus,'sine',t,.34,[hz*1.4,hz,hz*.72],.34*level,random(-.3,.3),0,.02);
  note(bus,'sine',t,.05,[420,210],.06*level,0,0,.02);
}
function clapping({ctx,bus,noise,random},t,level,count,spread){
  for(let i=0;i<count;i++){
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),at=t+random(0,spread);
    source.buffer=noise;filter.type='bandpass';filter.frequency.value=random(1000,1900);filter.Q.value=1.1;
    gain.gain.setValueAtTime(.16*level,at);gain.gain.exponentialRampToValueAtTime(.0008,at+.11);
    source.connect(filter).connect(gain).connect(bus);source.start(at,random(0,3.5));source.stop(at+.12);
  }
}
// Syllables of a chant: many slightly different voices on one rhythm.
function voices({ctx,bus,horn,note,random},t,pattern,level){
  for(let v=0;v<7;v++){
    const base=(v%3===2?290:152)*random(.96,1.05),late=random(0,.05),side=random(-.8,.8);
    for(const [at,length,step] of pattern)note(bus,horn,t+at+late,length,[base*step*.95,base*step*1.03,base*step*.95],.02*level,side,side,.2);
  }
}
const whistle=({ctx,bus,note},t,length,level)=>{
  for(const [hz,v] of [[2820,.05],[2905,.04]]){
    const wobble=[];
    for(let i=0;i<=length*26;i++)wobble.push(hz*(i%2?1.035:.985));
    note(bus,'sine',t,length,wobble,v*level,0,0,.04);
  }
};
export const sounds={
  riuh:(kit,near)=>roar(kit,.17*near,{attack:1.1,length:4.4}),
  sepi:(kit,near)=>roar(kit,.07*near,{attack:1.1,length:4.4,bands:[[380,1,.5],[760,1.2,.25]]}),
  tambur:(kit,near)=>{
    const t=kit.ctx.currentTime+.03;
    for(const [at,v] of [[0,1],[.3,.7],[.6,1],[.9,.6],[1.05,.6],[1.2,1],[1.8,.9],[2.1,.6]])thump(kit,t+at,v*near);
    clapping(kit,t+1.8,.6*near,10,.05);clapping(kit,t+2.1,.6*near,10,.05);
  },
  // "In-do-ne-sia", answered by five strokes and claps.
  yel:(kit,near)=>{
    const t=kit.ctx.currentTime+.03;
    voices(kit,t,[[0,.24,1],[.27,.24,1],[.54,.26,1.19],[.82,.42,1]],1.5*near);
    roar(kit,.13*near,{attack:.1,length:1.2});
    for(const at of [1.3,1.55,1.8,1.95,2.1]){thump(kit,t+at,.9*near,104);clapping(kit,t+at,.55*near,8,.04);}
  },
  gol:(kit,near)=>{
    const t=kit.ctx.currentTime+.02;
    roar(kit,.85*near,{attack:.22,length:6.5,bend:1.18});
    voices(kit,t,[[0,1.9,1.35],[1.9,1.4,1.2]],1.7*near);
    for(let i=0;i<10;i++)thump(kit,t+.5+i*.3,.8*near,86+(i%2)*14);
    clapping(kit,t+.8,.5*near,34,3.6);
    // Air horns of the supporters.
    for(const at of [.7,1.5,2.6])for(const hz of [466,587])kit.note(kit.bus,kit.horn,t+at,.55,[hz*.98,hz,hz*.99],.03*near,-.5,.4);
  },
  kecewa:(kit,near)=>{
    roar(kit,.4*near,{attack:.3,length:3.2,bend:.6});
    voices(kit,kit.ctx.currentTime+.05,[[0,1.3,.98]],.9*near);
  },
  nyaris:(kit,near)=>roar(kit,.5*near,{attack:.35,length:2.8,bend:.72}),
  peluit:(kit,near)=>whistle(kit,kit.ctx.currentTime+.02,.62,near),
  usai:(kit,near)=>{const t=kit.ctx.currentTime+.02;whistle(kit,t,.3,near);whistle(kit,t+.42,.3,near);whistle(kit,t+.85,1.1,near);},
  tepuk:(kit,near)=>{
    const t=kit.ctx.currentTime+.02;
    clapping(kit,t,1.1*near,44,.07);thump(kit,t,1.2*near,74);
    voices(kit,t+.12,[[0,.32,1]],1.3*near);
  }
};
