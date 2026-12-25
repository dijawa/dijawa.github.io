// Toll gates, rest areas, traffic lights, crossings, power lines and carriage
// ranks of the regions beyond Jabodetabek, one file per region in data/, made by
// tools/build_infra_wilayah.py. A file loads when the camera comes close and
// goes when it is far away.
import * as THREE from 'three';
import { mapBounds, Viewport } from './viewport.js';
import { powerGrid } from './models/utilities.js';
import { roadside } from './models/roadside.js';
import { parkingActivity } from './parking.js';
import { elevation, samplePath } from './transit.js';
import { dataUrl } from './data-base.js';
import list from './infra-regions.json' with { type: 'json' };

export { list as infraRegions };
// Known from the start: no tree or house of the map may stand there.
export const restLots=list.flatMap(r=>r.rest.map(row=>[...row,'rest']));

const sum=(values,scale)=>{let at=0;return values.map(v=>(at+=v)/scale);};
// Columns of whole numbers back to the rows of loadInfrastructure().
export function unpackInfra(data) {
  if(data.version!==1)throw Error('Versi data infrastruktur tidak didukung');
  const table=([x,n,a,...more],...scales)=>{
    const east=sum(x,10),north=sum(n,10);
    return east.map((e,i)=>[e,north[i],a[i]/1000,...more.map((c,k)=>c[i]/scales[k])]);
  };
  const [x,n,counts,dx,dn,angles,widths,flow]=data.signals,east=sum(x,10),north=sum(n,10);
  let k=0;
  const signals=east.map((e,i)=>[e,north[i],Array.from({length:counts[i]},()=>
    [e+dx[k]/10,north[i]+dn[k]/10,angles[k]/1000,widths[k]/10,flow[k++]])]);
  const [high,sizes,px,pn]=data.power,u=sum(px,1),v=sum(pn,1),power=[];
  let at=0;
  sizes.forEach((size,i)=>{
    for(let j=1;j<size;j++)power.push([u[at+j-1],v[at+j-1],u[at+j],v[at+j],high[i]]);
    at+=size;
  });
  return {toll:table(data.toll,1,100),signals,power,
    cross:table(data.cross,10,10,1),ranks:table(data.ranks,1)};
}

async function load(id,signal) {
  const response=await fetch(dataUrl('data/infra-'+id+'.bin.gz'),{signal});
  if(!response.ok)throw Error('Gagal memuat infrastruktur '+id);
  return unpackInfra(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json());
}

// Which railways pass each crossing, and how far along: [path, metres]. Looked
// up in the network of the app, so a new timetable closes the barriers as well.
export function findServices(rows,network) {
  const cells=new Map(),key=(x,n)=>Math.floor(x/128)*8192+Math.floor(n/128),found=rows.map(()=>[]);
  let west=Infinity,south=Infinity,east=-Infinity,north=-Infinity;
  rows.forEach(([x,n],i)=>{
    west=Math.min(west,x-9);east=Math.max(east,x+9);south=Math.min(south,n-9);north=Math.max(north,n+9);
    for(const k of new Set([[-9,-9],[-9,9],[9,-9],[9,9]].map(([a,b])=>key(x+a,n+b))))
      if(cells.has(k))cells.get(k).push(i);else cells.set(k,[i]);
  });
  const seen=new Set(),p={};
  for(const route of network.routes)if(route.mode==='kai'||route.mode==='krl')for(const path of route.paths){
    const {points,dist}=path,near=new Map();
    for(let i=2;i<points.length;i+=2){
      const x=points[i-2],n=points[i-1],u=points[i],v=points[i+1];
      if(Math.max(x,u)<west||Math.min(x,u)>east||Math.max(n,v)<south||Math.min(n,v)>north)continue;
      seen.clear();
      const length=Math.hypot(u-x,v-n)||1,steps=Math.ceil(length/64);
      for(let s=0;s<=steps;s++)for(const k of cells.get(key(x+(u-x)*s/steps,n+(v-n)*s/steps))??[])seen.add(k);
      for(const k of seen){
        const [a,b]=rows[k],t=Math.min(1,Math.max(0,((a-x)*(u-x)+(b-n)*(v-n))/length**2));
        const off=Math.hypot(x+(u-x)*t-a,n+(v-n)*t-b);
        if(off<8&&!(near.get(k)?.[0]<=off))near.set(k,[off,dist[i/2-1]+length*t]);
      }
    }
    for(const [k,[,at]] of near){
      samplePath(path,at,p);
      if(elevation(route,p.x,p.n)<2)found[k].push([path,at]);
    }
  }
  return found;
}

