import * as THREE from 'three';
import { at, sign, soft } from '../../bsd-landmarks.js';
import { grow, mass, vec, walls } from '../../bumn/kit.js';
import { footprints } from '../../district-plans.js';
import { columns, facet, hipped, pitched, round, row, wall } from '../../kawasan/bogor.js';

// Landmarks of the city of Surabaya after photos and satellite imagery.
// Outlines are from OpenStreetMap, tower heights from OSM tags where given;
// the other heights are estimates.
export const plans={
  // The hull lies on its cradle with the bow to the south.
  monkasel:[654646.9,119858,-1.6649,80,9,16,[[-39.5,-4,39.5,-4,39.5,4.4,-39.5,4.4]]],
  tunjungan:[653436.1,119513.9,-.1076,379.6,290,205,[[-185.9,-36.2,-178.9,44.8,-174.7,52.5,-176.6,54.6,-173.8,82,-159.8,83,-175.5,85.8,-170,125.5,-164.7,134.9,-121.3,135.2,-120.9,137.9,-115.1,139.1,-73.6,139.4,-69.1,135.7,-53.8,138.1,-37.7,135.9,-37.3,141.7,-25,141.9,-24,144.9,-4.9,142.6,80.1,142.2,84.3,144.8,105.6,145,107.8,142.5,183.5,144.3,187.3,143.3,189.8,137.7,171.2,87.7,165.6,81.7,145.2,81.5,145.3,74.6,161,74.6,164.5,69.5,140,16.7,134.9,12.7,87.5,9.4,81.6,78.7,18.1,78.3,8.8,-3.2,-6.7,-4.2,-7.6,-8.6,-15.7,-8,-24.3,-12,-25.6,-27.2,7.1,-23.9,17.7,-27.2,23.6,-36.5,28,-73,66.1,-68.4,71,-77.4,67.8,-82.7,45.1,-99.1,-6.5,-109.5,-25.3,-109.1,-40.6,-116.3,-60.2,-119,-72.2,-125,-93.7,-124.9,-98.5,-127.8,-105.7,-139.4,-123.6,-144.9,-129.1,-144.2,-132.4,-136.9,-124.4,-72.7,-175.8,-64.7,-186.6,-66.7,-189.8,-63.7,-183.8,-45.7,-183.2,-39.1]]],
  pakuwonMall:[646326.5,122450.9,.9289,386.4,258.4,200,[[-172.8,-33.6,-192.5,106.4,-63.3,125.8,-60,108.6,-12.7,115.6,1.3,123.8,25.1,129.2,47.1,126,59.7,120.3,70.6,112,97.4,113.8,133.7,119.9,140.5,117.1,147.9,108.3,146.9,99.1,142.5,94.8,142.6,87.6,150.9,85.8,158.7,80.4,163.6,72.7,165.2,64.8,176.9,63,184.3,58.5,190,51.5,193,42.5,192.5,32.7,183.2,11,182.2,-14.1,175.3,-22.1,187.6,-32.9,191.9,-41.3,193.2,-51.5,190.3,-62.2,179.3,-74.4,109.9,-111.9,106.9,-123.8,98.3,-128.9,87.9,-127,82.6,-121.5,81.8,-109.9,77.9,-111.6,72.8,-103.1,70.8,-103,33.4,-32.5,6.5,-37.2,.8,-7.8]]],
  pakuwonSbyBarat:[646167.51,122508.68,.7857,217.8,129.2,200,[[-108.1,64.6,108.9,64.6,108.4,-22,104.9,-22,100.8,-30.2,92.2,-33.6,83.8,-30.5,79.5,-22.6,76.9,-22.3,76.5,-41.9,18.5,-43.9,16.4,-59.7,11.2,-63.9,4.6,-64.3,-.9,-60.8,-3.3,-54.8,-1.9,-48.5,3,-44.2,-24.2,-43.4,-30.7,-39.4,-30,-15.7,-31.1,-10.2,-33.6,-10.5,-38.1,-17.6,-46,-21.4,-58.8,-20.1,-65.6,-14.7,-69.4,-7.1,-69.6,1.5,-66.1,9.3,-55.7,17.1,-108.9,16.8]]],
  lavizSby:[646139.63,122596.33,-2.3428,46.2,24.2,200,[[-13.7,-9.5,-23.1,-9.5,-22.9,9.8,-13.5,9.8,-13.5,12.1,12.8,12.1,12.8,9.8,23.1,9.8,22.9,-9.5,12.6,-9.5,12.6,-12.1,-13.7,-12.1]]],
  kotaLama:[653193.15,116578.77,1.2115,89.4,42.2,26,[[-44.7,-18.6,-44.5,13.6,-37.9,13.6,-37.8,21.1,-27.8,21.1,-27.8,19,34.9,19,34.8,10.2,39.8,10.1,39.7,-9.1,44.7,-9.1,44.6,-21.1,-40.6,-21.1,-40.6,-18.6]]],
  cerutu:[653176.66,116667.84,-1.9012,38.6,29.8,30,[[-19.3,14.9,19,12,18.7,4.5,15,4.8,14.9,.6,19.3,.1,18.5,-13,-16.1,-14.6,-17.7,-11.7,-19.3,-11.6]]],
  arca:[653140.88,116670.21,-1.8471,68,41.6,30,[[-32.2,20.8,34,20.8,33.3,-5.3,6.6,-5.1,6.3,-20.8,-32.1,-19.9,-33.1,-15.9,-32.3,-11.2,-33.7,-11.2,-34,11.7,-32.4,11.6,-33.3,16.4,-32.1,17.8]]],
  balaiSby:[654289.96,119176.67,-.2707,104.4,42.4,20,[[-52.1,-9.7,-52.2,12.5,-46.4,12.5,-46.5,18.9,-38.8,19,-38.7,13.4,-30,13.4,-30,19.3,-6.2,19.4,-6.2,21.2,7.5,21.2,7.5,19.5,32,19.5,32.1,13.4,42.3,13.4,42.2,19.2,49.8,19.2,49.9,13,52,13,52.2,-21.2,41.9,-21.2,41.9,-9.7,11,-9.7,11.1,-17.8,8.1,-17.8,8,-11.5,-7.1,-11.5,-7.1,-17.8,-16.1,-17.8,-16.1,-10.6,-32.7,-10.6,-32.7,-17.6,-39.4,-17.6,-39.4,-21.2,-48.6,-21.2,-48.6,-9.7]]],
  jembatanMerahSby:[653320.8,116677.9,-.2033,46,25,5,[[-22.6,-11.8,22.6,-11.8,22.6,11.8,-22.6,11.8]]],
  hosSby:[652862,116048,-.436,98,220,14,[[-49,-54,-36,-54,-36,-110,32.4,-110,32.4,-87,44.6,-87,44.6,.5,31,.5,31,-9,10.6,-9,10.6,9,-16,9,-16,-9,-30,-9,-30,-3,-44,-3,-44,-13,-49,-13]]],
  // The yard before Masjid Cheng Hoo, used for sports and holiday prayers.
  chengHooYard:[654281.4,118371.1,1.2487,30,38,1,[[13.4,-19.1,15.7,18.3,-14.6,19.7,-14.5,-18.9]]],
  // Without an outline on the map: traced from satellite imagery.
  suraBaya:[653359,123231,2.0944,17,17,15,[[-8,-4,-4,-8,4,-8,8,-4,8,4,4,8,-4,8,-8,4]]],
  chengHoo:[654258.92,118362.75,1.2487,24.2,11.5,15,[[-12.1,-4.8,12.1,-4.8,12.1,4.8,4.6,4.8,4.6,6.6,-4.6,6.6,-4.6,4.8,-12.1,4.8]]]
};
Object.assign(footprints,plans);

