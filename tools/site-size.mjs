// Guard the size of the published site. GitHub Pages allows 1 GB.
//     node tools/site-size.mjs _site
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prefixes, root, siteFiles, summary } from './regions.mjs';

export const WARN=700e6,LIMIT=900e6;

export function verdict(bytes){
  const size=Math.round(bytes/1e6)+' MB';
  if(bytes>=LIMIT)return {ok:false,text:`::error::Situs ${size}, melewati batas ${LIMIT/1e6} MB. Kurangi data sebelum rilis.`};
  if(bytes>=WARN)return {ok:true,text:`::warning::Situs ${size}, mendekati batas ${LIMIT/1e6} MB. Pindahkan sebagian data ke tempat lain.`};
  return {ok:true,text:`Situs ${size}, masih di bawah ${WARN/1e6} MB.`};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const at=resolve(process.argv[2]??root),{bytes,regions}=summary(siteFiles(at),prefixes(at)),{ok,text}=verdict(bytes);
  for(const [name,r] of Object.entries(regions))console.log(`${name}: ${Math.round(r.bytes/1e6)} MB, ${r.files} berkas`);
  console.log(text);
  if(!ok)process.exitCode=1;
}
