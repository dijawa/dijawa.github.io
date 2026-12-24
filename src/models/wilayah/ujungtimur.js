import * as THREE from 'three';
import { mass, vec } from '../bumn/kit.js';
import { footprints } from '../district-plans.js';
import { local, sign } from '../bsd-landmarks.js';
import { facet, hipped, pitched, row, wall } from '../kawasan/bogor.js';

const group='Banyuwangi dan Ijen',pi=Math.PI,sides=[-1,1];
const white=0xf6f3ea,grey=0xaab0b2,dark=0x393835,slate=0x5b5a56,glass=0x2c5266,blue=0x2b66b0,
  yellow=0xf2b81f,red=0xc8242f,gold=0xdf9f2c,grass=0x7c9a45,skin=0xf0dcb4,wood=0x6b452b,tile=0xb04a30;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),ball=new THREE.SphereGeometry(.5,18,12),
  bead=new THREE.IcosahedronGeometry(.5,0),
  cone=new THREE.ConeGeometry(.5,1,10),pyramid=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4),
  crown=new THREE.CylinderGeometry(.5,.36,1,20);
const lathe=points=>new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),14);
const skirt=lathe([[0,0],[.62,0],[.6,.5],[.72,1.4],[.93,2.6],[1,3.25],[.86,3.85],[0,3.85]]);
const torso=lathe([[0,0],[.78,0],[.7,.35],[.83,1.1],[.92,1.6],[.72,2.05],[.3,2.3],[0,2.3]]);
// A pointed hull, bow towards +u, one metre in every direction.
const hull=(()=>{
  const s=new THREE.Shape([[-.5,-.5],[.12,-.5],[.36,-.3],[.5,0],[.36,.3],[.12,.5],[-.5,.5]].map(p=>new THREE.Vector2(...p)));
  return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).rotateX(pi/2);
})();

// Outlines from OSM. Positions of piers and moorings from the aerial picture.
export const plans={
  pelabuhanKetapang:[837256.4,216821,1.7558,62.2,38.4,16,[[-31.1,-13.4,-31.1,14.1,-31.1,19.2,31.1,18.6,30.1,-19.2,8.7,-19.1,8.7,-14]]],
  gandrung:[838949,211265,-1.9208,21.7,21.7,14,[[-3.8,-10.3,1.9,-10.8,7.1,-8.4,10.3,-3.8,10.8,1.9,8.4,7.1,3.8,10.3,-1.9,10.8,-7.1,8.4,-10.3,3.8,-10.8,-1.9,-8.4,-7.1]]],
  blimbingsari:[830690.4,235635.5,.145,131.8,50.7,20,[[-3.7,-12.2,-3.8,-25.4,65.9,-25.3,64.8,17,-4.7,14.9,-20.6,13.6,-21.2,24.6,-64.8,25.4,-65.9,19.1,-65.5,-25.3,-20.1,-24.7,-19.8,-12.5]]],
  pantaiBoom:[835371.5,224126.5,0,37,23,16,[[6.7,-4.1,18.7,-3.9,18.7,1.4,6.4,1.2,6.2,11.3,-18.3,11,-18,-11.6,6.8,-11.2]]],
  alunSitubondo:[793552.3,168644.3,3.3536,152.9,156.9,18,[[74.8,67.5,76.4,-59,64.3,-73.8,-61.6,-78.4,-76.4,-66.3,-76.2,65.7,-64.6,78.4,68.4,78.4]]],
  gerbongMaut:[773256,191551,2.77,51.6,25,10,[[24.5,2.1,19.8,8.8,16.4,11.4,-16.7,11.8,-26.7,2,-27.1,-1.6,-22.5,-8.8,-17.9,-12.3,17.4,-13.2,21.4,-9.5,23,-6.2,24.5,-3]]],
  ketapangKA:[836923.17,216660.23,1.6459,97.4,21,12,[[-14.5,6,-10,10.5,-2.3,10.3,5.4,10.1,11.2,5.1,48.7,5.1,48.7,-10.5,-46.9,-10.5,-46.9,-5.9,-48.7,-5.9,-48.7,6]]],
  atapKetapang:[836904.4,216658.56,-1.4968,77.6,13.6,9,[[-38.8,-6.8,38.8,-6.8,38.8,6.8,-38.8,6.8]]],
  peronKetapang:[836910.16,216733.6,-1.5057,72.2,10.7,9,[[-36.1,-5.3,36.1,-5.3,36.1,5.3,-36.1,5.3]]]
};
Object.assign(footprints,plans);

// Visit an open line every `step` metres: position, heading and length of a piece.
function follow(points,step,visit){
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z,len=Math.hypot(dx,dz),n=Math.max(1,Math.round(len/step));
    for(let j=0;j<n;j++)visit(x+dx*(j+.5)/n,z+dz*(j+.5)/n,Math.atan2(-dz,dx),len/n,j);
  }
}

function pier(k,line,width){
  const {detail,frame}=k;
  follow(line,1e4,(x,z,yaw,len)=>frame(x,z,yaw)(0x6c6f70,0,.3,0,len+1.5,1.1,width));
  follow(line,11,(x,z,yaw,len)=>{
    const g=frame(x,z,yaw);
    g(blue,0,-.9,0,1.2,1.3,width+.6);
    for(const s of sides){
      g(grey,0,-4,s*(width/2-1),1.1,6,1.1);
      if(!detail)g(yellow,0,1.25,s*width/2,len,.7,.4);
    }
  });
  if(detail)follow(line,1.6,(x,z,yaw,len,j)=>{
    const g=frame(x,z,yaw);
    for(const s of sides){
      g(j%2?0x24262a:yellow,0,1.05,s*width/2,len+.02,.7,.42);
      g(yellow,0,2.1,s*width/2,len+.02,.12,.12);
      if(j%2)g(yellow,0,1.7,s*width/2,.12,.9,.12);
    }
  });
}

