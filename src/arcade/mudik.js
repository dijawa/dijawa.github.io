import * as THREE from 'three';
import { density, wayOf } from '../mudik.js';
import { along, nextTurn } from './roads.js';
import { vehicle, step, body, contact } from './drive.js';
import { ahead, backwards, nearby } from './ojol.js';
import { loadRoads } from './kota.js';
import { chase, leftLane, metres } from './stage.js';

// Pulang Kampung: plan the trip home for Lebaran, then drive four short pieces
// of it. The hours in between follow from the plan and from the same made-up
// density as the map of the exodus.
export const homes={
  bandung:{name:'Bandung',note:'± 140 km',way:[['trans',0,70],['bandung',0,68]],x:85733,n:-81868,legs:[36,62,110]},
  cirebon:{name:'Cirebon',note:'± 210 km',way:[['trans',0,210]],x:190383,n:-57991,legs:[36,90,170]},
  semarang:{name:'Semarang',note:'± 415 km',way:[['trans',0,414]],x:396955,n:-89470,legs:[36,130,330]},
  yogyakarta:{name:'Yogyakarta',note:'± 520 km',way:[['trans',0,487],['jogja',0,33]],x:390747,n:-178126,legs:[36,228,455]},
  surabaya:{name:'Surabaya',note:'± 720 km',way:[['trans',0,720]],x:653263,n:-119606,legs:[36,330,650]},
  malang:{name:'Malang',note:'± 780 km',way:[['trans',0,735],['malang',0,43]],x:641425,n:-199130,legs:[36,455,760]}
};
export const leaves={
  dini:{name:'Pukul 03.00',note:'Sebelum sahur',hour:3},
  pagi:{name:'Pukul 08.00',note:'Setelah subuh dan sarapan',hour:8},
  siang:{name:'Pukul 13.00',note:'Saat jalan lebih lengang',hour:13},
  malam:{name:'Pukul 20.00',note:'Setelah berbuka',hour:20}
};
export const tanks={
  penuh:{name:'Tangki penuh',note:'Antre 25 menit di SPBU',fuel:1,wait:25/60},
  separuh:{name:'Tangki separuh',note:'Langsung berangkat',fuel:.5,wait:0}
};
export const rests={
  sering:{name:'Tiap 2 jam',note:'30 menit di rest area',every:2},
  cukup:{name:'Tiap 4 jam',note:'30 menit di rest area',every:4},
  tanpa:{name:'Tanpa istirahat',note:'Cepat, tetapi melelahkan',every:Infinity}
};

const length=home=>home.way.reduce((sum,[,a,b])=>sum+b-a,0);
// The way and the kilometre on it after so many kilometres of the trip.
export function placeAt(home,km){
  for(const [id,a,b] of home.way){
    if(km<=b-a)return [id,a+km];
    km-=b-a;
  }
  const [id,,b]=home.way.at(-1);
  return [id,b];
}
// Kilometres per hour on a road this full.
export const speedAt=load=>Math.max(12,100*(1-load**2.2));

// The trip in steps of ten minutes. Rest areas are busy where the road is.
export function trip(home,{hour},{fuel,wait},{every}){
  const total=length(home),dt=1/6,legs=[];
  let km=0,clock=hour+wait,left=fuel,awake=0,tired=0,stops=0,empty=0,next=0;
  const note=load=>legs.push({km:Math.min(km,total),clock,load,tired:awake>4});
  while(km<total){
    const load=density(...placeAt(home,km),clock%24),pace=speedAt(load);
    while(next<home.legs.length&&km+pace*dt>=home.legs[next]){note(load);next++;}
    const part=Math.min(1,(total-km)/(pace*dt));
    km+=pace*dt*part;clock+=dt*part;awake+=dt*part;
    left-=pace*dt*part/620+dt*part*load/22;
    if(awake>4)tired+=dt*part;
    if(km>=total)break;
    if(awake>=every-1e-9){
      // Fuel comes with the rest, so it costs no time of its own.
      clock+=.5+load*.3;awake=0;left=1;stops++;
    }else if(left<.1){
      // Out of fuel between two rest areas: wait for the officers to bring some.
      clock+=1.5;left=1;empty++;
    }
  }
  note(.5);
  return {legs,hours:clock-hour,arrive:clock%24,stops,empty,tired};
}
export const planScore=(run,best)=>Math.max(0,Math.round(400-45*(run.hours-best)-70*run.empty-40*run.tired));
export function bestTrip(home){
  let best=Infinity;
  for(const l of Object.values(leaves))for(const t of Object.values(tanks))for(const r of Object.values(rests)){
    const run=trip(home,l,t,r);
    if(run.tired<.5&&!run.empty)best=Math.min(best,run.hours);
  }
  return best;
}
export const legLimit=(metres,town)=>Math.round(metres/(town?8.5:19)+12);
export const legScore=(used,limit,touches)=>Math.max(0,Math.round(150*Math.min(1,Math.max(0,2-used/limit))+Math.max(0,50-15*touches)));

