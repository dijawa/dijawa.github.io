import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { prepareNetwork } from '../src/transit.js';
import { regional } from './all-models.mjs';
import { siteCatalog,fitSites, samePlace, uncovered } from '../src/models/sites.js';
import { districts, entrances } from '../src/models/districts.js';
import { footprints } from '../src/models/district-plans.js';
import { parkViews, parkSites } from '../src/models/parks.js';
import { station } from '../src/models/terminals.js';
import { flightPath } from '../src/models/flights.js';
import { housing } from '../src/models/neighborhoods.js';
import { governmentViews } from '../src/models/government.js';
import { destination } from '../src/models/destinations.js';
import { venueBuilding } from '../src/models/venues.js';
import { designs } from '../src/models/retail.js';
import { release } from '../src/viewport.js';

const unpack=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
const json=file=>JSON.parse(unpack('data/'+file+'.bin.gz'));
const network=prepareNetwork(json('transit'));
const {sites,jumps}=siteCatalog(network);
await regional(sites);

test('camera presets cover each site and match regional venue data',()=>{
  const names=new Set(sites.filter(s=>s.plan).map(s=>s.name));
  for(const [id,rows] of Object.entries(json('venues'))){
    const bytes=unpack('assets/metro/metro-'+id+'.bin.gz');
    const {places}=JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
    for(const [index] of rows){
      const [name]=places[index];
      if(designs[name])names.add(name);
    }
  }
  assert.equal(jumps.size,1259);
  assert.equal(names.size,16);
  for(const s of sites)if(s.name)assert.ok(jumps.has(s.id),s.id);
  for(const [id,{name,view,strip}] of jumps){
    assert.ok(view.length===6 && view.every(Number.isFinite),id);
    const venue=id==='bintaroPlaza'?'Plaza Bintaro Jaya':name;
    assert.ok(['cgk','ecopark'].includes(id)||Object.hasOwn(parkViews,id)||Object.hasOwn(governmentViews,id)||names.has(venue)||
      sites.some(s=>s.id===(strip??id)),name);
  }
});

test('district footprints preserve streets, existing towers and separate campus presets',()=>{
  for(const d of districts){
    assert.equal(sites.filter(s=>s.id===d.id).length,1,d.id);
    if(d.name)assert.equal(jumps.get(d.id).name,d.name);
    if(d.overlay)assert.equal(sites.find(s=>s.id===d.id).contains(d.x,d.z),false);
  }
  assert.equal(jumps.get('baranang').name,'Terminal Baranangsiang · Bogor');
  const towers=sites.filter(s=>/^meik\d+$/.test(s.id));
  assert.equal(towers.length,10);
  assert.ok(towers.every(s=>s.contains(s.x,s.z)&&!s.contains(36618,s.z)));
  assert.ok(entrances.every(({x,z,angle,w})=>[x,z,angle,w].every(Number.isFinite)&&w>0));
});

test('BSD destinations replace mapped blocks without clearing the lake and adjacent shops',()=>{
  for(const id of ['breeze','unilever','eka','bsdJunction','bosgil','bandarDjakarta']){
    const s=sites.find(site=>site.id===id);
    assert.equal(jumps.get(id).group,'Tangerang Selatan dan BSD');
    const prefix=id==='bandarDjakarta'?'bandar':id;
    const blocks=Object.entries(footprints).filter(([key])=>key.startsWith(prefix));
    assert.ok(blocks.length>0);
    for(const [key,[x,z]] of blocks)
      assert.ok(s.contains(Math.round(x*2)/2,Math.round(z*2)/2),key);
  }
  assert.ok(!sites.find(s=>s.id==='breeze').contains(-20027,13278));
  assert.ok(!sites.find(s=>s.id==='bosgil').contains(-21393,11679));
  assert.ok(!sites.find(s=>s.id==='unilever').contains(-20505,13336));
});

