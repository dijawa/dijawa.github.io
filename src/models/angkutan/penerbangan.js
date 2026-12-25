import { airfields } from '../java-airfields.js';
import { builder } from '../venues.js';
import { ll } from '../../jakpus.js';
import * as THREE from 'three';
import { heightAt } from '../../relief.js';
import { airports, movements, localMovement, aircraftPose, course, shell, Line, legs, along, wheelbase } from './bandara.js';

// Additional runways in the map's east/south metre grid. OSM ways 28141850,
// 40970515, 144897138, 417760966, 478902774. CGK and DHX use the same
// reference frames as cgk-layout and the Dhoho model. Taxi links are schematic.
function field(id,iata,name,x,z,angle,length,gate,apron,exit,count){
  const c=Math.cos(angle),s=Math.sin(angle),side=Math.sign(apron);
  const path=(...points)=>points.flatMap(([u,v])=>[x+c*u+s*v,z-s*u+c*v]);
  const lane=apron-side*80,start=-length/2+85;
  const stands=Array.from({length:count},(_,i)=>{
    const u=gate+i*(id==='cgk'?209:53);
    return {
      in:path([exit,0],[exit+25,side*25],[exit+25,lane-side*35],[exit,lane],[u+25,lane],[u,lane+side*25],[u,apron]),
      push:path([u,apron],[u,lane+side*20],[u+20,lane],[u+38,lane]),
      out:path([u+38,lane],[start+35,lane],[start,lane-side*35],[start,side*30],[start+25,0],[start+70,0])
    };
  });
  return {id,iata,name,x,z,angle,length,land:-1,leave:-1,stands,gate,apron,lane,start,exit};
}
const regional={juanda:'SUB',yia:'YIA',ahmadYani:'SRG',adiSoemarmo:'SOC',blimbingsari:'BWX',kertajati:'KJT'};
export const fields=[
  field('cgk','CGK','Soekarno-Hatta',-20060,-7310,.378,3600,-629,568,1230,3),
  field('halim','HLP','Halim Perdanakusuma',6228,9426,.429,2991,-530,-326,940,4),
  ...airports.map(a=>({...a,iata:regional[a.id]})),
  ...airfields.map(a=>field(a.id,a.iata,a.name,a.x,a.z,a.angle,a.length,a.gate,a.apron,a.exit,a.count)),
  field('dhoho','DHX','Dhoho Kediri',564834,173996,-.9535,3294,1180,385,1460,2)
];
const byCode=Object.fromEntries(fields.map(a=>[a.iata,a]));

// G461 and W17 fixes from Flight Plan Database plans 168517, 1996116,
// 9738437, 8649324 and 9273341. Terminal turns and links off these
// corridors are illustrative, not instrument procedures or live ADS-B.
const fixes={
  LASEM:[111.615,-6.61833],CUCUT:[111.1,-6.295],MADIN:[110.383,-6.29833],
  KIDET:[109.327,-6.30083],IMU:[108.339,-6.3042],
  KASAL:[107.94058,-6.54399],CA:[108.55976,-6.69798],PIALA:[109.13682,-6.79036],
  ANY:[110.38008,-6.97472],BA:[111.41896,-6.99264],BND:[107.512,-6.88208],CLP:[109.036,-7.64467]
};
const north='KASAL CA PIALA',east=north+' ANY BA',south='BND CLP';
// Airport pairs include seasonal services. The interval, flight number and
// carrier rotation are fictional. The same trip is on both airports' boards.
export const links=[
  ['CGK','SUB',east,25,'GA QG ID JT'],['CGK','SRG',north,45,'GA ID QG IU'],
  ['CGK','SOC',north,60,'GA ID QG'],['CGK','YIA',south,40,'GA IU QG ID'],
  ['CGK','MLG',east,100,'ID QG'],['CGK','DHX',east,155,'IU'],['CGK','BWX',east,140,'IU'],
  ['HLP','SUB','CA PIALA ANY BA',50,'ID QG'],['HLP','JOG','CA PIALA',85,'QG KS','AT72'],
  ['HLP','MLG',east,110,'ID'],['HLP','JBB',east,180,'KS','AT72'],
  ['SRG','SUB','BA',110,'IW','AT72'],['SUB','BWX','',110,'IW','AT72'],
  ['HLP','BDO','',60,'SIM','AT72'],['BDO','SUB','PIALA ANY BA',130,'QG','AT72']
];
const add=([x,z],[u,v],d)=>[x+u*d,z+v*d];
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const unit=(a,b)=>[(b[0]-a[0])/distance(a,b),(b[1]-a[1])/distance(a,b)];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

