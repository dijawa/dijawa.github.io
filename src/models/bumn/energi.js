import * as THREE from 'three';
import { pertaminaMark } from '../pgn-sign.js';
import { flags, grow, mass, paint, plant, rect, walls, wordmark } from './kit.js';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py. Buildings cut
// by a map tile are joined, and a few missing roofs are measured from satellite.
export const plans={
  pgnManhattan:[-2710.2,12104.4,-0.1487,45.1,43.2,103,[[-15.1,-21.6,16.7,-21.6,22.5,-2.8,19.0,17.4,-0.8,21.6,-18.3,17.0,-22.5,-3.2]]],
  pgnBekasi:[18223.4,5297.9,0.3083,99.1,16.5,5,[[-49.5,-8.2,-4.8,-3.9,49.5,-8.2,49.2,4.6,-3.7,8.2,-49.5,5.4]]],
  pgnBsd:[-18445.1,13149.0,0.206,34.8,16.5,11,[[-17.1,8.2,-17.4,-2.0,-15.6,-2.3,-14.6,-6.9,-12.5,-8.2,17.2,-8.1,17.4,8.2]]],
  pgnBogor:[-5081.7,45261.9,1.5305,44.2,20.3,5,[[-22.1,10.1,-22.1,-4.7,9.7,-4.8,9.5,-10.1,21.9,-10.0,22.1,10.1]]],
  pgnBogor_east:[-5042.4,45261.7,-1.5708,27.7,12.5,5,[[13.8,-6.2,13.8,6.2,-13.8,6.2,-13.8,-6.2]]],
  pgnBogor_east2:[-5054.9,45293.8,1.5313,30.2,12.5,5,[[-15.0,-5.6,15.1,-6.2,15.0,6.2,-15.1,6.2]]],
  pgnBogor_east3:[-5042.1,45295.4,1.551,30.0,11.3,5,[[-15.0,-5.6,15.0,-5.6,14.7,5.6,-14.8,5.6]]],
  pgnBogor_shed:[-5081.9,45305.9,1.5502,29.1,11.3,5,[[-14.6,-5.6,14.3,-5.6,14.6,5.6,-14.3,5.6]]],
  pgnBogor_west:[-5136.2,45251.1,-1.5708,25.3,10.1,5,[[12.7,-5.0,12.7,5.0,-12.7,4.5,-12.7,-5.0]]],
  pgnBogor_hall:[-5094.5,45333.0,-0.0315,37.4,24.2,5,[[-18.7,-12.1,18.7,-12.1,18.3,12.1,-18.6,11.5]]],
  pgnBogor_pos:[-5110.0,45253.4,-0.4813,12.7,12.4,5,[[6.0,5.9,-5.9,6.2,-6.4,-6.2,6.4,-6.2]]],
  pgnBogor_low:[-5058.8,45316.5,0.0,26.1,11.2,5,[[-13.1,5.6,-13.1,-5.6,13.1,-5.6,13.1,5.6]]],
  pgnBogor_low2:[-5060.5,45328.6,0.0,22.6,11.8,5,[[-11.3,5.9,-11.3,-5.9,11.3,-5.9,11.3,5.9]]],
  pgnJakarta:[1056.4,2529.2,0.8619,52.4,18.1,5,[[-26.2,8.3,-26.2,-8.9,25.8,-9.0,26.2,8.7]]],
  oilCentre:[-1303.6,1145.7,-1.5557,78.4,19.0,30,[[-39.2,9.5,-38.9,-8.9,38.9,-9.5,39.2,9.5]]],
  wismaNusantara:[-1257.3,1408.1,0.0123,63.9,27.1,118,[[-31.9,-13.6,16.2,-13.6,16.1,-8.3,31.5,-8.1,31.9,7.9,17.1,8.3,17.0,13.6,-31.7,13.6]]],
  pertaPerwira:[-331.2,-929.9,0.4825,61.3,28.8,81,[[30.7,14.4,-30.3,14.4,-30.7,-14.4,30.3,-14.4]]],
  pertaPerwira_podium:[-319.2,-906.2,0.5695,151.7,99.2,15,[[-75.8,-18.3,-73.4,-49.6,-20.1,-44.8,-19.8,-49.6,37.0,-44.7,36.4,-39.5,50.4,-38.2,50.2,-33.5,59.4,-32.5,59.5,-30.3,75.8,-18.5,75.5,3.0,54.6,9.2,54.3,11.9,19.2,8.3,17.4,30.9,-23.4,49.6,-40.8,37.1,-39.7,16.7,-22.3,8.3,-20.7,10.1,-17.4,-13.7]]],
  pertaPerwira_hex:[-323.3,-870.1,0.9963,38.2,34.0,30,[[-10.2,-16.8,8.6,-17.0,19.1,0.2,9.6,17.0,-10.1,17.0,-19.1,0.9]]],
  pertaPerwira_west:[-483.3,-909.5,0.4708,115.9,51.2,14,[[-52.2,-25.4,57.8,-25.6,58.0,-1.0,2.3,-1.6,2.8,5.3,57.9,5.6,57.9,17.4,1.9,16.1,2.4,25.6,-37.9,24.9,-37.0,16.8,-24.6,17.1,-24.3,14.0,-16.1,14.9,-16.6,17.2,-13.4,17.5,-13.4,5.6,-32.5,5.2,-34.4,12.8,-58.0,8.1]]],
  pertaPerwira_pos:[-394.6,-968.3,0.4608,22.9,20.1,5,[[-8.0,-5.5,-7.8,-10.0,2.1,-9.8,2.1,-5.8,11.4,-5.8,11.4,10.0,-11.1,10.0,-11.4,-5.3]]],
  pertaPerwira_low:[-388.5,-840.1,0.0457,32.1,13.0,5,[[-16.1,-6.5,16.0,-6.2,16.1,6.2,-16.1,6.5]]],
  pertaKramat:[1167.0,602.3,0.3923,31.1,28.8,37,[[-15.6,-14.4,15.3,-14.4,15.6,14.4,-15.1,13.9]]],
  wismaTugu:[-426.3,3702.8,0.0539,66.7,28.5,30,[[-33.3,14.2,-33.3,3.6,-29.8,3.8,-30.0,-3.3,-32.4,-2.8,-32.4,-14.0,-25.2,-14.3,-24.8,-10.7,22.2,-11.1,22.3,-14.0,29.5,-14.3,29.2,2.3,33.3,2.5,33.3,13.7]]],
  wismaTugu_south:[-422.3,3756.9,0.0578,55.9,51.4,27,[[-28.0,-25.7,27.9,-25.4,28.0,25.4,-28.0,25.7]]],
  wismaTugu_link:[-437.7,3724.9,-1.4904,14.8,12.5,4,[[-7.2,6.3,-7.4,-6.3,7.4,-6.3,7.0,6.2]]],
  patraJasa:[-1302.4,5766.3,0.5497,56.4,55.7,88,[[-28.1,-20.3,-12.6,-27.4,-7.0,-14.9,20.4,-27.9,28.2,-12.1,14.6,-5.8,27.6,20.8,12.1,27.9,6.0,15.1,-20.6,27.9,-28.2,12.9,-14.6,6.7]]],
  stanchart:[-1813.6,4054.8,-1.2505,53.0,36.2,110,[[-26.5,18.1,-25.7,-17.9,26.5,-18.1,26.3,18.1]]],
  stanchart_podium:[-1841.1,4063.7,0.3145,94.3,52.8,22,[[-47.1,-23.5,10.8,-23.2,10.6,-26.4,46.6,-25.8,47.1,26.4,10.9,26.4,10.7,23.2,-46.7,23.1]]],
  elnusa:[-2834.1,12015.1,-0.4023,67.6,35.3,59,[[-33.3,17.6,-33.8,-7.8,-32.1,-13.0,-28.8,-15.7,-24.4,-17.5,33.8,-17.3,32.9,8.0,27.7,15.4,22.8,17.5]]],
  sopoDel:[-1278.4,5471.0,0.0,130.0,117.3,30,[[59.7,52.2,55.5,55.7,56.7,57.5,33.0,58.7,31.2,55.7,-64.4,58.7,-65.0,32.1,-4.5,30.9,-3.9,43.9,1.5,43.9,1.5,45.1,25.2,44.5,21.7,38.0,17.5,40.4,-6.8,-3.2,-11.0,-1.5,-20.5,-18.6,-16.3,-20.9,-25.2,-36.3,15.7,-58.7,65.0,30.4,62.6,31.5,64.4,36.8,59.7,43.9]]],
  pertaShipping:[6381.3,-6555.6,0.0126,46.9,21.2,5,[[-23.2,-10.0,23.1,-10.6,23.5,10.6,-23.5,10.6]]],
  univPertamina:[-5011.8,5189.3,1.563,77.1,36.4,33,[[38.5,-18.2,38.1,-0.4,18.0,-0.2,18.2,18.2,-12.5,17.8,-12.6,0.0,-38.5,-0.4,-38.1,-18.2]]],
  univPertamina_mid:[-5061.0,5208.7,-0.0419,42.2,20.1,5,[[-21.1,10.0,-20.7,-10.0,20.9,-9.4,21.1,10.0]]],
  univPertamina_learn:[-5046.4,5281.4,0.0213,101.9,43.2,33,[[-50.5,-21.6,4.7,-19.8,4.7,-21.6,22.5,-21.2,21.9,-18.3,50.9,-17.6,49.9,3.0,37.4,2.7,37.2,15.7,-13.3,14.0,-14.0,18.1,-17.5,18.0,-17.6,21.6,-49.0,20.3,-48.6,-1.5,-50.9,-1.5]]],
  univPertamina_hall:[-5045.4,5349.0,1.5073,56.3,39.8,19,[[28.0,-19.9,28.1,19.9,-28.0,19.9,-28.1,-19.9]]],
  pertaPtc:[-1727.2,-498.4,-0.4511,27.2,24.3,15,[[-13.5,-12.1,13.6,-12.1,13.5,12.1,-13.6,12.1]]],
  pertaPtc_north:[-1725.7,-533.7,-0.5003,46.6,23.5,15,[[-22.8,11.5,-23.3,-10.4,23.3,-11.8,23.3,11.8]]],
  pertaKontinental:[930.0,166.5,0.3533,66.4,31.7,19,[[-32.3,-15.9,33.2,-14.9,33.2,15.9,-33.2,15.9]]],
  rspp:[-4614.2,6512.3,0.0682,209.9,148.8,22,[[52.2,-66.1,52.2,-74.4,102.7,-73.9,102.6,-54.4,105.0,-54.3,105.0,-28.3,71.0,-28.2,70.9,-25.9,38.8,-26.3,38.6,-41.6,-3.0,-41.5,-3.1,-32.1,1.7,-32.4,2.0,-11.1,-5.1,-11.0,-5.1,23.9,-29.5,24.0,-29.8,10.4,-35.1,10.0,-35.0,-8.9,-82.6,-9.2,-82.3,3.3,-74.5,3.2,-74.5,12.1,-56.7,12.1,-57.1,36.3,-49.4,36.2,-49.5,46.9,-56.0,46.4,-56.4,51.1,-76.6,50.9,-76.7,53.3,-44.6,53.1,-44.3,74.4,-105.0,74.4,-104.7,53.7,-95.8,53.7,-96.0,-39.6,-60.2,-40.1,-60.3,-74.4,-0.2,-73.8,-0.2,-66.2]]],
  rspjaya:[4507.7,-889.5,-0.2974,67.0,45.9,11,[[-33.5,-19.4,-20.5,-19.7,-20.8,-22.6,6.4,-23.0,6.2,-17.4,32.9,-17.5,33.5,23.0,13.6,22.9,13.7,21.0,-28.6,22.9,-28.4,9.3,-33.5,9.0]]],
  tuguRaden:[692.9,1195.4,-0.9307,30.0,23.7,5,[[-14.5,-11.6,15.0,-11.8,15.0,11.8,-15.0,11.7]]],
  pertaDana:[-168.8,95.0,0.5242,60.1,16.6,5,[[-25.7,8.3,-30.1,-3.1,-16.7,-8.3,-15.4,-4.8,-8.8,-7.8,30.1,-0.3,28.5,8.3,-8.8,1.7]]],
  pertaRiset:[8010.0,518.3,-0.8624,52.0,28.1,5,[[-26.0,-14.1,26.0,-14.1,26.0,14.1,-26.0,14.1]]],
  pertaRiset_b:[7973.1,556.6,-0.8562,51.0,33.6,5,[[-25.2,-16.8,25.5,-16.8,25.2,16.8,-25.5,16.8]]],
  pertaRiset_c:[8007.7,592.7,-0.8542,38.9,29.5,5,[[19.4,14.3,-3.6,14.7,-4.0,9.7,-13.6,10.0,-13.6,-2.6,-19.5,-3.0,-19.4,-14.7,9.5,-14.7,9.8,-3.4,19.5,-3.7]]],
  pertaRiset_d:[8043.4,568.0,-0.8641,35.9,14.3,5,[[-17.7,-6.7,17.9,-6.7,17.7,7.1,-17.9,7.1]]],
  pertaRiset_e:[8071.9,549.3,-0.8619,34.4,17.2,5,[[-17.2,-8.6,16.8,-8.4,17.2,8.4,-17.2,8.6]]],
  pertaRiset_f:[8069.8,573.9,0.6939,18.5,18.0,5,[[8.8,-9.0,9.2,9.0,-9.2,9.0,-9.2,-8.7]]],
  pdsi:[2578.3,2639.9,0.3546,37.4,17.5,8,[[-18.7,-8.8,18.7,-8.8,18.5,8.8,-18.6,8.2]]],
  parama:[-833.0,609.2,1.5277,65.4,43.3,44,[[-32.7,-21.7,8.6,-21.7,10.0,-17.6,12.9,-17.7,14.9,-13.0,18.4,-14.3,32.7,16.5,24.1,21.7,-20.4,15.8,-21.2,11.7,-31.1,2.0]]],
  rspjaya_north:[4489.4,-934.5,-0.2691,89.6,21.5,5,[[-33.5,-10.7,-33.5,0.3,44.8,0.7,44.5,10.6,-44.8,10.7,-44.6,-10.7]]],
  rspjaya_east:[4556.5,-923.8,1.2856,48.6,26.2,11,[[24.3,-13.1,23.9,4.3,2.8,3.7,3.0,12.9,-6.1,13.1,-5.8,3.7,-24.3,3.6,-24.3,-13.1]]],
  rspjaya_south:[4509.9,-844.5,-0.2681,28.9,16.0,5,[[-13.9,-8.0,14.4,-7.9,14.5,8.0,-14.5,8.0]]],
  patraJasa_podium:[-1305.9,5765.5,-0.5662,133.0,63.6,11,[[-66.1,-17.4,-12.6,-18.5,-12.6,-31.8,5.0,-31.8,4.6,-19.0,66.1,-19.7,66.5,31.8,-66.5,31.8]]],
  patraJasa_back:[-1292.2,5731.2,-0.5718,97.6,25.9,8,[[-48.8,-11.9,-27.6,-13.0,-27.8,-10.0,48.6,-13.0,48.8,11.5,11.7,13.0,11.8,4.4,-5.8,4.5,-5.7,12.2,-34.0,12.2,-34.0,2.4,-48.6,2.7]]],
  dppuCgk_t0:[-22144.5,-4721.9,0.2466,35.4,35.2,5,[[-17.7,-3.6,-14.8,-10.2,-9.9,-15.0,-3.2,-17.6,3.5,-17.1,10.2,-14.8,15.1,-10.0,17.7,-3.2,17.7,4.1,15.0,10.1,10.1,14.9,3.3,17.5,-3.5,17.6,-10.1,14.7,-15.0,9.8,-17.7,3.7]]],
  dppuCgk_t1:[-22200.8,-4699.6,-0.1663,35.4,35.2,5,[[-17.7,3.9,-17.7,-3.3,-15.2,-9.7,-10.0,-14.8,-3.9,-17.6,3.4,-17.6,9.8,-15.1,14.9,-10.0,17.7,-3.9,17.7,3.3,15.2,9.7,10.0,14.8,3.9,17.6,-3.4,17.6,-9.8,15.1,-14.8,10.6]]],
  dppuCgk_t2:[-22162.2,-4766.2,-0.164,35.4,35.2,5,[[-17.1,3.7,-17.7,-3.3,-15.2,-9.7,-10.0,-14.8,-3.8,-17.6,3.4,-17.6,9.8,-15.1,14.9,-9.9,17.7,-3.8,17.7,3.3,15.1,9.7,10.5,14.7,3.8,17.6,-3.4,17.6,-9.8,15.1,-14.9,9.9]]],
  dppuCgk_t3:[-22218.1,-4744.1,0.6644,35.2,35.1,5,[[-14.2,-10.3,-9.3,-15.5,-2.4,-17.6,4.3,-17.5,10.7,-14.1,15.5,-9.6,17.6,-2.7,17.6,4.1,14.6,10.8,9.7,15.1,3.2,17.6,-3.5,17.5,-10.2,14.5,-14.6,9.6,-17.6,2.8,-17.6,-4.0]]],
  dppuCgk_t4:[-22099.3,-4739.7,-0.164,35.4,35.2,5,[[-17.7,3.8,-17.7,-3.3,-15.1,-9.7,-10.5,-14.7,-3.8,-17.6,3.4,-17.6,9.8,-15.1,14.9,-9.9,17.1,-3.7,17.7,3.3,15.2,9.7,10.0,14.8,3.8,17.6,-3.4,17.6,-9.8,15.1,-14.9,9.9]]],
  dppuCgk_t5:[-22115.8,-4651.1,-0.9064,33.5,33.0,5,[[-9.9,13.9,-14.3,9.0,-16.7,2.5,-16.2,-3.8,-13.6,-10.1,-8.6,-14.5,-2.6,-16.5,4.2,-16.5,10.4,-13.9,14.8,-9.0,16.7,-2.9,16.7,3.8,14.1,10.1,9.1,14.5,3.0,16.5,-3.7,16.5]]],
  dppuCgk_t6:[-22171.4,-4629.1,0.2645,33.5,33.3,5,[[-16.2,-3.8,-13.9,-9.9,-9.0,-14.6,-2.9,-16.7,3.9,-16.7,9.9,-13.8,14.7,-8.8,16.7,-2.8,16.8,3.9,13.9,9.9,9.1,14.1,2.9,16.7,-3.9,16.7,-9.9,13.8,-14.1,9.0,-16.8,2.8]]],
  dppuCgk_t7:[-22117.7,-4783.9,0.6075,35.2,35.1,5,[[-15.4,-9.6,-10.4,-14.7,-4.1,-17.5,3.2,-17.5,9.5,-15.3,14.7,-10.2,17.6,-3.9,17.6,3.3,15.4,9.6,10.4,14.7,4.1,17.5,-3.2,17.5,-9.5,15.3,-14.7,10.2,-17.6,3.9,-17.6,-3.3]]],
  dppuCgk_t8:[-22071.1,-4668.9,0.6577,33.5,33.4,5,[[-14.2,-9.8,-9.3,-14.2,-2.9,-16.7,3.5,-16.3,9.8,-13.7,14.2,-8.7,16.8,-2.3,16.3,4.1,14.1,9.8,8.9,14.7,2.8,16.7,-3.9,16.7,-9.8,13.7,-14.6,9.2,-16.7,3.1,-16.8,-3.6]]],
  dppuCgk_t9:[-22228.4,-4605.5,-0.1663,37.3,37.0,5,[[-18.6,3.7,-18.6,-3.4,-16.2,-10.4,-11.0,-15.5,-4.3,-18.4,3.5,-18.5,10.5,-16.1,15.7,-10.4,18.6,-3.7,18.6,3.4,16.2,10.4,10.4,15.6,3.7,18.5,-3.5,18.5,-10.5,16.1,-15.6,11.0]]],
  dppuCgk_w0:[-22149.2,-4918.6,1.4045,18.7,18.3,5,[[-8.2,4.7,-9.4,1.3,-8.8,-2.4,-4.4,-8.6,2.6,-9.2,8.2,-4.7,9.4,2.3,5.0,8.5,-2.6,9.2]]],
  dppuCgk_w1:[-22156.1,-4948.1,-0.099,14.0,13.6,5,[[-6.7,-2.9,-2.9,-6.8,3.0,-6.8,7.0,-3.1,7.0,2.9,3.2,6.8,-2.8,6.8,-6.7,3.1]]],
  dppuCgk_b0:[-22206.8,-4799.8,-1.2033,21.6,17.8,5,[[-10.7,8.9,-10.8,-8.9,10.7,-8.9,10.8,8.9]]],
  dppuCgk_b1:[-22222.8,-4793.6,-1.2033,21.5,16.5,5,[[-10.8,8.3,-10.7,-8.3,10.8,-8.3,10.7,8.3]]],
  dppuCgk_b2:[-22238.2,-4787.7,-1.2033,21.5,16.5,5,[[-10.8,8.3,-10.7,-8.3,10.8,-8.3,10.7,8.3]]],
  dppuCgk_b3:[-22256.0,-4780.9,0.3629,21.7,21.5,5,[[-10.8,-10.7,10.7,-10.7,10.8,10.7,-10.7,10.7]]],
  dppuCgk_b4:[-22273.8,-4705.2,0.3311,33.0,17.3,5,[[-16.4,-8.1,16.5,-8.7,16.2,8.7,-16.5,8.7]]],
  dppuCgk_b5:[-22247.4,-4652.1,0.3524,17.2,15.1,5,[[-8.6,-7.6,8.5,-7.6,8.6,7.6,-8.5,7.6]]],
  dppuCgk_b6:[-22168.5,-4857.3,0.3818,30.6,15.7,5,[[-14.8,-7.8,15.3,-7.8,14.8,7.8,-15.3,7.8]]],
  dppuCgk_b7:[-22129.9,-4873.2,0.394,27.7,23.0,5,[[-13.9,-11.5,13.8,-11.5,13.9,11.5,-13.8,11.5]]],
  dppuCgk_b8:[-22273.3,-4803.9,0.3524,17.4,9.5,5,[[-8.7,-4.8,8.4,-4.8,8.7,4.8,-8.4,4.8]]],
  dppuCgk_b9:[-22288.0,-4645.3,-1.2143,15.9,10.1,5,[[-7.9,5.1,-7.9,-5.1,7.7,-4.9,7.9,4.6]]],
  dppuCgk_b10:[-22268.8,-4829.3,-1.1815,17.6,13.3,5,[[-8.8,6.7,-8.4,-6.7,8.8,-6.7,8.4,6.7]]],
  dppuCgk_b11:[-22286.6,-4841.6,-1.2943,15.5,13.0,5,[[-7.7,6.5,-7.7,-6.5,7.6,-6.5,7.7,5.9]]],
  dppuCgk:[-22154.7,-4821.1,0.3829,34.9,22.2,5,[[-17.5,-11.1,17.5,-10.4,17.1,11.1,-17.5,11.1]]],
  dppuHalim:[6006.2,8957.7,1.3744,49.0,13.9,5,[[24.2,-6.9,24.5,6.9,-24.2,6.9,-24.5,-6.9]]],
  dppuHalim_t0:[6080.1,8943.8,0.3196,18.8,18.7,5,[[1.9,9.3,-5.8,8.0,-9.4,1.9,-8.1,-5.8,-1.9,-9.3,5.2,-8.2,9.4,-1.9,8.3,5.2]]],
  dppuHalim_t1:[6108.1,8950.3,-0.4665,19.6,19.5,5,[[8.2,5.8,1.6,9.8,-5.8,8.2,-8.5,5.6,-9.8,1.7,-8.2,-5.7,-5.6,-8.4,-1.6,-9.7,5.8,-8.2,8.5,-5.6,9.8,-1.6]]],
  dppuHalim_t2:[6103.1,8978.7,0.4608,20.2,20.1,5,[[1.9,10.0,-2.1,10.0,-5.3,8.4,-8.7,6.1,-10.1,2.1,-9.0,-5.3,-2.7,-10.0,5.3,-8.7,10.1,-2.4,8.8,5.5]]],
  dppuHalim_t3:[6130.9,8985.1,-0.8925,21.0,21.0,5,[[10.5,2.0,6.6,8.7,-1.6,10.5,-6.0,9.3,-8.8,6.2,-10.5,2.6,-10.5,-2.0,-9.2,-5.5,-6.1,-8.4,-2.1,-10.5,1.6,-10.5,6.0,-9.3,8.8,-6.2,10.5,-2.6]]],
  dppuHalim_b0:[5973.0,8893.7,-0.2115,22.8,9.7,5,[[-11.1,-4.9,11.4,-4.9,11.1,4.9,-11.4,4.9]]],
  dppuHalim_b1:[5938.8,8885.2,-0.2172,21.9,11.4,5,[[-10.9,-5.7,10.9,-5.7,10.9,5.1,-10.8,5.7]]],
  dppuHalim_b2:[5934.0,8991.0,-0.1818,16.3,11.4,5,[[-8.1,-5.7,8.1,-5.7,7.8,5.7,-7.9,5.6]]],
  dppuHalim_b3:[5918.4,8988.0,-0.2556,12.3,11.7,5,[[-5.5,-5.9,6.1,-5.9,6.1,5.7,-6.1,5.9]]],
  dppuHalim_b4:[6055.5,8997.5,-0.2202,37.1,10.9,5,[[-18.4,-5.0,18.6,-5.4,18.6,5.4,-18.6,5.3]]],
  plumpang:[7087.7,-4791.5,-0.2467,128.0,85.1,5,[[-63.8,-42.0,64.0,-42.6,64.0,42.6,-64.0,42.6]]],
  plumpang_t0:[6904.2,-5176.0,-1.5708,47.8,47.5,5,[[10.3,-23.7,23.9,-10.1,23.9,10.1,10.3,23.7,-9.7,23.7,-23.9,10.1,-23.9,-10.1,-9.7,-23.7]]],
  plumpang_t1:[6998.0,-5153.0,-1.5708,47.8,47.5,5,[[9.7,-23.7,23.9,-9.5,23.9,10.1,9.7,23.7,-9.7,23.7,-23.9,10.1,-23.9,-9.5,-9.7,-23.7]]],
  plumpang_t2:[7076.7,-5133.5,0.0,48.1,47.8,5,[[24.0,9.7,10.4,23.9,-9.8,23.9,-24.0,9.7,-24.0,-9.7,-9.8,-23.9,10.4,-23.9,24.0,-9.7]]],
  plumpang_t3:[7153.8,-5115.2,0.0,48.1,47.8,5,[[24.0,10.3,9.8,23.9,-9.8,23.9,-24.0,10.3,-24.0,-9.7,-9.8,-23.9,9.8,-23.9,24.0,-9.7]]],
  plumpang_t4:[7218.6,-5098.7,-1.1166,47.8,46.8,5,[[19.5,-13.8,23.9,6.8,10.5,23.4,-11.1,23.4,-23.9,6.6,-19.0,-14.2,-0.1,-23.4]]],
  plumpang_t5:[6976.6,-5074.8,0.0,47.5,47.2,5,[[23.7,10.0,10.1,23.6,-9.5,23.6,-23.7,10.0,-23.7,-9.4,-9.5,-23.6,10.1,-23.6,23.7,-9.4]]],
  plumpang_t6:[7058.2,-5058.1,0.0292,48.7,48.3,5,[[23.7,11.0,9.1,24.2,-11.1,24.2,-24.3,9.6,-24.3,-10.4,-9.7,-24.2,10.5,-23.6,24.3,-9.0]]],
  plumpang_t7:[7134.6,-5037.1,0.7819,46.2,46.0,5,[[9.8,23.0,-9.5,23.0,-22.9,9.6,-23.1,-9.6,-9.8,-23.0,9.5,-23.0,22.9,-9.6,23.1,9.6]]],
  plumpang_t8:[7289.2,-5084.6,-0.09,33.3,33.0,5,[[-16.0,4.1,-16.7,-2.9,-14.2,-9.0,-9.9,-13.6,-3.6,-16.5,3.0,-16.5,9.2,-14.1,13.7,-9.8,16.6,-4.1,16.7,3.0,14.8,9.0,9.9,13.6,4.2,16.5,-2.4,16.5,-8.6,14.1,-13.7,9.8]]],
  plumpang_t9:[7270.8,-5006.7,-0.4609,32.1,31.9,5,[[-13.7,9.1,-16.1,3.0,-16.0,-3.6,-13.6,-9.4,-9.1,-13.6,-3.0,-16.0,3.7,-16.0,9.5,-13.6,13.7,-9.1,16.1,-3.0,15.8,3.0,13.3,8.8,9.1,13.6,3.0,16.0,-3.7,16.0,-9.5,13.6]]],
  plumpang_t10:[6630.0,-5231.4,1.1194,38.6,37.8,5,[[0.3,18.9,-15.7,11.5,-19.3,-5.3,-8.9,-18.9,8.8,-18.9,19.3,-5.5,15.7,11.4]]],
  plumpang_t11:[6683.4,-5218.4,-1.1194,38.6,37.8,5,[[15.7,-11.4,19.3,5.5,8.8,18.9,-8.9,18.9,-19.3,5.3,-15.7,-11.5,0.3,-18.9]]],
  plumpang_t12:[6736.5,-5201.7,1.1044,38.0,37.1,5,[[0.7,18.6,-14.7,11.7,-19.0,-4.8,-8.8,-18.6,8.4,-18.6,19.0,-5.3,15.9,10.9]]],
  plumpang_t13:[6786.7,-5188.1,0.687,39.6,38.7,5,[[8.6,19.4,-9.1,19.4,-19.8,5.3,-15.7,-12.0,0.4,-19.4,16.3,-11.6,19.8,5.7]]],
  plumpang_t14:[6838.3,-5174.5,1.1044,38.0,37.6,5,[[0.9,18.8,-14.7,11.4,-19.0,-5.0,-8.8,-18.8,8.4,-18.8,19.0,-5.6,16.2,11.1]]],
  plumpang_t15:[6613.4,-5175.2,0.2434,37.7,36.6,5,[[14.7,11.7,-0.4,18.3,-15.6,10.9,-18.9,-5.7,-8.4,-18.3,8.7,-18.3,18.9,-4.9]]],
  plumpang_t16:[6668.2,-5161.6,1.1044,38.0,37.1,5,[[0.7,18.6,-14.7,11.7,-19.0,-4.8,-8.8,-18.6,8.4,-18.6,19.0,-5.3,15.9,10.9]]],
  plumpang_t17:[6720.2,-5146.5,-1.5708,37.1,36.8,5,[[8.0,-18.4,18.6,-5.3,15.0,11.3,-0.3,18.4,-15.0,11.3,-18.6,-5.3,-8.5,-18.4]]],
  plumpang_t18:[6775.1,-5130.9,1.1044,38.0,37.1,5,[[0.7,18.6,-14.7,11.7,-19.0,-4.8,-8.8,-18.6,8.4,-18.6,19.0,-5.3,15.9,10.9]]],
  plumpang_t19:[6823.6,-5119.2,-1.1044,38.0,37.9,5,[[16.2,-11.0,19.0,5.7,8.4,19.0,-8.8,19.0,-19.0,5.2,-15.2,-11.5,0.4,-19.0]]],
  plumpang_t20:[6873.0,-5105.8,0.5486,36.4,32.0,5,[[8.7,16.0,-9.4,16.0,-18.2,-0.4,-8.7,-16.0,9.9,-15.7,18.2,0.4]]],
  plumpang_t21:[6574.4,-5243.2,-0.5437,32.1,28.1,5,[[16.1,-0.4,8.1,14.0,-7.8,14.0,-16.1,0.4,-8.6,-13.7,7.8,-14.0]]],
  plumpang_t22:[6561.0,-5187.2,-1.5708,32.4,28.5,5,[[8.5,-14.2,16.2,0.6,8.5,14.2,-8.5,14.2,-16.2,0.6,-8.5,-14.2]]],
  lube:[7756.7,-7872.0,0.0227,92.7,43.2,5,[[11.5,21.6,-46.2,21.5,-46.4,-21.6,31.4,-21.6,31.5,1.4,46.4,1.2,46.0,15.3,11.6,15.1]]],
  lube_b0:[7780.0,-7919.4,0.0174,33.8,24.8,5,[[-16.5,-12.4,16.8,-12.4,16.9,12.4,-16.9,12.4]]],
  lube_b1:[7743.4,-7938.8,-1.5708,87.9,23.2,5,[[-43.9,11.6,-43.9,-11.6,43.9,-11.6,43.9,11.6]]],
  lube_b2:[7848.4,-7890.2,0.0093,63.5,18.3,5,[[-31.6,-9.1,31.3,-9.1,31.8,9.1,-31.8,9.1]]],
  lube_b3:[7842.1,-7916.4,0.0163,36.2,18.9,5,[[-18.1,-9.4,18.1,-9.4,17.8,9.4,-17.8,9.4]]],
  lube_b4:[7871.9,-7849.2,1.542,41.3,19.0,5,[[20.1,-9.5,20.6,9.5,-20.6,9.5,-20.6,-8.9]]],
  lube_b5:[7662.0,-7866.9,-0.0216,27.5,20.1,5,[[-13.7,10.0,-13.6,-10.0,13.7,-10.0,13.6,10.0]]],
  lube_b6:[7843.7,-7965.4,0.0,26.7,25.4,5,[[-13.4,-12.7,13.4,-12.7,12.8,12.7,-13.4,12.7]]],
  lube_b7:[7875.8,-7803.2,0.0,31.5,19.5,5,[[-15.7,9.1,-15.7,-2.1,2.7,-2.1,2.7,-9.7,14.0,-9.7,14.0,-2.1,15.7,-2.1,15.7,9.7]]],
  lube_t0:[7765.5,-7832.2,0.7819,13.0,12.6,5,[[-6.5,-2.5,-2.7,-6.3,2.3,-6.3,6.5,-2.9,6.1,2.5,3.2,6.3,-2.7,6.3,-6.0,2.9]]],
  lube_t1:[7746.4,-7832.4,-1.1044,13.0,12.7,5,[[2.7,6.4,-2.5,6.4,-6.5,2.4,-6.5,-2.9,-2.7,-6.4,2.5,-6.4,6.5,-2.4,6.5,2.9]]],
  lube_t2:[7818.5,-7851.0,1.2098,12.3,12.0,5,[[-2.6,-6.0,2.5,-6.0,6.1,-3.0,6.2,2.1,2.6,6.0,-2.5,6.0,-6.1,3.0,-6.2,-2.1]]],
  lube_t3:[7724.7,-7832.4,0.4609,12.2,12.1,5,[[-6.1,2.9,-6.1,-2.4,-3.0,-6.1,2.4,-6.1,6.1,-2.9,6.1,2.4,3.0,6.1,-2.4,6.1]]],
  lube_t4:[7793.6,-7811.2,0.2434,12.5,12.3,5,[[-5.7,2.9,-6.3,-2.1,-2.8,-6.2,2.1,-6.2,6.3,-3.3,6.1,2.1,3.4,5.7,-2.2,6.2]]],
  lube_t5:[7722.3,-7810.0,-0.5617,12.3,12.3,5,[[-3.1,6.1,-6.2,2.5,-6.2,-3.1,-2.4,-6.1,2.6,-5.9,6.2,-2.5,5.8,2.6,2.4,6.1]]],
  lube_t6:[7700.3,-7810.0,0.1987,13.4,13.3,5,[[-6.6,2.9,-6.7,-2.5,-2.9,-6.5,2.6,-6.7,6.7,-2.8,6.7,3.2,3.0,6.7,-3.1,6.6]]],
  lube_t7:[7682.1,-7832.3,0.3565,13.1,13.1,5,[[-6.5,1.9,-6.6,-3.1,-2.1,-6.5,2.9,-6.5,6.6,-2.7,6.4,2.9,2.5,6.5,-3.1,6.3]]],
  lube_t8:[7721.5,-7777.2,-0.1663,17.0,16.9,5,[[8.4,1.8,4.5,7.3,-2.0,8.3,-7.4,4.5,-8.5,-1.9,-4.6,-7.4,1.9,-8.4,7.3,-4.6]]],
  lube_t9:[7678.7,-7810.0,-0.617,13.2,12.3,5,[[-2.6,6.1,-6.3,3.0,-6.6,-2.6,-2.6,-6.1,2.5,-6.1,6.6,-2.5,6.5,2.6,2.5,6.1]]],
  lube_t10:[7693.5,-7777.3,-0.1663,17.0,16.9,5,[[8.5,1.9,7.1,4.5,1.8,8.4,-2.0,7.9,-7.3,4.6,-8.5,-2.4,-4.5,-7.3,2.0,-8.3,7.3,-5.1]]],
  lube_t11:[7660.3,-7831.5,-0.4664,12.5,12.4,5,[[-2.5,6.2,-6.2,2.8,-6.2,-2.5,-2.8,-6.2,2.5,-6.2,6.2,-2.8,6.2,2.5,2.8,6.2]]],
  lube_t12:[7803.9,-7738.7,0.0,16.0,15.3,5,[[7.4,3.5,3.3,7.7,-3.3,7.7,-7.4,3.5,-7.4,-2.9,-3.3,-7.1,3.3,-7.1,7.4,-2.9]]],
  lube_t13:[7719.9,-7743.9,0.924,16.7,16.6,5,[[1.9,8.3,-4.4,7.8,-8.3,2.6,-7.4,-4.0,-2.3,-7.9,4.4,-7.0,8.3,-1.8,8.3,1.2,5.4,7.1]]],
  lube_t14:[7867.5,-7773.7,0.6714,20.8,20.8,5,[[4.9,9.6,-2.6,10.4,-6.5,8.7,-9.1,5.2,-10.4,-2.6,-5.3,-9.1,3.0,-10.0,9.6,-4.8,10.1,3.1,8.4,7.1]]],
  lube_t15:[7691.1,-7743.7,-0.164,18.3,18.1,5,[[-8.0,4.6,-9.1,-2.4,-4.6,-7.9,2.4,-9.1,8.5,-4.7,9.1,2.4,4.7,8.5,-2.4,9.1]]],
  lube_t16:[7643.3,-7931.2,-1.5708,13.6,13.1,5,[[2.7,-6.5,6.8,-3.0,6.8,3.0,2.7,6.5,-3.2,6.5,-6.8,3.0,-6.8,-3.0,-3.2,-6.5]]],
  lube_t17:[7643.3,-7948.3,-1.5708,13.6,13.1,5,[[2.7,-6.5,6.8,-3.0,6.8,3.0,2.7,6.5,-2.7,6.5,-6.8,3.0,-6.8,-3.0,-2.7,-6.5]]],
  pertagasCikarang:[33925.1,14128.7,1.3117,23.3,11.1,5,[[-11.5,-5.5,11.6,-5.5,11.5,5.5,-11.6,5.5]]],
  pertagasCikarang_b0:[33937.1,14141.1,1.3748,13.8,12.1,5,[[6.4,-5.7,6.9,5.7,-6.9,6.1,-6.9,-6.1]]],
  pertagasCikarang_b1:[33931.5,14233.6,1.4192,17.3,15.6,5,[[-8.6,-7.6,8.7,-7.8,8.7,7.8,-8.7,7.5]]],
  pertagasCikarang_b2:[33924.5,14263.3,1.4147,19.3,16.2,5,[[9.5,-8.1,9.6,8.1,-9.5,8.1,-9.6,-8.1]]],
  pertagasCikarang_b3:[33918.0,14292.3,-0.2673,20.8,18.2,5,[[-7.4,-9.1,10.4,-9.1,10.3,8.7,-6.8,9.1,-7.3,2.5,-9.9,2.0,-10.4,-6.4,-7.2,-6.1]]],
  pertagasCikarang_b4:[33959.9,14299.2,-0.2433,19.6,18.3,5,[[-9.4,-9.2,9.7,-8.4,9.8,9.2,-9.8,9.2]]],
  pertagasCikarang_b5:[34007.9,14258.9,-0.2237,29.4,7.3,5,[[-14.7,3.6,-14.5,-3.6,14.7,-3.6,14.5,3.6]]],
  pertagasCikarang_b6:[34006.8,14267.2,-0.2265,34.1,7.3,5,[[-16.8,2.9,-17.1,-3.6,17.1,-3.6,16.9,3.6]]],
  plumpang_t23:[7190,-5026,0,48,48,5,[[24.0,-0.0,17.0,-17.0,0.0,-24.0,-17.0,-17.0,-24.0,-0.0,-17.0,17.0,-0.0,24.0,17.0,17.0]]],
  dppuHalim_c0:[5932,8952,-0.08,35,36,8,[[-17.5,18.0,-17.5,-18.0,17.5,-18.0,17.5,18.0]]],
  dppuHalim_c1:[6031,8971,1.49,56,9,8,[[-28.0,4.5,-28.0,-4.5,28.0,-4.5,28.0,4.5]]],
  pertagasCikarang_b7:[33926,14171,0.95,24,19,8,[[-12.0,9.5,-12.0,-9.5,12.0,-9.5,12.0,9.5]]],
};

