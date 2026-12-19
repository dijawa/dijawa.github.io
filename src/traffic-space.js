// Horizontal half-extents include mirrors and a small clearance. The long
// tankers and mixers need more space than the default gap between cars.
export function footprint(type) {
  if(type.startsWith('truck'))return [4.6,1.45];
  if(type.startsWith('moto') || type==='bebek')return [1.2,.53];
  if(type.startsWith('bajaj') || type==='becak')return [1.6,.83];
  if(type==='bus')return [6.2,1.5];
  return [2.72,1.16];
}

// Separating axes of the two vehicle bodies, in east/north coordinates.
export function overlaps(a,b,x=b.x-a.x,n=b.n-a.n) {
  if(Math.abs(a.y-b.y)>2.6)return false;
  const c=Math.abs(a.ux*b.ux+a.un*b.un),s=Math.abs(a.ux*b.un-a.un*b.ux);
  return Math.abs(x*a.ux+n*a.un)<a.l+b.l*c+b.w*s &&
    Math.abs(n*a.ux-x*a.un)<a.w+b.w*c+b.l*s &&
    Math.abs(x*b.ux+n*b.un)<b.l+a.l*c+a.w*s &&
    Math.abs(n*b.ux-x*b.un)<b.w+a.w*c+a.l*s;
}

// Reserve both the occupied space and the proposed step. A merging vehicle
// must wait for an existing vehicle, regardless of the camera's draw order.
export class TrafficSpace {
  grid=new Map();
  waiting=new Map();
  previous=[];
  begin(){
    this.grid.clear();
    this.waiting.clear();
    for(const v of this.previous)this.insert(v);
    this.previous.length=0;
  }
  // At a completely locked merge, retire one ambient vehicle in the cycle.
  // A queue behind a red light or a stopped bus never forms such a cycle.
  locked(v,other,dt){
    v.wait=(v.wait??0)+dt;
    if(v.wait<4)return false;
    for(let next=other;next;next=this.waiting.get(next)){
      if(next===v)return true;
    }
    this.waiting.set(v,other);
    return false;
  }
  insert(v){
    const key=Math.floor(v.x/14)*20000+Math.floor(v.n/14);
    let bucket=this.grid.get(key);
    if(!bucket)this.grid.set(key,bucket=[]);
    bucket.push(v);
    v.cell=key;
  }
  blocker(p,self){
    const key=Math.floor(p.x/14)*20000+Math.floor(p.n/14);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const bucket=this.grid.get(key+i*20000+j);
      if(!bucket)continue;
      for(const other of bucket){
        if(other===self || Math.abs(p.y-other.y)>2.6)continue;
        const x=other.x-p.x,n=other.n-p.n;
        if(overlaps(p,other,x,n))return other;
        if(other.speed===0)continue;
        // Predict a merge or crossing before both noses occupy the junction.
        // Give priority to the vehicle further along, breaking ties by ID.
        const dx=p.ux*self.dir,dn=p.un*self.dir;
        const u=other.ux*other.dir,v=other.un*other.dir;
        if(dx*u+dn*v>.999 || x*dx+n*dn<0)continue;
        const lead=x*(dx+u)+n*(dn+v);
        if(lead<-.1 || (Math.abs(lead)<=.1 && self.id<other.id))continue;
        const du=dx-u,dv=dn-v;
        const t=Math.min(5,(x*du+n*dv)/(du*du+dv*dv));
        if(t>0 && overlaps(p,other,x-t*du,n-t*dv))return other;
      }
    }
    return null;
  }
  commit(v,p){
    const key=Math.floor(p.x/14)*20000+Math.floor(p.n/14);
    v.x=p.x;v.n=p.n;v.y=p.y;v.ux=p.ux;v.un=p.un;
    if(v.cell!==key)this.insert(v);
    this.previous.push(v);
  }
}

// A slot only spawns a vehicle on entry. After that its actual distance is
// independent of the clock, so a queue can stop and restart without jumping.
export function populate(path,frame,travel,fill,lod) {
  const {d,first,last,seed,lane,dir,moto}=path;
  const gap=moto ? 3.25 : 6.9;
  const shift=travel*dir + seed%67 + lane*1.91;
  const lo=Math.ceil((d[first]-shift)/gap/lod)*lod;
  const hi=Math.ceil((d[last]-shift)/gap/lod)*lod;
  const cars=path.cars??=[];
  const continuous=path.frame===frame-1 && path.lod===lod;
  let size=0;
  if(continuous)for(const car of cars){
    if(car.done || car.chance>fill || car.s<d[first] || car.s>=d[last])continue;
    cars[size++]=car;
  }
  cars.length=size;
  for(let k=lo;k<hi;k+=lod){
    if(continuous && k>=path.lo && k<path.hi && fill<=path.fill){
      k=path.hi-lod;
      continue;
    }
    const id=(Math.imul(k,1597334677)^seed^Math.imul(lane,3812015801))>>>0;
    const chance=((id^(id>>>16))>>>0)/4294967296;
    if(chance>fill || (continuous && k>=path.lo && k<path.hi && chance<=path.fill))continue;
    cars.push({id,chance,dir,s:k*gap+shift,speed:Infinity});
  }
  path.frame=frame;path.lod=lod;path.lo=lo;path.hi=hi;path.fill=fill;
  return cars;
}
