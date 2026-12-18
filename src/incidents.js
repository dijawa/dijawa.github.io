import * as THREE from 'three';
import { destination } from './models/destinations.js';
import { frame } from './street-actors.js';
import { PROFILE_SATPAM, PROFILE_CONSTRUCTION, UPPER_HAIL_WAVE, UPPER_WORK_GUARD } from './models/human-rig-bat.js';

// Centre lines sampled from the rendered regional roads. Local X runs along
// the carriageway, negative Z is the kerb on the left.
export const incidents=[
  ['crash','Kecelakaan lalu lintas','Jakarta Timur',6550.02,12002.68,-3.0302],
  ['fire','Kebakaran gedung','Depok',-651.44,22460.59,-1.9376],
  ['medic','Ambulans melintas','Bogor',1872.05,41825.45,5.9045],
  ['works','Perbaikan jalan','Bekasi',8236.43,8112.95,1.6992]
].map(([id,name,location,x,z,angle])=>({
  id,kind:'incident',name,location,x,z,angle,base:1.23,w:35,d:10,
  height:id==='fire'?48:38,bearing:angle*180/Math.PI+17,elevation:32,color:'#ad4023'
}));

const rock=new THREE.IcosahedronGeometry(.5,1);
const cone=new THREE.ConeGeometry(.5,1,10);
const orange=0xf57422,yellow=0xffbd30,white=0xf8eee3;
export function incidentScene(site){
  const {id}=site;
  const group=destination({...site,x:0,z:0,draw(k){
    if(id==='medic')return;
    for(let j=0;j<=10;j++){
      const x=-17+j*2.9,z=-7+4*Math.min(1,j/4,(10-j)/2);
      k.box(0x35383c,x,.04,z,.53,.08,.53);
      k.shape(cone,orange,x,.41,z,.48,.78,.48);
      k.box(white,x,.44,z,.24,.1,.24);
    }
    if(id==='works'){
      k.box(0x584536,2,.06,-5.45,14,.12,3.65);
      for(let j=0;j<11;j++)k.shape(rock,0x958573,6+Math.sin(j)*1.3,.24,-6+j%4*.5,1.2,.75,1);
      for(const u of [-6,10]){
        for(const v of [-6.4,-4.25])k.box(0x343736,u,.64,v,.12,1.28,.12);
        for(let j=0;j<8;j++)k.box(j%2?yellow:0x282b2d,u,1,-6.82+j*.42,.13,.68,.42);
      }
      k.text('PERBAIKAN JALAN',-6.1,1.57,-5.35,3.6,-Math.PI/2,'#a34413');
    }
    if(id==='fire'){
      for(let j=0;j<9;j++){
        k.actor(p=>{
          p.shape(rock,0x606369,0,0,0,3.7,3.1,3.7);
          p.shape(rock,0x868786,1,.8,1,2.6,2.6,2.6);
        },(g,t)=>{
          const u=(t*.23+j/9)%1;
          g.position.set(-3+j%3*2+u*u*7,6+u*15,-17+Math.sin(j*7));
          g.scale.setScalar(.1+2*Math.sin(Math.PI*u));
        });
        k.actor(p=>{
          p.shape(cone,0xef4614,0,1.6,0,2,4,1.8);
          p.light(yellow,0,.67,.67,.93,1.8,.64);
        },(g,t)=>{
          g.position.set(-4+j,5,-17+j%2);
          g.scale.y=.9+.39*Math.sin(t*6+j*1.9);
          g.rotation.z=.17*Math.cos(t*5+j);
        });
      }
    }
  }},typeof window!=='undefined');
  // Road and vehicles don't use the building-height exaggeration.
  return {group,update(t){for(const tick of group.userData.ticks??[])tick(t);}};
}

const ease=THREE.MathUtils.smoothstep;
// Vehicles in a closure share a longitudinal spacing before merging.
// Keep an open centre corridor as the moving ambulance approaches.
export function diversion(u,outer,ambulance){
  if(ambulance!==null){
    const clear=1-ease(Math.abs(u-ambulance-9),13,40);
    return (outer?-5.3:-2.65)+(outer?-1.1:1.1)*clear;
  }
  return -1.55-(outer?4.47:0)*ease(Math.abs(u),22,49);
}

function passingTraffic(a,t,level,ambulance){
  const count=level>.45?18:12;
  for(let i=0;i<count;i++){
    const u=(i*166/count+t*(ambulance===null?3.7:4.6))%166-83;
    const v=diversion(u,i%2,ambulance);
    const slope=diversion(u+1,i%2,ambulance)-v;
    a.vehicle(i%3?'car':'mpv',u,0,v,-Math.atan(slope),
      [0x2f5879,0xaf3927,0xbebebf,0xe5e6de,0x435050][i%5],
      u< -18&&u> -38,Math.abs(slope)>.04?Math.sign(slope):0);
  }
}

export function respond(site,actors,sound,target,level){
  const {id,elapsed:t,x,z,angle,model}=site;
  const a=frame(actors,x,1.23,z,angle);
  const passing=id==='medic',fire=id==='fire';
  const cycle=passing?(t+5)%18:(t+3)%40;
  const u=passing?-81+9*cycle:-78+68*(1-(1-Math.min(1,cycle/10))**2)-68*ease(cycle,29,40);
  const moving=passing||cycle<10||cycle>29;
  if(level)passingTraffic(a,t,level,passing?u:null);
  if(model)model.group.position.y=1.23;
  if(id==='crash'){
    a.vehicle('car',1,0,-4.5,.24,0x933535,true);
    a.vehicle('hatch',5.4,0,-5.52,-.38,0x416997);
    a.vehicle('patwal',11,0,-5.8,0,white,false,0,1.83);
  }
  if(id!=='works'){
    a.vehicle(fire?'truckFire':'ambulance',u,0,passing?-3.7:-5.37,0,white,!moving,0,fire?3.3:2.68);
    if(sound&&moving){
      const d=Math.hypot(x+u*Math.cos(angle)-target.x,z-u*Math.sin(angle)-target.z);
      sound.siren=Math.max(sound.siren,1-ease(d,14,290));
    }
  }
  if(passing)return;
  a.person(514,-13,0,-7.47,Math.PI,null,UPPER_HAIL_WAVE,PROFILE_SATPAM);
  if(id==='works'){
    a.vehicle('truckDump',15,0,-5.6,0,0xf4aa2a);
    for(let i=0;i<4;i++){
      const x=i*2-4;
      a.person(710+i,x,0,-5.8,-Math.PI/2,null,UPPER_WORK_GUARD,PROFILE_CONSTRUCTION);
      a.box(x,1.77,-5.8,0,.29,.14,.3,yellow);
      a.box(x,.55+.08*Math.sin(t*22+i),-5.36,0,.18,1.04,.22,orange);
    }
  }else if(cycle>8&&cycle<31){
    const f=ease(cycle,8,15)-ease(cycle,24,31);
    for(let i=0;i<2;i++){
      const x=-9+f*(fire?6:8),z=-6.84+i*.95-(fire?f*2:0);
      a.person(801+i,x,0,z,fire?1.3:0,f>0&&f<1?f*8:null,UPPER_WORK_GUARD,PROFILE_SATPAM);
      if(fire)a.box(x,1.77,z,0,.29,.15,.29,0xff5221);
    }
    if(fire&&f===1)for(let i=0;i<28;i++){
      const q=(i/28+t*1.7)%1;
      a.light(-2.8+q*(3+Math.sin(t)),1.28+q*10-5*q*q,-9-8*q,0,.13,.14,.32,0x9adffd);
    }
  }
}
