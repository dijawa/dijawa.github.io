import { store } from './games.js';
import { icon, label } from './icons.js';
import { ask } from './dialog.js';
import { toast } from './share.js';
import { view as size } from './view-size.js';
import { cropFrame } from './photo.js';
import { maxStops, tempos, timeline, validStops } from './tour-path.js';
import { canRecord, canRender } from './video-support.js';

const $=id=>document.getElementById(id);
const shapes={Layar:0,'16:9':16/9,'1:1':1,'9:16':9/16};
const names={lambat:'Lambat',sedang:'Sedang',cepat:'Cepat'};
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

function element(tag,className,...children){
  const el=document.createElement(tag);
  el.className=className;
  el.append(...children);
  return el;
}
// Buttons of which one is always on.
export function choice(title,options,current,pick){
  const group=element('div','choice',...Object.entries(options).map(([value,name])=>{
    const b=element('button',value===current?'on':'');
    label(b,name);
    b.setAttribute('aria-pressed',value===current);
    b.onclick=()=>pick(value);
    return b;
  }));
  group.setAttribute('role','group');
  group.setAttribute('aria-label',title);
  const row=element('div','setting',element('span','',title),group);
  return row;
}
// Centre of the map, small enough to keep twenty of them in the browser.
function thumbnail(source){
  const canvas=element('canvas','');
  Object.assign(canvas,{width:192,height:120});
  const f=cropFrame(source.width,source.height,1.6);
  canvas.getContext('2d').drawImage(source,f.x,f.y,f.w,f.h,0,0,192,120);
  return canvas.toDataURL('image/jpeg',.72);
}

