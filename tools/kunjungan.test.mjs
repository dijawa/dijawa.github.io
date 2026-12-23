import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ID, meaning, start } from '../kunjungan.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const node=({id='',on,parent,data={},kind=''})=>{
  const b={id,dataset:data,classList:{contains:c=>c===kind||c==='on'&&!!on},closest:s=>s==='button'?b:s===parent?{}:null};
  return b;
};
function page(hostname,hash=''){
  const listeners={},scripts=[],button={};
  const document={cookie:'',head:{append:s=>scripts.push(s)},createElement:()=>({}),getElementById:()=>button,addEventListener:(t,f)=>{listeners[t]=f;}};
  const window={document,addEventListener(){},location:{hostname,origin:'https://'+hostname,pathname:'/',search:'?utm_source=wa',hash}};
  return {window,listeners,scripts,button,calls:()=>(window.dataLayer??[]).map(a=>[...a])};
}
globalThis.localStorage??={};

test('statistics run only on the published site, without the map position or ads',()=>{
  const local=page('localhost');start(local.window);
  assert.equal(local.scripts.length,0);
  const live=page('dijawa.github.io','#lihat=-6.1,106.8');start(live.window);
  assert.equal(live.scripts.length,1);
  const [consent,,config]=live.calls();
  assert.equal(consent[2].ad_storage,'denied');
  assert.equal(config[1],ID);
  assert.equal(config[2].page_location,'https://dijawa.github.io/?utm_source=wa');
  assert.equal(config[2].allow_google_signals,false);
});

test('the button stops and restarts them, and the choice is kept',()=>{
  const p=page('dijawa.github.io');start(p.window);
  const click=()=>p.listeners.click({isTrusted:true,target:node({id:'playHunt'})}),count=()=>p.calls().length;
  const first=count();click();
  assert.deepEqual(p.calls().at(-1),['event','select_content',{content_type:'permainan',content_id:'berburu_ikon'}]);
  p.button.onclick();click();
  assert.equal(count(),first+1);
  assert.equal(p.window['ga-disable-'+ID],true);
  const later=page('dijawa.github.io');start(later.window);
  assert.equal(later.scripts.length,0);
  later.button.onclick();
  assert.equal(later.scripts.length,1);
});

test('clicks get fixed names, and turning an event off is not counted',()=>{
  assert.deepEqual(meaning(node({data:{event:'port'},kind:'switch'})),['acara','port']);
  assert.equal(meaning(node({data:{event:'port'},kind:'switch',on:true})),null);
  assert.deepEqual(meaning(node({data:{mode:'storm'},parent:'#weather'})),['cuaca','storm']);
  assert.equal(meaning(node({data:{mode:'krl'}})),null);
  assert.equal(meaning(node({id:'plus'})),null);
  assert.equal(meaning({closest:()=>null}),null);
});

test('both pages explain the statistics and offer the button',()=>{
  for(const file of ['index.html','tentang.html']){
    const html=read(file);
    assert.ok(html.includes('Google Analytics')&&html.includes('id="statsToggle"')&&html.includes('./kunjungan.js'),file);
  }
  for(const [,id] of read('kunjungan.js').matchAll(/(?:^|[{,])(play\w+|photo\w+|shareView|placeShare|install):/gm))assert.ok(read('index.html').includes('id="'+id+'"'),id);
});