// Shared shapes ------------------------------------------------------------
const drum=new THREE.CylinderGeometry(.5,.5,1,24),cone=new THREE.ConeGeometry(.5,1,24);
const navy='#14568f',white='#ffffff',red='#d8232a';
const mid=path=>path.reduce((s,q)=>[s[0]+q.x/path.length,s[1]+q.y/path.length],[0,0]);
const parts=(p,key)=>Object.entries(p.parts).filter(([k])=>k.startsWith(key)).map(([,path])=>path);
// A world point in the axes of a plan.
const local=(p,x,z)=>{const c=Math.cos(p.angle),s=Math.sin(p.angle);return [(x-p.x)*c-(z-p.z)*s,(x-p.x)*s+(z-p.z)*c];};

// Cut the corners of an outline twice, for buildings with rounded ends.
const soft=path=>[1,2].reduce(q=>q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [a.clone().lerp(b,.25),a.clone().lerp(b,.75)];}),path);

// The wall of an outline that looks most towards a world direction, as a frame
// with u along the wall and `out` away from it.
function face(p,path,east,south){
  const c=Math.cos(p.angle),s=Math.sin(p.angle),ax=east*c-south*s,az=east*s+south*c;
  let best;
  walls(path,(a,b,len,x,z,yaw)=>{
    const score=len*Math.max(0,Math.sin(yaw)*ax+Math.cos(yaw)*az)**4;
    if(!best||score>best.score)best={score,x,z,yaw,len};
  });
  const {x,z,yaw,len}=best,cy=Math.cos(yaw),sy=Math.sin(yaw);
  return {len,yaw,put:(u,out)=>[x+cy*u+sy*out,z-sy*u+cy*out]};
}
const on=(k,f)=>k.frame(...f.put(0,0),f.yaw);

