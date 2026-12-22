import * as THREE from 'three';
import { CLIP_JOG, UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_WORK_GUARD,
  PROFILE_RESIDENT, PROFILE_STUDENT, PROFILE_SATPAM, deterministicSeedHash as random } from './human-rig-bat.js';

// A fictional protest that has got out of hand. In every plan the crowd looks
// along local -Z at a police line; `line` is where the barricade stands.
const pi=Math.PI,ivory=0xfff6e0,dark=0x202a3b,gold=0xffbc3e,navy=0x29394a,steel=0x59646c,orange=0xf0661f;
const ease=THREE.MathUtils.smoothstep,clamp=THREE.MathUtils.clamp;
const ball=new THREE.IcosahedronGeometry(.5,1),wheel=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(pi/2);
const tyre=new THREE.TorusGeometry(.36,.14,6,12).rotateX(pi/2),coil=new THREE.TorusGeometry(.42,.022,4,12).rotateY(pi/2);

// crowd: [x0,x1,z0,z1] areas. trucks: [type,x,z,angle]. loop: runners [x,z,a,b].
// gas: where canisters land. fires: burning tyres. fleet: cars from the traffic.
export const plans={
  monas:{line:-8.5,front:[-14.5,14.5],count:640,crowd:[[-14.5,14.5,-6,12],[-50,-14.5,7.6,12],[14.5,50,7.6,12],[33.5,50,-4,7.6],[-50,-33.5,-4,7.6]],
    loop:[0,4.4,10.5,4],gas:[[-7,-1],[8,1],[40,3]],fires:[[-4.5,-5.4],[10.8,-4.8],[-38,1]],
    flanks:[[-50,-33.5,-7.5],[33.5,50,-7.5]],
    trucks:[['truck',38,-13,0],['truck',-38,-13,pi],['cannon',19.5,-12.6,-pi/2],['armour',-19.5,-12.6,-pi/2],['command',5,9.6,pi]],
    jet:[7,0],
    fleet:[['patwal',48,-12,pi],['patwal',-48,-12,0],['ambulance',57,2,pi/2],['patwal',57,-7,pi/2],['patwal',-56,-6,pi/2],['ambulance',-56,3,pi/2],['motoSport',28,-14.5,.4],['motoSport',25.5,-14.5,.4],['motoSport',-26,-14.5,.4]]},
  hi:{line:-19,front:[-9.5,8],count:500,crowd:[[-8.5,8,-16.5,4],[-7,9.5,4,17],[-4,11,17,29]],
    loop:[0,2,5.4,11],gas:[[-2,-10],[2,4]],fires:[[2.6,-16],[-3.6,-15.2],[5,14]],
    flanks:[],
    trucks:[['cannon',-1.8,-23.4,-pi/2],['armour',-6.6,-24.2,-pi/2-.2],['truck',-9.6,-34,-pi/2-.5],['truck',-4.4,-34,-pi/2-.3],['command',1.5,21,pi/2]],
    jet:[0,-7],
    fleet:[['patwal',-14.4,-40.5,-pi/2-.75],['patwal',9.6,-23.6,-pi/2+.2],['ambulance',-8.6,-42,-pi/2-.5],['motoSport',-2.6,-28.6,-pi/2],['motoSport',-4.4,-28.6,-pi/2]]},
  dpr:{line:-1.6,front:[-11.5,11.5],count:740,crowd:[[-11,11,1,14],[-35,35,15.4,26]],
    loop:[0,19.6,25,3.4],gas:[[-5,5],[7,11],[-20,20]],fires:[[-7.5,1.2],[8.6,2],[26,18],[-29,23]],
    flanks:[[15.5,30,-5.5],[-30,-15.5,-5.5]],
    trucks:[['cannon',23,-9.5,-pi/2],['truck',20.5,-22,-pi/2],['truck',26.5,-24,-pi/2],['armour',-23,-10,-pi/2],['truck',-21,-24,-pi/2],['command',-14,17.6,pi]],
    jet:[14,18],
    fleet:[['patwal',26,-14,-pi/2],['ambulance',26.5,-34,-pi/2],['patwal',-20,-15.5,-pi/2],['patwal',20.5,-32,-pi/2],['motoSport',19,-13,-pi/2],['motoSport',19,-15.4,-pi/2],['ambulance',-21,-33.5,-pi/2]]}
};