const clockText=h=>String(Math.floor(h+1/120)%24).padStart(2,'0')+'.'+String(Math.floor((h*60+.5)%60)).padStart(2,'0');
const hoursText=h=>{const m=Math.round(h*60);return Math.floor(m/60)+' jam'+(m%60?' '+m%60+' menit':'');};
const names={trans:'Tol Trans-Jawa',bandung:'Tol Cipularang',jogja:'Tol Solo–Yogyakarta',malang:'Tol Pandaan–Malang'};
const car={top:28,accel:5.5,brake:15,base:2.7,grip:9,length:2.2,width:.95,margin:-.5};

function pointOn(id,km){
  const way=wayOf(id),s=Math.min(km*1000,way.length-1);
  let i=1;
  while(i<way.d.length-1&&way.d[i]<s)i++;
  const {p,d}=way,t=(s-d[i-1])/(d[i]-d[i-1]),dx=p[2*i]-p[2*i-2],dn=p[2*i+1]-p[2*i-1],l=Math.hypot(dx,dn);
  return {x:p[2*i-2]+dx*t,n:p[2*i-1]+dn*t,dx:dx/l,dn:dn/l};
}
// A piece of the toll road in the direction of the trip.
export function tollPiece(graph,id,km,metres=1000){
  const along=q=>s=>{
    const dot=s.dx*q.dx+s.dn*q.dn;
    return s.oneWay?dot*s.oneWay>.8:Math.abs(dot)>.8;
  };
  const a=pointOn(id,km),b=pointOn(id,km+metres/1000),from=graph.nearest(a.x,a.n,120,along(a)),to=graph.nearest(b.x,b.n,120,along(b));
  if(!from||!to)return null;
  const line=graph.route(from,to);
  return line&&line.length<metres*1.5?{line,from,to,heading:Math.atan2(a.dn,a.dx)}:null;
}
// The last piece: from somewhere in town to its middle.
export function townPiece(graph,home,metres=750){
  const wide=s=>s.cls>1&&s.cls<=4,to=graph.nearest(home.x,home.n,300,wide);
  if(!to)return null;
  let best=null,score=Infinity;
  for(let i=0;i<16;i++){
    const a=i/16*2*Math.PI,from=graph.nearest(home.x+Math.cos(a)*metres*.8,home.n+Math.sin(a)*metres*.8,160,wide);
    const line=from&&graph.route(from,to);
    if(!line)continue;
    const cost=Math.abs(line.length-metres);
    if(cost<score){
      const p=ahead(line,18);
      score=cost;best={line,from,to,heading:Math.atan2(p.n-from.n,p.x-from.x)};
    }
  }
  return best;
}
export async function loadPieces(home,tiles){
  const overviews=new Map(),toll=home.legs.map(km=>placeAt(home,km));
  const rows=await Promise.all([...toll.map(async([id,km])=>{
    const graph=await loadRoads(pointOn(id,km+.5),true,1500,tiles,overviews);
    return {graph,name:names[id]+' KM '+Math.round(km),...tollPiece(graph,id,km)};
  }),(async()=>{
    const graph=await loadRoads(home,false,1700,tiles,overviews);
    return {graph,town:true,name:'Masuk Kota '+home.name,...townPiece(graph,home)};
  })()]);
  if(rows.some(r=>!r.line))throw Error('Ruas jalan belum tersedia');
  return rows;
}