// Yellow lifting frame, the ramp down to the bow doors and a blue-roofed booth.
function berth(k,[x,z],[ex,ez],[bx,bz]){
  const {frame,beam,shape,box}=k,yaw=Math.atan2(ex-x,ez-z),g=frame(x,z,yaw);
  for(const s of sides)for(const v of [-2,2]){
    g(yellow,s*5.6,3.4,v,1.1,12,1.1);
    beam(yellow,[x+Math.cos(yaw)*s*5.6,1.6,z-Math.sin(yaw)*s*5.6],[x+Math.cos(yaw)*s*5.6+Math.sin(yaw)*v,9,z-Math.sin(yaw)*s*5.6+Math.cos(yaw)*v],.22);
  }
  for(const v of [-2,2])g(yellow,0,9.6,v,12.6,1.3,1.1);
  for(const s of sides)g(yellow,s*5.6,9.6,0,1,1,5);
  beam(0xe36a21,[x,-.1,z],[ex,-2,ez],.7);
  const len=Math.hypot(ex-x,ez-z),mid=frame((x+ex)/2,(z+ez)/2,yaw);
  mid(0x55595c,0,-.7,0,8.4,.5,len);
  for(const s of sides){mid(0xe36a21,s*4.3,-.4,0,.5,1.1,len);mid(blue,s*4.3,-1.5,0,.45,1,len);}
  box(white,bx,1.1,bz,6,.8,6);box(white,bx,2.9,bz,4,2.8,4);shape(pyramid,blue,bx,5.7,bz,6.4,2.8,6.4);
  for(const s of sides)box(grey,bx+s*2,-3,bz,.9,7,.9);
}

function port(k,p){
  const {box,shape,detail,frame,beam}=k,at=([x,z])=>local(p,x,z),path=a=>a.map(at);
  // Terminal with a pale hipped roof, front to the strait.
  box(white,0,4.4,1,60,8.8,33);
  hipped(k,0,1,61,35,8.8,4.6,0xc3c9cc,{eave:blue});
  for(const s of sides){
    const f=wall(0,1+s*16.5,s<0?pi:0,58);
    row(k,f,13,1,3.4,2.8,{color:glass});row(k,f,13,5,3.4,2.3,{color:glass});
    box(blue,0,4.4,1+s*16.7,60.4,.5,.4);
  }
  box(blue,0,3.9,19.4,26,.6,5);
  for(const u of [-12,-4,4,12])box(white,u,1.9,21,.5,3.8,.5);
  sign(k,wall(0,17.6,0,50),'PELABUHAN KETAPANG',7,1.6,'#1d4f9c',.3);
  // Three docks with movable bridges. Dock 3 leaves the quay further north.
  for(const [line,frameAt,end,booth,dolphins] of [
    [[[837301,216829],[837350,216831],[837364,216836],[837373,216847],[837381,216863]],[837382,216865],[837389,216876],[837363,216854],
      [[837378,216872],[837386,216888],[837397,216908],[837411,216929],[837433,216958]]],
    [[[837296,216949],[837354,216947],[837370,216956],[837393,216983]],[837394,216985],[837402,216996],[837373,216973],
      [[837389,216992],[837398,217007],[837409,217026],[837420,217044],[837434,217063]]],
    [[[837307,216711],[837438,216662],[837468,216662],[837482,216695]],[837483,216698],[837489,216711],[837464,216681],
      [[837465,216709],[837477,216724],[837487,216742],[837494,216757],[837502,216770],[837507,216786]]]]){
    pier(k,path(line),8.6);
    berth(k,at(frameAt),at(end),at(booth));
    const d=path(dolphins);
    for(const [x,z] of d){shape(drum,grey,x,-2.6,z,3.4,6.4,3.4);box(0x24262a,x,-1.2,z,3.9,1.3,1.6);}
    if(detail)follow(d,1e4,(x,z,yaw,len)=>frame(x,z,yaw)(yellow,0,.8,0,len,.18,.9));
  }
  pier(k,path([[837302,216769],[837331,216767]]),6);
  // White covered passenger bridges, as high as the car decks of the ships.
  const gangway=(line,on=1)=>{
    follow(path(line),1e4,(x,z,yaw,len)=>{
      const g=frame(x,z,yaw);
      g(white,0,5.7,0,len+3.4,.5,3.4);g(0xdfe3e2,0,9,0,len+4,.4,4.4);
      for(const s of sides){g(white,0,6.6,s*1.6,len+3,1.1,.14);g(glass,0,7.8,s*1.5,len+2.8,1,.08);}
    });
    follow(path(line),13,(x,z,yaw)=>{
      const g=frame(x,z,yaw);
      for(const s of sides){g(blue,0,on,s*1.4,.7,17.4-on*2,.7);if(detail)g(white,0,7.5,s*1.6,.2,3.2,.2);}
    });
  };
  gangway([[837221,216897],[837276,216887],[837287,216887]],4);
  gangway([[837274,216846],[837287,216887],[837284,216960]],4);
  gangway([[837287,216887],[837383,216906],[837397,216929]],.6);
  gangway([[837284,216960],[837399,217031],[837410,217048]],.6);
  if(detail)for(const q of [[837340,216835],[837378,216850],[837345,216952],[837385,216968],[837400,216681],[837450,216667]]){
    const [x,z]=at(q);
    box(grey,x,5.5,z,.22,10,.22);beam(grey,[x,10.4,z],[x+1.6,11,z],.1);
  }
}

