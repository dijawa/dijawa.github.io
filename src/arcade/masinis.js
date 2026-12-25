import * as THREE from 'three';
import { samplePath, elevation } from '../transit.js';
import { gradient } from '../relief.js';
import { cabPosition } from '../explore.js';
import { bareLeaves } from '../shaders.js';
import { metres } from './stage.js';
import { nearby } from './ojol.js';
import { body } from './drive.js';

// Masinis KRL: drive a real line with power and brake steps and stop at the
// mark of each platform. Distances run along the track, as in the timetable.
export const lines={
  bogor:{name:'Lin Bogor',route:'krl:bogor',stops:['Juanda','Gondangdia','Cikini','Manggarai']},
  tangerang:{name:'Lin Tangerang',route:'krl:tangerang',stops:['Duri','Grogol','Pesing','Taman Kota']},
  priok:{name:'Lin Tanjung Priok',route:'krl:priok',stops:['Jakarta Kota','Kampung Bandan','Ancol','Jakarta International Stadium']},
  rangkas:{name:'Lin Rangkasbitung',route:'krl:rangkas',stops:['Serpong','Cisauk','Cicayur','Jatake']},
  palur:{name:'Lin Yogyakarta–Palur',route:'kai:palur',stops:['Purwosari','Solo Balapan','Solo Jebres','Palur']}
};
// The high-speed line, with real speeds but without the long way in between.
export const fastLines={
  penuh:{name:'Halim ke Tegalluar',route:'whoosh:jb',stops:['Halim','Karawang','Padalarang','Tegalluar Summarecon']},
  bandung:{name:'Padalarang ke Tegalluar',route:'whoosh:jb',stops:['Padalarang','Tegalluar Summarecon']}
};
const power=[0,.28,.5,.72,.9],brake=[0,.3,.55,.8,1.05,1.4];
export const steps=['EB','B4','B3','B2','B1','N','P1','P2','P3','P4'];
export const stepName=n=>steps[n+5];
export const topSpeed=75,platformSpeed=45,dwell=9;
// Acceleration in m/s² for a step of the lever. Motors weaken with speed.
export const effort=(n,speed,{pull,hold,knee}={pull:1,hold:1,knee:11})=>n>0?power[n]*pull*Math.min(1,knee/Math.max(speed,1)):n<0?-brake[-n]*hold:-.02;
export const legTime=length=>Math.round(length/(topSpeed/3.6)+43);
// How each train handles: pull and hold multiply the steps of the lever, knee
// is the speed where the motors begin to weaken.
export const krl={mode:'krl',lines,first:'bogor',top:topSpeed,platform:platformSpeed,zone:230,leave:90,pull:1,hold:1,knee:11,reach:420,far:1100,clear:1100,
  time:legTime,title:'Masinis KRL',text:'Bawa kereta melewati tiga stasiun berikutnya.'};
export const whoosh={mode:'whoosh',lines:fastLines,first:'penuh',top:350,platform:100,zone:450,leave:300,pull:2.3,hold:1.9,knee:55,reach:2400,far:1900,clear:9000,
  time:length=>Math.round(length/(350/3.6)+82),title:'Masinis Whoosh',text:'Pacu kereta cepat sampai 350 km/jam, lalu berhenti pas di peron.'};
// A bus on its own lane. Others sometimes use that lane too.
export const busLines={
  thamrin:{name:'Koridor 1 · Thamrin',route:'tj:1',stops:['Bundaran HI Astra','MH Thamrin','Kebon Sirih Arah Utara','Monumen Nasional']},
  gambir:{name:'Koridor 2 · Senen',route:'tj:2',stops:['Senen Raya','RSPAD','Pejambon','Gambir']},
  kuningan:{name:'Koridor 6 · Kuningan',route:'tj:6',stops:['Kuningan','Rasuna Said','Karet Kuningan','Kuningan Madya']}
};
export const busway={mode:'tj',lines:busLines,first:'thamrin',top:50,platform:30,zone:75,leave:35,pull:1.7,hold:2.1,knee:9,reach:260,far:900,clear:420,
  time:length=>Math.round(length/(50/3.6)+27),title:'Sopir TransJakarta',text:'Antar penumpang ke tiga halte lewat jalur busway.'};
