import { distances } from './lanes.js';
import { project, remaining, sampleLane } from './traffic-routes.js';

const key=(x,n)=>Math.round(x*2)*1000000+Math.round(n*2);
const length=p=>p.d.at(-1);
export const progress=(p,s)=>p.dir>0?s:length(p)-s;
const place=(p,t)=>p.dir>0?t:length(p)-t;
const left=p=>p.off*p.dir;

function level(p,s){
  if(!p.heights)return 0;
  let i=0;
  while(i+2<p.d.length&&p.d[i+1]<=s)i++;
  return p.heights[i]+(p.heights[i+1]-p.heights[i])*(s-p.d[i])/(p.d[i+1]-p.d[i]);
}

// Whether two lanes have parted, 30 metres past the place where they meet.
function apart(p,s,q,at){
  const a=sampleLane(p,place(p,Math.min(length(p),progress(p,s)+30)),{}),b=sampleLane(q,place(q,Math.min(length(q),progress(q,at)+30)),{});
  return Math.hypot(a.x-b.x,a.n-b.n)>9;
}

function extent(p){
  if(p.extent)return p.extent;
  const box=[Infinity,Infinity,-Infinity,-Infinity];
  for(let i=0;i<p.p.length;i+=2){
    box[0]=Math.min(box[0],p.p[i]);box[1]=Math.min(box[1],p.p[i+1]);
    box[2]=Math.max(box[2],p.p[i]);box[3]=Math.max(box[3],p.p[i+1]);
  }
  return p.extent=box;
}

/**
 * Where a lane leads. A fork lies at a distance along the lane and holds the links that leave it there.
 * Roads that share a map node are linked at that node, also when one of them passes straight through.
 * A lane that ends without a node, such as a ramp that reaches the road beside it, continues on the
 * nearest lane that fits. At a dead end the vehicle turns round.
 */
export class RoadGraph{
  axes=new Map();
  nodes=new Map();
  version=0;
  // Lanes taken by buses, and streets that a flyover repeats: (x,n,ux,un) => boolean.
  constructor(paths=[],{reserved,deck}={}){this.reserved=reserved;this.deck=deck;this.add([...paths]);}

  add(paths){
    const fresh=new Map(),uses=new Map();
    for(const p of paths)if(p.axis){
      let row=fresh.get(p.axis);
      if(!row){
        fresh.set(p.axis,row={axis:p.axis,lanes:[],marks:[]});
        for(let i=0;i<p.axis.length;i+=2){const k=key(p.axis[i],p.axis[i+1]);uses.set(k,(uses.get(k)??0)+1);}
      }
      row.lanes.push(p);
    }
    for(const row of fresh.values()){
      const a=row.axis;
      for(let i=0;i<a.length;i+=2){
        const k=key(a[i],a[i+1]);
        if(i&&i<a.length-2&&uses.get(k)<2&&!this.nodes.has(k))continue;
        row.marks.push([i/2,k]);
        let rows=this.nodes.get(k);
        if(!rows)this.nodes.set(k,rows=[]);
        rows.push([row,i/2]);
      }
      this.axes.set(a,row);
    }
    this.version++;
  }
  remove(paths){
    for(const p of paths){
      const row=this.axes.get(p.axis);
      if(!row)continue;
      this.axes.delete(p.axis);
      for(const [,k] of row.marks){
        // A closed road visits the same node twice. The first pass removes both marks.
        const rows=this.nodes.get(k);
        if(!rows)continue;
        const rest=rows.filter(([r])=>r!==row);
        if(rest.length)this.nodes.set(k,rest);else this.nodes.delete(k);
      }
    }
    this.version++;
  }