// True where a landmark stands. Its model decides how much room it takes, so
// until that is there nothing shows inside its rectangle.
export function standsOn(sites,[west,south,east,north]) {
  const near=sites.filter(({bounds:b,w})=>w&&b.max.x>west&&b.min.x<east&&-b.min.z>south&&-b.max.z<north);
  const cells=new Map();
  for(const s of near)for(let i=Math.floor(s.bounds.min.x/256);i<=Math.floor(s.bounds.max.x/256);i++)
    for(let j=Math.floor(-s.bounds.max.z/256);j<=Math.floor(-s.bounds.min.z/256);j++){
      const k=i*8192+j;
      if(cells.has(k))cells.get(k).push(s);else cells.set(k,[s]);
    }
  return (x,n,margin=1)=>{
    for(const s of cells.get(Math.floor(x/256)*8192+Math.floor(n/256))??[]){
      if(s.area&&!s.mask){
        const c=Math.cos(s.angle),q=Math.sin(s.angle),dx=x-s.x,dz=-n-s.z;
        if(Math.abs(dx*c-dz*q)<s.w+margin&&Math.abs(dx*q+dz*c)<s.d+margin)return true;
      }else if(s.contains(x,-n,margin))return true;
    }
    return false;
  };
}
// The points of an object that must stay clear of a landmark.
const footing={
  tower:([x,n])=>[[x,n]],
  signal:([x,n,a,w])=>[[x+Math.sin(a)*(w/2+.4),n-Math.cos(a)*(w/2+.4)]],
  cross:([x,n,a,w,off])=>[-1,1].map(s=>[x-off*s*Math.cos(a)-s*(w/2+.4)*Math.sin(a),n-off*s*Math.sin(a)+s*(w/2+.4)*Math.cos(a)]),
  toll:([x,n,a,count,pitch])=>[-1,0,1].map(s=>[x-Math.sin(a)*s*count*pitch/2,n+Math.cos(a)*s*count*pitch/2]),
  lots:([x,n,a])=>[-30,-10,10,30].flatMap(u=>[-19,0,19].map(v=>[x+u*Math.cos(a)-v*Math.sin(a),n+u*Math.sin(a)+v*Math.cos(a)])),
  ranks:([x,n,a])=>[-9,-3,3,9].map(u=>[x+u*Math.cos(a),n+u*Math.sin(a)])
};

// Carriages waiting for passengers along a kerb: what, and where in the row.
const rows=[
  [['dokar',7,0],['dokar',1.4,1],['becak',-3.6,0],['becak',-6.9,2]],
  [['andong',7.2,0],['andong',1.2,1],['becakJogja',-3.8,0],['becakJogja',-6.8,1],['becakJogja',-9.7,3]]
];
const paints={andong:['#147051','#892823','#294784'],becak:['#159274','#258acb','#f5bc20'],
  dokar:['#8a2f24','#1f6a54','#2b4b86','#c88a22'],becakJogja:['#1f7fc4','#d8392c','#1d9a63','#f2b61c']};
