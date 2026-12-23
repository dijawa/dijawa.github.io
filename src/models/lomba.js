import * as THREE from 'three';
import { G } from '../shaders.js';
import { NOISE } from '../materials/architecture.js';
import {
  CLIP_WALK, CLIP_JOG, CLIP_STAIR_UP, CLIP_SIT, CLIP_DUCK_COVER, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_DINE, UPPER_PHONE,
  UPPER_CARRY_TRAY, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_ELDER, PROFILE_JOGGER, PROFILE_MUSICIAN, PROFILE_PKL,
  PROFILE_RESIDENT, createMesoHumanGeometry, deterministicSeedHash as random
} from './human-rig-bat.js';

// Independence day games on an empty lot between the houses of Kuningan Barat,
// Mampang Prapatan. Local -Z is the lane with the gate and two trees, the
// stage stands between them. The lot was measured on the landmark tiles: nothing
// stands inside `field`, and the paving of the lane around it lies at 1.6 m.
export const place=[-1588.05,6838.55,1.58,77,30,27,40,30,38,'Lapangan kampung Kuningan Barat',
  {road:true,reach:46,far:1600,detail:900,view:[-1582,6839,46,84,39,1],portrait:[-1584,6838,64,98,46,0],start:8.6}];

const pi=Math.PI, {sin,cos,abs,floor,min,max}=Math;
const red=0xd3202e, white=0xfbf7ee, gold=0xf4b52e, wood=0x8a5a33, bamboo=0xc9a75c, dark=0x2a2c31, green=0x2f8f54, blue=0x2467ad, orange=0xef7d2b;
const step=THREE.MathUtils.smoothstep, clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const box=new THREE.BoxGeometry(), drum=new THREE.CylinderGeometry(.5,.5,1,12), ball=new THREE.SphereGeometry(.5,10,7), cone=new THREE.ConeGeometry(.5,1,10);
const wheel=new THREE.TorusGeometry(.5,.045,5,18), bead=new THREE.OctahedronGeometry(.5), roof=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4);

// The next or current anniversary counts from 1945, on the calendar of Jakarta.
export const anniversary=(now=Date.now())=>new Date(now+7*3600e3).getUTCFullYear()-1945;

const field=[[-31.8,32],[-33.2,25.6],[-37.2,6.8],[-38.6,-4],[-36.8,-20],[-34.2,-35],[-25.5,-32.6],[-17,-31.3],[-9.8,-32.4],[-8,-28.4],[0.5,-28.2],[7,-29.6],[15,-31.3],[21,-31.7],[37,-31],[39,-28.3],[38,-14.5],[37.8,-8.7],[39.9,2.9],[32.8,9.6],[36.4,26.4],[35,28],[26,29.6],[19.8,31.6],[14.5,30.2],[3.6,31.6],[-3.4,33.2],[-6.2,29.9],[-12.5,31.2],[-14,28.8],[-26.8,31.6]];

// ------------------------------------------------------------------ schedule
// One round lasts 150 seconds. Every game has its own beat inside it, shifted
// so that somewhere a race starts or a winner jumps every few seconds.
export const ROUND=150, LAPS=50, PULL=75;
const cycle=(t,shift,length)=>((t+shift)%length+length)%length;
const SHIFT={sack:0,clog:32,egg:17,cracker:14,tug:10,pole:9};
export const clocks={
  sack:t=>cycle(t,SHIFT.sack,LAPS),clog:t=>cycle(t,SHIFT.clog,LAPS),egg:t=>cycle(t,SHIFT.egg,LAPS),
  cracker:t=>cycle(t,SHIFT.cracker,LAPS),tug:t=>cycle(t,SHIFT.tug,PULL),pole:t=>cycle(t,SHIFT.pole,ROUND)
};
const lap=(t,name)=>floor((t+SHIFT[name])/(name==='tug'?PULL:LAPS));
// 0 to 1 for a jump of joy that starts at `a` and fades out at `b`.
const glad=(u,a,b)=>step(u,a,a+.4)*(1-step(u,b-1,b));

// Sack race: hops of 1.3 m, one runner trips. Lanes along +X.
export const sack={x:-20,z:14.4,gap:1.45,count:5,hop:1.3,hops:26};
export function sackRun(i,t,out){
  const u=clocks.sack(t),n=lap(t,'sack'),rate=1.62+.26*random(n*11+i,5),faller=floor(random(n,7)*5),trip=(7+floor(6*random(n,8)));
  let h=max(0,(u-1)*rate),fall=0,v=-1;
  if(i===faller){
    const at=1+trip/rate;
    if(u>at){v=(u-at)/2.8;h=v<1?trip:(u-1-2.8)*rate;}
    fall=v<0||v>1?0:step(v,0,.13)-step(v,.7,1);
  }
  h=min(h,sack.hops);
  const f=h-floor(h),a=step(f,.2,.8),done=h>=sack.hops,back=clamp((u-25)/21,0,1);
  const end=sack.hop*sack.hops;
  out.x=sack.x+(u>25?end*(1-back):sack.hop*(floor(h)+a));
  out.y=done?0:.34*sin(pi*clamp((f-.2)/.6,0,1));
  out.fall=fall;out.done=done&&u<25;out.walk=u>25&&u<46?end*back:0;out.up=done?0:abs(f-.5)<.3?1:0;
  // Turn round at both ends.
  out.heading=pi*(step(u,24.2,25)-step(u,46,47));
  // The sack comes off and is carried home under the arm.
  out.off=step(u,23.2,24)-step(u,47.2,48.4);
  out.time=sack.hops/rate+1+(i===faller?2.8:0);
  return out;
}
const run={};
export function winnerOf(name,t){
  const table={sack:[sack.count,sackRun],clog:[clog.count,clogRun],egg:[egg.count,eggRun]}[name];
  let best=0,time=Infinity;
  for(let i=0;i<table[0];i++){table[1](i,t,run);if(run.time<time){time=run.time;best=i;}}
  return {best,time};
}

// Clogs: three on one pair of planks. The feet follow the walking clip, so the
// planks slide exactly while their feet are in the air.
export const clog={x:-19.6,z:6.7,gap:2.15,count:3,cycles:17};
const STRIDE=1.36;
export function clogRun(j,t,out){
  const u=clocks.clog(t),n=lap(t,'clog'),speed=1.42+.22*random(n*7+j,15),faller=floor(random(n,17)*3),trip=(5+floor(5*random(n,18)))*STRIDE,end=clog.cycles*STRIDE;
  let d=max(0,(u-1)*speed),fall=0;
  if(j===faller){
    const at=1+trip/speed;
    if(u>at){const v=u-at;d=v<4.2?trip:(u-1-4.2)*speed;fall=v<4.2?v:0;}
  }
  out.d=min(d,end);out.fall=fall;out.done=d>=end&&u<27;
  const back=clamp((u-27)/18,0,1);
  out.x=clog.x+(u>27?end*(1-back):out.d);out.walk=u>27&&u<45?end*back:0;
  out.heading=pi*(step(u,26.2,27)-step(u,45,46));out.off=step(u,25,26)-step(u,46,47.4);
  out.time=1+end/speed+(j===faller?4.2:0);
  return out;
}
const swing=v=>v*v*v*(10+v*(6*v-15));
// Distance of the left (0) or right (1) plank ahead of the start.
export function plank(d,side){
  const u=d/STRIDE-side*.5,n=floor(u),f=u-n;
  return STRIDE*(n+(f>.5?swing((f-.5)*2):0)+.25+side*.5);
}
const lifted=(d,side)=>{const u=d/STRIDE-side*.5,f=u-floor(u);return f>.5?.1*sin((f-.5)*2*pi):0;};

// Children who carry a marble on a spoon in their mouth. Two of them drop it.
export const egg={x:-22,z:-.4,gap:1.15,count:5,length:18};
export function eggRun(i,t,out){
  const u=clocks.egg(t),n=lap(t,'egg'),speed=1.2+.24*random(n*13+i,25),drop=i===floor(random(n,27)*5)||i===floor(random(n,28)*5),at=1+(4+7*random(n+i,29))/speed;
  let d=max(0,(u-1)*speed),v=0;
  if(drop&&u>at){v=u-at;d=v<3?(at-1)*speed:(u-4)*speed;}
  out.v=v<3?v:0;
  d=min(d,egg.length);
  const back=clamp((u-24)/17,0,1);
  out.done=d>=egg.length&&u<24;out.d=d;out.x=egg.x+(u>24?egg.length*(1-back):d);
  out.walk=u>24&&u<41?egg.length*back:0;out.heading=pi*(step(u,23.2,24)-step(u,41,42));
  out.time=1+egg.length/speed+(drop?3:0);
  return out;
}

// Prawn crackers on strings, eaten without hands.
export const cracker={x:12.4,z:-9.4,gap:1.42,count:6};
const biteTime=(i,n)=>16+7*random(n*17+i,35);
function crackerLeft(i,t){
  const u=clocks.cracker(t),n=lap(t,'cracker');
  // A new one is hung up as the helper walks by.
  if(u>34)return step(u,35.5+i*1.35,36.3+i*1.35);
  return max(0,1-floor(clamp((u-1)/biteTime(i,n),0,1)*7)/7);
}

// Tug of war along X. `pull` moves the rope, the side that wins alternates.
export const tug={x:-14.6,z:-10,team:7,gap:1.02,first:1.5,hold:1.29};
export function pull(t){
  const u=clocks.tug(t),side=lap(t,'tug')%2?1:-1;
  const effort=step(u,3,6)*(1-step(u,30,34));
  return effort*(.62*sin(u*.83+side)+.3*sin(u*2.3))+side*2.5*step(u,30,34.4)*(1-step(u,46,55));
}

// Greasy pole: two attempts slide down, the third one reaches the prizes.
export const pole={x:2.6,z:-10.4,top:8.5,ring:7.75};
const LEVEL=1.41, STACK=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[1,2],[0,3],[0,4]];
const column=[1.2,3.35,5.4];
export const tries=[{at:-3,slip:27,top:7},{at:36,slip:59,top:8},{at:68,slip:0,top:8}];
export const REACH=96, DOWN=109;
// Every member has a track of [time, angle, radius, height, mode].
const GROUND=0, CLIMB=1, HOLD=2, SLIDE=3, DAZED=4, CHEER=5;
function follow(keys,now,out){
  let k=0;
  while(k<keys.length-2&&keys[k+1][0]<=now)k++;
  const a=keys[k],b=keys[k+1]??a,u=clamp((now-a[0])/max(.01,b[0]-a[0]),0,1),mode=a[4],s=step(u,0,1),slide=mode===SLIDE,rise=b[3]-a[3];
  out.angle=lerp(a[1],b[1],s);out.radius=lerp(a[2],b[2],slide?u*u:s);
  // Grease: two steps up, half a step down.
  out.y=max(0,slide?a[3]+rise*u*u:a[3]+rise*clamp(u+.045*sin(u*pi*2*max(1,Math.round(abs(rise)/.8))),0,1));
  out.mode=mode===HOLD&&rise>0?CLIMB:mode;out.u=u;out.climbing=mode===CLIMB&&rise>0;
  out.moving=b[1]!==a[1]&&mode!==SLIDE&&mode!==HOLD;out.now=now;out.slide=slide;
  return out;
}
const tracks=STACK.map(([c,level],i)=>{
  const a=column[c],home=a+(c?level-1:level-2)*.52,wide=2.6+.3*(i%2),keys=[[-20,home,wide,0,GROUND]],here={};
  const go=(...k)=>keys.push(k);
  const high=level*LEVEL+(level===4?.52:0);
  for(const {at,slip,top} of tries){
    const joins=i<=top,begin=at+[0,.3,.6,3,4.4,7.6,9.2,12.6,17.6][i],up=level*1.35+(level===4?1.4:0);
    if(!joins)continue;
    go(begin,home,wide,0,GROUND);
    go(begin+1.7,a,level?.98:.43,0,level?CLIMB:HOLD);
    if(level){
      go(begin+1.7+up,a,.9,high,CLIMB);
      go(begin+2.2+up,a,.43,high,HOLD);
    }
    if(slip){
      // The one at the top loses his grip first and takes the others along.
      const s=slip+(top===8?.12*(4-level):.12*(3-level)),out=1.05+.36*level+.2*c;
      // Members who were still on their way up slide from where they are.
      follow(keys,s,here);
      while(keys.at(-1)[0]>s-.05)keys.pop();
      go(s,here.angle,here.radius,here.y,SLIDE);
      go(s+.5+.3*level,a+(c?level-1:level-2)*.46,out,0,DAZED);
      go(s+3.4+.2*i,a+(c?level-1:level-2)*.46,out,0,GROUND);
      go(s+6.6+.12*i,home,wide,0,GROUND);
    }else{
      const s=DOWN+.45*(4-level);
      go(s,a,level?.5:.43,high,level?SLIDE:HOLD);
      go(s+.6+.42*level,a,1,0,CHEER);
      go(s+3,home,2.2,0,CHEER);
      go(131+i*.3,home,2.2,0,GROUND);
      go(133+i*.3,home,wide,0,GROUND);
    }
  }
  go(200,home,wide,0,GROUND);
  return keys;
});
export function climber(i,t,out){
  const q=clocks.pole(t);
  // The first attempt begins just before the seam of the round.
  return follow(tracks[i],q>ROUND-6?q-ROUND:q,out);
}
export const LIFT={reach:REACH,down:DOWN};

