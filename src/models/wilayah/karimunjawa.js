import * as THREE from 'three';
import { footprints } from '../district-plans.js';
import { local, sign } from '../bsd-landmarks.js';
import { facet, hipped, wall } from '../kawasan/bogor.js';
import { airstrip, ball, band, boat, concrete, dark, drum, glass, grey, jetty, joglo, kerb, pi, plane, quay, ship, sides, tile, white } from './pulau/bagian.js';

const group='Karimunjawa',gold=0xd9b81c,red=0xc9202c;
// Outlines from OSM, or around what the model draws.
export const plans={
  bukitLove:[398452,-35250,0,14,10,8,[[-7,-5,7,-5,7,5,-7,5]]],
  alunKarimunjawa:[398168,-33282,0,101,87,10,[[-7,-45,-37,6,-45,20,-17,42,56,-3]]],
  pelabuhanKarimunjawa:[398972,-32848,0,40,44,12,[[-4,-22,20,-12,4,22,-18,8]]],
  dewadaru:[403245,-41722,-.72,64,50,16,[[-32,-25,32,-25,32,25,-32,25]]]
};
Object.assign(footprints,plans);

// Two rows of letters, the O on its side as in Indiana's sculpture.
function love(k){
  const {box,shape,beam,detail}=k,side=0x4a4d50,front=.95;
  shape(drum,0x9a8f7c,0,.35,0,13,.7,8);box(0xb7a98d,0,.85,0,7.6,.5,2.4);
  const slabs=(points,color)=>{
    const s=new THREE.Shape(points.map(p=>new THREE.Vector2(...p)));
    shape(new THREE.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false}),side,0,1.1,-.85,1,1,1);
    shape(new THREE.ShapeGeometry(s),color,0,1.1,front-.05,1,1,1);
    shape(new THREE.ShapeGeometry(s),color,0,1.1,-front+.05,1,1,1,pi);
  };
  // L, V and E with their serifs.
  slabs([[-3.3,3.2],[-.2,3.2],[-.2,4.5],[-.8,4.5],[-.95,3.8],[-1.5,3.8],[-1.5,5.7],[-1.1,5.7],[-1.1,6.3],[-3.3,6.3],[-3.3,5.7],[-2.8,5.7],[-2.8,3.8],[-3.3,3.8]],gold);
  slabs([[-3.4,2.95],[-1.75,2.95],[-1.75,2.45],[-2,2.45],[-1.45,1.15],[-.85,2.45],[-1.15,2.45],[-1.15,2.95],[-.05,2.95],[-.05,2.45],[-.35,2.45],[-1.4,0],[-1.85,0],[-3.05,2.45],[-3.4,2.45]],gold);
  slabs([[.05,0],[3.3,0],[3.3,1.15],[2.75,1.15],[2.55,.55],[1.75,.55],[1.75,1.2],[2.3,1.2],[2.3,1.75],[1.75,1.75],[1.75,2.4],[2.55,2.4],[2.75,1.85],[3.25,1.85],[3.25,2.95],[.05,2.95],[.05,2.4],[.45,2.4],[.45,.55],[.05,.55]],gold);
  const ring=new THREE.Shape(),turn=-.55;
  ring.absellipse(1.65,4.75,1.72,1.5,0,2*pi,false,0);
  const hole=new THREE.Path();hole.absellipse(1.65,4.75,.5,1.12,0,2*pi,true,turn);ring.holes.push(hole);
  shape(new THREE.ExtrudeGeometry(ring,{depth:1.7,bevelEnabled:false,curveSegments:detail?20:8}),side,0,1.1,-.85,1,1,1);
  for(const s of sides)shape(new THREE.ShapeGeometry(ring,detail?20:8),red,s<0?3.3:0,1.1,s*(front-.05),1,1,1,s<0?pi:0);
  for(const [x,z,r] of [[-5,2.6,1.8],[5,2,2.4],[4.4,-2.6,1.4],[-4.6,-2.4,1.5]])shape(new THREE.DodecahedronGeometry(.5,0),0x8a6f5c,x,r*.35,z,r*1.2,r*.9,r,x);
  if(detail)for(const s of sides)beam(0x6b5138,[s*6,0,3.4],[s*6,1.2,3.4],.12);
}

