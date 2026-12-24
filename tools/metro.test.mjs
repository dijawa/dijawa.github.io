import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { loadOverview, loadRegion, restoreOutlines, selectTiles, streamDistricts, streamOverviews } from '../src/metro.js';
import { districtTrees } from '../src/dki.js';
import { addShore } from '../src/models/ancol.js';
import { Viewport } from '../src/viewport.js';

function unpack(file) {
  const buf=gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
  const end=4+buf.readUInt32LE(0);
  return [JSON.parse(buf.toString('utf8',4,end)),buf.length-end];
}
const [index,size]=unpack('data/metro.bin.gz');

test('the startup and reloaded maps interleave the two packed channels identically',async t=>{
  const bytes=readFileSync(new URL('../data/metro.bin.gz',import.meta.url));
  const raw=gunzipSync(bytes),start=4+raw.readUInt32LE(),n=size/2;
  t.mock.method(globalThis,'fetch',async url=>new Response(readFileSync(new URL('../'+url,import.meta.url))));
  const first=await loadRegion(),again=await loadOverview('metro');
  assert.deepEqual(first.mask,again.mask);
  for(let i=0;i<n;i+=997){
    assert.equal(first.mask[2*i],raw[start+(index.planes?i:2*i)]);
    assert.equal(first.mask[2*i+1],raw[start+(index.planes?n+i:2*i+1)]);
  }
});

const contains=(r,x,n)=>{
  let inside=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
    if((r[i+1]>n)!==(r[j+1]>n) && x<r[i]+(n-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1]))inside=!inside;
  }
  return inside;
};

test('tourist landscapes preserve shores, islands, trails and valid planting positions',()=>{
  for(const id of ['pik1','pik2','ragunan','tmii','scientia','aviary','kebun']){
    const [{landscape:a,walks}]=unpack('assets/metro/metro-'+id+'.bin.gz');
    assert(index.tiles.some(t=>t.id===id),id);
    assert(a.lawn.length && a.trees.length && a.walk.length && walks.length,id);
    for(const [x,n] of a.trees)assert(!a.pond.some(([r,...holes])=>
      contains(r,x,n) && !holes.some(h=>contains(h,x,n))),id);
    if(id==='tmii')assert(a.pond.some(([r,...holes])=>contains(r,6750,-13280) && holes.length>20));
    if(id==='aviary')assert(a.pond.some(rings=>rings.length>=4));
    if(id==='pik2')assert(a.sand.length && a.pier.length && a.edges.length);
  }
  const onLand=(x,n)=>index.land.some(r=>contains(r,x,n));
  assert(onLand(-13200,12100),'Aloha beach');
  assert(!onLand(-13100,12100),'open sea');
  assert(onLand(-10015,9920) && onLand(-11121,10300));
  assert(!onLand(-10470,10223),'channel below the bridge');
});

test('Ancol preserves the Ecopark islands and clears the former solid lake and duplicate lawns',()=>{
  const [tile]=unpack('assets/metro/metro-ancol.bin.gz');
  assert(index.tiles.some(t=>t.id==='ancol'));
  const {pond,pool,walk,edges,trees}=tile.ancol;
  const island=r=>contains(r,135,6140);
  assert(pond.some(([outline,...holes])=>island(outline) && holes.some(island)));
  assert(trees.every(([x,n])=>!pond.some(([outline,...holes])=>
    contains(outline,x,n) && !holes.some(r=>contains(r,x,n)))));
  assert(pool.length && walk.length && edges.length && trees.length);
  const [old]=unpack('assets/metro/metro-jk142.bin.gz');
  assert(!old.water.some(island));
  assert(!old.green.some(r=>contains(r,425,6310)));
});

test('beaches and piers release their geometry outside the view, including in eco mode',()=>{
  const [{ancol}]=unpack('assets/metro/metro-ancol.bin.gz');
  const world=new THREE.Group(), viewport=new Viewport();
  addShore(viewport,world,ancol);
  for(const eco of [false,true]){
    viewport.update({height:500,eco,world:{intersectsBox:()=>true}});
    assert(world.children.length>1);
    world.traverse(obj=>{
      if(obj.isMesh)assert(obj.geometry.attributes.position.array.every(Number.isFinite));
    });
    viewport.update({height:500,eco,world:{intersectsBox:()=>false}});
    assert.equal(world.children.length,0);
  }
});

