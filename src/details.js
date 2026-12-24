import * as THREE from 'three';
import { onGrid } from './outage.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { landmarkMaterial, parcelMaterial } from './shaders.js';
import { nearLandmark, frameQueue, frameShare, ridingShare } from './performance.js';
import { clearGrounds } from './models/pertamina.js';
import { replaced } from './models/bumn/index.js';
import { dataUrl } from './data-base.js';

const BASE = dataUrl('assets/landmarks/');
const SIZE = 768;
const resident = new THREE.DataTexture(new Uint8Array(32*32),32,32,THREE.RedFormat);
const occupancy = new THREE.DataTexture(null,512,4096,THREE.RedFormat);
const origin = new THREE.Vector2();

// Forecourts [x, north, angle, type, half width, half depth] that replace
// what a detailed tile draws there. Filled before the first tile loads.
// The old rows, from tools/clear_fuel.mjs, cover the stations and buildings
// that go, so that nothing on their roofs stays behind.
export const clearings={lots:[],old:[]};
const local=([x,n,a,type,w,d])=>{
  const c=Math.cos(a),s=Math.sin(a);
  return {x,z:-n,w,d,low:type==='station',at:(u,v)=>[(u-x)*c-(v+n)*s,(u-x)*s+(v+n)*c]};
};
const within=(p,x,z,spare=0)=>{const [u,v]=p.at(x,z);return Math.abs(u)<p.w-spare&&Math.abs(v)<p.d-spare;};

// Whole pieces of a tile, walls with their roof, that are close to a plot.
// `wanted` can turn a piece down by its size and place before its points exist,
// `bare` leaves the points out.
export function pieces(geometry,center,scale,plots,reach=90,wanted,bare=false){
  const index=geometry.index.array,pos=geometry.attributes.position.array,near=[];
  for(let i=0;i<index.length;i+=3){
    const x=center.x+pos[index[i]*3]*scale.x,z=center.z+pos[index[i]*3+2]*scale.z;
    for(const p of plots)if(Math.abs(x-p.x)<reach&&Math.abs(z-p.z)<reach){near.push(i);break;}
  }
  if(!near.length)return [];
  // Corners at the same spot join their triangles into one piece.
  let size=16;
  while(size<near.length*4)size*=2;
  const slots=new Int32Array(size).fill(-1),spot=new Int32Array(near.length*3),parent=[];
  const corner=k=>{
    const x=pos[k*3],y=pos[k*3+1],z=pos[k*3+2];
    let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791);
    for(h=(h^h>>>15)&size-1;slots[h]>=0;h=h+1&size-1){
      const o=slots[h];
      if(at[o*3]===x&&at[o*3+1]===y&&at[o*3+2]===z)return o;
    }
    const id=slots[h]=parent.length;
    at[id*3]=x;at[id*3+1]=y;at[id*3+2]=z;parent.push(id);
    return id;
  },at=new Int16Array(near.length*9);
  const root=k=>{while(parent[k]!==k)k=parent[k]=parent[parent[k]];return k;};
  for(let i=0;i<near.length;i++){
    const f=near[i],a=spot[i*3]=corner(index[f]),b=spot[i*3+1]=corner(index[f+1]),c=spot[i*3+2]=corner(index[f+2]);
    parent[root(b)]=root(a);
    parent[root(c)]=root(a);
  }
  const found=new Map();
  for(let i=0;i<near.length;i++){
    const id=root(spot[i*3]);
    let p=found.get(id);
    if(!p)found.set(id,p={faces:[],points:[],x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity,top:0,foot:Infinity});
    p.faces.push(near[i]);
    for(let j=0;j<3;j++){
      const k=index[near[i]+j]*3,x=center.x+pos[k]*scale.x,y=pos[k+1]*scale.y,z=center.z+pos[k+2]*scale.z;
      if(x<p.x0)p.x0=x;if(x>p.x1)p.x1=x;
      if(z<p.z0)p.z0=z;if(z>p.z1)p.z1=z;
      if(y>p.top)p.top=y;if(y<p.foot)p.foot=y;
    }
  }
  const list=[];
  for(const p of found.values()){
    if(wanted&&!wanted(p))continue;
    if(!bare)for(const f of p.faces){
      const t=[0,1,2].map(j=>[center.x+pos[index[f+j]*3]*scale.x,center.z+pos[index[f+j]*3+2]*scale.z]);
      for(let j=0;j<3;j++){
        const [x,z]=t[j],[u,v]=t[(j+1)%3];
        p.points.push([x,z],[(x+u)/2,(z+v)/2]);
      }
      p.points.push([(t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3]);
    }
    list.push(p);
  }
  return list;
}
// Could any part of the piece stand on this round area?
const touches=(p,x,z,r)=>p.x0<=x+r&&p.x1>=x-r&&p.z0<=z+r&&p.z1>=z-r;
// A mapped building goes as a whole once a forecourt cuts into it.
export const cut=(piece,plot)=>Math.max(piece.x1-piece.x0,piece.z1-piece.z0)<60&&piece.points.some(([x,z])=>within(plot,x,z,.7));

