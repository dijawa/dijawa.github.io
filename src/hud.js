import { view as size } from './view-size.js';
import * as THREE from 'three';
import { setupRegionPicker } from './region-picker.js';
import { setupCityAudio } from './city-audio.js';
import { jakartaDate, todayMode } from './timetable.js';
import { icon } from './icons.js';

const $ = id => document.getElementById(id);
const dateLabel=new Intl.DateTimeFormat('id-ID',{
  timeZone:'Asia/Jakarta',weekday:'short',day:'numeric',month:'short',year:'numeric'
});
const dayNames={work:'Hari kerja',friday:'Jumat',weekend:'Akhir pekan',cfd:'CFD'};
let lastDate, today, lastMode;
export function updateDay(selected,minutes,holidays,now) {
  const key=Math.floor((now+7*3600000)/86400000);
  if(key!==lastDate){
    lastDate=key;
    today=jakartaDate(now,holidays);
    $('todayDate').textContent=dateLabel.format(now)+' WIB';
    lastMode=null;
  }
  const mode=todayMode(today,minutes);
  if(mode!==lastMode){
    lastMode=mode;
    $('todayMode').textContent=today.holiday && mode==='weekend' ? 'Hari libur' : dayNames[mode];
  }
  return selected==='today' ? mode : selected;
}

export function setupPanel(state, stopFollowing) {
  document.querySelectorAll('[data-icon]').forEach(b => icon(b, b.dataset.icon));
  setupRegionPicker();
  const ui=$('ui'), atlas=$('mapbox');
  let active=null;
  function sheet(trigger) {
    if(active){
      $(active.getAttribute('aria-controls')).hidden=true;
      active.setAttribute('aria-expanded','false');
    }
    active=trigger;
    document.body.classList.toggle('sheet-open',!!trigger);
    if(trigger){
      trigger.setAttribute('aria-expanded','true');
      $(trigger.getAttribute('aria-controls')).hidden=false;
    }
  }
  function mapSize(expanded){
    atlas.classList.toggle('expanded',expanded);
    $('mapLinks').hidden=!expanded;
    const toggle=$('mapToggle');
    toggle.title=expanded?'Perkecil peta':'Perbesar peta';
    toggle.setAttribute('aria-expanded',expanded);
    icon(toggle,expanded?'shrink':'expand');
  }
  $('mapToggle').onclick=()=>{
    sheet(null);
    mapSize(!atlas.classList.contains('expanded'));
  };
  atlas.addEventListener('click',e=>{
    if($('mapToggle').contains(e.target)) return;
    sheet(null);
    if(atlas.classList.contains('expanded')) mapSize(false);
  });
  for(const trigger of ui.querySelectorAll('#body [aria-controls]')){
    const panel=$(trigger.getAttribute('aria-controls'));
    const close=document.createElement('button');
    close.className='dismiss';
    close.title='Tutup '+trigger.textContent.toLowerCase();
    icon(close,'close');
    panel.prepend(close);
    close.onclick=()=>{ sheet(null); trigger.focus(); };
    trigger.onclick=e=>{
      mapSize(false);
      sheet(active===trigger?null:trigger);
      if(active && e.detail===0) panel.querySelector('button:not(.dismiss)').focus();
    };
  }
  document.addEventListener('pointerdown',e=>{
    if(active && !ui.contains(e.target)) sheet(null);
    if(atlas.classList.contains('expanded') && !atlas.contains(e.target)) mapSize(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape') return;
    if(active){
      const trigger=active;
      sheet(null);
      trigger.focus();
    } else if(atlas.classList.contains('expanded')){
      mapSize(false);
      $('mapToggle').focus();
    } else stopFollowing();
  });
  $('collapse').onclick = () => {
    sheet(null);
    const compact=ui.classList.toggle('min');
    document.body.classList.toggle('compact',compact);
    $('collapse').setAttribute('aria-expanded',!compact);
    $('collapse').title=compact?'Buka panel':'Ringkas panel';
    $('collapse').setAttribute('aria-label',$('collapse').title);
  };
  // Sinkronkan status tombol yang juga dapat diubah dari pengaturan kamera.
  const syncPressed=button=>button.setAttribute('aria-pressed',button.classList.contains('on'));
  const observer=new MutationObserver(changes=>{
    for(const change of changes) syncPressed(change.target);
  });
  for(const button of ui.querySelectorAll('.choices button,.switch,#live')){
    syncPressed(button);
    observer.observe(button,{attributes:true,attributeFilter:['class']});
  }
  $('density').addEventListener('input',e=>{
    $('dval').value=e.target.value+'%';
    for(const b of $('trafficPresets').children)b.classList.toggle('on',b.dataset.level===e.target.value);
  });
  group('trafficPresets',({level})=>{
    $('density').value=level;
    $('density').dispatchEvent(new Event('input'));
  });
  function group(id, select) {
    $(id).onclick = e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      for (const b of $(id).children) b.classList.toggle('on', b === btn);
      select(btn.dataset);
    };
  }
  function clock(mode) {
    state.clock = mode;
    $('weatherNow').hidden = mode==='live';
    $('live').classList.toggle('on', mode === 'live');
    $('play').title = mode === 'paused' ? 'Jalankan waktu' : 'Jeda waktu';
    icon($('play'), mode === 'paused' ? 'play' : 'pause');
  }
  $('play').onclick = () => clock(state.clock === 'paused' ? 'play' : 'paused');
  $('live').onclick = () => clock(state.clock === 'live' ? 'paused' : 'live');
  $('weatherNow').onclick = () => clock('live');
  $('time').addEventListener('input', () => clock('paused'));
  group('speeds', ({speed}) => { state.speed = +speed; clock('play'); });
  group('weather', ({mode}) => {
    state.weather=mode;
    $('weatherDetails').hidden=mode!=='realtime';
    if (mode!=='realtime') $('weatherSummary').textContent='Ikuti lokasi kamera dan waktu WIB';
    icon($('climate'),mode);
  });
  group('weatherSource', ({source}) => { state.weatherSource=source; });
  group('days', ({mode}) => { state.day = mode; });
  for (const id of ['wind','pointer','ortho']) {
    $(id).onclick = () => {
      state[id] = $(id).classList.toggle('on');
    };
  }

  const audio=setupCityAudio(icon);
  // The filled part of each slider follows its value.
  for(const range of document.querySelectorAll('input[type=range]:not(#time)')){
    const fill=()=>range.style.setProperty('--fill',100*(range.value-range.min)/(range.max-range.min)+'%');
    range.addEventListener('input',fill);
    fill();
  }
  return audio;
}