const inside=([a,b,c,d],x,z)=>x>=a&&x<=b&&z>=c&&z<=d;
// The jet sweeps for nine seconds, then the tank rests for seven.
const jetting=t=>{const u=t%16;return Math.min(ease(u,0,.8),1-ease(u,8.4,9));};
// A canister lands every 30 seconds, in turn at each spot.
const GAS=30;
function cloud(t,i,n){
  const u=((t+8-i*GAS)%(GAS*n)+GAS*n)%(GAS*n);
  return {u,flee:ease(u,1,3)-ease(u,15,20)};
}

function vehicle(k,type,x,z,angle){
  k.actor(g=>{
    const {box,shape,light}=g;
    const wheels=(rows,w,r)=>{for(const u of rows)for(const s of [-1,1]){
      shape(wheel,0x15181b,u,r,s*w,2*r,2*r,.34);shape(wheel,0x8f989c,u,r,s*(w+.15),r,r,.08);}};
    const flash=(u,y)=>{box(dark,u,y,0,.42,.14,1.5);light(0xff2a22,u,y+.13,-.42,.34,.16,.58);light(0x2a7dff,u,y+.13,.42,.34,.16,.58);};
    if(type==='command'){
      // The pickup of the speakers, with towers of loudspeakers.
      box(0xe9e7df,1.75,1.15,0,1.8,1.25,1.8);box(0x1d2935,1.95,1.55,0,1.5,.5,1.84);box(0xe9e7df,2.95,.85,0,.9,.6,1.8);
      box(0xb8342d,-1,.95,0,3.7,.7,1.9);wheels([2.2,-1.7],.86,.37);
      for(const s of [-1,1]){box(dark,-2.4,2.1,s*.55,.7,1.6,.8);for(const y of [1.65,2.35])shape(ball,0x566272,-2.78,y,s*.55,.12,.6,.6);}
      return;
    }
    if(type==='armour'){
      box(navy,0,1.35,0,5.2,1.3,2.3);box(navy,-.4,2.2,0,3.9,.6,2);box(0x10161c,1.62,2.18,0,.1,.34,1.6);
      box(steel,2.75,.95,0,.3,.9,2.4);box(0x10161c,.2,2.2,0,2.6,.26,2.04);
      shape(ball,navy,-.7,2.65,0,1.1,.5,1.1);wheels([1.75,-1.75],1.05,.56);flash(1.1,2.56);
      for(const s of [-1,1])g.text('POLISI',-.3,1.45,s*1.16,2.6,s>0?0:pi,'#29394a');
      return;
    }
    const cannon=type==='cannon';
    box(navy,2.7,1.6,0,1.9,1.9,2.3);box(0x10161c,3.62,1.95,0,.12,.75,2);box(0x10161c,2.95,1.98,0,.9,.62,2.34);
    box(0x23282d,0,.72,0,7.4,.34,2);wheels([2.6,-1.5,-2.65],.98,.5);flash(2.6,2.62);
    for(const s of [-1,1])light(0xfff2c4,3.68,1.05,s*.8,.08,.22,.36);
    if(cannon){
      box(navy,-1,1.95,0,5.2,2.1,2.4);box(0xe5e7e2,-1,1.75,0,5.24,.3,2.44);
      for(const u of [.9,-2.9])box(steel,u,3.05,0,.5,.16,2);
      // Monitor on the roof and a mesh before the windscreen.
      shape(ball,steel,2.3,2.95,0,.75,.6,.75);box(steel,2.95,3.12,0,1.5,.2,.2);
      for(let i=-4;i<=4;i++)box(steel,3.75,1.95,i*.24,.05,.8,.03);
    }else{
      // Troop carrier: benches, a canvas roof and open sides.
      box(navy,-1.1,1.3,0,5.1,.75,2.4);box(0x4b5a4d,-1.1,3.05,0,5.2,.12,2.45);
      for(const u of [1.35,-1.1,-3.55])for(const s of [-1,1])box(steel,u,2.35,s*1.15,.08,1.4,.08);
      for(const s of [-1,1])box(0x6e5a3f,-1.1,1.75,s*.8,4.7,.08,.4);
    }
    for(const s of [-1,1])g.text('POLISI',-1.05,cannon?2.45:1.32,s*1.24,3.4,s>0?0:pi,'#29394a');
  },g=>{g.position.set(x,0,z);g.rotation.y=angle;});
}

