import * as THREE from 'three';
import { rhythm, swallow } from './jakarta-sites.js';
import { lodgings, campuses } from './bodetabek-sites.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf5f1e7,steel=0x46545c,glass=0x3a6579,gold=0xffcb7d,tile=0xa34a36;
const drum=new THREE.CylinderGeometry(.5,.5,1,24);
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const tng='Tangerang',tgs='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';

// id, name on the map, sign, height, approach bearing, cladding, brand colour, facade, clear camera side
const hotels=[
  [tng,['htlSollMarina','Grand Soll Marina Hotel','SOLL MARINA',36,66,0xe6dcc8,0x2c5d86,'bands']],
  [tng,['htlLumo','Lumo Hotel','LUMO HOTEL',18,78,0xe9e5dc,0x3c4a52,'frames']],
  [tng,['htlKyriad','Kyriad Hotel Airport Jakarta','KYRIAD',29,-110,0xefe9de,0xb4304a,'pixels']],
  [tng,['htlOlive','Hotel Olive Tangerang','HOTEL OLIVE',37,82,0xe8e4d0,0x74803a,'frames']],
  [tng,['htlQubika','Qubika Hotel','QUBIKA',19,70,0xe4e1da,0xd98a2b,'pixels']],
  [tng,['htlDays','Days Hotel & Suites by Wyndham','DAYS HOTEL',29,118,0xece6d8,0x2a64a8,'bands']],
  [tgs,['htlFiducia','Hotel Fiducia','FIDUCIA',18,-91,0xe9dfcd,0x8a3b3f,'frames']],
  [tgs,['htlStarletBsd','Starlet Hotel','STARLET',22,10,0xf0eee8,0xc63d6b,'pixels']],
  [tng,['htlAllium','Allium Tangerang Hotel','ALLIUM',37,-171,0xe5ddd0,0x6b4a86,'frames']],
  [tng,['htlFaveHasyim','Favehotel Hasyim Ashari','FAVEHOTEL',28,-27,0xf4f0ee,0xd9287e,'pixels']],
  [tgs,['htlPopBsd','POP Hotel','POP! HOTEL',25,-45,0xf2f2e6,0x8cbf2f,'pixels']],
  [tgs,['htlPranaya','Pranaya Boutique Hotel','PRANAYA',22,-179,0xe6d8bf,0x7a5238,'batik',-162]],
  [tng,['htlPopAirport','POP! Hotel','POP! HOTEL',22,20,0xf4efe2,0xf07f22,'pixels']],
  [tng,['htlFairfield','Fairfield Marriott','FAIRFIELD',37,-154,0xe4e2da,0x2f6a86,'bands']],
  [tng,['htlOrchardz','Orchardz Hotel','ORCHARDZ',30,-150,0xe9e0ce,0x86408a,'frames']],
  [tng,['htlIbisAirport','Ibis Budget · Bandara Soekarno-Hatta','IBIS BUDGET',33,-157,0xeef1f3,0x2a8fd0,'pixels']],
  [tng,['htlThe101','The101 Hotel','THE 101',37,-75,0xd9d6cf,0xe0a02c,'frames']],
  [tng,['htlStarletAir','Starlet Hotel Jakarta Airport','STARLET',26,9,0xf0eee8,0xc63d6b,'pixels']],
  [tgs,['htlCitradream','Hotel Citradream Bintaro','CITRADREAM',30,-142,0xefeadb,0xd8542c,'pixels']],
  [bog,['htlRoyalBgr','Royal Padjadjaran Hotel','ROYAL PADJADJARAN',28,85,0xe9dcc0,0x8c6a2c,'batik']],
  [bog,['htlSwissBgr','Swiss-Belhotel Bogor','SWISS-BELHOTEL',72,170,0xe7ddca,0x9f2f38,'frames',140]],
  [bog,['htlWhizBgr','Whiz Prime Hotel Pajajaran Bogor','WHIZ PRIME',33,80,0xeeeae2,0x1f8f8a,'pixels']],
  [bog,['htlSaveroBgr','Hotel Savero Style Bogor','SAVERO STYLE',26,81,0xf3ece3,0x684b41,'frames']],
  [bog,['htlAmarisBgr','Hotel Amaris Padjajaran','AMARIS',26,-81,0xf1ece0,0xc44537,'pixels']],
  [bog,['htlIpbCc','IPB Convention Center Hotel','IPB CONVENTION HOTEL',26,23,0xeae3d2,0x26558a,'bands']],
  [bog,['htlLuminor','Luminor Hotel Padjadjaran Bogor','LUMINOR',33,-155,0xe6e4e0,0xb8912f,'bands']],
  [bog,['htlAmarisPakuan','Amaris Hotel Pakuan Bogor','AMARIS',21,-56,0xf1ece0,0xc44537,'pixels']],
  [bog,['htlSwissBelinn','Swiss-Belinn Bogor','SWISS-BELINN',36,-49,0xebe4d6,0x9f2f38,'bands']],
  [dep,['htlFaveMargonda','favehotel Margonda','FAVEHOTEL',28,-130,0xf4f0ee,0xd9287e,'pixels']],
  [bog,['htlBigland','Bigland Sentul Hotel & Convention','BIGLAND',30,-90,0xe8e1d2,0x3a6f9c,'bands']],
  [bog,['htlAgria','Hotel Agria Bogor','AGRIA',18,-33,0xece4d0,0x4d7f45,'frames']],
  [bks,['htlAmarisKal','Amaris Hotel Kalimalang Bekasi','AMARIS',52,173,0xf1ece0,0xc44537,'pixels']],
  [bks,['htlAmarisBks','Amaris Hotel Bekasi Barat','AMARIS',30,-156,0xf1ece0,0xc44537,'pixels']],
  [bks,['htlSwissExpress','Swiss-Bel Express','SWISS-BEL EXPRESS',26,103,0xefe9dc,0x9f2f38,'pixels']],
  [bks,['htlSahidCik','Hotel Sahid Jaya','SAHID JAYA',22,-34,0xe8d9bd,0x8a4f2c,'batik']],
  [bks,['htlIbisCik','Ibis Budget · Cikarang','IBIS BUDGET',18,92,0xeef1f3,0x2a8fd0,'pixels']],
  [bks,['htlGrandCik','Hotel Grand Cikarang','GRAND CIKARANG',21,-46,0xecdfc4,0x9a3f34,'frames']],
  [bks,['htlGtv','GTV Hotel','GTV HOTEL',33,-3,0xe5e3dd,0x2c4f7c,'bands']],
  [bks,['htlSakura','Sakura Park Hotel','SAKURA PARK',22,-118,0xf3ebe6,0xc7617f,'frames']]
];

