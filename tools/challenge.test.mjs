import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeChallenge, encodeChallenge, seeded, versus } from '../src/challenge.js';
import { decodeView } from '../src/share.js';
import { pickTrip } from '../src/arcade/ojol.js';
import { people } from '../src/arcade/angkot.js';
import { steps } from '../src/guide.js';

test('a challenge survives the way through a link',()=>{
  const round={id:'ojol',score:42500,option:'hujan',seed:4294967295,from:{x:-884,n:640}};
  assert.deepEqual(decodeChallenge(encodeChallenge(round)),round);
  // Other games always begin at the same place.
  assert.deepEqual(decodeChallenge(encodeChallenge({...round,id:'angkot',option:'abang'})),{id:'angkot',score:42500,option:'abang',seed:4294967295});
  assert.equal(encodeChallenge({id:'harian'}),'#main=harian');
  assert.equal(decodeView(encodeChallenge(round)),null);
});

test('an edited link cannot bring in anything else',()=>{
  assert.equal(decodeChallenge('#main=lain&skor=3'),null);
  assert.equal(decodeChallenge('#main=__proto__'),null);
  assert.equal(decodeChallenge('#lihat=1,2,3'),null);
  assert.deepEqual(decodeChallenge('#main=heli&skor=-5&undi=zzzzzzz&pilih=<b>&dari=1e9,2'),{id:'heli'});
  assert.deepEqual(decodeChallenge('#main=heli&skor=1e5&dari=149999,99999'),{id:'heli'});
});

test('the same seed gives the same round',()=>{
  const row=k=>{const roll=seeded(k);return [roll(),roll(),roll()];};
  assert.deepEqual(row(77),row(77));
  assert.notDeepEqual(row(77),row(78));
  assert.deepEqual(people(2500,seeded(9)),people(2500,seeded(9)));
  const list=Array.from({length:30},(_,i)=>({name:'p'+i,x:100+i*7,n:i})),graph={route:(a,b)=>({length:b.x})};
  assert.equal(pickTrip({x:0,n:0},list,graph,70,380,seeded(3)).place,pickTrip({x:0,n:0},list,graph,70,380,seeded(3)).place);
});

test('the result says who is ahead',()=>{
  const f=n=>n+' poin';
  assert.match(versus(360,340,f),/menang! Unggul 20 poin/);
  assert.match(versus(340,340,f),/^Seri/);
  assert.match(versus(300,340,f),/^Kurang 41 poin/);
});

test('the guide starts hidden and its cards point at controls on the page',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/<section id="guide"[^>]*\bhidden\b/);
  for(const touch of [true,false]){
    const list=steps(touch);
    assert.equal(list.length,3);
    for(const s of list)if(s.at)assert.ok(html.includes('id="'+s.at+'"'));
  }
  for(const id of ['guide','guideTitle','guideText','guideNext','guideSkip','guideDots','guideOpen'])assert.ok(html.includes('id="'+id+'"'),id);
});
