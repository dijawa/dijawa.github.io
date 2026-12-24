import * as THREE from 'three';
import { roadMaterial } from './shaders.js';
import { place, settle } from './origin.js';
import { motorwayEdges } from './models/utilities.js';
import { crossing, nearCrossing } from './relief.js';
import { dataUrl } from './data-base.js';

export const roadLevel = 1.2;

// Anchor the ramps at grade when the height slider stretches the landmark tiles.
export function deckHeight(rise,scale) {
  // The cut below ground stays inside the land slab, above the sea plane.
  if(rise<0)return roadLevel+rise;
  return roadLevel+rise*scale+roadLevel*(scale-1)*Math.min(1,rise/2);
}

// Regional profiles store only distance/height knots. Reuse the exact tile
// alignment, retaining bends and inserting samples along long straight spans.
export function regionalDeck(pts,[signedLanes,closed,profile,blocked]) {
  const lanes=Math.abs(signedLanes), radius=(lanes*3.5+(lanes===1?1.5:1))/2;
  const sections=[];
  let distance=0,k=2;
  for(let i=2;i<pts.length;i+=2) {
    const x=pts[i-2],n=pts[i-1],dx=pts[i]-x,dn=pts[i+1]-n;
    const len=Math.hypot(dx,dn);
    if(!len)continue;
    const end=distance+len;
    let s=distance;
    while(s<end) {
      while(k<profile.length-2 && profile[k]<=s+.005)k+=2;
      const t=THREE.MathUtils.clamp((s-profile[k-2])/(profile[k]-profile[k-2]),0,1);
      const f=(s-distance)/len,u=x+dx*f,v=n+dn*f;
      // The lower deck of a bridge over a gorge replaces the usual rise.
      const gorge=crossing(u,v,true),h=gorge||THREE.MathUtils.lerp(profile[k-1],profile[k+1],t);
      sections.push([u,v,h]);
      const stop=k<profile.length-2 ? Math.min(end,profile[k]) : end;
      const step=gorge||nearCrossing(u,v) ? 5 : h || profile[k+1] ? 9 : 80;
      s=stop-s>step ? s+(stop-s)/Math.ceil((stop-s)/step) : stop;
      if(end-s<.01)s=end;
    }
    distance=end;
  }
  sections.push([pts.at(-2),pts.at(-1),profile.at(-1)]);
  // Miter each shared cross section once for the pavement and lane centres.
  const normal=(a,b)=>{
    const dx=b[0]-a[0],dn=b[1]-a[1],len=Math.hypot(dx,dn);
    return [-dn/len,dx/len];
  };
  for(let i=0;i<sections.length;i++) {
    const p=sections[i];
    const a=i ? normal(sections[i-1],p) : normal(p,sections[1]);
    const b=i+1<sections.length ? normal(p,sections[i+1]) : a;
    const m=radius/Math.max(.85,1+a[0]*b[0]+a[1]*b[1]);
    p.push((a[0]+b[0])*m,(a[1]+b[1])*m);
  }
  return {sections,lanes:closed?0:lanes,twoWay:signedLanes<0,regional:true,outer:true,blocked};
}

export function decodeFlyovers(paths) {
  for(const path of paths)if(path.cm){
    const pos=[0,0,0,0,0], delta=path.cm;
    path.sections=[];
    for(let i=0;i<delta.length;i+=5){
      path.sections.push(pos.map((v,j)=>(pos[j]=v+delta[i+j])/100));
    }
    delete path.cm;
  }
  return paths;
}

