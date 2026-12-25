import { airfields } from './java-airfields.js';
﻿import { inUse, patchOf } from '../relief.js';
import { groupJumps } from './menu-groups.js';
import * as THREE from 'three';
import { bringLandmark, regionalStops } from './regional-models.js';
import { venueBuilding } from './venues.js';
import { designs } from './retail.js';
import { plans } from './mall-plans.js';
import { destination, leisure, campus, hotel } from './destinations.js';
import { station, stations, terminal, depot } from './terminals.js';
import { islandBridge, parkSites, parkViews } from './parks.js';
import { ancolSites, gondola, reserveGarden } from './ancol.js';
import { regionalSites, onCircuit } from './regional-sites.js';
import { governmentSites, governmentViews } from './government.js';
import { districts } from './districts.js';
import { cgkPoint } from '../cgk-layout.js';
import { facilities, skytrain } from './airfield.js';
import { airportStrip, flightViews, halimStrip } from './flights.js';

// Centre and rotation in scene metres/radians, half extents, maximum height.
// Keep each site independent of the tile containing the centre of the camera.
const landmarks=[
  ['keong','Keong Emas · TMII',6180.5,13624.5,-.098,40,25,40,leisure],
  ['elephants','Area Gajah · Ragunan',-1489,14395,0,72,53,19,leisure],
  ['pagoda','Pagoda Pantjoran Chinatown PIK',-10315,-10184,0,18,18,49,leisure],
  ['devoyage','Devoyage Bogor',-4428,50522,0,46,36,36,leisure],
  ['mekarsari','Mekarsari Amazing Tourism Park',16425,25939,0,73,55,22,leisure],
  ['hilton','DoubleTree by Hilton Jakarta Bintaro Jaya',-11735,11601.5,.696,25,10,68,hotel],
  ['novotel','Novotel Tangerang',-22232.5,1399.5,.467+Math.PI,25,10,94,hotel],
  ['aston','Aston Hotel Bogor',-4340,50314,-.36,45,35,34,hotel],
  ['rector','Universitas Indonesia · Rektorat dan Danau Kenanga',-737.5,20523.5,0,24,24,54,campus],
  ['uiii','Universitas Islam Internasional Indonesia · UIII',2905.5,22927.5,.049,48,56,26,campus],
  ['terminal1','Bandara Soekarno-Hatta · Terminal 1',-19847,-5530,.378,388,242,36,terminal],
  ['terminal2','Bandara Soekarno-Hatta · Terminal 2',-20191,-6503,.378+Math.PI,421,242,39,terminal],
  ['terminal3','Bandara Soekarno-Hatta · Terminal 3',-18760,-6965,.378+Math.PI,691,242,26,terminal],
  ['northStrip','',-20060,-7310,.378,2165,640,2,airportStrip],
  ['southStrip','',-19492,-4952,.378+Math.PI,2195,519,2,airportStrip],
  ['thirdStrip','Soekarno-Hatta · Landasan 06/24',...cgkPoint(591,-502),.378,1865,660,3,airportStrip],
  ['cgkTower','Menara ATC Soekarno-Hatta',...cgkPoint(-1100,1210),.378,33,33,90,facilities],
  ['cgkHangar','Hanggar GMF AeroAsia',...cgkPoint(-2030,1700),.378,384,172,54,facilities],
  ['cgkCargo','Terminal Kargo Soekarno-Hatta',...cgkPoint(-1220,1690),.378,384,172,20,facilities],
  ['skytrain','Kalayang · Skytrain Soekarno-Hatta',-20060,-7310,.378,1160,1690,24,skytrain]
];

