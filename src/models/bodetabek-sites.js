import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { block, catalog, rhythm } from './jakarta-sites.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf5f1e7,steel=0x46545c,glass=0x3a6579,gold=0xffcb7d,tile=0xa34a36;
const drum=new THREE.CylinderGeometry(.5,.5,1,32);
const dome=new THREE.SphereGeometry(.5,32,12,0,2*pi,0,pi/2);
const spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
const hex=c=>'#'+c.toString(16).padStart(6,'0');

const tng='Tangerang',tgs='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';

// id, name on the map, sign, height, approach bearing, cladding, accent, facade
const malls=[
  [tng,['ciputraTgr','Mal Ciputra Tangerang','MAL CIPUTRA',22,-68,0xe9dccb,0x9c3f4c,'arcade']],
  [tng,['metropolis','Metropolis Mall','METROPOLIS',24,-47,0xefe4cf,0xb4472f,'boxes']],
  [tng,['balekota','Mall Balekota Tangerang','BALEKOTA',20,141,0xf0e5cc,0x2f7f6b,'wave']],
  [tng,['grandSerpong','Grand Serpong Mall','GRAND SERPONG',22,125,0xe8dfcf,0x7d5a94,'band']],
  [tng,['borobudurCld','Plaza Borobudur Ciledug','BOROBUDUR',18,-162,0xf1e4c6,0xd0432f,'band']],
  [tng,['cbdCiledug','CBD Ciledug','CBD CILEDUG',18,18,0xe7e3d8,0x2d6ea6,'boxes']],
  [tng,['dadapCity','Mall Grand Dadap City','DADAP CITY',18,134,0xefe3cc,0xc06a2e,'arcade']],
  [tgs,['wtcSerpong','Mall WTC Matahari','WTC MATAHARI',22,-91,0xece5d8,0xc8372f,'screen']],
  [tgs,['lotteBintaro','Lotte Mall','LOTTE MALL BINTARO',24,-13,0xebe7df,0xc62f36,'screen']],
  [tgs,['pamulangSq','Pamulang Square','PAMULANG SQUARE',18,-172,0xf1e2c2,0x3f7f4c,'arcade']],
  [dep,['dtcDepok','Depok Town Center','DTC SAWANGAN',18,173,0xf0e3c8,0x2c6fa8,'band']],
  [dep,['itcDepok','ITC Depok','ITC DEPOK',26,63,0xeceae2,0x1f5ca3,'band']],
  [dep,['plazaDepok','Plaza Depok','PLAZA DEPOK',21,-118,0xf0dfc2,0xb8402f,'arcade']],
  [dep,['transDepok','Transmart Depok','TRANSMART',22,176,0xe9eaea,0xd13a34,'boxes']],
  [bog,['btwBogor','Bogor Trade World','BOGOR TRADE WORLD',20,175,0xeee3cd,0x356b9f,'band']],
  [bog,['pgbBogor','PGB · Pusat Grosir Bogor','PGB BOGOR',18,89,0xf0e4c9,0xbf4a2f,'boxes']],
  [bog,['dewiSartika','Plaza Dewi Sartika','DEWI SARTIKA',18,87,0xe9dfcb,0x5a7f4c,'band']],
  [bog,['jembatanMerah','PJM (Plaza Jembatan Merah)','JEMBATAN MERAH',18,-167,0xf1e3cb,0xb3322c,'band']],
  [bog,['transYasmin','Transmart Yasmin Bogor','TRANSMART',22,10,0xe9eaea,0xd13a34,'boxes']],
  [bog,['lokasari','Lippo Mall Bogor · Eka Lokasari','LIPPO PLAZA BOGOR',24,-39,0xeadfca,0x7a5b3e,'terrace']],
  [bog,['cibinongSq','Mall Cibinong Square','CIBINONG SQUARE',18,71,0xf0e5cb,0x2f7f9a,'arcade']],
  [bog,['itcCibinong','ITC Cibinong Mall','ITC CIBINONG',20,119,0xeceae2,0x1f5ca3,'band']],
  [bog,['cityPoint','Robinson City Point Cibinong','CITY POINT',16,-126,0xf0e2c5,0xc9482f,'band']],
  [bog,['metmallCil','Metropolitan Mall Cileungsi','METROPOLITAN MALL',20,-48,0xe9e6d9,0x31647e,'wave']],
  [bks,['grandMallBks','Grand Mall Bekasi','GRAND MALL',22,-30,0xeee1c6,0xa8442f,'arcade']],
  [bks,['btcBekasi','Bekasi Trade Center · BTC Mall','BTC BEKASI',21,-115,0xeae5d8,0x2b62a0,'boxes']],
  [bks,['bluPlaza','Blu Plaza Bekasi','BLU PLAZA',22,-66,0xdfe6ea,0x1c6fb5,'wave']],
  [bks,['greenwalk','Green Walk Mall','GREEN WALK',12,-126,0xe9ecdf,0x5b9445,'garden']],
  [bks,['primaOrchard','Prima Orchard Trade Mall','PRIMA ORCHARD',22,23,0xefe6d2,0xc67a33,'band']],
  [bks,['pondokGede','Plaza Pondok Gede','PLAZA PONDOK GEDE',20,-46,0xf0e1c3,0x2f6ea0,'arcade']],
  [bks,['plazaCibubur','Plaza Cibubur','PLAZA CIBUBUR',18,70,0xeee4d0,0x3f8a56,'arcade']],
  [bks,['timesSquare','Cibubur Times Square','TIMES SQUARE',14,151,0xe5ddd0,0x99442f,'brick']],
  [bks,['citywalkCik','CityWalk Lippo Cikarang','CITYWALK',13,155,0xe8dcc6,0x8a5b3b,'dining']],
  [bks,['aeonDelta','AEON Mall Deltamas','AEON MALL DELTAMAS',21,14,0xeae6e0,0xb22371,'screen']],
  [bks,['proyekTc','Pasar Proyek Trade Center · Bekasi Junction','BEKASI JUNCTION',20,113,0xefe3c9,0xc4512f,'boxes']],
  [bks,['borobudurBks','Borobudur Bekasi','BOROBUDUR',18,149,0xf1e4c6,0xd0432f,'band']],
  [bks,['nagaPekayon','Mall Naga Pekayon','NAGA PEKAYON',16,-110,0xf0e6d0,0xc53a2f,'band']]
];

