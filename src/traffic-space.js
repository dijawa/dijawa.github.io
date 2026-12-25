// Horizontal half-extents include mirrors and a small clearance. The long
// tankers and mixers need more space than the default gap between cars.
export function footprint(type) {
  if(type==='semi')return [7.9,1.45];
  if(type==='truckBak')return [3.65,1.3];
  if(type.startsWith('truck'))return [4.6,1.45];
  if(type.startsWith('moto') || type==='bebek')return [1.2,.53];
  if(type.startsWith('bajaj') || type.startsWith('becak'))return [1.6,.83];
  if(type.startsWith('bus'))return [6.2,1.5];
  return [2.72,1.16];
}

// Two articulated trucks reach 15.8 metres, so neighbouring cells cover every pair.
const cellSize=17;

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
  entries=new Map();
  // Looks up a named place, see trips.js.
  find=null;
  previous=[];
  begin(){
    this.grid.clear();
    this.waiting.clear();
    for(const v of this.previous)this.insert(v);
    this.previous.length=0;
  }
  // Arbitrate before advancing any vehicle. A driver already inside the
  // junction retains priority until the rear clears the merge.
  reserve(v,left){
    const key=v.exit?.node;
    // Whoever cannot move on anyway does not keep the others waiting.
    if(key==null || left>33 || (v.idle>3 || left>v.l+3 && (v.full || v.signal?.stopped)))return;
    const old=this.entries.get(key);
    const score=left<=v.l+6 ? left-30 :
      left/Math.max(3,v.speed)-(v.emergency?2:0)-Math.min(2,v.queueTime||0);
    if(!old || score<old.score || score===old.score && v.id<old.v.id)
      this.entries.set(key,{score,v});
  }
  mustYield(v,left){
    const entry=this.entries.get(v.exit?.node);
    if(!entry || entry.v===v || v.idle>5 || Math.abs(v.y-entry.v.y)>2.6)return false;
    const other=entry.v;
    // Neighbouring lanes continuing side by side can proceed together.
    if(other.owner.axis===v.owner.axis && other.exit?.path.axis===v.exit?.path.axis &&
      other.exit?.path!==v.exit?.path)return false;
    return left>v.l+3;
  }
  // Detect circular waits separately from ordinary queues.
  locked(v,other,dt){
    v.wait=(v.wait??0)+dt;
    if(v.wait<1.5)return false;
    for(let next=other;next;next=this.waiting.get(next)){
      if(next===v)return true;
    }
    this.waiting.set(v,other);
    return false;
  }
  insert(v){
    const key=Math.floor(v.x/cellSize)*20000+Math.floor(v.n/cellSize);
    let bucket=this.grid.get(key);
    if(!bucket)this.grid.set(key,bucket=[]);
    bucket.push(v);
    v.cell=key;
  }
  // Look ahead along the actual direction of travel. Crossing vehicles
  // compare arrival windows before either nose reaches the conflict point.
  pace(car,desired){
    const dx=car.ux*car.dir,dn=car.un*car.dir;
    const key=car.cell,speed=car.speed;
    car.leader=null;car.gap=Infinity;car.yielding=false;
    let limit=desired;
    const radius=speed>6 || car.emergency?2:1;
    for(let i=-radius;i<=radius;i++)for(let j=-radius;j<=radius;j++){
      const bucket=this.grid.get(key+i*20000+j);
      if(!bucket)continue;
      for(const o of bucket){
        if(o===car || Math.abs(car.y-o.y)>2.6)continue;
        const x=o.x-car.x,n=o.n-car.n;
        const a=x*dx+n*dn,b=n*dx-x*dn;
        const u=o.ux*o.dir,v=o.un*o.dir,dot=dx*u+dn*v;
        if(a<0){
          if(o.emergency && !car.emergency && a> -28 && dot>.88 && Math.abs(b)<3.4)
            car.yielding=true;
          continue;
        }
        if(a>32)continue;
        const cross=dx*v-dn*u;
        const ahead=Number.isFinite(o.speed)?o.speed:desired;
        if(dot>.84 && Math.abs(b)<car.w+o.w+Math.min(1.1,Math.abs(cross)*o.l)){
          const gap=Math.max(0,a-car.l-o.l*dot-o.w*Math.abs(cross));
          if(gap<car.gap){car.gap=gap;car.leader=o;}
          const room=Math.max(0,gap-.95);
          limit=Math.min(limit,Math.sqrt(ahead*ahead+5*room),
            room/car.headway+ahead*.42);
        }else if(Math.abs(cross)>.13 && Math.abs(b)<26){
          const other=-b/cross,own=a+dot*other;
          if(other< -o.l || own<0 || own>30 || other>29)continue;
          const ta=own/Math.max(speed,2),tb=other/Math.max(ahead,2);
          // The first arrival goes first. Do not enter behind a standing
          // queue unless there is room to clear the intersection.
          const busy=other<o.l+car.w+1;
          if(!busy && (ahead<.5 || car.emergency && !o.emergency ||
            !o.emergency && (ta<tb-.2 || Math.abs(ta-tb)<=.2 && car.id<o.id)))continue;
          if(!busy && ta-tb>(car.l+o.l+3)/Math.max(2,ahead)+.7)continue;
          const room=own-car.l-o.w-1.4;
          if(room<0 && !busy)continue;
          limit=Math.min(limit,Math.sqrt(7*Math.max(0,room)));
        }
      }
    }
    return car.squeeze>car.mileage?Math.max(limit,Math.min(desired,2.2)):limit;
  }
  blocker(p,self,predict=true){
    const key=Math.floor(p.x/cellSize)*20000+Math.floor(p.n/cellSize),squeeze=self.squeeze>self.mileage;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const bucket=this.grid.get(key+i*20000+j);
      if(!bucket)continue;
      for(const other of bucket){
        if(other===self || Math.abs(p.y-other.y)>2.6)continue;
        const x=other.x-p.x,n=other.n-p.n;
        // Squeezing past crossing traffic is no reason to run into the queue ahead.
        if(squeeze && ((p.ux*other.ux+p.un*other.un)*self.dir*other.dir<.8 || (x*p.ux+n*p.un)*self.dir<0))continue;
        if(overlaps(p,other,x,n))return other;
        if(!predict || other.speed===0)continue;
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
    const key=Math.floor(p.x/cellSize)*20000+Math.floor(p.n/cellSize);
    v.x=p.x;v.n=p.n;v.y=p.y;v.ux=p.ux;v.un=p.un;
    if(v.cell!==key)this.insert(v);
    this.previous.push(v);
  }
}

