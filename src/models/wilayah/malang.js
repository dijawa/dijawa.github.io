import * as prigen from './kota/prigen.js';
import * as batu from './kota/batu.js';
import * as kotaMalang from './kota/malang.js';
import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { sign } from '../bsd-landmarks.js';
import { embankment, facet, hipped, pitched, raised, round, row, wall } from '../kawasan/bogor.js';

const group='Malang dan Kediri',pi=Math.PI,sides=[-1,1];
const ivory=0xf4e8cb,trim=0xfff5e0,stone=0x817c70,shadow=0x48423c,wood=0x663c26,
  brass=0xeab841,steel=0x475567,glass=0x285269,red=0xba4030,grass=0x7ea94a;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),spire=new THREE.ConeGeometry(.5,1,8),
  taper=new THREE.CylinderGeometry(.24,.5,1,8),ball=new THREE.SphereGeometry(.5,12,8),
  crown=new THREE.IcosahedronGeometry(.5,0),cap=new THREE.SphereGeometry(.5,24,10,0,2*pi,0,pi/2),dish=new THREE.SphereGeometry(.5,10,4,0,2*pi,0,pi/2),post=new THREE.CylinderGeometry(.5,.5,1,8);
const circle=r=>Array.from({length:32},(_,i)=>[r*Math.cos(i*pi/16),r*Math.sin(i*pi/16)]).flat();
const rect=(x,z)=>[-x,-z,x,-z,x,z,-x,z];

// Axes and footprints in metres from the OSM park, buildings and dam crest.
export const plans={
  ...kotaMalang.plans,
  tuguMalang:[641779,198525,0,121,121,25,[circle(60)]],
  kayutangan:[641434.45,198922.11,-1.8284,15.1,40.4,34,[[-7.5,20.2,-7.5,-13,-4.6,-13,-4.6,-18,-3,-20.2,2,-20.2,4,-18,4,-13,7.5,-13,7.5,20.2]]],
  candiSingosari:[645085.61,188643.11,1.0225,15.6,15.1,15,[rect(7.8,7.55)]],
  ...prigen.plans,
  ...batu.plans,
  gumul:[578500.08,180700.98,-.3151,94,94,26,[circle(47)]],
  dhoho:[566028.46,174751.3,-.9623,180.4,144.5,28,[[-90,-65,-83,-72,83,-72,89,-65,90,47,84,56,46,56,32,70,26,72,-26,72,-46,57,-82,57,-87,53]]],
  apronDhoho:[566028.46,174751.3,-.9623,610,155,1,[[-285,-74,-285,-95,-235,-95,-235,-227,287,-229,287,-204,343,-204,343,-172,275,-172,275,-95,322,-95,322,-74]]],
  runwayDhoho:[566028.46,174751.3,-.9623,3294,45,1,[[-2951,-543,343,-572,343,-526,-2951,-497]]],
  makamSoekarno:[591098.09,210403.52,-.4849,22.7,23.8,14,[rect(11.35,11.9)]],
  penataran:[594777.54,202858.99,-.4478,220,130,12,[[-105,-65,-85,-65,-83,-30,-20,-34,-17,-58,68,-65,71,10,87,25,107,26,110,63,73,65,71,25,53,22,-110,25]]],
  sutami:[621067.5,218726,1.3478,774,190,24,[[-389,-54,-337,-99,-266,-108,-185,-111,-81,-174,38,-165,164,-126,236,-77,395,-14,390,19,-390,19]]],
  jembatanLama:[572464,180472.9,-.1263,163,11.6,18,[rect(81.5,5.8)]],
  candiJawi:[645751.9,163748.8,.9395,44,44,26,[rect(22,22)]],
  gadingPrigen:[650748,169311,1.81,50,58,18,[[-19,6,19,6,19,-14,-3,-52,-31,-44,-29,-30]]],
  alunPasuruan:[671953.7,161472.8,-.4395,111,130,30,[[-52,-69,52,-69,52,-28,50,4,49,60,45,62,-54,62,-57,58,-56.5,-64]]],
  anwarPas:[671953.7,161472.8,-.4395,62,64,34,[[-144.9,-39.2,-120.1,-43.1,-83.1,-47.3,-83.1,-34.8,-105,-32.8,-104.2,2.3,-83.9,2.2,-84.2,13.5,-128.3,16.1,-142.3,17]]],
  payungPas:[671953.7,161472.8,-.4395,26,72,12,[[-57.6,-55.4,-59,16.4,-83.4,16.1,-83.9,2.2,-82.8,-55.8]]],
  tumpakSewu:[673108,226545,0,250,250,112,[[-60,-98,20,-104,62,-90,86,-60,96,-10,92,52,70,84,30,100,-52,98,-96,62,-106,0,-96,-60]]]
};
Object.assign(footprints,plans);

function tugu({shape,box,lake,beam,tree,detail}){
  const disk=(color,y,d,h)=>shape(drum,color,0,y,0,d,h,d);
  disk(grass,.35,119,.55);
  disk(ivory,.65,82,.25);
  disk(grass,.8,76,.13);
  lake(0,0,57.5,57.5);
  for(let i=0;i<8;i++){
    const a=i*pi/4+.18,x=Math.sin(a),z=Math.cos(a);
    box(0xcfbaa1,x*44,.74,z*44,3.6,.3,30,a);
    if(detail)for(const sign of sides){
      const b=a+sign*.21;
      tree(51*Math.sin(b),51*Math.cos(b),9+i%3);
      for(let j=0;j<5;j++){
        const c=b+sign*j*.037,r=19+Math.sin(i+j)*5;
        shape(drum,0x679554,r*Math.sin(c),1.23,r*Math.cos(c),2,.09,1.35,c);
        shape(ball,0xea91ad,r*Math.sin(c),1.43,r*Math.cos(c),.6,.32,.6);
      }
    }
  }
  for(let i=0;i<7;i++)disk(i%2?shadow:stone,1.38+i*.48,17-i*1.8,.53);
  disk(0x343d39,5.75,5.3,2.4);
  disk(red,7,5.8,.7);
  disk(brass,7.56,5.1,.45);
  shape(taper,shadow,0,14.7,0,3.65,14,3.65);
  shape(spire,brass,0,23.25,0,1.65,3.5,1.65);
  if(detail)for(const s of sides)for(const t of sides)
    beam(0xb7ac8d,[s*1.14,7.7,t*1.14],[s*.54,21.6,t*.54],.13);
}

function church(k){
  const {box,shape,beam,detail}=k;
  box(ivory,0,5.6,2.5,14.4,11,34);
  pitched(k,0,2.5,35,15.4,11,6.3,steel,pi/2);
  shape(drum,ivory,0,4.8,-15.3,9.5,9.6,9.5);
  shape(spire,steel,0,11.6,-15.3,10,4,10);
  for(const s of sides){
    const x=s*5.45;
    box(trim,x,9,18,4.1,18,4.6);
    for(const y of [1,10,13.6,17.8])box(0xcebea0,x,y,18,4.45,.52,4.95);
    shape(spire,0x46525a,x,24.7,18,5.15,13.6,5.15);
    box(brass,x,32.4,18,.18,3,.18);
    box(brass,x,33,18,1.6,.18,.18);
    for(const y of [3,10.4,14.2])shape(round,glass,x,y,20.33,1.65,y===3?5:2.95,.14);
    for(let i=0;i<7;i++){
      const z=-13+i*4.2;
      box(trim,7.28*s,5.6,z,.7,11.2,.6);
      if(detail)shape(round,glass,7.21*s,3,z+1.95,1.95,6,.15,s*pi/2);
    }
  }
  facet(k,ivory,[[-4,11,19.7],[4,11,19.7],[0,17.3,19.7]],[0,0,1]);
  for(const s of sides)beam(trim,[0,17.6,19.8],[s*4,11,19.8],.33);
  shape(round,stone,0,.1,19.6,5.3,6.9,.4);
  shape(round,wood,0,.1,20.05,4,5.9,.2);
  shape(ball,glass,0,9.7,19.55,4.2,4.2,.6);
  if(detail)for(let i=0;i<6;i++)beam(brass,[0,9.7,19.9],[1.9*Math.cos(i*pi/3),9.7+1.9*Math.sin(i*pi/3),19.9],.08);
}

