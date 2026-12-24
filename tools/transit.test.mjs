import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { roundTrack } from '../src/lanes.js';
import { createTransit, prepareNetwork, samplePath, elevation } from '../src/transit.js';
import { busLaneIndex, createTraffic, laneSpeed, trafficLevel } from '../src/traffic.js';
import { restoreOutlines } from '../src/metro.js';
import { Viewport } from '../src/viewport.js';
import { calendarDays, clockText, jakartaDate, serviceName, timetable, todayMode, tripPosition } from '../src/timetable.js';

const network=prepareNetwork(JSON.parse(gunzipSync(readFileSync(new URL('../data/transit.bin.gz',import.meta.url)))));
const {routes,stops}=network;
const get=id=>routes.find(r=>r.id===id);

test('today changes at midnight WIB and only applies CFD during Sunday morning hours',()=>{
  const mode=(utc,minutes=461)=>todayMode(jakartaDate(Date.parse(utc),[]),minutes);
  assert.equal(mode('2026-12-17T16:59Z'),'work');
  assert.equal(mode('2026-12-17T17:00Z'),'friday');
  assert.equal(mode('2026-12-18T17:00Z'),'weekend');
  const sunday='2026-12-19T17:00Z';
  assert.equal(mode(sunday,329),'weekend');
  assert.equal(mode(sunday,330),'cfd');
  assert.equal(mode(sunday,599.99),'cfd');
  assert.equal(mode(sunday,600),'weekend');
});

test('today observes holidays even with a simulated clock and keeps manual workdays selectable',()=>{
  const now=Date.parse('2026-12-24T17:00Z');
  const holidays=['20261225'];
  assert.equal(todayMode(jakartaDate(now,holidays),461),'weekend');
  assert.deepEqual(calendarDays('today',false,holidays,now),['weekend','weekday']);
  assert.deepEqual(calendarDays('work',false,holidays,now),['weekday','weekday']);
});

test('camera tracks the selected train across a station stop and releases on arrival or filter change',()=>{
  const transit=createTransit(new THREE.Group(),{scale:1,batch(){}},network);
  const route=get('krl:cikarang-s');
  const run=route.runs.find(r=>r.id==='krl:5036');
  const stop=run.calls.find(c=>c.name==='Tanah Abang');
  const at=seconds=>transit.setClock(seconds/60,'work',false);
  at(stop.arrive-30);
  transit.track(run);
  const before=transit.locate(run);
  at(stop.arrive+1);
  const station=transit.locate(run);
  assert.notDeepEqual(station,before);
  assert.equal(run.stopped,true);
  at(stop.depart-1);
  assert.deepEqual(transit.locate(run),station);
  at(stop.depart+30);
  assert.equal(transit.state.tracked,run);
  assert.equal(transit.current(route,run.direction),run);
  assert.notDeepEqual(transit.locate(run),station);
  at(run.end+1);
  assert.equal(transit.state.tracked,null);
  at(stop.depart+30);
  transit.track(run);
  transit.filter('mrt');
  assert.equal(transit.state.tracked,null);
});

test('following a TJ bus keeps its departure across a stop even when other buses share the trip ID',()=>{
  const transit=createTransit(new THREE.Group(),{scale:1,batch(){}},network);
  const route=get('tj:1');
  const at=seconds=>transit.setClock(seconds/60,'work',false);
  at(7*3600+41*60);
  const buses=transit.running.filter(r=>r.route===route && r.direction===0);
  const current=transit.current(route,0);
  const bus=buses.find(r=>r!==current && r.end>8*3600);
  assert.ok(bus);
  assert.ok(buses.some(r=>r.id===bus.id && r.shift!==bus.shift));
  transit.track(bus);
  const stop=bus.calls.find(c=>c.arrive>bus.atTime && c.depart>c.arrive);
  at(stop.arrive+bus.shift);
  const position=transit.locate(bus);
  assert.equal(position.bus,true);
  at(stop.depart+bus.shift);
  assert.deepEqual(transit.locate(bus),position);
  at(stop.depart+bus.shift+10);
  assert.equal(transit.current(route,0),bus);
  assert.notDeepEqual(transit.locate(bus),position);
  at(bus.end+1);
  assert.equal(transit.state.tracked,null);
});

