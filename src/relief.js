import * as THREE from 'three';
import { dataUrl } from './data-base.js';
import { shift } from './origin.js';
import places from './patches.json' with { type: 'json' };

// The height of the ground above the sea, from data/relief.bin.gz and, around
// the camera, assets/relief/ (tools/build_relief.py). All positions, bounds and
// paths of the app count from level ground. The vertex shaders lift what they
// draw by the height at that place, less the height below the point of view. So
// the ground there always lies at zero, and the camera needs no other numbers.
export const CELL=256, WIDE=1024, SQUARE=CELL*128;
// Gorges, dams and temple terraces have a finer ground of their own. One of
// these patches is in use at a time, the one that the camera is close to.
export const DETAIL=CELL/8;
export const patches=Object.entries(places).map(([id,{at,size}])=>{
  const [x,n]=at.map(v=>Math.round(v/CELL-size/2)*CELL),length=size*CELL;
  return {id,x,n,size:length,cell:DETAIL,width:size*8+1,height:size*8+1,heights:null};
});
const overlaps=(p,x0,n0,x1,n1)=>x0<p.x+p.size&&x1>p.x&&n0<p.n+p.size&&n1>p.n;
// The window of nine squares ends on a line of the wide grid.
const AROUND=3, NODES=AROUND*128-3;

const grid=(x,n,cell,width,height,heights=null)=>({x,n,cell,width,height,heights});
const wide=grid(0,0,WIDE,0,0),fine=grid(0,0,CELL,0,0);
let patch=null;
export const relief={version:0,base:0,ready:false};

// Both grids are flat triangles between their nodes. The shader does the same
// sum, and drape() cuts everything on the ground where the triangles meet.
function plane(g,x,n) {
  const u=(x-g.x)/g.cell,v=(n-g.n)/g.cell,i=Math.floor(u),j=Math.floor(v);
  if(i<0||j<0||i>=g.width-1||j>=g.height-1)return null;
  const a=u-i,b=v-j,at=j*g.width+i,h=g.heights,o=h[at],far=h[at+g.width+1];
  return a>b ? o+(h[at+1]-o)*a+(far-h[at+1])*b : o+(h[at+g.width]-o)*b+(far-h[at+g.width])*a;
}
export function heightAt(x,z) {
  if(!relief.ready)return 0;
  return (patch&&plane(patch,x,-z))??plane(fine,x,-z)??plane(wide,x,-z)??0;
}
// The patch of a landmark, and whether it is in use.
export const patchOf=id=>patches.find(p=>p.id===id);
export const inUse=p=>p===patch;
export const patchAt=(p,x,z)=>plane(p,x,-z)??0;
// Whether part of the square is drawn with the finer ground.
export const patched=(x0,n0,size)=>!!patch&&overlaps(patch,x0,n0,x0+size,n0+size);
export function usePatch(p) {
  if(p===patch)return false;
  patch=p;
  if(typeof document!=='undefined'&&p)uniforms.uReliefSite.value=picture(p,uniforms.uReliefSite.value);
  relief.version++;
  return true;
}
// How far the picture lifts a place.
export const liftAt=(x,z)=>heightAt(x,z)-relief.base;
// The 256 m grid is the graded formation. A finer valley can open below
// it without changing the elevation of the deck or of a passing train.
export function deckLift(x,n){
  if(!patch?.bridge)return 0;
  const h=plane(patch,x,n);
  return h==null?0:(plane(fine,x,n)??h)-h;
}
export function gradient(x,z,dx,dz,rail=false){
  const y=(u,v)=>heightAt(u,v)+(rail?deckLift(u,-v)+crossing(u,-v):0);
  return (y(x+dx*6,z+dz*6)-y(x-dx*6,z-dz*6))/12;
}
export const lookFrom=({x,z})=>{relief.base=heightAt(x,z);};
export const isFine=(x0,n0,size)=>fine.width>0 && x0>=fine.x && n0>=fine.n &&
  x0+size<=fine.x+(NODES-1)*CELL && n0+size<=fine.n+(NODES-1)*CELL;

