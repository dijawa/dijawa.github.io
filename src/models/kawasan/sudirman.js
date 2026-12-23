import * as THREE from 'three';
import { at, glaze, local, shrub, side, sign, soft, trees } from '../bsd-landmarks.js';
import { grow, mass, plant, rect, vec, walls, wordmark } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { gable } from '../roofs.js';
import { plans as rooftop, thamrinCity } from './thamrin-city.js';

// Landmarks of Sudirman, Thamrin and SCBD after photos and satellite imagery.
// Outlines are from Overture Maps and OpenStreetMap; most heights are estimates.
export const plans={
  ...rooftop,
  kempinski:[-1440.0,1561.5,0.0219,128.4,116.2,50,[[-18.7,-51.9,-22.0,-58.1,-57.8,-51.9,-59.3,32.6,-63.9,32.7,-64.2,58.1,8.1,57.1,64.2,58.1,63.5,41.2,38.4,40.4,38.3,33.5,12.7,33.3,12.6,44.1,-0.5,44.0,-0.4,10.2,8.8,10.2,8.5,-23.5,-0.4,-23.8,-0.7,-51.0]]],
  grandIndo:[-1560.7,1567.9,-0.3276,470.9,214.0,44,[[-231.6,13.0,-235.4,14.3,-201.5,107.0,-157.8,91.3,-158.3,89.8,-69.3,60.1,-76.8,38.5,-71.6,36.4,-72.3,34.7,-52.7,22.9,-15.9,-3.9,5.5,-17.8,7.0,-9.4,50.5,35.9,58.0,40.7,144.4,78.5,170.0,52.9,188.3,52.7,199.2,57.4,220.3,77.6,226.7,94.6,235.4,107.0,224.2,74.2,215.8,40.7,209.6,32.6,196.8,30.2,186.6,33.8,187.2,36.5,179.5,39.3,177.1,42.8,172.0,44.9,166.9,45.7,163.1,44.1,158.6,46.4,144.4,42.2,144.5,40.7,150.9,39.5,139.4,6.0,71.8,31.7,63.4,7.8,67.6,6.0,40.1,-73.9,71.7,-91.9,67.3,-107.0,20.3,-98.0,17.3,-100.2,30.9,-57.6,-4.8,-41.6,-15.2,-50.6,-82.7,-9.2,-86.9,-23.4,-87.3,-31.4,-94.3,-32.4,-99.7,-36.9,-104.2,-29.7,-109.3,-35.2,-130.5,-32.0,-131.1,-33.8,-180.7,-15.7,-177.3,-6.3,-195.4,-0.6,-194.0,-9.8,-195.9,-15.2,-200.0,-19.8,-204.6,-22.2,-210.6,-22.9,-216.2,-21.4,-220.8,-18.0,-224.9,-10.0,-224.0,-1.4,-221.6,2.6,-215.1,7.2,-222.5,9.7,-223.6,6.6,-232.8,9.7]]],
  grandIndo_bridge:[-1599.4,1545.9,0.2423,86.3,43.4,50,[[-43.1,21.7,43.1,18.4,43.1,-20.3,-32.3,-21.7]]],
  grandIndo_res:[-1537.5,1500.0,1.5518,54.5,50.0,215,[[-22.8,25.0,21.9,25.0,27.2,-15.1,12.5,-25.0,-15.5,-21.1,-27.2,-13.9]]],
  menaraBca:[-1398.8,1718.9,-0.9796,106.3,50.0,230,[[-48.3,-10.9,-53.1,25.0,-17.1,25.0,30.1,7.4,44.9,2.5,45.0,4.8,53.1,1.5,45.8,-3.2,45.0,-1.3,36.5,-7.6,22.0,-12.1,6.6,-21.7,-22.4,-25.0,-33.9,-22.1]]],
  plazaIndo:[-1467.8,1356.5,0.0153,198.5,197.8,30,[[26.5,94.4,26.5,78.4,33.9,78.4,33.9,88.9,72.4,89.5,88.9,72.2,86.9,10.8,94.4,10.9,94.1,4.3,99.2,4.4,98.7,-23.4,93.0,-56.1,83.2,-91.3,71.7,-91.8,71.9,-98.5,45.1,-98.9,45.2,-95.1,-62.6,-98.9,-61.4,-79.4,-89.0,-81.1,-99.2,-17.9,-82.0,-16.0,-78.1,-37.7,-70.5,-37.5,-68.4,-17.3,-69.0,-6.9,-85.2,-9.7,-91.9,25.8,-85.7,27.0,-91.4,66.5,-1.3,81.1,-0.8,76.0,6.3,76.0,10.0,85.6,10.0,98.9,19.7,98.8,19.8,94.2]]],
  plazaIndo_hyatt:[-1419.6,1410.6,-1.5422,87.2,82.6,122,[[30.2,37.8,43.5,37.9,43.6,28.3,39.0,28.1,39.3,21.4,23.3,21.2,23.3,13.8,33.9,13.9,34.9,-24.6,17.8,-41.3,-43.6,-40.1,-43.6,34.1,-35.9,41.0,20.5,41.3]]],
  plazaIndo_office:[-1397.6,1347.7,0.0107,57.8,36.9,208,[[0.7,-18.5,-28.9,-14.6,-28.4,12.9,-22.0,12.9,-21.9,15.4,1.6,15.2,1.7,18.5,24.0,18.5,23.8,11.9,28.9,12.0,28.3,-15.8]]],
  plazaIndo_keraton:[-1511.5,1300.0,0.0041,112.0,83.1,226,[[-27.5,19.9,-25.2,40.0,56.0,40.9,56.0,-39.5,-20.3,-41.6,-18.9,-22.0,-46.5,-23.5,-56.0,39.8,-38.8,41.6,-35.1,19.8]]],
  pullmanJkt:[-1253.7,1331.1,-1.551,106.9,63.0,78,[[-33.8,5.0,-33.8,31.5,48.8,31.5,48.8,10.3,46.0,10.3,46.0,1.9,53.4,1.9,53.4,-13.0,42.6,-13.0,42.6,-31.5,-22.1,-31.5,-22.2,-13.8,-53.4,-13.8,-53.4,5.0]]],
  thamrinNine:[-1537.6,1974.2,1.4645,52.5,50.9,383,[[26.3,25.5,26.2,-25.5,-26.3,-25.5,-26.2,25.4]]],
  thamrinNine_two:[-1529.0,1888.3,1.4521,55.5,51.3,304,[[27.7,6.7,27.7,-25.6,-27.7,-25.7,-27.7,25.7,6.5,25.7,18.8,6.7]]],
  uobPlaza:[-1415.9,1967.2,0.0564,79.2,24.3,194,[[39.6,-12.1,-39.6,-12.1,-39.6,12.1,39.6,12.1]]],
  uobPlaza_low:[-1436.9,1999.8,0.0332,44.6,25.6,70,[[22.3,-12.8,-22.3,-12.8,-22.3,12.8,22.3,12.8]]],
  astraTower:[-1550.8,2860.1,-0.0644,109.8,84.4,261,[[-13.1,40.3,54.9,42.2,54.9,-42.2,28.5,-41.8,28.5,-30.1,0.3,-30.2,0.8,-4.1,-53.9,-4.4,-54.9,28.0,-13.8,29.7]]],
  sahidTower:[-1829.3,3279.8,0.0503,59.3,52.6,258,[[29.6,-26.3,-29.7,-26.3,-29.6,26.3,29.7,26.3]]],
  mandarinJkt:[-1267.8,1646.1,-0.4871,86.5,49.4,115,[[21.5,-14.4,1.9,-15.0,-3.4,-24.7,-38.6,-24.0,-43.3,-14.8,-20.4,24.7,25.6,24.7,43.3,-6.0]]],
  moriTower:[-2206.4,3898.1,0.6678,81.1,39.4,266,[[40.5,11.5,40.6,-5.4,5.7,-5.4,5.7,-8.3,3.5,-8.3,3.5,-10.6,-0.8,-10.6,-0.8,-13.7,-7.9,-13.7,-7.9,-19.7,-32.6,-19.7,-32.6,-14.0,-36.6,-12.5,-39.9,-8.0,-40.6,19.7,33.9,17.1,37.0,16.0]]],
  moriTower_low:[-2194.0,3886.6,0.6586,127.0,48.5,27,[[57.6,24.3,57.6,20.4,62.9,16.6,63.5,13.6,63.1,-2.2,60.4,-2.3,60.3,-15.3,-18.1,-15.3,-18.2,-24.3,-51.2,-24.3,-51.1,-17.3,-59.2,-17.3,-59.1,-1.2,-63.5,-1.2,-63.3,24.3]]],
  thamrinTower:[-1439.7,485.6,-1.5689,43.1,42.3,94,[[21.5,-21.1,-21.5,-21.1,-21.5,21.1,21.5,21.1]]],
  thamrinTower_park:[-1478.8,486.7,-1.5588,64.2,31.8,30,[[-32.0,-15.9,-32.1,15.9,32.1,15.9,31.9,-15.1]]],
  intiland:[-1949.0,3665.9,-0.0198,96.7,79.1,20,[[45.1,16.1,45.8,3.9,48.2,3.9,48.4,-1.6,47.9,-16.9,45.0,-25.0,37.9,-25.5,25.1,-39.6,-18.5,-36.3,-21.3,-39.2,-34.7,-39.6,-39.4,-35.5,-46.5,-35.6,-45.6,-12.5,-48.4,-12.4,-44.0,-6.5,-39.2,-6.6,0.4,38.5,16.0,39.6,16.5,29.6,19.2,29.9,26.1,38.3,29.4,35.0,26.1,30.5,26.8,23.1,35.9,15.3]]],
  intiland_tower:[-1929.9,3671.2,0.6739,50.3,50.3,110,[[-6.1,-19.0,-11.1,-24.6,-25.2,-9.7,-19.8,-3.6,-18.6,8.5,-21.7,13.4,-11.0,24.1,-5.7,18.9,6.3,18.7,12.8,25.2,25.2,11.9,20.0,6.6,18.9,-1.9,25.2,-10.4,9.8,-25.2,4.5,-18.5]]],
  wtcThree:[-1579.9,3696.2,0.1107,60.7,38.2,209,[[30.4,19.1,30.3,-19.1,-30.4,-19.1,-30.3,19.1]]],
  wtcOne:[-1634.5,3764.0,-0.6598,66.1,45.4,78,[[-32.7,-22.7,-33.0,22.7,32.7,22.7,33.0,-22.7]]],
  sampoerna:[-1841.2,3967.0,-1.2207,41.3,39.8,158,[[-20.0,-19.9,-20.7,19.9,-6.6,18.8,6.8,12.2,11.1,7.8,20.4,7.9,20.7,-19.9]]],
  sampoerna_north:[-1905.0,3935.9,-1.2322,41.3,41.3,158,[[20.1,20.6,20.7,-20.6,3.4,-18.4,-5.1,-13.8,-12.8,-7.1,-20.7,-7.3,-20.6,20.6]]],
  sampoerna_hall:[-1874.7,3931.4,-0.4278,69.3,34.5,30,[[-24.6,-12.9,-34.7,-3.3,-29.4,2.6,-19.2,3.4,-10.0,6.4,3.6,17.3,12.7,8.7,19.2,15.3,34.7,0.6,22.6,-11.3,29.8,-14.2,28.0,-17.3,13.2,-12.6,3.7,-13.5,-8.2,-17.3,-9.5,-14.8,-4.3,-11.9,-14.0,-2.8]]],
  sampoerna_link:[-1874.5,3973.6,0.3255,52.7,50.1,12,[[16.7,-25.0,-26.4,-25.0,-25.4,-9.8,-15.3,5.8,-1.8,12.2,12.2,12.2,12.3,24.7,26.4,25.0,26.3,15.7,21.7,11.5,16.9,3.7,13.4,-7.8,13.4,-15.8,16.8,-15.8]]],
  plazaSemanggi:[-2313.4,4272.5,0.6813,145.4,128.3,32,[[71.7,-64.1,43.1,-64.1,33.8,-36.0,24.3,-45.2,15.8,-39.4,15.8,-30.1,-3.2,-10.1,-12.2,-12.7,-21.4,-0.4,-40.9,-1.2,-71.7,20.1,-72.7,56.5,72.7,64.1]]],
  pacificPlace:[-2799.3,4818.4,1.5644,160.0,128.1,34,[[45.2,60.7,60.2,55.4,80.0,42.4,78.1,41.2,35.7,59.0,26.1,33.1,34.7,29.8,34.7,25.4,39.2,25.3,38.7,2.8,34.3,2.9,34.1,-5.4,27.5,-9.5,38.4,-27.3,69.2,-41.9,29.1,-61.3,29.1,-64.0,21.0,-64.1,20.9,-61.3,12.9,-61.4,12.9,-63.0,10.9,-63.0,10.9,-59.7,16.1,-59.6,16.1,-55.0,-80.0,-55.3,-80.0,53.6,-79.2,55.0,-77.8,55.8,18.7,54.4,18.8,60.2,13.2,61.0,22.9,60.9,22.9,64.1,29.5,64.0,29.5,61.0]]],
  pacificPlace_ritz:[-2797.5,4746.8,-1.2191,107.7,82.8,170,[[-53.9,11.4,-12.9,41.4,21.1,38.5,37.5,25.6,32.7,19.5,35.5,11.6,31.3,10.2,38.8,-11.1,43.0,-9.6,44.5,-13.7,53.7,-13.7,53.9,-41.4,7.9,-39.6,6.5,-41.4,-36.1,-34.2]]],
  idxTower:[-2913.7,4687.0,-1.0167,150.6,120.5,18,[[47.3,18.7,35.9,19.1,8.4,-23.3,18.0,-23.6,20.0,-27.5,0.9,-56.7,-5.3,-57.0,-7.4,-59.8,-40.5,-60.2,-58.6,-30.7,-58.9,-25.9,-69.4,-26.3,-69.2,-5.4,-75.3,-4.7,-73.6,48.9,-66.7,48.9,-66.2,60.2,-12.9,58.6,-12.3,56.4,23.0,56.6,26.4,50.7,28.8,53.7,32.4,53.2,33.8,56.7,65.1,57.2,66.7,60.0,70.2,60.2,75.3,51.4,69.1,41.6,64.2,42.1,52.8,22.5,49.5,22.7]]],
  arthaGraha:[-2664.5,4802.5,0.0384,54.2,43.9,120,[[27.1,-22.0,-27.1,-22.0,-27.1,22.0,27.1,22.0]]],
  equityTower:[-2951.1,4987.7,-0.0325,50.4,49.8,220,[[21.9,-21.9,12.8,-21.9,12.8,-24.9,-12.8,-24.9,-12.8,-21.9,-21.9,-21.9,-21.9,-12.6,-25.2,-12.6,-25.2,12.7,-21.9,12.7,-21.9,21.8,-12.8,21.8,-12.8,24.9,12.7,24.9,12.8,21.8,21.9,21.8,21.9,12.7,25.2,12.7,25.2,-12.6,21.9,-12.6]]],
  equityTower_low:[-2951.7,5007.2,1.538,88.9,50.4,18,[[-44.4,25.2,44.4,25.2,44.4,-25.2,-44.4,-25.2]]],
  treasury:[-3192.8,5167.2,-0.1518,70.2,36.0,280,[[35.1,-18.0,-35.0,-18.0,-35.1,18.0,35.0,18.0]]],
  treasury_two:[-3109.3,5196.0,1.4203,67.7,46.8,205,[[33.8,23.4,33.7,-23.4,-33.8,-23.4,-33.7,23.4]]],
  langham:[-3177.4,5104.3,1.4584,66.1,40.3,235,[[32.8,19.5,33.0,-20.2,-32.3,-20.2,-33.0,20.2]]],
  sequisTower:[-3083.0,4905.8,0.3856,68.6,45.8,210,[[34.2,-22.9,-5.9,-22.9,-5.9,-7.5,-34.3,-7.5,-34.2,14.4,0.8,14.4,0.9,22.9,25.4,22.9,25.3,-0.7,34.3,-0.7]]],
  pacificCentury:[-2952.7,5140.1,1.5429,58.1,47.8,209,[[29.0,-23.9,-29.0,-23.9,-29.0,23.9,29.0,23.9]]],
  pacificCentury_low:[-2952.9,5145.6,1.5426,80.3,47.8,30,[[40.1,-23.9,-40.2,-23.9,-40.1,23.9,40.2,23.9]]],
  bniCity:[-1666.4,2263.8,-0.2157,510.3,24.9,18,[[-255.1,-8.6,-255.2,12.4,255.1,12.4,255.2,-7.0,206.1,-7.0,206.1,-12.1,-184.3,-12.4,-184.3,-8.6]]],
  chasePlaza:[-1482.4,3228.6,-1.2944,44.8,39.8,113,[[17.4,-19.9,-16.8,-19.9,-16.9,-14.6,-22.3,-14.6,-22.4,15.5,-16.2,15.5,-16.2,19.9,17.4,19.9,17.5,15.3,22.3,15.3,22.4,-13.6,17.4,-13.6]]],
  chasePlaza_low:[-1472.9,3209.8,1.0961,95.5,53.0,30,[[47.8,-1.4,25.8,-25.2,21.8,-21.5,18.3,-25.3,1.0,-9.0,-15.3,-26.5,-19.8,-22.3,-22.8,-25.5,-47.4,-2.6,-44.3,0.8,-47.8,4.1,-28.1,25.3,-24.5,21.9,-20.2,26.5,-0.3,7.9,16.7,26.3,20.5,22.7,24.0,26.5,47.0,5.1,44.1,2.0]]],
  shangriLa:[-1806.9,2413.5,-1.4365,141.7,132.9,14,[[10.6,-58.8,3.8,-61.6,-13.0,-19.3,-24.1,-13.9,-41.1,-20.4,-51.0,5.3,-55.1,3.7,-64.8,28.9,-61.2,30.3,-70.8,55.4,-42.2,66.5,7.3,60.5,22.9,66.5,26.3,57.5,42.3,63.6,45.0,56.5,64.6,64.1,70.8,47.9,46.4,38.5,49.0,31.9,45.8,30.7,51.1,16.9,48.7,15.9,50.8,10.6,28.0,1.8,22.8,-4.8,30.9,-17.1,34.7,-27.2,34.1,-35.2,38.8,-46.5,42.4,-44.7,48.0,-46.3,50.0,-49.8,51.7,-58.6,13.6,-66.5]]],
  shangriLa_tower:[-1806.1,2422.1,0.224,83.1,36.4,115,[[-9.1,-6.5,-31.3,-17.6,-34.9,-10.5,-38.8,-11.9,-41.4,-10.3,-41.6,-6.8,-38.0,-4.3,-41.4,2.4,-9.8,18.2,-5.6,9.9,1.8,13.7,6.1,5.3,31.8,18.2,35.3,11.4,38.1,12.2,40.5,10.3,40.3,7.6,38.1,5.8,41.6,-1.0,7.3,-18.2,3.0,-9.8,-5.3,-14.0]]],
  wismaGkbi:[-2459.4,4000.3,0.6712,64.7,49.3,131,[[6.6,24.6,24.1,24.6,24.1,21.9,28.3,21.9,28.3,19.5,32.3,19.5,32.2,-15.2,27.9,-15.2,27.9,-19.8,23.4,-19.8,23.4,-24.5,-26.6,-24.6,-26.6,-19.8,-29.8,-19.8,-29.8,-16.1,-32.3,-16.2,-32.2,19.8,-29.2,19.8,-29.2,22.7,-26.2,22.7,-26.2,24.6,-9.8,24.6,-9.8,21.9,-4.0,23.7,1.6,23.7,6.6,21.7]]],
  // Measured on satellite imagery: no mapped outline was at hand.
  plazaSenayan:[-3984,4910,0,96,256,26,[[-48,-128,48,-128,48,128,-48,128]]],
  plazaSenayan_metro:[-3886,4919,0,76,178,20,[[-38,-89,38,-89,38,89,-38,89]]],
  plazaSenayan_two:[-3999,4690,0,52,44,125,[[-26,-22,26,-22,26,22,-26,22]]],
  plazaSenayan_one:[-3943,4746,0,50,42,95,[[-25,-21,25,-21,25,21,-25,21]]],
  plazaSenayan_three:[-3997,5072,0,52,40,125,[[-26,-20,26,-20,26,20,-26,20]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf4f2ec,dark=0x2a343b,stone=0xcdbf9f,steel=0xaeb8bd;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),cone=new THREE.ConeGeometry(.5,1,12);
// Half cylinder on its flat side with the axis along Z, an upright disc and a thin meridian rib.
const half=new THREE.CylinderGeometry(.5,.5,1,14,1,false,-pi/2,pi).rotateX(-pi/2),disc=new THREE.CylinderGeometry(.5,.5,1,28).rotateX(pi/2);
const rib=new THREE.TorusGeometry(.5,.006,4,20,pi);
const dome=new THREE.SphereGeometry(.5,28,10,0,2*pi,0,pi/2),ball=new THREE.SphereGeometry(.5,18,12);

// A rectangle given in scene metres, in the local axes of a plan.
const plot=(p,x,z,w,d,turn=0)=>{
  const c=Math.cos(turn),s=Math.sin(turn);
  return vec([[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([u,v])=>local(p,x+u*c+v*s,z-u*s+v*c)));
};
const slab=(k,path,y0,y1,wall,roof=wall)=>mass(k,path,y0,y1,{style:'plain',wall,roof,parapet:0});
function helipad(k,x,z,y,r=8){
  k.shape(drum,0xc9cdcb,x,y+.5,z,r*2,1,r*2);k.shape(drum,0x5f8a68,x,y+1.15,z,r*1.8,.3,r*1.8);
  if(!k.detail)return;
  for(const s of [-1,1])k.box(white,x+s*r*.3,y+1.45,z,r*.14,.2,r*.9);
  k.box(white,x,y+1.45,z,r*.6,.2,r*.14);
}
// Glass skin with a height for every corner, for slanted and swept crowns.
function skin(k,path,y0,tops,{glass,roof=0x9aa3a6,edge,floor=4,bay=4}={}){
  const {m}=k,area=path.reduce((s,p,i)=>{const q=path[(i+1)%path.length];return s+p.x*q.y-q.x*p.y;},0),n=path.length;
  for(let e=0;e<n;e++){
    const i=area<0?(e+1)%n:e,o=area<0?e:(e+1)%n,s=m.next,w=Math.max(1,Math.round(path[i].distanceTo(path[o])/bay));
    m.c.setHex(glass);
    for(const [y,c,u] of [[y0,i,0],[y0,o,w],[tops[o],o,w],[tops[i],i,0]])m.vertex(path[c].x,y,path[c].y,u,y/floor,1);
    m.indices.push(s,s+2,s+1,s,s+3,s+2);
    if(edge)k.beam(edge,[path[i].x,tops[i],path[i].y],[path[o].x,tops[o],path[o].y],.45);
  }
  const s=m.next;
  m.c.setHex(roof);
  path.forEach((p,i)=>m.vertex(p.x,tops[i],p.y));
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(path,[])){
    const [p,q,r]=[path[a],path[b],path[c]],up=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0;
    m.indices.push(s+a,s+(up?b:c),s+(up?c:b));
  }
}
// Vertical blades on every wall, `u` metres apart.
function blades(k,path,y0,y1,color,step,deep=1,wide=.5){
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?step:step*3)));
    for(let i=0;i<=n;i++)f(color,(i/n-.5)*(len-wide),(y0+y1)/2,deep/2-.1,wide,y1-y0,deep);
  });
}
// Open roof screen of posts and a top rail.
function screen(k,path,y0,y1,color,step=4){
  blades(k,path,y0,y1,color,step,.7,.6);
  walls(path,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(color,0,y1-.4,.3,len+.6,.8,.9));
}