test('regional destinations do not shadow built-in shortcuts or leave duplicate POIs',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const d of districts)if(d.name)assert.ok(!html.includes('value="'+d.id+'"'),d.id);
  assert.equal(jumps.get('bentengHeritage').name,'Museum Benteng Heritage');
  const tile={x:-18551,y:-12648,bounds:[-18800,-12800,-18300,-12400],count:0,blocks:new Int16Array(),
    places:[['Teraskota',-18551,12648],['Hotel Santika',-18460,12640],['Teraskota',-18800,12648]]};
  fitSites(tile,sites,()=>false);
  assert.deepEqual(tile.places,[['Hotel Santika',-18460,12640],['Teraskota',-18800,12648]]);
});

test('mapped destinations replace the original half-metre block centres and retain open spaces',()=>{
  for(const s of sites){
    if(!s.upgrade||!Object.hasOwn(footprints,s.id))continue;
    const [x,z]=footprints[s.id];
    assert(s.contains(Math.round(x*2)/2,Math.round(z*2)/2),s.id);
  }
  for(const id of ['meikPark','jaletreng','pengasinan','navapark','tamanBsd']){
    const s=sites.find(s=>s.id===id);
    assert(!s.contains(s.x,s.z),id);
  }
  const ocean=sites.find(s=>s.id==='ocean');
  assert(ocean.contains(-18249,12229));
  assert(!ocean.contains(-18370,12180));
});

test('Bodetabek malls, hospitals, hotels and campuses replace their mapped blocks',()=>{
  const regions=['Tangerang','Tangerang Selatan dan BSD','Depok','Bogor','Bekasi'];
  const rows=districts.slice(districts.findIndex(d=>d.id==='ciputraTgr'));
  const count=kind=>rows.filter(d=>d.name&&d.kind===kind).length;
  // The others stand in bsd-landmarks.js, serpong-landmarks.js and kawasan/, with their own tests.
  assert.deepEqual(['mall','health','hotel','campus','office'].map(count),[106,80,69,51,5]);
  for(const d of rows){
    if(d.id==='iknMultatuli')assert.equal(d.region,'Banten');
    else assert.ok(regions.includes(d.region),d.id);
    assert.ok(!d.core,d.id);
    const s=sites.find(s=>s.id===d.id);
    // The temple, weir and Gedung Juang use their own rectangular grounds.
    // This hotel rises through Cibinong City Mall, which keeps the ground.
    if(d.id==='htlHarrisCbn')assert.ok(!s.contains(d.x,d.z),d.id);
    else if(!d.mask)assert.ok(s.contains(d.x,d.z),d.id);
  }
  // Two egg towers and the older wing do not swallow each other.
  const [a,b]=['umnEgg1','umnEgg2'].map(id=>sites.find(s=>s.id===id));
  assert.ok(a.contains(a.x,a.z)&&b.contains(b.x,b.z)&&!a.contains(b.x,b.z)&&!b.contains(a.x,a.z));
});

test('older map names of a modelled building are dropped, neighbours keep theirs',()=>{
  const s={name:'Mercure Serpong Alam Sutera',kind:'hotel',x:0,z:0,upgrade:true,contains:(x,z)=>Math.hypot(x,z)<30};
  assert.ok(samePlace(s,'Mercure Hotel Alam Sutera',90,0,'hotel'));
  assert.ok(samePlace(s,'Wisma Lama',10,0,'hotel'));
  assert.ok(!samePlace(s,'Wisma Lama',90,0,'hotel'));
  assert.ok(!samePlace(s,'Kopi Lobi',10,0,'food'));
  assert.ok(!samePlace(s,'Hotel',90,0,'hotel'));
  assert.ok(!samePlace(s,'Mercure Hotel Alam Sutera',400,0,'hotel'));
});

