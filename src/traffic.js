import { crossing, gradient, liftAt } from './relief.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { wheelWater,depthAt } from './runoff.js';
import { memory, TrafficSpace, footprint, overlaps, populate } from './traffic-space.js';
import { streetLanes, distances, steer } from './lanes.js';
import { roadWidths } from './jakpus.js';
import { integrateDecks, junctionCurve, remaining, sampleLane, toExit } from './traffic-routes.js';
import { RoadGraph, connect, progress } from './road-graph.js';
import { placeIndex, story } from './trips.js';
import { arrive, choose, drive, driver, position as steerVehicle, vehicleDetails } from './driving.js';
import { home, roaming } from './origin.js';
import { QuickFrustum, mapBounds, commitInstances } from './viewport.js';
import { createFleet, familyCars, marked, roadModel } from './models/fleet.js';
import { localCarriage } from './carriage-areas.js';
import { deckHeight, roadLevel } from './flyovers.js';

const capacity = 12000;
// Fifth wheel ahead of the middle of an articulated truck, and the axles behind it.
const kingpin=3.7,bogie=9.4;
const roofs={mpv:1.9,veloz:1.99,car:1.98,innova:2,hatch:1.7,calya:1.8,brv:1.9,hrv:1.78,crv:1.93,rush:2,raize:1.88,suv:2.09,pajero:2.11};
const weights=[.98,1,1,.84,.62,.23];
const colors=(...values)=>values.map(c=>new THREE.Color(c));
// White, black, silver and grey cover most Indonesian cars. Each model leans towards the colours it is sold in.
const cars=colors('#f4f4f0','#f4f4f0','#15171a','#15171a','#b4b8bc','#b4b8bc','#55595e','#3a3d42','#8f1f24','#1f3558','#6b5a49');
const bright=colors('#f4f4f0','#15171a','#c22026','#c22026','#e0b21c','#5f9a3a','#1d5fa8','#6d7176','#d9651f');
const dark=colors('#15171a','#15171a','#15171a','#f4f4f0','#f4f4f0','#7d8186','#5a4638');
const jackets=colors('#22262d','#22262d','#474849','#16356c','#8f2a2a','#a8957a','#4d6e8f','#181d20','#3f5a40','#74777c');
const liveries={
  hatch:bright,calya:bright,raize:bright,evMicro:colors('#f4f4f0','#8fc7c0','#e8a9b4','#d9d27a','#6d9ac0'),
  hrv:colors('#f4f4f0','#15171a','#8f1f24','#6d7176','#a9b7bd'),suv:dark,pajero:dark,crv:dark,innova:dark,mpvLux:colors('#15171a','#15171a','#f4f4f0'),
  sedan:colors('#15171a','#f4f4f0','#8d9196','#3a3d42'),
  taxi:colors('#54b9eb'),motoOjol:colors('#0c9d43','#13a34d','#0c9d43','#e8591f','#e6bd12'),
  andong:colors('#147051','#892823','#294784'),becak:colors('#159274','#258acb','#f5bc20'),
  dokar:colors('#8a2f24','#1f6a54','#2b4b86','#c88a22'),becakJogja:colors('#1f7fc4','#d8392c','#1d9a63','#f2b61c'),
  bajaj:colors('#175cc2'),bajajOrg:colors('#df5015'),
  pikap:colors('#15171a','#15171a','#f4f4f0','#9b9fa3','#274a7a'),pickup:colors('#f4f4f0','#15171a','#8d9196','#8f1f24'),
  truckBak:colors('#e2a414','#e2a414','#b8322a','#2f6d4a','#e8e6df','#2c5f9e'),
  truckDump:colors('#e2a414','#2f7a45','#d9601f','#f4f4f0'),
  truck:colors('#24559d','#bd2c39','#3f7f56','#8b9197'),truckMixer:colors('#f4f4f0','#2f7a45','#2c5f9e'),
  // Shipping lines paint their boxes in a few plain colours.
  semi:colors('#f4f4f0','#2f7a45','#d9601f','#b8322a','#2c5f9e'),
  trailer:colors('#1c4f86','#9c2f28','#cf6a24','#2e6b4a','#5d6a70','#7a2434','#2e86a8','#c9c7bd'),
  busCoach:colors('#b4392f','#24559d','#f0eee8','#2f7a45','#4a2f63','#d08a1e'),
  boxvan:colors('#24559d','#bd2c39','#e45034'),ambulance:colors('#faf7ef'),patwal:colors('#ededed'),
  vanCommuter:colors('#f4f4f0','#f4f4f0','#b4b8bc','#15171a')
};
const angkot=colors('#5cb5dd','#239358','#318ad0','#e1b32c','#da4837');
// Regional liveries are illustrative. Use the road origin so colour stays
// constant as a vehicle moves across a district boundary.
export function angkotColor(x,z){
  return angkot[z>30800?1:x>11100?4:x< -10200?3:z>17200?2:0];
}

