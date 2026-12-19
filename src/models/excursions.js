import * as THREE from 'three';

const pi=Math.PI,tau=pi*2;
const white=0xf8f2e2,red=0xb33b2b,yellow=0xfac13d,blue=0x2883ac,wood=0x885436,steel=0x526472;
const ball=new THREE.SphereGeometry(.5,14,9);
const dome=new THREE.SphereGeometry(.5,24,9,0,tau,0,pi/2);
const drum=new THREE.CylinderGeometry(.5,.5,1,28);
const cone=new THREE.ConeGeometry(.5,1,12);
const rim=new THREE.TorusGeometry(1,.032,6,48);
const gable=new THREE.CylinderGeometry(.6667,.6667,1,3).rotateX(-pi/2);

function fence(k,x,z,n,angle=0,color=white){
  const line=k.frame(x,z,angle);
  for(let j=0;j<=n;j++)line(color,j*3,1,0,.22,2,.22);
  for(const h of [.82,1.55])line(color,n*1.5,h,0,n*3,.18,.16);
}
function lamps(k,x,z,count,gap,angle=0){
  const line=k.frame(x,z,angle),light=k.frame(x,z,angle,true);
  for(let j=0;j<count;j++){
    line(steel,j*gap,2.7,0,.15,5,.15);
    light(0xffdea1,j*gap,5.3,0,.63,.6,.63);
  }
}
function arc(k,x,z,rx,rz,start,end,color,width,level,n){
  for(let j=0;j<n;j++){
    const a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n;
    const dx=rx*(Math.cos(b)-Math.cos(a)),dz=rz*(Math.sin(b)-Math.sin(a));
    k.frame(x+rx*Math.cos(a)+dx/2,z+rz*Math.sin(a)+dz/2,Math.atan2(-dz,dx))
      (color,0,level,0,Math.hypot(dx,dz)+.25,.12,width);
  }
}

