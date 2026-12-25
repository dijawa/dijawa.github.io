import * as THREE from 'three';
import { G } from '../../shaders.js';

// What the scenes of the regions share: coloured shapes in one mesh, things that
// people wear or carry, a way through the streets and short sounds.
export const pi=Math.PI, {sin,cos,floor,abs,max,min}=Math;
export const clamp=THREE.MathUtils.clamp, step=THREE.MathUtils.smoothstep, lerp=THREE.MathUtils.lerp;
export const box=new THREE.BoxGeometry(), ball=new THREE.SphereGeometry(.5,10,7), drum=new THREE.CylinderGeometry(.5,.5,1,12),
  cone=new THREE.ConeGeometry(.5,1,10), disc=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(pi/2), bead=new THREE.OctahedronGeometry(.5),
  roof=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4);

// Coloured shapes joined into one geometry, for things that many carry.
export function mould(paint) {
  const pos=[],colors=[],index=[],v=new THREE.Vector3(),c=new THREE.Color(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  const shape=(geo,color,x,y,z,w=1,h=1,d=1,turn=[0,0,0])=>{
    const start=pos.length/3,p=geo.attributes.position;
    m.compose(new THREE.Vector3(x,y,z),q.setFromEuler(e.set(...turn)),new THREE.Vector3(w,h,d));
    c.setHex(color);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b);}
    if(geo.index)for(const i of geo.index.array)index.push(start+i);
    else for(let i=0;i<p.count;i++)index.push(start+i);
  };
  const rod=(color,a,b,r)=>{
    const from=new THREE.Vector3(...a),to=new THREE.Vector3(...b),way=to.clone().sub(from),length=way.length();
    const geo=new THREE.CylinderGeometry(r,r,length,5).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),way.normalize()));
    shape(geo,color,...from.add(to).multiplyScalar(.5).toArray());
  };
  // A flat piece with both sides, from a list of corners.
  const sheet=(color,...corners)=>{
    const start=pos.length/3;
    c.setHex(color);
    for(const p of corners){pos.push(...p);colors.push(c.r,c.g,c.b);}
    for(let i=2;i<corners.length;i++)index.push(start,start+i-1,start+i);
  };
  paint({shape,rod,sheet});
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
// Cloth, wood and fruit that lamps nearby keep visible after dark.
export function fabric(glow=.25) {
  const material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  material.onBeforeCompile=s=>{
    s.uniforms.uNight=G.uNight;
    s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uNight*${glow.toFixed(2)};`);
  };
  material.customProgramCacheKey=()=>'acara'+glow;
  return material;
}

const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),at=new THREE.Vector3(),size=new THREE.Vector3();
export function many(group,geometry,count,material=fabric(),name='') {
  const mesh=new THREE.InstancedMesh(geometry,material,count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.castShadow=!material.transparent;
  mesh.name=name;
  group.add(mesh);
  mesh.put=(i,x,y,z,heading=0,w=1,h=w,d=w,pitch=0,roll=0)=>
    mesh.setMatrixAt(i,m.compose(at.set(x,y,z),q.setFromEuler(e.set(roll,heading,pitch,'YZX')),size.set(max(w,1e-4),max(h,1e-4),max(d,1e-4))));
  mesh.sent=()=>{mesh.instanceMatrix.needsUpdate=true;};
  return mesh;
}
// Follows the place, the direction and the size of each person. The corners of
// the geometry count from the soles of the feet, +X is ahead, +Z the right hand.
export function wear(group,people,geometry,{glow=.25,name='',sway}={}) {
  const mesh=many(group,geometry,max(1,people.length),fabric(glow),name);
  mesh.count=people.length;
  return t=>{
    people.forEach((p,i)=>{
      const k=p.hidden?0:p.size;
      mesh.put(i,p.x,p.y,p.z,p.heading,k,k*p.scale,k,0,sway?sway(p,t,i):0);
    });
    mesh.sent();
  };
}

// A way with corners. at(d) gives the place `d` metres from the start, turning gently.
export function way(points) {
  const from=[0];
  for(let i=2;i<points.length;i+=2)from.push(from.at(-1)+Math.hypot(points[i]-points[i-2],points[i+1]-points[i-1]));
  const length=from.at(-1);
  const spot=(d,out)=>{
    const u=clamp(d,0,length);
    let i=1;
    while(i<from.length-1&&from[i]<u)i++;
    const f=(u-from[i-1])/(from[i]-from[i-1]);
    out.x=lerp(points[i*2-2],points[i*2],f);out.z=lerp(points[i*2-1],points[i*2+1],f);
    return out;
  };
  const a={},b={};
  return {length,at(d,out={},side=0) {
    spot(d-2.2,a);spot(d+2.2,b);
    const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;
    spot(d,out);
    // Half of the corner is cut.
    out.x=out.x*.5+(a.x+b.x)*.25-dz/l*side;out.z=out.z*.5+(a.z+b.z)*.25+dx/l*side;
    out.heading=Math.atan2(-dz,dx);
    return out;
  },
  // Large in the middle, gone at both ends.
  fade:d=>clamp(min(d,length-d)/4,.001,1)};
}
export const wrap=(v,n)=>(v%n+n)%n;

// Names a sound when its moment in a round has just passed.
export function rounds(site,length,list) {
  let last=0;
  return ()=>{
    const now=site.elapsed??0,from=last;
    last=now;
    if(now<=from||now-from>1)return;
    const a=from%length,b=a+(now-from);
    return list.find(([t])=>t>a&&t<=b||t+length>a&&t+length<=b)?.[1];
  };
}

// ------------------------------------------------------------------ sounds
export function thump({ctx,bus,note},t,level,hz=92) {
  note(bus,'sine',t,.4,[hz,hz*.62,hz*.5],.42*level,0,0,.012);
  note(bus,'sine',t,.05,[hz*4,hz*2],.09*level,0,0,.03);
}
export function rattle({ctx,bus,noise,random},t,level,length=.09,hz=2100) {
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  source.buffer=noise;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.7;
  gain.gain.setValueAtTime(.17*level,t);gain.gain.exponentialRampToValueAtTime(.0008,t+length);
  source.connect(filter).connect(gain).connect(bus);source.start(t,random(0,3));source.stop(t+length+.01);
}
// Bronze: a gong at 90 hertz, a kettle at 500.
export function bronze({bus,note},t,hz,level,length=2) {
  for(const [k,v,l] of [[1,1,1],[2.02,.35,.6],[2.94,.16,.35]])note(bus,'sine',t,length*l,[hz*k,hz*k*.998],.11*level*v,0,0,.01);
}
// A reed, or a flute when `soft`.
export function reed({bus,note,horn},t,length,hz,level,soft=false) {
  note(bus,soft?'sine':horn,t,length,[hz*.985,hz*1.006,hz],(soft?.05:.022)*level,.15,.15,.1);
}
export function cheer({ctx,bus,noise,random},t,length,level) {
  for(const [hz,v] of [[620,.5],[1250,.4],[2400,.14]]) {
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=noise;filter.type='bandpass';filter.frequency.setValueAtTime(hz*.85,t);filter.frequency.linearRampToValueAtTime(hz*1.2,t+length*.4);filter.Q.value=2.4;
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.32*v*level,t+length*.3);gain.gain.linearRampToValueAtTime(0,t+length);
    source.connect(filter).connect(gain).connect(bus);source.start(t,random(0,.5));source.stop(t+length+.02);
  }
}
