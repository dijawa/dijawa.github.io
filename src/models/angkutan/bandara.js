import { builder } from '../venues.js';
import * as THREE from 'three';
import { airliner } from '../airliners.js';
import { heightAt } from '../../relief.js';
import fields from './bandara.json' with { type: 'json' };

// Aircraft that come and go at six airports. Runways, taxiways and stands are those
// of OpenStreetMap (tools/build-bandara.mjs). Airlines and times are a simulation:
// a landing every `every` minutes, and each aircraft leaves again after `turn`.
export const airports=[
  {id:'juanda',name:'Juanda · Surabaya',from:330,until:1290,every:16,turn:40,flights:[
    ['JT','B737','Balikpapan'],['GA','B737','Jakarta'],['QG','A320','Jakarta'],['IU','A320','Banjarmasin'],['IW','AT72','Banyuwangi'],
    ['ID','A320','Jakarta'],['JT','B737','Makassar'],['QZ','A320','Kuala Lumpur'],['IU','A320','Denpasar'],['GA','B737','Jakarta'],['JT','B737','Lombok']]},
  {id:'yia',name:'YIA · Yogyakarta',from:350,until:1230,every:24,turn:36,flights:[
    ['GA','B737','Jakarta'],['IU','A320','Denpasar'],['QG','A320','Jakarta'],['JT','B737','Balikpapan'],['ID','A320','Jakarta'],
    ['QZ','A320','Kuala Lumpur'],['IU','A320','Makassar']]},
  {id:'ahmadYani',name:'Ahmad Yani · Semarang',from:365,until:1210,every:32,turn:48,flights:[
    ['GA','B737','Jakarta'],['IW','AT72','Surabaya'],['ID','A320','Jakarta'],['QG','A320','Jakarta'],['IU','A320','Balikpapan']]},
  {id:'adiSoemarmo',name:'Adi Soemarmo · Solo',from:385,until:1170,every:70,turn:35,flights:[
    ['GA','B737','Jakarta'],['IU','A320','Jakarta'],['QG','A320','Jakarta'],['JT','B737','Denpasar']]},
  {id:'kertajati',name:'Kertajati · Majalengka',from:430,until:1080,every:160,turn:55,flights:[
    ['IU','A320','Medan'],['IU','A320','Balikpapan'],['QG','A320','Denpasar']]},
  {id:'blimbingsari',name:'Banyuwangi',from:440,until:1010,every:130,turn:45,flights:[
    ['IW','AT72','Surabaya'],['IU','A320','Jakarta'],['IW','AT72','Lombok']]}
].map((a,i)=>({...a,...fields[a.id],index:i}));

const APPROACH=9000, CLIMB=9500, FAST=68, TAXI=9, WHEELS=.78, slope=Math.tan(Math.PI/60);
const base={AT72:11,A320:12.6,B737:15.6,A330:22};

export function movements(a) {
  const rows=[];
  for(let k=0,at=a.from;at<=a.until;k++,at+=a.every){
    const [code,type,other]=a.flights[k%a.flights.length],number=code+' '+(300+a.index*90+k);
    rows.push({key:a.id+k,airport:a,stand:a.stands[k%a.stands.length],code,type,other,number,land:at,leave:at+a.turn});
  }
  return rows;
}

// A line of points with the distance along it.
export class Line {
  constructor(points){
    this.p=points.filter((q,i)=>!i||Math.hypot(q[0]-points[i-1][0],q[1]-points[i-1][1])>.05);
    this.d=[0];
    for(let i=1;i<this.p.length;i++)this.d.push(this.d[i-1]+Math.hypot(this.p[i][0]-this.p[i-1][0],this.p[i][1]-this.p[i-1][1]));
    this.length=this.d.at(-1);
  }
  // Straight on beyond both ends.
  at(s){
    const {p,d}=this;
    let i=1;while(i<d.length-1&&d[i]<s)i++;
    const f=(s-d[i-1])/(d[i]-d[i-1]);
    return [p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f];
  }
}
const pairs=v=>Array.from({length:v.length/2},(_,i)=>[v[2*i],v[2*i+1]]);
// Legs of steady acceleration: [distance, speed at the start and at the end, phase].
export function legs(rows,start=0) {
  let t=start,s=0;
  return rows.map(([way,v0,v1,phase,wait])=>{
    const time=wait??2*way/(v0+v1),leg={t,s,time,way,v0,v1,phase};
    t+=time;s+=way;
    return leg;
  });
}
export function along(list,t) {
  const leg=list.find(l=>t<l.t+l.time)??list.at(-1),u=Math.min(leg.time,Math.max(0,t-leg.t));
  return {s:leg.s+leg.v0*u+(leg.time?(leg.v1-leg.v0)*u*u/leg.time/2:0),speed:leg.v0+(leg.time?(leg.v1-leg.v0)*u/leg.time:0),phase:leg.phase};
}

