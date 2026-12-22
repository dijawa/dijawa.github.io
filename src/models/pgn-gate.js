import * as THREE from 'three';

// Main gate on Jl. KH Zainul Arifin after street photos: white pillars, a green
// gate, a tensile canopy over the guard booth and the fence along the frontage.
// Local metres as in pgn.js; the opening in the pavement runs from x=36 to x=50.
const white=0xeeede7,green=0x1f7d5c,iron=0x24433b,asphalt=0x5a5d61,orange=0xd9482b,rock=0x77766f;
const canopyMaterial=new THREE.MeshStandardMaterial({color:0xe6dfcd,roughness:.85,side:THREE.DoubleSide});
export const gate={left:36,right:50,line:50.6,road:58.8};

// Arched membrane, higher at both open ends and pulled in along the edges.
const canopy={x:43.4,z:44,w:16.5,d:11};
function membrane(u,v) {
  return [canopy.x+u*canopy.w/2,4.6+3.5*(1-u*u)*(.8+.28*v*v)+.9*(1-u)/2,canopy.z+v*canopy.d/2*(1-.14*(1-u*u))];
}
let canopyShape;
function canopyGeometry() {
  if(canopyShape)return canopyShape;
  const position=[],index=[],n=16,m=8;
  for(let j=0;j<=m;j++) for(let i=0;i<=n;i++) position.push(...membrane(i/n*2-1,j/m*2-1));
  for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
    const a=j*(n+1)+i;
    index.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2);
  }
  canopyShape=new THREE.BufferGeometry();
  canopyShape.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  canopyShape.setIndex(index);
  canopyShape.computeVertexNormals();
  return canopyShape;
}

