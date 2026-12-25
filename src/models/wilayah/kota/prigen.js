import * as THREE from 'three';
import { sign } from '../../bsd-landmarks.js';
import { hipped, wall } from '../../kawasan/bogor.js';

// Local metres east and south. Keep the arterial gateway separate from
// the park proper, some seven kilometres away on the slopes of Arjuno.
export const plans={
  safariPrigen:[645642.8,174570.5,0,570,676,24,[[-270,-158,-155,-301,36,-272,268,-242,300,74,207,293,35,360,-86,291,-237,222,-205,-40]]],
  baobabPrigen:[644963,174254,0,225,174,25,[[-118,-74,-50,-94,60,-70,94,-20,85,55,-65,77,-112,32]]],
  rekreasiPrigen:[645137,174183,0,344,390,28,[[-99,-134,27,-184,147,-153,137,-57,72,21,76,119,24,177,-87,216,-101,151,-51,74,-77,-11]]],
};

// OpenStreetMap way 747298474, simplified to 1.5 m. The park's road
// continues beyond the southern exit; never close it across a paddock.
const road=[
  [-118,-290],[-112,-261],[-112,-234],[-129,-206],[-143,-197],[-160,-191],[-211,-182],[-252,-148],
  [-248,-142],[-237,-134],[-228,-132],[-203,-135],[-137,-170],[-78,-184],[-40,-199],[-21,-209],
  [-6,-222],[21,-240],[35,-243],[47,-241],[64,-232],[85,-213],[92,-210],[128,-205],
  [161,-208],[200,-229],[211,-230],[231,-221],[240,-203],[239,-194],[235,-187],[215,-170],
  [165,-142],[130,-130],[62,-131],[54,-128],[48,-121],[42,-106],[43,-90],[46,-83],
  [57,-73],[68,-66],[85,-62],[124,-66],[176,-78],[185,-75],[187,-72],[187,-62],
  [183,-59],[115,-20],[101,1],[101,12],[105,16],[110,18],[136,15],[274,-4],
  [282,-3],[285,7],[288,62],[287,67],[282,71],[251,76],[162,82],[135,94],
  [123,96],[119,89],[116,60],[113,53],[105,45],[75,31],[41,-8],[19,-16],
  [-19,-18],[-36,-24],[-106,-72],[-122,-72],[-137,-66],[-158,-52],[-164,-45],[-169,-31],
  [-169,-20],[-159,3],[-146,14],[-124,26],[-34,56],[-23,68],[-23,75],[-27,84],
  [-38,97],[-76,127],[-90,132],[-104,125],[-143,92],[-160,84],[-179,83],[-184,89],
  [-186,100],[-182,114],[-176,123],[-148,140],[-145,147],[-147,152],[-157,159],[-185,166],
  [-200,174],[-208,183],[-210,189],[-204,197],[-199,198],[-168,189],[-150,187],[-120,191],
  [-88,207],[-65,207],[-54,202],[-46,193],[-26,149],[-21,144],[-13,141],[-3,141],
  [75,174],[86,175],[96,175],[105,172],[147,134],[152,132],[163,135],[174,149],
  [171,166],[150,207],[154,217],[159,221],[191,229],[201,236],[205,243],[199,260],
  [185,274],[156,292],[134,297],[121,296],[86,285],[69,283],[36,331],[24,344],
  [9,351],[-5,352],[-23,343],[-32,330],
];
const pi=Math.PI,cream=0xffefd2,wood=0x764531,straw=0xc79752,roof=0x71402e,
  dark=0x272622,glass=0x294852,green=0x28604a,grey=0x817e77;
const orb=new THREE.IcosahedronGeometry(.5,1),disc=new THREE.CylinderGeometry(.5,.5,1,24),
  cone=new THREE.ConeGeometry(.5,1,10),rock=new THREE.IcosahedronGeometry(.5,0);
const sides=[-1,1];