const group='Surabaya dan Sekitarnya',pi=Math.PI,sides=[-1,1];
const white=0xf6f3ea,pane=0x35525f,dark=0x30373c,stone=0x5f6054,clay=0x9c4a34,orange=0xc4633a,green=0x1fae46,gold=0xd8a63c,red=0xb3262c;
const drum=new THREE.CylinderGeometry(.5,.5,1,20),cone=new THREE.ConeGeometry(.5,1,12),ball=new THREE.SphereGeometry(.5,14,9),bush=new THREE.IcosahedronGeometry(.5,0);
const eight=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
const pairs=a=>vec(Array.from({length:a.length/2},(_,i)=>[a[2*i],a[2*i+1]]));
const paths=o=>Object.fromEntries(Object.entries(o).map(([id,a])=>[id,pairs(a)]));
const box4=(x,z,w,d)=>pairs([x-w/2,z+d/2,x+w/2,z+d/2,x+w/2,z-d/2,x-w/2,z-d/2]);
// Fewer corners for the view from afar: drop those that hardly change the shape.
function coarse(path,least){
  const p=[...path],area=i=>{const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];return Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2;};
  while(p.length>4){const all=p.map((_,i)=>area(i)),i=all.indexOf(Math.min(...all));if(all[i]>least)break;p.splice(i,1);}
  return p;
}
const thin=(set,least)=>Object.fromEntries(Object.entries(set).map(([id,p])=>[id,coarse(p,least)]));
// The longest wall of an outline that looks towards `yaw`.
function front(path,yaw){
  let best;
  walls(path,(p,q,len,x,z,y)=>{const score=len*Math.max(0,Math.cos(y-yaw))**3;if(!best||score>best.score)best={x,z,yaw:y,len,score};});
  return best;
}
// A smooth body through sections [x,y,z,radius], closed at both ends.
function body(k,color,sections,n=k.detail?10:6,times=k.detail?4:2){
  const curve=new THREE.CatmullRomCurve3(sections.map(s=>new THREE.Vector3(s[0],s[1],s[2]))),last=sections.length-1,rings=[];
  for(let i=0;i<=last*times;i++){
    const t=i/(last*times),p=curve.getPoint(t),d=curve.getTangent(t),j=Math.min(last-1,Math.floor(t*last)),f=t*last-j;
    const r=sections[j][3]*(1-f)+sections[j+1][3]*f,a=new THREE.Vector3(0,.2,1),
      u=a.cross(d).normalize(),v=d.clone().cross(u);
    rings.push(Array.from({length:n},(_,m)=>p.clone().addScaledVector(u,r*Math.cos(m/n*2*pi)).addScaledVector(v,r*Math.sin(m/n*2*pi))));
  }
  const m=k.m,base=m.next;m.c.setHex(color);
  for(const ring of rings)for(const q of ring)m.vertex(q.x,q.y,q.z);
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const a=base+i*n+j,b=base+i*n+(j+1)%n;m.indices.push(a,b,b+n,a,b+n,a+n);}
  return curve;
}

// KRI Pasopati 410, a submarine of the Whiskey class: 76 m of green over black
// on blue cradles.
function submarine(k){
  const {box,shape,beam,detail}=k,n=detail?26:10,black=0x23262a,blue=0x1d55a5;
  // Half the beam, keel, waterline and deck at t (stern 0, bow 1).
  const shapeAt=t=>{
    const b=3.35*Math.min(1,(t*3.4)**.7)*Math.min(1,((1-t)*3.6+.012)**.62),rise=Math.max(0,t-.62)/.38;
    return [b,2.1+Math.max(0,.2-t)*13+rise**5*2.4,5.9+rise**2*2,8.2+rise**1.7*3.7-Math.max(0,.3-t)*2.6];
  };
  const ring=t=>{
    const [b,keel,water,deck]=shapeAt(t),top=Math.max(water+.5,deck),h=water-keel;
    return [[0,keel],[.62*b,keel+.1*h],[.95*b,keel+.45*h],[b,water],[.93*b,water+(top-water)*.35],[.55*b,water+(top-water)*.66],[.3*b,top],[0,top]]
      // The stem leans forward, the stern runs out at the rudder.
      .map(([v,y])=>[-38+t*(70.6+Math.min(1,Math.max(0,(y-2)/9))*5.6),y,v]);
  };
  for(let i=0;i<n;i++){
    const a=ring(i/n),b=ring((i+1)/n);
    for(let j=0;j<7;j++)for(const s of sides){
      const q=[a[j],b[j],b[j+1],a[j+1]].map(([u,y,v])=>[u,y,v*s]);
      facet(k,j<3?black:green,q,[0,j<1?-1:j>5?1:.15*(j-2),j>5||j<1?0:s]);
    }
  }
  const nose=ring(1);
  for(const s of sides)facet(k,green,nose.slice(3).map(([u,y,v])=>[u,y,v*s]),[1,0,0]);
  // Sail with bridge, masts and periscopes.
  const deck=8.2;
  for(const [l,w,y,h] of [[13,1.7,deck+.4,1.2],[8.6,2.1,deck+2.6,3.6],[6.2,2.3,deck+4.9,1.3]])
    {box(green,1,y,0,l-w,h,w);for(const s of sides)shape(drum,green,1+s*(l-w)/2,y,0,w,h,w);}
  for(const [u,h,r] of [[-.6,3.6,.17],[.9,2.7,.22],[2.2,1.7,.12],[-1.8,2.1,.1]])shape(drum,0x1a8f3b,u,deck+5.4+h/2,0,2*r,h,2*r);
  // Blue cradles, the front one bearing the shark badge.
  for(const u of [-27,-12,4,18])box(blue,u,1.4,0,2.4,2.8,7);
  box(blue,29.6,1.95,0,2.6,3.9,8.2);
  for(const s of sides){
    box(gold,29.6,2.2,s*4.13,1.7,.35,.1);shape(ball,gold,29.6,2.4,s*4.12,.7,1.1,.12);
    // Bow planes, torpedo tube, entrance stairs and propellers.
    box(green,17.5,8.3,s*3.2,2,.24,3);
    shape(ball,0xd0222b,31,8.2,s*1.9,3.6,1.05,1.05);
    beam(0x2c3034,[27.5,8.8,s*1.9],[27.8,.3,s*3.6],.08);
    shape(drum,0xc79a3f,-37.4,4.6,s*1.5,.3,2,2);
  }
  box(green,-37.2,5.2,0,1.9,3.8,.3);box(green,-36.3,5,0,2.2,.25,5);
  for(const [u,w] of [[21,-1],[-19,-1]]){
    for(let i=0;i<9;i++)box(dark,u+w*(i*.62),.35+i*.62,3.9,.62,.16,1.3);
    for(const v of [3.3,4.5])beam(0x3c78c0,[u,1.2,v],[u+w*5.6,6.8,v],.06);
  }
  if(!detail)return;
  for(const s of sides){
    // Free-flooding holes, the draught chain and the name at the bow.
    for(let i=0;i<34;i++){const t=.42+i*.0165,[b,,water]=shapeAt(t);box(0x0f5a26,-38+t*75.6,water+.62,s*b*.985,.32,.24,.14);}
    sign(k,wall(30.3,s*1.28,s>0?0:pi,9),'PASOPATI',10,.85,'#f6f6f0',.2);
    sign(k,wall(1,s*1.08,s>0?0:pi,6),'410',deck+2.9,1.5,'#f6f6f0',.1);
    for(let i=0;i<10;i++)beam(0x1a8f3b,[-30+i*2.5,8.1,s*.9],[-30+i*2.5,9,s*.9],.04);
  }
  beam(0x4c5a52,[4.5,deck+6,0],[36,12.4,0],.05);beam(0x4c5a52,[-2.5,deck+6,0],[-36,7.6,0],.05);
}

