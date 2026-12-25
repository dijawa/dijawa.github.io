import { build } from 'esbuild';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const dir='assets/modules';
const {metafile,outputFiles}=await build({entryPoints:{app:'src/main.js'},bundle:true,minify:true,write:false,
  splitting:true,format:'esm',target:'es2020',outdir:'.',chunkNames:dir+'/[name]-[hash]',metafile:true});
mkdirSync(dir,{recursive:true});
// Three.js embeds multiline GLSL strings in the shared module.
for(const file of outputFiles){
  const text=file.text.replace(/[ \t]+\n/g,'\n').replace(/^ +(?=\t)/gm,'');
  writeFileSync(file.path,text);
}
for(const name of readdirSync(dir)){
  const path=dir+'/'+name;
  if(/^[\w-]+-[A-Z0-9]{8}\.js$/.test(name)&&!metafile.outputs[path])rmSync(path);
}