function dancer(k){
  const {box,shape,detail,beam}=k,y=4.4;
  // Round base: white, a band of dark stone, white rim.
  shape(drum,0xcdbf9f,0,.45,0,21,.7,21);
  shape(drum,0xf2ead6,0,1.7,0,12.6,2.4,12.6);
  shape(drum,0x4b4e52,0,3.4,0,12.2,1.2,12.2);
  shape(drum,white,0,4.2,0,12.9,.4,12.9);
  if(detail)for(let i=0;i<26;i++){
    const a=i/26*2*pi;
    if(Math.abs(Math.sin(a/2))<.18)continue;
    const g=k.frame(Math.sin(a)*10.1,Math.cos(a)*10.1,a);
    g(white,0,1.3,0,.24,1.1,.24);g(white,0,1.85,0,2.5,.14,.2);
  }
  // Patterned cloth and long red shawl.
  shape(skirt,0x3a7768,0,y,0,1.15,1,.92);
  const wide=h=>h<1.4?.62+.1*h/1.4:h<2.6?.72+.21*(h-1.4)/1.2:.93+.07*(h-2.6)/.65;
  if(detail)for(let j=0;j<8;j++)for(let i=0;i<16;i++){
    const h=.75+j*.31,a=(i+j%2/2)/16*2*pi,r=wide(h);
    if(Math.abs(Math.sin(a*2+h*.55))>.5)shape(bead,j%3?0xd98f8b:0xe9dcc0,Math.sin(a)*r*1.14,y+h,Math.cos(a)*r*.91,.27,.23,.16,a);
  }
  shape(drum,gold,0,y+.33,0,1.46,.3,1.17);shape(drum,0xb04a3a,0,y+.1,0,1.5,.18,1.2);
  for(const s of sides)shape(ball,skin,s*.34,y+.05,.6,.42,.26,.75);
  shape(torso,0x8a5a2c,0,y+3.7,0,1.05,1,.72);
  shape(ball,gold,0,y+4.95,.5,.34,1.1,.3);
  shape(drum,0x25313a,0,y+3.8,0,2.02,.34,1.52);
  shape(ball,0x25313a,0,y+3.35,.78,1.75,1.15,.5);
  if(detail)for(let i=0;i<9;i++){const a=pi+i/8*pi;shape(bead,gold,Math.cos(a)*.72,y+3.5+Math.sin(a)*.45,1,.16,.16,.16);}
  shape(ball,skin,0,y+5.62,.03,1.75,.72,.95);
  shape(drum,skin,0,y+6.1,0,.42,.62,.42);
  shape(ball,0x231c1a,0,y+6.78,-.13,.94,1.1,.95);
  shape(ball,skin,0,y+6.75,.06,.82,1.08,.86);
  if(detail){
    for(const s of sides){shape(ball,0x2a201c,s*.17,y+6.83,.45,.15,.07,.08);shape(ball,gold,s*.43,y+6.62,.05,.13,.26,.13);}
    shape(ball,red,0,y+6.5,.44,.2,.08,.09);shape(cone,skin,0,y+6.7,.5,.12,.2,.12);
  }
  // Omprok, the gilded crown.
  shape(crown,gold,0,y+7.5,0,1.24,.72,1.2);shape(ball,gold,0,y+7.8,0,1.2,.75,1.15);
  if(detail)for(let i=0;i<12;i++){
    const a=i/12*2*pi;
    shape(bead,i%2?red:0xf5d876,Math.sin(a)*.54,y+7.45,Math.cos(a)*.52,.17,.24,.14);
    shape(cone,0xf0bd42,Math.sin(a)*.6,y+7.98,Math.cos(a)*.57,.24,.4,.2);
  }
  for(const s of sides){
    const strip=[[s*.45,y+5.95,-.32],[s*1,y+5.6,-.3],[s*1.28,y+3.6,-.55],[s*1.55,y+1.7,-.6],[s*1.75,y,-.45],[s*.75,y,-.75],[s*.7,y+3.6,-.8]];
    facet(k,red,strip,[0,0,1]);facet(k,0xa81c27,strip,[0,0,-1]);
    const front=[[s*.3,y+6,.28],[s*.72,y+5.85,.3],[s*.86,y+4.1,.72],[s*.58,y+4,.82]];
    facet(k,red,front,[0,0,1]);
  }
  // One arm holds the fan before the chest, the other rests on the hip.
  const hand=[-.28,y+4.35,1.1];
  beam(skin,[-.9,y+5.65,.02],[-1.72,y+4.75,.35],.21);beam(skin,[-1.72,y+4.75,.35],hand,.18);
  beam(skin,[.9,y+5.65,.02],[1.75,y+4.62,-.1],.21);beam(skin,[1.75,y+4.62,-.1],[.95,y+3.85,.42],.18);
  for(const [u,v,w] of [[-.9,5.65,.02],[.9,5.65,.02],[-1.72,4.75,.35],[1.75,4.62,-.1]])shape(ball,skin,u,y+v,w,.45,.45,.45);
  shape(ball,skin,...hand,.36,.42,.34);
  for(const [u,v,w] of [[-1.2,5.32,.14],[1.2,5.3,-.03]])shape(ball,0x8a6420,u,y+v,w,.52,.2,.5);
  const n=detail?14:6;
  for(let i=0;i<n;i++){
    const q=j=>{const a=.12+j/n*2.75;return [hand[0]+1.35*Math.cos(a),hand[1]+1.35*Math.sin(a),hand[2]+.12];};
    const leaf=[[hand[0],hand[1],hand[2]+.12],q(i),q(i+1)],colour=i%2?0xe8772a:0xc94a20;
    facet(k,colour,leaf,[0,0,1]);facet(k,colour,leaf,[0,0,-1]);
  }
}

