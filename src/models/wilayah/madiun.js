import * as THREE from 'three';
import { sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../kawasan/bogor.js';

// OSM footprints in metres. The station, park and promenade each have
// separate parts so that nearby homes, streets and shops keep their space.
const shore=[-320,114,-373,6,-309,-72,-50,-159,57,-237,165,-252,198,-238,340,-122,354,-87,364,-32,348,65,381,118,331,222,174,250,104,215,48,242,-104,227,-170,181,-251,178];
export const plans={
  pendemNgawi:[511261,133644,.494,65,145,15,[[-32,-57,-21,-57,-21,-73,21,-73,21,-57,32,-57,32,57,21,57,21,72,-21,72,-21,57,-32,57]]],
  madiunKA:[519015.42,158917.52,.0047,187.4,16.8,11,[[-59,-7.4,-48,-7.6,-48,-5.6,-2,-6,-2,-7.8,93.4,-8.4,93.7,8.4,76.5,8.4,76.4,-.9,57.4,-.9,57.6,5.4,43,5.5,43,4.6,-30.5,5,-30.5,7.9,-93.7,8.4,-93.7,-3.7]]],
  peronMN:[519055.76,158899.53,.009,175.3,23.6,10,[[-87,-12,-87,12,-42,12,-42,10,64,9,64,4,66,4,66,-4,88,-4,88,-12]]],
  pahlawanMadiun:[518472.6,159596.8,-.195,194,28,26,[[-105,-12,-55,-9,22,-12,22,9,-105,12]]],
  merlionMN:[518564.9,159614.9,0,18,16,9,[[-9,-8,9,-8,9,8,-9,8]]],
  agungPonorogo:[511874.8,186818.07,1.5233,45.5,48,24,[[-22.8,-24,22.7,-24,22.7,9.4,18.6,9.4,18.6,24,-16.3,24,-16.3,9.4,-22.8,9.4]]],
  sarangan:[485050,165395,0,754,502,36,[shore]],
  tuguDam:[525790.73,205454.48,1.4625,414,234,60,[[-203,-110,-180,-67,-174,11,-145,29,-146,84,-131,101,36,115,175,92,207,-110]]]
};
Object.assign(footprints,plans);

const group='Madiun dan Pacitan',pi=Math.PI;
const cream=0xfff2cf,white=0xf8f6ed,ochre=0xd9a84a,tile=0x953f31,grey=0x727983,slate=0x354253,
  shade=0x273237,teal=0x267c72,brick=0x995133,gold=0xe8b550,blue=0x156aad,green=0x42844f;
const disc=new THREE.CylinderGeometry(.5,.5,1,16),cone=new THREE.ConeGeometry(.5,1,12),
  sphere=new THREE.SphereGeometry(.5,10,6),hill=new THREE.SphereGeometry(.5,16,6,0,2*pi,0,pi/2),
  tree=new THREE.IcosahedronGeometry(.5,0);

function fort(k){
  const {box}=k;
  box(0x899a56,0,.12,0,71,.24,150);
  box(0xd2b990,0,.26,0,32,.12,104);
  for(const side of [-1,1]){
    // Two storeys of barracks with galleries on both faces.
    const x=side*26.8;
    box(cream,x,4.6,0,11.5,9.2,113);
    hipped(k,x,0,11.5,113,9.2,3.9,tile,{over:.65});
    for(const y of [.6,4.8,8.8])box(white,x,y,0,12,.34,113.4);
    for(const s of [-1,1]){
      const f=wall(x+s*5.74,0,s*pi/2,110);
      for(const y of [.8,5.1]){
        row(k,f,23,y,2.7,3.15,{geo:round,color:shade,trim:white});
        if(k.detail)row(k,f,23,y,2.8,.55,{color:ochre,out:.45});
      }
      for(let i=-11;i<=11;i+=2)box(white,x+s*5.91,4.8,i*4.78,.48,8.3,.63);
    }
    const z=side*64.5;
    box(cream,0,4.6,z,41,9.2,16);
    hipped(k,0,z,41,16,9.2,4.6,tile);
    for(const s of [-1,1]){
      row(k,wall(0,z+s*8,s>0?0:pi,39),9,5.15,2.1,2.85,{geo:round,trim:white,color:shade});
      row(k,wall(0,z+s*8,s>0?0:pi,39),9,.7,2.65,3.45,{geo:round,trim:white,color:brick});
      box(white,0,4.65,z+s*8.1,41.6,.55,.56);
      const u=s*26.8,v=side*53;
      box(white,u,3.5,v,12,7,10);
      box(ochre,u,7,v,12.5,.5,10.5);
      box(cream,u,9.2,v,6.8,4.3,6.8);
      hipped(k,u,v,7,7,11.4,3.4,tile);
      row(k,wall(u,v+side*3.4,side>0?0:pi,6),2,7.4,1.5,3,{geo:round,color:shade});
    }
  }
  box(cream,0,3,-41,28,6,15.8);
  hipped(k,0,-41,28,16,6,3.8,tile);
  row(k,wall(0,-33,0,27),7,.7,2.7,4,{geo:round,color:brick});
  for(const s of [-1,1]){
    box(0x719249,0,.37,s*17,23,.1,22);
    for(let i=-2;i<=2;i++)k.shape(tree,green,s*13,2.1,i*12,4,5,4);
  }
  box(white,0,3,73,11,6,1);
  row(k,wall(0,73.5,0,8),1,.1,6,5.2,{geo:round,color:shade,trim:ochre});
  sign(k,wall(0,73.6,0,10),'VAN DEN BOSCH',5.65,.48,'#513526',.08);
}

function station(k){
  const {box,beam}=k;
  for(const [x,z,w,d] of [[-62,1.8,63,12],[13.5,-1.2,88,12],[75,-4.6,36,7],[85,3.2,17,10]]){
    box(white,x,3,z,w,6,d);
    box(grey,x,.54,z,w+.3,1.08,d+.3);
    hipped(k,x,z,w,d,6,3,tile,{over:.65});
    row(k,wall(x,z+d/2,0,w-2),Math.floor(w/4),1.1,2.1,3.1,{trim:slate});
  }
  // Passenger entrance, with the projecting gable facing the station square.
  box(white,12,3.6,6,19,7.2,8);
  box(shade,12,2.7,10.1,13,5,.24);
  for(let i=-2;i<=2;i++)box(0xffda91,12+2.1*i,2.7,10.25,1.94,4,.18);
  pitched(k,12,7,13,22,7.2,3.7,tile,pi/2);
  facet(k,white,[[1,7.2,13.4],[23,7.2,13.4],[12,10.9,13.4]],[0,0,1]);
  for(const s of [-1,1]){
    box(white,12+8*s,3.6,12,.88,7.2,.88);
    beam(slate,[12,10.65,13.5],[12+10*s,7.3,13.5],.34);
  }
  box(slate,12,6.75,13.1,17,1.6,1.1);
  sign(k,wall(12,13.7,0,16),'KAI   Madiun',6.75,1.28,'#fff7ee',.06);
  for(const z of [-13,-23]){
    pitched(k,37,z,168,10,7.7,1.9,grey);
    for(let i=-6;i<=6;i++){
      const x=37+i*13;
      box(slate,x,3.9,z,.24,7.8,.24);
      if(k.detail)for(const s of [-1,1])beam(slate,[x,5.4,z],[x,7.7,z+4*s],.17);
    }
  }
}

function promenade(k){
  const {box,beam,shape}=k,x=-94;
  box(0xd9cda9,-39,.49,0,122,.46,13);
  for(const s of [-1,1]){
    box(0x337e8c,-35,.79,s*4.4,94,.2,2.2);
    for(let i=0;i<13;i++){
      const u=-80+i*8;
      if(Math.abs(u+27)<9)continue;
      box(slate,u,2.1,s*5.8,.13,4.2,.13);
      shape(sphere,0xffe7a9,u,4.35,s*5.8,.9,.9,.9);
      box(cream,u,1,s*2.4,1.2,1.1,1.2);
      shape(tree,green,u,2,s*2.4,2,1.7,2);
    }
  }
  // The Kaaba replica stands on the promenade west of the main road.
  box(white,-27,.92,3,17,.55,12);
  box(0x1c2025,-27,5,3,7.6,8,7.6);
  box(gold,-27,7.55,3,7.72,.56,7.72);
  box(gold,-25,4,6.84,1.6,3,.16);
  for(const s of [-1,1]){
    box(white,-27,2.2,3+s*5.5,16,2.3,.42);
    row(k,wall(-27,3+s*5.7,s>0?0:pi,16),9,1.15,1.34,1.85,{color:ochre,geo:round});
  }
  // Four curved lattice legs, two observation decks and the lit globe.
  const levels=[[.5,5.2],[4.6,3.35],[8.2,2.34],[13.4,1.3],[19,.76],[24,.43]];
  for(let j=1;j<levels.length;j++){
    const [a,r]=levels[j-1],[b,t]=levels[j];
    for(const i of [-1,1])for(const s of [-1,1]){
      const at=(y,w)=>[x+i*w,y,s*w];
      beam(ochre,at(a,r),at(b,t),.42);
      if(k.detail)for(let m=0;m<4;m++){
        const edge=(f,h)=>[x+i*(r+(t-r)*f),a+(b-a)*f,s*h*(r+(t-r)*f)];
        for(const h of [-1,1]){
          const p=edge(m/4,h),q=edge((m+1)/4,-h);
          beam(gold,p,q,.085);
          beam(gold,[x+p[2],p[1],p[0]-x],[x+q[2],q[1],q[0]-x],.085);
        }
      }
    }
    if(j<=2||j===5)box(slate,x,b,0,2*t+1,.55,2*t+1);
  }
  shape(sphere,gold,x,25,0,2.5,2.5,2.5);
  // Merlion fountain across Jalan Pahlawan.
  shape(disc,cream,94,.5,0,17,1,15);
  shape(disc,0x419bab,94,1,0,16,.22,14);
  shape(cone,white,96,3,0,4.2,5,4.2);
  shape(sphere,white,95.6,6,0,3.9,4.3,3.9);
  shape(sphere,cream,94.3,6.1,0,3,2.9,2.8);
  for(const s of [-1,1]){
    shape(sphere,white,95,7.65,s*1.1,.9,.95,.9);
    shape(sphere,shade,93.25,6.65,s*.65,.32,.32,.32);
    for(let j=0;j<5;j++)shape(cone,white,96+j*.48,4.8-j*.56,s*1.4,1.45,2.6,1.1);
  }
  for(let j=0;j<12;j++){
    const at=i=>[93-i*.48,5.55+.11*i-.04*i*i,0];
    beam(0x9fe4f2,at(j),at(j+1),.17);
  }
}

function mosque(k){
  const {box,shape}=k;
  box(0xd2c6ab,0,.65,0,46,1.3,50);
  box(white,0,5.1,-6,45.5,8.2,36);
  hipped(k,0,-6,45.5,36,9.2,5,0x443b33,{cut:.51});
  hipped(k,0,-6,24,21,14.2,8.2,0x54392d);
  shape(cone,gold,0,23,-6,.95,3,.95);
  box(cream,0,5.3,17,38,8.4,14);
  box(white,0,9.6,17,40,.68,15);
  box(teal,0,9.93,17,39,.2,14);
  for(const s of [-1,1]){
    row(k,wall(s*11.4,24,0,15.2),4,1.4,3,5.85,{color:shade,geo:round,trim:cream});
    for(let i=0;i<=4;i++){
      const x=s*(3.8+i*3.8);
      box(brick,x,3.8,24.25,.7,4.9,.66);
      box(white,x,6.3,24.25,1,.5,.9);
    }
    row(k,wall(s*22.8,-6,s*pi/2,33),9,1.5,2.55,6.5,{geo:round,trim:ochre});
  }
  row(k,wall(0,24.1,0,7),1,1.34,6.3,7.65,{geo:round,color:shade,trim:gold});
  for(let i=-11;i<=11;i++){
    const x=i*1.65;
    box(teal,x,8.31,24.2,1.45,1.25,.26);
    k.beam(gold,[x-.65,7.7,24.39],[x,8.9,24.39],.14);
    k.beam(gold,[x,8.9,24.39],[x+.65,7.7,24.39],.14);
  }
  steps(k,wall(0,24,0,38),38,6,1.34,.5,.45);
  // Bands of green and gold diamonds on the three domes of the porch.
  for(const x of [-11,0,11]){
    const r=x?3.05:5.45,n=k.detail?28:14;
    shape(disc,cream,x,10.55,17,2*r,1.2,2*r);
    const point=(i,j)=>{
      const a=2*pi*(i+(j%2)*.5)/n,t=j*pi/16;
      return [x+r*Math.cos(t)*Math.cos(a),11+r*Math.sin(t),17+r*Math.cos(t)*Math.sin(a)];
    };
    for(let j=0;j<8;j++)for(let i=0;i<n;i++){
      const c=[teal,0x224d50,gold,white][(i+j)%4];
      facet(k,c,[point(i,j),point(i+1,j),point(i,j+1)]);
      facet(k,j%2?teal:gold,[point(i+1,j),point(i+1,j+1),point(i,j+1)]);
    }
    shape(cone,gold,x,12+r,17,.58,2.55,.58);
  }
}

function lake(k){
  const {box,shape}=k;
  // Keep the shoreline concave and leave the built-up eastern bank free.
  const ring=[];
  for(let i=0;i<shore.length;i+=2)ring.push(new THREE.Vector2(shore[i],shore[i+1]));
  for(const tri of THREE.ShapeUtils.triangulateShape(ring,[]))
    facet(k,0x327f87,tri.map(i=>[ring[i].x,.71,ring[i].y]));
  for(let j=0;j<3;j++){
    const x=-150+j*14,z=105+j*6;
    shape(hill,0x658243,x,.7,z,78-j*14,36-j*7,56-j*8);
  }
  for(let i=0;i<(k.detail?110:40);i++){
    const a=i*2.4,r=Math.sqrt((i*31%107)/107),x=-148+36*r*Math.sin(a),z=109+25*r*Math.cos(a);
    const y=Math.max(7,19*Math.sqrt(1-r*r));
    shape(tree,[0x30572e,0x377241,0x527d37,0x7a963f][i%4],x,y+4,z,12,13+i%9,12);
  }
  for(const [x,z] of [[360,3],[341,62],[365,116]]){
    box(0x77513c,x-16,1.35,z,47,.6,4.5);
    for(let i=0;i<8;i++){
      const u=x-37+i*5;
      for(const s of [-1,1])box(cream,u,1,z+s*2,.44,2,.44);
    }
    box(cream,x-32,1.3,z,11,1.1,10);
    for(const s of [-1,1])for(const t of [-1,1])box(brick,x-32+s*4,3.2,z+t*4,.35,4,.35);
    hipped(k,x-32,z,10,10,5.2,4,tile);
    for(let i=0;i<6;i++){
      const u=x-26+i*4,v=z+7;
      box(white,u,1.2,v,2.2,.95,8);
      box([blue,brick,gold][i%3],u,1.8,v,2.3,.38,7.8);
      box(slate,u,2.23,v,1.7,.64,4);
    }
  }
  for(let i=0;i<7;i++){
    const x=20+127*Math.sin(i*4),z=-104+34*i,f=k.frame(x,z,.35+i);
    f(white,0,1.22,0,9,1,2.8);
    f(i%2?blue:brick,0,1.83,0,9,.42,2.8);
    f(slate,0,2.4,0,4,1,2);
    for(const side of [-1,1])for(let j=0;j<6;j++)
      f(0xb6dcd4,-6-j*3,.79,side*(1.35+j*.7),2.8,.07,.64);
  }
}

function dam(k){
  const {box,shape}=k;
  // The west face meets the reservoir. Terraces step down towards the east.
  const levels=[[-113,.66,185],[-71,19,164],[-68,19,164],[-35,36,152],[-32,36,152],
    [-12,49,142],[0,49,142],[26,35,132],[33,35,132],[63,18,123],[71,18,123],[109,.5,115]];
  for(let i=1;i<levels.length;i++){
    const [a,y,w]=levels[i-1],[b,h,d]=levels[i];
    const paint=h===y?0xd2c4aa:i<=5?0x8d918c:0x769044;
    facet(k,paint,[[-w,y,a],[w,y,a],[d,h,b],[-d,h,b]]);
    for(const s of [-1,1])facet(k,0x587b39,[[s*w,y,a],[s*d,h,b],[s*199,.15,b],[s*199,.15,a]]);
    if(k.detail&&h!==y)for(let j=-5;j<=5;j++)
      k.beam(0xb2ada1,[j*w/6,y,a],[j*d/6,h,b],.82);
  }
  box(grey,0,49.15,-6,286,.3,10);
  for(const z of [-11,-1]){
    box(white,0,50,z,285,.25,.25);
    for(let i=-14;i<=14;i++)box(white,i*10,49.7,z,.3,1.1,.3);
  }
  box(white,0,40,47,125,4,4);
  box(0x344d74,0,42.8,47,137,13,1);
  sign(k,wall(0,47.7,0,135),'BENDUNGAN TUGU',43,8.25,'#ffffff',.1);
  for(const x of [-56,0,56])box(grey,x,32,47,1,18,1);
  shape(disc,cream,-89,26,-116,15,52,15);
  box(white,-89,55,-116,17,7,17);
  hipped(k,-89,-116,17,17,58.5,4.8,0x254f87);
  box(grey,-89,50,-61,5,1,105);
  for(const x of [-91,-87])box(gold,x,51,-61,.22,.35,105);
  for(const z of [-92,-67,-42])box(white,-89,33,z,3,33,4);
  // Concrete spillway and outlet.
  for(const x of [148,159,170,181]){
    k.beam(cream,[x,46,-23],[x,3,104],2);
    if(x<181)facet(k,0x80b4bd,[[x,45,-23],[x+11,45,-23],[x+11,2,104],[x,2,104]]);
  }
  box(white,164.5,46,-22,38,3,8);
  for(const x of [153,164,175])box(blue,x,49,-22,5,4,4);
}

export const rows=[
  {group,id:'pendemNgawi',name:'Benteng Van den Bosch',alias:['Benteng Pendem Ngawi'],kind:'culture',h:15,pad:9,draw:fort,view:{zoom:165,bearing:84,pitch:33}},
  {group,id:'madiunKA',name:'Stasiun Madiun',kind:'transit',h:11.5,parts:['peronMN'],pad:10,draw:station,view:{zoom:83,bearing:17,pitch:20}},
  {group,id:'pahlawanMadiun',name:'Pahlawan Street Center',alias:['Pahlawan Street Center Madiun','Menara Eiffel Madiun'],kind:'park',h:27,parts:['merlionMN'],pad:13,draw:promenade,view:{zoom:142,bearing:157,pitch:29}},
  {group,id:'agungPonorogo',name:'Masjid Agung Ponorogo',alias:['Masjid Agung R.M.A.A. Tjokronegoro'],kind:'culture',h:25,pad:6,draw:mosque,view:{zoom:65,bearing:104,pitch:16}},
  {group,id:'sarangan',name:'Telaga Sarangan',kind:'park',h:36,pad:12,draw:lake,view:{zoom:620,bearing:42,pitch:33,scaled:false}},
  {group,id:'tuguDam',name:'Bendungan Tugu',kind:'landmark',h:64,pad:23,draw:dam,view:{zoom:327,bearing:111,pitch:27,scaled:false}}
];
export const stationSites={'ka:MN':'madiunKA'};
