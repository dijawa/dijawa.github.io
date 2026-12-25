import * as THREE from 'three';
import {sign} from '../../bsd-landmarks.js';
import {hipped,wall} from '../../kawasan/bogor.js';

// Local metres east and south of 112.5532 E, 7.8981 S. OSM way 778462389,
// leaving the northern car park and the village west of the mall intact.
export const dinoPlan=[632833.1,189787.9,0,500,522,45,[[
  -165,-215,-140,-241,-104,-202,-77,-197,-43,-163,-12,-146,52,-105,
  111,-73,142,-129,198,-97,192,-40,228,-18,219,8,155,32,253,85,
  215,167,195,198,127,206,112,196,106,248,55,261,24,238,-16,237,
  -40,227,-51,224,-78,245,-109,244,-138,218,-200,209,-161,110,
  -217,76,-243,45,-227,14,-146,57,-126,77,-107,63,-114,22,-85,25,
  -50,61,-40,59,-49,18,-57,-9,-37,-57,-5,-48,12,-57,-39,-97,
  -84,-101,-83,-120,-124,-135,-129,-115,-174,-124,-207,-146,-189,-195
]]];
const cream=0xffefd0,red=0xb94c31,slate=0x344553,aqua=0x308da2,glass=0x245366,
  gold=0xf5b437,wood=0x885637,green=0x486c37,pi=Math.PI;
const disk=new THREE.CylinderGeometry(.5,.5,1,12);
const egg=new THREE.SphereGeometry(.5,10,7),rock=new THREE.IcosahedronGeometry(.5,0);
const point=(x,z,r,a)=>[x+r*Math.cos(a),z+r*Math.sin(a)];

function entrance(k){
  // Senyum World Hotel and pool, parallel to the access lane.
  const yaw=-1.05,f=k.frame(-138,-206,yaw);
  f(cream,21,20,0,12,40,24);
  f(slate,0,21,0,59,42,21);
  for(let j=0;j<10;j++){
    f(cream,0,4+j*4,0,60,1,23);
    for(const s of [-1,1])for(let i=0;i<6;i++)
      f([gold,red,cream,aqua][(j+i)%4],i*10-25,2.5+j*4,10.7*s,3,3,.6);
  }
  f(cream,0,42,0,61,1,24);
  f(aqua,0,43,0,37,1,13);
  sign(k,wall(-138,-206,yaw,54),'SENYUM WORLD',39,2.8,'#fff5bc',11.8);
  k.frame(-102,-175,.49)(0x3baec8,0,1,0,31,.5,8);
  k.building(-69,-164,38,20,16,cream,red,yaw);
  const front=pi-.58,g=k.frame(-12,-107,front);
  g(cream,0,9,0,113,18,39);
  g(glass,0,9,19.6,112,15,1);
  for(let i=-5;i<=5;i++)g(i%2?gold:red,i*10,9,20,2.5,18,2);
  g(cream,0,6,24,65,.9,10);
  g(wood,0,16,21,54,8,2);
  sign(k,wall(-12,-107,front,53),'DINO MALL',16,5,'#fff3a5',22.2);
  hipped(k,-12,-107,113,39,18,4,0xb56345,{yaw:front});
  k.building(-58,-124,40,34,17,cream,red,-.35);
  // Open circular atrium with radial roof panels.
  for(let i=0;i<24;i++){
    const a=i*pi/12,h=k.frame(52,-50,a);
    h(cream,0,9,26,10.2,18,24);
    h(i%3?0xaea59a:cream,0,18.7,26,10.2,1.5,25);
    h(glass,0,10,38,7,12,1);
    if(k.detail)h(slate,0,19.6,26,.38,.45,24);
  }
  k.building(-28,-25,37,46,12,cream,slate,-.22);
  k.building(-27,39,20,60,11,cream,slate,.07);
}

// A long-necked dinosaur with a tapered tail and four load-bearing legs.
function sauropod(k,x,z,s,color){
  const p=(u,y,v)=>[x+s*u,s*y,z+s*v];
  const oval=(u,y,v,w,h,d,c=color)=>k.shape(k.detail?egg:rock,c,...p(u,y,v),w*s,h*s,d*s);
  oval(0,6,0,13,7,6);
  for(const side of [-1,1])for(const end of [-1,1]){
    const u=end*3.5,v=side*1.65;
    k.beam(color,p(u,5,v),p(u+end*.65,1,v),s*.89);
    oval(u+end*.65,.8,v,2.3,1.4,2);
  }
  const neck=[[4,7,0,2],[7,10,0,1.45],[8,15,0,1],[10,18,0,.8]];
  const tail=[[-4,6,0,1.7],[-9,5,0,1],[-14,3,1,.55],[-19,2,4,.25]];
  for(const line of [neck,tail])for(let i=1;i<line.length;i++){
    const [u,y,v,r]=line[i];
    k.beam(color,p(...line[i-1]),p(u,y,v),r*s);
    oval(u,y,v,r*2.1,r*2.1,r*2.1);
  }
  oval(11,18,0,3.8,2.4,2.3);
  if(k.detail)for(const side of [-1,1])oval(11.4,18.5,side*1.04,.42,.42,.32,slate);
}

