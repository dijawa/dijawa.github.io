import { emblem, fence, flags, grow, guardPost, mass, paint, plant, rect, vec, walls, within, wordmark } from './kit.js';
import * as THREE from 'three';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py.
export const plans={
  telkomHub_main:[-1903.2,5446.7,1.3569,48.9,47.9,220,[[14.9,-23.4,23.7,-13.8,24.5,17.7,18.0,23.9,-12.8,23.9,-22.3,16.3,-24.5,-16.1,-18.9,-23.9]]],
  telkomHub_pod:[-1872.7,5443.4,0.5898,181.5,51.5,5,[[-89.5,-18.4,-71.8,-25.7,-70.9,-8.8,-56.0,-8.8,-31.9,13.0,-19.8,11.9,2.4,-9.5,31.4,-9.2,31.3,-5.7,39.8,-5.7,44.8,-0.2,44.6,7.5,67.3,7.7,74.5,3.4,77.5,-1.1,77.3,-25.3,90.4,-25.7,90.8,-7.0,62.0,19.8,62.0,24.1,27.4,23.6,27.4,25.7,-90.8,21.9,-89.8,18.3]]],
  telkomHub_gmp:[-1836.1,5400.5,0.5981,46.3,46.2,75,[[-20.2,-18.0,-10.9,-23.1,9.3,-22.2,9.2,-15.8,14.3,-9.5,23.2,-9.9,23.2,14.4,20.2,18.8,12.9,23.1,-9.8,22.6,-9.5,14.9,-14.4,9.5,-23.0,9.3,-23.2,-13.6]]],
  telkomHub_t1:[-1973.5,5502.0,-0.9686,61.5,52.8,106,[[-30.7,-10.6,-19.2,-26.4,25.9,-26.4,29.5,-25.4,30.7,25.9,1.7,25.4]]],
  telkomHub_tip:[-1894.9,5417.1,-0.1887,31.4,13.1,5,[[-15.7,6.5,-0.7,-6.5,15.7,6.5]]],
  multimedia_main:[-537.2,137.3,0.0773,36.8,23.6,77,[[-18.4,7.0,-18.4,-8.4,-14.0,-11.6,14.0,-11.8,18.4,-7.3,17.8,8.6,13.4,11.8,-13.4,11.5]]],
  multimedia_back:[-537.2,117.1,0.0,35.6,23.0,5,[[17.8,11.5,13.1,7.4,-14.8,9.7,-16.6,11.5,-17.8,-7.4,-5.3,-11.5,16.6,-11.5]]],
  telkomGambir_main:[-982.4,14.2,-1.5107,79.1,60.7,26,[[-39.6,30.3,-39.5,-30.3,39.1,-30.3,39.6,30.3]]],
  telkomGambir_back:[-983.0,80.3,0.0443,66.8,20.7,5,[[-33.4,-10.3,33.1,-10.3,33.4,10.3,-33.1,10.3]]],
  telkomPriok_main:[6364.0,-7021.0,0.0,38.0,46.0,28.0,[[-19.0,23.0,-19.0,-23.0,19.0,-23.0,19.0,23.0]]],
  telkomBogor_main:[-3350.4,44889.7,1.3051,61.4,28.2,5,[[30.3,-14.1,30.7,14.1,-30.3,14.1,-30.7,-14.1]]],
  telkomBogor_opmc:[-3325.0,44809.4,1.324,45.4,30.8,5,[[22.7,-7.8,22.6,11.2,-2.8,11.5,-3.1,15.3,-13.4,15.4,-13.6,2.6,-22.7,2.4,-22.3,-15.4,2.0,-15.4,2.0,-8.1]]],
  telkomCibinong_main:[-379.1,33411.2,-0.5174,46.5,30.7,11,[[-23.2,-15.3,23.2,-15.3,22.9,15.3,-23.0,15.0]]],
  telkomCempaka_main:[4126.2,-1433.2,0.4038,38.0,22.4,5,[[-19.0,-11.2,19.0,-11.0,19.0,10.2,-17.6,11.2]]],
  telkomCempaka_mid:[4172.3,-1436.1,-1.1345,35.4,19.6,5,[[-17.5,9.8,-17.7,-9.3,17.7,-9.8,17.6,9.8]]],
  telkomCempaka_sto:[4152.0,-1405.0,-1.1532,34.9,30.8,5,[[-17.4,15.2,-17.4,-15.3,17.4,-15.4,16.7,15.4]]],
  telkomCempaka_strip:[4127.2,-1394.8,-1.1634,45.1,12.2,5,[[22.4,6.1,-22.5,6.1,-22.4,-6.1,22.5,-6.1]]],
  telkomSlipi_main:[-4592.3,-714.2,0.8189,39.6,24.4,5,[[19.8,-10.2,19.6,12.0,-19.8,12.2,-19.6,-10.0,-12.0,-9.7,-11.9,-12.2,10.7,-12.2,10.2,-10.1]]],
  telkomSlipi_sto:[-4638.1,-668.7,0.8754,77.3,30.4,5,[[38.7,-14.9,36.9,15.2,-16.3,14.0,-16.9,15.2,-38.7,14.8,-37.6,-12.4,-13.8,-10.5,-13.6,-13.1,25.7,-11.0,26.1,-15.2]]],
  telkomTangerang_main:[-23026.4,-1326.7,-0.062,28.6,18.9,5,[[-14.3,9.5,-14.3,-9.5,14.3,-9.5,14.3,9.5]]],
  telkomBekasi_main:[18931.6,7018.4,0.9268,40.8,16.1,5,[[20.1,-8.1,20.4,8.1,-20.1,8.1,-20.4,-8.1]]],
  pelindo2_main:[5262.3,-8144.7,-0.0258,45.8,38.6,5,[[2.2,-19.1,10.5,-19.3,10.3,-6.3,21.6,-6.6,21.7,-0.1,22.9,-0.2,22.8,19.3,-22.9,19.3,-22.8,-0.2,-18.1,-0.3,-18.2,-6.8,2.5,-6.7]]],
  pelindo2_museum:[5336.0,-8129.0,-0.032,73.8,22.4,5,[[8.8,5.6,8.9,10.3,-8.3,10.9,-8.4,5.6,-23.3,6.1,-23.1,10.8,-36.8,10.6,-36.9,-11.2,36.8,-11.2,36.9,11.2,25.0,11.0,25.4,5.7]]],
  pelindo2_mid:[5260.0,-8075.6,1.5361,34.4,23.2,5,[[17.0,-11.6,17.2,11.6,-17.0,11.6,-17.2,-11.6]]],
  pelindo2_gap:[5260.8,-8100.1,-0.0255,23.4,14.8,5,[[-11.7,7.4,-11.5,-7.4,11.7,-7.4,11.5,7.4]]],
  pelindo2_long:[5334.0,-8070.0,0.03,104.0,15.0,12.0,[[-52.0,7.5,-52.0,-7.5,52.0,-7.5,52.0,7.5]]],
  pelindoTower_main:[6506.0,-6552.0,0.0,74.0,36.0,105.0,[[-37.0,18.0,-37.0,-18.0,37.0,-18.0,37.0,18.0]]],
  pelindoTower_pod:[6513.0,-6628.0,-1.5708,106.0,50.0,22.0,[[-53.0,25.0,-53.0,-25.0,53.0,-25.0,53.0,25.0]]],
  garudaMerdeka_main:[-1035.8,147.9,1.5388,40.2,30.9,5,[[17.6,-15.5,17.5,0.6,6.9,0.3,7.1,6.9,20.1,7.0,19.8,15.4,-2.0,15.5,-1.8,3.6,-20.1,3.6,-19.5,-15.5]]],
  garudaCity_main:[-21306.3,-5347.0,0.4327,101.7,61.7,5,[[-45.7,-20.1,-37.0,-19.3,-37.2,-17.4,-30.8,-17.1,-30.6,-18.9,-26.6,-19.1,-26.1,-27.3,-19.7,-26.9,-19.8,-30.9,22.1,-29.7,36.4,-30.9,36.5,-26.9,48.1,-29.4,50.8,-19.7,37.9,-17.2,37.7,-15.3,24.8,-14.2,24.0,3.0,34.4,3.3,33.9,12.8,35.8,13.0,35.0,23.1,30.5,22.9,30.6,25.6,1.9,24.0,1.3,30.9,-31.3,29.4,-30.9,25.7,-48.2,24.9,-47.6,18.0,-50.8,17.8,-49.1,-8.7,-45.9,-8.5],[8.6,-14.5,8.5,-8.7,2.7,-8.8,2.1,-0.6,19.2,0.8,20.2,-14.3],[-24.7,-16.2,-25.1,-6.7,-8.6,-5.6,-7.9,-15.6]]],
  garudaOps_main:[-21006.1,-5508.6,0.3803,102.2,72.6,11,[[-50.6,-36.3,51.1,-36.3,28.6,-13.6,20.8,-13.5,16.9,-10.0,17.0,-5.5,-24.6,36.3,-36.1,36.2,-36.5,24.6,-5.7,-6.3,-1.2,-6.4,-0.5,-14.4,-51.1,-14.3]]],
  garudaOps_wing:[-21061.1,-5456.8,-1.1897,74.2,22.9,4,[[-37.1,11.5,-36.8,-11.5,25.4,-11.5,32.5,-8.6,36.9,-3.7,37.1,2.2,35.0,5.8,32.4,9.2,28.5,10.9]]],
  garudaOps_dorm:[-20952.9,-5532.4,1.1613,37.5,36.1,11,[[18.5,-18.1,18.8,18.1,-18.0,17.8,-18.8,-18.1]]],
  garudaOps_west:[-21148.0,-5481.7,0.3722,85.8,23.3,8,[[42.9,-11.7,42.7,11.7,-31.9,11.7,-38.5,9.1,-42.9,2.3,-41.8,-5.5,-33.0,-11.6]]],
  garudaTraining_main:[-12416.5,-709.7,1.5542,43.1,39.9,22,[[10.3,-15.5,21.5,-15.7,21.5,19.9,-21.5,19.5,-21.5,-16.2,-9.7,-15.8,-9.8,-19.9,10.3,-19.7]]],
  garudaTraining_a:[-12431.6,-656.7,0.5348,39.9,38.7,4,[[-19.9,-19.3,19.4,-19.3,19.9,19.3,-19.9,19.0]]],
  garudaTraining_b:[-12465.0,-600.5,0.5409,40.1,39.5,8,[[-20.1,-19.8,20.1,-19.7,20.1,19.5,-19.6,19.8]]],
  garudaTraining_c:[-12363.7,-665.5,0.5435,64.5,41.8,8,[[-32.3,-20.9,-2.0,-20.5,-1.6,-12.0,32.2,-11.6,32.3,7.7,-3.3,6.9,-3.5,13.0,-16.5,12.7,-16.6,20.9,-32.3,20.4]]],
  garudaTraining_hangar:[-12406.6,-565.7,0.6023,148.5,42.5,8,[[-35.4,-17.3,-34.8,-21.3,74.2,-16.4,72.9,17.0,-36.2,12.1,-35.8,9.5,-48.3,8.8,-48.9,21.3,-74.2,20.3,-72.3,-21.3,-47.3,-19.8,-47.4,-17.7]]],
  garudaTraining_pool:[-12338.1,-780.7,1.5504,87.6,43.3,11,[[43.5,-21.7,43.8,21.7,-43.5,21.7,-43.8,-21.7]]],
  garudaKemayoran_main:[328.1,-2325.7,0.2554,58.9,16.6,15,[[-29.4,-8.3,29.4,-8.2,29.4,8.3,-28.9,8.3]]],
  kaiJuanda_main:[-640.4,-1663.0,0.059,50.0,17.1,26,[[-24.6,-8.6,24.8,-8.0,25.0,8.6,-25.0,8.6]]],
  ap1Kemayoran_main:[746.8,-2950.8,-0.6216,44.5,24.1,5,[[-22.3,-12.1,22.3,-12.1,22.0,12.1,-22.0,11.7]]],
  ap1Kemayoran_hall:[771.0,-2976.2,-0.5817,52.7,26.9,5,[[-26.2,-13.4,26.3,-13.4,26.2,13.4,-26.3,13.4]]],
  injourneyCgk_main:[-19802.0,-6181.1,0.3611,41.9,40.5,5,[[-20.9,-20.3,20.9,-20.2,20.9,20.1,-20.4,20.3]]],
  injourneyCgk_back:[-19813.0,-6216.4,0.3722,47.1,31.2,22,[[-23.6,-15.5,23.0,-15.6,23.6,15.6,-23.6,15.6]]],
  jasaMarga_main:[4866.2,12214.2,-1.181,64.5,37.2,5,[[-32.3,-18.2,32.3,-18.6,32.3,18.6,-32.0,18.5]]],
  jasaMarga_link:[4858.9,12170.7,0.3932,20.6,12.6,5,[[-10.3,-4.6,10.3,-6.3,8.3,6.3,-10.3,6.2]]],
  jasaMarga_north:[4826.7,12128.3,-1.0649,71.4,39.8,5,[[-3.3,2.8,-5.4,19.9,-15.4,18.5,-13.6,1.8,-35.7,-0.9,-33.2,-19.9,19.9,-13.6,20.7,-19.9,31.2,-18.2,30.4,-13.2,35.7,-13.0,33.5,6.9]]],
  jasaMarga_hall:[4890.7,12282.4,1.11,38.3,37.4,4,[[19.1,18.6,-18.3,18.7,-19.1,-18.7,19.1,-18.5]]],
  jasaMarga_south:[4920.6,12335.0,-1.1878,48.6,39.8,5,[[-23.9,-12.3,-15.7,-12.2,-15.8,-19.9,16.0,-19.9,16.1,-9.0,24.3,-8.9,23.8,8.2,20.0,8.0,20.1,15.7,8.0,15.9,8.3,19.9,-16.4,19.5,-16.1,-0.2,-24.3,-0.3]]],
  jmCililitan_main:[4113.3,9319.3,1.5161,54.5,25.8,5,[[27.1,-12.9,27.3,12.7,-9.3,12.9,-9.6,8.1,-27.3,8.5,-27.3,-12.9]]],
  waskita_main:[4371.6,7126.5,-0.1988,56.5,15.0,55,[[28.2,2.2,11.3,2.6,11.1,7.4,-28.2,7.5,-28.2,-7.5,28.1,-7.4]]],
  waskita_tip:[4385.2,7129.2,-0.2082,28.7,15.0,55,[[14.4,2.1,-2.5,2.6,-2.7,7.5,-11.2,7.5,-14.4,-7.5,14.2,-7.5]]],
  waskita_west:[4305.7,7120.8,-0.2115,38.0,33.2,44,[[-18.8,-16.6,6.7,-16.6,6.9,-10.0,19.0,-10.2,18.8,8.5,3.6,8.8,3.5,16.6,-19.0,16.6]]],
  waskitaRajawali_main:[3320.4,6802.1,-0.2819,59.7,35.1,59,[[-29.8,17.5,-29.5,-17.5,29.8,-17.5,29.5,17.5]]],
  wika_main:[4571.0,6756.1,1.1892,81.7,41.7,22,[[40.8,-20.9,40.5,20.9,-40.8,20.9,-40.8,6.8,-27.3,7.1,-27.2,-3.8,-40.7,-4.1,-40.5,-20.9]]],
  wika_one:[4579.3,6734.6,-0.3838,37.9,26.7,35,[[-18.9,13.4,-18.8,-13.4,18.9,-13.4,18.8,13.4]]],
  wika_two:[4560.7,6769.4,-0.378,30.1,18.5,25,[[-10.8,9.3,-10.7,7.9,-12.8,7.5,-12.6,3.0,-15.1,3.3,-14.7,-3.8,-12.8,-3.9,-12.7,-8.4,15.1,-9.3,14.8,9.3]]],
  wikaRealty_main:[4420.2,7099.1,-0.3663,42.1,27.5,48,[[-19.3,-13.7,20.6,-12.6,21.0,11.8,7.8,13.7,-19.9,11.1,-21.0,-1.7]]],
  brantas_main:[4650.4,6546.7,1.2044,46.1,45.1,22,[[14.2,-22.5,14.3,-6.0,23.0,-6.2,22.7,14.3,14.5,14.3,14.5,22.5,-22.9,22.2,-23.0,-12.7,-19.1,-12.3,-19.4,-17.9,1.0,-17.5,1.0,-22.5]]],
  perumnas_main:[4605.3,6682.9,-0.3956,41.7,39.7,30,[[20.9,12.8,16.4,16.0,16.7,19.7,-17.4,19.8,-17.1,15.9,-19.8,12.5,-20.9,13.0,-20.9,-13.2,-17.0,-14.8,-17.2,-19.8,17.0,-19.5,16.5,-16.0,19.0,-13.2,20.9,-13.4]]],
  yodya_main:[4540.4,6821.9,1.185,42.8,42.3,11,[[-21.2,-21.1,21.4,-21.1,21.4,21.1,-21.4,20.6]]],
  yodya_tower:[4539.4,6819.9,1.1718,33.9,27.1,55,[[-13.8,8.5,-17.0,8.5,-16.9,-9.5,-13.7,-9.6,-14.0,-13.3,14.0,-13.5,13.8,-9.6,17.0,-9.6,16.9,8.4,13.7,8.5,13.9,13.5,-13.6,13.5]]],
  nindya_main:[3381.5,6969.3,1.194,35.5,26.1,52,[[17.8,-13.1,17.7,12.5,-17.6,13.1,-17.8,-13.1]]],
  adhiTower_main:[3124.8,6923.1,1.4248,41.9,32.4,48,[[18.5,-7.6,18.6,1.4,20.9,1.0,20.8,16.1,-20.9,16.2,-20.9,-16.2,-0.7,-16.2,-0.6,-7.8]]],
  adhiMinggu_main:[1135.7,9331.6,0.2111,71.4,28.3,5,[[-35.7,-14.2,35.3,-14.0,35.7,9.6,20.0,9.2,19.6,14.0,-35.7,14.2]]],
  plazaPP_main:[2452.1,13467.9,0.09,65.7,25.5,30,[[32.7,-12.7,32.8,12.7,-32.7,12.7,-32.8,-12.7]]],
  plazaPP_porch:[2450.9,13444.7,-1.4871,21.3,16.1,5,[[-10.2,8.1,-10.6,-8.1,10.6,-8.1,10.5,8.0]]],
  virama_main:[-4189.3,5680.9,0.0,30.3,24.2,8,[[15.1,12.1,-15.1,12.1,-15.1,3.8,2.1,3.8,2.1,-12.1,15.1,-12.1]]],
  posBloc_main:[-146.1,-1553.1,-1.0775,88.3,58.6,5,[[-44.1,29.3,-44.1,-29.3,34.9,-29.3,35.4,-12.8,44.1,-12.9,43.6,29.3],[-29.0,-12.5,-13.7,-12.3,-14.3,-20.0,-29.1,-19.9],[-28.8,19.4,-16.6,19.2,-16.4,12.5,-28.3,12.2]]],
  posIbukota_main:[-27.1,-1494.5,-1.1675,146.9,85.0,5,[[-73.5,13.3,-31.7,-42.5,-6.9,-24.1,-30.5,7.1,-17.9,4.7,-18.4,-4.5,-10.8,-5.8,-11.2,-12.4,9.5,-38.5,43.9,-42.5,70.2,-21.6,73.5,11.4,53.8,37.9,19.2,42.5,-7.1,21.6,-8.4,12.6,-30.5,14.8,-33.6,12.9,-48.3,32.4]]],
  posIbukota_side:[-78.1,-1431.6,0.5311,47.8,32.8,5,[[23.9,-16.4,23.9,16.4,-23.9,15.7,-23.7,-16.3]]],
  posBogor_main:[-4428.0,46302.3,0.2804,30.2,17.3,5,[[-15.1,-8.6,14.5,-8.7,15.1,8.7,-15.1,8.5]]],
  posBekasi_main:[19457.0,7588.0,-0.03,41.0,20.0,9.0,[[-20.5,10.0,-20.5,-10.0,20.5,-10.0,20.5,10.0]]],
  posTangerang_main:[-22656.0,-738.9,1.478,22.5,19.1,5,[[11.3,-9.3,11.2,9.2,-11.3,9.5,-11.3,-9.5]]],
  posDepok_main:[193.4,23749.4,1.5416,25.4,20.2,5,[[12.7,-9.6,12.7,10.0,-12.7,10.1,-12.7,-10.1]]],
  posCibinong_main:[-335.3,33424.0,1.1445,45.9,24.7,11,[[-22.9,-11.8,22.8,-12.3,23.0,12.3,-23.0,12.3]]],
  posMampang_main:[-1408.2,6493.1,-0.6144,69.3,37.4,8,[[-4.3,4.2,-2.2,2.0,-9.6,-6.5,-27.7,-7.4,-28.3,-4.1,-34.6,-1.8,-34.2,-18.7,0.8,-17.4,1.4,-8.4,5.2,-4.0,21.0,-18.7,34.6,-4.5,8.9,18.7]]],
  damri_main:[2258.2,2118.0,0.6713,50.3,16.5,19,[[25.1,-8.3,24.1,8.3,-25.1,8.3,-25.0,-8.2]]],
  ppd_main:[4773.7,7518.0,0.1532,27.7,26.9,5,[[-13.8,-13.5,13.2,-13.5,13.8,13.5,-13.2,13.5]]],
  pelni_main:[-1782.5,-2028.2,0.1869,45.9,28.0,43,[[-15.2,-7.4,-15.1,-14.0,23.0,-14.0,22.9,5.2,-2.4,5.2,-2.5,8.8,-13.4,9.1,-13.2,14.0,-22.8,14.0,-23.0,-7.7]]],
  pelniAngkasa_main:[932.5,-2586.3,0.2702,90.7,14.0,44,[[45.4,-7.0,45.2,7.0,-45.4,7.0,-45.3,-6.4]]],
  pelniAngkasa_east:[967.8,-2579.2,0.2612,32.0,18.3,8,[[-16.0,-9.2,16.0,-9.2,16.0,9.2,-15.8,8.6]]],
  asdp_main:[4391.7,370.6,0.0,60.6,31.2,33,[[17.8,-6.8,30.3,-6.8,30.3,-0.3,17.8,0.3,17.8,5.0,9.5,5.0,9.5,15.6,-11.9,15.6,-11.9,9.7,-17.8,9.7,-17.8,-0.9,-27.9,1.5,-30.3,-12.1,-14.2,-15.0,-13.7,-11.5,-5.3,-11.5,-5.3,-15.6,1.8,-15.6,2.4,-11.5,17.8,-11.5]]],
  sarinah_main:[-1246.9,725.8,-1.5708,64.8,44.5,55,[[-32.4,22.3,-32.4,-22.3,32.4,-22.3,32.4,21.7]]],
  sarinah_pod:[-1260.6,719.0,-1.5708,90.2,87.3,15,[[-45.1,34.7,-45.1,-43.6,44.5,-43.6,45.1,34.7,14.4,34.7,14.4,43.6,-0.3,43.6,-0.3,34.7]]],
  airnav_main:[-21135.2,-3020.6,0.0109,106.4,40.4,20,[[-53.2,1.7,-34.7,-20.2,-15.7,-9.8,5.5,-7.0,26.8,-11.9,43.1,-20.2,53.2,-14.2,34.2,12.0,10.3,20.2,-16.0,19.1,-36.3,12.9]]],
  airnav_hall:[-21137.6,-3072.2,0.0145,80.7,45.7,16,[[-40.4,-16.9,-13.1,-22.8,13.3,-22.4,40.4,-14.4,28.8,22.8,10.1,18.3,-12.0,18.0,-29.9,22.8]]],
  airnav_back:[-21141.9,-3115.4,0.0,66.7,24.2,16,[[-33.4,-7.0,-0.6,-12.1,33.4,-8.3,30.0,12.1,-0.6,7.9,-32.1,12.1]]],
  airnav_west:[-21260.9,-3022.9,0.6747,79.9,36.0,16,[[-40.0,0.1,-23.2,-12.7,-2.7,-18.0,18.7,-14.0,40.0,0.9,27.3,18.0,11.5,8.6,-7.3,8.2,-32.5,18.0]]],
};
const drum=new THREE.CylinderGeometry(.5,.5,1,24),facet=new THREE.CylinderGeometry(.5,.5,1,8);
const {PI,cos,sin,hypot,max,min,round,abs}=Math;

