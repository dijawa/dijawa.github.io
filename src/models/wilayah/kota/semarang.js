import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { grow, mass, vec, walls } from '../../bumn/kit.js';
import { footprints } from '../../district-plans.js';
import { facet, hipped, pitched, round, row, spot, steps, wall } from '../../kawasan/bogor.js';

// Landmarks of the city of Semarang. Outlines from OpenStreetMap or traced from
// satellite imagery, facades after photos. Heights without a tag are estimates.
export const plans={
  tayKakSie:[397624.09,87650.26,-1.4145,39.6,30,12,[[-17.6,-14.6,-19.8,14,-12.8,14.4,-12.2,2,-8.4,2,-8.6,14.6,7.6,15,8.2,2.1,12.2,2,12,14.5,19,14.7,19.8,9.1,17,8.7,19.8,-15,1.3,-14]]],
  marba:[397619.83,87036.44,-3.0967,29.2,17.9,14,[[14.3,9,14.6,-9,-14.5,-8.9,-14.6,4.7,-10.1,9]]],
  jiwasrayaSmg:[397563.03,87050.65,.0509,28.5,38.2,18,[[-14.1,-18.9,-14.2,9,14.2,9.1,13.9,-8.2,-2.7,-8,-2.9,-19.1]]],
  spiegel:[397686.93,86997,-1.4354,19.5,19.2,12,[[-9.8,9.3,6.2,9.6,9.8,5.8,8.3,-9.6,-9.7,-9.1]]],
  poncol:[396173.68,87521.81,.6411,151.6,8.9,13,[[-75.8,-4.4,-75.7,4.4,55.1,4.4,55.1,1.3,75.8,1.3,75.8,-4.4]]]
};
// World points in the frame of a plan, and an outline made of them.
const near=([x,z,a],points)=>points.map(([p,q])=>[(p-x)*Math.cos(a)-(q-z)*Math.sin(a),(p-x)*Math.sin(a)+(q-z)*Math.cos(a)]);
const traced=(id,frame,w,d,h,points)=>plans[id]=[...frame,w,d,h,[near(frame,points).flat().map(v=>+v.toFixed(1))]];
const block=(id,base,x,z,w,d)=>plans[id]=[...plans[base].slice(0,6),[[x-w/2,z-d/2,x+w/2,z-d/2,x+w/2,z+d/2,x-w/2,z+d/2]]];
const square=[397068,89448,-.427],field=[[397042.5,89339],[397059,89326],[397090.6,89327.6],[397118,89339],[397157.5,89361.4],[397168.5,89380.3],[397167.3,89394],[397106.3,89539.8],[397096.5,89557.5],[397078.7,89567.3],[397051.2,89563.4],[397000,89530],[396976.4,89514.2],[396969.3,89498.4],[396976.4,89482.7]],
  lawn=[[397055,89366.5],[397069,89358.7],[397141.7,89400],[397139.8,89410],[397090.6,89526],[397071,89547.6],[396996,89504.3],[397000,89478.7],[397047,89404]];
traced('simpangLimaSmg',square,150,215,25,field);
traced('baiturrahmanSmg',square,64,59,50,[[396953.9,89256.3],[397000.8,89269.3],[396983.5,89326],[396937.8,89309.4]]);
traced('baiturrahmanMenara',square,14,14,50,[[396981,89335],[396994,89333],[396996,89346],[396983,89348]]);
block('poncolAtap','poncol',-3.9,-18.65,148.4,27.3);
block('tayYard','tayKakSie',2,29,24,9);
// The six halls of the museum: x, z, width, depth in one turned grid.
const museum=[392777,88946,-2.306],halls=[[392777,88944,26,30],[392751,88962,20,22],[392716.5,88964,25,27],[392700,88989.5,23,25],[392725.5,89005,24,26],[392758,89000,26,28]];
halls.forEach(([x,z,w,d],i)=>{const [[u,v]]=near(museum,[[x,z]]);plans['rangga'+i]=[...museum,w,d,14,[[u-w/2,v-d/2,u+w/2,v-d/2,u+w/2,v+d/2,u-w/2,v+d/2].map(n=>+n.toFixed(1))]];});
plans.ranggawarsita=plans.rangga0;delete plans.rangga0;
// A stadium curve: straight sides of 2b, half circles of radius a, n points.
const loop=(a,b,n=48)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI,s=Math.sin(t);return [a*Math.cos(t),a*s+b*Math.max(-1,Math.min(1,s*3))];});
plans.jatidiri=[395597.5,93393,.02,178,248,34,[loop(89,35,40).flat().map(v=>+v.toFixed(1))]];
Object.assign(footprints,plans);

