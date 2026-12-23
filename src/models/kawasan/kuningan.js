import * as THREE from 'three';
import { grow, mass, walls, wordmark } from '../bumn/kit.js';
import { at, glaze, local, shrub, side, sign, soft, trees } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';

// Landmarks of Kuningan and Mega Kuningan after photos and satellite imagery.
// Outlines are from Overture Maps and OpenStreetMap; most heights are estimates.
export const plans={
  mallKotaKasablanka:[831.0,4650.5,-1.4888,269.0,173.2,26,[[110.6,73.9,99.4,63.1,91.0,44.4,96.7,34.3,98.5,22.1,120.1,11.6,120.5,0.7,128.6,-3.4,128.8,-17.9,134.5,-23.7,131.6,-30.6,132.4,-86.6,26.6,-86.5,26.4,-77.4,0.4,-73.5,-102.2,-73.4,-102.2,-33.8,-116.1,-33.4,-115.8,-18.5,-134.5,-18.1,-134.5,68.8,-118.1,68.8,-118.1,81.2,-99.2,81.2,-99.2,68.8,-57.0,68.7,-57.0,50.9,-42.3,50.9,-42.3,67.8,-31.3,68.8,-16.6,53.8,-2.7,67.7,37.5,70.2,53.1,54.4,66.9,68.3,79.2,67.5,98.6,86.6]]],
  kkPru:[859.8,4735.3,-0.6754,93.8,40.6,108,[[-19.8,-20.3,-46.9,5.3,-32.6,20.3,-17.8,6.3,18.6,8.1,30.2,20.3,46.9,9.6,20.5,-18.3]]],
  kk88:[742.7,4774.0,0.8902,41.0,38.9,156,[[20.2,-19.4,-20.5,-19.4,-20.2,19.4,20.5,19.4]]],
  kkPakuwon:[862.9,4505.8,0.1033,51.5,50.7,172,[[-25.7,25.3,25.7,25.3,25.7,-25.3,-25.7,-25.3]]],
  kkMontreal:[754.2,4638.9,-0.6943,32.7,28.7,118,[[16.4,-14.4,-16.1,-14.4,-16.2,-2.1,-14.5,-2.1,-14.6,5.2,-16.3,5.2,-16.4,14.4,16.1,14.4,14.9,-2.0,16.3,-2.0]]],
  kkMontana:[716.6,4633.1,-0.6942,32.7,28.8,118,[[-16.3,14.4,16.1,14.4,16.2,2.0,14.5,2.0,14.6,-5.3,16.3,-5.3,16.3,-14.4,-16.2,-14.4,-16.3,-5.2,-14.8,-5.2,-14.9,2.1,-16.3,2.1]]],
  kkMirage:[759.3,4708.4,-0.694,32.7,28.7,118,[[16.4,-14.4,-16.1,-14.4,-16.2,-2.1,-14.5,-2.1,-14.6,5.2,-16.3,5.2,-16.4,14.4,16.1,14.4,14.9,-2.0,16.3,-2.0]]],
  kkAvalon:[721.7,4702.6,-0.694,32.7,28.8,118,[[-16.3,14.4,16.1,14.4,16.2,2.0,14.5,2.0,14.6,-5.3,16.3,-5.3,16.3,-14.4,-16.2,-14.4,-16.3,-5.2,-14.8,-5.2,-14.9,2.1,-16.3,2.1]]],
  kkBella:[707.0,4534.7,0.1157,50.8,36.5,150,[[-7.6,18.2,-7.6,1.8,10.7,1.9,10.7,5.4,21.1,5.4,21.1,4.0,23.8,4.0,23.8,1.8,25.4,1.8,25.4,-13.5,20.7,-13.5,20.7,-16.6,-16.0,-16.6,-16.0,-18.2,-22.7,-18.2,-22.7,-16.5,-25.4,-16.5,-25.4,-10.4,-22.7,-10.4,-22.7,-2.7,-25.4,-2.7,-25.4,3.1,-22.7,3.1,-22.7,4.9,-20.8,4.9,-20.7,6.6,-16.8,6.6,-16.7,18.2]]],
  kkAngelo:[711.3,4571.0,0.1167,50.8,36.5,150,[[10.7,-1.8,-7.6,-1.8,-7.6,-18.3,-16.8,-18.3,-16.8,-6.6,-20.8,-6.6,-20.8,-4.9,-22.7,-4.9,-22.7,-3.1,-25.4,-3.1,-25.4,2.7,-22.7,2.7,-22.7,10.4,-25.4,10.4,-25.4,16.5,-22.7,16.5,-22.7,18.3,-16.0,18.3,-16.0,16.6,20.7,16.7,20.7,13.6,25.4,13.6,25.4,-1.7,23.8,-1.7,23.8,-3.9,21.1,-3.9,21.1,-5.3,10.7,-5.3]]],
  kkChianti:[776.6,4493.3,0.1146,72.2,28.8,152,[[20.3,-14.4,20.3,-10.8,-20.4,-10.8,-20.4,-14.4,-33.6,-14.4,-33.6,-8.5,-36.1,-8.5,-36.1,-2.8,-33.6,-2.8,-33.5,2.5,-36.1,2.5,-36.1,10.3,-33.5,10.3,-33.5,14.4,-20.3,14.4,-20.3,8.3,-6.2,8.3,-6.2,9.8,20.4,8.3,20.4,14.4,33.6,14.4,33.6,10.3,36.1,10.3,36.1,2.5,33.5,2.5,33.5,-2.8,36.0,-2.8,36.0,-8.5,33.5,-8.5,33.5,-14.4]]],
  ciputraWorld1:[-1314.0,4775.3,-0.8846,189.0,167.1,34,[[-94.5,-34.7,-65.8,-14.2,-94.5,25.8,-33.9,68.3,-28.9,69.2,19.6,60.5,15.6,70.3,17.5,78.3,23.9,83.4,32.2,83.6,49.3,72.2,82.0,34.6,58.6,18.5,94.5,-28.8,74.5,-42.8,70.7,-47.9,76.9,-49.1,77.5,-56.1,76.8,-62.9,70.8,-73.5,67.4,-83.6,58.0,-82.3,61.4,-61.8,-7.6,-49.6,-12.6,-79.1,-29.1,-76.1,-35.7,-72.5,-36.7,-74.6,-51.4,-68.4,-67.5,-54.3,-65.9,-50.8]]],
  cw1Raffles:[-1241.2,4746.2,-0.7103,70.4,38.6,253,[[-16.2,-10.5,-35.0,-10.6,-35.2,19.3,34.9,19.3,35.2,-19.3,-16.1,-19.3]]],
  cw1Ascott:[-1251.7,4845.5,0.0387,77.9,29.3,207,[[38.3,-14.6,-39.0,-14.6,-37.6,13.6,-13.7,14.6,39.0,12.7]]],
  cw1Dbs:[-1375.6,4699.7,0.0644,59.5,35.3,194,[[29.8,-17.6,-29.8,-17.6,-29.6,17.3,29.8,17.6]]],
  malAmbasador:[-901.7,4719.8,-0.3079,142.5,54.2,42,[[71.1,27.1,71.3,-9.8,4.1,-27.1,-71.0,-27.1,-71.3,27.1]]],
  itcKuningan:[-1016.3,4641.2,1.2442,135.6,61.0,50,[[59.9,-25.8,50.8,-26.9,50.6,-30.5,-67.8,-30.5,-67.4,19.0,-66.1,25.1,-61.3,29.2,-58.2,29.8,41.6,30.5,56.1,9.2,55.7,0.9,59.4,0.3,63.4,-2.3,67.8,-10.3,66.5,-19.4]]],
  ritzCarltonKuningan:[-885.3,5236.6,-1.1336,151.5,75.0,212,[[-22.5,33.4,-13.5,28.6,3.5,25.1,14.1,27.1,29.5,37.5,75.8,-3.2,61.6,-15.7,50.8,-22.7,38.3,-29.2,23.6,-33.2,-3.9,-37.5,-17.8,-36.2,-31.7,-32.2,-33.2,-34.5,-47.4,-31.4,-61.3,-22.2,-75.8,-10.2,-31.4,37.5,-25.1,31.7]]],
  jwMarriottKuningan:[-882.1,5070.4,-0.3095,85.5,29.4,134,[[-42.8,-7.6,-35.4,14.7,-19.5,10.4,-3.0,8.7,16.5,9.9,35.4,14.7,42.8,-6.8,16.9,-13.4,-2.3,-14.7,-22.8,-12.8]]],
  menaraPrima:[-983.8,5441.1,1.3593,46.6,30.0,138,[[23.3,15.0,23.2,-15.0,-23.3,-15.0,-23.2,15.0]]],
  menaraSunLife:[-1049.3,5410.1,0.9804,45.8,30.5,138,[[22.9,15.3,22.7,-15.3,-22.9,-15.3,-22.7,15.2]]],
  primaPodium1:[-1000.8,5397.3,-0.3976,115.7,24.0,12,[[19.2,-3.3,1.2,-2.1,-21.1,-3.6,-43.9,-8.0,-52.4,-12.0,-57.8,0.1,-46.6,2.6,-47.6,5.9,-40.7,7.2,-39.9,4.0,-3.7,10.9,21.8,6.1,23.1,12.0,34.3,9.9,32.7,4.4,57.8,-0.8,53.2,-12.0,37.4,-6.7]]],
  primaPodium2:[-989.4,5459.8,-0.2178,57.8,38.5,14,[[-28.5,-19.3,-28.9,19.3,28.9,19.3,28.9,-8.0,16.5,-7.7,16.5,3.6,-13.4,3.9,-13.6,-19.0]]],
  primaPodium3:[-1053.5,5434.4,-0.5282,77.7,40.1,14,[[-38.8,17.2,16.2,20.0,17.9,-6.6,38.8,-8.4,35.3,-20.0,24.0,-18.9,6.5,-19.7,5.3,0.5,-25.2,-1.2,-24.1,-19.0,-36.1,-20.0]]],
  theEast:[-1119.5,5315.6,0.3544,84.8,61.9,142,[[42.4,-17.8,30.9,-21.2,-29.9,-30.9,-30.1,-27.7,-40.4,-28.0,-42.4,9.8,-34.9,10.2,-34.8,25.0,-30.1,29.6,-24.6,30.9,-20.0,29.5,-16.9,25.7,-14.6,14.7,30.8,16.4,30.5,26.1,42.4,25.0,40.1,1.3]]],
  menaraRajawaliKuningan:[-964.7,5082.6,-1.3633,84.9,42.1,118,[[-42.5,21.0,39.1,21.0,39.2,5.8,42.5,-13.3,19.9,-21.0,-38.5,-21.0,-38.6,-5.7,-42.4,-5.7]]],
  worldCapitalTower:[-935.1,5337.2,-1.5296,55.8,50.6,244,[[25.6,-20.8,21.4,-25.3,14.4,-24.6,-26.7,-12.0,-27.9,-10.1,-27.9,15.2,-26.7,17.0,16.5,25.3,23.2,23.7,26.8,19.8,27.9,-1.0]]],
  wctPodium1:[-894.1,5351.0,0.5985,35.1,18.6,12,[[12.2,2.4,17.5,1.4,13.1,-9.3,0.5,-7.2,-12.9,-9.3,-17.5,0.6,-13.7,0.8,-14.4,7.5,12.3,9.3]]],
  wctPodium2:[-891.9,5317.8,-0.8547,46.4,22.0,22,[[23.2,7.2,23.2,-8.8,2.1,-11.0,-10.9,-9.0,-23.2,-4.5,-23.1,6.5,-15.3,9.0,0.9,11.0,8.4,10.6]]],
  wctPodium3:[-906.9,5325.8,-1.154,42.8,25.6,12,[[21.0,-0.8,16.7,-12.8,2.9,-6.7,-5.1,-4.8,-21.4,-4.0,-21.4,9.5,21.4,12.8]]],
  bellagioResidence:[-1197.2,5100.3,1.0316,138.3,100.4,127,[[37.6,48.0,41.3,50.2,45.2,49.9,69.1,35.3,51.3,5.6,49.9,-5.0,50.4,-12.3,57.7,-27.2,53.1,-29.7,54.2,-31.6,52.1,-35.4,23.4,-50.2,-33.5,-48.6,-67.4,-27.2,-64.4,-18.8,-67.1,-10.3,-63.5,7.6,-69.1,22.0,-62.1,36.1,-51.9,49.2,-48.9,50.2,-47.7,47.4,-40.9,47.4,-37.4,45.4,-33.9,39.3,-35.2,34.7,-37.9,31.7,-30.9,16.9,-15.6,21.4,3.3,21.6,13.4,18.3,23.4,30.7,24.2,35.5,22.2,41.4,25.3,46.0,32.1,46.5,36.0,45.5]]],
  nobleHouse:[-1105.3,5165.1,-0.7101,59.4,36.1,184,[[29.5,-18.0,-29.6,-18.0,-25.8,0.8,-29.7,18.0,21.5,17.2,27.8,-2.8,20.9,-4.4,29.7,-7.0]]],
  nobleHousePodium:[-1098.9,5161.3,-0.6975,82.8,49.4,16,[[41.4,17.6,40.6,-24.7,-38.8,-24.7,-41.4,7.7,-28.3,7.6,-32.4,24.7,18.8,24.6,23.2,10.9]]],
  kuninganCity:[-623.0,4799.9,-0.0836,276.7,103.2,38,[[-88.1,-22.1,-71.9,-16.3,-64.2,-11.2,-58.8,-5.3,-57.8,3.4,-60.7,6.6,-69.0,10.2,-58.0,17.9,-44.3,23.6,-19.8,25.9,-26.6,32.8,-7.2,40.0,7.9,42.2,44.2,38.8,56.4,42.6,72.0,51.2,77.7,51.6,84.2,49.9,89.2,44.9,92.3,24.0,97.4,20.5,107.5,8.1,111.0,-1.1,111.4,-10.1,112.8,-14.8,118.9,-19.6,124.6,-18.2,125.9,-19.9,131.1,-21.1,138.2,-28.8,138.4,-37.0,135.3,-44.5,123.4,-51.6,116.5,-50.8,110.0,-47.9,105.6,-40.5,100.6,-11.1,69.8,-16.3,71.1,-23.7,-52.5,-45.1,-54.0,-36.3,-113.4,-47.2,-117.4,-50.1,-122.1,-51.6,-131.2,-49.9,-137.5,-43.1,-138.4,-33.9,-136.6,-29.6,-129.4,-23.7,-130.9,-14.3,-127.3,-18.7,-120.0,-22.6,-112.6,-24.2,-100.2,-24.0]]],
  axaTower:[-716.4,4786.1,-0.2398,74.9,33.8,195,[[-34.6,-7.4,-37.4,-2.5,-37.0,2.4,-34.4,6.8,-26.3,11.6,-3.9,16.9,12.5,16.1,20.3,14.4,27.4,12.1,35.1,7.2,37.4,3.6,35.2,-4.8,28.9,-9.9,20.5,-13.7,3.6,-16.9,-8.7,-16.9,-21.0,-15.1,-28.0,-12.5]]],
  denpasarTower:[-533.2,4778.9,-0.2507,31.3,29.8,218,[[15.5,14.9,15.6,-14.9,-15.5,-14.9,-15.6,14.9]]],
  setiabudiOne:[-564.6,3768.8,-1.5038,119.4,46.9,22,[[-59.7,-23.4,-59.7,23.4,45.7,23.4,45.7,0.7,59.7,0.7,59.7,-23.4]]],
  plazaFestival:[-214.3,4404.9,0.1862,151.8,146.0,24,[[34.2,8.2,34.4,-41.0,-19.1,-42.5,-18.6,-72.8,-24.0,-73.0,-24.7,-62.7,-75.7,-63.4,-75.9,-47.8,-73.0,-48.0,-67.5,-9.4,-67.1,0.4,-65.8,0.5,-71.3,21.3,-71.3,26.1,-68.1,36.2,-68.4,43.7,-75.2,53.8,-75.9,61.6,-73.5,66.9,-69.8,69.4,-65.0,70.2,-6.5,68.3,-6.4,72.7,1.3,73.0,1.2,68.3,9.0,68.5,9.2,58.0,24.2,58.4,24.4,65.3,44.5,65.4,44.7,52.7,75.9,53.3,75.1,8.7]]],
  bakrieTower:[-62.9,4201.5,0.7857,68.4,37.8,214,[[26.7,17.4,34.0,0.3,34.2,-2.9,32.1,-6.0,22.1,-10.3,20.2,-16.2,18.1,-18.9,-20.0,-10.2,-23.8,-18.5,-26.1,-18.9,-34.2,2.6,-32.0,5.7,-22.6,9.6,-18.2,18.8,-13.5,18.9,19.7,10.5,24.2,18.1]]],
  epiwalk:[-1.8,4079.8,1.4917,144.3,59.8,34,[[7.7,-11.4,-4.9,-13.8,-11.6,-19.3,-19.3,-23.2,-20.5,-20.8,-32.4,-26.9,-34.5,-22.6,-46.1,-28.5,-54.0,-29.9,-61.8,-27.9,-65.2,-25.7,-70.2,-19.3,-72.1,-11.7,-70.9,-3.9,-66.6,2.7,-63.5,5.2,-27.3,23.3,-22.4,22.8,-14.3,18.6,-5.2,17.7,4.1,19.9,17.1,28.8,24.1,29.9,35.7,27.5,67.3,17.3,71.0,14.2,72.1,11.4,69.0,-23.4,67.5,-27.3,64.0,-29.8,59.8,-29.9,15.7,-15.6,12.2,-12.5]]],
  menaraImperium:[-388.0,3211.1,-0.0103,109.9,37.3,160,[[54.9,15.2,54.9,-18.6,-30.3,-18.6,-34.9,-16.3,-54.7,-16.5,-54.9,15.5,-34.3,15.7,-24.7,18.6,-19.7,18.2,-12.4,15.3]]],
  plaza89:[-519.8,4061.8,-1.3383,53.0,50.3,52,[[-26.4,-25.1,-26.5,25.1,26.4,25.1,26.5,-25.1]]],
  gamaTower:[-145.5,4732.0,0.1673,80.6,69.1,286,[[40.1,-34.5,-40.3,-34.5,-40.2,21.8,-21.9,21.8,-21.9,34.5,40.3,34.5]]],
  cyber2Tower:[-310.3,4997.3,0.0836,62.6,36.0,156,[[31.2,-18.0,-31.3,-18.0,-31.2,18.0,31.3,18.0]]],
  menaraKarya:[-432.3,5708.1,0.8,57.0,29.4,126,[[28.3,-14.7,-28.5,-14.7,-28.3,14.7,28.5,14.7]]],
  menaraSmbc:[-811.2,5390.1,-0.7894,56.2,36.3,223,[[23.9,-18.1,-21.5,-18.2,-27.0,-12.8,-28.1,9.7,-19.1,18.2,24.7,18.2,28.1,15.5,28.1,-13.1]]],
  menaraKuningan:[-516.1,4118.7,0.2409,71.1,33.2,140,[[4.5,-16.6,-35.5,-16.6,-35.4,14.1,-2.9,14.1,-2.8,16.6,35.5,16.0,34.9,-15.9,4.5,-15.4]]],
  theConvergence:[4.9,3924.8,1.2302,74.3,48.4,128,[[7.1,-17.4,-11.0,-24.2,-26.3,-21.9,-34.9,-18.4,-36.6,-16.1,-37.1,-10.1,-33.0,-4.5,-32.2,-1.4,-36.1,11.3,-32.8,20.1,-27.6,23.5,-23.8,24.2,-16.3,23.6,-4.6,20.4,3.5,21.9,6.9,23.9,37.0,24.2,37.1,-17.1]]],
  theWaveCoral:[274.2,3618.6,-1.302,35.5,23.4,124,[[-17.7,-2.8,-7.5,-2.8,-7.5,-2.0,-11.2,-2.0,-11.2,1.2,-7.0,1.2,-7.0,2.9,-17.7,2.9,-17.7,9.3,2.9,11.7,11.5,9.2,17.7,9.2,17.7,2.8,6.5,2.9,6.5,2.0,10.1,2.0,10.1,-1.3,4.0,-1.2,4.0,-2.9,17.7,-2.9,17.7,-9.3,11.5,-9.3,2.9,-11.7,-17.7,-9.1]]],
  theWaveSand:[281.3,3659.2,-1.5221,35.4,23.4,124,[[-17.7,-2.8,-7.5,-2.9,-7.5,-2.0,-11.2,-2.0,-11.2,1.2,-7.0,1.2,-7.0,2.9,-17.7,2.9,-17.7,9.3,2.9,11.7,11.5,9.2,17.7,9.2,17.7,2.9,6.5,2.9,6.5,2.0,10.1,2.0,10.1,-1.2,4.0,-1.2,4.0,-2.9,17.7,-2.9,17.7,-9.2,11.5,-9.2,2.9,-11.7,-17.7,-9.2]]],
  lippoKuningan:[-554.7,3999.0,0.0652,75.9,45.5,110,[[-5.0,-22.7,-38.0,-22.7,-38.0,0.3,-21.1,0.3,-19.8,22.7,38.0,19.4,35.6,-21.2,-5.0,-18.9]]],
  tamanRasuna:[176.4,4226.4,-1.4536,28.8,28.0,104,[[-3.1,-14.0,-7.8,-14.0,-14.4,-7.4,-14.4,-2.9,-11.9,-2.9,-11.3,-0.9,-11.9,3.3,-14.4,3.3,-14.4,7.6,-7.8,14.0,-3.1,14.0,-3.1,10.7,-1.1,9.9,2.9,10.7,2.9,14.0,7.6,14.0,14.4,7.6,14.4,3.2,11.8,3.2,11.3,-1.0,11.8,-2.9,14.4,-2.9,14.4,-7.4,7.6,-14.0,2.9,-14.0,2.9,-10.8,0.8,-10.8,0.8,-9.9,-3.1,-10.8]]],
  tamanRasuna_1:[236.1,4100.3,-0.6732,29.3,29.2,104,[[14.7,7.8,14.6,-7.2,11.5,-10.3,7.2,-6.0,6.0,-7.2,10.3,-11.5,7.1,-14.6,-7.9,-14.6,-10.4,-12.0,-6.7,-8.4,-8.2,-6.9,-11.9,-10.5,-14.7,-7.8,-14.6,7.2,-11.4,10.3,-7.1,6.0,-5.9,7.2,-10.2,11.5,-7.1,14.5,7.9,14.6,10.6,11.9,7.0,8.2,8.5,6.7,12.1,10.4]]],
  tamanRasuna_2:[153.3,4065.8,-1.4526,28.8,28.0,104,[[-3.0,-14.0,-7.8,-14.0,-14.4,-7.4,-14.4,-2.9,-11.9,-2.9,-11.3,1.1,-11.9,3.2,-14.4,3.2,-14.4,7.6,-7.8,14.0,-3.1,14.0,-3.1,10.7,-1.1,9.9,2.9,10.7,2.9,14.0,7.5,14.0,14.4,7.6,14.4,3.2,11.8,3.2,11.2,1.1,11.8,-2.9,14.4,-2.9,14.4,-7.4,7.6,-14.0,2.9,-14.0,2.9,-10.8,0.8,-10.8,0.8,-9.9,-3.1,-10.8]]],
  tamanRasuna_3:[226.4,4019.5,0.906,29.9,29.2,104,[[-7.9,14.6,7.5,14.5,10.7,11.5,7.0,7.5,10.1,4.6,12.5,7.1,14.9,4.9,14.9,-6.5,13.1,-8.5,9.7,-5.3,6.8,-8.3,10.4,-11.7,7.6,-14.6,-7.7,-14.6,-10.9,-11.4,-7.4,-7.8,-10.1,-5.2,-12.4,-7.6,-14.8,-5.1,-14.9,6.3,-12.9,8.6,-9.6,5.7,-7.0,8.5,-10.5,11.8]]],
  tamanRasuna_4:[238.0,4136.1,0.9043,29.3,29.2,104,[[-7.9,14.6,7.1,14.6,10.2,11.6,5.9,7.2,7.2,6.0,11.4,10.3,14.6,7.2,14.6,-7.8,12.1,-10.3,8.4,-6.7,6.9,-8.2,10.6,-11.8,7.9,-14.6,-7.1,-14.6,-10.2,-11.5,-5.9,-7.2,-7.1,-6.0,-11.4,-10.3,-14.5,-7.2,-14.6,7.8,-11.9,10.5,-8.3,6.9,-6.8,8.4,-10.4,12.0]]],
  tamanRasuna_5:[167.7,4148.8,-1.4533,28.8,28.0,104,[[-3.1,-14.0,-7.8,-14.0,-14.4,-7.4,-14.4,-2.9,-11.9,-2.9,-11.3,1.1,-11.9,3.2,-14.4,3.3,-14.4,7.6,-7.8,14.0,-3.1,14.0,-3.1,10.7,0.8,9.9,2.9,10.7,2.9,14.0,7.5,14.0,14.4,7.6,14.4,3.2,11.8,3.2,11.2,1.1,11.8,-2.9,14.4,-2.9,14.4,-7.4,7.6,-14.0,2.9,-14.0,2.9,-10.8,-1.1,-9.9,-1.1,-10.8,-3.1,-10.8]]],
  tamanRasuna_6:[127.3,4153.7,-0.6727,29.3,29.2,104,[[14.7,7.8,14.6,-7.2,11.5,-10.3,7.2,-6.0,6.0,-7.2,10.3,-11.5,7.2,-14.6,-7.9,-14.6,-10.4,-12.0,-6.7,-8.4,-8.2,-6.9,-11.9,-10.6,-14.7,-7.8,-14.5,7.1,-11.4,10.2,-7.1,6.0,-5.9,7.2,-10.2,11.5,-7.1,14.5,7.9,14.6,10.6,11.9,7.0,8.2,8.5,6.7,12.1,10.4]]],
  tamanRasuna_7:[136.0,4231.3,0.9042,29.3,29.2,104,[[-7.9,14.6,7.1,14.6,10.2,11.6,5.9,7.2,7.2,6.0,11.4,10.3,14.6,7.2,14.6,-7.8,12.1,-10.4,8.4,-6.7,6.9,-8.2,10.6,-11.8,7.9,-14.6,-7.1,-14.6,-10.2,-11.5,-5.9,-7.2,-7.1,-6.0,-11.4,-10.3,-14.5,-7.2,-14.6,7.8,-11.9,10.5,-8.3,6.9,-6.8,8.4,-10.4,12.0]]],
  tamanRasuna_8:[143.0,4268.7,0.9065,29.2,28.5,104,[[-7.8,14.2,7.3,14.2,10.5,11.2,6.8,7.3,9.8,4.5,12.2,7.0,14.5,4.8,14.6,-6.3,12.7,-8.3,9.5,-5.2,6.7,-8.1,10.1,-11.4,7.4,-14.2,-7.5,-14.2,-10.7,-11.1,-7.2,-7.7,-9.8,-5.1,-12.1,-7.4,-14.5,-5.0,-14.6,6.2,-12.6,8.4,-9.4,5.5,-6.8,8.3,-10.3,11.5]]],
  tamanRasuna_9:[213.2,4289.0,-0.6796,35.5,32.6,104,[[-17.7,-8.6,-14.3,-2.7,-14.1,3.3,-17.0,9.1,-13.4,12.4,-7.4,5.9,-6.1,7.2,-10.8,12.2,-7.0,15.7,-2.8,13.8,3.2,13.4,9.4,16.3,12.5,13.0,6.8,7.7,8.2,6.2,14.6,12.0,17.7,8.6,14.4,2.8,14.9,-4.4,17.7,-10.1,14.1,-13.5,8.2,-7.2,6.3,-9.0,11.1,-14.2,8.9,-16.3,3.4,-13.1,-2.6,-12.7,-8.9,-15.6,-12.0,-12.3,-7.5,-8.2,-8.9,-6.7,-14.7,-12.0]]],
  tamanRasuna_10:[218.4,3981.7,-0.6732,29.3,29.2,104,[[14.7,7.8,14.6,-7.2,11.5,-10.3,7.2,-6.0,6.0,-7.2,10.3,-11.5,7.1,-14.6,-7.9,-14.6,-10.4,-12.0,-6.7,-8.4,-8.2,-6.9,-11.9,-10.6,-14.7,-7.8,-14.6,7.2,-11.4,10.3,-7.1,6.0,-5.9,7.2,-10.2,11.5,-7.1,14.5,7.9,14.6,10.6,11.8,7.0,8.2,8.5,6.7,12.1,10.4]]],
  tamanRasuna_11:[161.3,3990.2,-1.4527,28.8,28.0,104,[[-3.0,-14.0,-7.8,-14.0,-14.4,-7.4,-14.4,-2.9,-11.9,-2.9,-11.3,1.1,-11.9,3.2,-14.4,3.2,-14.4,7.6,-7.8,14.0,-3.1,14.0,-3.1,10.7,0.8,9.9,2.9,10.7,2.9,14.0,7.5,14.0,14.4,7.6,14.4,3.3,11.8,3.2,11.2,1.1,11.9,-2.9,14.4,-2.9,14.4,-7.4,7.6,-14.0,2.9,-14.0,2.9,-10.8,-1.1,-9.9,-1.1,-10.8,-3.0,-10.8]]],
  tamanRasuna_12:[121.5,3995.4,0.9037,29.3,29.2,104,[[-7.9,14.6,7.1,14.6,10.2,11.5,5.9,7.2,7.2,6.0,11.4,10.3,14.6,7.2,14.6,-7.8,12.1,-10.4,8.4,-6.7,6.9,-8.2,10.6,-11.8,7.9,-14.6,-7.1,-14.6,-10.2,-11.5,-5.9,-7.2,-7.1,-6.0,-11.4,-10.3,-14.5,-7.2,-14.6,7.8,-11.9,10.5,-8.3,6.9,-6.8,8.4,-10.4,12.1]]],
  tamanRasuna_13:[154.1,3950.0,-0.6727,29.3,29.2,104,[[14.7,7.8,14.6,-7.2,11.5,-10.3,7.2,-6.0,6.0,-7.2,10.3,-11.5,7.1,-14.6,-7.9,-14.6,-10.4,-12.0,-6.7,-8.4,-8.2,-6.9,-11.9,-10.6,-14.7,-7.8,-14.6,7.2,-11.4,10.3,-7.1,6.0,-5.9,7.2,-10.2,11.5,-7.1,14.5,7.9,14.6,10.6,11.9,7.0,8.2,8.5,6.7,12.1,10.4]]],
  tamanRasuna_14:[160.9,3895.6,-1.4523,28.8,28.0,104,[[-3.0,-14.0,-7.8,-14.0,-14.4,-7.4,-14.4,-2.9,-11.9,-2.9,-11.3,-1.0,-11.9,3.2,-14.4,3.2,-14.4,7.6,-7.8,14.0,-3.1,14.0,-3.1,10.7,-1.1,9.9,2.9,10.7,2.9,14.0,7.5,14.0,14.4,7.6,14.4,3.2,11.8,3.2,11.3,-1.0,11.9,-2.9,14.4,-2.9,14.4,-7.4,7.6,-14.0,2.9,-14.0,2.9,-10.8,0.8,-10.8,0.8,-9.9,-3.0,-10.8]]],
  tamanRasuna_15:[236.9,3923.7,0.8833,28.2,27.6,104,[[-11.0,13.8,11.1,13.8,14.1,11.1,14.0,-10.4,10.9,-13.8,-11.2,-13.8,-14.1,-10.4,-14.0,11.1]]],
  tamanRasuna_16:[232.0,3886.4,0.8833,28.2,27.6,104,[[-11.0,13.8,11.1,13.8,14.1,11.1,14.0,-10.4,10.9,-13.8,-11.2,-13.8,-14.1,-10.4,-13.9,11.1]]],
  ciputraWorld2:[-1739.9,4420.8,1.3839,58.1,39.1,199,[[-29.1,19.5,29.1,12.2,26.7,-2.3,27.3,-13.5,-29.1,-19.5,-26.8,-2.9]]],
  cw2Fraser:[-1825.6,4402.8,-0.2093,61.6,57.2,168,[[30.7,-14.3,30.8,-28.6,-30.7,-28.6,-30.8,-13.9,-10.3,-13.9,-10.4,28.6,4.9,28.6,5.0,-14.3]]],
  cw2Orchard1:[-1757.7,4561.7,-1.1905,60.7,28.0,152,[[-2.5,14.0,-2.5,8.2,30.3,8.2,30.4,-14.0,-2.8,-14.0,-2.8,-8.3,-30.2,-8.3,-30.4,14.0]]],
  cw2Orchard2:[-1704.0,4562.2,0.37,83.4,72.7,152,[[-29.0,-36.4,-41.7,-36.3,-41.6,-22.8,-35.9,-22.8,-35.6,13.6,-24.3,13.6,-23.9,36.4,41.7,36.4,40.7,-4.0,-28.3,-3.5]]],
  xlSmartTower:[-283.5,5074.0,-1.499,45.7,25.2,138,[[-22.9,12.6,22.9,12.6,22.9,-12.6,-22.8,-12.6]]],
  smbcPodium:[-817.8,5345.0,1.0827,97.0,23.6,14,[[-16.6,5.0,-13.1,11.8,25.9,6.7,48.5,-4.5,46.9,-11.8,13.4,-5.4,-43.4,-11.8,-48.5,3.3,-37.8,-2.7]]],
  gorTribune:[-108.3,4464.9,-1.4149,76.9,20.3,12,[[-38.4,-10.2,-38.4,10.2,38.4,10.2,38.4,-10.2]]],
  gorSoemantri:[-49,4459,0,118,190,16,[[-59,95,59,95,59,-95,-59,-95]]],
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf3f1ea,leaf=0x6d9152;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),pyramid=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
const dome=new THREE.SphereGeometry(.5,24,8,0,pi*2,0,pi/2),ball=new THREE.IcosahedronGeometry(.5,2);