export { slowLane } from './lanes.js';

export function trafficLevel(density, hour, day) {
  const rush = Math.max(0,1-Math.abs(hour-8)/3,1-Math.abs(hour-17.5)/3);
  const time = hour<5 || hour>=23 ? .42 : .78+.22*rush;
  const factor = day==='cfd' ? .58 : day==='weekend' ? .75 : day==='friday' ? .91 : 1;
  // At the maximum setting users can force gridlock even outside rush hour.
  return density*(1-(1-time*factor)*(1-density*density));
}

// Baseline speed and arrival rate, before individual vehicle decisions.
export function laneSpeed(level, seconds, phase) {
  const release = THREE.MathUtils.smoothstep(Math.sin(seconds*.48+phase),-.22,.8);
  return (1-level)**1.45 * 14 + 2.6*release;
}

export function* deckLanes({sections,lanes,twoWay}) {
  if(!lanes)return;
  for(let i=0;i<lanes;i++) {
    const side=1-(2*i+1)/lanes;
    const points=[],rise=[];
    for(const [x,n,h,dx,dn] of sections){
      const a=x+side*dx,b=n+side*dn;
      if(points.length && Math.hypot(a-points.at(-2),b-points.at(-1))<.01)continue;
      points.push(a,b);rise.push(h);
    }
    if(rise.length<2)continue;
    const p=Float32Array.from(points),heights=Float32Array.from(rise);
    const seed=(Math.imul(Math.round(p[0]),73856093)^Math.imul(Math.round(p[1]),19349663)^Math.imul(i,3812015801))>>>0;
    yield {p,heights,seed,dir:twoWay && i>=lanes/2 ? -1 : 1,off:side,track:i,tracks:lanes,moto:false,slow:false,
      axis:sections.flatMap(([x,n,h])=>[x,n])};
  }
}

export function roadCells(roads,flyovers,fixedRise) {
  const cells = new Map();
  function add(path){
    const {p,heights}=path;
    const d=path.d=distances(p);
    let start=0;
    for(let end=1;end<d.length;end++){
      if(d[end]-d[start]<320 && end<d.length-1)continue;
      const rise=heights?.subarray(start,end+1);
      const box=mapBounds(p.subarray(start*2,end*2+2),rise?Math.max(...rise)+roadLevel:4,6);
      if(rise)box.min.y+=Math.min(0,...rise);
      const key=(rise?'deck':'')+Math.floor(box.min.x/360)+','+Math.floor(box.min.z/360);
      if(!cells.has(key))cells.set(key,{box:new THREE.Box3(),rows:[],scaled:!!rise&&!fixedRise});
      const cell=cells.get(key);
      cell.box.union(box);
      cell.rows.push({path,start,end,box});
      start=end;
    }
  }
  const paths=[...streetLanes(roads)];
  const integrated=integrateDecks(paths,flyovers);
  for(const path of paths){
    if(fixedRise){
      const {p}=path;
      path.fixed=true;
      path.heights=new Float32Array(p.length/2);
      for(let i=0;i<p.length;i+=2)path.heights[i/2]=fixedRise(p[i],p[i+1]);
    }
    add(path);
    // Narrow streets and local ramps accept bikes into the car lane without spawning a second stream.
    if(!path.moto && path.cls>0 && (path.ramp || path.cls===5))add({...path,moto:true,shared:true});
  }
  for(const deck of flyovers){
    if(integrated.has(deck))continue;
    for(const path of deckLanes(deck)){
      path.cls=path.lane=0;
      add(path);
    }
  }
  return [...cells.values()];
}

// Section 3 of the Bocimi toll road is only open for the holidays, by day.
// Those of Bawen–Ambarawa and Paiton–Besuki carry the mark of a closed road.
export const byDay=({cls,p})=>cls===0&&p[0]>-7080&&p[0]<5150&&p[1]<-73650&&p[1]>-80100;
export const dayOpen=hour=>hour>=7&&hour<17;

// How far a street or a helicopter shows its traffic, in metres.
const sight=900;