function kempinski(k,p){
  // Hotel Indonesia of 1962: a stone grid slab on the roundabout and the taller
  // green slab behind it under a rippled concrete canopy.
  const green=0x2f9f8c,wall=0xd6cab0;
  mass(k,p.path,0,6,{style:'curtain',wall,glass:0x4b5a55,trim:wall,floor:6,bay:6,roof:0xbdb49d,parapet:.6});
  mass(k,rect(-42,-14,30,78),6,17,{style:'band',wall:0xe2dac6,glass:0x5d6f6c,roof:0xcfc8b4});
  const low=rect(-12.6,-11,18,84),tall=rect(-1,49.4,124,14.4);
  mass(k,low,6,31,{style:'grid',wall,trim:0xdccfb4,glass:0x46504e,floor:3.6,bay:4.2,roof:0xc9bfa6});
  k.box(0xcbbd9e,-12.6,32.6,-11,10,2.6,70);
  mass(k,tall,6,50,{style:'curtain',glass:green,trim:0xc9d8cc,floor:3.7,bay:4.1,roof:0xbfb69f,parapet:0});
  for(const s of [-1,1])k.box(0xd9cfb8,-1+s*62.2,28.6,49.4,1.6,45.4,15.6);
  // Ripples on the roof edge.
  const n=k.detail?16:8;
  for(let i=0;i<n;i++)k.shape(half,0xe2dac8,-1+(i+.5-n/2)*122/n,51,49.4,122/n,3.4,17,0);
  k.box(0xe2dac8,-1,50.6,49.4,124,.8,17);
  // White shell of the Bali Room.
  k.shape(dome,white,-42,16.6,-6,24,9,36);
  wordmark(k,'KEMPINSKI',62.4,44,49.4,2.6,pi/2,'#3a3a36');wordmark(k,'HOTEL INDONESIA',5.7,33,-11,3,pi/2,'#5a4a30');
  k.box(0xe2dac8,3,5.4,-4,13,.8,30);
  for(const z of [-17,9])k.box(steel,8,2.6,z,.6,5,.6);
}