function jungle(k){
  const {shape,box,beam,actor,detail}=k;
  shape(drum,0xbca687,-29,.21,-14,68,.6,47);
  for(const z of [-20,-8])for(const x of [-44,-14])beam(white,[x,.5,z],[-29,29,-14],.83);
  actor(w=>{
    for(const z of [-2,2])w.shape(rim,white,0,0,z,23,23,16);
    w.shape(ball,yellow,0,0,0,6,6,6);
    for(let i=0;i<20;i++){
      const a=i*tau/20,x=23*Math.cos(a),y=23*Math.sin(a);
      w.beam(i%2?blue:white,[0,0,0],[x,y,0],.21);
      w.shape(ball,[red,yellow,blue,0x49a16d][i%4],x,y,0,3.45,3.45,4.6);
      if(detail)w.light(0xffdf89,x,y,2.4,.45,.45,.45);
    }
  },(g,t)=>{g.position.set(-29,29,-14);g.rotation.z=t*.055;});
  const n=detail?56:24;
  const rail=a=>[30+27*Math.cos(a),11+6*Math.sin(a*3)+3*Math.cos(a*2),-10+28*Math.sin(a)];
  for(let i=0;i<n;i++){
    const p=rail(i*tau/n),q=rail((i+1)*tau/n);
    beam(red,p,q,.75);
    if(i%2===0)beam(steel,[p[0],0,p[2]],p,.41);
  }
  if(detail)for(let i=0;i<3;i++)actor(w=>{
    w.box(yellow,0,1.4,0,2.9,1.25,2.6);
    w.box(blue,0,2,0,1.9,.64,2.2);
  },(g,t)=>{
    const a=t*.44-i*.13;
    const p=rail(a),q=rail(a+.01);
    g.position.set(...p);
    const dx=q[0]-p[0],dz=q[2]-p[2];
    g.rotation.set(0,Math.atan2(-dz,dx),Math.atan2(q[1]-p[1],Math.hypot(dx,dz)),'YXZ');
  });
  shape(drum,0x8ea7a6,6,.4,34,26,.68,26);
  shape(drum,red,6,16,34,2.7,32,2.7);
  shape(cone,yellow,6,34,34,7,6,7);
  actor(w=>{
    w.shape(drum,blue,0,0,0,8,2.6,8);
    for(let i=0;i<10;i++)w.frame(0,0,i*tau/10)(yellow,3.7,.56,0,1.5,1.45,1.4);
  },(g,t)=>g.position.set(6,4+23*Math.pow(.5+.5*Math.sin(.56*t),.45),34));
  // Air Race. Aircraft bank with the spokes around the central mast.
  shape(drum,0xbcb8a3,44,.48,32,28,.66,28);
  shape(drum,blue,44,4,32,3,8,3);
  actor(w=>{
    for(let i=0;i<6;i++){
      const a=i*tau/6,row=w.frame(0,0,a);
      row(steel,5,0,0,10,.53,.5);
      row(i%2?red:yellow,10,0,0,1.7,1.55,5.6);
      row(white,10,.21,0,6.8,.26,1.68);
      row(blue,10,.91,.61,1.4,.65,2);
      row(red,10,.93,-2,.26,1.4,1.15);
    }
  },(g,t)=>{g.position.set(44,6,32);g.rotation.set(.18*Math.sin(t),t*.55,.12);});
  // Ship Adventure rotates about the axle, keeping the hull below it.
  for(const s of [-1,1])for(const v of [-1,1])
    beam(blue,[-57+7*s,.4,19+4*v],[-57,14,19+4*v],.45);
  actor(w=>{
    for(const v of [-1,1])for(const s of [-1,1])
      w.beam(steel,[0,0,3*v],[s*5,-10,3*v],.18);
    w.box(wood,0,-10,0,14,2.7,6.7);
    for(let i=-3;i<=3;i++)w.box(i%2?red:yellow,2*i,-8.55,0,1.27,.65,5.9);
  },(g,t)=>{g.position.set(-57,14,19);g.rotation.z=.91*Math.sin(t*.97);});
  if(!detail)return;
  arc(k,0,0,67,52,0,tau,0xd9c2a2,5,.38,48);
  for(let j=0;j<40;j++){
    const a=j*tau/40,r=1+.047*Math.sin(7*a);
    k.tree(Math.cos(a)*73*r,Math.sin(a)*57*r,6+j%6);
  }
  // Connect the concourse to the gate and the rides.
  box(0xc8b59d,-12,.31,21,5,.14,64);
  box(0xc8b59d,0,.32,32,26,.15,4);
  for(let i=0;i<4;i++){
    const x=-20-i*8,z=33-i*.9;
    box(wood,x,1.61,z,6,3,4);
    shape(cone,i%2?red:yellow,x,4.34,z,8,3,7);
    k.light(0xffdaa1,x,2.32,z+2.1,4.8,.42,.22);
  }
  lamps(k,-37,48,7,11);
}

function safari(k){
  const {box,shape,beam,detail}=k;
  shape(drum,0x819c54,0,.1,0,142,.36,99);
  k.lake(-24,7,51,29);
  arc(k,0,0,68,47,0,tau,0x8b7964,6,.42,48);
  k.building(-36,-33,29,10,5,wood,0x684631);
  k.text('SAFARI',-36,4,-27.6,14);
  for(const [x,z,s] of [[-2,1,1],[3,7,.61],[27,-10,1.12],[36,-3,.85]]){
    const grey=0x777572;
    const ell=(a,h,b,w,v,d)=>shape(ball,grey,x+a*s,.35+h*s,z+b*s,w*s,v*s,d*s);
    ell(0,2.32,0,4.7,3.2,2.6);ell(-2,2.9,0,2.25,2.44,2.3);
    for(const side of [-1,1]){
      ell(-1.58,2.98,side*1.14,1.6,2.2,.45);
      for(const u of [-1.3,1.3])shape(drum,grey,x+u*s,.35+s,z+.69*s*side,.71*s,2*s,.71*s);
      if(detail)beam(white,[x-2*s,2.65*s,z+side*.52*s],[x-3.77*s,2.12*s,z+side*.47*s],.09*s);
    }
    beam(grey,[x-2.7*s,3*s,z],[x-3.45*s,.7*s,z],.27*s);
    beam(grey,[x-3.45*s,.7*s,z],[x-4.15*s,.88*s,z],.18*s);
  }
  k.actor(v=>{
    v.box(0xd09c4b,0,1.86,0,9.5,2.56,2.66);
    v.box(0x25424a,0,2.34,0,9.55,1.1,2.7);
    for(const side of [-1,1]){
      for(let i=-4;i<=4;i++)v.frame(i,side*1.35,.37)(0x42372c,0,.96,0,.43,.8,.13);
      for(const u of [-3.05,3.05])v.shape(ball,0x24272c,u,.58,side*1.16,1.12,1.12,.53);
    }
  },(g,t)=>{
    const a=t*.063;
    g.position.set(68*Math.cos(a),.47,47*Math.sin(a));
    g.rotation.y=Math.atan2(-47*Math.cos(a),-68*Math.sin(a));
  });
  if(!detail)return;
  fence(k,19,26,8,0,wood);
  fence(k,-46,26,11,0,wood);
  for(let j=0;j<68;j++){
    const a=j*tau/68,r=.97+.063*Math.cos(23*a);
    k.tree(77*r*Math.cos(a),56*r*Math.sin(a),7+j%9);
  }
  for(const [x,z] of [[-39,20],[-47,15],[-52,-12],[1,-19],[34,17],[43,-17],[49,4]]){
    k.tree(x,z,8);
    k.tree(x+4,z-3,11);
    shape(ball,0x86837a,x-3,.6,z+2,4,2.6,3.3);
  }
  lamps(k,-55,-25,5,9);
}

