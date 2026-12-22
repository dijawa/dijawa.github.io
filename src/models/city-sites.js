import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { tmiiSites } from './tmii.js';

const white=0xf5f0e6,blue=0x35677d,steel=0x3d5058,brick=0xaa4934,wood=0x895137,gold=0xffc675;
const pi=Math.PI,drum=new THREE.CylinderGeometry(.5,.5,1,32);
const hip=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
const dome=new THREE.SphereGeometry(.5,24,10,0,2*pi,0,pi/2);
const orb=new THREE.SphereGeometry(.5,32,18);
const arch=new THREE.CircleGeometry(.5,9,0,pi);
const smallDome=new THREE.SphereGeometry(.5,10,4,0,2*pi,0,pi/2);
const lantern=new THREE.SphereGeometry(.5,9,6);
const bsd='Tangerang Selatan dan BSD',tng='Tangerang',jkt='Jakarta',bog='Bogor',dep='Depok',bks='Bekasi';

// Bearings face the public approach. Heights in metres include the podium,
// except where a tower has its own mapped perimeter.
const schemes=[
  [bsd,'tera','TerasKota BSD','TERASKOTA',20,-91,0xd4b399,0xb84429,'terrace'],
  [bsd,'itc','ITC BSD','ITC BSD',16,166,0xf4d8a5,0xc53d32,'arcade'],
  [bsd,'plazaBsd','BSD Plaza','BSD PLAZA',13,87,0xf2e4cd,0x297a80,'band'],
  [bsd,'eastvara','Eastvara BSD','EASTVARA',9,180,0xead5bc,wood,'walkway'],
  [bsd,'ararasa','Ararasa BSD','ARARASA',11,163,0xb6754f,0x493531,'dining'],
  [bsd,'prasmul','Universitas Prasetiya Mulya · Kampus BSD','PRASETIYA MULYA',16,-95,0xdecbbb,0x174d68,'screen','campus'],
  [bsd,'atma','Universitas Katolik Indonesia Atma Jaya · BSD','ATMA JAYA',33,162,0xe1d8cc,0xb45839,'screen','campus'],
  [bsd,'intermoda','Pasar Modern Intermoda BSD · Cisauk','PASAR MODERN',10,0,0xe8d7af,0x317468,'market','market'],
  [bsd,'trembesi','Trembesi Hotel BSD','TREMBESI',110,-90,0x748689,0x714f39,'hotel','hotel'],
  [bsd,'zuri','Grand Zuri BSD City','GRAND ZURI',15,-90,0xf3debd,0x924326,'hotel','hotel'],
  [bsd,'sapphire','Sapphire Sky Hotel & Conference','SAPPHIRE SKY',26,2,0xe4e4dc,0x215677,'hotel','hotel'],

  [tng,'alsut','Mall @ Alam Sutera','MALL @ ALAM SUTERA',23,28,0xdedcce,0x8f4937,'wave'],
  [tng,'carstensz','Carstensz Mall · Gading Serpong','CARSTENSZ',33,-85,0xd0b995,steel,'terrace'],
  [tng,'jpoMall','Jakarta Premium Outlets','JAKARTA PREMIUM OUTLETS',11,9,0xf1e8d8,0x534a40,'outlet'],
  [tng,'episode','Episode Gading Serpong','EPISODE',54,71,0x897065,0x492f24,'hotel','hotel'],
  [tng,'jhl','JHL Solitaire Hotel · Gading Serpong','JHL SOLITAIRE',15,57,0xbcb9af,0x614c3b,'solitaire','hotel'],
  [tng,'tangcity','Tangerang City Mall · Tangcity','TANGCITY',22,178,0xdac2a7,0xac442e,'screen'],
  [tng,'bentengHeritage','Museum Benteng Heritage','BENTENG HERITAGE',8,88,0xe5d0ac,0x922928,'lantern','culture'],
  [tng,'broadway','Broadway Alam Sutera · Flavor Bliss','BROADWAY',8,76,0xaf6447,steel,'brick'],
  [tng,'sdc','Scientia Digital Center','SCIENTIA DIGITAL CENTER',15,74,0xc3c9cd,0x306596,'band'],

  [jkt,'centralPik','Central Market PIK','CENTRAL MARKET',11,-46,0xe0c5a1,0x406048,'garden'],
  [jkt,'puri','Lippo Mall Puri 2','LIPPO MALL PURI',24,-90,0xd9cbbb,0x947348,'screen'],
  [jkt,'puriOne','Lippo Mall Puri 1','LIPPO MALL PURI',23,-90,0xe9dfd0,0x947348,'band'],
  [jkt,'moi','Mall of Indonesia · Kelapa Gading','MALL OF INDONESIA',30,154,0xf6dec1,0x925044,'arcade'],
  [jkt,'emporium','Emporium Pluit Mall','EMPORIUM PLUIT',23,88,0xf2ddba,0x763942,'wave'],
  [jkt,'blokm','Blok M Square','BLOK M SQUARE',26,175,0xe9d9b2,0xb74d38,'arcade'],
  [jkt,'spark','Senayan Park · SPARK','SENAYAN PARK',15,12,0xdad7ca,0x725a45,'garden'],
  [jkt,'macan','Museum MACAN · AKR Tower','MUSEUM MACAN',110,175,0x527688,steel,'hotel','office'],
  [jkt,'transport','Museum Transportasi · TMII','MUSEUM TRANSPORTASI',12,180,0xf4e6c9,0x34637b,'rail','culture'],
  [jkt,'setu','Setu Babakan · Museum Betawi','MUSEUM BETAWI',10,-47,0xf7edce,0x43734b,'heritage','culture'],
  [jkt,'glodok','Glodok · Petak Enam dan kuliner','PETAK ENAM',10,57,0xdeb68c,0x982925,'lantern','market'],
  [jkt,'bySea','By The Sea · Golf Island PIK 1','BY THE SEA',7,-10,0xe2d0b8,0x477570,'dining'],

  [bog,'royal','Royal Safari Garden · Cisarua','ROYAL SAFARI GARDEN',12,0,0xdbb784,0x65523a,'heritage','hotel'],
  [bog,'zoologi','Museum Zoologi Bogor','MUSEUM ZOOLOGI',8,45,0xf0ead6,0x496359,'heritage','culture'],
  [bog,'btm','Bogor Trade Mall · BTM','BTM',23,45,0xead9bc,0xb65231,'band'],
  [bog,'boxies','Boxies 123 Mall','BOXIES 123',18,98,0xafb5b4,0xc85e28,'boxes'],
  [bog,'keboen','Lippo Plaza Keboen Raya Bogor','LIPPO PLAZA',18,-75,0xf1e7d4,0x766045,'terrace'],
  [bog,'kotaWisata','Living World Kota Wisata','LIVING WORLD',19,-73,0xe3d4bf,0x426747,'garden'],
  [bog,'aeonSentul','AEON Mall Sentul City','AEON MALL',22,-4,0xf1eae9,0xb42a75,'wave'],
  [bog,'bellanova','Bellanova Country Mall · Sentul','BELLANOVA',14,150,0xe4c6a3,0x794636,'arcade'],
  [bog,'alanaSentul','The Alana Hotel · Sentul City','THE ALANA',30,28,0xcdbcac,0x6a5444,'hotel','hotel'],

  [dep,'pesona','Pesona Square Depok','PESONA SQUARE',22,179,0xe5dcca,0x96573d,'wave'],
  [dep,'sawangan','The Park Sawangan','THE PARK',20,171,0xe7d7be,0x5a6f42,'garden'],
  [dep,'dmall',"D'Mall Depok · Margonda",'D’MALL',17,69,0xd7e0dc,0x287e90,'boxes'],
  [dep,'bellevue','Cinere Bellevue Mall','CINERE BELLEVUE',20,14,0xede0c8,0x644a34,'twin'],
  [dep,'thohir','Masjid At-Thohir · Tapos','AT-THOHIR',10,63,0xf9f8ef,0x847454,'mosque','culture'],
  [dep,'gdc','Grand Depok City · Pertokoan dan perumahan','GRAND DEPOK CITY',9,24,0xf4e7d0,0x427158,'dining','market'],

  [bks,'mega','Mega Bekasi Hypermall','MEGA BEKASI',19,-103,0xe6cd9e,0xae5033,'boxes'],
  [bks,'cyber','Bekasi Cyber Park','BEKASI CYBER PARK',19,12,0xdde2e1,0x275d8e,'screen'],
  [bks,'lwGrand','Living World Grand Wisata Tambun','LIVING WORLD',17,-169,0xe4c9a9,0x4b653a,'garden'],
  [bks,'transPark','Trans Park Mall Juanda Bekasi','TRANS PARK',19,137,0xede7d9,0x8d373a,'wave'],
  [bks,'lagoon','Lagoon Avenue Bekasi','LAGOON AVENUE',14,112,0xe0ded2,0x356474,'terrace'],
  [bks,'lippoCik','Mall Lippo Cikarang','MAL LIPPO CIKARANG',14,46,0xefe3c9,0x995239,'arcade'],
  [bks,'hollywood','Hollywood Junction · Jababeka','HOLLYWOOD JUNCTION',9,-23,0xdc9e65,0x7f3028,'dining'],
  [bks,'livingJab','Living Plaza Jababeka · Cikarang','LIVING PLAZA',13,0,0xe3ded0,0xb63626,'boxes'],
  [bks,'president','President University · Kota Jababeka','PRESIDENT UNIVERSITY',18,172,0xeee2be,0x254e70,'screen','campus'],
  [bks,'javaPalace','Java Palace Hotel · Jababeka','JAVA PALACE',37,0,0xe6d9c6,0x69553c,'hotel','hotel']
];

