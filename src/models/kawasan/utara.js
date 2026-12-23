import * as THREE from 'three';
import { flags, glow, grow, mass, rect, vec, walls, within, wordmark } from '../bumn/kit.js';
import { at, local, shrub, side, sign, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { gable, hip, trapeze } from '../roofs.js';

// Landmarks of Kelapa Gading, Sunter, Kemayoran and Ancol after photos and
// satellite imagery. Outlines are from Overture Maps and OpenStreetMap; most
// heights are estimates.
export const plans={
  mfa_main:[3994.7,-3880.4,-1.4119,34.8,30.9,20,[[-17.4,15.5,17.3,15.5,17.4,-15.5,-17.4,-15.5]]],
  akb_main:[2104.8,-2799.4,1.1929,55.9,42.3,24,[[-12.3,-14.4,-27.9,-14.4,-27.8,10.7,-16.8,10.7,-16.7,21.2,17.9,21.2,17.8,10.6,27.9,10.6,27.8,-14.3,15.4,-14.3,15.4,-21.1,-12.4,-21.2]]],
  atc_tower:[1420.2,-3323.5,0.2072,10.9,10.6,32,[[5.4,-5.3,-5.4,-5.3,-5.4,5.3,5.4,5.3]]],
  atl_eight:[1201.9,-5141.2,0.1811,77.9,54.5,62,[[-11.8,3.7,-8.1,3.7,-8.1,12.4,-15.1,12.4,-15.1,27.3,38.9,27.3,38.9,12.4,7.8,12.4,7.7,-12.4,15.1,-12.4,15.1,-27.2,-38.9,-27.3,-38.9,-12.4,-8.1,-12.4,-8.1,-6.9,-11.8,-6.9]]],
  atl_nine:[1181.6,-5225.6,-1.3871,71.3,68.9,80,[[-12.2,-20.0,-12.2,-33.7,-35.5,-33.7,-35.6,34.4,-12.4,34.4,-12.3,-3.8,-6.3,-3.8,-6.3,-0.6,2.9,-0.6,2.9,-3.8,12.3,-3.8,12.2,33.7,35.5,33.7,35.6,-34.4,12.4,-34.4,12.3,-20.0]]],
  atl_ten:[1169.4,-5310.9,0.1812,79.0,54.7,62,[[-15.5,-27.3,-15.5,-12.2,-7.5,-12.2,-7.4,-3.5,-10.5,-3.5,-10.5,6.8,-7.4,6.8,-7.4,11.6,-39.5,11.5,-39.4,27.3,15.6,27.3,15.5,11.6,7.9,11.6,7.8,-12.2,39.5,-12.2,39.5,-27.3]]],
  mjk_mall:[1249.5,-3442.5,0.1869,180.7,78.2,22,[[24.1,-14.1,18.3,-5.4,-3.8,-5.9,-8.9,-12.3,-18.2,-20.5,-27.4,-25.0,-36.0,-27.2,-36.0,-38.7,-90.1,-39.1,-90.3,2.5,-45.7,2.8,-45.8,24.5,-28.9,32.8,-10.7,37.7,8.1,39.1,26.7,36.9,44.6,31.2,61.1,22.2,75.6,10.3,87.4,-4.2,90.3,-19.4,90.3,-37.9,73.6,-39.1,62.4,-37.8,49.9,-34.1,38.3,-28.2]]],
  mjk_fortune:[1364.3,-3482.1,0.1792,55.3,37.8,170,[[-27.7,-18.9,-27.6,13.3,-7.2,13.3,-7.2,18.9,23.0,18.9,23.0,6.0,27.7,6.0,27.6,-18.9]]],
  mjk_equinox:[1354.7,-3421.3,0.9725,35.5,28.8,180,[[-17.8,-14.4,-17.6,14.4,17.8,14.4,17.6,-14.4]]],
  mjk_breeze:[1185.6,-3414.0,0.1793,44.7,27.0,185,[[-22.4,-13.5,-22.3,13.5,22.4,13.5,22.3,-13.5]]],
  mjk_celestial:[1238.9,-3368.9,-0.0719,35.5,28.7,180,[[-17.7,-14.3,-17.8,14.3,17.7,14.3,17.8,-14.3]]],
  mjk_destiny:[1304.0,-3379.5,0.4132,35.6,28.7,180,[[-17.8,-14.4,-17.7,14.3,17.8,14.4,17.7,-14.4]]],
  mjk_azure:[1134.3,-3445.4,0.1791,45.0,27.0,200,[[-22.5,-13.5,-22.4,13.5,22.5,13.5,22.4,-13.5]]],
  smkg_summit:[8183.6,-2539.8,0.9157,136.6,30.5,88,[[-68.3,-8.5,-66.8,10.5,-2.0,15.2,-1.7,10.8,43.8,13.8,44.5,7.8,67.3,6.8,66.9,-2.3,67.7,-2.2,68.3,-9.8,4.7,-15.2,4.3,-10.4,-45.5,-15.2,-46.0,-10.0]]],
  smkg_harris:[8295.3,-2629.1,-0.5637,70.6,17.9,66,[[32.1,-0.6,32.2,-8.9,-31.5,-8.9,-31.5,-0.6,-35.2,-0.6,-35.3,8.9,35.2,8.9,35.3,-0.6]]],
  smkg_pop:[8188.8,-2797.0,-0.5257,50.4,14.7,62,[[-25.2,7.3,25.1,7.3,25.2,-7.3,-25.1,-7.3]]],
  piz_main:[7921.5,-2347.7,0.9983,208.7,147.7,16,[[-75.2,47.6,-75.4,2.1,-68.4,-1.2,-61.9,-1.0,-58.7,-3.2,-57.5,-6.5,-51.2,-9.2,-50.1,-3.6,-46.2,0.6,-40.7,1.9,-34.7,-0.3,-31.3,-5.6,-31.7,-11.9,-35.7,-16.8,-41.8,-18.4,-41.1,-21.5,-38.8,-24.3,-26.4,-24.9,-26.8,-32.1,-24.0,-34.3,-6.0,-20.8,1.3,-19.5,2.3,-22.3,10.7,-25.0,104.3,-28.3,104.1,-37.8,7.2,-34.3,-4.9,-47.0,-0.6,-52.2,0.5,-57.7,-0.4,-64.1,-3.1,-68.6,-7.6,-72.0,-12.8,-73.8,-55.5,-73.8,-68.0,-73.4,-75.6,-71.5,-91.1,-61.2,-98.3,-51.8,-104.3,-40.3,-103.9,66.7,-85.9,66.7,-85.9,60.7,-72.5,60.7,-72.5,69.0,-45.7,69.1,-45.6,73.8,-32.8,73.8,-32.9,47.7]]],
  piz_food:[7954.8,-2352.2,1.0211,108.8,97.2,10,[[-48.6,21.6,-54.4,21.6,-54.3,48.5,54.4,48.6,54.2,16.9,36.5,16.9,36.3,-21.2,45.4,-21.2,45.4,-26.9,53.2,-26.9,53.0,-48.6,-10.8,-48.6,-10.7,-25.0,24.0,-25.0,24.0,-23.2,19.0,-23.2,19.2,18.2,23.7,18.3,23.8,21.4,18.0,21.4,18.0,18.5,-1.5,18.5,-1.5,22.8,-11.5,22.8,-11.5,18.2,-48.7,18.2]]],
  moi_paris:[6450.3,-3392.9,-0.5265,39.5,29.4,115,[[19.7,-14.7,-19.6,-14.7,-19.7,14.7,19.6,14.7]]],
  moi_evian:[6399.0,-3423.0,-0.5266,39.5,29.4,115,[[19.7,-14.7,-19.6,-14.7,-19.7,14.7,19.6,14.7]]],
  moi_lyon:[6336.8,-3458.6,-0.5264,39.5,29.4,115,[[19.7,-14.7,-19.6,-14.7,-19.7,14.7,19.6,14.7]]],
  moi_nice:[6285.5,-3487.6,-0.5264,39.5,29.4,115,[[19.7,-14.7,-19.6,-14.7,-19.7,14.7,19.6,14.7]]],
  moi_lourdes:[6232.2,-3517.9,-0.5321,39.3,29.4,115,[[19.7,-14.7,-19.7,-14.5,-19.3,14.2,19.7,14.7]]],
  moi_podium:[6344.6,-3444.4,-0.5249,316.7,52.3,18,[[158.4,-26.2,-158.2,-26.2,-158.4,14.2,-151.0,14.2,-151.1,26.2,-110.1,26.1,-110.0,17.6,7.0,17.5,7.1,11.9,33.0,11.9,32.9,18.7,151.6,15.6,151.9,12.5,157.8,12.5]]],
  moi_manhattan:[6083.8,-3406.8,-0.52,52.3,40.0,80,[[25.9,20.0,26.2,-20.0,10.2,-20.0,10.0,4.9,-26.1,4.9,-26.2,20.0]]],
  moi_francisco:[6063.7,-3372.1,-0.5201,52.3,40.1,80,[[25.9,20.0,26.2,-20.0,10.2,-20.0,10.0,5.0,-26.1,5.0,-26.2,20.0]]],
  moi_monica:[6108.2,-3456.6,1.0506,70.8,60.3,80,[[35.4,30.2,35.4,-30.1,20.1,-30.2,20.1,-1.1,-20.7,-1.4,-20.7,-22.2,-35.4,-22.3,-35.4,29.7,-20.7,29.8,-20.7,13.8,0.3,14.0,20.1,14.1,20.1,30.1]]],
  moi_miami:[6132.3,-3506.6,-0.5204,68.6,39.7,80,[[34.1,19.9,34.3,-19.9,-34.2,-19.9,-34.3,-5.2,18.2,-5.2,18.1,19.9]]],
  moi_hawaii:[6152.7,-3550.1,-0.5201,77.2,56.2,80,[[22.2,28.1,38.2,28.1,38.6,-28.1,-38.5,-28.1,-38.6,-12.5,22.5,-12.5]]],
  moi_hyper:[6201.9,-3402.3,1.0399,65.5,59.0,24,[[-32.7,-29.5,-32.4,24.5,-12.9,24.6,-12.9,29.5,20.0,29.5,20.0,24.2,32.7,24.2,32.5,-9.1,29.9,-9.1,29.8,-29.5]]],
  moi_baybase:[6111.1,-3464.9,1.0982,258.4,83.7,10,[[26.3,41.9,26.5,36.6,125.3,41.9,129.2,-40.6,106.2,-41.9,105.8,-33.6,49.6,-36.6,49.2,-28.4,-47.9,-33.6,-48.3,-27.0,-86.6,-29.1,-86.8,-26.3,-126.5,-28.4,-129.2,28.2,-46.5,32.7,-46.8,38.0,-28.7,38.9,-28.5,33.8,-24.9,34.0,-24.5,26.5,-17.2,26.9,-16.7,14.8,-1.0,15.6,-1.6,27.8,5.8,28.2,5.4,35.6,9.2,35.8,8.9,40.9]]],
  mhk_main:[7505.4,-3471.9,-0.5555,110.7,97.5,22,[[-49.1,-48.7,-55.3,-44.2,-55.0,37.5,-50.5,42.4,-11.6,43.2,-11.6,48.7,9.0,48.4,9.6,42.5,50.5,40.7,55.2,37.1,55.3,-44.9,51.5,-48.7]]],
  jxp_b3:[1061.9,-3702.3,-1.4002,88.6,68.4,16,[[-44.2,-34.2,-44.3,34.2,44.2,34.2,44.3,-34.2]]],
  jxp_b:[1130.0,-3712.1,-1.4005,85.1,69.2,16,[[-39.3,-30.4,-42.4,-30.4,-42.6,34.6,42.4,34.6,42.6,-30.3,29.3,-30.3,29.3,-34.6,-2.1,-34.6,-2.1,-30.4,-9.1,-30.4,-9.1,-34.4,-39.3,-34.4]]],
  jxp_c:[1109.0,-3801.9,-1.4003,80.3,58.3,14,[[40.0,29.1,40.2,-29.1,-40.0,-29.1,-40.2,29.1]]],
  jxp_c3:[1047.1,-3788.3,-1.4003,86.4,68.4,14,[[-43.0,-34.2,-43.2,34.2,43.0,34.2,43.2,-34.2]]],
  jxp_e:[1090.8,-3882.2,-1.4023,62.8,32.8,12,[[-31.4,-13.2,-31.4,9.5,5.0,9.5,5.0,13.5,17.2,13.5,17.1,16.4,31.3,16.4,31.4,-16.4,17.2,-16.4,17.2,-13.2]]],
  mrc_main:[146.8,-6515.4,0.0076,125.3,34.9,34,[[62.6,17.4,62.3,-2.2,27.6,-1.8,27.3,-15.9,24.0,-17.4,22.3,-15.7,19.8,-17.2,17.7,-15.5,15.8,-17.2,13.5,-15.4,11.6,-17.1,9.5,-15.2,7.6,-16.9,5.8,-15.1,3.1,-16.7,-0.4,-14.9,-0.2,-1.4,-62.6,-0.6,-62.5,11.3,-31.4,11.2,-31.3,17.4]]],
  mrc_tower:[222.4,-6512.3,-1.5708,53.7,20.6,44,[[26.7,2.9,22.3,0.0,26.6,-1.1,26.7,-8.1,22.3,-10.3,-21.3,-10.3,-24.2,-8.9,-24.2,-3.0,-26.9,-0.2,-24.3,2.4,-24.3,8.4,-21.3,10.3,22.3,10.3,26.9,9.0]]],
  mrc_conv:[265.2,-6532.8,-1.5595,78.1,60.3,18,[[-39.1,-30.1,-39.1,30.2,39.1,30.2,39.1,-30.2]]],
  mrc_hall:[332.3,-6533.4,-1.5636,78.1,74.2,12,[[-26.6,-37.1,-39.0,-37.1,-39.1,37.1,39.1,36.8,39.0,29.9]]],
  mrc_a:[166.6,-6553.7,-0.0212,49.6,34.1,8,[[-24.8,5.6,-24.4,17.0,-5.2,16.4,-5.4,10.3,-0.9,14.8,7.7,17.0,16.3,14.7,22.5,8.5,24.8,-0.1,22.5,-8.6,16.1,-14.8,7.6,-17.0,-1.0,-14.7,-7.3,-8.5,-9.6,0.1,-8.2,5.0]]],
  mrc_b:[127.9,-6550.7,0.0154,46.5,44.7,10,[[13.2,-6.1,2.1,-6.1,2.1,-11.7,23.2,-11.7,23.2,-22.3,-6.4,-22.3,-6.4,-20.4,-23.2,-20.4,-23.2,22.3,-2.7,22.3,-2.7,18.0,13.2,18.0]]],
  mrc_c:[88.4,-6545.7,-1.5552,51.3,31.1,10,[[-25.7,-15.6,-25.7,15.6,25.7,15.6,25.7,-15.6]]],
  mrc_d:[66.0,-6548.7,-1.5552,56.4,12.5,7,[[28.2,-6.3,-28.2,-6.3,-28.2,6.3,-1.9,6.3,-1.9,-0.3,28.2,-0.3]]],
  mrc_e:[73.2,-6501.9,-1.5506,29.2,17.0,12,[[-14.6,-8.5,-14.6,8.5,14.6,8.5,14.6,-8.5]]],
  dsc_main:[-447.5,-6109.4,0.13,134.1,89.2,26,[[11.6,44.6,11.9,-3.7,67.0,-27.6,66.0,-29.9,66.7,-35.7,64.7,-39.6,60.7,-42.3,59.7,-44.6,28.6,-31.4,27.6,-33.9,33.2,-40.2,-33.0,-40.5,-27.9,-33.3,-28.7,-31.4,-59.8,-44.6,-66.5,-36.7,-66.1,-29.9,-67.0,-27.6,-19.4,-7.8,-23.5,-1.3,-23.6,1.6,-20.8,5.2,-16.0,5.9,-14.3,4.8,-9.4,-5.9,-9.7,44.4]]],
  dsc_hall:[-489.8,-6072.1,1.5006,99.1,63.0,14,[[-33.0,31.5,-1.3,24.5,32.8,31.5,38.6,30.4,38.9,28.5,35.4,27.9,31.2,25.1,30.9,20.2,33.9,16.9,36.7,16.3,40.9,18.5,49.5,-24.8,16.3,-31.5,-18.1,-23.9,-19.3,-29.7,-48.3,-23.2,-46.5,-15.4,-49.5,-14.7,-45.2,5.1,-42.9,4.6,-41.4,11.8,-37.5,11.0]]],
  dsc_wing:[-406.3,-6051.7,-1.422,35.3,32.3,8,[[10.1,-6.3,10.1,16.1,17.6,16.1,17.6,-16.1,-17.6,-16.1,-17.6,6.1,4.3,6.1,4.3,-6.3]]],
  ecv_main:[243.8,-5938.1,0.1777,98.1,89.6,24,[[48.9,-33.5,43.6,-33.5,43.6,-44.8,-15.1,-44.8,-15.1,-33.6,-49.0,-33.5,-48.9,18.3,-33.8,18.3,-33.7,44.8,35.7,44.8,35.6,18.5,49.0,18.5]]],
  abc_main:[2540.3,-7038.8,0.5181,232.9,150.2,30,[[-39.9,-69.4,-43.2,-67.4,-58.1,-63.4,-65.8,-57.9,-70.6,-50.7,-73.0,-42.8,-82.5,-39.6,-87.9,-35.3,-93.8,-23.9,-97.3,-27.3,-100.3,-23.8,-97.6,-20.7,-109.0,-13.2,-114.9,-3.0,-116.4,3.6,-116.0,10.5,-113.3,18.6,-109.6,24.1,-77.4,40.8,-77.7,48.2,-53.2,50.0,-53.4,71.9,-18.7,75.1,-18.6,67.4,35.4,69.9,35.2,67.2,50.7,67.6,50.5,70.6,85.5,72.2,84.9,64.8,93.8,73.3,98.9,75.1,104.1,74.6,110.5,72.1,113.7,68.8,115.9,64.2,116.4,59.3,114.9,53.7,111.5,49.9,106.4,46.8,101.2,45.9,94.5,47.6,87.3,55.1,83.8,55.7,83.4,43.6,86.8,43.8,89.4,-13.6,93.0,-13.6,93.5,-26.9,88.9,-27.2,89.1,-36.6,83.2,-37.5,78.9,-42.3,75.2,-43.9,67.7,-43.1,59.5,-52.5,56.2,-58.7,52.1,-61.7,40.4,-66.2,34.0,-67.0,17.4,-65.4,9.6,-66.4,-9.3,-74.5,-15.7,-75.1,-22.5,-74.5,-32.0,-70.5]]],
  gat_main:[-221.0,-5774.2,0.1542,68.4,32.0,26,[[34.2,-7.8,6.6,-3.7,7.0,-12.4,3.9,-16.0,-1.4,-12.1,-5.2,-15.9,-10.3,-11.6,-14.1,-15.7,-18.1,-11.8,-22.3,-15.5,-26.9,-12.0,-32.9,-12.7,-34.2,13.5,-29.8,12.5,-22.3,15.6,-17.2,13.8,-13.6,16.0,-9.6,13.4,-5.5,15.7,-1.0,13.4,3.4,15.4,8.1,13.0,8.2,9.2,15.4,9.2,15.2,15.5,31.6,16.0]]],
  gmk_main:[1598.3,-3024.5,-1.3949,64.3,62.1,92,[[32.2,-4.6,31.9,-28.2,-4.6,-28.2,-9.1,-23.6,-16.4,-31.0,-32.2,-15.2,-24.8,-7.8,-25.2,20.4,-30.1,20.4,-30.2,31.0,-4.7,31.0,-7.1,-0.1,0.1,-8.1,19.2,-7.6,19.2,-4.6]]],
  smkg_main:[8152.7,-2587.1,1.0205,440.1,271.5,14,[[205.8,-44.4,205.8,-51.4,187.9,-51.5,187.9,-109.5,112.1,-110.0,112.1,-135.4,56.0,-135.7,56.0,-116.8,-44.6,-117.4,-44.6,-110.1,-77.6,-110.4,-77.6,-131.2,-121.0,-131.5,-121.0,-127.0,-181.1,-127.4,-181.1,-134.3,-220.1,-134.5,-220.1,-71.4,-191.9,-71.2,-191.9,-45.2,-158.0,-45.0,-158.0,-24.6,-80.7,-24.1,-80.7,5.8,20.9,6.4,20.9,-11.1,68.7,-10.8,68.7,-4.1,91.4,-4.0,91.4,-10.7,130.6,-10.5,130.6,27.0,91.7,26.8,91.7,132.2,95.9,132.2,95.9,135.3,173.7,135.7,173.7,112.7,220.1,113.0,220.1,-44.3]]],
  velodrome:[6078,1085,0.55,126,100,22,[[63.0,0.0,62.2,7.8,59.9,15.5,56.1,22.7,51.0,29.4,44.5,35.4,37.0,40.5,28.6,44.6,19.5,47.6,9.9,49.4,0.0,50.0,-9.9,49.4,-19.5,47.6,-28.6,44.6,-37.0,40.5,-44.5,35.4,-51.0,29.4,-56.1,22.7,-59.9,15.5,-62.2,7.8,-63.0,0.0,-62.2,-7.8,-59.9,-15.5,-56.1,-22.7,-51.0,-29.4,-44.5,-35.4,-37.0,-40.5,-28.6,-44.6,-19.5,-47.6,-9.9,-49.4,-0.0,-50.0,9.9,-49.4,19.5,-47.6,28.6,-44.6,37.0,-40.5,44.5,-35.4,51.0,-29.4,56.1,-22.7,59.9,-15.5,62.2,-7.8]]],
  jiec:[2640,-7055,0,704,314,8,[[5,-70,60,-95,190,-157,260,-150,325,-115,335,55,352,125,300,147,0,153,0,63,85,5,15,-15]]],
  symphonySea:[1026,-6612,0.17,56,13,16,[[-28,6.5,28,6.5,28,-6.5,-28,-6.5]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf3f2ed,leaf=0x6f9550;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),cone=new THREE.ConeGeometry(.5,1,16),pole=new THREE.CylinderGeometry(.5,.5,1,8);
const dome=new THREE.SphereGeometry(.5,24,8,0,2*pi,0,pi/2),rock=new THREE.IcosahedronGeometry(.5,0);
const vault=new THREE.CylinderGeometry(.5,.5,1,18,1,false,-pi/2,pi).rotateZ(pi/2);
const flare=new THREE.CylinderGeometry(.5,.36,1,8),octagon=new THREE.CylinderGeometry(.5,.5,1,8);
const bulb=(rows,n)=>new THREE.LatheGeometry(rows.map(([r,y])=>new THREE.Vector2(r,y)),n);
const onion=bulb([[.4,0],[.47,.08],[.5,.2],[.48,.36],[.39,.54],[.24,.7],[.1,.82],[.03,.92],[0,1]],24),onionFar=bulb([[.42,0],[.5,.2],[.4,.54],[.12,.82],[0,1]],10);
const ogive=(()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(-.5,.58);s.quadraticCurveTo(-.46,.84,0,1);s.quadraticCurveTo(.46,.84,.5,.58);s.lineTo(.5,0);return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:5});})();
const camel=new THREE.ExtrudeGeometry(new THREE.Shape(vec([[-9,16],[-8.6,18.4],[-6,18.6],[-5.4,16.6],[-4.6,12.4],[-3,11.4],[-2,13.4],[-.6,15.4],[1,15.8],[2.8,13.4],[5,12],[6.6,9.6],[7,5.6],[7.4,0],[5.8,0],[5,5.2],[4.6,0],[3.2,0],[3,6.2],[-1.4,6.4],[-1.8,0],[-3.2,0],[-3.4,4.8],[-4.4,0],[-5.8,0],[-5.4,8],[-6.6,11],[-7.4,15.2]])),{depth:1.4,bevelEnabled:false});
const circle=(x,z,w,d=w,n=28)=>vec(Array.from({length:n},(_,i)=>[x+w/2*Math.cos(i/n*2*pi),z+d/2*Math.sin(i/n*2*pi)]));
// A place on the map in the axes of the plan, and a rectangle turned there.
const spot=(p,x,z,turn=0)=>{const [u,v]=local(p,x,z);return {x:u,z:v,yaw:turn-p.angle};};
const turned=(s,w,d,u=0,v=0)=>vec([[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([a,b])=>at(s,u+a,v+b)));
const own=(p,id)=>spot(p,footprints[id][0],footprints[id][1],footprints[id][2]);
const frame=(k,s,lit)=>k.frame(s.x,s.z,s.yaw,lit);
// Walls near lamps (style 6) glow softly at night and go out in a power cut.
const flood=6,point=[[-.5,0],[.5,0],[.5,.58],[.36,.84],[0,1],[-.36,.84],[-.5,.58]];
const some=(a,b,share)=>{const v=Math.sin(a*12.9+b*78.2)*43758.5;return v-Math.floor(v)<share;};
const put=(k,s,geo,color,u,y,v,w,h,d,turn=0)=>{const [x,z]=at(s,u,v);k.shape(geo,color,x,y,z,w,h,d,s.yaw+turn);};
// A roof or wall over a grid of points.
export function skin(k,color,rows,style=0){
  const m=k.m,s=m.next,n=rows[0].length;
  m.c.setHex(color);
  for(const row of rows)for(const v of row)m.vertex(...v,0,0,style);
  for(let i=1;i<rows.length;i++)for(let j=1;j<n;j++){const a=s+(i-1)*n+j-1,b=a+n;m.indices.push(a,b,a+1,a+1,b,b+1);}
}

function velodrome(k,p){
  // Pleated white skin with an arched rim under a ribbed fabric roof.
  const n=k.detail?104:36,edge=t=>15+5.5*Math.sin(t)**2,point=(t,r,y)=>[63*r*Math.cos(t),y,50*r*Math.sin(t)];
  const dir=t=>Math.atan2(Math.cos(t)/63,Math.sin(t)/50),top=(u,v)=>{const r=Math.min(1,Math.hypot(u/63,v/50)),t=Math.atan2(v/50,u/63);return 27-(27-edge(t))*r*r;};
  mass(k,grow(p.path,-7),0,7,{style:'curtain',glass:0x4a5a62,trim:0xd7dad6,floor:7,bay:6,roof:0xc6c8c2,parapet:0});
  walls(grow(p.path,-7),(a,b,len,x,z,yaw)=>{if(some(x,z,.8))glow(k,{x,z,yaw},0,.6,.3,len*.86,5.2,2);});
  mass(k,grow(p.path,.2),6,7.2,{style:'plain',wall:0xdfe0da,roof:0xdfe0da,parapet:0});
  for(let i=0;i<n;i++){
    const t=(i+.5)/n*2*pi,h=edge(t),[x,,z]=point(t,1,0),f=k.frame(x,z,dir(t)),w=2*pi*Math.hypot(63*Math.sin(t),50*Math.cos(t))/n;
    f(i%2?0xf6f5f0:0xdedfda,0,7+(h-7)/2,i%2?.6:0,w+.3,h-7,1.2);
    if(!(i%2))k.frame(x,z,dir(t),flood)(0xe9e4d6,0,8.2,.25,w-.1,2.2,1.2);
    if(k.detail&&i%2)f(0xc9ccc8,w/2,7+(h-7)/2,.2,.25,h-7,1.2);
  }
  const rings=k.detail?6:3,m=k.detail?48:24;
  skin(k,0xf1ece2,Array.from({length:rings+1},(_,i)=>Array.from({length:m+1},(_,j)=>{const t=j/m*2*pi,[x,,z]=point(t,i/rings*1.012,0);return [x,top(x,z)+.2,z];})));
  for(let i=-4;i<=4;i++){
    const u=i*12.6,d=49.5*Math.sqrt(1-(u/63)**2),s=k.detail?8:3;
    for(let j=0;j<s;j++){const a=(j/s*2-1)*d,b=((j+1)/s*2-1)*d;k.beam(0xffffff,[u,top(u,a)+.6,a],[u,top(u,b)+.6,b],.5);}
  }
  // Two stairs with painted sides open onto the plaza.
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)k.box(0xcfcfc8,s*(27+i*2.6),3.4-i*.68,49+i*1.6,9,6.8-i*1.36,7);
    for(let i=0;i<(k.detail?6:3);i++)k.box([0x3f8fc0,0xe0673f,0xe9b54b,0x54a59a,0x2f5f9a,0xf0efe8][i],s*(21-i*.05),1.2+i*.9,46+i*1.5,.5,2.3,3);
  }
  for(let i=0;i<6;i++)k.box(0xf2f2ec,-13+i*5.2,3.4,47.4,1.2,6.8,1.2);
  k.box(0xd9dcd8,0,6.9,47,34,.8,7);
  for(const [word,u] of [['JAKARTA',-31],['INTERNATIONAL',-3],['VELODROME',28]]){
    const t=Math.acos(u/63),[x,,z]=point(t,1,0),yaw=dir(t);
    wordmark(k,word,x+Math.sin(yaw)*2.4,11,z+Math.cos(yaw)*2.4,4.3,yaw,'#a31919');
  }
  if(k.detail)for(const s of [-1,1])flags(k,s*15,58,5,11,pi/2);
}

