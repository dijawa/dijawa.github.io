import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as THREE from 'three';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {ll} from '../src/jakpus.js';
import {decodeTile,tileScale} from '../src/details.js';
import {eventSites} from '../src/events.js';
import {eventScene} from '../src/models/event-scenes.js';
import {JAMMED,NORMAL} from '../src/lebaran.js';
import {LOOP,KICK,WHISTLE,GOAL,goals,scoreAt,minuteAt,boardText,match,ballAt,manAt,seats,tiers,cues,sounds,mood,traffic,place} from '../src/models/laga.js';

const site=()=>({...eventSites.find(s=>s.id==='laga'),elapsed:0});

test('the board follows the goals and the clock of the match',()=>{
  assert.deepEqual(scoreAt(0),[0,0]);
  for(const [i,g] of goals.entries()){
    const before=scoreAt(g.t-.1),after=scoreAt(g.t+.1);
    assert.equal(after[g.team],before[g.team]+1);
    assert.equal(after[1-g.team],before[1-g.team]);
    assert.match(boardText(g.t+1),/^GO/);
    assert.ok(i===0||g.t-goals[i-1].t>15);
  }
  assert.deepEqual(scoreAt(WHISTLE),[2,1]);
  assert.equal(minuteAt(KICK-1),0);
  assert.equal(minuteAt(WHISTLE),90);
  let last=0;
  for(let t=KICK;t<WHISTLE;t+=.5){assert.ok(minuteAt(t)>=last&&minuteAt(t)<=90);last=minuteAt(t);}
  assert.ok(LOOP>=90&&LOOP<=180);
});

test('every goal crosses the line between the posts and stays in the net',()=>{
  const [w,h,line]=GOAL,b=new THREE.Vector3();
  for(const g of goals){
    const side=g.team===0?1:-1;
    let crossed=0;
    for(let t=g.t-1.2;t<g.t+5;t+=.02){
      const z=ballAt(t,b).z*side;
      if(!crossed&&z>=line){crossed=t;assert.ok(Math.abs(b.x)<w-.2&&b.y<h-.1&&b.y>0,'inside the frame');}
      if(crossed)assert.ok(z>=line&&z<line+2.3);
    }
    assert.ok(crossed&&crossed<=g.t+.05);
  }
});

test('ball and players move without jumps, on the pitch, also where the round starts again',()=>{
  const a={},c={},b=new THREE.Vector3(),d=new THREE.Vector3();
  for(let t=0;t<LOOP;t+=.1){
    assert.ok(ballAt(t,b).distanceTo(ballAt(t+.1,d))<8.5,'ball '+t);
    for(let i=0;i<25;i++){
      manAt(i,t,a);manAt(i,t+.1,c);
      assert.ok(Math.hypot(a.x-c.x,a.z-c.z)<1.05,'player '+i+' at '+t);
      if(t>KICK&&t<WHISTLE)assert.ok(Math.abs(a.x)<37&&Math.abs(a.z)<56,'player '+i+' at '+t);
    }
  }
  // Whoever passes or receives has the ball at his feet.
  for(const k of match().plan)if(k.man!==undefined){manAt(k.man,k.t,a);ballAt(k.t,b);assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<1.2);}
  // The game is spread out: the teams do not all chase the ball.
  for(let t=KICK+4;t<WHISTLE;t+=7){
    let near=0;
    ballAt(t,b);
    for(let i=0;i<22;i++){manAt(i,t,a);near+=Math.hypot(a.x-b.x,a.z-b.z)<8;}
    if(!goals.some(g=>t>g.t&&t<g.t+13))assert.ok(near<=8,near+' at '+t);
  }
});

test('the seats lie on the stands of the detailed tile, inside the footprint',async()=>{
  const list=seats();
  assert.ok(list.length>25000&&list.length<45000);
  for(const [x,y,z] of list)assert.ok(Math.abs(x)<place[4]&&Math.abs(z)<place[5]&&y>0);
  await MeshoptDecoder.ready;
  const [east,north]=ll(106.82752125,-6.1836195),a=place[3]*Math.PI/180,c=Math.cos(a),s=Math.sin(a),faces=[];
  for(const name of ['m-4_5','d-4_5','m-3_5','d-3_5']){
    const g=decodeTile(new Uint8Array(gunzipSync(readFileSync(new URL('../assets/landmarks/'+name+'.bin.gz',import.meta.url)))).buffer,false);
    const p=g.attributes.position.array,index=g.index.array,ox=east-(name[2]*768)-place[0],oz=-north+5*768-place[1];
    const at=i=>{const x=ox+p[i*3]*tileScale.x,z=oz+p[i*3+2]*tileScale.z;return [x*c-z*s,p[i*3+1]*tileScale.y,x*s+z*c];};
    for(let i=0;i<index.length;i+=3){
      const t=[at(index[i]),at(index[i+1]),at(index[i+2])];
      if(t.every(v=>Math.abs(v[0])<120&&Math.abs(v[2])<146&&v[1]<27))faces.push(t);
    }
  }
  const below=(x,z)=>{
    let top=-1;
    for(const [A,B,C] of faces){
      const d=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);
      if(Math.abs(d)<1e-6)continue;
      const u=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/d,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/d;
      if(u>=0&&v>=0&&u+v<=1)top=Math.max(top,u*A[1]+v*B[1]+(1-u-v)*C[1]);
    }
    return top;
  };
  let good=0,n=0;
  for(let i=0;i<list.length;i+=211){
    const [x,y,z]=list[i];n++;
    // Rails and stairs differ by a step here and there.
    if(Math.abs(below(x,z)-(y+place[2]))<.25)good++;
  }
  assert.ok(good/n>.9,good+' of '+n);
  assert.equal(tiers.length,24);
});

