import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { mapOf, regions, regionView, writeMenu } from '../src/regions.js';
import { KX, KY, LAT0, LON0 } from '../src/jakpus.js';

const file=name=>readFileSync(new URL('../'+name,import.meta.url));
function meta(name){const raw=gunzipSync(file('data/'+name+'.bin.gz'));return JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)));}

test('index.html shows the regions of the list, once each',()=>{
  const html=file('index.html').toString(),ids=[...html.matchAll(/<option value="(\w+)">/g)].map(m=>m[1]);
  assert.equal(writeMenu(html),html,'jalankan npm run build');
  assert.equal(new Set(ids).size,ids.length);
  for(const r of regions){
    if(r.view)assert.ok(ids.includes(r.option??r.id)&&regionView(r.option??r.id)===r.view,r.id);
    for(const id of Object.keys(r.places??{}))assert.ok(ids.includes(id),id);
  }
  assert.equal(regionView('monas'),undefined);
  assert.equal(regionView('jawa',true).bearing,90);
  assert.equal(regionView('cirebonRaya',true),regionView('cirebonRaya'));
});

test('every region lies where its data, camera and small map say',()=>{
  assert.equal(new Set(regions.map(r=>r.id)).size,regions.length);
  for(const r of regions){
    if(r.map&&r.view)assert.ok(Math.abs(r.view.x-r.map.x)<40000&&Math.abs(r.view.z-r.map.z)<50000,r.id);
    for(const [name,lon,lat] of Object.values(r.places??{}))if(r.area){
      const x=(lon-LON0)*KX,n=(lat-LAT0)*KY;
      assert.ok(r.area.some(([w,s,e,t])=>x>w&&x<e&&n>s&&n<t),name);
    }
    if(!r.overview||r.id==='bandung')continue;
    assert.ok(existsSync(new URL('../data/'+r.overview+'.bin.gz',import.meta.url)),r.overview);
    const index=meta(r.overview);
    assert.equal(index.grid[4],r.cell,r.id);
    if(r.districts)assert.deepEqual(Object.keys(index.areas).sort(),Object.values(r.districts).sort());
  }
});

test('the small map follows the camera as before, and the whole island beyond it',()=>{
  const before=(x,z,height)=>z < -12000 && x<10000 && height<120000?'all':height>135000?'java':
    x>112000?'cirebon':x>46000&&z>4000||x>10000&&z>58000?'bandung':height>40000||Math.hypot(x+640,z-4900)>20000?'metro':'city';
  // Check the old map outside the new district boxes.
  const added=regions.filter(r=>r.area&&!['bandung','cirebon'].includes(r.id)).reverse();
  for(let x=-90500;x<227000;x+=7000)for(let z=-59500;z<150000;z+=7000)for(const h of [300,39000,60000,130000,300000]){
    const local=added.find(r=>h<=135000&&r.area.some(([w,s,e,n])=>x>w&&x<=e&&-z>=s&&-z<n));
    assert.equal(mapOf(x,z,h),local?.id??before(x,z,h),[x,z,h].join());
  }
  for(const h of [100,50000,300000])assert.equal(mapOf(1000000,240000,h),'jawa');
  assert.equal(mapOf(0,0,700000),'jawa');
});