// A spot of the site in scene coordinates, and shapes around it.
const spot=(p,x,z,turn=0)=>{const [u,v]=local(p,x,z);return {x:u,z:v,yaw:turn-p.angle};};
const quad=(s,w,d,u=0,v=0)=>[[u-w/2,v+d/2],[u+w/2,v+d/2],[u+w/2,v-d/2],[u-w/2,v-d/2]].map(q=>new THREE.Vector2(...at(s,...q)));
const oval=(s,w,d,n=24)=>Array.from({length:n},(_,i)=>new THREE.Vector2(...at(s,Math.cos(i/n*2*pi)*w/2,Math.sin(i/n*2*pi)*d/2)));
const frameOf=(k,s,lit)=>k.frame(s.x,s.z,s.yaw,lit);
// The bounding rectangle of another plan of the site.
const block=(p,key,grown=0)=>{const [x,z,angle,w,d]=plans[key],s=spot(p,x,z,angle);return {s,w,d,path:quad(s,w+grown,d+grown)};};
const about=(path,scale,turn=0,cx=0,cz=0)=>{
  const c=Math.cos(turn)*scale,s=Math.sin(turn)*scale;
  return path.map(q=>new THREE.Vector2(cx+(q.x-cx)*c+(q.y-cz)*s,cz-(q.x-cx)*s+(q.y-cz)*c));
};
const ordered=path=>path.reduce((s,p,i)=>{const q=path[(i+1)%path.length];return s+p.x*q.y-q.x*p.y;},0)<0?[...path].reverse():path;

