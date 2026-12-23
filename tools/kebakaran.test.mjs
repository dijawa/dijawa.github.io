import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {eventSites} from '../src/events.js';
import {eventScene} from '../src/models/event-scenes.js';
import {LAP,LEAD,clock,fires,flame,blaze,houses,shacks,vehicles,drive,jets,ground,sounds} from '../src/models/kebakaran.js';

const config=eventSites.find(s=>s.id==='kebakaran');
const scene=()=>{const site={...config,elapsed:0};return {site,...eventScene(site)};};

test('the roofs that burn are houses of the map',()=>{
  const raw=gunzipSync(readFileSync(new URL('../assets/metro/metro-jk127.bin.gz',import.meta.url)));
  const length=raw.readUInt32LE(0),meta=JSON.parse(raw.subarray(4,4+length).toString()),mapped=[];
  const c=Math.cos(config.angle),s=Math.sin(config.angle);
  for(let i=0;i<meta.count;i++){
    const v=j=>raw.readInt16LE(4+length+(i*6+j)*2),dx=meta.x+v(0)/2-config.x,dz=-(meta.y+v(1)/2)-config.z;
    mapped.push([dx*c-dz*s,dx*s+dz*c,...[v(2)/4,v(3)/4].sort((a,b)=>b-a),v(5)/10]);
  }
  for(const h of houses)assert.ok(mapped.some(([x,z,w,d,y])=>Math.hypot(x-h.x,z-h.z)<.02&&w===h.w&&d===h.d&&y===h.h),JSON.stringify(h));
  for(const b of shacks)assert.ok(mapped.every(([x,z])=>Math.hypot(x-b.x,z-b.z)>4));
});

test('the fire starts small, spreads from roof to roof, dies under the water and starts again',()=>{
  assert.equal(clock(0),LEAD);
  assert.equal(clock(LAP+3),clock(3));
  const lit=c=>fires.filter(f=>flame(f,c)>.05).length;
  assert.equal(lit(0),0);assert.equal(lit(12),1);
  let most=0;
  for(let c=0;c<66;c++){assert.ok(lit(c+1)>=lit(c));most=Math.max(most,lit(c+1));}
  assert.ok(most>=8);
  // The jets run while there is something to put out, and a while longer.
  assert.ok(Math.min(...jets.slice(0,5).map(j=>j[10]))>vehicles[0].keys[1][0]);
  assert.ok(blaze(62)>.8&&blaze(100)<blaze(80)&&blaze(127)===0&&blaze(LAP)===0);
  assert.ok(Math.max(...jets.map(j=>j[11]))>127);
  // The front row is saved.
  assert.ok(fires[5].most<.5);
});

test('engines stop before the lane, keep apart and leave',()=>{
  const at=(v,c)=>({...drive(v,c,{x:0,z:0})});
  for(const v of vehicles)for(let c=0,last=at(v,0);c<=LAP;c+=.1){
    const p=at(v,c);
    assert.ok(Math.hypot(p.x-last.x,p.z-last.z)<1.7,v.type+' '+c);
    assert.ok(Math.abs(p.x)<=config.w&&Math.abs(p.z)<=config.d);
    last=p;
  }
  assert.ok(vehicles.every(v=>at(v,0).size<.01&&at(v,LAP).size<.01));
  const parked=vehicles.map(v=>at(v,90));
  assert.ok(parked[0].x+4<11.4&&parked[0].x-parked[1].x>8.2);
  for(let c=0;c<LAP;c+=.25){
    const all=vehicles.map(v=>[v,at(v,c)]).filter(([,p])=>p.size>.3);
    // Three circles stand for the length of a vehicle.
    const parts=([v,p])=>{const l=v.type==='fire'?2.6:v.type==='medic'?1.6:1.3;return [-l,0,l].map(u=>[p.x+u*Math.cos(p.angle),p.z-u*Math.sin(p.angle)]);};
    for(let i=0;i<all.length;i++)for(let j=0;j<i;j++)
      for(const [x,z] of parts(all[i]))for(const [u,v] of parts(all[j]))assert.ok(Math.hypot(x-u,z-v)>1.9,all[i][0].type+' '+all[j][0].type+' '+c);
  }
});

test('people move without jumps, on the ground and clear of the houses, over a whole round',()=>{
  const {site,group,update}=scene(),mesh=group.getObjectByName('Pejalan kaki'),n=mesh.count,m=mesh.instanceMatrix.array;
  assert.ok(n>150&&n<=250);
  const last=new Float32Array(n*3),moved=new Set(),inside=(h,x,z)=>{
    const dx=x-h.x,dz=z-h.z;return Math.abs(dx*Math.cos(h.a)-dz*Math.sin(h.a))<h.w/2&&Math.abs(dx*Math.sin(h.a)+dz*Math.cos(h.a))<h.d/2;
  };
  for(let t=0;t<=LAP+1;t+=.1){
    site.elapsed=t;update(t);
    for(let i=0;i<n;i++){
      const [x,y,z]=[m[i*16+12],m[i*16+13],m[i*16+14]],size=m[i*16+5];
      assert.ok(Number.isFinite(x+y+z)&&Math.abs(x)<=site.w&&Math.abs(z)<=site.d&&y>=0,i+' '+t);
      assert.ok(Math.abs(y-ground(x,z))<.01);
      if(t&&size>.05)assert.ok(Math.hypot(x-last[i*3],z-last[i*3+2])<.55,`${i} at ${t.toFixed(1)}: ${Math.hypot(x-last[i*3],z-last[i*3+2])}`);
      if(size>.3){const h=[...houses,...shacks].findIndex(h=>inside(h,x,z));assert.ok(h<0,`${i} at ${t.toFixed(1)} in house ${h} ${x.toFixed(1)} ${z.toFixed(1)}`);}
      if(t&&Math.hypot(x-last[i*3],z-last[i*3+2])>.02)moved.add(i);
      last.set([x,y,z],i*3);
    }
  }
  assert.ok(moved.size>100);
});

test('sirens, the fire, the water and the cheers are heard in turn',()=>{
  const {site,cue}=scene(),heard={};
  for(let t=0;t<LAP;t+=1/30){site.elapsed=t;const name=cue();if(name){assert.ok(sounds[name],name);(heard[name]??=[]).push(clock(t));}}
  for(const name of ['siren','horn','crackle','hiss','spray','shout','cheer'])assert.ok(heard[name]?.length,name);
  assert.equal(heard.cheer.length,1);
  assert.ok(Math.min(...heard.spray)>56&&heard.siren.every(c=>c<57)&&heard.crackle.length>100);
  // A jump of the clock stays silent.
  site.elapsed+=60;assert.equal(cue(),undefined);
});

test('the scene stays light',()=>{
  const {site,group,update,stage}=scene();
  let extra=0,triangles=0;
  group.getObjectByName('Api kampung').traverse(o=>{if(o.isMesh){extra++;const g=o.geometry;triangles+=(g.index?.count??g.attributes.position.count)/3*(o.isInstancedMesh?o.count:g.instanceCount??1);}});
  assert.ok(extra<=15,String(extra));
  assert.ok(triangles<60000,String(triangles));
  site.elapsed=70;
  stage(.016,{minutes:1100,night:1,height:120,scale:1.2,eco:false});update(70);
  assert.equal(group.getObjectByName('Pejalan kaki').visible,true);
  stage(.016,{minutes:1100,night:1,height:1500,scale:1.2,eco:false});
  assert.equal(group.getObjectByName('Pejalan kaki').visible,false);
  assert.ok(group.getObjectByName('Asap').visible);
});