// Receding stone courses, with a separate lintel and jambs on every face.
function shrine({box,frame,detail},x,z,s){
  const tier=(y,h,w,c)=>box(c,x,(y+h/2)*s,z,w*s,h*s,w*s);
  tier(0,1.7,15,stone);
  tier(1.7,.4,15.4,shadow);
  tier(2.1,4,10,0x837866);
  tier(6.1,.45,11.2,stone);
  tier(6.55,4.7,6.4,0x938572);
  for(let i=0;i<6;i++)tier(11.25+i*.6,.62,8.4-i*1.15,i%2?stone:shadow);
  for(let i=0;i<4;i++){
    const wall=frame(x,z,i*pi/2),b=(c,u,y,v,w,h,d)=>wall(c,u*s,y*s,v*s,w*s,h*s,d*s);
    b(stone,0,4.1,5,5,4,2.1);
    b(shadow,0,3.8,6.1,2.4,3.5,.3);
    b(stone,0,6.1,5.4,5.6,.65,2.6);
    b(shadow,0,8.7,3.23,1.6,2.85,.15);
    if(detail){
      for(const a of sides)for(const j of [0,1]){
        b(0xada08b,a*(1.5+j*.48),3.82,6.28,.36,3.42,.55);
        b(shadow,a*(4.2+j*1.8),1.05,7.5,1.32,.79,.13);
      }
      for(let j=0;j<4;j++)b(stone,0,.3+j*.48,8.1-j*.5,3,.5,.54);
      for(let j=0;j<3;j++)b(j%2?stone:shadow,0,6.6+j*.42,5.45,4.9-j*1.1,.48,2.1-j*.62);
    }
  }
}

function museum(k){
  batu.exhibits(k);
  const {detail}=k,x=92.16,z=-18.33,a=-.0767,box=k.frame(x,z,a);
  const point=([u,y,v])=>[x+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a)];
  const shape=(g,c,u,y,v,w,h,d)=>k.shape(g,c,...point([u,y,v]),w,h,d,a);
  box(ivory,0,6,0,45,12,42);
  box(glass,0,8,21,42,6,.5);
  for(const s of sides){
    box(red,s*20,7,19,4.5,14,6);
    box(steel,s*21,14,19,5.8,.7,7);
    box(glass,s*22.55,8,0,.4,5.5,34);
    for(let i=-3;i<=3;i++)box(red,s*22.8,8,i*5,.48,6,.3);
  }
  box(steel,0,12.2,0,45.5,.55,42);
  box(glass,0,3.2,21.3,14,6.3,.6);
  box(brass,0,6.5,23,35,1.9,5.5);
  sign(k,wall(x,z,a,35),'MUSEUM ANGKUT',6.5,1.6,'#203d55',25.81);
  if(detail)for(let i=-7;i<=7;i++)box(trim,i*2.4,8,21.39,.25,6,.22);
  // The rooftop aircraft faces across the main hall.
  shape(ball,trim,0,16,-3,35,4.9,4.6);
  box(trim,-1,15.8,-3,5,.53,34);
  box(trim,12,16,-3,3,.43,13);
  facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]].map(point),[0,0,1]);
  facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]].map(point),[0,0,-1]);
  for(const s of sides){
    shape(ball,red,-2.8,14.7,-3+s*7,5,2.3,2.3);
    if(detail)for(let i=-5;i<6;i++)box(steel,i*2,16.6,-3+s*2.22,.95,.55,.3);
  }
}

function gumul(k){
  const {box,shape,frame,detail}=k;
  shape(drum,grass,0,.35,0,92,.6,92);
  shape(drum,0xc0784f,0,.79,0,52,.46,52);
  for(let i=0;i<4;i++){
    const wall=frame(0,0,i*pi/2);
    wall(ivory,0,.86,29,8,.4,34);
    // Arched openings pass all the way through both axes.
    for(let j=0;j<12;j++){
      const x=j-5.5,h=11+5*Math.sqrt(1-(x/6)**2);
      wall(ivory,x,(h+17)/2,10,1.01,17-h,8.1);
      if(detail)wall(brass,x,h+.45,14.12,1.03,.88,.44);
    }
    for(const s of sides){
      wall(0xf1d496,10*s,9,10,8,16,8);
      wall(0xa48860,10*s,1.95,10,8.6,2,8.6);
      wall(0xc49054,10*s,8.6,14.1,5,9.9,.44);
      if(detail){
        for(let j=0;j<5;j++)wall(0xd9b574,10*s,4.8+1.9*j,14.37,4.3,.98,.3);
        for(const v of [6.3,13.7])wall(trim,v*s,9.7,14.28,.68,13.8,.64);
      }
    }
    wall(0x9d7542,0,20.6,14.11,27,4,.32);
    if(detail)for(let j=-9;j<=9;j++)wall(ivory,j*1.4,20.6,14.35,.54,3.6,.48);
  }
  for(const [y,w,h,c] of [[17.6,29.9,1.5,ivory],[20.6,28,4.6,0xd6be88],[23.2,30,.85,wood],[24,29,.8,brass]])
    box(c,0,y,0,w,h,w);
  shape(drum,steel,0,24.7,0,11,1,11);
  shape(ball,0x858787,0,25,0,9,2,9);
}

