// Put two scripts inline in index.html: src/view-size.js undoes the browser zoom
// before the first paint, src/peta-awal.js draws the map while app.js loads.
import { buildSync } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';

const file=new URL('../index.html',import.meta.url),html=readFileSync(file,'utf8');
const newline=html.includes('\r\n')?'\r\n':'\n';
let output=html;
for(const [name,tag,options] of [['view-size','<script>',{}],['peta-awal','<script id="petaAwalKode">',{globalName:'PetaAwal'}]]){
  const code=buildSync({entryPoints:[fileURLToPath(new URL('../src/'+name+'.js',import.meta.url))],
    bundle:true,minify:true,write:false,format:'iife',target:'es2020',...options}).outputFiles[0].text.trim();
  const start='<!-- '+name+':start -->',end='<!-- '+name+':end -->',from=output.indexOf(start),to=output.indexOf(end);
  if(from<0||to<from)throw Error('Penanda '+name+' tidak ditemukan');
  output=output.slice(0,from+start.length)+newline+tag+code+'</script>'+newline+output.slice(to);
}
if(output!==html)writeFileSync(file,output);