// ---- logos: coloured outlines, one unit high ----
const arc=(x,y,r0,r1,a,b,n=14)=>[...Array.from({length:n+1},(_,i)=>[x+r1*cos(a+(b-a)*i/n),y+r1*sin(a+(b-a)*i/n)]),
  ...(r0?Array.from({length:n+1},(_,i)=>[x+r0*cos(b+(a-b)*i/n),y+r0*sin(b+(a-b)*i/n)]):[])];
const disc=(x,y,r,n=20)=>arc(x,y,0,r,0,2*PI*(1-1/n),n-1);
const slant=(x,w,y0,y1,lean)=>[[x,y0],[x+w,y0],[x+w+lean,y1],[x+lean,y1]];
const logos={
    telkom:[[0xe4002b,arc(0,0,.3,.5,.35*PI,1.86*PI)],[0x9aa3a8,arc(.05,.02,0,.21,-.1*PI,1.5*PI)],[0xe4002b,arc(.08,.06,0,.1,0,1.9*PI)]],
    telkomsel:[[0xe4002b,[[-.45,-.26],[0,-.5],[.45,-.26],[.45,.26],[0,.5],[-.45,.26]]],[0xf5f5f2,[[-.2,-.1],[0,-.22],[.2,-.1],[.2,.12],[0,.24],[-.2,.12]]]],
    pelindo:[[0x0b5fa8,slant(-.5,.3,-.5,.5,.22)],[0x26a7df,slant(-.12,.24,-.5,.22,.16)],[0x7ccbee,slant(.18,.18,-.5,-.08,.09)]],
    garuda:[[0x0a4a7a,arc(-.1,-.5,.72,.95,.12*PI,.62*PI)],[0x1f8fa8,arc(-.1,-.5,.46,.64,.12*PI,.6*PI)],[0x66c5c2,arc(-.1,-.5,.22,.38,.12*PI,.58*PI)]],
    kai:[[0xf26522,[[-.5,-.4],[-.12,-.4],[.5,.4],[.12,.4]]],[0x2d2a70,[[.02,-.4],[.4,-.4],[.5,-.18],[.2,-.18]]]],
    jasamarga:[[0x173f8a,disc(0,0,.5)],[0xffcc1b,arc(-.5,-.06,.42,.58,-.4*PI,.4*PI)],[0xf5f5f2,arc(.5,.06,.42,.56,.62*PI,1.38*PI)]],
    waskita:[[0x0f4d92,[[-.5,.36],[-.24,.36],[-.06,-.4],[-.3,-.4]]],[0x2b8ccc,[[-.14,.36],[.12,.36],[.26,-.4],[.02,-.4]]],[0x0f4d92,[[.24,.36],[.5,.36],[.34,-.4],[.18,-.05]]]],
    wika:[[0x0067b1,arc(0,0,.36,.5,.1*PI,.9*PI)],[0x0067b1,arc(0,0,.36,.5,1.1*PI,1.9*PI)],[0xd8232a,[[-.3,-.1],[.3,-.1],[.3,.1],[-.3,.1]]]],
    brantas:[[0x1b3f8b,[[-.5,-.42],[0,.45],[.02,-.02],[-.2,-.42]]],[0xf28c1e,[[.5,-.42],[.06,.45],[.06,-.02],[.24,-.42]]]],
    nindya:[[0xe86a1c,slant(-.5,.24,-.45,.45,0)],[0x15803c,[[-.22,.45],[0,.45],[.24,-.45],[.02,-.45]]],[0xe86a1c,slant(.28,.22,-.45,.45,0)]],
    adhi:[[0xd71920,[[-.5,-.45],[-.24,-.45],[.12,.45],[-.12,.45]]],[0xd71920,[[-.12,-.45],[.12,-.45],[.28,.02],[.12,.28]]],[0xd71920,[[.22,-.45],[.5,-.45],[.36,-.08]]]],
    pp:[[0x00529b,[[-.5,-.5],[-.3,-.5],[-.3,.3],[.02,.3],[.02,.5],[-.5,.5]]],[0x00529b,[[-.16,-.5],[.04,-.5],[.04,.0],[.3,.0],[.3,.3],[.5,.3],[.5,-.2],[.04,-.2]]],[0xf0b51f,[[-.16,.04],[.02,.04],[.02,.2],[-.16,.2]]]],
    yodya:[[0x1f5fae,[[-.5,.45],[-.22,.45],[.1,-.05],[-.08,-.3]]],[0xf0a81c,[[.5,.45],[.24,.45],[-.2,-.45],[.04,-.45]]]],
    virama:[[0xc8202f,[[-.5,.42],[-.2,.42],[.04,-.45],[-.1,-.45]]],[0x1d4f91,[[.5,.42],[.22,.42],[.02,-.2],[.12,-.45]]]],
    perumnas:[[0x1d8a47,[[-.5,-.02],[0,.48],[.5,-.02],[.34,-.02],[0,.3],[-.34,-.02]]],[0xe33b2e,[[-.32,-.45],[.32,-.45],[.32,-.12],[0,.18],[-.32,-.12]]]],
    pos:[[0xf26b21,[[-.5,.06],[.5,.4],[.16,.02],[-.1,.06]]],[0xf26b21,[[-.32,-.08],[.12,-.06],[-.02,-.22],[-.2,-.2]]],[0x24408e,[[-.14,-.32],[.06,-.3],[.42,.2],[.0,-.42]]]],
    damri:[[0x1c4fa0,arc(0,0,.32,.5,-.42*PI,1.42*PI)],[0x1c4fa0,[[-.16,-.24],[.02,-.24],[.2,0],[.02,.24],[-.16,.24],[.0,0]]]],
    pelni:[[0x123f7c,disc(0,0,.5)],[0xf5f5f2,[[-.3,.02],[.32,.02],[.2,-.2],[-.18,-.2]]],[0xf0b51f,[[-.02,.08],[-.02,.36],[.24,.08]]]],
    asdp:[[0x14509b,arc(0,-.2,.42,.62,0,PI)],[0xe32a2f,arc(0,-.2,.18,.32,0,PI)],[0x2aa5dc,[[-.6,-.42],[.6,-.42],[.5,-.28],[-.5,-.28]]]],
    airnav:[[0x0a5ca8,[[-.5,-.3],[.5,.42],[.12,-.04]]],[0x32b4e5,[[-.2,-.34],[.5,.32],[.24,-.38]]]],
    injourney:[[0xe4572e,arc(0,0,.3,.5,.05*PI,.6*PI)],[0x17a398,arc(0,0,.3,.5,.7*PI,1.27*PI)],[0x5b3e96,arc(0,0,.3,.5,1.37*PI,1.95*PI)]],
    sarinah:[[0xb5172f,[[-.4,-.1],[0,-.5],[.4,-.1],[.18,-.1],[0,-.28],[-.18,-.1]]],[0xe2622a,arc(0,.12,.14,.34,0,PI)]],
};

