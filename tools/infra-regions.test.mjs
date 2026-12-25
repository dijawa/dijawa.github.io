import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { Viewport } from '../src/viewport.js';
import { prepareNetwork, samplePath } from '../src/transit.js';
import { timetable, tripPosition } from '../src/timetable.js';
import { infrastructure } from '../src/infrastructure.js';
import { siteCatalog } from '../src/models/sites.js';
import { regions } from '../src/regions.js';
import { findServices, infraRegions, mountRegion, rankPose, reach, restLots, standsOn, streamInfra, unpackInfra } from '../src/infra-regions.js';
import { hang, LOWEST } from '../src/models/utilities.js';
import { inCourt, localCarriage } from '../src/carriage-areas.js';
import { roadModel } from '../src/models/fleet.js';

const file=name=>new URL('../data/'+name+'.bin.gz',import.meta.url);
const read=name=>JSON.parse(gunzipSync(readFileSync(file(name))));
const network=prepareNetwork(read('transit'));
const data=Object.fromEntries(infraRegions.map(r=>[r.id,unpackInfra(read('infra-'+r.id))]));
const world=new THREE.Group(),jumps=new Map();
const controls=infrastructure({...read('infrastructure'),dining:read('dining'),fuel:read('fuel')},world,new Viewport(),network,jumps);
const {sites}=siteCatalog(network);
const context={world,network,sites:[],controls};
const camera=(x,n,height=100)=>{
  const view=new Viewport(),eye=new THREE.PerspectiveCamera(30,1,1,4000);
  eye.position.set(x,160,-n+105);
  eye.lookAt(x,0,-n);
  view.sync(eye,1,height,false,true);
  return view;
};
function trains(t){
  const active=[];
  timetable(network.routes)(t,['weekday','weekday'],(run,time)=>{
    if(run.route.mode!=='kai')return;
    tripPosition(run,time,run);
    active.push({...run,cars:Array(8),spacing:20.5});
  });
  return active;
}

test('every region on the mainland and Madura has its own small file, and the counts agree',()=>{
  const land=regions.filter(r=>r.districts&&!r.isles||r.id==='bandung').map(r=>r.id);
  for(const id of land)assert(data[id],id);
  let bytes=0;
  for(const {id,bounds,counts,rest} of infraRegions){
    const d=data[id],[west,south,east,north]=bounds;
    bytes+=readFileSync(file('infra-'+id)).length;
    assert.equal(d.toll.length,counts.toll);assert.equal(d.signals.length,counts.signals);
    assert.equal(d.cross.length,counts.cross);assert.equal(rest.length,counts.rest);
    for(const [x,n] of [...d.toll,...d.cross,...d.signals,...d.ranks,...d.power,...rest])
      assert(x>=west-1&&x<=east+1&&n>=south-1&&n<=north+1,id);
  }
  assert(bytes<1.8e6);
  assert.equal(existsSync(file('infra-metro')),false);
});

test('towns with mapped traffic lights show them, each with a post beside a road',()=>{
  const all=Object.values(data).flatMap(d=>d.signals);
  for(const [name,lon,lat,r] of [['Bandung',107.6071,-6.9216,4000],['Cirebon',108.552,-6.72,5000],['Semarang',110.42,-6.985,4000],
    ['Yogyakarta',110.367,-7.797,3000],['Solo',110.822,-7.567,3000],['Surabaya',112.741,-7.263,4000],['Malang',112.633,-7.978,4000],
    ['Madiun',111.523,-7.629,4000],['Jember',113.7,-8.17,5000],['Tegal',109.13,-6.87,5000],['Banyuwangi',114.369,-8.212,6000]]){
    const x=(lon-106.83514670871315)*110672.82753326274,n=(lat+6.181184035345233)*110540;
    assert(all.some(s=>Math.hypot(s[0]-x,s[1]-n)<r),name);
  }
  for(const [x,n,arms] of all)for(const [u,v,a,w,flow] of arms){
    assert(Math.hypot(u-x,v-n)>7&&Math.hypot(u-x,v-n)<24);
    assert(w>=4&&w<=22&&'+-<>.rx'.includes(flow)&&Number.isFinite(a));
  }
});

test('the crossings of every region follow the timetable, also after the clock has moved',()=>{
  let served=0,all=0;
  for(const [id,d] of Object.entries(data)){
    const services=findServices(d.cross,network);
    all+=services.length;served+=services.filter(s=>s.length).length;
    services.forEach((rows,i)=>rows.slice(0,2).forEach(([path,at])=>{
      const p=samplePath(path,at,{});
      assert(Math.hypot(p.x-d.cross[i][0],p.n-d.cross[i][1])<9,id);
    }));
  }
  assert(served>all*.95,served+'/'+all);

  // Stop a train right on a guarded crossing of Yogyakarta and Solo.
  const d=data.jogjasolo,mounted=mountRegion({...d,lots:[]},{...context,box:infraRegions.find(r=>r.id==='jogjasolo').bounds});
  const services=findServices(d.cross,network),i=services.findIndex((s,k)=>s.length>5&&d.cross[k][5]&&d.cross[k][4]<8);
  const [x,n,a,,offset]=d.cross[i],[path,at]=services[i][0],u=Math.cos(a),v=Math.sin(a);
  mounted.layers.update(camera(x,n));
  const approach=()=>controls.vehicle(x-(offset+4)*u,n-(offset+4)*v,u,v,1.2);
  const train=distance=>[{path,distance,dir:1,cars:Array(8),spacing:20.5}];
  controls.begin(0,train(at-600));
  assert.equal(approach(),undefined);
  controls.begin(0,train(at));
  assert(approach().stopped);
  controls.begin(0,train(at+400));
  assert.equal(approach(),undefined);
  // And with the services of the day, whichever minute the clock jumps to.
  let shut=0;
  for(let t=6*3600;t<18*3600;t+=420){controls.begin(t,trains(t));if(approach())shut++;}
  let some=0;
  for(let t=6*3600;t<9*3600&&!some;t+=20){controls.begin(t,trains(t));if(approach())some++;}
  assert(some>0&&shut<100);
  mounted.close();
  assert.equal(world.children.length,0);
  assert.equal(approach(),undefined);
  assert(!path.crossings?.some(c=>c.x===x&&c.n===n));
});

