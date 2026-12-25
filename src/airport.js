import { levelRay } from './relief.js';
import { label } from './icons.js';
import * as THREE from 'three';
import { airliner, identify, liveries } from './models/airliners.js';
import { parked, simulation, prepare, pose, wib } from './airport-traffic.js';

const $=id=>document.getElementById('cgk'+id);
const cancelled=status=>/cancel/i.test(status)?'Batal':/divert/i.test(status)?'Dialihkan':'';
const typeName=type=>type==='AT72'?'ATR 72':type.replace(/^A/,'Airbus A').replace(/^B/,'Boeing ');

// A parked display model has a livery and a gate, but no scheduled flight.
export function flightLabel(row,local){
  const {type,code}=identify(row),airline=row.airline||liveries[code][0];
  const gate=[row.terminal&&'T'+row.terminal,row.gate&&'Gate '+row.gate].filter(Boolean).join(' ');
  const route=row.other&&!row.days?(row.arrival?row.other+' → CGK':'CGK → '+row.other):airline;
  return {id:'cgk:'+row.id,number:row.number||airline,routeId:'air:cgk',
    summary:row.static?typeName(type):route,time:row.time!=null?wib(row.time,local):gate,
    color:'#'+liveries[code][3].toString(16).padStart(6,'0')};
}

