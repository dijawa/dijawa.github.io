import * as THREE from 'three';
import { parking, streetLife, housing } from './neighborhoods.js';
import { halim, halimStrip } from './flights.js';
import { freight, kelapa, pramuka } from './ports.js';
import { industrialSites } from './industry.js';

const white=0xfff5dd,teal=0x177778,blue=0x254c62,gold=0xf6b51e,red=0xc74a31;
const dome=new THREE.SphereGeometry(.5,24,12,0,Math.PI*2,0,Math.PI/2);
const drum=new THREE.CylinderGeometry(.5,.5,1,12);
const cone=new THREE.ConeGeometry(.5,1,10);

function mosque(k){
  const {shape,box}=k;
  box(0xd8c8af,0,.7,0,126,1.1,65);
  box(white,0,9,0,106,17,40);
  box(0xa19782,0,18,0,110,1.5,43);
  for(const s of [-1,1]){
    for(let i=-9;i<=9;i++){
      box(blue,i*5.4,7,s*20.2,4.3,10,.55);
      shape(drum,white,i*5.4+2.7,9,s*23,1.1,17,1.1);
      shape(dome,blue,i*5.4,12,s*20.1,4.3,4.3,1.5);
    }
    box(white,0,16,s*22,106,2.8,5);
    box(gold,0,17.7,s*22,107,.8,6);
    for(const u of [-1,0,1]){
      const x=u*57,z=s*28;
      shape(drum,white,x,19,z,4.3,38,4.3);
      for(const h of [8,27,36])shape(drum,0xc7ae85,x,h,z,6,1.6,6);
      shape(dome,gold,x,38,z,5,7,5);
      shape(cone,gold,x,43,z,.7,5,.7);
    }
  }
  for(const [x,z,w] of [[0,0,32],[-38,10,15],[38,10,15],[-38,-10,15],[38,-10,15]]){
    shape(drum,white,x,20,z,w,5,w);
    shape(drum,gold,x,22,z,w+1,1,w+1);
    shape(dome,gold,x,22,z,w,w*1.14,w);
    shape(cone,gold,x,24+w*.57,z,1.6,6,1.6);
  }
}

function campus(k){
  const {building,box,text}=k;
  for(const s of [-1,1]){
    building(s*26,0,20,49,25,0xe5c69f,null);
    for(let i=-4;i<=4;i++)box(0x824388,26*s+i*2.2,14,25,.68,27,.7);
  }
  building(0,-11,33,26,33,white,null);
  box(0x81407e,0,17,3,12,34,2);
  box(blue,0,5,8,31,1.3,11);
  text('GUNADARMA',0,28,4.1,15);
  streetLife(k,2,19);
}

function busTerminal(k,id){
  const {box,building,text}=k;
  const [w,d,color,title]={
    baranang:[134,59,0x347c60,'BARANANGSIANG'],
    jatijajar:[131,79,0x386b95,'JATIJAJAR'],
    bsdBus:[76,44,0xb75232,'BSD']
  }[id];
  box(0x868585,0,.73,0,w,.91,d);
  building(0,-d*.32,w*.89,d*.27,10,white,color);
  text('TERMINAL '+title,0,9,-d*.185+.88,Math.min(w*.5,38));
  for(let i=0;i<Math.floor(w/11)-1;i++){
    const u=-w*.5+9+i*11;
    box(white,u+4,1.23,3,.14,.07,15);
    box(color,u,5.9,-d*.14,9,.68,5);
    box(white,u,3.4,-d*.15,.45,5,.45);
    if(i%4===2)continue;
    const bus=k.frame(u,3,-.26);
    bus(blue,0,1.66,0,2.5,1,10.8);
    bus([gold,red,teal,white][i%4],0,2.6,0,2.62,1.9,11.5);
    bus(blue,0,3.89,0,2.64,1.27,11.54);
    bus(white,0,4.64,0,2.65,.3,11.5);
    for(let j=-4;j<=4;j+=2)bus(white,0,3.8,j,2.7,1.43,.14);
  }
  for(const s of [-1,1])streetLife(k,s*w*.29,d*.41);
  if(d>70)parking(box,0,28,15,1.25);
}

function market(k){
  const {building,box,text}=k;
  box(0xbeb29e,0,.65,0,155,1,84);
  for(let i=-2;i<=2;i++){
    building(i*27,-7,26.9,58,10,white,i%2?0x886044:0xaf5033);
    for(let j=-2;j<=2;j++)box(j%2?teal:red,i*27+j*5.3,4.28,23,5.25,.5,3.8);
    streetLife(k,i*27,27);
  }
  box(blue,0,10,23,46,6,2);
  text('PASAR MODERN BSD',0,10,24.1,36);
  for(const s of [-1,1])parking(box,s*42,37,17,1.2);
}

// Simplified OpenFreeMap raceway centreline, relative to the pit straight.
const course=[[2249,38999],[2260,38955],[2292,38931],[2447,38867],[2478,38849],
  [2500,38798],[2632,38275],[2643,38246],[2667,38240],[2725,38238],[2752,38252],
  [2753,38288],[2611,38588],[2592,38648],[2551,38912],[2537,38935],[2507,38935],
  [2479,38941],[2475,38961],[2484,38985],[2619,39362],[2627,39391],[2598,39422],
  [2552,39459],[2526,39492],[2494,39499],[2471,39474],[2261,39044]];