// How loud every corner of the field is, used by the spectators.
const heat={sack:0,clog:0,egg:0,cracker:0,tug:0,pole:0,at:NaN};
const cheers={};
function warm(t){
  if(heat.at===t)return heat;
  heat.at=t;
  for(const name of ['sack','clog','egg']){
    const n=lap(t,name),c=cheers[name]??={n:NaN,time:0,best:0};
    if(c.n!==n){const w=winnerOf(name,t);c.n=n;c.time=w.time;c.best=w.best;}
    const u=clocks[name](t);
    heat[name]=max(.55*step(u,1,2)*(1-step(u,20,23)),glad(u,c.time,c.time+6));
  }
  const n=lap(t,'cracker'),c=cheers.cracker??={n:NaN,time:0,best:0};
  if(c.n!==n){c.n=n;c.time=99;for(let i=0;i<cracker.count;i++){const v=1+biteTime(i,n);if(v<c.time){c.time=v;c.best=i;}}}
  const v=clocks.cracker(t);
  heat.cracker=max(.5*step(v,1,2)*(1-step(v,22,25)),glad(v,c.time,c.time+6));
  const u=clocks.tug(t);
  heat.tug=max(.65*step(u,2,4)*(1-step(u,40,43)),glad(u,33.5,42));
  const q=clocks.pole(t);
  heat.pole=max(.6*(1-step(q,126,130)),glad(q,REACH,124));
  return heat;
}

// --------------------------------------------------------------------- props
// Cloth of the whole field in one mesh: flags, pennants, bunting and balloons.
// The wave grows with the distance from the edge that is tied.
function tailor(){
  const pos=[],color=[],dir=[],wave=[],c=new THREE.Color();
  const vertex=(p,hex,d,amp,phase)=>{pos.push(...p);c.setHex(hex);color.push(c.r,c.g,c.b);dir.push(...d);wave.push(amp,phase);};
  return {
    // A cloth from corner `o` along `u` and `v`; `paint(a,b)` gives its colour.
    sheet(o,u,v,nu,nv,paint,amp,phase,d,shape=(a,b)=>[a,b]){
      const at=(a,b)=>{const [x,y]=shape(a,b);return [0,1,2].map(i=>o[i]+u[i]*x+v[i]*y);};
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
        const hex=paint((i+.5)/nu,(j+.5)/nv);
        for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
          const s=(i+a)/nu,r=(j+b)/nv;
          vertex(at(s,r),hex,d,amp(s,r),phase(s,r));
        }
      }
    },
    triangle(a,b,tip,hex,d,phase){vertex(a,hex,d,0,phase);vertex(b,hex,d,0,phase);vertex(tip,hex,d,.13,phase);},
    // Balloons sway as a whole.
    blob(geo,hex,p,w,h,d,phase){
      const g=geo.index?geo.toNonIndexed():geo,q=g.attributes.position;
      for(let i=0;i<q.count;i++)vertex([p[0]+q.getX(i)*w,p[1]+q.getY(i)*h,p[2]+q.getZ(i)*w],hex,d,.16,phase);
    },
    count:()=>pos.length/9,
    finish(){
      const geo=new THREE.BufferGeometry();
      for(const [name,data,size] of [['position',pos,3],['color',color,3],['aDir',dir,3],['aWave',wave,2]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,size));
      geo.computeVertexNormals();
      const material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,emissive:0xffffff,emissiveIntensity:0});
      material.customProgramCacheKey=()=>'lomba-cloth';
      material.onBeforeCompile=s=>{
        s.uniforms.uTime=G.uTime;s.uniforms.uNight=G.uNight;
        s.vertexShader='attribute vec3 aDir;attribute vec2 aWave;uniform float uTime;varying float vFold;\n'+s.vertexShader.replace('#include <begin_vertex>',
          `#include <begin_vertex>
          float fold=uTime*3.4+aWave.y;
          transformed+=aDir*aWave.x*(sin(fold)+.35*sin(fold*1.7+1.));
          vFold=cos(fold)*min(1.,aWave.x*5.);`);
        s.fragmentShader='uniform float uNight;varying float vFold;\n'+s.fragmentShader.replace('#include <color_fragment>',
          `#include <color_fragment>
          diffuseColor.rgb*=1.+.17*vFold;
          totalEmissiveRadiance+=diffuseColor.rgb*(.05+.42*uNight);`);
      };
      const mesh=new THREE.Mesh(geo,material);
      mesh.name='Kain dan bendera';
      return mesh;
    }
  };
}
const merahPutih=(a,b)=>b<.5?red:white;
// A flag with red above white: `v` points down, the cloth is tied at u = 0.
const hoist=(cloth,x,y,z,w,h,angle,phase,cells=10)=>{
  const c=cos(angle),s=sin(angle);
  cloth.sheet([x,y,z],[w*c,0,-w*s],[0,-h,0],cells,2,merahPutih,a=>.15*w*a,a=>phase-a*5.4,[s,0,c]);
};

// Letters for the whole field on one canvas, one row of 48 pixels each.
const ROWS=['DIRGAHAYU REPUBLIK INDONESIA','HUT RI KE-','PANITIA & HADIAH','ES CAMPUR','START','FINISH','BALON','MERDEKA!'];
function signs(rows){
  const pos=[],uv=[],index=[];
  return {
    add(row,x,y,z,w,h,angle=0){
      const n=pos.length/3,c=cos(angle)*w/2,s=sin(angle)*w/2,[u,v,p]=rows[row];
      pos.push(x-c,y-h/2,z+s,x+c,y-h/2,z-s,x+c,y+h/2,z-s,x-c,y+h/2,z+s);
      uv.push(0,v,p,v,p,u,0,u);index.push(n,n+1,n+2,n,n+2,n+3);
    },
    finish(map){
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(index);geo.computeVertexNormals();
      const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.12}));
      mesh.name='Spanduk';
      return mesh;
    }
  };
}
const SIZE=512, ROW=SIZE/8;
function letters(){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');
  if(!canvas.getContext)return null;
  canvas.width=canvas.height=SIZE;
  const g=canvas.getContext('2d'),paints=['#c5202e','#c5202e','#1f5c9c','#1c8a63','#1f5c9c','#c5202e','#d9862a','#c5202e'];
  g.textAlign='center';g.textBaseline='middle';
  ROWS.forEach((text,i)=>{
    g.fillStyle=paints[i];g.fillRect(0,i*ROW,SIZE,ROW);
    g.fillStyle='#fff8ea';g.font='800 '+(i?46:31)+'px "Segoe UI",system-ui,sans-serif';
    g.fillText(i===1?text+anniversary():text,256,i*ROW+ROW/2+2,488);
  });
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}
const rows=ROWS.map((_,i)=>[1-(i*ROW+1.5)/SIZE,1-((i+1)*ROW-1.5)/SIZE,1]);

