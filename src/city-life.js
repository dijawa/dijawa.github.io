import * as THREE from 'three';
import {frame} from './street-actors.js';
import {CLIP_JOG,CLIP_SIT,PROFILE_JOGGER,PROFILE_CHILD,PROFILE_OFFICE,PROFILE_PKL,PROFILE_PARKING,
  PROFILE_MUSICIAN,PROFILE_CONSTRUCTION,UPPER_DINE,UPPER_CHAT,UPPER_HAIL_WAVE} from './models/human-rig-bat.js';
import {basins} from './runoff.js';
import {eventSites} from './events.js';
import {regionEvents} from './daerah.js';

const pi=Math.PI, sin=Math.sin, cos=Math.cos;
const islamic=new Intl.DateTimeFormat('en-u-ca-islamic-civil',{month:'numeric',timeZone:'Asia/Jakarta'});
export function calendar(now){
  const d=new Date(now+7*3600000), date=d.toISOString().slice(5,10);
  return {ramadan:islamic.format(now)==='9',date,saturday:d.getUTCDay()===6};
}
export function scheduled(id,h,day,date,preview){
  const saturday=date.saturday&&day==='weekend';
  const weekend=day==='weekend'||day==='cfd';
  switch(id){
    case 'school':return !weekend && (h>=6 && h<7.5 || h>=13 && h<15);
    case 'lunch':return !weekend && h>=11.5 && h<13.5;
    case 'jumat':return (day==='friday'||preview===id)&&h>=11.5&&h<13;
    case 'takjil':return (date.ramadan||preview===id)&&h>=15.5&&h<18.5;
    case 'saturday':return (saturday||preview===id)&&h>=18&&h<24;
    case 'match':return (weekend||preview===id)&&h>=15.5&&h<18;
    case 'concert':return (weekend||preview===id)&&h>=18.5&&h<22;
    case 'project':return h>=7&&h<17.5;
    case 'ondel':return h>=9&&h<18;
    default:return true;
  }
}

// Each road frame faces the carriageway. The two processions use separate
// surveyed straight sections so the usual traffic can keep the opposite lane.
const sites=[
  ['school','Anak sekolah · Masuk dan pulang',1877.4,-1208,1.534,6.8,19],
  ['lunch','Istirahat kantor · Warung makan',31.5,105,.369,12.3,21],
  ['jumat','Salat Jumat · Kawasan Istiqlal',-475,-1183,-2.01,12,20],
  ['takjil','Pasar Ramadan · Takjil',-824,-640,pi/2,17,27],
  ['saturday','Malam Minggu · Lapangan Banteng',6.8,-1218,.43,20,26],
  ['match','Pertandingan sepak bola · GBK',-3601.47,4134.28,-.0379,16.4,93],
  ['concert','Konser · JIS',2772.5,-6199.5,-.023,19.5,58],
  ['parking','Tukang parkir dan parkir liar',-2687,2227,.022+pi,10,24],
  ['ondel','Ondel-ondel dan pengamen',-884,-578,0,10,19],
  ['hearse','Mobil jenazah dan pengiring',1196.75,723.75,-1.047,10,24],
  ['wedding','Iring-iringan pengantin',1534,1338.75,-1.08886,10,24],
  ['project','Proyek gedung dan truk',-2687,2227,.022,10,43],
  ['ads','Papan reklame digital',62,93.2,.369,17.1,19]
].map(([id,name,x,z,a,h,height])=>{
  const curb=['school','lunch','jumat','project','ads','parking'].includes(id);
  const v=curb?(id==='jumat'?0:id==='project'?-14:id==='school'?-8.8:id==='parking'?-12:-10):0;
  return {id,name,x:x+v*sin(a),z:z+v*cos(a),a,h,height,curb};
});