const malls=[
  ['bintaroPlaza','Plaza Bintaro Jaya',-10324,10114,212],
  ['qbig','QBig',-22020,11415,358],
  ['supermal','Supermall Karawaci',-25224,5033,480],
  ['bx1','Bintaro Xchange Mall 1',-11858,11550,218],
  ['bx2','Bintaro Xchange Mall 2',-11729,11555,208],
  ['tsm','Trans Studio Mall Cibubur',7441,21389,338],
  ['ccm1','Cibinong City Mall 1',800,33481,290],
  ['ccm2','Cibinong City Mall 2',647,33481,234],
  ['pullman','Pullman Ciawi Vimala Hills Resort',3625,53581,144],
  ['sheraton','Sheraton Jakarta Soekarno-Hatta Airport',-17305,-6650,244]
];

const groups={culture:'Wisata dan museum',mall:'Pusat belanja',hotel:'Hotel dan resor',campus:'Kampus',transit:'Bandara dan stasiun',park:'Alam dan pertanian',market:'Pasar',landmark:'Permukiman dan industri'};
export function siteCatalog(network){
  const sites=[], jumps=new Map();
  function jump(id,name,kind,x,z,height,bearing=30,pitch=37,y=9){
    jumps.set(id,{name,group:groups[kind],view:[x,z,height,bearing,pitch,y]});
  }
  function add(id,name,x,z,angle,w,d,h,draw,kind){
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const ex=w*Math.abs(cos)+d*Math.abs(sin)+5,ez=d*Math.abs(cos)+w*Math.abs(sin)+5;
    const bounds=new THREE.Box3(new THREE.Vector3(x-ex,-1,z-ez),new THREE.Vector3(x+ex,h+3,z+ez));
    function contains(a,b,margin=0){
      const u=(a-x)*cos-(b-z)*sin, v=(a-x)*sin+(b-z)*cos;
      if(Math.abs(u)>=w+margin || Math.abs(v)>=d+margin)return false;
      if(draw===halimStrip)return Math.abs(v)<25 || (Math.abs(v+146)<15 && Math.abs(u)<1050)
        || (v<0 && (Math.abs(u+560)<15 || (v>-146 && Math.abs(u-940)<15)));
      if(id==='sentul')return (Math.abs(u+121)<110 && Math.abs(v-440)<161) || onCircuit(a,b);
      if(id==='jababeka'||id==='dryPort')return v<3;
      if(draw===skytrain)return false;
      if(id==='thirdStrip')return Math.abs(v)<34||Math.abs(v-146)<24||
        (v>0&&(v<150||Math.abs(u+1391)<25||Math.abs(u-1230)<25));
      if(draw===airportStrip)return Math.abs(v)<34 || Math.abs(v-146)<24 ||
        (v>0 && Math.abs(u-410*Math.round(u/410))<28);
      if(draw===terminal)return v>-155;
      return true;
    }
    const site={id,name,kind,x,z,angle,w,d,h,draw,bounds,contains};
    sites.push(site);
    if(name)jump(id,name,kind,x,z,Math.max(105,1.75*w,2*d,1.65*h),angle*180/Math.PI+24,35,h*.33);
    return site;
  }
  for(const [id,[name,...view]] of Object.entries(parkViews)){
    jumps.set(id,{name,view,group:'Kawasan wisata'});
  }
  for(const row of landmarks){
    const [id,,,,,,,,draw]=row;
    const kind=draw===hotel?'hotel':draw===campus?'campus':draw===terminal?'transit':'culture';
    const site=add(...row,kind);
    if([terminal,facilities,skytrain].includes(draw))site.fixed=true;
    if(draw===skytrain)jump(id,site.name,'transit',...cgkPoint(-642,1260),265,-30,38,10);
  }
  for(const [id,[name,...view]] of Object.entries(governmentViews))
    jumps.set(id,{name,group:'Pemerintahan',view});
  for(const row of governmentSites){
    const site=add(...row);
    jumps.get(site.id).group='Pemerintahan';
  }
  jumps.get('kpk').view=[-476,2941,106,-31,26,33];
  jumps.get('danantara').view=[-2300,4853,164,108,27,53];
  for(const row of regionalSites){
    const site=add(...row);
    site.fixed=true;
    if(['pramuka','priok','kelapa'].includes(site.id))site.bounds.min.y=-9;
    const preset=jumps.get(site.id);
    if(!preset)continue;
    if(site.kind==='transit')preset.group='Pelabuhan, bandara dan terminal';
    if(site.kind==='landmark' && row[5]<40)preset.view[2]=74;
    if(site.kind==='landmark' && row[5]>=40)preset.group='Industri dan logistik';
  }
  for(const s of sites){
    if(s.draw!==airportStrip && s.draw!==halimStrip)continue;
    s.fixed=true;
    s.bounds.expandByPoint(new THREE.Vector3(s.x-4800*Math.cos(s.angle),260,s.z+4800*Math.sin(s.angle)));
    s.bounds.expandByScalar(28);
  }
  flightViews(sites,jumps);
  jumps.get('sentul').view=[2500,38870,1070,78,60,4];
  jumps.get('sentul').portrait=[2500,38870,1910,-7,58,4,false];
  jumps.get('halim').view=[5790,9470,807,39,50,8];
  jumps.get('pramuka').view=[-24740,-48112,199,-63,37,4];
  jumps.get('priok').view=[6174,-9020,328,112,40,14];
  jumps.get('kelapa').view=[-2675,-6766,154,193,35,4];
  jumps.get('ruko2').view=[-3421,22868,44,368,27,5];
  jumps.get('sawah').view=[2122,50142,58,24,48,2];

  for(const district of districts){
    const {id,name,kind,x,z,angle,w,d,h,draw,region,mask,overlay,scaled,zoom,bearing,pitch,portrait,alias,area}=district;
    const s=add(id,name,x,z,angle,w,d,h,draw,kind);
    s.fixed=!scaled;
    s.alias=alias;
    s.area=area;
    if(district.minY!==undefined)s.bounds.min.y=district.minY;
    // The ground of a patch goes far below the place where the model stands.
    if(patchOf(id)){s.bounds.min.y=-90;s.bounds.max.y+=45;}
    s.upgrade=!overlay;
    s.crown=overlay&&region==='Jakarta';
    if(overlay)s.contains=()=>false;
    if(mask||area){
      const c=Math.cos(angle),sin=Math.sin(angle),within=s.contains;
      // A regional landmark takes no room before its model is there.
      s.mask=mask;
      s.contains=(a,b)=>!!s.mask&&within(a,b)&&s.mask((a-x)*c-(b-z)*sin,(a-x)*sin+(b-z)*c);
    }
    if(!name)continue;
    const jump=jumps.get(id);
    jump.group=region;
    if(alias?.length)jump.alias=alias;
    if(zoom)jump.view[2]=zoom;
    if(bearing!==undefined)jump.view[3]=bearing;
    if(pitch)jump.view[4]=pitch;
    if(portrait)jump.portrait=[x,z,...portrait,h*.33,false];
  }
  for(const row of parkSites){
    const site=add(...row,'culture');
    if(site.id==='cove')site.bounds.min.y=-6;
  }
  add('bridgePIK','',-10470,-10223,-.644,71,24,4,islandBridge,'transit').bounds.min.y=-6;
  jumps.get('aviary').view=[-10509,10549,205,67,47,4];
  jumps.get('scientia').view=[-24348,8404,168,-9,49,3];
  jumps.get('landsEnd').view=[-13580,-13310,241,119,36,5];
  jumps.get('office-bogor').view.splice(2,3,84,66,26);
  // Align elongated sites with the portrait screen. Heights leave room for
  // the search bar and two rows of controls at the bottom.
  for(const [id,height,bearing,elevation] of [
    ['pik1',1110,-39,52],['pik2',2350,19,48],['tmii',2630,-86,53],
    ['nusantara',705,-86,62],['ragunan',2660,6,49],['botanical',2540,12,50],
    ['aviary',315,7,53],['scientia',320,73,50],['cove',310,-44,43],
    ['landsEnd',435,23,43],['aloha',435,26,43]
  ]){
    const item=jumps.get(id),[x,z,,,,y]=item.view;
    item.portrait=[x,z,height,bearing,elevation,y,false];
  }
  sites.push({id:'cableTMII',name:'',x:0,z:0,angle:0,draw:gondola,contains:()=>false,
    bounds:new THREE.Box3(new THREE.Vector3(6000,0,13154),new THREE.Vector3(7440,36,13542))});
  for(const row of ancolSites){
    const site=add(...row);
    site.reserveGarden=reserveGarden[site.id];
    jumps.get(site.id).group='Ancol';
  }
  // The hotel stands inside the south-west corner of the theme park.
  const park=sites.find(s=>s.id==='dufan'),lot=park.contains;
  park.contains=(x,z,...rest)=>lot(x,z,...rest) && x>-556 && !(x<-365 && z>-6172);
  jumps.get('dufan').view=[-300,-6325,400,18,42,4];
  jumps.get('atlantis').view=[455,-6280,300,-35,42,3];
  jumps.set('ecopark',{name:'Allianz Ecopark Ancol',group:'Ancol',view:[132,-6150,415,12,59,1]});
  jumps.get('pantaiAncol').view=[1390,-6820,410,166,46,3];
  sites.find(s=>s.id==='pantaiAncol').contains=(x,z)=>
    Math.abs(z+6806)<21 && (Math.abs(x-1268)<19 || Math.abs(x-1520)<19);
  sites.push({id:'gondolaAncol',name:'',x:0,z:0,angle:0,draw:gondola,contains:()=>false,
    bounds:new THREE.Box3(new THREE.Vector3(-315,0,-6650),new THREE.Vector3(690,36,-6125))});
  jump('rector',landmarks.find(r=>r[0]==='rector')[1],'campus',-681,20514,230,-50,37,11);
  jump('cgk','Bandara Soekarno-Hatta · Semua terminal','transit',...cgkPoint(0,930),3740,22,62);
  for(const [name,[[x,z],h,rings,center]] of Object.entries(plans)){
    const id='mall'+name.replaceAll(' ','');
    const site=add(id,name,x,z,0,1,1,h+15,null,'mall');
    const [outline]=rings;
    for(let i=0;i<outline.length;i+=2)site.bounds.expandByPoint(new THREE.Vector3(outline[i],0,outline[i+1]));
    site.bounds.expandByScalar(12);
    site.plan=[0,'mall',-1,h,rings,center];
    jump(id,name,'mall',x,z,287,designs[name][4]+18,39,h*.5);
  }
  for(const [id,name,x,z,height] of malls)
    jump(id,name,id==='pullman'||id==='sheraton'?'hotel':'mall',x,z,height,designs[name][4]+18);
  jumps.get('bintaroPlaza').name='Bintaro Plaza · Plaza Bintaro Jaya';
  add('depoDepok','Depo KRL Depok',-2558,25970,-1.94,182,36,14,depot,'transit');
  // Their halls and platforms are landmarks of a region.
  for(const [id,own] of Object.entries(regionalStops)){
    const stop=network.stops[id],site=sites.find(s=>s.id===own);
    if(stop)stop.customStation=true;
    if(stop&&site)site.stop=stop;
  }
  for(const [name,[id,,length,style,side,opt]] of Object.entries(stations)){
    const mode=style==='lrt'?'lrt':'krl';
    const stop=Object.values(network.stops).find(s=>s.name===name && s.routes.some(r=>r.mode===mode));
    if(!stop && style!=='airport')continue;
    if(stop)stop.customStation=true;
    const {x,n,dx,dn}=stop?.anchor ?? {x:-20212,n:5959,dx:Math.cos(.38),dn:Math.sin(.38)};
    const angle=Math.atan2(dn,dx);
    const depth=({cisaukRail:59,jurangmanguRail:44,cinaRail:44})[id]??opt?.depth??28;
    const site=add(id,'Stasiun '+name,x,-n,angle,style==='airport'?94:length/2,depth,style==='lrt'?25:23,station,'transit');
    site.stop=stop;
    // Shops and houses along the platforms stay; only the hall needs more room.
    if(opt){
      const within=site.contains,half=(opt.wide??54)/2+10;
      site.contains=(a,b,margin)=>within(a,b,margin)&&(Math.abs((a-x)*dn+(b+n)*dx)<10.5
        ||Math.abs((a-x)*dx-(b+n)*dn-(opt.at??0))<half);
    }
    const pitch=({cisaukRail:48,abangRail:46,cinaRail:46,bojongRail:54,jatakeRail:42,ceperRail:42})[id]??35;
    const bearing=angle*180/Math.PI+(id==='abangRail'?0:25)+(side<0?180:0);
    jump(id,style==='lrt'?'Stasiun LRT '+name:site.name,'transit',x,-n,143,bearing,pitch,style==='lrt'?14:5);
  }
  groupJumps(jumps,sites);
  return {sites,jumps};
}

