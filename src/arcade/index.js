import { roadGraph } from './roads.js';
import { createStage } from './stage.js';
import { createOjol } from './ojol.js';
import { createAngkot } from './angkot.js';
import { createHarian } from './harian.js';
import { createHeli } from './heli.js';
import { createMasinis } from './masinis.js';
import { createRute } from './rute.js';

// The games that need their own rules. Each one offers a title, a short text,
// optional choices and play(finish); this file draws the start and the result.
const makers={ojol:createOjol,masinis:createMasinis,angkot:createAngkot,heli:createHeli,rute:createRute,harian:createHarian};

export function createArcade(world){
  const {roads,covered,dining,places,store}=world;
  let graph,stage,panel=null,current=null,undo=null;
  const made=new Map();
  const center=r=>({name:r[0],x:r[1],n:-r[2],kind:r[3]});
  function game(id){
    graph??=roadGraph(roads,covered);
    stage??=createStage(world);
    if(!made.has(id))made.set(id,makers[id]({...world,stage,graph,places:places.map(center),
      dining:dining.map(r=>({x:r[0],n:r[1],name:r[5]}))}));
    return made.get(id);
  }
  function restore(){undo?.();undo=null;}
  function intro(){
    const {paint,button,close}=panel,best=store('jabodetabek.'+panel.id+'.v1',0);
    const options=(current.options?.()??[]).map(o=>{
      const b=button(o.name,()=>{current.choose(o.id);intro();},o.on?'on':'');
      b.append(Object.assign(document.createElement('small'),{textContent:o.note}));
      b.setAttribute('aria-pressed',o.on);
      return b;
    });
    paint(current.title+(best.value?' · Rekor '+current.format(best.value):''),current.text,[button('Mulai',begin,'main'),button('Tutup',close)],options);
  }
  function begin(){
    restore();
    undo=world.conditions(current.scene?.()??{});
    if(!current.play(result,panel)){
      restore();
      panel.paint(current.title,'Belum bisa dimulai di sini. Coba lagi sebentar.',[panel.button('Coba lagi',begin,'main'),panel.button('Tutup',panel.close)]);
    }
  }
  function result({score,lines,rows=[]}){
    restore();
    if(!panel)return;
    const {paint,button,close}=panel,best=store('jabodetabek.'+panel.id+'.v1',0),record=score>best.value;
    if(record)best.set(score);
    world.sound(record?'win':'bell');
    const list=rows.map(([a,b])=>{
      const row=document.createElement('div');
      row.className='score';
      row.append(Object.assign(document.createElement('span'),{textContent:a}),Object.assign(document.createElement('b'),{textContent:b}));
      return row;
    });
    paint(current.title+' · '+current.format(score),[...lines,record?'Rekor baru!':best.value?'Rekor '+current.format(best.value):''].filter(Boolean).join(' · '),
      [button('Main lagi',begin,'main'),button('Ganti pilihan',intro),button('Selesai',close)].filter((b,i)=>i!==1||current.options),list);
  }
  return {
    ids:Object.keys(makers),
    open(id,tools){
      panel={id,...tools};
      current=game(id);
      if(current.open)current.open(panel);
      else intro();
    },
    // Only some games are played by tapping the map.
    tap(p){return !!(panel&&current?.tap?.(p));},
    close(){panel=null;current?.close?.();stage?.stop();restore();},
    get playing(){return !!stage?.playing;}
  };
}