test('regional manifest covers every municipality and regency and has a complete grid',()=>{
  assert.equal(index.grid[0]*index.grid[1]*2,size);
  assert.deepEqual(Object.keys(index.areas).sort(),[
    'Kab. Bandung','Kab. Bandung Barat','Kab. Bekasi','Kab. Bogor','Kab. Cianjur','Kab. Karawang','Kab. Purwakarta','Kab. Subang','Kab. Tangerang',
    'Kota Bandung','Kota Bekasi','Kota Bogor','Kota Cimahi','Kota Depok','Kota Tangerang','Kota Tangerang Selatan'
  ]);
  assert.equal(new Set(index.tiles.map(t=>t.id)).size,index.tiles.length);
  for(const [lon,lat] of [[106.7985,-6.598],[106.824,-6.39],[106.63,-6.176],[106.6656,-6.32],
                         [106.999,-6.236],[107.145,-6.255],[107.6186,-6.9025],[107.5415,-6.8722],[107.2912,-6.3646],[107.1396,-6.8206],[107.7605,-6.5706],[106.2515,-6.3527],[106.614,-5.746]]) {
    const x=(lon-106.83514670871315)*110672.82753326274,n=(lat+6.181184035345233)*110540;
    assert(index.tiles.some(({bounds:[w,s,e,b],count})=>count && x>w && x<e && n>s && n<b),String(lon));
  }
});

test('the land around Cirebon has its own file, joins the first map and stays out of it',()=>{
  const [more,bytes]=unpack('data/metro-cirebon.bin.gz'),[w,h,x0,n0,step]=more.grid;
  assert.equal(w*h*2,bytes);
  // Phones allow textures of at most 4096 pixels.
  assert(w<=4096&&h<=4096);
  assert.deepEqual(Object.keys(more.areas).sort(),['Kab. Cirebon','Kab. Indramayu','Kab. Kuningan','Kab. Majalengka','Kab. Sumedang','Kota Cirebon']);
  const ids=new Set(index.tiles.map(t=>t.id));
  assert(more.tiles.length>1000&&!index.tiles.some(t=>t.id.startsWith('cb')));
  for(const entry of more.tiles){
    assert(entry.id.startsWith('cb')&&!ids.has(entry.id));
    const [tile,size]=unpack('assets/metro/metro-'+entry.id+'.bin.gz'),[a,b,c,d]=entry.bounds;
    assert.equal(size,entry.count*12,entry.id);
    assert.deepEqual(tile.bounds,entry.bounds);
    assert(a>=x0&&b>=n0&&c<=x0+w*step&&d<=n0+h*step,entry.id);
    for(const [i,profile] of Object.entries(entry.grades??{}))assert(tile.roads[i]&&profile,entry.id);
  }
  // No gap and no overlap along the border with Subang and Bandung.
  const west=(x,n)=>index.land.some(r=>contains(r,x,n)),east=(x,n)=>more.land.some(r=>contains(r,x,n));
  let seam=0;
  for(let n=-86000;n<18000;n+=2000)for(let x=90000,was=null;x<130000;x+=50){
    const now=west(x,n)?1:east(x,n)?2:0;
    if(was===1&&now===2)seam++;
    was=now;
  }
  assert(seam>30,String(seam));
  assert(east(190645,-58130)&&east(146400,-52050));
});

test('the coarse overview covers Java and agrees with every region',()=>{
  const [java,bytes]=unpack('data/java.bin.gz'),[w,h,x0,n0,step]=java.grid;
  assert.equal(w*h*2,bytes);
  assert(w<=4096&&h<=4096&&step===512);
  // Ujung Kulon to Banyuwangi, and the south coast to the Thousand Islands.
  assert(x0<-185000&&x0+w*step>860000&&n0< -290000&&n0+h*step>70000);
  const names=readdirSync(new URL('../data',import.meta.url)).filter(f=>/^metro-/.test(f)).map(f=>f.slice(6,-7));
  restoreOutlines(java);
  assert.deepEqual(java.regions.map(r=>r.id),names);
  for(const part of java.regions){
    const [own]=unpack('data/metro-'+part.id+'.bin.gz');
    // The same outline, so nothing opens or overlaps when the detail comes.
    assert.deepEqual(part.land,own.land,part.id);
    assert.equal(part.count,own.tiles.reduce((n,t)=>n+t.count,0));
    assert.equal(part.roads,own.tiles.reduce((n,t)=>n+t.roads,0));
  }
  const raw=gunzipSync(readFileSync(new URL('../data/java.bin.gz',import.meta.url))),start=raw.length-bytes;
  const built=(x,n)=>raw[start+Math.floor((n-n0)/step)*w+Math.floor((x-x0)/step)];
  // Built up in the cities, empty where the map ends.
  for(const [x,n] of [[0,0],[86000,-79500],[190645,-58130]])assert(built(x,n)>60,x+' '+built(x,n));
  assert.equal(built(620000,-160000),0);
});

