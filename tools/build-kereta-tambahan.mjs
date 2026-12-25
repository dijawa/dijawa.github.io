// The railway lines that load later: src/models/angkutan/kereta.json.
//
//   node tools/build-kereta-tambahan.mjs
//
// Commuter trains around Surabaya follow tools/gapeka_tambahan.json. They run on
// the tracks of data/transit.bin.gz, only the branch to Indro comes from
// raw/ka-indro.json (OpenStreetMap, way[railway=rail] with `out geom`).
// The timetable of goods trains is not public. Theirs is an illustration, put
// where no other train on the same track comes close.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { addRoutes, prepareNetwork, samplePath } from '../src/transit.js';
import { tripPosition } from '../src/timetable.js';

const file=path=>new URL('../'+path,import.meta.url),read=path=>JSON.parse(readFileSync(file(path)));
const fresh=()=>JSON.parse(gunzipSync(readFileSync(file('data/transit.bin.gz'))));
const {stops:named,trips}=read('tools/gapeka_tambahan.json');
const network=prepareNetwork(fresh()),find=id=>network.routes.find(r=>r.id===id).paths[0];

// Distance along a path of the place on it that is closest to x,n.
function project(path,x,n,range=[0,Infinity]) {
  const {points:p,dist:d}=path;
  let best=Infinity,at=0;
  for(let i=1;i<d.length;i++){
    if(d[i]<range[0]||d[i-1]>range[1])continue;
    const ax=p[2*i-2],an=p[2*i-1],dx=p[2*i]-ax,dn=p[2*i+1]-an,l=dx*dx+dn*dn;
    const t=l?Math.max(0,Math.min(1,((x-ax)*dx+(n-an)*dn)/l)):0,far=Math.hypot(ax+t*dx-x,an+t*dn-n);
    if(far<best){best=far;at=d[i-1]+t*(d[i]-d[i-1]);}
  }
  return {at,far:best};
}
// `along` counts in the lengths of the file, before curves are rounded.
const original=new Map(fresh().routes.map(r=>[r.id,r.paths[0]]));
function unround(path,at) {
  let a=0,b=path.length*1.02;
  for(let i=0;i<50;i++){const m=(a+b)/2;if(path.move(m)<at)a=m;else b=m;}
  return Math.round(a*10)/10;
}

const minutes=t=>{const [h,m]=t.split(':');return h*3600+m*60;};
const stops={};
for(const [code,[name,x,z]] of Object.entries(named)){
  const path=find('kai:cepu'),{at,far}=code==='IDO'?{far:0}:project(path,x,-z),p=code==='IDO'?{x,n:-z}:samplePath(path,at,{});
  if(far>60)throw Error(`${name} ${far} m dari rel`);
  stops['ka:'+code]={name,x:+p.x.toFixed(1),n:+p.n.toFixed(1),code};
}
const place=code=>stops['ka:'+code]??network.stops['ka:'+code];

function tripsOf(kind,codes,service) {
  return trips.filter(t=>t[1]===kind).map(([id,,text])=>{
    let shift=0,last=0;
    const calls=text.split(',').map(c=>{
      const [code,time]=c.split(' ');let t=minutes(time)+shift;
      if(t<last){shift+=86400;t+=86400;}
      last=t;
      if(!codes.includes(code))throw Error(code);
      return [codes.indexOf(code),t];
    });
    return [id,'daily',[calls[0][1],...calls.flatMap(([i,t])=>[i,t-calls[0][1],0])],service];
  });
}
function line(id,name,color,kind,service,base,codes,cars) {
  const path=find(base),calls=codes.map(code=>{
    const {x,n}=place(code),{at,far}=project(path,x,n);
    if(far>80)throw Error(`${code} ${far}`);
    return ['ka:'+code,unround(path,at)];
  });
  if(calls.some((c,i)=>i&&c[1]<=calls[i-1][1]))throw Error('Urutan '+id);
  return {id:'kai:'+id,mode:'kai',name,color,cars,paths:[{along:{route:base,from:calls[0][1],to:calls.at(-1)[1]},calls,relative:true,trips:tripsOf(kind,codes,service)}]};
}

