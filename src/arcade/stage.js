import * as THREE from 'three';
import { icon } from '../icons.js';
import { at } from './roads.js';

// What every game with a moving camera shares: input from keys and touch, the
// panels on screen, the small map, the marks on the road and the camera.
const $=id=>document.getElementById(id), clamp=THREE.MathUtils.clamp;
const keys={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',
  Space:'action',KeyE:'rise',KeyQ:'sink',KeyC:'camera'};
const lime=0xd6ef57;
// Metres from the middle of a street to the lane on the left.
export const leftLane=s=>s.half>4?s.half*(s.cls<=2?.27:.4):s.half*.3;
export const rupiah=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
export const metres=m=>m>=950?(m/1000).toFixed(1).replace('.',',')+' km':Math.max(0,Math.round(m/10)*10)+' m';
// A phone gives a short tap for good news and a longer one for bad news.
const buzz=pattern=>{try{navigator.vibrate?.(pattern);}catch{}};
export const minutesText=s=>Math.floor(Math.max(0,s)/60)+':'+String(Math.floor(Math.max(0,s)%60)).padStart(2,'0');

function guide(world){
  const shape=new THREE.Shape([[1.5,0],[-.2,1.9],[-1.5,1.9],[.1,0],[-1.5,-1.9],[-.2,-1.9]].map(p=>new THREE.Vector2(...p)));
  const paint=()=>new THREE.MeshBasicMaterial({color:lime,toneMapped:false,fog:false,transparent:true,opacity:.9,depthWrite:false});
  const marks=new THREE.InstancedMesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2),paint(),26);
  marks.frustumCulled=false;marks.renderOrder=3;
  const canvas=document.createElement('canvas');
  canvas.width=2;canvas.height=64;
  const c=canvas.getContext('2d'),fade=c.createLinearGradient(0,0,0,64);
  fade.addColorStop(0,'#000');fade.addColorStop(1,'#fff');
  c.fillStyle=fade;c.fillRect(0,0,2,64);
  const group=new THREE.Group(),light=paint(),ring=paint();
  light.alphaMap=new THREE.CanvasTexture(canvas);light.opacity=.55;light.side=THREE.DoubleSide;
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,24,1,true).translate(0,.5,0),light);
  const disc=new THREE.Mesh(new THREE.RingGeometry(.86,1,40).rotateX(-Math.PI/2).translate(0,.004,0),ring);
  group.add(beam,disc);
  group.visible=marks.visible=false;
  world.add(marks,group);
  const m=new THREE.Matrix4(),p={};
  return {
    target(x,z,y,r=6,h=60,color=lime){
      group.visible=true;group.position.set(x,y,z);
      beam.scale.set(r*.45,h,r*.45);disc.scale.set(r,1,r);
      light.color.set(color);ring.color.set(color);
    },
    // In the left lane, where the rider should be.
    path(line,s,time,graph,y=1.2){
      marks.visible=!!line;marks.count=0;
      if(!line)return;
      const gap=9,shift=(time*7)%gap;
      for(let d=6+shift;marks.count<26&&s+d<line.length;d+=gap){
        at(line,s+d,p);
        const size=Math.min(1,(d-5)/9),road=graph?.nearest(p.x,p.n,30);
        let rise=0;
        if(road){
          const side=leftLane(road.s),{s:way}=road;
          p.x-=p.dn*side;p.n+=p.dx*side;
          if(way.y0!==undefined)rise=way.y0+(way.y1-way.y0)*road.t/way.length;
        }
        marks.setMatrixAt(marks.count++,m.makeRotationY(Math.atan2(p.dn,p.dx)).scale({x:size,y:1,z:size}).setPosition(p.x,y+rise+.32,-p.n));
      }
      marks.instanceMatrix.needsUpdate=true;
    },
    clear(){group.visible=marks.visible=false;}
  };
}

