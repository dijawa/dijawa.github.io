import * as THREE from 'three';
import { heightAt, relief, summits } from './relief.js';

// World metres. The three vents, two morning mist banks and the sulphur
// field share a billboard shader. No texture or per-frame particle uploads.
const sites=[
  [677080,194641,0,440],[673649,212913,0,570],[399623,150281,0,365],
  [340081,113394,1,1550],[677180,193460,1,2150],
  [820185,207635,2,42],[820185,207635,3,25]
];

export function createNature(world){
  const clock={value:0};
  const effects=sites.map(([x,z,kind,size])=>{
    const material=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,
      uniforms:{clock,kind:{value:kind},size:{value:size},alpha:{value:0}},
      vertexShader:`
        uniform float clock,kind,size;
        attribute float seed;
        varying vec2 p;
        varying float fade;
        void main(){
          float f=fract(seed*13.7+clock*(kind==3.?1.2:kind==1.?.008:.045));
          float a=seed*83.4;
          vec3 c=vec3(cos(a),0.,sin(a));
          vec2 scale;
          fade=sin(f*3.14159);
          if(kind==0.){
            c=c*(.04+.09*f)+vec3(.32*f*f,f,.08*f);
            scale=vec2(.16+.56*f);
          }else if(kind==1.){
            c=c*sqrt(seed)+vec3(.22*f,.032+.017*sin(a),0.);
            scale=vec2(.98,.13);
          }else{
            c=c*vec3(.75,0.,.38)*seed;
            c.y=kind==3.?.09*f:.03+.34*f;
            scale=kind==3.?vec2(.15,.32*(1.-f)):vec2(.28+.3*f);
          }
          vec4 mv=modelViewMatrix*vec4(c*size,1.);
          if(kind==3.)scale*=clamp(-mv.z/400.,1.,7.);
          mv.xy+=position.xy*scale*size;
          p=uv*2.-1.;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`
        uniform float kind,alpha;
        varying vec2 p;
        varying float fade;
        void main(){
          float d=max(0.,1.-dot(p,p));
          vec3 tint=kind==3.?vec3(.025,.29,1.):kind==2.?vec3(.94,.85,.45):vec3(.86,.89,.91);
          gl_FragColor=vec4(tint,alpha*fade*d*d);
        }`
    });
    const plane=new THREE.PlaneGeometry(),g=new THREE.InstancedBufferGeometry();
    g.index=plane.index;g.attributes=plane.attributes;
    g.setAttribute('seed',new THREE.InstancedBufferAttribute(Float32Array.from({length:40},(_,i)=>(i*.618034)%1),1));
    const mesh=new THREE.Mesh(g,material);
    mesh.frustumCulled=false;
    mesh.visible=false;
    world.add(mesh);
    return {mesh,x,z,kind};
  });
  return (dt,target,height,hour,night,eco)=>{
    clock.value+=dt;
    const dawn=Math.max(0,1-Math.abs(hour-6)/2);
    for(const {mesh,x,z,kind} of effects){
      const reach=kind===0?48000:kind===1?14000:6500;
      const strength=kind===1?dawn*.23:kind===3?night:kind===2?.24:.39;
      mesh.visible=!!strength&&height<reach&&Math.abs(x-target.x)<reach&&Math.abs(z-target.z)<reach;
      if(!mesh.visible)continue;
      const summit=summits.height(x,z);
      mesh.position.set(x,(summit||heightAt(x,z))-relief.base,z);
      mesh.geometry.instanceCount=eco?13:40;
      mesh.material.uniforms.alpha.value=strength*(eco?1.6:1)*(1-(height/reach)**2);
    }
  };
}
