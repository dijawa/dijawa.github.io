import { view } from './view-size.js';
import { toast } from './share.js';

const $=id=>document.getElementById(id);

// Largest crop of the given shape, raised clear of the controls when there is
// room. Zero keeps the whole screen.
export function cropFrame(width,height,ratio,controls=0){
  if(!ratio)return {x:0,y:0,w:width,h:height};
  const w=Math.min(width,height*ratio),h=w/ratio;
  return {x:(width-w)/2,y:Math.max(0,Math.min((height-h)/2,height-controls-h)),w,h};
}

export const shotRatio=(frame,current,limit)=>Math.max(current,Math.min(limit,2160/Math.max(frame.w,frame.h)));

// Map data requires attribution wherever the picture ends up.
export function credit(ctx,w,h){
  const size=Math.max(11,Math.round(Math.min(w,h)*.016));
  ctx.font='600 '+size+'px system-ui, sans-serif';
  ctx.textAlign='right';
  ctx.shadowColor='#000b';
  ctx.shadowBlur=size*.5;
  ctx.fillStyle='#fffd';
  ctx.fillText('© OpenStreetMap contributors · Overture Maps · OpenFreeMap',w-size,h-size,w-2*size);
}

export function createPhoto({render,resize,onChange}){
  const bar=$('photoBar'),guide=$('photoFrame'),ring=$('photoFocus');
  const api={active:false,point:null,blur:1};
  let ratio=0,busy=false;
  function frame(){
    const f=cropFrame(view.w,view.h,ratio,api.active?view.h-bar.getBoundingClientRect().top*view.zoom+10:0);
    guide.hidden=!ratio||!api.active;
    Object.assign(guide.style,{left:f.x+'px',top:f.y+'px',width:f.w+'px',height:f.h+'px'});
    return f;
  }
  function toggle(on){
    if(api.active===on)return;
    api.active=on;
    api.point=null;
    bar.hidden=!on;
    ring.hidden=true;
    if(on)document.body.dataset.photo='';
    else delete document.body.dataset.photo;
    frame();
    onChange();
  }
  async function shoot(){
    const f=frame();
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    // Draw and copy in one task: the WebGL canvas is cleared afterwards.
    render(current=>shotRatio(f,current,3),source=>{
      const k=source.width/view.w;
      canvas.width=Math.round(f.w*k);
      canvas.height=Math.round(f.h*k);
      ctx.drawImage(source,f.x*k,f.y*k,f.w*k,f.h*k,0,0,canvas.width,canvas.height);
    });
    resize();
    credit(ctx,canvas.width,canvas.height);
    const blob=await new Promise(done=>canvas.toBlob(done,'image/jpeg',.93));
    if(!blob)throw Error('Foto kosong');
    return new File([blob],'jabodetabek-'+new Date().toISOString().slice(0,19).replace(/\D/g,'')+'.jpg',{type:'image/jpeg'});
  }
  function download(file){
    const a=document.createElement('a'),url=URL.createObjectURL(file);
    a.href=url;a.download=file.name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),20000);
    toast('Foto disimpan');
  }
  async function take(send){
    if(busy)return;
    busy=true;
    try{
      const file=await shoot();
      if(!send)return download(file);
      try{await navigator.share({files:[file]});}
      catch(e){if(e.name!=='AbortError')download(file);}
    }catch(e){
      console.warn(e);
      toast('Foto gagal dibuat. Coba lagi.');
    }finally{busy=false;}
  }
  $('photo').onclick=()=>toggle(true);
  $('photoDone').onclick=()=>toggle(false);
  $('photoSave').onclick=()=>take(false);
  $('photoShare').onclick=()=>take(true);
  try{$('photoShare').hidden=!navigator.canShare?.({files:[new File([''],'a.jpg',{type:'image/jpeg'})]});}
  catch{$('photoShare').hidden=true;}
  $('photoBlur').oninput=e=>{api.blur=e.target.value/100;};
  $('photoRatio').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    ratio=+button.dataset.ratio;
    for(const b of $('photoRatio').children){
      b.classList.toggle('on',b===button);
      b.setAttribute('aria-pressed',b===button);
    }
    frame();
  };
  addEventListener('resize',frame);
  addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});
  return Object.assign(api,{toggle,focus(point,x,y){
    api.point=point;
    ring.hidden=true;
    void ring.offsetWidth; // Restart the animation.
    ring.style.left=x+'px';ring.style.top=y+'px';
    ring.hidden=false;
  }});
}
