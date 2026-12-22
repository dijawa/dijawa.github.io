// Give every build of app.js its own address in index.html, so a browser never
// pairs a new page with an app.js from its cache.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const root=new URL('../',import.meta.url),page=new URL('index.html',root);
const version=createHash('sha256').update(readFileSync(new URL('app.js',root))).digest('hex').slice(0,10);
const html=readFileSync(page,'utf8');
let found=0;
const output=html.replace(/\.\/app\.js(\?v=\w+)?(?=["'])/g,()=>{found++;return './app.js?v='+version;});
if(found!==2) throw Error('Alamat app.js di index.html tidak sesuai');
if(output!==html) writeFileSync(page,output);