  // Stretches of a lane without traffic of its own, as distances travelled.
  taken(p){
    if(p.taken)return p.taken;
    const rows=[],{reserved,deck}=this;
    if(!p.heights&&(reserved||deck)){
      const q={},end=length(p),n=Math.max(1,Math.ceil(end/6));
      let last=null;
      for(let i=0;i<=n;i++){
        const t=end*i/n;
        sampleLane(p,place(p,t),q);
        const kind=reserved?.(q.x,q.n,q.ux,q.un)?1:deck?.(q.x+q.un*p.off,q.n-q.ux*p.off,q.ux,q.un)||deck?.(q.x,q.n,q.ux,q.un)?2:0;
        if(kind&&last?.kind===kind)last.b=t;
        else if(kind)rows.push(last={a:t,b:t,kind});
        else last=null;
      }
    }
    return p.taken=rows;
  }
  open(p,t,rows=this.taken(p)){return !rows.some(r=>t>r.a-9&&t<r.b+3);}

  // Vehicles leave a taken stretch in time, or keep using it when there is no other way.
  gaps(p,nearby){
    if(p.gaps&&p.gapVersion===this.version)return p.gaps;
    p.gapVersion=this.version;
    return p.gaps=this.taken(p).flatMap(({a,b,kind})=>{
      const from=Math.max(0,a-4),point=sampleLane(p,place(p,from),{});
      const links=kind===1?(p.parallel??[]).flatMap(q=>{
        const at=project(q,point.x,point.n,place(p,from)),t=progress(q,at);
        return this.open(q,t+9)&&length(q)-t>30?[this.link(p,place(p,from),q,place(q,Math.min(length(q)-14,t+9)),0,.3)]:[];
      }):this.beside(p,place(p,from),nearby.filter(q=>q.heights),14,.9);
      return links.length?[{a:from,b,links}]:[];
    });
  }

  // Vehicles that meet at the same node give way to each other.
  link(p,from,q,at,turn,cost,node){
    const o=sampleLane(q,at,{});
    return {path:q,from,at,turn,cost,node:node??key(o.x,o.n),ux:o.ux*q.dir,un:o.un*q.dir};
  }

  // Lanes within reach of a point where a lane stops, in the direction of travel.
  beside(p,s,nearby,reach,straight=-.3){
    const o=sampleLane(p,s,{}),ux=o.ux*p.dir,un=o.un*p.dir,h=level(p,s),rows=[];
    for(const q of nearby){
      if(q.axis===p.axis||q.moto!==p.moto||q.slow!==p.slow)continue;
      const [a,b,c,d]=extent(q);
      if(o.x<a-reach||o.x>c+reach||o.n<b-reach||o.n>d+reach)continue;
      const near=project(q,o.x,o.n),r=sampleLane(q,near,{}),x=r.x-o.x,n=r.n-o.n,dist=Math.hypot(x,n);
      const dot=(ux*r.ux+un*r.un)*q.dir;
      if(dist>reach||Math.abs(level(q,near)-h)>.8||dot<straight&&(straight>0||dot>-.9||dist<3))continue;
      const t=progress(q,near)+(dot>0?Math.max(4,dist*.6):3);
      if(length(q)-t<(t<6?4:24)||!this.open(q,t))continue;
      const v=sampleLane(q,place(q,t),{});
      if(dot>0&&(v.x-o.x)*ux+(v.n-o.n)*un<0)continue;
      rows.push(this.link(p,s,q,place(q,t),Math.atan2(ux*r.un*q.dir-un*r.ux*q.dir,dot),dist*.12+(1-dot)*3));
    }
    return rows.sort((a,b)=>a.cost-b.cost).slice(0,4);
  }

  // Turn round halfway, onto the lane for the opposite direction.
  around(p,s){
    const from=s+10*p.dir,o=sampleLane(p,s,{});
    if(p.ramp||remaining(p,s)<16)return;
    const near=(this.axes.get(p.axis)?.lanes??[]).filter(q=>q.dir!==p.dir&&q.moto===p.moto&&q.first!==undefined&&!q.shared)
      .sort((a,b)=>Math.abs(a.off-p.off)-Math.abs(b.off-p.off))[0];
    if(!near)return;
    const t=progress(near,project(near,o.x,o.n));
    if(length(near)-t<30||!this.open(near,t))return;
    return this.link(p,from,near,place(near,Math.max(0,t-6)),-Math.PI,11);
  }