// Every vehicle starts with the same fields in the same order. Fields that are
// added along the way would give each its own shape, which is slow to read.
const create=(id,chance,owner,s,fresh)=>({id,chance,dir:owner.dir,owner,s,x:0,n:0,y:0,ux:1,un:0,l:0,w:0,speed:Infinity,
  drawn:undefined,hidden:undefined,lag:0,rest:undefined,since:0,done:false,fresh,cell:undefined,segment:undefined,
  type:undefined,slow:undefined,emergency:false,temper:undefined,factor:1,headway:1,accel:1,
  mileage:0,shift:0,nextShift:0,wait:0,nextChange:0,check:0,pickup:Infinity,cruise:0,limit:0,turn:0,brake:false,
  exit:null,plan:undefined,join:null,change:null,stop:null,signal:null,stopDistance:null,closed:null,detour:0,
  leader:null,gap:Infinity,yielding:false,full:false,held:0,barge:0,idle:0,squeeze:0,fret:0,queueTime:0,back:0,hold:0,clearance:0,
  trip:undefined,legs:undefined,stage:0,wet:1,poke:0,paint:undefined,hitch:undefined,story:undefined});

// How long a vehicle out of sight is remembered, in seconds, and how many on one lane.
export const memory=90,crowd=40;

// A slot only spawns a vehicle on entry. After that its actual distance is
// independent of the clock, so a queue can stop and restart without jumping.
// Vehicles on a stretch the camera has left rest there. When it returns they
// have moved on by the distance the traffic covered in the meantime.
export function populate(path,frame,travel,fill,lod,time=0,surge=true) {
  const {d,first,last,seed,lane,dir,moto}=path;
  const gap=moto ? 3.25 : 6.9;
  const shift=travel*dir + seed%67 + lane*1.91;
  const lo=Math.ceil((d[first]-shift)/gap/lod)*lod;
  const hi=Math.ceil((d[last]-shift)/gap/lod)*lod;
  const cars=path.cars??=[];
  const running=path.frame===frame-1;
  const continuous=path.lod===lod && (running || cars.length>0 && time-path.time<memory);
  let size=0,resting=0;
  if(continuous)for(const car of cars){
    if(car.done || car.owner!==path || car.chance>fill && fill<path.fill && (surge || car.drawn!==frame-1))continue;
    const away=car.s<d[first] || car.s>=d[last];
    if(!running || away){
      if(car.rest===undefined){car.rest=travel;car.since=running?time:path.time;if(!running)car.rest=path.travel;}
      if(time-car.since>memory || away && ++resting>crowd)continue;
      const s=car.s+Math.max(0,travel-car.rest)*dir;
      if(s>=d[first] && s<d[last] && (!car.exit || (car.exit.from-s)*dir>0)){
        car.s=s;car.rest=undefined;car.segment=undefined;car.cell=undefined;car.join=null;car.change=null;car.stop=null;
        car.shift=car.nextShift=0;
      }else if(!away)continue;
    }else car.rest=undefined;
    cars[size++]=car;
  }
  cars.length=size;
  if(path.arrivals?.length){
    for(const v of path.arrivals)if(v.drawn===frame-1 || v.hidden===frame-1){
      cars.push(v);
    }
    path.arrivals.length=0;
  }
  for(let k=lo;!path.shared && !path.dead && k<hi;k+=lod){
    const old=continuous && k>=path.lo && k<path.hi;
    if(old && (fill<=path.fill || !surge)){
      k=path.hi-lod;
      continue;
    }
    const id=(Math.imul(k,1597334677)^seed^Math.imul(lane,3812015801))>>>0;
    const chance=((id^(id>>>16))>>>0)/4294967296;
    if(chance>fill || old && chance<=path.fill)continue;
    if(running && path.inbound && fill<=path.fill &&
      (dir>0 ? first===0 && k<path.lo : last===d.length-1 && k>=path.hi))continue;
    const s=k*gap+shift;
    // Where the camera was already looking, nobody appears out of thin air.
    cars.push(create(id,chance,path,s,running && !surge && s>=d[path.from] && s<=d[path.to]));
  }
  Object.assign(path,{frame,lod,lo,hi,fill,time,from:first,to:last});
  return cars;
}