function menaraBca(k,p){
  // Lens-shaped glass tower whose rounded crown steps up to a mast.
  const glass=0x6f8b99,trim=0xaebcc2,lens=soft(vec([[-51,24],[-16,24],[20,11],[20,-17],[2,-23],[-20,-25.5],[-34,-22],[-48,-10]]),12,3);
  mass(k,p.path,0,24,{style:'curtain',glass:0x5c6d70,trim:0xc2b594,floor:6,bay:6,roof:0xb7b2a2});
  mass(k,lens,24,214,{style:'curtain',glass,trim,floor:k.detail?8:4,bay:9,roof:0x9ca6a8,parapet:0});
  for(const y of [96,152])slab(k,grow(lens,.35),y,y+3.4,0x3f4d55);
  // Dark recessed spine on both long faces.
  for(const [x,z,yaw] of [[-20,-25,pi+.1],[-26,24.2,0]])k.frame(x,z,yaw)(0x44545d,0,117,.2,9,186,1);
  const c=lens.reduce((s,q)=>s.add(q),new THREE.Vector2()).divideScalar(lens.length);
  const cap=grow(lens,-1),tops=cap.map(q=>221+15*Math.sqrt(Math.max(0,1-((q.x-c.x-4)/38)**2)));
  skin(k,cap,214,tops,{glass:0x89a3ad,edge:0xdfe5e4,roof:0x8e989b});
  screen(k,rect(c.x+2,c.y,30,22),226,236,0xc7cfd0,5);
  k.shape(drum,0xd9dedd,c.x+2,242,c.y,1.1,16,1.1);k.shape(cone,0xd9dedd,c.x+2,252,c.y,1.1,6,1.1);
  const f=side(p.path,p,75);
  for(const b of [70,250]){const g=side(lens,p,b);sign(k,g,'BCA',207,8,'#ffffff',1.6);}
  sign(k,f,'MENARA BCA',19,3,'#fff3d6',.8);
}

function grandIndonesia(k,p){
  // West Mall boxes, the bridge over the street and the curved East Mall.
  const cream=0xe5dcc7,deck=0x8c8168;
  mass(k,p.path,0,14,{style:'grid',wall:0x8b8474,trim:cream,glass:0x55666a,floor:7,bay:9,roof:0xcfc8b6,parapet:0});
  mass(k,p.path,14,38,{style:'band',wall:deck,glass:0x34393a,floor:4,bay:8,roof:0xc4bda9,parapet:0});
  slab(k,grow(p.path,.8),37.4,39.6,cream,0xc9c2ae);
  for(const [x,z,w,d,h] of [[-1762,1556,40,90,56],[-1695,1557,84,92,61]]){
    const box=plot(p,x,z,w,d);
    mass(k,box,39.6,h,{style:'punched',wall:cream,glass:0x6f8488,floor:9,bay:9,roof:0xf0eee6});
    // Solar panels in long rows.
    const [a,b]=local(p,x,z),f=k.frame(a,b,-p.angle);
    if(k.detail)for(let i=0;i<9;i++)f(0x39444d,0,h+.75,(i-4)*d*.095,w*.8,.3,d*.06);
    else f(0x39444d,0,h+.7,0,w*.8,.3,d*.8);
    f(0xd8453a,0,h-6,d/2+.3,w*.5,1,.5);
  }
  const {grandIndo_bridge:bridge,grandIndo_res:res}=p.parts;
  mass(k,grow(bridge,-.4),16,44,{style:'curtain',glass:0x7fa3ad,trim:white,floor:5.6,bay:7,roof:0xf1efe8});
  const [hx,hz]=local(p,-1586,1539);helipad(k,hx,hz,44,8);
  k.shape(drum,0xcfd6d4,...((q)=>[q[0],30,q[1]])(local(p,-1752,1497)),22,60,22);
  // Glazed oval lobby and the gallery on Thamrin.
  const [ox,oz]=local(p,-1398,1629);
  k.shape(drum,0x7fb0b5,ox,22,oz,26,44,34);k.shape(dome,0xe9ece6,ox,44,oz,26,7,34);
  if(k.detail)for(let i=0;i<14;i++){const a=i*pi/7;k.box(0xeef0ea,ox+13.2*Math.cos(a),22,oz+17.2*Math.sin(a),.5,44,.5);}
  // Kempinski Private Residences.
  mass(k,res,0,200,{style:'curtain',glass:0x4f7f98,trim:0xc3cfd2,floor:4,bay:6,parapet:0});
  const mid=res.reduce((s,q)=>s.add(q.clone()),new THREE.Vector2()).divideScalar(res.length);
  const [ex,ez]=local(p,-1520,1500),spine=plot(p,-1520,1500,13,42);
  mass(k,spine,200,215,{style:'curtain',glass:0x4f7f98,trim:0xc3cfd2,floor:5,bay:5,roof:0xd8d8cf});
  k.frame(ex,ez,-p.angle)(white,7.3,108,0,1,215,40);
  if(k.detail)walls(res,(a,b,len,x,z,yaw)=>{if(len>18)for(let y=30;y<196;y+=8)k.frame(x,z,yaw)(0xc9a867,0,y,.5,len*.5,.6,1.4);});
  shrub(k,mid.x-8,200,mid.y,7);shrub(k,mid.x-14,200,mid.y+7,6);
  const w=k.frame(...local(p,-1695,1603),-p.angle);
  w(cream,0,50,.6,60,11,.8);
  const [gx,gz]=local(p,-1695,1604.6);wordmark(k,'GRAND INDONESIA',gx,50,gz,6,-p.angle,'#8c2f2a');
  const e=side(p.path.slice(),p,100);sign(k,e,'GRAND INDONESIA',33,3.4,'#8c2f2a',1);
}

function plazaIndonesia(k,p){
  // Mall podium with the V-shaped Grand Hyatt, The Plaza and Keraton on top.
  const {plazaIndo_hyatt:hyatt,plazaIndo_office:office}=p.parts,rose=0xd9b89c;
  mass(k,p.path,0,28,{style:'band',wall:0xdccbb2,glass:0x5b5650,floor:7,bay:8,roof:0xb7b3a2});
  slab(k,grow(hyatt,.8),28.6,34,rose,0x8ba07a);
  const wing=vec([[9,14],[84,14],[84,34],[62,36],[46,46],[35,62],[32,86],[9,86]]);
  mass(k,wing,34,96,{style:'punched',wall:rose,glass:0x4c4744,trim:0xe7cdb4,floor:3.5,bay:3.6,roof:0xb39a80,parapet:0});
  mass(k,grow(wing,.7),96,101,{style:'plain',wall:0xc49d80,roof:0x9ab08a,parapet:1});
  mass(k,vec([[9.6,14.6],[34,14.6],[30,34],[9.6,38]]),101,112,{style:'grid',wall:rose,trim:rose,glass:0x59504b,floor:5.5,bay:5,roof:0x86a582});
  // Sloping atrium roof in the elbow, facing the roundabout.
  const shed=vec([[36,86],[37,63],[47,48],[62,38],[83,36],[80,66],[62,84]]);
  skin(k,shed,34,[36,58,62,58,36,36,36],{glass:0x566a70,edge:0xe7d9c4,roof:0x5f747b});
  k.shape(drum,0xe2c9ac,60,19,92,30,3,10);
  // The Plaza: dark grid of stone and glass under a curved roof line.
  mass(k,office,28,196,{style:'curtain',glass:0x3e4a53,trim:0x9d958c,floor:4,bay:3.6,parapet:0});
  skin(k,office,196,office.map(q=>199+10*Math.cos((q.x-70)/40)),{glass:0x47545d,edge:0xb8b0a5});
  for(const x of [43,97])k.box(0xb3aa9f,x,100,-9,1.6,200,26);
  k.box(0x5d666b,70,207,-10,22,8,12);helipad(k,70,-10,211,7);
  // Keraton at The Plaza: tall slab with a pale open lattice on top.
  const tower=rect(-28,-72,38,44),upper=rect(-30,-74,30,34);
  mass(k,tower,28,182,{style:'curtain',glass:0x43555f,trim:0xc4c7c1,floor:4.2,bay:4,roof:0x90a08a});
  mass(k,upper,182,212,{style:'curtain',glass:0x43555f,trim:0xd3d5cf,floor:4.2,bay:4});
  screen(k,upper,212,226,0xe7e6df,3.5);
  for(const s of [-1,1])k.box(0xd9dad4,-28+s*19.4,105,-72,.9,154,12);
  if(k.detail){for(const [x,z] of [[-60,20],[-40,34],[-64,46],[-20,20]])shrub(k,x,28,z,6);k.box(0x58a7c4,-44,28.6,8,30,.5,16);}
  const south=side(p.path,p,185),east=side(p.path,p,90);
  sign(k,{...south,x:-40,z:74.6,yaw:south.yaw},'PLAZA INDONESIA',22,4.2,'#7a2f24',1);
  sign(k,east,'PLAZA INDONESIA',22,4,'#7a2f24',1);
  wordmark(k,'GRAND HYATT',41.4,92,55.4,4.4,pi/4+.1,'#fff3d6');
  wordmark(k,'THE PLAZA',70,190,12.2,4.6,0,'#fff3d6');
}

