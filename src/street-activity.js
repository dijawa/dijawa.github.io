import * as THREE from 'three';
import { streetActors, frame } from './street-actors.js';
import { parkingActivity } from './parking.js';
import {cityLife,cityPresets} from './city-life.js';
import { junctions } from './junctions.js';
import { footprint } from './traffic-space.js';
import { respond } from './incidents.js';
import { restCrowd, fullLot } from './lebaran.js';
import { restLots } from './infra-regions.js';
import { boardingPresets, doors, exchange, platformSide } from './boarding.js';
import { entrances } from './models/districts.js';
import { CLIP_SIT, CLIP_JOG, PROFILE_JOGGER, CLIP_STAIR_UP, CLIP_STAIR_DN, UPPER_CHAT, UPPER_PHONE, UPPER_TAP_CARD } from './models/human-rig-bat.js';

const pi=Math.PI,ease=THREE.MathUtils.smoothstep;
const feeders=[
  ['mikro','Mikrotrans JakLingko',734.59,12268.09,1.1877],
  ['busSingle','Bus pengumpan',-6337.42,45668.46,5.4279],
  ['angkot','Angkot mengetem',-571.31,22257.87,-1.9376],
  ['motoOjol','Ojol · Jemput dan antar',49830.3,3687.5,-.1883]
].map(([type,name,x,z,angle])=>({type,name,x,z,angle,c:Math.cos(angle),s:Math.sin(angle)}));

// Both stairs run parallel to traffic. The deck joins their inner ends.
export function bridgePose(width,seconds){
  const side=width/2+2,len=29.4+side*2;
  const t=(seconds*1.23)%(2*len);
  const dir=t<len?1:-1,u=dir===1?t:2*len-t;
  const edge=Math.min(u,len-u),s=u<len/2?-1:1;
  const stair=edge<13;
  const x=s*Math.max(0,14.7-edge),z=THREE.MathUtils.clamp(u-14.7-side,-side,side);
  return {x:x+(!x?dir*.39:0),z:z+(x?dir*.36:0),y:stair?1.14+6.8*Math.ceil(edge/13*32)/32:8.05,
    a:x?(dir===1?0:pi):-dir*pi/2,clip:stair?(s*dir<0?CLIP_STAIR_UP:CLIP_STAIR_DN):undefined};
}

function pedestrians(a,kind,width,t){
  if(kind==='jpo'){
    for(let i=0;i<9;i++){
      const p=bridgePose(width,t+i*9.77);
      a.person(i+91,p.x,p.y,p.z,p.a,t*1.23,0,undefined,p.clip,p.clip!==undefined);
    }
  }else if(kind==='convenience'){
    // Customers advance one place every three seconds, enter, then leave
    // on the other side of the doorway.
    for(let i=0;i<4;i++){
      const u=(t+i*3)%12;
      const entering=u<8;
      const progress=Math.floor(u/3)+ease(u%3,0,1);
      const z=entering?5.53-progress-1.63*ease(u,7,8):.9+4.7*ease(u,8,12);
      a.person(70+i,entering?-.34:.36,1.16,z,entering?pi/2:-pi/2,
        entering&&u%3>=1&&u<7?null:Math.abs(5.53-z),0,undefined,undefined,false);
    }
    if(width==='kimia'||width==='k24')return;
    for(let j=0;j<3;j++)a.person(41+j,-5.34,1.16,3.62+j*.88,pi/2,null,j?UPPER_PHONE:UPPER_TAP_CARD);
  }else if(kind==='bus_stop'){
    for(let i=-2;i<3;i++)a.person(35+i,i*1.08,1.15,1.56,-pi/2,null,i%2?UPPER_CHAT:UPPER_PHONE);
  }else{
    for(let i=-1;i<2;i++)a.person(50+i,i*1.76,1.15,kind==='atm'?2.69:2.99,pi/2,null,UPPER_TAP_CARD,undefined,undefined,false);
    if(kind==='bank'){
      for(let i=0;i<3;i++)a.person(56+i,-1.76,1.15,3.82+.87*i,pi/2,null,UPPER_PHONE);
    }else{
      for(let i=0;i<2;i++)a.person(56+i,-2.58-.8*i,1.15,2.56,0,null,UPPER_PHONE);
    }
  }
}

