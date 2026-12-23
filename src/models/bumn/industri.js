import * as THREE from 'three';
import { emblem, fence, flags, grow, guardPost, mass, paint, plant, rect, vec, walls, wordmark } from './kit.js';

// OpenStreetMap via OpenFreeMap, written by tools/build_offices.py.
export const plans={
  antamTower:[854.4,13389.0,-0.1069,44.3,32.6,30,[[22.1,-16.3,22.1,16.3,-22.1,16.3,-22.1,-16.3]]],
  antamB:[903.1,13379.5,1.4593,42.7,26.3,5,[[21.4,-13.1,21.3,13.1,-21.4,13.1,-21.3,-13.1]]],
  antamHall:[865.2,13350.7,-0.1489,31.7,28.0,5,[[-15.9,-13.4,15.9,-14.0,15.9,14.0,-15.4,13.9]]],
  dipta_main:[7566.2,1250.5,0.2965,40.8,37.1,5,[[-20.4,-18.6,19.9,-18.6,20.4,18.6,-19.9,18.6]]],
  timah_main:[-277.7,-247.5,-1.4815,27.2,26.3,5,[[-13.0,13.1,-13.6,-13.1,-5.3,-13.0,-5.1,-2.2,0.2,-2.4,-0.3,-9.6,12.1,-9.6,13.6,13.1]]],
  bajaTower:[-375.9,6373.2,0.9516,47.1,31.5,33,[[-22.8,15.8,-23.5,-15.8,23.5,-15.8,23.1,15.1]]],
  pupukTower:[-4897.7,389.4,0.332,50.4,23.9,30,[[-23.1,-11.9,22.1,-11.9,21.9,-5.8,24.9,-5.4,25.2,1.0,22.0,1.1,21.8,7.3,7.3,7.3,7.1,11.6,-8.1,11.9,-7.9,7.7,-22.3,7.7,-22.4,0.8,-25.1,1.1,-25.2,-5.8,-22.8,-5.6]]],
  pupukHall:[-4890.8,410.6,0.3397,50.1,41.9,4,[[-21.8,-14.8,-18.0,-14.7,-17.5,-8.9,-3.7,-9.0,-3.8,-10.3,3.9,-10.7,3.8,-8.8,17.2,-9.1,17.3,-14.7,22.3,-14.8,22.6,-21.0,25.0,-20.7,25.0,18.6,18.8,18.3,19.1,21.0,-18.0,21.0,-18.4,11.4,-24.8,11.7,-25.0,-9.0,-21.9,-9.2]]],
  kaltimTower:[-374.2,123.5,0.1295,36.7,35.4,22,[[5.0,1.1,18.2,0.4,18.4,17.7,-18.1,17.7,-18.4,1.0,-2.2,0.7,-2.2,-17.7,5.0,-17.4]]],
  kaltimBack:[-379.6,88.4,-1.4557,36.6,32.2,5,[[-18.3,16.1,-17.9,-13.1,-1.9,-13.1,-1.5,-16.0,13.3,-16.1,13.6,-13.1,18.3,-13.1,17.9,16.1]]],
  wisma101:[-4295.0,-273.7,-1.0209,32.3,27.4,5,[[-15.7,13.7,-16.1,-13.7,15.7,-13.7,16.1,13.7]]],
  talavera_a:[-3495.6,12200.4,-0.0403,59.4,29.5,92,[[-29.7,-14.7,29.7,-14.2,29.7,14.7,-29.7,14.7]]],
  talavera_b:[-3486.7,12119.7,-0.0392,45.3,26.5,74,[[-22.5,-13.3,22.7,-13.3,22.5,13.3,-22.7,13.3]]],
  bulog_a:[-621.5,6164.9,-0.5565,34.4,23.6,5,[[-17.2,11.7,-16.9,-11.5,17.2,-11.8,17.2,11.8]]],
  bulog_b:[-639.0,6191.7,1.0304,33.0,32.1,55,[[-16.5,-16.1,15.8,-16.1,16.5,16.1,-15.8,16.1]]],
  bulogCorpu_main:[-636.6,6040.2,-0.3289,40.7,33.9,30,[[0.1,-16.9,20.2,-16.9,20.3,11.0,7.2,11.2,6.7,16.9,-20.3,16.8,-19.9,-3.9,0.2,-3.9]]],
  bulogDki_main:[6607.1,-1182.8,-0.5198,40.6,38.6,5,[[-20.3,-19.3,20.1,-19.3,20.3,19.3,-20.1,19.3],[-8.0,-7.3,-7.8,6.1,7.4,6.3,7.7,-7.5]]],
  idFood_main:[-552.5,5627.3,1.0335,43.5,43.1,26,[[-21.7,-3.8,-15.7,-15.6,-10.0,-19.8,-3.5,-21.6,3.4,-21.5,10.2,-19.3,15.2,-15.5,19.4,-9.6,21.7,-3.4,21.7,3.5,19.6,10.3,15.2,15.6,10.0,19.5,3.0,21.6,-9.9,19.6,-15.7,15.5,-19.9,9.6,-21.7,3.1]]],
  idFood_hall:[-532.2,5590.2,0.7952,31.4,19.7,5,[[-15.4,9.8,-15.7,-9.8,15.7,-9.8,15.1,9.8]]],
  kadin_main:[-371.8,5640.7,0.9642,64.6,39.9,169,[[-32.3,-20.0,32.3,-20.0,32.2,4.7,10.5,16.9,-21.1,20.0,-31.8,15.9]]],
  energyTower:[-3160.0,4927.2,-1.1902,66.9,34.7,217,[[-24.0,17.4,-33.4,9.1,-21.5,-14.3,26.7,-17.4,33.4,-5.7,22.3,17.4]]],
  energyPodium:[-3189.3,4907.7,-0.2201,117.0,49.7,5,[[53.8,14.6,32.4,-13.2,6.4,-9.8,4.9,2.6,18.3,22.0,-10.8,24.9,-58.5,-17.0,-50.5,-24.9,-16.5,-5.9,-7.7,-15.7,-3.8,-11.8,5.0,-21.6,35.9,-24.9,58.5,5.7]]],
  energyLobby:[-3152.4,4962.4,-0.0809,39.2,14.2,5,[[9.6,-7.1,19.6,6.3,-11.9,7.1,-19.6,-7.1]]],
  energyHall:[-3179.8,4880.0,0.3239,38.3,35.4,5,[[-15.0,11.2,-19.1,-4.5,19.1,-17.7,19.1,17.7,-2.4,7.4]]],
  perindo_a:[-3878.3,-8881.1,0.1776,50.5,29.9,4,[[-2.5,-0.7,-2.3,14.9,-14.3,14.6,-13.8,-1.5,-25.2,-1.8,-25.2,-14.9,24.8,-14.9,25.2,-0.5]]],
  perindo_b:[-3856.6,-8879.6,-1.3846,40.5,40.1,5,[[7.0,20.0,6.8,-7.2,-19.7,-6.8,-20.2,-13.5,-10.1,-13.4,-10.0,-20.1,9.8,-20.0,9.4,-14.6,20.2,-15.0,20.2,20.1]]],
  pertani_main:[834.3,8430.4,0.1531,89.2,29.3,8,[[44.6,14.6,-44.3,14.6,-44.6,-14.6,44.3,-14.6]]],
  agro_main:[-144.4,5295.6,0.0372,47.5,44.2,59,[[-23.3,-22.1,23.6,-22.1,23.8,22.1,-23.8,22.1]]],
  agro_back:[-139.5,5257.6,0.0304,58.2,9.4,5,[[-28.8,-4.7,28.8,-4.7,29.1,4.7,-29.1,4.7]]],
  perhutani_main:[-249.2,12990.4,-0.5381,19.8,19.4,63,[[9.9,9.7,-5.5,9.3,-9.9,-7.3,1.1,-9.7,1.5,-7.9,9.9,-8.8]]],
  kfPusat_main:[-922.6,-1436.9,-1.5157,48.7,17.2,5,[[-24.4,8.6,-24.0,-8.6,24.4,-7.7,24.3,4.8,19.5,5.1,19.9,8.1]]],
  kftd_main:[75.8,-1528.9,-1.1311,52.8,41.6,8,[[-26.4,20.7,-26.4,-16.7,-22.4,-16.8,-22.5,-20.7,19.2,-20.8,19.8,-5.4,26.4,-5.6,26.3,14.0,21.0,14.2,21.1,20.8]]],
  indofarma_plant:[28189.4,10762.0,-0.164,155.5,100.4,5,[[-77.6,-32.3,-9.0,-32.3,-8.9,-50.2,77.7,-50.2,77.5,50.2,-77.7,50.2]]],
  bki_a:[6404.3,-6031.8,0.0522,45.2,23.6,5,[[-22.6,-11.8,22.6,-11.8,22.6,11.8,-22.6,11.8]]],
  bki_b:[6368.7,-6096.8,-1.5297,57.8,17.8,5,[[-28.5,8.9,-28.9,-8.9,28.9,-8.9,28.8,8.3]]],
  bki_c:[6383.3,-6068.1,0.0432,46.4,36.5,5,[[-23.2,4.7,5.3,4.7,5.7,-18.3,22.9,-18.1,23.2,17.3,-23.2,18.3]]],
  sucofindo_main:[754.5,7800.0,1.5501,85.5,52.1,59,[[34.7,11.3,18.7,11.1,18.9,20.6,15.4,20.6,15.5,23.0,13.1,23.1,13.2,26.0,-13.4,26.0,-13.4,23.0,-15.8,23.1,-15.8,20.7,-18.8,20.8,-19.2,3.0,-42.7,2.8,-42.7,-25.7,4.4,-26.0,4.0,-19.5,42.3,-19.1,42.7,2.3,34.5,2.4]]],
  sucofindo_wing:[715.0,7734.6,1.5024,18.5,18.0,5,[[-1.5,-1.8,-9.2,-1.8,-9.1,-9.0,9.2,-8.5,9.2,8.8,-2.0,9.0,-1.6,6.6,-4.0,6.1,-3.7,2.0,-1.9,1.8]]],
  surveyor_main:[-304.7,6416.0,1.0911,60.5,25.5,74,[[-30.2,-12.7,30.3,-12.7,30.2,12.7,-30.3,12.7]]],
  kbn_main:[10913.7,-3988.2,-1.5708,54.2,32.7,5,[[-27.1,16.3,-27.1,-16.3,27.1,-15.7,27.1,16.3]]],
  balaiPustaka_main:[2979.0,3254.1,0.2807,61.2,51.7,11,[[8.4,16.7,-29.9,16.7,-30.6,-25.8,-11.4,-25.8,-10.8,-2.3,9.7,-2.6,10.1,8.6,30.6,8.4,30.6,25.5,8.3,25.8]]],
  pfn_studio:[3794.6,6052.3,-1.4718,54.5,42.0,4,[[-21.1,1.1,-20.6,-10.2,-27.1,-10.2,-27.2,-21.0,27.2,-20.9,27.2,20.8,4.7,21.0,4.6,-7.7,0.4,-7.5,0.7,1.5]]],
  pfn_hall:[3785.8,6008.0,0.0431,41.0,28.3,5,[[-20.5,-14.2,20.5,-14.2,20.5,13.6,-19.9,14.2]]],
  aneta_main:[-113.0,-1720.8,-1.1142,27.2,25.7,8,[[13.4,12.9,-13.5,12.9,-13.6,-12.3,13.6,-12.9]]],
  aneta_side:[-129.8,-1708.0,-1.1357,18.5,10.9,5,[[-9.0,-5.4,9.3,-5.4,8.7,5.4,0.3,5.4,0.5,3.6,-9.3,3.6]]],
  aneta_mid:[-143.7,-1708.4,-1.122,31.5,13.5,5,[[-15.1,-6.8,15.0,-6.8,15.7,6.8,-15.7,2.8]]],
  dkb_main:[8724.7,-8448.9,-0.0369,64.8,64.3,5,[[-31.8,-32.1,32.4,-32.2,32.4,32.2,9.8,31.8,10.1,-10.1,-9.5,-10.0,-9.2,30.7,-32.4,30.4]]],
  sarinah_main:[-1246.9,725.8,-1.5708,64.8,44.5,55,[[-32.4,22.3,-32.4,-22.3,32.4,-22.3,32.4,21.7]]],
  sarinah_podium:[-1260.6,719.0,-1.5708,90.2,87.3,15,[[-45.1,34.7,-45.1,-43.6,44.5,-43.6,45.1,34.7,14.4,34.7,14.4,43.6,-0.3,43.6,-0.3,34.7]]],
  danareksa_main:[-1135.3,-1.0,-1.5038,53.2,32.7,77,[[26.4,-15.8,26.6,16.3,-26.6,16.3,-26.2,-16.3]]],
  danareksa_back:[-1135.0,61.4,-1.5131,72.2,38.7,30,[[-36.1,-19.3,-13.1,-19.2,-13.3,-14.4,3.8,-14.6,3.6,-11.7,36.1,-11.6,36.1,19.3,-36.0,19.3]]],
  rekind_main:[1183.8,8698.4,0.0338,52.4,49.4,5,[[-26.2,24.7,-25.7,-24.3,-3.7,-24.7,-4.1,2.4,26.2,2.9,26.1,24.7]]],
  peruri_main:[-3868.9,6600.9,-1.5614,63.1,31.6,5,[[-31.4,5.7,18.7,5.6,18.9,-15.8,31.2,-15.7,31.5,15.8,-31.5,15.8]]],
  peruri_a:[-3913.8,6594.6,0.0,57.6,12.4,5,[[-28.2,6.2,-28.8,-6.2,28.8,-6.2,28.8,5.6]]],
  peruri_b:[-3913.8,6578.9,0.0,57.6,18.9,5,[[28.8,-9.4,28.8,9.4,-28.8,9.4,-28.8,-8.8]]],
  peruri_c:[-3897.8,6563.3,0.0079,89.8,12.9,5,[[29.9,6.5,-44.9,6.5,-44.8,1.7,-37.7,1.2,-37.6,-6.5,44.9,-6.4,44.8,3.0,30.0,2.9]]],
  peruri_d:[-3934.6,6625.5,0.0059,100.3,14.8,5,[[49.7,-7.4,50.2,7.3,-36.5,7.4,-36.5,3.9,-50.2,3.8,-50.1,-7.4]]],
  peruri_e:[-3927.5,6646.1,0.0,90.8,18.9,5,[[-45.4,-8.8,45.4,-9.4,45.4,9.4,-45.4,8.8]]],
  indofarma_office:[28243.5,10698.0,-0.13,68.0,17.0,9.0,[[-34.0,8.5,-34.0,-8.5,34.0,-8.5,34.0,8.5]]],
  indofarma_lab:[28312.0,10675.0,1.44,60.0,24.0,9.0,[[-30.0,12.0,-30.0,-12.0,30.0,-12.0,30.0,12.0]]],
  peruri_front:[-3864.0,6594.6,-1.5589,50.4,21.4,5,[[-25.2,10.7,-24.9,-10.1,-10.2,-10.5,-10.3,-5.2,8.6,-4.9,8.7,-10.3,25.2,-10.7,24.9,10.7]]],
};

