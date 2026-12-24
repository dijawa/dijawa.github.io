import * as THREE from 'three';
import { sign } from '../bsd-landmarks.js';
import { grow, mass, rect, vec, walls } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../kawasan/bogor.js';

// Local frames from OpenStreetMap ways, checked against satellite imagery. The
// front of each building faces +z. Dimensions in metres. Heights and details
// above the plans are estimates from photographs unless a comment says so.
export const plans={
  lawangSewu:[395692,88733,-1.6302,88.6,66.3,36,[[-6.8,23.7,-6.6,31.3,15.6,31.3,15.8,23.9,41.2,-3.1,25.6,-20.5,6.4,-.7,-30.5,-34.9,-47.3,-16.9]]],
  tuguMuda:[395564.81,88778.64,0,38,38,15,[[25.4,-6.4,24.0,0.9,19.8,7.0,13.7,11.2,6.4,12.6,-0.9,11.2,-7.0,7.0,-11.2,0.9,-12.6,-6.4,-11.2,-13.7,-7.0,-19.8,-0.9,-24.0,6.4,-25.4,13.7,-24.0,19.8,-19.8,24.0,-13.7]]],
  blenduk:[397573.6,86991,0.0228,31.1,38.8,27,[[-11.4,-4.8,-15.2,-4.8,-15.1,4.1,-11.3,4.1,-3.7,10.3,-3.7,11.8,-8.8,11.9,-8.7,16.2,-3.6,16.2,-3.6,21.2,5,21.1,5,16.1,11,16,10.9,11.2,4.9,11.2,4.9,10.2,11.5,2.5,11.6,1.4,15.9,1.3,15.7,-5.4,11.4,-5.3,11.1,-6.4,3.6,-12.5,3.5,-17.6,-4,-17.5,-3.9,-12.4,-5.3,-12.1]]],
  tawang:[397612.83,86586.27,0.696,178.2,33.4,23,[[-89.1,-16.7,-88.9,5.8,-60.8,5.8,-60.8,10.4,4.7,10.4,4.8,16.7,23.1,16.7,23.1,10.1,89.1,10.1,88.9,-16.7]]],
  samPooKong:[394357.93,90086.70,0.9716,53.6,74.9,25,[[-55.1,-45.9,-16.9,-45.9,-10,-20,-1.5,0,-20,9,-20.5,29,-42.5,29,-42.5,10,-55.1,-6]]],
  majt:[399599.36,88719.43,1.1404,79,186,63,[[-30.5,-98,27,-98,30,-46,45,-46,45,41,37,67,17,79,15,88,-7,88,-6,79,-27,67,-34,41,-30.5,28]]],
  tanjungEmas:[397191.45,84654.37,2.3053,104.6,43.4,12,[[-12.1,-20.7,-12.7,-21.6,-21.8,-21.7,-21.7,-20.7,-49.6,-20.3,-52.3,-4.4,-51.8,15.9,-42.1,16.1,-42.5,21.7,-33,21.7,-32.8,16.2,33.1,16.6,33,21.7,42,21.4,42.1,15.8,51.2,16,52.3,-20.5]]],
  srgTerminal:[391751.31,86801,2.4397,323,112,21,[[-161,-1,-94,-1,-70,4,-59.5,4,-59.5,-46.5,59.5,-46.5,59.5,4,75,4,99,-1,162,-1,162,49.5,98,49.5,66,40,59,40,59,50,20,50,20,62,-22,62,-22,50,-51,50,-59,40,-80,40,-96,49.5,-161,49.5]]],
  candiBorobudur:[372820.3,157714.6,1.5708,127,127.3,36,[[-60.9,-3.5,-63.9,-2,-63.9,2.3,-60.9,3.8,-60.9,24.8,-57.9,25.6,-58,41.7,-50.4,42,-49.9,47.2,-44.2,47.5,-43.7,59,-27.3,59,-26.5,61.8,-4,61.5,-3.2,64.4,1,64.4,1.9,61.5,22.9,61.5,23.8,58.8,39.2,58.7,40,55.7,52.5,55.4,52.5,42.6,56.3,41.8,56.2,26.3,60,25.5,59.9,3.3,63.1,1.7,63,-2.6,59.9,-3.9,59.8,-23.8,57.1,-24.6,57,-41.7,53.9,-42.5,53.6,-54,41.7,-54,40.8,-56.3,23.6,-56.2,22.7,-59.3,2.5,-59.2,1.8,-62.8,-3.1,-62.8,-4,-59.2,-25.3,-59.3,-26.2,-57,-42.4,-56.7,-43.2,-53.9,-54.7,-53.7,-54.9,-43,-57.7,-42.2,-57.7,-25.3,-60.7,-24.4]]],
  mendut:[375719.22,157365.95,-2.1491,23,30.6,20.5,[[-11.5,6.4,-6.5,6.4,-6.5,11.4,-1.6,11.5,-1.6,15.2,3.1,15.3,3.1,11.8,6.2,11.8,6.2,7.6,11.5,7.6,11.5,-15.1,-11.5,-15.3]]],
  pawon:[374562.61,157513.31,-1.9172,11.7,17.1,13.5,[[5.8,8.6,5.8,-8.5,-5.8,-8.6,-5.8,8.5]]],
  arjunaDieng:[339957.54,113201.54,-1.6174,9.2,8.8,9.5,[[-21.4,-7.4,-21.4,1.4,-30.6,1.4,-30.6,-7.4]]]
};
// Other buildings of a complex, in the frame of its main plan.
const part=(id,base,...ring)=>plans[id]=[...plans[base].slice(0,6),[ring]];
part('lawangB','lawangSewu',-21.8,-40.1,-17,-35.7,35.7,-93.3,18.6,-109.2,-38.6,-46.7,-26.3,-35.2);
part('lawangC','lawangSewu',43.6,-47.7,25.3,-66.2,15.5,-56.3,33.8,-37.8);
part('lawangD','lawangSewu',46.8,-64.4,44.4,-81.8,34.1,-80.4,36.5,-63);
part('lawangE','lawangSewu',-42.9,-49.5,-59.7,-29.3,-52.5,-23.2,-35.7,-43.5);
part('lawangF','lawangSewu',.1,27.7,9.7,27.1,9.2,18.9,6.8,16.9,8.9,14.3,8.4,2.3,5.2,.5,1.5,.8,-1.2,2.8,-.5,15.3,1.8,17.2,-.3,19.7);
part('spkSide','samPooKong',23.1,-60.3,2.9,-49.1,12,-32.7,32.2,-43.9);
part('spkMid','samPooKong',8.6,-28.5,16.8,-18,2.6,-10.8,-5.4,-22.2);
part('spkGate','samPooKong',52.7,27.2,26.1,39.8,27.4,42.7,23.9,44.3,21.9,44,25.2,50.7,26,48.8,29.6,47.1,31.7,51.6,26.2,53.1,29.2,59.4,30.2,57.5,33.7,55.9,34.3,57,60.9,44.3,56.5,35.1,63.4,32.9,60.6,27.1,60.2,26.3,54.1,30.2);
part('spkHall','samPooKong',71.9,-9.8,83.8,8.8,95,1.7,83.2,-16.9);
part('spkSouth','samPooKong',-53.7,31.5,-48.1,48.5,-45.6,47.7,-44.5,51.3,-36.5,48.7,-37.6,45.1,-35.4,44.4,-36.7,40.7,-35,40.2,-38,31.3,-39.6,31.8,-41,27.4,-43.2,28.2,-44.4,24.7,-52.6,27.3,-51.4,30.8);
part('majtS','majt',-33.2,-88.5,-59.3,-88.1,-57.3,8.6,-31.2,8.3);
part('majtN','majt',46.1,-87.9,45.9,11.1,70.6,11.3,70.8,-87.7);
part('majtTower','majt',-62.4,122.6,-64.9,125.8,-65.8,129.8,-64.8,133.7,-62.3,136.9,-58.6,138.6,-54.6,138.6,-51,136.9,-48.5,133.7,-47.6,129.8,-48.5,125.8,-51,122.5,-54.7,120.7,-58.8,120.7);
part('tawangPeron','tawang',-55.3,-46.8,-55.3,-15.2,82.8,-15.2,82.8,-46.8);
part('srgBridges','srgTerminal',-69,-77,-69,-53.5,51,-53.5,51,-77);
part('srgMoat','srgTerminal',-56,51,-56,61.5,56,61.5,56,51);
part('dieng2','arjunaDieng',-29.2,5.3,-29.2,10.6,-23.8,10.6,-23.8,5.3);
part('dieng3','arjunaDieng',-2.4,-3.6,-2.4,3.2,27.8,3.2,27.8,-3.6);
part('dieng4','arjunaDieng',8.6,6.6,8.6,10.4,13,10.4,13,6.6);
part('dieng5','arjunaDieng',9.2,-12.6,9.2,-9,13.7,-9,13.7,-12.6);
Object.assign(footprints,plans);

const group='Semarang dan Kedu',pi=Math.PI,white=0xf4f1e8,glass=0x33505f,dark=0x2a3034,steel=0x6a757d,stone=0x8d877b,
  tile=0xa04a33,rust=0x7d3f2d,red=0xc4262e,andesite=0x6b675f,pale=0x89857b,deep=0x4b4843,black=0x1f1e1d;
const post=new THREE.CylinderGeometry(.5,.5,1,12),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),cone=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8),
  spike=new THREE.ConeGeometry(.5,1,4,1,true).rotateY(pi/4),leaf=new THREE.IcosahedronGeometry(.5,1),half=new THREE.SphereGeometry(.5,28,10,0,2*pi,0,pi/2),disc=new THREE.CylinderGeometry(.5,.5,1,20).rotateX(pi/2);
const stub=new THREE.CylinderGeometry(.5,.5,1,6);
const lathe=(points,n)=>new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),n);
const bulb=lathe([[.46,0],[.5,.22],[.47,.45],[.36,.68],[.17,.88],[0,1]],14);
const bell=lathe([[.5,0],[.5,.09],[.42,.13],[.42,.34],[.33,.49],[.16,.56],[.15,.67],[.08,.7],[.05,1]],8),bellFar=new THREE.CylinderGeometry(.1,.5,1,5,1,true).translate(0,.5,0);