// The branch: shortest way over the rails from Kandangan to Indro.
function branch() {
  const nodes=new Map(),key=p=>p.lat+','+p.lon,node=p=>{const k=key(p);if(!nodes.has(k)){const [x,n]=ll(p.lon,p.lat);nodes.set(k,{x,n,to:[]});}return nodes.get(k);};
  for(const w of read('raw/ka-indro.json'))for(let i=1;i<w.geometry.length;i++){
    const a=node(w.geometry[i-1]),b=node(w.geometry[i]),l=Math.hypot(a.x-b.x,a.n-b.n);a.to.push([b,l]);b.to.push([a,l]);
  }
  const near=({x,n})=>[...nodes.values()].reduce((m,p)=>Math.hypot(p.x-x,p.n-n)<Math.hypot(m.x-x,m.n-n)?p:m);
  const start=near(place('KDA')),end=near(place('IDO')),cost=new Map([[start,0]]),from=new Map(),open=new Set([start]);
  while(open.size){
    let a;for(const p of open)if(!a||cost.get(p)<cost.get(a))a=p;
    open.delete(a);
    if(a===end)break;
    for(const [b,l] of a.to){
      // A train takes no sharp bend at a switch.
      const p=from.get(a);
      if(p&&((a.x-p.x)*(b.x-a.x)+(a.n-p.n)*(b.n-a.n))<.5*Math.hypot(a.x-p.x,a.n-p.n)*l)continue;
      const c=cost.get(a)+l;
      if(!(cost.get(b)<=c)){cost.set(b,c);from.set(b,a);open.add(b);}
    }
  }
  const way=[];for(let p=end;p;p=from.get(p))way.push(p);
  if(way.at(-1)!==start)throw Error('Tidak ada rel ke Indro');
  return way.reverse();
}
function indro() {
  const base=find('kai:cepu'),way=branch(),p=base.points,d=base.dist;
  // Leave the main line where the branch is more than a metre and a half away.
  let i=0;while(i<way.length&&project(base,way[i].x,way[i].n,[base.length-20000,Infinity]).far<3)i++;
  const split=project(base,way[i].x,way[i].n,[base.length-20000,Infinity]).at,east=project(base,place('SBI').x,place('SBI').n).at;
  const out=[];
  for(let j=d.length-1;j>=0&&d[j]>split+40;j--)if(d[j]<=east+420)out.push([p[2*j],p[2*j+1]]);
  out.push(...way.slice(i).map(q=>[q.x,q.n]));
  // Points closer than 12 cm to the line through their neighbours say nothing.
  const thin=pts=>{
    if(pts.length<3)return pts;
    const [a,b]=[pts[0],pts.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let k=0,far=0;
    for(let j=1;j<pts.length-1;j++){const e=Math.abs((b[0]-a[0])*(pts[j][1]-a[1])-(b[1]-a[1])*(pts[j][0]-a[0]))/l;if(e>far){far=e;k=j;}}
    return far<.12?[a,b]:[...thin(pts.slice(0,k+1)).slice(0,-1),...thin(pts.slice(k))];
  };
  const line=thin(out).map(q=>q.map(v=>Math.round(v*10))),dist=[0];
  for(let j=1;j<line.length;j++)dist.push(dist[j-1]+Math.hypot(line[j][0]-line[j-1][0],line[j][1]-line[j-1][1])/10);
  const own={points:line.flat().map(v=>v/10),dist},codes=['SBI','TES','KDA','IDO'];
  return {id:'kai:indro',mode:'kai',name:'Jenggala · Pasarturi – Indro',color:'#e66b28',cars:5,paths:[{
    deltas:line.flatMap((q,j)=>j?[q[0]-line[j-1][0],q[1]-line[j-1][1]]:q),
    calls:codes.map(c=>['ka:'+c,Math.round(project(own,place(c).x,place(c).n).at*10)/10]),relative:true,trips:tripsOf('indro',codes,'CL Jenggala')}]};
}

const west=['BBT','PC','LMG','DD','CME','BNW','KDA','TES','SBI'];
const routes=[indro(),
  line('babat','Jenggala · Babat – Pasarturi','#e66b28','babat','CL Jenggala','kai:cepu',west,5),
  line('blorasura','Blorasura · Cepu – Pasarturi','#2f8f4e','blorasura','CL Blorasura','kai:cepu',['CU','BJ','KPS','SRJ','BWO',...west],5),
  line('arjonegoro','Arjonegoro · Bojonegoro – Pasarturi','#8a4f7d','arjonegoro','CL Arjonegoro','kai:cepu',['BJ','KPS','SRJ','BWO',...west],5),
  line('arjonegoro-sda','Arjonegoro · Sidoarjo – Pasarturi','#8a4f7d','sidoarjo','CL Arjonegoro','kai:tarik',['SDA','GDG','WR','WO','SGU','SBI'],5)];

// ---------------------------------------------------------------- goods trains
const extra={stops,routes};
addRoutes(network,structuredClone(extra));
const base=find('kai:senen'),STEP=30,DAY=86400/STEP;
const grid=new Map(),cell=(x,n)=>Math.round(x/200)+','+Math.round(n/200);
for(let s=0,p={};s<base.length;s+=50){samplePath(base,s,p);const k=cell(p.x,p.n);if(!grid.has(k))grid.set(k,[]);grid.get(k).push([p.x,p.n,s]);}
const nearest=(x,n)=>{
  let far=40,at=-1;
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const [a,b,s] of grid.get(cell(x+200*i,n+200*j))??[]){const d=Math.hypot(a-x,b-n);if(d<far){far=d;at=s;}}
  return at;
};
// Where trains are on the line for every half minute of the day, by direction.
const busy=[1,-1].map(()=>Array.from({length:DAY},()=>[]));
for(const route of network.routes)if(route.mode==='kai')for(const run of route.runs){
  let last=-1,way=0;
  const p={},rows=[];
  for(let t=Math.ceil(run.start/STEP);t<=run.end/STEP;t++){
    tripPosition(run,t*STEP,p);samplePath(run.path,p.distance,p);
    const s=nearest(p.x,p.n);
    if(s>=0&&last>=0&&Math.abs(s-last)>100)way=Math.sign(s-last);
    if(s>=0){rows.push([((t%DAY)+DAY)%DAY,s,way]);last=s;}
  }
  const first=rows.find(r=>r[2])?.[2];
  for(const [t,s,w] of rows)if(w||first)busy[(w||first)>0?0:1][t].push(s);
}
const yards=[['krl:CKR','Cikarang'],['ka:CKP'],['ka:JTB'],['ka:CNP'],['ka:TG'],['ka:PK'],['ka:WLR'],['ka:SMC'],['ka:GUB'],['ka:NBO'],['ka:RBG'],['ka:CU'],['ka:BJ'],['ka:BBT'],['ka:LMG'],['ka:SBI']]
  .map(([id])=>{const call=base.calls.find(c=>c[0]===id);return {id,at:call[1]};});
