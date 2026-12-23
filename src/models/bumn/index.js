import { footprints } from '../district-plans.js';
import { grow, placed, vec, within, worldRing } from './kit.js';
import * as pln from './pln.js';
import * as energi from './energi.js';
import * as keuangan from './keuangan.js';
import * as karya from './karya.js';
import * as industri from './industri.js';

// Offices of state-owned companies. Each file lists `offices` and the mapped
// `plans` they stand on, in the format of district-plans.js.
export const bumnGroups={pln:'Kantor BUMN · PLN',energi:'Kantor BUMN · Pertamina dan PGN',keuangan:'Kantor BUMN · Bank dan asuransi',
  karya:'Kantor BUMN · Karya, transportasi, telekomunikasi',industri:'Kantor BUMN · Industri, tambang, pangan'};
const files={pln,energi,keuangan,karya,industri};
export const offices=Object.entries(files).flatMap(([file,{offices}])=>offices.map(o=>({...o,group:bumnGroups[file]})));
for(const {plans} of Object.values(files))Object.assign(footprints,plans);

// World outlines whose old buildings leave the detailed Jakarta tiles.
function outlines({id,plan=id,parts=[],clear=[],margin=1.5}){
  return [...[plan,...parts].map(key=>grow(vec(worldRing(key)),margin).map(p=>[p.x,p.y])),...clear];
}
const span=(path,axis)=>[Math.min(...path.map(p=>p[axis])),Math.max(...path.map(p=>p[axis]))];
export const replaced=offices.flatMap(o=>outlines(o).map(ring=>{
  const [x0,x1]=span(ring,0),[z0,z1]=span(ring,1),path=vec(ring),trim=grow(path,3.5);
  return {x:(x0+x1)/2,z:(z0+z1)/2,reach:Math.max(x1-x0,z1-z0)/2,inside:(x,z)=>x>x0&&x<x1&&z>z0&&z<z1&&within(path,x,z),
    trim:(x,z)=>x>x0-4&&x<x1+4&&z>z0-4&&z<z1+4&&within(trim,x,z)};
}));

// An office row: id, name, h (highest point), draw(k,plan,office) and optionally
// plan (key in `plans`), parts (keys of more buildings on the same grounds, given
// to draw as plan.parts), pad (room around the plan for yard and canopies), view
// {zoom,bearing,pitch}, alias (other map names for it), clear (world outlines of
// more old buildings to remove from the detailed tiles), keep (a test in local
// metres for generic map buildings that must go although no part covers them).
export function bumnSites({site,outline}){
  for(const o of offices){
    const {id,plan=id,name,group,parts=[],h,draw,pad=14,extra=8,view={},alias,keep}=o,p=outline(plan);
    p.path=p.paths[0];
    p.parts=Object.fromEntries(parts.map(key=>[key,placed(key,plan)]));
    const all=[p.path,...Object.values(p.parts)],reach=axis=>Math.max(...all.flat().map(v=>Math.abs(v[axis])))+pad;
    site(group,id,name,'office',p.x,p.z,p.angle,reach('x'),reach('y'),h+extra,k=>draw(k,p,o),{core:true,scaled:true,alias,
      mask:(u,v)=>p.mask(u,v)||Math.hypot(u,v)<.5||all.some(path=>within(path,u,v))||!!keep?.(u,v),...view});
  }
}
