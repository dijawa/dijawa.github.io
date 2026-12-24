import * as THREE from 'three';
import { sign } from '../bsd-landmarks.js';
import { footprints } from '../district-plans.js';
import { embankment, facet, hipped, pitched, raised, round, row, steps, wall } from '../kawasan/bogor.js';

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
  tuguDam:[525790.73,205454.48,1.4625,414,234,60,[[-203,-110,-180,-67,-174,11,-145,29,-146,84,-131,101,36,115,175,92,207,-110]]],
  alunMejayan:[533123,150447,-.0367,126,176,22,[[-63,-86,-63,86,60,87,61,-86]]],
  alunNganjuk:[560652,157096,-.0998,116,123,19,[[-52,-54,-52,62,53,69,63,-54]]],
  wonorejo:[550056,203249.5,.7937,640,330,75,[[-268,-9,-268,30,-160,170,-20,215,60,190,190,80,262,8,262,-9]]],
  pelimpahWnr:[549960,203530,.7937,330,60,30,[[-118,-55,-95,-75,-58,-60,-30,-12,60,-14,190,-22,255,22,250,38,190,2,60,10,-60,12,-100,-20]]],
  klayar:[455190,225960,0,460,390,22,[[-250,40,-258,-160,-245,-198,-205,-206,-145,-196,-85,-170,-20,-128,15,-88,42,-45,58,-10,78,0,112,14,128,40,130,86,188,100,196,140,192,166,60,162,-20,130,-70,108,-165,48]]]
};
Object.assign(footprints,plans);

const group='Madiun dan Pacitan',pi=Math.PI,range=(n,f)=>{for(let i=0;i<n;i++)f(i);};
const cream=0xfff2cf,white=0xf8f6ed,steel=0x8d979c,ochre=0xd9a84a,tile=0x953f31,grey=0x727983,slate=0x354253,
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
  // Forest on the hills around the lake; the ground itself rises there.
  for(let i=0;i<(k.detail?170:60);i++){
    const a=i*2.4,r=1.02+.24*((i*31%107)/107),x=370*r*Math.cos(a),z=250*r*Math.sin(a),y=k.ground(x,z);
    if(y>5)shape(tree,[0x30572e,0x377241,0x527d37,0x7a963f][i%4],x,y+5,z,12,13+i%9,12);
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
  // The west face meets the reservoir. The other side falls 80 m to the river.
  embankment({...k,ground:(u,v)=>k.ground(u,v-6),m:Object.create(k.m,{vertex:{value:(x,y,z,...r)=>k.m.vertex(x,y,z-6,...r)}})},
    {from:-300,to:312,top:49,width:10,up:{run:2.2,colors:[0x8d918c,0x969a94]},down:{run:1.8,colors:[0x769044,0x81994c,0x6d8640]}});
  box(grey,0,49.15,-6,286,.3,10);
  for(const z of [-11,-1]){
    box(white,0,50,z,285,.25,.25);
    for(let i=-14;i<=14;i++)box(white,i*10,49.7,z,.3,1.1,.3);
  }
  box(0x344d74,0,37,30,137,12,1);
  sign(k,wall(0,41.5,0,135),'BENDUNGAN TUGU',37,8.25,'#ffffff',-10.8);
  // The water between the mapped shore and the dam.
  facet(k,0x1d4353,[[-250,44.5,-190],[250,44.5,-190],[250,44.5,-14],[-250,44.5,-14]]);
  shape(disc,cream,-89,26,-116,15,52,15);
  box(white,-89,55,-116,17,7,17);
  hipped(k,-89,-116,17,17,58.5,4.8,0x254f87);
  box(grey,-89,50,-61,5,1,105);
  for(const x of [-91,-87])box(gold,x,51,-61,.22,.35,105);
  for(const z of [-92,-67,-42])box(white,-89,33,z,3,33,4);
  // Concrete spillway and outlet.
  for(const x of [148,159,170,181]){
    range(9,i=>{const v=-23+i*22,w=v+22,y=q=>Math.min(46,Math.max(k.ground(159,q)+2,49-(q+1)/1.8)+3);k.beam(cream,[x,y(v),v],[x,y(w),w],2);
      if(x<181)facet(k,0x80b4bd,[[x,y(v)-1,v],[x+11,y(v)-1,v],[x+11,y(w)-1,w],[x,y(w)-1,w]]);});
  }
  box(white,164.5,46,-22,38,3,8);
  for(const x of [153,164,175])box(blue,x,49,-22,5,4,4);
}

