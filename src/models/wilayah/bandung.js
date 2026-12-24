import * as THREE from 'three';
import { grow, mass, rect, vec, walls } from '../bumn/kit.js';
import { at, glaze, local, shrub, sign, soft, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { gable } from '../roofs.js';
import { circle, columns, embankment, facet, hipped, pitched, raised, round, row, slab, spot, steps, wall } from '../kawasan/bogor.js';

// Landmarks of Bandung and the Whoosh stations after photos and satellite
// imagery. Outlines are from OpenStreetMap; most heights are estimates.
export const plans={
  sate:[86727.0,79751.0,0.0,116.0,78.0,20.0,[[-58.0,39.0,-58.0,-39.0,58.0,-39.0,58.0,39.0]]],
  raya:[85336.3,81851.7,1.1958,104.1,100.3,5,[[-32.8,-49.8,11.9,-50.2,12.8,16.5,51.5,16.6,52.0,50.2,-51.7,50.2,-52.0,17.1,-31.9,16.9]]],
  merdeka:[85706.7,81789.3,1.2465,63.1,41.1,5,[[27.9,-15.1,31.6,14.4,17.8,15.9,15.6,20.4,13.1,20.5,10.0,20.4,6.8,18.3,-11.1,20.5,-16.7,18.7,-20.8,15.7,-23.4,11.5,-28.4,-5.0,-31.6,-10.8,-29.9,-15.1,-30.5,-16.8,-13.7,-20.5,-7.4,3.7,1.3,2.0,0.7,-9.1,21.9,-12.5,21.9,-14.4]]],
  merdekaHall:[85675.7,81774.3,1.4434,75.8,40.6,5,[[36.9,-20.3,37.9,20.3,27.2,19.9,27.6,-4.7,12.1,-5.1,11.7,10.5,-37.6,10.2,-37.9,-20.3]]],
  homann:[85795.3,81867.5,-0.0508,81.5,26.7,15,[[40.7,-12.6,40.3,13.4,-29.4,9.8,-29.3,13.4,-35.2,13.1,-34.8,10.1,-40.7,9.8,-40.4,-6.1,8.5,-3.3,8.3,-6.8,32.2,-5.7,33.0,-13.4]]],
  stasiunBdg:[84905.0,81020.0,-0.045,200.0,124.0,14.0,[[-100.0,62.0,-100.0,-62.0,100.0,-62.0,100.0,62.0]]],
  tsm:[88657.1,82179.0,1.1028,225.5,195.1,5,[[-67.1,-27.2,35.7,-57.2,43.1,-31.0,47.5,-32.6,40.7,-59.1,47.3,-61.7,61.9,-87.7,95.8,-97.6,112.8,-88.8,112.8,82.1,63.8,97.6,41.9,22.8,24.9,12.8,-21.1,30.0,-17.3,44.1,-75.9,65.1,-96.7,70.9,-111.2,69.6,-112.8,40.5,-80.4,34.1,-80.2,29.3,-77.8,23.5,-71.5,20.3,-64.4,20.0,-56.2,23.2,-52.3,21.9]]],
  tsmEast:[88703.0,82290.0,1.3454,273.0,102.3,5,[[119.1,-51.2,133.1,-37.3,136.5,40.5,111.9,41.2,65.1,47.7,-61.6,51.2,-61.9,47.0,-118.7,49.7,-136.5,-27.9,-135.6,-31.8,-131.0,-38.3,-114.6,-51.2,-109.8,-51.1,-53.5,-34.7,-26.7,-28.7,-13.0,-23.9,8.6,-24.6,70.6,-30.9,70.3,-45.5]]],
  tsmSouth:[88683.3,82378.8,-0.1605,106.5,92.9,5,[[53.2,-46.5,52.3,-26.0,48.1,-25.9,46.6,46.5,-25.1,45.5,-35.2,42.4,-41.4,37.5,-53.2,20.3,-52.8,15.4,-35.8,-32.0]]],
  transHotel:[88655.9,82453.0,-0.1784,84.7,61.2,74,[[-35.0,28.8,-39.2,25.9,-42.0,20.5,-42.3,15.1,-38.4,3.7,-30.5,-6.1,-26.2,-9.3,-14.8,-13.1,-8.7,-19.0,-5.0,-25.7,-4.1,-30.6,42.3,-30.6,22.3,29.2,-7.1,19.6,-18.8,28.3,-23.9,30.4,-28.7,30.6]]],
  jabbar:[96140.0,84792.0,-0.434,190.0,112.0,45.0,[[-95.0,56.0,-95.0,-56.0,95.0,-56.0,95.0,56.0]]],
  gbla:[97049.0,85822.0,1.5708,306.0,232.0,40.0,[[-153.0,116.0,-153.0,-116.0,153.0,-116.0,153.0,116.0]]],
  aulaBarat:[85736.2,78624.3,0.026,62.0,38.0,16.0,[[-31.0,19.0,-31.0,-19.0,31.0,-19.0,31.0,19.0]]],
  aulaTimur:[85872.2,78615.7,0.0,66.0,36.0,16.0,[[-33.0,18.0,-33.0,-18.0,33.0,-18.0,33.0,18.0]]],
  monju:[86700.0,78722.0,0.0,84.0,84.0,36.0,[[-42.0,42.0,-42.0,-42.0,42.0,-42.0,42.0,42.0]]],
  geologi:[87025.0,79515.0,0.01,137.0,100.0,17.0,[[-68.5,50.0,-68.5,-50.0,68.5,-50.0,68.5,50.0]]],
  isola:[84020.0,75168.0,0.0,38.0,34.0,20.0,[[-19.0,17.0,-19.0,-17.0,19.0,-17.0,19.0,17.0]]],
  bosscha:[86421.0,71110.0,0.0,20.0,20.0,14.0,[[-10.0,10.0,-10.0,-10.0,10.0,-10.0,10.0,10.0]]],
  pusdai:[87514.5,79467.1,1.1638,132.1,110.5,5,[[58.5,-20.9,59.1,-7.6,64.1,-7.8,66.0,54.7,39.3,55.3,37.8,-0.3,33.0,0.4,32.0,-24.3,23.8,-24.0,24.6,10.6,19.5,10.8,19.3,19.3,14.3,19.5,13.7,10.7,-18.8,11.1,-18.7,14.3,-31.1,15.2,-31.2,10.7,-49.4,11.4,-49.2,31.4,-66.0,30.9,-66.0,1.1,-60.2,1.2,-61.6,-28.6,-64.7,-28.5,-65.6,-42.4,-58.7,-53.1,-1.2,-55.3,5.2,-43.2,11.0,-43.1,12.0,-30.6,53.2,-31.5,54.0,-20.9]]],
  pasupati:[85309.0,79410.0,0.54,8.0,8.0,50.0,[[-4.0,4.0,-4.0,-4.0,4.0,-4.0,4.0,4.0]]],
  whooshHalim:[5462.7,7132.2,0.2349,440.0,84.0,32.0,[[-220.0,42.0,-220.0,-42.0,220.0,-42.0,220.0,42.0]]],
  whooshKarawang:[42481.1,20283.4,-0.7468,370.0,44.0,24.0,[[-185.0,22.0,-185.0,-22.0,185.0,-22.0,185.0,22.0]]],
  whooshPadalarang:[73251.1,73063.3,-0.7332,330.0,44.0,24.0,[[-165.0,22.0,-165.0,-22.0,165.0,-22.0,165.0,22.0]]],
  whooshTegalluar:[97342.5,86511.3,0.505,470.0,52.0,26.0,[[-235.0,26.0,-235.0,-26.0,235.0,-26.0,235.0,26.0]]],
  karawangHall:[42519.9,20255.4,-0.7426,160.4,41.6,11,[[-75.8,20.8,-80.2,-20.8,80.2,-20.8,76.6,20.1]]],
  padalarangHall:[73177.8,73051.4,-0.7484,127.2,49.8,11,[[-63.6,24.9,-63.6,-24.9,63.6,-24.9,62.8,24.9]]],
  tegalluarHall:[97400.6,86544.6,0.5038,169.8,63.4,5,[[84.6,-31.7,84.9,31.7,-84.6,31.7,-84.9,-31.7]]],
  halimHall:[5615.6,7171.3,0.2279,65.9,34.5,5,[[-33.0,17.2,-32.9,-17.2,32.3,-17.2,33.0,1.1,0.6,17.2]]],
  sabuga:[85590.7,77942.1,-0.9441,158.7,141.1,5,[[-62.5,63.0,-52.2,70.5,-42.7,58.3,-17.6,69.3,-7.8,70.5,6.3,70.5,23.1,66.6,39.0,58.0,45.9,52.1,51.6,45.1,61.7,52.0,68.8,51.5,75.9,46.9,78.3,44.2,79.4,40.0,77.6,31.7,74.8,27.7,76.9,25.0,70.3,20.4,67.0,26.5,59.3,35.4,9.3,-2.9,9.2,-7.0,5.8,-12.0,12.3,-21.1,15.4,-19.1,21.3,-27.0,11.5,-34.5,5.8,-26.8,8.0,-24.9,0.3,-15.1,-7.9,-18.5,-11.4,-16.6,-59.7,-53.1,-55.0,-60.1,-68.9,-70.5,-75.2,-65.8,-77.4,-59.3,-75.9,-50.1,-67.9,-42.9,-74.3,-31.2,-78.1,-18.4,-79.4,-2.5,-78.4,9.4,-75.2,22.4,-66.7,36.6,-53.6,49.8]]],
  pvj:[84211.9,78241.3,-1.5399,424.5,169.0,5,[[104.5,-84.3,-61.8,-78.6,-61.0,-25.1,-127.7,-24.2,-127.1,5.1,-161.1,-17.4,-169.7,-5.3,-212.2,28.1,-175.4,80.7,-154.9,84.5,-149.7,79.8,-151.8,74.1,-144.3,70.0,-119.9,68.7,-45.9,74.8,-1.5,75.0,14.5,71.8,31.4,71.8,49.4,73.4,68.9,80.3,97.9,83.0,206.6,84.5,206.2,44.9,212.2,44.7,210.8,-38.9,186.9,-38.0,185.0,-84.5]]],
  ciwalk:[85232.0,78803.5,1.2204,314.1,182.7,5,[[-157.0,-85.3,-138.3,-23.9,-128.8,-21.9,-119.9,9.2,-111.0,28.4,-40.8,42.0,-42.8,59.1,23.4,68.3,66.1,80.2,82.5,91.4,88.2,91.1,95.3,85.1,136.0,26.6,147.4,6.6,157.0,-28.2,150.0,-43.8,149.1,-59.9,150.5,-91.4,91.4,-67.1,83.6,-59.6,27.0,-35.3,11.2,-38.4,-37.5,-60.5,-139.5,-91.4]]],
  bip:[85905.5,80406.0,-1.5627,160.6,121.0,5,[[72.5,60.5,72.9,0.9,80.3,0.8,80.3,-20.8,64.5,-21.2,64.6,-54.7,60.0,-54.7,49.2,-60.3,44.2,-59.9,39.3,-58.0,35.3,-54.8,29.2,-55.3,24.2,-60.5,6.7,-51.5,8.5,-48.1,1.4,-48.2,-60.4,-25.4,-60.6,-22.4,-65.3,-22.8,-64.1,12.6,-73.5,12.8,-73.2,40.8,-80.3,41.7,-79.9,60.5]]],
  paskal:[84013.6,81161.9,-0.1098,212.2,130.4,5,[[106.1,-60.0,18.1,-61.2,18.1,-64.9,9.8,-65.2,5.8,-65.2,5.8,-61.5,-102.5,-65.2,-102.7,-40.5,-97.7,-40.9,-97.1,20.1,-106.1,46.0,-105.5,54.7,-99.9,54.6,-99.2,65.2,-78.5,63.9,-58.2,52.2,-20.8,57.8,23.0,55.3,90.4,45.3,105.0,38.6,104.7,3.8]]],
  katedral:[85830.6,81096.8,-0.0781,53.9,22.7,5,[[-20.0,11.3,22.2,11.3,22.2,4.8,26.8,1.7,27.0,-3.1,24.1,-6.5,10.9,-6.5,10.9,-11.3,-26.9,-11.3,-27.0,6.2,-20.0,6.2]]],
  biBandung:[85709.1,81086.1,-0.3465,107.9,79.7,5,[[7.3,8.0,18.4,39.8,52.5,27.9,41.3,-4.3,35.6,-2.3,33.9,-7.1,53.9,-14.2,44.9,-39.8,19.2,-30.8,17.6,-35.6,5.6,-31.4,7.0,-27.2,-16.2,-19.1,-20.0,-30.1,-29.4,-26.8,-34.0,-39.8,-53.9,-32.9,-49.5,-20.1,-52.5,-19.1,-50.6,-13.8,-52.2,-13.3,-49.3,-4.9,-48.0,-5.3,-45.9,0.6,-43.9,-0.2,-39.1,13.4,-18.6,6.3,-13.3,21.4,2.8,15.8,-1.3,4.1,12.1,-0.7,14.3,5.5]]],
  pasarBaru:[85060.9,81392.9,-0.0942,120.6,101.0,5,[[-60.3,-50.5,-48.6,47.1,-36.7,50.5,-37.6,30.4,40.3,50.5,42.9,40.9,58.5,39.4,60.3,-50.5]]],
  siliwangi:[86810.3,80608.3,1.3377,204.1,148.1,5,[[76.3,-57.0,68.4,-60.3,50.2,-63.6,50.2,-65.8,24.7,-66.2,24.7,-73.8,-21.7,-74.1,-21.7,-67.9,-49.3,-68.2,-49.4,-64.6,-55.5,-64.5,-67.0,-62.2,-73.8,-59.7,-82.5,-54.3,-88.5,-48.3,-97.8,-29.4,-100.7,-16.4,-102.1,-5.4,-100.9,8.4,-98.7,22.2,-93.7,35.0,-87.7,43.8,-75.7,54.7,-67.2,59.9,-46.8,67.4,-46.8,74.1,46.7,74.1,46.7,66.7,66.2,61.9,80.0,55.4,88.1,47.1,97.1,33.1,100.8,20.8,102.1,4.4,101.5,-11.4,98.5,-27.8,94.9,-37.2,84.0,-51.1]]],
  unpadHukum:[86547.0,79919.6,1.0772,120.8,52.9,5,[[-60.4,-15.6,-39.3,25.1,-5.8,6.8,5.8,26.5,25.7,20.2,46.9,20.4,55.6,19.0,60.4,-20.1,17.8,-26.5,-16.7,-26.5,-40.7,-22.1]]],
  tult:[87759.4,87078.2,-0.5854,64.1,63.8,5,[[-21.0,24.5,-12.7,29.5,-3.3,31.9,6.5,31.4,15.6,28.0,23.4,22.0,29.0,14.0,32.0,4.7,32.0,-5.0,29.2,-14.3,23.7,-22.3,15.4,-28.6,5.5,-31.9,-4.9,-31.9,-14.9,-28.6,-23.2,-22.3,-29.2,-13.6,-32.0,-3.6,-31.5,6.9,-27.7,16.5]]],
  telkomHall:[88078.8,87373.8,0.9197,91.2,64.1,5,[[-12.9,-26.4,-42.8,-14.1,-45.6,-5.8,-45.5,0.3,-41.6,10.1,-36.7,16.1,-9.6,28.8,40.0,32.0,43.6,19.8,45.6,3.4,45.6,-10.6,43.8,-22.0,39.6,-32.0,9.5,-30.8]]],
  ikeaBdg:[69847,75801,0,162,112,5,[[-81,-56,81,-56,81,56,-81,56]]],
  royale:[85829.5,81215.8,-0.1244,82.3,80.5,5,[[-38.5,-38.2,-40.7,-35.3,-41.1,-26.0,-35.6,-8.2,-1.2,-8.4,-1.2,-10.4,15.3,-10.6,15.7,19.0,18.1,19.2,15.5,37.5,24.2,40.2,26.3,35.0,37.6,32.6,41.1,17.8,38.9,17.4,38.0,-34.2,32.2,-34.0,32.6,-40.2,-34.2,-40.2]]],
  gasibu:[86721.8,79486.8,-1.5576,148.5,68.9,5,[[-72.8,12.6,-66.3,23.0,-60.9,28.3,-46.8,34.4,44.1,34.4,55.2,31.2,60.7,28.2,65.1,24.7,69.9,18.4,72.2,12.5,73.3,6.6,74.2,-6.0,71.9,-13.9,68.2,-19.7,63.9,-24.8,51.9,-33.2,44.2,-34.4,-48.6,-32.5,-58.3,-28.0,-67.3,-19.2,-70.9,-13.1,-73.2,-7.1,-74.2,6.4]]],
  bragaPermai:[85702.1,81376.4,0.2666,26.2,15.7,5,[[-13.1,-7.8,-13.0,7.8,13.1,7.8,13.0,-7.8]]],
  farmhouse:[85285.0,71960.0,-0.6482,32.1,23.4,5,[[-15.9,-11.7,-16.1,11.7,15.9,11.7,16.1,-11.7]]],
  citylink:[83146.6,82733.7,-0.2596,185.3,113.3,5,[[-92.6,-55.5,-88.5,50.2,-86.1,50.1,-85.7,55.8,27.4,56.7,79.8,55.9,91.5,54.0,92.6,28.5,91.7,-11.1,77.6,-22.2,81.9,-25.6,83.7,-31.3,82.0,-36.6,79.9,-38.7,74.6,-40.7,69.0,-39.4,66.8,-37.5,46.6,-56.7,-84.2,-56.7]]],
  istanaPlaza:[84307.0,80103.4,0.0447,111.4,101.6,5,[[-18.4,-31.6,-45.7,-31.2,-45.7,-21.2,-55.7,-21.2,-55.7,9.7,-49.5,9.7,-48.5,50.6,-30.0,50.8,-29.9,45.7,16.0,45.2,16.8,19.0,53.9,19.7,53.6,6.7,55.7,-11.7,55.7,-21.0,52.9,-36.3,49.9,-42.3,31.3,-42.4,31.3,-47.7,-11.0,-47.7,-11.0,-50.8,-17.1,-50.8,-17.1,-47.7,-18.4,-47.7]]],
  stasiunCimahi:[77580,77880,2.2955,72,40.8,12,[[36,-14.6,36,8,18,20.4,-26,20.4,-36,3,-36,-14.6]]],
  cimahiPagar:[77606.9,77860.2,2.2955,33,4.5,5,[[16.5,-2.2,16.5,2.2,-16.5,2.2,-16.5,-2.2]]],
  cimahiSelatan:[77549,77909.4,2.2955,64.4,18.6,13,[[32.2,9.3,32.2,-4.9,10.2,-4.9,10.2,-9.3,-7.2,-9.3,-7.2,-4.9,-32.2,-4.9,-32.2,9.3]]],
  cimahiTengah:[77563.8,77889,2.2955,208,5.8,7,[[104,2.9,104,-2.3,-104,-2.9,-104,2.3]]],
  cimahiTepi:[77548,77889.6,2.2955,228,5.8,7,[[114,2.9,114,-2.9,-114,-2.9,-114,2.1]]],
  cimahiLayang:[77486,77795.6,2.2955,6,25.8,12,[[-3,12.9,3,12.9,3,-12.9,-3,-12.9]]],
  istanaCipanas:[22790,61057,1.7884,36.8,60,16,[[11.4,-27,11.4,-5.6,18.4,-5.6,18.4,10.2,9.9,10.2,9.9,30,-9.2,30,-9.2,9.4,-17.3,9.4,-17.3,-5.4,-11,-5.4,-11,-27]]],
  kolamCipanas:[22833,61054.1,1.7884,13.2,13.2,5,[[6.6,0,5.7,3.3,3.3,5.7,0,6.6,-3.3,5.7,-5.7,3.3,-6.6,0,-5.7,-3.3,-3.3,-5.7,-0,-6.6,3.3,-5.7,5.7,-3.3]]],
  jatiluhur:[61330,37830,2.8677,1244,474,93,[[600,-14,583,48,445,118,352,171,236,237,97,232,62,186,4,186,-36,229,-61,229,-143,140,-285,100,-551,29,-622,16,-622,-16,-403,-62,-60,-78,0,-166,60,-170,120,-160,128,-72,287,-63,474,-49]]],
  gunungPadang:[24472.4,89853.9,-2.897,66,170,30,[[33,76,4,85,-4,85,-33,76,-31,34,-26,22,-20,-3,-17,-30,-17,-69.5,17,-69.5,18,-30,20,-3,26,22,29,34]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf4f2ec,cream=0xece2cc,shingle=0x4c4540,pane=0x3d5663,stone=0xc9c6bb,steel=0xd5dadb;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.44,.5,1,10),taper=new THREE.CylinderGeometry(.32,.5,1,12);
const dome=new THREE.SphereGeometry(.5,28,9,0,2*pi,0,pi/2),ball=new THREE.SphereGeometry(.5,12,8),spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),cone=new THREE.ConeGeometry(.5,1,14);
// Half a barrel along local X, one unit wide and half a unit high.
const barrel=new THREE.CylinderGeometry(.5,.5,1,18,1,false,0,pi).rotateZ(pi/2);

// Gedung Sate, 1920. Its front looks north to Gasibu square.
function sate(k){
  const d=k.detail,arch=(f,n,y,w,h,step)=>row(k,f,n,y,w,h,{geo:round,color:pane,trim:0xfaf8f1,step});
  const wing=(x,z,w,l,h,rise)=>{
    mass(k,rect(x,z,w,l),0,h,{style:'plain',wall:white,roof:shingle,parapet:0});
    walls(rect(x,z,w,l),(a,b,len,u,v,yaw)=>{
      const f=wall(u,v,yaw,len),g=k.frame(u,v,yaw),n=Math.max(2,Math.round(len/(d?3.7:8)));
      g(0x8d867a,0,.9,.18,len+.36,1.8,.5);g(0xe3dccb,0,h*.5,.1,len+.2,.45,.3);
      row(k,f,n,2.3,d?1.7:4,h*.27,{color:pane,step:(len-2)/n});
      arch(f,n,h*.56,d?1.9:4.4,h*.32,(len-2)/n);
    });
    hipped(k,x,z,w+2,l+2,h,rise,shingle,{over:1.4});
  };
  wing(-29.5,-17,53,30,14.5,6.4);wing(29.5,-17,53,30,14.5,6.4);wing(0,16,38,40,13.5,5.4);
  // Middle block with the great arched entrance.
  mass(k,rect(0,-18,22,37),0,19,{style:'plain',wall:white,roof:shingle,parapet:0});
  const front=wall(0,-36.6,pi,22);
  arch(front,3,1.6,4.2,8.4,6.4);arch(front,5,12.4,2.1,4.2,3.9);
  k.frame(0,-36.6,pi)(0x8d867a,0,.8,.3,22.6,1.6,.8);
  steps(k,front,17,6,1.6,.6);
  hipped(k,0,-18,24,39,19,5.2,shingle,{over:1.2});
  // Tower with stacked roofs like a Balinese meru, and the six balls on a skewer.
  k.box(white,0,23.5,-18,12,9,12);
  for(const y of [0,pi/2,pi,-pi/2])row(k,wall(6*Math.sin(y),-18+6*Math.cos(y),y,12),3,22.8,1.9,3.6,{geo:round,color:pane,step:3.4});
  k.shape(spire,shingle,0,30.4,-18,16.4,4.8,16.4);
  k.box(white,0,31.6,-18,7,3.4,7);
  k.shape(spire,shingle,0,35.2,-18,10.4,4.4,10.4);
  k.box(white,0,36,-18,3.6,2.4,3.6);
  k.shape(spire,shingle,0,38.6,-18,6.4,3.4,6.4);
  k.box(0xd9b24a,0,42,-18,.24,6,.24);
  for(let i=0;i<6;i++)k.shape(ball,0xe6c35c,0,40.2+i*.86,-18,.78,.72,.78);
  // Forecourt towards the road.
  k.box(0xd8d2c4,0,.12,-48,30,.24,20);
  if(d)for(const s of [-1,1]){for(const u of [22,33,44])shrub(k,s*u,0,-41,2.6);k.box(0xd9dddf,s*13,5.5,-56,.16,11,.16);}
  k.box(0xd5222a,13.95,10.4,-56,1.8,.66,.07);k.box(white,13.95,9.75,-56,1.8,.66,.07);
}

// Bandung Grand Mosque with the lawn of the square in front of it.
function raya(k,p){
  const d=k.detail,put=(x,z)=>local(p,x,z);
  mass(k,p.path,0,11,{style:'plain',wall:0xe9e4d6,roof:0x596267,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=wall(x,z,yaw,len),n=Math.max(2,Math.round(len/6.4));
    k.frame(x,z,yaw)(0xb8a06a,0,10.2,.2,len+.3,.7,.5);
    row(k,f,n,.6,4,7.4,{geo:round,color:pane,trim:white,step:(len-2)/n});
  });
  const cupola=(x,z,w,h,c,base)=>{
    const [u,v]=put(x,z);
    k.shape(drum,white,u,base+1.6,v,w*1.07,3.2,w*1.07);
    k.shape(dome,c,u,base+3.1,v,w,h*2,w);
    if(d)for(let i=0;i<12;i++){const t=i*pi/12;for(let j=-5;j<5;j++){const q=a=>[u+Math.cos(t)*w*.505*Math.sin(a),base+3.1+h*1.01*Math.cos(a),v+Math.sin(t)*w*.505*Math.sin(a)];k.beam(0xd2cfc4,q(j*pi/10),q((j+1)*pi/10),.2);}}
    k.box(0xe2c15a,u,base+h+4.8,v,.3,4,.3);
  };
  cupola(85295,81848,27,12,0xf0eee6,11);cupola(85372,81840,10,5,0xe3cd86,12);cupola(85353,81893,11,5.4,0xe3cd86,12);
  // Twin minarets, 81 m high.
  for(const [x,z] of [[85383,81858],[85345,81940]]){
    const [u,v]=put(x,z);
    k.box(0xe5e0d3,u,3,v,11,6,11);
    k.shape(drum,white,u,33,v,6.6,56,6.6);
    if(d)for(let i=0;i<10;i++){const a=i*pi/5;k.box(0xdcd7ca,u+3.35*Math.cos(a),33,v+3.35*Math.sin(a),.5,54,.5);}
    for(const [y,w] of [[24,8.4],[43,8.4],[60,11.6]]){k.shape(drum,0xe9e6dc,u,y,v,w,1.4,w);if(d)k.shape(drum,0x8fb3bd,u,y+1.4,v,w-.4,1.2,w-.4);}
    k.shape(drum,pane,u,64,v,7.6,5.4,7.6);k.shape(drum,white,u,67.2,v,10,1,10);
    k.shape(dome,0xe3cd86,u,67.6,v,7.4,11,7.4);k.box(0xe2c15a,u,76,v,.32,8,.32);
  }
  // Synthetic lawn, flower beds and the shelter along its far side.
  const lawn=spot(p,85427,81869,-.31);
  mass(k,slab(lawn,63,57),0,1.3,{style:'plain',wall:stone,roof:0xd3cdbd,parapet:0});
  mass(k,slab(lawn,57,51),1.3,1.5,{style:'plain',wall:0x4a8038,roof:0x4f8a3b,parapet:0});
  const beds=spot(p,85417,81909,-.12);
  for(let i=0;i<(d?9:3);i++)for(let j=0;j<3;j++){const [u,v]=at(beds,(i-(d?4:1))*(d?6.4:19),(j-1)*6);k.box(j%2?0x7da34a:0xb5553f,u,1,v,d?5.2:17,.9,4.6);}
  trees(k,spot(p,85428,81833,-.12),6,12,0,9);trees(k,spot(p,85480,81870,-1.45),6,11,0,9);
}

// Gedung Merdeka, venue of the 1955 Asian-African Conference.
function merdeka(k,p){
  const d=k.detail;
  const lay=(id,h,roof)=>{
    const path=id===p.id?p.path:p.parts[id];
    mass(k,path,0,h,{style:'plain',wall:0xf7f5ee,roof,parapet:1.6});
    walls(path,(a,b,len,x,z,yaw)=>{
      if(len<3)return;
      const f=wall(x,z,yaw,len),g=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/4));
      g(0x6d6a65,0,.6,.12,len+.2,1.2,.3);g(0xdedacd,0,h-1.6,.3,len+.5,.5,.9);
      row(k,f,n,2,1.9,3.4,{color:pane,step:(len-1.6)/n});row(k,f,n,7.2,1.9,2.6,{color:pane,step:(len-1.6)/n});
    });
  };
  lay(p.id,12.5,0x9ea6a8);lay('merdekaHall',15,0x4d443f);
  const hall=spot(p,85668,81772,1.4434);
  k.shape(gable,0x5a4b44,hall.x-0,15.6,hall.z,58,5,19,hall.yaw);
  // The name faces Jalan Asia-Afrika, behind a row of flags.
  const south=spot(p,85703,81812,-.12);
  k.frame(south.x,south.z,south.yaw)(0xf0ede3,0,5,1.6,34,.6,4.4);
  sign(k,south,'GEDUNG MERDEKA',10.4,1.8,'#3b3a36',2.4,-4);
  if(d)for(let i=0;i<14;i++){
    const [u,v]=at(south,-42+i*5.6,4);
    k.box(0xe3e5e4,u,4.6,v,.14,9.2,.14);
    const c=[0xd5222a,0x1f64a8,0x2f8a4a,0xe5b32c,0xf4f2ec][i%5],q=[0xf4f2ec,0xe5b32c,0xd5222a,0x2f8a4a,0x1f64a8][i%5];
    k.box(c,u+.95,8.5,v,1.8,.6,.06);k.box(q,u+.95,7.9,v,1.8,.6,.06);
  }
}

