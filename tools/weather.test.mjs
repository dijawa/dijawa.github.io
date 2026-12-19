import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { bmkgAt, villageLookup } from '../src/bmkg.js';
import { createLocalWeather, sceneWeather, weatherAt } from '../src/weather.js';
import { cloudLayer } from '../src/clouds.js';
import { G,skyDome } from '../src/shaders.js';

const now=Date.parse('2026-12-18T00:04:00+07:00');
const data={
  current:{time:'2026-12-18T00:00',weather_code:53,temperature_2m:26,wind_speed_10m:6},
  hourly:{
    time:['2026-12-18T00:00','2026-12-18T08:00','2026-12-18T15:00'],
    weather_code:[0,3,95],temperature_2m:[25,27,30],wind_speed_10m:[0,8,20]
  }
};

test('clouds stay dry, including scheduled periods on either side of the afternoon rain',()=>{
  const cloudy=sceneWeather('cloud',900);
  assert.equal(cloudy.wet,false);
  assert.ok(cloudy.cloud>0&&cloudy.cloud<1);
  assert.equal(sceneWeather('sun',900).cloud,0);
  for(const mode of ['rain','storm'])assert.deepEqual(sceneWeather(mode,420),{mode,wet:true,cloud:1});
  for(const minute of [720,839,970,1079])assert.deepEqual(sceneWeather('auto',minute),cloudy);
  for(const minute of [840,969])assert.deepEqual(sceneWeather('auto',minute),sceneWeather('rain',minute));
  assert.equal(sceneWeather('auto',1080).cloud,0);
});

test('dry real-time cloud cover follows both providers without triggering showers',()=>{
  const open=weatherAt(data,now,539,false);
  const bmkg=bmkgAt([{datetime:'2026-12-17T17:00:00Z',weather:4}],now,4,true);
  for(const reading of [open,bmkg]){
    assert.deepEqual(sceneWeather('realtime',900,reading),{mode:'cloud',wet:false,cloud:reading.cloud});
  }
  assert.deepEqual(sceneWeather('realtime',900,null),{mode:'sun',wet:false,cloud:0});
  const drizzle=sceneWeather('realtime',4,weatherAt(data,now,4,true));
  assert.equal(drizzle.wet,true);
  assert.equal(drizzle.cloud,.85);
});

test('cloud motion stops with wind and aerial cover clears at street level and regional scale',()=>{
  const lighting={...G,uWind:{value:1}};
  const {layer,uniforms,update}=cloudLayer(lighting);
  const sky=skyDome(uniforms);
  const camera={position:{x:0,y:3000,z:0},far:25000};
  update(camera,840,.78,false,.1);
  assert.ok(layer.visible);
  const drift=sky.material.uniforms.uDrift.value;
  assert.ok(drift>0);
  lighting.uWind.value=0;
  update(camera,840,1,true,.1);
  assert.equal(layer.material.uniforms.uDrift.value,drift);
  assert.equal(uniforms.uStorm.value,1);
  update(camera,840,0,false,.1);
  assert.equal(layer.visible,false);
  update(camera,35000,.78,false,.1);
  assert.equal(layer.visible,false);
  camera.position.y=3;
  update(camera,35,.78,false,.1);
  assert.equal(layer.visible,false);
  assert.equal(sky.material.uniforms.uCover.value,.78);
});

test('Live uses current data while the simulation selects the displayed WIB hour',()=>{
  assert.equal(weatherAt(data,now,4,true).name,'Gerimis');
  assert.equal(weatherAt(data,now,4,false).name,'Cerah');
  const morning=weatherAt(data,now,539,false);
  assert.equal(morning.mode,'sun');
  assert.ok(morning.cloud>0);
  assert.equal(morning.wind,8);
  assert.equal(weatherAt(data,now,900,false).mode,'storm');
  assert.equal(weatherAt(data,now,780,false),null);
  assert.equal(weatherAt(data,now+3600000,64,true),null);
  assert.equal(weatherAt(data,now+86400000,4,false),null);
  assert.equal(weatherAt({...data,current:{...data.current,weather_code:null}},now,4,true),null);
});

test('requests are opt-in, debounced during travel, cached across clock changes and refreshed at the next quarter hour',async()=>{
  const calls=[];
  const read=createLocalWeather(()=>{},async url=>{
    calls.push(new URL(url).searchParams);
    return {ok:true,json:async()=>data};
  });
  const at=(ms,minutes=4,live=false,lon=106.83)=>read('open',-6.18,lon,minutes,live,now+ms);
  read(false,-6.18,106.83,4,true,now);
  at(0);
  at(400,4,false,106.75);
  at(700);
  assert.equal(calls.length,0);
  at(1600);
  await setImmediate();
  assert.equal(calls[0].get('timezone'),'Asia/Jakarta');
  assert.equal(at(1700,4,true).mode,'rain');
  assert.equal(at(1800,900).mode,'storm');
  at(2200,900,false,106.75);
  at(3100,900,false,106.75);
  await setImmediate();
  assert.equal(calls.length,2);
  assert.notEqual(calls[0].get('longitude'),calls[1].get('longitude'));
  assert.equal(at(3500).name,'Cerah');
  at(4500);
  assert.equal(calls.length,2);
  at(11*60000);
  assert.equal(calls.length,3);
  await setImmediate();
});

