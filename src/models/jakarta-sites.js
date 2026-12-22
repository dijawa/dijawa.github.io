import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf5f1e7,steel=0x46545c,glass=0x3a6579,gold=0xffcb7d,concrete=0xcfccc4;
const drum=new THREE.CylinderGeometry(.5,.5,1,32);
const dome=new THREE.SphereGeometry(.5,32,12,0,2*pi,0,pi/2);
// Half cylinder on its flat side with the axis along local X.
const vault=new THREE.CylinderGeometry(.5,.5,1,18,1,false,0,pi).rotateZ(pi/2);
const foliage=new THREE.IcosahedronGeometry(.5,0);

export const groups={mall:'Jakarta · Pusat belanja',office:'Jakarta · Perkantoran',health:'Jakarta · Rumah sakit',
  culture:'Jakarta · Seni dan sejarah'};

// id, name on the map, sign, height, approach bearing, cladding, accent, facade
const malls=[
  ['ciputraMall','Mal Ciputra Jakarta (Citraland)','MAL CIPUTRA',31,90,0xe9dccb,0x9c3f4c,'arcade'],
  ['citos','Citos / Cilandak Town Square','CILANDAK TOWN SQUARE',14,0,0xc98a5e,0x8f3526,'brick'],
  ['artha','Artha Gading Mall','MAL ARTHA GADING',29,-103,0xecdcc0,0xa8703a,'arcade'],
  ['itcMangdu','ITC Mangga Dua','ITC MANGGA DUA',24,9,0xeceae2,0x1f5ca3,'band'],
  ['wtcMangdu','WTC Mangga Dua','WTC MANGGA DUA',38,102,0xdfe4e6,0x2b6a9c,'screen'],
  ['mangduSquare','Mangga Dua Square','MANGGA DUA SQUARE',34,102,0xe8d1ab,0xb2542f,'arcade'],
  ['malMangdu','Mal Mangga Dua','MAL MANGGA DUA',22,-171,0xf0e6d2,0xb23a35,'band'],
  ['harcoMangdu','Harco Mangga Dua','HARCO MANGGA DUA',18,0,0xe6e7e4,0x23549b,'boxes'],
  ['pasarPagi','Pasar Pagi Mangga Dua','PASAR PAGI MANGGA DUA',24,8,0xf0dfbd,0x2f7d5a,'band'],
  ['cempakaMas','ITC Cempaka Mas','ITC CEMPAKA MAS',36,24,0xf1e4c9,0xc0392b,'band'],
  ['bassura','Mall@Bassura','MALL@BASSURA',24,-29,0xf0ede5,0xe0792b,'boxes'],
  ['gpSquare','Green Pramuka Square','GREEN PRAMUKA',16,87,0xeef0e6,0x4c9a43,'garden'],
  ['kalibataSquare','Kalibata City Square','KALIBATA CITY SQUARE',9,169,0xe9dcc5,0xb5613a,'dining'],
  ['kemangMall','Lippo Mall Kemang','LIPPO MALL KEMANG',30,-60,0xddd0bd,0x7a5b3e,'terrace'],
  ['baywalk','Baywalk Mall','BAYWALK PLUIT',30,-21,0xeef0ec,0x2d7fa6,'wave'],
  ['pgc','Pusat Grosir Cililitan','PGC CILILITAN',34,52,0xefe0c0,0xd0482f,'boxes'],
  ['tamini','Tamini Square','TAMINI SQUARE',22,171,0xf2e2bf,0xb8402f,'arcade'],
  ['cijunction','Cibubur Junction','CIBUBUR JUNCTION',21,-111,0xe9e2d2,0x3c7a49,'wave'],
  ['pluitVillage','Pluit Village','PLUIT VILLAGE',19,-180,0xefe3cf,0x6f4b79,'terrace'],
  ['tamanPalem','Mall Taman Palem','MALL TAMAN PALEM',25,-98,0xf0dcb6,0x3b7f50,'arcade'],
  ['kramatJati','Lippo Plaza Kramatjati','LIPPO PLAZA',20,-101,0xeee4d3,0x8d6a3c,'band'],
  ['arion','Arion Mall','ARION MALL',20,179,0xe9e5da,0xa33139,'screen'],
  ['lindeteves','Lindeteves Trade Center','LTC GLODOK',36,-74,0xe5e2d8,0x2a5a8f,'band'],
  ['pejatenPark','The Park','THE PARK PEJATEN',22,-121,0xe0d8c8,0x5f7d43,'garden'],
  ['mgk','Mega Glodok Kemayoran','MGK KEMAYORAN',34,100,0xe9e3d3,0xc23b2e,'boxes'],
  ['plazaKalibata','Plaza Kalibata','PLAZA KALIBATA',18,146,0xefe1c8,0x2e6fa1,'band'],
  ['sunterMall','Sunter Mall','SUNTER MALL',15,-170,0xefe4cd,0x2f6f9d,'band'],
  ['seasons','Seasons City','SEASONS CITY',30,-124,0xecd9bb,0xa6472c,'arcade'],
  ['permataHijau','Grand ITC Permata Hijau','ITC PERMATA HIJAU',23,-9,0xeae7dc,0x2f8055,'band']
];