// Grass square by the harbour, with the name on a long low wall.
function square(k,p){
  const {detail,tree}=k,path=p.path.map(v=>[v.x,v.y]);
  kerb(k,path,0x86a053,.5);
  band(k,0xcdb99c,[...path,path[0]],3,.62);
  const f=wall(-28,-1,-2.1,34),g=k.frame(-28,-1,-2.1);
  g(grey,0,1.1,0,32,1.6,1.1);g(0x77746d,0,1.95,0,32.4,.2,1.4);
  sign(k,f,'ALUN ALUN KARIMUNJAWA',3.1,2,'#ffffff',.1);
  for(let i=0;i<9;i++){const t=(i+.5)/9;tree(-17+73*t,46-45*t,9+i%3*2);if(i<7)tree(-7+63*(i+.5)/7,-49+42*(i+.5)/7,8+i%3*2);}
  // Evening food stalls on the side of the beach.
  for(let i=0;i<(detail?8:4);i++){
    const t=(i+.5)/(detail?8:4),h=k.frame(-12+58*t,34-36*t,.55);
    h([0x2f6fb5,0xd64035,0xe8a62c,0x3d8d57][i%4],0,2.6,0,4.4,.25,3.4);h(white,0,1.1,0,3.4,1,1);
    for(const s of sides)h(grey,s*2,1.3,1.4,.12,2.6,.12);
  }
}

function port(k,p){
  const {box,detail,tree}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at);
  // Reclaimed ground, from the car park to the terminal.
  quay(k,path([[398999,-32962],[399026,-32950],[399012,-32900],[398978,-32815],[398958,-32796],[398942,-32803],[398938,-32820],[398960,-32846],[398975,-32880]]));
  const [tx,tz]=at([398971,-32851]),[sx,sz]=at([398985,-32867]);
  for(const [x,z,w,d] of [[tx,tz,23,20],[sx,sz,12,12]]){
    const yaw=.95,g=k.frame(x,z,yaw);
    g(white,0,2.6,0,w-3,3.8,d-3);
    for(const s of sides){g(glass,0,2.7,s*(d/2-1.4),w-6,1.8,.2);for(let i=0;i<5;i++)g(white,(i/4-.5)*w,2.4,s*d/2,.4,3.8,.4);}
    joglo(k,x,z,w,d,4.6,tile,yaw);
  }
  sign(k,wall(tx-10,tz+5,-1.05,16),'PELABUHAN KARIMUNJAWA',4,1,'#1d4f9c',1.6);
  // Ferry berth with its steel link, fast boat pier and the long T of the old one.
  jetty(k,path([[398954,-32856],[398937,-32863]]),4,{rail:white});
  jetty(k,path([[398937,-32864],[398896,-32809]]),5);
  // KMP Siginjai of src/feri.js berths on the west side.
  jetty(k,path([[398941,-32818],[398924,-32803],[398922,-32788]]),8);
  const steps=path([[398933,-32796],[398932,-32780],[398931,-32769],[398931,-32757],[398930,-32745],[398935,-32721]]);
  band(k,concrete,steps,1.6,.9);
  for(const [x,z] of steps)k.shape(drum,concrete,x,-3,z,5,7.6,5);
  jetty(k,path([[398922,-32999],[398870,-32926],[398853,-32899]]),6,{rail:white});
  jetty(k,path([[398829,-32908],[398888,-32867]]),7);
  ship(k,...at([398853,-32879]),-.61,30,0xd43c33,{fast:true});
  for(const [x,z,yaw,c] of [[398857,-32931,.2,0xd64035],[398944,-32832,-.7,0x2b66b0],[399035,-32806,.9,0x3d8d57],[398892,-32966,.9,0xe8a62c],[398918,-32802,-.5,0x2b66b0]])boat(k,...at([x,z]),yaw,11,c);
  for(const q of [[398955,-32862],[398979,-32880],[399006,-32940],[398964,-32830]])tree(...at(q),8);
  if(detail)for(const q of [[398990,-32905],[398999,-32925],[399008,-32936]]){const [x,z]=at(q);box([white,0xb93a32,0x3a5b83][z&1?0:1],x,1.5,z,1.9,1.4,4.2);}
}

