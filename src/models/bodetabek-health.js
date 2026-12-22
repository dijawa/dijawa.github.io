import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { block, catalog, rhythm } from './jakarta-sites.js';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf5f1e7,steel=0x46545c,glass=0x3a6579,gold=0xffcb7d,tile=0xa34a36;
const drum=new THREE.CylinderGeometry(.5,.5,1,32);
const dome=new THREE.SphereGeometry(.5,32,12,0,2*pi,0,pi/2);
const hex=c=>'#'+c.toString(16).padStart(6,'0');

const tng='Tangerang',tgs='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';

// Paint and accent of each hospital group.
const hermina=[0xf1efe6,0x3b9b4d],siloam=[0xe9ecec,0x1f8a86],emc=[0xeef0ee,0x2f77b8],mitra=[0xf0efe6,0x2f9a5c];
const permata=[0xf0ece4,0x7c4a78],asih=[0xf1ece0,0x3f9a48],medika=[0xefede6,0x2c6f9f];

// id, name on the map, sign, height, approach bearing, cladding, accent, facade
const towers=[
  [tng,['hspCiputra','Ciputra Hospital Tangerang','CIPUTRA HOSPITAL',24,-138,0xeeeae2,0x1f6fa3,'shade']],
  [tng,['hspPeriuk','RS Hermina Periuk','RS HERMINA',22,120,...hermina,'bands']],
  [tng,['hspSangiang','Rumah Sakit Sari Asih Sangiang','RS SARI ASIH',22,149,...asih,'fins']],
  [tng,['hspAnnisa','RS An-Nisa Tangerang','RS AN-NISA',20,97,0xf0ede2,0x2f8f7a,'panels']],
  [tng,['hspKelapaDua','RSU Siloam Kelapa Dua','RSU SILOAM',22,93,...siloam,'fins']],
  [tng,['hspHermTgr','RS Hermina Tangerang','RS HERMINA',26,-116,...hermina,'panels']],
  [tng,['hspKarawaci','RS Sari Asih Karawaci','RS SARI ASIH',22,99,...asih,'bands']],
  [tng,['hspArRahmah','RSI Sari Asih Ar Rahmah Tangerang','RSI AR RAHMAH',20,25,...asih,'arches']],
  [tng,['hspTiara','RS Tiara Tangerang','RS TIARA',17,153,0xf3e9dc,0xb0567c,'bands']],
  [tng,['hspBethsaida','Bethsaida Hospital','BETHSAIDA HOSPITAL',38,53,0xe9e5db,0x7a4a86,'shade']],
  [tng,['hspKabTgr','RSUD Kabupaten Tangerang','RSUD KAB. TANGERANG',30,-25,0xe9e6da,0x3a6a8c,'shade']],
  [tng,['hspEmcTgr','RS EMC Tangerang','EMC',26,-11,...emc,'bands']],
  [tng,['hspKotaTgr','RSUD Kota Tangerang','RSUD KOTA TANGERANG',32,-163,0xeceae0,0x4a6fa5,'panels']],
  [tng,['hspRoyal','Royal Dental Hospital','ROYAL DENTAL',55,-17,0xdfe3e4,0x2f5f8f,'fins']],
  [tng,['hspCipondoh','RS Sari Asih Cipondoh','RS SARI ASIH',26,86,...asih,'panels']],
  [tng,['hspPik2','RS Hermina PIK 2','RS HERMINA',19,153,...hermina,'shade']],
  [tng,['hspMandaya','Mandaya Royal Hospital Puri','MANDAYA',14,-90,0xe8e6df,0x1d4f7c]],
  [tgs,['hspPondokIndah','RS Pondok Indah Bintaro','RS PONDOK INDAH',34,3,0xefece4,0x2f7d78]],
  [tgs,['hspHermSrp','RS Hermina Serpong','RS HERMINA',18,79,...hermina,'bands']],
  [tgs,['hspPermataPam','Rumah Sakit Permata Pamulang','RS PERMATA',22,-9,...permata,'bands']],
  [tgs,['hspTangsel','RSUD Tangerang Selatan','RSUD TANGSEL',26,72,0xebe7da,0x9a5a3c,'fins']],
  [tgs,['hspSariCiputat','RS Sari Asih Ciputat','RS SARI ASIH',30,172,...asih,'fins']],
  [dep,['hspKotaDepok','RSUD Kota Depok','RSUD KOTA DEPOK',20,-20,0xf0ead8,0x5b7f3f,'arches']],
  [dep,['hspCinere','Rumah Sakit Puri Cinere','RS PURI CINERE',22,11,0xf1e8d8,0xa5593c,'shade']],
  [dep,['hspPermataDpk','RS Permata Depok','RS PERMATA',22,65,...permata,'panels']],
  [dep,['hspCisalak','RS Sentra Medika Cisalak','SENTRA MEDIKA',26,70,...medika,'bands']],
  [bog,['hspKotaBgr','RSUD Kota Bogor','RSUD KOTA BOGOR',18,53,0xece8da,0x3f7f62,'arches']],
  [bog,['hspAzra','RS Azra','RS AZRA',22,-101,0xf2ecdf,0x2f8a94,'bands']],
  [bog,['hspUmmi','RS Ummi','RS UMMI',20,87,0xf3ebe2,0x7d9a3a,'panels']],
  [bog,['hspVania','RS Vania','RS VANIA',17,-53,0xf4e9e4,0xc0607a,'fins']],
  [bog,['hspIdham','RSUD DR. K.H. Idham Chalid','RSUD IDHAM CHALID',18,-43,0xefe8d6,0x6a5a9a,'arches']],
  [bog,['hspCibinong','RS Sentra Medika Cibinong','SENTRA MEDIKA',24,-158,...medika,'shade']],
  [bog,['hspCiawi','Rumah Sakit Hermina Ciawi','RS HERMINA',22,29,...hermina,'fins']],
  [bks,['hspPondokGede','RSUD Pondok Gede','RSUD PONDOK GEDE',17,95,0xeaece4,0x2f8f9a,'panels']],
  [bks,['hspPermataCbb','Rumah Sakit Permata Cibubur','RS PERMATA',26,-179,...permata,'fins']],
  [bks,['hspMasmitra','RS Masmitra','RS MASMITRA',18,52,0xeeeae0,0xc2552f,'bands']],
  [bks,['hspAnanda','Rumah Sakit Ananda Bekasi','RS ANANDA',26,165,0xf2efe2,0x3a9a8a,'panels']],
  [bks,['hspPekayon','Rumah Sakit EMC Pekayon','EMC',24,-26,...emc,'fins']],
  [bks,['hspPermataBks','RS Permata Bekasi','RS PERMATA',22,66,...permata,'shade']],
  [bks,['hspGrahaJuanda','Rumah Sakit Graha Juanda','GRAHA JUANDA',18,150,0xefe9dc,0x4a62a0,'bands']],
  [bks,['hspKabBks','RSUD Kabupaten Bekasi','RSUD KAB. BEKASI',26,62,0xe8ebe2,0x4b8a4f,'shade']],
  [bks,['hspHosana','RS Hosana Medica','HOSANA MEDICA',26,-124,0xf0eadf,0x3c68a8,'panels']],
  [bks,['hspKeluargaCik','RS Permata Keluarga','PERMATA KELUARGA',20,9,...permata,'bands']],
  [bks,['hspDiagnos','RS Permata Keluarga · Summarecon','PERMATA KELUARGA',30,-158,...permata,'fins']],
  [bks,['hspSiloamBks','RS Siloam Bekasi · RS Siloam Sentosa','SILOAM HOSPITALS',26,90,...siloam,'bands']]
];

