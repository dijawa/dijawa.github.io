import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { eventSites } from '../src/events.js';
import { eventScene } from '../src/models/event-scenes.js';
import { ACTS, BAR, BEAT, CONFETTI, FLAMES, HEADS, LASERS, LOOP, PUFFS, SHELLS, actAt, audience, beam, curve, filled, levels, onStage, playBar, singer, sounds } from '../src/models/konser.js';

const fresh=()=>({...eventSites.find(s=>s.id==='konser'),elapsed:0});
const view={minutes:1200,night:1,height:200,scale:1,eco:false};

test('the acts of the concert follow the bars and light every part of a round',()=>{
  assert.equal(LOOP%BAR,0);
  for(const [name,at] of ACTS)assert.equal(at%BAR,0,name);
  for(const list of [FLAMES,PUFFS,CONFETTI])for(const t of list)assert.ok(t%BAR===0&&actAt(t)!==0&&t<138,String(t));
  const L={};
  assert.ok(levels(5,L).level===0&&L.jump===0&&L.phone>.2);
  assert.ok(levels(40,L).jump>.8&&L.laser>.9&&L.phone===0);
  assert.ok(levels(80,L).phone===1&&L.sway===1&&L.jump===0&&L.laser===0);
  assert.ok(levels(105.7,L).level<.01,'dark before the climax');
  assert.ok(levels(120,L).jump>1&&L.spark===1);
  assert.equal(levels(141,L).level,0);
  // The last frame of a round meets the first one of the next.
  const a=levels(LOOP-.001),b=levels(0);
  for(const key of ['jump','sway','phone','stick','level','laser','spark'])assert.ok(Math.abs(a[key]-b[key])<.02,key);
  // No flashes faster than the beat, and never more than two a second.
  let turns=0,before=0,rising=false;
  for(let t=106.5;t<136;t+=1/60){const v=levels(t,L).level;if(v>before+.02&&!rising){rising=true;turns++;}else if(v<before)rising=false;before=v;}
  assert.ok(turns/29.5<=1/BEAT+.1,String(turns));
});

test('the audience fills the pitch and the seats, never the stage or an aisle',()=>{
  const {floor,stands}=audience();
  assert.ok(floor.length>8000&&stands.length>9000&&floor.length+stands.length<24000,[floor.length,stands.length].join());
  for(const [x,y,z] of floor)assert.ok(y===0&&!onStage(x,z)&&z>-38.5&&Math.hypot(x,Math.max(0,Math.abs(z)-41))<45);
  for(const [x,y,z] of stands){
    assert.ok(y>=2&&y<61&&Math.hypot(x,Math.max(0,Math.abs(z)-41))>49.5);
    // Inside the wall of the stadium.
    assert.ok((x/136)**2+(z/147)**2<1);
  }
  // Any first part of the list is an even, thinner crowd.
  const west=floor.slice(0,2000).filter(p=>p[0]<0).length;
  assert.ok(Math.abs(west-1000)<120,String(west));
  assert.ok(filled(1200,1)===1&&filled(600,0)<.2&&filled(1080,0)>filled(900,0));
});

test('beams move smoothly and leave through the opening of the roof',()=>{
  const L={},a={},b={};
  for(let i=0;i<HEADS+LASERS;i++)for(let t=0;t<LOOP;t+=.1){
    beam(i,t,1,levels(t,L),a);
    assert.ok(Number.isFinite(a.x+a.y+a.z+a.dx+a.dy+a.dz+a.level+a.length)&&a.level>=0&&a.level<1.4);
    beam(i,(t+.1)%LOOP,1,levels((t+.1)%LOOP,L),b);
    // The follow spots may swing fast only while the singer walks.
    assert.ok(Math.hypot(a.dx-b.dx,a.dy-b.dy,a.dz-b.dz)<.2,[i,t].join());
    if(i<16||(i>=34&&i<46)){
      const k=(67.2-a.y)/a.dy;
      if(k<a.length){
        const x=a.x+a.dx*k,z=a.z+a.dz*k;
        assert.ok((x/67)**2+(z/78)**2<1,['roof',i,t,x,z].join());
      }
    }
    if(i>=16&&i<26){const x=a.x+a.dx*a.length,z=a.z+a.dz*a.length;assert.ok(Math.hypot(x,Math.max(0,Math.abs(z)-41))<52&&a.y+a.dy*a.length>1,[i,t,x,z].join());}
  }
  for(const [at,x,y,z,r] of SHELLS)assert.ok(at+4.5<LOOP&&y-r>70&&Math.hypot(x,z)<140);
});

