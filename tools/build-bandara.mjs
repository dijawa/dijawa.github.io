// Runways, taxi routes and stands of six airports for src/models/angkutan/bandara.js.
//
//   node tools/build-bandara.mjs
//
// raw/bandara-aeroway.json holds the runway, taxiway and parking_position ways of
// OpenStreetMap around the airports (Overpass, `out tags geom`). Each stand gets the
// way in from the runway exit, the push back and the way out to the line-up.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { ll } from '../src/jakpus.js';

const raw=new URL('../raw/bandara-aeroway.json',import.meta.url),query=`[out:json][timeout:90];(${
  [[-7.3798,112.7869],[-7.9007,110.0573],[-6.9714,110.3744],[-7.5161,110.7569],[-6.6486,108.1669],[-8.3102,114.3401]]
    .map(([a,b])=>`way[aeroway~"^(runway|taxiway|parking_position|apron)$"](around:4500,${a},${b});`).join('')});out tags geom;`;
if(!existsSync(raw)){
  const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'User-Agent':'diorama-builder'},body:new URLSearchParams({data:query})});
  writeFileSync(raw,JSON.stringify((await r.json()).elements));
}
const ways=JSON.parse(readFileSync(raw)).map(w=>({kind:w.tags.aeroway,pts:w.geometry.map(p=>{const [x,n]=ll(p.lon,p.lat);return [x,-n];})}));

// land and leave: the side of the runway the aircraft comes from, +1 for the end
// that lies further east. stands: how many, close to a place on the apron.
const airports=[
  {id:'juanda',at:[658682,132498],land:-1,leave:-1,near:[659340,132010],count:4,exit:1500},
  {id:'yia',at:[356597,190582],land:-1,leave:-1,near:[356750,190110],count:3,exit:1500},
  {id:'ahmadYani',at:[391458,87175],land:-1,leave:1,near:[391960,87800],count:3,exit:1200},
  {id:'adiSoemarmo',at:[434059,147558],land:1,leave:-1,near:[433300,147310],count:2,exit:1200},
  {id:'kertajati',at:[147243,51535],land:1,leave:1,near:[146300,51660],count:2,exit:1400},
  {id:'blimbingsari',at:[830611,235332],land:1,leave:-1,near:[830560,235540],count:1,exit:1000,pick:[[830502,235555]]}
];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),key=p=>p.map(v=>v.toFixed(2)).join();
const add=(a,b,f)=>[a[0]+b[0]*f,a[1]+b[1]*f],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const unit=(a,b)=>{const l=dist(a,b);return [(b[0]-a[0])/l,(b[1]-a[1])/l];};
const long=p=>p.slice(1).reduce((s,q,i)=>s+dist(p[i],q),0);
// Corners become curves, as the nose wheel follows them.
const round=p=>p.flatMap((q,i)=>{
  if(!i||i===p.length-1||dot(unit(p[i-1],q),unit(q,p[i+1]))>.995)return [q];
  const a=add(q,unit(q,p[i-1]),Math.min(26,dist(q,p[i-1])*.49)),b=add(q,unit(q,p[i+1]),Math.min(26,dist(q,p[i+1])*.49));
  return [0,.25,.5,.75,1].map(t=>[0,1].map(k=>(1-t)**2*a[k]+2*t*(1-t)*q[k]+t*t*b[k]));
});
const flat=p=>p.flatMap(q=>q.map(v=>Math.round(v*10)/10));

