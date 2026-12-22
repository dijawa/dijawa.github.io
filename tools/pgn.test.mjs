import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { addPgn, replacePgnBlocks } from '../src/models/pgn.js';
import { letter, pgnSign } from '../src/models/pgn-sign.js';
import { Viewport } from '../src/viewport.js';

test('PGN replaces six footprints in the DKI dataset without dropping neighbours',()=>{
  const data=gunzipSync(readFileSync(new URL('../data/dki.bin.gz',import.meta.url)));
  const size=data.readUInt32LE(0);
  const {tiles}=JSON.parse(data.toString('utf8',4,4+size));
  let offset=4+size, removed=0;
  for(const tile of tiles) {
    const blocks=new Int16Array(data.buffer,data.byteOffset+offset,tile.count*6);
    offset+=blocks.byteLength;
    tile.blocks=blocks;
    replacePgnBlocks(tile);
    if (tile.blocks===blocks) continue;
    removed+=(blocks.length-tile.blocks.length)/6;
    assert.equal(tile.count*6,tile.blocks.length);
    const filtered=tile.blocks;
    replacePgnBlocks(tile);
    assert.equal(tile.blocks,filtered);
  }
  assert.equal(removed,6);
  assert.equal(offset,data.length);
});

test('PGN overview is culled, disposed and rebuilt after moving back',()=>{
  const viewport=new Viewport(),parent=new THREE.Group();
  const camera=new THREE.OrthographicCamera(-1500,1500,1500,-1500,1,8000);
  addPgn(viewport,parent);
  function visit(x) {
    camera.position.set(x,2400,-2372);
    camera.lookAt(x,0,-2372);
    viewport.sync(camera,1,3000,false,false);
    viewport.update();
  }
  visit(-2222);
  const campus=parent.children[0];
  assert.equal(campus.name,'PGN Pusat');
  assert.ok(viewport.layers[0].bounds.containsBox(new THREE.Box3().setFromObject(campus)));
  let disposed=false;
  campus.children.find(mesh=>mesh.isInstancedMesh).addEventListener('dispose',()=>{disposed=true});
  visit(5000);
  assert.equal(parent.children.length,0);
  assert.ok(disposed);
  visit(-2222);
  assert.equal(parent.children.length,1);
  assert.notEqual(parent.children[0],campus);
});

test('the PGN sign is a coloured mesh without a texture',()=>{
  for(const char of 'PERTAMINAGASNEGARA')
    for(const [x,y] of letter(char,0,60,0,100,14).flat())assert.ok(Number.isFinite(x+y)&&x>-5&&x<65&&y>-5&&y<105,char);
  const sign=pgnSign(7),{position,color}=sign.geometry.attributes;
  assert.equal(sign.material.map,null);
  assert.equal(color.count,position.count);
  assert.ok(position.count/3<4000);
  sign.geometry.computeBoundingBox();
  const {min,max}=sign.geometry.boundingBox;
  assert.ok(min.x>=-.5&&max.x<=.5&&min.y>=-.5&&max.y<=.5&&max.z>.01);
});

test('the detailed campus fits its bounds with a sign on Gedung C, the tower and the roundabout, and a canopy at the gate',()=>{
  const viewport=new Viewport(),parent=new THREE.Group();
  addPgn(viewport,parent);
  const camera=new THREE.OrthographicCamera(-200,200,200,-200,1,8000);
  camera.position.set(-2222,2400,-2372);
  camera.lookAt(-2222,0,-2372);
  viewport.sync(camera,1,300,false,false);
  viewport.update();
  const campus=parent.children[0];
  assert.ok(viewport.layers[0].bounds.containsBox(new THREE.Box3().setFromObject(campus)));
  assert.equal(campus.children.filter(o=>o.name==='Papan PGN').length,3);
  assert.equal(campus.children.filter(o=>o.name==='Tenda gerbang PGN').length,1);
});