// Hotel Savoy Homann, streamlined Art Deco of 1939.
function homann(k,p){
  const path=soft(p.path,5,3),h=17;
  mass(k,path,0,h,{style:'plain',wall:0xf5f0e4,roof:0xb9bab4,parapet:1});
  for(let i=0;i<4;i++){
    const y=3.8+i*3.7;
    mass(k,grow(path,.55),y+2.4,y+3.1,{style:'plain',wall:0xfffdf6,roof:0xfffdf6,parapet:0});
    glaze(k,grow(path,.1),y,y+2.2,0x40545c,2.2,3);
  }
  // Slim tower that breaks the bands.
  const front=spot(p,85822,81857,p.angle+pi),[x,z]=at(front,0,-1);
  k.box(0xf5f0e4,x,14.5,z,5,29,6);k.box(0xfffdf6,x,29.4,z,6.4,.8,7.2);k.box(0xf5f0e4,x,31.4,z,3,3.6,3.6);
  for(let i=0;i<3;i++)k.box(0x40545c,x-1.2+i*1.2,16,z-3.05,.5,21,.2);
  const name=spot(p,85790,81857,p.angle+pi);
  sign(k,name,'SAVOY HOMANN',19.4,2.3,'#7d2f25',1.4,-2);
  k.frame(name.x,name.z,name.yaw)(0xfffdf6,2,4,3,24,.7,7);
}

