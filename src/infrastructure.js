import * as THREE from 'three';
import { mapBounds } from './viewport.js';
import { powerGrid } from './models/utilities.js';
import { roadside, crossingModel, tollModel, signalModel } from './models/roadside.js';
import { collections, lifeModel } from './models/street-life.js';
import { destination } from './models/destinations.js';
import { diningCell, plots } from './models/dining.js';
import { fuelCell, fuelLots, stationName } from './models/fuel.js';
import { streetActivity } from './street-activity.js';
import { signalPhase } from './junctions.js';
import { powered } from './outage.js';
import { dataUrl } from './data-base.js';

export async function loadInfrastructure(){
  const [data,dining,fuel]=await Promise.all(['infrastructure','dining','fuel'].map(async name=>{
    const response=await fetch(dataUrl('data/'+name+'.bin.gz'));
    if(!response.ok)throw Error('Gagal memuat infrastruktur');
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }));
  return {...data,dining,fuel};
}

// Kerbside signs and labels inside malls leave the mapped buildings in place.
export function diningLots(rows){
  return rows.filter(r=>r[4]<2).map(([x,n,a,key,form])=>[x,n,a,key,...plots[form]]);
}

// Name restaurants on the map only once their storefronts can be recognised.
export function diningPlaces(rows){
  return rows.map(([x,n,,,form,name])=>[name,x,-n,'food',4,form===2?6:9]);
}

// Petrol and gas stations, named by their brand and number.
export function fuelPlaces(rows){
  return rows.map(row=>[stationName(row),row[0],-row[1],'fuel',3,13]);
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
  for(const [x,n,a,type,width,depth] of rows){
    const [w,d]=type==='rest'?[33,21]:depth?[width,depth]:[7,6];
    index(grid,{x,n,w,d,c:Math.cos(a),s:Math.sin(a)},w+d+55);
  }
  return (x,n,w=0,d=0,a=0,split)=>grid.get(cell(x,n))?.some(p=>{
    const u=x-p.x,v=n-p.n;
    const dx=Math.abs(u*p.c+v*p.s),dz=Math.abs(u*p.s-v*p.c);
    if(!w)return dx<p.w && dz<p.d;
    if(dx>p.w+w+d || dz>p.d+w+d)return false;
    // Oriented low-rise footprints can intrude even with their centre outside.
    const ca=Math.cos(a),sa=Math.sin(a);
    const c=Math.abs(ca*p.c+sa*p.s),s=Math.abs(sa*p.c-ca*p.s);
    const a1=-u*ca-v*sa,a2=u*sa-v*ca,hw=p.w*c+p.d*s,hd=p.w*s+p.d*c;
    if(dx>=p.w+w*c+d*s-1 || dz>=p.d+w*s+d*c-1 ||
       Math.abs(a1)>=w+hw-1 || Math.abs(a2)>=d+hd-1)return false;
    if(split && w*d>160){
      // Keep the rest of a long terrace when only one storefront is replaced.
      const left=Math.max(-w,a1-hw),right=Math.min(w,a1+hw);
      const piece=(lo,hi,bottom,top)=>{
        if(hi-lo<3 || top-bottom<3)return;
        const i=(lo+hi)/2,j=(bottom+top)/2;
        split(x+i*ca-j*sa,n+i*sa+j*ca,hi-lo,top-bottom);
      };
      piece(-w,left,-d,d);
      piece(right,w,-d,d);
      piece(left,right,-d,a2-hd);
      piece(left,right,a2+hd,d);
    }
    return true;
  })??false;
}

// Markets of the other regions that move, see kota.js.
export const lively=new Set();

