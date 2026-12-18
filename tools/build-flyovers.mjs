// Offline only. Use the same JakSim revision as the landmark tiles (see assets/CREDITS.txt).
// Ask the road solver for cross sections before it builds the original renderer's meshes.
import { readFileSync,writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { buildSync } from 'esbuild';

const root=resolve(process.argv[2]||'../jaksim');
const source=readFileSync(resolve(root,'src/world/roads.js'),'utf8');
const marker='/* Ground 2-Way Continuation Welder';
if (!source.includes(marker)) throw Error('Wrong JakSim revision');
const code=source.slice(0,source.indexOf(marker))+'return ROAD_PREP; }}';
const js=buildSync({stdin:{contents:code+"\nexport {initMath} from '../core/math.js';",resolveDir:resolve(root,'src/world')},bundle:true,write:false,format:'esm',platform:'node'}).outputFiles[0].text;
globalThis.window={};
const {initMath,initRoads}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const raw=JSON.parse(gunzipSync(readFileSync(resolve(root,'public/compiled/world.json.gz'))));
const {q:Qd,slab:[SX0,SZ0,SX1,SZ1]}=raw[0];
const REC={b:[],p:[],r:[],l:[],a:[],w:[]},DX={};
for(const r of raw){
  if(r.siteRole==='held'||r.siteRole==='roof-child')continue;
  if(REC[r.k])REC[r.k].push(r);
  else DX[r.k]=r;
}
const ctx={REC,DX,Qd,SX0,SZ0,SX1,SZ1,loaderSet(){},tick0(){},GB:class{},Buckets:class{},
  pts2:a=>Array.from({length:a.length/2},(_,i)=>[a[i*2]*Qd,a[i*2+1]*Qd])};
initMath(ctx);
const ways=await initRoads(ctx);
// Move to the diorama origin. Store east, north, rise above asphalt and the
// vector from the centre to the left parapet, including miters on bends.
const east=(raw[0].o[0]-106.83514670871315)*110672.82753326274;
const north=(raw[0].o[1]+6.181184035345233)*110540;
const round=x=>Math.round(x*100)/100;
const rows=[];
for(const {pl,r,yfn,wfn,nOvr,y0,foot} of ways) {
  if(foot || !['fly','semanggi1961','tol_merak','arch'].includes(r.bk))continue;
  const normals=nOvr||pl.normals();
  const sections=pl.p.map(([x,z],i)=>{
    const s=pl.c[i], w=wfn?wfn(s):r.w;
    const [nx,nz]=normals[i], rise=Math.max(0,yfn(s)-y0);
    // The tile exporter raised the model by 1.17 m. Ease back to road level at grade.
    const h=rise+(y0+1.17-1.2)*Math.min(1,rise/2);
    return [east+x,north-z,h,nx*(w/2+.16),-nz*(w/2+.16)].map(round);
  });
  rows.push({id:r.id,sections,lanes:r.c==='busway'?0:r.ln,twoWay:!r.o});
}

// Keep a continuous stream of cars across way boundaries. At a fork the
// through carriageway keeps its slots, while a slip road gets its own slots.
const key=p=>p.slice(0,2).join();
const links=[];
for(const a of rows)for(const b of rows){
  const p=a.sections.at(-1),q=b.sections[0];
  if(a===b || key(p)!==key(q) || Boolean(a.lanes)!==Boolean(b.lanes))continue;
  links.push({a,b,cost:Math.hypot(p[3]-q[3],p[4]-q[4])});
}
for(const {a,b} of links.sort((a,b)=>a.cost-b.cost)){
  if(!a.next&&!b.prev){a.next=b;b.prev=a;}
}

// Beyond the detailed tile boundary, finish the descent along the road tangent.
function approach(p,dir) {
  const [x,n,h,dx,dn]=p;
  const steps=Math.ceil(h*3), len=Math.hypot(dx,dn);
  return Array.from({length:steps},(_,i)=>{
    const t=(i+1)/steps,d=dir*(i+1)*4/len;
    return [x+dn*d,n-dx*d,h*(1-t*t*(3-2*t)),dx,dn].map(round);
  });
}
const paths=[];
const included=new Set();
for(const first of rows){
  if(first.prev)continue;
  const sections=[];
  let last;
  for(let row=first;row;row=row.next){
    if(included.has(row))throw Error('Circular flyover chain');
    included.add(row);
    if(sections.length)sections.pop();
    sections.push(...row.sections);
    last=row;
  }
  for(const dir of [-1,1]){
    const end=dir<0?sections[0]:sections.at(-1);
    if(!first.lanes || end[2]===0 || rows.some(r=>r!==first&&r!==last&&
      (key(r.sections[0])===key(end)||key(r.sections.at(-1))===key(end))))continue;
    const ramp=approach(end,dir);
    if(dir<0)sections.unshift(...ramp.reverse());
    else sections.push(...ramp);
  }
  const minWidth=Math.min(...sections.map(p=>2*Math.hypot(p[3],p[4])));
  const lanes=first.lanes && (first.twoWay ? 2 : Math.min(first.lanes,Math.max(1,Math.floor(minWidth/2.75))));
  const path={lanes,twoWay:first.twoWay,sections,busOnly:!lanes};
  if(first.id==='w475879142')path.corridor='tj:13';
  paths.push(path);
}
if(included.size!==rows.length)throw Error('Unprocessed flyover segments');
const data=JSON.stringify(paths);
writeFileSync(new URL('../raw/detail-flyovers.json',import.meta.url),data);
console.log(rows.length,'ways,',paths.length,'paths,',data.length,'bytes');