// id, name, sign, height, bearing, cladding, accent, crown, facade grid
const offices=[
  ['poi1','Pondok Indah Office Tower 1','PONDOK INDAH 1',52,138,0x8aa0a8,0xe8e6df,'band'],
  ['poi2','Pondok Indah Office Tower 2','PONDOK INDAH 2',63,124,0x7f98a4,0xe8e6df,'band'],
  ['poi3','Pondok Indah Office Tower 3','PONDOK INDAH 3',85,134,0x6f8d9c,0xdcdfe0,'slant'],
  ['poi5','Pondok Indah Office Tower 5','PONDOK INDAH 5',99,128,0x5f8296,0xcfd8dc,'slant'],
  ['gandaria8','Gandaria 8 Office Tower','GANDARIA 8',110,-95,0x6b8797,0xc7a57c,'frame'],
  ['menaraIndomaret','Menara Indomaret','MENARA INDOMARET',114,-120,0x5f8aa6,0x1d57a0,'indomaret'],
  ['asgTower','ASG Tower','ASG TOWER',114,151,0x4c5f69,0xc9a463,'frame'],
  ['office18','18 Office Park','18 OFFICE PARK',81,146,0x7897a3,0xe6e3da,'slant'],
  ['metroTower','Metropolitan Tower','METROPOLITAN TOWER',81,163,0x6f8b98,0xdfe3e2,'frame'],
  ['pheTower','PHE Tower','PHE TOWER',81,146,0x7c99a5,0x2a71a5,'band'],
  ['beltwayA','Beltway Office Park Building A','BELTWAY A',37,-43,0xb8c2c2,0x55707a,'band'],
  ['beltwayC','Beltway Office Park Building C','BELTWAY C',37,-67,0xb8c2c2,0x55707a,'band'],
  ['grahaSim1','Graha Simatupang 1','GRAHA SIMATUPANG',41,-28,0xc9c4b6,0x4d6f86,'band'],
  ['grahaSim2','Graha Simatupang 2','GRAHA SIMATUPANG',41,-28,0xc9c4b6,0x4d6f86,'band'],
  ['menaraMth','Menara MTH','MENARA MTH',63,0,0x7c94a0,0xd9d6cb,'frame'],
  ['hkTower','HK Tower','HUTAMA KARYA',59,-12,0x6f8c9b,0x2a62a6,'slant']
];

const hospitals=[
  ['siloamSim','RS SILOAM TB SIMATUPANG','SILOAM HOSPITALS',55,163,0xe9ecec,0x1f8a86],
  ['yarsi','RS YARSI JAKARTA','RS YARSI',55,-155,0xf0ede0,0x2c8a57],
  ['herminaKmy','RS Hermina Kemayoran','RS HERMINA',60,-167,0xf1efe6,0x3b9b4d],
  ['rsPluit','Rumah Sakit Pluit','RS PLUIT',37,-179,0xefe9dc,0x2b6fa8],
  ['rsHusada','Rumah Sakit Husada','RS HUSADA',37,10,0xf0e8d6,0xb34336],
  ['rsudPM','RSUD Pasar Minggu Jakarta','RSUD PASAR MINGGU',41,161,0xe9ecea,0x2f9a8c],
  ['primayaKG','Primaya Hospital Kelapa Gading','PRIMAYA HOSPITAL',55,62,0xeef0ee,0x2d6cb0],
  ['budhiAsih','RSUD BUDHI ASIH','RSUD BUDHI ASIH',41,88,0xece7da,0x3e8f6e]
];

// Apartment clusters: footprint prefix, floor paint, spandrel accent, crown colour
const clusters=[
  ['gpTower',0xf1f0e6,0x68a552,0x4c9a43],['basTower',0xefe8da,0xd98a4b,0xb7562c],
  ['kcTower',0xecdcc0,0xb0643f,0x8d4a30],['kmgTower',0xd9cdb9,0x8a745a,0x5f5347],
  ['bayTower',0xeef1f0,0x6f9fb8,0x2d7fa6],['phTower',0xe9e2d2,0x7e8d76,0x51695a],
  ['ssnTower',0xebdcc2,0xb27a4e,0x8a4a2f]
];

// The shared block has windows on its long sides. Add them to both ends.
export function block(k,x,z,w,d,h,paint,base){
  k.building(x,z,w,d,h,paint,null,0,base);
  const floors=Math.max(1,Math.round(h/4));
  if(k.detail)for(let i=0;i<floors;i++)k.box(glass,x,base+h*(i+.53)/floors,z,w+.3,h*.6/floors,d*.8);
  else k.box(glass,x,base+h/2,z,w+.3,h*.6,d*.8);
}

// Repeated vertical rhythm on every long face of an outline.
export function rhythm(edges,path,k,step,visit){
  edges(path,(p,q,len,x,z,yaw)=>{
    if(len<4)return;
    const n=Math.max(1,Math.round(len/step));
    visit(k.frame(x,z,yaw),n,len,k.frame(x,z,yaw,true),x,z,yaw);
  });
}