// Coconut palm, its fronds as bent leaves.
function palm(k,x,z,h=9,y=0){
  k.beam(0x8a6d4b,[x,y,z],[x+h*.08,y+h,z],.2);
  for(let j=0;j<(k.detail?9:5);j++){
    const a=j*2.4,tip=(r,w,e)=>[x+h*.08+r*Math.cos(a)-w*Math.sin(a),y+h+e,z+r*Math.sin(a)+w*Math.cos(a)];
    for(const s of [-1,1])facet(k,j%2?0x4c7d3c:0x6a9446,[tip(0,0,0),tip(1.9,s*.7,.9),tip(4.2,0,-.9)]);
  }
}
const crowd=(k,x,z,r,h,c=0x3a7241)=>{k.beam(0x6b4c38,[x,0,z],[x,h*.6,z],.35);k.shape(tree,c,x,h*.66,z,2*r,h*.68,2*r,x);};
// Javanese roof: a wide low skirt below a steep crown.
function joglo(k,x,z,w,d,y,rise,color){
  hipped(k,x,z,w,d,y,1.7,color,{cut:.46});
  const q=.27*Math.min(w,d)+.6;
  hipped(k,x,z,w-2*q,d-2*q,y+1.65,rise,color,{over:.3,eave:color});
  for(const s of [-1,1])k.box(brick,x+s*Math.max(.5,(w-d)/2),y+1.9+rise,z,.35,.8,.35);
}

function mejayan(k){
  const {box,shape}=k,pave=0xb98d6f,lawn=0x7d9f4c;
  box(lawn,-1,-.08,0,122,.64,171);
  for(const [x,z,w,d] of [[-41,-29,4,36],[41,-27,4,36],[0,-45,85,4],[0,-11,85,4],[0,-26,6,42],[0,8,4,36],[0,24,120,4]])box(pave,x,.3,z,w,.16+(w>d?.1:0),d);
  // Pendopo with two side pavilions, joined by pergolas.
  box(0x4b5358,0,.5,-56.3,23,1,20);
  box(0xd9d4c6,0,1.05,-56.3,22,.12,19);
  joglo(k,0,-56.3,20,18,6.2,7,0x4b5058);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)box(white,-8.6+i*4.3,3.5,-56.3+s*7.6,.5,5,.5);
    for(let i=1;i<3;i++)box(white,s*8.6,3.5,-64+i*5.1,.5,5,.5);
    const x=s*30.3;
    box(0x4b5358,x,.4,-56.3,14,.8,11);
    joglo(k,x,-56.3,13,10,4.6,3,0x4b5058);
    for(const u of [-5,0,5])for(const v of [-3.6,3.6])box(white,x+u,2.6,-56.3+v,.45,3.8,.45);
    box(0x8a9086,s*17,.2,-56.3,13,.4,6);
    for(const v of [-2.4,2.4]){
      box(green,s*17,3.9,-56.3+v,14,.4,.5);
      for(let i=0;i<4;i++)box(white,s*(12+i*3.4),2,-56.3+v,.5,3.8,.5);
    }
    if(k.detail)for(let i=0;i<8;i++)box(white,s*(11+i*1.7),4.2,-56.3,.25,.25,6.4);
  }
  steps(k,wall(0,-47,0,14),14,4,1,0,.5);
  // Flagpole on its paved stage.
  box(0xe4ddd0,0,.5,-32,12,.5,9);
  box(0xb0654e,0,.78,-32,9.5,.08,6.5);
  box(white,0,1.4,-32,1.3,1.4,1.3);
  shape(disc,0xe8eaea,0,11,-32,.22,19,.22);
  box(0xd3262b,1.3,20,-32,2.4,.8,.08);box(white,1.3,19.2,-32,2.4,.8,.08);
  for(let i=0;i<(k.detail?22:8);i++){
    const s=i%2?1:-1,j=i>>1;
    shape(sphere,j%2?0xa8623c:0x5c8a43,s*(j<6?7+j*5.6:12),1.2,j<6?-42.5:-40+(j-6)*6,1.9,2,1.9);
  }
  // Rows of trees along the streets and the old tree in the middle.
  for(const s of [-1,1])for(let i=0;i<24;i++)shape(tree,i%3?0x35693c:0x4a7f3f,s*(s<0?57:56),5,-76+i*6.6,8,9+i%3,8,i);
  for(let i=0;i<14;i++)for(const v of [58,72])if(!(i>11&&v>60))crowd(k,-46+i*6.7,v+i%2,3.2,8+i%3,i%2?0x3c7241:0x558a42);
  crowd(k,-3,36,8,14,0x2f6236);
  for(let i=0;i<6;i++){crowd(k,-50+i*8,-78,3.6,8);crowd(k,50-i*8,-78,3.6,8);}
  // Orange letters before white posts and the stone tower, on the main corner.
  const f=k.frame(42,81,.42),w=wall(42,81,.42,24);
  f(0xd8d2c4,0,.4,0,27,.8,3.4);
  for(let i=0;i<20;i++)f(white,-12.6+i*1.33,2.2+1.1*Math.sin(i*.33)**2+i*.1,-.9,.3,3+2.2*Math.sin(i*.33)**2+i*.2,.3);
  f(0x6d6659,-5.6,5,-2.2,1.5,9.6,1.5);
  for(const y of [3.4,6.4,9.4])f(0x6d6659,-4.2,y,-2.2,3.4,1,1.5);
  sign(k,w,'ALUN-ALUN REKSOGATI',2.3,1.6,'#ea7a22',.4);
  sign(k,w,'beyond clean & green',1.15,.62,'#2c8a78',1,4);
}

