import source from './id.json' with {type:'json'};
import target from './en.json' with {type:'json'};

const dictionary=new Map(Object.entries(source).map(([id,key])=>[key,target[id]]));
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// Generic category names are labels on their own, but are also part of
// proper names such as Taman Kota and Jakarta Kota.
const categories=new Set(['Kota','Taman','Pasar','Gunung','Stasiun','Halte','Kampus','Rumah sakit','Bandara','Kapal','Gedung','Jalan','Terminal','Mal']);
const parts=Object.values(source).filter(s=>!categories.has(s)).sort((a,b)=>b.length-a.length).map(escape);
const phrases=new RegExp('(?<![\\p{L}])(?:'+parts.join('|')+')(?![\\p{L}])','gu');
export function translate(value,exact=false){
  const key=value.trim();
  if(!/[a-z]/i.test(key))return value;
  if(dictionary.has(key))return value.replace(key,()=>dictionary.get(key));
  return exact?value:value.replace(/(\d) dari (?=\d)/g,'$1 of ').replace(phrases,s=>dictionary.get(s));
}

// Preserve original text and event handlers, including when a live panel
// replaces a status line while English is selected.
export function english(){
  const originals=new WeakMap();
  const attrs=['aria-label','title','placeholder','alt','label'];
  const protectedNames='#region,#regionOptions,#area,#placeName,#favorites,.stops,#stopList,#labels-layer';
  function update(node,key,value,enabled,exact){
    if(!value)return;
    let saved=originals.get(node);
    const old=saved?.get(key);
    if(enabled&&old?.rendered===value)return;
    const original=old?.rendered===value?old.original:value;
    const rendered=enabled?translate(original,exact):original;
    if(rendered===value)return;
    if(!saved)originals.set(node,saved=new Map());
    if(enabled)saved.set(key,{original,rendered});
    else saved.delete(key);
    if(key)node.setAttribute(key,rendered);
    else node.data=rendered;
  }
  function visit(node,enabled){
    // A new text inside a part that brings its own translation.
    if((node.nodeType===1?node:node.parentElement)?.closest('[translate=no]'))return;
    if(node.nodeType===3){
      if(node.parentElement?.closest('#favorites button:first-child,.stops .stop:not(.add),#placeName'))return;
      if(node.parentElement&&/[a-z]/i.test(node.data))
        update(node,'',node.data,enabled,!!node.parentElement.closest(protectedNames));
      return;
    }
    if(node.nodeType!==1||node.matches('style,script,svg,[translate=no]'))return;
    for(const key of attrs)if(node.hasAttribute(key))update(node,key,node.getAttribute(key),enabled,key==='label');
    for(const child of node.childNodes)visit(child,enabled);
  }
  const observer=new MutationObserver(records=>{
    for(const r of records){
      if(r.type==='attributes')update(r.target,r.attributeName,r.target.getAttribute(r.attributeName),true,r.attributeName==='label');
      else if(r.type==='characterData')visit(r.target,true);
      else for(const child of r.addedNodes)visit(child,true);
    }
  });
  return {apply(enabled){
    observer.disconnect();
    visit(document.body,enabled);
    if(enabled)observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:attrs});
  }};
}
