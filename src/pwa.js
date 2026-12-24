import { ask } from './dialog.js';
import { DATA_BASE } from './data-base.js';

export const isApple=({userAgent,maxTouchPoints=0})=>/iPhone|iPad|iPod/.test(userAgent)||/Macintosh/.test(userAgent)&&maxTouchPoints>1;

// Files the page has already loaded, for the offline copy.
export const loadedFiles=(entries,...bases)=>[...new Set(entries.map(e=>e.name).filter(name=>bases.some(base=>name.startsWith(base))))];

async function offline(){
  const workers=navigator.serviceWorker;
  await workers.register('./sw.js',{updateViaCache:'none'});
  const {active}=await workers.ready;
  active.postMessage({keep:loadedFiles(performance.getEntriesByType('resource'),location.origin+'/',new URL(DATA_BASE,document.baseURI).href)});
}

export function createInstall(button,ready){
  performance.setResourceTimingBufferSize?.(2000);
  const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  // index.html keeps the event, which can arrive before app.js.
  const show=()=>{button.hidden=installed()||!(window.installPrompt||isApple(navigator));};
  addEventListener('installready',show);
  addEventListener('appinstalled',()=>{window.installPrompt=null;button.hidden=true;});
  show();
  button.onclick=async()=>{
    const prompt=window.installPrompt;
    if(prompt){
      window.installPrompt=null;
      await prompt.prompt();
      show();
    }else await ask({title:'Pasang di layar utama',text:'Ketuk tombol Bagikan di browser, lalu pilih “Tambah ke Layar Utama”.',yes:'Mengerti',no:'Tutup'});
  };
  if('serviceWorker' in navigator&&isSecureContext)ready.then(offline).catch(error=>console.warn('Mode offline tidak aktif',error));
}
