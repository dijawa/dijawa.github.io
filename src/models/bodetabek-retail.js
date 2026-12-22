import * as THREE from 'three';
import { block, catalog } from './jakarta-sites.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf5f1e7,steel=0x46545c,gold=0xffcb7d,wood=0x8a6242;
const vault=new THREE.CylinderGeometry(.5,.5,1,14,1,false,0,pi).rotateZ(pi/2);
const drum=new THREE.CylinderGeometry(.5,.5,1,16);
const leaf=new THREE.IcosahedronGeometry(.5,0);
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const tng='Tangerang',tgs='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';

// id, name on the map, sign, height, approach bearing, cladding, accent, facade, then the roof light
const malls=[
  [tng,['malRangkas','Rangkasbitung Indah Plaza','INDAH PLAZA',14,-101,0xf0e3c8,0xb6452f,'band'],'saw'],
  [tng,['malRobinson','Robinson Plaza Tangerang','ROBINSON',18,83,0xefe6d6,0xc2342f,'screen'],'none'],
  [tng,['malBarn','The Barn · Gading Serpong','THE BARN',9,-150,0xb5573b,0x5b3d2c,'brick'],'none'],
  [tgs,['malBsdSquare','BSD Square','BSD SQUARE',11,179,0xe6dccb,0x35677d,'terrace'],'none'],
  [tgs,['malOrange','Orange Groves · Alam Sutera','ORANGE GROVES',9,180,0xf1e2c8,0xe07a2a,'dining'],'none'],
  [tgs,['malParadise','Paradise Walk Serpong','PARADISE WALK',12,179,0xeadbc2,0x4f7f52,'garden'],'none'],
  [tng,['malOneDistrict','One District · Puri','ONE DISTRICT',14,-48,0xd9d5cb,0x3c4c57,'boxes'],'none'],
  [tng,['malRamayanaCld','Ramayana Ciledug','RAMAYANA',18,-2,0xf2e7d0,0xd4502a,'arcade'],'lantern'],
  [tgs,['malHype','Marchand! Hype Station · Bintaro','HYPE STATION',15,-85,0x3e464b,0xe8b32f,'boxes'],'none'],
  [bog,['malParung','Ramayana Mall Parung','RAMAYANA',15,-95,0xf3ead6,0xc93a2d,'band'],'dome'],
  [tgs,['malCiputat','Plaza Ciputat','PLAZA CIPUTAT',16,-95,0xefe2c6,0x2f7a68,'band'],'saw'],
  [tgs,['malMegaCiputat','Mega Mall Ciputat','MEGA MALL',16,1,0xe9e2d2,0x2f63a4,'screen'],'none'],
  [dep,['malCinere','Mall Cinere','MALL CINERE',18,103,0xeee0c4,0x9a4a35,'arcade'],'dome'],
  [bog,['malBogorSquare','Bogor Square','BOGOR SQUARE',16,-27,0xe8e4d8,0x2f8a7a,'wave'],'lantern'],
  [bog,['malIndahPlaza','Bogor Indah Plaza','INDAH PLAZA',16,-104,0xf0e4c9,0xb23b46,'band'],'saw'],
  [bog,['malJambuDua','Plaza Jambu Dua','PLAZA JAMBU DUA',22,167,0xefe0c4,0x3a7f4a,'arcade'],'dome'],
  [dep,['malDepokJaya','Pusat Perbelanjaan Depok Jaya · Pasar Depok Jaya','DEPOK JAYA',11,98,0xf0e6cf,0x2d6fa3,'outlet'],'none'],
  [dep,['malSaladin','Saladin Squares','SALADIN SQUARE',19,-119,0xe6d9c0,0x8a4d34,'arcade'],'none'],
  [dep,['malCimanggis','Grand Cimanggis Mall','GRAND CIMANGGIS',14,93,0xe9e3d6,0xc4442f,'boxes'],'saw'],
  [bog,['malRamayanaCbn','Ramayana Cibinong','RAMAYANA',18,-136,0xf2e7d0,0xd4502a,'screen'],'lantern'],
  [bks,['malPondokGede','Pondok Gede Plaza','PONDOK GEDE PLAZA',15,-90,0xeee2ca,0x7a4f8c,'band'],'none'],
  [bks,['malPondokGede2','Plaza Pondok Gede 2','PONDOK GEDE 2',18,-91,0xeadcc0,0x2f7fa0,'wave'],'dome'],
  [bks,['malRamayanaPg','Ramayana Department Store · Pondok Gede','RAMAYANA',17,2,0xf3ead6,0xc93a2d,'arcade'],'saw'],
  [bog,['malCileungsi','Cileungsi Trade Center','CILEUNGSI TC',15,-85,0xefe4cb,0x2b62a0,'outlet'],'none'],
  [bks,['malGavenue','GAVEnue · Kalimalang','GAVENUE',12,173,0xd9cdbb,0x54443a,'terrace'],'none'],
  [bks,['malRamayanaBks','Ramayana · Bekasi Timur','RAMAYANA',18,-31,0xf2e7d0,0xd4502a,'band'],'lantern'],
  [bog,['malCitraIndah','Citra Indah Square · Jonggol','CITRA INDAH',9,175,0xf1e3c6,0x2f7f9a,'dining'],'none'],
  [bks,['malTambun','Plaza Metropolitan Tambun','PLAZA METROPOLITAN',16,163,0xe9e6d9,0x31647e,'wave'],'dome'],
  [bks,['malMillenia','Millenia Hub · Cikarang','MILLENIA HUB',13,-172,0xe4e6e3,0x2c7d8f,'screen'],'barrel'],
  [bks,['malMaxxbox','Maxxbox · Lippo Cikarang','MAXXBOX',13,-80,0xe5e2da,0xd64a2c,'boxes'],'none'],
  [tgs,['malTradeBintaro','Bintaro Trade Center','BINTARO TC',18,-170,0xece3d0,0x2f6f9d,'band'],'barrel'],
  [bks,['malCiputraCbb','Mal Ciputra Cibubur · Hotel Ciputra Cibubur','MAL CIPUTRA',22,180,0xe9dccb,0x9c3f4c,'arcade'],'none'],
  [bks,['malCitraGran','Mall Citra Gran · Cibubur','CITRA GRAN',18,179,0xefe3cc,0x3f7f58,'terrace'],'lantern']
];