// The kit moved to a point and turned, so a part can be drawn around its own origin.
// From far away it leaves out what is small or thin.
const fine=(...size)=>{const [a,b,c]=size.map(Math.abs).sort((p,q)=>p-q);return b<.45||c<1.9||a+b<1;};
function turned(k,x,z,yaw=0,y=0){
  const m=k.m,c=Math.cos(yaw),s=Math.sin(yaw),X=(a,b)=>x+a*c+b*s,Z=(a,b)=>z-a*s+b*c;
  const far=!k.detail&&!k.small,shape=(geo,color,a,h,b,w,t,d,r=0,...rest)=>far&&geo.attributes.position.count<200&&fine(w,t,d)||m.shape(far&&(geo===post||geo===octagon)?stub:geo,color,X(a,b),h+y,Z(a,b),w,t,d,r+yaw,...rest);
  const frame=(a,b,r=0,lit)=>{const f=m.frame(X(a,b),Z(a,b),r+yaw,lit);return (color,u,h,o,...size)=>far&&fine(...size)||f(color,u,h+y,o,...size);};
  const own={get next(){return m.next;},indices:m.indices,c:m.c,shape,frame,vertex:(a,h,b,...rest)=>m.vertex(X(a,b),h+y,Z(a,b),...rest),
    group:{add(o){const {x:a,z:b}=o.position;o.position.set(X(a,b),o.position.y+y,Z(a,b));o.rotation.y+=yaw;m.group.add(o);}}};
  return {m:own,detail:k.detail,small:k.small,frame,box:frame(0,0),shape:(geo,color,a,h,b,w,t,d,r)=>shape(geo,color,a,h,b,w,t,d,r),
    beam:(color,a,b,r)=>far&&r<.5||k.beam(color,[X(a[0],a[2]),a[1]+y,Z(a[0],a[2])],[X(b[0],b[2]),b[1]+y,Z(b[0],b[2])],r)};
}
const around=(k,n,draw)=>{for(let i=0;i<n;i++)draw(turned(k,0,0,i*2*pi/n),i);};
const ngon=(x,z,r,n=8,from=pi/n)=>vec(Array.from({length:n},(_,i)=>[x+r*Math.cos(from+i*2*pi/n),z+r*Math.sin(from+i*2*pi/n)]));
const plain=(k,path,a,b,color,roof=color)=>mass(k,path,a,b,{style:'plain',wall:color,roof,parapet:0});
// Hipped house of one or two floors.
function house(k,x,z,w,d,h,yaw,roof=tile,rise=Math.min(w,d)*.32,paint=white){
  k=turned(k,x,z,yaw);
  k.box(paint,0,h/2,0,w,h,d);
  hipped(k,0,0,w,d,h,rise,roof,{over:1});
  for(let i=0;i<4;i++){
    const f=i%2?wall((i-2)*w/2,0,(i-2)*pi/2,d):wall(0,(1-i)*d/2,i*pi/2,w);
    for(let y=1;y<h-2;y+=4)row(k,f,Math.max(1,Math.round(f.len/(k.detail?4:9))),y,1.4,2.2,{color:glass});
  }
}

// Lawang Sewu. Long wings of two galleries: arches below, columns above, then a
// verandah roof, a row of attic windows and the main roof with its vents.
function wing(k,x,z,len,wide,yaw,{roof=tile,vents=5,big=false,ends=[1,1]}={}){
  k=turned(k,x,z,yaw);
  const {box}=k,b=wide/2,n=Math.round(len/(k.detail?4.4:22));
  box(white,0,2.9,0,len,5.8,wide);
  box(0xa8834f,0,.5,0,len+.16,1,wide+.16);
  box(white,0,8.4,0,len-5,5.4,wide-5.4);
  box(white,0,6.15,0,len+.3,.8,wide+.3);
  hipped(k,0,0,len,wide,10.6,2.7,roof,{over:1,cut:.36,eave:0x51483f});
  box(white,0,13.9,0,len-7.6,2.2,wide-7.6);
  hipped(k,0,0,len-7.6,wide-7.6,15,4.9,roof,{over:.9,eave:0xd8d2c4});
  const sides=[[0,1,len,b],[pi,1,len,b],[pi/2,ends[0],wide,len/2],[-pi/2,ends[1],wide,len/2]];
  for(const [r,on,l,out] of sides){
    if(!on)continue;
    const t=turned(k,0,0,r),m=l===len?n:k.detail?5:2,g=l/m;
    row(t,wall(0,out,0,l),m,.6,g*.72,4.4,{color:0x3b3634,trim:0xffffff,geo:round,depth:.12});
    row(t,wall(0,out-2.7,0,l-5),m,6.7,1.5,3,{color:0x3a3430,trim:0xffffff});
    row(t,wall(0,out-3.8,0,l-8),m*2-1,13.6,1.1,.95,{color:dark});
    for(let i=0;i<=m;i++)t.box(white,(i/m-.5)*(l-.8),8.4,out-.4,.65,4.4,.65);
    if(k.detail)for(let i=1;i<m;i+=2)for(const e of [-.9,.9])t.box(0xcfc8b8,(i/m-.5)*l+e,13.5,out-3.2,.36,2.8,1.1);
  }
  for(let i=0;i<vents;i++){
    const u=(i-(vents-1)/2)*(len-wide)/(vents-1||1),s=big&&(i===0||i===vents-1)?1.8:1;
    k.shape(octagon,0x6b5546,u,19.7+s*.4,0,1.7*s,1.5*s,1.7*s);
    k.shape(cone,rust,u,20.8+s*.95,0,3*s,.9*s,3*s);
  }
}
function lawang(k){
  const trim=0x8c8272,red1=0xb5503a;
  wing(k,-18.3,-6.8,55,24.2,-.75,{ends:[0,1]});
  wing(k,20,1.8,37.6,22.8,.788,{ends:[1,0],vents:3});
  wing(k,-1.5,-70.4,84,22.4,.788,{roof:0x86503a,vents:6,big:true});
  house(k,29.6,-52,25,13,8.5,-.79);
  house(k,40.5,-72.4,10,17,5,.14);
  house(k,-47.7,-36.4,25,8.4,5.5,.88);
  const t=turned(k,4.5,0),{box}=t,w=14;
  // Porch, gabled front and the great arch between the towers.
  box(white,0,3,26.6,18,6,8.8);
  row(t,wall(0,31,0,17),5,.4,2.4,4.6,{color:0x3b3634,trim:0xffffff,geo:round});
  box(trim,0,6.1,26.6,18.4,.3,9.2);
  if(k.detail)for(let i=0;i<=20;i++)box(white,(i-10)*.88,6.7,30.9,.26,1,.26);
  box(white,0,7.3,30.9,18,.24,.4);
  box(white,0,9.6,20,w,8,14);
  pitched(t,0,19.4,14.6,w+.8,13.6,5.8,red1,pi/2);
  facet(t,white,[[-w/2,13.5,27.1],[w/2,13.5,27.1],[1.2,19.4,27.1],[-1.2,19.4,27.1]],[0,0,1]);
  for(const s of [-1,1])t.beam(trim,[s*w/2,13.5,27.2],[s*1.1,19.4,27.2],.32);
  t.shape(round,trim,0,7.2,27.05,9.6,8.4,.2);t.shape(round,white,0,7.2,27.2,8.6,7.7,.2);
  row(t,wall(0,27.3,0,8),3,7.2,1.9,3.6,{color:glass,trim,geo:round,step:2.4});
  box(trim,0,20,27.1,2.2,1.4,.8);t.shape(bulb,black,0,20.6,27.1,1.7,2.4,1.7);
  // Lantern hall with its pointed roof, then the stair tower to the court.
  plain(t,ngon(0,14,5.6),12,20.2,white);
  around(turned(t,0,14),8,q=>row(q,wall(0,5.2,0,3.6),2,16.9,.8,2.2,{color:dark}));
  t.shape(octagon,trim,0,20.3,14,12.2,.5,12.2);t.shape(cone,red1,0,23.4,14,12.4,5.8,12.4);t.shape(spike,trim,0,27,14,.3,1.6,.3);
  const bay=vec([[-6,11],[6,11],[6,2],[3,-2.2],[-3,-2.2],[-6,2]]);
  plain(t,bay,0,18.6,white,0xb9c4c6);plain(t,grow(bay,.35),18.3,18.8,trim,0xb9c4c6);
  walls(bay,(a,b,l,x,z,yaw)=>{
    const g=t.frame(x,z,yaw);
    if(k.detail)for(let i=0;i<=4;i++)g(white,(i/4-.5)*(l-.4),19.3,-.1,.7,1,.5);
    if(z<9&&l<9.5)row(t,wall(x,z,yaw,l),1,6,Math.min(3,l*.5),9,{color:glass,trim,geo:round});
  });
  // Twin towers: square shafts, a ring of openings, a tall red dome.
  for(const s of [-1,1]){
    const q=turned(t,s*9.6,23.2),b=q.box;
    b(white,0,7.6,0,7.4,15.2,7.4);b(trim,0,6.1,0,7.7,.35,7.7);b(trim,0,12.3,0,7.8,.5,7.8);b(trim,0,15.3,0,8.1,.6,8.1);
    b(white,0,18.6,0,6.2,6.2,6.2);b(trim,0,21.7,0,6.8,.6,6.8);b(trim,0,22.5,0,6,1.1,6);
    q.shape(octagon,white,0,25.8,0,5.2,5.6,5.2);q.shape(octagon,trim,0,23.2,0,6,.4,6);q.shape(octagon,trim,0,28.5,0,5.7,.45,5.7);
    q.shape(bulb,red1,0,28.7,0,5.5,5,5.5);q.shape(post,trim,0,34.4,0,.22,1.7,.22);q.shape(leaf,trim,0,34,0,.6,.6,.6);
    around(q,4,e=>{
      row(e,wall(0,3.7,0,6),k.detail?2:1,7.6,k.detail?1.1:2.2,2.8,{color:dark,trim:k.detail?trim:undefined,geo:round,step:1.7});
      if(k.detail)row(e,wall(0,3.7,0,6),6,12.8,.6,1.7,{color:0xcfc8b8,geo:round,step:1.05,out:0});
      row(e,wall(0,3.1,0,5),k.detail?3:1,18.4,k.detail?.7:2.6,2.3,{color:dark,step:1.15});
      row(e,wall(0,3.1,0,5),1,1.4,2.2,3.8,{color:dark,trim,geo:round,out:.7});
    });
    around(q,8,e=>e.box(dark,0,26,2.4,.5,2.8,.12));
  }
  box(steel,-3.4,14,30.6,.12,15,.12);box(red,-2.3,20.6,30.6,2,.7,.05);box(0xffffff,-2.3,19.9,30.6,2,.7,.05);
}