function animal(k,x,z,species,angle,scale=1){
  const giraffe=species==='giraffe',elephant=species==='elephant',lion=species==='lion';
  const skin=elephant?grey:giraffe?0xe6a644:lion?0xc99652:cream;
  const c=Math.cos(angle),s=Math.sin(angle);
  const at=(u,h,v)=>[x+scale*(c*u+s*v),.35+h*scale,z+scale*(c*v-s*u)];
  const ell=(color,u,y,v,w,h,d)=>k.shape(k.detail&&w>=2?orb:rock,color,...at(u,y,v),w*scale,h*scale,d*scale,angle);
  const limb=(color,a,b,r)=>k.beam(color,at(...a),at(...b),r*scale);
  const h=elephant?2.35:giraffe?2.72:lion ? .96:1.42,len=elephant?4.6:lion?2.2:2.8;
  ell(skin,0,h,0,len,elephant?3:lion?1:1.55,elephant?2.8:1.14);
  for(const a of sides)for(const b of sides){
    const u=a*len*.29,v=b*(elephant ? .76:.32);
    limb(skin,[u,h,v],[u+.1*a,0,v],elephant ? .36:.13);
  }
  if(elephant){
    ell(grey,2,2.8,0,2.5,2.5,2.5);
    for(const b of sides){
      ell(grey,1.82,2.8,b*1.33,1.8,2.4,.55);
      limb(cream,[2.5,2.4,b*.59],[3.86,1.85,b*.67],.11);
    }
    limb(grey,[2.96,2.8,0],[3.4,.51,0],.31);
    limb(grey,[3.4,.51,0],[4,.73,0],.19);
  }else{
    const top=giraffe?5.65:lion?1.32:2.58;
    limb(skin,[.87,h,0],[1.48,top,0],lion ? .44:.32);
    if(lion)ell(wood,1.15,1.37,0,1.38,1.57,1.38);
    ell(skin,1.74,top,0,1.16,.85,.77);
    ell(lion?cream:dark,2.2,top-.13,0,.52,.48,.56);
    for(const b of sides)ell(skin,1.47,top+.39,b*.27,.19,.48,.2);
    if(k.detail&&!lion){
      for(let j=-2;j<=2;j++){
        if(giraffe){
          for(const b of sides)ell(wood,j*.41,h+.18*Math.sin(j*4),b*.48,.38,.44,.23);
          ell(wood,1.19+j*.1,4.1+j*.43,0,.7,.22,.68);
        }else ell(dark,j*.45,h,0,.19,1.62-j*j*.09,1.21-j*j*.066);
      }
    }
    limb(skin,[-len*.46,h,0],[-len*.65,h*.38,.2],.072);
  }
}

function shelter(k,x,z,r){
  for(const a of sides)for(const b of sides)k.box(wood,x+a*r*.3,3,z+b*r*.3,.44,6,.44);
  k.shape(cone,straw,x,8,z,r*1.25,5,r*1.25);
  k.shape(cone,roof,x,10,z,r*.58,3,r*.58);
}

function stand(k,x,z,n,spacing,angle){
  for(let i=0;i<n;i+=k.detail?1:2){
    const a=x+i*spacing*Math.cos(angle)+3*Math.sin(12*i),b=z+i*spacing*Math.sin(angle)+3*Math.cos(5*i);
    k.tree(a,b,12+5*Math.sin(i*7));
    if(k.detail)k.shape(rock,i%2?0x69853d:0x416534,a+3,4,b-1,9,8,9);
  }
}

