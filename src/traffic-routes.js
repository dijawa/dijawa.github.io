import { distances, steer } from './lanes.js';

const clamp=t=>Math.max(0,Math.min(1,t));
const node=(p,i)=>Math.round(p[i]*2)*1000000+Math.round(p[i+1]*2);
export const remaining=(path,s)=>path.dir>0?path.d.at(-1)-s:s;
export const along=(path,t)=>path.dir>0?t:path.d.at(-1)-t;

// Some central flyovers overlay the middle of a longer, continuous one-way
// street. Match both portals to that street, then splice in the deck samples
// for all its lanes. Do not spawn a second stream on the same pavement.
export function integrateDecks(paths,decks){
  const candidates=paths.filter(p=>p.oneWay && p.lane===0 && !p.ramp && p.cls<=3);
  const matched=new Map();
  for(const deck of decks){
    const rows=deck.sections;
    if(deck.regional || !deck.lanes || deck.twoWay || deck.busOnly ||
      rows[0][2] || rows.at(-1)[2])continue;
    const [x,n]=rows[0],[u,v]=rows.at(-1);
    let best=Infinity,match;
    for(const path of candidates){
      if(path.carsPerDirection!==deck.lanes || matched.has(path.axis))continue;
      const p=path.axis;
      let near=false;
      for(let i=2;i<p.length;i+=2){
        if(x>=Math.min(p[i-2],p[i])-6 && x<=Math.max(p[i-2],p[i])+6 &&
           n>=Math.min(p[i-1],p[i+1])-6 && n<=Math.max(p[i-1],p[i+1])+6){near=true;break;}
      }
      if(!near)continue;
      const axis={p,d:distances(p)};
      const a=project(axis,x,n),b=project(axis,u,v);
      if(b-a<20)continue;
      let error=0;
      for(const f of [0,.25,.5,.75,1]){
        const [px,pn]=rows[Math.round(f*(rows.length-1))];
        const q=sampleLane(axis,project(axis,px,pn),{});
        error=Math.max(error,Math.hypot(q.x-px,q.n-pn));
      }
      if(error<5 && error<best){match=path;best=error;}
    }
    if(match)matched.set(match.axis,deck);
  }
  for(const path of paths){
    const deck=matched.get(path.axis);
    if(!deck)continue;
    const {p,side}=path,d=distances(p),rows=deck.sections;
    const a=project({p,d},...rows[0].slice(0,2)),b=project({p,d},...rows.at(-1).slice(0,2));
    const points=[],rise=[];
    const add=(x,n,h)=>{
      if(points.length && Math.hypot(points.at(-2)-x,points.at(-1)-n)<.05)return;
      points.push(x,n);rise.push(h);
    };
    for(let i=0;i<d.length && d[i]<a-3;i++)add(p[i*2],p[i*2+1],0);
    for(const [x,n,h,dx,dn] of rows)add(x+dx*side,n+dn*side,h);
    for(let i=0;i<d.length;i++)if(d[i]>b+3)add(p[i*2],p[i*2+1],0);
    path.p=Float32Array.from(points);
    path.heights=Float32Array.from(rise);
  }
  return new Set(matched.values());
}