function mountLife(data,world,view,jumps){
  const active=new Set(),examples=new Map();
  for(const [x,n,a,id,w,d] of data.life){
    const site={x,z:-n,angle:a,id,name:id,draw:k=>lifeModel(k,id,w,d)};
    view.add(world,mapBounds([x,n],26,w+d),mode=>{
      const model=destination(site,mode===2);
      if(model.userData.ticks){
        active.add(model);
        model.addEventListener('removed',()=>active.delete(model));
      }
      return model;
    },{level:v=>v.height>(v.eco?1150:2450)?0:v.height<(v.eco?310:670)?2:1});
    if(!examples.has(id))examples.set(id,[]);
    examples.get(id).push([x,n,a,w]);
  }
  for(const [x,n,a,kind,brand] of data.lots)if(kind==='convenience'){
    if(!examples.has(brand))examples.set(brand,[]);
    examples.get(brand).push([x,n,a,7]);
  }
  for(const [x,n,a,key,form] of data.dining)if(form===0){
    if(!examples.has(key))examples.set(key,[]);
    examples.get(key).push([x,n,a,7]);
  }
  for(const [group,options] of collections)for(const [key,[name]] of Object.entries(options)){
    const rows=examples.get(key);
    if(!rows)continue;
    const [east,north]=({indomaretpoint:[22372,-9667],alfamart:[-10657,-17488],jnt:[-2081,-25410]})[key]??[-9200,-18500];
    const score=([x,n])=>Math.hypot(x-east,n-north);
    const [x,n,a,w]=rows.reduce((a,b)=>score(a)<score(b)?a:b);
    const view=[x,-n,Math.max(17,w*2.46),a*180/Math.PI+16,w>10?35:25,key==='hospital'?9:w>10?5:3];
    jumps.set('life-'+key,{name:key==='mini'?'Minimarket lokal':name,group,view});
  }
  let elapsed=0;
  return (dt,hour)=>{
    elapsed+=dt;
    for(const set of [active,lively])for(const model of set)for(const tick of model.userData.ticks)tick(elapsed,hour);
  };
}

