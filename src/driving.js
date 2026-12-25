import { footprint } from './traffic-space.js';
import { joinPose, junctionCurve, project, remaining, sampleLane, toExit } from './traffic-routes.js';
import { progress } from './road-graph.js';
import { away, follow, hired, temperOf } from './trips.js';
import { roadWidths } from './jakpus.js';
import { frame } from './street-actors.js';
import { doors, exchange } from './boarding.js';

const clamp=t=>Math.min(1,Math.max(0,t));
const ease=t=>clamp(t)**2*(3-2*clamp(t));
const service=type=>type==='angkot'||type==='mikro';
const heavy=/^(semi|truck|busCoach)/;

export function driver(v,type){
  v.type=type;
  [v.l,v.w]=footprint(type);
  v.emergency=type==='ambulance'||type==='truckFire'||type==='patwal';
  const style=((v.id>>>8)%101)/100;
  const t=v.temper=temperOf(v.id,type);
  v.factor=v.emergency?1.18:(.92+style*.14)*t.pace;
  v.headway=(1.08-style*.22)*t.gap*(v.owner.moto?.75:1);
  v.accel=(v.l>4?1.6:v.owner.moto?3.6:2.2+style*.6)*t.push;
  v.mileage=0;v.shift=0;v.wait=0;v.nextChange=0;v.check=0;
  v.pickup=service(type)?18+v.id%55:Infinity;
}

// The next place to leave the lane. Forks on the way are open to everyone, those
// marked must are where the lane ends. The choice holds until the plan is cleared.
export function choose(v,p,s=v.s,closed){
  if(v.plan===p.forks&&v.exit?.path.first!==undefined)return;
  if(v.plan===p.forks&&!v.exit&&p.forks)return;
  v.exit=null;v.plan=p.forks;
  if(!p.forks)return;
  const now=progress(p,s)+(v.join?v.join.start+v.join.after-progress(p,s):0),big=heavy.test(v.type);
  const shut=l=>{const q=sampleLane(l.path,Math.min(l.path.d.at(-1),Math.max(0,l.at+14*l.path.dir)),{});return closed(q.x,q.n,v.y);};
  const price=(l,i)=>(closed&&shut(l)||l.path.dead?40:0)+l.cost*.8+away(v,l.ux,l.un)*3+(big&&l.path.cls>2?9:0)+(l.path.slow&&!v.slow?9:0)+
    (l.path.forks===undefined||l.path.exits||l.path.forks.length?0:3)+((Math.imul(v.id+i*7919+(v.legs??0)*31,1664525)+Math.imul(now|0,2654435761)>>>8)&255)/160;
  for(const f of p.forks){
    if(f.s<now+(f.must?.01:11)&&!(f.must&&f.s>p.d.at(-1)-.02))continue;
    let best,low=Infinity;
    f.links.forEach((l,i)=>{
      if(l.path.first===undefined)return;
      const c=price(l,i);
      if(c<low){low=c;best=l;}
    });
    if(!f.must){
      if(!best||v.slow||v.emergency&&!v.trip?.to)continue;
      if(low>39)continue;
      const q=sampleLane(p,p.dir>0?Math.min(f.s+8,p.d.at(-1)):Math.max(p.d.at(-1)-f.s-8,0),{});
      if(low>away(v,q.ux*p.dir,q.un*p.dir)*3+.9)continue;
    }
    if(best){v.exit=best;best.curve??=junctionCurve(p,best);}
    if(best||f.must)return;
  }
}

// Whether the queue in the next street reaches back to the junction.
function occupied(v,{path,at,curve}){
  const from=progress(path,at),to=from+curve.after+2*v.l+2;
  return !!path.cars?.some(o=>{
    if(o===v||o.speed>1||o.drawn===undefined||o.rest!==undefined)return false;
    const t=progress(path,o.s);
    return t>from&&t-o.l<to&&Math.hypot(o.x-v.x,o.n-v.n)<60;
  });
}

// Look far enough past the front axle to brake before a bend.
export function curveLimit(p,s,v){
  const dist=remaining(p,s),look=Math.min(17,dist);
  if(look<1)return 18;
  const q=sampleLane(p,s+look*p.dir,{});
  const turn=Math.abs(Math.atan2(v.ux*q.un-v.un*q.ux,v.ux*q.ux+v.un*q.un));
  return Math.sqrt(2.6*look/Math.max(.01,turn));
}