// Hospital groups share their brand colour.
const hospitals=[
  [bks,['siloamCik','Siloam Hospitals Lippo Cikarang','SILOAM HOSPITALS',37,-34,0xe9ecec,0x1f8a86]],
  [bks,['emcCibitung','RS EMC Cibitung','EMC',30,37,0xeef0ee,0x2f77b8]],
  [tng,['mkGading','RS Mitra Keluarga Gading Serpong','MITRA KELUARGA',33,-109,0xf0efe6,0x2f9a5c]],
  [tgs,['sariAsih','RS Sari Asih Bintaro','RS SARI ASIH',33,121,0xf1ece0,0x3f9a48]],
  [tgs,['mkBintaro','RS Mitra Keluarga Bintaro','MITRA KELUARGA',33,-83,0xf0efe6,0x2f9a5c]],
  [dep,['bundaMargonda','RSU Bunda Margonda','RSU BUNDA',33,-84,0xf4ecea,0xd0587f]],
  [bks,['herminaGW','Rumah Sakit Hermina Grand Wisata','RS HERMINA',33,123,0xf1efe6,0x3b9b4d]],
  [tng,['primayaTgr','Primaya Hospital Tangerang','PRIMAYA HOSPITAL',30,-59,0xeef0ee,0x2d6cb0]],
  [tgs,['herminaCpt','Rumah Sakit Hermina Ciputat','RS HERMINA',26,-68,0xf1efe6,0x3b9b4d]],
  [bks,['herminaGlx','Rumah Sakit Hermina Galaxy','RS HERMINA',26,-95,0xf1efe6,0x3b9b4d]],
  [bks,['primayaTimur','Primaya Hospital Bekasi Timur','PRIMAYA HOSPITAL',30,-120,0xeef0ee,0x2d6cb0]],
  [bks,['primayaBarat','Primaya Hospital Bekasi Barat','PRIMAYA HOSPITAL',30,-1,0xeef0ee,0x2d6cb0]],
  [bks,['emcCikarang','RS EMC Cikarang','EMC',29,-38,0xeef0ee,0x2f77b8]],
  [bks,['mkCikarang','RS Mitra Keluarga Deltamas','MITRA KELUARGA',29,64,0xf0efe6,0x2f9a5c]],
  [bks,['mkBekasi','RS Mitra Keluarga Bekasi · Barat','MITRA KELUARGA',30,86,0xf0efe6,0x2f9a5c]],
  [bks,['mkTimur','RS Mitra Keluarga Bekasi Timur','MITRA KELUARGA',30,-112,0xf0efe6,0x2f9a5c]],
  [tgs,['premierBintaro','RS Premier Bintaro','RS PREMIER',24,-88,0xeceff0,0x1f6da8]],
  [bog,['bmcMayapada','BMC Mayapada Hospital Bogor','MAYAPADA HOSPITAL',30,139,0xeef0f2,0x1c4f94]],
  [dep,['herminaDpk','RS Hermina Depok','RS HERMINA',26,-10,0xf1efe6,0x3b9b4d]],
  [dep,['mkDepok','RS Mitra Keluarga Depok','MITRA KELUARGA',30,-135,0xf0efe6,0x2f9a5c]],
  [bog,['herminaBgr','RS Hermina Bogor','RS HERMINA',26,-170,0xf1efe6,0x3b9b4d]],
  [bog,['cibuburEka','Eka Hospital Cibubur','EKA HOSPITAL',34,41,0xeef0ea,0x2a7fb0]],
  [bks,['mkCibubur','RS Mitra Keluarga Cibubur','MITRA KELUARGA',26,-77,0xf0efe6,0x2f9a5c]],
  [bog,['emcSentul','RS EMC Sentul','EMC',22,-8,0xeef0ee,0x2f77b8]],
  [bog,['herminaMek','Rumah Sakit Hermina Mekarsari','RS HERMINA',26,-6,0xf1efe6,0x3b9b4d]],
  [tng,['herminaBitung','RS Hermina Bitung','RS HERMINA',24,-106,0xf1efe6,0x3b9b4d]],
  [bks,['rsudBekasi','RSUD dr. Chasbullah Abdul Majid Kota Bekasi','RSUD KOTA BEKASI',40,-108,0xe9ecea,0x2f9a8c]],
];