function pullman(k,p){
  // Low glazed lobby on Thamrin, the white eleven-storey slab above it.
  const front=side(p.path,p,270);
  mass(k,p.path,0,10,{style:'curtain',wall:white,glass:0x8a7650,trim:0xe9e4d8,floor:5,bay:5,roof:0xb0a58f});
  slab(k,grow(p.path,1),9.6,11,white,0xb6ab95);
  const main=rect(4,18,72,17),wing=rect(8,-14,56,20);
  mass(k,main,11,46,{style:'punched',wall:white,glass:0x4d5f69,trim:0xdfe0da,floor:3.6,bay:3.6,roof:0xc6c3b8,parapet:1.4});
  mass(k,wing,11,34,{style:'band',wall:0xebe7dc,glass:0x5b6d76,floor:3.8,roof:0xb9a88b});
  mass(k,rect(4,18,40,10),46,51,{style:'band',wall:white,glass:0x59666c,floor:5,roof:0xaeb0ac});
  if(k.detail)for(let i=0;i<=20;i++)k.box(white,4+(i/20-.5)*71.4,28.5,26.8,.5,35,.7);
  k.box(0x3b4a52,4,8.2,front.z+4,34,1,8);
  wordmark(k,'PULLMAN',4,48.6,23.4,3.2,0,'#3a4a52');wordmark(k,'pullman',4,8.4,front.z+8.3,1.8,0,'#ffffff');
  trees(k,front,8,9,7,8);
}

function thamrinNine(k,p){
  // Autograph Tower (383 m, needle at the south-west corner) and Luminary Tower
  // on one tall podium.
  const glass=0x7e9bad,trim=0xc2d0d6,pale=0xb7cad3,two=p.parts.thamrinNine_two;
  const pod=vec([[25.4,25],[90,25.6],[104,6],[104,-25.6],[25.4,-25]]);
  mass(k,pod,0,16,{style:'fins',glass:0x59666a,trim:0x9aa5a4,floor:8,bay:4,parapet:0,roof:0x9aa3a0});
  mass(k,grow(pod,.8),16,52,{style:'curtain',glass:0x6d8797,trim:0xb9c4c6,floor:5,bay:4,roof:0x7f9a74});
  const [sx,sz]=[66,26];k.frame(sx,sz,0)(0xd7dcd8,0,36,.6,18,8,1.2);
  const main=rect(-8.4,0,33,50),step=rect(16.8,1,16.6,44),base=grow(p.path,.2);
  mass(k,base,0,22,{style:'grid',wall:0xbfae92,trim:0xcdbb9c,glass:0x4a5960,floor:11,bay:8,parapet:0});
  mass(k,main,22,334,{style:'curtain',glass,trim,floor:k.detail?5.2:4,bay:5.5,parapet:0,roof:0x8a9486});
  mass(k,step,22,268,{style:'curtain',glass:0x86a4b5,trim,floor:k.detail?5.2:4,bay:5.5,parapet:0,roof:0x4fa3bf});
  screen(k,main,334,342,0xb99b6b,5);screen(k,step,268,273,0xe6eae8,5);
  // Bright glass edge fins, the cantilevered sky deck and the needle.
  for(const [x,z,h] of [[-24.9,25.4,342],[8.1,25.4,342],[25.4,23.2,273],[25.4,-21.2,273]])k.box(0xe9eff0,x,h/2+8,z,1.1,h-16,1.1);
  mass(k,rect(-28,13,14,25),256,276,{style:'curtain',glass:0x9d8a6c,trim:0xd9c7a2,floor:6.6,bay:5,roof:0xbfae8e});
  k.box(0xc7a96f,-19.8,349,-20,7,30,7);
  if(k.detail)for(let y=338;y<363;y+=5)k.box(0x7d6a48,-19.8,y,-20,7.5,.6,7.5);
  k.box(0xd9c49a,-19.8,367,-20,3.6,10,3.6);k.shape(cone,0xe7dcc0,-19.8,377.4,-20,2,11,2);
  k.light(0xff4539,-19.8,382.4,-20,.8,.8,.8);
  // Luminary: shifted glass volumes, Parkroyal low on the front.
  slab(k,grow(two,.2),0,18,0xbfae92);
  mass(k,rect(77,12,40,26),60,272,{style:'curtain',glass:pale,trim:0xe4ebec,floor:5.2,bay:5.5,roof:0x8c978c});
  mass(k,rect(86,-10,50,31),52,298,{style:'curtain',glass:0x84a0b0,trim,floor:5.2,bay:5.5,roof:0x99a29d});
  mass(k,rect(70,17,24,21),66,205,{style:'curtain',glass:0xaec4cf,trim:0xeaf0f0,floor:5.2,bay:5.5});
  k.box(0x39464d,86,241,6.2,49,3,1);helipad(k,86,-10,298,8);
  for(const x of [62,78,94])k.box(0x8b9596,x,56,14,2.4,9,2.4);
  wordmark(k,'PARKROYAL',77,214,25.6,4,0,'#fff6e0');wordmark(k,'AUTOGRAPH TOWER',-8,14,26.4,2.6,0,'#fff3d6');
  wordmark(k,'agora',66,36,27.4,6,0,'#2d3a3c');
}

function uobPlaza(k,p){
  // Teal glass boxes that slip in and out behind a dark spine.
  const teal=0x2f7686,trim=0x79b0ba,low=p.parts.uobPlaza_low,{w}=p;
  mass(k,low,0,64,{style:'curtain',glass:0x35606a,trim:0x6f959b,floor:4,bay:4});
  mass(k,grow(p.path,-1.2),0,186,{style:'curtain',glass:0x27454f,trim:0x3c5a63,floor:4,bay:4,parapet:0});
  const cuts=[8,26,44,66,86,104,122,144,166,184];
  for(let i=1;i<cuts.length;i++)for(const s of [-1,1]){
    const y0=cuts[i-1]+(s>0?0:5),y1=Math.min(184,cuts[i]+(s>0?-1.6:3.4)),out=(i+(s>0?0:1))%3*1.1;
    mass(k,rect(s*w*.255,0,w*.47+out,25+out*1.6),y0,y1,{style:'curtain',glass:i%2?teal:0x3b8494,trim,floor:4.4,bay:4.4,roof:0x58707a,parapet:0});
  }
  mass(k,grow(p.path,-1.6),186,194,{style:'plain',wall:0x1f2f38,roof:0x49565c,parapet:.6});
  for(const s of [-1,1])wordmark(k,'UOB',s*22,190,s*(p.d/2-1),6,s>0?0:pi,'#ffffff');
  k.frame(0,p.d/2,0)(0x2c3a42,0,6,3,30,.8,7);
}

const astraRound=[[-18,-29.5],[-24,-28],[-32,-24],[-38,-18],[-42,-10],[-43,-2],[-42,6],[-38,14],[-32,20],[-24,24],[17,30],[23,29],[31,25],[37,19],[41,11],[42,3],[41,-6],[37,-13],[31,-19],[23,-23]];
function astra(k,p){
  // Rounded blue tower wrapped in fine horizontal fins, one shoulder lower.
  const path=vec(astraRound.map(([x,z])=>local(p,-1526+x,2864+z))),[cx,cz]=local(p,-1526,2864),blue=0x2d5f8e;
  const top=path.map(q=>new THREE.Vector2(cx+4+(q.x-cx-4)*.76,cz+(q.y-cz)*.84));
  mass(k,p.path,0,17,{style:'curtain',wall:0xd9d7cf,glass:0x4b6c80,trim:0xe3e1da,floor:8,bay:6,roof:0x9cad8c});
  slab(k,grow(path,1.6),17,20.5,0xe7e8e4);
  mass(k,path,20.5,222,{style:'plain',wall:blue,roof:0x7d8a90,parapet:0});glaze(k,path,20.5,222,blue,4.4);
  mass(k,top,222,257,{style:'plain',wall:0x386f9e,roof:0x8b979b,parapet:0});glaze(k,top,222,257,0x4a80ad,4.4);
  const step=k.detail?4.4:17.6;
  for(let y=24;y<222;y+=step)slab(k,grow(path,.7),y,y+.6,0xa9c0cd);
  for(let y=226;y<256;y+=step)slab(k,grow(top,.6),y,y+.6,0xb5cad5);
  slab(k,grow(path,.9),221.6,223,0xc4d2d8);slab(k,grow(top,.9),257,258.6,0xd4dfe2);
  helipad(k,cx+4,cz,258.6,10);
  for(const b of [80,350]){sign(k,side(top,p,b),'ASTRA',249,8,'#ffffff',3);}
  sign(k,side(p.path,p,90),'MENARA ASTRA',12,2.6,'#ffffff',1);
}

function sahid(k,p){
  // Blue glass prism split by bronze strips, crowned by two offset wedges.
  const glass=0x3d74a3,trim=0x9dbcd0,bronze=0xb39766;
  const path=vec([[-29.5,-22],[-25,-26.2],[25,-26.2],[29.5,-22],[29.5,22],[25,26.2],[-25,26.2],[-29.5,22]]);
  mass(k,p.path,0,15,{style:'plain',wall:0x4a5a62,roof:0x9aa39c,parapet:.6});
  blades(k,p.path,0,15.5,0x2e3a40,3,1.4,.6);
  mass(k,path,15,236,{style:'curtain',glass,trim,floor:4.4,bay:4.4,parapet:0});
  for(const [x0,x1,a,b] of [[-29.5,3,240,257],[3,29.5,250,240]]){
    const q=vec([[x0,25.6],[x1,25.6],[x1,-25.6],[x0,-25.6]]).map(v=>new THREE.Vector2(Math.max(-28.6,Math.min(28.6,v.x)),v.y));
    skin(k,q,236,q.map(v=>v.x===q[0].x?a:b),{glass:0x5588b3,edge:0xdce7ec,floor:4.4});
  }
  for(const s of [-1,1]){
    k.box(bronze,3,126,s*26.6,3.2,228,1.2);k.box(bronze,-14,118,s*26.5,.9,204,1);
    k.box(bronze,s*29.9,122,0,1.2,218,3.2);
    k.box(0x2f5674,18,126,s*26.4,1.2,226,.8);
  }
  const f=side(path,p,170);sign(k,{...f,x:-14,z:26.2,yaw:0},'SAHID',231,6.5,'#ffffff',1);
  wordmark(k,'SAHID',-14,231,-27.2,6.5,pi,'#ffffff');
}