// Terminal roof curves towards a circular skylight over the forecourt.
function airport(k){
  const {box,beam,shape,detail,text}=k;
  // Runway 14/32, the apron and the taxiway follow OSM ways
  // 717055317, 1155729370 and 704722523 in the terminal's frame.
  const runway=k.frame(-1304,-534.5,Math.atan2(29,3294));
  runway(0x555b60,0,.35,0,3294,.58,45);
  for(let i=-26;i<=26;i++)runway(trim,i*60,.7,0,28,.1,1.4);
  for(const s of sides){
    runway(trim,0,.69,s*21,3294,.1,.65);
    for(let i=-5;i<=5;i++)if(i)runway(trim,s*1600,.7,i*3.6,36,.1,1.9);
  }
  box(0xb4b9b8,26,.33,-150,522,.55,153);
  box(0xb4b9b8,19,.31,-84,607,.52,21);
  const taxi=[[-867,-539],[-740,-539],[-656,-521],[-552,-476],[-474,-428],[-459,-403],[-455,-243],[-439,-225],[-407,-217],[-211,-228],[300,-227],[320,-240],[330,-263],[332,-508],[322,-534],[288,-549]];
  for(let i=1;i<taxi.length;i++){
    const [x,z]=taxi[i-1],[u,v]=taxi[i],t=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
    t(0x777b7c,0,.29,0,Math.hypot(u-x,v-z)+6,.53,23);
    t(brass,0,.66,0,Math.hypot(u-x,v-z)+1,.1,.62);
  }
  shape(drum,trim,-771,10,-211,10,20,10);
  shape(drum,glass,-771,23,-211,16,6,16);
  shape(drum,brass,-771,26.6,-211,18,1.2,18);
  box(steel,0,3.5,-13,170,7,108);
  box(glass,0,11,-13,169,9,106);
  box(0xbdbbb4,0,7,-13,173,.8,110);
  const spans=detail?64:28;
  const roof=(i,r)=>{
    const a=2*pi*i/spans,c=Math.cos(a),s=Math.sin(a);
    const edge=1/Math.max(Math.abs(c)/90,Math.abs(s)/(s>0?39:105));
    const d=13+(edge-13)*r;
    return [c*d,17.3+6.8*(1-r)**2+3.6*(c*d/90)**2,33+s*d];
  };
  for(let i=0;i<spans;i++){
    for(let j=0;j<5;j++){
      const a=roof(i,j/5),b=roof(i+1,j/5),c=roof(i+1,(j+1)/5),d=roof(i,(j+1)/5);
      facet(k,(i+j)%2?0xdfdcd1:0xede9df,[a,b,c,d]);
      facet(k,0xb79a72,[a,b,c,d].map(([x,y,z])=>[x,y-.35,z]),[0,-1,0]);
    }
    beam(brass,roof(i,0),roof(i+1,0),.48);
    beam(ivory,roof(i,1),roof(i+1,1),.55);
  }
  for(let i=-5;i<=5;i++){
    const x=i*15;
    for(const s of sides)beam(trim,[x,0,52],[x+5*s,17.8,54],.64);
    if(detail)for(let j=-1;j<=1;j++)box(0x99aab2,x+j*5,11.7,40.2,.36,9.4,.65);
  }
  for(const x of [-50,-10,33]){
    box(steel,x,6,-85,6,4,39);
    box(trim,x,8.2,-85,6.5,.52,39);
    shape(drum,ivory,x,4,-105,7,8,7);
    box(trim,x-12,6,-110,29,4,4,.38);
    box(brass,x,.74,-158,.5,.1,90);
  }
  text('DHOHO',0,12,40.8,24);
}

function mausoleum(k){
  const {box,detail}=k;
  box(0xcbb794,0,.4,0,22.7,.8,23.8);
  for(const s of sides)for(let i=-2;i<=2;i++){
    box(wood,s*9,3.2,i*4.5,.59,5,.59);
    if(Math.abs(i)<2)box(wood,i*4.5,3.2,s*9,.59,5,.59);
  }
  hipped(k,0,0,21,22,5.3,2.6,0x634c3a,{cut:.53,eave:wood});
  hipped(k,0,0,10.2,11.2,7.95,5.2,0x473f37,{over:.42,eave:brass});
  box(brass,0,13.35,0,.56,.5,2.35);
  for(let i=-1;i<=1;i++){
    box(trim,i*3,1.16,0,2.1,.74,4.3);
    box(0x923e39,i*3,1.57,0,1.58,.18,3.6);
    box(shadow,i*3,2.06,-1.96,1.72,1.47,.4);
    if(detail)for(let j=-1;j<=1;j++)box(0xe79790,i*3+j*.5,1.71,0,.24,.1,3.2);
  }
  if(detail)for(const s of sides)for(let i=-8;i<=8;i++)
    box(brass,i,4.87,s*9,.23,.74,.26);
}

function penataran(k){
  const {box,tree,detail}=k;
  box(grass,-19,.29,-3,175,.55,49);
  box(grass,25,.29,-36,82,.55,37);
  box(0xd5bf95,-16,.65,-3,174,.2,3);
  for(const x of [-42,7]){
    box(stone,x,1.24,9,2.4,1.64,20);
    box(stone,x,1.24,-17,2.4,1.64,21);
    for(const s of sides)for(let i=0;i<5;i++)
      box(shadow,x,2.3+i*.62,-3+s*5,4-i*.54,.66,4.4-i*.54);
  }
  // Pendopo Teras and the dated temple on the western court.
  for(let i=0;i<3;i++)box(i%2?shadow:stone,-77,1+i*.64,8,27-i*1.6,.67,13-i*1.6);
  shrine(k,-54,-15,.68);
  shrine(k,-13,-15,.55);
  for(let i=0;i<3;i++){
    const w=35-i*5,d=31-i*4;
    box(stone,42,2.1+i*3.1,-18,w,3.15,d);
    box(shadow,42,3.63+i*3.1,-18,w+1.3,.56,d+1.3);
    if(detail)for(const s of sides)for(let j=-3;j<=3;j++)
      box(0xab9780,42+j*(w-3)/7,2.1+i*3.1,-18+s*d/2,2.55,1.64,.6);
  }
  for(const s of sides)for(let j=0;j<15;j++)
    box(0x9c907b,18+j,1+j*.62,-18+s*7,1.08,.7,3);
  for(const x of [33,51])for(const z of [-25,-11])box(shadow,x,10.7,z,2.8,1.34,2.8);
  if(detail)for(let i=0;i<10;i++)tree(i*16-94,17,6+i%3);
}

function dam(k){
  const {box,beam,detail}=k;
  // Local X follows the service road. The reservoir lies on the positive Z side.
  embankment(k,{from:-400,to:400,top:12,width:10,
    up:{run:2.2,colors:[0x72934b,0x79994d,0x6b8b46]},down:{run:2,colors:[0x9f9987,0xaaa391]},road:steel});
  for(const s of sides)box(trim,0,12.42,s*4.8,770,1,.34);
  for(const x of [-370,370]){
    box(ivory,x,15,0,11,6,9);
    hipped(k,x,0,12,10,18,3,red);
  }
  if(detail)for(let i=-17;i<=17;i++){
    const x=20*i;
    box(ivory,x,12.04,0,7,.08,.28);
    beam(steel,[x,12,-4],[x,18,-4],.14);
    box(trim,x,18,-3,1,.29,2.5);
  }
}

