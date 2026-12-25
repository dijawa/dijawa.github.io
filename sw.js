// Offline support. The network always comes first, so a new release shows at
// once; the copies here are used when it is gone or slower than five seconds.
// tools/version-app.mjs fills in the next three lines on every build. Every region
// of the map has a version and copies of its own, 'umum' is all that they share.
const VERSION='950a6f5e0c',APP='./app.js?v=ce8826343e';
const MAPS={"umum":"d05f084568","bandung":"5ad60f0426","banten":"924801ef80","bawean":"6160f3ef0c","cirebon":"16064c815b","jabodetabek":"ab10c094b7","jatengbarat":"3f5e278ca8","jember":"fa9d6afaab","jogjasolo":"3483acb6d9","kangean":"9d0901ec2c","karimunjawa":"49f9e8512f","madiun":"b4fdf06ac2","madura":"819a7df688","malang":"0c9dfddea8","masalembu":"5e051550c4","muria":"3af3daca4a","priangan":"6854e2532f","semarang":"7394034ec1","sukabumi":"e54739c947","surabaya":"af782ba778","ujungtimur":"79d96844a2","acara":"c349fb83e3","java":"e3358e93f1"},PREFIXES=[["assets/metro-banten/","banten"],["data/metro-banten.","banten"],["assets/metro-bawean/","bawean"],["data/metro-bawean.","bawean"],["assets/metro-jatengbarat/","jatengbarat"],["data/metro-jatengbarat.","jatengbarat"],["assets/metro-jember/","jember"],["data/metro-jember.","jember"],["assets/metro-jogjasolo/","jogjasolo"],["data/metro-jogjasolo.","jogjasolo"],["assets/metro-kangean/","kangean"],["data/metro-kangean.","kangean"],["assets/metro-karimunjawa/","karimunjawa"],["data/metro-karimunjawa.","karimunjawa"],["assets/metro-madiun/","madiun"],["data/metro-madiun.","madiun"],["assets/metro-madura/","madura"],["data/metro-madura.","madura"],["assets/metro-malang/","malang"],["data/metro-malang.","malang"],["assets/metro-masalembu/","masalembu"],["data/metro-masalembu.","masalembu"],["assets/metro-muria/","muria"],["data/metro-muria.","muria"],["assets/metro-priangan/","priangan"],["data/metro-priangan.","priangan"],["assets/metro-semarang/","semarang"],["data/metro-semarang.","semarang"],["assets/metro-sukabumi/","sukabumi"],["data/metro-sukabumi.","sukabumi"],["assets/metro-surabaya/","surabaya"],["data/metro-surabaya.","surabaya"],["assets/metro-ujungtimur/","ujungtimur"],["data/metro-ujungtimur.","ujungtimur"],["assets/model/acara-","acara"],["data/java.","java"],["assets/metro/metro-bd","bandung"],["assets/metro/metro-cb","cirebon"],["data/metro-cirebon.","cirebon"],["data/infra-all.","all"],["data/infra-jawa.","jawa"],["data/infra-java.","java"],["data/infra-metro.","metro"],["data/infra-city.","city"],["data/infra-bandung.","bandung"],["data/infra-cirebon.","cirebon"],["data/infra-banten.","banten"],["data/infra-sukabumi.","sukabumi"],["data/infra-priangan.","priangan"],["data/infra-jatengbarat.","jatengbarat"],["data/infra-semarang.","semarang"],["data/infra-jogjasolo.","jogjasolo"],["data/infra-muria.","muria"],["data/infra-madiun.","madiun"],["data/infra-surabaya.","surabaya"],["data/infra-madura.","madura"],["data/infra-malang.","malang"],["data/infra-jember.","jember"],["data/infra-ujungtimur.","ujungtimur"],["data/infra-karimunjawa.","karimunjawa"],["data/infra-bawean.","bawean"],["data/infra-kangean.","kangean"],["data/infra-masalembu.","masalembu"],["assets/model/bandung.","bandung"],["assets/model/cirebon.","cirebon"],["assets/model/banten.","banten"],["assets/model/sukabumi.","sukabumi"],["assets/model/priangan.","priangan"],["assets/model/jatengbarat.","jatengbarat"],["assets/model/semarang.","semarang"],["assets/model/jogjasolo.","jogjasolo"],["assets/model/muria.","muria"],["assets/model/madiun.","madiun"],["assets/model/surabaya.","surabaya"],["assets/model/madura.","madura"],["assets/model/malang.","malang"],["assets/model/jember.","jember"],["assets/model/ujungtimur.","ujungtimur"],["assets/model/karimunjawa.","karimunjawa"],["assets/model/bawean.","bawean"],["assets/model/kangean.","kangean"],["assets/model/masalembu.","masalembu"],["data/kota-jabodetabek.","jabodetabek"],["data/kota-bandung.","bandung"],["data/kota-cirebon.","cirebon"],["data/kota-banten.","banten"],["data/kota-sukabumi.","sukabumi"],["data/kota-priangan.","priangan"],["data/kota-jatengbarat.","jatengbarat"],["data/kota-semarang.","semarang"],["data/kota-jogjasolo.","jogjasolo"],["data/kota-muria.","muria"],["data/kota-madiun.","madiun"],["data/kota-surabaya.","surabaya"],["data/kota-madura.","madura"],["data/kota-malang.","malang"],["data/kota-jember.","jember"],["data/kota-ujungtimur.","ujungtimur"],["data/kota-karimunjawa.","karimunjawa"],["data/kota-bawean.","bawean"],["data/kota-kangean.","kangean"],["data/kota-masalembu.","masalembu"],["data/desa-jabodetabek.","jabodetabek"],["data/desa-bandung.","bandung"],["data/desa-cirebon.","cirebon"],["data/desa-banten.","banten"],["data/desa-sukabumi.","sukabumi"],["data/desa-priangan.","priangan"],["data/desa-jatengbarat.","jatengbarat"],["data/desa-semarang.","semarang"],["data/desa-jogjasolo.","jogjasolo"],["data/desa-muria.","muria"],["data/desa-madiun.","madiun"],["data/desa-surabaya.","surabaya"],["data/desa-madura.","madura"],["data/desa-malang.","malang"],["data/desa-jember.","jember"],["data/desa-ujungtimur.","ujungtimur"],["data/desa-karimunjawa.","karimunjawa"],["data/desa-bawean.","bawean"],["data/desa-kangean.","kangean"],["data/desa-masalembu.","masalembu"],["assets/kecil/all-","all"],["assets/kecil/jawa-","jawa"],["assets/kecil/java-","java"],["assets/kecil/jabodetabek-","jabodetabek"],["assets/kecil/city-","city"],["assets/kecil/bandung-","bandung"],["assets/kecil/cirebon-","cirebon"],["assets/kecil/banten-","banten"],["assets/kecil/sukabumi-","sukabumi"],["assets/kecil/priangan-","priangan"],["assets/kecil/jatengbarat-","jatengbarat"],["assets/kecil/semarang-","semarang"],["assets/kecil/jogjasolo-","jogjasolo"],["assets/kecil/muria-","muria"],["assets/kecil/madiun-","madiun"],["assets/kecil/surabaya-","surabaya"],["assets/kecil/madura-","madura"],["assets/kecil/malang-","malang"],["assets/kecil/jember-","jember"],["assets/kecil/ujungtimur-","ujungtimur"],["assets/kecil/karimunjawa-","karimunjawa"],["assets/kecil/bawean-","bawean"],["assets/kecil/kangean-","kangean"],["assets/kecil/masalembu-","masalembu"],["assets/metro/","jabodetabek"],["assets/landmarks/","jabodetabek"]];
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
  const previous=await caches.match(app,{ignoreVary:true});
  if(previous)await cache.put(app,previous);
  await cache.addAll([...(previous?[]:[APP]),'assets/icons/site.webmanifest','assets/icons/favicon.svg','assets/icons/icon-192.png']);
  await cache.put(home,page);
  await self.skipWaiting();
})()));

