import * as THREE from 'three';
import { emblem, flags, grow, mass, paint, plant, rect, vec, walls, wordmark } from './kit.js';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py.
export const plans={
  wisma46:[-1667.4,2495.1,0.0457,56.2,42.6,170,[[28.1,19.5,16.1,21.3,0.7,20.6,-24.0,14.7,-23.7,8.3,-27.1,5.1,-28.1,-0.2,-27.3,-4.9,-24.1,-8.3,-23.8,-15.9,1.4,-21.3,15.7,-21.2,28.1,-19.5]]],
  wisma46_glass:[-1673.5,2495.6,0.0559,44.0,42.5,230,[[22.0,21.3,-1.5,16.4,-20.0,7.1,-22.0,-0.7,-21.1,-5.4,-13.7,-10.9,-0.9,-16.6,6.4,-19.2,22.0,-21.3]]],
  wisma46_podium:[-1642.9,2471.7,-0.0871,117.1,91.5,262,[[20.3,-2.1,25.4,-45.8,58.6,-41.6,53.2,-0.3,56.4,1.8,56.8,5.9,52.0,12.9,50.8,26.0,48.9,32.1,44.0,37.2,38.9,40.0,34.1,40.5,31.5,44.2,27.5,45.8,22.7,45.6,18.8,42.4,-26.8,45.8,-55.8,41.2,-58.6,16.0,-23.9,4.1]]],
  grahaBni:[-1543.0,2457.3,1.3536,66.5,49.8,136,[[-33.1,-24.8,33.3,-24.9,33.3,13.4,22.3,23.7,22.5,24.9,16.4,24.4,16.7,23.1,-14.6,23.4,-15.0,24.7,-21.0,24.8,-20.8,22.9,-33.3,12.9]]],
  grahaBni_low:[-1510.8,2464.0,-0.2068,19.0,15.2,5,[[5.7,7.6,-9.5,7.2,-9.5,-7.3,6.2,-7.6,9.5,-3.4,9.2,3.8]]],
  bri2:[-2349.7,3997.9,0.6674,47.8,47.2,143,[[-23.7,-23.6,23.9,-23.6,23.7,23.6,-23.9,23.6]]],
  bri1:[-2280.7,3950.5,0.6288,67.6,46.1,95,[[2.2,-22.5,9.0,-16.8,17.6,-16.4,33.3,-2.7,33.8,15.8,28.0,21.8,22.4,16.3,20.0,16.7,19.7,23.1,16.7,20.1,-32.4,23.1,-33.8,-1.3,-28.8,-2.0,-29.7,-23.1,-27.8,-21.7]]],
  menaraMandiri:[-3014.5,4749.8,0.5656,42.9,42.4,114,[[-21.4,21.2,-21.2,-21.2,21.4,-20.7,21.4,21.2]]],
  menaraMandiri_two:[-3081.5,4725.6,0.5539,43.2,41.9,114,[[-21.0,21.0,-21.6,-21.0,21.0,-21.0,21.6,21.0]]],
  menaraMandiri_link:[-3050.1,4734.3,0.5561,86.3,22.2,5,[[43.2,11.1,-42.8,11.1,-43.2,-3.0,12.7,-3.0,12.6,-10.7,27.6,-11.1,27.4,-2.9,42.8,-3.0]]],
  menaraMandiri_hall:[-2992.1,4825.2,0.5658,85.6,71.1,33,[[-42.8,-35.6,42.7,-35.1,42.8,35.6,-35.3,35.6,-35.4,31.3,-42.3,31.1]]],
  menaraBrilian:[137.6,6579.0,-0.2099,68.1,31.3,118,[[-34.1,15.7,-34.1,-15.7,34.1,-15.1,33.9,15.7]]],
  menaraBni:[-3583.2,2517.3,0.3218,206.9,42.1,110,[[96.9,16.3,87.7,19.4,75.9,21.1,-87.1,20.2,-97.4,15.5,-100.4,11.4,-103.5,1.7,-103.3,-8.2,-100.1,-17.7,-91.5,-21.1,89.7,-20.3,98.6,-14.9,102.5,-8.0,103.5,2.3,101.6,9.7]]],
  menaraBtn:[-1740.2,-1536.3,0.1075,134.6,37.3,99,[[46.4,-18.6,57.1,-18.7,56.8,-9.8,66.9,-9.9,67.3,9.1,56.6,8.6,56.7,18.7,47.2,18.2,47.1,13.5,-17.3,13.0,-17.7,16.6,-67.3,16.5,-67.3,-16.7,-19.5,-16.8,-19.8,-13.9,46.5,-13.9]]],
  menaraBtn2:[-407.5,3156.4,0.0,73.0,31.8,43,[[-23.5,15.9,-23.5,13.0,-34.7,13.0,-35.9,11.8,-32.4,3.5,-32.4,-3.5,-36.5,-11.2,-35.3,-12.4,-22.9,-13.0,-22.9,-15.9,25.2,-15.3,33.0,-11.8,35.3,-7.1,36.5,1.2,35.3,8.3,32.4,13.0,27.6,15.9]]],
  menaraBtn2_core:[-419.9,3156.5,-0.0258,47.5,27.1,117,[[20.0,2.9,23.7,9.9,23.2,11.1,-5.3,13.6,-22.5,12.8,-23.7,11.7,-19.8,3.9,-20.0,-3.2,-23.7,-11.3,-6.0,-13.6,22.6,-12.5,23.2,-11.4,19.8,-4.2,16.8,-4.1,17.0,3.0]]],
  mandiriDigital:[-4805.8,-814.9,0.8122,41.5,32.6,150,[[-20.7,16.3,-20.8,-16.3,20.2,-15.9,20.8,16.3]]],
  mandiriDigital_base:[-4813.4,-815.1,0.7889,51.0,47.0,5,[[25.1,-10.9,-15.9,-10.4,-15.5,23.5,-25.5,23.4,-25.5,15.9,-20.9,15.5,-18.8,13.4,-19.2,-3.7,-22.6,-3.7,-23.4,-15.5,-18.8,-20.9,-16.7,-22.1,20.9,-23.5,23.8,-22.2,25.5,-19.7]]],
  mandiriDigital_east:[-4790.9,-792.2,0.8374,54.5,21.6,5,[[27.3,-9.5,26.8,7.7,25.5,9.7,22.5,10.8,-22.7,10.8,-26.7,6.4,-27.3,0.5,-25.9,-1.5,-23.7,-3.5,-10.6,-5.7,-11.2,-10.8]]],
  mandiriDigital_west:[-4856.0,-861.5,0.8044,64.8,41.4,22,[[31.7,-20.2,32.4,15.3,28.2,15.2,28.6,20.7,-27.1,20.7,-27.0,18.2,-30.0,17.7,-29.9,15.2,-32.0,14.7,-32.4,-13.7,-25.2,-20.7]]],
  wismaMandiri:[-1220.8,313.4,0.0696,41.1,40.8,81,[[-17.4,-20.4,16.6,-20.4,20.4,-16.0,20.5,16.5,17.3,20.4,-16.6,20.4,-20.5,16.6,-20.0,-16.5]]],
  wismaMandiri_one:[-1280.2,318.1,-1.5116,60.4,26.8,44,[[-30.0,13.4,-30.2,-13.4,30.0,-13.4,30.2,13.4]]],
  wismaMandiri_base:[-1280.5,280.3,-1.5015,51.8,44.0,5,[[-25.9,22.0,-25.2,-22.0,17.3,-22.0,17.2,-11.3,7.7,-11.4,7.6,15.4,25.9,16.1,25.5,22.0]]],
  danareksa:[-1135.3,-1.0,-1.5038,53.2,32.7,77,[[26.4,-15.8,26.6,16.3,-26.6,16.3,-26.2,-16.3]]],
  danareksa_back:[-1135.0,61.4,-1.5131,72.2,38.7,30,[[-36.1,-19.3,-13.1,-19.2,-13.3,-14.4,3.8,-14.6,3.6,-11.7,36.1,-11.6,36.1,19.3,-36.0,19.3]]],
  bsiTower:[-1226.5,23.6,-1.5268,94.4,31.5,5,[[-47.0,-15.7,46.8,-15.8,47.2,15.8,-47.2,15.8]]],
  askrindo:[1012.0,-2777.6,0.25,40.9,40.7,33,[[-9.3,11.4,-13.3,10.3,-17.9,6.7,-19.7,2.0,-20.4,-4.9,-13.8,-16.6,-2.4,-20.4,3.5,-19.5,9.8,-15.4,13.3,-9.7,20.4,-9.0,19.5,11.4,11.5,11.8,11.7,20.4,-9.7,20.4]]],
  jamkrindo:[1071.2,-2792.9,-1.3215,45.2,41.0,55,[[-17.2,4.3,-22.6,4.1,-22.6,-19.7,22.6,-20.5,22.6,3.4,20.7,3.5,21.4,15.3,16.8,19.1,7.9,20.5,-7.4,18.4,-11.5,15.5,-14.6,11.1]]],
  jasindo:[63.7,383.3,0.5725,45.7,29.5,44,[[22.8,-14.7,22.9,14.7,-22.7,14.2,-22.9,-4.2,-17.3,-4.1,-17.5,-14.7]]],
  gadeTower:[1127.9,1066.3,0.6265,43.6,27.3,5,[[-21.5,-9.4,-19.0,-9.8,-18.4,-13.7,21.8,-11.5,21.8,11.8,-19.8,13.7,-19.7,9.4,-21.8,9.3]]],
  menaraPnm:[-79.0,3589.4,0.9918,43.7,35.5,74,[[-21.9,-14.7,-6.3,-17.8,16.6,-12.9,18.2,2.4,21.8,3.6,21.9,17.8,-18.3,17.8]]],
  menaraPnm_low:[-57.3,3601.4,0.9918,40.1,13.8,22,[[19.8,4.6,-19.5,6.9,-20.1,-6.9,20.1,-6.9]]],
  taspen:[2965.1,-863.3,0.4587,123.8,27.7,5,[[61.9,13.9,-61.9,13.9,-61.9,-13.1,-27.1,-13.7,-27.1,-9.7,24.1,-10.1,24.3,-13.3,61.7,-13.9]]],
  taspenBogor:[-3179.1,44052.4,-0.1587,37.3,22.1,5,[[18.6,11.0,-18.1,10.9,-18.6,-11.0,18.6,-11.0]]],
  btnBogor:[-4434.8,45366.8,0.8115,34.5,34.3,12,[[-0.9,-17.1,-0.1,-15.4,4.9,-14.4,5.8,-16.1,10.3,-13.9,15.6,-8.3,17.2,-4.9,15.5,-4.1,15.0,-0.3,16.7,-0.3,16.7,16.9,-2.5,17.1,-3.2,12.1,-5.7,12.0,-11.5,6.0,-11.8,2.2,-17.2,2.5,-17.2,-16.4]]],
  menaraMandiriBekasi:[17942.9,4872.8,-0.9553,33.9,24.3,74,[[-17.0,12.2,-16.4,-12.2,16.7,-12.0,17.0,12.2]]],
  bniBekasi:[17545.3,6441.8,-0.0629,33.4,29.4,5,[[-16.7,-14.5,14.2,-14.7,16.7,14.7,-16.7,13.8]]],
  bniKota:[-2253.1,-5002.5,-1.2907,149.4,113.1,19,[[48.4,56.4,47.9,-10.5,-74.3,-9.8,-74.7,-47.0,48.2,-47.5,48.2,-56.1,74.7,-56.5,74.7,56.5]]],
  asabri:[3788.7,8352.7,1.4704,69.0,63.9,26,[[34.5,5.9,18.7,31.9,3.7,23.3,0.1,29.6,-11.8,23.1,-14.8,28.7,-28.0,21.1,-26.0,17.3,-34.2,11.6,-34.5,-31.9,-10.8,-31.9,-9.9,-17.7,-4.6,-17.6,-4.9,-31.9,5.8,-31.8,6.1,0.4,10.5,2.9,14.4,-5.8]]],
  jasaRaharja:[-452.3,3487.1,0.0177,37.4,33.6,30,[[-18.7,-16.8,18.7,-16.7,18.7,16.3,-18.7,16.8]]],
  jasaRaharja_aula:[-419.6,3486.8,0.0211,28.0,25.9,5,[[-14.0,-13.0,13.9,-12.4,14.0,13.0,-13.9,13.0]]],
  jasaRaharjaDki:[-2531.4,-5032.5,0.2604,50.6,14.8,5,[[25.1,7.4,-25.3,7.4,-25.1,-7.2,11.2,-7.3,11.5,-1.7,15.3,-1.9,15.5,-7.4,25.3,-7.2]]],
  plazaBniBsd:[-18770.7,12675.0,0.0325,41.6,36.6,53,[[-20.8,18.1,-20.3,-14.9,-4.9,-15.0,-4.8,-17.9,20.8,-18.3,20.8,18.3]]],
  plazaBniBsd_east:[-18744.0,12672.3,-1.527,27.2,11.9,5,[[-13.5,5.9,-13.6,-5.9,13.5,-5.4,13.6,5.9]]],
  plazaBniBsd_north:[-18763.6,12650.2,0.0461,25.6,13.0,18,[[12.8,6.5,-12.8,6.5,-12.2,-6.5,12.8,-5.9]]],
  jiwasraya:[-1298.0,-1583.1,-1.5107,34.0,24.7,5,[[-16.7,-12.0,17.0,-12.4,17.0,7.3,13.4,7.6,13.1,12.4,-17.0,12.3]]],
  jiwasraya_wing:[-1325.9,-1570.1,0.0725,40.7,13.0,5,[[-20.4,6.5,-20.0,-6.5,4.4,-6.5,4.3,2.4,20.4,2.9,20.1,6.5]]],
  jiwasrayaMenteng:[175.8,1363.1,0.4417,55.5,13.2,5,[[-27.7,-6.6,27.4,-6.6,27.7,6.6,-27.4,6.6]]],
  bniBogor:[-4471.3,46495.9,1.1534,38.1,29.1,5,[[14.6,-14.6,18.0,-9.6,19.0,4.2,17.9,4.7,18.0,9.2,13.3,14.6,-3.0,12.7,-5.7,8.1,-14.9,7.6,-15.0,4.4,-18.2,4.5,-19.0,-7.5,-14.8,-8.1,-14.7,-10.7,-3.8,-11.0,-3.9,-14.2,-1.6,-14.6]]],
  briBogor:[-4751.0,45759.4,-0.2401,54.3,30.7,16,[[-27.1,-12.3,-19.9,-12.9,-19.9,-15.3,27.1,-15.3,26.9,1.1,22.4,2.8,23.0,5.1,14.5,5.4,14.6,8.4,6.7,8.5,6.7,10.9,0.6,11.2,1.0,15.3,-18.0,15.1,-17.4,10.1,-23.3,11.0,-23.0,7.2,-26.0,7.4]]],
  pegadaianBekasi:[18404.0,6338.7,-0.7302,30.9,28.3,5,[[-14.7,13.7,-15.4,-10.2,-10.0,-10.3,-10.2,-14.1,-1.4,-14.1,-1.2,-9.5,15.4,-7.8,15.4,13.6,5.4,13.1,5.7,8.1,1.5,7.8,1.6,14.1]]],
  bniTangerang:[-22753.6,-686.8,-0.0782,31.4,26.5,5,[[-14.9,-12.9,11.8,-13.2,12.0,-3.8,15.0,-3.4,15.7,-1.7,15.6,11.9,13.3,13.2,-9.3,13.2,-12.4,11.7,-15.7,0.1]]],
  btnTangerang:[-22410.9,1312.0,-1.5534,35.3,27.4,5,[[-16.9,13.7,-17.6,-13.0,11.3,-13.7,17.6,-7.1,17.3,13.7]]],
  peruri:[-3868.9,6600.9,-1.5614,63.1,31.6,5,[[-31.4,5.7,18.7,5.6,18.9,-15.8,31.2,-15.7,31.5,15.8,-31.5,15.8]]],
  peruri_a:[-3913.8,6594.6,0.0,57.6,12.4,5,[[-28.2,6.2,-28.8,-6.2,28.8,-6.2,28.8,5.6]]],
  peruri_b:[-3913.8,6578.9,0.0,57.6,18.9,5,[[28.8,-9.4,28.8,9.4,-28.8,9.4,-28.8,-8.8]]],
  peruri_c:[-3897.8,6563.3,0.0079,89.8,12.9,5,[[29.9,6.5,-44.9,6.5,-44.8,1.7,-37.7,1.2,-37.6,-6.5,44.9,-6.4,44.8,3.0,30.0,2.9]]],
  peruri_d:[-3934.6,6625.5,0.0059,100.3,14.8,5,[[49.7,-7.4,50.2,7.3,-36.5,7.4,-36.5,3.9,-50.2,3.8,-50.1,-7.4]]],
  peruri_e:[-3927.5,6646.1,0.0,90.8,18.9,5,[[-45.4,-8.8,45.4,-9.4,45.4,9.4,-45.4,8.8]]],
  peruri_f:[-3922.0,6677.7,0.0078,75.5,44.8,5,[[37.8,-22.4,37.7,-17.1,15.8,-17.3,15.5,22.2,-31.4,22.4,-31.4,19.5,-33.2,19.5,-33.7,6.5,-35.5,6.5,-35.4,-3.5,-37.8,-3.6,-37.6,-22.4]]],
  btnBekasi:[16697.8,5339.2,-0.559,40.8,61.0,14,[[-4.8,-30.5,19.6,-29.8,20.4,30.5,-4.3,26.0,-3.2,22.4,-20.4,23.5,-19.5,0.1,-4.6,-2.1]]],
  peruri_g:[-3864.0,6594.6,-1.5589,50.4,21.4,5,[[-25.2,10.7,-24.9,-10.1,-10.2,-10.5,-10.3,-5.2,8.6,-4.9,8.7,-10.3,25.2,-10.7,24.9,10.7]]],
  peruri_h:[-3942.6,6610.0,0.0236,115.6,18.4,5,[[57.8,-8.5,57.4,9.2,-42.3,7.5,-42.4,9.2,-57.8,8.9,-57.5,-2.9,0.6,-2.1,0.8,-9.2]]],
  peruri_i:[-3891.3,6679.1,-1.5708,37.7,19.6,5,[[-18.9,9.8,-18.9,-9.8,18.9,-9.8,18.9,9.2]]],
};