// The iron bridge of 1869. The map already draws its carriageway, which rises
// 7.2 m to the middle; girders, screw piles, footways and railings follow it.
function ironBridge(k){
  const {box,beam,detail}=k,iron=0x4d5556,rust=0x6b5a4c,rail=0xe9ecea,timber=0x8c7c68,L=81.4;
  const y=u=>8.35-7.2*Math.min(1,Math.abs(u)/81.6),n=detail?24:8,P=(u,dy,v)=>[u,y(u)+dy,v];
  for(let i=0;i<n;i++){
    const a=-L+2*L*i/n,b=a+2*L/n;
    facet(k,timber,[P(a,-1.12,-4),P(b,-1.12,-4),P(b,-1.12,4),P(a,-1.12,4)]);
    facet(k,rust,[P(a,-1.3,-4.3),P(b,-1.3,-4.3),P(b,-1.3,4.3),P(a,-1.3,4.3)],[0,-1,0]);
    for(const s of sides){
      for(const [v,o] of [[4.42,1],[4.2,-1]])facet(k,iron,[P(a,-1.75,s*v),P(b,-1.75,s*v),P(b,-.12,s*v),P(a,-.12,s*v)],[0,0,s*o]);
      for(const d of [-1.72,-.2])beam(rust,P(a,d,s*4.45),P(b,d,s*4.45),.16);
      facet(k,timber,[P(a,.06,s*4.1),P(b,.06,s*4.1),P(b,.06,s*5.5),P(a,.06,s*5.5)]);
      facet(k,rust,[P(a,-.12,s*4.4),P(b,-.12,s*4.4),P(b,-.12,s*5.5),P(a,-.12,s*5.5)],[0,-1,0]);
      facet(k,0x74665a,[P(a,-.12,s*5.5),P(b,-.12,s*5.5),P(b,.06,s*5.5),P(a,.06,s*5.5)],[0,0,s]);
      for(const h of detail?[.5,.85,1.2]:[.5,1.2])beam(rail,P(a,h,s*5.35),P(b,h,s*5.35),h>1?.08:.05);
      if(detail)for(let j=0;j<3;j++){
        const u=a+(j+.5)*(b-a)/3;
        box(rail,u,y(u)+.62,s*5.35,.12,1.16,.12);
        box(rust,u,y(u)-.95,s*4.5,.14,1.5,.12);
      }
    }
  }
  // Pairs of screw piles with crossed braces below every span.
  for(let i=-5;i<=5;i++){
    const u=i*12.2,t=y(u)-1.75;
    if(t<1.2)continue;
    for(const a of sides){
      box(rust,u+a*1.1,t-.1,0,.4,.4,9);
      for(const v of [-3.8,0,3.8])beam(iron,[u+a*1.1,0,v],[u+a*1.1,t,v],.24);
      if(detail&&t>2)for(const v of [-3.8,0]){beam(rust,[u+a*1.1,.7,v],[u+a*1.1,t-.4,v+3.8],.08);beam(rust,[u+a*1.1,t-.4,v],[u+a*1.1,.7,v+3.8],.08);}
    }
    for(const v of [-3.8,3.8])beam(rust,[u-1.1,t-.4,v],[u+1.1,.7,v],.08);
  }
  for(const s of sides)box(0xa49a86,s*77,.5,0,8,1,10.6);
  // Lamp arches over the roadway.
  for(let i=-3;i<=3;i++){
    const u=i*21,b=y(u),q=t=>[u,b+5.3+1.5*Math.sin(t*pi),-5.2+10.4*t];
    for(const s of sides){beam(0x596266,[u,b,s*5.2],[u,b+5.3,s*5.2],.09);box(0x3d464a,u,b+5.05,s*4.5,.35,.16,1);}
    const m=detail?8:3;for(let j=0;j<m;j++)beam(0x596266,q(j/m),q((j+1)/m),.07);
  }
}

function jawi(k){
  const {box,shape,frame,detail,beam}=k,brick=0x9a5a41,lawn=0x7c9a48,dark=0x625c52,mid=0x7b7365,pale=0x9c9482;
  // Brick curb, moat with lotus, a grass berm and the walled court.
  const edge=(c,r,w,y,h)=>{for(const s of sides){box(c,0,y,s*r,2*r+w,h,w);box(c,s*r,y,0,w,h,2*r-w);}};
  box(0x3c5a52,0,.2,0,43,.24,43);
  edge(brick,21.6,.7,.4,.8);
  box(lawn,0,.55,0,36.4,1.1,36.4);
  edge(0x7c4a37,18.3,.25,.45,.9);
  edge(brick,15.6,.7,1.15,2.3);
  edge(0xb27a5e,15.6,.9,2.35,.16);
  box(0xa9977b,3,1.14,1,16,.1,22);
  box(0xa9977b,-5.8,1.16,11,3,.1,9);
  box(0x8f8673,-5.8,.55,19.8,2.8,1.1,5);
  for(let i=0;i<4;i++)box(0xa06a50,-5.8,1.2+i*.32,16.9-i*.35,2.6,.34,1);
  box(0xa06a50,-5.8,1.75,15.6,2.6,1.3,1.1);
  if(detail)for(let i=0;i<70;i++){
    const t=(i*37%80)/80*39-19.5,v=19.3+i%3*.75,q=i%4,[x,z]=[[t,v],[t,-v],[v,t],[-v,t]][q];
    if(q||Math.abs(x+5.8)>2)shape(drum,i%3?0x6f9a55:0x9dbb6a,x,.36,z,.9,.08,.9);
  }
  // Fallen stones laid out in front of the temple.
  for(let i=0;i<16;i++)box(i%2?mid:pale,4+(i*5%9),1.35,9+(i>>2)*.9,1+i%3*.3,.5+i%2*.3,.8);
  const X=2.5,Z=-3,tier=(y,h,w,c,d=w)=>box(c,X,1.1+y+h/2,Z,w,h,d);
  for(const [y,h,w,c] of [[0,.8,11.6,dark],[.8,.7,10.8,mid],[1.5,.4,11.2,dark],[1.9,1.5,9.6,mid],[3.4,.4,10.4,pale],[3.8,.5,9.8,dark],[4.3,.9,7.9,mid],[5.2,.4,8.7,pale],[5.6,.6,7.6,dark],[6.2,.4,6,mid],[6.6,4.3,4.8,pale],[10.9,.35,5.4,mid],[11.25,.35,6,pale],[11.6,.5,6.6,mid]])tier(y,h,w,c);
  for(let i=0;i<11;i++){
    const w=5.9-i*.4,y=12.1+i*.8;
    tier(y,.5,w-.5,dark);tier(y+.48,.34,w,i%2?pale:mid);
    if(detail)for(const a of sides)for(const b of sides){box(pale,X+a*w*.42,1.1+y+1,Z+b*w*.42,.5,.55,.5);}
    if(detail&&i<9)for(let j=0;j<4;j++)frame(X,Z,j*pi/2)(pale,0,1.1+y+1,w/2-.12,.8,.6,.34);
  }
  tier(20.9,1.3,1.7,mid);tier(22.2,.3,2,pale);
  shape(ball,mid,X,24,Z,1.5,1.7,1.5);shape(spire,mid,X,25.2,Z,.6,1.4,.6);
  for(let i=0;i<4;i++){
    const b=frame(X,Z,i*pi/2),f=(c,u,y,v,w,h,d)=>b(c,u,y+1.1,v,w,h,d);
    // Doorway in front, niches elsewhere, each below a Kala head.
    f(mid,0,8.4,2.4,2.3,3.7,.7);f(0x24221f,0,8.1,2.72,1.1,2.8,.16);
    f(dark,0,10.5,2.75,2.1,.95,.6);f(pale,0,11.1,2.75,1.3,.5,.5);
    for(const s of sides){f(0xb0a791,s*2.05,8.7,2.45,.62,4,.24);if(detail)f(dark,s*1.42,8.6,2.45,.4,2.6,.2);}
    if(detail)for(let j=-3;j<=3;j++){f(j%2?pale:dark,j*1.25,2.7,4.84,.85,1,.16);f(j%2?dark:pale,j*1.02,4.75,3.99,.7,.55,.16);f(pale,j*1.5,1.1,5.42,.9,.4,.14);}
  }
  // The steep stair between two cheek walls.
  const st=(c,u,y,v,w,h,d)=>box(c,X+u,1.1+y,Z+v,w,h,d);
  for(let i=0;i<14;i++)st(i%2?mid:pale,0,(i+1)*.225,8.9-i*.42,1.9,(i+1)*.45,.44);
  for(const s of sides){
    for(let i=0;i<4;i++)st(i%2?dark:mid,s*1.6,.75+i*.75,8.3-i*1.15,1.2,1.5+i*1.5,1.6);
    st(pale,s*1.6,1.9,8.4,1.45,.8,1.1);shape(ball,mid,X+s*1.6,3.9,Z+8.2,1.3,1.7,1.4);
  }
  for(const [x,z] of [[-12,-12],[-13,3],[12,-13],[-8,-6],[13,8]])shape(ball,0x4f7d3d,x,1.7,z,1.7,1.5,1.7);
}

