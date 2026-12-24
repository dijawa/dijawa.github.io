// Landmarks collect themselves when the map rests close to them. The badges
// follow from the list of places, so only that list is stored.
export const levels=[['Perunggu',1/3,'#b8743a'],['Perak',2/3,'#7f8f98'],['Emas',1,'#c99a1c']];
export const levelOf=(n,all)=>all?levels.findLast(l=>n>=Math.ceil(all*l[1]-1e-9))??null:null;

export const badges=[
  ['keliling','Keliling kota','Satu landmark di setiap kota',(rows,places)=>[new Set(places.filter(p=>rows[p.id]).map(p=>p.city)).size,new Set(places.map(p=>p.city)).size]],
  ['malam','Burung hantu','Kunjungi 10 landmark setelah gelap',(rows,places)=>[places.filter(p=>rows[p.id]&2).length,10]],
  ['hujan','Tahan basah','Kunjungi 5 landmark saat hujan',(rows,places)=>[places.filter(p=>rows[p.id]&4).length,5]],
  ['lengkap','Kolektor sejati','Semua landmark di semua kota',(rows,places)=>[places.filter(p=>rows[p.id]).length,places.length]]
].map(([id,name,text,count])=>({id,name,text,count}));

// Rows are {place id: 1 seen, 2 at night, 4 in the rain} added together.
export function createCollection({places,store,onNew=()=>{},onBadge=()=>{}}){
  const saved=store('jabodetabek.koleksi.v1',{});
  if(!saved.value||typeof saved.value!=='object'||Array.isArray(saved.value))saved.set({});
  let first=null,near=null,since=0;
  const state=id=>badges.find(b=>b.id===id),earned=()=>badges.filter(b=>{const [n,all]=b.count(saved.value,places);return n>=all;}).map(b=>b.id);
  const api={
    get rows(){return saved.value;},
    get total(){return places.filter(p=>saved.value[p.id]).length;},
    size:places.length,
    city(id){const list=places.filter(p=>p.city===id);return {list,n:list.filter(p=>saved.value[p.id]).length};},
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
        // Narrow screens stand further back and aim a little in front.
        if(d<Math.max(p.reach*1.5,height*.5)&&height<Math.max(620,p.view[2]*1.5)*Math.max(1,1.35/aspect)&&d<score){best=p;score=d;}
      }
      if(best!==near){near=best;since=time;return;}
      if(!best||time-since<1200)return;
      const old=saved.value[best.id]??0,now=old|1|(night?2:0)|(rain?4:0);
      if(now===old)return;
      const before=earned();
      saved.set({...saved.value,[best.id]:now});
      const {list,n}=api.city(best.city),level=levelOf(n,list.length);
      if(!old)onNew(best,n,list.length,level&&level!==levelOf(n-1,list.length)?level[0]:'');
      for(const id of earned())if(!before.includes(id))onBadge(state(id));
    },
    clear(){saved.set({});}
  };
  return api;
}
