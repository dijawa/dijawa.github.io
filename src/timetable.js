// Times are seconds from midnight of the service day, including GTFS 24:xx.
const DAY=86400;
export function clockText(seconds) {
  const m=Math.floor(((seconds%DAY)+DAY)%DAY/60);
  return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
}

export function jakartaDate(now,holidays) {
  const date=new Date(now+7*3600000);
  const key=date.toISOString().slice(0,10).replaceAll('-','');
  return {weekday:date.getUTCDay(),holiday:holidays.includes(key)};
}

export function todayMode({weekday,holiday},minutes) {
  if(weekday===0 && minutes>=330 && minutes<600)return 'cfd';
  if(holiday || weekday===0 || weekday===6)return 'weekend';
  return weekday===5 ? 'friday' : 'work';
}

export function calendarDays(day,live,holidays,now=Date.now()) {
  if(!live && day!=='today')return day==='cfd' ? ['weekend','weekend'] : ['weekday','weekday'];
  return [0,1].map(back=>{
    const {weekday,holiday}=jakartaDate(now-back*DAY*1000,holidays);
    return weekday%6===0 || holiday ? 'weekend' : 'weekday';
  });
}

// Compact rail timetables store a start second followed by triples of
// station index, seconds since the start and dwell time.
function absoluteTimes(row) {
  const times=[];
  for(let i=1;i<row.length;i+=3){
    const a=row[0]+row[i+1];
    times.push([row[i],a,a+row[i+2]]);
  }
  return times;
}

export function compileTrips(route,path,stops) {
  const runs=[];
  for(const [id,day,row,service,beyond,wait] of path.trips) {
    const times=path.relative?absoluteTimes(row):row;
    const calls=times.map(([index,a,d],i)=>{
      const [key,at]=path.calls[index];
      const scheduledArrival=a;
      // Most rail feeds give just one timestamp. End a brief estimated
      // dwell at departure, keeping the published terminal arrival intact.
      if(i && i<times.length-1 && a===d) a-=Math.min(18,(a-times[i-1][2])*.1);
      return {index,at,name:stops[key].name,scheduledArrival,arrive:a,depart:d};
    });
    const first=calls[0], last=calls.at(-1);
    const dir=last.at>first.at?1:-1;
    const direction=route.mode==='tj'?route.paths.indexOf(path):Number(dir<0);
    function add(shift) {
      const run={route,path,id,day,calls,dir,direction,shift,service,
        start:first.arrive+shift,end:last.depart+shift,from:first.name,to:last.name};
      if(beyond){
        // The map ends between stations. The data has the seconds from the
        // last platform to the edge. Without them assume 90 km/h with a ramp.
        const gap=path.length-(dir>0?last:first).at;
        const duration=wait??Math.round(gap/25)+10;
        if(dir>0){run.end+=duration;run.to=beyond;}
        else {run.start-=duration;run.from=beyond;}
        run.edge={name:'Batas peta',scheduledArrival:run.end,at:path.length};
      }
      runs.push(run);
    }
    if(path.frequencies) {
      for(const [start,end,interval] of path.frequencies)
        for(let t=start;t<end;t+=interval)add(t-first.depart);
    } else add(0);
  }
  return runs;
}

// Index once so a frame only visits trips in the current quarter-hour.
// After midnight the service calendar of the preceding date still applies.
export function timetable(routes) {
  const slots=Array.from({length:96},()=>[]);
  for(const route of routes)for(const run of route.runs) {
    for(let i=Math.floor(run.start/900);i<=Math.floor(run.end/900);i++) {
      slots[(i+96)%96].push({run,offset:Math.floor(i/96)*DAY});
    }
  }
  return (now,days,visit)=>{
    for(const {run,offset} of slots[Math.floor(now/900)]) {
      if(run.day!=='daily' && run.day!==days[offset>0?1:0])continue;
      const t=now+offset;
      if(t>=run.start && t<=run.end)visit(run,t);
    }
  };
}

// Integrate a trapezoidal speed profile. Its area equals the exact distance
// between calls, even for express patterns or decreasing chainage.
export function tripPosition(run,time,out={}) {
  const t=time-run.shift, calls=run.calls;
  if(run.edge && (t<calls[0].arrive || t>calls.at(-1).depart)){
    const inbound=run.dir<0,stop=inbound?calls[0]:calls.at(-1);
    const elapsed=inbound?stop.arrive-t:t-stop.depart;
    const duration=inbound?stop.arrive+run.shift-run.start:run.end-run.shift-stop.depart;
    const ramp=Math.min(20,duration/2);
    const v=(run.edge.at-stop.at)/(duration-ramp/2);
    out.call=inbound?stop:run.edge;
    out.distance=stop.at+v*(elapsed<ramp?elapsed**2/(2*ramp):elapsed-ramp/2);
    out.speed=3.6*v*Math.min(1,elapsed/ramp);
    out.stopped=false;
    return out;
  }
  for(let i=0;i<calls.length;i++) {
    const next=calls[i];
    if(t>next.depart && i<calls.length-1)continue;
    out.call=next;
    if(!i || t>=next.arrive) {
      out.distance=next.at;
      out.speed=0;
      out.stopped=true;
    } else {
      const prev=calls[i-1], duration=next.arrive-prev.depart;
      const u=(t-prev.depart)/duration;
      const ramp=Math.min(.15,20/duration);
      const fraction=u<ramp ? u*u/(2*ramp) : u>1-ramp ? 1-ramp-(1-u)**2/(2*ramp) : u-ramp/2;
      const delta=next.at-prev.at;
      out.distance=prev.at+delta*fraction/(1-ramp);
      out.speed=3.6*Math.abs(delta)/duration/(1-ramp)*Math.min(1,u/ramp,(1-u)/ramp);
      out.stopped=false;
    }
    return out;
  }
}

export function serviceName(run) {
  switch(run.route.mode) {
    case 'tj': return 'TJ '+run.route.routeId;
    case 'krl': return 'KRL '+run.id.slice(4);
    case 'mrt': return 'MRT';
    case 'whoosh': return 'Whoosh '+run.id;
    case 'kai': return (run.service||'KA')+' '+run.id;
    case 'lrt': return run.route.id==='lrt:jakarta'?'LRT Jakarta':'LRT Jabodebek';
  }
}