const group='Semarang dan Kedu',pi=Math.PI,white=0xf4f1e8,glass=0x33505f,dark=0x2a3034,clay=0xa34a33,maroon=0x7a3029,gold=0xd9ac3f,red=0xc0282a,grass=0x7fa352;
const post=new THREE.CylinderGeometry(.5,.5,1,12),cone=new THREE.ConeGeometry(.5,1,8),leaf=new THREE.IcosahedronGeometry(.5,1),pillar=new THREE.CylinderGeometry(.42,.5,1,10),half=new THREE.SphereGeometry(.5,20,8,0,2*pi,0,pi/2);
const plain=(k,path,a,b,color,roof=color)=>mass(k,path,a,b,{style:'plain',wall:color,roof,parapet:0});
const tree=(k,x,z,h)=>{k.box(0x694839,x,h*.25,z,.6,h*.5,.6);k.shape(leaf,[0x3a7241,0x4f7f3c,0x2f6238][Math.abs(Math.round(x*7+z*3))%3],x,h*.64,z,h*.9,h*.72,h*.9);};
const each=(path,step,visit)=>walls(path,(p,q,len,x,z,yaw)=>{const n=Math.max(1,Math.round(len/step));for(let i=0;i<n;i++){const t=(i+.5)/n;visit(p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t,yaw);}});
const local=(p,x,z)=>{const s=spot(p,x,z);return [s.x,s.z];};

// Simpang Lima: the lawn in its belt of trees, the paved stage with the flagpole
// on the west side, two courts, and Masjid Raya Baiturrahman across the road.
function simpang(k,p){
  const ring=vec(near(square,field)),inner=vec(near(square,lawn));
  plain(k,ring,0,.8,0xc98f6b);plain(k,grow(ring,-5),.7,1,0x5f8a46);plain(k,inner,.9,1.17,grass);
  each(grow(ring,-9),k.detail?8:17,(x,z)=>tree(k,x,z,9+Math.abs(Math.round(x+z))%4));
  if(k.detail){each(grow(ring,-17),9,(x,z)=>{if(z>-92&&z<88)tree(k,x,z,8);});each(grow(ring,-2),11,(x,z)=>tree(k,x,z,3.6));}
  const flat=(x,z,w,d,c,y=1.35)=>{const [u,v]=local(p,x,z);k.box(c,u,y-.15,v,w,.3,d);return [u,v];};
  flat(397024,89433,17,60,0xcf9a74);flat(397042,89444,24,3.4,0xcf9a74,1.4);
  flat(397014,89505,16,28,0xb98d6b);flat(397064,89527,17,30,0x3f8a4f);flat(397064,89527,11,22,0xc2573c,1.52);
  const [u,v]=flat(397044,89441,7,7,white,1.7);k.box(0xe6e0d0,u,1.8,v,4,1,4);k.shape(post,0xe9ecec,u,13.5,v,.45,24,.45);
  k.box(red,u+2.1,24.6,v,3.8,1.25,.12);k.box(white,u+2.1,23.35,v,3.8,1.25,.12);
  if(k.detail)for(const s of [-1,1]){const [a,b]=local(p,397064,89527);k.box(0xe9ecec,a,2,b+s*13,.25,3.4,.25);k.box(white,a,3.6,b+s*12.6,1.9,1.2,.12);}
  // The mosque: a square hall on piers under one tall dark pyramid.
  const m=spot(p,396969.3,89291,-.31),f=k.frame(m.x,m.z,m.yaw);
  f(0xd9d4c6,0,.6,0,50,1.2,50);f(white,0,5,0,34,8,34);
  for(let i=0;i<4;i++){
    const yaw=m.yaw+i*pi/2,c=Math.cos(yaw),s=Math.sin(yaw);
    row(k,wall(m.x+17*s,m.z+17*c,yaw,32),k.detail?9:4,1.6,2.2,6,{color:glass,trim:0xe3dccb});
    for(let j=0;j<(k.detail?8:4);j++){const t=(j/(k.detail?7:3)-.5)*44;k.box(white,m.x+t*c+22.5*s,5,m.z-t*s+22.5*c,1.1,8.6,1.1);}
  }
  hipped(k,m.x,m.z,48,48,9.4,5,0x34383a,{yaw:m.yaw,cut:.32,over:1.5});
  hipped(k,m.x,m.z,33,33,14.4,15,0x2b2f31,{yaw:m.yaw,over:0,eave:0x4b4f50});
  k.shape(cone,gold,m.x,31,m.z,.9,4.4,.9);
  // Its minaret flares out at the foot; brown grilles between four white ribs.
  const [a,b]=local(p,396988.2,89340.6);
  for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){k.beam(white,[a+x*6,.2,b+z*6],[a+x*2.6,12,b+z*2.6],.75);k.beam(white,[a+x*2.6,12,b+z*2.6],[a+x*1.2,44,b+z*1.2],.55);}
  hipped(k,a,b,11.5,11.5,.4,9.6,white,{over:0,cut:.55});
  k.box(glass,a,10.6,b,5,1.8,5);hipped(k,a,b,4.6,4.6,11.5,33,0x9b6a50,{over:0,cut:.55,eave:white});
  k.box(white,a,44.2,b,3.4,.7,3.4);k.shape(cone,gold,a,47,b,1.6,5,1.6);
}

