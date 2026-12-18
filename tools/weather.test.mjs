import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { createLocalWeather, weatherAt } from '../src/weather.js';

const now=Date.parse('2026-12-18T00:04:00+07:00');
const data={
  current:{time:'2026-12-18T00:00',weather_code:53,temperature_2m:26,wind_speed_10m:6},
  hourly:{
    time:['2026-12-18T00:00','2026-12-18T08:00','2026-12-18T15:00'],
    weather_code:[0,3,95],temperature_2m:[25,27,30],wind_speed_10m:[0,8,20]
  }
};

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
  const at=(ms,minutes=4,live=false,lon=106.83)=>read(true,-6.18,lon,minutes,live,now+ms);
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
  const at=(ms,enabled=true)=>read(enabled,-6.18,106.83,4,true,now+ms);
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
