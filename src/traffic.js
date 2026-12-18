import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { wheelWater,depthAt } from './runoff.js';
import { stitchLines, splitLines } from './ribbons.js';
import { mapBounds, commitInstances } from './viewport.js';
import { createFleet, roadModel } from './models/fleet.js';
import { deckHeight, roadLevel } from './flyovers.js';

const widths = [22,20,16,12,9,6,4.5];
const capacity = 12000;
const weights=[.98,1,1,.84,.62,.23];
const colors=(...values)=>values.map(c=>new THREE.Color(c));
const cars=colors('#fafaf7','#22252a','#b6bcc0','#41454b','#eceff0','#c0392b','#7f8c8d','#1f3a5f','#f7f6ef','#151618');
const jackets=colors('#273344','#474849','#16356c','#bd3430','#dec393','#6381a2','#181d20');
const liveries={
  taxi:colors('#54b9eb'),motoOjol:colors('#13a34d','#00a923','#ff6024'),
  andong:colors('#147051','#892823','#294784'),becak:colors('#159274','#258acb','#f5bc20'),
  bajaj:colors('#175cc2'),bajajOrg:colors('#df5015'),
  boxvan:colors('#24559d','#bd2c39','#e45034'),ambulance:colors('#faf7ef'),patwal:colors('#ededed')
};
const angkot=colors('#5cb5dd','#239358','#318ad0','#e1b32c','#da4837');
// Regional liveries are illustrative. Use the road origin so colour stays
// constant as a vehicle moves across a district boundary.
export function angkotColor(x,z){
  return angkot[z>30800?1:x>11100?4:x< -10200?3:z>17200?2:0];
}

// Keep a single speed per lane, including across tile cuts. Use only the
// outer lane of tertiary roads or a neighbourhood street for slow traffic.
export function slowLane(cls,lane,seed) {
  if(cls!==5 && !(cls===4 && lane>=2))return false;
  const hash=Math.imul(seed^(seed>>>16)^Math.imul(lane,3812015801),2654435761)>>>0;
  return hash%100<(cls===5?32:18);
}

export function trafficLevel(density, hour, day) {
  const rush = Math.max(0,1-Math.abs(hour-8)/3,1-Math.abs(hour-17.5)/3);
  const time = hour<5 || hour>=23 ? .42 : .78+.22*rush;
  const factor = day==='cfd' ? .58 : day==='weekend' ? .75 : day==='friday' ? .91 : 1;
  // At the maximum setting users can force gridlock even outside rush hour.
  return density*(1-(1-time*factor)*(1-density*density));
}

// Vehicles occupy evenly spaced slots along each lane. A moving queue slows
// and releases the whole lane without trailing vehicles running into leaders.
export function laneSpeed(level, seconds, phase) {
  const release = THREE.MathUtils.smoothstep(Math.sin(seconds*.48+phase),-.22,.8);
  return (1-level)**1.45 * 14 + 2.6*release;
}

export function* deckLanes({sections,lanes,twoWay}) {
  if(!lanes)return;
  const heights=Float32Array.from(sections,p=>p[2]);
  for(let i=0;i<lanes;i++) {
    const side=1-(2*i+1)/lanes;
    const p=new Float32Array(sections.length*2);
    sections.forEach(([x,n,,dx,dn],j)=>{
      p[j*2]=x+side*dx;
      p[j*2+1]=n+side*dn;
    });
    const seed=(Math.imul(Math.round(p[0]),73856093)^Math.imul(Math.round(p[1]),19349663)^Math.imul(i,3812015801))>>>0;
    yield {p,heights,seed,dir:twoWay && i>=lanes/2 ? -1 : 1};
  }
}

