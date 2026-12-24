import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Group, Line3, PerspectiveCamera, ShaderLib, Vector3 } from 'three';
import { ll, monasView } from '../src/jakpus.js';
import { mapOf, mountains, mountainView, regions } from '../src/regions.js';
import { createMountains, mountainGeometry, slopeOf } from '../src/hills.js';
import { texGroundMaterial } from '../src/shaders.js';
import { mapBounds, Viewport } from '../src/viewport.js';
import { selectTiles, streamOverviews } from '../src/metro.js';
import { plans, rows } from '../src/models/wilayah/sukabumi.js';

const file=path=>new URL('../'+path,import.meta.url);
const read=path=>gunzipSync(readFileSync(file(path)));
function unpack(path,count){
  const bytes=read(path),end=4+bytes.readUInt32LE();
  if(count!==undefined)assert.equal(bytes.length-end,12*count,path);
  return JSON.parse(bytes.toString('utf8',4,end));
}
const south=unpack('data/metro-sukabumi.bin.gz'),north=unpack('data/metro.bin.gz');
const heights=read('data/mountains.bin.gz');

test('Sukabumi covers both districts, four landmarks and the south coast',()=>{
  assert.equal(Object.keys(south.areas).length,2);
  assert.ok(south.tiles.length<3000);
  assert.deepEqual(readdirSync(file('assets/metro-sukabumi/')).sort(),south.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
  assert.ok(south.tiles.reduce((total,t)=>total+t.count,0)>480000);
  assert.deepEqual(rows.map(r=>r.id).sort(),['agungRatu','juangSmi','stasiunSmi','situGunung'].sort());
  const area=regions.find(r=>r.id==='sukabumi');
  const places=Object.values(area.places).map(([,lon,lat])=>ll(lon,lat));
  for(const [x,n] of [...places,...Object.values(plans).map(([x,z])=>[x,-z])]){
    assert.equal(mapOf(x,-n,1000),'sukabumi');
    assert.ok(south.tiles.some(({bounds:[w,s,e,t]})=>x>=w&&x<=e&&n>=s&&n<=t));
  }
});

test('the entire inland border follows the existing edges without gaps',()=>{
  const edges=ring=>{
    const points=[];
    for(let i=0;i<ring.length;i+=2)points.push(ring[i]+','+ring[i+1]);
    return points.map((p,i)=>[p,points[(i+1)%points.length]].sort().join('/'));
  };
  const west=unpack('data/metro-banten.bin.gz');
  const old=new Set([...north.land,...west.land].flatMap(edges));
  const shared=edges(south.land[0]).map(edge=>old.has(edge));
  assert.ok(shared.filter(Boolean).length>=747);
  // Only the two ends on the Indian Ocean may leave the shared outline.
  assert.equal(shared.filter((on,i)=>on!==shared.at(i-1)).length,2);
});

test('Bocimi and the railway share nodes with Bogor and reach the exit and station',()=>{
  const routes=new Map([[0,new Map()],[7,new Map()]]);
  let exit=false;
  for(const [area,index] of [['metro-sukabumi',south],['metro',north]])for(const t of index.tiles){
    const [w,s,e,n]=t.bounds;
    if(index===north&&(w>20000||e< -32000||s> -50000||n< -94000))continue;
    const {roads}=unpack('assets/'+area+'/metro-'+t.id+'.bin.gz',t.count);
    for(const [i,[code,line]] of roads.entries()){
      const graph=routes.get(code);
      if(!graph)continue;
      let last;
      for(let j=0;j<line.length;j+=2){
        const x=line[j],y=line[j+1],key=x+','+y;
        if(!graph.has(key))graph.set(key,{x,y,links:new Set(),areas:new Set()});
        const node=graph.get(key);
        node.areas.add(area);
        if(last){node.links.add(last);last.links.add(node);}
        last=node;
      }
      if(code===0&&line.at(-2)===4132&&line.at(-1)===-80087)exit=t.flow[i]==='>';
    }
  }
  assert.ok(exit,'one-way exit at Sukabumi Barat');
  for(const [code,graph] of routes){
    const seams=[...graph.values()].filter(p=>p.areas.size===2);
    assert.ok(seams.length>=2,'border nodes for '+code);
    const seen=new Set(seams);
    for(const p of seen){
      for(const q of p.links)seen.add(q);
      // Metre rounding may split a node across two neighbouring tiles.
      for(let x=p.x-2;x<=p.x+2;x++)for(let y=p.y-2;y<=p.y+2;y++){
        const near=graph.get(x+','+y);
        if(near)seen.add(near);
      }
    }
    assert.ok([...seen].some(p=>p.y> -62000),'Bogor '+code);
    if(code===0){
      for(const key of ['-7073,-73659','4132,-80087'])assert.ok(seen.has(graph.get(key)),key);
    }else{
      // The through track spans the platform in a single straight segment.
      const [x,z]=plans.stasiunSmi,station=new Vector3(x,0,z),line=new Line3(),nearest=new Vector3();
      let gap=Infinity;
      for(const p of seen)for(const q of p.links){
        line.start.set(p.x,0,-p.y);
        line.end.set(q.x,0,-q.y);
        gap=Math.min(gap,line.closestPointToPoint(station,true,nearest).distanceTo(station));
      }
      assert.ok(gap<20,'track distance to station: '+gap);
    }
  }
});

function viewAt(phone,x,z,height,bearing,elevation,y=0,fit=true){
  const camera=new PerspectiveCamera(monasView.fov,phone?390/844:1440/900,5,160000);
  const focus=new Vector3(x,y,z),rad=Math.PI/180;
  const d=height/(2*Math.tan(camera.fov*rad/2))*(fit?Math.max(1,monasView.aspect/camera.aspect):1);
  camera.position.setFromSphericalCoords(d,(90-elevation)*rad,bearing*rad).add(focus);
  camera.lookAt(focus);
  const viewport=new Viewport();
  viewport.sync(camera,1,height,phone,false);
  viewport.phone=phone;
  return {camera,viewport,focus};
}

test('phone and desktop stream detailed tiles on both sides of the Bogor boundary',()=>{
  const entries=[north,south].flatMap((region,id)=>region.tiles.map(t=>({id,box:mapBounds(t.bounds,420,180)})));
  for(const phone of [true,false])for(const [x,n] of [[-3257,-64421],[-3607,-64337]]){
    const {focus,viewport}=viewAt(phone,x,-n,800,48,35);
    const tiles=selectTiles(entries,focus,viewport);
    assert.deepEqual(new Set(tiles.filter(t=>t.tier===1).map(t=>t.entry.id)),new Set([0,1]));
  }
});

test('all summit meshes close below ground around the entire perimeter',()=>{
  let offset=0;
  assert.equal(mountains.length,40);
  for(const m of mountains){
    assert.equal(m.offset,offset);
    assert.ok(m.base%50===0&&m.buildings<=150&&m.rise>0);
    const mesh=mountainGeometry(m,heights),{position,color}=mesh.attributes;
    assert.equal(position.count,m.width*m.height);
    assert.ok(position.array.every(Number.isFinite)&&color.array.every(Number.isFinite));
    const used=new Set(mesh.index.array);
    let peak=0;
    for(let k=0;k<position.count;k++){
      const y=position.getY(k);
      if(k<m.width||k>=position.count-m.width||k%m.width===0||k%m.width===m.width-1)assert.ok(y<0,m.id);
      if(y>0)assert.ok(used.has(k));
      peak=Math.max(peak,y);
    }
    assert.equal(peak,m.rise);
    offset+=position.count;
    mesh.dispose();
  }
  assert.equal(offset,heights.length);
});

test('the Bromo panorama frames both cones and Semeru above the controls',()=>{
  for(const phone of [true,false]){
    const {camera,viewport}=viewAt(phone,...mountainView('bromo'));
    for(const [id,x,z] of [['bromo',677080,194641],['bromo',676448,193841],['semeru',673649,212913]]){
      const m=mountains.find(m=>m.id===id),mesh=mountainGeometry(m,heights);
      const point=new Vector3(),peak=new Vector3();
      for(let i=0;i<mesh.attributes.position.count;i++){
        point.fromBufferAttribute(mesh.attributes.position,i).add(new Vector3(mesh.userData.home.x,0,mesh.userData.home.z));
        if(Math.hypot(point.x-x,point.z-z)<350&&point.y>peak.y)peak.copy(point);
      }
      assert.ok(peak.y>130&&viewport.world.containsPoint(peak),id);
      peak.project(camera);
      assert.ok(Math.abs(peak.x)<.87&&peak.y>-.38&&peak.y<.84,id);
      mesh.dispose();
    }
  }
});

test('no terrain or Sukabumi download at Monas, Ciremai visible from Cirebon',async()=>{
  const {center:[x,n],height,bearing,elevation}=monasView;
  const bounds=mapBounds(south.land.flat(),0);
  const requests=[];
  const update=streamOverviews([{file:'sukabumi',bounds:[bounds.min.x,-bounds.max.z,bounds.max.x,-bounds.min.z],
    open:()=>()=>{}}],async name=>requests.push(name));
  update({x,z:-n},height);
  assert.deepEqual(requests,[]);
  update({x:10455,z:82216},1000);
  assert.deepEqual(requests,['sukabumi']);
  for(const phone of [true,false]){
    const world=new Group(),{viewport}=viewAt(phone,x,-n,height,bearing,elevation);
    let calls=0;
    createMountains(world,viewport,()=>undefined,async()=>{calls++;return heights;});
    viewport.update();
    assert.equal(calls,0);
    const {camera}=viewAt(phone,...mountainView('ciremai'));
    const [east,north]=ll(108.562,-6.714);
    assert.ok(Math.hypot(camera.position.x-east,camera.position.z+north)<2000);
    viewport.sync(camera,1,mountainView('ciremai')[2],phone,false);
    viewport.update();
    await Promise.resolve();
    assert.ok(viewport.waiting);
    viewport.update();
    assert.equal(calls,1);
    assert.equal(world.children.length,1);
    const {position:at,geometry:{attributes:{position}}}=world.children[0];
    const peak=mountains.find(m=>m.id==='ciremai').rise;
    let visible=false;
    for(let i=0;i<position.count;i++)if(position.getY(i)===peak)
      visible ||= viewport.world.containsPoint(new Vector3().fromBufferAttribute(position,i).add(at));
    assert.ok(visible);
    viewport.clear();
  }
});

test('a mountain carries the colour and light of the ground at its foot',()=>{
  for(const m of mountains){
    const mesh=mountainGeometry(m,heights),{position,color,normal}=mesh.attributes;
    assert.equal(color.itemSize,4);
    let water=0;
    for(let i=0;i<position.count;i++){
      const y=position.getY(i),cover=color.getW(i);
      assert.ok(cover>=0&&cover<=1);
      if(y<0)assert.ok(cover===0&&normal.getY(i)===1,m.id);
      if(m.id==='ijenMerapi'&&color.getZ(i)>.4&&color.getX(i)<.05){assert.equal(y,544);water++;}
    }
    // The lake of Kawah Ijen is about 1 km long and 45 ha large.
    if(m.id==='ijenMerapi')assert.ok(water*m.step**2>3e5&&water*m.step**2<6e5,String(water));
    mesh.dispose();
  }
  const ground=()=>texGroundMaterial(null,'#8f8a80','land'),slope=slopeOf(ground());
  const {vertexShader,fragmentShader}=ShaderLib.lambert,shader={uniforms:{},vertexShader,fragmentShader};
  slope.onBeforeCompile(shader);
  assert.match(shader.fragmentShader,/mix\(c,vColor\.rgb,vColor\.a\)/);
  assert.match(shader.fragmentShader,/float fwP=away/);
  assert.match(shader.fragmentShader,/sLawn\*1\.1,uWoods/);
  assert.notEqual(slope.customProgramCacheKey(),ground().customProgramCacheKey());
});