// Both ways of one stand, counted from the touchdown and from the push back.
const courses=new Map();
export const wheelbase=type=>base[type]??14;
export function course(a,stand) {
  if(courses.has(stand))return courses.get(stand);
  const c=Math.cos(a.angle),n=-Math.sin(a.angle),end=side=>[a.x+side*c*a.length/2,a.z+side*n*a.length/2];
  const from=end(a.land),dir=[-a.land*c,-a.land*n],go=(p,f)=>[p[0]+dir[0]*f,p[1]+dir[1]*f],down=go(from,320);
  const way=pairs(stand.in),arrive=new Line([go(down,-APPROACH),down,...way]);
  const roll=Math.hypot(way[0][0]-down[0],way[0][1]-down[1]),taxi=arrive.length-APPROACH-roll;
  const push=new Line(pairs(stand.push)),lane=pairs(stand.out),last=lane.at(-1),out=[-a.leave*c,-a.leave*n];
  const depart=new Line([...lane,[last[0]+out[0]*14000,last[1]+out[1]*14000]]),line=new Line(lane).length;
  const course={arrive,push,depart,line,down,last,
    landing:legs([[APPROACH,FAST,FAST,'Pendekatan'],[roll,FAST,TAXI,'Mendarat'],[taxi-60,TAXI,TAXI,'Menuju apron'],[60,TAXI,1.2,'Masuk parkir']],-APPROACH/FAST),
    leaving:legs([[0,0,0,'Pushback',Math.round(push.length/1.6)],[0,0,0,'Bersiap jalan',40],[60,1.2,TAXI,'Menuju landasan'],[line-110,TAXI,TAXI,'Menuju landasan'],
      [50,TAXI,1.5,'Menuju landasan'],[0,0,0,'Antre landasan',12],[1500,0,FAST+8,'Lepas landas'],[CLIMB,FAST+8,FAST+8,'Mengudara']])};
  course.arrived=course.landing.at(-1).t+course.landing.at(-1).time;
  course.gone=course.leaving.at(-1).t+course.leaving.at(-1).time;
  courses.set(stand,course);
  return course;
}

// Where an aircraft is at a minute of the day, or null while it is elsewhere.
// `ground` gives the height above sea level, y counts from the ground below.
export function aircraftPose(row,minutes,ground=heightAt) {
  const {airport:a,stand,type}=row,c=course(a,stand),wheel=wheelbase(type);
  const t=(minutes-row.land)*60,off=(minutes-row.leave)*60;
  if(t<c.landing[0].t||off>c.gone)return null;
  let nose,tail,height=0,pitch=0,state;
  if(off<0){
    state=t>=c.arrived?{s:c.arrive.length,speed:0,phase:'Parkir'}:along(c.landing,t);
    nose=c.arrive.at(state.s);tail=c.arrive.at(state.s-wheel);
    height=Math.max(0,(APPROACH-state.s)*slope);
    pitch=.045*Math.min(1,height/6);
  }else{
    state=along(c.leaving,off);
    const push=c.leaving[0].time;
    if(off<push+40){
      const f=Math.min(1,off/push),s=wheel+(c.push.length-wheel)*f*f*(3-2*f);
      tail=c.push.at(s);nose=c.push.at(s-wheel);
      state={...state,speed:off<push?1.6:0};
      // The curve ends along the taxi lane, the nose towards the runway.
      if(f===1){tail=c.depart.at(0);nose=c.depart.at(wheel);}
    }else{
      nose=c.depart.at(state.s+wheel);tail=c.depart.at(state.s);
      const run=c.leaving.at(-1),air=state.s-run.s;
      height=air>0?air*.105*Math.min(1,air/500):0;
      pitch=.13*THREE.MathUtils.smoothstep(air,-130,60);
    }
  }
  const x=(nose[0]+tail[0])/2,z=(nose[1]+tail[1])/2,strip=off<0?c.down:c.last;
  // In the air the height counts from the runway, whatever lies below.
  const y=WHEELS+(height>0?Math.max(0,height+ground(...strip)-ground(x,z)):0);
  return {x,y,z,yaw:Math.atan2(tail[0]-nose[0],tail[1]-nose[1]),pitch,height,speed:state.speed*3.6,phase:state.phase};
}
// The first and the last minute with something to see.
export const spanOf=row=>{const c=course(row.airport,row.stand);return [row.land+c.landing[0].t/60,row.leave+c.gone/60];};
// Landings and take-offs in the order of the day.
export const board=a=>movements(a).flatMap(row=>[{row,arrival:true,time:row.land},{row,arrival:false,time:row.leave}]).sort((p,q)=>p.time-q.time);

