import { roadGraph } from './roads.js';
import { createStage, rupiah } from './stage.js';
import { drawn, icon } from '../icons.js';
import { shareText } from '../share.js';
import { createOjol } from './ojol.js';
import { createAngkot } from './angkot.js';
import { encodeChallenge, seeded, site, versus } from '../challenge.js';
import { createHarian, today, tries } from './harian.js';
import { createHeli } from './heli.js';
import { createMasinis, busway, whoosh } from './masinis.js';
import { createMudik } from './mudik.js';
import { createPilot } from './pilot.js';
import { createRute } from './rute.js';

// The games that need their own rules. Each one offers a title, a short text,
// optional choices and play(finish); this file draws the start and the result.
const makers={ojol:createOjol,masinis:createMasinis,whoosh:tools=>createMasinis(tools,whoosh),busway:tools=>createMasinis(tools,busway),pilot:createPilot,angkot:createAngkot,heli:createHeli,rute:createRute,mudik:createMudik,harian:createHarian};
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
  // The round being played, and the one from a friend's link to beat.
  let round=null,invite=null,roll=Math.random;
  const made=new Map();
  const center=r=>({name:r[0],x:r[1],n:-r[2],kind:r[3]});
  function game(id){
    graph??=roadGraph(roads,covered);
    stage??=createStage(world);
    if(!made.has(id))made.set(id,makers[id]({...world,stage,graph,dice:()=>roll(),start:()=>round.from,places:places.map(center),
      dining:dining.map(r=>({x:r[0],n:r[1],name:r[5]}))}));
    return made.get(id);
  }
  function restore(){undo?.();undo=null;}
  const record=id=>store('jabodetabek.'+id+'.v1',0);
  function free(){invite=null;intro();}
  function intro(){
    const {paint,button,close,id}=panel,best=record(id).value,middle=[];
    if(invite){
      const rival=make('div','rival',make('span','','Skor temanmu'),make('b','',invite.score?current.format(invite.score):'Belum ada'));
      middle.push(rival);
    }
    middle.push(make('ol','how',...current.how.map(([image,text])=>{
      const row=make('li','',make('span','',text));
      row.insertAdjacentHTML('afterbegin',drawn(image));
      return row;
    })));
    const choice=o=>{
      const b=button(o.name,()=>{current.choose(o.id);intro();},o.on?'on':'');
      if(o.icon)icon(b,o.icon);
      b.append(Object.assign(document.createElement('small'),{textContent:o.note}));
      b.setAttribute('aria-pressed',o.on);
      return b;
    },options=(current.options?.()??[]).map(choice);
    // A challenge is only fair with the same choice.
    if(options.length&&!invite)middle.push(make('span','pick',current.pick),...options);
    // More choices under headings of their own.
    const more=[current.places??[]].flat();
    if(!invite)for(const group of more)middle.push(make('span','pick',group.title),...group.list().map(choice));
    const same=invite&&[...current.options?.()??[],...more.flatMap(group=>group.list())].filter(o=>o.on).map(o=>o.name).join(' · ');
    middle.push(make('p','aim',make('span','',same?(current.pick??'Pilihan')+': '+same:'Target: '+current.goal),...(best?[make('b','','Rekor '+current.format(best))]:[])));
    if(invite)return paint('Tantangan '+current.title,'Mainkan soal yang sama dan kalahkan skornya.',[button('Terima tantangan',begin,'main'),button('Main bebas',free),button('Nanti saja',close)],middle);
    paint(current.title,current.text,[button('Mulai',begin,'main')],middle);
  }
  function begin(){
    restore();
    const wait=current.prepare?.();
    if(wait){
      const mine=panel,{paint,button,close}=mine,here=()=>panel===mine;
      paint(current.title,wait.text,[button('Batal',close)]);
      wait.done.then(()=>{if(here())begin();},()=>{if(here())paint(current.title,'Peta belum bisa dimuat. Periksa koneksi, lalu coba lagi.',[button('Coba lagi',begin,'main'),button('Ganti pilihan',intro)]);});
      return;
    }
    const at=world.start(),{seed=Math.floor(Math.random()*2**32),from={x:Math.round(at.x),n:Math.round(at.n)}}=invite??{};
    round={seed,from,option:current.option?.()??current.options?.().find(o=>o.on)?.id};
    roll=seeded(seed);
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
    const goal=invite?.score;
    if(goal)top.append(make('span',score>goal?'versus won':'versus',versus(score,goal,current.format)));
    const link=site+encodeChallenge({...round,id:panel.id,score});
    const list=rows.map(([a,b])=>make('div','score',make('span','',a),make('b','',b)));
    paint(current.title,lines.filter(Boolean).join(' · '),[
      button('Main lagi',begin,'main'),...(invite?[button('Main bebas',free)]:current.options?[button('Ganti pilihan',intro)]:[]),
      button(goal&&score>goal?'Balas tantangan':'Tantang teman',()=>shareText('Aku dapat '+current.format(score)+' '+starText(stars)+' di '+current.title+' · Diorama Jawa.'+(score>0?' Bisa kalahkan?':'')+'\n'+link)),button('Selesai',close)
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
    open(id,tools,challenge=null){
      panel={id,...tools};
      current=game(id);
      invite=challenge&&!current.open?challenge:null;
      // Links can name a choice that does not exist.
      if(invite?.option)current.adopt?current.adopt(invite.option):current.options?.().some(o=>o.id===invite.option)&&current.choose(invite.option);
      if(current.open)current.open(panel,challenge?.option??'jawa');
      else intro();
    },
    // Only some games are played by tapping the map.
    tap(p){return !!(panel&&current?.tap?.(p));},
    close(){panel=null;invite=null;current?.close?.();stage?.stop();restore();},
    get playing(){return !!stage?.playing;}
  };
}
