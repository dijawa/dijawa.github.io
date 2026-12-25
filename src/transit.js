import { crossing, deckLift, gradient } from './relief.js';
import * as THREE from 'three';
import { createRailFleet } from './models/fleet.js';
import { commitInstances } from './viewport.js';
import { buildTransitLayer } from './transit-layer.js';
import { deckHeight } from './flyovers.js';
import { distances, roundTrack, steer } from './lanes.js';
import { passengers } from './boarding.js';
import { calendarDays, compileTrips, joinServices, timetable, tripPosition } from './timetable.js';
import { dataUrl } from './data-base.js';

export const modes = {krl:'KRL', mrt:'MRT', lrt:'LRT', whoosh:'Whoosh', kai:'KA lokal dan jarak jauh', tj:'TransJakarta',bus:'Bus kota',air:'Pesawat'};

export async function loadTransit() {
  const response=await fetch(dataUrl('data/transit.bin.gz?v=6'));
  if(!response.ok) throw Error('Gagal memuat jaringan transportasi');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}

// The GTFS traces run beside the model in places. Use the two lanes of
// the east-west skyway between the portals, retaining the stop sequence.
function alignBusway(path,sections) {
  const p=path.points, left=sections[0][0], right=sections.at(-1)[0];
  const start=p.findIndex((x,i)=>i%2===0 && x>left && x<right);
  if(start<2)return;
  let end=start;
  while(end<p.length && p[end]>left && p[end]<right)end+=2;
  const dir=p[start-2]<left ? 1 : -1;
  const lane=sections.map(([x,n,,dx,dn])=>[x+dir*dx*.45,n+dir*dn*.45]);
  if(dir<0)lane.reverse();
  path.points=[...p.slice(0,start),...lane.flat(),...p.slice(end)];
  const length=pts=>{
    let d=0;
    for(let i=2;i<pts.length;i+=2)d+=Math.hypot(pts[i]-pts[i-2],pts[i+1]-pts[i-1]);
    return d;
  };
  const before=length(p.slice(0,start)), old=length(p.slice(start-2,end+2));
  const change=length(path.points)-length(p);
  for(const call of path.calls)call[1]+=change*THREE.MathUtils.clamp((call[1]-before)/old,0,1);
}

function readPoints(pts) {
  for(let i=2;i<pts.length;i++)pts[i]+=pts[i-2];
  for(let i=0;i<pts.length;i++)pts[i]/=10;
  return pts;
}

export function joinTracks(tracks,order) {
  const out=[];
  for(const i of order){
    const p=tracks[i<0?~i:i];
    // Neighbours share their end point.
    if(i>=0)for(let k=out.length?2:0;k<p.length;k++)out.push(p[k]);
    else for(let k=p.length-(out.length?4:2);k>=0;k-=2)out.push(p[k],p[k+1]);
  }
  return out;
}

// A path of its own, or with `along` a part of a line that is already there.
function prepareRoute(route,stops,tracks,flyovers,routes) {
  route.runs=[];
  route.deck=flyovers.find(p=>p.corridor===route.id)?.sections;
  for(const path of route.paths) {
    if(path.along){
      // Whole points of the other path, with room for a train beyond both ends.
      const {route:id,index=0,from,to}=path.along,source=routes.find(r=>r.id===id).paths[index];
      const a=source.move(from),b=source.move(to),{dist}=source;
      const first=Math.max(0,dist.findLastIndex(d=>d<a-420)),last=dist.findIndex(d=>d>b+420);
      path.points=source.points.slice(first*2,last<0?undefined:last*2+2);
      path.rail=true;
      for(const call of path.calls)call[1]=source.move(call[1])-dist[first];
      delete path.along;
    }
    if(path.deltas){
      path.points=readPoints(path.deltas);
      delete path.deltas;
    }
    if(path.tracks){
      path.points=joinTracks(tracks,path.tracks);
      delete path.tracks;
    }
    if(route.deck)alignBusway(path,route.deck);
    if(route.mode!=='tj'&&route.mode!=='bus'&&!path.rail) {
      const {points,move}=roundTrack(path.points);
      path.points=points;path.move=move;path.rail=true;
      for(const call of path.calls)call[1]=move(call[1]);
    }
    const dist=path.dist=distances(path.points);
    path.length=dist.at(-1);
    route.indexDeck?.(path);
    for(const [key,at] of path.calls) {
      const stop=stops[key];
      if(!stop.routes.includes(route))stop.routes.push(route);
      const point=samplePath(path,at,{});
      const y=elevation(route,point.x,point.n);
      if(!stop.anchor || ((route.mode==='tj'||route.mode==='bus') && y>stop.anchor.y))stop.anchor={...point,y};
    }
    route.runs.push(...compileTrips(route,path,stops));
  }
}