const schools=[
  [tng,['kmpUntara','Universitas Tangerang Raya · STIE Indonesia School Of Management','UNIVERSITAS TANGERANG RAYA',18,-1,0xece6d6,0x2f6aa8,'grid']],
  [tng,['kmpInsan','Universitas Insan Pembangunan Indonesia','INSAN PEMBANGUNAN',26,20,0xe9e2cf,0x3d7a4d,'grid']],
  [tng,['kmpLp3i','Politeknik LP3I Cimone','POLITEKNIK LP3I',18,7,0xe6e8e8,0x1f5ca3,'fins']],
  [tng,['kmpAbditama','Universitas Cendekia Abditama','CENDEKIA ABDITAMA',22,-111,0xeee5d0,0xa8442f,'grid']],
  [tgs,['kmpMnp','Politeknik Multimedia Nusantara','MULTIMEDIA NUSANTARA',22,-108,0xd6d8d6,0x2f6f9c,'fins']],
  [tng,['kmpUmt','Universitas Muhammadiyah Tangerang','UMT',30,-179,0xeceadb,0x2c4f96,'arches']],
  [tng,['kmpUnis','Universitas Islam Syekh Yusuf Tangerang','UNIS TANGERANG',18,179,0xf0ead6,0x2f7f56,'arches']],
  [tng,['kmpRaharja','Universitas Raharja','RAHARJA',16,-153,0xe8e6df,0xc0632a,'fins',125]],
  [tng,['kmpAso','Binus ASO School of Engineering','BINUS ASO',16,-103,0xd9dcdc,0xd9822b,'fins']],
  [tgs,['kmpItts','Institut Teknologi Tangerang Selatan','ITTS',17,112,0xe7e4da,0x34699a,'grid']],
  [tgs,['kmpIchsan','Universitas Ichsan Satya','ICHSAN SATYA',17,103,0xefe7d6,0x7a3f6a,'grid']],
  [bog,['kmpBoash','Politeknik Digital Boash Indonesia','BOASH INDONESIA',15,87,0xe2e4e2,0x2d6fb0,'fins']],
  [dep,['kmpSwadharma','Politeknik Swadharma','SWADHARMA',16,5,0xece3cf,0x1f7f86,'grid']],
  [dep,['kmpUpn','Universitas Pembangunan Nasional "Veteran" Jakarta','UPN VETERAN JAKARTA',22,123,0xeee9da,0x3f7a48,'grid']],
  [bog,['kmpUika','Universitas Ibnu Khaldun','IBNU KHALDUN',16,-94,0xf0ead6,0x2f7f56,'arches']],
  // Eight storeys according to the opening coverage; the mapped 92 m is far too tall.
  [bog,['kmpBpjs','Institut BPJS Ketenagakerjaan','INSTITUT BPJS TK',34,-34,0xe4e8e4,0x2f8f4e,'fins',-62]],
  [dep,['kmpGunaE','Universitas Gunadarma Kampus E','GUNADARMA',18,-179,0xe9e2ee,0x6b3f8c,'grid']],
  [dep,['kmpGunaH','Kampus H Universitas Gunadarma','GUNADARMA',20,-2,0xe9e2ee,0x6b3f8c,'grid']],
  [bog,['kmpTazkia','Institut Tazkia','TAZKIA',17,-63,0xf0e8d4,0x1f6f7c,'arches']],
  [bks,['kmpUnkris','Universitas Krisnadwipayana','UNKRIS',19,75,0xece4d0,0x8c3a3a,'grid']],
  [bks,['kmpUia','Universitas Islam As-Syafiiyah','AS-SYAFIIYAH',16,99,0xf0ead6,0x2f7f56,'arches']],
  [bks,['kmpGunaJ1','Universitas Gunadarma Kampus J1','GUNADARMA',26,3,0xe9e2ee,0x6b3f8c,'grid']],
  [bks,['kmpGunaJ2','Universitas Gunadarma Kampus J2','GUNADARMA',18,8,0xe9e2ee,0x6b3f8c,'grid',-25]],
  [bks,['kmpEsaHi','Universitas Esa Unggul','ESA UNGGUL',22,88,0xe5e9ec,0x2470b8,'fins']],
  [bks,['kmpUbhara','Universitas Bhayangkara Jakarta Raya','BHAYANGKARA',26,40,0xe8e2d2,0x6a4a2f,'grid']],
  [bks,['kmpUsni','Universitas Satya Negara Indonesia (Kampus B USNI)','USNI',18,-22,0xece7da,0x2f5fa0,'grid']],
  [bks,['kmpPelita','Universitas Pelita Bangsa','PELITA BANGSA',22,-35,0xe8e8e2,0xd07a28,'fins']],
  [bks,['kmpItsb','Institut Teknologi Sains Bandung','ITSB',18,165,0xdfe2e0,0x3f7f8c,'fins']]
];

