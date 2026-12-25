import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initialLanguage } from '../src/language.js';
import { translate } from '../src/locales/english.js';
import id from '../src/locales/id.json' with {type:'json'};
import en from '../src/locales/en.json' with {type:'json'};
import { hunt } from '../src/landmark-list.js';
import { steps } from '../src/guide.js';
import { timeline } from '../src/tour-path.js';

const page=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('browser language supplies a default, explicit preferences win',()=>{
  assert.equal(initialLanguage(null,'en-US'),'en');
  assert.equal(initialLanguage(null,'id-ID'),'id');
  assert.equal(initialLanguage('en','id'),'en');
  assert.equal(initialLanguage('id','en'),'id');
  assert.equal(initialLanguage('unknown','fr'),'id');
});

test('every catalogue entry, onboarding step and game clue has a translation',()=>{
  assert.deepEqual(Object.keys(id).sort(),Object.keys(en).sort());
  for(const [key,value] of Object.entries(id)){
    assert.ok(en[key]?.trim(),key);
    assert.equal(translate(value),en[key],key);
  }
  const translated=text=>assert.notEqual(translate(text,true),text,text);
  for(const [, , ,clue] of hunt)translated(clue);
  for(const touch of [true,false])for(const step of steps(touch)){
    translated(step.title);
    translated(step.text);
  }
  for(const [,heading] of page.matchAll(/<h[23][^>]*>([^<]+)<\/h[23]>/g))translated(heading);
  assert.equal(translate('Alun-Alun Situbondo',true),'Alun-Alun Situbondo');
});

test('six menu buttons group transport modes and keep sound in settings',()=>{
  const body=page.split('<div id="body">')[1].split('</div>')[0];
  const panels=[...body.matchAll(/aria-controls="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(panels.length,6);
  assert.equal(new Set(panels).size,6);
  for(const panel of panels)assert.ok(page.includes('id="'+panel+'"'));
  const sheet=id=>page.split('id="'+id+'"')[1].split('</section>')[0];
  assert.equal(sheet('transitSheet').match(/<details/g).length,3);
  assert.match(sheet('transitSheet'),/data-mode="air"/);
  assert.match(sheet('mapSheet'),/id="labelCategory"/);
  assert.match(sheet('options'),/id="masterSound"/);
  assert.match(body,/>Transport<\/button>/);
});

test('reduced motion holds the camera at each stop without interpolating',()=>{
  const stops=[{x:1},{x:2},{x:3}];
  const tour=timeline(stops,1,true);
  for(let t=0;t<tour.seconds;t+=.1)assert.ok(stops.includes(tour.at(t).view));
  assert.equal(tour.at(1.6).view,stops[1]);
  assert.equal(tour.at(tour.seconds).view,stops[2]);
});