// Dedicated models in the city centre, where buildings come from the core map.
// Every tree and building asks, so the sites are sorted into squares of 256 m.
let squares;
const square=(i,j)=>i*4096+j;
function centralSquares(){
  const map=new Map();
  for(const s of districts)if(s.core){
    const r=Math.hypot(s.w,s.d);
    for(let i=Math.floor((s.x-r)/256);i<=Math.floor((s.x+r)/256);i++)
      for(let j=Math.floor((s.z-r)/256);j<=Math.floor((s.z+r)/256);j++){
        const key=square(i,j);
        if(map.has(key))map.get(key).push(s);else map.set(key,[s]);
      }
  }
  return map;
}
export function coreSite(x,z,h=0){
  squares??=centralSquares();
  const near=squares.get(square(Math.floor(x/256),Math.floor(z/256)));
  return !!near&&near.some(s=>{
    if(!s.clear&&h>s.h+5)return false;
    const dx=x-s.x,dz=z-s.z,c=Math.cos(s.angle),r=Math.sin(s.angle);
    const u=dx*c-dz*r,v=dx*r+dz*c;
    return Math.abs(u)<s.w&&Math.abs(v)<s.d&&(!s.mask||s.mask(u,v));
  });
}

// Drop generic blocks under a dedicated model. Towers above a podium remain.
export function clearCore(buildings){
  return buildings.filter(({rings:[p],h})=>{
    let x=0,n=0;
    for(let i=0;i<p.length;i+=2){x+=p[i];n+=p[i+1];}
    return !coreSite(x*2/p.length,-n*2/p.length,h);
  });
}

