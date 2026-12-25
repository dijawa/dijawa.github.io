// Measure the site: size per region, what the first visit downloads and keeps
// in memory, and what a visitor downloads again after a release.
//
//     npm run ukur
//     npm run ukur -- hp     (first visit and one release on a phone)
//
// Needs Playwright with Chromium for the browser part: npm i -g playwright.
// BROWSER_BIN can point to a local Chrome installation with playwright-core.
// Only the files changed by the simulated release are kept in memory.
import { createServer } from 'node:http';
import { stamps } from './version-app.mjs';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { prefixes, regionOf, root, siteFiles, summary } from './regions.mjs';

const mb=n=>(n/1e6).toFixed(1)+' MB',table=prefixes(),files=siteFiles();
const {bytes,files:count,regions}=summary(files,table);
console.log(`Situs: ${mb(bytes)}, ${count} berkas`);
for(const [name,r] of Object.entries(regions).sort((a,b)=>b[1].bytes-a[1].bytes))console.log(`  ${name}: ${mb(r.bytes)}, ${r.files} berkas`);

let playwright;
try{playwright=createRequire(import.meta.url)(process.env.BROWSER_BIN?'playwright-core':'playwright');}
catch{console.log('Playwright tidak ada, jadi buka pertama tidak diukur. Pasang dengan: npm i -g playwright');process.exit();}

// GitHub Pages gives every file a new ETag on each release, also when its
// contents are the same. A copy here is only fresh for a second, not ten minutes.
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json','.txt':'text/plain'};
async function publish(){
  const site=new Map(),published=new Set(files.map(([path])=>path));
  const state={site,release:1,log:[],last:0};
  const server=createServer((req,res)=>{
    const path=decodeURIComponent(req.url.split('?')[0]).slice(1)||'index.html',file=join(root,path),etag=`"${state.release}"`;
    state.last=performance.now();
    if(path.includes('..')||!published.has(path))return res.writeHead(404).end();
    const head={'Content-Type':types[extname(path)]??'application/gzip','Cache-Control':'max-age=1',ETag:etag};
    if(req.headers['if-none-match']===etag){state.log.push([path,0]);return res.writeHead(304,head).end();}
    let body=site.get(path)??readFileSync(file);
    if(/\.(html|js|json|svg|webmanifest|txt)$/.test(path)){body=gzipSync(body);head['Content-Encoding']='gzip';}
    state.log.push([path,body.length]);
    res.writeHead(200,{...head,'Content-Length':body.length}).end(body);
  });
  await new Promise(done=>server.listen(0,'127.0.0.1',done));
  state.address='http://127.0.0.1:'+server.address().port+'/';
  state.close=()=>{server.close();server.closeAllConnections();site.clear();};
  return state;
}

// Adds up the textures and buffers that the graphics card holds.
function watchGpu(){
  const P=WebGL2RenderingContext.prototype,sizes=new Map(),bound=new Map(),wrap=(name,f)=>{const old=P[name];P[name]=function(...a){f(a,this);return old.apply(this,a);};};
  const per=(gl,f)=>({[gl.R8]:1,[gl.R8UI]:1,[gl.RED]:1,[gl.RG8]:2,[gl.RG]:2,[gl.RGB8]:3,[gl.SRGB8]:3,[gl.R16F]:2,[gl.RG16F]:4,[gl.RGBA16F]:8,[gl.RGBA32F]:16,[gl.RGBA32UI]:16,[gl.DEPTH_COMPONENT16]:2})[f]??4;
  const put=(kind,target,size)=>{const o=bound.get(kind+(target>=34069&&target<=34074?34067:target));if(o)sizes.set(o,{kind,size});};
  // Everything is uploaded as usual, but drawing without a graphics card takes minutes.
  for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])P[name]=()=>{};
  wrap('bindTexture',([t,o])=>bound.set('t'+t,o));
  wrap('bindBuffer',([t,o])=>bound.set('b'+t,o));
  wrap('texStorage2D',([t,l,f,w,h],gl)=>put('t',t,w*h*per(gl,f)*(l>1?4/3:1)*(t===gl.TEXTURE_CUBE_MAP?6:1)));
  wrap('texStorage3D',([t,l,f,w,h,d],gl)=>put('t',t,w*h*d*per(gl,f)*(l>1?4/3:1)));
  wrap('texImage2D',(a,gl)=>{if(a.length>8&&!a[1])put('t',a[0],a[3]*a[4]*per(gl,a[2]));});
  wrap('bufferData',([t,data])=>put('b',t,data?.byteLength??data??0));
  for(const name of ['deleteTexture','deleteBuffer'])wrap(name,([o])=>sizes.delete(o));
  window.gpu=()=>{const sum={t:0,b:0};for(const {kind,size} of sizes.values())sum[kind]+=size;return sum;};
}

