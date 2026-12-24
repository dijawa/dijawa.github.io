import * as THREE from 'three';
import { buildCraft } from '../models/helicopter.js';
import { metres, minutesText } from './stage.js';
import { wrap } from './drive.js';

// Heli Pemadam: scoop water from a river or a pond of the map and drop it on
// burning roofs before the fire takes them.
export const shift=240, flying={top:40,lift:13,turn:1.25,low:21,reach:48};
const clamp=THREE.MathUtils.clamp, ease=THREE.MathUtils.smoothstep;

const inside=(p,x,n)=>{
  let c=false;
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)
    if((p[i+1]>n)!==(p[j+1]>n)&&x<(p[j]-p[i])*(n-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;
  return c;
};
// Rivers and ponds: is there water below, and where is the nearest place to fill?
export function waterIndex(polys,lines,open=()=>true){
  const areas=polys.map(rings=>{
    const p=rings[0];
    let x0=Infinity,x1=-Infinity,n0=Infinity,n1=-Infinity,x=0,n=0;
    for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);n0=Math.min(n0,p[i+1]);n1=Math.max(n1,p[i+1]);x+=p[i];n+=p[i+1];}
    return {ring:p,x0,x1,n0,n1,x:x*2/p.length,n:n*2/p.length};
  });
  const spots=[],grid=new Map(),key=(x,n)=>Math.floor(x/60)*20000+Math.floor(n/60);
  const spot=(x,n)=>{
    const s={x,n};
    // Only send the pilot to water that is not hemmed in by roofs.
    if(open(x,n))spots.push(s);
    if(!grid.has(key(x,n)))grid.set(key(x,n),[]);
    grid.get(key(x,n)).push(s);
  };
  const rivers=lines.filter(l=>l.cls<2);
  for(const {pts} of rivers)for(let i=2;i<pts.length;i+=2){
    const dx=pts[i]-pts[i-2],dn=pts[i+1]-pts[i-1],k=Math.max(1,Math.ceil(Math.hypot(dx,dn)/12));
    for(let j=0;j<k;j++)spot(pts[i-2]+dx*j/k,pts[i-1]+dn*j/k);
  }
  for(const a of areas)if((a.x1-a.x0)*(a.n1-a.n0)>900&&inside(a.ring,a.x,a.n))spot(a.x,a.n);
  return {spots,areas,rivers,
    below(x,n){
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const s of grid.get(key(x+i*60,n+j*60))??[])
        if(Math.hypot(s.x-x,s.n-n)<17)return true;
      return areas.some(a=>x>a.x0&&x<a.x1&&n>a.n0&&n<a.n1&&inside(a.ring,x,n));
    },
    nearest(x,n){
      let best=null,d=Infinity;
      for(const s of spots){const e=Math.hypot(s.x-x,s.n-n);if(e<d){d=e;best=s;}}
      return best;
    }};
}
// Roof heights on a 20 metre grid keep the helicopter above the houses.
const monas=[-893,631,-875,631,-875,649,-893,649];
export function roofIndex(buildings,landmarks=[]){
  const grid=new Map(),size=20,list=[];
  const add=(b,p,known)=>{
    let x0=Infinity,x1=-Infinity,n0=Infinity,n1=-Infinity;
    for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);n0=Math.min(n0,p[i+1]);n1=Math.max(n1,p[i+1]);}
    if(known)list.push({x:(x0+x1)/2,n:(n0+n1)/2,h:b.h,w:Math.min(x1-x0,n1-n0),l:Math.max(x1-x0,n1-n0),ring:p});
    for(let i=Math.floor((x0-7)/size);i<=Math.floor((x1+7)/size);i++)for(let j=Math.floor((n0-7)/size);j<=Math.floor((n1+7)/size);j++){
      const key=i*20000+j;
      grid.set(key,Math.max(grid.get(key)??0,b.h));
    }
  };
  for(const b of buildings)add(b,b.rings[0],true);
  // Buildings with a model of their own still stand in the way.
  for(const b of landmarks)add(b,b.rings[0],false);
  add({h:134},monas,false);
  return {list,roof:(x,n)=>grid.get(Math.floor(x/size)*20000+Math.floor(n/size))??0};
}

