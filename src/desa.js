import { dataUrl } from './data-base.js';
import { lotIndex } from './infrastructure.js';
import { covered, kotaRegion } from './kota.js';
import { mapBounds } from './viewport.js';
import { drapeObject } from './relief.js';
import { desaCell } from './models/desa.js';

// Mosques, schools, village halls, graves and what else makes a village, from
// tools/build_desa.py. One file per region comes with the first map tile there,
// just as the shops of src/kota.js do.
export const KINDS=['masjid','musala','sekolah','balai','makam','lapangan','ronda','gula','nelayan','pabrik'];
export const WALKS=['sekolah','sawah','pasardesa'];

const loads=new Map();
export function desaOf(entry) {
  const region=kotaRegion(entry);
  if(!region)return Promise.resolve(null);
  let load=loads.get(region);
  if(!load)load=fetch(dataUrl('data/desa-'+region+'.bin.gz')).then(async r=>{
    if(!r.ok)throw Error('Data desa belum tersedia: '+region);
    return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }).catch(error=>{console.warn(error);loads.delete(region);return null;});
  loads.delete(region);loads.set(region,load);
  if(loads.size>3)loads.delete(loads.keys().next().value);
  return load;
}

// Rows [x, north, angle, kind, half width, half depth] in scene metres.
export function desaRows([ox,on,things]) {
  const out=[];
  for(let i=0;i<things.length;i+=6)
    out.push([ox+things[i+1]/10,on+things[i+2]/10,things[i+3]/1000,KINDS[things[i]],things[i+4]/20,things[i+5]/20]);
  return out;
}
export function desaWalks([ox,on,,walks]) {
  const out=[];
  for(let i=0;i<walks.length;i+=5){
    const [k,x,n,u,v]=walks.slice(i,i+5);
    out.push([WALKS[k],ox+x/10,-on-n/10,ox+u/10,-on-v/10]);
  }
  // Both sides of a market share its day.
  const market=out.filter(r=>r[0]==='pasardesa');
  for(let i=0;i<market.length;i+=2){
    const day=marketTurn(market[i][1],market[i][2]);
    for(const r of market.slice(i,i+2))r[0]+=':'+day;
  }
  return out;
}
export function desaTile(data,tile,sites) {
  const packed=data?.tiles[tile.id];
  if(!packed)return null;
  const [x0,n0,x1,n1]=tile.bounds,near=sites.filter(({area,bounds:b})=>area&&b.max.x>x0-90&&b.min.x<x1+90&&b.max.z>-n1-90&&b.min.z<-n0+90);
  const things=desaRows(packed).filter(row=>!covered(row,row.slice(4),near));
  // Racks and boats on a beach leave the trees behind them alone.
  return {things,walks:desaWalks(packed),origin:packed.slice(0,2),
    lots:lotIndex(things.map(([x,n,a,kind,w,d])=>[x,n,a,kind,w,d]))};
}

export function mountDesa(desa,look,view,world,addWalks) {
  if(!desa)return ()=>{};
  const [ox,on]=desa.origin,small=new Set(['ronda','musala','makam','lapangan']);
  const cell=(items,mode)=>{
    const group=desaCell(items.map(([x,n,...more])=>[x-ox,n-on,...more]),mode===2,look);
    group.position.set(ox,0,-on);
    return drapeObject(group);
  };
  const level=(far,near)=>v=>v.height>far[+v.eco]?0:v.height<near[+v.eco]?2:1;
  for(const [rows,far,near] of [[desa.things.filter(r=>!small.has(r[3])),[3000,1300],[700,340]],[desa.things.filter(r=>small.has(r[3])),[1500,800],[620,320]]])
    view.batch(world,rows,([x,n,,,w,d])=>mapBounds([x,n],w>20?40:16,Math.max(w,d)+4),cell,{level:level(far,near)},300);
  return addWalks(desa.walks);
}

// The market days of old: every village market has one of five days, west of
// Cirebon one of seven. Which day a market has is an estimate.
const pasaran=['Legi','Pahing','Pon','Wage','Kliwon'];
const dayOf=now=>Math.floor((now.getTime()+7*3600e3)/864e5);
// 17 August 1945 was a Friday Legi.
export const pasaranOf=(now=new Date())=>pasaran[((dayOf(now)+8903)%5+5)%5];
const turnOf=x=>x<190000?7:5;
export const marketTurn=(x,z)=>turnOf(x)+'-'+Math.abs(Math.round(x)*31+Math.round(z)*17)%turnOf(x);
export function marketDay(turn,now=new Date()) {
  const [days,own]=turn.split('-').map(Number);
  return ((dayOf(now)+8903)%days+days)%days===own;
}
