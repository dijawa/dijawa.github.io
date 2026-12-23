import * as THREE from 'three';
import { at, local, shrub, sign } from '../bsd-landmarks.js';
import { glow, mass, vec, walls } from '../bumn/kit.js';

// Thamrin City and Cosmo Park, the 78 houses on its roof, after aerial photos.
// The outline is from OpenStreetMap; rows and roads are measured from satellite
// imagery, tower heights are estimates. All points are world metres.
export const plans={
  thamrinCity:[-2079.3,1490.1,-0.1619,330.1,161.3,42,[[-85.5,-58.9,-129.9,-58.0,-133.5,-54.6,-133.3,-45.9,-165.1,-44.4,-165.1,19.1,-146.0,18.6,-124.9,35.8,-112.3,33.0,-116.7,38.2,-118.4,45.4,-116.5,52.4,-111.6,57.6,-104.9,59.9,-97.6,58.8,-97.5,63.9,-83.7,63.7,-83.6,66.9,-36.8,65.9,-36.6,72.7,-14.1,72.3,-14.2,65.9,104.1,68.2,118.0,77.2,125.5,80.4,134.3,80.6,141.3,78.2,147.5,73.0,151.1,67.1,152.7,60.3,151.4,51.0,146.9,43.2,154.9,42.2,155.5,-11.0,165.1,-12.0,164.1,-46.4,144.1,-51.2,142.2,-53.7,147.9,-58.1,150.8,-64.7,149.9,-71.8,148.2,-75.0,142.7,-79.4,136.0,-80.6,129.5,-78.6,120.1,-67.9,119.5,-79.8,94.2,-80.2,94.8,-60.7,32.7,-60.9,23.9,-55.7,4.9,-47.8,-15.3,-43.6,-36.0,-43.2,-56.7,-46.6,-66.7,-49.8]]]
};
const pi=Math.PI,D=42,white=0xeeebe2,cream=0xe6d3a4,yellow=0xd9a54c,brown=0x4f403b,asphalt=0x5b5d60,lawn=0x6f8f52,gold=0xd39a3a;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.5,.5,1,6),cap=new THREE.CylinderGeometry(.27,.5,1,8).rotateY(pi/8),eight=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
// A thin roof that falls from the front of a house to its back.
const slope=new THREE.BoxGeometry(1,.2,1);
{const p=slope.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+p.getZ(i)*.8);}
// One stripe on every other side of a gold lantern.
const stripe=new THREE.CylinderGeometry(.278,.512,1,1,1,true,-pi/8,pi/4);

const deck=[[-2154.2,1418.3],[-2198.1,1411.9],[-2202.2,1414.7],[-2203.5,1423.4],[-2235,1419.8],[-2245.3,1482.4],[-2226.4,1484.9],[-2211.7,1501.5],
  [-2208.3,1505.3],[-2203.2,1516],[-2202.5,1524],[-2198.7,1529],[-2192.4,1532.4],[-2185.1,1532.4],[-2185.8,1537.5],[-2172.1,1539.5],[-2172.6,1542.7],[-2126.2,1549.3],
  [-2127.1,1556],[-2104.9,1559.2],[-2104,1552.9],[-1987.5,1574.2],[-1966,1577],[-1944,1558],[-1944,1446],[-1949.8,1442.5],[-1948.4,1430.6],[-1973.4,1426.2],[-1975.9,1445.5],
  [-2037.2,1435.3],[-2046.8,1439],[-2056.7,1441.8],[-2066.8,1443.7],[-2079.5,1444.5],[-2087.3,1444.7],[-2097.6,1443.7],[-2107.9,1441.8],[-2118,1438.8],[-2127.7,1435],[-2137,1430.3],[-2145.9,1424.7]];
// Rows of houses: centres of the first and last one, how many, compass front.
const rows=[[-2168,1530,-2052,1547,15,0],[-2190,1427,-2198,1494,10,90],[-2175,1433,-2175,1433,1,150],[-2163,1436,-2155,1440,2,200],
  [-2130,1447,-2105,1455,4,180],[-2097,1457,-2071,1457,4,180],[-2057,1454,-2049,1451,2,180],[-2022,1455,-2022,1497,6,270],[-2024,1512,-2024,1557,7,270],
  [-2050,1480,-2050,1519,6,90],[-2098,1491,-2064,1492,5,0],[-2098,1510,-2064,1512,5,180],[-2154,1474,-2140,1478,3,0],[-2154,1506,-2140,1508,3,180],[-2167,1467,-2169,1504,5,270]];