// Tugu Muda, a candle of stone in a round pond. The heritage office gives 14 m;
// photographs agree with that rather than with the often quoted 53 m.
function tugu(k){
  k={...k,small:true};
  const {box,shape}=k,rock=0x4a4640,body=0x8a7a60,n=new THREE.CylinderGeometry(.5,.5,1,40),five=new THREE.CylinderGeometry(.42,.5,1,5).rotateY(pi/5);
  shape(n,0xd2c6b1,6.4,.1,-6.4,37,.2,37);
  shape(n,0x5b5a55,3,.45,-3,25.4,.9,25.4);
  k.m.shape(n,0x2f6f63,3,.98,-3,24.3,.1,24.3,0,true);
  shape(n,0x6d6a62,0,.7,0,15.8,1.4,15.8);shape(n,0xaaa496,0,1.45,0,15,.12,15);
  shape(lathe([[.5,0],[.48,.1],[.33,.4],[.25,.75],[.23,1]],20),rock,0,1.5,0,6.6,2.4,6.6);
  around(k,5,(q,i)=>{q.box(rock,0,2.1,2.5,1.7,1.3,1);q.box(0x6b655b,0,2.2,3.02,1.2,.8,.1);q.beam(rock,[0,2.6,2.6],[0,4,1.1],.35);});
  shape(post,rock,0,4.1,0,3.7,.45,3.7);shape(post,0x5a564f,0,4.55,0,3,.55,3);
  shape(five,rock,0,5.9,0,2.5,2.2,2.5);
  shape(five,body,0,10,0,2.2,6.2,2.2);
  if(k.detail)around(k,5,q=>{for(let i=0;i<5;i++)q.box(i%2?0x776a55:0x9a8a6f,0,7.6+i*1.2,.86-i*.03,.7,.75,.12);q.box(0xb79b52,0,5.9,1.02,.8,.8,.12);});
  shape(five,rock,0,13.2,0,2.3,.5,2.3);shape(five,rock,0,13.6,0,1.8,.4,1.8);
  shape(bulb,0x3a3632,0,13.7,0,1.2,1.4,1.2);
}

// Gereja Blenduk: an octagon under a copper dome, two clock towers and a portico.
function blenduk(k){
  const {box,shape}=k,copper=0x9d4a42,shade=0xdcd8cd,c=turned(k,.1,-1.1),oct=ngon(.1,-1.1,12.3);
  plain(k,oct,0,10.4,white);plain(k,grow(oct,.35),9.4,9.8,shade,white);plain(k,grow(oct,.5),10.4,10.9,white);plain(k,grow(oct,.12),0,1,0xb9b5aa);
  for(const a of [1,3,5,7])row(c,wall(Math.sin(a*pi/4)*11.36,Math.cos(a*pi/4)*11.36,a*pi/4,8),1,2.6,3.2,5.6,{color:glass,trim:shade,geo:round});
  c.shape(post,white,0,11.7,0,19.4,2.2,19.4);
  around(c,8,q=>q.box(glass,0,11.8,9.62,1.7,.9,.3));
  c.shape(new THREE.CylinderGeometry(.5,.5,1,32),shade,0,12.8,0,19.8,.35,19.8);
  c.shape(half,copper,0,12.9,0,18.8,17.6,18.8);
  if(k.detail)around(c,16,q=>{for(let i=0;i<5;i++){const p=t=>[0,12.9+8.85*Math.sin(t),9.45*Math.cos(t)];q.beam(0x843a35,p(i*.29),p(i*.29+.29),.07);}});
  c.shape(octagon,shade,0,21.6,0,4,.6,4);c.shape(octagon,white,0,23.1,0,2.7,2.8,2.7);
  around(c,8,q=>q.box(0x6d6660,0,23.2,1.3,.55,1.8,.1));
  c.shape(cone,copper,0,25.2,0,4.4,1.5,4.4);c.shape(post,dark,0,26.3,0,.12,1.2,.12);
  // Short arms on three sides, the portico on the fourth.
  for(const [x,z,w,yaw] of [[-13,-.4,8.6,-pi/2],[13.3,-2,6.6,pi/2],[-.2,-14.7,7.2,pi]]){
    const q=turned(k,x,z,yaw);
    q.box(white,0,3.6,0,w,7.2,4.6);pitched(q,0,-.4,4.4,w-.6,7.2,1.9,copper,pi/2);
    facet(q,white,[[-w/2,7.2,2.31],[w/2,7.2,2.31],[0,9.6,2.31]],[0,0,1]);
    for(const s of [-1,1])q.beam(shade,[s*w/2,7.2,2.35],[0,9.6,2.35],.2);
    q.box(shade,0,7.1,0,w+.4,.35,5);row(q,wall(0,2.3,0,w),1,1,1.9,4.2,{color:0x4a4d4a,trim:shade,geo:round});
  }
  box(white,.7,4.3,12.6,8.6,8.6,7);
  row(k,wall(.7,16.1,0,7.6),3,.3,1.8,4.6,{color:0x51463c,trim:shade,geo:round});
  for(const [x,z] of [[-6.2,14],[8,13.6]]){
    const q=turned(k,x,z),b=q.box;
    for(const [y,h,w] of [[0,9,5],[9,3.4,4.5],[12.4,4,3.7]]){b(white,0,y+h/2,0,w,h,w);b(shade,0,y+h-.2,0,w+.55,.4,w+.55);}
    b(0xb9b5aa,0,.5,0,5.2,1,5.2);
    q.shape(post,white,0,17.7,0,2.9,2.8,2.9);q.shape(post,shade,0,16.5,0,3.3,.3,3.3);q.shape(cone,copper,0,19.7,0,4,1.3,4);q.shape(leaf,copper,0,20.4,0,.5,.7,.5);
    around(q,4,e=>{
      row(e,wall(0,2.5,0,4),1,2.1,1.5,3.4,{color:0x4a4d4a,trim:shade,geo:round});
      e.beam(shade,[-1.4,6.3,2.6],[0,7.4,2.6],.16);e.beam(shade,[1.4,6.3,2.6],[0,7.4,2.6],.16);
      e.shape(disc,shade,0,10.6,2.3,1.9,1.9,.16);
      e.shape(disc,0x4a4d4a,0,14.4,1.9,2,2,.14);e.shape(disc,0xffffff,0,14.4,1.98,1.7,1.7,.14);
      e.box(black,0,14.75,2.08,.12,.7,.05);e.box(black,.22,14.4,2.08,.5,.12,.05);
      row(e,wall(0,1.4,0,2),1,17,.7,1.7,{color:dark,trim:shade,geo:round,out:0});
    });
  }
  for(let i=0;i<4;i++)for(const z of i%3?[20.4]:[20.4,17.2]){
    const x=.7+(i-1.5)*2.5;
    shape(post,white,x,3.9,z,.95,7,.95);box(white,x,.45,z,1.3,.5,1.3);box(white,x,7.2,z,1.3,.4,1.3);
  }
  box(0xbdb8ac,.7,.12,18.6,9,.24,5);
  box(white,.7,8,18.7,9.2,1.2,4.9);box(shade,.7,8.7,18.7,9.7,.25,5.3);
  pitched(k,.7,16,10.2,9.8,8.8,2.1,copper,pi/2);
  facet(k,white,[[-4.1,8.8,21.22],[5.5,8.8,21.22],[.7,10.8,21.22]],[0,0,1]);
  shape(disc,0x4a4d4a,.7,9.6,21.25,.9,.9,.12);
  sign(k,wall(.7,21.2,0,8),'G.P.I.B. IMMANUEL',8,.72,'#3b3b3b',.06);
}