// Drawn below the sign line, so no second board: walls with galleries under
// one pitched roof per wing. Wings are [x,z,width,depth,rise,yaw] in outline axes.
const lowRise=[
  [tng,'htlSahid','Hotel Sahid Mutiara Karawaci','hotel','SAHID MUTIARA',0xeadcc0,0x8a4f2c,17,59,[[0,7,39,18,6],[12.5,-3,14,26,6]]],
  [tng,'htlYasmin','Yasmin Hotel','hotel','YASMIN HOTEL',0xefe5cd,0x5f7f4a,15,-91,[[12,10.5,47,23,6.5],[-10,-7,24,28,6],[-24,-3.5,24,15,5]]],
  [tng,'htlElHajj','Hotel Grand El Hajj','hotel','GRAND EL HAJJ',0xf0e8d2,0x2f7f56,14,-154],
  [bog,'htlSahira','Butik Hotel Sahira · Sahira Butik','hotel','SAHIRA BUTIK',0xf1e6cc,0x6a7f4c,14,-14,[[-28.7,3,16,57,5.5],[4,-16,66,29,7]]],
  [bog,'htlSahira2','The Sahira Hotel','hotel','THE SAHIRA',0xf0e3c6,0x7a5a3a,17,53],
  [bog,'htlPangrango','Asana Grand Pangrango Hotel · sasana Grand Pangrango','hotel','GRAND PANGRANGO',0xecdcbc,0x8a4a34,18,81],
  [bog,'htlDanaya','D\'Anaya Hotel Bogor','hotel','D\'ANAYA',0xe9dfca,0x7a4a5a,17,37],
  [tng,'kmpSriwijaya','STABN Sriwijaya','campus','STABN SRIWIJAYA',0xf0e4c6,0xb07a2c,13,29],
  [tgs,'kmpIti','Institut Teknologi Indonesia','campus','ITI SERPONG',0xece3d0,0x2f5f94,13,178],
  [tgs,'kmpIti2','','campus','',0xe8dcc4,0x2f5f94,9,178],
  [dep,'kmpSahid','Politeknik Sahid','campus','POLITEKNIK SAHID',0xeee2c8,0x8a4f2c,14,67],
  [bog,'kmpNusaBangsa','Universitas Nusa Bangsa','campus','NUSA BANGSA',0xeee6d2,0x3f7f56,13,-75],
  [bog,'kmpTamanKencana','Kampus IPB Taman Kencana','campus','IPB TAMAN KENCANA',0xf5f1e4,0x4d6250,9,-59,[[8.5,-16,46,29,7],[-2,19.5,60,22,6],[9,3,8,12,3]]],
  [bog,'kmpPolbangtan','Politeknik Pembangunan Pertanian','campus','POLBANGTAN',0xefe9d6,0x4c8a3f,9,105,
    [[-38.5,14,18,36,5],[-42,-10,25,15,5],[5,-5.5,70,16,5,-.135],[43.5,0,15,76,5,-.146],[0,21,15,36,4.5,-.135]]],
  [dep,'kmpPnj','Politeknik Negeri Jakarta · Gedung J, Administrasi Politeknik Negeri Jakarta','campus','POLITEKNIK NEGERI JAKARTA',0xe9dcc4,0x1f8a94,12,180,
    [[0,-13.5,54,15,6],[-10,-1,16,18,5],[18.5,7,15,36,5.5]]],
  [bks,'kmpUbhara2','','campus','',0xe8e2d2,0x6a4a2f,16,36],
  [bks,'kmpSawit','Politeknik Kelapa Sawit Citra Widya Edukasi','campus','CITRA WIDYA EDUKASI',0xefe8d2,0x4c8a3f,13,-37],
  [bks,'kmpSttd','Sekolah Tinggi Transportasi Darat','campus','TRANSPORTASI DARAT',0xe9e8e0,0x2b5a94,12,-95],
  [bks,'kmpAtmi','Politeknik Industri ATMI Cikarang','campus','ATMI CIKARANG',0xe6e4da,0x2f6f9c,13,50]
];

