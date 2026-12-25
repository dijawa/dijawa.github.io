import { view as size } from './view-size.js';
import { areaName, areas, cities, first, inArea } from './landmark-list.js';
import { ask as confirmed } from './dialog.js';
import { shareText, toast } from './share.js';
import { drawn, icon, label as write } from './icons.js';
import { badges as medals, createCollection } from './koleksi.js';
import { encodeChallenge, seeded, site, versus } from './challenge.js';

const $=id=>document.getElementById(id);
const rounds=8;

export function store(key,fallback){
  let value=fallback;
  try{value=JSON.parse(localStorage.getItem(key))??fallback;}catch{}
  return {
    get value(){return value;},
    set(next){
      value=next;
      try{localStorage.setItem(key,JSON.stringify(next));}
      catch{toast('Browser ini tidak menyimpan progres.');}
    }
  };
}

const winds=['utara','timur laut','timur','tenggara','selatan','barat daya','barat','barat laut'];
export function direction(from,to){
  const x=to.x-from.x,z=to.z-from.z,d=Math.hypot(x,z);
  const wind=winds[Math.round((Math.atan2(x,-z)*4/Math.PI+8)%8)%8];
  return {d,text:(d<950?Math.max(50,Math.round(d/50)*50)+' m':(d/1000).toFixed(d<9500?1:0).replace('.',',')+' km')+' ke arah '+wind};
}

export function shuffled(rows,random=Math.random){
  const list=[...rows];
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}

// Wrong answers stay out of the picture: a neighbour could be on screen too.
export function question(answer,pool,random=Math.random){
  const far=shuffled(pool,random).filter(p=>p.id!==answer.id&&Math.hypot(p.x-answer.x,p.z-answer.z)>1500);
  const same=far.filter(p=>p.city===answer.city).slice(0,2);
  const rest=far.filter(p=>!same.includes(p));
  return shuffled([answer,...same,...rest.slice(0,3-same.length)],random);
}

// Aim in front of the place so that it sits above the panel.
export function raised([x,z,height,bearing,pitch,y=0],aspect){
  const b=bearing*Math.PI/180,shown=height*Math.max(1,1.35/aspect);
  const d=shown*(aspect<1?.15:.09)/Math.sin(pitch*Math.PI/180);
  return [x+Math.sin(b)*d,z+Math.cos(b)*d,height,bearing,pitch,y];
}

