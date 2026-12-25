import { footprints } from '../district-plans.js';
import { local, sign } from '../bsd-landmarks.js';
import { hipped, pitched, row, wall } from '../kawasan/bogor.js';
import { band, boat, dark, glass, grey, jetty, quay, ship, sides, white, yellow } from './pulau/bagian.js';

const group='Masalembu';
// Causeway, pier and roofs traced from satellite imagery; the walls below the
// roofs are estimates.
export const plans={
  pelabuhanMasalembu:[838838,-67204,0,54,34,12,[[-27,-17,27,-17,27,17,-27,17]]]
};
Object.assign(footprints,plans);

function port(k,p){
  const {box,beam,detail,tree,frame}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at);
  // Rubble causeway through the shallows, then the pier and its cross head.
  quay(k,path([[838819,-67196],[838833,-67196],[838839,-67090],[838842,-66988],[838830,-66988],[838825,-67090]]),.9);
  band(k,0xcfc8b7,path([[838826,-67212],[838832,-67090],[838836,-66990]]),6,1.05);
  const deck=[[838836,-66992],[838845,-66815],[838855,-66634]];
  jetty(k,path(deck),5.4,{rail:white});
  jetty(k,path([[838824,-66633.5],[838885,-66625.5]]),13);
  band(k,yellow,path([[838821,-66628],[838887,-66619.4]]),.4,1.12);
  for(let i=0;i<(detail?16:5);i++){
    const t=(i+.5)/(detail?16:5),[u,v]=at(t<.5?[838836+18*t,-66992+354*t]:[838845+20*(t-.5),-66815+362*(t-.5)]);
    box(0xc9ced0,u+2.6,3.6,v,.16,5.2,.16);box(0xfff0c0,u+2,6.2,v,1.4,.16,.3);
  }
  // Small pioneer ship with yellow cargo gear.
  const [su,sv]=at([838856.5,-66609.5]),yaw=-.13,g=frame(su,sv,yaw);
  ship(k,su,sv,yaw,58,0xe9b52c);
  for(const u of [17,20.5]){g(yellow,u,3,0,.8,9,.8);const c=Math.cos(yaw),s=Math.sin(yaw);beam(yellow,[su+u*c,7,sv-u*s],[su+(u+(u>18?7:-6))*c,9.5,sv-(u+(u>18?7:-6))*s],.22);}
  // Goods waiting on the head.
  for(let i=0;i<(detail?12:5);i++){const [u,v]=at([838830+i%6*4.2,-66634+(i%6)*.5+(i>5?2.6:0)]);box([0xb98d54,0x4d7fb0,0xd9d3c4,0xb5533c][i%4],u,1.8,v,2,1.4+i%3*.3,1.6);}
  // Wooden boats of the fishermen in the lee of the pier.
  const paint=[0x2b66b0,0xc8402f,0x3d8d57,0xe0a02c];
  for(let i=0;i<(detail?12:7);i++)boat(k,...at([838834-i%3*9,-66752+i*9.4]),1.5+i%4*.09,12+i%3*2,paint[i%4]);
  for(const [x,z,a] of [[838800,-67120,.4],[838790,-67085,.7],[838868,-67110,2.2],[838880,-67060,1.9]])boat(k,...at([x,z]),a,10,paint[Math.abs(x)%4]);
  // Harbour office, waiting shed, guard post and the gate frame.
  const [ou,ov]=at([838854,-67203]),[lu,lv]=at([838845,-67212]),[yu,yv]=at([838819,-67213]);
  box(0xcfc9ba,0,.32,0,53,.24,33);
  box(white,ou,2.4,ov,9.4,4.2,7.4);hipped(k,ou,ov,9.4,7.4,4.5,2.2,0x8d9396,{over:1});
  for(const s of sides)row(k,wall(ou,ov+s*3.7,s<0?Math.PI:0,9),3,1.5,1.7,1.8,{color:glass,trim:0x3f79b5});
  pitched(k,lu,lv,17,5,3.4,1.2,0xa35a3f);for(let i=0;i<5;i++)for(const s of sides)box(white,lu-7.6+i*3.8,1.9,lv+s*2,.3,3.2,.3);
  box(0xefe6cf,yu,2.2,yv,9.6,3.8,5.6);hipped(k,yu,yv,9.6,5.6,4.1,2.1,0xe3b63a,{over:.8});
  row(k,wall(yu,yv+2.8,0,9),3,1.3,1.6,1.8,{color:glass,trim:white});
  const [gu,gv]=at([838826,-67192]);
  for(const s of sides)box(0x3f79b5,gu+s*4.6,3.4,gv,1,6.4,1);
  box(white,gu,6.6,gv,11,1.5,.8);sign(k,wall(gu,gv+.4,0,11),'PELABUHAN MASALEMBU',6.6,.75,'#1d4f9c',.1);sign(k,wall(gu,gv-.4,Math.PI,11),'PELABUHAN MASALEMBU',6.6,.75,'#1d4f9c',.1);
  beam(grey,[24,.4,-12],[24,10.6,-12],.22);box(dark,24,.7,-12,1.6,.6,1.6);box(0xd3262b,25.2,10,-12,2.2,.6,.08);box(white,25.2,9.4,-12,2.2,.6,.08);
  for(const [u,v,h] of [[-23,-13,9],[-23,2,8],[-14,-14,8],[22,10,7],[10,13,6]])tree(u,v,h);
}

export const rows=[
  {group,id:'pelabuhanMasalembu',name:'Pelabuhan Masalembu',alias:['Dermaga Masalembu','Pelabuhan Masalembo'],kind:'transit',h:13,pad:640,minY:-9,
    keep:(u,v)=>v>16||v<-17.5||Math.abs(u)>27.5,draw:port,view:{zoom:330,bearing:-28,pitch:24,scaled:false}}
];
export const stationSites={};