// Worn grass, bare earth where people run, and chalk lines, all in the shader:
// the lines cannot flicker against the ground when seen from far away.
function ground(){
  const shape=new THREE.Shape(field.map(([x,z])=>new THREE.Vector2(x,-z)));
  const geo=new THREE.ExtrudeGeometry(shape,{depth:1.7,bevelEnabled:false}).rotateX(-pi/2).translate(0,-1.7,0);
  geo.deleteAttribute('uv');
  const material=new THREE.MeshLambertMaterial();
  const f=n=>'('+n.toFixed(3)+')';
  material.customProgramCacheKey=()=>'lomba-ground';
  material.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 vSoil;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSoil=position;');
    s.fragmentShader='varying vec3 vSoil;\n'+NOISE+`
      float strip(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a;return smoothstep(r,r*.35,length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)));}
      float line(float v,float at,float aa){return 1.-smoothstep(.05,.05+aa,abs(v-at));}
      float lanes(vec2 p,float x0,float x1,float z0,float gap,float n,float aa){
        float inX=step(x0,p.x)*step(p.x,x1),v=(p.y-z0)/gap,k=clamp(floor(v+.5),0.,n);
        float along=(1.-smoothstep(.045,.045+aa,abs(v-k)*gap))*inX;
        float across=max(line(p.x,x0,aa),line(p.x,x1,aa))*step(z0,p.y)*step(p.y,z0+gap*n);
        return max(along,across);
      }
      `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 p=vSoil.xz;
      float n=vnoise(p*.23)*.6+vnoise(p*.9)*.3+vnoise(p*3.1)*.1,fine=vnoise(p*7.);
      float worn=max(strip(p,vec2(${f(pole.x)},${f(pole.z)}),vec2(${f(pole.x)},${f(pole.z+.1)}),6.5),strip(p,vec2(-23.,${f(tug.z)}),vec2(-6.,${f(tug.z)}),3.));
      worn=max(worn,max(strip(p,vec2(-21.,17.3),vec2(16.,17.3),4.8),strip(p,vec2(-21.,9.),vec2(6.,9.),4.2)));
      worn=max(worn,max(strip(p,vec2(-20.,-30.),vec2(-24.,-13.),3.),strip(p,vec2(-22.,1.9),vec2(-3.,1.9),3.4)));
      worn=max(worn,strip(p,vec2(6.,-17.5),vec2(24.,-6.),3.4)*.85);
      float earth=smoothstep(.34,.66,worn*.62+n*.55);
      vec3 grass=mix(vec3(.16,.225,.08),vec3(.30,.35,.14),n)*(.86+.26*fine);
      vec3 soil=mix(vec3(.42,.27,.15),vec3(.60,.43,.27),n)*(.93+.12*fine);
      vec3 tone=mix(grass,soil,earth);
      float aa=max(fwidth(p.x),fwidth(p.y))+.02,chalk=.9*smoothstep(.12,.4,n+.15);
      float mark=lanes(p,${f(sack.x-.45)},${f(sack.x+sack.hop*(sack.hops-1))},${f(sack.z-sack.gap/2)},${f(sack.gap)},5.,aa);
      mark=max(mark,lanes(p,${f(clog.x-.5)},${f(clog.x+(clog.cycles-.6)*STRIDE)},${f(clog.z-clog.gap/2)},${f(clog.gap)},3.,aa));
      mark=max(mark,lanes(p,${f(egg.x-.35)},${f(egg.x+egg.length-.3)},${f(egg.z-egg.gap/2)},${f(egg.gap)},5.,aa));
      float ringAt=length(p-vec2(${f(pole.x)},${f(pole.z)}));
      mark=max(mark,line(ringAt,4.1,aa));
      mark=max(mark,line(p.x,${f(tug.x)},aa)*step(abs(p.y-${f(tug.z)}),1.5));
      tone=mix(tone,vec3(.95,.93,.88),mark*chalk);
      if(vSoil.y<-.03)tone=vec3(.36,.24,.15);
      diffuseColor.rgb=tone;`);
  };
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Tanah lapang';mesh.receiveShadow=true;
  return mesh;
}

function bicycle(k,x,y,z,color){
  for(const u of [-.52,.52])k.shape(wheel,dark,x+u,y,z,.66,.66,.66);
  const b=(a,c,r=.026,hex=color)=>k.beam(hex,[x+a[0],y+a[1],z],[x+c[0],y+c[1],z],r);
  b([-.52,0],[-.08,-.02]);b([-.08,-.02],[.36,.44]);b([-.2,.42],[.36,.44]);b([-.08,-.02],[-.22,.5]);b([-.52,0],[-.2,.42]);b([.52,0],[.34,.58]);
  k.beam(dark,[x+.34,y+.58,z-.25],[x+.34,y+.58,z+.25],.026);k.box(dark,x-.23,y+.55,z,.26,.07,.13);
}
function bucket(k,x,y,z,color,size=1){
  k.shape(new THREE.CylinderGeometry(.5,.36,1,10),color,x,y,z,.42*size,.4*size,.42*size);
  k.shape(drum,white,x,y+.2*size,z,.45*size,.03,.45*size);
}
const gift=(k,x,y,z,w,h,d,color)=>{k.box(color,x,y,z,w,h,d);k.box(gold,x,y,z,w*1.02,h*1.02,.07);k.box(gold,x,y,z,.07,h*1.02,d*1.02);};

function stage(k,cloth,sign){
  const x=10.6,z=-22;
  k.box(0x7d5130,x,.45,z,11,.9,4.8);k.box(0xb88455,x,.93,z,11.1,.08,4.9);
  k.box(0x8f1822,x,.45,z+2.44,10.8,.8,.04);
  for(let i=0;i<11;i++)cloth.triangle([x-5.4+i*.98,.86,z+2.5],[x-4.42+i*.98,.86,z+2.5],[x-4.91+i*.98,.3,z+2.52],i%2?red:white,[0,0,1],i);
  for(let i=0;i<3;i++)k.box(0x9c6a3f,x+6.1-i*.32,.18+.27*(2-i),z+1.2,.34,.12,1.6);
  for(const s of [-1,1])for(const v of [-1,1])k.box(bamboo,x+s*5.35,2.75,z+v*2.25,.15,5.5,.15);
  // A tarpaulin roof with a red front.
  k.shape(new THREE.CylinderGeometry(.5,.5,1,3,1).rotateZ(pi/2).rotateX(-pi/2),0xe9e2d2,x,5.72,z,11.4,.9,5.9);
  k.box(0x741019,x,3,z-2.3,10.9,4.2,.1);
  for(let i=0;i<9;i++)k.box(i%2?0xc92330:0xe9e3d6,x-4.9+i*1.225,3,z-2.22,.62,4.1,.05);
  k.box(0xb71a27,x,3.25,z-2.17,8.2,2.5,.06);k.box(gold,x,3.25,z-2.19,8.4,2.7,.04);
  sign.add(7,x,3.1,z-2.12,7.2,1.2);
  k.box(0x8f1822,x,5.08,z+2.4,11,1.12,.08);
  sign.add(0,x,5.08,z+2.46,10.7,1);sign.add(0,x,5.08,z-2.4,10.7,1,pi);
  // The number of the anniversary stands on top, where the roof cannot hide it.
  k.box(gold,x,6.32,z+2.38,6.3,1.42,.08);k.box(0xb71a27,x,6.32,z+2.42,6.1,1.24,.06);sign.add(1,x,6.32,z+2.47,5.9,1.1);
  for(const s of [-1,1]){
    // Loudspeakers and a horn on the post, and a balloon arch at the corners.
    for(let j=0;j<2;j++){k.box(dark,x+s*4.75,1.45+j*.98,z+1.7,.95,.94,.75);k.shape(ball,0x565b63,x+s*4.75,1.45+j*.98,z+2.08,.68,.68,.16);}
    k.shape(cone.clone().rotateX(-pi/2),0xd8dcdd,x+s*5.35,6.35,z+2.5,.62,.62,.8);k.shape(ball,dark,x+s*5.35,6.35,z+2.88,.44,.44,.08);k.beam(dark,[x+s*5.35,5.4,z+2.25],[x+s*5.35,6.4,z+2.25],.04);
    for(let j=0;j<11;j++)cloth.blob(bead2,[red,white,gold][j%3],[x+s*(5.75+.22*(j%2)),1+j*.44,z+2.7],.52,.56,[1,0,0],j);
  }
  k.beam(dark,[x-1.2,.97,z+1.2],[x-1.2,2.1,z+1.2],.025);k.shape(ball,dark,x-1.2,2.15,z+1.2,.12,.14,.12);
}
const bead2=new THREE.IcosahedronGeometry(.5,1);

function flagpole(k,cloth){
  const x=3.2,z=-21.6;
  k.box(0xe7dfcf,x,.2,z,2.2,.4,2.2);k.box(red,x,.45,z,1.5,.14,1.5);
  k.shape(drum,0xf4f1ea,x,5.6,z,.13,10.2,.13);k.shape(ball,gold,x,10.8,z,.28,.28,.28);
  hoist(cloth,x+.08,10.5,z,2.7,1.8,.12,0,16);
}

export const gateway=[-20,-26];
function gate(k,cloth,sign){
  const [x,z]=gateway;
  for(const s of [-1,1]){
    const u=x+s*3.1;
    k.box(0xd9cfba,u,.25,z,1.35,.5,1.35);
    for(let i=0;i<6;i++)k.box(i%2?white:red,u,.85+i*.72,z,.95,.74,.95);
    k.shape(roof,gold,u,5.35,z,1.5,.9,1.5);k.shape(ball,red,u,5.95,z,.34,.34,.34);
    hoist(cloth,u+s*.5,4.7,z+.3,1.5,1,s>0?-.5:pi+.5,s,8);
  }
  k.box(0xb71a27,x,4.35,z,5.3,1.15,.5);k.box(gold,x,4.98,z,5.5,.12,.6);k.box(gold,x,3.75,z,5.5,.12,.6);
  k.shape(roof,red,x,5.5,z,4.4,.95,1.1);
  sign.add(0,x,4.37,z+.27,5.1,.95);sign.add(0,x,4.37,z-.27,5.1,.95,pi);
}

function polePrizes(k){
  const {x,z,top,ring}=pole;
  k.shape(new THREE.CylinderGeometry(.42,.5,1,14),0x6f4322,x,top/2,z,.27,top,.27);
  // Streaks of grease catch the light.
  for(let i=0;i<5;i++)k.beam(0xc7a06c,[x+.125*cos(i*1.3),1+i*.8,z+.125*sin(i*1.3)],[x+.12*cos(i*1.3),3.4+i*.9,z+.12*sin(i*1.3)],.012);
  k.shape(wheel.clone().rotateX(pi/2),bamboo,x,ring,z,2.3,2.3,2.3);k.shape(wheel.clone().rotateX(pi/2),red,x,ring+.06,z,2.36,1.4,2.36);
  for(let i=0;i<4;i++){const a=.35+i*pi/2;k.beam(bamboo,[x,ring+.35,z],[x+1.15*cos(a),ring,z+1.15*sin(a)],.028);}
  // What stays on the ring: a kettle, a ball, boxes, cloths and a pan.
  for(let i=0;i<11;i++){
    const a=2.05+i*.41,u=x+1.17*cos(a),v=z+1.17*sin(a),drop=.4+.13*(i%3);
    k.beam(dark,[u,ring,v],[u,ring-drop,v],.012);
    const y=ring-drop-.16;
    if(i%4===0)gift(k,u,y,v,.36,.3,.3,[blue,green,0x8a3fa0][i%3]);
    else if(i%4===1)k.box([orange,0x1f9c93,0xd64b84][i%3],u,y-.12,v,.3,.55,.05);
    else if(i%4===2){k.shape(drum,0xc3c9cd,u,y,v,.38,.2,.38);k.shape(ball,0xc3c9cd,u,y+.1,v,.3,.2,.3);}
    else k.shape(ball,[white,gold][i%2],u,y,v,.36,.36,.36);
  }
  // Sand bags and a low rope of tyres soften the slide.
  for(let i=0;i<12;i++)k.shape(ball,i%2?0xd0b27a:0xbf9f66,x+.66*cos(i*pi/6),.1,z+.66*sin(i*pi/6),.42,.24,.3,-i*pi/6);
}

function stalls(k,cloth,sign){
  // Committee table with the prizes beside the stage.
  const tx=25.6,tz=-8.6;
  for(const s of [-1,1])for(const v of [-1,1])k.box(bamboo,tx+s*2.6,1.35,tz+v*1.5,.09,2.7,.09);
  k.shape(roof,blue,tx,3.15,tz,5.9,.95,3.7);k.box(white,tx,2.62,tz+1.78,5.6,.4,.05);sign.add(2,tx,2.62,tz+1.82,3.6,.4);
  k.box(0xece4d2,tx,.42,tz+.95,5,.84,.95);k.box(red,tx,.72,tz+1.44,5,.26,.03);
  for(let i=0;i<5;i++)gift(k,tx-2.05+i*.72,1.06,tz+.95,.52,.42+.12*(i%2),.5,[red,blue,green,0xd64b84,0x7b48a8][i]);
  for(let i=0;i<3;i++){const u=tx+1.55+i*.36,h=[.4,.55,.32][i];k.box(dark,u,.89,tz+1.1,.17,.1,.17);k.shape(cone.clone().rotateX(pi),gold,u,.94+h/2,tz+1.1,.27,h,.27);}
  gift(k,tx-1.8,.4,tz-.75,1,.8,.8,orange);gift(k,tx-.55,.3,tz-.85,.8,.6,.7,blue);gift(k,tx-1.7,1.02,tz-.75,.7,.44,.6,green);
  for(const u of [.6,1.1,1.6])bucket(k,tx+u,.22,tz-.8,[red,blue,gold][Math.round((u-.6)*2)]);
  bicycle(k,tx-1.2,.4,tz+2.4,green);

  // Bicycles of the visitors in the shade of the tree.
  for(let i=0;i<5;i++)bicycle(k,-9.6+i*1.5,.4,-19.2-.25*(i%2),[blue,red,dark,green,orange][i]);

  // The ice cart under its umbrella, and the balloon seller.
  const ix=24.6,iz=1.4;
  k.box(0x1f8a63,ix,.86,iz,2.1,.78,1.05);k.box(white,ix,1.29,iz,2.2,.08,1.15);k.box(white,ix,.86,iz-.54,1.8,.5,.03);sign.add(3,ix,.86,iz+.545,1.7,.4);sign.add(3,ix,.86,iz-.56,1.7,.4,pi);
  for(const s of [-1,1])k.shape(wheel,dark,ix-.55,.38,iz+s*.52,.76,.76,.9);
  k.beam(dark,[ix+.95,.5,iz+.4],[ix+.95,0,iz+.4],.04);k.beam(dark,[ix+.95,.5,iz-.4],[ix+.95,0,iz-.4],.04);
  k.box(0xbfe3ee,ix-.55,1.62,iz,.85,.56,.8);
  for(let i=0;i<4;i++)k.shape(drum,[0xe8455a,0x53b36a,0xf3a51d,0xf7efe2][i],ix+.2+.22*i,1.5,iz+.2,.18,.36,.18);
  for(let i=0;i<4;i++)k.shape(drum,white,ix+.2+.22*i,1.39,iz-.28,.17,.12,.17);
  k.beam(white,[ix+.05,1.3,iz],[ix+.05,2.9,iz],.035);
  for(let i=0;i<8;i++){const g=new THREE.ConeGeometry(1.5,.6,2,1,true,i*pi/4,pi/4);k.shape(g,i%2?white:red,ix+.05,2.95,iz,1,1,1);}
  const bx=24.4,bz=14.6;
  k.beam(wood,[bx,0,bz],[bx,2.5,bz],.035);k.box(wood,bx,.5,bz-.35,.9,1,.55);
  for(let i=0;i<19;i++){
    const a=i*2.4,r=.18+.24*Math.sqrt(i),y=3.35+.23*(i%5)-.05*r+.1*random(i,3),p=[bx+r*cos(a),y,bz+r*sin(a)];
    cloth.blob(bead2,[red,white,gold,0x3f9ade,0x58b368,0xef6aa8][i%6],p,.55,.66,[cos(a),0,sin(a)],i*.35);
    k.beam(white,[p[0],y-.32,p[2]],[bx,2.4,bz],.008);
  }
  // Mats with a rice cone in the middle, below a sun sail.
  const mx=14.6,mz=3.9;
  k.box(0xc2503c,mx-2,.03,mz,3.9,.06,4.6);k.box(0x3f8a6d,mx+2,.03,mz,3.9,.06,4.6);
  for(const s of [-1,1])for(let i=-1;i<=1;i++)k.box(s<0?0xe9c06a:0xe6e0bf,mx+s*2+i*1.1,.065,mz,.2,.012,4.5);
  k.shape(drum,0x3f7d3a,mx,.12,mz,2.1,.08,2.1);k.shape(new THREE.ConeGeometry(.5,1,18),0xf6c62f,mx,.72,mz,.92,1.15,.92);k.shape(cone,0x4b8a3c,mx,1.28,mz,.2,.22,.2);
  for(let i=0;i<14;i++){const a=i*pi/7;k.shape(ball,[0xb8482a,0x6f9b3a,white,0xd98b2b,0x8a3a22][i%5],mx+.78*cos(a),.22,mz+.78*sin(a),.3,.17,.3);}
  for(let i=0;i<6;i++){const a=.5+i*pi/3;k.shape(drum,white,mx+1.65*cos(a),.1,mz+1.65*sin(a),.36,.05,.36);k.shape(ball,0xf2d98d,mx+1.65*cos(a),.14,mz+1.65*sin(a),.24,.1,.24);}
  for(const s of [-1,1])for(const v of [-1,1])k.beam(bamboo,[mx+s*4,0,mz+v*2.7],[mx+s*4,3+.25*v,mz+v*2.7],.06);
}

function crackerFrame(k){
  const {x,z,gap,count}=cracker,a=x-.95,b=x+(count-1)*gap+.95;
  for(const u of [a,b]){k.beam(bamboo,[u,0,z-.7],[u,2.95,z+.42],.055);k.beam(bamboo,[u,0,z+1.4],[u,2.95,z+.42],.055);}
  k.beam(bamboo,[a-.3,2.86,z+.42],[b+.3,2.86,z+.42],.06);
}

function strings(k,cloth){
  const posts=[[-28.6,-25.4],[-29.4,-13],[-29.4,-1],[-29.4,12],[-28.4,25.8],[28,25.8],[29.2,17],[29.2,5],[29.2,-6.5],[20.2,-22.6],[-13.6,-26.6]];
  const high=6.7,tones=[red,white,red,white,gold,white,red,white,0x2f9e5b,white];
  for(const [x,z] of posts)k.beam(bamboo,[x,0,z],[x,high+.15,z],.055);
  const line=(a,b,sag,lamps=false)=>{
    const length=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(length/.62),at=u=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-sag*sin(u*pi),lerp(a[2],b[2],u)];
    const d=[-(b[2]-a[2])/length,0,(b[0]-a[0])/length];
    for(let i=0;i<8;i++)k.beam(0xe7e0d0,at(i/8),at((i+1)/8),.012);
    for(let i=0;i<n;i++){
      const p=at((i+.1)/n),q=at((i+.9)/n);
      cloth.triangle(p,q,[(p[0]+q[0])/2,(p[1]+q[1])/2-.62,(p[2]+q[2])/2],tones[(i+floor(length))%tones.length],d,i*.9);
      if(lamps&&i%3===1)k.m.shape(bead,i%2?0xffdf9a:0xffc06a,p[0],p[1]-.1,p[2],.15,.2,.15,0,false,true);
    }
  };
  const up=([x,z])=>[x,high,z];
  for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8]])line(up(posts[i]),up(posts[j]),.85,i%2===0);
  // From the roof of the stage to the sides, and over the tracks.
  const left=[5.25,5.9,-20],right=[15.95,5.9,-20];
  line(left,up(posts[1]),1.1,true);line(right,up(posts[8]),.9,true);line(right,up(posts[9]),.2);
  line(up(posts[2]),up(posts[7]),1.5,true);line(up(posts[3]),up(posts[6]),1.6,true);
  // Tall bent pennants along the back, the lane and the houses.
  const tone=[[red,white],[0xf2c230,red],[red,white],[0x2f9e5b,gold],[red,white],[0x2f74c0,white]];
  const tall=(x,z,angle,i)=>{
    const c=cos(angle),s=sin(angle),[a,b]=tone[i%6];
    let last=[x,0,z];
    for(let j=1;j<=7;j++){const v=j/7,bend=1.15*v**4,p=[x+bend*c,7.6*v-.5*v**6,z-bend*s];k.beam(bamboo,last,p,.05-.03*v);last=p;}
    const edge=v=>1.15*v**4;
    cloth.sheet([x+.05*c,0,z-.05*s],[c,0,-s],[0,1,0],3,14,(u,v)=>floor(v*7)%2?b:a,(u,v)=>.2*u*(1-.4*v),(u,v)=>i*1.3+v*5-u*2,[s,0,c],
      (u,v)=>{const h=.24+.72*v,rise=7.6*h-.5*h**6;return [edge(h)+u*(.98-.5*v),rise];});
  };
  [[-27.4,-26.4],[-24.7,-26.4],[-14.6,-26.4],[-12.2,-26],[17.4,-24.4],[19.2,-23.2]].forEach(([x,z],i)=>tall(x,z,0,i));
  [-19.6,-7,6,18.6].forEach((z,i)=>tall(-29.2,z,.25,i+1));
  [-10.6,-1.4,8,20.6].forEach((z,i)=>tall(28.2,z,.35,i+3));
}

// The things people hold on to. Their matrices follow the people in `live`.
const instanced=(geo,material,count,name)=>{
  const mesh=new THREE.InstancedMesh(geo,material,count);
  mesh.name=name;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return mesh;
};
const vivid=color=>new THREE.MeshLambertMaterial({color});
function merge(parts){
  const pos=[],color=[],index=[],c=new THREE.Color();
  for(const [geo,hex] of parts){
    const n=pos.length/3,p=geo.attributes.position;
    c.setHex(hex);
    for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));color.push(c.r,c.g,c.b);}
    if(geo.index)for(const j of geo.index.array)index.push(n+j);else for(let i=0;i<p.count;i++)index.push(n+i);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

// Small paper shreds and dust. Everything about a piece follows from the age of
// its burst, so the shader needs four numbers per place and no buffers.
const BURSTS=6;
function confetti(){
  const each=110,count=BURSTS*each,pos=[],seed=[],burst=[],color=[],c=new THREE.Color(),index=[];
  for(let i=0;i<count;i++){
    c.setHex([red,white,gold,red,white,0x3f9ade,0x58b368][i%7]);
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){pos.push(x*.09,y*.06,0);seed.push(random(i,41),random(i,42),random(i,43));burst.push(floor(i/each));color.push(c.r,c.g,c.b);}
    index.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);
  }
  const geo=new THREE.BufferGeometry();
  for(const [name,data,size] of [['position',pos,3],['aSeed',seed,3],['aBurst',burst,1],['color',color,3]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,size));
  geo.setIndex(index);
  const uBurst={value:Array.from({length:BURSTS},()=>new THREE.Vector4(0,0,0,-1))};
  const material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  material.customProgramCacheKey=()=>'lomba-confetti';
  material.onBeforeCompile=s=>{
    s.uniforms.uBurst=uBurst;s.uniforms.uNight=G.uNight;
    s.vertexShader=`uniform vec4 uBurst[${BURSTS}];attribute vec3 aSeed;attribute float aBurst;\n`+s.vertexShader.replace('#include <begin_vertex>',`
      vec4 b=uBurst[int(aBurst+.5)];
      float age=b.w-aSeed.z*.9,on=step(0.,age)*step(age,5.);
      float spin=age*(5.+6.*aSeed.x)+aSeed.y*6.;
      vec3 q=position*on;
      q=vec3(q.x*cos(spin),q.y,q.x*sin(spin));q=vec3(q.x,q.y*cos(spin*.7)-q.z*sin(spin*.7),q.y*sin(spin*.7)+q.z*cos(spin*.7));
      float a=aSeed.x*6.2832,r=(.6+2.3*aSeed.y)*(1.-exp(-1.7*max(age,0.)));
      float rise=(2.2+2.6*aSeed.z)*(1.-exp(-2.6*max(age,0.)))-.95*max(age,0.);
      vec3 transformed=b.xyz+vec3(r*cos(a)+.25*sin(spin*.5),max(rise,.05-b.y),r*sin(a))+q*smoothstep(5.,4.2,age);`);
    s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=1.-.5*uNight;');
  };
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Konfeti';mesh.frustumCulled=false;
  return {mesh,uBurst};
}
const PUFFS=40;
function dust(){
  const geo=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(new Float32Array(PUFFS*3),3),look=new THREE.BufferAttribute(new Float32Array(PUFFS*2),2);
  geo.setAttribute('position',pos);geo.setAttribute('aLook',look);
  const material=new THREE.PointsMaterial({color:0xcdb08a,size:1,transparent:true,depthWrite:false});
  material.customProgramCacheKey=()=>'lomba-dust';
  material.onBeforeCompile=s=>{
    s.uniforms.uNight=G.uNight;
    // The size in metres needs the focal length, which three.js leaves out.
    s.vertexShader='attribute vec2 aLook;varying float vFade;\n'+s.vertexShader.replace('gl_PointSize = size;','gl_PointSize = aLook.x*projectionMatrix[1][1];vFade=aLook.y;');
    s.fragmentShader='uniform float uNight;varying float vFade;\n'+s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\nfloat rim=length(gl_PointCoord-.5)*2.;diffuseColor.a=vFade*(1.-smoothstep(.1,1.,rim));diffuseColor.rgb*=1.-.7*uNight;');
  };
  const mesh=new THREE.Points(geo,material);
  mesh.name='Debu';mesh.frustumCulled=false;mesh.renderOrder=3;
  return {mesh,pos,look};
}
// Lamplight on the ground in the evening.
function pools(){
  const geo=new THREE.PlaneGeometry(58,53,40,40).rotateX(-pi/2),p=geo.attributes.position,c=[],color=new THREE.Color();
  const spots=[[10.6,-17.5,8,1],[pole.x,pole.z,7,.95],[tug.x,tug.z,8,.6],[17,-8,6,.6],[14.6,3.9,5,.7],[-10,2,9,.55],[-8,9,10,.6],[-2,17,13,.65],[24.6,2,4,.8],[-20,-23,5,.7],[25.6,-7,4,.8]];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i);
    let v=.12;
    for(const [a,b,r,s] of spots)v+=s*Math.exp(-((x-a)**2+(z-b)**2)/(r*r)*1.5);
    const edge=max(0,1-(x/29)**6)*max(0,1-(z/26.5)**6);
    color.setHex(0xffbf74).multiplyScalar(.36*min(1.2,v)*edge);c.push(color.r,color.g,color.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  mesh.name='Cahaya lampu';mesh.position.y=.05;
  return mesh;
}

// -------------------------------------------------------------------- people
const cast=new WeakMap();
const face=(dx,dz)=>Math.atan2(-dz,dx);
// Same height and width, so that hands and feet meet what they hold.
const plain=p=>{
  // Nobody competes with a rucksack on.
  p.look.traitWord&=~(1<<17);
  p.scale=1;p.look.scaleX=p.look.scaleZ=1;p.phase=0;return p;};
export function draw(k,add,site){
  // Everything on the field stands in the light of its own lamps.
  k={...k,box:(color,x,y,z,w,h,d)=>k.m.shape(box,color,x,y,z,w,h,d,0,false,8),shape:(geo,color,x,y,z,w,h,d,angle=0)=>k.m.shape(geo,color,x,y,z,w,h,d,angle,false,8)};
  const now=()=>site.elapsed??0,crew={sack:[],clog:[],egg:[],cracker:[],tug:[],pole:[],posed:[]};
  cast.set(site,crew);
  const cloth=tailor(),sign=signs(rows);
  stage(k,cloth,sign);flagpole(k,cloth);gate(k,cloth,sign);polePrizes(k);stalls(k,cloth,sign);crackerFrame(k);strings(k,cloth);
  // Start and finish boards beside the tracks.
  const board=(row,x,z)=>{for(const s of [-1,1])k.beam(bamboo,[x+s*.85,0,z],[x+s*.85,1.5,z],.04);k.box(dark,x,1.25,z,1.75,.56,.05);sign.add(row,x,1.25,z+.035,1.7,.5);sign.add(row,x,1.25,z-.035,1.7,.5,pi);};
  board(4,sack.x-1.4,12.95);board(5,sack.x+sack.hop*25+.6,12.95);board(5,clog.x+clog.cycles*STRIDE+.6,5.1);
  const act=(p,name)=>{crew[name].push(p);return p;};
  // `pose` bends or tips the whole body, see `live`.
  const posed=p=>{p.tilt=0;p.toward=0;p.pose=-1;p.phi=0;crew.posed.push(p);return p;};
  const teams=[red,0xf2efe6,blue,gold,green],o={};

  for(let i=0;i<sack.count;i++){
    const z=sack.z+i*sack.gap;
    const p=plain(posed(act(add(sack.x,z,0,UPPER_CARRY_TRAY,(q,_)=>{
      const t=now();sackRun(i,t,o);warm(t);
      const best=cheers.sack.best===i&&o.done;
      q.x=o.x;q.y=o.y+(best?.3*abs(sin(t*6.5)):0);q.heading=o.heading;q.tilt=-1.42*o.fall-.13*o.up;q.off=o.off;q.fallen=o.fall;
      q.distance=o.walk?100*STRIDE+o.walk:0;q.gesture=best?UPPER_HAIL_WAVE:UPPER_CARRY_TRAY;q.weight=1;
      if(o.fall)q.y+=.16*o.fall;
    },false,i%2?PROFILE_JOGGER:PROFILE_RESIDENT),'sack')));
    p.tint=teams[i];
  }
  for(let j=0;j<clog.count;j++)for(let m=0;m<3;m++){
    const z=clog.z+j*clog.gap;
    const p=plain(posed(act(add(clog.x,z,0,UPPER_CARRY_TRAY,q=>{
      const t=now();clogRun(j,t,o);warm(t);
      const best=cheers.clog.best===j&&o.done,back=o.walk>0||o.off>.5;
      q.team=j;q.run=o.d;q.off=o.off;
      q.x=o.x+(1-m)*.74;q.z=z+(m-1)*.42*o.off;q.heading=o.heading;q.clip=CLIP_WALK;
      q.distance=back?100*STRIDE+o.walk:o.d>0&&!o.done?100*STRIDE+o.d:0;
      // Down they go one after the other, each to another side.
      const v=o.fall?step(o.fall,.12*m,.12*m+.45)-step(o.fall,3,3.8):0;
      q.tilt=-1.4*v;q.toward=[0,1.5,-1.35][m]*(j%2?1:-1);q.z+=v*[0,-.25,.25][m];q.x+=v*[.3,0,-.2][m];
      q.y=.075*(1-o.off)+.1*v+(best?.26*abs(sin(t*6+m)):0);
      q.gesture=best?UPPER_HAIL_WAVE:UPPER_CARRY_TRAY;q.weight=v>.1?.2:1;
      q.lean=o.d>0&&!o.done&&!back?.07*sin(o.d/STRIDE*2*pi):0;
    },false,PROFILE_RESIDENT),'clog')));
    p.tint=[0xe23a3a,0x2f7fd0,0xf0b22e][j];
  }
  for(let i=0;i<egg.count;i++){
    const z=egg.z+i*egg.gap;
    const p=posed(act(add(egg.x,z,0,0,q=>{
      const t=now();eggRun(i,t,o);warm(t);
      const best=cheers.egg.best===i&&o.done;
      q.x=o.x;q.heading=o.heading;q.drop=o.v;q.run=o.d;q.carry=!o.walk&&clocks.egg(t)<23.5||clocks.egg(t)>43;
      q.y=best?.24*abs(sin(t*7)):0;
      q.distance=o.walk?100+o.walk:o.d&&!o.done?100+o.d:0;
      // Squat to pick the marble up.
      q.pose=o.v>.55&&o.v<2.5?CLIP_DUCK_COVER:-1;q.phi=.2;
      q.gesture=best?UPPER_HAIL_WAVE:q.pose>=0?UPPER_CARRY_TRAY:0;q.weight=1;
      q.lean=o.d&&!o.done?.06*sin(t*3+i):0;
    },false,PROFILE_CHILD),'egg'));
    p.tint=[red,0xf4f0e6,gold,0x3f9ade,green][i];p.phase=0;
  }
  for(let i=0;i<cracker.count;i++){
    const x=cracker.x+i*cracker.gap;
    const p=plain(posed(act(add(x,cracker.z,-pi/2,0,q=>{
      const t=now(),u=clocks.cracker(t),n=lap(t,'cracker');warm(t);
      const left=crackerLeft(i,t),eats=u>1&&u<27&&left>0,best=cheers.cracker.best===i&&u>cheers.cracker.time&&u<30;
      // Chase the cracker with the mouth, hands behind the back.
      q.sway=.3*sin(t*2.1+i*1.9)+.12*sin(t*3.7+i);
      q.lean=eats?.3*sin(t*2.1+i*1.9-.5):.04*sin(t+i);q.tilt=eats?-.09-.07*sin(t*4.3+i*2):0;
      q.y=best?.28*abs(sin(t*6.5)):eats?.09*max(0,sin(t*4.3+i*2)):0;
      q.gesture=best?UPPER_HAIL_WAVE:u>27&&u<33?UPPER_CHAT:0;q.weight=1;q.left=left;
      q.size=1;
    },false,i%3===1?PROFILE_CHILD:PROFILE_RESIDENT),'cracker')));
    p.tint=[red,gold,0x2f9e5b,0xf4f0e6,0x3f7fd0,0xe06a9c][i];
  }
  // The helper who hangs new crackers on the strings.
  add(cracker.x-1.6,cracker.z-.75,0,UPPER_WORK_GUARD,q=>{
    const u=clocks.cracker(now()),go=clamp((u-35)/8.4,0,1),back=clamp((u-46)/4+0,0,1)+clamp(u/3,0,1)*(u<4?1:0);
    const a=cracker.x-1.6,b=cracker.x+cracker.count*cracker.gap;
    q.x=u>34?lerp(a,b,go):b+(a-b)*clamp((u-1)/8,0,1);
    q.heading=u<34&&u<9.5?pi:u<34?-pi/2:0;q.distance=(u>35&&u<43.4)||(u>1&&u<9)?100+(u>34?go:clamp((u-1)/8,0,1))*(b-a):0;
    q.gesture=u>34&&u<44?UPPER_HAIL_WAVE:UPPER_WORK_GUARD;q.weight=.8;
  }).tint=blue;

  for(const s of [-1,1])for(let m=0;m<tug.team;m++){
    const p=plain(posed(act(add(tug.x+s*3,tug.z,s<0?0:pi,UPPER_CARRY_TRAY,q=>{
      const t=now(),u=clocks.tug(t),d=pull(t),won=(lap(t,'tug')%2?1:-1)===s,grip=step(u,1.5,3)*(1-step(u,34.4,35));
      const base=tug.x+s*(tug.first+m*tug.gap),beat=sin(t*3.3+(s>0?.9:0)+m*.12);
      q.x=base+d;q.z=tug.z+.2*(m%2?1:-1)*(1+.8*step(u,36,39)*(1-step(u,54,58)));q.heading=s<0?0:pi;
      // Everybody hangs in the rope, then the losers are dragged onto their faces.
      const win=step(u,34.1,34.6)*(1-step(u,36.6+.25*m,37.8+.25*m));
      q.tilt=grip*(.44+.1*beat)+(won?.95*win:-1.75*win);
      q.y=win>.02?(won?.2:.15)*win:0;
      if(won&&u>39&&u<45)q.y=.26*abs(sin(t*6+m));
      q.gesture=won&&u>38.8&&u<45?UPPER_HAIL_WAVE:!won&&u>36&&u<46?UPPER_CHAT:UPPER_CARRY_TRAY;
      q.weight=grip>.05||q.gesture!==UPPER_CARRY_TRAY?1:.25;
      // Braced legs, small steps as the rope moves.
      const move=u>45.5&&u<55.5;
      q.distance=grip>.05&&win<.02?100*STRIDE+(s<0?1:-1)*d+.04*beat+m*STRIDE*.5:move?100*STRIDE+abs(2.5-abs(d)):0;
      if(move&&abs(d)>.01)q.heading=d*s>0?(s<0?0:pi):(s<0?pi:0);
    },false,m%3?PROFILE_RESIDENT:PROFILE_JOGGER),'tug')));
    p.tint=s<0?0xdc2f36:0xf3efe4;
  }

  for(let i=0;i<STACK.length;i++){
    const p=plain(posed(act(add(pole.x,pole.z+2,0,0,q=>{
      const t=now();climber(i,t,o);
      const c=cos(o.angle),s=sin(o.angle),tremble=o.mode===HOLD?.018*sin(t*15+i*2):0,joy=o.mode===CHEER;
      q.x=pole.x+c*o.radius+tremble;q.z=pole.z+s*o.radius;q.y=o.y+(joy?.32*abs(sin(t*6.2+i)):0);
      q.heading=face(-c,-s);q.tilt=0;q.clip=o.climbing||o.slide?CLIP_STAIR_UP:CLIP_WALK;
      q.distance=o.climbing?50+o.y*1.5:o.moving?100+o.angle*2:0;q.pose=-1;
      const top=i===8&&o.now>=REACH&&o.now<DOWN;
      q.gesture=top||joy||o.climbing&&o.y>.4?UPPER_HAIL_WAVE:o.mode===HOLD||o.slide||o.mode===CLIMB?UPPER_CARRY_TRAY:o.now>27&&o.now<67?UPPER_CHAT:UPPER_WORK_GUARD;
      q.weight=o.climbing?.55+.45*sin(t*5):1;
      if(o.slide)q.tilt=.35*o.u;
      if(o.mode===DAZED){
        // Flat on the back, legs towards the pole, then up again.
        const f=1-step(o.u,.68,1);
        q.tilt=1.42*f;q.y=.15*f;q.gesture=UPPER_CHAT;q.weight=.6;
      }else if(o.mode===GROUND&&o.now>0)q.lean=.05*sin(t*2+i);
      else q.lean=0;
      q.high=o.y;
    },false,PROFILE_RESIDENT),'pole')));
    // Bare heads and shorts for the pole.
    p.look.traitWord=p.look.traitWord&~(63<<8)|3<<11;
    p.tint=[0xe2383f,0xf4f0e6,0xe2383f,0xf4f0e6,0xe2383f,0xe2383f,0xf4f0e6,0xf4f0e6,0xe2383f][i];
  }

  // Master of ceremonies, two children who dance, and the committee.
  const mc=add(9.4,-20.55,-pi/2,UPPER_WORK_GUARD,(q,t)=>{q.lean=.08*sin(t*1.9);q.heading=-pi/2+.5*sin(t*.4);},false,PROFILE_MUSICIAN);
  mc.y=.97;mc.tint=0xc5202e;
  for(const [i,x] of [11.4,13,14.4].entries()){
    const p=add(x,-21.1-.4*(i%2),-pi/2,UPPER_HAIL_WAVE,(q,t)=>{
      const beat=t*1.85*pi;
      q.lean=.24*sin(beat);q.y=.97+.14*abs(sin(beat));q.heading=-pi/2+.7*sin(beat/4);q.weight=.6+.4*sin(beat/2);
    },false,PROFILE_CHILD);
    p.tint=[gold,red,0x2f9e5b][i];
  }
  for(const [x,z,h,g] of [[24.2,-8.6,-pi/2,UPPER_CHAT],[25.8,-8.7,-pi/2,UPPER_PHONE],[27.4,-8.5,-pi/2,UPPER_CARRY_TRAY]])add(x,z,h,g).tint=0xf4f0e6;
  // Umpires with a whistle.
  for(const [x,z,h,name] of [[sack.x-1.2,21.6,.5,'sack'],[clog.x-1.4,4.9,-.6,'clog'],[egg.x+egg.length+1.7,1.9,pi,'egg'],[tug.x,tug.z+2.3,pi/2,'tug'],[pole.x-3.2,pole.z+4.2,.9,'pole']]){
    add(x,z,h,UPPER_WORK_GUARD,q=>{const w=warm(now())[name];q.gesture=w>.8?UPPER_HAIL_WAVE:UPPER_WORK_GUARD;},false,PROFILE_RESIDENT).tint=0x2467ad;
  }
  add(24.8,.2,-pi/2,UPPER_CARRY_TRAY,null,false,PROFILE_PKL);add(25.1,14,-2.8,UPPER_HAIL_WAVE,q=>{q.weight=.45;},false,PROFILE_PKL);
  for(const [x,z,h,kid] of [[23.6,2.9,pi/2,1],[24.7,3.1,pi/2,1],[25.7,3,1.9,0],[23.1,15.4,.4,1],[23.6,13.4,-.5,1],[22.6,14.4,0,0]])add(x,z,h,UPPER_CARRY_TRAY,(q,t)=>{q.lean=.05*sin(t*1.6+x);},false,kid?PROFILE_CHILD:PROFILE_RESIDENT);
  // Women squat round the rice cone.
  for(let i=0;i<10;i++){
    const a=.3+i*pi/5,r=i%2?2.55:2.2;
    const p=posed(add(14.6+r*1.2*cos(a),3.9+r*.86*sin(a),face(-cos(a),-sin(a)),i%3?UPPER_DINE:UPPER_CHAT,null,false,i%5===4?PROFILE_ELDER:PROFILE_RESIDENT));
    p.pose=CLIP_DUCK_COVER;p.phi=.13*i;p.weight=1;p.tint=[0xd9527a,0x2f8f83,0xe3a53a,0x7a56a8,0xc5402f][i%5];
  }
  // Children chase each other over the free grass at the front.
  for(let i=0;i<6;i++){
    const p=add(0,24.6,0,i%2?UPPER_HAIL_WAVE:0,q=>{
      const t=now(),w=t*.27-i*.24+.04*sin(t*.9+i*2),a=11.5,b=.95,cx=-6;
      q.x=cx+a*cos(w);q.z=25.5+b*sin(w);q.heading=face(-a*sin(w),b*cos(w));q.clip=CLIP_JOG;q.distance=200+w*8.2;
    },false,PROFILE_CHILD);
    p.tint=[red,white,gold,0x3f9ade,red,green][i];
  }
  // A few people come in through the gate, look around and leave again.
  for(let i=0;i<8;i++){
    const way=i%2?1:-1;
    add(-20,-20,0,i%3?0:UPPER_CHAT,q=>{
      const t=now(),length=14.5,u=cycle(t*.92,i*length/4,length)/length,f=way>0?1-u:u;
      q.x=lerp(-25.4,gateway[0],step(f,0,.7))+.55*way;q.z=lerp(-13,-26.4,f);
      const slope=f<.7?6*(f/.7)*(1-f/.7)/.7*(gateway[0]+25.4):0;q.heading=face(-way*slope,way*13.4);
      q.distance=100+t*.92;q.size=clamp(min(u,1-u)*14,.001,1);
    },false,i%4===2?PROFILE_CHILD:PROFILE_RESIDENT);
  }

  // Spectators in rows and round the pole. Each watches one game.
  const flags=[];
  const watch=(x,z,h,name,i,kid)=>{
    const flag=kid&&i%3===0,p=add(x,z,h+.5*(random(i,77)-.5)*!flag,flag?UPPER_CARRY_TRAY:UPPER_CHAT,q=>{
      const t=now(),w=warm(t)[name],own=random(i,62);
      const wild=w>.7,busy=w>.35+.3*own;
      if(!flag)q.gesture=busy?(i%5===4&&!wild?UPPER_PHONE:UPPER_HAIL_WAVE):i%4===1?UPPER_PHONE:UPPER_CHAT;
      q.weight=flag?1:busy?.55+.45*sin(t*3+i):.8;
      q.lean=.05*sin(t*1.6+i*1.3)+(busy?.07*sin(t*4.4+i):0);
      q.y=wild&&!flag&&i%3?.2*w*max(0,sin(t*5.6+own*6)):0;
    },false,kid?PROFILE_CHILD:i%11===3?PROFILE_ELDER:PROFILE_RESIDENT);
    p.name=name;
    if(flag)flags.push([x,z,h,p.scale]);
  };
  let n=0;
  for(let i=0;i<19;i++){const x=-18.6+i*1.72+.5*(random(i,51)-.5);if(abs(x-12.4)>1.2)watch(x,12.3+.3*random(i,52),i%2?-pi/2:pi/2,i%2?'sack':x<5?'clog':'sack',n++,i%3!==1);}
  for(let i=0;i<20;i++){const x=-19+i*1.75+.6*(random(i,53)-.5);watch(x,22.4+.7*random(i,54),pi/2,'sack',n++,i%4===2);}
  for(let i=0;i<7;i++)watch(15.6+.7*random(i,55),14.2+i*1.15,pi,'sack',n++,i%2===0);
  for(let i=0;i<5;i++)watch(6.4+.7*random(i,56),6.6+i*1.1,pi,'clog',n++,i%2===1);
  for(let i=0;i<9;i++)watch(-20.4+i*1.75+.5*random(i,57),-1.9-.5*random(i,58),-pi/2,'egg',n++,i%2===0);
  for(let i=0;i<10;i++){const x=-22.8+i*1.75;if(abs(x-tug.x)>1)watch(x+.4*random(i,59),-6.4+.5*random(i,60),pi/2,'tug',n++,i%3===0);}
  for(let i=0;i<9;i++)watch(-23+i*1.85+.4*random(i,63),-13.6-.8*random(i,64),-pi/2,'tug',n++,i%4===0);
  for(let i=0;i<27;i++){
    const a=-1.05+i*.232+.06*random(i,65),r=5+.75*(i%2)+.3*random(i,66),x=pole.x+r*cos(a),z=pole.z+r*sin(a);
    // Leave room for the frame of the crackers.
    if(x>10.6&&abs(z-cracker.z)<1.9||z<-17.6)continue;
    watch(x,z,face(-cos(a),-sin(a)),'pole',n++,i%3===0);
  }
  for(let i=0;i<8;i++)watch(11.9+i*1.05+.3*random(i,67),-5.2+.5*random(i,68),pi/2,'cracker',n++,i%2===0);
  for(let i=0;i<8;i++)watch(5+i*1.45+.4*random(i,71),-15.6-.35*(i%3)-.4*random(i,72),i%3?pi/2:-pi/2,'pole',n++,i%3!==1);
  for(let i=0;i<11;i++)watch(-19.6+i*1.75+.5*random(i,73),23.7+.3*random(i,74),pi/2,'sack',n++,i%3===0);
  for(let i=0;i<5;i++)watch(17.2+.5*random(i,75),13.8+i*1.4,pi,'sack',n++,i%3===0);
  for(let i=0;i<5;i++)watch(-25+.6*random(i,76),-13+i*1.4,0,'tug',n++,i%2===0);
  // Paper flags in the hands of the children.
  for(const [i,[x,z,h,s]] of flags.entries()){
    const u=x+.42*s*cos(h)+.19*s*sin(h),v=z-.42*s*sin(h)+.19*s*cos(h),y=1.12*s;
    k.beam(bamboo,[u,y-.12,v],[u,y+.72,v],.014);hoist(cloth,u,y+.7,v,.46,.3,h+.8+i%3*.3,i*1.1,4);
  }
  crew.cloth=cloth.finish();crew.sign=sign;
  crew.watching=n;
}

// ---------------------------------------------------------------------- live
export function live(site,group,people){
  const crew=cast.get(site),all=new THREE.Group(),now=()=>site.elapsed??0;
  for(const p of crew.posed)p.index=people.indexOf(p);
  const crowd=group.getObjectByName('Pejalan kaki'),blobs=group.getObjectByName('pedContactShadows'),anim=crowd.geometry.attributes.aAnim0;
  // From a distance the same people are drawn with a third of the triangles.
  const near=crowd.geometry,plainer=createMesoHumanGeometry();
  for(const name of ['aAnim0','aAnim1','aMeta'])plainer.setAttribute(name,near.attributes[name]);
  const soil=ground(),map=letters();
  const banner=crew.sign.finish(map);
  // Nothing that moves may cast a shadow: the map is only drawn now and then.
  const sacks=instanced(sackcloth(),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),sack.count,'Karung');
  const planks=instanced(merge([
    [new THREE.BoxGeometry(2.25,.055,.15).translate(-.05,.028,0),0xffffff],...[-.78,-.04,.7].map(x=>[new THREE.BoxGeometry(.13,.05,.17).translate(x+.03,.1,0),0x33312e])
  ]),new THREE.MeshLambertMaterial({vertexColors:true}),clog.count*2,'Bakiak');
  const paint=new THREE.Color();
  for(let i=0;i<planks.count;i++)planks.setColorAt(i,paint.setHex([0xe0474a,0x4b8fd6,0xf0bb45][i>>1]));
  const crisps=instanced(merge([
    [new THREE.TorusGeometry(.13,.05,5,12),0xfff0d8],[new THREE.TorusGeometry(.055,.04,5,8).translate(.02,0,.01),0xffe3c4],[new THREE.TorusGeometry(.2,.03,5,14),0xffd9c0]
  ]),new THREE.MeshLambertMaterial({vertexColors:true}),cracker.count,'Kerupuk');
  const threads=instanced(new THREE.CylinderGeometry(.011,.011,1,4).translate(0,-.5,0),vivid(0xffffff),cracker.count,'Tali kerupuk');
  const spoons=instanced(merge([
    [new THREE.BoxGeometry(.22,.018,.03).translate(.11,0,0),0xdfe5e8],[new THREE.SphereGeometry(.055,8,5).scale(1.2,.45,1).translate(.26,.005,0),0xdfe5e8]
  ]),new THREE.MeshLambertMaterial({vertexColors:true}),egg.count,'Sendok');
  const marbles=instanced(new THREE.SphereGeometry(.05,8,6),vivid(0xffffff),egg.count,'Kelereng');
  for(let i=0;i<egg.count;i++)marbles.setColorAt(i,paint.setHex([0x2f7fd0,red,0x2f9e5b,gold,0x8a3fa0][i]));

  // The rope: straight between the teams, its tails lie on the ground.
  const reach=tug.first+(tug.team-1)*tug.gap+.5,curve=new THREE.CatmullRomCurve3([[-reach-1.7,.05],[-reach-1.1,.12],[-reach-.4,tug.hold-.25],[-reach+.3,tug.hold],[-3,tug.hold],[0,tug.hold-.03],[3,tug.hold],[reach-.3,tug.hold],[reach+.4,tug.hold-.25],[reach+1.1,.12],[reach+1.7,.05]].map(([x,y])=>new THREE.Vector3(x,y,0)),false,'catmullrom',.2);
  const ropeGeo=new THREE.TubeGeometry(curve,72,.042,6);
  const ribbon=[[new THREE.CylinderGeometry(.075,.075,.34,8).rotateZ(pi/2).translate(0,tug.hold-.03,0),red],[new THREE.PlaneGeometry(.2,.55).translate(0,tug.hold-.3,.02),red],[new THREE.PlaneGeometry(.2,.55).rotateY(pi).translate(0,tug.hold-.3,-.02),red]];
  const rope=new THREE.Mesh(merge([[ropeGeo,0xe6cf9a],...ribbon]),new THREE.MeshLambertMaterial({vertexColors:true}));
  rope.name='Tambang';

  // The loot that comes down on a line, and the flag from the top of the pole.
  const drop=new THREE.Mesh(loot(),new THREE.MeshLambertMaterial({vertexColors:true}));drop.name='Hadiah utama';
  const trophy=new THREE.Mesh(merge([
    [new THREE.CylinderGeometry(.018,.018,1,5).translate(0,.5,0),bamboo],[new THREE.BoxGeometry(.72,.24,.015).translate(.37,.85,0),red],[new THREE.BoxGeometry(.72,.24,.015).translate(.37,.61,0),white]
  ]),new THREE.MeshLambertMaterial({vertexColors:true}));trophy.name='Bendera puncak';
  const paper=confetti(),smoke=dust(),light=pools();
  all.add(soil,crew.cloth,banner,sacks,planks,crisps,threads,spoons,marbles,rope,drop,trophy,paper.mesh,smoke.mesh,light);
  if(!map)banner.visible=false;
  const lampLit=[sacks,planks,crisps,threads,spoons,marbles,rope,drop,trophy];

  const m=new THREE.Matrix4(),r=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Vector3(),v=new THREE.Vector3(),z=new THREE.Vector3(),s=new THREE.Vector3(),yaw=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0);
  // Position and turn of a person, with the body tipped about the feet:
  // `tilt` below zero falls forward, `toward` turns the way it falls.
  function body(p){
    q.setFromAxisAngle(Y,p.heading);
    if(p.tilt){e.set(sin(p.toward),0,cos(p.toward));q.multiply(yaw.setFromAxisAngle(e,p.tilt));}
    return m.compose(v.set(p.x,p.y,p.z),q,s.set(1,1,1));
  }
  const put=(mesh,i,x,y,w,sx=1,sy=sx,sz=sx,roll=0,heading=0)=>{
    q.setFromAxisAngle(Y,heading);
    if(roll)q.multiply(yaw.setFromAxisAngle(z.set(0,0,1),roll));
    mesh.setMatrixAt(i,m.compose(v.set(x,y,w),q,s.set(sx,sy,sz)));
  };
  let puff=0;
  const smokeAt=(x,y,w,size,fade)=>{
    if(puff>=PUFFS||fade<.02)return;
    smoke.pos.setXYZ(puff,x,y,w);smoke.look.setXY(puff,size,fade);puff++;
  };
  const o={};
  function burst(i,x,y,w,age){paper.uBurst.value[i].set(x,y,w,age>=0&&age<6?age:-1);}
  const home=(name,u)=>u-cheers[name].time;
  function update(_,eco){
    const t=now();
    warm(t);puff=0;
    // The spectators come last in the batch, so a phone draws only half of them.
    crowd.count=blobs.count=eco?people.length-(crew.watching>>1):people.length;
    for(const p of crew.posed){
      const i=p.index;
      if(p.tilt){
        body(p).scale(s.set(p.look.scaleX,p.scale,p.look.scaleZ).multiplyScalar(p.size));
        crowd.setMatrixAt(i,m);
      }
      if(p.pose>=0)anim.setXYZW(i,p.pose,(t*.2+p.phi)%1,0,0);
      // Shadows stay on the ground below whoever is in the air.
      if(p.y>.01||abs(p.tilt)>.7){
        const lie=clamp(abs(p.tilt),0,1.4)/1.4,away=.8*lie*-Math.sign(p.tilt||1),a=p.heading+p.toward,k=1/(1+.35*p.y);
        blobs.setMatrixAt(i,m.makeRotationY(a).scale(s.set((1.24+.9*lie)*k,1,.89*k)).setPosition(p.x+away*cos(a),.015,p.z-away*sin(a)));
      }
    }
    // Sacks are worn up to the waist, or folded and carried.
    for(let i=0;i<sack.count;i++){
      const p=crew.sack[i],f=p.off;
      body(p);
      r.makeScale(1-.12*f,1-.66*f,1-.45*f).setPosition(.4*f,.86*step(f,0,1),0);
      sacks.setMatrixAt(i,m.multiply(r));
      const u=clocks.sack(t);
      if(p.fallen>.1&&p.fallen<.95)for(let j=0;j<4;j++)smokeAt(p.x+.4*j,.25,p.z+.3*sin(j*2.3),.9+p.fallen,.55*sin(p.fallen*pi));
      else if(u>1&&!p.off&&p.y<.05&&!p.fallen&&u<20)smokeAt(p.x-.25,.12,p.z+.15,.8,.38);
    }
    for(let j=0;j<clog.count;j++){
      const p=crew.clog[j*3+1],f=p.off,w=clog.z+j*clog.gap,flip=p.heading;
      for(let side=0;side<2;side++){
        const d=p.run,x=clog.x+plank(d,side),lateral=side?.095:-.095;
        if(f<.001)put(planks,j*2+side,x,lifted(d,side),w+lateral);
        else{
          // Carried home at hip height, one at each side of the team.
          const back=p.x,c=cos(flip),n=sin(flip);
          put(planks,j*2+side,lerp(x,back,step(f,0,.8)),.95*step(f,0,1),w+lerp(lateral,(side?.5:-.5)*c,step(f,0,.8)),1,1,1,0,flip*f);
        }
      }
    }
    for(let i=0;i<cracker.count;i++){
      const p=crew.cracker[i],bar=2.86,tug=p.left>0?.05*max(0,sin(t*4.3+i*2)):0,a=p.sway*(p.left?.5:1),length=1.13+tug;
      put(threads,i,cracker.x+i*cracker.gap,bar,cracker.z+.42,1,length,1,a);
      put(crisps,i,cracker.x+i*cracker.gap+sin(a)*(length+.2),bar-cos(a)*(length+.2),cracker.z+.42,max(.001,.45+.55*p.left)*(p.left>0?1:.001),undefined,undefined,a+(1-p.left)*2);
    }
    for(let i=0;i<egg.count;i++){
      const p=crew.egg[i],c=cos(p.heading),n=sin(p.heading),k=p.scale,x=p.x+.1*c,w=p.z-.1*n,low=p.drop>.55&&p.drop<2.5,y=p.y+(low?1.0:1.575)*k;
      put(spoons,i,x+(low?.12:0),y,w,p.carry?1:.001,undefined,undefined,.06*sin(t*5+i),p.heading);
      // The marble bounces away, waits and is put back on the spoon.
      const d=p.drop,tip=.26,fall=clamp(d/.45,0,1),roll=.9*step(d,.1,1.2),back=step(d,2.3,2.7);
      const h=d>0?lerp(max(.05,(1-fall*fall)*1.6*k+.16*abs(sin(max(0,d-.45)*7))*Math.exp(-3*max(0,d-.45))),y+.06,back):y+.055+.012*sin(t*9+i);
      put(marbles,i,x+tip*c+roll*(1-back)*c,h,w-tip*n+.2*roll*(1-back),p.carry?1:.001);
    }
    // The rope lies down once it is let go, and is picked up again.
    const u=clocks.tug(t),d=pull(t),held=step(u,1.2,2.6)*(1-step(u,34.3,34.9));
    rope.position.set(tug.x+d,.045*(1-held),tug.z);rope.scale.y=max(.02,held*(1+.012*sin(t*9)));
    if(held>.9)for(let j=0;j<(eco?6:12);j++){
      const a=(t*.8+j*.37)%1,side=j%2?1:-1,m=(j*5+floor(t*.8+j*.37)*3)%tug.team;
      smokeAt(tug.x+d+side*(tug.first+m*tug.gap-.5*a),.12+.35*a,tug.z+.35*sin(j*3),.7+1.1*a,.42*sin(a*pi)*step(u,3,5));
    }
    if(u>34&&u<37)for(let j=0;j<8;j++){const a=(u-34)/3;smokeAt(tug.x+(j%2?1:-1)*(1.6+floor(j/2)*1.6)+d,.2+.7*a,tug.z+.5*sin(j*2),1.3+1.6*a,.6*(1-a));}
    // Pole: the loot goes down on its line when the top is reached.
    const now1=clocks.pole(t),down=step(now1,REACH+3,DOWN-3)-step(now1,134,147),a=column[0]+pi-.3;
    const far=1.17+1.05*step(down,.55,1),y=lerp(pole.ring-1.45,.4,down);
    drop.position.set(pole.x+far*cos(a),y+.02*sin(t*2)*(1-down),pole.z+far*sin(a));drop.rotation.set(0,.5+.25*sin(t*.8)*(1-down),.05*sin(t*1.7)*(1-down));
    const lucky=crew.pole[8],have=step(now1,REACH-.4,REACH)-step(now1,131,138),g=lucky.heading;
    const hx=lucky.x+.2*cos(g)+.27*sin(g),hy=lucky.y+1.84,hz=lucky.z-.2*sin(g)+.27*cos(g);
    trophy.position.set(lerp(pole.x,hx,have),lerp(pole.top-.05,hy,have),lerp(pole.z,hz,have));
    trophy.rotation.set(0,.5+.25*sin(t*3.1),have*.32*sin(t*6.5));trophy.scale.setScalar(1+.35*(1-have));
    for(const {slip} of tries)if(slip){
      const age=now1-slip-.7;
      if(age>0&&age<2.6)for(let j=0;j<14;j++){const b=j*2.4,w=1+age*(.7+.35*(j%3));smokeAt(pole.x+w*cos(b),.25+.5*age*(.4+.3*(j%2)),pole.z+w*sin(b),1.4+1.3*age,.62*(1-age/2.6));}
    }
    for(let j=puff;j<PUFFS;j++)smoke.look.setXY(j,0,0);
    smoke.pos.needsUpdate=smoke.look.needsUpdate=true;
    burst(0,pole.x,pole.ring+.9,pole.z,now1-REACH);burst(5,pole.x,1.6,pole.z+1.5,now1-DOWN-3);
    burst(1,sack.x+sack.hop*sack.hops,1.8,sack.z+cheers.sack.best*sack.gap,home('sack',clocks.sack(t)));
    burst(2,clog.x+clog.cycles*STRIDE,1.8,clog.z+cheers.clog.best*clog.gap,home('clog',clocks.clog(t)));
    // The cracker eaters and the children with the spoons share one place.
    const egging=home('egg',clocks.egg(t));
    if(egging>=0&&egging<6)burst(3,egg.x+egg.length,1.3,egg.z+cheers.egg.best*egg.gap,egging);
    else burst(3,cracker.x+cheers.cracker.best*cracker.gap,1.9,cracker.z,home('cracker',clocks.cracker(t)));
    burst(4,tug.x+(lap(t,'tug')%2?1:-1)*6.5,1.9,tug.z,u-34.6);
    for(const mesh of [sacks,planks,crisps,threads,spoons,marbles])mesh.instanceMatrix.needsUpdate=true;
  }
  return {
    group:all,update,cue:cues(site),hear:1000,
    stage(dt,{night,eco,height}){
      crowd.geometry=eco||height>45?plainer:near;
      light.visible=night>.02;light.material.color.setScalar(night);
      banner.material.emissiveIntensity=.12+.6*night;
      for(const mesh of lampLit)mesh.material.color.setScalar(1+2.4*night);
      smoke.mesh.visible=!eco||night<.5;
    },
    glow:night=>1+2.6*night
  };
}

// Jute with folds that run up to the gathered rim, wide corners at the bottom
// and a faded print on both sides.
function sackcloth(){
  const around=22,levels=[[.02,.25,.2],[.05,.36,.24],[.2,.37,.27],[.38,.33,.27],[.55,.31,.27],[.72,.28,.25],[.83,.24,.22],[.88,.28,.26],[.95,.31,.29]],pos=[],color=[],index=[],c=new THREE.Color();
  levels.forEach(([y,rx,rz],l)=>{
    for(let i=0;i<=around;i++){
      const a=i/around*2*pi,fold=(l>4?.022:.012)*sin(a*7+l*.5)+.012*sin(a*3+l*1.7),side=abs(sin(a))>.62;
      pos.push((rx*.84+fold)*cos(a),y+(l===8?.025*sin(a*5):0),(rz*1.06+fold)*sin(a));
      c.setHex(side&&(l===3||l===4)?0xa8574a:l===6?0x8d6a3c:0xc7a067).multiplyScalar(.93+4*fold);
      color.push(c.r,c.g,c.b);
      if(l&&i<around){const n=(l-1)*(around+1)+i,m=n+around+1;index.push(n,m,n+1,m,m+1,n+1);}
    }
  });
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}
function loot(){
  const parts=[],c={shape(geo,color,x,y,z,w,h,d,angle=0){parts.push([geo.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(angle).scale(new THREE.Vector3(w,h,d)).setPosition(x,y,z)),color]);}};
  c.box=(color,x,y,z,w,h,d)=>c.shape(box,color,x,y,z,w,h,d);
  c.beam=(color,a,b,r)=>{
    const p=new THREE.Vector3(...a),n=new THREE.Vector3(...b).sub(p),length=n.length();
    parts.push([new THREE.CylinderGeometry(r,r,length,5).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),n.clone().normalize())).translate(p.x+n.x/2,p.y+n.y/2,p.z+n.z/2),color]);
  };
  bicycle(c,0,0,0,red);bucket(c,.1,-.12,.42,blue);
  c.beam(0xe7e0d0,[-.2,.45,0],[0,1.2,0],.012);c.beam(0xe7e0d0,[.34,.55,0],[0,1.2,0],.012);
  return merge(parts);
}

// -------------------------------------------------------------------- sounds
// Whistles, cheers, groans, the drum of the tug of war, and a march of our own
// from the loudspeakers in three parts.
export const BAR=2.08;
export function score(t0,t1){
  // Every cue whose moment lies in (t0, t1], in the order of time.
  const list=[],mark=(name,shift,length,at)=>{
    const n=floor((t1+shift-at)/length),when=n*length+at-shift;
    if(when>t0&&when<=t1)list.push([when,name]);
  };
  mark('peluit',SHIFT.sack,LAPS,1);mark('peluit',SHIFT.clog,LAPS,1);mark('peluit',SHIFT.egg,LAPS,1);mark('peluit',SHIFT.cracker,LAPS,1);mark('peluit',SHIFT.tug,PULL,2.6);
  for(const name of ['sack','clog','egg'])mark('sorak',SHIFT[name],LAPS,winnerOf(name,t1).time);
  const n=lap(t1,'cracker');
  let eaten=99;
  for(let i=0;i<cracker.count;i++)eaten=min(eaten,1+biteTime(i,n));
  mark('sorak',SHIFT.cracker,LAPS,eaten);mark('sorak',SHIFT.tug,PULL,34.2);
  for(let i=0;i<8;i++)mark('tarik',SHIFT.tug,PULL,4+i*3.8);
  for(const {slip} of tries)if(slip)mark('yah',SHIFT.pole,ROUND,slip+.1);
  mark('menang',SHIFT.pole,ROUND,REACH);mark('sorak',SHIFT.pole,ROUND,REACH+4.5);mark('sorak',SHIFT.pole,ROUND,DOWN+3);
  mark('mars1',-.4,BAR*12,0);mark('mars2',-.4,BAR*12,BAR*2);mark('mars1',-.4,BAR*12,BAR*4);mark('mars3',-.4,BAR*12,BAR*6);
  for(let i=8;i<12;i+=2)mark('tambur',-.4,BAR*12,BAR*i);
  return list.sort((a,b)=>a[0]-b[0]);
}
function cues(site){
  let last=0;
  const waiting=[];
  return ()=>{
    const t=site.elapsed??0;
    // Switched on again, or back after a pause: start without old sounds.
    if(t<last||t-last>2){waiting.length=0;last=t<last?0:t-.05;}
    if(t>last){for(const c of score(last,t))waiting.push(c);last=t;}
    while(waiting.length){const [when,name]=waiting.shift();if(t-when<1)return name;}
  };
}

const hiss=({ctx,bus,noise,random:any},at,length,type,hz,q,volume,side=0)=>{
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
  source.buffer=noise;filter.type=type;filter.frequency.value=hz;filter.Q.value=q;
  gain.gain.setValueAtTime(volume,at);gain.gain.exponentialRampToValueAtTime(.0006,at+length);
  stereo.pan.value=side;
  source.connect(filter).connect(gain).connect(stereo).connect(bus);
  source.start(at,any(0,3));source.stop(at+length+.02);
};
// Voices: a saw-like tone through the formants of an open vowel.
function crowd(kit,at,count,from,to,shape,level,spread){
  const {ctx,bus,horn,note,random:any}=kit,mouth=ctx.createGain();
  for(const [hz,q,volume] of [[720,2.4,1],[1180,3.6,.7],[2600,5,.22]]){
    const filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q;gain.gain.value=volume;
    mouth.connect(filter).connect(gain).connect(bus);
  }
  for(let i=0;i<count;i++){
    const hz=i%3?any(260,430):any(140,200),length=any(from,to),side=any(-.8,.8);
    note(mouth,horn,at+any(0,spread),length,shape.map(k=>hz*k),level,side,side,.16);
  }
}
const claps=(kit,at,count,length,level)=>{for(let i=0;i<count;i++)hiss(kit,at+kit.random(0,length),.07,'bandpass',kit.random(1000,1900),1.3,level,kit.random(-.8,.8));};
const snare=(kit,at,level)=>{hiss(kit,at,.12,'highpass',1900,.7,.1*level,.15);kit.note(kit.bus,'sine',at,.08,[230,150],.09*level,.15,.15,.02);};
const thump=(kit,at,level)=>kit.note(kit.bus,'sine',at,.32,[112,62,48],.26*level,-.1,-.1,.02);
// Steps of a major scale on B flat; a dash holds the note before it.
const scale=[0,2,4,5,7,9,11,12,14,16];
function march(kit,near,line,bass){
  const t=kit.ctx.currentTime+.03,beat=BAR/4,level=near*1.3,hz=n=>233.08*2**(scale[n]/12);
  line.forEach(([at,length,n])=>{
    kit.note(kit.bus,kit.horn,t+at*beat,length*beat*.88,[hz(n)*.985,hz(n),hz(n)],.05*level,.2,.2,.09);
    kit.note(kit.bus,kit.horn,t+at*beat,length*beat*.8,[hz(n)*.75,hz(n)*.75],.017*level,-.2,-.2,.1);
  });
  bass.forEach((n,i)=>kit.note(kit.bus,kit.horn,t+i*beat,beat*.6,[hz(n)/4,hz(n)/4],.09*level,-.15,-.15,.06));
  for(let i=0;i<8;i++){if(i%2===0)thump(kit,t+i*beat,.55*level);else snare(kit,t+i*beat,.7*level);}
}
export const sounds={
  peluit(kit,near){
    const t=kit.ctx.currentTime+.02,level=near*1.2;
    for(const [at,length] of [[0,.16],[.24,.62]])for(let i=0;i<length/.045;i++)kit.note(kit.bus,'sine',t+at+i*.045,.05,[2780+140*(i%2),2920-140*(i%2)],.05*level,.1,.1,.1);
  },
  sorak(kit,near){
    const t=kit.ctx.currentTime+.02;
    crowd(kit,t,15,.8,1.6,[.85,1.22,1.32,1.05],.06*near*1.5,.5);claps(kit,t+.3,30,2.2,.1*near);
  },
  yah(kit,near){
    const t=kit.ctx.currentTime+.02;
    crowd(kit,t,13,.9,1.4,[1.3,1.2,.92,.66],.06*near*1.5,.25);
    hiss(kit,t+.5,.5,'lowpass',300,.8,.4*near);
  },
  tarik(kit,near){
    // Three heaves together with the drum.
    const t=kit.ctx.currentTime+.02;
    for(let i=0;i<3;i++){crowd(kit,t+i*.95,6,.32,.42,[.95,1.18,.9],.055*near*1.4,.04);thump(kit,t+i*.95,near);thump(kit,t+i*.95+.24,near*.5);}
  },
  menang(kit,near){
    const t=kit.ctx.currentTime+.02;
    crowd(kit,t,20,1.2,2.4,[.8,1.25,1.4,1.3,1],.06*near*1.6,.7);claps(kit,t+.4,46,3.4,.11*near);
    for(let i=0;i<14;i++)snare(kit,t+i*.085,near*(.3+.05*i));
    [[1.25,.3,4],[1.6,.3,6],[1.95,1.2,7]].forEach(([at,length,n])=>{for(const k of [1,1.26,1.5])kit.note(kit.bus,kit.horn,t+at,length,[233*2**(scale[n]/12)*k*.99,233*2**(scale[n]/12)*k],.035*near*1.3,.1,.1,.06);});
  },
  tambur(kit,near){
    const t=kit.ctx.currentTime+.03,s=BAR/8;
    for(let i=0;i<16;i++){if(i%4===0)thump(kit,t+i*s,.6*near);if('x.xxx.xxx.xxxxxx'[i]==='x')snare(kit,t+i*s,near*(i%4===0?.8:.45));}
    for(let i=0;i<4;i++)snare(kit,t+(14+i*.5)*s,near*.5);
  },
  mars1:(kit,near)=>march(kit,near,[[0,.75,4],[.75,.25,2],[1,1,0],[2,.5,2],[2.5,.5,3],[3,1,4],[4,.75,5],[4.75,.25,4],[5,1,3],[6,1.8,1]],[0,4,0,4,3,3,4,4]),
  mars2:(kit,near)=>march(kit,near,[[0,.75,1],[.75,.25,2],[1,1,3],[2,.5,5],[2.5,.5,4],[3,1,3],[4,.5,2],[4.5,.5,4],[5,1,1],[6,1.8,0]],[4,1,4,1,0,4,0,0]),
  mars3:(kit,near)=>march(kit,near,[[0,1.5,7],[1.5,.5,6],[2,1,5],[3,1,3],[4,.5,4],[4.5,.5,5],[5,.5,4],[5.5,.5,1],[6,1.8,0]],[3,3,0,0,4,4,0,0])
};
