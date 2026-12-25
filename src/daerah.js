// Events outside Jabodetabek. Only their names and places are part of app.js. The
// scenes are files of their own, made by tools/build-models.mjs from
// src/models/acara/, and load when one of them is opened.
import addresses from './models/acara.json' with { type: 'json' };
import { shared } from './models/wilayah-shared.js';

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
].map(({rotation,name,...e},i)=>({kind:e.id,region:true,road:true,name,height:40,bearing:rotation,elevation:30,seed:60000+i*1000,
  angle:rotation*Math.PI/180,...e}));