function nganjuk(k){
  const {box,shape}=k,stone=0xd9cdb4;
  const at=(r,a,y,z=-16)=>[2+r*Math.sin(a),y,z+r*Math.cos(a)],n=k.detail?24:12;
  const lawn=[[-51,.2,-53],[61.6,.2,-53],[51.8,.2,67.6],[-51,.2,61]],low=([x,,z])=>[x,-.4,z];
  facet(k,0x6f9444,lawn);
  lawn.forEach((a,i)=>{const b=lawn[(i+1)%4];facet(k,0xb9ad99,[low(a),low(b),b,a],[a[0]+b[0],0,a[2]+b[2]]);});
  // Arched plaza that opens towards the south.
  for(let i=0;i<n;i++){
    const a=pi/2+i*pi/n,b=a+pi/n,m=(a+b)/2;
    facet(k,0xcdb69a,[at(0,0,.5),at(14,a,.5),at(14,b,.5)]);
    for(let j=0;j<3;j++){
      const r=14+j*1.7,y=.9+j*.45;
      facet(k,j%2?0xa9927a:stone,[at(r,a,y),at(r,b,y),at(r+1.7,b,y),at(r+1.7,a,y)]);
      facet(k,0x8e7b67,[at(r,a,y-.5),at(r,b,y-.5),at(r,b,y),at(r,a,y)],[-Math.sin(m),0,-Math.cos(m)]);
    }
    facet(k,stone,[at(19.1,a,.2),at(19.1,b,.2),at(19.1,b,1.8),at(19.1,a,1.8)],[Math.sin(m),0,Math.cos(m)]);
  }
  box(0xcdb69a,2,.38,-6,28,.24,20);
  for(let i=1;i<6;i++)box(0xa98872,2,.54,-16+i*3.4,27.6,.05,.4);
  for(const s of [-1,1])box(0x9a7660,2+s*17,.4,-6,5,.5,19);
  // Captain Kasihin on his pedestal.
  box(stone,2,1.1,-27,5,1.2,5);
  box(0x59534c,2,3,-27,2.4,3,2.4);
  const bronze=0x5b4a33;
  for(const s of [-1,1]){
    k.beam(bronze,[2+s*.35,4.5,-27],[2+s*.25,6,-27],.24);
    k.beam(bronze,[2+s*.6,7.2,-27],[2+s*.95,6.1,-26.7],.16);
  }
  box(bronze,2,6.7,-27,1.15,1.5,.6);
  shape(sphere,bronze,2,7.85,-27,.62,.75,.62);
  shape(disc,bronze,2,8.15,-27,.85,.16,.85);
  // Monument to the defenders of the homeland inside its round fountain.
  shape(disc,0xd8cdb9,1.3,.4,33,30,.4,30);
  shape(disc,0x20262c,1.3,.95,33,19,1.1,19);
  shape(disc,0x3f8fa6,1.3,1.5,33,17.6,.12,17.6);
  for(let i=0;i<4;i++)shape(disc,i%2?0x8c8171:0xb9ac97,1.3,1.75+i*.4,33,13-i*1.7,.44,13-i*1.7);
  const f=k.frame(1.3,33,0),p=(x,y,z)=>[1.3+x,y,33+z];
  for(const s of [-1,1])facet(k,0xe9dfc8,[p(-3.6,3.2,s*.8),p(3.6,3.2,s*.8),p(4,10.6,s*.6),p(-3.3,10.9,s*.6)],[0,0,s]);
  for(const s of [-1,1])facet(k,0xd2c6ad,[p(s*3.6,3.2,-.8),p(s*3.6,3.2,.8),p(s<0?-3.3:4,s<0?10.9:10.6,.6),p(s<0?-3.3:4,s<0?10.9:10.6,-.6)],[s,0,0]);
  facet(k,0xf1e8d4,[p(-3.3,10.9,-.6),p(-3.3,10.9,.6),p(4,10.6,.6),p(4,10.6,-.6)]);
  if(k.detail)for(let i=1;i<9;i++)f(0xcfc3aa,.1,3.2+i*.82,.77-i*.02,7.1,.05,.06);
  for(let i=0;i<5;i++){
    const u=-1.7+i*.85,y=i%2?5.6:5.2;
    f(gold,u,y+.7,.95,.7,1.5,.35);f(gold,u-.18,y-.55,.95,.25,1.1,.3);f(gold,u+.2,y-.5,.95,.25,1,.3);
    shape(sphere,gold,1.3+u,y+1.75,34,.55,.6,.5);shape(disc,gold,1.3+u,y+1.95,34,.75,.14,.6);
  }
  k.beam(gold,p(-1.6,5.9,1.3),p(2.5,6.3,1.3),.1);
  for(let i=0;i<(k.detail?20:10);i++){
    const a=i*pi/(k.detail?10:5),u=1.3+8.9*Math.sin(a),v=33+8.9*Math.cos(a),q=.72;
    k.beam(0xe2b23c,[u,2,v],[1.3+8.9*Math.sin(a+q/2),2,33+8.9*Math.cos(a+q/2)],.09);
    k.beam(0xcfeef4,[1.3+8*Math.sin(a),1.5,33+8*Math.cos(a)],[1.3+6.9*Math.sin(a),4,33+6.9*Math.cos(a)],.1);
  }
  // Sports court, paths between the beds and the canopy of old trees.
  box(0x4b7f9b,37,.35,38,13,.2,27);
  for(const v of [25,38,51])box(white,37,.5,v,12.6,.05,.3);
  box(0xcfc0a6,1.3,.32,56,6,.16,17);
  for(const s of [-1,1])box(0xcfc0a6,s*32+1,.34,8,36,.16,4);
  for(let i=0;i<(k.detail?60:34);i++){
    const u=-46+(i*37%101),v=-47+(i*61%107),e=(v+54)/123;
    if(Math.hypot(u-2,v+16)<27||Math.hypot(u-1.3,v-33)<22||Math.abs(u-37)<13&&Math.abs(v-38)<20||Math.abs(v-8)<7||u>56-e*9||Math.abs(u-1.3)<9&&v>40)continue;
    crowd(k,u,v,5+i%3,11+i%5,[0x2f6236,0x3c7241,0x4f8240][i%3]);
  }
  for(const [u,v] of [[-9,22],[-12,30],[-11,40],[12,22],[15,31],[14,42],[-6,52],[8,52]])palm(k,u,v,13);
}