// Semarang Tawang: a tall hipped hall with a white lantern between low wings.
function tawang(k){
  const {box}=k,cream=0xf0e3c4,brick=0x7b4a3b,grey=0x565c60,roof=0xa04d33,old=0x743829;
  for(const [a,b] of [[-89,3.5],[24.5,89]]){
    const x=(a+b)/2,w=b-a,n=Math.round(w/(k.detail?4.8:14));
    box(white,x,2.4,0,w,4.8,16.6);box(grey,x,.6,0,w+.12,1.2,16.8);
    pitched(k,x,0,w+.6,18.8,4.8,4.2,roof);
    for(const z of [-5,5])for(let i=0,m=Math.round(w/22);i<m;i++){
      const u=a+(i+.5)*w/m,q=y=>9.55-Math.abs(y)*.447;
      facet(k,0xe3e6e2,[[u-6,q(z-1.5),z-1.5],[u+6,q(z-1.5),z-1.5],[u+6,q(z+1.5),z+1.5],[u-6,q(z+1.5),z+1.5]]);
    }
    for(const s of [-1,1]){
      const f=wall(x,s*8.3,s>0?0:pi,w);
      row(k,f,n,1.1,1.7,2.8,{color:glass,trim:brick,geo:round});
      if(k.detail)k.frame(f.x,f.z,f.yaw)(0x7d8a3a,0,4,.1,w,.3,.16);
    }
  }
  // Glazed awning along the front.
  for(const [x,w] of [[-28.5,65],[56,64]]){
    box(0xdfe5e6,x,4.5,10,w,.16,3.6);
    if(k.detail)for(let i=0;i<=w/6;i++)box(steel,x-w/2+i*6+1,2.2,11.5,.2,4.4,.2);
  }
  // Central hall.
  const t=turned(k,14,0),b=t.box;
  b(cream,0,7,0,21,14,20.6);b(grey,0,.6,0,21.2,1.2,20.8);b(brick,0,12.6,0,21.16,.5,20.76);
  hipped(t,0,0,21,20.6,14.1,4.4,roof,{over:1.5,cut:.66,eave:0xe9e3d2});
  around(t,4,q=>{
    row(q,wall(0,10.4,0,18),3,8.2,1.9,3.6,{color:0x5b7c78,trim:0xb9a86a,geo:round,step:6});
    if(k.detail)for(let i=0;i<17;i++){q.box(0xe9e3d2,(i-8)*1.32,13.7,11.1,.32,.5,1.6);q.box(0x39423f,(i-8)*1.2,12.6,10.6,.7,.42,.12);}
  });
  const lamp=ngon(0,0,4.4);
  plain(t,lamp,17.6,20.4,cream);
  around(t,8,q=>q.box(0x5a4a3c,0,19.2,4.1,2.4,1.2,.12));
  t.shape(octagon,0xffffff,0,20.5,0,9.6,.3,9.6);t.shape(half,0xe8ebea,0,20.6,0,9,3.4,9);t.shape(spike,steel,0,22.8,0,.4,1.4,.4);
  // Arcaded porch with a balustrade.
  b(cream,0,5.8,13.6,18.4,1.6,6.2);b(0xc9c1ad,0,.15,13.6,18.4,.3,6.2);b(white,0,2.6,10.5,18,5,.3);
  for(let i=0;i<5;i++){
    const u=(i-2)*4.25;
    b(cream,u,2.6,16.2,1.1,5.2,1);b(brick,u,.4,16.2,1.3,.8,1.2);b(brick,u,3.4,16.2,1.24,.35,1.14);
    if(i<4)for(const [p,q] of [[-1,-.55],[1,.55]])t.beam(brick,[u+2.12+p*1.5,3.6,16.6],[u+2.12+q*1.5,4.7,16.6],.16);
    if(i<4)t.beam(brick,[u+1.3,4.7,16.6],[u+2.95,4.7,16.6],.16);
    if(i<4)row(t,wall(u+2.12,10.7,0,4),1,.3,1.8,3.8,{color:0x6d4630,trim:brick,geo:round});
  }
  for(const s of [-1,1])b(cream,s*8.6,2.6,11.6,1,5.2,1);
  b(0xe9e3d2,0,7.6,16.4,18.4,.24,.4);for(let i=0;i<(k.detail?31:9);i++)b(0xe9e3d2,(i/(k.detail?30:8)-.5)*18,7.1,16.4,.22,.9,.22);
  for(const u of [-8.9,0,8.9])b(0x3c3f41,u,7.6,16.3,1.7,2,.7);
  sign(t,wall(0,16.75,0,18),'Semarang Tawang Bank Jateng',5.95,1.05,'#27429b',.08);
  // Platforms, two tracks between them and the long roofs over both.
  box(0x9b9d9a,14,.35,-13,134,.7,7);box(0x9b9d9a,14,.35,-32.4,134,.7,8);box(0xe4b63c,14,.72,-16.2,134,.05,.24);box(0xe4b63c,14,.72,-28.7,134,.05,.24);
  box(0x7d766c,14,.08,-22.5,134,.16,11.4);
  for(const v of [-19.6,-25.3])for(const s of [-.53,.53])box(steel,14,.25,v+s,134,.18,.12);
  for(const [v,d,y,color] of [[-14.6,11.4,6.6,old],[-26,11.4,6.6,old],[-34.4,5.6,6.4,old],[-43.6,7.6,6.4,0xb4bbbd]])pitched(k,v<-40?-8:14,v,v<-40?86:136,d,y,1.3,color);
  box(0xeef0ee,14,8.15,-20.3,110,.2,.9);
  box(0x9b9d9a,-8,.35,-43.6,86,.7,4.2);
  for(let i=0;i<=(k.detail?14:7);i++)for(const v of [-15,-30,-35.6,-43.6]){
    const x=v<-40?-49+i*82/(k.detail?14:7):-51+i*130/(k.detail?14:7);
    box(steel,x,3.3,v,.26,6.6,.26);if(k.detail)for(const s of [-1,1])k.beam(steel,[x,5.2,v],[x,6.6,v+s*1.5],.07);
  }
}

// Chinese roof: a sagging slope from eaves (w,d) to (w1,d1) with raised corners,
// a red eaves board and pale hips that end in horns.
function sweep(k,w,d,w1,d1,y,rise,lift=1.2){
  const n=k.detail?8:4,rows=k.detail?3:1,maroon=0x6b2430,trim=0xc6c0b2;
  const at=(r,t,s)=>{
    const e=s*s*(3-2*s)*.35+s*.65,long=r%2?d:w,deep=r%2?w:d,l1=r%2?d1:w1,p1=r%2?w1:d1,u=t*(long+(l1-long)*e)/2,v=(deep+(p1-deep)*e)/2,a=r*pi/2;
    const up=lift*Math.abs(t)**5*(1-s)**2,out=1+.05*Math.abs(t)**5*(1-s);
    return [(u*Math.cos(a)+v*Math.sin(a))*out,y+rise*s**1.35+up,(v*Math.cos(a)-u*Math.sin(a))*out];
  };
  for(let r=0;r<4;r++){
    const a=r*pi/2,o=[Math.sin(a),0,Math.cos(a)],low=p=>[p[0],p[1]-.55,p[2]];
    for(let i=0;i<n;i++){
      const t=2*i/n-1,g=t+2/n;
      for(let j=0;j<rows;j++)facet(k,maroon,[at(r,t,j/rows),at(r,g,j/rows),at(r,g,(j+1)/rows),at(r,t,(j+1)/rows)]);
      const p=at(r,t,0),q=at(r,g,0);
      facet(k,red,[p,q,low(q),low(p)],o);
      if(k.detail)facet(k,0x9c2027,[low(p),low(q),[q[0]*.72,q[1]-.3,q[2]*.72],[p[0]*.72,p[1]-.3,p[2]*.72]],[0,-1,0]);
    }
    for(let j=0;j<rows;j++)k.beam(trim,at(r,1,j/rows).map((v,i)=>v+(i===1?.12:0)),at(r,1,(j+1)/rows).map((v,i)=>v+(i===1?.12:0)),.2);
    const tip=at(r,1,0);k.beam(trim,tip,[tip[0]*1.05,tip[1]+lift*.9,tip[2]*1.05],.16);
  }
  if(d1<.2||w1<.2)k.box(trim,0,y+rise+.25,0,Math.max(w1,.4),.7,Math.max(d1,.4));
  for(const s of d1<.2?[-1,1]:[])k.beam(trim,[s*w1/2,y+rise+.3,0],[s*(w1/2+.5),y+rise+1.7,0],.2);
}
// Hall on a white terrace: red columns, a closed core and roofs that shrink upwards.
function hall(k,x,z,yaw,w,d,tiers,{base=1.2,tall=5}={}){
  k=turned(k,x,z,yaw);
  const {box}=k;
  box(0xe6e2d6,0,base/2,0,w,base,d);
  box(0x8d2026,0,base+tall/2,0,w*.62,tall+1,d*.62);
  row(k,wall(0,d*.31,0,w*.62),3,base+.2,w*.13,tall*.75,{color:black,trim:0xb99a4a});
  const m=k.detail?Math.round(w/4.4):3;
  for(let i=0;i<=m;i++)for(const s of [-1,1]){
    k.shape(post,red,(i/m-.5)*(w-2),base+tall/2,s*(d/2-1),.6,tall,.6);
    if(i&&i<m)k.shape(post,red,s*(w/2-1),base+tall/2,(i/m-.5)*(d-2),.6,tall,.6);
    if(k.detail&&i<m)for(const h of [.35,.95])box(0xffffff,((i+.5)/m-.5)*(w-.6),base+h,s*(d/2-.2),(w-.6)/m-.3,.16,.16);
  }
  let y=base+tall;
  for(const [a,b,c,e,rise,neck,lift] of tiers){
    sweep(k,a,b,c,e,y,rise,lift);y+=rise;
    if(neck){box(0x9c2329,0,y+neck/2-.3,0,c-.8,neck+.6,e-.8);if(k.detail)box(0xd9b25a,0,y+neck-.5,0,c-.6,.22,e-.6);y+=neck;}
  }
}
// Gate with a round-headed passage, seen the same from the street and the court.
function gate(k,x,z,yaw,w,side,d,h){
  k=turned(k,x,z,yaw);
  const {box}=k,wallRed=0xb92a30;
  box(wallRed,0,h/2-.4,0,w,h-.8,d);
  for(const s of [-1,1]){box(wallRed,s*(w/2+side/2),h*.3,0,side,h*.6,d*.7);const q=turned(k,s*(w/2+side/2-.4),0);sweep(q,side+2.6,d*.7+2.4,side*.5,.1,h*.6,2,1.1);}
  for(const r of [0,pi]){
    const q=turned(k,0,0,r),f=wall(0,d/2,0,w);
    row(q,f,1,.1,w*.52,h*.72,{color:0x2f1a18,trim:0x3f6157,geo:round});
    if(k.detail){for(let i=0;i<7;i++)q.box(0xd9b25a,(i-3)*w*.13,h-.7,d/2+.1,w*.07,.7,.16);for(const s of [-1,1])q.shape(leaf,red,s*w*.42,h-1.6,d/2+.9,.9,1,.9);}
  }
  sweep(k,w+5,d+4,w*.68,d*.5,h,2.1,2);sweep(k,w*.7,d*.52,w*.66,.1,h+2.1,1.8,.4);
}
function samPoo(k){
  k=turned(k,-36,-28);
  const {box,shape}=k,pave=0xcfcabd,bronze=0x4f463c;
  mass(k,vec([[-19,-17.8],[19,-17.8],[25.8,8],[34,28],[15.8,36.5],[-6.4,36.5],[-18.8,22]]),0,1.1,{style:'plain',wall:0xe9e6dc,roof:pave,parapet:0});
  shape(new THREE.CylinderGeometry(.5,.5,1,32),0xd8b596,4.4,.3,46.4,20.4,.6,20.4);
  // Great hall, three roofs high.
  hall(k,0,0,0,37,34.4,[[39,36.6,27,24,3.4,1.8,1.5],[31,28,18,15,3.4,1.9,1.5],[22.5,19.5,9,.1,6.6,0,1.6]],{base:2,tall:5.4});
  if(k.detail)for(let i=0;i<9;i++){box(0xffffff,(i-4)*4.2,1.7,18,.35,1.2,.35);box(0xffffff,(i-4)*4.2,2.1,18,4,.16,.16);}
  steps(k,wall(0,17.2,0,8),9,5,2,0,.5);
  hall(k,53.5,-18.5,.506,22,18,[[23.4,19.2,14,10,3,1.6,1.3],[17,13,10,.1,4.4,0,1.2]]);
  hall(k,41.7,8.3,.506,12,9.4,[[13,10.6,8,5.6,2,1.1,1],[10,7.6,5.6,.1,2.8,0,1]],{tall:3.8});
  hall(k,119.4,24,-1.006,20,11.6,[[22,13.2,12,.1,4,0,1.1]],{tall:4});
  gate(k,78.8,70.8,.4447,18,6,13,10);
  gate(k,-8.4,66,-1.253,11,3.8,9,7.6);
  // Zheng He in bronze on a dark plinth, facing the great court.
  const t=turned(k,4.9,51.5,pi);
  shape(post,0x2f2f31,4.9,1.6,51.5,4.6,2.2,4.6);t.box(0x2f2f31,0,3.7,0,2.8,2.4,2.8);
  t.shape(lathe([[.5,0],[.42,.3],[.36,.6],[.44,.8],[.3,.93],[.16,1]],10),bronze,0,4.9,0,3.2,6,2.4);
  for(const s of [-1,1])t.beam(bronze,[s*1.3,9.9,0],[s*.7,7.8,1.2],.36);
  t.shape(leaf,bronze,0,11.6,0,1.3,1.6,1.4);t.box(bronze,0,12.4,-.1,1.3,.8,1.1);
  for(let i=0;i<8;i++)shape(leaf,i%2?0x55772f:0x6b8a35,44+i*5,2.4,30-i*3.3,2.7,3.8,2.7);
}