const drum=new THREE.CylinderGeometry(.5,.5,1,40);
const vaultShape=new THREE.Shape([[-.5,0],...Array.from({length:11},(_,i)=>[-.5+i/10,Math.sqrt(.36-(i/10-.5)**2)/.6]).map(([x,y])=>[x,(y-.553)/.447]),[.5,0]].map(([x,y])=>new THREE.Vector2(x,Math.max(0,y))));
const vault=new THREE.ExtrudeGeometry(vaultShape,{depth:1,bevelEnabled:false}).translate(0,0,-.5);
const prism=new THREE.ExtrudeGeometry(new THREE.Shape([[-.5,0],[.5,0],[0,1]].map(p=>new THREE.Vector2(...p))),{depth:1,bevelEnabled:false}).translate(0,0,-.5);
const tiles={red:0xb4583a,orange:0xc8693f,brown:0x55392f,dark:0x3f3b39,blue:0x2459b5,grey:0x8d8f8c,cream:0xc9bfa6,moss:0x8a9160};
const quarter=Math.PI/2;

// Local heading of a world bearing: 0 south, 90 east, 180 north, -90 west.
const heading=(p,bearing)=>bearing*Math.PI/180-p.angle;

// The wall of an outline that looks most nearly along a heading.
function side(path,yaw){
  let best;
  walls(path,(a,b,len,x,z,angle)=>{
    const fit=Math.cos(angle-yaw),score=fit>.6?len*fit**4:0;
    if(!best||score>best.score)best={score,len,x,z,yaw:angle};
  });
  return best;
}
const at=(f,u,out)=>[f.x+Math.cos(f.yaw)*u+Math.sin(f.yaw)*out,f.z-Math.sin(f.yaw)*u+Math.cos(f.yaw)*out];

// Letters on a wall, with an optional mark to their left.
function sign(k,f,text,y,size,{color='#ffffff',mark,u=0,out=1.1,weight='bold',fascia}={}){
  // A fascia is a solid storey band along the whole wall, part of the facade.
  if(fascia){k.frame(...at(f,0,.3),f.yaw)(fascia,0,y,0,f.len+.8,size*1.6,.9);out=Math.max(out,1.2);}
  const wide=text.length*size*.68,[x,z]=at(f,u+(mark?size*.85:0),out);
  wordmark(k,text,x,y,z,size,f.yaw,color,weight);
  if(mark){const [a,b]=at(f,u-wide/2-size*.45,out-.2);mark(k,a,y,b,size*1.5,f.yaw);}
}
// Sloped roof over any outline: eaves at `over`, top edge pulled in by `inset`.
function hip(k,path,y,h,inset,color,over=.8,cap=color){
  const {m}=k,low=grow(path,over),top=grow(path,-inset),n=low.length;
  m.c.setHex(color);
  for(let i=0;i<n;i++){
    const j=(i+1)%n,s=m.next;
    m.vertex(low[i].x,y,low[i].y);m.vertex(low[j].x,y,low[j].y);m.vertex(top[j].x,y+h,top[j].y);m.vertex(top[i].x,y+h,top[i].y);
    m.indices.push(s,s+2,s+1,s,s+3,s+2);
  }
  mass(k,low,y-.45,y,{style:'plain',wall:0xe9e2d2,roof:color,parapet:0});
  if(inset)mass(k,top,y+h-.25,y+h,{style:'plain',wall:color,roof:cap,parapet:0});
}
// Ridge roof on a rectangle, the ridge along x.
function gable(k,x,z,w,d,y,h,color,yaw=0){k.shape(prism,color,x,y,z,d,h,w,yaw+quarter);}
// Four pitched wings around an open court.
function courtRoof(k,w,d,wing,y,h,color){
  for(const s of [-1,1]){gable(k,0,s*(d-wing)/2,w,wing,y,h,color);gable(k,s*(w-wing)/2,0,d,wing,y,h,color,quarter);}
}
function canopy(k,f,y,w,d,color=paint.white,u=0){
  const [x,z]=at(f,u,d/2+.3),face=k.frame(x,z,f.yaw),lamp=k.frame(x,z,f.yaw,true);
  face(color,0,y,0,w,.6,d);lamp(paint.gold,0,y-.45,0,w*.8,.14,d*.7);
  for(const s of [-1,1])face(color,s*w*.42,y/2,d*.4,.6,y,.6);
}
// Vertical or horizontal strips fixed on one wall.
function bars(k,f,n,y0,y1,{color=paint.white,w=.5,d=.7,span=f.len,u=0}={}){
  const face=k.frame(f.x,f.z,f.yaw),m=k.detail?n:Math.max(2,Math.ceil(n/3));
  for(let i=0;i<m;i++)face(color,u+((i+.5)/m-.5)*span,(y0+y1)/2,d/2,w,y1-y0,d);
}
function shelves(k,f,n,y0,y1,{color=paint.white,h=.35,d=1,span=f.len,u=0}={}){
  const face=k.frame(f.x,f.z,f.yaw),m=k.detail?n:Math.max(2,Math.ceil(n/4));
  for(let i=0;i<m;i++)face(color,u,y0+(i+.5)*(y1-y0)/m,d/2,span,h,d);
}
function pad(k,x,z,y,r,color=0x5d7f5a){
  k.shape(drum,0xd9d7cd,x,y+.3,z,r*2+1.6,.6,r*2+1.6);k.shape(drum,color,x,y+.65,z,r*2,.3,r*2);
  k.box(0xf4f1e6,x-r*.28,y+.95,z,r*.16,.2,r*.9);k.box(0xf4f1e6,x+r*.28,y+.95,z,r*.16,.2,r*.9);k.box(0xf4f1e6,x,y+.95,z,r*.45,.2,r*.16);
}
function trees(k,f,us,out,size=8){for(const u of us){const [x,z]=at(f,u,out);k.tree(x,z,size);}}

// Flat marks, one unit high. Simplified from the companies' own logos.
const arc=(r,a,b,n=14,x=0,y=0)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)];});
const band=(r,q,a,b)=>[...arc(r,a,b),...arc(q,b,a)];
const disc=(r,x=0,y=0)=>arc(r,0,342,19,x,y);
const petal=(turn,r=.5,w=.15)=>{const c=Math.cos(turn*Math.PI/180),s=Math.sin(turn*Math.PI/180);
  return [[0,.04],[w,r*.5],[w*.75,r*.8],[0,r],[-w*.75,r*.8],[-w,r*.5]].map(([x,y])=>[x*c-y*s,x*s+y*c]);};