// Bandung station: the green north hall, the shed over the tracks and the south hall.
function stasiun(k,p){
  const d=k.detail,put=(x,z,w,l)=>{const s=spot(p,x,z);return {...s,path:slab(s,w,l)};};
  const north=put(84925,80974,80,24);
  mass(k,north.path,0,7,{style:'plain',wall:0xf3efe4,roof:0x5f7a6a,parapet:0});
  walls(north.path,(a,b,len,x,z,yaw)=>row(k,wall(x,z,yaw,len),Math.max(2,Math.round(len/5.5)),.6,3,5,{geo:round,color:pane,trim:white,step:(len-3)/Math.max(2,Math.round(len/5.5))}));
  hipped(k,north.x,north.z,82,26,7,6.4,0x5f7a6a,{yaw:north.yaw});
  const lobby=put(84925,80964,24,20);
  mass(k,lobby.path,0,11,{style:'plain',wall:0xf3efe4,roof:0x5f7a6a,parapet:0});
  hipped(k,lobby.x,lobby.z,25,21,11,6,0x5f7a6a,{yaw:lobby.yaw});
  const f={x:at(lobby,0,-10)[0],z:at(lobby,0,-10)[1],yaw:lobby.yaw+pi,len:24};
  row(k,f,3,.5,4.6,7,{geo:round,color:pane,trim:white,step:7});sign(k,f,'STASIUN BANDUNG',9.4,1.5,'#27506b',.6);
  const south=put(84890,81076,186,17);
  mass(k,south.path,0,6.4,{style:'plain',wall:0xeae7da,roof:0x86b7a4,parapet:.6});
  walls(south.path,(a,b,len,x,z,yaw)=>{if(len>40)row(k,wall(x,z,yaw,len),Math.round(len/7),.6,4.2,4,{color:pane,step:(len-4)/Math.round(len/7)});});
  hipped(k,south.x,south.z,187,18,6.8,3.4,0x86b7a4,{yaw:south.yaw});
  const porch=put(84912,81085,20,14);mass(k,porch.path,7.4,8.6,{style:'plain',wall:white,roof:0xd8dcd6,parapet:0});
  for(const [u,v] of [[-8,5],[8,5],[-8,-5],[8,-5]]){const [x,z]=at(porch,u,v);k.box(white,x,3.7,z,.8,7.4,.8);}
  const g={x:at(south,0,8.5)[0],z:at(south,0,8.5)[1],yaw:south.yaw,len:186};sign(k,g,'STASIUN BANDUNG',9.4,1.7,'#27506b',8,22);
  // Sheds on slender columns, open to the trains.
  const roof=(x,z,w,l,y,n)=>{
    const s=spot(p,x,z);
    for(let i=0;i<n;i++){
      const [a,b]=at(s,0,((i+.5)/n-.5)*l);
      pitched(k,a,b,w,l/n,y,1.7,0xe9ecea,s.yaw);
      for(let j=0;j<=(d?12:4);j++){const [u,v]=at({x:a,z:b,yaw:s.yaw},(j/(d?12:4)-.5)*(w-4),l/n/2-.5);k.box(0x78868b,u,y/2,v,.4,y,.4);}
    }
  };
  roof(84898,81035,120,20,7.6,2);roof(84892,81056,118,13,7,1);roof(84880,81006,70,6,5.4,1);roof(84895,81017,96,6,5.4,1);
  for(const [x,z,w,l] of [[84880,81006,130,5],[84895,81017,150,5]]){const s=put(x,z,w,l);mass(k,s.path,0,1.1,{style:'plain',wall:0xc3c9c5,roof:0xb7b9b1,parapet:0});}
}

// Trans Studio Mall with the indoor theme park, and the hotel beside it.
function trans(k,p){
  mass(k,p.path,0,24,{style:'plain',wall:0xefe3cd,roof:0xd7d0c1,parapet:1.6});
  const band=(path,h,c)=>walls(path,(a,b,len,x,z,yaw)=>{
    if(len<12)return;
    const f=k.frame(x,z,yaw),n=Math.round(len/12);
    f(0x4f6f7d,0,3,.1,len-1,4.4,.3);f(c,0,h-3,.25,len+.3,2,.5);
    if(k.detail)for(let i=0;i<=n;i++)f(0xd9b98a,(i/n-.5)*(len-1),h/2+2,.2,1.4,h-6,.6);
  });
  band(p.path,24,0xb8452f);
  mass(k,p.parts.tsmEast,0,28,{style:'plain',wall:0xe7d8bd,roof:0xb7b3a8,parapet:1.6});band(p.parts.tsmEast,28,0x3a5a8c);
  mass(k,p.parts.tsmSouth,0,30,{style:'plain',wall:0xd9c7a6,roof:0x5b656b,parapet:1.6});band(p.parts.tsmSouth,30,0x3a5a8c);
  for(const [x,z,w,l] of [[88722,82170,58,36],[88716,82238,46,42],[88712,82352,58,60]]){const s=spot(p,x,z,-.18);mass(k,slab(s,w,l),24,31.4,{style:'plain',wall:0xc9ccc6,roof:0x3c4b58,parapet:0});}
  // Round lobby under a glass dome at the plaza.
  const [u,v]=local(p,88658,82272);
  k.shape(drum,0xefe3cd,u,14,v,27,28,27);k.shape(drum,0xb8452f,u,27,v,28,1.6,28);k.shape(dome,0x9ec0cc,u,28,v,24,18,24);
  const face=spot(p,88650,82290,-pi/2-.18);
  sign(k,face,'TRANS STUDIO',21,4.6,'#b8322a',4,0);
}
function transHotel(k,p){
  const path=soft(p.path,8,3);
  mass(k,path,0,14,{style:'band',wall:0xe9dcc4,glass:0x506873,roof:0xb7b3a8});
  layers18(k,grow(path,-3),14,74);
}
function layers18(k,path,y0,y1){
  mass(k,path,y0,y1,{style:'band',wall:0xe8d9bd,glass:0x4a6572,trim:0xcdb68c,floor:3.6,bay:3.4,roof:0xb9b2a3,parapet:2});
  mass(k,grow(path,-6),y1,y1+7,{style:'plain',wall:0xd8c49c,roof:0x9b7f57,parapet:1});
}

// Al Jabbar: a pyramid of glass fish scales in a lake, 99 m minarets around it.
function jabbar(k,p){
  const d=k.detail,put=(x,z)=>local(p,x,z),[cx,cz]=put(96102,84776),half=49,top=41;
  k.box(0xd9d6cc,12,.7,0,206,1.4,118);k.box(0xe8e5dc,46,1.55,0,98,.3,96);
  // Eight steps of triangular scales, alternately clear and dark.
  const n=8,ring=[0xf5f6f3,0x76838a,0xdfe4e4,0x59666d];
  const profile=i=>{const t=i/n*pi/2;return [half*(.06+.94*Math.cos(t)**.82),2+(top-2)*Math.sin(t)**1.12];};
  for(let i=0;i<n;i++){
    const [a,y]=profile(i),[b,h]=profile(i+1),count=Math.max(2,Math.round(a/6.2));
    k.box(0x66737a,cx,(y+h)/2,cz,b*1.94,h-y,b*1.94);
    for(let s=0;s<4;s++){
      const c=Math.cos(s*pi/2),q=Math.sin(s*pi/2),w=(u,v,e)=>[cx+u*c+v*q,e,cz-u*q+v*c],out=[q,.9,c];
      for(let j=0;j<count;j++){
        const l=(j/count-.5)*2*a,r=((j+1)/count-.5)*2*a,m=(l+r)/2,up=m*b/a;
        // Each scale folds along its middle and leans out at the foot.
        facet(k,ring[(i*2)%4],[w(l,a,y),w(m,a+1.7,y+.2),w(up,b,h+.8)],out);
        facet(k,ring[(i*2+1)%4],[w(m,a+1.7,y+.2),w(r,a,y),w(up,b,h+.8)],out);
        if(j)facet(k,ring[2],[w(l,a,y),w(l*b/a+(b/count),b,h),w(l*b/a-(b/count),b,h)],out);
      }
    }
  }
  k.shape(spire,0xf7f8f5,cx,top+3.6,cz,9,9,9);k.box(0xd8b74e,cx,top+11,cz,.4,7,.4);
  if(d)for(let s=0;s<4;s++)row(k,wall(cx+half*Math.sin(s*pi/2),cz+half*Math.cos(s*pi/2),s*pi/2,96),12,1.6,4.6,5,{geo:round,color:0x43606b,step:7.8});
  // Arcade around the plaza with four small pavilions.
  for(const [x,z,w,l] of [[46,54.5,98,7],[46,-54.5,98,7],[95,0,7,102]]){k.box(0xf3f1ea,x,6.6,z,w,1.4,l);
    const long=Math.max(w,l),m=d?Math.round(long/6):6;for(let i=0;i<=m;i++){const u=(i/m-.5)*(long-1);for(const s of [-1,1])w>l?k.box(0xe9e7df,x+u,3.8,z+s*2.9,.7,5,.7):k.box(0xe9e7df,x+s*2.9,3.8,z+u,.7,5,.7);if(d)k.shape(spire,0xf7f6f1,w>l?x+u:x,8.4,w>l?z:z+u,5.2,2.2,5.2);}}
  for(const z of [-36,36]){k.shape(spire,0xf5f6f3,11,11,z,15,9,15);k.box(0xe9e7df,11,4,z,10,5,10);}
  for(const [x,z] of [[96063,84662],[95989,84811],[96223,84734],[96150,84892]]){
    const [u,v]=put(x,z);
    k.shape(drum,0xcfcabb,u,.6,v,17,1.2,17);
    k.shape(taper,0xf1f1ec,u,42,v,8,83,8);
    if(d)for(let i=0;i<8;i++){const a=i*pi/4;k.beam(0xc3cacc,[u+4*Math.cos(a),2,v+4*Math.sin(a)],[u+2.7*Math.cos(a+.8),82,v+2.7*Math.sin(a+.8)],.45);}
    k.shape(drum,0x5d6b72,u,84.4,v,6.6,2.4,6.6);k.shape(cone,0xf6f6f2,u,91.6,v,5.6,13,5.6);k.box(0xd8b74e,u,99,v,.35,4,.35);
  }
}

// Gelora Bandung Lautan Api. The ring of a stadium, on a rounded rectangle.
const oval=(a,b,n=56)=>Array.from({length:n},(_,i)=>{const t=i/n*2*pi,c=Math.cos(t),s=Math.sin(t),r=1/Math.pow(Math.abs(c)**2.7+Math.abs(s)**2.7,1/2.7);return [a*r*c,b*r*s];});
function gbla(k){
  const n=k.detail?72:36;
  const belt=(color,a,b,y0,c,e,y1,wave=0,up=false)=>{
    const p=oval(a,b,n),q=oval(c,e,n),lift=i=>{const t=i/n*2*pi;return wave*Math.abs(Math.sin(t))**1.5;};
    for(let i=0;i<n;i++){const j=(i+1)%n,out=up?[0,1,0]:[p[i][0],0,p[i][1]];
      facet(k,color,[[p[i][0],y0+lift(i)*(y0>20),p[i][1]],[p[j][0],y0+lift(j)*(y0>20),p[j][1]],[q[j][0],y1+lift(j),q[j][1]],[q[i][0],y1+lift(i),q[i][1]]],out);}
  };
  // Outer glazing, stands in the club's blue, then the white roof.
  belt(0xc9ccc9,140,105,0,143,109,7);belt(0x50707f,143,109,7,147,113,22,0);
  belt(0xd8dcda,148,114,20,148,114,24.5);
  belt(0x2b5fa8,88,57,2.2,112,82,12,0,true);belt(0xdadcd6,112,82,12,113,83,15,0,true);belt(0x2b5fa8,113,83,15,138,107,27,0,true);
  belt(0xf3f5f3,148,114,24.5,136,103,33,5,true);belt(0xe8ebea,136,103,33,106,74,31,5,true);
  belt(0xb8bfc2,106,74,29.4,106,74,31,5);
  // Track and pitch, twelve mown stripes.
  mass(k,vec(oval(87,56,n)),0,.5,{style:'plain',wall:0xa5533f,roof:0xb25a43,parapet:0});
  k.box(0x5d9a3c,0,.62,0,112,.3,72);
  for(let i=0;i<6;i++)k.box(0x6aa945,-48+i*19.2,.7,0,8.75,.2,70);
  for(const [x,z,w,l] of [[0,34,105,.4],[0,-34,105,.4],[52.5,0,.4,68],[-52.5,0,.4,68],[0,0,.4,68]])k.box(white,x,.86,z,w,.1,l);
  if(k.detail)for(let i=0;i<n;i+=3){const p=oval(147.6,113.6,n)[i],q=oval(141,106,n)[i];k.beam(0xe3e6e4,[p[0],0,p[1]],[q[0],30,q[1]],1);}
}

// Aula Barat and Aula Timur of ITB, 1920, with roofs like upturned boats.
function aula(k,p){
  const d=k.detail,w=p.w,l=p.d;
  const tier=(a,b,y,h,rise)=>{
    k.box(cream,0,y+h/2,0,a,h,b);
    if(d)for(const s of [-1,1])row(k,wall(0,s*b/2,s>0?0:pi,a),Math.round(a/4),y+.5,2.4,h-1,{color:pane,step:(a-3)/Math.round(a/4)});
    // The ridge sags in the middle and climbs to both gables.
    const m=d?8:2,q=t=>rise*(.68+.32*t*t),e=t=>.8*t*t;
    for(let i=0;i<m;i++){
      const s=2*i/m-1,t=s+2/m,u=a/2+2.2;
      for(const v of [-1,1])facet(k,0x54453b,[[s*u,y+h+e(s),v*(b/2+1.8)],[t*u,y+h+e(t),v*(b/2+1.8)],[t*u*1.04,y+h+q(t),0],[s*u*1.04,y+h+q(s),0]]);
    }
    for(const s of [-1,1])facet(k,0x8a6a4e,[[s*(a/2+1.6),y+h+.7,-b/2-1.6],[s*(a/2+1.6),y+h+.7,b/2+1.6],[s*(a/2+1.8),y+h+rise*.98,0]],[s,0,0]);
  };
  k.box(0x8f8b82,0,.5,0,w+2,1,l+2);
  tier(w*.98,l*.52,1,4.4,7);tier(w*.62,l*.94,1,4.8,7.6);tier(w*.44,l*.5,7,3.4,6.4);
  columns(k,wall(0,l/2+1.4,0,w*.5),7,4.6,1,4.6,.45,{color:0xa39c8e});columns(k,wall(0,-l/2-1.4,pi,w*.5),7,4.6,1,4.6,.45,{color:0xa39c8e});
}

// Monument of the People's Struggle: bamboo stakes merged with a gunungan.
function monju(k){
  const d=k.detail,blade=(x,z,w,l,h,yaw,lean)=>{
    const f={x,z,yaw},q=(u,v,y)=>{const [a,b]=at(f,u,v);return [a,y,b];},m=d?9:4;
    const wide=t=>1-.86*Math.pow(t,1.9),off=t=>lean*t*t;
    for(let i=0;i<m;i++){
      const s=i/m,t=(i+1)/m,a=w/2*wide(s),b=w/2*wide(t),e=l/2*(1-.6*s),g=l/2*(1-.6*t),c=i%2?0xf1efe8:0xe6e3da;
      for(const v of [-1,1]){
        facet(k,c,[q(-a,v*e+off(s),1.4+h*s),q(a,v*e+off(s),1.4+h*s),q(b,v*g+off(t),1.4+h*t),q(-b,v*g+off(t),1.4+h*t)],[Math.sin(yaw)*v,.2,Math.cos(yaw)*v]);
        facet(k,0xcfccc2,[q(v*a,-e+off(s),1.4+h*s),q(v*a,e+off(s),1.4+h*s),q(v*b,g+off(t),1.4+h*t),q(v*b,-g+off(t),1.4+h*t)],[Math.cos(yaw)*v,.2,-Math.sin(yaw)*v]);
      }
    }
  };
  k.shape(drum,0xbeb6a5,0,.3,8,82,.6,72);k.shape(drum,0x9b8f7a,0,.62,8,66,.1,58);k.shape(drum,0x3d4244,0,1,0,38,1.2,38);
  blade(0,-6,13,5.5,33,0,2.5);blade(-9,3,11,5,27,2.1,2.5);blade(9,3,11,5,27,-2.1,2.5);
  blade(-4,-3,7,4,24,.8,1.5);blade(5,-2,7,4,24,-.8,1.5);
  // Curved relief wall behind it.
  const m=d?20:8;for(let i=0;i<m;i++){const a=pi*(1.02+(i+.5)/m*.96),r=30;k.box&&k.frame(r*Math.cos(a),r*Math.sin(a),-a-pi/2)(0xb1a48c,0,2.4,0,r*pi*.97/m+.3,4.8,2);}
  steps(k,wall(0,21,0,30),18,4,1.4,-1.4);
}