export function cityPresets(jumps){
  for(const [i,s] of sites.entries()){
    const {id,name,x,z,a,h,height}=s;
    const pitch=id==='match'?65:id==='concert'?51:id==='ads'?22:id==='jumat'?69:id==='parking'?49:33;
    const y=id==='project'?9:id==='ads'?10:2;
    jumps.set(id,{name,group:i<7?'Kehidupan kota · Simulasi':'Khas Jabodetabek',
      scene:id,h,view:[x,z,height,a*180/pi+(id==='concert'||id==='ads'?6:16),pitch,y]});
  }
  jumps.set('home-school',{...jumps.get('school'),name:'Anak sekolah \u00b7 Pulang',h:13.45});
  // These open an event of the Acara menu.
  for(const [event,name] of [['newyear','Tahun baru \u00b7 Kembang api Monas'],['mudik','Mudik Lebaran \u00b7 Tol Cikampek'],['takbiran','Malam takbiran \u00b7 Istiqlal'],['natal','Malam Natal \u00b7 Katedral'],['imlek','Imlek \u00b7 Pantjoran PIK'],['capgomeh','Cap Go Meh \u00b7 Glodok'],['padam','Mati lampu \u00b7 Menteng'],['port','Pelabuhan sibuk \u00b7 Tanjung Priok'],['laga','Laga malam di GBK'],['banjir','Banjir besar \u00b7 Kampung Melayu'],['kebakaran','Kebakaran di permukiman padat'],['lomba','Lomba 17 Agustus \u00b7 Kampung'],['konser','Konser besar \u00b7 JIS']])
    jumps.set('event-'+event,{name,group:'Khas Jabodetabek',event,view:eventSites.find(s=>s.id===event).view});
  for(const {id,menu,view,portrait,group} of regionEvents)jumps.set('event-'+id,{name:menu,group:group==='lebaran'?'Mudik dan Lebaran':'Acara daerah',event:id,view,portrait});
  jumps.set('smog',{name:'Kabut polusi \u00b7 Jalan Sudirman',group:'Khas Jabodetabek',smog:true,view:[-1500,1950,620,200,20,30]});
  jumps.set('asongan',{name:'Pedagang asongan · Simpang',group:'Khas Jabodetabek',view:[-663,11583,19,41,39,2]});
  for(const [i,[name,x,z]] of basins.entries())jumps.set('flood'+i,{
    name:'Banjir · '+name,group:'Hujan deras · Simulasi',flood:true,view:[x,z,i===3?46:285,34,38,3]});
}

const red=0xd53538,white=0xfff8e6,gold=0xffbc23,ink=0x243442,green=0x138662;
function market(a,t,id){
  const lunch=id==='lunch',night=id==='saturday';
  for(let j=-1;j<=1;j++){
    const x=j*5,paint=[green,red,0x2377ac][j+1];
    a.box(x,.55,0,0,3.8,1,1,paint);
    for(const s of [-1,1])a.box(x+s*1.82,1.36,-.38,0,.085,2.72,.085,ink);
    for(let k=0;k<9;k++){
      const u=x-1.88+k*.47;
      a.box(u,2.6,-.23,0,.48,.15,2.85,k%2?white:paint);
      a.box(u,2.39,1.15,0,.48,.36,.09,k%2?white:paint);
      a.round(u,1.12,0,0,.4,.23,.52,[gold,green,0xf29855][k%3]);
      if(k%2)a.light(u,2.18,.83,0,.15,.19,.15,0xffd368);
    }
    a.person(320+j,x,0,-1,-pi/2,null,UPPER_CHAT,PROFILE_PKL);
    for(let k=0;k<4;k++){
      const v=t*.48+j+k;
      a.person(375+j*10+k,x-1.52+k,0,1.14+.31*sin(v),pi/2,null,k%2?UPPER_DINE:UPPER_CHAT,lunch?PROFILE_OFFICE:undefined);
    }
    if(lunch){
      a.box(x,.78,3.8,0,3,.15,1,0xb97c47);
      for(const u of [-1,1]){
        a.box(x+u,.38,3.8,0,.15,.77,.6,ink);
        a.box(x+u,.42,4.65,0,.55,.83,.55,red);
        a.person(461+j*2+u,x+u,0,4.65,pi/2,null,UPPER_DINE,PROFILE_OFFICE,CLIP_SIT);
        a.round(x+u,.89,3.85,0,.37,.09,.37,white);
      }
    }
  }
  if(!lunch)for(let i=0;i<(night?32:16);i++){
    const d=(i*3.37+t*1.08)%20,sign=i%2?1:-1;
    a.person(600+i,(d-10)*sign,0,2.4+i%5*.87,sign>0?0:pi,t*1.08);
  }
}