function solitaire(k){
  // The long axis of the ovoid follows the podium. Each floor intersects
  // the ellipsoid at a different radius, including the narrowing crown.
  k.shape(orb,0x466576,0,32,-10,66,47,29);
  for(let i=0;i<=11;i++){
    const y=16+3.5*i,r=Math.sqrt(1-((y-32)/23.5)**2);
    k.shape(drum,i%3?0xd7bd91:white,0,y,-10,66*r+1,.58,29*r+1);
    if(i%3===0)k.m.shape(drum,0xeeb978,0,y,-10,66*r+1.2,.19,29*r+1.2,0,false,true);
  }
  if(!k.detail)return;
  for(let j=0;j<32;j++){
    const a=j*pi/16;
    const point=y=>{
      const r=Math.sqrt(1-((y-32)/23.5)**2);
      return [33.4*r*Math.cos(a),y,-10+14.9*r*Math.sin(a)];
    };
    for(let y=16;y<54;y+=3.5)k.beam(0xe9c58b,point(y),point(y+3.5),.14);
  }
}

function mosque(k){
  for(const [x,z,r] of [[-6,0,19],[-20,0,9],[8,0,9],[-6,14,8],[-6,-14,8]]){
    k.shape(drum,white,x,10+r*.13,z,r,r*.27,r);
    k.m.shape(drum,0xffcf8a,x,10+r*.25,z,r+.24,.23,r+.24,0,false,true);
    k.shape(dome,0xfffef9,x,10+r*.26,z,r,r*1.07,r);
    k.light(gold,x,10+r*.83,z,.32,1.7,.32);
  }
  for(const s of [-1,1]){
    for(const x of [-26,-21,-16,-11,0,5])k.shape(smallDome,white,x,10,s*14,4.6,5.4,4.6);
    for(const x of [-26,-21,-16,5,10,15])k.shape(smallDome,white,x,10,s*8,4.6,5.4,4.6);
    for(const v of [-16,16]){
      const x=-6+24*s;
      k.shape(drum,white,x,5,v,6,10,6);
      k.shape(drum,white,x,17,v,3.3,34,3.3);
      for(const h of [21,29,34]){
        k.shape(drum,0xe1dace,x,h,v,4.8,1.3,4.8);
        k.light(gold,x,h-.8,v,3.5,.28,3.5);
      }
      k.shape(dome,white,x,35,v,4.3,7,4.3);
      k.light(gold,x,39,v,.31,2,.31);
    }
  }
}

