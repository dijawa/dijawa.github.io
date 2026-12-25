import * as THREE from 'three';
import { commitInstances } from '../viewport.js';

const cell=2, FREE=0, BUILT=1, ROAD=2;
const hedge=[0x39582a,0x44662f,0x2f4d27], wall=[0xe9e2d2,0xd9cdb8,0xcfd4d2,0xe7d3bd], timber=[0x8d6a48,0x6f7f86];
const bush=[0x38592a,0x476b30,0x5a7438,0x2f4f2a,0xa04c5e,0xc08a38];

// Fences, hedges, driveways and shrubs for low houses. Mapped data has none,
// so everything here is an estimate that stays off roads, water and buildings.
// `village` adds what src/models/desa.js puts in the gardens of a region.
// An `open` village has no fences.
export function planYards(tile,widths,inside,blocked,village,open=false){
  const [west,south,east,north]=tile.bounds;
  const cols=Math.ceil((east-west)/cell)+1,rows=Math.ceil((north-south)/cell)+1;
  const grid=new Uint8Array(cols*rows);
  const key=(x,n)=>x<west||x>east||n<south||n>north?-1:Math.floor((n-south)/cell)*cols+Math.floor((x-west)/cell);
  const mark=(x,n,v)=>{const k=key(x,n);if(k>=0&&grid[k]!==BUILT)grid[k]=v;};
  for(const [cls,pts] of tile.roads){
    const half=widths[cls]/2+.9;
    for(let j=2;j<pts.length;j+=2){
      const x=pts[j-2],n=pts[j-1],dx=pts[j]-x,dn=pts[j+1]-n,len=Math.hypot(dx,dn);
      if(!len)continue;
      for(let s=0;s<=len;s+=cell*.8)for(let o=-half;o<=half;o+=cell*.8)
        mark(x+(dx*s-dn*o)/len,n+(dn*s+dx*o)/len,ROAD);
    }
  }
  const {blocks}=tile;
  const row=j=>[tile.x+blocks[j]/2,tile.y+blocks[j+1]/2,blocks[j+2]/8,blocks[j+3]/8,blocks[j+4]/1000,blocks[j+5]/10];
  for(let j=0;j<blocks.length;j+=6){
    const [x,n,w,d,a]=row(j),c=Math.cos(a),s=Math.sin(a);
    for(let u=-w;u<=w;u+=cell*.8)for(let v=-d;v<=d;v+=cell*.8)mark(x+u*c-v*s,n+u*s+v*c,BUILT);
  }
  const water=tile.water.map(r=>{
    const box=new THREE.Box2();
    for(let i=0;i<r.length;i+=2)box.expandByPoint(new THREE.Vector2(r[i],r[i+1]));
    return {r,box};
  });
  const free=(x,n)=>{
    const k=key(x,n);
    return k>=0 && grid[k]===FREE && !blocked(x,-n) && !water.some(({r,box:b})=>
      x>b.min.x && x<b.max.x && n>b.min.y && n<b.max.y && inside(r,x,n));
  };
  let seed=(tile.x*7+tile.y)>>>0;
  const rand=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const pick=list=>list[Math.floor(rand()*list.length)];
  const boxes=[],shrubs=[];                    // x, n, angle, length, height, depth, colour, foot
  const shrub=(x,n,r)=>shrubs.push([x,n,rand()*6.28,r,r*(.7+.4*rand()),r,rand()<.88?pick(bush.slice(0,4)):pick(bush)]);
  for(let j=0;j<blocks.length&&!open;j+=6){
    const [x,n,w,d,a,h]=row(j);
    if(h>12||w<2.4||d<2.4||w>32||d>32||rand()<.12)continue;
    const gap=2.3+rand()*2.6,c=Math.cos(a),s=Math.sin(a),W=w+gap,D=d+gap;
    const at=(u,v)=>[x+u*c-v*s,n+u*s+v*c];
    const kind=rand(),tall=kind<.42?.95:kind<.85?1.25:1.05,thick=kind<.42?.75:.2;
    const tone=pick(kind<.42?hedge:kind<.85?wall:timber);
    const sides=[[0,-D,1,0,W],[0,D,1,0,W],[-W,0,0,1,D],[W,0,0,1,D]];
    // The gate faces the nearest street.
    let front=-1;
    for(let reach=3;reach<13&&front<0;reach+=cell)front=sides.findIndex(([u,v,p,q])=>{
      const k=key(...at(u+Math.sign(u)*reach,v+Math.sign(v)*reach));
      return k>=0&&grid[k]===ROAD;
    });
    const runs=[];
    sides.forEach(([u,v,p,q,half],i)=>{
      const steps=Math.max(2,Math.ceil(half*2/1.5)),step=half*2/steps;
      let start=null;
      for(let k=0;k<=steps;k++){
        const t=-half+(k+.5)*step;
        const open=k<steps && !(i===front&&Math.abs(t)<2) && free(...at(u+p*t,v+q*t));
        if(open&&start===null)start=t-step/2;
        if(!open&&start!==null){
          const end=t-step/2;
          if(end-start>=2.9)runs.push([u+p*(start+end)/2,v+q*(start+end)/2,q?a+Math.PI/2:a,end-start]);
          start=null;
        }
      }
    });
    if(!runs.length)continue;
    for(const [u,v,angle,length] of runs){
      const [e,f]=at(u,v);
      boxes.push([e,f,angle,length,tall,thick,tone]);
      for(let t=-length/2;t<=length/2;t+=1.5)mark(e+Math.cos(angle)*t,f+Math.sin(angle)*t,BUILT);
    }
    if(front>=0){
      const [u,v,p]=sides[front],near=p?d:w,sign=Math.sign(u+v);
      const mid=(near+gap/2+.6)*sign;
      const [e,f]=at(p?0:mid,p?mid:0);
      if(free(e,f))boxes.push([e,f,p?a:a+Math.PI/2,2.7,.07,gap+1.2,0xb9b2a5]);
    }
    for(let k=Math.floor(rand()*4);k>0;k--){
      const u=(rand()<.5?-1:1)*(w+gap*.5),v=(rand()*2-1)*D*.85;
      const [e,f]=at(u,v);
      if(free(e,f))shrub(e,f,.55+rand()*.55);
    }
  }
  if(village){
    const more=village(tile,(x,n)=>free(x,n),rand);
    for(const b of more.boxes){boxes.push(b);mark(b[0],b[1],BUILT);}
    for(const s of more.shrubs){shrubs.push(s);mark(s[0],s[1],BUILT);}
  }
  // Loose scrub on verges and open ground, in small groups.
  const tries=Math.min(1300,(east-west)*(north-south)/1500);
  for(let i=0;i<tries;i++){
    const x=west+rand()*(east-west),n=south+rand()*(north-south);
    for(let k=1+Math.floor(rand()*4);k>0;k--){
      const e=x+(rand()-.5)*7,f=n+(rand()-.5)*7;
      if(free(e,f))shrub(e,f,.6+rand()*1.1);
    }
  }
  return {boxes,shrubs};
}

