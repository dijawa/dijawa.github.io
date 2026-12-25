import { icon, label } from './icons.js';
import { site } from './challenge.js';
import { shareLink } from './share.js';
import { raised } from './games.js';
import { view as size } from './view-size.js';
import { canRead, hush, language, onVoices, read, speaking, story } from './cerita.js';
import { pause as rest, themeOf, themes } from './tema.js';
import { timeline } from './tour-path.js';

const $=id=>document.getElementById(id);

// The themed tours: a list, the stops of one, and the flight with its stories.
export function createThemes({places,tour,stopOf}){
  const all=new Map(places.map(p=>[p.id,p]));
  let panel=null,theme=null,aloud=false,held=false,current=null,ticket=0,control={};
  const rows=t=>t.stops.map(id=>all.get(id)).filter(Boolean);
  const stopsOf=list=>list.map(p=>({name:p.name,...stopOf(raised(p.view,size.w/size.h))}));
  const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function button(name,text,action,className=''){
    const b=panel.button(text,action,className);
    icon(b,name);
    return b;
  }
  function list(){
    theme=null;
    panel.paint('Tur bertema','Pilih perjalanan. Kamera berhenti di setiap tempat bersama ceritanya.',[],themes.map(t=>{
      const b=document.createElement('button'),text=document.createElement('span'),note=document.createElement('small');
      b.className='town wide';
      note.textContent=t.note;
      text.append(t.name,note);
      b.append(text);
      icon(b,t.icon);
      b.onclick=()=>{theme=t;detail();};
      return b;
    }));
  }
  function detail(){
    const stops=rows(theme),minutes=Math.max(1,Math.round(timeline(stopsOf(stops),1,calm(),rest).seconds/60));
    panel.paint(theme.name,stops.length+' perhentian · sekitar '+minutes+' menit',[
      button('prev','Kembali',list),
      button('share','Bagikan',()=>shareLink(site+'#tur='+theme.id,theme.name+' · Diorama Jawa')),
      button('play','Mulai tur',()=>play(0),'main')
    ],stops.map((p,i)=>{
      const b=document.createElement('button'),n=document.createElement('b'),name=document.createElement('span');
      b.className='halt';
      n.textContent=i+1;name.textContent=p.name;name.translate=false;
      b.append(n,name);
      b.onclick=()=>play(i);
      return b;
    }));
  }

  // -------------------------------------------------------------- the flight
  function caption(){
    const text=current?.row?.[language()];
    $('tourStory').hidden=!text;
    if(!text)return;
    $('tourStoryText').textContent=text;
    $('tourStoryText').lang=language();
    $('tourRead').hidden=!canRead();
    label($('tourRead'),aloud?'Berhenti':'Bacakan',aloud?'mute':'sound');
    $('tourRead').setAttribute('aria-pressed',aloud);
  }
  function speak(){
    if(aloud&&!held&&current?.row)read(current.row[language()]);
  }
  async function arrive(place){
    hush();
    const mine=++ticket;
    current=place&&{place,row:null};
    caption();
    if(!place)return;
    const row=await story(place);
    if(mine!==ticket)return;
    current.row=row;
    caption();speak();
  }
  function hold(on){
    held=on;
    label($('pauseRide'),held?'Teruskan':'Jeda',held?'play':'pause');
    if(held)hush();else speak();
  }
  function play(from){
    const stops=rows(theme).slice(from),total=theme.stops.length,name=theme.name;
    aloud=false;
    control={};
    hold(false);
    $('pauseRide').hidden=$('nextRide').hidden=false;
    $('pauseRide').onclick=()=>hold(!held);
    $('nextRide').onclick=()=>{hush();hold(false);control.skip?.();};
    $('tourRead').onclick=()=>{
      aloud=!aloud;
      if(aloud)speak();else hush();
      caption();
    };
    let at=-1;
    tour.follow(stopsOf(stops),{rest,control,wait:still=>held||still&&speaking(),
      title(index,resting){
        const next=resting?index:-1;
        if(next!==at){at=next;arrive(stops[next]);}
        return name+' · '+(from+index+1)+'/'+total+' '+stops[index].name;
      },
      done(){
        arrive(null);
        $('pauseRide').hidden=$('nextRide').hidden=true;
        if(panel&&theme)detail();
      }});
  }
  document.addEventListener('languagechange',()=>{hush();caption();speak();});
  onVoices(caption);
  return {
    open(tools,id){
      panel=tools;
      theme=themeOf(id)??null;
      if(theme)detail();else list();
    },
    close(){panel=theme=null;hush();}
  };
}