// District hospitals of two to four storeys, signed over the door only.
const low=[
  [tng,['hspAdjidarmo','RSUD Dr. Adjidarmo','RSUD DR. ADJIDARMO',13,-10,0xf0e9d6,0x4f7a4a,'arches']],
  [tng,['hspBalaraja','RSUD BALARAJA','RSUD BALARAJA',13,-62,0xeceade,0x2f7fa0,'bands']],
  [tng,['hspTigaraksa','RSUD Tigaraksa','RSUD TIGARAKSA',19,180,0xeceee8,0x2f8a6a,'shade']],
  [tng,['hspSitanala','RSUP Dr. Sitanala','RSUP DR. SITANALA',13,0,0xf0ebdc,0x23838a,'arches']],
  [bog,['hspSatibi','RSUD RH. Satibi','RSUD RH. SATIBI',13,45,0xf0ead9,0x9a6a34,'bands']],
  [bog,['hspJonggol','RS Permata Jonggol','RS PERMATA',14,60,...permata,'shade']],
  [bks,['hspJatiasih','RS Mitra Keluarga Pratama Jati Asih','MITRA KELUARGA',15,150,...mitra,'panels']],
  [bks,['hspHermCibitung','RS Hermina Cibitung','RS HERMINA',15,9,...hermina,'panels']],
  [bks,['hspCabangbungin','RSUD Cabangbungin','RSUD CABANGBUNGIN',13,165,0xeeeadb,0x3f78a0,'fins']]
];