// Two wide grass roofs over dark timber, with ridges after the Osing houses.
function airport(k){
  const {box,detail}=k;
  for(const [u,v,w,d,ru,rv,n] of [[-43,0,45,50,-49.5,1.5,2],[30.6,-4.2,70,42.5,33.6,-7.8,3]]){
    box(0x8c8a82,u,.4,v,w,.6,d);
    box(dark,u,2.7,v,w-11,4.4,d-11);
    for(const s of sides){
      for(let i=0,m=Math.round(w/6);i<=m;i++)box(white,u+(i/m-.5)*(w-4),2.7,v+s*(d/2-2),.8,4.6,.8);
      for(let i=1,m=Math.round(d/6);i<m;i++)box(white,u+s*(w/2-2),2.7,v+(i/m-.5)*(d-4),.8,4.6,.8);
    }
    box(0x9b988e,u,5.1,v,w+3,.55,d+3);
    hipped(k,u,v,w+2,d+2,5.4,1.3,grass,{over:0,cut:.22,eave:0x9b988e});
    box(glass,u,7.3,v,w-10,3,d-10);
    for(const s of sides){
      const a=wall(u,v+s*(d/2-5),s<0?pi:0,w-10),b=wall(u+s*(w/2-5),v,s*pi/2,d-10);
      for(const f of [a,b])row(k,f,detail?Math.round(f.len/1.1):6,5.9,detail?.42:2.6,2.8,{color:dark,depth:.4});
    }
    box(0xa5a298,u,9,v,w-3,.8,d-3);
    hipped(k,u,v,w-3.4,d-3.4,9.4,2,grass,{over:0,cut:.36,eave:0xa5a298});
    for(let i=0;i<n;i++){
      const x=ru+(i-(n-1)/2)*8.6;
      pitched(k,x,rv,28,8.8,10.6,7.4,slate,pi/2);
      for(const s of sides)facet(k,wood,[[x-4,10.9,rv+s*13],[x+4,10.9,rv+s*13],[x,17.6,rv+s*13]],[0,0,s]);
      if(detail)for(const s of sides)for(let j=1;j<7;j++)box(dark,x,10.8+j,rv+s*13.1,8*(1-j/7),.16,.2);
    }
  }
  // Pools between the halls, and the small VIP hall inside its own.
  box(0x9b988e,-12.4,5.1,.5,18,.5,26);box(dark,-12.4,2.6,.5,15,4.4,20);
  for(const v of [-19,18])box(0x2d5a61,-12.4,.75,v,15,.2,10);
  box(0x47564b,-82,.5,3,33,.5,38);box(0x2d5a61,-82,.8,3,30,.2,35);
  box(white,-82,2.8,3,12,3.6,14);box(slate,-82,5,3,18,.7,21);box(0x8c8a82,-82,1,19,4,.4,12);
  for(const s of sides)for(const t of sides)box(white,-82+s*8,2.8,3+t*9.5,.6,4,.6);
  // Long black name wall on the lawn.
  facet(k,0x2a2b2c,[[-57,.4,45],[-24,.4,45],[-23,3.4,45],[-57,2.3,45]],[0,0,1]);
  facet(k,0x2a2b2c,[[-57,.4,44.2],[-24,.4,44.2],[-23,3.4,44.2],[-57,2.3,44.2]],[0,0,-1]);
  facet(k,0x2a2b2c,[[-57,2.3,45],[-23,3.4,45],[-23,3.4,44.2],[-57,2.3,44.2]]);
  sign(k,wall(-40,45,0,32),'BANDAR UDARA BANYUWANGI',1.6,1.35,'#ffffff',.1);
}

function palm(k,x,y,z,h){
  k.beam(0x8a7355,[x,y,z],[x+h*.08,y+h,z],.2);
  for(let i=0;i<7;i++){
    const a=i*2*pi/7+x,c=Math.cos(a),s=Math.sin(a),q=(r,v,o)=>[x+h*.08+c*r-s*o,y+h+v,z+s*r+c*o];
    const leaf=[q(0,0,0),q(1.8,.5,.55),q(3.6,-1,0),q(1.8,.5,-.55)];
    for(const o of [1,-1])facet(k,i%2?0x4f8a3b:0x3f7433,leaf,[0,o,0]);
  }
}
function yacht(k,x,y,z,len,yaw,sail){
  const {shape,beam,frame,detail}=k,g=frame(x,z,yaw),w=len*.27;
  shape(hull,white,x,y+1.5,z,len,1.5,w,yaw);shape(hull,0x244a75,x,y+.45,z,len*.985,.35,w*1.02,yaw);
  g(white,-len*.08,y+2.1,0,len*.46,1.3,w*.66);g(0x243844,-len*.05,y+2.2,0,len*.46,.55,w*.69);
  if(sail){
    beam(grey,[x,y+1,z],[x,y+len*1.25,z],.12);
    if(detail)for(const s of [-.47,.47])beam(grey,[x,y+len*1.25,z],[x+Math.cos(yaw)*len*s,y+1.6,z-Math.sin(yaw)*len*s],.04);
  }else{g(white,-len*.14,y+3.3,0,len*.3,1.1,w*.55);g(white,-len*.14,y+4.3,0,len*.34,.18,w*.62);}
}
function marina(k,p){
  const {box,shape,detail,beam}=k,sea=.6,at=(x,z)=>[x-p.x,z-p.z];
  // Yacht club: a big red hipped roof over an open timber terrace.
  box(0xc9b48c,-6,.5,0,26,.7,24.6);box(wood,-6,2.4,-1,16,3.6,15);
  box(glass,-6,2.6,6.6,14,2.6,.3);
  for(const s of sides)for(let i=0;i<5;i++){box(0x4c3524,-6+s*12,2.7,(i-2)*5.3,.4,4.4,.4);box(0x4c3524,-6+(i-2)*6,2.7,s*11,.4,4.4,.4);}
  hipped(k,-6,0,25,23,4.8,6.4,tile,{cut:.86});
  box(white,-5,2.4,-15.7,20.6,4,5.4);box(white,12.6,4.2,-1.3,12,.35,5);
  for(const u of [8,18])for(const s of sides)box(white,u,2.2,-1.3+s*2,.3,4,.3);
  sign(k,wall(-6,12.6,0,24),'BANYUWANGI INTERNATIONAL YACHT CLUB',5.1,.8,'#ffffff',.4);
  // Pontoon with yachts, from the aerial picture.
  for(const [a,b] of [[[835373,224142],[835373,224160]],[[835332,224156],[835398,224163]],[[835396,224161],[835396,224192]],[[835345,224125],[835355,224125]]]){
    const [x,z]=at(...a),[u,v]=at(...b);
    k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x))(0x8a5a45,0,sea+.35,0,Math.hypot(u-x,v-z),.5,2.6);
  }
  for(const [x,z,len,yaw,sail] of [[835329,224170,18,1.5,0],[835337,224173,17,1.45,1],[835349,224172,14,1.75,0],
    [835355,224173,15,1.7,1],[835366,224174,13,1.4,1],[835374,224172,14,1.6,0],[835390,224174,11,1.5,0],[835389,224189,12,0,0],
    [835327,224125,26,1.5,0],[835337,224130,16,1.5,1],[835338,224154,9,0,0]])yacht(k,...[at(x,z)].flatMap(([u,v])=>[u,sea,v]),len,yaw,sail);
  // White membrane stage in the fork of the road.
  const [tx,tz]=at(835454,224194);
  for(const s of sides)for(const t of sides){
    facet(k,white,[[tx+s*8,3.2,tz+t*9],[tx,8.5,tz],[tx-s*8,3.2,tz+t*9]],[0,1,0]);
    facet(k,white,[[tx+s*8,3.2,tz-9],[tx+s*8,3.2,tz+9],[tx,8.5,tz]],[0,1,0]);
    box(grey,tx+s*7.8,1.7,tz+t*8.8,.3,3.2,.3);
  }
  for(const [x,z,h] of [[10,6,8],[14,-9,9],[-16.6,15,8],[3,15,9]])palm(k,x,.4,z,h);
  // Red parasols and loungers on the black sand by the strait.
  box(0x4a4844,835671-p.x,.45,224016-p.z,24,.35,168);
  for(let i=0;i<14;i++){
    const [x,z]=at(835667+(i%2)*6,223945+i*11);
    box(white,x,1.9,z,.14,2.9,.14);shape(cone,0xe0363c,x,3.5,z,4,.9,4);
    if(detail)for(const s of sides){box(dark,x-.4,.95,z+s*.9,2,.2,.75);box(dark,x-1.6,1.3,z+s*.9,.8,.6,.75);}
  }
}

