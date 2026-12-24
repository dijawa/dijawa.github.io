// The letters of the logo ripple while part of the map in view is on its way.
// Short waits don't show, and the wave runs out before the letters stand still.
export function logoLoading(logo,{delay=300,rest=400}={}){
  let since=null,calm=null,ending=false;
  const stop=()=>{ending=false;logo.removeAttribute('data-loading');};
  // Every letter is at rest when the wave of the first one starts again.
  logo.addEventListener('animationiteration',event=>{if(ending&&event.target===logo.firstElementChild)stop();});
  return (busy,now)=>{
    const on=logo.hasAttribute('data-loading');
    if(busy){
      calm=null;ending=false;since??=now;
      if(!on&&now-since>=delay)logo.setAttribute('data-loading','');
    }else{
      since=null;
      if(!on)return;
      calm??=now;
      if(now-calm>=rest)ending=true;
      // A hidden logo has no animation to wait for.
      if(now-calm>=rest+3000)stop();
    }
  };
}
