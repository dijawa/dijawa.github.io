// Offline support. The network always comes first, so a new release shows at
// once; the copies here are used when it is gone or slower than five seconds.
// tools/version-app.mjs fills in the two versions on every build.
const VERSION='b9b39362ac',DATA='2a69fc944d',APP='./app.js?v=2584b7c33b';
const SHELL='dijawa-shell-'+VERSION,FILES='dijawa-files-'+DATA,TILES='dijawa-tiles-'+DATA;
const PATIENCE=5000,MOST_TILES=600;
// After one slow answer the copies come first for a while, not five seconds later each.
let slowUntil=0;
const home=new URL('./',self.location).href,app=new URL(APP,home).href;
const tile=/\/assets\/(?:metro|landmarks|terrain)\//;

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(SHELL),page=await fetch(home,{cache:'reload'});
  // Halfway through a release the page may still belong to the previous app.js.
  if(!page.ok||!(await page.clone().text()).includes(APP))throw Error('Halaman belum sesuai dengan versi ini');
  await cache.addAll([APP,'assets/icons/site.webmanifest','assets/icons/favicon.svg','assets/icons/icon-192.png']);
  await cache.put(home,page);
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())
    if(name.startsWith('dijawa-')&&![SHELL,FILES,TILES].includes(name))await caches.delete(name);
  await self.clients.claim();
})()));

const isHome=url=>[home,home+'index.html'].includes(url.origin+url.pathname);
// Page and app.js are only stored together, by install.
const isShell=url=>isHome(url)||url.pathname===new URL(app).pathname;
const wanted=url=>url.href.startsWith(home)&&!url.pathname.startsWith('/api/')&&!url.pathname.endsWith('/sw.js');

async function store(url,response){
  try{
    const tiles=tile.test(url),cache=await caches.open(tiles?TILES:FILES);
    await cache.put(url,response);
    if(!tiles)return;
    const keys=await cache.keys();
    for(const old of keys.slice(0,Math.max(0,keys.length-MOST_TILES)))await cache.delete(old);
  }catch{/* The device is full: the app still works online. */}
}

async function saved(url,navigate){
  const options={ignoreVary:true};
  if(isHome(url))return caches.match(home,options);
  return await caches.match(url.href,options)??(navigate?caches.match(home,options):undefined);
}

self.addEventListener('fetch',event=>{
  const {request}=event,url=new URL(request.url);
  url.hash='';
  if(request.method!=='GET'||request.headers.has('range')||!wanted(url))return;
  const asked=Date.now();
  const network=fetch(request).then(response=>{
    if(Date.now()-asked<PATIENCE)slowUntil=0;
    if(response.status===200&&!isShell(url))event.waitUntil(store(url.href,response.clone()));
    return response;
  });
  event.respondWith((async()=>{
    let timer;
    const patience=new Promise(resolve=>{timer=setTimeout(()=>{slowUntil=Math.max(slowUntil,Date.now()+30000);resolve();},asked<slowUntil?150:PATIENCE);});
    try{
      const response=await Promise.race([network,patience]);
      if(response&&response.status<500)return response;
    }catch{/* Offline. */}
    finally{clearTimeout(timer);}
    return await saved(url,request.mode==='navigate')??network;
  })());
});

// The first visit loads its map before this worker runs. The page then lists
// those files, and they are copied from the browser cache.
self.addEventListener('message',event=>{
  if(!Array.isArray(event.data?.keep))return;
  event.waitUntil((async()=>{
    for(const address of event.data.keep){
      const url=new URL(address,home);
      if(!wanted(url)||isShell(url)||await caches.match(url.href,{ignoreVary:true}))continue;
      try{
        const response=await fetch(url.href,{cache:'force-cache'});
        if(response.status===200)await store(url.href,response);
      }catch{return;}
    }
  })());
});