function square(k,p){
  const {box,shape,detail,tree,beam}=k,at=(x,z)=>local(p,x,z);
  facet(k,0x86a053,p.path.map(v=>[v.x,.5,v.y]));
  const area=(x,z,w,d,color,y=.8)=>{const [u,v]=at(x,z);box(color,u,y-.15,v,w,.3,d);return [u,v];};
  // Red and cream zigzag paving along the road and around the column.
  const pave=(x0,x1,z0,z1)=>{
    if(!detail){box(0xd9a98d,(x0+x1)/2,.75,(z0+z1)/2,x1-x0,.3,z1-z0);return;}
    box(0xeadbb8,(x0+x1)/2,.65,(z0+z1)/2,x1-x0,.3,z1-z0);
    const n=Math.round((z1-z0)/2.4),d=(z1-z0)/n;
    for(let j=0;j<n;j++)for(let x=x0+1.2;x<x1-3;x+=3.6){
      const a=j%2?0:1.2,b=1.2-a,z=z0+j*d;
      facet(k,0xb4685c,[[x+a,.96,z],[x+a+1.8,.96,z],[x+b+1.8,.96,z+d],[x+b,.96,z+d]]);
    }
  };
  pave(-62,64,69,77.4);
  const [cx,cz]=at(793539,168580);
  pave(cx-15,cx+15,cz-10,69);
  // Column with the golden Garuda and the arms of the regency.
  box(grey,cx,1.3,cz,4.6,1.2,4.6);box(0x6d6f72,cx,2.4,cz,3.4,1.2,3.4);
  box(0xc9c8c2,cx,7.2,cz,1.7,8.6,1.7);
  for(const s of sides)for(const t of sides)box(0xdddbd4,cx+s*.8,7.2,cz+t*.8,.45,8.6,.45);
  box(0x55575a,cx,11.7,cz,2.6,.5,2.6);box(0x3c3d40,cx,12.1,cz,3.4,.4,3.4);
  shape(drum,white,cx,4.6,cz+1.15,1.5,2,.2);shape(ball,red,cx,4.7,cz+1.3,1.1,1.5,.16);
  shape(ball,gold,cx,13.6,cz,1.2,2.6,1.1);shape(ball,gold,cx,15.1,cz+.15,.72,.85,.8);
  shape(cone,0xf0bd42,cx,15.7,cz+.1,.3,.6,.5);beam(gold,[cx,15.05,cz+.4],[cx,14.9,cz+.95],.12);
  for(const s of sides){
    beam(gold,[cx+s*.3,12.3,cz+.1],[cx+s*.3,13,cz],.17);
    for(let i=0;i<6;i++)beam(i%2?0xf0bd42:gold,[cx+s*(.4+i*.08),14.2-i*.18,cz-.1],[cx+s*(1.3+i*.34),17-i*.52,cz-.35],.2);
  }
  // Letters on their low wall, read from the road.
  const v=cz+8.5;
  box(0x77736b,cx,1.4,v-.2,23,1.5,1.2);
  sign(k,wall(cx,v,0,22),'SITUBONDO',3.35,2.5,'#cf2430',.1);
  sign(k,wall(cx,v,0,22),'KOTA SANTRI',1.45,1.05,'#ffffff',.55);
  if(detail)for(let i=-4;i<=4;i++)if(i%3)shape(ball,0x4f8a3b,cx+i*2.4,1.1,v+1.5,1.9,1.2,1.3);
  // Sports field, sand court, terrace and stage.
  const [fx,fz]=area(793562,168672,108,62,0x9f9a5c);
  for(const s of sides){
    box(white,fx+s*50,2.2,fz+3.6,.18,2.6,.18);box(white,fx+s*50,2.2,fz-3.6,.18,2.6,.18);box(white,fx+s*50,3.5,fz,.18,.18,7.4);
  }
  area(793516,168625,38,34,0xd8b795);
  const [bx,bz]=area(793617,168676,13,30,0xe9e5da,1.1);
  for(let i=1;i<4;i++)box(0xdcd7ca,bx-i*1.6,1.1+i*.35,bz,13-i*3.2,.7,30);
  const [sx,sz]=area(793570,168711,30,9,white,1.6);
  box(white,sx,3.4,sz-3.6,13,4,.6);hipped(k,sx,sz-1,13,8,5.4,2,tile);
  for(const s of sides)box(white,sx+s*6,3.5,sz+2.2,.45,3.8,.45);
  // Rows of old trees around the fields.
  for(let i=0;i<13;i++)for(const s of sides)if(detail||i%2){
    tree(s*69,-52+i*8.8,10+i%3*1.6);
    if(Math.abs(i-6)<6&&(s<0||Math.abs(-60+i*10-sx)>18))tree(-60+i*10,s<0?-70:39+i%3*3,9+i%4);
  }
  for(let i=0;i<9;i++)if(Math.abs(-60+i*15-cx)>19)tree(-60+i*15,60+i%2*4,10+i%3);
  for(let i=0;i<8;i++)tree(-52+i*7,16+i%2*4,9+i%3);
}