// id, name, sign, height, bearing, cladding, brand colour, facade, clear camera side
const hotels=[
  [tgs,['novotelBsd','Novotel BSD City','NOVOTEL',55,-16,0xe9e6df,0x1f4f94,'bands',150]],
  [tng,['goldenTulip','Golden Tulip Essential Tangerang','GOLDEN TULIP',67,-104,0xe9dfca,0xc79a34,'frames']],
  [tng,['mercureTgr','Mercure Tangerang Centre','MERCURE',55,-81,0xd8d3cb,0x5a2f79,'bands']],
  [tng,['aryadutaLv','Aryaduta Lippo Village','ARYADUTA',24,170,0xeadcc0,0x7d5534,'resort']],
  [tng,['hiltonPik','Hilton Jakarta PIK 2','HILTON',74,62,0xcfd3d2,0x1d4b7f,'bands']],
  [bks,['harrisBks','HARRIS Hotel & Conventions Bekasi','HARRIS',66,-169,0xf2eee4,0xe8762c,'pixels']],
  [bks,['astonBks','Aston Imperial Bekasi','ASTON',51,84,0xe2d2b8,0x7a4630,'frames']],
  [bks,['amaroosaBks','Amaroossa Grande Bekasi','AMAROOSSA',55,-102,0xe8dcc6,0x8c3350,'bands']],
  [dep,['margoHotel','The Margo Hotel','THE MARGO',62,-105,0xdcd3c4,0x4f3f38,'frames']],
  [dep,['santikaDpk','Hotel Santika Depok','SANTIKA',88,-133,0xe9e0cf,0x7a5a3a,'batik']],
  [bog,['ibisBogor','Hotel Ibis Styles Bogor','IBIS STYLES',47,-81,0xf0ede4,0x5aa04a,'pixels']],
  [bog,['amaroosaBgr','Amaroossa Royal Hotel Bogor','AMAROOSSA',47,163,0xe8dcc6,0x8c3350,'bands']],
  [bog,['zestBogor','Zest Hotel Bogor','ZEST',33,-99,0xf2f2ea,0x7ab33c,'pixels']],
  [bog,['lorinSentul','Lorin Hotel Sentul','LORIN',36,-174,0xe9dcc2,0x8a5a34,'batik']],
  [bks,['harperCik','Harper Cikarang','HARPER',36,29,0xd8cbb8,0x54443a,'frames']],
  [bks,['ayolaCik','Hotel Ayola Cikarang','AYOLA',36,-90,0xf0ece0,0x2f93a0,'pixels']],
  [bks,['nuanzaCik','Nuanza Hotel & Convention','NUANZA',84,180,0xe5e0d6,0x3f5f8c,'bands']],
  [bks,['primebizCik','Cikarang Primebiz Hotel','PRIMEBIZ',47,36,0xe9e7e0,0x2566a0,'bands']],
  [bks,['artotelCbb','Artotel Living World Kota Wisata','ARTOTEL',62,-77,0xe8e6e0,0x2b2d33,'pixels']],
  [bks,['avenzelCbb','Avenzel Hotel Cibubur','AVENZEL',55,-115,0xe3d8c5,0x6b4a3a,'frames']],
  [bks,['ibisJati','Ibis Styles Bekasi Jatibening','IBIS STYLES',55,-109,0xf0ede4,0x5aa04a,'pixels']]
];

const schools=[
  [tgs,['upj','Universitas Pembangunan Jaya','UNIVERSITAS PEMBANGUNAN JAYA',33,-68,0xe8e4da,0x2a6fa0,'fins']],
  [tgs,['uinRektorat','UIN Syarif Hidayatullah Jakarta','UIN JAKARTA',29,2,0xefe9d9,0x2f7f56,'arches']],
  [tgs,['uinPerpus','Perpustakaan UIN Syarif Hidayatullah','PERPUSTAKAAN UIN',41,168,0xe9e4d5,0x2f7f56,'arches']],
  [bks,['binusBekasi','Binus University Bekasi','BINUS UNIVERSITY',32,-9,0xd9dcdc,0x1f6fae,'fins']],
  [tgs,['stanBintaro','Politeknik Keuangan Negara STAN','PKN STAN',33,180,0xeee6d2,0x2a4f86,'grid']],
  [tgs,['terbuka','Universitas Terbuka','UNIVERSITAS TERBUKA',22,79,0xf0ead8,0x2f63a4,'grid']],
  [bks,['gunadarmaCik','Universitas Gunadarma J6 Cikunir','GUNADARMA',40,-99,0xe9e2ee,0x6b3f8c,'grid']],
  [tng,['gunadarmaTgr','Universitas Guna Dharma Karawaci','GUNADARMA',36,-4,0xe9e2ee,0x6b3f8c,'grid']],
  [dep,['gunadarmaG','Kampus G Universitas Gunadarma','GUNADARMA',20,-7,0xe9e2ee,0x6b3f8c,'grid']],
  [bks,['binaInsani','Bina Insani Campus','BINA INSANI',29,94,0xeee9db,0x2f6f9c,'grid']],
  [bks,['paramadinaCik','Universitas Paramadina Cikarang','PARAMADINA',20,-89,0xe6e4dc,0x1e6f7c,'fins',160]],
  [tgs,['unpamPusat','Universitas Pamulang · Kampus Pusat','UNPAM',28,-138,0xe9d2a0,0x235586,'fins']]
];

