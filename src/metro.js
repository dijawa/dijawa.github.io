import * as THREE from 'three';
import { Viewport } from './viewport.js';
import { dataUrl } from './data-base.js';

async function unpack(url,signal) {
  const response=await fetch(url,{signal});
  if(!response.ok)throw Error('Gagal memuat '+url);
  const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const length=new DataView(raw).getUint32(0,true);
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,length)));
  return {meta,raw,offset:4+length};
}

export function restoreGrades(tiles){
  for(const [name,rows] of Object.entries(tiles)){
    if(!Array.isArray(rows))continue;
    const profiles=tiles[name]={};
    let index=0;
    for(const [delta,lanes,flags,cm,...other] of rows){
      for(let i=0;i<cm.length;i++)cm[i]/=100;
      profiles[index+=delta]=[lanes,flags,cm,...other];
    }
  }
  return tiles;
}

export async function loadRegion() {
  const [{meta,raw,offset},grades]=await Promise.all([
    unpack(dataUrl('data/metro.bin.gz')),
    fetch(dataUrl('data/grades.bin.gz')).then(response=>{
      if(!response.ok)throw Error('Gagal memuat elevasi jalan regional');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    })
  ]);
  restoreGrades(grades);
  for(const tile of meta.tiles) {
    tile.grades=grades[tile.id];
  }
  const [w,h]=meta.grid;
  if(raw.byteLength!==offset+2*w*h)throw Error('Ukuran indeks Jabodetabek salah');
  meta.mask=new Uint8Array(raw,offset);
  if(meta.planes)meta.mask=pairs(meta.mask);
  return meta;
}

function unpackRing(text){
  const ring=[];
  let value=0,bits=0;
  for(let i=0;i<text.length;i++){
    const code=text.charCodeAt(i);
    if(code>=93){value|=(code-93)<<bits;bits+=5;continue;}
    value|=(code-60)<<bits;
    ring.push((value>>>1)^-(value&1));
    value=bits=0;
  }
  return ring;
}

export function restoreOutlines(meta) {
  for(const part of meta.regions??[])if(part.landPacked||part.landDeltas){
    part.land=part.landPacked?.map(unpackRing)??part.landDeltas;
    for(const ring of part.land)for(let i=2;i<ring.length;i++)ring[i]+=ring[i-2];
    delete part.landDeltas;
    delete part.landPacked;
  }
}

function pairs(planes) {
  const n=planes.length/2,out=new Uint8Array(n*2);
  for(let i=0;i<n;i++){out[i*2]=planes[i];out[i*2+1]=planes[n+i];}
  return out;
}

// An overview with its grid: 'java' for the whole island, 'metro' or
// 'metro-<name>' for a region in detail.
export async function loadOverview(name,signal) {
  const {meta,raw,offset}=await unpack(dataUrl('data/'+name+'.bin.gz'),signal);
  restoreOutlines(meta);
  const [w,h]=meta.grid;
  if(raw.byteLength!==offset+2*w*h)throw Error('Ukuran indeks '+name+' salah');
  meta.mask=new Uint8Array(raw,offset);
  // The island has its two layers one after the other, which packs smaller.
  if(name==='java'||meta.planes)meta.mask=pairs(meta.mask);
  return meta;
}

// How far a region [west, south, east, north] is from a point of view.
const gap=([x0,n0,x1,n1],{x,z})=>Math.hypot(Math.max(x0-x,0,x-x1),Math.max(n0+z,0,-z-n1));

// Fine overviews come when the camera gets near a region and go when it is far
// away. Until then the coarse one of the whole island shows there. `open` puts
// the loaded data to use and returns what undoes it.
export function streamOverviews(regions,load=loadOverview) {
  const slots=regions.map(region=>({...region}));
  // `ahead` is where a flight ends, so its region can come early.
  function update(target,size,ahead,now=performance.now()) {
    // From higher up one pixel is wider than a cell of the coarse grid.
    const near=size>360000 ? 0 : 25000+size*.75;
    for(const slot of slots) {
      const distance=Math.min(gap(slot.bounds,target),ahead?gap(slot.bounds,ahead):Infinity);
      if(distance>near*1.6) {
        slot.request?.abort();
        slot.request=null;
        slot.close?.();
        slot.close=null;
      } else if(distance<near && !slot.close && !slot.request && !(slot.retry>now)) {
        const request=slot.request=new AbortController();
        load(slot.file,request.signal).then(data=>{
          if(!request.signal.aborted)slot.close=slot.open(data);
        }).catch(error=>{
          if(request.signal.aborted)return;
          console.warn('Wilayah belum tersedia',slot.file,error);
          slot.retry=performance.now()+15000;
        }).finally(()=>{if(slot.request===request)slot.request=null;});
      }
    }
  }
  update.busy=()=>slots.some(slot=>slot.request);
  return update;
}