export function rally(k,add,site){
  const plan=plans[site.id],{line,front,crowd,loop,gas,fires,jet}=plan;
  // --- the barricade, partly knocked over: barriers, concrete, razor wire.
  const barrier=(x,z,i)=>{
    if(i%5===3){k.box(0xb9b7ae,x,.42,z,1.9,.84,.55);k.box(0xc9402e,x,.68,z+.28,1.7,.2,.02);return;}
    if(i%7===5){k.box(orange,x,.2,z+.7,1.8,.36,.95,.3);return;}
    k.box(orange,x,.5,z,1.85,.62,.42);k.box(ivory,x,.86,z,1.6,.2,.3);k.box(orange,x,.12,z,1.9,.24,.62);
  };
  let n=0;
  for(const [a,b,z] of [[...front,line],...plan.flanks]){
    for(let x=a+.95;x<=b-.8;x+=2,n++)barrier(x,z,n);
    for(let x=a;x<=b;x+=.42)k.shape(coil,0xb8c1c6,x,.44,z+1.35+.06*Math.sin(x*3),1,1,1);
  }
  for(const [type,x,z,angle] of plan.trucks)vehicle(k,type,x,z,angle);
  for(const [x,z] of fires)for(let i=0;i<5;i++)k.shape(tyre,0x17181a,x+.75*Math.cos(i*2.4),.15+.2*(i%3),z+.6*Math.sin(i*2.4),1,1,1);

  // --- police: shields on the barricade, a second rank, the flanks and a reserve.
  const officer=(x,z,heading=-pi/2,shield=false,gesture=0)=>{
    const seed=random(n++,31)*6;
    const p=add(x,z,heading,shield?0:gesture,(p,t)=>{
      // The line gives way a little under the surge.
      p.z=z+(shield?.14*Math.sin(t*1.9+x*.35):0);p.heading=heading+.12*Math.sin(t*.7+seed);
    },false,PROFILE_SATPAM);
    p.tint=0x3d4650;p.guard=true;p.shield=shield;
    return p;
  };
  for(const [a,b,z] of [[...front,line],...plan.flanks])for(let x=a+.3;x<=b-.2;x+=.72){
    officer(x,z-1.15,-pi/2,true);
    if(Math.round(x*3)%2)officer(x+.3,z-2.15,-pi/2,false,UPPER_WORK_GUARD);
  }
  for(const [type,x,z,angle] of plan.trucks)if(type!=='command')for(let i=0;i<5;i++){
    const u=-3.2+i*1.1,v=1.95;
    officer(x+Math.cos(angle)*u+Math.sin(angle)*v,z-Math.sin(angle)*u+Math.cos(angle)*v,-pi/2+.5*(i%2),false,i%2?UPPER_CHAT:UPPER_WORK_GUARD);
  }
  // Two speakers on the command truck.
  const truck=plan.trucks.find(r=>r[0]==='command');
  for(const u of [-.3,-1.3])add(truck[1]+Math.cos(truck[3])*u,truck[2]-Math.sin(truck[3])*u,pi/2,u<-1?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{p.y=1.32;p.lean=.12*Math.sin(t*2.3+u);});

  // --- the crowd
  const [lx,lz,la,lb]=loop,band=1.1/Math.min(la,lb);
  const blocked=(x,z)=>Math.abs(Math.hypot((x-lx)/la,(z-lz)/lb)-1)<band ||
    fires.some(([a,b])=>Math.hypot(x-a,z-b)<1.7) ||
    plan.trucks.some(([,a,b,r])=>{const u=(x-a)*Math.cos(r)-(z-b)*Math.sin(r),v=(x-a)*Math.sin(r)+(z-b)*Math.cos(r);return Math.abs(u)<4&&Math.abs(v)<1.6;});
  const spots=[],area=crowd.reduce((s,[a,b,c,d])=>s+(b-a)*(d-c),0);
  const far=Math.max(...crowd.map(r=>r[3]));
  for(let i=0;spots.length<plan.count&&i<40000;i++){
    let pick=random(i,61)*area,r;
    for(r of crowd){pick-=(r[1]-r[0])*(r[3]-r[2]);if(pick<=0)break;}
    const x=r[0]+random(i,62)*(r[1]-r[0]),z=r[2]+random(i,63)*(r[3]-r[2]);
    // Packed at the barricade, loose at the back.
    const near=1-clamp((z-line)/(far-line),0,1);
    if(blocked(x,z)||random(i,64)>.35+.65*near*near)continue;
    const gap=.62+.45*(1-near)-Math.min(.2,i/90000);
    if(spots.some(p=>Math.hypot(p[0]-x,p[1]-z)<gap))continue;
    spots.push([x,z]);
  }
  const tones=[0xc7342e,0x1f2226,0x1f2226,0xf2efe6,0x2c5aa0,0xd8a126,0x2f7d4f];
  const [w,d]=[site.w-.4,site.d-.4];
  spots.forEach(([x,z],i)=>{
    const a=random(i,71)*2*pi,push=clamp(1-(z-line)/11,0,1),wild=random(i,72);
    const sign=i%19===4,filming=i%13===6;
    const p=add(x,z,pi/2,filming?UPPER_PHONE:wild<.72?UPPER_HAIL_WAVE:UPPER_CHAT,(p,t)=>{
      // Waves roll towards the barricade and break on it.
      const surge=Math.max(0,Math.sin(t*.62+x*.06))**2;
      let dx=.22*Math.sin(t*1.3+a),dz=-push*1.15*surge+.2*Math.cos(t*1.1+a),run=0,away=0;
      for(const [j,[gx,gz]] of gas.entries()){
        const r=Math.hypot(x-gx,z-gz);
        if(r>8)continue;
        const {u,flee}=cloud(t,j,gas.length),far=6.2*(1-r/8.6)*flee,q=r||1;
        dx+=far*(x-gx)/q;dz+=far*(z-gz)/q+far*.35;
        if(far>.05&&(u<3||u>15)){run=u<3?1:-1;away=Math.atan2(-(z-gz)/q-.35,(x-gx)/q);p.distance=1+far;}
      }
      const wet=Math.hypot(x-jet[0]-aim(t),z-jet[1]);
      if(wet<4.5)dz+=2.1*(1-wet/4.5)*jetting(t);
      p.x=clamp(x+dx,-w,w);p.z=clamp(Math.max(z+dz,line+1.9),-d,d);
      p.clip=run?CLIP_JOG:undefined;
      if(!run)p.distance=0;
      p.heading=run?away+(run<0?pi:0):pi/2-(x-(front[0]+front[1])/2)*.018*push+.35*Math.sin(t*.8+a);
      const beat=Math.sin(t*5.4+a);
      p.y=!run&&wild<.4?.26*Math.max(0,beat):0;
      p.lean=.12*Math.sin(t*2.7+a);
      if(!filming)p.weight=.45+.55*Math.max(0,Math.sin(t*3.1+a));
    },false,i%3===0?PROFILE_STUDENT:PROFILE_RESIDENT);
    if(i%5<2)p.tint=tones[Math.floor(random(i,73)*tones.length)];
    p.rank=random(i,74);
    if(sign)placard(k,p,i,a);
  });
  // Runners weave a lap through the crowd.
  const lap=2*pi*Math.sqrt((la*la+lb*lb)/2);
  for(let i=0;i<20;i++){
    const start=i*lap/20+1.4*random(i,81),dir=1,speed=3;
    add(lx,lz,0,i%3?0:UPPER_HAIL_WAVE,(p,t)=>{
      const a=dir*(start+t*speed)/lap*2*pi;
      p.x=lx+la*Math.cos(a);p.z=lz+lb*Math.sin(a);
      p.heading=Math.atan2(-lb*Math.cos(a),-la*Math.sin(a));
      p.distance=20+t*speed;p.clip=CLIP_JOG;
    },false,PROFILE_STUDENT);
  }
  // Banners held by two people behind the first rows, and tall flags.
  const cx=(front[0]+front[1])/2,span=front[1]-front[0];
  ['SUARA RAKYAT','DENGAR KAMI','KEADILAN'].forEach((words,i)=>{
    const x=cx+(i-1)*Math.min(8,span/3),z=line+5+i%2*2.6;
    k.actor(g=>{
      for(const s of [-1,1])g.box(0x8a6239,s*2.5,1.2,0,.06,2.4,.06);
      g.box(ivory,0,1.9,0,5,.84,.03);
      for(const s of [-1,1])g.text(words,0,1.9,s*.03,4.9,s>0?0:pi,['#a52c48','#202a3b','#0f6b66'][i]);
    },(g,t)=>{g.position.set(x+.3*Math.sin(t*.9+i),.75+.16*Math.sin(t*2.4+i),z-.8*Math.max(0,Math.sin(t*.62+x*.06))**2);g.rotation.z=.05*Math.sin(t*1.9+i);});
  });
  for(let i=0;i<9;i++){
    const [x,z]=spots[(i*37+5)%spots.length],color=[0xd3202e,0xffffff,0x1f2226,0x2c5aa0,0xd8a126][i%5];
    k.actor(g=>{
      g.box(0xb9a27a,0,1.7,0,.05,3.4,.05);
      if(i%3===0){g.box(0xd3202e,.85,3.05,0,1.7,.55,.03);g.box(0xffffff,.85,2.5,0,1.7,.55,.03);}
      else g.box(color,.75,2.85,0,1.5,.95,.03);
    },(g,t)=>{g.position.set(x,.9,z);g.rotation.set(.22*Math.sin(t*2.1+i),t*.2+.9*Math.sin(t*1.7+i),.38*Math.sin(t*2.6+i*2));});
  }
  // Litter, lost sandals and trampled boards.
  for(let i=0;i<90;i++){
    const r=crowd[i%crowd.length],x=r[0]+random(i,91)*(r[1]-r[0]),z=r[2]+random(i,92)*(r[3]-r[2]);
    k.box([ivory,0x7db3d8,0xc9a978,0x3c4248][i%4],x,.03,z,.16+.34*random(i,93),.03,.12+.2*random(i,94),random(i,95)*3);
  }
}
const aim=t=>4.5*Math.sin(t*.7);

