import { offerLink } from './dialog.js';
export { encodeView, decodeView } from './share-view.js';

let timer;
export function toast(text){
  const el=document.getElementById('toast');
  el.textContent=text;
  el.hidden=false;
  clearTimeout(timer);
  timer=setTimeout(()=>{el.hidden=true;},2600);
}

// The system share sheet on phones, the clipboard elsewhere.
export async function shareLink(url,title){
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){
    try{await navigator.share({title,url});return;}
    catch(e){if(e.name==='AbortError')return;}
  }
  try{
    await navigator.clipboard.writeText(url);
    toast('Tautan disalin');
  }catch{
    if(await offerLink(url))toast('Tautan disalin');
  }
}

// A result to paste in a chat, with line breaks and the address at the end.
export async function shareText(text){
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){
    try{await navigator.share({text});return;}
    catch(e){if(e.name==='AbortError')return;}
  }
  try{
    await navigator.clipboard.writeText(text);
    toast('Hasil disalin, tinggal tempel di chat');
  }catch{
    if(await offerLink(text))toast('Hasil disalin');
  }
}
