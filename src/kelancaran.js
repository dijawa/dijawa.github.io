import { icon, label } from './icons.js';

// A tour of the heaviest places that measures how smoothly this device draws
// them. Nothing leaves the browser, the visitor copies the result.
const SETTLE=700,PATIENCE=20000,MEASURE=6000,WINDOW=500;

// Average frames per second and the slowest half second.
export function pace(frames) {
  const total=frames.reduce((sum,ms)=>sum+ms,0);
  if(!total)return {average:0,lowest:0};
  const average=frames.length*1000/total;
  let lowest=Infinity,sum=0,from=0;
  for(let i=0;i<frames.length;i++){
    sum+=frames[i];
    while(sum-frames[from]>=WINDOW)sum-=frames[from++];
    if(sum>=WINDOW)lowest=Math.min(lowest,(i-from+1)*1000/sum);
  }
  return {average,lowest:Math.min(average,lowest)};
}

// "Android 14 · SM-A546E" from the browser's own description of the device.
export function deviceName(agent,hints={}) {
  const version=v=>v.replaceAll('_','.');
  const android=/Android ([\d.]+)(?:;\s*([^;)]+))?/.exec(agent),ios=/(iPhone|iPad).*? OS ([\d_]+)/.exec(agent);
  if(android){
    const model=hints.model||android[2]?.replace(/ Build.*/,'').replace(/^(K|Mobile|wv|rv:.*)$/,'').trim();
    return [model||'HP Android','Android '+(parseInt(hints.platformVersion)||android[1])].join(' · ');
  }
  if(ios)return ios[1]+' · iOS '+version(ios[2]);
  for(const [name,test] of [['Windows',/Windows/],['macOS',/Mac OS X/],['ChromeOS',/CrOS/],['Linux',/Linux/]])
    if(test.test(agent))return 'Komputer · '+name;
  return 'Perangkat tidak dikenal';
}
export function browserName(agent) {
  for(const [name,test] of [['Edge',/Edg(?:A|iOS)?\/(\d+)/],['Opera',/OPR\/(\d+)/],['Samsung Internet',/SamsungBrowser\/(\d+)/],
    ['Firefox',/(?:Firefox|FxiOS)\/(\d+)/],['Chrome',/(?:Chrome|CriOS)\/(\d+)/],['Safari',/Version\/(\d+).*Safari/]]){
    const found=test.exec(agent);
    if(found)return name+' '+found[1];
  }
  return 'Browser lain';
}
const count=v=>v<10?v.toFixed(1).replace('.',','):String(Math.round(v));
export function report({device,browser,graphics,screen,saving,rows}) {
  return ['Uji kelancaran Diorama Jawa','Perangkat: '+device,'Browser: '+browser,'Grafis: '+graphics,'Layar: '+screen,
    'Mode hemat: '+(saving?'nyala (paling tinggi 30 fps)':'mati'),
    ...rows.map(r=>r.name+': rata-rata '+count(r.average)+' fps, terendah '+count(r.lowest)+' fps'+(r.late?' (belum termuat penuh)':''))].join('\n');
}

const el=(tag,props={},...children)=>{const e=Object.assign(document.createElement(tag),props);e.append(...children);return e;};

// `places` are {name,view}; `look(view,turn)` puts the camera there, `turn`
// degrees further around; `begin()` returns what brings everything back.
export function createSpeedTest({places,look,loading,begin,facts}) {
  let run=null,box;
  const bar=el('div',{id:'speedBar',hidden:true}),title=el('strong'),note=el('span'),stop=el('button',{type:'button'}),line=el('i');
  label(stop,'Berhenti');
  bar.append(el('div',{},title,note),stop,line);
  bar.setAttribute('role','status');
  document.body.append(bar);
  function end() {
    bar.hidden=true;
    run.back();
    run=null;
  }
  stop.onclick=()=>run&&end();
  addEventListener('keydown',event=>{if(event.key==='Escape'&&run)end();});
  document.addEventListener('visibilitychange',()=>{
    // A hidden page draws nothing, so start this place again.
    if(run)Object.assign(run,{since:null,calm:null,ready:false,frames:[],spent:0});
  });
  function open(i) {
    Object.assign(run,{i,since:null,calm:null,ready:false,frames:[],spent:0});
    title.textContent=places[i].name;
    note.textContent='Memuat · '+(i+1)+' dari '+places.length;
    look(places[i].view,0);
  }
  async function show(rows) {
    const text=report({...await facts(),rows});
    if(!box){
      box=el('dialog',{id:'speedResult'});
      box.setAttribute('aria-labelledby','speedTitle');
      box.addEventListener('keydown',e=>e.stopPropagation());
      document.body.append(box);
    }
    const table=el('table',{},el('thead',{},el('tr',{},...['Tempat','Rata-rata','Terendah'].map(t=>el('th',{textContent:t,scope:'col'})))),
      el('tbody',{},...rows.map(r=>el('tr',{},el('th',{textContent:r.name,scope:'row'}),el('td',{textContent:count(r.average)+' fps'}),el('td',{textContent:count(r.lowest)+' fps'})))));
    const lines=text.split('\n').slice(1,6),area=el('textarea',{readOnly:true,value:text,hidden:true,rows:7});
    area.setAttribute('aria-label','Hasil uji');
    const close=el('button',{type:'button',onclick:()=>box.close()}),copy=el('button',{type:'button',className:'main'});
    label(close,'Tutup');label(copy,'Salin');
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(text);}
      catch{
        area.hidden=false;area.select();
        if(!document.execCommand('copy')){copy.textContent='Salin sendiri dari kotak ini';return;}
      }
      copy.textContent='Tersalin';icon(copy,'check');
    };
    box.replaceChildren(el('h2',{id:'speedTitle',textContent:'Hasil uji kelancaran'}),table,
      el('p',{textContent:lines.join(' · ')}),area,el('div',{},close,copy));
    box.showModal();
    copy.focus();
  }
  return {
    get active(){return !!run;},
    start(){
      if(run)return;
      run={rows:[],back:begin()};
      bar.hidden=false;
      open(0);
    },
    // Once for every drawn frame, with the time since the last one.
    frame(ms,now) {
      if(!run)return;
      run.since??=now;
      const {view,name}=places[run.i];
      if(!run.ready){
        look(view,0);
        run.calm=loading()?null:run.calm??now;
        run.late=now-run.since>PATIENCE;
        if(!run.late&&(now-run.since<1500||run.calm===null||now-run.calm<SETTLE))return;
        run.ready=true;
        note.textContent='Mengukur · '+(run.i+1)+' dari '+places.length;
        return;
      }
      run.frames.push(ms);
      run.spent+=ms;
      look(view,run.spent/MEASURE*50);
      line.style.transform='scaleX('+((run.i+Math.min(1,run.spent/MEASURE))/places.length)+')';
      if(run.spent<MEASURE)return;
      run.rows.push({name,...pace(run.frames),late:run.late});
      run.ready=false;
      if(run.i+1<places.length)return open(run.i+1);
      const {rows}=run;
      end();
      show(rows);
    }
  };
}