export function reportWeather(reading,live,loading,{source,area,backup}) {
  const bmkg=source==='bmkg';
  let summary=loading?'Memuat cuaca…':'Cuaca tidak tersedia';
  let timing=loading?'Lokasi kamera':'Menunggu data cuaca';
  if (reading) {
    const parts=[reading.name];
    if (Number.isFinite(reading.temperature)) parts.push(Math.round(reading.temperature)+' °C');
    if (Number.isFinite(reading.wind)) parts.push('Angin '+Math.round(reading.wind)+' km/jam');
    summary=parts.join(' · ');
    timing=(live && !bmkg?'Terkini':'Prakiraan')+' · '+reading.time+' WIB';
  }
  const link=$('weatherLink');
  const href=bmkg ? (area ? 'https://www.bmkg.go.id/cuaca/prakiraan-cuaca/'+area.code :
    'https://www.bmkg.go.id/data/prakiraan-cuaca') : 'https://open-meteo.com/';
  if(link.href!==href) link.href=href;
  const provider=bmkg?'BMKG':'Open-Meteo';
  const credit=backup?'Cadangan':'Data';
  const location=area?' · '+area.name:'';
  if(link.textContent!==provider) link.textContent=provider;
  if($('weatherCredit').textContent!==credit) $('weatherCredit').textContent=credit;
  if($('weatherArea').textContent!==location) $('weatherArea').textContent=location;
  if ($('weatherSummary').textContent!==summary) $('weatherSummary').textContent=summary;
  if ($('weatherTime').textContent!==timing) $('weatherTime').textContent=timing;
}