// Rockfill dam of 1997-2001 with its side spillway and terraced quarry.
function wonorejoDam(k){
  const {box,shape}=k,top=70,rock=0x938270;
  embankment(k,{from:-262,to:262,top,width:11,
    up:{run:2.6,colors:[0x8f8674,0x9a917f]},down:{run:2.15,drop:5,colors:[rock,0x877665,0x9b8b78]}});
  for(const s of [-1,1]){
    box(0xe7e3d8,0,top+.5,s*4.6,520,1,.4);
    if(k.detail)for(let i=-26;i<=26;i++){box(i%2?0x2f6fa8:white,i*10,top+1.2,s*4.6,.5,.5,.5);if(i%3===0){box(steel,i*10,top+4,s*4.9,.16,7,.16);box(steel,i*10,top+7.5,s*4,.9,.16,1.8);}}
  }
  for(let i=-21;i<=21;i++)box(0xf2efe6,i*12,top+.22,0,5,.06,.22);
  // Control house beside the crest, with a blue roof and the intake footbridge.
  box(0xd8d4c8,-284,top-3,-6,20,14,14);
  box(white,-284,top+7,-6,18,7,12);
  hipped(k,-284,-6,18,12,top+10.5,3,blue);
  row(k,wall(-284,0,0,17),5,top+5,2,2.4,{color:slate});
  box(0xb9b6ab,-279,top-1,-32,3,1.2,42);
  box(0xc9c6bb,-279,top-6,-55,9,20,9);
  box(white,-279,top+6,-55,8,5,8);
  hipped(k,-279,-55,8,8,top+8.5,2,blue);
  // Spillway chute, measured from the canal on the map.
  const line=[[549814,203440],[549853,203460],[549887,203475],[549950,203523],[550025,203593],[550106,203663],[550140,203684]].map(([x,z])=>{
    const a=x-550056,b=z-203249.5;return [a*.7012-b*.713,a*.713+b*.7012];});
  let y=top-7;
  for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[c,d]=line[i],n=Math.ceil(Math.hypot(c-a,d-b)/14),l=Math.hypot(c-a,d-b),p=-(d-b)/l*7,q=(c-a)/l*7;
    for(let j=0;j<n;j++){
      const g=t=>[a+(c-a)*t,b+(d-b)*t],e=g(j/n),h=g((j+1)/n),lo=v=>k.detail||1?Math.max(k.ground(...v),k.ground(v[0]+p,v[1]+q),k.ground(v[0]-p,v[1]-q)):0;
      const y1=Math.min(y,Math.max(lo(h)+1.2,y-9));
      facet(k,i<3?0x2f6f7c:0xa9b9b6,[[e[0]+p,y,e[1]+q],[e[0]-p,y,e[1]-q],[h[0]-p,y1,h[1]-q],[h[0]+p,y1,h[1]+q]]);
      for(const s of [-1,1]){
        const u=[e[0]+s*p,e[1]+s*q],v=[h[0]+s*p,h[1]+s*q];
        for(const o of [-1,1])facet(k,0xcac5b6,[[u[0],y-12,u[1]],[v[0],y1-12,v[1]],[v[0],y1+3.4,v[1]],[u[0],y+3.4,u[1]]],[p*o,0,q*o]);
        k.beam(0xdedacd,[u[0],y+3.4,u[1]],[v[0],y1+3.4,v[1]],.7);
      }
      y=y1;
    }
  }
}

