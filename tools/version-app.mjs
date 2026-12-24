// Give every build of app.js its own address in index.html, so a browser never
// pairs a new page with an app.js from its cache. sw.js gets the same address
// and drops its copies when the page or the map files change.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PRIVATE } from './regions.mjs';

const root=new URL('../',import.meta.url);
const read=name=>readFileSync(new URL(name,root));
const digest=parts=>{
  const hash=createHash('sha256');
  for(const part of parts)hash.update(part);
  return hash.digest('hex').slice(0,10);
};
const blank=text=>text.replace(/^const VERSION=.*$/m,'');

export function stamps(){
  const app='./app.js?v='+digest([read('app.js')]);
  const html=read('index.html').toString().replace(/\.\/app\.js(\?v=\w+)?(?=["'])/g,app);
  const files=['data','assets'].flatMap(dir=>readdirSync(new URL(dir+'/',root),{recursive:true,withFileTypes:true})
    .filter(f=>f.isFile()&&/\.(gz|webp|json)$/.test(f.name))
    .map(f=>(f.parentPath??f.path).replaceAll('\\','/').replace(/\/$/,'')+'/'+f.name)
    .map(f=>f.slice(fileURLToPath(root).replaceAll('\\','/').length)))
    .filter(f=>!PRIVATE.includes(f)).sort();
  const data=digest(files.flatMap(f=>[f,read(f)]));
  const version=digest([html,read('assets/icons/site.webmanifest'),read('assets/icons/favicon.svg'),read('assets/icons/icon-192.png'),blank(read('sw.js').toString())]);
  return {app,html,line:`const VERSION='${version}',DATA='${data}',APP='${app}';`};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const page=read('index.html').toString(),worker=read('sw.js').toString(),{app,html,line}=stamps();
  if(html.split(app).length!==3)throw Error('Alamat app.js di index.html tidak sesuai');
  if(!/^const VERSION=.*$/m.test(worker))throw Error('Baris versi di sw.js tidak ditemukan');
  if(html!==page)writeFileSync(new URL('index.html',root),html);
  const output=worker.replace(/^const VERSION=.*$/m,()=>line);
  if(output!==worker)writeFileSync(new URL('sw.js',root),output);
}
