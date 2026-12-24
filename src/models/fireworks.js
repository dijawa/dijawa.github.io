import { groundShader } from '../relief.js';
import * as THREE from 'three';
import { deterministicSeedHash as random } from './human-rig-bat.js';

// Shells are drawn by the graphics card: each star knows its direction, and the
// shader works out where it is from the age of its shell.
const SLOTS=32, STARS=84, TRAIL=5, RISE=1.5, LIFE=4.6;
const palettes=[[0xff4a5c,0xffd27a],[0xffc35a,0xffe9b0],[0x58c8ff,0xe9f8ff],[0x7dff9c,0xfff3a6],
  [0xc78bff,0xff9be0],[0xff7a3c,0xffe08a],[0xffffff,0xff5470]].map(row=>row.map(c=>new THREE.Color(c)));
// Launch points around the monument, clear of the tower itself.
const racks=[[-92,-92],[92,-92],[92,92],[-92,92],[-118,0],[118,0],[0,-118],[0,118]];

const vertexShader=`
attribute vec4 aStar; // direction, random
attribute vec2 aPart; // slot, place in the trail
uniform float uTime,uPixels;
uniform vec4 uShell[${SLOTS}]; // x, burst height, z, launch time
uniform vec4 uKind[${SLOTS}];  // radius, style, tilt, random
uniform vec3 uInner[${SLOTS}],uOuter[${SLOTS}];
varying vec3 vColor;
void main(){
  int s=int(aPart.x+.5);
  vec4 shell=uShell[s],kind=uKind[s];
  float lag=aPart.y, age=uTime-shell.w, style=kind.y, glow=0., size=0.;
  vec3 p=vec3(shell.x,shell.y,shell.z);
  if(age<${RISE.toFixed(1)}){
    // The rising comet: a few stars make its tail, the others wait.
    float t=age-lag*.05-aStar.w*.3;
    if(t>0.&&aStar.w<.3){
      float u=t/${RISE.toFixed(1)};
      p.y=2.+(shell.y-2.)*(1.-(1.-u)*(1.-u));
      p.x+=sin(t*19.+aStar.w*40.)*.35;
      glow=(1.-lag*.17)*(1.-aStar.w*2.6)*1.5;
      size=3.;
    }
    vColor=vec3(1.,.72,.38)*glow;
  }else{
    float t=age-${RISE.toFixed(1)}-lag*(style>1.5&&style<2.5?.17:.075);
    vec3 d=aStar.xyz;
    if(style>.5&&style<1.5){ // ring
      float a=atan(d.z,d.x);
      d=vec3(cos(a),sin(a)*sin(kind.z),sin(a)*cos(kind.z));
    }else d*=.82+.18*aStar.w;
    bool willow=style>1.5&&style<2.5;
    float drag=willow?1.15:1.9, life=willow?3.:1.7+.7*aStar.w;
    if(t>0.&&t<life){
      float reach=(1.-exp(-drag*t));
      p+=d*kind.x*reach;
      p.y-=(willow?8.5:4.)*t*t*(willow?.62:.8);
      float k=t/life;
      glow=(1.-k*k)*(1.-lag*.19)*2.6+4.*exp(-t*7.);
      // Crackle: stars blink before they go out.
      if(style>2.5&&k>.4)glow*=step(.45,fract(sin(floor(t*17.)+aStar.w*91.)*43758.5))*1.7;
      vColor=mix(uInner[s],uOuter[s],smoothstep(.15,.75,k+aStar.w*.25))*glow;
      vColor+=vec3(exp(-t*12.));
      size=3.6*(1.-lag*.13);
      if(p.y<3.)glow=0.;
    }
  }
  if(glow<=.02){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp(size*uPixels*projectionMatrix[1][1]/gl_Position.w,1.6,34.);
}`;
const fragmentShader=`
varying vec3 vColor;
void main(){
  float d=length(gl_PointCoord-.5)*2.;
  float a=1.-smoothstep(.25,1.,d);
  if(a<.06)discard;
  gl_FragColor=vec4(vColor*a,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Colored light on the plaza under the bursts.
function glowDisc(){
  const material=groundShader({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{uColor:{value:new THREE.Color()}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 vUv;uniform vec3 uColor;void main(){float f=max(0.,1.-length(vUv));gl_FragColor=vec4(uColor*f*f,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(560,560).rotateX(-Math.PI/2),material);
  mesh.position.y=1.2;
  return mesh;
}

export function createFireworks(){
  const group=new THREE.Group();
  group.name='Kembang api';
  const n=SLOTS*STARS*TRAIL,star=new Float32Array(n*4),part=new Float32Array(n*2);
  let i=0;
  for(let s=0;s<SLOTS;s++)for(let j=0;j<STARS;j++){
    // Even spread over a sphere, turned a little for every shell.
    const y=1-2*(j+.5)/STARS,r=Math.sqrt(1-y*y),a=j*2.39996+s*1.7;
    for(let q=0;q<TRAIL;q++,i++){
      star.set([Math.cos(a)*r,y,Math.sin(a)*r,random(j,s+70)],i*4);
      part.set([s,q],i*2);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
  geometry.setAttribute('aStar',new THREE.BufferAttribute(star,4));
  geometry.setAttribute('aPart',new THREE.BufferAttribute(part,2));
  const shells=Array.from({length:SLOTS},()=>new THREE.Vector4(0,0,0,-99));
  const kinds=Array.from({length:SLOTS},()=>new THREE.Vector4());
  const inner=Array.from({length:SLOTS},()=>new THREE.Color()),outer=Array.from({length:SLOTS},()=>new THREE.Color());
  // Stars write depth, so the miniature blur keeps them as sharp as the monument.
  const material=groundShader({vertexShader,fragmentShader,transparent:true,blending:THREE.AdditiveBlending,
    uniforms:{uTime:{value:0},uPixels:{value:400},uShell:{value:shells},uKind:{value:kinds},uInner:{value:inner},uOuter:{value:outer}}});
  const points=new THREE.Points(geometry,material);
  points.frustumCulled=false;
  points.renderOrder=5;
  const buffer=new THREE.Vector2();
  points.onBeforeRender=renderer=>{
    const target=renderer.getRenderTarget();
    material.uniforms.uPixels.value=(target?target.height:renderer.getDrawingBufferSize(buffer).y)/2;
  };
  const glow=glowDisc();
  group.add(points,glow);

  let time=0,count=0,slot=0,wait=.6,before=null;
  const pending=[];
  const pick=n=>{count++;return random(count,n);};
  function launch(x,z,height,radius,style,palette,delay=0){
    const [a,b]=palettes[palette%palettes.length];
    shells[slot].set(x,height,z,time+delay);
    kinds[slot].set(radius,style,pick(5)*3,pick(6));
    inner[slot].copy(style===2?palettes[1][0]:a);
    outer[slot].copy(style===2?palettes[1][1]:b);
    pending.push({at:time+delay+RISE,color:inner[slot],size:radius/60});
    slot=(slot+1)%SLOTS;
  }
  let tone=0;
  function single(big){
    // Never the same colors twice in a row.
    tone+=1+Math.floor(pick(9)*(palettes.length-1));
    const [x,z]=racks[Math.floor(pick(1)*racks.length)];
    launch(x+(pick(2)-.5)*50,z+(pick(3)-.5)*50,(big?135:115)+pick(4)*(big?105:70),(big?58:44)+pick(7)*34,
      [0,0,1,2,3,3][Math.floor(pick(8)*6)],tone);
  }
  function salvo(from=0){
    const palette=Math.floor(pick(1)*palettes.length),style=[0,2,3][Math.floor(pick(2)*3)];
    for(let j=0;j<4;j++)launch(...racks[from+j],165+pick(3)*20,74,style,palette,j*.07);
  }
  // `minutes` is the clock of the diorama and `night` runs from 0 to 1.
  // Returns the loudness of the shells that burst in this step.
  function update(dt,minutes,night,eco=false){
    time+=dt;
    wait-=dt;
    const midnight=before!==null&&before>1430&&minutes<10;
    before=minutes;
    const grand=minutes<10,hush=minutes>=1440-10/60;
    if(night<.5)wait=Math.max(wait,.3);
    else if(midnight){salvo();salvo(4);wait=.5;}
    else if(wait<=0){
      if(hush)wait=.05;
      else if(grand){
        if(pick(10)<.14){salvo(pick(13)<.5?0:4);wait=eco?1.:.8;}
        else{single(true);wait=(eco?.26:.18)+pick(11)*.2;}
      }else{single(false);wait=(eco?1.1:.8)+pick(12)*1.1;}
    }
    let burst=0;
    const light=glow.material.uniforms.uColor.value.multiplyScalar(Math.exp(-dt*3.4));
    for(let j=pending.length-1;j>=0;j--)if(pending[j].at<=time){
      const {color,size}=pending[j];
      light.r+=color.r*size*.035;light.g+=color.g*size*.035;light.b+=color.b*size*.035;
      burst=Math.max(burst,size);
      pending.splice(j,1);
    }
    for(const c of ['r','g','b'])light[c]=Math.min(light[c],.1);
    material.uniforms.uTime.value=time;
    points.visible=shells.some(v=>time-v.w<LIFE);
    glow.visible=light.r+light.g+light.b>.004;
    return burst;
  }
  return {group,update,shells,get time(){return time;}};
}
