import { label } from './icons.js';

// One dialog for questions and for links that cannot be copied automatically.
// <dialog> keeps the focus inside and puts it back afterwards.
let box;

function open({title,text,yes,no='Batal',danger=false,value,copy}){
  if(!box){
    box=document.createElement('dialog');
    box.id='dialog';
    box.setAttribute('aria-labelledby','dialogTitle');
    box.setAttribute('aria-describedby','dialogText');
    box.innerHTML='<h2 id="dialogTitle"></h2><p id="dialogText"></p><input id="dialogValue" readonly aria-label="Tautan"><div><button id="dialogNo"></button><button id="dialogYes"></button></div>';
    document.body.append(box);
    // Escape and shortcuts must not reach the game or the map behind it.
    box.addEventListener('keydown',e=>e.stopPropagation());
    box.addEventListener('click',e=>{if(e.target===box)box.close('');});
  }
  if(box.open)box.close('');
  const [heading,body,input]=box.children,[cancel,ok]=box.lastElementChild.children;
  heading.textContent=title;
  body.textContent=text;
  input.hidden=value===undefined;
  input.value=value??'';
  label(cancel,no);
  label(ok,yes);
  ok.className=danger?'danger':'';
  box.returnValue='';
  cancel.onclick=()=>box.close('');
  ok.onclick=()=>{
    if(copy&&!copy(input))body.textContent='Browser menolak menyalin. Tahan atau klik kanan tautan ini, lalu pilih Salin.';
    else box.close('yes');
  };
  box.showModal();
  // Enter should not delete anything by accident.
  if(value!==undefined){input.focus();input.select();}
  else (danger?cancel:ok).focus();
  return new Promise(resolve=>box.addEventListener('close',()=>resolve(box.returnValue==='yes'),{once:true}));
}

export const ask=options=>open(options);

// Only used when the clipboard refused, so copy the selected text instead.
export async function offerLink(url){
  let copied=false;
  const copy=input=>{input.focus();input.select();copied=document.execCommand('copy');return copied;};
  await open({title:'Salin tautan',text:'Tautan belum tersalin. Tekan Salin, atau salin sendiri dari kotak ini.',yes:'Salin',no:'Tutup',value:url,copy});
  return copied;
}
