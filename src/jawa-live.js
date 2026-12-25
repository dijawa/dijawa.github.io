import { condition } from './weather.js';
import { midnightOf } from './langit.js';

// What the panel "Jawa hari ini" asks for: the weather of the whole island and
// the sea level from Open-Meteo, earthquakes from BMKG. All places are fixed, so
// no request tells where the visitor looks. Nothing loads until `want`.
export const cities=[['Serang',-6.12,106.15],['Jakarta',-6.18,106.83],['Bogor',-6.6,106.8],['Bandung',-6.91,107.61],['Cirebon',-6.71,108.56],
  ['Semarang',-6.98,110.41],['Yogyakarta',-7.8,110.37],['Solo',-7.57,110.82],['Surabaya',-7.26,112.74],['Malang',-7.98,112.63],['Jember',-8.17,113.7],['Banyuwangi',-8.21,114.37]];
// More points for the clouds, and names near an earthquake.
export const points=[...cities,['Ujung Kulon',-6.75,105.6],['Pelabuhan Ratu',-7.0,106.6],['Karawang',-6.25,107.4],['Garut',-7.35,107.85],['Pangandaran',-7.65,108.6],
  ['Purwokerto',-7.42,109.2],['Pekalongan',-6.9,109.65],['Kebumen',-7.68,109.75],['Jepara',-6.55,110.72],['Rembang',-6.75,111.4],['Madiun',-7.63,111.52],['Pacitan',-8.15,111.1],
  ['Tuban',-6.95,112.0],['Tulungagung',-8.1,111.95],['Pamekasan',-7.1,113.5],['Situbondo',-7.72,114.0],['Sumenep',-7.0,113.9]];
export const coasts=[['Anyer',-5.95,105.85],['Ancol',-6.08,106.84],['Jepara',-6.55,110.62],['Kenjeran',-7.2,112.82],['Pangandaran',-7.72,108.68],['Parangtritis',-8.05,110.3],['Banyuwangi',-8.2,114.42]];

const MINUTE=6e4,open='https://api.open-meteo.com/v1/forecast?',marine='https://marine-api.open-meteo.com/v1/marine?',bmkg='https://www.bmkg.go.id/publik/gempa/';
const place=list=>'latitude='+list.map(p=>p[1])+'&longitude='+list.map(p=>p[2])+'&timezone=Asia%2FJakarta&';

export function readWeather(rows) {
  if(!Array.isArray(rows)||rows.length!==points.length)throw Error('Data cuaca tidak lengkap');
  return rows.map(({current,hourly})=>{
    if(!hourly?.time?.length||!current)throw Error('Data cuaca tidak lengkap');
    return {start:Date.parse(hourly.time[0]+'+07:00'),current,code:hourly.weather_code,temperature:hourly.temperature_2m,cover:hourly.cloud_cover,rain:hourly.precipitation};
  });
}
export function readTides(rows) {
  if(!Array.isArray(rows)||rows.length!==coasts.length)throw Error('Data laut tidak lengkap');
  return rows.map(({hourly})=>({start:Date.parse(hourly?.time?.[0]+'+07:00'),level:hourly?.sea_level_height_msl}));
}
export function readQuakes(lists) {
  const seen=new Map();
  for(const list of lists)for(const q of [list?.Infogempa?.gempa??[]].flat()){
    const [lat,lon]=String(q.Coordinates).split(',').map(Number),time=Date.parse(q.DateTime),mag=parseFloat(q.Magnitude);
    if(![lat,lon,time,mag].every(Number.isFinite))continue;
    // The list of felt earthquakes comes first and knows more.
    if(!seen.has(time))seen.set(time,{time,lat,lon,mag,depth:parseInt(q.Kedalaman)||null,area:String(q.Wilayah??''),felt:String(q.Dirasakan??'')});
  }
  if(!seen.size)throw Error('Data gempa kosong');
  return [...seen.values()].sort((a,b)=>b.time-a.time);
}
export const nearJava=q=>q.lon>104.3&&q.lon<116.2&&q.lat>-11.8&&q.lat< -4.8;
export const kilometres=(a,b,c,d)=>Math.hypot((a-c)*110.6,(b-d)*111.3*Math.cos((a+c)/2*Math.PI/180));
export function nearestCity({lat,lon}) {
  let best=null;
  for(const [name,y,x] of points){const km=kilometres(lat,lon,y,x);if(!best||km<best.km)best={name,km};}
  return best;
}