test('routes use stable station IDs and ordered calls close to the service path',()=>{
  assert.equal(new Set(routes.map(r=>r.id)).size,routes.length);
  for(const route of routes) for(const path of route.paths) {
    assert(path.length>2000 && path.length<({krl:75000,whoosh:145000,kai:910000}[route.mode]||40000),route.id);
    assert(path.calls.length>=2);
    let prev=-1;
    for(const [key,at] of path.calls) {
      assert(stops[key].routes.includes(route));
      assert(at>prev && at<=path.length+.1);
      const p=samplePath(path,at,{});
      assert(Math.hypot(stops[key].x-p.x,stops[key].n-p.n)<165,key);
      assert(Math.abs(Math.hypot(p.dx,p.dn)-1)<1e-5);
      prev=at;
    }
  }
});

test('GTFS retains both service patterns and individual gates on all 14 corridors',()=>{
  for(let n=1;n<=14;n++) {
    const route=get('tj:'+n);
    assert.equal(route.routeId,String(n));
    assert.equal(route.paths.length,2);
    assert.notEqual(route.paths[0].tripId,route.paths[1].tripId);
    for(const path of route.paths) {
      assert(path.shapeId && path.tripId);
      assert(path.calls.every(([key,,gate])=>key.startsWith('tj:') && gate));
    }
  }
  assert(get('tj:1').paths.every(p=>p.calls.some(([k])=>stops[k].name.includes('Bundaran HI'))));
});

test('rail patterns distinguish commuter stops from passing trains and MRT tunnels',()=>{
  const bogor=get('krl:bogor').paths[0];
  assert(!bogor.calls.some(([k])=>stops[k].code==='GMR'));
  assert.equal(stops[get('kai:gambir').paths[0].calls[0][0]].code,'GMR');
  assert.equal(stops[get('kai:senen').paths[0].calls[0][0]].code,'PSE');
  const mrt=get('mrt:ns');
  const p=mrt.paths[0];
  assert.equal(p.calls.length,13);
  assert(p.length<17000 && p.length>14000);
  assert.equal(p.calls.filter(([k])=>stops[k].anchor.y<0).length,6);
  assert(elevation(get('lrt:jakarta'),0,0)>10);
  assert(bogor.length>53000 && bogor.length<56000);
  assert.equal(stops[bogor.calls.at(-1)[0]].name,'Bogor');
});

test('Gapeka services replace the repeating trains and share existing platforms',()=>{
  const trains=routes.filter(r=>r.mode==='kai').flatMap(r=>r.runs);
  const source=JSON.parse(readFileSync(new URL('./gapeka_2026.json',import.meta.url)));
  assert.equal(trains.length,489);
  assert.deepEqual(trains.map(r=>r.id).sort(),source.map(r=>r[0]).sort());
  assert.ok(routes.every(r=>r.runs.length));
  for(const [id,count,number,from,to,first,last] of [
    ['merak',14,'358','Rangkasbitung','Merak','05:40','07:30'],
    ['pangrango',8,'266','Bogor Paledang','Sukabumi','07:50','09:32'],
    ['parahyangan',10,'132','Gambir','Bandung','06:30','09:38'],
    ['gambir',32,'120','Gambir','Cirebon','22:25','01:38']
  ]){
    const route=get('kai:'+id),run=route.runs.find(r=>r.id===number);
    assert.equal(route.runs.length,count);
    assert.deepEqual([run.from,run.to,clockText(run.start),clockText(run.end)],[from,to,first,last]);
    assert.ok(serviceName(run).endsWith(number));
  }
  assert.ok(stops['krl:RK'].routes.includes(get('kai:merak')));
  assert.ok(stops['bdg:bandung'].routes.includes(get('kai:parahyangan')));
  const express=get('kai:parahyangan').runs.find(r=>r.id==='132');
  const pdl=express.path.calls.find(([key])=>stops[key].name==='Padalarang');
  assert.ok(pdl&&!express.calls.some(c=>c.name==='Padalarang'));
  assert.ok(pdl[1]>express.calls.find(c=>c.name==='Purwakarta').at);
  assert.ok(pdl[1]<express.calls.find(c=>c.name==='Cimahi').at);
});

test('Anggrek crosses the Cirebon seam continuously while KRL and Whoosh remain active',()=>{
  const transit=createTransit(new THREE.Group(),{scale:1,batch(){}},network);
  const run=get('kai:gambir').runs.find(r=>r.id==='2');
  const at=t=>transit.setClock(t/60,'work',false);
  at(34385);
  transit.track(run);
  let before=transit.locate(run);
  // The rail intersects the western edge of metro-cirebon at (116719,-30339).
  assert.ok(before.x<116719);
  for(let t=34386;t<=34389;t++){
    at(t);
    assert.equal(transit.state.tracked,run);
    const p=transit.locate(run);
    assert.ok(Math.hypot(p.x-before.x,p.n-before.n)<30&&p.x>before.x);
    assert.ok(Math.abs(p.n+30339)<15);
    for(const mode of ['krl','whoosh'])assert.ok(transit.running.some(r=>r.route.mode===mode&&r.speed>0));
    before=p;
  }
  assert.ok(before.x>116719);
  at(run.end+1);
  assert.equal(transit.state.tracked,null);
});

