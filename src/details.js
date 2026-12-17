import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { landmarkMaterial, parcelMaterial } from './shaders.js';

const BASE = 'assets/landmarks/';
const SIZE = 768;
const resident = new THREE.DataTexture(new Uint8Array(32*32),32,32,THREE.RedFormat);
const occupancy = new THREE.DataTexture(null,4096,4096,THREE.RedFormat);
const origin = new THREE.Vector2();

async function binary(name) {
  const response = await fetch(BASE + name + '.bin.gz');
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
      if (texture2D(uResident,cell/32.).r > .5 && texture2D(uCoverage,cell/32.).r > .5) transformed = vec3(0.);
    `);
  };
  return mat;
}
export const fallbackDepth = fallbackMaterial(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}));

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
  const pos = new Float32Array(count*3), nrm = new Int8Array(count*3);
  const colors = parcel ? null : new Uint8Array(count*3);
  const role = parcel ? null : new Uint8Array(count);
  const info = parcel ? new Uint16Array(count*4) : null;
  const u = parcel ? new Int16Array(count) : null;
  for(let i=0;i<count;i++){
    const k=i*8, j=i*3;
    pos[j]=shorts[k]/48;
    pos[j+1]=shorts[k+1]/64;
    pos[j+2]=shorts[k+2]/48;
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
  geo.computeBoundingSphere();
  return geo;
}

export async function cityDetails(parent, at, refresh) {
  const [manifest,mask] = await Promise.all([
    fetch(BASE+'tiles.json').then(r=>r.json()),binary('coverage'),MeshoptDecoder.ready
  ]);
  if(mask.byteLength!==4096*4096)throw Error('Ukuran peta tapak salah');
  occupancy.image.data=new Uint8Array(mask);
  occupancy.needsUpdate=resident.needsUpdate=true;
  const start = at(106.82752125,-6.1836195);
  origin.set(start.x,start.z);
  const materials={m:landmarkMaterial(),b:parcelMaterial()};
  materials.d=materials.m;
  const tiles=manifest.map(([x,z,layers])=>({
    x,z,layers, center:new THREE.Vector3(start.x+x*SIZE,0,start.z+z*SIZE),
    key:(z+16)*32+x+16, meshes:{}, pending:false, retry:0
  }));
  let pending=0;
  function remove(t,k){
    const mesh=t.meshes[k];
    if(!mesh)return;
    parent.remove(mesh);
    mesh.geometry.dispose();
    delete t.meshes[k];
    if(k!=='d')resident.image.data[t.key]=0;
    resident.needsUpdate=true;
    refresh();
  }
  async function load(t,keys){
    t.pending=true;
    pending++;
    try {
      const data=await Promise.all([...keys].map(k=>binary(k+t.x+'_'+t.z)));
      if(!t.wanted || (keys==='d'&&!t.near))return;
      const meshes=data.map((buf,i)=>new THREE.Mesh(decodeTile(buf,keys[i]==='b'),materials[keys[i]]));
      meshes.forEach((mesh,i)=>{
        const k=keys[i];
        mesh.position.copy(t.center);
        mesh.castShadow=k!=='d';
        mesh.receiveShadow=true;
        mesh.name='jakarta/'+k+'/'+t.x+'/'+t.z;
        t.meshes[k]=mesh;
        parent.add(mesh);
      });
      if(keys!=='d')resident.image.data[t.key]=255;
      resident.needsUpdate=true;
      refresh();
    } catch(e){
      t.retry=performance.now()+30000;
      console.warn('Petak belum tersedia',t.x,t.z,e);
    } finally {pending--;t.pending=false;}
  }
  fountain(parent,at);
  return (target,height,eco)=>{
    const queue=[];
    const reach=Math.min(2400,height*Math.max(1.25,innerWidth/innerHeight*.75)+500);
    for(const t of tiles){
      const d=t.center.distanceTo(target);
      t.wanted=height<3400 && d<reach && !eco;
      t.near=t.wanted && height<910 && d<height+520;
      if(!t.wanted && (eco||height>=3500||d>reach+160)){
        for(const k of Object.keys(t.meshes))remove(t,k);
      }else if(!t.near)remove(t,'d');
      if(!t.wanted||t.pending||t.retry>performance.now())continue;
      const base=t.layers.replace('d','');
      if(base&&!t.meshes[base[0]])queue.push({t,keys:base,d});
      else if(t.near&&t.layers.includes('d')&&!t.meshes.d)queue.push({t,keys:'d',d:d+500});
    }
    queue.sort((a,b)=>a.d-b.d);
    for(const {t,keys} of queue){
      if(pending>=3)break;
      load(t,keys);
    }
  };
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
  const spray = new THREE.Mesh(mergeGeometries(jets),new THREE.MeshBasicMaterial({
    color:'#deefff',transparent:true,opacity:.74,depthWrite:false
  }));
  spray.position.copy(at(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574));
  parent.add(spray);
}