// Three buildings of the old town. Marba: red brick with white bands and a
// chamfered corner. Jiwasraya: white galleries with a round corner tower.
// Spiegel: white, two floors, with a chamfered corner under a hipped roof.
function oldTown(k,p){
  const brick=0xb23b2c;
  plain(k,p.path,0,1.1,0xd9d4c8);plain(k,p.path,1,10.6,brick);
  for(const [y,h] of [[4.9,.6],[6.3,.35],[9.7,.9]])plain(k,grow(p.path,.16),y,y+h,white);
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=wall(x,z,yaw,len),n=Math.max(1,Math.round(len/4)),g=k.frame(x,z,yaw),corner=len<8;
    if(corner){
      // The corner bay carries the name and rises above the eaves.
      const t=wall(x+Math.sin(yaw)*.25,z+Math.cos(yaw)*.25,yaw,len);
      g(brick,0,6.4,-1.4,len,12.8,3.2);for(const [y,h] of [[5.2,.7],[10.4,.6],[12.9,.5]])g(white,0,y,-1.2,len+.5,h,3.5);
      for(const s of [-1,1])for(let i=0;i<(k.detail?11:3);i++)g(white,s*(len/2-.35),k.detail?.6+i*1.18:2+i*4,.18,.7,k.detail?.66:2.6,.5);
      row(k,t,1,1.1,2.6,3.7,{color:0x9a6b2f,trim:white,geo:round});row(k,t,1,6.9,3.4,2.6,{color:glass,trim:white});
      g(white,0,11.6,.3,len-.8,1.6,.3);sign(k,t,'MARBA',11.15,.95,'#26282a',.3);
      return;
    }
    row(k,f,n,1.3,1.9,3.2,{color:glass,trim:white,geo:round});row(k,f,n,6.9,1.6,2.4,{color:glass,trim:white});
    if(k.detail){for(let i=0;i<=n;i++)g(white,(i/n-.5)*(len-.6),5.4,.12,.5,9.4,.2);if(len>20)g(0x6b4a35,0,4.6,1,len*.8,.16,2);}
  });
  hipped(k,.6,-.6,28,17,10.6,3.6,0x8a4a36,{over:.7});
  // Ex Jiwasraya.
  const j=spot(p,397562.78,87045.66,.0509),J=q=>vec(q.map(([u,v])=>{const c=Math.cos(j.yaw),s=Math.sin(j.yaw);return [j.x+u*c+v*s,j.z-u*s+v*c];}));
  const at=(u,v)=>{const [q]=J([[u,v]]);return [q.x,q.y];},body=J([[-14,-3],[-14,14],[14,14],[14,-3]]),wing=J([[-14,-13.8],[-14,-3],[-3,-3],[-3,-13.8]]);
  for(const part of [body,wing]){
    plain(k,part,0,13,white);
    walls(part,(a,b,len,x,z,yaw)=>{const f=wall(x,z,yaw,len),n=Math.max(2,Math.round(len/3.4));for(let i=0;i<3;i++)row(k,f,n,.9+i*4.2,1.9,2.9,{color:glass,trim:0xe0dac9,geo:i?undefined:round});for(const y of [4.4,8.6])k.frame(x,z,yaw)(0xd8d1bf,0,y,.2,len,.35,.5);});
  }
  const [bx,bz]=at(0,5.5);hipped(k,bx,bz,28,17,13,4.6,maroon,{yaw:j.yaw,over:1});
  const [wx,wz]=at(-8.5,-8);hipped(k,wx,wz,11,11,13,2.6,maroon,{yaw:j.yaw,over:.6});
  const [tx,tz]=at(-9.6,-9.4);
  k.shape(post,white,tx,8,tz,10.4,16,10.4);k.shape(post,0xd8d1bf,tx,16.2,tz,11.4,.5,11.4);k.shape(half,0xe8e7e0,tx,16.4,tz,8.6,3,8.6);k.shape(cone,gold,tx,20,tz,.6,1.8,.6);
  for(let i=0;i<9;i++){const t=j.yaw+pi+(i-3)*.6;for(const y of [1,5.2,9.6,13.4])k.frame(tx,tz,t)(glass,0,y+1.2,5.15,1.5,y>13?1.2:2.5,.2);}
  // Spiegel.
  const s=spot(p,397686.93,86997,-1.4354),path=vec([[-9.8,9.3],[6.2,9.6],[9.8,5.8],[8.3,-9.6],[-9.7,-9.1]].map(([u,v])=>{const c=Math.cos(s.yaw),d=Math.sin(s.yaw);return [s.x+u*c+v*d,s.z-u*d+v*c];}));
  plain(k,path,0,9.4,0xf7f4ea);for(const [y,h] of [[4.5,.4],[8.9,.8]])plain(k,grow(path,.25),y,y+h,0xffffff);
  walls(path,(a,b,len,x,z,yaw)=>{
    const f=wall(x,z,yaw,len),n=len<8?1:4;
    row(k,f,n,.4,2.7,3.6,{color:0x5a3a2a,trim:0xe5dfcf,geo:round});row(k,f,n,5.5,1.8,2.6,{color:glass,trim:0xe5dfcf});
    if(n===1){k.frame(x,z,yaw)(0xf7f4ea,0,10.4,-.4,len+.4,2.4,1.2);sign(k,f,'SPIEGEL',9.9,.75,'#3a2a20',.3);}
  });
  hipped(k,s.x,s.z,17.6,17.6,9.7,4.2,0xd9d9d2,{yaw:s.yaw,over:.4});
}