export function addGate(group,{box,pane,circle,clump}) {
  const {left,right,line,road}=gate;
  // A straight bar between two points.
  function bar(color,a,b,thick) {
    const [dx,dy,dz]=b.map((v,i)=>v-a[i]),flat=Math.hypot(dx,dz);
    box(color,...a.map((v,i)=>(v+b[i])/2),thick,thick,Math.hypot(flat,dy)+thick*.6,Math.atan2(dx,dz),-Math.atan2(dy,flat));
  }

  // Ground: the forecourt reaches the fence, then the driveway the road.
  box(0x92928c,5,1,48.45,172,.4,4.9);
  box(asphalt,(left+right)/2,1.02,(46+road)/2,right-left,.42,road-46);
  // The road surface rises a little as the camera moves away, so the stripes sit above it.
  for(let i=0;i<13;i++) box(0xe9e9e4,left+.9+i*1.02,1.46,road+1.5,.46,.08,2.7);
  // Kerbs in black and yellow beside the driveway, black and white further on.
  for(const [x,s] of [[left,-1],[right,1]]) {
    for(let i=0;i<7;i++) box(i%2?0x2c2e31:0xe0a432,x+s*.15,1.3,line+.9+i*1.02,.32,.42,1.02);
    for(let i=0;i<8;i++) box(i%2?0x2c2e31:0xeeeeea,x+s*(1+i),1.28,line+7.45-s*(1+i)*.045,1,.36,.32);
    box(0x8d5145,x+s*4.6,1.14,line+5.6,8.6,.2,3.1);
  }

  function pillar(x,z,size,height) {
    box(white,x,1.2+height/2,z,size,height,size);
    box(white,x,1.55,z,size+.24,.7,size+.24);
    box(white,x,1.2+height*.62,z,size+.12,.12,size+.12);
    box(white,x,1.2+height,z,size+.34,.2,size+.34);
    box(white,x,1.4+height,z,size*.72,.24,size*.72);
  }
  pillar(left-.1,line,1.25,4.1);
  pillar(right+.1,line,1.25,4.1);

  // Gate leaves: a frame with upright bars and an arched top.
  function leaf(x,z,yaw,width) {
    const at=(u,y)=>[x+Math.cos(yaw)*u,y,z-Math.sin(yaw)*u];
    const top=u=>3.6+.75*Math.sin(Math.PI*u/width);
    const n=Math.round(width/.36);
    for(let i=0;i<=n;i++) {
      const u=i/n*width;
      bar(green,at(u,1.35),at(u,top(u)),i%n?.06:.15);
      if(i) bar(green,at(u-width/n,top(u-width/n)),at(u,top(u)),.13);
    }
    for(const y of [1.45,2.5,3.45]) bar(green,at(0,y),at(width,y),.1);
  }
  leaf(left+.7,line,.12,5.4);
  leaf(right-.7,line,Math.PI/2+.35,5.2);
  // Small gate for people beside the left pillar.
  leaf(left-3.3,line,0,2.5);
  pillar(left-3.75,line,.75,2.9);

  // Fence: low wall, white posts and iron bars, with a hedge behind it.
  function fence(from,to) {
    const length=to-from,n=Math.round(length/4),step=length/n;
    box(white,(from+to)/2,1.55,line,length,.8,.4);
    for(const y of [2.15,3.35]) box(iron,(from+to)/2,y,line,length,.08,.08);
    for(let i=0;i<=n;i++) pillar(from+i*step,line,.62,2.45);
    for(let i=0;i<Math.round(length/.42);i++) box(iron,from+.2+i*.42,2.7,line,.055,1.55,.055);
    for(let i=0;i<length/1.5;i++) clump(i%2?0x3f6a30:0x557f3a,from+.8+i*1.5,1.85,line-1.15,1.75,1.35+.25*Math.sin(i*2.3),1.2,i);
  }
  // The gas station (tools/build_fuel.py) takes the west end.
  fence(-72.6,left-4.2);
  // Its ways in and out.
  for(const s of [-1,1]) box(asphalt,-82+s*5.9,1.02,61.4,5,.42,6);
  fence(right+.9,90);
  // Stone planters where the fence meets the driveway, with green handrails.
  for(const [x,s] of [[left-2.2,-1],[right+2.6,1]]) {
    box(rock,x+s*1.4,1.75,line+1.5,3.6,1.1,.7);
    box(white,x+s*1.4,2.36,line+1.5,3.8,.14,.9);
    for(const y of [2,2.6]) bar(green,[x-s*1.3,y,line+2.5],[x+s*5,y,line+2.5],.11);
    for(const u of [-1.3,1.8,5]) bar(green,[x+s*u,1.2,line+2.5],[x+s*u,2.6,line+2.5],.11);
  }

  // Canopy with its ribs, edge cables and posts.
  const roof=new THREE.Mesh(canopyGeometry(),canopyMaterial);
  roof.name='Tenda gerbang PGN';
  roof.castShadow=roof.receiveShadow=true;
  group.add(roof);
  for(const v of [-1,-.33,.33,1]) for(let i=0;i<10;i++) {
    const a=membrane(i/5-1,v),b=membrane((i+1)/5-1,v);
    a[1]-=.1;b[1]-=.1;
    bar(white,a,b,.15);
  }
  for(const u of [-1,1]) {
    for(const v of [-1,1]) {
      const p=membrane(u,v);
      bar(white,[p[0]+u*.35,1.2,p[2]],p,.3);
      box(rock,p[0]+u*.35,1.6,p[2],.9,.9,.9);
    }
    bar(white,membrane(u,-1),membrane(u,1),.14);
  }

  // Island with the guard booth, one barrier for each direction.
  const bx=43,bz=43.5;
  box(0xb9b8b0,bx,1.3,bz,2.7,.3,9.4);
  for(const s of [-1,1]) for(let i=0;i<9;i++) box(i%2?0x2c2e31:0xe0a432,bx+s*1.38,1.32,bz-4.18+i*1.045,.16,.34,1.045);
  box(rock,bx,1.95,bz,2.1,1.1,3);
  pane(0x2f4c60,bx,3.05,bz,1.95,1.2,2.85);
  for(const dx of [-1,1]) for(const dz of [-1.42,0,1.42]) box(white,bx+dx,3.05,bz+dz,.13,1.25,.13);
  box(white,bx,3.78,bz,2.9,.24,3.9);
  for(const [s,z,up] of [[1,bz-3.3,.12],[-1,bz+3.2,1.15]]) {
    box(0xe7b52c,bx+s*.8,2,z,.5,1.4,.5);
    box(0x24415f,bx+s*.8,2.8,z,.56,.24,.56);
    for(let i=0;i<8;i++) {
      const point=t=>[bx+s*(1+t*Math.cos(up)),2.5+t*Math.sin(up),z];
      bar(i%2?0xd23a2c:0xf4f3ee,point(i*.62),point((i+1)*.62),.1);
    }
    // Ticket machine before the barrier.
    box(0x2b3035,bx+s*.85,2,z+s*1.7,.45,1.3,.5);
    box(0xe7b52c,bx+s*.85,2.5,z+s*1.7,.47,.25,.52);
  }

  // Guard office inside the fence, left of the canopy: stone walls under two
  // white roof slabs, with its door and windows facing the driveway.
  const ox=28.2,oz=43.9;
  box(rock,ox,2.6,oz,4.6,2.9,6.6);
  pane(0x2f4c60,ox+2.35,3,oz+1.1,.12,1.3,3);
  pane(0x2f4c60,ox,3,oz-3.35,2.6,1.3,.12);
  box(white,ox+2.35,2.5,oz-1.9,.12,2.5,.95);
  box(0xb9b8b0,ox+2.9,1.28,oz,1.3,.24,6.8);
  box(white,ox+.2,4.2,oz,6.2,.32,8.4);
  box(white,ox-.4,4.7,oz-.6,3.6,.75,5);
  box(white,ox-.4,5.15,oz-.6,4.3,.18,5.7);
  // Covered parking right of the gate.
  box(0x4a5257,75.5,4.1,43.9,26,.2,5.4);
  for(let i=0;i<6;i++) for(const dz of [-2.3,2.3]) box(white,63.2+i*4.9,2.6,43.9+dz,.14,3,.14);
  [0x20242a,0xd8d8d4,0x20242a,0x4a4f57,0x20242a,0x8d9298].forEach((color,i)=>{
    const x=65+i*3.7+(i>3?1.5:0);
    box(color,x,1.85,43.9,1.86,.95,4.4);
    box(0x17283b,x,2.47,43.8,1.7,.55,2.6);
    box(color,x,2.79,43.8,1.62,.13,2.1);
  });

  // Water-filled barriers and the blue signs at the entrance.
  for(const [x,z] of [[left+1.5,line+1.5],[left+2.9,line+1.7],[42.4,line+1.2],[43.9,line+2.2],[right-1.6,line+1.5]]) {
    box(orange,x,1.5,z,1.25,.55,.62);
    box(orange,x,2,z,1.1,.5,.36);
  }
  box(0xd9dad6,45.2,2.1,line+3.1,.1,1.8,.1);
  box(0x1d62ae,45.2,2.75,line+3.16,1.35,.95,.08);
  bar(0xffffff,[44.85,2.8,line+3.23],[45.55,2.8,line+3.23],.09);
  for(const s of [-1,1]) bar(0xffffff,[44.85,2.8,line+3.23],[45.1,2.8+s*.2,line+3.23],.08);
  box(0x1d62ae,left-.1,2.7,line+.68,.85,.7,.08);

  // Shade trees and low palms between the fence and the pavement.
  [[-68,53.4],[-44,53],[-14,53.6],[-1,53],[12,53.4],[25,53],[60,52.8],[71,53.2],[83,52.6]].forEach(([x,z],i)=>{
    const h=5.2+.9*Math.sin(i*2.1);
    circle(0x5d4a3a,x,h/2+.6,z,.75,h);
    for(let j=0;j<9;j++) {
      const t=j*2.4+i,r=j?1.9:0;
      clump([0x47702f,0x5b8a3c,0x3c6229][(i+j)%3],x+r*Math.cos(t),h+1.4+1.3*Math.sin(j*1.7),z+r*.75*Math.sin(t),3.7,2.7,3.3,t);
    }
  });
  for(const [x,z] of [[29.5,53.8],[21,54],[55.5,53.4]]) {
    circle(0x6a5a43,x,1.5,z,.4,1.2);
    for(let j=0;j<8;j++) {
      const t=j*Math.PI/4+x;
      clump(j%2?0x6d9a45:0x83ac52,x+1.1*Math.sin(t),2.5,z+1.1*Math.cos(t),.5,.36,2.7,t,.42);
    }
  }
}
