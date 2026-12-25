import * as THREE from 'three';
import { frame } from './street-actors.js';
import { UPPER_HAIL_WAVE, PROFILE_SATPAM, PROFILE_PKL, UPPER_CARRY_TRAY } from './models/human-rig-bat.js';

const pi=Math.PI, smooth=THREE.MathUtils.smoothstep;
const paints=[0xeeeae0,0x29527c,0xaf342c,0xa4b8bc,0x474e58];
export function signalPhase(seconds,x,n,axis){
  const clock=(seconds+Math.floor(Math.abs(x+n)))%56;
  // Separate vehicle phases and a protected crossing at the end of the cycle.
  const t=clock-axis*20;
  return {color:t>=0&&t<15?2:t>=15&&t<17?1:0,clock};
}

export function follow(speed,clearance,desired,dt){
  if(dt<=0)return speed;
  const target=Math.min(desired,Math.sqrt(Math.max(0,6*clearance)));
  return Math.max(0,Math.min(clearance/dt,speed+THREE.MathUtils.clamp(target-speed,-5*dt,2.8*dt)));
}

function arm([x,n,a,w,flow],i,rows){
  const c=Math.cos(a),s=Math.sin(a);
  return {x,z:-n,a,w,c,s,axis:Math.abs(Math.cos(a-rows[0][2]))<.7?1:0,
    incoming:flow!=='+' && flow!=='>' && flow!=='x',
    outgoing:flow!=='-' && flow!=='<' && flow!=='x',
    point:(u,v)=>new THREE.Vector2(x+c*u+s*v,-n-s*u+c*v)};
}

function movement(from,to,moto){
  const lane=r=>r.w*(moto ? .39:.197);
  const start=from.point(0,lane(from)),end=to.point(0,-lane(to));
  const turn=Math.sin(to.a-from.a),uturn=from===to;
  const bend=uturn?from.w*.38:Math.abs(turn)>.48?9:6;
  const curve=new THREE.CubicBezierCurve(start,from.point(-bend,lane(from)),to.point(-bend,-lane(to)),end);
  return {curve,length:curve.getLength(),turn:uturn?1:Math.abs(turn)>.48?Math.sign(turn):0};
}

function junction([x,n,rows]){
  const arms=rows.map(arm);
  for(const r of arms){
    r.moves=[false,true].map(m=>arms
      .filter(to=>r.incoming && to.outgoing && (to!==r || (!m&&r.w>=12)))
      .map(to=>({to,move:movement(r,to,m)})));
  }
  return {x,n,arms,queues:[],crossing:[],serial:0,next:0};
}