const offices=[
  [tgs,['grhaTelkom','Grha Telkom BSD','TELKOM INDONESIA',40,-59,0x8a9ba3,0xd0353a,'band']],
  [tgs,['xlsmartBsd','XLSMART Telecom Sejahtera BSD','XLSMART',21,74,0xb9c2c6,0x2b57a6,'band']],
  [dep,['dibaleka','Gedung Dibaleka Kota Depok','GEDUNG DIBALEKA',33,45,0xe3dcc9,0x7b5a3a,'band']],
  [bks,['pemkotBekasi','Gedung 10 Lantai Pemerintah Kota Bekasi','PEMERINTAH KOTA BEKASI',40,-94,0xdfe0da,0x4b7f5c,'band']],
  [tng,['bupatiTgr','Kantor Bupati Tangerang','KANTOR BUPATI TANGERANG',22,-38,0xeae3cf,0x8a5a3a,'band']],
  [bog,['bupatiBogor','Kantor Bupati Bogor','KANTOR BUPATI BOGOR',14,-111,0xeee7d5,0x8f4a34,'band']]
];

const features={
  aeonDelta(k,p,h){
    // Long concourse skylight with the magenta sign towers of the chain.
    for(let x=-190;x<=190;x+=k.detail?10:38)if(p.mask(x-6,0)&&p.mask(x+6,0))k.box(0x8fb0ba,x,h+1.4,0,k.detail?9:37,2.8,11);
    for(const x of [-150,0,150])if(p.mask(x,22)){k.box(0xb22371,x,h+3.4,22,20,6.8,3);k.text('AEON',x,h+3.8,23.7,17,0,'#b22371');}
  },
  bluPlaza(k,p,h){
    for(const x of [-70,-25,25,70])if(p.mask(x,0))k.box(0x1c6fb5,x,h+1.7,0,24,3.4,24);
  },
  metropolis(k,p,h){
    // Office and hotel slab over the trading floors.
    block(k,-58,0,46,26,30,0xe9dfcb,h);
    k.box(0xb4472f,-58,h+31,0,47,2.4,27);
    k.shape(dome,0x86adb9,42,h,0,46,15,46);
  },
  itcDepok(k,p,h){
    k.box(0x1f5ca3,0,h+4,0,38,8,28);
    k.text('ITC',0,h+4.4,14.3,20,0,'#1f5ca3');k.text('ITC',0,h+4.4,-14.3,20,pi,'#1f5ca3');
  },
  primaOrchard(k,p,h){
    for(const s of [-1,1]){
      block(k,s*27,0,19,58,30,0xf1e7d2,h);
      k.box(0xc67a33,s*27,h+31,0,20,2,59);
    }
  },
  lotteBintaro(k,p,h){
    k.box(0xc62f36,0,h+2.6,0,56,5.2,26);
    k.box(white,0,h+5.5,0,58,.7,28);
  },
  balekota(k,p,h){
    for(const x of [-120,-40,40,120])if(p.mask(x,0)&&p.mask(x-15,0)&&p.mask(x+15,0))k.shape(dome,0x7fae9f,x,h,0,34,12,34);
  },
  transDepok:mini, transYasmin:mini
};
// Transmart: the indoor theme park sits on the roof under a coaster loop.
function mini(k,p,h){
  const n=k.detail?28:10,r=Math.min(p.w,p.d)*.27;
  const at=i=>{const a=2*pi*i/n;return [r*1.25*Math.cos(a),h+5+2.6*Math.sin(2*a),r*.8*Math.sin(a)];};
  for(let i=0;i<n;i++){
    k.beam(0xd13a34,at(i),at(i+1),.34);
    if(i%4===0){const [x,y,z]=at(i);k.beam(0xe9eaea,[x,h,z],[x,y,z],.24);}
  }
  k.box(0xf0b429,0,h+2,0,r*.8,4,r*.5);
}