test('a fine overview comes near its region and goes far away from it',async()=>{
  const limits=file=>unpack('data/'+file+'.bin.gz')[0].land.reduce(([a,b,c,d],r)=>{
    for(let i=0;i<r.length;i+=2){a=Math.min(a,r[i]);b=Math.min(b,r[i+1]);c=Math.max(c,r[i]);d=Math.max(d,r[i+1]);}
    return [a,b,c,d];
  },[Infinity,Infinity,-Infinity,-Infinity]);
  const asked=[],shown=new Set(['metro']);
  let fail=false;
  const slot=file=>({file,bounds:limits(file),open:()=>{shown.add(file);return ()=>shown.delete(file);}});
  const update=streamOverviews([{...slot('metro'),close:()=>shown.delete('metro')},slot('metro-cirebon')],async(file,signal)=>{
    asked.push(file);await null;if(fail)throw Error('offline');if(signal.aborted)throw Error('batal');return {};
  });
  const go=async(x,n,size,ahead,now)=>{update({x,z:-n},size,ahead,now);await new Promise(done=>setTimeout(done));};
  // Monas, up to a view of the whole city.
  for(const size of [500,5000,40000])await go(0,0,size);
  assert.deepEqual(asked,[]);assert.deepEqual([...shown],['metro']);
  // Bandung to Cirebon: both are there on the border.
  await go(86000,-79500,3000);
  assert.deepEqual(asked,['metro-cirebon']);
  await go(105000,-62000,3000);
  assert.deepEqual([...shown],['metro','metro-cirebon']);
  await go(190645,-58130,3000);
  assert.deepEqual([...shown],['metro-cirebon']);
  // A flight home asks for the first map before it arrives.
  await go(190645,-58130,3000,{x:0,z:0});
  assert(shown.has('metro'));
  await go(0,0,3000);
  assert.deepEqual([...shown],['metro']);
  assert.deepEqual(asked,['metro-cirebon','metro']);
  // Without a connection it tries again later. A wide view needs both.
  const warn=console.warn;console.warn=()=>{};fail=true;
  await go(77000,-46000,232000);
  console.warn=warn;fail=false;
  assert(!update.busy()&&!shown.has('metro-cirebon'));
  await go(77000,-46000,232000);
  assert(!shown.has('metro-cirebon'));
  await go(77000,-46000,232000,null,performance.now()+20000);
  assert(shown.has('metro-cirebon')&&shown.has('metro'));
  // The whole island uses the coarse grid and asks for nothing.
  const before=asked.length;
  await go(345000,-110000,706000);
  assert.equal(asked.length,before);assert(shown.size===0);
  // Leaving while it loads drops the answer.
  await go(0,0,3000);
  update({x:190645,z:58130},3000);update({x:0,z:0},3000);
  await new Promise(done=>setTimeout(done));
  assert.deepEqual([...shown],['metro']);
});

test('tiles of a region leave the stream with it',()=>{
  const tile=(id,x)=>({id,count:1,bounds:[x,0,x+10,10]}),asked=[],a=tile('a',0),b=tile('b',50);
  const update=streamDistricts([a],()=>()=>{},async(entry,signal)=>{asked.push([entry.id,signal]);return {};});
  update.add([b]);update(view,origin,true);
  update.drop([b]);update(view,origin,false);
  assert.deepEqual(asked.map(r=>r[0]),['a','b']);
  assert(asked[1][1].aborted&&!asked[0][1].aborted);
});

test('new tiles join the stream while the camera stands still',()=>{
  const tile=(id,x)=>({id,count:1,bounds:[x,0,x+10,10]}),asked=[];
  const update=streamDistricts([tile('a',0)],()=>()=>{},async entry=>{asked.push(entry.id);return {};});
  update(view,origin,true);
  update.add([tile('b',50)]);
  update(view,origin,false);
  assert.deepEqual(asked,['a','b']);
});

