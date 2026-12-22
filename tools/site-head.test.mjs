import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');

test('icons and the link preview point to published files',()=>{
  for(const page of ['index.html','v1-canvas.html']){
    const files=[...read(page).matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)" href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(files.length,4,page);
    for(const file of files)assert.ok(file.startsWith('assets/')&&existsSync(new URL(file,root)),file);
  }
  const folder=new URL('assets/icons/',root);
  for(const {src} of JSON.parse(read('assets/icons/site.webmanifest')).icons)assert.ok(existsSync(new URL(src,folder)),src);
  const html=read('index.html'),site=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  const image=html.match(/<meta property="og:image" content="([^"]+)"/)[1];
  assert.ok(image.startsWith(site));
  const bytes=readFileSync(new URL(image.slice(site.length),root));
  assert.ok(bytes.length<300_000);
});

test('questions use the app dialog, not the browser one',()=>{
  for(const file of readdirSync(new URL('src/',root)).filter(f=>f.endsWith('.js')))
    assert.doesNotMatch(read('src/'+file),/(?<![\w.])(?:window\.)?(?:confirm|alert|prompt)\(/,file);
});