const covered=(p,x,z,a,b)=>[-1,1].every(s=>[-1,1].every(t=>p.mask(x+s*a,z+t*b)));
const features={
  malBarn(k,p,h){
    for(const i of [-1,0,1]){
      const x=i*p.w*.31,w=p.w*.29,d=p.d*.9;
      k.shape(gable,i?0x5f6a6e:0x74402e,x,h,0,d,8.4,w,pi/2);
      k.box(white,x,h+8.2,0,.8,.6,d+.6);
      if(!k.detail)continue;
      for(const s of [-1,1])k.light(gold,x,h+3,s*(d/2+.06),3,3,.12);
    }
  },
  malOrange(k,p,h){
    for(const x of [-8,8])if(p.mask(x,0)){
      k.shape(hip,0xc9682a,x,h+2.2,0,15,4.4,18);
      k.box(white,x,h+4.4,0,2,.8,3);
    }
  },
  malHype(k,p,h){
    // Painted containers stacked around the roof deck.
    for(const [i,c] of [0xe8b32f,0xd3482f,0x2f8a9a,0xe8b32f,0x4a9a5a].entries()){
      const x=(i-2)*10,z=i%2?3:-5;
      if(!covered(p,x,z,5,3))continue;
      k.box(c,x,h+1.4,z,9.4,2.8,2.9);
      if(i%2)k.box(0xd3482f,x+2,h+4.1,z,9.4,2.6,2.9);
      if(k.detail)for(let j=-3;j<=3;j++)k.box(white,x+j*1.2,h+1.4,z+1.5,.16,2.5,.14);
    }
  },
  malCinere(k,p,h){
    for(const s of [-1,1])if(p.mask(s*p.w*.4,0))k.box(0x9a4a35,s*p.w*.4,h+1.6,0,6,3.2,p.d*.7);
  },
  malMaxxbox(k,p,h){
    const colors=[0xd64a2c,0xf0b03a,0x2f86a8,0x5a9a4c];
    let n=0;
    for(let x=-85;x<=85;x+=34)for(let z=-51;z<=51;z+=34){
      if(!covered(p,x,z,11,11))continue;
      k.box(colors[n++%4],x,h+1.5,z,20,3,20);
      k.box(0x8fb0ba,x,h+3.2,z,13,.5,13);
    }
  },
  malCileungsi:strips, malDepokJaya:strips,
  malBsdSquare:decks, malParadise:decks, malGavenue:decks, malRobinson:decks, malSaladin:decks,
  malCitraIndah(k,p,h){
    roof(k,p,h,{step:18,kind:'gable',tin:[0xb0644a,0xa3573f],rise:3.6,inset:7});
  },
  malMillenia(k,p,h){
    for(const s of [-1,1])if(covered(p,s*34,0,6,14))k.box(0x2c7d8f,s*34,h+1.8,0,11,3.6,28);
  },
  malCiputraCbb(k,p,h){
    // The hotel slab rises from the rear half of the podium.
    block(k,8,-14,62,20,36,0xefe4d6,h);
    for(let y=h+4;y<h+36;y+=k.detail?4:12)k.box(0x9c3f4c,8,y,-14,62.6,.5,20.8);
    k.box(0x9c3f4c,8,h+37.4,-14,34,2.8,12);
    k.box(steel,8,h+.4,6,40,.8,14);
    k.box(0x429fac,8,h+1,6,22,.4,8);
    for(const [z,yaw] of [[-24.7,pi],[-3.3,0]])k.text('HOTEL CIPUTRA',8,h+31,z,34,yaw,'#9c3f4c');
  }
};
// Low lines of rooftop louvres for the trade centres.
function strips(k,p,h){
  roof(k,p,h,{step:11,kind:'gable',tin:0x9fb0b4,rise:2.2,inset:3});
}

