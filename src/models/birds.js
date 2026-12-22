import * as THREE from 'three';
import { commitInstances } from '../viewport.js';

const flock=14,life=5.2;

function birdGeometry(){
  // Body along local X. The wing tips carry the flapping weight.
  const p=[-.5,0,0, .5,0,-.09, .5,0,.09,
    .16,.02,0, -.24,.02,0, -.08,.02,-.95,
    .16,.02,0, -.08,.02,.95, -.24,.02,0];
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geo.setAttribute('aTip',new THREE.Float32BufferAttribute([0,0,0,0,0,1,0,1,0],1));
  return geo;
}

// Birds leave a tapped tree, circle once and disappear.
export function createBirds(world){
  const uTime={value:0};
  const material=new THREE.MeshBasicMaterial({color:0xf4f1e6,side:THREE.DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.uniforms.uTime=uTime;
    shader.vertexShader='uniform float uTime;\nattribute float aTip;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ntransformed.y += aTip*.75*sin(uTime*17.+float(gl_InstanceID)*1.7);');
  };
  const mesh=new THREE.InstancedMesh(birdGeometry(),material,flock*3);
  mesh.name='Burung';
  mesh.count=0;
  mesh.visible=false;
  world.add(mesh);
  const groups=[],matrix=new THREE.Matrix4(),size=new THREE.Vector3();
  return {
    mesh,
    scare(at,height){
      if(groups.length===3)groups.shift();
      // Wider views need larger birds to stay readable.
      const scale=THREE.MathUtils.clamp(height/70,1.1,15);
      groups.push({t:0,scale,birds:Array.from({length:flock},(_,i)=>({
        x:at.x,y:at.y,z:at.z,wait:Math.random()*.35,turn:(Math.random()-.5)*1.1,
        a:i/flock*6.283+Math.random()*.4,speed:7+Math.random()*4,rise:3.4+Math.random()*2.6}))});
    },
    update(dt){
      if(!groups.length)return;
      uTime.value+=dt;
      mesh.count=0;
      for(let g=groups.length-1;g>=0;g--){
        const {birds,scale}=groups[g],t=groups[g].t+=dt;
        if(t>=life){groups.splice(g,1);continue;}
        const fade=Math.min(1,(life-t)/.8);
        for(const b of birds){
          if(t<b.wait)continue;
          b.a+=b.turn*dt;
          const v=b.speed*scale**.7*dt;
          b.x+=Math.cos(b.a)*v;b.z-=Math.sin(b.a)*v;
          b.y+=b.rise*scale**.7*dt*Math.max(.15,1-t/3.6);
          const s=scale*fade;
          mesh.setMatrixAt(mesh.count++,matrix.makeRotationY(b.a).scale(size.set(s,s,s)).setPosition(b.x,b.y,b.z));
        }
      }
      commitInstances(mesh);
    }
  };
}
