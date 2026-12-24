import * as THREE from 'three';
import { airliner } from '../models/airliners.js';
import { angle, cgkPoint } from '../cgk-layout.js';
import { runways } from '../runways.js';
import { metres } from './stage.js';

// Pilot: bring an airliner down on runway 07L of Soekarno-Hatta, or on the
// runway of Juanda or Yogyakarta. Everything is
// measured from the runway: u metres along it, v metres to its right, h above.
const clamp=THREE.MathUtils.clamp;
export const runway={from:-1800,to:1800,half:24,aim:-1450}, slope=Math.tan(3*Math.PI/180);
export const glide=u=>Math.max(0,(runway.aim-u)*slope);
// Every runway starts at the same u, so that the approach is the same.
const strip=({x,z,angle,length})=>{
  const c=Math.cos(angle),s=Math.sin(angle);
  return {angle,to:runway.from+length,point:(u,v)=>{u-=runway.from+length/2;return [x+c*u+s*v,z-s*u+c*v];}};
};
export const airports={
  cgk:{name:'Soekarno-Hatta',note:'Landasan 07L',city:'Jakarta',angle,to:runway.to,point:cgkPoint},
  juanda:{name:'Juanda',note:'Landasan 10',city:'Surabaya',...strip(runways.juanda)},
  yia:{name:'YIA',note:'Landasan 11',city:'Yogyakarta',...strip(runways.yia)}
};
export const skies={
  cerah:{name:'Pagi cerah',note:'Angin tenang',icon:'sun',wind:1.5,gust:.5,scene:{weather:'sun',time:8*60}},
  malam:{name:'Malam',note:'Ikuti lampu',icon:'moon',wind:3,gust:1,scene:{weather:'sun',time:20*60}},
  hujan:{name:'Hujan berangin',note:'Angin samping',icon:'rain',wind:6.5,gust:2.4,scene:{weather:'rain',time:15*60}}
};
export const start=(random=Math.random)=>({u:-8400,v:(random()<.5?-1:1)*(180+random()*140),h:glide(-8400)+(random()-.5)*70,
  turn:0,bank:0,climb:-72*slope,speed:72,down:false});

// Without input the plane keeps to a three degree slope. Close to the ground the
// same pull on the stick rounds the descent off.
export function fly(p,input,dt,wind=0){
  if(!p.down){
    p.bank+=(input.steer*.42-p.bank)*Math.min(1,dt*2.2);
    p.turn+=Math.tan(p.bank)*9.8/p.speed*1.7*dt;
    // Letting go of the stick also lines the nose up again, slowly.
    if(Math.abs(input.steer)<.08)p.turn-=p.turn*Math.min(1,dt*.35);
    p.turn=clamp(p.turn,-.5,.5);
    const flare=p.h<14&&input.thrust>.05,want=flare?-.95-(1-input.thrust)*2:-p.speed*slope+input.thrust*(input.thrust>0?7.5:6);
    p.climb+=(want-p.climb)*Math.min(1,dt*(flare?1.6:1.3));
    if(p.h<14)p.speed+=(64-p.speed)*Math.min(1,dt*.3);
    p.h+=p.climb*dt;
    p.v+=(Math.sin(p.turn)*p.speed+wind)*dt;
  }else{
    p.bank*=1-Math.min(1,dt*4);p.climb=0;p.h=0;
    p.turn+=input.steer*dt*.22*Math.min(1,p.speed/20);
    p.turn-=p.turn*Math.min(1,dt*(Math.abs(input.steer)<.08?1.4:.2));
    p.speed=Math.max(0,p.speed-dt*(input.brake||input.action?4.6:1.5));
    p.v+=Math.sin(p.turn)*p.speed*dt;
  }
  p.u+=Math.cos(p.turn)*p.speed*dt;
  return p;
}
// Up to 100 points: rings, touchdown and roll-out.
export function landingScore({rings,all,sink,v,u,stopped}){
  const soft=Math.round(30*clamp((4.2-sink)/3,0,1)),middle=Math.round(15*clamp(1-(Math.abs(v)-2)/16,0,1)),
    zone=Math.round(15*clamp(1-(Math.abs(u-(runway.aim+180))-220)/900,0,1)),stop=stopped?10:0,gates=Math.round(30*rings/all);
  return {gates,soft,middle,zone,stop,total:gates+soft+middle+zone+stop};
}
const touch=sink=>sink<1.3?'Mulus sekali':sink<2.3?'Mulus':sink<3.4?'Agak keras':'Keras';