const mark=(name,rows)=>(k,x,y,z,size,yaw=0)=>emblem(k,'bumn-'+name,rows,x,y,z,size,yaw);
const logo={
  antam:mark('antam',[[0xd9a441,[[-.5,-.4],[-.12,.42],[.12,.42],[.5,-.4],[.24,-.4],[0,.12],[-.24,-.4]]],[0x1f7a4d,[[-.17,-.4],[0,-.03],[.17,-.4]]]]),
  timah:mark('timah',[[0x1c5fa8,disc(.5)],[0xf4f4ef,[[-.3,.3],[.3,.3],[.3,.14],[.08,.14],[.08,-.34],[-.08,-.34],[-.08,.14],[-.3,.14]]]]),
  baja:mark('baja',[[0x1d4f9c,[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],[0xf5f3ec,[[-.34,-.34],[-.34,.34],[-.12,.34],[-.12,.06],[.14,.34],[.38,.34],[.04,0],[.38,-.34],[.14,-.34],[-.12,-.06],[-.12,-.34]]]]),
  pupuk:mark('pupuk',[[0xf08a24,petal(0)],[0xf3b72e,petal(-72)],[0x3f9c4a,petal(-144)],[0x1b75bb,petal(144)],[0x58b8d6,petal(72)]]),
  kaltim:mark('kaltim',[[0xf08a24,[[-.45,-.38],[0,.5],[.45,-.38]]],[0x17499a,[[-.3,-.38],[0,.2],[.3,-.38]]],[0xf7f5ee,[[-.12,-.38],[0,-.12],[.12,-.38]]]]),
  bulog:mark('bulog',[[0x1b4f9f,band(.5,.36,-60,240)],[0xf2a51f,petal(0,.42,.13)],[0xf2a51f,petal(50,.36,.1)],[0xf2a51f,petal(-50,.36,.1)]]),
  food:mark('food',[[0x3d9b46,band(.5,.3,60,360)],[0xf08a24,[[.02,.02],[.4,.42],[.1,.5],[0,.3]]]]),
  bara:mark('bara',[[0xd22b2f,[[-.5,-.38],[0,.5],[.5,-.38],[.2,-.38],[0,-.02],[-.2,-.38]]],[0x2b2f33,[[-.14,-.38],[0,-.13],[.14,-.38]]]]),
  mind:mark('mind',[[0xe2a53a,[[-.5,-.35],[-.5,.35],[-.3,.35],[0,-.02],[.3,.35],[.5,.35],[.5,-.35],[.3,-.35],[.3,.06],[0,-.3],[-.3,.06],[-.3,-.35]]]]),
  ikan:mark('ikan',[[0x1b67ad,[[-.5,.2],[-.3,0],[-.5,-.2],[-.2,-.08],[.1,-.24],[.5,0],[.1,.24],[-.2,.08]]],[0xf5f3ec,disc(.05,.24,.05)]]),
  padi:mark('padi',[[0x2f8b45,band(.5,.4,-80,260)],[0xf2b632,petal(0,.4,.11)],[0xf2b632,petal(120,.34,.1)],[0xf2b632,petal(-120,.34,.1)]]),
  kebun:mark('kebun',[[0x2a8f47,petal(35,.55,.2)],[0x8cc152,petal(-35,.55,.2)],[0xf0a62b,[[-.3,-.12],[.3,-.12],[.12,-.36],[-.12,-.36]]]]),
  hutan:mark('hutan',[[0x1f7a3f,[[0,.5],[.4,0],[.18,0],[.45,-.32],[.08,-.32],[.08,-.5],[-.08,-.5],[-.08,-.32],[-.45,-.32],[-.18,0],[-.4,0]]]]),
  farma:mark('farma',[[0xf08a24,band(.5,.38,0,180)],[0xf08a24,arc(.3,0,180)],[0x17499a,[[-.5,-.06],[.5,-.06],[.5,-.16],[-.5,-.16]]],[0x17499a,[[-.36,-.24],[.36,-.24],[.36,-.33],[-.36,-.33]]]]),
  indo:mark('indo',[[0x1a56a5,disc(.5)],[0xf5f3ec,[[-.1,.34],[.1,.34],[.1,.1],[.34,.1],[.34,-.1],[.1,-.1],[.1,-.34],[-.1,-.34],[-.1,-.1],[-.34,-.1],[-.34,.1],[-.1,.1]]]]),
  kapal:mark('kapal',[[0x1c4c94,band(.5,.42,0,359)],[0x1c4c94,[[-.05,.32],[.05,.32],[.05,-.14],[.24,0],[.28,-.14],[0,-.34],[-.28,-.14],[-.24,0],[-.05,-.14]]]]),
  suco:mark('suco',[[0x1456a8,band(.5,.26,20,200)],[0x35a4d8,band(.5,.26,205,375)]]),
  survei:mark('survei',[[0x1763a9,[[-.5,-.4],[-.06,.42],[.06,.2],[-.2,-.4]]],[0xe33b34,[[.5,-.4],[.06,.42],[-.02,.1],[.2,-.4]]]]),
  kbn:mark('kbn',[[0x1b64ab,[[-.5,-.4],[-.5,.4],[-.18,.4],[-.18,-.4]]],[0x3f9c4a,[[-.14,0],[.24,.4],[.5,.4],[.12,0]]],[0xf08a24,[[-.14,0],[.12,0],[.5,-.4],[.24,-.4]]]]),
  buku:mark('buku',[[0xc3312f,[[-.5,.3],[-.03,.16],[-.03,-.4],[-.5,-.24]]],[0x2b4f8f,[[.5,.3],[.03,.16],[.03,-.4],[.5,-.24]]]]),
  film:mark('film',[[0xc92f35,disc(.5)],[0xf5f3ec,disc(.12)],...[0,72,144,216,288].map(a=>[0xf5f3ec,disc(.1,.3*Math.cos(a*Math.PI/180),.3*Math.sin(a*Math.PI/180))])]),
  uang:mark('uang',[[0xc79a3a,band(.5,.36,0,359)],[0xb42d30,petal(0,.3,.12)],[0xb42d30,petal(120,.3,.12)],[0xb42d30,petal(-120,.3,.12)]]),
  dana:mark('dana',[[0x1d3f7f,[[-.42,-.45],[-.42,.45],[-.05,.45],[-.05,.22],[-.2,.22],[-.2,-.45]]],[0xd9a441,[[.42,.45],[.42,-.45],[.05,-.45],[.05,-.22],[.2,-.22],[.2,.45]]]]),
  rekind:mark('rekind',[[0x1d4f9c,[[-.45,-.45],[-.45,.45],[.2,.45],[.45,.2],[.12,.02],[.45,-.45],[.12,-.45],[-.16,-.02],[-.16,-.45]]]])
};

function antam(k,p){
  const {antamB:b,antamHall:hall}=p.parts,south=heading(p,0),f=side(p.path,south);
  // Tower A: dark window grid under a steep brown tiled front with pale corner piers.
  mass(k,p.path,0,25,{style:'grid',wall:0xe6e0d3,glass:0x35505c,trim:0xe9e4d8,floor:3.7,bay:3.7,parapet:0});
  hip(k,p.path,25.6,7,7,tiles.brown,1.1,0xb9b4a8);
  for(const s of [-1,1])for(const t of [-1,1])k.box(0xf0ece2,s*20.6,28,t*14.8,3.6,8,3.6);
  plant(k,0,-3,32.6,15,8);
  canopy(k,f,5,14,7);sign(k,f,'ANTAM',22.2,3.6,{color:'#e2b04a',mark:logo.antam,out:1.5});
  mass(k,hall,0,8,{style:'punched',wall:0xe9e2d4,glass:0x44606a});hip(k,hall,8.4,5,12,tiles.brown,1.2);
  // Tower B: sixteen glazed floors.
  mass(k,grow(b,1),0,9,{style:'grid',wall:0xe9e6de,glass:paint.darkGlass,trim:0xf1eee6,bay:6,floor:4.5});
  mass(k,b,9,68,{style:'curtain',glass:0x4d7280,trim:0xcdd5d6,floor:3.8,bay:3.4,roof:0x6f7a72,parapet:0});
  mass(k,grow(b,.5),68,70.6,{style:'plain',wall:0xeceae3,roof:0x77806f});
  const c=side(b,south),e=side(b,heading(p,-90));
  bars(k,e,2,9,68,{color:0xeceae3,w:3,d:.7,span:e.len*1.6});
  sign(k,c,'ANTAM',64,4,{color:'#f0c668',mark:logo.antam});sign(k,e,'ANTAM',64,4.4,{color:'#f0c668',mark:logo.antam});
  const [x,z]=[b.reduce((s,q)=>s+q.x,0)/b.length,b.reduce((s,q)=>s+q.y,0)/b.length];
  plant(k,x,z,70.6,9,14);
  flags(k,...at(f,-13,11),3,11,f.yaw);trees(k,f,[-22,20,28],14);
}

function dipta(k,p){
  // Two storeys around a small court, under one large red tiled roof.
  const s=40.4,d=37.2;
  mass(k,p.path,0,7.6,{style:'punched',wall:0xf0e7d6,glass:0x4b6670,trim:0xd9cbb2,floor:3.8,bay:3.4,parapet:0,roof:0x84654f});
  courtRoof(k,s+2.4,d+2.4,16.6,7.7,5.6,tiles.red);
  const f=side(p.path,heading(p,20));
  canopy(k,f,5.2,12,8,0xf4efe4);
  const [x,z]=at(f,0,4.4);gable(k,x,z,9.2,13,5.5,2.4,tiles.red,f.yaw+quarter);
  sign(k,f,'LOGAM MULIA',4.4,1.5,{color:'#b88419',mark:logo.antam,out:8.8,u:.5});
  plant(k,-6,-11,10.4,5,4);
  flags(k,...at(f,14,12),3,9,f.yaw);trees(k,f,[-20,-14],10,7);
}

function timah(k,p){
  // Garden villa of the colonial quarter, white walls and dark clay tiles.
  mass(k,p.path,0,1,{style:'plain',wall:0x9a9489,parapet:0});
  mass(k,grow(p.path,-.3),1,6.4,{style:'punched',wall:0xf4f0e6,glass:0x3f5a5c,trim:0xd9d2c2,floor:5.4,bay:3.2,parapet:0});
  hip(k,p.path,6.6,5.2,5.4,tiles.brown,1.5);
  const f=side(p.path,heading(p,-90)),face=k.frame(f.x,f.z,f.yaw);
  face(0xf4f0e6,0,3.1,2.4,10,5.4,4.6);face(0x3f5a5c,0,2.7,4.75,6,3.8,.2);
  const [x,z]=at(f,0,2.4);gable(k,x,z,6.6,11.6,6,3.2,tiles.brown,f.yaw+quarter);
  sign(k,f,'PT TIMAH',5.3,.95,{color:'#1c5fa8',mark:logo.timah,out:5});
  flags(k,...at(f,-10,11),3,9,f.yaw);trees(k,f,[7,13],12,8);
}

function baja(k,p){
  // Nine dark floors with deep cream sun shelves and chamfered corners.
  const cut=vec([[-19,16.2],[19,16.2],[19,11],[23.6,11],[23.6,-11],[19,-11],[19,-16.2],[-19,-16.2],[-19,-11],[-23.6,-11],[-23.6,11],[-19,11]]);
  mass(k,grow(cut,-1.4),0,6,{style:'curtain',glass:paint.darkGlass,trim:0x9a8d77,parapet:0,floor:6});
  mass(k,cut,6,37,{style:'plain',wall:0x2c3f48,glass:0x2c3f48,parapet:0});
  mass(k,grow(cut,.1),6,37,{style:'band',wall:0xddd2b8,glass:0x33505c,floor:3.9,parapet:1.3,roof:0xd2c8b0});
  for(const s of [-1,1]){k.box(0xe6dcc4,s*19.2,22,s*13.6,3,34,3);k.box(0xe6dcc4,-s*19.2,22,s*13.6,3,34,3);}
  plant(k,-2,-1,37.4,13,9);k.box(0xd9cfb8,14,39,0,7,3.4,8);
  const f=side(p.path,heading(p,-28)),g=side(p.path,heading(p,60));
  canopy(k,f,5.4,15,8,0xe6dcc4);
  for(const w of [f,g]){const h=k.frame(...at(w,0,.4),w.yaw);h(0xe6dcc4,0,34.4,0,w.len*.72,4.6,.8);sign(k,w,'KRAKATAU STEEL',34.5,2.5,{color:'#1d4f9c',mark:logo.baja,out:1.1});}
  flags(k,...at(f,-11,13),3,11,f.yaw);trees(k,f,[14,-20],12);
}

function pupuk(k,p){
  // 1980 office of eight dark glass floors, with stepped ends and a low hall.
  const {pupukHall:hall}=p.parts;
  mass(k,p.path,0,5,{style:'grid',wall:0xd9d5c8,glass:paint.darkGlass,trim:0xe5e1d4,floor:5,bay:5,parapet:0});
  mass(k,grow(p.path,.25),5,33,{style:'band',wall:0xe2ded0,glass:0x2f4c5a,floor:3.6,roof:tiles.moss,parapet:1.2});
  for(const [x,z,w] of [[-13,-1,9],[12,-2,13]])k.box(0xc9c5b6,x,34.8,z,w,3.4,9);
  plant(k,0,-2,33,9,7);
  mass(k,hall,0,9,{style:'band',wall:0xe2ded0,glass:0x3c5964,floor:4.5,roof:tiles.moss});
  const mid=hall.reduce((s,q)=>[s[0]+q.x/hall.length,s[1]+q.y/hall.length],[0,0]);
  k.box(0x9aa070,mid[0]+1,10,mid[1]+5,36,1.6,24);
  const north=side(p.path,heading(p,180)),south=side(p.path,heading(p,0));
  for(const f of [north,south]){const [x,z]=at(f,0,.3),face=k.frame(x,z,f.yaw);face(0xefece0,0,30.6,0,Math.min(f.len,34),4.4,.7);sign(k,f,'PUPUK INDONESIA',30.7,f===south?1.7:2.3,{color:'#1b75bb',mark:logo.pupuk,out:1});}
  const f=side(hall,heading(p,0));canopy(k,f,5,12,5,0xefece0);
  trees(k,f,[-14,14],9);
}

function kaltim(k,p){
  // Two blocks with shallow vaulted roofs, joined by a glazed bridge.
  const {kaltimBack:back}=p.parts,body=rect(.1,9.4,36.4,16.6);
  mass(k,rect(1.4,-8.4,6.8,18.4),0,13,{style:'curtain',wall:paint.white,glass:0x4c7280,floor:4.3});
  mass(k,body,0,21,{style:'band',wall:0xe9e2d3,glass:0x3b5a66,floor:3.5,parapet:0});
  k.shape(vault,0xb7a78d,.1,21,8.6,33,3.4,14.4);
  for(const s of [-1,1])k.box(0xf5f2ea,s*18.4+.1,12.2,9.4,1.6,24.4,18.6);
  k.box(0xf5f2ea,.1,21.8,18.2,36,1.6,1);
  mass(k,back,0,15,{style:'band',wall:0xe9e2d3,glass:0x3f5e69,floor:3.75});
  let [x,z]=back.reduce((s,q)=>[s[0]+q.x/back.length,s[1]+q.y/back.length],[0,0]);
  k.shape(vault,0xb7a78d,x-2,15.3,z+1,24,3.4,29);
  const f=side(body,0);
  sign(k,f,'PUPUK KALTIM',18.4,2.5,{color:'#17499a',mark:logo.kaltim,fascia:0xf5f2ea});
  canopy(k,f,4.8,13,6,0xf5f2ea);
  for(const u of [-14,14]){[x,z]=at(f,u,6);k.box(0x7a9a59,x,.4,z,7,.6,4);k.tree(x,z,7);}
}

function wisma(k,p){
  // Five floors on the corner of Slipi and Tomang, dark glass on the toll road side.
  mass(k,p.path,0,18.5,{style:'band',wall:0xe4dfd2,glass:0x3d5a63,floor:3.7,roof:0x757f69,parapet:1.2});
  const west=side(p.path,heading(p,-60)),south=side(p.path,heading(p,30));
  k.frame(...at(west,0,.5),west.yaw)(0x2b4552,0,10.8,0,west.len-3,14.6,.8);
  shelves(k,west,4,3.6,18.4,{color:0xd9d4c6,d:1.3,h:.3});
  k.box(0xbeb39c,3,20.6,2,14,3.2,7);k.box(0xf2f0ea,3,20.8,-4.4,14,3.6,5);k.box(0xf2f0ea,-8,20,6,4,2.4,3);
  sign(k,west,'WISMA 101 PUSRI',16.6,1.7,{color:'#ffffff',mark:logo.pupuk,out:1.6});
  sign(k,south,'PUPUK INDONESIA LOGISTIK',16.9,1.15,{color:'#1b75bb',out:.6});
  canopy(k,south,4.6,11,5,0xf0ece1);trees(k,south,[-12,-7,9,14],8,7);
}

function talavera(k,p){
  const {talavera_b:b}=p.parts,a=p.path,south=heading(p,0);
  mass(k,grow(a,1),0,10,{style:'curtain',glass:0x55757e,trim:0xdfe2e0,floor:5,bay:4,parapet:0});
  mass(k,a,10,97,{style:'curtain',glass:0x3c5c68,trim:0xb7c2c4,floor:3.8,bay:3,parapet:0,roof:0xb3b1a7});
  // A ribbed pale face to the toll road between two dark blades.
  const f=side(a,south);
  shelves(k,f,23,10,97,{color:0xd5d6d0,h:.8,d:.9,span:f.len*.62,u:f.len*.16});
  for(const [x,h] of [[-27.4,101],[-9,98.5],[28.2,103]])k.box(0xe5e6e1,x,h/2,0,2.4,h,30.4);
  plant(k,6,-2,97,16,12);k.box(0xd3d5cf,-18,98.6,0,14,3.2,14);
  sign(k,f,'TALAVERA',92,4.2,{u:8,out:1.3});
  canopy(k,f,6.4,20,8);
  // Talavera Suites, home of Solusi Bangun Indonesia, with a roof helipad.
  const mid=b.reduce((s,q)=>[s[0]+q.x/4,s[1]+q.y/4],[0,0]);
  mass(k,grow(b,.8),0,9,{style:'grid',wall:0xe9e7e0,glass:0x45656f,trim:0xf0eee7,bay:5.5,floor:4.5});
  mass(k,b,9,76,{style:'band',wall:0xdfe0db,glass:0x3f5f6a,floor:3.8,roof:0xbab8ae});
  pad(k,mid[0]+8,mid[1],76.4,8.6,0x7f9a44);plant(k,mid[0]-13,mid[1],76.2,10,12);
  const g=side(b,south),h=side(b,heading(p,-90));
  k.frame(...at(g,0,.4),g.yaw)(0xf0eee7,0,72.4,0,31,4.4,.8);sign(k,g,'SOLUSI BANGUN INDONESIA',72.4,1.8,{color:'#c8252c',out:1});
  bars(k,h,2,9,76,{color:0xf0eee7,w:2.4,d:.8,span:h.len*1.7});
}

function bulog(k,p){
  // Square fifteen-storey block of white concrete blades and its low wing.
  const {bulog_a:wing}=p.parts;
  mass(k,grow(p.path,-1.6),0,7,{style:'curtain',glass:paint.darkGlass,trim:0xb9b7ae,floor:7,parapet:0});
  mass(k,p.path,7,54,{style:'fins',wall:0xd9d6cb,glass:0x39545f,trim:0xf0eee6,floor:3.8,bay:3.2,roof:0xaaa69a,parapet:0});
  mass(k,grow(p.path,.7),54,58.2,{style:'plain',wall:0xe9e6dc,roof:0xb1ada1,parapet:1});
  walls(p.path,(a,b,len,x,z,yaw)=>{const face=k.frame(x,z,yaw);for(const s of [-1,1])face(0xe9e6dc,s*(len/2-1.4),29,.5,3,50,1.2);});
  k.box(0xc4c0b3,0,60.4,0,15,4.4,14);k.box(0x7d868a,0,62.9,0,16,.5,15);plant(k,9,8,58.4,7,6);
  for(const b of [-28,60,150,-120]){const f=side(p.path,heading(p,b));sign(k,f,'BULOG',56.2,3,{color:'#1b4f9f',mark:logo.bulog,out:1.3});}
  mass(k,wing,0,13,{style:'fins',wall:0xe6e3d8,glass:0x456570,trim:0xf2f0e8,floor:4.3,bay:3.4,roof:0xc6c2b6});
  const [x,z]=wing.reduce((s,q)=>[s[0]+q.x/4,s[1]+q.y/4],[0,0]);
  k.box(0x4fa9ab,x,13.8,z,15,.5,24);
  const f=side(p.path,heading(p,-28));canopy(k,f,5.6,15,9,0xf0eee6);
  flags(k,...at(f,-12,15),3,12,f.yaw);trees(k,f,[-4,13,20],20);
}

function corpu(k,p){
  mass(k,p.path,0,4.4,{style:'curtain',glass:paint.darkGlass,trim:0xd9d5ca,floor:4.4,parapet:0});
  mass(k,grow(p.path,.2),4.4,31,{style:'band',wall:0xddd6c6,glass:0x3a5560,floor:3.8,roof:0xbcb39f,parapet:1.2});
  k.box(0xefece3,12,33.4,-5,15,5,17);k.box(0xc9bfa9,-9,33,4,17,2.6,14);k.box(0x8f8b80,-9,34.4,4,18,.4,15);
  const e=side(p.path,heading(p,80));
  k.frame(...at(e,0,.4),e.yaw)(0xf1eee5,-10.4,18,0,3.2,28,1);
  sign(k,e,'BULOG CORPU',28.8,2.2,{color:'#1b4f9f',mark:logo.bulog,fascia:0xf1eee5,u:1});
  
  canopy(k,e,4.2,10,6,0xf1eee5);trees(k,e,[-13,13],9);
}

function bulogDki(k,p){
  // Three storeys around a planted court on the Kelapa Gading warehouse grounds.
  const opts={style:'band',wall:0xeae4d6,glass:0x48636d,floor:4,roof:0xb9b3a5,parapet:0};
  for(const s of [-1,1]){mass(k,rect(0,s*13.2,40.4,12.4),0,12,opts);mass(k,rect(s*14,0,12.4,13.9),0,12,opts);}
  walls(p.path,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0xd9d2c2,0,12.4,0,len+.6,1.2,.8));
  k.box(0x9d4a37,0,.3,0,15.4,.3,13.4);k.tree(-3,1,8);k.tree(4,-2,7);
  k.box(0xf2efe7,15,14,-14,7,3.4,7);
  const f=side(p.path,heading(p,60)),g=side(p.path,heading(p,-30));
  sign(k,f,'BULOG',10.4,2.6,{color:'#1b4f9f',mark:logo.bulog,fascia:0xf5f2e9});sign(k,g,'KANWIL JAKARTA DAN BANTEN',10.4,1.6,{color:'#1b4f9f',fascia:0xf5f2e9});
  canopy(k,f,4.4,11,6,0xf2efe7);flags(k,...at(f,-13,9),3,9,f.yaw);trees(k,f,[14],8);
}

