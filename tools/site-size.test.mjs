import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { PRIVATE, siteFiles, summary, prefixes, regionOf } from './regions.mjs';
import { verdict } from './site-size.mjs';

const script=new URL('site-size.mjs',import.meta.url).pathname;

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