export function lodgings(building,edges,rows=hotels){
  for(const [group,[id,name,title,h,bearing,paint,accent,style,view]] of rows){
    const [,,,w]=footprints[id];
    building(group,id,name,'hotel',title,paint,accent,h,bearing*rad,{extra:15,compact:w<45,
      camera:{zoom:Math.max(100,h*2.15,w*1.7),pitch:28,...view&&{bearing:view}},draw(k,p,h,entry){
        rhythm(edges,p.paths[0],k,style==='pixels'?3.4:style==='batik'?5:4.2,(face,n,len,lit)=>{
          if(len<5)return;
          if(style==='frames')for(let i=0;i<=n;i+=k.detail?1:3)face(i%3?paint:accent,(i/n-.5)*len,h*.54,.55,i%3?.45:.9,h*.9,1.1);
          if(style==='bands')for(let y=9;y<h;y+=k.detail?3.4:10.2)face(accent,0,y,.5,len+.3,.5,1);
          // Coloured panels scattered between the rooms of the budget brands.
          if(style==='pixels'&&k.detail)for(let i=0;i<n;i++)for(let j=2;j<h/3.4;j++){
            const t=(i*7+j*5+i*j)%11;
            if(t<3)face(t?accent:white,((i+.5)/n-.5)*len,j*3.4-1.4,.3,len/n*.42,2.5,.5);
          }
          if(style==='pixels')face(accent,-len*.4,h/2,.5,Math.min(5,len*.16),h,1.2);
          if(style==='batik')for(let i=0;i<=n;i+=k.detail?1:2){
            face(accent,(i/n-.5)*len,h*.54,.5,.5,h*.92,1);
            if(k.detail&&i<n)for(let y=10+(i%2)*3.4;y<h-3;y+=6.8)face(0xb98d58,((i+.5)/n-.5)*len,y,.42,len/n*.7,1,.8);
          }
          face(accent,0,h+.9,.1,len+.5,1.8,.9);
          lit(gold,0,h+.1,.75,len,.22,.2);
        });
        const s=Math.sin(entry.yaw),c=Math.cos(entry.yaw);
        if(style==='resort'){
          k.shape(hip,tile,0,h+4.4,0,p.w+4,7,p.d+4);
        }else if(p.mask(0,0)){
          k.box(steel,0,h+2.2,0,p.w*.4,4.4,Math.min(11,p.d*.44));
          k.box(accent,0,h+4.7,0,p.w*.44,.7,Math.min(12,p.d*.5));
        }
        const y=h-(style==='resort'?3:5);
        const w=Math.min(26,entry.width*1.05);
        k.frame(entry.x,entry.z,entry.yaw)(accent,0,y,.8,w+.8,w*.16+.8,.8);
        k.text(title,entry.x+s*1.35,y,entry.z+c*1.35,w,entry.yaw,hex(accent));
      }});
  }
}

export function campuses(building,edges,rows=schools){
  for(const [group,[id,name,title,h,bearing,paint,accent,style,view]] of rows){
    const [,,,w]=footprints[id];
    building(group,id,name,'campus',title,paint,accent,h,bearing*rad,{extra:12,
      camera:{zoom:Math.max(105,h*2,w*1.6),pitch:32,...view&&{bearing:view}},draw(k,p,h,entry){
        rhythm(edges,p.paths[0],k,style==='fins'?2.6:style==='arches'?6:4.6,(face,n,len,lit)=>{
          if(len<6)return;
          if(style==='fins')for(let i=0;i<=n;i+=k.detail?1:3)
            face(i%5===2?accent:white,(i/n-.5)*len,h*.58,.9,k.detail?.34:.9,h*.76,1.3);
          else for(let i=0;i<=n;i+=k.detail?1:2)face(style==='arches'?white:accent,(i/n-.5)*len,h*.5,.6,.6,h,1.2);
          if(style==='arches')for(const y of [6,h-4]){
            face(accent,0,y+1.6,.95,len,.7,1.8);
            if(k.detail)for(let i=0;i<n;i++)face(0x2d5547,((i+.5)/n-.5)*len,y-.6,.5,len/n*.6,3.4,.5);
          }
          face(accent,0,h+.8,.2,len+.5,1.6,1);
          lit(gold,0,4.4,.9,len,.2,.2);
        });
        if(p.mask(0,0)){
          if(style==='arches')k.shape(hip,0x4a7f68,0,h+4,0,p.w*.6,7,p.d*.6);
          else{k.box(paint,0,h+2,0,p.w*.34,4,p.d*.34);k.box(accent,0,h+4.3,0,p.w*.38,.7,p.d*.38);}
        }
        const s=Math.sin(entry.yaw),c=Math.cos(entry.yaw),w=entry.width*1.05;
        k.frame(entry.x,entry.z,entry.yaw)(accent,0,h-3,1.5,w,w*.16,.7);
        k.text(title,entry.x+s*1.95,h-3,entry.z+c*1.95,w,entry.yaw,hex(accent));
      }});
  }
}