// Lowest and highest ground below a box, kept with the box.
export function spanOf(box) {
  const {min,max}=box,key=min.x+min.z*3+max.x*5+max.z*7;
  let s=box.ground;
  if(s&&s.version===relief.version&&s.key===key)return s;
  s=box.ground={version:relief.version,key,low:Infinity,high:-Infinity};
  const size=Math.max(max.x-min.x,max.z-min.z),steps=Math.min(24,Math.max(2,Math.ceil(size/WIDE)));
  for(let i=0;i<=steps;i++)for(let j=0;j<=steps;j++){
    const h=heightAt(min.x+(max.x-min.x)*i/steps,min.z+(max.z-min.z)*j/steps);
    if(h<s.low)s.low=h;
    if(h>s.high)s.high=h;
  }
  // Between the samples the ground may go on rising.
  let spare=Math.min(size*.35,60)+(s.high-s.low)*.25;
  if(patch&&overlaps(patch,min.x,-max.z,max.x,-min.z))spare+=Math.min(size,90);
  s.low=Math.max(0,s.low-spare);s.high+=spare;
  return s;
}

// ------------------------------------------------------------------ data
export function decodeHeights(bytes,width,height) {
  const n=width*height,out=new Int16Array(n);
  if(bytes.length!==2*n)throw Error('Ukuran data ketinggian salah');
  for(let j=0,k=0;j<height;j++)for(let i=0;i<width;i++,k++){
    const z=bytes[k]|bytes[n+k]<<8,d=z&1?-(z+1)/2:z/2;
    out[k]=d+(i?out[k-1]:0)+(j?out[k-width]:0)-(i&&j?out[k-width-1]:0);
  }
  return out;
}
async function download(url) {
  const r=await fetch(url);
  if(!r.ok)throw Error('Data ketinggian belum tersedia');
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

const blank=()=>{const t=new THREE.DataTexture(new Int16Array(4),1,1,THREE.RGBAIntegerFormat,THREE.ShortType);t.internalFormat='RGBA16I';t.needsUpdate=true;return t;};
const uniforms={uBridge:{value:false},uReliefFine:{value:blank()},uReliefWide:{value:blank()},uReliefSite:{value:blank()},uSiteAt:{value:new THREE.Vector4()},uFineAt:{value:new THREE.Vector4()},uWideAt:{value:new THREE.Vector4()},uReliefBase:{value:0}};
// Height in eighths of a metre and the slope to the east and the north.
function picture(g,old) {
  const {width:w,height:h,heights:a,cell}=g,data=new Int16Array(w*h*4),k=8192/(2*cell);
  for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p++){
    data[p*4]=a[p]*8;
    data[p*4+1]=(a[j*w+Math.min(w-1,i+1)]-a[j*w+Math.max(0,i-1)])*k;
    data[p*4+2]=(a[Math.min(h-1,j+1)*w+i]-a[Math.max(0,j-1)*w+i])*k;
  }
  const t=new THREE.DataTexture(data,w,h,THREE.RGBAIntegerFormat,THREE.ShortType);
  t.internalFormat='RGBA16I';
  t.needsUpdate=true;
  t.onUpdate=()=>{t.onUpdate=null;t.image.data=null;};
  old.dispose();
  return t;
}
// Before each picture: the grids seen from the origin it is drawn from.
export function drawRelief() {
  uniforms.uBridge.value=!!patch?.bridge;
  for(const [u,g] of [[uniforms.uFineAt,fine],[uniforms.uWideAt,wide],[uniforms.uSiteAt,patch]])
    if(g)u.value.set(g.x-shift.value.x,g.n+shift.value.y,relief.ready?g.width:0,g.height);
    else u.value.set(0,0,0,0);
  uniforms.uReliefBase.value=relief.base;
}
export function setWide(meta,heights) {
  Object.assign(wide,{x:meta.west,n:meta.south,width:meta.width,height:meta.height,heights});
  if(typeof document!=='undefined')uniforms.uReliefWide.value=picture(wide,uniforms.uReliefWide.value);
  relief.ready=true;
  relief.version++;
}