// Gate of two crossed tusks, with the painted board further up the drive.
function tusks(k){
  const {box,shape,beam,frame,detail}=k,round3=ball,disc=detail?drum:post,bone=0xf3ead2,jade=0x1f7a4c;
  const n=detail?18:8,m=detail?12:6;
  for(const s of sides){
    const c=t=>[s*(11*(1-t)**3+34.5*t*(1-t)**2+18*t*t*(1-t)-4.4*t**3),27*t*(1-t)**2+45*t*t*(1-t)+17*t**3];
    const ringAt=i=>{const t=i/n,[x,y]=c(t),[a,b]=c(Math.max(0,t-.01)),[d,e]=c(Math.min(1,t+.01)),l=Math.hypot(d-a,e-b),r=1.35*(1-t)**.62+.05;
      return [...Array(m)].map((_,j)=>{const q=j*2*pi/m,o=r*Math.cos(q);return [x+(e-b)/l*o,y-(d-a)/l*o,s*.6*t*1.3+r*Math.sin(q)];});};
    for(let i=0;i<n;i++){
      const a=ringAt(i),b=ringAt(i+1),mid=v=>v.reduce((p,q)=>p.map((e,j)=>e+q[j]/m),[0,0,0]),g=mid(a);
      for(let j=0;j<m;j++){const h=(j+1)%m;facet(k,i>n-3?0xe5d5b0:bone,[a[j],a[h],b[h],b[j]],[(a[j][0]+a[h][0])/2-g[0],(a[j][1]+a[h][1])/2-g[1],(a[j][2]+a[h][2])/2-g[2]]);}
    }
    shape(disc,brass,s*11,.35,0,3.3,.7,3.3);
    // Tall painted boards on both sides.
    for(const u of [-2.2,2.2])box(steel,s*15.8+u,4,.2,.2,8,.2);
    box(s>0?0x2f7d50:0xd8d06a,s*15.8,6.2,.5,5,8.6,.3);
    box(s>0?0xe8a13a:0x6fae3e,s*15.8,4,.7,4.6,3.6,.12);
    shape(detail?ball:crown,s>0?0xe88f2c:0xd9b36a,s*15.8,4.6,.8,3,2.8,.5);
    if(detail)for(const e of sides){shape(ball,0x2b2622,s*15.8+e*.6,5,1.05,.4,.5,.2);shape(ball,s>0?0xe88f2c:0xd9b36a,s*15.8+e*1.2,5.9,.8,.9,.9,.4);}
    const f=wall(s*15.8,.6,0,5);
    if(detail)sign(k,f,s>0?'SAFARI PRIGEN':'5 MENIT LAGI',9,.5,s>0?'#ffffff':'#1f5a35',.12);
    if(detail)sign(k,f,'TAMAN SAFARI',7.7,.46,s>0?'#ffe07a':'#1f5a35',.12);
    if(detail)for(let i=0;i<9;i++)box(i%2?0x22262a:trim,s*(10.8+i*.02),.25,-2.4-i*1.1,.4,.5,1.1);
  }
  const f=frame(-17.1,-43.8,.376),w=wall(-17.1,-43.8,.376,21);
  for(const s of sides){f(jade,s*10.2,3.6,0,.9,7.2,.9);for(let i=0;i<4;i++)f(i%2?0xe6c77a:0x7b5a33,s*10.2,1+i*1.6,0,1,.7,1);}
  f(0x2f3a3f,0,8.3,0,21,4.8,.5);
  for(const s of sides){
    f(0x3aa0cf,-3.2*s,8.3,s*.32,13.8,4.3,.14);f(0x8cc152,7*s,8.3,s*.32,6.2,4.3,.14);f(jade,0,6.2,s*.36,20.6,.5,.14);
    const g=s>0?w:wall(-17.1,-43.8,.376+pi,21);
    sign(k,g,"Let's Go Safari!",8.5,1.7,'#ffffff',.5,-3.2);
    sign(k,g,'TAMAN SAFARI PRIGEN',11.6,1.25,'#1f7a4c',.1,1);
    for(let i=0;i<6;i++)f(i%2?0x1d2023:0xffffff,s*(4.7+i*.9),8.4,s*.42,.5,2.8,.1);
  }
  f(steel,0,11,0,20,.2,.2);
  facet(k,jade,[[-26.6,11,-40],[-24.6,11,-40.8],[-25.6,12.8,-40.4]],[.37,0,.93]);
  // Thatched guard hut and a giraffe on the median, cartoon animals beside the road.
  const hut=[-13.6,-35.6];
  shape(disc,0x6d5a45,hut[0],.8,hut[1],2.8,1.6,2.8);
  for(let i=0;i<8;i++){const a=i*pi/4;beam(0x4d3b2b,[hut[0]+1.5*Math.sin(a),0,hut[1]+1.5*Math.cos(a)],[hut[0]+1.5*Math.sin(a),3,hut[1]+1.5*Math.cos(a)],.12);}
  shape(taper,0x9b8c72,hut[0],3.7,hut[1],5.6,1.7,5.6);shape(taper,0xb3a37f,hut[0],4.9,hut[1],2.4,1,2.4);
  const animal=(x,z,c,h,neck,yaw)=>{
    const ball=detail?round3:crown;
    const g=frame(x,z,yaw),at=(u,y,v)=>[x+u*Math.cos(yaw)+v*Math.sin(yaw),y,z-u*Math.sin(yaw)+v*Math.cos(yaw)],q=(c,u,y,v,...r)=>{const [a,b,d]=at(u,y,v);shape(ball,c,a,b,d,...r,yaw);};
    g(0x9a5a41,0,.4,0,2.4,.8,2.4);
    q(c,0,1+h*.42,0,h*.62,h*.72,h*.56);q(trim,0,1+h*.38,h*.12,h*.42,h*.52,h*.4);
    for(const s of sides){q(c,s*h*.17,1,h*.05,h*.24,h*.34,h*.3);if(detail)q(c,s*h*.34,1+h*.5,h*.1,h*.16,h*.42,h*.18);q(c,s*h*.17,1+h*(.98+neck),0,h*.17,h*.22,h*.1);if(detail)q(0x1e1c1a,s*h*.09,1+h*(.84+neck),h*.2,h*.07,h*.09,h*.05);}
    if(neck)beam(c,at(0,1+h*.6,0),at(0,1+h*(.8+neck),h*.05),h*.11);
    q(c,0,1+h*(.8+neck),h*.03,h*.4,h*.38,h*.38);q(trim,0,1+h*(.73+neck),h*.18,h*.24,h*.2,h*.2);
    if(neck&&detail)for(let i=0;i<14;i++)q(0x8a5427,Math.sin(i*2.4)*h*.27*(i<8?1:.42),1+h*(i<8?.3+i*.05:.62+(i-8)*.06),Math.cos(i*2.4)*h*.25*(i<8?1:.42),h*.1,h*.1,h*.1);
  };
  animal(-10.9,-31,0xe5b64c,2.6,.75,.1);
  animal(16,-7,0x7f94a8,2.6,0,-.5);animal(17,-11.5,0xb9773b,2.3,0,-.5);
  animal(-17,-9,0x8b6a48,2.5,0,.5);animal(-19.5,-14,0xd79a3c,2.3,0,.5);
  if(detail)for(let i=0;i<7;i++)shape(ball,[0xd2453a,0x5c8a43,0xe6b43a][i%3],14.3+i*.8,.7,-3-i%2,1.2,1.2,1.2);
}