function pond(k){
  k.lake(0,0,49,29);
  arc(k,0,0,29,20,0,tau,0xc5b18a,4,.52,32);
  for(let i=0;i<28;i++){
    const a=i*tau/28;
    k.shape(ball,0x788474,24*Math.cos(a),1,14*Math.sin(a),4.6,2.5,3.3);
    if(i%3===0)k.tree(34*Math.cos(a),25*Math.sin(a),9+i%4);
  }
  for(let i=0;i<4;i++){
    const x=-13+i*8,z=7*Math.sin(5*i);
    k.shape(ball,0x455339,x,1.31,z,3.7,.66,.91);
    k.shape(ball,0x56653c,x+1.91,1.29,z,1.7,.46,.65);
    if(k.detail)k.beam(0x455339,[x-1,1.3,z],[x-3,1.29,z-.81],.17);
  }
  k.box(wood,0,1.37,16.7,21,.75,6);
  fence(k,-10.5,14,7,0,wood);
  lamps(k,-9,19,3,9);
}

function terminal(k){
  k.box(0x858581,0,.13,0,62,.45,47);
  k.building(0,-15,38,9,4.5,0xf3e5ca,0x944831);
  k.text('TRANS CITRARAYA',0,4.1,-10.3,17);
  for(let i=-2;i<=2;i++){
    const lane=k.frame(i*10,3,.24);
    lane(white,4,.41,0,.2,.07,21);
    if(i===1)continue;
    lane(i%2?blue:white,0,1.87,0,2.63,2.7,11.5);
    lane(0x28475c,0,2.33,0,2.72,1.31,11.6);
    lane(white,0,3.23,0,2.72,.35,11.66);
    if(k.detail)for(let j=-4;j<=4;j++)lane(steel,0,2.34,j*1.16,2.76,1.4,.12);
  }
  fence(k,-30,22,15,0,steel);
  lamps(k,-25,-9,6,10);
  for(const x of [-28,28])for(const z of [-15,0,15])k.tree(x,z,9);
}

function dairy(k){
  const {box,shape,detail}=k;
  box(0x83a953,0,.1,0,115,.34,83);
  box(0xe7cfac,0,.27,7,6,.11,69);
  box(0xe5cda8,0,.28,3,108,.12,5);
  for(const x of [-31,22]){
    box(red,x,5,-19,25,10,25);
    shape(gable,0x743327,x,13.3,-19,23,10,27);
    box(wood,x,4,-6,8,8,.64);
    for(const side of [-1,1]){
      k.beam(white,[x-side*4,.56,-5.5],[x+side*4,8,-5.5],.18);
      box(white,x+side*11.8,5,-6.4,.62,10,.5);
    }
  }
  k.text('DAIRYLAND',-31,9,-5.9,15,0,'#a53625');
  shape(drum,white,38,8,24,8,16,8);
  shape(cone,red,38,18,24,11,7,11);
  k.actor(v=>{
    for(let j=0;j<4;j++){
      const a=j*pi/2;
      v.beam(wood,[0,0,0],[10*Math.cos(a),10*Math.sin(a),0],.34);
      for(let i=3;i<=9;i++)v.beam(white,[i*Math.cos(a),i*Math.sin(a),0],
        [i*Math.cos(a)-1.7*Math.sin(a),i*Math.sin(a)+1.7*Math.cos(a),0],.3);
    }
  },(g,t)=>{g.position.set(38,13,28.8);g.rotation.z=t*.39;});
  for(let i=0;i<3;i++){
    const x=11+i*8;
    shape(dome,0x62933b,x,.34,12,10,8,8);
    shape(ball,wood,x,1.8,15.3,2.7,3,.84);
  }
  fence(k,-49,8,14);fence(k,-49,33,14);
  if(!detail)return;
  for(let j=0;j<8;j++){
    const x=-45+j*5,z=18+5*Math.sin(5*j);
    shape(ball,white,x,1.63,z,2.7,1.42,1.2);
    shape(ball,0x403932,x+1.26,1.84,z,1.1,1.15,.98);
    for(const side of [-1,1]){
      shape(ball,0x343334,x-.29*side,1.77,z+.41*side,1,.92,.45);
      for(const u of [-.8,.8])box(0x453c35,x+u,.91,z+side*.31,.22,1.27,.23);
    }
  }
  lamps(k,-4,10,5,7,-pi/2);
  for(let j=0;j<10;j++)k.tree(-49+j*11,-37,7+j%3);
}

