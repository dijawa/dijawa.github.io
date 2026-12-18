import * as THREE from 'three';
import { roadMaterial } from './shaders.js';

export const roadLevel = 1.2;

// Anchor the ramps at grade when the height slider stretches the landmark tiles.
export function deckHeight(rise,scale) {
  return roadLevel+rise*scale+roadLevel*(scale-1)*Math.min(1,rise/2);
}

export async function loadFlyovers() {
  const response=await fetch('data/flyovers.bin.gz');
  if(!response.ok)throw Error('Gagal memuat jalan layang');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}

// Each section shares its left and right edges with the next strip. The
// same lateral vectors position the lane centres, even through tapers.
const slab=[[-1,0],[1,0],[1,0],[.84,-1],[.84,-1],[-.84,-1],[-.84,-1],[-1,0]];
const guarded=[...slab,[.96,0],[.96,.68],[.96,.68],[1,.68],[1,.68],[1,0],
  [-1,0],[-1,.68],[-1,.68],[-.96,.68],[-.96,.68],[-.96,0]];
const surface=slab.slice(0,2);

export function deckGeometry(paths,scale=1,detail=true) {
  const pos=[],rd=[],idx=[];
  function pier(x,n,y) {
    const start=pos.length/3;
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      pos.push(x+u,0,-n+v,x+u,y-.5,-n+v);
      rd.push(0,0,0,0,0,0);
    }
    for(let i=0;i<8;i+=2) {
      const a=start+i,b=start+(i+2)%8;
      idx.push(a,a+1,b,b,a+1,b+1);
    }
  }
  for(const {sections,lanes,regional} of paths) {
    let distance=0,prev,nextPier=20,back;
    const profile=!detail ? surface : regional ? guarded : slab;
    for(const p of sections) {
      const [x,n,h,dx,dn]=p, y=deckHeight(h,scale);
      if(prev)distance+=Math.hypot(x-prev[0],n-prev[1]);
      const start=pos.length/3;
      for(let j=0;j<profile.length;j++) {
        const [side,offset]=profile[j];
        pos.push(x+side*dx,y+offset,-n-side*dn);
        rd.push(distance,side,j<2 ? Math.max(1,lanes) : 0);
        if(prev && j%2===0)idx.push(back+j,start+j,start+j+1,back+j,start+j+1,back+j+1);
      }
      // Detailed tiles already supply the original parapets and pillars.
      if(detail && regional && h>3 && distance>=nextPier) {
        pier(x,n,y);
        nextPier=distance+36;
      }
      back=start;
      prev=p;
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute('aRd',new THREE.Float32BufferAttribute(rd,3));
  geometry.setIndex(idx);
  geometry.computeVertexNormals();
  return geometry;
}

// Test along the segment, not just at map samples. A crossing street can
// still pass underneath, but parallel base-map cars should not be duplicated.
export function deckIndex(paths) {
  const grid=new Map();
  const key=(x,n)=>Math.floor(x/32)*10000+Math.floor(n/32);
  for(const {sections,busOnly} of paths)for(let i=1;i<sections.length;i++) {
    const [x,n,,ax,an]=sections[i-1], [u,v,,bx,bn]=sections[i];
    const len=Math.hypot(u-x,v-n);
    if(!len)continue;
    const r=Math.max(Math.hypot(ax,an),Math.hypot(bx,bn));
    const seg={x,n,r,len,dx:(u-x)/len,dn:(v-n)/len,busOnly};
    for(let a=Math.min(x,u)-r-5;a<=Math.max(x,u)+r+37;a+=32)
      for(let b=Math.min(n,v)-r-5;b<=Math.max(n,v)+r+37;b+=32) {
        const k=key(a,b);
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(seg);
      }
  }
  return (x,n,ux,un)=>{
    const rows=grid.get(key(x,n));
    if(!rows)return false;
    const tree=ux===undefined;
    for(const p of rows) {
      const dx=x-p.x,dn=n-p.n,t=dx*p.dx+dn*p.dn;
      if(t< -1 || t>p.len+1 || Math.abs(dx*p.dn-dn*p.dx)>p.r+(tree?4:0))continue;
      if(tree || (!p.busOnly && Math.abs(ux*p.dx+un*p.dn)>.9))return true;
    }
    return false;
  };
}

export function addFlyovers(world,view,paths) {
  const asphalt=roadMaterial('#484b50','flyover',2);
  const bounds=({sections})=>{
    const box=new THREE.Box3(),v=new THREE.Vector3();
    for(const [x,n,h,dx,dn] of sections) {
      box.expandByPoint(v.set(x+dx,h,-n-dn));
      box.expandByPoint(v.set(x-dx,h,-n+dn));
    }
    box.min.y=0;
    return box.expandByScalar(3);
  };
  view.batch(world,paths,bounds,(rows,mode)=>{
    const mesh=new THREE.Mesh(deckGeometry(rows,Math.abs(mode),mode>0),asphalt);
    mesh.castShadow=mesh.receiveShadow=true;
    return mesh;
  },{scaled:true,level:v=>v.height>=12000 ? 0 : v.height>3400 ? -v.scale : v.scale},800);
}