// ---- geometry helpers ----
// A flat face, turned away from `ref` (or upwards without it).
function poly(k,color,points,ref){
  const {m}=k,at=m.next,[a,b,c]=points,u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);
  const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
  const out=ref?n.reduce((s,v,i)=>s+v*(a[i]-ref[i]),0):n[1];
  m.c.setHex(color);
  for(const [x,y,z] of points)m.vertex(x,y,z);
  for(let i=1;i<points.length-1;i++)out<0?m.indices.push(at,at+i+1,at+i):m.indices.push(at,at+i,at+i+1);
}
// Tightest rectangle along the longest wall of an outline.
function span(path){
  let best={len:0};
  walls(path,(p,q,len,x,z,yaw)=>{if(len>best.len)best={len,yaw};});
  const c=cos(best.yaw),s=sin(best.yaw),us=path.map(v=>v.x*c-v.y*s),vs=path.map(v=>v.x*s+v.y*c);
  let [u0,u1,v0,v1]=[min(...us),max(...us),min(...vs),max(...vs)],yaw=best.yaw,w=u1-u0,d=v1-v0,u=(u0+u1)/2,v=(v0+v1)/2;
  const x=u*c+v*s,z=-u*s+v*c;
  if(d>w)[w,d,yaw]=[d,w,yaw+PI/2];
  return {x,z,yaw,w,d};
}
const put=(b,u,v)=>[b.x+u*cos(b.yaw)+v*sin(b.yaw),b.z-u*sin(b.yaw)+v*cos(b.yaw)];
// Hipped (or with gable:true, gabled) tile roof with eaves.
function hip(k,b,y,rise,color,{eave=1.2,gable=false}={}){
  const a=b.w/2+eave,c=b.d/2+eave,r=gable?a:max(.4,a-c),P=(u,h,v)=>{const [x,z]=put(b,u,v);return [x,h,z];};
  const A=P(-a,y,c),B=P(a,y,c),C=P(a,y,-c),D=P(-a,y,-c),E=P(-r,y+rise,0),F=P(r,y+rise,0),ref=[b.x,y-3,b.z];
  poly(k,color,[A,B,F,E],ref);poly(k,color,[C,D,E,F],ref);poly(k,gable?paint.cream:color,[B,C,F],ref);poly(k,gable?paint.cream:color,[D,A,E],ref);
  k.frame(b.x,b.z,b.yaw)(0xe9e3d5,0,y-.22,0,b.w+eave*2,.4,b.d+eave*2);
  if(k.detail){
    const f=k.frame(b.x,b.z,b.yaw);f(new THREE.Color(color).multiplyScalar(.82).getHex(),0,y+rise,0,r*2,.4,.5);
  }
}
function helipad(k,x,y,z,r,color=0x4f7d5c){
  k.shape(facet,0xc9cdca,x,y+1,z,r*2+1.6,2,r*2+1.6);k.shape(facet,color,x,y+2.1,z,r*2,.3,r*2);
  if(!k.detail)return;
  k.shape(new THREE.TorusGeometry(.42,.03,4,24).rotateX(PI/2),0xf0c330,x,y+2.35,z,r*1.7,3,r*1.7);
  for(const s of [-1,1])k.box(0xf5f3ea,x+s*r*.2,y+2.35,z,r*.1,.16,r*.62);
  k.box(0xf5f3ea,x,y+2.35,z,r*.34,.16,r*.1);
}
function solar(k,b,y,part=.7){
  const f=k.frame(b.x,b.z,b.yaw),n=max(1,Math.floor(b.w*part/5));
  for(let i=0;i<n;i++)for(const s of [-1,1])f(0x2b4766,((i+.5)/n-.5)*b.w*part,y+.7,s*b.d*.24,b.w*part/n-.8,.25,b.d*.34);
}
// Room for a plant block somewhere on the roof.
function plantOn(k,path,y,scale=.34){
  const b=span(path),w=min(18,b.w*scale),d=min(9,b.d*scale);
  let spot,far=1e9;
  for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++){
    const c=put(b,i*b.w/11,j*b.d/9),ok=[[1,1],[1,-1],[-1,1],[-1,-1]].every(([s,t])=>within(path,...put({...b,x:c[0],z:c[1]},s*(w/2+3.4),t*(d/2+1))));
    if(ok&&hypot(i,j)<far){far=hypot(i,j);spot=c;}
  }
  if(!spot)return;
  const f=k.frame(...spot,b.yaw);
  f(0x959fa4,0,y+1.6,0,w,3.2,d);f(0x6d777d,0,y+3.3,0,w+.5,.3,d+.5);
  if(k.detail)for(const s of [-1,1]){
    const [x,z]=put({...b,x:spot[0],z:spot[1]},s*w*.26,0);
    k.shape(drum,0xd7dadb,x,y+4,z,min(3,w*.3),1.2,min(3,w*.3));f(0xb5bcc0,s*(w/2+1.8),y+.8,0,2.2,1.6,d*.6);
  }
}
// The outer wall that looks towards a local direction.
function side(path,[a,b],out=0){
  let best,top=-1e9;
  walls(path,(p,q,len,x,z,yaw)=>{
    const dot=(sin(yaw)*a+cos(yaw)*b)/hypot(a,b),score=dot<.7?-1e6+dot:(x*a+z*b)/hypot(a,b)+min(len,30)*.8;
    if(score>top){top=score;best={x,z,yaw,len};}
  });
  return {...best,x:best.x+sin(best.yaw)*out,z:best.z+cos(best.yaw)*out};
}
const local=(p,[a,b])=>[a*cos(p.angle)-b*sin(p.angle),a*sin(p.angle)+b*cos(p.angle)];
const spot=(p,x,z)=>local(p,[x-p.x,z-p.z]);

// Logo and letters centred on a wall, scaled down when they do not fit.
function brand(k,s,{logo,text='',y,size=3,color='#ffffff',u=0,out=.35,stack=false}){
  const wide=t=>t.length*.68,room=s.len*.94;
  let total=(logo&&!stack?size*1.75:0)+wide(text)*size;
  if(total>room){size*=room/total;total=room;}
  const at=v=>[s.x+cos(s.yaw)*v+sin(s.yaw)*out,s.z-sin(s.yaw)*v+cos(s.yaw)*out];
  if(logo){const [x,z]=at(stack?u:u-total/2+size*.75);emblem(k,'karya-'+logo,logos[logo],x,stack?y+size*1.9:y,z,size*(stack?2.6:1.5),s.yaw);}
  if(text){const [x,z]=at(stack||!logo?u:u+size*.88);wordmark(k,text,x,y,z,size,s.yaw,color);}
}
function canopy(k,s,{w=12,d=5,y=4.6,color=paint.white,u=0,gap=0}={}){
  const f=k.frame(s.x,s.z,s.yaw);
  w=min(w,s.len);
  f(color,u,y,d/2+gap,w,.6,d);k.frame(s.x,s.z,s.yaw,true)(paint.gold,u,y-.4,d/2+gap,w-1,.14,d-1);
  for(const i of [-1,1])f(color,u+i*(w/2-.6),y/2-.15,d+gap-.6,.5,y-.3,.5);
  f(0x35505e,u,y*.42,.3,w*.7,y*.84,.3);
  f(0xc3beb1,u,.16,d/2+.4,w+2,.32,d+.8);
}
function van(k,x,z,yaw,color,length=5){
  const f=k.frame(x,z,yaw),tall=length>7?2.8:1.9;
  f(color,0,tall/2+.5,0,length,tall,length>7?2.5:1.9);f(0x26333b,0,tall*.68+.5,0,length+.05,tall*.32,(length>7?2.5:1.9)+.06);
  if(k.detail)for(const s of [-1,1])f(0x23282c,s*length*.3,.45,0,.9,.9,2.05);
}
// Rounded corners for an outline.
function soft(path,r,n=4){
  const out=[];
  path.forEach((v,i)=>{
    const a=path[(i+path.length-1)%path.length],b=path[(i+1)%path.length],t=(q,l)=>v.clone().lerp(q,min(.45,l/v.distanceTo(q)));
    const p=t(a,r),q=t(b,r);
    for(let j=0;j<=n;j++){const e=j/n;out.push(new THREE.Vector2((1-e)**2*p.x+2*e*(1-e)*v.x+e*e*q.x,(1-e)**2*p.y+2*e*(1-e)*v.y+e*e*q.y));}
  });
  return out;
}

// ---- parametric office ----
// blocks: [part key or '', y0, y1, facade, roof]; roof is plant, none, solar,
// or a tile colour for a hipped roof. front: world direction of the street side.
const fit={fins:1.05,grid:.95,band:.45,curtain:.35,punched:.35,plain:.3};
function office(k,p,o){
  const dir=local(p,o.front),paths={},bands={};
  for(const [key,y0,y1,look,roof='plant'] of o.blocks){
    const base=key?p.parts[o.id+'_'+key]:p.path,path=look.grow?grow(base,look.grow):base,{band:plain,...style}=look;
    // Letters near the top stand on a solid band.
    const top=(o.signs??[]).filter(t=>(t.on??'')===key&&t.y>y1-5),band=plain??(top.length&&[max(2,...top.map(t=>t.size*1.75)),look.wall??look.trim]);
    bands[key]={y1,h:band?.[0]};
    paths[key||'main']=path;
    const tiled=typeof roof==='number';
    mass(k,path,y0,y1,{...style,parapet:tiled?0:look.parapet??1});
    if(band)mass(k,grow(path,(fit[style.style]??.45)+.1),y1-band[0],y1+.6,{style:'plain',wall:band[1],trim:band[1],roof:style.roof,parapet:0});
    if(tiled)hip(k,span(path),y1+.3,min(7,span(path).d*.3),roof);
    else if(roof==='solar')solar(k,span(path),y1);
    else if(roof==='plant')plantOn(k,path,y1+(band?.6:0));
  }
  const main=paths.main,look=o.blocks.find(b=>!b[0])??o.blocks[0],s=side(main,dir),off=(fit[look[3].style]??.45)+.1;
  for(const t of o.signs??[]){
    const path=paths[t.on??'main'],w=side(path,t.dir?local(p,t.dir):dir);
    const b=bands[t.on??''],style=o.blocks.findLast(v=>v[0]===(t.on??''))[3].style;
    brand(k,w,{...t,out:(fit[style]??.45)+(b.h?.3:.2),...(b.h&&t.y>b.y1-5&&{y:b.y1+.3-b.h/2})});
  }
  if(o.canopy!==false)canopy(k,s,{gap:off-.3,...o.canopy});
  const f=k.frame(s.x,s.z,s.yaw);
  if(o.yard){
    const {d=16,w=s.len,poles=3,trees=0,post,cars=[]}=o.yard,at=(u,v)=>[s.x+cos(s.yaw)*u+sin(s.yaw)*v,s.z-sin(s.yaw)*u+cos(s.yaw)*v];
    f(paint.paving,0,.1,d/2+1,w,.2,d);
    if(poles)flags(k,...at(o.yard.flag??-w*.32,d*.62),poles,10,s.yaw);
    if(k.detail)for(let i=0;i<trees;i++)k.tree(...at(((i+.5)/trees-.5)*w,d-1.5),6.5);
    if(post)guardPost(k,...at(w/2-3,d-2.5),s.yaw);
    cars.forEach(([color,length],i)=>van(k,...at(w*.08+i*3.1,d*.5),s.yaw+PI/2,color,length));
  }
  o.more?.(k,p,{s,f,paths,dir});
}