// Lines that load later. They bring stops, and times of their own.
export function addRoutes(data,{stops,routes}) {
  const fresh={};
  for(const [id,stop] of Object.entries(stops))if(!data.stops[id])
    fresh[id]=data.stops[id]=Object.assign(stop,{id,routes:[]});
  for(const route of routes)prepareRoute(route,data.stops,[],[],data.routes);
  data.routes.push(...routes);
  return fresh;
}

export function prepareNetwork(data,flyovers=[]) {
  if(![3,4,5].includes(data.version))throw Error('Versi jaringan transportasi tidak didukung');
  // Routes on the same railway share its pieces, ~i runs piece i backwards.
  const tracks=(data.tracks??[]).map(readPoints);
  delete data.tracks;
  for(const [id,stop] of Object.entries(data.stops)) Object.assign(stop,{id,routes:[]});
  for(const route of data.routes)prepareRoute(route,data.stops,tracks,flyovers,data.routes);
  joinServices(data.routes.filter(r=>r.mode==='kai').flatMap(r=>r.runs));
  return data;
}

export function samplePath(path,s,out,bus=false) {
  const {points:p,dist:d}=path;
  let a=0,b=d.length-1;
  while(b-a>1) {
    const m=(a+b)>>1;
    if(d[m]<=s)a=m;else b=m;
  }
  // A bus turns over its wheelbase, a carriage between its two bogies.
  if(bus||path.rail){
    steer({p,d},a,s,bus?6:7,out);
    out.dx=out.ux;out.dn=out.un;
    return out;
  }
  const length=d[b]-d[a] || 1;
  out.dx=(p[b*2]-p[a*2])/length;
  out.dn=(p[b*2+1]-p[a*2+1])/length;
  out.x=p[a*2]+out.dx*(s-d[a]);
  out.n=p[a*2+1]+out.dn*(s-d[a]);
  return out;
}

export function elevation(route,x,n,scale=1) {
  const smooth=THREE.MathUtils.smoothstep;
  if(route.mode==='bus')return 1.32+route.rise(x,n);
  if(route.mode==='tj') {
    if(route.deck) {
      const p=route.deck;
      if(x<p[0][0])return 1.32+smooth(x,-12300,-11800)*
        (10+(deckHeight(p[0][2],scale)-11.2)*smooth(x,p[0][0]-230,p[0][0]));
      if(x>p.at(-1)[0])return 1.32;
      let a=0,b=p.length-1;
      while(b-a>1) {
        const mid=(a+b)>>1;
        if(p[mid][0]<x)a=mid;else b=mid;
      }
      const t=(x-p[a][0])/(p[b][0]-p[a][0]);
      return THREE.MathUtils.lerp(deckHeight(p[a][2],scale),deckHeight(p[b][2],scale),t)+.12;
    }
    if(route.id==='tj:13')return 1.32+10*smooth(x,-12300,-11800)*(1-smooth(x,-520,-120));
    return 1.32;
  }
  if(route.mode==='lrt')return 13.8;
  // A viaduct all the way, also inside the hills. Only the tunnel under the toll
  // road east of Halim goes below the ground.
  if(route.mode==='whoosh')return 12.6-24.6*smooth(x,6150,7350)*(1-smooth(x,9450,10650));
  if(route.mode==='mrt')return 13-25*smooth(n,-6140,-5560);
  // The upper deck of Cirahong, high above the river.
  if(route.mode==='kai'){const lift=crossing(x,n)+deckLift(x,n);if(lift)return 1.53+lift;}
  // Central elevated line through Gambir. Other suburban tracks are at grade.
  if(route.id==='krl:bogor'||route.id==='krl:nambo'||route.id.startsWith('kai:gambir')||route.id==='kai:parahyangan') {
    return 1.53+10*smooth(n,-2980,-2570)*(1-smooth(n,3870,4260));
  }
  return 1.53;
}

