import * as THREE from 'three';
import { clockText } from './timetable.js';
import { builder } from './models/venues.js';
import { kit } from './models/destinations.js';

// Normal Ujung–Kamal rotation, 2026. Tide exceptions are date-specific.
// One double-ended vessel changes direction without turning in the basin.
const ports=['Kamal','Ujung'];
export const sailings=Array.from({length:14},(_,i)=>({
  from:ports[i%2],to:ports[1-i%2],depart:360+60*i,arrive:390+60*i
}));
export function ferryAt(minutes){
  const i=Math.floor((minutes-360)/60);
  const run=sailings[i],moving=run&&minutes<run.arrive;
  const next=moving?run:sailings[i+1]??sailings[0];
  const t=moving?(minutes-run.depart)/30:0;
  // Slow approach and departure, steady speed across the strait.
  const f=(t<.1 ? 5*t*t : t>.9 ? .9-5*(1-t)**2 : t-.05)/.9;
  const progress=moving?(i%2?1-f:f):Number(next.from==='Ujung');
  return {run:moving?run:null,next,progress};
}

// OSM ferry alignment, from the Kamal ramp to the eastern Ujung slip.
// The diorama's open sea is at -5 m and its port water at +0.6 m.
const line=new THREE.CatmullRomCurve3([
  [651485,109931],[651489,109950],[651554,110000],[651638,110054],
  [652488,110495],[652612,110579],[653105,111137],[653138,111211],
  [653108,111407],[652959,112130],[652959,112198],[652981,112356],
  [652978,112396],[652966,112426],[652966,112445]
].map(([x,z])=>new THREE.Vector3(x,0,z)));
// Sample short harbour bends finely enough to keep a steady speed even
// beside the much longer open-water segments.
line.arcLengthDivisions=2400;
export function channelHeight(z){
  return -5+5.6*THREE.MathUtils.smoothstep(z,112052,112149);
}
export function vesselPose(progress){
  const p=line.getPointAt(progress),dir=line.getTangentAt(progress);
  p.y=channelHeight(p.z);
  return {p,yaw:Math.atan2(dir.x,dir.z)};
}

// Ketapang–Gilimanuk runs day and night without a published timetable. Four
// ships sail 45 minutes, load for 15 and leave Ketapang every half hour.
// The berth is the movable bridge of dock 2, the course the OSM ferry line.
const strait=new THREE.CatmullRomCurve3([[837399,216894],[837441,216953],[837580,217062],
  [838022,217288],[839350,217967],[840675,218646],[841233,218923]].map(([x,z])=>new THREE.Vector3(x,-5,z)));
strait.arcLengthDivisions=1200;
const ships=['PRATHITA IV','NUSA DUA','GILIMANUK I','TRISAKTI ADINDA'];
export const crossing=45,interval=30;
export function baliAt(minutes,ship=0){
  const day=((minutes-interval*ship)%120+120)%120,back=day>=60,t=Math.min(1,day%60/crossing);
  const f=(t<.1 ? 5*t*t : t>.9 ? .9-5*(1-t)**2 : t-.05)/.9;
  return {from:back?'Gilimanuk':'Ketapang',to:back?'Ketapang':'Gilimanuk',moving:t<1,
    depart:minutes-day%60,arrive:minutes-day%60+crossing,progress:back?1-f:f};
}
// Out and back keep to their own side, so that ships pass each other.
export function baliPose({progress,from}){
  const p=strait.getPointAt(progress),dir=strait.getTangentAt(progress);
  const side=(from==='Ketapang'?-55:55)*THREE.MathUtils.smoothstep(progress*(1-progress),.04,.1);
  p.x-=dir.z*side;
  p.z+=dir.x*side;
  return {p,yaw:Math.atan2(dir.x,dir.z)};
}
// The ship to follow: the one that last left Ketapang.
export const latest=minutes=>Math.floor(minutes/interval)%ships.length;