const SPEED=17.5,GAP=1100;   // 63 km/h
const goods=[],taken=[1,-1].map(()=>Array.from({length:DAY},()=>[]));
const free=(dir,a,b,start)=>{
  const time=Math.abs(b-a)/SPEED;
  for(let t=0;t<=time/STEP;t++){
    const s=a+Math.sign(b-a)*Math.min(Math.abs(b-a),t*STEP*SPEED),slot=(start+t)%DAY;
    if(busy[dir][slot].some(o=>Math.abs(o-s)<GAP)||taken[dir][slot].some(o=>Math.abs(o-s)<9000))return false;
  }
  return true;
};
for(const [dir,rows] of [yards,[...yards].reverse()].entries())for(let window=0;window<6;window++){
  // The longest run that starts in this part of the day.
  let best;
  for(let slot=window*DAY/6;slot<(window+1)*DAY/6;slot+=10)for(let i=0;i<rows.length;i++)for(let j=rows.length-1;j>i;j--){
    const length=Math.abs(rows[j].at-rows[i].at);
    if(length<45000||length<=(best?.length??0))break;
    if(free(dir,rows[i].at,rows[j].at,slot)){best={length,i,j,slot};break;}
  }
  if(!best)continue;
  const {i,j,slot,length}=best,time=Math.round(length/SPEED);
  goods.push({dir,from:rows[i].id,to:rows[j].id,start:slot*STEP,time});
  for(let t=0;t<=time/STEP;t++)taken[dir][(slot+t)%DAY].push(rows[i].at+Math.sign(rows[j].at-rows[i].at)*t*STEP*SPEED);
}
const calls=yards.map(({id})=>[id,original.get('kai:senen').calls.find(c=>c[0]===id)[1]]),index=id=>calls.findIndex(c=>c[0]===id);
goods.sort((a,b)=>a.start-b.start);
routes.push({id:'kai:barang',mode:'kai',name:'Barang pantura · Cikarang – Surabaya (ilustrasi)',color:'#6b7280',
  source:'Ilustrasi · Jadwal kereta barang tidak diumumkan',spacing:15.6,paths:[{along:{route:'kai:senen',from:calls[0][1],to:calls.at(-1)[1]},calls,relative:true,
    trips:goods.map((g,i)=>['ilustrasi '+(i+1),'daily',[g.start,index(g.from),0,0,index(g.to),g.time,0],'KA barang'])}]});
for(const g of goods)console.log(g.from,'->',g.to,(g.start/3600).toFixed(2),Math.round(g.time/60)+' mnt');
writeFileSync(file('src/models/angkutan/kereta.json'),`{"stops":${JSON.stringify(stops)},\n"routes":[\n${routes.map(r=>JSON.stringify(r)).join(',\n')}\n]}\n`);