export function createTransit(world,view,data) {
  const state={mode:'',route:'',revision:0,tracked:null};
  function track(run) {
    if(state.tracked===run)return;
    state.tracked=run;
    panel.onTrack?.(run);
  }
  const active=r=>state.route ? r.id===state.route : !state.mode || r.mode===state.mode;
  const filter=(mode,route='')=>{
    track(null);
    state.mode=mode;
    state.route=route;
    state.revision++;
    state.dirty=true;
  };
  const labelOf=stop=>{
    const bus=(stop.routes[0].mode==='tj'||stop.routes[0].mode==='bus'), a=stop.anchor;
    const prefix=bus ? 'Halte' : [...new Set(stop.routes.map(r=>r.mode==='kai' ? 'KA' : modes[r.mode]))].join(' · ');
    return {name:prefix+' '+stop.name,kind:bus?'busway':'station',rank:bus?2:1,
      x:stop.x,y:Math.max(1,a.y)+(bus?6:12),z:-stop.n,stop};
  };
  const labels=Object.values(data.stops).map(labelOf);
  buildTransitLayer(world,view,data,active,state,elevation);
  const coach=createRailFleet(world);
  const meshes=new Set(), running=[], markers=[];
  const schedules=[timetable(data.routes)];
  const p={}, matrix=new THREE.Matrix4(), pitch=new THREE.Matrix4(), vehicle={type:'bus',i:2,color:new THREE.Color('#228bcc')};
  function consist(series,count) {
    return Array.from({length:count},(_,j)=>{
      const mesh=coach(series,j,count);
      meshes.add(mesh);
      return mesh;
    });
  }
  function equip(route) {
    const lrt=route.mode==='lrt', bus=(route.mode==='tj'||route.mode==='bus');
    // Between Yogyakarta and Palur run the same electric units as in Jakarta.
    route.unit=route.mode!=='kai'||route.id==='kai:palur';
    const count=lrt ? (route.id==='lrt:jakarta'?2:6) : route.mode==='mrt'?6 : route.id==='kai:wonogiri'?3 : route.cars??8;
    const series=route.id==='kai:palur'?undefined:({mrt:6,lrt:7,whoosh:8,kai:route.id.startsWith('kai:gambir')?3:4})[route.mode];
    const sets=bus?[]:route.wagons?[route.wagons(coach).map(mesh=>(meshes.add(mesh),mesh))]:series===undefined?[0,1,2].map(i=>consist(i,count)):[consist(series,count)];
    route.runs.forEach((run,i)=>{
      run.cars=bus?null:sets[i%sets.length];
      run.spacing=route.spacing??(lrt?18.5:route.mode==='whoosh'?25.4:20.5);
    });
  }
  data.routes.forEach(equip);

  // Lines of src/models/angkutan/, once they are here. Returns the new labels.
  function extend(extra) {
    const stops=addRoutes(data,extra),{routes}=extra;
    routes.forEach(equip);
    schedules.push(timetable(routes));
    buildTransitLayer(world,view,{stops,routes},active,state,elevation);
    const fresh=Object.values(stops).map(labelOf);
    labels.push(...fresh);
    state.revision++;
    state.dirty=true;
    panel.onExtend?.();
    return fresh;
  }

  let now=0,days,calendarKey;
  function setClock(minutes,day,live,date=Date.now()) {
    const key=live || day==='today' ? Math.floor((date+7*3600000)/86400000) : day;
    if(key!==calendarKey) {
      calendarKey=key;
      days=calendarDays(day,live,data.holidays,date);
    }
    now=minutes*60;
    running.length=0;
    const visit=(run,t)=>{
      tripPosition(run,t,run);
      run.atTime=t-run.shift;
      running.push(run);
    };
    for(const each of schedules)each(now,days,visit);
    // A train driven in a game replaces the services around it.
    const guest=panel.guest;
    if(guest){
      for(let i=running.length;i--;)if(guest.clears(running[i]))running.splice(i,1);
      running.push(guest);
    }
    if(state.tracked && !running.includes(state.tracked)){
      const {next}=state.tracked;
      if(!running.includes(next))track(null);
      else {
        // Same train under its next number, on a route of its own.
        if(state.route)panel.choose?.(next);
        track(next);
      }
    }
    panel.tick?.(Math.floor(now),days[0]);
  }
  function current(route,direction) {
    const tracked=state.tracked;
    if(tracked?.route===route && (!tracked.calls || tracked.direction===direction))return tracked;
    let best=null,score=-Infinity;
    for(const s of running) {
      if(s.route!==route || (s.calls && s.direction!==direction))continue;
      samplePath(s.path,s.distance,p);
      const y=elevation(route,p.x,p.n,view.scale);
      const rank=(y<1?-100000:0)+(s.stopped?-5000:0)-Math.hypot(p.x,p.n);
      if(rank>score) { score=rank;best=s; }
    }
    return best;
  }
  function locate(s) {
    if(!s)return null;
    samplePath(s.path,s.distance,p,!s.cars);
    // Follow the centre of the consist on its own track.
    const off=s.cars?s.dir*2.05:0;
    const x=p.x-p.dn*off, n=p.n+p.dx*off;
    return {...p,x,n,y:Math.max(1,elevation(s.route,x,n,view.scale)),bus:!s.cars};
  }
  function nextRun(route,direction) {
    let best;
    for(const run of route.runs) {
      if(run.direction!==direction || (run.day!=='daily' && run.day!==days[0]))continue;
      if(run.start>now && (!best || run.start<best.start))best=run;
    }
    return best;
  }

  function update(dt,fleet,actors,shut) {
    markers.length=0;
    for(const mesh of meshes)mesh.count=0;
    for(const s of running) {
      const {path,route,cars,spacing,dir,distance}=s, bus=!cars;
      if(!active(route) || view.height>(bus?5500:16000))continue;
      samplePath(path,distance,p,bus);
      const centerY=elevation(route,p.x,p.n,view.scale);
      if(!view.visible(p.x,Math.max(2,centerY),-p.n,bus?15:Math.max(110,cars.length*spacing/2+30),false))continue;
      if(s.calls && s!==panel.guest && (centerY>=1 || state.mode==='mrt')) {
        s.x=p.x-p.dn*(bus?0:dir*2.05);
        s.z=-p.n-p.dx*(bus?0:dir*2.05);
        s.y=Math.max(1,centerY)+5;
        markers.push(s);
      }
      const count=bus?1:cars.length;
      for(let i=0;i<count;i++) {
        // Extrapolate the tangent at terminals so the full consist stays
        // centered on the scheduled platform, including short turns.
        const at=distance+dir*((count-1)/2-i)*spacing;
        if(!bus)samplePath(path,at,p);
        const off=bus ? 0 : dir*2.05;
        const x=p.x-p.dn*off,n=p.n+p.dx*off;
        const y=elevation(route,x,n,view.scale);
        if(y<1 || !view.visible(x,y+2,-n,12,false) || bus&&y<4&&shut?.(x,-n))continue;
        // The last car of a multiple unit has its cab at the other end.
        const back=!bus&&i===count-1&&route.unit?Math.PI:0;
        matrix.makeRotationY(Math.atan2(dir*p.dn,dir*p.dx)+back).setPosition(x,y,-n);
        if(!bus&&view.height<1500){
          const rise=gradient(x,-n,p.dx,-p.dn,route.mode==='kai');
          matrix.multiply(pitch.makeRotationZ(Math.atan(rise*dir*(back?-1:1))));
        }
        if(actors&&s.stopped&&!route.wagons&&view.height<240){
          const stop=data.stops[path.calls[s.call.index][0]];
          passengers(actors,s,stop,x,y,-n,Math.atan2(dir*p.dn,dir*p.dx),i);
        }
        if(bus)fleet.draw(route.vehicle??vehicle,matrix);
        else {
          const mesh=cars[i];
          if(mesh.count<mesh.instanceMatrix.count)mesh.setMatrixAt(mesh.count++,matrix);
        }
      }
    }
    for(const mesh of meshes)commitInstances(mesh);
  }
  const panel={guest:null,data,labels,markers,running,state,track,filter,active,setClock,update,locate,current,nextRun,extend};
  return panel;
}