// Join by the original map node, never by proximity of the offset lanes.
// Grade-separated crossings have no shared node.
export function connect(paths){
  const starts=new Map();
  for(const p of paths){
    p.inbound=false;
    p.exits=null;
    p.junction=null;
    if(!p.axis)continue;
    const a=p.axis;
    const key=node(a,p.dir>0?0:a.length-2);
    let group=starts.get(key);
    if(!group)starts.set(key,group=[]);
    group.push(p);
  }
  for(const p of paths){
    if(!p.axis)continue;
    const a=p.axis, end=p.dir>0?a.length-2:0;
    const key=node(a,end);
    const rows=starts.get(key);
    if(!rows)continue;
    const i=end-2*p.dir,dx=a[end]-a[i],dn=a[end+1]-a[i+1];
    for(const q of rows){
      if(q.moto!==p.moto || q.slow!==p.slow || (p.axis===q.axis && p!==q))continue;
      const from=p.heights?.at(p.dir>0?-1:0)??0,to=q.heights?.at(q.dir>0?0:-1)??0;
      if(Math.abs(from-to)>1.5)continue;
      const b=q.axis,j=q.dir>0?0:b.length-2,k=j+2*q.dir;
      const u=b[k]-b[j],v=b[k+1]-b[j+1];
      const dot=(dx*u+dn*v)/(Math.hypot(dx,dn)*Math.hypot(u,v));
      if(!(dot>-.65))continue;
      const turn=Math.atan2(dx*v-dn*u,dx*u+dn*v);
      const cost=(1-dot)*3+Math.abs(p.off*p.dir-q.off*q.dir)*.45;
      (p.exits??=[]).push({path:q,turn,cost});
      p.junction=key;
      q.inbound=true;
    }
  }
}

// Choose a destination a few links away. Prefer a through route and a
// matching lane. Branch preferences stay stable for the life of the trip.
// A long articulated truck keeps to the larger roads where it can.
export function itinerary(start,id,long=false){
  const route=[];
  let p=start,hash=id;
  for(let i=0;i<6 && p.exits;i++){
    let best,score=Infinity;
    for(const exit of p.exits){
      hash=(Math.imul(hash,1664525)+1013904223)>>>0;
      const penalty=exit.cost+(exit.path.exits?0:2)+(long&&exit.path.cls>2?9:0)+(hash/4294967296)*3;
      if(penalty<score){best=exit;score=penalty;}
    }
    route.push(best);
    p=best.path;
    if(p===start)break;
  }
  return route;
}

export function sampleLane(path,s,out){
  const d=path.d;
  let i=0,j=d.length-1;
  while(j-i>1){
    const m=(i+j)>>1;
    if(d[m]<=s)i=m;else j=m;
  }
  return steer(path,i,s,path.moto?3:5,out);
}

// Cubic Hermite connection, with tangents expressed in travel direction.
// The first and last samples coincide with the ordinary lane interpolator.
export function junctionCurve(p,q){
  const before=Math.min(10,p.d.at(-1)*.44),after=Math.min(10,q.d.at(-1)*.44);
  const a=sampleLane(p,along(p,p.d.at(-1)-before),{});
  const b=sampleLane(q,along(q,after),{});
  const len=before+after;
  return {a,b,before,after,len,u:a.ux*p.dir*len,v:a.un*p.dir*len,
    w:b.ux*q.dir*len,h:b.un*q.dir*len};
}

export function joinPose(curve,offset,dir,out){
  const {before,len,a,b,u,v,w,h}=curve;
  const t=clamp((offset+before)/len),r=1-t;
  const f=t*t*(3-2*t),df=6*t*r;
  const g=r*r*t,dg=r*(1-3*t),k=-r*t*t,dk=t*(3*t-2);
  out.x=a.x+(b.x-a.x)*f+u*g+w*k;
  out.n=a.n+(b.n-a.n)*f+v*g+h*k;
  const x=(b.x-a.x)*df+u*dg+w*dk,n=(b.n-a.n)*df+v*dg+h*dk;
  const length=Math.hypot(x,n)||1;
  out.ux=x*dir/length;out.un=n*dir/length;
  return out;
}

// Project onto a parallel lane near the same distance, including curves
// whose inner and outer arcs are of unequal length.
export function project(path,x,n,guess){
  const {d,p}=path;
  let score=Infinity,s=guess;
  for(let i=1;i<d.length;i++){
    const dx=p[2*i]-p[2*i-2],dn=p[2*i+1]-p[2*i-1];
    const u=x-p[2*i-2],v=n-p[2*i-1];
    const t=clamp((u*dx+v*dn)/(dx*dx+dn*dn));
    const at=d[i-1]+(d[i]-d[i-1])*t;
    const err=(u-t*dx)**2+(v-t*dn)**2+(guess===undefined?0:.001*(at-guess)**2);
    if(err<score){score=err;s=at;}
  }
  return s;
}
