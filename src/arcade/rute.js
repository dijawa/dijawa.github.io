import { metres } from './stage.js';

// Susun Rute: ride KRL, MRT, LRT and Transjakarta from one stop to another
// with as few rides as possible.
export const walk=300, questions=5;
const names={'krl:bogor':'KRL Bogor','krl:nambo':'KRL Nambo','krl:cikarang-s':'KRL Cikarang lewat Manggarai','krl:cikarang-n':'KRL Cikarang lewat Pasar Senen',
  'krl:tangerang':'KRL Tangerang','krl:rangkas':'KRL Rangkasbitung','krl:priok':'KRL Tanjung Priuk','mrt:ns':'MRT Jakarta','lrt:jakarta':'LRT Jakarta','lrt:cibubur':'LRT Cibubur','lrt:bekasi':'LRT Bekasi'};
// Lines that share nearly all their tracks count as the same choice of change.
const twin={'krl:nambo':'krl:bogor'};
const pace={krl:38,mrt:32,lrt:34,tj:19};
const plain=name=>name.replace(/ Arah .*$/,'');

export function buildNetwork(data){
  const stations=[],of=new Map(),lines=[];
  // Platforms of one name that lie close together form one station.
  const station=(id,mode)=>{
    if(of.has(id))return of.get(id);
    const s=data.stops[id],name=plain(s.name),kind=mode==='tj'?'Halte':'Stasiun '+mode.toUpperCase();
    let found=stations.find(t=>t.kind===kind&&t.name===name&&Math.hypot(t.x-s.x,t.n-s.n)<400);
    if(!found){
      found={id:stations.length,name,kind,label:kind+' '+name,x:s.x,n:s.n,lines:new Set(),near:[]};
      stations.push(found);
    }
    of.set(id,found);
    return found;
  };
  for(const r of data.routes){
    if(!pace[r.mode])continue;
    const line={id:r.id,mode:r.mode,color:r.color,name:r.mode==='tj'?'Transjakarta '+r.id.slice(3):names[r.id]??r.name,note:r.name.replace(/ - /g,' – '),stops:[],path:[]};
    for(const p of r.paths)for(const [id] of p.calls){
      const s=station(id,r.mode);
      if(!line.stops.includes(s)){line.stops.push(s);s.lines.add(line);}
    }
    line.path=r.paths[0].calls.map(([id])=>of.get(id));
    lines.push(line);
  }
  for(const a of stations)for(const b of stations){
    const d=Math.hypot(a.x-b.x,a.n-b.n);
    if(a!==b&&d<=walk)a.near.push({s:b,d});
  }
  for(const a of stations)a.near.sort((x,y)=>x.d-y.d);
  return {stations,lines};
}
// Lines one can board here, on foot from the next stop if needed.
export function boardable(at){
  const out=new Map();
  for(const {s,d} of [{s:at,d:0},...at.near])for(const line of s.lines)if(!out.has(line))out.set(line,{line,from:s,d});
  return [...out.values()];
}
export const reached=(at,goal)=>at===goal||at.near.some(({s})=>s===goal);
export const minutes=leg=>Math.hypot(leg.to.x-leg.from.x,leg.to.n-leg.from.n)*1.25/(pace[leg.line.mode]/3.6)/60+5+leg.d/75;

