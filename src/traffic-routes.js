import { distances, steer } from './lanes.js';

const clamp=t=>Math.max(0,Math.min(1,t));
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
export function junctionCurve(p,{path:q,from,at,turn}){
  const end=remaining(p,from)<.02,start=q.d.at(-1)-remaining(q,at);
  const before=Math.min(10,(p.d.at(-1)-remaining(p,from))*(end?.44:.8)),after=Math.min(10,remaining(q,at)*.44);
  const a=sampleLane(p,from-before*p.dir,{}),b=sampleLane(q,at+after*q.dir,{});
  const len=before+after,pull=Math.max(len,Math.hypot(b.x-a.x,b.n-a.n));
  const curve={a,b,turn,before,after,len,start,rate:1,u:a.ux*p.dir*pull,v:a.un*p.dir*pull,
    w:b.ux*q.dir*pull,h:b.un*q.dir*pull};
  // Metres on the ground for every metre counted along the two lanes.
  let sum=0,last=joinPose(curve,-before,1,{});
  for(let i=1;i<=12;i++){const o=joinPose(curve,-before+len*i/12,1,{});sum+=Math.hypot(o.x-last.x,o.n-last.n);last=o;}
  curve.rate=Math.max(.3,sum/len);
  return curve;
}

// Distance to where the vehicle leaves its lane: its exit, or else the end.
export const toExit=(v,p,s)=>v.exit?(v.exit.from-s)*p.dir:remaining(p,s);

// Offset runs from -before to after.
export function joinPose(curve,offset,dir,out){
  const {before,len,a,b,u,v,w,h}=curve;
  const t=clamp((offset+before)/len),r=1-t;
  const f=t*t*(3-2*t),df=6*t*r;
  const g=r*r*t,dg=r*(1-3*t),k=-r*t*t,dk=t*(3*t-2);
  out.x=a.x+(b.x-a.x)*f+u*g+w*k;
  out.n=a.n+(b.n-a.n)*f+v*g+h*k;
  const x=(b.x-a.x)*df+u*dg+w*dk,n=(b.n-a.n)*df+v*dg+h*dk;
  const size=Math.hypot(x,n)||1;
  out.ux=x*dir/size;out.un=n*dir/size;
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