function musofa(k,p){
  // White marble mosque after the Taj Mahal: chamfered hall, two tiers of
  // pointed niches, corner shafts and five onion domes.
  const pale=0xf7f6f1,shade=0x9fa8b2,rim=0xdfe0dd,c=spot(p,3995.5,-3884,0),f0=c.yaw,x0=c.x,z0=c.z;
  mass(k,p.path,0,5,{style:'plain',wall:0xe9e8e2,roof:0xd3d4cf,parapet:1.1});
  const r=13.6,q=5.2,ring=vec([[-r,r-q],[-r+q,r],[r-q,r],[r,r-q],[r,-r+q],[r-q,-r],[-r+q,-r],[-r,-r+q]]).map(v=>{const [x,z]=at(c,v.x,v.y);return new THREE.Vector2(x,z);});
  mass(k,ring,5,21,{style:'plain',wall:pale,roof:0xe4e4de,parapet:1.2});
  const bud=k.detail?onion:onionFar;
  const niche=(f,u,y,w,h,out=.1)=>{
    const [a,b]=at(f,u,out);k.frame(a,b,f.yaw)(rim,0,y+h*.54,0,w+1.1,h*1.16,.3);
    const [x,z]=at(f,u,out+.18);k.shape(ogive,shade,x,y,z,w,h,.12,f.yaw);
    if(w>5||some(f.x+u,y,.7))glow(k,f,u,y,out+.36,w*.5,h*.72,1,point);
    if(k.detail){const [e,g]=at(f,u,out+.34);k.frame(e,g,f.yaw)(0xffffff,0,y+.55,.1,w,1.1,.3);}
  };
  const cap=(x,z,y,s=1)=>{k.shape(pole,pale,x,y/2+2.5,z,1.1*s,y-5,1.1*s);k.shape(bud,pale,x,y,z,1.7*s,2.2*s,1.7*s);};
  walls(ring,(a,b,len,x,z,yaw)=>{
    const f={x,z,yaw};
    cap(a.x,a.y,23.6);
    if(len>10){
      k.frame(x,z,yaw)(pale,0,14,.35,9.2,18,1.3);k.frame(x,z,yaw)(rim,0,22.9,.35,9.4,.5,1.5);
      niche(f,0,6.4,6,12,1.05);
      for(const s of [-1,1]){cap(...at(f,s*4.7,.9),24.4,.9);niche(f,s*6.9,6.2,2.7,5.4);niche(f,s*6.9,13.6,2.7,5.4);}
    }else{niche(f,0,6.2,3.6,5.6);niche(f,0,13.6,3.6,5.6);}
  });
  k.m.shape(drum,pale,x0,22,z0,10.4,2.4,10.4,0,false,flood);k.shape(bud,pale,x0,23,z0,13,12,13);k.shape(cone,0xc9a34c,x0,35.6,z0,.7,2.4,.7);
  for(const a of [-1,1])for(const b of [-1,1]){const [x,z]=at(c,a*8,b*8);k.m.shape(drum,pale,x,22,z,4.2,1.6,4.2,0,false,flood);k.shape(bud,pale,x,22.6,z,5.2,5,5.2);k.shape(cone,0xc9a34c,x,28,z,.35,1.2,.35);}
  // Entrance block with a dark granite stair on its left.
  const g={x:at(c,0,13.6)[0],z:at(c,0,13.6)[1],yaw:f0},e=frame(k,g);
  e(pale,2,3.6,4.6,11,7.2,8.6);e(rim,2,7.6,4.6,11.6,.6,9.2);for(let i=0;k.detail&&i<7;i++)e(pale,-3.1+i*1.7,8.4,8.8,.5,1,.3);
  put(k,g,ogive,0x2d343a,2,0,8.95,3.2,5.4,.2);put(k,g,ogive,shade,-1.8,1,8.95,1.4,3.6,.2);put(k,g,ogive,shade,5.8,1,8.95,1.4,3.6,.2);glow(k,g,2,.2,9.22,2.6,4.7,1,point);for(const u of [-1.8,5.8])glow(k,g,u,1.2,9.22,1,2.9,1,point);
  for(let i=0;i<8;i++)e(0x3a3d40,-8,2.5-i*.31,1+i*1.05,8.4,5-i*.62,1.06);
  e(0x26292c,-12.6,2.6,4.6,.5,5.2,8.8);if(k.detail)for(let i=0;i<5;i++)e(0xc9a34c,-12.3,1.6+i*.7,4.6,.12,.16,6.4);
  const top=at(g,0,1.3);wordmark(k,'MASJID RAMLIE MUSOFA',top[0],20.7,top[1],.9,f0,'#a48a52');
}

