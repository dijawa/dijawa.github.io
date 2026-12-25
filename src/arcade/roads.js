import { roadWidths } from '../jakpus.js';

// Streets of central Jakarta as one graph for the driving games. Coordinates
// are metres, east and north. Toll roads and private ways are left out,
// unless a game asks for the toll road alone.
const size=48, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cell=(x,n)=>Math.floor(x/size)*20000+Math.floor(n/size);
const wrong=25;

export function roadGraph(roads,covered=()=>false,toll=false){
  const nodes=[],ids=new Map(),grid=new Map(),segments=[];
  const node=(x,n)=>{
    const key=Math.round(x*2)*1000000+Math.round(n*2);
    let id=ids.get(key);
    if(id===undefined){ids.set(key,id=nodes.length);nodes.push({x,n,links:[]});}
    return id;
  };
  for(const {pts,cls,flow,high} of roads){
    if(toll?cls!==0:!cls||cls>6||flow==='x')continue;
    const oneWay=flow==='+'||flow==='>'?1:flow==='-'||flow==='<'?-1:0;
    for(let i=2;i<pts.length;i+=2){
      const x=pts[i-2],n=pts[i-1],length=Math.hypot(pts[i]-x,pts[i+1]-n);
      if(length<.3)continue;
      const a=node(x,n),b=node(pts[i],pts[i+1]);
      if(a===b)continue;
      const dx=(pts[i]-x)/length,dn=(pts[i+1]-n)/length;
      // Alleys take longer than a street, and a ramp under a deck is hard to see.
      const slow=(cls===6?1.7:cls===5?1.2:1)*(covered(x+dx*length/2,n+dn*length/2,dx,dn)?3:1);
      const s={a,b,x,n,dx,dn,length,half:roadWidths[cls]/2,cls,oneWay,slow};
      // Metres above the ground at both ends, on a bridge.
      if(high){s.y0=high[i/2-1];s.y1=high[i/2];}
      segments.push(s);
      nodes[a].links.push({to:b,s,cost:length*slow*(oneWay<0?wrong:1)});
      nodes[b].links.push({to:a,s,cost:length*slow*(oneWay>0?wrong:1)});
      const r=14;
      for(let c=Math.floor((Math.min(x,pts[i])-r)/size);c<=Math.floor((Math.max(x,pts[i])+r)/size);c++)
        for(let d=Math.floor((Math.min(n,pts[i+1])-r)/size);d<=Math.floor((Math.max(n,pts[i+1])+r)/size);d++){
          const key=c*20000+d;
          let row=grid.get(key);
          if(!row)grid.set(key,row=[]);
          row.push(s);
        }
    }
  }
  // Keep only the connected network, so every trip has a route.
  const group=new Int32Array(nodes.length).fill(-1),counts=[];
  for(let i=0;i<nodes.length;i++)if(group[i]<0){
    const stack=[i];let count=0;
    group[i]=counts.length;
    while(stack.length){
      const at=stack.pop();count++;
      for(const {to} of nodes[at].links)if(group[to]<0){group[to]=counts.length;stack.push(to);}
    }
    counts.push(count);
  }
  const main=counts.indexOf(Math.max(...counts));
  // The two sides of a toll road never meet.
  const usable=s=>toll||group[s.a]===main;

  // Nearest street. `edge` is the distance past its kerb, negative on the road.
  function nearest(x,n,reach=60,fits){
    let best=null,score=Infinity;
    const r=Math.ceil(reach/size),key=cell(x,n);
    for(let ring=0;ring<=r;ring++){
      for(let i=-ring;i<=ring;i++)for(let j=-ring;j<=ring;j++){
        if(Math.max(Math.abs(i),Math.abs(j))!==ring)continue;
        for(const s of grid.get(key+i*20000+j)??[]){
          if(!usable(s)||fits&&!fits(s))continue;
          const t=clamp((x-s.x)*s.dx+(n-s.n)*s.dn,0,s.length);
          const px=s.x+s.dx*t,pn=s.n+s.dn*t,edge=Math.hypot(x-px,n-pn)-s.half;
          if(edge<score){score=edge;best={s,t,x:px,n:pn,edge};}
        }
      }
      if(best&&score<(ring-1)*size)break;
    }
    return best&&score<=reach?best:null;
  }

  function route(from,to){
    const a=nearest(from.x,from.n,120),b=nearest(to.x,to.n,120);
    if(!a||!b)return null;
    const cost=(s,d,forward)=>d*s.slow*(s.oneWay===(forward?-1:1)?wrong:1);
    if(a.s===b.s&&cost(a.s,1,b.t>=a.t)<wrong)
      return finish([a.x,a.n,b.x,b.n]);
    const best=new Map(),from_=new Map(),heap=[];
    const push=(id,g,prev)=>{
      if(g>=(best.get(id)??Infinity))return;
      best.set(id,g);from_.set(id,prev);
      const p=nodes[id];
      let i=heap.length;
      const row=[g+Math.hypot(p.x-b.x,p.n-b.n),id,g];
      heap.push(row);
      while(i){const up=(i-1)>>1;if(heap[up][0]<=row[0])break;heap[i]=heap[up];i=up;}
      heap[i]=row;
    };
    push(a.s.a,cost(a.s,a.t,false),-1);
    push(a.s.b,cost(a.s,a.s.length-a.t,true),-1);
    let done=Infinity,last=-1;
    while(heap.length){
      const [f,id,g]=heap[0],row=heap.pop();
      if(heap.length){
        let i=0;
        for(;;){
          let c=2*i+1;
          if(c>=heap.length)break;
          if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;
          if(heap[c][0]>=row[0])break;
          heap[i]=heap[c];i=c;
        }
        heap[i]=row;
      }
      if(f>=done)break;
      if(g>best.get(id))continue;
      for(const [end,d,forward] of [[b.s.a,b.t,true],[b.s.b,b.s.length-b.t,false]])
        if(id===end&&g+cost(b.s,d,forward)<done){done=g+cost(b.s,d,forward);last=id;}
      for(const {to,cost:c} of nodes[id].links)push(to,g+c,id);
    }
    if(last<0)return null;
    const points=[b.n,b.x];
    for(let id=last;id>=0;id=from_.get(id))points.push(nodes[id].n,nodes[id].x);
    points.push(a.n,a.x);
    return finish(points.reverse());
  }
  return {nodes,segments:segments.filter(usable),grid,nearest,route,
    around(x,n){return grid.get(cell(x,n))??[];}};
}

