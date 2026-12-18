import * as THREE from 'three';
import { mapBounds } from './viewport.js';
import { powerGrid } from './models/utilities.js';
import { roadside, crossingModel, tollModel, signalModel } from './models/roadside.js';

export async function loadInfrastructure(){
  const response=await fetch('data/infrastructure.bin.gz');
  if(!response.ok)throw Error('Gagal memuat infrastruktur');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}

// Distances use the same centre-of-consist convention as transit.update.
// Evaluating at the clock position also handles seeking, midnight and reverse runs.
export function gateOpening(refs,running){
  let open=1;
  for(const [path,at] of refs)for(const train of running){
    if(train.path!==path)continue;
    const delta=(at-train.distance)*train.dir;
    const clearance=train.cars.length*train.spacing/2+15;
    const progress=delta>=0 ? (delta-clearance-85)/90 : (-delta-clearance)/45;
    open=Math.min(open,Math.max(0,progress));
  }
  return open;
}

const cell=(x,n)=>Math.floor(x/64)*10000+Math.floor(n/64);
function index(grid,item,r){
  for(let i=Math.floor((item.x-r)/64);i<=Math.floor((item.x+r)/64);i++)
    for(let j=Math.floor((item.n-r)/64);j<=Math.floor((item.n+r)/64);j++){
      const key=i*10000+j;
      if(!grid.has(key))grid.set(key,[]);
      grid.get(key).push(item);
    }
}

// Reserve small shop and forecourt footprints without adding thousands of
// sites to the landmark search menu or scanning every shop for every building.
export function lotIndex(rows){
  const grid=new Map();
  for(const [x,n,a,type] of rows){
    const [w,d]=type==='rest'?[33,21]:type==='fuel'?[13,10]:[7,6];
    index(grid,{x,n,w,d,c:Math.cos(a),s:Math.sin(a)},w+d);
  }
  return (x,n)=>grid.get(cell(x,n))?.some(p=>{
    const u=x-p.x,v=n-p.n;
    return Math.abs(u*p.c+v*p.s)<p.w && Math.abs(u*p.s-v*p.c)<p.d;
  })??false;
}