// What gets in the way of a bus on one leg. An intruder leaves when it hears the
// horn, people on a crossing need the bus to wait.
export function hazards(from,to,random=Math.random){
  const list=[];
  for(let s=from+150+random()*70;s<to-110;s+=190+random()*90){
    const cross=list.length?list.at(-1).kind!=='orang'&&random()<.6:random()<.4;
    list.push({s,kind:cross?'orang':random()<.6?'motor':'mobil',seed:Math.floor(random()*900),side:cross?-6:0,walk:-1,state:'tunggu'});
  }
  return list;
}
// Stretches of a leg that pass behind a dark tunnel: under the ground, and the
// long run at full speed. As [from, to] along the path.
export function shortcuts(route,path,from,to,at=elevation){
  const list=[],p={};
  let start=null,free=from;
  for(let s=from;s<Math.min(to,from+9000);s+=25){
    samplePath(path,s,p);
    const low=at(route,p.x,p.n)<4;
    if(low&&start===null)start=s-60;
    if(!low&&start!==null){list.push([start,s+120]);free=s+120;start=null;}
  }
  if(to-3800-(free+3400)>500)list.push([free+3400,to-3800]);
  return list;
}
export function stationScore(error,late,comfort){
  const place=Math.round(50*Math.max(0,Math.min(1,1-(Math.abs(error)-.5)/11.5)));
  const time=Math.round(Math.max(0,25-Math.max(0,late)));
  return {place,time,ride:Math.round(comfort/4),total:place+time+Math.round(comfort/4)};
}
export const limitAt=(left,behind,kind=krl)=>left<kind.zone||behind<kind.leave?kind.platform:kind.top;

export function step(train,notch,dt,kind=krl){
  // The brake pipe and the motors need a moment to follow the lever.
  const want=train.speed<=0&&notch<=0?0:effort(notch,train.speed,kind);
  const change=(notch===-5?2.4:.9)*kind.hold*dt;
  train.accel+=Math.max(-change,Math.min(change,want-train.accel));
  const before=train.speed;
  train.speed=Math.max(0,train.speed+train.accel*dt);
  train.moved=(before+train.speed)/2*dt;
  train.jolt=before>0&&train.speed===0?-train.accel:0;
  if(train.speed===0&&train.accel<0)train.accel=0;
  return train;
}