// A glass skin through outlines at rising heights, with thin floor bands and
// ribs just outside it. Every outline has the same number of points; the last
// one may slope along the x axis of the site.
function skin(k,levels,{glass,code=1,floor=4,bay=3.6,band,bandH=1,rib,ribW=.35,ribStep=bay,roof=0x9aa1a3,parapet=0,trim=white,cap=true}={}){
  const {m}=k,rows=levels.map(([path,y,tilt=0])=>[ordered(path),y,tilt]),far=k.detail?1:4;
  const face=(color,a,b,c,d,w=0,y0=0,h=0,style=0)=>{
    const i=m.next;m.c.setHex(color);
    m.vertex(...a,0,y0,style);m.vertex(...b,w,y0,style);m.vertex(...c,w,h,style);m.vertex(...d,0,h,style);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
  };
  for(let l=1;l<rows.length;l++){
    const [lo,y0]=rows[l-1],[hi,y1,tilt]=rows[l];
    lo.forEach((p,i)=>{
      const j=(i+1)%lo.length,q=lo[j],r=hi[i],s=hi[j],len=Math.max(p.distanceTo(q),r.distanceTo(s));
      if(len<.2)return;
      const [e,g]=p.distanceTo(q)>.1?[p,q]:[r,s],L=e.distanceTo(g),nx=(g.y-e.y)/L,nz=(e.x-g.x)/L;
      const pt=(t,h,out)=>{
        const a=p.x+(q.x-p.x)*t,b=p.y+(q.y-p.y)*t,c=r.x+(s.x-r.x)*t,d=r.y+(s.y-r.y)*t;
        return [a+(c-a)*h+nx*out,y0+(y1+tilt*c-y0)*h,b+(d-b)*h+nz*out];
      };
      face(glass,pt(0,0,0),pt(1,0,0),pt(1,1,0),pt(0,1,0),Math.max(1,Math.round(len/bay)),y0/floor,y1/floor,code);
      if(band!==undefined)for(let y=Math.ceil(y0/floor/far)*floor*far;y<y1-.01;y+=floor*far){
        const t=(y-y0)/(y1-y0),h=Math.min(bandH*(far>1?far*.8:1),floor*far*.7)/2/(y1-y0),a=Math.max(0,t-h),b=Math.min(1,t+h);
        if(b>a)face(band,pt(0,a,.3),pt(1,a,.3),pt(1,b,.3),pt(0,b,.3));
      }
      if(rib!==undefined&&k.detail&&len>2){
        const n=Math.max(1,Math.round(len/ribStep)),w=ribW/2/len;
        for(let c=0;c<=n;c++){const a=Math.max(0,c/n-w),b=Math.min(1,c/n+w);face(rib,pt(a,0,.5),pt(b,0,.5),pt(b,1,.5),pt(a,1,.5));}
      }
    });
  }
  const [top,y,slope]=rows.at(-1);
  if(slope){
    const i=m.next;m.c.setHex(roof);top.forEach(q=>m.vertex(q.x,y+slope*q.x,q.y));
    for(let j=2;j<top.length;j++)m.indices.push(i,i+j,i+j-1);
    return;
  }
  if(cap)mass(k,grow(top,-.2),y-.4,y+.05,{style:'plain',wall:roof,roof,parapet:0});
  if(parapet)walls(top,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(trim,0,y+parapet/2-.2,.1,len+.4,parapet,.7));
}
const prism=(k,path,y0,y1,opt)=>skin(k,[[path,y0],[path,y1]],opt);
// Rows of flat tiles in several shades, some of them windows.
function tiles(k,path,y0,y1,w,h,colors,out=.2){
  const {m}=k,far=k.detail?1:2.6;
  walls(path,(p,q,len,x,z,yaw)=>{
    const n=Math.max(1,Math.round(len/w/far)),r=Math.max(1,Math.round((y1-y0)/h/far)),ox=Math.sin(yaw)*out,oz=Math.cos(yaw)*out;
    for(let i=0;i<n;i++)for(let j=0;j<r;j++){
      const a=p.clone().lerp(q,i/n),b=p.clone().lerp(q,(i+1)/n),c=y0+(y1-y0)*j/r,d=y0+(y1-y0)*(j+1)/r,s=m.next,pick=roll(i+Math.round(x),j,colors.length);
      m.c.setHex(colors[pick]);const lit=pick?0:1;
      m.vertex(a.x+ox,c,a.y+oz,0,0,lit);m.vertex(b.x+ox,c,b.y+oz,1,0,lit);m.vertex(b.x+ox,d,b.y+oz,1,1,lit);m.vertex(a.x+ox,d,a.y+oz,0,1,lit);
      m.indices.push(s,s+2,s+1,s,s+3,s+2);
    }
  });
}
const roll=(i,j,n)=>Math.floor(Math.abs(Math.sin(i*127.1+j*311.7+7.3)*43758.5)%1*n);
const label=(k,s,text,y,h,color,u=0,v=0)=>{const [x,z]=at(s,u,v);wordmark(k,text,x,y,z,h,s.yaw,color);};
// Letters that follow a curved wall, centred on the point facing a bearing.
function bend(k,path,text,y,h,color,dir,out=1){
  const ring=grow(ordered(path),out),n=ring.length,ends=ring.map((a,i)=>a.distanceTo(ring[(i+1)%n]));
  let i=0;ring.forEach((q,j)=>{if(q.dot(dir)>ring[i].dot(dir))i=j;});
  const total=ends.reduce((a,b)=>a+b),start=ends.slice(0,i).reduce((a,b)=>a+b,0);
  const point=s=>{let d=(s%total+total)%total,j=0;while(d>ends[j])d-=ends[j++];return ring[j].clone().lerp(ring[(j+1)%n],d/ends[j]);};
  const c=point(start),probe=point(start+2),right=new THREE.Vector2(-dir.y,dir.x).multiplyScalar(-1),s=Math.sign(probe.sub(c).dot(right));
  [...text].forEach((ch,j)=>{
    const t=start+s*(j-(text.length-1)/2)*h*.72,a=point(t-s*1.4),b=point(t+s*1.4),q=point(t);
    if(ch!==' ')wordmark(k,ch,q.x,y,q.y,h,Math.atan2(-(b.y-a.y),b.x-a.x),color);
  });
}
const legs=(k,s,us,v,h,color=0xd9dddc,w=.9)=>{const f=frameOf(k,s);for(const u of us)f(color,u,h/2,v,w,h,w);};
const cream=0xeee3cf,concrete=0xc9c6bd;