function food(k,p){
  // A round glass drum whose floors step back towards the garden in the south.
  const {idFood_hall:hall}=p.parts,south=heading(p,-8),r=21.6;
  const ring=(radius,shift,n=k.detail?44:22)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return new THREE.Vector2(Math.sin(a)*radius-Math.sin(south)*shift,Math.cos(a)*radius-Math.cos(south)*shift);});
  const glassy={style:'band',wall:0xe9e8e2,glass:0x527b88,parapet:.8,roof:0x9fa7a3,floor:4,bay:1.6};
  mass(k,ring(r,0),0,12,glassy);
  for(const [i,shift] of [2.4,4.8,7.4,10].entries())mass(k,ring(r-shift*.98,shift),12+i*4,16+i*4,{...glassy,floor:4});
  // Dark crescent of the full height back wall with a white crown.
  const back=ring(r,0).map((q,i,a)=>[q,Math.cos(i/a.length*Math.PI*2-south)]).filter(([,c])=>c<.12).map(([q])=>q),seam=back.findIndex((q,i)=>i&&q.distanceTo(back[i-1])>r*.6);
  const line=seam>0?[...back.slice(seam),...back.slice(0,seam)]:back;
  for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i],len=a.distanceTo(b),face=k.frame((a.x+b.x)/2,(a.y+b.y)/2,Math.atan2(a.x+b.x,a.y+b.y));
    face(0x3d5a65,0,22,-.2,len+.2,20,.8);face(0xf4f2ec,0,33.2,-.2,len+.3,2.6,1.4);
    if(k.detail)for(let y=16;y<32;y+=4)face(0xe9e8e2,0,y,0,len+.2,.6,1);}
  const [cx,cz]=[-Math.sin(south)*10,-Math.cos(south)*10];
  k.shape(drum,0xe9e8e2,cx,33,cz,13,8,13);k.shape(drum,0x8a918d,cx,37.2,cz,11.4,.6,11.4);
  mass(k,hall,0,8,{style:'fins',wall:0xefece4,glass:0x4b6a74,trim:0xf5f3ec,floor:8,bay:5,roof:0xcfccc2});
  const f={x:Math.sin(south)*r,z:Math.cos(south)*r,yaw:south,len:20};
  k.frame(...at(f,0,-.1),f.yaw)(0xf4f2ec,0,14.4,0,19,4.2,.7);sign(k,f,'ID FOOD',14.4,3.1,{color:'#2f8a3b',mark:logo.food,out:.5});
  wordmark(k,'RNI',cx+Math.sin(south)*6.8,34.6,cz+Math.cos(south)*6.8,3,south,'#1d4f9c');
  canopy(k,f,4.6,16,6,0xf4f2ec);trees(k,f,[-15,15],6,7);
}

