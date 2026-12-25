import { gradient } from './relief.js';
import { view } from './view-size.js';
import { label } from './icons.js';
import * as THREE from 'three';
import {samplePath,elevation} from './transit.js';

const $=id=>document.getElementById(id), clamp=THREE.MathUtils.clamp;
const tour=[
  ['Monas',-884,-640,340,48,25,62],['Bundaran HI',-1370,1480,600,45,35,53],
  ['Gelora Bung Karno',-3601,4134,515,27,38,12],['Jakarta International Stadium',2772,-6199,442,25,42,28],
  ['Kota Tua',-2418,-5080,590,31,48,10],['Kebun Raya Bogor',-4042,45630,1380,26,50,5]
];
const key='jabodetabek.favorites.v1';
export function favoriteList(raw){
  try{
    return JSON.parse(raw).filter(v=>typeof v?.name==='string'&&[v.pos,v.tgt].every(a=>
      Array.isArray(a)&&a.length===3&&a.every(n=>Number.isFinite(n)&&Math.abs(n)<5000000)));
  }catch{return [];}
}

export function cabPosition(run,scale){
  // The cab is the nose of the first carriage and turns with it.
  const d=run.dir, first=(run.cars.length-1)*run.spacing/2, nose=run.spacing*.5+.55;
  const p=samplePath(run.path,run.distance+d*first,{});
  const x=p.x+d*(p.dx*nose-p.dn*2.05),n=p.n+d*(p.dn*nose+p.dx*2.05);
  return {x,y:elevation(run.route,x,n,scale)+2.65,z:-n,dx:d*p.dx,dz:-d*p.dn};
}

