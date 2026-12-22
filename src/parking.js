import * as THREE from 'three';
import { frame } from './street-actors.js';

// Local X follows the frontage. Include the reversing segment in the same
// manoeuvre so the car does not turn round in the bay.
const curve=points=>new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)));
const routes={
  // From the car park between the towers, past Gedung C to a bay in front of it.
  garage:[
    curve([[-12,-41.6],[-18.5,-41.6],[-21.3,-37],[-21.3,10],[-23,19.5],[-30,23.5],[-55,23.5],[-61,25],[-63.15,29],[-63.15,32]]),
    curve([[-63.15,32],[-63.15,27.5],[-64.5,24],[-69,22.5],[-73,22.5]]),
    curve([[-73,22.5],[-60,22.8],[-32,22.5],[-23.5,19],[-21.3,10],[-21.3,-37],[-18.5,-41.6],[-12,-41.6]])
  ],
  rest:[
    curve([[30,10],[30,4],[26,-1],[16,-1],[11.5,2],[11.5,8]]),
    curve([[11.5,8],[11.5,3],[14,-1],[20,-2]]),
    curve([[20,-2],[0,-2],[-3,3],[-3,12],[2,16],[25,16],[30,13],[30,10]])
  ],
  fuel:[
    curve([[3.5,4],[3,7],[0,8],[-3,7],[-3.5,4],[-3.5,1]]),
    null,
    curve([[-3.5,1],[-3.5,-3],[-3,-6],[0,-7],[3,-6],[3.5,-3],[3.5,4]])
  ]
};
export function parkingPose(kind,seconds){
  const [enter,reverse,leave]=routes[kind];
  const t=seconds%36;
  const backing=reverse && t>=20 && t<26;
  const movingOut=t>=(reverse?26:20);
  const path=movingOut?leave:backing?reverse:enter;
  const f=movingOut?(t-(reverse?26:20))/(reverse?10:16):backing?(t-20)/6:t/11;
  const progress=THREE.MathUtils.smoothstep(f,0,1);
  const {x,z}=path.getPointAt(progress),dir=path.getTangentAt(progress);
  const angle=Math.atan2(-dir.z,dir.x)+(backing?Math.PI:0);
  return {x,z,angle,brake:f>.72,backing:!!backing,turn:t<7?-1:t>=20&&t<31?1:0};
}

export function parkingActivity(lots,jumps){
  const sites=lots.filter(r=>r[3]==='fuel'||r[3]==='rest');
  const angle=.091,x=-2222.5,n=2372;
  sites.push([x,n,angle,'garage']);
  let origin=0;
  jumps.set('garagePGN',{name:'Keluar masuk parkir PGN',group:'Aktivitas jalan',
    view:[x-52,-n+21,52,18,40,3],onVisit:()=>{origin=undefined;}});
  return (actors,view,seconds,level,target)=>{
    if(origin===undefined)origin=seconds-9;
    if(!level||view.height>380)return;
    for(const [u,v,a,kind] of sites){
      const garage=kind==='garage';
      if(Math.hypot(target.x-u,target.z+v)>view.height*5+120 || !view.visible(u,2,-v,garage?96:42,false))continue;
      // The way to the car park is longer, so the cycle runs slower.
      const t=garage?(seconds-origin)*.6:seconds+Math.abs(Math.round(u+v))%36;
      const p=parkingPose(kind,t);
      const group=frame(actors,u,garage?1.26*view.scale:1.14,-v,a);
      group.vehicle(garage?'mpv':'car',p.x,0,p.z,p.angle,garage?0x2474a2:0xad3239,p.brake,p.turn);
      if(p.backing){
        const car=frame(actors,u+Math.cos(a)*p.x+Math.sin(a)*p.z,garage?1.26*view.scale:1.14,
          -v-Math.sin(a)*p.x+Math.cos(a)*p.z,a+p.angle);
        for(const s of [-1,1])car.light(-2.31,.82,s*.51,0,.15,.16,.19,0xfffbe3);
      }
    }
  };
}