function decide(v,p,space,left){
  if(!p.parallel?.length || p.slow || p.ramp || left<45 || v.join || v.change ||
    v.mileage<v.nextChange || v.stop || v.shift)return;
  const filter=p.moto && v.gap<14 && v.leader.speed<4;
  const pass=!p.moto && (v.closed!=null || v.gap<22 && v.leader.speed<v.cruise*v.temper.eager);
  if(!filter&&!pass&&!v.yielding)return;
  let offset=0,to;
  if(filter){
    // Only use the gap between two parallel queues on the same carriageway.
    if(p.parallel.length!==2 || !p.parallel.every(q=>q.cars?.some(o=>
      o.speed<4 && Math.hypot(o.x-v.x,o.n-v.n)<16)))return;
    const [a,b]=p.parallel;
    if(Math.abs(a.off-b.off)<3.5)return;
    offset=((a.off+b.off)*.5-p.off)*p.dir;
  }else{
    if(p.moto)return;
    to=p.parallel.find(q=>q.first!==undefined && Math.abs(p.off-q.off)<4.2);
    if(!to)return;
    offset=(to.off-p.off)*p.dir;
    if(v.yielding && offset<0)return;
  }
  // Reserve room ahead and behind throughout the lateral manoeuvre.
  const gap={ux:v.ux,un:v.un,y:v.y,l:v.l+4,w:v.w+.08};
  for(const f of [.5,1])for(const ahead of [0,8,14]){
    gap.x=v.x-v.un*p.dir*offset*f+v.ux*p.dir*ahead;
    gap.n=v.n+v.ux*p.dir*offset*f+v.un*p.dir*ahead;
    if(space.blocker(gap,v,false) || space.closed?.(gap.x,gap.n,v.y))return;
  }
  v.change={offset,to,start:v.mileage,span:filter?9:14};
}

// Probe the actual bend, not just the tangent. A long vehicle can sweep
// across an adjacent queue before its centre reaches the turn.
function previewSpeed(v,p,space,goal){
  const probe={l:v.l,w:v.w,y:v.y};
  for(const step of [1.5,4,8,13,20,28]){
    if(step>v.speed*v.speed/5+5 || step>=remaining(p,v.s))break;
    const s=v.s+step*p.dir;
    sampleLane(p,s,probe);
    position(v,p,s,probe);
    const o=space.blocker(probe,v,false);
    if(!o)continue;
    const dot=(probe.ux*o.ux+probe.un*o.un)*v.dir*o.dir;
    const speed=Math.max(0,dot)*o.speed;
    if(Number.isFinite(speed))goal=Math.min(goal,Math.sqrt(speed*speed+5*Math.max(0,step*.65-.8)));
    break;
  }
  return goal;
}