function tower(k,p,h,accent,crown,edges){
  const {w,d}=p,flat=p.mask(0,0);
  rhythm(edges,p.paths[0],k,crown==='frame'?6:3,(face,n,len)=>{
    if(k.detail&&crown!=='band')for(let i=0;i<=n;i++)
      face(accent,(i/n-.5)*len,h*.53,.42,crown==='frame'?.8:.26,h*.92,.8);
    face(accent,0,h+1.1,.1,len+.4,2.2,.7);
  });
  if(crown==='frame')rhythm(edges,p.paths[0],k,9,(face,n,len,lit)=>{
    for(let i=0;i<=n;i++)face(accent,(i/n-.5)*len,h+4,-.2,.7,6,.7);
    face(accent,0,h+7.1,-.2,len,.8,1.1);
    lit(gold,0,h+6.4,.45,len,.3,.2);
  });
  if(crown==='slant'&&flat){
    // The machine room rises in shallow steps towards one end.
    for(let i=0;i<4;i++)k.box(i%2?accent:steel,w*(.09*i-.16),h+1.2+i*1.1,0,w*(.62-.11*i),2.4+i*2.2,d*.52);
    k.light(gold,w*.11,h+7.6,d*.262,w*.26,.3,.2);
  }
  if(crown==='indomaret'){
    for(const [i,c] of [0xd8322d,0xf4c02c,0x1d57a0].entries())rhythm(edges,p.paths[0],k,99,(face,n,len,lit)=>
      lit(c,0,h-2-i*2.6,.62,len+.9,2.5,.5));
    if(flat)k.box(0xf4f3ee,0,h+3,0,w*.5,5,d*.44);
  }
  if(crown==='band'&&flat){
    k.box(steel,0,h+1.8,0,w*.44,3.4,d*.42);
    k.box(accent,0,h+3.7,0,w*.5,.5,d*.5);
  }
}

// Every mall keeps the shared mapped shell. These pieces are what sets it apart.
const features={
  ciputraMall(k,p,h){
    // Hotel Ciputra stands on the eastern half of the podium.
    block(k,58,4,34,62,48,0xefe4d6,h);
    for(let y=h+4;y<h+47;y+=k.detail?4:12)k.box(0x9c3f4c,58,y,4,34.8,.5,62.8);
    k.box(0x9c3f4c,58,h+50,4,20,3.4,34);
    k.text('HOTEL CIPUTRA',75.6,h+43,4,30,pi/2,'#9c3f4c');
    k.shape(dome,0x86adb9,-20,h,0,54,17,54);
    if(k.detail)for(let i=0;i<8;i++)k.box(white,-20+27*Math.cos(i*pi/4),h+1,27*Math.sin(i*pi/4),1.2,2,1.2);
  },
  citos(k,p,h){
    // A long naturally lit galleria between two strips of restaurants.
    k.shape(vault,0x8fb2ba,-8,h-.2,0,232,14,17);
    for(let x=-120;x<=104;x+=k.detail?8:28)k.shape(vault,0xe9e5da,x,h-.1,0,.6,14.6,17.6);
    for(const s of [-1,1])for(let x=-104;x<=96;x+=25)if(p.mask(x-9,s*20)&&p.mask(x+9,s*20)){
      k.box(0x8f3526,x,h+1.1,s*20,18,2.2,11);
      k.box(0xd9b48a,x,h+2.4,s*20,19,.4,12);
    }
  },
  artha(k,p,h){
    k.shape(vault,0x86aab6,0,h-.2,0,150,24,24);
    if(k.detail)for(let x=-72;x<=72;x+=9)k.shape(vault,white,x,h-.1,0,.6,24.6,24.6);
    for(const x of [-78,78])if(p.mask(x,0)){
      k.shape(drum,0xf3e6cc,x,h+5,0,30,10,30);
      k.shape(dome,0xa8703a,x,h+10,0,31,16,31);
      k.light(gold,x,h+19,0,.6,3,.6);
    }
  },
  itcMangdu(k,p,h){
    // The mapped office wing continues above the trading floors.
    block(k,76,-6,48,38,24,0xe4e6e2,h);
    k.box(0x1f5ca3,76,h+25,-6,49,2.6,39);
    k.text('ITC',76,h+18,13.6,16,0,'#1f5ca3');
  },
  wtcMangdu(k,p,h){
    for(const x of [-62,8,70])if(p.mask(x,0)){
      k.box(glass,x,h+3,0,38,6,30);
      k.box(white,x,h+6.4,0,40,.8,32);
    }
  },
  mangduSquare(k,p,h){
    // Two hotels on the podium, facing Gunung Sahari.
    for(const [x,title] of [[-62,'NOVOTEL'],[58,'IBIS STYLES']])if(p.mask(x,0)){
      block(k,x,0,52,18,34,title==='NOVOTEL'?0xe6dcc8:0xf2efe6,h);
      k.box(title==='NOVOTEL'?0x24508e:0x5aa04a,x,h+35,0,30,2.6,12);
      k.text(title,x,h+30,9.6,24,0,title==='NOVOTEL'?'#24508e':'#4b8f3d');
    }
    k.shape(dome,0xb2542f,-2,h,0,34,16,34);
  },
  harcoMangdu(k,p,h,entry){
    if(!k.detail)return;
    const face=k.frame(entry.x,entry.z,entry.yaw,true);
    for(const [i,c] of [0xd2463c,0xf0b429,0x2f8ccf,0x4aa35c,0xe07b2d].entries())face(c,(i-2)*6.4,13,1.5,5.6,4.6,.4);
  },
  cempakaMas(k,p,h){
    block(k,-46,0,60,30,26,0xf1e4c9,h);
    k.box(0xc0392b,-46,h+27,0,61,2.6,31);
    k.text('MEGA GROSIR CEMPAKA MAS',-46,h+21,15.6,48,0,'#c0392b');
  },
  gpSquare(k,p,h){
    for(let x=-80;x<=80;x+=16)k.box(x%32?0x4c9a43:0x8cc06a,x,h+.5,-22,12,1,8);
  },
  baywalk(k,p,h){
    // Curved decks step down to the sea side of the mall.
    for(let i=0;i<3;i++)k.shape(drum,i%2?0x2d7fa6:white,-6,h+1+i*1.5,0,96-i*20,1.4,54-i*11);
    k.shape(dome,0x86b6c6,-6,h+4.6,0,46,13,28);
  },
  pgc(k,p,h){
    k.box(0xd0482f,0,h+4,0,46,8,30);
    k.text('PGC',0,h+4.2,15.3,24,0,'#d0482f');
    k.text('PGC',0,h+4.2,-15.3,24,pi,'#d0482f');
  },
  tamini(k,p,h){
    k.shape(drum,0xf5e6c6,0,h+4,0,42,8,42);
    k.shape(dome,0x5f97a8,0,h+8,0,40,17,40);
  },
  mgk(k,p,h){
    for(const x of [-34,34])k.box(0xc23b2e,x,h+2.6,0,30,5,40);
    k.box(white,0,h+5.6,0,100,1,18);
  },
  kemangMall(k,p,h){
    for(let i=0;i<3;i++)k.box(0x64894c,0,h+.6+i*1.4,0,120-i*30,1.4,42-i*10);
  }
};