// Temple roof: two slopes that curve up to the ends, with a coloured ridge.
function sweep(k,x,z,w,d,y,rise,lift=1.2){
  const n=k.detail?12:4,up=t=>lift*Math.abs(t)**3,tile=0x2f5a5a;
  for(let i=0;i<n;i++){
    const a=2*i/n-1,b=a+2/n,p=(t,s,h)=>[x+t*w/2,h+up(t),z+s];
    for(const s of [-1,1]){
      facet(k,tile,[p(a,s*d/2,y),p(b,s*d/2,y),p(b,s*d*.24,y+rise*.4),p(a,s*d*.24,y+rise*.4)]);facet(k,tile,[p(a,s*d*.24,y+rise*.4),p(b,s*d*.24,y+rise*.4),p(b,0,y+rise),p(a,0,y+rise)]);
      facet(k,0x7a2a22,[p(a,s*d/2,y-.18),p(b,s*d/2,y-.18),p(b,s*d*.24,y+rise*.4-.2),p(a,s*d*.24,y+rise*.4-.2)],[0,-1,0]);
      k.beam(red,p(a,s*d/2,y),p(b,s*d/2,y),.16);
    }
    k.beam(0xe4cf8a,p(a,0,y+rise+.25),p(b,0,y+rise+.25),.34);
  }
  for(const s of [-1,1]){
    facet(k,0xe9dcc0,[[x+s*w/2,y+lift,z-d/2],[x+s*w/2,y+lift,z+d/2],[x+s*w/2,y+rise+lift,z]],[s,0,0]);
    for(const e of [-1,1]){const g=(v,h)=>[x+s*w*.49,h+lift+.15,z+e*v];k.beam(gold,g(0,y+rise),g(d*.24,y+rise*.4),.26);k.beam(gold,g(d*.24,y+rise*.4),g(d*.54,y+.5),.26);}
  }
}
// A dragon on the ridge: a few waves, a head that looks inwards.
function dragon(k,x,y,z,len,dir){
  const n=k.detail?9:4,q=i=>[x+dir*(i/n-.5)*len,y+.9+.75*Math.sin(i/n*7),z];
  for(let i=0;i<n;i++)k.beam(i%2?0x3f9a86:0x2f7f72,q(i),q(i+1),.24+.02*i);
  const h=q(n);k.box(gold,h[0],h[1]+.45,z,.9,.6,.6);if(k.detail)for(let i=1;i<n;i++)k.box(0xe06a3c,q(i)[0],q(i)[1]+.4,z,.3,.35,.12);
}
function tay(k){
  const wood=0x5a2a22;
  // Halls behind, joined by side wings around the open wells.
  for(const [x,z,w,d,y,r] of [[0,-9.3,17,9.6,5.4,3.6],[-14.6,-6,9,16,4.4,2.4],[14.6,-6,9,16,4.4,2.4]]){k.box(0xe8dcc2,x,y/2,z,w-1.4,y,d-1.6);sweep(k,x,z,w,d,y,r,.7);}
  k.box(0xc9b99a,0,.3,-1,38,.6,6);
  // The front: a tall middle hall between two lower ones.
  for(const [x,w,y] of [[0,16.4,5.6],[-12.2,8.2,5],[12.2,8.2,5]]){
    k.box(0xb9b2a4,x,.25,8.4,w,.5,12.6);k.box(wood,x,y/2,5.8,w-.8,y,6.6);sweep(k,x,8.4,w+.6,13,y,3.2,x?.8:1.3);
    const n=x?2:4;for(let i=0;i<n;i++)k.shape(post,0x6e2b22,x+(i/(n-1)-.5)*(w-1.6),y/2,13.4,.55,y,.55);
    k.box(0x2e4a45,x,y-.5,13.3,w-.6,.7,.4);if(k.detail)k.box(gold,x,y-.5,13.55,w-1.4,.16,.12);
    k.box(dark,x,2.3,9.15,x?2.4:3.8,3.6,.15);
    if(!x)for(const s of [-1,1]){k.shape(post,0x2a1c18,s*4.4,2.7,9.1,.1,.1,.1);const g=k.frame(s*4.6,9.15,0);for(let i=0;i<8;i++)g(gold,Math.cos(i*pi/4)*1.15,2.9+Math.sin(i*pi/4)*1.15,.1,.62,.62,.16);g(0x7a5a3a,0,2.9,.06,1.6,1.6,.12);}
    if(x&&k.detail)for(const s of [-1,1])k.box(0x3f6f6c,x+s*2.4,2.6,9.16,1.5,2.6,.14);
  }
  k.box(dark,0,4.7,13.75,3.6,1,.16);k.box(gold,0,4.7,13.8,3.1,.62,.16);
  for(const x of [-2.6,2.6]){k.shape(leaf,red,x,3.9,13.9,1.15,1,1.15);if(k.detail)k.box(gold,x,3.1,13.9,.12,.6,.12);}
  for(const [x,len,dir] of [[-4.6,6,1],[4.6,6,-1],[-12.4,5,1],[12.4,5,-1]])dragon(k,x,x**2>99?8.6:9.3,8.4,len,dir);
  k.shape(leaf,red,0,10.4,8.4,1,1.1,.5);k.shape(cone,gold,0,11.3,8.4,.5,1.3,.5);
  // White statues stand in a row before the red fence.
  k.box(red,-5.4,.9,14.5,.12,.12,.12);for(const s of [-1,1]){k.box(red,s*6.6,1.05,14.55,8,.12,.1);if(k.detail)for(let i=0;i<14;i++)k.box(red,s*(2.8+i*.6),.7,14.55,.08,1.1,.08);}
  if(k.detail)for(let i=0;i<10;i++){const x=(i<5?-1:1)*(3+(i%5)*1.7);k.box(0xd6d5cf,x,.45,15.6,1,.9,1);k.shape(leaf,0xf1f0ea,x,1.5,15.6,.8,1.3,.8);k.shape(leaf,0xf1f0ea,x,2.3,15.7,.55,.6,.55);}
  // Admiral Cheng Ho in the yard, between two red dragon columns.
  k.box(0xbdb8ac,2,.4,29,6,.8,6);k.box(0xd2cec3,2,1.4,29,2.6,1.4,2.6);k.shape(pillar,0xc9c6bb,2,4,29,1.5,3.8,1.3);k.shape(leaf,0xc9c6bb,2,6.3,29,.95,1.1,.95);k.beam(0xc9c6bb,[2.5,5,29],[3.2,4.2,29.8],.24);
  for(const x of [-7,11]){
    k.box(0x9a958a,x,.35,29,2.2,.7,2.2);k.shape(pillar,red,x,4.6,29,1.5,8,1.5);k.box(0x33403d,x,8.9,29,1.9,.7,1.9);k.shape(cone,0x2f5a5a,x,9.8,29,2.8,1.1,2.8);
    if(k.detail)for(let i=0;i<9;i++)k.shape(leaf,i%2?0x2f9a6c:0x2c6fb0,x+.72*Math.cos(i*.9),1.6+i*.55,29+.72*Math.sin(i*.9),.5,.6,.5);
  }
}