export function clearLots(geometry,center,scale,buildings=false,{lots,old}=clearings){
  const reach=SIZE/2+90,close=rows=>rows.filter(([x,n])=>Math.abs(x-center.x)<reach&&Math.abs(-n-center.z)<reach).map(local);
  const plots=close(lots),gone=close(old);
  if(!plots.length&&!gone.length)return;
  const drop=new Set(),index=geometry.index.array,all=[...plots,...gone].map(q=>({...q,r:Math.hypot(q.w,q.d)+1}));
  for(const p of pieces(geometry,center,scale,all,buildings?90:50,p=>all.some(q=>touches(p,q.x,q.z,q.r)))){
    // Only the plots that this piece can reach.
    const here=q=>touches(p,q.x,q.z,Math.hypot(q.w,q.d)+1),plot=plots.filter(here),past=gone.filter(here);
    const x=(p.x0+p.x1)/2,z=(p.z0+p.z1)/2,size=Math.max(p.x1-p.x0,p.z1-p.z0);
    const whole=buildings?plot.some(q=>cut(p,q))||p.top<9&&past.some(q=>q.low&&within(q,x,z,8)):
      size<60&&(plot.some(q=>within(q,x,z)||size<8&&cut(p,q))||past.some(q=>within(q,x,z)&&!(q.low&&p.foot>8.6)));
    if(whole)for(const face of p.faces)drop.add(face);
    else if(plot.length)for(let i=0;i<p.faces.length;i++){
      const [u,v]=p.points[i*7+6];
      if(plot.some(q=>within(q,u,v)))drop.add(p.faces[i]);
    }
  }
  if(!drop.size)return;
  const keep=[];
  for(let i=0;i<index.length;i+=3)if(!drop.has(i))keep.push(index[i],index[i+1],index[i+2]);
  geometry.setIndex(new THREE.BufferAttribute(new index.constructor(keep),1));
}

// Offices with a model of their own: drop every piece that mostly stands on the
// new outline, and whatever else lies on top of it. Ledges and frames of the
// old facade hang a few metres outside.
export function clearOffices(...tile){for(const step of officeSteps(...tile))step();}
// The same as one short step per office, so that a frame can end in between.
export function officeSteps(geometry,center,scale,buildings=false){
  const near=replaced.filter(o=>Math.abs(o.x-center.x)<SIZE/2+o.reach+30&&Math.abs(o.z-center.z)<SIZE/2+o.reach+30);
  if(!near.length)return [];
  const index=geometry.index.array,pos=geometry.attributes.position.array,drop=new Uint8Array(index.length/3);
  let dropped=0;
  const lose=face=>{if(!drop[face/3]){drop[face/3]=1;dropped++;}};
  function office(o){
    const test=o[buildings?'inside':'trim'],far=o.reach+5;
    const hit=(x,z)=>Math.abs(x-o.x)<far&&Math.abs(z-o.z)<far&&test(x,z);
    for(const p of pieces(geometry,center,scale,[o],o.reach+60,p=>touches(p,o.x,o.z,o.reach+4),true)){
      const small=Math.max(p.x1-p.x0,p.z1-p.z0)<o.reach*2+40;
      let hits=0;
      const middle=[];
      for(const face of p.faces){
        const a=index[face]*3,b=index[face+1]*3,c=index[face+2]*3;
        const ax=center.x+pos[a]*scale.x,az=center.z+pos[a+2]*scale.z,bx=center.x+pos[b]*scale.x,bz=center.z+pos[b+2]*scale.z,
          cx=center.x+pos[c]*scale.x,cz=center.z+pos[c+2]*scale.z;
        if(hit((ax+bx+cx)/3,(az+bz+cz)/3)){hits++;middle.push(face);}
        if(small)hits+=hit(ax,az)+hit((ax+bx)/2,(az+bz)/2)+hit(bx,bz)+hit((bx+cx)/2,(bz+cz)/2)+hit(cx,cz)+hit((cx+ax)/2,(cz+az)/2);
      }
      const share=hits/(p.faces.length*7);
      const whole=small&&(share>.4||share>.1&&o.inside((p.x0+p.x1)/2,(p.z0+p.z1)/2));
      for(const face of whole?p.faces:middle)lose(face);
    }
  }
  return [...near.map(o=>()=>office(o)),()=>{
    if(!dropped)return;
    const keep=new index.constructor(index.length-dropped*3);
    for(let i=0,n=0;i<index.length;i+=3)if(!drop[i/3]){keep[n++]=index[i];keep[n++]=index[i+1];keep[n++]=index[i+2];}
    geometry.setIndex(new THREE.BufferAttribute(keep,1));
  }];
}

