import * as THREE from 'three';
import { rhythm } from './jakarta-sites.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,white=0xf5f1e7,cream=0xf0e8d4,steel=0x46545c,dark=0x34393d,glass=0x3a6579,gold=0xffcb7d,brass=0xd9a62e,tile=0xa34a36,stone=0xb9b1a2,lawn=0x739252,bronze=0x7a5a35;
const tng='Tangerang',bsd='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';
// Upright prism with n sides, one unit wide at the foot.
const prism=(n,top=1,turn=0)=>new THREE.CylinderGeometry(.5*top,.5,1,n).rotateY(turn);
const drum=prism(28),octagon=prism(8,.8,pi/8),five=prism(5,1),dome=new THREE.SphereGeometry(.5,24,10,0,2*pi,0,pi/2),globe=new THREE.SphereGeometry(.5,14,9),bush=new THREE.IcosahedronGeometry(.5,1);
// Square on plan, so scale is the true width: straight sides taper to `top`.
const taper=top=>new THREE.CylinderGeometry(Math.SQRT1_2*top,Math.SQRT1_2,1,4).rotateY(pi/4);
const pylon=taper(.52),plinth=taper(.72),cone=new THREE.ConeGeometry(.5,1,8);

function plate(points,depth,holes=[]){
  const shape=new THREE.Shape(points.map(p=>new THREE.Vector2(...p)));
  for(const [x,y,r] of holes){const hole=new THREE.Path();hole.absarc(x,y,r,0,2*pi,true);shape.holes.push(hole);}
  return new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:8}).translate(0,0,-depth/2);
}
const curve=(points,n)=>new THREE.SplineCurve(points.map(p=>new THREE.Vector2(...p))).getPoints(n).map(p=>[p.x,p.y]);
// The Sundanese kujang: hooked tip, notched back and holes along the belly.
const kujang=plate([
  ...curve([[.05,0],[.07,.1],[.14,.26],[.21,.43],[.21,.58],[.15,.72],[.03,.86],[-.14,1]],24),
  ...curve([[-.14,1],[-.1,.87],[-.045,.77],[.02,.68]],8),
  [-.02,.64],[.045,.6],[.005,.545],[.05,.5],[0,.45],
  ...curve([[.02,.4],[-.02,.29],[-.09,.19],[-.08,.12],[-.05,.07],[-.05,0]],12)
],.05,[[.145,.36,.019],[.16,.46,.019],[.15,.56,.019]]);
const golok=plate([[-.05,0],[.055,0],...curve([[.055,.02],[.07,.35],[.12,.7],[.1,.88],[-.06,1]],16),...curve([[-.06,1],[-.04,.7],[-.055,.35],[-.05,0]],12)],.022);
const gong=new THREE.TorusGeometry(.33,.17,10,28).scale(1,1,.55);
const triangle=plate([[-.5,1],[.5,1],[0,0]],1);

function outerWalls(k,p,edges,h,paint,roof){
  for(const path of p.paths)edges(path,(a,b,len,x,z,yaw)=>k.frame(x,z,yaw)(paint,0,h/2,-.2,len,h,.4));
  const [ring,...holes]=p.paths.map(path=>path.map(v=>new THREE.Vector2(v.x,-v.y)));
  const shape=new THREE.Shape(ring);
  shape.holes=holes.map(v=>new THREE.Path(v));
  const lid=new THREE.ExtrudeGeometry(shape,{depth:.4,bevelEnabled:false}).rotateX(-pi/2);
  k.shape(lid,roof,0,h-.4,0,1,1,1);
  lid.dispose();
}
const onPlan=p=>({mask:(u,v)=>p.mask(u,v)||Math.hypot(u,v)<.5});
// Sash window with shutters, on a face.
function sash(k,face,u,y,w,h,shutter,frame=white){
  face(frame,u,y,.12,w+.5,h+.5,.2);
  face(0x4c6b76,u,y,.24,w,h,.16);
  if(!k.detail)return;
  face(frame,u,y,.36,.12,h,.12);
  face(frame,u,y+h*.2,.36,w,.12,.12);
  if(shutter)for(const s of [-1,1])face(shutter,u+s*(w*.75+.2),y,.3,w*.44,h,.16);
}
function steps(k,geometry,rows){
  for(const [color,size,bottom,top] of rows)k.shape(geometry,color,0,(bottom+top)/2,0,size,top-bottom,size);
}
function flowers(k,r,n,paint=0xd8573f){
  if(k.detail)for(let i=0;i<n;i++){
    const a=2*pi*i/n;
    k.shape(bush,i%3?0x5b8a3f:paint,r*Math.cos(a),k.bed??.9,r*Math.sin(a),1.1,.9,1.1);
  }
}