function akbar(k,p){
  // Tiered pyramid roof: brown skirts, a clerestory and a white cap.
  const brown=0x7a4a3c,ridge=0x5d372d,c=spot(p,2100,-2805,footprints.akb_main[2]);
  mass(k,p.path,0,3.4,{style:'plain',wall:0xe7e4da,roof:0xc8c6bc,parapet:.8});
  mass(k,rect(c.x,c.z,30,30),3.4,9,{style:'grid',wall:white,glass:0x5b6b6e,trim:white,floor:5.6,bay:5,roof:brown,parapet:0});
  const hall=rect(c.x,c.z,30,30);
  walls(hall,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);glow(k,{x,z,yaw},0,4.6,.3,len-1,3,5);for(let i=0;i<=5;i++)f(white,(i/5-.5)*(len+5),6,2.6,1,5.6,1);f(0x9a4638,0,3.7,2.4,len+6,.6,1.6);});
  k.shape(trapeze,brown,c.x,12.6,c.z,38,6.6,38);
  for(const s of [-1,1])for(const t of [-1,1])k.beam(ridge,[c.x+s*19,9.5,c.z+t*19],[c.x+s*10.6,16,c.z+t*10.6],.35);
  k.box(white,c.x,16.6,c.z,19.6,2.6,19.6);walls(rect(c.x,c.z,19.6,19.6),(a,b,len,x,z,yaw)=>glow(k,{x,z,yaw},0,15.9,.24,18.4,1.5,7));for(let i=0;k.detail&&i<7;i++)for(const s of [-1,1]){k.box(0x5b6b6e,c.x-8.4+i*2.8,16.7,c.z+s*9.9,1.8,1.6,.2);k.box(0x5b6b6e,c.x+s*9.9,16.7,c.z-8.4+i*2.8,.2,1.6,1.8);}
  k.shape(hip,0xeeede6,c.x,21.6,c.z,24,7.6,24);k.shape(cone,0xc9a34c,c.x,26.2,c.z,.8,2.4,.8);
  // Side wings, veranda gables and the four corner turrets.
  for(const [u,v,w,d,turn] of [[21,0,12,26,pi/2],[-21.5,0,11,24,pi/2],[2,18,30,8,0],[2,-18,28,8,0]]){
    k.box(white,u,5.4,v,w-1.5,4,d-1.5);
    walls(rect(u,v,w-1.5,d-1.5),(a,b,len,x,z,yaw)=>{const n=Math.round(len/4);for(let i=0;i<n;i++)if(some(x+i,z,.6))glow(k,{x,z,yaw},((i+.5)/n-.5)*len,3.9,.18,1.5,2.4,1,point);});k.shape(gable,brown,u,7.4,v,Math.max(w,d)+1,3.4,Math.min(w,d)+1.4,turn);
  }
  for(const s of [-1,1])for(const t of [-1,1]){const x=c.x+s*17.4,z=c.z+t*17.4;k.m.shape(box1,white,x,8,z,3,9.4,3,0,false,flood);k.shape(hip,0xeeede6,x,14.2,z,4,3,4);k.shape(cone,0xc9a34c,x,16.2,z,.3,1.2,.3);}
  const f=side(p.path,p,312),g=k.frame(...at(f,0,2),f.yaw);
  for(let i=0;i<5;i++)g(0xd3d1c7,0,1.5-i*.3,i*1.1,16,3-i*.6,1.1);g(0x3f9a96,0,.25,7,18,.3,5);
  sign(k,f,'MASJID AKBAR KEMAYORAN',7.6,1.2,'#2f6f5c',3.4);trees(k,f,4,13,12,7);
}

function tower(k,p){
  // Checkered control tower with a balcony and a flaring glass cab.
  const cream=0xe9dfb4,red=0xa6424a,path=rect(0,0,8,8);
  mass(k,p.path,0,3.4,{style:'plain',wall:0xded6ba,roof:0xb9b39c,parapet:.6});
  mass(k,path,0,21,{style:'plain',wall:cream,roof:0xc9c2a6,parapet:0});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);
    for(let j=0;j<11;j++)for(let i=0;i<2;i++)if((i+j)%2===0)f(red,-2.6+i*1.35+(yaw%pi?2.6:0),4.4+j*1.55,.08,1.35,1.55,.2);
    for(let j=0;j<5;j++){f(0xf6f1da,(yaw%pi?-2:2.2),5.6+j*3.3,.1,1.9,2,.22);f(0x3c474d,(yaw%pi?-2:2.2),5.6+j*3.3,.2,1.4,1.5,.2);if(some(x+j,z,.55))glow(k,{x,z,yaw},yaw%pi?-2:2.2,4.9+j*3.3,.34,1.3,1.4);}
  });
  k.box(0xd9cfa6,0,21.3,0,10.6,.7,10.6);
  for(const s of [-1,1])for(const [w,d,x,z] of [[10.4,.12,0,s*5.2],[.12,10.4,s*5.2,0]]){k.box(0x6f7478,x,22.8,z,w,.12,d);k.box(0x6f7478,x,22.2,z,w,.1,d);}
  k.shape(octagon,0xd8d2b8,0,22.4,0,6.6,1.6,6.6);k.m.shape(flare,0x6f9296,0,24.8,0,9.4,3.6,9.4,0,false,flood);
  for(let i=0;i<8;i++){const a=(i+.5)/8*2*pi;k.beam(0xe8e4d2,[3.4*Math.sin(a),23,3.4*Math.cos(a)],[4.75*Math.sin(a),26.6,4.75*Math.cos(a)],.14);}
  k.shape(octagon,0xc9c3b0,0,27,0,10.8,.8,10.8);k.shape(new8,red,0,28.1,0,9.8,1.5,9.8);k.shape(new8,0x8e2f35,0,30,0,1.6,3.2,1.6);
}
const new8=new THREE.ConeGeometry(.5,1,8);

