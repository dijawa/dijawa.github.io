import { sections, stitchLines } from './ribbons.js';
import { roadWidths } from './jakpus.js';
import { suramaduLane } from './models/suramadu.js';
import { inCourt } from './carriage-areas.js';

// Keep a single speed per lane, including across tile cuts. Use only the
// outer lane of tertiary roads or a neighbourhood street for slow traffic.
// Around the two palaces of Central Java more lanes belong to carriages.
export function slowLane(cls,lane,seed,court=false) {
  if(cls!==5 && !((cls===4 || court && cls===3) && lane>=2))return false;
  const hash=Math.imul(seed^(seed>>>16)^Math.imul(lane,3812015801),2654435761)>>>0;
  return hash%100<(cls===5?32:court?42:18);
}

// Keep directions and ramp widths separate while joining road fragments.
// '+' and '-' follow or reverse the source, '>' and '<' are one-way ramps.
export function* streetLanes(roads) {
  const groups={street:[],oneWay:[],ramp:[],twoWayRamp:[]};
  const endpoints=new Map(),junctions=new Set();
  for(const {pts,cls,flow} of roads) {
    if(cls>5 || flow==='x')continue;
    const group=flow==='>'||flow==='<' ? groups.ramp :
      flow==='+'||flow==='-' ? groups.oneWay : flow==='r' ? groups.twoWayRamp : groups.street;
    let path=pts;
    if(flow==='-' || flow==='<'){
      path=new Float32Array(pts.length);
      for(let i=0;i<pts.length;i+=2){
        path[i]=pts[pts.length-i-2];
        path[i+1]=pts[pts.length-i-1];
      }
    }
    group.push({pts:path,w:roadWidths[cls]});
    // A ramp and the main road can meet in the middle of two otherwise
    // stitchable segments. Preserve that node for trip planning.
    for(const j of [0,path.length-2]){
      const key=Math.round(path[j]*2)*1000000+Math.round(path[j+1]*2);
      if(endpoints.has(key) && endpoints.get(key)!==group)junctions.add(key);
      endpoints.set(key,group);
    }
  }
  for(const rows of Object.values(groups)){
    const oneWay=rows===groups.oneWay || rows===groups.ramp;
    const ramp=rows===groups.ramp || rows===groups.twoWayRamp;
    for(const row of stitchLines(rows,oneWay,junctions))yield* lanesFor(row,oneWay,ramp);
  }
}

function* lanesFor(row,oneWay,ramp){
  const {pts,w}=row, cls=roadWidths.indexOf(w);
  const fork=oneWay ? Math.imul(Math.round(pts.at(-2)),83492791)^Math.round(pts.at(-1)) : 0;
  const seed=(Math.imul(Math.round(pts[0]),73856093)^Math.imul(Math.round(pts[1]),19349663)^fork)>>>0;
  // Where the bike lane has a separate map line, keep its own junction
  // node on both shores instead of also simulating it on the car deck.
  const separate=oneWay&&!ramp&&(cls===1||cls===3)&&suramaduLane(pts);
  const cars=separate==='moto' ? 0 : ramp ? 1 : cls===0 ? 3 : cls<=3 ? 2 : 1;
  const bike=oneWay && !ramp && cls>0 && cls<5 && separate!=='car';
  const lanes=oneWay ? cars+Number(bike) : ramp ? 2 : cls===0 ? 4 : cls<=2 ? 6 : cls<=4 ? 4 : 2;
  const radius=oneWay ? (cars*3.6+(bike?1.8:0))/2 : ramp ? 3.5 : w/2;
  const court=inCourt(pts[0],pts[1]);
  const paths=Array.from({length:lanes},(_,lane)=>{
    const dir=oneWay || lane%2===0 ? 1 : -1;
    const slow=slowLane(cls,lane,seed,court);
    const moto=oneWay ? lane===cars : !slow && cls!==0 && lane>=2 && lane<4;
    const off=oneWay ? (moto?radius-.9:(lane-(cars-1)/2)*3.6-(bike ? .9 : 0)) :
      ramp ? dir*1.75 :
      cls===0 ? dir*(lane<2 ? 1.8 : 5.4) :
      dir*w*(lane>=4 ? .087 : moto ? .424 : slow && cls>=3 && cls<5 ? .405 : cls<=2 ? .267 : .215);
    return {dir,cls,seed,lane,slow,moto,off,side:off/radius,p:[],axis:pts,ramp,oneWay,carsPerDirection:cars};
  });
  // Use the same rounded cross sections as the pavement, without end caps.
  sections(row,radius,'rail',(_,x,n,dx,dn)=>{
    for(const {p,side} of paths){
      const a=x+dx*side,b=n+dn*side;
      if(!p.length || Math.hypot(a-p.at(-2),b-p.at(-1))>.01)p.push(a,b);
    }
  });
  for(const path of paths)if(path.p.length>=4){
    path.p=Float32Array.from(path.p);
    path.parallel=paths.filter(q=>q!==path && q.dir===path.dir && !q.slow && !q.moto && q.p.length>=4);
    yield path;
  }
}