const roads=[[[-2181,1517],[-2160,1518],[-2110,1523],[-2037,1531]],[[-2037,1531],[-2036,1500],[-2037,1463]],[[-2181,1517],[-2179,1490],[-2175,1455]],
  [[-2175,1455],[-2150,1462.5],[-2120,1472],[-2100,1475.5],[-2080,1476],[-2060,1472],[-2037,1463]]];
const pools=[[[-1995,1480],[-1988,1482],[-1987,1491],[-1992,1503],[-1997,1507],[-2004,1507],[-2006,1499],[-2001,1488]],[[-2006,1510],[-1999.5,1510],[-2001,1525],[-2002,1541],[-2011,1541],[-2012,1525]]];
const towers={west:[[-2211,1424.5],[-2233.5,1422],[-2242.5,1480],[-2219.5,1483]],maia:[[-1946,1465],[-1980,1461],[-1983,1494],[-1949,1498]],terrace:[[-1953,1534],[-1996,1530],[-1998,1568],[-1981,1570],[-1979.5,1552],[-1954,1554]]};

export function thamrinCity(k,p){
  const L=points=>vec(points.map(([x,z])=>local(p,x,z))),turn=deg=>Math.atan2(Math.sin(deg*pi/180),-Math.cos(deg*pi/180))-p.angle;
  const spot=(x,z,deg=180)=>{const [a,b]=local(p,x,z);return {x:a,z:b,yaw:turn(deg)};},frame=(f,lit)=>k.frame(f.x,f.z,f.yaw,lit);
  const put=(geo,color,x,y,z,w,h,d,deg=180)=>{const s=spot(x,z,deg);k.shape(geo,color,s.x,y,s.z,w,h,d,s.yaw);};
  const slab=(path,y,h,color)=>mass(k,L(path),y,y+h,{style:'plain',wall:color,roof:color,parapet:0});

  // The mall: open parking decks all round, a curved front to the north.
  const path=L(deck);
  mass(k,path,0,D,{style:'plain',wall:white,roof:0xb4ada0,parapet:1.3});
  // The low drum of the ramp, the entrance hall and the round corner shop.
  const [ax,az]=local(p,-1933,1446.5);k.shape(drum,0xd8d3c6,ax,6,az,28,12,28);k.shape(drum,0x7f8a8c,ax,12.2,az,24,.5,24);
  slab([[-1944,1470],[-1914,1471],[-1924,1504],[-1931,1551],[-1944,1552]],0,9,0xd9c9a4);
  const corner=spot(-1955.5,1573);k.shape(drum,0xe2dccd,corner.x,4,corner.z,35,8,35);k.shape(drum,0xbab4a6,corner.x,8.2,corner.z,33,.5,33);
  const front=(x,z)=>z<1448&&x<-2040&&x>-2150,byLine=[];
  walls(path,(a,b,len,x,z,yaw)=>{
    const c=Math.cos(p.angle),s=Math.sin(p.angle),wx=p.x+x*c+z*s,wz=p.z-x*s+z*c,f=k.frame(x,z,yaw),w={x,z,yaw};
    if(front(wx,wz)){byLine.push({f,w,len,wx});return;}
    if(len<3)return;
    // Nine decks behind white parapets; some bays are orange stair towers.
    const n=Math.max(1,Math.round(len/9)),step=k.detail?1:3;
    for(let i=0;i<9;i+=step)glow(k,w,0,4.9+i*4.1,.12,len-.6,1.9*(step>1?1.6:1),n);
    glow(k,w,0,.4,.12,len-.6,3.2,Math.max(1,Math.round(len/5)));
    if(k.detail)for(let i=0;i<=n;i++)f(white,(i/n-.5)*(len-.5),D/2+2,.25,.7,D-4,.5);
    if(wz<1448&&len>12){f(yellow,0,9,.5,len*.8,16,.9);f(cream,0,10,1,len*.5,9,.2);}
    if(wz>1552&&wx>-2100&&len>40)f(0xa9785a,-len*.3,D/2,.6,15,D,1.4);
  });
  for(const {f,w,len,wx} of byLine){
    const away=Math.abs(wx+2097);
    if(away<20){
      // Dark ribbon glazing around the main entrance.
      for(let i=0;i<7;i++)glow(k,w,0,8+i*4.4,.15,len,3.1,Math.max(1,Math.round(len/2.6)));
      f(0x4c3f38,0,22.5,.05,len,31,.12);
      for(let i=0;i<8;i++)f(0x6a564a,0,7.4+i*4.4,.45,len+.3,.9,.9);
      glow(k,w,0,.4,.2,len,6,4);f(0x4d9c8c,0,7,2.6,len+.5,.7,5);
    }else if(away<37){
      // White panels, a green glass band and four slits.
      f(0xf5f3ed,0,17,.3,len,22,.6);glow(k,w,0,29,.35,len,4.6,3);f(0x86b5a8,0,29,.5,len,.4,.5);f(0x86b5a8,0,33.6,.5,len,.4,.5);
      for(let i=0;i<3;i++)f(0x3b4146,(i-1)*2.4,22,.65,.7,5,.2);
      glow(k,w,0,.4,.3,len,5,3);
    }else{
      f(cream,0,24,.25,len,30,.5);f(yellow,0,12,.35,len*.9,12,.6);f(0xa4535c,0,8,.75,len*.7,4,.3);
      glow(k,w,0,.4,.3,len,4.6,3);
    }
    for(let i=0;i<Math.round(len/(k.detail?3:9));i++)f(0xfaf8f2,(i+.5-Math.round(len/(k.detail?3:9))/2)*(k.detail?3:9),38.6,.7,.9,7.6,1.2);
  }
  // Striped shafts with gold lanterns, two on the front and one at the corner.
  for(const [x,z,deg] of [[-2064,1441,5],[-2139,1430,-25],[-2198,1417,-40]]){
    const s=spot(x,z,deg),f=frame(s);
    f(0xf0e6cf,0,22.5,0,9.6,45,8);
    glow(k,s,0,3,4.1,3.4,38,1);for(let i=0;i<(k.detail?14:5);i++){const q=k.detail?3:8.4;for(const u of [-3.3,3.3])f(0xd98a45,u,3+i*q,4.02,2.8,q/2,.3);if(k.detail)f(0x9aa39f,0,3+i*q,4.2,3.4,.25,.3);}
    k.shape(eight,0x8a5a2b,s.x,47,s.z,9.4,4,9.4,s.yaw);
    k.shape(cap,gold,s.x,54,s.z,9.6,10,9.6,s.yaw);k.shape(eight,0x8a5a2b,s.x,59.4,s.z,5.8,1,5.8,s.yaw);
    for(let i=0;i<8;i+=2)k.shape(stripe,0xf1e3bd,s.x,54,s.z,9.6,10,9.6,s.yaw+i*pi/4);
    if(k.detail)for(let i=0;i<8;i++){const g={x:s.x,z:s.z,yaw:s.yaw+i*pi/4};glow(k,g,0,46.2,4.38,1.1,1.8);}
  }
  const main=spot(-2097,1442.5,-5);frame(main)(0x4c3f38,0,31,1.6,30,5,1);sign(k,main,'THAMRIN CITY',31,3.6,'#fff1c9',2.4);
  frame(main)(0x6fae9f,0,9.4,6,30,.6,12);for(const u of [-13,0,13])frame(main)(0xe6e2d6,u,4.6,11,.7,9.2,.7);

  // Asphalt loop with yellow lane marks and round paving at the junctions.
  for(const road of roads)for(let i=1;i<road.length;i++){
    const [x,z]=road[i-1],[u,v]=road[i],len=Math.hypot(u-x,v-z),s=spot((x+u)/2,(z+v)/2,Math.atan2(u-x,z-v)*180/pi),f=frame(s);
    f(0xdedbd0,0,D+.1,0,8.2,.2,len);f(asphalt,0,D+.17,0,7,.2,len+3);
    if(k.detail)for(let j=0;j<Math.round(len/6);j++)f(0xe0b64a,0,D+.29,(j+.5)*6-Math.round(len/6)*3,.22,.05,2.4);
  }
  for(const [x,z] of [[-2181,1517],[-2037,1531],[-2175,1455],[-2037,1463]]){
    put(drum,0xdedbd0,x,D+.18,z,14.4,.24,14.4);
    for(const [r,c] of [[13.4,asphalt],[10.6,0x8f6d66],[9.8,0x6d6c6b],[6.4,0x8f6d66],[5.6,0x6d6c6b],[2.2,0x8f6d66]].slice(0,k.detail?6:1))put(drum,c,x,D+.3+(14-r)*.006,z,r,.06,r);
  }
  for(const [x0,z0,x1,z1,n,deg] of rows){
    const one=n===1,dx=one?1:(x1-x0)/(n-1),dz=one?0:(z1-z0)/(n-1),pitch=Math.min(8.6,one?8:Math.hypot(dx,dz));
    // Square to the row, on the side it fronts.
    const t=deg*pi/180,q=Math.hypot(dx,dz);let nx=-dz/q,nz=dx/q;if(nx*Math.sin(t)-nz*Math.cos(t)<0){nx=-nx;nz=-nz;}
    const face=one?deg:Math.atan2(nx,-nz)*180/pi;
    const mid=spot((x0+x1)/2,(z0+z1)/2,face);frame(mid)(lawn,0,D+.08,0,pitch*n+1.5,.16,14.5);
    for(let i=0;i<n;i++)house(k,spot(one?x0:x0+dx*i,one?z0:z0+dz*i,face),pitch-.35,i,x0|0);
    // Trees between the carports, hedges and small trees behind.
    if(k.detail)for(let i=0;i<n;i++){
      const u=(i-(n-1)/2)*pitch+pitch/2;
      if(i%3<2)bushy(k,...at(mid,u,7.6),i+n,.8+i%2*.3);
      if(i%2)bushy(k,...at(mid,u-pitch*.4,-6.6),i,.7);
    }
  }
  // Blue tennis court, the zigzag garden and its pond.
  const court=spot(-2124.5,1492,90),c=frame(court);
  c(0x2f7a58,0,D+.15,0,33,.3,19);c(0x4a92cf,0,D+.33,0,24,.08,11);
  for(const [u,v,w,d] of [[0,5.4,24,.16],[0,-5.4,24,.16],[0,4.1,24,.12],[0,-4.1,24,.12],[12,0,.16,11],[-12,0,.16,11],[6.4,0,.12,8.2],[-6.4,0,.12,8.2],[0,0,12.8,.12]])c(0xf2f5f5,u,D+.4,v,w,.05,d);
  c(0xdfe6e3,0,D+.85,0,.08,.9,12);
  for(const [u,v,w,d] of [[0,9.5,33,.12],[0,-9.5,33,.12],[16.5,0,.12,19],[-16.5,0,.12,19]]){c(0x2f6b52,u,D+3.6,v,w,.12,d);c(0x2f6b52,u,D+1.1,v,w,1.7,d);}
  const walk=spot(-2108.5,1492,90),g=frame(walk);
  g(0xb98d80,0,D+.12,0,33,.24,9);g(0x2c4a63,0,D+.2,5.2,24,.28,2);
  if(k.detail)for(let i=-5;i<=5;i++){const e=k.frame(...at(walk,i*2.7,2.6),walk.yaw+pi/4);e(0xe9e5da,0,D+.5,0,2,.6,2);e(0x8f7a70,0,D+.55,0,1.4,.6,1.4);if(i%2)bushy(k,...at(walk,i*2.7,-1.6),i+9,.7);}
  // Round ramp head and the lift building beside it.
  put(drum,0xc7bfae,-2189,D+.6,1518.5,27,1.2,27);put(drum,0x77736c,-2189,D+1.1,1518.5,24.5,.5,24.5);
  frame(spot(-2179,1531.5))(0xc09a72,0,D+2.5,0,12,5,9);
  // Pool terrace between the houses and the towers.
  slab([[-1984,1450],[-2012,1447],[-2016,1500],[-2017,1562],[-1999,1566],[-1984,1500]],D,.12,0xcdbb9d);
  for(const pool of pools){slab(pool.map(([x,z],i,a)=>{const mx=a.reduce((s,q)=>s+q[0],0)/a.length,mz=a.reduce((s,q)=>s+q[1],0)/a.length;return [mx+(x-mx)*1.13,mz+(z-mz)*1.07];}),D+.1,.14,0xe9e3d3);slab(pool,D+.2,.14,0x37a9d3);}
  put(drum,0xb7b069,-2008,D+3.4,1549,7,.6,7);put(drum,0xe9e3d3,-2008,D+1.6,1549,4,3.2,4);
  for(const [x,z,n] of [[-2008,1458,5],[-2000,1455,4],[-1992,1458,3],[-2012,1470,2],[-2014,1507,3],[-2013,1549,1],[-1990,1517,2],[-1994,1522,3],[-2208,1492,4],[-2207,1484,2],[-2205,1474,3],[-2205,1450,2],[-2207,1462,1],[-2090,1501,1],[-2080,1500,3],[-2070,1501,2],[-2148,1489,1],[-2141,1492,2],[-2136,1470,3],[-2117,1521,2],[-2132,1521,1],[-2113,1480,3],[-2163,1459,2],[-2060,1477,1],[-2183,1441,3],[-2168,1444,1]])bushy(k,...local(p,x,z),n,1.25);

  // Three apartment and hotel towers standing on the same roof.
  const block=(key,y,wall,trim)=>{const q=L(towers[key]);mass(k,q,D,y,{style:'punched',wall,trim,glass:0x4b626d,floor:3.2,bay:3.4,parapet:1.4,roof:0xb9b6ad});return q;};
  const west=block('west',116,0xe8e1dc,0xd2c0ba),low=block('terrace',98,0xf1ede2,0xe3dccb),tall=block('maia',122,0xece8de,0xcfcabd);
  if(k.detail)for(const [q,y] of [[west,116],[low,98],[tall,122]])walls(q,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=Math.round(len/6.8);for(let i=0;i<=n;i++)f(q===west?0xcdb3ae:0xfaf7ee,(i/n-.5)*(len-1),(D+y)/2,.3,1.1,y-D,.7);});
  const top=(x,z,deg)=>frame(spot(x,z,deg));
  {const f=top(-2227,1452,98);f(0xded6d0,0,119,-6,30,6,14);f(0xc9c0ba,14,118,2,10,4,12);for(const u of [-26,26])f(0xf0ebe4,u,119.5,0,1,7,20);for(const v of [-10,10])f(0xf0ebe4,0,122.6,v,53,.8,1);}
  {const f=top(-1988,1538,175);f(0xd8cfb4,0,102.5,0,13,9,13);f(0xf1ede2,0,107.3,0,15,.9,15);if(k.detail)for(let i=-3;i<=3;i++)for(const v of [-6.7,6.7])f(0xf1ede2,i*2,102.5,v,.5,9,.4);const s=spot(-1961,1543);k.shape(cap,0xe3dccb,s.x,103,s.z,9,10,9,s.yaw);}
  {const f=top(-1964.5,1479.5,172);f(0x4f7f96,0,125,0,25,6,24);f(0xe6e2d6,0,128.4,0,27,.8,26);
    // Open star frame of the hotel crown.
    for(let i=0;i<8;i++){const s=spot(-1964.5,1479.5),a=i*pi/4;k.beam(0xf2efe6,[s.x+13*Math.cos(a),128.8,s.z+13*Math.sin(a)],[s.x+13*Math.cos(a+3*pi/4),131,s.z+13*Math.sin(a+3*pi/4)],.5);}
    const s=spot(-1964.5,1479.5,172);sign(k,s,'MAIA',117,4.4,'#ffe2a6',17.6);}
}