function village(k,p){
  // Three H-shaped blocks of athletes' flats, each with its own end colour.
  for(const [id,slabs,h,tone,trim] of [['atl_eight',[[12,19.5,54,13],[-12,-19.5,54,13]],62,0x7b2a45,0xe8a92c],['atl_nine',[[-22,0,17,68],[22,0,17,68]],82,0x4b93b3,0x4b93b3],['atl_ten',[[-12,19.5,54,13],[12,-19.5,54,13]],62,0x7f8a63,0xe8b22c]]){
    const s=own(p,id),path=id==='atl_nine'?p.path:p.parts[id];
    mass(k,path,0,9,{style:'band',wall:0x8f979c,glass:0x59666e,floor:4.5,bay:5,roof:0xb4b6b0,parapet:.8});
    for(const [u,v,w,d] of slabs){
      const block=turned(s,w,d,u,v),long=Math.max(w,d);
      mass(k,block,9,h-3,{style:'punched',wall:0xe8e9ea,glass:0x7f8b94,trim:0xd3d6d8,floor:3.4,bay:3,roof:0xb7b9b4,parapet:1.4});
      walls(block,(a,b,len,x,z,yaw)=>{
        const f=k.frame(x,z,yaw);
        if(len<long-1){
          f(tone,0,h/2+3,.15,len+.4,h-9,.5);
          if(k.detail)for(let j=0;j<16;j++)f(0xd9dcdc,0,12+j*(h-18)/16,.5,1.6,1.5,.2);
          f(trim,0,h-1.6,.2,len+1,1.6,1.4);
        }else{
          for(const e of [-1,1])f(tone,e*(len/2-1.1),h/2+3,.15,2.4,h-9,.5);
          f(0x6d757b,0,h*.42,.15,len-5,1.2,.4);
          if(id==='atl_nine')for(let i=0;i<4;i++)f(tone,(i-1.5)*14,h-11,.2,2.8,9,.4);
        }
      });
      put(k,s,box1,0x2f86c4,u+(w>d?w*.4:0),h-.4,v+(w>d?0:d*.4),5,3,5);
    }
    mass(k,turned(s,id==='atl_nine'?27:16,id==='atl_nine'?11:27),9,h+3,{style:'punched',wall:0xf0f0ee,glass:0x7f8b94,trim:0xdadcdc,floor:3.4,bay:3.4,roof:0xc0c2bd,parapet:1});
  }
}
const box1=new THREE.BoxGeometry(1,1,1);

function menara(k,p){
  // Six towers around a mall of gilded ribbons.
  const gold=0xc9a26a;
  mass(k,p.path,0,6,{style:'curtain',glass:0x9db7bd,trim:0xd8c6a4,floor:6,bay:6,roof:0xbdb8a8,parapet:0});
  for(let i=0;i<3;i++)mass(k,grow(p.path,i%2?-.6:.4),6+i*5,10.4+i*5,{style:'fins',glass:0x8c7a5e,trim:gold,floor:4.4,bay:k.detail?5:14,roof:0xc9c1aa,parapet:.6});
  const pools=[[1254,-3473,46,26,0x4a9fb3],[1272,-3436,30,22,0x4d6f7c],[1238,-3438,20,16,0x4d6f7c]];
  for(const [x,z,w,d,c] of pools){const s=spot(p,x,z,.3);put(k,s,drum,0xd9d2bf,0,21,0,w+3,1.2,d+3);put(k,s,drum,c,0,21.5,0,w,.7,d);}
  for(const [x,z,w,d] of [[1300,-3462,36,12],[1210,-3462,24,14],[1240,-3490,30,8]])put(k,spot(p,x,z,.5),drum,leaf,0,20.9,0,w,.8,d);
  const flat=(id,h,breaks,lower)=>{
    const s=own(p,id),path=p.parts[id],[,,,w,d]=footprints[id],a=lower??0;
    if(a)mass(k,path,0,a,{style:'punched',wall:0xdfe1df,glass:0x8ea1aa,trim:0xc5c9c8,floor:4,bay:4,roof:0xbdbfb9,parapet:0});
    mass(k,grow(path,-.6),a,h-8,{style:'curtain',glass:0x7990a8,trim:0xc4c9d0,floor:k.detail?5.6:12,bay:5,roof:0xb9bbb5,parapet:1});
    mass(k,turned(s,w*.55,d*.8,w*.1,0),h-8,h,{style:'curtain',glass:0x7990a8,trim:0xd9dcdf,floor:4,bay:4,roof:0xc4c6c0,parapet:1});
    walls(path,(q,r,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw),n=Math.round(len/9);
      for(let i=0;i<=n;i++)f(i%n?0xa68d74:0xdcd6cc,(i/n-.5)*(len-1.2),(a+h-7)/2,.1,i%n?.9:1.5,h-7-a,1.3);
      f(0xe6e4de,0,h-7.4,.2,len+.6,1.6,1.6);
      for(const y of breaks){f(0x3d4852,0,y,.35,len+.4,3.4,1.2);f(0x7d9a5c,0,y-2,.5,len+.4,.7,1.4);}
    });
  };
  flat('mjk_azure',200,[62,128],44);flat('mjk_breeze',185,[74,130]);flat('mjk_celestial',176,[92]);flat('mjk_destiny',176,[92]);flat('mjk_equinox',180,[92]);
  // Office tower in pale glass, one shoulder lower, with a white crown and mast.
  const s=own(p,'mjk_fortune'),glass=0x86c3d6,look={style:'curtain',glass,trim:0xb9dde6,floor:k.detail?6:14,bay:5,roof:0xd3d6d2,parapet:1};
  mass(k,p.parts.mjk_fortune,0,12,{style:'grid',wall:white,glass:0x8fb7c1,trim:white,floor:6,bay:7,roof:0xc6c9c4});
  mass(k,turned(s,31,32,-11,-2.5),12,166,look);mass(k,turned(s,25,30,16.5,-1),12,154,look);
  for(let i=0;i<4;i++)for(const e of [-1,1])put(k,s,box1,0xf4f4f0,-11+(i%2?1:-1)*13,175,e*(i<2?13:12),1.4,18,1.4);
  for(const y of [172,178,184])put(k,s,box1,0xf4f4f0,-11,y,0,28,1.2,28);
  put(k,s,box1,glass,-11,175,0,18,16,18);put(k,s,cone,0xf4f4f0,-11,199,0,2.6,30,2.6);
  const f=side(p.path,p,20);sign(k,f,'K MALL',16,4,'#fff4dc',2.4);sign(k,side(p.path,p,200),'MENARA JAKARTA',16,3,'#fff4dc',2.4);
}

function gading(k,p){
  // Five malls in one block: sheds, the cinema with its frame tower, a grey
  // hall and the twin drums, below two hotels and the curved Summit flats.
  const box=(x,z,w,d,y0,y1,style)=>mass(k,turned(spot(p,x,z,1.02),w,d),y0,y1,style);
  mass(k,p.path,0,14,{style:'plain',wall:0xeae4d8,roof:0xbdbcb4,parapet:1.2});
  const tones=[0xc8402f,0xe58a35,0xefe9dc,0x2f8c8a,0xd9d4c8,0xf0b545];
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?11:24)));
    f(0x5f7680,0,2.6,.15,len-1,4.2,.4);if(some(x,z,.75))glow(k,{x,z,yaw},0,.7,.5,len-2,3.6,Math.max(1,Math.round(len/6)));f(0xf2efe6,0,5.6,1.1,len,.6,2.4);
    for(let i=0;i<n;i++)f(tones[Math.abs(i*5+Math.round(x+z))%6],((i+.5)/n-.5)*len,10,.2,len/n*.72,6.4,.7);
  });
  // Ribbed sheds of the first two malls.
  const old=spot(p,8008,-2498,1.02);mass(k,turned(old,64,46),14,18,{style:'plain',wall:0xd8d5cc,roof:0xb9bab5,parapet:0});
  for(let i=0;i<5;i++)put(k,old,gable,i%2?0xb7bcbb:0xcdd0cd,-25.6+i*12.8,18,0,46,2.6,12.8,pi/2);
  box(7965,-2475,30,40,14,17,{style:'plain',wall:0xd8d5cc,roof:0xaeb0a9});
  // Cinema hall with the frame tower and the red corner on the boulevard.
  box(8097,-2580,66,72,14,30,{style:'plain',wall:0xe3e5e6,roof:0xb4b6b2,parapet:1.6});
  const show=at(spot(p,8097,-2580,1.02),0,-36),g={x:show[0],z:show[1],yaw:spot(p,0,0,1.02).yaw+pi},c=frame(k,g);
  c(0xcfd3d6,0,22,.2,66,15,.6);
  const word=(t,u,y,h,color)=>{const [x,z]=at(g,u,1.2);wordmark(k,t,x,y,z,h,g.yaw,color);};
  word('XXI',6,24,8.6,'#b8801c');word('IMAX',26,24,8.6,'#1b6fae');
  c(0xc93a31,-22,16,2.4,24,14,5);{const [x,z]=at(g,-22,5.2);wordmark(k,'MKG',x,18,z,5.4,g.yaw,'#ffffff');}
  c(0x8d8794,-45,21,4,12,42,10);c(0x2f6fae,-45,31,9.4,8.6,17,.6);
  for(let i=0;i<5;i++)c(0xe9ebec,-45,18+i*6,10.4,16,.9,.9);for(const e of [-1,0,1])c(0xe9ebec,-45+e*7.6,30,10.4,.9,25,.9);
  for(const e of [-1,1])for(let i=0;i<5;i++)c(0xe9ebec,-45+e*7.6,18+i*6,3.4,.9,.9,14);
  c(0xe8a03a,-20,5.4,8,40,.7,9);{const [x,z]=at(g,-20,12.8);wordmark(k,'Mal Kelapa Gading',x,7.6,z,3.2,g.yaw,'#f0a33a');}
  // Grey hall with a sloping roof.
  const hall=spot(p,8112,-2712,1.02);box(8112,-2712,58,84,14,20,{style:'plain',wall:0xd9dcdc,roof:0xb6bbbd,parapet:0});put(k,hall,gable,0xc6cbcc,0,20,0,86,4,60,pi/2);
  // Mall 5: two drums joined by a glazed crescent around a garden court.
  for(const [x,z,d] of [[8182,-2740,36],[8272,-2698,34]]){const s=spot(p,x,z);mass(k,circle(s.x,s.z,d),14,23,{style:'curtain',glass:0x86aab4,trim:0xf0efe9,floor:4.5,bay:4,roof:0xe3e1d9,parapet:1.4});put(k,s,drum,0xd7d5cd,0,23.6,0,d*.7,1,d*.7);}
  const n=k.detail?14:7;for(let i=0;i<n;i++){const a=-1.95+i/(n-1)*1.5,s=spot(p,8216+44*Math.cos(a),-2690+44*Math.sin(a),-a-pi/2);frame(k,s)(i%3?0xe9e8e2:0x3e6a86,0,18,0,66/n+1,8,17);}
  box(8318,-2652,50,48,14,22,{style:'plain',wall:0xe9e6dd,roof:0xd6d4cb});box(8262,-2760,16,96,14,19,{style:'band',wall:0xe9d3c4,glass:0x8d9a9c,floor:5,roof:0xd9b3a4});
  for(const [x,z,s] of [[8052,-2606,16],[8150,-2628,18]])tent(k,spot(p,x,z),s,s,8,14,0xf7f3e6);
  // Hotels and apartments.
  const slab=(id,h,wall,glass)=>mass(k,p.parts[id],0,h,{style:'punched',wall,glass,trim:0xcfd0cb,floor:3.5,bay:3.4,roof:0xbfc0ba,parapet:1.6});
  slab('smkg_harris',66,0xf0efea,0x7892a0);slab('smkg_pop',60,0xf4f4f0,0x7b909a);
  for(const [id,h,text,tone,accent] of [['smkg_harris',66,'HARRIS','#e8702a',0xe8702a],['smkg_pop',60,'POP!','#3f9a4a',0x8cc152]])for(const e of [0,pi]){
    const s=own(p,id),w=footprints[id][3],d=footprints[id][4],f={x:at(s,0,(e?-1:1)*d/2)[0],z:at(s,0,(e?-1:1)*d/2)[1],yaw:s.yaw+e},b=frame(k,f);
    b(0xffffff,0,h-3.4,.3,w*.94,5.4,.8);b(accent,-w*.42,h*.55,.3,3.4,h*.72,.9);const [x,z]=at(f,0,1);wordmark(k,text,x,h-3.4,z,4.2,f.yaw,tone);
  }
  const summit=p.parts.smkg_summit;
  mass(k,summit,0,86,{style:'band',wall:0xe4dfd2,glass:0x7e97a3,trim:0xe4dfd2,floor:3.7,bay:4,roof:0xc4c2b8,parapet:2});
  walls(summit,(a,b,len,x,z,yaw)=>{if(len<30)return;const f=k.frame(x,z,yaw);for(let i=0;i<4;i++)f(0x96754f,(i-1.5)*len/4,43,.4,2.2,82,1.4);});
  mass(k,turned(own(p,'smkg_summit'),70,12),86,91,{style:'plain',wall:0xe4dfd2,roof:0xb9b7ad,parapet:0});
}

