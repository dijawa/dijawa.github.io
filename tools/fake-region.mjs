// A small region 860 km east of Monas, to test the far end of Java before it is
// on the map. It is the middle of Cirebon, moved by whole metres.
//
//     node tools/fake-region.mjs DIR
//
// DIR is a copy of the site. Never the repository: this region is not real.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FAKE={id:'uji',x:860000,n:-240000,size:5000};
const FROM={x:190650,n:-58700}, dx=FAKE.x-FROM.x, dn=FAKE.n-FROM.n;

export function read(path) {
  const raw=gunzipSync(readFileSync(path)),end=4+raw.readUInt32LE(0);
  return {meta:JSON.parse(raw.subarray(4,end)),rest:raw.subarray(end)};
}
function write(path,meta,rest) {
  let text=Buffer.from(JSON.stringify(meta));
  const head=Buffer.alloc(4);
  // The blocks after it are 16 bit numbers, so they start on an even byte.
  if(text.length%2)text=Buffer.concat([text,Buffer.from(' ')]);
  head.writeUInt32LE(text.length);
  rmSync(path,{force:true});
  writeFileSync(path,gzipSync(Buffer.concat([head,text,rest])));
}
const moved=ring=>ring.map((v,i)=>v+(i%2 ? dn : dx));
const box=([x0,n0,x1,n1])=>[x0+dx,n0+dn,x1+dx,n1+dn];

// Keep the part of an outline inside x0..x1 or n0..n1.
function clip(ring,axis,at,side) {
  const out=[];
  for(let i=0;i<ring.length;i+=2) {
    const j=(i+2)%ring.length,a=(ring[i+axis]-at)*side,b=(ring[j+axis]-at)*side;
    if(a>=0)out.push(ring[i],ring[i+1]);
    if(a*b<0)out.push(...[0,1].map(k=>Math.round(ring[i+k]+(ring[j+k]-ring[i+k])*a/(a-b))));
  }
  return out;
}

export function fakeRegion(dir,root='.') {
  if(resolve(dir)===resolve(root))throw Error('Jangan tulis wilayah tiruan ke repo');
  const {meta,rest}=read(root+'/data/metro-cirebon.bin.gz'),r=FAKE.size,folder='metro-'+FAKE.id;
  const inside=t=>Math.abs((t.bounds[0]+t.bounds[2])/2-FROM.x)<r&&Math.abs((t.bounds[1]+t.bounds[3])/2-FROM.n)<r;
  const land=meta.land.map(ring=>[[0,FROM.x-r,1],[0,FROM.x+r,-1],[1,FROM.n-r,1],[1,FROM.n+r,-1]]
    .reduce((p,cut)=>p.length ? clip(p,...cut) : p,ring)).filter(p=>p.length>5).map(moved);
  rmSync(dir+'/assets/'+folder,{recursive:true,force:true});
  mkdirSync(dir+'/assets/'+folder,{recursive:true});
  const tiles=meta.tiles.filter(inside).map(entry=>{
    const {meta:tile,rest:blocks}=read(root+'/assets/metro/metro-'+entry.id+'.bin.gz');
    Object.assign(tile,{x:tile.x+dx,y:tile.y+dn,bounds:box(tile.bounds),
      roads:tile.roads.map(([cls,pts])=>[cls,moved(pts)]),water:tile.water.map(moved),green:tile.green.map(moved)});
    if(tile.places)tile.places=tile.places.map(([name,x,z,...more])=>[name,x+dx,z-dn,...more]);
    if(tile.walks)tile.walks=tile.walks.map(([kind,x,z,u,v,...more])=>[kind,x+dx,z-dn,u+dx,v-dn,...more]);
    const id='uj'+entry.id.slice(2);
    write(dir+'/assets/'+folder+'/metro-'+id+'.bin.gz',tile,blocks);
    return {...entry,id,bounds:box(entry.bounds)};
  });
  const [w,h,west,south,cell]=meta.grid,mask=new Uint8Array(rest.subarray(0,2*w*h));
  write(dir+'/data/'+folder+'.bin.gz',{land,tiles,areas:{'Kota Uji':land},grid:[w,h,west+dx,south+dn,cell]},mask);
  const java=read(root+'/data/java.bin.gz');
  java.meta.regions.push({id:FAKE.id,land,count:tiles.reduce((n,t)=>n+t.count,0),roads:tiles.reduce((n,t)=>n+t.roads,0),folder});
  write(dir+'/data/java.bin.gz',java.meta,java.rest);
  return {land,tiles};
}

if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const {tiles}=fakeRegion(process.argv[2]);
  console.log('wilayah tiruan',tiles.length,'petak');
}
