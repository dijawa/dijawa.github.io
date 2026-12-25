import { view } from './view-size.js';
import { label } from './icons.js';
import { modes } from './transit.js';
import { clockText, serviceName } from './timetable.js';

const $=id=>document.getElementById(id);
const routeLabel=r=>r.mode==='bus'?r.name:(r.mode==='tj'?'TJ '+r.routeId:r.mode==='kai'?'KA':modes[r.mode])+' · '+r.name;

export function setupTransitPanel(transit,move,vista) {
  const {data,filter,state}=transit;
  const routes=$('route'), list=$('stopList'), reverse=$('reverseRoute');
  let direction=0;
  const choices=()=>data.routes.concat(transit.flights??[]);
  const selected=()=>choices().find(r=>r.id===state.route);
  const summary=$('serviceSummary'),info=$('scheduleInfo'),find=$('findVehicle');
  let displayed,previousSecond,previousDay;
  function schedule(route) {
    if(!route?.runs?.length)return;
    const moving=transit.current(route,direction);
    const run=moving || transit.nextRun(route,direction);
    find.disabled=!moving;
    const day=previousDay==='weekend'?'Akhir pekan/libur':'Hari kerja';
    const source=route.source??(route.mode==='kai'?'Gapeka 1 Des 2026':route.mode==='tj'?'Estimasi interval GTFS':
      route.mode==='whoosh'?'Perkiraan jadwal, kereta tiap 30 menit':day);
    info.textContent=source+' · WIB · Posisi dan kecepatan simulasi, tanpa GPS.';
    if(!run) {
      summary.textContent='Tidak ada perjalanan lagi hari ini ke arah ini.';
    } else {
      const time=clockText(run.calls[0].depart+run.shift);
      summary.textContent=(moving?'':'Berikutnya · ')+serviceName(run)+' · '+time+' '+run.from+' → '+run.to+
        (moving?' · '+Math.round(run.speed)+' km/jam':'')+
        (run.next?' · Lanjut ke '+run.next.to+' sebagai KA '+run.next.id:'');
    }
    if(displayed===run)return;
    displayed=run;
    if(route.mode==='kai')$('routeDestination').textContent=run?'Ke '+run.to:'';
    for(const b of list.children) {
      const call=run?.calls.find(c=>c.index===Number(b.dataset.index));
      b.querySelector('time').textContent=call?clockText(call.depart+run.shift):'—';
    }
  }
  transit.tick=(second,day)=>{
    if(previousSecond===second && previousDay===day)return;
    previousSecond=second;previousDay=day;
    if(!$('transitSheet').hidden)schedule(selected());
  };
  $('network').addEventListener('click',()=>schedule(selected()));
  function jump(stop) {
    const {x,n,y}=stop.anchor;
    move(vista(x,-n,(stop.routes[0].mode==='tj'||stop.routes[0].mode==='bus')?154:275,30,48,Math.max(3,y)));
    if(!$('transitSheet').hidden)$('network').click();
  }
  function options() {
    routes.replaceChildren(new Option('Pilih rute…',''));
    for(const r of choices()) if(!state.mode || r.mode===state.mode) {
      routes.add(new Option(routeLabel(r),r.id));
    }
    routes.value=state.route;
  }
  transit.onExtend=()=>{options();if(!state.route)render();};
  function choose(mode,id='',focus=false) {
    direction=0;
    filter(mode,id);
    const chip=$('exitTransit'), route=selected();
    chip.hidden=!mode;
    chip.firstElementChild.textContent=route ? routeLabel(route) : modes[mode] || '';
    for(const b of $('modes').children)b.classList.toggle('on',mode===b.dataset.mode);
    options();
    render();
    if(focus && route.mode!=='air') {
      let west=Infinity,east=-Infinity,north=-Infinity,south=Infinity;
      for(const path of route.paths) for(let i=0;i<path.points.length;i+=2) {
        const x=path.points[i],n=path.points[i+1];
        west=Math.min(west,x);east=Math.max(east,x);
        north=Math.max(north,n);south=Math.min(south,n);
      }
      const size=Math.max(600,north-south,(east-west)*view.h/view.w)*1.35;
      move(vista((west+east)/2,-(north+south)/2,size,0,68,0,false));
    }
  }
  function render() {
    const route=selected();
    list.replaceChildren();
    displayed=null;
    summary.textContent='';
    find.disabled=false;
    info.textContent='Simulasi jadwal WIB untuk KRL, MRT, LRT, Whoosh, KA lokal dan jarak jauh serta bus kota dan pesawat. Posisi bukan data GPS.';
    $('routeDestination').textContent='';
    reverse.hidden=$('findVehicle').hidden=!route;
    if(route?.mode==='air'){
      reverse.hidden=find.hidden=true;
      transit.board(route,list,info,summary);
      return;
    }
    if(!route) {
      const total=Object.values(data.stops).filter(stop=>stop.routes.some(transit.active)).length;
      if(state.mode==='air'){
        $('stopCount').textContent=transit.flights?transit.flights.length+' bandara':'Memuat bandara...';
        info.textContent='Pilih bandara untuk mengikuti penerbangan simulasi.';
        return;
      }
      const count=data.routes.filter(transit.active).length;
      $('stopCount').textContent=count+' rute · '+total+' pemberhentian';
      return;
    }
    if(route.mode==='bus')reverse.hidden=route.paths.length===1;
    label(find,(route.mode==='tj'||route.mode==='bus')?'Ikuti bus':'Ikuti kereta');
    list.style.setProperty('--route',route.color);
    const path=route.paths[direction] || route.paths[0];
    const calls=direction && route.paths.length===1 ? [...path.calls].reverse() : path.calls;
    $('stopCount').textContent=calls.length+((route.mode==='tj'||route.mode==='bus')?' halte':' stasiun')+' · '+(path.length/1000).toLocaleString('id-ID',{maximumFractionDigits:1})+' km';
    $('routeDestination').textContent='Ke '+data.stops[calls.at(-1)[0]].name;
    for(const [i,[key,,gate]] of calls.entries()) {
      const stop=data.stops[key], button=document.createElement('button');
      button.textContent=stop.name;
      button.title=stop.name+(stop.code?' · '+stop.code:'');
      button.dataset.stopId=key;
      button.dataset.routeId=route.id;
      if(route.runs.length) {
        button.dataset.index=direction && route.paths.length===1?calls.length-1-i:i;
        button.append(document.createElement('time'));
      }
      if(gate)button.dataset.platformId=gate;
      button.onclick=()=>{ mark(key);jump(stop); };
      list.append(button);
    }
    list.scrollTop=0;
    schedule(route);
  }
  function mark(id) {
    for(const b of list.children) {
      if(b.dataset.stopId===id) {
        b.setAttribute('aria-current','true');
        list.scrollTop=b.offsetTop-list.firstElementChild.offsetTop-60;
      } else b.removeAttribute('aria-current');
    }
  }
  $('modes').onclick=e=>{
    const button=e.target.closest('button');
    if(button)choose(button.dataset.mode);
  };
  $('exitTransit').onclick=()=>choose('');
  routes.onchange=()=>{
    const r=choices().find(r=>r.id===routes.value);
    choose(r?.mode ?? state.mode,r?.id,!!r);
  };
  // The next number runs on another route and maybe the other way.
  transit.choose=({route,direction:d})=>{
    choose(route.mode,route.id);
    direction=d;
    render();
  };
  transit.follow=run=>{
    const p=transit.locate(run);
    if(!p)return;
    const bearing=Math.atan2(-p.dn,-p.dx)*180/Math.PI+22;
    move(vista(p.x,-p.n,p.bus?135:190,bearing,p.bus?64:50,p.y));
    transit.track(run);
    if(!$('transitSheet').hidden)$('network').click();
  };
  find.onclick=()=>transit.follow(transit.current(selected(),direction));
  reverse.onclick=()=>{direction=1-direction;render();};
  transit.selectStop=stop=>{
    if(!state.mode)return jump(stop);
    const route=stop.routes.find(transit.active) || stop.routes[0];
    choose(route.mode,route.id);
    if(!route.paths[0].calls.some(([key])=>key===stop.id)) {direction=1;render();}
    mark(stop.id);
    jump(stop);
  };
  choose('');
}