// Roadside props give way to a dedicated model. A generic hospital in front of
// a modelled one is the same place, so it needs a wider margin.
export function uncovered(rows,sites){
  const own=sites.filter(s=>s.upgrade&&s.bounds);
  return rows.filter(([x,n,a,type,w=7,d=6])=>{
    const care=type==='hospital'||type==='clinic',m=care?1.6:.8,c=Math.cos(a),q=Math.sin(a);
    const near=own.filter(s=>(!care||s.kind==='health')&&Math.abs(s.x-x)<330&&Math.abs(s.z+n)<330);
    return !near.some(s=>[-1,-.5,0,.5,1].some(i=>[-1,-.5,0,.5,1].some(j=>{
      const u=i*w*m,v=j*d*m;
      return s.contains(x+u*c-v*q,-n-u*q-v*c);
    })));
  });
}

// Words that map names add, drop or spell differently for the same building.
const generic=/^(the|hotel|mall?|plaza|rs|rsu|rumah|sakit|hospitals?|universitas|university|kampus|jakarta|bogor|bekasi|depok|tangerang)$/;
const words=value=>value.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w&&!generic.test(w));

export function samePlace(s,name,x,z,kind){
  if(!s.name||Math.abs(s.x-x)>220||Math.abs(s.z-z)>220||Math.hypot(s.x-x,s.z-z)>=220)return false;
  // Other names on the map for the same office.
  if(s.alias?.includes(name))return true;
  const key=value=>value.toLowerCase().replace(/[^a-z0-9]/g,'');
  const a=key(s.name),b=key(name);
  if(b&&(a.includes(b)||b.startsWith(a)&&a.length>=8))return true;
  if(kind!==s.kind)return false;
  // A second hotel, mall or hospital label on one building is an older name or a lobby.
  if(s.upgrade&&['hotel','mall','health'].includes(kind)&&s.contains(x,z))return true;
  const own=words(s.name),other=words(name);
  return other.length>0&&other.join('').length>=5&&other.every(w=>own.includes(w));
}