const pi=Math.PI,tau=2*pi;
const both=[[1,0],[-1,pi]];
const round=(rx,rz,n=24,x=0,z=0,turn=0)=>vec(Array.from({length:n},(_,i)=>{
  const a=tau*i/n,u=Math.cos(a)*rx,v=Math.sin(a)*rz;
  return [x+u*Math.cos(turn)-v*Math.sin(turn),z+u*Math.sin(turn)+v*Math.cos(turn)];
}));
const chamfered=(x,z,w,d,c)=>vec([[x-w/2+c,z+d/2],[x+w/2-c,z+d/2],[x+w/2,z+d/2-c],[x+w/2,z-d/2+c],[x+w/2-c,z-d/2],[x-w/2+c,z-d/2],[x-w/2,z-d/2+c],[x-w/2,z+d/2-c]]);
const cylinder=new THREE.CylinderGeometry(.5,.5,1,28),drum=new THREE.CylinderGeometry(.5,.5,1,14);

// Glass skin through rings of equal length at rising heights. A ring is
// [height, outline] or, for a sloping rim, [height per corner, outline].
function loft(k,rings,{glass=paint.blueGlass,bay=4,floor=4,roof=0xa3a8a8,cap=true,lit=1}={}){
  const {m}=k,at=(y,i)=>Array.isArray(y)?y[i]:y;
  const area=rings[0][1].reduce((s,p,i,r)=>{const q=r[(i+1)%r.length];return s+p.x*q.y-q.x*p.y;},0);
  for(let j=1;j<rings.length;j++){
    const [y0,a]=rings[j-1],[y1,b]=rings[j],n=a.length;
    for(let e=0;e<n;e++){
      const i=area<0?(e+1)%n:e,o=area<0?e:(e+1)%n,s=m.next,w=Math.max(1,Math.round(a[i].distanceTo(a[o])/bay));
      m.c.setHex(glass);
      for(const [y,r,c,u] of [[y0,a,i,0],[y0,a,o,w],[y1,b,o,w],[y1,b,i,0]])m.vertex(r[c].x,at(y,c),r[c].y,u,at(y,c)/floor,lit);
      m.indices.push(s,s+2,s+1,s,s+3,s+2);
    }
  }
  if(!cap)return;
  const [y,path]=rings.at(-1),s=m.next;
  m.c.setHex(roof);
  path.forEach((p,i)=>m.vertex(p.x,at(y,i),p.y));
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(path,[])){
    const [p,q,r]=[path[a],path[b],path[c]],up=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0;
    m.indices.push(s+a,s+(up?b:c),s+(up?c:b));
  }
}
function helipad(k,x,z,y,r=9,color=0x5d7f6a){
  k.shape(cylinder,0xc9cdcb,x,y+.5,z,r*2,1,r*2);
  k.shape(cylinder,color,x,y+1.1,z,r*1.8,.3,r*1.8);
  if(!k.detail)return;
  for(const s of [-1,1])k.box(0xf4f2ea,x+s*r*.3,y+1.4,z,r*.14,.12,r*.9);
  k.box(0xf4f2ea,x,y+1.4,z,r*.6,.12,r*.14);
}
function canopy(k,x,z,w,d,y,color=paint.white,yaw=0){
  const f=k.frame(x,z,yaw);
  f(color,0,y,0,w,.7,d);k.frame(x,z,yaw,true)(paint.gold,0,y-.5,0,w-1,.12,d-1);
  for(const s of [-1,1])f(paint.steel,s*(w/2-1),y/2,d/2-1,.6,y,.6);
}

// Bank marks, one unit high.
const disc=(r,x=0,y=0,n=18)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(tau*i/n),y+r*Math.sin(tau*i/n)]);
const bar=(x,y,w,h)=>[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]];
const ribbon=Array.from({length:17},(_,i)=>[i/16*2.4-1.2,.17*Math.sin(i/16*tau*1.75-.6)+i*.012]);
const mandiriRows=[[0xf6a21b,[...ribbon,...ribbon.slice().reverse().map(([x,y])=>[x-.1,y+.32])]]];
const briRows=[[0x00529c,[[-.38,-.5],[.38,-.5],[.5,-.38],[.5,.38],[.38,.5],[-.38,.5],[-.5,.38],[-.5,-.38]]],
  [0xffffff,bar(-.26,0,.13,.68)],[0xffffff,bar(-.02,.275,.36,.13)],[0xffffff,bar(-.02,0,.36,.13)],[0xffffff,bar(-.02,-.275,.36,.13)],
  [0xffffff,bar(.2,.14,.13,.28)],[0xffffff,[[.1,.02],[.24,.02],[.36,-.34],[.2,-.34]]]];
const bniRows=[[0xf15a23,bar(0,0,1,1)],[0xffffff,[[-.5,.12],[-.5,-.06],[.1,-.5],[.32,-.5]]],[0xffffff,[[-.1,.5],[.1,.5],[.5,-.02],[.5,-.24]]],[0xffffff,bar(-.02,.02,.2,.2)]];
const btnRows=[[0xe3262e,[[-.5,-.1],[.5,.18],[.42,.4],[-.4,.1]]]];
const star=Array.from({length:10},(_,i)=>[(i%2?.2:.5)*Math.sin(tau*i/10),(i%2?.2:.5)*Math.cos(tau*i/10)]);
const bsiRows=[[0xf9ad3c,star]];
const gadeRows=[[0x8cc540,disc(.36,-.42)],[0x35a853,disc(.36,0)],[0x0b7b3e,disc(.36,.42)]];

// A mark followed by its name on one wall. The point is the middle of the wall.
function brand(k,rows,name,text,x,y,z,size,yaw=0,color='#ffffff',gap=0,width=text.length*.62){
  const c=Math.cos(yaw),s=Math.sin(yaw),all=width+1.15,mark=(-all/2+.5)*size,word=(all/2-width/2)*size;
  emblem(k,name,rows,x+c*mark,y+gap,z-s*mark,size,yaw);
  wordmark(k,text,x+c*word+s*.35,y,z-s*word+c*.35,size*.86,yaw,color);
}
function mandiri(k,x,y,z,size,yaw=0,color='#ffffff'){
  const c=Math.cos(yaw),s=Math.sin(yaw);
  wordmark(k,'mandiri',x+s*.4,y,z+c*.4,size,yaw,color);
  emblem(k,'mandiri',mandiriRows,x+c*size*.8,y+size*.78,z-s*size*.8,size*.95,yaw);
}
const bri=(k,...a)=>emblem(k,'bri',briRows,...a);
const bni=(k,x,y,z,size,yaw,color='#ffffff')=>brand(k,bniRows,'bni','BNI',x,y,z,size,yaw,color);
function btn(k,x,y,z,size,yaw=0,color='#1f4fa3'){
  const c=Math.cos(yaw),s=Math.sin(yaw);
  wordmark(k,'btn',x+s*.35,y,z+c*.35,size,yaw,color);
  emblem(k,'btn',btnRows,x+c*size*.58,y+size*.5,z-s*size*.58,size*.52,yaw);
}