test('roadside props give way to dedicated models',()=>{
  const site={x:0,z:0,kind:'health',upgrade:true,bounds:{},contains:(x,z)=>Math.abs(x)<30&&Math.abs(z)<15};
  const inside=[0,0,0,'atm',4,3],near=[0,-26,0,'hospital',17,12],across=[0,-26,0,'atm',4,3],far=[500,0,0,'hospital',17,12];
  assert.deepEqual(uncovered([inside,near,across,far],[site]),[across,far]);
});

test('animated attractions stay inside their bounds throughout a ride',()=>{
  for(const id of ['jungle','valley']){
    const s=sites.find(s=>s.id===id),g=destination(s,true);
    assert(g.userData.ticks.length>=3);
    for(let i=0;i<80;i++){
      for(const tick of g.userData.ticks)tick(i*.91);
      assert(s.bounds.containsBox(new THREE.Box3().setFromObject(g,true)),id+' '+i);
    }
    release(g);
  }
});

test('aircraft descend, roll, exit the runway and reach a vacant apron stand',()=>{
  for(const [id,x,z] of [['northStrip',-420,580],['southStrip',117,550],['halimStrip',-560,-326]]){
    const path=flightPath(id),p=new THREE.Vector3(),prev=new THREE.Vector3();
    path(0,prev);
    assert(prev.y>200);
    for(let t=.25;t<=244;t+=.25){
      path(t,p);
      assert(p.distanceTo(prev)<22 && p.y<=prev.y && p.y>=0,id+' at '+t);
      if(t>=46)assert.equal(p.y,0);
      if(t<=93)assert.equal(p.z,0);
      prev.copy(p);
    }
    assert.deepEqual(p.toArray(),[x,0,z]);
  }
});

test('all three flight cameras follow the actual aircraft through the full preview',()=>{
  for(const id of ['landing','departure','taxi']){
    const {strip,start,follow}=jumps.get(id);
    const g=destination(sites.find(s=>s.id===strip),true);
    for(let t=0;t<=16;t+=.5){
      g.userData.ticks[0](start+t);
      const center=g.children[0].getWorldPosition(new THREE.Vector3());
      center.y+=5;
      assert(center.distanceTo(follow(t))<.001,id+' at '+t);
    }
    release(g);
  }
});

test('motion stays in view bounds over a full cycle, including departure and sea level',()=>{
  for(const id of ['northStrip','southStrip','halimStrip','priok','kelapa','pramuka','dryPort','jababeka','dairy','safari','jungle']){
    const site=sites.find(s=>s.id===id),g=destination(site,false);
    const ticks=g.userData.ticks;
    assert(ticks.length);
    const start=g.children[0].position.clone();
    const rotation=g.children[0].quaternion.clone();
    for(let t=0;t<=504;t+=3){
      for(const tick of ticks)tick(t);
      if(t===6)assert(g.children[0].position.distanceTo(start)>1||g.children[0].quaternion.angleTo(rotation)>.1,id);
      const rotating=id==='dairy'||id==='jungle';
      assert(site.bounds.containsBox(new THREE.Box3().setFromObject(g,rotating)),id+' at '+t);
    }
    release(g);
  }
});

test('housing spans six areas and the track is clear without replacing all of Sentul',()=>{
  assert.equal(housing.length,18);
  for(const [id,,x,z] of housing)assert(sites.find(s=>s.id===id).contains(x,z));
  const track=sites.find(s=>s.id==='sentul');
  assert(track.contains(2632,38275));
  assert(!track.contains(2380,38500));
});

test('park overviews and elevated cables preserve buildings between landmarks',()=>{
  for(const id of ['pik1','pik2','ragunan','tmii','botanical','aviary','scientia'])assert(jumps.has(id));
  for(const [id] of parkSites)assert.equal(sites.filter(s=>s.id===id).length,1);
  const tile={x:6800,y:-13310,bounds:[6000,-13600,7500,-13000],count:2,
    blocks:Int16Array.from([0,0,64,64,0,100,812,-92,110,113,0,100])};
  fitSites(tile,sites,()=>false);
  assert.equal(tile.count,1);
  assert.equal(tile.blocks[0],0);
});