function square(k,id){
  const depok=id==='alunDepok',r=depok?37:31,len=depok?38:81;
  const {box,shape,detail}=k;
  for(const side of [-1,1]){
    box(0xba7356,side*r,.37,0,4,.18,len*2);
    arc(k,0,side*len,r,r,side===1?0:pi,side===1?pi:tau,0xba7356,4,.38,24);
    if(detail){
      lamps(k,side*(r+3.5),-len,9,len/4,-pi/2);
      for(let j=-4;j<=4;j++)k.tree(side*(r+7),j*len/4,6+Math.abs(j));
    }
  }
  box(0x7ca94e,0,.18,0,(r-3)*2,.3,len*2);
  box(0xd6d1c1,0,.36,0,(r-2)*2,.13,6);
  if(depok){
    for(let j=0;j<6;j++)arc(k,0,22,10+j*2,10+j*2,0,pi,0xd7c8a9,2,.65+j*.49,18);
    shape(drum,0xd1b18d,0,.45,22,17,.53,17);
    box(0xaed1d2,-22,3,-28,17,6,29);
    shape(dome,0xc9e1db,-22,6,-28,17,8,29);
    for(let j=-3;j<=3;j++)box(white,-22,3.5,-28+j*4,17.4,7,.36);
    box(0x467a81,68,.26,-22,31,.29,53);
    box(0xece5cd,68,.46,-22,31,.1,.26);
    arc(k,68,-22,4,4,0,tau,white,.22,.47,20);
    for(const s of [-1,1])fence(k,53,-22+s*27,10,0,steel);
  }else{
    box(0xdac5a6,0,.32,77,45,.25,26);
    for(let j=-5;j<=5;j++){
      box(wood,j*3,3,77,.45,6,8);
      box(0x875d44,j*3,6.2,77,1,.49,12);
    }
    shape(drum,0xdbc3a8,0,.43,-78,37,.5,37);
    for(let i=-2;i<=2;i++)box(wood,i*9,1.15,-52,5,1.4,.9);
  }
  k.text(depok?'ALUN-ALUN DEPOK':'ALUN-ALUN BOGOR',0,2.1,len+4,21,0,'#39705a');
  box(0x39584c,0,1.94,len+3.6,21,3.8,.61);
}

function bridge(k){
  // One inclined transverse pylon. Cable fans anchor at both edges of the
  // two measured 105 m road spans, 7.2 m above the regional road surface.
  const y=8.4;
  const arch=t=>[22+11*Math.sin(t),y+33*Math.sin(t),10*Math.cos(t)];
  for(let i=0;i<24;i++){
    const p=arch(pi*i/24),q=arch(pi*(i+1)/24);
    k.beam(0xf5b51e,p,q,1.38);
    if(k.detail)k.light(0xffcd5d,...p,2.45,1.82,1.66);
  }
  for(const s of [-1,1]){
    // Lift the long stays clear of the elevated motorway crossing.
    for(let j=0;j<7;j++){
      const t=.77+j*.113;
      const p=arch(s===1?t:pi-t);
      k.beam(white,p,[-37-j*2.35,y,s*8.65],.124);
      if(j%2===0)k.beam(white,p,[33+j*2.95,y,s*8.65],.124);
    }
    k.box(0xda9d1d,0,y-.54,s*8.56,104,1.16,1.42);
    k.box(steel,22,y/2,s*10,5.4,y,4);
    k.box(0x6d5741,-12,y+.48,s*9,32,2.48,.68);
    k.text('GRAND WISATA',-12,y+.69,s*9.41,24,s===1?0:pi,'#946117');
    if(k.detail)for(let i=-4;i<=4;i++){
      k.box(steel,i*12,y+3,s*8,.16,6,.16);
      k.light(0xffdc9e,i*12,y+6,s*8,.61,.46,.54);
    }
  }
}