// One bronze fighter of the monument; `arms` are [elbow, hand] on both sides.
function fighter(k,x,y,z,yaw,{arms,kneel=0,hat,bow,gun}){
  const {beam,shape}=k,ink=0x26282a,c=Math.cos(yaw),s=Math.sin(yaw),h=kneel?.62:1;
  const at=([u,b,v])=>[x+u*c+v*s,y+b,z-u*s+v*c];
  for(const t of sides){
    beam(ink,at([t*.16,.95*h,0]),at([t*.24,.5*h,kneel&&t>0?.45:.08]),.13);beam(ink,at([t*.24,.5*h,kneel&&t>0?.45:.08]),at([t*.27,0,kneel&&t>0?.4:-.05]),.1);
    const [e,w]=arms[t<0?0:1];beam(ink,at([t*.27,1.5-1+h,0]),at(e.map((v,i)=>i===1?v-1+h:v)),.08);beam(ink,at(e.map((v,i)=>i===1?v-1+h:v)),at(w.map((v,i)=>i===1?v-1+h:v)),.07);
  }
  beam(0x303336,at([0,.85*h,0]),at([0,h+.55,.04]),.25);
  const [a,b,d]=at([0,h+.78,.06]);shape(bead,0x303336,a,b,d,.3,.36,.32);
  if(hat)shape(cone,ink,a,b+.2,d,hat,.26,hat);
  if(bow)for(let i=0;i<6;i++){const q=t=>at([-.75+.32*Math.cos(t),h+.4+Math.sin(t)*.85,.5]);beam(ink,q(-1.3+i*.43),q(-.87+i*.43),.035);}
  if(gun)beam(ink,at(gun[0]),at(gun[1]),.05);
}
// Monumen Gerbong Maut: a black goods van above a group of fighters, on a small
// island in the road north of the regent's office. The front faces the square.
function deathWagon(k,p){
  const {box,beam,detail,tree}=k,lite=new Map([[drum,crown],[ball,bead]]),shape=(g,...a)=>k.shape(detail?g:lite.get(g),...a),black=0x2a2d30,coal=0x3b3e40,marble=0xddd0b0,ash=0xb9b4aa,X=2.4;
  mass(k,p.path,0,.3,{style:'plain',wall:0xe9ecee,roof:0xb9a084,parapet:0});
  p.path.forEach((a,i)=>{
    const b=p.path[(i+1)%p.path.length],len=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.round(len/(detail?1.6:4))),yaw=Math.atan2(a.y-b.y,b.x-a.x);
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,x=a.x+(b.x-a.x)*t,z=a.y+(b.y-a.y)*t;
      k.frame(x*.985,z*.97,yaw)(j%2?white:0x2a62b4,0,.28,0,len/n,.5,.36);
      // Sharpened bamboo along a black rail.
      if(detail)for(let m=0;m<4;m++){const e=(j+(m+.5)/4)/n,u=(a.x+(b.x-a.x)*e)*.92,v=(a.y+(b.y-a.y)*e)*.87,h=1.1+.35*Math.sin(e*len*1.1);beam(0xd58a34,[u,.3,v],[u,.3+h,v],.07);}
      k.frame(x*.92,z*.87,yaw)(0x202224,0,.6,0,len/n*.93,detail?.12:.8,.08);
    }
  });
  // Plinth: marble front, maroon band, grey flanks that lean outwards.
  box(marble,X,1.45,1,8.2,2.3,7);box(0x7c3a30,X,2.95,.7,7.6,.75,6.6);
  for(const s of sides){
    const q=(u,y,v)=>[X+s*u,y,v],a=[q(3.9,.3,4.2),q(7,.3,4.2),q(5.9,3.4,3.4),q(3.7,3.4,3.4)],b=a.map(([x,y,v])=>[x,y,1-(v-1)]);
    facet(k,ash,a,[0,0,1]);facet(k,ash,b,[0,0,-1]);facet(k,0xa7a299,[a[1],b[1],b[2],a[2]],[s,.3,0]);facet(k,0xc6c1b6,[a[3],a[2],b[2],b[3]]);facet(k,0xa7a299,[a[0],b[0],b[3],a[3]],[-s,0,0]);
  }
  shape(ball,black,X-2.2,1.5,4.5,2.1,2.1,.25);box(0x9aa0a4,X-2.2,1.5,4.7,1.4,.8,.12);
  box(white,X+1.5,1.75,4.6,4.1,.65,.14);box(white,X+2.5,2.25,4.6,2.1,.42,.14);
  sign(k,wall(X,4.68,0,8),'GERBONG MAUT',1.74,.45,'#17191a',.05,1.5);sign(k,wall(X,4.68,0,8),'MONUMEN',2.24,.34,'#17191a',.05,2.5);
  // Rock, van with its ribbed barrel roof, and the fighters in front.
  for(const [x,z,w,h,d] of [[0,1.8,7,1,4],[-2,2.6,3,1.1,2.4],[1.8,2.4,3.4,1.2,2.6]])shape(ball,0x35332f,X+x,3.4,z,w,h,d);
  box(black,X,5.35,-.8,6,2.3,2.5);box(coal,X,4.15,-.8,6.3,.22,2.2);
  for(let i=0;i<8;i++){
    const f=j=>[Math.cos(j*pi/8)*1.45,6.45+Math.sin(j*pi/8)*.75],[a,b]=f(i),[c,d]=f(i+1);
    facet(k,i%2?0x45484a:0x35383a,[[X-3.15,b,a-.8],[X+3.15,b,a-.8],[X+3.15,d,c-.8],[X-3.15,d,c-.8]],[0,1,a+c]);
  }
  for(const s of sides){
    const e=[...Array(9)].map((_,j)=>[X+s*3.12,6.45+Math.sin(j*pi/8)*.75,Math.cos(j*pi/8)*1.45-.8]);facet(k,black,e,[s,0,0]);
    if(detail)for(const v of [-1.5,-.1]){beam(coal,[X+s*3,4.15,v],[X+s*3.55,4.15,v],.09);shape(ball,black,X+s*3.55,4.15,v,.12,.36,.36);}
    for(const v of [-1.6,0])beam(black,[X+s*1.9,3.75,v-.08],[X+s*1.9,3.75,v+.08],.42);
  }
  if(detail){
    for(let i=0;i<22;i++)box(0x2d3032,X-3+i*.286,6.86,.33,.09,.1,.5);
    for(const u of [-3,-.85,.85,3])box(coal,X+u,5.35,.5,.14,2.3,.1);box(coal,X,6.45,.5,6.1,.12,.12);
    beam(0x55595b,[X+.2,7.1,-.8],[X+.2,8.7,-.8],.03);
    const hold=[[-.5,1.15,.2],[-.1,1.1,.5]],aim=[[.5,1.3,.2],[.8,1.2,.5]],up=[[.5,1.85,.1],[.6,2.4,.2]],wide=[[-.6,1.45,.1],[-.95,1.45,.3]];
    [[-2.7,2.7,-.3,{kneel:1,arms:[wide,aim]}],[-2,2.1,.1,{arms:[hold,aim],hat:.6}],[-1.2,2.9,-.1,{arms:[hold,aim],gun:[[-.7,.7,.5],[.8,1.7,.5]]}],[-.1,3.2,0,{kneel:1,arms:[wide,aim],bow:1}],
      [.5,2,.2,{arms:[wide,up],hat:.7,gun:[[.6,2.2,.2],[.9,3,.2]]}],[-.4,1.8,0,{arms:[[[-.5,1.8,0],[-.6,2.3,.1]],aim],gun:[[-.6,1.2,.1],[-.6,3.1,.1]]}],[1.3,2.9,.3,{arms:[wide,up],hat:.45}],[2.3,2.8,.4,{arms:[hold,aim],gun:[[-.5,.9,.5],[1.4,1.3,.5]]}]]
      .forEach(([x,z,yaw,o])=>fighter(k,X+x,3.8,z,yaw,o));
  }else for(let i=0;i<6;i++)box(black,X-2.6+i,4.7,2.6,.55,1.8,.5);
  // Gate, palm in its round bed and shrubs.
  for(const s of sides){box(0x202224,X+s*2.2,1,9.6,.16,1.4,.16);box(0x202224,X+s*1.1,1.65,9.6,2.2,.12,.12);}
  shape(drum,0xa9a496,13,.7,.3,6,.8,6);shape(drum,0x6f8f47,13,.85,.3,5.4,.8,5.4);
  beam(0x8f8068,[13,1,.3],[13,5.6,.3],.2);
  for(let i=0;i<8;i+=detail?1:2){const a=i*pi/4,q=(r,y)=>[13+Math.sin(a)*r,y,.3+Math.cos(a)*r];beam(0x5d8a3c,q(0,5.6),q(1.4,6.4),.16);beam(0x4f7d38,q(1.4,6.4),q(2.8,5.3),.1);}
  shape(drum,0xcdbfa6,-10.8,.36,0,9,.24,9);
  for(const [x,z] of [[-19,-2],[-17,4],[19,-3]])tree(x,z,3.4);
}

