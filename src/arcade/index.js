import { roadGraph } from './roads.js';
import { createStage, rupiah } from './stage.js';
import { drawn } from '../hud.js';
import { shareText } from '../share.js';
import { createOjol } from './ojol.js';
import { createAngkot } from './angkot.js';
import { createHarian, site, today, tries } from './harian.js';
import { createHeli } from './heli.js';
import { createMasinis } from './masinis.js';
import { createRute } from './rute.js';

// The games that need their own rules. Each one offers a title, a short text,
// optional choices and play(finish); this file draws the start and the result.
const makers={ojol:createOjol,masinis:createMasinis,angkot:createAngkot,heli:createHeli,rute:createRute,harian:createHarian};
const money=['ojol','angkot'];
const make=(tag,name,...inside)=>{
  const e=document.createElement(tag);
  if(name)e.className=name;
  e.append(...inside);
  return e;
};
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const starText=n=>'★'.repeat(n)+'☆'.repeat(3-n);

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
  const record=id=>store('jabodetabek.'+id+'.v1',0);
  function intro(){
    const {paint,button,close,id}=panel,best=record(id).value,middle=[];
    middle.push(make('ol','how',...current.how.map(([image,text])=>{
      const row=make('li','',make('span','',text));
      row.insertAdjacentHTML('afterbegin',drawn(image));
      return row;
    })));
    const options=(current.options?.()??[]).map(o=>{
      const b=button(o.name,()=>{current.choose(o.id);intro();},o.on?'on':'');
      b.append(Object.assign(document.createElement('small'),{textContent:o.note}));
      b.setAttribute('aria-pressed',o.on);
      return b;
    });
    if(options.length)middle.push(make('span','pick',current.pick),...options);
    middle.push(make('p','aim',make('span','','Target: '+current.goal),...(best?[make('b','','Rekor '+current.format(best))]:[])));
    paint(current.title,current.text,[button('Mulai',begin,'main')],middle);
  }
  function begin(){
    restore();
    undo=world.conditions(current.scene?.()??{});
    if(!current.play(result,panel)){
      restore();
      panel.paint(current.title,'Belum bisa dimulai di sini. Coba lagi sebentar.',[panel.button('Coba lagi',begin,'main'),panel.button('Tutup',panel.close)]);
    }
  }
  function count(el,to){
    if(still()||!to)return void(el.textContent=current.format(to));
    const from=performance.now(),format=current.format;
    (function tick(){
      const t=Math.min(1,(performance.now()-from)/800);
      el.textContent=format(Math.round(to*(1-(1-t)**3)));
      if(t<1&&el.isConnected!==false)requestAnimationFrame(tick);
    })();
  }
  function result({score,stars=0,lines,rows=[]}){
    restore();
    if(!panel)return;
    // The menu asked for a new start, not for the result.
    if(stage?.again){
      const mine=panel;
      return void setTimeout(()=>{if(panel===mine)begin();});
    }
    const {paint,button,close}=panel,best=record(panel.id),old=best.value,fresh=score>old;
    if(fresh)best.set(score);
    world.sound(fresh||stars===3?'win':'bell');
    const total=make('b','total'),shine=make('span','stars',...[1,2,3].map(n=>make('i',n<=stars?'on':'','★')));
    shine.setAttribute('role','img');shine.setAttribute('aria-label',stars+' dari 3 bintang');
    const top=make('div','final',shine,total,...(fresh?[make('span','new','Rekor baru!')]:old?[make('span','old','Rekor '+current.format(old))]:[]));
    const list=rows.map(([a,b])=>make('div','score',make('span','',a),make('b','',b)));
    paint(current.title,lines.filter(Boolean).join(' · '),[
      button('Main lagi',begin,'main'),...(current.options?[button('Ganti pilihan',intro)]:[]),
      button('Bagikan',()=>shareText('Aku dapat '+current.format(score)+' '+starText(stars)+' di '+current.title+' · Diorama Jawa\n'+site)),button('Selesai',close)
    ],[top,...list]);
    count(total,score);
  }
  return {
    ids:Object.keys(makers),
    // One line for the card in the menu.
    badge(id){
      if(id==='harian'){
        const v=store('jabodetabek.harian.v1',{}).value;
        if(v.day!==today()||!v.guesses?.length)return 'Belum main hari ini';
        return v.done?(v.won?'Ketemu '+v.guesses.length+'/'+tries:'Belum ketemu')+' hari ini':'Sisa '+(tries-v.guesses.length)+' tebakan';
      }
      const best=record(id).value;
      return best?'Rekor '+(money.includes(id)?rupiah(best):best+' poin'):'';
    },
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