function kokas(k,p){
  // A mall in glass mosaic with an office wing on top, four cream towers, two
  // glass offices and three taller flats around it.
  const mosaic=[0x2f6d93,0x1f4660,0x5fa3bd,0xb9cdd4,0x26343f];
  prism(k,p.path,0,20,{glass:0x4f88a6,floor:6.6,bay:5,band:0xe6e3da,bandH:1.4,roof:0xc6bda9,parapet:1.2});
  const put=(x,z,t=0)=>spot(p,x,z,t);
  for(const [x,z,w,d,h,t] of [[861,4600,78,92,8,.08],[812,4633,24,38,5,.05],[889,4727,30,72,7,.06],[920,4722,24,66,9,.06]]){
    const s=put(x,z,t);mass(k,quad(s,w,d),20,20+h,{style:'plain',wall:0xd8ccb6,roof:0xe8d9c0,parapet:.6});
  }
  const hall=put(882,4677,.1);k.shape(drum,0xd9ccb5,hall.x,24.5,hall.z,37,9,37);k.shape(drum,0xead9bf,hall.x,29.2,hall.z,38,.6,38);frameOf(k,hall)(0x4d585d,0,29.7,0,1.6,.5,36);
  // Department store in the south-east corner.
  const store=put(902,4738,.06),shop=quad(store,62,62);
  tiles(k,shop,8,24,4,3.2,mosaic,.5);
  const east=side(p.path,p,90);
  label(k,store,'SOGO',18,6.5,'#e02b20',4,32.6);wordmark(k,'SOGO',...(([x,z])=>[x,18,z])(at(store,32.4,8)),6.5,store.yaw+pi/2,'#e02b20');
  // Offices on the roof: plain glass on one arm, mosaic on the other.
  const q=p.parts.kkPru,arm=[q[0],q[1],q[2],q[3]],body=[q[3],q[4],q[5],q[6],q[7],q[0]];
  prism(k,arm,19.5,92,{glass:0x4e8fbd,floor:4,band:0x9fc6da,bandH:.3,rib:0x88b6cf,ribW:.2,roof:0x8c979c});
  prism(k,body,19.5,108,{glass:0x3f7ea6,floor:4,roof:0x8c979c});
  tiles(k,body,22,107.6,3.6,3.9,mosaic,.25);
  // The long fan canopy over the drop-off.
  const c=put(806,4772,-.61),f=frameOf(k,c);
  f(0xdfe4e2,0,9.6,0,62,.4,16);
  if(k.detail)for(let i=-14;i<=14;i++)f(0xb7a98e,i*2.1,9.95,0,.4,.3,16.4);
  legs(k,c,[-26,-13,0,13,26],5,9.4);
  label(k,c,'kota kasablanka',16.5,4,'#ffffff',3,-3.6);
  frameOf(k,c)(0x4a7f9c,0,16,-5.4,46,8,1.6);
  const [ex,ez]=at(c,-20,-4.1);if(k.detail)for(let i=0;i<7;i++)k.shape(ball,0x9cc63f,ex+Math.cos(i*pi/3.5)*1.5*Math.cos(c.yaw),16.5+Math.sin(i*pi/3.5)*1.5,ez-Math.cos(i*pi/3.5)*1.5*Math.sin(c.yaw),1.5,1.5,.5,c.yaw);
  // Casa Grande, cream towers with window strips.
  for(const key of ['kkMontreal','kkMontana','kkMirage','kkAvalon']){
    const b=block(p,key),g=frameOf(k,b.s);
    prism(k,quad(b.s,b.w-1,b.d-1),0,112,{glass:cream,floor:3.5,bay:3.4,band:cream,bandH:.9,roof:0xc9bfab,parapet:1.2,trim:cream});
    for(const s of [-1,1]){g(0xd8cdb8,s*b.w*.3,57,s*(b.d/2-.6),6,114,2.2);g(0x7c8f99,s*b.w*.08,56,s*(b.d/2-.6),3.4,108,.8);}
    g(cream,0,115,0,b.w*.5,6,b.d*.5);
  }
  for(const [key,top] of [['kkBella',146],['kkAngelo',146],['kkChianti',150]]){
    const b=block(p,key),g=frameOf(k,b.s),d=22;
    prism(k,quad(b.s,b.w-3,d),0,top,{glass:0x567b96,floor:3.5,bay:3.4,band:0xdfdcd3,bandH:.7,roof:0xc6c1b4,parapet:1.4});
    for(const u of [-.42,-.14,.14,.42])for(const s of [-1,1])g(0xe9e6dd,u*b.w,top/2,s*(d/2+.4),4.4,top,1.6);
    g(0xdcd8cc,0,top+2,0,b.w*.7,3.6,9);
  }
  const e=block(p,'kk88');
  prism(k,e.path,0,150,{glass:0x4a86b0,floor:4,band:0x86b2cd,bandH:.35,rib:0x7ea9c4,ribW:.2,roof:0x8c979c});
  skin(k,[[e.path,150],[quad(e.s,e.w,e.d*.45,0,-e.d*.27),156]],{glass:0x5c93b8,floor:4});
  if(k.detail)for(let i=0;i<6;i++)frameOf(k,e.s)(0x2c3a44,e.w*.3,40+i*18,e.d/2+.5,3.4,1.4,.8);
  const t=block(p,'kkPakuwon');
  prism(k,t.path,0,166,{glass:0x3d6f9a,floor:4.2,band:0x7f9fb6,bandH:.4,rib:0x9db7c6,ribW:.3,ribStep:6,roof:0x7f898f});
  prism(k,quad(t.s,44,26,0,-10),166,172,{glass:0x5a87a8,floor:4,roof:0x7f898f});
  label(k,t.s,'PAKUWON',160,5,'#ffffff',0,26.4);
  if(east&&k.detail)trees(k,east,8,12,6);
}

function ciputraOne(k,p){
  // Lotte mall in pale stone and LED walls under three tall blue towers.
  const put=(x,z,t=0)=>spot(p,x,z,t),stone=0xe2d6bd,crown={glass:0x8fc0d2,floor:4,code:0,rib:0xdfeaec,ribW:.3,roof:0x90999c};
  mass(k,p.path,0,30,{style:'plain',wall:stone,roof:0xb9b2a4,parapet:1.4});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const f=k.frame(x,z,yaw);
    f(0x3d505b,0,3.2,.2,len-1,5.6,.4);f(0x8a6f52,0,6.6,.9,len,.7,1.8);
    if(len>14){f(0x35536a,0,17,.3,len*.62,15,.5);if(k.detail)for(let i=-2;i<=2;i++)f(0xdcd4c4,i*len*.124,17,.6,.4,15,.4);}
  });
  // Round lawn on the deck and the tennis courts beside it.
  const lawn=put(-1313,4722);k.shape(drum,0xd8c49a,lawn.x,30.3,lawn.z,56,.5,56);k.shape(drum,0x55743f,lawn.x,30.7,lawn.z,46,.5,46);
  if(k.detail)for(let i=0;i<14;i++)shrub(k,lawn.x+25*Math.cos(i*.45),30.6,lawn.z+25*Math.sin(i*.45),3);
  frameOf(k,put(-1330,4790,-.6))(0x3f8d7c,0,30.3,0,38,.4,28);
  // Raffles: one tall leaf with a curved glass crest.
  const r=p.parts.cw1Raffles;
  prism(k,r,0,232,{glass:0x4b82ab,floor:4,band:0x8db3c9,bandH:.45,rib:0x6c9ab8,ribW:.25,ribStep:7,roof:0x8c979c});
  const rf=block(p,'cw1Raffles'),leafs=[[1,232],[.9,240],[.66,247],[.34,252.6]].map(([w,y])=>[quad(rf.s,(rf.w-3)*w,18,(1-w)*-20,8),y]);
  skin(k,leafs,crown);
  label(k,rf.s,'RAFFLES',226,5,'#ffffff',4,20);wordmark(k,'RAFFLES',...(([x,z])=>[x,226,z])(at(rf.s,4,-20.2)),5,rf.s.yaw+pi,'#ffffff');
  frameOf(k,rf.s)(0xdfe6e6,-35.4,120,4,1.4,224,2);
  // Residences on the south edge.
  const a=block(p,'cw1Ascott');
  prism(k,quad(a.s,72,25),0,200,{glass:0x4c7690,floor:3.6,band:0xc7d2d3,bandH:.8,roof:0x9ba2a1,parapet:1.4});
  prism(k,quad(a.s,40,18,-14,0),200,207,{glass:0x7fa9ba,code:0,floor:4,roof:0x9ba2a1});
  for(const u of [-36.6,36.6])frameOf(k,a.s)(0xe7e5de,u,101,0,1.6,204,26);
  // DBS tower: a broad slab with a rounded shoulder.
  const d=block(p,'cw1Dbs');
  prism(k,d.path,0,178,{glass:0x3f76a4,floor:4.2,band:0x74a0bf,bandH:.4,rib:0x628fb0,ribW:.25,roof:0x8c979c});
  skin(k,[[quad(d.s,59,34),178],[quad(d.s,57,34,1),184],[quad(d.s,51,34,4),189],[quad(d.s,42,34,8.5),192]],{glass:0x4a80ab,floor:4.2,band:0x74a0bf,bandH:.4,roof:0x8c979c});
  if(k.detail)for(let i=0;i<4;i++)frameOf(k,d.s)(0x22323d,-20,176-i*4.2,-17.8,5,2.4,.6);
  const n={...d.s,yaw:d.s.yaw+pi};
  frameOf(k,n)(0xd9251d,-10.5,186,17.5,3.4,3.4,.4);label(k,n,'DBS',186,5,'#ffffff',-3,17.8);
  // Mall front on Jalan Satrio.
  const f=side(p.path,p,2),g=put(-1300,4688,-.33);
  label(k,n,'LOTTE MALL',24,4.6,'#d7262b',-24,22);frameOf(k,n)(stone,-24,15,20,30,30,3);
  if(k.detail)frameOf(k,n)(0x27465c,8,14,19,28,17,1);
  const w=side(p.path,p,270);sign(k,w,'LOTTE Mall Jakarta',25,3.6,'#d7262b',1.2);
  if(k.detail)frameOf(k,g)(0x8fb7c4,0,31.6,0,1,3,1);
  trees(k,f,4,8,7);
}

function ciputraTwo(k,p){
  // Slanted office leaf behind white and grey residences.
  const put=(x,z,t=0)=>spot(p,x,z,t),b=block(p,'ciputraWorld2');
  mass(k,grow(p.path,2),0,12,{style:'curtain',glass:0x587d92,trim:0xd2d6d4,floor:6,bay:5,roof:0xa7a89f});
  prism(k,p.path,12,184,{glass:0x5b8cab,floor:4.2,band:0x9fbccb,bandH:.45,rib:0xa5b8c1,ribW:.3,ribStep:5,roof:0x8c979c});
  const inner=grow(p.path,-4);
  prism(k,inner,184,198,{glass:0x7eabc4,code:0,floor:4.6,band:0xcfdfe5,bandH:.35,rib:0xcfdfe5,ribW:.3,ribStep:5,roof:0x8c979c});
  for(const v of [180,0]){const f=side(p.path,p,v);k.frame(...at(f,0,.9),f.yaw)(0x8d9aa2,0,98,0,f.len*.34,170,.7);sign(k,f,'CIPUTRA WORLD 2',190,3.8,'#ffffff',v?-2.6:-2.6);}
  const e=side(inner,p,90);sign(k,e,'CIPUTRA',192,5,'#ffffff',.6);sign(k,side(inner,p,270),'CIPUTRA',192,5,'#ffffff',.6);
  for(const [x,z,w,d,t,h,skinColor] of [[-1822,4384,56,15,-.21,160,0xe6e8e6],[-1831,4408,16,42,-.21,166,0xd9dddc],[-1754,4550,18,28,.38,148,0xb9c2c6],[-1744,4574,20,26,.38,148,0xc4ccce],[-1712,4570,72,22,.37,150,0x7f959e]]){
    const s=put(x,z,t);
    prism(k,quad(s,w,d),0,h,{glass:0x6b8898,floor:3.5,bay:3.6,band:skinColor,bandH:1.5,roof:0xb6b8b2,parapet:1.6,trim:white});
    for(const u of [-1,1])frameOf(k,s)(0xf0f0ec,u*(w/2-.4),h/2+1,0,1.4,h+3,d+1.2);
    if(w>40)frameOf(k,s)(0xeceeec,0,h/2+1,0,3,h+4,d+1.6);
  }
  if(k.detail)frameOf(k,put(-1744,4548,.38))(0x3aa7c0,6,1,4,10,.6,20);
}

function ambasador(k,p){
  // Mal Ambasador and ITC Kuningan: two pale shopping blocks with flats on top.
  const skinA=0xd8d6cd;
  prism(k,p.path,0,40,{glass:0x5b7480,floor:6.6,bay:5,band:skinA,bandH:4,roof:0xc7a98c,parapet:1.4,trim:skinA});
  const south=side(p.path,p,197),f=k.frame(south.x,south.z,south.yaw);
  f(0x7d95a0,0,22,.8,30,30,1);if(k.detail)for(let i=-5;i<=5;i++)f(0xe9e7df,i*3,22,1.4,.4,30,.4);
  f(0x5f4a40,0,3.6,1.2,south.len-6,1,2.6);
  for(const [u,c,w] of [[-52,0xc4372e,9],[-40,0x2a6aa5,9],[34,0xe0a42c,10],[48,0x2f7f56,9]])f(c,u,24,.7,w,7,.6);
  sign(k,south,'MAL AMBASADOR',35,4.4,'#c8352b',1.8);
  const pool=spot(p,-915,4716,-.31),g=frameOf(k,pool);
  g(0xc98f6c,0,40.4,3,44,.5,18);k.shape(drum,0x3cb9c9,pool.x,40.9,pool.z,22,.4,12,pool.yaw);
  for(const u of [-16,2,18])g(0xf4f3ee,u-3,42,-11,15,3.4,6);
  const itc=p.parts.itcKuningan;
  prism(k,itc,0,50,{glass:0x55707e,floor:6.2,bay:5,band:0xcdcfcb,bandH:3.4,roof:0xb9b3a7,parapet:1.4,trim:0xd4d6d2});
  const court=spot(p,-1036,4660,-.31),c=frameOf(k,court);
  c(0xb5573f,0,50.4,0,30,.4,30);c(0x3f9156,5,50.7,0,11,.3,24);
  const turret=spot(p,-1016,4688);k.shape(drum,0xcfd2cf,turret.x,27.5,turret.z,17,55,17);for(let i=1;i<8;i++)k.shape(drum,0x506a78,turret.x,i*6.4+2,turret.z,17.5,2.4,17.5);
  const water=spot(p,-1022,4627);k.shape(drum,0x37aec2,water.x,50.6,water.z,16,.4,11,.6);
  sign(k,side(itc,p,197),'ITC KUNINGAN',45,3.8,'#1f5f9e',1);
  // Apartemen Ambasador on both roofs.
  for(const [x,z,w,d,h] of [[-1016,4586,36,27,146],[-862,4722,38,24,128]]){
    const s=spot(p,x,z,-.31),e=frameOf(k,s);
    prism(k,quad(s,w,d),30,h-6,{glass:0x74868d,floor:3.4,bay:3.4,band:0xdedcd2,bandH:1.3,roof:0xbfbaad,parapet:1.4});
    for(const u of [-.36,-.12,.12,.36])for(const v of [-1,1])e(0xeceae1,u*w,(24+h)/2,v*(d/2+.2),3.4,h-34,1.8);
    e(0xdcd8cd,0,h-3,0,w*.5,6,d*.6);
  }
}

function ritz(k,p){
  // Twin bronze and silver towers, joined below, over a curved cream podium.
  const put=(x,z,t=0)=>spot(p,x,z,t);
  mass(k,p.path,0,17,{style:'plain',wall:0xefe8d8,roof:0x8d9468,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<8)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/6));
    f(0xd8cfbb,0,11.6,.5,len+.3,.8,1);
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len;f(0x4a4f50,u,5.6,.15,2.6,8,.3);if(k.detail)f(0xe3dac7,u+len/n/2-.1,6,.4,.9,11,.8);}
  });
  const pool=put(-848,5262,-.5);frameOf(k,pool)(0xcab690,0,17.3,0,24,.5,34);k.shape(drum,0x2f9fbd,pool.x,17.8,pool.z,10,.4,22,pool.yaw);
  const lens=(s,w,d)=>[[-.5,-.16],[-.42,-.34],[-.2,-.46],[0,-.5],[.2,-.46],[.42,-.34],[.5,-.16],[.5,.16],[.42,.34],[.2,.46],[0,.5],[-.2,.46],[-.42,.34],[-.5,.16]].map(([u,v])=>new THREE.Vector2(...at(s,u*w,v*d)));
  const face={glass:0x7f8a90,floor:3.8,band:0xc3b7a4,bandH:1.3,roof:0xb8aa92};
  const a=put(-902,5186,-.08),b=put(-874,5221,-.08);
  for(const s of [a,b]){
    prism(k,lens(s,42,20),16,200,face);
    prism(k,lens(s,37,17),200,206,{glass:0xe2d3ae,code:0,floor:3,rib:0x877a66,ribW:.5,roof:0xb8aa92});
    for(const v of [-1,1])frameOf(k,s)(0xd9d2c4,v*18.6,207,0,2.4,10,9);
    for(const v of [-1,1])frameOf(k,s)(0x6d6f70,0,108,v*10.2,3,184,1);
  }
  prism(k,quad(put(-888,5203,-.08),30,24),16,88,{...face,roof:0x9f9686});
  if(k.detail)for(const [x,z] of [[-905,5270],[-893,5285],[-870,5292],[-858,5240]]){const s=put(x,z);k.tree(s.x,s.z,22);shrub(k,s.x+4,17,s.z+2,3);}
  const f=side(p.path,p,300),c=put(-915,5232,.5);
  label(k,{...c,yaw:put(0,0,-pi/2-.3).yaw},'THE RITZ-CARLTON',13.7,2.6,'#6a5530',0,-1);
  if(f&&k.detail)trees(k,f,5,8,7,8);
}

