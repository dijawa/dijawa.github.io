import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { midnightOf, moonAt, moonName, nextMoon, skyHour, sunAt, sunTimes } from '../src/langit.js';
import { cities, coasts, createSources, nearJava, nearestCity, points, readQuakes, skyOf, tideOf, weatherOf } from '../src/jawa-live.js';
import { ago, moonDrawing, nextHoliday } from '../src/hari-ini.js';
import { paintSky } from '../src/langit-jawa.js';
import { seaLevel } from '../src/pantai.js';
import { translate } from '../src/locales/english.js';
import holidays from '../src/hari-libur.json' with { type: 'json' };

const noon=Date.parse('2026-12-25T12:00:00+07:00'),HOUR=36e5;
test('the sun rises and sets when the almanac says, earlier in the east',()=>{
  // MET Norway: 05.38 and 18.07 in Jakarta on this day.
  const [rise,set]=sunTimes(noon,-6.2,106.8),[east]=sunTimes(noon,-8.21,114.37);
  assert.ok(Math.abs(rise-338)<1.5&&Math.abs(set-1087)<1.5,[rise,set].join());
  assert.ok(rise-east>30&&rise-east<38);
  assert.ok(sunAt(noon,-6.2,106.8).z>.2,'in December the sun stands in the south');
  assert.ok(sunAt(Date.parse('2026-06-21T12:00:00+07:00'),-6.2,106.8).z< -.4,'in June in the north');
  for(const [m,h] of [[0,0],[rise,6],[set,18],[1440,24]])assert.ok(Math.abs(skyHour(m,[rise,set])-h)<1e-9);
});
test('moon phases stay within an hour of the published ones',()=>{
  // US Naval Observatory, UTC.
  for(const [from,age,date] of [['2026-12-20',.5,'2026-12-24T01:28Z'],['2026-12-25',.75,'2026-12-30T18:59Z'],['2026-12-25',0,'2027-01-07T20:24Z'],['2027-01-08',.25,'2027-01-15T20:34Z']])
    assert.ok(Math.abs(nextMoon(Date.parse(from),age)-Date.parse(date))<HOUR,date);
  assert.equal(moonName(moonAt(noon,-7,110).age),'Purnama');
  assert.equal(moonName(.99),'Bulan baru');
  assert.ok(moonAt(noon,-7,110).lit>.95);
  assert.match(moonDrawing(.25),/A20 20 0 0 1 24 44/);
});
test('holidays follow the decree and all have a translation',()=>{
  assert.equal(holidays.filter(d=>!d[2]&&d[0]>'2027').length,18);
  assert.equal(holidays.filter(d=>d[2]).length,8);
  assert.deepEqual(holidays.map(d=>d[0]),holidays.map(d=>d[0]).sort());
  for(const [,name] of holidays)assert.notEqual(translate(name,true),name,name);
  assert.equal(nextHoliday(noon).today.name,'Hari Natal');
  assert.equal(nextHoliday(noon).next.days,7);
  assert.equal(nextHoliday(Date.parse('2028-02-01')).next,null);
});
const gempa=(date,at,mag,more={})=>({DateTime:date,Coordinates:at,Magnitude:mag,Kedalaman:'9 km',Wilayah:'laut',...more});
test('earthquakes of both lists are joined, and broken rows are left out',()=>{
  const rows=readQuakes([{Infogempa:{gempa:[gempa('2026-12-22T22:52:10+00:00','-6.83,107.09','3.0',{Dirasakan:'II Cianjur'})]}},
    {Infogempa:{gempa:[gempa('2026-12-22T22:52:10+00:00','-6.83,107.09','3.0'),gempa('2026-12-24T14:22:38+00:00','-2.28,98.71','5.4'),gempa('x','a,b','?')]}},undefined]);
  assert.equal(rows.length,2);
  assert.equal(rows[0].mag,5.4);
  assert.equal(rows[1].felt,'II Cianjur');
  assert.deepEqual(rows.map(nearJava),[false,true]);
  assert.equal(nearestCity(rows[1]).name,'Bogor');
  assert.throws(()=>readQuakes([{}]));
  assert.equal(ago(noon-9e4,noon),'2 menit lalu');
  assert.equal(ago(noon-5*HOUR,noon),'5 jam lalu');
});