export function airport(world,canvas,state,track,markers=[]){
  const panel=$('Panel'),body=$('Body'),list=$('List'),note=$('Note'),source=$('Source');
  const templates=new Map(),active=new Map(),stands=parked();
  const ray=new THREE.Raycaster();
  let mode='sim',rows=[],selected=null,following=null,camera,down,revision=0;
  let next=0,lastMinute=-1,refresh=0,updated=0,waiting=false;
  function showSource(adsb){
    source.href=adsb?'https://www.adsb.lol/docs/open-data/api/':'https://aerodatabox.com/';
    source.textContent=adsb?'Data ADSB.lol · ODbL 1.0':'Jadwal AeroDataBox';
  }
  function fallback(now,reason){
    // Convert the local diorama clock to the same epoch as the online board.
    const offset=7*3600000;
    rows=simulation(now+offset).map(r=>({...r,example:true,time:r.time-offset,start:r.start-offset}));
    note.textContent=reason+' · Menampilkan simulasi WIB';
    source.hidden=true;
  }
  function open(show){
    body.hidden=!show;
    $('Toggle').setAttribute('aria-expanded',String(show));
  }
  function toggleLabel(){
    const title=mode==='live'?'ADSB.lol':'CGK';
    label($('Toggle'),title+(following?' · '+following.number+' · Lepas':body.hidden?' · Penerbangan':' · Tutup'),'plane');
  }
  function stop(){
    if(following)track(null);
    following=null;
    toggleLabel();
  }
  $('Toggle').onclick=()=>{
    if(following)stop();
    else open(body.hidden);
    toggleLabel();
  };
  function select(id){
    if(following?.id!==id)stop();
    selected=id;
    open(true);
    toggleLabel();
    renderInfo();
    for(const button of list.children)button.setAttribute('aria-current',String(button.dataset.id===id));
  }
  function switchMode(value){
    stop();
    mode=value;
    toggleLabel();
    rows=[];
    revision++;
    waiting=false;
    next=updated=0;
    lastMinute=-1;
    selected=null;
    list.replaceChildren();
    $('Detail').hidden=true;
    for(const btn of $('Modes').children)btn.setAttribute('aria-pressed',String(btn.dataset.feed===mode));
    if(mode!=='sim'&&state.clock!=='live')document.getElementById('live').click();
    note.textContent=mode==='sim'?'Jadwal simulasi · WIB':'Mengambil data…';
    source.hidden=mode!=='live';
    if(mode==='live')showSource(true);
  }
  for(const btn of $('Modes').children)btn.onclick=()=>switchMode(btn.dataset.feed);
  async function fetchRows(){
    const token=revision,live=mode==='live';
    waiting=true;
    try{
      const res=await fetch('/api/cgk/'+mode,{signal:AbortSignal.timeout(12000)});
      const data=await res.json();
      if(token!==revision)return;
      if(!res.ok)throw Error(data.error);
      updated=data.updated;
      const estimated=data.source==='estimate';
      showSource(live||estimated);
      source.hidden=false;
      if(estimated){
        next=updated+15000;
        if(!data.rows.length){
          fallback(updated,data.offline?'ADS-B tidak terhubung':'Belum ada perkiraan di jam ini');
          return;
        }
        rows=prepare(data.rows,rows);
        note.textContent='Perkiraan waktu di landasan · WIB · Gerak simulasi'+
          (data.offline?' · ADS-B luring':'')+(data.persistent?'':' · Riwayat sementara');
        return;
      }
      rows=live?data.rows:prepare(data.rows,rows);
      note.textContent=(live?'Posisi sekitar CGK · estimasi antarposisi ADS-B':'Jadwal CGK · gerak dan landasan simulasi')+
        ' · '+wib(updated)+' WIB'+(rows.length?'':' · Belum ada data');
      next=updated+(live?10000:300000);
    }catch{
      if(token!==revision)return;
      updated=Date.now();
      if(live){
        rows=[];
        note.textContent='ADS-B belum tersedia. Periksa koneksi atau pilih Simulasi.';
      }else fallback(updated,'Jadwal tidak terhubung');
      next=Date.now()+(live?15000:60000);
    }finally{
      if(token===revision){waiting=false;refresh=0;}
    }
  }

  function renderInfo(){
    const row=rows.find(r=>r.id===selected)||stands.find(r=>r.id===selected);
    $('Detail').hidden=!row;
    if(!row)return;
    const current=active.get(row.id),p=current?.pose;
    const {type,code}=identify(row);
    const route=row.static?'':mode==='live'?liveries[code][0]:row.days?
      (row.arrival?'Kedatangan CGK':'Keberangkatan CGK'):row.arrival?row.other+' → CGK':'CGK → '+row.other;
    $('Name').textContent=[row.number,route].filter(Boolean).join('  ·  ');
    const details=[row.airline||(row.days&&liveries[code][0]),mode==='sim'||row.static||row.example?typeName(type):row.model||'Tipe belum diketahui'];
    if(row.example)details.push('Jadwal simulasi');
    if(row.days)details.push(row.observed?'Perkiraan dari posisi ADS-B':'Pola dari '+row.days+' hari pengamatan');
    if(row.terminal)details.push('T'+row.terminal);
    if(row.gate)details.push('Gate '+row.gate);
    if(mode==='schedule'&&row.assigned&&!row.example)details.push('Posisi simulasi T'+row.assigned+' · '+row.stand);
    if(row.codeRunway)details.push('RWY '+row.codeRunway+' (sim.)');
    if(row.scheduled&&row.scheduled!==row.time)details.push('Jadwal '+wib(row.scheduled));
    if(row.time!=null)details.push(wib(row.time,mode==='sim')+' WIB');
    if(row.static)details.push('Model statis');
    if(row.lat!=null)details.push('ADS-B · '+Math.max(0,Math.round((Date.now()-row.at)/1000))+' dtk lalu');
    if(row.status)details.push(cancelled(row.status)||row.status);
    if(p){
      details.push(p.phase);
      if(row.lat==null||row.knots!=null)details.push(Math.round(p.speed)+' km/jam');
    }
    else if(!cancelled(row.status))details.push('Di luar jendela animasi');
    $('Info').textContent=details.filter(Boolean).join(' · ');
    $('Follow').hidden=!p||!!row.static;
  }
  function renderBoard(now){
    const visible=rows.filter(r=>mode==='live'?active.has(r.id):r.days||active.has(r.id)||r.time>=now-120000);
    visible.sort((a,b)=>Number(active.has(b.id))-Number(active.has(a.id)));
    const ids=visible.map(r=>r.id).join('|');
    if(list.dataset.ids!==ids||list.childElementCount!==visible.length){
      list.dataset.ids=ids;
      const scroll=list.scrollTop;
      list.replaceChildren(...visible.map(row=>{
        const b=document.createElement('button');
        b.dataset.id=row.id;
        b.onclick=()=>select(row.id);
        for(const tag of ['strong','span','small'])b.append(document.createElement(tag));
        return b;
      }));
      list.scrollTop=scroll;
    }
    visible.forEach((row,i)=>{
      const b=list.children[i],p=active.get(row.id)?.pose;
      const live=mode==='live';
      b.setAttribute('aria-current',String(selected===row.id));
      b.children[0].textContent=live?row.model||'✈':wib(row.time,mode==='sim');
      const other=row.days?(row.arrival?'Tiba':'Berangkat'):row.other;
      b.children[1].textContent=row.number+(live?'':(row.arrival?' ↙ ':' ↗ ')+other);
      const estimate=row.observed?'ADS-B':'Pola '+row.days+' hari';
      b.children[2].textContent=p?.phase||cancelled(row.status)||(row.days?estimate:row.arrival?'Tiba':'Berangkat');
    });
    renderInfo();
  }

  function place(row,p){
    const {type,code}=identify(row),key=type+code;
    let plane=active.get(row.id);
    if(!plane||plane.key!==key){
      if(plane)world.remove(plane.mesh);
      if(!templates.has(key))templates.set(key,airliner(type,code));
      const mesh=templates.get(key).clone();
      world.add(mesh);
      plane={key,mesh};
      active.set(row.id,plane);
    }
    if(plane.row!==row){
      plane.row=row;
      plane.label={...flightLabel(row,mode==='sim'),follow:()=>follow(row.id)};
    }
    plane.label.pose=row.lat!=null&&row.knots==null?{...p,speed:null}:p;
    markers.push(plane.label);
    plane.pose=p;
    plane.mesh.position.set(p.x,p.y,p.z);
    plane.mesh.rotation.set(p.pitch||0,p.yaw,0,'YXZ');
  }
  $('Follow').onclick=()=>follow(selected);
  function follow(id){
    const plane=active.get(id);
    if(!plane)return;
    following=plane.row;
    selected=id;
    const offset=new THREE.Vector3(0,5,0);
    const target=()=>active.get(id).mesh.position.clone().add(offset);
    track(target,plane.label);
    open(false);
    toggleLabel();
  }
  canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
  canvas.addEventListener('pointerup',e=>{
    if(!down||!camera||panel.hidden||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},camera);
    levelRay(ray.ray);
    let closest=Infinity,id;
    for(const [key,{mesh}] of active){
      const hit=ray.intersectObject(mesh,true)[0];
      if(hit&&hit.distance<closest){closest=hit.distance;id=key;}
    }
    if(id)select(id);
  });
  return {
    show(){open(true);toggleLabel();refresh=0;},
    release(){if(following){following=null;toggleLabel();}},
    camera(value){camera=value;},
    update(target,minutes,time,preview){
      markers.length=0;
      const near=Math.hypot(target.x+19750,target.z+6300)<6300||!!following;
      const hidden=!near||!!state.mode||!!preview;
      if(panel.hidden!==hidden)panel.hidden=hidden;
      if(panel.hidden){
        if(following)stop();
        if(active.size){for(const plane of active.values())world.remove(plane.mesh);active.clear();}
        return;
      }
      if(mode!=='sim'&&state.clock!=='live')switchMode('sim');
      const now=mode==='sim'?minutes*60000:time;
      if(mode==='sim'){
        const minute=Math.floor(minutes);
        if(minute!==lastMinute){
          lastMinute=minute;
          rows=simulation(now);
          note.textContent='Simulasi · WIB   ↙ Kedatangan   ↗ Keberangkatan';
          refresh=0;
        }
      }else{
        if(!waiting&&time>=next)fetchRows();
        if(updated&&time-updated>(mode==='live'?45000:600000)&&rows.length){
          rows=[];
          note.textContent='Data kedaluwarsa · Menunggu pembaruan';
        }
      }
      const present=new Set();
      for(const row of mode==='live'?rows:[...stands,...rows]){
        const p=pose(row,now);
        if(!p)continue;
        present.add(row.id);
        place(row,p);
      }
      for(const [id,plane] of active)if(!present.has(id)){
        world.remove(plane.mesh);
        active.delete(id);
      }
      if(following&&!active.has(following.id))stop();
      if(!body.hidden&&time>=refresh){renderBoard(now);refresh=time+600;}
    }
  };
}