// Loads the whole island once, then nine squares around the target. The window
// moves when the target leaves the middle one by a quarter.
export function streamRelief(changed,load=download) {
  let known=null,asked=false,retry=0,window=null,busy=false;
  const squares=new Map();
  async function start() {
    const raw=await load(dataUrl('data/relief.bin.gz')),view=new DataView(raw.buffer,raw.byteOffset),length=view.getUint32(0,true);
    const meta=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+length)));
    let at=4+length+meta.width*meta.height*2;
    setWide(meta,decodeHeights(raw.subarray(4+length,at),meta.width,meta.height));
    for(const [id,x,n,count] of meta.patches??[]){
      const p=patchOf(id),end=at+count*count*2;
      // A patch that this version of the app does not know, or has elsewhere.
      if(p&&p.x===x&&p.n===n&&p.width===count)p.heights=Float32Array.from(decodeHeights(raw.subarray(at,end),count,count),h=>h/4);
      at=end;
    }
    known=new Set(meta.squares.map(s=>s.join('_')));
    changed();
  }
  async function move(cx,cy) {
    const names=[];
    for(let j=0;j<AROUND;j++)for(let i=0;i<AROUND;i++)names.push((cx+i)+'_'+(cy+j));
    const parts=await Promise.all(names.map(async name=>{
      if(!known.has(name))return null;
      let part=squares.get(name);
      if(!part)part=decodeHeights(await load(dataUrl('assets/relief/'+name+'.bin.gz')),128,128);
      squares.delete(name);squares.set(name,part);
      return part;
    }));
    // The oldest squares go when nobody has been there for a while.
    for(const name of squares.keys()){if(squares.size<=24)break;squares.delete(name);}
    const heights=new Int16Array(NODES*NODES);
    parts.forEach((part,k)=>{
      const row=(k/AROUND|0)*128,column=k%AROUND*128,n=Math.min(128,NODES-column);
      if(part)for(let j=0;j<128&&row+j<NODES;j++)heights.set(part.subarray(j*128,j*128+n),(row+j)*NODES+column);
    });
    // Along its edge both grids agree, so the ground has no crack there.
    for(let k=0;k<NODES;k++)for(const [i,j] of [[k,0],[k,NODES-1],[0,k],[NODES-1,k]])
      heights[j*NODES+i]=Math.round(plane(wide,cx*SQUARE+i*CELL,cy*SQUARE+j*CELL)??0);
    Object.assign(fine,{x:cx*SQUARE,n:cy*SQUARE,width:NODES,height:NODES,heights});
    if(typeof document!=='undefined')uniforms.uReliefFine.value=picture(fine,uniforms.uReliefFine.value);
    window=[cx,cy];
    relief.version++;
    changed();
  }
  const attempt=(work,now)=>{
    busy=true;
    work.catch(error=>{console.warn(error);retry=now+15000;return true;}).then(()=>{busy=false;});
  };
  function update({x,z},size,now=performance.now()) {
    // Keep the patch in use until another one is clearly closer.
    const away=p=>Math.hypot(Math.max(p.x-x,0,x-p.x-p.size),Math.max(p.n+z,0,-z-p.n-p.size));
    let near=patch,least=patch&&away(patch)<6000?away(patch)*.8:4500;
    if(patch&&least===4500)near=null;
    for(const p of patches)if(p.heights&&p!==near&&away(p)<least){near=p;least=away(p);}
    if(usePatch(near))changed();
    if(busy||now<retry)return;
    if(!asked||!known){asked=true;attempt(start(),now);return;}
    if(size>60000)return;
    const u=x/SQUARE,v=-z/SQUARE;
    if(window&&Math.abs(u-window[0]-1.5)<.75&&Math.abs(v-window[1]-1.5)<.75)return;
    attempt(move(Math.floor(u)-1,Math.floor(v)-1),now);
  }
  update.busy=()=>busy;
  return update;
}