// A tour of the user's own camera positions, played or made into a video. It
// lives in the game panel. The caller moves the camera and hides the page.
export function createTour({canvas,phone,current,area,go,place,film,sound,resolution,snapshot}){
  const saved=store('jabodetabek.tour.v1',{}),old=saved.value??{};
  let stops=validStops(old.stops),tempo=tempos[old.tempo]?old.tempo:'sedang';
  let shape=shapes[old.shape]===undefined?'Layar':old.shape;
  let way=old.way==='live'||!canRender()?'live':'render',fps=old.fps==='60'?'60':'30';
  let panel=null,page='',selected=-1,scroll=0,recorder=null,result=null,busy=false,resting=-1;
  const frame=$('tourFrame');
  function guide(){
    const ratio=shapes[shape];
    frame.hidden=!panel||!ratio||!!result;
    const f=cropFrame(size.w,size.h,ratio);
    Object.assign(frame.style,{left:f.x+'px',top:f.y+'px',width:f.w+'px',height:f.h+'px'});
  }
  addEventListener('resize',guide);
  const save=()=>saved.set({stops,tempo,shape,way,fps});
  const now=()=>({name:area().slice(0,60),...current(),thumb:snapshot(thumbnail)});
  const length=()=>clock(timeline(stops,tempos[tempo],matchMedia('(prefers-reduced-motion: reduce)').matches).seconds);
  function drop(){
    if(result)URL.revokeObjectURL(result.url);
    result=null;
  }
  function button(name,label,action,className=''){
    const b=panel.button(label,action,className);
    icon(b,name);
    return b;
  }

  function mark(){
    if(stops.length>=maxStops)return toast('Paling banyak '+maxStops+' titik');
    stops.push(now());
    selected=-1;scroll=1e6;
    save();draw();
  }
  function strip(){
    const cards=stops.map((s,i)=>{
      const image=s.thumb?Object.assign(new Image(),{src:s.thumb,alt:''}):element('i','');
      const b=element('button','stop'+(i===selected?' on':''),image,element('b','',String(i+1)),element('span','',s.name));
      b.title=s.name;
      b.setAttribute('aria-label','Titik '+(i+1)+', '+s.name);
      b.setAttribute('aria-pressed',i===selected);
      b.onclick=()=>{
        selected=selected===i?-1:i;
        if(selected===i)go(s);
        draw();
      };
      return b;
    });
    const add=button('plus','Tandai',mark,'stop add');
    add.title='Tandai tampilan sekarang';
    if(!cards.length)return element('div','strip',add);
    const list=element('div','stops',...cards);
    list.onscroll=()=>{scroll=list.scrollLeft;};
    return element('div','strip',list,add);
  }

  function draw(){
    guide();
    if(!panel)return;
    if(result)return drawResult();
    if(page==='video'&&stops.length>1)return drawVideo();
    page='';
    const enough=stops.length>1,rows=[strip()];
    if(stops[selected]){
      const swap=d=>{
        const j=selected+d;
        [stops[selected],stops[j]]=[stops[j],stops[selected]];
        selected=j;save();draw();
      };
      const back=button('prev','Majukan',()=>swap(-1)),on=button('next','Mundurkan',()=>swap(1));
      back.disabled=!selected;on.disabled=selected===stops.length-1;
      rows.push(element('div','tools',
        button('redo','Perbarui',()=>{stops[selected]=now();toast('Titik '+(selected+1)+' diperbarui');save();draw();}),back,on,
        button('trash','Hapus',()=>{stops.splice(selected,1);selected=-1;save();draw();},'warn')));
    }else if(enough){
      const row=choice('Tempo',names,tempo,v=>{tempo=v;save();draw();});
      const clear=button('trash','',async()=>{
        if(await ask({title:'Hapus semua titik?',text:stops.length+' titik di tur ini akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus semua',danger:true})){
          stops=[];save();draw();
        }
      },'clear');
      clear.title='Hapus semua titik';clear.setAttribute('aria-label',clear.title);
      row.append(clear);
      rows.push(row);
    }
    panel.paint('Tur sendiri',stops[selected]?'Titik '+(selected+1)+' · geser peta, lalu tekan Perbarui':
      enough?stops.length+' titik · '+length():
      stops.length?'Arahkan peta ke tempat berikutnya, lalu tekan Tandai':'Arahkan peta ke tempat pertama, lalu tekan Tandai',
    enough?[button('play','Putar',()=>play()),button('film','Buat video',()=>{selected=-1;page='video';draw();},'main')]:[],rows);
    const list=document.querySelector('.stops'),card=list?.children[selected];
    if(!list)return;
    list.scrollLeft=scroll;
    // Keep the chosen stop in sight after it moves.
    if(card)list.scrollLeft=Math.max(card.offsetLeft+card.offsetWidth+8-list.offsetLeft-list.clientWidth,Math.min(list.scrollLeft,card.offsetLeft-list.offsetLeft-16));
  }

  function drawVideo(){
    const set=change=>v=>{change(v);save();draw();};
    const card=(value,title,note,able)=>{
      const b=element('button','way'+(way===value?' on':''),element('b','',title),element('small','',able?note:'Belum didukung browser ini'));
      icon(b,value==='render'?'spark':'film');
      b.disabled=!able;
      b.setAttribute('aria-pressed',way===value);
      b.onclick=()=>set(v=>{way=v;})(value);
      return b;
    };
    const rows=[element('div','ways',
      card('render','Render halus','Tiap gambar dibuat satu per satu. Mulus, Full HD, tanpa suara.',canRender()),
      card('live','Rekam langsung','Selesai seketika, dengan suara kota. Kelancaran mengikuti layar.',canRecord())),
    choice('Bentuk',Object.fromEntries(Object.keys(shapes).map(k=>[k,k])),shape,set(v=>{shape=v;}))];
    if(way==='render')rows.push(choice('Gerakan',{30:'30 fps',60:'60 fps'},fps,set(v=>{fps=v;})));
    panel.paint('Buat video',stops.length+' titik · '+length(),[
      button('prev','Kembali',()=>{page='';draw();}),
      button('film',way==='render'?'Mulai render':'Mulai rekam',()=>way==='render'?render():record(),'main')],rows);
  }

  function drawResult(){
    const back=button('prev','Kembali',async()=>{
      if(await ask({title:'Tutup video ini?',text:'Kalau belum disimpan, video ini akan hilang.',yes:'Tutup video',no:'Belum'})){drop();draw();}
    });
    panel.paint('Video siap',...videoPreview(result,button,back));
  }

  // Fly along the stops. begin() makes the recorder when the first place is
  // ready, and title() names the progress.
  // A themed tour brings its own stops, a longer rest and a reason to hold still.
  function run({rows=stops,rest,hold,control,wait,stop,begin,title,done}){
    const own=rows===stops;
    const line=timeline(rows,own?tempos[tempo]:1,matchMedia('(prefers-reduced-motion: reduce)').matches,rest);
    let time=-wait,failed=false,awake=null;
    busy=true;
    // A phone that turns its screen off would stop the video.
    if(begin||!own)navigator.wakeLock?.request('screen').then(lock=>{if(busy)awake=lock;else lock.release();}).catch(()=>{});
    if(control)control.skip=()=>{time=line.leave[line.at(Math.max(0,time)).index];};
    place(rows[0]);
    film({
      stop,
      step(dt){
        const still=line.at(Math.max(0,time)).rest;
        if(!hold?.(still))time+=dt;
        if(failed||recorder?.failed||time>=line.seconds)return '';
        const {index,view,rest}=line.at(Math.max(0,time));
        place(view);
        resting=own&&rest&&time>0?index:-1;
        if(begin&&time>=0&&!recorder){
          try{recorder=begin();}
          catch(e){console.warn(e);failed=true;return '';}
        }
        return title(Math.max(0,time)/line.seconds,index+1+'/'+rows.length+' '+rows[index].name,index,rest);
      },
      async end(){
        const r=recorder;
        recorder=null;resting=-1;api.clip=null;
        try{
          if(failed)throw Error('Perekam tidak bisa dimulai');
          if(!r)return;
          const blob=await r.stop();
          const file=new File([blob],'tur-dijawa-'+new Date().toISOString().slice(0,19).replace(/\D/g,'')+
            (blob.type==='video/mp4'?'.mp4':'.webm'),{type:blob.type});
          drop();
          result={file,url:URL.createObjectURL(blob),seconds:r.seconds,width:r.width,height:r.height};
        }catch(e){
          console.warn(e);
          toast('Video gagal dibuat. Coba lagi.');
        }finally{busy=false;awake?.release().catch(()=>{});done?.();if(own){save();draw();}}
      }
    });
  }
  function play(){
    if(!busy)run({wait:.7,stop:'Berhenti',title:(part,label)=>'Tur · '+label});
  }
  async function record(){
    if(busy)return;
    busy=true;
    let createRecorder;
    try{({createRecorder}=await import('./recorder.js'));}
    catch{return toast('Perekam belum tersedia. Periksa koneksi dan coba lagi.');}
    finally{busy=false;}
    // Give the first place time to load before the video begins.
    run({wait:2.6,stop:'Selesai',begin:()=>createRecorder(canvas,shapes[shape],sound()),
      title:(part,label)=>recorder?'● Merekam '+clock(recorder.seconds)+' · '+label:'Menyiapkan rekaman…'});
  }
  async function render(){
    if(busy)return;
    busy=true;
    let maker=null;
    toast('Menyiapkan render…');
    try{const {createRenderer}=await import('./recorder.js');maker=await createRenderer(canvas,shapes[shape],+fps,phone);}catch(e){console.warn(e);}
    busy=false;
    if(!maker)return toast('Browser ini belum bisa merender. Pilih Rekam langsung.');
    if(!maker.sharp)toast('Pengode video di browser ini kurang tajam. Chrome atau Edge memberi hasil lebih baik.');
    resolution(maker.scale);
    api.clip=maker;
    let started=0;
    run({wait:.5,stop:'Selesai',begin:()=>{started=performance.now();return maker;},done(){resolution(0);},
      title(part){
        const left=(performance.now()-started)/1000*(1/part-1);
        return 'Merender '+Math.floor(part*100)+'%'+(part>.04?' · sisa '+(left<60?Math.ceil(left/5)*5+' detik':Math.ceil(left/60)+' menit'):'');
      }});
  }
  function follow(rows,{rest,control,wait,title,done}){
    if(!busy)run({rows,rest,control,hold:still=>wait(still),wait:.7,stop:'Keluar',done,title:(part,label,index,resting)=>title(index,resting)});
  }
  const api={
    follow,
    // Set while frames are made one by one. The main loop then follows its pace.
    clip:null,
    open(tools){panel=tools;selected=-1;page='';draw();},
    close(){panel=null;drop();guide();},
    // A finished video is only in memory until the user saves it.
    get unsaved(){return !!result;},
    capture(){
      recorder?.frame();
      if(stops[resting]&&!stops[resting].thumb)stops[resting].thumb=thumbnail(canvas);
    }
  };
  return api;
}

export function videoPreview(result,button,back){
  const {file,url,seconds,width,height}=result;
  const video=document.createElement('video');
  Object.assign(video,{src:url,controls:true,loop:true,muted:true,autoplay:true,playsInline:true});
  video.setAttribute('aria-label','Pratinjau video');
  const attribution='© OpenStreetMap contributors · openstreetmap.org/copyright · Overture Maps · OpenFreeMap';
  const credit=document.createElement('small');
  credit.textContent=attribution;
  const actions=[back];
  let share=false;
  try{share=!!navigator.canShare?.({files:[file]});}catch{}
  if(share)actions.push(button('share','Bagikan',()=>navigator.share({files:[file],text:attribution}).catch(e=>{
    if(e.name!=='AbortError')toast('Video belum bisa dibagikan. Simpan dulu.');
  })));
  actions.push(button('install','Simpan video',()=>{
    const a=document.createElement('a');
    a.href=url;a.download=file.name;
    a.click();
    toast('Video disimpan');
  },'main'));
  const name=file.name.split('.').pop().toUpperCase();
  return [clock(seconds)+' · '+width+' × '+height+' · '+(file.size/1e6).toFixed(1).replace('.',',')+' MB · '+name,actions,[video,credit]];
}