// Great Mosque of Central Java: a tiled pyramid with a dome and four minarets,
// six folded giant umbrellas, the arcade Al Qanathir and the 99 m tower.
function majt(k){
  k=turned(k,0,-72);
  const {box,shape}=k,roof=0xa04f3c,pearl=0xf0f1ec,teal=0x3f8d86,purple=0x7a6a9c,gold=0xc79a3c,brown=0x8a5a41,cream=0xe9e1cc;
  // The deck stays open over the drive that crosses below it.
  const deck=(y,path)=>mass(k,vec(path),y,2.6,{style:'plain',wall:0xb9b3a4,roof:0xaeb0ab,parapet:0});
  deck(0,[[-30.5,26],[44.5,26],[44.5,95],[-30.5,95]]);deck(2.1,[[-30.5,95],[44.5,95],[44.5,104.5],[-31.8,104.5],[-30.5,100]]);
  deck(0,[[-31.8,104.5],[44.5,104.5],[44.5,112],[37,132],[25,144],[14,147],[-4,147],[-15,144],[-27,132],[-33.5,112]]);
  if(k.detail)for(let i=0;i<8;i++)box(0x6d7274,7,2.66,30+i*10,74,.08,.5);
  steps(k,wall(4.5,147,0,20),18,8,2.6,0,1.4);
  box(cream,0,5.4,0,45,10.8,45);box(0xb9b3a4,0,1.4,0,50,2.8,50);
  around(k,4,q=>{row(q,wall(0,22.5,0,44),k.detail?11:5,2.9,2.7,5.2,{color:0x4a443c,trim:0xffffff,geo:round});for(let i=0;i<=(k.detail?11:4);i++)q.box(cream,(i/(k.detail?11:4)-.5)*47,6,23.7,.7,6.6,.7);});
  hipped(k,0,0,50,50,9.2,9.6,roof,{over:.6,cut:.53});
  steps(k,wall(0,24.8,0,20),16,6,2.6,2.8,.5);
  // Terrace of the dome.
  box(pearl,0,19.4,0,25,2.4,25);
  around(k,4,q=>{for(let i=0;i<(k.detail?17:6);i++)q.shape(spike,pearl,(i/(k.detail?16:5)-.5)*24.4,20.6,12.4,1.3,1.4,.6);});
  shape(octagon,brown,0,21.4,0,18.4,2,18.4);shape(octagon,0x5d4a3c,0,23.2,0,15.6,1.8,15.6);
  shape(lathe([[.44,0],[.49,.18],[.5,.36],[.46,.58],[.34,.8],[.16,.95],[0,1]],k.detail?26:12),pearl,0,24,0,15.4,13,15.4);
  shape(spike,gold,0,38,0,.5,2.6,.5);
  // Minarets of 62 m.
  for(const x of [-10,10])for(const z of [-10,10]){
    const q=turned(k,x,z);
    q.box(brown,0,24.6,0,3.4,8.4,3.4);q.shape(octagon,brown,0,30.6,0,3,4,3);
    for(const [y,h,w,c] of !k.detail?[[28.4,9.5,3.4,pearl],[36.4,.9,4.4,pearl],[37.3,2.6,2.8,brown]]:[[28.4,.8,4.2,pearl],[32.6,1.2,4.6,pearl],[33.8,2.6,3.4,pearl],[36.4,.9,4.4,pearl],[37.3,2,2.8,brown],[39.3,.6,3.4,pearl]])q.shape(octagon,c,0,y+h/2,0,w,h,w);
    q.shape(new THREE.CylinderGeometry(.42,.5,1,10),pearl,0,47.6,0,2.4,16,2.4);
    if(k.detail)for(const y of [43,47,51])q.shape(post,0xc9cfcc,0,y,0,2.5,.25,2.5);
    q.shape(post,pearl,0,55.7,0,2.7,.5,2.7);q.shape(cone,0xd8dcda,0,58.6,0,1.9,5.6,1.9);q.shape(spike,gold,0,61.6,0,.3,1.2,.3);
  }
  // Library and convention hall along the court.
  for(const [x,z,w] of [[-45.2,32,26],[58.4,33.7,24.6]]){
    const q=turned(k,x,z,-pi/2);
    q.box(cream,0,4.8,0,94,9.6,w-5);q.box(0xb9b3a4,0,.6,0,97,1.2,w);
    hipped(q,0,0,96,w-.4,9.2,8.6,roof,{over:.4});
    for(const r of [0,pi])row(turned(q,0,0,r),wall(0,(w-5)/2,0,92),k.detail?22:6,1.4,2.3,5.4,{color:glass,trim:0xffffff,geo:round});
    if(k.detail)for(const s of [-1,1])for(let i=0;i<=22;i++)q.box(cream,(i/22-.5)*94,5.2,s*(w/2-.9),.6,8,.6);
  }
  // Umbrellas, folded as they usually are.
  const fold=lathe(k.detail?[[.12,0],[.3,.06],[.5,.16],[.47,.55],[.36,.82],[.2,.97],[0,1]]:[[.12,0],[.5,.16],[.36,.82],[0,1]],8).rotateY(pi/8);
  for(const u of [-11.8,12.4])for(const v of [40.3,65,88.8]){
    const q=turned(k,u,v);
    q.box(0xa9aba6,0,3.5,0,4.6,1.8,4.6);q.shape(octagon,pearl,0,5.4,0,1.9,2.6,1.9);q.shape(octagon,gold,0,6.9,0,2.6,.5,2.6);q.box(0x3d6e66,0,7.6,0,1.6,1.2,1.6);
    q.shape(fold,pearl,0,8,0,4.3,14,4.3);if(k.detail)q.shape(half,black,0,21.6,0,1.1,1.1,1.1);
    if(k.detail)for(const [y,r] of [[10.7,2.2],[14,2.1],[17,1.92],[19.4,1.55]])q.shape(octagon,teal,0,y,0,r*2,.22,r*2);
    if(k.detail)around(q,8,(e,i)=>{for(const y of [11.6,12.5])for(const s of [-1,1])e.beam(teal,[s*.75,y,2],[0,y+.6,2],.08);e.beam(i%2?0x9aa5a2:teal,[0,10.2,2],[0,15.7,1.88],.05);});
  }
  // Al Qanathir: horseshoe arches on purple columns, in a U towards the street.
  const bay=5.1,arch=vec([[-bay/2,5.2],[-bay/2,-.4],[-1.15,-.4],[-1.05,.3],...Array.from({length:9},(_,i)=>{const a=(200-i*27.5)*pi/180;return [1.75*Math.cos(a),1.35+1.75*Math.sin(a)];}),[1.05,.3],[1.15,-.4],[bay/2,-.4],[bay/2,5.2]]);
  const panel=new THREE.ExtrudeGeometry(new THREE.Shape(arch),{depth:.8,bevelEnabled:false}).translate(0,0,-.4),R=32.5,spots=[];
  for(let i=0;i<20;i++){const a=(i-9.5)*pi/20;spots.push([5.2+Math.sin(a)*R,111+Math.cos(a)*R,a]);}
  for(const s of [-1,1])for(let i=0;i<2;i++)spots.push([5.2+s*R,111-(i+.5)*bay,s*pi/2]);
  for(const [x,z,a] of spots){
    const q=turned(k,x,z,a);
    if(k.detail)q.shape(panel,cream,0,7.8,0,1.005,1,1);
    q.box(purple,0,13.05,0,bay+.16,.35,1.2);if(k.detail){q.box(0xb9bbb8,0,12,0,bay+.1,1.3,1);q.box(purple,0,11.2,0,bay+.12,.22,1.1);}
    if(k.detail)for(let i=0;i<4;i++)q.box(0x8a8d90,(i-1.5)*1.25,12,.52,.75,.7,.06);
    if(!k.detail){q.box(purple,-bay/2,7.6,0,.9,10,.9);continue;}
    q.shape(post,purple,-bay/2,4.6,0,.7,4,.7);q.shape(cone,gold,-bay/2,6.9,0,1.5,-1.3,1.5);q.box(cream,-bay/2,2.9,0,1.2,.6,1.2);
  }
  shape(octagon,0x5a5a55,5,3.1,118,9.6,1,9.6);shape(octagon,0x47645f,5,3.65,118,8.2,.12,8.2);shape(octagon,0x5a5a55,5,4.2,118,3.6,1.2,3.6);
  // Menara Al Husna.
  const q=turned(k,-56.7,201.7),grey=0xa9a8a2;
  q.shape(octagon,0xb9b3a4,0,.6,0,18,1.2,18);q.box(0x9a5b40,0,4,0,12.6,6,12.6);q.box(cream,0,7.3,0,13.6,.7,13.6);q.box(cream,0,9.6,0,10.4,4,10.4);q.box(0x9a5b40,0,12,0,11,.8,11);
  around(q,4,e=>{row(e,wall(0,6.3,0,12),3,1.4,2.2,4.4,{color:dark,trim:cream,geo:round});row(e,wall(0,5.2,0,9),2,8,1.6,2.8,{color:dark,trim:cream,geo:round});});
  plain(q,ngon(0,0,4.3),12,77,grey);
  around(q,4,e=>{for(let i=0;i<9;i+=k.detail?1:2){e.box(0x5b5c5a,0,18+i*6.7,4,.8,1.8,.12);if(k.detail)e.box(0x8b8a85,0,14.6+i*6.7,4,2.6,.25,.16);}});
  q.shape(new THREE.CylinderGeometry(.5,.3,1,16),grey,0,79,0,16,4.4,16);q.shape(octagon,0xc9c8c1,0,81.6,0,17,.9,17);
  q.shape(octagon,glass,0,83.6,0,14.6,3.2,14.6);around(q,8,e=>e.box(grey,0,83.6,6.9,.7,3.2,.4));
  q.shape(octagon,0x5b5c5a,0,85.7,0,20,.9,20);q.shape(cone,0x6f706d,0,88.2,0,16,4.2,16);q.shape(octagon,grey,0,90.4,0,3.6,1.8,3.6);q.shape(cone,grey,0,95.2,0,1.8,7.8,1.8);
}