function kadin(k,p){
  // Dark curved glass towards Rasuna Said, a blue helipad mark on the roof.
  mass(k,grow(p.path,.8),0,10,{style:'curtain',glass:0x2f4a55,trim:0x9aa7ab,floor:5,bay:4,parapet:0});
  mass(k,p.path,10,132,{style:'curtain',wall:0x9fb0b5,glass:0x2c4a58,trim:0x577079,floor:4,bay:3.2,roof:0xbab7aa,parapet:0});
  const back=side(p.path,heading(p,-125)),front=side(p.path,heading(p,75));
  // A pale slab rises behind the curve and closes the top.
  mass(k,grow(p.path,-2.2),132,137,{style:'band',wall:0xd6d8d2,glass:0x2c4a58,roof:0xc3c0b3,floor:5});
  for(const x of [-32,32])k.box(0xc9cdc8,x*.985,70,-7.5,1.6,136,24);
  plant(k,-9,-4,137.4,20,12);k.box(0x2f63b8,20,137.6,-4,14,.5,14);k.box(0xf4f1e6,20,137.95,-4,9,.2,2);
  bars(k,back,7,10,132,{color:0xb9c1c0,w:1.1,d:.6});
  sign(k,front,'MENARA KADIN',128,4.6,{out:.9});sign(k,back,'MENARA KADIN',128,5.4,{out:1.2});
  sign(k,front,'BUKIT ASAM',7.6,1.9,{color:'#ffffff',mark:logo.bara,out:1.6});
  canopy(k,front,5.4,16,6,0xd9dcd8);
}

function energy(k,p){
  // The faceted tower leans its cut corners in as it rises (43 floors, 217 m).
  const {energyPodium:podium,energyLobby:lobby,energyHall:hall}=p.parts,{m}=k;
  const cuts=[9,50,100,152,206],rings=cuts.map((y,j)=>grow(p.path,0).map((q,i)=>q.clone().multiplyScalar(1-j*.012-((i+j)%2)*(j?.055:0)))),n=rings[0].length;
  mass(k,grow(p.path,.2),0,9,{style:'curtain',glass:0x4d707d,trim:0xc6d0d2,floor:9,bay:4,parapet:0});
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
    const h=(i+1)%n,a=rings[j][i],b=rings[j][h],c=rings[j+1][h],d=rings[j+1][i],s=m.next,y0=cuts[j],y1=cuts[j+1];
    const u=a.distanceTo(b)/3,v=(y1-y0)/4.6;
    m.c.setHex((i+j)%2?0x4a7288:0x2c4a5e);
    m.vertex(a.x,y0,a.y,0,0,1);m.vertex(b.x,y0,b.y,u,0,1);m.vertex(c.x,y1,c.y,u,v,1);m.vertex(d.x,y1,d.y,0,v,1);
    m.indices.push(s,s+2,s+1,s,s+3,s+2);
    if(k.detail){
      const rise=(y1-y0)/11.5,steps=Math.round(rise);
      for(let q=0;q<=steps;q++){const t=q/steps,g=a.clone().lerp(d,t),e=b.clone().lerp(c,t),len=g.distanceTo(e);
        k.frame((g.x+e.x)/2,(g.y+e.y)/2,Math.atan2(e.y-g.y,g.x-e.x))(0x8ea4ad,0,y0+(y1-y0)*t,0,len,.35,.5);}
    }
    k.beam(0xc3d0d4,[a.x,y0,a.y],[d.x,y1,d.y],.5);
    k.beam(0x9fb1b8,[a.x,y0,a.y],[b.x,y0,b.y],.4);
  }
  mass(k,grow(rings[4],-.6),206,212,{style:'curtain',glass:0x5c8190,trim:0xb9c7cb,floor:6,bay:4,roof:0x8c9698});
  plant(k,0,0,212,24,12);
  // The low glass skirts of the shops and the hall around its foot.
  mass(k,podium,0,8,{style:'curtain',glass:0x597a84,trim:0xd6dbd9,floor:4,bay:4,roof:0x74827f});
  mass(k,hall,0,17,{style:'plain',wall:0xe9e7e0,roof:0xeeece5});
  mass(k,lobby,0,11,{style:'curtain',glass:0x86aab0,trim:0xe6eae8,floor:5.5,bay:3,roof:0x9ab4b6});
  const f=side(lobby,heading(p,0));
  sign(k,f,'THE ENERGY',8.6,2,{out:.7});sign(k,f,'MIND ID',5.2,1.5,{color:'#ffd18a',mark:logo.mind,out:.7});
}

function perindo(k,p){
  const {perindo_b:b}=p.parts,f=side(p.path,heading(p,170));
  mass(k,p.path,0,8,{style:'band',wall:0xf0ede4,glass:0x426270,floor:4,roof:0xc9c7bd});
  mass(k,b,0,4.6,{style:'punched',wall:0xeae5d8,glass:0x4a6670,parapet:0});hip(k,b,4.9,3,4.4,tiles.dark,1);
  k.box(0x2f6fae,6,9.4,-8,16,2.2,8);k.box(0xf4f2ec,-18,9.6,-8,10,2.6,9);
  k.frame(...at(f,0,.3),f.yaw)(0x1f64a8,0,7.2,0,f.len+.4,1.8,.5);
  sign(k,f,'PERIKANAN INDONESIA',7.2,1.25,{mark:null,out:.8});logo.ikan(k,...(([x,z])=>[x,5.2,z])(at(f,0,.4)),2.4,f.yaw);
  canopy(k,f,3.6,10,5,0xf4f2ec);flags(k,...at(f,-12,9),3,9,f.yaw);trees(k,f,[-20,12,19],11,7);
}

function pertani(k,p){
  // Long three-storey slab with a pale metal roof and a car park to the north.
  mass(k,p.path,0,11.6,{style:'band',wall:0xefece2,glass:0x3f5d66,floor:3.85,roof:0xa9aca6,parapet:1});
  const n=side(p.path,heading(p,180)),e=side(p.path,heading(p,95)),s=side(p.path,heading(p,0));
  k.box(0xcac8c1,-4,13,0,66,2.4,18);k.box(0xa8aaa5,-4,14.4,0,67,.4,8);
  if(k.detail)for(let i=0;i<8;i++)k.box(0xe4e3dc,-32+i*8,14.7,6,1.4,.5,1.4);
  for(const [x,z] of [[36,-7],[36,7],[-41,0]])k.box(0xd9d7cd,x,13.2,z,10-(x<0?4:0),3,8);
  for(const f of [n,s])bars(k,f,23,.4,11.4,{color:0xf7f5ee,w:.55,d:.9});
  k.frame(...at(n,-20,.6),n.yaw)(0x2f8b45,0,9.8,0,30,2.6,1);
  sign(k,n,'GRAHA GABAH',9.8,1.8,{u:-20,out:1.4,mark:logo.padi});sign(k,e,'SANG HYANG SERI',9.6,1.6,{color:'#2f8b45',out:.7});
  canopy(k,n,4.4,14,7,0xf7f5ee);flags(k,...at(n,12,12),3,10,n.yaw);trees(k,n,[-38,-30,28,37],10,7);
}

function agro(k,p){
  // Sixteen floors behind ranks of level sun louvres; terraces step down behind.
  const {agro_back:back}=p.parts;
  mass(k,grow(p.path,-.8),0,8,{style:'curtain',glass:paint.darkGlass,trim:0xc6c1b2,floor:8,bay:4,parapet:0});
  mass(k,p.path,8,57,{style:'curtain',glass:0x35505a,trim:0x7f8d8d,floor:3.5,bay:3.6,roof:0xaaa695,parapet:1});
  for(const b of [0,90,180,-90]){const f=side(p.path,heading(p,b));shelves(k,f,14,8,57,{color:0xd8d3c3,h:.55,d:1.3,span:f.len-5});for(const s of [-1,1])k.frame(f.x,f.z,f.yaw)(0xe6e1d2,s*(f.len/2-1.4),32.8,.5,2.8,49.6,1.4);}
  mass(k,rect(0,-26.6,34,7.5),0,38,{style:'plain',wall:0xd5cfbd,roof:0xb1ac9b});
  mass(k,rect(18.6,-26.4,4,7),0,61,{style:'plain',wall:0xe6e1d2});
  mass(k,back,0,12,{style:'band',wall:0xe0dbcb,glass:0x4b636b,floor:4,roof:0x9b9787});
  plant(k,-6,-6,57,18,14);k.box(0xd5cfbd,12,59,8,10,3.6,10);
  const w=side(p.path,heading(p,-90)),s=side(p.path,heading(p,0));
  for(const f of [w,s]){k.frame(...at(f,0,1),f.yaw)(0xe6e1d2,0,54,0,f.len*.8,4.6,.8);sign(k,f,'PLAZA AGRO',54,2.8,{color:'#2a7d3f',mark:logo.kebun,out:1.6});}
  sign(k,w,'HOLDING PERKEBUNAN NUSANTARA',9.2,1.4,{color:'#ffffff',out:1.7});canopy(k,w,6,14,7,0xe6e1d2);
}

function perhutani(k,p){
  // Slim glass tower: a dark prow to the road and louvred flank to the east.
  mass(k,p.path,0,62,{style:'curtain',glass:0x29424c,trim:0x546a70,floor:3.65,bay:2.8,parapet:0,roof:0x8f9490});
  const e=side(p.path,heading(p,60)),s=side(p.path,heading(p,-28)),w=side(p.path,heading(p,-105));
  shelves(k,e,17,3,62,{color:0xdcd9cc,h:.8,d:1.5,span:e.len+.6});
  walls(p.path,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0xf1eee6,0,63.6,0,len+.7,3.8,.7));
  k.box(0x4c6f9b,-1,63.4,-1,6,2.4,5);plant(k,3,3,62.2,5,5);
  // Curved white entrance wing with the drop-off garden.
  const [x,z]=at(e,2,9);
  for(let i=0;i<9;i++){const a=e.yaw-1.25+i*.31;k.frame(x+Math.sin(a)*8.6,z+Math.cos(a)*8.6,a)(0xf1eee6,0,i<5?5.2:2.2,0,2.9,.7,2.6);if(i<5&&i%2===0)k.box(0xd9d5c8,x+Math.sin(a)*9,2.6,z+Math.cos(a)*9,.5,5,.5);}
  k.shape(drum,0x6f934f,x,.35,z,8,.5,8);k.tree(x,z,6);
  sign(k,s,'PERHUTANI',58,2.1,{mark:logo.hutan,out:.7});sign(k,w,'PERHUTANI',58,2.1,{mark:logo.hutan,out:.7});
  canopy(k,s,4.4,9,4,0xf1eee6);
}

function farmaPusat(k,p){
  // Old pharmacy house on Jalan Veteran: brown roofs with four cross gables.
  mass(k,p.path,0,8.4,{style:'punched',wall:0xf3eee2,glass:0x3f5b62,trim:0xd6ccb8,floor:4.2,bay:3,parapet:0});
  hip(k,p.path,8.7,5,7.4,tiles.brown,1);
  for(const u of [-15,-4,7])gable(k,u,4.6,9.6,8.4,8.8,5.2,0x5e4035,quarter);
  const f=side(p.path,heading(p,180)),face=k.frame(f.x,f.z,f.yaw);
  face(0xf7f3e9,0,5.4,1.4,13,10.8,2.8);face(0x3f5b62,0,5,2.85,8,5.6,.2);
  const [x,z]=at(f,0,1.2);gable(k,x,z,4.2,14.4,10.8,4,tiles.brown,f.yaw+quarter);
  sign(k,f,'KIMIA FARMA',9.5,1.35,{color:'#17499a',mark:logo.farma,out:3.1});
  flags(k,...at(f,0,10),3,9,f.yaw);
}

