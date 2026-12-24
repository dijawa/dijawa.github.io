import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { decodeJakpus } from '../src/jakpus.js';
import { decodeFlyovers, deckIndex } from '../src/flyovers.js';
import { roadGraph, finish, at, along, nextTurn } from '../src/arcade/roads.js';
import { motor, van, vehicle, step, wrap, contact, body } from '../src/arcade/drive.js';
import { rating, fare, allowance, createOjol, shift } from '../src/arcade/ojol.js';
import { createAngkot, routes as trayek, ticket, people, target as setoran } from '../src/arcade/angkot.js';
import { createHeli, waterIndex, roofIndex, fly, aim } from '../src/arcade/heli.js';
import { createMasinis, lines, legTime, stationScore, step as roll, effort, whoosh, fastLines, shortcuts, busway, busLines, hazards } from '../src/arcade/masinis.js';
import { buildNetwork, plan, pick, exits, reached, boardable, points } from '../src/arcade/rute.js';
import { candidates, placeOf, today, summary, arrow, mark } from '../src/arcade/harian.js';
import { areas, ordered, registered } from '../src/landmark-list.js';
import { prepareNetwork } from '../src/transit.js';
import { airports, createPilot, fly as glideDown, glide, landingScore, runway, skies } from '../src/arcade/pilot.js';
import { seeded } from '../src/challenge.js';
import { leftLane } from '../src/arcade/stage.js';

export const data=name=>gunzipSync(readFileSync(new URL('../data/'+name+'.bin.gz',import.meta.url)));
export const json=name=>JSON.parse(data(name));
const D=decodeJakpus(new Uint8Array(data('jakpus'))),flow=json('traffic').core;
D.roads.forEach((r,i)=>{r.flow=flow[i];});
const graph=roadGraph(D.roads,deckIndex(decodeFlyovers(json('flyovers'))));
const places=json('places')[0].map(r=>({name:r[0],x:r[1],n:-r[2],kind:r[3]}));
const dining=json('dining').map(r=>({x:r[0],n:r[1],name:r[5]}));

let seed=5;
const random=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
const somewhere=()=>{const s=graph.segments[Math.floor(random()*graph.segments.length)];return {x:s.x,n:s.n};};

// The panels and the camera replaced by plain values.
function fakeStage(){
  const said=[],stage={time:0,playing:false,said,signs:{target(){},path(){},clear(){}},notch(n){stage.lever=n;},
    hud:{goal(a,b){stage.goal=a+' · '+b;},meter(){},speed(v,limit){stage.speed=v;stage.limit=limit;},dock(){},dark(text){said.push(text);},stats(rows){stage.chips=rows.map(r=>r.slice(0,2).join(' '));},say(text){said.push(text);}},
    show(game){stage.game=game;stage.playing=true;},stop(){if(stage.playing){stage.playing=false;stage.game.end();}}};
  const view={eye:new THREE.Vector3(),forward:new THREE.Vector3(),far:0,fov:0};
  stage.run=(seconds,pilot,until)=>{
    for(let t=0;t<seconds&&stage.playing;t+=1/30){
      const input={steer:0,thrust:0,rise:0,gas:false,brake:false,action:false,notch:stage.lever??0};
      pilot(input,stage.game.map(),1/30);
      stage.time+=1/30;
      if(stage.game.step(1/30,input,view)===false){stage.stop();return;}
      assert.ok([...view.eye.toArray(),...view.forward.toArray(),view.fov].every(Number.isFinite),'camera');
      if(until?.())return;
    }
  };
  return stage;
}
// Follows the route in the left lane and stops at the marker.
function rider(input,m){
  const {s}=along(m.line,m.x,m.n),q=at(m.line,s+11),t=Math.atan2(q.dn,q.dx),road=graph.nearest(q.x,q.n,30);
  const lane=road?leftLane(road.s):0,e=wrap(Math.atan2(q.n+Math.cos(t)*lane-m.n,q.x-Math.sin(t)*lane-m.x)-m.heading);
  const d=Math.hypot(m.dots[0].x-m.x,m.dots[0].n-m.n);
  input.steer=Math.max(-1,Math.min(1,-e*2.2));
  // Slows down for the marker and for bends, like a person would.
  const speed=Math.hypot(m.x-(rider.x??m.x),m.n-(rider.n??m.n))*30;
  Object.assign(rider,{x:m.x,n:m.n});
  let limit=17;
  for(let k=10;k<=40;k+=10){
    const f=at(m.line,s+k),bend=Math.abs(wrap(Math.atan2(f.dn,f.dx)-m.heading));
    if(bend>.5)limit=Math.min(limit,5+k*.25);
  }
  if(d<9&&!m.keep)limit=0;else if(d<35)limit=Math.min(limit,6);
  input.brake=speed>limit+1.5||limit===0;
  input.gas=!input.brake&&speed<limit;
}