export function drive(v,p,space,cruise,dt,level,interval){
  choose(v,p,v.s,space.closed);
  const left=toExit(v,p,v.s),previous=v.speed;
  v.turn=0;
  v.cruise=p.slow||v.slow?Math.min(3.2,cruise):cruise*v.factor;
  // Nobody on board: roll along slowly and look for a fare.
  if(v.trip?.task==='cari')v.cruise*=.72;
  if(v.emergency && level<.95)v.cruise=Math.max(8,v.cruise);
  if(!Number.isFinite(v.speed))v.speed=v.cruise;
  if(v.back>0){
    v.brake=true;v.speed=0;
    const room=Math.max(0,progress(p,v.s)-.01);
    if(room<.02){v.back=0;return 0;}
    return -Math.min(v.back,dt*1.05,room);
  }
  if(v.hold>0){
    v.hold-=dt;v.speed=0;v.brake=true;
    return 0;
  }
  v.check-=dt;
  if(v.check<=0){
    const safe=space.pace(v,Math.min(v.cruise,curveLimit(p,v.s,v)));
    v.limit=v.speed>3?previewSpeed(v,p,space,safe):safe;
    v.check=interval*(.8+(v.id%41)*.01);
    follow(v,space.find);
    if(!v.exit && left<25)v.plan=null;
    v.full=!!v.exit&&left<34&&occupied(v,v.exit);
    if(v.mileage>6)decide(v,p,space,left);
  }
  let goal=Math.min(v.cruise,v.limit);
  // Keep the junction free. Those already on it drive on.
  // The hurried squeeze in first when the queue ahead does not move.
  const inside=!!v.join || left<v.l+(p.moto?1:3);
  v.held=v.full && !inside && v.speed<.3 && !v.signal?(v.held??0)+dt:0;
  if(v.held>(v.temper.patience<9?9:16)+v.id%7)v.barge=v.mileage+left+6;
  if(v.barge>v.mileage)v.full=false;
  if(v.full && !inside)goal=Math.min(goal,Math.sqrt(5*Math.max(0,left-v.l-5)));
  // Standing still for no visible reason: others wait for this driver while
  // this one waits for them. After a while someone takes the initiative.
  v.idle=v.speed<.3 && !v.signal && v.stopDistance==null && v.closed==null && !(v.stop?.elapsed>0 && v.stop.elapsed<v.stop.time) && (v.exit || left>v.l+3) &&
    !(v.leader && v.gap<3 && v.leader.leader!==v) && !(v.full && !inside)?(v.idle??0)+dt:v.speed>.3?0:Math.max(0,(v.idle??0)-dt*.5);
  if((v.idle>8+v.id%5 || v.wait>18+v.id%5) && !(v.squeeze>v.mileage)){v.squeeze=v.mileage+2*v.l+8;v.idle=0;}
  // Nowhere to go on: wait at the end of the road instead of vanishing.
  if(!v.exit)goal=Math.min(goal,Math.sqrt(4*Math.max(0,left-v.l-1)));
  v.fret=v.speed<.6&&!v.signal&&v.leader&&v.gap<6?(v.fret??0)+dt:0;
  if(v.exit && space.mustYield(v,left)){
    v.queueTime=(v.queueTime||0)+dt;
    goal=Math.min(goal,Math.sqrt(5.8*Math.max(0,left-v.l-7)));
  }else v.queueTime=0;
  if(v.exit && Math.abs(v.exit.turn)>.32){
    const corner=Math.max(3,7-Math.abs(v.exit.turn)*1.9);
    goal=Math.min(goal,Math.sqrt(corner*corner+5*Math.max(0,left-10)));
    if(left<24)v.turn=Math.sign(v.exit.turn);
  }
  let offset=0;
  if(v.change){
    const m=v.change,t=(v.mileage-m.start)/m.span;
    offset=m.offset*ease(t);
    v.turn=Math.sign(m.offset);
    // Bikes return to their lane after filtering at walking speed.
    if(!m.to){
      goal=Math.min(goal,4.2);
      if(t>=2){offset*=1-ease(t-2);v.turn=-v.turn;}
      if(t>=3){v.change=null;v.nextChange=v.mileage+22;}
    }
  }else if(!p.heights && !p.ramp && !p.slow && left>12 && !v.join){
    const margin=Math.max(0,roadWidths[p.cls]/2-p.off*p.dir-v.w-.35);
    if(v.yielding){
      offset=Math.min(margin,2.7);
      goal=Math.min(goal,3);
    }
    if(!v.stop && v.mileage>=v.pickup && left>50 && (margin>1||p.moto&&hired(v.type)) && (p.cls>=3||hired(v.type)&&p.cls) &&
      !p.parallel?.some(q=>q.off*p.dir>p.off*p.dir)){
      v.stop={at:v.mileage+16,offset:Math.min(2.4,margin),elapsed:0,
        // One in four minibuses waits until more seats are taken.
        time:service(v.type)&&(v.id+(v.mileage|0))%4===0?18:hired(v.type)?8:6};
    }
    if(v.stop){
      const stop=v.stop,dist=stop.at-v.mileage;
      if(dist<=.12)stop.elapsed+=dt;
      if(stop.elapsed<stop.time)goal=Math.min(goal,Math.sqrt(5*Math.max(0,dist)));
      offset=stop.offset*ease(1-dist/16)*(1-ease(-dist/12));
      if(dist< -12){
        v.stop=null;v.pickup=v.mileage+160+v.id%120;
        if(hired(v.type)){v.pickup=Infinity;v.trip.done=true;}
      }
    }
  }
  if(v.clearance>v.mileage && !v.change && !v.stop)offset=v.shift;
  if(v.signal?.stopped)goal=0;
  // The road is taken further on, by a crash or a gathering.
  if(v.closed!=null && !v.change && !v.join)goal=Math.min(goal,Math.sqrt(5*Math.max(0,v.closed-v.l-2)));
  if(v.stopDistance!=null)goal=Math.min(goal,Math.sqrt(6*Math.max(0,v.stopDistance-v.l-2)));
  v.stopDistance=null;
  if(v.yielding && !v.change)goal=Math.min(goal,4);
  if(Math.abs(offset-v.shift)>.08)v.turn=Math.sign(offset-v.shift);
  const speed=Math.max(0,v.speed+Math.max(-4.8*dt,Math.min(v.accel*dt,goal-v.speed)));
  v.brake=speed<previous-.01 || speed<.35;
  v.speed=speed;
  const curve=v.join??(v.exit&&left<v.exit.curve.before?v.exit.curve:null);
  let advance=speed*dt/(curve?.rate??1);
  if(!v.exit && advance>left-.1){advance=Math.max(0,left-.1);v.speed=0;}
  v.nextShift=v.shift+Math.max(-advance*.52,Math.min(advance*.52,offset-v.shift));
  return advance;
}