// Red, blue and green shapes of the Pertamina group, `size` metres wide.
function mark(k,x,y,z,size,yaw){
  for(const [i,[color,geometry]] of pertaminaMark().entries())k.m.shape(geometry,color,x,y,z,size/2,size/2,.12+i*.03,yaw,false,6);
}
// Logo with letters beside it, centred on u. `sub` adds a red second line.
function brand(k,f,u,y,h,text='PERTAMINA',{out=.55,color=navy,sub='',logo=true}={}){
  // Fill the wall where there is room, and never run past its corners.
  const long=sub&&sub.length>text.length*1.3?sub.length*.4:text.length*.66;
  if(f.len)h=Math.min(h*1.25,f.len*.9/(long+(logo?2.1:0)));
  const wide=long*h,size=logo?h*1.75:0,gap=logo?h*.35:0,left=u-(wide+size+gap)/2;
  if(logo){const [x,z]=f.put(left+size/2,out);mark(k,x,y,z,size,f.yaw);}
  const [x,z]=f.put(left+size+gap+wide/2,out+.1);
  wordmark(k,text,x,sub?y+h*.32:y,z,h,f.yaw,color);
  if(sub)wordmark(k,sub,x,y-h*.62,z,h*.62,f.yaw,red);
}
const pgn=(k,f,u,y,h,more)=>brand(k,f,u,y,h,'PERTAMINA',{sub:'GAS NEGARA',...more});

