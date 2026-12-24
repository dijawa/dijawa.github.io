import { areas, islands } from './landmark-list.js';

// Landmarks collect themselves when the map rests close to them. The badges
// follow from the list of places, so only that list is stored.
export const levels=[['Perunggu',1/3,'#b8743a'],['Perak',2/3,'#7f8f98'],['Emas',1,'#c99a1c']];
export const levelOf=(n,all)=>all?levels.findLast(l=>n>=Math.ceil(all*l[1]-1e-9))??null:null;

const seen=(rows,list)=>[list.filter(p=>rows[p.id]).length,list.length];
// One place in each of the given cities.
const around=ok=>(rows,places)=>{const of=list=>new Set(list.filter(p=>ok(p.city)).map(p=>p.city)).size;return [of(places.filter(p=>rows[p.id])),of(places)];};
const original=[...areas.jabodetabek.cities,'bandung','cirebon'];
export const badges=[
  ['keliling','Keliling kota','Satu landmark di delapan kota: Jabodetabek, Bandung, dan Cirebon',around(c=>original.includes(c))],
  ['jawa','Keliling Jawa','Satu landmark di setiap wilayah',around(c=>c!=='gunung')],
  ['ujung','Merak sampai Ketapang','Kunjungi kedua ujung Pulau Jawa',(rows,places)=>seen(rows,places.filter(p=>['pelabuhanMerak','pelabuhanKetapang'].includes(p.id)))],
  ['gunung','Pendaki','Kunjungi 10 gunung',(rows,places)=>[places.filter(p=>p.city==='gunung'&&rows[p.id]).length,10]],
  ['candi','Penjelajah candi','Kunjungi semua candi',(rows,places)=>seen(rows,places.filter(p=>/\bCandi\b/.test(p.name)))],
  ['pulau','Anak pulau','Semua landmark di pulau-pulau kecil',(rows,places)=>seen(rows,places.filter(p=>islands.includes(p.city)))],
  ['malam','Burung hantu','Kunjungi 10 landmark setelah gelap',(rows,places)=>[places.filter(p=>rows[p.id]&2).length,10]],
  ['hujan','Tahan basah','Kunjungi 5 landmark saat hujan',(rows,places)=>[places.filter(p=>rows[p.id]&4).length,5]],
  ['lengkap','Kolektor sejati','Semua landmark dan gunung di Jawa',seen]
].map(([id,name,text,count])=>({id,name,text,count}));

// Rows are {place id: 1 seen, 2 at night, 4 in the rain} added together.
// What has been won stays won, also when an area gets more places later.
export function createCollection({places,old=places,store,onNew=()=>{},onBadge=()=>{}}){
  const saved=store('jabodetabek.koleksi.v1',{});
  if(!saved.value||typeof saved.value!=='object'||Array.isArray(saved.value))saved.set({});
  const kept=store('jabodetabek.lencana.v1',null);
  let first=null,near=null,since=0;
  const state=id=>badges.find(b=>b.id===id),now=list=>badges.filter(b=>{const [n,all]=b.count(saved.value,list);return all&&n>=all;}).map(b=>b.id);
  const rank=(id,list=places)=>{const all=list.filter(p=>p.city===id);return levels.indexOf(levelOf(all.filter(p=>saved.value[p.id]).length,all.length));};
  // Before the whole island took part there were only the first places.
  if(!Array.isArray(kept.value?.badges)||typeof kept.value.levels!=='object'){
    const legacy=['keliling','malam','hujan','lengkap'],rows=[...new Set(old.map(p=>p.city))].map(c=>[c,rank(c,old)]).filter(r=>r[1]>=0);
    const won=now(old).filter(id=>legacy.includes(id));
    if(won.length||rows.length)kept.set({badges:won,levels:Object.fromEntries(rows)});
  }
  const won=()=>kept.value?.badges??[],high=id=>Math.max(rank(id),kept.value?.levels?.[id]??-1);
  const api={
    get rows(){return saved.value;},
    get total(){return places.filter(p=>saved.value[p.id]).length;},
    size:places.length,
    city(id){const list=places.filter(p=>p.city===id);return {list,n:list.filter(p=>saved.value[p.id]).length,level:levels[high(id)]??null};},
    has:id=>won().includes(id),
    // Called twice a second with the middle of the map.
    look({x,z,height,time,aspect=1.6,night=false,rain=false}){
      // The place where the page opens does not count until the map has moved.
      first??={x,z,height};
      if(first!==true){
        if(Math.hypot(x-first.x,z-first.z)<60&&Math.abs(height/first.height-1)<.2)return;
        first=true;
      }
      let best=null,score=Infinity;
      for(const p of places){
        const d=Math.min(Math.hypot(p.x-x,p.z-z),Math.hypot(p.view[0]-x,p.view[1]-z));
        // Narrow screens stand further back and aim a little in front, more so with
        // a low camera.
        if(d<Math.max(p.reach*1.5,height*.5,height*.16/Math.sin(p.view[4]*Math.PI/180))&&height<Math.max(620,p.view[2]*1.5)*Math.max(1,1.35/aspect)&&d<score){best=p;score=d;}
      }
      if(best!==near){near=best;since=time;return;}
      if(!best||time-since<1200)return;
      const before=saved.value[best.id]??0,after=before|1|(night?2:0)|(rain?4:0);
      if(after===before)return;
      const was=high(best.city);
      saved.set({...saved.value,[best.id]:after});
      const {list,n}=api.city(best.city),is=high(best.city),fresh=now(places).filter(id=>!won().includes(id));
      if(fresh.length||is>was)kept.set({badges:[...won(),...fresh],levels:{...kept.value?.levels,...(is>was?{[best.city]:is}:{})}});
      if(!before)onNew(best,n,list.length,is>was?levels[is][0]:'');
      for(const id of fresh)onBadge(state(id));
    },
    clear(){saved.set({});kept.set({badges:[],levels:{}});}
  };
  return api;
}
