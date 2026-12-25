import { bmkgAt, loadVillages } from './bmkg.js';

const quarter = 15 * 60 * 1000;
const fields = 'weather_code,temperature_2m,wind_speed_10m';

// Keep cloud cover independent of precipitation. Both providers use 'sun'
// for dry forecasts, including overcast skies and fog.
export function sceneWeather(selection,minutes,reading){
  let mode=selection,cloud,haze=mode==='smog'?1:0;
  if(selection==='realtime'){
    mode=reading?.mode??'sun';
    cloud=reading?.cloud;
    haze=reading?.haze??0;
    if(mode==='sun'&&cloud>0&&!reading.fog)mode='cloud';
  }else if(selection==='auto'){
    // The storm sits in the middle of the afternoon rain.
    if(minutes>=870&&minutes<910)mode='storm';
    else if(minutes>=840&&minutes<970)mode='rain';
    else if(minutes>=720&&minutes<1080)mode='cloud';
    else{
      mode='sun';
      cloud=minutes>=360&&minutes<600 ? .32 : 0;
    }
  }
  const wet=mode==='rain'||mode==='storm';
  return {mode,wet,cloud:cloud ?? (wet ? 1 : mode==='cloud' ? .78 : mode==='smog' ? .3 : 0),...(haze&&{haze})};
}

// Open-Meteo WMO codes. Cloud cover changes the light without wetting the roads.
export function condition(code) {
  if (code===0 || code===1) return {name:'Cerah',mode:'sun',cloud:0};
  if (code===2) return {name:'Cerah berawan',mode:'sun',cloud:.32};
  if (code===3) return {name:'Berawan',mode:'sun',cloud:.78};
  if (code===45 || code===48) return {name:'Berkabut',mode:'sun',cloud:.9,fog:true};
  if ([51,53,55,56,57].includes(code)) return {name:'Gerimis',mode:'rain',cloud:.85,drops:.35};
  if ([61,63,66,80,81].includes(code)) return {name:'Hujan',mode:'rain',cloud:1};
  if ([65,67,82].includes(code)) return {name:'Hujan lebat',mode:'rain',cloud:1,drops:1.7};
  if ([95,96,99].includes(code)) return {name:'Badai',mode:'storm',cloud:1};
  return null;
}

export function weatherAt(data, now, minutes, live) {
  const date = new Date(now+7*3600000).toISOString().slice(0,10);
  const hour = String(Math.floor(minutes/60)).padStart(2,'0');
  const time = live ? data.current?.time : date+'T'+hour+':00';
  if (typeof time!=='string' || !time.startsWith(date+'T')) return null;
  if (live) {
    const age = now-Date.parse(time+'+07:00');
    if (!Number.isFinite(age) || age<0 || age>2*quarter) return null;
  }
  const index = live ? -1 : data.hourly?.time?.indexOf(time);
  const value = key => live ? data.current[key] : data.hourly?.[key]?.[index];
  const reading = condition(value('weather_code'));
  if (!reading) return null;
  return {...reading,time:time.slice(11,16),temperature:value('temperature_2m'),wind:value('wind_speed_10m')};
}

export function createLocalWeather(report, request=fetch, loadAreas=loadVillages) {
  const cache = new Map();
  let cell, settledAt, pending, nextCheck=0, reading=null, lastHour, lastLive, lastSource;
  let lookup, retryAreas=0, nextBmkg=0;

  // One cancellable request at a time, including the lazy boundary download.
  async function load(key,url,now) {
    const controller = new AbortController();
    pending = controller;
    const timeout = setTimeout(()=>controller.abort(),10000);
    try {
      if(key==='areas') {
        const areas=await loadAreas(request,controller.signal);
        if(pending===controller) lookup=areas;
        return;
      }
      const response=await request(url,{signal:controller.signal});
      if(!response.ok) throw Error('Weather HTTP '+response.status);
      let data=await response.json();
      if(pending!==controller) return;
      if(key.startsWith('bmkg:')) {
        const place=data.data?.find(row=>row.lokasi?.adm4===key.slice(5));
        data=place?.cuaca?.flat();
        if(!data?.length) throw Error('Missing village forecast');
      } else if(!data.current || !data.hourly?.time?.length) throw Error('Missing weather data');
      cache.set(key,{data,expires:(Math.floor(now/quarter)+1)*quarter});
    } catch {
      if(pending!==controller) return;
      if(key==='areas') retryAreas=now+60000;
      else cache.set(key,{data:null,expires:now+60000});
    } finally {
      clearTimeout(timeout);
      if(cache.size>16) cache.delete(cache.keys().next().value);
      if(pending===controller) {
        pending=null;
        nextCheck=0;
      }
    }
  }

  // undefined = waiting, null = unavailable. Do not switch to the backup
  // while the selected provider is still loading.
  function sample(key,url,now) {
    const entry=cache.get(key);
    if(entry && now<entry.expires) return entry.data;
    if(!pending && now>=settledAt) {
      if(key.startsWith('bmkg:')) {
        if(now<nextBmkg) return;
        nextBmkg=now+1100;
      }
      load(key,url,now);
    }
  }

  return (source,lat,lon,minutes,live,now=Date.now())=>{
    if (!source) {
      if (cell) {
        pending?.abort();
        pending=cell=reading=null;
        nextCheck=0;
      }
      return null;
    }
    const hour = Math.floor(minutes/60);
    if (now<nextCheck && lastHour===hour && lastLive===live && lastSource===source) return reading;
    nextCheck=Math.min(now+250,(Math.floor(now/quarter)+1)*quarter);
    lastHour=hour;
    lastLive=live;
    lastSource=source;
    const y=Math.round(lat*25)/25, x=Math.round(lon*25)/25;
    const grid='open:'+y+','+x;
    const bmkg=source==='bmkg';
    const area=bmkg && lookup?.(lat,lon);
    const loadingAreas=bmkg && !lookup && now>=retryAreas;
    const key=loadingAreas ? 'areas' : bmkg ? 'bmkg:'+(area?.code || grid) : grid;
    if (cell!==key) {
      pending?.abort();
      pending=null;
      cell=key;
      settledAt=now+800;
    }
    reading=null;
    if(loadingAreas) {
      if(!pending) load('areas',null,now);
      report(null,live,true,{source});
      return null;
    }
    if(area) {
      const slots=sample(key,'https://www.bmkg.go.id/publik/cuaca/'+area.code,now);
      if(slots) reading=bmkgAt(slots,now,minutes,live);
      if(reading || slots===undefined) {
        report(reading,live,!reading,{source,area});
        return reading;
      }
    }
    const params = new URLSearchParams({latitude:y,longitude:x,timezone:'Asia/Jakarta',
      current:fields,hourly:fields,forecast_days:'1'});
    const data=sample(grid,'https://api.open-meteo.com/v1/forecast?'+params,now);
    if(data) reading=weatherAt(data,now,minutes,live);
    report(reading,live,data===undefined,{source:'open',backup:bmkg,area});
    return reading;
  };
}
