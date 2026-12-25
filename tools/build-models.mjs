// Make one file of landmark models for every region in src/models/wilayah/.
//
//   assets/model/<region>.js        the models, loaded near the region
//   src/models/wilayah.json         their names and places, part of app.js
//   src/models/wilayah-shared.js    what the models borrow from app.js
//   assets/model/acara-<name>.js    the events of src/models/acara/, loaded when opened
//   src/models/acara.json           their addresses, part of app.js
//
// The models use three.js and the building kit of the app. A second copy would be
// large and could not share materials, so an import from outside the folder becomes
// a call to the app, which passes exactly the names that some region asks for.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url)),models=join(root,'src/models'),folder=join(models,'wilayah');
const events=join(models,'acara'),index=join(models,'wilayah.json');
const write=(path,text)=>{if(!existsSync(path)||readFileSync(path,'utf8')!==text)writeFileSync(path,text);};

// 'three', or the path of a module as seen from src/models.
const nameOf=(path,from)=>path.startsWith('.')?relative(models,join(dirname(from),path)).replaceAll('\\','/'):path;
const outside=name=>name!=='../arcade/rute.js'&&!/^(wilayah|acara|angkutan)\//.test(name);

export function borrowed(files) {
  const used=new Map();
  for(const file of files){
    const code=readFileSync(file,'utf8').replace(/^\uFEFF/,'');
    for(const [,all,names,path] of code.matchAll(/^import\s+(?:\*\s+as\s+(\w+)|\{([^}]*)\})\s+from\s+'([^']+)'/gm)){
      const name=nameOf(path,file);
      if(!outside(name))continue;
      if(!used.has(name))used.set(name,new Set());
      const list=all?[...code.matchAll(new RegExp('\\b'+all+'\\.(\\w+)','g'))].map(m=>m[1]):names.split(',').map(s=>s.trim().split(/\s+as\s+/)[0]).filter(Boolean);
      for(const one of list)used.get(name).add(one);
    }
  }
  return new Map([...used].sort(([a],[b])=>a<b?-1:1).map(([name,set])=>[name,[...set].sort()]));
}

const sharedCode=used=>{
  const rows=[...used];
  return '// Written by tools/build-models.mjs: what the landmarks of the regions borrow.\n'+
    rows.map(([name,list],i)=>`import { ${list.map(n=>`${n} as ${n}${i}`).join(', ')} } from '${name==='three'?name:'./'+name}';\n`).join('')+
    `\nexport const shared={\n${rows.map(([name,list],i)=>`  '${name}':{${list.map(n=>`${n}:${n}${i}`).join(',')}}`).join(',\n')}\n};\n`;
};

const borrow={name:'borrow',setup(b){
  b.onResolve({filter:/.*/},({path,importer,kind})=>{
    if(kind==='entry-point')return;
    const name=nameOf(path,importer);
    return outside(name)?{path:name,external:true}:undefined;
  });
}};

export async function bundle(file) {
  const {outputFiles:[{text}]}=await build({entryPoints:[file],bundle:true,minify:true,write:false,format:'cjs',target:'es2020',plugins:[borrow]});
  return `export default require=>{const module={exports:{}};${text.trim()}\nreturn module.exports;};\n`;
}

async function main() {
  const files=readdirSync(folder).filter(f=>f.endsWith('.js')).sort().map(f=>join(folder,f)),out=join(root,'assets/model');
  const scenes=readdirSync(events).filter(f=>f.endsWith('.js')).sort();
  const transport=join(models,'angkutan');
  const extra=readdirSync(transport).filter(f=>f.endsWith('.js')).map(f=>join(transport,f));
  const code=await bundle(join(transport,'index.js'));
  write(join(root,'assets/angkutan.js'),code);
  write(join(transport,'url.json'),JSON.stringify('./assets/angkutan.js?v='+createHash('sha256').update(code).digest('hex').slice(0,10))+'\n');
  write(join(models,'wilayah-shared.js'),sharedCode(borrowed([...files,...extra,join(models,'../arcade/rute.js'),...readdirSync(join(folder,'kota')).sort().map(f=>join(folder,'kota',f)),...scenes.map(f=>join(events,f))])));
  if(!existsSync(index))writeFileSync(index,'[]\n');
  mkdirSync(out,{recursive:true});
  // What starts with an underscore is only a part of the others.
  const addresses={},kept=new Set();
  for(const f of scenes.filter(f=>!f.startsWith('_'))){
    const code=await bundle(join(events,f)),name='acara-'+f;
    write(join(out,name),code);
    kept.add(name);
    addresses[f.slice(0,-3)]=`./assets/model/${name}?v=${createHash('sha256').update(code).digest('hex').slice(0,10)}`;
  }
  write(join(models,'acara.json'),JSON.stringify(addresses,null,1)+'\n');
  const {regions}=await import('../src/regions.js');
  const {outline}=await import('../src/models/districts.js'),{planned}=await import('../src/models/bumn/kit.js');
  const table=[];
  for(const file of files){
    const id=file.slice(folder.length+1,-3),code=await bundle(file);
    if(!regions.some(r=>r.id===id))throw Error(`${id} belum ada di src/regions.json`);
    write(join(out,id+'.js'),code);
    const {rows,stationSites={}}=await import(pathToFileURL(file));
    table.push({id,file:`./assets/model/${id}.js?v=${createHash('sha256').update(code).digest('hex').slice(0,10)}`,stops:stationSites,
      landmarks:rows.map(row=>{
        const {id,name,kind,x,z,angle,w,d,h,minY}=planned(row,outline);
        return {group:row.group,id,name,kind,x,z,angle,w,d,h,minY,alias:row.alias,...row.view};
      })});
  }
  // In the order of the list of regions, which is also that of the menu.
  const at=id=>regions.findIndex(r=>r.id===id);
  table.sort((a,b)=>at(a.id)-at(b.id));
  write(index,'[\n'+table.map(({landmarks,...head})=>JSON.stringify(head).slice(0,-1)+',"landmarks":[\n'+landmarks.map(l=>JSON.stringify(l)).join(',\n')+'\n]}').join(',\n')+'\n]\n');
  for(const f of readdirSync(out))if(!kept.has(f)&&!table.some(r=>r.id+'.js'===f))rmSync(join(out,f));
  // New places go to the end of the register, and take part in the daily place
  // from the day after tomorrow, when every visitor has them.
  const {hunt,extras}=await import('../src/landmark-list.js'),{today}=await import('../src/arcade/harian.js');
  const list=join(root,'src/places.json'),known=JSON.parse(readFileSync(list,'utf8')),ids=new Set(known.map(([id])=>id));
  const fresh=[...new Set([...hunt,...extras].map(([id])=>id).concat(table.flatMap(r=>r.landmarks.map(l=>l.id))))].filter(id=>!ids.has(id)).map(id=>[id,today()+2]);
  if(fresh.length)write(list,'[\n'+[...known,...fresh].map(r=>JSON.stringify(r)).join(',\n')+'\n]\n');
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