function marriott(k,p){
  // A bowed dark glass slab under a tall white loggia and a projecting eave.
  const h=112,path=p.path,crown=grow(path,-2.4);
  prism(k,path,0,h,{glass:0x4b6379,floor:3.6,bay:3.4,band:0x7e909b,bandH:.5,roof:0x8d8f8a});
  const g=side(path,p,18);
  walls(path,(a,b,len,x,z,yaw)=>{
    const e=k.frame(x,z,yaw);
    if(k.detail)for(let i=0;i<=Math.round(len/4);i++)e(0xeae5d8,(i/Math.max(1,Math.round(len/4))-.5)*(len-.6),h+7,-2,.9,14,.9);
  });
  prism(k,crown,h,h+14,{glass:0xd2c49e,code:0,floor:14,roof:0xcfc8b8});
  mass(k,grow(path,2.2),h+14,h+15.4,{style:'plain',wall:0xeee9dd,roof:0xd9d2c2,parapet:0});
  k.box(0xe6e0d2,0,h+18.4,0,40,6,12);
  // White corner bays with open balconies.
  for(const u of [-39,39]){const s=u>0?-1.2:-.6;k.box(0x51626d,u,56,s,6,112,15);for(let i=1;i<(k.detail?31:9);i++)k.box(0xe5e2d8,u,i*(k.detail?3.6:12),s,7.2,k.detail?1.1:3,16.4);}
  mass(k,quad({x:4,z:15,yaw:0},58,14),0,13,{style:'grid',wall:0xd9d0bd,glass:0x4a5960,trim:0xe5dcc8,floor:6.5,bay:5,roof:0xb7b19f});
  for(const s of [-1,1]){const v=s>0?Math.max(...path.map(q=>q.y)):-Math.min(...path.map(q=>q.y));label(k,{x:0,z:0,yaw:s>0?0:pi},'JW MARRIOTT',h-3,4,'#ffffff',0,v+.9);}
  trees(k,g,7,9,14);
}

function prima(k,p){
  // Two striped blue offices on a green glass podium with a slanted pylon.
  for(const key of ['primaPodium1','primaPodium2','primaPodium3'])prism(k,p.parts[key],0,key==='primaPodium1'?11:14,{glass:0x5c9a9c,floor:4.6,band:0xc9d4cf,bandH:.6,rib:0xb9c8c6,ribW:.3,roof:0xaeb1ab,parapet:1});
  const tower=(b,h,glass,band,name)=>{
    const g=frameOf(k,b.s),top=quad(b.s,b.w,b.d);
    prism(k,top,0,h,{glass,floor:4,band,bandH:1.2,rib:0x8fa7b5,ribW:.25,ribStep:8,roof:0x8d979b,parapet:1.4,trim:0xc4d0d6});
    for(const s of [-1,1])for(const e of [-1,1])g(glass,s*(b.w/2-3),h/2+2,e*(b.d/2+.6),6.4,h+4,1.6);
    g(0xaab7bd,0,h+3,0,b.w*.5,6,b.d*.55);
    if(k.detail)for(const e of [-1,1]){const u=b.w*.16;g(0xdfe5e6,u,h-26,e*(b.d/2+1.2),.9,36,1);g(0xdfe5e6,u-3.6,h-8,e*(b.d/2+1.2),8,.9,1);g(0xdfe5e6,u-3.6,h-44,e*(b.d/2+1.2),8,.9,1);}
    for(const [s,out] of [[0,b.d/2+1],[pi,b.d/2+1]])label(k,{...b.s,yaw:b.s.yaw+s},name,h-3.4,3.4,'#ffffff',-4,out);
  };
  tower(block(p,'menaraPrima'),130,0x3f7fb8,0xb8cfdc,'MENARA PRIMA');
  tower(block(p,'menaraSunLife'),118,0x3d6076,0xaec6c2,'Sun Life');
  const s=spot(p,-1012,5382,-.1),g=frameOf(k,s);g(0xdfe2e0,0,10,0,1.2,20,6);label(k,{...s,yaw:s.yaw+pi/2},'MENARA PRIMA',14,1.1,'#2a3a44',0,.8);
}

function east(k,p){
  // Stepped turquoise glass, a striped grey face, a louvred base and two fins.
  const path=quad({x:-1,z:-7,yaw:0},74,34),glass=0x5fb3bf;
  mass(k,p.path,0,20,{style:'plain',wall:0x6d6a63,roof:0x9c9d97,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<4)return;const f=k.frame(x,z,yaw);
    f(0x4f8ba6,0,4,.2,len-.6,6.4,.4);f(0xd7d9d5,0,8.2,.6,len,1.2,1.2);
    if(k.detail)for(let i=0;i<8;i++)f(0x4a4842,0,10+i*1.25,.3,len,.35,.6);
  });
  prism(k,quad({x:0,z:-6,yaw:0},78,34),20,112,{glass,floor:4,band:0xa9d5d6,bandH:.5,rib:0x9fcfd2,ribW:.25,ribStep:4,roof:0x92a5a6,parapet:1});
  prism(k,quad({x:3,z:-6,yaw:0},62,28),112,128,{glass:0x6fbcc6,floor:4,band:0xb4dadb,bandH:.5,roof:0x92a5a6,parapet:1});
  prism(k,quad({x:12,z:-7,yaw:0},34,24),128,139,{glass:0x7cc4cc,floor:4,band:0xb4dadb,bandH:.4,rib:0xd9ecec,ribW:.3,roof:0x92a5a6});
  for(const s of [-1,1]){
    const z=-6+s*17.8;
    k.box(0x4e5c74,-3,70,z,40,100,1.4);
    for(let i=1;i<(k.detail?25:8);i++)k.box(0xb3bccb,-3,20+i*(k.detail?4:12.4),z+s*.6,40.4,k.detail?1.7:5,1);
    for(const [u,y0,y1] of [[24,44,142],[31,70,132]]){k.box(0xe7ebea,u,(y0+y1)/2,z+s*1.6,1,y1-y0,3.4);}
  }
  for(const a of [0,pi]){const s={x:0,z:-6,yaw:a};label(k,s,'THE EAST',24.6,4,'#1e3f7a',a?-20:20,a?18.6:19);}
  if(path)trees(k,side(p.path,p,340),6,9,7);
}

function rajawali(k,p){
  // Green glass held by tall granite pylons that rise above the roof.
  const s=spot(p,-966,5072,.2),granite=0xd3cdc0,w=42,d=38,f=frameOf(k,s);
  mass(k,p.path,0,16,{style:'grid',wall:granite,glass:0x3f7d74,trim:granite,floor:5.3,bay:6,roof:0xb4ada0,parapet:1.4});
  prism(k,quad(s,w-3,d-3),16,104,{glass:0x3f9a86,floor:4,band:0x8cc9b8,bandH:.45,rib:0xa9d6c9,ribW:.3,ribStep:3.4,roof:0xaaa89d,parapet:1.2,trim:granite});
  prism(k,quad(s,w*.55,d*.55),104,111,{glass:0x59ab98,floor:3.5,band:0xa9d6c9,bandH:.4,roof:0xaaa89d});
  for(const a of [-1,1])for(const b of [-1,1]){
    f(granite,a*(w/2-3.4),58,b*(d/2-.6),6,100,3);f(granite,a*(w/2-3.4),110.5,b*(d/2-.6),3.6,10,2.6);f(0xe6e1d5,a*(w/2-3.4),116,b*(d/2-.6),1.8,3,1.8);
    f(granite,a*(w/2-.6),50,b*(d/2-7),3,88,6);
    for(let i=0;i<3;i++)f(0x3a5751,a*(w/2-3.4),40+i*26,b*(d/2+1),2,12,.4);
  }
  for(const y of [40,72])f(granite,0,y,0,w-1.6,1.4,d-1.6);
  k.shape(drum,0xe4dfd2,s.x,112.4,s.z,1,10,1);
  for(const t of [0,pi])label(k,{...s,yaw:s.yaw+t},'RAJAWALI',107.5,3,'#d9a441',0,d*.275+.6);
  trees(k,side(p.path,p,270),7,9,6);
}

function capital(k,p){
  // Rounded shield plan, white blades from the lobby to a tilted crest.
  const at2=(s)=>about(p.path,s,0,1,0);
  skin(k,[[p.path,0],[p.path,9]],{glass:0x4f7085,floor:9,bay:5,cap:false});
  skin(k,[[p.path,9],[at2(.995),90],[at2(.97),170],[at2(.93),232]],{glass:0x5e86a3,floor:4.2,band:0x7497ad,bandH:.5,rib:0xe3e9ea,ribW:.8,ribStep:2.6,roof:0x8f9a9e});
  skin(k,[[about(at2(.93),.97),232],[about(at2(.9),.86,0,-5,0),243.5]],{glass:0x86adc4,code:0,floor:4,rib:0xe3e9ea,ribW:.7,ribStep:2.6,roof:0x8f9a9e});
  prism(k,p.parts.wctPodium2,0,20,{glass:0x4f7486,floor:5,band:0xdfe2df,bandH:1,rib:0xdfe2df,ribW:.5,roof:0xc9c8c0,parapet:1.2});
  for(const key of ['wctPodium1','wctPodium3'])prism(k,p.parts[key],0,key==='wctPodium1'?11:9,{glass:0x5d8494,floor:4.6,band:0xe6e8e4,bandH:.7,roof:0xdedfd8,parapet:1});
  const f=side(p.path,p,250);sign(k,f,'WORLD CAPITAL TOWER',10.6,2.2,'#ffffff',1.2);
  trees(k,side(p.path,p,180),4,9,8);
}

function bellagio(k,p){
  // Two Y-shaped stacks of cream frames and turquoise glass on a blue podium.
  prism(k,p.path,0,15,{glass:0x35628f,floor:5,bay:5,band:0x6f94b4,bandH:.8,rib:0x9cb4c6,ribW:.4,ribStep:6,roof:0xa99f8b,parapet:1.4,trim:0x44709b});
  for(const [x,z,arms] of [[-1194,5064,[[.05,37],[2.14,34],[4.0,31]]],[-1219,5117,[[3.12,35],[1.05,31],[-.95,33]]]]){
    const c=spot(p,x,z);
    for(const [i,[a,r]] of arms.entries()){
      const s={x:c.x,z:c.z,yaw:c.yaw+a},[mx,mz]=at(s,r/2,0),m={x:mx,z:mz,yaw:s.yaw},g=frameOf(k,m),top=[121,112,115][i];
      prism(k,quad(m,r,17),15,top,{glass:0x5fa9b4,floor:3.4,bay:3.4,band:0xd9cdb5,bandH:1.1,roof:0xb9ae98,parapet:1.6,trim:0xe3d8c0});
      const low=[96,88,92][i],[ex,ez]=at(s,r+3,0),e={x:ex,z:ez,yaw:s.yaw};
      prism(k,quad(e,6.4,15),15,low,{glass:0x55a5b3,floor:3.4,band:0xc9d8d4,bandH:.6,roof:0xb9ae98,parapet:1.2,trim:0xe3d8c0});
      for(const v of [-1,1])for(const u of [-.3,.05,.38])g(0xe0d4bc,u*r,(15+top)/2,v*8.9,k.detail?2.6:3.4,top-15,1.4);
      if(k.detail)for(const v of [-1,1])for(let j=0;j<4;j++)g(0xcfc2a8,-r*.4+j*r*.26,top+3,v*7.6,.7,6,.7);
      g(0xd8ccb4,r*.05,top+6.2,0,r*.8,.8,16);
    }
    k.shape(drum,0xcfc4ac,c.x,62,c.z,15,122,15);k.shape(drum,0x8d8673,c.x,125,c.z,17,2.4,17);
  }
  const f=side(p.path,p,135);sign(k,f,'the Bellagio',11,3,'#f0dca4',1.2);
  const g=spot(p,-1172,5128);k.shape(drum,0xd2c39f,g.x,.5,g.z,18,.7,30,g.yaw+.4);k.shape(drum,leaf,g.x,.9,g.z,13,.6,24,g.yaw+.4);
}

function noble(k,p){
  // Charcoal glass with white sills, a tall blade between two slabs.
  prism(k,p.parts.nobleHousePodium,0,15,{glass:0x42505b,floor:5,band:0x8b9196,bandH:1,rib:0x6b7379,ribW:.4,roof:0x8f8f89,parapet:1.2,trim:0x6b7379});
  const wing=(x,w,d,h,out)=>{
    const path=quad({x,z:0,yaw:0},w,d);
    prism(k,path,14,h,{glass:0x4a555e,floor:4,band:0xb4b7b6,bandH:1.5,roof:0x7f8385,parapet:1.4,trim:0x565e64});
    if(out){k.box(0x5a6268,x,h+3,0,w+2.6,1.2,d+3);k.box(0x4a5258,x,h+1,0,w*.7,4,d*.7);}
  };
  wing(-14.5,29,35,168,false);wing(15,27,33,150,true);
  k.box(0x565f67,-.5,99,0,5.4,170,37.6);k.box(0x3b444c,-.5,99,0,2.2,170.6,38.4);
  if(k.detail)for(const s of [-1,1])for(const u of [-2.8,1.8])k.box(0x8b9399,u,99,s*19.4,.5,170,.6);
  for(const [t,u] of [[0,-14],[pi,14]])label(k,{x:0,z:0,yaw:t},'NOBLE HOUSE',164,3,'#ffffff',u,18.4);
  trees(k,side(p.parts.nobleHousePodium,p,230),7,9,7);
}