// Planters, pergolas and rooflights wherever a narrow plan leaves room.
function decks(k,p,h){
  let n=0;
  for(let x=-Math.floor(p.w/28)*14;x<p.w/2;x+=14)for(let z=-Math.floor(p.d/28)*14;z<p.d/2;z+=14){
    if(Math.abs(x)>p.w*.27&&Math.abs(x)<p.w*.42||!covered(p,x,z,5.5,5.5))continue;
    const i=n++%3;
    if(i===0){
      k.box(0x7f9a55,x,h+.35,z,9,.7,9);
      if(k.detail)for(const s of [-1,1])k.shape(leaf,s>0?0x4a7d42:0x629548,x+s*2.4,h+1.7,z-s*2,2.8,2.6,2.8);
    }else if(i===1){
      k.box(white,x,h+.4,z,9,.8,6);
      k.shape(hip,0x86adb9,x,h+1.7,z,8.4,1.9,5.4);
    }else{
      k.box(0xc9b18c,x,h+.1,z,9,.2,9);
      for(let j=-4;j<=4;j+=k.detail?1:4)k.box(wood,x+j,h+2.8,z,.25,.3,8.6);
      for(const s of [-1,1])for(const t of [-1,1])k.box(wood,x+s*4,h+1.4,z+t*4,.3,2.8,.3);
    }
  }
}

// The shared porch hides its sign behind deep cladding. Repeat it on the parapet.
function crown(k,h,entry,sign,accent){
  const {x,z,yaw}=entry,w=Math.min(28,entry.width*1.15),y=h+w*.08+1;
  const face=k.frame(x,z,yaw);
  face(accent,0,y,.6,w+.8,w*.16+.8,.6);
  for(const s of [-1,1])face(steel,s*w*.38,h+.9,-.4,.4,1.8,1.6);
  k.text(sign,x+Math.sin(yaw)*.98,y,z+Math.cos(yaw)*.98,w,yaw,hex(accent));
}

