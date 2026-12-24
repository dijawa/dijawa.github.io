import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browserName, deviceName, pace, report } from '../src/kelancaran.js';
import { byDay, dayOpen } from '../src/traffic.js';

test('the pace is the average and the slowest half second',()=>{
  const smooth=pace(Array(120).fill(1000/60));
  assert.ok(Math.abs(smooth.average-60)<.01&&Math.abs(smooth.lowest-60)<1);
  // Half a second at 10 fps in the middle of 60 fps.
  const mixed=pace([...Array(120).fill(1000/60),...Array(5).fill(100),...Array(120).fill(1000/60)]);
  assert.ok(mixed.lowest<=10.01&&mixed.average>50&&mixed.average<60);
  assert.deepEqual(pace([]),{average:0,lowest:0});
  assert.ok(pace([200]).lowest===5,'one slow frame is already an answer');
});

test('phones, computers and browsers get a name that says something',()=>{
  const chrome='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
  assert.equal(deviceName(chrome,{model:'SM-A546E',platformVersion:'15.0.0'}),'SM-A546E · Android 15');
  assert.equal(deviceName(chrome),'HP Android · Android 10');
  assert.equal(browserName(chrome),'Chrome 140');
  const iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
  assert.equal(deviceName(iphone),'iPhone · iOS 18.5');
  assert.equal(browserName(iphone),'Safari 18');
  assert.equal(deviceName('Mozilla/5.0 (Android 14; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0'),'HP Android · Android 14');
  assert.equal(deviceName('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'),'Komputer · Windows');
  const text=report({device:'A',browser:'B',graphics:'C',screen:'D',saving:true,rows:[{name:'Monas',average:28.4,lowest:9.52,late:true}]});
  assert.match(text,/Mode hemat: nyala/);
  assert.match(text,/Monas: rata-rata 28 fps, terendah 9,5 fps \(belum termuat penuh\)$/);
});

test('the run visits the seven places and sends nothing',()=>{
  const main=readFileSync('src/main.js','utf8'),source=readFileSync('src/kelancaran.js','utf8');
  for(const place of ['Monas','Bandung','Borobudur','Prambanan','Surabaya','Suramadu','Bromo'])assert.ok(main.includes(`['${place}',`),place);
  assert.ok(!/fetch|sendBeacon|XMLHttp|WebSocket/.test(source));
});

test('the holiday section of Bocimi is empty outside its hours',()=>{
  assert.ok(byDay({cls:0,p:[-3000,-76000]})&&!byDay({cls:2,p:[-3000,-76000]})&&!byDay({cls:0,p:[-3000,-60000]}));
  assert.deepEqual([6.9,7,16.9,17].map(dayOpen),[false,true,true,false]);
});