// Polyline with cumulative distances: p = x, n, x, n, …
export function finish(points){
  const p=[points[0],points[1]],d=[0];
  for(let i=2;i<points.length;i+=2){
    const l=Math.hypot(points[i]-p.at(-2),points[i+1]-p.at(-1));
    if(l<.05)continue;
    p.push(points[i],points[i+1]);d.push(d.at(-1)+l);
  }
  return {p,d,length:d.at(-1)};
}
export function at({p,d},s,out={}){
  if(d.length<2)return Object.assign(out,{x:p[0],n:p[1],dx:1,dn:0});
  let i=1;
  while(i<d.length-1&&d[i]<s)i++;
  const l=d[i]-d[i-1],t=clamp((s-d[i-1])/l,0,1);
  out.dx=(p[2*i]-p[2*i-2])/l;out.dn=(p[2*i+1]-p[2*i-1])/l;
  out.x=p[2*i-2]+out.dx*l*t;out.n=p[2*i-1]+out.dn*l*t;
  return out;
}
// Where a vehicle is along the line, and how far beside it.
export function along({p,d},x,n){
  let off=Infinity,s=0;
  for(let i=1;i<d.length;i++){
    const l=d[i]-d[i-1],dx=(p[2*i]-p[2*i-2])/l,dn=(p[2*i+1]-p[2*i-1])/l;
    const t=clamp((x-p[2*i-2])*dx+(n-p[2*i-1])*dn,0,l);
    const e=Math.hypot(x-p[2*i-2]-dx*t,n-p[2*i-1]-dn*t);
    if(e<off-.01){off=e;s=d[i-1]+t;}
  }
  return {s,off};
}
// The next real bend after s, seen over 24 metres around it.
export function nextTurn(line,s,ahead=220){
  const end=Math.min(line.length,s+ahead);
  for(let i=1;i<line.d.length-1;i++){
    const at_=line.d[i];
    if(at_<s+2)continue;
    if(at_>end)break;
    const a=at(line,Math.max(0,at_-12)),b=at(line,Math.min(line.length,at_+12));
    const turn=Math.atan2(a.dx*b.dn-a.dn*b.dx,a.dx*b.dx+a.dn*b.dn);
    if(Math.abs(turn)>.62)return {distance:at_-s,side:turn>0?'kiri':'kanan',back:Math.abs(turn)>2.5};
  }
  return null;
}