// Stretched membrane with a scalloped edge on one mast.
function tent(k,s,w,d,y0,y1,color=0xf4efdf,style=0){
  const n=k.detail?32:16,m=k.detail?5:3;
  skin(k,color,Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>{const r=i/m,t=j/n*2*pi,q=r*(1-.16*r*Math.abs(Math.sin(t*4))),[x,z]=at(s,w/2*q*Math.cos(t),d/2*q*Math.sin(t));return [x,y0+(y1-y0)*(1-r)**1.7,z];})),style);
  for(let i=0;i<8;i++){const t=i/8*2*pi,[x,z]=at(s,w/2*Math.cos(t)*.97,d/2*Math.sin(t)*.97);k.shape(pole,0xe3e3de,x,y0/2,z,.35,y0,.35);k.light(0xffd48a,x,y0+.5,z,.9,.6,.9);}
  k.shape(pole,0xdcdcd6,s.x,y1/2,s.z,.6,y1+.6,.6);
}
function piazza(k,p){
  // Dining plaza: red lattice drum, stretched canopies and a chequer of roofs.
  const S=(x,z,a=.998)=>spot(p,x,z,a);
  mass(k,p.path,0,7,{style:'curtain',glass:0x7d8f93,trim:0xd9d2c4,floor:7,bay:6,roof:0xb7b5ac,parapet:.9});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len<8)return;k.frame(x,z,yaw)(0x8a5a3c,0,6.2,.4,len,1.4,.8);if(some(x,z,.7))glow(k,{x,z,yaw},0,.5,.32,len-1,3.6,Math.round(len/5));});
  mass(k,grow(p.parts.piz_food,-.4),7,9,{style:'plain',wall:0xe3ddcf,roof:0xb3b1a8,parapet:.8});
  const [,,,W,D]=footprints.piz_main;
  for(let i=0;i<W/11;i++)for(let j=0;j<D/11;j++){
    const s={x:5.5-W/2+i*11,z:5.5-D/2+j*11,yaw:0};
    if([-1,1].some(a=>[-1,1].some(b=>!within(p.path,s.x+a*5,s.z+b*5)))||p.x+s.x*Math.cos(p.angle)+s.z*Math.sin(p.angle)<7915)continue;
    const dark=(i+j)%2;frame(k,s)(dark?0x47667c:0xe9e7df,0,dark?9.3:9.9,0,9.6,dark?1.4:2.6,9.6);
    if(k.detail&&!dark)for(const e of [-1,1])frame(k,s)(0x8d9599,e*2.4,11.8,e*2,2,1.2,2);
  }
  // Drum on the corner, lit red at night.
  const c=S(7855,-2366);mass(k,circle(c.x,c.z,18),0,19,{style:'curtain',glass:0x5a2a30,trim:0xb23238,floor:6,bay:4,roof:0xcfcdc5,parapet:1});
  const n=k.detail?18:8;for(let i=0;i<n;i++)for(const e of [-1,1]){const q=(t,y)=>[c.x+9.3*Math.cos(t),y,c.z+9.3*Math.sin(t)],t=i/n*2*pi;for(let j=0;j<3;j++)k.beam(0xd8393f,q(t+e*j*.28,1+j*6),q(t+e*(j+1)*.28,7+j*6),.18);}
  frame(k,c,true)(0xff5a4a,0,19.8,0,9,.3,9);
  const c2=S(7884,-2360);mass(k,circle(c2.x,c2.z,14,18),0,11,{style:'band',wall:0xd9d4c6,glass:0x6d8088,floor:5,roof:0xb9b7ae});
  tent(k,S(7862,-2311),42,32,7,17);tent(k,S(7888,-2318),21,21,6,14,0xd9cba8,flood);
  mass(k,turned(S(7925,-2318),26,34),7,12.5,{style:'curtain',glass:0x3a4b55,trim:0x6b7a82,floor:5.5,bay:4,roof:0x2f3d47,parapet:.4});
  for(let i=0;k.detail&&i<14;i++){const s=S(7901+(i%2)*5+i*1.1,-2302+i*4.6);if(!within(p.path,s.x,s.z)){k.shape(cone,0xe9e2cf,s.x,3.4,s.z,3.4,1.2,3.4);k.shape(pole,0x8f7a5c,s.x,1.6,s.z,.14,3.2,.14);}}
  const f=side(p.path,p,300);sign(k,f,'La Piazza',10.4,3.6,'#f3c24e',1);
  const g=side(p.path,p,205);sign(k,g,'LA PIAZZA',10.4,3.4,'#f3c24e',1);
}

function artha(k,p){
  // Pale mall: maroon east gate between two lattice towers, patchwork camel
  // and blue glass bow on the west side.
  const maroon=0xa23c44,S=(x,z,a=p.angle)=>spot(p,x,z,a);
  mass(k,p.path,0,6,{style:'curtain',glass:0x8c9ba0,trim:0xd8d6ce,floor:6,bay:7,roof:0xb1b2ab,parapet:0});
  mass(k,p.path,6,25,{style:'punched',wall:0xdfe1df,glass:0x74858d,trim:0xc9cccb,floor:5,bay:5.5,roof:0xa9aaa2,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0xe9b98a,0,6.4,1,len+.8,1,2.2);f(0xf2f1ec,0,24.6,.4,len+.3,1.2,1);});
  for(const [x,z,w,d,y,h] of [[6358,-3990,52,50,7,3.4],[6252,-3796,40,54,5,2.6],[6292,-3782,46,30,4,2],[6310,-3932,30,36,5,3],[6345,-3892,92,18,4,3]]){
    const s=S(x,z);mass(k,turned(s,w,d),25,25+y,{style:'plain',wall:0xd5d7d3,roof:0xb9bdba,parapet:0});put(k,s,gable,0xc3c8c5,0,25+y,0,w>d?w+1:d+1,h,w>d?d+1:w+1,w>d?0:pi/2);
  }
  for(const [x,z,d] of [[6320,-3897,15],[6266,-3927,16],[6220,-3850,17],[6302,-4040,14],[6272,-3842,18]]){const s=S(x,z);if(!p.mask(s.x,s.z))continue;k.shape(octagon,0xe4e4de,s.x,26,s.z,d,2.4,d);k.shape(octagon,0x7fa6ad,s.x,27.6,s.z,d*.78,1,d*.78);k.shape(cone,0x93b5ba,s.x,29.3,s.z,d*.74,2.6,d*.74);}
  // East gate.
  const e=S(6357,-3884),g=frame(k,e);
  g(0x9aa3a8,0,15,-5,58,30,8);g(0x8fc1d3,0,29,-1.2,24,7,1);
  g(maroon,0,17.5,-.4,27,21,1.8);const [ox,oz]=at(e,0,.4);k.m.shape(gem,0xe2b44e,ox,17.8,oz,18.4,18.4,.5,e.yaw);k.m.shape(gem,0x86bccd,ox,17.8,oz,17,17,.9,e.yaw);
  for(let i=1;k.detail&&i<8;i++){g(0xc9c4c4,-13.5+i*3.4,17.5,.55,.2,21,.1);g(0xc9c4c4,0,7+i*2.7,.55,27,.2,.1);}
  for(const s of [-1,1]){
    g(maroon,s*20.5,11,1.6,11,22,11);g(0xe8e4e0,s*20.5,25,1.6,9.6,6,9.6);g(maroon,s*20.5,28.2,1.6,10.6,.8,10.6);g(0x86bccd,s*20.5,13,7.2,2.6,12,.3);
    if(k.detail){for(let i=0;i<5;i++)for(const q of [-1,1]){const a=at(e,s*20.5-5.5*q,7.3),b=at(e,s*20.5+5.5*q,7.3);k.beam(0xe6cfcf,[a[0],1+i*4.2,a[1]],[b[0],1+i*4.2+4.2,b[1]],.12);}for(const u of [-3,0,3])put(k,e,ogive,0x4f6d86,s*20.5+u,22.8,6.45,1.7,4,.2);}
    const [x,z]=at(e,s*20.5,1.6);k.shape(dome,0x7f9298,x,28.6,z,9,5,9);k.shape(cone,0xe2b44e,x,34.6,z,.5,2,.5);
  }
  g(0xb7bcbd,0,6.4,6,34,.6,12);for(let i=0;i<5;i++)g(0x6b5a55,0,2-i*.4,9+i*1.2,40,4-i*.8,1.2);
  {const [x,z]=at(e,0,2.2);wordmark(k,'Mal Artha Gading',x,8.4,z,3.6,e.yaw,'#ff6a4d');}
  // West gate: white ring between two leaves, below the camel.
  const w={...S(6243,-3936),yaw:pi},h=frame(k,w);
  h(0xf4f4ef,0,10,-3,44,20,8);h(0xd7e08a,-15,7,2,12,14,5);h(0xe9843f,15,7.5,2,10,9,3);h(0xdfe3d2,0,6.6,8,26,1,13);
  k.m.shape(hoop,0xf6f6f2,...(([x,z])=>[x,17,z])(at(w,-2,3.4)),15,15,9,w.yaw);k.m.shape(gem,0x9fb6a8,...(([x,z])=>[x,17,z])(at(w,-2,3)),12,12,.6,w.yaw);
  for(const s of [-1,1])h(0xdfe3d2,s*9,3.2,13,1.4,6.4,1.4);
  const cam=at(w,14,1);k.shape(camel,0xd9503f,cam[0],25,cam[1],1,1,1,w.yaw);
  const patch=[0xf0b545,0x3f8fc0,0x6fae5a,0xe9e3d2,0xe8702a,0x8d6bb0];
  if(k.detail)for(const [i,[u,y,r]] of [[-7,17.4,1.6],[-6.4,14.4,1.7],[-4.8,10,2.4],[-3,8.4,2.2],[-.8,13,2.4],[-1,9.4,2.6],[1.6,12.6,2.6],[1.4,8.6,2.4],[3.6,10.6,2.4],[5.6,8.6,2.2],[4,7.8,1.6],[-4.4,3,1.3],[-2.6,2.4,1.2],[4,2,1.2],[6.5,3,1.3],[-4.6,5.8,1.6],[5.6,5.4,1.6]].entries()){const [x,z]=at(w,14+u,2.5);k.m.shape(gem,patch[i%6],x,25+y,z,r*1.25,r*1.25,.24,w.yaw);}
  // Bowed blue glass at the south-west corner.
  walls(p.path,(a,b,len,x,z,yaw)=>{const X=p.x+x*Math.cos(p.angle)+z*Math.sin(p.angle),Z=p.z-x*Math.sin(p.angle)+z*Math.cos(p.angle);if(X<6262&&Z>-3862){const f=k.frame(x,z,yaw);f(0x3f9fc0,0,15,.5,len+.6,21,1);for(let j=0;k.detail&&j<6;j++)f(0x9fd4e4,0,6.4+j*3.6,1.05,len+.6,.22,.16);}});
}
const gem=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8).rotateX(pi/2),hoop=new THREE.TorusGeometry(.46,.05,6,28);