// Sloping roof on any outline: eaves outside the wall, then up and inwards.
function pitched(k,path,y,color,run,rise,eave=.9){
  const {m}=k,low=grow(path,eave),high=grow(path,-run),n=low.length;
  m.c.setHex(color);
  for(let i=0;i<n;i++){
    const a=low[i],b=low[(i+1)%n],c=high[(i+1)%n],d=high[i],v=m.next;
    m.vertex(a.x,y,a.y);m.vertex(b.x,y,b.y);m.vertex(c.x,y+rise,c.y);m.vertex(d.x,y+rise,d.y);
    m.indices.push(v,v+2,v+1,v,v+3,v+2);
  }
  const top=m.next;
  for(const q of high)m.vertex(q.x,y+rise,q.y);
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(high,[])){
    const [p,q,r]=[high[a],high[b],high[c]],up=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0;
    m.indices.push(top+a,top+(up?b:c),top+(up?c:b));
  }
}
// Porch: slab on posts in front of a wall, lit from below.
function porch(k,f,u,w,d,h=4.6,color=paint.slate,gap=.5){
  const b=on(k,f),l=k.frame(...f.put(0,0),f.yaw,true);
  b(color,u,h,d/2+gap,w,.7,d);
  l(paint.gold,u,h-.45,d/2+gap,w*.9,.12,d*.8);
  for(const s of [-1,1])b(paint.white,u+s*(w/2-.6),h/2,d+gap-.7,.6,h,.6);
  b(0x2b4350,u,h*.42,.22,w*.7,h*.8,.3);
}
// Water tank or fuel tank with a low cone, a rim and a stair around the wall.
function tank(k,x,z,d,h,color=0xf0efea,roof=0xe2e2dc){
  k.shape(drum,color,x,h/2,z,d,h,d);
  k.shape(drum,0xc7cac8,x,h-.25,z,d+.5,.4,d+.5);
  k.shape(cone,roof,x,h+d*.035,z,d,d*.07,d);
  if(!k.detail)return;
  k.shape(drum,0xb9b4a6,x,.25,z,d+3,.5,d+3);
  for(let i=0;i<12;i++){
    const a=.6+i*.13,r=d/2+.55;
    k.m.frame(x+Math.cos(a)*r,z+Math.sin(a)*r,Math.PI/2-a)(0x9aa3a6,0,.8+i*(h-1)/11,0,d*.075,.25,1);
  }
}
// Fuel lorry in the red and white of Patra Niaga.
function lorry(k,x,z,yaw){
  const b=k.frame(x,z,yaw);
  b(0x2d3236,0,.75,0,9.6,.5,2.2);
  b(0xc9252b,4.1,2,0,2,2.2,2.4);
  b(0xf2f1ec,-1,2.2,0,7.4,2,2.4);
  b(0xc9252b,-1,2.2,0,7.45,.5,2.45);
  if(k.detail){b(0x2b4350,4.65,2.4,0,1,.9,2.45);for(const u of [-3.6,-2.4,3.6])for(const s of [-1,1])b(0x1d2022,u,.5,s*1,1,1,.4);}
}
const trees=(k,p,points,h=8)=>points.forEach(([x,z],i)=>k.tree(...local(p,x,z),h+Math.sin(i*2.3)*1.4));

// One office block with a plain crown for the letters, plant and porch.
function block(k,p,path,h,{y0=0,lobby=0,crown=0,crownColor,roofTop=true,...look}={}){
  const base=y0+lobby;
  if(lobby)mass(k,grow(path,-.6),y0,base,{style:'curtain',glass:paint.darkGlass,trim:0x9aa5aa,parapet:0,floor:lobby});
  mass(k,path,base,h-crown,{...look,parapet:crown?0:look.parapet??1});
  if(crown)mass(k,grow(path,.35),h-crown,h,{style:'plain',wall:crownColor??look.wall??paint.white,roof:look.roof,parapet:0});
  if(roofTop){const [x,z]=mid(path);plant(k,x,z,h-.2,9,6);}
}