// The shark and the crocodile of the city's name among dark seaweed.
function suraBaya(k){
  const {shape,detail}=k,shark=0xe4e6e2,croc=0x8c938e,weed=0x3d4244;
  shape(drum,0x8b8f86,0,.35,0,15.4,.7,15.4);k.m.shape(drum,0x3d93a6,0,.62,0,14.2,.3,14.2,0,true);
  for(const [x,z,w,h] of [[0,0,6.4,2.2],[-2.2,1,3.4,1.5],[2.4,-.6,4,1.7]])shape(bush,0x63685f,x,.8,z,w,h,w*.8);
  body(k,shark,[[-4.5,7,2.1,.2],[-3.9,7.35,1.8,.95],[-2.4,8,.9,1.42],[-.4,8.7,-.2,1.5],[1.5,9.6,-.6,1.12],[2.9,10.9,-.7,.68],[3.7,12.4,-.7,.32],[4,13.1,-.7,.12]],detail?14:8);
  const fin=(a,b,c,color=shark,d=[-.12,0,.12])=>{for(const s of [1,-1])facet(k,color,[a,b,c],[s*.5,.1,s]);const q=[a,b,c].map(p=>p.map((v,i)=>v+d[i]));facet(k,color,q,[.5,.1,1]);};
  // Forked tail, back fin, side fins and the dark open mouth.
  fin([3.7,12.3,-.7],[3.1,14.7,-.8],[4.2,13,-.7]);fin([3.8,12.4,-.7],[6.1,14.3,-.6],[4.3,13.2,-.7]);
  fin([-2.4,9.1,.6],[-2.5,11.3,.2],[-1,9.9,0]);
  fin([-3.2,7.3,2.1],[-6.2,5.3,2.9],[-2.2,7.1,1.9]);fin([-.9,7.6,1],[-.4,6.1,2.7],[.5,8.1,.5]);
  shape(ball,0x3a2527,-4.05,6.85,2.35,1.3,.55,.8,-.7);for(const s of [-1,1])shape(ball,dark,-3.6+s*.62,7.85,2.2+s*.42,.24,.24,.24);
  if(detail)for(let i=0;i<7;i++)shape(cone,white,-4.45+i*.15,6.98-Math.abs(i-3)*.03,2.75-Math.abs(i-3)*.12,.13,.26,.13);
  // Crocodile, tail in the rocks and snout against the shark.
  const spine=body(k,croc,[[-3.4,1,1.5,.18],[-2.3,1.5,2.2,.55],[-1.1,2.9,2.4,1.05],[.2,4.7,2.2,1.38],[.75,6.6,1.8,1.2],[.35,8,1.7,.75],[-.1,9.1,1.6,.52],[-.4,10.1,1.3,.2]],detail?12:7);
  for(const [a,b,c] of [[[-.3,3.7,2.6],[-2.2,3.6,3.2],[-2.6,4.7,3]],[[1.2,3.9,2.4],[2.6,3.3,2.8],[3,2.3,2.7]],[[-.3,6.8,2.2],[-1.7,6.6,2.9],[-2,7.6,2.6]],[[1.5,7,1.8],[2.5,7.6,2.2],[2.6,8.7,1.9]]])
    body(k,croc,[[...a,.42],[...b,.36],[...c,.2]],7,2);
  if(detail)for(let i=2;i<23;i++){
    // Rows of scutes on the back, towards the viewer.
    const t=.1+i*.034,p=spine.getPoint(t),r=1.25*Math.sin(Math.min(1,t*1.15)*pi)+.1;
    for(let j=-3;j<=3;j++){const a=j*.42+(i%2)*.2;shape(cone,j%2?0xc3c7c1:0xb2b7b2,p.x+r*Math.sin(a),p.y+.1,p.z+r*Math.cos(a)*.96,.5,.3,.5);}
  }
  for(const [x,z,h,s] of [[2.6,.6,9,1],[3.3,-.2,11.2,1],[2,-1.6,10,-1],[.6,-2,12.4,1],[-1.2,-1.6,10.6,-1],[-3,-.4,8.2,-1],[3.9,.8,6.4,1],[-2.4,-1.5,12,1]])
    body(k,weed,[[x,.8,z,.5],[x+.7*s,h*.3,z+.2,.42],[x-.4*s,h*.56,z,.36],[x+.6*s,h*.8,z-.1,.24],[x+.1*s,h,z,.05]],5,detail?3:2);
  for(let i=0;i<(detail?22:9);i++){const a=i/(detail?22:9)*2*pi,x=7.2*Math.cos(a),z=7.2*Math.sin(a);shape(bush,i%3?0x4f8a3f:0xc8452f,x,.9,z,1.5,1.1,1.5);}
  if(detail)for(let i=0;i<8;i++){const a=i/8*2*pi+.3,p=r=>[r*Math.cos(a),0,r*Math.sin(a)];for(const [r,y,q,w] of [[6,.7,5.4,2.6],[5.4,2.6,4.4,3]]){const a1=p(r),b1=p(q);a1[1]=y;b1[1]=w;k.beam(0xd6ecef,a1,b1,.05);}}
}

// City hall of 1925: a long hall under one brown roof and a grey porch block.
function cityHall(k){
  const {box,detail}=k,grey=0x8b9198,tile=0x573229;
  box(white,0,4.8,1.6,103,9.6,21);hipped(k,0,1.6,104,23,9.6,6.6,tile,{over:1.2});
  // Raised middle of the roof with its lantern.
  hipped(k,0,1.6,30,18,13,5.2,tile,{over:.5});box(white,0,18.5,1.6,9,.9,1.6);
  for(const s of sides)for(const v of [-1,1])box(0xefe9dc,s*28,11.8,1.6+v*8.2,.6,1.4,.6);
  for(const [x,l] of [[-29,40],[29,40]])for(const y of [.9,5.6]){
    row(k,wall(x,12.1,0,l),12,y,2.4,2.9,{color:pane,trim:white});
    row(k,wall(x,-8.9,pi,l),12,y,2.4,2.9,{color:pane,trim:white});
  }
  for(const s of sides){
    for(let i=0;i<(detail?13:5);i++)box(white,s*(9+i*(detail?3.34:9)),4.6,12.6,.7,9.2,1);
    box(0xd9d8d2,s*29,4.9,12.6,40,.7,1.2);
    row(k,wall(s*51.6,1.6,s*pi/2,18),5,5.6,2.2,2.9,{color:pane});
    // Pale towers at the four corners.
    for(const v of [15.6,-17]){box(0xdcdcd6,s*46,5.6,v,7.6,11.2,7);box(white,s*46,11.4,v,8.2,.6,7.6);for(const u of [-1.6,0,1.6])box(grey,s*46+u,6.4,v+Math.sign(v)*3.55,.5,7,.2);}
    // Grey pylons beside the entrance, with slits and white fins.
    box(grey,s*10.6,7.6,15.4,6.4,15.2,8.4);box(0xa9aeb2,s*10.6,15.4,15.4,7,.6,9);
    for(const u of [-1.4,0,1.4]){box(white,s*10.6+u,11,19.75,.36,5.4,.5);box(dark,s*10.6+u+.45,10.6,19.65,.4,4.6,.2);}
    box(dark,s*10.6,3.6,19.65,1.2,2.6,.2);
    box(0xd9dddf,s*10.6,20,16,.16,9,.16);box(0xd5222a,s*10.6+1.3,23.9,16,2.4,.8,.08);box(white,s*10.6+1.3,23.1,16,2.4,.8,.08);
  }
  box(white,0,7.2,14.4,15,14.4,8);box(white,0,14.6,14.6,15.6,.6,9);
  row(k,wall(0,18.4,0,13),6,6.9,1.5,3.2,{color:pane,trim:white});
  sign(k,wall(0,18.4,0,14),'PEMERINTAH KOTA',12.5,1.05,'#1c4fa0',.2);sign(k,wall(0,18.4,0,14),'SURABAYA',11.2,1.05,'#1c4fa0',.2);
  k.shape(eight,gold,0,16.2,18.8,2.4,2.5,.3);k.shape(cone,gold,0,17.9,18.8,1,1.2,.3);box(0x245a3a,0,16.1,19,1.3,1.5,.2);
  // Porch: a wide slab on white columns, plants on top.
  box(0xc3bda9,0,4.9,20.3,25,.9,9);box(0xd8d3c4,0,5.5,20.3,25.4,.3,9.4);
  for(const x of [-10.5,-5,5,10.5])box(white,x,2.3,24,.9,4.6,.9);
  for(let i=0;i<7;i++)k.shape(bush,0x5d8a43,-9+i*3,6.1,22.6,2.2,1.2,1.4);
  box(0x5b3a28,0,2.1,18.5,8,4.2,.3);
  sign(k,wall(0,2.4,0,12),'BALAI KOTA',18.6,.8,'#8f2b22',.9);
}