function vessel(name){
  const m=builder(0,0),k=kit(m,true),{box,beam}=k;
  const white=0xf4f6ed,blue=0x1c4569,teal=0x208886,glass=0x233c4c,orange=0xf37021;
  box(blue,0,.1,0,11.8,2.8,37.8);
  box(white,0,1.9,0,11.9,1.3,38);
  box(0x525e67,0,2.55,0,10,.12,39);
  for(const s of [-1,1]){
    // Open car deck and sloping side openings.
    box(white,s*5.7,4.1,0,.51,3.7,16);
    for(let i=-2;i<=2;i++)box(glass,s*5.98,4.4,i*2.8,.13,1.7,2.16);
    for(const t of [-1,1]){
      beam(white,[s*5.65,2.4,t*15],[s*5.65,6.7,t*10],.76);
      box(white,s*5.7,4.4,t*17,.52,4.4,1.3);
      box(orange,s*5.65,8.2,t*7,1,.95,3.4);
      box(white,s*5.65,7.1,t*7,.52,1.4,3.4);
      box(white,s*5.7,9.2,t*10,.4,4,.4);
    }
    box(teal,s*5.9,6.5,0,.33,.7,34);
    box(white,0,8.8,s*13,11.8,4,7.4);
    box(glass,0,9.5,s*13,12,1.55,7.6);
    for(let i=-3;i<=3;i++)box(white,1.8*i,9.5,s*16.86,.2,1.6,.18);
    box(teal,0,11,s*13,12.45,.55,8);
    box(blue,0,2.5,s*19.8,8.2,.48,1.65);
    for(let i=-5;i<=5;i++)box(white,s*5.9,7.4,i*1.7,.1,1.8,.08);
    box(white,s*5.9,8.2,0,.1,.1,19);
    k.text(name,s*6.04,2.25,0,12,s*Math.PI/2);
    box(white,0,12.6,s*13,.24,3.6,.24);
    box(white,0,13.4,s*13,3.8,.16,.18);
  }
  box(white,0,6.4,0,12,.6,35);
  box(teal,0,10,0,11.7,.4,19);
  for(let i=-2;i<=2;i++)for(const s of [-1,1]){
    box(i%2?white:orange,s*2.6,3.4,i*5,2.2,1.5,4.3);
    box(glass,s*2.6,4.45,i*5,2,.8,2.7);
  }
  box(white,0,12,0,.26,5,.26);
  box(0xd03328,1.15,14,0,2.2,.67,.1);
  box(white,1.15,13.33,0,2.2,.67,.1);
  const ship=m.finish();
  ship.name='KMP '+name[0]+name.slice(1).toLowerCase();
  const foam=builder(0,0),wake=kit(foam,false);
  for(const s of [-1,1])for(let i=0;i<13;i++){
    const x=5.9+i*.55,z=9-i*3.4;
    wake.box(i%2?0x91c4c4:0xd3e8e1,s*x,.23,z,.55+i*.08,.09,2.7);
    if(i>8)wake.box(0x90bfc0,s*(i%3+1),.24,z,2,.1,2);
  }
  ship.userData.wake=foam.finish();
  ship.add(ship.userData.wake);
  return ship;
}

