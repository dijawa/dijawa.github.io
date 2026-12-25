import * as THREE from 'three';
import { along, nextTurn } from './roads.js';
import { motor, vehicle, step, body, contact } from './drive.js';
import { cities, loadCity } from './kota.js';
import { chase, leftLane, rupiah, metres, minutesText } from './stage.js';

// Ojol Ngebut: pick up food at a real restaurant of the map and bring it to an
// office, a flat or a hotel before the time runs out.
export const shift=270;
export const skies={
  lancar:{name:'Cerah dan lancar',note:'Bayaran biasa',pay:1,density:.09,weather:'sun',grip:1,pace:1},
  macet:{name:'Jam sibuk',note:'Bayaran ×1,25',pay:1.25,density:.42,weather:'sun',grip:1,pace:1},
  hujan:{name:'Hujan deras',note:'Bayaran ×1,5',pay:1.5,density:.2,weather:'rain',grip:.62,pace:.9}
};
// Seconds for a delivery over this many metres of street.
export const allowance=length=>Math.round(16+length/8.2);
// Five stars, less for every bump and for every eight seconds late.
export const rating=(bumps,late)=>Math.max(1,Math.min(5,5-Math.min(3,bumps)*.5-(late>0?Math.ceil(late/8)*.5:0)));
export const fare=(length,stars,bonus=1)=>Math.round((7000+length*4.2)*(.55+stars*.11)*bonus/100)*100;

const people=['Bu Rina','Pak Dedi','Kak Sari','Mas Bagus','Mbak Tika','Pak Hendra','Bu Yuni','Kak Fajar','Mas Rizky','Mbak Ayu','Pak Joko','Bu Ningsih'];
const flatNames=['office','apartments','hotel','health','campus','mall'];

// Rows with a street close by. Keep the point of the street, where one stops.
export function doorsteps(rows,graph,reach=26){
  const out=[];
  for(const row of rows){
    const road=graph.nearest(row.x,row.n,reach,s=>s.cls<=5);
    if(!road)continue;
    const d=Math.hypot(row.x-road.x,row.n-road.n)||1,side=Math.min(road.s.half*.55,d);
    out.push({name:row.name,x:road.x+(row.x-road.x)/d*side,n:road.n+(row.n-road.n)/d*side,px:row.x,pn:row.n});
  }
  return out;
}
// A place about as far as asked, with its route. Tries nearer ones as well.
export function pickTrip(from,list,graph,low,high,random=Math.random){
  let best=null;
  const near=list.filter(p=>{const d=Math.hypot(p.x-from.x,p.n-from.n);return d>low&&d<high;});
  for(let i=0;i<14&&near.length;i++){
    const place=near.splice(Math.floor(random()*near.length),1)[0],line=graph.route(from,place);
    if(!line)continue;
    if(!best||line.length<best.line.length)best={place,line};
    // One-way streets can make a near place a long ride.
    if(best.line.length<high*1.35)break;
  }
  return best;
}

// Start a short ride away from the restaurant nearest to the camera.
export function beside(point,shops,graph){
  const near=[...shops].sort((a,b)=>Math.hypot(a.x-point.x,a.n-point.n)-Math.hypot(b.x-point.x,b.n-point.n)).slice(0,6);
  let best=near[0],score=Infinity;
  for(const shop of near)for(let i=0;i<6;i++){
    const p={x:shop.x+Math.cos(i*1.05)*150,n:shop.n+Math.sin(i*1.05)*150},road=graph.nearest(p.x,p.n,60,s=>s.cls<=5&&s.cls>1);
    if(!road)continue;
    const length=graph.route(road,shop)?.length??Infinity,cost=Math.abs(length-190)+Math.hypot(shop.x-point.x,shop.n-point.n)*.5;
    if(cost<score){score=cost;best={x:road.x,n:road.n};}
  }
  return best;
}