function kuninganMall(k,p){
  // Curving mall with bronze bands and an egg of green glass at the corner,
  // below the sail of the office tower and two flats.
  const put=(x,z,t=0)=>spot(p,x,z,t),teal=0x3c8f92;
  prism(k,p.path,0,38,{glass:0x4d7f86,floor:6.3,bay:5,band:0xc7b49a,bandH:2.6,roof:0xb7b1a3,parapet:1.4,trim:0xd8cbb6});
  const court=put(-648,4776,-.24);frameOf(k,court)(0x3f8f63,0,38.4,0,34,.5,24);
  // Garden drum and the ribbed entrance bulge.
  const ring=put(-500,4768);k.shape(drum,0xc6d2cd,ring.x,20,ring.z,31,40,31);for(let i=1;i<7;i++)k.shape(drum,0x4d8488,ring.x,i*6.2,ring.z,31.6,3,31.6);
  k.shape(drum,0xe8e2d2,ring.x,40.4,ring.z,32.6,1,32.6);k.shape(drum,leaf,ring.x,41,ring.z,26,.7,26);
  const e=put(-549,4834,-.35),shell=[[1.02,0],[1.12,9],[1.14,17],[1.06,26],[.88,34],[.6,41],[.24,45]];
  skin(k,shell.map(([s,y])=>[oval(e,38*s,30*s,20),y]),{glass:teal,floor:4,band:0x8fc3bf,bandH:.4,rib:0xe9e2d3,ribW:.7,ribStep:9,roof:0xc9d5d2});
  label(k,e,'KUNINGAN CITY',47.6,3.4,'#ffffff',0,6);frameOf(k,e)(0x6d6257,0,46,5.2,30,.8,1);
  frameOf(k,e)(0xd9d3c5,0,7,17,34,.9,7);legs(k,e,[-14,-5,5,14],19.5,6.6);
  const south=put(-640,4838,-.13);if(k.detail)label(k,south,'LOTTE Mart',31,3.4,'#e0372c',0,5);
  // AXA Tower: a lens of silver bands and turquoise glass with a rising blade.
  const a=p.parts.axaTower,b=block(p,'axaTower'),cut=(s,x)=>about(a,s,0,...at(b.s,x,0));
  prism(k,a,0,172,{glass:0x3f8fa3,floor:4,band:0xc2ccce,bandH:.8,cap:false});
  skin(k,[[a,172],[cut(.94,-37),180],[cut(.8,-37),187],[cut(.62,-37),192]],{glass:0x57a3b3,floor:4,band:0xc2ccce,bandH:.7,roof:0x9ba5a6});
  const f=frameOf(k,b.s);k.shape(drum,0xb9c6cc,...(([x,z])=>[x,97,z])(at(b.s,-33,0)),9,194,13,b.s.yaw);
  f(0xdfe5e5,34,95,0,8,190,2);label(k,b.s,'AXA TOWER',166,4.6,'#ffffff',0,17.6);
  // Denpasar Residence, pale towers with stepped corners.
  for(const [x,z] of [[-533.2,4778.9],[-593,4792]]){
    const s=put(x,z,-.25),g=frameOf(k,s);
    prism(k,quad(s,29,27),36,204,{glass:0x7d929b,floor:3.5,bay:3.4,band:0xe6e6e1,bandH:1.3,roof:0xc4c3bb,parapet:1.4});
    for(const [u,w] of [[-15,3],[15,3],[0,3.4]])for(const v of [-1,1])g(0xf1f0eb,u,125,v*13.8,w,178,2);
    for(const u of [-1,1])g(0xb7c0c3,u*15,120,0,1.6,168,15);
    prism(k,quad(s,21,19),204,212,{glass:0x9aabb1,floor:4,band:0xe6e6e1,bandH:1.4,roof:0xc4c3bb,parapet:1});g(0xe6e6e1,0,214,0,10,5,10);
  }
}

function setiabudi(k,p){
  // Brick panels between white piers, a cream drum bay and its arched shade.
  const brick=0xa9543a;
  mass(k,p.path,0,20,{style:'plain',wall:0xe8e1d2,roof:0xb6aa97,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/8.5)),w=len/n;
    f(white,0,19.2,.9,len+1.2,3,2);
    for(let i=0;i<n;i++){
      const u=(i+.5)*w-len/2;
      f(brick,u-w*.27,11.7,.3,w*.36,11,.6);f(brick,u+w*.27,11.7,.3,w*.36,11,.6);
      if(k.detail)for(let j=0;j<3;j++)f(0x35454e,u,8+j*3.8,.25,w*.26,2.5,.5);else f(0x35454e,u,11.7,.25,w*.26,9,.5);
      f(white,u-w/2,9.4,1,.9,18.8,1.6);
    }
  });
  glaze(k,grow(p.path,.3),.3,5.7,0x46565e,5.4,4);
  const g=side(p.path,p,90),[cx,cz]=at(g,0,0),bay={x:cx,z:cz,yaw:g.yaw},f=frameOf(k,bay);
  k.shape(drum,0xead9bb,cx,10.6,cz,20,21.2,14,g.yaw);k.shape(drum,0xd97a3d,cx,5.6,cz,20.5,1.4,14.5,g.yaw);k.shape(drum,0xd97a3d,cx,13.6,cz,20.5,1.4,14.5,g.yaw);
  f(0x4d7f9c,0,10,6.9,5,18,.8);f(0xd0592c,0,3,7.4,9,5.6,1);
  k.shape(ball,0xf0b43a,...(([x,z])=>[x,16.6,z])(at(bay,0,7.5)),3,3,.6,g.yaw);
  // Fan of slats over the bay.
  for(let i=-7;i<=7;i++){const a=i*.17,[x,z]=at(bay,Math.sin(a)*12.6,Math.cos(a)*9);k.frame(x,z,g.yaw+a)(white,0,24.2,-2.2,.5,.5,6.4);k.frame(x,z,g.yaw+a)(white,0,24.2,1,2.5,.6,.5);}
  for(const a of [-1,-.4,.4,1]){const [x,z]=at(bay,Math.sin(a)*8.6,Math.cos(a)*5.6);k.beam(0xe3e5e3,[x,20,z],[x,24.2,z],.35);}
  // Glazed spine over the garden atrium, tanks beside it.
  const long=g.len;k.box(0x7fb0bd,-4,21,-1,long*.86,1.6,5);if(k.detail)for(let i=-10;i<=10;i++)k.box(white,-4+i*4.8,21.9,-1,.3,.3,5.4);
  for(const [u,v,w] of [[-34,12,26],[2,13,22],[30,12,18],[-20,-14,30],[24,-14,24]])k.box(0xc2b7a4,u,21,v,w,2,9);
  sign(k,g,'SETIABUDI ONE',16.6,2.8,'#ffffff',1.6,30);sign(k,g,'SETIABUDI ONE',16.6,2.8,'#ffffff',1.6,-30);
  trees(k,g,11,10,7,6);
}

function festival(k,p){
  // Blue pyramid roofs with sand-coloured ridges around the old sports halls.
  mass(k,p.path,0,8,{style:'plain',wall:0xe6dfd0,roof:0xc3b39b,parapet:.8});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<6)return;const f=k.frame(x,z,yaw);
    f(0xb79b5a,0,6,.9,len,.6,1.8);
  });
  glaze(k,grow(p.path,.3),.6,5,0x50636d,4.4,4);
  const roof=(x,z,w,d,h,y=8)=>{
    const s=spot(p,x,z,.07);
    frameOf(k,s)(0xefe9dc,0,y+.7,0,w-2,1.6,d-2);k.shape(pyramid,0x6d9cc4,s.x,y+1.5+h/2,s.z,w,h,d,s.yaw);
    // The top half and the four ridges are sand.
    k.shape(pyramid,0xd9c9ab,s.x,y+1.8+h*.76,s.z,w*.5,h*.5,d*.5,s.yaw);
    for(const a of [-1,1])for(const b of [-1,1]){const [u,v]=at(s,a*w/2,b*d/2);k.beam(0xd9c9ab,[u,y+1.6,v],[s.x,y+1.6+h,s.z],.5);}
    if(k.detail)for(let i=1;i<6;i++){const t=1-i/6;for(const [a,b,l,q] of [[0,1,w,0],[0,-1,w,0],[1,0,d,1],[-1,0,d,1]]){if(t<.5)continue;frameOf(k,s)(0x8fb4d2,a*w*t/2,y+1.7+h*(1-t),b*d*t/2,q?.4:l*t,.3,q?l*t:.4);}}
  };
  roof(-239,4437,76,78,18);roof(-267,4380,44,36,9);roof(-219,4380,44,36,9);roof(-190,4430,22,22,5);roof(-157,4428,24,22,5);
  const pool=spot(p,-167,4380,.05),q=frameOf(k,pool);q(0xd9d2c0,0,8.4,0,34,.5,58);q(0x36b7cc,0,8.75,0,25,.4,48);if(k.detail)for(let i=-3;i<=3;i++)q(0xe9f3f3,i*3.4,9.05,0,.35,.2,46);
  // Entrance towards Jalan Rasuna Said with its white gable and steps.
  const g=side(p.path,p,270),e={...g,x:at(g,0,1)[0],z:at(g,0,1)[1]},f=frameOf(k,e);
  f(0xf1ede2,0,7.6,0,36,9,2);k.shape(pyramid,0xf1ede2,...(([x,z])=>[x,16,z])(at(e,0,-6)),20,8,12,e.yaw);
  f(0xcaa648,0,6.6,3,30,1,6);for(const u of [-12,-4,4,12])f(0xe5e3dc,u,3.2,5.4,.7,6.4,.7);f(0xb1786a,0,.5,8,30,.9,8);
  label(k,e,'plazafestival',10.2,3,'#1f8fc0',0,1.4);trees(k,{...g},4,9,14);
  const s=side(p.path,p,180);sign(k,s,'PLAZA FESTIVAL',5.6,2.2,'#1f8fc0',1);
}

function gor(k,p){
  // Running track with a covered stand on its west side.
  const stadium=(w,l,n=12)=>{const r=w/2,c=l/2-r,o=[];for(const s of [1,-1])for(let i=0;i<=n;i++){const a=i/n*pi*s*1;o.push(new THREE.Vector2(s*r*Math.cos(i/n*pi),s*(c+r*Math.sin(i/n*pi))));}return o;};
  const flat=(path,y0,y1,color)=>mass(k,path,y0,y1,{style:'plain',wall:color,roof:color,parapet:0});
  flat(p.path,0,.25,0x7f9a5b);
  const c=4,shift=path=>path.map(q=>new THREE.Vector2(q.x+c,q.y));
  flat(shift(stadium(100,172)),.2,.5,0xb9643f);flat(shift(stadium(80,152)),.4,.72,0x5f8d47);
  if(k.detail){
    for(const r of [85,90,95]){const ring=shift(stadium(r,r+72));ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length];k.beam(0xf0e6d8,[a.x,.52,a.y],[b.x,.52,b.y],.13);});}
    for(let i=-4;i<=4;i++)if(i%2)k.box(0x699a50,c,.75,i*11,62,.12,11);
    for(const [x,z,w,d] of [[0,0,64,.35],[0,-50,64,.35],[0,50,64,.35],[-32,0,.35,100],[32,0,.35,100]])k.box(white,c+x,.9,z,w,.12,d);
    k.shape(drum,white,c,.84,0,18,.1,18);k.shape(drum,0x699a50,c,.92,0,17.2,.1,17.2);
  }
  for(const z of [-51,51]){k.box(white,c,3.2,z,7.4,.25,.25);for(const u of [-3.6,3.6])k.box(white,c+u,1.9,z,.25,2.6,.25);}
  const s=spot(p,-104,4456,.04),f=frameOf(k,s);
  for(let i=0;i<6;i++)f(i%2?0x8fa7b5:0xc9c9c2,-4+(-i)*1.5+4,1+i*.9,0,1.6,2+i*1.8,96);
  for(let i=-5;i<=5;i++)f(0xdadcd8,-7,8,i*9.4,.6,8,.6);
  f(0xe9ece9,-2,12.4,0,13,.45,100);if(k.detail)for(let i=-10;i<=10;i++)f(0xb7c2c6,-2,12.8,i*4.8,13,.25,.4);
  label(k,{...s,yaw:s.yaw+pi/2},'GELANGGANG SOEMANTRI BRODJONEGORO',10.9,1.9,'#1f5fa8',0,4.8);
  for(const [x,z] of [[-46,-84],[50,-84],[50,84],[-46,84]]){k.beam(0xc9ced0,[x,0,z],[x,15.4,z],.35);k.box(0xf2f1e6,x,15,z,4,1.8,.6);}
}

function bakrie(k,p){
  // A leaning, tapering prism wrapped in a silver diamond net.
  const stops=[[0,1,0],[60,.97,.02],[110,.92,.05],[145,.87,.07],[180,.77,.1],[203,.72,.11],[214,.715,.11]];
  const at3=y=>{const i=Math.max(1,stops.findIndex(s=>s[0]>=y)),[a,b]=[stops[i-1],stops[i]],t=(y-a[0])/(b[0]-a[0]),m=j=>a[j]+(b[j]-a[j])*t;return about(p.path,m(1),m(2),y*.012,-y*.006);};
  skin(k,stops.map(([y])=>[at3(y),y]),{glass:0x6f93ac,floor:4.2,bay:4,band:0x93abb9,bandH:.25,roof:0x8f999c});
  walls(at3(214),(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0xdce3e3,0,213.2,.2,len+.2,1.4,.7));
  // The net runs along the outline in both directions.
  if(k.detail){
    const base=ordered(p.path),lens=base.map((a,i)=>a.distanceTo(base[(i+1)%base.length])),total=lens.reduce((a,b)=>a+b),step=10.7,n=36,net=[];
    for(let y=0;y<=214;y+=step)net.push([Math.min(214,y),ordered(grow(at3(Math.min(213.9,y)),.45))]);
    const point=(l,s)=>{let d=(s%1+1)%1*total,i=0;while(d>lens[i])d-=lens[i++];const [y,r]=net[l],a=r[i],b=r[(i+1)%r.length],t=d/lens[i];return [a.x+(b.x-a.x)*t,y,a.y+(b.y-a.y)*t];};
    const m=k.m;m.c.setHex(0xd6dfe2);
    for(let l=1;l<net.length;l++)for(let j=0;j<n;j++)for(const s of [-.5,.5])for(let h=0;h<2;h++){
      const u=(j+(l%2?.5:0)+s*h/2)/n,v=u+s/2/n,a=point(l-1,u),b=point(l,u),c=point(l-1,v),d=point(l,v),q=(a,b,t,o)=>a.map((e,i)=>e+(b[i]-e)*t+(i===1?o:0));
      const i=m.next;
      for(const e of [q(a,b,h/2,-.35),q(c,d,h/2+.5,-.35),q(c,d,h/2+.5,.35),q(a,b,h/2,.35)])m.vertex(...e);
      m.indices.push(i,i+1,i+2,i,i+2,i+3);
    }
  }
  const s=spot(p,-37,4214,.98),f=frameOf(k,s);
  f(0xe9ebe9,0,6.4,2,30,.4,8);legs(k,s,[-13,-4,4,13],4.6,6.4,0xe3e6e5,.6);if(k.detail)for(let i=-8;i<=8;i++)f(0xe9ebe9,i*1.8,6.8,2,.3,.4,8.4);
  label(k,s,'BAKRIE TOWER',9,2.2,'#c9372c',0,4.4);
}

