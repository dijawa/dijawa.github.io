import test from 'node:test';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as THREE from 'three';
import {regionEvents} from '../src/daerah.js';
import events from '../src/models/acara.json' with {type:'json'};
import {eventScene} from '../src/models/event-scenes.js';
import {cityPresets} from '../src/city-life.js';
import index from '../src/models/wilayah.json' with { type: 'json' };
import { shared } from '../src/models/wilayah-shared.js';
import { attach, bringLandmark, landmarksOf, regionalStops } from '../src/models/regional-models.js';
import { fitSites, mountSites, siteCatalog } from '../src/models/sites.js';
import { destination } from '../src/models/destinations.js';
import { siteFiles, prefixes, regionOf } from './regions.mjs';
import { bundle } from './build-models.mjs';
import { regionFiles, regional } from './all-models.mjs';

const root=new URL('../',import.meta.url),built=async id=>(await import(new URL('assets/model/'+id+'.js',root))).default(name=>shared[name]).rows;
const count=index.flatMap(r=>r.landmarks).length;

test('the files of the models are up to date and named after their content',async()=>{
  assert.deepEqual(index.map(r=>r.id+'.js').sort(),regionFiles);
  assert.deepEqual(readdirSync(new URL('assets/model/',root)).sort(),regionFiles.concat(Object.keys(events).map(id=>'acara-'+id+'.js')).sort());
  for(const {id,file} of index){
    const code=readFileSync(new URL('assets/model/'+id+'.js',root),'utf8').replaceAll('\r\n','\n');
    assert.equal(code,await bundle(fileURLToPath(new URL('src/models/wilayah/'+id+'.js',root))),'jalankan npm run build');
    assert.equal(file.split('?v=')[1],createHash('sha256').update(code).digest('hex').slice(0,10));
    assert.equal(regionOf('assets/model/'+id+'.js',prefixes()),id);
  }
  assert.ok(siteFiles().some(([path])=>path==='assets/model/cirebon.js'));
});