// Clear camera side where a neighbour fills the default view.
const views={hspPermataCbb:{bearing:203,pitch:45,zoom:118}};

const styles={
  bands(face,k,n,len,h,paint,accent){
    for(let y=8;y<h-3;y+=k.detail?4:8)face(accent,0,y,.5,len+.4,.8,1);
  },
  fins(face,k,n,len,h,paint,accent){
    for(let i=0;i<=n;i+=k.detail?1:3)face(i%6===3?accent:white,(i/n-.5)*len,h*.54,.6,k.detail?.4:.9,h*.86,1.2);
  },
  panels(face,k,n,len,h,paint,accent){
    if(k.detail)for(let i=0;i<n;i++)for(let j=2;j<h/4;j++){
      const t=(i*5+j*3+i*j)%7;
      if(t<2)face(t?accent:white,((i+.5)/n-.5)*len,j*4-1.9,.3,len/n*.44,3,.6);
    }
    for(const s of [-1,1])face(accent,s*(len/2-.8),h/2,.4,1.6,h,1);
  },
  // Projecting window boxes.
  shade(face,k,n,len,h,paint,accent){
    for(let y=8;y<h-1;y+=4)if(k.detail||y%8<4)face(white,0,y,.6,len,.35,1.2);
    for(let i=0;i<=n;i+=k.detail?2:4)face(i%4?white:accent,(i/n-.5)*len,h*.56,.6,.6,h*.82,1.2);
  },
  arches(face,k,n,len,h,paint,accent){
    for(let i=0;i<=n;i+=k.detail?2:4)face(white,(i/n-.5)*len,h/2,.55,.7,h,1.1);
    face(white,0,h*.3,.6,len,.6,1.2);
  }
};
function dress(k,p,h,edges,style,paint,accent){
  rhythm(edges,p.paths[0],k,3.2,(face,n,len,lit)=>{
    if(len<5)return;
    styles[style]?.(face,k,n,len,h,paint,accent);
    face(accent,0,h+.6,.1,len+.4,1.2,.9);
    lit(gold,0,h-.1,.7,len,.2,.2);
  });
}

// Ridge roofs over the wings of an outline: ridge ends, width, rise.
function roofs(k,h,color,wings,shape=gable){
  for(const [x,z,u,v,w,rise=w*.36] of wings){
    const len=Math.hypot(u-x,v-z),yaw=Math.atan2(z-v,u-x);
    k.shape(shape,color,(x+u)/2,h+(shape===hip?rise/2:0),(z+v)/2,len,rise,w,yaw);
  }
}
const cross=(k,x,y,z,color,s=1)=>{k.box(color,x,y,z,6*s,.4,2*s);k.box(color,x,y,z,2*s,.4,6*s);};