function shrubGeometry(){
  const geo=new THREE.IcosahedronGeometry(1,1),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=.88+.2*Math.sin(x*7+y*3)*Math.cos(z*6+y*5);
    p.setXYZ(i,x*r,y*r*.9+.45,z*r);
  }
  geo.computeVertexNormals();
  return geo;
}
const cube=new THREE.BoxGeometry().translate(0,.5,0);
let round;
const paint=new THREE.MeshLambertMaterial();

// Test whole cells against the camera first. A dense tile has 30,000 pieces.
function cells(rows,size=120){
  const grid=new Map();
  for(const row of rows){
    const [x,n,,w]=row,key=Math.floor(x/size)+','+Math.floor(n/size);
    if(!grid.has(key))grid.set(key,{box:new THREE.Box3(),rows:[]});
    const c=grid.get(key),r=w/2+1;
    c.rows.push(row);
    c.box.expandByPoint(new THREE.Vector3(x-r,0,-n-r));
    c.box.expandByPoint(new THREE.Vector3(x+r,3,-n+r));
  }
  return [...grid.values()];
}

export function yardLayer(x,y,plan){
  const group=new THREE.Group();
  round??=shrubGeometry();
  const matrix=new THREE.Matrix4(),size=new THREE.Vector3(),color=new THREE.Color();
  for(const [geo,rows] of [[cube,plan.boxes],[round,plan.shrubs]]){
    const mesh=new THREE.InstancedMesh(geo,paint,Math.max(1,rows.length));
    mesh.setColorAt(0,color);
    mesh.castShadow=mesh.receiveShadow=true;
    mesh.userData.cells=cells(rows);
    group.add(mesh);
  }
  group.position.set(x,0,-y);
  group.userData.update=view=>{
    for(const mesh of group.children){
      mesh.count=0;
      for(const {box,rows} of mesh.userData.cells)if(view.world.intersectsBox(box))for(const [e,n,a,w,h,d,tone,base=0] of rows){
        mesh.setColorAt(mesh.count,color.setHex(tone));
        mesh.setMatrixAt(mesh.count++,matrix.makeRotationY(a).scale(size.set(w,h,d)).setPosition(e-x,base,y-n));
      }
      commitInstances(mesh);
    }
  };
  return group;
}