function street(a,t,id,h,level){
  if(id==='school'){
    for(const s of [-1,1]){
      a.box(s*2,1.65,-.6,0,.5,3.3,.5,0xbb4934);
      a.box(s*5,.84,-.6,0,5.8,1.68,.25,0xf6d99a);
    }
    a.box(0,3.3,-.6,0,5,.36,.8,red);
    a.box(-3.2,2,-.4,0,.05,4,.05,ink);
    for(let i=0;i<2;i++)a.box(-2.61,3.8-i*.37,-.4,0,1.2,.37,.08,i?white:red);
    for(let i=0;i<16;i++){
      const d=(t*1.26+i*1.27)%20,u=h<10?d:20-d;
      const x=Math.min(0,u-12)+i%2*.9-.45,z=1.25+.68*(i%2)-Math.max(0,u-12);
      a.person(50+i,x,0,z,(u>12?pi/2:0)+(h<10?0:pi),t*1.26,0,PROFILE_CHILD,undefined,true,white);
    }
  }else if(id==='jumat'){
    for(let row=0;row<3;row++)for(let i=-5;i<=5;i++){
      const x=i*1.06,z=row*1.53-1.3;
      a.box(x,.035,z,0,1.04,.05,1.46,row%2?green:0x13675b);
      a.box(x,.07,z-.63,0,.9,.012,.06,gold);
      const seated=t%18>10;
      a.person(311+i+row*20,x,.06,z,-pi/2,null,0,PROFILE_OFFICE,seated?CLIP_SIT:undefined,false,i%3?white:0x95bfbc);
    }
  }else if(id==='parking'){
    for(let i=-2;i<=2;i++){
      const u=i*5.62;
      a.vehicle(i===1?'mpv':'car',u,0,3.25,0,[ink,white,red,white,ink][i+2],true);
      a.vehicle('moto',u,0,1.25,1.16,ink);
    }
    a.person(41,1,0,4.97,1.5,null,UPPER_HAIL_WAVE,PROFILE_PARKING);
    a.light(1,1.33,5,0,.45,.12,.34,0xff7410);
    a.light(1.35+.16*sin(t*6),1.82,5,0,.06,.37,.06,red);
  }else if(id==='project'){
    for(let k=0;k<4;k++){
      a.box(0,k*3.6,0,0,16,.41,9,0x979a97);
      for(let i=-2;i<=2;i++)for(const s of [-1,1])
        a.box(i*3.7,k*3.6+1.8,s*4,0,.47,3.6,.47,0xbfbdb5);
      for(const s of [-1,1])a.box(0,k*3.6+.95,s*4.44,0,16,.09,.1,gold);
    }
    for(let i=0;i<18;i++){
      a.box(10,i+.5,1,0,1,.12,1,gold);
      for(const s of [-1,1])a.box(10+s*.45,i,1,0,.13,2,.6,gold);
    }
    a.box(4,18,1,0,25,.74,1,gold);
    const y=12.4+2.2*sin(t*.46);
    a.box(-6,9+y/2,1,0,.07,18-y,.07,ink);
    a.box(-6,y,1,0,2.5,.5,1.5,0x94543a);
    for(let i=0;i<5;i++)a.person(i,3*i-5,0,5.2,pi/2,null,UPPER_CHAT,PROFILE_CONSTRUCTION);
    if(level)a.vehicle('truckDump',16*sin(.22*t),0,9.3,0,gold,true);
  }else if(id==='hearse'||id==='wedding'){
    if(!level)return;
    const wedding=id==='wedding';
    for(let i=0;i<5;i++){
      const x=(t*4.5+64-i*8+132)%132-66;
      a.vehicle(i===0?'patwal':i===1&&!wedding?'vanCommuter':'mpvLux',x,0,-4,0,
        i===1&&!wedding?0x0b593c:i%2?white:ink,false,0,i===0?1.75:0);
      if(i===1){
        if(wedding){
          for(let k=-4;k<=4;k++)a.round(x+1.88-Math.abs(k)*.17,1.45,k*.18-4,0,.37,.38,.34,k%2?red:0xff97bf);
          for(const side of [-1,1]){
            a.box(x,1.94,-4+side*.43,side*.41,1.9,.07,.14,red);
            a.round(x-.66,2,-4+side*.22,0,.57,.3,.51,0xff8baf);
          }
        }
        else{
          a.box(x-.25,2.19,-4,0,3,.19,1.7,green);
          for(const s of [-1,1]){
            a.box(x-.5,1.44,-4+s*.98,0,2.64,.54,.08,green);
            a.box(x-.5,1.25,-4+s*1.03,0,2.64,.07,.04,gold);
          }
          a.light(x+1.18,2.29,-4,0,.26,.14,.81,0xe43325);
        }
      }
    }
  }else if(id==='ondel'){
    for(const side of [-1,1]){
      const x=side*1.48+.45*sin(t*1.8),z=.54*cos(t*2.3),turn=sin(t*2)*.27;
      const paint=side>0?red:0x139480;
      a.round(x,1.24,z,turn,1.53,2.64,1.51,paint);
      a.box(x,1.92,z,turn,1.58,.26,1.35,gold);
      a.round(x,2.74,z,turn,1.19,1.36,1.1,side>0?0xce2726:white);
      for(const s of [-1,1]){
        a.round(x+s*.23,2.85,z+.512,0,.16,.12,.08,ink);
        a.round(x+s*.81,1.63+.31*sin(t*3+s),z,0,.32,.81,.34,paint);
      }
      a.box(x,2.48,z+.51,0,.39,.085,.09,ink);
      for(let k=-9;k<=9;k++){
        const u=k*.156;
        a.round(x+.8*sin(u),3+.81*cos(u),z-.16,0,.21,.23,.19,[red,gold,white,green][(k+9)%4]);
      }
      const u=side*3.5;
      a.person(430+side,u,0,.7,-pi/2,null,UPPER_CHAT,PROFILE_MUSICIAN);
      a.round(u,1,.98,0,.55,.58,.24,0xb56626);
      a.box(u+.41,1.13,1,0,.65,.11,.09,ink);
    }
  }
}