// Stasiun Poncol: a long white building, a hall with its own dark hipped roof,
// and a wide double canopy over the platforms, clear of the first track.
function station(k){
  const {box}=k;
  for(const [a,b,d,z] of [[-75.7,55.1,8.8,0],[55.1,75.7,5.7,-1.55]]){
    const x=(a+b)/2,w=b-a,n=Math.round(w/(k.detail?4.4:15));
    box(white,x,2.3,z,w,4.6,d);box(0x565c60,x,.5,z,w+.12,1,d+.12);pitched(k,x,z,w+.4,d+2,4.6,2.6,0xe6e4dc);
    const f=wall(x,z+d/2,0,w);row(k,f,n,1.1,1.6,2.5,{color:glass,trim:0xd9d2bf});if(k.detail)box(0xe2662c,x,3.95,z+d/2+.1,w,.25,.14);
  }
  // Entrance hall, 11 m west of the middle of the outline.
  const x=-10.9;
  box(white,x,4.1,-.2,15,8.2,11);box(0x565c60,x,.55,-.2,15.2,1.1,11.2);box(0xd9d2bf,x,5.1,-.2,15.2,.35,11.2);
  hipped(k,x,-.2,15,11,8.2,4.4,maroon,{over:1.4});
  row(k,wall(x,5.3,0,14),5,5.8,1.7,1.7,{color:glass,trim:0xd9d2bf});row(k,wall(x,5.3,0,14),3,.3,2.6,3.6,{color:glass,trim:0xd9d2bf,geo:round});
  for(const s of [-1,1])row(k,wall(x+s*7.5,-.2,s*pi/2,10),3,5.8,1.7,1.7,{color:glass,trim:0xd9d2bf});
  box(0x2d3f8f,x,4.25,6.6,13,.5,2.8);for(const u of [-6,-2,2,6])k.shape(post,white,x+u,2,7.6,.4,4,.4);
  sign(k,wall(x,8,0,13),'STASIUN SEMARANG PONCOL',4.05,.62,'#ffffff',.05);
  // Platforms and canopy. The first track runs 31 m behind the front.
  const c=-3.9;
  box(0xb9b6ad,c,.45,-16.4,148,.9,23.2);box(0xe0b83a,c,.92,-27.5,148,.06,.5);
  for(const [z,d] of [[-11.8,13.7],[-25.4,13.7]]){
    pitched(k,c,z,148.4,d,7.1,1.9,0xe9e8e2);
    if(k.detail){for(const s of [-1,1])facet(k,0x3b4a52,[[c+18,8.75+.36-.2,z+s*1.1],[c+46,8.91,z+s*1.1],[c+46,8.18,z+s*3.8],[c+18,8.18,z+s*3.8]]);}
  }
  for(let i=0,n=k.detail?13:7;i<n;i++)for(const z of [-5.4,-18.6,-26])k.box(0x4c6f8c,c+(i/(n-1)-.5)*143,3.9,z,.4,6.4,.4);
  if(k.detail)for(let i=0;i<12;i++)k.box(0x35618c,c+(i-5.5)*11,1.3,-22,3,.5,.8);
}

