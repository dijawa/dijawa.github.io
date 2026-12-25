// The region each map file belongs to. Tiles of the first three regions share
// assets/metro. Every later region has a folder and an overview of its own:
// assets/metro-<name>/ and data/metro-<name>.bin.gz.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { regions } from '../src/regions.js';

export const root=fileURLToPath(new URL('../',import.meta.url));
const first=[
  ['assets/model/acara-','acara'],
  // The coarse overview of the whole island changes with every region.
  ['data/java.','java'],
  ...regions.filter(r=>r.tiles).flatMap(r=>[['assets/metro/metro-'+r.tiles,r.id],
    ...r.overview==='metro' ? [] : [['data/'+r.overview+'.',r.id]]]),
  // Traffic lights, crossings and power lines, see build_infra_wilayah.py.
  ...regions.map(r=>['data/infra-'+r.id+'.',r.id]),
  // Landmark models, see build-models.mjs.
  ...regions.map(r=>['assets/model/'+r.id+'.',r.id]).filter(([path])=>existsSync(join(root,path+'js'))),
  // Shops and restaurants, see build_kota.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['data/kota-'+id+'.',id]).filter(([path])=>existsSync(join(root,path+'bin.gz'))),
  // Village mosques, schools and mills, see build_desa.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['data/desa-'+id+'.',id]).filter(([path])=>existsSync(join(root,path+'bin.gz'))),
  // Small houses of the countryside, see build_kecil.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['assets/kecil/'+id+'-',id]),
  ['assets/metro/','jabodetabek'],['assets/landmarks/','jabodetabek']
];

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

// GitHub shows and checks out large folders slowly, so a folder has a limit.
// assets/metro is older than this rule and keeps its tiles, but takes no more.
export const MOST=3000,FROZEN={'assets/metro':5023};

export function crowded(files){
  const count={};
  for(const [path] of files){const dir=path.slice(0,Math.max(0,path.lastIndexOf('/')));count[dir]=(count[dir]??0)+1;}
  return Object.entries(count).filter(([dir,n])=>n>(FROZEN[dir]??MOST)).map(([dir,n])=>`${dir}: ${n} berkas, paling banyak ${FROZEN[dir]??MOST}`);
}

export function summary(files,table){
  const total={bytes:0,files:files.length,regions:{}};
  for(const [path,bytes] of files){
    const row=total.regions[regionOf(path,table)]??={bytes:0,files:0};
    row.bytes+=bytes;row.files++;total.bytes+=bytes;
  }
  return total;
}