function farmaBudi(k,p){
  mass(k,p.path,0,8.6,{style:'punched',wall:0xf2efe6,glass:0x47636b,trim:0xd9d3c4,floor:4.3,bay:3.6,roof:0xc6c3b8});
  gable(k,-3,-1,40,17,8.9,4.6,0x9a9b95);gable(k,4,12,34,11,8.9,3,0xb9b6ab);k.box(0xb1aea2,-14,10,-14,16,2,9);
  const f=side(p.path,heading(p,25)),g=side(p.path,heading(p,-65));
  for(const s of [f,g])k.frame(...at(s,0,.2),s.yaw)(0x17499a,0,7.8,0,s.len*.7,1.5,.5);
  sign(k,f,'KIMIA FARMA',7.85,1.1,{out:.6});sign(k,g,'KIMIA FARMA TRADING & DISTRIBUTION',7.85,1,{out:.6});
  logo.farma(k,...(([x,z])=>[x,11.6,z])(at(g,0,-.6)),4,g.yaw);
  canopy(k,g,4,10,3.6,0xf5f2ea);trees(k,f,[-10,10],7,7);
}

function indofarma(k,p){
  const {indofarma_plant:main,indofarma_lab:lab}=p.parts,office=p.path;
  // Factory halls with long low ridges and roof ventilators, in the axes of the works.
  const [mx,mz]=[-45.3,70.5],turn=-.034,here=(u,v)=>[mx+u*Math.cos(turn)+v*Math.sin(turn),mz-u*Math.sin(turn)+v*Math.cos(turn)];
  const shed=(u,v,w,d,h,color,yaw=0)=>{const [x,z]=here(u,v);gable(k,x,z,w,d,8.4,h,color,turn+yaw);};
  const block=(color,u,y,v,w,h,d)=>k.frame(...here(u,v),turn)(color,0,y,0,w,h,d);
  mass(k,main,0,8.4,{style:'plain',wall:0xe2dfd4,roof:0xaea99c,parapet:0});
  walls(main,(a,b,len,x,z,yaw)=>{const f=k.frame(x,z,yaw);f(0x1a56a5,0,7.5,.1,len,1,.4);f(0x5b7480,0,4.6,.05,len*.9,1.1,.3);});
  for(let i=0;i<4;i++){shed(-69+i*17.4,9,82,17,2.6,i%2?0xb5b0a3:0xa8a497,quarter);if(k.detail)for(let j=0;j<5;j++){const [x,z]=here(-66+i*17.4,-24+j*16);k.shape(drum,0xe9e7df,x,10.9,z,1.2,1.4,1.2);}}
  shed(20,-32,44,30,3.2,0xb58c80);shed(34,14,82,62,4.4,0xa29e93);block(0xc9c5b9,66,10.6,-30,16,4,26);block(0xdedbd1,66,10,0,8,3,8);
  // Two-storey office facing the lawn, and the laboratory across the lane.
  mass(k,office,0,8,{style:'band',wall:0xf3f0e7,glass:0x446270,floor:4,parapet:0});hip(k,office,8.3,2.6,7.4,0xb9b4a6,1.2);
  mass(k,lab,0,7.6,{style:'punched',wall:0xf0ede4,glass:0x4c6871,floor:3.8,bay:3.6,parapet:0});hip(k,lab,7.9,3,10.5,0xaeaa9d,1);
  const f=side(office,heading(p,180));
  k.frame(...at(f,0,.4),f.yaw)(0xf7f5ee,0,8,0,24,4.4,3);sign(k,f,'INDOFARMA',8.1,2.4,{color:'#1a56a5',mark:logo.indo,out:2.1});
  canopy(k,f,4,12,5,0xf7f5ee);flags(k,...at(f,0,17),3,11,f.yaw);trees(k,f,[-30,-20,20,30],14,6);
}

function klasifikasi(k,p){
  const {bki_b:b,bki_c:c}=p.parts,e=side(p.path,heading(p,90)),s=side(p.path,heading(p,0));
  // Main block on Jalan Yos Sudarso, white frame round a glazed front.
  mass(k,p.path,0,22,{style:'band',wall:0xf1efe8,glass:0x3b6076,floor:3.7,roof:0xb5a68d,parapet:1.2});
  k.frame(...at(e,0,.4),e.yaw)(0x2c5a7a,0,11.6,0,e.len-4,19,.8);
  for(const u of [-1,-.33,.33,1])k.frame(...at(e,u*(e.len/2-1),1),e.yaw)(0xf7f5ef,0,11.6,0,1.1,23.2,1.6);
  shelves(k,e,5,3,21,{color:0xdfe4e6,h:.4,d:1.3});k.frame(...at(e,0,1),e.yaw)(0xf7f5ef,0,23.6,0,e.len+1,1.6,2);
  k.box(0x7f8a8c,-17,23.6,0,9,3,18);plant(k,-2,0,22.2,10,8);
  k.frame(...at(s,0,.3),s.yaw)(0xf1efe8,0,20.2,0,s.len*.8,2.6,.6);sign(k,s,'BIRO KLASIFIKASI INDONESIA',20.2,1.7,{color:'#1c4c94',mark:logo.kapal,out:.8});
  sign(k,e,'BKI',25.4,2.6,{color:'#1c4c94',mark:logo.kapal,out:2.1});
  mass(k,b,0,24,{style:'band',wall:0xeeebe2,glass:0x426274,floor:4,roof:0x7f9284});
  const [bx,bz]=b.reduce((q,v)=>[q[0]+v.x/4,q[1]+v.y/4],[0,0]);k.box(0x2146b0,bx,25.5,bz+14,10,2.6,16);k.box(0xd5d7d2,bx,25.3,bz-12,8,2.4,14);
  mass(k,c,0,7,{style:'band',wall:0xf1efe8,glass:0x456776,floor:3.5,parapet:0});hip(k,c,7.3,2.6,4.8,0x2f62a9,1);
  canopy(k,e,4.6,12,6,0xf7f5ef);
}

function sucofindo(k,p){
  // Grey stepped-corner tower with small windows under a blue pyramid.
  const {sucofindo_wing:wing}=p.parts,x=11,z=-2,a=20.4,b=18.8,c=3.2;
  const tower=vec([[-a+c*2,b],[a-c*2,b],[a-c*2,b-c/2],[a-c,b-c/2],[a-c,b-c*1.5],[a,b-c*1.5],[a,-b+c*1.5],[a-c,-b+c*1.5],[a-c,-b+c/2],[a-c*2,-b+c/2],[a-c*2,-b],[-a+c*2,-b],[-a+c*2,-b+c/2],[-a+c,-b+c/2],[-a+c,-b+c*1.5],[-a,-b+c*1.5],[-a,b-c*1.5],[-a+c,b-c*1.5],[-a+c,b-c/2],[-a+c*2,b-c/2]].map(([u,v])=>[u+x,v+z]));
  mass(k,p.path,0,7.5,{style:'curtain',wall:0xd5d6d1,glass:0x4c7a7c,trim:0xc4cccb,floor:3.75,bay:4,roof:0x6c8c84,parapet:.8});
  mass(k,tower,7.5,56,{style:'punched',wall:0xb9bbb7,glass:0x3c5662,trim:0xcfd0cb,floor:3.6,bay:2.9,parapet:0});
  for(const h of [90,0,-90,180]){const f=side(tower,heading(p,h));bars(k,f,7,7.5,56,{color:0xd2d3ce,w:.7,d:.5});}
  mass(k,grow(tower,1),56,58.2,{style:'plain',wall:0xf4f3ee,roof:0x9ba0a0,parapet:1});
  hip(k,rect(x,z,33,30),58.3,9.5,11.5,tiles.blue,.5,0x7c8488);
  if(k.detail)for(const s of [-1,1])k.beam(0xe9e8e2,[x-6,67.6,z+s*3],[x+6,71,z],.25);
  for(const h of [90,-90,0]){const f=side(tower,heading(p,h));sign(k,f,'SUCOFINDO',53.4,2.9,{color:'#0f4c9c',mark:logo.suco,out:1.1});}
  k.box(0x7fa7ad,-31,8.6,-11,18,1.8,20);
  mass(k,wing,0,7,{style:'punched',wall:0xeeece4,parapet:0});hip(k,wing,7.2,3,2.6,tiles.blue,.8);
  const f=side(p.path,heading(p,90));canopy(k,f,5.4,14,7,0xf4f3ee);flags(k,...at(f,-20,7),3,11,f.yaw);trees(k,f,[-30,20],10);
}

function surveyor(k,p){
  // Ship-shaped tower: checkered windows on the long sides, dark curved prow.
  const [w,d]=[29.9,12.6],plan=vec([[-w,d*.7],[-w*.86,d],[w*.45,d],[w*.8,d*.72],[w,d*.2],[w,-d*.3],[w*.8,-d*.78],[w*.45,-d],[-w*.86,-d],[-w,-d*.7]]);
  mass(k,plan,0,8,{style:'curtain',glass:paint.darkGlass,trim:0x9aa19f,floor:8,bay:3,parapet:0});
  mass(k,plan,8,72,{style:'plain',wall:0x2f464f,glass:0x2f464f,parapet:0});
  mass(k,grow(plan,.15),8,72,{style:'curtain',glass:0x334d57,trim:0x6d7f82,floor:3.75,bay:3.2,roof:0xb2ae9c,parapet:0});
  const e=side(plan,heading(p,62)),v=side(plan,heading(p,-118)),end=side(plan,heading(p,-28));
  for(const q of [e,v]){
    const face=k.frame(q.x,q.z,q.yaw),rows=k.detail?17:6,cols=k.detail?12:5;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if((i+j)%2===0)face(0xdedbcf,((i+.5)/cols-.5)*q.len,9.5+(j+.5)*61/rows,.35,q.len/cols*.8,61/rows*.62,.7);
  }
  walls(plan,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(0xeeebe2,0,73,0,len+.5,2.6,.9));
  k.box(0xf3f1ea,-6,74,-3,9,3.4,9);k.shape(drum,0x2f63b8,-20,73.6,3,5,2.4,5);plant(k,9,1,72.2,14,9);
  sign(k,end,'SURVEYOR INDONESIA',68,1.5,{out:.8});sign(k,e,'SURVEYOR INDONESIA',68.6,2.8,{mark:logo.survei,out:1.2,u:0});
  sign(k,v,'SURVEYOR INDONESIA',68.6,2.8,{mark:logo.survei,out:1.2});canopy(k,end,5.4,12,7,0xeeebe2);
}

function kbn(k,p){
  // Three storeys under a wide grey hipped roof behind the Cakung gate.
  mass(k,p.path,0,11.4,{style:'band',wall:0xefeade,glass:0x45606b,floor:3.8,parapet:0});
  hip(k,p.path,11.8,5,13.5,0x9f9788,1.8);
  const n=side(p.path,heading(p,180)),e=side(p.path,heading(p,90));
  for(const f of [n,e])bars(k,f,Math.round(f.len/5),0,11.4,{color:0xf7f4ea,w:.8,d:1.1});
  k.frame(...at(n,0,1.4),n.yaw)(0xf7f4ea,0,10.4,0,24,3,.6);
  sign(k,n,'KAWASAN BERIKAT NUSANTARA',10.4,1.25,{color:'#1b64ab',out:2});logo.kbn(k,...(([x,z])=>[x,13.6,z])(at(n,0,1.6)),3.2,n.yaw);
  k.frame(...at(e,0,1.4),e.yaw)(0xf7f4ea,0,10.4,0,22,2.6,.6);sign(k,e,'KBN',10.4,2,{color:'#1b64ab',mark:logo.kbn,out:2});
  canopy(k,e,4.4,13,7,0xf7f4ea);flags(k,...at(e,17,13),3,10,e.yaw);
  trees(k,n,[-12,12],9);trees(k,e,[-22,25],12);
}