function placard(k,p,i,phase){
  const color=[0xa52c48,0x007d78,0x514294,0xbd501c][i%4],words=['LAWAN','SUARA KAMI','DENGARKAN','ASPIRASI'][i%4];
  k.actor(g=>{
    g.box(0x966537,0,.05,0,.055,1.42,.055);g.box(color,0,.78,0,1.23,.68,.07);
    for(const s of [-1,1])g.text(words,0,.8,.044*s,1.14,s>0?0:pi,'#'+color.toString(16).padStart(6,'0'));
  },(g,t)=>{
    g.position.set(p.x+.28,p.y+1.88*p.scale+.11*Math.sin(t*3+phase),p.z-.25);
    g.rotation.set(.06*Math.cos(t*2+phase),p.heading-pi/2,.2*Math.sin(t*3+phase));
  });
}

// Helmets, shields, smoke, fire, water and things in the air.
export function turmoil(site,group,people){
  const plan=plans[site.id],m=new THREE.Matrix4(),s=new THREE.Vector3();
  const batch=(name,geo,mat,count)=>{
    const mesh=new THREE.InstancedMesh(geo,mat,count);
    mesh.name=name;mesh.frustumCulled=false;group.add(mesh);
    return mesh;
  };
  const solid=color=>new THREE.MeshLambertMaterial({color}),mist=(color,opacity)=>new THREE.MeshLambertMaterial({color,transparent:true,opacity,depthWrite:false});
  const guards=people.filter(p=>p.guard),shields=guards.filter(p=>p.shield);
  const helmets=batch('Helm',new THREE.SphereGeometry(.5,10,6,0,2*pi,0,pi*.62),solid(0x1b2229),guards.length);
  const boards=batch('Tameng',new THREE.BoxGeometry(.05,1.12,.6),new THREE.MeshLambertMaterial({color:0x5d7486,transparent:true,opacity:.82}),shields.length);
  const PUFFS=15,WHITE=26,DROPS=150,FLAMES=9,THROWN=16;
  const black=batch('Asap ban',ball,mist(0x24262a,.5),plan.fires.length*PUFFS);
  const white=batch('Gas air mata',ball,mist(0xeef0ec,.42),plan.gas.length*WHITE);
  const fire=batch('Api',new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({color:0xff8a1c}),plan.fires.length*FLAMES);
  const water=batch('Semprotan air',ball,mist(0xd9f0fa,.62),DROPS);
  const thrown=batch('Lemparan',new THREE.BoxGeometry(.12,.26,.12),solid(0x9fc4cf),THROWN);
  const put=(mesh,i,x,y,z,a,b=a,c=a)=>mesh.setMatrixAt(i,m.makeScale(a,b,c).setPosition(x,y,z));
  const cannon=plan.trucks.find(r=>r[0]==='cannon'),[,cx,cz,ca]=cannon;
  const nozzle=[cx+3.7*Math.cos(ca),3.12,cz-3.7*Math.sin(ca)],[tx,tz]=plan.jet;
  return t=>{
    for(const [i,p] of guards.entries())put(helmets,i,p.x+.015*Math.cos(p.heading),p.y+1.66*p.scale,p.z,.31,.34,.31);
    for(const [i,p] of shields.entries())
      boards.setMatrixAt(i,m.makeRotationY(p.heading).setPosition(p.x+.42*Math.cos(p.heading),.86,p.z-.42*Math.sin(p.heading)));
    for(const [j,[x,z]] of plan.fires.entries()){
      for(let i=0;i<PUFFS;i++){
        const u=(t/7+i/PUFFS+j*.13)%1,r=(.7+4.2*u)*Math.min(1,(1-u)*4,u*9);
        put(black,j*PUFFS+i,x+5*u*u+.8*Math.sin(i*2.4+t*.3)*u,.8+12*u,z-2.4*u+.8*Math.cos(i*2.4)*u,r);
      }
      for(let i=0;i<FLAMES;i++){
        const a=i*2.4,h=.7+.55*Math.sin(t*(8+i%4)+i*1.7);
        put(fire,j*FLAMES+i,x+.55*Math.cos(a)*(i/FLAMES+.2),.45+h*.45,z+.55*Math.sin(a)*(i/FLAMES+.2),.42,Math.max(.2,h*1.35),.42);
      }
    }
    for(const [j,[x,z]] of plan.gas.entries()){
      const {u}=cloud(t,j,plan.gas.length),life=ease(u,.6,4)*(1-ease(u,13,21));
      for(let i=0;i<WHITE;i++){
        const v=(t/9+i/WHITE)%1,a=i*2.4+.2*t,r=life*(1+2.7*v)*Math.min(1,(1-v)*4,v*8);
        put(white,j*WHITE+i,x+(.6+4.2*v)*Math.cos(a)*(i%5+1)/5+1.6*v,.5+2.7*v,z+(.6+4.2*v)*Math.sin(a)*(i%5+1)/5,Math.max(r,.001),Math.max(r*.72,.001),Math.max(r,.001));
      }
    }
    const power=jetting(t),gx=tx+aim(t);
    for(let i=0;i<DROPS;i++){
      const u=(t*1.15+i/DROPS)%1,splash=i%5===0,r=power*(splash?.35+1.1*u:.1+.3*u);
      const x=nozzle[0]+(gx-nozzle[0])*u,z=nozzle[2]+(tz-nozzle[2])*u;
      put(water,i,splash?gx+2*Math.cos(i)*u:x,splash?.3+.9*u:nozzle[1]*(1-u)+.3+7*u*(1-u),splash?tz+2*Math.sin(i)*u:z,Math.max(r,.001));
    }
    for(let i=0;i<THROWN;i++){
      const T=3+random(i,41)*3,k=Math.floor(t/T+i*.37),u=(t/T+i*.37)%1*T/1.5,n=i*97+k%50;
      const x=plan.front[0]+random(n,42)*(plan.front[1]-plan.front[0]),z=plan.line+4+5*random(n,43),far=6.2+3*random(n,44);
      const y=u<1?1.8*(1-u)+9*u*(1-u)*1.4:.1;
      m.makeRotationFromEuler(new THREE.Euler(u<1?t*9+i:1.5,i,u<1?t*7:0)).setPosition(x+(random(n,45)-.5)*3*Math.min(1,u),y,z-far*Math.min(1,u));
      thrown.setMatrixAt(i,m);
    }
    for(const mesh of [helmets,boards,black,white,fire,water,thrown])mesh.instanceMatrix.needsUpdate=true;
  };
}
