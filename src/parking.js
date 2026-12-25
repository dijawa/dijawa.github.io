import * as THREE from 'three';
import { frame } from './street-actors.js';
import { brands } from './models/fuel.js';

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

// Attendants at the pumps and a short queue of motorcycles, or of bajaj for gas.
function attend(group,brand,size,seed,seconds){
  const lanes=[[-8,0,8],[-6,0,6],[0],[0]][size],shift=[2.6,1.8,1.6,-2][size],shirt=brands[brand].shirt;
  lanes.forEach((x,i)=>{
    if(x)group.person(seed+i*7,x+1.25,0,shift+(i-1)*1.1,-Math.PI/2,null,0,undefined,undefined,false,shirt);
    else group.person(seed+3,-1.2,0,shift-1.6,Math.PI/2,null,0,undefined,undefined,false,shirt);
  });
  if(size>1)return;
  for(let i=0;i<3;i++){
    const x=lanes[2]+2.3,z=shift+1.4+i*2.5;
    if(brand==='gas')group.vehicle('bajaj',x+.2,0,z+i*.9,Math.PI/2,0x1d5fb8);
    else group.vehicle(i%2?'motoSport':'moto',x,0,z,Math.PI/2,[0xb33a34,0x2d3a44,0xe8e8e2][(seed+i)%3]);
  }
}

export function parkingActivity(lots,jumps,fuel=[]){
  const sites=lots.filter(r=>r[3]==='rest');
  // The way round the middle island, shorter on a small forecourt.
  for(const [u,n,a,brand,size] of fuel)sites.push([u,n,a,'fuel',brand,size]);
  const angle=.091,x=-2222.5,n=2372;
  sites.push([x,n,angle,'garage']);
  let origin=0;
  // The lots of a region come without the garage in Jakarta.
  if(!jumps)sites.pop();
  else jumps.set('garagePGN',{name:'Keluar masuk parkir PGN',group:'Aktivitas jalan',
    view:[x-52,-n+21,52,18,40,3],onVisit:()=>{origin=undefined;}});
  return (actors,view,seconds,level,target)=>{
    if(origin===undefined)origin=seconds-9;
    if(!level||view.height>380)return;
    for(const [u,v,a,kind,brand,size] of sites){
      const garage=kind==='garage';
      if(Math.hypot(target.x-u,target.z+v)>view.height*5+120 || !view.visible(u,2,-v,garage?96:42,false))continue;
      // The way to the car park is longer, so the cycle runs slower.
      const t=garage?(seconds-origin)*.6:seconds+Math.abs(Math.round(u+v))%36;
      const p=parkingPose(kind,t);
      if(kind==='fuel'){
        const [stretch,shift]=[[1,2.6],[.86,1.8],[.52,1.6],[.85,-2]][size];
        p.z=p.z*stretch+shift;
        attend(frame(actors,u,1.14,-v,a),brand,size,Math.abs(Math.round(u+v)),seconds);
      }
      const group=frame(actors,u,garage?1.26*view.scale:1.14,-v,a);
      const gas=brand==='gas';
      group.vehicle(garage?'mpv':gas?'bajaj':'car',p.x,0,p.z,p.angle,garage?0x2474a2:gas?0x1d5fb8:0xad3239,p.brake,p.turn);
      if(p.backing){
        const car=frame(actors,u+Math.cos(a)*p.x+Math.sin(a)*p.z,garage?1.26*view.scale:1.14,
          -v-Math.sin(a)*p.x+Math.cos(a)*p.z,a+p.angle);
        for(const s of [-1,1])car.light(-2.31,.82,s*.51,0,.15,.16,.19,0xfffbe3);
      }
    }
  };
}