function roadCells(roads,flyovers) {
  const lines = stitchLines(roads.filter(r=>r.cls<=5).map(r=>({pts:r.pts,w:widths[r.cls]})));
  for(const row of lines){
    row.seed=(Math.imul(Math.round(row.pts[0]),73856093)^Math.imul(Math.round(row.pts[1]),19349663))>>>0;
    row.queue=[];
  }
  const cells = new Map();
  for (const row of splitLines(lines,320)) {
    const p=row.pts, cls=widths.indexOf(row.w);
    const box=mapBounds(p,4,14);
    const key=Math.floor(box.min.x/360)+','+Math.floor(box.min.z/360);
    if(!cells.has(key)) cells.set(key,{box:new THREE.Box3(),rows:[]});
    const cell=cells.get(key);
    cell.box.union(box);
    // splitLines duplicates its seam segment. Assign it to the earlier piece.
    const start=row.cutStart ? 2 : 0;
    const offset=(row.offset||0)+(start ? Math.hypot(p[2]-p[0],p[3]-p[1]) : 0);
    const {seed,queue}=row;
    cell.rows.push({p,start,cls,w:row.w,offset,seed,queue,box});
  }
  for(const path of flyovers) {
    for(const {p,heights,seed,dir} of deckLanes(path)) {
      // Keep the phase and distance across cells on long elevated toll roads.
      let start=0,total=0,offset=0;
      for(let j=2;j<p.length;j+=2) {
        total+=Math.hypot(p[j]-p[j-2],p[j+1]-p[j-1]);
        if(total-offset<320 && j<p.length-2)continue;
        const pts=p.subarray(start,j+2), rise=heights.subarray(start/2,j/2+1);
        const box=mapBounds(pts,Math.max(...rise)+roadLevel,4);
        box.min.y+=Math.min(0,...rise);
        const key='deck'+Math.floor(box.min.x/360)+','+Math.floor(box.min.z/360);
        if(!cells.has(key))cells.set(key,{box:new THREE.Box3(),rows:[],scaled:true});
        const cell=cells.get(key);
        cell.box.union(box);
        cell.rows.push({p:pts,heights:rise,dir,box,seed,start:0,offset,cls:0});
        start=j;
        offset=total;
      }
    }
  }
  return [...cells.values()];
}

function simpleVehicle(moto) {
  const box=(l,h,w,y)=>new THREE.BoxGeometry(l,h,w).translate(0,y,0);
  const parts=moto ? [box(2,.8,.65,.54),box(.65,1,.55,1.28)] :
    [box(4.6,1.05,1.95,.73),box(2.7,.67,1.75,1.52)];
  const mesh=new THREE.InstancedMesh(mergeGeometries(parts),new THREE.MeshLambertMaterial(),capacity);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count=0;
  return mesh;
}

// Reserve bus lanes only on parallel road sections. Cross traffic may
// still traverse the corridor at a junction. Elevated BRT has its own deck.
export function busLaneIndex(routes) {
  const grid=new Map();
  const key=(x,n)=>Math.floor(x/60)*10000+Math.floor(n/60);
  for(const route of routes) {
    if(route.mode!=='tj'||route.id==='tj:13')continue;
    for(const {points:p} of route.paths) for(let i=2;i<p.length;i+=2) {
      const x=p[i-2],n=p[i-1],dx=p[i]-x,dn=p[i+1]-n;
      const length=Math.hypot(dx,dn);
      if(!length)continue;
      const row={x,n,dx:dx/length,dn:dn/length,length};
      for(let a=Math.min(x,p[i])-3;a<Math.max(x,p[i])+63;a+=60)
        for(let b=Math.min(n,p[i+1])-3;b<Math.max(n,p[i+1])+63;b+=60) {
          const id=key(a,b);
          if(!grid.has(id))grid.set(id,[]);
          grid.get(id).push(row);
        }
    }
  }
  return (x,n,ux,un)=>{
    const segments=grid.get(key(x,n));
    if(!segments)return false;
    for(const seg of segments) {
      if(Math.abs(ux*seg.dx+un*seg.dn)<.9)continue;
      const a=x-seg.x,b=n-seg.n,t=a*seg.dx+b*seg.dn;
      if(t>=-1 && t<=seg.length+1 && Math.abs(a*seg.dn-b*seg.dx)<2.5)return true;
    }
    return false;
  };
}

