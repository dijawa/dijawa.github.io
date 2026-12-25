import * as THREE from 'three';
import { ll } from './jakpus.js';
import { angle,cgkPoint,strips } from './cgk-layout.js';
import { liveries } from './models/airliners.js';

const service=[
  ['JT','B737','Balikpapan'],['GA','A330','Denpasar'],['SQ','B787','Singapura'],
  ['IU','A320','Medan'],['ID','B737','Makassar'],['EK','B777','Dubai'],
  ['IW','AT72','Lampung'],['QZ','A320','Kuala Lumpur'],['CX','A350','Hong Kong'],
  ['QG','A320','Palembang'],['GA','B777','Tokyo'],['GA','A330','Seoul']
];
const day=86400000;
export function simulation(now){
  const rows=[];
  for(let slot=Math.floor(now/60000)-22;slot<=Math.floor(now/60000)+28;slot++){
    const n=(slot%1440+1440)%1440;
    const [code,model,other]=service[n%service.length],terminal=1+n%3;
    const number=code+' '+(100+n%900),arrival=Math.floor(n/3)%2===0;
    // Anchor to a runway slot so a rolling board or a midnight rollover
    // cannot reassign an aircraft in motion to another stand or time.
    const p=plan({id:'sim'+n,number,code,airline:liveries[code][0],model,terminal,arrival,other},arrival?0:(terminal===3?12:6));
    p.start=p.time=slot*60000+(arrival?1:-1)*p.runwayOffset*1000;
    p.gate=p.stand;
    rows.push(p);
  }
  return rows.filter(r=>r.time>=now-720000&&r.time<now+1080000).sort((a,b)=>a.time-b.time);
}

export function stand(terminal,index){
  const south=terminal===1,wide=terminal===3;
  const u=((index+.5)/(wide?16:9)-.5)*(wide?1180:626);
  return [(wide?1081:south?-459:-420)+(south?u:-u),south?1867:wide?666:568];
}
export function parked(){
  const rows=[];
  for(const terminal of [1,2,3])for(let i=0;i<(terminal===3?16:9);i++){
    if(i%3===1)continue;
    const [code,model]=service[(terminal*4+i)%service.length];
    const [x,z]=cgkPoint(...stand(terminal,i));
    rows.push({id:'park'+terminal+'-'+i,number:liveries[code][0],code,model,terminal,
      gate:i+1,static:true,pose:{x,z,y:1.56,yaw:angle+(terminal===1?0:Math.PI),speed:0,phase:'Parkir'}});
  }
  return rows;
}

// Each path starts at the assigned stand. Inbound flights traverse it backwards.
// The time origin is the gate event. Taxi times depend on the route length.
export function plan(row,index){
  const terminal=Number(String(row.terminal??'').match(/[123]/)?.[0])||1+index%3;
  const south=terminal===1,third=terminal===3,dir=south?-1:1;
  const strip=third?'thirdStrip':south?'southStrip':'northStrip';
  const {x,z,length,code}=strips[strip];
  const count=third?5:3;
  const gate=1+3*(Math.floor(index/3)%count);
  const [u,v]=stand(terminal,gate),a=v-dir*72;
  const exit=x+(row.arrival?1230:third?-1391:-1640),parallel=z+dir*146;
  const link=south?(row.arrival?-752:-342):third?(row.arrival?1230:410):(row.arrival?0:-820);
  const points=[[0,u,v,0,'Parkir']];
  function leg(px,pz,phase,seconds,height=0){
    const [t,ax,az]=points.at(-1);
    const distance=Math.hypot(px-ax,pz-az);
    if(distance<.1&&!seconds)return;
    points.push([t+(seconds??distance/9),px,pz,height,phase]);
  }
  const taxi=row.arrival?'Menuju apron':'Menuju landasan';
  leg(u,a,row.arrival?'Masuk parkir':'Pushback',29);
  leg(link,a,taxi);
  if(third){
    leg(link,146,taxi);
    leg(exit,146,taxi);
  }
  leg(third?exit:link,parallel,taxi);
  leg(exit,parallel,taxi);
  leg(exit,z+dir*65,taxi);
  if(!row.arrival)leg(exit,z+dir*65,'Antre landasan',35);
  leg(exit,z,taxi,9);
  const roll=row.arrival?'Mendarat':'Lepas landas';
  const end=x+(row.arrival?-1:1)*(length/2-635);
  leg(end,z,roll,60);
  const runwayOffset=points.at(-1)[0];
  const airborne=row.arrival?'Pendekatan':'Mengudara';
  leg(end+(row.arrival?-1:1)*800,z,airborne,10,45);
  leg(end+(row.arrival?-1:1)*4100,z,airborne,39,250);
  // A first ADS-B observation can lie well beyond the short demo approach.
  if(row.days)leg(end+(row.arrival?-1:1)*18500,z,airborne,175,1100);
  return {...row,points,strip,codeRunway:code,assigned:terminal,stand:gate+1,
    duration:points.at(-1)[0],runwayOffset};
}