function wisma46(k,p){
  const {wisma46_glass:glass}=p.parts,teal=0x2b86a6,stone=0xd3c5a9;
  const shell=vec([[-19,16.4],[1,20.6],[15.7,21.2],[28.1,19.5],[28.1,-19.5],[15.7,-21.2],[1.4,-21.3],[-19,-17]]);
  // Concrete shell with small square windows, flared at the foot.
  loft(k,[[0,grow(shell,3)],[9,grow(shell,1.4)],[22,shell]],{glass:0x55707a,bay:5,cap:false});
  mass(k,shell,22,182,{style:'punched',wall:stone,trim:0xc4b596,floor:4,bay:2.7,roof:0xb9ad95});
  for(const z of [-19.6,19.6])k.box(stone,28.2,101,z,1,162,1);
  // Curved glass blade that rises out of the shell to a pen nib.
  const nib=grow(glass,.25),rise=nib.map(q=>202+30*Math.pow(Math.max(0,(17-q.x)/45),1.5));
  loft(k,[[0,grow(glass,2.6)],[16,nib],[202,nib]],{glass:teal,bay:2.6,cap:false});
  loft(k,[[202,nib],[rise,nib]],{glass:0x3b9cbb,bay:2.6,cap:false});
  k.shape(new THREE.ExtrudeGeometry(new THREE.Shape(grow(glass,-.6).map(q=>new THREE.Vector2(q.x,-q.y))),{depth:.6,bevelEnabled:false}).rotateX(-pi/2),0x8d9a9e,0,199,0,1,1,1);
  const tip=[-25,244,-.6];
  nib.forEach((q,i)=>{
    const r=nib[(i+1)%nib.length],a=[q.x,rise[i],q.y];
    k.beam(0xf0f2f0,a,[r.x,rise[(i+1)%nib.length],r.y],.55);
    if(k.detail||i%2===0)k.beam(0xe7ecec,a,tip,.32);
  });
  for(let i=1;i<4;i++)k.beam(0xe7ecec,[16-i*10,rise[0]+i*6,-9+i*1.6],[16-i*10,rise[0]+i*6,8-i*1.6],.3);
  k.beam(0xf4f5f3,[-24.6,226,-.6],[-26,250,-.6],.9);k.beam(0xf4f5f3,[-26,249,-.6],[-27.2,262,-.6],.42);
  // Banking hall and drum lobby between the two towers.
  const hall=vec([[38,21.5],[53,22],[64,20],[72,10.6],[75,-3],[77.5,-15],[88.5,-55.6],[56,-64],[45,-21.5],[38,-21]]);
  mass(k,hall,0,22,{style:'band',wall:0xe9dfc7,glass:0x3b6473,floor:5.5,roof:0xe6d6ae});
  mass(k,rect(33,2,11,34),0,9,{style:'curtain',wall:0xdfd6c2,glass:teal});
  for(const [x,z] of [[68,-44],[63,-22],[56,0]])plant(k,x,z,22,8,7,0xb7a98a);
  if(k.detail)for(let i=0;i<3;i++)k.box(0xf3e7c4,72-i*1.5,22.5,-38+i*13,26,.5,.8);
  canopy(k,2,27,22,9,6);
  bni(k,58,19.4,21.9,3.6,.12,'#20505c');
  wordmark(k,'WISMA 46',4,12.5,24.3,3,0,'#fff3d6');
  bni(k,8,176.5,21.9,7,0,'#20505c');bni(k,8,176.5,-22.2,7,pi,'#20505c');
}
function grahaBni(k,p){
  const wall=0xd9d2c4,glass=0x46565e,low=p.parts.grahaBni_low;
  const half=s=>vec([[2,-17],[12,-25],[33.2,-25],[33.2,13],[21.5,24],[10,24],[2,16]].map(([x,z])=>[s*x,z]));
  mass(k,rect(0,0,8,30),0,112,{style:'band',wall,glass});
  for(const [s,h] of [[1,126],[-1,114]]){
    mass(k,half(s),0,7,{style:'curtain',wall,glass:0x35505c,parapet:0});
    mass(k,half(s),7,h-9,{style:'band',wall,glass,floor:3.6,parapet:0});
    mass(k,grow(half(s),.4),h-9,h,{style:'plain',wall:0xe2dccf,roof:0xb2b6b0});
    // Curved bay window under the crown.
    mass(k,round(5.2,3,14,s*15.7,22.6),h-24,h-12,{style:'curtain',wall,glass:0x34424a,parapet:0});
    bni(k,s*15.7,h-4.4,24.8,5.2,0,'#29505c');
    bni(k,s*20,h-4.4,-25.8,5.2,pi,'#29505c');
    if(k.detail)for(const x of [3.4,32.4])k.box(wall,s*x,(h-9)/2,s>0||x<9?-19:-25.2,1.3,h-9,1);
  }
  helipad(k,18,-2,126,9);
  plant(k,-17,-3,114,16,18);
  mass(k,low,0,7,{style:'curtain',wall:0xe8e1d2,glass:0x3d6370});
  bni(k,33.6,121.6,-6,5.2,pi/2,'#29505c');
}
function bri2(k,p){
  mass(k,grow(p.path,1.6),0,9,{style:'grid',wall:0x8c5d50,trim:0x9a6a5b,glass:0x35525f,floor:9,bay:6,parapet:0});
  mass(k,p.path,9,132,{style:'curtain',glass:0x4f93c4,trim:0x9cc3da,floor:3.9,bay:3.6,parapet:0});
  // Glazed crown steps back behind louvres.
  [[-1.2,132,136],[-5,136,139],[-9,139,141.5]].forEach(([by,a,b])=>mass(k,grow(p.path,by),a,b,{style:'curtain',glass:0x6fa7c9,trim:0xc6d8de,floor:4,bay:3,roof:0x9aa6ab,parapet:.4}));
  k.shape(cylinder,0xb5614f,0,142.6,0,17,2.4,17);k.box(0x3d78b8,0,144.4,0,7,2.2,10);
  if(k.detail)for(const s of [-1,1])for(let i=0;i<4;i++)k.box(0xc6d8de,s*(20.6-i*1.6),136.4,0,.5,.6,40-i*3);
  for(const [s,yaw] of both){bri(k,-13,126,s*23.9,9,yaw);wordmark(k,'BANK BRI',s*5,126,s*24.2,6,yaw);}
  bri(k,-13,126,23.9,9,0);
  canopy(k,0,30,20,11,6,0x8c5d50);
  wordmark(k,'GEDUNG BRI II',0,7,36,2.2,0);
}
function bri1(k,p){
  const stone=0x8a5347,tower=chamfered(-6,2,50,36,10);
  mass(k,p.path,0,19,{style:'grid',wall:stone,trim:0x96604f,glass:0x3a5e74,floor:6.3,bay:6,roof:0x9b958c});
  mass(k,tower,19,84,{style:'band',wall:0x33485a,glass:0x5796c2,floor:3.8,bay:4,parapet:0});
  // Pale side walls lean against the glass front.
  for(const s of [-1,1]){
    k.frame(-6+s*20.2,2+13.2,s*pi/4)(0xd9d4cc,0,51.5,.2,14.6,65,.8);
    k.frame(-6+s*20.2,2-13.2,s*3*pi/4)(0xd9d4cc,0,51.5,.2,14.6,65,.8);
    k.box(0xd9d4cc,-6+s*25.2,51.5,2,.8,65,16);
  }
  if(k.detail)for(const s of [-1,1])for(let i=-2;i<=2;i++)k.box(0xb9d3e2,-6+i*6,51.5,2+s*18.4,.4,65,.4);
  mass(k,grow(tower,.8),84,93,{style:'plain',wall:0x55809f,roof:0xe9ebe8});
  mass(k,rect(-6,1,34,17),93,96.5,{style:'plain',wall:0xd7dbd8,roof:0xf3f4f0,parapet:.3});
  for(const [s,yaw] of both){
    bri(k,-6,90.4,2+s*18.9,4,yaw);
    wordmark(k,'BANK RAKYAT INDONESIA',-6,86.4,2+s*19.3,2.5,yaw);
  }
  k.box(paint.asphalt,-2,.2,30,46,.3,12);
  canopy(k,-8,28,24,10,7,stone);
  bri(k,-26,15.6,23.4,3.2);wordmark(k,'GEDUNG BRI I',-13,15.6,23.6,2.6);
  flags(k,18,33,3,11);
}
function menaraMandiri(k,p){
  const {menaraMandiri_two:two,menaraMandiri_link:link,menaraMandiri_hall:hall}=p.parts;
  const stone=0x9c958d,blue=0x4d96b0;
  for(const path of [p.path,two]){
    const x=path.reduce((s,q)=>s+q.x/4,0),z=path.reduce((s,q)=>s+q.y/4,0);
    const plan=vec([[-20.4,20.4],[-11,20.4],[-8,21.4],[8,21.4],[11,20.4],[20.4,20.4],[20.4,11],[21.4,8],[21.4,-8],[20.4,-11],[20.4,-20.4],[11,-20.4],[8,-21.4],[-8,-21.4],[-11,-20.4],[-20.4,-20.4],[-20.4,-11],[-21.4,-8],[-21.4,8],[-20.4,11]].map(([a,b])=>[x+a,z+b]));
    mass(k,plan,0,106,{style:'punched',wall:stone,trim:0x7f7a75,floor:3.9,bay:2.6,parapet:.6});
    // Blue glazed bays run up the middle of every side into the crown.
    for(let i=0;i<4;i++){
      const a=i*pi/2,f=k.frame(x+Math.sin(a)*21.3,z+Math.cos(a)*21.3,a);
      f(blue,0,57,.35,16.4,110,1);
      f(0x7fb8c6,0,113,-1.6,14,3,4);
      if(!k.detail)continue;
      for(let j=1;j<28;j++)f(0x9cc0c8,0,4+j*3.9,.95,16.4,.26,.2);
      for(let j=-2;j<=2;j++)f(0x84aebb,j*3.3,57,.95,.2,110,.2);
      for(const s of [-1,1])f(0x5b5a58,s*13.2,53,-.35,1.5,104,.5);
    }
    [[36,8,106,111],[30,8,111,115],[24,7,115,118.5]].forEach(([w,c,a,b])=>mass(k,chamfered(x,z,w,w,c),a,b,{style:'curtain',wall:0xe4e8e6,glass:0x74aebf,trim:0xe9ece9,floor:3,bay:2.4,roof:0xdfe3e0,parapet:.5}));
    k.shape(cylinder,0xd9dedb,x,119.6,z,13,2.2,13);
    for(const [s,yaw] of [...both,[1,pi/2],[-1,-pi/2]]){
      const side=Math.abs(Math.sin(yaw))>.5;
      mandiri(k,x+(side?s*22.4:0),103,z+(side?0:s*22.4),5.4,yaw);
    }
  }
  mass(k,link,0,11,{style:'curtain',wall:0xcbd3d0,glass:0x4f8792,roof:0x7f9a86});
  mass(k,hall,0,9,{style:'grid',wall:0xb9b0a3,trim:0xc4bbad,glass:0x3d5a66,floor:9,bay:8,parapet:0});
  mass(k,hall,9,27,{style:'band',wall:0xb9b0a3,glass:0x46606b,floor:6,roof:0xb5b7b3});
  mass(k,rect(-6,76,40,44),27,33,{style:'plain',wall:0xc4bcb0,roof:0xa7aba9});
  plant(k,-46,66,27,18,16);
  k.shape(cylinder,0x7a5b49,-43,.3,8,30,.5,30);k.shape(cylinder,paint.lawn,-43,.7,8,13,.6,13);
  if(k.detail)for(let i=0;i<8;i++)k.tree(-43+Math.cos(i*pi/4)*17,8+Math.sin(i*pi/4)*17,6);
  mandiri(k,-20,21,111.6,4.4);mandiri(k,22.2,21,74,4.4,pi/2);
}
function brilian(k,p){
  const glass=0x4e7f8e,fin=0xf0f3f2,z=15.5;
  mass(k,grow(p.path,1),0,20,{style:'curtain',wall:fin,glass:0x5a8f9d,trim:0xe4ebea,floor:5,parapet:0});
  mass(k,rect(-13.8,0,39,30),20,132,{style:'band',wall:0xb9ccd0,glass,floor:3.8,parapet:0});
  mass(k,rect(22,0,23,30),20,132,{style:'band',wall:0xb9ccd0,glass,floor:3.8,parapet:0});
  mass(k,rect(8.1,0,5,26),20,126,{style:'curtain',glass:0x37606d,trim:0x6f959d,floor:3.8,parapet:.4});
  // The blades rise to two rounded shoulders on either side of a slot.
  const top=x=>x<6?132+19*Math.sqrt(Math.max(0,1-((x+19)/(x<-19?14.6:32))**2)):132+16*Math.sqrt(Math.max(0,1-((x-13)/(x<13?8:21.4))**2));
  for(const [a,b] of [[-33.4,5.6],[10.6,33.6]]){
    const pts=[[a,131.8]];
    for(let i=0;i<=12;i++){const x=a+(b-a)*i/12;pts.push([x,Math.max(131.9,top(x)-.8)]);}
    pts.push([b,131.8]);
    k.shape(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q=>new THREE.Vector2(...q))),{depth:29.6,bevelEnabled:false}),0x7fa3ab,0,0,-14.8,1,1,1);
    const n=Math.round((b-a)/(k.detail?2.45:5));
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*i/n,h=top(x);
      for(const s of [-1,1])k.box(fin,x,h/2+3,s*z,k.detail?.75:1.5,h-6,1.5);
      k.box(fin,x,h-.2,0,k.detail?.75:1.5,.9,2*z+1.5);
    }
  }
  // Planted terraces on the east side.
  for(let j=0;j<(k.detail?27:7);j++){
    const y=26+j*(k.detail?4:16);
    k.box(0xe9efec,34.4,y-1.1,0,1.8,.6,28);k.box(j%2?0x5e8f4d:0x73a45a,34.7,y,0,1.5,k.detail?1.7:5,27);
  }
  bri(k,21.6,126,16.6,10);bri(k,-14,126,-16.6,10,pi);
  canopy(k,-6,24,34,15,8,0xf4f6f4);
  wordmark(k,'MENARA BRILiaN',-6,9.8,31.8,2.5,0,'#0b5cab');
  k.box(0xd8d4c8,0,.2,24,66,.3,16);flags(k,26,27,3,12);
}
function menaraBni(k,p){
  const gold=0xb58a52,cx=80,h=137;
  // Long parking podium with bronze louvres and a roof garden.
  mass(k,p.path,0,7,{style:'curtain',wall:0x3f4a50,glass:0x2f4c58,trim:0x55636a,floor:7,parapet:0});
  mass(k,p.path,7,23,{style:'band',wall:gold,glass:0x30373b,trim:0xd9d2c3,floor:4,roof:0xc7794f});
  const west=vec([[-101,-7],[-98,-15.5],[-91,-19.4],[-52,-19.4],[-48,-15],[-48,14],[-52,18.4],[-88,18.4],[-97,14],[-101,4]]);
  mass(k,west,23,38,{style:'curtain',wall:0xe7eceb,glass:0x5fa9b8,trim:0xa9cbd1,floor:5,roof:0x8d989b,parapet:1.4});
  k.box(0xeef0ec,-74,41.4,-2,38,4,20);
  // Coloured screen wrapped round the western drum.
  walls(grow(west,.35),(a,b,len,x,z,yaw)=>{
    if(x>-52)return;
    const f=k.frame(x,z,yaw,true);
    f([0xcf2f4a,0xe8793a,0x7b3f8e,0x1c8c93][Math.abs(Math.round(x+z))%4],0,33.6,.12,len+.2,7.4,.2);
  });
  k.box(0x2f7fb0,-16,23.9,-1,30,.3,16);k.box(0xe58c4b,-16,24.2,-1,26,.2,12.6);
  if(k.detail){k.box(0xf4f2ea,-16,24.4,-1,.3,.15,12.6);for(let i=0;i<9;i++)k.tree(6+i*5,i%2?-13:13,5+24*.0);}
  // Bamboo tower: an oval that turns and swells between its joints.
  const n=k.detail?28:16,levels=k.detail?30:10,ring=j=>{
    const t=j/levels,b=1+.05*Math.sin(t*tau*2.5)-.05*t;
    return round(24.4*b,18*b,n,cx,0,.55*Math.sin(t*pi*1.4));
  };
  const rings=Array.from({length:levels+1},(_,j)=>[j===levels?ring(j).map(q=>h-9+9*(q.x-cx+24)/48):j/levels*(h-9),ring(j)]);
  loft(k,rings,{glass:0x4f93a8,bay:2.4,floor:4.1,cap:false});
  k.shape(cylinder,0x9fb0b4,cx,h-10,0,40,1,30);helipad(k,cx,0,h-9.5,8,0x5f8f63);
  const rim=rings.at(-1);
  rim[1].forEach((q,i)=>k.beam(0xeaf1f1,[q.x,rim[0][i],q.y],[rim[1][(i+1)%n].x,rim[0][(i+1)%n],rim[1][(i+1)%n].y],.4));
  // White seams climb the glass in both directions.
  for(let s=0;s<(k.detail?4:2);s++)for(const way of [-1,1])for(let j=0;j<levels;j++){
    const at=q=>{const r=ring(q),i=((Math.round(s*n/4+way*q*n/levels*.62)%n)+n)%n,c=grow(r,.2)[i];return [c.x,q/levels*(h-9),c.y];};
    k.beam(0xd6e6e8,at(j),at(j+1),.3);
  }
  if(k.detail)for(let j=1;j<levels;j++)ring(j).forEach((q,i,r)=>{const e=r[(i+1)%n],y=j/levels*(h-9);
    k.frame((q.x+e.x)/2,(q.y+e.y)/2,Math.atan2(e.y-q.y,q.x-e.x))(0xbdd6da,0,y,0,q.distanceTo(e),.35,.35);});
  bni(k,cx,122,18.6,7,0);bni(k,cx,122,-18.6,7,pi);
  bni(k,-74,33.6,18.9,5,0);bni(k,-74,33.6,-20,5,pi);
}
function menaraBtn(k,p){
  const wall=0xeceae6,glass=0x3d6c94,trim=0xd8d9d8;
  mass(k,p.path,0,24,{style:'grid',wall,glass:0x35566f,trim:wall,floor:6,bay:6});
  // White annex at the back, podium under the tower.
  mass(k,rect(-43.3,0,47.5,32.6),24,37,{style:'punched',wall,trim,glass,bay:3,roof:0x9fb0ae});
  mass(k,rect(15,0,74,27.4),24,42,{style:'grid',wall,glass,trim:wall,floor:4.5,bay:7});
  const tower=rect(14,0,64,24);
  mass(k,tower,42,99,{style:'band',wall,glass,floor:3.8,parapet:0,roof:0xa9aca8});
  mass(k,grow(tower,.5),99,105,{style:'plain',wall:0xf1f0ec,roof:0xb5b7b2,parapet:1.2});
  // Tall glazed bays end in pointed gables.
  const gable=(f,u,w,y0,y1,lift)=>{f(0x34648f,u,(y0+y1)/2,.55,w,y1-y0,.7);
    for(let i=0;i<3;i++)f(0x34648f,u,y1+lift*(i+.5)/3,.5,w*(1-(i+.7)/3.3),lift/3+.05,.66);};
  for(const [s,yaw] of both){
    const f=k.frame(14,s*12,yaw);
    gable(f,0,20,46,94,0);gable(f,-20,5.6,46,90,5);gable(f,20,5.6,46,90,5);
    for(const u of [-31,-25,-14.5,14.5,25,31])f(wall,u,70.5,.6,2,57,1);
    if(k.detail){for(let j=0;j<13;j++)f(trim,0,48+j*3.8,.95,20,.24,.2);for(const y of [52,68,84])f(wall,0,y,1.1,46,.8,.4);}
  }
  for(const s of [-1,1]){
    const f=k.frame(14+s*32,0,s*pi/2);
    gable(f,0,7,46,90,6);for(const u of [-11,-5,5,11])f(wall,u,70.5,.6,1.6,57,1);
    btn(k,14+s*32.9,99,0,6.4,s*pi/2);
  }
  for(const [s,yaw] of both)btn(k,14+s*24,101,s*12.8,6.2,yaw);
  plant(k,-2,0,105,18,10);
  // Glass skylight over the banking hall by the canal side.
  for(let i=0;i<4;i++)k.box(i%2?0x8fb7c4:0x7aa8b8,57,24.9+i*1.3,0,11-i*2.6,1.3,15-i*1.4);
  canopy(k,71,0,13,9,6,wall,pi/2);
  btn(k,67.8,20.6,0,3.4,pi/2);
  k.box(paint.lawn,82,.2,-6,20,.3,22);
  if(k.detail)for(let i=0;i<6;i++)k.tree(76+i%3*7,-14+(i>2?14:0),6);
  flags(k,76,13,3,11,pi/2);
}
function menaraBtn2(k,p){
  const {menaraBtn2_core:core}=p.parts,glass=0x3a4d5c;
  mass(k,p.path,0,20,{style:'band',wall:0xcfd3d1,glass:0x3c5866,floor:5,roof:0xa7b0a7});
  mass(k,core,20,110,{style:'band',wall:0x8f9ba3,glass,floor:3.8,parapet:0});
  // Curved screens stand above the roof on the long sides.
  const long=[];walls(core,(a,b,len,x,z,yaw)=>{if(Math.abs(Math.cos(yaw))>.95&&len>12)long.push([len,x,z,yaw]);});
  for(const [len,x,z,yaw] of long){
    const f=k.frame(x,z,yaw);f(glass,0,114,-.2,len,8.6,.8);f(0xc9d2d5,0,118.4,-.2,len+.3,.5,1.2);
    if(k.detail){for(let i=0;i<=Math.round(len/6);i++)f(0xa9b6bd,(i/Math.round(len/6)-.5)*len,69,.25,.35,98,.3);f(0xdde2e2,0,111,.2,len,.5,.5);}
  }
  for(const s of [-1,1]){k.box(0x2a3a45,-12.4+s*18,64,0,3,90,8);if(k.detail)for(let j=0;j<22;j++)k.box(0x9fabb0,-12.4+s*19.6,24+j*4,0,.4,.4,8);}
  plant(k,-14,0,110,22,12);
  btn(k,-10,114.4,14.3,6.4,0,'#ffffff');btn(k,-14,114.4,-14.3,6.4,pi,'#ffffff');
  // White sail canopy on the podium garden.
  for(let i=0;i<3;i++)k.shape(drum,0xf5f4ee,21,22.6,-7+i*7,7,2.4,5);
  k.box(paint.lawn,23,20.7,0,12,.4,22);
  canopy(k,-2,20,20,8,6,0xdadedc);btn(k,8,16.4,16.4,3.2,0,'#1f4fa3');
}
function mandiriDigital(k,p){
  const {mandiriDigital_base:base,mandiriDigital_east:east,mandiriDigital_west:west}=p.parts,glass=0x2c3f49;
  const terraces=(path,h)=>{for(let y=0,i=0;y<h;y+=5,i++){
    mass(k,grow(path,-i*.45),y,y+3.6,{style:'curtain',wall:0x3b4d55,glass:0x35525e,trim:0x5e747c,floor:3.6,parapet:0});
    mass(k,grow(path,-i*.45+.5),y+3.6,y+5,{style:'plain',wall:0xe3dbca,roof:0x8b9a7c,parapet:.3});
  }};
  terraces(west,20);terraces(east,20);terraces(base,10);
  k.box(0x3f8f6b,-10,20.8,-68,42,.3,26);k.box(0xc76a4a,-10,21.1,-68,30,.25,17);
  if(k.detail){k.box(0xf4f2ea,-10,21.3,-68,.3,.12,17);for(const s of [-1,1])for(let i=0;i<5;i++)k.beam(0xe7e7e0,[-31+i*10.5,20.6,-68+s*13],[-31+i*10.5,26,-68+s*13],.14);}
  // Dark prism whose corner facets open and close on the way up.
  const w=41,d=32.4,cut=(a,b)=>vec([[-w/2+a,d/2],[w/2-b,d/2],[w/2,d/2-b],[w/2,-d/2+a],[w/2-a,-d/2],[-w/2+b,-d/2],[-w/2,-d/2+b],[-w/2,d/2-a]]);
  const rings=[[0,cut(3,3)],[34,cut(3,3)],[72,cut(1,8)],[118,cut(7,1.2)],[138,cut(3,3)]];
  loft(k,rings,{glass,bay:3,floor:4.3,cap:false});
  loft(k,[[138,cut(3,3)],[[150,146,146,143,143,146,146,150],grow(cut(3,3),-1.4)]],{glass:0x35505c,bay:3,cap:false});
  mass(k,cut(4,4),135,139,{style:'plain',wall:glass,roof:0x6f7a7c,parapet:0});plant(k,0,0,139,20,12);
  for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){
    const [y0,a]=rings[j-1],[y1,b]=rings[j];k.beam(0x8a9ca4,[a[i].x,y0,a[i].y],[b[i].x,y1,b[i].y],.28);
  }
  if(k.detail)for(let y=8;y<136;y+=4.3){
    const j=rings.findIndex(r=>r[0]>y),[y0,a]=rings[j-1],[y1,b]=rings[j],t=(y-y0)/(y1-y0),r=a.map((q,i)=>q.clone().lerp(b[i],t));
    r.forEach((q,i)=>{const e=r[(i+1)%8],yaw=Math.atan2(q.y-e.y,e.x-q.x);k.frame((q.x+e.x)/2,(q.y+e.y)/2,yaw)(0x4d626c,0,y,0,q.distanceTo(e),.26,.5);});
  }
  for(const [s,yaw] of both)mandiri(k,0,128,s*17,6.4,yaw);
  mandiri(k,21.4,128,0,5.4,pi/2);mandiri(k,-21.4,128,0,5.4,-pi/2);
  mandiri(k,0,17,37.8,2.6,0,'#17456b');
}
function wismaMandiri(k,p){
  const {wismaMandiri_one:one,wismaMandiri_base:base}=p.parts,stone=0x9b8872,dark=0x4b4640;
  const crown=(path,y,h)=>{mass(k,grow(path,2.4),y,y+h,{style:'plain',wall:0xa8957e,roof:0x85827a,parapet:.6});mass(k,grow(path,3),y,y+1.4,{style:'plain',wall:0x8d7b67,parapet:0});};
  mass(k,grow(p.path,1.2),0,9,{style:'grid',wall:stone,trim:stone,glass:dark,floor:9,bay:5});
  mass(k,p.path,9,88,{style:'fins',wall:stone,glass:0x514d47,trim:0xa3917b,floor:3.8,bay:3.4,parapet:0});
  mass(k,grow(p.path,-.5),88,92,{style:'grid',wall:dark,glass:0x33302c,trim:stone,floor:4,bay:3.4,parapet:0});
  crown(p.path,92,10);
  if(k.detail)walls(grow(p.path,2.4),(a,b,len,x,z,yaw)=>{if(len<20)return;const f=k.frame(x,z,yaw);for(let i=-3;i<=3;i++)f(0x3a3530,i*4.4,96.8,.1,1.5,4.6,.3);});
  helipad(k,1,-1,102.4,8.5,0x6f7d78);
  for(const x of [-13,13])k.beam(0xc9ccc9,[x,102,12],[x,115,12],.35);
  mass(k,base,0,7,{style:'band',wall:stone,glass:0x3f3b36});
  mass(k,grow(one,-.4),0,56,{style:'fins',wall:stone,glass:0x514d47,trim:0xa3917b,floor:4,bay:3.4,parapet:0});
  const b=new THREE.Box2().setFromPoints(one),x=(b.min.x+b.max.x)/2;
  for(const z of [b.min.y,b.max.y])k.box(0xa6937c,x,31,z,b.max.x-b.min.x+.4,50,1.6);
  crown(one,56,7);plant(k,x,0,63,12,16,0x8d877c);
  mandiri(k,x,49,b.max.y+1,5,0);mandiri(k,x,49,b.min.y-1,5,pi);
  for(const [s,yaw] of both)mandiri(k,0,95.8,s*23,4.4,yaw);
  mandiri(k,23,95.8,0,4.4,pi/2);mandiri(k,-23,95.8,0,4.4,-pi/2);
  canopy(k,0,-26,16,9,6,stone);
}
// Neighbours on Medan Merdeka Selatan: blue glass behind closely spaced blades.
function blades(k,path,y0,y1,fin,glass,step=2.2){
  mass(k,path,y0,y1-3,{style:'band',wall:glass,glass,floor:4,bay:3,parapet:0,roof:0xb9bdb9});
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),n=Math.round(len/(k.detail?step:step*2.6));
    for(let i=0;i<=n;i++)f(fin,(i/n-.5)*len,(y0+y1)/2,.7,k.detail?.62:1.5,y1-y0,1.5);
    f(fin,0,y1-2,.1,len,2.6,.5);
  });
}
function danareksa(k,p){
  const back=p.parts.danareksa_back,wood=0xc78a52;
  mass(k,grow(p.path,-2),0,9,{style:'curtain',wall:0xe8e6df,glass:0x7a979d,trim:wood,floor:9,bay:4,parapet:0});
  mass(k,grow(p.path,2.6),9,11,{style:'plain',wall:wood,roof:0xd9d3c5,parapet:.3});
  k.box(wood,-32,9.6,0,8,1.2,30);
  blades(k,p.path,11,95,0xeef1f2,0x4f7fa8);
  // A folded slot opens the front near the top.
  for(const [x,z,yaw] of [[-27.4,3,-pi/2],[-10,17.4,0]]){
    const f=k.frame(x,z,yaw);
    for(let i=0;i<5;i++)f(0x35648d,0,60+i*7,.45,1.6+i*1.1,7,1.2);
    f(0xf6f7f5,-3.4,78,1.1,.8,36,1);f(0xf6f7f5,3.4,78,1.1,.8,36,1);
  }
  plant(k,6,0,92,24,14);plant(k,-14,2,92,10,10,0x3f74a6);
  mass(k,back,0,30,{style:'band',wall:0xe9e9e4,glass:0x4c6f86,floor:4.2,roof:0xece8dc});
  plant(k,56,6,30,14,10);
  wordmark(k,'danareksa',-28.6,90,-3,4.4,-pi/2,'#123f75');wordmark(k,'danareksa',0,90,18,4.4,0,'#123f75');
  wordmark(k,'MENARA DANAREKSA',-36.4,9.7,0,1.3,-pi/2,'#ffffff');
}
function bsiTower(k){
  const cream=0xf1e9d6,wood=0xcaa15f,tower=rect(-13,0,67,31);
  mass(k,rect(33.6,0,26,31),0,34,{style:'band',wall:0xe8e2d3,glass:0x4d7279,floor:3.8,roof:0xd8d5ca});
  mass(k,grow(tower,-1.6),0,9,{style:'curtain',wall:cream,glass:0x5f8d8c,trim:wood,floor:9,bay:4,parapet:0});
  mass(k,grow(tower,1.2),9,10.6,{style:'plain',wall:wood,roof:0xd9d3c5,parapet:.2});
  blades(k,tower,10.6,92,cream,0x3f7f86);
  // Gilded window screen up the middle of the front and the east side.
  for(const [x,z,yaw,w] of [[-47.2,0,-pi/2,9],[-13,-16.2,pi,16]]){
    const f=k.frame(x,z,yaw);
    f(0x2f6f76,0,50,.4,w,74,1.2);
    for(let i=0;i<(k.detail?18:6);i++)f(0xd9b26a,0,15+i*(k.detail?4.1:12.3),1.2,w,.5,.5);
  }
  plant(k,-14,0,89,30,14);plant(k,-36,0,89,9,12);
  // Bridge to Menara Danareksa across the shared forecourt.
  k.box(0xdfe4e2,3,33,-45.4,8,4.6,58);k.box(0x5a8088,3,33.4,-45.4,8.4,2.2,57.6);
  const f=k.frame(-48.2,0,-pi/2);
  f(0xf6f3ea,0,85.5,0,20,8,.8);
  emblem(k,'bsi',bsiRows,-48.7,88,6.4,3.4,-pi/2);wordmark(k,'BSI',-48.9,85.2,0,6.6,-pi/2,'#008f8a');
  k.box(0xf6f3ea,-13,85.5,-17.4,24,8,.6);wordmark(k,'BSI',-13,85.4,-17.9,6.6,pi,'#008f8a');emblem(k,'bsi',bsiRows,-20.5,88,-17.8,3.4,pi);
  k.box(0xf6f3ea,-13,85.5,17.4,24,8,.6);wordmark(k,'BSI',-13,85.4,17.9,6.6,0,'#008f8a');emblem(k,'bsi',bsiRows,-5.5,88,17.8,3.4);
}