function pustaka(k,p){
  // L-shaped three storeys with a steep dark tiled roof, white arcade to the garden.
  mass(k,p.path,0,11,{style:'punched',wall:0xf1ece0,glass:0x425c64,trim:0xd3c9b4,floor:3.7,bay:3.2,parapet:0});
  hip(k,p.path,11.4,5.4,8.2,0x3f3b38,1.1);
  const f=side(p.path,heading(p,180)),w=side(p.path,heading(p,-75));
  k.frame(...at(f,0,1),f.yaw)(0xf8f4ea,0,6.2,0,f.len*.7,12.4,1.8);k.frame(...at(f,0,2),f.yaw)(0x425c64,0,5.4,0,f.len*.5,7,.3);
  sign(k,f,'BALAI PUSTAKA',11,1.3,{color:'#b02c2b',out:2.2});
  bars(k,w,9,0,11,{color:0xfaf7ee,w:.7,d:1});sign(k,w,'BALAI PUSTAKA',9.8,1.7,{color:'#b02c2b',out:1.3});
  canopy(k,f,3.9,8,6,0xf8f4ea);trees(k,f,[14],3,8);
}

function film(k,p){
  // Studio halls with dark ridge roofs round a lawn, white 1950s fronts.
  const {pfn_hall:hall}=p.parts,opts={style:'punched',wall:0xf0ebdf,glass:0x45616a,trim:0xd6cdba,floor:4.2,bay:3.6,parapet:0};
  mass(k,p.path,0,8.4,opts);hip(k,p.path,8.7,3.4,6.6,0x474641,1);
  mass(k,hall,0,11,{...opts,style:'plain',wall:0xe9e3d5});
  const [x,z]=hall.reduce((s,q)=>[s[0]+q.x/4,s[1]+q.y/4],[0,0]);
  gable(k,x,z,42,29.6,11,5,0x403f3b,.0431-p.angle);
  const f=side(hall,heading(p,0)),s=side(p.path,heading(p,5)),w=side(hall,heading(p,-90));
  k.frame(...at(f,0,.4),f.yaw)(0xb93036,0,7.6,0,f.len*.6,3.6,.8);sign(k,f,'STUDIO PFN',7.6,2.2,{mark:logo.film,out:1});
  sign(k,s,'PRODUKSI FILM NEGARA',7.4,1.5,{color:'#b93036',out:.7});sign(k,w,'PFN',7.6,3.2,{color:'#b93036',mark:logo.film,out:.7});
  canopy(k,s,3.8,9,4,0xf6f2e8);
}

function peruri(k,p){
  // Art deco mint of the 1950s: a long tiled front and rows of printing halls.
  const q=p.parts,white={style:'punched',wall:0xf4efe3,glass:0x47626a,trim:0xd8ceb9,floor:4,bay:3.2,parapet:0};
  mass(k,p.path,0,6.6,{...white,floor:6.6});hip(k,p.path,6.9,3.6,5.3,tiles.orange,.4);
  mass(k,q.peruri_front,0,9,{...white,floor:4.5});hip(k,q.peruri_front,9.3,4.2,4.6,tiles.orange,.5);
  for(const [key,color,h] of [['peruri_a',tiles.orange,7],['peruri_b',tiles.orange,7.4],['peruri_c',tiles.orange,6.4],['peruri_d',0x86877f,6],['peruri_e',0xb8643f,7.6]]){
    mass(k,q[key],0,h,{...white,floor:h});hip(k,q[key],h+.3,3,5.2,color,.1);
  }
  const f=side(q.peruri_front,heading(p,90)),face=k.frame(...at(f,0,.2),f.yaw);
  // Stepped porch with vertical ribs and the company name.
  face(0xfaf6ec,0,6,1.4,15,12,3.2);face(0xfaf6ec,0,12.6,1.4,10,1.6,3);face(0x3f5a62,0,5.6,3.1,10,7.6,.2);
  for(let i=-3;i<=3;i++)face(0xfaf6ec,i*1.6,5.8,3.4,.5,8,.6);
  sign(k,f,'PERURI',10.8,1.9,{color:'#b42d30',out:3.6});logo.uang(k,...(([x,z])=>[x,14.8,z])(at(f,0,1.6)),2.8,f.yaw);
  flags(k,...at(f,0,13),3,10,f.yaw);trees(k,f,[-16,16],13,7);
}

function antara(k,p){
  // White art deco front with its stepped corner tower, and two tiled houses.
  const {aneta_side:house,aneta_main:hall}=p.parts,old={style:'punched',wall:0xf3efe5,glass:0x455d64,trim:0xd8d0bf,floor:4.4,bay:2.9,parapet:0};
  mass(k,p.path,0,10,{...old,floor:5});
  hip(k,p.path,10.3,4.2,4.4,tiles.brown,.3);
  const f=side(p.path,heading(p,25)),face=k.frame(f.x,f.z,f.yaw),right=f.len/2-1.9;
  face(0xf7f4ec,0,7.4,.7,f.len+.4,14.8,1.8);
  for(let i=-1;i<2;i++)for(const y of [3.4,7.6,11.6])face(0x455d64,-2+i*3.1,y,1.7,1.9,2.6,.2);
  for(const u of [-5.2,-.5,2.6])face(0xe6dfcf,u,8,1.8,.5,13,.5);
  for(const [w,y0,y1] of [[4.6,0,18],[3.9,18,21.4],[3.1,21.4,25.6],[2.1,25.6,27.4]])face(0xf7f4ec,right,(y0+y1)/2,1,w,y1-y0,w);
  face(0x455d64,right,14.6,3.4,1.3,4.4,.2);
  k.beam(0x8a8f90,[...at(f,right,1)].reduce((r,v,i)=>i?[r[0],27.4,v]:[v],[]),[...at(f,right,1)].reduce((r,v,i)=>i?[r[0],33,v]:[v],[]),.12);
  sign(k,f,'ANTARA',16.1,1.7,{color:'#c4232b',out:1.2,u:-2.2});
  mass(k,house,0,8,old);hip(k,house,8.3,3.4,4.6,tiles.orange,.7);
  mass(k,hall,0,9.2,{...old,floor:4.6});hip(k,hall,9.5,5,10.6,tiles.orange,1);
  const g=side(hall,heading(p,25));sign(k,g,'ANTARA HERITAGE CENTER',8.4,1.15,{color:'#c4232b',out:.6});canopy(k,g,4,9,3,0xf7f4ec);
}

function kodja(k,p){
  // U-shaped two-storey office with deep brown tiled roofs, open to the south.
  mass(k,p.path,0,8.4,{style:'band',wall:0xf0ece1,glass:0x45616c,floor:4.2,parapet:0});
  hip(k,p.path,8.8,6.2,9.4,0x4c3129,1.6);
  const n=side(p.path,heading(p,180)),w=side(p.path,heading(p,-90)),e=side(p.path,heading(p,90));
  for(const f of [n,w,e])bars(k,f,Math.round(f.len/5.4),0,8.4,{color:0xfaf7ee,w:.7,d:1.2});
  k.frame(...at(n,0,2.4),n.yaw)(0xfaf7ee,0,5.4,0,15,10.8,4);sign(k,n,'DOK & PERKAPALAN KODJA BAHARI',7.2,.8,{color:'#1c4c94',out:4.6});
  logo.kapal(k,...(([x,z])=>[x,9.3,z])(at(n,0,4.45)),2.2,n.yaw);
  sign(k,w,'KODJA BAHARI',7,1.9,{color:'#1c4c94',mark:logo.kapal,out:1.5});
  for(const [x,z] of [[0,2],[-4,10],[4,16],[0,24]])k.tree(x,z,7);
  flags(k,...at(n,16,11),3,10,n.yaw);trees(k,n,[-26,-18,27],9,7);
}

function sarinah(k,p){
  // Jakarta's first high-rise: a slab in a fine white sunscreen on a wide podium.
  const {sarinah_podium:pod}=p.parts,w=heading(p,-90),s=heading(p,0),e=heading(p,90),n=heading(p,180);
  mass(k,pod,0,13.4,{style:'grid',wall:0xe9e6dd,glass:0x40565e,trim:0xf3f1ea,floor:6.7,bay:7.5,roof:0x8d9184,parapet:1.2});
  mass(k,p.path,13.4,68,{style:'curtain',glass:0x34474f,trim:0x8b9694,floor:3.9,bay:3.7,roof:tiles.blue,parapet:0});
  for(const [a,cols] of [[w,17],[e,17],[s,12],[n,12]]){
    const f=side(p.path,a);
    shelves(k,f,14,13.4,68,{color:0xefede5,h:.45,d:1.5});bars(k,f,cols+1,13.4,68,{color:0xefede5,w:.3,d:1.5,span:f.len*(cols+1)/cols});
  }
  mass(k,grow(p.path,1.6),68,70.2,{style:'plain',wall:0xf6f4ed,roof:0x3558a5,parapet:1});
  k.box(0xd8d2c0,24,72.4,0,11,4.4,22);k.box(0xaba691,24,74.7,0,12,.4,23);
  for(const z of [6,13])k.shape(drum,0xd9d6cb,12+(z>10?7:0),71.4,z>10?14:14,4.4,2.4,4.4);
  for(const a of [w,s,n]){const f=side(p.path,a);k.frame(...at(f,0,1.8),f.yaw)(0xf6f4ed,0,64.4,0,f.len*.62,5.6,.5);sign(k,f,'SARINAH',64.4,4,{color:'#b01f2e',out:2.3});}
  const f=side(pod,w);
  sign(k,f,'SARINAH',10,3,{color:'#b01f2e',out:1.3});canopy(k,f,6.4,18,9,0xf6f4ed);
  // Terrace garden and the ramped canopy on the podium roof.
  if(k.detail)for(let i=0;i<6;i++){const [x,z]=at(f,-34+i*13,-9);k.box(0x6d8b57,x,14,z,4.2,1.2,4.2);}
}

function danareksa(k,p){
  // Dark ribbed glass rising into a toothed white crown on Merdeka Selatan.
  const {danareksa_back:back}=p.parts;
  mass(k,grow(p.path,-.8),0,10,{style:'curtain',glass:0x56757f,trim:0xcfd5d5,floor:5,bay:4,parapet:0});
  mass(k,p.path,10,86,{style:'fins',wall:0x3a5364,glass:0x2e4c60,trim:0x6f8896,floor:3.8,bay:3,roof:0xcdc8ba,parapet:0});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    const f=k.frame(x,z,yaw);f(0xf4f3ee,0,88.6,.3,len+1.4,5.2,1);
    const n=Math.round(len/(k.detail?2:6));for(let i=0;i<n;i++)f(0xf4f3ee,((i+.5)/n-.5)*len,83.2,.7,.7,6,1);
    for(const s of [-1,1])f(0xe6e9e8,s*(len/2-.5),48,.35,1.2,76,1);
  });
  plant(k,8,0,86.2,16,12);k.box(0x3d6cb0,18,88,8,6,3.6,5);
  mass(k,back,0,24,{style:'band',wall:0xe6e2d6,glass:0x47636f,floor:4,roof:0xd6cfbd});
  for(const b of [180,90,-90]){const f=side(p.path,heading(p,b));sign(k,f,'DANAREKSA',88.7,3,{color:'#1d3f7f',mark:logo.dana,out:1.1});}
  const f=side(p.path,heading(p,180));canopy(k,f,6.6,16,8,0xf4f3ee);
}