// Rows of roof bays along local X. Every bay is cut back to the mapped outline,
// so courts and stepped corners stay open.
function roof(k,p,h,{step,kind,tin,rise,inset=0}){
  const depth=p.d-2*inset,n=Math.max(1,Math.round(depth/step)),s=depth/n;
  for(let j=0;j<n;j++){
    const z=(j+.5)*s-depth/2,ok=x=>p.mask(x,z)&&p.mask(x,z-s*.3)&&p.mask(x,z+s*.3);
    for(let x=-p.w/2+inset,a=null;x<=p.w/2-inset+1;x++){
      const on=x<=p.w/2-inset&&ok(x);
      if(on)a??=x;
      else if(a!==null){
        const b=x-1,len=b-a+(inset?0:1);
        if(len>5)bay((a+b)/2,z,len,j);
        a=null;
      }
    }
  }
  function bay(x,z,len,j){
    const color=Array.isArray(tin)?tin[j%tin.length]:tin,m=Math.floor(len/(k.detail?9:27));
    if(kind==='saw'){
      // North light roof: steep glazing behind each ridge.
      k.shape(gable,color,x,h,z,len,rise,s*.98);
      k.box(0x8fb4bf,x,h+rise*.62,z-s*.17,len-1,rise*.55,s*.2);
      k.box(white,x,h+rise,z-s*.1,len,.34,s*.3);
      return;
    }
    const barrel=kind!=='gable',form=barrel?vault:gable;
    const tall=barrel?rise*2:rise;
    k.shape(form,color,x,h,z,len,tall,s*.98);
    // Translucent sheets between the metal ones.
    for(let i=0;i<m;i++)k.shape(form,0xcfe0df,x+((i+.5)/m-.5)*len,h+.05,z,1.3,tall*1.012,s*.99);
    if(kind==='gable'){
      k.box(steel,x,h+rise+.25,z,len*.8,.9,1.3);
      k.shape(gable,color,x,h+rise+.7,z,len*.82,.9,2.9);
    }else k.box(white,x,h+rise+.3,z,len*.7,.7,2.4);
    if(barrel&&k.detail)for(let i=0;i<=m;i++)k.shape(vault,white,x+(i/Math.max(1,m)-.5)*(len-.4),h+.03,z,.3,tall*1.03,s);
  }
}

const cloth=[0xc8432f,0x2f6fa8,0xe0a02f,0x3f8a4c,0xd9d2c2,0x7a4f8c];
const crops=[0xd8482c,0xe88f2a,0x5f9a3a,0xf0c43c,0x8a3f5c,0xc9b48a];

function motorbike(face,u,out,color){
  face(steel,u,.55,out,.3,.6,1.9);
  face(color,u,.95,out+.1,.42,.42,1.2);
  face(0x23292d,u,1.22,out-.25,.4,.14,.8);
  face(color,u,1.2,out+.65,.5,.5,.24);
}
// Side on to the building, so it fits the service lane.
function truck(face,u,out,color,load){
  face(0x2b3136,u,.62,out,6.6,.5,1.9);
  face(color,u-2.6,1.75,out,1.7,2,2.1);
  face(0x35525f,u-2.75,2.15,out,1.6,.8,2.16);
  face(load?wood:0xe4e1d8,u+.95,load?1.35:2.1,out,5,load?1.1:2.6,2.2);
  if(load)for(let i=0;i<4;i++)face(load,u-.8+i*1.2,2.25,out,1.1,.9,1.9);
  for(const x of [-2.4,.2,2.2])face(0x1d2226,u+x,.45,out,.9,.9,2.2);
}