// Alternatives to the oval skylight. Each part needs roof below its corners.
const covered=(p,x,z,a,b)=>[-1,1].every(s=>[-1,1].every(t=>p.mask(x+s*a,z+t*b)));
const glazing={
  barrel(k,p,h){
    const step=Math.max(8,p.w*.07),d=Math.min(15,p.d*.22);
    for(let i=-3;i<=3;i++){
      const x=i*step;
      if(!covered(p,x,0,step/2,d/2))continue;
      k.shape(vault,0x8fb2ba,x,h-.1,0,step+.05,d*.9,d);
      k.shape(vault,white,x-step/2,h-.05,0,.5,d*.93,d+.5);
    }
  },
  saw(k,p,h,accent){
    const d=Math.min(26,p.d*.4),step=Math.min(12,p.w*.09);
    for(let i=-3;i<=3;i++){
      const x=i*step;
      if(!covered(p,x,0,step/2,d/2))continue;
      k.shape(gable,0xdfe2df,x,h,0,d,3.4,step*.86,pi/2);
      k.box(glass,x+step*.3,h+1,0,step*.28,1.7,d*.94);
      k.box(accent,x,h+3.4,0,.5,.3,d);
    }
  },
  lantern(k,p,h){
    const r=Math.min(17,p.d*.26,p.w*.16);
    for(const i of [-1,0,1]){
      const x=i*p.w*.2;
      if(!covered(p,x,0,r/2,r/2))continue;
      k.box(white,x,h+.8,0,r+1,1.6,r+1);
      k.shape(hip,0x86adb9,x,h+1.6+r*.22,0,r,r*.44,r);
      if(k.detail)for(const s of [-1,1])for(const t of [-1,1])k.beam(white,[x+s*r/2,h+1.6,t*r/2],[x,h+1.6+r*.44,0],.2);
    }
  }
};

