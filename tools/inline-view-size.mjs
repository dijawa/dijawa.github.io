// Put src/view-size.js inline in index.html, to undo the browser zoom before
// the first paint.
import { buildSync } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';

const file=new URL('../index.html',import.meta.url),html=readFileSync(file,'utf8');
const newline=html.includes('\r\n')?'\r\n':'\n';
const code=buildSync({entryPoints:[fileURLToPath(new URL('../src/view-size.js',import.meta.url))],
  bundle:true,minify:true,write:false,format:'iife',target:'es2020'}).outputFiles[0].text.trim();
const start='<!-- view-size:start -->',end='<!-- view-size:end -->',from=html.indexOf(start),to=html.indexOf(end);
if(from<0||to<from)throw Error('Penanda view-size tidak ditemukan');
const output=html.slice(0,from+start.length)+newline+'<script>'+code+'</script>'+newline+html.slice(to);
if(output!==html)writeFileSync(file,output);