// PGN ----------------------------------------------------------------------
function manhattan(k,p){
  const ring=soft(grow(p.path,1));
  // Rounded glass tower whose white edge folds over the roof and down one side.
  mass(k,ring,0,9,{style:'curtain',glass:paint.darkGlass,trim:0xb8c2c6,parapet:0,floor:4.5,bay:5});
  mass(k,grow(ring,.6),9,109,{style:'curtain',glass:0x3a6176,trim:0x7e97a2,floor:4.2,bay:3,parapet:0});
  mass(k,grow(ring,1.1),109,117,{style:'plain',wall:0xf0f0ea,roof:0xc3beb0,parapet:0});
  k.box(0x9aa2a5,1,118.8,-2,16,3.6,14);
  const south=face(p,ring,-.1,1),north=face(p,ring,0,-1),b=on(k,south);
  for(const s of [-1,1])b(0xf0f0ea,s*(south.len/2-.8),59,1.1,2.4,101,.8);
  for(let i=0;k.detail&&i<22;i++)b(0xdfe4e4,0,13+i*4.4,.95,south.len-4,.35,.6);
  for(const f of [south,north])pgn(k,{...f,len:26},0,113.4,2.2,{out:1.5});
  // Low entrance wing on the south side.
  const [x,z]=local(p,-2718,12134.5);
  k.box(paint.white,x,6.4,z,19,1,17);k.light(paint.gold,x,5.8,z,17,.15,15);
  for(const a of [-1,1])for(const c of [-1,1])k.box(0xe2e2dc,x+a*8.6,3,z+c*7.6,.8,6,.8);
  k.box(0x35505e,x,2.7,z-3,14,5.4,7);
  wordmark(k,'THE MANHATTAN SQUARE',x,6.5,z+8.8,.8,0,navy);
}
function bekasi(k,p){
  // A row of three-storey shophouses. Blok A10 is the office.
  mass(k,p.path,0,14.5,{style:'plain',wall:0xe3e0d6,roof:0xb7b1a3,parapet:.8});
  const c=Math.cos(p.angle),s=Math.sin(p.angle),fronts=[];
  walls(p.path,(a,b,len,x,z,yaw)=>{if(len>40)fronts.push({x,z,len,yaw,north:-Math.sin(yaw)*s+Math.cos(yaw)*c<0});});
  let unit=0;
  for(const f of fronts.sort((a,b)=>(a.x-b.x)*c)){
    const g=k.frame(f.x,f.z,f.yaw),n=Math.round(f.len/6),w=f.len/n;
    for(let i=0;i<n;i++){
      const j=f.north?n-1-i:i,u=(j+.5-n/2)*w,own=f.north&&unit===7;
      if(f.north)unit++;
      for(let l=0;l<3;l++)g(own?0x2f6f9f:0x45616d,u,3+l*4.4,.12,w-1.4,2.7,.3);
      if(!f.north)continue;
      g(own?0xf6f6f2:[0xc9bfa9,0xa8b6b9,0xd7d2c5][i%3],u,5.3,.6,w-.3,1.5,1.1);
      if(own){
        g(0xf6f6f2,u,14.4,.5,w,3,.7);
        const at={yaw:f.yaw,put:(v,out)=>[f.x+Math.cos(f.yaw)*(u+v)+Math.sin(f.yaw)*out,f.z-Math.sin(f.yaw)*(u+v)+Math.cos(f.yaw)*out]};
        pgn(k,at,0,14.5,.66,{out:.95});
        brand(k,at,0,5.3,.62,'PGN AREA BEKASI',{out:1.25,logo:false});
        g(0x0b67ae,u-w/2+.15,8,.5,.3,14,.9);g(0x0b67ae,u+w/2-.15,8,.5,.3,14,.9);
      }
    }
    if(k.detail)for(let i=0;i<=n;i++)g(0xf0ede4,(i-n/2)*w,7.4,.3,.4,14.8,.8);
  }
  if(k.detail)for(let i=0;i<14;i++)k.box(0x8f999f,-44+i*6.7,15.6,1.5+(i%2),2,1.4,1.6);
}
function bsd(k,p){
  mass(k,p.path,0,11,{style:'band',wall:0xdfe3e2,glass:0x39677d,floor:3.7,roof:0x8e979a,parapet:.6});
  // White screen that bends around the north-west corner above the roof.
  const north=face(p,p.path,0,-1),n=on(k,north);
  walls(grow(p.path,.7),(a,b,len,x,z,yaw)=>{
    const s=Math.sin(p.angle),c=Math.cos(p.angle),east=Math.sin(yaw)*c+Math.cos(yaw)*s,south=-Math.sin(yaw)*s+Math.cos(yaw)*c;
    if(south<.55&&east<.8)k.frame(x,z,yaw)(paint.white,0,11.4,0,len+.5,2.6,.5);
  });
  for(let i=0;i<3;i++)k.box([0x6f7a80,0x808b90,0x6f7a80][i],4,11.9+i*.9,1.5,19-i*2,1,6-i*1.9);
  pgn(k,north,2,11.6,1.15,{out:1.3});
  const west=face(p,p.path,-1,0);
  porch(k,north,3,9,4.5);
  brand(k,west,0,11.6,.8,'PGN',{out:1.4});
  n(paint.paving,2,.18,3.6,24,.3,6.4);
  flags(k,...north.put(-7,5.6),3,10,north.yaw);
}
function bogor(k,p){
  // Old gas works office: long tiled halls around a courtyard on Jalan MA Salmun.
  const house=(path,h,color,run,rise,wall=0xf1ece0)=>{
    mass(k,path,0,h,{style:'punched',wall,trim:0xd9d2c0,floor:4,bay:3.4,parapet:0});
    pitched(k,path,h,color,run,rise);
  };
  house(p.path,6.4,0xb5553a,5.6,4.6);
  for(const [key,h,color,run,rise] of [['east',4.6,0xb0533a,5,3.4],['west',4.4,0xb0533a,4.4,3],['hall',7,0xc8cbc9,9,2.6],['shed',4,0x8d9496,4.6,1.6],['low',3.8,0xdfe1de,4.6,1.4]])
    parts(p,'pgnBogor_'+key).forEach((path,i)=>house(path,h,color,run-(key==='low'&&i?.4:0),rise,key==='hall'?0xdcdcd4:undefined));
  const [guard]=parts(p,'pgnBogor_pos');
  mass(k,guard,0,4,{style:'curtain',glass:0x3f7391,trim:0xe9e9e2,parapet:0});
  const [gx,gz]=mid(guard);k.box(0xf5f4ee,gx,4.6,gz,14,.7,13.4);
  const f=face(p,p.path,0,-1),b=on(k,f);
  // White gable screen with the name, as street offices of the old company had.
  b(0xf6f2e8,0,4.6,.6,9,9.2,.7);b(0xf6f2e8,0,9.6,.6,6,1.4,.7);b(0x5a3c2d,0,2,1,3,4,.3);
  pgn(k,f,0,7.9,.72,{out:1.1});
  brand(k,f,0,5.6,.55,'PGN AREA BOGOR',{out:1.1,logo:false});
  const [lx,lz]=local(p,-5104,45304);
  k.box(0x6f934f,lx,.2,lz,23,.3,17);
  flags(k,...local(p,-5104,45292.5),3,10,f.yaw);
  trees(k,p,[[-5123,45252],[-5122,45266],[-5063,45276],[-5061,45268],[-5104,45312],[-5098,45312]],9);
}
function jakarta(k,p){
  // Two joined blocks, the south-western one with a bright metal roof.
  const [a]=[p.path],xs=a.map(q=>q.x),z=a.map(q=>q.y),x0=Math.min(...xs),x1=Math.max(...xs),zc=(Math.min(...z)+Math.max(...z))/2,w=(x1-x0)/2-.1,d=Math.max(...z)-Math.min(...z);
  const west=rect(x0+w/2,zc,w,d),east=rect(x1-w/2,zc,w,d);
  mass(k,west,0,12.6,{style:'curtain',glass:0x2e6a93,trim:0xaebfc8,floor:4,bay:3,parapet:.9,roof:0xf4f4f0});
  mass(k,east,0,11.4,{style:'band',wall:0xe4e7e6,glass:0x3b6d88,floor:3.8,roof:0x6c7674,parapet:.8});
  const f=face(p,p.path,.7,.7),b=on(k,f);
  b(0xf5f5f1,0,12.4,.6,16,4,.6);
  pgn(k,f,0,12.5,1.25,{out:1.1});
  porch(k,f,0,10,4,4.2,0xf0f0ec);
  plant(k,x1-9,zc,11.4,6,4);
  flags(k,...f.put(-17,3.4),3,9,f.yaw);
}

