import * as THREE from 'three';
import { KIND, covers, kindAt } from './cover.js';

// How far up the sand the water stands, in the heights of the slope below. At
// the lowest water of the day, and without data, the sea is where it was built.
const LOW=-4.72,water={uLevel:{value:LOW}};
export const seaLevel=metres=>{water.uLevel.value=LOW+Math.min(2.8,Math.max(0,metres));};

// Beaches: the land ends in a wall down to the sea bed. This lays a slope of
// sand over it that runs out below the water, wider here and narrower there, or
// mud where mangroves and fish ponds reach the sea. Ports keep their quays, and
// Ancol has a beach of its own. The width and the colour are estimates.
const SQUARE=6144, STEP=18;
const quays=[[-14000,3500,14500,16000],...[[112.73,-7.195,4000],[112.655,-7.16,2500],[110.425,-6.945,2600],[106,-5.93,1800],[106.02,-5.99,3000],[108.573,-6.715,1000],
  [109,-7.74,1500],[114.4,-8.14,900],[113.215,-7.735,900]].map(([lon,lat,r])=>{
  const x=(lon-106.83514670871315)*110672.82753326274,n=(lat+6.181184035345233)*110540;
  return [x-r,n-r,x+r,n+r];
})];
const quay=(x,n)=>quays.some(([w,s,e,t])=>x>w&&x<e&&n>s&&n<t);
const within=(r,x,n)=>{
  let odd=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>n)!==(r[j+1]>n)&&x<(r[j]-r[i])*(n-r[i+1])/(r[j+1]-r[i+1])+r[i])odd=!odd;
  return odd;
};

// Rivers of the map tiles in use, so that their water, not sand, goes down
// to the sea at a mouth.
const rivers=new Map(),changes=new Map();
let look=()=>{};
export function addMouths(id,bounds,water) {
  if(!water.length)return ()=>{};
  const boxed=water.map(ring=>{
    const box=[Infinity,Infinity,-Infinity,-Infinity];
    for(let i=0;i<ring.length;i+=2){
      box[0]=Math.min(box[0],ring[i]);box[1]=Math.min(box[1],ring[i+1]);box[2]=Math.max(box[2],ring[i]);box[3]=Math.max(box[3],ring[i+1]);
    }
    return {ring,box};
  });
  rivers.set(id,boxed);
  const [w,s,e,n]=bounds.map(v=>Math.floor(v/SQUARE));
  for(let i=w;i<=e;i++)for(let j=s;j<=n;j++)changes.set(i+','+j,(changes.get(i+','+j)??0)+1);
  look();
  return ()=>{rivers.delete(id);};
}

// The edges of all outlines by the square they pass through.
export function coastSquares(rings) {
  const squares=new Map();
  const all=rings.map(ring=>{
    let area=0;
    const box=[Infinity,Infinity,-Infinity,-Infinity],n=ring.length;
    for(let i=0;i<n;i+=2){
      const j=(i+2)%n;
      area+=ring[i]*ring[j+1]-ring[j]*ring[i+1];
      box[0]=Math.min(box[0],ring[i]);box[1]=Math.min(box[1],ring[i+1]);box[2]=Math.max(box[2],ring[i]);box[3]=Math.max(box[3],ring[i+1]);
    }
    return {ring,box,out:area>0?1:-1};
  });
  all.forEach(({ring},which)=>{for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,x=ring[i],n=ring[i+1],dx=ring[j]-x,dn=ring[j+1]-n,steps=Math.ceil(Math.hypot(dx,dn)/1000)||1;
    let last;
    for(let k=0;k<=steps;k++){
      const key=Math.floor((x+dx*k/steps)/SQUARE)+','+Math.floor((n+dn*k/steps)/SQUARE);
      if(key===last)continue;
      last=key;
      if(!squares.has(key))squares.set(key,new Set());
      squares.get(key).add(which*1e6+i/2);
    }
  }});
  return {all,squares};
}

// A place on the outline some metres before or after a point on edge i.
function walk(ring,i,t,by) {
  const n=ring.length;
  for(let guard=0;guard<40;guard++){
    const j=(i+2)%n,dx=ring[j]-ring[i],dn=ring[j+1]-ring[i+1],length=Math.hypot(dx,dn),at=t*length+by;
    if(at>=0&&at<=length||!length&&guard>38)return [ring[i]+dx*(length?at/length:0),ring[i+1]+dn*(length?at/length:0)];
    if(at<0){by=at;i=(i-2+n)%n;t=1;}
    else{by=at-length;i=j;t=0;}
  }
  return [ring[i],ring[i+1]];
}
const wave=(x,n)=>.5+.25*Math.sin(x*.011+n*.007)+.25*Math.sin(n*.019-x*.023);
const river=[0x0c4058,0x0b3d56,0x0a3a54],sand=[0xd9c08d,0xc9ae7a,0x9c8860],south=[0xb3a488,0x998a6f,0x75695a],mud=[0x8f8566,0x7b7053,0x5d573f],shallow=0x3f7f83,deep=0x0b485f;

