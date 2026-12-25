import { levelRay, projectOn } from './relief.js';
import { view as size } from './view-size.js';
import * as THREE from 'three';
import { inSceneMetres, place } from './origin.js';
import { categories } from './places.js';
import { boxRing, inRing, extent, footprintIndex, instanceBox, blockAt, describe, outlineGeometry } from './footprints.js';
import { createBirds } from './models/birds.js';

const $=id=>document.getElementById(id);
// Storeys only make sense for places people work, shop or live in.
const storeys=new Set(['office','mall','apartments','hotel','health','campus','market']);
const crowd=new Set(['Pejalan kaki','Penumpang dan aktivitas jalan']);
const greetings=['Halo!','Hai!','Permisi…','Apa kabar?'];

// Reach in metres, the words in the bubble and the sound.
export function reaction(name){
  if(crowd.has(name))return {reach:1.1,lift:2.3,text:greetings,sound:null,person:true};
  if(name==='kereta')return {reach:11,lift:5.5,text:['Tuuut!'],sound:'train'};
  if(/^(bus|truck|semi|trailer)/.test(name)&&name!=='truckFire')return {reach:5,lift:4.2,text:['Teeet!'],sound:'bus'};
  if(['ambulance','patwal','truckFire'].includes(name))return {reach:3.4,lift:3.6,text:['Niu niu niu!'],sound:'siren'};
  if(/^becak/.test(name))return {reach:2.2,lift:2.6,text:['Kring kring!'],sound:'bell'};
  if(name==='andong'||name==='dokar')return {reach:3,lift:3.2,text:['Kring kring!'],sound:'bell'};
  if(/^(moto|bebek)/.test(name))return {reach:1.5,lift:2.4,text:['Bip bip!'],sound:'moto'};
  return {reach:2.8,lift:2.6,text:['Tin tin!'],sound:'car'};
}

// The registered place that a card is about: by its name, or because the place
// lies inside the outline that was tapped.
const plain=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function landmarkAt(places,{ring,x,z,span,name}){
  const wanted=plain(name),short=plain(name.split(' · ')[0]);
  let best=null,near=2500;
  for(const p of places){
    const d=Math.hypot(p.x-x,p.z-z),same=[wanted,short].includes(plain(p.name));
    if(d<near&&(same||span<700&&inRing(ring,p.x,p.z))){best=p;near=same?-1:d;}
    if(same&&d<2500)return p;
  }
  return best;
}

// The nearest moving object under the finger. Small ones get a wider target.
export function pickMover(meshes,project,px,py,scale,minimum,limit){
  const matrix=new THREE.Matrix4(),p=new THREE.Vector3();
  let best=null;
  for(const mesh of meshes){
    if(!mesh.visible||!mesh.count)continue;
    const kind=reaction(mesh.name),radius=Math.max(minimum,kind.reach*scale);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,matrix);
      p.setFromMatrixPosition(matrix).add(mesh.position);
      const x=p.x,y=p.y,z=p.z;
      const s=project(p.setY(y+kind.lift*.4));
      if(!s||s.distance>limit)continue;
      const score=Math.hypot(s.x-px,s.y-py)/radius;
      if(score<1&&(!best||score<best.score))best={score,kind,mesh,x,y,z};
    }
  }
  return best;
}