const extras={
  hspCiputra(k,p,h){
    k.box(0x1f6fa3,0,h+4,2,44,1,17);
    for(const x of [-22,22])k.box(white,x,h+2.4,2,1.4,4.8,18);
  },
  hspBethsaida(k,p,h){
    // Glazed lift tower above the ward slab.
    k.box(glass,-14,h+4,0,15,8,15);k.box(0x7a4a86,-14,h+8.4,0,16.5,.9,16.5);
    k.shape(drum,0x6d7a80,17,h+1.5,0,17,1,17);cross(k,17,h+2.1,0,white);
  },
  hspKabTgr(k,p,h){
    k.box(0xe9e6da,-20,h+3,0,24,6,26);k.box(0x3a6a8c,-20,h+6.4,0,26,.9,28);
    k.shape(drum,0x6d7a80,24,h+1.2,0,18,1,18);cross(k,24,h+1.8,0,white);
  },
  hspKotaTgr(k,p,h){
    for(const x of [-30,30]){k.box(0xeceae0,x,h+2.6,0,14,5.2,15);k.box(0x4a6fa5,x,h+5.6,0,15.5,.8,16.5);}
  },
  hspKotaBgr(k,p,h){roofs(k,h,0x4a7f68,[[-19,0,25.6,0,19.5,6]],hip);},
  hspKotaDepok(k,p,h){
    // Tiled roofs on the wings around a glazed central hall.
    roofs(k,h,tile,[[45,3,45,52,21,6],[-10.5,24,-10.5,52,20.5,6],[-56,-22,-24,-22,29,7]],hip);
    k.box(white,0,h+3.4,0,p.w*.32,.8,p.d*.32);k.shape(gable,0x86adb9,0,h+3.8,0,p.w*.3,6,p.d*.29);
  },
  hspArRahmah(k,p,h){
    k.shape(drum,white,0,h+3,0,13,6,13);k.shape(dome,0x3f9a48,0,h+5.8,0,13,6.6,13);k.box(gold,0,h+12.8,0,.4,1.4,.4);
  },
  hspRoyal(k,p,h){k.box(0x2f5f8f,0,h+5.4,0,30,4,24);},
  hspPondokIndah(k,p,h,entry,edges){
    // Deep planted sun shades wrap every ward floor.
    rhythm(edges,p.paths[0],k,4,(face,n,len)=>{
      for(let y=9;y<h-5;y+=k.detail?4:8){
        face(white,0,y,.6,len+1,.7,1.3);
        face(0x6f9550,0,y+.6,.7,len,.6,.7);
      }
      if(k.detail)for(let i=1;i<n;i++)if(i%4)face(0xa98a64,(i/n-.5)*len,h*.5,.35,.3,h*.7,.7);
      face(0x2f7d78,0,h+.6,.1,len+.4,1.2,.9);
    });
    for(const [x,z,w,d] of [[-24,2,22,34],[28,-12,24,24]]){
      k.box(0x769a55,x,h+.4,z,w,.8,d);
      if(k.detail)for(let i=0;i<6;i++)k.shape(dome,0x4f8043,x+(i%3-1)*w*.3,h+.7,z+(i%2?1:-1)*d*.28,5,4,5);
    }
  }
};

// Mandaya: a pale podium with a glass ward tower facing the roundabout.
function mandaya(k,p,h,entry){
  const H=58,w=46,d=50,x=6,blue=0x1d4f7c;
  block(k,x,0,w,d,H-h,0xdfe5e8,h);
  const west=k.frame(x-w/2,0,-pi/2),lit=k.frame(x-w/2,0,-pi/2,true);
  west(glass,0,(H+h)/2,.5,d*.62,H-h,1.4);
  for(let y=h+4;y<H;y+=k.detail?4:8)west(white,0,y,.7,d*.62,.4,1.6);
  for(const s of [-1,1])west(white,s*d*.33,(H+h)/2+1,1.4,2.2,H-h+2,3.4);
  west(blue,0,H-1.4,1.7,d*.66,5.6,1.2);
  k.text('MANDAYA ROYAL HOSPITAL',x-w/2-2.5,H-1.4,0,d*.62,-pi/2,hex(blue));
  for(const [u,v,yaw,len] of [[x,d/2,0,w],[x,-d/2,pi,w],[x+w/2,0,pi/2,d]]){
    const f=k.frame(u,v,yaw);
    for(let y=h+4;y<=H;y+=k.detail?4:8)f(white,0,y,.4,len+.8,.7,.9);
    f(blue,-len*.38,(H+h)/2,.5,5,H-h+2,1.2);
  }
  lit(0xe5403a,0,H-8,1.4,3.6,1.2,.4);lit(0xe5403a,0,H-8,1.4,1.2,3.6,.4);
  k.box(0x769a55,-27,h+.4,0,12,.8,48);
  k.box(steel,x,H+1.6,0,24,3.2,22);
  k.shape(drum,0x6d7a80,x,H+3.6,0,19,.8,19);cross(k,x,H+4.2,0,white);
}

// Single storey hospitals of the colonial era: tiled ridges and verandahs.
const old=[
  [bog,'hspMarzuki','RS Marzuki Mahdi · RS Marzoeki Mahdi · RSU DR. H. Marzoeki Mahdi - Pintu Pejalan Kaki · 1882','RS MARZOEKI MAHDI',6.4,43,0xf3eee0,0x4f7a5c,[
    [23.4,-16.1,44.2,13.6,8.6],[12.2,-7.3,-14.6,12.3,21,6.4],[27,-7,12,4,5.2,1.9],[-12,2,-28.5,14.2,7,2.4],[-44.8,-11.2,-28,12.4,7,2.6],[-28,-15.4,-39,-7.6,7.4,2.6]]],
  [bog,'hspSalak','Rumah Sakit Salak','RUMAH SAKIT SALAK',6.8,-88,0xf4efe2,0x5b6f3a,[
    [-37.6,16.7,36.4,16.7,11.4,5],[-30.4,3,28.8,3,11.4,4.6],[-14,-10,33,-17,11.4,4.4],[-2,22.6,-2,8,15,6]]]
];

