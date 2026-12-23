import * as THREE from 'three';

// Lightning of a storm. A strike is one bolt with a few branches and two soft
// pulses of light, never more than three in a second. The thunder follows with
// a delay that grows with the distance to the camera.
export const LIFE=.75;
export function pulse(age,calm=false){
  if(age<0||age>LIFE)return 0;
  if(calm)return .4*Math.sin(Math.PI*age/LIFE);
  const hit=(t,level,fade)=>age<t?0:level*Math.min(1,(age-t)/.025)*Math.exp(-(age-t)/fade);
  return Math.min(1,hit(0,1,.09)+hit(.36,.6,.13));
}

// Points from the cloud to the ground, then side branches that end in the air.
export function boltPath(height,random=Math.random){
  const paths=[],walk=(x,y,z,end,reach,steps)=>{
    const points=[[x,y,z]],drop=(y-end)/steps;
    let dx=(random()-.5)*reach,dz=(random()-.5)*reach;
    for(let i=1;i<=steps;i++){
      dx=dx*.45+(random()-.5)*reach;dz=dz*.45+(random()-.5)*reach;
      x+=dx;z+=dz;y=i===steps?end:y-drop*(.75+.5*random());
      y=Math.max(end,y);
      points.push([x,y,z]);
    }
    paths.push(points);
    return points;
  };
  const trunk=walk(0,height,0,0,height*.075,15);
  // The foot of the trunk is the origin, so that a bolt strikes where it is put.
  const [fx,,fz]=trunk.at(-1);
  for(const p of trunk){p[0]-=fx*(1-p[1]/height);p[2]-=fz*(1-p[1]/height);}
  for(let i=0;i<4;i++){
    const [x,y,z]=trunk[3+Math.floor(random()*8)];
    walk(x,y,z,y*(.35+.4*random()),height*.085,5);
  }
  return paths;
}

const COUNT=36;
export function createLightning(scene,{calm=false,random=Math.random}={}){
  const rod=new THREE.CylinderGeometry(1,1,1,5,1,true);
  const paint=(color,opacity)=>new THREE.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending});
  const white=paint(0xffffff,1);
  // Plain white also shows in front of pale clouds and walls.
  white.blending=THREE.NormalBlending;
  const core=new THREE.InstancedMesh(rod,white,COUNT),halo=new THREE.InstancedMesh(rod,paint(0x7f9cff,.24),COUNT);
  const ground=new THREE.Mesh(new THREE.CircleGeometry(1,28).rotateX(-Math.PI/2),paint(0xa9bcff,.2));
  const group=new THREE.Group();
  group.name='Petir';group.visible=false;
  core.frustumCulled=halo.frustumCulled=false;
  halo.renderOrder=7;core.renderOrder=8;ground.renderOrder=6;
  group.add(core,halo,ground);scene.add(group);
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),a=new THREE.Vector3(),b=new THREE.Vector3(),mid=new THREE.Vector3(),size=new THREE.Vector3(),up=new THREE.Vector3(0,1,0),ahead=new THREE.Vector3();
  let age=Infinity,wait=1.2,thunderAt=Infinity,clock=0,loud=0;

  function strike(camera,target,height,street){
    // Behind the subject in the direction of view, so the bolt stays in frame.
    camera.getWorldDirection(ahead).setY(0);
    if(ahead.lengthSq()<1e-6)ahead.set(0,0,-1);
    ahead.normalize();
    const far=street?260+420*random():height*(.05+.4*random()),side=(random()-.5)*(street?far*.8:height*.85);
    const from=street?camera.position:target;
    group.position.set(from.x+ahead.x*far-ahead.z*side,0,from.z+ahead.z*far+ahead.x*side);
    const top=street?420:THREE.MathUtils.clamp(height*1.1,140,2600);
    const width=(street?.9:Math.max(.35,height*.0032));
    let n=0;
    for(const [k,path] of boltPath(top,random).entries())for(let i=1;i<path.length&&n<COUNT;i++,n++){
      a.fromArray(path[i-1]);b.fromArray(path[i]);
      mid.addVectors(a,b).multiplyScalar(.5);b.sub(a);
      const length=b.length()||1e-3,r=width*(k?.5:1);
      q.setFromUnitVectors(up,b.divideScalar(length));
      core.setMatrixAt(n,m.compose(mid,q,size.set(r,length*1.02,r)));
      halo.setMatrixAt(n,m.compose(mid,q,size.set(r*4.5,length*1.05,r*4.5)));
    }
    core.count=halo.count=n;
    core.instanceMatrix.needsUpdate=halo.instanceMatrix.needsUpdate=true;
    ground.scale.setScalar(width*34);ground.position.y=2;
    const distance=group.position.distanceTo(camera.position);
    age=0;
    thunderAt=clock+Math.min(3.2,.15+distance/700);
    loud=THREE.MathUtils.clamp(1.1-distance/6000,.35,1);
  }
  return {
    group,
    // Returns the brightness of the flash; `thunder` is called when it is heard.
    update(dt,storm,{camera,target,height,street=false},thunder){
      clock+=dt;age+=dt;
      if(clock>=thunderAt){thunderAt=Infinity;if(storm)thunder?.(loud);}
      if(!storm){wait=1.2;age=Infinity;group.visible=false;return 0;}
      wait-=dt;
      if(wait<=0){strike(camera,target,height,street);wait=4+7*random();}
      const level=pulse(age,calm);
      group.visible=level>.02&&height<9000;
      core.material.opacity=Math.min(1,level*2.6);
      halo.material.opacity=.45*level;ground.material.opacity=.28*level;
      return level;
    }
  };
}