// Shared by the Jakarta and Bodetabek lists. Core sites also clear the city map.
export function catalog(building,edges,facade,core=false){
  function mall(group,[id,name,title,h,bearing,paint,accent,style],feature,extra=22,skylight='dome'){
    const [,,,w,d]=footprints[id];
    building(group,id,name,'mall',title,paint,accent,h,bearing*rad,{
      extra,secondary:true,core,roof:0xa9aba6,
      camera:{zoom:Math.max(100,w*1.12,d*1.36),pitch:36},
      draw(k,p,h,entry){
        facade(k,p,h,style,accent,edges,skylight==='dome');
        glazing[skylight]?.(k,p,h,accent);
        feature?.(k,p,h,entry);
      }
    });
  }
  function office(group,[id,name,title,h,bearing,paint,accent,crown]){
    const [,,,w]=footprints[id];
    building(group,id,name,'office',title,paint,accent,h,bearing*rad,{extra:14,secondary:h<45,core,
      camera:{zoom:Math.max(96,h*1.75,w*1.6),pitch:27},draw(k,p,h,entry){
        tower(k,p,h,accent,crown,edges);
        const s=Math.sin(entry.yaw),c=Math.cos(entry.yaw),y=h-(crown==='indomaret'?13:4);
        k.text(title,entry.x+s*1.5,y,entry.z+c*1.5,Math.min(26,entry.width*1.05),entry.yaw,'#35505f');
      }});
  }
  function hospital(group,[id,name,title,h,bearing,paint,accent]){
    const [,,,w]=footprints[id];
    building(group,id,name,'health',title,paint,accent,h,bearing*rad,{extra:14,core,
      camera:{zoom:Math.max(96,h*1.9,w*1.5),pitch:30},draw(k,p,h,entry){
        const {x,z,yaw,width}=entry,face=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
        const s=Math.sin(yaw),c=Math.cos(yaw);
        // Full height stair core with the illuminated cross, sign below the roof.
        face(accent,-width*.34,h/2+7,1,width*.16,h-10,2.4);
        lit(0xe5403a,-width*.34,h-3,2.4,3.6,1.2,.4);
        lit(0xe5403a,-width*.34,h-3,2.4,1.2,3.6,.4);
        face(accent,width*.12,h-2.4,1,width*.72,3.8,.9);
        k.text(title,x+width*.12*c+s*1.6,h-2.4,z-width*.12*s+c*1.6,width*.7,yaw,'#'+accent.toString(16).padStart(6,'0'));
        if(p.mask(0,0)){
          k.box(steel,0,h+1.6,0,p.w*.3,3.2,p.d*.3);
          if(h>50){
            k.shape(drum,0x6d7a80,0,h+3.8,0,15,.8,15);
            k.box(white,-2.1,h+4.3,0,.8,.1,6);k.box(white,2.1,h+4.3,0,.8,.1,6);k.box(white,0,h+4.3,0,4,.1,.8);
          }
        }
      }});
  }
  function flats(group,[prefix,paint,accent,crown]){
    for(let i=0;footprints[prefix+i];i++){
      const id=prefix+i;
      if(id==='kcTower13')continue; // Wing already covered by the next outline.
      building(group,id,'','apartments','',paint,accent,footprints[id][5],0,{extra:9,core,draw(k,p,h){
        rhythm(edges,p.paths[0],k,11,(face,n,len)=>{
          for(let j=0;j<=n;j++)face(j%2?accent:paint,(j/n-.5)*len,h/2,.5,1.5,h+.6,1.1);
          face(crown,0,h+.9,.2,len+.6,2.2,1);
        });
        if(p.mask(0,0)){
          k.box(paint,0,h+2.6,0,p.w*.34,5,p.d*.34);
          k.box(crown,0,h+5.5,0,p.w*.38,.9,p.d*.38);
        }
      }});
    }
  }
  return {mall,office,hospital,flats};
}

const tops={ciputraMall:60,itcMangdu:36,mangduSquare:44,cempakaMas:38,artha:26,tamini:32};
function citySite(building,edges,facade){
  const add=catalog(building,edges,facade,true);
  for(const row of malls)add.mall(groups.mall,row,features[row[0]],tops[row[0]]);
  for(const row of offices)add.office(groups.office,row);
  for(const row of hospitals)add.hospital(groups.health,row);
  for(const row of clusters)add.flats(groups.mall,row);
}

// Tzu Chi: the tall ward block over a granite podium, under grey Tang-style roofs.
function tzuChi(building){
  const roof=(k,x,z,w,d,y,r)=>{
    k.box(0x6d7276,x,y+.5,z,w+5,1,d+5);
    k.shape(gable,0x596166,x,y+1,z,w+5,r,d+5);
    k.box(0x858c90,x,y+r+1,z,w+6,.8,1.2);
  };
  building(groups.health,'tzuPodium','Tzu Chi Hospital','health','TZU CHI HOSPITAL',0xcfc9bd,0x6a7075,38,71*rad,
    {extra:14,core:true,camera:{zoom:215,pitch:28},draw(k,p,h){if(k.detail)for(let i=-3;i<=3;i++)k.tree(i*9,p.d/2+7,6);}});
  building(groups.health,'tzuWing','','health','',0xd3cdc1,0x6a7075,38,0,{extra:14,core:true,
    draw:(k,p,h)=>roof(k,0,0,p.w,p.d,h,9)});
  building(groups.health,'tzuTower','','health','',0xd9d4c8,0x6a7075,104,0,{extra:22,core:true,draw(k,p,h){
    const x=p.mask(0,0)?0:-p.w*.2;
    roof(k,x,p.mask(0,0)?0:p.d*.1,p.w*.62,p.d*.5,h,13);
  }});
}

function southQuarter(site,building,edges){
  for(const [i,id] of ['southQ1','southQ2','southQ3'].entries())
    building(groups.office,id,'South Quarter · Tower '+'ABC'[i],'office','SOUTH QUARTER',0x708b96,0xf1efe8,81,163*rad,
      {extra:9,core:true,camera:{zoom:205,pitch:30},draw(k,p,h){
        // Continuous slanted sun screens in front of the curved glass.
        rhythm(edges,p.paths[0],k,2.6,(face,n,len)=>{
          const step=k.detail?1.9:5.4;
          for(let y=6;y<h;y+=step)face(0xf1efe8,0,y,1+.5*Math.sin(y*.17),len+1,k.detail?.5:1.2,1.3);
        });
        rhythm(edges,p.paths[0],k,99,(face,n,len,lit)=>lit(gold,0,5,.8,len,.35,.4));
        if(p.mask(0,0))k.shape(drum,0xf1efe8,0,h+2,0,p.w*.5,4,p.d*.5);
      }});
  site(groups.office,'southQDome','South Quarter Dome · Plaza','market',-5575,12506,0,27,27,24,k=>{
    k.shape(drum,0xc9c2b2,0,.4,0,50,.8,50);
    const n=k.detail?20:10,r=24,point=(a,b)=>[r*Math.cos(a)*Math.cos(b),1+20*Math.sin(b),r*Math.sin(a)*Math.cos(b)];
    // Two families of ribs cross each other to form the woven canopy.
    for(const dir of [-1,1])for(let i=0;i<n;i++)for(let j=0;j<6;j++){
      const a=2*pi*i/n,b0=.08+j*.23,b1=b0+.23;
      k.beam(0xf4f1e6,point(a+dir*j*.2,b0),point(a+dir*(j+1)*.2,b1),.24);
    }
    k.light(gold,0,3.4,0,14,.3,14);
    k.box(0x8a5a3a,0,1.9,0,13,2.4,13);
    if(k.detail)for(let i=0;i<8;i++)k.tree(17*Math.cos(i*pi/4),17*Math.sin(i*pi/4),6);
  },{core:true,zoom:125,pitch:33,mask:(u,v)=>Math.hypot(u,v)<25});
}

