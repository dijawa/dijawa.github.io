import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { mapOf, mountains, regions } from '../src/regions.js';
import { plans, rows } from '../src/models/wilayah/jatengbarat.js';
import { joinTracks, prepareNetwork, samplePath } from '../src/transit.js';
import { clockText, tripPosition } from '../src/timetable.js';

const file=path=>new URL('../'+path,import.meta.url);
const json=path=>JSON.parse(gunzipSync(readFileSync(file(path))));
function unpack(path){
  const bytes=gunzipSync(readFileSync(file(path+'.bin.gz')));
  return JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
}
const map=unpack('data/metro-jatengbarat'),{routes}=prepareNetwork(json('data/transit.bin.gz'));
const run=(route,id)=>routes.find(r=>r.id==='kai:'+route).runs.find(r=>r.id===id);

test('Jawa Tengah Barat covers seven districts, two cities and twelve landmarks',()=>{
  const area=regions.find(r=>r.id==='jatengbarat');
  assert.deepEqual(Object.keys(map.areas).sort(),Object.values(area.districts).sort());
  assert.equal(Object.keys(map.areas).length,9);
  assert.ok(map.tiles.length<3000);
  assert.deepEqual(readdirSync(file('assets/metro-jatengbarat/')).sort(),map.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
  assert.ok(map.tiles.reduce((n,t)=>n+t.count,0)>2200000);
  assert.deepEqual(rows.map(r=>r.id).sort(),['alunBrebes','alunKajen','alunPemalang','birao','cilacapKA','guciForest','museumBatik','pwtKA','soedirman','tegalKA','teratai','wijck']);
  const places=Object.values(area.places).map(([,lon,lat])=>ll(lon,lat));
  // The fort of Gombong stands just across the border, on the map of Kedu.
  const {wijck,...own}=plans;
  assert.equal(mapOf(wijck[0],wijck[1],1000),'semarang');
  for(const [x,n] of [...places,...Object.values(own).map(([x,z])=>[x,-z])]){
    assert.equal(mapOf(x,-n,1000),'jatengbarat');
    assert.ok(map.tiles.some(({bounds:[w,s,e,t]})=>x>=w&&x<=e&&n>=s&&n<=t));
  }
  const slamet=mountains.find(m=>m.id==='slamet');
  assert.equal(mapOf(slamet.x,-slamet.n,1000),'jatengbarat');
});

test('Nusakambangan belongs to the map',()=>{
  const [x,n]=ll(108.90,-7.745);
  const inside=ring=>{
    let odd=false;
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2)
      if(ring[i+1]>n!==ring[j+1]>n&&x<(ring[j]-ring[i])*(n-ring[i+1])/(ring[j+1]-ring[i+1])+ring[i])odd=!odd;
    return odd;
  };
  assert.ok(map.land.some(inside));
});

test('the western seams use the existing land vertices',()=>{
  const edges=({land})=>land.flatMap(ring=>{
    const vertices=[];
    for(let i=0;i<ring.length;i+=2)vertices.push(ring[i]+','+ring[i+1]);
    return vertices.map((p,i)=>[p,vertices.at(i-1)].sort().join('/'));
  });
  const local=new Set(edges(map));
  for(const [name,count] of [['metro-cirebon',313],['metro-priangan',381]])
    assert.ok(edges(unpack('data/'+name)).filter(edge=>local.has(edge)).length>=count,name);
});

test('toll, national roads and railways connect across the seams',()=>{
  for(const [name,folder,...points] of [
    ['metro-cirebon','metro',[0,214258,-78748],[0,214260,-78761],[1,218897,-73453],[7,212924,-80258],[7,218729,-73765]],
    ['metro-priangan','metro-priangan',[1,193328,-128737],[1,212492,-160957],[7,204419,-131720]]
  ])for(const [code,x,n] of points)for(const [index,path] of [[unpack('data/'+name),folder],[map,'metro-jatengbarat']]){
    const near=index.tiles.filter(({bounds:[w,s,e,t]})=>w<x+9&&e>x-9&&s<n+9&&t>n-9);
    assert.ok(near.some(({id})=>unpack('assets/'+path+'/metro-'+id).roads.some(([type,line])=>type===code&&
      line.some((v,i)=>i%2===0&&Math.hypot(v-x,line[i+1]-n)<=4))),`${path} ${code} ${x}`);
  }
});

test('trains cross the old eastern edge on both main lines at the time between the neighbouring stations',()=>{
  // Anggrek passes Losari at 10:56, Pekalongan at 11:55 and Batang at 12:01.
  const north=run('gambir','2'),south=run('banjar','10');
  const at=samplePath(north.path,tripPosition(north,(10*60+56)*60).distance,{});
  assert.ok(Math.hypot(at.x-218730,at.n+73765)<2500);
  for(const [r,time,x,n] of [[north,'11:58',317673,-79642],[south,'12:23',288728,-158564]]){
    let t=r.start;
    while(samplePath(r.path,tripPosition(r,t).distance,{}).x<x)t++;
    assert.ok(Math.abs(samplePath(r.path,tripPosition(r,t).distance,{}).n-n)<30,r.id);
    // Without a call in Pekalongan or Tambak the speed is even over a long way.
    const [h,m]=time.split(':');
    assert.ok(Math.abs(t/60-h*60-m)<9,r.id+' '+clockText(t));
  }
  assert.ok(routes.every(route=>route.runs.every(r=>!r.edge)));
});

test('routes that share a railway share its pieces, in both directions',()=>{
  assert.deepEqual(joinTracks([[0,0,1,0,2,1],[5,5,3,2,2,1]],[0,~1]),[0,0,1,0,2,1,3,2,5,5]);
  const {tracks,routes}=json('data/transit.bin.gz'),users=tracks.map(()=>0);
  for(const r of routes)for(const i of r.paths[0].tracks??[])users[i<0?~i:i]++;
  assert.ok(users.every(n=>n>0));
  assert.ok(users.filter(n=>n>1).length>10);
});