async function binary(name,signal) {
  const response = await fetch(BASE + name + '.bin.gz',{signal});
  if (!response.ok) throw Error('Gagal memuat petak ' + name);
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

// Sembunyikan tapak lama hanya setelah petak pengganti siap, termasuk pada peta bayangan.
export function fallbackMaterial(mat) {
  const compile = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader,renderer) => {
    compile.call(mat,shader,renderer);
    Object.assign(shader.uniforms,{uOrigin:{value:origin},uResident:{value:resident},uCoverage:{value:occupancy}});
    shader.vertexShader = `
      uniform vec2 uOrigin;
      uniform sampler2D uCoverage,uResident;
      #ifndef USE_INSTANCING
        attribute vec2 aCenter;
      #endif
    ` + shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 footprint = modelMatrix[3].xz + instanceMatrix[3].xz;
      #else
        vec2 footprint = aCenter;
      #endif
      vec2 cell = (footprint-uOrigin)/768. + 16.5;
      if (texture2D(uResident,cell/32.).r > .5) {
        ivec2 pixel = ivec2(floor(cell*128.));
        int bits = int(texelFetch(uCoverage,ivec2(pixel.x>>3,pixel.y),0).r*255.+.5);
        if ((bits & (1 << (pixel.x & 7))) != 0) transformed = vec3(0.);
      }
    `);
  };
  return mat;
}
export const fallbackDepth = fallbackMaterial(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}));

// Pertahankan koordinat 16-bit asli. Skala mesh mengubahnya ke meter.
// Koreksi sumbu Y pada normal karena satuan vertikal berbeda.
export const tileScale = new THREE.Vector3(1/48,1/64,1/48);
function tileMaterial(mat) {
  const compile=mat.onBeforeCompile;
  mat.onBeforeCompile=(shader,renderer)=>{
    compile.call(mat,shader,renderer);
    shader.vertexShader=shader.vertexShader.replace('#include <defaultnormal_vertex>',
      'objectNormal.y *= .75;\n#include <defaultnormal_vertex>');
  };
  return [mat];
}

// Urutkan segitiga sekali per petak. Setiap blok menyimpan rentang indeks,
// tanpa menduplikasi verteks atau mengunggah ulang buffer saat kamera bergerak.
export function partitionTile(geometry,center) {
  const index=geometry.index.array, pos=geometry.attributes.position.array;
  const parts=Array.from({length:16},()=>({box:new THREE.Box3(),start:0,count:0}));
  const bins=new Uint8Array(index.length/3);
  for(let i=0;i<index.length;i+=3){
    const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3;
    const col=Math.max(0,Math.min(3,Math.floor(pos[a]/9216+2)));
    const row=Math.max(0,Math.min(3,Math.floor(pos[a+2]/9216+2)));
    const key=row*4+col;
    bins[i/3]=key;
    const part=parts[key];
    part.count+=3;
    const {min,max}=part.box;
    for(let t=0;t<3;t++){
      const k=t===0?a:t===1?b:c,x=pos[k],y=pos[k+1],z=pos[k+2];
      if(x<min.x)min.x=x;if(x>max.x)max.x=x;
      if(y<min.y)min.y=y;if(y>max.y)max.y=y;
      if(z<min.z)min.z=z;if(z>max.z)max.z=z;
    }
  }
  const offsets=new Uint32Array(parts.length);
  let total=0;
  for(let i=0;i<parts.length;i++){
    const part=parts[i];
    part.start=offsets[i]=total;
    total+=part.count;
    part.box.min.multiply(tileScale);
    part.box.max.multiply(tileScale);
    part.box.translate(center);
  }
  const ordered=new index.constructor(index.length);
  for(let i=0;i<index.length;i+=3){
    const key=bins[i/3],j=offsets[key];
    ordered[j]=index[i]; ordered[j+1]=index[i+1]; ordered[j+2]=index[i+2];
    offsets[key]+=3;
  }
  geometry.index.array=ordered;
  geometry.userData.parts=parts.filter(p=>p.count);
}

export function selectParts(mesh,frustum) {
  const geo=mesh.geometry;
  geo.clearGroups();
  let last;
  for(const part of geo.userData.parts){
    if(!frustum.intersectsBox(part.box))continue;
    if(last && last.start+last.count===part.start)last.count+=part.count;
    else{
      geo.addGroup(part.start,part.count,0);
      last=geo.groups[geo.groups.length-1];
    }
  }
  mesh.visible=geo.groups.length>0;
}


export function decodeTile(buffer, parcel) {
  const header = new DataView(buffer);
  const count=header.getUint32(0,true), size=header.getUint32(4,true);
  const vb=header.getUint32(8,true), ib=header.getUint32(12,true);
  if (vb+ib+16!==buffer.byteLength || size%3) throw Error('Data petak tidak lengkap');
  const bytes = new Uint8Array(count*16);
  const index = count>65535 ? new Uint32Array(size) : new Uint16Array(size);
  MeshoptDecoder.decodeVertexBuffer(bytes,count,16,new Uint8Array(buffer,16,vb));
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer),size,index.BYTES_PER_ELEMENT,new Uint8Array(buffer,16+vb,ib));
  const shorts = new Int16Array(bytes.buffer);
  const geo = new THREE.BufferGeometry();
  const pos = new Int16Array(count*3), nrm = new Int8Array(count*3);
  const colors = parcel ? null : new Uint8Array(count*3);
  const role = parcel ? null : new Uint8Array(count);
  const info = parcel ? new Uint16Array(count*4) : null;
  const u = parcel ? new Int16Array(count) : null;
  for(let i=0;i<count;i++){
    const k=i*8, j=i*3;
    pos[j]=shorts[k];
    pos[j+1]=shorts[k+1];
    pos[j+2]=shorts[k+2];
    for(let t=0;t<3;t++) nrm[j+t]=bytes[k*2+6+t];
    if(parcel){
      for(let t=0;t<3;t++) info[i*4+t]=bytes[k*2+9+t];
      info[i*4+3]=shorts[k+6];
      u[i]=shorts[k+7];
    }else{
      for(let t=0;t<3;t++) colors[j+t]=bytes[k*2+9+t];
      role[i]=bytes[k*2+12];
    }
  }
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3,true));
  if(parcel){
    geo.setAttribute('aParcel',new THREE.BufferAttribute(info,4));
    geo.setAttribute('aU',new THREE.BufferAttribute(u,1));
  }else{
    geo.setAttribute('color',new THREE.BufferAttribute(colors,3,true));
    geo.setAttribute('aRole',new THREE.BufferAttribute(role,1));
  }
  geo.setIndex(new THREE.BufferAttribute(index,1));
  geo.boundingSphere=sphereOf(pos);
  return geo;
}

// Centre of the box and the farthest vertex, as computeBoundingSphere.
function sphereOf(pos){
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity,far=0;
  for(let i=0;i<pos.length;i+=3){
    const x=pos[i],y=pos[i+1],z=pos[i+2];
    if(x<x0)x0=x;if(x>x1)x1=x;
    if(y<y0)y0=y;if(y>y1)y1=y;
    if(z<z0)z0=z;if(z>z1)z1=z;
  }
  const center=new THREE.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
  for(let i=0;i<pos.length;i+=3)
    far=Math.max(far,(pos[i]-center.x)**2+(pos[i+1]-center.y)**2+(pos[i+2]-center.z)**2);
  return new THREE.Sphere(center,Math.sqrt(far));
}

function clearTile(geometry,parcel,center){
  clearGrounds(geometry,center,tileScale,parcel);
  clearLots(geometry,center,tileScale,parcel);
  clearOffices(geometry,center,tileScale,parcel);
}

// The graphics card has its own copy of a tile. Drop ours after the upload and
// keep the compressed data, about a quarter of the size. A tap decodes a tile
// again if the ray passes through it, and the result is held for a moment.
const held=new Map();
export function lightenTile(mesh,buffer,parcel,center,wait=setTimeout){
  const {geometry}=mesh;
  for(const a of [geometry.index,...Object.values(geometry.attributes)])a.onUpload(function(){this.array=null;});
  const inverse=new THREE.Matrix4(),ray=new THREE.Ray();
  mesh.raycast=(raycaster,hits)=>{
    // The boxes are in metres before the parent stretches the heights.
    ray.copy(raycaster.ray);
    if(mesh.parent)ray.applyMatrix4(inverse.copy(mesh.parent.matrixWorld).invert());
    if(!geometry.userData.parts.some(p=>ray.intersectsBox(p.box)))return;
    let probe=held.get(mesh);
    if(!probe){
      const solid=decodeTile(buffer,parcel);
      clearTile(solid,parcel,center);
      partitionTile(solid,center);
      probe=new THREE.Mesh(solid,mesh.material);
      held.set(mesh,probe);
    }
    clearTimeout(probe.userData.timer);
    probe.userData.timer=wait(()=>held.delete(mesh),12000);
    selectParts(probe,{intersectsBox:box=>ray.intersectsBox(box)});
    probe.matrixWorld.copy(mesh.matrixWorld);
    const found=[];
    probe.raycast(raycaster,found);
    for(const hit of found){hit.object=mesh;hits.push(hit);}
  };
}

export async function cityDetails(parent, at, refresh) {
  const [manifest,mask] = await Promise.all([
    fetch(BASE+'tiles.json').then(r=>r.json()),binary('coverage'),MeshoptDecoder.ready
  ]);
  if(mask.byteLength!==4096*4096)throw Error('Ukuran peta tapak salah');
  // Satu bit per sel, tanpa mengubah resolusi tapak 6 meter.
  const cells=new Uint8Array(mask);
  const packed=new Uint8Array(cells.length/8);
  for(let i=0;i<cells.length;i++)if(cells[i])packed[i>>3]|=1<<(i&7);
  occupancy.image.data=packed;
  occupancy.needsUpdate=resident.needsUpdate=true;
  const start = at(106.82752125,-6.1836195);
  origin.set(start.x,start.z);
  const materials={m:tileMaterial(landmarkMaterial()),b:tileMaterial(parcelMaterial())};
  materials.d=materials.m;
  const tiles=manifest.map(([x,z,layers,bounds])=>{
    const center=new THREE.Vector3(start.x+x*SIZE,0,start.z+z*SIZE);
    const parts=[...layers].map(k=>{
      const b=bounds[k];
      const box=new THREE.Box3(new THREE.Vector3().fromArray(b),new THREE.Vector3().fromArray(b,3));
      return {k,box:box.translate(center),mesh:null,request:null,retry:0};
    });
    return {x,z,center,key:(z+16)*32+x+16,parts};
  });
  let pending=0;
  let riding=false;
  const later=frameQueue(undefined,undefined,ms=>riding?ridingShare:frameShare(ms));
  // Tiles that just left a close view. Turning back must not load them again.
  const resting=new Set();
  function drop(part){
    resting.delete(part);
    held.delete(part.mesh);
    part.mesh.removeFromParent();
    part.mesh.geometry.dispose();
    part.mesh=null;
  }
  function syncMask(tile){
    // Jangan sembunyikan bangunan dasar jika salah satu lapisan utama belum tersedia.
    const visible=tile.parts.filter(p=>p.k!=='d'&&p.visible);
    const value=visible.length&&visible.every(p=>p.mesh) ? 255 : 0;
    if(resident.image.data[tile.key]===value)return;
    resident.image.data[tile.key]=value;
    resident.needsUpdate=true;
  }
  async function load(tile,part,view){
    const request=part.request=new AbortController();
    pending++;
    try {
      const name=part.k+tile.x+'_'+tile.z;
      const buffer=await binary(name,request.signal);
      if(request.signal.aborted||!part.visible)return;
      const parcel=part.k==='b';
      let geometry;
      const steps=[()=>{geometry=decodeTile(buffer,parcel);},()=>clearGrounds(geometry,tile.center,tileScale,parcel),
        ()=>clearLots(geometry,tile.center,tileScale,parcel),()=>steps.push(...officeSteps(geometry,tile.center,tileScale,parcel),
          ()=>partitionTile(geometry,tile.center))];
      for(const step of steps){
        await later(()=>{if(!request.signal.aborted&&part.visible)step();});
        if(request.signal.aborted||!part.visible)return;
      }
      const mesh=new THREE.Mesh(geometry,materials[part.k]);
      mesh.position.copy(tile.center);
      mesh.scale.copy(tileScale);
      lightenTile(mesh,buffer,parcel,tile.center);
      selectParts(mesh,view.tall);
      mesh.castShadow=part.k!=='d';
      mesh.receiveShadow=true;
      mesh.name='jakarta/'+name;
      part.mesh=mesh;
      parent.add(mesh);
      syncMask(tile);
      refresh();
    } catch(e){
      if(request.signal.aborted)return;
      part.retry=performance.now()+30000;
      console.warn('Petak belum tersedia',tile.x,tile.z,e);
    } finally {
      pending--;
      part.request=null;
    }
  }
  fountain(parent,at);
  const queue=[];
  const update=(target,view,changed,defer=false)=>{
    riding=!!view.eye;
    if(changed){
      queue.length=0;
      for(const tile of tiles){
        const distance=Math.hypot(tile.center.x-target.x,tile.center.z-target.z);
        const near=view.eco && (view.phone || view.height<650) && nearLandmark(distance,view.height,tile.near);
        tile.near=near;
        for(const part of tile.parts){
          const detail=part.k==='d';
          const needed=view.eco ? near && !detail : view.height<(detail?910:3400);
          part.visible=needed && view.tall.intersectsBox(part.box);
          if(!part.visible){
            part.request?.abort();
            if(part.mesh&&!resting.has(part)){
              part.mesh.visible=false;
              resting.add(part);
              refresh();
            }
          }else if(part.mesh){
            if(resting.delete(part))refresh();
            selectParts(part.mesh,view.tall);
          }else{
            queue.push({tile,part,priority:distance+(detail?500:0)});
          }
        }
        syncMask(tile);
      }
      for(const part of resting){
        if(resting.size<=(view.eco||view.height>1250?0:6))break;
        drop(part);
      }
      queue.sort((a,b)=>a.priority-b.priority);
    }
    if(defer)return;
    for(let i=0;i<queue.length && pending<(view.eco?2:4);){
      const {tile,part}=queue[i];
      if(part.mesh)queue.splice(i,1);
      else{
        if(!part.request && performance.now()>=part.retry)load(tile,part,view);
        i++;
      }
    }
  };
  // Something in view is still on its way. Failed tiles don't count.
  update.busy=()=>pending>0||queue.some(({part})=>part.visible&&!part.mesh&&performance.now()>=part.retry);
  return update;
}

function fountain(parent, at) {

  // Pancuran mengikuti tiga cincin nosel pada dasar kolam.
  const jets = [];
  for (const r of [16,25,34]) {
    const count = Math.round(r * 1.4);
    for (let i=0; i<count; i++) {
      const arc = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(r,1.8,0), new THREE.Vector3(r-2,26-r*.46,0),new THREE.Vector3(r-7,1.8,0));
      jets.push(new THREE.TubeGeometry(arc,10,.25,4).rotateY(i*2*Math.PI/count));
    }
  }
  const spray = new THREE.Mesh(mergeGeometries(jets),onGrid(new THREE.MeshBasicMaterial({
    color:'#deefff',transparent:true,opacity:.74,depthWrite:false
  })));
  spray.position.copy(at(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574));
  parent.add(spray);
}