export function mountSites(catalog,viewport,tall,world,places,select,addRoads){
  // The base POIs also identify the whole resort and marine park as "Ancol".
  for(let i=places.length-1;i>=0;i--){
    const [name,x,z]=places[i];
    if(name==='Kementerian BUMN' && Math.hypot(x+1061,z-54)<50){
      places[i][0]='Gedung BP BUMN';
      places[i][5]=102;
    }
    if(name==='Putri Duyung' && Math.hypot(x-562,z+6568)<20)places.splice(i,1);
    if(name==='Ancol' && Math.hypot(x-709,z+6194)<20)places.splice(i,1);
  }
  const groups=new Map();
  for(const [id,{name,group,alias}] of catalog.jumps){
    if(!groups.has(group)){
      const el=document.createElement('optgroup');
      el.label=group;
      select.append(el);
      groups.set(group,el);
    }
    const option=new Option(name,id);
    if(alias)option.dataset.alias=alias.join(' ');
    groups.get(group).append(option);
  }
  const animated=[],own=new Set();
  for(const s of catalog.sites){
    const patch=patchOf(s.id);
    const fixed=s.fixed || patch || s.draw===station || s.draw===islandBridge || s.draw===depot;
    const level=view=>{
      // The roof trim must disappear with the Jakarta landmark tiles.
      if(s.crown&&view.height>=(view.eco?650:3400))return 0;
      if(view.height>15000||patch&&!inUse(patch))return 0;
      if(!s.draw&&!s.plan){
        // Asked for once. If it never comes, nothing keeps the map busy.
        if(!s.asked)bringLandmark(s,catalog.sites).then(()=>{viewport.waiting=true;});
        s.asked=true;
        return 0;
      }
      if(s.upgrade)return view.height<(view.eco?320:1050)?2:1;
      return view.height<(view.eco?(s.kind==='office'?540:0):2400)?2:1;
    };
    const layer=viewport.add(fixed?world:tall,s.bounds,mode=>s.plan?venueBuilding(s.plan,mode===2,s.name):destination(s,mode===2),
      {scaled:!fixed,level,pick:s.name&&s.w?{name:s.name,kind:s.kind,x:s.x,z:s.z,angle:s.angle,w:s.w,d:s.d,h:s.plan?s.plan[3]:s.h,
        ring:s.plan?.[4][0],contains:s.plan?null:s.contains}:null});
    if(s.fixed)animated.push({layer,id:s.id,elapsed:0});
    if(!s.name || s.stop)continue;
    if(s.draw===skytrain){
      places.push([s.name,...cgkPoint(-642,1260),'transit',1,20]);
      continue;
    }
    // One label per site. Labels already claimed by a neighbour stay.
    for(let i=places.length-1;i>=0;i--){
      const [name,x,z,kind]=places[i];
      if(!own.has(places[i])&&samePlace(s,name,x,z,kind))places.splice(i,1);
    }
    const row=[s.name,s.x,s.z,s.kind,s.draw===terminal?0:1,s.h+3];
    own.add(row);
    places.push(row);
  }
  return (dt,preset,preview)=>{
    for(const item of animated){
      if(item.id===preset?.strip)item.elapsed=preset.start;
      item.elapsed+=dt;
      const object=item.layer.object;
      // A bridge owns its road profile across both shores. Keep the same
      // vehicles when switching between the detailed and distant meshes.
      const crossing=object?.userData.crossing;
      if(item.crossing!==crossing){
        item.detach?.();
        item.crossing=crossing;
        item.detach=crossing && addRoads(item.id,crossing.roads,[],crossing.rise);
      }
      if(object && (item.id==='northStrip'||item.id==='southStrip'))
        object.children[0].visible=preview===item.id;
      const ticks=object?.userData.ticks;
      if(ticks)for(const tick of ticks)tick(item.elapsed);
    }
  };
}

