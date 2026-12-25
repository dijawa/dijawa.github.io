import * as THREE from 'three';
import { builder } from '../venues.js';
import { kit } from '../destinations.js';
import { mass, vec } from '../bumn/kit.js';

const white=0xf6f1df,ink=0x253441,glass=0x285269,
  navy=0x17416b,orange=0xf29722,steel=0x63707a;
function roRo(k){
  const hull=vec([[-53,-5],[-44,-10],[44,-10],[53,-5],[53,5],[44,10],[-44,10],[-53,5]]);
  mass(k,hull,-2,.6,{style:'plain',wall:0xa33024,roof:navy,parapet:0});
  mass(k,hull,.6,3.6,{style:'plain',wall:navy,roof:0x438c93,parapet:.6});
  for(const s of [-1,1]){
    k.box(white,0,5.9,s*9,78,4.6,1.4);
    k.box(orange,0,4.6,s*9.78,76,.55,.2);
    k.box(steel,51*s,5.6,0,1,5,9);
    for(let j=-2;j<=2;j++)k.box(orange,s*50.3,5.7,2*j,.5,5.3,.24);
    k.box(white,s*30,14.3,0,10,3.7,20);
    k.box(glass,s*30,15,0,10.4,1.6,20.3);
    k.box(white,s*30,16.4,0,11.6,.7,21);
    k.box(white,s*29,19,0,.42,6,.42);
    k.box(ink,s*29,20,0,.45,.3,4);
    k.box(orange,0,15.3,s*6,7,5,3.8);
    k.box(ink,0,18,s*6,7.1,1,3.9);
    for(let i=-5;i<=5;i++)k.box(ink,i*6.6,6.5,s*9.74,4.7,1.9,.25);
    for(let i=-2;i<=2;i++){
      k.box(orange,i*9,13.5,7.3*s,6,1.2,2.7);
      if(k.detail)k.box(white,i*9,14.2,7.3*s,5.1,.45,2.1);
    }
  }
  k.box(white,0,8.4,0,83,1,19);
  k.box(white,0,10.6,0,69,4.4,16);
  k.box(glass,0,11,0,69.5,1.8,16.2);
  k.box(white,0,13,0,73,.65,18);
  if(k.detail)for(let i=-15;i<=15;i++)k.box(white,i*2.2,11,0,.26,2,16.5);
}

function cargo({box}){
  box(0x9f3526,0,0,0,146,4,24);
  box(ink,0,4,0,149,5,25);
  box(steel,0,6.6,0,150,.4,25);
  box(white,55,13,0,14,13,20);
  box(white,55,21,0,16,3.5,26);
  box(glass,55,21,0,16.2,1.5,26.2);
  box(orange,66,17,0,5,13,6);
  for(let i=0;i<9;i++)for(let j=0;j<8;j++)for(let l=0;l<2+(i+j)%3;l++)
    box([navy,orange,0xb93b28,0x288775,white][(i*7+j*3+l)%5],-59+i*12.6,8.1+l*2.7,j*2.8-9.8,12.1,2.6,2.5);
}

// World coordinates, independent of the lifetime of the terminal model.
// South of Merak Besar before turning towards the Sunda Strait.
export const channels=[
  [roRo,90,[[-92578,-27138],[-92630,-27052],[-92672,-26998],[-92810,-26963],[-93042,-26954],[-94100,-26640],[-95700,-27900],[-103000,-32700],[-120000,-40000]]],
  [cargo,45,[[396895,84040],[396824,83650],[396747,83200],[396800,79000]]],
  [cargo,45,[[652690,112050],[652300,111990],[651500,111940],[650000,111620],[648000,111200]]]
];
export function mountShips(view,world){
  const fleet=channels.map(([draw,period,points])=>{
    const line=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,-5,z)));
    const bounds=new THREE.Box3().setFromPoints(line.points).expandByScalar(150);
    const layer=view.add(world,bounds,()=>{
      const model=builder(0,0);
      draw(kit(model,true));
      return model.finish();
    },{level:v=>v.height<7000?1:0});
    return {line,layer,period};
  });
  return minutes=>{
    for(const {line,layer:{object},period} of fleet){
      if(!object)continue;
      const phase=(minutes%period)/period,u=Math.min(1,Math.max(0,(Math.abs(phase*2-1)-.15)/.85));
      const d=line.getTangentAt(u);
      object.position.copy(line.getPointAt(u));
      object.rotation.y=Math.atan2(d.z,-d.x);
    }
  };
}
