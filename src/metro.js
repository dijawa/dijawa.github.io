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

export async function loadRegion() {
  const [{meta,raw,offset},venues,grades]=await Promise.all([
    unpack(dataUrl('data/metro.bin.gz')),
    fetch(dataUrl('data/venues.bin.gz')).then(response=>{
      if(!response.ok)throw Error('Gagal memuat tapak bangunan');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    }).catch(error=>{
      console.warn('Menggunakan bangunan dasar untuk lokasi regional',error);
      return {};
    }),
    fetch(dataUrl('data/grades.bin.gz')).then(response=>{
      if(!response.ok)throw Error('Gagal memuat elevasi jalan regional');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    })
  ]);
  for(const tile of meta.tiles) {
    tile.venues=venues[tile.id];
    tile.grades=grades[tile.id];
  }
  const [w,h]=meta.grid;
  if(raw.byteLength!==offset+2*w*h)throw Error('Ukuran indeks Jabodetabek salah');
  meta.mask=new Uint8Array(raw,offset);
  return meta;
}

// Land beyond the first map: its own outline, tiles and grid. The bridges and
// one-way streets are inside, so nothing of it is needed at the start.
export async function loadExtension(name) {
  const {meta,raw,offset}=await unpack(dataUrl('data/metro-'+name+'.bin.gz'));
  const [w,h]=meta.grid;
  if(raw.byteLength!==offset+2*w*h)throw Error('Ukuran indeks '+name+' salah');
  meta.mask=new Uint8Array(raw,offset);
  return meta;
}

async function loadTile(entry,signal) {
  const {meta,raw,offset}=await unpack(dataUrl('assets/metro/metro-'+entry.id+'.bin.gz'),signal);
  if(meta.count!==entry.count || raw.byteLength!==offset+12*meta.count)throw Error('Ukuran petak salah');
  meta.blocks=new Int16Array(raw,offset);
  return meta;
}

export function selectTiles(entries,target,view) {
  if(view.height>15000)return [];
  const candidates=[];
  // The phone's default power profile still needs the local streetscape.
  // Keep full footprints only near the focus, with the same 20-tile cap.
  const local=view.eco ? view.phone && view.height<=3500 : view.height<=4200;
  const near=view.eco ? 1350 : 2000;
  for(const entry of entries) {
    if(!view.tall.intersectsBox(entry.box) && !view.world.intersectsBox(entry.box))continue;
    const distance=entry.box.distanceToPoint(target);
    if(distance>15000)continue;
    const tier=distance>5000 || view.height>10000 ? 3 : local && distance<=near ? 1 : 2;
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
  update.busy=()=>wanted.some(({entry})=>{
    const slot=active.get(entry.id);
    return slot&&(slot.layers?slot.layers.waiting:!(slot.retry>performance.now()));
  });
  return update;
}
