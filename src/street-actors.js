import * as THREE from 'three';
import { commitInstances } from './viewport.js';
import { makePeople, sight } from './pedestrians.js';
import { createHumanGeometry, generateContinuousHumanTraits, packAgeBuildRain,
  CLIP_WALK, CLIP_IDLE, CLIP_JOG, CLIP_STRIDE_CYCLE_M, UPPER_UMBRELLA, UPPER_HAIL_WAVE, PROFILE_RESIDENT } from './models/human-rig-bat.js';

import { instances, umbrellas } from './street-props.js';

// All nearby intersections, platforms and shops share the same instance buffers.
export function streetActors(world){
  const capacity=420;
  const batch=makePeople(world,capacity,createHumanGeometry());
  const {people,shadows,attrs:[anim,upper,meta]}=batch;
  people.name='Penumpang dan aktivitas jalan';
  const boxes=instances(world,new THREE.BoxGeometry(),new THREE.MeshLambertMaterial(),1700);
  const lights=instances(world,new THREE.BoxGeometry(),new THREE.MeshBasicMaterial(),860);
  const rounds=instances(world,new THREE.SphereGeometry(.5,12,8),new THREE.MeshLambertMaterial(),180);
  const rainGear=umbrellas(world,capacity);
  const m=new THREE.Matrix4(),size=new THREE.Vector3(),color=new THREE.Color();
  const traits=new Map();
  let fleet,time,wet,view,density,greeting;
  function begin(v,f,t,r,d){
    view=v;fleet=f;time=t;wet=r;density=d;
    people.count=shadows.count=0;
    boxes.reset();lights.reset();rounds.reset();rainGear.reset();
  }
  function person(seed,x,y,z,a,travel=null,gesture=0,profile=PROFILE_RESIDENT,clip,outdoors=true,shirt){
    const i=people.count;
    if(i>=(view.eco?150:capacity)||!density||view.eye&&view.beyond(x,z,sight)||!view.visible(x,y+1,z,1.6,false))return;
    if(profile===PROFILE_RESIDENT && (seed*37%100)>=Math.min(100,density*680))return;
    const key=profile*1024+(seed&1023);
    if(!traits.has(key))traits.set(key,generateContinuousHumanTraits(key,0,profile,.5,false));
    const p=traits.get(key);
    if(greeting){
      if(time>greeting.until||time<greeting.until-3)greeting=null;
      else if(Math.hypot(x-greeting.x,z-greeting.z)<.7){
        gesture=UPPER_HAIL_WAVE;greeting.x=x;greeting.z=z;
      }
    }
    const umbrella=wet&&clip!==CLIP_JOG&&outdoors&&profile===PROFILE_RESIDENT&&seed%3!==0;
    if(umbrella)rainGear.draw(x,y,z,a,p.scaleY,seed);
    const action=clip??(travel===null?CLIP_IDLE:CLIP_WALK);
    const cycle=CLIP_STRIDE_CYCLE_M[action];
    const phase=cycle&&travel!==null?travel/(cycle*p.scaleY):time*.45;
    anim.setXYZW(i,action,(phase+(seed%47)/47)%1,0,0);
    upper.setXYZW(i,umbrella?UPPER_UMBRELLA:gesture,1,0,0);
    meta.setXYZW(i,p.seed24,packAgeBuildRain(p.ageNorm,p.buildNorm,wet&&outdoors?1:0),p.traitWord,1);
    people.setMatrixAt(i,m.makeRotationY(a).scale(size.set(p.scaleX,p.scaleY,p.scaleZ)).setPosition(x,y,z));
    people.setColorAt(i,shirt?color.setHex(shirt):color.fromArray(p.rgb));
    shadows.setMatrixAt(i,m.makeScale(1.28,1,.9).setPosition(x,y+.02,z));
    shadows.count=++people.count;
  }
  function vehicle(type,x,y,z,a,tint,brake=false,turn=0,beacon=0){
    if(!view.visible(x,y+1,z,8,false))return;
    fleet.draw({type,color:color.setHex(tint),i:2,travel:time*6},m.makeRotationY(a).setPosition(x,y,z));
    const moto=type.startsWith('moto');
    const l=type==='busSingle'?5.78:type==='truckFire'?4.1:moto ? .98:type==='ambulance'?2.7:2.34;
    const w=moto ? .19:l>3?1:.71,c=Math.cos(a),s=Math.sin(a);
    function lamp(u,h,v,paint,width){
      lights.draw(x+c*u+s*v,y+h,z-s*u+c*v,a,.17,.16,width,paint);
    }
    if(brake)for(const side of [-1,1])lamp(-l,.84,side*w,0xff1911,.34);
    if(turn&&time%1<.52)for(const side of [-1,1])lamp(side*l,1,turn*w,0xffac0d,.22);
    if(beacon)lamp(l*.65,beacon,Math.sin(time*17)>0 ? .39:-.39,Math.sin(time*17)>0?0xff2020:0x168cff,.65);
  }
  function end(){
    for(const mesh of [people,shadows])commitInstances(mesh);
    for(const attr of batch.attrs)if(people.count){
      attr.clearUpdateRanges();attr.addUpdateRange(0,people.count*4);attr.needsUpdate=true;
    }
    boxes.commit();lights.commit();rounds.commit();rainGear.commit();
  }
  // The tapped person waves. Follow them if they are walking.
  const greet=(x,z)=>{greeting={x,z,until:time+2.4};};
  return {begin,greet,person,vehicle,round:rounds.draw,box:boxes.draw,light:lights.draw,end};
}

// Rotate an activity with its road or platform. Local +Z is to the right.
export function frame(actors,x,y,z,a){
  const c=Math.cos(a),s=Math.sin(a);
  const local=draw=>(u,h,v,turn,...rest)=>draw(x+c*u+s*v,y+h,z-s*u+c*v,a+turn,...rest);
  const moving=draw=>(id,u,h,v,turn,...rest)=>draw(id,x+c*u+s*v,y+h,z-s*u+c*v,a+turn,...rest);
  return {round:local(actors.round),box:local(actors.box),light:local(actors.light),person:moving(actors.person),vehicle:moving(actors.vehicle)};
}