function journey(k){
  const distances=[0];
  for(let i=1;i<road.length;i++){
    const [x,z]=road[i-1],[u,v]=road[i],d=Math.hypot(u-x,v-z);
    distances.push(distances[i-1]+d);
    const f=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
    if(k.detail)f(0xc3a377,0,.14,0,d+2,.17,8.4);
    f(0x77746a,0,.26,0,d+1.7,.14,6.9);
  }
  // Timed convoys follow the measured road length instead of vertex order.
  if(k.detail)for(let i=0;i<12;i++)k.actor(g=>{
    const bus=i%3===0,length=bus?9:4.6,h=bus?3:1.85;
    const color=bus?0xe7ab38:[cream,0xc84732,0x4d7084,green][i%4];
    g.box(color,0,h*.55,0,length,h*.62,2.42);
    g.box(glass,0,h*.91,0,length-.7,h*.39,2.31);
    g.box(color,0,h*1.12,0,length-.62,.17,2.4);
    for(const b of sides){
      for(const a of sides)g.shape(orb,dark,a*length*.32,.47,b*1.07,.96,.96,.48);
      if(bus)for(let j=-3;j<=3;j++){
        g.box(wood,j,h*.91,b*1.16,.12,1.24,.1);
        g.box(dark,j,h*.49,b*1.22,.35,1,.06);
      }
    }
  },(object,t)=>{
    const total=distances.at(-1),d=(total*i/12+t*5)%total;
    const j=distances.findIndex(v=>v>d),[x,z]=road[j-1],[u,v]=road[j],f=(d-distances[j-1])/(distances[j]-distances[j-1]);
    object.position.set(x+(u-x)*f,.35,z+(v-z)*f);
    object.rotation.y=Math.atan2(z-v,u-x);
  });
}

function safari(k){
  const {shape,lake}=k;
  for(const [x,z,w,d] of [[-66,-128,181,75],[123,-167,129,51],[213,41,110,55],[14,72,65,88],[-74,167,82,48],[65,219,137,74]]){
    shape(disc,0x9fab56,x,.03,z,w,.18,d);
    shelter(k,x-w*.26,z-d*.21,13);
    if(k.detail)for(let i=0;i<7;i++)shape(rock,0x988665,x+w*.3+i*2,1.2,z+Math.sin(i)*4,5,3+i%3,5);
  }
  lake(-96,-118,37,24);
  lake(197,44,29,17);
  lake(16,86,23,37);
  for(const [species,x,z,count] of [['zebra',-51,-109,12],['giraffe',-29,-146,7],['lion',115,-163,5],
    ['elephant',218,43,7],['zebra',6,54,7],['lion',-89,171,4],['elephant',62,211,6]]){
    for(let i=0;i<(k.detail?count:2);i++)animal(k,x+i%4*7,z+Math.floor(i/4)*9+3*Math.sin(i*4),species,i*2.4,i%4===3 ? .85:1.32);
  }
  for(const line of [[-148,-125,9,11,-.36],[-112,-96,10,12,.28],[3,-196,11,12,-.1],[116,-112,13,8,-.24],
    [20,-42,10,9,.24],[139,63,10,10,0],[-136,-28,9,12,.28],[-17,115,8,13,-.25],
    [-122,149,7,11,-.37],[23,190,12,9,.12],[43,258,11,12,-.16],[176,-30,12,9,-.19]])stand(k,...line);
  journey(k);
}

function resort(k){
  // Staggered lodge wings overlooking the pool and feeding lawns.
  for(const [x,z,yaw] of [[-53,-30,.65],[-17,-43,.08],[22,-38,-.36],[55,-20,-.76]]){
    const f=k.frame(x,z,yaw);
    f(straw,0,8,0,36,16,18);
    for(let i=0;i<4;i++){
      f(glass,0,2.35+i*3.8,9.1,35,2.9,.28);
      f(cream,0,.94+i*3.8,10,37,.36,3.2);
      f(wood,0,2+i*3.8,11.55,36,.4,.22);
    }
    for(let i=-4;i<=4;i++)f(wood,i*4.4,8,10,.48,16,3);
    hipped(k,x,z,36,19,16,6,roof,{yaw,over:2});
  }
  k.lake(-10,-9,39,19);
  shelter(k,-39,-8,14);
  shelter(k,21,-10,13);
  sign(k,wall(-15,-31,.08,31),'BAOBAB SAFARI RESORT',14,2.1,'#ffe9a2',.6);
  for(let i=0;i<9;i++)animal(k,-33+i*8,26+11*Math.cos(3*i),i%2?'giraffe':'zebra',i*4,1.28);
  stand(k,-79,-3,6,11,1.21);
  stand(k,77,0,6,10,1.94);
  stand(k,-43,59,10,11,-.05);
}

