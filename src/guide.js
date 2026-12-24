import { view as size } from './view-size.js';
import { label } from './icons.js';

// Four small cards for the first visit. The map keeps working underneath, and
// using any button ends the tour.
const $=id=>document.getElementById(id), key='jabodetabek.panduan.v1';
export const steps=touch=>[
  {title:'Gerakkan petanya',text:touch?'Geser dengan satu jari. Cubit untuk memperbesar, putar dengan dua jari.':
    'Seret untuk berpindah, gulir untuk memperbesar, dan seret dengan klik kanan untuk memutar.'},
  {title:touch?'Ketuk apa saja':'Klik apa saja',text:'Gedung memperlihatkan namanya. Mobil, kereta, dan orang di jalan juga menjawab.'},
  {title:'Main dan jelajah',text:'Ojol, masinis, helikopter, jalan kaki, sampai tur kota ada di tombol ini.',at:'explore'},
  {title:'Atur waktu dan cuaca',text:'Geser jamnya ke malam, turunkan hujan, atau cari keretamu di Transit.',at:'ui'}
];

export function createGuide(){
  const box=$('guide'),[title,text]=[$('guideTitle'),$('guideText')],next=$('guideNext'),dots=$('guideDots');
  const list=steps(matchMedia('(pointer: coarse)').matches);
  let index=0,target=null;
  const seen=()=>{try{return !!localStorage.getItem(key);}catch{return true;}};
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
    box.hidden=true;
    target?.classList.remove('guided');target=null;
    try{localStorage.setItem(key,'1');}catch{}
  }
  function open(){box.hidden=false;show(0);}
  next.onclick=()=>index<list.length-1?show(index+1):end();
  $('guideSkip').onclick=end;
  document.addEventListener('pointerdown',e=>{
    if(!box.hidden&&e.target.closest('header,#ui,#cameraTools,#mapbox,#labels-layer,#attr'))end();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')end();});
  addEventListener('resize',place);
  return {open,end,
    // Only for somebody new, and never inside another page.
    greet(){
      const {game,ride,photo}=document.body.dataset;
      if(!seen()&&self===top&&game===undefined&&ride===undefined&&photo===undefined&&!document.querySelector('dialog[open]')&&$('explorePanel').hidden)open();
    }};
}