function market(edges,row,k,p,h,entry){
  const {type,sign,accent,goods,solid}=row;
  const clean=type==='modern',bulk=type==='bulk';
  const s=Math.sin(entry?.yaw??0),c=Math.cos(entry?.yaw??0);
  roof(k,p,h,row.roof);
  let bays=0;
  edges(p.paths[0],(a,b,len,x,z,yaw)=>{
    if(len<4)return;
    const face=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
    const door=entry&&Math.hypot(x-entry.x,z-entry.z)<.1;
    const out=solid?.2:-1.4,y=clean?3.6:3.2;
    if(!solid)face(clean?0xe9e4d8:0xb9ab94,0,h/2-.3,-3.4,Math.max(2,len-6.8),h-.6,.3);
    else for(let i=4.6;i<h-1;i+=4.2)face(accent,0,i+3.2,.5,len,.3,1.2);
    if(!k.detail){
      face(cloth[bays++%cloth.length],0,y,1,len,.35,2);
      return;
    }
    const n=Math.max(1,Math.round(len/(bulk?6:clean?5.6:4.2))),w=len/n;
    for(let i=0;i<n;i++){
      const u=(i+.5)*w-len/2,q=bays++;
      if(door&&Math.abs(u)<Math.max(3.2,w*.7))continue;
      const tint=clean?(q%2?accent:0xf3efe4):cloth[(q*5+Math.floor(q/3))%cloth.length];
      // Two overlapping boards read as a sloping awning.
      face(tint,u,y+.12,.7,w*.94,.16,1.5);
      face(tint,u,y-.28,1.9,w*.94,.16,1.3);
      if(!solid)face(q%3?0x6f7d80:0x4f6a74,u,1.5,-3.1,w*.86,2.8,.3);
      if(bulk){
        // Stacked sacks and crates on the loading dock.
        face(0xb5b0a6,u,.45,out,w*.98,.9,2.6);
        if(q%4===3)continue;
        for(let j=0;j<3;j++)for(let l=0;l<3-j;l++)
          face(q%2?goods:crops[(q+l)%6],u+(l-(2-j)/2)*1.35,1.3+j*.75,out,1.25,.7,1.7);
        continue;
      }
      face(clean?0xdcd8cd:wood,u,.5,out+.1,w*.74,1,1.3);
      for(let j=0;j<3;j++)face(crops[(q*2+j)%6],u+(j-1)*w*.24,1.2,out+.1,w*.21,.42,1.1);
      if(q%3===1)lit(gold,u,y-.62,out+.2,.4,.3,.4);
    }
    if(bulk&&len>40)for(let i=0;i<Math.floor(len/24);i++)if(!door||Math.abs((i+.5)*24-len/2+4)>10)
      truck(face,(i+.5)*24-len/2+4,3.2,[0x2f6fa8,0xd8a22f,0xb9402f][i%3],i%2?goods:0);
  });
  if(!entry)return;
  // Signboard carried by two posts above the eaves.
  const face=k.frame(entry.x,entry.z,entry.yaw),lit=k.frame(entry.x,entry.z,entry.yaw,true);
  const w=Math.min(30,entry.width*1.2),y=h+w*.09+.5;
  for(const t of [-1,1])face(clean?accent:white,t*w*.5,(y+w*.09)/2,1.7,1,y+w*.09,1);
  face(accent,0,y,1.7,w,w*.17+.5,.7);
  lit(gold,0,y-w*.085-.35,2.1,w,.2,.2);
  if(clean)face(white,0,y+w*.09+.5,1.4,w+2,.5,2.6);
  else k.shape(gable,0xa4482f,entry.x+s*1.7,y+w*.09,entry.z+c*1.7,w+2.4,2,2.8,entry.yaw);
  k.text(sign,entry.x+s*2.08,y,entry.z+c*2.08,w*.97,entry.yaw,hex(accent));
  if(!k.detail)return;
  const side=w*.5+2.2;
  if(!bulk)for(let i=0;i<9;i++)motorbike(face,side+i*1.05,4.4,cloth[(i*i+1)%5]);
  if(type==='trad')truck(face,-side-3.4,4.1,0x2f3f49,crops[2]);
}