test('every pair of streets in the centre has a route along real streets',()=>{
  assert.ok(graph.segments.length>20000);
  let against=0;
  for(let i=0;i<120;i++){
    const a=somewhere(),b=somewhere(),line=graph.route(a,b);
    assert.ok(line,'no route');
    assert.ok(line.length+.5>=Math.hypot(a.x-b.x,a.n-b.n));
    assert.ok(Math.hypot(line.p[0]-a.x,line.p[1]-a.n)<1&&Math.hypot(line.p.at(-2)-b.x,line.p.at(-1)-b.n)<1);
    for(let s=5;s<line.length;s+=60){
      const p=at(line,s,{}),road=graph.nearest(p.x,p.n,20);
      assert.ok(road&&road.edge<=0,'route leaves the street');
      const {oneWay,dx,dn}=road.s,dot=(dx*p.dx+dn*p.dn)*oneWay;
      if(dot<-.95&&Math.hypot(road.x-p.x,road.n-p.n)<.05)against+=60;
    }
  }
  assert.ok(against<2500,'against one-way traffic: '+against+' m');
});

test('turns are announced as left or right',()=>{
  const line=finish([0,0,100,0,100,80]);
  assert.deepEqual(nextTurn(line,0),{distance:100,side:'kiri',back:false});
  assert.equal(nextTurn(finish([0,0,100,0,100,-80]),40).side,'kanan');
  assert.equal(nextTurn(finish([0,0,100,0,200,8]),0),null);
});

test('steering right turns right and the vehicle never leaves the street',()=>{
  const v=vehicle(motor,0,0,0),free={nearest:()=>null};
  for(let i=0;i<30;i++)step(v,{steer:0,gas:true},1/30,free);
  assert.ok(v.x>1&&Math.abs(v.n)<1e-9);
  for(let i=0;i<20;i++)step(v,{steer:1,gas:true},1/30,free);
  assert.ok(v.heading<-.2&&v.n<0,'south of the start when it faces east');
  for(const spec of [motor,van])for(let k=0;k<25;k++){
    const p=somewhere(),w=vehicle(spec,p.x,p.n,random()*6.28);
    for(let i=0;i<400;i++){
      step(w,{steer:random()*2-1,gas:random()<.9,brake:random()<.1},1/30,graph);
      const near=graph.nearest(w.x,w.n,60);
      assert.ok(near.edge<spec.margin+1.5,'left the street by '+near.edge);
      assert.ok(Math.abs(w.speed)<=spec.top+.01);
    }
  }
});

test('only running into something ahead counts as a crash',()=>{
  const v=vehicle(motor,0,0,0);v.speed=14;
  const b=body(v);
  assert.ok(contact(v,b,{x:2,n:.1,w:1.1,speed:0},{x:-.5,n:0},1/30)>10);
  assert.equal(v.x,-.5);
  v.speed=14;v.x=0;
  assert.equal(contact(v,b,{x:1,n:1.5,w:1.1,speed:0},{x:-.5,n:0},1/30),0);
  assert.ok(v.speed>12&&v.n<0,'pushed away from it');
  assert.equal(contact(v,b,{x:-3,n:0,w:1.1,speed:9},{x:0,n:0},1/30),0);
});

