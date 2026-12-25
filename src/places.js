import { liftAt } from './relief.js';
import { view as size } from './view-size.js';
import * as THREE from 'three';
import { clockText, serviceName } from './timetable.js';
import { dataUrl } from './data-base.js';

export const categories = {
  office: ['Perkantoran', '#8dd8ff'], station: ['Stasiun', '#ffd478'],
  busway: ['Halte bus', '#76def5'],
  mall: ['Mal', '#ffadcb'], food: ['Restoran dan kafe', '#ff9f6b'], fuel: ['SPBU dan SPBG', '#ff6b6b'], apartments: ['Apartemen dan rusun', '#cfb7ff'],
  market: ['Pasar', '#ffbc83'], hotel: ['Hotel', '#a3eeee'],
  park: ['Taman', '#a3ed98'], culture: ['Wisata dan budaya', '#f8e6a1'],
  health: ['Rumah sakit', '#ff8d87'], campus: ['Kampus', '#aabbff'],
  transit: ['Terminal dan dermaga', '#ffc166'], landmark: ['Kawasan dan ikon', '#d6ef57']
};

export async function loadPlaces() {
  const response = await fetch(dataUrl('data/places.bin.gz'));
  if (!response.ok) throw Error('Gagal memuat lokasi Jabodetabek');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}

// Kelompokkan sekali. Hanya petak di depan kamera yang perlu diproyeksikan.
export function spatialIndex(rows) {
  const grid = new Map();
  for (const row of rows) {
    const key = Math.floor(row.x / 600) + ',' + Math.floor(row.z / 600);
    if (!grid.has(key)) grid.set(key, {box:new THREE.Box3(), items:[]});
    const cell = grid.get(key);
    cell.items.push(row);
    cell.box.expandByPoint(row);
  }
  return [...grid.values()];
}

const types = {
  'PGN Pusat':'office', 'Gedung DPR/MPR':'office', 'Stasiun Gambir':'station',
  'Pasar Tanah Abang':'market', 'Pasar Senen':'market', 'Lapangan Banteng':'park',
  'Taman Suropati · Menteng':'park', 'Gelora Bung Karno':'culture', 'Taman Mini':'culture',
  'Ragunan':'culture', 'Monas':'culture'
};
// Labels of whole districts never name a single building.
export const singles=new Set(['Masjid Istiqlal','Katedral Jakarta','Bundaran HI']);
const regionalNames=new Set(['Jakarta','Kota Bogor','Kota Tangerang','Serpong','Depok','Kota Bekasi',
  'Cibinong','Cikarang','Rangkasbitung','Pulau Pramuka','Pulau Sebira']);

