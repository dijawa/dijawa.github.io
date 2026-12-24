import { view as size } from './view-size.js';
import * as THREE from 'three';
import { setupRegionPicker } from './region-picker.js';
import { setupCityAudio } from './city-audio.js';
import { jakartaDate, todayMode } from './timetable.js';

const $ = id => document.getElementById(id);
const icons = {
  walk:'M14.5 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0M12 8.5l-4 2.5-1 3.5M12 8.5l1 6 3.5 2.5 1 4.5M12 8.5l3 3.5 3.5 1M12.5 13.5 10.5 18 7 21.5',
  drone:'M9 10h6v5H9zM9 10 6 7m9 3 3-3M9 15l-3 3m9-3 3 3M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M21 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M8 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  redo:'M20 11.5a8 8 0 1 1-2.6-5.9M20 3v5.5h-5.5',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
  trash:'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5m4-5v5',
  film:'M3 6h12v12H3zM15 10.5 21 7v10l-6-3.5',
  tour:'M5 22V3M5 4h13l-3 4.5 3 4.5H5',
  hunt:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 1.5V5m0 14v3.5M1.5 12H5m14 0h3.5',
  quiz:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9.3 9.5a2.8 2.8 0 1 1 4 2.6Q12 12.8 12 14.2M12 17.2h.1',
  build:'M12 22v-8M12 18l3.5-2.5M7 14.5a4.5 4.5 0 0 1-1-8.5 6 6 0 0 1 12 0 4.5 4.5 0 0 1-1 8.5z',
  save:'M6 3h12v18l-6-4.5L6 21z',
  go:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M15.5 15.5 21 21M10.5 8v5M8 10.5h5',
  photo:'M3 7h4l2-3h6l2 3h4v12H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5.5M12 7.5h.1',
  share:'M12 15V3M7.5 7 12 2.5 16.5 7M7 11H5v10h14V11h-2',
  explore:'M8 6.5h8a6 6 0 0 1 5.8 4.6l.9 4.2a2.7 2.7 0 0 1-4.8 2.2L16 15H8l-1.9 2.5a2.7 2.7 0 0 1-4.8-2.2l.9-4.2A6 6 0 0 1 8 6.5zM8 9v4M6 11h4M15 12.2h.1M17.8 9.8h.1',
  car:'M3 11l2-6h14l2 6v7H3zM3 11h18M5 18v2m14-2v2M6 14.5h2m8 0h2',
  moto:'M8 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 16l4-6h7l-5 6H5m14 0-5-11h-3M6 8h4l2 3',
  angkot:'M3 17V8q0-2 2-2h11l4 5v6zM3 11h17M9 6v5m5-5v5M9 17.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 17.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  heli:'M3 5h16M11 5v3M6 13q0-5 6-5h2q5 0 5 5v1q0 2-2 2H9q-3 0-3-3zM6 12l-4-2M14 8v5h5M8 19h10M11 16v3m4-3v3',
  rute:'M8 5.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M21 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M8 5.5h8a3.5 3.5 0 0 1 0 7H8a3 3 0 0 0 0 6h8',
  harian:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M10.3 13.6a1.8 1.8 0 1 1 2.6 1.7q-.9.4-.9 1.3M12 18.6h.1',
  gas:'M5 12l7-7 7 7M5 19l7-7 7 7', brake:'M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7zM8 12h8',
  rise:'M12 20V4M5.5 10.5 12 4l6.5 6.5', sink:'M12 4v16M5.5 13.5 12 20l6.5-6.5',
  drop:'M12 3q7 7.5 7 11.5a7 7 0 0 1-14 0Q5 10.5 12 3M9 15a3 3 0 0 0 3 3',
  bag:'M5 8h14l1 13H4zM8.5 8V7a3.5 3.5 0 0 1 7 0v1', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5.5l3.5 2', seat:'M7 4h5l1 9h5v7M7 4l1 13h10M6 20h13',
  flame:'M12 2.5q1 4 4 7t3 6a7 7 0 0 1-14 0q0-3 2.5-5 .5 2 2 2.5Q9.5 7 12 2.5z', smile:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 14.5q4 4 8 0M9 9.5h.1M15 9.5h.1',
  pin:'M12 22q-7-7-7-12a7 7 0 0 1 14 0q0 5-7 12M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  horn:'M3 10h5l8-5v14l-8-5H3zM6 14l2 6h3l-2-5M19 9q3 3 0 6M8 10v4',
  people:'M11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M2 20v-2q0-4 6-4t6 4v2M19 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M16.5 14.2q5.5.1 5.5 3.8v2',
  bird:'M3 18q6-2 7-9a5 5 0 0 1 10-1l2 2-3 1q-2 10-16 7zM6 16l-4-4 6 1M11 15l3-3M16 8h.1M12 18l-1 3',
  moon:'M21 14A9.2 9.2 0 1 1 10 3a8 8 0 0 0 11 11ZM17 3v6m-3-3h6',
  search:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M15.5 15.5 21 21',
  realtime:'M13 18H7a4 4 0 1 1 0-8 6 6 0 0 1 11.5-1M22 15a5 5 0 1 1-10 0 5 5 0 0 1 10 0M17 12v3l2 1',
  train:'M6 3h12q2 0 2 3v10q0 2-2 2H6q-2 0-2-2V6q0-3 2-3M4 11h16M12 3v8M8 15h.2M16 15h.2M8 18l-3 3M16 18l3 3M7 21h10',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4m-9 7h1m4 0h1m4 0h.1M7 17h1m4 0h1',
  sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M18 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  expand:'M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7',
  shrink:'M14 3v7h7m-7 0 7-7M3 14h7v7m0-7-7 7',
  close:'M6 6l12 12M6 18 18 6',
  mute:'M3 9h4l6-5v16l-6-5H3zM17 10l5 5m-5 0 5-5',
  focus:'M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20',
  leaf:'M5 19C-2 6 13 6 20 3c2 12-3 21-15 16zm-2 3 12-12',
  down:'M6 9l6 6 6-6', play:'M7 4l12 8-12 8z', pause:'M7 5h3v14H7zM14 5h3v14h-3z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  auto:'M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z',
  cloud:'M6 18a4.5 4.5 0 0 1 0-9 6.5 6.5 0 0 1 12.5 1 4 4 0 0 1 0 8Z',
  rain:'M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3',
  storm:'M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5',
  install:'M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4',
  smog:'M3 6h11m4 0h3M3 10h4m4 0h10M3 14h13m4 0h1M5 18h3m4 0h7',
  cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  spark:'M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5',
  left:'M3 5v6h6M3 11a9 9 0 1 1 3 8', right:'M21 5v6h-6m6 0a9 9 0 1 0-3 8',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16',
  layers:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  tag:'M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z',
  pointer:'M3 3l18 8-8 2-2 8z',
  wind:'M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3',
  sound:'M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14'
};
export const drawn=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="'+icons[name]+'"/></svg>';
export function icon(button, name) {
  button.querySelector('svg')?.remove();
  const fill = ['play','pause'].includes(name) ? 'currentColor' : 'none';
  button.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+fill+'" d="'+icons[name]+'"/></svg>');
  if (button.title && !button.textContent.trim()) button.setAttribute('aria-label', button.title);
}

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
  group('viewTabs',({tab})=>{
    for(const id of ['mapTab','eventTab'])$(id).hidden=id!==tab;
    $('viewSheet').scrollTop=0;
  });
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
  let islands = null, regional = false;
  function transform(c) {
    c.setTransform(scale, 0, 0, -scale, W / 2 - cx * scale, H / 2 - cz * scale);
  }
  function place(north,suburban) {
    islands = north;
    regional = suburban;
    scale = north ? H / 117000 : W / (regional ? 145000 : 45000);
    cx = north ? -22300 : regional ? -7200 : -640;
    cz = north ? -59400 : regional ? 19000 : 4900;
  }
  // The building density at the size of this map. The full grid is 16 MB.
  function density(suburban) {
    place(false,suburban);
    const [cols,rows,x0,n0,step]=data.grid,light=new Float32Array(W*H);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++) {
      const col=Math.floor(((i-W/2)/scale+cx-x0)/step);
      const row=Math.floor(((H/2-j)/scale-cz-n0)/step);
      if(col<0||row<0||col>=cols||row>=rows)continue;
      const off=(row*cols+col)*2;
      light[j*W+i]=data.mask[off]*.28+Math.max(0,data.mask[off+1]-128);
    }
    return light;
  }
  const cityLight=density(false),wideLight=density(true);
  data.mask=null;
  islands=null;
  function redraw(north,suburban) {
    place(north,suburban);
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
      const pixels=ctx.getImageData(0,0,W,H),lit=regional ? wideLight : cityLight;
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
  return (camera, height) => {
    const {x,z} = controls.target, angle = controls.getAzimuthalAngle(), polar = controls.getPolarAngle();
    const key = [state.events.revision,x,z,angle,polar,height,size.w,size.h,state.pointer,state.pointer && cursor.x,state.pointer && cursor.y].join();
    if (key === last) return;
    last = key;
    const width = height * size.w / size.h, depth = height / Math.max(.1, Math.cos(polar));
    const north=z < -12000 && x<10000 && height<120000;
    const suburban=!north && (height>40000 || Math.hypot(x+640,z-4900)>20000);
    if (islands!==north || regional!==suburban) redraw(north,suburban);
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
    const meters = [5,10,20,50,100,200,500,1000,2000,5000,10000].find(n => n >= unit * .66) || 10000;
    $('bar').style.width = meters * size.h / height + 'px';
    $('metres').textContent = meters >= 1000 ? meters/1000+' km' : meters+' m';
    ray.setFromCamera(cursor, camera);
    const p = state.pointer && ray.ray.intersectPlane(plane, hit) || controls.target;
    $('coords').textContent = coordinates(p);
    const district=areas.find(([,polys])=>polys.some(poly=>data.inPoly(poly,x,-z)))?.[0];
    const region=islands?'Kepulauan Seribu':height>40000?'Jabodetabek':
      district || (regional?'Jabodetabek':'DKI Jakarta');
    let name=region, best=1500;
    for(const site of state.events?.active??[]){
      const distance=Math.hypot(site.x-controls.target.x,site.z-controls.target.z);
      if(distance<Math.min(best,55)){name=site.location;best=distance;}
    }
    for (const [label, point] of labels) {
      const d = Math.hypot(point.x - x, point.z - z);
      if (d < best) { best = d; name = label; }
    }
    $('area').textContent = height > 5200 ? region :
      Math.hypot(x+561,z+1002) < 240 ? 'Gambir  ›  Medan Merdeka' :
      Math.hypot(x+4975,z+440)<1300 ? 'Barat  ›  Tanjung Duren' :
      name === 'Bundaran HI' ? 'Thamrin  ›  Bundaran HI' : name;
  };
}