// Fewest rides first, then the quickest of those.
export function plan(from,goal){
  let layer=new Map([[from,{legs:[],time:0}]]);
  const seen=new Map(layer);
  for(let rides=0;rides<8;rides++){
    let best=null;
    for(const [s,v] of layer)if(reached(s,goal)&&(!best||v.time<best.time))best=v;
    if(best)return best;
    const next=new Map();
    for(const [at,v] of layer)for(const b of boardable(at))for(const to of b.line.stops){
      if(to===b.from||seen.has(to))continue;
      const leg={...b,to},time=v.time+minutes(leg);
      if(!next.has(to)||time<next.get(to).time)next.set(to,{legs:[...v.legs,leg],time});
    }
    if(!next.size)return null;
    for(const [s,v] of next)seen.set(s,v);
    layer=next;
  }
  return null;
}
// Stops worth leaving at: a change to another line, or the goal.
export function exits(line,from,goal){
  const own=twin[line.id]??line.id;
  return line.stops.flatMap(s=>{
    if(s===from)return [];
    const change=[...new Set(boardable(s).map(b=>twin[b.line.id]??b.line.id))].filter(id=>id!==own);
    const last=reached(s,goal);
    return change.length||last?[{s,change,last}]:[];
  });
}
export const points=(rides,best)=>Math.max(20,100-35*(rides-best));
export function pick(stations,rides,random=Math.random){
  for(let i=0;i<400;i++){
    const [a,b]=[0,0].map(()=>stations[Math.floor(random()*stations.length)]);
    if(Math.hypot(a.x-b.x,a.n-b.n)<2500)continue;
    const best=plan(a,b);
    if(best?.legs.length===rides)return {from:a,to:b,best};
  }
  return null;
}
const short=id=>id.startsWith('tj:')?'TJ '+id.slice(3):id==='mrt:ns'?'MRT':(names[id]??id).replace(/ lewat.*/,'');

export function drawMap(net,{from,goal,at,legs,line}){
  const ns='http://www.w3.org/2000/svg',W=460,H=230,make=(tag,set,text)=>{
    const e=document.createElementNS(ns,tag);
    for(const [k,v] of Object.entries(set))e.setAttribute(k,v);
    if(text)e.textContent=text;
    return e;
  };
  const shown=[from,goal,at,...legs.flatMap(l=>[l.from,l.to])];
  let x0=Math.min(...shown.map(s=>s.x)),x1=Math.max(...shown.map(s=>s.x)),n0=Math.min(...shown.map(s=>s.n)),n1=Math.max(...shown.map(s=>s.n));
  const span=Math.max((x1-x0)/W,(n1-n0)/H,14)*1.45,cx=(x0+x1)/2,cn=(n0+n1)/2;
  const X=s=>+(W/2+(s.x-cx)/span).toFixed(1),Y=s=>+(H/2-(s.n-cn)/span).toFixed(1);
  const svg=make('svg',{viewBox:'0 0 '+W+' '+H,class:'net',role:'img','aria-label':'Peta jalur dari '+from.label+' ke '+goal.label});
  const poly=(list,color,width,opacity)=>svg.append(make('polyline',{points:list.map(s=>X(s)+','+Y(s)).join(' '),fill:'none',stroke:color,'stroke-width':width,'stroke-opacity':opacity,'stroke-linejoin':'round','stroke-linecap':'round'}));
  for(const l of net.lines)poly(l.path,l.color,2.4,line?.id===l.id?0:line?.18:.5);
  if(line)poly(line.path,line.color,5,1);
  const part=l=>{
    const a=l.line.path.indexOf(l.from),b=l.line.path.indexOf(l.to);
    return a<0||b<0?[l.from,l.to]:l.line.path.slice(Math.min(a,b),Math.max(a,b)+1);
  };
  for(const l of legs){poly(part(l),'#fff',9,.95);poly(part(l),l.line.color,5.5,1);}
  if(line)for(const s of line.stops)svg.append(make('circle',{cx:X(s),cy:Y(s),r:2.6,fill:'#fff',stroke:line.color,'stroke-width':1.4}));
  const pin=(s,color,letter)=>{
    const x=X(s),y=Y(s),end=x>W*.62;
    svg.append(make('circle',{cx:x,cy:y,r:9,fill:color,stroke:'#fff','stroke-width':2.5}),make('text',{x,y:y+3.8,'text-anchor':'middle',class:'letter'},letter),
      make('text',{x:x+(end?-13:13),y:y+4,'text-anchor':end?'end':'start',class:'where'},s.name));
  };
  pin(goal,'#d1391a','B');pin(from,'#14312a','A');
  if(at!==from)svg.append(make('circle',{cx:X(at),cy:Y(at),r:7,fill:'#d6ef57',stroke:'#14312a','stroke-width':2.5}));
  return svg;
}