export function createInteraction({canvas,world,tall,viewport,mats,buildings,transit,traffic,pedestrians,labels,sound,view,
  blocked,photo,games,props,places,go,save,share}){
  const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),point=new THREE.Vector3();
  const birds=createBirds(world);
  const card=$('placeCard'),bubble=$('bubble');
  const glow=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({
    color:0xd6ef57,vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false}));
  glow.name='Sorotan';
  glow.visible=glow.frustumCulled=false;
  glow.renderOrder=5;
  tall.add(glow);
  let stories=null,coreAt,current=null,talk=null,down=null,pointers=0,hitAt=-Infinity,elapsed=0;

  const picks=()=>viewport.layers.filter(l=>l.object&&l.pick);
  function outline(pick){
    return pick.ring??boxRing(pick.x,pick.z,pick.angle??0,pick.w,pick.d);
  }
  function footprint(x,z){
    let own=null;
    for(const {pick} of picks()){
      const ring=outline(pick);
      if(!(pick.contains?pick.contains(x,z):inRing(ring,x,z)))continue;
      const row={ring,h:pick.h,name:pick.name,kind:pick.kind,span:extent(ring).span};
      if(!own||row.span<own.span)own=row;
    }
    if(own)return own;
    coreAt??=footprintIndex(buildings());
    return coreAt(x,z)??blockAt(tall.children.filter(o=>o.isInstancedMesh&&o.userData.mode),x,z);
  }
  function target(found,x,z,top){
    const ring=found?.ring??boxRing(x,z,Math.PI/4,9,9);
    const e=extent(ring),h=Math.max(found?.h??0,top,3);
    const place=found?.name?null:labels.at((a,b)=>found?inRing(ring,a,b):false,x,z,found?0:45);
    const text=describe(h);
    const named=found?.name??place?.name;
    const near=named?null:labels.at(()=>false,e.x,e.z,260,true);
    return {ring,h,x:e.x,z:e.z,span:e.span,name:named??text.title,kind:found?.kind??place?.kind,
      detail:named?(found&&h>=20&&storeys.has(found.kind??place?.kind)?text.size:''):[text.size,near&&'dekat '+near.name].filter(Boolean).join(' · ')};
  }
  function close(){
    current=null;
    stories?.clear();
    card.hidden=true;
    glow.visible=false;
  }
  // The story comes a moment after the card, with the file of its region.
  async function tell(t){
    stories?.clear();
    const place=landmarkAt(places,t);
    if(!place)return;
    let module;
    try{module=await import('./cerita.js');}catch{return;}
    module.setupCard();
    stories=module;
    const row=await module.story(place);
    if(row&&current===t)module.show(row);
  }
  function open(t){
    current=t;
    tell(t);
    glow.geometry.dispose();
    glow.geometry=outlineGeometry(t.ring,t.h);
    place(glow,glow.geometry.userData.home);
    glow.visible=true;
    const [label,color]=categories[t.kind]??[t.detail?'Bangunan':'Lokasi','#d6ef57'];
    $('placeKind').textContent=label;
    card.style.setProperty('--dot',color);
    $('placeName').textContent=t.name;
    $('placeDetail').textContent=t.detail;
    $('placeDetail').hidden=!t.detail;
    $('placeSave').lastChild.textContent='Simpan';
    $('placeSave').disabled=false;
    card.hidden=false;
  }
  $('placeClose').onclick=close;
  $('placeGo').onclick=()=>go(current);
  $('placeShare').onclick=()=>share(current);
  $('placeSave').onclick=()=>{
    save(current);
    $('placeSave').lastChild.textContent='Tersimpan';
    $('placeSave').disabled=true;
  };
  addEventListener('keydown',e=>{if(e.key==='Escape')close();});

  function say(text,at,follow){
    bubble.textContent=text;
    bubble.hidden=false;
    talk={at,follow,left:Math.max(2.1,text.length*.07)};
  }
  function poke(m){
    const {kind}=m;
    let follow,line;
    const near=(rows,range)=>{
      let best=null,d=range;
      for(const r of rows){
        const q=Math.hypot(r.x-m.x,r.z-m.z);
        if(q<d){d=q;best=r;}
      }
      return best;
    };
    if(kind.person){
      const p=near(pedestrians.seen,.4);
      if(p){
        p.wave=2.4;
        follow=()=>point.set(p.x,m.y,p.z);
      }else traffic.greet(m.x,m.z);
    }else if(kind.sound==='train'){
      follow=null;
    }else{
      const v=traffic.poke(m.x,m.z);
      if(v){follow=()=>point.set(v.x,v.y,-v.n);line=v.story;}
      else{
        const run=near(transit.markers,3);
        if(run)follow=()=>point.set(run.x,run.y-5,run.z);
      }
    }
    say(line??kind.text[Math.floor(Math.random()*kind.text.length)],{x:m.x,y:m.y,z:m.z,lift:kind.lift},follow);
    if(kind.sound)sound(kind.sound);
  }

  function tap(px,py){
    const {active,height}=view();
    const w=size.w,h=size.h;
    ray.setFromCamera(mouse.set(px/w*2-1,1-py/h*2),active);
    const solid=[],trees=[];
    for(const o of tall.children)if(o!==glow&&o.visible)(o.material===mats.tree?trees:solid).push(o);
    for(const l of picks())if(l.parent!==tall)solid.push(l.object);
    for(const o of world.children)if(o.material===mats.tree&&o.visible)trees.push(o);
    // Instances are repacked as the camera moves. Drop their stale bounds.
    for(const o of [...solid,...trees])if(o.isInstancedMesh)o.boundingSphere=o.boundingBox=null;
    inSceneMetres();
    // From here on everything counts from level ground.
    const ground=levelRay(ray.ray);
    const wall=ray.intersectObjects(solid,true)[0];
    const tree=ray.intersectObjects(trees,false)[0];
    const eye=active.getWorldPosition(new THREE.Vector3());
    const project=p=>{
      const distance=p.distanceTo(eye);
      projectOn(p,active);
      return Math.abs(p.z)>1?null:{x:(p.x+1)*w/2,y:(1-p.y)*h/2,distance};
    };
    let mover=null;
    if(height<1250){
      const moving=world.children.filter(o=>o.isInstancedMesh&&(crowd.has(o.name)||traffic.names.has(o.name)||o.name==='kereta'));
      mover=pickMover(moving,project,px,py,h/height,matchMedia('(pointer: coarse)').matches?17:10,(wall?.distance??Infinity)+5);
    }
    const focus=mover?new THREE.Vector3(mover.x,mover.y+1,mover.z):
      [wall,tree].filter(Boolean).sort((a,b)=>a.distance-b.distance)[0]?.point??ground;
    // Objects placed by the user come first, then the ground they stand on.
    if(!photo.active){
      const own=props.hit(ray);
      if(own&&own.distance<(wall?.distance??Infinity)+.5){
        close();
        props.select(own.prop);
        games.editProp();
        return true;
      }
      if(props.editing){
        if(props.selected)props.select(null);
        else{
          const spot=wall??(ground&&{point:ground});
          if(spot)props.place(spot.point,height,Math.atan2(eye.x-spot.point.x,eye.z-spot.point.z));
        }
        return true;
      }
      if(!mover)for(const p of [wall?.point,ground])if(p&&games.spot(p)){
        // A guess must not open the card with the name of the place.
        if(games.mode==='harian')return true;
        break;
      }
    }
    if(photo.active&&focus)photo.focus(focus.clone(),px,py);
    if(mover){poke(mover);return true;}
    if(tree&&(!wall||tree.distance<wall.distance)){
      if(height<2600){
        birds.scare(tree.point,height);
        sound('birds');
      }
      return true;
    }
    if(photo.active)return false;
    const top=wall?wall.point.y/tall.scale.y:0;
    // Lots, lawns and pavements belong to the ground.
    if(!wall||top<1.6){close();return false;}
    let owner=wall.object;
    while(owner&&!owner.userData.pick)owner=owner.parent;
    const x=wall.point.x+ray.ray.direction.x*.4,z=wall.point.z+ray.ray.direction.z*.4;
    const pick=owner?.userData.pick;
    const found=pick?{ring:outline(pick),h:pick.h,name:pick.name,kind:pick.kind}:
      wall.object.userData.mode?instanceBox(wall.object,wall.instanceId):footprint(x,z);
    open(target(found,x,z,top));
    return true;
  }

  canvas.addEventListener('pointerdown',e=>{
    pointers++;
    down=pointers===1?{x:e.clientX*size.zoom,y:e.clientY*size.zoom,t:e.timeStamp}:null;
  });
  for(const type of ['pointerup','pointercancel'])addEventListener(type,()=>{pointers=Math.max(0,pointers-1);});
  // A click also unlocks audio. A drag or a pinch is not a tap.
  canvas.addEventListener('click',e=>{
    const start=down;
    down=null;
    if(!start||blocked()||Math.hypot(e.clientX*size.zoom-start.x,e.clientY*size.zoom-start.y)>8||e.timeStamp-start.t>600)return;
    if(tap(e.clientX*size.zoom,e.clientY*size.zoom))hitAt=performance.now();
  });

  return {
    close,
    // A second quick tap on an object must not send the camera home.
    get recent(){return performance.now()-hitAt<700;},
    show(r){
      if(games.spot(r)&&games.mode==='harian')return;
      const found=footprint(r.x,r.z);
      open({...target(found,r.x,r.z,found?0:6),name:r.name,kind:r.kind,
        detail:storeys.has(r.kind)&&found?.h>=20?describe(found.h).size:''});
    },
    update(dt,active){
      elapsed+=dt;
      birds.update(dt);
      if(glow.visible)glow.material.opacity=.72+.2*Math.sin(elapsed*3.4);
      if(!talk)return;
      talk.left-=dt;
      const p=talk.follow?.()??point.set(talk.at.x,talk.at.y,talk.at.z);
      p.y+=talk.at.lift;
      projectOn(p,active);
      if(talk.left<=0||Math.abs(p.z)>1){
        talk=null;
        bubble.hidden=true;
        return;
      }
      bubble.style.transform='translate(-50%,-100%) translate('+Math.round((p.x+1)*size.w/2)+'px,'+
        Math.round((1-p.y)*size.h/2-8)+'px)';
    }
  };
}