export function infrastructure(data,world,view,network,jumps){
  powerGrid(world,view,data.power);
  const fixed=[];
  for(const kind of ['lots','sign','jpo'])for(const row of data[kind])fixed.push({kind,row});
  view.batch(world,fixed,({row:[x,n]})=>mapBounds([x,n],15,42),
    (items,mode)=>roadside(items,mode===2),
    {level:v=>v.height>(v.eco?920:2600)?0:v.height<(v.eco?360:950)?2:1},680);

  const grid=new Map(),active=new Set();
  function add(kind,row,build,params={}){
    const [x,n,a]=row;
    const item={kind,x,n,c:Math.cos(a),s:Math.sin(a),...params};
    index(grid,item,36);
    view.add(world,mapBounds([x,n],10,24),()=>{
      const model=build(...row);
      item.model=model;
      active.add(item);
      model.group.addEventListener('removed',()=>{
        active.delete(item);
        item.model=null;
        item.stopped=false;
      });
      return model.group;
    },{level:v=>v.height<(v.eco?530:1250)?1:0});
  }
  for(const row of data.cross){
    const [,,,width,offset,refs]=row;
    const paths=refs.map(([id,i,d])=>[network.routes.find(r=>r.id===id).paths[i],d]);
    for(const [path] of paths)(path.crossings??=[]).push({x:row[0],n:row[1],radius:offset+5});
    add('cross',row,crossingModel,{width,offset,paths});
  }
  for(const row of data.toll){
    const [,,,count,pitch]=row;
    add('toll',row,tollModel,{width:count*pitch,pitch,open:new Float32Array(count),seen:new Float32Array(count)});
  }
  for(const [x,n,arms] of data.signals)for(const row of arms){
    const phase=Math.abs(Math.cos(row[2]-arms[0][2]))<.7?28:0;
    add('signal',row,signalModel,{width:row[3],phase:phase+Math.floor(Math.abs(x+n))%56});
  }

  function jump(id,name,rows,x,n,height,angle=0){
    const nearest=rows.reduce((a,b)=>Math.hypot(a[0]-x,a[1]-n)<Math.hypot(b[0]-x,b[1]-n)?a:b);
    const [u,v,a]=nearest;
    jumps.set(id,{name,group:'Infrastruktur',view:[u,-v,height,a*180/Math.PI+angle,31,4]});
  }
  jump('gateRail','Perlintasan KRL',data.cross,-11200,-11500,66,42);
  jump('gateTol','Gerbang tol',data.toll.filter(r=>r[3]===3),-11500,-11000,73,-56);
  jump('jpo','Jembatan penyeberangan',data.jpo,-14200,-10300,65,43);
  jump('apill','Simpang dan lampu lalu lintas',data.signals.filter(r=>r[2].length>=4).map(([x,n])=>[x,n,0]),-2200,-23000,90,41);
  jump('restArea','Rest area',data.lots.filter(r=>r[3]==='rest'),1600,-40500,96,18);
  jump('spbu','SPBU',data.lots.filter(r=>r[3]==='fuel'),18000,-6800,58,18);
  jump('miniShop','Minimarket',data.lots.filter(r=>r[3]==='convenience'),-2100,-23800,43,19);
  jump('sutet','Menara SUTET',data.power.filter(r=>r[4]).map(([x,n])=>[x,n,0]),18000,-7200,174,33);

  function begin(seconds,running){
    for(const p of active){
      const {lamps,arms}=p.model;
      if(p.kind==='cross'){
        const open=gateOpening(p.paths,running);
        p.stopped=open<1;
        for(const set of arms)set(open);
        lamps.forEach((lamp,i)=>lamp.visible=p.stopped && (i+Math.floor(seconds*2))%2===0);
      }else if(p.kind==='signal'){
        const t=(seconds+p.phase)%56;
        const color=t<23?2:t<26?1:0;
        p.stopped=color===0;
        lamps.forEach((lamp,i)=>lamp.visible=i===color);
      }
    }
  }

  // Return a stop only for an approaching lane. A second road underneath a
  // flyover, or a side road perpendicular to the barrier, must remain free.
  function vehicle(x,n,dx,dn,y){
    if(y>2 || y<.75)return;
    const controls=grid.get(cell(x,n));
    if(!controls)return;
    for(const p of controls){
      if(!p.model)continue;
      const dir=dx*p.c+dn*p.s;
      if(Math.abs(dir)<.81)continue;
      const lateral=(x-p.x)*p.s-(n-p.n)*p.c;
      if(Math.abs(lateral)>p.width/2+.4)continue;
      const along=(x-p.x)*p.c+(n-p.n)*p.s;
      if(p.kind==='toll'){
        if(Math.abs(along)<20){
          const lane=THREE.MathUtils.clamp(Math.floor((lateral+p.width/2)/p.pitch),0,p.open.length-1);
          p.seen[lane]=.7;
          if(Math.abs(along)<6)p.open[lane]=1;
        }
      }else if(p.stopped){
        if(p.kind==='signal' && dir>0)continue;
        const distance=p.kind==='cross'?-along*Math.sign(dir)-p.offset:along-.55;
        if(distance>=3 && distance<5.2)return p;
        if(p.kind==='cross' && distance<3 && distance>-2*p.offset-3)return false;
      }
    }
  }
  function end(dt){
    for(const p of active)if(p.kind==='toll')p.model.arms.forEach((set,i)=>{
      p.open[i]=THREE.MathUtils.clamp(p.open[i]+dt*(p.seen[i]>0?3:-1.7),0,1);
      p.seen[i]=Math.max(0,p.seen[i]-dt);
      set(p.open[i]);
    });
  }
  return {begin,vehicle,end};
}