export function createRute({transit,move,vista,sound}){
  let level='2',net=null;
  function play(finish,{paint,button}){
    net??=buildNetwork(transit.data);
    const results=[];
    let task=null,at=null,legs=[],line=null,round=0;
    const option=(name,note,action,color)=>{
      const b=button(name,action,'route');
      b.append(Object.assign(document.createElement('small'),{textContent:note}));
      if(color)b.style.setProperty('--line',color);
      return b;
    };
    const visit=s=>move(vista(s.x,-s.n,1500,20,46));
    const title=()=>'Susun Rute · '+round+' dari '+questions;
    const text=legs=>legs.map(l=>l.line.name+' ke '+l.to.name).join(', lalu ');
    function next(){
      task=pick(net.stations,+level);
      if(!task)return finish({score:0,lines:['Rute tidak ditemukan']});
      round++;at=task.from;legs=[];line=null;
      visit(at);draw();
    }
    function draw(){
      const map=drawMap(net,{from:task.from,goal:task.to,at,legs,line:line?.line});
      const back=legs.length||line?[button(line?'Pilih jalur lain':'Batalkan naik terakhir',()=>{
        if(line)line=null;else{legs.pop();at=legs.at(-1)?.to??task.from;visit(at);}
        draw();
      })]:[];
      const quit=button('Menyerah',()=>done(false));
      if(line){
        const rows=exits(line.line,line.from,task.to);
        return paint(title(),'Naik '+line.line.name+' dari '+line.from.label+'. Turun di mana?',[...back,quit],[map,
          ...rows.map(r=>option(r.s.name,r.last?'Tujuan':'Pindah '+r.change.slice(0,4).map(short).join(', ')+(r.change.length>4?' +'+(r.change.length-4):''),()=>{
            legs.push({...line,to:r.s});at=r.s;line=null;sound('bell');visit(at);
            if(reached(at,task.to))done(true);else draw();
          },r.last?'#d1391a':undefined))]);
      }
      const used=legs.at(-1)?.line;
      paint(title(),legs.length?'Kamu di '+at.label+', tujuan '+task.to.label+'. Sudah '+legs.length+' kali naik. Lanjut naik apa?':'Dari '+task.from.label+' ke '+task.to.label+'. Naik apa dulu?',[...back,quit],[map,
        ...boardable(at).filter(b=>b.line!==used).map(b=>option(b.line.name,b.d?'Jalan '+metres(b.d)+' ke '+b.from.label:b.line.note,()=>{line=b;draw();},b.line.color))]);
    }
    function done(arrived){
      const best=task.best.legs.length,score=arrived?points(legs.length,best):0;
      results.push({name:task.from.name+' ke '+task.to.name,score});
      sound(score===100?'win':arrived?'bell':'lose');
      const map=drawMap(net,{from:task.from,goal:task.to,at:arrived?at:task.from,legs:arrived&&score===100?legs:task.best.legs});
      const say=!arrived?'Rutenya: '+text(task.best.legs)+'.':
        score===100?'Sampai dengan '+legs.length+' kali naik, paling sedikit! +100 poin.':
        'Sampai dengan '+legs.length+' kali naik, +'+score+' poin. Bisa '+best+' kali: '+text(task.best.legs)+'.';
      paint(title(),say,[button(round<questions?'Berikutnya':'Lihat hasil',round<questions?next:()=>finish({
        score:results.reduce((n,r)=>n+r.score,0),lines:[results.filter(r=>r.score===100).length+' dari '+questions+' rute terpendek'],rows:results.map(r=>[r.name,r.score+' poin'])
      }),'main')],[map]);
    }
    next();
    return true;
  }
  return {
    title:'Susun Rute',
    text:'Dari A ke B naik KRL, MRT, LRT, dan Transjakarta. Pilih jalurnya, lalu pilih tempat turun. Makin sedikit kali naik, makin besar nilainya.',
    format:n=>n+' poin',
    options:()=>[['2','Santai','Cukup 2 kali naik'],['3','Menantang','Perlu 3 kali naik']].map(([id,name,note])=>({id,name,note,on:id===level})),
    choose(id){level=id;},
    play
  };
}
