import { mkdirSync,readFileSync,renameSync,writeFileSync } from 'node:fs';
import { ll } from '../src/jakpus.js';
import { angle,runwayCoordinates,strips } from '../src/cgk-layout.js';

const day=86400000,minute=60000;
const runways=Object.values(strips);
const callsign=/^[A-Z]{3}\d[A-Z0-9]{0,4}$/;

// Approximate the runway event from an approach or climb in either direction.
// Do not store a registration, transponder address or location history.
export function observation(row){
  if(!callsign.test(row.number)||!Number.isFinite(row.track)||!Number.isFinite(row.at)||
     !Number.isFinite(row.alt)||row.alt<50||row.alt>4500||
     !Number.isFinite(row.knots)||row.knots<75||row.knots>290)return;
  const forward=Math.sin(row.track*Math.PI/180+angle);
  if(Math.abs(forward)<.94)return;
  const [east,north]=ll(row.lon,row.lat);
  const [u,v]=runwayCoordinates(east,-north);
  const nearest=runways.reduce((a,b)=>Math.abs(v-a.z)<Math.abs(v-b.z)?a:b);
  const along=(u-nearest.x)*Math.sign(forward),arrival=along<0;
  const distance=Math.abs(along)-nearest.length/2+635;
  if(!Number.isFinite(distance)||distance<350||distance>19000||
     Math.abs(v-nearest.z)>450+distance*.1||row.alt>800+distance*.42)return;
  if(Number.isFinite(row.rate)&&(arrival?row.rate>250:row.rate< -250))return;
  const travel=distance/(row.knots*1852/3600*Math.abs(forward));
  const time=Math.round(row.at+(arrival?1:-1)*travel*1000);
  return {number:row.number,model:row.model,arrival,time};
}

const key=r=>r.number+(r.arrival?'-A':'-D');

export function estimates(events,now){
  const groups=new Map();
  for(const event of events){
    const age=now-event.time;
    if(age>14*day||age< -10*minute)continue;
    // Project each previous day onto the nearest occurrence, including around
    // midnight WIB. Keep the two directions of the same callsign separate.
    const days=Math.round(age/day),time=event.time+days*day;
    if(Math.abs(time-now)>90*minute)continue;
    const id=key(event);
    if(!groups.has(id))groups.set(id,new Map());
    groups.get(id).set(days,{...event,time});
  }
  const rows=[];
  for(const [id,samples] of groups){
    const recent=samples.get(0);
    if(!recent&&samples.size<2)continue;
    const times=[...samples.values()].map(e=>e.time).sort((a,b)=>a-b);
    const mid=Math.floor(times.length/2);
    const time=recent?.time??Math.round((times[mid]+times[times.length-1-mid])/2);
    if(time<now-12*minute||time>now+45*minute)continue;
    const event=recent??samples.get(Math.min(...samples.keys()));
    rows.push({...event,id:'est-'+id,time,runwayTime:time,observed:!!recent,days:samples.size});
  }
  return rows.sort((a,b)=>a.time-b.time);
}

export function flightHistory(file){
  let events=[],persistent=!!file;
  if(file){
    try{
      events=JSON.parse(readFileSync(file,'utf8')).filter(e=>e&&callsign.test(e.number)&&
        typeof e.arrival==='boolean'&&Number.isFinite(e.time));
    }catch(err){
      if(err.code!=='ENOENT')persistent=false;
    }
  }
  return {
    record(rows,now){
      const previous=events.length;
      events=events.filter(e=>now-e.time<=14*day&&e.time<=now+10*minute);
      const changed=events.length!==previous;
      for(const row of rows){
        const event=observation(row);
        if(!event||events.some(e=>key(e)===key(event)&&Math.abs(e.time-event.time)<120*minute))continue;
        events.push(event);
      }
      if(!persistent||(!changed&&events.length===previous))return;
      try{
        mkdirSync(new URL('.',file),{recursive:true});
        const temp=new URL(file.href+'.tmp');
        writeFileSync(temp,JSON.stringify(events));
        renameSync(temp,file);
      }catch{
        persistent=false;
      }
    },
    board(now){
      return {rows:estimates(events,now),persistent};
    }
  };
}
