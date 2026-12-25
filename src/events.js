import { projectOn } from './relief.js';
import * as THREE from 'three';
import { view as size } from './view-size.js';
import { label } from './icons.js';

import * as laga from './models/laga.js';
import * as banjir from './models/banjir.js';
import * as kebakaran from './models/kebakaran.js';
import * as lomba from './models/lomba.js';
import * as konser from './models/konser.js';
import { incidents, incidentScene } from './incidents.js';
import { cutPower } from './outage.js';
import { calendarDay, exodus, seasons } from './lebaran.js';
import { bringScene, regionEvents } from './daerah.js';

// Scene metres, local +Z faces the street. Ground heights are measured on
// the landmark tiles, independently of the unscaled height of each person.
export const eventSites=[
  // South plaza, the north-west roadway of the roundabout facing Thamrin,
  // then the apron between the Senayan gate and the near lanes of Gatot Subroto.
  ['monas','demo','Monas',-884,-578,1.406,0,58,16,56,22,33,'Pelataran selatan'],
  ['hi','demo','Bundaran HI',-1367.94,1468.88,1.23,-46,13,44,58,24,36,'Jalan di depan Plaza Indonesia',
    {road:true,closure:[14,44]}],
  ['dpr','demo','DPR/MPR',-3544.52,2953.39,1.391,130,40,36,60,-16,33,'Depan gerbang Gatot Subroto',
    {closure:[38,27.5]}],
  ['august','ceremony','Upacara 17 Agustus',-1208,-1143,1.5,2,30,27,74,9,29,'Istana Merdeka, Jakarta',{reach:75}],
  ['hut','birthday','HUT Jakarta',-884,-640,1.406,0,57,57,205,28,47,'Monas',{reach:130}],
  ['betawi','food','Festival Kuliner Betawi',-884,-640,1.406,0,69,69,220,-25,49,'Monas',{reach:135}],
  // `monument` is the way to the tower, `view` a camera that shows the whole scene,
  // `portrait` one for upright phones, `start` the hour to arrive at.
  ['newyear','newyear','Tahun Baru di Monas',-946,-640,1.406,270,12.4,15,30,20,22,'Panggung dan kembang api',
    {monument:[62,0],reach:320,far:3200,view:[-884,-640,340,24,12,122],start:23.75+14.75/60}],
  // The rest area at Cibitung lies along the toll road, local +Z faces it.
  ['mudik','mudik','Mudik se-Jawa',22614.6,9957.7,1.14,160.26,33,36,60,20,30,'Tol Merak sampai Probolinggo, pantura',
    {road:true,reach:330,view:[22590,9893,128,-50,27,3],start:7.5}],
  // One-way street between the mosque and the cathedral, local +X follows the traffic.
  ['takbiran','takbiran','Malam Takbiran',-262,-1277,1.23,115.4,96,9,34,20,24,'Antara Istiqlal dan Katedral',
    {road:true,reach:260,closure:[104,7.5],view:[-325,-1250,176,48,27,18],portrait:[-270,-1262,112,34,30,2],start:19.5}],
  // The yard of the cathedral, local +Z points away from its front.
  ['natal','natal','Malam Natal',-246.37,-1305.93,1.3,-63,37,16,75,8,26,'Halaman Gereja Katedral',
    {reach:90,view:[-243,-1306,102,-52,26,17],portrait:[-245,-1306,84,-60,26,17],start:19}],
  // The courtyard between the shops, and the straight southern carriageway of Jalan Pancoran.
  ['imlek','imlek','Imlek di Pantjoran PIK',-10189,-10143,1.3,-41.83,57,8.3,60,20,30,'Barongsai dan liong',
    {reach:80,view:[-10182,-10137,54,52,37,3],portrait:[-10187,-10141,62,48,36,3],start:18.75}],
  ['capgomeh','capgomeh','Kirab Cap Go Meh',-2449.3,-4390.9,1.16,-27.46,78,8,60,20,30,'Jalan Pancoran, Glodok',
    {road:true,reach:100,closure:[80,6.5],view:[-2440,-4386,64,10,34,3],portrait:[-2440,-4386,66,48,36,3],start:16.5}],
  // A side street of Menteng, local +X runs north. The dark area is in `outage.js`.
  ['padam','padam','Mati lampu',-895.2,1470,1.05,90,17,12,60,20,30,'Menteng dan Bundaran HI',
    {road:true,reach:40,view:[-1040,1500,1650,40,36,10],portrait:[-1040,1500,2100,40,46,10],start:20}],
  // The empty pier east of the container berth. Local -Z is the open sea.
  ['port','port','Pelabuhan sibuk',6611.9,-9200.5,1.45,-1.02,140,62,300,30,34,'Tanjung Priok',
    {road:true,reach:420,far:2400,closure:[141,63],view:[6620,-9252,250,-32,35,6],portrait:[6625,-9250,330,-52,38,6],start:16}],
  // These scenes keep their place, sounds and schedule in their own files.
  ['laga','laga','Laga malam di GBK',...laga.place],
  ['banjir','banjir','Banjir besar',...banjir.place],
  ['kebakaran','kebakaran','Kebakaran kampung',...kebakaran.place],
  ['lomba','lomba','17 Agustus di kampung',...lomba.place],
  ['konser','konser','Konser besar',...konser.place]
].map(([id,kind,name,x,z,base,rotation,w,d,height,offset,elevation,location,extra],i)=>({
  id,kind,name,x,z,base,angle:THREE.MathUtils.degToRad(rotation),w,d,height,
  bearing:rotation+offset,elevation,location,seed:(i+1)*1000,
  color:({demo:'#833e91',ceremony:'#ac2635',birthday:'#006862',food:'#954207',newyear:'#4b2f9c',mudik:'#1f6f8b',takbiran:'#1d6b3a',natal:'#a3202f',imlek:'#b3261e',capgomeh:'#b3261e',padam:'#3d4b5c',port:'#1d5478',laga:'#a01c2c',banjir:'#2b6777',kebakaran:'#b8431a',lomba:'#c5202e',konser:'#6b2fa0'})[kind],...extra
}));