// Museums on their mapped outlines
function museums(site,outline,edges){
  const m=outline('iknMultatuli');
  site(tng,'iknMultatuli','Museum Multatuli · Rangkasbitung','culture',m.x,m.z,m.angle,28,16,14,k=>{
    const {box,frame,detail}=k,roof=0x6b5348,shutter=0x3f6b57;
    outerWalls(k,m,edges,5,white,roof);
    rhythm(edges,m.paths[0],k,3.4,(face,n,len)=>{
      face(0x8d9a92,0,.5,.05,len+.1,1,.3);
      if(len>4.4)for(let i=0;i<n;i++)sash(k,face,((i+.5)/n-.5)*len,2.8,1.1,2.4,shutter);
    });
    // One broad hipped roof over each of the three wings.
    for(const [x,z,w,d,r] of [[-12,-1,14.5,17,5],[2.4,0,16.5,23,6.4],[13,.2,12.4,12.4,4.2]]){
      k.shape(hip,roof,x,5+r/2,z,w,r,d);
      box(white,x,4.95,z,w-.4,.3,d-.4);
    }
    // Veranda towards the town square.
    box(0xc8bfae,-20.2,.3,-.8,4.2,.6,13);
    k.shape(gable,roof,-19.9,5,-.8,5.4,2.2,14);
    const f=frame(-22,-.8,-pi/2);
    for(let i=0;i<6;i++)f(white,(i-2.5)*2.4,2.8,0,.5,4.6,.5);
    f(white,0,5,.05,14,.7,.6);
    frame(-18.2,-.8,-pi/2)(0x6d4a33,0,2.4,.2,2.4,3.8,.3);
    k.text('MUSEUM MULTATULI',-22.45,5.05,-.8,9,-pi/2,'#4b3a30');
    // Multatuli reading, with Saidjah and Adinda in the front garden.
    box(0xa59d8f,-23.6,.3,11,6.6,.6,4.6);
    box(bronze,-24.4,1.3,11.4,1.2,1.4,1.2);
    k.shape(globe,bronze,-24.6,2.6,11.4,1.1,2,1.1);k.shape(globe,bronze,-24.6,3.8,11.4,.7,.8,.7);
    if(detail)for(const [x,z,h] of [[-22.2,10.2,2.2],[-21.6,12.2,2]]){
      k.shape(cone,bronze,x,.6+h*.45,z,1,h*.9,1);k.shape(globe,bronze,x,.6+h,z,.5,.6,.5);
    }
    k.tree(-23,-12,9);
  },{...onPlan(m),zoom:74,bearing:-35,pitch:36});

  const row=outline('iknPeranakan');
  site(bsd,'iknPeranakan','Museum Pustaka Peranakan Tionghoa · BSD','culture',row.x,row.z,row.angle,44,14,13,k=>{
    const {box,frame,detail}=k,n=16,w=row.w/n,z=-row.d/2;
    box(cream,0,3.7,0,row.w,7.4,row.d);
    k.shape(gable,tile,0,7.4,.6,row.w+.6,3.2,row.d-.8);
    for(let i=0;i<=n;i++)box(0xe2d8c4,(i-n/2)*w,4.2,0,.35,8.4,row.d+.4);
    box(stone,0,.15,z-2,row.w,.3,4);
    for(let i=0;i<n;i++){
      const u=(i-n/2+.5)*w,museum=i===12,f=frame(u,z,pi);
      const paint=museum?0xf6efdf:[0xe9dcc2,0xdde1d8,0xeed9bd,0xe4e0da][i*5%4];
      f(paint,0,5.9,.1,w-.3,3,.3);
      f(paint,0,8,.1,w-.3,1.4,.5);
      f(0x4c6b76,0,5.7,.28,w*.62,1.7,.16);
      if(detail)for(const s of [-.31,0,.31])f(white,s*w,5.7,.4,.14,1.7,.14);
      f(museum?tile:0x8f8a80,0,4,1.5,w-.2,.25,3);
      if(!museum){
        f(i%3?0xa9aeb0:0x6f8791,0,1.7,.1,w*.86,3.2,.2);
        if(detail)for(let j=1;j<6;j++)f(0x868d90,0,j*.55,.24,w*.86,.08,.08);
        continue;
      }
      // Carved double door papered with old signs, below a red name board.
      f(0x6a2f22,0,1.75,.15,2.7,3.3,.3);
      f(brass,0,1.75,.33,.1,3.3,.1);
      if(detail)for(let j=0;j<8;j++)f([0xd8b04a,0xc4452f,0x3f7a74,0xe8dcc0][j%4],(j%2-.5)*1.5+(j%3-1)*.12,.8+(j>>1)*.72,.34,.62,.6,.08);
      for(const s of [-1,1]){f(0xb3261e,s*1.95,1.9,.2,.6,3,.2);f(brass,s*(w/2-.3),2,2.8,.3,4,.3);}
      f(0xa81f1a,0,4.85,2.9,w-.1,1.5,.35);
      f(brass,0,5.65,2.92,w,.14,.42);f(brass,0,4.05,2.92,w,.14,.42);
      k.text('PUSTAKA PERANAKAN',u,4.85,z-3.12,w-.3,pi,'#a81f1a');
      k.text('MUSEUM',u,7.95,z-.42,3.6,pi,'#a81f1a');
    }
  },{...onPlan(row),zoom:74,bearing:125,pitch:19});

  const soil=outline('iknTanah');
  site(bog,'iknTanah','Museum Tanah dan Pertanian · Bogor','culture',soil.x,soil.z,soil.angle,26,16,21,k=>{
    const {box,frame,detail}=k,green=0x47695a,z=-soil.d/2;
    outerWalls(k,soil,edges,9,white,tile);
    rhythm(edges,soil.paths[0],k,3.6,(face,n,len,lit,x,v)=>{
      face(0x9a9488,0,.6,.06,len+.1,1.2,.4);
      face(0xd9cfb8,0,4.9,.1,len+.1,.4,.5);
      if(len>4)for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*len;
        if(v<-8&&Math.abs(u)<5.5)continue;
        for(const y of [3,6.9])sash(k,face,u,y,1.1,2.2,green);
      }
    });
    box(white,0,8.95,-1.2,soil.w+.6,.35,16.6);
    k.shape(hip,tile,0,11.8,-1.2,soil.w+2.2,5.6,17.6);
    for(const s of [-1,1])k.shape(hip,tile,s*16.3,11,2.6,12.6,4,14.4);
    // Central bay and gable facing Jalan Juanda.
    box(white,0,5.4,z-1,11,10.8,3);
    k.shape(gable,tile,0,10.8,z-.4,3.4,3.6,12.2,pi/2);
    k.shape(gable,white,0,10.7,z-1.95,.6,3.2,10.8,pi/2);
    const f=frame(0,z-2.5,pi);
    for(const s of [-1,1]){f(0xe3dac6,s*4.9,5.4,.15,1,10.8,.5);sash(k,f,s*3.1,7.2,1.1,2.4,green);}
    sash(k,f,0,7.2,1.5,2.6,green);
    f(0x5b4030,0,2.2,.1,2.8,3.6,.3);
    for(const s of [-1,1])f(white,s*3.4,2.4,2.3,.6,4.6,.6);
    f(white,0,4.8,1.3,8.6,.5,3);
    if(detail)for(let i=0;i<3;i++)f(stone,0,.2+i*.2,3.6-i*.5,8-i*.6,.4+i*.1,.6);
    k.text('MUSEUM TANAH DAN PERTANIAN',0,9.7,z-2.85,9,pi,'#47695a');
    for(const s of [-1,1])k.tree(s*22,-13,8);
  },{...onPlan(soil),zoom:78,bearing:-125,pitch:25});

  const fight=outline('iknPerjuangan');
  site(bog,'iknPerjuangan','Museum Perjuangan · Bogor','culture',fight.x,fight.z,fight.angle,22,11,16,k=>{
    const {box,frame,detail}=k,ink=0x23262e,west=-15.9,mid=1.5;
    outerWalls(k,fight,edges,8.4,0xf6f0de,tile);
    rhythm(edges,fight.paths[0],k,3.6,(face,n,len)=>{
      if(len>14)for(let i=0;i<n;i++)for(const y of [2.6,6.3])sash(k,face,((i+.5)/n-.5)*len,y,1.1,1.8,0x5d4334,0xe0d6be);
      face(0xd8cdb2,0,4.4,.1,len+.1,.3,.4);
    });
    k.shape(gable,tile,0,8.4,mid,33,4.4,12.8);
    k.shape(gable,tile,8.2,8.4,-3,8,2.6,16.6,pi/2);
    // Front parapet with the green relief of golden fighters.
    const f=frame(west,mid,-pi/2);
    f(0xf6f0de,0,5.4,.3,11.6,10.8,.8);
    f(ink,0,11,.35,12.2,.5,1.2);
    f(0x1f7a68,0,8.3,.75,9.4,3.6,.2);
    f(ink,0,6.4,.75,9.8,.2,.4);f(ink,0,10.2,.75,9.8,.2,.4);
    const count=detail?11:5;
    for(let i=0;i<count;i++){
      const u=((i+.5)/count-.5)*8.8,y=8+.35*Math.sin(i*2.3);
      f(brass,u,y,.9,.34,1.7,.2);
      f(brass,u,y+1.1,.92,.36,.4,.2);
      if(detail)f(brass,u+.3,y+.5,.92,.7,.16,.16);
    }
    // Gabled porch in black trim, on white piers with golden flames.
    box(0xcfc6b3,west-2.2,.25,mid,4.4,.5,9);
    const p=frame(west-4,mid,-pi/2);
    for(const s of [-1,1]){
      p(white,s*3.1,2.3,-.5,1.1,4.2,1.1);
      if(detail)for(const [w,y] of [[.8,.95],[.5,1.6],[.24,2.3]])p(brass,s*3.1,y,.08,w,.7,.1);
    }
    p(white,0,4.9,-1.8,8.6,1.3,4.2);
    k.shape(gable,white,west-2.2,5.5,mid,4.1,1.5,8.6);
    for(const s of [-1,1])k.beam(ink,[west-4.4,5.6,mid+s*4.6],[west-4.4,7.2,mid],.2);
    p(ink,0,4.3,-1.7,9,.25,4.6);
    k.shape(five,ink,west-4.36,6.1,mid,.3,1.1,1.1);
    k.shape(globe,brass,west-4.52,6.15,mid,.16,.65,.5);
    f(0x5b3a28,0,2.2,.75,2.8,3.8,.2);
    k.text('MUSEUM PERJOANGAN',west-4.42,4.92,mid,7.4,-pi/2,'#3a3d48');
  },{...onPlan(fight),zoom:58,bearing:-66,pitch:24});

  const nature=outline('iknMunasain');
  site(bog,'iknMunasain','Museum Nasional Sejarah Alam Indonesia · Munasain','culture',nature.x,nature.z,nature.angle,44,28,21,k=>{
    const {box,frame,detail}=k,h=13,z=-11.6,leafy=0x5d8a4d;
    outerWalls(k,nature,edges,h,0xeeeadd,0x9da39c);
    rhythm(edges,nature.paths[0],k,3.2,(face,n,len)=>{
      for(let j=0;j<3;j++){
        face(glass,0,2.4+j*4.2,.08,len*.97,2.4,.2);
        face(0xf4f1e8,0,4.5+j*4.2,.5,len+.6,.5,1.4);
      }
      for(let i=0;i<=n;i+=detail?1:2)face(0xe2dccb,(i/n-.5)*len,h/2,.45,.32,h,1.1);
      face(leafy,0,h+.4,.2,len+.4,.8,.6);
    });
    box(0xb4bab3,-6,h+1.3,4,34,2.6,12);
    if(detail)for(let i=0;i<5;i++)box(steel,-18+i*6,h+3,4,3,1,3);
    // Entrance hall under a curtain of hanging leaf ribs.
    const f=frame(4,z,pi);
    f(glass,0,3.2,2.2,17,6.4,4.4);
    f(white,0,6.9,3.4,21,.9,8);
    for(const s of [-1,1])f(leafy,s*9.4,3.4,6.6,.7,6.8,.7);
    f(leafy,0,9.8,1.4,19,3.4,.6);
    k.text('MUNASAIN',4,9.8,z-1.75,18,pi,'#4d7a40');
    k.light(gold,4,6.3,z-7.2,19,.2,.2);
    for(const x of [-30,-21,-12])k.tree(x,z-7,9);
  },{...onPlan(nature),zoom:122,bearing:128,pitch:27});

  const hill=outline('iknPasirAngin');
  site(bog,'iknPasirAngin','Museum Pasir Angin · Bogor','culture',hill.x,hill.z,hill.angle,20,19,12,k=>{
    const {box,frame,detail}=k;
    outerWalls(k,hill,edges,4.4,0xf3ecdb,tile);
    rhythm(edges,hill.paths[0],k,3.2,(face,n,len)=>{
      face(0x8b8577,0,.5,.06,len+.1,1,.3);
      if(len>5)for(let i=0;i<n;i++)sash(k,face,((i+.5)/n-.5)*len,2.5,1.2,1.7,0,0x6d4a33);
    });
    box(0x6d4a33,0,4.45,-.3,29,.3,15.4);
    k.shape(hip,tile,0,6.8,-.3,30,4.6,16.6);
    k.shape(gable,tile,9,4.4,6.6,4.6,2.6,11,pi/2);k.shape(gable,0xf3ecdb,9,4.3,8.75,.5,2.3,9.6,pi/2);
    const f=frame(9,8.4,0);
    f(0x5b4030,0,1.9,.1,2.4,3.4,.2);
    f(0x6d4a33,0,3.95,.5,9,.8,.3);
    k.text('MUSEUM PASIR ANGIN',9,3.95,9.1,7,0,'#6d4a33');
    // The standing stone of the hilltop, on its low cobbled terrace.
    k.shape(drum,0x8a8a72,-5,.35,14,8,.7,6.6);
    k.shape(drum,lawn,-5,.6,14,7,.35,5.6);
    k.shape(globe,0x6d6c64,-5,1.9,14,2.2,3.6,1.7);
    if(detail)for(let i=0;i<7;i++)k.shape(globe,0x83806f,-5+2.7*Math.cos(i*.9),1,14+2*Math.sin(i*.9),.9,.7,.8);
    for(const s of [-1,1])k.tree(s*17,13+s,8);
  },{...onPlan(hill),zoom:66,bearing:50,pitch:42});
}