// UMN: two egg towers wrapped in perforated aluminium beside the older wing.
const egg=new THREE.LatheGeometry(Array.from({length:19},(_,i)=>{
  const y=i/18,t=(y-.4)/(y<.4?.72:.6);
  return new THREE.Vector2(.5*Math.sqrt(Math.max(0,1-t*t)),y);
}),40);
function multimedia(site,building,outline,edges){
  for(const [id,name,h,zoom] of [['umnEgg1','Universitas Multimedia Nusantara',59,250],['umnEgg2','UMN · New Media Tower',45,170]]){
    const p=outline(id),{w,d}=p;
    site(tng,id,name,'campus',p.x,p.z,p.angle,w/2+5,d/2+5,h+4,k=>{
      const at=(a,y,out=0)=>{
        const t=(y-.4)/(y<.4?.72:.6),r=.5*Math.sqrt(Math.max(0,1-t*t));
        return [(w*r+out)*Math.cos(a),y*h,(d*r+out)*Math.sin(a)];
      };
      k.shape(egg,0xb9bfc1,0,0,0,w,h,d);
      const floors=k.detail?Math.round(h/3.7):5,n=k.detail?56:20;
      for(let j=1;j<floors;j++)for(let i=0;i<n;i++){
        const a=2*pi*i/n,b=a+2*pi/n,y=j/floors;
        if(y>.95)continue;
        k.beam(j%3?0x9aa2a5:0xdadedf,at(a,y,.15),at(b,y,.15),.16);
        // Dark perforations gather in diagonal drifts across the shell.
        if(k.detail&&Math.sin(a*3+y*9)+Math.sin(a*5-y*6)>.55){
          const q=at((a+b)/2,y+.02,.12),yaw=Math.atan2(Math.cos((a+b)/2)*d,Math.sin((a+b)/2)*w);
          k.frame(q[0],q[2],yaw)(0x4d5d66,0,q[1],0,1.7,1.5,.4);
        }
      }
      k.shape(drum,glass,0,2.4,0,w*.86,4.8,d*.86);
      if(!k.detail)return;
      for(let i=0;i<18;i++){
        const a=2*pi*i/18,q=at(a,.06,.5);
        k.beam(0xe4e6e5,[q[0]*1.03,0,q[2]*1.03],q,.4);
      }
      k.text('UMN',0,7,d*.44+1.6,13,0,'#1f5f9c');
    },{mask:p.mask,zoom,bearing:35,pitch:24});
  }
}

function arena(site,outline){
  const ring=outline('arenaRing'),origin=[ring.x,ring.z];
  const main=outline('arenaMain',origin),east=outline('arenaEast',origin);
  const c=Math.cos(ring.angle),s=Math.sin(ring.angle);
  site(tng,'arenaRing','Indomilk Arena','culture',ring.x,ring.z,0,84,119,26,k=>{
    const half=ring.d/2,straight=ring.w/2-half;
    // Stadium curve in map axes. It starts at the end of one straight.
    const at=(t,r)=>{
      const turn=pi*r/(pi*r+2*straight),q=t%1*2,side=q<1?1:-1,f=q%1;
      let u,v;
      if(f<turn){const a=f/turn*pi-pi/2;u=side*(straight+r*Math.cos(a));v=side*r*Math.sin(a);}
      else{u=side*(straight-2*straight*(f-turn)/(1-turn));v=side*r;}
      return [u*c+v*s,-u*s+v*c];
    };
    const field=k.frame(0,0,ring.angle);
    k.m.shape(drum,0xa8553d,straight*c,.35,-straight*s,half*1.72,.5,half*1.72);
    k.m.shape(drum,0xa8553d,-straight*c,.35,straight*s,half*1.72,.5,half*1.72);
    field(0xa8553d,0,.35,0,straight*2,.5,half*1.72);
    const strips=k.detail?14:7;
    for(let i=0;i<strips;i++)field(i%2?0x4f8f3e:0x5da049,((i+.5)/strips-.5)*105,.7,0,105/strips,.3,66);
    for(const a of [-52.5,0,52.5])field(white,a,.88,0,.35,.06,66);
    for(const b of [-33,33])field(white,0,.88,b,105,.06,.35);
    for(const a of [-1,1]){
      field(white,a*36,.88,0,.35,.06,40);
      field(white,a*52.8,2,0,.3,2.6,7.4);
    }
    const n=k.detail?72:36,rows=k.detail?6:3;
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
      const r=half-10+(j+.5)*10/rows,p=at(i/n,r),q=at((i+1)/n,r),x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;
      if(main.mask(x,z)||east.mask(x,z))continue;
      const h=1.4+j*6/rows;
      k.frame(x,z,Math.atan2(p[1]-q[1],q[0]-p[0]))((i+j)%9===0?0x2f62a8:0xc7c9c5,0,h/2,0,Math.hypot(p[0]-q[0],p[1]-q[1])+.3,h,10/rows+.1);
    }
    // Main and eastern stands with cantilevered roofs over raked seats.
    for(const [p,h,paint] of [[main,17,0x2f62a8],[east,11,0x3b78bb]]){
      const inner=p===main?1:-1,f=k.frame(p.x-ring.x,p.z-ring.z,p.angle);
      const sign=Math.sign(Math.sin(p.angle)*(ring.x-p.x)+Math.cos(p.angle)*(ring.z-p.z))||inner;
      const steps=k.detail?9:4;
      for(let i=0;i<steps;i++)f(i%3===2?white:paint,0,(h-4)*(1-(i+.5)/steps)/2+.5,sign*p.d*((i+.5)/steps-.5),p.w,(h-4)*(1-(i+.5)/steps)+1,p.d/steps+.05);
      f(0xd9dcda,0,h/2,-sign*p.d*.5,p.w,h,.8);
      f(0xeef0ef,0,h+1,sign*p.d*.04,p.w+3,.7,p.d*1.06);
      for(let i=-4;i<=4;i++)f(steel,i*p.w/8.4,h/2,-sign*p.d*.46,.7,h+1,.7);
    }
    for(const a of [-1,1])for(const b of [-1,1]){
      const x=a*62,z=b*92;
      k.beam(steel,[x,0,z],[x*.97,24,z*.98],.45);
      k.light(0xfff3d2,x*.97,24,z*.98,6,2.4,.8);
    }
  },{zoom:335,bearing:52,pitch:40,mask:(u,v)=>ring.mask(u*c-v*s,u*s+v*c)||main.mask(u,v)||east.mask(u,v)||Math.abs(u)<45&&Math.abs(v)<75});
}