export function createTraffic(world,roads,glow,routes,flyovers=[],onDeck,controls) {
  const water=wheelWater(world);
  const reserved=busLaneIndex(routes);
  const cells=roadCells(roads,flyovers), nearby=[];
  const districts=new Map();
  let dirty=false;
  function addRoads(id,roads,decks=[]) {
    districts.set(id,roadCells(roads,decks));
    dirty=true;
    return ()=>{ districts.delete(id);dirty=true; };
  }
  const fleet=createFleet(world), car=simpleVehicle(false), bike=simpleVehicle(true);
  const lights=new THREE.BufferGeometry(), hp=new Float32Array(capacity*6), hc=new Float32Array(hp.length);
  for(let i=0;i<hc.length;i+=6) hc.set([1,.93,.75,1,.12,.06],i);
  lights.setAttribute('position',new THREE.BufferAttribute(hp,3).setUsage(THREE.DynamicDrawUsage));
  lights.setAttribute('color',new THREE.BufferAttribute(hc,3));
  const head=new THREE.PointsMaterial({size:6,map:glow,vertexColors:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
  const points=new THREE.Points(lights,head);
  points.frustumCulled=false;
  world.add(points,car,bike);
  const matrix=new THREE.Matrix4(), pitch=new THREE.Matrix4(), v={type:'car',color:null,i:0};
  const phases=new Float64Array(16), slowPhases=new Float64Array(16);
  let time=0;
  const activity=controls?.activity;
  function update(view,changed,target,dt,density,hour,day,rain,transit,sound,events,pedestrians=1,flood=0,preview) {
    time+=dt;
    const level=trafficLevel(density,hour,day);
    if (sound) {
      sound.car=sound.moto=sound.pan=0;
      sound.level=level;
    }
    for(let i=0;i<phases.length;i++) {
      const speed=laneSpeed(level,time,i*.87);
      phases[i]+=dt*rain*speed;
      slowPhases[i]+=dt*rain*Math.min(3.2,speed);
    }
    if(changed || dirty) {
      dirty=false;
      nearby.length=0;
      for(const group of [cells,...districts.values()])for(const cell of group) {
        const frustum=cell.scaled ? view.tall : view.world;
        if(!frustum.intersectsBox(cell.box))continue;
        for(const row of cell.rows) if(frustum.intersectsBox(row.box)) {
          row.dist=row.box.distanceToPoint(target);
          nearby.push(row);
        }
      }
      // A dense foreground street can exhaust the instance budget before
      // the far end of a visible flyover is reached. Fill the decks first.
      nearby.sort((a,b)=>Number(!!b.heights)-Number(!!a.heights) || a.dist-b.dist);
    }
    car.count=bike.count=0;
    const follow=api.follow;
    let best=Infinity,candidate;
    fleet.reset();water.begin();
    activity?.begin(view,fleet,dt,level,rain,target,sound,events,hour*3600,pedestrians,day,preview);
    let count=0, detail=0, hk=0;
    const limit=view.eco ? 2600 : capacity;
    const close=view.height<(view.eco ? 380 : 1050);
    const detailLimit=view.eco ? 100 : 620;
    const lod=Math.max(1,Math.floor(view.height/(view.eco ? 1050 : 1800)));
    if(level>0 && view.height<12000) outer: for(const {p,start,cls,w,offset,seed,heights,queue,dir:flow} of nearby) {
      if(view.height>3600 && cls>2) continue;
      const fill=level*weights[cls];
      const lanes=heights ? 1 : cls===0 ? 4 : cls<=2 ? 6 : cls<=4 ? 4 : 2;
      let before=offset;
      for(let j=start;j<p.length-2;j+=2) {
        const ax=p[j], an=p[j+1], dx=p[j+2]-ax, dn=p[j+3]-an, len=Math.hypot(dx,dn);
        if(!len) continue;
        const ux=dx/len, un=dn/len;
        const base=heights ? deckHeight(heights[j/2],view.scale) : cls===5 ? .92 : roadLevel;
        const slope=heights ? (deckHeight(heights[j/2+1],view.scale)-base)/len : 0;
        for(let lane=0;lane<lanes;lane++) {
          const dir=flow ?? (lane%2 ? -1 : 1);
          const slow=slowLane(cls,lane,seed);
          const moto=!slow && cls!==0 && lane>=2 && lane<4;
          const gap=moto ? 3.25 : 6.9;
          const off=heights ? 0 : dir*w*(lane>=4 ? .087 : moto ? .424 : slow && cls===4 ? .405 : cls<=2 ? .267 : .215);
          const phase=(seed+lane*3)%16;
          const raw=slow ? slowPhases[phase] : phases[phase]*(moto ? 1.16 : 1);
          let wait=queue?.[lane];
          if(activity && queue && view.height<1250 && wait?.tick!==time){
            const factor=Math.min(activity.slowdown(ax,-an),wait?.approach??1);
            if(factor<1 || wait){
              wait??=queue[lane]={delay:0};
              if(!wait.stop)wait.delay+=Math.min(dt*19,Math.max(0,raw-(wait.raw??raw)))*(1-factor);
              wait.tick=time;wait.raw=raw;wait.approach=1;
            }
          }
          if(wait?.stop){
            wait.delay=raw-wait.at;
            if(!wait.stop.stopped)wait.stop=null;
          }
          const travel=raw-(wait?.delay??0);
          const shift=travel*dir + seed%67 + lane*1.91;
          const first=Math.ceil((before-shift)/gap/lod)*lod;
          for(let k=first,s=k*gap+shift-before;s<len;k+=lod,s+=gap*lod) {
            const id=(Math.imul(k,1597334677)^seed^Math.imul(lane,3812015801))>>>0;
            if(((id^(id>>>16))>>>0)/4294967296>fill)continue;
            const x=ax+ux*s-un*off, z=-(an+un*s+ux*off);
            const y=base+s*slope;
            if(!view.visible(x,y+.8,z,4,false))continue;
            if(!heights && (reserved(x,-z,ux,un)||onDeck?.(x,-z,ux,un)))continue;
            if(day==='cfd' && Math.abs(x+1340)<75 && z>-250 && z<3300)continue;
            if(activity && !heights && view.height<650 && activity.covers(x,z))continue;
            if(controls && view.height<1250){
              const stop=controls.vehicle(x,-z,ux*dir,un*dir,y,!!activity);
              if(stop===false)continue;
              if(typeof stop==='number'&&queue){
                // Limit the next increment once per lane, even across tile seams.
                wait??=queue[lane]={delay:0,raw,tick:time};
                wait.approach=Math.min(wait.approach??1,Math.sqrt((stop-4)/21));
              }else if(stop && queue && !queue[lane]?.stop)queue[lane]={stop,at:travel,delay:raw-travel};
              if(activity&&stop&&view.height<330){
                for(const side of [-1,1]){
                  const rear=moto ? .96:2.28,edge=side*(moto ? .14:.68);
                  activity.actors.light(x+dir*(edge*un-rear*ux),y+.84,z+dir*(edge*ux+rear*un),
                    Math.atan2(un*dir,ux*dir),.15,.16,.27,0xff1714);
                }
              }
            }
            // Aggregate audible traffic during visibility testing, without
            // creating an audio node for each vehicle.
            const type=roadModel(id,cls,moto,slow);
            if(!heights && (rain<1||flood) && view.height<500){
              const depth=depthAt(x,z,flood);
              if(depth>.01 && queue){
                wait??=queue[lane]={delay:0,raw,tick:time};
                wait.approach=Math.min(wait.approach??1,1-depth*1.85);
              }
              if(depth>.01||rain<1)water.draw(x,y,z,Math.atan2(un*dir,ux*dir),moto,id,time,depth,!wait?.stop,head.opacity-.3);
            }
            if(follow && (moto?type.startsWith('moto'):['mpv','car','suv','hatch','sedan','taxi','mpvLux'].includes(type)) && moto===follow.moto){
              // Prefer a long, uninterrupted stretch. If the lane ends at a
              // junction, transfer to the next visible vehicle going the same way.
              const left=dir>0?len-s:s, prev=follow.last;
              const distance=Math.hypot(x-target.x,z-target.z);
              const score=!prev ? distance+Math.max(0,125-left)*2.8 :
                id===prev.id?0:prev.missed<2||distance>160?Infinity:
                distance+1+45*(1-dir*(ux*prev.dx-un*prev.dz));
              if(score<best){
                best=score;
                candidate={id,x,y,z,dx:ux*dir,dz:-un*dir,missed:0};
              }
            }
            const bajaj=type==='bajaj'||type==='bajajOrg';
            if (!slow && sound && view.height<5000) {
              const east=x-target.x, south=z-target.z;
              const d2=east*east+south*south;
              if (d2<640*640) {
                const weight=(1-d2/(640*640))/(1+d2/(85*85));
                if(moto || bajaj)sound.moto+=weight;
                else sound.car+=weight;
                const m=view.previous.elements;
                const clipW=x*m[3]+y*m[7]+z*m[11]+m[15];
                sound.pan+=weight*(x*m[0]+y*m[4]+z*m[8]+m[12])/clipW;
              }
            }
            matrix.makeRotationY(Math.atan2(un*dir,ux*dir)).setPosition(x,y,z);
            if(slope)matrix.multiply(pitch.makeRotationZ(Math.atan(slope*dir)));
            v.type=type;
            v.travel=travel+id%37;
            const palette=liveries[type] || (moto ? jackets : cars);
            v.color=type==='angkot'?angkotColor(p[0],-p[1]):palette[(id>>>8)%palette.length];
            if(close && detail<detailLimit && fleet.draw(v,matrix)) detail++;
            else {
              const im=moto || type==='becak' || bajaj ? bike : car;
              im.setColorAt(im.count,v.color);
              im.setMatrixAt(im.count++,matrix);
            }
            if(!slow && head.opacity>0 && (!moto || id%2)) {
              const d=dir*(moto ? 1 : bajaj ? 1.4 : 2.32)/Math.sqrt(1+slope*slope);
              hp[hk++]=x+ux*d;hp[hk++]=y+.8+slope*d;hp[hk++]=z-un*d;
              hp[hk++]=x-ux*d;hp[hk++]=y+.8-slope*d;hp[hk++]=z+un*d;
            }
            if(++count>=limit)break outer;
          }
        }
        before+=len;
      }
    }
    if(candidate)follow.last=candidate;
    else if(follow?.last)follow.last.missed++;
    transit.update(dt,fleet,activity?.actors);
    activity?.end();
    fleet.commit();water.end();
    commitInstances(car);commitInstances(bike);
    lights.setDrawRange(0,hk/3);
    points.visible=hk>0;
    if(hk) {
      const pos=lights.attributes.position;
      pos.clearUpdateRanges();pos.addUpdateRange(0,hk);pos.needsUpdate=true;
    }
    return count;
  }
  const api={head,update,addRoads,follow:null};
  return api;
}