// Geological Museum, 1929.
function geologi(k){
  const d=k.detail,h=10,slate=0x47474a;
  const wing=(x,z,w,l,y=h,rise=6)=>{
    mass(k,rect(x,z,w,l),0,y,{style:'plain',wall:0xf3efe4,roof:slate,parapet:0});
    walls(rect(x,z,w,l),(a,b,len,u,v,yaw)=>{
      const n=Math.max(2,Math.round(len/(d?4.2:9))),f=wall(u,v,yaw,len),g=k.frame(u,v,yaw);
      g(0x7c776d,0,.7,.15,len+.3,1.4,.4);g(0xe0d9c8,0,y*.52,.12,len+.2,.4,.3);
      row(k,f,n,2,d?2:4.6,2.8,{color:pane,step:(len-2)/n});row(k,f,n,y*.6,d?2:4.6,2.6,{color:pane,step:(len-2)/n});
    });
    hipped(k,x,z,w+1,l+1,y,rise,slate,{over:1.2});
  };
  wing(0,29,122,20);wing(-58,2,20,72);wing(58,2,20,72);wing(-2,-8,18,50,9,5);wing(-34,-12,14,40,8,4);wing(30,-12,16,44,8,4);
  // Raised porch in the middle of the south front.
  mass(k,rect(0,38,26,14),0,14,{style:'plain',wall:0xf6f3ea,roof:slate,parapet:0});hipped(k,0,37,28,18,14,6.4,slate,{over:1});
  const f=wall(0,45,0,26);row(k,f,3,1.4,4.4,8.4,{geo:round,color:pane,trim:white,step:7.6});steps(k,f,20,5,1.4,.2);
  sign(k,f,'MUSEUM GEOLOGI',12.4,1.7,'#3f3a33',.5);
  if(d)for(const s of [-1,1])for(const u of [20,34,48])shrub(k,s*u,0,44,2.6);
}

// Villa Isola, 1933. White terraces that curve towards the garden in the south.
function isola(k){
  const terrace=(r,s,y0,y1,z=0)=>{
    // Half a circle to the south, stepped back to the north.
    const path=vec([[-r,-s],[r,-s],...Array.from({length:13},(_,i)=>{const a=i*pi/12;return [r*Math.cos(a),r*.92*Math.sin(a)];})].map(([x,v])=>[x,v+z]));
    mass(k,path,y0,y1,{style:'plain',wall:0xfbfaf5,roof:0xe2e0d8,parapet:1});
    mass(k,grow(path,.45),y1-.5,y1+.1,{style:'plain',wall:white,roof:white,parapet:0});
    if(y1-y0>3)glaze(k,grow(path,.08),y0+1.1,y1-1.3,0x46606b,2.4,2.6);
  };
  k.box(0xcac4b5,0,.3,0,44,.6,38);
  terrace(17,12,0,5);terrace(14.6,11,5,9.6,-.8);terrace(11.6,10,9.6,14,-1.6);terrace(6.4,6,14,17.4,-2.6);
  k.box(0xfbfaf5,-11,7.6,-12,7,15.2,7);k.box(0x46606b,-11,8,-15.6,2,11,.2);k.box(0xfbfaf5,9,6,-13.4,9,12,5);
  k.box(0xfbfaf5,0,4,-16,14,.7,8);for(const s of [-1,1])k.box(white,s*6,2,-19,.7,4,.7);
  // Round steps and the pond in the garden.
  for(let i=0;i<4;i++)k.shape(drum,i%2?0xb9b4a4:0xd3cebe,0,.9-i*.22,25,20+i*9,.24,12+i*7);
  k.shape(drum,0x3f6f7c,0,.36,38,19,.3,9);
}

// The Zeiss dome of Bosscha Observatory near Lembang.
function bosscha(k){
  const d=k.detail;
  k.shape(drum,0xb8b3a5,0,.4,0,18,.8,18);k.shape(drum,0xf4f3ee,0,3.6,0,14.4,6.6,14.4);k.shape(drum,0xd9dad6,0,6.9,0,15.4,.7,15.4);
  k.shape(dome,0xdfe4e6,0,7.2,0,14.6,14.6,14.6);
  if(d)for(let i=0;i<9;i++){const t=i*pi/9;for(let j=-6;j<6;j++){const q=a=>[Math.cos(t)*7.34*Math.sin(a),7.2+7.34*Math.cos(a),Math.sin(t)*7.34*Math.sin(a)];k.beam(0xb7bfc3,q(j*pi/12),q((j+1)*pi/12),.12);}}
  // The slit with the telescope looking out.
  for(let j=0;j<8;j++){const q=(x,a)=>[x,7.2+7.42*Math.cos(a),7.42*Math.sin(a)],a=.12+j*.14,b=a+.14;facet(k,0x2c3439,[q(-1.1,a),q(1.1,a),q(1.1,b),q(-1.1,b)],[0,Math.cos(a),Math.sin(a)]);}
  k.beam(0xf4f3ee,[0,8,0],[0,14.6,5.4],1.1);
  for(let i=0;i<8;i++){const a=i*pi/4+pi/8;k.frame(7.2*Math.sin(a),7.2*Math.cos(a),a)(pane,0,4,.05,1.2,2.6,.2);}
  k.box(0xf4f3ee,0,2.6,8.4,4.2,5.2,3.6);k.box(0x5a4332,0,1.8,10.3,1.8,3.4,.2);steps(k,wall(0,10.2,0,4),3,3,.8,.2);
}

// Pusdai, the Islamic centre with green pyramid roofs around courtyards.
function pusdai(k,p){
  const green=0x44665a;
  mass(k,p.path,0,8,{style:'plain',wall:0xf2efe5,roof:0xdcd9cd,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len>8){const n=Math.max(2,Math.round(len/5));row(k,wall(x,z,yaw,len),n,.7,3,5.4,{geo:round,color:pane,trim:white,step:(len-1.6)/n});}});
  // Prayer hall: three stepped pyramids over a square plan.
  const hall=spot(p,87485,79486,-.43);
  for(const [w,y,h] of [[50,8,6],[34,12.5,6.6],[18,17.6,9]]){k.shape(spire,green,hall.x,y+h/2+.6,hall.z,w*1.05,h,w*1.05,hall.yaw);mass(k,slab(hall,w*.62,w*.62),y+1,y+h*.86,{style:'plain',wall:0xf5f3ea,roof:green,parapet:0});}
  k.box(0xd8b74e,hall.x,29,hall.z,.35,5,.35);
  for(let i=0;i<4;i++)for(const s of [-1,1]){const [u,v]=at(hall,(i-1.5)*14,s*32);k.shape(spire,green,u,10.6,v,13,5.4,13,hall.yaw);}
  const north=spot(p,87553,79431,-.38);for(let i=0;i<4;i++){const [u,v]=at(north,(i-1.5)*17,0);k.shape(spire,green,u,11,v,18,6,18,north.yaw);}
  const [u,v]=local(p,87530,79510);k.box(0xf4f1e7,u,16,v,4.4,32,4.4);k.shape(spire,green,u,34.6,v,6.6,6,6.6);k.box(0xd8b74e,u,39,v,.3,3.6,.3);
}

// The pylon of Pasupati bridge between both carriageways, 10 and 9 stays.
function pasupati(k){
  const deck=8.6,top=46;
  for(const s of [-1,1])k.beam(0xf1f1ec,[0,0,s*3.4],[0,deck+9,s*1.3],2.4);
  k.box(0xf1f1ec,0,30,0,3.1,32,3.1);k.box(0xc8352c,0,top-3,0,3.3,7,3.3);k.shape(spire,0xc8352c,0,top+2,0,3.3,3.4,3.3);
  for(let i=0;i<10;i++){
    k.beam(0xe8e4d6,[0,top-1.8-i*1.7,0],[-13-i*7.4,deck,0],.3);
    if(i<9)k.beam(0xe8e4d6,[0,top-1.8-i*1.7,0],[13+i*7.4,deck,0],.3);
  }
}

// Whoosh stations. The tracks lie 12.6 m up along local X.
const rail=12.6;
function platforms(k,len,out,width){
  // Two platforms on columns beside the girder of the viaduct.
  for(const s of [-1,1]){
    const z=s*(3.75+width/2);
    k.box(0xc7cbc9,0,rail+.38,z,len,1.1,width);k.box(0xe8c33d,0,rail+.95,s*4.25,len,.06,.35);
    k.box(0xaeb6b8,0,rail-1.5,s*(6+width/2),len,2.6,width-4);
    const n=Math.round(len/(k.detail?18:55));
    for(let i=0;i<=n;i++)k.box(0xb3babd,(i/n-.5)*(len-6),(rail-2)/2,s*(4.6+width/2),1.8,rail-2,1.8);
    if(k.detail)k.box(0x8fb0bb,0,rail+1.6,s*(3.6+width),len,1.3,.12);
    if(k.detail)for(let i=0;i<Math.round(len/42);i++)k.box(0x53636b,(i+.5)*42-len/2,rail+1.35,z+s*.6,5,.5,.7);
  }
}
// Long flat canopies on Y columns, as at Karawang, Padalarang and Tegalluar.
function canopies(k,len,width,color=0xeef1f0,y=rail+8.4){
  for(const s of [-1,1]){
    const z=s*(2.6+width/2);
    facet(k,color,[[-len/2,y+1.5,s*2.6],[len/2,y+1.5,s*2.6],[len/2,y,s*(2.6+width)],[-len/2,y,s*(2.6+width)]]);
    facet(k,0xd5dadb,[[-len/2,y+1,s*2.6],[len/2,y+1,s*2.6],[len/2,y-.5,s*(2.6+width)],[-len/2,y-.5,s*(2.6+width)]],[0,-1,0]);
    k.box(0xc8202c,0,y-.1,s*(2.6+width),len,.9,.3);k.box(steel,0,y+1.2,s*2.6,len,.7,.3);
    const n=Math.round(len/(k.detail?16:55));
    for(let i=0;i<=n;i++)k.box(steel,(i/n-.5)*(len-5),(rail+y)/2+.5,z+s*.6,.6,y-rail,.6);
  }
}
// Glass hall between white fins, with a gently arched roof.
function hall(k,p,id,h,{name='',front=0,rise=5,roof=0xe9eceb}={}){
  const path=p.parts[id],[x,z,yaw,w,d]=footprints[id],s=spot(p,x,z,yaw);
  mass(k,path,0,h,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:5.5,bay:5,roof,parapet:0});
  k.shape(barrel,roof,s.x,h,s.z,w+7,rise*2,d+7,s.yaw);
  mass(k,grow(path,3),h-.9,h+.3,{style:'plain',wall:white,roof,parapet:0});
  const f={x:at(s,0,front*d/2)[0],z:at(s,0,front*d/2)[1],yaw:s.yaw+(front<0?pi:0),len:w};
  if(k.detail)for(let i=0;i<=Math.round(w/10);i++)k.frame(f.x,f.z,f.yaw)(0xf3f5f4,(i/Math.round(w/10)-.5)*w,h/2,2,.7,h,3);
  k.frame(f.x,f.z,f.yaw)(0xc8202c,0,h+.2,3.2,w*.5,.7,.5);
  if(name)sign(k,f,name,h-2.6,2.6,'#ffffff',3.8);
  k.frame(f.x,f.z,f.yaw)(0xd3d1c7,0,.12,14,w,.24,26);
}
function halim(k,p){
  platforms(k,430,0,13);
  // Concourse under the tracks and the vaulted roof in three overlapping shells.
  mass(k,rect(0,-8,240,62),0,rail-3.4,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:4.6,bay:6,roof:0xc7cbc9,parapet:0});
  for(const [x,w,d,y] of [[-140,92,70,9],[132,112,68,9],[-6,212,78,12]]){
    // An open shell: the skin outside, a pale ceiling inside.
    const n=k.detail?16:8;
    for(let i=0;i<n;i++){
      const a=i*pi/n,b=(i+1)*pi/n,q=(t,e)=>[-Math.cos(t)*(d/2+e),rail+3+(y+e)*Math.sin(t)];
      const [[z0,y0],[z1,y1]]=[q(a,0),q(b,0)];
      facet(k,0xeef1f1,[[x-w/2,y0,z0-4],[x+w/2,y0,z0-4],[x+w/2,y1,z1-4],[x-w/2,y1,z1-4]],[0,Math.sin((a+b)/2)+.01,-Math.cos((a+b)/2)]);
      const [[u0,v0],[u1,v1]]=[q(a,-.8),q(b,-.8)];
      facet(k,0xcfd5d5,[[x-w/2,v0,u0-4],[x+w/2,v0,u0-4],[x+w/2,v1,u1-4],[x-w/2,v1,u1-4]],[0,-Math.sin((a+b)/2)-.01,Math.cos((a+b)/2)]);
      for(const s of [-1,1]){k.beam(0xffffff,[x+s*w/2,y0,z0-4],[x+s*w/2,y1,z1-4],1.1);}
    }
    if(k.detail)for(let i=0;i<Math.floor(w/26);i++)for(const s of [-1,1]){const t=pi/2+s*.5;k.box(0x53707c,x+(i-(Math.floor(w/26)-1)/2)*26,rail+3.2+y*Math.sin(t),-Math.cos(t)*d/2-4,9,.6,3.6);}
    for(const s of [-1,1])for(let i=0;i<=(k.detail?8:3);i++)k.box(steel,x+(i/(k.detail?8:3)-.5)*(w-4),(rail+4)/2,s*d/2-4,1.2,rail+4,1.2);
  }
  const f=wall(-20,34,0,200);
  k.frame(f.x,f.z,f.yaw)(white,0,rail+1,1,206,2.4,1);sign(k,f,'WHOOSH  ·  STASIUN HALIM',rail+1.2,3,'#c8202c',1.8);
  k.box(0xd3d1c7,-20,.12,50,190,.24,28);
  // Covered bridge towards the LRT station.
  const [u,v]=local(p,5588,7158);k.beam(0xdfe3e2,[88,9.6,30],[u+4,9.6,v+4],5);
  mass(k,p.parts.halimHall,0,12,{style:'band',wall:0xe9ecea,glass:0x4d7484,floor:4,roof:0x6d7a80});
}
function karawang(k,p){platforms(k,366,0,10);canopies(k,360,12.5);hall(k,p,'karawangHall',18,{name:'STASIUN KARAWANG',front:-1,rise:4});link(k,p,'karawangHall');}
function padalarang(k,p){platforms(k,326,0,10);canopies(k,300,11);hall(k,p,'padalarangHall',22,{name:'STASIUN PADALARANG',front:1,rise:5});link(k,p,'padalarangHall');}
function tegalluar(k,p){platforms(k,462,0,14);canopies(k,460,20);hall(k,p,'tegalluarHall',21,{name:'STASIUN TEGALLUAR SUMMARECON',front:1,rise:6});link(k,p,'tegalluarHall');}
// Glass bridge from the hall to the platforms.
function link(k,p,id){const [x,z]=footprints[id],[u,v]=local(p,x,z);k.beam(0x7fa3b0,[u,rail+3.4,v],[u,rail+3.4,Math.sign(v)*9],5);}

// A plain block at a place of the world, with rows of windows.
function block(k,p,x,z,w,l,h,{y=0,yaw=p.angle,wall=white,roof=0xaeb1ab,bay=5,floor=4.6,color=pane}={}){
  const f=spot(p,x,z,yaw),path=slab(f,w,l);
  mass(k,path,y,y+h,{style:'plain',wall,roof,parapet:.9});
  walls(path,(a,b,len,u,v,t)=>{
    if(len<6)return;
    const n=Math.max(1,Math.round(len/(k.detail?bay:bay*2.4))),levels=Math.max(1,Math.floor((h-1.4)/floor));
    for(let i=0;i<levels;i++)row(k,wallAt(u,v,t,len),n,y+1.2+i*floor,(len/n)*.62,floor*.52,{color,step:(len-1.6)/n});
  });
  return f;
}
const wallAt=wall;
const vault=(k,p,x,z,w,l,y,rise,color,yaw=p.angle)=>{const [u,v]=local(p,x,z);k.shape(barrel,color,u,y,v,w,rise*2,l,yaw-p.angle);};