  forks(p,nearby=[]){
    if(p.forks&&p.forkVersion===this.version&&!p.loose)return p.forks;
    p.forkVersion=this.version;p.loose=false;
    const forks=[],end=length(p),row=this.axes.get(p.axis),a=p.axis,dir=p.dir;
    if(row){
      const N=a.length/2,own=row.d??=distances(a),total=own.at(-1);
      const guess=(q,line,i)=>length(q)*(line.d??=distances(line.axis))[i]/line.d.at(-1);
      // Only the lane next to the kerb turns left halfway, only the inner one turns right.
      const outer=p.parallel?.some(q=>left(q)>left(p)),inner=p.moto||p.parallel?.some(q=>left(q)<left(p));
      for(const [i,k] of row.marks){
        const before=i-dir;
        if(before<0||before>=N)continue;
        const last=i===(dir>0?N-1:0),x=a[2*i],n=a[2*i+1],dx=x-a[2*before],dn=n-a[2*before+1],links=[];
        const from=last?place(p,end):project(p,x,n,end*own[i]/total);
        if(!last&&progress(p,from)<12)continue;
        for(const [other,j] of this.nodes.get(k)??[])for(const q of other.lanes){
          if(q.moto!==p.moto||q.shared&&q.cls!==5&&!q.ramp)continue;
          const back=other===row&&j===i;
          if(other===row&&!(back?last&&q.dir!==dir:last&&q===p))continue;
          const next=j+q.dir,b=other.axis;
          if(next<0||next*2>=b.length)continue;
          const u=b[2*next]-b[2*j],v=b[2*next+1]-b[2*j+1];
          const dot=(dx*u+dn*v)/(Math.hypot(dx,dn)*Math.hypot(u,v)||1),turn=Math.atan2(dx*v-dn*u,dx*u+dn*v);
          if(!back&&dot<-.65||!last&&(turn>0?outer:inner))continue;
          const at=j===(q.dir>0?0:b.length/2-1)?place(q,0):project(q,x,n,guess(q,other,j)),t=progress(q,at);
          if(t>.01&&length(q)-t<24||Math.abs(level(p,from)-level(q,at))>1||!this.open(q,t))continue;
          // Two lines drawn side by side for one street are no junction.
          if(!last&&!apart(p,from,q,at))continue;
          const cost=(back?11:(1-dot)*3)+Math.abs(left(p)-left(q))*.45+(q.slow!==p.slow?4:0);
          links.push(this.link(p,from,q,at,back?-Math.PI:turn,cost,k));
        }
        if(links.length)forks.push({s:progress(p,from),must:last,links});
      }
    }
    for(const {a:s,links} of this.gaps(p,nearby))forks.push({s,must:true,links});
    const final=forks.find(f=>f.must&&f.s>end-.02);
    if(!final||final.links.every(l=>l.cost>=11)){
      const links=this.beside(p,place(p,end),nearby,32);
      if(final)final.links.push(...links);
      else if(links.length)forks.push({s:end,must:true,links});
      else p.loose=true;
    }
    return p.forks=forks.sort((a,b)=>a.s-b.s);
  }
}

// Look up the links of the lanes near the camera, and note which lanes are fed by another one.
// Some pieces of flyover end in the air of the map. Where the camera sees such an end, nobody drives there.
export function connect(paths,graph=new RoadGraph(paths),seen=()=>false){
  for(const p of paths)p.inbound=p.dead=false;
  for(const p of paths){
    const forks=p.axis?graph.forks(p,paths):[];
    p.exits=forks.find(f=>f.must&&f.s>length(p)-.02)?.links??null;
    for(const f of forks)for(const l of f.links)if(l.path.first!==undefined&&progress(l.path,l.at)<6)l.path.inbound=true;
  }
  const end={};
  for(let i=0,more=true;i<4&&more;i++){
    more=false;
    for(const p of paths){
      if(p.dead||p.slow)continue;
      const loop=length(p)<60&&p.exits?.every(l=>Math.abs(l.turn)>2.6);
      if(!loop&&p.exits?.some(l=>!l.path.dead))continue;
      if(!loop){
        sampleLane(p,place(p,length(p)),end);
        if(!seen(end.x,end.n,p.heights?.at(p.dir>0?-1:0)??0))continue;
      }
      p.dead=more=true;
    }
  }
  return graph;
}
