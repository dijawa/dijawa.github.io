import { sections, stitchLines } from './ribbons.js';
import { roadWidths } from './jakpus.js';

// Keep a single speed per lane, including across tile cuts. Use only the
// outer lane of tertiary roads or a neighbourhood street for slow traffic.
export function slowLane(cls,lane,seed) {
  if(cls!==5 && !(cls===4 && lane>=2))return false;
  const hash=Math.imul(seed^(seed>>>16)^Math.imul(lane,3812015801),2654435761)>>>0;
  return hash%100<(cls===5?32:18);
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
  const cars=ramp ? 1 : cls===0 ? 3 : cls<=3 ? 2 : 1;
  const bike=oneWay && !ramp && cls>0 && cls<5;
  const lanes=oneWay ? cars+Number(bike) : ramp ? 2 : cls===0 ? 4 : cls<=2 ? 6 : cls<=4 ? 4 : 2;
  const radius=oneWay ? (cars*3.6+(bike?1.8:0))/2 : ramp ? 3.5 : w/2;
  const paths=Array.from({length:lanes},(_,lane)=>{
    const dir=oneWay || lane%2===0 ? 1 : -1;
    const slow=slowLane(cls,lane,seed);
    const moto=oneWay ? lane===cars : !slow && cls!==0 && lane>=2 && lane<4;
    const off=oneWay ? (moto?radius-.9:(lane-(cars-1)/2)*3.6-(bike ? .9 : 0)) :
      ramp ? dir*1.75 :
      cls===0 ? dir*(lane<2 ? 1.8 : 5.4) :
      dir*w*(lane>=4 ? .087 : moto ? .424 : slow && cls===4 ? .405 : cls<=2 ? .267 : .215);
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