// Keep moving labels separate from the cached spatial index of fixed places.
function vehicleLabels(wrap,transit,places) {
  const pool=[], point=new THREE.Vector3();
  const release=document.getElementById('releaseCamera');
  const cgkBody=document.getElementById('cgkBody');
  const stop=()=>transit.trackedFlight?.()?transit.releaseFlight():transit.track(null);
  release.onclick=stop;
  const compact=s=>s.replace(/ (Bank Syariah Indonesia|Bank Jakarta|Summarecon Mall|Headquarters|Indomaret|Mastercard|BCA|TUKU|VISA)$/,'');
  return (view,enabled,category)=>{
    const w=size.w,h=size.h, {mode:focused,tracked}=transit.state;
    const flight=transit.trackedFlight?.();
    const candidates=[], placed=[];
    function offer(run,air){
      const p=air?run.pose:run;
      const following=air?run.id===flight?.id:run===tracked;
      if(air&&!following){
        if(focused&&focused!=='air'||transit.state.route&&transit.state.route!==run.routeId&&transit.state.route!==run.toId)return;
        if(!focused&&category&&category!=='transit')return;
      }
      point.set(p.x,air?p.y+5+liftAt(p.x,p.z):p.y,p.z).applyMatrix4(view.previous);
      const x=Math.round((1+point.x)*w/2),y=Math.round((1-point.y)*h/2);
      if(Math.abs(point.z)>1 || x<12 || x>w-12 || y<92 || y>h-(w<=980?142:96))return;
      const width=Math.min(w-16,302);
      const left=Math.max(8,Math.min(w-8-width,x-width/2));
      if(air&&!following&&run.routeId==='air:cgk'&&left+width>w-360&&(!cgkBody.hidden||y<190))return;
      if(y<(focused?173:134) && (left<320 || left+width>w-180))return;
      candidates.push({run,x,y,left,width,air,following,score:following?-1:point.x**2+point.y**2});
    }
    if(enabled && view.height<(focused?6500:1700)){
      for(const run of transit.markers){
        if(!focused && category && category!==(run.cars?'station':'busway'))continue;
        offer(run,false);
      }
      for(const run of transit.cgkPlanes)offer(run,true);
      for(const run of transit.regionalPlanes)offer(run,true);
    }
    candidates.sort((a,b)=>a.score-b.score);
    for(const c of candidates) {
      if(placed.some(p=>p.left<c.left+c.width+8 && c.left<p.left+p.width+8 && Math.abs(p.y-c.y)<72))continue;
      const {run:r,x,y,left,width,air,following}=c, i=placed.length;
      placed.push(c);
      if(!pool[i]) {
        const el=document.createElement('div');
        el.className='vehicle-label';
        el.innerHTML='<div><b></b><span></span></div><div><time></time><span></span><strong></strong></div>'+
          '<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/></svg><span></span></button>';
        el.lastChild.onclick=()=>{
          if(el.following)stop();
          else if(el.run.follow)el.run.follow();
          else transit.follow(el.run);
        };
        wrap.append(el);
        pool.push(el);
      }
      // Keep a moving button on the same DOM node when priorities change.
      const slot=pool.findIndex((el,j)=>j>=i && el.run===r);
      if(slot>i)[pool[i],pool[slot]]=[pool[slot],pool[i]];
      const el=pool[i], [top,info,button]=el.children;
      el.hidden=false;
      el.style.width=width+'px';
      el.style.transform='translate('+left+'px,'+(y-66)+'px)';
      el.style.setProperty('--pin',x-left+'px');
      if(el.run!==r || el.following!==following) {
        el.following=following;
        el.classList.toggle('following',following);
        button.lastChild.textContent=following?'Lepas':'Ikuti';
        const name=air?r.number:serviceName(r);
        button.setAttribute('aria-label',button.lastChild.textContent+' '+name+(air?'':' ke '+r.to));
        el.run=r;
        el.dataset.tripId=r.id;
        el.dataset.routeId=air?r.routeId:r.route.id;
        el.style.setProperty('--route',air?r.color:r.route.color);
        top.firstChild.textContent=name;
        top.lastChild.textContent=air?r.summary:compact(r.from)+' → '+compact(r.to);
      }
      const value=air?r.pose.speed:r.speed;
      const speed=value==null?'':Math.round(value)+(document.documentElement.lang==='en'?' km/h':' km/jam');
      if(info.lastChild.textContent!==speed)info.lastChild.textContent=speed;
      if(air){
        const altitude=r.pose.altitudeFt!=null&&r.pose.height>5?' '+Math.round(r.pose.altitudeFt/100)*100+' ft':'';
        if(el.call!==r||el.phase!==r.pose.phase||el.altitude!==altitude){
          el.altitude=altitude;
          el.call=r;el.phase=r.pose.phase;
          info.firstChild.textContent=r.time;
          info.children[1].textContent=r.pose.phase+altitude;
        }
      }else if(el.call!==r.call || el.stopped!==r.stopped) {
        el.call=r.call; el.stopped=r.stopped;
        const t=r.stopped?r.call.depart:r.call.scheduledArrival;
        info.firstChild.textContent=(r.cars?'':'≈ ')+clockText(t+r.shift);
        info.children[1].textContent=(r.stopped?'Di ':'→ ')+compact(r.call.name);
      }
      if(placed.length>=(focused?12:5))break;
    }
    for(let i=placed.length;i<pool.length;i++)pool[i].hidden=true;
    // Keep the exit reachable even underground, zoomed out or with labels off.
    const current=flight||tracked;
    release.hidden=!current || placed.some(p=>p.following);
    if(!release.hidden && release.run!==current) {
      release.run=current;
      release.firstElementChild.textContent=flight?flight.number:serviceName(tracked) || 'KA jarak jauh';
    }
    for(const [r,el] of places)el.hidden=placed.some(p=>Math.abs(p.left+p.width/2-r.left)<(p.width+r.width)/2+5 &&
      r.top>p.y-71 && r.top<p.y+24);
  };
}