test('the singer walks the runway without jumps and stays on the stage',()=>{
  const a={},b={};
  for(let t=0;t<LOOP;t+=1/30){
    singer(t,a);singer((t+1/30)%LOOP,b);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.12,String(t));
    assert.ok(onStage(a.x,a.z),String(t));
  }
  assert.ok(singer(80,a).z>-9&&singer(130,a).z<-45);
});

test('everybody stays inside the site, on the deck, the pitch or the plaza',()=>{
  const site=fresh(),scene=eventScene(site),mesh=scene.group.getObjectByName('Pejalan kaki');
  assert.ok(mesh.count<=160,String(mesh.count));
  const m=new THREE.Matrix4(),p=new THREE.Vector3(),last=[];
  for(;site.elapsed<LOOP+2;site.elapsed+=.25){
    scene.stage(.25,view);scene.update(site.elapsed);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,m);p.setFromMatrixPosition(m);
      const size=m.getMaxScaleOnAxis();
      assert.ok(Math.abs(p.x)<=site.w&&Math.abs(p.z)<=site.d&&p.y>=0);
      if(Math.hypot(p.x,p.z)<100&&onStage(p.x,p.z))assert.ok(p.y>=2.5||size<.1);
      if(last[i]&&size>.2&&last[i][3]>.2)assert.ok(Math.hypot(p.x-last[i][0],p.z-last[i][2])<1.6,[i,site.elapsed,p.x,p.z].join());
      last[i]=[p.x,p.y,p.z,size];
    }
  }
});

test('the show is dark by day and drops detail far away',()=>{
  const site=fresh(),scene=eventScene(site),get=name=>scene.group.getObjectByName(name);
  site.elapsed=45;
  scene.stage(.1,view);
  const full=get('Penonton lapangan').geometry.instanceCount;
  assert.ok(get('Lampu sorot').visible&&get('Lautan lampu').visible);
  scene.stage(.1,{...view,height:800});
  assert.ok(get('Penonton lapangan').geometry.instanceCount<full*.6);
  scene.stage(.1,{...view,night:0,minutes:900});
  assert.ok(!get('Lampu sorot').visible&&!get('Lautan lampu').visible&&!get('Api dan kembang api').visible);
  let shapes=0;
  scene.group.traverse(o=>{if(o.isMesh||o.isPoints)shapes++;});
  assert.ok(shapes<=20,String(shapes));
});

test('one cue per bar at night, and a sound check by day',()=>{
  const site=fresh(),scene=eventScene(site),heard=[];
  scene.stage(0,view);
  for(;site.elapsed<LOOP-.01;site.elapsed+=1/60){const c=scene.cue();if(c)heard.push(c);}
  assert.deepEqual(heard,Array.from({length:LOOP/BAR},(_,i)=>'bar'+i));
  // A tab that comes back in the middle of a bar waits for the next one.
  site.elapsed=LOOP+31.2;assert.equal(scene.cue(),undefined);
  site.elapsed=LOOP+32.01;assert.equal(scene.cue(),'bar16');
  scene.stage(0,{...view,night:0});
  const day=[];
  for(site.elapsed=0;site.elapsed<LOOP;site.elapsed+=1/30){const c=scene.cue();if(c)day.push(c);}
  assert.ok(day.length>3&&day.every(c=>c==='cek'));
});

test('every bar has music that starts on time and ends soon after it',()=>{
  let notes=[];
  const param=()=>({value:0,setValueAtTime(v,t){assert.ok(Number.isFinite(v+t));},linearRampToValueAtTime(v,t){assert.ok(Number.isFinite(v+t));},exponentialRampToValueAtTime(v,t){assert.ok(v>0&&Number.isFinite(t));}});
  const node=()=>({gain:param(),frequency:param(),Q:param(),pan:param(),connect:to=>to,start(t){this.from=t;},stop(t){notes.push([this.from,t]);}});
  const ctx={currentTime:10,createGain:node,createBiquadFilter:node,createOscillator:node,createStereoPanner:node,createBufferSource:node,createPeriodicWave:()=>({})};
  const kit={ctx,bus:node(),noise:{},random:(a,b)=>(a+b)/2,note(bus,wave,start,length,hz,volume){
    assert.ok(wave&&length>0&&volume>0&&hz.every(f=>f>25&&f<9000),[start,length,hz].join());notes.push([start,start+length]);}};
  for(let bar=0;bar<LOOP/BAR;bar++){
    notes=[];playBar(kit,.8,bar);
    assert.ok(notes.length>5&&notes.length<240,bar+' '+notes.length);
    assert.ok(notes.every(([a,b])=>a>=10&&a<10+BAR*2.7&&b>a&&b<10+9),String(bar));
    assert.ok(Math.min(...notes.map(n=>n[0]))<10.05);
    assert.equal(typeof sounds['bar'+bar],'function');
  }
  sounds.cek(kit,1);
});
