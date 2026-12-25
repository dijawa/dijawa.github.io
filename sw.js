// Offline support. The network always comes first, so a new release shows at
// once; the copies here are used when it is gone or slower than five seconds.
// tools/version-app.mjs fills in the next three lines on every build. Every region
// of the map has a version and copies of its own, 'umum' is all that they share.
const VERSION='86a51c4bf9',APP='./app.js?v=d1a109ec55';
const MAPS={"umum":"dce9feb59e","jabodetabek":"5ecc535221","banten":"acee89c0cb","bawean":"91a9f8aede","jatengbarat":"8bc4fd69a7","jember":"f72113ad99","jogjasolo":"6e34c15467","kangean":"3d335561d0","karimunjawa":"872095ea77","madiun":"444137d4c2","madura":"653e685b0c","malang":"167f85215f","masalembu":"f19c8ba513","muria":"2200972011","priangan":"dbd9ec8c95","semarang":"51592cd8e1","sukabumi":"6fe80fbdb7","surabaya":"db62d2cec4","ujungtimur":"d2ecb2496d","bandung":"1a0b0e7f14","cirebon":"6db8ee3717","java":"8298dc1d26"},PREFIXES=[["assets/metro-banten/","banten"],["data/metro-banten.","banten"],["assets/metro-bawean/","bawean"],["data/metro-bawean.","bawean"],["assets/metro-jatengbarat/","jatengbarat"],["data/metro-jatengbarat.","jatengbarat"],["assets/metro-jember/","jember"],["data/metro-jember.","jember"],["assets/metro-jogjasolo/","jogjasolo"],["data/metro-jogjasolo.","jogjasolo"],["assets/metro-kangean/","kangean"],["data/metro-kangean.","kangean"],["assets/metro-karimunjawa/","karimunjawa"],["data/metro-karimunjawa.","karimunjawa"],["assets/metro-madiun/","madiun"],["data/metro-madiun.","madiun"],["assets/metro-madura/","madura"],["data/metro-madura.","madura"],["assets/metro-malang/","malang"],["data/metro-malang.","malang"],["assets/metro-masalembu/","masalembu"],["data/metro-masalembu.","masalembu"],["assets/metro-muria/","muria"],["data/metro-muria.","muria"],["assets/metro-priangan/","priangan"],["data/metro-priangan.","priangan"],["assets/metro-semarang/","semarang"],["data/metro-semarang.","semarang"],["assets/metro-sukabumi/","sukabumi"],["data/metro-sukabumi.","sukabumi"],["assets/metro-surabaya/","surabaya"],["data/metro-surabaya.","surabaya"],["assets/metro-ujungtimur/","ujungtimur"],["data/metro-ujungtimur.","ujungtimur"],["data/java.","java"],["assets/metro/metro-bd","bandung"],["assets/metro/metro-cb","cirebon"],["data/metro-cirebon.","cirebon"],["assets/model/bandung.","bandung"],["assets/model/cirebon.","cirebon"],["assets/model/banten.","banten"],["assets/model/sukabumi.","sukabumi"],["assets/model/priangan.","priangan"],["assets/model/jatengbarat.","jatengbarat"],["assets/model/semarang.","semarang"],["assets/model/jogjasolo.","jogjasolo"],["assets/model/muria.","muria"],["assets/model/madiun.","madiun"],["assets/model/surabaya.","surabaya"],["assets/model/madura.","madura"],["assets/model/malang.","malang"],["assets/model/jember.","jember"],["assets/model/ujungtimur.","ujungtimur"],["assets/model/karimunjawa.","karimunjawa"],["assets/model/bawean.","bawean"],["assets/model/kangean.","kangean"],["assets/model/masalembu.","masalembu"],["assets/metro/","jabodetabek"],["assets/landmarks/","jabodetabek"]];
const DATA="./";
const SHELL='dijawa-shell-'+VERSION,FILES='dijawa-files-'+MAPS.umum;
const tilesOf=region=>'dijawa-peta-'+region+'-'+MAPS[region];
const REGIONS=Object.keys(MAPS).filter(name=>name!=='umum').map(tilesOf);
const PATIENCE=5000,MOST_TILES=600;
// After one slow answer the copies come first for a while, not five seconds later each.
let slowUntil=0;
const home=new URL('./',self.location).href,base=new URL(DATA,home).href,app=new URL(APP,home).href;
const regionOf=url=>PREFIXES.find(([prefix])=>url.startsWith(base+prefix))?.[1];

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
    if(name.startsWith('dijawa-')&&![SHELL,FILES,...REGIONS].includes(name))await caches.delete(name);
  await self.clients.claim();
})()));

const isHome=url=>[home,home+'index.html'].includes(url.origin+url.pathname);
// Page and app.js are only stored together, by install.
const isShell=url=>isHome(url)||url.pathname===new URL(app).pathname;
const wanted=url=>url.href.startsWith(home)?!url.pathname.startsWith('/api/')&&!url.pathname.endsWith('/sw.js'):url.href.startsWith(base);

// The regions share one limit. The oldest copies of the largest one go first.
async function trim(){
  const kept=[];
  for(const name of REGIONS){const cache=await caches.open(name);kept.push({cache,keys:await cache.keys()});}
  for(let spare=kept.reduce((n,{keys})=>n+keys.length,0)-MOST_TILES;spare>0;spare--){
    const {cache,keys}=kept.reduce((a,b)=>b.keys.length>a.keys.length?b:a);
    await cache.delete(keys.shift());
  }
}

async function store(url,response){
  try{
    const region=regionOf(url);
    await(await caches.open(region?tilesOf(region):FILES)).put(url,response);
    if(region)await trim();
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