function simpleVehicle(moto) {
  const box=(l,h,w,y)=>new THREE.BoxGeometry(l,h,w).translate(0,y,0);
  const parts=moto ? [box(2,.8,.65,.54),box(.65,1,.55,1.28)] :
    [box(4.6,1.05,1.95,.73),box(2.7,.67,1.75,1.52)];
  const mesh=roaming(new THREE.InstancedMesh(mergeGeometries(parts),new THREE.MeshLambertMaterial(),capacity));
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

export function createTraffic(world,roads,glow,routes,flyovers=[],onDeck,controls,space=new TrafficSpace()) {
  const water=wheelWater(world);
  const reserved=busLaneIndex(routes);
  const cells=roadCells(roads,flyovers), nearby=[];
  const districts=new Map();
  const lanesOf=cells=>new Set(cells.flatMap(cell=>cell.rows.map(row=>row.path)));
  const graph=new RoadGraph(lanesOf(cells),{reserved,deck:onDeck});
  // Lanes the camera has left, with their vehicles at rest.
  const resting=new Set(),wide=new QuickFrustum(),wider=new QuickFrustum(),past=[],probe=new THREE.Vector3();
  let settled=0,dirty=false;
  function addRoads(id,roads,decks=[],fixedRise) {
    const added=roadCells(roads,decks,fixedRise),lanes=lanesOf(added);
    districts.set(id,added);graph.add(lanes);
    dirty=true;
    return ()=>{ districts.delete(id);graph.remove(lanes);for(const p of lanes)resting.delete(p);dirty=true; };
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
  car.name='mobil';bike.name='motor';
  const seen=[],stretch=new THREE.Vector3();
  const box=new THREE.Matrix4(),load={type:'trailer',color:null,i:0};
  // The bogie follows the kingpin, so the container swings into a bend behind its tractor.
  function drawTrailer(vehicle,x,y,z,dx,dz,grade){
    const kx=x+dx*kingpin,kz=z+dz*kingpin,h=vehicle.hitch??={x:kx,z:kz,tx:0,tz:0,seen:-1,color:null};
    let a=kx-h.tx,b=kz-h.tz,reach=Math.hypot(a,b);
    if(h.seen!==frame-1||Math.abs(reach-bogie)>3||a*dx+b*dz<reach*.3){a=dx;b=dz;reach=1;}
    a/=reach;b/=reach;
    h.x=kx;h.z=kz;h.tx=kx-a*bogie;h.tz=kz-b*bogie;h.seen=frame;
    const paints=liveries.trailer;
    load.color=h.color??=marked(paints[(vehicle.id>>>11)%paints.length].clone(),0);
    box.makeRotationY(Math.atan2(-b,a)).setPosition(kx,y+grade*kingpin,kz);
    if(grade)box.multiply(pitch.makeRotationZ(Math.atan(grade)));
    fleet.draw(load,box);
  }
  const ground=new THREE.Vector3();
  const matrix=new THREE.Matrix4(), pitch=new THREE.Matrix4(), v={type:'car',color:null,i:0};
  // One set of phases for each kind of flow: normal, packed, empty and closed roads.
  const phases=[0,1,2,3,4].map(()=>new Float64Array(16)), slowPhases=new Float64Array(16);
  const loads=[0,0,0,0,0];
  let mood,shut=false;
  let time=0;
  const activity=controls?.activity;
  const pose={},probed={},transfers=[];
  let detailed=false;
  let frame=0;
  // Seen from above 1250 metres a car needs several frames to cross half a
  // pixel. Its position is only worked out again after about that time.
  let since=Infinity,shown=0;
  const heard={car:0,moto:0,pan:0,siren:0};
  function update(view,changed,target,dt,density,hour,day,rain,transit,sound,events,pedestrians=1,flood=0,preview) {
    time+=dt;
    const level=trafficLevel(density,hour,day);
    if (sound) {
      sound.car=sound.moto=sound.pan=sound.siren=0;
      sound.level=level;
    }
    loads[0]=level;loads[1]=level&&.84;loads[2]=level*.3;loads[3]=level&&Math.max(level,.96);
    if(mood!==events?.mood){mood=events?.mood;dirty=true;}
    if(shut===dayOpen(hour)){shut=!shut;dirty=true;}
    for(let i=0;i<16;i++) {
      const speed=laneSpeed(level,time,i*.87);
      for(let k=0;k<5;k++)phases[k][i]+=dt*rain*(k?laneSpeed(loads[k],time,i*.87):speed);
      slowPhases[i]+=dt*rain*Math.min(3.2,speed);
    }
    const simulate=view.height<(view.eco?550:1250) || !!api.follow;
    const far=!simulate && view.height>1250;
    if(changed)dirty=true;
    since+=dt;
    const people=()=>activity?.begin(view,fleet,dt,level,rain,target,sound,events,hour*3600,pedestrians,day,preview,!!api.follow,space.previous);
    const player=api.player;
    // Streets taken by a scene, or given to pedestrians.
    const cfd=day==='cfd',scenes=!!activity&&view.height<650;
    const closed=space.closed=cfd||scenes?(x,n,y)=>cfd&&Math.abs(x+1340)<75&&-n>-250&&-n<3300||
      scenes&&y<2.5&&activity.covers(x,-n):null;
    const finish=()=>{
      if(player&&activity){
        player.draw(fleet,activity.actors,time);
        if(sound&&player.engine)sound[player.engine]+=.5+player.body.speed*.16;
      }
      transit.update(dt,fleet,activity?.actors,view.height<650?activity?.shut:undefined);
      activity?.end();
      fleet.commit();water.end();
    };
    if(far && !detailed && since<Math.min(.12,view.height*3e-5)) {
      if(sound)Object.assign(sound,heard);
      fleet.reset();water.begin();
      people();finish();
      return shown;
    }
    const elapsed=far && since<1 ? since : dt;
    since=0;
    if(dirty || detailed!==simulate) {
      dirty=false;
      const before=nearby.slice();
      // A strip around the picture keeps moving too, so that vehicles enter and leave out of sight.
      const strip=simulate&&view.world.planes?view.eye?30:45:0;
      if(strip)for(const [f,from] of [[wide,view.world],[wider,view.tall]]){
        f.stretch=from.stretch;f.planes.forEach((plane,i)=>{plane.copy(from.planes[i]);plane.constant+=strip;});
      }
      for(const path of nearby)path.first=undefined;
      nearby.length=0;
      const tooFar=box=>view.eye&&box.distanceToPoint(ground.set(view.eye.x,0,view.eye.z))>sight;
      for(const group of [cells,...districts.values()])for(const cell of group) {
        const frustum=strip ? cell.scaled ? wider : wide : cell.scaled ? view.tall : view.world;
        if(!frustum.intersectsBox(cell.box)||tooFar(cell.box))continue;
        for(const row of cell.rows) if(frustum.intersectsBox(row.box)&&!tooFar(row.box)) {
          const {path,start,end,box}=row;
          if(path.first===undefined){
            path.first=start;path.last=end;path.dist=box.distanceToPoint(target);
            nearby.push(path);
          }else{
            path.first=Math.min(path.first,start);
            path.last=Math.max(path.last,end);
            path.dist=Math.min(path.dist,box.distanceToPoint(target));
          }
        }
      }
      // A dense foreground street can exhaust the instance budget before
      // the far end of a visible flyover is reached. Fill the decks first.
      nearby.sort((a,b)=>Number(!!b.heights)-Number(!!a.heights) || a.dist-b.dist);
      // Moving the camera may bring the end of a road into view.
      let rebuild=detailed!==simulate || before.length!==nearby.length || changed;
      for(const path of before)if(path.first===undefined){
        rebuild=true;
        path.arrivals=null;
        if(simulate && detailed && path.cars?.length)resting.add(path);else path.cars=null;
      }
      for(const path of nearby){
        resting.delete(path);
        path.baseDir??=path.dir;
        const {flip,flow:usual}=mood?.(path)??{flow:0,flip:false},flow=shut&&byDay(path)?4:usual,dir=flip?-path.baseDir:path.baseDir;
        if((path.flow??0)===flow&&path.dir===dir)continue;
        // Start over with new vehicles, the old ones face the wrong way.
        if(path.dir!==dir){path.taken=null;graph.version++;}
        path.flow=flow;path.dir=dir;
        path.cars=path.arrivals=null;path.frame=-1;
        rebuild=true;
      }
      if(rebuild && simulate)connect(nearby,graph,(x,n,y)=>view.visible(x,y+1,-n,12,false));
      if(!simulate && detailed){
        for(const path of nearby)path.inbound=false;
        for(const path of resting)path.cars=null;
        resting.clear();
      }
      detailed=simulate;
    }
    car.count=bike.count=0;seen.length=0;
    const follow=api.follow;
    let best=Infinity,candidate;
    fleet.reset();water.begin();
    people();
    let count=0, detail=0, hk=0;
    const limit=view.eco ? 2600 : capacity;
    const close=view.height<(view.eco ? 380*(view.range??1) : 1050);
    const detailLimit=view.eco ? 100 : 620;
    const lod=Math.max(1,Math.floor(view.height/(view.eco ? 1050*(view.range??1) : 1800)));
    frame++;
    const interval=space.previous.length>1200?.22:space.previous.length>500?.14:.09;
    space.entries.clear();
    if(simulate)for(const car of space.previous)space.reserve(car,toExit(car,car.owner,car.s));
    for(const path of resting){
      if(time-path.time<memory && resting.size<3000)break;
      path.cars=null;resting.delete(path);
    }
    // Only a sudden change, such as the slider, may add or remove vehicles in plain sight.
    const surge=!simulate || Math.abs(level-settled)>.004;
    settled=level;
    const watched=(x,y,z)=>{
      if(!view.world.planes)return true;
      if(!past.length)return false;
      probe.set(x,y+liftAt(x,z),z);
      return past.every(plane=>plane.distanceToPoint(probe)>0);
    };
    space.begin();
    // The vehicle of a game takes its place before the others move.
    if(player?.body)space.insert(player.body);
    if(simulate)for(const body of activity?.bodies??[])space.insert(body);
    if(level>0 && view.height<5500 && transit.running){
      for(const run of transit.running)if(!run.cars && transit.active(run.route)){
        const bus=transit.locate(run);
        if(!view.visible(bus.x,bus.y,-bus.n,15,false))continue;
        const [l,w]=footprint('bus');
        space.insert({x:bus.x,n:bus.n,y:bus.y,ux:bus.dx,un:bus.dn,dir:run.dir,l,w,bus:true,
          speed:run.stopped?0:(run.speed??18)/3.6});
      }
    }
    if(level>0 && view.height<12000) outer: for(const path of nearby) {
      const {p,d,cls,seed,lane,heights,dir,slow,moto,flow:kind=0}=path,load=loads[kind];
      if(view.height>3600 && cls>2)continue;
      const fill=load*weights[cls];
      const phase=(seed+lane*3)%16;
      const raw=slow ? slowPhases[phase] : phases[kind][phase]*(moto ? 1.16 : 1);
      const travel=raw;
      const step=path.frame===frame-1 ? Math.max(0,travel-path.travel) : 0;
      path.travel=travel;
      const vehicles=populate(path,frame,travel,fill,lod,time,surge);
      for(const vehicle of vehicles){
        const {id}=vehicle;
        const existing=vehicle.drawn===frame-1;
        if(vehicle.rest!==undefined)continue;
        // Out of sight every fourth frame is enough.
        if(simulate && vehicle.hidden===frame-1 && !changed && (frame+id&3)){
          vehicle.lag=(vehicle.lag??0)+step;vehicle.hidden=frame;continue;
        }
        vehicle.slow??=slow;
        if(!vehicle.type)driver(vehicle,kind===1&&id%13===5?'busCoach':slow?localCarriage(roadModel(id,cls,moto,slow),p[0],p[1]):roadModel(id,cls,moto,slow));
        const type=vehicle.type;
        let advance=step+(vehicle.lag??0);
        vehicle.lag=0;
        vehicle.nextShift=vehicle.shift;
        if(existing && simulate && dt>0){
          const factor=heights?1:Math.min(activity?.slowdown(vehicle.x,-vehicle.n)??1,vehicle.wet??1);
          advance=drive(vehicle,path,space,step/dt*factor,dt,load,interval);
        }else if(!existing){
          const flow=rain*laneSpeed(load,time,phase*.87);
          vehicle.speed=slow?Math.min(flow,3.2):flow*(moto?1.16:1)*vehicle.factor;
          vehicle.check=0;
        }else if(elapsed>0)vehicle.speed=step/elapsed;
        const prevS=vehicle.s;
        let s=prevS+(vehicle.segment===undefined ? 0 : advance*dir);
        if(vehicle.exit && toExit(vehicle,path,s)<=0)s=Math.min(d.at(-1)-.00001,Math.max(.00001,vehicle.exit.from-dir*.00001));
        if(s<d[path.first] || s>=d[path.last]){vehicle.done=remaining(path,s)<=.0001;vehicle.s=s;continue;}
        let j=vehicle.segment??path.first;
        while(j+1<path.last && d[j+1]<=s)j++;
        while(j>path.first && d[j]>s)j--;
        vehicle.segment=j;
        steer(path,j,s,moto?3:5,pose);
        if(simulate)steerVehicle(vehicle,path,s,pose);
        const scale=path.fixed?1:view.scale;
        const base=heights ? deckHeight(heights[j],scale) : cls===5 ? .92 : roadLevel;
        const slope=heights ? (deckHeight(heights[j+1],scale)-base)/(d[j+1]-d[j]) : 0;
        pose.y=base+(s-d[j])*slope+(heights?0:crossing(pose.x,pose.n,true));
        pose.l=vehicle.l;pose.w=vehicle.w;
        if(!existing)vehicle.cell=undefined;
        const fresh=vehicle.fresh;vehicle.fresh=false;
        if(simulate && !existing && path.gaps?.length){
          const t=progress(path,s);
          if(path.gaps.some(g=>t>g.a && t<g.b)){vehicle.done=true;continue;}
        }
        if(fresh && watched(pose.x,pose.y+.8,-pose.n)){vehicle.done=true;continue;}
        if(!view.visible(pose.x,pose.y+.8,-pose.n,far?5+view.height*.12:5,false)){
          // Out of sight a vehicle follows its plan without looking at the others.
          vehicle.x=pose.x;vehicle.n=pose.n;vehicle.y=pose.y;vehicle.ux=pose.ux;vehicle.un=pose.un;vehicle.hidden=frame;
          if(simulate){
            choose(vehicle,path,s);
            if(vehicle.exit && toExit(vehicle,path,s)<.0001)transfers.push({vehicle,path,s});
            else arrive(vehicle,path,s);
          }else vehicle.s=s;
          continue;
        }
        // Test the road centre too. Outside lanes can extend past the width
        // of the flyover, creating duplicate traffic underneath the deck.
        if(!simulate && !heights && (reserved(pose.x,pose.n,pose.ux,pose.un) ||
          onDeck?.(pose.x+pose.un*path.off,pose.n-pose.ux*path.off,pose.ux,pose.un) ||
          onDeck?.(pose.x,pose.n,pose.ux,pose.un))){vehicle.s=s;continue;}
        let blocked,edge=false;
        if(closed){
          const {exit}=vehicle,left=exit?toExit(vehicle,path,s):Infinity;
          const turning=vehicle.join?.turn===-Math.PI||exit?.turn===-Math.PI&&left<12;
          if(closed(pose.x,pose.n,pose.y) && !turning){
            // Someone who was here before the scene makes room for it, the others stop in front.
            if(!simulate){vehicle.s=s;continue;}
            if(!existing || closed(vehicle.x,vehicle.n,vehicle.y)){vehicle.done=true;continue;}
            edge=true;
          }
          vehicle.closed=null;
          if(simulate && existing && !turning)for(const ahead of [8,15,24,34]){
            if(remaining(path,s)<=ahead)break;
            if(left<ahead)sampleLane(exit.path,Math.min(exit.path.d.at(-1),Math.max(0,exit.at+12*exit.path.dir)),probed);
            else sampleLane(path,s+ahead*dir,probed);
            if(closed(probed.x,probed.n,pose.y)){vehicle.closed=ahead-4;if(left<ahead){vehicle.closed=Math.min(ahead,left)-4;vehicle.plan=null;}break;}
          }
          vehicle.detour=vehicle.closed!=null&&vehicle.speed<.5?(vehicle.detour??0)+dt:0;
          // No way through and nobody lets them in: turn round after a while.
          if(vehicle.detour>4+id%5 && !vehicle.change && !vehicle.join){
            const back=graph.around(path,s);
            if(back){back.curve=junctionCurve(path,back);vehicle.exit=back;vehicle.stop=null;vehicle.closed=null;}
            vehicle.detour=0;
          }
        }else vehicle.closed=null;
        blocked=edge?vehicle:space.blocker(pose,vehicle,!simulate);
        // A bus keeps to its timetable. Whoever it touches drives on instead of vanishing.
        if(blocked?.bus && existing && overlaps(vehicle,blocked))blocked=null;
        if(blocked && !edge && existing && simulate && vehicle.wait>.6 && advance>0 && !heights &&
          !vehicle.change && !vehicle.stop && !path.ramp){
          // Edge away from a stationary neighbour on a tight bend only if
          // both the new footprint and the kerb allow it.
          const side=Math.sign(((pose.x-blocked.x)*-pose.un+(pose.n-blocked.n)*pose.ux)*dir);
          const shift=vehicle.shift+side*dt*.55;
          if(Math.abs(shift)<1.25 && Math.abs(path.off+dir*shift)+vehicle.w<roadWidths[cls]/2){
            pose.x-=pose.un*(shift-vehicle.nextShift)*dir;
            pose.n+=pose.ux*(shift-vehicle.nextShift)*dir;
            if(!space.blocker(pose,vehicle,false)){
              blocked=null;vehicle.nextShift=shift;
              vehicle.clearance=vehicle.mileage+5;
            }
          }
        }
        if(blocked){
          if(!existing){
            vehicle.done=true;
            continue;
          }
          if(!edge && space.locked(vehicle,blocked,dt)){
            // Let the vehicle with rear clearance yield a little, then
            // wait while the other clears. Every step is collision tested.
            const retreat=(car)=>{
              if(!car.owner || car.hold>0 || car.back>0)return false;
              let r=Math.min(2.4,car.owner.d.at(-1)-remaining(car.owner,car.s)-.1);
              const back={...car};
              while(r>.15){
                back.x=car.x-car.ux*car.dir*r;
                back.n=car.n-car.un*car.dir*r;
                if(!space.blocker(back,car,false))break;
                r*=.5;
              }
              if(r<=.15)return false;
              car.back=r;
              car.wait=0;
              return true;
            };
            if(!retreat(vehicle))retreat(blocked);
          }
          if(advance<0){vehicle.back=0;vehicle.hold=.45;}
          if(vehicle.change && vehicle.wait>.7 && Math.abs(vehicle.shift)<Math.abs(vehicle.change.offset)*.6){
            vehicle.change=null;
            vehicle.nextChange=vehicle.mileage+25;
          }
          s=prevS;
          vehicle.speed=0;vehicle.brake=true;
        }else{
          vehicle.wait=0;
        }
        const position=blocked?vehicle:pose;
        const {x,n,ux,un,y}=position,z=-n;
        if(controls && view.height<1250){
          const stop=controls.vehicle(x,-z,ux*dir,un*dir,y,!!activity);
          if(stop===false && !existing){vehicle.s=s;continue;}
          // A road with a bridge further on still stops at a light on the ground.
          if(!heights||y<2){
            vehicle.signal=typeof stop==='object'?stop:null;
            vehicle.stopDistance=typeof stop==='number'?stop:null;
          }
        }
        space.commit(vehicle,position);
        // New arrivals enter at the safe speed of their surroundings, even
        // if the camera has just moved over a stationary queue.
        if(!existing && simulate)vehicle.speed=space.pace(vehicle,vehicle.speed);
        vehicle.drawn=frame;
        if(!blocked){
          if(simulate && (vehicle.exit && toExit(vehicle,path,s)<.0001 || vehicle.change?.to)){
            transfers.push({vehicle,path,s});
          }else arrive(vehicle,path,s);
        }
        if(vehicle.emergency && sound){
          const range=Math.hypot(x-target.x,z-target.z);
          sound.siren=Math.max(sound.siren,1-range/245);
        }
        if(activity && view.height<410 && (vehicle.brake||vehicle.turn||vehicle.emergency||vehicle.stop))
          vehicleDetails(vehicle,activity.actors,time);
        vehicle.wet=1;
        if(!heights && (rain<1||flood) && view.height<500){
          const depth=depthAt(x,z,flood);
          vehicle.wet=Math.max(0,1-depth*1.85);
          if(depth>.01||rain<1)water.draw(x,y,z,Math.atan2(un*dir,ux*dir),moto,id,time,depth,vehicle.speed>.2,head.opacity-.3);
        }
        if(follow && (moto?type.startsWith('moto'):familyCars.has(type)||type==='sedan'||type==='taxi'||type==='mpvLux') && moto===follow.moto){
          const left=remaining(path,s),prev=follow.last;
          const distance=Math.hypot(x-target.x,z-target.z);
          const score=prev ? (vehicle===prev.vehicle?0:Infinity) :
            distance+Math.max(0,125-left)*2.8+(path.exits?0:120);
          if(score<best){
            best=score;
            candidate={vehicle,id,x,y,z,dx:ux*dir,dz:-un*dir,missed:0};
          }
        }
        const bajaj=type==='bajaj'||type==='bajajOrg';
        if (!vehicle.slow && sound && view.height<5000) {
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
        // A truck right behind the player would fill the whole screen.
        if(player?.eye && Math.hypot(x-player.eye.x,z-player.eye.z)<vehicle.l+3.4)continue;
        if(view.height<1250)seen.push(vehicle);
        // A tapped vehicle hops twice while it sounds its horn.
        const hop=vehicle.poke>0?Math.abs(Math.sin(vehicle.poke*7.85))*.55:0;
        if(hop)vehicle.poke-=dt;
        matrix.makeRotationY(Math.atan2(un*dir,ux*dir)).setPosition(x,y+hop,z);
        const grade=slope+(view.height<700?gradient(x,z,ux,-un):0);
        if(grade)matrix.multiply(pitch.makeRotationZ(Math.atan(grade*dir)));
        v.type=type;
        v.travel=vehicle.mileage+id%37;
        const palette=liveries[type] || (moto ? jackets : cars);
        v.color=vehicle.paint??=marked((type==='angkot'?angkotColor(p[0],-p[1]):palette[(id>>>8)%palette.length]).clone(),id>>>13);
        if(close && detail<detailLimit && !(view.eye && view.beyond(x,z,320)) && fleet.draw(v,matrix)){
          detail++;
          if(type==='semi')drawTrailer(vehicle,x,y+hop,z,ux*dir,-un*dir,grade*dir);
        }
        else {
          const im=moto || type.startsWith('becak') || bajaj ? bike : car;
          im.setColorAt(im.count,v.color);
          // The plain box of a distant vehicle still has the length of the real one.
          if(im===car&&vehicle.l>3)matrix.scale(stretch.set(vehicle.l/2.6,vehicle.l>6?1.75:1.5,1.18));
          im.setMatrixAt(im.count++,matrix);
        }
        // Bags on the roof of every third family car during the exodus.
        if(kind===1 && familyCars.has(type) && id%3===0 && view.height<300 && activity)
          activity.actors.box(x,y+(roofs[type]??1.93),z,Math.atan2(un*dir,ux*dir),1.45,.4,1.05,[0x3a6ea5,0xc56a2c,0x4f7a45,0x8a8f94][(id>>>6)%4]);
        // Two of three motorcycles carry a box or a bag behind the rider.
        else if(kind===1 && moto && id%3 && type.startsWith('moto') && view.height<260 && activity)
          activity.actors.box(x-ux*dir*.74,y+1.02,z+un*dir*.74,Math.atan2(un*dir,ux*dir),.42,.42,.5,[0xc56a2c,0x3a6ea5,0x4f7a45,0x8a8f94][(id>>>6)%4]);
        if(!hk)points.position.set(home(x),0,home(z));
        if(!vehicle.slow && head.opacity>0 && (!moto || id%2)) {
          const d=dir*(moto ? 1 : bajaj ? 1.4 : vehicle.l>3 ? vehicle.l-.55 : 2.32)/Math.sqrt(1+slope*slope);
          hp[hk++]=x-points.position.x+ux*d;hp[hk++]=y+.8+slope*d;hp[hk++]=z-points.position.z-un*d;
          hp[hk++]=x-points.position.x-ux*d;hp[hk++]=y+.8-slope*d;hp[hk++]=z-points.position.z+un*d;
        }
        if(++count>=limit)break outer;
      }
    }
    for(const move of transfers)arrive(move.vehicle,move.path,move.s);
    transfers.length=0;
    if(view.world.planes){
      while(past.length<6)past.push(new THREE.Plane());
      view.world.planes.forEach((plane,i)=>past[i].copy(plane));
    }
    if(candidate)follow.last=candidate;
    else if(follow?.last)follow.last.missed++;
    finish();
    if(sound)for(const k in heard)heard[k]=sound[k];
    shown=count;
    commitInstances(car);commitInstances(bike);
    lights.setDrawRange(0,hk/3);
    points.visible=hk>0;
    if(hk) {
      const pos=lights.attributes.position;
      pos.clearUpdateRanges();pos.addUpdateRange(0,hk);pos.needsUpdate=true;
    }
    return count;
  }
  function poke(x,z){
    const v=seen.find(v=>Math.hypot(v.x-x,v.n+z)<.6||v.hitch&&Math.hypot(v.hitch.x-x,v.hitch.z-z)<.6);
    if(!v)return;
    v.poke=.79;v.story=story(v);
    return v;
  }
  const touching=body=>space.previous.find(v=>overlaps(body,v));
  const api={head,update,setPlaces(places){space.find=placeIndex(places);},touching,player:null,addRoads,poke,names:new Set([...fleet.names,'mobil','motor','bus','busCoach','busSingle','busDouble']),
    greet:(x,z)=>activity?.actors.greet(x,z),follow:null};
  return api;
}