// Museum Ranggawarsita: two halls with tall Javanese roofs on the parking side
// and four brick exhibition blocks behind them.
function joglo(k,x,z,w,d,y,s){
  hipped(k,x,z,w,d,y,4.4*s,0x96423a,{over:2,cut:.62,eave:white});
  hipped(k,x,z,w*.42,d*.4,y+4.2*s,8.2*s,0x55382f,{over:0,cut:.42,eave:0x7a3029});
  k.box(0x4a3029,x,y+12.5*s,z,w*.27,.4,d*.22);
}
function rangga(k){
  const at=halls.map(([x,z])=>near(museum,[[x,z]])[0]),cream=0xf0eadc,brick=0xc98652;
  at.forEach(([x,z],i)=>{
    const [,,w,d]=halls[i];
    if(i<2){
      k.box(cream,x,2.6,z,w-1.5,5.2,d-1.5);
      for(const s of [-1,1]){row(k,wall(x,z+s*(d/2-.75),s>0?0:pi,w-3),5,.8,2.4,3.2,{color:glass,trim:0xd8784a});row(k,wall(x+s*(w/2-.75),z,s*pi/2,d-3),5,.8,2.4,3.2,{color:glass,trim:0xd8784a});}
      joglo(k,x,z,w-1,d-1,5.2,i?.72:1);
    }else{
      k.box(brick,x,4.5,z,w-1,9,d-1);k.box(white,x,9.2,z,w,.9,d);k.box(0xa8693d,x,3.2,z,w-.8,.5,d-.8);
      hipped(k,x,z,w-3,d-3,9.6,1.7,i===2?0xb9c2c4:i===5?0x55504c:0x7d4a40,{over:0,cut:.6});k.box(white,x,11.7,z,w*.42,1.4,d*.42);k.box(brick,x,12.7,z,w*.32,1.4,d*.32);
      for(const s of [-1,1]){row(k,wall(x,z+s*(d/2-.5),s>0?0:pi,w-4),4,4.4,1,3.6,{color:0x6d4630});row(k,wall(x+s*(w/2-.5),z,s*pi/2,d-4),4,4.4,1,3.6,{color:0x6d4630});}
    }
  });
  // Porch with its small roof before the large hall.
  const [x,z]=at[0],e=z+15;
  k.box(0xcfc8ba,x,.2,e+4,15,.4,9);k.box(white,x,4.9,e+4,15,.8,8.6);k.box(0x6d3d33,x,5.45,e+4,15.4,.3,9);
  for(const u of [-6.4,-2.2,2.2,6.4])for(const v of [1,7.4])k.box(0xe08a5e,x+u,2.4,e+v,1,4.6,1);
  hipped(k,x,e+4,8,6,5.6,3.4,0x6d3d33,{over:0,cut:.5});sign(k,wall(x,e+8.3,0,14),'MUSEUM RANGGAWARSITA',4.65,.62,'#8a2a22',.06);
}