function walk(k,p){
  // Two rounded halls with floating glass bands over deep white decks.
  const lower=soft(p.path,4,2);
  prism(k,grow(lower,-3),0,9,{glass:0x4a5e68,floor:9,bay:4,rib:0xa9b2b2,ribW:.6,ribStep:7,roof:0xd9d8d1});
  mass(k,grow(lower,.6),9,11,{style:'plain',wall:0xe7e6e0,roof:0xd9d8d1,parapet:0});
  prism(k,lower,11,30,{glass:0x7f9aa3,floor:4.75,bay:3.4,band:0xeeeeea,bandH:.9,rib:0xdfe4e4,ribW:.3,ribStep:3.4,roof:0xb2aea2});
  mass(k,grow(lower,1.6),30,31.6,{style:'plain',wall:0xf3f2ee,roof:0xaaa698,parapet:0});
  const put=(x,z,t=0)=>spot(p,x,z,t);
  for(const [x,z,w,d] of [[-6,4118,34,44],[5,4042,34,42]]){const s=put(x,z,-.2);k.shape(drum,0x9b9788,s.x,32,s.z,w,.8,d,s.yaw);frameOf(k,s)(0xd2d3cd,0,33.2,0,12,2.4,14);}
  const atrium=put(1,4079);frameOf(k,atrium)(0x8cc0c0,0,32,0,24,1,13);
  // Oval deck with trees above the east drop-off, and the round west porch.
  const deck=put(23,4080,.1);k.shape(drum,0xb48a5e,deck.x,9.6,deck.z,16,2,32,deck.yaw);k.shape(drum,0x7f9a58,deck.x,10.7,deck.z,13,.4,28,deck.yaw);
  if(k.detail)for(let i=-2;i<=2;i++){const [x,z]=at(deck,i%2?2:-2,i*5);k.box(0x694839,x,12.6,z,.4,4,.4);k.shape(ball,0x5b8a45,x,15.6,z,5,4,5);}
  for(const v of [-11,0,11]){const [x,z]=at(deck,1,v);k.shape(drum,0xc3bfb4,x,4.4,z,1.6,8.8,1.6);}
  walls(grow(lower,-1.2),(a,b,len,x,z,yaw)=>{if(len>9)for(const u of [-len/3,len/3])k.frame(x,z,yaw)(0xc9c7bf,u,4.5,0,1.6,9,1.6);});
  // The sign bows along the south end.
  sign(k,side(p.path,p,95),'epiwalk',21,5.4,'#ffffff',1.4);
  const south=put(0,0,0).yaw;bend(k,lower,'epiwalk',21,5.4,'#ffffff',new THREE.Vector2(Math.sin(south),Math.cos(south)),1.2);
}

function imperium(k,p){
  // Turquoise drum with a silver crown, a square back and a granite podium.
  const c={x:-21.5,z:-3,yaw:0},grey=0xc7c8c4;
  prism(k,p.path,0,26,{glass:0x4f97a0,floor:5.2,bay:4,band:grey,bandH:2.4,rib:grey,ribW:1.2,ribStep:6,roof:0xa8a79e,parapet:1.4,trim:grey});
  k.box(0x5e8f4a,30,26.4,0,34,.5,20);k.box(0x3fb0c4,14,26.4,1,9,.5,14);
  if(k.detail)for(let i=0;i<9;i++)shrub(k,18+i*3.6,26.4,i%2?12:-12,2.6);
  const big={glass:0x3fa3b5,floor:4,bay:3.2,band:0x8fc9d2,bandH:.4,rib:0x86c0ca,ribW:.22,ribStep:3.4,roof:0x9ba5a6};
  prism(k,quad({x:-18,z:-10,yaw:0},58,20),26,140,{...big,glass:0x3a8d9e,parapet:1.2});
  prism(k,quad({x:-18,z:-9,yaw:0},44,24),140,147,{...big});
  prism(k,oval(c,46,38,28),26,146,big);
  k.shape(drum,0x2f4148,c.x,29,c.z,46.8,6,38.8);
  for(const [y,w,h,color] of [[147,48,1.6,0xe5e9e8],[151,45,6.4,0x9fc3c8],[155,46.4,1.2,0xe5e9e8],[157.5,34,4,0xb9c9ca]])k.shape(drum,color,c.x,y,c.z,w,h,w*.82);
  if(k.detail)for(let i=0;i<24;i++){const a=i/24*2*pi;k.frame(c.x+22.8*Math.sin(a),c.z+18.7*Math.cos(a),a)(0xe5e9e8,0,151,0,.5,7,.5);}
  k.beam(0xd9dddc,[c.x,159,c.z],[c.x,164,c.z],.35);
  for(const b of [0,pi])label(k,{...c,yaw:b},'MENARA IMPERIUM',151,3.2,'#1f5f6f',0,19.6);
  const f=side(p.path,p,180);sign(k,f,'MENARA IMPERIUM',22,2.4,'#6a4f22',1);
}

function plazaNine(k,p){
  // Sea-green glass with pink granite stripes, stepped shoulders and an arch.
  const pink=0xc98a78,glass=0x4fb3a4,b={x:0,z:0,yaw:0};
  mass(k,p.path,0,8,{style:'grid',wall:pink,glass:0x3d6f6a,trim:0xb67565,floor:8,bay:7,roof:0xb8a99b});
  const step=(w,d,y0,y1)=>prism(k,quad(b,w,d),y0,y1,{glass,floor:3.8,bay:3.4,band:0x9ed8cc,bandH:.35,rib:0x9ed8cc,ribW:.25,roof:0xbfae9f,parapet:1.2,trim:pink});
  step(50,47,8,38);step(42,40,38,43);step(33,32,43,47.5);
  for(const [w,d,y0,y1] of [[50,47,10,38],[42,40,38,43],[33,32,43,47.5]])for(const a of [-1,1])for(const c of [-1,1])for(let y=y0+1;y<y1;y+=k.detail?3.8:7.6)k.box(pink,a*(w/2-3.6),y+.6,c*(d/2-3.6),7.8,k.detail?1.7:3.4,7.8);
  for(const a of [0,pi/2,pi,-pi/2]){
    const s={x:0,z:0,yaw:a},d=a%pi?25.2:23.8,f=frameOf(k,s);
    k.shape(drum,glass,...(([x,z])=>[x,25,z])(at(s,0,d-2)),10,48,8,a);k.shape(dome,0x79c9bd,...(([x,z])=>[x,49,z])(at(s,0,d-2)),10,4,8,a);
    if(k.detail)for(let i=1;i<13;i++)k.shape(drum,0xa9ded3,...(([x,z])=>[x,1+i*3.8,z])(at(s,0,d-2)),10.3,.3,8.3,a);
    f(pink,0,7.4,d+3,16,2,4);f(0xb67565,-7,3.2,d+4.4,1.6,6.4,1.6);f(0xb67565,7,3.2,d+4.4,1.6,6.4,1.6);
  }
  const g=side(p.path,p,90);sign(k,g,'PLAZA 89',9.6,2.4,'#ffffff',3.6);trees(k,g,5,10,9);
}

function gama(k,p){
  // Dark slab with a projecting black spine and pale sills on its flanks, a
  // round crown at one end and an open deck that holds the hotel sign.
  const c={x:-16,z:-6,yaw:0},dark=0x3b464f,put=(w,d,u,v)=>quad(c,w,d,u,v);
  prism(k,p.path,0,22,{glass:0x4a5b66,floor:5.5,bay:5,band:0xc4c6c1,bandH:1.6,roof:0xd6d2c6,parapet:1.4});
  k.box(0x6a9a6c,10.6,22.6,-4,2.4,1,54);
  const flank={glass:0x5a6771,floor:4,band:0xc9cfd0,bandH:1.3,roof:0x757d81};
  prism(k,put(43,52),22,262,{...flank,parapet:1.4,trim:0x5a646b});
  for(const s of [-1,1]){
    k.box(dark,c.x+s*20.4,137,c.z,5,250,24);
    k.box(dark,c.x,137,c.z+s*25,24,250,5);
    if(k.detail){for(let i=-3;i<=3;i++){k.box(0x707b83,c.x+s*23.1,137,c.z+i*3.6,.5,250,.4);k.box(0x59636b,c.x+i*3.6,137,c.z+s*27.7,.4,250,.5);}}
    // Open refuge decks.
    for(const y of [104,214]){k.box(0xd2d8d8,c.x+s*21.4,y,c.z,4.4,2.2,24.6);k.box(0xd2d8d8,c.x,y,c.z+s*26,24.6,2.2,4.4);}
  }
  for(const [s,o] of [[0,28.6],[pi,28.6],[pi/2,23.6],[-pi/2,23.6]])label(k,{...c,yaw:s},'THE WESTIN',218.6,4,'#ffffff',0,o);
  // Crown: a drum to the north, a taller core to the south.
  k.shape(drum,0x39444d,c.x,270,c.z-9,34,16,34);k.shape(drum,0xffd18a,c.x,278.4,c.z-9,34.6,.8,34.6);k.shape(drum,0x4d5962,c.x,279.6,c.z-9,33,1.6,33);
  if(k.detail)for(let i=0;i<28;i++){const a=i/28*2*pi;k.frame(c.x+17.1*Math.sin(a),c.z-9+17.1*Math.cos(a),a)(0x6a757d,0,270,0,.5,16,.5);}
  prism(k,put(30,17,0,17),262,286,{glass:dark,floor:4,code:0,rib:0x59636b,ribW:.4,ribStep:3,roof:0x59636b});
  k.light(0xff4539,c.x,287,c.z+17,.9,1.4,.9);
  trees(k,side(p.path,p,270),4,9,7);
}

function cyber(k,p){
  // Blue slab behind a gridded screen, with a copper canopy across its front.
  const s={x:0,z:0,yaw:0};
  prism(k,p.path,0,52,{glass:0x3a6886,floor:4.2,band:0xb8c4c9,bandH:.6,rib:0xb8c4c9,ribW:.35,ribStep:7.8,cap:false});
  skin(k,[[p.path,52],[p.path,148,-.2]],{glass:0x4f89b0,floor:4.2,band:0x84abc3,bandH:.4,rib:0x84abc3,ribW:.25,ribStep:7.8,roof:0x8f999d});
  for(const v of [-1,1]){
    k.box(0x8c5c42,0,54,v*20,63,2.6,4);k.box(0x5e4334,0,52.4,v*19.4,62,.8,3);
  }
  for(const u of [-1,1]){k.box(0xb9c6cb,u*32.4,75,0,1,146,8);if(k.detail)for(let i=0;i<34;i++)k.box(0xb9c6cb,u*32,8+i*4.2,0,2.4,.5,30);}
  for(const t of [0,pi])label(k,{...s,yaw:t},'CYBER 2',138,4.4,'#ffffff',0,19.4);
  k.box(0xd8dbd6,33,5.4,0,8,.6,24);for(const v of [-10,10])k.box(0xc3c9c8,36,2.7,v,.8,5.4,.8);
}

function karya(k,p){
  // Slab in vertical blades whose corners fold back towards the roof.
  const w=57,d=29.4,ring=(a,b)=>[[-w/2+a,d/2],[w/2-a,d/2],[w/2,d/2-b],[w/2,-d/2+b],[w/2-a,-d/2],[-w/2+a,-d/2],[-w/2,-d/2+b],[-w/2,d/2-b]].map(q=>new THREE.Vector2(...q));
  skin(k,[[ring(.3,.3),0],[ring(.3,.3),70],[ring(17,9),124]],{glass:0x7fa39f,floor:4.1,band:0x5d7674,bandH:.45,rib:0xc9d1cd,ribW:.5,ribStep:2.4,roof:0x8f9a98,parapet:1.4,trim:0xb9c4c1});
  k.box(0x9aa5a3,0,126,0,20,3,10);k.box(0x59686a,-w/2+4,104,0,8.8,9,d-11);
  k.box(0xc3ccca,4,7,d/2+7,42,.6,12);for(const u of [-14,0,14,22])k.box(0xaeb8b6,u,3.5,d/2+12,.8,7,.8);
  k.beam(0xd2503f,[-6,127,0],[-6,132,0],.3);
  const f=side(p.path,p,135);sign(k,f,'MENARA KARYA',9.2,2.4,'#ffffff',12.4,3);sign(k,f,'MENARA KARYA',119,2.6,'#ffffff',-2.4+3);
  trees(k,f,6,8,18);
}

function smbc(k,p){
  // Two bowed leaves of blue glass with a louvred slot between them.
  const top=about(p.path,.93);
  prism(k,p.parts.smbcPodium,0,13,{glass:0x33475a,floor:4.4,band:0x8c9aa3,bandH:.6,roof:0xb1b1a9,parapet:1.2});
  skin(k,[[p.path,0],[p.path,150],[about(p.path,.97),195],[top,217]],{glass:0x5a7fa4,floor:4.3,band:0x86a3bb,bandH:.35,rib:0xa9bdcb,ribW:.3,ribStep:2.8,roof:0x8c969b});
  prism(k,grow(top,-3),217,223,{glass:0x86a8c0,code:0,floor:3,rib:0xc3d0d8,ribW:.3,roof:0x8c969b});
  for(const u of [-1,1]){
    k.box(0x1f2a33,u*27.2,107,0,3,212,3.4);if(k.detail)for(let i=0;i<48;i++)k.box(0x6d7b86,u*28.8,6+i*4.4,0,.5,.7,3);
    k.box(0x3a4752,u*25.6,165,0,3.2,3,30);
    label(k,{x:0,z:0,yaw:u*pi/2},'SMBC',209,5,'#d9332b',-8,27.4);
  }
  for(const v of [0,pi])label(k,{x:0,z:0,yaw:v},'SMBC',209,5.4,'#d9332b',6,17.6);
}

function menaraKuningan(k,p){
  // Blue middle block, striped sea-green wings and a red blade.
  const wing={glass:0x55aeb0,floor:4,band:0xdbe5df,bandH:1.5,roof:0xa3aaa6,parapet:1.2};
  prism(k,quad({x:-20,z:-1,yaw:0},31,30),0,122,wing);prism(k,quad({x:20.5,z:0,yaw:0},29,31),0,116,wing);
  prism(k,quad({x:10,z:0,yaw:0},24,34),0,136,{glass:0x2f78bd,floor:4,band:0x6aa5d6,bandH:.4,rib:0x6aa5d6,ribW:.25,roof:0x8f999d,parapet:1.4,trim:0x5b95c8});
  k.box(0xd0342c,-3.6,71,0,2.6,142,38);k.box(0xd0342c,-1,140.6,0,7,2.6,38);
  mass(k,quad({x:0,z:0,yaw:0},68,32.4),0,9,{style:'grid',wall:0xd2cfc4,glass:0x3d6e78,trim:0xd2cfc4,floor:9,bay:7});
  for(const t of [0,pi])label(k,{x:0,z:0,yaw:t},'MENARA KUNINGAN',131,2.6,'#ffffff',t?-10:10,17.7);
  const f=side(p.path,p,90);k.frame(...at(f,0,5),f.yaw)(0xd9dcd8,0,6.4,0,22,.7,9);for(const u of [-9,9])k.frame(...at(f,u,8.6),f.yaw)(0xc3c9c7,0,3.2,0,.7,6.4,.7);
}