// ---- landmarks ----
const silver=0xd3dade,skin=0x5f8092;
// Folded sun screens: every other storey shifts by half a bay.
function folds(k,path,y0,y1,{floor=4.2,bay=3,color=silver}={}){
  if(!k.detail){walls(path,(p,q,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let u=-len/2+3;u<len/2;u+=6)f(color,u,(y0+y1)/2,.4,.9,y1-y0,.7);});return;}
  const n=round((y1-y0)/floor);
  walls(path,(p,q,len,x,z,yaw)=>{
    if(len<11)return;
    const f=k.frame(x,z,yaw),m=round(len/bay);
    for(let j=0;j<n;j+=2)for(let i=0;i<m;i++)for(const e of [0,1])if(j+e<n)f(color,((i+.3+e*.4)/m-.5)*len,y0+(j+e+.5)*floor,.42,.5,floor,.7);
  });
}
function telkomHub(k,p){
  const {telkomHub_pod:pod,telkomHub_gmp:gmp,telkomHub_t1:t1,telkomHub_tip:tip}=p.parts,main=grow(p.path,-.4);
  // Podium with a slatted white roof.
  mass(k,pod,0,26,{style:'fins',wall:0xe9ecec,glass:0x5b7886,trim:0xe3e7e7,floor:5,bay:4,roof:0xdfe1dc});
  mass(k,tip,0,26,{style:'curtain',glass:skin,trim:silver,roof:0xcfd3d2});
  const b=span(pod),deck=k.frame(b.x,b.z,b.yaw);
  // Tower 2: eight sides, folded screens and a crown with four peaks.
  mass(k,main,0,198,{style:'curtain',glass:skin,trim:0xb9c5cb,floor:k.detail?8.4:20,bay:6,roof:0xb9bdbc,parapet:0});
  folds(k,main,27,198,{floor:5.7,bay:3.8});
  walls(main,(a,q,len,x,z)=>{
    const low=len>20?206:219,mid=[x,low,z],A=[a.x,198,a.y],B=[q.x,198,q.y],P=[a.x,219.5,a.y],Q=[q.x,219.5,q.y];
    for(const ref of [[0,205,0],[x*3,205,z*3]])poly(k,ref[0]?0x8d9ca4:0xaebcc3,[[x,198,z],B,Q,mid,P,A],ref);
    if(k.detail&&len>20)for(let i=0;i<=12;i++){
      const e=i/12,u=a.x+(q.x-a.x)*e,v=a.y+(q.y-a.y)*e,h=219.5-(1-abs(e*2-1))*(219.5-low);
      k.box(silver,u*1.012,(198+h)/2,v*1.012,.45,h-198,.45);
    }
  });
  k.shape(drum,0xc7cac7,0,199.5,0,33,3,33);k.shape(drum,0xe2e2dc,0,201.1,0,28,.4,28);k.box(0x8f999f,-6,203,3,9,4,14);
  const south=local(p,[.5,.86]),north=[-south[0],-south[1]],east=local(p,[.86,-.5]);
  for(const d of [south,north])brand(k,side(main,d),{logo:'telkom',y:188,size:4.4,text:'Telkom',color:'#e4002b',out:1.1});
  brand(k,side(main,east),{logo:'telkom',y:187,size:7,out:1.1});
  // Tower 1: rounded corners and a stepped parapet.
  const one=soft(t1,7),c=one.reduce((s,v)=>[s[0]+v.x/one.length,s[1]+v.y/one.length],[0,0]);
  mass(k,one,0,98,{style:'curtain',glass:0x55717f,trim:0xc4ced3,floor:k.detail?8.2:20,bay:5,roof:0x6d777b,parapet:0});
  folds(k,soft(t1,7,1),26,98,{floor:6,bay:3.8});
  walls(one,(a,q,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=max(1,round(len/3)),d=(x-c[0])*south[0]+(z-c[1])*south[1];
    for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*len,h=3+((i%3)+1)*1.1+(d<0?1.6:0);f(0xb8c5cb,u,98+h/2,0,len/n-.25,h,.4);}
  });
  k.frame(c[0],c[1],span(t1).yaw)(0x8b979d,0,99.8,0,26,3.6,18);
  brand(k,side(t1,south),{logo:'telkomsel',text:'Telkomsel',color:'#e4002b',y:90,size:3.6,out:1.1});
  // Graha Merah Putih with its round corners and helipad.
  mass(k,gmp,26,72,{style:'band',wall:0xe6e8e4,glass:0x4d6a78,floor:4.1});
  mass(k,gmp,0,26,{style:'grid',wall:0xe6e8e4,glass:0x4d6a78,trim:0xeceeea,floor:5,bay:6,parapet:0});
  const g=span(gmp);helipad(k,g.x,73,g.z,9);
  for(const [a,q] of [[-15,-4],[-13,6],[-6,13]])k.shape(drum,0xe4e5e0,g.x+a,74,g.z+q,4.4,3,4.4);
  mass(k,grow(gmp,.55),67,72.6,{style:'plain',wall:0xe6e8e4,parapet:0});
  brand(k,side(gmp,east),{logo:'telkom',text:'Telkom Indonesia',color:'#e4002b',y:69.8,size:2.6,out:.8});
  // Street front.
  const s=side(pod,south);
  canopy(k,s,{w:26,d:7,y:6,gap:1});brand(k,s,{logo:'telkom',text:'The Telkom Hub',y:20,size:3.2,color:'#e4002b',out:1.35});
  for(let i=-7;i<=7;i++)if(within(pod,...put(b,i*11,8)))deck(0xf4f4ef,i*11,26.9,8,.8,.7,16);
}
function pelindoTower(k,p){
  const {pelindoTower_pod:pod}=p.parts,n=28;
  // A lens-shaped plan that widens like a sail towards the top.
  const lens=(y)=>{const e=(y/104)**1.4,a=36+4.5*e,b=17+1.6*e;return vec(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=cos(t);return [a*Math.sign(c)*abs(c)**1.15-2.2*e,b*sin(t)];}));};
  const levels=k.detail?24:6,H=98,m=k.m;
  for(let j=0;j<levels;j++){
    const y0=j/levels*H,y1=(j+1)/levels*H,A=lens(y0),B=lens(y1);
    walls(A,(a,q,len,x,z,yaw)=>{
      const i=A.indexOf(a),h=A.indexOf(q),at=m.next,f=24/levels;
      m.c.setHex(j<1?0x355263:0x54798d);
      m.vertex(a.x,y0,a.y,i,j*f,1);m.vertex(q.x,y0,q.y,i+2,j*f,1);m.vertex(B[h].x,y1,B[h].y,i+2,(j+1)*f,1);m.vertex(B[i].x,y1,B[i].y,i,(j+1)*f,1);
      m.indices.push(at,at+2,at+1,at,at+3,at+2);
      if(j)k.frame(x,z,yaw)(0xdbe3e6,0,y0,.25,len+.3,k.detail?.75:2.4,.9);
    });
  }
  // The crown: a ribbed shell over the east half, plant room in the west.
  const top=lens(104);
  mass(k,top,H,H+3.4,{style:'plain',wall:0xe3e9eb,roof:0x7f8c93,parapet:0});
  walls(top,(a,q,len,x,z,yaw)=>{const h=2.5+3.6*sin(PI*min(1,max(0,(x+40)/80)));k.frame(x,z,yaw)(0xcfd8dc,0,H+3.4+h/2,-.3,len+.25,h,.7);});
  for(let i=0;i<16;i++){
    const x=2+i*2.25,w=17.5*(1-((x+2)/41)**2)**.55;
    k.box(i%2?0xe6eaea:0xd5dcde,x,H+4.6+2.2*cos(i/16*PI/2),0,2.1,1.2,max(4,w*2-2.4));
  }
  for(let i=0;i<4;i++)k.box(i%2?0x3f6f98:0x9aa5aa,-28+i*8,H+5,(i%2-.5)*7,6.5,3,8);
  for(const s of [1,-1])brand(k,{x:-1,z:s*18.6,yaw:s>0?0:PI,len:46},{logo:'pelindo',text:'PELINDO',color:'#0b5fa8',y:H+1.6,size:3.3,out:.4});
  // Podium car park with a roof garden.
  mass(k,pod,0,20,{style:'fins',wall:0xdfe4e5,glass:0x6d828c,trim:0xc6ced1,floor:3.4,bay:3.4,roof:0xd6d5cb});
  const b=span(pod),f=k.frame(b.x,b.z,b.yaw);
  f(0x57ad6a,0,20.3,-2,92,.5,33);f(0xd9d2c0,0,20.7,-2,92,.35,3);
  if(k.detail){
    for(const [u,v] of [[-34,-12],[-22,8],[-10,-13],[8,9],[20,-12],[34,10]]){const [x,z]=put(b,u,v);k.shape(drum,0xcfd9c4,x,20.7,z,9,.3,9);k.shape(drum,0x3f8f55,x,21,z,6,.5,6);}
    for(let i=0;i<10;i++){const [x,z]=put(b,-42+i*9.4,i%2?-17:13);k.box(0x6b4a33,x,21.6,z,.3,2.4,.3);k.shape(facet,0x4c8a4a,x,23.6,z,3,2.6,3);}
  }
  f(0xeceae2,8,22,11,18,3,6);f(0xeceae2,-34,22,-13,14,3,7);
  const west=side(pod,local(p,[-1,0]));
  brand(k,west,{logo:'pelindo',text:'PELINDO TOWER',color:'#0b5fa8',y:15.5,size:2.6,out:1.2});
  canopy(k,{x:-34,z:9,yaw:-PI/2,len:16},{w:14,d:4,y:6});
}
function sarinah(k,p,o){
  const pod=p.parts.sarinah_pod,west=local(p,[-1,0]),north=local(p,[0,-1]),south=local(p,[0,1]);
  mass(k,pod,0,15,{style:'curtain',wall:0xf0ede4,glass:0x50707b,trim:0xd8d9d3,floor:5,bay:5,roof:0xb9b9b0});
  walls(pod,(a,q,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=max(1,round(len/7.5));
    f(0xefece3,0,13.7,.9,len+1.8,2.8,1.8);
    for(let i=0;i<=n;i++)f(0xe6e2d7,(i/n-.5)*len,6.2,.9,1.1,12.4,1.5);
  });
  mass(k,grow(p.path,1),61.4,66.6,{style:'plain',wall:0xefece2,roof:0x5a70b4,parapet:.6});
  // Office slab: deep concrete grid from 1966 under a blue roof.
  mass(k,p.path,15,66,{style:'grid',wall:0xe9e5da,glass:0x3c5a68,trim:0xefece2,floor:3.7,bay:4.2,roof:0x5a70b4});
  k.box(0xe9e5da,-22,69,0,12,5,16);k.box(0x4a62a8,8,66.6,0,38,.3,36);
  for(const z of [-8,8])k.shape(drum,0xdfe1de,-11,68,z,5,3,5);
  for(const d of [west,south,north])brand(k,side(p.path,d),{text:'SARINAH',logo:'sarinah',color:'#b5172f',y:64,size:3.6,out:1.25});
  const s=side(pod,west);
  brand(k,s,{text:'sarinah',color:'#b5172f',y:13.7,size:2.2,out:2});

  canopy(k,s,{w:12,d:6,y:5.4,gap:2,color:0xb5172f});
}
function posBloc(k,p,o){
  const dir=local(p,o.front),b=span(p.path),end=Math.sign(dir[0]*cos(b.yaw)-dir[1]*sin(b.yaw)),f=k.frame(b.x,b.z,b.yaw),red=0xa9503a;
  const at=(u,v,w,d)=>{const [x,z]=put(b,u*end,v);return {x,z,yaw:b.yaw,w,d};};
  mass(k,p.path,0,11,{style:'punched',wall:0xf4f1e8,glass:paint.darkGlass,floor:5.5,bay:4.4,roof:0xc9c4b9,trim:0xe2dccd,parapet:.8});
  // Post hall: a long nave under glass, tiled wings either side.
  hip(k,at(-6,-21,72,13),11.5,4.6,red,{eave:.6});hip(k,at(-10,20,66,14),11.5,4.6,red,{eave:.6});
  hip(k,at(-8,-1,64,15),12.8,4.4,0xe6e6dd,{eave:0,gable:true});
  k.frame(...put(b,-8*end,-1),b.yaw)(0xe9e4d8,0,12,0,64,1.8,15);
  // Front: two pylons with stepped gables hold a row of tall arched windows.
  const face={x:put(b,b.w/2*end,0)[0],z:put(b,b.w/2*end,0)[1],yaw:b.yaw+end*PI/2,len:b.d},g=k.frame(face.x,face.z,face.yaw);
  for(const s of [-1,1]){
    g(0xf7f4ec,s*21,7.4,-2,14.4,14.8,9);
    for(const [w,y] of [[14.4,15.2],[11,16.4],[7,17.6],[3.4,18.7]])g(0xfbf8f1,s*21,y,-1,w,1.3,7);
    g(0x35505e,s*21,6.6,2.55,4.6,8,.3);
    k.shape(drumSide,0x35505e,...put3(face,s*21,10.6,2.55),4.6,4.6,.3,face.yaw);
    k.shape(drumSide,0xf4eedf,...put3(face,s*21,15.3,2.7),2.6,2.6,.3,face.yaw);
  }
  g(0xf7f4ec,0,6.8,-3,28,13.6,7);g(0xe4ddcc,0,13.9,-2.7,28.6,.9,8);
  for(let i=-2;i<=2;i++){
    g(0x35505e,i*5.2,6,.55,3.5,7.4,.3);k.shape(drumSide,0x35505e,...put3(face,i*5.2,9.7,.55),3.5,3.5,.3,face.yaw);
    if(k.detail){g(0xf4f1e8,i*5.2,6.6,.75,.2,9,.2);g(0xf4f1e8,i*5.2,6.4,.75,3.5,.2,.2);}
  }
  brand(k,face,{text:'POS BLOC',y:12.6,size:1.5,color:'#d2581f',out:.75});
  g(0xd9d3c4,0,.5,3.4,24,1,5);g(0xc6bfae,0,.25,6.3,27,.5,2.6);
  for(const s of [-1,1])van(k,...put(face,s*18,7.5),face.yaw,0xe8672a);
}
const drumSide=new THREE.CylinderGeometry(.5,.5,1,20).rotateX(PI/2);
const put3=(b,u,y,v)=>{const [x,z]=put(b,u,v);return [x,y,z];};
function posIbukota(k,p,o){
  const [q]=[vec([[-73.5,13.3],[-31.7,-42.5],[-7.4,-24.5],[-48.3,32.4]])],oct=vec([[-11.2,-12.4],[9.5,-38.5],[43.9,-42.5],[70.2,-21.6],[73.5,11.4],[53.8,37.9],[19.2,42.5],[-7.1,21.6]]);
  const look={style:'grid',wall:0xe3ddcf,glass:0x3f5963,trim:0xeae5d8,floor:4.6,bay:5.6};
  mass(k,q,0,27,{...look,roof:0x66816b});
  // Octagonal hall with an overhanging top storey round an open court.
  mass(k,grow(oct,-4),0,8,{...look,style:'curtain',trim:0xcfc9ba,roof:0x9aa08c,parapet:0});
  mass(k,oct,8,23,{...look,roof:0x99a17c});
  mass(k,grow(oct,.9),20.6,24.2,{style:'plain',wall:0xefeadd,trim:0xefeadd,roof:0x99a17c,parapet:.8});
  const cx=31.4,cz=0;
  k.shape(facet,0xb9b5a4,cx,25.6,cz,36,3,36,PI/8);k.shape(facet,0x2a353a,cx,27.2,cz,21,.3,21,PI/8);
  if(k.detail)for(let i=0;i<8;i++){const t=(i+.5)*PI/4;k.box(0xdad5c6,cx+cos(t)*15,27.4,cz+sin(t)*15,2.4,1.4,2.4);}
  k.frame(-17,-3,.6)(0xdad5c6,0,14,0,14,5,6);
  mass(k,p.parts.posIbukota_side,0,14,{style:'band',wall:0xe3ddcf,glass:0x4c6a76,roof:0x8d8f84});plantOn(k,p.parts.posIbukota_side,14);
  const s=side(oct,local(p,o.front));mass(k,grow(q,1.1),22.4,27.6,{style:'plain',wall:0xeae5d8,roof:0x66816b,parapet:.5});
  brand(k,s,{logo:'pos',text:'POS INDONESIA',color:'#f26b21',y:22.4,size:2.1,out:1.3});
  canopy(k,s,{w:18,d:8,y:5.6,color:0xe9e4d6});
  brand(k,side(q,local(p,[.24,-.97])),{logo:'pos',text:'posind',color:'#f26b21',y:25,size:2.4,out:1.35});
}
function waskita(k,p,o){
  const {waskita_tip:tip,waskita_west:west}=p.parts,dir=local(p,o.front),white=0xf1f2ef;
  mass(k,west,0,44,{style:'band',wall:0xe9e8e2,glass:0x4a6d80,floor:4,roof:0xc9c8c0});
  const w=span(west);hip(k,{x:w.x-4,z:w.z,yaw:w.yaw,w:20,d:15},47,3.4,0xb9674f,{eave:.4});k.frame(w.x-4,w.z,w.yaw)(0xe6e2d8,0,46,0,19,4,14);
  // A white sail leans down towards the toll road in one sweep.
  const {m}=k,x0=-46,x1=40,n=k.detail?14:7,X=i=>x0+(x1-x0)*i/n,top=x=>{const t=(x-x0)/(x1-x0);return 58-42*t**1.35;};
  const half=x=>x>18?5:7.5,mid=x=>x>18?-2.4:0;
  const quad=(q,color,code=0)=>{
    m.c.setHex(color);
    const at=m.next;for(const [x,y,z] of q)m.vertex(x,y,z,x/4,y/3.9,code);
    m.indices.push(at,at+1,at+2,at,at+2,at+3);
  };
  for(let i=0;i<n;i++){
    const a=X(i),b=X(i+1),c=(a+b)/2,h=half(c),z=mid(c);
    quad([[a,0,z+h],[b,0,z+h],[b,top(b),z+h],[a,top(a),z+h]],0x4d7386,1);
    quad([[b,0,z-h],[a,0,z-h],[a,top(a),z-h],[b,top(b),z-h]],0x4d7386,1);
    quad([[a,top(a),z+h+.7],[b,top(b),z+h+.7],[b,top(b),z-h-.7],[a,top(a),z-h-.7]],0xfafaf6);
    // The thick white rim follows the slope on both sides.
    for(const e of [1,-1]){
      const o=z+e*(h+.7),q=[[a,top(a)-2,o],[b,top(b)-2,o],[b,top(b),o],[a,top(a),o]];
      quad(e>0?q:q.reverse(),0xfafaf6);
    }
  }
  const end=k.frame(0,0,0);
  end(white,x0-.4,top(x0)/2,0,1,top(x0),16.4);end(white,x1+.3,top(x1)/2,-2.4,1,top(x1),11.4);end(white,18.1,top(18)/2,0,.8,top(18),16.2);
  for(let y=4;y<56;y+=k.detail?3.9:11.7){
    const reach=x0+(x1-x0)*((58-y)/42)**(1/1.35);
    for(const [from,to,h,z] of [[x0,Math.min(18,reach),7.5,0],[18,Math.min(x1,reach),5,-2.4]])
      if(to-from>1)end(white,(from+to)/2,y,z,to-from,k.detail?1.4:4.6,h*2+.6);
  }
  const s={x:-12,z:dir[1]>0?7.5:-7.5,yaw:dir[1]>0?0:PI,len:40};
  k.frame(-34,s.z,s.yaw)(white,0,47,.6,22,6,1);
  brand(k,{...s,x:-34},{logo:'waskita',text:'WASKITA',color:'#0f4d92',y:47,size:3,out:1.35});
  brand(k,side(west,dir),{logo:'waskita',text:'Waskita Heritage',color:'#0f4d92',y:41.9,size:2,out:.75});
  mass(k,grow(west,.55),40,44.6,{style:'plain',wall:0xe9e8e2,roof:0xc9c8c0,parapet:0});
  canopy(k,{...s,x:-20},{w:18,d:6,y:5,gap:.8});
}
function wika(k,p,o){
  const {wika_one:one,wika_two:two}=p.parts,dir=local(p,o.front),b=span(one),f=k.frame(b.x,b.z,b.yaw);
  mass(k,p.path,0,10,{style:'grid',wall:0xe7e8e5,glass:0x476a7a,trim:0xf0f0ec,floor:5,bay:6,roof:0xbfc1bb});
  // WIKA Tower 1: a glass block with a slanted glass crown.
  mass(k,one,10,50,{style:'curtain',glass:0x4f8a99,trim:0xdfe7e8,floor:4,bay:4,roof:0x8fa59f,parapet:0});
  const u=k.frame(b.x,b.z,b.yaw),sgn=Math.sign((sin(b.yaw)*dir[0]+cos(b.yaw)*dir[1])||1),P=(x,y,z)=>put3(b,x,y,z);
  const a=b.w/2,c=b.d/2,ref=[b.x,52,b.z];
  const up=Math.sign(dir[0]*cos(b.yaw)-dir[1]*sin(b.yaw));
  poly(k,0x6fa5b1,[P(-a*up,51,-c),P(-a*up,51,c),P(a*up,60,c),P(a*up,60,-c)]);
  for(const s of [-1,1])poly(k,0xe6ebeb,[P(-a*up,50,s*c),P(a*up,50,s*c),P(a*up,60,s*c),P(-a*up,51,s*c)],ref);
  poly(k,0x5f98a6,[P(a*up,50,-c),P(a*up,50,c),P(a*up,60,c),P(a*up,60,-c)],ref);poly(k,0x5f98a6,[P(-a*up,50,-c),P(-a*up,50,c),P(-a*up,51,c),P(-a*up,51,-c)],ref);
  if(k.detail)for(let i=1;i<12;i++){const e=i/12;k.beam(0xe9eeee,P((-a+2*a*e)*up,51.2+9*e,-c),P((-a+2*a*e)*up,51.2+9*e,c),.16);}
  // WIKA Tower 2: a solid white slab behind it.
  mass(k,grow(two,.55),41,46.6,{style:'plain',wall:0xf0f0ec,roof:0xb7bab5,parapet:0});mass(k,two,10,46,{style:'band',wall:0xf0f0ec,glass:0x47697a,floor:4,roof:0xb7bab5});plantOn(k,two,46);
  brand(k,side(one,dir),{logo:'wika',text:'WIKA',color:'#ffffff',y:55.5,size:3.6,out:.4});
  brand(k,side(two,dir),{logo:'wika',text:'WIKA',color:'#0067b1',y:43.8,size:2,out:.8});
  brand(k,side(two,local(p,[.3,.95])),{logo:'wika',text:'WIKA',color:'#0067b1',y:43.8,size:2.8,out:.8});
  mass(k,grow(p.path,1),7.6,10.6,{style:'plain',wall:0xf0f0ec,roof:0xbfc1bb,parapet:0});
  const s=side(p.path,dir);brand(k,s,{text:'WIJAYA KARYA',color:'#0067b1',y:9.1,size:1.5,out:1.25});canopy(k,s,{w:18,d:5,y:5,gap:.8});
}
function airnav(k,p,o){
  const {airnav_hall:hall,airnav_back:back,airnav_west:west}=p.parts,dir=local(p,o.front);
  const look={style:'band',wall:0xf6f6f2,glass:0x47687a,floor:4.2,roof:0x9ba2a2};
  mass(k,p.path,0,17,look);mass(k,grow(p.path,1.5),17.2,19,{style:'plain',wall:0xffffff,roof:0xf2f2ee,parapet:0});
  mass(k,grow(p.path,-4.5),19,21,{style:'plain',wall:0x9aa4a8,roof:0x6e797e,parapet:0});
  for(const [path,h] of [[west,13],[back,13]]){
    mass(k,path,0,h,look);mass(k,grow(path,1.2),h+.2,h+1.6,{style:'plain',wall:0xffffff,roof:0xf0f0ec,parapet:0});
    mass(k,grow(path,-3.5),h+1.6,h+3,{style:'plain',wall:0x9aa4a8,roof:0x7b868a,parapet:0});
  }
  // Operations hall under a shallow standing-seam shell.
  mass(k,hall,0,11,{style:'fins',wall:0xe9e9e4,glass:0x4d6b79,trim:0xdfe1dd,floor:5.5,bay:5,roof:0xb4b6b3,parapet:0});
  const c=span(hall);
  for(let i=0;i<5;i++)mass(k,grow(hall,.8-i*3.2),11+i*.85,11.9+i*.85,{style:'plain',wall:0xc4c6c3,roof:i%2?0xbdbfbc:0xb2b4b1,parapet:0});
  k.box(0xf2f2ee,-65,4.4,8,28,.5,4.4);
  for(const x of [-76,-66,-56])k.box(0xe6e6e0,x,2.1,8,.5,4.2,.5);
  const s=side(p.path,dir);
  mass(k,grow(p.path,.6),13,17,{style:'plain',wall:0xf6f6f2,parapet:0});
  brand(k,s,{logo:'airnav',text:'AirNav',color:'#0a5ca8',y:15,size:2.6,out:.85});
  canopy(k,s,{w:16,d:7,y:5.6,gap:.4});flags(k,...put({...s},-16,16),5,12,s.yaw);
  k.shape(drum,0x7ba75a,...put3(s,4,.2,24),26,.35,16);
  brand(k,side(west,local(p,[-.7,-.7])),{logo:'airnav',text:'AirNav Indonesia',color:'#0a5ca8',y:10.6,size:1.7,out:.6});
}
function pelindo2(k,p,o){
  const {pelindo2_museum:museum,pelindo2_mid:mid,pelindo2_gap:gap,pelindo2_long:long}=p.parts,north=local(p,[0,-1]);
  const look={style:'band',wall:0xf0efe9,glass:0x3f6b80,floor:4};
  mass(k,p.path,0,29,look);plantOn(k,p.path,29);mass(k,grow(p.path,.7),26,30,{style:'plain',wall:0xf6f6f2,roof:0xb9bcb8,parapet:0});
  mass(k,mid,0,21,{...look,wall:0xe4e2da});plantOn(k,mid,21);mass(k,gap,0,17,{...look,style:'curtain',trim:0xd9dcda});
  mass(k,long,0,15,{...look,style:'grid',trim:0xf3f2ec,bay:5});
  const l=span(long);for(let i=0;i<3;i++)k.frame(l.x,l.z,l.yaw)(i%2?0xf4f4ef:0xe4e5e0,0,15.6+i*.7,0,l.w,.7,l.d-i*4.6);
  // Museum Maritim: the harbour office of the sixties under a long dark roof.
  mass(k,museum,0,9.4,{style:'punched',wall:0xf3f0e6,glass:paint.darkGlass,trim:0xd9d2c2,floor:4.7,bay:3.6,parapet:0});
  const b=span(museum);hip(k,{...b,w:b.w-1,d:16},9.8,5,0x4c4f4c,{eave:2.4});
  const s=side(museum,local(p,[0,1])),t=side(museum,north);
  k.frame(t.x,t.z,t.yaw)(0xf3f0e6,0,8.2,.2,40,1.9,.3);
  brand(k,t,{text:'MUSEUM MARITIM INDONESIA',color:'#123f7c',y:8.2,size:1.25,out:.55});
  const g=k.frame(t.x,t.z,t.yaw);
  g(0xf6f3ea,0,5.6,3,13,.7,6);for(const u of [-5.6,-1.9,1.9,5.6])g(0xffffff,u,2.7,5.4,.6,5.2,.6);
  g(0x7aa35a,0,.12,17,66,.24,18);g(paint.paving,0,.2,17,7,.3,18);
  // Anchor on the lawn.
  if(k.detail){const a=k.frame(...put(t,16,17),t.yaw);a(0x2f3b42,0,2.6,0,.5,4.4,.5);a(0x2f3b42,0,4.3,0,2.4,.4,.4);a(0x2f3b42,0,.7,0,3.4,.6,.5);for(const u of [-1.7,1.7])a(0x2f3b42,u,1.2,0,.5,1.2,.5);}
  const f=side(p.path,north);
  brand(k,f,{logo:'pelindo',text:'PELINDO',color:'#0b5fa8',y:28,size:2.6,out:.95});
  brand(k,side(p.path,local(p,[0,1])),{logo:'pelindo',text:'PELINDO',color:'#0b5fa8',y:28,size:2.4,out:.95});
  brand(k,side(long,local(p,[0,1])),{logo:'pelindo',text:'Pelindo Regional 2',color:'#0b5fa8',y:13.3,size:2,out:.95});
  canopy(k,f,{w:9,d:4,y:4.6});flags(k,...put(t,-18,16),3,12,t.yaw);
}
// Star-shaped folded roof of the Jasa Marga hall.
function star(k,b,y,r,rise){
  const n=24,at=i=>{const t=i/n*2*PI,q=i%2?r*.62:r;return [b.x+cos(t)*q,i%2?y+rise*.12:y+.4,b.z+sin(t)*q];};
  for(let i=0;i<n;i++)poly(k,i%2?0xc8cac5:0xaeb2af,[at(i),at(i+1),[b.x,y+rise,b.z]],[b.x,y-6,b.z]);
}