export function explorer(camera,controls,canvas,transit,traffic,vista,move,cancel,scale){
  const lens=new THREE.PerspectiveCamera(70,1,.26,740);
  const panel=$('explorePanel'),form=$('saveView'),keys=new Set();
  const eye=new THREE.Vector3(),forward=new THREE.Vector3(),delta=new THREE.Vector3();
  let reel=null;
  let mode='',yaw=0,pitch=0,drag,step=0,run,elapsed=0,index=0,items=[];
  try{items=favoriteList(localStorage.getItem(key));}catch{}
  function open(show,message=''){
    panel.hidden=!show;$('explore').setAttribute('aria-expanded',show);
    $('exploreNote').textContent=message;
    form.elements[0].placeholder='Favorit · '+$('area').textContent;
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  $('explore').onclick=e=>{open(panel.hidden);if(!panel.hidden&&!e.detail)$('closeExplore').focus();};
  $('closeExplore').onclick=()=>{open(false);$('explore').focus();};
  document.addEventListener('pointerdown',e=>{
    if(!panel.hidden && !panel.contains(e.target)&&!$('explore').contains(e.target))open(false);
  });
  function save(){
    try{localStorage.setItem(key,JSON.stringify(items));}
    catch{$('exploreNote').textContent='Favorit hanya tersedia selama sesi ini.';}
    list();
  }
  function list(){
    $('favorites').replaceChildren();
    items.forEach((item,i)=>{
      const row=document.createElement('div'),go=document.createElement('button'),remove=document.createElement('button');
      label(go,item.name,'pin');label(remove,'','close');remove.setAttribute('aria-label','Hapus '+item.name);
      go.onclick=()=>{open(false);move({pos:new THREE.Vector3(...item.pos),tgt:new THREE.Vector3(...item.tgt)});};
      remove.onclick=()=>{items.splice(i,1);save();};
      row.append(go,remove);$('favorites').append(row);
    });
  }
  list();
  form.onsubmit=e=>{
    e.preventDefault();
    const field=form.elements[0];
    items.push({name:field.value.trim()||$('area').textContent,pos:camera.position.toArray(),tgt:controls.target.toArray()});
    field.value='';save();
  };
  function exit(note){
    if(!mode)return;
    mode='';delete document.body.dataset.ride;
    $('ride').hidden=$('pilot').hidden=$('windscreen').hidden=true;
    controls.enabled=true;keys.clear();drag=null;traffic.follow=null;
    cancel();
    if(note)open(true,note);
    const ended=reel?.end;
    reel=null;
    label($('stopRide'),'Keluar');
    ended?.();
  }
  // Hand the camera to a tour. step() moves it and returns the title, or nothing
  // when the tour is over.
  function film(next){
    exit();
    transit.track(null);cancel();open(false);
    reel=next;mode='film';
    document.body.dataset.ride=mode;
    controls.enabled=false;
    $('ride').hidden=false;
    label($('stopRide'),next.stop);
  }
  // A game moves the camera itself. step() returns the pose, or nothing at the end.
  function arcade(next){
    exit();
    transit.track(null);cancel();open(false);
    reel=next;mode='arcade';
    document.body.dataset.ride=mode;
    controls.enabled=false;
  }
  $('stopRide').onclick=()=>exit();
  function visit(){
    const [name,...values]=tour[index];
    $('rideName').textContent='Tur · '+name;
    move(vista(...values));
    index=(index+1)%tour.length;
  }
  function start(button){
    const type=button.dataset.view;
    if(type==='cab'){
      const train=s=>s.cars&&transit.active(s.route)&&cabPosition(s,scale()).y>3;
      const tracked=transit.state.tracked;
      run=tracked&&train(tracked)?tracked:null;
      if(!run){
        let best=Infinity;
        for(const s of transit.running)if(train(s)){
          const p=cabPosition(s,scale());
          const score=Math.hypot(p.x-controls.target.x,p.z-controls.target.z)+(s.stopped?3000:0);
          if(score<best){best=score;run=s;}
        }
      }
      if(!run)return open(true,'Tidak ada kereta di atas tanah. Pilih jam operasional atau ubah filter Transport.');
    }
    transit.track(null);cancel();open(false);
    mode=type;elapsed=step=index=0;
    document.body.dataset.ride=mode;
    controls.enabled=false;
    $('ride').hidden=false;
    $('rideName').textContent=button.textContent;
    $('windscreen').hidden=mode!=='cab';
    if(mode==='tour'){visit();return;}
    camera.getWorldDirection(forward);
    yaw=Math.atan2(forward.x,-forward.z);
    pitch=mode==='drone'?-.45:-.045;
    eye.copy(controls.target);eye.y=mode==='drone'?Math.max(55,eye.y+55):2.87;
    if(mode==='walk'||mode==='drone'){
      $('pilot').hidden=false;
      $('rideName').textContent+=' · Geser untuk melihat';
    }else if(mode!=='cab')traffic.follow={moto:mode==='moto',last:null};
  }
  for(const button of $('modesCamera').children)button.onclick=()=>start(button);
  addEventListener('keydown',e=>{
    if(e.code==='Escape'){
      // A game pauses first. Leaving is a choice in its own menu.
      if(mode==='arcade'&&reel.escape){e.preventDefault();reel.escape();return;}
      // Leave the panel behind a tour open.
      if(mode==='film'||mode==='arcade')e.preventDefault();
      const restore=!panel.hidden||!!mode;
      exit();open(false);
      if(restore)$('explore').focus({preventScroll:true});
      return;}
    if(!mode||mode==='arcade'||e.ctrlKey||e.metaKey||e.altKey||!/^Key[WASDQE]$/.test(e.code))return;
    keys.add(e.code);e.preventDefault();
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>keys.clear());
  for(const b of $('pilot').children){
    b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);};
    b.onlostpointercapture=()=>keys.delete(b.dataset.key);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(mode!=='walk'&&mode!=='drone')return;
    canvas.setPointerCapture(e.pointerId);drag=e;
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  canvas.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.pointerId)return;
    yaw+=(e.clientX-drag.clientX)*view.zoom*.005;
    pitch=clamp(pitch-(e.clientY-drag.clientY)*view.zoom*.005,-1.48,1.4);
    drag=e;
  });
  function update(dt){
    if(!mode)return;
    elapsed+=dt;
    if(mode==='film'){
      const title=reel.step(dt);
      if(!title)exit();
      else if($('rideName').textContent!==title)$('rideName').textContent=title;
      return;
    }
    if(mode==='tour'){
      if(elapsed>=7){elapsed=0;visit();}
      else if(!motion.matches&&elapsed>1.65)camera.position.sub(controls.target).applyAxisAngle(camera.up,dt*.14).add(controls.target);
      return;
    }
    let far=0;
    if(mode==='arcade'){
      const pose=reel.step(dt,lens);
      if(!pose)return exit();
      eye.copy(pose.eye);forward.copy(pose.forward);far=pose.far;
    }else if(mode==='cab'){
      if(!transit.running.includes(run))return exit('Perjalanan kereta selesai.');
      const p=cabPosition(run,scale());
      if(p.y<3)return exit('Kereta memasuki jalur bawah tanah.');
      eye.set(p.x,p.y,p.z);
      forward.set(p.dx,gradient(p.x,p.z,p.dx,p.dz,run.route.mode==='kai')-.053,p.dz);
      const speed=Math.round(run.speed??0);
      const dash=run.route.mode.toUpperCase()+'  •  '+(run.stopped?'Berhenti':speed?speed+' km/jam':'Dalam perjalanan');
      if($('cabDash').textContent!==dash)$('cabDash').textContent=dash;
    }else if(traffic.follow){
      const v=traffic.follow.last;
      if(!v){
        if(elapsed>2)exit('Kendaraan tidak terlihat. Dekati jalan yang ramai dan periksa kepadatan.');
        return;
      }
      if(v.missed>30)return exit('Kendaraan sudah keluar dari ruas jalan.');
      const gap=mode==='moto'?5.7:8.2;
      eye.set(v.x-gap*v.dx,v.y+gap*.57,v.z-gap*v.dz);
      forward.set(v.dx,gradient(v.x,v.z,v.dx,v.dz)-.32,v.dz);
    }else{
      const axis=(a,b)=>Number(keys.has('Key'+a))-Number(keys.has('Key'+b));
      const speed=mode==='walk'?2.3:42, d=dt*speed;
      const f=axis('W','S'),r=axis('D','A');
      eye.x+=d*(f*Math.sin(yaw)+r*Math.cos(yaw));
      eye.z+=d*(-f*Math.cos(yaw)+r*Math.sin(yaw));
      if(mode==='drone')eye.y=clamp(eye.y+d*axis('E','Q'),2.9,950);
      else{
        step+=Math.hypot(f,r)*d;
        eye.y=2.87+.045*Math.sin(step*5);
      }
      forward.set(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw));
    }
    lens.position.copy(eye);
    lens.lookAt(delta.copy(eye).add(forward));
    if(!far)lens.fov=70;
    lens.far=far||(mode==='drone'?Math.max(1100,eye.y*3):740);
    lens.aspect=camera.aspect;lens.updateProjectionMatrix();
    delta.set(eye.x,0,eye.z).sub(controls.target);
    camera.position.add(delta);controls.target.add(delta);
    return lens;
  }
  function add(name,{pos,tgt}){
    items.push({name:name.slice(0,60),pos:pos.toArray(),tgt:tgt.toArray()});
    save();
  }
  return {update,exit,add,film,arcade,close:()=>open(false),get mode(){return mode;}};
}