export function infrastructure(data,world,view,network,jumps){
  powerGrid(world,view,data.power);
  const updateLife=mountLife(data,world,view,jumps);
  view.batch(world,data.dining.filter(r=>r[4]<3),([x,n])=>mapBounds([x,n],14,11),
    (items,mode)=>diningCell(items,mode===2),
    {level:v=>v.height>(v.eco?900:2100)?0:v.height<(v.eco?270:520)?2:1},260);
  view.batch(world,data.fuel,([x,n])=>mapBounds([x,n],15,26),
    (items,mode)=>fuelCell(items,mode===2),
    {level:v=>v.height>(v.eco?1150:3000)?0:v.height<(v.eco?330:640)?2:1},260);
  const fixed=[];
  for(const kind of ['lots','sign','jpo'])for(const row of data[kind])fixed.push({kind,row});
  view.batch(world,fixed,({row:[x,n]})=>mapBounds([x,n],15,42),
    (items,mode)=>roadside(items,mode===2),
    {level:v=>v.height>(v.eco?920:2600)?0:v.height<(v.eco?330:620)?2:1},420);

  const grid=new Map(),active=new Set();
  function add(kind,row,build,params={},layers=view,hidden){
    const [x,n,a]=row;
    const item={kind,x,n,c:Math.cos(a),s:Math.sin(a),...params};
    index(grid,item,36);
    layers.add(world,mapBounds([x,n],10,24),()=>{
      const model=build(...row);
      item.model=model;
      active.add(item);
      model.group.addEventListener('removed',()=>{
        active.delete(item);
        item.model=null;
        item.stopped=false;
      });
      return model.group;
    },{level:v=>v.height<(v.eco?530:1250)&&!hidden?.(kind,row)?1:0});
    return item;
  }
  for(const row of data.cross){
    const [,,,width,offset,refs]=row;
    const paths=refs.map(([id,i,d])=>{const path=network.routes.find(r=>r.id===id).paths[i];return [path,path.move?.(d)??d];});
    for(const [path] of paths)(path.crossings??=[]).push({x:row[0],n:row[1],radius:offset+5});
    add('cross',row,crossingModel,{width,offset,paths});
  }
  function control(data,...where){
    const items=[];
    for(const row of data.toll){
      const [,,,count,pitch]=row;
      items.push(add('toll',row,tollModel,{width:count*pitch,pitch,open:new Float32Array(count),seen:new Float32Array(count)},...where));
    }
    for(const [x,n,arms] of data.signals)for(const row of arms){
      const phase=Math.abs(Math.cos(row[2]-arms[0][2]))<.7?28:0;
      items.push(add('signal',row,signalModel,{width:row[3],phase:phase+Math.floor(Math.abs(x+n))%56,
        junction:arms.length>=3?[x,n,Number(phase>0)]:null},...where));
    }
    return items;
  }
  control(data);
  // The same for a region, see infra-regions.js. Returns what takes it away.
  function addRegion(data,layers,hidden){
    const items=control(data,layers,hidden);
    for(const row of data.cross){
      const [,,,width,offset,guarded,paths]=row;
      items.push(add('cross',row,crossingModel,{width,offset,guarded,paths},layers,hidden));
    }
    const gone=new Set(items);
    return ()=>{
      for(const [key,rows] of grid){
        const left=rows.filter(item=>!gone.has(item));
        if(!left.length)grid.delete(key);else if(left.length<rows.length)grid.set(key,left);
      }
    };
  }

  function jump(id,name,rows,x,n,height,angle=0){
    const nearest=rows.reduce((a,b)=>Math.hypot(a[0]-x,a[1]-n)<Math.hypot(b[0]-x,b[1]-n)?a:b);
    const [u,v,a]=nearest;
    jumps.set(id,{name,group:'Infrastruktur',view:[u,-v,height,a*180/Math.PI+angle,31,4]});
  }
  jump('gateRail','Perlintasan KRL',data.cross,-11200,-11500,66,42);
  jump('gateTol','Gerbang tol',data.toll.filter(r=>r[3]===3),-11500,-11000,73,-56);
  jump('jpo','Jembatan penyeberangan',data.jpo,-14200,-10300,44,58);
  jump('apill','Simpang dan lampu lalu lintas',data.signals.filter(r=>r[2].length>=4).map(([x,n])=>[x,n,0]),-2200,-23000,90,41);
  jump('restArea','Rest area',data.lots.filter(r=>r[3]==='rest'),1600,-40500,96,18);
  // One example of each brand that no tower or flyover hides.
  for(const [id,name,x,n,turn=20] of [['pertamina','SPBU Pertamina',2216,-11546],['shell','SPBU Shell',586,-13556],['bp','SPBU bp',916,-13589],
    ['vivo','SPBU Vivo',-899,-11436,-24],['gas','SPBG · bahan bakar gas',3557,-8736]]){
    const rows=data.fuel.filter(r=>r[3]===id&&r[4]===0);
    if(!rows.length)continue;
    const [u,v,a]=rows.reduce((p,q)=>Math.hypot(p[0]-x,p[1]-n)<Math.hypot(q[0]-x,q[1]-n)?p:q);
    jumps.set('spbu-'+id,{name,group:'SPBU dan SPBG',view:[u,-v,44,a*180/Math.PI+turn,18,4]});
  }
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
        const color=p.junction?signalPhase(seconds,...p.junction).color:t<23?2:t<26?1:0;
        p.stopped=color===0;
        const live=powered(p.x,-p.n);
        lamps.forEach((lamp,i)=>lamp.visible=live&&i===color);
      }
    }
  }

  // Return a stop only for an approaching lane. A second road underneath a
  // flyover, or a side road perpendicular to the barrier, must remain free.
  function vehicle(x,n,dx,dn,y,lookAhead=false){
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
        if(lookAhead&&distance>=5.2&&distance<25)return distance;
        if(p.kind==='cross' && distance<3 && distance>-2*p.offset-3)return false;
      }
    }
  }
  function end(dt,hour){
    updateLife(dt,hour);
    for(const p of active)if(p.kind==='toll')p.model.arms.forEach((set,i)=>{
      p.open[i]=THREE.MathUtils.clamp(p.open[i]+dt*(p.seen[i]>0?3:-1.7),0,1);
      p.seen[i]=Math.max(0,p.seen[i]-dt);
      set(p.open[i]);
    });
  }
  return {begin,vehicle,end,addRegion,activity:streetActivity(world,data,network,jumps)};
}