export async function loadFlyovers() {
  const response=await fetch(dataUrl('data/flyovers.bin.gz'));
  if(!response.ok)throw Error('Gagal memuat jalan layang');
  return decodeFlyovers(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json());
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
  for(const {sections,lanes,regional,outer,blocked=[]} of paths) {
    let distance=0,prev,nextPier=20,back,exclusion=0;
    const flat=outer && sections.every(p=>p[2]===0);
    const profile=!detail || flat ? surface : regional ? guarded : slab;
    for(const p of sections) {
      const [x,n,h,dx,dn]=p, y=deckHeight(h,scale);
      if(prev)distance+=Math.hypot(x-prev[0],n-prev[1]);
      const start=pos.length/3;
      for(let j=0;j<profile.length;j++) {
        let [side,offset]=profile[j];
        if(outer && h<=0 && j>=2) {
          // Fold the underside up into two retaining walls around the cut.
          side=j<=4 ? 1 : j<=7 ? -1 : side;
          offset=j===3 || j===6 ? roadLevel-y : 0;
        }
        pos.push(x+side*dx,y+offset,-n-side*dn);
        rd.push(distance,side,j<2 ? Math.max(1,lanes) : 0);
        if(prev && j%2===0) {
          if(outer && j>=2 && h<=0 && prev[2]<=0 && (j!==2 && j!==6 || !h && !prev[2]))continue;
          idx.push(back+j,start+j,start+j+1,back+j,start+j+1,back+j+1);
        }
      }
      // Detailed tiles already supply the original parapets and pillars.
      while(exclusion<blocked.length && distance>blocked[exclusion+1])exclusion+=2;
      if(detail && regional && h>3 && distance>=nextPier &&
          (exclusion===blocked.length || distance<blocked[exclusion])) {
        pier(x,n,y);
        nextPier=distance+36;
      }
      back=start;
      prev=p;
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.userData.home=settle(pos);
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

// Cut just the ground and vegetation surfaces. The crossing road, rail bed
// and traffic above the opening still participate in normal depth testing.
const opening=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,depthTest:false,
  stencilWrite:true,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp});
export function cutGround(material) {
  material.stencilWrite=true;
  material.stencilRef=1;
  material.stencilFunc=THREE.NotEqualStencilFunc;
  return material;
}

// Small roads and rails are drawn with a depth bias and shine through a low
// deck above them. The second stencil bit leaves them out below that deck.
const covering=opening.clone();
Object.assign(covering,{stencilRef:2,stencilWriteMask:2});
export function cutRoad(material) {
  material.stencilWrite=true;
  material.stencilRef=2;
  material.stencilFuncMask=2;
  material.stencilFunc=THREE.NotEqualStencilFunc;
  return material;
}
export function deckOver(width,depth) {
  const mask=new THREE.Mesh(new THREE.PlaneGeometry(width,depth).rotateX(-Math.PI/2),covering);
  mask.renderOrder=-10;
  return mask;
}

function cutGeometry(paths) {
  const pos=[],idx=[];
  for(const {sections} of paths) {
    for(let i=1;i<sections.length;i++) {
      const a=sections[i-1],b=sections[i];
      if(a[2]>=0 && b[2]>=0)continue;
      const j=pos.length/3;
      for(const [x,n,,dx,dn] of [a,b])pos.push(x-dx,0,-n+dn,x+dx,0,-n-dn);
      idx.push(j,j+2,j+3,j,j+3,j+1);
    }
  }
  if(!idx.length)return null;
  const geometry=new THREE.BufferGeometry();
  geometry.userData.home=settle(pos);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geometry.setIndex(idx);
  return geometry;
}

const asphalt=roadMaterial('#484b50','flyover',2);
export function addFlyovers(world,view,paths) {
  const limit=paths[0]?.outer ? 15001 : 12000;
  const bounds=({sections})=>{
    const box=new THREE.Box3(),v=new THREE.Vector3();
    for(const [x,n,h,dx,dn] of sections) {
      box.expandByPoint(v.set(x+dx,h,-n-dn));
      box.expandByPoint(v.set(x-dx,h,-n+dn));
    }
    box.min.y=Math.min(0,box.min.y);
    return box.expandByScalar(3);
  };
  const divided=paths.filter(p=>p.outer && !p.twoWay && p.lanes>=3);
  if(divided.length)view.batch(world,divided,p=>bounds(p).expandByScalar(9),motorwayEdges,
    {level:v=>v.height<(v.eco?430:1050)?1:0},780);
  view.batch(world,paths,bounds,(rows,mode)=>{
    const deck=deckGeometry(rows,Math.abs(mode),mode>0),mesh=place(new THREE.Mesh(deck,asphalt),deck.userData.home);
    mesh.castShadow=mesh.receiveShadow=true;
    const cut=cutGeometry(rows);
    if(cut) {
      const mask=place(new THREE.Mesh(cut,opening),cut.userData.home);
      mask.renderOrder=-10;
      // The mask counts from the deck. Both start in the same place or at the next origin.
      mask.position.sub(mesh.position);
      mesh.add(mask);
    }
    return mesh;
  },{scaled:true,level:v=>v.height>=limit ? 0 : v.height>3400 ? -v.scale : v.scale},800);
}