// Pasar Baru weir, known as Pintu Air Sepuluh for its ten sluices.
function weir(site){
  site(tng,'pintuAir','Bendung Pasar Baru · Pintu Air Sepuluh','culture',-22332,-1605,35*rad,48,19,24,k=>{
    const {box,detail}=k,span=6.6,cream=0xeadfc6;
    for(let i=0;i<=10;i++){
      const x=(i-5)*span;
      box(cream,x,6,0,1.6,12,11);
      box(0xd3c5a5,x,2,-7,1.6,4,5);
      box(cream,x,15,1.5,1.1,7,1.3);
      if(i===10)continue;
      const u=x+span/2;
      box(0x3e6d86,u,4+(i%3===0?2.4:0),1.5,span-1.6,6.4,.6);
      if(detail){
        for(let j=0;j<3;j++)box(0x2b5167,u,2.4+j*2+(i%3===0?2.4:0),1.9,span-1.6,.3,.3);
        for(const s of [-1,1])k.beam(steel,[u+s*1.7,8,1.5],[u+s*1.7,18.4,1.5],.09);
        box(0xc9682f,u,19.4,1.5,1.6,1,1.2);
      }
      // White water below the gates.
      k.m.shape(new THREE.BoxGeometry(),0xdcebec,u,.9,-9.5,span-1.4,.5,9,0,true);
    }
    box(0xbdb5a4,0,11.6,-1,span*10+20,.8,7);
    for(const z of [-4.4,2.4])box(cream,0,12.7,z,span*10+20,.3,.3);
    box(cream,0,18.6,1.5,span*10+3,.6,3);
    k.shape(gable,tile,0,21,1.5,span*10+4,2.2,5);
    for(let i=0;i<=10;i+=2)box(cream,(i-5)*span,19.9,1.5,.5,2.4,.5);
    for(const s of [-1,1]){
      box(0xc9c0ab,s*41,5.6,0,13,11.2,14);
      box(cream,s*42,14.4,1,8,5,7);
      k.shape(hip,tile,s*42,18.4,1,10,3.6,9);
    }
    k.text('PINTU AIR SEPULUH',0,16,3.4,34,0,'#3e5a4a');
    k.text('PINTU AIR SEPULUH',0,16,-.6,34,pi,'#3e5a4a');
  },{zoom:128,bearing:190,pitch:30});
}

// Two storey country house of the Khouw family, now Museum Bekasi.
function juang(site){
  site(bks,'gedungJuang','Gedung Juang 45 Tambun · Museum Bekasi','culture',24292,8614,0,24,20,24,k=>{
    const {box,frame,detail}=k,cream=0xf1ead9,trim=0xd6c8a8,wood=0x5d4334;
    box(0xbdb3a0,0,.5,0,39,1,27);
    box(cream,0,8,-1,34,14,21);
    k.shape(hip,tile,0,18.2,-1,38,6.6,25);
    box(trim,0,15.2,-1,37,.7,24);
    box(trim,0,8.2,-1,35,.8,22);
    // Enclosed verandas on both levels, projecting centre with a stepped gable.
    box(cream,0,8.4,10.6,13,14.8,4.4);
    for(const [w,y] of [[13.6,16.2],[9.6,17.8],[5.6,19.3]])box(cream,0,y,10.6,w,1.7,4.6);
    box(trim,0,20.4,10.6,6.2,.5,5);
    for(const [z,yaw,w] of [[9.6,0,34],[-11.6,pi,34]]){
      const f=frame(0,z,yaw),n=9;
      for(let i=0;i<n;i++){
        const u=(i-(n-1)/2)*w/n;
        if(yaw===0&&Math.abs(u)<7)continue;
        for(const y of [4.4,11.6]){
          f(0x587a80,u,y,.05,2.5,4.4,.3);
          f(white,u,y,.25,.25,4.4,.2);
          if(detail)for(const t of [-1.4,0,1.4])f(white,u,y+t,.25,2.5,.16,.2);
          f(trim,u,y+2.6,.2,3,.5,.6);
        }
        f(cream,u+w/n/2,7.6,.3,.7,13.6,.8);
      }
    }
    const front=frame(0,12.8,0);
    for(const u of [-4,0,4]){
      front(wood,u,3.6,.1,2.7,5.2,.3);
      front(0x587a80,u,11.8,.1,2.5,4.2,.3);
      if(detail)front(white,u,11.8,.3,.22,4.2,.2);
    }
    for(const s of [-1,1])for(const z of [-7,-1,5])for(const y of [4.4,11.6])box(0x587a80,s*17.05,y,z,.3,4.4,2.6);
    k.light(gold,0,7,13.3,10,.2,.2);
    k.text('GEDUNG JUANG 45',0,14.8,13.05,11,0,'#5d4334');
    if(!detail)return;
    for(let i=0;i<4;i++)box(0xcfc6b3,0,.2+i*.25,15.8-i*.6,9,.5,.8);
    for(const s of [-1,1]){k.tree(s*21,12,8);k.tree(s*21,-10,9);}
    k.beam(steel,[13,0,17],[13,13,17],.1);
    box(0xd4312f,14.6,12.3,17,3,1,.08);box(white,14.6,11.3,17,3,1,.08);
  },{zoom:74,bearing:24,pitch:27});
}

