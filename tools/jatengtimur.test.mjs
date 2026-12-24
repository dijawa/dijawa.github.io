import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { mapOf, mountains, regions } from '../src/regions.js';
import { prepareNetwork, samplePath } from '../src/transit.js';
import { clockText, tripPosition } from '../src/timetable.js';

const file=path=>new URL('../'+path,import.meta.url);
function unpack(path){
  const bytes=gunzipSync(readFileSync(file(path+'.bin.gz')));
  return JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
}
const names=['semarang','jogjasolo','muria'];
const maps=Object.fromEntries(['jatengbarat',...names].map(n=>[n,unpack('data/metro-'+n)]));
const {routes,stops}=prepareNetwork(JSON.parse(gunzipSync(readFileSync(file('data/transit.bin.gz')))));
const get=id=>routes.find(r=>r.id==='kai:'+id);
const tilesNear=(name,x,n,reach)=>maps[name].tiles.filter(({bounds:[w,s,e,t]})=>w<x+reach&&e>x-reach&&s<n+reach&&t>n-reach);
const roadsNear=(name,x,n,reach)=>tilesNear(name,x,n,reach).flatMap(({id})=>unpack(`assets/metro-${name}/metro-${id}`).roads);
const close=(line,x,n,reach)=>line.some((v,i)=>i%2===0&&Math.hypot(v-x,line[i+1]-n)<=reach);

