import * as THREE from 'three';
import { instances } from './street-props.js';

// Illustrative catchments in scene metres, not a real flood warning map.
export const basins=[
  ['Kampung Melayu',3480,4770,860],['Kelapa Gading',7830,-3000,1130],
  ['Pluit',-5130,-7060,970],['Tanah Abang',-3153.5,939.25,480]
];
export function depthAt(x,z,water){
  if(!water)return 0;
  let depth=0;
  for(const [,cx,cz,r] of basins){
    if(Math.abs(x-cx)>r||Math.abs(z-cz)>r)continue;
    depth=Math.max(depth,1-THREE.MathUtils.smoothstep(Math.hypot(x-cx,z-cz),r*.32,r));
  }
  return .36*water*depth;
}
export const floodShader=basins.map(([,x,z,r])=>
  'depth=max(depth,1.-smoothstep('+ (r*.32).toFixed(2)+','+r.toFixed(2)+',distance(position.xz+vHome.xy,vec2('+x.toFixed(2)+','+z.toFixed(2)+'))));').join('\n');

export function runoff(previous,storm,dt){
  return THREE.MathUtils.clamp(previous+dt*(storm?1/12:-1/25),0,1);
}

export function wheelWater(world){
  const spray=instances(world,new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({
    transparent:true,opacity:.63,depthWrite:false}),1400);
  const sheen=instances(world,new THREE.PlaneGeometry().rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({
    blending:THREE.AdditiveBlending,transparent:true,opacity:.27,depthWrite:false}),900);
  function draw(x,y,z,a,moto,id,time,depth,moving,night){
    const c=Math.cos(a),s=Math.sin(a),w=moto?.1:.79;
    for(const side of [-1,1]){
      if(moving)for(let j=0;j<4;j++){
        const t=(time*3+(id%97)*.013+j*.25)%1;
        const u=-(moto?.65:1.46)-1.32*t,v=side*(w+t*(.38+depth));
        const h=t*(1-t)*(.61+depth*4);
        spray.draw(x+c*u+s*v,y+depth+h,z-s*u+c*v,a,.22,.065,.085,0xbde6ed);
      }
      if(night>.08){
        const u=side*(moto?1.5:3.1);
        for(let k=0;k<5;k++){
          const b=u+side*k*.39, v=w*.8*Math.sin(id%10+k*5)*.24;
          sheen.draw(x+c*b+s*v,y+depth+.015,z-s*b+c*v,a,.32,.75-k*.1,1,side>0?0xffdf99:0xfa2515);
        }
      }
    }
  }
  return {draw,begin(){spray.reset();sheen.reset();},end(){spray.commit();sheen.commit();}};
}
