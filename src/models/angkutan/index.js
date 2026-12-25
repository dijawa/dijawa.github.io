import * as THREE from 'three';
import { airports, aircraftPose, board, mountAirports, spanOf } from './bandara.js';
import { playRute } from '../../arcade/rute.js';
import { mountShips } from './laut.js';
import bus from './bus.json' with {type:'json'};
import rail from './kereta.json' with {type:'json'};

// The road ribbon, stop and vehicle use the same height above local terrain.
// Long OSM bridges get an estimated clearance and 100 m approaches.
function bridgeProfile(route){
  const grid=new Map(),key=(x,n)=>Math.floor(x/32)*100000+Math.floor(n/32);
  route.indexDeck=({points:p,dist,spans})=>{
    const height=d=>spans.reduce((h,[a,b])=>Math.max(h,Math.min(7.4,(b-a)/23)*
      THREE.MathUtils.smoothstep(Math.min(d-a,b-d),-100,0)),0);
    for(let i=1;i<dist.length;i++){
      const low=height(dist[i-1]),high=height(dist[i]);
      if(!low&&!high)continue;
      const x=p[2*i-2],n=p[2*i-1],u=p[2*i]-x,v=p[2*i+1]-n;
      const part={x,n,u,v,low,high};
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
        const k=key(x+32*a,n+32*b);
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(part);
      }
    }
  };
  route.rise=(x,n)=>{
    let best=9,y=0;
    for(const s of grid.get(key(x,n))??[]){
      const a=x-s.x,b=n-s.n,t=THREE.MathUtils.clamp((a*s.u+b*s.v)/(s.u*s.u+s.v*s.v),0,1);
      const d=(a-t*s.u)**2+(b-t*s.v)**2;
      if(d<best){best=d;y=s.low+t*(s.high-s.low);}
    }
    return y;
  };
}

export function services(){
  for(const route of bus.routes){
    bridgeProfile(route);
    route.source='Jalur OSM · Perkiraan tiap 15 menit, 05.30–20.30';
    route.vehicle={type:'bus',i:2,color:new THREE.Color(route.color)};
    for(const path of route.paths){
      let depart=0;
      const times=path.calls.map(([,d],i)=>{
        const arrival=i?depart+Math.ceil((d-path.calls[i-1][1])/7.5)+8:0;
        depart=arrival+(i?18:0);
        return [i,arrival,depart];
      });
      path.trips=[[route.routeId,'daily',times]];
      path.frequencies=[[19800,73801,900]];
    }
  }
  rail.routes.find(r=>r.id==='kai:barang').wagons=coach=>Array.from({length:17},(_,i)=>coach(9,i?1+i%2:0,17));
  return {routes:[...rail.routes,...bus.routes],stops:{...rail.stops,...bus.stops}};
}

const clock=t=>[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
export function mount(view,world,transit,labels,now,follow){
  const planes=mountAirports(view,world,transit.regionalPlanes,row=>
    follow(null,t=>aircraftPose(row,t),spanOf(row)[1],row)),ships=mountShips(view,world);
  transit.playRute=playRute;
  transit.flights=airports.map(field=>({id:'air:'+field.id,mode:'air',name:field.name,field}));
  transit.board=({field},list,info,summary)=>{
    const rows=board(field);
    document.getElementById('stopCount').textContent=rows.length+' pergerakan';
    summary.textContent=field.name+' · Simulasi';
    info.textContent='Pilih penerbangan untuk mengatur waktu dan mengikuti pesawat. Jadwal simulasi WIB.';
    let first;
    for(const {row,arrival,time} of rows){
      const button=document.createElement('button'),at=document.createElement('time');
      button.textContent=row.number+(arrival?' dari ':' ke ')+row.other;
      at.textContent=clock(time);
      button.append(at);
      button.onclick=()=>{
        const [,end]=spanOf(row);
        follow(arrival?time-1:time,t=>aircraftPose(row,t),arrival?row.land+10:end,row);
      };
      list.append(button);
      if(!first&&time>=now())first=button;
    }
    list.scrollTop=first?first.offsetTop-list.firstElementChild.offsetTop:0;
  };
  labels.addStops(transit.extend(services()));
  return time=>{planes(time);ships(time);};
}