export function setupEvents(scene, focusSite) {
  const motion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const active = new Set();
  let revision = 0, elapsed = 0, labels = false;
  // One switch for the pins of every event and incident.
  const labelSwitch=document.getElementById('eventLabels');
  if(labelSwitch)labelSwitch.onclick=()=>{
    labels=labelSwitch.classList.toggle('on');
    labelSwitch.setAttribute('aria-pressed',String(labels));
  };
  const screen = new THREE.Vector3();
  const placed = [], sites = [];
  const incidentList=document.getElementById('incidentSites'),regionList=document.getElementById('regionSites');
  const lebaranList=document.getElementById('lebaranSites')??regionList;
  for (const config of [...eventSites,...(regionList?regionEvents:[]),...(incidentList?incidents:[])]) {
    const {kind,name,x,z,base,angle,color,location}=config;
    const point=new THREE.Vector3(x,base+.025,z);
    const row = document.createElement('div');
    const toggle = document.createElement('button');
    toggle.className = 'switch';
    toggle.setAttribute('data-event', config.id);
    toggle.textContent = name;
    if (location) {
      const subtitle = document.createElement('small');
      subtitle.textContent = location;
      toggle.append(subtitle);
    }
    const focus = document.createElement('button');
    label(focus, 'Lihat');
    focus.setAttribute('data-event', config.id);
    focus.setAttribute('aria-label', 'Lihat ' + name);
    focus.onclick = direct => {
      if (direct!==true) document.getElementById('eventMenu').click();
      if (!active.has(site)) toggle.onclick();
      if (site.region) bring(site);
      focusSite(site);
    };
    row.append(toggle, focus);
    const container=kind==='incident'?incidentList:config.group==='lebaran'?lebaranList:config.region?regionList:document.getElementById(kind === 'demo' ? 'demoSites' : 'otherSites');
    container.append(row);

    const marker = document.createElement('span');
    marker.className = 'demo-pin';
    marker.style.background = color;
    marker.textContent = (kind === 'demo' ? 'Demo fiktif' : 'Simulasi') + ' · ' + name;
    const site = {...config,point,marker,c:Math.cos(angle),s:Math.sin(angle)};
    site.open = focus.onclick;
    site.toggle = () => toggle.onclick();
    sites.push(site);
    toggle.setAttribute('aria-pressed','false');
    toggle.onclick = () => {
      revision++;
      site.started = false;
      const enabled=toggle.classList.toggle('on');
      toggle.setAttribute('aria-pressed',String(enabled));
      if (enabled) {
        if(kind==='incident')site.model??=incidentScene(site);
        else if(!site.region&&!site.model)bring(site);
        if(['mudik','satuarah','arusbalik'].includes(site.id)||site.scene===null)learn();
        if (site.model) start(site);
        active.add(site);
        marker.hidden = true;
        document.body.append(marker);
      } else {
        if (site.model) scene.remove(site.model.group);
        active.delete(site);
        marker.remove();
      }
    };
  }
  function start(site) {
    site.elapsed=0;
    site.model.group.position.copy(site.point);
    scene.add(site.model.group);
  }
  // The roads of the whole island and the lines on the map come with the first
  // event that needs them.
  let ways,learning;
  function learn() {
    learning??=import('./mudik.js').then(module=>{ways=module;}).catch(error=>{learning=null;console.warn('Gagal memuat arus mudik',error);});
  }
  // The scene of a far region is a file of its own. It comes when the camera
  // goes there, not when a holiday switches the event on.
  function bring(site) {
    if(site.scene===null||site.retryAt>performance.now())return;
    site.coming ??= Promise.all([import('./models/event-scenes.js'),site.region?bringScene(site.scene??site.id):undefined]).then(([{eventScene},module])=>{
      site.coming=null;
      if ((site.region&&!module)||!active.has(site)||site.model) return;
      site.model=eventScene(site,module);
      start(site);
    }).catch(error=>{
      site.coming=null;
      site.retryAt=performance.now()+5000;
      console.warn('Gagal memuat acara',error);
    });
  }
  // Turn seasonal events on and off when their days begin and end. In between
  // the switches belong to the user.
  let day, stamp;
  function calendar(minutes) {
    const now=Date.now(),key=Math.floor((now+25200000)/86400000);
    if (key!==stamp) { stamp=key; day=calendarDay(now); }
    for (const site of sites) {
      const wanted=!!(site.season??seasons[site.id])?.(day,minutes/60);
      if (wanted===!!site.wanted) continue;
      site.wanted=wanted;
      if (wanted ? !active.has(site) : active.has(site)&&site.started) {
        site.toggle();
        site.started=wanted;
      }
    }
  }
  return {
    active,
    open(id) { sites.find(s=>s.id===id).open(true); },
    // Roads ask this during the exodus how busy they are.
    get mood() { for(const site of active){if(site.id==='mudik'||site.id==='satuarah')return ways?.outward??exodus;if(site.id==='arusbalik'&&ways)return ways.homeward;if(site.id==='laga'&&laga.traffic)return laga.traffic;} },
    // Lines on the map: the module that draws them, and whether people travel back.
    get flow() { for(const site of active)if(site.scene===null)return ways&&{ways,back:![...active].some(s=>s.id==='mudik'||s.id==='satuarah')&&(day?.lebaran<=-1||[...active].some(s=>s.id==='arusbalik'))}; },
    get revision() { return revision; },
    occupied(x,z) {
      for(const site of active){
        const dx=x-site.x,dz=z-site.z;
        if(Math.abs(dx*site.c-dz*site.s)<site.w && Math.abs(dx*site.s+dz*site.c)<site.d)return true;
      }
      return false;
    },
    update(camera,view,dt,{minutes,night=0,boom,drum,bell,power,port,play}={}) {
      if(motion?.matches)dt=0;
      elapsed+=dt;
      if(minutes!==undefined)calendar(minutes);
      placed.length = 0;
      let dark;
      for (const site of active) {
        const {point,marker,model}=site;
        if(!model&&view.height<3000&&view.visible(point.x,point.y+5,point.z,1500,false))bring(site);
        site.elapsed=(site.elapsed??0)+dt;
        if(minutes!==undefined)site.hour=minutes/60;
        if(site.kind==='padam'){
          dark=site;
          // The bang and the cheers carry further than the generator.
          const cue=model?.cue();
          if(cue)power?.(cue,Math.max(0,1-view.height/(cue==='run'?500:3000)));
        }
        if(model){
        point.y=site.kind==='incident'||site.road?site.base:site.base*view.scale+.025;
        model.group.position.y=point.y;
        model.group.visible=view.height<(site.far??900) && view.visible(point.x,point.y+5,point.z,site.reach??(site.kind==='demo'?62:18),false);
        if(model.group.visible){
          if(view.height<(site.detail??900)){
            // Start the march when the ceremony opens. With reduced motion,
            // show the assembled detachments and the fully raised flag.
            const time=site.kind==='ceremony'?(motion?.matches?30:site.elapsed):elapsed;
            model.update(time,view.eco);
          }
          const burst=!motion?.matches&&model.stage?.(dt,{minutes:minutes??0,night,height:view.height,scale:view.scale,eco:view.eco});
          if(burst)boom?.(burst);
          const near=Math.max(0,1-view.height/700);
          const hit=model.beat?.(elapsed);
          if(hit)drum?.(near*(model.loud??1),hit===2);
          const note=model.toll?.(site.elapsed);
          if(note!==undefined)bell?.(note,near);
        }
        // Called on every frame, also out of sight, so that no cue is played late.
        if(model.sounds){
          const cue=model.cue?.();
          if(cue&&model.sounds[cue])play?.(model.sounds[cue],Math.max(0,1-view.height/(model.hear??1100)));
        }
        if(site.kind==='port'){
          const cue=model?.cue();
          if(cue)port?.(cue,Math.max(0,1-view.height/1100));
        }
        }
        marker.hidden = !labels||site.scene===null;
        if (!labels) continue;
        const close=view.height<45;
        projectOn(screen.copy(point).setY(point.y+Math.min(13,view.height*.36)),camera);
        marker.hidden = Math.max(Math.abs(screen.x), Math.abs(screen.y), Math.abs(screen.z)) > 1;
        if (marker.hidden) continue;
        const x = (1 + screen.x) * size.w / 2;
        const y = (1 - screen.y) * size.h / 2;
        // Geser label yang berimpit, tetapi pertahankan garis ke titik asal.
        site.half ??= marker.offsetWidth / 2;
        // Keep the flag and stage in view at close range.
        const shift=(site.id==='fire'||close && (site.region||['ceremony','birthday','newyear','takbiran','natal','imlek','capgomeh','padam','port','laga','banjir','kebakaran','lomba','konser'].includes(site.kind))) ? -.22*size.w : 0;
        site.screenX = THREE.MathUtils.clamp(x+shift, site.half + 4, size.w - site.half - 4);
        site.screenY = y < 50 ? y + 14 : y - 14;
        const direction = y < 240 ? 1 : -1;
        while (placed.some(p => Math.abs(p.screenX - site.screenX) < p.half + site.half + 4 &&
          Math.abs(p.screenY - site.screenY) < 34)) site.screenY += 34 * direction;
        placed.push(site);
        marker.style.left = site.screenX + 'px';
        marker.style.top = site.screenY + 'px';
        marker.style.setProperty('--anchor', (x - site.screenX) + 'px');
        marker.style.setProperty('--line', (shift ? 0 : Math.abs(y - site.screenY)) + 'px');
        marker.classList.toggle('below', site.screenY > y);
      }
      cutPower(dark);
    }
  };
}
