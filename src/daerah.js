// Events outside Jabodetabek. Only their names and places are part of app.js. The
// scenes are files of their own, made by tools/build-models.mjs from
// src/models/acara/, and load when one of them is opened.
import addresses from './models/acara.json' with { type: 'json' };
import { shared } from './models/wilayah-shared.js';
import { seasons } from './lebaran.js';

const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const loads=new Map();
async function fetchScene(file) {
  for(let n=0;;n++)try{
    const {default:start}=await import(new URL(file+(n?'&r='+n:''),document.baseURI).href);
    return start(name=>shared[name]);
  }catch(error){
    if(n===2){console.warn('Acara belum tersedia',file,error);return null;}
    await pause(1000*3**n);
  }
}
// The parts `draw`, `live` and `sounds` of a scene, or null without a network.
export function bringScene(id,load=fetchScene) {
  if(!loads.has(id))loads.set(id,load(addresses[id]).then(module=>{if(!module)loads.delete(id);return module;}));
  return loads.get(id);
}

// Mudik and Lebaran all over the island. Several places share one scene, named
// in `scene`. An event without a scene only changes the roads or the map.
const lebaran=[
  // Flow lines on the map from far away, see mudik.js. Switched off, the roads stay full.
  {id:'petamudik',name:'Peta arus mudik',menu:'Peta mudik se-Jawa',location:'Simulasi menurut jam, bukan info lalu lintas',color:'#1f6f8b',scene:null,
    x:345000,z:110000,base:1,rotation:0,w:0,d:0,far:0,start:8,season:seasons.arus,
    view:[345000,110000,360000,0,80,0],portrait:[345000,110000,1130000,90,86,0],whole:'jawa'},
  // Both sides of the toll plaza at Kalikangkung, local +X leads to Semarang.
  {id:'arusbalik',name:'Arus balik',menu:'Arus balik · Satu arah Kalikangkung',location:'Seluruh tol, satu arah ke Jakarta',color:'#8a4b12',scene:'satuarah',
    x:385158,z:89008,base:1.14,rotation:-34,w:72,d:30,reach:80,far:2200,start:16.5,season:seasons.balik,
    view:[385161,89005,120,-96,26,3],portrait:[385161,89005,160,-96,34,3]},
  {id:'satuarah',name:'Satu arah Kalikangkung',menu:'Satu arah · Tol Kalikangkung',location:'Tol Batang–Semarang, KM 414',color:'#1f6f8b',
    x:385158,z:89008,base:1.14,rotation:-34,w:72,d:30,reach:80,far:2200,start:8,season:seasons.mudik,
    view:[385161,89005,120,-96,26,3],portrait:[385161,89005,160,-96,34,3]},
  // The waiting yard south of the passenger terminal.
  {id:'antremerak',name:'Antrean Pelabuhan Merak',menu:'Antrean mudik · Merak',location:'Lahan parkir dermaga, Cilegon',color:'#1d5478',scene:'antre',sign:'PELABUHAN MERAK',yard:[40,22],
    x:-92459,z:-27045,base:1.1,rotation:-15,w:42,d:24,reach:60,far:2400,start:16.5,season:seasons.arus,
    view:[-92453,-27047,86,24,34,2],portrait:[-92453,-27047,118,40,42,2]},
  {id:'antreketapang',name:'Antrean Pelabuhan Ketapang',menu:'Antrean mudik · Ketapang',location:'Lahan parkir dermaga, Banyuwangi',color:'#1d5478',scene:'antre',sign:'PELABUHAN KETAPANG',yard:[29,16],
    x:837251,z:216954,base:1.1,rotation:0,w:31,d:18,reach:45,far:2400,start:16.5,season:seasons.arus,
    view:[837254,216952,66,24,34,2],portrait:[837254,216952,92,40,42,2]},
  // The paved triangle at the junction, south of the station.
  {id:'mudiksenen',name:'Pemudik di Stasiun Pasar Senen',menu:'Pemudik · Stasiun Pasar Senen',location:'Halaman depan simpang Senen',color:'#a0461e',scene:'pemudik',sign:'STASIUN PASAR SENEN',yard:[17,12],
    x:981,z:-556,base:1.2,rotation:6,w:18,d:13,reach:30,far:1800,start:7.5,season:seasons.arus,
    view:[981,-556,46,20,32,2],portrait:[981,-556,62,24,38,2]},
  // Along the platforms, local +Z leads away from the hall.
  {id:'mudikterminal',name:'Pemudik di Terminal Pondok Cabe',menu:'Pemudik · Terminal Pondok Cabe',location:'Pelataran bus antarkota, Tangerang Selatan',color:'#a0461e',scene:'pemudik',sign:'BUS ANTARKOTA',coaches:true,yard:[32,10],
    x:-8967,z:19598,base:1.2,rotation:-104,w:34,d:12,reach:42,far:1800,start:17,season:seasons.arus,
    view:[-8967,19598,70,-84,32,2],portrait:[-8967,19598,96,-70,40,2]},
  // Local -Z is the direction of prayer. `field` is the ground that is free.
  {id:'idistiqlal',name:'Takbiran dan salat Id · Istiqlal',menu:'Salat Id · Masjid Istiqlal',location:'Pelataran masjid, Jakarta Pusat',
    x:-398,z:-1161,base:1.3,rotation:65,field:[-24,-45,39,-4,40,41,-55,9],holes:[-2,-1,0,1,2].map(i=>[6.2+4.8*i,-13.8+1.6*i,5]),bedug:[8,16],
    view:[-400,-1160,96,30,40,3],portrait:[-400,-1160,120,30,46,3]},
  {id:'idmajt',name:'Takbiran dan salat Id · Jawa Tengah',menu:'Salat Id · Masjid Agung Jawa Tengah',location:'Plaza payung masjid, Semarang',
    x:399599,z:88717,base:3.8,rotation:65.34,field:[-30,-42,28,-42,30,30,-26,30],holes:[-16,14].flatMap(x=>[-24,-2,20].map(z=>[x,z,2.6])),bedug:[0,16],
    view:[399596,88716,110,112,34,5],portrait:[399596,88716,136,112,42,5]},
  {id:'idyogya',name:'Takbiran dan salat Id · Yogyakarta',menu:'Salat Id · Alun-Alun Yogyakarta',location:'Alun-Alun Utara',
    x:390589,z:179422,base:1.2,rotation:65,field:[-28,-26,28,-26,28,28,-28,28],bedug:[0,14],
    view:[390586,179420,92,112,30,3],portrait:[390586,179420,118,112,38,3]},
  {id:'idakbar',name:'Takbiran dan salat Id · Surabaya',menu:'Salat Id · Masjid Al-Akbar',location:'Halaman timur Masjid Nasional Al-Akbar',
    x:650844,z:127756,base:1.2,rotation:72.5,field:[30,-29,44,19,-8,44,-42,-28],bedug:[4,14],
    view:[650836,127752,112,108,26,6],portrait:[650836,127752,140,108,36,6]},
  {id:'idbandung',name:'Takbiran dan salat Id · Bandung',menu:'Salat Id · Alun-Alun Bandung',location:'Lapangan depan Masjid Raya',
    x:85428,z:81868,base:1.3,rotation:68.5,field:[19,-29,25,25,-22,27,-28,-26],bedug:[0,14],
    view:[85424,81866,84,112,30,4],portrait:[85424,81866,108,112,38,4]},
  {id:'idmalang',name:'Takbiran dan salat Id · Malang',menu:'Salat Id · Alun-Alun Malang',location:'Alun-Alun Merdeka',
    x:641425,z:199130,base:1.2,rotation:65,field:[41,-46,55,29,-42,47,-56,-28],holes:[[0,0,15.5]],bedug:[-6,29],
    view:[641421,199128,104,112,32,3],portrait:[641421,199128,130,112,40,3]},
  // The cape of Kartini Beach. Local -Z faces the sea to the north-west.
  {id:'ketupat',name:'Lebaran ketupat Jepara',menu:'Lebaran ketupat · Jepara',location:'Pantai Kartini, sepekan setelah Lebaran',color:'#5e7d1e',yard:[14,11],
    x:421650,z:44482,base:1.1,rotation:38,w:15,d:12,reach:90,far:1900,start:8.5,season:seasons.ketupat,sea:-1,
    boats:[[-26,-34,.3],[-9,-40,-.2],[9,-36,.15],[24,-45,-.35],[-2,-56,.1],[-38,-52,-.1]],
    view:[421646,44470,92,142,32,2],portrait:[421646,44470,120,142,40,2]}
].map(e=>({group:'lebaran',...e.field?{scene:'salat',color:'#1d6b3a',w:54,d:54,reach:75,far:2000,start:6.9,season:seasons.salat}:{},...e}));

