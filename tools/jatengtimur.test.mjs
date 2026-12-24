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
const names=['semarang','jogjasolo','muria','madiun'];
const maps=Object.fromEntries(['jatengbarat',...names].map(n=>[n,unpack('data/metro-'+n)]));
const {routes,stops}=prepareNetwork(JSON.parse(gunzipSync(readFileSync(file('data/transit.bin.gz')))));
const get=id=>routes.find(r=>r.id==='kai:'+id);
const tilesNear=(name,x,n,reach)=>maps[name].tiles.filter(({bounds:[w,s,e,t]})=>w<x+reach&&e>x-reach&&s<n+reach&&t>n-reach);
const roadsNear=(name,x,n,reach)=>tilesNear(name,x,n,reach).flatMap(({id})=>unpack(`assets/metro-${name}/metro-${id}`).roads);
const close=(line,x,n,reach)=>line.some((v,i)=>i%2===0&&Math.hypot(v-x,line[i+1]-n)<=reach);

test('Central Java, DIY and the Madiun area hold their districts, cities and mountains',()=>{
  for(const [name,districts,buildings,peaks] of [
    ['semarang',12,2600000,['sindoro','sumbing','ungaran','telomoyo','prau']],
    ['jogjasolo',12,3100000,['merapi']],
    ['muria',7,1690000,['muria','lasem']],
    ['madiun',9,1900000,['lawu']]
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
  for(const [a,b,count] of [['jatengbarat','semarang',818],['semarang','jogjasolo',802],['semarang','muria',318],
    ['jogjasolo','muria',609],['jogjasolo','madiun',736],['muria','madiun',251]])
    assert.ok([...all[a]].filter(e=>all[b].has(e)).length>=count,a+' '+b);
});

test('toll roads, national roads and railways connect across the seams',()=>{
  for(const [a,b,...points] of [
    ['jatengbarat','semarang',[0,315088,-84757],[7,317671,-79641],[7,288728,-158564]],
    ['semarang','jogjasolo',[0,415090,-140833],[1,354969,-187640],[7,355000,-185970]],
    ['semarang','muria',[1,404585,-84718],[7,404854,-90518]],
    ['jogjasolo','muria',[7,436328,-111095]],
    ['jogjasolo','madiun',[0,476106,-132776],[0,476105,-132766],[7,475266,-134857],[7,475263,-134851]]
  ])for(const [code,x,n] of points)for(const name of [a,b])
    assert.ok(roadsNear(name,x,n,15).some(([type,line])=>type===code&&close(line,x,n,12)),`${name} ${code} ${x}`);
});

test('the toll road and double track continue from Sragen to the Kertosono border',()=>{
  const links=new Map([[0,new Map()],[7,new Map()]]);
  for(const t of maps.madiun.tiles){
    if(t.bounds[3]<-165000)continue;
    const {roads}=unpack('assets/metro-madiun/metro-'+t.id);
    for(const [i,[code,line]] of roads.entries()){
      const graph=links.get(code);
      if(!graph)continue;
      if(code===0)assert.ok(['+','-','>','<'].includes(t.flow?.[i]),t.id+' '+i);
      let prev;
      for(let j=0;j<line.length;j+=2){
        const x=line[j],n=line[j+1],key=x+','+n;
        if(!graph.has(key))graph.set(key,{x,n,adj:new Set()});
        const node=graph.get(key);
        if(prev){prev.adj.add(node);node.adj.add(prev);}
        prev=node;
      }
    }
  }
  for(const [code,start,end] of [[0,'476106,-132776',584270],[7,'475266,-134857',583730]]){
    const graph=links.get(code),seen=new Set([graph.get(start)]);
    for(const node of seen){
      for(const next of node.adj)seen.add(next);
      // Adjacent vector tiles may round the same vertex differently.
      for(let x=node.x-2;x<=node.x+2;x++)for(let n=node.n-2;n<=node.n+2;n++){
        const near=graph.get(x+','+n);
        if(near)seen.add(near);
      }
    }
    assert.ok([...seen].some(p=>p.x>=end),'track or road ends early '+code);
  }
});

test('Ponorogo has dense housing around the square and villages beyond town',()=>{
  const [x,n]=ll(111.462,-7.871);
  let town=0,rural=0;
  for(const {id,count} of tilesNear('madiun',x,n,10000)){
    const bytes=gunzipSync(readFileSync(file('assets/metro-madiun/metro-'+id+'.bin.gz')));
    const end=4+bytes.readUInt32LE(),tile=JSON.parse(bytes.toString('utf8',4,end));
    assert.equal(bytes.length-end,12*count);
    for(let i=end;i<bytes.length;i+=12){
      const d=Math.hypot(tile.x+bytes.readInt16LE(i)/2-x,tile.y+bytes.readInt16LE(i+2)/2-n);
      if(d<3500)town++;
      if(d>5500&&d<10000)rural++;
    }
  }
  assert.ok(town>45000&&rural>15000,[town,rural].join(' / '));
});

test('Madiun Jaya and the airport trains end at real platforms, Argo Wilis continues past Kertosono',()=>{
  const train=(id,no)=>get(id).runs.find(r=>r.id===no);
  for(const [id,no,from,to] of [['senen-selatan','182','Pasar Senen','Madiun'],
    ['solo','595','Caruban','Solo Balapan'],['solo','600','Solo Balapan','Madiun']]){
    const r=train(id,no);
    assert.deepEqual([r.from,r.to],[from,to]);
    assert.ok(!r.edge);
  }
  const run=train('banjar','10');
  assert.deepEqual(run.calls.slice(-2).map(c=>[c.name,clockText(c.arrive),clockText(c.depart)]),
    [['Madiun','15:35','15:40'],['Kertosono','16:24','16:26']]);
  assert.equal(run.to,'Surabaya Gubeng');
  const at=t=>samplePath(run.path,tripPosition(run,t).distance,{});
  const a=at(53982),b=at(53983);
  assert.ok(a.x<475266&&b.x>475266&&Math.hypot(b.x-a.x,b.n-a.n)<30);
  for(const [code,t] of [['MN',56220],['KTS',59080]]){
    const p=at(t),stop=stops['ka:'+code];
    assert.ok(tripPosition(run,t).stopped&&Math.hypot(stop.x-p.x,stop.n-p.n)<15);
  }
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