function show(a,t,id){
  if(id==='match'){
    const bx=18*sin(t*.48),bz=34*sin(t*.24);
    a.light(bx,.25+.45*Math.abs(sin(t*4)),bz,0,.46,.46,.46,white);
    for(const side of [-1,1])for(let i=0;i<11;i++){
      const x=i===0?bx+side*1.3:i===10?bx*.18:(i%3-1)*17+bx*.34;
      const z=i===0?bz:i===10?side*50:side*(Math.floor((i-1)/3)*13+2)+bz*.42;
      a.person(520+side*19+i,x,0,z,Math.atan2(z-bz,bx-x),t*3,0,PROFILE_JOGGER,CLIP_JOG,false,side>0?red:0x2374fb);
    }
    return;
  }
  if(id==='concert'){
    a.box(0,1,-9,0,30,2,11,ink);
    for(const s of [-1,1]){
      a.box(s*14,7,-12,0,1,14,1,ink);
      a.box(s*13,4,-4,0,2,4,1,ink);
      for(let i=0;i<4;i++)a.round(s*13,2.6+i,-3.45,0,.67,.67,.24,0x121920);
    }
    a.box(0,14,-12,0,29,1,1,ink);
    for(let i=-12;i<=12;i++){
      const h=5+4*sin(t*4+i*.52);
      a.light(i,2+h/2,-12,0,.89,h,.4,[0x01fae0,0xff2172,0xab35fb][Math.floor(t+i+18)%3]);
      a.light(i,13.6,-11.35,0,.4,.4,.45,gold);
    }
    for(let i=-2;i<=2;i++)a.person(540+i,4*i+sin(t*2),2,-6,-pi/2,null,UPPER_HAIL_WAVE,PROFILE_MUSICIAN);
    for(let i=0;i<114;i++){
      const x=(i%19-9)*1.22+.2*sin(t+i),z=1+Math.floor(i/19)*1.55;
      a.person(711+i,x,0,z,pi/2,null,UPPER_HAIL_WAVE);
      a.light(x,1.92+.18*sin(4*t+i),z,0,.09,.4,.1,i%2?0xff53bd:0x43fdfb);
    }
    return;
  }
}