// A white house with a raised front bay, brown shingles and a carport.
function house(k,s,w,i,seed){
  const f=k.frame(s.x,s.z,s.yaw),r=Math.abs(Math.sin(i*12.9+seed*3.7))*43758%1,shingle=r<.78?brown:r<.94?0x94928c:0x9a5a52,shade=r<.45?0x55595c:r<.8?0xe9ebea:0x8d9294;
  const on=(geo,color,u,y,out,a,b,c)=>{const [x,z]=at(s,u,out);k.shape(geo,color,x,D+y,z,a,b,c,s.yaw);};
  f(white,0,D+3.1,-.4,w,6.2,9.2);
  on(slope,shingle,0,6.75,-2.1,w-.5,1.1,5.4);
  if(k.detail)f(0xf4f2ea,-w*.1,D+7,2.2,w*.58,2.4,3.6);
  on(slope,shingle,-w*.1,8.5,1.9,w*.72,.9,5);
  if(!k.detail)return;
  f(shade,0,D+2.85,6.4,w-.7,.16,4.4);
  // Two storeys of windows, a black balcony, louvres and party walls.
  glow(k,s,-w*.1,D+3.5,4.24,w*.34,2.2);glow(k,s,w*.34,D+3.9,4.24,w*.14,1.5);glow(k,s,-w*.1,D+.3,4.24,w*.4,2.3);
  f(0x33383b,-w*.1,D+3.6,4.75,w*.44,.8,.12);f(0xe4e1d7,-w*.1,D+3.1,4.6,w*.5,.2,1);
  f(0x7a7974,-w*.1,D+7.2,4.05,w*.4,1.2,.1);
  glow(k,{...s,yaw:s.yaw+pi},0,D+3.8,5.04,w*.3,1.4);
  f(0xd6d2c6,w/2+.1,D+3.6,-.4,.25,7.2,9.6);
  for(const u of [-1,1])f(0x44494c,u*(w/2-.6),D+1.4,8.3,.14,2.8,.14);
  if(r>.35&&r<.6)f(r<.47?0xf2f2f0:0x7d2f2f,.5,D+.9,6.6,1.8,1.1,3.8);
}
function bushy(k,x,z,n,size=1){
  if(!k.detail&&n%2)return;
  const h=(3+n%3)*size,r=2.6*size;
  k.shape(post,0x7a6248,x,D+h/2,z,.3,h,.3);shrub(k,x,D+h-.6,z,r+n%2*.5);
}