// Arched gate of the Pasuruan square, cream with teal fretwork.
function squareGate(k,x,z,yaw){
  const f=k.frame(x,z,yaw),cream=0xe8cf9a,teal=0x2f5a63;
  for(const s of sides){
    f(cream,s*3.9,4.2,0,1.9,8.4,1.9);
    if(k.detail){f(teal,s*3.9,1,0,2.1,2,2.1);f(0xcfd6cf,s*3.9,5.2,.98,1.1,5,.1);f(0xcfd6cf,s*3.9,5.2,-.98,1.1,5,.1);f(cream,s*9.8,2.4,0,1,4.8,1.1);}
    f(teal,s*3.9,8.6,0,2.4,.45,2.4);f(cream,s*3.9,9.3,0,1.2,1.1,1.2);
    const c=[x+s*3.9*Math.cos(yaw),z-s*3.9*Math.sin(yaw)];
    k.shape(spire,brass,c[0],10.7,c[1],1,1.8,1);
    f(0x25343a,s*7.4,.7,0,5,1.4,.9);f(0xcfd6cf,s*7.4,2.7,0,5,2.6,.6);f(cream,s*7.4,4.2,0,5.3,.45,1);
  }
  for(let j=k.detail?0:9;j<8;j++){const u=(j-3.5)*.74,h=4.4+2.7*Math.sqrt(1-(u/2.98)**2);f(j%2?teal:cream,u,(h+8.1)/2,0,.75,8.1-h,1.5);}
  f(cream,0,8.3,0,6,.5,1.8);
}

function pasuruan(k){
  const {box,shape,beam,frame,detail}=k,pave=0xe3d9c8,cocoa=0x8d6b5b,white=0xf7f7f2,mint=0x0f7a5c,pole=detail?drum:post,dome=detail?cap:dish;
  const lawn=[[-51,-67],[50,-67],[50,-28],[48.5,4],[47.5,58],[44,60.5],[-53,60.5],[-55.5,57],[-55,-62]];
  facet(k,cocoa,lawn.map(([x,z])=>[x*1.02,.22,z*1.02]));
  lawn.forEach(([x,z],i)=>{const [u,v]=lawn[(i+1)%lawn.length].map(e=>e*1.02),a=x*1.02,b=z*1.02;facet(k,cocoa,[[a,-.5,b],[u,-.5,v],[u,.22,v],[a,.22,b]],[a+u,0,b+v]);});
  facet(k,0x74994a,lawn.map(([x,z])=>[x*.985,.36,z*.985]));
  // Eight straight paths and the compass rose, as mapped.
  for(const [x,z] of [[49.2,-.2],[-1.7,60],[1.2,-65],[-54,-3.2],[-45.6,-50.3],[-46.3,40.5],[42.2,46.1],[43.8,-55.1]]){
    const l=Math.hypot(x,z),f=frame(x/2,z/2,Math.atan2(x,z));
    f(pave,0,.42,5,6.4,.2,l-12);f(cocoa,0,.5,5,.5,.08,l-12);
    if(detail)for(const s of sides){f(0xb79a86,s*2.7,.5,5,.4,.08,l-12);
      {const g=frame(x*.62,z*.62,Math.atan2(x,z));g(0x23282b,s*4.2,2.5,0,.16,5,.16);g(0x23282b,s*4.2,4.7,0,1.3,.1,.1);for(const t of sides)g(0xf6e2ac,s*4.2+t*.65,4.45,0,.42,.42,.42);}}
  }
  shape(pole,cocoa,0,.45,0,31,.4,31);shape(pole,pave,0,.55,0,29.4,.4,29.4);
  for(let i=0;i<16;i++){
    const a=i*pi/8,q=(r,b)=>[r*Math.sin(b),.8,r*Math.cos(b)];
    facet(k,i%2?0xb98d76:0x9a948a,[q(6,a),q(10.5,a-.17),q(14,a),q(10.5,a+.17)]);
  }
  // The monument: a ribbed shaft over a red seat.
  shape(pole,0x32363a,0,.95,0,11,.5,11);shape(pole,0x9b2f2c,0,1.5,0,9,.8,9);shape(pole,white,0,2.1,0,7.6,.5,7.6);
  for(let i=0;i<8;i++){const f=frame(0,0,i*pi/4);f(0x9b2f2c,0,1.6,4.9,1.2,1.6,1.3);f(white,0,2.5,4.9,1.3,.25,1.5);if(i%2===0)f(white,0,4.6,2.6,1.1,4.6,.8);}
  for(let i=0;i<4;i++){
    const f=frame(0,0,i*pi/2);
    f(white,0,9.6,.95,1.15,14.6,.55);f(0xc8b9a0,.42,9.4,1.26,.12,13.6,.12);f(0xc8b9a0,-.42,9.4,1.26,.12,13.6,.12);
    f(0x3a3f43,0,17.2,1.1,.8,1.1,.5);f(white,0,6.6,1.9,.5,1,.6);
  }
  box(0xd9ccb4,0,9.7,0,1.5,15.2,1.5);box(brass,0,17.9,0,1.3,1,1.3);
  for(const [x,z,a] of [[-53.5,-3.2,pi/2],[48.6,-.2,pi/2],[1.2,-65,0],[-1.7,59.5,0]])squareGate(k,x,z,a);
  for(const [x,z,r] of [[-34,-46,8],[-40,-22,8],[-44,18,9],[-34,43,8],[27,-46,6],[36,-22,5],[34,24,8],[14,40,5],[-14,-46,5],[-14,46,5],[40,-40,5],[-24,-60,4]]){
    beam(0x6b4c38,[x,0,z],[x,r*.8,z],.4);shape(crown,r%2?0x3c7241:0x2f6236,x,r*1.05,z,2*r*.8,r*1.1,2*r*.8,x);}
  for(let i=0;i<(detail?26:12);i++){const t=i/(detail?26:12);for(const [x,z] of [[-49+95*t,-64],[46.5,-60+115*t]])if(Math.abs(x-1)>13&&Math.abs(z)>13)shape(detail?ball:crown,0x5b8a3d,x,1.1,z,3.4,1.8,1.6);}
  // Twelve folding umbrellas in front of the mosque.
  box(0xd6d1c5,-70.6,0,-19.6,24.8,.9,71);
  const oct=(r,y,q=0)=>i=>{const a=(i+q)*pi/4,e=r/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));return [e*Math.sin(a),y,e*Math.cos(a)];};
  for(let i=0;i<6;i++)for(const c of [-76.8,-64.4]){
    const z=-50+i*12.2,at=p=>[c+p[0],p[1],z+p[2]],put=(color,...p)=>facet(k,color,p.map(at));
    shape(pole,0xe7d6a4,c,3.6,z,.95,6.6,.95);if(detail)shape(pole,mint,c,.8,z,1.5,.7,1.5);shape(pole,mint,c,6.4,z,1.7,1,1.7);
    const a=oct(.6,6.9),b=oct(2.5,8.3),g=oct(3.9,8.75,.5),h=oct(5.95,9.3);
    for(let j=0;j<8;j++){
      put(mint,a(j),a(j+1),b(j+1),b(j));if(!detail){put(0xeee8d8,b(j),b(j+1),h(j+1),h(j));continue;}
      put(0x8f8d84,b(j),b(j+1),g(j));put(0xeee8d8,b(j),g(j),h(j));put(0xeee8d8,b(j+1),h(j+1),g(j));put(0xf5f0e2,h(j),g(j),h(j+1));
      if(detail)beam(mint,at(b(j)),at(g(j)),.11),beam(mint,at(b(j+1)),at(g(j)),.11);
    }
  }
  // Al-Anwar: arcades on two floors between taller wings, dome and minaret.
  const hall=(x,z,w,d,h)=>{box(white,x,h/2-.4,z,w,h+.8,d);box(0xd7dbd9,x,h+.1,z,w+.8,.4,d+.8);box(0xa9b0b1,x,h+.35,z,w-1,.2,d-1);};
  hall(-124.5,-12,38,52,10.4);
  hipped(k,-126,-12,32,48,10.6,2.4,0x8f979b,{over:0,cut:.6,eave:white});
  hall(-94.5,-40,21,10.5,13);hall(-94.5,8.2,20.4,11,13);
  const arches=(f,n,y,h,c=0x3a4a50)=>row(k,f,n,y,f.len/n*.62,h,detail?{geo:round,color:c,trim:white,out:.06}:{color:c,out:.06});
  const front=wall(-105.4,-15.6,pi/2,37);
  arches(front,9,.5,3.7);arches(front,9,5.9,3.2);
  if(detail)for(let i=-4;i<=5;i++)frame(-105.2,-15.6,pi/2)(white,(i-.5)*4.11,5.4,.35,.6,10.8,.6);
  for(const y of [5,10.4]){frame(-105.2,-15.6,pi/2)(white,0,y,.4,37,.5,1);frame(-105.2,-15.6,pi/2)(0x2ba0a8,0,y+.42,.8,37,.12,.12);}
  for(const s of sides)frame(-104.9,-15.6,pi/2)(0x3aa9b4,s*2.05,5.4,.5,.5,10.6,.3);
  frame(-105,-15.6,pi/2)(0x3aa9b4,0,11.3,.3,5,1.2,.3);
  for(const [z,w,d] of [[-40,21,10.5],[8.2,20.4,11]]){
    const s=z<0?1:-1;
    for(const y of [.5,4.7,8.9]){
      arches(wall(-84,z,pi/2,d-1),3,y,2.9,y>4?0x8a4c34:0x3a4a50);
      arches(wall(-94.5,z+s*d/2,s>0?0:pi,w-2),6,y,2.9,y>4?0x8a4c34:0x3a4a50);
      if(detail)arches(wall(-94.5,z-s*d/2,s>0?pi:0,w-2),6,y,2.9);
      box(0xdfe5e4,-94.5,y+3.7,z,w+1.2,.3,d+1.2);
    }
  }
  if(detail)for(let i=0;i<11;i++)for(const x of [-105.5,-143])box(white,x,11.3,-37.5+i*5.1,.7,1.3,.7);
  shape(pole,white,-121.8,12.8,-12.6,13.4,2.6,13.4);
  if(detail)for(let i=0;i<12;i++){const a=i*pi/6;frame(-121.8,-12.6,a)(0x4b7f8a,0,12.9,6.7,1.4,1.5,.2);}
  shape(dome,white,-121.8,14,-12.6,13,13.4,13);shape(spire,brass,-121.8,21.6,-12.6,.7,2.6,.7);
  const mx=-109,mz=10.5;
  shape(pole,white,mx,14,mz,3.6,28,3.6);
  for(const [y,r] of [[12,4.4],[18.4,5.4],[24.6,5.2]]){shape(pole,mint,mx,y,mz,r,.7,r);shape(pole,white,mx,y+.8,mz,r-.3,.9,r-.3);}
  if(detail)for(let i=0;i<8;i++){const a=i*pi/4;for(const y of [15.6,21.9,27])frame(mx,mz,a)(0x3f5a55,0,y,1.72,.7,1.7,.14);}
  shape(pole,mint,mx,28.4,mz,4.6,.6,4.6);shape(dome,mint,mx,28.6,mz,3.4,3.8,3.4);shape(spire,brass,mx,31.3,mz,.5,2.2,.5);
}

