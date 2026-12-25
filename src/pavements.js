import * as THREE from 'three';
import { commitInstances } from './viewport.js';
import { apronMaterial, hedgeMaterial, roadMaterial } from './shaders.js';

// The ground of a city between its roads and its buildings: pavements along the
// main roads, planted medians, and paved yards around offices and malls. The map
// data has none of these, so they follow from the roads and the footprints.
// Computers only, and only close to the ground.
export const WALK=3.4;
export const paved=view=>!view.eco&&!view.phone&&view.height<4200;

// The same road, wider by a pavement on both sides. It lies under the asphalt,
// so a side street or a second carriageway simply covers it.
export const walkLines=rows=>rows.filter(r=>r.w>=6).map(({pts,w})=>({pts,w:w+2*WALK}));

// Middle of the strip between two carriageways that run side by side:
// [east, north, angle, half width].
export function medianSpots(rows,blocked=()=>false,step=5) {
  const spots=[],grid=new Map(),CELL=24;
  const key=(x,n)=>Math.floor(x/CELL)*1048576+Math.floor(n/CELL);
  const points=[];
  rows.forEach(({pts,w},road)=>{
    let left=step/2;
    for(let i=2;i<pts.length;i+=2){
      const x=pts[i-2],n=pts[i-1],dx=pts[i]-x,dn=pts[i+1]-n,len=Math.hypot(dx,dn);
      if(!len)continue;
      for(;left<len;left+=step){
        const p={x:x+dx*left/len,n:n+dn*left/len,u:dx/len,v:dn/len,r:w/2,road};
        points.push(p);
        const k=key(p.x,p.n);
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(p);
      }
      left-=len;
    }
  });
  const around=function*(x,n){
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)yield* grid.get(key(x+i*CELL,n+j*CELL))??[];
  };
  for(const p of points){
    if(p.r<3)continue;
    let near=null,best=Infinity;
    for(const q of around(p.x,p.n)){
      if(q.road<=p.road||q.r<3||Math.abs(p.u*q.u+p.v*q.v)<.97)continue;
      const dx=q.x-p.x,dn=q.n-p.n,along=Math.abs(dx*p.u+dn*p.v),across=Math.abs(dn*p.u-dx*p.v);
      const gap=across-p.r-q.r;
      if(along>step*.6||gap<1.4||gap>12||across>=best)continue;
      best=across;near={q,gap};
    }
    if(!near)continue;
    // The middle of the free strip, not of the two centre lines.
    const {q,gap}=near,side=Math.sign((q.n-p.n)*p.u-(q.x-p.x)*p.v),off=side*(p.r+gap/2);
    const x=p.x-p.v*off,n=p.n+p.u*off;
    // Leave junctions and turning gaps open.
    let open=!blocked(x,n);
    if(open)for(const o of around(x,n)){
      const dx=x-o.x,dn=n-o.n,across=Math.abs(dn*o.u-dx*o.v);
      if(across<o.r+.5&&Math.abs(dx*o.u+dn*o.v)<step){open=false;break;}
    }
    if(open)spots.push([x,n,Math.atan2(p.v,p.u),Math.min(gap/2-.35,3.2)]);
  }
  return spots;
}