const T=(tin,step=13,rise=2.8,kind='gable')=>({tin,step,rise,kind});
const rust=[0x9a5a44,0xa8674c,0x8b4f3e],zinc=[0xa3b0b3,0x8d9ca1,0xb3bcbc],green=[0x5f8a72,0x6f9980],bluish=[0x5d86a0,0x6c93ab];
const terra=[0xb65f42,0xa95439],pale=0xdfe5e4;
// id, name on the map, sign, height, approach bearing, walls, accent, type, roof
const markets=[
  [tng,'psrRangkas','Pasar Rangkasbitung','PASAR RANGKASBITUNG',8,170,0xe9dcc0,0x2f7a55,'trad',T(zinc,15,3.2)],
  [tng,'psrBalaraja','Pasar Balaraja','PASAR BALARAJA',7,140,0xe8d9ba,0xa8432f,'trad',T(rust,12)],
  [tng,'psrSuvarna','Pasar 8 Suvarna Sutera','PASAR 8',9,156,0xefe8d8,0xd9772c,'modern',T(pale,27,4,'barrel')],
  [tng,'psrKemis','Pasar Kemis','PASAR KEMIS',7,2,0xe6d8bc,0x2f6fa3,'trad',T(bluish,14)],
  [tng,'psrMutiara','Pasar Modern Mutiara Karawaci','PASAR MODERN MUTIARA',11,180,0xf0ead9,0x2f7f8c,'modern',T(pale,32,5,'barrel')],
  [tng,'psrKelapaDua','Pasar Kelapa Dua','PASAR KELAPA DUA',15,173,0xefe2c6,0x2f8a55,'block',T(terra,16,3.6)],
  [tng,'psrParamount','Pasar Modern Paramount · Gading Serpong','PASAR MODERN PARAMOUNT',10,127,0xf1ece0,0x9a3f38,'modern',T(0xd9dedb,25,4.4,'barrel')],
  [tng,'psrIndukBeras','Pasar Induk Beras Tangerang','PASAR INDUK BERAS',7,4,0xe5dbc6,0xa8762f,'bulk',T(zinc,17,3.2)],
  [tng,'psrTanahTinggi','Pasar Induk Tanah Tinggi','PASAR INDUK TANAH TINGGI',7,7,0xe2d8c2,0x2f7f4a,'bulk',T(green,16.5,3.2)],
  [tng,'psrDelapan','Pasar Delapan · Alam Sutera','PASAR DELAPAN',9,75,0xf0e9da,0xc2552e,'modern',T(terra,20,4.6)],
  [tng,'psrRoyal','Pasar Royal','PASAR ROYAL',8,9,0xeee3cb,0x7a3f86,'modern',T(0xcfd8da,28,4,'barrel')],
  [tgs,'psrSerpong','Pasar Serpong','PASAR SERPONG',8,-96,0xe8dabd,0x2c6fa0,'trad',T(rust,11,2.6)],
  [tgs,'psrBintaro','Fresh Market Bintaro','FRESH MARKET BINTARO',9,-85,0xf0e8d6,0x4a8f3f,'modern',T(0xdde3dc,24,4,'barrel')],
  [tgs,'psrBintaro2','Pasar Modern Bintaro Jaya Sektor 2','PASAR MODERN BINTARO',8,-89,0xf0e8d6,0x2f7f6b,'modern',T(terra,31,5.4)],
  [tgs,'psrCiputat','Pasar Ciputat','PASAR CIPUTAT',9,-2,0xe7d8ba,0xb3452f,'trad',T(zinc,12,2.6)],
  [tgs,'psrPondokCabe','Pondok Cabe City Market','PONDOK CABE MARKET',9,-88,0xeee6d4,0x2f6f9f,'modern',T(bluish,26,4.6)],
  [bog,'psrCilendek','Pasar Bersih Cilendek','PASAR BERSIH CILENDEK',8,127,0xefe5cd,0x3f8a4c,'modern',T(green,22,4.6)],
  [bog,'psrAnyarBgr','Pasar Anyar · Kebon Kembang Bogor','PASAR ANYAR',14,78,0xece0c6,0x2f7a55,'block',T(zinc,13,2.6)],
  [dep,'psrDeMarket','De Market · Depok','DE MARKET',9,-65,0xefe6d5,0xb5502f,'modern',T(terra,19,4.4)],
  [dep,'psrCisalak','Pasar Cisalak · Cisalak Market','PASAR CISALAK',8,-103,0xe6d9bd,0x2f63a4,'trad',T(bluish,12.6,2.8)],
  [bog,'psrCibinong','Pasar Cibinong','PASAR CIBINONG',9,135,0xe9dcc0,0x2f8a7a,'trad',T(rust,13,3)],
  [bog,'psrSentul','Pasar Sentul City','PASAR SENTUL CITY',9,176,0xefe7d7,0xc26a2c,'modern',T(terra,23.6,5)],
  [bog,'psrCiteureup','Pasar Baru Citeureup','PASAR BARU CITEUREUP',8,-108,0xe8dcc2,0x2f7f4a,'trad',T(green,14,3)],
  [bks,'psrKotaWisata','Fresh Market Kota Wisata','FRESH MARKET',9,-45,0xf0e8d6,0x4a8f3f,'modern',T(0xdde3dc,22,4,'barrel')],
  [bog,'psrCileungsi','Pasar Cileungsi','PASAR CILEUNGSI',8,177,0xe8dabd,0xa8432f,'trad',T(zinc,14,3)],
  [bks,'psrJatiasih','Pasar Baru Jati Asih','PASAR BARU JATIASIH',8,-109,0xeadfc7,0x2c6fa0,'trad',T(terra,16,3.6)],
  [bks,'psrBantarGebang','Pasar Bantar Gebang','PASAR BANTARGEBANG',8,-64,0xe7dabd,0x3a7f4a,'trad',T(rust,13.5,3)],
  [bks,'psrSinpasa','Pasar Modern Sinpasa · Summarecon Bekasi','PASAR MODERN SINPASA',9,-158,0xf0ead9,0xb8402f,'modern',T(pale,25,4.4,'barrel')],
  [bks,'psrBekasi','Pasar Baru Bekasi','PASAR BARU BEKASI',15,160,0xeadfc6,0x2f7f58,'block',T(zinc,15,3)],
  [bks,'psrAlamanda','Pasar Alamanda','PASAR ALAMANDA',8,-13,0xeee4cd,0x9a4a7c,'modern',T(terra,17,3.8)],
  [bks,'psrRawaKalong','Pasar Rawa Kalong','PASAR RAWA KALONG',7,-102,0xe6d8bb,0xb3632c,'trad',T(rust,13.4,2.8)],
  [bks,'psrGrandWisata','Pasar Modern Grand Wisata','PASAR MODERN GRAND WISATA',10,74,0xf0ead9,0x3f8a5c,'modern',T(pale,30,4.8,'barrel')],
  [bks,'psrBabelan','Pasar Babelan','PASAR BABELAN',7,-91,0xe5d7ba,0x2f6fa3,'trad',T(zinc,13,2.8)],
  [bks,'psrIndukCibitung','Pasar Induk Cibitung','PASAR INDUK CIBITUNG',8,73,0xe4dcc9,0x2f63a4,'bulk',T(bluish,19,3.4)],
  [bks,'psrSentralCik','Pasar Sentral Cikarang','PASAR SENTRAL CIKARANG',9,14,0xeadfc6,0xb8452f,'trad',T(terra,15,3.4)],
  [bks,'psrCikarangBaru','Pasar Bersih Cikarang Baru','PASAR BERSIH CIKARANG',9,-34,0xefe7d5,0x2f8a7a,'modern',T(bluish,27,4.8)],
  [bks,'psrDeltamas','Pasar Modern Deltamas','PASAR MODERN DELTAMAS',9,-155,0xf0ead9,0xc2662c,'modern',T(pale,24,4.2,'barrel')],
  [bog,'malMerdeka','Pasar Merdeka · Bogor','PASAR MERDEKA',12,115,0xebdfc4,0x2c6fa0,'block',T(rust,12,2.6)],
  [tng,'psrAnyarTgr','Pasar Anyar Tangerang','PASAR ANYAR',14,-90,0xf0e9da,0xb5472f,'block',T(terra,21,4.6)],
  // Mapped wings
  [tng,'psrTanahTinggi2','','',7,5,0xe2d8c2,0x2f7f4a,'bulk',T(green,17,3.2)],
  [bks,'psrIndukCibitung2','','',8,73,0xe4dcc9,0x2f63a4,'bulk',T(bluish,19,3.4)],
  [bog,'psrAnyarBgr2','','',14,78,0xe9dcc0,0x2f7a55,'block',T(zinc,13,2.6)]
];