const wait=ms=>new Promise(done=>setTimeout(done,ms));
async function settled(page,state){
  await page.waitForFunction('!document.body.dataset.start',null,{timeout:120000});
  const from=performance.now();
  do await wait(500);while(performance.now()-Math.max(from,state.last)<5000&&performance.now()-from<60000);
}
async function memory(page){
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('HeapProfiler.collectGarbage');await cdp.send('HeapProfiler.collectGarbage');
  const {usedSize,backingStorageSize=0}=await cdp.send('Runtime.getHeapUsage'),{t,b}=await page.evaluate('gpu()');
  return `JavaScript ${mb(usedSize+backingStorageSize)}, tekstur ${mb(t)}, geometri ${mb(b)}`;
}
function downloads(state){
  const {log}=state;
  const by={};let sum=0,n=0,checked=0;
  for(const [path,size] of log){if(size){sum+=size;n++;by[regionOf(path,table)]=(by[regionOf(path,table)]??0)+size;}else checked++;}
  const twice=n-new Set(log.filter(r=>r[1]).map(r=>r[0])).size;
  state.log=[];
  return `${mb(sum)}, ${n} berkas${twice?`, ${twice} di antaranya dua kali`:''}${checked?`, ${checked} hanya diperiksa`:''} (${Object.entries(by).map(([k,v])=>k+' '+mb(v)).join(', ')})`;
}
const saved=page=>page.evaluate(async()=>{
  const all=[];
  for(const name of await caches.keys())for(const r of await(await caches.open(name)).keys())all.push(new URL(r.url).pathname.slice(1));
  return all;
});
const perRegion=list=>Object.entries(list.reduce((s,p)=>{const r=regionOf(p,table);s[r]=(s[r]??0)+1;return s;},{})).map(([k,v])=>k+' '+v).join(', ');

const browser=await playwright.chromium.launch({executablePath:process.env.BROWSER_BIN,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist',
  // Nothing leaves this machine. A Playwright route would switch off the browser cache.
  '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']});
async function visit(name,options,more){
  const state=await publish(),out=[],say=text=>out.push(text),context=await browser.newContext(options);
  try{
    await context.addInitScript(watchGpu);
    const page=await context.newPage();
    page.on('pageerror',error=>say('  galat: '+error.message));
    await page.goto(state.address,{waitUntil:'commit'});
    await settled(page,state);
    say(`${name}, buka pertama di Monas: unduh ${downloads(state)}`);
    say('  memori: '+await memory(page));
    await more?.({page,context,state,say});
  }finally{await context.close();state.close();}
  return out.join('\n');
}
// Fly to Bandung and Cirebon, and back to Monas.
async function travel({page,state,say}){
  for(const [id,region] of [['bandung','bandung'],['cirebon','cirebon'],['monas','jabodetabek']]){
    await page.evaluate(id=>{const r=document.getElementById('region');r.value=id;r.onchange({target:r});},id);
    const from=performance.now();
    // Returning to Monas can be entirely offline, with no server requests.
    if(id==='monas')await wait(2200);
    else while(!state.log.some(([path])=>/^assets\/metro/.test(path)&&regionOf(path,table)===region)&&performance.now()-from<120000)await wait(300);
    await settled(page,state);
    say(`Lalu ke ${id}: unduh ${downloads(state)}`);
    say('  memori: '+await memory(page));
  }
}
// Publish a release with a new app.js and one other tile of Cirebon.
async function update({page,context,state,say}){
  await travel({page,state,say:()=>{}});
  say('Salinan offline sebelum rilis: '+perRegion(await saved(page)));
  const {site}=state,tile=files.find(([path])=>path.startsWith('assets/metro/metro-cb'))[0];
  const read=path=>site.get(path)??readFileSync(join(root,path));
  site.set(tile,gzipSync(gunzipSync(read(tile)),{level:1}));
  site.set('app.js',Buffer.from(read('app.js')+'\n'));
  const {html,lines,maps,files:entries}=stamps({read});
  site.set('index.html',Buffer.from(html));
  site.set('sw.js',Buffer.from(read('sw.js').toString().replace(/^const VERSION=.*\n.*\n.*$/m,()=>lines)));
  site.set('assets/versions/cirebon.json',Buffer.from(JSON.stringify({version:maps.cirebon,entries:entries.cirebon})));
  state.release++;
  await page.close();
  const again=await context.newPage();
  await again.goto(state.address,{waitUntil:'commit'});
  // The page looks for a new sw.js once the map is ready.
  await settled(again,state);
  await wait(3000);
  say('Buka lagi setelah rilis yang mengubah satu petak Cirebon: unduh '+downloads(state));
  say('Salinan offline setelah rilis itu: '+perRegion(await saved(again)));
}
const screen={viewport:{width:640,height:400}};
try{
  const all=await Promise.allSettled([visit('HP',{...playwright.devices['Pixel 7']},update),...process.argv[2]==='hp'?[]:[visit('Komputer',screen,travel),visit('Komputer kedua',screen,update)]]);
  for(const {value,reason} of all)console.log(value??'galat: '+reason.stack);
  if(all.some(r=>r.reason))process.exitCode=1;
}finally{await browser.close();}