function lowRises(building,edges){
  for(const [group,id,name,kind,title,paint,accent,h,bearing,wings] of lowRise){
    building(group,id,name,kind,title,paint,accent,h,bearing*rad,{extra:12,compact:h<14.5,roof:0x9b8577,
      camera:{zoom:kind==='hotel'?120:130,pitch:33},draw(k,p,h,entry){
        rhythm(edges,p.paths[0],k,4.4,(face,n,len,lit)=>{
          if(len<4)return;
          for(let i=0;i<=n;i+=k.detail?1:2)face(white,(i/n-.5)*len,h/2,.7,.55,h,1);
          for(let y=4.2;y<h-1;y+=3.7){
            face(paint,0,y,.7,len,.35,1.5);
            if(k.detail)face(accent,0,y+1,1.25,len,.16,.14);
          }
          face(accent,0,h-.2,.7,len+1,.7,2);
          lit(gold,0,h-.8,1,len,.16,.2);
        });
        // The galleries would cover the small sign of the shared compact porch.
        if(entry&&h<14.5){
          const {x,z,yaw}=entry;
          board(k,x+1.2*Math.sin(yaw),z+1.2*Math.cos(yaw),yaw,5.5,Math.min(17,entry.width),title,accent);
        }
        // One ridge for a plain block. Broken outlines list their wings.
        for(const [x,z,w,d,r,yaw=0] of wings||[[0,0,p.w,p.d,Math.min(7,p.d*.27)]])
          k.shape(hip,group===bog&&kind==='campus'?0x9c4a33:tile,x,h+r/2+.1,z,w+3,r,d+3,yaw);
      }});
  }
}