// Internatio (1931) with its long colonnade, the Cigar building with its round
// tower, and the gabled front of the hotel on Rajawali street.
function oldTown(k){
  const {box,shape,detail}=k,tile=0xa5493c,far=detail?1:3;
  // Two wings around the court; the front one is a storey higher.
  box(0xd8d6cd,0,.5,0,88,1,37);
  box(white,1.5,8,9.6,74,16,17);box(white,1.5,6.6,-13.6,86,13.2,12);for(const s of sides)box(white,s*37+(s<0?1:0),6.6,-2,12,13.2,20);
  hipped(k,1.5,-13.6,86,12,13.2,2.6,0x5a3b34);hipped(k,1.5,8.4,70,13,16,2.2,0x5a3b34);
  box(0x8f8f88,0,1.4,-3,60,.4,9);shape(drum,0xcfc9ba,-4,2.9,-3,9,3.6,9);shape(cone,0xe2ddd0,-4,5.4,-3,10,1.8,10);
  // Colonnade: two galleries and a row of small attic windows.
  for(let i=0;i<=22;i+=far){
    const u=-27+i*2.75;box(white,u,5.1,19.6,.75,10.2,1);
    if(i%far===0&&i<22){box(pane,u+1.37,3,18.2,1.7*far,3.6,.2);box(pane,u+1.37,8,18.2,1.7*far,2.9,.2);box(pane,u+1.37,13.8,18.2,1.3*far,1,.2);}
    if(detail&&i<22)for(let j=0;j<3;j++)box(white,u+.7+j*.65,6.4,19.7,.25,1.4,.3);
  }
  box(white,3.3,5.5,19.5,62,.8,1.6);box(white,3.3,10.6,19.5,62.6,1,2);box(white,3.3,16.3,18.3,64,.7,1.2);
  // Corner blocks and the stepped lanterns behind them.
  for(const [u,w,v,h] of [[-33,13,9.8,19.2],[36,7,1,16.8]]){
    box(white,u,h/2,v,w,h,u<0?22.6:18);box(0xe9e6dc,u,h,v,w+.7,.7,u<0?23.3:18.7);
    if(u<0){for(const x of [-2.6,0,2.6]){box(pane,u+x,4.4,21.2,1.2,4.6,.2);box(pane,u+x,11.4,21.2,1.2,5.4,.2);}for(const x of [-2.6,0,2.6]){const g=k.frame(u-6.5,v,-pi/2);g(pane,x,4.4,.1,1.2,4.6,.2);g(pane,x,11.4,.1,1.2,5.4,.2);}}
  }
  for(const u of [-33,33]){
    const y=u<0?19.2:16;box(white,u,y+1.4,1.6,8.4,2.8,8.4);box(white,u,y+4.2,1.6,6.6,3.6,6.6);box(0xe9e6dc,u,y+6.2,1.6,7.4,.6,7.4);box(white,u,y+7,1.6,4.6,1.2,4.6);
    for(let q=0;q<4;q++){const g=k.frame(u,1.6,q*pi/2);for(const x of [-1.6,0,1.6])g(dark,x,y+4.2,3.32,.7,2.4,.1);}
  }
  shape(drum,0xd9dddf,-29,26,16,.2,13,.2);box(0xd5222a,-27.7,31.6,16,2.4,.8,.08);box(white,-27.7,30.8,16,2.4,.8,.08);
  // South and north galleries along the streets.
  for(const s of sides){const f=wall(s*(s<0?40.6:44.6),-10,s*pi/2,20);row(k,f,5,.9,2.6,4.4,{color:pane,trim:white});row(k,f,5,7,2.6,3.6,{color:pane,trim:white});}
  row(k,wall(2,-21,pi,80),detail?18:7,1,2.2,3.6,{color:pane});row(k,wall(2,-21,pi,80),detail?18:7,7.2,2.2,3.2,{color:pane});

  // Rajawali street runs along u = -70; that front looks to +u.
  const gable=(v,w,h,y,o=0)=>{const x=-70.3+o;facet(k,white,[[x,y,v-w/2],[x,y,v+w/2],[x,y+h*.35,v+w*.36],[x,y+h,v+w*.1],[x,y+h,v-w*.1],[x,y+h*.35,v-w*.36]],[1,0,0]);pitched(k,x-5.6,v,11,w*.86,y-.2,h*.94,tile);box(white,x-.3,y+h+.3,v,.7,.6,w*.24);k.frame(x,v,pi/2)(dark,0,y+h*.42,.1,1.1,1.6,.1);};
  // Cigar building.
  const north=pairs([-71,.8,-108,4.6,-107.2,29,-73,29.6,-71.2,27]);
  mass(k,north,0,12.4,{style:'plain',wall:white,roof:tile,parapet:.5});
  hipped(k,-89.6,13.6,30,17,12.7,5.4,tile,{yaw:-.08,over:.2});
  const nf=wall(-71,13,pi/2,24);
  row(k,nf,5,.8,2.8,4,{geo:round,color:pane,trim:white});row(k,nf,7,6.9,1.9,2.7,{color:pane});
  gable(9.5,11,6.4,12.2,.2);
  const ef=wall(-90,29.4,-.02,34);row(k,ef,7,.8,2.7,3.8,{geo:round,color:pane,trim:white});row(k,ef,9,6.9,1.8,2.7,{color:pane});
  // Its tower: an octagon with an open gallery under a red pointed dome.
  const [tx,tz]=[-74.6,25.6];
  shape(eight,white,tx,8.6,tz,8.6,17.2,8.6);shape(eight,0xe7e4da,tx,12.4,tz,9.4,.7,9.4);shape(eight,tile,tx,13,tz,9.6,.5,9.6);
  shape(eight,white,tx,19.6,tz,6.8,5.4,6.8);shape(eight,0xe7e4da,tx,22.6,tz,8,.8,8);
  for(let i=0;i<8;i++){const g=k.frame(tx,tz,i*pi/4);g(dark,0,19.8,3.16,1.2,2.9,.1);if(detail)g(pane,0,15.2,4,1,2.2,.1);}
  const cap=new THREE.LatheGeometry([[4,0],[3.9,1.2],[3.3,3.6],[2.1,6.2],[.9,8],[0,8.8]].map(p=>new THREE.Vector2(...p)),detail?16:8);
  shape(cap,0xa84a37,tx,23,tz,1,1,1);shape(cone,0xc9b27c,tx,32.4,tz,.4,1.6,.4);
  // The hotel: white front with gables and a red mansard, a sand-coloured tower.
  const arc=pairs([-71,-3.6,-108.4,-.6,-109.6,-10.8,-109.4,-34,-74.6,-37,-73.6,-32,-71.6,-31]);
  mass(k,arc,0,9,{style:'plain',wall:white,roof:tile,parapet:.5});
  hipped(k,-79,-18.6,12,30,9.2,4.6,tile,{over:.4,cut:.8});
  row(k,wall(-70.9,-17.6,pi/2,27),7,.7,2.5,3.8,{geo:round,color:pane,trim:white});row(k,wall(-70.9,-17.6,pi/2,27),9,5.8,1.7,2.2,{color:pane});
  gable(-9,9,5.4,9,.1);gable(-28.6,7,4.4,9,.1);
  if(detail)for(let i=0;i<4;i++)facet(k,red,[[-70.6,8.3,-24+i*3.3],[-70.6,8.3,-21.4+i*3.3],[-68.9,7,-21.4+i*3.3],[-68.9,7,-24+i*3.3]]);
  mass(k,pairs([-86,-12,-109,-10,-137,-12,-139,-33,-104,-36,-88,-34]),0,27,{style:'punched',wall:0xd9bd8c,trim:0xcfae78,glass:pane,floor:3.4,bay:3.6,roof:0xb9ae98,parapet:1.2});
  mass(k,box4(-97,-22,17,17),27,33.5,{style:'plain',wall:0xd9bd8c,roof:0xb9ae98,parapet:1});box(0xc9a970,-97,34.6,-22,8,2,8);
}
// The red bridge: railings, lamps and the red water main beside the road. The
// deck of the map climbs evenly from the west bank, so everything follows it.
function redBridge(k){
  const {box,shape,beam,detail}=k,paint=0xc8242b,y=u=>1.2+Math.min(21.6,Math.max(-22,u)+22)*.1325,n=detail?30:10;
  for(const s of sides){
    const v=u=>s<0?-10.95:8.15+(u+22)*.025,p=(u,h,out=0)=>[u,y(u)+h,v(u)+s*out];
    for(const h of [-.35,.95,1.35,1.75])for(const [a,b] of [[-22,21.6],[21.6,26]])beam(paint,p(a,h),p(b,h),h<0?.34:.07);
    for(let i=0;i<=n;i++){const q=p(-22+i*48/n,.7);box(paint,q[0],q[1],q[2],.16,2.2,.2);}
    for(const u of [-22.4,26.4]){const q=p(u,.9);box(0xe9e2d2,...q,.9,2.6,.9);box(paint,q[0],q[1]+1.4,q[2],1.1,.25,1.1);}
    for(const u of [-15,0,15]){
      const [,h,w]=p(u,0,.3);
      shape(drum,0x23282b,u,h+2.5,w,.2,5.2,.2);shape(drum,gold,u,h+1.2,w,.36,.7,.36);
      shape(eight,0xffe7b0,u,h+5.4,w,.6,.8,.6);shape(cone,0x23282b,u,h+6,w,.9,.5,.9);
    }
    if(s>0){beam(paint,p(-22,-.5,1.5),p(24,-.5,1.5),.36);if(detail)for(let i=0;i<8;i++)box(0x9d1c22,...p(-19+i*5.6,-.5,1.5),.25,.95,.95);}
  }
}

