import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { prepareNetwork } from '../src/transit.js';
import { siteCatalog } from '../src/models/sites.js';

const file=name=>new URL('../data/'+name+'.bin.gz',import.meta.url);
const read=name=>JSON.parse(gunzipSync(readFileSync(file(name))));
const sites=siteCatalog(prepareNetwork(read('transit'))).sites;
const rows=read('dining');
for(const row of rows){
  const [x,n,,,form]=row;
  const r=[8,5,2][form];
  if(r&&sites.some(s=>{
    const {min,max}=s.bounds;
    if(x<min.x-r||x>max.x+r||-n<min.z-r||-n>max.z+r)return false;
    if(s.plan)return true;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(s.contains(x+i*r,-n+j*r))return true;
  }))row[4]=3;
}
writeFileSync(file('dining'),gzipSync(JSON.stringify(rows),{level:9}));