// Menara Saidah: cream classical frame, giant order on the podium, arches and pediments.
function saidah(building,edges){
  const cream=0xe9dcbf,shade=0xcdb98f;
  building(groups.office,'saidah','Menara Saidah','office','MENARA SAIDAH',cream,shade,94,pi,
    {extra:22,core:true,camera:{zoom:182,pitch:25},draw(k,p,h){
      rhythm(edges,p.paths[0],k,7,(face,n,len,lit,x,z,yaw)=>{
        const s=Math.sin(yaw),c=Math.cos(yaw);
        const at=(u,out)=>[x+c*u+s*out,z-s*u+c*out];
        const post=(u,out,r,y0,y1)=>{
          const [a,b]=at(u,out);
          k.shape(drum,cream,a,(y0+y1)/2,b,r,y1-y0,r);
          face(white,u,y0+.4,out,r*1.5,.8,r*1.5);
          face(white,u,y1-.5,out,r*1.6,1,r*1.6);
        };
        if(len>18){
          // Colossal columns in front of the lobby, with an entablature.
          for(let i=0;i<=n;i++)post((i/n-.5)*(len-3),2.6,1.9,1,16);
          face(white,0,17,2,len+2,2,4.6);
          face(shade,0,18.5,2,len+3,1,5.2);
        }
        // Pilasters divide the middle floors; cornices break the shaft in thirds.
        for(let i=0;i<=n;i++)face(cream,(i/n-.5)*len,56,.55,1.7,74,1.2);
        for(const y of [44,70,h])face(white,0,y,.8,len+1.6,1.6,2);
        if(len>18){
          for(let i=0;i<n;i++){
            const [a,b]=at(((i+.5)/n-.5)*len,.9);
            k.shape(vault,white,a,h-5,b,.8,6,len/n*.72,yaw+pi/2);
          }
          const [a,b]=at(0,-2);
          k.shape(gable,cream,a,h+1,b,3.4,7,len*.6,yaw+pi/2);
          lit(gold,0,17.2,4.5,len,.3,.2);
        }
      });
      k.box(cream,0,h+4,0,p.w*.6,7,p.d*.6);
      for(const s of [-1,1])for(const t of [-1,1]){
        k.shape(drum,cream,s*p.w*.4,h+4,t*p.d*.4,5,7,5);
        k.shape(dome,0x9a7b4c,s*p.w*.4,h+7.4,t*p.d*.4,5.6,5.6,5.6);
      }
      k.shape(drum,white,0,h+10,0,17,5,17);
      k.shape(dome,0xa88a57,0,h+12.4,0,17.6,15,17.6);
    }});
}

// Hokkien roof: tiled gable with an upswept ridge.
export function swallow(k,x,z,w,d,y,r){
  k.shape(gable,0x7a3f2c,x,y,z,w+2,r,d+2.4);
  const n=k.detail?10:4,top=t=>[x+t*(w/2+1.8),y+r+.35+1.9*Math.abs(t)**3,z];
  for(let i=0;i<n;i++)k.beam(0xb9ad96,top(2*i/n-1),top(2*(i+1)/n-1),.32);
  if(!k.detail)return;
  for(const s of [-1,1])for(let j=-w/2;j<=w/2;j+=1.4)
    k.beam(0x65321f,[x+j,y+r,z],[x+j,y+.12,z+s*(d/2+1.1)],.11);
}