// The hour of the day as [index, next, share] in rows of 24 or more hours.
const hourly=(row,start,time)=>{
  const at=(time-start)/36e5,i=Math.floor(at);
  if(!(i>=0&&i<row.length))return null;
  const next=Math.min(row.length-1,i+1);
  return row[i]+(row[next]-row[i])*(at-i);
};
// Weather of one point at a time. `live` prefers the current reading.
export function weatherOf(row,time,live=false) {
  const at=Math.round((time-row.start)/36e5),read=live&&time-Date.parse(row.current.time+'+07:00')<45*MINUTE;
  const code=read?row.current.weather_code:row.code[at],sky=condition(code);
  if(!sky)return null;
  return {...sky,temperature:read?row.current.temperature_2m:row.temperature[at]};
}
// Clouds, rain and storm from 0 to 1.
export function skyOf(row,time) {
  const at=Math.min(row.code.length-1,Math.max(0,Math.round((time-row.start)/36e5))),sky=condition(row.code[at]);
  const cover=(hourly(row.cover,row.start,time)??0)/100,rain=hourly(row.rain,row.start,time)??0;
  return [cover,sky?.mode==='sun'?0:Math.min(1,.35+rain/5),sky?.mode==='storm'?1:0];
}
// The level now, whether it rises, and the hours of the highest and lowest water today.
export function tideOf({start,level},time) {
  const now=Array.isArray(level)&&level.length>=24?hourly(level,start,time):null;
  if(!Number.isFinite(now))return null;
  const first=Math.round((midnightOf(time)-start)/36e5),day=level.slice(first,first+24);
  if(day.length<24||!day.every(Number.isFinite))return null;
  const low=Math.min(...day),high=Math.max(...day);
  return {now,low,high,rising:(hourly(level,start,time+30*MINUTE)??now)>now,lowAt:day.indexOf(low)*60,highAt:day.indexOf(high)*60};
}

// Each source on its own, so that one that fails leaves the others standing.
export function createSources({request=(...a)=>fetch(...a),changed=()=>{},clock=Date.now}={}) {
  const get=async url=>{
    const r=await request(url,{signal:AbortSignal.timeout(12000)});
    if(!r.ok)throw Error('HTTP '+r.status);
    return r.json();
  };
  const make=(minutes,load)=>({data:null,at:0,failed:false,busy:false,next:0,minutes,load});
  const sources={
    weather:make(30,async()=>readWeather(await get(open+place(points)+'current=temperature_2m,weather_code&hourly=temperature_2m,weather_code,cloud_cover,precipitation&forecast_days=1'))),
    tides:make(180,async()=>readTides(await get(marine+place(coasts)+'hourly=sea_level_height_msl&forecast_days=2&cell_selection=sea'))),
    quakes:make(5,async()=>{
      const lists=await Promise.allSettled(['dirasakan','m5'].map(name=>get(bmkg+name)));
      if(lists.every(r=>r.status==='rejected'))throw lists[0].reason;
      return readQuakes(lists.map(r=>r.value));
    })
  };
  async function want(...names) {
    const now=clock();
    await Promise.all(names.map(async name=>{
      const s=sources[name];
      if(s.busy||now<s.next)return;
      s.busy=true;
      changed(name);
      try{s.data=await s.load();s.at=clock();s.failed=false;s.next=s.at+s.minutes*MINUTE;}
      catch(error){s.failed=true;s.next=clock()+MINUTE;console.warn('Data belum tersedia: '+name,error);}
      s.busy=false;
      changed(name);
    }));
  }
  return {...sources,want,retry(...names){for(const n of names)if(sources[n].failed)sources[n].next=0;return want(...names);}};
}