// Office towers ------------------------------------------------------------
function oilCentre(k,p){
  mass(k,grow(p.path,-.8),0,5,{style:'curtain',glass:paint.darkGlass,trim:0xb9b3a2,parapet:0});
  mass(k,p.path,5,31,{style:'grid',wall:0xe9e3d3,trim:0xf0ebdd,glass:0x4a6670,floor:3.7,bay:3.9,parapet:1.1,roof:0x9c9c94});
  const f=face(p,p.path,-1,0),b=on(k,f);
  // Blank stair tower near the south end, and penthouse along the roof.
  b(0xe4dcc8,28,17.5,.5,7,35,1.6);
  plant(k,-14,0,31.4,14,7);plant(k,12,0,31.4,16,8);
  porch(k,f,0,18,6,5);
  brand(k,f,-13,33.4,2.3,'OIL CENTRE',{out:.6,logo:false,color:'#b8262b'});
  for(let i=0;i<4;i++)b(0xb9b3a2,-20+i*2.4,32,.2,.2,1.2,.2);
  brand(k,f,28,28,.95,'PERTAMINA',{out:1.6,logo:false});
  const [x,z]=f.put(28,1.5);mark(k,x,31.4,z,4,f.yaw);
}
function nusantara(k,p){
  // Early high-rise of 30 storeys: pale bands, blind strips at both ends.
  mass(k,grow(p.path,2),0,11,{style:'band',wall:0xd9d9d2,glass:0x36525f,floor:5.5,roof:0xb9b5a8,parapet:1});
  const body=rect(-3.5,0,56,26);
  mass(k,body,11,111,{style:'band',wall:0xe6e8e6,glass:0x3d5c6c,floor:3.75,parapet:0});
  mass(k,rect(27.5,0,8,15),11,113,{style:'plain',wall:0xdcdfde,parapet:.6});
  mass(k,grow(body,.5),111,116.4,{style:'plain',wall:0xf4f5f3,parapet:.6,roof:0x969c9d});
  for(const s of [-1,1])for(const u of [-31.6,24.4])k.box(0xf4f5f3,u,61,s*12.4,1.2,100,2.2);
  k.box(0x8b9599,-4,118,0,26,3,11);
  for(const [e,s] of [[0,1],[0,-1],[-1,0]]){
    const f=face(p,body,e,s);
    brand(k,f,0,113.8,e&&!s?2:3.3,'WISMA NUSANTARA',{out:.95,logo:false});
  }
  const west=face(p,p.path,-1,0),south=face(p,p.path,0,1);
  porch(k,west,0,14,6,5.4,paint.slate,2.4);
  brand(k,south,-6,8.6,1.2,'NUSANTARA REGAS',{out:2.7});
}
function perwira(k,p){
  const [podium]=parts(p,'pertaPerwira_podium'),[hex]=parts(p,'pertaPerwira_hex'),[west]=parts(p,'pertaPerwira_west'),[post]=parts(p,'pertaPerwira_pos'),[low]=parts(p,'pertaPerwira_low');
  // Main building: dark curtain between tall white end walls.
  mass(k,podium,0,13,{style:'band',wall:0xd5d8d6,glass:0x33474f,floor:4.3,roof:0x30383d,parapet:1.4});
  mass(k,p.path,13,76,{style:'fins',wall:0xe9eae6,glass:0x26363f,trim:0xc9d0d1,floor:3.9,bay:3.4,parapet:0});
  mass(k,grow(p.path,.5),76,80,{style:'plain',wall:0xeceeea,roof:0x777d7d});
  const {x}=new THREE.Box2().setFromPoints(p.path).getSize(new THREE.Vector2());
  for(const s of [-1,1]){
    k.box(0xeef0ec,s*(x/2+.7),46,0,2.4,68,30.4);
    k.shape(drum,0xf3f3ef,s*21,83,-4,8,4,8);
  }
  k.box(0x9aa2a4,2,83,2,24,4.4,13);
  for(const [e,s] of [[-.4,.9],[.4,-.9]])brand(k,face(p,p.path,e,s),0,78,3.1,'PERTAMINA',{out:1.05});
  // Hexagonal annex.
  mass(k,hex,0,39,{style:'band',wall:0xe7e7e1,glass:0x33505d,floor:3.8,roof:0x70787a,parapet:1.6});
  {const [a,b]=mid(hex);k.box(0x8f999e,a,41,b,13,3.4,9);k.shape(drum,0xf0f0ec,a-7,42,b+5,5,4,5);}
  // Gedung Perwira of 1938: two long wings under tiled roofs.
  mass(k,west,0,12.4,{style:'punched',wall:0xf3eee1,trim:0xd8cfba,glass:0x47606a,floor:4.1,bay:3.2,parapet:0});
  pitched(k,west,12.4,0x7b4a3b,3.6,3.2,1.2);
  const north=face(p,west,-.45,-.9),n=on(k,north);
  for(let i=-2;i<=2;i++){n(0xf7f3e8,i*20,7.2,.8,8,14.4,1.4);n(0x35505a,i*20,6.6,1.5,2.6,10,.3);}
  brand(k,north,0,11.6,1.15,'PERTAMINA',{out:1.7,logo:true});
  mass(k,post,0,5,{style:'punched',wall:0xf3eee1,parapet:0});pitched(k,post,5,0x7b4a3b,8,3.6);
  mass(k,low,0,4.4,{style:'plain',wall:0xd9d6cc,roof:0xb8bcba,parapet:.5});
  const f=face(p,west,.45,.9);
  flags(k,...f.put(-18,12),5,14,f.yaw);
}
function kramat(k,p){
  // Square tower with chamfered white frame, blind strip on the south front.
  mass(k,grow(p.path,-.9),0,7,{style:'curtain',glass:paint.darkGlass,trim:0x93a2a9,parapet:0,floor:3.5});
  mass(k,p.path,7,43,{style:'curtain',glass:0x2d5870,trim:0x7f98a3,floor:3.6,bay:3.2,parapet:0});
  mass(k,grow(p.path,.7),43,48,{style:'plain',wall:0xf0efe9,roof:0x6f7f77,parapet:0});
  const b=new THREE.Box2().setFromPoints(p.path),{x,y}=b.max;
  for(const s of [-1,1])for(const t of [-1,1])k.box(0xf0efe9,s*(x-1),25,t*(y-1),3.2,37,3.2);
  const south=face(p,p.path,0,1),west=face(p,p.path,-1,.2),c=on(k,south);
  c(0xe3e4df,0,25,.4,3.4,36,.9);
  k.box(0x47525a,0,49.2,0,17,2.6,13);k.shape(drum,0xdfe3e3,8,50,-7,4,3.6,4);
  for(const f of [south,west])brand(k,f,0,45.6,2.4,'PERTAMINA',{out:1.05});
  porch(k,west,0,14,6,5);
  brand(k,west,0,6.6,.8,'REGIONAL JAWA BAGIAN BARAT',{out:.9,logo:false,color:white});
  flags(k,...west.put(-13,8),3,11,west.yaw);
}
function tugu(k,p){
  const [south]=parts(p,'wismaTugu_south'),[link]=parts(p,'wismaTugu_link');
  mass(k,p.path,0,33,{style:'band',wall:0xd9dcd9,glass:0x31586e,floor:3.7,roof:0x9aa09c,parapet:0});
  mass(k,grow(p.path,.5),33,36,{style:'plain',wall:0xe9ebe8,roof:0x8f9793,parapet:.5});
  mass(k,south,0,9,{style:'band',wall:0xd2d3cd,glass:0x31505f,floor:4.5,roof:0xa9aca4});
  const upper=grow(south,-6);
  mass(k,upper,9,27,{style:'curtain',glass:0x3b6d80,trim:0xb7c3c6,floor:3.6,bay:3.4,roof:0x7f8d86,parapet:1.4});
  mass(k,link,5,9.4,{style:'curtain',glass:0x3b6d80,parapet:.4});
  {const [a,b]=mid(p.path);plant(k,a,b,36,20,7);const [c,d]=mid(south);plant(k,c,d,27.6,16,12);}
  for(const path of [p.path,south]){
    const f=face(p,path,-1,0),first=path===p.path;
    if(first){brand(k,f,0,34.4,1.5,'WISMA TUGU',{out:.95,logo:false});porch(k,f,4,11,6);}
    else{porch(k,f,0,16,7,5);brand(k,f,0,8,1.6,'TUGU INSURANCE',{out:.7,logo:false,color:navy});}
  }
  const side=face(p,p.path,0,1);brand(k,side,-14,34.4,1.9,'PERTAMINA PATRA NIAGA',{out:.95});
  const other=face(p,p.path,0,-1);brand(k,other,14,34.4,1.9,'PERTAMINA PATRA NIAGA',{out:.95});
}
function patraJasa(k,p){
  const [podium]=parts(p,'patraJasa_podium'),[back]=parts(p,'patraJasa_back');
  mass(k,podium,0,11.5,{style:'band',wall:0xe3dcc8,glass:0x4a6a77,floor:3.8,roof:0xc2ab7c,parapet:1.2});
  mass(k,back,0,8,{style:'band',wall:0xe0dccf,glass:0x4a6a77,roof:0xb9b7ad});
  // Stepped plan, so the tower shows many slim corners. Pale blue glass
  // between close white ribs.
  mass(k,p.path,11.5,82,{style:'fins',wall:0xf0f0ea,glass:0x7ea9bd,trim:0xf1f2ee,floor:3.7,bay:3.2,parapet:0});
  mass(k,grow(p.path,.5),82,88,{style:'plain',wall:0xf2f2ed,roof:0xb9b7ae,parapet:.8});
  k.box(0x9aa3a6,0,89.6,0,18,4,18);k.box(0x5e6b72,0,92,0,10,2.4,10);
  for(const [e,s] of [[-.5,.85],[.85,.5],[.5,-.85],[-.85,-.5]])brand(k,face(p,p.path,e,s),0,85,2.2,'PATRA JASA',{out:.9});
  const f=face(p,podium,-.5,.85);
  porch(k,f,0,20,9,6.4,0xf0ede4);
  brand(k,f,-34,8.6,1.7,'PATRA JASA OFFICE TOWER',{out:.8,logo:false});
  flags(k,...f.put(20,10),5,13,f.yaw);
}
function stanchart(k,p){
  const [podium]=parts(p,'stanchart_podium');
  mass(k,podium,0,21,{style:'curtain',glass:0x2f6466,trim:0x8fa8a8,floor:4.2,bay:4,roof:0x5d6f6d,parapet:1.2});
  // Sea-green glass shaft with recessed corners and a taller screen on top.
  const b=new THREE.Box2().setFromPoints(p.path),w=b.max.x*2-1,d=b.max.y*2-1;
  mass(k,rect(0,0,w,d-8),0,136,{style:'curtain',glass:0x2c6a6d,trim:0x7fa4a5,floor:4.3,bay:3.2,parapet:0});
  mass(k,rect(0,0,w-9,d),0,142,{style:'curtain',glass:0x347a7b,trim:0x9ab9b8,floor:4.3,bay:3.2,parapet:.8,roof:0xc4c0b2});
  k.box(0xb5b6ac,0,143,0,20,2,14);
  for(const s of [-1,1]){
    k.box(0xe9eeec,0,138.6,s*(d/2+.2),w-10,.7,.7);
    const f=face(p,rect(0,0,w-9,d),s*Math.sin(p.angle),s*Math.cos(p.angle));
    brand(k,f,0,133,3,'Standard Chartered',{out:.7,logo:false,color:white});
  }
  const f=face(p,podium,.3,.95);
  porch(k,f,10,18,8,6.4);
  brand(k,f,-24,17.6,1.7,'PERTAMINA EP',{out:.75,color:white});
}
function elnusa(k,p){
  mass(k,p.path,0,58,{style:'curtain',glass:0x2f5a78,trim:0x8397a3,floor:3.9,bay:3.2,parapet:0});
  mass(k,grow(p.path,.7),58,63,{style:'plain',wall:0xdfe0da,roof:0xb7b2a5,parapet:.6});
  // Round turrets at the corners and broad pale bands.
  for(const [x,z,d] of [[-24,-8,13],[21,8,15]]){
    k.shape(drum,0xe6e6e0,x,65.4,z,d,5,d);k.shape(drum,0x3d6078,x,33,z*1.05,d+3,62,d+3);
    k.shape(drum,0xcfd1cb,x,68.2,z,d+1.4,.7,d+1.4);
  }
  if(k.detail)walls(grow(p.path,.5),(a,b,len,x,z,yaw)=>{for(let i=0;i<5;i++)k.frame(x,z,yaw)(0xdfe0da,0,9+i*11.7,0,len+.3,1.3,.5);});
  plant(k,0,0,63.4,15,10);
  const south=face(p,p.path,0,1),north=face(p,p.path,0,-1);
  for(const f of [south,north])brand(k,f,0,60.6,2.9,'ELNUSA',{out:1.1});
  porch(k,south,0,16,8,6);
  brand(k,south,0,7.8,1.2,'GRAHA ELNUSA',{out:.95,logo:false,color:white});
}
function sopoDel(k,p){
  // Base with a round roof garden, and two dark towers in white portal frames.
  mass(k,p.path,0,24,{style:'band',wall:0xe9e9e3,glass:0x32474f,floor:4.8,roof:0x8b8f8c,parapet:1.4});
  k.shape(drum,0xe9e9e3,38,25,33,36,3,36);k.shape(drum,0x5d8a4a,38,26.6,33,32.5,.5,32.5);
  if(k.detail)for(let i=0;i<9;i++){const a=i*.7;k.box(0x694839,38+Math.cos(a)*10,28,33+Math.sin(a)*10,.4,3,.4);k.shape(drum,0x3f7a42,38+Math.cos(a)*10,30.4,33+Math.sin(a)*10,4,3,4);}
  const turn=.5,c=Math.cos(turn),s=Math.sin(turn);
  const spin=(cx,cz,w,d)=>rect(0,0,w,d).map(q=>new THREE.Vector2(cx+q.x*c+q.y*s,cz-q.x*s+q.y*c));
  const towers=[[spin(5,-28,42,32),150,'SOPO DEL TOWER A'],[rect(-34.5,45,57,24),160,'SOPO DEL TOWER B']];
  for(const [path,h,name] of towers){
    mass(k,path,24,h-6,{style:'curtain',glass:0x2a4350,trim:0x5f7681,floor:4.3,bay:3,parapet:0});
    mass(k,grow(path,1.2),h-6,h,{style:'plain',wall:0xf1f1ec,roof:0xaeb0ab,parapet:.8});
    walls(path,(a,b,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw);
      if(len>38)for(const t of [-1,1])f(0xf1f1ec,t*(len/2-.4),(h+18)/2,.4,2.6,h-30,1.4);
      // Woven pattern like a Batak ulos in the glass.
      if(k.detail&&len>38)for(let i=0;i<9;i++)f(i%3?0x56707c:0xb5703f,0,38+i*(h-60)/8,.22,len-5,.7,.3);
    });
    const [x,z]=mid(path);k.box(0x7f898c,x,h+1.2,z,16,3,9);
    for(const q of [1,-1]){
      const f=face(p,path,path===towers[0][0]?.45*q:0,q);
      brand(k,f,0,h-3,2.8,name,{out:1.75,logo:false});
    }
  }
  const f=face(p,p.path,0,1),e=face(p,p.path,.87,-.45);
  porch(k,e,18,18,7,6);
  brand(k,e,-8,18,1.9,'SOPO DEL',{out:.8,logo:false,color:white});
  brand(k,f,0,20.5,1.7,'PERTAMINA HULU ENERGI',{out:.9});
}
function parama(k,p){
  mass(k,p.path,0,16,{style:'curtain',glass:0x3a4d57,trim:0x9ca8ac,floor:4,parapet:0});
  mass(k,grow(p.path,-1.4),16,76,{style:'curtain',glass:0x2c3e49,trim:0x8b9aa1,floor:4,bay:2.6,parapet:0});
  mass(k,grow(p.path,-.6),76,80,{style:'plain',wall:0xc9cecd,roof:0x7f898b,parapet:.8});
  if(k.detail)walls(grow(p.path,-1.2),(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let i=0;i<len/2.6;i++)f(0xb3bdc0,(i+.5)*2.6-len/2,46,.1,.3,60,.9);});
  plant(k,-6,0,80.4,18,12);
  const f=face(p,p.path,0,1);
  brand(k,f,0,78,1.9,'TAMANSARI PARAMA',{out:.4,logo:false});
  porch(k,f,0,10,5,5);
  brand(k,f,0,13,1,'PERTALIFE INSURANCE',{out:.6,color:white});
}

// Offices of subsidiaries --------------------------------------------------
// Rows below give each block its own height, facade, roof and letters.
const office=({h,side,text,sub,size=1.2,color,where,look={},crown=0,extra,flag,porchW=9,lobby=0})=>(k,p)=>{
  block(k,p,p.path,h,{lobby,crown,...look});
  const f=face(p,p.path,...side);
  porch(k,f,0,porchW,5,lobby?lobby*.9:4.4);
  brand(k,f,0,where??h-(crown?crown/2:.4),size,text,{sub,color,out:look.style==='grid'||look.style==='fins'?1:.75});
  if(flag)flags(k,...f.put(...flag),3,10,f.yaw);
  extra?.(k,p,f);
};
const shipping=office({h:29,crown:3.4,side:[1,0],text:'PERTAMINA',size:1.8,porchW:13,lobby:5,flag:[-1,12],
  look:{style:'band',wall:0xe8e9e4,glass:0x355f78,floor:3.7,roof:0xb9bab1},extra(k,p){
    const f=face(p,p.path,0,1);brand(k,f,0,27.3,1.8,'PERTAMINA INTERNATIONAL SHIPPING',{out:.8});
    const n=face(p,p.path,0,-1);brand(k,n,0,27.3,1.8,'PERTAMINA MARINE SOLUTIONS',{out:.8});
    const [x,z]=local(p,6348,-6569);k.box(0xd9d8cf,x,3.5,z,10,7,11);k.box(0x9aa2a2,x,7.2,z,10.6,.5,11.6);
  }});
const raden=office({h:33,crown:3,side:[.6,.8],text:'WISMA TUGU',size:1.5,porchW:10,lobby:5,
  look:{style:'curtain',wall:0xe5e5df,glass:0x36617a,trim:0x92a7b0,floor:3.7,bay:3,roof:0x75807c},extra(k,p){
    // Saw-tooth bays along the street side, seen from above as a zigzag.
    const f=face(p,p.path,1,0),b=on(k,f);
    for(let i=0;i<5;i++)b(i%2?0xe5e5df:0xd6d8d3,(i-2)*f.len/5.6,18,.7,2.2,26,1.3);
    brand(k,face(p,p.path,-.6,-.8),0,31.4,1.5,'WISMA TUGU',{out:.8});
  }});
const kontinental=office({h:20,crown:2.6,side:[-1,0],text:'PERTAMINA TRANS KONTINENTAL',size:1.05,porchW:16,lobby:4.6,flag:[-12,6],
  look:{style:'band',wall:0xe8e4da,glass:0x3b6273,floor:3.4,roof:0xc4b59d},extra(k,p){
    for(let i=0;i<6;i++)k.box(i%2?0x565f64:0x6b757a,8+(i%3)*5-5,20.6,i<3?-5:5,4,.7,7);
    brand(k,face(p,p.path,0,1),0,18.7,1.5,'PERTAMINA TRANS KONTINENTAL',{out:.8});
  }});
const pdsi=office({h:39,crown:3.4,side:[0,1],text:'PERTAMINA DRILLING',size:1.7,porchW:14,lobby:5,
  look:{style:'curtain',wall:0xe9eae6,glass:0x2b4f68,trim:0x7f95a1,floor:3.8,bay:3.2,roof:0x99a09d},extra(k,p){
    const f=face(p,p.path,-1,0);brand(k,f,0,37.3,1.5,'PDSI',{out:.8});
    on(k,f)(0xe9eae6,-6.4,20,.4,2.6,31,.8);
    brand(k,face(p,p.path,0,-1),0,37.3,1.7,'PERTAMINA DRILLING',{out:.8});
  }});