// Sabuga: half a disc in the slope with a white vaulted spine.
function sabuga(k,p){
  const f=spot(p,85597,77942,pi/2),n=k.detail?24:10,q=(r,a,y)=>{const [u,v]=at(f,r*Math.cos(a),-r*Math.sin(a));return [u,y,v];};
  // Looking along the world: u of the frame runs north, -v is west.
  const rings=[[20,17],[52,13],[52,11],[66,8.4],[66,7],[77,5.5],[77,0]];
  for(let i=0;i<n;i++)for(let j=0;j+1<rings.length;j++){
    const a=i*pi/n,b=(i+1)*pi/n,[r,y]=rings[j],[t,h]=rings[j+1];
    const face=[q(r,a,y),q(r,b,y),q(t,b,h),q(t,a,h)],m=q(1,(a+b)/2,0),o=[m[0]-f.x,r===t?0:3,m[2]-f.z];
    facet(k,r===t?0xd9d6cb:j===0?0xaaa89d:0xbab7aa,face,o);
  }
  block(k,p,85605,77940,150,16,13,{yaw:pi/2,roof:0x8d8f86});
  block(k,p,85604,77941,30,20,20,{yaw:pi/2,roof:0xf1f0ea});
  const [u,v]=local(p,85562,77942);k.box(0xeeece4,u,9,v,.1,.1,.1);
  const g=spot(p,85562,77942,0),path=slab(g,78,24);
  mass(k,path,0,14,{style:'curtain',glass:0x5c7580,wall:white,trim:0xe9e7df,floor:7,bay:6,roof:0xf4f3ee,parapet:0});
  vault(k,p,85562,77942,80,26,14,4,0xf6f5f0,0);
  sign(k,{x:at(g,-39,0)[0],z:at(g,-39,0)[1],yaw:g.yaw-pi/2,len:24},'SABUGA',10.6,2.2,'#2d4f63',.6);
}
// Paris Van Java: a hall, a covered shopping street and a garden.
function pvj(k,p){
  block(k,p,84176,78107,92,118,20,{yaw:-.35,wall:0xe9dcc3,roof:0xb9bcb8});
  block(k,p,84180,78066,60,50,25,{yaw:-.6,wall:0xd9c39d,roof:0x9ea3a2});
  for(const x of [84189,84212]){block(k,p,x,78258,20,142,11,{yaw:0,wall:0xefe5d0,roof:0x8d9290});vault(k,p,x,78258,142,20,11.4,4,x<84200?0x8c9291:0xb7bbb8,pi/2);}
  block(k,p,84179,78404,58,44,11,{yaw:.05,wall:0xe9dcc3});vault(k,p,84179,78404,58,44,11.4,6,0xf1f0ea,.05);
  block(k,p,84268,78384,40,84,26,{yaw:0,wall:0xf2ecdd,roof:0xb7a27c});
  trees(k,spot(p,84240,78240,-pi/2),12,14,0,12);trees(k,spot(p,84180,78355,0),5,13,0,10);
  sign(k,wall(...at(spot(p,84288.4,78384,pi/2),0,0),spot(p,0,0,pi/2).yaw,80),'PARIS VAN JAVA',20.5,3.4,'#7c2d3a',.6);
}
// Cihampelas Walk: shops around a garden street and round pavilions in the south.
function ciwalk(k,p){
  block(k,p,85241,78672,82,62,18,{yaw:-.12,wall:0xe6e1d4,roof:0xcfc9ba});
  block(k,p,85312,78757,44,100,17,{yaw:.1,wall:0xdcd2ba,roof:0xd3c7b0});
  block(k,p,85220,78754,13,92,11,{yaw:.02,wall:0xefe9dc,roof:0x85898a});
  block(k,p,85258,78750,26,62,8,{yaw:.02,wall:0xf3efe5});vault(k,p,85258,78750,64,30,8.4,4,0xf4f3ef,pi/2+.02);
  for(const [x,z,r,h] of [[85212,78856,21,11],[85250,78842,20,13],[85195,78896,20,12]]){
    const [u,v]=local(p,x,z);
    k.shape(drum,0xf1eee6,u,h/2,v,r*2,h,r*2);k.shape(drum,0x46606b,u,h*.55,v,r*2+.3,h*.45,r*2+.3);k.shape(drum,0xf7f6f1,u,h+.4,v,r*2.16,.9,r*2.16);k.shape(dome,0xc9d6d9,u,h+.8,v,r*1.2,r*.7,r*1.2);
  }
  trees(k,spot(p,85195,78825,-.9),7,14,0,12);trees(k,spot(p,85284,78760,pi/2),7,10,0,11);
  const f=spot(p,85178,78905,-pi/2);sign(k,{x:at(f,0,4)[0],z:at(f,0,4)[1],yaw:f.yaw,len:36},'CIWALK',8,3.4,'#c1452e',1.2);
}
// Malls that fill their plot: a stepped box with light bands and a name.
function mall(k,p,h,{wall:c=0xe7e2d6,band=0xb8452f,roof=0xa9aaa3}={}){
  mass(k,p.path,0,h,{style:'plain',wall:c,roof,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?9:24)));
    f(0x4a6875,0,3,.12,len-1,4.6,.3);f(band,0,6.6,.3,len+.2,.9,.6);f(band,0,h-1.4,.3,len+.3,1.2,.6);
    for(let i=0;i<n;i++)f(0x6d8a95,((i+.5)/n-.5)*(len-2),h*.62,.12,len/n*.5,h*.28,.25);
  });
}
function bip(k,p){
  mall(k,p,26,{wall:0xeceae3,band:0x2a63a8});
  vault(k,p,85850,80424,118,21,26,8,0x3f7fc4,pi/2);
  const c=spot(p,85912,80386,0),t=at(c,0,0);
  k.frame(t[0],t[1],c.yaw)(0x3f7a56,0,26.5,0,35,.6,36);for(const u of [-8,8])k.frame(...at(c,u,0),c.yaw)(0x3a62a0,0,26.9,0,11,.3,24);
  block(k,p,85925,80428,30,22,4,{y:26,yaw:0,wall:0xe6dcc8});block(k,p,85890,80445,18,40,5,{y:26,yaw:0,roof:0xd8cfb9});
  const w=spot(p,85842,80400,-pi/2);sign(k,{x:w.x,z:w.z,yaw:w.yaw,len:90},'BANDUNG INDAH PLAZA',18,4,'#234f8c',1.6);
}
function paskal(k,p){
  mall(k,p,27,{wall:0xdedfdb,band:0x333a3d,roof:0x9da19d});
  block(k,p,83992,81130,112,34,6,{y:27,roof:0x9aa09f,wall:0xcfd2cd});block(k,p,84062,81126,52,26,7,{y:27,roof:0xeef0ec});
  block(k,p,83967,81192,48,36,8,{y:27,roof:0xa6a69a});block(k,p,84058,81170,60,24,6,{y:27,roof:0x7f8684});
  const c=spot(p,84035,81203);k.frame(c.x,c.z,c.yaw)(0xc4281f,0,28.2,0,74,2.2,20);for(let i=0;i<6;i++)k.frame(...at(c,(i-2.5)*12,0),c.yaw)(0xe24a38,0,29.6,0,3,.8,20);
  const f=spot(p,83905,81160,p.angle-pi/2);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:80},'23 PASKAL',18,5,'#23282b',2);
}
const mallAt=(name,x,z,turn,color,opt,h=24)=>(k,p)=>{mall(k,p,h,opt);const f=spot(p,x,z,turn);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:90},name,h-7,4,color,1.6);};
// St Peter's Cathedral, 1922: white Neo-Gothic with a slender steeple.
function katedral(k,p){
  const d=k.detail,w=0xf6f4ee,tile=0x6d5648;
  k.box(w,-2,6,0,46,12,11);k.box(w,-2,3.4,0,42,6.8,19);
  k.shape(gable,tile,-2,12,0,47,7.4,12.4);
  for(const s of [-1,1])for(let i=0;i<(d?8:3);i++){const u=-22+(i+.5)*42/(d?8:3);k.box(w,u+2.6,5.6,s*9.8,1,11,1.4);k.frame(u,s*9.5,s>0?0:pi)(pane,0,3.6,.1,1.8,4.6,.2);k.frame(u,s*5.5,s>0?0:pi)(pane,0,9.6,.1,1.5,3,.2);k.shape(spire,w,u+2.6,12,s*9.8,1.3,2.2,1.3);}
  k.box(w,8,6,0,9,12,23);k.shape(gable,tile,8,12,0,24,6.6,10,pi/2);
  // West front with its rose window and pinnacles.
  k.frame(-25,0,-pi/2)(w,0,8,.2,13,16,1.6);k.frame(-25,0,-pi/2)(pane,0,11,1.1,4,4,.2);k.frame(-25,0,-pi/2)(0x5a4332,0,2.6,1.1,3,5,.2);
  for(const s of [-1,1]){k.box(w,-25,9.5,s*6.2,2.4,19,2.4);k.shape(spire,w,-25,21.6,s*6.2,2.6,5.6,2.6);}
  // Steeple over the crossing.
  k.box(w,8,16,-8,5.6,32,5.6);k.shape(spire,0x596267,8,39,-8,6,15,6);k.box(0xd8b74e,8,47.6,-8,.25,3,.25);k.box(0xd8b74e,8,48,-8,1.4,.25,.25);
  for(const s of [-1,1])for(const t of [-1,1])k.shape(spire,w,8+s*2.6,34,-8+t*2.6,1.2,4,1.2);
}
// Bank Indonesia: the Javasche Bank of 1918 beside the later office.
function bankIndonesia(k,p){
  const west=block(k,p,85679,81062,48,21,13,{yaw:pi/2,wall:0xf7f5ee,roof:0xb0563b,floor:6});
  hipped(k,west.x,west.z,50,23,13,7,0xa8492f,{yaw:west.yaw});k.shape(drum,0xf7f5ee,west.x,20,west.z,4,4,4);k.shape(dome,0x7f8d8b,west.x,22,west.z,4,4,4);
  const main=block(k,p,85726,81078,68,30,31,{yaw:0,wall:0xf4f3ee,roof:0xd8d9d3,floor:3.7});
  hipped(k,main.x,main.z,70,32,31.6,6,0x85756a,{yaw:main.yaw});
  const south=block(k,p,85731,81112,36,30,9,{yaw:0,wall:0xeeebe2,roof:0x3a3b3d});hipped(k,south.x,south.z,38,32,9,7,0x343537,{yaw:south.yaw});
  const f=spot(p,85726,81062,pi);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:60},'BANK INDONESIA',27.4,2.2,'#1f3f73',.8);
}
function pasarBaru(k,p){
  mall(k,p,32,{wall:0xeadfc8,band:0xb23a2c,roof:0x8f8c82});
  const red=0xb4452f;
  for(const [x,z,w,l] of [[85075,81350,84,14],[85102,81400,16,84],[85068,81410,42,22]]){const f=spot(p,x,z);k.box&&mass(k,slab(f,w,l),32,37,{style:'plain',wall:0xf1ead9,roof:red,parapet:0});hipped(k,f.x,f.z,w+2,l+2,37,4.4,red,{yaw:f.yaw});}
  block(k,p,85108,81438,17,26,58,{wall:0xf2efe6,floor:3.6,bay:4});
  const f=spot(p,85120.5,81385,p.angle+pi/2);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:70},'PASAR BARU',24,4.6,'#a32c20',1.4);
}
// Stadion Siliwangi: open terraces around the track, one covered stand.
function siliwangi(k,p){
  const n=k.detail?56:28,belt=(color,a,b,y,c,e,h,up)=>{const g=oval(a,b,n),o=oval(c,e,n);for(let i=0;i<n;i++){const j=(i+1)%n;facet(k,color,[[g[i][0],y,g[i][1]],[g[j][0],y,g[j][1]],[o[j][0],h,o[j][1]],[o[i][0],h,o[i][1]]],up?[0,1,0]:[g[i][0],0,g[i][1]]);}};
  for(let i=0;i<4;i++){const t=i*3.6;belt(i%2?0xd9d3b8:0xc9c3a6,86+t,58+t,1+i*1.7,86+t+3.6,58+t+3.6,1+(i+1)*1.7,true);}
  belt(0xb5b19c,100.4,72.4,0,100.4,72.4,7.8);
  mass(k,vec(oval(85,57,n)),0,.5,{style:'plain',wall:0x7a4a3c,roof:0x84503f,parapet:0});
  k.box(0x3f7a3a,0,.6,0,108,.3,70);for(let i=0;i<6;i++)k.box(0x4b8a42,-45+i*18,.7,0,9,.2,68);
  for(const [x,z,w,l] of [[0,33,104,.4],[0,-33,104,.4],[52,0,.4,66],[-52,0,.4,66],[0,0,.4,66]])k.box(white,x,.86,z,w,.1,l);
  const f=spot(p,86754,80592),side=Math.sign(f.z);
  k.box(0xdcd9cd,0,5,side*68,76,10,9);facet(k,0x8fa6b8,[[-40,15,side*56],[40,15,side*56],[40,17.6,side*74],[-40,17.6,side*74]]);
  for(let i=0;i<=8;i++)k.box(0xe3e3dc,(i-4)*9.6,8.6,side*71,.7,17,.7);
}
// Faculty of Law of Padjadjaran University on Dipati Ukur.
function unpad(k,p){
  for(const [x,z,w,l,t,h] of [[86561,79890,34,28,-.45,13],[86552,79912,28,30,-.45,11],[86536,79944,26,42,0,10]]){
    const f=block(k,p,x,z,w,l,h,{yaw:t,wall:0xf1ecdf,roof:0x7a4a39});hipped(k,f.x,f.z,w+3,l+3,h,6.4,0x75402f,{yaw:f.yaw,over:1});
  }
  trees(k,spot(p,86520,79905,1.1),5,15,0,11);
  const f=spot(p,86536,79965.4,0);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:26},'UNIVERSITAS PADJADJARAN',7.6,1.3,'#23406e',.4);
}
// Telkom University: the round Landmark Tower and the shell of the hall.
function tult(k,p){
  const ring=r=>vec(Array.from({length:36},(_,i)=>[r*Math.cos(i*pi/18),r*Math.sin(i*pi/18)]));
  mass(k,ring(31),0,9,{style:'band',wall:white,glass:0x33505c,roof:0xd9dad4});
  mass(k,ring(27),9,82,{style:'band',wall:0xe9eceb,glass:0x27424e,trim:0xf7f8f6,floor:3.8,bay:4,roof:0xbfc3c0,parapet:1.6});
  // Two red ribbons climb around it.
  if(k.detail)for(const c of [0,pi])for(let i=0;i<26;i++){const a=c+i*.12,y=9+i*2.8,q=(t,h)=>[27.7*Math.cos(t),h,27.7*Math.sin(t)];facet(k,0xb6252a,[q(a,y),q(a+.12,y+2.8),q(a+.12,y+7),q(a,y+4.2)],[Math.cos(a),0,Math.sin(a)]);}
  k.shape(drum,0xf4f5f2,0,86,0,38,8,38);k.shape(drum,0x33505c,0,86,0,38.4,3,38.4);k.shape(drum,0xf4f5f2,0,92,0,16,5,16);
}
function telkomHall(k,p){
  mass(k,p.path,0,8,{style:'curtain',glass:0x4a6d7a,wall:white,trim:0xe6e6df,floor:4,bay:5,roof:0xe9e5d8,parapet:0});
  // Ribs run from one tip and spread like a leaf.
  const r=p.path.map(v=>[v.x,v.y]),top=17,m=r.length;
  for(let i=0;i<m;i++){const [a,b]=[r[i],r[(i+1)%m]];facet(k,i%2?0xf1ecdd:0xe2dac6,[[a[0],8,a[1]],[b[0],8,b[1]],[b[0]*.5,top-2,b[1]*.5],[a[0]*.5,top-2,a[1]*.5]]);facet(k,i%2?0xe9e3d2:0xf4f0e4,[[a[0]*.5,top-2,a[1]*.5],[b[0]*.5,top-2,b[1]*.5],[0,top,0]]);k.beam(0xffffff,[a[0],8.2,a[1]],[a[0]*.5,top-1.8,a[1]*.5],.7);}
}
// IKEA Kota Baru Parahyangan.
function ikea(k,p){
  const blue=0x0f5aa6,yellow=0xf6cf1f;
  mass(k,p.path,0,14,{style:'plain',wall:blue,roof:0xeceeec,parapet:1.4});
  k.box(yellow,0,14.6,56.3,163,.8,.5);k.box(blue,-10,6,66,80,12,20);k.box(0xf1f2ef,-10,12.2,66,81,.5,21);
  k.box(0x86a5b2,-10,3.4,76.2,60,6,.3);
  for(const f of [wall(-10,76.3,0,80),wall(-81.2,0,-pi/2,112),wall(81.2,0,pi/2,112)]){k.frame(f.x,f.z,f.yaw)(yellow,0,8.6,.2,26,6.4,.3);sign(k,f,'IKEA',8.8,4.6,'#0f5aa6',.6);}
  if(k.detail)for(let i=0;i<16;i++)k.box(0xb9bfbe,-66+(i%8)*18,15.2,-36+Math.floor(i/8)*40,5,1.6,3);
}
function royale(k,p){
  const path=soft(p.path,3,2);
  mass(k,path,0,12,{style:'plain',wall:0xe9dfc8,roof:0xb9b19d});
  mass(k,grow(path,-6),12,70,{style:'band',wall:0xf1e8d4,glass:0x4d6872,trim:0xcfb98c,floor:3.4,bay:3.6,roof:0xb7a98d,parapet:1.6});
  mass(k,grow(path,-17),70,75,{style:'plain',wall:0xe2d3b3,roof:0x7d5a45,parapet:0});
}
// Gasibu: a red running track on the axis of Gedung Sate.
function gasibu(k){
  mass(k,vec(oval(74,34,k.detail?48:24)),0,1.1,{style:'plain',wall:0xb0503d,roof:0xb9543f,parapet:0});
  mass(k,vec(oval(66,26,k.detail?48:24)),1.1,1.3,{style:'plain',wall:0x4c8a3a,roof:0x56913f,parapet:0});
  k.box(0xd8d2c3,0,1.4,0,9,.2,50);k.box(0xd5dadb,0,7,0,.18,14,.18);k.box(0xd5222a,1.1,13.3,0,2.2,.8,.08);k.box(white,1.1,12.5,0,2.2,.8,.08);
}
// Braga Permai, a cafe on Jalan Braga since 1923.
function braga(k,p){
  mass(k,p.path,0,8,{style:'plain',wall:0xf6f0df,roof:0x8c4c38,parapet:0});
  hipped(k,0,0,27.4,17,8,4.2,0x93503a,{over:1});
  for(const s of [-1,1]){const f=wall(s*13.1,0,s*pi/2,15.7);row(k,f,4,4.8,1.8,2.2,{color:pane,step:3.6});row(k,f,3,.4,3,3.2,{geo:round,color:pane,trim:white,step:4.6});k.frame(f.x,f.z,f.yaw)(0x2f6b4c,0,4.1,1.6,14.6,.3,3.2);sign(k,f,'BRAGA PERMAI',7.4,.9,'#6b2c22',.4);
    if(k.detail)for(let i=0;i<4;i++){const [u,v]=at(f,(i-1.5)*3.6,4.2);k.shape(cone,i%2?0xd9b35a:0xf2ede0,u,2.6,v,2.6,.9,2.6);k.box(0x7a5a45,u,1.2,v,.14,2.4,.14);}}
}
// Farmhouse Lembang: half-timbered gables and a windmill.
function farmhouse(k,p){
  k.box(0xf3ead5,0,3.6,0,30,7.2,20);k.shape(gable,0x8c4a35,0,7.2,0,32,7.6,22);
  for(const s of [-1,1]){for(let i=0;i<7;i++)k.box(0x5b3f2f,(i-3)*4.7,3.6,s*10.1,.4,7.2,.3);k.box(0x5b3f2f,0,3.8,s*10.1,30,.4,.3);row(k,wall(0,s*10.1,s>0?0:pi,30),6,4.4,1.7,1.8,{color:pane,step:4.7});}
  k.shape(taper,0xefe4cc,22,6.5,-4,7,13,7);k.shape(cone,0x6e4a36,22,14.6,-4,7,3.4,7);
  for(let i=0;i<4;i++){const a=i*pi/2+.5;k.beam(0xf4efe2,[22,12.4,.2],[22+7*Math.cos(a),12.4+7*Math.sin(a),.2],.7);}
}

