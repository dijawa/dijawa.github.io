import test from 'node:test';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { FROZEN, MOST, PRIVATE, crowded, siteFiles, summary, prefixes, regionOf } from './regions.mjs';
import { tileUrl } from '../src/metro.js';
import { verdict } from './site-size.mjs';

const script=fileURLToPath(new URL('site-size.mjs',import.meta.url));

test('the release warns at 700 MB and stops at 900 MB',()=>{
  assert.doesNotMatch(verdict(699e6).text,/::/);
  assert.ok(verdict(700e6).ok&&verdict(700e6).text.startsWith('::warning::'));
  assert.ok(verdict(899e6).ok);
  assert.ok(!verdict(900e6).ok&&verdict(900e6).text.startsWith('::error::'));
});

test('the guard counts a prepared folder and fails the workflow',()=>{
  const at=mkdtempSync(join(tmpdir(),'situs-'));
  try{
    mkdirSync(join(at,'assets/metro-uji'),{recursive:true});
    // A sparse file has the size without filling the disk.
    const big=join(at,'assets/metro-uji/metro-a.bin.gz'),run=size=>{writeFileSync(big,'');truncateSync(big,size);return spawnSync(process.execPath,[script,at],{encoding:'utf8'});};
    let r=run(1e6);
    assert.equal(r.status,0);assert.match(r.stdout,/^uji: 1 MB, 1 berkas/);
    r=run(750e6);
    assert.equal(r.status,0);assert.match(r.stdout,/::warning::/);
    r=run(950e6);
    assert.equal(r.status,1);assert.match(r.stdout,/::error::/);
  }finally{rmSync(at,{recursive:true,force:true});}
});

test('the workflow checks the size of what it publishes, before it uploads',()=>{
  const flow=readFileSync(new URL('../.github/workflows/pages.yml',import.meta.url),'utf8');
  const steps=['cp -R assets data _site/','node tools/site-size.mjs _site','upload-pages-artifact'].map(s=>flow.indexOf(s));
  assert.ok(steps.every((n,i)=>n>(steps[i-1]??0)),steps.join());
});

test('every map file belongs to a region',()=>{
  const table=prefixes(),{regions}=summary(siteFiles(),table);
  for(const name of ['jabodetabek','bandung','cirebon','umum'])assert.ok(regions[name].files,name);
  assert.equal(regionOf('assets/metro/metro-cb13134-8501.bin.gz',table),'cirebon');
  assert.equal(regionOf('assets/metro/metro-bd1-2.bin.gz',table),'bandung');
  assert.equal(regionOf('assets/metro/metro-jk0.bin.gz',table),'jabodetabek');
  assert.equal(regionOf('data/metro.bin.gz',table),'umum');
});

test('files for the build scripts stay in the repository and out of the site',()=>{
  const flow=readFileSync(new URL('../.github/workflows/pages.yml',import.meta.url),'utf8'),listed=siteFiles().map(([path])=>path);
  const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
  for(const path of PRIVATE){
    assert.ok(existsSync(new URL('../'+path,import.meta.url)),path);
    assert.ok(flow.indexOf('rm _site/'+path)>flow.indexOf('cp -R assets data'),path);
    assert.ok(!listed.includes(path)&&!app.includes(path),path);
  }
});

test('a new folder holds at most 3000 files and the old tile folder takes no more',()=>{
  const fill=(dir,n)=>Array.from({length:n},(_,i)=>[dir+'/metro-'+i+'.bin.gz',1]);
  assert.deepEqual(crowded(siteFiles()),[]);
  assert.deepEqual(crowded(fill('assets/metro-uji',MOST)),[]);
  assert.match(crowded(fill('assets/metro-uji',MOST+1))[0],/^assets\/metro-uji: 3001/);
  assert.deepEqual(crowded(fill('assets/metro',FROZEN['assets/metro'])),[]);
  assert.equal(crowded(fill('assets/metro',FROZEN['assets/metro']+1)).length,1);
});

test('every new region has one folder and one overview with its name',()=>{
  const list=dir=>readdirSync(new URL('../'+dir,import.meta.url)).map(f=>f.match(/^metro-([a-z0-9-]+)(\.bin\.gz)?$/)?.[1]).filter(Boolean);
  // Cirebon came before the rule, its tiles are in assets/metro.
  assert.deepEqual(list('assets').sort(),list('data').filter(name=>name!=='cirebon').sort());
  const at=mkdtempSync(join(tmpdir(),'situs-'));
  try{
    mkdirSync(join(at,'assets/metro-uji'),{recursive:true});
    const table=prefixes(at);
    assert.equal(regionOf('assets/metro-uji/metro-1.bin.gz',table),'uji');
    assert.equal(regionOf('data/metro-uji.bin.gz',table),'uji');
    assert.equal(regionOf('assets/metro/metro-cb1.bin.gz',table),'cirebon');
  }finally{rmSync(at,{recursive:true,force:true});}
  assert.match(tileUrl({id:'1-2'}),/assets\/metro\/metro-1-2\.bin\.gz$/);
  assert.match(tileUrl({id:'1-2',folder:'metro-uji'}),/assets\/metro-uji\/metro-1-2\.bin\.gz$/);
});