export function prepare(rows,previous=[]){
  const known=new Map(previous.map(p=>[p.id,p]));
  const gates=new Map(),lanes=new Map();
  return rows.map((r,i)=>{
    if(/cancel|divert/i.test(r.status))return r;
    const key=String(r.terminal??'').match(/[123]/)?.[0]||String(i%3+1);
    const index=gates.get(key)||0;
    gates.set(key,index+1);
    const old=known.get(r.id);
    const p=plan(r,old?.gateIndex??(index*3+Number(key)-1));
    p.gateIndex=old?.gateIndex??(index*3+Number(key)-1);
    // Space simulated runway use without changing the published board time.
    const travel=(p.arrival?-1:1)*p.runwayOffset*1000;
    const event=p.runwayTime||(p.time+travel);
    const occupied=lanes.get(p.strip)||[];
    let slot=event;
    while(occupied.some(t=>Math.abs(t-slot)<85000))slot+=85000;
    occupied.push(slot);
    lanes.set(p.strip,occupied);
    p.start=slot-travel;
    return p;
  });
}

export function pose(row,now){
  if(row.static)return row.pose;
  if(row.lat!=null){
    const age=(now-row.at)/1000;
    if(age>45)return;
    const [x,n]=ll(row.lon,row.lat),yaw=-(row.track||0)*Math.PI/180;
    const speed=(row.knots||0)*1.852;
    const offset=row.track==null?0:Math.min(12,Math.max(0,age))*speed/3.6;
    return {x:x-Math.sin(yaw)*offset,z:-n-Math.cos(yaw)*offset,
      y:row.alt==='ground'?1.55:Math.max(1.55,row.alt*.3048-7),yaw,speed,
      phase:row.alt==='ground'?'Di darat':'Di udara'};
  }
  if(!row.points)return;
  const dir=row.arrival?-1:1,t=(now-row.start)*dir/1000;
  if(t< -65||t>row.duration)return;
  const points=row.points;
  let i=1;
  while(i<points.length-1&&points[i][0]<t)i++;
  const [begin,u,v,h]=points[i-1],[end,x,z,y,phase]=points[i];
  const elapsed=THREE.MathUtils.clamp((t-begin)/(end-begin),0,1);
  const rolling=phase==='Mendarat'||phase==='Lepas landas';
  // From taxi speed to rotation speed (reverse for landing).
  const f=rolling?.16*elapsed+.84*elapsed*elapsed:elapsed;
  const [east,south]=cgkPoint(u+(x-u)*f,v+(z-v)*f);
  const heading=j=>{
    const [,ax,az]=points[j-1],[,bx,bz]=points[j];
    return angle+Math.atan2((ax-bx)*dir,(az-bz)*dir);
  };
  const turn=(a,b,f)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*f;
  const nose=angle+(row.assigned===1?0:Math.PI);
  const waiting=phase==='Antre landasan';
  let yaw=i===1?nose:heading(waiting?i-1:i);
  if(!waiting&&i<points.length-1&&points[i+1][4]!=='Antre landasan')
    yaw=turn(yaw,heading(i+1),THREE.MathUtils.smoothstep(t,Math.max(begin,end-6),end));
  const speed=t<=0?0:Math.hypot(x-u,z-v)*3.6/(end-begin)*(rolling?.16+1.68*elapsed:1);
  return {x:east,z:south,y:1.55+h+(y-h)*f,yaw,pitch:y>0?(row.arrival?-.04:.089):0,
    speed,phase:t<=0?'Parkir':phase};
}
export function wib(ms,local=false){
  const t=((ms+(local?0:25200000))%day+day)%day;
  return new Date(t).toISOString().slice(11,16);
}