test('stars fall with bumps and delay, and pay follows the stars',()=>{
  assert.equal(rating(0,-5),5);
  assert.equal(rating(1,0),4.5);
  assert.equal(rating(0,9),4);
  assert.equal(rating(9,500),1);
  assert.ok(fare(900,5)>fare(900,3)&&fare(900,5,1.5)>fare(900,5)&&fare(1500,5)>fare(900,5));
  assert.ok(allowance(1000)>1000/17+20);
});

test('a rider can finish several orders in one shift',()=>{
  const stage=fakeStage();
  let result;
  const traffic={player:null,touching:()=>null};
  const game=createOjol({stage,graph,places,dining,traffic,sound(){},aspect:()=>1.6,start:()=>({x:-1370,n:-1480})});
  assert.equal(game.play(r=>{result=r;}),true);
  assert.ok(traffic.player.body&&traffic.player.draw);
  stage.run(shift+5,rider);
  assert.ok(result.rows.length>=2,'orders '+result.rows.length+' '+stage.goal);
  assert.ok(result.score>=15000);
  assert.equal(result.rows.length+' pesanan selesai',result.lines[0]);
});

const pen=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({width:40,addColorStop(){}}),set:(o,k,v)=>{o[k]=v;return true;}});
globalThis.document??={getElementById:()=>({hidden:true,textContent:''}),createElement:()=>({width:1,height:1,style:{},getContext:()=>pen})};
const network=prepareNetwork(json('transit'),decodeFlyovers(json('flyovers')));
for(const route of network.routes)for(const run of route.runs)if(route.mode!=='tj')Object.assign(run,{cars:Array(8),spacing:20.5});

test('a train speeds up and stops within the distance its brakes allow',()=>{
  const t={speed:0,accel:0};let d=0,s=0;
  while(t.speed<20&&s<90){roll(t,4,1/30);d+=t.moved;s+=1/30;}
  assert.ok(s>25&&s<60,'to 72 km/h in '+s);
  d=0;while(t.speed>0){roll(t,-3,1/30);d+=t.moved;}
  assert.ok(d>240&&d<300,'brakes in '+d);
  assert.equal(t.accel,0);
  assert.ok(effort(-5,10)<effort(-4,10));
});

test('a perfect stop gives a hundred points and every fault costs some',()=>{
  assert.equal(stationScore(.3,-10,100).total,100);
  assert.ok(stationScore(6,0,100).total<80);
  assert.ok(stationScore(0,20,100).total<85);
  assert.equal(stationScore(12,60,0).total,0);
});

test('every line can be driven to its last station',()=>{
  for(const id of Object.keys(lines)){
    const stage=fakeStage(),transit={data:network};let result;
    const game=createMasinis({stage,graph,transit,sound(){},scale:()=>1,aspect:()=>1.6});
    game.choose(id);
    assert.equal(game.play(r=>{result=r;}),true,id);
    const run=transit.guest;
    assert.equal(run.clears({cars:Array(8),route:run.route,path:run.path,distance:run.distance+400,dir:1}),true);
    assert.equal(run.clears({cars:Array(8),route:run.route,path:run.path,distance:run.distance+400,dir:-1}),false);
    // Brakes at 0.62 m/s² towards the mark, which the panel shows.
    stage.run(700,(input,m)=>{
      const text=stage.goal?.match(/Sisa ([\d,]+) (m|km)/);
      if(!text)return;
      const left=+text[1].replace(',','.')*(text[2]==='km'?1000:1),v=run.speed/3.6;
      const zone=stage.limit===45||left<420?12:20,want=Math.min(zone,Math.sqrt(2*.5*Math.max(0,left-.3)));
      stage.lever=left<.35?-2:v>want+.6?-4:v>want+.15?-2:v>want-.4?0:left<8?1:4;
    });
    assert.ok(result,id);
    assert.equal(result.rows.length,lines[id].stops.length-1);
    assert.ok(result.score>=150,id+' '+result.score+' '+JSON.stringify(result.rows));
    assert.equal(transit.guest,null);
  }
  assert.ok(legTime(1900)>110&&legTime(1900)<160);
});