export function createGames({icons,places,peaks,move,vista,target,props,sound,onMode,tour,themed,arcade}){
  const found=store('jabodetabek.hunt.v1',[]),best=store('jabodetabek.quiz.v1',0);
  if(!Array.isArray(found.value))found.set([]);
  const bar=$('gameBar'),text=$('gameText'),extra=$('gameExtra'),buttons=$('gameButtons');
  let mode='',current=null,hints=0,album=false,queue=[],score=0,answered=false,seed=0,goal=null,roll=Math.random,city='',scope='jawa',known=places.length;

  const button=(label,action,name='')=>{
    const b=document.createElement('button');
    write(b,label);b.className=name;b.onclick=action;
    return b;
  };
  function paint(title,body,actions,middle=[]){
    $('gameTitle').textContent=title;
    text.textContent=body;
    extra.replaceChildren(...middle);extra.scrollTop=0;
    extra.hidden=!middle.length;
    buttons.replaceChildren(...actions);
    buttons.hidden=!actions.length;
  }
  // The themed tours load when they are first opened, also from a link.
  let themes=null;
  async function openThemes(id){
    set('tema');
    paint('Tur bertema','Menyiapkan tur…',[]);
    try{themes??=await themed();}
    catch{if(mode==='tema')paint('Tur bertema','Tur belum bisa dimuat. Periksa koneksi, lalu coba lagi.',[button('Coba lagi',()=>openThemes(id),'main')]);return;}
    if(mode==='tema')themes.open({paint,button},id);
  }
  const starts={ojol:'playOjol',masinis:'playMasinis',whoosh:'playWhoosh',busway:'playBusway',pilot:'playPilot',angkot:'playAngkot',heli:'playHeli',rute:'playRute',mudik:'playMudik',harian:'playHarian'};
  function set(next){
    if(mode==='tour'&&next!=='tour')tour.close();
    if(mode==='tema'&&next!=='tema')themes?.close();
    if(starts[mode]&&next!==mode)arcade.close();
    mode=next;
    document.body.toggleAttribute('data-arcade',!!starts[mode]);
    if(mode)document.body.dataset.game=mode;
    else delete document.body.dataset.game;
    const hadFocus=bar.contains(document.activeElement);
    bar.hidden=!mode;
    if(mode)$('gameClose').focus({preventScroll:true});
    else if(hadFocus)$('explore').focus({preventScroll:true});
    props.edit(mode==='build');
    onMode(mode);
  }
  const done=id=>found.value.includes(id);

  // ---------------------------------------------------------------- hunt
  function next(skip){
    const open=icons.filter(i=>!done(i.id)&&i!==skip);
    current=open[Math.floor(Math.random()*open.length)]??(skip&&!done(skip.id)?skip:null);
    hints=0;album=false;
    drawHunt();
  }
  function hint(){
    hints++;
    if(hints===2){
      // Land close by, never exactly on the answer.
      const turn=Math.random()*6.283;
      move(vista(current.x+Math.cos(turn)*260,current.z+Math.sin(turn)*260,1350,30,48));
    }
    drawHunt();
  }
  function drawHunt(){
    const total=found.value.filter(id=>icons.some(i=>i.id===id)).length;
    const title='Berburu ikon · '+total+' dari '+icons.length;
    if(album){
      const rows=Object.entries(cities).filter(([city])=>icons.some(i=>i.city===city)).map(([city,name])=>{
        const list=icons.filter(i=>i.city===city),n=list.filter(i=>done(i.id)).length;
        const row=document.createElement('div');
        row.className='stamp'+(n===list.length?' full':'');
        const mark=document.createElement('b'),label=document.createElement('span'),small=document.createElement('small');
        mark.textContent=n===list.length?'★':n+'/'+list.length;
        label.textContent=name;
        small.textContent=list.filter(i=>done(i.id)).map(i=>i.name).join(', ')||'Belum ada stempel';
        label.append(small);row.append(mark,label);
        return row;
      });
      return paint(title,'',[button('Kembali',()=>{album=false;drawHunt();}),
        ...(total?[button('Ulang dari awal',async()=>{
          if(await confirmed({title:'Mulai dari awal?',text:total+' stempel yang sudah kamu kumpulkan akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus stempel',danger:true})){found.set([]);next();}
        })]:[])],rows);
    }
    if(!current)return paint(title,'Semua ikon sudah ditemukan. Hebat!',[button('Lihat stempel',()=>{album=true;drawHunt();},'main')]);
    let body=current.clue;
    if(hints)body+=' Letaknya di '+cities[current.city]+', '+direction(target(),current).text+' dari tengah layar.';
    paint(title,body,[
      button(hints>1?'Perbarui arah':hints?'Antar mendekat':'Petunjuk',hint,'main'),
      button('Lewati',()=>next(current)),button('Stempel',()=>{album=true;drawHunt();})
    ]);
  }
  // Any icon counts, even when another clue is showing.
  function spot(p){
    if(starts[mode])return arcade.tap(p);
    if(mode!=='hunt')return false;
    const hit=icons.filter(i=>!done(i.id)&&Math.hypot(i.x-p.x,i.z-p.z)<i.reach)
      .sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];
    if(!hit)return false;
    found.set([...found.value,hit.id]);
    const left=icons.filter(i=>i.city===hit.city&&!done(i.id)).length;
    toast(left?'Ketemu! '+hit.name:'Ketemu! Stempel '+cities[hit.city]+' lengkap ★');
    sound('win');
    if(hit===current)next();
    else drawHunt();
    return true;
  }

  // ---------------------------------------------------------- collection
  const collection=createCollection({places:[...places,...peaks],old:places.slice(0,first),store,
    onNew(p,n,all,level){
      toast(level?cities[p.city]+' '+level+'! '+n+' dari '+all:'Koleksi baru: '+p.name+' · '+cities[p.city]+' '+n+' dari '+all);
      sound('bell');
      if(mode==='koleksi')drawCollection();
    },
    onBadge(b){toast('Lencana baru: '+b.name);sound('win');}
  });
  function drawCollection(){
    const make=(tag,name,...inside)=>{const el=document.createElement(tag);el.className=name;el.append(...inside);return el;};
    const small=text=>Object.assign(document.createElement('small'),{textContent:text});
    const title='Koleksi · '+collection.total+' dari '+collection.size;
    if(city){
      const {list,n}=collection.city(city);
      const rows=list.map(p=>{
        const on=!!collection.rows[p.id],b=button(p.name,()=>move(vista(...raised(p.view,size.w/size.h))),'visit'+(on?' seen':''));
        icon(b,on?'check':'pin');
        b.setAttribute('aria-label',p.name+(on?', sudah dikunjungi':', belum dikunjungi'));
        return b;
      });
      return paint(cities[city]+' · '+n+' dari '+list.length,'Ketuk nama untuk pergi ke sana.',
        [button('Kembali',()=>{city='';drawCollection();},'main')],rows);
    }
    const town=id=>{
      const {list,n,level}=collection.city(id),name=cities[id];
      const ring=make('b','ring',String(n));
      ring.style.setProperty('--part',n/list.length*360+'deg');
      if(level)ring.style.setProperty('--tone',level[2]);
      const b=make('button','town',ring,make('span','',name,small(level?level[0]+' · '+n+' dari '+list.length:n+' dari '+list.length)));
      b.onclick=()=>{city=id;drawCollection();};
      return b;
    };
    const rows=[...Object.values(areas),{name:'Alam',cities:['gunung']}].flatMap(a=>[make('span','part',a.name),...a.cities.filter(id=>collection.city(id).list.length).map(town)]);
    const won=medals.map(m=>{
      const [n,all]=m.count(collection.rows,places),full=collection.has(m.id),row=make('div','stamp medal'+(full?' full':''));
      const mark=make('b','');mark.innerHTML=drawn(full?'trophy':'star');
      row.append(mark,make('span','',m.name,small(full?m.text:m.text+' · '+Math.min(n,all)+'/'+all)));
      return row;
    });
    paint(title,'Dekati landmark atau gunung di peta, lalu diam sebentar untuk mengumpulkannya.',collection.total?[button('Ulang dari awal',async()=>{
      if(await confirmed({title:'Kosongkan koleksi?',text:collection.total+' tempat dan semua lencana akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus koleksi',danger:true})){collection.clear();drawCollection();}
    })]:[],[...rows,make('span','part','Lencana'),...won]);
  }

  // ---------------------------------------------------------------- quiz
  // The same number asks a friend the same eight questions. The link also says
  // which part of the island and how many places there were; older links do not.
  const pool=()=>inArea(places.slice(0,known),scope);
  function choose(){
    paint('Tebak tempat','Delapan foto, empat pilihan jawaban. Mau main di mana?',[],['jawa',...Object.keys(areas)].map(id=>{
      const b=button(areaName(id),()=>{goal=null;scope=id;known=places.length;quiz();},id==='jawa'?'wide':'');
      icon(b,id==='jawa'?'map':'pin');
      b.append(Object.assign(document.createElement('small'),{textContent:inArea(places,id).length+' tempat'}));
      return b;
    }));
  }
  function invited(){
    paint('Tantangan Tebak Tempat',goal?'Skor temanmu '+goal+' dari '+rounds+'. Jawab delapan soal yang sama dan kalahkan skornya.':'Jawab delapan soal yang sama dengan temanmu.',
      [button('Terima tantangan',()=>quiz(seed),'main'),button('Main bebas',choose)]);
  }
  function quiz(number=Math.floor(Math.random()*2**32)){
    seed=number;roll=seeded(seed);
    queue=shuffled(pool(),roll).slice(0,rounds);
    score=0;
    ask();
  }
  function ask(){
    current=queue.shift();
    answered=false;
    move(vista(...raised(current.view,size.w/size.h)));
    const n=rounds-queue.length;
    const options=question(current,pool(),roll).map(p=>{
      const b=button(p.name,()=>answer(p,b));
      icon(b,'pin');
      b.dataset.id=p.id;
      return b;
    });
    paint('Tebak tempat · '+n+' dari '+rounds,'Tempat apa ini? Putar atau perbesar untuk melihat lebih jelas.',[],options);
  }
  function answer(p,b){
    if(answered)return;
    answered=true;
    const right=p===current;
    if(right)score++;
    sound(right?'win':'lose');
    for(const o of extra.children){
      o.disabled=true;
      if(o.dataset.id===current.id){o.classList.add('right');icon(o,'check');}
    }
    if(!right){b.classList.add('wrong');icon(b,'close');}
    text.textContent=(right?'Benar! ':'Belum tepat. ')+'Ini '+current.name+', '+cities[current.city]+'. Nilai: '+score+'.';
    const go=button(queue.length?'Berikutnya':'Lihat hasil',queue.length?ask:finish,'main');
    buttons.replaceChildren(go);
    buttons.hidden=false;
    go.focus({preventScroll:true});
  }
  function finish(){
    const record=score>best.value;
    if(record)best.set(score);
    paint('Tebak tempat','Nilai kamu '+score+' dari '+rounds+(record?'. Rekor baru!':'. Rekor: '+best.value+'.')+(goal?' '+versus(score,goal,n=>n+' poin')+'.':''),[
      button('Main lagi',()=>{goal=null;known=places.length;quiz();},'main'),button('Ganti wilayah',choose),
      button(goal&&score>goal?'Balas tantangan':'Tantang teman',()=>shareText('Aku menebak '+score+' dari '+rounds+' tempat dengan benar di Tebak Tempat · Diorama Jawa.'+(score?' Bisa kalahkan?':'')+'\n'+site+encodeChallenge({id:'quiz',score,seed,option:scope+'-'+known}))),
      button('Selesai',()=>set(''))]);
  }

  // --------------------------------------------------------------- props
  function build(){
    const {selected}=props;
    if(selected){
      return paint('Taruh benda',selected.type==='sign'?'Papan "'+selected.text+'" dipilih.':props.types[selected.type]+' dipilih.',[
        button('Putar',()=>props.change({turn:Math.PI/4})),button('Kecil',()=>props.change({scale:1/1.25})),
        button('Besar',()=>props.change({scale:1.25})),button('Hapus',()=>props.remove(),'warn'),button('Selesai',()=>props.select(null),'main')]);
    }
    const kinds=Object.entries(props.types).map(([type,label])=>{
      const b=button(label,()=>{props.pick(type);build();});
      const on=props.type===type;
      b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
      return b;
    });
    if(props.type==='sign'){
      const input=document.createElement('input');
      input.maxLength=24;input.placeholder='Tulisan di papan';input.value=props.text;
      input.setAttribute('aria-label','Tulisan di papan');
      input.oninput=()=>{props.text=input.value;};
      kinds.push(input);
    }
    paint('Taruh benda · '+props.count+' dari '+props.limit,'Pilih benda, lalu ketuk tanah atau atap. Ketuk benda untuk mengubahnya.',
      props.count?[button('Hapus semua',async()=>{
        if(await confirmed({title:'Hapus semua benda?',text:props.count+' benda yang kamu taruh di peta akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus semua',danger:true}))props.clear();
      },'warn')]:[],kinds);
  }
  // Map and camera buttons move up with the panel on narrow screens.
  new ResizeObserver(()=>document.body.style.setProperty('--game',bar.offsetHeight+'px')).observe(bar);
  props.onChange=()=>{if(mode==='build')build();};

  async function leave(){
    if(mode==='tour'&&tour.unsaved&&!await confirmed({title:'Tutup video ini?',text:'Kalau belum disimpan, video ini akan hilang.',yes:'Tutup video',no:'Belum'}))return;
    set('');
  }
  $('gameClose').onclick=leave;
  $('playHunt').onclick=()=>{set('hunt');next();};
  $('playQuiz').onclick=()=>{set('quiz');choose();};
  $('playKoleksi').onclick=()=>{set('koleksi');city='';drawCollection();};
  $('playTour').onclick=()=>{set('tour');tour.open({paint,button});};
  $('playTema').onclick=()=>openThemes();
  $('playBuild').onclick=()=>{set('build');build();};
  for(const [id,name] of Object.entries(starts))$(name).onclick=()=>{set(id);arcade.open(id,{paint,button,close:()=>set('')});};
  // Records on the cards, read again whenever the menu opens.
  function badges(){
    const rows=Object.entries(starts).map(([id,name])=>[name,arcade.badge(id)]);
    rows.push(['playHunt',found.value.length?found.value.length+' dari '+icons.length+' stempel':''],['playQuiz',best.value?'Rekor '+best.value+' dari '+rounds:'']);
    rows.push(['playKoleksi',collection.total?collection.total+' dari '+collection.size:'']);
    for(const [name,text] of rows){
      const card=$(name);
      let el=card.querySelector('em');
      if(!el){el=document.createElement('em');card.append(el);}
      el.textContent=text;el.hidden=!text;
    }
  }
  $('explore').addEventListener('click',()=>{badges();arcade.ready().then(badges,()=>{});});
  addEventListener('keydown',e=>{
    if(e.key!=='Escape'||!mode||e.defaultPrevented||document.body.dataset.ride||'photo' in document.body.dataset)return;
    // The same key press would close the question again.
    e.preventDefault();
    leave();
  });
  return {
    // Opens a game from a link. The map goes there first, so that the models load.
    invite(challenge){
      const {id,from}=challenge;
      if(mode)set('');
      set(id);
      if(id==='quiz'){
        goal=Math.min(rounds,challenge.score??0);seed=challenge.seed??Math.floor(Math.random()*2**32);
        const [,part,count]=/^([a-z]+)-(\d+)$/.exec(challenge.option??'')??[];
        scope=areas[part]?part:'jawa';known=Math.max(first,Math.min(places.length,+(count??first)));
        return invited();
      }
      if(from)move(vista(from.x,-from.n,640,20,42));
      arcade.open(id,{paint,button,close:()=>set('')},challenge);
    },
    // A round of a game would give its answers away.
    look(at){if(!mode||mode==='koleksi')collection.look(at);},
    themes:openThemes,
    spot,exit:()=>mode&&set(''),
    // Tapping an own object outside the mode opens it for editing.
    editProp(){if(mode!=='build')set('build');build();},
    get mode(){return mode;}
  };
}
