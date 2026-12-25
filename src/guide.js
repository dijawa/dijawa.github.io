import { view as size } from './view-size.js';
import { label } from './icons.js';

// Opened from the About dialog. The map keeps working underneath.
const $=id=>document.getElementById(id);
export const steps=touch=>[
  {title:'Jelajahi seluruh Jawa',text:touch?
    'Cari Merak, Ketapang, atau alun-alun di kota pilihanmu. Geser dan cubit untuk melihat lebih dekat.':
    'Cari Merak, Ketapang, atau alun-alun di kota pilihanmu. Seret dan gulir untuk melihat lebih dekat.'},
  {title:'Ikuti perjalanan',text:'Buka Transport untuk mengikuti kereta, pesawat, atau kapal. Geser jam untuk melihat suasana malam.',at:'ui'},
  {title:'Main dan jelajah',text:'Coba kuis, kendarai angkot, atau buat tur sendiri dari tempat favoritmu.',at:'explore'}
];

export function createGuide(){
  const box=$('guide'),[title,text]=[$('guideTitle'),$('guideText')],next=$('guideNext'),dots=$('guideDots');
  const list=steps(matchMedia('(pointer: coarse)').matches);
  let index=0,target=null;
  function place(){
    if(box.hidden)return;
    box.removeAttribute('style');
    box.dataset.side='';
    if(!target)return;
    const r=target.getBoundingClientRect(),z=size.zoom,w=box.offsetWidth,h=box.offsetHeight;
    const limit=(v,most)=>Math.max(12,Math.min(most-12,v));
    if(target.id==='ui'){
      const middle=(r.left+r.width/2)*z,left=limit(middle-w/2,size.w-w);
      box.dataset.side='below';
      box.style.cssText='left:'+left+'px;top:'+Math.max(12,r.top*z-h-16)+'px;--tip:'+(middle-left)+'px';
    }else{
      const middle=(r.top+r.height/2)*z,top=limit(middle-h/2,size.h-h);
      box.dataset.side='right';
      box.style.cssText='left:'+Math.max(12,r.left*z-w-18)+'px;top:'+top+'px;--tip:'+(middle-top)+'px';
    }
  }
  function show(i){
    const step=list[index=i];
    target?.classList.remove('guided');
    target=step.at?$(step.at):null;
    target?.classList.add('guided');
    title.textContent=step.title;text.textContent=step.text;
    label(next,i<list.length-1?'Lanjut':'Mulai jelajah');
    $('guideSkip').hidden=i===list.length-1;
    dots.replaceChildren(...list.map((_,k)=>Object.assign(document.createElement('i'),{className:k===i?'on':''})));
    place();
  }
  function end(){
    if(box.hidden)return;
    if(box.contains(document.activeElement))$('jump').focus();
    box.hidden=true;
    target?.classList.remove('guided');target=null;
  }
  function open(){box.hidden=false;show(0);next.focus();}
  next.onclick=()=>index<list.length-1?show(index+1):end();
  $('guideSkip').onclick=end;
  document.addEventListener('pointerdown',e=>{
    if(!box.hidden&&e.target.closest('header,#ui,#cameraTools,#mapbox,#labels-layer,#attr'))end();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')end();});
  addEventListener('resize',place);
  return {open,end};
}