test('Whoosh reaches full speed, skips the long way and stops at its platforms',()=>{
  const t={speed:0,accel:0};let d=0,s=0;
  while(t.speed<96&&s<120){roll(t,4,1/30,whoosh);d+=t.moved;s+=1/30;}
  assert.ok(s>45&&s<75&&d<3600,s+' '+d);
  for(const id of Object.keys(fastLines)){
    const stage=fakeStage(),transit={data:network};let result;
    const game=createMasinis({stage,graph,transit,sound(){},scale:()=>1,aspect:()=>1.6},whoosh);
    game.choose(id);
    assert.equal(game.play(r=>{result=r;}),true,id);
    const run=transit.guest;let top=0;
    stage.run(900,()=>{
      const text=stage.goal?.match(/Sisa ([\d,]+) (m|km)/);
      if(!text)return;
      const left=+text[1].replace(',','.')*(text[2]==='km'?1000:1),v=run.speed/3.6,zone=stage.limit===100?26:96;
      const want=Math.min(zone,left<520?Math.max(.6,Math.sqrt(2*.8*Math.max(0,left-.3))):Math.sqrt(26*26+2*1*(left-520)));
      top=Math.max(top,run.speed);
      stage.lever=left<.35?-2:v>want+1?-4:v>want+.2?-2:v>want-.5?0:left<8?1:4;
    });
    assert.ok(result,id);
    assert.ok(top>325&&top<356,'top '+top);
    assert.equal(result.rows.length,fastLines[id].stops.length-1);
    assert.ok(result.score>=200&&stage.time<560,id+' '+stage.time+' '+result.score+' '+JSON.stringify(result.rows));
  }
  const route=network.routes.find(r=>r.mode==='whoosh'),path=route.paths[0],at=path.calls.map(c=>c[1]);
  assert.equal(shortcuts(route,path,at[0],at[1]).length,2);
  assert.equal(shortcuts(route,path,at[2],at[3]).length,1);
});

test('a bus driver honks at intruders, waits for people and stops at each shelter',()=>{
  for(const id of Object.keys(busLines))for(const seed of [3,8]){
    const stage=fakeStage(),traffic={player:null},transit={data:network},drawn=[];let result;
    const game=createMasinis({stage,graph,transit,traffic,sound(){},scale:()=>1,aspect:()=>1.6,dice:seeded(seed)},busway);
    game.choose(id);
    assert.equal(game.play(r=>{result=r;}),true,id);
    const run=transit.guest;
    assert.equal(run.clears({cars:Array(8),route:run.route,path:run.path,distance:run.distance,dir:1}),false);
    assert.equal(run.clears({cars:null,route:run.route,path:run.path,distance:run.distance+90,dir:1}),true);
    let calm=0;
    stage.run(700,()=>{
      traffic.player.draw({draw:v=>drawn.push(v.type)},{person(seed,x,y,z){assert.ok([x,y,z].every(Number.isFinite));}},stage.time);
      const text=stage.goal?.match(/Sisa ([\d,]+) (m|km)/),v=run.speed/3.6;
      if(/penyeberang/.test(stage.goal)){stage.lever=v>.1?-4:0;return;}
      if(/penerobos/.test(stage.goal)&&(calm-=1/30)<=0){calm=1;stage.game.press('action');stage.lever=v>5?-2:0;return;}
      if(!text)return;
      const left=+text[1].replace(',','.')*(text[2]==='km'?1000:1),want=Math.min(stage.limit===30?8:13.4,Math.sqrt(2*.9*Math.max(0,left-.3)));
      stage.lever=left<.35?-2:v>want+.6?-4:v>want+.15?-2:v>want-.4?0:left<8?1:4;
    });
    assert.ok(result,id);
    assert.equal(result.rows.length,3);
    assert.ok(result.score>=200,id+' '+result.score+' '+stage.time+JSON.stringify(result.rows)+stage.said.join('|'));
    assert.ok(drawn.length>0);
    assert.equal(traffic.player,null);
  }
  // Someone who never brakes or honks meets every one of them.
  const list=hazards(0,1500,seeded(4));
  assert.ok(list.length>=4&&new Set(list.map(h=>h.kind)).size>1);
  assert.ok(list.every((h,i)=>h.s<=1390&&(!i||h.s-list[i-1].s>=190)));
});