function ptc(k,p){
  const [north]=parts(p,'pertaPtc_north');
  mass(k,p.path,0,19,{style:'band',wall:0xf0efe9,glass:0x3c6478,floor:3.8,roof:0xf2f2ee,parapet:2.4});
  mass(k,north,0,15,{style:'grid',wall:0xe2ddd0,trim:0xece8dc,glass:0x3f5f6d,floor:3.75,bay:4.2,roof:0x7e7f78,parapet:2.2});
  k.box(0x5e686c,0,20.4,3,5.4,2.6,6);k.shape(drum,0xe6e6e0,-3.5,21,-7,3,3.4,3);k.shape(drum,0xe6e6e0,.5,21,-7,3,3.4,3);
  const [a,b]=mid(north);k.m.frame(a,b,0)(0xcdb994,8,16.3,0,14,2.6,11);
  const f=face(p,p.path,.85,.4),g=face(p,north,.85,.4);
  porch(k,f,0,9,4.5);porch(k,g,0,9,4.5);
  brand(k,f,0,20.1,1.4,'PERTAMINA PTC',{out:.4});
  brand(k,g,0,16,1.4,'PELITA AIR',{out:.4,logo:false});
  flags(k,...f.put(9.5,5.5),3,9,f.yaw);
}
function dana(k,p){
  // Slim building bent along the corner of Tugu Tani.
  mass(k,p.path,0,13.4,{style:'band',wall:0xf4f3ee,glass:0x4d7284,floor:3.4,roof:0x9fae93,parapet:2.3});
  const f=face(p,p.path,-.6,.8),e=face(p,p.path,-.2,1);
  brand(k,f,0,14.4,1,'DANA PENSIUN',{out:.4,logo:false});
  brand(k,e,0,14.4,1.3,'DANA PENSIUN PERTAMINA',{out:.4});
  porch(k,e,-9,7,3.4,4);
  k.box(0x8f999f,12,14.8,3,5,2,3.4);
}

// Campus, hospitals, laboratory --------------------------------------------
function campus(k,p){
  const [midblock]=parts(p,'univPertamina_mid'),[learn]=parts(p,'univPertamina_learn'),[hall]=parts(p,'univPertamina_hall');
  mass(k,p.path,0,40,{style:'grid',wall:0xeeeeea,trim:0xf3f3ef,glass:0x4b6875,floor:3.6,bay:3.8,roof:0x59635f,parapet:1.2});
  mass(k,midblock,0,30,{style:'band',wall:0xf2f2ed,glass:0x50707d,floor:3.6,roof:0x69736f,parapet:1.2});
  mass(k,learn,0,22,{style:'band',wall:0xe9e7dd,glass:0x3f6170,floor:4,roof:0xb4b3a8,parapet:1.1});
  mass(k,hall,0,14,{style:'fins',wall:0xe9e7df,glass:0x4b5f66,trim:0xe9e7df,floor:4.6,bay:4.4,roof:0xb0afa8,parapet:.4});
  pitched(k,hall,14.4,0xb7b6af,17,4.4,.6);
  {const [a,b]=mid(midblock);const g=k.frame(a,b,Math.PI/2);g(0x7fa9bf,4,31.6,0,6,1.4,7);k.box(0x8b9599,a,31.8,b-8,5,2.4,5);}
  // Louvred roof field of the learning centre.
  const [a,b]=mid(learn),l=k.frame(a,b,face(p,learn,0,1).yaw);
  for(let i=0;i<(k.detail?14:5);i++)l(0x565d5c,(k.detail?-42+i*6.2:-40+i*18),22.9,8.5,k.detail?4.2:14,.5,11);
  plant(k,26,8,40.4,12,6);plant(k,-28,-9,40.4,9,7);
  const west=face(p,p.path,-1,0),north=face(p,learn,0,-1),south=face(p,hall,0,1);
  brand(k,west,0,38.6,2.4,'UNIVERSITAS PERTAMINA',{out:1.2});
  brand(k,face(p,midblock,0,1),0,28.6,1.7,'UNIVERSITAS PERTAMINA',{out:.8});
  brand(k,north,18,19.7,1.5,'PERTAMINA LEARNING CENTER',{out:.8});
  porch(k,north,6,14,5,5);porch(k,south,0,16,5,5);
}
function rspp(k,p){
  mass(k,p.path,0,15,{style:'band',wall:0xe9e8e1,glass:0x456775,floor:3.8,roof:0x7a8c76,parapet:1.1});
  const wing=(x,z,w,d,h,roof,wall=0xf1f0ea)=>mass(k,rect(x,z,w,d),14.5,h,{style:'band',wall,glass:0x426b7d,floor:3.7,roof,parapet:1.2});
  wing(-88.8,-1,12,75,33,0x565e60);wing(-75,64,57,18,28,0xd8d0a8);wing(-4,-54.5,106,22,30,0x3f474a);
  wing(20,-8.5,32,30,20,0x6f8d6e);wing(86.5,-51,30,42,25,0xc9ccc9);
  for(const z of [-60,-43])k.box(0xa5452f,86.5,26,z,29,1.6,10);
  k.box(0x3d85b8,-49.5,17,24,11,5,36);
  for(let i=0;i<3;i++)k.box(0x3b4448,-62,29,59.5+i*4.4,24,.8,2.4);
  // Helipad on the inner corner.
  k.box(0x5d8a5c,-68,17.5,-20,17,1,17);k.shape(drum,0xf1f0ea,-68,18.2,-20,12,.25,12);k.shape(drum,0x5d8a5c,-68,18.35,-20,10,.2,10);
  if(k.detail){for(const s of [-1,1])k.box(0xf1f0ea,-68+s*1.6,18.6,-20,.8,.25,5.6);k.box(0xf1f0ea,-68,18.6,-20,3,.25,.8);}
  const f={yaw:0,put:(u,out)=>[-75+u,73+out]},e={yaw:0,put:(u,out)=>[-4+u,-43.5+out]},g={yaw:Math.PI,put:(u,out)=>[-4-u,-65.5-out]};
  brand(k,f,0,26.2,1.9,'RS PUSAT PERTAMINA',{out:.95});
  brand(k,e,0,27.6,2.1,'RUMAH SAKIT PUSAT PERTAMINA',{out:.95});brand(k,g,0,27.6,2.1,'RUMAH SAKIT PUSAT PERTAMINA',{out:.95});
  brand(k,{yaw:0,put:(u,out)=>[86.5+u,-30+out]},0,23,1.4,'PERTAMINA BINA MEDIKA IHC',{out:.95});
  const entry={yaw:0,put:(u,out)=>[20+u,-11+out]};
  porch(k,entry,-30,16,8,5,paint.white,1);
}
function rspjaya(k,p){
  const [north]=parts(p,'rspjaya_north'),[east]=parts(p,'rspjaya_east'),[south]=parts(p,'rspjaya_south');
  mass(k,p.path,0,8.4,{style:'band',wall:0xf0efe9,glass:0x4b7484,floor:4,roof:0xc6c4b8,parapet:1});
  mass(k,rect(23.6,3,17,38),8.4,17,{style:'band',wall:0xf6f5f0,glass:0x3f7a93,floor:4,roof:0xe4e2d8,parapet:2.2});
  k.box(0x6f8472,-3,8.7,1,22,.6,17);
  mass(k,north,0,9,{style:'punched',wall:0xf1efe8,parapet:0,floor:4.2});pitched(k,north,9,0xe9e7de,4,1.6,.8);
  mass(k,east,0,13,{style:'curtain',glass:0x4682a0,trim:0xdfe6e8,floor:4.2,roof:0xc3cbe0,parapet:2.2});
  mass(k,south,0,17,{style:'band',wall:0xf0f0ec,glass:0x4a6f80,floor:4,roof:0xc3c6c3,parapet:1});
  const f=face(p,rect(23.6,3,17,38),.95,.25),g=face(p,east,.95,.25);
  brand(k,f,0,18,1.35,'RS PERTAMINA JAYA',{out:.4});brand(k,g,0,14,1.3,'RS PERTAMINA JAYA',{out:.4});
  porch(k,f,0,12,6,4.6,paint.white);
}
function riset(k,p){
  // Laboratories and pilot halls around an inner road.
  const list=[[p.path,9.5,0xb9b9b1,11,2.4],...['b','c','d','e','f'].map((s,i)=>[parts(p,'pertaRiset_'+s)[0],[9.5,6,8,8.6,5][i],[0xbdbbb0,0x9b5b45,0x8f948f,0xdadbd5,0xc9cbc6][i],[13,4,6,7.4,7][i],[2.6,2.4,1.6,1.8,1.2][i]])];
  for(const [path,h,color,run,rise] of list){
    mass(k,path,0,h,{style:'band',wall:0xe9e6db,glass:0x47656f,floor:4.4,parapet:0});
    pitched(k,path,h,color,run,rise,.7);
  }
  const f=face(p,p.path,-.7,-.7),g=face(p,parts(p,'pertaRiset_b')[0],-.7,-.7);
  porch(k,f,0,12,5);porch(k,g,0,12,5);
  brand(k,f,0,8,1.15,'PERTAMINA',{out:.75});brand(k,g,0,8,1.15,'RESEARCH & TECHNOLOGY',{out:.75});
  flags(k,...g.put(20,4),3,9,g.yaw);
  trees(k,p,[[7986,540],[7991,546],[8024,548],[8028,556],[7962,590],[7968,596]],8);
}