function mandarin(k,p){
  // Slim tower with a faceted plan between pale stone corners.
  const pts=[[9,-23],[-20,-4],[-20,6],[11,24],[20,18],[19,-18]],path=vec(pts.map(([x,z])=>local(p,-1268+x,1657+z)));
  const cream=0xe6dcc8,glass=0x5a6d75;
  mass(k,p.path,0,14,{style:'grid',wall:cream,trim:cream,glass:0x5a5f58,floor:7,bay:6,roof:0xb9b29c});
  mass(k,path,14,102,{style:'punched',wall:cream,glass:0x55666d,trim:0xd6cab2,floor:3.5,bay:3.4,parapet:0});
  walls(path,(a,b,len,x,z,yaw)=>{
    if(len<20)return;
    const f=k.frame(x,z,yaw);
    f(glass,0,58,.25,len*.44,87,.6);
    if(k.detail)for(let y=17;y<101;y+=3.5)f(0xcfd3cd,0,y,.62,len*.44,.35,.3);
  });
  slab(k,grow(path,1.2),102,104.5,0xf1eadb,0xa7a697);
  mass(k,grow(path,-3),104.5,113,{style:'grid',wall:cream,trim:cream,glass:0x76858a,floor:8.5,bay:4,roof:0x9fa199,parapet:.8});
  const f=side(path,p,330),g=side(path,p,210);
  sign(k,f,'MANDARIN ORIENTAL',98.5,2.9,'#7a5a28',.9);sign(k,g,'MANDARIN ORIENTAL',98.5,2.9,'#7a5a28',.9);
  sign(k,side(p.path,p,300),'MANDARIN ORIENTAL',10.8,2,'#7a5a28',1);
}

function mori(k,p){
  // Pale glass tower with rounded ends, a white framed lower layer towards
  // Sudirman, a round annex and a glowing slanted crown.
  const low=p.parts.moriTower_low,glass=0x7ea9b8,trim=0xd4e4e8,path=soft(rect(-1,-1,80,35),8,2);
  mass(k,low,0,25,{style:'fins',wall:white,glass:0x6d8791,trim:0xe3e6e2,floor:8,bay:5,roof:0x8fa880});
  mass(k,path,25,238,{style:'curtain',glass,trim,floor:4.6,bay:9,parapet:0});
  for(const y of [92,166])slab(k,grow(path,.3),y,y+3.4,0x4d6f7d);
  mass(k,rect(0,17.8,76,5.6),25,132,{style:'curtain',glass:0x8fb4c0,trim:0xe8f0f0,floor:4.6,bay:4.6,roof:0xe3e7e4});
  for(const x of [-38.4,38.4])k.box(white,x,78,18.2,1.4,108,6.4);
  k.box(white,0,132.6,18.2,78,1.4,6.4);
  const cap=grow(path,-.6);
  skin(k,cap,238,cap.map(q=>262-(q.x+40)*.13+(q.y>0?0:-2)),{glass:0xcfe2e6,edge:0xffffff,roof:0xaebfc3});
  walls(cap,(a,b,len,x,z,yaw)=>{if(len>12)k.frame(x,z,yaw,true)(0xfff0cf,0,240,.35,len,1,.4);});
  const wing=soft(rect(59,2,38,34),14,4);
  mass(k,wing,25,66,{style:'curtain',glass:0x86acb8,trim,floor:4.6,bay:9,roof:0xdfe4e2});
  slab(k,grow(wing,.7),66,68,white,0xc7d0d0);
  k.box(white,-10,8,25.6,30,1,7);wordmark(k,'JAKARTA MORI TOWER',-10,10.2,29.3,2.3,0,'#ffffff');
}

function thamrin(k,p){
  // Brown-grey tower with cut corners and square windows over a banded podium.
  const wall=0xa99c8b,trim=0xbdb1a0,park=p.parts.thamrinTower_park;
  mass(k,park,0,27,{style:'band',wall:0xb5a996,glass:0x3b3f3f,floor:3.6,roof:0x9b9a90});
  mass(k,rect(0,0,42,42),0,18,{style:'band',wall:0xc2b5a0,glass:0x4c4a46,floor:4.5,roof:0xa6a093});
  const path=vec([[-20,-10],[-12,-19.6],[12,-19.6],[20,-10],[20,12],[12,19.6],[-12,19.6],[-20,12]]);
  mass(k,path,18,84,{style:'punched',wall,glass:0x3a444a,trim,floor:3.6,bay:3.4,parapet:0});
  blades(k,path,18,85,trim,3.4,.8,.7);
  mass(k,grow(path,.7),84,88,{style:'plain',wall:trim,roof:0x8f8b83,parapet:.5});
  mass(k,grow(path,-4.5),88,94,{style:'plain',wall,roof:0x8a867e,parapet:.6});
  const f=side(path,p,90);sign(k,f,'MENARA THAMRIN',86,2.4,'#fff3d6',1);
  k.frame(0,-22,pi)(0xd6cbb8,0,6,3,22,1,7);
}

function intiland(k,p){
  // Paul Rudolph's white tower: jagged eaves and planters turn from floor to
  // floor in front of a plain gabled shaft.
  const ring=p.parts.intiland_tower,c=ring.reduce((s,q)=>s.add(q.clone()),new THREE.Vector2()).divideScalar(ring.length),paint=0xeeebe2;
  mass(k,p.path,0,9,{style:'band',wall:paint,glass:0x4c5350,floor:4.5,roof:0xa9b295});
  mass(k,grow(p.path,-5),9,18,{style:'band',wall:paint,glass:0x4c5350,floor:4.5,roof:0xb8b8a9});
  const arm=(n,r,turn)=>Array.from({length:n},(_,i)=>{const a=turn+i*2*pi/n;return new THREE.Vector2(c.x+r[i%r.length]*Math.cos(a),c.y+r[i%r.length]*Math.sin(a));});
  const core=arm(8,[21.8,21.2],0);
  // One storey of glass between each pair of eaves, so the rooms light up.
  mass(k,core,0,13,{style:'band',wall:0xd9d5ca,glass:0x46504e,parapet:0});
  mass(k,core,13,92,{style:'curtain',trim:0xd9d5ca,glass:0x46504e,floor:79/22,roof:0xb9b8ae});
  const tiers=k.detail?22:11;
  for(let i=0;i<tiers;i++){
    const y=13+i*79/tiers,star=arm(16,i%2?[26.5,21,24,20]:[22.5,24.5,21,26],i%2?pi/8:0);
    slab(k,star,y,y+1.1,paint,0xf5f3ec);
    if(k.detail)for(let j=0;j<16;j+=2){
      const a=star[j];
      k.beam(paint,[a.x,y+1.3,a.y],[c.x+(a.x-c.x)*.78,y+3.1,c.y+(a.y-c.y)*.78],.55);
      if((i+j)%5===0)shrub(k,c.x+(a.x-c.x)*.9,y+1,c.y+(a.y-c.y)*.9,2.4);
    }
  }
  for(let i=0;i<8;i++){const a=i*pi/4+pi/8;k.box(paint,c.x+21*Math.cos(a),52,c.y+21*Math.sin(a),1.6,86,1.6);}
  slab(k,arm(8,[21,20],pi/8),92,95,paint);k.shape(drum,0xd7d6cd,c.x,97,c.y,18,5,18);
  // Service shaft with the pitched top and the name.
  const yaw=pi/4+pi/2,x=c.x+24*Math.cos(pi/4),z=c.y-24*Math.sin(pi/4),f=k.frame(x,z,yaw-pi/2+pi/2);
  const g=k.frame(x,z,yaw);
  g(paint,0,50,0,22,100,9);
  k.shape(gable,paint,x,100,z,22,13,9,yaw);
  if(k.detail)for(let y=14;y<96;y+=7.4)f(0x55605f,-7,y,4.6,1.6,2,.3);
  for(const s of [0,pi]){const h=yaw+s;wordmark(k,'intiland',x+4.9*Math.sin(h),95,z+4.9*Math.cos(h),4,h,'#c2542a');}
}

function wtcThree(k,p){
  // Slender blue glass slab, raked roof and one dark refuge band.
  const glass=0x4f82b4,trim=0xbcd2e2,path=grow(p.path,-.4);
  mass(k,p.path,0,14,{style:'grid',wall:0xd9dbd6,trim:0xe3e4df,glass:0x4a6474,floor:7,bay:7});
  mass(k,path,14,192,{style:'curtain',glass,trim,floor:4.2,bay:3.6,parapet:0});
  slab(k,grow(path,.3),106,112,0x2c4152);blades(k,path,106,112,0x7f97a7,4,.9,.4);
  skin(k,path,192,path.map(q=>q.x>0?209:197),{glass:0x6d9ac4,edge:0xe6eef2,floor:4.2});
  for(const x of [-30.2,30.2])for(const z of [-18.9,18.9])k.box(0xdfe8ec,x,98+(x>0?6:0),z,1,x>0?208:196,1);
  for(const s of [-1,1])wordmark(k,'WTC 3',s*14,194,s*19.6,7,s>0?0:pi,'#ffffff');
}
function wtcOne(k,p){
  // White concrete grid with tall arches under the parapet.
  const path=grow(p.path,-1.5);
  mass(k,p.path,0,10,{style:'grid',wall:0xa8553f,trim:0xb8664d,glass:0x434a4c,floor:10,bay:8,roof:0xb3aea2});
  mass(k,path,10,68,{style:'grid',wall:white,trim:white,glass:0x3f4b52,floor:3.8,bay:5.2,roof:0xc3c2b9,parapet:0});
  mass(k,grow(path,.7),66,76,{style:'plain',wall:white,roof:0xb9b8ae,parapet:1});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    for(const u of len>50?[-15,15]:[0]){
      f(0x37434a,u,39,.65,12,54,.9);
      const [m,n]=at({x,z,yaw},u,.2);k.shape(disc,0x37434a,m,66,n,12,12,1.9,yaw);
      if(k.detail){for(let y=14;y<66;y+=3.8)f(white,u,y,1.05,12,1.2,.8);for(const e of [-3,3])f(white,u+e,40,1.05,.6,56,.8);}
    }
  });
  for(const b of [220,310]){const f=side(path,p,b);sign(k,f,'HSBC',71.5,4.2,'#c2182b',1.6,-f.len*.25);sign(k,f,'WORLD TRADE CENTRE',74.2,1.6,'#394348',1.6,f.len*.22);}
  plant(k,0,0,77,20,14,0xd4d2c8);
}

function sampoerna(k,p){
  // Two brown towers with quarter-round fronts around the domed hall.
  const wall=0xb59a7a,trim=0xc7ae8d,{sampoerna_north:north,sampoerna_hall:hall,sampoerna_link:link}=p.parts;
  mass(k,hall,0,12,{style:'grid',wall:0xc6b08f,trim:0xd2bd9c,glass:0x565047,floor:6,bay:6,roof:0xb6a88d});
  mass(k,link,0,9,{style:'grid',wall:0xc6b08f,trim:0xd2bd9c,glass:0x565047,floor:9,bay:7,roof:0xa9a48f});
  for(const path of [p.path,north]){
    mass(k,grow(path,.6),0,14,{style:'grid',wall:0xa98b68,trim:0xb99c78,glass:0x4b4a45,floor:7,bay:6,parapet:0});
    mass(k,path,14,132,{style:'punched',wall,glass:0x52616a,trim,floor:3.9,bay:3.3,parapet:0});
    // Glazed curved front.
    walls(path,(a,b,len,x,z,yaw)=>{
      if(len<4||len>17)return;
      const f=k.frame(x,z,yaw);f(0x5d7480,0,72,.25,len*.96,112,.5);
      if(k.detail)for(let y=16;y<130;y+=3.9)f(trim,0,y,.6,len,.9,.5);
    });
    slab(k,grow(path,1),132,134.5,0xd3bd9b);
    mass(k,path,134.5,150,{style:'fins',glass:0x3d4447,trim:0xa78a68,floor:15.5,bay:4,parapet:0});
    slab(k,grow(path,1.4),150,154,0xc9b08c,0x8f8878);
    const c=path.reduce((s,q)=>s.add(q.clone()),new THREE.Vector2()).divideScalar(path.length);
    mass(k,rect(c.x,c.y,18,18),154,158,{style:'plain',wall:0x7c7262,roof:0x6e675b,parapet:0});
    for(const b of [350,260]){const f=side(path,p,b),[x,z]=at(f,0,1.3);k.shape(disc,0xe7d9b8,x,142,z,9,9,1.2,f.yaw);k.shape(disc,0x6b4c33,x,142,z,6.6,6.6,1.7,f.yaw);}
  }
  const [x,z]=local(p,-1874.7,3950);
  k.shape(drum,0xd2bd9c,x,14,z,22,10,22);k.shape(dome,0x6d93a0,x,19,z,21,11,21);k.shape(ball,0xe0c98f,x,30.4,z,2,2,2);
  if(k.detail)for(let i=0;i<8;i++){const a=i*pi/8;k.shape(rib,0xd9c7a4,x,19,z,21.5,22.6,21.5,a);}
  sign(k,side(p.path,p,230),'SAMPOERNA STRATEGIC SQUARE',11.4,2,'#fff0cf',1.4);
}