// Vertices above -1 follow the ground, those below count from the sea, which
// lies at -5 (see RELIEF_SKIRT in relief.js).
export function beachGeometry({all,squares},key,kind=()=>0) {
  const [cx,cn]=key.split(',').map(Number),ox=(cx+.5)*SQUARE,on=(cn+.5)*SQUARE,pos=[],colors=[],index=[],color=new THREE.Color();
  const near=all.filter(({box:b})=>b[0]<ox+SQUARE&&b[2]>ox-SQUARE&&b[1]<on+SQUARE&&b[3]>on-SQUARE);
  const wet=[...rivers.values()].flat().filter(({box:b})=>b[0]<ox+SQUARE&&b[2]>ox-SQUARE&&b[1]<on+SQUARE&&b[3]>on-SQUARE);
  const mouth=(x,n)=>wet.some(({ring,box:b})=>x>b[0]&&x<b[2]&&n>b[1]&&n<b[3]&&within(ring,x,n));
  const cross=({ring,out},i,t)=>{
    const [x,n]=walk(ring,i,t,0),a=walk(ring,i,t,-26),b=walk(ring,i,t,26),dx=b[0]-a[0],dn=b[1]-a[1],length=Math.hypot(dx,dn);
    if(length<8)return null;
    const u=dn/length*out,v=-dx/length*out;
    // The other side of a border between two regions is no sea.
    if(quay(x,n)||near.some(l=>within(l.ring,x+u*34,n+v*34)))return null;
    const inland=kind(x-u*40,n-v*40),muddy=inland===KIND.mangrove||inland===KIND.pond||inland===KIND.salt;
    const open=[6,24,44].some(d=>mouth(x-u*d,n-v*d)),tone=open?river:muddy?mud:v<-.3&&n<-95000?south:sand,wide=(muddy?6:11)+wave(x,n)*(muddy?7:16);
    const start=pos.length/3;
    for(const [off,y,c] of [[-3-wave(n*2.3,x*2.3)*(muddy?4:14),.72,tone[0]],[0,.8,tone[0]],[wide*.55,-2.6,tone[1]],[wide,-4.72,tone[2]],[wide+5,-4.9,shallow],[wide+21,-5.3,deep]]){
      pos.push(x+u*off-ox,y,-(n+v*off)+on);
      color.setHex(c);
      colors.push(color.r,color.g,color.b);
    }
    return start;
  };
  for(const id of squares.get(key)??[]){
    const land=all[Math.floor(id/1e6)],{ring,out}=land,i=id%1e6*2,j=(i+2)%ring.length;
    const dx=ring[j]-ring[i],dn=ring[j+1]-ring[i+1],steps=Math.max(1,Math.ceil(Math.hypot(dx,dn)/STEP));
    let last=null,at=-2;
    for(let k=0;k<steps;k++){
      const mx=ring[i]+dx*(k+.5)/steps,mn=ring[i+1]+dn*(k+.5)/steps;
      if(Math.floor(mx/SQUARE)!==cx||Math.floor(mn/SQUARE)!==cn)continue;
      if(at!==k)last=cross(land,i,k/steps);
      const next=cross(land,i,(k+1)/steps);
      if(last!==null&&next!==null)for(let v=0;v<5;v++){
        const [a,b,c,d]=[last+v,last+v+1,next+v,next+v+1];
        if(out>0)index.push(a,b,c,c,b,d);
        else index.push(a,c,b,c,d,b);
      }
      last=next;at=k+1;
    }
  }
  if(!index.length)return null;
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return {geo,at:[ox,0,-on]};
}

// `changed` asks for a new picture, also while the camera stands still.
export function addBeaches(rings,viewport,world,changed) {
  look=changed;
  const coast=coastSquares(rings),material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  material.defines={RELIEF_SKIRT:''};
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,water);
    s.vertexShader='varying float vSlope;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSlope=position.y;');
    s.fragmentShader='uniform float uLevel;varying float vSlope;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(uLevel>-4.7){
        float deep=uLevel-vSlope,px=fwidth(vSlope)+.02;
        diffuseColor.rgb*=1.-.28*(1.-smoothstep(0.,.7,-deep));
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.21,.23),vec3(.003,.063,.114),smoothstep(0.,2.6,deep)),smoothstep(-px,px,deep)*step(vSlope,-.9));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.8,.8),(1.-smoothstep(.05,.09+px,abs(deep)))*.6);
      }`);
  };
  material.customProgramCacheKey=()=>'pantai';
  for(const key of coast.squares.keys()){
    const [x,n]=key.split(',').map(v=>v*SQUARE),bounds=[x,n,x+SQUARE,n+SQUARE];
    const box=new THREE.Box3(new THREE.Vector3(x-60,-6,-n-SQUARE-60),new THREE.Vector3(x+SQUARE+60,2,-n+60));
    viewport.add(world,box,mode=>{
      const made=beachGeometry(coast,key,mode%2===0?kindAt:undefined),mesh=new THREE.Mesh(made?.geo??new THREE.BufferGeometry(),material);
      if(made)mesh.position.set(...made.at);
      mesh.receiveShadow=true;
      mesh.visible=!!made;
      return mesh;
    },{level:view=>view.height>(view.eco?4500:9000)?0:(covers(bounds)?2:1)+2*(changes.get(key)??0)});
  }
}