function along(path,d){
  for(let i=1;i<path.length;i++){const l=dist(path[i-1],path[i]);if(d<=l)return add(path[i-1],unit(path[i-1],path[i]),d);d-=l;}
  return path.at(-1);
}
const out={};
for(const a of airports){
  const strip=ways.filter(w=>w.kind==='runway'&&dist(w.pts[w.pts.length>>1],a.at)<1500).sort((p,q)=>long(q.pts)-long(p.pts))[0].pts;
  const ends=[strip[0],strip.at(-1)].sort((p,q)=>p[0]-q[0]),mid=add(ends[0],[ends[1][0]-ends[0][0],ends[1][1]-ends[0][1]],.5);
  const nodes=new Map(),node=p=>{const k=key(p);if(!nodes.has(k))nodes.set(k,{p,to:new Map()});return nodes.get(k);};
  for(const w of ways)if((w.kind==='taxiway'||w.kind==='parking_position')&&dist(w.pts[0],mid)<4500)
    for(let i=1;i<w.pts.length;i++){const p=node(w.pts[i-1]),q=node(w.pts[i]),l=dist(p.p,q.p);if(l){p.to.set(q,l);q.to.set(p,l);}}
  const onStrip=[...nodes.values()].filter(({p})=>{const d=unit(...ends),v=[p[0]-ends[0][0],p[1]-ends[0][1]];return Math.abs(v[0]*d[1]-v[1]*d[0])<4&&dot(v,d)>-5&&dot(v,d)<dist(...ends)+5;});
  // Shortest ways from a stand, by the last piece of taxiway: an aircraft takes no
  // hairpin, and the runway itself is no way round.
  const from=start=>{
    const best=new Map(),open=new Set();
    const reach=(n,back,cost)=>{
      const k=key(n.p)+'|'+(back?key(back.n.p):''),old=best.get(k);
      if(old&&old.cost<=cost)return;
      const state={n,back,cost};best.set(k,state);if(old)open.delete(old);open.add(state);
    };
    reach(start,null,0);
    while(open.size){
      let s;for(const o of open)if(!s||o.cost<s.cost)s=o;
      open.delete(s);
      if(s.back&&onStrip.includes(s.n))continue;
      for(const [m,l] of s.n.to){
        if(s.back&&dot(unit(s.back.n.p,s.n.p),unit(s.n.p,m.p))<-.1)continue;
        reach(m,s,s.cost+l);
      }
    }
    return [...best.values()].filter(s=>onStrip.includes(s.n)&&s.back);
  };
  const path=s=>{const r=[];for(;s;s=s.back)r.push(s.n.p);return r;};   // from the runway back to the stand
  // The end where a movement starts, and its direction.
  const side=s=>{const at=s>0?ends[1]:ends[0],other=s>0?ends[0]:ends[1];return {at,d:unit(at,other),length:dist(at,other)};};
  const land=side(a.land),leave=side(a.leave),down=add(land.at,land.d,320),stands=[];
  const dead=[...nodes.values()].filter(n=>n.to.size===1&&!onStrip.includes(n)).sort((p,q)=>dist(p.p,a.near)-dist(q.p,a.near));
  // Banyuwangi has loops instead of dead ends, so its stand is named.
  const spots=a.pick?a.pick.map(p=>[...nodes.values()].reduce((m,n)=>dist(n.p,p)<dist(m.p,p)?n:m)):dead;
  for(const s of spots){
    if(stands.length===a.count)break;
    if(stands.some(o=>dist(o.at,s.p)<62))continue;
    let exit,entry,best=Infinity,least=Infinity;
    for(const n of from(s)){
      const p=n.n.p,into=unit(n.back.n.p,p),roll=dot([p[0]-down[0],p[1]-down[1]],land.d),c=n.cost+roll*.6;
      if(roll>=a.exit&&c<best&&dot(into,land.d)<.1){best=c;exit=n;}
      const lost=dot([p[0]-leave.at[0],p[1]-leave.at[1]],leave.d);
      if(lost>=-5&&(a.pick||leave.length-lost>1750&&dot(into,leave.d)>-.1)&&lost+n.cost*.02<least){least=lost+n.cost*.02;entry=n;}
    }
    if(!exit||!entry)continue;
    const way=path(exit),go=path(entry).reverse(),n=unit(along(go,16),s.p);
    // Push back in a curve onto the taxi lane, the nose towards the runway.
    let reach=0,lane;
    for(let d=a.pick?24:50;d<260&&!lane;d+=6){const u=unit(along(go,d),along(go,d+22));if(Math.abs(dot(u,n))<.35){lane=u;reach=d;}}
    if(!lane)continue;
    const r=along(go,reach),v=[s.p[0]-r[0],s.p[1]-r[1]],q=add(r,lane,dot(v,lane)),p=add(q,lane,-46);
    const push=Array.from({length:13},(_,i)=>{const t=i/12;return [0,1].map(k=>(1-t)**2*s.p[k]+2*t*(1-t)*q[k]+t*t*p[k]);});
    // From there along the lane to the runway, and into line.
    let left=reach,rest=[];
    for(let i=1;i<go.length;i++){const l=dist(go[i-1],go[i]);if(left<=0)rest.push(go[i]);left-=l;}
    const taxi=[p,...(dot([r[0]-p[0],r[1]-p[1]],lane)>4?[r]:[]),...rest];
    // No taxiway to the end at Banyuwangi: back along the runway to the turning pad.
    if(a.pick){
      const last=taxi.at(-1),pad=ways.find(w=>w.kind==='taxiway'&&w.pts.length>8&&w.pts.every(p=>{const u=dot([p[0]-leave.at[0],p[1]-leave.at[1]],leave.d);return u>-5&&u<260;})).pts;
      const turn=dot(pad[0],leave.d)>dot(pad.at(-1),leave.d)?pad:[...pad].reverse();
      const join=add(leave.at,leave.d,dot([turn[0][0]-leave.at[0],turn[0][1]-leave.at[1]],leave.d)+25);
      if(dist(last,join)>30)taxi.push(join);
      taxi.push(...turn);
    }
    taxi.push(add(taxi.at(-1),leave.d,45));
    stands.push({at:s.p,push:flat(push),out:flat(round(taxi)),in:flat(round(way))});
  }
  if(stands.length<a.count)console.warn(a.id,'hanya',stands.length,'tempat parkir');
  const d=unit(...ends);
  out[a.id]={x:+mid[0].toFixed(1),z:+mid[1].toFixed(1),angle:+Math.atan2(-d[1],d[0]).toFixed(4),length:Math.round(dist(...ends)),land:a.land,leave:a.leave,
    stands:stands.map(({at,...s})=>s)};
  console.log(a.id,stands.map(s=>[s.at.map(Math.round),'masuk',Math.round(long(chunk(s.in))),'keluar',Math.round(long(chunk(s.out)))].join(' ')).join(' | '));
}
function chunk(v){const r=[];for(let i=0;i<v.length;i+=2)r.push([v[i],v[i+1]]);return r;}
writeFileSync(new URL('../src/models/angkutan/bandara.json',import.meta.url),'{\n'+Object.entries(out).map(([id,a])=>JSON.stringify(id)+':'+JSON.stringify(a)).join(',\n')+'\n}\n');