// Curtain of a thousand threads around a bowl in the gorge of the Glidik.
function curtain(k){
  const {shape,beam,detail}=k,n=detail?64:28,flat=!k.ground(0,-125);
  const lump=detail?ball:crown,wet=0x4d463d,earth=0x7a5b42,moss=0x577a3a,leafy=0x44703a,water=0xf1f7f6;
  // Bearings run from the river mouth in the south, east about to the south-west.
  const from=.29*pi,to=1.94*pi,ang=t=>{const a=(from+(to-from)*t);return a;};
  const outer=112,noise=(i,j)=>Math.sin(i*2.13+j*1.7)*Math.cos(i*.77-j*2.9);
  const dir=a=>[Math.sin(a),Math.cos(a)];
  const radius=a=>74+5*Math.sin(a*2+.4)+4*Math.sin(a*5);
  const top=i=>{const [s,c]=dir(ang(i/n)),end=Math.min(1,i/n/.13,(1-i/n)/.13);
    const g=flat?88+10*Math.sin(ang(i/n)*1.5):Math.min(106,Math.max(62,k.ground(s*outer,c*outer)+5));return g*(.55+.45*end**.7);};
  const tops=[...Array(n+1)].map((_,i)=>top(i)),rim=i=>(tops[Math.max(0,i-1)]+2*tops[i]+tops[Math.min(n,i+1)])/4+noise(i,9)*1.6;
  const at=(i,h)=>{const a=ang(i/n),[s,c]=dir(a),y=rim(i)*h-(h?0:4),r=radius(a)-(h<.99?3.5*(1-h)+2.4*noise(i,Math.round(h*5)):0);return [s*r,y,c*r];};
  const steps=[0,.22,.45,.68,.88,1];
  for(let i=0;i<n;i++){
    const a=ang((i+.5)/n),[s,c]=dir(a),t=i/n;
    for(let j=1;j<6;j++)facet(k,j===5||(i*7+j*3)%11<2?moss:t<.3||t>.8?((i+j)%3?earth:0x8a6549):(i+j)%3?wet:0x5d5347,
      [at(i,steps[j-1]),at(i+1,steps[j-1]),at(i+1,steps[j]),at(i,steps[j])],[-s,.1,-c]);
    // Wooded ground from the lip back to the natural slope.
    const back=(i,q)=>{const [s,c]=dir(ang(i/n)),r=radius(ang(i/n)),o=r+(outer+8-r)*q,g=flat?rim(i)-6*q:k.ground(s*o,c*o)+.4;return [s*o,q<1?Math.max(g,rim(i)+(g-rim(i))*q*q):g-1,c*o];};
    for(const [p,q] of [[0,.33],[.33,.66],[.66,1]])facet(k,p?0x557f3d:leafy,[back(i,p),back(i+1,p),back(i+1,q),back(i,q)]);
    for(let j=0;j<(detail?3:i%2);j++){const [x,y,z]=back(i,.12+(i*5+j*3)%7*.12);shape(crown,[0x2f6236,0x3c7241,0x4f8240,0x64914a][(i+j)%4],x,y+3.5,z,9+i%4,10+j*3,9+i%3,i);}
  }
  // Water: many thin threads, thickest where the river goes over the lip.
  const m=detail?120:46;
  for(let i=0;i<m;i++){
    const t=.3+.5*i/m,a=ang(t),e=t*n,j=Math.floor(e),f=e-j,main=Math.abs(a-1.02*pi)<.13,[s,c]=dir(a);
    if(!main&&(i*13)%9<2)continue;
    const w=main?1.3:.16+(i*29%10)*.045,first=main||i%4?5:4-i%3%2;
    const p=(h,u)=>{const A=at(j,h),B=at(Math.min(n,j+1),h),out=1.3+(main?2.5*Math.sin((1-h)*pi*.6):1.1*(1-h))+(i%3)*.25;return [A[0]+(B[0]-A[0])*f-s*out+c*u,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f-c*out-s*u];};
    for(let q=first;q;q--){const h=steps[q]*.995,l=steps[q-1]+(q<2?.03:0),x=w*(2-h),y=w*(2-l);
      facet(k,q<2&&!main?0xdcebec:water,[p(h,-x),p(h,x),p(l,y),p(l,-y)],[-s,.05,-c]);}
  }
  // Floor of the bowl: gravel, braided streams and mist.
  const gy=(x,z)=>k.ground(x,z)+.9;
  const strip=(color,path,w,up=.35)=>{
    const pts=path.flatMap(([x,z],i)=>i<path.length-1?[0,1/3,2/3].map(t=>[x+(path[i+1][0]-x)*t,z+(path[i+1][1]-z)*t]):[[x,z]]);
    const q=pts.map(([x,z],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=w*(i%2?1.06:.94);
      return [-1,-.5,0,.5,1].map(s=>{const u=x-s*(b[1]-a[1])/l*r,v=z+s*(b[0]-a[0])/l*r;return [u,gy(u,v)+up,v];});});
    for(let i=1;i<q.length;i++)for(const j of [0,1,2,3])facet(k,color,[q[i-1][j],q[i-1][j+1],q[i][j+1],q[i][j]]);
  };
  strip(0x6c675b,[[-4,-66],[0,-46],[6,-24],[14,-2],[22,20],[30,42],[36,60],[40,76]],25,.1);
  strip(0x8a7f6b,[[4,-46],[10,-22],[22,2],[28,28],[40,56],[44,76]],5);
  for(const line of [[[-42,-20],[-20,-8],[2,-6],[17,4]],[[-52,18],[-30,34],[-4,40],[22,28]],[[-8,-54],[6,-30],[20,-2],[26,26],[38,54],[43,74]]])strip(0xb9d3d2,line,1.6,.6);
  for(let i=0;i<(detail?46:16);i++){
    const a=pi*(.75+1.15*(i*17%46)/46),r=48+(i*7%5)*3.4,x=r*Math.sin(a),z=r*Math.cos(a);
    shape(lump,i%3?0x5b564b:0x6f7a4c,x,gy(x,z)+.6,z,3+i%3,2.4,3.4+i%2,i);
  }
  for(let i=0;i<(detail?26:10);i++){
    const a=pi*(.86+.62*i/26*(detail?1:2.6)),r=61-i*7%5,x=r*Math.sin(a),z=r*Math.cos(a);
    shape(lump,i%2?0xe3eeec:0xcfdedb,x,gy(x,z)+.6,z,5+i*5%7,2+i*3%4,5,a);
  }
  // Second cascade over the mossy steps in the south-west.
  for(let i=0;i<6;i++){const x=-68+i*2.6,z=24+i*5,b=p=>[x+p*30,Math.max(gy(x+p*30,z+p*12)+.9,34*(1-p)**1.6),z+p*12];for(let q=0;q<4;q++)beam(water,b(q/4),b((q+1)/4),.5);}
}