// Cimahi, 1884: tiled hall, two wide gabled porches, a roof over two tracks,
// long platform roofs and a southern hall. Tracks run along local u.
function cimahi(k,p){
  const {box}=k,mint=0xbfe3df,sea=0x3f9d92,tileC=0xb9573a,pale=0xe9ece6,grey=0x9fa7a4,metal=0xaeb5b8,mast=0x8fb9b6;
  box(0xb9b4a6,0,.5,-2.9,68,1,4.6);box(0xe8c63a,0,1.03,-4.7,68,.08,.3);
  box(pale,-4,2.9,2.9,45,5,7.2);box(sea,-4,.7,2.9,45.2,1.4,7.4);hipped(k,-4,2.9,45,7.2,5.4,2.9,tileC,{over:1.1});
  box(pale,26,2.5,-.4,15,4.2,5);hipped(k,26,-.4,15,5,4.6,1.8,tileC,{over:.8});box(pale,-30.6,2.5,-.4,7,4.2,5);hipped(k,-30.6,-.4,7,5,4.6,1.8,tileC,{over:.8});
  row(k,wall(12.5,6.5,0,10),3,1.6,2.2,2.5,{color:pane,trim:sea});row(k,wall(-4,-.7,pi,42),9,1.4,2.4,2.9,{color:pane,trim:sea});
  // Porches: open gable fronts on square posts, blue-green sheets above.
  for(const [u,v0,v1,w] of [[-2.2,6.4,14.4,15.4],[-18,6.4,9.8,12]]){
    const l=v1-v0,h=w/2+.9,y=5.2,r=3.6;
    pitched(k,u,(v0+v1)/2+.3,l+1.8,w+1.8,y,r,metal,pi/2);
    for(const s of [-1,1]){
      facet(k,0x63bdc4,[[u+s*(h-.5),y+.12,v0],[u+s*(h-.5),y+.12,v1],[u,y+r-.12,v1],[u,y+r-.12,v0]],[-s*.3,-1,0]);
      k.beam(metal,[u+s*h,y+.05,v1+1.25],[u,y+r+.05,v1+1.25],.26);
      if(k.detail)for(let i=1;i<5;i++)box(steel,u+s*h*i/5,y+r*(1-i/5)-.3,(v0+v1)/2,.12,.16,l);
      for(const z of [v1-.4,v0+1.2])box(mast,u+s*(w/2-.7),2.8,z,.6,5.4,.6);
      k.beam(steel,[u+s*(w/2-.7),4.6,v1-.4],[u+s*2.6,y+r-1.7,v1-.4],.13);
    }
    // The gable wall behind: three fan windows above a lean-to canopy.
    facet(k,mint,[[u-w/2,5,v0+.35],[u+w/2,5,v0+.35],[u,y+r-.3,v0+.35]],[0,0,1]);box(mint,u,2.7,v0+.1,w-1,5,.5);
    for(const i of [-1,0,1]){k.shape(round,sea,u+i*3.3,4.1,v0+.42,2.9,i?1.7:2,.14);k.shape(round,0x26353a,u+i*3.3,4.1,v0+.52,2.3,i?1.35:1.65,.14);if(k.detail)for(const a of [-.6,0,.6])k.beam(mint,[u+i*3.3,4.15,v0+.62],[u+i*3.3+Math.sin(a),4.15+1.2*Math.cos(a),v0+.62],.05);}
    box(0x55a9a8,u,3.75,v0+1.1,w-2,.16,1.7);box(0x2a383c,u,1.95,v0+.4,w-4,3,.12);for(let i=-3;i<=3;i++)box(mast,u+i*(w-4)/6,1.95,v0+.5,.16,3,.1);
  }
  box(0xc9c4b8,-4.5,.12,13.4,41,.24,13);
  // The high sheet roof over platform one and its two tracks.
  for(let i=0;i<8;i++){const u=-32+i*9.2;for(const z of [-3.6,-14.35])box(mast,u,4.2,z,.35,8.4,.35);k.beam(steel,[u,8.1,-14.4],[u,8.1,-.6],.14);}
  box(0x9db0a8,0,8.6,-7.3,69,.3,14);for(let i=0;i<(k.detail?17:0);i++)box(0x8b9f98,-32+i*4,8.82,-7.3,.2,.16,14);
  // Island platform and the southern platform under long roofs.
  for(const [u,v,len,c,over] of [[4,-18.1,202,0xeceeec,5.2],[14,-30.4,222,0xa9aeae,5.2]]){
    box(0xb9b4a6,u,.5,v,len,1,4.6);for(const s of [-1,1])box(0xe8c63a,u,1.03,v+s*2.1,len,.08,.25);
    pitched(k,u,v,len-8,over,5.1,.7,c);
    for(let i=0,n=Math.floor(len/(k.detail?9:18));i<n;i++){const x=u-len/2+7+i*(len-14)/(n-1);box(mast,x,3,v,.3,4.4,.3);if(k.detail&&i%3===1)box(0x4e7f86,x+3,1.35,v,2.4,.4,.7);}
    k.light(0xfff0c8,u,4.8,v,len-20,.08,.3);
  }
  // Southern hall with its square hipped centre.
  box(pale,-1.4,3,-40.4,62,6,12.4);pitched(k,-1.4,-40.4,63,13.6,6,3.1,0xc3c7c5);
  box(pale,0,4,-43,16.4,8,16.6);hipped(k,0,-43,16.4,16.6,8,4,0xe4e5e0,{over:.4});
  for(const s of [-1,1])row(k,wall(s*20-1,-46.6,pi,22),5,1.6,2.4,3,{color:pane,trim:sea});row(k,wall(0,-51.3,pi,15),4,1,3.4,2.8,{color:pane,trim:sea});
  sign(k,wall(0,-51.3,pi,15),'STASIUN CIMAHI',6.4,1.1,'#1f4f8a',.15);
  // Pedestrian bridge at the western end.
  box(white,125.5,7.7,-15.6,3.2,.35,26);for(const s of [-1,1]){box(white,125.5+s*1.55,8.4,-15.6,.12,1.1,26);if(k.detail)for(let i=0;i<8;i++)box(white,125.5+s*1.5,9.4,-27.6+i*3.45,.14,3,.14);}
  box(0xdfe5e6,125.5,10.9,-15.6,3.8,.25,26.4);for(const v of [-3.2,-18.2,-28.2])for(const s of [-1,1])box(white,125.5+s*1.3,3.8,v,.4,7.6,.4);
  // Pierced screen by the street with the big letters.
  for(let i=0;i<(k.detail?26:0);i++)for(let j=0;j<4;j++)box(0xa9a797,-13+i*.62,1+j*.52,33.33,.3,.3,.08);
  box(cream,-5.2,1.6,33,17,2.5,.6);for(const u of [-14.2,3.8])box(cream,u,1.8,33,1.1,3.6,1.1);
  for(const [u,w] of [[-16.4,3.4],[8.4,8]]){box(0x2f7a5f,u,2.6,33,w,.12,.12);box(cream,u,.4,33,w,.8,.4);for(let i=0;i<=(k.detail?w*2.5:0);i++)box(0x2f7a5f,u-w/2+i*.4,1.7,33,.07,1.9,.07);}
  const f=wall(-5.2,33.3,0,17);sign(k,f,'K',1.9,2,'#1d3f8f',.5,-6.6);sign(k,f,'A',1.9,2,'#e2502c',.5,-5.1);sign(k,f,'I',1.9,2,'#1d3f8f',.5,-3.95);sign(k,f,'Cimahi',1.9,1.7,'#5f86b8',.5,2.2);
  k.shape(post,white,13,5,18.6,.14,10,.14);box(0xd0202b,13.8,9.5,18.6,1.5,.5,.05);box(0xffffff,13.8,9,18.6,1.5,.5,.05);
  for(const [u,v,h] of [[-23,18,6],[9,18,6]])k.tree(u,v,h);
}

