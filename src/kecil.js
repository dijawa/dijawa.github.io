import { dataUrl } from './data-base.js';
import { codeOf } from './rumah.js';
import { kotaRegion } from './kota.js';

// Houses of 36 to 80 m2 in the countryside, from tools/build_kecil.py. The map
// tiles leave them out, and they come only for the tiles close to the camera.
// A file holds the tiles with their middle in a square of 10 km.
const AREA=10000,CELL=128;
export const smallFile=entry=>{
  const [x0,n0,x1,n1]=entry.bounds;
  return kotaRegion(entry)+'-'+Math.floor((x0+x1)/2/AREA)+'_'+Math.floor((n0+n1)/2/AREA);
};

const loads=new Map();
async function load(name) {
  const r=await fetch(dataUrl('assets/kecil/'+name+'.bin.gz'));
  if(!r.ok)throw Error('Rumah kecil belum tersedia: '+name);
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function smallOf(entry) {
  const name=smallFile(entry);
  let request=loads.get(name);
  if(!request)request=load(name).catch(error=>{console.warn(error);loads.delete(name);return null;});
  loads.delete(name);loads.set(name,request);
  // Each tile copies its own houses, so only a few files stay for its neighbours.
  if(loads.size>6)loads.delete(loads.keys().next().value);
  return request;
}

// The houses of one tile in the form of its blocks (see dki.js), all of one
// storey, with the roof colour that build_wilayah.py would have given them.
export function smallBlocks(bytes,entry,{x,y}) {
  const end=4+new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true);
  const {tiles}=JSON.parse(new TextDecoder().decode(bytes.subarray(4,end))),total=(bytes.length-end)/7;
  let first=0;
  for(const [id,count] of Object.entries(tiles)){
    if(id!==entry.id){first+=count;continue;}
    const out=new Int16Array(count*6),at=(column,i)=>bytes[end+column*total+first+i];
    const west=(entry.bounds[0]-x)*2,south=(entry.bounds[1]-y)*2;
    for(let i=0,cell=0;i<count;i++){
      cell+=at(0,i)*256+at(1,i);
      const e=west+cell%64*CELL+at(2,i),n=south+(cell>>6)*CELL+at(3,i),j=i*6;
      const code=codeOf(x+e/2,y+n/2),turn=(at(4,i)+.5)/64*Math.PI/2-(code===5?Math.PI:0); // fits 16 bits
      out.set([e,n,at(5,i),at(6,i),Math.round((turn+code*2*Math.PI)*1000),32+(at(2,i)*7+at(3,i))%7],j);
    }
    return out;
  }
  return new Int16Array(0);
}