export function navigation(data, labels, controls, state, coordinates, go) {
  const map = $('map'), base = document.createElement('canvas');
  const W = base.width = map.width, H = base.height = map.height;
  const ctx = base.getContext('2d',{willReadFrequently:true}), out = map.getContext('2d');
  const areas=Object.entries(data.areas).sort(([a],[b])=>Number(a.startsWith('Kab.'))-Number(b.startsWith('Kab.')));
  let scale, cx, cz;
  let islands = null, shown = null;
  function transform(c) {
    c.setTransform(scale, 0, 0, -scale, W / 2 - cx * scale, H / 2 - cz * scale);
  }
  // Width in metres and centre (x, z) of each map.
  const frames={islands:[117000,-22300,-59400],city:[45000,-640,4900],suburb:[145000,-7200,19000],
    bandung:[150000,72000,73000],cirebon:[142000,161000,57000],all:[300000,77000,50000],jawa:[1140000,345000,110000]};
  function place(name) {
    shown=name;
    islands=name==='islands';
    const [wide,x,z]=frames[name];
    scale=W/wide;cx=x;cz=z;
  }
  // The building density at the size of this map. The full grid is 19 MB.
  // With outlines it only replaces what is on that land.
  function density(name,data,light=new Float32Array(W*H),land=null) {
    place(name);
    const [cols,rows,x0,n0,step]=data.grid;
    let inside;
    if(land) {
      ctx.resetTransform();ctx.clearRect(0,0,W,H);transform(ctx);ctx.fillStyle='#000';
      ctx.beginPath();
      for(const poly of land) {
        ctx.moveTo(poly[0],poly[1]);
        for(let i=2;i<poly.length;i+=2)ctx.lineTo(poly[i],poly[i+1]);
      }
      ctx.fill();ctx.resetTransform();
      inside=ctx.getImageData(0,0,W,H).data;
    }
    for(let j=0;j<H;j++)for(let i=0;i<W;i++) {
      if(inside&&inside[(j*W+i)*4+3]<128)continue;
      const col=Math.floor(((i-W/2)/scale+cx-x0)/step);
      const row=Math.floor(((H/2-j)/scale-cz-n0)/step);
      if(col<0||row<0||col>=cols||row>=rows)continue;
      const off=(row*cols+col)*2;
      light[j*W+i]=data.mask[off]*.28+Math.max(0,data.mask[off+1]-128);
    }
    return light;
  }
  const lights=Object.fromEntries(['city','suburb','bandung','all','jawa'].map(name=>[name,density(name,data)]));
  lights.cirebon=new Float32Array(W*H);
  data.mask=null;
  shown=null;
  // More land later on, first with the coarse grid of the whole island.
  function extend(java) {
    for(const {land} of java.regions)
      for(const name of ['bandung','all','jawa'])density(name,java,lights[name],land);
    density('cirebon',java,lights.cirebon);
    shown=null;last='';
  }
  // Then once with the finer grid of a region, which these small maps keep.
  const known=new Set();
  function detail(more) {
    const key=Object.keys(more.areas).join();
    if(known.has(key))return;
    known.add(key);
    for(const name of ['bandung','cirebon'])density(name,more,lights[name],more.land);
    areas.push(...Object.entries(more.areas));
    shown=null;last='';
  }
  function redraw(name) {
    place(name);
    const north=islands;
    ctx.resetTransform();
    ctx.fillStyle = '#0a2430';
    ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#81c2c322';
    ctx.lineWidth=1.5;
    ctx.beginPath();
    for(let i=0;i<W;i+=W/10){
      ctx.moveTo(i,0);ctx.lineTo(i,H);
      ctx.moveTo(0,i);ctx.lineTo(W,i);
    }
    ctx.stroke();
    transform(ctx);
    for (const poly of data.land) {
      ctx.beginPath();
      for (let i = 0; i < poly.length; i += 2) ctx.lineTo(poly[i], poly[i + 1]);
      ctx.closePath(); ctx.fillStyle = '#24524a'; ctx.fill();
      ctx.strokeStyle = '#9cc2af'; ctx.lineWidth = (north ? 7 : 2.4) / scale; ctx.stroke();
    }
    if(!north) {
      const pixels=ctx.getImageData(0,0,W,H),lit=lights[name];
      for(let i=0;i<lit.length;i++)for(let c=0;c<3;c++)pixels.data[4*i+c]+=lit[i];
      ctx.putImageData(pixels,0,0);
    }
    if (!north) for (const r of data.roads) {
      if (r.cls > 4) continue;
      ctx.beginPath();
      for (let i = 0; i < r.pts.length; i += 2) ctx.lineTo(r.pts[i], r.pts[i + 1]);
      ctx.strokeStyle = r.cls < 3 ? '#e6eac9' : '#8bb3a5';
      ctx.lineWidth = r.cls < 3 ? 165 : 78; ctx.stroke();
    }
    ctx.resetTransform();
  }
  map.onclick = e => {
    const r = map.getBoundingClientRect();
    go(new THREE.Vector3(((e.clientX - r.left) / r.width - .5) * W / scale + cx, 0,
      ((e.clientY - r.top) / r.height - .5) * H / scale + cz));
  };
  const cursor = new THREE.Vector2(), ray = new THREE.Raycaster(), hit = new THREE.Vector3();
  const plane = new THREE.Plane(new THREE.Vector3(0,1,0), 0);
  $('c').addEventListener('pointermove', e => cursor.set(2 * e.clientX * size.zoom / size.w - 1, 1 - 2 * e.clientY * size.zoom / size.h));
  let last = '';
  const update=(camera, height) => {
    const {x,z} = controls.target, angle = controls.getAzimuthalAngle(), polar = controls.getPolarAngle();
    const key = [state.events.revision,x,z,angle,polar,height,size.w,size.h,state.pointer,state.pointer && cursor.x,state.pointer && cursor.y].join();
    if (key === last) return;
    last = key;
    const width = height * size.w / size.h, depth = height / Math.max(.1, Math.cos(polar));
    const north=z < -12000 && x<10000 && height<120000;
    const name=north?'islands':height>400000||x>330000?'jawa':height>135000?'all':x>112000?'cirebon':x>46000&&z>4000||x>10000&&z>58000?'bandung':
      height>40000||Math.hypot(x+640,z-4900)>20000?'suburb':'city';
    if (shown!==name) redraw(name);
    out.resetTransform(); out.clearRect(0,0,W,H); out.drawImage(base,0,0);
    transform(out); out.translate(x,-z); out.rotate(angle);
    out.fillStyle = '#d6ef573b'; out.strokeStyle = '#e3ff67'; out.lineWidth = 3 / scale;
    out.fillRect(-width/2,-depth/2,width,depth);
    out.strokeRect(-width/2,-depth/2,width,depth);
    // Penanda arah kamera tetap terbaca saat area pandang lebih kecil dari satu blok.
    out.scale(1/scale,-1/scale);
    out.beginPath(); out.arc(0,0,34,0,2*Math.PI);
    out.fillStyle='#d6ef573d'; out.fill();
    out.beginPath(); out.moveTo(0,-31); out.lineTo(20,19); out.lineTo(0,12); out.lineTo(-20,19); out.closePath();
    out.fillStyle='#e1ff55'; out.strokeStyle='#102f35'; out.lineWidth=5;
    out.lineJoin='round'; out.stroke(); out.fill();
    transform(out);
    for (const {point, color} of state.events.active) {
      out.beginPath();
      out.arc(point.x, -point.z, 11 / scale, 0, 2 * Math.PI);
      out.fillStyle = color;
      out.strokeStyle = '#ffd1ff';
      out.lineWidth = 4 / scale;
      out.fill();
      out.stroke();
    }
    $('needle').style.transform = 'rotate('+angle+'rad)';
    const unit = height * 105 / size.h;
    const meters = [5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000,200000].find(n => n >= unit * .66) || 200000;
    $('bar').style.width = meters * size.h / height + 'px';
    $('metres').textContent = meters >= 1000 ? meters/1000+' km' : meters+' m';
    ray.setFromCamera(cursor, camera);
    const p = state.pointer && ray.ray.intersectPlane(plane, hit) || controls.target;
    $('coords').textContent = coordinates(p);
    const district=areas.find(([,polys])=>polys.some(poly=>data.inPoly(poly,x,-z)))?.[0];
    const region=islands?'Kepulauan Seribu':shown==='jawa'?'Jawa dan Madura':shown==='all'?'Jakarta sampai Cirebon':
      height>40000?({bandung:'Bandung Raya',cirebon:'Cirebon Raya'}[shown]??'Jabodetabek'):
      district || {suburb:'Jabodetabek',city:'DKI Jakarta',bandung:'Bandung Raya',cirebon:'Cirebon Raya'}[shown];
    let place=region, best=1500;
    for(const site of state.events?.active??[]){
      const distance=Math.hypot(site.x-controls.target.x,site.z-controls.target.z);
      if(distance<Math.min(best,55)){place=site.location;best=distance;}
    }
    for (const [label, point] of labels) {
      const d = Math.hypot(point.x - x, point.z - z);
      if (d < best) { best = d; place = label; }
    }
    $('area').textContent = height > 5200 ? region :
      Math.hypot(x+561,z+1002) < 240 ? 'Gambir  ›  Medan Merdeka' :
      Math.hypot(x+4975,z+440)<1300 ? 'Barat  ›  Tanjung Duren' :
      place === 'Bundaran HI' ? 'Thamrin  ›  Bundaran HI' : place;
  };
  Object.assign(update,{extend,detail});
  return update;
}
