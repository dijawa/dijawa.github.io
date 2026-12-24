import * as THREE from 'three';
import { areaName, areas, cities, inArea, launch } from '../landmark-list.js';
import { direction, raised, shuffled } from '../games.js';
import { icon } from '../icons.js';
import { shareText } from '../share.js';
import { site, seeded, encodeChallenge } from '../challenge.js';

// Tantangan Harian: one hidden place a day, the same one for everybody.
export const tries=5;
const first=Date.UTC(2026,11,23)/864e5;
// The day changes at midnight in Jakarta, wherever the player is.
export const today=(now=Date.now())=>Math.floor((now+7*36e5)/864e5)-first+1;
// Every place comes up once before any place returns.
export function placeOf(day,places){
  const list=[...places].sort((a,b)=>a.id<b.id?-1:1),n=list.length,round=Math.floor((day-1)/n);
  return shuffled(list,seeded(7919*(round+1)))[((day-1)%n+n)%n];
}
// The first days only knew the first places. A part of the island starts complete.
export const candidates=(day,places,area='jawa')=>inArea(places,area).filter(p=>(p.since??0)<=(area==='jawa'?day:Math.max(day,launch)));
// Distances count ten times as much on the map of the whole island.
export const wide=(day,area)=>area==='jabodetabek'||area==='jawa'&&day<launch?1:10;
export const near=(p,k=1)=>Math.max(150,p.reach)*k;
export const mark=(d,hit,k=1)=>hit?'🟩':d<1000*k?'🟨':d<5000*k?'🟧':'🟥';
const arrows=['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'];
export const arrow=(from,to)=>arrows[Math.round((Math.atan2(to.x-from.x,from.z-to.z)*4/Math.PI+8)%8)%8];
export function summary(day,guesses,won,area='jawa'){
  const k=wide(day,area);
  return 'Diorama Jawa · Tantangan'+(areas[area]?' '+areaName(area):'')+' #'+day+' '+(won?guesses.length:'X')+'/'+tries+'\n'+
    guesses.map(g=>mark(g.d,g.hit,k)+(g.hit?' Ketemu!':' '+(g.d<950?Math.max(50,Math.round(g.d/50)*50)+' m':(g.d/1000).toFixed(g.d<9500?1:0).replace('.',',')+' km')+' '+g.way)).join('\n')+'\n'+site+encodeChallenge({id:'harian',option:areas[area]?area:''});
}