function promenade(k){
  const {box,detail}=k;
  box(0xbd9474,0,.38,0,9,.64,156);
  box(0xe0ceb1,2,.72,0,1,.12,156);
  fence(k,-4.2,-78,52,-pi/2,steel);
  lamps(k,-3.51,-72,13,12,-pi/2);
  for(let i=-4;i<=4;i++){
    const z=i*16;
    k.tree(4.3,z,7+Math.cos(i));
    box(wood,-2.6,1.14,z,.93,.7,3);
    if(detail)box(wood,-2.9,1.74,z,.22,.8,3);
  }
  k.text('CISADANE WALK',0,3,2,8);
  box(steel,0,2.15,1.62,8,2.9,.56);
}

function barkah(k){
  const {shape,box,light}=k;
  box(0xe8dbc3,0,6,0,45,12,41);
  box(0x537169,0,12,0,47,1,43);
  shape(drum,0xe3c997,0,14,0,27,4,27);
  shape(dome,0x476553,0,15.6,0,29,27,29);
  shape(cone,yellow,0,31,0,1.6,6,1.6);
  for(const x of [-21,21])for(const z of [-19,19]){
    shape(drum,0xe9d9b6,x,18,z,4.6,36,4.6);
    for(const h of [18,28,35]){
      shape(drum,0x496653,x,h,z,6.3,1.3,6.3);
      light(0xffcd69,x,h+.88,z,4.9,.27,4.9);
    }
    shape(dome,0x44624e,x,36,z,5.6,9,5.6);
    shape(cone,yellow,x,42,z,.89,4,.89);
  }
  for(let j=-3;j<=3;j++){
    box(0x32564d,j*5,4,20.6,4.2,7,.56);
    shape(dome,0x32564d,j*5,7.4,20.66,4.2,5,.58);
    light(0xffc46f,j*5,6,21,.51,1.3,.34);
  }
  k.text('AL BARKAH',0,10.8,21.2,12,0,'#245447');
}

export function excursions(site,entrances){
  site('Bogor','jungle','JungleLand Adventure Theme Park · Sentul','culture',6594,43248,.58,81,63,55,jungle,{zoom:201});
  site('Bogor','safari','Taman Safari Indonesia · Jalur gajah Cisarua','park',12664,59175,0,85,65,19,safari,{zoom:165});
  site('Bogor','safariPond','Taman Safari Indonesia · Kolam buaya','park',12718,59805,0,39,31,16,pond);
  site('Bogor','dairy','Cimory Dairyland · Puncak','culture',7460,52145,0,59,44,24,dairy);
  site('Bogor','alunBogor','Alun-Alun Kota Bogor','park',-4836,45733,-.18,42,120,14,square,{pitch:58});
  site('Depok','alunDepok','Alun-Alun Kota Depok','park',-870,28524,0,86,82,14,square,{pitch:54});
  site('Tangerang','cisadane','Cisadane Walk · Kota Tangerang','park',-22839,-1093,0,7,80,12,promenade,{bearing:72});
  site('Tangerang','transCitra','Terminal Bus Trans Citra Raya','transit',-34635,5652,0,33,25,15,terminal);
  site('Bekasi','grandWisata','Jembatan Grand Wisata · Tambun','landmark',23340,10172,.817,53,18,44,bridge,{overlay:true,scaled:true,bearing:28,pitch:29});
  site('Bekasi','barkah','Masjid Agung Al-Barkah Bekasi','culture',18197,6589,-.47,26,24,45,barkah);
  for(const [x,z,angle,w] of [[-22839,-1093,-pi/2,110],[-870,28524,0,57],[-4836,45733,-.18,50],[7460,52148,0,78]])
    entrances.push({kind:'park',x,z,angle,w});
}