// Stasiun Ketapang: a long white hall, its canopy with a salmon edge bends out
// over the entrance. The big roof behind spans the track.
function railwayEnd(k,p){
  const {box,shape,detail}=k,salmon=0xd08263,clay=0x9c4433,lawnGreen=0x6da556,cream=0xf1efe6,pane=0x2b3a42;
  const ring=[[-48.4,5.9],[-14.4,5.9],[-10,10.3],[5.4,10],[11.1,5],[48.4,5],[48.4,-10.3],[-48.4,-10.3]];
  box(0xc9c2b2,0,.3,-3,96,.6,14);box(0xc9c2b2,-2,.3,6.4,20,.6,6);
  for(let i=0;i<3;i++)box(lawnGreen,-1.8,.12+i*.18,10.4-i*.5,16+i,.24,.6);
  box(lawnGreen,-31,.3,5.2,33,.5,.8);box(lawnGreen,30,.3,4.4,36,.5,.8);
  // Ground floor: glass, brick panels and white bays.
  box(cream,0,2.6,-4.3,95,4.2,11);
  for(let i=0;i<19;i++){
    const u=(i-9)*5,mid=Math.abs(i-8.6)<2.2,brickBay=i===5||i===6||i===12||i===13;
    box(brickBay?clay:pane,u,mid?2.5:brickBay?2.5:2.9,1.25,4,mid||brickBay?3.8:2.2,.24);
    if(detail&&!brickBay)for(const s of [-1,0,1])box(white,u+s*1.4,mid?2.5:2.9,1.42,.12,mid?3.8:2.2,.12);
    if(detail)box(brickBay?clay:pane,u,2.9,-9.9,4,2.4,.24);
  }
  mass(k,vec(ring),4.7,5.8,{style:'plain',wall:salmon,roof:0xb7b3a8,parapet:0});
  const posts=[[-9.4,9.2],[-2.2,9.2],[5,9],[-13.6,5.2],[10.2,4.4]];for(let i=0;i<4;i++)posts.push([-45+i*9.4,5],[18+i*9.4,4.2]);
  for(const [u,v] of posts){box(salmon,u,2.6,v,.9,4.2,.9);if(detail)box(0xb5694d,u,2.6,v,.3,4.2,1);}
  // Upper floor behind tall fins, with a higher block over the entrance.
  box(white,-3,8.2,-3.4,62,4.8,9);box(pane,-3,7.4,1.2,60,2.2,.2);
  for(let i=0,n=detail?40:16;i<=n;i++)box(white,-33.5+i*61/n,7.4,1.6,.35,2.9,1);
  box(white,-3,9.8,1.6,62,1.8,1.1);box(white,-3,6.05,1.6,62,.5,1.1);
  box(white,2,8.6,-2.6,25,6,10.6);box(pane,2,7.4,2.75,23.6,2,.2);
  for(let i=0;i<=9;i++)box(white,-10+i*2.67,7.3,3,.35,2.9,.8);
  box(white,2,10.2,3,25,2.8,.9);
  box(0xc8372e,1,10.2,3.55,12.6,1.5,.24);box(0x4a5fa0,1,10.2,3.72,8.6,1.05,.12);
  sign(k,wall(1,3.8,0,16),'STASIUN KETAPANG',10.2,.72,'#ffffff',.06);
  pitched(k,33,-3.4,28,10,5.8,1.6,0x7f8485);pitched(k,-41,-3.4,13,10,5.8,1.6,0x7f8485);
  // Platform beside the track and the roof across it; the rails keep their height free.
  box(0xb3ada0,0,.45,-14.3,97,.9,7.6);box(yellow,0,.95,-17.8,97,.1,.4);
  const a=p.parts.atapKetapang,b=p.parts.peronKetapang,roof=(q,y,c,posts)=>{
    const us=q.map(v=>v.x),vs=q.map(v=>v.y),u0=Math.min(...us)+.3,u1=Math.max(...us)-.3,v0=Math.min(...vs)+.4,v1=Math.max(...vs)-.4,len=u1-u0,w=v1-v0,m=(u0+u1)/2,n=(v0+v1)/2;
    const s=(t,d)=>[[u0,y+d,v0],[u1,y+d,v0],[u1,y+1.3+d,v1],[u0,y+1.3+d,v1]].map(e=>[e[0],e[1],e[2]]);
    facet(k,c,s(0,.2));facet(k,0xd9dad6,s(0,0),[0,-1,0]);
    for(const [v,h] of [[v0,y],[v1,y+1.3]])box(0x4a5560,m,h+.1,v,len,.5,.2);
    for(let i=0,c2=detail?posts:4;i<=c2;i++){
      const u=u0+1+i*(len-2)/c2;
      for(const [v,h] of [[v0+.4,y],[v1-.4,y+1.2]])box(0x7a8a94,u,h/2,v,.34,h,.34);
      if(detail)k.beam(0x7a8a94,[u,y-.15,v0],[u,y+1.1,v1],.13);
    }
    return [m,len];
  };
  roof(a,7.6,0x4d5b6b,10);
  const [m,len]=roof(b,7.2,0x59666f,9);
  box(0xb3ada0,m,.45,-15.9,len+3,.9,4.4);
  for(let i=0;i<(detail?14:0);i++)box(0x3f6fa8,(i-6.5)*6.4,1.3,-13,2.4,.5,.6);
  // Flag and name board on the forecourt.
  box(white,-18,.4,9,1.6,.8,1.6);box(0xc9ced0,-18,5,9,.14,9,.14);box(red,-17.1,9,9,1.7,.55,.06);box(white,-17.1,8.45,9,1.7,.55,.06);
  for(const s of sides)box(0x3a7db5,17+s*3.2,1.4,8.6,.22,2.8,.22);
  box(0x2f6f9f,17,3.4,8.6,7.6,2,.24);sign(k,wall(17,8.6,0,8),'KETAPANG',3.2,1,'#ffffff',.2);
}