// Weathered limestone: the outline of a rock, narrowing in layers.
function crag(k,ring,low,h,{lean=.72,colors=[0x5b564a,0xa8946e,0xcbb88f],cap=0x6f8445}={}){
  const m=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0]),n=ring.length,rows=[[low,1.04],[low+h*.22,1],[low+h*.45,.88],[low+h*.62,.95],[low+h,lean]];
  const at=(i,j)=>{const [x,z]=ring[i%n],[y,s]=rows[j],q=s*(1+.09*Math.sin(i%n*2.7+j*1.9));return [m[0]+(x-m[0])*q,y+(j?h*.05*Math.sin(i%n*3.1+j):0),m[1]+(z-m[1])*q];};
  for(let i=0;i<n;i++){
    for(let j=1;j<rows.length;j++){
      const a=at(i,j-1),b=at(i+1,j-1),c=at(i+1,j),d=at(i,j),o=[(a[2]-b[2]),0,(b[0]-a[0])],s=o[0]*(a[0]-m[0])+o[2]*(a[2]-m[1])>0?1:-1,p=[o[0]*s,.3,o[2]*s],tone=colors[Math.min(2,(j+(i%3?0:1))>>1)];
      facet(k,tone,[a,b,c],p);facet(k,tone,[a,c,d],p);
    }
    facet(k,cap,[at(i,4),at(i+1,4),[m[0],low+h*1.04,m[1]]]);
  }
}