// Monuments stand on the open ground of their islands and parks
function monuments(site){
  site(bog,'iknKujang','Tugu Kujang · Bogor','culture',-3319,46454,0,8.6,8.6,29,k=>{
    const {detail}=k,black=0x24282c;
    steps(k,drum,[[0x4a5054,16.6,0,1.5],[0xcfc9bb,15.8,1.5,1.7]]);
    k.shape(pylon,0xe6e4dd,0,10.2,0,3.7,17,3.7);
    // Black granite ribs flare out at the foot of the white shaft.
    for(const s of [-1,1])for(const t of [-1,1]){
      const at=(r,y)=>[s*r,y,t*r];
      k.beam(black,at(2.6,1.7),at(1.85,4),.42);
      k.beam(black,at(1.85,4),at(1.02,18.9),.36);
    }
    k.shape(prism(4,1,pi/4),black,0,19,0,2.9,.5,2.9);
    k.shape(drum,black,0,19.9,0,.75,1.8,.75);
    k.shape(globe,0x6f6a5c,0,20.9,0,1.15,.6,1.15);
    k.shape(kujang,0xb9c3c6,-.1,21,0,7.4,7,7.4,.5);
    for(const yaw of [0,pi/2,pi,-pi/2]){
      const f=k.frame(1.72*Math.sin(yaw),1.72*Math.cos(yaw),yaw);
      f(0x3f6fa6,0,5.8,0,.7,1,.2);f(brass,0,5.8,.12,.36,.5,.1);
    }
    if(!detail)return;
    k.bed=2;flowers(k,6.7,22);
    k.beam(0xe3e5e4,[5,1.7,3],[5,10,3],.08);
    k.box(0xd23431,5.8,9.5,3,1.5,.5,.06);k.box(white,5.8,9,3,1.5,.5,.06);
    for(let i=0;i<8;i++){
      const a=pi*(i+.5)/4,x=7.4*Math.cos(a),z=7.4*Math.sin(a);
      for(let j=0;j<4;j++)k.box(j%2?white:0xd23431,x,2+j*.5,z,.2,.5,.2);
    }
  },{zoom:68,bearing:28,pitch:16});

  site(bog,'iknPancakarsa','Tugu Pancakarsa · Sentul','culture',2002,38842,0,17,17,36,k=>{
    const {detail}=k,skin=0x43474b,trim=0xc3c6c4,base=3.2;
    steps(k,drum,[[0xb5ada0,33,0,.7],[0xc6beb0,30,.7,1.3],[0x4a9db0,26,1.3,1.6],[0x6f6a63,15,0,2.5],[0x8b857c,12,2.5,base]]);
    // Five resolutions, five flared pylons with a horn at each head.
    const edge=curve([[3.5,0],[3,6],[3.1,12],[3.9,16.4],[5.2,18.6]],detail?14:5);
    const fin=plate([[0,0],...edge,[6.3,20.6],[3.6,19.2],[1.6,17.6],[0,17]],1.9);
    for(let i=0;i<5;i++){
      const a=2*pi*i/5+.3,c=Math.cos(a),s=Math.sin(a);
      k.shape(fin,skin,0,base,0,1,1,1,-a);
      const at=(r,y,t)=>[r*c-t*s,base+y,r*s+t*c],line=[...edge,[6.3,20.6]];
      for(const t of [-.95,.95])for(let j=1;j<line.length;j++)k.beam(trim,at(...line[j-1],t),at(...line[j],t),.24);
      for(const t of [-.95,.95])k.beam(trim,at(6.3,20.6,t),at(1.6,17.7,t),.16);
      // Shorter wings step out below the horns.
      k.beam(trim,at(3.6,15.2,0),at(6,16.9,0),.42);
      if(detail)for(let y=1.5;y<15;y+=1.5)k.beam(0x585d60,at(1.4,y,1),at(2.7,y,1),.05);
    }
    fin.dispose();
    k.shape(drum,skin,0,base+9,0,3.4,18,3.4);
    k.shape(globe,trim,0,base+18.4,0,3.6,3.2,3.6);
    k.shape(cone,brass,0,base+20.6,0,2,2.4,2);
    k.shape(kujang,0xe2a92b,-.1,base+21.4,0,10,10,10,1.2);
    if(detail){
      for(let i=0;i<24;i++){const a=pi*i/12;k.shape(cone,0xdcebed,9.6*Math.cos(a),3.4,9.6*Math.sin(a),.45,3.8,.45);}
      for(let i=0;i<20;i++){const a=pi*(i+.5)/10;k.beam(0xc9cdcb,[16*Math.cos(a),.7,16*Math.sin(a)],[16*Math.cos(a),1.9,16*Math.sin(a)],.08);}
    }
    for(const yaw of [.6,.6+pi]){
      k.frame(15.2*Math.sin(yaw),15.2*Math.cos(yaw),yaw)(0x9c2b26,0,1.9,0,13.4,2.2,.4);
      k.text('TUGU PANCAKARSA',15.45*Math.sin(yaw),1.9,15.45*Math.cos(yaw),12.6,yaw,'#9c2b26');
    }
  },{zoom:76,bearing:75,pitch:19});

  // Rebuilt in 2022 after the minaret of the Great Mosque of Banten.
  site(bsd,'iknPamulang','Tugu Pamulang','culture',-10950,18019,0,6.2,6.2,28,k=>{
    const {detail}=k,wall=0xf3efe4,brown=0x8a5a35;
    steps(k,octagon,[[0xa39b8c,11.6,0,.8],[lawn,10.4,.8,1],[0xd6cdbb,8.2,.8,2]]);
    k.shape(octagon,wall,0,8,0,5.4,12,5.4);
    k.shape(prism(8,.86,pi/8),wall,0,17.2,0,3.4,4.4,3.4);
    // Lean outer posts, joined by batik bands.
    for(let i=0;i<8;i++){
      const a=pi*(i+.5)/4,c=Math.cos(a),s=Math.sin(a);
      k.beam(0xc99a4a,[3.7*c,1.9,3.7*s],[2.4*c,14.2,2.4*s],.2);
    }
    for(const [y,w] of [[4.2,5.7],[8.4,5.2],[12.4,4.8]])k.shape(octagon,brown,0,y,0,w,.7,w);
    for(const [y,w] of [[14.4,6.6],[19.6,4.7]]){
      k.shape(octagon,0xe6ddc9,0,y,0,w,.6,w);
      for(let i=0;i<8;i++){
        const a=pi*i/4,r=w*.44,yaw=a,f=k.frame(r*Math.sin(a),r*Math.cos(a),yaw);
        f(brown,0,y+.75,0,w*.34,.12,.12);
        // Gigi balang: the toothed fringe of Betawi eaves.
        if(detail)for(let j=0;j<4;j++){
          const u=(j-1.5)*w*.09;
          k.shape(triangle,0xd9a441,(r+.02)*Math.sin(a)+u*Math.cos(a),y-1,(r+.02)*Math.cos(a)-u*Math.sin(a),w*.085,.75,.1,yaw);
        }
      }
    }
    for(let i=0;i<8;i++){
      const a=pi*i/4,r=2.36,f=k.frame(r*Math.sin(a),r*Math.cos(a),a);
      if(i%2===0)f(0x4a4037,0,6.4,-.05,.7,1.6,.3);
      if(detail)k.shape(triangle,0xc4793a,(r-.12)*Math.sin(a),9.2,(r-.12)*Math.cos(a),1.2,2,.12,a);
    }
    k.shape(dome,0xc4552f,0,19.9,0,3.8,2.8,3.8);
    // Seven segments crown the mast.
    for(let i=0;i<7;i++)k.shape(globe,brass,0,22.9+i*.56,0,1-i*.11,.62,1-i*.11);
    k.beam(brass,[0,26.4,0],[0,27.6,0],.08);
    k.bed=1.2;flowers(k,4.7,14,0xe2b33c);
  },{zoom:52,bearing:35,pitch:17});

  // The replica gong with its hole hangs in a glass lantern.
  site(dep,'iknGong','Tugu Gong Sibolong · Tanah Baru Depok','culture',-3001,20716,-.18,2.9,2.9,12.4,k=>{
    const {box,frame,detail}=k,ink=0x35383a,paint=0xe9e8e2,brown=0x6b3f2e;
    box(ink,0,.25,0,4.8,.5,4.8);box(ink,0,.7,0,4,.5,4);
    box(paint,0,2.7,0,3.1,3.6,3.1);
    k.shape(taper(.8),ink,0,4.75,0,4.1,.6,4.1);
    k.shape(taper(.62),paint,0,6.6,0,3.1,3.3,3.1);
    k.shape(taper(1.25),ink,0,8.45,0,2.3,.45,2.3);
    for(const s of [-1,1])for(const t of [-1,1])box(ink,s*1.1,9.5,t*1.1,.2,1.8,.2);
    k.shape(gong,0x7d5a3a,0,9.5,0,1.5,1.5,1.5);
    k.beam(steel,[0,10.1,0],[0,10.5,0],.05);
    for(const [w,y,h] of [[3.7,10.7,.7],[2.7,11.2,.7],[1.8,11.7,.9]])k.shape(hip,brown,0,y,0,w,h,w);
    for(const yaw of [0,pi/2,pi,-pi/2]){
      const x=1.56*Math.sin(yaw),z=1.56*Math.cos(yaw),f=frame(x,z,yaw);
      f(0x2f62a8,0,2.5,.02,.8,1,.08);
      f(ink,0,5.5,-.2,1.6,.4,.12);
      k.text('TUGU GONG',x*1.04,3.95,z*1.04,2.6,yaw,'#4b4a46');
      k.text('SI BOLONG',x*1.04,3.45,z*1.04,2.6,yaw,'#4b4a46');
    }
    if(detail)for(const s of [-1,1])for(const t of [-1,1])for(let j=0;j<4;j++)box(j%2?0x26292b:0xe6b52c,s*2.6,.2+j*.36,t*2.6,.2,.36,.2);
  },{zoom:32,bearing:62,pitch:20});

  site(tng,'iknTigaraksa','Tugu Kabupaten Tangerang','culture',-36411.7,4864,-.2,2.2,2.6,13,k=>{
    const {box}=k,paint=0xe8e3d6;
    box(stone,0,.3,0,3.8,.6,4.8);box(paint,0,1.5,0,3,1.8,3.8);
    k.shape(pylon,paint,0,6.9,0,2,9,2);
    for(const yaw of [0,pi/2,pi,-pi/2])k.beam(0x3f7a52,[1.02*Math.sin(yaw),2.4,1.02*Math.cos(yaw)],[.54*Math.sin(yaw),11.2,.54*Math.cos(yaw)],.14);
    k.shape(globe,brass,0,11.9,0,1.2,1.2,1.2);
    for(const s of [-1,1])k.text('KAB. TANGERANG',0,1.55,s*1.96,2.9,s>0?0:pi,'#3f7a52');
  },{zoom:33,bearing:-18,pitch:16});

  site(bks,'iknGolok','Bundaran Tugu Golok','culture',37559,20715,0,20,20,18,k=>{
    const {detail}=k,wood=0x6b4026;
    steps(k,drum,[[stone,38,0,.5],[lawn,37,.5,.7],[0xcfc6b3,15,.5,1.1],[0xbdb3a0,11,1.1,1.7]]);
    k.shape(plinth,0xe5dcc8,0,3.1,0,5.4,2.8,5.4);
    k.shape(prism(4,1,pi/4),0x8a4b32,0,4.7,0,6.2,.5,6.2);
    // Upright blade over a hooked wooden hilt.
    k.shape(golok,0xc9d1d3,0,7.4,0,9.6,9.6,13,.35);
    k.shape(drum,brass,0,7.3,0,1.5,.5,1.1);
    k.shape(drum,wood,0,6.2,0,1,2,.8);
    k.shape(globe,wood,-.35*Math.cos(.35),5.3,.35*Math.sin(.35),1.8,1.1,1);
    for(const yaw of [0,pi/2,pi,-pi/2])k.text('TUGU GOLOK',2.45*Math.sin(yaw),3.2,2.45*Math.cos(yaw),3.6,yaw,'#8a4b32');
    k.bed=1;flowers(k,16.4,34);flowers(k,8.4,18,0xe2b33c);
    if(detail)for(let i=0;i<6;i++){const a=pi*i/3+.4;k.tree(13*Math.cos(a),13*Math.sin(a),5);}
  },{zoom:52,bearing:38,pitch:20});

  // Brick pillar of 1955; its five sides stand for the Pancasila.
  site(bks,'iknBekasi','Monument Perjuangan Rakyat Kota Bekasi','culture',18208,6813,0,9,9,16,k=>{
    const {detail}=k,brick=0xa8583f;
    steps(k,five,[[stone,16,0,.4],[0xcdc4b2,12,.4,.9],[0xbcb2a0,8.4,.9,1.4]]);
    k.shape(prism(5,.86),brick,0,2.6,0,5.4,2.4,5.4);
    k.shape(prism(5,.8),brick,0,8.6,0,4,9.6,4);
    k.shape(five,0xd9cdb6,0,3.9,0,5,.3,5);
    k.shape(five,0xd9cdb6,0,13.5,0,3.8,.4,3.8);
    k.shape(prism(5,.05),brick,0,14.6,0,3,1.8,3);
    if(detail)for(let y=4.6;y<13.2;y+=.6){const w=4.03-.8*(y-3.8)/9.6;k.shape(five,0xc08468,0,y,0,w,.06,w);}
    // Flat sides of the pentagon face away from its corners.
    for(let i=0;i<5;i++){
      const a=pi/5+2*pi*i/5,r=2.12,f=k.frame(r*Math.sin(a),r*Math.cos(a),a);
      f(0x5a4a3c,0,2.6,0,2,1.4,.2);f(brass,0,2.6,.1,1.5,.9,.1);
    }
    flowers(k,6.8,16);
  },{zoom:42,bearing:150,pitch:26});

  site(bks,'iknKaliBekasi','Monumen Kali Bekasi','culture',18441,6313,.7,5.6,4.2,12,k=>{
    const {box,frame,detail}=k,paint=0xe6dfd0;
    box(stone,0,.3,0,10.4,.6,7.4);box(0xcdc4b2,0,.8,0,9,.5,6);
    box(paint,0,2.6,-.8,7.6,3.2,1.6);
    box(paint,0,6.2,-1,2.2,10.4,1.8);
    k.shape(prism(4,.1,pi/4),0xb3372c,0,11.6,-1,2.4,.6,2);
    const f=frame(0,0,0);
    f(bronze,0,2.7,.05,7,2.3,.2);
    // Bronze relief of the fighters at the river.
    const n=detail?9:4;
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*6.4,y=2.4+.2*Math.sin(i*2);
      f(0xa67c49,u,y,.2,.32,1.2,.16);f(0xa67c49,u,y+.8,.2,.28,.3,.16);
      if(detail)f(0xa67c49,u+.24,y+.5,.22,.6,.12,.12);
    }
    k.text('KALI BEKASI',0,1.35,.12,3.4,0,'#5a4a3c');
  },{zoom:28,bearing:62,pitch:17});

  // Kemhan: a dark wall, bent slightly inward, over two metres high, gold letters.
  site(bsd,'iknLengkong','Monumen Palagan Lengkong · Serpong','culture',-19411,11024,0,9,6.4,8,k=>{
    const {detail}=k,n=detail?14:7,black=0x2b2d31;
    k.shape(drum,0xc9c1b1,0,.12,.4,17,.24,11);
    k.shape(drum,0xada596,0,.3,-.6,14.4,.3,7.6);
    for(let i=0;i<n;i++){
      const a=((i+.5)/n-.5)*.9,r=13,x=r*Math.sin(a),z=10.4-r*Math.cos(a),f=k.frame(x,z,-a);
      f(black,0,1.75,0,r*.9/n+.05,2.7,.55);
      f(0x47494d,0,3.15,0,r*.9/n+.05,.14,.8);
      if(detail)for(let j=0;j<8;j++)f(brass,0,.95+j*.23,.3,r*.9/n*(.55+.3*Math.sin(i*3+j*5)),.07,.04);
    }
    k.text('PALAGAN LENGKONG',0,2.85,-2.2,3.8,0,'#2b2d31');
    for(const s of [-1,1])k.shape(globe,0x5b8a3f,s*7.2,.8,-.5,1.5,1.3,1.5);
    if(!detail)return;
    k.beam(0xe3e5e4,[6.2,.2,-3.4],[6.2,7,-3.4],.06);
    k.box(0xd23431,6.8,6.7,-3.4,1.2,.4,.05);k.box(white,6.8,6.3,-3.4,1.2,.4,.05);
  },{zoom:38,bearing:-24,pitch:22});
}