export function createMudik({stage,traffic,sound,aspect,tiles,conditions,loading=()=>false,load=loadPieces}){
  const ready={},pick={home:'semarang',leave:'dini',tank:'penuh',rest:'cukup'};
  const sets={home:homes,leave:leaves,tank:tanks,rest:rests};
  const group=(key,title,icon)=>({title,list:()=>Object.entries(sets[key]).map(([id,o])=>({id,name:o.name,note:o.note,icon,on:pick[key]===id}))});
  function choose(id){
    for(const [key,set] of Object.entries(sets))if(Object.hasOwn(set,id))pick[key]=id;
  }
  function play(finish){
    const pieces=ready[pick.home];
    if(!pieces)return false;
    const home=homes[pick.home],run=trip(home,leaves[pick.leave],tanks[pick.tank],rests[pick.rest]);
    const {hud,signs}=stage,b={},matrix=new THREE.Matrix4(),lean=new THREE.Matrix4(),paint=new THREE.Color('#d8dde0'),done=[];
    let camera,v,piece,info,index=-1,hold=0,s=0,used=0,touches=0,limit=1,safe=0,check=0,lost=0,line,turn=null,undo=null;
    function next(){
      if(++index>=pieces.length)return false;
      piece=pieces[index];info=run.legs[index];line=piece.line;
      const {from,to,heading}=piece;
      v=vehicle(car,from.x,from.n,heading);
      const side=leftLane(from.s);
      v.x-=Math.sin(heading)*side;v.n+=Math.cos(heading)*side;
      if(from.s.y0!==undefined)v.y=1.2+from.s.y0+(from.s.y1-from.s.y0)*from.t/from.s.length;
      camera=chase();s=used=touches=lost=check=0;turn=null;
      limit=legLimit(line.length,piece.town);
      hold=index?9:.01;
      undo?.();
      // The lanes stay passable: the picture shows the crowd, not a standstill.
      undo=conditions({density:piece.town?.2:.1+.3*info.load,time:info.clock%24*60});
      const high=to.s.y0===undefined?0:to.s.y0+(to.s.y1-to.s.y0)*to.t/to.s.length;
      signs.target(to.x,-to.n,1.35+high,piece.town?6:9,56,0xd6ef57);
      if(index)hud.dark(piece.name+' · pukul '+clockText(info.clock));
      hud.say(info.tired?'Matamu berat. Mobil lebih sulit dikendalikan':piece.town?'Sebentar lagi sampai rumah':'Ikuti panah, jaga jarak',info.tired?'bad':'',4);
      return true;
    }
    if(!next())return false;
    traffic.player={get body(){return body(v,b);},engine:'car',draw(fleet,actors){
      fleet.draw({type:'mpv',color:paint,travel:v.travel,i:0},matrix.makeRotationY(v.heading).multiply(lean.makeRotationX(-v.lean*.2)).setPosition(v.x,v.y,-v.n));
      actors?.box(v.x,v.y+1.98,-v.n,v.heading,1.5,.42,1.1,0x3a6ea5);
    }};
    const passed=()=>{
      done.push({name:piece.name,points:legScore(used,limit,touches),touches});
      sound(piece.town?'win':'bell');
      return next();
    };
    stage.show({
      map:()=>({x:v.x,n:v.n,heading:v.heading,reach:piece.town?230:420,roads:nearby(piece.graph,v,piece.town?230:420),line,dots:[{x:piece.to.x,n:piece.to.n,color:'#4f9a1e'}]}),
      controls:{stick:'steer',buttons:[['down','Rem','brake'],['up','Gas','gas']],keys:[['↑ ↓','Gas, rem'],['← →','Belok'],['P','Jeda']]},
      step(dt,input,view){
        // The clock waits until the roads of the next place are there.
        if(hold>0){
          hold-=dt;
          if(hold<7.2&&!loading())hold=0;
        }else{
          used+=dt;
          const old={x:v.x,n:v.n},tired=info.tired;
          step(v,input,dt,piece.graph,{grip:tired?.72:1,pace:piece.town?.5:tired?.86:1});
          body(v,b);
          safe-=dt;
          const hit=contact(v,b,traffic.touching(b),old,dt);
          if(hit>4&&safe<=0){touches++;safe=2.2;hud.say('Terlalu mepet! Jaga jarak','bad');sound('car');}
          if((check-=dt)<=0){
            check=.2;
            const at=along(line,v.x,v.n);
            s=at.s;
            lost=at.off>(v.road?.half??8)+12||backwards(line,s,v)?lost+.2:0;
            if(lost>1){line=piece.graph.route(v,piece.to)??line;lost=0;s=along(line,v.x,v.n).s;}
            turn=nextTurn(line,s);
          }
        }
        const away=Math.hypot(piece.to.x-v.x,piece.to.n-v.n),remain=Math.max(away,line.length-s);
        if(remain<14||used>limit*2.2){if(!passed())return false;}
        const p=stage.point??={};
        Object.assign(p,ahead(line,s+16));
        const angle=Math.atan2(Math.sin(v.heading-Math.atan2(p.n-v.n,p.x-v.x)),Math.cos(v.heading-Math.atan2(p.n-v.n,p.x-v.x))),rest=limit-used;
        hud.goal(piece.name,metres(remain)+(piece.town&&turn&&turn.distance<160?' · '+(turn.back?'putar balik ':'belok '+turn.side+' ')+metres(turn.distance):''),angle);
        hud.meter(rest/limit,rest<0?'bad':rest<8?'warn':'');
        hud.stats([['Ruas',index+1+' dari '+pieces.length],['Pukul',clockText(info.clock)],[rest>=0?'Sisa waktu':'Telat',Math.ceil(Math.abs(rest))+' dtk',rest<0?'bad':rest<8?'warn':'good']]);
        hud.speed(Math.abs(v.speed)*3.6);
        signs.path(line,s,stage.time,piece.graph);
        camera(v,view,dt,aspect(),piece.town?{}:{gap:12,height:6});
      },
      end(){
        undo?.();undo=null;
        const home_=done.length===pieces.length,plan=home_?planScore(run,bestTrip(home)):0,score=done.reduce((n,l)=>n+l.points,plan);
        finish({score,stars:score>=1050?3:score>=800?2:score>=450?1:0,
          lines:home_?['Sampai di '+home.name+' pukul '+clockText(run.arrive),'Perjalanan '+hoursText(run.hours)]:['Belum sampai rumah'],
          rows:[...home_?[['Rencana perjalanan','+'+plan],
            ['Istirahat',run.stops+' kali'+(run.tired>=.5?' · terlalu lelah '+hoursText(run.tired):'')],
            ['Bensin',run.empty?'Habis di jalan '+run.empty+' kali':'Aman sampai tujuan']]:[],
            ...done.map(l=>[l.name,'+'+l.points+(l.touches?' · '+l.touches+' kali terlalu mepet':'')])]});
      }
    });
    return true;
  }
  return {
    title:'Pulang Kampung',
    text:'Susun rencana mudik, lalu setir tiga ruas tol dan jalan terakhir ke rumah.',
    how:[['clock','Berangkat saat jalan lebih lengang'],['fuel','Isi bensin sebelum habis'],['rest','Istirahat paling lama tiap 4 jam'],['car','Jaga jarak sampai ujung tiap ruas']],
    goal:'1.050 poin untuk 3 bintang',pick:'Kota tujuan',
    format:n=>n.toLocaleString('id-ID')+' poin',
    options:group('home','','pin').list,
    places:[group('leave','Berangkat','clock'),group('tank','Bensin','fuel'),group('rest','Istirahat','rest')],
    option:()=>[pick.home,...['leave','tank','rest'].map(k=>Object.keys(sets[k]).indexOf(pick[k]))].join('-'),
    adopt(text){
      const m=/^([a-z]+)-(\d)-(\d)-(\d)$/.exec(text);
      if(!m||!Object.hasOwn(homes,m[1]))return;
      const found=['leave','tank','rest'].map((k,i)=>Object.keys(sets[k])[m[i+2]]);
      if(found.some(f=>!f))return;
      choose(m[1]);found.forEach(choose);
    },
    choose,
    prepare(){
      const id=pick.home;
      if(ready[id])return null;
      return {text:'Menyiapkan jalan ke '+homes[id].name+'…',done:load(homes[id],tiles).then(rows=>{ready[id]=rows;})};
    },
    scene:()=>({weather:'sun'}),
    play
  };
}