function pasarLama(site){
  // The night market lines Jalan Kisamaun. Only a small free plot beside the
  // road takes the gate and stalls; shophouses and the museum are untouched.
  site(tng,'psrLama','Kawasan Kuliner Pasar Lama Tangerang','mall',-22647.3,-252,.1,8.6,7,8.5,k=>{
    const {box,light}=k;
    box(0xb9ad9a,0,.2,0,16,.4,12.6);
    const face=k.frame(-7.2,0,-pi/2);
    for(const s of [-1,1]){
      face(0xb3392c,s*4.6,2.7,0,.7,5.4,.7);
      face(0xe0a02f,s*4.6,.6,0,1,1.2,1);
    }
    face(0xb3392c,0,5.3,0,10.4,1.7,.5);
    k.shape(gable,0x3f6a55,-7.2,6.2,0,11.4,1.5,2.4,-pi/2);
    for(const s of [-1,1])k.shape(hip,0x3f6a55,-7.2,6.5,s*5.2,1.3,1.6,1.3);
    k.text('PASAR LAMA',-7.54,5.3,0,9.6,-pi/2,'#b3392c');
    for(const [i,x] of [-3.6,.1,3.8].entries())for(const s of [-1,1]){
      const tint=cloth[(i*2+(s>0))%cloth.length];
      box(tint,x,2.9,s*4.2,3.3,.18,3);
      box(white,x,2.65,s*2.75,3.3,.4,.14);
      box(wood,x,.95,s*3.4,2.8,1.1,1);
      if(!k.detail)continue;
      for(const t of [-1,1])box(steel,x+t*1.5,1.6,s*2.9,.1,2.5,.1);
      for(let j=0;j<3;j++)box(crops[(i+j)%6],x+(j-1)*.8,1.65,s*3.4,.6,.3,.7);
      light(gold,x,2.5,s*3.1,.3,.3,.3);
      box(0xb3392c,x,.8,s*1.35,1,.12,1);
      for(const t of [-1,1])box(0x2f6fa8,x+t*.9,.6,s*1.35,.42,.5,.42);
    }
    if(k.detail)for(let i=0;i<7;i++){
      const x=-5.8+i*1.9;
      k.shape(drum,0xd13628,x,4.1+.12*Math.abs(i-3),0,.7,.8,.7);
      light(gold,x,3.6+.12*Math.abs(i-3),0,.2,.16,.2);
    }
    k.beam(steel,[-7.2,4.8,0],[7,4.8,0],.05);
    box(steel,7,2.5,0,.16,5,.16);
  },{zoom:62,bearing:-60,pitch:34});
}

