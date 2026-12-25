import * as THREE from 'three';
import { frame } from './street-actors.js';
import { UPPER_HAIL_WAVE, PROFILE_SATPAM, PROFILE_PKL, UPPER_CARRY_TRAY } from './models/human-rig-bat.js';

const pi=Math.PI, smooth=THREE.MathUtils.smoothstep;
export function signalPhase(seconds,x,n,axis){
  const clock=(seconds+Math.floor(Math.abs(x+n)))%56;
  // Separate vehicle phases and a protected crossing at the end of the cycle.
  const t=clock-axis*20;
  return {color:t>=0&&t<15?2:t>=15&&t<17?1:0,clock};
}

function arm([x,n,a,w],i,rows){
  const c=Math.cos(a),s=Math.sin(a);
  return {x,z:-n,a,w,c,s,axis:Math.abs(Math.cos(a-rows[0][2]))<.7?1:0};
}

function junction([x,n,rows]){
  const arms=rows.map(arm);
  return {x,n,arms};
}

function update(j,actors,time,seconds,level,peds,occupied){
  const {arms}=j;
  const clock=signalPhase(seconds,j.x,j.n,0).clock;
  // A slow turn in rain may finish late. Begin at the kerb, never midway
  // across the road, and skip this crossing if the safe window is too short.
  if(clock<41||clock>=55)j.walkStart=null;
  else if(j.walkStart==null&&!occupied(j)){
    j.walkStart=clock<42?41:clock<46?clock:null;
  }
  const walk=j.walkStart!=null;
  for(const [i,r] of arms.entries()){
    const light=signalPhase(seconds,j.x,j.n,r.axis);
    const local=frame(actors,r.x,1.24,r.z,r.a);
    for(const side of [-1,1]){
      const z=side*(r.w/2+.48);
      local.box(-2,.98,z,0,.11,1.96,.11,0x353f46);
      local.light(-2,1.93,z,0,.3,.28,.27,walk?0x19ff69:0xff3520);
      if(peds)for(let k=0;k<2;k++){
        const t=walk?THREE.MathUtils.clamp((clock-j.walkStart-k*.63)/(53.4-j.walkStart),0,1):0;
        const dist=(r.w+1.65)*t;
        local.person(200+i*7+k+(side+1)*2,-1.62+side*.56+k*.42,0,side*(r.w/2+.82-dist),
          side*pi/2,walk&&t>0&&t<1?dist:null);
      }
    }
    if(peds && level && i===0){
      const u=-8+2.5*Math.sin(time*.37),v=r.w*.5+(light.color===0&&!walk?-.37:.67);
      local.person(674,u,0,v,Math.cos(time*.37)>0?0:pi,time*.75,UPPER_CARRY_TRAY,PROFILE_PKL);
      local.box(u,1.01,v-.31,0,.73,.14,.43,0xdc4a26);
      for(let k=-2;k<=2;k++)local.box(u+k*.13,1.19,v-.31,0,.09,.25,.09,k%2?0x50cfe0:0xffad22);
    }
  }
  if(level&&peds&&arms.length>=3){
    const r=arms[0],a=frame(actors,r.x,1.23,r.z,r.a);
    a.person(500,1.45,0,r.w/2+.75,pi/2, null,UPPER_HAIL_WAVE,PROFILE_SATPAM);
    a.box(1.45,1.24,r.w/2+.53,0,.45,.39,.08,0xd7ff3f);
    a.light(1.45+.28*Math.sin(time*4),1.94,r.w/2+.5,0,.055,.38,.07,0xff7738);
  }
}

export function junctions(signals){
  const sites=signals.filter(([,,arms])=>arms.length>=3).map(junction);
  const active=[];
  return {
    // Junctions of a region, while it is loaded. Returns what takes them away.
    add(rows){
      const more=rows.filter(([,,arms])=>arms.length>=3).map(junction);
      sites.push(...more);
      return ()=>{for(const j of more)sites.splice(sites.indexOf(j),1);};
    },
    begin(view,actors,time,seconds,level,peds,day,vehicles=[],following=false){
      active.length=0;
      // Pedestrians wait for a slow turn to finish.
      const occupied=j=>vehicles.some(v=>v.speed>.4&&Math.abs(v.x-j.x)<13&&Math.abs(v.n-j.n)<13&&v.y<3);
      if(following || view.height>(view.eco?175:330))return;
      for(const j of sites){
        if(!view.visible(j.x,2,-j.n,47,false))continue;
        if(active.some(o=>Math.hypot(o.x-j.x,o.n-j.n)<85))continue;
        if(day==='cfd'&&Math.abs(j.x+1340)<75&&-j.n>-250&&-j.n<3300)continue;
        active.push(j);
        update(j,actors,time,seconds,level,peds,occupied);
      }
    }
  };
}