function convergence(k,p){
  // Mirror-glass drum and curving podium in front of a finned slab that ends
  // in an open lattice.
  const s={x:20.5,z:3.4,yaw:0},steel=0xc6d0d5;
  prism(k,soft(p.path,3,2),0,34,{glass:0x56798f,floor:4.3,band:0xa9bcc6,bandH:.5,rib:0x8fa7b4,ribW:.25,ribStep:3.4,roof:0x7f9a5b,parapet:1.2,trim:steel});
  prism(k,quad(s,32,40),34,116,{glass:0x5a82a3,floor:4.1,band:0x7f9db3,bandH:.35,rib:0xb9c6cf,ribW:.55,ribStep:2.2,roof:0x8f999d});
  // Lattice crown.
  for(const [u,v,w,d] of [[0,20,32,.5],[0,-20,32,.5],[16,0,.5,40],[-16,0,.5,40]]){
    for(let i=0;i<4;i++)k.box(steel,s.x+u,117.4+i*3.4,s.z+v,w,.5,d);
    const n=k.detail?(w>1?10:12):3;for(let i=0;i<=n;i++)k.box(steel,s.x+(w>1?(i/n-.5)*w:u),122.4,s.z+(d>1?(i/n-.5)*d:v),.45,12.6,.45);
  }
  k.box(0x7f8b92,s.x,119,s.z,16,6,20);
  const o=spot(p,9,3945.5),path=oval(o,27,33,28);
  prism(k,path,0,47,{glass:0x6f9bb6,floor:4.3,band:0xb9ccd5,bandH:.6,rib:0x9fb8c5,ribW:.25,ribStep:3.4,roof:0x6d9152,parapet:1.4,trim:0xdfe5e5});
  const e=spot(p,27,3938,.35),f=frameOf(k,e);k.shape(dome,0xe3e8e8,e.x,8,e.z,12,3,24,e.yaw);for(const v of [-8,8])f(0xc3cbcc,2,4,v,.6,8,.6);
  const t=spot(p,-22,3943);k.shape(drum,0xa9bcc6,t.x,19,t.z,7,38,7);k.shape(drum,0xdfe5e5,t.x,38.4,t.z,8.4,1,8.4);
  label(k,spot(p,10,3962),'THE CONVERGENCE',11,2.4,'#ffffff',0,1.6);label(k,{...s,yaw:-pi/2},'THE CONVERGENCE',112,2.8,'#ffffff',0,16.8);
}

function lippo(k,p){
  // Green faceted glass with a folded corner that ends in a peak.
  const g={glass:0x3f9d8b,floor:4,band:0x7cc7b6,bandH:.5,rib:0x6fbcab,ribW:.25,ribStep:7,roof:0x8fa39b};
  mass(k,p.path,0,14,{style:'curtain',glass:0x3a8475,trim:0x8fc7ba,floor:4.6,bay:5,roof:0xa8aaa0});
  prism(k,quad({x:-21.4,z:-11,yaw:0},32,22),14,88,{...g,parapet:1});
  const body=a=>[[-16,-20],[-16,17],[30-a,19],[35,19-a],[35,-20]].map(q=>new THREE.Vector2(...q));
  skin(k,[[body(1),14],[body(1),70],[body(11),98]],g);
  skin(k,[[body(11),98],[[[-4,-14],[2,8],[14,15],[27,3],[28,-14]].map(q=>new THREE.Vector2(...q)),110]],{...g,glass:0x5fb5a3});
  if(k.detail)for(const [u,v,yaw] of [[4,18.8,0],[35.8,-4,pi/2]])k.frame(u,v,yaw)(0xb5e0d6,0,50,.2,.5,92,.5);
  for(const [t,u,v] of [[0,6,18.9],[pi/2,4,35.6]])label(k,{x:0,z:0,yaw:t},'LIPPO KUNINGAN',18,2.6,'#ffffff',u,v);
  trees(k,side(p.path,p,90),5,8,7);
}

function wave(k,p){
  // Cream towers, bowed along the middle, with rows of small dark windows.
  for(const path of [p.path,p.parts.theWaveSand]){
    prism(k,path,0,118,{glass:0x6b777b,floor:3.3,bay:3.2,band:0xe8dfcb,bandH:1.75,rib:0xe8dfcb,ribW:1.2,ribStep:3.2,roof:0xc9bfa9,parapet:1.6,trim:0xeee6d5});
    const c=path.reduce((a,b)=>a.add(b),new THREE.Vector2()).divideScalar(path.length),s={x:c.x,z:c.y,yaw:path===p.path?0:plans.theWaveSand[2]-p.angle},f=frameOf(k,s);
    f(0xe8dfcb,0,121,0,16,6,12);f(0x9fb7bf,0,124.2,0,17,.5,13);
  }
  const s=spot(p,240,3640,0),f=frameOf(k,s);f(0xd6c7a7,0,.4,0,26,.5,44);k.shape(drum,0x35b2c9,s.x,.8,s.z,16,.3,34,s.yaw);
  if(k.detail)for(const v of [-18,-6,8,18]){const [x,z]=at(s,-11,v);k.tree(x,z,8);}
  const g={...side(p.path,p,270)};sign(k,g,'THE WAVE',106,3.6,'#2f7f9c',1);
}

function rasuna(k,p){
  // Seventeen white point blocks with notched corners around gardens.
  for(const [i,key] of ['tamanRasuna',...rasunaParts].entries()){
    const b=block(p,key),late=i>=15,path=key==='tamanRasuna'?p.path:p.parts[key];
    const outline=late?b.path:k.detail?path:oval({...b.s,yaw:b.s.yaw+pi/8},30.6,30.6,8),h=late?108:94+i%3*2;
    prism(k,outline,0,h,{glass:late?0x6b8794:0x7d8b8e,floor:3.4*(k.detail?1.25:1),bay:3.4,band:late?0xd9dcd8:0xece6d8,bandH:late?1.2:2.2,roof:0xd3cab8,parapet:k.detail?1.4:0,trim:0xf1ecdf});
    const f=frameOf(k,b.s);
    if(late){f(0xc9d0cf,0,h+2,0,14,4,14);continue;}
    f(0xe5dece,0,h+1.6,0,21,3.2,21);f(0xcfc6b2,0,h+4.4,0,10,4,10);
    if(k.detail)for(const a of [0,pi/2])k.frame(b.s.x,b.s.z,b.s.yaw+a)(0xf1ecdf,0,h/2,0,29.8,h,1.6);
  }
  const put=(x,z,t=0)=>spot(p,x,z,t);
  for(const [x,z,w,d] of [[196,4066,16,26],[194,4257,16,22]]){const s=put(x,z);k.shape(drum,0xd8c9a6,s.x,.4,s.z,w+5,.5,d+5,s.yaw);k.shape(drum,0x37b2c6,s.x,.75,s.z,w,.4,d,s.yaw);}
  if(k.detail)for(const [x,z] of [[180,4100],[186,4110],[205,4040],[190,4030],[180,4200],[176,4180],[200,4190],[120,4100],[118,4115],[190,3960],[196,3950],[186,3930],[128,3930],[186,4290],[176,4300]]){const s=put(x,z);k.tree(s.x,s.z,8+(x&3));}
  const s=put(127,4168);label(k,s,'ASTON',88,4,'#c2902f',0,1.2);
}

function xl(k,p){
  // Bowed white-glass front that narrows to a rounded head.
  const head=(w,d)=>oval({x:0,z:0,yaw:0},w,d,28).map(q=>new THREE.Vector2(Math.sign(q.x)*w/2*(Math.abs(q.x)*2/w)**.62,Math.sign(q.y)*d/2*(Math.abs(q.y)*2/d)**.62));
  skin(k,[[head(46,26),0],[head(46,26),104],[head(42,24),122],[head(32,20),133],[head(26,17),138]],{glass:0x8fa9b6,floor:4,band:0xdde3e3,bandH:.9,rib:0xc6d2d6,ribW:.3,ribStep:3,roof:0xaab3b5});
  const f=side(p.path,p,90),s={x:0,z:0,yaw:f.yaw};
  for(const y of [f.yaw,f.yaw+pi/2,f.yaw-pi/2,f.yaw+pi]){const q=side(p.path,p,90),c={x:0,z:0,yaw:y},d=Math.abs(Math.sin(y))>.7?23.4:13.6;if(q)label(k,c,'XLSMART',99,3.8,'#1f4fa3',0,d);}
  const g=frameOf(k,s);for(let i=-9;i<=9;i++)k.beam(0xe7eaea,[...at(s,i*1.4,s.yaw%pi?23:13)].flatMap((v,j)=>j?[1,v]:[v]),[...at(s,i*1.8,(s.yaw%pi?23:13)+7)].flatMap((v,j)=>j?[7.4,v]:[v]),.2);
  g(0xe7eaea,0,7.4,(s.yaw%pi?23:13)+4,34,.4,8);
}

const rasunaParts=Array.from({length:16},(_,i)=>'tamanRasuna_'+(i+1));
// Rows as in bumn/index.js, with the kind and menu group of each place.
const row=(group,kind)=>(id,name,h,draw,[zoom,bearing,pitch],more)=>({id,group,name,kind,h,draw,view:{zoom,bearing,pitch},...more});
const office=row('Jakarta · Perkantoran','office'),mall=row('Jakarta · Pusat belanja','mall'),hotel=row('Hotel dan resor','hotel');
const flats=row('Apartemen','apartments');
export const rows=[
  mall('mallKotaKasablanka','Kota Kasablanka',173,kokas,[430,22,30],{pad:24,parts:['kkPru','kk88','kkPakuwon','kkMontreal','kkMontana','kkMirage','kkAvalon','kkBella','kkAngelo','kkChianti'],alias:['Kokas','Casa Grande Residence','Prudential Centre Kota Kasablanka','Pakuwon Tower','88 Kasablanka Office Tower']}),
  mall('ciputraWorld1','Ciputra World 1 · Lotte Mall Jakarta',253,ciputraOne,[470,196,24],{parts:['cw1Raffles','cw1Ascott','cw1Dbs'],alias:['Lotte Shopping Avenue','Raffles Jakarta','DBS Bank Tower','Ciputra Artpreneur','Ascott Jakarta Kuningan']}),
  office('ciputraWorld2','Ciputra World 2 · Satrio',200,ciputraTwo,[370,-150,22],{pad:20,parts:['cw2Fraser','cw2Orchard1','cw2Orchard2'],alias:['Tokopedia Tower','The Orchard Satrio']}),
  mall('malAmbasador','Mal Ambasador · ITC Kuningan',146,ambasador,[330,-20,30],{parts:['itcKuningan'],alias:['Mall Ambassador','ITC Kuningan','Apartemen Ambasador']}),
  mall('kuninganCity','Kuningan City · AXA Tower',218,kuninganMall,[430,18,24],{parts:['axaTower','denpasarTower'],alias:['AXA Tower','Denpasar Residence']}),
  mall('setiabudiOne','Setiabudi One · Rasuna Said',25,setiabudi,[165,112,40],{alias:['Setiabudi Building','Setiabudi XXI']}),
  mall('plazaFestival','Plaza Festival · Pasar Festival',29,festival,[215,-72,36],{alias:['Pasar Festival Kuningan']}),
  row('Jakarta · Seni dan sejarah','culture')('gorSoemantri','Gelanggang Soemantri Brodjonegoro · Kuningan',16,gor,[225,60,42],{parts:['gorTribune'],alias:['GOR Soemantri Brodjonegoro','GMSB Kuningan']}),
  mall('epiwalk','Epiwalk · Rasuna Epicentrum',34.6,walk,[190,80,40],{alias:['Epicentrum Walk','Epicentrum XXI']}),
  office('bakrieTower','Bakrie Tower · Rasuna Epicentrum',215,bakrie,[380,28,20]),
  office('theConvergence','The Convergence Indonesia · Epicentrum',129,convergence,[235,20,24]),
  flats('theWaveCoral','Apartemen The Wave · Rasuna Epicentrum',125,wave,[240,100,26],{parts:['theWaveSand'],pad:32,alias:['The Wave Coral Sand']}),
  flats('tamanRasuna','Apartemen Taman Rasuna · Aston Rasuna',112,rasuna,[520,-60,34],{parts:rasunaParts,alias:['Aston Rasuna','The 18th Residence','Rasuna Office Park']}),
  hotel('ritzCarltonKuningan','The Ritz-Carlton Jakarta · Mega Kuningan',212,ritz,[350,80,26],{alias:['Airlangga Apartment']}),
  hotel('jwMarriottKuningan','JW Marriott Jakarta · Mega Kuningan',134,marriott,[235,188,20],{pad:24}),
  office('menaraRajawaliKuningan','Menara Rajawali · Mega Kuningan',118,rajawali,[225,188,22]),
  office('theEast','The East · Mega Kuningan',142,east,[260,-80,28]),
  office('menaraPrima','Menara Prima · Mega Kuningan',138,prima,[265,18,24],{parts:['menaraSunLife','primaPodium1','primaPodium2','primaPodium3'],alias:['Menara Sun Life','Menara Prima 2']}),
  office('worldCapitalTower','World Capital Tower · Mega Kuningan',244,capital,[360,-110,18],{parts:['wctPodium1','wctPodium2','wctPodium3'],alias:['WCT Mega Kuningan']}),
  office('menaraSmbc','Menara SMBC · Mega Kuningan',224,smbc,[350,40,20],{parts:['smbcPodium'],alias:['Menara BTPN']}),
  office('nobleHouse','Noble House · Mega Kuningan',185,noble,[300,-58,28],{parts:['nobleHousePodium']}),
  flats('bellagioResidence','The Bellagio Residence · Mega Kuningan',128,bellagio,[290,-20,30],{alias:['Bellagio Boutique Mall']}),
  office('gama','Gama Tower · Kuningan',289,gama,[430,-62,16],{plan:'gamaTower',alias:['The Westin Jakarta','Menara Gama']}),
  office('cyber2Tower','Cyber 2 Tower · Rasuna Said',156,cyber,[260,80,22]),
  office('menaraImperium','Menara Imperium · Rasuna Said',164,imperium,[265,-30,20]),
  office('plaza89','Plaza 89 · Rasuna Said',53,plazaNine,[140,102,28]),
  office('menaraKuningan','Menara Kuningan · Rasuna Said',142.5,menaraKuningan,[235,50,20]),
  office('lippoKuningan','Lippo Kuningan · Rasuna Said',111,lippo,[205,55,20]),
  office('menaraKarya','Menara Karya · Rasuna Said',132,karya,[225,20,18],{pad:20}),
  office('xlSmartTower','XLSMART Tower · Rasuna Said',139,xl,[220,62,18],{alias:['XL Axiata Tower']})
];