const time=m=>clockText(m*60);
// The mapped basin stops about 20 m short of the simplified Surabaya
// shoreline. Join those two edges before descending to open sea.
function harbourMouth(material){
  const points=[],indices=[];
  for(let i=0;i<=14;i++){
    const z=112209-12*i,h=channelHeight(z)+.015;
    points.push(-75,h,z-112150,75,h,z-112150);
    const j=2*i;
    if(i)indices.push(j-2,j-1,j,j,j-1,j+1);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh=new THREE.Mesh(geometry,material);
  mesh.position.set(652956,0,112150);
  mesh.receiveShadow=true;
  return mesh;
}

// A panel with the departures, a button to play one and a button to follow.
function board(id,trips,selected,watch){
  const panel=document.getElementById(id),list=panel.querySelector('select');
  for(const r of trips)list.add(new Option(time(r.depart)+'  '+r.from+' → '+r.to+'  ·  '+time(r.arrive),r.depart));
  panel.ontoggle=()=>{if(panel.open)list.value=selected();};
  const [play,follow]=panel.querySelectorAll('button');
  play.onclick=()=>watch(+list.value);
  follow.onclick=()=>watch();
  return panel.querySelector('output');
}

function setupStrait(viewport,world,watch){
  const bounds=new THREE.Box3().setFromPoints(strait.points).expandByScalar(130),level=view=>view.height<6000?1:0;
  const build=name=>()=>{
    const ship=vessel(name);
    ship.scale.set(1.2,1.12,1.4);
    return ship;
  };
  const fleet=ships.map(name=>viewport.add(world,bounds,build(name),{level}));
  // Two more at docks 1 and 3, waiting for their turn.
  for(const [name,x,z,yaw] of [['DHARMA RUCITRA',837412,217016,.61],['JAMBO X',837500,216729,.5]]){
    const at=new THREE.Vector3(x,-5,z);
    viewport.add(world,new THREE.Box3(at,at.clone()).expandByScalar(40),()=>{
      const ship=build(name)();
      ship.position.copy(at);
      ship.rotation.y=yaw;
      ship.userData.wake.visible=false;
      return ship;
    },{level});
  }
  const trips=Array.from({length:1440/interval},(_,i)=>({from:'Ketapang',to:'Gilimanuk',depart:i*interval,arrive:i*interval+crossing}));
  let now=0,minute;
  const status=board('ferryBali',trips,()=>Math.floor(now/interval)*interval,departure=>{
    const ship=latest(departure??now);
    watch(departure,minutes=>baliPose(baliAt(minutes,ship)).p,ships[ship]);
  });
  return minutes=>{
    now=minutes;
    fleet.forEach(({object},i)=>{
      if(!object)return;
      const run=baliAt(minutes,i),{p,yaw}=baliPose(run),{wake}=object.userData;
      object.position.copy(p);
      object.rotation.y=yaw;
      wake.visible=run.moving&&minutes>run.depart+1&&minutes<run.arrive-1;
      if(wake.visible){
        wake.rotation.y=run.from==='Ketapang'?0:Math.PI;
        wake.position.z=Math.sin(minutes*90+i)*.75;
      }
    });
    if(minute===Math.floor(minutes))return;
    minute=Math.floor(minutes);
    const i=latest(minutes),run=baliAt(minutes,i);
    status.textContent='Kapal terakhir dari Ketapang pukul '+time(run.depart)+' · Tiba sekitar '+time(run.arrive);
  };
}

// Two ships to the far islands, along the OSM ferry lines. In reality they sail
// one way a day, on some days of the week. Here each goes out and comes back.
const route=(points,divisions=3000)=>{
  const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,-5,z)));
  curve.arcLengthDivisions=divisions;
  return curve;
};
export const islands=[
  {name:'KMP Siginjai',from:'Jepara',to:'Karimunjawa',out:420,back:780,length:300,make:()=>vessel('SIGINJAI'),
    line:route([[421810,45744],[421691,45756],[421575,45728],[421294,45620],[421097,45496],[420947,45221],[420670,44088],[420231,41752],
      [418479,34202],[412000,12380],[405694,-9002],[401948,-21443],[399700,-29200],[398960,-32100],[398845,-32560],[398811,-32716],[398871,-32796],[398907,-32844]])},
  {name:'Express Bahari',from:'Gresik',to:'Bawean',out:540,back:840,length:240,make:express,
    line:route([[645118,107736],[645177,107727],[645232,107673],[645237,107583],[645205,105527],[645263,103830],[644641,101944],[644658,95377],
      [645088,91335],[645750,81600],[646403,71977],[644400,18900],[642421,-33851],[642700,-35500],[642931,-36080],[643100,-36155],[643225,-36178]])}
];
export function islandAt(minutes,{out,back,length}){
  const homeward=minutes>=back-(back-out-length)/2,depart=homeward?back:out,t=Math.min(1,Math.max(0,(minutes-depart)/length));
  const f=(t<.1 ? 5*t*t : t>.9 ? .9-5*(1-t)**2 : t-.05)/.9;
  return {homeward,moving:t>0&&t<1,progress:Math.min(1,Math.max(0,homeward?1-f:f))};
}
export function islandPose(line,progress){
  const p=line.getPointAt(progress),dir=line.getTangentAt(progress);
  return {p,yaw:Math.atan2(dir.x,dir.z)};
}

