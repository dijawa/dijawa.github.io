// The short story of a place: what it is, since when, and why it matters. Each
// region has its own file, which loads when the first card of the region opens.
const $=id=>document.getElementById(id);
const files=new Map();
function region(city){
  if(!files.has(city))files.set(city,import(`./cerita/${city}.json`).then(m=>m.default,e=>{
    files.delete(city);
    throw e;
  }));
  return files.get(city);
}
export const story=({id,city})=>region(city).then(rows=>rows[id]??null,()=>null);
export const language=()=>document.documentElement.lang==='en'?'en':'id';

// Wikipedia by its name, any other page by its address.
export function sourceName(url){
  const {hostname}=new URL(url);
  return hostname==='id.wikipedia.org'?'Wikipedia':hostname.replace(/^www\./,'');
}

// ---------------------------------------------------------------- read aloud
// Only with a voice of the device itself for this language. Some browsers list
// their voices a moment later, and old Android phones write id_ID or in_ID.
export function voiceFor(voices,lang){
  const own=voices.filter(v=>(lang==='id'?/^(id|in)([-_]|$)/i:/^en([-_]|$)/i).test(v.lang));
  return own.find(v=>v.localService)??own[0]??null;
}
const speech=globalThis.speechSynthesis;
const voice=()=>speech?voiceFor(speech.getVoices(),language()):null;
let saying=null;
export function hush(){
  if(!saying)return;
  const done=saying.done;
  saying=null;
  speech.cancel();
  done?.();
}
export const speaking=()=>!!saying;
export const canRead=()=>!!voice();
export function read(text,done){
  hush();
  const chosen=voice();
  if(!chosen)return false;
  // Sentence by sentence: some browsers stop a long text after a while.
  const parts=text.match(/[^.!?]+[.!?]+(?=\s|$)|\S[^]*$/g)??[text],mine={done};
  saying=mine;
  const next=()=>{
    if(saying!==mine)return;
    const part=parts.shift();
    if(!part){saying=null;done?.();return;}
    const line=new SpeechSynthesisUtterance(part.trim());
    line.voice=chosen;line.lang=chosen.lang.replace('_','-');
    line.onend=next;
    line.onerror=()=>{if(saying===mine)hush();};
    mine.line=line;
    speech.speak(line);
  };
  next();
  return true;
}
export function onVoices(changed){
  speech?.addEventListener?.('voiceschanged',changed);
}

// ----------------------------------------------------------------- the card
let shown=null,open=false;
function draw(){
  const box=$('placeStory');
  box.hidden=!shown;
  if(!shown)return;
  const text=$('storyText');
  text.textContent=shown[language()];
  text.lang=language();
  text.classList.toggle('open',open);
  $('storyMore').lastChild.textContent=open?'Ringkas':'Selengkapnya';
  $('storyMore').setAttribute('aria-expanded',open);
  $('storyRead').hidden=!canRead();
  $('storyRead').lastChild.textContent=speaking()?'Berhenti':'Bacakan';
  $('storyRead').setAttribute('aria-pressed',speaking());
  const links=$('storyLinks');
  $('storySource').hidden=!open;
  links.replaceChildren(...shown.sumber.flatMap((url,i)=>{
    const a=document.createElement('a');
    Object.assign(a,{href:url,target:'_blank',rel:'noopener',textContent:sourceName(url)});
    return i?[' · ',a]:[a];
  }));
}
export function clear(){
  hush();
  shown=null;open=false;
  $('placeStory').hidden=true;
}
export function show(row){
  clear();
  shown=row;
  draw();
}
let ready=false;
export function setupCard(){
  if(ready)return;
  ready=true;
  $('storyMore').onclick=()=>{open=!open;draw();};
  $('storyRead').onclick=()=>{
    if(speaking())hush();
    else read(shown[language()],draw);
    draw();
  };
  document.addEventListener('languagechange',()=>{hush();draw();});
  addEventListener('pagehide',hush);
  onVoices(draw);
}
