import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { isApple, loadedFiles } from '../src/pwa.js';
import { decodeView } from '../src/share.js';
import { stamps } from './version-app.mjs';

const root=new URL('../',import.meta.url),site='https://dijawa.github.io/';
const read=file=>readFileSync(new URL(file,root),'utf8');
const size=file=>{
  const b=readFileSync(new URL(file,root));
  if(b.readUInt32BE(0)===0x89504e47)return b.readUInt32BE(16)+'x'+b.readUInt32BE(20);
  for(let i=2;i<b.length;i+=2+b.readUInt16BE(i+2))if([0xc0,0xc1,0xc2].includes(b[i+1]))return b.readUInt16BE(i+7)+'x'+b.readUInt16BE(i+5);
};

test('the manifest can be installed and its pictures have the sizes it names',()=>{
  const m=JSON.parse(read('assets/icons/site.webmanifest')),base=site+'assets/icons/site.webmanifest';
  assert.equal(new URL(m.start_url,base).href,site);
  assert.equal(new URL(m.scope,base).href,site);
  assert.equal(m.display,'standalone');
  assert.ok(m.icons.some(i=>i.purpose==='maskable'));
  for(const {src,sizes} of [...m.icons,...m.screenshots])assert.equal(size(new URL(src,base).pathname.slice(1)),sizes,src);
  for(const {name,url} of m.shortcuts)assert.ok(decodeView(new URL(url,base).hash),name);
});

test('search engines find the page and its description',()=>{
  const pages=[...read('sitemap.xml').matchAll(/<loc>([^<]+)</g)].map(m=>m[1]);
  assert.deepEqual(pages,[site]);
  assert.match(read('robots.txt'),new RegExp('Sitemap: '+site+'sitemap.xml'));
  for(const page of pages){
    const html=read(page.slice(site.length)||'index.html');
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)[1],page);
    const description=html.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.ok(description.length>70&&description.length<=160,page+' '+description.length);
    assert.equal(html.match(/<h1[ >]/g).length,1);
    assert.doesNotMatch(html,/<meta name="robots" content="[^"]*noindex/);
    for(const [,json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs))assert.equal(JSON.parse(json)['@context'],'https://schema.org');
  }
});

