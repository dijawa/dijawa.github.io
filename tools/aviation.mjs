import { flightHistory } from './cgk-history.mjs';

// Fixed upstreams. Credentials and upstream errors never enter the browser.
const board='https://api.aerodatabox.com/flights/airports/iata/CGK?offsetMinutes=-90&durationMinutes=210&withLeg=true&withCodeshared=false&withCancelled=true';
const radar='https://api.adsb.lol/v2/point/-6.126/106.656/10';

function utc(time){
  const value=time?.utc;
  if(!value)return NaN;
  return Date.parse(value.replace(' ','T')+(/(Z|[+-]\d\d:?\d\d)$/i.test(value)?'':'Z'));
}

export function schedule(data){
  if(!Array.isArray(data.departures)&&!Array.isArray(data.arrivals))throw Error('format');
  const rows=new Map();
  for(const arrival of [false,true]){
    for(const f of (arrival?data.arrivals:data.departures)??[]){
      const m=(arrival?f.arrival:f.departure)??f.movement;
      const other=(arrival?f.departure:f.arrival)?.airport??f.movement?.airport;
      const scheduled=utc(m?.scheduledTime);
      if(!Number.isFinite(scheduled)||!f.number||f.codeshareStatus==='IsCodeshared')continue;
      const revised=utc(m.revisedTime)||utc(m.predictedTime);
      const id=[arrival?'A':'D',f.number.replace(/\s/g,''),scheduled].join('-');
      rows.set(id,{id,arrival,scheduled,time:revised||scheduled,runwayTime:utc(m.runwayTime)||null,
        number:f.number,status:f.status,other:other?.shortName||other?.iata||other?.name||'—',
        airline:f.airline?.name,code:f.airline?.iata,model:f.aircraft?.model,terminal:m.terminal,gate:m.gate});
    }
  }
  return [...rows.values()].sort((a,b)=>a.time-b.time);
}

export function positions(data,now){
  if(!Array.isArray(data.ac)||!Number.isFinite(data.now)||Math.abs(now-data.now)>60000)throw Error('stale');
  return data.ac.filter(a=>a.hex && Number.isFinite(a.lat)&&Number.isFinite(a.lon)&&
    Math.abs(a.lat+6.126)<.18 && Math.abs(a.lon-106.656)<.18 &&
    a.seen_pos>=0 && a.seen_pos<30 && (a.alt_baro==='ground'||Number.isFinite(a.alt_baro)))
    .map(a=>({id:a.hex,number:a.flight?.trim()||a.r||a.hex,model:a.t,lat:a.lat,lon:a.lon,
      track:a.track??a.true_heading,knots:a.gs,alt:a.alt_baro,rate:a.baro_rate??a.geom_rate,at:data.now-a.seen_pos*1000}));
}

export function aviationHandler(key=process.env.AERODATABOX_KEY,request=fetch,history=flightHistory()){
  const cache=new Map();
  return async function serve(mode,res){
    const estimate=mode==='schedule'&&!key;
    const live=mode==='live'||estimate;
    const reply=(status,data)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(data));
    const url=live?radar:board;
    let entry=cache.get(url);
    if(!entry||entry.expires<=Date.now()){
      entry={expires:Infinity};
      cache.set(url,entry);
      entry.pending=(async()=>{
        try{
          const response=await request(live?radar:board,{headers:live?{}:{'X-Api-Key':key},signal:AbortSignal.timeout(9000),redirect:'error'});
          if(!response.ok)throw Error('upstream');
          const data=await response.json(),updated=Date.now();
          const rows=live?positions(data,updated):schedule(data);
          if(live)history.record(rows,updated);
          entry.expires=updated+(live?10000:300000);
          return [200,{updated,rows}];
        }catch{
          entry.expires=Date.now()+(live?10000:60000);
          return [502,{error:'upstream'}];
        }
      })();
    }
    const [status,data]=await entry.pending;
    if(estimate){
      const updated=Date.now();
      return reply(200,{source:'estimate',updated,offline:status!==200,...history.board(updated)});
    }
    return reply(status,data);
  };
}