test('Garut services share the Cibatu junction, including both short turns',()=>{
  const {runs}=get('kai:garut');
  assert.equal(runs.length,6);
  const byId=id=>runs.find(r=>r.id===id);
  const train=byId('386');
  assert.deepEqual([train.from,train.to,clockText(train.end)],['Purwakarta','Garut','10:08']);
  const junction=train.calls.find(c=>c.name==='Cibatu');
  assert.equal(byId('412').calls.at(-1).at,junction.at);
  assert.equal(byId('423').calls[0].at,junction.at);
  assert.ok(junction.at<train.calls.at(-1).at);
});

test('Argo Wilis runs continuously from Bandung over Cirahong to Banjar',()=>{
  const route=get('kai:banjar'),run=route.runs.find(r=>r.id==='10');
  assert.equal(route.runs.length,16);
  assert.deepEqual(run.calls.slice(0,6).map(c=>c.name),['Bandung','Cipeundeuy','Tasikmalaya','Ciamis','Banjar','Kroya']);
  const banjar=run.calls.find(c=>c.name==='Banjar'),arrival=banjar.arrive;
  assert.equal(clockText(arrival),'11:02');
  let previous=0;
  for(let t=run.start;t<=arrival;t++){
    const {distance}=tripPosition(run,t);
    assert.ok(distance>=previous&&distance-previous<40);
    previous=distance;
  }
  assert.equal(previous,banjar.at);
  for(const [time,east,north,y] of [[31232,117480,-96510,1.53],[38057,164030.84,-128085.49,null]]){
    const {x,n}=samplePath(run.path,tripPosition(run,time).distance,{});
    assert.ok(Math.hypot(x-east,n-north)<12);
    // The bridge keeps the rails level, 36 m above the river.
    if(y===null)assert.ok(Math.abs(elevation(route,x,n)-37.5)<1.5);
    else assert.equal(elevation(route,x,n),y);
  }
});

test('trains through Surabaya carry on under their next number',()=>{
  const runs=routes.filter(r=>r.mode==='kai').flatMap(r=>r.runs),linked=runs.filter(r=>r.next);
  assert.deepEqual(linked.map(r=>r.id+'-'+r.next.id).sort(),['146-147','148-145','168-169','170-167','172-173','174-171',
    '292-293','294-291','312-313','314-311','42-43','44-41','46-47','48-45','82-83','84-81'].sort());
  for(const {end,to,next} of linked){
    const wait=((next.start-end)%86400+86400)%86400;
    assert.equal(wait,0);
    assert.equal(next.from,to);
    // The departure of the timetable stays, the train only stands longer.
    const {depart}=next.calls[0];
    assert.ok(depart+next.shift-next.start<3600);
    assert.ok(tripPosition(next,depart+next.shift).stopped);
    assert.equal(tripPosition(next,next.start).distance,tripPosition(next,depart+next.shift).distance);
  }
});

test('one train goes from Jakarta to Ketapang and stays in view through Surabaya',()=>{
  const transit=createTransit(new THREE.Group(),{scale:1,batch(){}},network);
  const runs=routes.flatMap(r=>r.runs),first=runs.find(r=>r.id==='146'),last=runs.find(r=>r.id==='147');
  assert.deepEqual([first.from,first.to,last.to],['Pasar Senen','Surabaya Pasarturi','Ketapang']);
  assert.deepEqual([clockText(first.start),clockText(first.end),clockText(last.end)],['12:10','22:23','04:44']);
  const at=t=>transit.setClock(t/60%1440,'work',false);
  at(first.start+60);
  transit.track(first);
  let before=transit.locate(first),far=0;
  const from=before,end=first.end+(last.end-last.start);
  for(let t=first.start+70;t<end;t+=10){
    at(t);
    const run=transit.state.tracked;
    assert.ok(run===first||run===last,clockText(t));
    const p=transit.locate(run),step=Math.hypot(p.x-before.x,p.n-before.n);
    // 140 km/h at most, and no jump where the number changes.
    assert.ok(step<420,`${clockText(t)} ${step}`);
    far+=step;
    before=p;
  }
  assert.equal(transit.state.tracked,last);
  assert.ok(from.x<4000&&before.x>836000);
  assert.ok(Math.hypot(before.x-836906,before.n+216657)<200);
  assert.ok(far>990000&&far<1080000,String(far));
});