// ---- every office ----
const wt=paint.white,cr=paint.cream,blue=paint.blueGlass,dk=paint.darkGlass,tile=0xa5523a,brick=0x7a4636;
const E=[1,0],N=[0,-1],S=[0,1],W=[-1,0];
const sign=(logo,text,color,y,size=2.4,more={})=>({logo,text,color,y,size,...more});
const list=[
  {id:'telkomHub',name:'The Telkom Hub · Gatot Subroto',front:[.5,.86],h:222,draw:telkomHub,parts:['pod','gmp','t1','tip'],alias:['Telkom Landmark Tower','Menara Telkom Landmark','Telkom Indonesia','The Telkom Hub','Graha Merah Putih','Telkomsel']},
  {id:'multimedia',view:{bearing:158,pitch:30},name:'Menara Multimedia Telkom · Kebon Sirih',front:S,blocks:[['',0,9,{style:'curtain',glass:dk,trim:0xcfcabd,floor:4.5,bay:4,parapet:0},'none'],
    ['',9,84,{style:'band',wall:0xe7dfcd,glass:0x3b5866,floor:4,band:[4.6,0xece5d5],roof:0xcfc7b4}],['back',0,14,{style:'band',wall:0xe7dfcd,glass:0x3b5866,roof:0xb9b3a4}]],
    signs:[sign('telkom','Telkom','#e4002b',82,3.4,{out:.75}),sign('telkom','Telkom','#e4002b',82,3.4,{out:.75,dir:N}),sign(null,'MENARA MULTIMEDIA','#5b4b36',7.6,1.2,{out:.6})],canopy:{w:16,d:7,y:5.4},yard:{d:17,poles:3},
    more(k,p,{paths}){for(const s of [E]){const e=side(paths.main,local(p,s)),f=k.frame(e.x,e.z,e.yaw);f(0xf4f1e8,0,44,.7,6,82,1);}}},
  {id:'telkomGambir',name:'STO Telkom Gambir · Medan Merdeka Selatan',front:N,blocks:[['',0,26,{style:'grid',wall:0xd9d4c6,glass:0x44606c,trim:0xddd8cb,floor:3.8,bay:5,roof:0x8f8f86}],['back',0,9,{style:'punched',wall:0xe0dbcd},0xa79f93]],
    signs:[sign('telkom','Telkom Indonesia','#e4002b',24,2.5)],canopy:{w:18,d:6,y:5},
    more(k,p){
      const b=span(p.path),f=k.frame(b.x,b.z,b.yaw);
      // Light well, cooling towers and microwave mast on the exchange roof.
      f(0x2f3d44,-8,26.3,2,20,.3,13);f(0xe6e1d5,-8,27.6,-14,22,3,10);f(0xe6e1d5,-8,27.6,18,22,3,9);
      for(let i=0;i<7;i++)k.shape(drum,0xe4e4de,...put3(b,18+(i%2)*4,27.6,-15+i*3.4),3.6,2.6,3.6);
      if(k.detail){for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.beam(i4(u),put3(b,-28+u*3,26,-20+v*3),put3(b,-28+u*.6,56,-20+v*.6),.22);for(let i=0;i<8;i++)k.frame(...put(b,-28,-20),b.yaw)(i%2?0xf2f0ea:0xc8332f,0,28+i*3.6,0,6-i*.62,.35,6-i*.62);for(const y of [44,50])k.shape(drumSide,0xf2f2ee,...put3(b,-28,y,-17),2.6,2.6,.6,b.yaw);}
    },h:58,alias:['Telkom STO Gambir','Telkom']},
  {id:'telkomPriok',name:'Telkom Witel Jakarta Utara · Yos Sudarso',front:E,blocks:[['',0,24,{style:'band',wall:0xecebe5,glass:0x46697a,floor:4,band:[3.2,0xf4f4f0]},'none']],
    signs:[sign('telkom','Telkom','#e4002b',22.4,2.3,{out:.8})],yard:{d:9,poles:3,trees:4},
    more(k){hip(k,{x:-6,z:0,yaw:PI/2,w:44,d:25},25.2,6,0xc4c5c0,{eave:0});k.box(0x37434a,12.6,24.9,0,11,.5,36);for(const z of [-20,20])k.box(0xf1f0ea,12.5,26,z,12,3,4.6);k.box(0xb0513c,16,25.6,0,3,.8,22);},alias:['PT Telkom Jakarta Utara','Telkomsel','Telkom','Telkom Witel Jakarta Utara']},
  {id:'telkomBogor',name:'Telkom Bogor · Pajajaran',front:[.97,.26],blocks:[['',0,24,{style:'curtain',glass:0x5b7f92,trim:0xdfe3e2,floor:4,bay:4,band:[3,0xf0f0ec]}],['opmc',0,22,{style:'grid',wall:0xc6c0b2,glass:0x445c67,trim:0xcfc9bb,floor:4,bay:5}]],
    signs:[sign('telkom','Telkom Indonesia','#e4002b',23,2.2,{out:.7}),sign('telkom','OPMC','#e4002b',19.6,1.8,{on:'opmc',out:1})],canopy:{w:20,d:6},yard:{d:13,poles:3,trees:5},
    more(k,p){const b=span(p.path),f=k.frame(b.x,b.z,b.yaw);f(0xf4f4f0,-8,13,b.d/2+1.2,26,.9,2.4);f(0xe8ebea,26,28,0,1.4,8,16);f(0xe8ebea,20,27,0,1.2,6,14);},alias:['Telkom Center','Gedung OPMC PT TELKOM PAJAJARAN BOGOR','Gedung OPMC Kota Bogor','Pusat Pemeliharaan Jaringan Kabel Telkom']},
  {id:'telkomCibinong',name:'Telkom Cibinong · Tegar Beriman',front:[.5,-.87],blocks:[['',0,12,{style:'band',wall:0xeceae2,glass:0x47687a,floor:4},0xa8483e]],signs:[sign('telkom','Telkom Indonesia','#e4002b',10.6,1.6)],
    yard:{d:12,poles:3,trees:4},alias:['Kantor Telkom','Plaza Telkom Cibinong']},
  {id:'telkomCempaka',name:'Telkom OPMC · Cempaka Putih',front:[-.39,-.92],blocks:[['',0,22,{style:'band',wall:0xe5e2d8,glass:0x44606c,floor:4,band:[2.6,0xefede5]}],['mid',0,14,{style:'punched',wall:0xdedacf},0x7f9296],['sto',0,17,{style:'punched',wall:0xd9d5c9,floor:5.6}],['strip',0,10,{style:'band',wall:0xe2ded2}]],
    signs:[sign('telkom','Telkom Indonesia','#e4002b',21,2,{out:.7})],yard:{d:10,poles:3},alias:['Gedung Opmc Telkom','TelkoMedika Head Office']},
  {id:'telkomSlipi',name:'Telkom Slipi · Letjen S. Parman',front:[.73,.68],blocks:[['',0,22,{style:'band',wall:0xf0efe9,glass:0x456676,floor:4,band:[2.6,0xf6f6f2]}],['sto',0,12,{style:'grid',wall:0xd8d4c8,glass:0x4a626c,trim:0xdedacf,floor:4,bay:5}]],
    signs:[sign('telkom','Telkom','#e4002b',20.8,2.2,{out:.7}),sign('telkom','Telkom Akses','#e4002b',10,1.5,{on:'sto',out:1,dir:[.7,.72]})],yard:{d:8,poles:0},alias:['PT Telkom Indonesia','Telkom Indonesia','PT. Telkom Akses','Yakes Telkom Slipi']},
  {id:'telkomTangerang',name:'Plasa Telkom Tangerang · KS Tubun',front:N,blocks:[['',0,9,{style:'band',wall:0xe9e7df,glass:0x4a6c7c,floor:4.5,roof:0xa7aeb8}]],signs:[sign('telkom','Plasa Telkom','#e4002b',8,1.4)],
    yard:{d:9,poles:2},more(k){mast(k,-24,-4,44);},h:52,pad:20,alias:['Plasa Telkom','Telkom Indonesia STO & OPMC Pasar Baru']},
  {id:'telkomBekasi',name:'STO Telkom Bekasi · Bekasi Timur',front:[.6,-.8],blocks:[['',0,12,{style:'punched',wall:0xe4e1d7,floor:4},0xb9b4a5]],signs:[sign('telkom','Telkom','#e4002b',10.7,1.8)],canopy:{w:9,d:3.4},alias:['Telkom Sto Bekasi']},

  {id:'pelindoTower',name:'Pelindo Tower · Yos Sudarso',front:[-.9,-.44],h:112,draw:pelindoTower,parts:['pod'],alias:['Pelindo','Pelindo Tower']},
  {id:'pelindo2',name:'Pelindo Regional 2 dan Museum Maritim · Tanjung Priok',front:[.5,-.86],h:38,draw:pelindo2,parts:['museum','mid','gap','long'],alias:['IPC','Pelindo','Museum Maritim Indonesia','Kantor Pusat Pelindo II Jakarta','PT Pelabuhan Indonesia - Head Office']},

  {id:'garudaCity',name:'Garuda City Center · Bandara Soekarno-Hatta',front:[-.42,-.91],blocks:[['',0,19,{style:'band',wall:0xefeee8,glass:0x3e6880,floor:3.8,roof:0xc3bfb4},'none']],
    signs:[sign('garuda','Garuda Indonesia','#0a4a7a',17.2,2.8,{out:.7})],canopy:{w:20,d:9,y:5.6},yard:{d:18,poles:5,w:46},
    more(k,p){
      // Roofs step up round a glazed atrium.
      mass(k,rect(-38,5,17,42),19,23,{style:'band',wall:0xe6e4dc,roof:0xb7b2a6});mass(k,rect(1,9,26,24),19,27,{style:'band',wall:0xf1f0ea,glass:0x3e6880,floor:4,roof:0xbdb9ad});
      mass(k,rect(22,16,20,12),19,24,{style:'band',wall:0xeceae3,roof:0xa9adac});mass(k,rect(-3,-24,48,8),19,23.4,{style:'plain',wall:0xf3f2ed,roof:0xd9d5ca});
      k.box(0x35556a,-19,19.6,-8,15,1.2,14);k.box(0x35556a,12,19.6,-10,22,1.2,9);
      plant(k,2,10,27,12,7);
    },h:36,alias:['Garuda Indonesia','Garuda City Centre']},
  {id:'garudaOps',name:'Garuda Operation Center · Bandara Soekarno-Hatta',front:[-.37,-.93],blocks:[['',0,13,{style:'band',wall:0xeeede6,glass:0x3e6880,floor:4,roof:0x7f9c98},'solar'],['wing',0,11,{style:'band',wall:0xe7e5dc,floor:3.7,roof:0xa9aaa4}],['west',0,12,{style:'band',wall:0xeeede6,glass:0x3e6880,floor:4,roof:0x7f9c98}],['dorm',0,14,{style:'punched',wall:0xe9e7df,floor:3.5,roof:0x8fa19c}]],
    signs:[sign('garuda','Garuda Indonesia','#0a4a7a',11.6,1.9),sign('garuda','Operation Center','#0a4a7a',10.6,1.5,{on:'west'})],canopy:{w:12,d:4},more(k,p){
      // Retired narrow-body beside the entrance.
      const [x,z]=spot(p,-21085,-5517);plane(k,x,z,1.2);
    },alias:['Garuda Operation & Crew Center','Garuda Operation Center','Asosiasi Pilot Garuda']},
  {id:'garudaTraining',name:'Garuda Indonesia Training Center · Duri Kosambi',front:[-1,.1],blocks:[['',0,24,{style:'fins',wall:0xf0f1ef,glass:0x5b83a6,trim:0xe9ecee,floor:4,bay:4,band:[3.4,0x2f5f96]},'none'],['a',0,9,{style:'punched',wall:0xf0ebdd,parapet:0,floor:4.5},0xb4553a],['b',0,9,{style:'punched',wall:0xf0ebdd,floor:4.5},0xb4553a],
    ['c',0,8,{style:'punched',wall:0xf0ebdd,floor:4,roof:0xb4553a},'none'],['hangar',0,13,{style:'grid',wall:0xe2ddd0,trim:0xe6e2d6,floor:6.5,bay:8,roof:0xc4b59f},'none'],['pool',0,12,{style:'band',wall:0xf4f4f0,floor:6,roof:0xf0f0ec},'none']],
    signs:[sign('garuda','Garuda Indonesia','#ffffff',23,2,{out:1.35}),sign('garuda','Training Center','#0a4a7a',11,1.8,{on:'hangar',dir:[-.55,-.83],out:1.2})],canopy:{w:12,d:5},
    more(k,p){
      const t=span(p.path);hip(k,{...t,w:20,d:15,x:t.x+4,z:t.z},27,4,0xb4553a,{eave:.6});k.frame(t.x+4,t.z,t.yaw)(0xf0f1ef,0,25.8,0,19,2.4,14);
      const h=span(p.parts.garudaTraining_hangar),f=k.frame(h.x,h.z,h.yaw);for(let i=0;i<5;i++)f(0xb9a88f,12,13.4+i*.55,-1,100,.55,28-i*5.4);
      const q=span(p.parts.garudaTraining_pool),g=k.frame(q.x,q.z,q.yaw);for(let i=0;i<4;i++)g(0xf6f6f2,0,12.5+i*.6,0,q.w-i*4,.6,q.d-3-i*9);
      const c=p.parts.garudaTraining_c,b=span(c);k.frame(b.x,b.z,b.yaw);
    },alias:['Garuda Indonesia Training Center']},
  {id:'garudaMerdeka',name:'Garuda Indonesia · Kebon Sirih',front:S,blocks:[['',0,9.6,{style:'punched',wall:0xf3eee2,glass:dk,floor:4.8,bay:3.6,trim:0xddd5c4,parapet:.6,roof:0x9c4a3a},'none']],
    signs:[sign('garuda','Garuda Indonesia','#0a4a7a',8.6,1.2)],canopy:{w:9,d:5,y:4.4,color:0xf6f1e5},yard:{d:12,poles:3,w:18},
    more(k){
      hip(k,{x:-1.6,z:-6,yaw:0,w:37,d:18.6},10,5.2,0x9c4a3a);hip(k,{x:8.6,z:11,yaw:0,w:22,d:8.4},10,3,0x9c4a3a);
    },alias:['Garuda Indonesia','Gedung Dewan Komisaris Garuda Indonesia']},
  {id:'garudaKemayoran',name:'Gedung Garuda · Gunung Sahari',front:[-.97,-.26],blocks:[['',0,18,{style:'punched',wall:0xb9cbd3,glass:0x2f5268,floor:4,bay:3.2,trim:0xdde6e9,band:[2.6,0xe9eef0]}]],
    signs:[sign('garuda','Garuda','#0a4a7a',17.2,1.8,{out:.65}),sign('garuda','Garuda Indonesia','#0a4a7a',17.2,1.9,{dir:S,out:.65})],canopy:{w:10,d:5},alias:['Gedung Garuda Indonesia','Garuda Indonesia Service Center','Garuda Indonesia']},

  {id:'kaiJuanda',name:'KAI Jakarta Railway Center · Juanda',front:S,blocks:[['',0,26,{style:'grid',wall:0xf3efe4,glass:0x3f5c68,trim:0xf6f3ea,floor:3.9,bay:4.2,parapet:.6},'none']],
    signs:[sign('kai','JAKARTA RAILWAY CENTER','#2d2a70',24.6,1.7),sign('kai','KAI','#2d2a70',7.4,1.8)],canopy:{w:13,d:5},yard:{d:9,poles:3,w:34},
    more(k,p){hip(k,{x:0,z:0,yaw:0,w:34,d:15},27,4.6,0xc96a3c,{eave:.8});k.box(0xf3efe4,0,26.4,0,34,1.2,15);for(const s of [-1,1]){k.box(0xf6f3ea,s*21,28,0,7,4,15);solar(k,{x:s*8,z:0,yaw:0,w:12,d:12},28.2,.8);}},alias:['KAI Jakarta Railway Center']},
  {id:'ap1Kemayoran',name:'Gedung Angkasa Pura · Kemayoran',front:[-.81,-.58],blocks:[['',0,30,{style:'band',wall:0xe9e8e1,glass:0x47697a,floor:4,band:[3,0xf1f0ea],roof:0x9aa392}],['hall',0,14,{style:'punched',wall:0xe9e4d8,floor:4.6},0xa34a45]],
    signs:[sign('injourney','InJourney Airports','#5b3e96',29,1.8,{out:.7}),sign('injourney','Angkasa Pura','#5b3e96',29,2.4,{out:.7,dir:[-.58,.81]})],yard:{d:9,poles:3},alias:['PT. Angkasa Pura I (Persero)','Gedung Angkasa Pura1 Jl Mer']},
  {id:'injourneyCgk',name:'InJourney Airports · Bandara Soekarno-Hatta',front:[.35,.94],blocks:[['',0,13,{style:'grid',wall:0xf0e9da,glass:0x3f5c68,trim:0xf3ede0,floor:4.2,bay:5,parapet:.6,roof:0xb9b5a8},'none'],['back',0,13,{style:'grid',wall:0xf0e9da,glass:0x3f5c68,trim:0xf3ede0,floor:4.2,bay:5},'none']],
    signs:[sign('injourney','InJourney Airports','#5b3e96',11.6,2,{out:1})],canopy:{w:16,d:7},yard:{d:12,poles:5,trees:5},
    more(k,p){
      // Four tiled ridges enclose the court, as on the terminals next door.
      for(const path of [p.path,p.parts.injourneyCgk_back]){const b=span(path),w=9;
        for(const s of [-1,1]){hip(k,{...b,...xz(put(b,0,s*(b.d-w)/2)),d:w},13.6,3.6,0xc9653f,{eave:.7});if(path===p.path)hip(k,{...b,...xz(put(b,s*(b.w-w)/2,0)),yaw:b.yaw+PI/2,w:b.d-w,d:w},13.6,3.6,0xc9653f,{eave:.7});}}
      const b=span(p.path);solar(k,{...b,...xz(put(b,0,0)),w:18,d:16},13.2,.8);
    },alias:['InJourney Airports','PT Angkasa Pura II Kantor Pusat Gedung 600']},
  {id:'airnav',name:'AirNav Indonesia · Tangerang',front:S,h:24,pad:34,draw:airnav,parts:['hall','back','west'],alias:['AirNav Indonesia']},

  {id:'jasaMarga',name:'Jasa Marga Kantor Pusat · Plaza Tol TMII',front:[.92,-.39],blocks:[['',0,23,{style:'curtain',glass:0x4a7388,trim:0xdfe3e4,floor:4.4,bay:4,band:[3.2,0xeff1f0],roof:0x6f8794},'none'],['link',0,12,{style:'curtain',glass:0x5b8296,trim:0xe6e9e8,roof:0x8298a4},'none'],
    ['north',0,19,{style:'band',wall:0xecebe4,glass:0x446a80,floor:4,roof:0x4f6f8e},'none'],['hall',0,8,{style:'grid',wall:0xe6e2d6,glass:0x54727e,trim:0xece8dc,floor:4,bay:6,roof:0x5f6d5c},'none'],['south',0,19,{style:'band',wall:0xe9e8e1,glass:0x446a80,floor:4,roof:0x6a7f8e}]],
    signs:[sign('jasamarga','JASA MARGA','#173f8a',21.8,2.7,{out:.75}),sign('jasamarga','Jasa Marga','#173f8a',17,2.3,{on:'north'}),sign('jasamarga','JASA MARGA','#173f8a',21.8,2.4,{out:.75,dir:[-.92,.39]})],canopy:{w:18,d:6},
    more(k,p){
      const b=span(p.path),f=k.frame(b.x,b.z,b.yaw);f(0x27343c,0,24.1,0,26,.3,8);solar(k,b,23.6,.86);
      for(const s of [-1,1])f(0xe9ecec,0,25,s*5,28,2,1.4);
      const n=span(p.parts.jasaMarga_north);for(let i=0;i<4;i++)k.frame(...put(n,1,0),n.yaw)(i%2?0x547594:0x4a6a89,0,19.5+i*.7,0,60,.7,18-i*4.4);
      star(k,span(p.parts.jasaMarga_hall),9.2,18,7);
    },h:34,alias:['Kantor Pusat PT. Jasa Marga, Tamini, Jakarta','Jasa Marga','Jasa Marga Learning Institute']},
  {id:'jmCililitan',name:'Jasa Marga Metropolitan · Plaza Tol Cililitan',front:E,blocks:[['',0,12.4,{style:'band',wall:0xece9df,glass:0x47687a,floor:4.1},0x8e4a3c]],signs:[sign('jasamarga','JASA MARGA','#173f8a',11,1.8)],canopy:{w:10,d:3},alias:['Jasamarga Metropolitan Tollroad','@jasa marga CILILITAN CTC']},

  {id:'waskita',name:'Waskita Heritage · Cawang',front:[.2,.98],h:62,draw:waskita,parts:['tip','west'],alias:['Waskita Heritage','PT Waskita Karya','PT Waskita Beton Precast Tbk','Waskita Beton Precast']},
  {id:'waskitaRajawali',name:'Waskita Rajawali Tower · MT Haryono',front:[-.28,.96],blocks:[['',0,59,{style:'curtain',glass:0x365466,trim:0xaebbc1,floor:3.8,bay:4,roof:0xc4c3ba},'none']],
    signs:[],canopy:{w:18,d:6},yard:{d:9,poles:3},
    more(k,p,{s,dir}){
      const f=k.frame(0,0,dir[1]>0?0:PI);
      // White frame round the tall west part, garden terrace on the east.
      f(0xf0f0ec,-9.8,32,17.9,1.6,62,1.4);f(0xf0f0ec,-29.4,32,17.9,1.6,62,1.4);f(0xf0f0ec,-19.6,61,17.9,21,4.4,1.4);
      f(0xf0f0ec,29.4,30,17.9,1.4,60,1.2);f(0xf0f0ec,-19.6,60.6,0,20,3,35);f(0x9aa5aa,-2,62,-4,14,5,16);f(0x6f955a,20,59.6,4,15,.5,20);f(0xe3e4de,10,60.6,-11,6,3,9);
      brand(k,{x:-19.6*(dir[1]>0?1:-1),z:18.6*(dir[1]>0?1:-1),yaw:dir[1]>0?0:PI,len:20},{logo:'waskita',text:'WASKITA',color:'#0f4d92',y:61,size:2.4,out:.2});
      brand(k,s,{text:'WASKITA RAJAWALI TOWER',color:'#ffffff',y:7.6,size:1.2,out:.4,u:9});
    },alias:['Waskita Rajawali Tower','PT Waskita Karya Realty']},
  {id:'wika',name:'WIKA Tower · Cawang',front:[.93,.37],h:62,draw:wika,parts:['one','two'],alias:['Wika Tower I','Wijaya Karya Tower II','WIKA Tower','Wijaya Karya','Omi Minimarket Kokar Wika']},
  {id:'wikaRealty',name:'Tamansari Hive · WIKA Realty, Cawang',front:[.93,.36],blocks:[['',0,46,{style:'curtain',glass:0x4a6873,trim:0xdfe3e2,floor:4,bay:4,roof:0x7d8f74},'solar']],canopy:{w:14,d:6,color:0xb5383a,gap:1.6},
    more(k,p,{paths}){
      // White blades wrap three sides, a red box marks the entrance corner.
      const step=k.detail?2:8,ring=grow(paths.main,1.2);
      walls(paths.main,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);for(let y=10;y<=46;y+=step)f(0xf6f6f2,0,y,.7,len+1.2,k.detail?.55:2,1.3);});
      mass(k,ring,46.8,49,{style:'plain',wall:0xf6f6f2,roof:0x7d8f74,parapet:0});
      brand(k,side(ring,local(p,[.93,.36])),{logo:'wika',text:'TAMANSARI HIVE',color:'#0067b1',y:47.9,size:1.9,out:.2});
      const e=side(paths.main,local(p,[.93,.36]));k.frame(e.x,e.z,e.yaw)(0xb5383a,-3,7.6,.5,e.len*.7,3.4,1.6);
    },alias:['Hive Office','PT. Wika Realty']},
  {id:'brantas',name:'Brantas Abipraya · DI Panjaitan',front:[.93,.36],blocks:[['',0,8,{style:'curtain',glass:0x4c7486,trim:0xdadfdf,floor:4,bay:4,roof:0xb9bab3},'none'],['',8,32,{style:'curtain',grow:-5,glass:0x4a7488,trim:0xe3e6e4,floor:4,bay:4,roof:0xb5ae9f,band:[3,0xf0f0eb]}]],
    signs:[sign('brantas','BRANTAS ABIPRAYA','#1b3f8b',31,2.3,{out:.75}),sign('brantas','ABIPRAYA','#1b3f8b',31,2.2,{dir:S,out:.75})],canopy:{w:14,d:4,gap:6},alias:['Brantas Abipraya','Kantor Pusat PT. Brantas Abipraya']},
  {id:'perumnas',name:'Perumnas Kantor Pusat · DI Panjaitan',front:[.92,.39],blocks:[['',0,30,{style:'band',wall:0xddd3bd,glass:0x3f5862,floor:3.7,band:[3.4,0xe6ddc9],roof:0xcbc2ae}]],signs:[sign('perumnas','PERUMNAS','#1d8a47',29,2.4,{out:.75}),sign('perumnas','PERUMNAS','#1d8a47',29,2.2,{out:.75,dir:[-.39,.92]})],canopy:{w:14,d:5},yard:{d:9,poles:3,trees:3},alias:['Wisma Perumnas','Perum Perumnas','Perumnas']},
  {id:'yodya',name:'Yodya Tower · DI Panjaitan',front:[.93,.37],blocks:[['',0,11,{style:'curtain',glass:0x4d7f80,trim:0xe3e6e2,floor:5.5,bay:5,roof:0xbcbdb4},'none'],['tower',11,52,{style:'curtain',glass:0x4f8d8b,trim:0xcfe0dc,floor:4,bay:3.4,roof:0x9ba39d,parapet:0},'none']],
    signs:[sign('yodya','YODYA TOWER','#1f5fae',9.4,1.8)],canopy:{w:16,d:6},
    more(k,p,{dir}){
      const b=span(p.parts.yodya_tower),up=Math.sign(dir[0]*cos(b.yaw)-dir[1]*sin(b.yaw))||1,P=(x,y,z)=>put3(b,x,y,z),a=14,c=13.4,ref=[b.x,52,b.z];
      // Slanted green glass roof, high on the street side.
      const lo=52.2,hi=62;
      poly(k,0x5e9c97,[P(-a,lo,-c),P(-a,lo,c),P(a,hi,c),P(a,hi,-c)].map((q,i)=>up>0?q:[P(a,lo,-c),P(a,lo,c),P(-a,hi,c),P(-a,hi,-c)][i]));
      for(const s of [-1,1])poly(k,0xe3e8e4,up>0?[P(-a,52,s*c),P(a,52,s*c),P(a,hi,s*c)]:[P(a,52,s*c),P(-a,52,s*c),P(-a,hi,s*c)],ref);
      poly(k,0x4f8d8b,[P(a*up,52,-c),P(a*up,52,c),P(a*up,hi,c),P(a*up,hi,-c)],ref);
      brand(k,{x:P(a*up,0,0)[0],z:P(a*up,0,0)[2],yaw:b.yaw+up*PI/2,len:24},{logo:'yodya',text:'YODYA KARYA',color:'#ffffff',y:56.5,size:2.2,out:.35});
    },h:64,alias:['PT Yodya Karya','Yodya Karya']},
  {id:'nindya',name:'Gedung Nindya · MT Haryono',front:[.36,-.93],blocks:[['',0,36,{style:'band',wall:0xe9e6dc,glass:0x3f5f6d,floor:4,band:[3.4,0xf0ede4],roof:0xc9c5b8},'solar']],signs:[sign('nindya','NINDYA KARYA','#e86a1c',35,2.4,{out:.75}),sign('nindya','NINDYA','#e86a1c',35,2.4,{out:.75,dir:[.93,.36]})],canopy:{w:12,d:5},yard:{d:8,poles:3},alias:['Gedung Nindya','Nindya Karya']},
  {id:'adhiTower',name:'Adhi Tower · MT Haryono',front:[.14,-.99],blocks:[['',0,50,{style:'curtain',glass:0x3c5f73,trim:0xd3dadc,floor:3.9,bay:4,band:[3.6,0xeceeec],roof:0xb6b8b1}]],signs:[sign('adhi','ADHI','#d71920',48.8,3,{out:.75}),sign('adhi','ADHI','#d71920',48.8,3,{out:.75,dir:S})],canopy:{w:12,d:5},
    more(k,p,{paths}){walls(paths.main,(a,b,len,x,z,yaw)=>{if(len>14)for(const s of [-1,1])k.frame(x,z,yaw)(0xeceeec,s*(len/2-1.4),24,.55,2.6,46,.7);});},alias:['Adhi Tower','PT ADHI KARYA Tbk.','ADHI Tower']},
  {id:'adhiMinggu',name:'Gedung Adhi · Pasar Minggu',front:[-.21,-.98],blocks:[['',0,17,{style:'band',wall:0xe9e2d3,glass:0x446270,floor:4.2,roof:0xc9bba8},'plant']],signs:[sign('adhi','ADHI','#d71920',15.7,2.2)],canopy:{w:11,d:4},
    more(k,p){hip(k,{x:28,z:-2,yaw:0,w:14,d:20},18,3,0xc7b7a4,{eave:.3});k.box(0x8c4a3b,35.9,18.2,-2,.6,2.4,23);},alias:['Adhi Persada Beton','PT Adhi Persada Gedung']},
  {id:'plazaPP',name:'Plaza PP · TB Simatupang',front:N,blocks:[['',0,32,{style:'band',wall:0xe3dccb,glass:0x46667a,floor:4,band:[3.6,0xeae4d5],roof:0xb9b8ae},'none'],['porch',0,8,{style:'curtain',glass:0x4c7084,trim:0xe3dccb,roof:0x9c9a90},'none']],
    signs:[sign('pp','PLAZA PP','#00529b',30.8,2.6,{out:.75}),sign('pp','PP','#00529b',30.8,3,{out:.75,dir:S}),sign('pp','PLAZA PP','#00529b',6.6,1.4,{on:'porch',out:.6})],canopy:false,
    more(k,p){
      for(let i=0;i<9;i++)k.box(i%2?0x54788f:0x4a6c83,-20+i*5,33.5,-3.6,4.4,1.8,8);
      k.box(0xd9d2c2,0,33.8,6.5,44,2.4,6);plant(k,0,6,34.8,16,5);
      for(const s of [-1,1])k.beam(0xeae4d5,[s*32,33,-12],[s*25,36,0],.5),k.beam(0xeae4d5,[s*32,33,12],[s*25,36,0],.5),k.box(0xeae4d5,s*28.5,34,0,7,2.6,14);
    },alias:['Plaza PP']},
  {id:'virama',name:'Virama Karya · Hang Tuah Raya',front:E,blocks:[['',0,13,{style:'band',wall:0xe9e5da,glass:0x46636f,floor:4.2,roof:0x9a958a}]],signs:[sign('virama','VIRAMA KARYA','#1d4f91',11.6,1.5)],canopy:{w:9,d:4},alias:['Virama Karya']},

  {id:'posBloc',name:'Pos Bloc, Gedung Filateli · Pasar Baru',front:[-.47,-.88],h:21,draw:posBloc,alias:['Pos Bloc Jakarta','Kantor Pos Gedung Filateli','Kantor Pos Regional IV']},
  {id:'posIbukota',name:'Gedung Pos Ibukota · Lapangan Banteng',front:[.5,.86],h:32,draw:posIbukota,parts:['side'],alias:['Kantor Pos Besar Jakarta Pusat','Gedung Pos Ibukota','Kantor Pos Besar']},
  {id:'posBogor',view:{pitch:44},name:'Kantor Pos Bogor · Ir. H. Juanda',front:[-.96,-.27],blocks:[['',0,9,{style:'punched',wall:0xf3efe3,glass:dk,floor:4.5,bay:3.2,trim:0xe0d8c6},tile]],signs:[sign('pos','KANTOR POS BOGOR','#f26b21',7.7,1)],canopy:{w:8,d:3},yard:{d:9,poles:1,cars:[[0xf26b21,5]]},alias:['Kantor Pos Kota Bogor','Kantor Pos Bogor']},
  {id:'posBekasi',name:'Kantor Pos Bekasi · Alun-alun',front:N,blocks:[['',0,8.6,{style:'punched',wall:0xf0ebdd,glass:dk,floor:4.3},brick]],signs:[sign('pos','KANTOR POS BEKASI','#f26b21',7.4,1.3)],canopy:{w:10,d:4},yard:{d:13,poles:1,trees:3,cars:[[0xf26b21,5],[0xf26b21,5],[0xf26b21,5]]},alias:['Kantor Pos Bekasi 17000']},
  {id:'posTangerang',name:'Kantor Pos Tangerang · Daan Mogot',front:W,blocks:[['',0,9,{style:'punched',wall:0xf0ebdd,glass:dk,floor:4.5},brick]],signs:[sign('pos','KANTOR POS TANGERANG','#f26b21',7.6,1.1)],canopy:{w:8,d:3},yard:{d:14,poles:1,cars:[[0xf26b21,5],[0xf26b21,5],[0xf26b21,5]]},pad:18,alias:['Kantor Pos Tangerang']},
  {id:'posDepok',name:'Kantor Pos Depok · Sentosa Raya',front:W,blocks:[['',0,8,{style:'band',wall:0xf0e9da,glass:0x46636f,floor:4},0xd6a878]],signs:[sign('pos','KANTOR POS DEPOK','#f26b21',6.9,1.1)],canopy:{w:8,d:3},alias:['Kantor Pos Pusat Depok']},
  {id:'posCibinong',name:'Kantor Pos Cibinong · Tegar Beriman',front:[.42,-.91],blocks:[['',0,10,{style:'band',wall:0xf0ebdd,glass:0x46636f,floor:4.6},0xa8483e]],signs:[sign('pos','POS INDONESIA','#f26b21',8.7,1.4)],canopy:{w:10,d:4},yard:{d:9,poles:2},alias:['Kantor Pos Cibinong']},
  {id:'posMampang',view:{pitch:52},name:'Kantor Pos Mampang · Kapten Tendean',front:[-.1,1],blocks:[['',0,8.4,{style:'punched',wall:0xf0ebdd,glass:dk,floor:4.2,roof:0xb56a45},'none']],signs:[sign('pos','KANTOR POS MAMPANG','#f26b21',7.2,1.2)],canopy:{w:9,d:3},
    more(k,p){const b=rect(17.5,3,18,30).map(v=>v),c=span(vec([[-4.3,4.2],[21,-18.7],[34.6,-4.5],[8.9,18.7]]));hip(k,c,8.8,4.4,0xc4a691,{eave:.8});hip(k,{x:-12,z:-13,yaw:0,w:30,d:9},8.8,2.8,0xc96a3c,{eave:.4});hip(k,{x:-31.2,z:-10.4,yaw:PI/2,w:14,d:6},8.8,2.2,0xc96a3c,{eave:.3});},alias:['Kantor Pos Mampang','Kantor Pos Jakarta Mampang']},

  {id:'damri',name:'DAMRI Kantor Pusat · Matraman',front:[-.62,.78],blocks:[['',0,21,{style:'band',wall:0xeceae2,glass:0x3e6880,floor:4,band:[2.8,0x1c4fa0],roof:0xb5ad9b}]],signs:[sign('damri','DAMRI','#ffffff',19.9,2.1,{out:.75}),sign('damri','PERUM DAMRI','#ffffff',19.9,2.1,{out:.75,dir:[.78,.62]})],canopy:{w:10,d:4},yard:{d:9,poles:3},alias:['Perum Damri Kantor Pusat','DAMRI']},
  {id:'ppd',name:'Gedung PPD, kini DAMRI · Cawang',front:W,blocks:[['',0,26,{style:'band',wall:0xe6e0d2,glass:0x43606c,floor:4,band:[2.8,0xefe9dc],roof:0xb9b1a1}]],signs:[sign('damri','PPD','#1c4fa0',24.9,2.2,{out:.75}),sign(null,'PERUM PPD','#1c4fa0',24.9,2,{out:.75,dir:N})],canopy:{w:11,d:5},yard:{d:15,w:26,poles:3,cars:[[0x2f6fc0,9],[0xd8dde0,9],[0x2f6fc0,9]]},pad:20,alias:['Kantor Pusat Perum PPD','PPD']},
  {id:'pelni',name:'PELNI Kantor Pusat · Gajah Mada',front:[.98,-.19],blocks:[['',0,43,{style:'band',wall:0xe6e2d6,glass:0x3b5a6b,floor:3.9,band:[3.4,0x123f7c],roof:0xaaa79b}]],signs:[sign('pelni','PELNI','#ffffff',42,2.4,{out:.75}),sign('pelni','PELNI','#ffffff',42,2.6,{out:.75,dir:N}),sign('pelni','PELNI','#ffffff',42,2.6,{out:.75,dir:S})],canopy:{w:12,d:5},alias:['PT PELNI','Pelni']},
  {id:'pelniAngkasa',name:'Gedung PELNI · Angkasa, Kemayoran',front:[-.27,-.96],blocks:[['',0,44,{style:'band',wall:0xe2ddcf,glass:0x3c5968,floor:3.7,band:[3.4,0xe9e4d7],roof:0xc3b9a5},'none'],['east',0,9,{style:'band',wall:0xe2ddcf,roof:0xd6cdb8},'none']],
    signs:[sign('pelni','PELNI','#123f7c',42.8,2.8,{out:.75,u:-28}),sign('pelni','PELNI','#123f7c',42.8,2.8,{out:.75,u:28,dir:[.27,.96]})],canopy:{w:18,d:6},yard:{d:12,poles:3,w:60},
    more(k,p){for(const s of [-1,1])k.box(0x2f63b5,0,22,s*7.6,20,44,1.2);k.box(0x2a5aa6,0,46,0,20,4,12);for(const x of [-30,30])k.box(0xb8ae9b,x,46,0,12,3,7);if(k.detail)for(let i=1;i<11;i++)for(const s of [-1,1])k.box(0x9fc0e6,0,i*3.9,s*8.3,18,.3,.3);},alias:['PT. Pelni','Gedung Pelni']},
  {id:'asdp',name:'ASDP Indonesia Ferry Kantor Pusat · Ahmad Yani',front:E,blocks:[['',0,33,{style:'band',wall:0xe9ecec,glass:0x3f6f8b,floor:4,band:[3.6,0xf4f5f3],roof:0xaeb3b0},'none']],signs:[sign('asdp','ASDP','#14509b',32,2.6,{out:.75,dir:S}),sign('asdp','ASDP','#14509b',32,2.6,{out:.75,dir:N}),sign('asdp','ASDP','#14509b',32,1.6,{out:.75})],canopy:{w:8,d:5},
    more(k){
      // Octagonal crown of white ribs round the plant deck.
      for(let i=0;i<16;i++){const t=i/16*2*PI;k.box(0xf6f6f2,cos(t)*13.2,36,sin(t)*13.2,1.1,5,1.1);}
      k.shape(facet,0xf6f6f2,0,38.8,0,29,.8,29,PI/8);k.shape(facet,0x6b8596,0,39.3,0,24,.3,24,PI/8);plant(k,0,0,39.4,9,7,0x5f86a6);
    },h:46,alias:['ASDP Indonesia Ferry']},
  {id:'sarinah',name:'Sarinah, kantor InJourney · Thamrin',front:[-.9,.43],h:74,draw:sarinah,parts:['pod'],alias:['Sarinah','Sarinah Persero','inJourney','Gedung Sarinah']},
];
const i4=u=>u>0?0xc8332f:0xf0efe9,xz=([x,z])=>({x,z});
function mast(k,x,z,h){
  if(!k.detail){k.box(0xc8332f,x,h/2,z,1.4,h,1.4);return;}
  for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.beam(0xc8332f,[x+u*2.4,0,z+v*2.4],[x+u*.4,h,z+v*.4],.2);
  for(let i=1;i<9;i++)k.box(i%2?0xf2f0ea:0xc8332f,x,i*h/9,z,5.2-i*.46,.4,5.2-i*.46);
  for(const y of [.62,.78])k.shape(drumSide,0xf2f2ee,x,h*y,z+1.8,2.4,2.4,.5);
}
function plane(k,x,z,yaw){
  const f=k.frame(x,z,yaw),body=new THREE.CylinderGeometry(.5,.5,1,10).rotateZ(PI/2);
  k.shape(body,0xf6f6f3,x,2.9,z,24,2.9,2.9,yaw);f(0x1f6fa0,0,2.9,0,19,.4,2.96);f(0xe9ebeb,-1,2,0,4.2,.35,22);f(0x0a4a7a,-10.6,5.8,0,3,4.4,.35);f(0xe9ebeb,-10.8,3.6,0,2.4,.25,8);
  for(const u of [-1,8])f(0x33393d,u,.8,0,.7,1.5,1.6);
}

export const offices=list.map(({id,name,front,blocks,parts=blocks?.map(b=>b[0]).filter(Boolean)??[],h,draw,pad,alias,...o})=>{
  const at=plans[id+'_main'],extent=max(...[id+'_main',...parts.map(key=>id+'_'+key)].map(key=>hypot(plans[key][0]-at[0],plans[key][1]-at[1])+max(plans[key][3],plans[key][4])/2));
  const top=h??max(...blocks.map(b=>b[2]))+9;
  return {id,plan:id+'_main',parts:[...new Set(parts)].map(key=>id+'_'+key),name,alias,h:top,pad:pad??16,
    draw:draw?(k,p)=>draw(k,p,{front}):(k,p)=>office(k,p,{id,front,blocks,...o}),
    view:{zoom:round(95+extent*1.25+top*1.05),bearing:round(Math.atan2(front[0],front[1])*180/PI+24),pitch:26,...o.view}};
});
