// Arcade handling for the motorbike and the angkot. The vehicle stays on the
// street network: past the kerb it scrapes along instead of entering a house.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const motor={top:17,accel:6.5,brake:15,base:1.35,grip:11,length:1.2,width:.53,margin:.6};
export const van={top:14,accel:4.2,brake:11,base:2.5,grip:8,length:2.35,width:1,margin:-.4};

export function vehicle(spec,x,n,heading){
  return {spec,x,n,heading,speed:0,steer:0,lean:0,y:1.2,travel:0,scrape:0,road:null};
}

export function step(v,input,dt,graph,{grip=1,pace=1}={}){
  const {spec}=v;
  const top=spec.top*pace;
  // Steering builds up and returns quickly, so taps give small corrections.
  v.steer+=(input.steer-v.steer)*Math.min(1,dt*(input.steer?7:11));
  if(input.gas)v.speed+=v.speed<0?spec.brake*dt:spec.accel*dt*Math.max(0,1-(v.speed/top)**2);
  if(input.brake){
    if(v.speed>.3)v.speed=Math.max(0,v.speed-spec.brake*grip*dt);
    else v.speed=Math.max(-3,v.speed-spec.accel*.6*dt);
  }
  if(!input.gas&&!input.brake)v.speed-=Math.sign(v.speed)*Math.min(Math.abs(v.speed),(1.1+Math.abs(v.speed)*.12)*dt);
  v.speed=clamp(v.speed,-3,Math.max(top,v.speed-6*dt));
  // Full lock at walking pace, limited by the grip of the tyres at speed.
  const pace_=Math.abs(v.speed);
  // Even against a wall there is enough room to turn around.
  const rate=Math.min(Math.max(pace_,input.gas||input.brake?2.4*spec.base:0)/(spec.base*2.6),spec.grip*grip/Math.max(4,pace_)*1.0,2.1);
  const road=graph.nearest(v.x,v.n,40);
  let turn=v.steer*rate*Math.sign(v.speed||1);
  if(road&&Math.abs(v.steer)<.08&&pace_>2){
    // Hold the direction of the street while the rider keeps straight on.
    const along=Math.atan2(road.s.dn,road.s.dx);
    const flip=Math.abs(wrap(along-v.heading))>Math.PI/2?Math.PI:0,off=wrap(along+flip-v.heading);
    if(Math.abs(off)<.5)turn-=clamp(off*2.4,-.9,.9);
  }
  // Steering right is clockwise: the heading counts from east towards north.
  v.heading=wrap(v.heading-turn*dt);
  v.x+=Math.cos(v.heading)*v.speed*dt;
  v.n+=Math.sin(v.heading)*v.speed*dt;
  v.travel+=v.speed*dt;
  v.lean+=(clamp(turn*pace_/9.8,-.6,.6)-v.lean)*Math.min(1,dt*6);
  const near=graph.nearest(v.x,v.n,60);
  v.scrape=0;
  if(near){
    v.road=near.s;
    const over=near.edge-spec.margin;
    if(over>0){
      const d=Math.hypot(v.x-near.x,v.n-near.n)||1;
      v.x-=(v.x-near.x)/d*over;v.n-=(v.n-near.n)/d*over;
      v.scrape=Math.min(1,pace_/8);
      const along=Math.atan2(near.s.dn,near.s.dx),off=wrap(along-v.heading);
      const target=Math.abs(off)>Math.PI/2?wrap(off+Math.PI):off;
      // Glance off at a shallow angle, stop at a wall ahead.
      if(Math.abs(target)<1)v.heading=wrap(v.heading+target*Math.min(1,dt*5*(1-Math.abs(v.steer))));
      if(v.speed>2.5)v.speed*=1-Math.min(1,dt*(1.2+Math.abs(Math.sin(target))*7));
    }
    const {s}=near,y=(s.cls>=5?1:1.2)+(s.y0===undefined?0:s.y0+(s.y1-s.y0)*near.t/s.length);
    v.y+=(y-v.y)*Math.min(1,dt*8);
  }
  return v;
}

// Contact with the traffic. A touch from the side pushes the vehicle over, only
// running into something ahead counts. Returns the speed of a real hit.
export function contact(v,b,hit,old,dt){
  if(!hit)return 0;
  const x=hit.x-v.x,n=hit.n-v.n,front=x*b.ux+n*b.un,side=x*b.un-n*b.ux,way=Math.sign(side)||1;
  if(front<=0||v.speed<=0)return 0;
  const speed=v.speed,push=way*dt*2.4;
  if(Math.abs(side)>hit.w*.72)v.speed*=1-Math.min(1,dt*.9);
  else{
    v.x=old.x;v.n=old.n;
    v.speed=Math.min(speed,1.6);
  }
  v.x-=b.un*push;v.n+=b.ux*push;
  return Math.abs(side)>hit.w*.72?0:speed-Math.max(0,(hit.speed||0)*.6);
}

// Body for the traffic: the cars around brake for it and it can hit them.
export const body=(v,out={})=>Object.assign(out,{x:v.x,n:v.n,y:v.y,ux:Math.cos(v.heading),un:Math.sin(v.heading),dir:1,
  l:v.spec.length,w:v.spec.width,speed:Math.max(0,v.speed),id:-1});