// Passenger terminal of Tanjung Emas, a converted warehouse. Only its roof is
// documented here (satellite), the fronts are plain estimates.
function tanjung(k,p){
  const {box}=k,olive=0x8e8d78,wallC=0xe6e3d8,wood=0x4a3930;
  const f=(u0,u1,v0,v1,y0,y1,c)=>facet(k,c,[[u0,y0,v0],[u1,y0,v0],[u1,y1,v1],[u0,y1,v1]]);
  plain(k,vec([[-51.5,-20],[51.5,-20],[51,8],[-51,8]]),0,6.5,wallC,olive);
  // Two slopes with the open step that runs along the whole roof.
  f(-52,52,8.6,-8,6.8,10.4,olive);f(-52,52,-21,-7.4,6.8,9.6,olive);
  for(const s of [-1,1])facet(k,wallC,[[s*51.5,6.4,8],[s*51.5,10.2,-8],[s*51.5,9.4,-8],[s*51.5,6.4,-20.3]],[s,0,0]);
  facet(k,dark,[[-52,9.6,-7.4],[52,9.6,-7.4],[52,10.4,-8],[-52,10.4,-8]],[0,0,-1]);
  f(26,52,-2,-8,9.16,10.46,0xbfc6c4);f(-4,26,1,-8,8.5,10.46,0xc7cfcd);f(2,28,-20.6,-7.8,6.96,9.62,0xc7cfcd);f(27,52.2,-21.3,-17.6,6.85,7.6,0x7a3433);
  // White entrance range on the land side.
  box(wallC,0,3.2,11.6,102,6.4,8);box(0xf5f5f1,3,6.9,12.6,57,1,8.6);box(0xf5f5f1,-39,5.4,18.8,24,.6,3.4);
  for(let i=0;i<(k.detail?13:7);i++)box(wood,(i/(k.detail?12:6)-.5)*54+3,3.2,16,1,6.4,.6);
  row(k,wall(3,15.6,0,54),k.detail?12:6,.4,3.4,5.2,{color:glass});row(k,wall(-37,15.6,0,26),5,1,3,3.4,{color:glass});row(k,wall(40,15.6,0,20),4,1,3,3.4,{color:glass});
  for(const s of [-1,1])for(let i=0;i<3;i++)box(steel,s>0?33+i*4.4:-33-i*4.4,2.6,19.8,.25,5.2,.25);
  box(0xf5f5f1,37.4,5.3,18.6,11,.4,5.6);
  row(k,wall(0,-20,pi,100),k.detail?16:7,.8,3.4,4,{color:glass,trim:0xffffff});
  sign(k,wall(3,16.9,0,50),'TERMINAL PENUMPANG TANJUNG EMAS',6.95,.95,'#1c4f8c',.08);
}

// Ahmad Yani: white frames around green glass, standing in ponds.
function airport(k){
  const {box}=k,pure=0xf6f8f7,aqua=0x3f7f7a,sage=0x9dbfae,grey=0xc3c1b7,lawn=0x6f9a4a;
  const water=(x,z,w,d)=>k.m.shape(new THREE.BoxGeometry(),0x2f6b66,x,.24,z,w,.12,d,0,true);
  for(const s of [-1,1])water(s*78,24,38,42);
  water(0,56,112,10);
  // Main block: apron range, three roofs running to the land side, gardens between.
  box(aqua,0,5.6,.5,115,11.2,92);box(grey,0,11.4,.5,117,.6,94);
  for(const [x,w,h] of [[-20.5,28,1],[29,23,1]]){box(lawn,x,11.8,28,w,.3,33);box(lawn,x,11.8,-8,w-6,.3,14);}
  box(pure,0,14.6,-32,118,6,24);box(pure,0,19,-33,120,2.2,28);
  for(const [x,l,z] of [[-39,42,-1],[2.5,62,8],[46,42,-1]]){box(aqua,x,13.6,z,17,4.4,l-2);box(pure,x,16.4,z,19,1.2,l);}
  box(pure,3,15.6,2,84,.9,7);
  // Apron front: a deep frame with two ribbons of glass and patterned screens.
  for(const [x,w,y,h] of [[0,76,3.4,16],[-48.5,21,3.4,12.4],[48.5,21,3.4,12.4]]){
    const z=-45.6;
    box(aqua,x,y+h/2,z,w-2,h,.6);
    for(const s of [-1,1])box(pure,x+s*(w/2-.9),y+h/2,z-.8,1.8,h,2.6);
    box(pure,x,y+h,z-.8,w,1.8,2.6);box(pure,x,y,z-.8,w,.9,2.6);box(sage,x,y+h*.42,z-.5,w-3,2,.5);
    for(let i=1;i<w/(k.detail?3:9);i++)box(0xdfe7e4,x-w/2+i*(k.detail?3:9),y+h/2,z-.45,.18,h,.2);
  }
  if(k.detail)for(const x of [-48.5,48.5,3])for(let i=0;i<9;i++)for(let j=0;j<4;j++)if((i*3+j*5)%7>2)box(pure,x+(i-4)*1.5,8+j*1.5,-47.8,1.25,1.25,.3);
  // Boarding bridges.
  for(const [a,b] of [[-44,-21],[1,-25],[46,-20]].map(([a,s])=>[[a,-61.5],[a+s,-73.5]])){
    box(pure,a[0],4.6,-54.5,5,3.4,15);box(pure,a[0],4.7,a[1],7,4,6);box(steel,a[0],1.4,a[1],3,2.8,3);
    k.beam(0xdfe3e2,[a[0],4.8,a[1]],[b[0],4.4,b[1]],1.7);k.shape(post,pure,b[0],4.3,b[1],5,3.6,5);box(steel,b[0]*.8+a[0]*.2,1.3,b[1]*.8+a[1]*.2,1,2.6,1);
  }
  // Pavilions with folded white roofs and tall translucent screens.
  for(const s of [-1,1]){
    const q=turned(k,s*130,24.5),b=q.box,e=s*31;
    b(aqua,0,5,0,58,10,45);b(pure,0,1.2,0,59,1.4,46);
    if(k.detail)for(let i=0;i<=14;i++)for(const z of [-22.7,22.7])b(0xdfe7e4,(i/14-.5)*58,5.6,z,.2,8.6,.2);
    b(pure,0,10.6,0,62,1.6,48);
    const c=[s*-6,14,2];
    for(const [m,n,o] of [[[-31,-24],[31,-24]],[[31,-24],[31,24]],[[31,24],[-31,24]],[[-31,24],[-31,-24]]])facet(q,0xf1f4f3,[[m[0],11.45,m[1]],[n[0],11.45,n[1]],c]);
    b(0xe9efef,s*-29.6,9.6,8,1.2,15,33);b(0xffffff,s*-29.6,17.2,8,1.5,.5,33.4);
    // Curved glass walk to the main block, over the pond, with a joglo beside it.
    for(let i=0;i<6;i++){
      const p=t=>[s*(97-t*37),6+3*(1-t)**2,30-24*Math.sin(t*pi/2)],[x,y,z]=p(i/6),[u,h,v]=p((i+1)/6),yaw=Math.atan2(z-v,u-x),f=k.frame((x+u)/2,(z+v)/2,yaw),l=Math.hypot(u-x,v-z)+.8;
      f(0x6fa39c,0,(y+h)/2-1.6,0,l,3.2,8);f(pure,0,(y+h)/2+.4,0,l,.9,9);f(pure,0,(y+h)/2-3.7,0,l,1,9);f(steel,0,.9,0,.8,2.4,.8);
    }
    box(0x8d877b,s*71,.5,30.5,11,.7,11);
    for(const x of [-1,1])for(const z of [-1,1])box(0x6a4630,s*71+x*3.6,2.4,30.5+z*3.6,.4,3.4,.4);
    hipped(k,s*71,30.5,10,10,4,1.6,0xa8452f,{over:.6,cut:.5});hipped(k,s*71,30.5,5,5,5.6,2.6,0xa8452f,{over:.3});
  }
  // Land front and its two bridges to the kerb.
  box(pure,0,11,47.6,118,3,2);
  row(k,wall(0,47.2,0,112),k.detail?28:9,.8,k.detail?3.4:10,8,{color:0x4a857f});
  for(const x of [15.5,-17]){box(0x6fa39c,x,3.4,55.6,9,4.4,12);box(pure,x,6,55.6,11,.6,13);}
  sign(k,wall(0,48.6,0,60),'AHMAD YANI',11,2.2,'#1f5fa8',.08);
}