function moi(k,p){
  // Rows of townhouses on the mall roof between a line of striped towers and
  // the drum on the corner.
  mass(k,p.path,0,6,{style:'curtain',glass:0x7f9298,trim:0xe0d8c6,floor:6,bay:k.detail?6:18,roof:0xb7b2a4,parapet:0});
  mass(k,p.path,6,22,{style:'punched',wall:0xeee5d1,glass:0x8a979a,trim:0xddd2b9,floor:k.detail?5.4:16,bay:k.detail?6:14,roof:0xc3beb0,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(!k.detail&&len<14)return;const f=k.frame(x,z,yaw);f(0xa9543f,0,6.3,.8,len+.6,1.1,1.8);f(0xf7f2e4,0,21.8,.4,len+.4,1.3,1);if(k.detail)for(let i=0;i<len/18;i++)f(0xf7f2e4,(i+.5)*18-len/2,14,.35,1.6,15,.8);});
  const step=k.detail?7:21,ok=(u,v)=>[-1,1].every(s=>[-1,1].every(t=>p.mask(u+s*step/2,v+t*6)));
  for(let j=0;j<5;j++)for(let u=-112;u<=112;u+=step){
    const v=-52+j*25;
    if(Math.abs(u-8)<15&&Math.abs(v)<27||!ok(u,v))continue;
    const i=Math.round(u/7),tall=6+Math.abs(i*3+j)%3*.8;
    k.box([0xf0e6d0,0xe7d6bb,0xf4efe2][Math.abs(i+j)%3],u,22+tall/2,v,step-.3,tall,9);k.shape(gable,j%2?0x4f4a48:0xc96b3c,u,22+tall,v,step-.1,3,10);
  }
  k.box(0xd9cdb4,8,22.4,0,26,.8,44);k.box(0x2f8fb8,2,23,0,9,.3,38);k.box(0x4f9150,16,23,-8,7,.2,18);k.box(0xc8683f,16,23,11,7,.2,16);
  const c=spot(p,6446,-3319);mass(k,circle(c.x,c.z,33),0,27,{style:k.detail?'band':'punched',wall:0xf4f1e8,glass:0x7f9ca6,floor:5.4,bay:4,roof:0xcfcabb,parapet:1.6});put(k,c,drum,0x3f93b4,0,27.6,0,20,.6,14);put(k,c,drum,0xf4f1e8,0,24,0,35,1.2,35);
  mass(k,p.parts.moi_hyper,0,23,{style:'plain',wall:0xe4e0d2,roof:0x9db8a6,parapet:1.2});
  mass(k,p.parts.moi_podium,0,17,{style:k.detail?'band':'punched',wall:0xe3dccb,glass:0x6f7a7c,floor:k.detail?4.2:8,bay:6,roof:0xa9b295,parapet:1});
  mass(k,p.parts.moi_baybase,0,9,{style:k.detail?'band':'punched',wall:0xe3dccb,glass:0x6f7a7c,floor:4.5,bay:6,roof:0xb1ae9f,parapet:1});
  // Stepped pale-yellow crowns, white piers and grey window strips.
  for(const [i,id] of ['moi_paris','moi_evian','moi_lyon','moi_nice','moi_lourdes'].entries()){
    const s=own(p,id),path=p.parts[id],h=112;
    mass(k,path,17,h-6,{style:'punched',wall:0xf0ece0,glass:0x8796a0,trim:0xdcd6c6,floor:k.detail?3.6:7.2,bay:k.detail?3:6,roof:0xd8d3c2,parapet:1.4});
    walls(path,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let j=0;j<5;j+=k.detail?1:2)f(j%2?0xb9c0c2:0xfaf7ee,(j-2)*len/4.6,(h+11)/2,.2,j%2?2:3,h-23,.9);f(0xfaf7ee,0,h-8,.4,len+1.2,1.4,1.6);f(0xfaf7ee,0,40,.4,len+.8,1.2,1.4);});
    mass(k,turned(s,27,18),h-6,h,{style:k.detail?'band':'punched',wall:0xf7f3e6,glass:0x98a49f,floor:3,bay:4,roof:0xe6dfae,parapet:0});
    if(i%2)put(k,s,dome,0xe9e2b4,0,h,0,14,6,14);else put(k,s,hip,0xe9e2b4,0,h+3,0,20,6,13);
  }
  for(const id of ['moi_manhattan','moi_francisco','moi_monica','moi_miami','moi_hawaii']){
    const path=p.parts[id];
    mass(k,path,9,80,{style:k.detail?'band':'punched',wall:0xf1ede2,glass:0x86a5a4,floor:k.detail?3.5:7,bay:k.detail?3.4:9,roof:0xc3d2c4,parapet:1.8});
    walls(path,(a,b,len,x,z,yaw)=>{if(!k.detail&&len<14)return;const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?11:24)));for(let j=0;j<=n;j++)f(0xfaf7ee,(j/n-.5)*(len-1),45,.3,1.8,70,1);f(0x7fb3a4,0,79,.4,len+.6,1.4,1.4);});
  }
  const f=side(p.path,p,205),g=k.frame(...at(f,0,1.2),f.yaw);g(0xa9543f,0,13,0,30,17,1.8);g(0x8fb7c0,0,12,.8,24,13,.6);g(0xf7f2e4,0,5.4,5,32,.8,10);
  sign(k,f,'MALL OF INDONESIA',19,2.4,'#ffffff',2.4);
}

function mahaka(k,p){
  // Arena box above shops; the hotel's violet bands swell along the front.
  const violet=0x4f55b0;
  mass(k,p.path,0,15,{style:'band',wall:0xe1e4e4,glass:0x65757d,floor:5,bay:5,roof:0xb9bcb7,parapet:1.4});
  const c=spot(p,7497,-3473,p.angle);mass(k,turned(c,66,64),15,21,{style:'plain',wall:0xd8dcdc,roof:0xbac2c4,parapet:0});put(k,c,gable,0xc3cbcd,0,21,0,67,4.6,65);
  if(k.detail)for(let i=0;i<10;i++)k.box(0xced2cf,47,16,-38+i*8,14,.5,5.6);
  const front={x:0,z:43,yaw:0},f=frame(k,front),n=k.detail?18:8,bow=t=>5*(1-t*t),w=92/n;
  for(let i=0;i<n;i++){
    const t=(i+.5)/n*2-1,top=20+4.5*(1-t*t);
    for(let j=0;j<5;j++){const h=(top-5)/5;f(j%2?0xf0f0ec:violet,t*46,5+(j+.28)*h,bow(t)-1,w+.4,h*.58,6);f(j===4?0x9fd2e6:0x2c3870,t*46,5+(j+.78)*h,bow(t)-1.5,w+.4,h*.44,5);if(some(i,j,.55))glow(k,front,t*46,5+(j+.6)*h,bow(t)+1.16,w*.8,h*.32,k.detail?1:3);}
    f(violet,t*46,top+.6,bow(t)-1,w+.4,1.2,6);
  }
  if(k.detail)for(const [i,[u,y]] of [[-30,17],[-20,13],[-8,18],[3,11],[14,16],[24,20],[33,12],[-36,10]].entries())f([0xc4b23a,0xb5374b,0x3f9a5a,0xe6cf3e][i%4],u,y,bow(u/46)+2.6,.5,2.2,2);
  for(const u of [-47,47]){f(violet,u,12.5,1,6,25,8);}
  {const [x,z]=at(front,-47,5.4);wordmark(k,'HS',x,21,z,3,0,'#f3d06a');}
  f(violet,-14,6,12,34,1.6,15);for(const u of [-29,1])f(0x3a3f86,u,2.6,17,2.4,5.2,2.4);k.frame(front.x,front.z,front.yaw,flood)(0xe9c98c,-14,2.6,4.6,40,4.6,.4);
  {const [x,z]=at(front,-14,19.8);wordmark(k,'Hotel Santika',x,6.2,z,1.9,0,'#ffffff');}
  for(const [b,t] of [[122,'MAHAKA SQUARE'],[302,'BRITAMA ARENA'],[32,'BRITAMA ARENA']]){const s=side(p.path,p,b),g=k.frame(...at(s,0,.6),s.yaw);g(0x2a5a9c,0,12,0,40,6,1.2);sign(k,s,t,12,3,'#ffffff',1.5);}
}

function expo(k,p){
  // White main building with red arched roofs, and the barrel halls behind it
  // around the fair ground.
  const red=0xc4392f,rust=0xb46a48,grey=0xb4bab9;
  mass(k,p.path,0,24,{style:'band',wall:0xf3f3f0,glass:0x73848c,floor:4.8,bay:5,roof:0xd6d1b8,parapet:1.6});
  for(const s of [-1,1]){
    const u=s*34;k.box(0xe9e8e2,u,26,-3,36,4,36);k.shape(vault,rust,u,28,-3,37,9,37);
    for(const e of [-1,1])for(let i=0;i<(k.detail?10:5);i++){const n=k.detail?10:5,a=(i+.5)/n*2-1;k.box(red,u+a*18.5,28.2+4.6*Math.sqrt(1-a*a*.96),-3+e*18.9,37/n+.4,1.7,1.2);}
  }
  k.box(0xf4f4f1,0,16,30,13,30,4);
  const f=side(p.path,p,170),b=side(p.path,p,350);
  for(const s of [f,b]){k.frame(...at(s,0,3),s.yaw)(0xe9e9e4,0,5.4,0,40,.8,7);sign(k,s,'JAKARTA INTERNATIONAL EXPO',21,2.6,'#1f4f93',2.6);}
  const hall=(id,h,bays,color,trim=red)=>{
    const path=p.parts[id],s=own(p,id),[,,,w,d]=footprints[id];
    mass(k,path,0,h,{style:'plain',wall:0xe7e7e2,roof:0xc4c6c1,parapet:.6});
    for(let i=0;i<bays;i++){
      const u=((i+.5)/bays-.5)*w*.97,c=Array.isArray(color)?color[i]:color;
      put(k,s,vault,c,u,h,0,d*.96,9,w/bays*.95,pi/2);
      if(trim)for(const e of [-1,1])for(let j=0;j<(k.detail?7:3);j++){const n=k.detail?7:3,a=(j+.5)/n*2-1;put(k,s,box1,trim,u+a*w/bays*.475,h+4.6*Math.sqrt(1-a*a*.95),e*d*.48,w/bays*.95/n+.3,1.3,.9);}
    }
    walls(path,(a,b2,len,x,z,yaw)=>{if(len<14)return;const g=k.frame(x,z,yaw),n=Math.round(len/12);g(trim||0x8f979b,0,h-1,.5,len,1,.9);if(k.detail)for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len;g(0x7f8b91,u,2.8,.25,7,5,.4);if(some(x+i,z,.4))glow(k,{x,z,yaw},u,.5,.6,6.4,4.4,2);}});
  };
  hall('jiexpoHallB',13,3,rust);hall('jxp_b3',13,2,[rust,rust]);hall('jxp_b',13,2,[rust,rust]);
  hall('jxp_c',12,2,grey,0);hall('jxp_c3',12,2,grey,0);
  const d=own(p,'jiexpoHallD');mass(k,p.parts.jiexpoHallD,0,16,{style:'plain',wall:0xe2e4e3,roof:0xb9beba,parapet:.8});put(k,d,gable,0xa9b0ae,-4,16,2,138,4,72);
  mass(k,p.parts.jiexpoHallC,0,10,{style:'band',wall:0xd3d3cc,glass:0x6f7d83,floor:5,roof:0xa4a69f});mass(k,p.parts.jxp_e,0,9,{style:'band',wall:0xdadad3,glass:0x6f7d83,floor:4.5,roof:0xb2b4ad});
  // Fair stalls between the halls.
  for(let i=0;i<9;i++)for(let j=0;j<3;j++){
    if(!k.detail&&(i+j)%2)continue;
    const s=spot(p,1176+j*21+i*4.2,-3916+i*19,-1.4),c=(i+j)%3?0xf6f4ee:0xd8433a;k.frame(s.x,s.z,s.yaw,some(i,j,.5)?flood:0)(0xeceae3,0,1.9,0,13,3.8,13);put(k,s,hip,c,0,5.6,0,15,3.8,15);
  }
}

function mercure(k,p){
  // White balcony slab beside a taller tower with a round stair, then the
  // convention centre with two drum roofs.
  const clay=0xc98a5c;
  mass(k,p.path,0,31,{style:'band',wall:0xf3f3ef,glass:0x7f9298,trim:white,floor:3.4,bay:4,roof:0xc6c8bb,parapet:1.2});
  const long=k.detail?14:6;for(let j=1;k.detail&&j<9;j++)for(let i=0;i<long;i++)k.shape(drum,0xf8f7f3,2+(i+.5)*26/long*(1),j*3.4+.4,-15,26/long*1.2,1,5);
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len<25)return;const f=k.frame(x,z,yaw),n=Math.round(len/5);for(let i=0;k.detail&&i<=n;i++)f(0xffffff,(i/n-.5)*len,16.5,.45,.45,29,1.3);});
  k.box(0xe6e6e0,-10,33,4,62,3.4,9);
  const t=own(p,'mrc_tower');mass(k,p.parts.mrc_tower,0,43,{style:'punched',wall:0xf4f4f0,glass:0x7d9098,trim:0xe3e4df,floor:3.5,bay:3.4,roof:0xbfc2bc,parapet:1.6});
  for(const e of [-1,1]){const [x,z]=at(t,e*25.5,0);k.shape(drum,0xf8f7f3,x,23,z,9.6,46,9.6);for(let j=1;j<11;j+=k.detail?1:3)k.shape(drum,0x9fb0b4,x,4+j*3.7,z,9.9,1.3,9.9);k.shape(drum,0xf8f7f3,x,46.6,z,10.6,1.2,10.6);}
  mass(k,p.parts.mrc_conv,0,15,{style:'plain',wall:0xe9e7df,roof:0xa7a89f,parapet:1.4});
  walls(p.parts.mrc_conv,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0x7f959c,0,4,.2,len-6,6,.4);f(0xb7885c,0,8.4,.8,len,.9,2);});
  for(const [x,z] of [[258,-6552],[274,-6519]]){const s=spot(p,x,z);k.shape(drum,0xefe9da,s.x,16.4,s.z,28,3.4,28);k.shape(cone,0xe0ae72,s.x,20,s.z,28.4,3.8,28.4);}
  mass(k,p.parts.mrc_hall,0,11,{style:'plain',wall:0xd9dcdb,roof:0xb9bebf,parapet:0});
  // Garden restaurants: striped marquee and clay roofs.
  const a=spot(p,170,-6553);k.shape(drum,0xefe6d6,a.x,2.6,a.z,28,5.2,28);
  const n=k.detail?28:14;for(let i=0;i<n;i++){const q=(r,j,y)=>[a.x+r*Math.cos((i+j)/n*2*pi),y,a.z+r*Math.sin((i+j)/n*2*pi)];skin(k,i%2?0xc9473f:0xf6f1e6,[[q(15.6,0,5),q(15.6,1,5)],[q(.4,0,9.6),q(.4,1,9.6)]]);}
  mass(k,p.parts.mrc_c,0,6,{style:'plain',wall:0xefe9dc,roof:clay,parapet:0});put(k,own(p,'mrc_c'),gable,clay,0,6,0,52,4,32);
  mass(k,p.parts.mrc_b,0,7,{style:'plain',wall:0xefe9dc,roof:0xe7e3d8,parapet:.6});k.box(0xf4f2ea,spot(p,134,-6540).x,8,spot(p,134,-6540).z,26,2,24);
  mass(k,p.parts.mrc_d,0,5,{style:'plain',wall:0xe9e2d2,roof:clay});mass(k,p.parts.mrc_e,0,9,{style:'band',wall:0xe9e2d2,glass:0x7d9098,floor:4.5,roof:0xd9b195});
  const f=side(p.path,p,180);k.frame(...at(f,0,6),f.yaw)(0xf3f2ec,0,5,0,30,1,13);
  sign(k,f,'Mercure',28.6,3.4,'#5a2d72',1.8,14);const s=at(t,0,10.8);wordmark(k,'Mercure',s[0],39,s[1],3,t.yaw,'#5a2d72');trees(k,f,8,14,15,8);
}