// Hipped or gabled tile roof with the ridge along w.
function tiles(k,x,z,w,d,y,h,color,yaw=0,ridge=Math.max(.02,(w-d)/2/w)){
  const [a,b,c,e,r,s]=[[-.5,0,.5],[.5,0,.5],[.5,0,-.5],[-.5,0,-.5],[-ridge,1,0],[ridge,1,0]];
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute([a,b,s,a,s,r,b,c,s,c,e,r,c,r,s,e,a,r].flat(),3));
  k.shape(geometry,color,x,y,z,w,h,d,yaw);
  k.frame(x,z,yaw)(0xe9e2d2,0,y-.15,0,w+.2,.4,d+.2);
}
function doorway(k,x,z,yaw,w=10,y=4.6,color=paint.white,out=5){
  const f=k.frame(x,z,yaw);
  f(color,0,y,out/2,w,.7,out);k.frame(x,z,yaw,true)(paint.gold,0,y-.45,out/2,w-1,.12,out-.8);
  for(const s of [-1,1])f(color,s*(w/2-.5),y/2,out-.5,.6,y,.6);
  f(0x35505e,0,y/2-.2,.2,w-2,y-.7,.3);
}

function askrindo(k,p){
  const c=[-1,-1],glass=0x3f5e6b,wall=0xe5e0d3;
  mass(k,p.path,0,6,{style:'curtain',wall,glass,floor:6,parapet:0});
  mass(k,round(19,18.4,26,...c),6,27,{style:'band',wall:0x9fb0b3,glass,floor:4,roof:0x8d7360});
  mass(k,rect(5,5.5,29,29),6,36,{style:'band',wall:0x8798a0,glass:0x34505e,floor:4,roof:0x8a6e59});
  // White colonnade that runs round the top of the drum.
  const n=k.detail?34:14;
  for(let i=0;i<=n;i++){
    const a=pi*.55+i/n*pi*1.16,q=[c[0]+Math.cos(a)*18.2,c[1]+Math.sin(a)*17.7];
    k.box(0xf2efe6,q[0],30,q[1],.7,6,.7);
    if(i<n){const b=pi*.55+(i+1)/n*pi*1.16,r=[c[0]+Math.cos(b)*18.2,c[1]+Math.sin(b)*17.7];
      k.beam(0xf6f3ea,[q[0],33.3,q[1]],[r[0],33.3,r[1]],.8);}
  }
  plant(k,8,2,36,9,8,0xd8d8d2);
  for(const [x,z,yaw] of [[5,20.4,0],[19.9,6,pi/2],[-9.9,12,-pi/2]])wordmark(k,'ASKRINDO',x+Math.sin(yaw)*.4,33,z+Math.cos(yaw)*.4,z===12?2:3.4,yaw,'#ffffff');
  doorway(k,1,20.5,0,12);k.box(paint.paving,2,.2,27,24,.3,11);
}
function jamkrindo(k,p){
  const glass=0x3b5f63,wall=0xd9d5c8;
  mass(k,p.path,0,8,{style:'grid',wall,glass,trim:wall,floor:8,bay:5,parapet:0});
  mass(k,grow(p.path,-.3),8,62,{style:'band',wall:0x87a09d,glass,floor:4});
  k.box(wall,0,36,-20.6,45,54,1.4);
  for(const s of [-1,1])k.box(wall,s*22.6,36,-13,1.2,54,14);
  // Wide round crown over the rounded street front.
  k.shape(cylinder,wall,-4,63.5,0,24,4,24);
  k.shape(cylinder,0xefebdf,-4,66.8,0,34,2.8,34);k.shape(cylinder,0xb9b3a6,-4,68.4,0,31,.5,31);
  k.shape(cylinder,0xd9d4c6,-4,69,0,20,1.2,20);k.shape(cylinder,0x8a8478,-4,70.6,0,4,2,4);
  wordmark(k,'JAMKRINDO',3,57.6,21,4.2,0,'#ffffff');wordmark(k,'JAMKRINDO',0,57.6,-21.8,4.2,pi,'#1c4f8c');
  emblem(k,'jamkrindo',[[0x1c4f8c,disc(.5)],[0xf2a73b,[[-.3,-.1],[0,.36],[.3,-.1],[.12,-.1],[.12,-.36],[-.12,-.36],[-.12,-.1]]]],-13.6,57.6,20.2,4.4,0);
  doorway(k,4,20.4,0,12,5);
}
function jasindo(k,p){
  const glass=0x3f6470,wall=0xdfe0da;
  mass(k,p.path,0,5,{style:'curtain',wall,glass,floor:5,parapet:0});
  mass(k,vec([[-19,14.2],[20,14.6],[22.8,11.8],[22.8,-11.8],[20,-14.6],[-17.2,-14.6],[-17.2,-4.2],[-22.8,-4.2],[-22.8,10.4]]),5,46,{style:'band',wall:0xa9b7b8,glass,floor:3.8,roof:0x8b8f8a});
  mass(k,rect(4,-2,30,16),46,51,{style:'plain',wall,roof:0x87897f});mass(k,rect(11,-6,14,8),51,55,{style:'plain',wall,roof:0x9b9c94});
  // White sail wall on the street side.
  k.shape(new THREE.ExtrudeGeometry(new THREE.Shape([[-6,0],[7,0],[7,56],[2,53],[-6,45]].map(q=>new THREE.Vector2(...q))),{depth:1.1,bevelEnabled:false}).rotateY(-pi/2),0xf1f0ea,-23,0,5,1,1,1);
  wordmark(k,'JASINDO',-24.5,41.5,5,3,-pi/2,'#10357a');wordmark(k,'GRAHA JASINDO',2,43.6,15,2.8,0,'#ffffff');
  emblem(k,'jasindo',[[0x1d4e9e,disc(.5)],[0xf3c13a,disc(.24,.1,.08)]],-24.3,47.4,6.5,3.6,-pi/2);
  doorway(k,-24.2,5,-pi/2,9,4.4);
}
function gadeTower(k){
  const glass=0x3a6f98,white=0xeef1ee,body=vec([[-19.4,12.8],[21.4,11.6],[21.4,-11.4],[-18.2,-13.2],[-18.8,-9],[-21.2,-9],[-21.4,8.8],[-19.4,9]]);
  mass(k,grow(body,.4),0,14,{style:'curtain',wall:white,glass:0x517f96,trim:0xdfe6e4,floor:5,parapet:0});
  mass(k,body,14,94,{style:'curtain',wall:white,glass,trim:0x7ba3bd,floor:3.9,bay:3,parapet:0});
  mass(k,grow(body,-3),94,99,{style:'band',wall:white,glass,floor:5,roof:0xb7bcb8});
  // White double-storey lattice on the long sides, sky gardens on the ends.
  for(const [s,yaw] of both){
    const f=k.frame(1.2,s*12.3,yaw);
    for(let j=0;j<=10;j++)f(white,0,14+j*8,.7,41,.9,1.4);
    for(let i=0;i<=6;i++)f(white,(i/6-.5)*40.4,54,.7,.9,80,1.4);
    if(k.detail)for(let j=0;j<10;j++)for(let i=0;i<6;i++)if((i+j)%3===0)f(0x9fd0de,((i+.5)/6-.5)*40.4,18+j*8,.35,5.6,6.6,.3);
  }
  for(const s of [-1,1])for(let j=0;j<10;j++){
    const f=k.frame(s*21.6,0,s*pi/2);f(white,0,17+j*8,.6,s>0?22:16,.9,2);
    if(k.detail)f(0x5f9150,0,18+j*8,.9,s>0?18:13,1.1,1);
  }
  // Round golden emblem on the roof mast.
  k.box(white,-1,97,0,4,8,3);k.shape(cylinder.clone().rotateX(pi/2),0xd9a83c,-1,104,0,8,8,1);k.shape(cylinder.clone().rotateX(pi/2),0x2f9e55,-1,104,0,5.6,5.6,1.4);
  for(const [s,yaw] of both){
    k.box(white,1,90,s*14.1,30,7,.5);
    emblem(k,'gade',gadeRows,1-s*10.6,90,s*14.4,4,yaw);wordmark(k,'Pegadaian',1+s*2.8,90,s*14.9,3.7,yaw,'#12813f');
  }
  // Round court towards the park.
  k.shape(cylinder,0xd6cfbf,41,.25,-2,20,.4,20);k.shape(cylinder,0x86a863,41,.5,-2,12,.4,12);k.shape(cylinder,0xe9e4d6,41,.75,-2,6,.4,6);
  doorway(k,22,-1,pi/2,12,5,white);
}
function menaraPnm(k,p){
  const low=p.parts.menaraPnm_low,glass=0x2e5f93;
  mass(k,p.path,0,5,{style:'curtain',wall:0xc9cfd0,glass:0x2b4a63,floor:5,parapet:0});
  mass(k,grow(p.path,.3),5,19,{style:'band',wall:0xaab1b1,glass:0x5b676b,floor:2.2,parapet:0});
  mass(k,p.path,19,66,{style:'curtain',glass,trim:0x5f8bb3,floor:3.9,bay:3,parapet:1.6,roof:0x7f8a87});
  mass(k,low,0,21,{style:'band',wall:0xd9d6cb,glass:0x4a5f68,floor:4.2,roof:0xc7c1b0});
  // Pale green blades on one flank.
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(Math.sin(yaw)>-.9)return;
    const f=k.frame(x,z,yaw),n=k.detail?16:6;for(let i=0;i<=n;i++)f(0xbccdb6,(i/n-.5)*len,43,.6,.45,47,1.2);
  });
  plant(k,2,-1,66,14,12,0x7e8b90);
  wordmark(k,'PNM',2,62,18.4,5,0,'#ffffff');wordmark(k,'PNM',22.5,62,11,4,pi/2,'#ffffff');
  wordmark(k,'MENARA PNM',2,18.6,31.4,2,0,'#1e4e86');
}
function taspen(k,p){
  const wall=0xe3e2da,glass=0x41636f;
  mass(k,rect(-1.5,2,51.4,23.4),0,15,{style:'band',wall,glass,floor:5,roof:0xd9d8d0});
  for(const s of [-1,0,1])k.box(s?0xf1f0ea:0x8fb2bd,-1+s*15,16.4,0,12,1.8,14);
  for(const [x,w,deck] of [[-44.5,34.4,0x6f8468],[43,37.4,0x7d8886]]){
    mass(k,rect(x,0,w,27),0,26,{style:'grid',wall,glass,trim:0xecebe3,floor:4.3,bay:w>35?5.3:5,roof:deck,parapet:1.4});
    plant(k,x+6,0,26,9,8,0x8ea0a6);
    if(k.detail)for(let i=0;i<5;i++)k.box(x<0?0x4d6350:0x9aa5a3,x-12+i*2.6,26.7,-3,.7,1,12);
    for(const [s,yaw] of both){k.box(0xecebe3,x,24.6,s*13.9,w-.6,3.6,.8);wordmark(k,'TASPEN',x,24.6,s*14.6,2.5,yaw,'#063f7d');}
  }
  emblem(k,'taspen',[[0x0a5aa6,disc(.5)],[0xf4c430,[[0,.4],[.34,0],[0,-.4],[-.34,0]]]],5.6,17.2,-10.5,3.4,pi);
  k.box(0xf1f0ea,-1,17,-10,22,4.6,.8);wordmark(k,'TASPEN',-3,17.1,-10.7,2.9,pi,'#063f7d');
  doorway(k,-1,-10.2,pi,14,4.6);k.box(paint.paving,-1,.2,-17,46,.3,7);
  flags(k,-18,-17,3,11);
}
function asabri(k){
  const dark=0x2d3e48,wall=0xcfcdc4;
  // Dark slab to the south, stepped lower wing to the north-east.
  const slab=vec([[-34.3,11.6],[-26,17.2],[-24,18.4],[-11,18.4],[-11,-17.8],[-11,-31.8],[-34.4,-31.8]]);
  mass(k,vec([[-28,21],[-14.8,28.5],[-11.8,23],[0,29.4],[3.7,23.2],[18.6,31.6],[34.3,5.9],[14.4,-5.7],[10.5,2.8],[6,.3],[5.8,-31.7],[-4.8,-31.8],[-4.6,-17.6],[-11,-17.6],[-11,17]]),0,17,{style:'band',wall,glass:0x42555c,floor:4.2,roof:0x8b908b});
  mass(k,vec([[-11,18],[-11.8,22],[0,27.6],[8,14],[2,2],[-11,2]]),17,25,{style:'band',wall,glass:0x42555c,roof:0x7f8580});
  mass(k,vec([[16,28.4],[30.5,6.2],[16,-2.5],[8,12],[4,21.6]]),17,21,{style:'band',wall,glass:0x42555c,roof:0x969a94});
  mass(k,slab,0,35,{style:'fins',wall:dark,glass:0x32505f,trim:0x55656c,floor:4,bay:3.4,roof:0xc3beb0});
  tiles(k,-22.8,-8,42,19,35.6,3.2,0xc9c4b6,pi/2);
  for(const [x,z] of [[9,20],[16,16],[-3,14]])k.box(0xd9d8d0,x,x<0?25.8:21.7,z,5,1.6,3);
  wordmark(k,'ASABRI',-35.2,31.5,-10,4,-pi/2,'#ffffff');wordmark(k,'ASABRI',-22,31.5,19.2,3,0,'#ffffff');
  emblem(k,'asabri',[[0xf4c430,star],[0xc8202f,disc(.17)]],-34.9,31.5,-21,4.6,-pi/2);
  doorway(k,-35.2,-8,-pi/2,16,5,0xd9d6cb);k.box(paint.asphalt,-46,.2,-8,14,.3,30);k.box(paint.lawn,-58,.25,-8,8,.4,28);
  flags(k,-56,8,3,12,pi/2);
}
function jasaRaharja(k,p){
  const teal=0x2c7f78,white=0xf0f1ed,aula=p.parts.jasaRaharja_aula;
  mass(k,rect(-.4,0,35.6,32),0,7,{style:'curtain',wall:white,glass:teal,floor:3.5,parapet:0});
  mass(k,rect(1,0,32,28.6),7,36,{style:'curtain',wall:white,glass:teal,trim:0x8fc0ba,floor:3.6,bay:3,roof:0xc4c8c6});
  k.box(white,-.3,7.3,0,37.4,1.3,33.4);
  for(const s of [-1,1]){
    k.box(white,9,22,s*15.2,15,29,1);
    for(let i=0;i<4;i++)k.shape(drum,white,-15.6+i*5,21.8,s*15.6,1.3,29,1.3);
    k.shape(drum,white,-16.9,21.8,s*9,1.3,29,1.3);k.shape(drum,white,-16.9,21.8,s*3.4,1.3,29,1.3);
  }
  if(k.detail)for(let j=2;j<9;j++)for(const s of [-1,1])k.box(white,-16.4,5+j*3.6,s*12.3,1,.5,7);
  k.box(white,0,36.6,0,34.6,1.4,31);k.box(0xdfe3e1,9,38.6,0,14,2.8,26);k.shape(cylinder,0x7fa6b4,-3,39,-9,6.4,4,6.4);plant(k,-9,5,37.2,8,12);
  // Vaulted hall behind the tower.
  mass(k,aula,0,9,{style:'band',wall:white,glass:0x4b7d7a,parapet:0});
  const n=k.detail?10:5;for(let i=0;i<n;i++){const a=(i+.5)/n*pi;k.beam(0xf4f2ea,[33-Math.cos(a)*12.6,8.8+Math.sin(a)*5,-12.6],[33-Math.cos(a)*12.6,8.8+Math.sin(a)*5,12.6],2.2);}
  // Porch with a rounded nose over the drive and the round court beyond.
  k.box(white,-22.4,5.6,0,7.4,1.1,8);k.shape(cylinder,white,-26,5.6,0,8,1.1,8);
  for(const s of [-1,1])k.shape(drum,white,-25.4,2.6,s*2.8,1.2,5.2,1.2);
  k.box(paint.asphalt,-32,.15,0,24,.2,32);k.shape(cylinder,0x7fa45c,-37,.35,2,14,.4,22);k.shape(cylinder,0xcfc4b4,-36.5,.6,2,10.4,.4,10.4);k.shape(cylinder,0x3a4a55,-36.5,.85,2,6.6,.3,6.6);
  if(k.detail)for(let i=0;i<4;i++)k.tree(-41+i%2*7,i<2?11.5:-7.5,5);
  emblem(k,'raharja',[[0x1d4b9a,disc(.5)],[0xffffff,disc(.36)],[0x1d4b9a,[[-.1,-.3],[.1,-.3],[.26,.26],[.06,.26]]]],-17.7,33.4,-12.2,3.8,-pi/2);
  k.box(white,-16.6,33.4,0,.8,4.4,31);wordmark(k,'JASA RAHARJA',-17.9,33.4,2,2.5,-pi/2,'#0f2f74');wordmark(k,'JASA RAHARJA',9,33.4,15.95,2,0,'#0f2f74');wordmark(k,'JASA RAHARJA',9,33.4,-15.95,2,pi,'#0f2f74');
}
function oldQuay(k,p){
  // Narrow Kali Besar house: two tall storeys, stucco front, steep tiles.
  const wall=0xf0eadb;
  mass(k,p.path,0,9.4,{style:'punched',wall,trim:0xdcd3bf,glass:0x4c5f60,floor:4.7,bay:3.2,roof:0x8e5a42,parapet:0});
  tiles(k,2,1.6,45,11.6,9.6,5.2,0x9d5a3d);tiles(k,-18.4,0,14.4,12.8,9.6,4.2,0x8c5140,pi/2);
  const f=k.frame(-25.4,0,-pi/2);
  f(wall,0,5.6,.3,14.8,11.2,.9);f(0xdcd3bf,0,11.4,.4,15.4,.6,1.4);f(0xdcd3bf,0,5.1,.5,15.2,.5,1.2);
  for(let i=-2;i<=2;i++){f(0x3c5a50,i*2.8,7.8,.8,1.5,3.6,.25);f(0x3c5a50,i*2.8,2.4,.8,1.6,i?3:4.2,.25);}
  for(const u of [-7,7])f(0xf7f2e6,u,5.6,.7,.9,11.2,.7);
  wordmark(k,'JASA RAHARJA',-26.9,10.2,0,1.3,-pi/2,'#0f2f74');
}
function menaraMandiriBekasi(k,p){
  const glass=0x2f5268,white=0xf1f2ee;
  mass(k,grow(p.path,.6),0,9,{style:'curtain',wall:white,glass:0x446a7e,trim:0xcfd8d8,floor:4.5,parapet:0});
  mass(k,p.path,9,74,{style:'curtain',glass,trim:0x66869a,floor:4,bay:3,parapet:0,roof:0x6f7776});
  // White portal frame round the roof garden of louvres.
  for(const s of [-1,1]){k.box(white,0,76,s*12,35,4,1.4);k.box(white,s*16.6,76,0,1.4,4,25);k.box(white,s*17,41,-11.6,1,66,1.8);k.box(white,s*17,41,11.6,1,66,1.8);}
  for(let i=0;i<(k.detail?14:6);i++)k.box(white,-14+i*(k.detail?1.7:3.9),77,-4,.7,.5,14);
  plant(k,11,5,74,8,8);
  k.box(0x8fb8c8,17.4,40,3,.6,60,8);
  k.box(white,20.5,6.6,0,8,.8,27);for(const s of [-1,1])k.box(white,23.8,3.3,s*12,.8,6.6,.8);
  mandiri(k,18.2,68.6,0,3.8,pi/2);mandiri(k,-18,68.6,0,3.8,-pi/2);mandiri(k,0,69,12.9,4.6,0);mandiri(k,0,69,-12.9,4.6,pi);
}
function plazaBni(k,p){
  const {plazaBniBsd_east:east,plazaBniBsd_north:north}=p.parts,glass=0x3a5662,white=0xf0f0eb;
  mass(k,p.path,0,55,{style:'band',wall:0x78909a,glass,floor:4,roof:0xa7a9a2,parapet:0});
  k.box(white,0,56,17.6,42.4,3,1.6);k.box(white,8,56,-17.6,26.4,3,1.6);k.box(white,20.4,56,0,1.6,3,36);k.box(white,-20.2,56,1.6,1.6,3,33);
  for(const [x,z] of [[-20.6,17.8],[20.6,17.8],[20.6,-17.8]])k.box(white,x,27.5,z,1.8,55,1.8);
  for(let i=0;i<3;i++)k.box(0x6d7f8a,6+i*5,56.2,3,3.6,1.4,22);
  mass(k,north,0,18,{style:'band',wall:0xd9dcd8,glass});mass(k,east,0,9,{style:'curtain',wall:white,glass:0x47707d,roof:0xdfe0da});
  // Raking blades step down the west flank.
  for(let i=0;i<8;i++)k.box(white,-21.4,(50-i*5)/2,-13+i*3.6,1.1,50-i*5,.8);
  bni(k,0,51,19,5,0,'#ffffff');bni(k,21.8,51,4,5,pi/2,'#ffffff');wordmark(k,'PLAZA BNI',0,7.6,18.9,2.6,0,'#fff0d2');
  canopy(k,0,23,18,9,6,white);
}
function bniKota(k,p){
  const white=0xf3f2ec,glass=0x3e4d52,stone=0xb98f5c,h=26;
  const inner=grow(p.path,-1.4);
  mass(k,inner,0,5,{style:'curtain',wall:0x9c978c,glass:0x35464d,floor:5,parapet:0});
  mass(k,inner,5,h,{style:'band',wall:0xc9c7be,glass,floor:4.2,parapet:0});
  // Concrete sun-breaker screens hang in front of every floor.
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw),court=Math.cos(yaw)>.9||Math.sin(yaw)<-.9,n=Math.round(len/(k.detail?(court?1.5:2.3):9));
    for(let j=0;j<=5;j++)f(white,0,5.2+j*4.16,-.3,len,.55,2.2);
    if(len>12)for(let j=0;j<5;j++)f(white,0,(court?8.1:7.4)+j*4.16,.1,len,.3,1.5);
    for(let i=0;i<=n;i++)f(white,(i/n-.5)*len,15.6,.15,k.detail?.24:.5,20.8,1.4);
    for(let i=0;i<=len/8;i++)f(white,(i/Math.max(1,Math.floor(len/8))-.5)*(len-1.4),2.5,-.2,.8,5,1);
  });
  // Thin flying roof.
  mass(k,grow(p.path,2.4),h+.6,h+1.6,{style:'plain',wall:0xf7f6f1,roof:0xd9dcdb,parapet:0});
  if(k.detail)for(let i=0;i<11;i++)k.box(0xb9bfc0,i<8?-66+i*15:62,h+2.3,i<8?-29+i%3*5:-10+(i-8)*24,3,1.4,2.2);
  // Travertine wall with the name on the station corner, red brick screens inside.
  k.box(stone,75.4,15.6,-47.5,2.6,21.6,17);
  for(let j=0;j<4;j++)k.box(0xc4492f,41,7.4+j*4.2,-9.1,13,3,.8);
  wordmark(k,'GEDOENG',76.9,21,-47.5,2.6,pi/2,'#27323a');wordmark(k,'BNI',76.9,17.6,-51.4,2.6,pi/2,'#27323a');
  k.box(0xf15a23,76.6,4.4,-47.5,.8,1.5,17);bni(k,77.2,4.5,-47.5,1.2,pi/2);
  k.box(paint.lawn,-14,.2,26,116,.3,54);
  if(k.detail)for(let i=0;i<10;i++)k.tree(-66+i*11,46+i%2*4,7);
}
function nillmij(k,p){
  const wing=p.parts.jiwasraya_wing,wall=0xf2ede0,tile=0xa9553a;
  mass(k,p.path,0,11,{style:'punched',wall,trim:0xdfd6c2,glass:0x51635f,floor:5.5,bay:3.4,roof:0x9b6a50,parapet:0});
  tiles(k,-1.5,0,31,24,11.2,6,tile,0);
  mass(k,wing,0,9,{style:'punched',wall,trim:0xdfd6c2,glass:0x51635f,floor:4.5,bay:3.4,roof:0x9b6a50,parapet:0});
  tiles(k,11.7,36.4,25,12.6,9.2,4.6,0xb0603f,pi/2);tiles(k,16,16.8,15,4,9.2,2,0xb0603f,pi/2);
  // Arcaded street front between two square turrets.
  const f=k.frame(17.2,-2.4,pi/2);
  f(wall,0,6,.6,19.6,12,1.4);f(0xe4dbc7,0,12.3,.7,20.2,.7,2);
  for(let i=-2;i<=2;i++)for(const y of [2.7,8.4]){f(0x52625c,i*3.5,y,1.25,2.1,3.6,.3);k.shape(cylinder.clone().rotateX(pi/2).rotateY(pi/2),0x52625c,18.45,y+1.8,-2.4-i*3.5,.3,2.1,2.1);}
  for(const s of [-1,1]){
    const z=-2.4+s*9.6;
    k.box(wall,17.4,8,z,4.4,16,4.4);k.box(0xe4dbc7,17.4,16.2,z,5.2,.6,5.2);k.box(0x52625c,19.65,13.4,z,.2,2.2,1.6);
    k.shape(new THREE.SphereGeometry(.5,12,6,0,tau,0,pi/2),0x7d8d86,17.4,16.5,z,4.6,6,4.6);k.box(0xd8b45c,17.4,20.2,z,.3,1.6,.3);
  }
  f(wall,0,13.8,.6,14.6,2.6,1.2);f(0xe4dbc7,0,15.3,.6,15.2,.5,1.8);wordmark(k,'JIWASRAYA',18.6,13.8,-2.4,1.9,pi/2,'#17365f');
}
function jiwasrayaMenteng(k,p){
  const wall=0xe9e5d8,glass=0x4d646b;
  mass(k,rect(-19.4,0,15.6,13),0,17,{style:'band',wall,glass,floor:4.2,roof:0x7a8068});
  mass(k,rect(8,0,39,12.6),0,20.6,{style:'grid',wall,glass,trim:0xf0ede2,floor:4.1,bay:4,roof:0x737a62});
  mass(k,rect(9,0,41,14.4),20.6,21.6,{style:'plain',wall:0xf4f1e6,roof:0x737a62,parapet:.5});
  k.box(0xcfc7b2,-11.4,11.5,0,1.4,23,13.6);
  k.box(wall,-27.2,15.4,0,1,3.4,13.4);k.box(wall,-19.4,15.4,-6.6,15.8,3.4,.8);
  wordmark(k,'JIWASRAYA',-27.9,15.4,0,1.9,-pi/2,'#17365f');wordmark(k,'JIWASRAYA',-19.4,15.4,-7.2,1.9,pi,'#17365f');
  doorway(k,-27.4,0,-pi/2,9,4);
}
// Branch offices: low blocks with a brand band. `front` is [x,z,yaw].
function branch(k,p,o){
  const {h=13,floor=4.2,wall=paint.white,glass=0x47616b,style='band',accent,roof=0xa7aaa5,tile,hips=[],front:[x,z,yaw],w=12,sign,court}=o;
  mass(k,p.path,0,h,{style,wall,glass,floor,roof:tile??roof,bay:o.bay??3.6,parapet:tile?0:1.1});
  for(const [a,b,c,d,rise,turn=0,r] of hips)tiles(k,a,b,c,d,h+.35,rise,tile,turn,r);
  const f=k.frame(x,z,yaw);
  f(accent,0,h-1.6,.5,w+4,3,.8);
  doorway(k,x+Math.sin(yaw)*.3,z+Math.cos(yaw)*.3,yaw,w,4.4,paint.white,4);
  sign(x+Math.sin(yaw)*1.1,h-1.6,z+Math.cos(yaw)*1.1,yaw);
  if(court){const [a,b,c,d]=court;k.box(paint.paving,a,.15,b,c,.24,d);}
}
function btnBogor(k,p){
  branch(k,p,{h:12,wall:0xefeadd,tile:0x7a4334,front:[-8.7,9,-pi/4],w:8,accent:0x1f4fa3,sign:(...a)=>btn(k,...a.slice(0,3),2,a[3],'#ffffff'),
    hips:[[-9,-7,16,18,5],[7.6,8.6,18,16,5,0]]});
  tiles(k,-1.6,1.6,20,17,12.4,7,0x864b39,pi/4);
  // White fan-shaped hall at the back.
  const fan=vec([[-1,-13.6],[5,-14.2],[10.2,-12.6],[14.6,-7.8],[15.4,-3],[13,-1],[1,-1],[1,-12]]);
  mass(k,fan,11,15,{style:'plain',wall:0xf3f1ea,roof:0xf3f2ec});
}
function bniBogor(k,p){
  branch(k,p,{h:12,wall:0xe6dfd0,glass:0x3b4d52,tile:0x453a36,front:[18.6,1,pi/2],w:9,accent:0x0f6f7c,sign:(x,y,z,a)=>bni(k,x,y,z,1.9,a),court:[24,0,9,20],
    hips:[[6,-1,23,24,6.4],[-10,-1.6,17,14,5]]});
  tiles(k,-1,0,30,9,14.6,4.4,0x51443f);
}
function briBogor(k,p){
  branch(k,p,{h:17,wall:0xe9e9e3,glass:0x3f5f70,front:[-27,-2.4,-pi/2],w:13,accent:0x00529c,court:[-32,-2,8,22],
    sign:(x,y,z,a)=>{bri(k,x,y,z-5.6,2.4,a);wordmark(k,'BANK BRI',x-.2,y,z+1.2,1.9,a);}});
  mass(k,rect(10,-7,24,14),17,20.4,{style:'plain',wall:0xe3e3dc,roof:0xf2f2ee});
  plant(k,-12,-6,17,9,7);k.box(0x00529c,-8.6,19.6,14.2,11,4,.8);
  bri(k,-12,19.6,14.7,2.8);wordmark(k,'BRI',-7,19.6,15.1,2.7);
  for(const x of [-13,-4])k.box(paint.steel,x,17.4,13.6,.4,3,.4);
}
function bniBekasi(k,p){
  branch(k,p,{h:22,wall:0xe4e4dd,glass:0x3f6673,front:[-16.7,0,-pi/2],w:13,accent:0x0f6f7c,sign:(x,y,z,a)=>bni(k,x,y,z,2.2,a),court:[-22,0,9,26],roof:0xb4b9b7});
  mass(k,vec([[-13,9],[-9,9],[-9,12],[11,12],[11,7],[13.6,7],[13.6,-10.6],[-13,-10.6]]),22,25,{style:'plain',wall:0xf0f1ec,roof:0xf6f7f4});
  bni(k,0,20.4,15.3,2.2);k.box(0xf15a23,-17.5,11,11.6,1,20,2.4);
}
function bniTangerang(k,p){
  branch(k,p,{h:21,wall:0xe7e2d4,glass:0x416a75,front:[15.8,5,pi/2],w:10,accent:0x0f6f7c,sign:(x,y,z,a)=>bni(k,x,y,z,2,a),roof:0x9d9c92,court:[21,4,8,18]});
  mass(k,vec([[-14,-.2],[-11.4,10.6],[-8.6,12.2],[13,12.2],[13,.5],[-8,.5]]),21,25,{style:'band',wall:0xf0efe9,glass:0x416a75,roof:0xb7aea4,parapet:1.4});
  k.box(0x8f8a84,4,26.6,6.4,14,3,8);bni(k,-14.6,18.6,7.4,2,-pi/2-.28,'#0f6f7c');
}
function btnTangerang(k,p){
  // Tiled ring round a light well, porch on the cut corner.
  const y=17;
  branch(k,p,{h:y,wall:0xefece2,glass:0x4b6069,front:[14.8,-10.6,2.33],w:7,accent:0x1f4fa3,sign:(x,h,z,a)=>btn(k,x,h,z,2,a,'#ffffff'),roof:0xd9dcd8});
  const ring=grow(p.path,-.3),top=grow(p.path,-6);
  loft(k,[[y+.4,ring],[y+4.2,top]],{glass:0x6b4438,cap:false,lit:0});
  mass(k,top,y,y+3,{style:'plain',wall:0xe9e9e3,roof:0xe8eceb,parapet:1.6});
  k.box(0x9fc0c6,-1,y+4.2,0,16,1.2,6);
  btn(k,18.1,y-1.8,4,2.4,pi/2);
}
function btnBekasi(k,p){
  branch(k,p,{h:12.5,wall:0xf1efe7,glass:0x4b6069,tile:0x7b3f31,front:[8,28.3,-.18],w:12,accent:0x1f4fa3,sign:(x,y,z,a)=>btn(k,x,y,z,2.2,a,'#ffffff'),
    hips:[[8,-1,57,23.4,8,pi/2],[-9.6,11.8,20,22,7,0]]});
  k.box(0xa65a37,8,19.6,-6,1.6,1.8,22);btn(k,21.4,10.6,8,2.4,pi/2);
}
function pegadaianBekasi(k,p){
  branch(k,p,{h:8.6,wall:0xf1f1ea,glass:0x46635a,tile:0x4c544f,front:[-5.8,-14.2,pi],w:7.6,accent:0x12813f,court:[2,-17.5,28,6],
    sign:(x,y,z,a)=>{emblem(k,'gade',gadeRows,x+3.9,y,z,1.7,a);wordmark(k,'Pegadaian',x-.9,y,z-.3,1.5,a);},hips:[[0,1.6,30,22,5.6]]});
  k.box(0xeff1ee,-7,11.6,9.6,5,1.2,8);
}
function taspenBogor(k,p){
  branch(k,p,{h:11.4,wall:0xeceae3,glass:0x4b6069,front:[18.6,0,pi/2],w:10,accent:0x0a5aa6,court:[25,0,11,22],roof:0x7f9063,
    sign:(x,y,z,a)=>wordmark(k,'TASPEN',x+.1,y,z,1.9,a,'#ffffff')});
  tiles(k,-3,0,26,21,12.6,4.4,0xa9a294);k.box(0x7a4d9a,18.9,5.6,-9.8,.8,11,1.8);k.box(0x7a4d9a,18.9,5.6,9.8,.8,11,1.8);
}
function peruri(k,p){
  const tile=0xb8573a,wall=0xefe8d8,at=p.parts,roof=(x,z,w,d,y,h,c=tile,yaw=0)=>tiles(k,x,z,w,d,y,h,c,yaw);
  mass(k,p.path,0,11,{style:'punched',wall,trim:0xdcd2bd,glass:0x4b5c58,floor:5.5,bay:3.6,roof:0x9c5a43,parapet:0});
  roof(0,10.8,63.6,11,11.2,5.4);roof(25,-2,34,13,11.2,5,0xc4623f,pi/2);
  // Printing halls behind the office, each under its own long roof.
  for(const [key,h,c] of [['peruri_a',7,tile],['peruri_b',7,0xa85a42],['peruri_c',7.5,0xb8573a],['peruri_d',8,0x7f837c],['peruri_e',8.5,0xb35437],['peruri_f',9,0xa9b9bd],['peruri_h',7,0xb5603f],['peruri_i',7,0xc9d0cf]]){
    const path=key==='peruri_h'?at[key].map(q=>new THREE.Vector2(q.x,Math.min(q.y,73))):at[key],b=new THREE.Box2().setFromPoints(path),w=b.max.x-b.min.x,d=b.max.y-b.min.y,x=(b.min.x+b.max.x)/2,z=(b.min.y+b.max.y)/2;
    mass(k,path,0,h,{style:'punched',wall:0xe9e1cf,trim:0xd5cab3,glass:0x53625d,floor:h,bay:4.4,roof:c,parapet:0});
    if(key==='peruri_f')for(const s of [-1,1])roof(x-2,z+s*17,31,31,h+.2,3.2,0xb5c4c7,0);
    else if(d>w)roof(x,z,d-2,w-1.6,h+.2,4.4,c,pi/2);else roof(x,z,w-2,d-1.6,h+.2,4,c);
  }
  // Street front: a recessed middle between two hipped pavilions, and the round court before it.
  mass(k,at.peruri_g,0,11,{style:'punched',wall,trim:0xdcd2bd,glass:0x4b5c58,floor:5.5,bay:3.6,roof:0x9c5a43,parapet:0});
  roof(-6.3,-4.4,48,11.4,11.2,4.6,0xc4623f);roof(-23,-8.6,15.6,13.6,11.3,5.2,0xc9583c,0,.06);roof(11.6,-8.6,13.4,13.6,11.3,5.2,0xc9583c,0,.02);
  k.box(paint.asphalt,-6,.15,-26,46,.2,18);k.shape(cylinder,paint.lawn,-3,.45,-25,6,.6,6);
  doorway(k,-5.4,-10.4,pi,11,5,wall);flags(k,-6,-30,3,11);
  k.box(wall,-5.4,12.4,-10.6,15,3.4,.8);wordmark(k,'PERURI',-5.4,12.4,-11.2,2.4,pi,'#1b3f77');
}