function semanggi(k,p){
  // Lippo Mall Nusantara wraps the white dome of Balai Sarbini; the green
  // veterans' tower stands at the road.
  const teal=0x4f968f,panel=0xd9d6c8,[dx,dz]=local(p,-2297,4240);
  const arc=vec([[-72,56],[72,63],[71,-64],[45,-64],[56,10],[40,26],[-8,18],[-30,2],[-70,20]]);
  mass(k,p.path,0,9,{style:'curtain',glass:0x5a6d6b,trim:0xcfcabb,floor:9,bay:7,roof:0xb7b2a3});
  mass(k,arc,9,31,{style:'curtain',glass:teal,trim:0xb7d2ca,floor:5.5,bay:6,roof:0xc9c5b8});
  slab(k,rect(34,48,70,20),31.8,35,white,0xf1f0ea);
  k.shape(drum,panel,dx,10,dz,60,20,60);
  k.shape(drum,0x3e5a5c,dx,20.6,dz,57,3,57);k.shape(dome,white,dx,21.8,dz,56,13,56);
  const n=k.detail?16:8;
  for(let i=0;i<n;i++){const a=i*pi/n;k.shape(rib,0xd8d8d0,dx,21.8,dz,56.6,26.6,56.6,a);}
  const tower=rect(-42,37,46,32);
  mass(k,tower,31,72,{style:'curtain',glass:0x3f9382,trim:0x93c6b8,floor:3.8,bay:4,roof:0x7a7465,parapet:1.4});
  for(const s of [-1,1])k.box(panel,-42+s*23.4,40,37,1,66,12);
  plant(k,-42,37,72,16,10,0x8a8170);
  k.box(white,10,12,65,46,1.2,10);
  for(let i=-2;i<=2;i++)k.beam(white,[10+i*10,0,69],[10+i*8,12,66],.6);
  wordmark(k,'LIPPO MALL NUSANTARA',10,23,61.6,4,0,'#ffffff');wordmark(k,'GRHA VETERAN RI',-42,66,53.6,3,0,'#ffffff');
}

function pacificPlace(k,p){
  // Mall with roof gardens, two slender apartment slabs at the south end and
  // the round-faced Ritz-Carlton tower at the north end.
  const cream=0xe2d8c4,glass=0x86a6b8,trim=0xdbe5e8,ritz=p.parts.pacificPlace_ritz;
  mass(k,p.path,0,32,{style:'grid',wall:cream,trim:cream,glass:0x6f8893,floor:8,bay:9,roof:0x9fb088});
  mass(k,ritz,0,33.4,{style:'grid',wall:cream,trim:0xebe2d0,glass:0x6d8794,floor:8,bay:7,roof:0xa9b295});
  for(const [x,z] of [[-55,-16],[-24,34]]){
    const path=rect(x,z,23,42);
    mass(k,path,32,148,{style:'curtain',glass:0x6c8c9d,trim:0xe6e7e1,floor:3.8,bay:5,parapet:0});
    for(const s of [-1,1])k.box(0xeeece4,x+s*8,90,z,1.2,118,43);
    slab(k,grow(path,.8),148,150,0xeeece4,0xb2b8af);helipad(k,x,z,150,7);
  }
  const face=vec([[66,-45],[90,-43],[104,-36],[113,-25],[118,-9],[118,9],[113,25],[104,36],[90,43],[66,45]]);
  mass(k,face,33.4,150,{style:'curtain',glass,trim,floor:3.9,bay:6,roof:0x9aa3a0});
  // Pale floor bands on the outer bays, clear glass in the middle.
  const slats=k.detail?7.8:20;
  for(let y=96;y<150;y+=slats)walls(face,(a,b,len,x,z,yaw)=>{if(Math.abs(z)>24&&x>70)k.frame(x,z,yaw)(0xeceee8,0,y,.4,len,1.5,1);});
  const mid=vec([[72,-27],[111.5,-27],[118.6,-9.4],[118.6,9.4],[111.5,27],[72,27]]);
  mass(k,mid,34,164,{style:'curtain',glass:0x9dbccb,trim,floor:3.9,bay:6,parapet:0});
  skin(k,grow(mid,.6),164,grow(mid,.6).map(q=>166+7*Math.cos(q.y/19)),{glass:0xd3d8d3,edge:white,roof:0xaeb4ae});
  const f=k.frame(118.8,0,pi/2);
  if(k.detail)for(let y=122;y<150;y+=4)f(0x54666f,0,y,.5,9,1.6,1.2);
  // Limestone portal over the hotel door.
  f(0xe5d8be,0,26,1.4,27,24,3);f(0x7f98a3,0,23,2.6,14,16,1);f(0xe5d8be,0,4.4,5,30,1.2,9);
  wordmark(k,'THE RITZ-CARLTON',121.9,34.6,0,2.5,pi/2,'#6b5326');
  for(const s of [-1,1])wordmark(k,'PACIFIC PLACE',-30,25,s*(s>0?56.9:56.6),4,s>0?0:pi,'#4a3a7a');
  if(k.detail){
    k.box(0x3fb3bf,-45,33.1,30,22,.5,15);k.box(0x3f8fb0,34,33.1,-34,24,.5,8);
    for(const [x,z] of [[0,-20],[8,0],[0,18],[24,-10],[24,12],[-6,-42],[14,34]])shrub(k,x,32,z,6);
    k.shape(drum,0xe4d3b2,30,33,0,18,1.2,18);
  }
}

function idx(k,p){
  // Twin stock exchange towers: blue glass bays between beige piers that
  // climb in steps to the middle of each broad front.
  const beige=0xcab694,glass=0x2e4d6b;
  mass(k,p.path,0,16,{style:'punched',wall:0xb2b4ad,glass:0x4a5b66,trim:0xc6c7c0,floor:5.3,bay:6,roof:0xa3a59b});
  for(const [cx,cz] of [[-20,-44],[33,40]]){
    const plan=(s,d=0)=>vec([[-39*s,16],[-36*s,11],[-20*s,-16+d],[20*s,-16+d],[36*s,11],[39*s,16]].map(([x,z])=>[cx+x,cz+z]));
    mass(k,plan(1),0,112,{style:'curtain',glass,trim:0x55708a,floor:4,bay:5,parapet:0});
    mass(k,plan(.78,2),112,124,{style:'curtain',glass,trim:0x55708a,floor:4,bay:5,parapet:0});
    mass(k,plan(.52,4),124,135,{style:'curtain',glass:0x3b5f80,trim:0x7c93a6,floor:4,bay:5,roof:0xe7e5dc,parapet:0});
    walls(plan(1),(a,b,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw),n=len>60?8:len>25?4:1;
      for(let i=0;i<=n;i++){
        const u=(i/n-.5)*len,h=len>60?[108,112,118,126,138,126,118,112,108][i]:len>25?[114,122,128,122,114][i]:112;
        f(beige,u,h/2,.3,1.7,h,1.7);
        if(k.detail)f(0xe2d3b4,u,h+1,.3,2.2,2,2.2);
      }
      if(k.detail&&len>25)for(let y=20;y<112;y+=4)f(0xb9a888,0,y,.12,len,.5,.4);
    });
    k.box(0xe8e6de,cx,137.6,cz+3,18,5,12);
  }
  const f=side(p.path,p,30),[x,z]=at(f,6,1.2);
  k.shape(disc,0xb3262e,x,11,z,8,8,1.2,f.yaw);sign(k,f,'IDX',5,3.4,'#25333c',.9,6);
  sign(k,side(p.path,p,120),'INDONESIA STOCK EXCHANGE',12.4,2.6,'#25333c',1);
}

function arthaGraha(k,p){
  // Grey stone tower, brown base and rounded gables below a stepped roof.
  const wall=0xbdb1a8,trim=0xd0c6bd,brown=0x6e4038;
  mass(k,p.path,0,20,{style:'grid',wall:brown,trim:0x7f4c42,glass:0x2f3438,floor:6.6,bay:6});
  const steps=[[0,0,20,88],[4.5,3.5,88,100],[9,7,100,110]];
  for(const [a,b,y0,y1] of steps)mass(k,rect(0,0,52-a*2,42-b*2),y0,y1,{style:'punched',wall,glass:0x3d474c,trim,floor:3.6,bay:3.4,roof:0x9b9288});
  for(const [x,z,yaw,w] of [[0,21,0,24],[0,-21,pi,24],[26,0,pi/2,20],[-26,0,-pi/2,20]]){
    const f=k.frame(x,z,yaw);
    f(wall,0,60,.6,w,82,1.6);
    for(let i=0;i<=6;i++)f(i%2?0x4a5257:trim,(i/6-.5)*w*.9,58,1.5,w*.09,76,.7);
    const s=Math.sin(yaw),c=Math.cos(yaw);k.shape(disc,trim,x+s*.6,100.8,z+c*.6,w,16,2.2,yaw);k.shape(disc,0x7f6b5e,x+s*1.2,100.8,z+c*1.2,w*.76,11,2.2,yaw);
    wordmark(k,'AG',x+s*2.6,102.4,z+c*2.6,4.6,yaw,'#e0b04a');
  }
  k.shape(drum,0x8c8f8d,0,112,0,22,5,22);k.shape(dome,0x9fa8a6,0,114.4,0,20,6.5,20);
  k.box(brown,0,8,24,22,2,7);wordmark(k,'ARTHA GRAHA',0,17,22.6,2.4,0,'#e6c46a');
}

function equity(k,p){
  // Notched glass shaft with white diagonal lacing up the middle of each side.
  const glass=0x7894a6,trim=0xc3ced2;
  mass(k,p.parts.equityTower_low,0,17,{style:'grid',wall:0xc9c4b6,trim:0xd6d1c4,glass:0x55676f,floor:8.5,bay:7,roof:0x9aa58c});
  mass(k,p.path,17,186,{style:'curtain',glass,trim,floor:4,bay:3.4,parapet:0});
  const inner=grow(p.path,-4),tip=grow(p.path,-8);
  mass(k,inner,186,204,{style:'curtain',glass,trim,floor:4,bay:4,parapet:0});
  mass(k,tip,204,214,{style:'curtain',glass:0x91aab8,trim:0xdde4e5,floor:5,bay:4});
  screen(k,tip,214,220,0xdfe5e5,5);
  for(const [x,z,yaw] of [[0,25,0],[0,-25,pi],[25,0,pi/2],[-25,0,-pi/2]]){
    const f=k.frame(x,z,yaw),s=Math.sin(yaw),c=Math.cos(yaw),q=(u,y)=>[x+c*u+s*1.1,y,z-s*u+c*1.1];
    f(0x3f5868,0,103,.3,15,172,.5);
    const step=k.detail?14.2:43;
    for(let y=17;y+step<190;y+=step)for(const e of [-1,1]){
      k.beam(white,q(-7*e,y),q(7*e,y+step),.42);
    }
    for(const e of [-7.6,7.6])f(0xe3e6e3,e,104,.7,.8,174,1.2);
  }
  helipad(k,0,0,214,7);wordmark(k,'EQUITY TOWER',0,196,25.2,4,0,'#ffffff');
}