function discovery(k,p){
  // Three wings with red roofs meet at a bowed front and a round stair tower.
  const red=0xb4463c,blue=0x2f6fc9;
  const wing=(x,z,w,d,a,h)=>{
    const s=spot(p,x,z,a),path=turned(s,w,d);
    mass(k,path,0,h,{style:'punched',wall:0xf1f1ee,glass:0x7fb0c8,trim:0xdddfdc,floor:3.8,bay:4,roof:red,parapet:0});
    walls(path,(q,r,len,cx,cz,yaw)=>{if(len<25)return;const f=k.frame(cx,cz,yaw),n=Math.round(len/8);for(let i=0;i<n;i++)for(let j=1;j<(k.detail?5:2);j++)f(blue,((i+.5)/n-.5)*len,j*3.8+1.6,.12,2.6,2.9,.3);});
    put(k,s,gable,red,0,h,0,w+1.4,4.6,d+2);const n=Math.round(w/9);for(let i=0;i<=n;i++)put(k,s,gable,0xf3efe6,(i/n-.5)*w,h+.35,0,.7,4.8,d+2.2);
    for(let i=0;k.detail&&i<n;i++)put(k,s,box1,0xe9e9e4,((i+.5)/n-.5)*w,h+3.6,0,3,2.2,6);
  };
  mass(k,p.path,0,17,{style:'band',wall:0xefefec,glass:0x86a9b8,floor:4.2,bay:4,roof:0xb3b3ab,parapet:1.4});
  wing(-484,-6128.5,56,17,-.195,20);wing(-407,-6136,55,17,.58,20);wing(-438.5,-6100,34,18,-1.42,20);
  const c=spot(p,-449,-6137),arc=[];for(let i=0;i<=10;i++){const a=.35+i/10*(pi-.7);arc.push(at({...c,yaw:0},31*Math.cos(a),-19*Math.sin(a)));}
  mass(k,vec(arc),17,21,{style:'plain',wall:0xf6f5f1,roof:0xc7c7be,parapet:1.2});
  const t=spot(p,-456,-6111);k.shape(drum,0xe9e8e2,t.x,14,t.z,11,28,11);k.shape(drum,0xc9c8c0,t.x,28.4,t.z,12,1,12);for(let j=1;j<6;j++)k.shape(drum,0x7f9298,t.x,j*4.4,t.z,11.2,1.2,11.2);
  mass(k,turned(spot(p,-437,-6074,-1.42),30,22),0,15,{style:'curtain',glass:0x7fa8b8,trim:0xe9e8e2,floor:4,bay:4,roof:0xdadad2,parapet:1});
  mass(k,p.parts.dsc_hall,0,11,{style:'plain',wall:0xe9e7df,roof:0xa9a89e,parapet:1});put(k,spot(p,-484,-6095,-.24),gable,0xe9e7e0,0,11,0,42,3.4,34);
  mass(k,p.parts.dsc_wing,0,8,{style:'plain',wall:0xefece2,roof:0xe9e7e0,parapet:0});
  const f=side(p.path,p,352),x=at(f,0,3);sign(k,spotFace(p,-449,-6158),'DISCOVERY',13.6,3,'#3b4f63',.4);if(x)k.frame(...at(spotFace(p,-449,-6158),0,4),spotFace(p,-449,-6158).yaw)(0x4a5661,0,5.2,0,34,1,12);
}
const spotFace=(p,x,z)=>spot(p,x,z,.13+pi);

function ecovention(k,p){
  // Column-free hall: broad gable, white on the lobby side, clay-grey behind.
  mass(k,rect(0,-8,98,52),0,15,{style:'plain',wall:0xd9d3c8,roof:0xb7aa9d,parapet:0});
  k.shape(gable,0xf7f6f2,0,15,-8,100,7,54);skin(k,0xb7a99b,[[[-50,15.12,-35.1],[50,15.12,-35.1]],[[-50,22.12,-8.05],[50,22.12,-8.05]]]);
  mass(k,rect(14.5,-39.5,59,11),0,8,{style:'plain',wall:0xe6e0d4,roof:0xb9aea2,parapet:1});
  mass(k,rect(1,32,70,27),0,9,{style:'curtain',glass:0x86a9ab,trim:0xf2f1ec,floor:9,bay:5,roof:0xb7a99b,parapet:1.6});
  walls(rect(0,-8,98,52),(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=Math.round(len/9);for(let i=0;i<n;i++)if(some(x+i,z,.5))glow(k,{x,z,yaw},((i+.5)/n-.5)*len,11.4,.16,6,1.8,2);for(let i=0;i<=n;i++)f(0xf2f1ec,(i/n-.5)*len,7.5,.3,.8,15,1);});
  glow(k,{x:1,z:45.5,yaw:0},0,.8,.3,68,6.6,14);
  for(const s of [-1,1])glow(k,{x:1+s*35,z:32,yaw:s*pi/2},0,.8,.3,25,6.6,5);
  for(let i=0;k.detail&&i<7;i++)k.box(0xf2f1ec,-33+i*11.4,9.9,32,.6,.6,27);
  const f={x:1,z:46.4,yaw:0};k.box(0xf2f1ec,1,7.6,48,44,.8,7);for(const u of [-18,-6,8,20])k.box(0xd9d9d2,u,3.6,50.6,.7,7.2,.7);
  wordmark(k,'ECOVENTION',1,19.4,19.3,4.4,0,'#3f8a4a');sign(k,f,'ECOVENTION ANCOL',9.6,2,'#2f7a40',.6);trees(k,f,5,16,8,8);
}

function beachCity(k,p){
  // Winding white terraces with a black-roofed arena in the middle.
  const S=(x,z,a=0)=>spot(p,x,z,a),deck=0x9c988c;
  mass(k,p.path,0,5.4,{style:'curtain',glass:0x7d9298,trim:0xe9e6dc,floor:5.4,bay:6,roof:deck,parapet:0});
  for(let i=0;i<3;i++)mass(k,grow(p.path,i%2?.2:-.8),5.4+i*4.6,10+i*4.6,{style:i===1&&!k.detail?'punched':'band',wall:0xf2f0e9,glass:0x6f838a,floor:4.6,bay:k.detail?6:16,roof:deck,parapet:1.2});
  const c=S(2539,-7010,.38);mass(k,turned(c,96,60),19,31,{style:'plain',wall:0xeceae3,roof:0x26262a,parapet:1.6});put(k,c,box1,0x1f1f23,4,32.2,0,82,.5,54);put(k,c,box1,0xf6f5f0,-43,32.6,0,8,1.4,56);
  for(const [x,z,d] of [[2488,-7064,34],[2567,-7076,38]]){const s=S(x,z);k.shape(octagon,0xe4ded0,s.x,21.6,s.z,d,5,d);k.shape(octagon,0xc9bda6,s.x,24.4,s.z,d+2,.8,d+2);k.shape(new8,0xd5c9b2,s.x,27.4,s.z,d+1,5.4,d+1);}
  for(const [x,z,w,d,a,h] of [[2614,-7052,42,50,.5,6],[2472,-6980,28,27,.45,5]]){const s=S(x,z,a);mass(k,turned(s,w,d),19,19+h,{style:'plain',wall:0xe9e5da,roof:0xcabfa8,parapet:0});put(k,s,gable,0xd2c8b3,0,19+h,0,w+1,2.4,d+1);}
  put(k,S(2519,-7081,.35),vault,0xf4efe2,0,19.5,0,38,9,15);
  const ramp=S(2660,-7033);for(let i=0;i<4;i++){k.shape(drum,0xe3dfd3,ramp.x,3+i*4.8,ramp.z,28,1.1,28);k.shape(drum,0xb9b4a6,ramp.x,1.4+i*4.8,ramp.z,12,3.4,12);}
  for(const [b,u] of [[160,0],[338,0]]){const f=side(p.path,p,b);sign(k,f,'ANCOL BEACH CITY',16.4,3.4,'#2f7fae',1.4,u);}
  wordmark(k,'BEACH CITY INTERNATIONAL STADIUM',...((s)=>[s[0],26,s[1]])(at(c,0,30.4)),3,c.yaw,'#3a3f46');
}

// Centre line of the street circuit, in map metres.
const lap=new THREE.CatmullRomCurve3([[2634,-6931],[2740,-6933],[2852,-6938],[2878,-6947],[2876,-6964],[2832,-7016],[2794,-7055],[2787,-7097],[2805,-7141],[2832,-7161],[2860,-7149],[2881,-7088],[2891,-7016],[2925,-6962],[2951,-6930],[2973,-6938],[2967,-6996],[2951,-7141],[2924,-7176],[2865,-7197],[2832,-7183],[2792,-7151],[2740,-7131],[2687,-7118],[2662,-7102],[2660,-7084],[2687,-7063],[2712,-7050],[2710,-7029],[2680,-7006],[2634,-6976],[2588,-6955],[2535,-6941],[2456,-6939],[2412,-6952],[2394,-6980],[2386,-7026],[2364,-7048],[2334,-7036],[2310,-6980],[2296,-6935],[2311,-6911],[2360,-6909],[2456,-6917],[2560,-6923]].map(([x,z])=>new THREE.Vector3(x,0,z)),true,'centripetal').getSpacedPoints(320);
function circuit(k,p){
  // Asphalt ribbon between blue and white barriers, pit row and grandstands.
  const step=k.detail?1:3,pts=[];for(let i=0;i<=320;i+=step)pts.push(lap[Math.min(i,320)]);
  const line=(o,y)=>pts.map((q,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],d=Math.hypot(b.x-a.x,b.z-a.z),[x,z]=local(p,q.x-(b.z-a.z)/d*o,q.z+(b.x-a.x)/d*o);return [x,y,z];});
  skin(k,0x4d4a4a,[line(-6,1.5),line(6,1.5)]);
  for(const s of [-1,1]){skin(k,0xe9ebec,[line(s*5.5,1.7),line(s*4.9,1.7)]);skin(k,0x2f74bd,[line(s*6.6,0),line(s*6.6,2.2)]);skin(k,0xf0f1f0,[line(s*6.6,2.2),line(s*7.2,3)]);}
  const S=(x,z,a)=>spot(p,x,z,a);
  for(const [x,z,w,d,a] of [[2682,-6896,48,24,.06],[2789,-6903,84,18,.06],[2887,-7140,80,13,-.98],[2931,-6990,52,15,-.95],[2703,-7153,44,14,.45]]){
    const s=S(x,z,a);frame(k,s)(0xe9ebec,0,2.6,0,w,5.2,d);put(k,s,gable,0xfafaf8,0,5.2,0,w+1,3.2,d+1);if(k.detail)for(let i=1;i<w/8;i++)put(k,s,box1,0xbfc6ca,i*8-w/2,2.6,0,.3,5.2,d+.3);
  }
  // Pit building faces the start; steel stands look into the infield.
  const pit=S(2752,-6966,.045),b=frame(k,pit);b(0xdfe2e3,0,2.4,0,178,4.8,10);b(0xfafaf8,0,8.4,0,180,.8,13);for(let i=0;i<(k.detail?30:9);i++){const n=k.detail?30:9;b(i%2?0xf0a03a:0x2f74bd,((i+.5)/n-.5)*176,5.6,3,176/n-.6,1.6,4);b(0xc9ced1,((i+.5)/n-.5)*176,6.4,-5,.4,4,.4);}
  glow(k,pit,0,.8,5.2,170,3.2,30);
  for(const [x,z,w,a] of [[2913,-7055,80,-1.5],[2768,-7098,46,1.3]]){const s=S(x,z,a),g=frame(k,s);for(let i=0;i<5;i++)g(i%2?0x9fa8ad:0x7f8a90,0,1+i*.9,-4+i*2.2,w,.5,2.2);for(let i=0;k.detail&&i<w/8;i++)g(0x6f7a80,i*8-w/2+4,2.4,5.2,.3,4.8,.3);}
  for(const [x,z,a,text] of [[2640,-6931,pi/2,'JAKARTA E-PRIX'],[2700,-7056,-1,'JAKARTA E-PRIX']]){const s=S(x,z,a),g=frame(k,s);for(const u of [-8,8])g(0x2456a6,u,4,0,1.4,8,1.4);g(0x2456a6,0,8.2,0,17.4,2.4,1.4);for(const e of [0,pi]){const [cx,cz]=at(s,0,e?-1:1);wordmark(k,text,cx,8.2,cz,1.6,s.yaw+e,'#ffffff');}}
  put(k,S(2884,-6941,0),drum,0x53a8c4,0,1,0,20,.6,22);put(k,S(2960,-6917,0),box1,0xb8527a,0,1,0,40,.6,14);
}
const onTrack=(u,v)=>lap.some(q=>Math.hypot(q.x-footprints.jiec[0]-u,q.z-footprints.jiec[1]-v)<9);