export function onCircuit(x,z){
  return course.some(([a,b],i)=>{
    const [u,v]=course[(i+1)%course.length],dx=u-a,dz=v-b;
    const t=THREE.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
    return (x-a-t*dx)**2+(z-b-t*dz)**2<15**2;
  });
}
function sentul(k){
  const {box,frame}=k;
  for(let i=0;i<course.length;i++){
    const [a,b]=course[i],[u,v]=course[(i+1)%course.length];
    const lane=frame((a+u)/2-2500,(b+v)/2-38870,Math.atan2(b-v,u-a));
    const length=Math.hypot(a-u,b-v);
    lane(0x494e51,0,.97,0,length+5,.59,17);
    for(const s of [-1,1]){
      lane(white,0,1.32,s*8,length,.12,1.2);
      if(k.detail)for(let j=4;j<length;j+=11)lane(red,j-length/2,1.41,s*8,5,.12,1.26);
    }
  }
  const stand=frame(-121,440,-1.15);
  stand(white,0,6,-27,221,12,16);
  stand(blue,0,11,-18,220,4,2);
  for(let j=-10;j<=10;j++)stand(red,j*10,4,-18,9,6,1);
  for(let j=0;j<9;j++)stand(j%2?red:white,0,2+j*1.5,26+j*2,273,3,2.3);
  stand(0xcdcfcf,0,21,34,278,1,26);
  for(let i=-6;i<=6;i++)stand(blue,i*21,11,44,.8,22,1);
  for(let j=0;j<12;j++)stand(j%2?white:blue,0,1.46,j*1.3-7,4,.18,1.3);
  box(blue,-80,11,363,12,22,12);
}

function tea(k){
  // Use the same surface for the hill and its contour rows.
  const height=(x,z)=>.4+(42+8*Math.sin(x*.07)*Math.sin(z*.06)+5*Math.sin(z*.09))
    *Math.cos(x*Math.PI/196)**2*Math.cos(z*Math.PI/176)**2;
  const surface=new THREE.PlaneGeometry(196,176,32,32).rotateX(-Math.PI/2);
  const p=surface.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)));
  k.shape(surface,0x8cae4d,0,0,0,1,1,1);
  surface.dispose();
  for(let j=1;j<=16;j++){
    const r=j*5;
    for(let i=0;i<40;i++){
      if(i===10 || i===30)continue;
      const point=a=>[Math.cos(a)*r*(1.06+.09*Math.sin(3*a)),Math.sin(a)*r*(1+.08*Math.sin(4*a))];
      const [x,z]=point(i*Math.PI/20),[u,v]=point((i+1)*Math.PI/20);
      k.beam(j%3?0x49823c:0x367045,[x,height(x,z)+.67,z],[u,height(u,v)+.67,v],1.55);
    }
  }
  k.building(0,0,9,7,4,white,red,0,42);
  for(let i=-4;i<=4;i++){
    k.tree(i*19,-85,12+i%3);
    for(const s of [-1,1])k.tree(s*(92+4*Math.sin(i)),i*19,9+i%4);
  }
}

function rice(k){
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    const x=i*7.8,z=j*13;
    k.box(0xa28d4c,x,.56,z,7.8,.73,13);
    k.box([0xa5be4a,0x8faf42,0xd3c846,0x76a593][(i+j+4)%4],x,.95,z,7.32,.23,12.5);
    if(k.detail)for(let s=-3;s<=3;s++)k.box(0x729339,x+s,1.15,z,.33,.24,12);
  }
  k.building(-15,-12,4,4,3,0x9e7747,0x95503a,0,1);
  k.tree(17,18,9);
}

export const regionalSites=[
  ...industrialSites,
  ['priok','Pelabuhan Tanjung Priok · Kapal kontainer',6174,-9020,1.53,149,163,56,freight,'transit'],
  ['kelapa','Pelabuhan Sunda Kelapa · Pinisi',-2680,-6720,Math.PI-.13,73,110,25,kelapa,'transit'],
  ['halim','Bandara Halim Perdanakusuma',5547,9284,.429,180,155,55,halim,'transit'],
  ['halimStrip','',6228,9426,.429,1460,320,3,halimStrip,'transit'],
  ['sentul','Sirkuit Internasional Sentul',2500,38870,0,295,657,25,sentul,'culture'],
  ['baranang','Terminal Baranangsiang · Bogor',-3220,46766,-.92,68,31,18,busTerminal,'transit'],
  ['puncak','Puncak · Perkebunan Teh Gunung Mas',15140,58010,0,100,90,52,tea,'park'],
  ['kubahEmas','Masjid Kubah Emas · Dian Al-Mahri',-6972,22425,-.34,64,34,47,mosque,'culture'],
  ['gunadarma','Universitas Gunadarma · Kampus D',-211,20723,.04,39,26,36,campus,'campus'],
  ['jatijajar','Terminal Jatijajar · Depok',2639,27085,-.02,68,42,19,busTerminal,'transit'],
  ['pasarBSD','Pasar Modern BSD City',-16639,13626,1.06,79,43,18,market,'market'],
  ['bsdBus','Terminal BSD · Serpong',-16584,13743,.51,40,24,18,busTerminal,'transit'],
  ['jababeka','Kawasan Industri Jababeka',34309,10613,1.551,148,115,39,freight,'landmark'],
  ['dryPort','Cikarang Dry Port · Bongkar muat',36370,9830,-.45,148,115,39,freight,'landmark'],
  ['pramuka','Pulau Pramuka · Dermaga, resor dan mercusuar',-24671,-48112,-Math.PI/2,101,174,32,pramuka,'transit'],
  ['sawah','Persawahan · Bogor',2122,50142,0,22,22,12,rice,'park'],
  ...housing
];