// Borobudur. Every terrace follows its mapped outline: [x1,z1,x2,z2,x3] are the
// steps of one corner, then the floor height. Counts of niches and stupas are the
// real ones; the hidden hill is left out.
const terraces=[[61,24.6,57.4,41.8,54,1.7],[59.4,23.8,55.8,40.8,52.4,4],[49.2,12.9,45.4,29,42.3,7,26],[45,9,41.5,26.5,38.8,10.8,26],[41.2,5.5,38,22,35.2,14.2,22],[37.5,3.4,34.4,18,31.3,17.4,18],[30.8,14.6,29,21,27.3,20.2,16]];
const mandala=([a,b,c,d,e])=>vec([0,1,2,3].flatMap(i=>[[a,-b],[a,b],[c,b],[c,d],[e,d],[e,e],[d,e],[d,c],[b,c]].map(([x,z])=>i%2?i===1?[-z,x]:[z,-x]:i?[-x,-z]:[x,z])));
function borobudur(k){
  const d=k.detail,tone=i=>i%2?0x5f5b53:0x57534b,top0=0x6a665d,edgy=0x7a766b;
  let floor=0;
  terraces.forEach((q,i)=>{
    const path=mandala(q),y=q[5],n=q[6];
    plain(k,path,Math.max(0,floor-.5),y,tone(i),top0);
    if(d)plain(k,grow(path,.35),y-.55,y-.1,edgy,top0);
    if(d)plain(k,grow(path,.4),floor-.1,floor+.7,edgy,top0);
    floor=y;
    if(!n)return;
    // Balustrade with Buddha niches, open where the stairs pass.
    walls(path,(p,r,len,x,z,yaw)=>{
      const mid=Math.hypot(x,z)>10&&Math.min(Math.abs(x),Math.abs(z))<.5&&len>5,f=k.frame(x,z,yaw),t=turned(k,x,z,yaw);
      const spans=mid?[[-len/2,-1.7],[1.7,len/2]]:[[-len/2,len/2]];
      for(const [a,b] of spans){
        const w=b-a,u=(a+b)/2;
        if(d){f(tone(i+1),u,y+.75,-.55,w,1.5,.9);f(edgy,u,y+1.55,-.5,w+.1,.22,1.2);}
        else for(const [v,h,v1,o] of [[0,0,0,[0,0,1]],[0,1.6,-1,[0,1,0]]])facet(t,tone(i+1),[[a,y+h,v],[b,y+h,v],[b,y+(o[1]?h:1.6-h),v1],[a,y+(o[1]?h:1.6-h),v1]],o);
        const m=Math.round(len>30?n*.4/2:w/(d?3.7:14))||(w>2?1:0),g=w/m;
        for(let j=0;j<m;j++){
          const c=a+(j+.5)*g;
          if(!d){t.shape(spike,0x55514a,c,y+2.5,-.55,1.7,2,1.4);continue;}
          f(tone(i),c,y+2.45,-.6,1.75,1.8,1.15);
          facet(t,black,[[c-.5,y+1.8,.02],[c+.5,y+1.8,.02],[c+.5,y+3.1,.02],[c-.5,y+3.1,.02]],[0,0,1]);facet(t,0x8f8a7f,[[c-.3,y+1.8,.1],[c+.3,y+1.8,.1],[c,y+2.8,.1]],[0,0,1]);
          facet(t,edgy,[[c-1,y+3.36,.2],[c+1,y+3.36,.2],[c+1,y+3.36,-1.3],[c-1,y+3.36,-1.3]]);t.shape(spike,0x57534c,c,y+4.1,-.6,1.2,1.3,1);
          if(j<m-1)t.shape(spike,0x57534c,c+g/2,y+2,-.5,.8,.8,.7);
        }
      }
    });
  });
  // Stairs on the four axes, with an arch at every gallery.
  around(k,4,q=>{
    let from=0,edge=0;
    terraces.forEach(([a,,,,,y],i)=>{
      const run=i<2?3.4:2.9,m=d?Math.round((y-from)/.32):0;
      if(!d){
        const l=from,h=y+.05,o=a+run;facet(q,0x8a867b,[[-1.4,l,o],[1.4,l,o],[1.4,h,a],[-1.4,h,a]],[0,1,1]);
        for(const e of [-1.4,1.4])facet(q,0x8a867b,[[e,l,o],[e,l,a],[e,h,a]],[e,0,0]);
      }
      for(let j=0;j<m;j++){const h=(y-from)*(1-j/m);q.box(0x8a867b,0,from+h/2,a+run*(j+.5)/m,2.7,h,run/m+.02);}
      for(const s of [-1,1])q.beam(edgy,[s*1.55,from+.5,a+run],[s*1.55,y+.6,a+.2],.28);
      if(i>1&&!d)q.box(0x4d4943,0,y+2.6,a-.6,4,5,1.6);
      if(i>1&&d){
        for(const s of [-1,1])q.box(0x4d4943,s*1.55,y+1.9,a-.6,.8,3.8,1.5);
        q.box(0x4d4943,0,y+4.2,a-.6,4.2,1,1.7);q.box(edgy,0,y+4.8,a-.6,4.6,.25,1.9);q.shape(spike,0x55514a,0,y+5.7,a-.6,2.4,1.7,1.5);
        q.box(black,0,y+1.9,a-1.2,2.3,3.6,.2);
      }
      from=y;
    });
  });
  // Round terraces with 32, 24 and 16 latticed stupas.
  const top=[[25.8,21.6,23.4,32],[19.8,23.1,17.4,24],[13.4,24.6,11.5,16]];
  for(const [r,y,ring,n] of top){
    k.shape(new THREE.CylinderGeometry(.5,.5,1,d?48:18),0x625e55,0,y-.9,0,2*r,1.8,2*r);
    if(d)k.shape(new THREE.CylinderGeometry(.5,.5,1,48),edgy,0,y-.3,0,2*r+.5,.3,2*r+.5);
    around(k,n,q=>{
      q.shape(d?bell:bellFar,0x4d4943,0,y,ring,3.6,3.7,3.6);
      if(d)for(let j=0;j<8;j++){
        const e=turned(q,0,ring,j*pi/4);
        for(const [h,o,c] of [[.95,1.54,0],[1.5,1.44,pi/8]]){const u=turned(e,0,0,c);facet(u,black,[[-.24,y+h,o],[0,y+h-.3,o+.02],[.24,y+h,o],[0,y+h+.3,o-.06]],[0,0,1]);}
      }
    });
  }
  // Main stupa.
  k.shape(lathe([[.5,0],[.5,.06],[.46,.08],[.46,.13],[.42,.16],[.4,.2],[.415,.42],[.4,.6],[.35,.76],[.24,.9],[.12,.97],[0,1]],d?36:18),0x55514a,0,24.6,0,17.6,7,17.6);
  k.box(edgy,0,31.9,0,3,1.3,3);k.box(0x4d4943,0,32.7,0,3.5,.35,3.5);
  k.shape(new THREE.CylinderGeometry(.3,.5,1,8),0x55514a,0,34.1,0,2.4,2.6,2.4);
}

// Stone stair in front of a wall that looks to +z.
const stair=(k,x,z,w,n,y,run=.32)=>{for(let i=0;i<n;i++)k.box(i%2?pale:0x7a756b,x,y*(i+.5)/n,z+(n-i)*run/2,w,y/n+.02,(n-i)*run);};
// Square temple body on [width, depth, height, colour] courses, returns its top.
function courses(k,y,list,x=0,z=0){
  for(const [w,d,h,color=andesite] of list){k.box(color,x,y+h/2,z,w,h,d);y+=h;}
  return y;
}
const stupa=(k,x,y,z,w,h)=>k.shape(k.detail?bell:bellFar,0x57534c,x,y,z,w,h,w);

// Candi Mendut: a broad terrace, a tall carved body and a roof without its crown.
function mendut(k){
  const cz=-4.4,b=(w,d,h,c)=>[w,d,h,c],t=turned(k,0,cz);
  const base=(g,a,e,c)=>plain(k,grow(vec([[-11.2,6],[-6.3,6],[-6.3,10.8],[6,10.8],[6,7.2],[11.2,7.2],[11.2,-14.8],[-11.2,-14.8]]),g),a,e,c,pale);
  base(.3,0,.7,andesite);base(0,.7,1.1,pale);base(-.7,1.1,4.3,andesite);base(-.3,4.3,4.7,pale);base(0,4.7,5.3,andesite);
  if(k.detail)walls(vec([[-10.5,5.3],[-7,5.3],[-7,10.1],[5.3,10.1],[5.3,6.5],[10.5,6.5],[10.5,-14.1],[-10.5,-14.1]]),(p,q,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=Math.round(len/2);for(let i=0;i<n;i++){f(pale,((i+.5)/n-.5)*len,2.7,.03,1.3,2.2,.16);f(0xa09b8f,((i+.5)/n-.5)*len,2.7,.09,.8,1.6,.14);}});
  let y=courses(t,5.3,[b(15.6,15.6,.6,pale),b(14.8,14.8,.7),b(14,14,.5,pale),b(12.6,12.6,6.4),b(13.6,13.6,.5,pale),b(14.6,14.6,.6),b(15.2,15.2,.5,pale)]);
  around(t,4,q=>{
    for(const s of [-1,1]){q.box(andesite,s*4.9,10.3,6.35,2.6,6.4,.6);q.box(pale,s*4.9,10.4,6.62,1.7,4.6,.18);q.box(0xa09b8f,s*4.9,10.1,6.68,.8,3.2,.18);}
    q.box(andesite,0,10.3,6.5,5.6,6.4,.9);q.box(pale,0,10.4,6.93,4.6,4.8,.18);q.box(0xa09b8f,0,10,7,2.6,3.4,.16);
  });
  for(const [w,h,n] of [[12.4,2,5],[9.8,1.7,4],[7.6,1.3,3]]){
    around(t,4,q=>{for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*(w+1);if(i<n-1)stupa(q,u,y,w/2+.55,1.5,2.3);}q.box(pale,0,y+h*.5,w/2+.1,1.7,h*.9,.7);});
    y=courses(t,y,[b(w,w,h-.4),b(w+.7,w+.7,.4,pale)]);
  }
  courses(t,y,[b(5.4,5.4,.6),b(4.4,4.2,.3,deep)]);
  // Doorway passage and the long stair towards the northwest.
  k.box(andesite,0,7.8,4,6.4,5,4);k.box(pale,0,10.4,4,7,.45,4.6);k.box(andesite,0,10.9,3.4,5,.7,3);
  k.box(black,0,7.2,6.05,2.2,3.8,.2);
  stair(k,.75,10.7,3.5,k.detail?14:5,5.3,k.detail?.32:.9);
  for(const s of [-1,1])for(let i=0;i<6;i++)k.box(i%2?pale:andesite,.75+s*2.1,(5.7-i*.9)/2,11.1+i*.75,.7,5.7-i*.9,.78);
}