export function createPilot({stage,world,sound,aspect,dice=Math.random}){
  let sky='cerah',port='cgk',plane=null,hoops=null;
  const gates=Array.from({length:12},(_,i)=>-7700+i*500);
  function build(){
    // A made-up airline, as not every landing goes well.
    plane=airliner('A320','XX');
    const ring=new THREE.TorusGeometry(1,.045,6,40);
    hoops=new THREE.InstancedMesh(ring,new THREE.MeshBasicMaterial({color:0xd6ef57,toneMapped:false,fog:false,transparent:true,opacity:.85}),gates.length);
    hoops.setColorAt(0,new THREE.Color());hoops.frustumCulled=false;
    world.add(plane,hoops);
  }
  function play(finish){
    if(!plane)build();
    const {hud,signs}=stage,chosen=skies[sky],{angle,point,to,city,name}=airports[port],p=start(dice),matrix=new THREE.Matrix4(),paint=new THREE.Color(),eye=new THREE.Vector3(),size=new THREE.Vector3();
    const side=dice()<.5?-1:1,passed=gates.map(()=>0),windscreen=document.getElementById('windscreen');
    // The runway looks east, the model looks along negative z.
    const at=(u,v,h,out=eye)=>{const [x,z]=point(u,v);return out.set(x,1.55+h,z);};
    const width=i=>30+(gates.length-1-i)*2.2,level=angle;
    let time=0,cockpit=false,done=0,sink=0,spotU=0,spotV=0,failed='',warned=0,near=0;
    function paintGates(){
      gates.forEach((u,i)=>{
        at(u,0,glide(u));
        const r=passed[i]?0:width(i);
        hoops.setMatrixAt(i,matrix.makeRotationY(level+Math.PI/2).scale(size.set(r||1e-4,r||1e-4,r||1e-4)).setPosition(eye));
        hoops.setColorAt(i,paint.set(i===near?0xffb02e:0xd6ef57));
      });
      hoops.instanceMatrix.needsUpdate=hoops.instanceColor.needsUpdate=true;
    }
    plane.visible=hoops.visible=true;paintGates();
    windscreen.hidden=true;hud.meter(null);
    hud.say('Terbang lewat lingkaran menuju landasan','',4.5);
    stage.show({
      controls:{stick:'fly',buttons:[['camera','Kamera','photo'],['action','Rem','brake']],keys:[['← →','Belok'],['↑ ↓','Naik, turun'],['Spasi','Rem di landasan'],['C','Kamera'],['P','Jeda']]},
      press(name){if(name==='camera'){cockpit=!cockpit;windscreen.hidden=!cockpit;plane.visible=!cockpit;}},
      map:()=>{const [x,z]=point(p.u,p.v);const line=[point(-9000,0),point(to,0)];
        return {x,n:-z,heading:-angle-p.turn+0,reach:Math.max(900,Math.min(5200,(runway.from-p.u)*1.05)),line:{p:line.flatMap(([a,b])=>[a,-b])},
          dots:[{x:point(runway.aim,0)[0],n:-point(runway.aim,0)[1],color:'#f09a14'}]};},
      step(dt,input,view){
        time+=dt;
        const gust=Math.sin(time*.9)*.6+Math.sin(time*2.3+1)*.4,wind=side*(chosen.wind+chosen.gust*gust),air=clamp(p.h/60,0,1);
        if(done<=0){
          fly(p,input,dt,p.down?0:wind*(.35+.65*air));
          if(!p.down)p.climb+=chosen.gust*Math.sin(time*1.7+2)*.7*dt*air;
        }
        // --- rings
        while(near<gates.length&&p.u>gates[near]){
          const miss=Math.hypot(p.v,p.h-glide(gates[near]));
          if(miss<width(near)){passed[near]=1;sound('bell');}
          else hud.say(p.h>glide(gates[near])+width(near)*.6?'Ketinggian':p.h<glide(gates[near])-width(near)*.6?'Kerendahan':'Lingkaran terlewat','bad',1.2);
          near++;paintGates();
        }
        // --- ground
        const cancel=text=>{failed=text;done=2.6;sound('lose');hud.say(text,'bad',2.6);};
        // The approach is broken off before anything outside the runway is near.
        if(done>0&&failed&&!p.down){p.climb+=(11-p.climb)*Math.min(1,dt*2);p.h=Math.max(0,p.h+p.climb*dt);p.u+=p.speed*dt;}
        else if(!p.down&&!done&&p.h<24&&(p.u<runway.from-260||Math.abs(p.v)>runway.half+14&&p.h<12))
          cancel(p.u<runway.from-260?'Terlalu rendah. Pendaratan dibatalkan':'Melenceng dari landasan. Pendaratan dibatalkan');
        else if(!p.down&&!done&&p.u>to-300)cancel('Landasan terlewat. Pendaratan dibatalkan');
        else if(!p.down&&!done&&p.h<=0){
          sink=-p.climb;spotU=p.u;spotV=p.v;p.h=0;
          if(Math.abs(p.v)>runway.half+4||p.u<runway.from)cancel('Bukan di landasan. Pendaratan dibatalkan');
          else if(sink>5.2)cancel('Terlalu keras. Pendaratan dibatalkan');
          else{p.down=true;sound(sink<2.3?'win':'bell');hud.say(touch(sink)+'! Tahan rem dan jaga garis tengah',sink<2.3?'good':'',3.4);}
        }else if(p.down&&!done){
          if(Math.abs(p.v)>runway.half+8)cancel('Keluar dari landasan');
          else if(p.u>to)cancel('Landasan habis');
          else if(p.speed<9){done=2;hud.say('Selamat datang di '+city+'!','good',2);sound('win');}
        }
        if(done>0&&(done-=dt)<=0)return false;
        // --- panel
        const left=runway.aim-p.u,off=p.h-glide(p.u),low=!p.down&&left>600&&off<-28,high=!p.down&&left>600&&off>38;
        if(low&&time>warned){warned=time+3;hud.say('Terlalu rendah, tarik naik!','bad',1.6);}
        const next=near<gates.length?{u:gates[near],h:glide(gates[near])}:{u:runway.aim+250,h:0};
        if(p.down)hud.goal('Berhenti di landasan','Rem · sisa '+metres(to-p.u));
        else hud.goal(near<gates.length?'Lingkaran '+(near+1)+' dari '+gates.length:p.h<16?'Tahan naik supaya mulus':'Mendarat di tanda landasan',
          metres(Math.max(0,runway.from-p.u))+' ke landasan'+(low?' · kerendahan':high?' · ketinggian':''),Math.atan2(-p.v,next.u-p.u)-p.turn);
        hud.stats([['Tinggi',Math.round(p.h)+' m',low?'bad':high?'warn':''],['Turun',(-p.climb).toFixed(1).replace('.',',')+' m/s',-p.climb>5&&p.h<40?'bad':''],['Laju',Math.round(p.speed*3.6)+''],['Lingkaran',passed.reduce((a,b)=>a+b,0)+'/'+gates.length]]);
        if(!p.down){at(runway.aim+250,0,0);signs.target(eye.x,eye.z,1.7,16,near<gates.length?1:46,0xffb02e);}else signs.clear();
        // --- pictures
        const yaw=angle-Math.PI/2-p.turn,nose=p.down?0:clamp(p.climb/p.speed+(p.h<14?.09:.05),-.12,.12);
        at(p.u,p.v,p.h,plane.position);
        plane.rotation.set(nose,yaw,-p.bank,'YXZ');
        const fx=-Math.sin(yaw),fz=-Math.cos(yaw),tall=aspect()<.8;
        if(cockpit){
          view.eye.set(plane.position.x+fx*15,plane.position.y+3.6,plane.position.z+fz*15);
          view.forward.set(fx,-.055+nose*.5,fz);
          view.fov=tall?74:62;
        }else{
          const back=tall?92:70,up=tall?24:17;
          view.eye.set(plane.position.x-fx*back,plane.position.y+up,plane.position.z-fz*back);
          view.forward.set(fx*(back+120),-up-4,fz*(back+120));
          view.fov=tall?66:54;
        }
        view.far=4200;
      },
      end(){
        plane.visible=hoops.visible=false;windscreen.hidden=true;
        const rings=passed.reduce((a,b)=>a+b,0),ok=p.down&&!failed;
        const s=ok?landingScore({rings,all:gates.length,sink,v:spotV,u:spotU,stopped:p.speed<9}):{gates:Math.round(30*rings/gates.length)};
        const score=ok?s.total:s.gates;
        finish({score,stars:!ok?0:score>=85?3:score>=65?2:1,lines:[name,chosen.name,ok?touch(sink)+', '+sink.toFixed(1).replace('.',',')+' m/dtk':failed||'Belum mendarat'],
          rows:[['Lingkaran',rings+' dari '+gates.length+' · '+s.gates],...(ok?[['Kelembutan',s.soft+' dari 30'],['Garis tengah',s.middle+' dari 15'],['Titik mendarat',s.zone+' dari 15'],['Berhenti aman',s.stop+' dari 10']]:[])]});
      }
    });
    return true;
  }
  return {
    title:'Pilot Mendarat',
    text:'Bawa pesawat turun di Soekarno-Hatta, Juanda, atau YIA.',
    how:[['pin','Lewati lingkaran sampai ke landasan'],['up','Dekat tanah, tahan naik supaya mendarat mulus'],['brake','Rem sampai berhenti di garis tengah']],
    goal:'85 poin untuk 3 bintang',pick:'Cuaca',
    format:n=>n+' poin',
    options:()=>Object.entries(skies).map(([id,s])=>({id,name:s.name,icon:s.icon,note:s.note,on:id===sky})),
    places:{title:'Bandara',list:()=>Object.entries(airports).map(([id,a])=>({id,name:a.name,icon:'plane',note:a.note,on:id===port}))},
    // Older links only name the weather, which meant Soekarno-Hatta.
    option:()=>port==='cgk'?sky:port+'-'+sky,
    adopt(id){
      const [,a='cgk',b]=/^(?:([a-z]+)-)?([a-z]+)$/.exec(id)??[];
      if(airports[a]&&skies[b]){port=a;sky=b;}
    },
    choose(id){if(airports[id])port=id;else sky=id;},
    scene:()=>skies[sky].scene,
    play
  };
}