export function createStage({world,explore,traffic,onEnd}){
  const box=$('arcade'),stick=$('arcStick'),knob=stick.querySelector('b'),pads=$('arcPads'),map=$('arcMap'),pen=map.getContext('2d');
  const held=new Set(),input={steer:0,thrust:0,rise:0,gas:false,brake:false,action:false,notch:0,camera:false};
  const signs=guide(world),view={eye:new THREE.Vector3(),forward:new THREE.Vector3(1,0,0),far:740,fov:60};
  let game=null,drag=null,analog={x:0,y:0},time=0,mapAt=0,sayLeft=0,lastGoal='',lastChips='',turning=0;
  let paused=false,ready=0,shown='',hint=0,cells=[];
  icon($('arcStop'),'pause');

  function read(){
    const axis=(a,b)=>Number(held.has(a))-Number(held.has(b));
    input.steer=clamp(axis('right','left')+analog.x,-1,1);
    input.thrust=clamp(axis('up','down')-analog.y,-1,1);
    input.rise=axis('rise','sink');
    input.gas=held.has('up');input.brake=held.has('down');input.action=held.has('action');
    return input;
  }
  // Nothing moves while the menu is open. The last picture stays.
  function pause(on=!paused){
    if(!game||on===paused)return;
    paused=on;held.clear();analog={x:0,y:0};
    box.classList.toggle('paused',on);
    $('arcMenu').hidden=!on;
    if(on)$('arcResume').focus({preventScroll:true});
    else if(!game.controls.lever)ready=Math.max(ready,1);
  }
  $('arcStop').onclick=()=>pause(true);
  $('arcResume').onclick=()=>pause(false);
  $('arcAgain').onclick=()=>{again=true;explore.exit();};
  $('arcQuit').onclick=()=>explore.exit();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true);});
  let again=false;
  // The lever of a train has fixed steps and stays where it is left.
  const notch=n=>{
    const [low,high]=game.controls.lever;
    input.notch=clamp(n,low,high);
    knob.textContent=game.controls.name(input.notch);
    knob.style.top=8+(high-input.notch)/(high-low)*84+'%';
  };
  addEventListener('keydown',e=>{
    if(game&&e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){pause();return;}
    const name=keys[e.code];
    if(!game||paused||!name||e.ctrlKey||e.metaKey||e.altKey)return;
    e.preventDefault();
    if(e.repeat)return;
    held.add(name);
    if(game.controls.lever&&(name==='up'||name==='down'))notch(input.notch+(name==='up'?1:-1));
    if(name==='action'||name==='camera')game.press?.(name);
  });
  addEventListener('keyup',e=>held.delete(keys[e.code]));
  addEventListener('blur',()=>{held.clear();analog={x:0,y:0};});
  function moved(e){
    const r=stick.getBoundingClientRect(),kind=game.controls;
    const x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;
    if(kind.lever){
      const [low,high]=kind.lever;
      return notch(Math.round(high-clamp((y+.84)/1.68,0,1)*(high-low)));
    }
    analog.x=Math.abs(x)<.08?0:clamp(x*1.25,-1,1);
    analog.y=kind.stick==='fly'?(Math.abs(y)<.08?0:clamp(y*1.25,-1,1)):0;
    knob.style.transform='translate('+analog.x*r.width*.3+'px,'+analog.y*r.height*.3+'px)';
  }
  stick.onpointerdown=e=>{e.preventDefault();stick.setPointerCapture(e.pointerId);drag=e.pointerId;moved(e);};
  stick.onpointermove=e=>{if(e.pointerId===drag&&game)moved(e);};
  stick.onlostpointercapture=()=>{drag=null;analog={x:0,y:0};knob.style.transform='';};
  box.oncontextmenu=e=>e.preventDefault();

  function show(next){
    game=next;paused=again=false;ready=next.controls.lever?0:3;shown='';hint=9;cells=[];
    box.classList.remove('paused','bad');$('arcMenu').hidden=true;$('arcCount').hidden=true;$('arcDock').hidden=true;$('arcSpeed').hidden=$('arcDark').hidden=true;
    held.clear();analog={x:0,y:0};time=0;lastGoal=lastChips='';
    const {controls}=next;
    box.hidden=false;
    box.dataset.kind=controls.stick??'lever';
    stick.hidden=false;knob.style.cssText='';knob.textContent='';
    if(controls.lever)notch(0);
    const list=()=>controls.keys.map(([key,what])=>{
      const row=document.createElement('span');
      row.append(Object.assign(document.createElement('kbd'),{textContent:key}),what);
      return row;
    });
    $('arcKeys').replaceChildren(...list());$('arcKeys').hidden=false;
    $('arcHelp').replaceChildren(...list());
    pads.replaceChildren(...controls.buttons.map(([name,label,image])=>{
      const b=document.createElement('button');
      b.textContent=label;b.dataset.pad=name;icon(b,image);
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(name);if(name==='action'||name==='camera')game.press?.(name);};
      b.onlostpointercapture=()=>held.delete(name);
      // Keyboard and switch users press the same buttons.
      b.onclick=e=>{if(!e.detail){game.press?.(name);}};
      return b;
    }));
    map.hidden=!next.map;
    $('arcSay').hidden=true;
    explore.arcade({
      step(dt,lens){
        if(paused)return view;
        // Three seconds to look around before the clock starts.
        if(ready>0){
          if(!shown)game.step(1e-3,read(),view);
          ready-=Math.min(dt,.1);
          const text=ready>0?String(Math.ceil(ready)):'';
          if(text!==shown){
            const el=$('arcCount');
            shown=text;el.hidden=!text;el.textContent=text;
            el.style.animation='none';void el.offsetWidth;el.style.animation='';
          }
          lens.fov=view.fov;
          if(game.map&&mapAt===0){mapAt=.01;draw(game.map());}
          return view;
        }
        time+=dt;
        if(hint>0&&(hint-=dt)<=0)$('arcKeys').hidden=true;
        if(sayLeft>0&&(sayLeft-=dt)<=0)$('arcSay').hidden=true;
        if(game.step(dt,read(),view)===false)return null;
        if(traffic.player)traffic.player.eye=view.eye;
        lens.fov=view.fov;
        if(game.map&&time>mapAt){mapAt=time+.09;draw(game.map());}
        return view;
      },
      escape:()=>pause(),
      end(){
        const over=game;
        game=null;mapAt=0;paused=false;
        box.hidden=true;signs.clear();traffic.player=null;
        over.end();onEnd?.();
      }
    });
  }

  // North stays up for a train or a helicopter, a rider sees the road ahead.
  function draw({x,n,heading,reach,roads=[],line,dots=[],areas=[]}){
    const w=map.width,k=w/2/reach,big=map.clientWidth<150?1.6:1.1,turn=Math.PI/2-heading,c=Math.cos(turn),s=Math.sin(turn);
    const put=(a,b)=>{const u=a-x,v=b-n;return [w/2+(u*c-v*s)*k,w/2-(u*s+v*c)*k];};
    pen.fillStyle='#e8eee6';pen.fillRect(0,0,w,w);
    pen.lineCap=pen.lineJoin='round';
    pen.fillStyle=pen.strokeStyle='#8fc3dc';
    for(const {ring,pts,width} of areas){
      const p=ring??pts;
      pen.beginPath();
      for(let i=0;i<p.length;i+=2)pen.lineTo(...put(p[i],p[i+1]));
      if(ring)pen.fill();else{pen.lineWidth=Math.max(4,width*k);pen.stroke();}
    }
    for(const [color,extra] of [['#c3cdc4',2.5],['#ffffff',0]]){
      pen.strokeStyle=color;
      for(const r of roads){
        pen.beginPath();pen.lineWidth=Math.max(1.6,r.half*2*k)+extra;
        pen.moveTo(...put(r.x,r.n));pen.lineTo(...put(r.x+r.dx*r.length,r.n+r.dn*r.length));pen.stroke();
      }
    }
    if(line){
      pen.beginPath();
      for(let i=0;i<line.p.length;i+=2)pen.lineTo(...put(line.p[i],line.p[i+1]));
      pen.lineWidth=w/36;pen.strokeStyle='#1a6a58';pen.stroke();
    }
    for(const d of dots){
      let [a,b]=put(d.x,d.n);
      // A place outside the map sits on its rim.
      const far=Math.hypot(a-w/2,b-w/2),rim=w/2-14*big;
      if(far>rim){a=w/2+(a-w/2)/far*rim;b=w/2+(b-w/2)/far*rim;}
      pen.beginPath();pen.arc(a,b,(d.size??9)*big,0,7);pen.fillStyle=d.color;pen.fill();
      pen.lineWidth=3;pen.strokeStyle='#fff';pen.stroke();
    }
    pen.save();pen.translate(w/2,w/2);pen.scale(big,big);
    pen.beginPath();pen.moveTo(0,-14);pen.lineTo(10,11);pen.lineTo(0,5);pen.lineTo(-10,11);pen.closePath();
    pen.fillStyle='#0d2523';pen.strokeStyle='#fff';pen.lineWidth=3;pen.stroke();pen.fill();pen.restore();
  }

  const hud={
    goal(title,note,angle){
      const key=title+'|'+note;
      if(key!==lastGoal){lastGoal=key;$('arcTitle').textContent=title;$('arcNote').textContent=note;}
      const arrow=$('arcArrow');
      arrow.hidden=angle===undefined;
      if(angle!==undefined&&Math.abs(angle-turning)>.02){turning=angle;arrow.firstElementChild.style.transform='rotate('+angle+'rad)';}
    },
    meter(part,tone=''){
      $('arcMeter').hidden=part===null;
      if(part===null)return;
      $('arcMeter').firstElementChild.style.width=clamp(part,0,1)*100+'%';
      $('arcMeter').dataset.tone=tone;
    },
    // Small label, large value. Tiles stay in place while the values change.
    stats(rows){
      const key=rows.join('|');
      if(key===lastChips)return;
      lastChips=key;
      if(cells.length===rows.length&&cells.every((c,i)=>c.label.textContent===rows[i][0])){
        rows.forEach(([,value,tone=''],i)=>{
          if(cells[i].value.textContent!==value)cells[i].value.textContent=value;
          cells[i].box.dataset.tone=tone;
        });
        return;
      }
      cells=rows.map(([name,text,tone=''])=>{
        const box=document.createElement('span'),label=document.createElement('small'),value=document.createElement('b');
        label.textContent=name;value.textContent=text;box.dataset.tone=tone;box.append(label,value);
        return {box,label,value};
      });
      $('arcStats').replaceChildren(...cells.map(c=>c.box));
    },
    speed(value,limit){
      const el=$('arcSpeed'),v=Math.round(value);
      el.hidden=false;
      if(el.firstElementChild.textContent!==String(v))el.firstElementChild.textContent=v;
      const text=limit?'Batas '+limit:'';
      if(el.lastElementChild.textContent!==text)el.lastElementChild.textContent=text;
      el.classList.toggle('over',!!limit&&v>limit+2);
    },
    // The last metres before the mark on a platform.
    dock(left){
      const el=$('arcDock'),on=left!==null&&left<60&&left>-26;
      el.hidden=!on;
      if(on){
        el.style.setProperty('--at',clamp((60-left)/84,0,1)*100+'%');
        el.classList.toggle('right',Math.abs(left)<=1);
      }
    },
    // Covers the picture for a second, as in a tunnel.
    dark(text){
      const el=$('arcDark');
      el.firstElementChild.textContent=text;el.hidden=false;
      el.style.animation='none';void el.offsetWidth;el.style.animation='';
      el.onanimationend=()=>{el.hidden=true;};
    },
    say(text,tone='',seconds=2.6){
      const el=$('arcSay');
      el.textContent=text;el.dataset.tone=tone;el.hidden=false;sayLeft=seconds;
      el.style.animation='none';void el.offsetWidth;el.style.animation='';
      if(tone)buzz(tone==='bad'?[70,40,70]:35);
      if(tone==='bad'){box.classList.remove('bad');void box.offsetWidth;box.classList.add('bad');}
    }
  };
  return {show,hud,signs,input,notch,get time(){return time;},get playing(){return !!game;},
    // Whether the player asked to start over. Asking once clears it.
    get again(){const on=again;again=false;return on;},stop:()=>explore.exit()};
}

// Behind and above a road vehicle. Narrow lanes lift the camera over the roofs.
export function chase(){
  let heading=null,lift=0;
  return (v,view,dt,aspect,{gap=9.5,height=5}={})=>{
    if(heading===null)heading=v.heading;
    const d=Math.atan2(Math.sin(v.heading-heading),Math.cos(v.heading-heading));
    heading+=d*Math.min(1,dt*3.6);
    lift+=((v.road?.cls>=5?3.2:0)-lift)*Math.min(1,dt*1.5);
    const back=gap*(aspect<.8?1.3:1),up=height*(aspect<.8?1.35:1)+lift;
    const c=Math.cos(heading),s=Math.sin(heading);
    view.eye.set(v.x-c*back,v.y+up,-v.n+s*back);
    view.forward.set(c*back+c*7,-up+1.1,-s*back-s*7);
    view.fov=(aspect<.8?66:54)+Math.min(9,Math.abs(v.speed)*.45);
    view.far=820;
  };
}