// The factory of 1932: a stone front with four white columns before a hall of
// long roofs, a family house on either side.
function sampoerna(k){
  const {box,shape,detail}=k,moss=0x77786a,cream=0xeeeae0;
  // Three aisles of the hall and the lower sheds.
  for(const [u,w,a,b,h,c] of [[-2.5,24.4,-93.6,-16,8,0xdcdcd6],[20.4,12,-93.6,-55.4,6.4,0xe8e8e2],[-23.2,11.4,-93.6,-56,6.4,0xe8e8e2]]){
    box(cream,u,h/2,(a+b)/2,w,h,b-a);const n=w>20?2:1;
    for(let i=0;i<n;i++)pitched(k,u+(i-(n-1)/2)*w/n,(a+b)/2,b-a+.6,w/n,h,n>1?4:2.8,c,pi/2);
  }
  box(cream,-1.6,3,-102,67,6,15.4);for(const u of [-24,-1.6,21])pitched(k,u,-102,15.8,22,6,2.8,0xd5d5cf,pi/2);
  // Stone block with stepped parapets.
  const f=wall(-2.5,3.4,0,25);
  box(stone,-2.5,4.1,-6.4,25,8.2,19.4);box(moss,-2.5,8.4,-6.4,25.6,.5,20);
  if(detail)for(let i=0;i<9;i++)for(let j=0;j<16;j++){const u=(j+.5)*1.55-12.4+(i%2)*.7;if(Math.abs(u)<12)k.frame(f.x,f.z,0)((i*7+j*5)%4?0x6c6d5f:(i+j)%3?0x7c7a63:0x55574d,u,.5+i*.86,-.04,1.45,.8,.14);}
  for(const s of sides){box(0x6b4a30,-2.5+s*9.3,4,3.5,2.7,2.5,.2);box(pane,-2.5+s*9.3,4,3.6,2.3,2.1,.1);box(moss,-2.5+s*9.3,5.7,3.9,3.6,.3,1);shape(bush,0x4f8a3f,-2.5+s*9.3,1.1,4.8,3.4,2.2,1.6);}
  // Portico: four tapering columns, a dark frieze, the name in gold.
  box(0x8d6555,-2.5,.3,6,15.6,.6,5.4);box(stone,-2.5,8.6,5.6,14.8,2.2,5.8);box(dark,-2.5,8,8.55,15.2,.8,.3);box(moss,-2.5,9.9,5.6,15.6,.5,6.4);
  box(stone,-2.5,11.1,5.3,12.8,2,5);box(moss,-2.5,12.2,5.3,13.4,.4,5.6);box(0xa8904b,-2.5,12.95,7.6,10,1.1,.5);
  for(const u of [-6.4,-2.3,2.3,6.4]){shape(new THREE.CylinderGeometry(.42,.6,1,14),white,-2.5+u,4.1,7.6,1,7.2,1);shape(drum,0xd29a36,-2.5+u,5.8,7.6,1.12,.9,1.12);box(white,-2.5+u,7.6,7.6,1.4,.4,1.4);}
  box(0x5d2f22,-2.5,2.2,3.6,4.6,3.4,.2);
  // The red mark of the company between two diamonds.
  for(const [y,w] of [[5.2,2.4],[5.9,1.5],[6.6,2.4]])box(red,-2.5,y,3.62,w,.38,.16);box(red,-2.5,5.9,3.62,.42,1.7,.16);
  for(const s of sides)facet(k,0xd98a3d,[[-2.5+s*4.4-1,5.9,3.65],[-2.5+s*4.4,4.9,3.65],[-2.5+s*4.4+1,5.9,3.65],[-2.5+s*4.4,6.9,3.65]],[0,0,1]);
  for(const [y,w] of [[13.8,1.5],[14.2,.9],[14.6,1.5]])box(red,-2.5,y,7.6,w,.22,.3);
  sign(k,wall(-2.5,7.9,0,10),'SAMPOERNA',12.95,.95,'#4d3d18',.05);
  sign(k,wall(-2.5,7.8,0,12),'N.V. HANDEL MIJ SAMPOERNA',11.3,.55,'#e0b04a',.12);
  sign(k,wall(-2.5,8.5,0,14),'ANNO                1932',9,.6,'#d9d6c8',.12);
  for(const s of sides){shape(drum,0xd9dddf,-2.5+s*8,11.5,3,.14,6,.14);k.beam(0x33383b,[-2.5+s*12.2,7.6,3.4],[-2.5+s*13.2,8.8,4.4],.08);shape(ball,0xffe7b0,-2.5+s*13.2,9,4.4,.8,.8,.8);}
  // Houses under orange tiles: long wings around a yard, a white front.
  for(const [x,s] of [[-33.8,-1],[34,1]]){
    for(const [u,v,w,d] of [[s<0?-43.6:38,-34,10,s<0?39:47],[s<0?-24.9:20.1,-26.6,11.4,27.6],[s<0?-33:29,-46,22,9]]){box(cream,u,2.4,v,w,4.8,d);hipped(k,u,v,w,d,4.8,3.6,orange);}
    if(s>0){box(cream,38,2.4,-71,12,4.8,31);hipped(k,38,-71,12,31,4.8,3.6,orange);}
    const u=s<0?-37:37,v=-6.4;
    box(cream,x,2.5,-14.6,s<0?26:22,5,5);hipped(k,x,-14.6,s<0?26:22,6,5,3,orange);
    box(white,u,2.8,v,10.6,5.6,9.6);box(0xe2ded2,u,5.8,v,11.4,.5,10.4);
    for(let i=-1;i<=1;i++){box(white,u+i*4.2,2.8,v+5.2,.7,5.6,.7);}
    row(k,wall(u,v+4.8,0,9),3,.6,1.9,3.4,{color:pane,trim:white});
    if(detail)for(let i=0;i<5;i++)shape(bush,0x4f8a3f,x-6+i*3,.6,-10.6,2,1.4,1.8);
  }
}