export const offices=[
  {id:'wisma46',parts:['wisma46_glass','wisma46_podium'],name:'Wisma 46 · Kota BNI Sudirman',h:263,draw:wisma46,view:{zoom:560,bearing:135,pitch:16},alias:['Wisma 46','Wisma BNI 46','Kota BNI']},
  {id:'grahaBni',parts:['grahaBni_low'],name:'Grha BNI · Kantor Pusat BNI Sudirman',h:131,draw:grahaBni,view:{zoom:330,bearing:55,pitch:16},alias:['Gedung BNI','BNI 46 Head Office','Grha BNI']},
  {id:'bri2',name:'Gedung BRI II · Sudirman',h:147,draw:bri2,view:{zoom:360,bearing:20,pitch:16},alias:['BRI II','Gedung BRI 2']},
  {id:'bri1',name:'Gedung BRI I · Kantor Pusat BRI Sudirman',h:99,draw:bri1,view:{zoom:280,bearing:55,pitch:16},alias:['BRI I','Gedung BRI 1','Gedung BRI']},
  {id:'menaraMandiri',parts:['menaraMandiri_two','menaraMandiri_link','menaraMandiri_hall'],name:'Menara Mandiri I dan II · Sudirman',h:122,draw:menaraMandiri,view:{zoom:400,bearing:-55,pitch:20},alias:['Menara Mandiri','Plaza Bapindo','Menara Mandiri 1','Menara Mandiri 2']},
  {id:'menaraBrilian',name:'Menara BRILiaN · Gatot Subroto',h:153,draw:brilian,view:{zoom:360,bearing:-18,pitch:14},alias:['Menara BRILiaN','Menara BRI']},
  {id:'menaraBni',name:'Menara BNI · Pejompongan',h:139,draw:menaraBni,view:{zoom:420,bearing:-20,pitch:22},alias:['Menara BNI','Menara BNI Pejompongan']},
  {id:'menaraBtn',name:'Menara BTN · Kantor Pusat BTN Gajah Mada',h:111,draw:menaraBtn,pad:28,view:{zoom:330,bearing:60,pitch:20},alias:['Menara BTN','BTN Tower']},
  {id:'menaraBtn2',parts:['menaraBtn2_core'],name:'Menara 2 BTN · Kuningan',h:120,draw:menaraBtn2,view:{zoom:300,bearing:-110,pitch:16},alias:['Medialand Tower','Menara BTN 2','Allianz Tower']},
  {id:'mandiriDigital',parts:['mandiriDigital_base','mandiriDigital_east','mandiriDigital_west'],name:'Mandiri Digital Tower · Tomang',h:152,draw:mandiriDigital,view:{zoom:360,bearing:-85,pitch:20},alias:['Mandiri Digital Tower (Bank Mandiri)','Mandiri Digital Tower']},
  {id:'wismaMandiri',parts:['wismaMandiri_one','wismaMandiri_base'],name:'Wisma Mandiri I dan II · Kebon Sirih',h:117,draw:wismaMandiri,view:{zoom:300,bearing:155,pitch:16},alias:['Wisma Mandiri','Wisma Mandiri II']},
  {id:'danareksa',clear:[[[-1160,-46],[-1112,-46],[-1112,-28.5],[-1160,-28.5]]],parts:['danareksa_back'],name:'Menara Danareksa · Medan Merdeka Selatan',h:99,draw:danareksa,view:{zoom:270,bearing:150,pitch:16},alias:['PT Perusahaan Pengelola Aset','Danareksa Pusat','Menara Danareksa','Gedung Danareksa']},
  {id:'bsiTower',name:'BSI Tower · Medan Merdeka Selatan',h:97,draw:bsiTower,pad:62,view:{zoom:270,bearing:-150,pitch:16},alias:['BSI Tower','Wisma Antara']},
  {id:'bniKota',name:'Gedung BNI Kota · Kota Tua',h:30,draw:bniKota,view:{zoom:260,bearing:35,pitch:20},alias:['Gedoeng BNI','BNI Kota','Gedoeng BNI','Gedung BNI 46','BNI 46 Jakarta Kota']},
  {id:'gadeTower',name:'The Gade Tower · Kantor Pusat Pegadaian Kramat',h:109,draw:gadeTower,pad:31,view:{zoom:280,bearing:60,pitch:16},alias:['The Gade Tower','Pegadaian Pusat']},
  {id:'menaraPnm',parts:['menaraPnm_low'],name:'Menara PNM · Kuningan',h:71,draw:menaraPnm,view:{zoom:200,bearing:105,pitch:22},alias:['Menara PNM','PNM Tower','Office One']},
  {id:'taspen',name:'Taspen Kantor Pusat · Cempaka Putih',h:32,draw:taspen,view:{zoom:200,bearing:-165,pitch:26},alias:['Taspen','PT Taspen','Pt Taspen (Persero)']},
  {id:'asabri',name:'Asabri Kantor Pusat · Cawang',h:40,draw:asabri,pad:30,view:{zoom:200,bearing:20,pitch:26},alias:['Gedung Asabri','Asabri','Gedung Asabri','PT ASABRI']},
  {id:'jasaRaharja',parts:['jasaRaharja_aula'],name:'Jasa Raharja Kantor Pusat · Rasuna Said',h:43,draw:jasaRaharja,view:{zoom:170,bearing:-65,pitch:22},alias:['Asuransi Jasa Raharja','Jasa Raharja','Asuransi Jasa Raharja','PT Jasa Raharja (Persero)']},
  {id:'jasaRaharjaDki',name:'Jasa Raharja DKI Jakarta · Kali Besar Kota Tua',h:17,draw:oldQuay,view:{zoom:95,bearing:-70,pitch:24},alias:['Jasa Raharja DKI Jakarta']},
  {id:'askrindo',name:'Askrindo Kantor Pusat · Kemayoran',h:42,draw:askrindo,view:{zoom:160,bearing:-40,pitch:24},alias:['Askrindo','Askrindo Building']},
  {id:'jamkrindo',name:'Jamkrindo Kantor Pusat · Kemayoran',h:73,draw:jamkrindo,view:{zoom:210,bearing:-60,pitch:20},alias:['Jamkrindo','Jamkrindo Building']},
  {id:'jasindo',name:'Graha Jasindo · Menteng Raya',h:58,draw:jasindo,view:{zoom:180,bearing:-50,pitch:22},alias:['Graha Jasindo','Asuransi Jasindo','Menteng Raya Graha Jasindo']},
  {id:'jiwasraya',parts:['jiwasraya_wing'],name:'Gedung Jiwasraya · Juanda',h:22,draw:nillmij,view:{zoom:120,bearing:25,pitch:26},alias:['Jiwasraya','Asuransi Jiwasraya']},
  {id:'jiwasrayaMenteng',name:'Gedung Jiwasraya · Menteng',h:24,draw:jiwasrayaMenteng,view:{zoom:120,bearing:-75,pitch:38},alias:['IFG Life','Gedung Jiwasraya']},
  {id:'peruri',parts:['peruri_a','peruri_b','peruri_c','peruri_d','peruri_e','peruri_f','peruri_g','peruri_h','peruri_i'],name:'Peruri Kantor Pusat · Blok M',h:18,draw:peruri,view:{zoom:200,bearing:75,pitch:36},alias:['Peruri','Perum Peruri','Kota Peruri']},
  {id:'menaraMandiriBekasi',name:'Menara Mandiri · Summarecon Bekasi',h:80,draw:menaraMandiriBekasi,view:{zoom:210,bearing:20,pitch:20},alias:['Menara Mandiri Bekasi']},
  {id:'bniBekasi',name:'BNI Kantor Cabang Utama · Bekasi',h:27,draw:bniBekasi,view:{zoom:110,bearing:-60,pitch:26},alias:['BNI KCU Bekasi']},
  {id:'btnBekasi',name:'BTN Kantor Cabang · Bekasi',h:22,draw:btnBekasi,view:{zoom:130,bearing:-20,pitch:30},alias:['BTN Bekasi']},
  {id:'pegadaianBekasi',name:'Pegadaian Area · Bekasi',h:15,draw:pegadaianBekasi,view:{zoom:95,bearing:145,pitch:30},alias:['Pegadaian Bekasi Utama']},
  {id:'plazaBniBsd',parts:['plazaBniBsd_east','plazaBniBsd_north'],name:'Plaza BNI · BSD',h:58,draw:plazaBni,view:{zoom:180,bearing:30,pitch:22},alias:['Plaza BNI BSD','Plaza BNI']},
  {id:'bniTangerang',name:'BNI Kantor Cabang · Tangerang',h:29,draw:bniTangerang,view:{zoom:110,bearing:50,pitch:28},alias:['BNI Tangerang']},
  {id:'btnTangerang',name:'BTN Kantor Cabang · Tangerang',h:23,draw:btnTangerang,view:{zoom:110,bearing:45,pitch:30},alias:['BTN Tangerang']},
  {id:'btnBogor',name:'BTN Kantor Cabang · Bogor',h:20,draw:btnBogor,view:{zoom:105,bearing:0,pitch:30},alias:['BTN KC Bogor']},
  {id:'bniBogor',name:'BNI Kantor Cabang · Bogor',h:20,draw:bniBogor,view:{zoom:105,bearing:140,pitch:28},alias:['BNI Bogor']},
  {id:'briBogor',name:'BRI Kantor Cabang Dewi Sartika · Bogor',h:22,draw:briBogor,view:{zoom:110,bearing:-60,pitch:28},alias:['BRI Bogor']},
  {id:'taspenBogor',name:'Taspen · Bogor',h:18,draw:taspenBogor,view:{zoom:95,bearing:60,pitch:28},alias:['Taspen Bogor']}
];