export const rows=[
  {group,id:'tuguMalang',name:'Alun-Alun Tugu Malang',alias:['Alun-Alun Bundar Malang'],kind:'park',h:25,draw:tugu,view:{zoom:112,bearing:28,pitch:35,scaled:false}},
  {group,id:'kayutangan',name:'Gereja Kayutangan',alias:['Gereja Katolik Hati Kudus Yesus Kayutangan'],kind:'culture',h:34,draw:church,view:{zoom:86,bearing:232,pitch:21,scaled:false}},
  {group,id:'candiSingosari',name:'Candi Singosari',alias:['Candi Singhasari'],kind:'culture',h:15,draw:k=>shrine(k,0,0,1),view:{zoom:43,bearing:37,pitch:24,scaled:false}},
  {group,id:'museumAngkut',name:'Museum Angkut',alias:['Pasar Apung Nusantara','Gangster Town'],kind:'culture',h:23,draw:museum,view:{zoom:235,bearing:25,pitch:38,portrait:[445,69,47],scaled:false}},
  {group,id:'gumul',name:'Simpang Lima Gumul',alias:['Monumen SLG'],kind:'landmark',h:26,draw:gumul,view:{zoom:89,bearing:19,pitch:24,scaled:false}},
  {group,id:'dhoho',name:'Bandara Dhoho',alias:['Bandar Udara Internasional Dhoho Kediri'],kind:'transit',h:28,parts:['apronDhoho','runwayDhoho'],draw:airport,view:{zoom:284,bearing:333,pitch:22,scaled:false}},
  {group,id:'makamSoekarno',name:'Makam Soekarno',alias:['Makam Bung Karno'],kind:'culture',h:14,draw:mausoleum,view:{zoom:52,bearing:310,pitch:28,scaled:false}},
  {group,id:'penataran',name:'Candi Penataran',alias:['Candi Panataran'],kind:'culture',h:12,draw:penataran,view:{zoom:178,bearing:328,pitch:37,scaled:false}},
  {group,id:'sutami',base:267,name:'Bendungan Sutami',alias:['Bendungan Karangkates'],kind:'landmark',h:24,pad:105,draw:dam,view:{zoom:646,bearing:185,pitch:36,scaled:false}},
  {group,id:'jembatanLama',name:'Jembatan Lama Kediri',alias:['Brug Over den Brantas te Kediri','Jembatan Brantas Lama'],kind:'landmark',h:16,pad:1,extra:2,draw:ironBridge,view:{zoom:84,bearing:158,pitch:17,scaled:false}},
  {group,id:'candiJawi',name:'Candi Jawi',alias:['Candi Jajawa'],kind:'culture',h:27,pad:1,draw:jawi,view:{zoom:54,bearing:78,pitch:24,scaled:false}},
  ...prigen.rows,
  {group,id:'gadingPrigen',name:'Gerbang Gading Taman Safari Prigen',alias:['Gerbang Gading Prigen'],kind:'park',h:18.5,pad:3,draw:tusks,view:{zoom:50,bearing:92,pitch:13,scaled:false}},
  {group,id:'alunPasuruan',name:'Alun-Alun Kota Pasuruan',alias:["Masjid Agung Al-Anwar Pasuruan","Masjid Jami' Al-Anwar",'Payung Madinah Pasuruan'],kind:'culture',h:34,parts:['anwarPas','payungPas'],pad:3,draw:k=>pasuruan(raised(k,.55)),view:{zoom:150,bearing:62,pitch:30,scaled:false}},
  {group:'Bromo dan Jember',id:'tumpakSewu',base:436,name:'Air Terjun Tumpak Sewu',alias:['Coban Sewu','Tumpak Sewu Semeru'],kind:'landmark',h:125,pad:30,draw:curtain,view:{zoom:190,bearing:18,pitch:30,scaled:false}},
  ...batu.rows,
  ...kotaMalang.rows
];
export const stationSites={'ka:ML':'malangKA'};