test('app.js holds the names of regional landmarks, not their models',()=>{
  // esbuild escapes both Latin-1 and Unicode punctuation.
  const app=['app.js',...readdirSync(new URL('assets/modules/',root)).filter(f=>f.startsWith('chunk-')).map(f=>'assets/modules/'+f)]
    .map(f=>readFileSync(new URL(f,root),'utf8')).join('\n').replace(/\\(?:x([\da-f]{2})|u([\da-f]{4}))/gi,
    (_,latin,unicode)=>String.fromCharCode(parseInt(latin??unicode,16)));
  for(const {id,landmarks} of index){
    const code=readFileSync(new URL('assets/model/'+id+'.js',root),'utf8');
    for(const l of landmarks)assert.ok(app.includes(l.name),l.name);
    // The outlines on which they stand are only in the model.
    const outlines=[...code.matchAll(/\[\[(-?[\d.]+(?:,-?[\d.]+){7,})/g)].map(m=>m[1]);
    assert.ok(outlines.length>=Math.min(5,landmarks.length),id);
    for(const ring of outlines)if(ring.length>60)assert.ok(!app.includes(ring),ring);
  }
});

test('a built model equals its source, and the menu knows it before it loads',async()=>{
  const a=siteCatalog({stops:{}}),b=siteCatalog({stops:{}});
  const own=a.sites.filter(s=>s.area);
  assert.equal(own.length,count);
  const names=[...a.jumps].map(([id,{name,group,view}])=>[id,name,group,...view]);
  for(const s of own)assert.ok(!s.draw&&!s.contains(s.x,s.z)&&a.jumps.has(s.id),s.id);
  for(const {id} of index)attach(await built(id),a.sites);
  await regional(b.sites);
  assert.deepEqual([...a.jumps].map(([id,{name,group,view}])=>[id,name,group,...view]),names);
  const points=site=>{const hash=createHash('sha256');destination(site,true).traverse(m=>{if(m.isMesh)for(const x of Object.values(m.geometry.attributes))hash.update(new Uint8Array(x.array.buffer));});return hash.digest('hex');};
  for(const s of own){
    const t=b.sites.find(t=>t.id===s.id);
    assert.ok(s.contains(s.x,s.z),s.id);
    assert.equal(points(s),points(t),s.id);
  }
});

test('the models of a region load once, for a tile or a view that needs them',async()=>{
  const {sites}=siteCatalog({stops:{}});let asked=[];
  const load=async({id})=>{asked.push(id);return built(id);};
  await landmarksOf({bounds:[-2000,-2000,2000,2000]},sites);
  assert.deepEqual(asked,[]);
  const balai=sites.find(s=>s.id==='balaiCrb'),taqwa=sites.find(s=>s.id==='taqwa');
  await Promise.all([bringLandmark(balai,sites,load),bringLandmark(taqwa,sites,load)]);
  assert.deepEqual(asked,['cirebon']);
  assert.ok(balai.draw&&taqwa.draw&&!sites.find(s=>s.id==='gedungSate').draw);
  await landmarksOf({bounds:[balai.x-9,-balai.z-9,balai.x+9,-balai.z+9]},sites);
  // Its ground is clear by the time the tile is drawn.
  const tile={bounds:[balai.x-100,-balai.z-100,balai.x+100,-balai.z+100],x:Math.round(balai.x),y:Math.round(-balai.z),blocks:new Int16Array([0,0,40,40,0,60])};
  fitSites(tile,sites,()=>false);
  assert.equal(tile.count,0);
});

test('without its model a landmark asks once and leaves the map in peace',async()=>{
  const catalog=siteCatalog({stops:{}}),layers=[];
  catalog.sites=catalog.sites.filter(s=>s.id==='gedungSate');catalog.jumps.clear();
  await bringLandmark(catalog.sites[0],catalog.sites,async()=>[]);
  const viewport={waiting:false,add:(...a)=>layers.push(a[3])};
  mountSites(catalog,viewport,new THREE.Group(),new THREE.Group(),[],null);
  assert.equal(layers[0].level({height:500}),0);
  await null;await null;
  assert.equal(viewport.waiting,true);
  viewport.waiting=false;
  assert.equal(layers[0].level({height:500}),0);
  await null;await null;
  assert.equal(viewport.waiting,false);
});

test('stops with a hall of their own point to a landmark',()=>{
  const {sites}=siteCatalog({stops:{}});
  for(const id of Object.values(regionalStops))assert.ok(sites.some(s=>s.id===id),id);
  assert.equal(Object.keys(regionalStops).length,29);
  assert.equal(regionalStops['ka:ML'],'malangKA');
  assert.equal(regionalStops['ka:PB'],'stasiunProbolinggo');
  assert.equal(regionalStops['ka:JR'],'stasiunJember');
  assert.equal(regionalStops['ka:SGU'],'gubeng');
  assert.equal(regionalStops['ka:SBI'],'pasarTuri');
  assert.equal(regionalStops['ka:MN'],'madiunKA');
  assert.equal(regionalStops['ka:GRT'],'garutKA');
  assert.equal(regionalStops['ka:CB'],'cibatuKA');
  assert.equal(regionalStops['ka:TSM'],'tasikKA');
  assert.equal(regionalStops['ka:MER'],'stasiunMerak');
  assert.equal(regionalStops['ka:CN'],'stasiunCrb');
  assert.equal(regionalStops['ka:SI'],'stasiunSmi');
});

test('regional events have searchable, versioned scenes and run in both detail modes',async()=>{
  const jumps=new Map();
  cityPresets(jumps);
  assert.equal(regionEvents.length,20);
  assert.deepEqual([...new Set(regionEvents.filter(e=>e.scene!==null).map(e=>e.scene??e.id))].sort(),Object.keys(events).sort());
  for(const site of regionEvents){
    const {id}=site;
    assert.equal(jumps.get('event-'+id).event,id);
    if(site.scene===null)continue;
    const scene=site.scene??id,file=new URL(events[scene],root);
    const code=readFileSync(file,'utf8').replaceAll('\r\n','\n');
    assert.equal(code,await bundle(fileURLToPath(new URL('src/models/acara/'+scene+'.js',root))));
    assert.equal(file.searchParams.get('v'),createHash('sha256').update(code).digest('hex').slice(0,10));
    const module=(await import(file)).default(name=>shared[name]);
    const live={...site},model=eventScene(live,module);
    const period=module.ROUND??(module.path??module.TRAIL).length/module.PACE;
    assert(Number.isFinite(period)&&period>0,id);
    for(const eco of [false,true,false]){
      for(const t of [1,period*.55,period+1]){
        live.elapsed=t;
        model.update(t,eco);
        model.stage(.1,{height:100,minutes:site.start*60,night:.5,scale:1,eco});
        model.group.updateMatrixWorld();
        model.group.traverse(o=>{
          assert(o.matrixWorld.elements.every(Number.isFinite),id);
          if(o.isInstancedMesh)assert(o.instanceMatrix.array.every(Number.isFinite),id);
        });
      }
    }
  }
});
test('only confirmed holiday evenings start automatically',()=>{
  const active=(year,date,h)=>regionEvents.filter(e=>e.season?.({year,date,lebaran:null},h)).map(e=>e.id);
  assert.deepEqual(active(2027,'05-20',19),['waisak']);
  assert.deepEqual(active(2027,'05-20',10),[]);
  assert.deepEqual(active(2028,'05-20',19),[]);
});
