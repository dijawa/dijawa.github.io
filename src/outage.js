import * as THREE from 'three';

// A power cut in a part of the city. Seven feeders fail one after the other
// and come back one by one. The shaders and the traffic lights share the map
// of the feeders and the times below, in seconds of one round.
export const area={x:-1100,z:1500,radius:950};
export const OFF=5, OFF_STEP=.6, ON=44, ON_STEP=1.6, ROUND=75, GENERATORS=OFF+8;
const RING=.66, TURN=.4;

// x and z of the centre, the radius (0 without a power cut) and the time.
export const outage={value:new THREE.Vector4()};
export const roundTime=elapsed=>(elapsed??0)%ROUND;
export function cutPower(site){
  if(site)outage.value.set(area.x,area.z,area.radius,roundTime(site.elapsed));
  else outage.value.set(0,0,0,0);
}

// 0 is the feeder in the middle, null a place outside the area.
export function feeder(x,z){
  let u=x-area.x,v=z-area.z;
  const a=Math.atan2(v,u);
  if(Math.hypot(u,v)>area.radius*(1+.08*Math.sin(3*a)+.05*Math.sin(5*a+1)))return null;
  u/=area.radius;v/=area.radius;
  let k=0,best=u*u+v*v;
  for(let i=0;i<6;i++){
    const b=i*Math.PI/3+TURN,d=(u-RING*Math.cos(b))**2+(v-RING*Math.sin(b))**2;
    if(d<best){best=d;k=i+1;}
  }
  return k;
}
export const feederTimes=k=>[OFF+k*OFF_STEP,ON+(k*3+6)%7*ON_STEP];
export function powered(x,z){
  const {z:radius,w:t}=outage.value;
  if(!radius)return true;
  const k=feeder(x,z);
  if(k===null)return true;
  const [off,on]=feederTimes(k);
  return t<off||t>=on;
}

const f=n=>n.toFixed(4);
export const POWER=/* glsl */`
uniform vec4 uOutage;
float power(vec2 p){
  if(uOutage.z<=0.)return 1.;
  vec2 d=p-uOutage.xy;
  float r=length(d);
  if(r>uOutage.z*1.14)return 1.;
  float a=atan(d.y,d.x+.0001);
  if(r>uOutage.z*(1.+.08*sin(3.*a)+.05*sin(5.*a+1.)))return 1.;
  d/=uOutage.z;
  float k=0.,best=dot(d,d);
  for(int i=0;i<6;i++){
    float b=float(i)*${f(Math.PI/3)}+${f(TURN)};
    vec2 q=d-${f(RING)}*vec2(cos(b),sin(b));
    if(dot(q,q)<best){best=dot(q,q);k=float(i+1);}
  }
  float off=uOutage.w-${f(OFF)}-k*${f(OFF_STEP)};
  float on=uOutage.w-${f(ON)}-mod(k*3.+6.,7.)*${f(ON_STEP)};
  // The light dips before it fails and blinks once when it returns.
  if(off<0.)return off>-.5&&off<-.3?.3:1.;
  return on<0.?0.:on>.16&&on<.4?.12:1.;
}
`;

// Signs and lamps with a colour of their own. Signs stay visible by day.
export function onGrid(material,lamp=false){
  material.customProgramCacheKey=()=>lamp?'grid-lamp':'grid-sign';
  material.onBeforeCompile=shader=>{
    shader.uniforms.uOutage=outage;
    shader.uniforms.uNight=night;
    shader.vertexShader=POWER+'varying float vPower;\n'+shader.vertexShader.replace('#include <project_vertex>',
      `#include <project_vertex>
      vec4 gridPoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      gridPoint=instanceMatrix*gridPoint;
      #endif
      vPower=power((modelMatrix*gridPoint).xz);`);
    shader.fragmentShader='uniform float uNight; varying float vPower;\n'+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor.rgb*='+(lamp?'vPower;':'mix(1.,.05+.95*vPower,uNight);'));
  };
  return material;
}
// Shared with every other shader.
export const night={value:0};

// What is heard near the crew: the bang, the generator and the cheers.
export function powerCues(site){
  const [off,on]=feederTimes(0);
  let last;
  return ()=>{
    const t=roundTime(site.elapsed),from=last;
    last=t;
    if(from===undefined||t<from||t-from>1)return;
    const passed=s=>from<s&&t>=s;
    if(passed(off))return 'off';
    if(passed(on+.4))return 'on';
    if(t>GENERATORS&&t<on&&Math.floor(t/1.8)!==Math.floor(from/1.8))return 'run';
  };
}
