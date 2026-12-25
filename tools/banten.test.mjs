import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Box3,Frustum,Matrix4,PerspectiveCamera,Vector3 } from 'three';
import { mapOf } from '../src/regions.js';
import { monasView } from '../src/jakpus.js';
import { selectTiles,streamOverviews } from '../src/metro.js';
import { mountShips } from '../src/models/angkutan/laut.js';
import { siteCatalog } from '../src/models/sites.js';
import { attach } from '../src/models/regional-models.js';
import { rows } from '../src/models/wilayah/banten.js';

const file=path=>new URL('../'+path,import.meta.url);
function unpack(path){
  const bytes=gunzipSync(readFileSync(file(path))),end=4+bytes.readUInt32LE(0);
  return [JSON.parse(bytes.toString('utf8',4,end)),bytes.length-end];
}
const [west]=unpack('data/metro-banten.bin.gz'),[east]=unpack('data/metro.bin.gz');
const onLand=(x,n,region=west)=>region.land.some(r=>{
  let hit=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
    if((r[i+1]>n)!==(r[j+1]>n)&&x<(r[j]-r[i])*(n-r[i+1])/(r[j+1]-r[i+1])+r[i])hit=!hit;
  return hit;
});
const pathOf=(area,t)=>'assets/'+area+'/metro-'+t.id+'.bin.gz';

test('Banten covers five districts, Panaitan and both sides of the ferry channel',()=>{
  assert.equal(Object.keys(west.areas).length,5);
  assert.ok(west.tiles.length<3000);
  assert.deepEqual(readdirSync(file('assets/metro-banten/')).sort(),west.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
  assert.ok(west.tiles.reduce((sum,t)=>sum+t.count,0)>900000);
  for(const [x,n] of [[-180500,-45175],[-93580,27380],[-92777,27750],[-75373,16051],[-60939,-25756]]){
    assert.ok(onLand(x,n),String(x));
    assert.equal(mapOf(x,-n,1200),'banten');
  }
  assert.ok(!onLand(-92900,27400));
});

test('the motorway and the railway meet exactly at the old border and reach Merak',()=>{
  // A tile rounds its vertices to metres. Match adjacent edge nodes within
  // two metres, but require identical endpoints on the old regional border.
  const graphs=[new Map(),new Map()];
  const seams=[new Set(),new Set()];
  for(const [area,index] of [['metro-banten',west],['metro',east]]){
    for(const t of index.tiles){
      const [w,s,e,n]=t.bounds;
      if(area==='metro'&&(w>0||n< -25000||s>25000))continue;
      const [tile,bytes]=unpack(pathOf(area,t));
      assert.equal(bytes,12*t.count,t.id);
      for(const [code,line] of tile.roads){
        if(code!==0&&code!==7)continue;
        const kind=code===7?1:0,graph=graphs[kind];
        let prev;
        for(let i=0;i<line.length;i+=2){
          const x=line[i],y=line[i+1],key=x*1000000+y;
          if(!graph.has(key))graph.set(key,{x,y,next:new Set(),west:area==='metro-banten'});
          const pt=graph.get(key);
          if(area==='metro'&&pt.west)seams[kind].add(pt);
          if(prev){pt.next.add(prev);prev.next.add(pt);}
          prev=pt;
        }
      }
    }
  }
  for(const [i,graph] of graphs.entries()){
    assert.ok(seams[i].size>=(i?1:2));
    const seen=new Set(seams[i]);
    for(const pt of seen){
      for(const link of pt.next)seen.add(link);
      for(let x=pt.x-2;x<=pt.x+2;x++)for(let y=pt.y-2;y<=pt.y+2;y++){
        const near=graph.get(x*1000000+y);
        if(near)seen.add(near);
      }
    }
    assert.ok([...seen].some(p=>p.x< -91000&&p.y>22000));
    assert.ok([...seen].some(p=>p.x> -6000));
  }
  assert.ok([...graphs[0].values()].some(p=>Math.hypot(p.x+87004,p.y+31636)<15),'Cileles');
});

test('both sides of each seam load on phone and desktop, no fine Banten grid at Monas',()=>{
  const entries=[west,east].flatMap((area,id)=>area.tiles.map(({bounds:[x,n,u,v]})=>({
    id,box:new Box3(new Vector3(x,0,-v),new Vector3(u,420,-n)).expandByScalar(180)
  })));
  for(const phone of [true,false])for(const [x,n] of [[-49228,183],[-64815,-17807]]){
    const focus=new Vector3(x,0,-n),camera=new PerspectiveCamera(monasView.fov,phone?390/844:1440/900,5,160000);
    const distance=400/Math.tan(camera.fov*Math.PI/360)*Math.max(1,monasView.aspect/camera.aspect);
    camera.position.setFromSphericalCoords(distance,.88,.8).add(focus);
    camera.lookAt(focus);
    camera.updateMatrixWorld();
    const world=new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const tiles=selectTiles(entries,focus,{phone,eco:phone,height:800,tall:world,world});
    assert.deepEqual(new Set(tiles.filter(t=>t.tier===1).map(t=>t.entry.id)),new Set([0,1]));
  }
  const asked=[],bounds=new Box3();
  for(const ring of west.land)for(let i=0;i<ring.length;i+=2)bounds.expandByPoint(new Vector3(ring[i],0,ring[i+1]));
  const update=streamOverviews([{file:'banten',bounds:[bounds.min.x,bounds.min.z,bounds.max.x,bounds.max.z],open:()=>()=>{}}],async name=>asked.push(name));
  const {center:[x,n],height}=monasView;
  update({x,z:-n},height);
  assert.deepEqual(asked,[]);
  update({x:-92455,z:-27144},550);
  assert.deepEqual(asked,['banten']);
});

test('one museum, six new landmarks and a moving ferry that stays in the water',()=>{
  const {sites}=siteCatalog({stops:{}});
  attach(rows,sites);
  for(const id of ['iknMultatuli','surosowan','speelwijk','masjidBanten','karian','stasiunMerak','pelabuhanMerak'])
    assert.equal(sites.filter(s=>s.id===id&&s.draw).length,1,id);
  const port=sites.find(s=>s.id==='pelabuhanMerak');
  assert.ok(port.fixed);
  const layers=[];
  const update=mountShips({add(_,bounds,create){
    const layer={object:create(),bounds};
    layers.push(layer);
    return layer;
  }});
  for(const [i,{object:ship,bounds}] of layers.entries()){
    const region=i?unpack('data/metro-'+(i===1?'semarang':'surabaya')+'.bin.gz')[0]:west;
    update(0);
    const start=ship.position.clone();
    let far=0;
    for(let step=0;step<=1800;step++){
      update(step/20);
      far=Math.max(far,ship.position.distanceTo(start));
      const edge=i?75:52;
      for(const x of [-edge,-44,0,44,edge])for(const z of [-13,13]){
        const p=ship.localToWorld(new Vector3(x,0,z));
        assert.ok(bounds.containsPoint(p));
        assert.ok(!onLand(p.x,-p.z,region),[i,step,p.x,p.z].join());
      }
    }
    assert.ok(far>(i?3000:25000));
  }
});