function ride(k){
  const loop=new THREE.CatmullRomCurve3([[-4,22],[9,5],[17,19],[21,36],[64,36],[74,10],[89,18],[85,47],[61,56],[20,52],[-4,37]]
    .map(([x,z])=>new THREE.Vector3(x,1.65,z)),true);
  k.shape(new THREE.TubeGeometry(loop,k.detail?72:32,.68,5,true),wood,0,0,0,1,1,1);
  for(let i=0;i<3;i++){
    const draw=g=>{
      g.box(i?gold:red,0,1.2,0,6,2,3);
      g.box(glass,0,2.8,0,5.6,1.4,2.8);
      g.box(cream,0,3.7,0,6.4,.45,3.4);
    };
    if(k.detail)k.actor(draw,(o,t)=>{
      const u=((t/42+1-i*.024)%1+1)%1,v=loop.getTangentAt(u);
      o.position.copy(loop.getPointAt(u));
      o.rotation.y=Math.atan2(-v.z,v.x);
    });
  }
}

function forest(k){
  // A shaded walk through The Rimba. Leave the clearings around the animals open.
  for(const [x,z,r] of [[-64,119,35],[-111,183,27],[-144,128,23],[-17,-151,19]]){
    k.shape(disk,0x82954a,x,.53,z,2*r,.55,1.28*r);
    if(!k.detail)continue;
    for(let i=0;i<18;i++){
      const a=2*pi*i/18,[u,v]=point(x,z,r,a),h=5+3*Math.sin(i*8);
      k.shape(rock,i%2?0x73933f:0x437542,u,h*.45,z+(v-z)*.62,7,h,6);
    }
  }
  if(!k.detail)return;
  for(const [x,z,n,dx,dz] of [[-137,83,16,8,.3],[-153,157,9,7,4],[-75,185,12,6,-4],
    [-140,210,16,8,0],[99,158,9,0,-7],[126,191,11,6,-1],[145,-97,5,8,1],
    [112,12,10,3,9],[-87,35,6,7,2],[30,229,9,8,-1]]){
    for(let i=0;i<n;i++){
      const u=x+i*dx+5*Math.sin(i*3),v=z+i*dz+6*Math.sin(i*2);
      k.tree(u,v,12+5*Math.sin(i*4));
      k.shape(rock,0x578737,u+4,4,v,12,9,10);
    }
  }
  // Ice Age grotto, among the trees on the western edge.
  for(let i=0;i<14;i++){
    const [x,z]=point(-154,179,15,i*pi/13),h=11+7*Math.sin(i*3.4);
    k.shape(rock,0x98c8df,x,h*.48,z,13,h,12);
    k.shape(rock,0xeaf9fa,x,h*.9,z,10,h*.46,11);
  }
}

function grounds(k){
  const {box,tree,building}=k;
  building(43,9,46,35,14,cream,aqua);
  building(41,111,86,35,12,cream,aqua);
  building(-2,169,27,22,9,cream,red);
  building(28,177,25,18,9,cream,red);
  building(70,174,35,47,11,cream,slate,.24);
  box(green,43,10,27,45,7,1);
  sign(k,wall(43,9,0,44),'DINO PARK',10,4,'#ffe279',18.6);
  forest(k);
  ride(k);
  k.lake(37,77,76,23);
  k.lake(184,146,28,41);
  for(const pts of [[[-68,-153],[-30,-162],[20,-128],[76,-93],[107,-42],[101,57],[92,132],[110,187],[71,215],[-67,200],[-135,159],[-91,97],[-16,85],[9,53]],
    [[106,-42],[154,-78],[179,-4],[136,31],[113,106],[157,153],[110,187]],
    [[-135,159],[-157,96],[-203,51]],[[101,57],[48,76],[5,79],[-16,85]]]){
    for(let i=1;i<pts.length;i++){
      const [x,z]=pts[i-1],[u,v]=pts[i];
      k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x))(0xd7b985,0,.47,0,Math.hypot(u-x,v-z)+2,.64,6);
    }
  }
  // The Legend Star courtyards, Japanese wooden facades and torii.
  building(164,-10,26,25,12,cream,red,-.5);
  building(146,-55,39,23,12,cream,slate,-.46);
  for(let i=0;i<5;i++){
    const x=135+i*20,z=49+i*10;
    building(x,z,17,19,7,cream,slate,-.46);
    for(const d of [-6,0,6])box(wood,x+d,4,z-10,1,8,1);
  }
  for(const d of [-6,6])box(red,144+d,7,17,1.6,14,1.6);
  box(red,144,11,17,19,1.5,1.5);
  box(slate,144,14,17,22,1.4,3);
  for(const [x,z,w,d] of [[-185,64,53,17],[-93,158,28,24],[-99,228,32,15],[147,120,29,17]])
    building(x,z,w,d,9,cream,red,-.35);
  for(const [x,z,s,c] of [[-17,-151,1.32,0x638a45],[38,63,.8,0xa16b34],[-67,118,1.55,0xb39a53],[-112,188,1,0xbb7932],[-144,129,.73,0x638352]])
    sauropod(k,x,z,s,c);
  for(const [x,z,n,dx,dz] of [[-52,90,13,-9,-1],[-168,202,12,4,-8],[-49,218,13,11,1],
    [106,204,15,6,-8],[126,34,10,10,6],[-55,-172,5,4,1],
    [95,-51,12,1,10],[-69,161,9,8,-4],[3,64,8,10,0],[118,131,10,9,3]]){
    for(let i=0;i<n;i+=k.detail?1:2)
      tree(x+dx*i+4*Math.sin(i*5),z+dz*i+4*Math.cos(i*4),11+4*Math.sin(i*7));
  }
}

export function dinoPark(k){
  entrance(k);
  grounds(k);
}