const start=midnightOf(noon),list=f=>Array.from({length:24},(_,i)=>f(i));
const sky=(code,cover,rain)=>({hourly:{time:['2026-12-25T00:00'],weather_code:list(()=>code),temperature_2m:list(i=>20+i/2),cloud_cover:list(()=>cover),precipitation:list(()=>rain)},current:{time:'2026-12-25T11:45',temperature_2m:31.4,weather_code:0}});
const sea={hourly:{time:['2026-12-25T00:00'],sea_level_height_msl:Array.from({length:48},(_,i)=>Math.sin(i/24*2*Math.PI))}};
test('nothing is asked before it is wanted, and a source that fails can be tried again',async()=>{
  let time=noon,down=true;
  const asked=[],names=[];
  const s=createSources({clock:()=>time,changed:n=>names.push(n),request:async url=>{
    asked.push(url);
    if(url.includes('bmkg')&&down)throw Error('offline');
    const body=url.includes('bmkg')?{Infogempa:{gempa:gempa('2026-12-22T22:52:10+00:00','-6.83,107.09','3.0')}}:url.includes('marine')?coasts.map(()=>sea):points.map(()=>sky(61,90,2));
    return {ok:true,json:async()=>body};
  }});
  assert.equal(asked.length,0);
  const warn=console.warn;console.warn=()=>{};
  await s.want('weather','quakes','tides');
  console.warn=warn;
  assert.equal(asked.length,4);
  assert.ok(s.weather.data&&s.tides.data&&!s.quakes.data&&s.quakes.failed);
  await s.want('weather','quakes','tides');
  assert.equal(asked.length,4,'no second request within a minute');
  down=false;
  await s.retry('quakes');
  assert.equal(s.quakes.data.length,1);
  assert.equal(s.quakes.at,noon);
  time+=6*6e4;
  await s.want('weather','quakes','tides');
  assert.equal(asked.length,8,'only the earthquakes again');
  // Two requests every five minutes keep far below the limit of BMKG.
  assert.equal(weatherOf(s.weather.data[0],noon,true).temperature,31.4);
  assert.equal(weatherOf(s.weather.data[0],noon).name,'Hujan');
  assert.deepEqual(names.slice(0,3).sort(),['quakes','tides','weather']);
});
test('clouds and rain belong to their own part of the island',()=>{
  const read=(c,v,r)=>({start,current:{},code:list(()=>c),cover:list(()=>v),rain:list(()=>r)});
  const rows=points.map(p=>p[2]<109?read(95,100,8):read(0,0,0)),map=paintSky(rows,noon);
  const at=(lon,lat,k)=>map[(Math.floor((lat+9.4)/4.4*27)*66+Math.floor((lon-104.4)/11*66))*4+k];
  assert.ok(at(107,-6.6,0)>215&&at(107,-6.6,1)>215&&at(107,-6.6,2)>200);
  assert.ok(at(112.7,-7.5,0)<40&&at(112.7,-7.5,1)<40);
  assert.deepEqual(skyOf(rows.at(-1),noon),[0,0,0]);
  assert.equal(cities.length,12);
});
test('the tide knows its direction and its hours, and gaps give no figure',()=>{
  const tide=tideOf({start,level:sea.hourly.sea_level_height_msl},start+2*HOUR);
  assert.ok(tide.rising&&tide.highAt===360&&tide.lowAt===1080&&Math.abs(tide.high-1)<1e-9);
  assert.equal(tideOf({start,level:undefined},noon),null);
  assert.equal(tideOf({start,level:Array(48).fill(null)},noon),null);
  assert.equal(tideOf({start,level:sea.hourly.sea_level_height_msl},start-HOUR),null);
  seaLevel(1);seaLevel(0);
});
test('every fixed text of the panel has an English one, and it comes in a file of its own',()=>{
  const code=readFileSync(new URL('../src/hari-ini.js',import.meta.url),'utf8');
  for(const [,text] of code.matchAll(/<(?:h3|p|small|span)>([A-Z][^<$`]{4,})</g))if(text.trim()!=='Banyuwangi')assert.notEqual(translate(text),text,text);
  assert.doesNotMatch(readFileSync(new URL('../app.js',import.meta.url),'utf8'),/marine-api/);
});