function recreation(k){
  const {box,shape,beam}=k;
  for(const [x,z,w,d,h] of [[-3,-30,35,55,9],[34,-35,16,35,7],[99,-116,31,21,7],
    [9,76,32,19,7],[4,112,24,24,8],[-46,177,62,35,12]]){
    box(0xc18f52,x,h/2,z,w,h,d);
    hipped(k,x,z,w,d,h,Math.min(9,w*.22),roof);
  }
  // Arena, stepped audience seating and a covered performance pavilion.
  shape(disc,0xdcbc82,74,-.1,-62,47,.5,48);
  for(let i=0;i<16;i++){
    const a=pi*(i/15-.5),x=74+Math.sin(a)*24,z=-62+Math.cos(a)*24;
    const f=k.frame(x,z,a);
    for(let j=0;j<4;j++)f(j%2?wood:straw,0,.5+j*.76,j*1.5,6,1+j*1.5,1.7);
  }
  for(const [x,z] of [[-40,-81],[8,-85],[49,21],[37,64],[92,-13],[-50,12]])shelter(k,x,z,17);
  for(const [x,z,w,d] of [[-58,131,39,36],[0,151,47,23]])k.lake(x,z,w,d);
  for(const s of sides){
    const x=-42+s*12;
    box(wood,x,6,110,6,12,6);
    shape(cone,0xc94223,x,14,110,13,6,13);
    const pts=Array.from({length:30},(_,i)=>new THREE.Vector3(x+10*Math.sin(i*.4),12-i*.36,110+i*.9+7*Math.cos(i*.4)));
    pts.push(new THREE.Vector3(s>0?-11:-58,1.2,s>0?151:135));
    shape(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,1.12,8),s>0?0xf4b328:0x2792b7,0,0,0,1,1,1);
  }
  for(let i=0;i<7;i++){
    const x=-17+i*6;
    beam(wood,[x,0,137],[x,4,137],.17);
    shape(cone,i%2?0xeb4740:cream,x,4,137,6,2,6);
  }
  for(const line of [[-65,-109,9,12,-.28],[-65,-75,8,10,1.54],[-34,20,6,12,-.2],
    [52,-98,6,9,.12],[39,60,7,12,1.78],[-80,115,6,12,1.6]])stand(k,...line);
  sign(k,wall(-3,-57,pi,35),'TAMAN SAFARI PRIGEN',7,2.4,'#fff1ac',.8);
}

const group='Malang dan Kediri';
export const rows=[
  {group,id:'safariPrigen',name:'Taman Safari Prigen',alias:['The Grand Taman Safari Prigen','Taman Safari Indonesia II','Taman Safari 2 Prigen','Safari Adventure'],kind:'park',h:23,draw:safari,view:{zoom:565,bearing:164,pitch:48,portrait:[815,177,57],scaled:false}},
  {group,id:'rekreasiPrigen',name:'Safari Water World Prigen',alias:['Zona Rekreasi Prigen','Safari Waterworld'],kind:'park',h:25,draw:recreation,view:{zoom:347,bearing:199,pitch:49,portrait:[475,181,54],scaled:false}},
  {group,id:'baobabPrigen',name:'Baobab Safari Resort',alias:['Baobab Prigen'],kind:'hotel',h:24,draw:resort,view:{zoom:177,bearing:12,pitch:28,portrait:[240,10,37],scaled:false}}
];
