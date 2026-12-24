// Give every build of app.js its own address in index.html, so a browser never
// pairs a new page with an app.js from its cache. sw.js gets the same address
// and one version per region, so its copies of a region only go when the files
// of that region change. The address of the map files comes from data-base.js.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DATA_BASE } from '../src/data-base.js';
import { writeMenu } from '../src/regions.js';
import { prefixes, regionOf, siteFiles } from './regions.mjs';

const root=new URL('../',import.meta.url);
const fromDisk=name=>readFileSync(new URL(name,root));
const digest=parts=>{
  const hash=createHash('sha256');
  for(const part of parts)hash.update(part);
  return hash.digest('hex').slice(0,10);
};
const stamped=/^const VERSION=.*\n.*\n.*$/m;

export function stamps({read=fromDisk,base=DATA_BASE}={}){
  const app='./app.js?v='+digest([read('app.js')]);
  const html=writeMenu(read('index.html').toString()).replace(/\.\/app\.js(\?v=\w+)?(?=["'])/g,app)
    .replace(/(<link rel="preload" href=")[^"]*(?=data\/)/g,(_,tag)=>tag+base);
  const table=prefixes(),parts={umum:[]};
  for(const [path] of siteFiles())if(/^(data|assets)\/.*\.(gz|webp|json|js)$/.test(path))(parts[regionOf(path,table)]??=[]).push(path,read(path));
  const maps=Object.fromEntries(Object.entries(parts).map(([name,list])=>[name,digest(list)]));
  const version=digest([html,read('assets/icons/site.webmanifest'),read('assets/icons/favicon.svg'),read('assets/icons/icon-192.png'),read('sw.js').toString().replace(stamped,'')]);
  return {app,html,maps,lines:`const VERSION='${version}',APP='${app}';\nconst MAPS=${JSON.stringify(maps)},PREFIXES=${JSON.stringify(table)};\nconst DATA=${JSON.stringify(base)};`};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const page=fromDisk('index.html').toString(),worker=fromDisk('sw.js').toString(),{app,html,lines}=stamps();
  if(html.split(app).length!==3)throw Error('Alamat app.js di index.html tidak sesuai');
  if(!stamped.test(worker))throw Error('Baris versi di sw.js tidak ditemukan');
  if(html!==page)writeFileSync(new URL('index.html',root),html);
  const output=worker.replace(stamped,()=>lines);
  if(output!==worker)writeFileSync(new URL('sw.js',root),output);
}