function klayar(k){
  const sand=0xe9d3a6,deep=0x0d4d5c,shallow=0x43a5a8,foam=0xeef5f2,W=(...p)=>p.map(([x,z])=>[x-455190,z-225960]);
  const fill=(color,y,ring)=>{const v=ring.map(([x,z])=>new THREE.Vector2(x,z));for(const t of THREE.ShapeUtils.triangulateShape(v,[]))facet(k,color,t.map(i=>[ring[i][0],y,ring[i][1]]));};
  // Waterline from west to east, then round the cove; the beach lies behind it.
  const n=k.detail?72:28,curve=(...p)=>{const c=new THREE.CatmullRomCurve3(W(...p).map(([x,z])=>new THREE.Vector3(x,0,z)));return [...Array(n+1)].map((_,i)=>{const v=c.getPoint(i/n);return [v.x,v.z];});};
  // Waterline from west to east, then round the cove; the beach lies behind it.
  const line=curve([454934,225772],[454950,225769],[454985,225765],[455013,225768],[455045,225776],[455075,225788],[455100,225809],[455134,225821],[455165,225836],[455196,225869],[455220,225894],[455235,225920],[455237,225950],[455240,225978],[455254,225990],[455275,225990],[455293,225995],[455306,226010],[455311,226032],[455307,226050]);
  const back=curve([454930,225762],[454938,225752],[454966,225746],[455011,225745],[455044,225752],[455070,225761],[455095,225756],[455112,225765],[455138,225775],[455160,225799],[455196,225840],[455222,225872],[455238,225893],[455250,225930],[455266,225959],[455287,225966],[455312,225977],[455327,225994],[455338,226018],[455330,226036]);
  fill(deep,.62,[...line,...W([455300,226112],[455215,226083],[455140,226066],[455026,226005],[454946,225988],[454934,225960])]);
  const edge=W([454946,225988],[455026,226006],[455140,226067],[455215,226084],[455296,226121]);
  for(let i=1;i<edge.length;i++){
    const [a,b]=edge[i-1],[c,d]=edge[i],m=Math.round(Math.hypot(c-a,d-b)/13);
    for(let j=0;j<m;j++){
      const p=t=>[a+(c-a)*t,b+(d-b)*t],[x,z]=p(j/m),[u,v]=p((j+1)/m),r=5+4*Math.sin(j*2.1+i)**2;
      facet(k,j%3?deep:0x1c6473,[[x,.62,z],[u,.62,v],[u,-5.2,v+9],[x,-5.2,z+9]],[0,.5,1]);
      if(j%3)facet(k,foam,[[x,.8,z-r*.4],[u,.8,v-r*.3],[u,-.9,v+3.4],[x,-.9,z+3.4]],[0,1,.4]);
    }
  }
  const lay=(v,y)=>Math.max(y,k.ground(...v)+.45),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const sea=(j,t)=>{const a=line[j],b=line[Math.max(0,j-1)],c=line[Math.min(n,j+1)],l=Math.hypot(c[0]-b[0],c[1]-b[1]);return [a[0]-(c[1]-b[1])/l*t,a[1]+(c[0]-b[0])/l*t];};
  // Shallows and broken lines of surf follow the shore.
  const surf=(j,r,w)=>j<0||j>n?0:r+w*Math.sin(j*.9)+w*Math.sin(j*.37+1);
  for(let i=1;i<=n;i++){
    const t=i/n,bands=[[()=>0,j=>surf(j,24,2),.74,shallow],[j=>surf(j,24,2),j=>surf(j,43,3),.7,0x1f7c89],[()=>-2,j=>surf(j,2.6,1.1),.9,foam]];
    if(t<.62&&i%9>1)bands.push([j=>surf(j,18,2),j=>surf(j,18,2)+3.2*Math.abs(Math.sin(j*pi/9)),.88,foam],[j=>surf(j,34,3),j=>surf(j,34,3)+2.6*Math.abs(Math.sin(j*pi/9+.6)),.86,foam]);
    for(const [r,q,y,c] of bands)if(t<.86||c===foam)facet(k,c,[sea(i-1,r(i-1)),sea(i,r(i)),sea(i,q(i)),sea(i-1,q(i-1))].map(([x,z])=>[x,y,z]));
    for(let j=0;j<4;j++){
      const p=(a,b)=>{const v=mix(line[a],back[a],b);return [v[0],lay(v,.95),v[1]];};
      facet(k,j?sand:0xc9ae80,[p(i-1,j/4),p(i,j/4),p(i,(j+1)/4),p(i-1,(j+1)/4)]);
    }
  }
  // Western islet, the terrace of the pinnacles and the green headland.
  const reef={lean:.97,colors:[0x3f3d35,0x5e5949,0x716a56],cap:0x77705a};
  crag(k,W([455144,225991],[455176,225983],[455211,225985],[455232,225995],[455250,226008],[455230,226024],[455202,226043],[455162,226071],[455142,226043],[455137,226020]),-5,8.4,reef);
  crag(k,W([455154,226003],[455172,225997],[455192,225996],[455222,226005],[455206,226019],[455182,226022],[455160,226034]),1,13,{lean:.8});
  crag(k,W([455205,226087],[455234,226072],[455274,226053],[455312,226058],[455318,226088],[455295,226110],[455257,226103],[455226,226101]),-5,9.6,reef);
  crag(k,W([455300,226058],[455332,226054],[455378,226064],[455386,226098],[455382,226120],[455340,226121],[455300,226111]),-5,17,{lean:.83});
  crag(k,W([455236,226078],[455262,226067],[455300,226062],[455306,226076],[455270,226084],[455240,226088]),3,6.4,{lean:.9,cap:0xbfae88});
  // The sphinx with its flat head, and the pair of smaller pinnacles.
  // Western cliff that closes the bay.
  crag(k,W([454928,225766],[454946,225764],[454952,225800],[454944,225850],[454953,225905],[454948,225960],[454958,225992],[454946,225996],[454930,225982]),-5,14,{lean:.9});
  const tower=(x,z,r,y,h,head)=>{
    const o=(q,dx=0)=>Array.from({length:9},(_,i)=>[x-455190+dx+q*Math.cos(i*.698)*(1+.2*Math.sin(i*2.3)),z-225960+q*.8*Math.sin(i*.698)*(1+.2*Math.cos(i*3.1))]);
    crag(k,o(r),y,h,{lean:.52,cap:0xd2c29b});
    crag(k,o(r*.62,r*.12),y+h*.93,head,{lean:.95,colors:[0xb7a47c,0xcdbb93,0xb09b72],cap:0xd8c9a4});
  };
  tower(455294,226067,10.5,7,10,5.4);
  tower(455259,226076,5.6,7.5,7,3.4);
  tower(455245,226080,5,7,8.6,3);
  // Spray of the sea flute, through a hole in the terrace.
  for(let i=0;i<9;i++)k.shape(tree,i%2?0xffffff:0xe6f3f3,455226-455190+Math.sin(i*2.4)*i*.24,5+i*1.35,226089-225960+Math.cos(i*2.4)*i*.2,1.2+i*.34,2.1,1.2+i*.34,i);
  for(let i=0;i<(k.detail?34:14);i++){
    const a=i*2.4,[u,v,r,y]=i%5<2?[-5,46,17,14.3]:[156,130,27,12.3],q=r*Math.sqrt((i+.5)/40);
    k.shape(tree,[0x3f6f39,0x587f3f,0x2f5f35][i%3],u+q*Math.cos(a)*1.4,y+.6,v+q*Math.sin(a)*.62,5,3.6,5,i);
  }
  for(let i=0;i<13;i++){const j=(.1+i*.064)*n|0,[x,z]=mix(back[j],line[j],.14);palm(k,x,z,7+i%4,Math.max(0,k.ground(x,z)-.5));}
  if(k.detail)for(let i=0;i<26;i++){
    const j=3+i*2.4|0,[x,z]=mix(line[j],back[j],.42+i%3*.13),y=lay([x,z],.9);
    k.box(0x77513c,x,y+1.2,z,.1,2.4,.1);k.shape(cone,[0xda5942,0xeaba3b,0x3492b0][i%3],x,y+2.6,z,3.6,1,3.6);
  }
}

