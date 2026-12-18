import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as THREE from 'three';
import {icons,addIcons} from '../src/models/regional-icons.js';
import {Viewport} from '../src/viewport.js';
import {addVenues,venueBuilding,dreamland} from '../src/models/venues.js';

const unpack=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
const sites=JSON.parse(unpack('data/venues.bin.gz'));
function tileFor(id){
  const buf=unpack('assets/metro/metro-'+id+'.bin.gz');
  const end=4+buf.readUInt32LE(0);
  const tile=JSON.parse(buf.toString('utf8',4,end));
  tile.blocks=new Int16Array(buf.buffer,buf.byteOffset+end,(buf.length-end)/2);
  return tile;
}

test('regional models reference the correct places and replace only local blocks',()=>{
  const kinds=new Set();
  for(const [id,venues] of Object.entries(sites)){
    const tile=tileFor(id), replaced=new Set();
    for(const [index,kind,block,h,[ring],,extra=[]] of venues){
      const [name,x,z,category]=tile.places[index];
      assert.equal(category,['aeon','walk'].includes(kind)?'mall':kind,name);
      kinds.add(kind);
      const bounds=new THREE.Box2();
      for(let i=0;i<ring.length;i+=2)bounds.expandByPoint(new THREE.Vector2(ring[i],ring[i+1]));
      assert(h>0 && bounds.distanceToPoint(new THREE.Vector2(x,z))<(kind==='aeon'?150:14),name);
      for(const b of [block,...extra]){
        if(b<0)continue;
        assert(b<tile.count && !replaced.has(b),id+' '+name);
        const center=new THREE.Vector2(tile.x+tile.blocks[b*6]/2,-tile.y-tile.blocks[b*6+1]/2);
        assert(bounds.distanceToPoint(center)<20,name);
        replaced.add(b);
      }
    }
    const original=tile.count;
    addVenues(tile,{entry:{id,venues}},new Viewport(),new THREE.Group());
    assert.equal(tile.count,original-replaced.size);
    assert.equal(tile.blocks.length,6*tile.count);
  }
  assert.deepEqual(kinds,new Set(['walk','aeon','hotel','culture','mall']));
});

test('detailed and simplified geometry has finite attributes and valid triangles',()=>{
  for(const detail of [false,true]){
    function check(group){
      group.traverse(obj=>{
        if(!obj.geometry)return;
        const geo=obj.geometry;
        assert(geo.index.count>0 && geo.index.count%3===0);
        assert(geo.index.array.every(i=>i<geo.attributes.position.count));
        for(const attr of Object.values(geo.attributes))assert(attr.array.every(Number.isFinite));
        geo.dispose();
      });
    }
    for(const row of Object.values(sites).flat())check(venueBuilding(row,detail));
    check(dreamland(detail));
  }
});

test('Serpong destinations switch detail in eco mode and unload with the viewport',()=>{
  for(const [id,label,count] of [['13047-8481','Paradise Dreamland',2],['13045-8479','AEON Mall BSD City',3]]){
    const tile=tileFor(id), viewport=new Viewport(), group=new THREE.Group();
    const venues=sites[id].filter(r=>['walk','aeon'].includes(r[1]));
    addVenues(tile,{entry:{id,venues},tier:1},viewport,group);
    assert(tile.places.some(p=>p[0]===label));
    const view={height:350,eco:false,tall:{intersectsBox:()=>true}};
    viewport.update(view);
    assert.equal(group.children.length,count);
    const triangles=()=>group.children.reduce((n,g)=>n+g.children.at(-1).geometry.index.count/3,0);
    const detailed=triangles();
    view.eco=true;
    viewport.update(view);
    assert(triangles()>0 && triangles()<detailed);
    view.tall.intersectsBox=()=>false;
    viewport.update(view);
    assert.equal(group.children.length,0);
  }
});

test('regional icons replace only their mapped blocks, keep labels and release meshes',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of new Set(Object.values(icons).map(site=>site.tile))){
    const tile=tileFor(id), viewport=new Viewport(), group=new THREE.Group();
    const slot={entry:{id,venues:sites[id]},tier:1};
    addVenues(tile,slot,viewport,group);
    const expected=Object.entries(icons).filter(([,site])=>site.tile===id);
    const count=tile.count;
    const contains=addIcons(tile,slot,viewport,group);
    assert.equal(count-tile.count,expected.reduce((sum,[,site])=>sum+(site.blocks?.length||0),0));
    const view={height:400,eco:false,tall:{intersectsBox:()=>true}};
    viewport.update(view);
    for(const [key,{name,view:[x,z]}] of expected){
      assert(html.includes('value="'+key+'"'));
      assert.equal(tile.places.filter(p=>p[0]===name).length,1);
      assert(contains(x,z));
      const model=group.getObjectByName(name);
      assert(model,name);
      const geo=model.children.at(-1).geometry;
      assert(geo.attributes.position.array.every(Number.isFinite));
      assert(geo.index.array.every(i=>i<geo.attributes.position.count));
      const bounds=new THREE.Box3().setFromObject(model);
      assert(bounds.containsPoint(new THREE.Vector3(x,5,z)));
    }
    const triangles=()=>group.children.reduce((sum,g)=>sum+g.children.at(-1).geometry.index.count/3,0);
    const high=triangles();
    view.eco=true;
    viewport.update(view);
    assert(triangles()>0 && triangles()<high,id);
    view.tall.intersectsBox=()=>false;
    viewport.update(view);
    assert.equal(group.children.length,0);
  }
});

test('Margo City has a dedicated conical entrance above its mapped roof',()=>{
  const id='13054-8482', tile=tileFor(id);
  const row=sites[id].find(([i])=>tile.places[i][0]==='Margo City');
  const model=venueBuilding(row,true,'Margo City');
  const bounds=new THREE.Box3().setFromObject(model);
  assert(bounds.max.y>40);
  assert(bounds.max.y<46);
  model.children.at(-1).geometry.dispose();
});
