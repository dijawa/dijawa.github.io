import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {prepareNetwork,addRoutes,samplePath,elevation} from '../src/transit.js';
import {CELL,decodeHeights,heightAt,streamRelief,patchOf,inUse,gradient,patchAt,patches,crossing} from '../src/relief.js';
import catalog from '../src/corridors.json' with {type:'json'};
import {mountCorridors} from '../src/corridors.js';

const read=file=>gunzipSync(readFileSync(file));
test('every scheduled KA and Whoosh path respects its 300 m ruling gradient',async()=>{
  const update=streamRelief(()=>{},async file=>read(file));
  update({x:0,z:0},1000);
  while(update.busy())await new Promise(resolve=>setTimeout(resolve,2));
  const local=patches.filter(p=>['cirahong','sutami'].includes(p.id));
  const data=prepareNetwork(JSON.parse(read('data/transit.bin.gz')));
  addRoutes(data,JSON.parse(readFileSync('src/models/angkutan/kereta.json')));
  const tiles=new Map();
  function node(x,n){
    const a=Math.floor(x/128),b=Math.floor(n/128),id=a+'_'+b;
    if(!tiles.has(id))tiles.set(id,decodeHeights(read('assets/relief/'+id+'.bin.gz'),128,128));
    return tiles.get(id)[(n-b*128)*128+x-a*128];
  }
  function height({x,n}){
    for(const p of local)if(x>=p.x&&n>=p.n&&x<p.x+p.size&&n<p.n+p.size)
      return patchAt(p,x,-n)+crossing(x,n);
    const i=Math.floor(x/CELL),j=Math.floor(n/CELL),a=x/CELL-i,b=n/CELL-j;
    return node(i,j)*(1-Math.max(a,b))+node(i+1,j+1)*Math.min(a,b)+
      (a>b?node(i+1,j):node(i,j+1))*Math.abs(a-b);
  }
  for(const route of data.routes){
    const limit={kai:7.5,whoosh:9}[route.mode];
    if(!limit)continue;
    for(const path of route.paths){
      let max=0,where;
      const p={};
      const bed=(d,off)=>{
        samplePath(path,d,p);
        return height({x:p.x-p.dn*off,n:p.n+p.dx*off});
      };
      for(const off of [-2.05,0,2.05])for(let d=0;d+300<=path.dist.at(-1);d+=20){
        const delta=Math.abs(bed(d,off)-bed(d+300,off));
        if(delta>max){max=delta;where=d;}
      }
      assert.ok(max<=limit,route.id+' at '+where+' m climbs '+max);
    }
  }
});

test('local DEM boundaries match the graded bed and trains stay over the two gorges',async()=>{
  const layers=[];
  mountCorridors(null,{add:(_,box,create)=>layers.push({box,create})},{});
  assert.equal(layers.length,10);
  const update=streamRelief(()=>{},async file=>read(file));
  for(const [i,row] of catalog.entries()){
    const mesh=layers[i].create();
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite),row.name);
    if(['tunnel','road'].includes(row.kind)){
      assert.ok(mesh.children[0].geometry.attributes.position.array.every(Number.isFinite),row.name);
    }
    if(!row.patch)continue;
    const p=patchOf(row.name),place={x:p.x+p.size/2,z:-p.n-p.size/2};
    for(let pass=0;pass<3;pass++){
      update(place,1200);
      while(update.busy())await new Promise(resolve=>setTimeout(resolve,2));
    }
    assert.ok(inUse(p),row.name);
    for(let k=0;k<=p.size;k+=32){
      const x=p.x+k,z=-p.n-k;
      assert.ok(Math.abs(heightAt(x,-p.n-.01)-heightAt(x,-p.n+.01))<.2,row.name);
      assert.ok(Math.abs(heightAt(p.x+.01,z)-heightAt(p.x-.01,z))<.2,row.name);
    }
    if(row.kind!=='bridge')continue;
    let high=0;
    const h=[];
    for(let j=0;j<row.pts.length;j+=2){
      const x=row.pts[j],n=row.pts[j+1],y=elevation({mode:'kai',id:'kai:test'},x,n);
      high=Math.max(high,y);
      h.push(heightAt(x,-n)+y);
      assert.ok(Number.isFinite(gradient(x,-n,1,0,true)));
    }
    assert.ok(high>25,row.name);
    assert.ok(Math.max(...h)-Math.min(...h)<9,row.name);
  }
});