export function createMasinis({stage,graph,transit,sound,scale,aspect,traffic,dice=Math.random},kind=krl){
  const bus=kind.mode==='tj';
  const {lines}=kind;
  let line=kind.first;
  const data=transit.data;
  function play(finish){
    const {hud,signs}=stage,choice=lines[line],route=data.routes.find(r=>r.id===choice.route),path=route.paths[0];
    const calls=choice.stops.map(name=>path.calls.findIndex(([id])=>data.stops[id].name===name));
    if(calls.includes(-1))return false;
    const model=route.runs.find(r=>r.path===path&&(bus||r.dir===1&&r.cars));
    if(!model)return false;
    const run={route,path,id:model.id,calls:model.calls,dir:1,direction:model.direction,shift:0,cars:model.cars,spacing:model.spacing,
      from:choice.stops[0],to:choice.stops.at(-1),distance:path.calls[calls[0]][1],speed:0,stopped:true,atTime:0,call:null};
    const half=bus?6:(run.cars.length*run.spacing)/2+.55,train={speed:0,accel:0,moved:0,jolt:0},point={},near={};
    // Another service must not run through this train or stand on its track.
    run.clears=other=>{
      if(bus?!!other.cars:!other.cars||(kind.mode==='whoosh')!==(other.route.mode==='whoosh')||other.route.mode==='mrt'||other.route.mode==='lrt')return false;
      samplePath(other.path,other.distance,near);
      return Math.hypot(near.x-point.x,near.n-point.n)<kind.clear&&(near.dx*point.dx+near.dn*point.dn)*other.dir>0;
    };
    let index=1,phase='pintu',open=0,used=0,comfort=100,over=0,outside=false,held=-1,alarm=0,since=0,jumps=[],plan=0,dark=null,blocks=[],calm=0;
    const results=[],target=()=>path.calls[calls[index]][1];
    const doors=stop=>{phase='pintu';open=0;run.call={index:calls[stop],arrive:0,depart:dwell};run.atTime=0;};
    function mark(){
      samplePath(path,target()+half,near);
      const y=Math.max(1,elevation(route,near.x,near.n,scale()));
      const stop=data.stops[path.calls[calls[index]][0]],side=bus?(Math.sign((stop.x-near.x)*near.dn-(stop.n-near.n)*near.dx)||1)*2.1:5.4;
      signs.target(near.x-near.dn*side,-near.n-near.dx*side,y+.6,1.6,9,0xffb02e);
    }
    const depart=()=>{
      since=run.distance;dark=null;
      jumps=kind.mode==='whoosh'?shortcuts(route,path,since,target()):[];
      blocks=bus?hazards(since,target(),dice):[];
      plan=blocks.filter(b=>b.kind==='orang').length*5+kind.time(target()-since-jumps.reduce((n,[a,b])=>n+b-a,0));
    };
    const next=()=>{
      index++;used=0;comfort=100;over=0;
      if(index<calls.length){depart();mark();return true;}
      return false;
    };
    function arrive(error){
      const late=used-plan,mark_=stationScore(error,late,comfort);
      results.push({name:choice.stops[index],error,late,...mark_});
      hud.say(mark_.total+' poin · '+(Math.abs(error)<=1?'pas di tanda!':(error>0?'lewat ':'kurang ')+Math.abs(error).toFixed(1).replace('.',',')+' m'),mark_.total>=75?'good':'',4);
      sound(mark_.total>=75?'win':'bell');
      doors(index);
      held=index;
    }
    samplePath(path,run.distance,point);
    depart();mark();doors(0);
    transit.guest=run;
    hud.say('Pintu ditutup sebentar lagi. Siapkan tuas ke '+stepName(1),'',4);
    // The rest of the traffic sees the bus, and the things in its way are drawn here.
    const shape={},cabin={spec:{length:6,width:1.28},x:0,n:0,heading:0,speed:0},matrix=new THREE.Matrix4(),tint=new THREE.Color(),spotAt={};
    if(bus)bareLeaves.value=24;
    if(bus)traffic.player={body:body(cabin,shape),engine:'car',draw(fleet,actors,time){
      for(const b of blocks){
        if(Math.abs(b.s-run.distance)>240||b.state==='pergi')continue;
        samplePath(path,b.s,spotAt,true);
        const x=spotAt.x-spotAt.dn*b.side,n=spotAt.n+spotAt.dx*b.side,y=Math.max(1,elevation(route,spotAt.x,spotAt.n,scale())),a=Math.atan2(spotAt.dn,spotAt.dx);
        if(b.kind==='orang'){
          const go=b.state==='jalan';
          for(let i=0;i<3;i++)actors.person(b.seed+i,x+spotAt.dx*(i-1)*.9,y+.18,-(n+spotAt.dn*(i-1)*.9),a-Math.PI/2,go?b.walk+i*.4:null,0,undefined,undefined,true);
        }else fleet.draw({type:b.kind==='motor'?'moto':['mpv','car','hatch','suv'][b.seed%4],color:tint.setHSL(b.seed/900,.5,.42),travel:b.s,i:b.seed},matrix.makeRotationY(a+(b.state==='minggir'?.22:0)).setPosition(x,y+.2,-n));
      }
    }};
    // Everything that happens between two stops.
    function clear(dt){
      const front=run.distance+half;
      calm-=dt;
      for(const b of blocks){
        const gap=b.s-front;
        if(b.kind==='orang'){
          if(b.state==='tunggu'&&gap<78&&gap>10){b.state='jalan';b.side=-6;b.walk=0;hud.say('Ada yang menyeberang. Berhenti dulu!','bad',2.4);}
          if(b.state==='jalan'){b.walk+=dt;b.side+=dt*1.7;if(b.side>6)b.state='sampai';}
          // They always step back in time.
          if(b.state==='jalan'&&gap<2.2&&gap>-3&&Math.abs(b.side)<2.6&&train.speed>.8){
            b.state='pergi';train.speed=0;train.accel=0;comfort=Math.max(0,comfort-45);calm=3;sound('lose');hud.say('Hampir menabrak penyeberang!','bad',3);
          }
        }else{
          if(b.state==='tunggu'&&gap<150)b.state='halangi';
          if(b.state==='halangi'||b.state==='minggir')b.s+=dt*(b.kind==='motor'?6:5);
          if(b.state==='minggir'){b.side+=dt*2.6;if(b.side>5)b.state='pergi';}
          if(b.state==='halangi'&&b.s>target()-55)b.state='minggir';
          if(b.state!=='pergi'&&gap<2&&gap>-6&&Math.abs(b.side)<2&&train.speed>(b.kind==='motor'?6:5)){
            b.state='minggir';train.speed*=.3;train.accel=0;comfort=Math.max(0,comfort-35);calm=3;sound('car');hud.say('Menyenggol penerobos busway!','bad',3);
          }
        }
      }
    }
    const horn=()=>{
      sound(bus?'bus':'train');
      for(const b of blocks)if(b.state==='halangi'&&b.s-run.distance<75){b.state='minggir';hud.say('Penerobos busway minggir','good',1.6);}
    };
    const windscreen=document.getElementById('windscreen');
    const look=()=>{windscreen.hidden=outside;};
    look();
    hud.meter(null);
    stage.show({
      controls:{lever:[-5,4],name:stepName,buttons:[['camera','Kamera','photo'],['action','Klakson','horn']],
        keys:[['↑','Tambah gas'],['↓','Rem'],['C','Kamera'],['Spasi','Klakson'],['P','Jeda']]},
      press(name){if(name==='camera'){outside=!outside;look();}else horn();},
      map:()=>({x:point.x,n:point.n,heading:Math.atan2(point.dn,point.dx),reach:kind.reach,roads:kind.mode==='whoosh'?[]:nearby(graph,point,420),line:{p:path.points},
        dots:calls.map(c=>data.stops[path.calls[c][0]]).map((s,i)=>({x:s.x,n:s.n,color:i===index?'#f09a14':'#7d8f88'}))}),
      step(dt,input,view){
        if(phase==='pintu'){
          open+=dt;run.atTime=open;run.stopped=true;run.speed=0;
          if(input.notch>0)stage.notch(0);
          if(open>=dwell){
            if(held===index){
              held=-1;
              if(!next())return false;
            }
            phase='jalan';
            hud.say('Pintu tertutup. Berangkat ke '+choice.stops[index],'good');
          }
        }else{
          used+=dt;
          step(train,input.notch,dt,kind);
          run.distance+=train.moved;
          if(bus)clear(dt);
          // The picture is dark for a moment, and the way goes on further ahead.
          if(jumps.length&&!dark&&run.distance>=jumps[0][0]-train.speed*.45){
            const [from,to]=jumps.shift();
            dark={by:to-from,wait:.45};
            hud.dark(from-since<1500&&to-from<9000?'Masuk terowongan':'Melaju '+metres(to-from)+' ke '+choice.stops[index]);
          }
          if(dark&&(dark.wait-=dt)<=0){run.distance+=dark.by;dark=null;}
          run.speed=train.speed*3.6;
          run.stopped=false;run.call=null;
          const left=target()-run.distance,limit=limitAt(left,run.distance-since,kind);
          if(train.accel<-.95*kind.hold)comfort-=dt*9;
          if(train.jolt>.45*kind.hold)comfort-=(train.jolt/kind.hold-.45)*45;
          over=run.speed>limit+3?over+dt:0;
          if(over>1.2){
            comfort-=dt*7;
            if((alarm-=dt)<=0){alarm=3;hud.say('Terlalu cepat! Batas '+limit+' km/jam','bad',1.8);}
          }else alarm=0;
          comfort=Math.max(0,comfort);
          if(left<-26){
            results.push({name:choice.stops[index],error:-left,late:0,place:0,time:0,ride:0,total:0});
            hud.say('Kebablasan! '+choice.stops[index]+' terlewat','bad',4);
            sound('lose');
            if(!next())return false;
          }else if(train.speed===0&&input.notch<=0&&Math.abs(left)<=12)arrive(-left);
          const rest=plan-used;
          // Without the part that will pass in the dark.
          const away=target()-run.distance-(dark?.by??0)-jumps.reduce((n,[a,b])=>n+b-a,0);
          const block=blocks.find(b=>b.s>run.distance&&b.s-run.distance<95&&(b.state==='halangi'||b.state==='jalan'));
          if(block)hud.goal(block.kind==='orang'?'Tunggu penyeberang':'Ada penerobos busway',block.kind==='orang'?'Rem dan tunggu mereka lewat':'Klakson supaya minggir');
          else hud.goal('Berhenti di '+choice.stops[Math.min(index,calls.length-1)],(away<60?'Sisa '+away.toFixed(1).replace('.',',')+' m':'Sisa '+metres(away))+
            // At 0.7 m/s² this is where braking has to begin.
            (train.speed>2&&train.accel>-.3*kind.hold&&away<train.speed**2/(1.4*kind.hold)+train.speed*2.5?' · mulai mengerem':''));
          hud.dock(away);hud.speed(run.speed,limit);
          hud.stats([[rest>=0?'Jadwal':'Telat',Math.ceil(Math.abs(rest))+' dtk',rest<0?'bad':''],['Nyaman',Math.round(comfort)+'%',comfort<45?'bad':comfort<75?'warn':''],['Nilai',String(results.reduce((n,r)=>n+r.total,0))]]);
        }
        if(phase==='pintu'){
          const last=held===calls.length-1;
          hud.goal(held<0?choice.stops[0]:choice.stops[held],last?'Perjalanan selesai':'Penumpang naik dan turun · '+Math.max(1,Math.ceil(dwell-open))+' dtk');
          hud.stats([['Berikutnya',choice.stops[held<0?1:Math.min(held+1,calls.length-1)]],['Nilai',String(results.reduce((n,r)=>n+r.total,0))]]);
          hud.dock(null);hud.speed(0);
        }
        samplePath(path,run.distance,point,bus);
        const cab=bus?{x:point.x+point.dx*6.3,y:Math.max(1,elevation(route,point.x,point.n,scale()))+2.4,z:-point.n-point.dn*6.3,dx:point.dx,dz:-point.dn}:cabPosition(run,scale());
        if(bus){Object.assign(cabin,{x:point.x,n:point.n,heading:Math.atan2(point.dn,point.dx),speed:train.speed});body(cabin,shape);}
        if(outside){
          const wide=aspect()<.8?1.5:1,[back,out]={whoosh:[15,7/wide],tj:[17,7/wide]}[kind.mode]??[9,13];
          // From the open side of the track, looking at the cab and the mark.
          // Low enough to look under the roof of a station.
          view.eye.set(cab.x-(cab.dx*back+cab.dz*out)*wide,cab.y+1.7,cab.z-(cab.dz*back-cab.dx*out)*wide);
          view.forward.set(cab.x+cab.dx*5-view.eye.x,cab.y-view.eye.y,cab.z+cab.dz*5-view.eye.z);
          view.fov=52;
        }else{
          view.eye.set(cab.x,cab.y,cab.z);
          view.forward.set(cab.dx,gradient(cab.x,cab.z,cab.dx,cab.dz)-.053,cab.dz);
          view.fov=aspect()<.8?78:66;
        }
        view.far=kind.far;
      },
      end(){
        transit.guest=null;if(bus){traffic.player=null;bareLeaves.value=0;}windscreen.hidden=true;
        // Every line counts to 300, however many stops it has.
        const score=Math.round(results.reduce((n,r)=>n+r.total,0)*3/(calls.length-1));
        finish({score,stars:score>=240?3:score>=160?2:score>=60?1:0,lines:[choice.name,results.length+' dari '+(calls.length-1)+(bus?' halte':' stasiun'),'Nilai penuh 300'],
          rows:results.map(r=>[r.name,r.total?r.total+' · meleset '+Math.abs(r.error).toFixed(1).replace('.',',')+' m'+(r.late>0?' · telat '+Math.round(r.late)+' dtk':''):'Terlewat'])});
      }
    });
    return true;
  }
  return {
    title:kind.title,
    text:kind.text,
    how:[['gas','Geser tuas ke atas untuk gas, ke bawah untuk rem'],['pin',bus?'Berhenti tepat di tanda kuning halte':'Berhenti tepat di tanda kuning peron'],bus?['horn','Klakson penerobos busway, tunggu penyeberang']:['smile','Rem halus dan patuhi batas kecepatan']],
    goal:'240 poin untuk 3 bintang',pick:bus?'Koridor':'Lintas',
    format:n=>n+' poin',
    options:()=>Object.entries(lines).map(([id,l])=>({id,name:l.name,icon:bus?'bus':'train',note:bus?'ke '+l.stops.at(-1).replace('Monumen Nasional','Monas'):kind.mode==='whoosh'?l.stops.length-1+' perhentian':l.stops[0]+' ke '+l.stops.at(-1).replace('Jakarta International Stadium','JIS'),on:id===line})),
    choose(id){line=id;},
    play
  };
}