function heritage(site,building,outline,edges){
  building(bog,'balaiKirti','Museum Kepresidenan Balai Kirti Bogor','culture','BALAI KIRTI',0xf2f0ea,0x6f7a80,15,180*rad,
    {extra:9,camera:{zoom:170,pitch:33},draw(k,p,h,entry){
      rhythm(edges,p.paths[0],k,6,(face,n,len,lit,x,z)=>{
        if(len<8)return;
        face(glass,0,h*.46,.3,len*.96,h*.72,.4);
        // Leave the bays with the sign and canopy open.
        const main=Math.hypot(x-entry.x,z-entry.z)<1;
        for(let i=0;i<=n;i++)if(!main||Math.abs(i/n-.5)*len>entry.width/2+1)face(white,(i/n-.5)*len,h/2,1.3,1,h,1.8);
        face(white,0,h-.7,1.2,len+3,1.5,3.6);
      });
      for(const s of [-1,1])k.shape(hip,0x7c868a,s*p.w*.25,h+2.6,0,p.w*.48,5,p.d*.86);
    }});

  const mosque=outline('azharSmb');
  site(bks,'azharSmb','Masjid Raya Al Azhar Summarecon Bekasi','culture',mosque.x,mosque.z,mosque.angle,24,24,46,k=>{
    const {box,shape,detail}=k,{w,d}=mosque,teal=0x2f7f86;
    box(0xd8d2c4,0,.4,0,w+8,.8,d+8);
    box(white,0,6.4,0,w,11.2,d);
    for(const yaw of [0,pi/2,pi,-pi/2]){
      const r=(yaw%pi===0?d:w)/2,f=k.frame(r*Math.sin(yaw),r*Math.cos(yaw),yaw);
      for(let i=-2;i<=2;i++){
        f(teal,i*6,5.6,.1,3.8,8,.3);
        if(detail)for(let j=-2;j<=2;j++){f(0xe6e0d0,i*6+j*.8,5.6,.3,.14,8,.14);f(0xe6e0d0,i*6,5.6+j*1.6,.3,3.8,.14,.14);}
      }
      f(white,0,12.4,.7,w+1.6,1,2);
    }
    box(white,0,14,0,w*.62,4,d*.62);
    shape(drum,teal,0,16.6,0,18.6,1.4,18.6);
    shape(dome,0x4a9aa0,0,17,0,18,19,18);
    k.beam(gold,[0,26,0],[0,30,0],.18);
    const x=w/2+1,z=-d/2-1;
    box(white,x,16,z,3.4,32,3.4);
    box(teal,x,27,z,4.6,1,4.6);
    shape(spire,teal,x,35.4,z,3.8,7,3.8);
    k.beam(gold,[x,38.6,z],[x,41,z],.12);
  },{mask:mosque.mask,zoom:105,bearing:32,pitch:32});
}

export function bodetabekSites({site,building,outline,edges,facade}){
  const add=catalog(building,edges,facade);
  const solid=new Set(['bluPlaza','itcDepok','primaOrchard','lotteBintaro','aeonDelta','transDepok','transYasmin']);
  for(const [i,[group,row]] of malls.entries())add.mall(group,row,features[row[0]],{metropolis:36,primaOrchard:36}[row[0]],
    solid.has(row[0])?'none':row[0]==='metropolis'?'dome':['lantern','barrel','saw','dome'][i%4]);
  for(const [group,row] of hospitals)add.hospital(group,row);
  for(const [group,row] of offices)add.office(group,row);
  building(dep,'dibaleka2','','office','',0xe3dcc9,0x7b5a3a,30);
  add.flats(tng,['gsTower',0xe9e1d2,0x8d7aa0,0x7d5a94]);
  add.flats(bks,['gwTower',0xeef0e4,0x7fae62,0x5b9445]);
  lodgings(building,edges);
  campuses(building,edges);
  multimedia(site,building,outline,edges);
  arena(site,outline);
  weir(site);
  juang(site);
  heritage(site,building,outline,edges);
}