// Cipanas Palace: a white timber hall in chalet style looking east to a fountain.
function istanaCipanas(k,p){
  const {box,shape}=k,red=0x8c4030,wood=0xf7f5ee,wallC=0xf1ebd6,brick=0x8d4a2b,shut=0xdfe2da;
  box(0x9f978a,0,.6,-16,21.4,1.2,21.8);box(0x9f978a,.5,.6,2.3,35,1.2,15.2);box(0x9f978a,.4,.6,17.5,17,1.2,16);
  box(wallC,0,3.3,-16,21,4.4,21.4);box(wallC,.5,3.3,2.3,34.6,4.4,14.8);box(wallC,.4,3.3,13,16.2,4.4,8);
  pitched(k,.5,2.3,37,17.4,5.5,3.3,red);pitched(k,0,-14.4,26,23.6,5.5,3.5,red,pi/2);pitched(k,.4,14.9,27.6,20.4,5.5,4.1,red,pi/2);
  for(const s of [-1,1]){
    facet(k,wood,[[.5+s*17.4,5.4,-5],[.5+s*17.4,5.4,9.6],[.5+s*17.4,8.6,2.3]],[s,0,0]);
    row(k,wall(.5+s*17.3,2.3,s*pi/2,14),3,2.2,2.3,1.6,{color:shut,trim:wood});row(k,wall(s*10.5,-16,s*pi/2,20),5,2.2,2.3,1.7,{color:shut,trim:wood});
    row(k,wall(s*13.4,9.7,0,8),2,2.2,2.3,1.6,{color:shut,trim:wood});
  }
  facet(k,wood,[[-10,5.4,-26.75],[10,5.4,-26.75],[0,8.7,-26.75]],[0,0,-1]);row(k,wall(0,-26.7,pi,20),5,2.2,2.3,1.7,{color:shut,trim:wood});
  // Glazed verandas with arched heads on both sides of the front wing.
  for(const s of [-1,1]){const f=wall(.4+s*8.1,14.6,s*pi/2,12);row(k,f,6,2,2.8,1.6,{geo:round,color:0x9fbcc0,trim:wood});const g=k.frame(f.x,f.z,f.yaw);g(wood,0,1.7,.2,12.4,.7,.3);}
  // Front gable: boards, brackets, fretwork, finial and the golden Garuda.
  const v=24.6,y=5.6,x=.4;
  facet(k,wood,[[x-7.6,y+.5,v],[x+7.6,y+.5,v],[x+7.6,y+1,v],[x,y+3.75,v],[x-7.6,y+1,v]],[0,0,1]);
  if(k.detail)for(let i=-14;i<=14;i++)box(0xdcd9ce,x+i*.5,y+.5+(3.1-Math.abs(i)*.19)/2,v+.05,.06,3.1-Math.abs(i)*.19,.08);
  for(const s of [-1,1]){
    k.beam(wood,[x+s*10.3,y+.1,28.75],[x,y+4.35,28.75],.24);k.beam(wood,[x+s*7.4,y+.6,v+.15],[x,y+3.5,v+.15],.1);
    if(k.detail)for(let i=0;i<22;i++)box(wood,x+s*(.4+i*.45),y+4.62-i*.186,28.75,.2,.3,.1);
    k.beam(wood,[x+s*7.4,y-.9,v],[x+s*8.6,y+.6,28.4],.14);k.beam(wood,[x+s*4,y+.6,v],[x+s*4.4,y+2.3,28.4],.12);
    for(const t of [1,-1])box(0x6d6a60,x+s*4.6,y+1.35,v+.08,.24,.24,.1);
  }
  facet(k,wood,[[x-2.6,y+3.2,28.7],[x+2.6,y+3.2,28.7],[x,y+4.2,28.7]],[0,0,1]);shape(spire,wood,x,y+5.5,28.7,.34,1.9,.34);
  box(0xc9992e,x,y+1.9,v+.3,.5,.95,.2);for(const s of [-1,1]){k.beam(0xc9992e,[x,y+1.75,v+.3],[x+s*.8,y+2.3,v+.3],.16);k.beam(0xc9992e,[x+s*.7,y+2.3,v+.3],[x+s*.66,y+1.6,v+.3],.13);}box(0xc9992e,x,y+1.3,v+.3,.9,.2,.2);
  // Lean-to roof and the porch: four posts on brick pedestals, marble steps.
  facet(k,red,[[x-7.6,y+.5,v],[x+7.6,y+.5,v],[x+8.5,y-.35,28.3],[x-8.5,y-.35,28.3]]);facet(k,wood,[[x-7.6,y+.35,v],[x+7.6,y+.35,v],[x+8.5,y-.5,28.3],[x-8.5,y-.5,28.3]],[0,-1,0]);
  for(const s of [-1,1])facet(k,red,[[x+s*7.6,y+.5,v],[x+s*8.5,y-.35,28.3],[x+s*8.1,y-.35,v-4.5],[x+s*7.6,y+.5,v-4.5]]);
  if(k.detail)for(let i=-18;i<=18;i++)box(wood,x+i*.46,y-.62,28.25,.34,.4,.08);else box(wood,x,y-.6,28.25,17,.4,.08);
  box(0xe9dfc6,x,1.3,22.4,15.6,.12,10.8);box(0x9f978a,x,.6,24.6,15.2,1.2,5);
  for(const u of [-7,-2.5,2.5,7]){
    const e=Math.abs(u)>5,w=e?1.9:.9;box(brick,x+u,1.05,27.3,w,2.1,2.2);box(0xa9653f,x+u,2.15,27.3,w+.15,.16,2.35);if(k.detail)for(let i=0;i<4;i++)box(0x6f3820,x+u,.4+i*.45,27.3,w+.03,.05,2.23);
    for(const o of e?[-.6,.6]:[0]){box(wood,x+u+o,3.55,27.6,.24,2.7,.24);box(wood,x+u+o,2.5,27.6,.42,.5,.42);}
    if(e&&k.detail)for(let i=0;i<4;i++)k.beam(wood,[x+u-.6,2.5+i*.6,27.6],[x+u+.6,3.1+i*.6,27.6],.05);
    for(const s of [-1,1])if(Math.abs(u+s*2)<7)k.beam(wood,[x+u,3.9,27.6],[x+u+s*1.4,4.85,27.6],.09);
  }
  box(wood,x,4.95,27.6,15.4,.22,.26);
  for(const u of [-4.75,0,4.75])for(let i=0;i<7;i++)box(i%2?0xe8dcc0:0xdccba6,x+u,1.25*(1-i/7)/2,26.6+i*.42,u?3.2:4,1.25*(1-i/7),.44);
  for(const u of [-4,0,4]){box(shut,x+u,2.8,17.1,1.9,3,.14);box(0x90a0a0,x+u,3.1,17.2,1.3,1.8,.1);}k.light(0xffe9b0,x,4.2,22.5,.7,.6,.7);
  // Lookout above the crossing, a small gabled lantern with a mast.
  box(wood,2,9.4,.4,4,2.6,4);row(k,wall(2,2.4,0,4),3,8.9,1.3,.9,{color:0x8fa9ad});row(k,wall(2,-1.6,pi,4),3,8.9,1.3,.9,{color:0x8fa9ad});for(const s of [-1,1])row(k,wall(2+s*2,.4,s*pi/2,4),3,8.9,1.3,.9,{color:0x8fa9ad});
  pitched(k,2,.4,5.6,5.4,10.7,1.3,red,pi/2);for(const s of [-1,1])facet(k,wood,[[-.2,10.8,.4+s*2.5],[4.2,10.8,.4+s*2.5],[2,11.9,.4+s*2.5]],[0,0,s]);k.shape(post,0xd8dcdc,2,13.6,.4,.1,3.4,.1);
  // Round pool with a petalled rim and a tiered fountain.
  const c={x:-6.4,z:42.6};shape(drum,0xe9e4d6,c.x,.3,c.z,12.6,.6,12.6);shape(drum,0x5f9ea6,c.x,.4,c.z,11,.62,11);
  for(let i=0;i<24;i++){const a=i*pi/12;k.frame(c.x,c.z,a)(i%2?0xf4f1e6:0xd8d2c2,0,.62,5.85,1.35,.5,.8);}
  for(const [d,h,w] of [[1.4,1,3.4],[.8,2,2],[.4,2.7,1]]){shape(drum,0x4c4f4a,c.x,h-.35,c.z,d,1,d);shape(drum,0x5c5f58,c.x,h+.1,c.z,w,.22,w);}
  if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4;k.beam(0xdcecee,[c.x,3.2,c.z],[c.x+Math.cos(a)*1.4,2.5,c.z+Math.sin(a)*1.4],.05);}
  if(k.detail)for(const s of [-1,1])for(let i=0;i<5;i++)shape(ball,i%2?0xa23a3f:0x5d8a45,s*(11.7+i*1.1),.5,11.2,1.3,1.1,1.3);
}

// Jatiluhur: a curved rock-fill dam 1.2 km long and, in the lake beside it,
// the round tower 90 m across that swallows the flood like a morning glory.
const crestLine=[[-640,-6],[-609.7,-7.2],[-2.3,-32.3],[360.5,-17.1],[571.6,2.3],[640,6]];
const sag=u=>{const i=Math.max(1,crestLine.findIndex(q=>q[0]>=u)),[a,b]=crestLine[i-1],[c,d]=crestLine[i];return b+(d-b)*(u-a)/(c-a);};
const ring=n=>{const lathe=(...q)=>new THREE.LatheGeometry(q.map(([r,y])=>new THREE.Vector2(r,y)),n);
return {deck:lathe([39.6,72.9],[47,72.9],[47,74.4],[39.6,74.4],[39.6,72.9]),base:lathe([46.4,56],[46.4,64.2]),
  sill:lathe([46.4,63.9],[47.7,64.5],[48,65.5],[47.2,66.6],[45.4,67.1],[42.6,66.8]),cone:lathe([42.7,66.85],[36,65.8],[27,63.6],[17,62])};};
const rings=[ring(24),ring(64)];
function jatiluhur(k){
  const {box,shape}=k,glory=rings[+!!k.detail],top=74.5,blue=0x2f73c4,yellow=0xe7b322,salmon=0xd98362,rock=0x84786a,concrete=0xb7b1a4;
  embankment({...k,ground:(u,v)=>k.ground(u,v+sag(u)),m:Object.create(k.m,{vertex:{value:(x,y,z,...r)=>k.m.vertex(x,y,z+sag(x),...r)}})},
    {from:-614,to:592,top,width:11,up:{run:2.8,colors:[rock,0x807467]},down:{run:2.35,colors:[0x68833f,0x8b806f,0x877b6b,0x8a7f6b,0x68833f,0x627d3c,0x6c8742,0x657f3e,0x6f8944,0x67813f,0x6d8742]},road:0x6d7176});
  for(let u=-600;u<580;u+=k.detail?20:100){
    const w=k.detail?20:100,a=[u,sag(u)],b=[u+w,sag(u+w)],yaw=Math.atan2(a[1]-b[1],w),f=k.frame(u+w/2,(a[1]+b[1])/2,yaw);
    for(const s of [-1,1])f(0xd3cdbf,0,top+.45,s*5.1,w,.9,.45);if(k.detail)f(0xf4f4ee,0,top+.1,0,9,.12,.25);
  }
  // Pale drains on the grass side: the long wall and two berms.
  const slope=(u,v)=>top-(v-sag(u)-5.5)/2.35;
  const line=(q,r,c)=>{for(let i=1;i<q.length;i++)for(let j=0,n=Math.ceil(Math.abs(q[i][0]-q[i-1][0])/20);j<n;j++){const P=t=>{const u=q[i-1][0]+(q[i][0]-q[i-1][0])*t/n,v=q[i-1][1]+(q[i][1]-q[i-1][1])*t/n;return [u,Math.max(slope(u,v),k.ground(u,v))+.3,v];};k.beam(c,P(j),P(j+1),r);}};
  line([[428,111],[413.6,104],[104.8,40.2],[24.6,35.7]],.9,0xf0eee6);
  for(const [y,a,b] of [[33,-230,300],[13,-120,230]]){const q=[];for(let u=a;u<=b;u+=20)q.push([u,sag(u)+5.5+(top-y)*2.35]);if(k.detail)line(q.filter(([u,v])=>k.ground(u,v)<y-.5),.45,0xb9b59c);}
  // The spillway ring: sill, dark funnel, posts, big round piers and the deck.
  const cx=60.4,cz=-115.4,piers=[[11.6,46.4],[-20.4,38.4],[-38.4,-20.6],[-17.4,-42.1],[5.6,-48.6],[35.6,-34.6],[49.6,-3.6],[43.6,21.9]].map(([u,v])=>Math.atan2(u,v));
  const on=(a,r)=>[cx+Math.sin(a)*r,cz+Math.cos(a)*r];
  shape(glory.base,concrete,cx,0,cz,1,1,1);shape(glory.sill,0xd9ab2b,cx,0,cz,1,1,1);shape(glory.cone,0x9b7a62,cx,0,cz,1,1,1);shape(glory.deck,0xc9bfa9,cx,0,cz,1,1,1);
  shape(drum,0x1c2326,cx,62.6,cz,37,.4,37);box(0xb06a48,cx,63.2,cz,3,1.4,34);
  for(let i=0;i<48;i++){
    const a=i*pi/24,f=k.frame(cx,cz,a),near=piers.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.075);
    if(!near&&i%2)f(0x8b857a,0,70,42.6,.8,6.2,5);
    if(k.detail){f(blue,0,75.6,46.7,6.15,.12,.12);f(blue,0,75,46.7,6.15,.1,.1);f(blue,0,75.6,40,5.3,.12,.12);for(const s of [-.5,0,.5])f(blue,s*6,75,46.7,.12,1.2,.12);}
    else if(i%2)f(blue,0,75.1,46.4,12.2,1,.16);
    const d=a>pi?a-2*pi:a;if(d>piers[1]+.06&&d<piers[0]-.06)f(0xd8a63a,0,70,45.6,6,5.8,.4);
  }
  piers.forEach((a,i)=>{const [u,v]=on(a,47.2);shape(k.detail?drum:post,salmon,u,66,v,7.6,20,7.6);if(k.detail)shape(drum,concrete,u,60.6,v,7.75,5,7.75);k.frame(cx,cz,a)(salmon,0,68.6,43.4,7.4,14.8,7);shape(k.detail?drum:post,0xc9bfa9,u,76.1,v,7.9,.3,7.9);
    if(i<1){const f=wall(u,v,a,7);sign(k,f,'WADUK SERBAGUNA',72.6,.8,'#ffd23c',3.9);sign(k,f,'IR. H. DJUANDA',71.2,.8,'#ffd23c',3.9);}});
  // Blue truss bridge from the crest.
  for(const s of [-1,1]){const A=[57.7+s*1.5,-69],B=[56.2+s*1.5,-35];
    for(const y of [74.4,76.8])k.beam(blue,[A[0],y,A[1]],[B[0],y,B[1]],.2);
    for(let i=0;i<9;i++){const q=t=>[A[0]+(B[0]-A[0])*t/9,A[1]+(B[1]-A[1])*t/9],a=q(i),b=q(i+1);k.beam(blue,[a[0],i%2?74.4:76.8,a[1]],[b[0],i%2?76.8:74.4,b[1]],.12);}}
  k.frame(56.95,-52,.044)(0x8d9398,0,74.45,0,2.8,.2,34);
  // Two yellow cranes on the deck.
  const crane=(a,h,jib,back,yaw)=>{const [u,v]=on(a,43.4),y=74.4,e=[Math.sin(yaw),Math.cos(yaw)],n=k.detail?Math.round(h/2.4):2;
    for(const s of [-1,1])for(const t of [-1,1])k.beam(yellow,[u+s,y,v+t],[u+s,y+h,v+t],.16);
    for(let i=0;i<n;i++)for(const s of [-1,1]){k.beam(yellow,[u-s,y+i*h/n,v+s],[u+s,y+(i+1)*h/n,v+s],.09);k.beam(yellow,[u+s,y+i*h/n,v-s],[u+s,y+(i+1)*h/n,v+s],.09);}
    const P=(d,z,o=0)=>[u+e[0]*d+e[1]*o,y+z,v+e[1]*d-e[0]*o];box(yellow,u,y+h+.6,v,2.6,1.4,2.6);box(white,...P(1.8,h+.4,1.2),1.4,1.8,1.4);
    for(const o of [-.6,.6])k.beam(yellow,P(-back,h+1.4,o),P(jib,h+1.4,o),.14);k.beam(yellow,P(-back,h+2.8),P(jib,h+2),.14);for(let d=-back;d<jib;d+=k.detail?2.4:99)k.beam(yellow,P(d,h+1.4,.6),P(d+1.2,h+2.5),.07);
    k.beam(yellow,P(0,h+1),P(0,h+6),.3);if(!k.detail)return;k.beam(0x7a6a30,P(0,h+6),P(jib*.8,h+2.1),.06);k.beam(0x7a6a30,P(0,h+6),P(-back,h+2.6),.06);
    box(0x8f8f88,...P(-back+1,h+.6),2,2,2);k.beam(0x3b3b3b,P(jib*.7,h+1.4),P(jib*.7,h-5),.05);};
  crane(3.02,15,24,9,2.2);crane(-.14,5,12,5,-1.9);
  // Outlet works and the round vents at the toe.
  const g=(u,v)=>k.ground(u,v),y1=Math.max(g(11,173),0);
  k.frame(11.3,173.4,-.27)(0xe9e6dc,0,y1+4,0,18,9,17);k.frame(11.3,173.4,-.27)(0xbdb9ad,0,y1+8.8,0,19,.8,18);k.frame(47,172,-.27)(orange,0,y1+3.5,0,11,1,8);k.frame(34,171,-.27)(concrete,0,y1+1,0,38,5,9);
  for(const [u,v] of [[17,152],[12,160]]){shape(drum,0x8f948f,u,y1+2.6,v,7,7,7);shape(dome,0xa9ada8,u,y1+6,v,7,2.4,7);}
}
const orange=0xe08a35;