// ------------------------------------------------------------------ shaders
const HEAD=/* glsl */`
#ifndef RELIEF_OFF
uniform highp isampler2D uReliefFine,uReliefWide,uReliefSite;
uniform vec4 uFineAt,uWideAt,uSiteAt;
uniform float uReliefBase;
uniform bool uBridge;
vec3 reliefIn(highp isampler2D grid,vec2 q){
  ivec2 c=ivec2(floor(q));vec2 f=q-vec2(c);
  vec3 o=vec3(texelFetch(grid,c,0).xyz),far=vec3(texelFetch(grid,c+1,0).xyz);
  vec3 side=vec3(texelFetch(grid,c+(f.x>f.y?ivec2(1,0):ivec2(0,1)),0).xyz);
  vec3 h=f.x>f.y ? o+(side-o)*f.x+(far-side)*f.y : o+(side-o)*f.y+(far-side)*f.x;
  return h*vec3(.125,1./8192.,1./8192.);
}
// Height, slope to the east and slope to the north.
vec3 reliefOf(vec2 p){
  vec2 at=vec2(p.x,-p.y),q=(at-uSiteAt.xy)/${DETAIL}.;
  #ifdef RELIEF_RAIL
  if(!uBridge)
  #endif
  if(q.x>=0.&&q.y>=0.&&q.x<uSiteAt.z-1.&&q.y<uSiteAt.w-1.)return reliefIn(uReliefSite,q);
  q=(at-uFineAt.xy)/${CELL}.;
  if(q.x>=0.&&q.y>=0.&&q.x<uFineAt.z-1.&&q.y<uFineAt.w-1.)return reliefIn(uReliefFine,q);
  q=(at-uWideAt.xy)/${WIDE}.;
  if(q.x>=0.&&q.y>=0.&&q.x<uWideAt.z-1.&&q.y<uWideAt.w-1.)return reliefIn(uReliefWide,q);
  return vec3(0.);
}
float reliefY;
// Reuse the normal pass only when the position is unchanged (no morph).
vec3 reliefSample;
vec2 reliefPoint;
bool reliefSampled=false;
#endif
#ifdef LAND_COVER
varying vec2 vRise;
#endif
`;
const NORMAL=/* glsl */`
#if defined(RELIEF_READY) && !defined(RELIEF_OFF) && !defined(RELIEF_SEA) && !defined(USE_INSTANCING)
{
  // What faces the sky follows the slope, walls stay upright. The light tells
  // a little more than the true slope, as on a printed relief map.
  float up=dot(transformedNormal,viewMatrix[1].xyz);
  if(up>0.){
    reliefPoint=(modelMatrix*vec4(position,1.)).xz;
    vec3 r=reliefOf(reliefPoint);
    reliefSample=r;
    reliefSampled=true;
    transformedNormal-=(viewMatrix[0].xyz*r.y-viewMatrix[2].xyz*r.z)*up*1.6;
  }
}
#endif
`;
const LIFT=/* glsl */`
#if defined(RELIEF_READY) && !defined(RELIEF_OFF)
{
#ifdef RELIEF_SEA
  reliefY=0.;
#else
  vec4 spot=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  spot=instanceMatrix*spot;
  #endif
  spot=modelMatrix*spot;
  vec3 surface=vec3(0.);
  #ifdef USE_INSTANCING
  // One house or car stays straight. On the lower side its walls reach the ground.
  float middle=reliefOf((modelMatrix*instanceMatrix[3]).xz).x;
  reliefY=middle;
  if(spot.y<=.9)reliefY=min(middle,reliefOf(spot.xz).x);
  #else
  surface=reliefSampled && all(equal(reliefPoint,spot.xz)) ? reliefSample : reliefOf(spot.xz);
  reliefY=surface.x;
  #endif
  #ifdef RELIEF_SKIRT
  // Shores and cuts go down below the sea.
  if(transformed.y<-1.)reliefY=0.;
  #endif
  #ifdef LAND_COVER
  // Height above the sea and slope, for the fields on it.
  vRise=vec2(reliefY+spot.y,length(surface.yz+normal.xz/max(normal.y,.2)*vec2(-1.,1.)));
  #endif
#endif
  reliefY-=uReliefBase;
  mvPosition.xyz+=viewMatrix[1].xyz*reliefY;
  gl_Position=projectionMatrix*mvPosition;
}
#endif
`;
const SHADOW=/* glsl */`
#if defined(RELIEF_READY) && !defined(RELIEF_OFF) && (defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0)
  worldPosition.y+=reliefY;
#endif
`;

// Every built-in material of Three.js, also those of the shadow map.
const wrapped=new WeakMap();
const wrap=compile=>{
  if(wrapped.has(compile))return wrapped.get(compile);
  const outer=function(shader,renderer){compile.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);};
  outer.toString=()=>compile.toString();
  wrapped.set(compile,outer).set(outer,outer);
  return outer;
};
const own=new WeakMap(),usual=THREE.Material.prototype.onBeforeCompile;
Object.defineProperty(THREE.Material.prototype,'onBeforeCompile',{configurable:true,
  get(){return wrap(own.get(this)??usual);},set(f){own.set(this,f);}});
// Shaders inside Three.js that leave out the first chunk, like those for
// reflections, stay as they are.
for(const [chunk,code] of [['logdepthbuf_pars_vertex','\n#define RELIEF_READY\n'+HEAD],['defaultnormal_vertex',NORMAL],['project_vertex',LIFT],['worldpos_vertex',SHADOW]])
  THREE.ShaderChunk[chunk]+=code;

// A shader of its own, in a group that stands at one place: all of it is lifted
// by the height there.
export function groundShader(options) {
  const material=new THREE.ShaderMaterial(options);
  Object.assign(material.uniforms,uniforms);
  material.vertexShader=HEAD+'vec4 reliefClip(){return projectionMatrix*viewMatrix*vec4(0.,reliefOf(modelMatrix[3].xz).x-uReliefBase,0.,0.);}\n'+
    options.vertexShader.replace(/gl_Position\s*=\s*([^;]*projectionMatrix[^;]*);/g,'{gl_Position=$1;gl_Position+=reliefClip();}');
  return material;
}