export function position(v,p,s,out){
  const left=toExit(v,p,s),start=progress(p,s)-(v.join?.start??0);
  if(v.join && start<v.join.after)joinPose(v.join,start,p.dir,out);
  else if(v.exit && left<v.exit.curve.before)joinPose(v.exit.curve,-left,p.dir,out);
  if(v.shift||v.nextShift){
    const {ux,un}=out;
    out.x-=un*v.nextShift*p.dir;out.n+=ux*v.nextShift*p.dir;
    const a=Math.atan2(v.nextShift-v.shift,Math.max(.5,Math.abs(s-v.s)));
    out.ux=ux*Math.cos(a)-un*Math.sin(a);
    out.un=un*Math.cos(a)+ux*Math.sin(a);
  }
}

export function arrive(v,p,s){
  if(v.back>0){
    v.back-=Math.abs(s-v.s);
    if(v.back<.01 || s<.02 || s>p.d.at(-1)-.02){v.back=0;v.hold=1.2;}
  }else v.mileage+=Math.abs(s-v.s);
  v.s=s;v.shift=v.nextShift;
  if(v.join && progress(p,s)-v.join.start>=v.join.after)v.join=null;
  let next,at;
  if(v.exit && toExit(v,p,s)<.0001){
    next=v.exit.path;
    const end=next.d.at(-1);
    at=Math.min(end-.00001,Math.max(.00001,v.exit.at));
    v.join=v.exit.curve;
    v.exit=null;
  }else if(v.change?.to && v.mileage-v.change.start>=v.change.span &&
    Math.abs(v.shift-v.change.offset)<.05){
    next=v.change.to;
    at=project(next,v.x,v.n,s);
    v.nextChange=v.mileage+30;
    v.exit=null;
  }
  if(!next)return;
  v.change=null;v.shift=v.nextShift=0;
  if(v.dir!==next.dir){v.ux=-v.ux;v.un=-v.un;}
  v.owner=next;v.dir=next.dir;v.s=at;v.segment=0;v.check=0;v.plan=null;
  (next.arrivals??=[]).push(v);
}

export function vehicleDetails(v,actors,time){
  const {x,n,y,dir,ux,un,type}=v;
  const angle=Math.atan2(dir*un,dir*ux),a=frame(actors,x,y,-n,angle);
  const moto=v.owner.moto,l=v.l-(moto?.23:.36),w=v.w*(moto?.36:.62);
  if(v.brake)for(const side of [-1,1])a.light(-l,.85,side*w,0,.16,.15,.24,0xff1911);
  if(v.turn && time%1<.5)for(const side of [-1,1])a.light(side*l,.94,-v.turn*w,0,.18,.16,.22,0xffa411);
  if(v.emergency){
    const high=type==='truckFire'?3.3:type==='ambulance'?2.68:2.04;
    const sign=Math.sin(time*17)>0?1:-1;
    a.light(l*.62,high,sign*.38,0,.22,.2,.66,sign>0?0xff1818:0x168cff);
  }
  // A driver in a hurry flashes at whoever stands in the way.
  if(v.fret>v.temper.patience && (v.fret%4<.12||v.fret%4>.3&&v.fret%4<.42))for(const side of [-1,1])a.light(l,.85,side*w,0,.2,.2,.3,0xfff3cf);
  const t=v.stop?.elapsed,until=v.stop?.time;
  if(t>0 && t<until && v.speed<.35){
    if(!moto)doors(a,.12,-1,.94,.4,Math.min(1,t,until-t),type==='taxi'?0x4aa7d8:0x216299);
    // An ojol lets its passenger off when it brings one, and takes one up when it came for one.
    const task=v.trip?.task;
    exchange(a,v.id%900,.12,-1,moto?.5:.94,.4,.04,{exit:task==='jemput'?1:ease((t-.5)/2),enter:task==='antar'?0:ease((t-2.5)/3)});
  }
}