// District 8: blue-grey shafts whose corners step back into a finned crown.
function districtTower(k,path,h,{base=18,steps=[[0,.86],[3,.93],[6,.97]]}={}){
  const glass=0x5e7d9b,trim=0x9db3c4;
  mass(k,grow(path,.8),0,base,{style:'fins',glass:0x2f3940,trim:0x8d8371,floor:base/2,bay:4});
  let y=base;
  steps.forEach(([by,t],i)=>{
    const top=h*t,ring=grow(path,-by);
    mass(k,ring,y,top,{style:'curtain',glass:i?0x7694b0:glass,trim,floor:4.2,bay:4.2,parapet:0});
    blades(k,ring,top-(i?6:9),top+5,0xd5dfe6,4,1,.5);
    y=top;
  });
  const last=grow(path,-steps.at(-1)[0]-3);
  mass(k,last,y,h-4,{style:'curtain',glass:0x9fb7ca,trim:0xe3eaee,floor:4,bay:4});screen(k,last,h-4,h,0xe3eaee,3);
  for(const t of [.36,.62])slab(k,grow(path,.35),h*t,h*t+4,0x35495c);
}
function treasury(k,p){
  districtTower(k,p.path,280);
  districtTower(k,p.parts.treasury_two,205,{steps:[[0,.84],[3.5,.92],[7,.97]]});
  for(const s of [-1,1])wordmark(k,'TREASURY TOWER',0,233,s*19.4,4,s>0?0:pi,'#ffffff');
  wordmark(k,'TREASURY TOWER',0,14,20.4,2.4,0,'#fff0cf');
}
function langham(k,p){
  // Dark glass with pale balcony ladders and an open crown.
  const glass=0x37464f,trim=0x74848c,h=222;
  mass(k,grow(p.path,.4),0,30,{style:'fins',glass:0x39423f,trim:0xa8977b,floor:10,bay:4,roof:0x7c8f74});
  k.box(0xd9c9a4,0,16,p.d/2+.8,20,22,1.4);
  const path=grow(p.path,-1.5);
  mass(k,path,30,196,{style:'curtain',glass,trim,floor:3.9,bay:4,parapet:0});
  for(const s of [-1,1])for(const u of [-20,20]){
    k.box(0x59676f,u,113,s*(p.d/2-.9),8,166,1);
    for(let y=33;y<194;y+=k.detail?3.9:15.6)k.box(0xc5ccce,u,y,s*(p.d/2-.5),8.4,.8,1.8);
  }
  slab(k,grow(path,.3),110,115,0x232d33);
  const cap=grow(path,-4);
  mass(k,cap,196,208,{style:'curtain',glass:0x4d606b,trim:0xaab6bb,floor:4,bay:4,parapet:0});
  screen(k,cap,208,h,0xd9dddc,3);k.box(0x67747b,0,212,0,24,8,14);
  wordmark(k,'THE LANGHAM',0,25,p.d/2+1.7,2.6,0,'#6b4f28');wordmark(k,'THE LANGHAM',0,203,17,3.6,0,'#ffffff');
}
function sequis(k,p){
  // Two offset slabs with an uneven rhythm of silver fins.
  const glass=0x748995,fin=0xc9d0d1,a=vec([[-33.6,-7],[-3,-7],[-3,14.2],[-33.6,14.2]]),b=vec([[-5.4,-22.4],[33.6,-22.4],[33.6,-1],[24.8,-1],[24.8,22.4],[1.2,22.4],[1.2,-7],[-5.4,-7]]);
  for(const [path,h] of [[a,196],[b,206]]){
    mass(k,path,0,h,{style:'curtain',glass,trim:0xa9b7bd,floor:4.1,bay:4,parapet:0});
    walls(path,(q,r,len,x,z,yaw)=>{
      if(len<8)return;
      const f=k.frame(x,z,yaw),rows=k.detail?10:3;
      for(let j=0;j<rows;j++)for(let i=0;i<len/5-1;i++)f(fin,-len/2+3+i*5+((i*7+j*5)%4)*.8,h*(j+.5)/rows,.45,.4,h/rows,.9);
      for(let j=1;j<10;j++)f(0xdde1df,0,h*j/10,.55,len+.4,.7,1.2);
    });
    screen(k,path,h,h+5,fin,4);
  }
  wordmark(k,'SEQUIS TOWER',14,200,23.6,4,0,'#ffffff');
  const f=side(p.path,p,20);k.frame(...at(f,0,4),f.yaw)(0xe2e4df,0,8,0,22,1,9);
}
function pacificCentury(k,p){
  // Sharp prism behind closely spaced horizontal blades.
  const glass=0x4a6266,blade=0xb9c8c6;
  mass(k,p.parts.pacificCentury_low,0,26,{style:'band',wall:0x59605f,glass:0x2e3738,floor:4.3,roof:0x8e988c});
  slab(k,grow(p.parts.pacificCentury_low,.5),25,26.6,0xb87a4c,0x8e988c);
  mass(k,p.path,26,206,{style:'plain',wall:glass,roof:0x8c9695,parapet:0});glaze(k,p.path,26,206,glass,4.2);
  for(let y=28;y<205;y+=k.detail?4.2:16.8)slab(k,grow(p.path,1),y,y+.9,blade);
  slab(k,grow(p.path,1.2),66,70,0x303b3d);slab(k,grow(p.path,.6),206,209,0xcdd7d5,0x8c9695);
  for(const [x,z,yaw] of [[0,p.d/2,0],[0,-p.d/2,pi]]){const s=Math.sin(yaw),c=Math.cos(yaw);wordmark(k,'FWD',x+s*1.6,184,z+c*1.6,11,yaw,'#ffffff');}
  for(const s of [-1,1])wordmark(k,'citi',s*(p.w/2+1.6),198,0,8,s*pi/2,'#ffffff');
}

function bniCity(k,p){
  // Airport rail station: a long white roof over a glazed concourse above the
  // tracks, green canopies over the platform ends.
  const hall=rect(11,.2,250,23.4),ends=[[-184,142],[198,112]];
  for(let x=-108;x<=130;x+=k.detail?14:34)for(const s of [-1,1])k.box(0xcfd2cd,x,4,s*10.4+.2,1.2,8,1.2);
  mass(k,hall,8,9.2,{style:'plain',wall:0xd9dad4,roof:0xc4c6bf,parapet:0});
  mass(k,grow(hall,-1),9.2,18,{style:'curtain',glass:0x7fb0be,trim:0xe9ebe6,floor:4.4,bay:5,parapet:0});
  slab(k,grow(hall,1.6),18,19.6,0xf4f4ef,0xeeeeea);
  k.shape(half,0xf4f4ef,11,19.6,.2,24,1.8,250,pi/2);
  if(k.detail)for(let x=-106;x<=130;x+=12)k.box(0xd8dad5,x,20.8,.2,.4,1.5,20);
  k.box(0x3b4750,-88,20.9,.2,26,1.5,15);
  for(const [x,w] of ends){
    k.box(0x8fc0b0,x,7.4,1.8,w,.6,18);k.box(0xdfe6e0,x,7.8,1.8,w,.3,3);
    for(let i=0;i<=w/14;i++)for(const s of [-1,1])k.box(0xb9c2bd,x-w/2+2+i*(w-4)/Math.floor(w/14),3.6,1.8+s*7,.5,7.2,.5);
  }
  for(const s of [-1,1]){
    k.frame(11,.2+s*11.4,s>0?0:pi)(0x0f7a83,0,14,.7,44,5,.8);
    // Light strips under the long eaves.
    for(const u of [-1,1])k.frame(11,.2+s*11.4,s>0?0:pi,true)(0xffe3b0,u*73,14.6,.1,98,.6,.3);
    wordmark(k,'BNI CITY',11,14,.2+s*12.8,3.8,s>0?0:pi,'#ffffff');
  }
}

function chase(k,p){
  // White floor bands and black ribbon glass with cut corners.
  const band={style:'band',wall:0xeceae3,glass:0x2b3236,floor:3.8,roof:0xb3b3aa};
  mass(k,p.parts.chasePlaza_low,0,30,band);
  mass(k,p.path,30,108,band);mass(k,grow(p.path,-5),108,113,{style:'plain',wall:0xd6d4cb,roof:0x93958f,parapet:.4});
  const f=side(p.path,p,120);k.frame(...at(f,0,4),f.yaw)(0xeceae3,0,7,0,18,1,8);
  for(const b of [120,300])sign(k,side(p.path,p,b),'CHASE PLAZA',106,2.6,'#2b3236',1);
}
function shangriLa(k,p){
  // White stepped hotel slab above gardens and a low podium.
  const t=p.parts.shangriLa_tower,wall=0xf1ece1,c=t.reduce((s,q)=>s.add(q.clone()),new THREE.Vector2()).divideScalar(t.length);
  mass(k,p.path,0,12,{style:'grid',wall:0xe6dfd0,trim:0xeee8db,glass:0x5b6b69,floor:6,bay:7,roof:0x93a67d});
  // The slab runs across the site; frames are turned to its long side.
  const turn=local(p,p.x+Math.cos(.224),p.z-Math.sin(.224)),yaw=Math.atan2(-turn[1],turn[0]),f=k.frame(c.x,c.y,yaw);
  const box=(u,v,w,d,y0,y1)=>{
    const s=Math.sin(yaw),q=Math.cos(yaw),path=vec([[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([a,b])=>[c.x+(u+a)*q+(v+b)*s,c.y-(u+a)*s+(v+b)*q]));
    mass(k,path,y0,y1,{style:'punched',wall,glass:0x55707c,trim:0xe0dacb,floor:3.4,bay:3.6,roof:0xb7c3ad,parapet:1});
  };
  box(-20,4,40,20,12,104);box(20,-4,40,20,12,96);box(-14,4,26,18,104,111);box(13,-4,24,18,96,104);box(-30,4,17,22,12,84);box(32,-4,14,22,12,80);
  f(0x7d96a0,0,58,0,5,96,27);
  f(0xe9e2d3,-14,113,4,12,3.4,12);
  for(const s of [0,pi]){const y=yaw+s,q=s?-1:1,u=-14,v=4+q*9.6;wordmark(k,'Shangri-La',c.x+u*Math.cos(yaw)+v*Math.sin(yaw),107.8,c.y-u*Math.sin(yaw)+v*Math.cos(yaw),4,y,'#b8862f');}
}
function gkbi(k,p){
  // Green glass dotted with white squares, a glazed drum through the top.
  const glass=0x4d8a86,trim=0x9cc4bd,path=p.path;
  mass(k,grow(path,.6),0,12,{style:'grid',wall:0xa9aaa0,trim:0xbcbdb3,glass:0x3b5a58,floor:6,bay:6});
  mass(k,path,12,118,{style:'curtain',glass,trim,floor:4,bay:4,parapet:.6});
  if(k.detail)walls(path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw),n=Math.floor(len/8);
    for(let i=0;i<n;i++)for(let y=20;y<116;y+=8)f(0xe6ece8,(i+.5-n/2)*8,y,.2,1.3,1.3,.4);
  });
  k.shape(drum,0x5f9a96,-2,122,2,40,9,40);k.shape(drum,0xd6dcd6,-2,127.4,2,42,1.8,42);k.shape(drum,0xb9beb6,-2,129,2,30,1.6,30);
  // Zigzag glazing up the recessed front.
  for(let y=14;y<120;y+=k.detail?7:20)k.beam(0xdfe9e4,[y%2?-9:6,y,24.6],[y%2?6:-9,y+(k.detail?3.5:10),24.6],.35);
  k.box(0xc7d3cd,-1.6,66,23.9,2.4,108,1.6);
  for(const s of [-1,1])wordmark(k,'GKBI',s*18,113,s*25.6,5,s>0?0:pi,'#ffffff');
}
function plazaSenayan(k,p){
  // Long mall with the teal round skylight, Metro behind and the sand-coloured
  // Sentral Senayan towers.
  const sand=0xd9bd8d,cream=0xe6ddc9,{plazaSenayan_metro:metro}=p.parts;
  mass(k,p.path,0,24,{style:'band',wall:cream,glass:0x6d7a78,floor:8,bay:9,roof:0xb7ad98});
  mass(k,metro,0,20,{style:'plain',wall:0xe9e3d4,roof:0xc9c5b8,parapet:1});
  for(let i=0;i<4;i++)k.box(0xf6f5ef,98,21.4,9+(i-1.5)*44,62,2.4,36);
  // Skylight disc and arms above the main atrium.
  k.shape(drum,0x59b3b0,-28,25.4,0,24,3,24);k.shape(dome,0x86ccc7,-28,26.8,0,20,4,20);
  for(const [u,v,yaw,len] of [[-24,-30,pi/2-.14,38],[-24,30,pi/2+.14,38],[4,0,0,38]])k.shape(half,0x6dbdb9,u,24.6,v,7,3.4,len,yaw+pi/2);
  for(const [key,h,step] of [['plazaSenayan_two',122,1],['plazaSenayan_one',95,0],['plazaSenayan_three',122,1]]){
    const path=p.parts[key],top=grow(path,-4);
    mass(k,path,0,16,{style:'grid',wall:0xa87f58,trim:0xb58c63,glass:0x3f4a4c,floor:8,bay:6,parapet:0});
    mass(k,path,16,h-7,{style:'punched',wall:sand,glass:0x3f7f83,trim:0xe4cc9f,floor:3.8,bay:3.8,parapet:0,roof:0xb3a78f});
    if(k.detail)blades(k,path,16,h-7,0xe4cc9f,3.8,.6,1.3);
    if(step)mass(k,top,h-7,h,{style:'curtain',glass:0x4a7e82,trim:0x7f8f8d,floor:7,bay:4});
    else mass(k,grow(path,-2),h-7,h,{style:'plain',wall:0x5d655f,roof:0x7d8179,parapet:.5});
    if(step){const c=path.reduce((s,q)=>s.add(q.clone()),new THREE.Vector2()).divideScalar(path.length);helipad(k,c.x+8,c.y,h,7);}
  }
  const f=side(p.path,p,270);sign(k,f,'PLAZA SENAYAN',18,5,'#2f5f5c',1);
  k.frame(...at(f,0,4),f.yaw)(0x59b3b0,0,8,0,34,1,8);
  for(const s of [-1,1])k.box(0xb9b3a2,-55,4,s*14,.8,8,.8);
}