test('near and distant meshes fit their culling bounds and can be released',()=>{
  for(const s of sites)for(const detail of [false,true]){
    const group=s.plan?venueBuilding(s.plan,detail,s.name):destination(s,detail);
    const box=new THREE.Box3().setFromObject(group);
    assert.ok(!box.isEmpty() && s.bounds.containsBox(box),s.id);
    group.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;
      for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),s.id);
      assert.ok(g.index.array.every(i=>i<g.attributes.position.count),s.id);
    });
    release(group);
  }
});

test('scheduled stations align with rail tangents and CGK stays independent of the timetable',()=>{
  const rail=sites.filter(s=>s.draw===station);
  assert.equal(rail.length,47);
  for(const s of rail){
    if(s.id==='airportRail'){
      assert.equal(s.stop,undefined);
      continue;
    }
    assert.ok(s.stop.customStation);
    const a=s.stop.anchor;
    assert.ok(s.x===a.x && s.z===-a.n);
    assert.ok(Math.abs(Math.cos(s.angle)-a.dx)<1e-6);
    assert.ok(Math.abs(Math.sin(s.angle)-a.dn)<1e-6);
  }
});

test('replacing the Novotel tower preserves its podium and the neighbouring tower',()=>{
  const tile={x:-22232.5,y:-1399.5,bounds:[-22400,-1600,-22000,-1200],count:3,
    blocks:Int16Array.from([0,0,194,76,-2675,900,-54,-34,523,599,2042,220,51,-106,150,59,404,810])};
  fitSites(tile,sites.filter(s=>s.id==='novotel'),()=>false);
  assert.equal(tile.count,2);
  assert.equal(tile.blocks[5],220);
  assert.equal(tile.blocks[11],810);
  // Tangcity now replaces the podium separately, keeping the other tower.
  fitSites(tile,sites,()=>false);
  assert.equal(tile.count,1);
  assert.equal(tile.blocks[5],810);
});

test('the region menu keeps Jakarta models in tidy, adjacent groups',()=>{
  const rows=[...jumps].map(([id,j])=>[id,j.group]),labels=[...new Set(rows.map(r=>r[1]))];
  assert.ok(rows.every(([,g])=>g&&g!=='Jakarta'));
  const jakarta=labels.map((g,i)=>g.startsWith('Jakarta · ')?i:-1).filter(i=>i>=0);
  assert.deepEqual(jakarta,[0,1,2,3,4,5,6]);
  const size=g=>rows.filter(r=>r[1]===g).length;
  assert.equal(size('Jakarta · Anjungan TMII'),25);
  assert.equal(size('Jakarta · Museum dan wahana TMII'),20);
  assert.equal(size('Jakarta · Ragunan'),7);
  for(const [id,group] of [['astra','Jakarta · Perkantoran'],['moi','Jakarta · Pusat belanja'],['glodok','Jakarta · Pusat belanja'],
    ['mallGandariaCity','Jakarta · Pusat belanja'],['sms','Pusat belanja'],['macan','Jakarta · Seni dan sejarah'],['mandarin','Hotel dan resor']])
    assert.equal(jumps.get(id).group,group,id);
});

test('Jakarta landmarks, malls, offices and hospitals replace their mapped blocks',()=>{
  const ids=['ciputraMall','citos','artha','cempakaMas','bassura','saidah','candraNaya','marzuki','jiexpoTheatre',
    'poi3','gandaria8','southQ1','tzuPodium','siloamSim','yarsi','herminaKmy','mori','astra','idxTower'];
  for(const id of ids){
    const s=sites.find(site=>site.id===id);
    assert.ok(jumps.has(id),id);
    assert.ok(s.contains(s.x,s.z),id);
    assert.match(jumps.get(id).group,/^Jakarta · /);
  }
  for(const prefix of ['gpTower','kcTower','bayTower'])
    assert.ok(sites.filter(s=>s.id.startsWith(prefix)).length>=5,prefix);
});
