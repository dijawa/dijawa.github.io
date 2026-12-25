import * as THREE from 'three';
import { G } from './shaders.js';

// What windows, water tanks and wet roofs mirror: the sky of this moment above a
// hazy line of roofs. Computers only, a phone keeps the plain light.
const mirror=()=>new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,
  uniforms:{uHorizon:G.uHorizon,uZenith:G.uZenith,uSunDir:G.uSunDir,uSunCol:G.uSunCol,uSunAmt:G.uSunAmt,uNight:G.uNight},
  vertexShader:'varying vec3 vDir;\nvoid main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:/* glsl */`
varying vec3 vDir;
uniform vec3 uHorizon,uZenith,uSunDir,uSunCol;
uniform float uSunAmt,uNight;
void main(){
  vec3 d=normalize(vDir);
  vec3 sky=mix(uHorizon*1.12,uZenith,pow(clamp(d.y*1.35,0.,1.),.55));
  sky+=uSunCol*uSunAmt*pow(max(dot(d,uSunDir),0.),22.)*1.7;
  float turn=atan(d.z,d.x);
  float roofs=.05+.045*sin(turn*9.+1.)*sin(turn*23.)+.03*sin(turn*41.);
  vec3 city=mix(uHorizon*.46,vec3(.13,.15,.13)*(1.-.9*uNight),smoothstep(.02,-.45,d.y));
  gl_FragColor=vec4(mix(city,sky,smoothstep(roofs-.03,roofs+.03,d.y)),1.);
}`});

export function createSkylight(renderer,scene) {
  const place=new THREE.Scene(),key=new THREE.Vector4(9,9,9,9),now=new THREE.Vector4(),moved=new THREE.Vector4();
  let maker=null,target=null,sky=0;
  place.add(new THREE.Mesh(new THREE.SphereGeometry(10,48,24),mirror()));
  function clear() {
    scene.environment=null;
    target?.dispose();maker?.dispose();
    target=maker=null;
    key.set(9,9,9,9);
  }
  return {
    // `strength` 0 puts the plain light back.
    update(strength) {
      if(!strength){if(target)clear();return;}
      scene.environmentIntensity=strength;
      const s=G.uSunDir.value,h=G.uHorizon.value,z=G.uZenith.value;
      now.set(s.x,s.y,s.z,G.uNight.value);
      const tone=h.r+h.g*2+h.b*4+z.r*8+z.g*16+z.b*32+G.uSunAmt.value*4;
      // The sun moves on while the clock runs. A new picture every few degrees is enough.
      if(target&&moved.subVectors(now,key).lengthSq()<.0025&&Math.abs(tone-sky)<.5)return;
      key.copy(now);sky=tone;
      maker??=new THREE.PMREMGenerator(renderer);
      const was=target;
      target=maker.fromScene(place,0,.1,100);
      scene.environment=target.texture;
      was?.dispose();
    }
  };
}