// Three.js leaves out meshes by their bounding sphere, which lies on level ground.
const sphere=new THREE.Sphere();
THREE.Frustum.prototype.intersectsObject=function(object){
  const holder=object.boundingSphere!==undefined?object:object.geometry;
  if(holder.boundingSphere===null)holder.computeBoundingSphere();
  sphere.copy(holder.boundingSphere).applyMatrix4(object.matrixWorld);
  // The picture of the final effects hangs in no scene.
  if(relief.ready&&object.parent){
    const {center,radius}=sphere,x=center.x+shift.value.x,z=center.z+shift.value.y,r=Math.min(radius,2e5);
    let low=Infinity,high=-Infinity;
    for(const [i,j] of [[0,0],[-1,0],[1,0],[0,-1],[0,1]]){const h=liftAt(x+i*r,z+j*r);low=Math.min(low,h);high=Math.max(high,h);}
    const spare=Math.min(radius*.35,600);
    center.y+=(low+high)/2;
    sphere.radius+=(high-low)/2+spare;
  }
  return this.intersectsSphere(sphere);
};

// ------------------------------------------------------------------ points
const lifted=new THREE.Vector3();
// Like Vector3.project, for a place that counts from the ground.
export function projectOn(point,camera) {
  point.y+=liftAt(point.x,point.z);
  return point.project(camera);
}
// Move a ray down or up so that it meets level ground where the picture shows
// it on the slope. Returns that place, or null in the sky.
export function levelRay(ray,reach=2e7) {
  const {origin:o,direction:d}=ray;
  if(!relief.ready){
    const t=-o.y/d.y;
    return t>0&&t<reach ? o.clone().addScaledVector(d,t).setY(0) : null;
  }
  const above=t=>o.y+d.y*t-liftAt(o.x+d.x*t,o.z+d.z*t);
  let a=0,t=0,hit=false;
  for(let i=0;i<220&&t<reach;i++){
    a=t;
    t+=Math.max(6,above(t)*.5,t*.012);
    if(above(t)<=0){hit=true;break;}
  }
  if(!hit)return null;
  for(let i=0,b=t;i<24;i++){const m=(a+b)/2;if(above(m)>0)a=m;else b=m;t=b;}
  lifted.copy(o).addScaledVector(d,t);
  o.y-=liftAt(lifted.x,lifted.z);
  return lifted.clone().setY(0);
}
// Bridges over a gorge: how far the straight line between both rims is above
// the ground. The road runs on the lower deck, so it dips below that line.
const bridges=Object.values(places).flatMap(({spans=[],lifts=[]})=>spans.map(([x,n,u,v],i)=>{
  const length=Math.hypot(u-x,v-n);
  return {x,n,length,dx:(u-x)/length,dn:(v-n)/length,lift:lifts[i],
    west:Math.min(x,u)-9,east:Math.max(x,u)+9,south:Math.min(n,v)-9,north:Math.max(n,v)+9};
}));
export function crossing(x,n,road=false) {
  for(const b of bridges){
    if(x<b.west||x>b.east||n<b.south||n>b.north)continue;
    const along=(x-b.x)*b.dx+(n-b.n)*b.dn,off=(n-b.n)*b.dx-(x-b.x)*b.dn;
    if(along<=0||along>=b.length||Math.abs(off)>9)continue;
    const f=along/b.length*(b.lift.length-1),i=Math.min(Math.floor(f),b.lift.length-2);
    const dip=road?8.3*THREE.MathUtils.smoothstep(Math.min(along,b.length-along),2,26):0;
    return b.lift[i]+(b.lift[i+1]-b.lift[i])*(f-i)-dip;
  }
  return 0;
}
export const nearCrossing=(x,n)=>bridges.some(b=>x>b.west-90&&x<b.east+90&&n>b.south-90&&n<b.north+90);
// A line with more points where it crosses such a bridge.
export function overBridges(pts) {
  let out=pts;
  for(const b of bridges){
    const rows=[out[0],out[1]];
    for(let i=2;i<out.length;i+=2){
      const x=out[i-2],n=out[i-1],u=out[i],v=out[i+1],near=Math.max(x,u)>b.west&&Math.min(x,u)<b.east&&Math.max(n,v)>b.south&&Math.min(n,v)<b.north;
      const parts=near?Math.ceil(Math.hypot(u-x,v-n)/6):1;
      for(let k=1;k<=parts;k++)rows.push(x+(u-x)*k/parts,n+(v-n)*k/parts);
    }
    if(rows.length>out.length)out=rows;
  }
  return out;
}
// The summits are meshes on top of this ground. hills.js tells how high they
// are at a place, in metres above the sea, or 0 beside them.
export const summits={height:()=>0};
// A view that starts on level ground looks at the slope of a summit instead of
// below it. Views of a whole mountain name their own height.
export const buried=({x,y,z})=>relief.ready&&y<30 ? Math.max(0,summits.height(x,z)-relief.base-y) : 0;
// How much higher the camera must be to see its target over the slopes between.
export function clearance(from,to,sunk=0) {
  if(!relief.ready)return 0;
  let raise=0;
  for(let i=1;i<=16;i++){
    const t=i/16,spare=3+.05*t*Math.min(400,from.distanceTo(to)),x=to.x+(from.x-to.x)*t,z=to.z+(from.z-to.z)*t;
    const top=to.y<30?Math.max(heightAt(x,z),summits.height(x,z)):heightAt(x,z);
    const need=top-relief.base-sunk+(i>2?spare:0);
    raise=Math.max(raise,(need-t*from.y)/t);
  }
  return raise;
}