function gate(k,p){
  // Wavy white canopy over the ticket lanes, tied to crossing blue arches.
  const n=k.detail?50:26,y=(u,v)=>7.4+1.3*Math.abs(Math.cos((u+34)/42*pi*4.5))+1.2*(1-(v/16)**2);
  skin(k,0xf6f5ee,[-1,-.5,0,.5,1].map(s=>Array.from({length:n+1},(_,i)=>{const u=-35+i/n*44,v=s*(15.4-1.8*Math.abs(Math.sin((u+34)/42*pi*4.5)));return [u,y(u,v),v];})));
  for(let i=0;i<9;i++)for(const s of [-1,1])k.light(0xffdca0,-33+i*5,y(-33+i*5,s*14)-.7,s*13.6,3.2,.22,.5);
  k.box(0xf0ede4,22,4.2,3,24,8.4,24);k.box(0xd7a47e,22,8.8,3,25.6,.9,25.6);k.box(0x5a87a8,22,4,15.3,18,4.4,.3);glow(k,{x:22,z:15.45,yaw:0},0,1.9,.18,17.4,4,5);
  const arch=(a,b,h,r)=>{const s=k.detail?18:8,q=(t,o)=>[a[0]+(b[0]-a[0])*t,.4+(h-o)*Math.sin(t*pi),a[1]+(b[1]-a[1])*t];for(let i=0;i<s;i++){for(const o of [0,2.2])k.beam(0x3a5fa8,q(i/s,o),q((i+1)/s,o),r);if(k.detail)k.beam(0x5b7cbc,q((i+.5)/s,0),q((i+(i%2?1:0))/s,2.2),r*.5);}};
  const L=(x,z)=>local(p,x,z);
  arch(L(-254,-5749),L(-203,-5789),21,.42);arch(L(-256,-5783),L(-204,-5757),19,.42);arch(L(-216,-5792),L(-206,-5755),15,.36);
  for(let i=0;i<6;i++){
    const u=-33+i*7.6;k.shape(pole,0xe9e9e4,u,4,12,.4,8,.4);k.shape(pole,0xe9e9e4,u,4,-12,.4,8,.4);
    if(i<5){k.box(0xf2efe4,u+1.4,1.7,0,1.8,3.2,4);k.box(0x3a86b8,u+1.4,2.2,.1,1.9,1.1,3.4);k.light(0xffc46a,u+1.4,3.5,0,2.4,.4,5);}
  }
  wordmark(k,'ANCOL',-13,13.4,14.6,5.4,0,'#e8503a');wordmark(k,'TAMAN IMPIAN',-13,10.2,15.8,1.7,0,'#2f6fb0');wordmark(k,'SELAMAT DATANG',22,6.8,15.7,1.4,0,'#2f6fb0');
}

function symphony(k,p){
  // Weathered timber-like rocks rise to one side behind the climbing letters.
  const tones=[0xa07a56,0x8d6a4a,0xb38c64],n=k.detail?26:13;
  for(let i=0;i<n;i++){
    const t=i/(n-1),u=-15+t*32,h=5+9.5*t**1.15+(i*7%5)*.55-(t>.93?4:0),w=32/n*1.7;
    k.shape(flat7,tones[i%3],u,h/2,-1-(i%3)*.9,w,h,2.6+i%2);if(k.detail)k.shape(flat7,tones[(i+1)%3],u+.5,h*.36,.4,w*.7,h*.72,1.6);
  }
  const row=(text,u0,y0,s0,s1,rise,gap)=>{let u=u0;[...text].forEach((ch,i)=>{const s=s0+(s1-s0)*i/(text.length-1);if(ch!==' '){wordmark(k,ch,u,y0+rise*(u-u0)+s*.4,3+(i%2)*.2,s,0,'#f7f7f4');}u+=s*gap;});};
  row('SYMPHONY',-15,5.4,3,4.8,.27,.9);row('OF THE',-14.4,2,2.2,2.5,.05,.66);row('SEA',-1,2.6,4.6,5.4,.12,.84);
  for(let i=0;i<(k.detail?16:7);i++)k.shape(rock,i%2?0xb3b1a8:0x9c9b94,-24+i*3.1*(k.detail?1:2.2),.6,3.8+i%3*.7,3+i%3,1.8,2.2);
  for(let i=0;k.detail&&i<26;i++)shrub(k,-26+i*2,.2,5.4-(i%4)*.3-(i%5?0:9),1.6);
  for(let i=0;i<6;i++)k.light(0xffcf8a,-14+i*6,.7,6.4,.6,.5,.4);
  for(const u of [-22,-19,20,24])k.shape(pole,0x4f7f43,u,1.8,3,.5,3.6,.5);
}
const flat7=new THREE.CylinderGeometry(.34,.5,1,7);

function grandMercure(k,p){
  // Black glass L with grey side fins and an orange frame on the roof.
  const dark=0x2b333b;
  mass(k,grow(p.path,.6),0,10,{style:'curtain',glass:0x4a5158,trim:0x2a2f34,floor:5,bay:4,roof:0x4b5054,parapet:1});
  mass(k,p.path,10,84,{style:'curtain',glass:0x3a4854,trim:dark,floor:3.7,bay:3.2,roof:0x777b7d,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<18)return;
    const f=k.frame(x,z,yaw);
    for(const s of [-1,1])for(let j=0;j<3;j++)f(j%2?0x9aa0a4:0xb4b8ba,s*(len/2-1.6),24+j*24,.5,3.4,21,1.6);
    f(dark,0,80,.3,len,7,.8);for(let i=0;i<3;i++)f(0xe3a04a,(i-1)*len*.27,34+i%2*18,.4,.7,26,.8);
    if(k.detail)for(let j=0;j<18;j++)for(let i=0;i<5;i++)if((i*3+j*5)%4===0)k.frame(x,z,yaw,true)(0xf3c56a,(i-2)*len*.16,14+j*3.7,.16,1.8,1.5,.1);
    sign(k,{x,z,yaw},'GRAND MERCURE',80.4,2.3,'#ffffff',.9);
  });
  const c={x:-20,z:-6,yaw:0},g=frame(k,c);
  mass(k,rect(-20,-6,17,20),84,90,{style:'curtain',glass:0x3a4854,trim:dark,floor:3,bay:4,roof:0x6d7173,parapet:0});
  for(const s of [-1,1])for(const t of [-1,1])g(0xe2672c,s*9,92,t*10,1.4,16,1.4);for(const t of [-1,1])g(0xe2672c,0,99.4,t*10,19.4,1.4,1.4);for(const s of [-1,1])g(0xe2672c,s*9,99.4,0,1.4,1.4,20);g(0xf0803a,0,99.7,0,18,.5,19);
  const f=side(p.path,p,80);k.frame(...at(f,0,5),f.yaw)(0x2a2f34,0,6,0,22,1,11);trees(k,f,4,9,14,8);
}

const office='Jakarta · Perkantoran',mall='Jakarta · Pusat belanja',culture='Jakarta · Seni dan sejarah',stay='Hotel dan resor',ancol='Ancol';
// Rows as in bumn/index.js, with the kind and menu group of each place.
export const rows=[
  {id:'velodrome',group:culture,name:'Jakarta International Velodrome · Rawamangun',kind:'culture',h:30,pad:20,draw:velodrome,view:{zoom:240,bearing:36,pitch:30}},
  {id:'ramlieMusofa',plan:'mfa_main',group:culture,name:'Masjid Ramlie Musofa · Danau Sunter',kind:'culture',h:38,draw:musofa,view:{zoom:92,bearing:-14,pitch:24}},
  {id:'akbarKemayoran',plan:'akb_main',group:culture,name:'Masjid Akbar Kemayoran',kind:'culture',h:29,draw:akbar,view:{zoom:112,bearing:55,pitch:36}},
  {id:'menaraKemayoran',plan:'atc_tower',group:culture,name:'Menara ATC Bandara Kemayoran',kind:'landmark',h:33,pad:6,draw:tower,view:{zoom:78,bearing:40,pitch:20}},
  {id:'wismaAtlet',plan:'atl_nine',group:mall,name:'Wisma Atlet Pademangan · Kemayoran',kind:'apartments',h:90,parts:['atl_eight','atl_ten'],draw:village,view:{zoom:330,bearing:-25,pitch:30}},
  {id:'menaraJakarta',plan:'mjk_mall',group:mall,name:'Menara Jakarta · K Mall Kemayoran',kind:'mall',h:216,parts:['mjk_fortune','mjk_equinox','mjk_breeze','mjk_celestial','mjk_destiny','mjk_azure'],draw:menara,view:{zoom:470,bearing:170,pitch:26}},
  {id:'mallSummareconMallKelapaGading',plan:'smkg_main',group:mall,name:'Summarecon Mall Kelapa Gading',kind:'mall',h:92,parts:['smkg_summit','smkg_harris','smkg_pop'],draw:gading,view:{zoom:430,bearing:-120,pitch:38}},
  {id:'laPiazza',plan:'piz_main',group:mall,name:'La Piazza · Kelapa Gading',kind:'mall',h:20.5,parts:['piz_food'],draw:piazza,view:{zoom:205,bearing:-62,pitch:38}},
  {id:'artha',group:mall,name:'Artha Gading Mall',kind:'mall',h:45,draw:artha,view:{zoom:330,bearing:70,pitch:32}},
  {id:'moi',group:mall,name:'Mall of Indonesia · Kelapa Gading',kind:'mall',h:119,parts:['moi_paris','moi_evian','moi_lyon','moi_nice','moi_lourdes','moi_podium','moi_manhattan','moi_francisco','moi_monica','moi_miami','moi_hawaii','moi_hyper','moi_baybase'],draw:moi,view:{zoom:430,bearing:-28,pitch:38}},
  {id:'mahakaSquare',plan:'mhk_main',group:mall,name:'Mahaka Square · BritAma Arena',kind:'mall',h:27,draw:mahaka,view:{zoom:185,bearing:-20,pitch:30}},
  {id:'jiexpoHallA',group:culture,name:'Jakarta International Expo',kind:'culture',h:36,parts:['jiexpoHallB','jiexpoHallC','jiexpoHallD','jxp_b3','jxp_b','jxp_c','jxp_c3','jxp_e'],draw:expo,view:{zoom:430,bearing:160,pitch:38}},
  {id:'grandMercureKemayoran',plan:'gmk_main',group:stay,name:'Grand Mercure Jakarta Kemayoran',kind:'hotel',h:101,draw:grandMercure,view:{zoom:200,bearing:120,pitch:22}},
  {id:'mercureAncol',plan:'mrc_main',group:ancol,name:'Mercure Hotel Ancol',kind:'hotel',h:48,parts:['mrc_tower','mrc_conv','mrc_hall','mrc_a','mrc_b','mrc_c','mrc_d','mrc_e'],draw:mercure,view:{zoom:270,bearing:160,pitch:32}},
  {id:'discoveryAncol',plan:'dsc_main',group:ancol,name:'Discovery Hotel Ancol',kind:'hotel',h:30,parts:['dsc_hall','dsc_wing'],draw:discovery,view:{zoom:190,bearing:155,pitch:34}},
  {id:'ecovention',plan:'ecv_main',group:ancol,name:'Ecovention Ancol',kind:'culture',h:23,draw:ecovention,view:{zoom:160,bearing:25,pitch:30}},
  {id:'beachCity',plan:'abc_main',group:ancol,name:'Ancol Beach City · Beach City International Stadium',kind:'mall',h:34,draw:beachCity,view:{zoom:290,bearing:20,pitch:36}},
  {id:'jiec',group:ancol,name:'Sirkuit Formula E Jakarta · Ancol',kind:'culture',h:10.5,keep:onTrack,draw:circuit,view:{zoom:640,bearing:0,pitch:52}},
  {id:'gerbangAncol',plan:'gat_main',group:ancol,name:'Gerbang Utama Ancol',kind:'landmark',h:22.5,pad:10,draw:gate,view:{zoom:105,bearing:-15,pitch:22}},
  {id:'symphonySea',group:ancol,name:'Symphony of the Sea · Ancol',kind:'landmark',h:17,keep:(u,v)=>Math.abs(u)<32&&v>0&&v<44,draw:symphony,view:{zoom:52,bearing:26,pitch:18}}
];