test('people stay inside the footprint for the whole round, with finite poses',()=>{
  const s=site(),{group,update}=eventScene(s),mesh=group.getObjectByName('Pejalan kaki'),m=new THREE.Matrix4(),v=new THREE.Vector3();
  assert.ok(mesh.count>60&&mesh.count<=250);
  for(let t=0;t<LOOP*1.1;t+=1.3){
    s.elapsed=t;update(t);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,m);v.setFromMatrixPosition(m);
      assert.ok(m.elements.every(Number.isFinite)&&Math.abs(v.x)<=s.w&&Math.abs(v.z)<=s.d&&v.y>=0);
      // Nobody walks through the front of the stands.
      assert.ok((v.x/64)**2+(v.z/92)**2<1.001,i+' at '+t+' '+v.toArray());
    }
  }
});

test('the mood of the crowd is a function of the time and closes the round',()=>{
  const names=['uT','uFill','uJump','uArms','uWaveOn','uTifo','uClap','uAway','uTorch','uFlash','uFlag','uSad'];
  const u=Object.fromEntries([...names,'uGoal','uParty','uWave','uOut','uIn','uPulse'].map(k=>[k,{value:0}]));
  const read=t=>{mood(t,u);return names.slice(1).map(k=>u[k].value);};
  const start=read(0),end=read(LOOP-1e-6);
  start.forEach((v,i)=>assert.ok(Math.abs(v-end[i])<.02,names[i+1]+' '+v+' '+end[i]));
  mood(goals[0].t+1,u);assert.ok(u.uJump.value>.9&&u.uGoal.value<1.1);
  mood(goals[1].t+1,u);assert.ok(u.uAway.value>.9&&u.uJump.value<.3&&u.uSad.value>.9);
  mood(161,u);assert.ok(u.uFill.value<.1&&u.uOut.value>0);
  mood(60,u);assert.ok(u.uWaveOn.value>.9&&u.uFill.value===1);
});

test('every cue has a voice, is played once and none are lost',()=>{
  const s=site(),scene=eventScene(s),heard=[];
  for(const [,name] of cues)assert.ok(sounds[name],name);
  for(;s.elapsed<LOOP*2-.01;s.elapsed+=1/60){const cue=scene.cue();if(cue)heard.push(cue);}
  assert.equal(heard.filter(n=>n==='gol').length,6);
  assert.ok(Math.abs(heard.length-cues.length*2)<=2,heard.length+' '+cues.length*2);
  // A jump forward drops what was missed.
  s.elapsed=LOOP*2+100;scene.cue();
  let burst=0;
  for(let i=0;i<10;i++)burst+=!!scene.cue();
  assert.ok(burst<=1);
  const param=()=>({value:0,setValueAtTime(v){assert.ok(Number.isFinite(v));},linearRampToValueAtTime(v,t){assert.ok(Number.isFinite(v+t));},exponentialRampToValueAtTime(v,t){assert.ok(v>0&&Number.isFinite(t));},setTargetAtTime(){}});
  let nodes=0;
  const node=()=>({frequency:param(),gain:param(),Q:param(),connect(n){return n;},start(){nodes++;},stop(){}});
  const kit={ctx:{currentTime:1,createBufferSource:node,createBiquadFilter:node,createGain:node},bus:node(),noise:{},horn:{},note(bus,wave,t,length,hz,v){assert.ok(length>0&&hz.every(h=>h>20)&&v>=0);nodes++;},random:(a,b)=>(a+b)/2};
  for(const voice of Object.values(sounds)){const before=nodes;voice(kit,.8);assert.ok(nodes>before);}
});

test('the large roads around Senayan are jammed, the others are not',()=>{
  const road=(cls,...p)=>traffic({cls,p});
  assert.equal(road(2,-3368,-4832,-3360,-4826).flow,JAMMED); // Sudirman
  assert.equal(road(1,-3675,-2691,-3268,-3172).flow,JAMMED); // Gatot Subroto
  assert.equal(road(2,-4098,-4468,-4085,-4817).flow,JAMMED); // Asia Afrika
  assert.equal(road(5,-3368,-4832,-3360,-4826).flow,NORMAL);
  assert.equal(road(1,0,0,100,0).flow,NORMAL);
  assert.equal(road(2,-3368,-4832,-3360,-4826),road(1,-3675,-2691,-3268,-3172),'one constant object');
});
