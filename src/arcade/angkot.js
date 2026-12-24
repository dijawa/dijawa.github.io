import * as THREE from 'three';
import { along, at, finish as polyline, nextTurn } from './roads.js';
import { van, vehicle, step, body, contact } from './drive.js';
import { chase, leftLane, rupiah, metres, minutesText } from './stage.js';
import { ahead, backwards, nearby } from './ojol.js';
import { UPPER_HAIL_WAVE, UPPER_PHONE, PROFILE_OFFICE, PROFILE_STUDENT, PROFILE_EXECUTIVE } from '../models/human-rig-bat.js';

// Sopir Angkot: follow the trayek, stop beside people who wave and let them out
// where they ask. Waiting too long drives away those who already sit inside.
export const shift=300, seats=11, patience=9;
const looks=[PROFILE_OFFICE,PROFILE_STUDENT,PROFILE_EXECUTIVE];
export const routes={
  abang:{name:'Tanah Abang',note:'ke Senen',from:[-2540,-560],to:[1140,790]},
  kemayoran:{name:'Kemayoran',note:'ke Harmoni',from:[1500,2600],to:[-1650,1750]},
  putih:{name:'Cempaka Putih',note:'ke Senen',from:[3900,-300],to:[1140,790]}
};
// Fare by distance on board, half of it after a missed stop.
export const ticket=(length,missed)=>Math.round((3000+length*3.2)*(missed?.5:1)/500)*500;
export const target=70000;

export function people(length,random=Math.random){
  const out=[];
  let s=90;
  while(s<length-350){
    const group=random()<.35?2+Math.floor(random()*2):1;
    for(let i=0;i<group;i++)out.push({id:out.length,s:s+i*1.3,leave:Math.min(length-30,s+280+random()*900),state:'tunggu',seed:Math.floor(random()*900)});
    s+=65+random()*120;
  }
  return out;
}