// The mapped railway is a chain of straight lines. Turn its corners into arcs
// that stay within `off` metres of the map, and stretch a sudden step to the
// next track into a gentle one. Returns the new points and a function that
// moves a distance along the old line to the new one.
export function roundTrack(points,off=1.2) {
  const old=distances(points),length=(a,b)=>Math.hypot(b.x-a.x,b.n-a.n);
  let rows=[];
  for(let i=0;i<old.length;i++)if(!i||old[i]-rows.at(-1).at>.01)rows.push({x:points[2*i],n:points[2*i+1],at:old[i]});
  const turn=(a,b,c)=>{
    const ux=b.x-a.x,un=b.n-a.n,vx=c.x-b.x,vn=c.n-b.n;
    return Math.atan2(ux*vn-un*vx,ux*vx+un*vn);
  };
  const toward=(a,b,d)=>{const f=d/length(a,b);return {x:a.x+(b.x-a.x)*f,n:a.n+(b.n-a.n)*f,at:a.at+(b.at-a.at)*f};};
  // A short stub at either end of the line points anywhere.
  while(rows.length>3&&length(rows[0],rows[1])<11&&Math.abs(turn(...rows.slice(0,3)))>.35)rows.splice(1,1);
  while(rows.length>3&&length(rows.at(-2),rows.at(-1))<11&&Math.abs(turn(...rows.slice(-3)))>.35)rows.splice(-2,1);
  for(let i=1;i+2<rows.length;i++){
    const [a,b,c,d]=rows.slice(i-1,i+3),one=turn(a,b,c),two=turn(b,c,d);
    if(length(b,c)>8||one*two>0||Math.min(Math.abs(one),Math.abs(two))<.5)continue;
    rows.splice(i,2,toward(b,a,Math.min(45,length(a,b)*.5)),toward(c,d,Math.min(45,length(c,d)*.5)));
  }
  const out=[rows[0]];
  for(let i=1;i<rows.length-1;i++){
    const a=rows[i-1],b=rows[i],c=rows[i+1],angle=turn(a,b,c),size=Math.abs(angle);
    if(size<.004){out.push(b);continue;}
    const cut=Math.min(length(a,b)*.499,length(b,c)*.499,off/Math.tan(size/4)),from=toward(b,a,cut),to=toward(b,c,cut);
    const radius=cut/Math.tan(size/2),steps=Math.max(2,Math.ceil(size/.035)),l=length(a,b),ux=(b.x-a.x)/l,un=(b.n-a.n)/l;
    for(let k=0;k<=steps;k++){
      const f=k/steps,w=size*f,side=Math.sign(angle)*radius*(1-Math.cos(w)),ahead=radius*Math.sin(w);
      out.push({x:from.x+ux*ahead-un*side,n:from.n+un*ahead+ux*side,at:from.at+(to.at-from.at)*f});
    }
  }
  out.push(rows.at(-1));
  const flat=out.flatMap(p=>[p.x,p.n]),d=distances(flat);
  return {points:flat,move(at){
    if(at>=out.at(-1).at)return d.at(-1)+at-out.at(-1).at;
    let a=0,b=out.length-1;
    while(b-a>1){const m=(a+b)>>1;if(out[m].at<=at)a=m;else b=m;}
    return d[a]+(d[b]-d[a])*(at-out[a].at)/(out[b].at-out[a].at||1);
  }};
}

export function distances(p) {
  const d=new Float64Array(p.length/2);
  for(let i=1;i<d.length;i++)d[i]=d[i-1]+Math.hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1]);
  return d;
}

// Average the polyline over a short wheelbase. Integrating each change in
// tangent gives continuous position AND heading, even across adjacent bends.
export function steer({p,d},i,s,reach,out) {
  const len=d[i+1]-d[i];
  let ux=(p[2*i+2]-p[2*i])/len, un=(p[2*i+3]-p[2*i+1])/len;
  let x=p[2*i]+ux*(s-d[i]),n=p[2*i+1]+un*(s-d[i]);
  for(let k=i;k>0 && d[k]>s-reach;k--) bend(k,-1);
  for(let k=i+1;k<d.length-1 && d[k]<s+reach;k++) bend(k,1);
  function bend(k,side) {
    const f=(reach-Math.abs(s-d[k]))/(2*reach);
    const a=(p[2*k+2]-p[2*k])/(d[k+1]-d[k])-(p[2*k]-p[2*k-2])/(d[k]-d[k-1]);
    const b=(p[2*k+3]-p[2*k+1])/(d[k+1]-d[k])-(p[2*k+1]-p[2*k-1])/(d[k]-d[k-1]);
    x+=a*f*f*reach;n+=b*f*f*reach;ux+=side*a*f;un+=side*b*f;
  }
  const size=Math.hypot(ux,un)||1;
  out.x=x;out.n=n;out.ux=ux/size;out.un=un/size;
  return out;
}