export function facade(k,p,h,style,accent,edges,skylight=true){
  const {w,d}=p;
  if(style==='walkway'){
    k.box(0xdacab1,0,.26,0,114,.51,6);
    for(let j=-5;j<=5;j++){
      k.box(0x719798,j*9,h+.14,0,8,.27,4);
      for(const s of [-1,1]){
        k.box(wood,j*9,1.04,s*3,4,.55,1);
        k.box(0x58814a,j*9,1.56,s*3,4,.74,.97);
      }
    }
    return;
  }
  if(style==='solitaire')return solitaire(k);
  if(style==='mosque')return mosque(k);
  if(style==='twin')for(const x of [-28,28]){
    k.building(x,-6,23,64,75,0xeadac4,null,0,h);
    for(const a of [-1,1]){
      k.box(blue,x+a*11.5,h+37,-6,.32,72,61);
      for(let i=1;i<22;i+=k.detail?1:3)k.box(white,x+a*11.5,h+i*3.4,-6,1.9,.46,64);
    }
  }
  if(['lantern','heritage'].includes(style)){
    k.shape(hip,style==='lantern'?steel:brick,0,h+3,0,w+1.4,6.5,d+1.4);
    if(style==='lantern')for(const s of [-1,1])
      k.beam(brick,[0,h+6,0],[s*w*.46,h+7.5,0],.39);
  }
  if(style==='rail'){
    for(const x of [-43,-15,15,43])k.shape(hip,brick,x,h+4,-18,31,8,35);
    k.box(steel,0,.6,-43,67,.4,3.5);
    for(let i=-1;i<=1;i++){
      k.box(i?0xb63f29:steel,i*18,2.6,-43,17,3.5,3.4);
      k.box(white,i*18,4.5,-43,17,.4,3.5);
      if(k.detail)for(let j=-4;j<=4;j++)k.box(blue,i*18+j*1.75,3,-43,1.5,1.4,3.6);
    }
  }
  if(style==='market')for(let j=-2;j<=2;j++){
    k.shape(hip,0x778b90,j*w/5,h+2,0,w/5,4,d);
    k.box(white,j*w/5,h+4,0,3,1,d*.84);
  }
  if(style==='hotel'&&p.mask(0,0)){
    k.box(steel,0,h+1.8,0,w*.43,3.6,d*.36);
    k.box(0x429fac,w*.31,h+.3,0,w*.16,.6,d*.5);
  }
  if(['arcade','wave','band','boxes','screen','terrace'].includes(style)&&p.mask(0,0)){
    const span=Math.min(d*.34,29);
    if(skylight)k.shape(dome,0x7999a5,0,h,0,w*.43,9,span);
    if(k.detail){
      // Ribs follow the outline of the dome as it narrows towards both ends.
      if(skylight)for(let j=-3;j<=3;j++){
        const t=Math.sqrt(1-(j*.055/.215)**2);
        k.shape(dome,white,j*w*.055,h,0,.5,9.3*t,span*t+.4);
      }
      for(const s of [-1,1])for(let j=-2;j<=2;j++){
        const x=w*s*.34,z=j*6;
        if(!p.mask(x-5,z-3)||!p.mask(x+5,z+3))continue;
        k.box(steel,x,h+.42,z,9,.84,5);
        for(const a of [-2,2]){
          k.box(0xdddcd5,x+a,h+1.6,z,3.7,1.7,3.7);
          k.shape(drum,steel,x+a,h+2.5,z,2.7,.22,2.7);
        }
      }
    }
  }
  edges(p.paths[0],(a,b,len,x,z,yaw)=>{
    if(len<7)return;
    const face=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    if(!k.detail){
      face(accent,0,h-.55,.42,len,1.1,1.22);
      return;
    }
    const n=Math.ceil(len/(style==='hotel'?4:7));
    if(style==='wave'||style==='screen'||style==='boxes'){
      for(let i=0;i<n;i++){
        const u=len*((i+.5)/n-.5),bend=Math.cos((x+z+u)*.12);
        if(style==='boxes')face([accent,steel,white,0xd39b52][i%4],u,h*.68,1,len/n-.25,h*(.46+.12*bend),1.8);
        else face(i%4?accent:white,u,h*.66,1.45+(.86*bend),style==='wave'?len/n-.14:.78,h*.58,1.9);
      }
    }else if(style==='hotel'){
      face(accent,0,h*.53,.4,Math.min(6,len*.26),h*.94,1);
      for(let i=0;i<n;i++)face(accent,(i/n-.5)*len,h*.52,.62,.28,h*.94,1.1);
    }else if(style==='arcade'||style==='outlet'){
      for(let i=0;i<n;i++){
        const u=len*((i+.5)/n-.5);
        face(white,u,h*.64,1,len/n-.16,h*.57,1.7);
        face(blue,u,h*.55,1.9,len/n*.65,h*.35,.28);
        k.shape(arch,blue,x+u*Math.cos(yaw)+2.04*Math.sin(yaw),h*.725,
          z-u*Math.sin(yaw)+2.04*Math.cos(yaw),len/n*.65,4,1,yaw);
      }
    }else if(style==='brick'||style==='dining'||style==='lantern'||style==='heritage'){
      face(accent,0,4.1,1.15,len,.32,2.6);
      for(let i=0;i<n;i++){
        const u=len*((i+.5)/n-.5);
        face(wood,u,2,2.2,.23,4,.23);
        if(style==='lantern'){
          k.shape(lantern,0xd13628,x+u*Math.cos(yaw)+2.9*Math.sin(yaw),3.6,
            z-u*Math.sin(yaw)+2.9*Math.cos(yaw),1.2,1.5,1.2);
          lit(gold,u,2.8,2.9,.14,.46,.14);
        }else{
          face(i%2?white:accent,u,3.4,1.4,len/n*.85,.46,2.9);
          face(wood,u,1,3.1,2,.18,.91);
          face(steel,u,.51,3.1,.12,1,.12);
        }
      }
    }else{
      const levels=style==='terrace'||style==='garden'?3:2;
      for(let i=1;i<=levels;i++){
        const y=h*i/levels;
        face(i===levels?accent:white,0,y,.85,len+.2,.63,2.3);
        if(style==='terrace'||style==='garden')face(0x577547,0,y+.55,1.38,len,.72,.78);
      }
    }
    lit(gold,0,h-.58,1.23,len,.16,.18);
  });
}