// A slender fast boat with one long cabin, bow towards +z.
function express(){
  const m=builder(0,0),{box}=kit(m,true),white=0xf4f6ed,red=0xd43c33,glass=0x233c4c;
  for(let i=0;i<5;i++){const w=6.6-i*i*.36;box(red,0,.9,-3+i*4.4,w,1.5,i?4.5:18);box(white,0,2.1,-3+i*4.4,w+.2,1.1,i?4.5:18);}
  box(white,0,3.8,-2.5,5.9,2.5,21);box(glass,0,4,-2.5,6.05,1,20);
  box(white,0,5.9,1.5,4.6,1.8,9);box(glass,0,6.1,2,4.75,.8,8.4);box(red,0,5.2,-6,6,.2,13);
  box(white,0,8,-1,.2,3,.2);box(white,0,8.6,-1,2.4,.16,.2);
  const ship=m.finish(),foam=builder(0,0),wake=kit(foam,false);
  ship.name='Express Bahari';
  for(const s of [-1,1])for(let i=0;i<13;i++)wake.box(i%2?0x91c4c4:0xd3e8e1,s*(3.4+i*.5),.23,8-i*3.4,.6+i*.1,.09,2.8);
  ship.userData.wake=foam.finish();
  ship.add(ship.userData.wake);
  return ship;
}

function setupIslands(viewport,world,watch){
  const level=view=>view.height<6000?1:0,trips=[];
  const fleet=islands.map(r=>{
    trips.push({from:r.from,to:r.to,depart:r.out,arrive:r.out+r.length,run:r},{from:r.to,to:r.from,depart:r.back,arrive:r.back+r.length,run:r});
    return viewport.add(world,new THREE.Box3().setFromPoints(r.line.points).expandByScalar(60),()=>r.make(),{level});
  });
  trips.sort((a,b)=>a.depart-b.depart);
  let now=0,minute;
  const next=()=>trips.find(t=>t.arrive>now)??trips[0];
  const status=board('ferryPulau',trips,()=>next().depart,departure=>{
    const {run}=departure===undefined?next():trips.find(t=>t.depart===departure);
    watch(departure,minutes=>islandPose(run.line,islandAt(minutes,run).progress).p,run.name);
  });
  return minutes=>{
    now=minutes;
    fleet.forEach(({object},i)=>{
      if(!object)return;
      const run=islandAt(minutes,islands[i]),{p,yaw}=islandPose(islands[i].line,run.progress),{wake}=object.userData;
      object.position.copy(p);
      object.rotation.y=yaw+(run.homeward&&run.moving?Math.PI:0);
      wake.visible=run.moving;
      wake.position.z=Math.sin(minutes*90+i)*.75;
    });
    if(minute===Math.floor(minutes))return;
    minute=Math.floor(minutes);
    const sailing=trips.filter(t=>t.depart<=minutes&&t.arrive>minutes),{from,to,depart,run}=next();
    status.textContent=sailing.length?sailing.map(t=>t.run.name+' → '+t.to+' · tiba sekitar '+time(t.arrive)).join(' · '):
      run.name+' '+from+' → '+to+' · Berangkat '+(depart<minutes?'besok ':'')+time(depart);
  };
}

export function setupFerry(viewport,world,water,watch){
  const bounds=new THREE.Box3().setFromPoints(line.points).expandByScalar(56);
  viewport.add(world,bounds,()=>harbourMouth(water),{level:view=>view.height<6000?1:0});
  const layer=viewport.add(world,bounds,()=>vessel('JOKOTOLE'),{level:view=>view.height<6000?1:0});
  let current,minute;
  const status=board('ferry',sailings,()=>current.next.depart,departure=>
    watch(departure,minutes=>vesselPose(ferryAt(minutes).progress).p,'KMP Jokotole'));
  const updateStrait=setupStrait(viewport,world,watch),updateIslands=setupIslands(viewport,world,watch);
  return minutes=>{
    updateStrait(minutes);
    updateIslands(minutes);
    if(!layer.object&&minute===Math.floor(minutes))return;
    current=ferryAt(minutes);
    if(layer.object){
      const {p,yaw}=vesselPose(current.progress);
      layer.object.position.copy(p);
      layer.object.rotation.y=yaw;
      const {run}=current,wake=layer.object.userData.wake;
      wake.visible=!!run&&minutes>run.depart+1&&minutes<run.arrive-1;
      if(wake.visible){
        wake.rotation.y=run.from==='Kamal'?0:Math.PI;
        wake.position.z=Math.sin(minutes*90)*.75;
      }
    }
    if(minute===Math.floor(minutes))return;
    minute=Math.floor(minutes);
    const {run,next}=current;
    status.textContent=run?run.from+' → '+run.to+' · Tiba sekitar '+time(run.arrive):
      'Bersandar di '+next.from+' · Berangkat '+(next.depart<minutes?'besok ':'')+time(next.depart);
  };
}
