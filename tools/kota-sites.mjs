// Outlines of all regional landmarks in world metres, for tools/build_kota.py.
// Rows are [id, x, north, x, north, ...]. A landmark in parts has several rows.
import { regionFiles } from './all-models.mjs';
import { outline } from '../src/models/districts.js';

const rows=[];
for(const file of regionFiles)for(const {id,plan=id,parts=[]} of (await import(new URL('../src/models/wilayah/'+file,import.meta.url))).rows)
  for(const key of [plan,...parts]){
    const {paths:[path],x,z,angle}=outline(key),c=Math.cos(angle),s=Math.sin(angle);
    rows.push([id,...path.flatMap(p=>[x+p.x*c+p.y*s,-(z-p.x*s+p.y*c)].map(v=>+v.toFixed(1)))]);
  }
console.log(JSON.stringify(rows));