// Remove only the local stand-ins, after venue/icon indices have been used.
export function fitSites(tile,sites,inside,inLot){
  const [x0,n0,x1,n1]=tile.bounds;
  const nearby=sites.filter(({bounds:b})=>b.max.x>=x0-160 && b.min.x<=x1+160 && b.max.z>=-n1-160 && b.min.z<=-n0+160);
  const strips=airfields.filter(a=>a.x+1500>=x0&&a.x-1500<=x1&&a.z+1500>=-n1&&a.z-1500<=-n0);
  if(!nearby.length && !inLot && !strips.length)return ()=>false;
  const paved=(x,z)=>strips.length>0&&strips.some(a=>a.contains(x,z));
  const blocked=(x,z)=>paved(x,z)||inLot?.(x,-z,4,4)||nearby.some(s=>{
    if(s.plan)return inside(s.plan[4][0],x,-z);
    if(!s.contains(x,z,s.fixed?5:0))return false;
    // Ancol trees already avoid mapped paths, pools and buildings. Also
    // reserve space for the modelled attractions absent from the map.
    return !tile.ancol || !s.reserveGarden || s.reserveGarden(x-s.x,z-s.z);
  });
  const removed=new Set(),pieces=[];
  let offset;
  let depth=0;
  const split=(x,n,w,d)=>{
    // In a row of storefronts what the first one leaves can still hold the next.
    depth++;
    const hit=depth<9&&inLot(x,n,w/2,d/2,tile.blocks[offset+4]/1000,split);
    depth--;
    if(!hit)pieces.push(Math.round((x-tile.x)*2),Math.round((n-tile.y)*2),
      Math.round(w*4),Math.round(d*4),tile.blocks[offset+4],tile.blocks[offset+5]);
  };
  for(let i=0;i<tile.blocks.length;i+=6){
    const x=tile.x+tile.blocks[i]/2,z=-tile.y-tile.blocks[i+1]/2;
    offset=i;
    if(paved(x,z)||nearby.some(s=>{
      if(s.plan || s.id==='novotel')return x===s.x && z===s.z;
      // A mapped podium can contain the centres of separate high rises.
      if(s.upgrade && tile.blocks[i+5]>10*(s.h+5) && Math.hypot(x-s.x,z-s.z)>.5)return false;
      if(s.id.endsWith('Strip') || s.draw===station && tile.blocks[i+5]>300)return false;
      return s.contains(x,z);
    }) || (tile.blocks[i+5]<=120 && inLot?.(x,-z,tile.blocks[i+2]/8,tile.blocks[i+3]/8,tile.blocks[i+4]/1000,split)))removed.add(i/6);
  }
  if(removed.size){
    tile.blocks=tile.blocks.filter((_,i)=>!removed.has(Math.floor(i/6)));
    if(pieces.length){
      const combined=new Int16Array(tile.blocks.length+pieces.length);
      combined.set(tile.blocks);
      combined.set(pieces,tile.blocks.length);
      tile.blocks=combined;
    }
    tile.count=tile.blocks.length/6;
  }
  if(tile.places){
    tile.places=tile.places.filter(([name,x,z,kind])=>!nearby.some(s=>samePlace(s,name,x,z,kind)));
    // The regional POI marks the west hall. Label the sculpted entrance instead.
    const park=nearby.find(s=>s.id==='jatimPark'&&s.draw);
    const museum=park&&tile.places.find(([name])=>name==='The Bagong Adventure Museum Tubuh');
    if(museum){museum[1]=park.x+38;museum[2]=park.z-91;museum[5]=23;}
  }
  return blocked;
}