test('all timetabled services stop precisely, with speed matching along-track motion in both directions',()=>{
  for(const route of routes.filter(r=>r.runs.length)) {
    assert(route.runs.some(r=>r.direction===0) && route.runs.some(r=>r.direction===1),route.id);
    for(const run of route.runs) {
      let prev;
      for(const call of run.calls) {
        const t=call.depart+run.shift;
        assert(call.depart>=call.arrive);
        assert.equal(tripPosition(run,t).distance,call.at);
        assert.equal(tripPosition(run,t).speed,0);
        if(prev) {
          assert(call.arrive>prev.depart && (call.at-prev.at)*run.dir>0,run.id);
          const mid=(prev.depart+call.arrive)/2+run.shift;
          const pos=tripPosition(run,mid);
          assert(Math.abs(pos.distance-(prev.at+call.at)/2)<.01,run.id);
          const measured=Math.abs(tripPosition(run,mid+.05).distance-tripPosition(run,mid-.05).distance)*36;
          assert(pos.speed>0 && Math.abs(pos.speed-measured)<.01,run.id);
        }
        prev=call;
      }
    }
  }
});

test('Green Line 1608 crosses Kebayoran at 05:00 and reaches Rangkasbitung at 06:32',()=>{
  const route=get('krl:rangkas'),run=route.runs.find(r=>r.id==='krl:1608');
  assert.equal(run.calls.length,20);
  assert.equal(run.to,'Rangkasbitung');
  assert.equal(clockText(run.start),'04:48');
  assert.equal(clockText(run.end),'06:32');
  assert.equal(tripPosition(run,5*3600).call.name,'Kebayoran');
  assert.equal(tripPosition(run,5*3600+120).call.name,'Pondok Ranji');
  assert(route.runs.some(r=>r.to==='Serpong'));
  assert(route.runs.some(r=>r.to==='Parung Panjang'));
});

test('schedule index honors service days, late trips, inactive hours and GTFS intervals',()=>{
  const visit=timetable(routes);
  const at=(time,days=['weekday','weekday'])=>{
    const rows=[];
    visit(time,days,(run,t)=>rows.push({run,t}));
    return rows;
  };
  assert(at(2*3600).every(({run})=>['tj','kai'].includes(run.route.mode)));
  assert(at(2*3600).some(({run})=>run.service==='Anggrek'&&run.id==='3'));
  const late=at(600).find(({run})=>run.route.mode==='krl');
  assert.equal(late.t,87000);
  assert.equal(clockText(late.t),'00:10');
  const wk=get('krl:rangkas').runs.find(r=>r.day==='weekday');
  assert(at(wk.start).some(({run})=>run===wk));
  assert(!at(wk.start,['weekend','weekday']).some(({run})=>run===wk));
  assert.deepEqual(calendarDays('work',true,network.holidays,Date.parse('2026-12-24T17:01Z')),['weekend','weekday']);
  assert.deepEqual(calendarDays('cfd',false,[]),['weekend','weekend']);
  const buses=get('tj:1').runs.filter(r=>r.direction===0);
  assert.equal(buses[1].start-buses[0].start,360);
  assert.equal(tripPosition(buses[1],360).speed,0);
  const lj=get('lrt:jakarta').runs[0];
  assert.equal(clockText(lj.start),'05:30');
  assert.equal(clockText(lj.end),'05:57');
  assert.equal(tripPosition(lj,5*3600+34*60+30).speed,0);
});

test('congestion stops and releases traffic, preserving crossing traffic at bus lanes',()=>{
  assert.equal(trafficLevel(0,8,'work'),0);
  assert.equal(trafficLevel(1,8,'work'),1);
  assert(trafficLevel(.6,8,'work')>trafficLevel(.6,1,'work'));
  assert.equal(laneSpeed(1,0,-Math.PI/2),0);
  assert(laneSpeed(1,0,Math.PI/2)>0);
  assert(laneSpeed(.2,0,0)>laneSpeed(1,0,0));
  const reserved=busLaneIndex([{mode:'tj',id:'tj:2',paths:[{points:[-300,12,300,12]}]}]);
  assert(reserved(-33,13,1,0));
  assert(!reserved(-33,13,0,1));
  assert(!reserved(-33,20,1,0));
});