// Candi Pawon: one cell on a wide terrace, small stupas around a tall one.
function pawon(k){
  const cz=-2.7,t=turned(k,0,cz);
  let y=courses(t,0,[[11.6,11.6,.5],[11,11,.3,pale],[10.2,10.2,.9],[10.8,10.8,.35,pale],[7.4,7.4,.35],[6.9,6.9,.35,pale],[5.8,5.8,3.4],[6.3,6.3,.3,pale],[6.9,6.9,.35],[7.3,7.3,.3,pale]]);
  around(t,4,(q,i)=>{
    q.box(andesite,0,4.4,2.95,3,3.4,.5);
    for(const s of [-1,1]){q.box(pale,s*2.2,4.4,2.92,.95,2.7,.14);q.box(deep,s*2.2,4.2,2.98,.45,1.8,.14);}
    if(i){q.box(pale,0,4,3.2,2.3,2.2,.14);q.box(deep,0,4,3.27,1.2,1.6,.12);for(const s of [-1,1])q.box(black,s*.5,5.5,3.2,.4,.45,.12);}
    for(let j=-2;j<=2;j++)q.shape(spike,andesite,j*1.55,7.4,3.4,1,.8,.5);
  });
  y=courses(t,y,[[5.4,5.4,.7],[5.8,5.8,.25,pale],[4.6,4.6,.7],[5,5,.25,pale]]);
  for(const x of [-1,1])for(const z of [-1,1])stupa(t,x*1.95,y,z*1.95,1.3,2.1);
  around(t,4,q=>q.box(andesite,0,y-.6,2.3,1.6,1.3,.7));
  y=courses(t,y,[[3,3,.55],[3.4,3.4,.2,pale],[2.2,2.2,.35]]);
  stupa(t,0,y,0,2.3,3);
  // Kala doorway and stair with curved wings.
  k.box(andesite,0,4.2,.9,2.9,3.6,1.9);k.box(pale,0,6.1,1,3.4,.4,2.2);k.box(pale,0,6.6,1.5,2,.8,.9);k.box(black,0,3.9,1.86,1.2,2.6,.1);
  stair(k,0,2.7,2.2,k.detail?8:4,2.05,k.detail?.42:.84);
  for(const s of [-1,1])for(let i=0;i<5;i++)k.box(i%2?andesite:pale,s*1.3,(2.4-i*.42)/2,3.1+i*.66,.45,2.4-i*.42,.68);
}

// The Arjuna group at Dieng: square cells whose roofs repeat them in small.
function dieng(k){
  k=turned({...k,small:true},-26,-3);
  const cell=(x,z,w,h,yaw,{porch=1.1,base=1,deepB=0}={})=>{
    const t=turned(k,x,z,yaw),u=h-base,s=w/2;
    let y=courses(t,0,[[w+1.7,w+1.7+deepB,base*.6],[w+1.4,w+1.4+deepB,base*.4,pale],[w+.8,w+.8,.3],[w+.5,w+.5,.22,pale],[w+.2,w+.2,.2]]);
    const top=base+u*.42,body=top-y;
    y=courses(t,y,[[w-.3,w-.3,body-.55],[w,w,.2,pale],[w+.45,w+.45,.2],[w+.2,w+.2,.15,pale]]);
    if(k.detail)around(t,4,q=>{
      const f=base+.72,m=f+(body-.55)/2;
      for(const e of [-s+.3,-.52,.52,s-.3])q.box(pale,e,m,s-.12,.28,body-.6,.16);
      q.box(deep,0,m,s-.12,.62,body*.5,.12);q.box(pale,0,m+body*.32,s-.08,.95,.22,.2);
    });
    // Three shrinking storeys with corner turrets.
    let r=w-.5,step=(h-y)/3.65;
    for(let i=0;i<3;i++){
      const c=r;
      if(k.detail)for(const a of [-1,1])for(const b of [-1,1])t.box(andesite,a*(c/2+.02),y+step*.34,b*(c/2+.02),.42-i*.08,step*.68,.42-i*.08);
      const q0=y;y=courses(t,y,[[r-.35,r-.35,step*.62],[r,r,step*.16,pale],[r-.15,r-.15,step*.14]]);
      if(k.detail)around(t,4,q=>{q.box(andesite,0,q0+step*.36,r/2-.12,r*.34,step*.72,.36);q.box(deep,0,q0+step*.32,r/2+.07,r*.16,step*.42,.06);});
      step*=.97;r*=.7;
    }
    courses(t,y,[[r,r,(h-y)*.4],[r*1.2,r*1.2,(h-y)*.2,pale],[r*.6,r*.6,(h-y)*.4]]);
    if(porch){
      const z1=s+porch/2-.1,b=base+.3;
      t.box(andesite,0,b+body*.4,z1,1.7,body*.8,porch);t.box(pale,0,b+body*.82,z1,2.1,.2,porch+.3);t.box(andesite,0,b+body*.93,z1,1.5,.35,porch);
      t.box(black,0,b+body*.33,s+porch-.08,.75,body*.6,.1);
      stair(t,0,s+porch,1.4,4,base+.2,.27);
      for(const e of [-1,1])t.box(andesite,e*.82,(base+.3)/2,s+porch+.5,.24,base+.3,1.05);
    }
  };
  k.box(0x9b9689,0,.06,0,9.2,.12,8.8);
  cell(0,0,4.2,9,0,{base:1.1,porch:.95});
  // Semar, the long low cell that faces Arjuna.
  const q=turned(k,-.6,10.9,pi-.05);
  courses(q,0,[[5.6,4.4,.5],[5.3,4.1,.2,pale],[4.7,3.4,.2],[4.4,3.1,1.9],[4.8,3.5,.2,pale],[5.1,3.8,.2]]);
  hipped(q,0,0,4.9,3.6,3.2,.55,andesite,{over:.1,cut:.55,eave:pale});
  q.box(andesite,0,1.7,1.7,1.5,2,.5);q.box(black,0,1.7,1.98,.75,1.6,.06);
  for(const s of [-1,1]){q.box(black,s*1.6,2.1,1.55,.3,.45,.1);for(let i=-1;i<2;i++)q.box(black,s*2.2,2.1,i,.1,.45,.3);}
  stair(q,0,1.9,1.3,3,.8,.24);
  cell(26.6,2.2,3.2,7.2,-.03,{porch:.8,base:.8});
  cell(37.4,2.3,3.3,8.2,-.03,{porch:.9,base:1.5,deepB:.3});
  cell(51.2,2,2.9,6.5,-.03,{porch:.95,base:.5});
  // Bases of two vanished temples.
  for(const z of [11.6,-7.8]){k.box(andesite,36.9,.3,z,4.4,.6,3.6);k.box(pale,36.9,.7,z,3.8,.2,3);}
}

const site=draw=>(k,p)=>draw(k.detail?k:turned(k,0,0),p);
export const rows=[
  {group,id:'lawangSewu',name:'Lawang Sewu',alias:['Gedung NIS','Museum Lawang Sewu'],kind:'culture',h:36.5,parts:['lawangB','lawangC','lawangD','lawangE','lawangF'],pad:6,
    // The courtyard, where the map has the centre of one box around both wings.
    keep:(u,v)=>Math.abs(u+2)<14&&Math.abs(v+13)<13,draw:site(lawang),view:{zoom:135,bearing:-72,pitch:27}},
  {group,id:'tuguMuda',name:'Tugu Muda',alias:['Monumen Tugu Muda'],kind:'landmark',h:15.5,pad:14,
    // The trees stand around the pond, not between it and the monument.
    keep:(u,v)=>Math.hypot(u-6,v+6)<34,draw:tugu,view:{zoom:46,bearing:-140,pitch:22}},
  {group,id:'blenduk',name:'Gereja Blenduk',alias:['GPIB Immanuel Semarang'],kind:'culture',h:27.5,pad:6,draw:site(blenduk),view:{zoom:62,bearing:20,pitch:21}},
  {group,id:'tawang',name:'Stasiun Semarang Tawang',kind:'transit',h:24,parts:['tawangPeron'],pad:8,draw:site(tawang),view:{zoom:112,bearing:60,pitch:24}},
  {group,id:'samPooKong',name:'Sam Poo Kong',alias:['Klenteng Gedung Batu','Kelenteng Sam Poo Kong'],kind:'culture',h:27,parts:['spkSide','spkMid','spkGate','spkHall','spkSouth'],pad:6,draw:site(samPoo),view:{zoom:118,bearing:78,pitch:25}},
  {group,id:'majt',name:'Masjid Agung Jawa Tengah',alias:['MAJT','Menara Al Husna'],kind:'culture',h:100,parts:['majtS','majtN','majtTower'],pad:8,draw:site(majt),view:{zoom:185,bearing:92,pitch:27}},
  {group,id:'tanjungEmas',name:'Pelabuhan Tanjung Emas',alias:['Terminal Penumpang Tanjung Emas'],kind:'transit',h:12,pad:6,draw:site(tanjung),view:{zoom:96,bearing:152,pitch:27}},
  {group,id:'srgTerminal',name:'Bandara Ahmad Yani',alias:['Bandara Jenderal Ahmad Yani Semarang','Bandara Semarang'],kind:'transit',h:22,parts:['srgBridges','srgMoat'],pad:8,draw:site(airport),view:{zoom:235,bearing:-20,pitch:30}},
  {group,id:'candiBorobudur',name:'Candi Borobudur',alias:['Borobudur'],kind:'culture',h:36,pad:6,draw:site(borobudur),view:{zoom:112,bearing:62,pitch:32}},
  {group,id:'mendut',name:'Candi Mendut',kind:'culture',h:21.5,pad:5,draw:site(mendut),view:{zoom:42,bearing:-88,pitch:19}},
  {group,id:'pawon',name:'Candi Pawon',kind:'culture',h:14,pad:3,draw:site(pawon),view:{zoom:26,bearing:-82,pitch:18}},
  {group,id:'arjunaDieng',name:'Kompleks Candi Arjuna Dieng',alias:['Candi Arjuna','Candi Dieng','Candi Semar','Candi Srikandi','Candi Puntadewa','Candi Sembadra'],kind:'culture',h:9.6,parts:['dieng2','dieng3','dieng4','dieng5'],pad:3,draw:dieng,view:{zoom:50,bearing:-50,pitch:20}}
];
export const stationSites={'ka:SMT':'tawang'};