function leisure(a,t){
  for(const side of [-1,1]){
    a.box(-6,.38,side*4,0,3.6,.14,.76,0x9f643f);
    a.box(-6,.79,side*4.33,0,3.6,.82,.13,0xaf7547);
    for(const x of [-7.35,-4.65])a.box(x,.16,side*4,0,.19,.32,.65,0x364350);
    for(let i=0;i<3;i++)a.person(200+4*side+i,-7+i,.04,side*3.87,side*pi/2,null,i?UPPER_CHAT:UPPER_PHONE,undefined,CLIP_SIT);
    for(let j=0;j<3;j++){
      const f=t*.41+(2*j+Number(side>0))*pi/3;
      a.person(400+j+4*side,3+Math.sin(f)*5.6,0,Math.cos(f)*4.2,f,t*2.1,0,PROFILE_JOGGER,CLIP_JOG);
    }
  }
}

// The same vehicle for the traffic behind it, which queues or overtakes.
function body({x,z,c,s},type,u,v,speed){
  if(Math.abs(u)>83)return [];
  const [l,w]=footprint(type);
  return [{x:x+u*c+v*s,n:-(z-u*s+v*c),y:1.22,ux:c,un:s,dir:1,l,w,speed,bus:true}];
}

function localService(site,actors,t){
  const {x,z,angle,type}=site,bus=type==='busSingle',ojol=type==='motoOjol';
  const a=frame(actors,x,1.22,z,angle);
  const cycle=t%32;
  if(ojol){
    // One continuous trip, including the two kerbside stops.
    const trip=ease(cycle,11,19);
    const u=-9-72*(1-Math.min(cycle/7,1))**2+18*trip+72*ease(cycle,23,32);
    const v=-5.38+2.05*(Math.sin(pi*trip)**2+ease(Math.abs(u),9,32));
    const aboard=cycle>=10&&cycle<21;
    a.vehicle(aboard?'motoPillion':'motoOjol',u,0,v,0,0x18aa44,
      cycle>4&&cycle<11||cycle>16&&cycle<23,cycle<7||cycle>16&&cycle<19?-1:0);
    if(cycle<10)a.person(820,-9.45,0,-7.65+2.27*ease(cycle,7,10),-pi/2,cycle>7?cycle-7:null,UPPER_PHONE);
    if(cycle>=21&&cycle<26)a.person(820,8.55,0,-5.38-3*ease(cycle,21,26),pi/2,cycle-21);
    return body(site,type,u,v,cycle>=7&&cycle<11||cycle>=19&&cycle<23?0:6);
  }
  const u=cycle<10?-84*(1-cycle/10)**2:84*ease(cycle,20,32);
  const v=-4.3-1.94*(1-ease(Math.abs(u),0,24));
  const stop=cycle>=10&&cycle<=20;
  a.vehicle(type,u,0,v,0,bus?0xe7882d:type==='angkot'?0x50b870:0x2789cf,
    cycle>6&&cycle<20,cycle<10?-1:cycle>19&&cycle<24?1:0);
  const platform=frame(actors,x,1.22,z,angle);
  platform.box(0,-.05,-9.7,0,15,.12,3.1,0xaaa9a3);
  platform.box(0,.04,-8.35,0,14,.04,.17,0xffc834);
  const doorX=bus?4.46:.12;
  if(stop){
    const open=Math.min(1,cycle-10,20-cycle),phase={exit:ease(cycle,11,14),enter:ease(cycle,14,19)};
    const d=frame(actors,x+Math.sin(angle)*v,1.22,z+Math.cos(angle)*v,angle);
    for(const pos of bus?[doorX,-1.28]:[doorX]){
      const w=bus?1.31:.94;
      doors(d,pos,-1,w,.4,open,0x216299);
      exchange(d,534+Math.round(pos*10),pos,-1,w,.4,.04,phase);
    }
  }
  for(let i=0;i<4;i++)a.person(813+i,doorX-1.5-i*.84,.03,-9.82, -pi/2,null,i%2?UPPER_CHAT:UPPER_PHONE);
  return body(site,type,u,v,stop?0:6);
}