function update(j,actors,dt,time,seconds,level,peds,wet){
  const {arms,queues,crossing}=j;
  const clock=signalPhase(seconds,j.x,j.n,0).clock;
  const spacing=level>.52?4:level>.2?3:2;
  if(!level){queues.length=crossing.length=0;}
  function place(r,i,moto,progress){
    const id=j.serial++;
    const out=r.moves[+moto];
    const {to,move}=out[(Math.floor(id/2)+i)%out.length];
    return {id,from:r,to,moto,move,progress,speed:0};
  }
  function draw(v){
    const {from,to,moto,progress:d,move,id}=v;
    let p,a,drift=0;
    if(d<0){
      // Move into the turn lane before the stop line. Bikes filter outside it.
      const shift=!moto&&from.w>=15 ? Math.min(1.85,from.w*(.39-.197)-1.8) : 0;
      drift=shift*smooth(-d,13,33);
      p=from.point(-d,from.w*(moto ? .39:.197)+drift);
      const t=THREE.MathUtils.clamp((-d-13)/20,0,1);
      a=from.a+pi-Math.atan(shift*6*t*(1-t)/20);
    }else if(d<move.length){
      const t=d/move.length,tan=move.curve.getTangentAt(t);
      p=move.curve.getPointAt(t);
      a=Math.atan2(-tan.y,tan.x);
    }else{
      p=to.point(d-move.length,-to.w*(moto ? .39:.197));
      a=to.a;
    }
    const turn=d< -13 && drift?1:d<move.length&&d> -24?move.turn:0;
    actors.vehicle(moto?id%2?'moto':'motoOjol':id%3?'mpv':'car',p.x,1.23,p.y,a,
      moto?0x159a58:paints[id%5],v.braking,turn);
  }
  for(let k=crossing.length-1;k>=0;k--){
    const v=crossing[k];
    v.speed=follow(v.speed,Infinity,(v.move.turn?6:9)*wet,dt);
    v.progress+=dt*v.speed;
    v.braking=false;
    if(v.progress>v.move.length+28)crossing.splice(k,1);
    else draw(v);
  }
  // A slow turn in rain may finish late. Begin at the kerb, never midway
  // across the road, and skip this crossing if the safe window is too short.
  if(clock<41||clock>=55)j.walkStart=null;
  else if(j.walkStart==null&&!crossing.some(v=>v.progress<v.move.length+2)){
    j.walkStart=clock<42?41:clock<46?clock:null;
  }
  const walk=j.walkStart!=null;
  const start=j.next;
  for(let index=0;index<arms.length;index++){
    const i=(start+index)%arms.length,r=arms[i];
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
    if(!level)continue;
    for(const moto of j.bikesFirst?[true,false]:[false,true]){
      if((moto&&r.w<11)||!r.moves[+moto].length)continue;
      const key=i*2+Number(moto);
      const lane=queues[key]??=[];
      const stop=moto?2.1:3.64,gap=moto?3.05:6.42;
      if(!lane.length)lane.push(place(r,i,moto,lane.started?-27:-stop));
      lane.started=true;
      if(lane.length<spacing && lane.at(-1).progress> -27+gap)lane.push(place(r,i,moto,-27));
      const first=lane[0];
      // Reserve the conflict area until the previous turning car has cleared it.
      const busy=crossing.some(v=>v.progress<v.move.length+2 &&
        (v.from!==r || v.to===first.to || v.move.turn!==first.move.turn));
      const green=light.color===2&&!busy;
      for(const [k,v] of lane.entries()){
        const room=k?lane[k-1].progress-gap-v.progress:green?Infinity:-stop-v.progress;
        const old=v.speed;
        v.speed=follow(old,room,wet*(moto?8:7)*(1-.38*level),dt);
        v.braking=v.speed<old||v.speed<.3;
        v.progress+=v.speed*dt;
        draw(v);
      }
      if(first.progress>=-stop+.001 && green){
        crossing.push(lane.shift());
        j.next=(i+1)%arms.length;
        j.bikesFirst=!moto;
      }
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
    begin(view,actors,dt,time,seconds,level,peds,wet,day,slowdown,following=false){
      active.length=0;
      if(following || view.height>(view.eco?175:330))return;
      for(const j of sites){
        if(!view.visible(j.x,2,-j.n,47,false))continue;
        if(active.some(o=>Math.hypot(o.x-j.x,o.n-j.n)<85))continue;
        if(day==='cfd'&&Math.abs(j.x+1340)<75&&-j.n>-250&&-j.n<3300)continue;
        active.push(j);
        update(j,actors,dt,time,seconds,level,peds,wet*(slowdown?.(j.x,-j.n)??1));
      }
    },
    covers(x,z){
      for(const j of active){
        if(Math.abs(x-j.x)>55||Math.abs(z+j.n)>55)continue;
        if(Math.hypot(x-j.x,z+j.n)<16)return true;
        for(const r of j.arms){
          const dx=x-r.x,dz=z-r.z,along=dx*r.c-dz*r.s;
          if(along>=-12&&along<29&&Math.abs(dx*r.s+dz*r.c)<r.w*.5+.6)return true;
        }
      }
      return false;
    }
  };
}