// ------------------------------------------------------------------ surfaces
// Cut the triangles of a mesh where the ground bends. `at` turns its positions
// into scene metres: [cos, sin, x, z] for a turn about the vertical.
// With `low` only paving below that height is cut, not the buildings on it.
export function drape(g,at=[1,0,g.userData.home?.x??0,g.userData.home?.z??0],low=Infinity) {
  const pos=g.attributes.position,count=pos.count,index=g.index?.array;
  const east=new Float64Array(count),north=new Float64Array(count),[c,s,x0,z0]=at;
  for(let i=0;i<count;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    east[i]=(c*x+s*z+x0)/CELL;north[i]=-(c*z-s*x+z0)/CELL;
  }
  // Patches below this mesh. What lies in them is cut to their finer ground.
  let x1=Infinity,x2=-Infinity,n1=Infinity,n2=-Infinity;
  for(let i=0;i<count;i++){x1=Math.min(x1,east[i]);x2=Math.max(x2,east[i]);n1=Math.min(n1,north[i]);n2=Math.max(n2,north[i]);}
  const below=patches.filter(p=>overlaps(p,x1*CELL,n1*CELL,x2*CELL,n2*CELL)).map(p=>({x:p.x/CELL,n:p.n/CELL,size:p.size/CELL}));
  const finer=(u1,v1,u2,v2)=>below.some(p=>overlaps(p,u1,v1,u2,v2));
  const lines=[(i)=>east[i],(i)=>north[i],(i)=>east[i]-north[i]];
  const fits=(a,b,d)=>!below.length||!finer(Math.min(east[a],east[b],east[d]),Math.min(north[a],north[b],north[d]),Math.max(east[a],east[b],east[d]),Math.max(north[a],north[b],north[d]));
  const crosses=(a,b,d,f)=>{
    const u=f(a),v=f(b),w=f(d),low=Math.min(u,v,w),high=Math.max(u,v,w);
    return Math.floor(low+1e-5)+1<high-1e-5;
  };
  const paving=(a,b,d)=>Math.max(pos.getY(a),pos.getY(b),pos.getY(d))-Math.min(pos.getY(a),pos.getY(b),pos.getY(d))<.05;
  const total=index?index.length:count,kept=[],cut=[];
  for(let i=0;i<total;i+=3){
    const t=index?[index[i],index[i+1],index[i+2]]:[i,i+1,i+2];
    (t.every(v=>pos.getY(v)<low)&&(low===Infinity||paving(...t))&&(!fits(...t)||lines.some(f=>crosses(...t,f)))?cut:kept).push(t);
  }
  if(!cut.length)return g;
  // New corners: positions in cells and their weights in the triangle.
  if(g.groups.length)return g;
  const names=Object.keys(g.attributes),extra=[],triangles=kept.flat();
  for(const [a,b,d] of cut){
    let parts=[[a,b,d].map((i,k)=>({u:east[i],v:north[i],w:[+(k===0),+(k===1),+(k===2)],i}))];
    for(const f of [p=>p.u,p=>p.v,p=>p.u-p.v])parts=parts.flatMap(poly=>strips(poly,f));
    if(below.length)parts=parts.flatMap(poly=>{
      const u=poly.reduce((s,p)=>s+p.u,0)/poly.length,v=poly.reduce((s,p)=>s+p.v,0)/poly.length;
      let small=[poly];
      if(finer(u,v,u,v))for(const f of [p=>p.u*8,p=>p.v*8,p=>(p.u-p.v)*8])small=small.flatMap(q=>strips(q,f));
      return small;
    });
    for(const poly of parts){
      const ids=poly.map(p=>{
        if(p.i!==undefined)return p.i;
        extra.push([a,b,d,p.w]);
        return p.i=count+extra.length-1;
      });
      for(let k=2;k<ids.length;k++)triangles.push(ids[0],ids[k-1],ids[k]);
    }
  }
  for(const name of names){
    const old=g.attributes[name],{itemSize:n,array:from}=old;
    if(old.isInterleavedBufferAttribute)return g;
    const array=new from.constructor((count+extra.length)*n),whole=!(from instanceof Float32Array);
    array.set(from);
    extra.forEach(([a,b,d,w],e)=>{
      for(let k=0;k<n;k++){
        const v=from[a*n+k]*w[0]+from[b*n+k]*w[1]+from[d*n+k]*w[2];
        array[(count+e)*n+k]=whole?Math.round(v):v;
      }
    });
    g.setAttribute(name,new THREE.BufferAttribute(array,n,old.normalized));
  }
  g.setIndex(count+extra.length>65535?new THREE.BufferAttribute(new Uint32Array(triangles),1):new THREE.BufferAttribute(new Uint16Array(triangles),1));
  return g;
}
// Slices of a convex outline between whole values of f.
function strips(poly,f) {
  const out=[];
  let rest=poly,high=-Infinity,low=Infinity;
  for(const p of poly){const v=f(p);if(v>high)high=v;if(v<low)low=v;}
  for(let line=Math.floor(low+1e-5)+1;line<high-1e-5;line++){
    const below=[],above=[];
    for(let i=0;i<rest.length;i++){
      const p=rest[i],q=rest[(i+1)%rest.length],a=f(p)-line,b=f(q)-line;
      if(a<=1e-6)below.push(p);
      if(a>=-1e-6)above.push(p);
      if(a>1e-6&&b<-1e-6||a<-1e-6&&b>1e-6){
        const t=a/(a-b),r={u:p.u+(q.u-p.u)*t,v:p.v+(q.v-p.v)*t,w:p.w.map((x,k)=>x+(q.w[k]-x)*t)};
        below.push(r);above.push(r);
      }
    }
    if(below.length>2)out.push(below);
    rest=above;
  }
  if(rest.length>2)out.push(rest);
  return out;
}
// The same for the paving of an object that stands upright.
export function drapeObject(object) {
  object.updateMatrixWorld(true);
  object.traverse(o=>{
    if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes.position)return;
    const e=o.matrixWorld.elements;
    drape(o.geometry,[e[0],e[8],e[12],e[14]],(1.5-e[13])/e[5]);
  });
  return object;
}