// Twin turboprop on three pylons. Nose towards local north.
const hull=new THREE.LatheGeometry([[0,-13.1],[.5,-12.7],[.95,-11.8],[1.3,-10],[1.4,-8],[1.4,5],[1.2,8],[.75,11],[.25,13]].map(p=>new THREE.Vector2(...p)),24).rotateX(pi/2);
const flat=g=>g.rotateX(pi/2);
const wing=flat(plate([[-14,-.4],[-4,-1.35],[4,-1.35],[14,-.4],[14,1],[4,1.4],[-4,1.4],[-14,1]],.34));
const stabil=flat(plate([[-4.4,0],[-.4,-1],[.4,-1],[4.4,0],[4.4,1.1],[-4.4,1.1]],.2));
const fin=plate([[-8.4,.9],[-10.6,2],[-12.5,5.5],[-13.9,5.5],[-13.1,.4]],.3).rotateY(pi/2);
const nacelle=new THREE.LatheGeometry([[0,-2.7],[.35,-2.3],[.6,-1.6],[.62,1],[.2,3]].map(p=>new THREE.Vector2(...p)),14).rotateX(pi/2);
function plane(site){
  site(bsd,'iknGatotkaca','Monumen Pesawat IPTN N250 Gatotkaca','culture',-18181,19149,-.7,16,16,16,k=>{
    const {detail}=k,y=6.4,blue=0x2457a0,paint=0xf4f5f3;
    k.shape(drum,stone,0,.2,0,30,.4,30);k.shape(drum,lawn,0,.4,0,28.4,.3,28.4);
    k.shape(drum,0xd8d0bf,0,.6,0,12,.5,12);
    for(const [x,z] of [[0,-7],[-1.7,2.4],[1.7,2.4]])k.shape(taper(.55),0xcac3b4,x,(y-.6)/2,z,1.6,y-.6,1.6);
    k.shape(hull,paint,0,y,0,1,1,1);
    for(const s of [-1,1]){
      k.box(blue,s*1.37,y+.1,-1.6,.1,.42,13);
      k.shape(globe,paint,s*1.35,y-1,1.6,1.5,1.3,6);
      k.shape(nacelle,paint,s*4.1,y+1.25,-1.6,1,1,1);
      k.shape(globe,steel,s*4.1,y+1.25,-4.3,.6,.6,.9);
      // Six-bladed propellers.
      for(let i=0;i<6;i++){
        const a=pi*i/3+.2;
        k.beam(dark,[s*4.1,y+1.25,-4.35],[s*4.1+1.9*Math.cos(a),y+1.25+1.9*Math.sin(a),-4.35],.1);
      }
      if(detail)for(let j=0;j<14;j++)k.box(glass,s*1.39,y+.55,-8.2+j*.95,.12,.36,.3);
    }
    k.shape(wing,paint,0,y+1.65,.2,1,1,1);
    k.box(paint,0,y+1.3,.2,2,.7,3.6);
    k.shape(fin,blue,0,y,0,1,1,1);
    k.shape(stabil,paint,0,y+5.55,12.6,1,1,1);
    k.box(0x26343c,0,y+.75,-11,1.5,.45,.9);
    const f=k.frame(0,-9,pi);
    k.box(0xd8d0bf,0,1.5,-9.3,8,2,.6);
    f(blue,0,2.6,.3,8.2,.2,.8);
    k.text('N250 GATOTKACA',0,1.5,-9.68,7.4,pi,'#2457a0');
  },{zoom:58,bearing:75,pitch:22});
}

export function iconSites({site,outline,edges}){
  museums(site,outline,edges);
  monuments(site);
  plane(site);
}