export const rows=[
  {group,id:'pendemNgawi',name:'Benteng Van den Bosch',alias:['Benteng Pendem Ngawi'],kind:'culture',h:15,pad:9,draw:fort,view:{zoom:165,bearing:84,pitch:33}},
  {group,id:'madiunKA',name:'Stasiun Madiun',kind:'transit',h:11.5,parts:['peronMN'],pad:10,draw:station,view:{zoom:83,bearing:17,pitch:20}},
  {group,id:'pahlawanMadiun',name:'Pahlawan Street Center',alias:['Pahlawan Street Center Madiun','Menara Eiffel Madiun'],kind:'park',h:27,parts:['merlionMN'],pad:13,draw:promenade,view:{zoom:142,bearing:157,pitch:29}},
  {group,id:'agungPonorogo',name:'Masjid Agung Ponorogo',alias:['Masjid Agung R.M.A.A. Tjokronegoro'],kind:'culture',h:25,pad:6,draw:mosque,view:{zoom:65,bearing:104,pitch:16}},
  {group,id:'sarangan',base:1291.9,name:'Telaga Sarangan',kind:'park',h:10,pad:95,draw:lake,view:{zoom:620,bearing:42,pitch:33,scaled:false}},
  {group,id:'tuguDam',base:204,name:'Bendungan Tugu',kind:'landmark',h:64,pad:110,draw:dam,view:{zoom:327,bearing:111,pitch:27,scaled:false}},
  {group,id:'alunMejayan',name:'Alun-Alun Mejayan',alias:['Alun-Alun Reksogati','Alun-Alun Caruban','Pendopo Ronggo Djoemeno'],kind:'park',h:22,pad:4,draw:k=>mejayan(raised(k,.5)),view:{zoom:125,bearing:14,pitch:30}},
  {group,id:'alunNganjuk',name:'Alun-Alun Nganjuk',alias:['Monumen PETA Nganjuk','Patung Kapten Kasihin'],kind:'park',h:16,pad:3,draw:k=>nganjuk(raised(k,.5)),view:{zoom:112,bearing:12,pitch:38}},
  {group,id:'wonorejo',base:118,name:'Waduk Wonorejo',alias:['Bendungan Wonorejo'],kind:'landmark',h:85,parts:['pelimpahWnr'],pad:60,draw:wonorejoDam,view:{zoom:430,bearing:62,pitch:26,scaled:false}},
  {group,id:'klayar',base:0,name:'Pantai Klayar',alias:['Seruling Samudra Klayar','Seruling Laut'],kind:'park',h:24,pad:12,draw:klayar,view:{zoom:215,bearing:158,pitch:24,scaled:false,minY:-6}}
];
export const stationSites={'ka:MN':'madiunKA'};