// Green Central City wraps the relocated wings of the 19th-century mansion.
function candraNaya(site,outline){
  const p=outline('centralCity');
  site(groups.culture,'candraNaya','Candra Naya old Chinese house','culture',p.x,p.z,p.angle,96,28,134,k=>{
    const {box,detail}=k;
    box(0xb9b1a3,0,.35,0,184,.7,46);
    // Open court from u=-14 to 40; podiums and towers stand on both sides.
    for(const [u,w,towers] of [[-54,74,[[-72,27,104],[-36,27,104]]],[67,48,[[69,42,121]]]]){
      block(k,u,0,w,45,19,0xd9d5ca,.7);
      for(const [x,tw,h] of towers){
        block(k,x,0,tw,30,h-19,0xe5e1d6,19.7);
        box(0x4c7d5c,x,h+2,0,tw*.6,3.4,16);
        for(const s of [-1,1])box(0x4c7d5c,x+s*tw*.46,(h+20)/2,0,1.4,h-20,30.8);
      }
    }
    k.text('GREEN CENTRAL CITY',91.4,14,0,26,pi/2,'#3c6a4b');
    // Main hall, two side wings and the rear pavilion around small courts.
    const hall=(x,z,w,d,h,r,front)=>{
      box(0xf3ead6,x,.7+h/2,z,w,h,d);
      box(0x7c2f22,x,1.2,z,w+.4,1,d+.4);
      if(front)for(let i=0;i<=5;i++){
        const u=x+(i/5-.5)*(w-1.4);
        k.shape(drum,0x8e2a1e,u,.7+h/2,z+front*(d/2+2),.7,h,.7);
        if(i<5&&detail)box(0x5b2a1d,u+(w-1.4)/10,2.6,z+front*(d/2+.1),2.2,3.4,.2);
      }
      swallow(k,x,z+(front||0)*1,w,d+(front?3.6:0),.7+h,r);
    };
    // The ridge runs across the block, so the hall faces Jalan Gajah Mada.
    const yard=k.frame(13,0,0);
    yard(0xc9b99c,0,.75,0,52,.12,44);
    hall(12,-15.5,34,7,4.2,2.6,1);
    hall(12,15.5,34,7,4.2,2.6,-1);
    hall(10,0,24,12,5.6,4.4,0);
    for(let i=0;i<=4;i++)k.shape(drum,0x8e2a1e,24,3.4,(i-2)*2.7,.7,5.4,.7);
    box(0x5b2a1d,22.1,3,0,.3,4,3.4);
    box(0x8d2b20,22.4,5.6,0,.5,.9,5);
    k.text('CANDRA NAYA',22.8,5.6,0,5,pi/2,'#5b1f17');
    hall(-8,0,8,20,3.6,2.4,0);
    if(!detail)return;
    for(const z of [-4,4]){
      k.light(0xe34a35,24.6,5.1,z,.8,1,.8);
      k.shape(foliage,0x4f7f43,33,1.9,z*2,2.4,2.2,2.4);
    }
    box(0x7fa7a4,32,.95,0,7,.2,5);
    k.tree(35,9,7);k.tree(35,-9,7);
  },{core:true,zoom:128,bearing:13,pitch:46,mask:p.mask});
}

function jiexpo(building,edges){
  building(groups.culture,'jiexpoTheatre','JIExpo Convention Centre & Theatre','culture','JIEXPO THEATRE',0x8b9ba4,0xc39a56,34,96*rad,
    {extra:14,core:true,roof:0xd5d7d5,camera:{zoom:150,pitch:31},draw(k,p,h){
      rhythm(edges,p.paths[0],k,2.2,(face,n,len,lit)=>{
        if(len<10)return;
        // Bronze fins of varying depth wrap the glass foyers.
        if(k.detail)for(let i=0;i<=n;i++)face(0xc39a56,(i/n-.5)*len,h*.58,1.2+.7*Math.sin(i*.42),.34,h*.74,1.4);
        face(white,0,h-.6,1.2,len+2.4,1.8,3.4);
        lit(gold,0,h*.2,1,len,.4,.3);
      });
      // Stage house over the three-tier auditorium.
      k.box(0x5d6b73,0,h+4,-6,38,8,24);
      k.box(0xc39a56,0,h+8.3,-6,39,.7,25);
    }});
  for(const [id,name,bearing] of [['jiexpoHallA','Jakarta International Expo',11],['jiexpoHallB','',100],['jiexpoHallC','',100],['jiexpoHallD','',92]])
    building(groups.culture,id,name,'culture',name?'JIEXPO KEMAYORAN':'JIEXPO',0xe5e8e8,0x1f64a8,14,bearing*rad,
      {extra:12,core:true,roof:0xd8dcdc,camera:{zoom:330,pitch:38},draw(k,p,h){
        // Column-free exhibition bays below a row of shallow barrel roofs.
        const n=Math.max(3,Math.round(p.w/24)),span=p.w*.9/n;
        for(let i=0;i<n;i++){
          const x=(i-(n-1)/2)*span;
          if(!p.mask(x,0)||!p.mask(x,p.d*.3)||!p.mask(x,-p.d*.3))continue;
          k.shape(vault,i%2?0xf1f3f2:0xdfe5e7,x,h-.3,0,p.d*.8,9,span,pi/2);
          k.box(0x1f64a8,x+span/2,h+.6,0,.8,1.2,p.d*.8);
        }
        rhythm(edges,p.paths[0],k,12,(face,m,len)=>{
          if(len<14)return;
          face(0x1f64a8,0,h-1.4,.6,len,1.8,.8);
          if(k.detail)for(let i=0;i<m;i++)face(0x8d9aa0,((i+.5)/m-.5)*len,3,.5,7.4,5.4,.4);
        });
      }});
}