const YARD_HEIGHT=15,YARD_AREA=900;
// Yards of large buildings: [east, north, half width, half depth, angle].
// `blocks` are rows of a map tile, see dki.js.
export function yardsOf(blocks,x,y) {
  const yards=[];
  for(let j=0;j<blocks.length;j+=6){
    const w=blocks[j+2]/4,d=blocks[j+3]/4,h=blocks[j+5]/10;
    if(h<YARD_HEIGHT&&w*d<YARD_AREA||Math.min(w,d)<7)continue;
    const more=Math.min(12,4+Math.min(w,d)*.28);
    yards.push([x+blocks[j]/2,y+blocks[j+1]/2,w/2+more,d/2+more,blocks[j+4]/1000]);
  }
  return yards;
}
// The same for the polygons of the centre, along their longest wall.
export function yardAround(ring,h) {
  let long=0,u=1,v=0;
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,dx=ring[j]-ring[i],dn=ring[j+1]-ring[i+1],len=Math.hypot(dx,dn);
    if(len>long){long=len;u=dx/len;v=dn/len;}
  }
  let a0=Infinity,a1=-Infinity,b0=Infinity,b1=-Infinity;
  for(let i=0;i<ring.length;i+=2){
    const a=ring[i]*u+ring[i+1]*v,b=ring[i+1]*u-ring[i]*v;
    a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b);
  }
  const w=a1-a0,d=b1-b0;
  if(h<YARD_HEIGHT&&w*d<YARD_AREA||Math.min(w,d)<7)return null;
  const more=Math.min(12,4+Math.min(w,d)*.28),a=(a0+a1)/2,b=(b0+b1)/2;
  return [a*u-b*v,a*v+b*u,w/2+more,d/2+more,Math.atan2(v,u)];
}

const matrix=new THREE.Matrix4(),size=new THREE.Vector3(),box=new THREE.Box3();
let shapes;
function shared(){
  if(shapes)return shapes;
  const plate=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2);
  // A clipped hedge: a low box with a rounded top.
  const hedge=new THREE.CylinderGeometry(1,1,1,7,1,false,Math.PI/2,Math.PI).rotateX(-Math.PI/2).rotateY(Math.PI/2);
  hedge.computeVertexNormals();
  return shapes={plate,hedge,apron:apronMaterial(),leaves:hedgeMaterial(),walk:roadMaterial('#8d8c88','walk',2)};
}
export const walkMaterial=()=>shared().walk;

// One draw call for all of `rows`, with only what the camera sees.
function instances(world,viewport,rows,level,{geometry,material,reach,height,shadow},put) {
  if(!rows.length)return;
  let e0=Infinity,e1=-Infinity,n0=Infinity,n1=-Infinity;
  for(const r of rows){e0=Math.min(e0,r[0]);e1=Math.max(e1,r[0]);n0=Math.min(n0,r[1]);n1=Math.max(n1,r[1]);}
  box.min.set(e0,0,-n1);box.max.set(e1,height,-n0);
  const bounds=box.clone().expandByScalar(40),cx=(e0+e1)/2,cn=(n0+n1)/2;
  viewport.add(world,bounds,()=>{
    const mesh=new THREE.InstancedMesh(geometry,material,rows.length);
    mesh.position.set(cx,0,-cn);
    mesh.receiveShadow=true;
    mesh.castShadow=!!shadow;
    return mesh;
  },{level:view=>level(view)?1:0,update(mesh,view){
    mesh.count=0;
    for(let i=0;i<rows.length;i++){
      const r=rows[i];
      if(!view.visible(r[0],0,-r[1],reach(r),false))continue;
      put(r,i);
      matrix.setPosition(r[0]-cx,matrix.elements[13],cn-r[1]);
      mesh.setMatrixAt(mesh.count++,matrix);
    }
    commitInstances(mesh);
  }});
}

export function addYards(world,viewport,yards,level=paved) {
  const {plate,apron}=shared();
  // Neighbours overlap. A few millimetres apart they keep their order.
  instances(world,viewport,yards,level,{geometry:plate,material:apron,height:1,reach:r=>Math.hypot(r[2],r[3])},
    ([,,w,d,a],i)=>matrix.makeRotationY(a).scale(size.set(w,1,d)).setPosition(0,.42+i%9*.014,0));
}
export function addMedians(world,viewport,spots,level=paved) {
  const {hedge,leaves}=shared(),near=view=>level(view)&&view.height<2200;
  instances(world,viewport,spots.filter((_,i)=>i%6!==5),near,{geometry:hedge,material:leaves,height:3,reach:()=>4,shadow:true},
    ([,,a,r],i)=>matrix.makeRotationY(a).scale(size.set(5.2,.75+i%4*.14,Math.max(.45,r))).setPosition(0,.8,0));
}