export function createLabels(landmarks, places, wrap, filter, go, transit) {
  for (const [key,[label]] of Object.entries(categories)) filter.add(new Option(label, key));
  const rows = landmarks.filter(([name])=>name!=='Stasiun Gambir').map(([name,p,d]) => ({name,x:p.x,y:p.y,z:p.z,d,kind:types[name] || 'landmark',rank:0}));
  rows.push(...transit.labels);
  const cells = new Set(spatialIndex(rows));
  function addPlaces(items) {
    const extra=spatialIndex(items.filter(([name,,,kind])=>kind!=='station'||name==='Stasiun Jakarta Gudang')
      .map(([name,x,z,kind,rank,y])=>({name,x,y,z,kind,rank})));
    for(const cell of extra)cells.add(cell);
    return ()=>{for(const cell of extra)cells.delete(cell);};
  }
  addPlaces(places);
  const addStops=rows=>{for(const cell of spatialIndex(rows))cells.add(cell);};
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = '600 11px system-ui';
  const shown = new Map();
  const vehicles=vehicleLabels(wrap,transit,shown);
  const point = new THREE.Vector3();
  let previous = null;
  function update(view, changed, enabled, events) {
    const category = filter.value;
    const w = size.w, h = size.h;
    const focused = transit.state.mode || transit.state.route;
    // The name of a stadium would hang in front of the show inside it.
    const shows = events ? [...events.active].filter(s=>s.kind==='laga'||s.kind==='konser') : [];
    const key = [enabled,category,w,h,transit.state.revision,shows.map(s=>s.id)].join('/');
    if (!changed && key === previous) return vehicles(view,enabled,category);
    previous = key;
    const candidates = [];
    const scale = view.height * Math.min(1, 780/h);
    const limit = scale < 420 ? 4 : scale < 1250 ? 3 : scale < 2400 ? 2 : scale < 5500 ? 1 : 0;
    if (enabled) for (const cell of cells) {
      if (!view.tall.intersectsBox(cell.box) && !view.world.intersectsBox(cell.box)) continue;
      for (const r of cell.items) {
        if (!r.stop && shows.some(s=>Math.hypot(r.x-s.x,r.z-s.z)<150)) continue;
        if (focused) {
          if(!r.stop || !r.stop.routes.some(transit.active))continue;
        } else {
          // At platform level the moving vehicle label already names the stop.
          if(!category&&r.stop&&view.height<60)continue;
          if(category ? r.kind!==category : r.rank>limit)continue;
          if(!category && view.height>40000 && !regionalNames.has(r.name))continue;
          if(view.height<=40000 && r.name==='Jakarta')continue;
        }
        point.set(r.x,r.y * (r.stop ? 1 : view.scale)+liftAt(r.x,r.z),r.z).applyMatrix4(view.previous);
        if (Math.abs(point.z)>1 || Math.abs(point.x)>1 || Math.abs(point.y)>1) continue;
        const x = (point.x+1)*w/2, y = (1-point.y)*h/2;
        r.width ??= Math.min(202,Math.ceil(measure.measureText(r.name).width)+30);
        const half = r.width/2 + 5;
        if (x < half || x > w-half || y < 28 || y > h-15 ||
            (y < (focused ? 128 : 88) && (x-half < 315 || x+half > w-195)) ||
            (y > h-(w<=980 ? 165 : 113) && Math.abs(x-w/2)<half+(w<=980 ? 205 : 395)) ||
            (y > h-(w<=980 ? 295 : 205) && (x-half<180 || x+half>w-78))) continue;
        r.left=x; r.top=y;
        r.score = r.rank*3 + point.x**2 + point.y**2;
        candidates.push(r);
      }
    }
    candidates.sort((a,b)=>a.score-b.score);
    const placed = [];
    const max = Math.min(36,Math.max(8,Math.floor(w*h/39000)));
    for (const r of candidates) {
      if (placed.some(p=>Math.abs(p.left-r.left)<(p.width+r.width)/2+9 && Math.abs(p.top-r.top)<31)) continue;
      placed.push(r);
      let el = shown.get(r);
      if (!el) {
        el = document.createElement('button');
        el.className = 'tag';
        if(r.stop)el.dataset.stopId=r.stop.id;
        const span = document.createElement('span');
        span.textContent = r.name;
        el.append(span);
        const [title,color] = categories[r.kind];
        el.title = title+' · '+r.name;
        el.style.setProperty('--dot',r.stop?.routes[0].color || color);
        el.onclick = () => go(r);
        shown.set(r,el);
        wrap.append(el);
      }
      el.style.transform = 'translate(-50%,-100%) translate('+Math.round(r.left)+'px,'+Math.round(r.top)+'px)';
      if (placed.length >= max) break;
    }
    for (const [r,el] of shown) if (!placed.includes(r)) {
      el.remove();
      shown.delete(r);
    }
    vehicles(view,enabled,category);
  }
  // The place inside an outline, or else the closest one within reach.
  function at(inside,x,z,reach,area=false) {
    let best=null,score=Infinity;
    for(const cell of cells) {
      const {min,max}=cell.box;
      if(x<min.x-400||x>max.x+400||z<min.z-400||z>max.z+400)continue;
      for(const r of cell.items) {
        if(!area&&r.d&&!r.stop&&r.kind==='landmark'&&!singles.has(r.name))continue;
        const d=Math.hypot(r.x-x,r.z-z);
        const s=inside(r.x,r.z)?r.rank-1000+d/1000:d<reach?d:Infinity;
        if(s<score){score=s;best=r;}
      }
    }
    return best;
  }
  return Object.assign(update,{addPlaces,addStops,at});
}
