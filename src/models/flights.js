import * as THREE from 'three';
import { drawAirliner } from './airliners.js';

import { runway } from './airfield.js';

const white=0xfff8e8,glass=0x324e60;
const airlines={northStrip:['B737','GA'],southStrip:['A320','QG'],halimStrip:['A320','ID']};
const phase={northStrip:44,southStrip:450,halimStrip:65};

export function airportStrip(k,id){
  runway(k,id);
  if(id!=='thirdStrip')flights(k,id);
}

export function flightViews(sites,jumps){
  for(const [id,title,strip,t,bearing] of [
    ['landing','Pesawat mendarat · Halim','halimStrip',40,24],
    ['departure','Pesawat lepas landas · Soekarno-Hatta','southStrip',452,-27],
    ['taxi','Pesawat menuju Terminal 2 · Soekarno-Hatta','northStrip',228,143]
  ]){
    const {x,z,angle}=sites.find(s=>s.id===strip),c=Math.cos(angle),s=Math.sin(angle);
    const path=flightPath(strip),position=new THREE.Vector3();
    const follow=elapsed=>{
      const {x:u,y,z:v}=path(t>252?504-t-elapsed:t+elapsed,position);
      return position.set(x+c*u+s*v,y+5,z-s*u+c*v);
    };
    const target=follow(0);
    const view=[target.x,target.z,98,angle*180/Math.PI+bearing,25,target.y];
    jumps.set(id,{name:title,group:'Aktivitas pesawat',view,strip,start:t-phase[strip],follow});
  }
}

// Local runway coordinates, in metres. The arrival turns onto the exit,
// follows the parallel taxiway, then turns into a vacant parking stand.
export function flightPath(id){
  const halim=id==='halimStrip',south=id==='southStrip';
  const exit=halim?940:1230;
  const taxi=halim?-146:146,link=halim?-560:south?0:-410;
  const apron=halim?-286:south?475:510;
  const gate=halim?link:south?117:-420;
  const points=[
    [0,-4800,240,0],[35,-1950,45,0],[46,-1140,0,0],[66,200,0,0],
    [82,exit-220,0,0],[93,exit-36,0,0],[98,exit,0,taxi*.23],
    [105,exit,0,taxi*.77],[110,exit-36,0,taxi],[204,link+36,0,taxi],
    [209,link,0,taxi*1.23],[233,link,0,apron],
    [244,gate,0,halim?-326:south?550:580]
  ];
  return function position(t,out){
    // Monotone interpolation with zero cross-track velocity at each turn.
    const i=Math.max(1,points.findIndex(p=>p[0]>=Math.min(t,244)));
    const a=points[i-1],b=points[i],span=b[0]-a[0],u=THREE.MathUtils.clamp((t-a[0])/span,0,1);
    for(let j=1;j<=3;j++){
      const slope=(p,q)=>(q[j]-p[j])/(q[0]-p[0]);
      const mean=(a,b)=>a*b>0?2*a*b/(a+b):0;
      const v=slope(a,b);
      const start=i===1?v:mean(slope(points[i-2],a),v);
      const end=i===points.length-1?0:mean(v,slope(b,points[i+1]));
      out.setComponent(j-1,a[j]+(b[j]-a[j])*u*u*(3-2*u)+span*u*(1-u)*(start*(1-u)-end*u));
    }
    return out;
  };
}

function flights(k,id){
  const path=flightPath(id),next=new THREE.Vector3();
  k.actor(part=>{
    // Wheels rest just above the runway surface.
    const [type,code]=airlines[id];
    drawAirliner((g,c,x,y,z,...size)=>part.shape(g,c,x,y+1.37,z,...size),type,code,{detail:k.detail});
  },(plane,time)=>{
    const cycle=(time+phase[id])%504;
    const departing=cycle>252;
    const t=Math.min(244,departing?504-cycle:cycle);
    path(t,plane.position);
    path(t<243.99?t+.01:t-.01,next).sub(plane.position);
    if(t>=243.99)next.negate();
    // Push back with the nose toward the terminal before turning for departure.
    const turn=departing?THREE.MathUtils.smoothstep(241-t,0,10)*Math.PI:0;
    plane.rotation.order='YXZ';
    plane.rotation.y=Math.atan2(-next.x,-next.z)+turn;
    plane.rotation.x=plane.position.y>0?(departing?.12:.045)*Math.min(1,plane.position.y/5):0;
  });
}

export function halimStrip(k,id){
  const {box}=k;
  box(0x585e63,0,.78,0,2920,1,47);
  box(0x81878a,0,.74,-146,2100,1,27);
  for(const u of [-560,940])box(0x81878a,u,.75,u<0?-159:-73,28,1,u<0?318:146);
  for(let x=-1400;x<1420;x+=42)box(white,x,1.33,0,21,.08,1);
  for(const s of [-1,1]){
    box(white,0,1.34,s*22,2910,.12,.68);
    for(let i=-4;i<=4;i++)box(white,1410*s,1.34,i*4,26,.13,2);
  }
  box(0xf8c945,0,1.29,-146,2080,.08,.6);
  flights(k,id);
}

export function halim(k){
  const {box,building,shape,text}=k;
  box(0x979d9c,0,.74,54,354,1,196);
  building(0,0,253,39,12,white,null);
  for(let i=-4;i<=4;i++){
    building(i*27,0,26,44,13,0xd3c4ac,0x904330);
    box(glass,i*27,7,22.4,24,7,.55);
    if(i%2===0 && i!==0)drawAirliner((g,c,x,y,z,...size)=>shape(g,c,x+i*30,y+1.26,z+88,...size),i>0?'A320':'B737',{'-4':'ID','-2':'JT',2:'QG',4:'ID'}[i],{detail:k.detail});
  }
  box(white,0,10,29,76,1.1,14);
  text('HALIM PERDANAKUSUMA',0,13,23,47);
  const column=new THREE.CylinderGeometry(.5,.5,1,12);
  shape(column,white,150,19,2,9,38,9);
  shape(column,glass,150,39,2,17,7,17);
  shape(column,white,150,43,2,18,1,18);
  box(white,150,48,2,.5,11,.5);
}
