import { cities, coasts, createSources, nearJava, nearestCity, tideOf, weatherOf, kilometres } from './jawa-live.js';
import { islandSky, quakeRings, sceneOf } from './langit-jawa.js';
import { midnightOf, moonAt, moonName, nextMoon, sunTimes } from './langit.js';
import { drawn } from './icons.js';
import { pasaranOf } from './desa.js';
import holidays from './hari-libur.json' with { type: 'json' };

// "Jawa hari ini": the island at a glance. This file, and all it asks from
// others, loads when the panel opens or the weather is set to Realtime.
const DAY=864e5,WIB=7*36e5,$=id=>document.getElementById(id);
const english=()=>document.documentElement.lang==='en';
const clock=minutes=>String(Math.floor(minutes/60)).padStart(2,'0')+'.'+String(Math.floor(minutes%60)).padStart(2,'0');
const hourOf=time=>clock((time+WIB)%DAY/6e4);
const date=(time,options)=>new Intl.DateTimeFormat(english()?'en-GB':'id-ID',{timeZone:'Asia/Jakarta',...options}).format(time);
const number=(v,digits)=>v.toLocaleString(english()?'en-GB':'id-ID',{minimumFractionDigits:digits,maximumFractionDigits:digits});
const safe=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const link=(url,name)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`;

export function nextHoliday(now) {
  const today=Math.floor((now+WIB)/DAY),rows=holidays.map(([day,name])=>({name,days:Date.parse(day)/DAY-today,time:Date.parse(day)}));
  return {today:rows.find(r=>r.days===0)??null,next:rows.find(r=>r.days>0)??null};
}
export function ago(time,now) {
  const minutes=Math.max(0,Math.round((now-time)/6e4));
  return minutes<60?minutes+' menit lalu':minutes<2880?Math.round(minutes/60)+' jam lalu':Math.round(minutes/1440)+' hari lalu';
}
// The bright part of the disc as seen from Java, where the moon passes overhead:
// the waxing side is drawn on the right.
export function moonDrawing(age) {
  const r=20,x=Math.cos(age*2*Math.PI)*r,waxing=age<.5;
  const path=`M24 4A${r} ${r} 0 0 ${waxing?1:0} 24 44A${Math.abs(x).toFixed(2)} ${r} 0 0 ${(x>0)===waxing?0:1} 24 4Z`;
  return `<svg aria-hidden="true" viewBox="0 0 48 48"><circle cx="24" cy="24" r="${r}" fill="#2b3a4d"/><path fill="#f6edcf" d="${path}"/></svg>`;
}

const css=`
#daily{box-sizing:border-box;width:min(620px,calc(100*var(--vw) - 24px));max-height:min(780px,calc(100*var(--dvh) - 32px));margin:auto;padding:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;scrollbar-width:thin;scrollbar-color:var(--track) transparent;border:0;border-radius:22px;background:var(--panel);color:var(--text);box-shadow:0 14px 50px #0009;font:500 calc(14px * var(--type,1))/1.5 "Segoe UI",system-ui,sans-serif;color-scheme:light}
#daily::backdrop{background:#04100f80}
#daily>button{position:sticky;float:right;top:12px;z-index:1;width:40px;height:40px;margin:12px 12px -52px 0;background:var(--panel);box-shadow:0 2px 10px #071d2340}
#dailyBody{padding:20px 22px 22px}
#daily h2{margin:0 44px 0 0;font-size:calc(22px * var(--type,1));line-height:1.2;letter-spacing:-.02em}
#daily h3{margin:22px 0 8px;font-size:calc(15px * var(--type,1));line-height:1.3}
#daily p{margin:4px 0 0;color:var(--muted)}
#daily small{display:block;color:var(--muted);font-size:calc(12px * var(--type,1));line-height:1.45}
#daily a{color:var(--accent);text-underline-offset:2px}
#daily svg{flex:none}
.dayFacts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}
.dayFacts>div{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:14px;background:var(--well)}
.dayFacts svg{width:36px;height:36px}
.dayFacts svg.line{fill:none;stroke:var(--accent);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;width:28px;height:28px}
.dayFacts b{display:block;line-height:1.3}
.dayRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.dayRows.one{grid-template-columns:1fr}
#daily :is(.dayRows button,.dayLast){display:flex;align-items:center;justify-content:flex-start;gap:10px;min-height:52px;padding:7px 11px;border-radius:13px;background:var(--well);color:var(--text);text-align:left;white-space:normal;font-weight:500}
#daily .dayRows svg{width:22px;height:22px}
.dayRows span{flex:1;min-width:0;line-height:1.3}
#daily .dayRows .felt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
:is(.dayFacts,.dayRows) i{font-style:normal;white-space:nowrap}
.dayRows b{font-weight:680}
.dayRows em{font-style:normal;font-weight:700;font-size:calc(17px * var(--type,1));letter-spacing:-.02em}
.dayRows .mag{flex:none;width:42px;text-align:center;padding:5px 0;border-radius:9px;background:#16818c;color:#fff;font-size:calc(14px * var(--type,1))}
.dayRows .mag.mid{background:#8a5d00}.dayRows .mag.big{background:#b04a17}
#daily .dayAct{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;margin:8px 8px 0 0;padding:0 14px;border-radius:12px;background:var(--raised);color:var(--text);font-weight:650}
#daily .dayAct.on{background:var(--lime);color:var(--deep)}
#daily .dayAct svg{width:18px;height:18px}
.dayFail{padding:12px;border-radius:13px;background:var(--well);color:var(--muted)}
#daily .source{margin-top:8px}
#daily :focus-visible{outline:3px solid #098c88;outline-offset:2px}
@media(hover:hover){#daily .dayRows button:hover{background:var(--hover)}}
@media(max-width:520px){#dailyBody{padding:18px 14px}.dayFacts{gap:6px}.dayFacts>div{padding:9px}#daily .dayRows button{gap:8px;padding:6px 9px}}
@media(max-width:380px){.dayRows,.dayFacts{grid-template-columns:1fr}}
@media(prefers-reduced-motion:no-preference){#daily[open]{animation:dialogIn .16s ease-out}}`;

export function createToday({world,uniforms,events,onOpen,go,realtime,now=Date.now,request}) {
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style=document.createElement('style');
  style.textContent=css;
  document.head.append(style);
  const box=document.createElement('dialog');
  box.id='daily';
  box.setAttribute('aria-labelledby','dailyTitle');
  box.innerHTML=`<button data-act="close" title="Tutup" aria-label="Tutup">${drawn('close')}</button><div id="dailyBody"><h2 id="dailyTitle">Jawa hari ini</h2><p id="dailyDate"></p>
    <div class="dayFacts" id="dailyFacts"></div><section id="dailyWeather"></section><section id="dailyEvents"></section><section id="dailyQuakes"></section><section id="dailyTides"></section></div>`;
  document.body.append(box);

  let rings=true;
  const parts={weather:drawWeather,quakes:drawQuakes,tides:drawTides};
  const sources=createSources({request,clock:now,changed:name=>{if(box.open)parts[name]();}});
  const sky=islandSky(world,uniforms,calm),marks=quakeRings(world,calm);
  const near=()=>sources.quakes.data?.filter(nearJava)??[];

  // What stands in for the rows while they load or when they did not come, and
  // where they are from and how old they are.
  const waiting=(source,name)=>source.data?null:source.failed&&!source.busy
    ?`<div class="dayFail">Data belum bisa dimuat. Periksa koneksi internet.<br><button class="dayAct" data-act="retry" data-name="${name}">${drawn('redo')}Coba lagi</button></div>`
    :'<div class="dayFail" role="status">Memuat data…</div>';
  const credit=(source,text)=>`<small class="source">${text}${source.data?` · <span>Diambil</span> ${date(source.at,{day:'numeric',month:'short'})} ${hourOf(source.at)} WIB${source.failed?' · <span>Pembaruan terakhir gagal</span>':''}`:''}</small>`;
  // Drawing a list again must not lose the button that has the focus.
  function put(id,html){
    const part=$(id),held=part.contains(document.activeElement)?[...part.querySelectorAll('button')].indexOf(document.activeElement):-1;
    part.innerHTML=html;
    if(held>=0)part.querySelectorAll('button')[held]?.focus();
  }

  function drawFacts() {
    const t=now(),{today,next}=nextHoliday(t),moon=moonAt(t,-7,110),full=nextMoon(t,.5),line=name=>drawn(name).replace('<svg','<svg class="line"');
    const jakarta=sunTimes(t,cities[1][1],cities[1][2]),east=sunTimes(t,cities[11][1],cities[11][2]);
    $('dailyDate').innerHTML=`${date(t,{weekday:'long'})} ${pasaranOf(new Date(t))}, ${date(t,{day:'numeric',month:'long',year:'numeric'})}`;
    put('dailyFacts',`<div>${line('sun')}<span><b>${clock(jakarta[0])}–${clock(jakarta[1])}</b><small>Matahari di Jakarta</small><small>Banyuwangi <i>${clock(east[0])}–${clock(east[1])}</i></small></span></div>
      <div>${moonDrawing(moon.age)}<span><b>${moonName(moon.age)}</b><small>${Math.round(moon.lit*100)}% <span>terang</span></small><small><span>Purnama berikutnya</span> <i>${date(full,{day:'numeric',month:'short'})}</i></small></span></div>
      <div>${line('calendar')}<span><b>${today?safe(today.name):'Bukan hari libur'}</b><small>${today?'Hari libur':'Kalender nasional'}</small></span></div>
      ${next?`<div>${line('party')}<span><b>${safe(next.name)}</b><small>${date(next.time,{weekday:'long',day:'numeric',month:'long'})}</small><small>${next.days===1?'Besok':next.days+' hari lagi'}</small></span></div>`:''}`);
  }
  function drawWeather() {
    const s=sources.weather,t=now();
    const rows=waiting(s,'weather')??`<div class="dayRows">${cities.map(([name,lat,lon],i)=>{
      const w=weatherOf(s.data[i],t,true),[rise,set]=sunTimes(t,lat,lon),m=(t-midnightOf(t))/6e4;
      const sign=!w?'cloud':w.mode==='storm'?'storm':w.mode==='rain'?'rain':w.cloud>.5?'cloud':m>rise&&m<set?'sun':'moon';
      return `<button data-act="city" data-at="${i}">${drawn(sign)}<span><b>${name}</b><small>${w?w.name:'Belum ada data'}</small></span>${w?`<em>${Math.round(w.temperature)}°</em>`:''}</button>`;
    }).join('')}</div><button class="dayAct" data-act="map">${drawn('map')}Tampilkan di peta</button>`;
    put('dailyWeather',`<h3>Cuaca di 12 kota</h3>${rows}${credit(s,`Perkiraan model cuaca ${link('https://open-meteo.com/','Open-Meteo')}`)}`);
  }
  function drawEvents() {
    const on=[...events().active];
    put('dailyEvents',`<h3>Acara yang sedang menyala</h3>${on.length?`<div class="dayRows">${on.map(site=>`<button data-act="event" data-id="${site.id}">${drawn('party')}<span><b>${safe(site.name)}</b><small>${safe(site.location??'Simulasi')}</small></span></button>`).join('')}</div>`
      :'<p>Belum ada. Acara menyala sendiri pada harinya, atau nyalakan dari menu Acara.</p>'}`);
  }
  const quakeRow=(q,i,t)=>{
    const {name,km}=nearestCity(q),java=nearJava(q);
    return `<button data-act="quake" data-at="${i}" ${java?'':'disabled'}><b class="mag ${q.mag>=5?'big':q.mag>=4?'mid':''}">${number(q.mag,1)}</b><span><b>${java?`± ${Math.round(km)} km <span>dari</span> ${name}`:`<span translate="no">${safe(q.area)}</span>`}</b>
      <small>${date(q.time,{day:'numeric',month:'short'})} ${hourOf(q.time)} WIB · ${ago(q.time,t)}${q.depth!==null?` · <span>kedalaman</span> ${q.depth} km`:''}</small>${q.felt?`<small class="felt"><span>Dirasakan</span> <span translate="no">${safe(q.felt)}</span></small>`:''}</span></button>`;
  };
  function drawQuakes() {
    const s=sources.quakes,t=now(),wait=waiting(s,'quakes');
    let rows=wait;
    if(!wait){
      const java=near(),last=s.data[0];
      rows=`<div class="dayRows one">${java.slice(0,5).map(q=>quakeRow(q,s.data.indexOf(q),t)).join('')}</div>${java.length?'':'<p>Tidak ada gempa di sekitar Jawa dalam daftar terbaru BMKG.</p>'}
        ${nearJava(last)?'':`<p style="margin:12px 0 6px">Terbaru di Indonesia</p><div class="dayRows one">${quakeRow(last,0,t).replace(' disabled','').replace('<button','<div class="dayLast"').replace(/<\/button>$/,'</div>')}</div>`}
        <button class="dayAct ${rings?'on':''}" data-act="rings" aria-pressed="${rings}">${drawn('realtime')}Tandai di peta</button>`;
    }
    put('dailyQuakes',`<h3>Gempa terbaru</h3>${rows}${credit(s,`<span>Sumber:</span> ${link('https://www.bmkg.go.id/gempabumi','BMKG')}`)}<small>Hanya untuk informasi. Peringatan dan arahan resmi ada di BMKG.</small>`);
  }
  function drawTides() {
    const s=sources.tides,t=now();
    const rows=waiting(s,'tides')??`<div class="dayRows">${coasts.map(([name],i)=>{
      const tide=tideOf(s.data[i],t);
      return `<button data-act="coast" data-at="${i}">${drawn('up').replace('<svg',tide&&!tide.rising?'<svg style="transform:rotate(180deg)"':'<svg')}<span><b>${name}</b>${tide?`<small>${tide.rising?'Sedang naik':'Sedang surut'}</small><small><i><span>tertinggi</span> ${clock(tide.highAt)}</i> · <i><span>terendah</span> ${clock(tide.lowAt)}</i></small>`:'<small>Belum ada data</small>'}</span>${tide?`<em>${number(tide.high-tide.low,1)} m</em>`:''}</button>`;
    }).join('')}</div>`;
    put('dailyTides',`<h3>Pasang surut hari ini</h3>${rows}${credit(s,`Perkiraan model laut ${link('https://open-meteo.com/en/docs/marine-weather-api','Open-Meteo')}`)}<small>Angka di kanan adalah selisih air tertinggi dan terendah. Kurang teliti di dekat pantai, jadi jangan dipakai untuk melaut.</small>`);
  }
  function draw(){drawFacts();drawEvents();for(const part of Object.values(parts))part();}
  const all=['weather','quakes','tides'];
  let timer;
  function open(){
    onOpen();
    box.showModal();
    box.scrollTop=0;
    draw();
    sources.want(...all);
    timer=setInterval(()=>{if(document.hidden)return;sources.want(...all);draw();},6e4);
  }
  box.addEventListener('close',()=>clearInterval(timer));
  document.addEventListener('languagechange',()=>{if(box.open)draw();});
  // Shortcuts must not reach the map behind it.
  box.addEventListener('keydown',e=>e.stopPropagation());
  box.addEventListener('click',e=>{
    if(e.target===box){box.close();return;}
    const button=e.target.closest('[data-act]');
    if(!button)return;
    const {act,at,name,id}=button.dataset;
    if(act==='retry'){sources.retry(name);return;}
    if(act==='rings'){rings=!rings;drawQuakes();return;}
    box.close();
    if(act==='map'){realtime();go(null);}
    if(act==='event')events().open(id);
    if(act==='city'||act==='coast'){
      const [,lat,lon]=(act==='city'?cities:coasts)[at],[x,z]=sceneOf(lat,lon);
      go([x,z,act==='city'?2600:900,act==='city'?0:lat<-7.6?170:0,42]);
    }
    if(act==='quake'){
      const q=sources.quakes.data[at],[x,z]=sceneOf(q.lat,q.lon);
      rings=true;
      go([x,z,90000,0,55]);
    }
  });

  let tideAt=null,far=0;
  return {open,box,sources,
    get far(){return far;},
    // Metres the sea stands above the lowest water of the day on the nearest coast.
    tide(lat,lon,time){
      const rows=sources.tides.data;
      if(!rows)return 0;
      const stamp=Math.floor(time/3e5)+','+lat.toFixed(1)+','+lon.toFixed(1);
      if(tideAt?.stamp!==stamp){
        const order=coasts.map((c,i)=>[kilometres(lat,lon,c[1],c[2]),i]).sort((a,b)=>a[0]-b[0]);
        const tide=order.map(([,i])=>tideOf(rows[i],time)).find(Boolean);
        tideAt={stamp,level:tide?tide.now-tide.low:0};
      }
      return tideAt.level;
    },
    update(dt,{height,pixels,ratio,time,live}){
      if(live)sources.want('tides',...(height>12000?['weather']:[]));
      far=sky.update(dt,{rows:sources.weather.data,time,height,pixel:ratio,on:live});
      marks.update(dt,{quakes:near(),now:now(),height,on:rings});
    }};
}
