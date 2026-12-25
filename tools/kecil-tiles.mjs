// All map tiles of the overviews, each with the folder that holds it.
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

export function overviews(){
  const root=new URL('../data/',import.meta.url);
  return readdirSync(root).filter(f=>/^metro(-[a-z]+)?\.bin\.gz$/.test(f)).flatMap(f=>{
    const raw=gunzipSync(readFileSync(new URL(f,root))),{tiles}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    // Cirebon has an overview of its own, its tiles lie with the first ones.
    const folder=f==='metro-cirebon.bin.gz'?'metro':f.slice(0,-7);
    return tiles.map(t=>({...t,folder}));
  });
}
