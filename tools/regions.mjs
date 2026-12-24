// The region each map file belongs to. Tiles of the first three regions share
// assets/metro. Every later region has a folder and an overview of its own:
// assets/metro-<name>/ and data/metro-<name>.bin.gz.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const first=[
  // The coarse overview of the whole island changes with every region.
  ['data/java.','java'],
  ['assets/metro/metro-bd','bandung'],
  ['assets/metro/metro-cb','cirebon'],['data/metro-cirebon.','cirebon'],
  ['assets/metro/','jabodetabek'],['assets/landmarks/','jabodetabek']
];
export const root=new URL('../',import.meta.url).pathname;

export function prefixes(at=root){
  const later=readdirSync(join(at,'assets')).filter(name=>/^metro-[a-z0-9-]+$/.test(name)).sort();
  return [...later.flatMap(name=>[['assets/'+name+'/',name.slice(6)],['data/'+name+'.',name.slice(6)]]),...first];
}
// Files of the page and data that every region needs are 'umum'.
export const regionOf=(path,table)=>table.find(([prefix])=>path.startsWith(prefix))?.[1]??'umum';

const pages=['index.html','404.html','kunjungan.js','app.js','sw.js','robots.txt','sitemap.xml','v1-canvas.html','THIRD_PARTY_NOTICES.txt'];

const walk=(at,dir)=>readdirSync(join(at,dir),{withFileTypes:true}).flatMap(f=>{
  const path=(dir?dir+'/':'')+f.name;
  return f.isDirectory()?walk(at,path):[path];
}).sort();

// Stays in the repository for the build scripts; the workflow leaves it out.
export const PRIVATE=['data/dki.bin.gz'];

// What the published site holds, as [path, bytes]. A prepared site has no src.
export function siteFiles(at=root){
  const files=existsSync(join(at,'src'))?[...pages,...walk(at,'assets'),...walk(at,'data')].filter(path=>!PRIVATE.includes(path)):walk(at,'');
  return files.map(path=>[path,statSync(join(at,path)).size]);
}

export function summary(files,table){
  const total={bytes:0,files:files.length,regions:{}};
  for(const [path,bytes] of files){
    const row=total.regions[regionOf(path,table)]??={bytes:0,files:0};
    row.bytes+=bytes;row.files++;total.bytes+=bytes;
  }
  return total;
}
