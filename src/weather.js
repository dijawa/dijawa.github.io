const quarter = 15 * 60 * 1000;
const fields = 'weather_code,temperature_2m,wind_speed_10m';

// Open-Meteo WMO codes. Cloud cover changes the light without wetting the roads.
function condition(code) {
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

// Sample the camera area, never the device's geolocation. Reuse a full WIB day
// when scrubbing the clock, and wait for travel between map presets to settle.
export function createLocalWeather(report, request=fetch) {
  const cache = new Map();
  let cell, settledAt, pending, nextCheck=0, reading=null, lastHour, lastLive;
  function load(key,lat,lon,now) {
    const controller = new AbortController();
    pending = controller;
    const timeout = setTimeout(()=>controller.abort(),10000);
    const params = new URLSearchParams({latitude:lat,longitude:lon,timezone:'Asia/Jakarta',
      current:fields,hourly:fields,forecast_days:'1'});
    request('https://api.open-meteo.com/v1/forecast?'+params,{signal:controller.signal})
      .then(response=>{
        if (!response.ok) throw Error('Weather HTTP '+response.status);
        return response.json();
      })
      .then(data=>{
        if (pending!==controller) return;
        if (!data.current || !data.hourly?.time?.length) throw Error('Missing weather data');
        cache.set(key,{data,expires:(Math.floor(now/quarter)+1)*quarter});
      })
      .catch(()=>{
        if (pending===controller) cache.set(key,{expires:now+60000});
      })
      .finally(()=>{
        clearTimeout(timeout);
        if (cache.size>16) cache.delete(cache.keys().next().value);
        if (pending===controller) {
          pending=null;
          nextCheck=0;
        }
      });
  }
  return (enabled,lat,lon,minutes,live,now=Date.now())=>{
    if (!enabled) {
      if (cell) {
        pending?.abort();
        pending=cell=reading=null;
        nextCheck=0;
      }
      return null;
    }
    const hour = Math.floor(minutes/60);
    if (now<nextCheck && lastHour===hour && lastLive===live) return reading;
    nextCheck=Math.min(now+250,(Math.floor(now/quarter)+1)*quarter);
    lastHour=hour;
    lastLive=live;
    const y=Math.round(lat*25)/25, x=Math.round(lon*25)/25;
    const key=y+','+x;
    if (cell!==key) {
      pending?.abort();
      pending=null;
      cell=key;
      settledAt=now+800;
    }
    const entry=cache.get(key);
    const expired=!entry || now>=entry.expires;
    if (expired && !pending && now>=settledAt) load(key,y,x,now);
    reading=entry?.data ? weatherAt(entry.data,now,minutes,live) : null;
    report(reading,live,expired);
    return reading;
  };
}