function rekind(k,p){
  // Brown-roofed block with a sloping blue glass front and a taller rear wing.
  const front=rect(0,13.6,51.8,22),rear=rect(-15,-10.8,21.6,27);
  mass(k,front,0,17.5,{style:'band',wall:0xe6e2d7,glass:0x3f6478,floor:4.3,roof:0xa68f62,parapet:1});
  mass(k,rear,0,22,{style:'band',wall:0xe6e2d7,glass:0x456472,floor:4.4,parapet:0});hip(k,rect(-15,-16,21.6,16),22.3,3.6,7.4,0xa88f63,.8);
  k.box(0x9aa09f,-15,23,-3,14,2,9);
  const f=side(front,heading(p,0)),m=k.m,a=at(f,-f.len/2+2,3.2),b=at(f,f.len/2-2,3.2),c=at(f,f.len/2-2,.5),d=at(f,-f.len/2+2,.5),s=m.next;
  m.c.setHex(0x37658f);m.vertex(b[0],3.4,b[1],0,0,1);m.vertex(a[0],3.4,a[1],14,0,1);m.vertex(d[0],16.6,d[1],14,3,1);m.vertex(c[0],16.6,c[1],0,3,1);m.indices.push(s,s+1,s+2,s,s+2,s+3,s,s+2,s+1,s,s+3,s+2);
  k.frame(...at(f,0,1.6),f.yaw)(0xf1eee6,0,3.2,0,f.len-3,.6,3.4);
  sign(k,f,'REKAYASA INDUSTRI',18.4,2.4,{color:'#1d4f9c',mark:logo.rekind,fascia:0xf1eee6});
  canopy(k,f,3,10,6,0xf1eee6);trees(k,f,[-22,22],9,7);
}

const parts=(name,...keys)=>keys.map(key=>name+'_'+key);
export const offices=[
  {id:'antam',plan:'antamTower',parts:['antamB','antamHall'],name:'ANTAM Kantor Pusat · TB Simatupang',h:76,draw:antam,view:{zoom:270,bearing:-32,pitch:26},alias:['PT ANTAM Tbk','Gedung Antam','Antam Office Park','Gedung PT. Antam (Persero)','Gedung Aneka Tambang']},
  {id:'antamDipta',plan:'dipta_main',name:'ANTAM Logam Mulia Graha Dipta · Pulogadung',h:18,draw:dipta,view:{zoom:140,bearing:35,pitch:34},alias:['Gedung Graha Dipta Pt Aneka Tambang Pulogadung','Butik Emas LM Antam','PT. Antam (Persero) Tbk']},
  {id:'timah',plan:'timah_main',name:'PT Timah Kantor Jakarta · Gambir',h:13,draw:timah,view:{zoom:115,bearing:-70,pitch:32},alias:['PT.Timah .( persero )Tbk','PT Timah']},
  {id:'bukitAsam',plan:'kadin_main',name:'Menara Kadin · Bukit Asam Jakarta · Kuningan',h:143,pad:12,draw:kadin,view:{zoom:330,bearing:95,pitch:20},alias:['Menara Kadin Indonesia','Menara Kadin','Bukit Asam']},
  {id:'mindId',plan:'energyTower',parts:['energyPodium','energyLobby','energyHall'],name:'The Energy · MIND ID · SCBD',h:217,draw:energy,view:{zoom:450,bearing:-25,pitch:18},alias:['The Energy Building Scbd Area','The Energy Tower, SCBD','The Energy']},
  {id:'krakatauSteel',plan:'bajaTower',name:'Krakatau Steel Wisma Baja · Gatot Subroto',h:46,pad:18,draw:baja,view:{zoom:190,bearing:-10,pitch:28},alias:['Krakatau Steel PT Tbk','Krakatau Steel','Gedung Krakatau Steel, Gt. Subroto, Jakarta']},
  {id:'pupukIndonesia',plan:'pupukTower',parts:['pupukHall'],name:'Pupuk Indonesia Kantor Pusat · Slipi',h:39,draw:pupuk,view:{zoom:190,bearing:150,pitch:30},alias:['PT Pupuk Indonesia']},
  {id:'pupukKaltim',plan:'kaltimTower',parts:['kaltimBack'],name:'Plaza Pupuk Kaltim · Kebon Sirih',h:26,draw:kaltim,view:{zoom:140,bearing:-42,pitch:40},alias:['PT Pupuk Kalimantan Timur','Plaza Pupuk Kaltim']},
  {id:'pusri',plan:'wisma101',name:'Wisma 101 Pusri · Tomang',h:24,draw:wisma,view:{zoom:135,bearing:-25,pitch:30},alias:['PT Pupuk Indonesia Logistik','Wisma 101','Pusri Wisma 101']},
  {id:'rekind',plan:'rekind_main',name:'Rekayasa Industri · Kalibata',h:27,draw:rekind,view:{zoom:165,bearing:22,pitch:30},alias:['PT Rekayasa Industri']},
  {id:'solusiBangun',plan:'talavera_a',parts:['talavera_b'],name:'Talavera · Solusi Bangun Indonesia · TB Simatupang',h:104,draw:talavera,view:{zoom:310,bearing:-28,pitch:24},alias:['Talavera Office Park','Solusi Bangun Indonesia','Talavera Suites']},
  {id:'bulog',plan:'bulog_b',parts:['bulog_a'],name:'Perum BULOG Kantor Pusat · Gatot Subroto',h:65,pad:23,draw:bulog,view:{zoom:230,bearing:-5,pitch:27},alias:['Perum Bulog','Badan Urusan Logistik Republik Indonesia']},
  {id:'bulogCorpu',plan:'bulogCorpu_main',name:'BULOG Corporate University · Kuningan',h:36.5,draw:corpu,view:{zoom:170,bearing:55,pitch:30},alias:['Gedung Bulog Corporate University','Pusdiklat Bulog']},
  {id:'bulogDki',plan:'bulogDki_main',name:'BULOG Kanwil Jakarta dan Banten · Kelapa Gading',h:16,draw:bulogDki,view:{zoom:140,bearing:35,pitch:35},alias:['BULOG Kantor Wilayah Jakarta dan Banten','RPK BULOG Divre DKI Jakarta']},
  {id:'idFood',plan:'idFood_main',parts:['idFood_hall'],name:'ID FOOD Gedung RNI · Mega Kuningan',h:38,draw:food,view:{zoom:165,bearing:8,pitch:34},alias:['RNI Building','Rni Mega Kuningan','RNI Group','Phapros']},
  {id:'perindo',plan:'perindo_a',parts:['perindo_b'],name:'Perikanan Indonesia · Muara Baru',h:12,draw:perindo,view:{zoom:150,bearing:165,pitch:36},alias:['Perum Perikanan Indonesia','Perusahaan Umum Perikanan Indonesia']},
  {id:'sangHyangSeri',plan:'pertani_main',name:'Sang Hyang Seri Graha Gabah · Duren Tiga',h:16,draw:pertani,view:{zoom:190,bearing:150,pitch:32},alias:['PT Sang Hyang Seri - Graha Gabah','Pertani Kantor Pusat']},
  {id:'ptpn',plan:'agro_main',parts:['agro_back'],name:'Plaza Agro · Holding Perkebunan Nusantara · Kuningan',h:63,draw:agro,view:{zoom:230,bearing:-40,pitch:26},alias:['Holding Perkebunan Nusantara','Plaza Agro']},
  {id:'perhutani',plan:'perhutani_main',name:'Graha Perhutani · TB Simatupang',h:67,pad:22,draw:perhutani,view:{zoom:210,bearing:25,pitch:26},alias:['Perum Perhutani','Graha Perhutani']},
  {id:'kimiaFarma',plan:'kfPusat_main',name:'Kimia Farma Kantor Pusat · Veteran',h:18,draw:farmaPusat,view:{zoom:140,bearing:155,pitch:36},alias:['Kantor Kimia Farma Pusat Veteran','PT. Kimia Farma, Tbk.']},
  {id:'kimiaFarmaTd',plan:'kftd_main',name:'Kimia Farma Trading & Distribution · Budi Utomo',h:14,draw:farmaBudi,view:{zoom:150,bearing:-20,pitch:36},alias:['PT Kimia Farma Trading & Distribution','PT Kimia Farma Diagnostika']},
  {id:'indofarma',plan:'indofarma_office',parts:parts('indofarma','plant','lab'),name:'Indofarma · Cibitung',h:15,draw:indofarma,view:{zoom:230,bearing:195,pitch:36},alias:['PT Indofarma','PT. Indofarma Tbk Jl. Indofarma Cikarang Barat - Cibitung']},
  {id:'bki',plan:'bki_a',parts:parts('bki','b','c'),name:'Biro Klasifikasi Indonesia · Tanjung Priok',h:29,draw:klasifikasi,view:{zoom:200,bearing:62,pitch:32},alias:['PT Biro Klasifikasi Indonesia','BKI Academy','BKI (Biro Klasifikasi Indonesia) Unit Konsultansi Dan Supervisi']},
  {id:'sucofindo',plan:'sucofindo_main',parts:['sucofindo_wing'],name:'Graha Sucofindo · Pancoran',h:72,draw:sucofindo,view:{zoom:260,bearing:55,pitch:26},alias:['Graha Sucofindo','PT Sucofindo Advisory Utama','Amanah Room Lt3 Graha Pt Sucofindo']},
  {id:'surveyorIndonesia',plan:'surveyor_main',name:'Graha Surveyor Indonesia · Gatot Subroto',h:77,draw:surveyor,view:{zoom:240,bearing:15,pitch:26},alias:['PT Surveyor Indonesia','Office Graha Surveyor Indonesia']},
  {id:'kbnPusat',plan:'kbn_main',name:'Kawasan Berikat Nusantara · Cakung',h:18,draw:kbn,view:{zoom:165,bearing:130,pitch:34},alias:['PT KBN Prima Logistik','Kawasan Berikat Nusantara PT Persero']},
  {id:'balaiPustaka',plan:'balaiPustaka_main',name:'Balai Pustaka · Matraman',h:18,draw:pustaka,view:{zoom:155,bearing:-160,pitch:38},alias:['PT Balai Pustaka (Persero)','PT Balai Pustaka','Kafe Sastra Balai Pustaka','Perpustakaan Heritage Balai Pustaka','Akademi Padya Paramita']},
  {id:'pfn',plan:'pfn_studio',parts:['pfn_hall'],name:'Produksi Film Negara · Otista',h:18,draw:film,view:{zoom:190,bearing:-35,pitch:38},alias:['PT Produksi Film Negara','Gedung FPN','Perusahaan Film Negara']},
  {id:'peruri',plan:'peruri_main',parts:parts('peruri','front','a','b','c','d','e'),name:'Peruri · Palatehan, Blok M',h:20,draw:peruri,view:{zoom:230,bearing:60,pitch:38},alias:['Peruri','Kantor PERURI','Perusahaan Umum Percetakan Uang Republik Indonesia']},
  {id:'antaraHeritage',plan:'aneta_mid',parts:parts('aneta','side','main'),name:'LKBN ANTARA Heritage Center · Pasar Baru',h:34,draw:antara,view:{zoom:130,bearing:12,pitch:30},alias:['Lembaga Kantor Berita Nasional Antara','Kantor berita ANTARA..pasar baru jakarta pusat','Galeri Foto Jurnalistik Antara']},
  {id:'kodjaBahari',plan:'dkb_main',name:'Dok & Perkapalan Kodja Bahari · Cilincing',h:17,draw:kodja,view:{zoom:190,bearing:-155,pitch:38},alias:['PT Dok & Perkapalan Kodja Bahari (Persero) - Kantor Pusat','PT Dok dan Perkapalan Kodja Bahari']},
  {id:'sarinah',plan:'sarinah_main',parts:['sarinah_podium'],name:'Sarinah · MH Thamrin',h:76,draw:sarinah,view:{zoom:270,bearing:-55,pitch:26},alias:['Sarinah Persero','Mal Sarinah','Sarinah']},
  {id:'danareksa',plan:'danareksa_main',parts:['danareksa_back'],clear:[[[-1160,-46],[-1112,-46],[-1112,-28.5],[-1160,-28.5]]],name:'Menara Danareksa · Medan Merdeka Selatan',h:92,draw:danareksa,view:{zoom:270,bearing:205,pitch:24},alias:['Menara Danareksa','Gedung Danareksa','PT Perusahaan Pengelola Aset','Danareksa Pusat']}
];
