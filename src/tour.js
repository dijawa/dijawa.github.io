import { store } from './games.js';
import { ask } from './dialog.js';
import { toast } from './share.js';
import { view as size } from './view-size.js';
import { cropFrame } from './photo.js';
import { maxStops, tempos, timeline, validStops } from './tour-path.js';
import { canRecord, createRecorder } from './recorder.js';

const $=id=>document.getElementById(id);
const shapes={Layar:0,'16:9':16/9,'1:1':1,'9:16':9/16};
const names={lambat:'Lambat',sedang:'Sedang',cepat:'Cepat'};
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const next=(list,item)=>list[(list.indexOf(item)+1)%list.length];

// A tour of the user's own camera positions, played or recorded to a video.
// It lives in the game panel. The caller moves the camera and hides the page.
export function createTour({canvas,current,area,go,place,film,sound}){
  const saved=store('jabodetabek.tour.v1',{});
  let stops=validStops(saved.value?.stops),tempo=tempos[saved.value?.tempo]?saved.value.tempo:'sedang';
  let shape=shapes[saved.value?.shape]===undefined?'Layar':saved.value.shape;
  let panel=null,selected=-1,recorder=null,result=null,busy=false;
  const frame=$('tourFrame');
  function guide(){
    const ratio=shapes[shape];
    frame.hidden=!panel||!ratio||!!result;
    const f=cropFrame(size.w,size.h,ratio);
    Object.assign(frame.style,{left:f.x+'px',top:f.y+'px',width:f.w+'px',height:f.h+'px'});
  }
  addEventListener('resize',guide);
  const save=()=>saved.set({stops,tempo,shape});
  const now=()=>({name:area().slice(0,60),...current()});
  function drop(){
    if(result)URL.revokeObjectURL(result.url);
    result=null;
  }

  function draw(){
    guide();
    if(!panel)return;
    const {button,paint}=panel;
    if(result)return drawResult();
    const seconds=stops.length>1?timeline(stops,tempos[tempo]).seconds:0;
    const title='Tur sendiri · '+stops.length+' titik'+(seconds?' · '+clock(seconds):'');
    const chips=stops.map((s,i)=>{
      const b=button(i+1+'. '+s.name,()=>{selected=i;go(s);draw();},i===selected?'on':'');
      b.setAttribute('aria-pressed',i===selected);
      return b;
    });
    if(stops[selected]){
      const swap=d=>{
        const j=selected+d;
        [stops[selected],stops[j]]=[stops[j],stops[selected]];
        selected=j;save();draw();
      };
      const up=button('Majukan',()=>swap(-1)),down=button('Mundurkan',()=>swap(1));
      up.disabled=!selected;down.disabled=selected===stops.length-1;
      return paint(title,'Titik '+(selected+1)+' dipilih. Geser peta, lalu tekan Perbarui.',[
        button('Perbarui',()=>{stops[selected]=now();toast('Titik '+(selected+1)+' diperbarui');save();draw();}),up,down,
        button('Hapus',()=>{stops.splice(selected,1);selected=-1;save();draw();},'warn'),
        button('Selesai',()=>{selected=-1;draw();},'main')],chips);
    }
    const settings=!stops.length?[]:[
      button('Tempo: '+names[tempo],()=>{tempo=next(Object.keys(tempos),tempo);save();draw();},'set'),
      button('Bentuk video: '+shape,()=>{shape=next(Object.keys(shapes),shape);save();draw();},'set')];
    const mark=button('Tandai',()=>{
      if(stops.length>=maxStops)return toast('Paling banyak '+maxStops+' titik');
      stops.push(now());
      toast('Titik '+stops.length+' ditandai');
      save();draw();
      $('gameExtra').scrollTop=0;
    },stops.length<2?'main':'');
    const enough=stops.length>1;
    paint(title,!stops.length?'Arahkan peta ke tempat pertama, lalu tekan Tandai.':
      !enough?'Arahkan peta ke tempat berikutnya, lalu tekan Tandai.':'Ketuk titik untuk mengubahnya.',
    [mark,...(enough?[button('Putar',()=>start(false),'main'),button('Rekam video',()=>start(true))]:[]),
      ...(stops.length?[button('Hapus semua',async()=>{
        if(await ask({title:'Hapus semua titik?',text:stops.length+' titik di tur ini akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus semua',danger:true})){
          stops=[];save();draw();
        }
      },'warn')]:[])],[...chips,...settings]);
  }

  function drawResult(){
    const {button,paint}=panel,{file,url,seconds,width,height}=result;
    const video=document.createElement('video');
    Object.assign(video,{src:url,controls:true,loop:true,muted:true,autoplay:true,playsInline:true});
    video.setAttribute('aria-label','Pratinjau video tur');
    const actions=[button('Simpan video',()=>{
      const a=document.createElement('a');
      a.href=url;a.download=file.name;
      a.click();
      toast('Video disimpan');
    },'main')];
    let share=false;
    try{share=!!navigator.canShare?.({files:[file]});}catch{}
    if(share)actions.push(button('Bagikan',()=>navigator.share({files:[file]}).catch(e=>{
      if(e.name!=='AbortError')toast('Video belum bisa dibagikan. Simpan dulu.');
    })));
    actions.push(button('Kembali',async()=>{
      if(await ask({title:'Tutup video ini?',text:'Kalau belum disimpan, video ini akan hilang.',yes:'Tutup video',no:'Belum'})){drop();draw();}
    }));
    const name=file.name.split('.').pop().toUpperCase();
    paint('Video tur siap',clock(seconds)+' · '+width+' × '+height+' · '+(file.size/1e6).toFixed(1).replace('.',',')+' MB · '+name,actions,[video]);
  }

  function start(record){
    if(busy)return;
    if(record&&!canRecord())return toast('Browser ini belum bisa merekam video.');
    const line=timeline(stops,tempos[tempo]),wait=record?2.6:.7;
    let time=-wait,failed=false;
    busy=true;
    place(stops[0]);
    film({
      stop:record?'Selesai':'Berhenti',
      step(dt){
        time+=dt;
        if(failed||time>=line.seconds)return '';
        const {index,view}=line.at(Math.max(0,time));
        place(view);
        // Give the first place time to load before the video begins.
        if(record&&time>=0&&!recorder){
          try{recorder=createRecorder(canvas,shapes[shape],sound());}
          catch(e){console.warn(e);failed=true;return '';}
        }
        const label=index+1+'/'+stops.length+' '+stops[index].name;
        return !record?'Tur · '+label:time<0?'Menyiapkan rekaman…':'● Merekam '+clock(recorder?.seconds??0)+' · '+label;
      },
      async end(){
        const r=recorder;
        recorder=null;
        try{
          if(failed)throw Error('Perekam tidak bisa dimulai');
          if(!r)return;
          const blob=await r.stop();
          const file=new File([blob],'tur-jabodetabek-'+new Date().toISOString().slice(0,19).replace(/\D/g,'')+
            (blob.type==='video/mp4'?'.mp4':'.webm'),{type:blob.type});
          drop();
          result={file,url:URL.createObjectURL(blob),seconds:r.seconds,width:r.width,height:r.height};
        }catch(e){
          console.warn(e);
          toast('Video gagal dibuat. Coba lagi.');
        }finally{busy=false;draw();}
      }
    });
  }
  return {
    open(tools){panel=tools;selected=-1;draw();},
    close(){panel=null;drop();guide();},
    // A finished video is only in memory until the user saves it.
    get unsaved(){return !!result;},
    capture(){recorder?.frame();}
  };
}