// Extend the centreline at each end. Add a downwind leg when the route
// doubles back, then round the corners and parameterise by distance.
function extension(p,dir,next){
  const end=add(p,dir,14000),toward=unit(end,next),right=[-dir[1],dir[0]];
  if(dot(dir,toward)>-.5)return [end];
  const side=dot(right,toward)>0?1:-1;
  return [end,add(end,right,side*16500),add(add(end,right,side*16500),dir,-18000)];
}
function corridor(a,b,via,type){
  const start=a.depart.at(a.line+11000+wheelbase(type)/2),end=b.arrive.at(-wheelbase(type)/2);
  const from=unit(a.last,start),to=unit(b.down,end);
  const pts=[start,...extension(start,from,via[0]??end),...via,...extension(end,to,via.at(-1)??start).reverse(),end];
  const path=[start];
  for(let i=1;i<pts.length-1;i++){
    const p=pts[i],before=pts[i-1],after=pts[i+1];
    const r=Math.min(25000,distance(before,p)*.45,distance(p,after)*.45);
    const u=add(p,unit(p,before),r),v=add(p,unit(p,after),r);
    for(let j=0;j<=32;j++){
      const f=j/32;
      path.push(mix(mix(u,p,f),mix(p,v,f),f));
    }
  }
  return new Line([...path,end]);
}

// Nominal cruise levels in hundreds of feet, outbound and return respectively.
// CGK-SUB: example plans 168517 / 64659. Where no profile is available,
// choose simulated levels by aircraft, direction and sector length.
const profiles={
  A320:{limit:39100,speed:230,climb:15,descent:20},
  B737:{limit:41000,speed:234,climb:16,descent:20},
  AT72:{limit:25000,speed:141,climb:21,descent:23}
};
const levels={
  CGKSUB:[350,340],CGKSRG:[270,260],CGKSOC:[290,280],CGKYIA:[270,260],
  CGKMLG:[350,360],CGKDHX:[330,320],CGKBWX:[370,360],
  HLPSUB:[310,300],HLPJOG:[190,180],HLPMLG:[330,320],HLPJBB:[230,220],
  SRGSUB:[150,140],SUBBWX:[150,140],HLPBDO:[110,100],BDOSUB:[210,200]
};
const feet=.3048;
const paths=new Map();
function trajectory(origin,destination,via,type){
  const a=course(origin.airport,origin.stand),b=course(destination.airport,destination.stand);
  const key=[origin.airport.id,origin.airport.stands.indexOf(origin.stand),destination.airport.id,destination.airport.stands.indexOf(destination.stand),type].join('/');
  if(paths.has(key))return paths.get(key);
  const line=corridor(a,b,via,type),d=line.length,profile=profiles[type];
  const from=origin.airport.iata,to=destination.airport.iata;
  const level=levels[from+to]?.[0]??levels[to+from][1];
  const altitude=Math.min(level*100,profile.limit)*feet;
  const speed=Math.min(profile.speed,110+d/2000);
  const climb=Math.min(d*.36,altitude*profile.climb),descent=Math.min(d*.41,altitude*profile.descent);
  const stages=legs([[climb,76,speed,'Menanjak'],[d-climb-descent,speed,speed,'Jelajah'],[descent,speed,68,'Turun']]);
  const duration=stages[2].t+stages[2].time;
  const track={a,b,line,stages,duration,altitude};
  paths.set(key,track);
  return track;
}