// Taman Ismail Marzuki after the 2022 renovation, as one group of buildings.
function marzuki(site,outline,shell,edges){
  const x=470,z=955,plan=Object.fromEntries(['timLong','timDome','timPark','timTheatre','timGraha'].map(id=>[id,outline(id,[x,z])]));
  const all=Object.values(plan),{timLong:long,timDome:planet,timPark:park,timTheatre:theatre,timGraha:graha}=plan;
  site(groups.culture,'marzuki','Taman Ismail Marzuki','culture',x,z,0,185,185,66,k=>{
    // Library and artists' lodge: a thin slab on columns. The openings rise and
    // fall like the notes of Rayuan Pulau Kelapa.
    const slab=k.frame(long.x-x,long.z-z,long.angle),lit=k.frame(long.x-x,long.z-z,long.angle,true);
    const bays=k.detail?46:23,step=long.w/bays;
    const top=i=>36+14*Math.abs(Math.sin(i/bays*7.3))*(.55+.45*Math.cos(i/bays*3));
    for(let i=0;i<bays;i++){
      const u=(i+.5)*step-long.w/2,h=top(i);
      slab(i%2?0xd6d2c8:concrete,u,7+(h-7)/2,0,step+.04,h-7,long.d);
      for(const s of [-1,1]){
        if(i%3===0)slab(0xb9b5ab,u,3.5,s*long.d*.38,.8,7,.8);
        const floors=k.detail?Math.floor((h-9)/3.6):3;
        for(let f=0;f<floors;f++){
          const note=(i*7+f*5)%9;
          if(note>5)continue;
          slab(note===2?0x9c6b3f:glass,u,9.6+f*(k.detail?3.6:11),s*(long.d/2+.05),step*(note<3?.72:.46),k.detail?2.3:7,.3);
        }
      }
    }
    lit(gold,0,6.7,0,long.w*.98,.3,long.d*.5);
    // Planetarium.
    shell(k,planet,8,0xe3dfd3,0x8c6b45,'culture',0x9fa98a,true);
    const px=planet.x-x,pz=planet.z-z;
    k.shape(drum,0xf1eee4,px,11,pz,29,8,29);
    k.shape(drum,0x8c6b45,px,15.2,pz,31,.8,31);
    k.shape(dome,0xd9dee0,px,15.5,pz,28,26,28);
    k.m.shape(drum,gold,px,14.6,pz,29.3,.3,29.3,0,false,true);
    if(k.detail)for(let i=0;i<12;i++){
      const a=i*pi/6,q=b=>[px+14.1*Math.cos(a)*Math.cos(b),15.5+13.1*Math.sin(b),pz+14.1*Math.sin(a)*Math.cos(b)];
      for(let j=0;j<5;j++)k.beam(0xb5bdc1,q(j*.3),q((j+1)*.3),.1);
    }
    // Parking structure below terraces of planting.
    shell(k,park,11,0xcac6ba,0x6b8a52,'culture',0x7f9c5e,true);
    for(let i=0;i<3;i++)k.frame(park.x-x,park.z-z,park.angle)(i%2?0x93ad6c:0x6f9150,-6+i*5,11.7+i*1.2,0,park.w*(.6-.14*i),1.3,park.d*(.62-.14*i));
    // Teater Jakarta: broad stepped roof, glazed foyer and tall stage house.
    shell(k,theatre,18,0xcdb593,0x7a4a30,'culture',0x8d8f8c,false);
    const tx=theatre.x-x,tz=theatre.z-z,stage=k.frame(tx,tz,theatre.angle);
    stage(0x7a4a30,0,20,0,58,4,54);
    stage(0xb9b7ad,0,22.4,0,60,.9,56);
    stage(0x946445,-4,27,-6,32,11,26);
    stage(0xd8d3c6,-4,32.9,-6,33.4,.9,27.4);
    // Graha Bhakti Budaya.
    shell(k,graha,14,0xd9cfbd,0x9b5b38,'culture',0x9a9c98,false);
    k.frame(graha.x-x,graha.z-z,graha.angle)(0x9b5b38,0,17,0,26,6,22);
    for(const [p,title,bearing,y] of [[theatre,'TEATER JAKARTA',118,14],[graha,'GRAHA BHAKTI BUDAYA',93,11],[planet,'PLANETARIUM',118,5.6]]){
      let best;
      edges(p.paths[0],(a,b,len,u,v,yaw)=>{
        const score=Math.min(len,34)*(1.1+Math.cos(yaw-bearing*rad));
        if(!best||score>best.score)best={score,u,v,yaw,len};
      });
      const w=Math.min(24,best.len*.8);
      k.frame(best.u,best.v,best.yaw)(steel,0,y,.8,w,w*.17,.5);
      k.text(title,best.u+Math.sin(best.yaw)*1.15,y,best.v+Math.cos(best.yaw)*1.15,w,best.yaw,'#5b3a28');
    }
  },{core:true,zoom:305,bearing:128,pitch:41,clear:true,
    // Also clear the pre-renovation library, cinema and parking blocks.
    mask:(u,v)=>all.some(p=>p.mask(u,v))||Math.hypot(u,v)<.5||Math.hypot(u-53,v+155)<28||Math.hypot(u+3,v+160)<28||(u>-135&&u<-15&&v>-55&&v<75)});
}

export function jakartaSites({site,building,outline,shell,edges,facade}){
  citySite(building,edges,facade);
  tzuChi(building);
  southQuarter(site,building,edges);
  saidah(building,edges);
  candraNaya(site,outline);
  jiexpo(building,edges);
  marzuki(site,outline,shell,edges);
}
