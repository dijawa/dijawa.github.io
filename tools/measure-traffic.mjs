// Counts vehicles that appear or vanish in the middle of the picture, in the
// real network with its signals, bus lanes and running clock. Prints one line
// per place: node tools/measure-traffic.mjs [place...]
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { decodeJakpus } from '../src/jakpus.js';
import { decodeFlyovers, deckIndex } from '../src/flyovers.js';
import { createTraffic } from '../src/traffic.js';
import { TrafficSpace } from '../src/traffic-space.js';
import { infrastructure } from '../src/infrastructure.js';
import { prepareNetwork } from '../src/transit.js';
import { Viewport } from '../src/viewport.js';

const read=name=>gunzipSync(readFileSync(new URL('../data/'+name+'.bin.gz',import.meta.url)));
const json=name=>JSON.parse(read(name));
export const spots={
  dpr:[-3100,3440,290],thamrin:[-1340,1950,290],pancoran:[980,6860,290],menteng:[-200,1800,290],monas:[-600,-300,290],
  senen:[1100,1500,200],kota:[-2400,-5600,220]
};
let shared;
function city(){
  if(shared)return shared;
  const {roads}=decodeJakpus(read('jakpus')),flow=json('traffic');
  roads.forEach((r,i)=>r.flow=flow.core[i]);
  const decks=decodeFlyovers(json('flyovers')),data=json('infrastructure');
  for(const [i,codes] of Object.entries(flow.signals))data.signals[i][2].forEach((arm,j)=>arm[4]=codes[j]);
  const network=prepareNetwork(json('transit'),decks);
  data.dining=json('dining');data.fuel=json('fuel');
  return shared={roads,decks,data,network};
}
export function scene(x,z,height){
  const {roads,decks,data,network}=city(),world=new THREE.Group(),view=new Viewport(),space=new TrafficSpace();
  const target=new THREE.Vector3(x,0,z),camera=new THREE.OrthographicCamera(-height*.75,height*.75,height*.5,-height*.5,1,2000);
  const aim=()=>{camera.position.copy(target).setY(600);camera.up.set(0,0,-1);camera.lookAt(target);const c=view.sync(camera,1,height,false,false);if(c)view.update(view);return c;};
  aim();
  const controls=infrastructure(structuredClone(data),world,view,network,new Map());aim();view.update(view);
  const traffic=createTraffic(new THREE.Group(),roads,null,network.routes,decks,deckIndex(decks),controls,space);
  let time=0,first=true;
  const tick=(dt,{density=.3,hour=8,sound}={})=>{
    const changed=aim()||first;first=false;time+=dt;
    controls.begin(hour*3600+time,[]);
    traffic.update(view,changed,target,dt,density,hour+time/3600,'work',1,{update(){}},sound,null,0);
    controls.end(dt,hour);
  };
  const inside=v=>view.visible(v.x,v.y+.8,-v.n,-7,false);
  return {traffic,space,view,target,tick,inside,camera};
}
export function count(name,{seconds=40,fps=30,...options}={}){
  const s=scene(...spots[name]),{space,tick,inside,target}=s,out={gone:0,born:0,ms:0,mean:0},where={};
  const still=new Map();
  let prior=new Set(),n=0;
  for(let i=0;i<=seconds*fps;i++){
    const t=performance.now();tick(i?1/fps:0,options);out.ms+=performance.now()-t;n++;
    const now=new Set(space.previous);
    if(i>1){
      for(const v of prior)if(!now.has(v)&&inside(v)){out.gone++;const k=[v.owner?.heights?'layang':'darat',v.owner?.cls,v.done?'habis':'sembunyi',Math.round(v.x/20)*20,Math.round(v.n/20)*20].join(' ');where[k]=(where[k]||0)+1;}
      for(const v of now)if(!prior.has(v)&&inside(v)){out.born++;const k=['lahir',v.owner?.heights?'layang':'darat',v.owner?.cls,Math.round(v.x/20)*20,Math.round(v.n/20)*20].join(' ');where[k]=(where[k]||0)+1;}
    }
    for(const v of now)still.set(v,v.speed<.2&&!v.stop?(still.get(v)??0)+1/fps:0);
    out.mean+=now.size;prior=now;
  }
  out.last=prior.size;
  out.stuck=[...prior].filter(v=>still.get(v)>62).length;
  const before=[...prior].filter(inside),x=target.x;
  target.x+=900;for(let i=0;i<5*fps;i++)tick(1/fps,options);
  target.x=x;tick(1/fps,options);
  const after=new Set(space.previous);
  out.kept=before.length?before.filter(v=>after.has(v)).length/before.length:1;
  out.ms/=n;out.mean/=n;out.where=where;
  return out;
}
if(import.meta.url==='file://'+process.argv[1]){
  for(const name of process.argv.slice(2).length?process.argv.slice(2):Object.keys(spots)){
    const {where,...r}=count(name);
    for(const k of ['ms','mean','kept'])r[k]=+r[k].toFixed(2);
    console.log(name.padEnd(9),JSON.stringify(r),Object.entries(where).sort((a,b)=>b[1]-a[1]).slice(0,process.env.WHERE||3).map(e=>e.join(' ×')).join(' | '));
  }
}