export function citySites(building,edges,roofGarden){
  for(const [region,id,name,title,h,bearing,paint,accent,style,kind='mall'] of schemes){
    const extra=({solitaire:43,twin:79,mosque:31})[style]??9;
    const [, ,angle,w,d]=footprints[id];
    const zoom=Math.max(86,w*1.19,d*1.36,(h+extra)*1.8);
    const side=Math.sin(bearing*pi/180-angle)<0?-1:1;
    // Look across the river to avoid the high rise south of the mosque.
    const portrait=id==='thohir'?[164,119,46]:id==='eastvara'?[535,10,53]:
      [Math.max(zoom*1.22,2.85*d,1.92*w),angle*180/pi+side*79,37];
    building(region,id,name,kind,title,paint,accent,h,bearing*pi/180,{
      extra,secondary:true,open:style==='walkway',compact:id==='eastvara'||id==='bentengHeritage',
      roof:style==='garden'?0x818e70:style==='walkway'?0xf1e4d0:0xa5a7a3,
      camera:{zoom:id==='eastvara'?260:zoom,pitch:h>40||id==='tera'||id==='jhl'?28:39,portrait},
      draw(k,p,h,entry){
        if(style==='garden')roofGarden(k,p,h);
        facade(k,p,h,style,accent,edges);
        if(id==='tera'){
          const {x,z,yaw}=entry,front=k.frame(x,z,yaw);
          front(steel,0,14,1.6,42,11,3.3);
          front(blue,0,14,3.4,39,10,.42);
          for(let j=-8;j<=8;j++)front(white,j*2.4,14,3.8,.18,10,.32);
          front(accent,0,18,4.1,28,4.8,.6);
          k.text('TERASKOTA',x+4.48*Math.sin(yaw),18,z+4.48*Math.cos(yaw),27,yaw,'#b84429');
          for(const s of [-1,1])for(let j=0;j<3;j++){
            front(wood,s*26,5+j*5,1,10,.8,4.4);
            k.frame(x,z,yaw,true)(gold,s*26,4.6+j*5,3.21,10,.19,.22);
          }
        }
      }
    });
  }

  // Additional wings are independently culled and keep their own masks.
  for(const [region,id,h,kind,paint,accent] of [
    [bsd,'prasmulNorth',14,'campus',0xebd6c4,0x1d5265],
    [bsd,'prasmulTower',37,'campus',0xc5c7bf,0x1d5265],
    [bsd,'atmaEast',14,'campus',0xe4cebc,brick],
    [bsd,'zuriWing',23,'hotel',0xefd2ab,brick],
    [tng,'tangWest',22,'mall',0xdac2a7,brick],
    [tng,'tangSouth',19,'mall',0xdfcdba,brick],
    [jkt,'setuHall',8,'culture',white,0x43633b],
    [bks,'presidentNorth',14,'campus',0xeee2be,blue],
    [bks,'presidentEast',11,'campus',0xeee2be,blue],
    [bks,'presidentSouth',10,'campus',0xeee2be,blue]
  ])building(region,id,'',kind,'',paint,accent,h);

  for(const [region,prefix,kind,paint,accent] of [
    [bsd,'eastWing','mall',0xedd7bc,wood],[jkt,'seaShop','mall',white,0x3a605b],
    [bsd,'navaTower','apartments',0xd9d4bd,0x73624a],[bsd,'navaHome','house',0xece2d6,steel],
    [dep,'gdcHome','house',0xead6bd,brick],[tng,'carTower','apartments',0xc6c4bc,steel],
    [bks,'meikEast','apartments',0xd3cbc2,0x7b6049],[tng,'tokyo','apartments',0xefe3d2,0x6e7883],
    [bog,'resortWing','house',0xe4c69b,wood],[jkt,'golfRow','house',0xe9ddc7,0x60534d]
  ]){
    for(const id of Object.keys(footprints).filter(n=>n.startsWith(prefix))){
      const name=id==='tokyo0'?'Tokyo Riverside · PIK 2':'';
      const h=prefix==='golfRow'?11:footprints[id][5];
      building(region,id,name,kind,'',paint,accent,h,0,{
        extra:6,secondary:kind!=='apartments',camera:name?{zoom:406,pitch:42}:{},
        draw(k,p){
          if(prefix==='golfRow'){
            const n=Math.round(p.w/7),span=p.w/n;
            for(let i=0;i<n;i++){
              const x=span*(i+.5)-p.w/2;
              k.shape(hip,i%3?accent:steel,x,h+1.6,0,span,3.4,p.d+.5);
              for(const s of [-1,1]){
                k.box(i%2?white:wood,x-span/2,h/2,s*p.d/2,.52,h,.85);
                if(k.detail)k.box(white,x,4,s*p.d/2,span,.41,2);
              }
            }
          }else if(kind==='house')k.shape(hip,accent,0,h+2.4,0,p.w+1,5,p.d+1);
          if(kind==='mall'){
            facade(k,p,h,'dining',accent,edges);
            if(p.mask(0,0)){
              k.shape(hip,accent,0,h+1.3,0,p.w*.81,2.8,p.d*.83);
              if(k.detail)for(const side of [-1,1])k.tree(side*p.w*.36,p.d*.5+3,7);
            }
          }
          if(kind==='apartments'&&p.mask(0,0))k.box(steel,0,h+2,0,p.w*.51,4,p.d*.4);
        }
      });
    }
  }
  tmiiSites(building);
}