function timetable(){
  const trips=[],occupied=new Map(),runways=new Map();
  const available=(a,t)=>!(runways.get(a)??[]).some(at=>Math.abs(t-at)<2);
  const free=(s,t,u)=>!(occupied.get(s)??[]).some(([a,b])=>t<b&&u>a);
  function reserve(field,stand,runway,start,end){
    if(!runways.has(field))runways.set(field,[]);
    runways.get(field).push(runway);
    if(!occupied.has(stand))occupied.set(stand,[]);
    occupied.get(stand).push([start,end]);
  }
  // The regional apron also serves flights outside Java. Leave their
  // existing gates and runway times free in the combined simulation.
  for(const field of fields)if(field.flights){
    for(const row of movements(field).filter(localMovement)){
      const c=course(field,row.stand);
      reserve(field,row.stand,row.land,row.land+c.arrived/60-2,row.leave+3);
      runways.get(field).push(row.leave+c.leaving.at(-1).t/60);
    }
  }
  for(const [index,[west,east,route,interval,operators,model]] of links.entries()){
    const airlines=operators.split(' ');
    for(const reverse of [false,true]){
      const from=byCode[reverse?east:west],to=byCode[reverse?west:east];
      // WARA to WIII example 8296047 runs offshore, unlike the outward leg.
      const fixesAlong=reverse&&west==='CGK'&&east==='MLG'?'IMU KIDET MADIN CUCUT LASEM':route;
      const via=fixesAlong.split(' ').filter(Boolean).map(id=>{
        const [x,n]=ll(...fixes[id]);return [x,-n];
      });
      if(reverse)via.reverse();
      const first=305+(index*13+(reverse?17:0))%interval;
      for(let t=first,k=0;t<=1260;t+=interval,k++){
        const code=airlines[k%airlines.length],type=model??(code==='GA'||code==='JT'?'B737':'A320');
        const number=code+' '+(1000+index*100+2*k+Number(reverse));
        slots: for(let leave=t;leave<t+18;leave++){
          for(const s of from.stands){
            if(!free(s,leave-4,leave+3))continue;
            const origin={airport:from,stand:s,type,leave,land:leave-30};
            const a=course(from,s),rotation=leave+a.leaving.at(-1).t/60;
            if(!available(from,rotation))continue;
            for(const gate of to.stands){
              const destination={airport:to,stand:gate,type};
              const track=trajectory(origin,destination,via,type);
              const climbAt=leave+a.gone/60,finalAt=climbAt+track.duration/60;
              const land=finalAt-track.b.landing[0].t/60,park=land+track.b.arrived/60;
              const end=park+5;
              if(end>=1440||!available(to,land)||!free(gate,park-2,end))continue;
              Object.assign(destination,{land,leave:end+1});
              reserve(from,s,rotation,leave-4,leave+3);
              reserve(to,gate,land,park-2,end);
              trips.push({key:'java-'+number,number,code,type,from,to,origin,destination,track,leave,climbAt,finalAt,land,park,end});
              break slots;
            }
          }
        }
      }
    }
  }
  return trips.sort((a,b)=>a.leave-b.leave);
}
let schedule;
export const flights=()=>schedule??=timetable();
export function flightBoard(field){
  return flights().filter(r=>r.from===field||r.to===field).map(row=>{
    const arrival=row.to===field;
    return {row,arrival,time:arrival?Math.round(row.park):row.leave};
  });
}

