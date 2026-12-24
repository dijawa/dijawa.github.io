// Visitor statistics with Google Analytics 4. They only run on the published
// site, without advertising features, and never with the map position from the
// address. The button in the privacy text turns them off on this device.
export const ID='G-EDVVEDZBGN';
const HOST='dijawa.github.io',KEY='dijawa.statistik';

const off=()=>{
  if(navigator.globalPrivacyControl)return true;
  try{return localStorage[KEY]==='off';}catch{return false;}
};

// What a click means, or null. Only fixed names from the page, never typed text.
export function meaning(target){
  const b=target.closest?.('button');
  if(!b)return null;
  const data=b.dataset;
  if(data.event)return b.classList.contains('switch')&&b.classList.contains('on')?null:['acara',data.event];
  if(data.view&&b.closest('#modesCamera'))return ['cara_melihat',data.view];
  if(data.mode&&b.closest('#weather'))return ['cuaca',data.mode];
  if(data.city)return ['kota',data.city];
  const games={playHunt:'berburu_ikon',playQuiz:'tebak_tempat',playTour:'tur_sendiri',playBuild:'taruh_benda',
    playOjol:'ojol_ngebut',playMasinis:'masinis_krl',playAngkot:'sopir_angkot',playHeli:'heli_pemadam',playRute:'susun_rute',playHarian:'tantangan_harian'};
  if(games[b.id])return ['permainan',games[b.id]];
  return {photoSave:['foto','simpan'],photoShare:['foto','bagikan'],shareView:['bagikan','tampilan'],placeShare:['bagikan','tempat'],install:['pasang','tombol']}[b.id]??null;
}

export function start(window){
  const {document,location}=window;
  let loaded=false;
  // gtag.js only understands a real `arguments` object.
  function gtag(){window.dataLayer.push(arguments);}
  function load(){
    window['ga-disable-'+ID]=false;
    if(loaded||location.hostname!==HOST)return;
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{page_location:location.origin+location.pathname+location.search,
      allow_google_signals:false,allow_ad_personalization_signals:false});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.append(script);
  }
  function stop(){
    window['ga-disable-'+ID]=true;
    for(const name of document.cookie.split('; ').map(c=>c.split('=')[0]))
      if(name==='_ga'||name.startsWith('_ga_'))document.cookie=name+'=;path=/;max-age=0';
  }
  const track=(name,values)=>{if(loaded&&!off())gtag('event',name,values);};
  document.addEventListener('click',e=>{
    const found=e.isTrusted&&meaning(e.target);
    if(found)track('select_content',{content_type:found[0],content_id:found[1]});
  },true);
  window.addEventListener('appinstalled',()=>track('app_installed'));

  const button=document.getElementById('statsToggle');
  // Its picture stays, only the words change.
  const words=button?.querySelector?.('span')??button;
  const show=()=>{
    const refused=off();
    words.textContent=refused?'Statistik mati. Nyalakan':'Matikan statistik di perangkat ini';
    button.disabled=!!navigator.globalPrivacyControl;
    if(button.disabled)words.textContent='Statistik dimatikan oleh browser Anda';
  };
  if(button){
    button.hidden=false;
    button.onclick=()=>{
      try{if(off())delete localStorage[KEY];else localStorage[KEY]='off';}catch{/* Private mode. */}
      if(off())stop();else load();
      show();
    };
    show();
  }
  if(!off())load();
}

if(typeof window!=='undefined')start(window);