export function rankPose([x,n,a,court],k) {
  const [type,u,tint]=rows[court][k];
  return {type,x:x+u*Math.cos(a),z:-n-u*Math.sin(a),tint};
}
function carriageRanks(ranks,hidden) {
  const matrix=new THREE.Matrix4(),colors={};
  for(const [type,list] of Object.entries(paints))colors[type]=list.map(c=>new THREE.Color(c));
  return (actors,view,time,level,target,fleet,hour)=>{
    if(view.height>520||hour<5||hour>=22)return;
    for(const row of ranks){
      const [x,n,a,court]=row;
      if(!view.visible(x,2,-n,14,false)||hidden('ranks',row))continue;
      const seed=Math.abs(Math.round(x+n));
      for(let k=0;k<rows[court].length;k++){
        // In the evening only some of them still wait.
        if(hour>=18&&(seed+k)%3===0)continue;
        const p=rankPose(row,k),tints=colors[p.type];
        fleet.draw({type:p.type,color:tints[(p.tint+seed)%tints.length],i:0,travel:(seed+k)%7*.3},
          matrix.makeRotationY(a).setPosition(p.x,.42,p.z));
      }
    }
  };
}

const gap=([west,south,east,north],{x,z})=>Math.hypot(Math.max(west-x,0,x-east),Math.max(south+z,0,-z-north));
// Everything here shows from below 2600 metres.
export const reach=size=>size>9000 ? 0 : 3500+size*1.2;

export function mountRegion(data,{world,network,sites,controls,box}) {
  const layers=new Viewport(),stands=standsOn(sites,box);
  const hidden=(kind,row)=>footing[kind](row).some(([x,n])=>stands(x,n));
  const services=findServices(data.cross,network);
  // A crossing without any train would only be in the way.
  const cross=data.cross.map((row,i)=>[...row,services[i]]).filter(row=>row[6].length);
  for(const row of cross)for(const [path] of row[6])(path.crossings??=[]).push({x:row[0],n:row[1],radius:row[4]+5,region:data});
  const undo=[controls.addRegion({...data,cross},layers,hidden),
    controls.activity.addJunctions(data.signals.filter(([x,n])=>!stands(x,n)))];
  powerGrid(world,layers,data.power,hidden);
  for(const row of data.lots)layers.add(world,mapBounds(row.slice(0,2),15,42),mode=>roadside([{kind:'lots',row}],mode===2),
    {level:v=>v.height>(v.eco?920:2600)||hidden('lots',row)?0:v.height<(v.eco?330:620)?2:1});
  const {extras}=controls.activity,parking=parkingActivity(data.lots),ranks=carriageRanks(data.ranks,hidden);
  extras.add(parking).add(ranks);
  return {layers,close(){
    layers.clear();
    for(const f of undo)f();
    extras.delete(parking);extras.delete(ranks);
    for(const row of cross)for(const [path] of row[6])path.crossings=path.crossings.filter(c=>c.region!==data);
  }};
}

export function streamInfra(context,read=load,index=list) {
  const slots=index.map(r=>({id:r.id,box:r.bounds,lots:r.rest.map(row=>[...row,'rest'])}));
  function update(view,target,changed,due=Infinity,ahead,now=performance.now()) {
    let dirty=false;
    const near=reach(view.height);
    for(const slot of slots){
      const distance=Math.min(gap(slot.box,target),ahead?gap(slot.box,ahead):Infinity);
      if(slot.open||slot.request){
        // Zooming out for a moment keeps the region.
        if(distance>Math.max(16000,near*1.6)||view.height>60000){
          slot.request?.abort();
          slot.request=null;
          if(slot.open){slot.open.close();slot.open=null;dirty=true;}
        }
      }else if(distance<near&&!(slot.retry>now)){
        const request=slot.request=new AbortController();
        read(slot.id,request.signal).then(data=>{
          if(request.signal.aborted)return;
          slot.open=mountRegion({...data,lots:slot.lots},{...context,box:slot.box});
          slot.fresh=true;
        }).catch(error=>{
          if(request.signal.aborted)return;
          console.warn('Infrastruktur belum tersedia',slot.id,error);
          slot.retry=performance.now()+15000;
        }).finally(()=>{if(slot.request===request)slot.request=null;});
      }
      const layers=slot.open?.layers;
      if(layers&&(changed||slot.fresh||layers.waiting)&&layers.update(view,due))dirty=true;
      slot.fresh=false;
    }
    return dirty;
  }
  update.busy=()=>slots.some(s=>s.request||s.fresh||s.open?.layers.waiting);
  return update;
}