test('the runways of the pilot are those of the models',async()=>{
  for(const [id,file,name] of [['yia','jogjasolo','yiaRunway'],['juanda','surabaya','juandaRunway']]){
    const code=readFileSync(new URL('../src/models/wilayah/'+file+'.js',import.meta.url),'utf8');
    const [x,z,angle,length,,,[ring]]=JSON.parse(code.match(new RegExp(name+':(\\[.*\\]\\]\\]),'))[1].replace(/([[,]-?)\./g,'$10.'));
    const a=(ring[0]+ring[4])/2,b=(ring[1]+ring[5])/2,c=Math.cos(angle),s=Math.sin(angle),port=airports[id];
    const far=[a+length/2,b],[px,pz]=port.point(port.to,0);
    assert.ok(Math.hypot(x+c*far[0]+s*far[1]-px,z-s*far[0]+c*far[1]-pz)<3,id);
  }
});

test('a pilot who follows the slope lands softly, one who dives does not',()=>{
  globalThis.document.getElementById??=()=>({});
  for(const [id,port] of [...Object.keys(skies).map(s=>[s,'cgk']),['cerah','juanda'],['cerah','yia']])for(const good of [true,false]){
    const stage=fakeStage(),world=new THREE.Group();let result,u=-8400,v=0,last;
    stage.signs.target=()=>{};
    const game=createPilot({stage,world,sound(){},aspect:()=>1.6,dice:seeded(5)});
    game.choose(port);game.choose(id);
    assert.equal(game.option(),port==='cgk'?id:port+'-'+id);
    assert.equal(game.play(r=>{result=r;}),true);
    const {angle,point}=airports[port],[ox,oz]=point(0,0),plane=world.children[0],here=()=>{
      const c=Math.cos(angle),s=Math.sin(angle),x=plane.position.x-ox,z=plane.position.z-oz;
      return {u:c*x-s*z,v:s*x+c*z,h:plane.position.y-1.55};
    };
    stage.run(260,input=>{
      const p=here(),rate=last?(p.v-last.v)*30:0;last=p;
      if(p.u< -20000)return;
      const want=Math.max(-14,Math.min(14,-p.v*.14));
      input.steer=Math.max(-1,Math.min(1,(want-rate)*.12));
      input.thrust=good?(p.h<11?1:Math.max(-1,Math.min(1,(glide(p.u)-p.h)*.06))):-1;
      input.action=p.h<.01;
    });
    assert.ok(result,id);
    if(good)assert.ok(result.score>=75&&result.stars>=2,id+' '+result.score+JSON.stringify(result));
    else assert.equal(result.stars,0);
    assert.equal(plane.visible,false);
  }
  assert.equal(landingScore({rings:12,all:12,sink:1,v:0,u:runway.aim+180,stopped:true}).total,100);
});

test('the crowd of an angkot always rides a while and leaves before the end',()=>{
  const rows=people(2700,random);
  assert.ok(rows.length>=12);
  for(const p of rows)assert.ok(p.leave>=p.s+270&&p.leave<=2670);
  assert.ok(ticket(900)>ticket(400)&&ticket(900,true)<ticket(900));
  assert.equal(ticket(733)%500,0);
});

test('a careful angkot driver earns a deposit, a waiting one loses the riders',()=>{
  let best=0;
  for(const id of Object.keys(trayek)){
    const stage=fakeStage(),traffic={player:null,touching:()=>null};let result;
    const game=createAngkot({stage,graph,traffic,sound(){},aspect:()=>1.6});
    game.choose(id);
    assert.equal(game.play(r=>{result=r;}),true,id);
    stage.run(320,(input,m)=>{
      const stop=/Berhenti di sini/.test(stage.goal??''),d=/· (\d+) m/.exec(stage.goal??'');
      rider(input,{...m,keep:true,dots:[{x:m.x+99,n:m.n}]});
      const v=Math.hypot(m.x-(stage.x??m.x),m.n-(stage.n??m.n))*30;
      Object.assign(stage,{x:m.x,n:m.n});
      if(stop||d&&+d[1]<40&&v>5){input.gas=false;input.brake=v>.3;}
    });
    assert.ok(result,id);
    best=Math.max(best,result.score);
    assert.ok(result.score>20000,id+' '+result.score+' '+result.lines);
  }
  assert.ok(best<setoran*3);
  const stage=fakeStage(),traffic={player:null,touching:()=>null};
  createAngkot({stage,graph,traffic,sound(){},aspect:()=>1.6}).play(()=>{});
  let on=0;
  stage.run(290,(input,m)=>{
    on=+/Kursi (\d+)/.exec(stage.chips?.[2])?.[1]||0;
    if(on||stage.said.some(t=>/ngetem/.test(t)))return;
    rider(input,{...m,keep:true,dots:[{x:m.x+99,n:m.n}]});
    if(/Berhenti di sini/.test(stage.goal??''))Object.assign(input,{gas:false,brake:true});
  });
  assert.ok(stage.said.some(t=>/pindah angkot/.test(t)),stage.said.join('|'));
});

const {roof}=roofIndex(D.buildings);
const wet=waterIndex(D.waterPolys,D.waterLines,(x,n)=>[[0,0],[14,0],[-14,0],[0,14],[0,-14]].every(([a,b])=>roof(x+a,n+b)<7));
const heli=(stage,at,dice)=>createHeli({stage,dice,graph,world:new THREE.Group(),glow:null,buildings:D.buildings,water:{polys:D.waterPolys,lines:D.waterLines},
  places,start:()=>at,sound(){},scale:()=>1,aspect:()=>1.6});

test('a helicopter finds water, climbs over roofs and aims better when low and near',()=>{
  const s=wet.nearest(0,0);
  assert.equal(wet.below(s.x,s.n),true);
  const c={x:0,n:0,y:20,heading:0,vx:0,vn:0,turn:0,climb:0,pitch:0,bank:0};
  for(let i=0;i<300;i++)fly(c,{steer:0,thrust:1,rise:-1},1/30,60);
  assert.ok(c.y>55&&c.x>300);
  assert.equal(aim(4,15),1);
  assert.equal(aim(40,15),0);
  assert.equal(aim(4,90),0);
});

test('a friend with the same seed and start meets the same fires',()=>{
  const fires=seed=>{
    const stage=fakeStage();
    assert.equal(heli(stage,{x:-500,n:-600},seeded(seed)).play(()=>{}),true);
    return stage.game.map().dots.map(d=>[d.x,d.n]);
  };
  assert.equal(fires(5).length,2);
  assert.deepEqual(fires(5),fires(5));
  assert.notDeepEqual(fires(5),fires(6));
});

test('a pilot puts out several fires and an idle one loses buildings',()=>{
  const chance=Math.random;
  // Fixed starts of the random numbers, so that a failure can be repeated.
  try{for(const seed of [2,3,8,9,12]){
    Math.random=seeded(seed);
    const stage=fakeStage();let result;
    assert.equal(heli(stage,{x:-500,n:-600}).play(r=>{result=r;}),true);
    stage.run(260,(input,m)=>{
      const tank=+/Air (\d+)%/.exec(stage.chips?.join(' ')??'')?.[1]||0,air=/air/i.test(stage.goal??'');
      const list=air?[wet.nearest(m.x,m.n)]:m.dots,g=list.slice().sort((a,b)=>Math.hypot(a.x-m.x,a.n-m.n)-Math.hypot(b.x-m.x,b.n-m.n))[0];
      if(!g)return;
      const d=Math.hypot(g.x-m.x,g.n-m.n),e=wrap(Math.atan2(g.n-m.n,g.x-m.x)-m.heading);
      input.steer=d>8?Math.max(-1,Math.min(1,-e*2)):0;
      input.thrust=Math.abs(e)>1&&d>8?0:Math.min(1,d/70);
      input.rise=d<140?-1:.3;
      input.action=!air&&d<17&&tank>0;
    });
    assert.ok(+result?.rows[0][1]>=3,seed+' '+JSON.stringify(result));
  }}finally{Math.random=chance;}
  const idle=fakeStage();let lost;
  heli(idle,{x:-500,n:-600}).play(r=>{lost=r;});
  idle.run(260,()=>{});
  assert.ok(+lost.rows[1][1]>=2&&lost.score===0,JSON.stringify(lost));
});

test('the shortest route uses the fewest rides and can be made with the buttons',()=>{
  const net=buildNetwork(network),find=name=>net.stations.find(s=>s.label===name),random=seeded(4);
  assert.ok(net.stations.length>300&&net.lines.length===25);
  assert.equal(plan(find('Stasiun KRL Jakarta Kota'),find('Stasiun KRL Bogor')).legs.length,1);
  assert.equal(plan(find('Stasiun KRL Tangerang'),find('Stasiun KRL Bogor')).legs.length,3);
  for(const rides of [2,3])for(let i=0;i<20;i++){
    const {from,to,best}=pick(net.stations,rides,random);
    assert.equal(best.legs.length,rides);
    let at=from;
    for(const leg of best.legs){
      const b=boardable(at).find(b=>b.line===leg.line);
      assert.equal(b?.from,leg.from);
      assert.ok(exits(leg.line,leg.from,to).some(e=>e.s===leg.to),from.label+' - '+to.label+' at '+leg.to.label);
      at=leg.to;
    }
    assert.ok(reached(at,to));
    // No single ride less would do.
    let near=new Set([from]);
    for(let k=1;k<rides;k++){
      const next=new Set(near);
      for(const s of near)for(const b of boardable(s))for(const t of b.line.stops)next.add(t);
      near=next;
    }
    assert.ok(![...near].some(s=>reached(s,to)));
  }
  assert.deepEqual([points(2,2),points(3,2),points(9,2)],[100,65,20]);
});

test('the daily place is the same for everyone and changes at midnight in Jakarta',()=>{
  // Places take part from their own day, so the place of a day never changes.
  const places=ordered(registered().map(([id,city])=>({id,city})));
  assert.deepEqual([1,2,3,4].map(d=>placeOf(d,candidates(d,places)).id),['katedralBdg','ciptaRasa','umnEgg1','whooshTegalluar']);
  const later=[...places,{id:'baru',city:'bandung',since:21}];
  for(let d=1;d<21;d++)for(const area of ['jawa',...Object.keys(areas)])assert.equal(placeOf(d,candidates(d,later,area)).id,placeOf(d,candidates(d,places,area)).id);
  assert.equal(candidates(21,later).length,candidates(20,later).length+1);
  const list=candidates(30,places);
  assert.equal(today(Date.UTC(2026,11,23,16,59)),1);
  assert.equal(today(Date.UTC(2026,11,23,17,0)),2);
  const cycle=list.map((_,i)=>placeOf(i+1,list).id);
  assert.equal(new Set(cycle).size,list.length);
  assert.equal(placeOf(9,list).id,placeOf(9,[...list].reverse()).id);
  assert.notDeepEqual(cycle,list.map((_,i)=>placeOf(i+1+list.length,list).id));
});

test('a shared result shows the way but not the name of the place',()=>{
  assert.equal(arrow({x:0,z:0},{x:0,z:-9}),'⬆️');
  assert.equal(arrow({x:0,z:0},{x:9,z:9}),'↘️');
  assert.equal(mark(700,false),'🟨');
  const text=summary(3,[{d:6200,hit:false,way:'↗️',text:''},{d:40,hit:true,way:'⬆️',text:''}],true);
  assert.equal(text,'Diorama Jawa · Tantangan #3 2/5\n🟥 6,2 km ↗️\n🟩 Ketemu!\nhttps://dijawa.github.io/#main=harian');
});