function billboard(world,s){
  if(typeof document==='undefined')return ()=>{};
  const canvas=document.createElement('canvas');
  canvas.width=768;canvas.height=288;
  const ctx=canvas.getContext('2d'),map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  const screen=new THREE.Mesh(new THREE.PlaneGeometry(12,4.5),new THREE.MeshBasicMaterial({map,side:THREE.DoubleSide}));
  screen.rotation.y=s.a;
  screen.position.set(s.x+.24*sin(s.a),10.2,s.z+.24*cos(s.a));
  world.add(screen);
  let last=-1;
  return (a,t)=>{
    a.box(0,4,0,0,.87,8,.87,ink);
    a.box(0,9,0,0,12.4,4.9,.42,ink);
    const k=Math.floor(t/6)%3;
    if(last===k)return;
    last=k;
    const [bg,fg,title,subtitle]=[
      ['#15453e','#dcfc54','Jelajah Kota','NAIK TRANSPORTASI UMUM'],
      ['#b73624','#ffdb92','Kopi Senja','KOPI SUSU  •  GULA AREN'],
      ['#342380','#7af1ff','Pentas Musik','SABTU MALAM  /  PUKUL 19.00']
    ][k];
    ctx.fillStyle=bg;ctx.fillRect(0,0,768,288);
    ctx.strokeStyle=fg;ctx.lineWidth=12;
    for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(758,222,32+i*27,0,2*pi);ctx.stroke();}
    ctx.fillStyle=fg;ctx.font='bold 32px sans-serif';ctx.fillText(subtitle,34,84);
    ctx.fillStyle='white';ctx.font='bold 87px sans-serif';ctx.fillText(title,30,189,555);
    map.needsUpdate=true;
  };
}

export function cityLife(world){
  let date,stamp,board,previous,started=0;
  const reserved=[];
  function update(view,actors,t,h,day,level,preview,riot){
    const now=Date.now(),key=Math.floor((now+25200000)/86400000);
    if(key!==stamp){date=calendar(now);stamp=key;}
    reserved.length=0;
    if(previous!==preview){previous=preview;started=t;}
    for(const s of sites){
      const {x,z,a,id,height}=s;
      if(view.height>Math.max(420,height*4)||!view.visible(x,5,z,Math.max(38,height),false))continue;
      if(!scheduled(id,h,day,date,preview)||riot?.(x,z))continue;
      const base=id==='match'||id==='concert'||id==='jumat'?1.76*view.scale:s.curb||id==='wedding'||id==='hearse'?1.23:1.45*view.scale;
      const local=frame(actors,x,base,z,a);
      if(id==='ads'){board??=billboard(world,s);board(local,t);}
      else if(['lunch','takjil','saturday'].includes(id))market(local,t,id);
      else if(['match','concert'].includes(id))show(local,t,id);
      else street(local,id===preview?t-started:t,id,h,level);
      if(['hearse','wedding','parking','project'].includes(id))reserved.push(s);
    }
  }
  function covers(x,z){
    for(const s of reserved){
      const u=(x-s.x)*cos(s.a)-(z-s.z)*sin(s.a),v=(x-s.x)*sin(s.a)+(z-s.z)*cos(s.a);
      if(s.curb ? Math.abs(u)<24&&v>0&&v<(s.id==='project'?10:6) : Math.abs(u)<65&&v<0&&v>-8)return true;
    }
    return false;
  }
  return {update,covers};
}