export function healthSites({building,edges}){
  const rows=[...towers,...low].map(([,row])=>row);
  const look=Object.fromEntries(rows.map(r=>[r[0],r]));
  // The shared hospital is the core of every model; the facade and roof follow.
  const add=catalog((group,id,name,kind,title,paint,accent,h,bearing,options)=>building(group,id,name,kind,title,paint,accent,h,bearing,{
    ...options,camera:{...options.camera,...views[id]},draw(k,p,H,entry){
      options.draw(k,p,H,entry);
      dress(k,p,H,edges,look[id][7],paint,accent);
      extras[id]?.(k,p,H,entry,edges);
    }}),edges);
  for(const [group,row] of towers){
    if(row[0]!=='hspMandaya')add.hospital(group,row);
    else building(group,row[0],row[1],'health',row[2],row[5],row[6],row[3],row[4]*rad,{extra:50,
      camera:{zoom:150,pitch:26},draw:mandaya});
  }
  for(const [group,[id,name,title,h,bearing,paint,accent,style]] of low){
    const w=footprints[id][3];
    building(group,id,name,'health',title,paint,accent,h,bearing*rad,{extra:10,camera:{zoom:Math.max(90,w*1.5),pitch:33},draw(k,p){
      dress(k,p,h,edges,style,paint,accent);
      if(id==='hspSitanala')roofs(k,h,tile,[[-45,-5,4,-5,31,7],[2.6,0,44.6,0,46,9]],hip);
      else if(id==='hspCabangbungin')roofs(k,h,0x4f7f9a,[[-66,0,62,0,25,5]],hip);
      else if(id==='hspSatibi')roofs(k,h,tile,[[-26,5,25,6,19,5]],hip);
      else if(id==='hspBalaraja')roofs(k,h,tile,[[-24,0,24,0,17,5]],hip);
      else if(p.mask(0,0)){k.box(steel,0,h+1.6,0,p.w*.3,3.2,p.d*.3);k.box(accent,0,h+3.5,0,p.w*.33,.6,p.d*.36);}
    }});
  }
  building(tng,'hspKabTgr2','','health','',0xe9e6da,0x3a6a8c,22,0,{extra:9,draw(k,p,h){
    dress(k,p,h,edges,'shade',0xe9e6da,0x3a6a8c);
  }});
  building(bog,'hspKotaBgr2','','health','',0xece8da,0x3f7f62,18,0,{extra:9,draw(k,p,h){
    dress(k,p,h,edges,'arches',0xece8da,0x3f7f62);
    roofs(k,h,0x4a7f68,[[-32.6,-14.6,32.6,-14.4,25.5,6.5],[-19.8,-20,-19.8,27.8,25.5,6.5]]);
  }});
  for(const [group,id,name,title,h,bearing,paint,accent,wings] of old){
    building(group,id,name,'health',title,paint,accent,h,bearing*rad,{extra:9,compact:true,roof:0x9a6a52,
      camera:{zoom:105,pitch:38},draw(k,p,H,entry){
        roofs(k,h,tile,wings);
        rhythm(edges,p.paths[0],k,3.4,(face,n,len)=>{
          face(white,0,h-.3,.5,len+.6,.45,1.4);
          face(accent,0,.6,.1,len,1.2,.4);
          if(k.detail)for(let i=0;i<n;i++)face(accent,((i+.5)/n-.5)*len,2.7,.2,1.1,2.6,.3);
          if(len>12)for(let i=0;i<=n;i++)face(white,(i/n-.5)*len,h/2,1,.36,h,.36);
        });
        // Gabled porch over the entrance.
        const {x,z,yaw}=entry,s=Math.sin(yaw),c=Math.cos(yaw),w=Math.min(12,entry.width);
        k.shape(gable,tile,x+s*1.5,h,z+c*1.5,7,w*.32,w+1,yaw+pi/2);
        const face=k.frame(x,z,yaw),lit=k.frame(x,z,yaw,true);
        lit(0xe5403a,0,h+w*.13,5.05,1.5,.5,.2);lit(0xe5403a,0,h+w*.13,5.05,.5,1.5,.2);
        face(accent,0,h-.5,4.9,w+.4,1.7,.4);
        k.text(title,x+s*5.15,h-.5,z+c*5.15,w,yaw,hex(accent));
        for(const u of [-.46,-.18,.18,.46])face(white,u*w,h/2-.6,4.6,.5,h-1.2,.5);
      }});
  }
}
