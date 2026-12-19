// Common frame in metres, east along 07L, south towards T1.
export const angle=.378;
const c=Math.cos(angle),s=Math.sin(angle);
export function cgkPoint(u,v){
  return [-20060+c*u+s*v,-7310-s*u+c*v];
}
export function runwayCoordinates(x,z){
  return [c*(x+20060)-s*(z+7310),s*(x+20060)+c*(z+7310)];
}
export const strips={
  northStrip:{length:3600,x:0,z:0,code:'07L/25R'},
  southStrip:{length:3660,x:-342,z:2400,code:'07R/25L'},
  thirdStrip:{length:3000,x:591,z:-502,code:'06/24'}
};