// Stadion Jatidiri: three tiers around the track under one ring of pale roof,
// with a higher, straight roof over the west stand.
function stadium(k){
  const n=k.detail?72:36,belt=(color,a,b,y,c,d,h,up)=>{
    const p=loop(a,b,n),q=loop(c,d,n);
    for(let i=0;i<n;i++){const j=(i+1)%n,t=Array.isArray(color)?color[Math.floor(i*color.length/n)]:color;facet(k,t,[[p[i][0],y,p[i][1]],[p[j][0],y,p[j][1]],[q[j][0],h,q[j][1]],[q[i][0],h,q[i][1]]],up??[p[i][0],0,p[i][1]]);}
  };
  const flat=(a,b)=>vec(loop(a,b,n)),inside=(a,b,y,h)=>{const p=loop(a,b,n);for(let i=0;i<n;i++){const j=(i+1)%n;facet(k,0xd7d6d0,[[p[i][0],y,p[i][1]],[p[j][0],y,p[j][1]],[p[j][0],h,p[j][1]],[p[i][0],h,p[i][1]]],[-p[i][0],0,-p[i][1]]);}};
  // Whole metres in the ground heights leave up to a metre of slope under it.
  plain(k,flat(52.9,38),0,1.5,0xa8503f);plain(k,flat(41,36),1.45,1.65,0x6f9f4a);
  // Pitch, 105 by 68 m, seen a little west of the middle of the ring.
  for(let i=0;i<10;i++)k.box(i%2?0x4f9341:0x5da24b,-1.5,1.7,(i-4.5)*10.5,68,.24,10.5);
  for(const [x,z,w,d] of [[0,52.3,68,.4],[0,-52.3,68,.4],[33.8,0,.4,105],[-33.8,0,.4,105],[0,0,68,.4],[0,36,40,.35],[0,-36,40,.35],[20,44,.35,16.5],[-20,44,.35,16.5],[20,-44,.35,16.5],[-20,-44,.35,16.5]])k.box(white,x-1.5,1.86,z,w,.08,d);
  if(k.detail)for(const s of [-1,1]){k.box(white,-1.5,4.3,s*52.6,7.4,.16,.16);for(const u of [-3.7,3.7])k.box(white,u-1.5,3,s*52.6,.16,2.6,.16);}
  const seats=[0xc9333a,0xc9333a,0xe6e4de,0xe0b32f,0xe0b32f,0xe6e4de,0xc9333a,0xc9333a,0xc9333a,0xe0b32f,0xe0b32f,0xc9333a],blue=[0x2f5fae,0x2f5fae,0xe6e4de];
  inside(53,38,0,1.8);belt(seats,53,38,1.8,62,37,7.4,[0,1,0]);inside(62,37,7.4,10.4);belt(blue,62,37,10.4,71,36,17,[0,1,0]);inside(71,36,17,19.4);belt(seats,71,36,19.4,80,35.5,26,[0,1,0]);
  // Outside wall: open galleries between slender piers.
  belt(0xe6e4dc,84,35,0,84,35,5.4);belt(0x55646c,82.5,35,5.4,82.5,35,24);for(const y of [5.4,12,18.6])belt(0xf1f0ea,86,35,y,86,35,y+1.3);
  loop(86,35,k.detail?52:26).forEach(([x,z])=>k.beam(0xf4f3ee,[x,0,z],[x*1.01,27,z*1.01],.55));
  const roof=0xc3c3e2,under=0x3e5c9a;
  belt(roof,89,35,27,70,36.5,31.5,[0,1,0]);belt(0xcfcfeb,70,36.5,31.5,52,38.5,32.5,[0,1,0]);belt(under,89,35,26.7,52,38.5,31.6,[0,-1,0]);belt(0xf1f0ea,89.1,35,26.5,89.1,35,27.4);inside(52,38.5,31.6,32.9);
  if(k.detail){const a=loop(52.6,38.4,36),b=loop(84,35,36);a.forEach(([x,z],i)=>{k.beam(0xe7e9ee,[x,31.2,z],[b[i][0],25.8,b[i][1]],.22);if(i%2)k.box(0xfff6d8,x,31.1,z,1.6,.4,1.6);});}
  // West stand.
  k.box(0xf1f0ea,-83,14,0,8,28,140);k.box(glass,-87.1,15,0,.3,10,132);
  const w=[[-89,73],[-89,-73],[-51,-73],[-51,73]],y=[32.6,32.6,35.4,35.4];
  facet(k,0xb7b8dc,w.map(([x,z],i)=>[x,y[i],z]));facet(k,under,w.map(([x,z],i)=>[x,y[i]-.8,z]),[0,-1,0]);
  k.box(0xf1f0ea,-89,32,0,.4,1.4,146);k.box(0xf1f0ea,-51,34.9,0,.4,1.2,146);for(const s of [-1,1])facet(k,0xf1f0ea,[[-89,31.8,s*73],[-51,34.6,s*73],[-51,35.4,s*73],[-89,32.6,s*73]],[0,0,s]);
  for(let i=0;i<9;i++)k.box(0xe7e9ee,-86,30,(i-4)*17,.7,5.4,.7);
  // Main entrance on the east side.
  k.box(0xf4f3ee,86.4,8,3,4.4,16,40);k.box(glass,88.7,5,3,.2,8,34);sign(k,wall(88.7,3,pi/2,38),'STADION JATIDIRI',11.2,2.6,'#2b4a9a',.2);
}