export function fly(c,input,dt,floor){
  c.turn+=(input.steer*flying.turn-c.turn)*Math.min(1,dt*4);
  c.heading=wrap(c.heading-c.turn*dt);
  const want=input.thrust*(input.thrust<0?16:flying.top);
  // The craft slides a little before it follows the nose.
  const vx=Math.cos(c.heading)*want,vn=Math.sin(c.heading)*want,k=Math.min(1,dt*1.5);
  c.vx+=(vx-c.vx)*k;c.vn+=(vn-c.vn)*k;
  c.x+=c.vx*dt;c.n+=c.vn*dt;
  c.climb+=(input.rise*flying.lift-c.climb)*Math.min(1,dt*3);
  c.y=clamp(c.y+c.climb*dt,0,230);
  // Rises over a roof ahead of time and never sinks into one.
  if(c.y<floor)c.y+=Math.min(floor-c.y,dt*Math.max(16,(floor-c.y)*3));
  const ahead=c.vx*Math.cos(c.heading)+c.vn*Math.sin(c.heading);
  c.pitch+=(-ahead/flying.top*.24-c.pitch)*Math.min(1,dt*3);
  c.bank+=(c.turn*.24-c.bank)*Math.min(1,dt*3);
  return c;
}
// How well a drop from this height hits a fire this far below and aside.
export const aim=(distance,above)=>clamp(1.25-distance/26,0,1)*(1-ease(above,flying.reach*.75,flying.reach*1.5));

function flames(world,glow){
  const fire=new THREE.InstancedMesh(new THREE.ConeGeometry(1,2.6,6).translate(0,1.1,0),new THREE.MeshBasicMaterial({toneMapped:false,fog:false}),220);
  const smoke=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({transparent:true,opacity:.62,depthWrite:false}),260);
  const drops=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xa9dcf2,emissive:0x2b6d8c,transparent:true,opacity:.85}),150);
  const light=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(30),3)),
    new THREE.PointsMaterial({map:glow,color:0xff7a22,size:60,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));
  const m=new THREE.Matrix4(),tint=new THREE.Color(),grey=new THREE.Color(0x8d959a),size=new THREE.Vector3(),falling=[];
  const all=[fire,smoke,drops,light];
  for(const o of all){o.frustumCulled=false;o.count=0;o.visible=false;world.add(o);}
  const wave=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);};
  return {
    show(on){for(const o of all)o.visible=on;falling.length=0;},
    drop(c,scale){
      if(falling.length<145)for(let i=0;i<2;i++)falling.push({x:c.x+(Math.random()-.5)*2,n:c.n+(Math.random()-.5)*2,y:c.y*scale-7,vx:c.vx*.8+(Math.random()-.5)*5,vn:c.vn*.8+(Math.random()-.5)*5,vy:-3,r:.45+Math.random()*.7});
    },
    draw(fires,time,dt,scale){
      let a=0,b=0,l=0;
      const spots=light.geometry.attributes.position;
      for(const f of fires)if(f.heat>0||f.fade>0){
        const part=f.heat/100,top=f.h*scale,wide=clamp(f.w*.42,3,11),long=clamp(f.l*.42,3,15);
        for(let i=0;i<20&&f.heat>0&&a<220;i++){
          const u=(wave(i,f.id)-.5)*2,v=(wave(f.id,i+3)-.5)*2,beat=.7+.3*Math.sin(time*(7+i%5)+i*2.1);
          if(Math.hypot(u,v)>.35+part)continue;
          const h=(1.1+3.4*part)*beat*(1.2-Math.hypot(u,v)*.6),r=(.9+1.5*part)*(.8+.2*beat);
          fire.setColorAt(a,tint.setHSL(.03+.09*wave(i,1)*beat,1,.5+.12*beat));
          fire.setMatrixAt(a++,m.makeRotationY(i).scale(size.set(r,h,r)).setPosition(f.x+f.ux*u*long-f.un*v*wide,top-.4,-(f.n+f.un*u*long+f.ux*v*wide)));
        }
        const thick=Math.max(part,f.fade*.5);
        for(let i=0;i<24&&b<260;i++){
          const t=(time*.09+i/24)%1,grow=(2.6+t*15)*(.45+thick*.8)*Math.min(1,t*9)*(1-ease(t,.72,1)*.75);
          smoke.setColorAt(b,tint.setHex(f.heat>0?0x26292c:0xdfe6e8).lerp(grey,t*.7));
          smoke.setMatrixAt(b++,m.makeRotationY(i+time*.2).scale(size.set(grow,grow*.85,grow)).setPosition(f.x+t*34+Math.sin(i*4+time*.5)*3*t,top+3+t*78*(.5+thick*.6),-f.n+t*12+Math.cos(i*3)*4*t));
        }
        if(f.heat>0&&l<10)spots.setXYZ(l++,f.x,top+4,-f.n);
      }
      for(let i=falling.length;i--;){
        const d=falling[i];
        d.vy-=16*dt;d.x+=d.vx*dt;d.n+=d.vn*dt;d.y+=d.vy*dt;
        if(d.y<1)falling.splice(i,1);
      }
      let c=0;
      for(const d of falling)drops.setMatrixAt(c++,m.makeScale(d.r,d.r*2.2,d.r).setPosition(d.x,d.y,-d.n));
      fire.count=a;smoke.count=b;drops.count=c;
      light.geometry.setDrawRange(0,l);spots.needsUpdate=true;
      for(const o of [fire,smoke,drops]){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;}
    }
  };
}
// Blades that beat the air, seven times a second.
const chop=({ctx,bus,noise},near)=>{
  const t=ctx.currentTime+.02,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  source.buffer=noise;filter.type='lowpass';filter.frequency.value=210;
  gain.gain.setValueAtTime(.0008,t);gain.gain.linearRampToValueAtTime(.34*near,t+.02);gain.gain.exponentialRampToValueAtTime(.0008,t+.12);
  source.connect(filter).connect(gain).connect(bus);source.start(t,Math.random()*3);source.stop(t+.13);
};