// Masjid Cheng Hoo (2002): red walls, three octagonal roofs of green tile.
function chengHoo(k){
  const {box,shape,beam,detail}=k,roof=0x4f8a55,rim=0xd8492e,yellow=0xe2c14b,brick=0xa52a2e;
  // Curled octagonal roof from radius `r` at `y` up to `q` at `y+h`.
  const crown=(y,r,h,q)=>{
    const p=(i,a,b)=>{const t=i*pi/4+pi/8;return [a*Math.cos(t),b,a*Math.sin(t)];};
    for(let i=0;i<8;i++){
      const o=[Math.cos((i+1)*pi/4),.8,Math.sin((i+1)*pi/4)],mid=(j)=>p(j,(r+q)/2-.18*(r-q),y+h*.42);
      facet(k,roof,[p(i,r,y+.35),p(i+1,r,y+.35),mid(i+1),mid(i)],o);facet(k,roof,[mid(i),mid(i+1),p(i+1,q,y+h),p(i,q,y+h)],o);
      facet(k,yellow,[p(i,r,y+.2),p(i+1,r,y+.2),p(i+1,q,y-.3),p(i,q,y-.3)],[0,-1,0]);
      beam(rim,p(i,r,y+.28),p(i+1,r,y+.28),.13);
      beam(rim,p(i,q,y+h+.1),mid(i),.14);beam(rim,mid(i),p(i,r,y+.42),.14);beam(rim,p(i,r,y+.42),p(i,r+.4,y+.95),.1);
    }
  };
  // Court in front, with two hoops.
  box(0x4f8f6d,-0.8,.4,24.0,26,.6,33);if(detail){for(const s of sides){box(white,-0.8+s*12,.72,24.0,.15,.06,30);box(white,-0.8,.72,24.0+s*15,24,.06,.15);box(dark,-0.8,1.7,24.0+s*15.4,.25,3.4,.25);box(white,-0.8,3.5,24.0+s*15,1.8,1.1,.1);}box(white,-0.8,.72,24.0,24,.06,.15);}
  box(0xcbbfae,0,.25,.4,23.8,.5,11.6);
  for(const s of sides){
    // Low wings with green hipped roofs.
    box(brick,s*8.3,2,0,7,3.4,8.6);hipped(k,s*8.4,0,7.2,8.8,3.7,2,roof,{over:.5,eave:yellow});
    for(const v of sides){row(k,wall(s*8.4,v*4.3,v>0?0:pi,6),2,1.1,1.5,1.7,{geo:round,color:0x2b4a40,trim:yellow});box(0x2f6b58,s*8.4,3.3,v*4.34,6.4,.5,.12);}
    row(k,wall(s*11.8,0,s*pi/2,8),2,1.1,1.6,1.7,{geo:round,color:0x2b4a40,trim:yellow});
  }
  box(brick,0,2.7,0,10.4,4.9,9.2);box(0x2f6b58,0,4.6,0,10.6,.9,9.4);
  crown(5.1,6.2,1.9,3.7);
  // Drums with calligraphy panels between red posts.
  for(const [y,r,h] of [[7.7,3.7,2],[10.5,2.5,1.5]]){
    shape(eight,0xb9c9b8,0,y,0,2*r,h,2*r);
    for(let i=0;i<8;i++){const t=i*pi/4+pi/8,g=k.frame(0,0,i*pi/4);beam(red,[r*Math.cos(t),y-h/2,r*Math.sin(t)],[r*Math.cos(t),y+h/2,r*Math.sin(t)],.17);
      const w=r*.924;g(red,0,y-h/2+.12,w,r*.72,.24,.1);g(yellow,0,y+h/2-.12,w,r*.72,.24,.1);if(detail){k.shape(ball,0x2f7a55,w*Math.sin(i*pi/4),y,w*Math.cos(i*pi/4),h*.5,h*.5,.12,i*pi/4);k.shape(ball,white,(w+.05)*Math.sin(i*pi/4),y,(w+.05)*Math.cos(i*pi/4),h*.26,h*.26,.12,i*pi/4);}}
  }
  crown(8.5,4.9,1.5,2.5);crown(11.1,3.5,2.1,.35);
  shape(ball,gold,0,13.5,0,.7,.8,.7);shape(cone,gold,0,14.3,0,.3,1.1,.3);
  // Entrance: a steep red gable over three golden arches and the name board.
  facet(k,brick,[[-3.6,3.6,6.1],[3.6,3.6,6.1],[0,6.9,6.1]],[0,0,1]);
  pitched(k,0,5.2,2.6,8.8,3.1,4.2,roof,pi/2);
  for(const s of sides){for(const v of [6.55]){facet(k,red,[[s*4.7,2.75,v],[s*4.7,3.35,v],[0,7.75,v],[0,6.9,v]],[0,0,1]);}beam(red,[s*4.5,3.2,6.4],[0,7.4,6.4],.14);}
  beam(red,[0,7.4,3.6],[0,8,6.6],.16);
  for(const u of [-3.2,-1.3,1.3,3.2]){shape(drum,red,u,1.9,6.1,.42,3.4,.42);if(Math.abs(u)<2)box(0xdfe6e2,u,3.5,6.2,.6,.7,.6);}
  row(k,wall(0,4.7,0,7),3,.5,1.7,2.9,{geo:round,color:0x2a1b1c,trim:yellow});
  box(0x9fc3bf,0,3.75,6.25,3.4,.24,.2);box(0x2c2422,0,4.35,6.3,3,.86,.16);
  sign(k,wall(0,6.38,0,3),'MASJID MUHAMMAD',4.55,.3,'#e2b84e',.04);sign(k,wall(0,6.38,0,3),'CHENG HOO',4.18,.3,'#e2b84e',.04);
  shape(drum.clone().rotateX(pi/2),yellow,0,5.75,6.15,1.2,1.2,.1);shape(drum.clone().rotateX(pi/2),0x23352f,0,5.75,6.2,1,1,.1);sign(k,wall(0,6.2,0,1),'الله',5.75,.55,'#ffffff',.1);
}