// The shared tables put a plant room over the middle of the outline. On L and
// U shaped plans it would hang over the court, so look for the widest spot.
const fits=(p,x,z,w,d)=>[-3,-2,-1,0,1,2,3].every(i=>[-3,-2,-1,0,1,2,3].every(j=>p.mask(x+i*w/6,z+j*d/6)));
// Neighbours stand within a few metres of these doors: no driveway or canopy.
const tight=new Set(['htlFairfield','htlThe101','htlIbisAirport','htlPopAirport']);
// Only the narrow end of this outline is open to the street: [x,z,yaw,width].
const gates={htlPranaya:[-17,-3.5,-pi/2,11]};
// The map puts a separate sliver of a tower in the notch of this plan. Keep the
// forecourt with the building, so that nothing stands in front of its door.
// The tall bounds are needed too: fitSites spares blocks far above a site.
const court=p=>(u,v)=>p.mask(u,v)||u>-28&&u<3&&v>0&&v<24;
const roofed=({building,outline},extras={})=>(group,id,name,kind,title,paint,accent,h,bearing,options)=>
  building(group,id,name,kind,gates[id]?'':title,paint,accent,h,bearing,{...options,compact:options.compact||tight.has(id)||h<24,
    extra:id==='kmpBpjs'?56:options.extra,
    camera:{...options.camera,zoom:Math.max(options.camera.zoom,h*2.75),...id==='kmpBpjs'&&{mask:court(outline(id))}},draw(k,p,h,door){
    const [x,z,yaw,width]=gates[id]||[],entry=door||{x,z,yaw,width};
    if(!door){
      const f=k.frame(x,z,yaw);
      f(0x704833,0,2,.32,5,4,.7);f(accent,0,5,.8,width,1.2,2);
    }
    const hotel=kind==='hotel',centred=fits(p,0,0,p.w*(hotel?.44:.6),hotel?Math.min(12,p.d*.5):p.d*.6);
    options.draw(k,centred?p:{...p,mask:()=>false},h,entry);
    if(!centred){
      let best;
      for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
        const x=i*p.w/20,z=j*p.d/20;
        for(const [w,d] of [[22,9],[9,22],[14,9],[9,14],[8,6],[5,5]])if(fits(p,x,z,w+3,d+3)){
          const score=w*d-Math.hypot(x,z);
          if(!best||score>best.score)best={x,z,w,d,score};
        }
      }
      if(best){
        k.box(hotel?steel:paint,best.x,h+1.9,best.z,best.w,3.8,best.d);
        k.box(accent,best.x,h+4.1,best.z,best.w+1.2,.7,best.d+1.2);
      }
    }
    if(!hotel&&h<24){
      // Plain porch over the door. The name is already on the parapet.
      const f=k.frame(entry.x,entry.z,entry.yaw),w=Math.min(15,entry.width+1);
      f(white,0,5,1.7,w,2.2,3.4);f(accent,0,6.2,1.7,w+.5,.4,3.8);
      for(const s of [-1,1])f(white,s*(w/2-.7),2,3,.6,4,.6);
    }
    extras[id]?.(k,p,h,entry);
  }});

const board=(k,x,z,yaw,y,w,title,color)=>{
  k.frame(x,z,yaw)(color,0,y,.35,w+.8,w*.16+.8,.7);
  k.text(title,x+.95*Math.sin(yaw),y,z+.95*Math.cos(yaw),w,yaw,hex(color));
};

// Room block standing on a podium, long sides facing local z.
function slab(k,x,z,w,d,base,h,paint,accent,yaw=0){
  k.building(x,z,w,d,h,paint,null,yaw,base);
  const f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true),n=Math.round(w/(k.detail?4:12));
  f(accent,0,base+h+.8,0,w+.8,1.6,d+.8);
  f(steel,0,base+h+3,0,w*.3,3,d*.45);
  for(const s of [-1,1]){
    f(paint,s*w/2,base+h/2,0,1.4,h+.4,d+1.4);
    for(let i=1;i<n;i++)f(i%4===2?accent:paint,(i/n-.5)*w,base+h/2,s*(d/2+.45),.4,h,1);
    lit(gold,0,base+h-.4,s*(d/2+1),w,.2,.2);
  }
}