// Tiles of a later region lie in a folder of its own.
export const tileUrl=({id,folder='metro'})=>dataUrl('assets/'+folder+'/metro-'+id+'.bin.gz');

// Regional venue footprints belong to the numbered outer Jakarta tiles.
// Share the request across tiles, independent of any one tile's cancellation.
let venues;
export async function loadVenues(entry) {
  if(!/^\d+-/.test(entry.id))return;
  venues??=fetch(dataUrl('data/venues.bin.gz')).then(response=>{
    if(!response.ok)throw Error('Gagal memuat tapak bangunan');
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }).catch(error=>{
    venues=null;
    console.warn('Menggunakan bangunan dasar untuk lokasi regional',error);
    return {};
  });
  entry.venues=(await venues)[entry.id];
}

export async function loadTile(entry,signal) {
  const {meta,raw,offset}=await unpack(tileUrl(entry),signal);
  if(meta.count!==entry.count || raw.byteLength!==offset+12*meta.count)throw Error('Ukuran petak salah');
  meta.blocks=new Int16Array(raw,offset);
  return meta;
}

// Views of more metres than this show the overview without tiles.
export const TILES=15000;
export function selectTiles(entries,target,view) {
  if(view.height>TILES)return [];
  const candidates=[];
  // The phone's default power profile still needs the local streetscape.
  // Keep full footprints only near the focus, with the same 20-tile cap.
  const local=view.eco ? view.phone && view.height<=3500 : view.height<=4200;
  const range=view.range??1,near=view.eco ? 1350*range : 2000;
  const distant=10000*(.8+.2*range);
  for(const entry of entries) {
    if(!view.tall.intersectsBox(entry.box) && !view.world.intersectsBox(entry.box))continue;
    const distance=entry.box.distanceToPoint(target);
    if(distance>15000)continue;
    const tier=distance>5000*range || view.height>distant ? 3 : local && distance<=near ? 1 : 2;
    candidates.push({entry,distance,tier});
  }
  return candidates.sort((a,b)=>a.distance-b.distance).slice(0,view.eco?20:48);
}

// The manifest stays resident. Geometry, traffic indexes and compressed
// payloads belong to a single tile and are detached together on eviction.
export function streamDistricts(tiles,mount,load=loadTile) {
  const place=entry=>{
    const [x0,n0,x1,n1]=entry.bounds;
    const box=new THREE.Box3(new THREE.Vector3(x0,0,-n1),new THREE.Vector3(x1,420,-n0));
    return {...entry,box:box.expandByScalar(180)};
  };
  const entries=tiles.map(place);
  const active=new Map();
  let pending=0, wanted=[], grown=false;
  async function fetchTile(slot) {
    const request=slot.request=new AbortController();
    pending++;
    try {
      const data=await load(slot.entry,request.signal);
      if(!request.signal.aborted)slot.data=data;
    } catch(error) {
      if(!request.signal.aborted) {
        console.warn('Petak belum tersedia',slot.entry.id,error);
        slot.retry=performance.now()+15000;
      }
    } finally {
      slot.request=null;
      pending--;
    }
  }
  function update(view,target,changed,traveling=false,due=Infinity) {
    let dirty=false;
    if(changed || grown) {
      grown=false;
      wanted=selectTiles(entries,target,view);
      const keep=new Set(wanted.map(w=>w.entry.id));
      for(const [id,slot] of active)if(!keep.has(id)) {
        slot.request?.abort();
        slot.layers?.clear();
        slot.dispose?.();
        active.delete(id);
        dirty=true;
      }
      for(const {entry,tier} of wanted) {
        let slot=active.get(entry.id);
        if(!slot)active.set(entry.id,slot={entry});
        slot.tier=tier;
        if(slot.layers && slot.layers.update(view,due))dirty=true;
      }
    } else for(const {layers} of active.values())
      if(layers?.waiting && layers.update(view,due))dirty=true;
    if(traveling)return dirty;
    let mounted=0;
    const now=performance.now();
    for(const {entry} of wanted) {
      const slot=active.get(entry.id);
      if(slot.layers || slot.request || slot.retry>now)continue;
      if(slot.data) {
        if(mounted>=1 || dirty && now>=due)continue;
        slot.layers=new Viewport();
        slot.dispose=mount(slot.data,slot.layers,slot);
        slot.data=null;
        slot.layers.update(view,due);
        dirty=true;
        mounted++;
      } else if(pending<4)fetchTile(slot);
    }
    return dirty;
  }
  update.add=tiles=>{entries.push(...tiles.map(place));grown=true;};
  update.drop=tiles=>{
    const gone=new Set(tiles.map(t=>t.id));
    entries.splice(0,entries.length,...entries.filter(e=>!gone.has(e.id)));
    grown=true;
  };
  update.busy=()=>wanted.some(({entry})=>{
    const slot=active.get(entry.id);
    return slot&&(slot.layers?slot.layers.waiting:!(slot.retry>performance.now()));
  });
  return update;
}
