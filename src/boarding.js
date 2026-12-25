import * as THREE from 'three';
import { frame } from './street-actors.js';

const clamp=t=>THREE.MathUtils.clamp(t,0,1);
export const services={krl:'KRL',mrt:'MRT',lrt:'LRT',tj:'TransJakarta'};

export function boardingPhase(call,time){
  const duration=call.depart-call.arrive;
  if(duration<=0||time<call.arrive||time>call.depart)return null;
  const t=(time-call.arrive)/duration;
  return {open:clamp(Math.min(t,1-t)*8),exit:clamp((t-.13)/.31),enter:clamp((t-.46)/.4)};
}

// Bus platforms follow the labelled side of each stop. Rail services use
// the outside platform of their directional track, left of the moving train.
export function platformSide(stop,dx,dn){
  const a=stop.anchor;
  const side=(stop.n-a.n)*a.dx-(stop.x-a.x)*a.dn<0?1:-1;
  return (a.dx*dx+a.dn*dn)<0?-side:side;
}

export function doors(a,x,side,width,base,open,paint){
  const z=side*(width+.055);
  a.box(x,base+.97,z,0,1.37,1.94,.05,0x15202d);
  for(const s of [-1,1]){
    const u=x+s*(.332+.61*open);
    a.box(u,base+.98,z+side*.05,0,.643,1.94,.06,paint);
    a.box(u,base+1.36,z+side*.086,0,.48,.75,.022,0x243b4b);
  }
  a.light(x,base+1.97,z+side*.05,0,.33,.086,.045,open===1?0x24eb89:0xf68f22);
}

export function exchange(a,seed,u,side,width,base,platform,phase){
  for(let j=0;j<2;j++){
    const out=clamp(phase.exit*1.5-.5*j);
    if(out>0&&out<1){
      a.person(seed+j,u-.18-out*out*1.6,THREE.MathUtils.lerp(base,platform,Math.min(1,out*3)),
        side*(width-.31+out*2.47),-side*Math.PI/2,3*out,0,undefined,undefined,false);
    }
    const enter=clamp(phase.enter*1.44-j*.44);
    if(enter<1){
      const d=1.25+j*.78;
      a.person(seed+j+2,u+.16+.7*(1-enter),THREE.MathUtils.lerp(platform,base,Math.max(0,enter*2-1)),
        side*(width-.25+d*(1-enter)),side*Math.PI/2,enter?d*enter:null,0,undefined,undefined,false);
    }
  }
}

export function passengers(actors,run,stop,x,y,z,a,i){
  const mode=run.route.mode;
  if(!run.stopped||(!services[mode]&&mode!=='bus'))return;
  const phase=boardingPhase(run.call,run.atTime);
  if(!phase)return;
  const bus=(mode==='tj'||mode==='bus'),lrt=mode==='lrt';
  const side=bus?platformSide(stop,Math.cos(a),Math.sin(a)):-1;
  const car=frame(actors,x,y,z,a);
  const width=bus?1.31:lrt?1.35:1.55;
  const platform=stop.customStation ? .94:bus ? .54:.48;
  const base=bus ? .5:.93;
  const positions=bus?[-1.28,4.46]:lrt?[-6.55,-1.85,1.85,6.55]:[-6.9,-2.3,2.3,6.9];
  for(const [k,u] of positions.entries()){
    const along=run.cars?((run.cars.length-1)/2-i)*run.spacing+u:u;
    if(Math.abs(along)>(stop.customStation?65:lrt?33:56))continue;
    doors(car,u,side,width,base,phase.open,bus?0x248ac8:0xb3c4ca);
    exchange(car,100+i*23+k*4,u,side,width,base,platform,phase);
  }
}

export function boardingPresets(jumps){
  for(const [mode,label] of Object.entries(services)){
    jumps.set('board-'+mode,{group:'Penumpang',name:'Naik turun '+label+' · Atur jam ke kedatangan',boarding:mode});
  }
}

// Pick an above-ground through stop on the active calendar, with enough
// dwell for the camera move. Keep published trip times and headways intact.
export function boardingTarget(network,mode,day,now){
  // Prefer platforms with a clear sight line past the surrounding building
  // tiles. Use the next best stop if that platform has no eligible trip.
  const examples={krl:'osm:5047494890',mrt:'osm:6196107729',lrt:'osm:5984702929',tj:'tj:H00157P'};
  let best,score=Infinity;
  for(const route of network.routes)if(route.mode===mode&&!route.deck)for(const run of route.runs){
    if(run.day!=='daily'&&run.day!==day)continue;
    for(const call of run.calls){
      const start=call.arrive+run.shift;
      if(start<0||start>=86300||call.depart-call.arrive<9||!call.index||call.index===run.path.calls.length-1)continue;
      const stop=network.stops[run.path.calls[call.index][0]],p=stop.anchor;
      if(p.y<1||stop.customStation)continue;
      // The Proklamasi viaduct intersects a building in the base map.
      if(mode==='lrt'&&stop.name==='Proklamasi')continue;
      const cost=(stop.id===examples[mode]?0:86400)+Math.abs(start-now)+Math.abs(call.depart-call.arrive-14)*15+stop.routes.length*12;
      if(cost>=score)continue;
      score=cost;
      const side=(mode==='tj'||mode==='bus')?platformSide(stop,p.dx,p.dn):-run.dir;
      const angle=Math.atan2(p.dn,p.dx);
      const along=(mode==='tj'||mode==='bus')?0:run.dir*(mode==='lrt'?9.25:10.25);
      best={start,view:[p.x+p.dx*along+side*4*p.dn,-p.n-p.dn*along+side*4*p.dx,
        (mode==='tj'||mode==='bus')?15:19,angle*180/Math.PI+(side<0?180:0)+12,31,p.y+1.2]};
    }
  }
  return best;
}