test('the three regions hold every district, their cities and their mountains',()=>{
  for(const [name,districts,buildings,peaks] of [
    ['semarang',12,2600000,['sindoro','sumbing','ungaran','telomoyo','prau']],
    ['jogjasolo',12,3100000,['merapi']],
    ['muria',7,1690000,['muria','lasem']]
  ]){
    const area=regions.find(r=>r.id===name),map=maps[name];
    assert.deepEqual(Object.keys(map.areas).sort(),Object.values(area.districts).sort());
    assert.equal(Object.keys(map.areas).length,districts);
    assert.ok(map.tiles.length<3000);
    assert.deepEqual(readdirSync(file(`assets/metro-${name}/`)).sort(),map.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
    assert.ok(map.tiles.reduce((n,t)=>n+t.count,0)>buildings,name);
    for(const [label,lon,lat] of Object.values(area.places)){
      const [x,n]=ll(lon,lat);
      assert.equal(mapOf(x,-n,1000),name,label);
      assert.ok(tilesNear(name,x,n,0).length,label);
    }
    for(const id of peaks){
      const {x,n}=mountains.find(m=>m.id===id);
      assert.equal(mapOf(x,-n,1000),name,id);
    }
  }
});

test('landmarks stand in their own region',async()=>{
  for(const name of names){
    const {plans,rows,stationSites}=await import(`../src/models/wilayah/${name}.js`);
    for(const {id} of rows){
      const [x,z]=plans[id];
      assert.equal(mapOf(x,z,1000),name,id);
      assert.ok(tilesNear(name,x,-z,0).length,id);
    }
    for(const [stop,id] of Object.entries(stationSites??{})){
      assert.ok(rows.some(r=>r.id===id)&&stops[stop],stop);
      assert.ok(Math.hypot(stops[stop].x-plans[id][0],stops[stop].n+plans[id][1])<160,stop);
    }
  }
});

test('neighbouring regions share the vertices of their border',()=>{
  const edges=({land})=>new Set(land.flatMap(ring=>{
    const v=[];
    for(let i=0;i<ring.length;i+=2)v.push(ring[i]+','+ring[i+1]);
    return v.map((p,i)=>[p,v.at(i-1)].sort().join('/'));
  }));
  const all=Object.fromEntries(Object.entries(maps).map(([n,m])=>[n,edges(m)]));
  for(const [a,b,count] of [['jatengbarat','semarang',818],['semarang','jogjasolo',802],['semarang','muria',318],['jogjasolo','muria',609]])
    assert.ok([...all[a]].filter(e=>all[b].has(e)).length>=count,a+' '+b);
});

test('toll roads, national roads and railways connect across the seams',()=>{
  for(const [a,b,...points] of [
    ['jatengbarat','semarang',[0,315088,-84757],[7,317671,-79641],[7,288728,-158564]],
    ['semarang','jogjasolo',[0,415090,-140833],[1,354969,-187640],[7,355000,-185970]],
    ['semarang','muria',[1,404585,-84718],[7,404854,-90518]],
    ['jogjasolo','muria',[7,436328,-111095]]
  ])for(const [code,x,n] of points)for(const name of [a,b])
    assert.ok(roadsNear(name,x,n,15).some(([type,line])=>type===code&&close(line,x,n,12)),`${name} ${code} ${x}`);
});

test('only the opened toll roads are on the map',()=>{
  const toll=(name,lon,lat,reach)=>{
    const [x,n]=ll(lon,lat);
    return roadsNear(name,x,n,reach).some(([type,line])=>type===0&&close(line,x,n,reach));
  };
  assert.ok(toll('muria',110.60,-6.925,2500));       // Sayung–Demak
  assert.ok(toll('semarang',110.41,-7.24,2500));     // Bawen–Ambarawa
  assert.ok(toll('jogjasolo',111.10,-7.38,3000));    // Solo–Ngawi, up to the border
  assert.ok(toll('jogjasolo',110.53,-7.72,3000));    // Solo–Yogyakarta, up to Prambanan
  assert.ok(!toll('semarang',110.48,-6.945,1500));   // Kaligawe–Sayung is under construction
  assert.ok(!toll('jogjasolo',110.42,-7.76,2000));
});

test('Semarang is as dense as the older cities and the villages of Blora are filled',()=>{
  const around=(name,lon,lat,reach)=>{
    const [x,n]=ll(lon,lat);
    return tilesNear(name,x,n,reach).reduce((s,t)=>s+t.count,0);
  };
  assert.ok(around('semarang',110.42,-6.99,5000)>150000);
  const {areas,tiles}=maps.muria;
  assert.ok(Object.keys(areas).includes('Kab. Blora'));
  assert.ok(tiles.filter(t=>t.count>50).length>tiles.length*.85);
});

test('the lake of Kedung Ombo is inside the map, not a hole down to the sea',()=>{
  const [x,n]=ll(110.819,-7.274);
  const inside=ring=>{
    let odd=false;
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2)
      if(ring[i+1]>n!==ring[j+1]>n&&x<(ring[j]-ring[i])*(n-ring[i+1])/(ring[j+1]-ring[i+1])+ring[i])odd=!odd;
    return odd;
  };
  assert.ok(['jogjasolo','muria'].some(name=>maps[name].land.some(inside)));
});

test('trains between Yogyakarta and Palur stop in Solo and run at an even pace',()=>{
  const route=get('palur');
  assert.equal(route.runs.length,27);
  const run=route.runs.find(r=>r.to==='Palur');
  assert.equal(run.calls.at(-1).name,'Palur');
  assert.ok(run.calls.some(c=>c.name==='Solo Balapan')&&run.calls.some(c=>c.name==='Klaten'));
  let before=tripPosition(run,run.start).distance;
  for(let t=run.start+1;t<=run.end;t++){
    const {distance}=tripPosition(run,t);
    assert.ok(Math.abs(distance-before)<40,clockText(t));
    before=distance;
  }
  const {x,n}=samplePath(run.path,before,{});
  assert.ok(Math.hypot(stops['ka:PL'].x-x,stops['ka:PL'].n-n)<160);
});

test('the new local lines run every day of the timetable',()=>{
  for(const [id,count] of [['prameks',10],['yia',50],['wonogiri',8],['smo',10],['cepu',21],['gundih',8]])
    assert.equal(get(id).runs.length,count,id);
  const batara=get('wonogiri').runs;
  assert.ok(batara.some(r=>r.to==='Wonogiri')&&batara.some(r=>r.from==='Wonogiri'));
});