// Tunjungan Plaza: malls of four periods and the towers above them.
const tpNear=paths({
  one:[74,142,83,141,84,144,106,144,107,142,187,143,189,137,187,135,184,135,186,134,170,88,168,88,168,85,165,83,144,82,144,74,161,74,164,70,158,57,84,65,83,80,67,80],
  two:[74,142,67,80,17,79,17,73,9,74,16,142],
  three:[-48,136,-37,135,-37,141,-24,141,-24,144,-5,142,16,142,9,74,-54,80],
  four:[139,17,135,14,105,11,104,14,103,11,88,10,84,65,158,57],
  deck:[12,44,8,-3,-8,-3,-8,-8,-17,-7,-17,-9,-25,-11,-27,-18,-27,-28,12,-26,21,-32,23,-39,-68,-29,-56,81,17,73,14,44],
  north:[24,-46,27,-74,65,-69,70,-78,67,-82,45,-98,12,-104,-7,-109,-26,-108,-41,-115,-60,-118,-72,-124,-94,-124,-99,-127,-91,-40,-79,-44,-66,-45,-56,-40,-53,-31,23,-40,22,-45],
  park:[-177,-64,-187,-66,-189,-63,-185,-47,-183,-47,-182,-38,-185,-36,-178,45,-173,53,-165,55,-157,56,-146,51,-142,41,-145,30,-151,26,-153,8,-153,-2,-146,-16,-138,-24,-128,-28,-112,-29,-102,-25,-102,-30,-91,-31,-99,-127,-103,-136,-109,-140,-124,-144,-129,-143,-131,-139,-125,-76,-123,-76,-125,-71,-173,-65],
  office:[-96,-73,-103,-131,-105,-134,-124,-140,-127,-139,-129,-136,-123,-79,-120,-76,-102,-69,-98,-70],
  icon:[-161,-18,-164,-44,-139,-45,-137,-52,-139,-64,-141,-66,-154,-62,-167,-61,-185,-64,-187,-61,-180,-43,-178,-21,-180,-15,-178,-6,-176,-4,-168,-4,-160,-6,-158,-9,-159,-15],
  res:[3,-78,63,-70,68,-78,63,-84,52,-91,3,-98],
  hotel:[-25,-81,-24,-97,-66,-100,-65,-114,-82,-115,-82,-104,-88,-108,-79,-84],
  flats:[-55,0,-61,-9,-65,-27,-65,-35,-76,-35,-92,-30,-92,-21,-87,-11,-83,7,-83,16,-65,16,-56,9],
  sheraton:[-103,62,-114,32,-116,31,-121,31,-122,33,-131,63,-139,64,-143,62,-146,72,-143,74,-146,84,-139,88,-92,86,-86,82,-89,72,-87,69,-90,60,-95,62],
  mandiri:[120,42,125,53,128,54,145,45,147,43,146,40,135,18,131,16,118,15,115,16,112,42]
});
// From afar a tower is plain glass in the mean colour of its storeys.
const blend=new THREE.Color();
function tower(k,path,y0,y1,o){
  const set={style:'band',floor:7,bay:6,parapet:2,...o};
  if(!k.detail){set.parapet=0;if(y1-y0>45){set.style='curtain';set.glass=blend.setHex(o.wall).lerp(new THREE.Color(o.glass),.6).getHex();}}
  mass(k,path,y0,y1,set);
}
// Vertical ribs on a blank mall wall.
function ribs(k,path,y0,y1,gap,color,only=()=>true){
  if(k.detail)walls(path,(p,q,len,x,z,yaw)=>{if(len<8||!only(yaw,x,z))return;const g=k.frame(x,z,yaw),n=Math.round(len/gap);for(let i=1;i<n;i++)g(color,(i/n-.5)*len,(y0+y1)/2,.2,.5,y1-y0,.5);});
}
const tpFar=thin(tpNear,170);
function tunjungan(k){
  const tp=k.detail?tpNear:tpFar,round=(p,r)=>k.detail?soft(p,r,3):p;
  const {box,shape,detail}=k,plain=(path,y,wall,roof=0xc9c4b4,o)=>mass(k,path,0,y,{style:'plain',wall,roof,parapet:1.4,...o}),silver=0xdedbd2;
  // The corner of 2001 is the widest: a fan of ribs, a drum and dark glass.
  plain(tp.one,30,silver,0xc4b48d);ribs(k,tp.one,6,26,5,0xc4c2ba,yaw=>Math.cos(yaw-pi/2)>.6||Math.cos(yaw)>.7);
  pitched(k,82,110,62,20,31,2.4,0xcdbc91,pi/2);pitched(k,136,128,70,18,31,2,0xbdb8a8,-.02);box(0xb99d6e,132,33,99,60,4,18);
  plain(tp.two,27,0xd2cdbf,0x96958b);box(0x4b5254,44,28.6,104,24,2.4,20);
  if(detail)for(let i=0;i<8;i++)box(0xa3a9a6,33.6+i*3,30.1,104,.4,.6,19);
  plain(tp.three,33,0xd8d2c2,0xd9ceae);pitched(k,-20,117,58,34,34,2.6,0xe2d8b8,-.02);
  plain(tp.deck,25,0xcfc8b8,0xb3ac9b);
  // Oval skylight like a white flower.
  shape(drum,0xf4f3ee,-22,26.6,61,21,2.4,31,.3);shape(cone,0xe8ecec,-22,28.6,61,20,2,30,.3);
  if(detail)for(let i=0;i<4;i++)box(0x7f8b90,-22,28.4,61,.5,1.6,29);
  plain(tp.four,31,silver,0xa9a79f);ribs(k,tp.four,5,28,4,0xc4c2ba);
  shape(drum,0xd5d2c8,96,17.5,33,23,35,23);shape(drum,0x59646a,96,35.4,33,20,1,20);
  k.shape(drum,gold,112,32.3,60,6,2,6);k.shape(drum,gold,120,32.3,61,6,2,6);k.shape(drum,gold,128,32.3,62,6,2,6);
  tower(k,round(tp.mandiri,9),31,68,{glass:0x2f6a70,wall:0x5f8f90,roof:0x808b8c,floor:4.4});box(0xcfd4d2,124,70,30,12,4,12);
  // The youngest part along Embong Malang: white bands around dark shops.
  tower(k,tp.north,0,34,{style:'band',floor:8.5,wall:0xf0eee8,glass:0x4b6068,roof:0x9aa09b,parapet:2});
  tower(k,tp.park,0,40,{style:'band',floor:5,wall:0xd5d3cb,glass:0x5d6b66,roof:0x7f9a66,parapet:1.6});
  tower(k,tp.office,40,172,{glass:0x3f7c8f,wall:0x6fa5b3,roof:0xc7c9c4,floor:6});
  tower(k,grow(tp.office,-4),172,177,{style:'plain',wall:0xc9d6d8,roof:0xaeb4b1});
  tower(k,tp.icon,40,198,{glass:0x527f95,wall:0x86aabb,roof:0xd9cfb8});mass(k,grow(tp.icon,-3.5),198,203,{style:'plain',wall:0xe0d8c6,roof:0xd9cfb8});
  tower(k,round(tp.res,6),34,198,{glass:0x2b5a60,wall:0x5f8a8e,roof:0xb7bdba,floor:6.2});mass(k,grow(tp.res,-3),198,203,{style:'plain',wall:0x9fb0b2,roof:0xc4cac7});
  tower(k,tp.hotel,34,85,{glass:0x4d6a7a,wall:0xd6d3ca,floor:4});
  // Sheraton: cream flats and the green hotel with its pointed crown.
  tower(k,tp.flats,0,110,{style:'punched',wall:0xe9e6df,glass:pane,trim:0xdad6cc,floor:4.4,roof:0xb9b5a9});box(0xd6d2c6,-74,113,-9,16,6,26);
  tower(k,tp.sheraton,0,76,{style:'grid',wall:0x4c8274,trim:0xd8d2be,glass:0x39695f,floor:7,roof:0xb7b2a4,bay:7});
  mass(k,grow(tp.sheraton,-6),76,88,{style:'band',wall:0xd8d2be,glass:0x39695f,floor:4});
  box(0x2f8f8d,-117,66,33,5,56,5);k.shape(cone,0xc9c4ae,-117,100,33,6,14,6);
  // Pool gardens and courts of the hotel at street level, the round forecourt.
  box(0x7d9b5b,-150,.5,102,44,1,44);box(0xb4553f,-86,3,104,28,6,48);for(const u of [-93,-79]){box(0x3f8a78,u,6.1,104,10,.2,24);if(detail)box(white,u,6.7,104,10,1,.12);}
  k.m.shape(drum,0x3f9ab0,-160,1.1,100,12,.3,26,0,true);
  shape(drum,0x8fa86f,-122,.4,10,38,.8,50);shape(drum,0xb9b2a2,-122,.5,10,50,.4,60);
  if(detail)for(let i=0;i<16;i++)k.tree(-122+15*Math.cos(i*.39),10+20*Math.sin(i*.39),8+i%3);
  for(let i=0;i<(detail?14:5);i++)k.tree(-168+i*(detail?6:16),122,8);
  // Names on the street corners.
  const s=(path,yaw,text,y,h,color,u=0)=>{const f=front(path,yaw);sign(k,f,text,y,h,color,1,u);};
  const f=front(tp.one,pi/2);k.frame(f.x,f.z,f.yaw)(0xf5f3ec,0,27.4,.5,f.len*.9,5.6,.9);sign(k,f,'TUNJUNGAN PLAZA',27.4,4.6,'#b8432e',1.1);
  s(tp.one,0,'TUNJUNGAN PLAZA',22,5,'#b8432e');s(tp.north,pi,'TUNJUNGAN PLAZA',25.8,5,'#5b3a63');s(tp.four,pi/2,'TUNJUNGAN PLAZA 4',22,3.6,'#7a3b2c');
  s(tp.sheraton,0,'Sheraton',73,5,'#f4f0e0');s(tp.office,-pi/2,'PAKUWON TOWER',166,5,'#ffffff');s(tp.hotel,pi,'FOUR POINTS',81,3.4,'#ffffff');
}