test('connection errors trigger fallback and backoff, and leaving Realtime cancels a pending request',async()=>{
  let calls=0,signal;
  const read=createLocalWeather(()=>{},async (url,options)=>{
    if (++calls===1) throw Error('offline');
    signal=options.signal;
    return {ok:true,json:async()=>data};
  });
  const at=(ms,enabled=true)=>read(enabled && 'open',-6.18,106.83,4,true,now+ms);
  at(0);
  at(900);
  await setImmediate();
  assert.equal(at(30000),null);
  assert.equal(calls,1);
  at(61000);
  assert.equal(calls,2);
  at(61001,false);
  assert.equal(signal.aborted,true);
  await setImmediate();
  assert.equal(at(62000),null);
});

const gambir={code:'31.71.01.1001',name:'Gambir'};
const slots=[
  {datetime:'2026-12-17T17:00:00Z',weather:3,t:28,ws:1},
  {datetime:'2026-12-17T20:00:00Z',weather:61,t:27,ws:2},
  {datetime:'2026-12-18T17:00:00Z',weather:95,t:26,ws:11}
];

test('local village boundaries cover Jabodetabek and leave points outside the region unmatched',()=>{
  const rows=JSON.parse(gunzipSync(readFileSync(new URL('../data/weather.bin.gz',import.meta.url))));
  const lookup=villageLookup(rows);
  assert.equal(lookup(-6.17539,106.82715).code,gambir.code);
  assert.equal(lookup(-6.17268,106.83027).name,'Gambir');
  assert.equal(lookup(-6.304,106.643).name,'Pagedangan');
  assert.equal(lookup(-6.597,106.8).name,'Paledang');
  assert.equal(lookup(-6.4,106.82).name,'Depok');
  assert.equal(lookup(-6.24,107).name,'Margajaya');
  assert.equal(lookup(-6.2,106.62).name,'Bojong Jaya');
  assert.equal(lookup(-7,107.6),null);
});

test('BMKG uses the nearest forecast in WIB, including midnight, with a three-hour limit',()=>{
  const live=bmkgAt(slots,now,180,true);
  assert.equal(live.name,'Berawan');
  assert.equal(live.mode,'sun');
  assert.equal(live.time,'00:00');
  assert.equal(live.wind,1);
  assert.equal(bmkgAt(slots,now,160,false).name,'Hujan ringan');
  assert.equal(bmkgAt(slots,now,360,false),null);
  assert.equal(bmkgAt(slots,now,1430,false).time,'Besok 00:00');
  assert.equal(bmkgAt(slots,now,1430,false).mode,'storm');
});

test('switching providers reuses each cache and only falls back for missing BMKG slots',async()=>{
  const calls=[];
  let status;
  const read=createLocalWeather((r,live,loading,info)=>{ status=info; },async url=>{
    calls.push(url);
    const forecast={data:[{lokasi:{adm4:gambir.code},cuaca:[slots]}]};
    return {ok:true,json:async()=>url.includes('bmkg') ? forecast : data};
  },async()=>()=>gambir);
  const at=(ms,source='bmkg',minutes=4)=>read(source,-6.175,106.827,minutes,minutes===4,now+ms);
  at(0);
  await setImmediate();
  at(50);
  at(900);
  await setImmediate();
  assert.deepEqual(calls,['https://www.bmkg.go.id/publik/cuaca/'+gambir.code]);
  assert.equal(at(950).name,'Berawan');
  assert.equal(status.area.name,'Gambir');
  assert.equal(at(960,'open'),null);
  at(1800,'open');
  await setImmediate();
  assert.equal(at(1900,'open').name,'Gerimis');
  assert.equal(status.backup,false);
  assert.equal(at(1910).name,'Berawan');
  assert.equal(at(1920,'bmkg',480).time,'08:00');
  assert.equal(status.backup,true);
  assert.equal(at(1930).name,'Berawan');
  assert.equal(calls.length,2);
});

test('a BMKG outage falls back to Open-Meteo and retries BMKG after one minute',async()=>{
  let attempts=0, status;
  const read=createLocalWeather((r,live,loading,info)=>{ status=info; },async url=>{
    if(url.includes('bmkg')) {
      if(!attempts++) return {ok:false,status:503};
      return {ok:true,json:async()=>({data:[{lokasi:{adm4:gambir.code},cuaca:[slots]}]})};
    }
    return {ok:true,json:async()=>data};
  },async()=>()=>gambir);
  const at=ms=>read('bmkg',-6.175,106.827,4,true,now+ms);
  at(0);
  await setImmediate();
  at(100);
  at(1000);
  await setImmediate();
  assert.equal(at(1100),null);
  await setImmediate();
  assert.equal(at(1200).name,'Gerimis');
  assert.equal(status.backup,true);
  at(61000);
  await setImmediate();
  assert.equal(at(61100).name,'Berawan');
  assert.equal(status.source,'bmkg');
});