export function createHeli({stage,graph,world,glow,buildings,towers,water,places,start,sound,voice=()=>{},scale,aspect,dice=Math.random}){
  const {list,roof}=roofIndex(buildings,towers);
  const free=(x,n)=>[[0,0],[14,0],[-14,0],[0,14],[0,-14]].every(([a,b])=>roof(x+a,n+b)<7);
  const wet=waterIndex(water.polys,water.lines,free);
  const majors=graph.segments.filter(s=>s.cls<=3);
  const homes=list.filter(b=>b.h>=6&&b.h<=42&&b.w>9&&b.l<60);
  const {craft,spin,beacon}=buildCraft(glow),art=flames(world,glow);
  const bucket=new THREE.Group();
  const pail=new THREE.Mesh(new THREE.CylinderGeometry(1.15,.85,1.7,12),new THREE.MeshLambertMaterial({color:0xf0661f})),
    level=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.1,12),new THREE.MeshLambertMaterial({color:0x4aa6cf})),
    rope=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,6,4),new THREE.MeshLambertMaterial({color:0x22282c}));
  pail.position.y=-6.6;rope.position.y=-3;bucket.add(pail,level,rope);
  craft.visible=bucket.visible=false;
  world.add(craft,bucket);
  function area(x,n){
    let best=null,d=420;
    for(const p of places){const e=Math.hypot(p.x-x,p.n-n);if(e<d){d=e;best=p;}}
    return best?'dekat '+best.name:'di pusat kota';
  }
  function play(finish){
    const {hud,signs}=stage,from=start(),fill=wet.nearest(from.x,from.n);
    if(!fill)return false;
    const c={x:fill.x,n:fill.n,y:34,heading:Math.PI/2,vx:0,vn:0,turn:0,climb:0,pitch:0,bank:0},fires=[];
    let left=shift,tank=0,spawn=0,points=0,out=0,burnt=0,time=0,beat=0,low=true,cam=null,close=1,empty=false,swing={x:0,n:0};
    const live=()=>fires.filter(f=>f.heat>0);
    function ignite(near,far,heat){
      const rows=homes.filter(b=>{const d=Math.hypot(b.x-fill.x,b.n-fill.n);return d>near&&d<far&&!fires.some(f=>Math.hypot(f.x-b.x,f.n-b.n)<130);});
      const b=rows[Math.floor(dice()*rows.length)];
      if(!b)return null;
      // The flames follow the long side of the house.
      let ux=1,un=0,best=0;
      for(let i=0;i<b.ring.length;i+=2){
        const j=(i+2)%b.ring.length,dx=b.ring[j]-b.ring[i],dn=b.ring[j+1]-b.ring[i+1],l=Math.hypot(dx,dn);
        if(l>best){best=l;ux=dx/l;un=dn/l;}
      }
      const f={id:fires.length+1,x:b.x,n:b.n,h:b.h,w:b.w,l:b.l,ux,un,heat,fade:0,name:area(b.x,b.n)};
      fires.push(f);
      return f;
    }
    ignite(160,420,38);ignite(200,620,30);
    if(!fires.length)return false;
    const look=Math.atan2(fires[0].n-c.n,fires[0].x-c.x);
    c.heading=look;
    craft.visible=bucket.visible=true;art.show(true);
    hud.say('Turun ke atas sungai untuk mengisi air','',4.5);
    stage.show({
      controls:{stick:'fly',buttons:[['rise','Naik','rise'],['sink','Turun','sink'],['action','Siram','drop']],keys:[['↑ ↓ ← →','Terbang'],['E','Naik'],['Q','Turun'],['Spasi','Tahan untuk siram'],['P','Jeda']]},
      map:()=>({x:c.x,n:c.n,heading:c.heading,reach:560,roads:majors.filter(s=>Math.abs(s.x-c.x)<700&&Math.abs(s.n-c.n)<700),
        areas:[...wet.areas.filter(a=>a.x1>c.x-600&&a.x0<c.x+600&&a.n1>c.n-600&&a.n0<c.n+600),...wet.rivers.filter(r=>Math.abs(r.pts[0]-c.x)<2500&&Math.abs(r.pts[1]-c.n)<2500).map(r=>({pts:r.pts,width:14}))],
        dots:live().map(f=>({x:f.x,n:f.n,color:'#d1391a',size:7+f.heat/16}))}),
      step(dt,input,view){
        left-=dt;time+=dt;
        const k=scale(),nose={x:c.x+c.vx*.7,n:c.n+c.vn*.7};
        const river=wet.below(c.x,c.n),floor=Math.max(river&&!roof(c.x,c.n)?11:15,roof(c.x,c.n)+13,roof(nose.x,nose.n)+13);
        fly(c,input,dt,floor);
        // Stay inside the mapped centre of the city.
        const off=Math.hypot(c.x-fill.x,c.n-fill.n);
        if(off>1500){c.x=fill.x+(c.x-fill.x)/off*1500;c.n=fill.n+(c.n-fill.n)/off*1500;}
        // --- water
        const filling=river&&c.y<flying.low&&tank<100;
        if(filling){
          tank=Math.min(100,tank+dt*42);
          if(tank===100){hud.say('Tangki penuh. Ke lokasi kebakaran!','good');sound('bell');}
        }
        const pouring=input.action&&tank>0&&!filling;
        if(pouring){
          tank=Math.max(0,tank-dt*30);
          art.drop(c,k);
          const lead={x:c.x+c.vx*.45,n:c.n+c.vn*.45};
          for(const f of live()){
            f.heat-=dt*42*aim(Math.hypot(f.x-lead.x,f.n-lead.n),c.y-f.h);
            if(f.heat<=0){
              const gain=60+Math.round(40*(1-f.most/100));
              f.heat=0;f.fade=1;out++;points+=gain;
              hud.say('Padam! +'+gain+' poin','good');sound('win');
            }
          }
          if(!tank)hud.say('Air habis. Isi lagi di sungai','',2.2);
        }else if(input.action&&!tank&&!empty)hud.say('Tangki kosong. Ambil air dulu','bad',1.8);
        empty=input.action&&!pouring;
        // --- fires grow, and new ones start
        for(const f of fires){
          if(f.heat>0){
            f.heat+=dt*(.55+shift/(left+shift)*.45);
            f.most=Math.max(f.most??0,f.heat);
            if(f.heat>=100){f.heat=0;f.fade=1;burnt++;hud.say('Satu bangunan '+f.name+' hangus','bad');sound('lose');}
          }else f.fade=Math.max(0,f.fade-dt*.09);
        }
        spawn+=dt;
        if((spawn>32||!live().length&&spawn>4)&&live().length<4&&left>30){
          spawn=0;
          const f=ignite(150,760,24);
          if(f){hud.say('Kebakaran baru '+f.name,'',3);sound('siren');}
        }
        if(left<=0)return false;
        // --- what to do next
        const want=tank<8||(tank<100&&filling)?null:live().sort((a,b)=>Math.hypot(a.x-c.x,a.n-c.n)-a.heat*3-(Math.hypot(b.x-c.x,b.n-c.n)-b.heat*3))[0];
        const well=wet.nearest(c.x,c.n),goal=want??well,d=Math.hypot(goal.x-c.x,goal.n-c.n),angle=wrap(c.heading-Math.atan2(goal.n-c.n,goal.x-c.x));
        if(want){
          const above=c.y-want.h;
          hud.goal('Padamkan api '+want.name,d<30?(above>flying.reach?'Turun lagi, masih '+Math.round(above)+' m di atas atap':'Tahan Siram sekarang!'):metres(d),d<22?0:angle);
          signs.target(want.x,-want.n,want.h*k+.5,13,95,0xff6a2a);
        }else{
          hud.goal(filling?'Mengisi air…':'Ambil air',filling?Math.round(tank)+'%':d<18?'Turun sampai di bawah '+flying.low+' m':metres(d),d<12?0:angle);
          signs.target(well.x,-well.n,1.4,9,60,0x58c4ef);
        }
        hud.meter(tank/100,'water');
        hud.stats([['Waktu',minutesText(left),left<30?'bad':''],['Poin',String(points)],['Api',String(live().length),live().length>2?'bad':''],['Tinggi',Math.round(c.y)+' m'],['Air',Math.round(tank)+'%',tank<8?'warn':'']]);
        // --- pictures
        const y=c.y*k;
        craft.position.set(c.x,y,-c.n);
        craft.rotation.set(-c.bank,c.heading,c.pitch,'YZX');
        spin(dt,1);beacon.visible=time%1.05<.17;
        swing.x+=(-c.vx*.05-swing.x)*Math.min(1,dt*2);swing.n+=(-c.vn*.05-swing.n)*Math.min(1,dt*2);
        bucket.position.set(c.x,y-1,-c.n);bucket.rotation.set(-swing.n*.12,0,-swing.x*.12);
        level.position.y=-7.4+1.55*tank/100;level.visible=tank>1;
        art.draw(fires,time,dt,k);
        if((beat+=dt)>.14){beat=0;voice(chop,.5);}
        if(cam===null)cam=c.heading;
        cam=wrap(cam+wrap(c.heading-cam)*Math.min(1,dt*2.6));
        const tall=aspect()<.8,gap=tall?40:30,up=tall?17:12,cs=Math.cos(cam),sn=Math.sin(cam);
        // Move in and up where a tower stands between the camera and the craft.
        let room=1;
        for(let t=.2;t<=1.01;t+=.1)if(roof(c.x-cs*gap*t,c.n-sn*gap*t)*k+2>y+up*t){room=Math.max(.24,t-.16);break;}
        close+=(room-close)*Math.min(1,dt*(room<close?14:1.6));
        view.eye.set(c.x-cs*gap*close,y+up*(.55+close*.45),-c.n+sn*gap*close);
        // Look down a little more while hovering low over the target.
        const dip=want&&d<60?9:4;
        view.forward.set(cs*gap+cs*20,-up-dip,-sn*gap-sn*20);
        view.fov=tall?64:56;view.far=2600;
      },
      end(){
        craft.visible=bucket.visible=false;art.show(false);
        const rest=live().length;
        finish({score:points,stars:points>=500?3:points>=280?2:points>0?1:0,lines:[out+' kebakaran padam',burnt?burnt+' bangunan hangus':'tidak ada yang hangus'],
          rows:[['Padam',String(out)],['Hangus',String(burnt)],['Masih menyala',String(rest)]]});
      }
    });
    return true;
  }
  return {
    title:'Heli Pemadam',
    text:'Padamkan kebakaran rekaan di kota selama '+shift/60+' menit.',
    how:[['drop','Turun rendah di atas sungai untuk mengisi air'],['flame','Terbang ke atas api, lalu tahan Siram'],['clock','Makin cepat padam, makin besar poinnya']],
    goal:'500 poin untuk 3 bintang',
    format:n=>n+' poin',
    play
  };
}
