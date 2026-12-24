import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round } from '../kawasan/bogor.js';

const group='Malang dan Kediri',pi=Math.PI,sides=[-1,1];
const ivory=0xf4e8cb,trim=0xfff5e0,stone=0x817c70,shadow=0x48423c,wood=0x663c26,
  brass=0xeab841,steel=0x475567,glass=0x285269,red=0xba4030,grass=0x7ea94a;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),spire=new THREE.ConeGeometry(.5,1,8),
  taper=new THREE.CylinderGeometry(.24,.5,1,8),ball=new THREE.SphereGeometry(.5,12,8);
const circle=r=>Array.from({length:32},(_,i)=>[r*Math.cos(i*pi/16),r*Math.sin(i*pi/16)]).flat();
const rect=(x,z)=>[-x,-z,x,-z,x,z,-x,z];

// Axes and footprints in metres from the OSM park, buildings and dam crest.
export const plans={
  tuguMalang:[641779,198525,0,121,121,25,[circle(60)]],
  kayutangan:[641434.45,198922.11,-1.8284,15.1,40.4,34,[[-7.5,20.2,-7.5,-13,-4.6,-13,-4.6,-18,-3,-20.2,2,-20.2,4,-18,4,-13,7.5,-13,7.5,20.2]]],
  candiSingosari:[645085.61,188643.11,1.0225,15.6,15.1,15,[rect(7.8,7.55)]],
  museumAngkut:[629174.16,187657.67,-.0767,46.1,43.7,23,[rect(23.05,21.85)]],
  gumul:[578500.08,180700.98,-.3151,94,94,26,[circle(47)]],
  dhoho:[566028.46,174751.3,-.9623,180.4,144.5,28,[[-90,-65,-83,-72,83,-72,89,-65,90,47,84,56,46,56,32,70,26,72,-26,72,-46,57,-82,57,-87,53]]],
  apronDhoho:[566028.46,174751.3,-.9623,610,155,1,[[-285,-74,-285,-95,-235,-95,-235,-227,287,-229,287,-204,343,-204,343,-172,275,-172,275,-95,322,-95,322,-74]]],
  runwayDhoho:[566028.46,174751.3,-.9623,3294,45,1,[[-2951,-543,343,-572,343,-526,-2951,-497]]],
  makamSoekarno:[591098.09,210403.52,-.4849,22.7,23.8,14,[rect(11.35,11.9)]],
  penataran:[594777.54,202858.99,-.4478,220,130,12,[[-105,-65,-85,-65,-83,-30,-20,-34,-17,-58,68,-65,71,10,87,25,107,26,110,63,73,65,71,25,53,22,-110,25]]],
  sutami:[621067.5,218726,1.3478,774,190,24,[[-389,-54,-337,-99,-266,-108,-185,-111,-81,-174,38,-165,164,-126,236,-77,395,-14,390,19,-390,19]]]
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
  const {box,shape,text,detail}=k;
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
  text('MUSEUM ANGKUT',0,6.5,25.81,15,0,'#203d55');
  if(detail)for(let i=-7;i<=7;i++)box(trim,i*2.4,8,21.39,.25,6,.22);
  // The rooftop aircraft faces across the main hall.
  shape(ball,trim,0,16,-3,35,4.9,4.6);
  box(trim,-1,15.8,-3,5,.53,34);
  box(trim,12,16,-3,3,.43,13);
  facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]],[0,0,1]);
  facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]],[0,0,-1]);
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
  const crest=[[-385,56],[-300,99],[-183,105],[-76,166],[35,158],[170,120],[242,72],[383,16]];
  for(let i=1;i<crest.length;i++){
    const [a,u]=crest[i-1],[b,v]=crest[i];
    facet(k,i%2?0x72934b:0x79994d,[[a,12,-5],[b,12,-5],[b,.18,-v],[a,.18,-u]]);
    facet(k,0x9f9987,[[a,12,5],[b,12,5],[b,.2,18],[a,.2,18]]);
    for(const t of [.33,.66])beam(stone,[a,12-11.8*t,-5-t*(u-5)],[b,12-11.8*t,-5-t*(v-5)],1.3);
  }
  box(steel,0,11.6,0,770,.8,10);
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

export const rows=[
  {group,id:'tuguMalang',name:'Alun-Alun Tugu Malang',alias:['Alun-Alun Bundar Malang'],kind:'park',h:25,draw:tugu,view:{zoom:112,bearing:28,pitch:35,scaled:false}},
  {group,id:'kayutangan',name:'Gereja Kayutangan',alias:['Gereja Katolik Hati Kudus Yesus Kayutangan'],kind:'culture',h:34,draw:church,view:{zoom:86,bearing:232,pitch:21,scaled:false}},
  {group,id:'candiSingosari',name:'Candi Singosari',alias:['Candi Singhasari'],kind:'culture',h:15,draw:k=>shrine(k,0,0,1),view:{zoom:43,bearing:37,pitch:24,scaled:false}},
  {group,id:'museumAngkut',name:'Museum Angkut',kind:'culture',h:23,draw:museum,view:{zoom:87,bearing:18,pitch:25,scaled:false}},
  {group,id:'gumul',name:'Simpang Lima Gumul',alias:['Monumen SLG'],kind:'landmark',h:26,draw:gumul,view:{zoom:89,bearing:19,pitch:24,scaled:false}},
  {group,id:'dhoho',name:'Bandara Dhoho',alias:['Bandar Udara Internasional Dhoho Kediri'],kind:'transit',h:28,parts:['apronDhoho','runwayDhoho'],draw:airport,view:{zoom:284,bearing:333,pitch:22,scaled:false}},
  {group,id:'makamSoekarno',name:'Makam Soekarno',alias:['Makam Bung Karno'],kind:'culture',h:14,draw:mausoleum,view:{zoom:52,bearing:310,pitch:28,scaled:false}},
  {group,id:'penataran',name:'Candi Penataran',alias:['Candi Panataran'],kind:'culture',h:12,draw:penataran,view:{zoom:178,bearing:328,pitch:37,scaled:false}},
  {group,id:'sutami',name:'Bendungan Sutami',alias:['Bendungan Karangkates'],kind:'landmark',h:24,pad:105,draw:dam,view:{zoom:646,bearing:185,pitch:36,scaled:false}}
];
