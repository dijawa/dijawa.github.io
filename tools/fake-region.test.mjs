import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAKE, fakeRegion, read } from './fake-region.mjs';
import { prefixes, regionOf, siteFiles } from './regions.mjs';
import { mapOf, regions } from '../src/regions.js';
import { ribbonGeometry } from '../src/ribbons.js';
import { home, settle } from '../src/origin.js';
import { build } from 'esbuild';

const root=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,'');

async function withFake(check){
  const dir=mkdtempSync(join(tmpdir(),'tiruan-'));
  try{
    mkdirSync(dir+'/data');mkdirSync(dir+'/assets');
    await check(dir,fakeRegion(dir,root));
  }finally{rmSync(dir,{recursive:true,force:true});}
}

test('the region at the far end of Java has everything the app reads',()=>withFake((dir,{land,tiles})=>{
  assert.ok(tiles.length>8&&land.length>0);
  const java=read(dir+'/data/java.bin.gz').meta,entry=java.regions.find(r=>r.id===FAKE.id),{meta}=read(dir+'/data/metro-uji.bin.gz');
  assert.equal(entry.folder,'metro-uji');
  assert.equal(java.regions.length,read(root+'/data/java.bin.gz').meta.regions.length+1);
  assert.deepEqual(entry.land,meta.land);
  // The whole of Java is on the coarse grid, also here.
  const [w,h,west,south,cell]=java.grid;
  assert.ok(FAKE.x>west&&FAKE.x<west+w*cell&&FAKE.n>south&&FAKE.n<south+h*cell);
  assert.equal(readdirSync(dir+'/assets/metro-uji').length,tiles.length);
  for(const {id,count} of tiles){
    const raw=gunzipSync(readFileSync(`${dir}/assets/metro-uji/metro-${id}.bin.gz`)),end=4+raw.readUInt32LE(0);
    assert.equal(end%2,0,id);
    assert.equal(raw.length-end,count*12,id);
  }
  assert.equal(regionOf('assets/metro-uji/metro-uj1.bin.gz',prefixes(dir)),'uji');
  assert.equal(mapOf(FAKE.x,-FAKE.n,900),regions.some(r=>r.area?.some(([a,b,c,d])=>FAKE.x>a&&FAKE.x<c&&FAKE.n>b&&FAKE.n<d))?mapOf(FAKE.x,-FAKE.n,900):'jawa');
}));

test('streets at x = 860,000 keep their shape to the centimetre',()=>withFake((dir,{tiles})=>{
  let seen=0,rough=0;
  for(const {id} of tiles){
    const {meta}=read(`${dir}/assets/metro-uji/metro-${id}.bin.gz`),old=read(`${root}/assets/metro/metro-cb${id.slice(2)}.bin.gz`).meta;
    const dx=meta.x-old.x,dn=meta.y-old.y;
    meta.roads.forEach(([cls,pts],i)=>{
      if(cls>6)return;
      const make=p=>ribbonGeometry([{pts:p,w:8}],.3,'major'),a=make(pts),b=make(old.roads[i][1]);
      const at=a.userData.home,from=b.userData.home,u=a.attributes.position.array,v=b.attributes.position.array;
      assert.equal(u.length,v.length);
      for(let j=0;j<u.length;j+=3){
        assert.ok(Math.abs(u[j])<140000&&Math.abs(u[j+2])<140000);
        assert.ok(Math.abs(u[j]+at.x-dx-v[j]-from.x)<.03&&Math.abs(u[j+2]+at.z+dn-v[j+2]-from.z)<.03);
        rough=Math.max(rough,Math.abs(Math.fround(v[j]+from.x+dx)-(v[j]+from.x+dx)));
        seen++;
      }
    });
  }
  assert.ok(seen>5000);
  // Counted from Monas, the same corners are up to 3 cm off.
  assert.ok(rough>.02,String(rough));
  const spot=[FAKE.x+.004,0,240000.004];
  settle(spot);
  assert.ok(Math.abs(Math.fround(spot[0])+home(FAKE.x)-FAKE.x-.004)<.002);
}));

test('the region is only for tests: not in the repository, the app or the site',async()=>{
  assert.throws(()=>fakeRegion(root,root),/tiruan/);
  assert.ok(!regions.some(r=>r.id===FAKE.id));
  assert.ok(!siteFiles().some(([path])=>path.includes('metro-'+FAKE.id)||path.includes('fake-region')));
  assert.ok(!read(root+'/data/java.bin.gz').meta.regions.some(r=>r.id===FAKE.id));
  // The workflow publishes assets, data and named pages. The page never asks for it.
  const flow=readFileSync(root+'/.github/workflows/pages.yml','utf8');
  assert.doesNotMatch(flow,/cp[^\n]*tools|fake-region/);
  const {metafile}=await build({entryPoints:[root+'/src/main.js'],bundle:true,write:false,format:'esm',metafile:true,logLevel:'silent'});
  assert.ok(!Object.keys(metafile.inputs).some(path=>path.includes('tools/')));
});
