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

// Reuse the label positions computed by places.js without reading layout
// during a WebGL frame. Only the text goes into the film, never the buttons.
function labels(ctx,options){
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.font='600 12px system-ui';
  for(const el of $('labels-layer').children){
    const vehicle=el.classList.contains('vehicle-label');
    if(el.hidden||!(vehicle?options.vehicles:options.places))continue;
    const pos=el.style.transform.match(/translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/);
    if(!pos)continue;
    const x=+pos[1]+(vehicle?parseFloat(el.style.getPropertyValue('--pin')):0);
    const y=+pos[2]+(vehicle?24:-14);
    const text=vehicle?[...el.firstElementChild.children].map(n=>n.textContent).join('  '):el.textContent;
    const w=Math.min(250,ctx.measureText(text).width+24);
    ctx.fillStyle='#102322ee';ctx.beginPath();ctx.roundRect(x-w/2,y-12,w,24,8);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillText(text,x,y,w-14);
  }
}

export function setupRecording(canvas,sound,closeMenu){
  const dialog=$('recordDialog'),bar=$('recordBar');
  const options={quality:'1080',shape:'auto',panels:false,places:false,vehicles:false,audio:true,count:true};
  const screen=!!navigator.mediaDevices?.getDisplayMedia;
  let session=null,result=null;
  function paint(title,note,rows,actions){
    const heading=node('strong',title),buttons=node('div');
    heading.id='recordTitle';buttons.className='recordActions';buttons.append(...actions);
    dialog.replaceChildren(heading,node('p',note),...rows,buttons);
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
    paint('Video siap',info,media,buttons);
  }
  dialog.oncancel=e=>{if(result){e.preventDefault();confirmDiscard(false);}};
  $('playRecord').onclick=()=>{closeMenu();if(!session)settings();};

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
