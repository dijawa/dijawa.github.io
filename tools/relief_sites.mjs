// Ground plans of all landmarks for tools/build_relief.py, which levels the
// ground below them: x, z, width, depth and angle in scene metres.
import { siteCatalog } from '../src/models/sites.js';
import { regional } from './all-models.mjs';
const {sites}=siteCatalog({stops:{}});
await regional(sites);
console.log(JSON.stringify(sites.filter(s=>s.w).map(s=>[s.id,s.x,s.z,s.w,s.d,s.angle??0])));