// On upgrade, carry intact files across a changed region. A missing
// manifest or failed digest only loses the offline copy, never serves stale data.
async function carry(name){
  const region=name.startsWith('dijawa-files-')?'umum':
    Object.keys(MAPS).find(id=>name.startsWith('dijawa-peta-'+id+'-'));
  if(!region)return;
  const source=await caches.open(name),keys=await source.keys();
  if(!keys.length)return;
  const response=await fetch(home+'assets/versions/'+region+'.json?v='+MAPS[region],{cache:'reload'});
  const {version,entries}=await response.json();
  if(version!==MAPS[region])return;
  const target=await caches.open(region==='umum'?FILES:tilesOf(region));
  for(const request of keys){
    const url=request.url,path=url.split('?')[0].slice(url.startsWith(home)?home.length:base.length);
    if(!entries[path])continue;
    const old=await source.match(request);
    if(!old)continue;
    const hash=await crypto.subtle.digest('SHA-256',await old.clone().arrayBuffer());
    const id=Array.from(new Uint8Array(hash,0,5),v=>v.toString(16).padStart(2,'0')).join('');
    if(entries[path]===id)await target.put(request,old);
  }
}

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())
    if(name.startsWith('dijawa-')&&![SHELL,FILES,...REGIONS].includes(name)){
      try{await carry(name);}catch{/* Refill on demand. */}
      await caches.delete(name);
    }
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
  event.respondWith((async()=>{
    if(url.href===app||/\/(assets|data)\/.*\.(gz|js|webp)$/.test(url.pathname)){
      const hit=await saved(url,false);
      if(hit)return hit;
    }
    const asked=Date.now();
    const network=fetch(request).then(response=>{
      if(Date.now()-asked<PATIENCE)slowUntil=0;
      if(response.status===200&&!isShell(url))event.waitUntil(store(url.href,response.clone()));
      return response;
    });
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