// Altitude is absolute in cruise. The renderer adds the terrain below the aircraft.
export function flightPose(row,minutes,ground=heightAt){
  if(minutes<row.leave||minutes>row.end)return null;
  if(minutes<row.climbAt||minutes>=row.finalAt){
    const start=minutes<row.climbAt;
    const p=aircraftPose(start?row.origin:row.destination,start?minutes:Math.max(minutes,row.finalAt+1e-8),ground);
    p.altitudeFt=Math.round((p.y-.78+ground(p.x,p.z))/feet);
    return p;
  }
  const {a,b,line,stages,altitude}=row.track;
  const {s,speed,phase}=along(stages,(minutes-row.climbAt)*60);
  const [x,z]=line.at(s),[dx,dz]=unit(line.at(s-120),line.at(s+120));
  const rise=ground(...a.last)+997.5,finish=ground(...b.down)+9000*Math.tan(Math.PI/60);
  const up=Math.min(1,s/stages[0].way),down=Math.min(1,(line.length-s)/stages[2].way);
  const level=altitude-(altitude-rise)*(1-up)**1.35-(altitude-finish)*(1-down)**1.35;
  const terrain=ground(x,z),height=Math.max(0,level-terrain);
  const pitch=.13*(1-up)-.045*(1-down)+.09*Math.max(0,1-(line.length-s)/7000);
  const ahead=unit(line.at(s+120),line.at(s+620)),behind=unit(line.at(s-620),line.at(s-120));
  const bank=THREE.MathUtils.clamp((ahead[0]*behind[1]-ahead[1]*behind[0])*speed*speed/6100,-.42,.42);
  return {x,z,y:height+.78,height,altitudeFt:Math.round((height+terrain)/feet),yaw:Math.atan2(-dx,-dz),pitch,bank,speed:speed*3.6,phase};
}
export const clock=t=>[Math.floor(Math.round(t)/60),Math.round(t)%60].map(n=>String(n).padStart(2,'0')).join(':');
// Draw the same centreline and apron used by the extra flight paths.
// Short slabs follow the height field, also on the slopes around Bandung.
function pavement(a){
  const m=builder(a.x,a.z),box=m.frame(0,0,a.angle),lamp=m.frame(0,0,a.angle,true);
  const {length,start,exit,gate,apron,lane}=a;
  const width=a.iata==='JBB'?30:45;
  const white=0xf9f7ee,yellow=0xffcc33;
  for(let i=0;i<length;i+=40){
    const w=Math.min(40,length-i),x=i+w/2-length/2;
    box(0x515965,x,.32,0,w,.64,width);
    box(white,x,.67,0,w*.42,.04,.8);
    for(const side of [-1,1]){
      box(white,x,.67,side*(width/2-1),w,.04,.4);
      lamp(0xfff4db,x,.78,side*width/2,.6,.45,.6);
    }
  }
  for(const side of [-1,1])for(let j=-4;j<=4;j++)
    box(white,side*(length/2-22),.68,j*width/11,26,.05,width/18);
  for(let x=start;x<exit+25;x+=35){
    box(0x788089,x+17.5,.28,lane,35,.54,26);
    box(yellow,x+17.5,.6,lane,35,.04,.5);
  }
  for(const x of [start,exit+25]){
    box(0x788089,x,.28,lane/2,29,.54,Math.abs(lane));
    box(yellow,x,.61,lane/2,.5,.04,Math.abs(lane));
  }
  const side=Math.sign(apron);
  for(let i=0;i<a.stands.length;i++){
    const u=gate+i*53;
    box(0xa2a29c,u,.3,apron-30*side,66,.55,123);
    box(yellow,u,.63,(apron+lane)/2,.5,.04,80);
    box(yellow,u,.63,apron,10,.04,.6);
    for(const x of [-23,23])box(white,u+x,.63,apron-12*side,.4,.04,60);
  }
  return m.finish();
}

export function mountFlights(view,world,markers,follow){
  for(const a of fields)if(airfields.some(f=>a.id===f.id)){
    const bounds=new THREE.Box3().setFromCenterAndSize(new THREE.Vector3(a.x,0,a.z),new THREE.Vector3(3000,40,3000));
    view.add(world,bounds,()=>pavement(a),{level:v=>v.height<9500?1:0});
  }
  const fleet=new Map(),rows=flights();
  return (minutes,target)=>{
    for(const row of rows){
      const p=flightPose(row,minutes);
      let plane=fleet.get(row);
      if(!p||Math.abs(p.x-target.x)>24000||Math.abs(p.z-target.z)>24000){
        if(plane){
          world.remove(plane);plane.children.forEach(m=>m.dispose());fleet.delete(row);
        }
        continue;
      }
      if(!plane){
        plane=shell(row.type,['KS','SIM'].includes(row.code)?'XX':row.code);
        plane.userData.label={id:row.key,number:row.number,routeId:'air:'+row.from.id,toId:'air:'+row.to.id,
          summary:row.from.iata+' \u2192 '+row.to.iata+' '+(row.type==='AT72'?'ATR 72':row.type),color:'#77d9ff',time:'ETA '+clock(row.park),
          follow:()=>follow(null,t=>flightPose(row,t),row.end,row)};
        fleet.set(row,plane);world.add(plane);
      }
      plane.position.set(p.x,p.y,p.z);
      plane.rotation.set(p.pitch,p.yaw,p.bank??0);
      plane.userData.gear.visible=minutes<row.climbAt?p.height<120:minutes>=row.finalAt;
      plane.userData.spin?.((Math.min(minutes,row.park)-row.leave)*12);
      plane.userData.label.pose=p;
      markers.push(plane.userData.label);
    }
  };
}