export const rows=[
  {group,id:'pelabuhanKetapang',name:'Pelabuhan Ketapang',alias:['ASDP Ketapang','Pelabuhan Ferry Ketapang Gilimanuk'],kind:'transit',h:14,pad:250,extra:12,minY:-9,
    keep:(u,v)=>v>46,draw:port,view:{zoom:300,bearing:140,pitch:27,scaled:false}},
  {group,id:'gandrung',name:'Patung Gandrung',alias:['Watu Dodol','Patung Penari Gandrung'],kind:'landmark',h:13,draw:dancer,view:{zoom:24,bearing:235,pitch:12,scaled:false}},
  {group,id:'blimbingsari',name:'Bandara Banyuwangi',alias:['Bandara Blimbingsari','BWX'],kind:'transit',h:18.4,pad:46,
    keep:(u,v)=>Math.abs(u+82)<19&&Math.abs(v-3)<22||Math.hypot(u,v)<2,draw:airport,view:{zoom:150,bearing:-22,pitch:21,scaled:false}},
  {group,id:'pantaiBoom',name:'Pantai Boom · Marina Boom',alias:['Pantai Boom Banyuwangi','Banyuwangi International Yacht Club'],kind:'park',h:22,pad:320,keep:(u,v)=>Math.abs(u+5)<11&&Math.abs(v+15.7)<4,
    draw:marina,view:{zoom:135,bearing:-28,pitch:26,scaled:false}},
  {group,id:'alunSitubondo',name:'Alun-Alun Situbondo',alias:['Alun-alun Situbondo Kota Santri'],kind:'park',h:17.4,draw:square,view:{zoom:120,bearing:190,pitch:24,scaled:false}},
  {group,id:'gerbongMaut',name:'Monumen Gerbong Maut',alias:['Gerbong Maut Bondowoso','Tugu Gerbong Maut'],kind:'landmark',h:9,draw:deathWagon,view:{zoom:27,bearing:150,pitch:13,scaled:false}},
  {group,id:'ketapangKA',name:'Stasiun Ketapang',alias:['Stasiun Banyuwangi Baru','Stasiun Ketapang Banyuwangi'],kind:'transit',h:12,parts:['atapKetapang','peronKetapang'],pad:8,draw:railwayEnd,view:{zoom:92,bearing:72,pitch:18,scaled:false}}
];
export const stationSites={'ka:KTG':'ketapangKA'};