export function createOjol({stage,graph:streets,places,dining,traffic,start,sound,aspect,dice,tiles,load=loadCity}){
  const area=(graph,dining,places)=>({graph,shops:doorsteps(dining,graph),homes:doorsteps(places.filter(p=>flatNames.includes(p.kind)),graph)});
  // Jakarta is there from the start, another town comes when it is chosen.
  const ready={jakarta:area(streets,dining,places)};
  let sky='lancar',town='jakarta';
  // Inside the town the ride starts where the map is, otherwise in its middle.
  function origin(){
    const at=start(),{x,n}=cities[town];
    return x!==undefined&&Math.hypot(at.x-x,at.n-n)>2200?{x,n}:at;
  }
  function play(finish){
    if(!ready[town])return false;
    const {graph,shops,homes}=ready[town];
    const rule=skies[sky],{hud,signs}=stage,camera=chase(),b={},matrix=new THREE.Matrix4(),lean=new THREE.Matrix4(),paint=new THREE.Color('#11a24a');
    const first=beside(origin(),shops,graph),road=graph.nearest(first.x,first.n,400,s=>s.cls<=5&&s.cls>1);
    const v=vehicle(motor,road.x,road.n,Math.atan2(road.s.dn,road.s.dx)+(road.s.oneWay<0?Math.PI:0));
    // Keep left, like the traffic around.
    v.x-=Math.sin(v.heading)*leftLane(road.s);v.n+=Math.cos(v.heading)*leftLane(road.s);
    let left=shift,phase='',goal=null,line=null,s=0,wait=0,check=0,safe=0,lost=0,turn=null,money=0,order=null,serial=1000+Math.floor(Math.random()*8999);
    const done=[];
    function head(next,trip){
      phase=next;goal=trip.place;line=trip.line;s=0;wait=0;check=0;
      signs.target(goal.x,-goal.n,1.35,6,next==='ambil'?46:62,next==='ambil'?0xffb02e:0xd6ef57);
    }
    function fresh(){
      const trip=pickTrip(v,shops,graph,70,380,dice)??pickTrip(v,shops,graph,60,1400,dice);
      if(!trip)return false;
      order={id:++serial,shop:trip.place,who:people[serial%people.length],bumps:0,limit:0,used:0};
      head('ambil',trip);
      return true;
    }
    function reached(){
      if(phase==='ambil'){
        const trip=pickTrip(v,homes,graph,220,600,dice)??pickTrip(v,homes,graph,100,2600,dice);
        if(!trip)return fresh();
        Object.assign(order,{length:trip.line.length,limit:allowance(trip.line.length),used:0,bumps:0});
        head('antar',trip);
        hud.say('Pesanan diambil. Antar ke '+goal.name,'good');
        sound('bell');
      }else{
        const stars=rating(order.bumps,order.used-order.limit),pay=fare(order.length,stars,rule.pay);
        money+=pay;done.push({...order,stars,pay});
        hud.say('Sampai! '+stars.toLocaleString('id-ID')+' ★ · '+rupiah(pay),stars>=4?'good':'');
        sound('win');
        fresh();
      }
    }
    if(!fresh())return false;
    traffic.player={body:body(v,b),engine:'moto',draw(fleet){
      fleet.draw({type:'motoOjol',color:paint,travel:v.travel,i:0},matrix.makeRotationY(v.heading).multiply(lean.makeRotationX(v.lean)).setPosition(v.x,v.y,-v.n));
    }};
    hud.say('Ambil pesanan di '+goal.name,'',4);
    stage.show({
      map:()=>({x:v.x,n:v.n,heading:v.heading,reach:230,roads:nearby(graph,v,230),line,dots:[{x:goal.x,n:goal.n,color:phase==='ambil'?'#f09a14':'#4f9a1e'}]}),
      controls:{stick:'steer',buttons:[['down','Rem','brake'],['up','Gas','gas']],keys:[['↑ ↓','Gas, rem'],['← →','Belok'],['P','Jeda']]},
      step(dt,input,view){
        left-=dt;
        if(left<=0)return false;
        if(phase==='antar')order.used+=dt;
        const old={x:v.x,n:v.n};
        step(v,input,dt,graph,rule);
        body(v,b);
        safe-=dt;
        const crash=contact(v,b,traffic.touching(b),old,dt);
        if(crash>5&&safe<=0){
          order.bumps++;safe=2.2;
          hud.say(phase==='antar'?'Nabrak! Bintangmu berkurang':'Nabrak! Pelan-pelan','bad');
          sound('car');
        }
        body(v,b);
        if((check-=dt)<=0){
          check=.2;
          const at=along(line,v.x,v.n);
          s=at.s;
          // A new way after a missed turn or a U-turn.
          lost=at.off>(v.road?.half??6)+9||backwards(line,s,v)?lost+.2:0;
          if(lost>1){line=graph.route(v,goal)??line;lost=0;s=along(line,v.x,v.n).s;}
          turn=nextTurn(line,s);
        }
        const away=Math.hypot(goal.x-v.x,goal.n-v.n);
        if(away<11&&Math.abs(v.speed)<2.6){
          wait+=dt;
          if(wait>1)reached();
        }else wait=0;
        const remain=Math.max(away,line.length-s),rest=order.limit-order.used;
        const say=away<11?'Berhenti di sini…':metres(remain)+(turn&&turn.distance<160?' · '+(turn.back?'putar balik ':'belok ')+(turn.back?'':turn.side+' ')+metres(turn.distance):'');
        const next=stage.point??={};
        Object.assign(next,ahead(line,s+16));
        const angle=Math.atan2(Math.sin(v.heading-Math.atan2(next.n-v.n,next.x-v.x)),Math.cos(v.heading-Math.atan2(next.n-v.n,next.x-v.x)));
        hud.goal((phase==='ambil'?'Ambil di ':'Antar ke '+order.who+', ')+goal.name,say,angle);
        hud.meter(phase==='antar'?rest/order.limit:null,rest<0?'bad':rest<12?'warn':'');
        hud.stats([['Waktu',minutesText(left),left<30?'bad':''],['Pendapatan',rupiah(money)],
          phase==='antar'?[rest>=0?'Sisa antar':'Telat',Math.ceil(Math.abs(rest))+' dtk',rest<0?'bad':rest<12?'warn':'good']:['Selesai',String(done.length)]]);
        hud.speed(Math.abs(v.speed)*3.6);
        signs.path(line,s,stage.time,graph);
        camera(v,view,dt,aspect());
      },
      end(){
        const stars=done.length?done.reduce((n,o)=>n+o.stars,0)/done.length:0;
        finish({score:money,stars:done.length>3?3:done.length>1?2:done.length,lines:[done.length?done.length+' pesanan selesai':'',done.length?'Rata-rata '+stars.toFixed(1).replace('.',',')+' ★':'Belum ada pesanan yang sampai'],
          rows:done.map(o=>[o.shop.name+' → '+o.who,o.stars.toLocaleString('id-ID')+' ★ · '+rupiah(o.pay)])});
      }
    });
    return true;
  }
  return {
    title:'Ojol Ngebut',
    text:'Antar makanan sebanyak mungkin dalam '+(shift/60).toLocaleString('id-ID')+' menit.',
    how:[['bag','Ambil pesanan di sorot kuning'],['clock','Antar ke sorot hijau sebelum telat'],['moto','Jangan nabrak, bintangmu berkurang']],
    goal:'4 pesanan untuk 3 bintang',pick:'Cuaca dan lalu lintas',
    format:rupiah,
    options:()=>Object.entries(skies).map(([id,k])=>({id,name:k.name,note:k.note,on:id===sky})),
    places:{title:'Kota',list:()=>Object.entries(cities).map(([id,c])=>({id,name:c.name,icon:'pin',note:c.note,on:id===town}))},
    // Older links only name the weather, which meant Jakarta.
    option:()=>town==='jakarta'?sky:town+'-'+sky,
    adopt(id){
      const [,a='jakarta',b]=/^(?:([a-z]+)-)?([a-z]+)$/.exec(id)??[];
      if(Object.hasOwn(cities,a)&&Object.hasOwn(skies,b)){town=a;sky=b;}
    },
    choose(id){if(Object.hasOwn(cities,id))town=id;else sky=id;},
    // What still has to come before the ride, or nothing.
    prepare(){
      if(ready[town])return null;
      const id=town;
      return {text:'Menyiapkan jalan di '+cities[id].name+'…',done:load(id,tiles).then(c=>{ready[id]=area(c.graph,c.dining,c.places);})};
    },
    scene:()=>({weather:skies[sky].weather,density:skies[sky].density}),
    play
  };
}
// Riding away along the route. The first metres may still point the wrong way.
export function backwards(line,s,v){
  if(v.speed<3)return false;
  const a=ahead(line,s),b=ahead(line,s+10);
  return s>25&&(b.x-a.x)*Math.cos(v.heading)+(b.n-a.n)*Math.sin(v.heading)<-6;
}
export function ahead(line,s){
  let i=1;
  while(i<line.d.length-1&&line.d[i]<s)i++;
  const l=line.d[i]-line.d[i-1]||1,t=Math.min(1,Math.max(0,(s-line.d[i-1])/l)),{p}=line;
  return {x:p[2*i-2]+(p[2*i]-p[2*i-2])*t,n:p[2*i-1]+(p[2*i+1]-p[2*i-1])*t};
}
export function nearby(graph,v,reach){
  const out=new Set();
  for(let x=-reach;x<=reach;x+=46)for(let n=-reach;n<=reach;n+=46)for(const s of graph.around(v.x+x,v.n+n))out.add(s);
  return out;
}