// All twelve ATR blades share a draw call. Slow the apparent rotation so
// the six blades remain legible even at high simulation speeds.
const blade=new THREE.BoxGeometry(.23,1.9,.07).translate(0,1,0);
const paint=new THREE.MeshStandardMaterial({color:0x24343e});
const templates=new Map();
export function shell(type,code) {
  const key=type+code;
  if(!templates.has(key)){
    const meshes=[],rotors=[],gear=builder(0,0);
    airliner(type,code,rotors,gear.shape).traverse(o=>{if(o.isMesh)meshes.push(o);});
    templates.set(key,{meshes,rotors,gear:gear.finish().children[0]});
  }
  // One instance, so that the ground lifts the aircraft as a whole.
  const group=new THREE.Group(),still=new THREE.Matrix4();
  const {meshes,rotors,gear}=templates.get(key);
  if(rotors.length){
    const blades=new THREE.InstancedMesh(blade,paint,rotors.length*6);
    blades.frustumCulled=false;
    group.add(blades);
    group.userData.spin=angle=>{
      let i=0;
      for(const [x,y,z] of rotors)for(let k=0;k<6;k++){
        blades.setMatrixAt(i++,still.makeRotationZ(angle+k*Math.PI/3).setPosition(x,y,z));
      }
      blades.instanceMatrix.needsUpdate=true;
    };
    group.userData.spin(0);
    still.identity();
  }
  for(const part of [...meshes,gear]){
    const mesh=new THREE.InstancedMesh(part.geometry,part.material,1);
    if(part===gear)group.userData.gear=mesh;
    mesh.setMatrixAt(0,still);
    mesh.castShadow=true;mesh.frustumCulled=false;
    group.add(mesh);
  }
  group.rotation.order='YXZ';
  return group;
}

export function regionalLabel(row,p,departing){
  const city=row.airport.name.split(' · ').at(-1);
  const t=departing?row.leave:row.land;
  return {id:row.key,number:row.number,routeId:'air:'+row.airport.id,color:'#77d9ff',pose:p,departing,
    summary:departing?city+' → '+row.other:row.other+' → '+city,
    time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')};
}

// Java city pairs are handled end to end by penerbangan.js.
export const localMovement=row=>!['Jakarta','Surabaya','Banyuwangi'].includes(row.other);

export function mountAirports(viewport,world,markers=[],follow) {
  const parts=airports.map(a=>{
    const rows=movements(a).filter(localMovement),bounds=new THREE.Box3();
    for(const s of a.stands){
      const c=course(a,s);
      for(const p of [c.arrive.at(0),c.arrive.at(c.arrive.length),c.depart.at(c.line+1500+CLIMB)])bounds.expandByPoint(new THREE.Vector3(p[0],0,p[1]));
    }
    bounds.max.y=900;bounds.expandByScalar(60);
    const layer=viewport.add(world,bounds,()=>{const g=new THREE.Group();g.userData.fleet=new Map();return g;},{level:v=>v.height<9000?1:0});
    return {rows,layer};
  });
  return minutes=>{
    markers.length=0;
    for(const {rows,layer:{object}} of parts){
      if(!object)continue;
      const {fleet}=object.userData;
      for(const row of rows){
        const near=minutes>row.land-4&&minutes<row.leave+16,p=near?aircraftPose(row,minutes):null;
        let plane=fleet.get(row.key);
        if(!p){
          if(plane){object.remove(plane);plane.children.forEach(m=>m.dispose());fleet.delete(row.key);}
          continue;
        }
        if(!plane){plane=shell(row.type,row.code);object.add(plane);fleet.set(row.key,plane);}
        const departing=minutes>=row.leave||p.phase==='Parkir';
        if(plane.userData.label?.departing!==departing)
          plane.userData.label={...regionalLabel(row,p,departing),follow:()=>follow(row)};
        plane.userData.label.pose=p;
        markers.push(plane.userData.label);
        plane.position.set(p.x,p.y,p.z);
        plane.rotation.set(p.pitch,p.yaw,0);
        plane.userData.gear.visible=p.height<150;
        if(p.phase!=='Parkir')plane.userData.spin?.(minutes*12);
      }
    }
  };
}