export function createHarian({world,landmarks,store,move,vista,picture,overview,sound,aspect}){
  // Every part of the island keeps its own tries and its own row of days.
  const logs={},log=id=>logs[id]??=store('jabodetabek.harian.'+(id==='jawa'?'':id+'.')+'v1',{});
  let area='jawa',choosing=false,photoArea='';
  const span=()=>wide(today(),area);
  const pins=[];
  let panel=null,photo=null,photoDay=0,loading=false,large=false,aimed=null,aimPin=null;
  // A map pin with a number, the same size on screen from every height.
  function flag(x,z,text,color){
    const c=document.createElement('canvas'),k=c.getContext('2d');
    c.width=96;c.height=128;
    k.beginPath();k.arc(48,48,40,Math.PI*.8,Math.PI*.2);k.lineTo(48,122);k.closePath();
    k.fillStyle=color;k.fill();k.lineWidth=7;k.strokeStyle='#fff';k.lineJoin='round';k.stroke();
    k.fillStyle='#fff';k.font='700 46px Inter,sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(text,48,51);
    const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.Sprite(new THREE.SpriteMaterial({map,sizeAttenuation:false,depthTest:false,transparent:true,toneMapped:false,fog:false}));
    m.center.set(.5,.05);m.position.set(x,0,z);m.scale.set(.0105,.014,1);m.renderOrder=20;
    // The lens differs between views, so the size follows it.
    m.onBeforeRender=(r,scene,camera)=>{const s=Math.tan(camera.fov*Math.PI/360)*.13;m.scale.set(s*.75,s,1);};
    world.add(m);
    return m;
  }
  const drop=m=>{world.remove(m);m.material.map.dispose();m.material.dispose();};
  const pin=g=>{pins.push(flag(g.x,g.z,String(pins.length+1),g.hit?'#3f8f3a':g.d<1000*span()?'#c79a00':g.d<5000*span()?'#d9711a':'#c23a1c'));};
  function unaim(){if(aimPin)drop(aimPin);aimPin=aimed=null;}
  function clear(){
    unaim();pins.splice(0).forEach(drop);
  }
  const state=()=>{
    const v=log(area).value,day=today();
    return v.day===day?v:{day,guesses:[],done:false,won:false,streak:v.won&&v.day===day-1?v.streak:0};
  };
  const answer=()=>placeOf(today(),candidates(today(),landmarks(),area));
  // One short row for every try, beside the picture.
  function list(guesses){
    const box=document.createElement('ol');
    box.className='tries';
    for(let i=0;i<tries;i++){
      const g=guesses[i],row=document.createElement('li');
      row.className=g?(g.hit?'hit':g.d<1000*span()?'warm':g.d<5000*span()?'mild':'cold'):'';
      row.append(Object.assign(document.createElement('b'),{textContent:i+1}),g?(g.hit?'Ketemu!':g.text.replace(' ke arah','')):'');
      box.append(row);
    }
    return box;
  }
  function draw(){
    if(!panel)return;
    const {paint,button,close}=panel,s=state(),p=answer(),title='Tantangan Harian #'+s.day+(areas[area]?' · '+areaName(area):'');
    const body=[];
    if(choosing)return paint('Tantangan Harian #'+s.day,'Tiap wilayah punya satu tempat misteri setiap hari.',[button('Kembali',()=>{choosing=false;draw();})],['jawa',...Object.keys(areas)].map(id=>{
      const b=button(areaName(id),()=>{choosing=false;area=id;open(panel);},(id==='jawa'?'wide':'')+(id===area?' on':'')),v=log(id).value,mine=v.day===s.day;
      icon(b,id==='jawa'?'map':'pin');
      b.append(Object.assign(document.createElement('small'),{textContent:mine&&v.done?(v.won?'Ketemu':'Belum ketemu'):mine&&v.guesses.length?'Sisa '+(tries-v.guesses.length)+' tebakan':'Belum dimainkan'}));
      return b;
    }));
    const part=button('Ganti wilayah',()=>{unaim();choosing=true;draw();});
    if(photo){photo.className='mystery'+(large?' large':'');photo.title=large?'Perkecil':'Perbesar';photo.onclick=()=>{large=!large;draw();};photo.setAttribute('role','img');photo.setAttribute('aria-label','Foto tempat misteri');body.push(photo);}
    if(!loading)body.push(list(s.guesses));
    if(loading)return paint(title,'Menyiapkan foto tempat misteri…',[button('Tutup',close)],body);
    if(s.done){
      const left=1440-Math.floor((Date.now()+7*36e5)/6e4)%1440;
      const text=(s.won?'Ketemu di tebakan ke-'+s.guesses.length+'! ':'Belum ketemu. ')+'Ini '+p.name+', '+cities[p.city]+'.';
      body.push(Object.assign(document.createElement('p'),{className:'aim',textContent:(s.streak>1?'Beruntun '+s.streak+' hari · ':'')+'Tempat baru dalam '+(left>=60?Math.floor(left/60)+' jam ':'')+left%60+' menit'}));
      return paint(title,text,[button('Bagikan hasil',()=>shareText(summary(s.day,s.guesses,s.won,area)),'main'),
        button('Lihat tempatnya',()=>move(vista(...raised(p.view,aspect())))),part,button('Selesai',close)],body);
    }
    const left=tries-s.guesses.length,last=s.guesses.at(-1);
    // A tap only aims. The button spends the try, so a slip costs nothing.
    if(aimed)return paint(title,'Tebak di pin ini? Ketuk tempat lain untuk memindahkannya.',[button('Tebak di sini',guess,'main'),button('Batal',()=>{unaim();draw();})],body);
    paint(title,last?'Tempatnya '+last.text+' dari pin '+s.guesses.length+'. Sisa '+left+' tebakan.':
      'Di mana foto ini? Geser petanya, lalu ketuk tempatnya.',[button('Lihat seluruh peta',()=>move(whole())),part],body);
  }
  const whole=()=>span()===1?overview():overview(area);
  async function open(tools,option){
    if(option!==undefined)area=areas[option]?option:'jawa';
    choosing=false;
    const mine=panel=tools,s=state();
    clear();s.guesses.forEach(pin);
    if(!photo||photoDay!==s.day||photoArea!==area){
      photo=null;loading=true;draw();
      const shot=await picture(raised(answer().view,1.35));
      loading=false;
      if(shot){photo=shot;photoDay=s.day;photoArea=area;}
      if(panel!==mine||area!==photoArea)return;
    }
    if(!s.done)move(whole());
    draw();
  }
  function tap(p){
    if(!panel||loading||choosing||state().done)return true;
    unaim();
    aimed={x:p.x,z:p.z};aimPin=flag(p.x,p.z,'?','#132e2d');
    draw();
    return true;
  }
  function guess(){
    const s=state(),goal=answer(),p=aimed;
    if(s.done||!p)return;
    unaim();
    const d=Math.hypot(p.x-goal.x,p.z-goal.z),hit=d<=near(goal,span());
    const g={x:Math.round(p.x),z:Math.round(p.z),d:Math.round(d),hit,text:direction(p,goal).text,way:arrow(p,goal)};
    const guesses=[...s.guesses,g],done=hit||guesses.length===tries;
    log(area).set({day:s.day,guesses,done,won:hit,streak:hit?s.streak+1:done?0:s.streak});
    pin(g);
    sound(hit?'win':done?'lose':'bell');
    if(done)move(vista(...raised(goal.view,aspect())));
    draw();
  }
  return {title:'Tantangan Harian',open,tap,close(){panel=null;clear();}};
}
