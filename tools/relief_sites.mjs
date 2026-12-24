// What tools/build_relief.py has to know about the map: the ground plans of all
// landmarks (x, z, width, depth, angle, kind) and the lines of all railways as
// x and north pairs, in scene metres.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { siteCatalog } from '../src/models/sites.js';
import { prepareNetwork } from '../src/transit.js';
import { regional } from './all-models.mjs';
const {sites}=siteCatalog({stops:{}});
await regional(sites);
const network=prepareNetwork(JSON.parse(gunzipSync(readFileSync('data/transit.bin.gz'))));
const rails=new Map();
for(const route of network.routes)if(route.mode!=='tj')for(const path of route.paths)
  rails.set(path.points.length+'/'+path.points.slice(0,8),{mode:route.mode,points:Array.from(path.points,v=>Math.round(v*10)/10)});
console.log(JSON.stringify({sites:sites.filter(s=>s.w).map(s=>[s.id,s.x,s.z,s.w,s.d,s.angle??0,s.kind??'']),rails:[...rails.values()]}));