// Waisak, SKB 3 Menteri 2027, lampiran halaman 4.
// https://www2.kemenkopmk.go.id/sites/default/files/pengumuman/2026-09/SKB%20Libur%20Nasional%20dan%20Cuti%20Bersama%20Tahun%202027.pdf
// The Bromo closure includes cleanup days. Keep Kasada and the other
// events manual until their own dates are confirmed.
// Local +X, +Z and `angle` as in events.js. `view` is a camera that shows the
// whole scene, `start` the hour to arrive at.
export const regionEvents=[
  // Taman Lumbini, the lawn below the eastern gate, local -Z faces the temple.
  {id:'waisak',name:'Waisak di Borobudur',menu:'Waisak · Borobudur',location:'Taman Lumbini, Borobudur',color:'#8a5a12',
    x:373097,z:157623,base:1.1,rotation:108.2,w:46,d:46,reach:420,far:2600,start:18.75,
    season:({year,date},h)=>year===2027&&date==='05-20'&&h>=17,view:[373040,157640,210,72,16,30],portrait:[373040,157640,280,72,20,38]},
  // From the hall of the palace over the northern square to the gate of the mosque.
  {id:'grebeg',name:'Grebeg Keraton Yogyakarta',menu:'Grebeg · Keraton Yogyakarta',location:'Alun-Alun Utara, Yogyakarta',color:'#7a2d18',
    x:390530,z:179445,base:1.2,rotation:0,w:100,d:80,reach:130,far:1800,start:9.5,
    view:[390545,179440,150,24,30,3],portrait:[390560,179440,200,14,38,3]},
  // The temple on the sand sea and the northern rim of the crater.
  {id:'kasada',name:'Yadnya Kasada di Bromo',menu:'Yadnya Kasada · Bromo',location:'Pura Luhur Poten dan kawah Bromo',color:'#5b4a86',
    x:677212,z:193694,base:1.2,rotation:0,w:260,d:1000,reach:1200,far:4200,start:4.6,
    view:[677190,193740,190,18,22,8],portrait:[677190,193740,250,18,28,8]},
  // The mapped race field of Pangarengan in Sampang, local +X is the way of the race.
  {id:'karapan',name:'Karapan Sapi Madura',menu:'Karapan Sapi · Madura',location:'Lapangan Karapan Sapi Pangarengan',color:'#9a4a12',
    x:701915.1,z:112737.1,base:1.1,rotation:46.5,w:112,d:27,reach:130,far:1800,start:8.5,
    view:[701925,112728,95,96,24,2],portrait:[701925,112728,120,110,30,2]},
  // The southern half of the town square, the audience faces the stage in the north.
  {id:'reog',name:'Reog Ponorogo',menu:'Reog · Alun-Alun Ponorogo',location:'Alun-Alun Ponorogo',color:'#8e1b2b',
    x:512122,z:186822,base:1.1,rotation:2,w:42,d:42,reach:70,far:1400,start:19.5,
    view:[512122,186815,58,-14,26,3],portrait:[512122,186815,74,-10,32,3]},
  // From the regency office around the square into Jalan Sultan Agung.
  {id:'jfc',name:'Jember Fashion Carnaval',menu:'Jember Fashion Carnaval',location:'Alun-Alun Jember dan Jalan Sultan Agung',color:'#a0237a',
    x:759925,z:219745,base:1.25,rotation:0,w:205,d:85,reach:230,far:2200,start:14,
    view:[759985,219798,72,-28,24,3],portrait:[759960,219798,96,-60,30,3]}
].concat(lebaran).map(({rotation,name,...e},i)=>({kind:e.id,region:true,road:true,name,height:40,bearing:rotation,elevation:30,seed:60000+i*1000,
  angle:rotation*Math.PI/180,...e}));