// Rows as in bumn/index.js, with the kind and menu group of each place.
const office='Jakarta · Perkantoran',mall='Jakarta · Pusat belanja',hotel='Hotel dan resor';
// The centre of an old mapped block that a model replaces.
const middle=(x,z)=>(u,v)=>Math.hypot(u-x,v-z)<4;
export const rows=[
  {id:'kempinski',group:hotel,name:'Hotel Indonesia Kempinski',kind:'hotel',h:56,draw:kempinski,view:{zoom:235,bearing:112,pitch:26},alias:['Hotel Indonesia','Hotel Indonesia Kempinski Jakarta']},
  {id:'grandIndo',group:mall,name:'Grand Indonesia',kind:'mall',h:218,parts:['grandIndo_bridge','grandIndo_res'],draw:grandIndonesia,keep:middle(-22,9),view:{zoom:640,bearing:20,pitch:34},alias:['Grand Indonesia Shopping Town','Grand Indonesia Mall','Kempinski Private Residence']},
  {id:'thamrinCity',group:mall,name:'Cosmo Park · Thamrin City',kind:'mall',h:133,draw:thamrinCity,
    clear:[[[-2134,1424],[-2064,1424],[-2064,1446],[-2134,1446]]],view:{zoom:255,bearing:172,pitch:38},alias:['Cosmo Park','Thamrin City','Perumahan di atap Thamrin City','Maia Hotel']},
  {id:'menaraBca',group:office,name:'Menara BCA · Thamrin',kind:'office',h:256,draw:menaraBca,view:{zoom:560,bearing:70,pitch:16},alias:['BCA Tower']},
  {id:'plazaIndo',group:mall,name:'Plaza Indonesia · Grand Hyatt dan The Plaza',kind:'mall',h:228,parts:['plazaIndo_hyatt','plazaIndo_office','plazaIndo_keraton'],draw:plazaIndonesia,view:{zoom:560,bearing:35,pitch:26},alias:['Plaza Indonesia','Grand Hyatt Jakarta','The Plaza','Keraton at The Plaza']},
  {id:'pullmanJkt',group:hotel,name:'Pullman Jakarta Indonesia · Thamrin',kind:'hotel',h:53,draw:pullman,view:{zoom:190,bearing:85,pitch:38}},
  {id:'thamrinNine',group:office,name:'Thamrin Nine · Autograph Tower dan Luminary Tower',kind:'office',h:384,parts:['thamrinNine_two'],draw:thamrinNine,view:{zoom:880,bearing:75,pitch:16},alias:['Autograph Tower','Luminary Tower','Thamrin Nine']},
  {id:'uobPlaza',group:office,name:'UOB Plaza · Thamrin',kind:'office',h:196,parts:['uobPlaza_low'],draw:uobPlaza,view:{zoom:470,bearing:35,pitch:16}},
  {id:'astra',plan:'astraTower',group:office,name:'Menara Astra · Sudirman',kind:'office',h:262,draw:astra,view:{zoom:600,bearing:70,pitch:18}},
  {id:'sahid',plan:'sahidTower',group:office,name:'Sahid Sudirman Center',kind:'office',h:258,draw:sahid,view:{zoom:560,bearing:10,pitch:18}},
  {id:'mandarin',plan:'mandarinJkt',group:hotel,name:'Mandarin Oriental · Thamrin',kind:'hotel',h:115,draw:mandarin,view:{zoom:260,bearing:-25,pitch:32}},
  {id:'mori',plan:'moriTower',group:office,name:'Jakarta Mori Tower · Sudirman',kind:'office',h:266,parts:['moriTower_low'],draw:mori,view:{zoom:560,bearing:20,pitch:20}},
  {id:'thamrin',plan:'thamrinTower',group:office,name:'Menara Thamrin',kind:'office',h:96,parts:['thamrinTower_park'],draw:thamrin,view:{zoom:250,bearing:60,pitch:24}},
  {id:'intiland',group:office,name:'Intiland Tower · Sudirman',kind:'office',h:114,parts:['intiland_tower'],draw:intiland,view:{zoom:250,bearing:-25,pitch:26},alias:['Wisma Intiland','Wisma Dharmala']},
  {id:'wtcThree',group:office,name:'World Trade Center 3 · Sudirman',kind:'office',h:210,draw:wtcThree,view:{zoom:440,bearing:65,pitch:22}},
  {id:'wtcOne',group:office,name:'World Trade Center 1 · Sudirman',kind:'office',h:82,draw:wtcOne,view:{zoom:210,bearing:-80,pitch:24}},
  {id:'sampoerna',group:office,name:'Sampoerna Strategic Square',kind:'office',h:159,parts:['sampoerna_north','sampoerna_hall','sampoerna_link'],draw:sampoerna,view:{zoom:420,bearing:-130,pitch:22}},
  {id:'plazaSemanggi',group:mall,name:'Lippo Mall Nusantara · Plaza Semanggi dan Balai Sarbini',kind:'mall',h:77,draw:semanggi,view:{zoom:270,bearing:-40,pitch:32},alias:['Plaza Semanggi','The Plaza Semanggi','Balai Sarbini']},
  {id:'pacificPlace',group:mall,name:'Pacific Place · The Ritz-Carlton SCBD',kind:'mall',h:175,parts:['pacificPlace_ritz'],draw:pacificPlace,view:{zoom:460,bearing:150,pitch:24},alias:['Pacific Place','One Pacific Place']},
  {id:'idxTower',group:office,name:'Bursa Efek Indonesia · SCBD',kind:'office',h:141,draw:idx,view:{zoom:380,bearing:120,pitch:20},alias:['Indonesia Stock Exchange','Bursa Efek Jakarta']},
  {id:'arthaGraha',group:office,name:'Gedung Artha Graha · SCBD',kind:'office',h:122,draw:arthaGraha,view:{zoom:300,bearing:150,pitch:22},alias:['Artha Graha Building','Artha Graha Tower']},
  {id:'equityTower',group:office,name:'Equity Tower · SCBD',kind:'office',h:221,parts:['equityTower_low'],draw:equity,view:{zoom:500,bearing:35,pitch:18},alias:['Equity Tower']},
  {id:'treasury',group:office,name:'Treasury Tower dan Prosperity Tower · District 8',kind:'office',h:281,parts:['treasury_two'],draw:treasury,view:{zoom:600,bearing:65,pitch:20},alias:['Treasury Tower','Prosperity Tower']},
  {id:'langham',group:hotel,name:'The Langham Jakarta · District 8',kind:'hotel',h:223,draw:langham,view:{zoom:500,bearing:-105,pitch:22}},
  {id:'sequisTower',group:office,name:'Sequis Tower · SCBD',kind:'office',h:212,draw:sequis,view:{zoom:480,bearing:20,pitch:18}},
  {id:'pacificCentury',group:office,name:'Pacific Century Place · SCBD',kind:'office',h:210,parts:['pacificCentury_low'],draw:pacificCentury,view:{zoom:470,bearing:70,pitch:18}},
  {id:'bniCity',group:'Bandara dan stasiun',name:'Stasiun BNI City · Kereta Bandara',kind:'transit',h:23,draw:bniCity,view:{zoom:250,bearing:60,pitch:32},alias:['BNI City','Stasiun BNI City','Sudirman Baru']},
  {id:'chasePlaza',group:office,name:'Chase Plaza · Sudirman',kind:'office',h:114,parts:['chasePlaza_low'],draw:chase,view:{zoom:270,bearing:15,pitch:26}},
  {id:'shangriLa',group:hotel,name:'Shangri-La Jakarta',kind:'hotel',h:116,parts:['shangriLa_tower'],draw:shangriLa,keep:middle(-16,-32),view:{zoom:310,bearing:15,pitch:24}},
  {id:'wismaGkbi',group:office,name:'Wisma GKBI · Semanggi',kind:'office',h:131,draw:gkbi,view:{zoom:320,bearing:40,pitch:20}},
  {id:'plazaSenayan',group:mall,name:'Plaza Senayan · Sentral Senayan',kind:'mall',h:125,parts:['plazaSenayan_metro','plazaSenayan_two','plazaSenayan_one','plazaSenayan_three'],draw:plazaSenayan,
    clear:[[[-4034,4775],[-3838,4775],[-3838,5048],[-4034,5048]]],view:{zoom:520,bearing:-70,pitch:32},alias:['Plaza Senayan','Sentral Senayan 1','Sentral Senayan 2','Sentral Senayan 3']}
];