// Pakuwon Mall: stacked white ribbons that swing along the street, roof
// gardens, and seven towers.
const pkNear=paths({
  mall:[-173,-33,-192,105,-63,125,-61,107,-12,115,2,123,25,128,47,125,59,119,70,111,97,113,125,119,133,119,140,116,147,108,146,99,141,95,142,87,150,85,158,80,163,72,164,64,173,63,184,58,189,51,192,42,192,33,186,23,182,11,181,-14,174,-22,187,-34,191,-42,192,-51,189,-62,183,-70,179,-74,109,-111,109,-118,106,-123,98,-128,88,-126,83,-121,82,-114,84,-107,78,-111,73,-102,72,-102,34,-31,7,-37,2,-7],
  side:[-258,-44,-43,-13,-31,-99,-35,-100,-37,-108,-45,-113,-54,-111,-60,-104,-62,-104,-60,-123,-117,-134,-117,-149,-121,-154,-128,-156,-134,-153,-137,-147,-136,-141,-132,-136,-159,-139,-166,-136,-169,-113,-171,-107,-173,-108,-177,-116,-184,-120,-197,-121,-204,-117,-209,-110,-211,-101,-208,-93,-199,-84,-252,-92],
  anderson:[-101,-45,-103,-30,-57,-23,-45,-100,-62,-103,-71,-40],
  benson:[-139,-51,-136,-70,-151,-73,-154,-54,-181,-58,-184,-43,-141,-34,-141,-36,-114,-32,-111,-47],
  laviz:[-216,-51,-207,-50,-204,-69,-214,-71,-213,-73,-239,-76,-240,-74,-250,-75,-252,-56,-242,-55,-242,-52,-216,-49],
  lariz:[186,28,183,29,176,-2,179,-2,175,-19,154,-14,162,13,160,13,162,20,164,20,168,37,166,37,169,49,189,44],
  westin:[83,87,81,108,136,115,142,114,147,108,146,99,141,95],
  tanglin:[102,-89,161,-58,168,-71,109,-102],
  orchard:[82,-89,54,-37,67,-30,95,-81]
});
const pkFar=thin(pkNear,110);
function pakuwon(k){
  const pk=k.detail?pkNear:pkFar,round=(p,r)=>k.detail?soft(p,r,3):p;
  const {box,shape,detail}=k,cream=0xe7dcc0;
  const ring=detail?soft(pk.mall,5,2):pk.mall;
  mass(k,pk.mall,0,24,{style:'plain',wall:0x57727a,roof:0xd9d5c9,parapet:0});
  // Ribbons get thinner to the top, glass between them.
  for(const [y,h,o] of [[1.6,1.6,.7],[7.6,2.4,1.5],[14,2.6,1],[20.4,2.4,1.8],[24.4,1.8,.6]].filter((_,i)=>detail||i%2))mass(k,grow(ring,o),y-h/2,y+h/2,{style:'plain',wall:0xf4f3ee,roof:0xe4e1d8,parapet:0});
  if(detail)walls(pk.mall,(p,q,len,x,z,yaw)=>{const g=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/6));for(let i=0;i<n;i++)g(0x89a3a9,((i+.5)/n-.5)*len,12,.1,.35,22,.3);});
  tower(k,pk.side,0,21,{style:'band',wall:cream,glass:0x5d6d6c,floor:5.2,roof:0xcfc6ab,parapet:1.4});
  // White and cream roofs over the halls, dark curved glass at the corners.
  for(const [u,v,w,d,h,c,t] of [[-10,60,74,64,5,0xf1ece0,.12],[-90,55,62,62,5,0xf3ece2,.13],[-150,52,58,50,4,0xe9d7a8,.13],[-62,5,62,14,4,0xe9d7a8,.13],[-128,-8,60,13,4,0xf6f4ec,.13],[62,30,52,44,5,0xf3ece2,.5],[10,14,44,36,5,0xf6f4ee,.12]]){const g=k.frame(u,v,t);g(c,0,24.7+h/2,0,w,h,d);if(detail)for(let i=1;i<4;i++)g(0xcfc8b6,(i/4-.5)*w,24.8+h,0,.4,.3,d);}
  for(const [u,v,r] of [[110,-108,20],[132,112,30],[80,-100,14]]){shape(drum,0x8fb0ba,u,27,v,r*1.5,5,r*1.5);shape(drum,0xf4f3ee,u,29.8,v,r*1.56,.8,r*1.56);}
  for(const [u,v,w,d] of [[128,-52,14,28],[118,60,16,26],[-160,-60,14,24]]){k.m.shape(drum,0x3fa0c0,u,25.6,v,w,.5,d,.5,true);shape(drum,0xc9b48c,u,25.2,v,w+6,.5,d+6,.5);for(let i=0;i<(detail?8:2);i++){const a=i/(detail?8:2)*2*pi;shape(bush,0x4f8a3f,u+(w/2+4)*Math.cos(a),27,v+(d/2+4)*Math.sin(a),4,4,4);}}
  // Blue glass: the hotel with its rounded nose and the tall slab beside it.
  const blue={glass:0x2f6e9c,wall:0x4684b0,roof:0xd3d6d4,floor:6.6};
  tower(k,round(pk.westin,6),24,133,{...blue,style:'curtain',trim:0x7fb0cc,bay:7});
  box(0xdfe5e8,115,64,100,46,7,25);box(0x356b8c,115,64,100,46.4,4,25.4);
  tower(k,pk.lariz,24,185,{...blue,glass:0x2b5f94});for(const u of [174,170])box(0xd84a5a,u,104,u>172?-10:42,1,162,1);
  for(const [id,h] of [['tanglin',185],['orchard',185]])tower(k,pk[id],24,h,{wall:0x9db8c8,glass:0x4a7494,roof:0xcfd2cd});
  for(const [id,h] of [['anderson',193],['benson',193],['laviz',185]])tower(k,pk[id],id==='laviz'?0:21,h,{wall:0xe6e1d4,glass:0x5b7382,roof:0xcfcabd});
  for(const [id,y] of [['lariz',185],['anderson',193],['benson',193],['laviz',185],['tanglin',185],['orchard',185]])mass(k,grow(pk[id],-2.6),y,y+5,{style:'plain',wall:0xd9dcda,roof:0xb9bdb9});
  const s=(path,yaw,text,y,h,color)=>sign(k,front(path,yaw),text,y,h,color,1.2);
  s(pk.westin,.13,'WESTIN',127,5,'#ffffff');s(pk.westin,pi/2,'WESTIN',127,4.6,'#ffffff');
  s(pk.mall,.15,'PAKUWON MALL',11,4.4,'#8d2a2a');s(pk.mall,pi/2+.6,'PAKUWON MALL',17.2,3.6,'#8d2a2a');s(pk.mall,pi+.5,'PAKUWON MALL',17.2,4,'#8d2a2a');
}

export const rows=[
  {group,id:'monkasel',name:'Monumen Kapal Selam',alias:['Monkasel','KRI Pasopati 410'],kind:'culture',h:18,pad:4,draw:submarine,view:{zoom:78,bearing:30,pitch:17}},
  {group,id:'tunjungan',name:'Tunjungan Plaza',alias:['TP Surabaya','Pakuwon Tower','Sheraton Surabaya'],kind:'mall',h:205,pad:4,draw:tunjungan,view:{zoom:430,bearing:48,pitch:30}},
  {group,id:'suraBaya',name:'Patung Sura dan Baya',alias:['Patung Suro dan Boyo','Kebun Binatang Surabaya'],kind:'landmark',h:15,pad:3,draw:suraBaya,view:{zoom:30,bearing:120,pitch:14}},
  {group,id:'balaiSby',name:'Balai Kota Surabaya',kind:'culture',h:25,pad:4,draw:cityHall,view:{zoom:108,bearing:4,pitch:20}},
  {group,id:'kotaLama',name:'Kota Lama Surabaya',alias:['Gedung Internatio','Gedung Cerutu','Kota Lama zona Eropa'],kind:'culture',h:36,parts:['cerutu','arca'],pad:4,draw:oldTown,view:{zoom:215,bearing:106,pitch:31}},
  {group,id:'jembatanMerahSby',name:'Jembatan Merah',alias:['De Roode Brug'],kind:'landmark',h:13,pad:3,draw:redBridge,view:{zoom:50,bearing:20,pitch:24}},
  {group,id:'hosSby',name:'House of Sampoerna',alias:['Museum Sampoerna'],kind:'culture',h:15,pad:3,draw:sampoerna,view:{zoom:84,bearing:-14,pitch:24}},
  {group,id:'chengHoo',name:'Masjid Cheng Hoo',alias:['Masjid Muhammad Cheng Hoo','Masjid Cheng Ho Surabaya'],kind:'culture',h:15,parts:['chengHooYard'],pad:2,draw:chengHoo,view:{zoom:32,bearing:88,pitch:17}},
  {group,id:'pakuwonMall',name:'Pakuwon Mall',alias:['Pakuwon Mall Surabaya','Supermal Pakuwon Indah','The Westin Surabaya'],kind:'mall',h:200,parts:['pakuwonSbyBarat','lavizSby'],pad:4,draw:pakuwon,view:{zoom:420,bearing:85,pitch:28}}
];