// New terminal: a broad grey roof in two steps with a pale lantern.
function airport(k,p){
  const {box,detail,beam}=k,at=([x,z])=>local(p,x,z);
  const {q}=airstrip(k,p,[402484,-42656],[403608,-41707]);
  const lane=line=>band(k,0x5d6164,line.map(at),18,.68);
  lane([[403228,-42026],[403190,-41985],[403205,-41920]]);lane([[403150,-42090],[403105,-42040],[403113,-41960]]);
  kerb(k,[[403164,-41938],[403208,-41860],[403262,-41895],[403215,-41975]].map(at),0x5d6164,.7);
  kerb(k,[[403100,-41985],[403130,-41930],[403155,-41945],[403128,-42000]].map(at),0x5d6164,.7);
  const [px,pz]=at([403202,-41913]);plane(k,px,pz,1.3,0xc4302b);
  box(concrete,0,.4,0,64,.6,50);
  box(white,0,3.4,0,50,5.6,36);
  for(const s of sides){
    box(glass,0,3.2,s*18.1,44,3.6,.25);box(glass,s*25.1,3.2,0,.25,3.6,30);
    for(let i=0;i<9;i++)box(white,(i-4)*6.8,3,s*22,.6,5.4,.6);
  }
  hipped(k,0,0,56,43,6,3.2,0x68757a,{cut:.3,over:1});
  hipped(k,0,0,40,28,9.2,5.4,0x68757a,{cut:.62,over:.6});
  box(white,0,15.2,0,22,1.6,9);hipped(k,0,0,22,9,16,1.4,white,{cut:.8});
  sign(k,wall(0,23,0,50),'BANDAR UDARA DEWADARU',7.4,1.5,'#ffffff',.6);
  // Old building with a clay roof, beside the apron.
  const [ox,oz]=at([403204,-41868]),old=k.frame(ox,oz,.06);
  old(white,0,2.2,0,15,3.8,12);hipped(k,ox,oz,16,13,4.2,3.6,0xb75b3a,{yaw:.06});
  const [wx,wz]=at([403160,-41905]);
  box(grey,wx,5,wz,.2,10,.2);beam(0xe8622c,[wx,9.6,wz],[wx+3,9.2,wz+.8],.45);
  if(detail){const [x,z]=q(300,-24);box(0xe8622c,x,1.4,z,.5,1.6,.5);}
}

const near=(p,list)=>{const rows=list.map(([x,z,r])=>[x-p[0],z-p[1],r]);return (u,v)=>rows.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);};
export const rows=[
  {group,id:'bukitLove',name:'Bukit Love · Karimunjawa',alias:['Love Hill','Bukit Cinta Karimunjawa'],kind:'landmark',h:8,pad:42,keep:(u,v)=>v>-14&&v<42&&Math.abs(u-v*.3)<13+v*.25,draw:love,view:{zoom:26,bearing:20,pitch:12,scaled:false}},
  {group,id:'alunKarimunjawa',name:'Alun-Alun Karimunjawa',kind:'park',h:15,draw:square,view:{zoom:88,bearing:-135,pitch:22,scaled:false}},
  {group,id:'pelabuhanKarimunjawa',name:'Pelabuhan Karimunjawa',alias:['Dermaga Karimunjawa','Syahbandar Karimunjawa'],kind:'transit',h:12,pad:190,minY:-9,
    keep:near(plans.pelabuhanKarimunjawa,[[398985,-32867,14],[398964,-32812,12],[398995,-32885,12]]),draw:port,view:{zoom:165,bearing:-40,pitch:27,scaled:false}},
  {group,id:'dewadaru',name:'Bandara Dewadaru',alias:['KWB','Bandara Karimunjawa'],kind:'transit',h:18,pad:1250,
    keep:(u,v)=>{const p=footprints.dewadaru,c=Math.cos(p[2]),s=Math.sin(p[2]),x=u*c+v*s+p[0],z=v*c-u*s+p[1];return Math.hypot(x-403204,z+41868)<14;},
    draw:airport,view:{zoom:170,bearing:150,pitch:24,scaled:false}}
];
export const stationSites={};