function visitors(cast,view,time,hour,level,peds){
  for(const {kind,x,z,angle,w} of entrances){
    if(!view.visible(x,2,z,w/2+17,false))continue;
    const park=kind==='park',hospital=kind==='health',hotel=kind==='hotel';
    if((hour<5||hour>22)&&!hospital&&!hotel)continue;
    const a=frame(cast,x,park?.49:.41,z,angle);
    if(!park && level && w>=9){
      const type=hospital?'ambulance':hotel?'taxi':kind==='campus'?'motoOjol':'mpv';
      a.vehicle(type,0,0,10,0,hospital?0xffffff:hotel?0x58addb:kind==='campus'?0x17a650:0x8d969f,true);
    }
    if(!peds||view.height>260)continue;
    const span=w*.84;
    for(let i=0;i<(park?6:4);i++){
      const run=park&&i%2===0,travel=time*(run?2.6:1.13);
      const t=(travel+span*i*.37)%(span*2),forward=t<span;
      a.person(480+i,(forward?t:2*span-t)-span/2,0,(park?0:5.6)+(forward?.39:-.39),
        forward?0:pi,travel,0,run?PROFILE_JOGGER:undefined,run?CLIP_JOG:undefined,park);
    }
  }
}

export function streetActivity(world,data,network,jumps){
  const parking=parkingActivity(data.lots,jumps,data.fuel);
  const city=cityLife(world);
  cityPresets(jumps);
  const intersections=junctions(data.signals);
  const localRoutes=feeders.map(f=>({...f}));
  const points=[];
  for(const [x,n,a,w] of data.jpo)points.push([x,-n,a,'jpo',w]);
  for(const [x,n,a,id,brand] of [...data.life,...data.lots])
    if(['bank','atm','bus_stop','convenience'].includes(id))points.push([x,-n,a,id,brand]);
  boardingPresets(jumps);
  const jump=(id,name,view)=>jumps.set(id,{group:'Aktivitas jalan',name,view});
  for(const f of localRoutes){
    const id='pickup-'+f.type,ojol=f.type==='motoOjol';
    jump(id,f.name+' \u00b7 Simulasi',[f.x-6*f.s,f.z-6*f.c,ojol?32:25,f.angle*180/pi+(ojol?12:194),ojol?38:46,2]);
    jumps.get(id).onVisit=()=>{f.start=time-(ojol?4:7);};
  }
  jump('leisure','Bangku taman dan olahraga · Monas',[-944,-640,21,35,32,2]);
  jump('zebra','Zebra cross · Polisi dan antrean',[-657.4,11587.9,58,41,40,2]);
  const stops=Object.values(network.stops).filter(s=>s.anchor?.y>=1);
  // Vehicles of a scene that share the street with ordinary traffic.
  const bodies=[];
  let cast,areas=[],roads=[],closed=[],time=0;
  // What the regions add near the camera, see infra-regions.js.
  const extras=new Set();
  function begin(view,fleet,dt,level,wet,target,sound,events,seconds,peds,day,preview,following=false,vehicles=[]){
    time+=dt;
    areas=[];roads=[];closed=[];bodies.length=0;
    if(sound)sound.siren=sound.crowd=0;
    for(const s of events?.active??[]){
      if(s.kind==='incident'||s.kind==='demo')areas.push(s);
      if(s.closure)closed.push(s);
    }
    if(sound)for(const s of areas)if(s.kind==='demo'){
      const near=1-ease(Math.hypot(target.x-s.x,target.z-s.z),50,330);
      sound.crowd=Math.max(sound.crowd,near);
      // The patrol cars sound their sirens in turns, with a pause to hear the crowd.
      const u=time%24;
      sound.siren=Math.max(sound.siren,.9*near*Math.min(ease(u,2,4),1-ease(u,13,15)));
    }
    cast??=streetActors(world);
    cast.begin(view,fleet,time,wet<1,peds);
    parking(cast,view,time,level,target);
    for(const draw of extras)draw(cast,view,time,level,target,fleet,seconds/3600);
    // Performers, stalls and the small weekend shows leave when an event takes their place.
    city.update(view,cast,time,seconds/3600,day,level,preview,
      (x,z)=>(events?[...events.active]:[]).some(s=>['demo','laga','konser'].includes(s.kind)&&Math.abs((x-s.x)*s.c-(z-s.z)*s.s)<s.w&&Math.abs((x-s.x)*s.s+(z-s.z)*s.c)<s.d));
    intersections.begin(view,cast,time,seconds,level,peds,day,vehicles,following);
    if(view.height>600)return;
    visitors(cast,view,time,seconds/3600,level,peds);
    for(const s of areas)if(s.kind==='incident'&&view.visible(s.x,2,s.z,100,false)){
      roads.push(s);
      respond(s,cast,sound,target,level);
    }
    // Patrol cars and ambulances wait behind the police line.
    for(const s of events?.active??[])if(s.kind==='demo'&&view.height<500&&view.visible(s.x,2,s.z,70,false)){
      const a=frame(cast,s.x,s.point.y,s.z,s.angle);
      for(const [type,x,z,turn] of s.model.fleet)
        a.vehicle(type,x,0,z,turn,type==='motoSport'?0x29394a:0xffffff,false,0,type==='patwal'?1.83:type==='ambulance'?2.55:0);
    }
    for(const s of events?.active??[])if(s.kind==='mudik'&&level&&view.height<330&&view.visible(s.x,2,s.z,55,false))
      restCrowd(frame(cast,s.x,1.14,s.z,s.angle),time);
    // Vehicles that belong to a scene, and the rest areas along the way.
    for(const s of events?.active??[])if(s.model?.queue&&level&&view.height<(view.eco?300:480)&&view.visible(s.x,2,s.z,s.w,false))
      s.model.queue(frame(cast,s.x,s.point.y,s.z,s.angle),time);
    if(level&&view.height<(view.eco?240:360)&&[...events?.active??[]].some(s=>['mudik','satuarah','arusbalik'].includes(s.id)))for(const [x,n,a] of restLots)
      if(Math.abs(x-target.x)+Math.abs(n+target.z)<view.height*5+160&&view.visible(x,2,-n,44,false))fullLot(frame(cast,x,1.14,-n,a),time,Math.abs(Math.round(x+n)));
    for(const f of localRoutes){
      if(following||!level||!view.visible(f.x,2,f.z,94,false)||areas.some(s=>s.kind==='incident'&&Math.hypot(f.x-s.x,f.z-s.z)<85))continue;
      bodies.push(...localService(f,cast,time-(f.start??0)));
    }
    if(!peds||view.height>260)return;
    if(view.visible(-944,2,-640,15,false))leisure(frame(cast,-944,1.44*view.scale,-640,0),time);
    for(const [x,z,a,kind,w] of points){
      if(Math.abs(x-target.x)+Math.abs(z-target.z)>view.height*6+100)continue;
      if(view.visible(x,3,z,kind==='jpo'?38:10,false))pedestrians(frame(cast,x,0,z,a),kind,w,time);
    }
    for(const stop of stops){
      const {x,n,y,dx,dn}=stop.anchor,bus=(stop.routes[0].mode==='tj'||stop.routes[0].mode==='bus');
      if(!view.visible(x,y,-n,35,false))continue;
      const a=frame(cast,x,y+(stop.customStation ? .97:bus ? .54:.49),-n,Math.atan2(dn,dx));
      for(const side of bus?[platformSide(stop,dx,dn)]:[-1,1]){
        for(let j=0;j<(bus?5:18);j++){
          const u=bus?-7+j*2.65:(j-9)*2.83;
          a.person(150+j,u,0,side*(bus?3.2:4.78),side*pi/2,null,j%3?UPPER_PHONE:UPPER_CHAT,undefined,undefined,false);
        }
      }
    }
  }
  // Streets taken by an event, for cars and for buses on the surface.
  function shut(x,z){
    for(const f of closed){
      const u=(x-f.x)*f.c-(z-f.z)*f.s,v=(x-f.x)*f.s+(z-f.z)*f.c;
      if(Math.abs(u)<f.closure[0]&&Math.abs(v)<f.closure[1])return true;
    }
    return false;
  }
  function covers(x,z){
    if(city.covers(x,z)||shut(x,z))return true;
    for(const f of roads){
      const u=(x-f.x)*f.c-(z-f.z)*f.s,v=(x-f.x)*f.s+(z-f.z)*f.c;
      if(Math.abs(u)<83&&v<0&&v> -8.8)return true;
    }
    return false;
  }
  // Lane slowdown is applied to the integrated travel phase, preserving gaps.
  function slowdown(x,z){
    let factor=1;
    for(const s of areas){
      const d=Math.hypot(x-s.x,z-s.z),r=s.id==='monas'?490:180;
      if(d<r)factor=Math.min(factor,.23+.77*ease(d,r*.48,r));
    }
    return factor;
  }
  return {extras,bodies,addJunctions:intersections.add,begin,covers,shut,slowdown,get actors(){return cast;},end(){cast.end();}};
}