test('a regional toll gate opens for a car and a red light stops one, until the region has gone',()=>{
  const d=data.semarang,box=infraRegions.find(r=>r.id==='semarang').bounds;
  const mounted=mountRegion({...d,lots:[]},{...context,box});
  const [x,n,a]=d.toll[0];
  mounted.layers.update(camera(x,n));
  controls.end(1,12);
  controls.vehicle(x,n,Math.cos(a),Math.sin(a),1.2);
  controls.end(.4,12);
  const gate=world.children.find(o=>Math.hypot(o.position.x-x,o.position.z+n)<.1);
  assert(gate.children.some(o=>Math.abs(o.rotation.x)>.5));
  const [,,arms]=d.signals.find(s=>s[2].length>=3),[u,v,b]=arms[0],dx=Math.cos(b),dn=Math.sin(b);
  mounted.layers.update(camera(u,v));
  const seen=new Set();
  for(let t=0;t<56;t++){controls.begin(t,[]);seen.add(!!controls.vehicle(u+dx*4.5,v+dn*4.5,-dx,-dn,1.2));}
  assert.deepEqual([...seen].sort(),[false,true]);
  mounted.close();
  assert.equal(controls.vehicle(u+dx*4.5,v+dn*4.5,-dx,-dn,1.2),undefined);
});

test('nothing stands on a landmark, and a new landmark clears its ground without new data',()=>{
  const d=data.jogjasolo,box=infraRegions.find(r=>r.id==='jogjasolo').bounds,[x,n]=d.ranks[0];
  const site={x,z:-n,angle:.3,w:60,d:60,area:'jogjasolo',bounds:new THREE.Box3(new THREE.Vector3(x-90,-1,-n-90),new THREE.Vector3(x+90,20,-n+90)),
    contains:(a,b)=>!!site.mask&&Math.hypot(a-x,b+n)<20};
  const stands=standsOn([site],box);
  assert(stands(x+30,n)&&!stands(x+120,n));
  site.mask=()=>true;
  assert(stands(x+10,n)&&!stands(x+30,n));
  // The real catalogue, before its models have loaded.
  for(const r of infraRegions){
    const at=standsOn(sites,r.bounds),towers=data[r.id].power.filter(([x,n])=>at(x,n));
    assert(towers.length<data[r.id].power.length*.02+3,r.id);
  }
});

test('wires hang between two towers across a hill and never dip into it',()=>{
  const ground=(x)=>140*Math.exp(-(((x-200)/90)**2));
  const pts=hang([0,0,30],[400,0,30],ground);
  for(const [x,,y] of pts)assert(y>=LOWEST,x);
  // Over a valley the wire stays level instead of following the ground.
  const valley=x=>-60*Math.sin(Math.PI*x/400);
  const over=hang([0,0,30],[400,0,30],valley)[4];
  assert(over[2]>75);
  assert.deepEqual(hang([0,0,30],[400,0,34],()=>0)[4][2],32-7.5);
});

test('each part of Java has its own carriages',()=>{
  const [jogja,solo,surabaya,wonosobo]=[[390700,-178500],[441600,-154000],[653300,-119000],[340000,-130000]];
  assert(inCourt(...jogja)&&inCourt(...solo)&&!inCourt(...surabaya));
  assert.equal(localCarriage('andong',...jogja),'andong');
  assert.equal(localCarriage('becak',...solo),'becakJogja');
  assert.equal(localCarriage('andong',...surabaya),'becak');
  assert.equal(localCarriage('andong',...wonosobo),'dokar');
  // Jakarta keeps what it had.
  for(let id=0;id<100;id++)assert.equal(localCarriage(roadModel(id,4,false,true),0,0),roadModel(id,4,false,true));
  for(const [id,d] of Object.entries(data))for(const row of d.ranks){
    assert.equal(!!row[3],inCourt(row[0],row[1]),id);
    const a=rankPose(row,0),b=rankPose(row,3);
    assert(Math.hypot(a.x-b.x,a.z-b.z)>13);
  }
  assert(data.jogjasolo.ranks.filter(r=>r[3]).length>=8);
});

test('files load only near the camera, close when it leaves, and never at Monas',async()=>{
  const asked=[],update=streamInfra(context,async id=>{asked.push(id);return data[id];});
  const view=(x,z,height)=>[{...camera(x,-z,height),height,eco:false},{x,z}];
  const go=async(x,z,height)=>{const [v,t]=view(x,z,height);v.world=camera(x,-z,height).world;v.tall=v.world;update(v,t,true);await new Promise(r=>setTimeout(r));update(v,t,true);};
  const [x,n]=data.jogjasolo.signals.find(([x,n])=>inCourt(x,n));
  await go(-885,-640,3000);
  assert.deepEqual(asked,[]);
  await go(x,-n,250000);
  assert.deepEqual(asked,[]);
  await go(x,-n,600);
  // The box of Semarang reaches as far as the slopes of Merapi.
  assert(asked.includes('jogjasolo')&&asked.length<=2);
  assert(world.children.length>0);
  await go(-885,-640,600);
  assert.equal(world.children.length,0);
  assert.equal(reach(250000),0);
  assert.equal(restLots.length,infraRegions.reduce((n,r)=>n+r.counts.rest,0));
});