function landmarks({site,building,outline,edges}){
  // Shopping podium with a hotel at either end of the roof.
  building(tng,'htlSwissAirport','Airport Hub · Swiss-Belhotel Airport · Zest Hotel Airport Jakarta','hotel','AIRPORT HUB',
    0xe6e0d3,0x2f6480,13,15*rad,{extra:30,camera:{zoom:215,pitch:27,bearing:28},draw(k,p,h,entry){
      rhythm(edges,p.paths[0],k,6,(face,n,len,lit,x,z)=>{
        const main=Math.hypot(x-entry.x,z-entry.z)<1;
        face(glass,0,3,.3,len*.96,5,.5);
        face(0xf3efe6,0,6.6,.9,len+.6,.8,2);
        if(k.detail)for(let i=0;i<n;i++)if(!main||Math.abs((i+.5)/n-.5)*len>15)
          face([0xd8733a,0x3f8aa0,0xe0b04a,0x9c4650][i%4],((i+.5)/n-.5)*len,8,.8,len/n*.7,1.2,.5);
        lit(gold,0,5.8,1,len,.2,.3);
      });
      slab(k,-33,6,50,17,h,18,0xe7ddca,0x9f2f38);
      slab(k,29,6,54,17,h,14.5,0xf2f2ea,0x7ab33c);
      if(k.detail)for(let i=0;i<13;i++)for(let j=0;j<4;j++)if((i*5+j*3)%7<2)for(const s of [-1,1])
        k.box(i%2?0x7ab33c:0xe9803a,29+(i-6)*4.1,h+2+j*3.5,6+s*8.8,1.8,2.7,.6);
      for(const s of [-1,1]){
        const yaw=s>0?0:pi,z=6+s*9.4;
        board(k,-33,z,yaw,h+14.5,24,'SWISS-BELHOTEL',0x9f2f38);
        board(k,29,z,yaw,h+11.4,17,'ZEST HOTEL',0x5f9430);
      }
      // Pool deck between the two hotels.
      k.box(0xc9b58d,-2,h+.4,5,10,.8,20);
      k.m.shape(new THREE.BoxGeometry(),0x3aa0b8,-2,h+.9,5,6,.3,15,0,true);
    }});

  // Eight storeys sweeping round the pool, above a two storey base.
  building(bog,'htlHarrisSentul','HARRIS Hotel Sentul City Bogor','hotel','HARRIS',0xf2eee4,0xe8762c,9,-115*rad,
    {extra:28,camera:{zoom:160,pitch:32,bearing:-88},draw(k,p,h,entry){
      const path=[[-31,-20],[-18,-20],[-6,-20],[5,-20]],n=k.detail?7:4,turn=[];
      for(let i=1;i<=n;i++){const a=i/n*pi/2;turn.push([5+17*Math.sin(a),-3-17*Math.cos(a)]);}
      path.push(...turn,[22,9],[22,21],[22,33]);
      const top=21;
      for(let i=1;i<path.length;i++){
        const [a,b]=[path[i-1],path[i]],len=Math.hypot(b[0]-a[0],b[1]-a[1]),yaw=Math.atan2(a[1]-b[1],b[0]-a[0]);
        const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,f=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true),w=len+.4;
        // Segments overlap on the inside of the bend and close on the outside.
        const bend=i>3&&i<=3+n,out=bend?2*24*Math.tan(pi/4/n)+.1:w;
        f(0xf2eee4,0,h+top/2,0,w,top,13);
        f(0xf2eee4,0,h+top/2,-5.8,out,top,1.6);
        for(let j=0;j<6;j++){
          f(glass,0,h+2+j*3.5,0,w-.8,1.9,13.3);
          if(bend)f(glass,0,h+2+j*3.5,-6.6,out,1.9,.3);
          f(j%2?0xe8762c:0xf6f3ea,0,h+3.6+j*3.5,-6.9,out,.6,1.2);
          f(0xf6f3ea,0,h+3.6+j*3.5,6.9,w,.6,1.2);
        }
        f(0xe8762c,0,h+top+.7,0,w,1.4,13.8);f(0xe8762c,0,h+top+.7,-6.2,out,1.4,1.6);
        lit(gold,0,h+top-.2,-7.2,out,.2,.2);
      }
      k.box(0xe8762c,-31.6,h+top/2+1,-20,2,top+3,14);
      k.box(0xe8762c,22,h+top/2+1,33.6,14,top+3,2);
      board(k,-12,-27.6,pi,h+top-2.6,22,'HARRIS HOTEL',0xe8762c);
      k.m.shape(new THREE.BoxGeometry(),0x3aa0b8,3,.5,7,17,.4,8,0,true);
      if(k.detail)for(const [x,z] of [[-6,12],[3,15],[9,20],[2,22]])k.tree(x,z,7);
    }});

  // Sundanese roofs over three wings that open towards the lake.
  building(bog,'htlAstonSentul','Aston Sentul Lake Resort','hotel','ASTON SENTUL',0xeadcbd,0x7a4630,18,180*rad,
    {extra:18,roof:0x9b8577,camera:{zoom:172,pitch:33},draw(k,p,h){
      rhythm(edges,p.paths[0],k,4.4,(face,n,len,lit)=>{
        for(let y=4;y<h-1;y+=3.5){
          face(0xd9c49c,0,y,.8,len,.35,1.7);
          if(k.detail)face(0x6b4a35,0,y+1,1.5,len,.16,.14);
        }
        for(let i=0;i<=n;i+=k.detail?1:2)face(0x8a6242,(i/n-.5)*len,h/2,.8,.5,h,1.4);
        lit(gold,0,h-.8,1,len,.18,.2);
      });
      k.shape(hip,tile,31,h+4,7,28,8,61);
      k.shape(hip,tile,-33,h+4,4.5,24,8,52);
      k.shape(gable,tile,0,h,-11,42,7,29);
      k.box(0xeadcbd,-3,h+4,-13,20,8,16);
      swallow(k,-3,-13,22,18,h+8,6);
      k.shape(hip,tile,-3,h+2.6,6,24,5,16);
    }});

  building(bks,'htlSantikaHi','Hotel Santika Premiere Harapan Indah','hotel','SANTIKA PREMIERE',0xe9e0cf,0x7a5a3a,12,-91*rad,
    {extra:42,camera:{zoom:180,pitch:28},draw(k,p,h,entry){
      rhythm(edges,p.paths[0],k,5,(face,n,len,lit)=>{
        for(let i=0;i<=n;i+=k.detail?1:2)face(0x7a5a3a,(i/n-.5)*len,h/2,.5,.6,h,1);
        if(k.detail)for(let i=0;i<n;i++)face(0xb98d58,((i+.5)/n-.5)*len,h-2.6,.6,len/n*.6,2,.4);
        lit(gold,0,h-.4,.8,len,.2,.2);
      });
      slab(k,3,-3,62,19,h,29,0xe9e0cf,0x7a5a3a);
      k.box(0x7a5a3a,-29,h+16,-3,7,35,21);
      for(const s of [-1,1])board(k,9,-3+s*10.4,s>0?0:pi,h+25,26,'SANTIKA PREMIERE',0x7a5a3a);
    }});

  // The hotel rises out of the existing mall, whose own model stays in place.
  const mall=outline('htlHarrisCbn');
  site(bog,'htlHarrisCbn','Hotel Harris · Cibinong City Mall','hotel',mall.x,mall.z,mall.angle,44,50,72,k=>{
    const f=k.frame(30,8,pi/2);
    slab(k,30,8,74,18,14,46,0xf2eee4,0xe8762c,pi/2);
    if(k.detail)for(let i=0;i<18;i++)for(let j=0;j<12;j++)if((i*7+j*5+i*j)%11<2)for(const s of [-1,1])
      f(j%2?0xe8762c:0xf0b04a,(i-8.5)*4.1,18+j*3.7,s*9.2,2,2.8,.6);
    for(const s of [-1,1])board(k,30+s*9.9,8,s*pi/2,54,24,'HARRIS HOTEL',0xe8762c);
  },{overlay:true,scaled:true,zoom:210,bearing:-38,pitch:28});

  // Two lecture wings and a colonnaded centre round the parade court.
  building(bog,'kmpUnhan','Universitas Pertahanan Republik Indonesia','campus','',0xf3efe4,0x4f6b4a,17,-90*rad,
    {extra:26,roof:0xa79a8a,camera:{zoom:255,pitch:33,bearing:-68},draw(k,p,h){
      const {box,shape,detail}=k,green=0x4f6b4a,roof=0x8f4634;
      rhythm(edges,p.paths[0],k,6,(face,n,len,lit)=>{
        for(let i=0;i<=n;i+=detail?1:2)face(white,(i/n-.5)*len,h/2,.9,1.1,h,1.8);
        for(let y=5;y<h-2;y+=4)face(0xdcd5c4,0,y,.4,len,.5,.8);
        face(white,0,h-.7,1.2,len+2,1.6,2.8);
        face(green,0,1,.6,len,1.6,1.4);
        lit(gold,0,h-1.8,1.2,len,.2,.2);
      });
      shape(hip,roof,-67.5,h+4.5,0,54,9,114);
      shape(hip,roof,65,h+4.5,0,52,9,114);
      shape(gable,roof,0,h,-34,92,8,46);
      // Raised assembly hall behind the portico.
      box(0xf3efe4,0,h+4,-31,40,12,32);
      box(green,0,h+10.2,-31,41.5,.8,33.5);
      shape(hip,roof,0,h+14.6,-31,44,8,36);
      box(gold,0,h+19.6,-31,.6,3,.6);
      box(0xd8d0bf,0,.7,-3,54,1.4,18);
      for(let i=0;i<5;i++)if(detail||i%2)box(0xcfc7b6,0,.5-i*.02,7+i*1.1,50,1.2-i*.22,1.2);
      box(0x3f5a62,0,8,-10.6,44,13,.6);
      for(let i=0;i<8;i++){
        shape(drum,white,(i-3.5)*6.3,9,3,1.9,15.4,1.9);
        if(detail)for(const y of [1.8,16.4])box(white,(i-3.5)*6.3,y,3,2.8,.8,2.8);
      }
      box(white,0,18.2,-3,50,3,15);
      shape(gable,white,0,19.7,-3,15,8,52,pi/2);
      shape(drum,gold,0,22.6,4.7,3.4,3.4,.4);
      k.light(gold,0,16.6,4.4,46,.25,.3);
      k.text('UNIVERSITAS PERTAHANAN',0,18.2,4.8,40,0,hex(green));
      for(const x of [-67.5,64.5]){
        box(white,x,h/2+1,57.5,20,h+2,4);
        box(green,x,4,59.7,6,8,.5);
        box(glass,x,12.4,59.7,13,4.4,.4);
        shape(gable,white,x,h+2,57.5,5,5,21,pi/2);
      }
      // Parade ground, flag and rows of trees.
      box(0x7f9c58,-22,.3,33,34,.5,34);box(0x7f9c58,20,.3,33,34,.5,34);
      box(0xc9beaa,-1,.25,34,8,.4,40);
      k.beam(steel,[-1,0,28],[-1,23,28],.22);
      box(0xd4312f,1.6,21.8,28,5,1.6,.1);box(white,1.6,20.2,28,5,1.6,.1);
      if(detail)for(const s of [-1,1])for(let i=0;i<4;i++)k.tree(-1+s*(12+i*8),48,8);
    }});
}

const extras={
  htlFairfield(k,p,h,entry){
    // Full height stair tower in the brand blue beside the entrance.
    k.frame(entry.x,entry.z,entry.yaw)(0x2f6a86,-entry.width*.5-9,h/2+1.5,.2,6,h+3,1.6);
  },
  htlGtv(k,p,h,entry){
    const f=k.frame(entry.x,entry.z,entry.yaw);
    for(const s of [-1,1])f(0x2c4f7c,s*(entry.width*.5+4),h/2+1.8,.4,3.2,h+3.6,1.8);
    f(0x2c4f7c,0,h+2.8,.4,entry.width+11.2,1.8,1.8);
  }
};

export function staySites(kit){
  const {building,edges}=kit;
  lodgings(roofed(kit,extras),edges,hotels);
  campuses(roofed(kit),edges,schools);
  lowRises(building,edges);
  landmarks(kit);
}