export const rows=[
  {group,id:'simpangLimaSmg',name:'Simpang Lima Semarang',alias:['Lapangan Pancasila Semarang','Masjid Raya Baiturrahman Semarang','Alun-Alun Simpang Lima'],kind:'landmark',h:50,parts:['baiturrahmanSmg','baiturrahmanMenara'],pad:2,draw:simpang,view:{zoom:190,bearing:28,pitch:32}},
  {group,id:'marba',name:'Gedung Marba dan Kota Lama Semarang',alias:['Kota Lama Semarang','Spiegel Semarang','Gedung Jiwasraya Semarang','Little Netherland'],kind:'culture',h:21,parts:['jiwasrayaSmg','spiegel'],pad:2,draw:oldTown,view:{zoom:100,bearing:200,pitch:27}},
  {group,id:'tayKakSie',name:'Klenteng Tay Kak Sie',alias:['Kelenteng Tay Kak Sie','Klenteng Gang Lombok'],kind:'culture',h:12.4,parts:['tayYard'],pad:1,draw:tay,view:{zoom:50,bearing:-65,pitch:19}},
  {group,id:'poncol',name:'Stasiun Semarang Poncol',alias:['Stasiun Poncol'],kind:'transit',h:13.4,parts:['poncolAtap'],pad:2,draw:station,view:{zoom:98,bearing:22,pitch:24}},
  {group,id:'ranggawarsita',name:'Museum Ranggawarsita',alias:['Museum Jawa Tengah Ranggawarsita','Museum Ronggowarsito'],kind:'culture',h:19,parts:['rangga1','rangga2','rangga3','rangga4','rangga5'],pad:2,draw:rangga,view:{zoom:82,bearing:-125,pitch:26}},
  {group,id:'jatidiri',name:'Stadion Jatidiri',alias:['Jatidiri Stadium'],kind:'landmark',h:36,pad:2,draw:stadium,view:{zoom:205,bearing:62,pitch:33}}
];
export const stationSites={'ka:SMC':'poncol'};
