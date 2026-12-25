import { dataUrl } from './data-base.js';
import { regions } from './regions.js';
import { diningLots, diningPlaces, fuelPlaces, lively, lotIndex } from './infrastructure.js';
import { mapBounds } from './viewport.js';
import { drapeObject } from './relief.js';
import { builder } from './models/venues.js';
import { diningCell, plots, signAtlas } from './models/dining.js';
import { forecourts, fuelCell, fuelLots } from './models/fuel.js';
import { shop } from './models/shops.js';
import { lifeModel } from './models/street-life.js';
import { destination } from './models/destinations.js';

// Petrol stations, minimarkets, markets and restaurants outside greater Jakarta,
// from tools/build_kota.py. One file per region comes with the first map tile
// of that region, and every tile then draws and drops its own share.
const SHOP=[7,6],MARKET=[21,15],kinds=['fuel','shops','markets','dining'],width=[7,4,3,6];
const old=[-50000,-63000,51000,12000];

export function kotaRegion({id,bounds:[x0,n0,x1,n1]}){
  const name=/^[a-z]*/.exec(id)[0],region={bd:'bandung',cb:'cirebon'}[name]??name;
  // Greater Jakarta itself has all of this in the data of the first map.
  if(!name)return x0>=old[0]&&n0>=old[1]&&x1<=old[2]&&n1<=old[3]?null:'jabodetabek';
  return regions.some(r=>r.id===region)?region:null;
}

// Rows in scene metres, as fuel.js, dining.js and shops.js read them.
export function kotaRows({keys},[ox,on,...lists]){
  const out={ox,on};
  kinds.forEach((kind,k)=>{
    const list=lists[k],rows=out[kind]=[];
    for(let i=0;i<list.length;i+=width[k]){
      const row=[ox+list[i]/10,on+list[i+1]/10,list[i+2]/1000,...list.slice(i+3,i+width[k])];
      if(row.length>3)row[3]=keys[row[3]];
      rows.push(row);
    }
  });
  return out;
}

const loads=new Map();
export function kotaOf(entry){
  const region=kotaRegion(entry);
  if(!region)return Promise.resolve(null);
  let load=loads.get(region);
  if(!load)load=fetch(dataUrl('data/kota-'+region+'.bin.gz')).then(async r=>{
    if(!r.ok)throw Error('Data kota belum tersedia: '+region);
    return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }).catch(error=>{console.warn(error);loads.delete(region);return null;});
  // The regions visited last stay.
  loads.delete(region);loads.set(region,load);
  if(loads.size>3)loads.delete(loads.keys().next().value);
  return load;
}

const sizeOf=(kind,row)=>kind==='fuel'?forecourts[row[4]]:kind==='dining'?plots[row[4]]:kind==='markets'?MARKET:SHOP;
// Landmarks come from another file, which can be newer than this one.
export function covered([x,n,a],[w,d],sites){
  const c=Math.cos(a),s=Math.sin(a),steps=[-1,-.5,0,.5,1];
  return sites.some(site=>steps.some(i=>steps.some(j=>{
    const u=i*w,v=j*d;
    return site.contains(x+u*c-v*s,-n-u*s-v*c);
  })));
}

// What stands on this tile, and the plots of the neighbours that reach into it.
export function kotaTile(data,tile,sites){
  if(!data)return null;
  const [x0,n0,x1,n1]=tile.bounds,near=sites.filter(({area,bounds:b})=>area&&b.max.x>x0-90&&b.min.x<x1+90&&b.max.z>-n1-90&&b.min.z<-n0+90);
  const lots=[],own={fuel:[],shops:[],markets:[],dining:[]};
  let origin=null;
  for(const [id,packed] of Object.entries(data.tiles)){
    if(Math.abs(packed[0]-(x0+x1)/2)>3200||Math.abs(packed[1]-(n0+n1)/2)>3200)continue;
    const rows=kotaRows(data,packed),mine=id===tile.id;
    if(mine)origin=[rows.ox,rows.on];
    for(const kind of kinds)for(const row of rows[kind]){
      const label=kind==='dining'&&row[4]===3;
      if(!mine&&(label||row[0]<x0-60||row[0]>x1+60||row[1]<n0-60||row[1]>n1+60))continue;
      if(!label&&covered(row,sizeOf(kind,row),near)){
        if(kind!=='dining')continue;
        // The name stays, as inside the malls of Jakarta.
        row[4]=3;
      }
      if(mine)own[kind].push(row);
      if(kind==='fuel')lots.push(...fuelLots([row]));
      else if(kind==='dining')lots.push(...diningLots([row]));
      else lots.push([...row.slice(0,3),kind,...sizeOf(kind,row)]);
    }
  }
  return {...own,origin,lots:lotIndex(lots)};
}

// One canvas for the signs of all the shops in a cell.
export function shopCell(rows,detail){
  const m=builder(0,0),signs=signAtlas();
  for(const [x,n,a,key] of rows)shop({box:m.frame(x,-n,a),light:m.frame(x,-n,a,true),detail,text:(label,bg,u,y,v,w,h)=>
    signs.add(label,bg,'#fff',x+Math.cos(a)*u+Math.sin(a)*v,y,-n-Math.sin(a)*u+Math.cos(a)*v,w,h,a)},key);
  const group=m.finish();
  signs.finish(group);
  return group;
}

export function mountKota(city,view,world,addPlaces){
  if(!city?.origin)return ()=>{};
  const [ox,on]=city.origin;
  // Drawn around the tile, since a position far from Monas is not exact.
  const cell=draw=>(items,mode)=>{
    const group=draw(items.map(([x,n,...more])=>[x-ox,n-on,...more]),mode===2);
    group.position.set(ox,0,-on);
    return drapeObject(group);
  };
  const level=(far,near)=>v=>v.height>far[+v.eco]?0:v.height<near[+v.eco]?2:1;
  view.batch(world,city.dining.filter(r=>r[4]<3),([x,n])=>mapBounds([x,n],14,11),cell(diningCell),{level:level([2100,900],[520,270])},260);
  view.batch(world,city.fuel,([x,n])=>mapBounds([x,n],15,26),cell(fuelCell),{level:level([3000,1150],[640,330])},260);
  view.batch(world,city.shops,([x,n])=>mapBounds([x,n],15,11),cell(shopCell),{level:level([2600,920],[620,330])},260);
  for(const [x,n,a] of city.markets){
    const site={x,z:-n,angle:a,id:'market',name:'market',draw:k=>lifeModel(k,'market',...MARKET)};
    view.add(world,mapBounds([x,n],26,36),mode=>{
      const model=destination(site,mode===2);
      if(model.userData.ticks){
        lively.add(model);
        model.addEventListener('removed',()=>lively.delete(model));
      }
      return model;
    },{level:level([2450,1150],[670,310])});
  }
  return addPlaces([...diningPlaces(city.dining),...fuelPlaces(city.fuel)]);
}