export function retailSites({site,building,edges,facade}){
  const add=catalog(building,edges,facade);
  for(const [group,row,light] of malls){
    const [id,,sign,,,,accent,style]=row,low=style==='brick'||style==='dining';
    add.mall(group,row,(k,p,h,entry)=>{
      features[id]?.(k,p,h,entry);
      if(!low)crown(k,h,entry,sign,accent);
    },id==='malCiputraCbb'?41:16,light);
  }
  for(const [id,h,paint] of [['malCinere2',15,0xe9d8b8],['malCinere3',18,0xeee0c4]])
    building(dep,id,'','mall','',paint,0x9a4a35,h,103*rad,{secondary:true,roof:0xa9aba6});
  for(const [group,id,name,sign,h,bearing,paint,accent,type,frame] of markets){
    const solid=type==='block',row={type,sign,accent,solid,roof:frame,goods:id==='psrIndukBeras'?0xe9dfc6:0xb98a52};
    building(group,id,name,'mall',sign,paint,accent,h,bearing*rad,{extra:15,secondary:true,compact:true,
      open:!solid,roof:type==='modern'?0xe4e4dc:0x9b9f9c,camera:{pitch:33},
      draw(k,p,h,entry){market(edges,row,k,p,h,entry);}});
  }
  pasarLama(site);
}
