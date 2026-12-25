import { choice, videoPreview } from './tour.js';
import { icon } from './icons.js';
import { canRecord, videoType } from './video-support.js';
import { view } from './view-size.js';
import { toast } from './share.js';

const $=id=>document.getElementById(id);
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function action(name,title,onclick,style=''){
  const b=node('button',title);
  b.className=style;
  if(name)icon(b,name);
  b.onclick=onclick;
  return b;
}

export function frameSize(ratio,quality){
  const short=Number(quality),long=short*16/9;
  const height=ratio>=1?Math.min(short,long/ratio):Math.min(long,short/ratio);
  return [height*ratio,height].map(n=>Math.max(2,Math.round(n/2)*2));
}

// Mirror .tag and .vehicle-label using the inline positions from places.js.
// Do not force a DOM layout while the recorder is sampling frames.
export function labels(ctx,options){
  const scale=({small:.92,large:1.2})[document.documentElement.dataset.textSize]??1;
  const font=11*scale+'px system-ui',lime='#d6ef57',white='#f8f9f4';
  const width=text=>ctx.measureText(text).width;
  function fit(text,max){
    if(max<=0)return '';
    if(width(text)<=max)return text;
    let lo=0,hi=text.length;
    while(lo<hi){
      const mid=Math.ceil((lo+hi)/2);
      if(width(text.slice(0,mid)+'…')<=max)lo=mid;
      else hi=mid-1;
    }
    return lo?text.slice(0,lo)+'…':'';
  }
  function box(x,y,w,h,r,color){
    ctx.fillStyle=color;
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  }
  function dot(x,y,r,color){
    ctx.fillStyle=color;
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  ctx.textAlign='left';
  ctx.textBaseline='middle';
  for(const el of $('labels-layer').children){
    const vehicle=el.classList.contains('vehicle-label');
    if(el.hidden||!(vehicle?options.vehicles:options.places))continue;
    const pos=el.style.transform.match(/translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/);
    if(!pos)continue;
    ctx.save();
    ctx.translate(+pos[1],+pos[2]);
    ctx.font='600 '+font;
    ctx.shadowColor='#0005';
    ctx.shadowBlur=vehicle?8:4;
    ctx.shadowOffsetY=vehicle?2:1;
    if(!vehicle){
      const text=el.textContent,w=Math.min(202,width(text)+30);
      box(-w/2,-23,w,23,12,'#102322de');
      ctx.shadowColor='transparent';
      dot(12-w/2,-11.5,3,el.style.getPropertyValue('--dot'));
      ctx.fillStyle=white;
      ctx.fillText(fit(text,w-30),21-w/2,-11.5);
    }else{
      const [top,info,button]=el.children;
      const route=el.style.getPropertyValue('--route'),pin=parseFloat(el.style.getPropertyValue('--pin'))+1;
      const w=parseFloat(el.style.width),caption=button.lastChild.textContent;
      const bw=Math.max(48,width(caption)+8),bx=w-5-bw,right=bx-8;
      box(.5,.5,w-1,47,10,'#102322f2');
      ctx.shadowColor='transparent';
      ctx.strokeStyle=el.following?lime:'#ffffff38';ctx.stroke();
      box(pin-1,47,2,18,0,route);
      dot(pin,66,3,route);ctx.strokeStyle='white';ctx.stroke();
      box(10,7,4,17,0,route);
      ctx.font='900 '+font;
      const name=top.firstChild.textContent,from=25+width(name);
      ctx.fillStyle=white;
      ctx.fillText(name,19,15.5);
      const speed=info.lastChild.textContent,end=right-width(speed);
      ctx.fillStyle='white';ctx.fillText(speed,end,32.5);
      ctx.font='600 '+font;
      ctx.fillStyle=white;
      ctx.fillText(fit(top.lastChild.textContent,right-from),from,15.5);
      ctx.font='500 '+font;
      const time=info.firstChild.textContent,start=16+width(time);
      ctx.fillStyle=lime;ctx.fillText(time,10,32.5);
      ctx.fillStyle='#c4d9d5';
      ctx.fillText(fit(info.children[1].textContent,end-start-6),start,32.5);
      box(bx,4,bw,40,7,el.following?lime:'#d6ef571c');
      ctx.translate(bx+bw/2,16);
      ctx.strokeStyle=ctx.fillStyle=el.following?'#0d2523':lime;
      ctx.font='600 '+font;ctx.textAlign='center';
      ctx.fillText(caption,0,16);
      ctx.lineWidth=1.2;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(0,0,4.67,0,Math.PI*2);
      for(let i=0;i<4;i++){
        ctx.moveTo(0,3.33);ctx.lineTo(0,6.67);ctx.rotate(Math.PI/2);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function setupRecording(canvas,sound,closeMenu){
  const dialog=$('recordDialog'),bar=$('recordBar');
  const options={quality:'1080',shape:'auto',panels:false,places:false,vehicles:false,audio:true,count:true};
  const screen=!!navigator.mediaDevices?.getDisplayMedia;
  let session=null,result=null;
  function paint(title,note,rows,actions,onClose){
    const header=node('div'),heading=node('strong',title),buttons=node('div');
    header.className='recordHeader';
    header.append(heading);
    if(onClose){
      const close=action('close','',onClose);
      close.setAttribute('aria-label','Tutup');
      header.append(close);
    }
    heading.id='recordTitle';buttons.className='recordActions';buttons.append(...actions);
    dialog.replaceChildren(header,node('p',note),...rows,buttons);
    if(!dialog.open)dialog.showModal();
  }
  function settings(){
    const pick=key=>value=>{options[key]=value;settings();};
    const toggle=(key,name,disabled=false)=>{
      const label=node('label'),input=node('input');
      Object.assign(input,{type:'checkbox',checked:options[key],disabled});
      label.append(node('span',name),input);
      input.onchange=()=>{options[key]=input.checked;if(key==='panels')settings();};
      return label;
    };
    const start=action('film','Mulai rekam',begin,'main');
    start.disabled=!canRecord();
    const note=!canRecord()?'Browser ini belum mendukung rekaman video.':options.panels?
      'Pilih tab DIJAWA saat diminta. Panel dan kontrol rekaman akan terlihat di video.':
      'Hanya peta 3D dan label pilihan yang direkam. Suara mengikuti setelan kota.';
    paint('Rekam video',note,[
      choice('Resolusi',{'720':'720p','1080':'1080p'},options.quality,pick('quality')),
      choice('Bentuk',{auto:'Otomatis',wide:'16:9',tall:'9:16'},options.shape,pick('shape')),
      toggle('panels',screen?'Sertakan panel':'Rekam panel tidak didukung',!screen),
      toggle('places','Label lokasi'),toggle('vehicles','Label kendaraan'),
      toggle('audio','Suara kota'),toggle('count','Hitung mundur 3 detik')
    ],[action('close','Batal',()=>dialog.close()),start]);
  }
  function discard(){
    dialog.querySelector('video')?.pause();
    URL.revokeObjectURL(result.url);result=null;
    dialog.replaceChildren();dialog.close();
  }
  function confirmDiscard(again){
    dialog.querySelector('video')?.pause();
    paint('Tutup video ini?','Kalau belum disimpan, video ini akan hilang.',[],[
      action('prev','Kembali',preview),action('trash','Hapus',()=>{discard();if(again)settings();},'main')]);
  }
  function preview(){
    const [info,buttons,media]=videoPreview(result,action,action('redo','Rekam ulang',()=>confirmDiscard(true)));
    buttons.unshift(action('trash','Hapus',()=>confirmDiscard(false)));
    paint('Video siap',info,media,buttons,closePreview);
  }
  function closePreview(){
    dialog.querySelector('video')?.pause();
    dialog.close();
  }
  dialog.oncancel=e=>{
    if(!result)return;
    e.preventDefault();
    if(dialog.querySelector('video'))closePreview();
    else preview();
  };
  $('playRecord').onclick=()=>{
    closeMenu();
    if(session)return;
    if(result)preview();
    else settings();
  };

  function release(s){
    clearInterval(s.timer);
    s.stream?.getTracks().forEach(t=>t.stop());
    if(s.video)s.video.srcObject=null;
    delete document.body.dataset.recordNoPlaces;
    delete document.body.dataset.recordNoVehicles;
    bar.hidden=true;bar.replaceChildren();
  }
  async function finish(s,error){
    if(session!==s||s.ending)return;
    s.ending=true;
    release(s);
    try{
      const blob=await s.rec?.stop();
      if(error)throw error;
      if(!blob)return;
      const {seconds,width,height}=s.rec;
      const file=new File([blob],'DIJAWA-'+Date.now()+(blob.type==='video/mp4'?'.mp4':'.webm'),{type:blob.type});
      result={file,url:URL.createObjectURL(file),seconds,width,height};
      preview();
    }catch(e){
      toast(e.name==='NotAllowedError'?'Izin rekam dibatalkan.':'Rekaman gagal. Coba 720p atau tanpa panel.');
    }finally{session=null;}
  }
  async function begin(){
    if(session)return;
    if(!canRecord())return;
    const s=session={};
    dialog.close();
    try{
      if(options.panels){
        s.stream=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'browser',frameRate:30},audio:false,preferCurrentTab:true});
        const track=s.stream.getVideoTracks()[0];
        const surface=track.getSettings().displaySurface;
        if(surface&&surface!=='browser'){
          release(s);session=null;settings();
          dialog.querySelector('p').textContent='Pilih tab DIJAWA, bukan seluruh layar.';
          return;
        }
        track.onended=()=>finish(s);
        s.video=Object.assign(node('video'),{srcObject:s.stream,muted:true,playsInline:true});
        await s.video.play();
        if(s.ending)return;
        document.body.toggleAttribute('data-record-no-places',!options.places);
        document.body.toggleAttribute('data-record-no-vehicles',!options.vehicles);
      }
      const {createRecorder}=await import('./recorder.js');
      if(s.ending)return;
      const status=node('strong'),stop=action(null,'Batal',()=>finish(s));
      bar.replaceChildren(status,stop);bar.hidden=false;
      for(let i=options.count?3:0;i>0;i--){
        status.textContent=String(i);
        await new Promise(resolve=>setTimeout(resolve,1000));
        if(s.ending)return;
      }
      const source=s.video||canvas;
      const ratio=options.shape==='auto'?(s.video?source.videoWidth/source.videoHeight:view.w/view.h):options.shape==='wide'?16/9:9/16;
      const overlay=!s.video&&(options.places||options.vehicles)?ctx=>labels(ctx,options):null;
      const audio=options.audio&&videoType(true)?sound():null;
      if(options.audio&&!audio)toast('Suara kota tidak aktif. Video direkam tanpa suara.');
      for(const quality of options.quality==='1080'?['1080','720']:['720']){
        try{
          s.rec=createRecorder(source,ratio,audio,{size:frameSize(ratio,quality),overlay});
          if(quality!==options.quality)toast('Video direkam dalam 720p.');
          break;
        }catch(e){
          if(quality==='720'){audio?.stop();audio?.track.stop();throw e;}
        }
      }
      const pause=action(null,'Jeda',()=>{
        s.paused=!s.paused;s.rec.pause(s.paused);
        pause.textContent=s.paused?'Lanjut':'Jeda';
      });
      stop.textContent='Stop';bar.replaceChildren(status,pause,stop);
      function tick(){
        const t=Math.floor(s.rec.seconds);
        const stamp='REC '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
        if(status.textContent!==stamp)status.textContent=stamp;
        if(s.rec.failed)finish(s,s.rec.failed);
      }
      tick();s.timer=setInterval(tick,300);
    }catch(e){finish(s,e);}
  }
  return ()=>{
    const s=session;
    if(!s?.rec||s.ending||s.paused||s.video&&s.video.readyState<2)return;
    try{s.rec.frame();}catch(e){finish(s,e);}
  };
}