// ------------------------------------------------------------------ land
const area=r=>{let s=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)s+=r[j]*r[i+1]-r[i]*r[j+1];return Math.abs(s/2);};
// The part of an outline of x and north pairs on one side of a*x+b*n=c.
function side(ring,a,b,c,sign) {
  const out=[];
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,p=(a*ring[i]+b*ring[i+1]-c)*sign,q=(a*ring[j]+b*ring[j+1]-c)*sign;
    if(p>=0)out.push(ring[i],ring[i+1]);
    if(p>0&&q<0||p<0&&q>0){
      const t=p/(p-q);
      out.push(a===1&&!b?c:ring[i]+(ring[j]-ring[i])*t,b===1&&!a?c:ring[i+1]+(ring[j+1]-ring[i+1])*t);
    }
  }
  return out;
}
// Divide outlines into squares of `size`. Calls take(ring, x, n) for each.
export function squaresOf(rings,size,take) {
  const divide=(ring,x,n,s)=>{
    if(ring.length<6)return;
    if(s===size)return take(ring,x,n);
    const h=s/2;
    for(const right of [0,1]){
      const half=side(ring,1,0,x+h,right?1:-1);
      if(half.length>5)for(const top of [0,1])divide(side(half,0,1,n+h,top?1:-1),x+right*h,n+top*h,h);
    }
  };
  for(const ring of rings)divide(Array.from(ring),-2097152,-2097152,4194304);
}
// Triangles of the ground in one square, finer in a patch, with walls down into the sea along its shores.
export function landGeometry(rings,x0,n0,size,cell,home,depth,[top,bottom]) {
  const near=cell===CELL&&patched(x0,n0,size)?patch:null;
  // Counted in the smallest cells of this square.
  const unit=near?DETAIL:cell,big=cell/unit,count=Math.round(size/unit);
  const pos=[],index=[],nodes=new Map(),wall=[],shade=[];
  const node=(i,j)=>{
    const key=j*4096+i;
    if(!nodes.has(key)){nodes.set(key,pos.length/3);pos.push(x0+i*unit-home.x,0,-(n0+j*unit)-home.z);}
    return nodes.get(key);
  };
  // How large the cells are at one place.
  const cellAt=(i,j)=>near&&overlaps(near,x0+(i+.5)*unit,n0+(j+.5)*unit,x0+(i+.5)*unit,n0+(j+.5)*unit)?1:big;
  const piece=(ring,i,j,s)=>{
    const x=x0+i*unit,n=n0+j*unit,edge=s*unit;
    for(const half of [1,-1]){
      const part=side(ring,1,-1,x-n,half);
      if(part.length<6||area(part)<.5)continue;
      const points=[];
      for(let k=0;k<part.length;k+=2)points.push(new THREE.Vector2(part[k]-x,part[k+1]-n));
      const at=pos.length/3;
      for(const p of points)pos.push(p.x+x-home.x,0,-(p.y+n)-home.z);
      const turned=THREE.ShapeUtils.isClockWise(points);
      for(const t of THREE.ShapeUtils.triangulateShape(turned?points.slice().reverse():points,[]))
        index.push(...t.map(v=>at+(turned?points.length-1-v:v)));
      for(let k=0;k<points.length;k++){
        const a=points[k],b=points[(k+1)%points.length],on=f=>Math.abs(f(a))<.01&&Math.abs(f(b))<.01;
        // The sides of the cell itself are no shore.
        if(on(p=>p.x)||on(p=>p.y)||on(p=>p.x-edge)||on(p=>p.y-edge)||on(p=>p.x-p.y))continue;
        const [l,r]=turned?[b,a]:[a,b],p=[l.x+x-home.x,-(l.y+n)-home.z],q=[r.x+x-home.x,-(r.y+n)-home.z];
        wall.push(p[0],-depth,p[1],q[0],-depth,q[1],q[0],0,q[1],p[0],-depth,p[1],q[0],0,q[1],p[0],0,p[1]);
        shade.push(...bottom,...bottom,...top,...bottom,...top,...top);
      }
    }
  };
  const quad=(a,b,s)=>{
    const p=node(a,b),q=node(a+s,b),r=node(a+s,b+s),t=node(a,b+s);
    index.push(p,q,r,p,r,t);
  };
  const fill=(ring,i,j,s)=>{
    const full=area(ring);
    if(ring.length<6||full<.5)return;
    if(full>(s*unit)**2*(1-1e-9)){
      if(s<big){
        for(let b=j;b<j+s;b++)for(let a=i;a<i+s;a++)quad(a,b,1);
        return;
      }
      for(let b=j;b<j+s;b+=big)for(let a=i;a<i+s;a+=big){
        const c=cellAt(a,b);
        for(let v=0;v<big;v+=c)for(let u=0;u<big;u+=c)quad(a+u,b+v,c);
      }
      return;
    }
    if(s<=cellAt(i,j))return piece(ring,i,j,s);
    const h=s/2;
    for(const right of [0,1]){
      const half=side(ring,1,0,x0+(i+h)*unit,right?1:-1);
      if(half.length>5)for(const up of [0,1])fill(side(half,0,1,n0+(j+h)*unit,up?1:-1),i+right*h,j+up*h,h);
    }
  };
  for(const ring of rings)fill(ring,0,0,count);
  const g=new THREE.BufferGeometry(),normal=new Int8Array(pos.length);
  for(let i=1;i<normal.length;i+=3)normal[i]=127;
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.BufferAttribute(normal,3,true));
  g.setIndex(index);
  g.userData.home=home;
  let shore=null;
  if(wall.length){
    shore=new THREE.BufferGeometry();
    shore.setAttribute('position',new THREE.Float32BufferAttribute(wall,3));
    shore.setAttribute('color',new THREE.Uint8BufferAttribute(shade,3,true));
    shore.computeVertexNormals();
    shore.userData.home=home;
  }
  return {ground:g,shore};
}

// A landmark in a patch stands level, whatever the ground does below it. Its
// heights count from `base`, metres above the sea. The shader adds the ground
// again, so take that off here.
export function standLevel(object,p,base) {
  const v=new THREE.Vector3();
  object.updateMatrixWorld(true);
  object.traverse(o=>{
    const pos=o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.position;
    if(!pos)return;
    const back=o.matrixWorld.clone().invert();
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
      v.y+=base-patchAt(p,v.x,v.z);
      v.applyMatrix4(back);
      pos.setXYZ(i,v.x,v.y,v.z);
    }
    o.geometry.computeBoundingSphere();
    o.geometry.boundingBox=null;
  });
  return object;
}