// Fuel terminals -----------------------------------------------------------
function canopy(k,x,z,yaw,w,d,h,color){
  const b=k.frame(x,z,yaw),n=k.detail?6:2;
  for(let i=0;i<n;i++)b(i%2?color:new THREE.Color(color).multiplyScalar(1.13).getHex(),0,h+.3+(i%2)*.25,(i+.5)/n*d-d/2,w,.6,d/n);
  for(const s of [-1,1])for(let i=0;i<(k.detail?4:2);i++)b(0xe6e6e0,s*(w/2-1.4),h/2,((i+.5)/(k.detail?4:2)-.5)*d,.6,h,.6);
  b(0xf2f1ec,0,.7,0,1.6,1.4,d*.7);b(0xc9252b,0,2.4,0,1.1,2,d*.6);
}
function terminal(k,p){
  const angle=-.22-p.angle;
  // Mapped tanks. The big ones carry the company sign towards the road.
  parts(p,'plumpang_t').forEach((path,i)=>{
    const [x,z]=mid(path),size=new THREE.Box2().setFromPoints(path).getSize(new THREE.Vector2()),d=(size.x+size.y)/2*.96,h=d>42?15:13;
    tank(k,x,z,d,h,i%7===3?0xd9c7ae:0xf2f1ec,i%7===3?0xcdb594:0xe9e8e2);
    if(i%4===1&&k.detail){const yaw=.2;mark(k,x+Math.sin(yaw)*(d/2+.4),h*.58,z+Math.cos(yaw)*(d/2+.4),7,yaw);}
  });
  // Loading racks: two rows of blue and green roofs with lorries below.
  const rows=[[[6953,-4992],[6996,-4981],[7043,-4970],[7090,-4961],[7136,-4949],[7181,-4938]],[[6940,-4930],[6988,-4917],[7037,-4906],[7085,-4898],[7133,-4888],[7177,-4877]]];
  rows.forEach((row,j)=>row.forEach(([x,z],i)=>{
    const [a,b]=local(p,x,z);
    canopy(k,a,b,angle,37,46,7.5,i<2-j?0x2f6cab:0x4f8a72);
    if(k.detail&&(i+j)%2)for(const s of [-1,1])lorry(k,a+s*9,b,angle+Math.PI/2);
  }));
  mass(k,p.path,0,12,{style:'plain',wall:0xe7e9e8,parapet:0,roof:0x3f78b4});
  pitched(k,p.path,12,0x4a8cc6,30,4,.8);
  const f=face(p,p.path,1,0),g=face(p,p.path,0,1);
  brand(k,f,0,8.6,3,'PERTAMINA',{out:.6});brand(k,g,0,8.4,3,'INTEGRATED TERMINAL JAKARTA',{out:.6});
  {const [x,z]=local(p,6950,-4787);tank(k,x,z,34,12,0xdedfd9,0x3b4f4a);}
  if(k.detail)for(let i=0;i<6;i++)lorry(k,...local(p,7225+(i%2)*9,-4950+i*17),1.45);
}
function aviation(k,p){
  parts(p,'dppuCgk_t').forEach((path,i)=>{
    const [x,z]=mid(path),d=i<5||i===7?33.5:33;
    tank(k,x,z,d,14);
    if(k.detail&&i%2){const yaw=-.38;mark(k,x+Math.sin(yaw)*(d/2+.4),8,z+Math.cos(yaw)*(d/2+.4),6,yaw);}
  });
  parts(p,'dppuCgk_w').forEach(path=>tank(k,...mid(path),15,9,0xe5e6e0));
  mass(k,p.path,0,8,{style:'band',wall:0xecebe4,glass:0x41657a,floor:4,roof:0xc6c4b7,parapet:0});
  pitched(k,p.path,8,0xc9c7ba,9,2.2,1);
  parts(p,'dppuCgk_b').forEach((path,i)=>{
    const h=[5.5,5.5,5.5,6,6,4.2,4.6,5,4,4,4,4][i];
    mass(k,path,0,h,{style:i<4?'plain':'punched',wall:0xe7e4d9,parapet:i===4?.7:0,roof:0xb9b8ae});
    if(i!==4)pitched(k,path,h,i===6||i===7?0x5f5750:0xd3cfc0,3.6,1.1,.6);
  });
  const f=face(p,p.path,-.4,-.9),g=face(p,p.path,.4,.9);
  brand(k,f,0,6.6,1.5,'DPPU SOEKARNO-HATTA',{out:.6});brand(k,g,0,6.6,1.5,'PERTAMINA AVIATION',{out:.6});
  // Bund walls around the two tank yards, and pipes between them.
  const w=(x0,z0,x1,z1)=>{const [a,b]=local(p,x0,z0),[c,d]=local(p,x1,z1);
    k.frame((a+c)/2,(b+d)/2,Math.atan2(b-d,c-a))(0xc3bfb2,0,.8,0,Math.hypot(c-a,d-b),1.6,.6);};
  w(-22254,-4760,-22100,-4818);w(-22100,-4818,-22053,-4716);w(-22053,-4716,-22212,-4660);w(-22212,-4660,-22254,-4760);
  w(-22272,-4628,-22060,-4706);w(-22060,-4706,-22040,-4654);w(-22040,-4654,-22248,-4573);w(-22248,-4573,-22272,-4628);
  if(k.detail)for(let i=0;i<4;i++)lorry(k,...local(p,-22214+i*8,-4852+i*3),1.2);
}
function halim(k,p){
  mass(k,p.path,0,5.6,{style:'band',wall:0xeceae2,glass:0x416b80,floor:5,parapet:0});
  pitched(k,p.path,5.6,0x5fa0cc,6.2,2.4,1);
  parts(p,'dppuHalim_t').forEach((path,i)=>{const [x,z]=mid(path);tank(k,x,z,20.5,11);
    if(k.detail){const yaw=-Math.PI/2-p.angle;mark(k,x+Math.sin(yaw)*10.7,6.5,z+Math.cos(yaw)*10.7,4.4,yaw);}});
  parts(p,'dppuHalim_b').forEach((path,i)=>{mass(k,path,0,4.4,{style:'punched',wall:0xe9e7de,parapet:0});
    pitched(k,path,4.4,[0x75453c,0xb9bfc0,0x5fa0cc,0x5fa0cc,0x4a8cc6][i],4.6,1.5,.7);});
  // Parking roofs for the bridger lorries.
  const [a,b]=local(p,5932,8952),[c,d]=local(p,6031,8971);
  canopy(k,a,b,-.08-p.angle,34,35,6.5,0x2447b5);canopy(k,c,d,1.49-p.angle,55,8.4,6,0x2447b5);
  {const [x,z]=local(p,5952,8986);tank(k,x,z,18,8,0xe5e4dc,0x35564e);}
  if(k.detail)for(let i=0;i<3;i++)lorry(k,a-9+i*9,b,-.08-p.angle+Math.PI/2);
  const f=face(p,p.path,-1,0),g=face(p,p.path,1,0);
  for(const q of [f,g])brand(k,q,0,4.7,1.05,'PERTAMINA DPPU HALIM',{out:1.3});
}
function lube(k,p){
  const hall=(path,h,color,run,rise)=>{mass(k,path,0,h,{style:'plain',wall:0xe9e9e3,parapet:0});pitched(k,path,h,color,run,rise,.6);};
  mass(k,p.path,0,11,{style:'band',wall:0xeceae3,glass:0x4a6a78,floor:5.5,roof:0xf0f0ec,parapet:.8});
  if(k.detail)for(let j=0;j<4;j++)for(let i=0;i<5;i++)k.box(0x2f3a42,-34+i*11,11.6,-15+j*8.4,8.6,.5,2.4);
  parts(p,'lube_b').forEach((path,i)=>hall(path,[8,13,7,8,8,7,9,6][i],[0xa3a8a6,0xf2f2ee,0xb3a893,0xb9b5a8,0xb7b8ae,0x3f7fc0,0xaeb0aa,0xc3c6c2][i],[11,10,8,8.6,8.4,9,11,8][i],[1.6,2.6,1.4,1.4,1.6,1.4,1.4,1][i]));
  parts(p,'lube_t').forEach((path,i)=>{
    const [x,z]=mid(path),size=new THREE.Box2().setFromPoints(path).getSize(new THREE.Vector2()),d=(size.x+size.y)/2,rusty=[8,14,16,17].includes(i);
    tank(k,x,z,d,Math.min(13,d*.85),rusty?0xb7644f:0xf1f0ea,rusty?0xc47a62:0xe6e6df);
  });
  // Rows missing from the map, measured on the satellite image.
  for(const [x,z,d] of [[7703,-7832.5,12.6],[7786,-7832.5,12.6],[7772,-7810,13],[7637,-7961,11],[7661,-7961,11],[7675,-7961,11],[7675,-7947,11],[7675,-7934,11],[7648,-7912,11],[7662,-7912,11],[7675,-7912,9]])
    tank(k,...local(p,x,z),d,d*.85,x<7680?0xb7564a:0xf1f0ea,x<7680?0xc56a5c:0xe6e6df);
  const f=face(p,p.path,-1,0),g=face(p,p.path,0,1);
  brand(k,f,0,8.4,1.8,'PERTAMINA LUBRICANTS',{out:.7});brand(k,g,-8,8.4,2,'PERTAMINA LUBRICANTS',{out:.7});
}
function pertagas(k,p){
  mass(k,p.path,0,6.4,{style:'band',wall:0xf0eee6,glass:0x406b80,floor:3.2,roof:0xb9bfbc,parapet:.9});
  parts(p,'pertagasCikarang_b').forEach((path,i)=>{
    const color=[0x6a5a4e,0x35b4bb,0x35b4bb,0xeceee9,0x35b4bb,0x93765f,0xc79f8c,0x5c8157][i],h=i===7?7:4.4;
    mass(k,path,0,h,{style:'punched',wall:0xf0ece0,parapet:0,floor:3.4});
    pitched(k,path,h,color,i===5||i===6?2.8:i===7?8:5.2,i===7?3.4:2,1.1);
  });
  const f=face(p,p.path,1,0);
  brand(k,f,0,5.7,1,'PERTAMINA GAS',{out:.7});porch(k,f,0,7,4,3.6);
  flags(k,...f.put(-9,7),3,9,f.yaw);
  trees(k,p,[[33950,14150],[33953,14160],[33905,14235],[33905,14262],[33980,14290],[33990,14284]],10);
}

const row=(id,name,h,draw,view,more={})=>({id,name,h,draw,view,parts:Object.keys(plans).filter(key=>key.startsWith(id+'_')),...more});
export const offices=[
  row('pgnManhattan','PGN Manhattan Square · Simatupang',121,manhattan,{zoom:330,bearing:-15,pitch:22},{alias:['Manhattan Square','The Manhattan Square'],pad:30}),
  row('pgnJakarta','PGN Area Jakarta · Jalan Anyer Menteng',18,jakarta,{zoom:110,bearing:50,pitch:32}),
  row('pgnBekasi','PGN Area Bekasi · Ruko Sinpasa Summarecon',18,bekasi,{zoom:130,bearing:-168,pitch:32}),
  row('pgnBsd','PGN Area Tangerang · BSD Serpong',16,bsd,{zoom:100,bearing:-150,pitch:32}),
  row('pgnBogor','PGN Area Bogor · Jalan MA Salmun',16,bogor,{zoom:190,bearing:-165,pitch:40}),
  row('pertaPerwira','Pertamina Gedung Utama dan Gedung Perwira · Medan Merdeka Timur',88,perwira,{zoom:330,bearing:8,pitch:30},{alias:['Kantor Pusat Pertamina','Pertamina Pusat','Gedung Perwira'],
    // An old block that stands on the open forecourt today.
    clear:[[[-420,-907],[-392,-907],[-392,-872],[-420,-872]]]}),
  row('pertaKramat','Pertamina Regional Jawa Bagian Barat · Kramat Raya',53,kramat,{zoom:190,bearing:-50,pitch:24}),
  row('wismaTugu','Wisma Tugu I dan II · Pertamina Patra Niaga Rasuna Said',43,tugu,{zoom:230,bearing:-62,pitch:28},{alias:['Wisma Tugu','Wisma Tugu I','Wisma Tugu II']}),
  row('patraJasa','Patra Jasa Office Tower · Gatot Subroto',95,patraJasa,{zoom:300,bearing:-32,pitch:24},{alias:['Patra Jasa','Gedung Patra Jasa']}),
  row('oilCentre','Oil Centre · Pertamina Gas dan Pertamina Lubricants Thamrin',38,oilCentre,{zoom:125,bearing:-70,pitch:30},{alias:['Pertamina Training and Consulting','Oil Center Building','Oil Centre']}),
  row('wismaNusantara','Wisma Nusantara · Nusantara Regas Thamrin',121,nusantara,{zoom:310,bearing:-52,pitch:20},{alias:['Wisma Nusantara','Wisma Nusantara Building']}),
  row('stanchart','Menara Standard Chartered · Pertamina EP Satrio',146,stanchart,{zoom:370,bearing:28,pitch:22},{alias:['Menara Standard Chartered','Standard Chartered']}),
  row('sopoDel','Sopo Del Tower · Pertamina Mega Kuningan',164,sopoDel,{zoom:420,bearing:42,pitch:22},{alias:['Sopo Del','Sopo Del Tower A','Sopo Del Tower B']}),
  row('elnusa','Graha Elnusa · Simatupang',71,elnusa,{zoom:220,bearing:158,pitch:26},{alias:['Graha Elnusa','Elnusa']}),
  row('parama','Tamansari Parama · PertaLife Wahid Hasyim',87,parama,{zoom:260,bearing:18,pitch:24},{alias:['Tamansari Parama','Tamansari Parama Boutique Office']}),
  row('pertaShipping','Pertamina International Shipping · Yos Sudarso',35,shipping,{zoom:170,bearing:62,pitch:26},{alias:['PT. Pertamina']}),
  row('pdsi','Graha PDSI · Pertamina Drilling Matraman',46,pdsi,{zoom:170,bearing:-48,pitch:26}),
  row('pertaPtc','Pertamina Training dan Pelita Air · Abdul Muis',24,ptc,{zoom:140,bearing:62,pitch:30},{alias:['Pelita Air Service']}),
  row('pertaKontinental','Pertamina Trans Kontinental · Kramat Raya',27,kontinental,{zoom:170,bearing:-58,pitch:28}),
  row('tuguRaden','Wisma Tugu Raden Saleh · Cikini',40,raden,{zoom:150,bearing:46,pitch:28}),
  row('pertaDana','Dana Pensiun Pertamina · Ridwan Rais',18,dana,{zoom:120,bearing:-22,pitch:32},{alias:['Pensiun Pertamina']}),
  row('univPertamina','Universitas Pertamina dan Learning Center · Simprug',48,campus,{zoom:300,bearing:-140,pitch:34},{alias:['Universitas Pertamina','Pertamina Learning Center']}),
  row('rspp','RS Pusat Pertamina · Pertamina Bina Medika Kebayoran Baru',37,rspp,{zoom:300,bearing:16,pitch:34},{alias:['RS Pusat Pertamina','Rumah Sakit Pusat Pertamina']}),
  row('rspjaya','RS Pertamina Jaya · Cempaka Putih',22,rspjaya,{zoom:200,bearing:72,pitch:32},{alias:['Rumah Sakit Pertamina Jaya (RSPJ)','RS PERTAMINA JAYA','RS Pertamina Jaya']}),
  row('pertaRiset','Pertamina Research and Technology · Pulogadung',16,riset,{zoom:220,bearing:-135,pitch:36}),
  row('plumpang','Pertamina Integrated Terminal Jakarta · Plumpang',19,terminal,{zoom:760,bearing:24,pitch:34}),
  row('lube','Pabrik Pelumas Pertamina · Tanjung Priok',19,lube,{zoom:420,bearing:-32,pitch:36}),
  row('dppuCgk','DPPU Pertamina · Bandara Soekarno-Hatta',19,aviation,{zoom:480,bearing:-22,pitch:36}),
  row('dppuHalim','DPPU Pertamina · Halim Perdanakusuma',14,halim,{zoom:320,bearing:-62,pitch:36}),
  row('pertagasCikarang','Pertamina Gas Area Jawa Bagian Barat · Tegalgede Cikarang',14,pertagas,{zoom:280,bearing:68,pitch:38})
];