test('the published site holds every root file, and sw.js belongs to this build',()=>{
  const copied=read('.github/workflows/pages.yml').match(/cp (.*) _site\//)[1].split(' ');
  for(const file of ['index.html','404.html','kunjungan.js','app.js','sw.js','robots.txt','sitemap.xml'])assert.ok(copied.includes(file),file);
  assert.ok(read('sw.js').includes(stamps().lines));
});

test('only iPhones and iPads get the written instructions',()=>{
  assert.ok(isApple({userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)'}));
  assert.ok(isApple({userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X)',maxTouchPoints:5}));
  assert.ok(!isApple({userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X)',maxTouchPoints:0}));
  assert.ok(!isApple({userAgent:'Mozilla/5.0 (Linux; Android 15)',maxTouchPoints:5}));
  assert.deepEqual(loadedFiles([{name:site+'a'},{name:site+'a'},{name:'https://dijawa.github.io.example/b'}],site.slice(0,-1)),[site+'a']);
});

// The worker runs here with small stand-ins for the browser.
function worker(fetch,{stores=new Map(),source=read('sw.js')}={}){
  const listeners={},waited=[],key=r=>typeof r==='string'?new URL(r,site).href:r.url;
  const open=async name=>{
    if(!stores.has(name))stores.set(name,new Map());
    const map=stores.get(name);
    return {put:async(r,v)=>{map.set(key(r),v);},keys:async()=>[...map.keys()].map(url=>({url})),delete:async r=>map.delete(key(r)),
      addAll:async list=>{for(const r of list)map.set(key(r),await fetch(key(r)));}};
  };
  const caches={open,keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name),
    match:async r=>{for(const map of stores.values())if(map.has(key(r)))return map.get(key(r)).clone();}};
  const self={location:site+'sw.js',addEventListener:(type,f)=>{listeners[type]=f;},skipWaiting(){},clients:{claim(){}}};
  vm.runInNewContext(source,{self,caches,fetch:async r=>fetch(key(r)),URL,Error,Promise,Array,clearTimeout,setTimeout:(f,ms)=>{waited.push(ms);return setTimeout(f,20);},Date,Math});
  const run=async(type,event={})=>{
    const waits=[];let answer;
    listeners[type]({...event,waitUntil:p=>waits.push(p),respondWith:p=>{answer=p;}});
    const response=await answer;
    await Promise.all(waits);
    return response;
  };
  const get=(path,mode='cors')=>run('fetch',{request:{url:site+path,method:'GET',mode,headers:new Headers()}});
  return {stores,run,get,waited};
}

test('the worker prefers the network and falls back to its copies',async()=>{
  const app=stamps().app;
  let net='online';
  const sw=worker(url=>{
    if(net==='offline')throw TypeError('offline');
    if(net==='slow')return new Promise(()=>{});
    return new Response(url===site?'<script src="'+app+'">':net+' '+url);
  });
  sw.stores.set('dijawa-shell-old',new Map());sw.stores.set('other-app',new Map());
  await sw.run('install');await sw.run('activate');
  assert.ok(!sw.stores.has('dijawa-shell-old')&&sw.stores.has('other-app'));
  assert.match(await(await sw.get('data/a.bin.gz')).text(),/^online/);
  net='newer';
  assert.match(await(await sw.get('data/a.bin.gz')).text(),/^newer/);
  for(net of ['offline','slow']){
    assert.match(await(await sw.get('data/a.bin.gz')).text(),/^newer/);
    assert.match(await(await sw.get('?utm=x','navigate')).text(),/app\.js/);
    assert.match(await(await sw.get('lain','navigate')).text(),/app\.js/);
  }
  assert.deepEqual(sw.waited.slice(-3),[5000,150,150]);
  net='offline';
  await assert.rejects(sw.get('data/b.bin.gz'));
  assert.equal(await sw.get('api/cgk/live'),undefined);
  net='online';
  await sw.run('message',{data:{keep:[site+'data/c.bin.gz','https://example.com/x']}});
  for(let i=0;i<610;i++)await sw.get('assets/metro/metro-'+i+'.bin.gz');
  net='offline';
  assert.ok(await sw.get('data/c.bin.gz'));
  const tiles=[...sw.stores].filter(([name])=>name.startsWith('dijawa-peta-'));
  assert.equal(tiles.reduce((n,[,map])=>n+map.size,0),600);
  assert.ok(![...sw.stores.values()].some(map=>map.has('https://example.com/x')));
});

// sw.js as the build writes it when these files are different.
const release=changed=>{
  const {lines}=stamps({read:path=>changed[path]??readFileSync(new URL(path,root))});
  return read('sw.js').replace(/^const VERSION=.*\n.*$/m,()=>lines);
};

test('one other tile of Cirebon keeps the copies of Jakarta and Bandung',async()=>{
  const tile='assets/metro/metro-cb13134-8501.bin.gz',others=['data/metro.bin.gz','assets/metro/metro-jk0.bin.gz','assets/landmarks/tiles.json','assets/metro/metro-bd13077-8516.bin.gz'];
  const page=url=>new Response(url===site?'<script src="'+stamps().app+'">':'isi '+url);
  const old=worker(page),kept=()=>[...old.stores.values()].flatMap(map=>[...map.keys()]);
  await old.run('install');await old.run('activate');
  for(const path of [tile,...others])await old.get(path);
  const next=async changed=>{const sw=worker(page,{stores:old.stores,source:release(changed)});await sw.run('install');await sw.run('activate');};
  await next({});
  for(const path of [tile,...others])assert.ok(kept().includes(site+path),path);
  await next({[tile]:Buffer.from('baru')});
  assert.ok(!kept().includes(site+tile));
  for(const path of others)assert.ok(kept().includes(site+path),path);
  await next({'assets/metro/metro-bd13077-8516.bin.gz':Buffer.from('baru')});
  assert.ok(!kept().includes(site+others[3])&&kept().includes(site+others[1]));
});

test('the largest region gives up its oldest copies first',async()=>{
  const sw=worker(url=>new Response(url)),keys=region=>[...[...sw.stores].find(([name])=>name.includes('-'+region+'-'))[1].keys()];
  await sw.get('assets/metro/metro-jk0.bin.gz');
  for(let i=0;i<605;i++)await sw.get('assets/metro/metro-cb'+i+'.bin.gz');
  assert.equal(keys('jabodetabek').length,1);
  assert.equal(keys('cirebon').length,599);
  assert.ok(!keys('cirebon').includes(site+'assets/metro/metro-cb0.bin.gz'));
});

test('a half published release is not installed',async()=>{
  const sw=worker(()=>new Response('page of another release'));
  await assert.rejects(sw.run('install'));
});