test('local traffic streams react to density and leave the frame when the camera moves',()=>{
  const view=new Viewport(), world=new THREE.Group(), target=new THREE.Vector3();
  const camera=new THREE.OrthographicCamera(-180,180,100,-100,1,2000);
  camera.position.set(0,400,0);camera.lookAt(target);
  const traffic=createTraffic(world,[{cls:2,pts:[-450,0,-110,0,190,0,450,0]}],null,[]);
  const sound={};
  const frame=d=>traffic.update(view,view.sync(camera,1,200,false,false),target,.1,d,8,'work',1,{update(){}},sound);
  const light=frame(.2), heavy=frame(1);
  assert(heavy>light*3 && light>0);
  assert(sound.car>0 && sound.moto>0 && Number.isFinite(sound.pan));
  assert.equal(frame(0),0);
  assert.equal(sound.car+sound.moto,0);
  camera.position.x+=3000;
  assert.equal(frame(1),0);
  assert.equal(sound.car+sound.moto,0);
});

test('KRL lines use the colors of the official map',()=>{
  // Red, blue, brown, green and pink, by the hue that people know them by.
  const hue=id=>{const c=new THREE.Color(get(id).color).getHSL({});return Math.round(c.h*360);};
  const near=(id,h)=>assert.ok(Math.abs((hue(id)-h+540)%360-180)<22,id+' '+hue(id));
  near('krl:tangerang',28);
  near('krl:cikarang-n',212);
  near('krl:rangkas',145);
  near('krl:priok',345);
  assert.ok(new THREE.Color(get('krl:tangerang').color).getHSL({},THREE.SRGBColorSpace).l<.45);
});

test('trains turn and move without a jerk along every line',()=>{
  for(const route of routes)if(route.mode!=='tj')for(const path of route.paths){
    const d=path.dist;
    for(let i=1;i<d.length;i++)assert(d[i]>d[i-1],route.id);
    let before;
    // The first metres of a terminus are shorter than a carriage.
    for(let s=40;s<path.length-40;s+=.5){
      const p={...samplePath(path,s,{})};
      if(before){
        assert(before.dx*p.dx+before.dn*p.dn>Math.cos(.025),route.id+' '+s);
        assert(Math.abs(Math.hypot(p.x-before.x,p.n-before.n)-.5)<.03,route.id+' '+s);
      }
      before=p;
    }
  }
});

test('rounded tracks stay on the map and keep the order of distances',()=>{
  const points=[0,0,200,0,400,60,600,60,600,63.4,900,63.4],{points:smooth,move}=roundTrack(points);
  const far=(x,n)=>{
    let best=Infinity;
    for(let i=2;i<points.length;i+=2){
      const ax=points[i-2],an=points[i-1],dx=points[i]-ax,dn=points[i+1]-an;
      const t=Math.max(0,Math.min(1,((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn)));
      best=Math.min(best,Math.hypot(x-ax-dx*t,n-an-dn*t));
    }
    return best;
  };
  for(let i=0;i<smooth.length;i+=2)assert(far(smooth[i],smooth[i+1])<2.6);
  let last=-1;
  for(let at=0;at<=900;at+=5){const now=move(at);assert(now>last);last=now;}
  assert.deepEqual(smooth.slice(0,2),[0,0]);
  assert.deepEqual(smooth.slice(-2),[900,63.4]);
});

test('the land is unbroken along the railway from Merak to Ketapang',()=>{
  const read=path=>{
    const raw=gunzipSync(readFileSync(new URL('../data/'+path+'.bin.gz',import.meta.url)));
    return JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
  };
  const java=read('java');
  restoreOutlines(java);
  const rings=[...read('metro').land,...java.regions.flatMap(r=>r.land)].map(r=>{
    let x0=Infinity,x1=-Infinity;
    for(let i=0;i<r.length;i+=2){x0=Math.min(x0,r[i]);x1=Math.max(x1,r[i]);}
    return {r,x0,x1};
  });
  const ashore=(x,n)=>rings.some(({r,x0,x1})=>{
    if(x<x0||x>x1)return false;
    let odd=false;
    for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
      if((r[i+1]>n)!==(r[j+1]>n)&&x<r[i]+(n-r[i+1])*(r[j]-r[i])/(r[j+1]-r[i+1]))odd=!odd;
    return odd;
  });
  const runs=routes.flatMap(r=>r.runs);
  let west=Infinity,east=-Infinity;
  for(const id of ['358','146','147']){
    const {path}=runs.find(r=>r.id===id);
    for(let at=0;at<=path.length;at+=250){
      const {x,n}=samplePath(path,at,{});
      // The outline is drawn a little coarser than the track at the coast.
      assert.ok(ashore(x,n)||[[30,0],[-30,0],[0,30],[0,-30]].some(([u,v])=>ashore(x+u,n+v)),`${id} ${x} ${n}`);
      west=Math.min(west,x);east=Math.max(east,x);
    }
  }
  assert.ok(west<-88000&&east>836800,west+' '+east);
});
