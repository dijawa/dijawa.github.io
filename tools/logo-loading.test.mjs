import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { logoLoading } from '../src/logo-loading.js';

function fake(loading){
  const names=new Set(loading?['data-loading']:[]),first={},listeners=[];
  return {first,firstElementChild:first,addEventListener:(_,f)=>listeners.push(f),
    hasAttribute:n=>names.has(n),setAttribute:n=>names.add(n),removeAttribute:n=>names.delete(n),
    wave:target=>listeners.forEach(f=>f({target})),get on(){return names.has('data-loading');}};
}

test('the logo ripples during a real wait and finishes its wave',()=>{
  const logo=fake(),update=logoLoading(logo);
  update(true,0);update(true,200);assert.ok(!logo.on);
  update(false,250);update(true,400);update(true,600);assert.ok(!logo.on);
  update(true,700);assert.ok(logo.on);
  // A gap between two tiles does not stop it.
  update(false,800);logo.wave(logo.first);update(true,1000);logo.wave(logo.first);assert.ok(logo.on);
  update(false,1100);update(false,1500);
  logo.wave({});assert.ok(logo.on);
  logo.wave(logo.first);assert.ok(!logo.on);
});

test('it runs from the first paint and never sticks',()=>{
  const logo=fake(true),update=logoLoading(logo);
  update(true,0);assert.ok(logo.on);
  update(false,100);update(false,3400);assert.ok(logo.on);
  update(false,3500);assert.ok(!logo.on);
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const [,h1]=html.match(/<h1 data-loading aria-label="DIJAWA">(.*?)<\/h1>/);
  assert.equal(h1.replace(/<[^>]+>/g,''),'DIJAWA');
  assert.equal(h1.match(/<b>/g).length,6);
  assert.match(html,/body:not\(\[data-start="error"\]\) h1\[data-loading\] b\{animation:/);
});