// Gunung Padang: five terraces of andesite columns along a ridge, the widest
// in the north. Plan and levels follow the 2012 laser survey.
const terrace=[[[-21.8,60.9],[21.8,60.9],[20,33.6],[-22,33.6],5.4],[[-13,22],[15.5,22],[10.2,-3.1],[-11,-3.1],14.8],[[-10.4,-3.1],[9.6,-3.1],[8.8,-21.6],[-8.8,-21.6],15.2],[[-8.8,-21.6],[8.8,-21.6],[8.8,-39.5],[-8.8,-39.5],16.2],[[-8.8,-39.5],[8.8,-39.5],[8.2,-60.9],[-8.2,-60.9],18.4]];
const flank=[[21.8,60.9,4],[20,34,4],[17,32.6,5],[15.5,22,13.4],[10,-3.1,13.6],[8.9,-21.6,14.4],[8.9,-39.5,15.4],[8.8,-41,17],[8.2,-60.9,17],[-8.2,-60.9,17],[-8.8,-41,17],[-8.9,-39.5,15.4],[-9,-21.6,14.4],[-11,-3.1,13.6],[-13,22,13.4],[-15,32.6,5],[-22,34,4],[-21.8,60.9,4]];
const basalt=new THREE.BoxGeometry(),upright=new THREE.CylinderGeometry(.42,.55,1,5);
function gunungPadang(k){
  const lawn=0x718c44,tones=[0x5a4f58,0x4c444d,0x6a5e63,0x574e4c,0x736870],near=k.detail;let seed=7;
  const R=(a=1,b=0)=>{seed=seed*16807%2147483647;return b+(a-b)*seed/2147483647;},tone=()=>tones[Math.floor(R()*5)];
  const lie=(u,y,v,yaw=R(pi),l=R(2.2,1))=>{const s=near?1:1.7,d=R(.62,.36)*s;k.shape(basalt,tone(),u,y+d*.3,v,l*s*(near?1:1.6),d,d*1.15,yaw);};
  const stand=(u,y,v)=>{const h=R(1.7,.8);k.shape(near?upright:basalt,tone(),u,y+h/2-.1,v,.55,h,.5,R(pi));};
  for(const [a,b,c,d,y] of terrace)mass(k,vec([d,c,b,a]),-6,y,{style:'plain',wall:0x5e5558,roof:lawn,parapet:0});
  // Grassy flanks lead from the walls down to the ridge.
  const rim=[];flank.forEach(([u,v,y],i)=>{const [a,b,c]=flank[(i+1)%flank.length],n=Math.max(1,Math.round(Math.hypot(a-u,b-v)/(near?4:15)));for(let j=0;j<n;j++)rim.push([u+(a-u)*j/n,y+(c-y)*j/n,v+(b-v)*j/n]);});
  const foot=rim.map(([u,y,v],i)=>{const N=rim.length,a=rim[(i+N-1)%N],b=rim[(i+1)%N],l=Math.hypot(b[0]-a[0],b[2]-a[2]),nx=(a[2]-b[2])/l,nz=(b[0]-a[0])/l;let d=0;while(d<15&&y-d*.95>k.ground(u+nx*d,v+nz*d)-.6)d+=.5;return [u+nx*d,y-d*.95,v+nz*d];});
  rim.forEach((q,i)=>{const j=(i+1)%rim.length,c=[0x4d6a31,0x48642e,0x516e34][i%3];facet(k,c,[q,rim[j],foot[j]]);facet(k,c,[q,foot[j],foot[i]]);});
  // The stone-strewn face between the first two terraces.
  const at2=t=>[-15+2*t,17-1.5*t,33.6-11.6*t,5.3+9.5*t],A=at2(0),B=at2(1);
  facet(k,0x6f7550,[[A[0],A[3],A[2]],[A[1],A[3],A[2]],[B[1],B[3],B[2]],[B[0],B[3],B[2]]],[0,1,1]);
  for(const i of [0,1])facet(k,0x5e5558,[[A[i],A[3],A[2]],[B[i],B[3],B[2]],[B[i],0,B[2]],[A[i],0,A[2]]],[i?1:-1,0,0]);
  for(let i=0,n=near?330:36;i<n;i++){const t=R(),[a,b,v,y]=at2(t);lie(R(b,a),y,v,R(.7,-.7));}
  // Walls: columns laid along every edge, course upon course.
  const edge=([a,b],[c,d],y,drop)=>{const l=Math.hypot(c-a,d-b),yaw=Math.atan2(b-d,c-a),nx=(b-d)/l,nz=(c-a)/l,n=Math.round(l/(near?1.7:7));
    for(let j=0;j<drop;j++)for(let i=0;i<n;i++){const t=(i+R(.9,.1))/n,o=(j?.25:-.1)+j*.12;lie(a+(c-a)*t+nx*o,y+.05-j*(near?.62:1.1),b+(d-b)*t+nz*o,yaw+R(.22,-.22),R(2.3,1.4));}};
  terrace.forEach(([a,b,c,d,y],i)=>{const m=near?1:.3;
    edge(b,a,y,Math.ceil((i?[0,1,2,3,4][i]:5)*m));edge(c,b,y,Math.ceil((i?3:4)*m));edge(a,d,y,Math.ceil((i?3:4)*m));if(i===4)edge(d,c,y,3);});
  // Rooms marked by upright columns, and the heap called masigit.
  const room=(u,v,w,d,y,yaw=0)=>{const p=Math.cos(yaw),q=Math.sin(yaw),n=2*(w+d),step=near?.95:4.4;for(let s=0;s<n;s+=step){const [a,b]=s<w?[s,0]:s<w+d?[w,s-w]:s<2*w+d?[2*w+d-s,d]:[0,n-s],x=a-w/2,z=b-d/2;stand(u+x*p+z*q,y,v-x*q+z*p);}};
  room(-8.5,45,5,12,5.4);room(-16.5,49,8.5,6.5,5.4,.05);room(-16.8,40,7,7,5.4,.05);room(11.5,38.5,7,5.6,5.4);room(12.5,51,6.5,5.5,5.4,.2);
  for(let i=0;i<4;i++)k.shape(drum,[0x716b57,0x7d7a55,0x716b57,0x7d7a55][i],.4,5.6+i*.7,41,7.6-i*1.5,.9,15.5-i*3);
  for(let i=0,n=near?170:20;i<n;i++){const a=R(2*pi),r=Math.sqrt(R());lie(.4+Math.cos(a)*r*3.9,5.5+2.8*(1-r),41+Math.sin(a)*r*7.8,R(pi));}
  room(7,9,6.5,6.5,14.8,.1);room(-6,2,4.5,5,14.8);room(-3.4,-15.8,4,4.3,15.2);room(-3.8,-27.4,4.6,4.4,16.2,.2);room(0,-46.2,3,3,18.4);room(4.4,-55.4,5,6,18.4);room(-4.4,-55.4,5,6,18.4);
  for(const [u0,u1,v0,v1,y,n] of [[-20,20,35,60,5.4,150],[-10,12,-2,21,14.8,130],[-8.5,1,-20,-4,15.2,60],[-8,2,-38,-23,16.2,26],[-7.6,7.6,-60,-41,18.4,70]])for(let i=0;i<(near?n:n/12);i++)lie(R(u1,u0),y,R(v1,v0));
  // The old stair climbs to the northern wall.
  for(let i=0;i<14;i++)k.box(i%2?0x7a7072:0x6a6064,0,5-i*.6-3,62+i*1.5,2.4,6,1.52);
  for(const s of [-1,1])for(let i=0;i<(near?14:0);i++)stand(s*1.05,5-i*.6,62+i*1.5);
  for(const [u,v,h] of [[-7,24.6,11],[3.4,-51,10],[-6.4,-44,7],[15,57,7],[17.4,44.6,6],[-20,55,7],[7.4,-32,6]]){const t=terrace.find(q=>v<=q[0][1]&&v>=q[2][1]);const y=t?t[4]:12.6;raised(k,y).tree(u,v,h);}
}

const bdg='Bandung',whoosh='Kereta cepat Whoosh',cjr='Cianjur, Purwakarta dan Subang';
// Stops whose hall and platforms are drawn here, not by terminals.js.
export const stationSites={'whoosh:halim':'whooshHalim','whoosh:karawang':'whooshKarawang','whoosh:padalarang':'whooshPadalarang','whoosh:tegalluar':'whooshTegalluar','bdg:bandung':'stasiunBdg','ka:CMI':'stasiunCimahi'};
export const rows=[
  {id:'gedungSate',plan:'sate',group:bdg,name:'Gedung Sate',kind:'culture',h:46,pad:92,keep:(u,v)=>v<-30&&v>-128&&Math.abs(u)<34,draw:sate,view:{zoom:180,bearing:200,pitch:28}},
  {id:'rayaBdg',plan:'raya',group:bdg,name:'Masjid Raya Bandung · Alun-alun',kind:'culture',h:82,pad:82,keep:(u,v)=>v>18&&Math.abs(u)<62,draw:raya,view:{zoom:235,bearing:62,pitch:32}},
  {id:'merdeka',group:bdg,name:'Gedung Merdeka · Museum Konferensi Asia-Afrika',kind:'culture',h:23,pad:20,parts:['merdekaHall'],draw:merdeka,view:{zoom:120,bearing:22,pitch:30}},
  {id:'homann',group:bdg,name:'Hotel Savoy Homann',kind:'hotel',h:34,draw:homann,view:{zoom:115,bearing:196,pitch:28}},
  {id:'stasiunBdg',group:bdg,name:'Stasiun Bandung',kind:'transit',h:18,draw:stasiun,view:{zoom:220,bearing:205,pitch:34}},
  {id:'tsmBdg',plan:'tsm',group:bdg,name:'Trans Studio Mall Bandung',kind:'mall',h:48,parts:['tsmEast','tsmSouth'],draw:trans,view:{zoom:420,bearing:-62,pitch:34}},
  {id:'transHotel',group:bdg,name:'The Trans Luxury Hotel',kind:'hotel',h:84,draw:transHotel,view:{zoom:230,bearing:-40,pitch:28}},
  {id:'jabbar',group:bdg,name:'Masjid Raya Al Jabbar',kind:'culture',h:101,pad:95,draw:jabbar,view:{zoom:330,bearing:-112,pitch:26}},
  {id:'gbla',group:bdg,name:'Stadion Gelora Bandung Lautan Api · GBLA',kind:'culture',h:40,draw:gbla,view:{zoom:400,bearing:35,pitch:38}},
  {id:'aulaBarat',group:bdg,name:'Aula Barat ITB',kind:'campus',h:22,draw:aula,view:{zoom:130,bearing:28,pitch:30}},
  {id:'aulaTimur',group:bdg,name:'Aula Timur ITB',kind:'campus',h:22,draw:aula,view:{zoom:130,bearing:-28,pitch:30}},
  {id:'monju',group:bdg,name:'Monumen Perjuangan Rakyat Jawa Barat',kind:'culture',h:36,draw:monju,view:{zoom:130,bearing:14,pitch:28}},
  {id:'museumGeologi',plan:'geologi',group:bdg,name:'Museum Geologi',kind:'culture',h:22,draw:geologi,view:{zoom:175,bearing:18,pitch:32}},
  {id:'isola',group:bdg,name:'Villa Isola · Bumi Siliwangi UPI',kind:'culture',h:19,pad:28,keep:(u,v)=>v>0&&v<46&&Math.abs(u)<17,draw:isola,view:{zoom:92,bearing:22,pitch:30}},
  {id:'bosscha',group:bdg,name:'Observatorium Bosscha · Lembang',kind:'culture',h:16,draw:bosscha,view:{zoom:62,bearing:28,pitch:24}},
  {id:'pusdai',group:bdg,name:'Pusdai Jawa Barat',kind:'culture',h:42,draw:pusdai,view:{zoom:190,bearing:-150,pitch:36}},
  {id:'pasupati',group:bdg,name:'Jembatan Pasupati',kind:'culture',h:50,pad:80,draw:pasupati,view:{zoom:190,bearing:-10,pitch:24}},
  {id:'sabuga',group:bdg,name:'Sabuga ITB · Sasana Budaya Ganesha',kind:'culture',h:22,draw:sabuga,view:{zoom:240,bearing:-62,pitch:34}},
  {id:'pvj',group:bdg,name:'Paris Van Java Mall',kind:'mall',h:32,draw:pvj,view:{zoom:440,bearing:62,pitch:40}},
  {id:'ciwalk',group:bdg,name:'Cihampelas Walk · Ciwalk',kind:'mall',h:25,draw:ciwalk,view:{zoom:320,bearing:-28,pitch:40}},
  {id:'bip',group:bdg,name:'Bandung Indah Plaza · BIP',kind:'mall',h:38,draw:bip,view:{zoom:240,bearing:-62,pitch:36}},
  {id:'paskal23',plan:'paskal',group:bdg,name:'23 Paskal Shopping Center',kind:'mall',h:38,draw:paskal,view:{zoom:300,bearing:-32,pitch:36}},
  {id:'katedralBdg',plan:'katedral',group:bdg,name:'Katedral Santo Petrus Bandung',kind:'culture',h:51,draw:katedral,view:{zoom:120,bearing:-52,pitch:24}},
  {id:'biBandung',group:bdg,name:'Bank Indonesia Bandung',kind:'office',h:40,draw:bankIndonesia,view:{zoom:170,bearing:200,pitch:30}},
  {id:'pasarBaruBdg',plan:'pasarBaru',group:bdg,name:'Pasar Baru Trade Center Bandung',kind:'mall',h:61,draw:pasarBaru,view:{zoom:240,bearing:62,pitch:34}},
  {id:'siliwangi',group:bdg,name:'Stadion Siliwangi',kind:'culture',h:22,pad:16,draw:siliwangi,view:{zoom:290,bearing:30,pitch:38}},
  {id:'unpad',plan:'unpadHukum',group:bdg,name:'Universitas Padjadjaran · Dipati Ukur',kind:'campus',h:22,draw:unpad,view:{zoom:150,bearing:-20,pitch:34}},
  {id:'tult',group:bdg,name:'Telkom University Landmark Tower',kind:'campus',h:97,draw:tult,view:{zoom:230,bearing:30,pitch:24}},
  {id:'telkomHall',group:bdg,name:'Telkom University Convention Hall',kind:'campus',h:19,draw:telkomHall,view:{zoom:160,bearing:30,pitch:34}},
  {id:'ikeaBdg',group:bdg,name:'IKEA Kota Baru Parahyangan',kind:'mall',h:18,pad:26,draw:ikea,view:{zoom:260,bearing:18,pitch:32}},
  {id:'royaleBdg',plan:'royale',group:bdg,name:'El Royale Apartment',kind:'apartments',h:77,draw:royale,view:{zoom:210,bearing:35,pitch:26}},
  {id:'gasibu',group:bdg,name:'Lapangan Gasibu',kind:'culture',h:15,draw:gasibu,view:{zoom:230,bearing:5,pitch:36}},
  {id:'bragaPermai',group:bdg,name:'Braga Permai · Jalan Braga',kind:'culture',h:14,pad:8,draw:braga,view:{zoom:75,bearing:80,pitch:32}},
  {id:'farmhouse',group:bdg,name:'Farmhouse Lembang',kind:'culture',h:21,pad:16,draw:farmhouse,view:{zoom:90,bearing:20,pitch:30}},
  {id:'citylink',group:bdg,name:'Festival Citylink',kind:'mall',h:27,draw:mallAt('FESTIVAL CITYLINK',83160,82788,-.26,'#a3283a',{wall:0xe8e4da,band:0xa3283a}),view:{zoom:280,bearing:10,pitch:36}},
  {id:'istanaPlaza',group:bdg,name:'Istana Plaza',kind:'mall',h:27,draw:mallAt('ISTANA PLAZA',84306,80054,pi,'#2b4a86',{wall:0xe6dfcf,band:0x2b4a86}),view:{zoom:220,bearing:190,pitch:36}},
  {id:'whooshHalim',group:whoosh,name:'Stasiun Whoosh Halim',kind:'transit',h:32,parts:['halimHall'],draw:halim,view:{zoom:310,bearing:25,pitch:30}},
  {id:'whooshKarawang',group:whoosh,name:'Stasiun Whoosh Karawang',kind:'transit',h:26,parts:['karawangHall'],draw:karawang,view:{zoom:270,bearing:150,pitch:32}},
  {id:'whooshPadalarang',group:whoosh,name:'Stasiun Whoosh Padalarang',kind:'transit',h:28,parts:['padalarangHall'],draw:padalarang,view:{zoom:260,bearing:-62,pitch:32}},
  {id:'whooshTegalluar',group:whoosh,name:'Stasiun Whoosh Tegalluar Summarecon',kind:'transit',h:28,parts:['tegalluarHall'],draw:tegalluar,view:{zoom:310,bearing:55,pitch:32}},
  {id:'stasiunCimahi',group:bdg,name:'Stasiun Cimahi',kind:'transit',h:15,parts:['cimahiPagar','cimahiSelatan','cimahiTengah','cimahiTepi','cimahiLayang'],pad:2,draw:cimahi,view:{zoom:105,bearing:108,pitch:24}},
  {id:'istanaCipanas',group:cjr,name:'Istana Cipanas',alias:['Istana Kepresidenan Cipanas'],kind:'culture',h:16,parts:['kolamCipanas'],pad:3,draw:istanaCipanas,view:{zoom:78,bearing:104,pitch:20}},
  {id:'gunungPadang',group:cjr,name:'Situs Gunung Padang',alias:['Situs Megalitikum Gunung Padang'],kind:'culture',h:32,pad:2,base:952,draw:gunungPadang,view:{zoom:130,bearing:214,pitch:32}},
  {id:'jatiluhur',group:cjr,name:'Bendungan Jatiluhur',alias:['Waduk Jatiluhur','Waduk Ir. H. Djuanda'],kind:'landmark',h:102,pad:4,base:40,draw:jatiluhur,view:{zoom:420,bearing:28,pitch:30}}
];