export function createAngkot({stage,graph,traffic,sound,aspect,dice=Math.random}){
  let choice='abang';
  function play(finish){
    const {hud,signs}=stage,trayek=routes[choice],[a,b]=[trayek.from,trayek.to].map(([x,n])=>({x,n}));
    const camera=chase(),shape={},matrix=new THREE.Matrix4(),lean=new THREE.Matrix4(),paint=new THREE.Color('#2f8fd0'),q={};
    let line=graph.route(a,b);
    if(!line)return false;
    // One shift covers about two and a half kilometres. Begin at a random part.
    const long=Math.min(line.length,2700),cut=[];
    // Never set off in an alley, where the van has no room to turn.
    const room=from=>{
      let half=9;
      for(let s=4;s<=70;s+=11){at(line,from+s,q);half=Math.min(half,graph.nearest(q.x,q.n,30)?.s.half??0);}
      return half;
    };
    let skip=0,wide=-1;
    for(let i=0;i<24&&wide<4;i++){
      const from=dice()*(line.length-long),half=room(from);
      if(half>wide){wide=half;skip=from;}
    }
    for(let s=skip;s<skip+long;s+=6){at(line,s,q);cut.push(q.x,q.n);}
    line=polyline(cut);
    at(line,4,q);
    const v=vehicle(van,q.x,q.n,Math.atan2(q.dn,q.dx)),start=graph.nearest(v.x,v.n,30);
    if(start){v.x-=q.dn*leftLane(start.s);v.n+=q.dx*leftLane(start.s);}
    const crowd=people(line.length,dice);
    // Everyone stands on the pavement on the left of the route.
    for(const p of crowd)for(const [key,where] of [['up',p.s],['down',p.leave]]){
      at(line,where,q);
      const road=graph.nearest(q.x,q.n,30),out=(road?.s.half??6)+1.1;
      p[key]={x:q.x-q.dn*out,n:q.n+q.dx*out,a:Math.atan2(q.dn,q.dx),y:(road?.s.cls??3)>=5?1.02:1.28};
    }
    let left=shift,s=4,money=0,served=0,lost=0,idle=0,door=0,safe=0,check=0,astray=0,turn=null,back=null,sway=0;
    const inside=()=>crowd.filter(p=>p.state==='naik');
    traffic.player={body:body(v,shape),engine:'car',draw(fleet,actors,time){
      fleet.draw({type:'angkot',color:paint,travel:v.travel,i:0},matrix.makeRotationY(v.heading).multiply(lean.makeRotationX(-v.lean*.35)).setPosition(v.x,v.y,-v.n));
      for(const p of crowd){
        if(p.state==='tunggu'&&Math.abs(p.s-s)<260){
          const {x,n,a,y}=p.up,close=Math.abs(p.s-s)<130;
          actors.person(p.seed,x,y,-n,a-Math.PI/2,null,close?UPPER_HAIL_WAVE:UPPER_PHONE,looks[p.seed%3],undefined,true);
          // A lamp above the head, readable from the driving seat.
          actors.light(x,y+2.5+Math.sin(time*4+p.id)*.12,-n,time*1.5,.42,.42,.42,0xffb02e);
        }else if(p.state==='turun'&&p.gone<4)
          actors.person(p.seed,p.down.x,p.down.y,-p.down.n,p.down.a+Math.PI/2,p.gone,0,looks[p.seed%3],undefined,true);
      }
    }};
    hud.say('Penumpang menunggu di kiri jalan. Berhenti di dekat mereka','',4.5);
    stage.show({
      controls:{stick:'steer',buttons:[['down','Rem','brake'],['up','Gas','gas']],keys:[['↑ ↓','Gas, rem'],['← →','Belok'],['Spasi','Klakson'],['P','Jeda']]},
      press(name){if(name==='action')sound('car');},
      map:()=>({x:v.x,n:v.n,heading:v.heading,reach:230,roads:nearby(graph,v,230),line:back??line,
        dots:[...crowd.filter(p=>p.state==='tunggu'&&p.s>s-15&&p.s<s+500).map(p=>({x:p.up.x,n:p.up.n,color:'#f09a14',size:7})),
          ...inside().slice(0,1).map(p=>({x:p.down.x,n:p.down.n,color:'#4f9a1e'}))]}),
      step(dt,input,view){
        left-=dt;
        for(const p of crowd)if(p.state==='turun')p.gone+=dt;
        if(left<=0||s>line.length-14)return false;
        const old={x:v.x,n:v.n};
        step(v,input,dt,graph);
        body(v,shape);
        safe-=dt;
        const crash=contact(v,shape,traffic.touching(shape),old,dt);
        const riders=inside();
        if(crash>4&&safe<=0){
          safe=2.4;sound('car');
          const angry=riders.length&&riders[Math.floor(Math.random()*riders.length)];
          if(angry){angry.state='kabur';lost++;hud.say('Nabrak! Satu penumpang turun tanpa bayar','bad');}
          else hud.say('Nabrak! Pelan-pelan','bad');
        }
        body(v,shape);
        if((check-=dt)<=0){
          check=.2;
          const where=along(line,v.x,v.n);
          astray=where.off>(v.road?.half??6)+12||backwards(line,where.s,v)?astray+.2:0;
          if(astray<=0){back=null;s=where.s;}
          else if(astray>1.2){
            back=graph.route(v,at(line,Math.min(line.length,s+40),{}));
            astray=.4;
          }
          turn=nextTurn(back??line,back?0:s);
        }
        const stopped=Math.abs(v.speed)<.7;
        door-=dt;
        let busy=false;
        if(stopped){
          // On a wide road they walk over from the pavement.
          const near=(p,key)=>Math.abs((key==='up'?p.s:p.leave)-s)<11&&Math.hypot(p[key].x-v.x,p[key].n-v.n)<24;
          const out=riders.find(p=>near(p,'down')),on=riders.length<seats&&crowd.find(p=>p.state==='tunggu'&&near(p,'up'));
          busy=!!(out||on);
          if(door<=0&&out){
            const pay=ticket(out.leave-out.s,false);
            out.state='turun';out.gone=0;money+=pay;served++;door=.8;
            hud.say('Kiri, Bang! +'+rupiah(pay),'good',1.8);sound('bell');
          }else if(door<=0&&on){
            on.state='naik';door=.75;idle=0;
            hud.say('Naik '+(riders.length+1)+' penumpang','',1.4);
          }
        }
        // Waiting for more people is only patience borrowed from those inside.
        if(stopped&&!busy&&riders.length){
          const before=idle;
          idle+=dt;
          if(before<4&&idle>=4)hud.say('“Jangan kelamaan ngetem, Bang!”','bad');
          if(idle>patience){
            const p=riders[0];
            p.state='kabur';lost++;idle=patience-3;
            hud.say('Kelamaan ngetem, satu penumpang pindah angkot','bad');sound('lose');
          }
        }else idle=Math.max(0,idle-dt*2);
        for(const p of riders)if(p.state==='naik'&&s>p.leave+32){
          const pay=ticket(p.leave-p.s,true);
          p.state='turun';p.gone=9;money+=pay;served++;
          hud.say('Kelewatan! Dibayar setengah, '+rupiah(pay),'bad');
        }
        const next=inside().sort((x,y)=>x.leave-y.leave)[0],wait=crowd.find(p=>p.state==='tunggu'&&p.s>s-6);
        const distance=next?next.leave-s:0;
        const goal=next&&distance<150?{text:'Turunkan penumpang',d:distance,p:next.down,color:0xd6ef57}:
          wait&&inside().length<seats?{text:'Jemput penumpang',d:wait.s-s,p:wait.up,color:0xffb02e}:
          next?{text:'Antar penumpang',d:distance,p:next.down,color:0xd6ef57}:{text:'Ke ujung trayek',d:line.length-s,p:{...at(line,line.length,q),y:1.2},color:0xd6ef57};
        const path=back??line,from=back?along(back,v.x,v.n).s:s,point=ahead(path,from+18);
        const angle=v.heading-Math.atan2(point.n-v.n,point.x-v.x);
        hud.goal(back?'Kembali ke trayek':goal.text,back?'Keluar dari jalur '+trayek.name:(goal.d<10?'Berhenti di sini':metres(Math.max(0,goal.d)))+(turn&&turn.distance<130?' · belok '+turn.side+' '+metres(turn.distance):''),Math.atan2(Math.sin(angle),Math.cos(angle)));
        signs.target(goal.p.x,-goal.p.n,goal.p.y+.05,4.5,34,goal.color);
        signs.path(path,from,stage.time,graph);
        // Only shown while they are losing patience.
        hud.meter(inside().length&&idle>.8?1-idle/patience:null,idle>6?'bad':idle>3?'warn':'');
        hud.stats([['Waktu',minutesText(left),left<30?'bad':''],['Setoran',rupiah(money),money>=target?'good':''],['Kursi',inside().length+'/'+seats]]);
        hud.speed(Math.abs(v.speed)*3.6);
        camera(v,view,dt,aspect(),{gap:11.5,height:6});
      },
      end(){
        const star=money>=target?3:money>=target*.65?2:money>=target*.3?1:0;
        finish({score:money,stars:star,lines:['Trayek '+trayek.name+' '+trayek.note,served+' penumpang diantar',lost?lost+' kabur':'tidak ada yang kabur'],
          rows:[['Setoran penuh',rupiah(target)],['Hasil narik',rupiah(money)],['Masih di dalam',inside().length+' orang']]});
      }
    });
    return true;
  }
  return {
    title:'Sopir Angkot',
    text:'Kejar setoran '+rupiah(target)+' dalam '+shift/60+' menit.',
    how:[['people','Berhenti di dekat orang yang menunggu di kiri'],['seat','Turunkan penumpang di sorot hijau'],['clock','Jangan ngetem kelamaan, penumpang kabur']],
    goal:rupiah(target)+' untuk 3 bintang',pick:'Trayek',
    format:rupiah,
    options:()=>Object.entries(routes).map(([id,r])=>({id,name:r.name,icon:'angkot',note:r.note,on:id===choice})),
    choose(id){choice=id;},
    scene:()=>({density:.1}),
    play
  };
}
