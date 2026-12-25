const storageKey='dijawa.';
function preference(key,value){
  try{
    if(value===undefined)return localStorage.getItem(storageKey+key);
    localStorage.setItem(storageKey+key,value);
  }catch{} // Private browsing can disable storage.
}
export function initialLanguage(saved,language){
  return ['id','en'].includes(saved)?saved:/^en(?:-|$)/i.test(language)?'en':'id';
}

export async function setupLanguage(){
  const root=document.documentElement;
  let english,revision=0;
  const size=document.getElementById('textSizes'),languages=document.getElementById('languages');
  function select(group,value){
    for(const button of group.children){
      button.classList.toggle('on',button.value===value);
      button.setAttribute('aria-pressed',String(button.value===value));
    }
  }
  function resize(value){
    root.dataset.textSize=['small','large'].includes(value)?value:'medium';
    select(size,root.dataset.textSize);
    window.dispatchEvent(new Event('resize'));
  }
  async function change(value){
    const ticket=++revision;
    const error=document.getElementById('languageError');
    error.hidden=true;
    if(value==='en'){
      try{english??=(await import('./locales/english.js')).english();}
      catch{if(ticket===revision)error.hidden=false;return;}
    }
    if(ticket!==revision)return;
    root.lang=value;
    english?.apply(value==='en');
    select(languages,value);
    document.dispatchEvent(new Event('languagechange'));
    return true;
  }
  size.onclick=e=>{
    const button=e.target.closest('button');
    if(button){resize(button.value);preference('size',button.value);}
  };
  languages.onclick=async e=>{
    const button=e.target.closest('button');
    if(button&&await change(button.value))preference('language',button.value);
  };
  resize(preference('size'));
  select(languages,'id');
  await change(initialLanguage(preference('language'),navigator.language));
}