test('every tile decompresses with matching geometry counts and finite pedestrian segments',()=>{
  let buildings=0, roads=0, walks=0, places=0;
  for(const entry of index.tiles) {
    const [tile,bytes]=unpack('assets/metro/metro-'+entry.id+'.bin.gz');
    assert.equal(bytes,entry.count*12,entry.id);
    assert.equal(tile.count,entry.count);
    assert.equal(tile.roads.filter(([cls])=>cls<7).length,entry.roads);
    assert.deepEqual(tile.bounds,entry.bounds);
    for(const [,x,z,u,v] of tile.walks || [])assert(Math.hypot(x-u,z-v)>13);
    buildings+=tile.count;
    roads+=entry.roads;
    walks+=tile.walks?.length||0;
    places+=tile.places?.length||0;
  }
  assert(buildings>1500000 && roads>700000 && walks>1000 && places>1000);
});

const view={height:950,eco:false,tall:{intersectsBox:()=>true},world:{intersectsBox:()=>true}};
const origin=new THREE.Vector3();

test('district selection uses distance tiers and limits normal and eco views',()=>{
  const entries=Array.from({length:80},(_,i)=>({box:new THREE.Box3(
    new THREE.Vector3(i*200,0,0),new THREE.Vector3(i*200+5,20,5))})).reverse();
  const picked=selectTiles(entries,origin,view);
  assert.equal(picked.length,48);
  assert.deepEqual([picked[0].tier,picked[15].tier,picked[35].tier],[1,2,3]);
  const eco=selectTiles(entries,origin,{...view,eco:true});
  assert.equal(eco.length,20);
  assert(eco.every(p=>p.tier>=2));
  const phone={...view,eco:true,phone:true,height:1900};
  const local=selectTiles(entries,origin,phone);
  assert.equal(local.length,20);
  assert.equal(local[0].tier,1);
  assert.equal(local[9].tier,2);
  assert(selectTiles(entries,origin,{...phone,height:4500}).every(p=>p.tier>=2));
  assert(!selectTiles(entries,origin,{...view,height:16000}).length);
  assert(!selectTiles(entries,new THREE.Vector3(-17000,0,0),view).length);
});

test('street and park trees avoid buildings, roads and mapped ponds',()=>{
  const tile={bounds:[0,0,400,400],x:200,y:200,
    blocks:[0,0,320,320,0,100],green:[[0,0,400,0,400,400,0,400]],
    water:[[0,0,120,0,120,400,0,400]],roads:[[5,[0,330,400,330]]]};
  const trees=districtTrees({},tile,contains);
  assert(trees.length>50);
  assert.deepEqual(trees,districtTrees({},tile,contains));
  for(const [x,n] of trees){
    assert(x>=120 && Math.abs(n-330)>3);
    assert(Math.abs(x-200)>40 || Math.abs(n-200)>40);
  }
  assert(districtTrees({},{...tile,green:[]},contains).length>0);
});

test('panning cancels obsolete requests and releases meshes and local indexes on eviction',async()=>{
  const group=new THREE.Group(),asset=new THREE.BoxGeometry();
  const tiles=[{id:'a',bounds:[0,0,100,100]},{id:'b',bounds:[30000,0,30100,100]}];
  const pending=new Map(), events=[];
  asset.addEventListener('dispose',()=>events.push('dispose'));
  const step=streamDistricts(tiles,(tile,scope)=>{
    events.push('mount '+tile);
    scope.add(group,new THREE.Box3(),()=>new THREE.Mesh(asset));
    return ()=>events.push('detach '+tile);
  },({id},signal)=>new Promise(resolve=>pending.set(id,{signal,resolve})));
  const east=new THREE.Vector3(30000,0,0);
  step(view,origin,true);
  step(view,east,true);
  assert(pending.get('a').signal.aborted);
  pending.get('a').resolve('a');
  pending.get('b').resolve('b');
  await Promise.resolve();
  step(view,east,false);
  assert.equal(group.children.length,1);
  step({...view,height:80000},east,true);
  assert.equal(group.children.length,0);
  assert.deepEqual(events,['mount b','dispose','detach b']);
});
