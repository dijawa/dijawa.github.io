// OSM trunk and separate motorcycle carriageways at each portal. Both
// the regional tiles and the lazy bridge use these exact rounded nodes.
export const portals=[
  [[657788,-113578],[658146,-108140]],
  [[658156,-108141],[657798,-113579]],
  [[657779,-113578],[658139,-108141]],
  [[658164,-108142],[657807,-113579]]
];

export function suramaduLane(pts){
  for(const i of [0,pts.length-2]){
    if(pts[i]<657779||pts[i]>658164)continue;
    for(const [j,pair] of portals.entries())
      if(pair.some(([x,n])=>pts[i]===x&&pts[i+1]===n))return j<2?'car':'moto';
  }
}
