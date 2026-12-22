import * as THREE from 'three';
import { G } from '../shaders.js';
import { pgnSign } from './pgn-sign.js';
import { addGate } from './pgn-gate.js';

// Pusat tapak di data DKI (X timur, Z selatan). Titik pertama menjadi asal model.
const sites = [
  [-2222.5,-2372], [-2183,-2416.5], [-2220.5,-2414],
  [-2148.5,-2375.5], [-2161.5,-2421.5], [-2275.5,-2366]
];
const bounds = new THREE.Box3(new THREE.Vector3(-2320,0,-2450),new THREE.Vector3(-2118,64,-2300));

export function replacePgnBlocks(tile) {
  const [x0,y0,x1,y1] = tile.bounds;
  if (x1 < bounds.min.x || x0 > bounds.max.x || -y0 < bounds.min.z || -y1 > bounds.max.z) return;
  const remove = new Set();
  const {blocks,x,y} = tile;
  for (let i=0; i<blocks.length; i+=6) {
    const east=x+blocks[i]/2, south=-y-blocks[i+1]/2;
    if (sites.some(([a,b])=>a===east && b===south)) remove.add(i);
  }
  if (!remove.size) return;
  tile.blocks=blocks.filter((_,i)=>!remove.has(i-i%6));
  tile.count-=remove.size;
}

export function addPgn(viewport, tall) {
  viewport.add(tall, bounds, buildCampus, {scaled:true, level:view=>view.height>2400 ? 2 : 1,
    pick:{name:'PGN Pusat',kind:'office',x:-2219,z:-2377.5,w:95,d:66,h:50}});
}

const stone=0xd6d3cb, silver=0xa2adba, trim=0x364654, ink=0x17283b;
const cube=new THREE.BoxGeometry(), drum=new THREE.CylinderGeometry(.5,.5,1,40);
const leaf=new THREE.IcosahedronGeometry(.5,0);
// Gable along local z, and a pyramid, both one unit wide and high from y=0.
const gable=new THREE.ExtrudeGeometry(new THREE.Shape([[-.5,0],[.5,0],[0,1]].map(p=>new THREE.Vector2(...p))),
  {depth:1,bevelEnabled:false}).translate(0,0,-.5);
const spire=new THREE.CylinderGeometry(0,Math.SQRT1_2,1,4,1,false,Math.PI/4).translate(0,.5,0);
const solid=new THREE.MeshStandardMaterial({roughness:.8});
const glass=new THREE.MeshStandardMaterial({roughness:.26,metalness:.23});
// Koordinat lokal menjaga pola panel dan lampu tetap sama ketika kamera berpindah.
function finish(material, fragment) {
  material.customProgramCacheKey=()=>fragment;
  material.onBeforeCompile=shader=>{
    shader.uniforms.uNight=G.uNight;
    shader.vertexShader='varying vec3 vSite;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vSite=(instanceMatrix*vec4(transformed,1.)).xyz;
    `);
    shader.fragmentShader='uniform float uNight; varying vec3 vSite;\n'+shader.fragmentShader.replace(
      '#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+fragment);
  };
}
// Reflecting panes with lit rooms at night. Floors start at a given height.
export function glazing(floor,base,split){
  const material=glass.clone();
  finish(material,`
    float u=vSite.x+vSite.z;
    diffuseColor.rgb*=1.-.45*smoothstep(.44,.49,abs(fract(u/${split.toFixed(2)})-.5));
    float sky=1.-abs(dot(normal,normalize(vViewPosition)));
    totalEmissiveRadiance+=diffuseColor.rgb*(.34+.48*sky+.12*sin(u*.13+vSite.y*.07))*(1.-uNight);
    vec2 room=floor(vec2(u/4.6,(vSite.y-${base.toFixed(1)})/${floor.toFixed(1)}));
    float lamp=fract(sin(dot(room,vec2(11.73,57.32)))*2145.72);
    totalEmissiveRadiance+=vec3(.77,.58,.36)*smoothstep(.5,.84,lamp)*uNight;
  `);
  return material;
}
finish(glass,`
  float u=vSite.x+vSite.z;
  float sky=1.-abs(dot(normal,normalize(vViewPosition)));
  float sheen=.36+.48*sky+.11*sin(u*.31+vSite.y*.22)+.06*cos(u*.89);
  totalEmissiveRadiance+=diffuseColor.rgb*sheen*(1.-uNight);
  vec2 room=floor(vec2(u/3.3,(vSite.y-9.)/4.15));
  float lamp=fract(sin(dot(room,vec2(11.73,57.32)))*2145.72);
  totalEmissiveRadiance+=vec3(.77,.54,.31)*smoothstep(.55,.84,lamp)*uNight;
`);
finish(solid,`
  if (diffuseColor.r>.45 && abs(normal.y)<.99) {
    vec2 panel=vec2(vSite.x+vSite.z,vSite.y)/1.38;
    vec2 edge=abs(fract(panel)-.5);
    float seam=max(edge.x,edge.y);
    diffuseColor.rgb*=1.-.12*smoothstep(.46,.5,seam);
    totalEmissiveRadiance+=diffuseColor.rgb*.085*(1.-uNight);
  }
`);

function buildCampus(mode) {
  const group=new THREE.Group(), batches=new Map(), part=new THREE.Object3D();
  group.name='PGN Pusat';
  group.position.set(sites[0][0],0,sites[0][1]);
  group.rotation.y=.091;
  const far=mode===2;
  // Satu draw call per pasangan geometri dan material. Hanya matriks instans milik petak.
  function place(shape,mat,color,x,y,z,w,h,d,yaw=0,tilt=0) {
    const key=shape.id+','+mat.id;
    if (!batches.has(key)) batches.set(key,{shape,mat,parts:[]});
    part.position.set(x,y,z);
    part.scale.set(w,h,d);
    part.rotation.set(tilt,yaw,0,'YXZ');
    part.updateMatrix();
    batches.get(key).parts.push([part.matrix.clone(),color]);
  }
  const box=(...args)=>place(cube,solid,...args);
  const pane=(...args)=>place(cube,glass,...args);
  const circle=(color,x,y,z,d,h)=>place(drum,solid,color,x,y,z,d,h,d);
  // Fasad lokal: u sepanjang dinding, v keluar dari dinding.
  function sides(x,z,w,d,draw) {
    for (let i=0;i<4;i++) {
      const a=i*Math.PI/2, c=Math.cos(a), s=Math.sin(a);
      const depth=(i%2?w:d)/2;
      const wall=(color,u,y,v,width,height,thick,glazed=false,tilt=0)=>
        (glazed?pane:box)(color,x+c*u+s*(depth+v),y,z-s*u+c*(depth+v),width,height,thick,a,tilt);
      draw(wall,i%2?d:w,i);
    }
  }

  function tower(x,z,w,d,secondary) {
    const base=9, floor=4.15, top=base+8*floor;
    box(trim,x,4.9,z,w-3,8.2,d-3);
    pane(0x345884,x,(base+top)/2,z,w-1,top-base,d-1);
    box(stone,x,base-.5,z,w+1,1.6,d+1);
    box(stone,x,top+.6,z,w+.85,1.35,d+.85);
    box(ink,x,top+2,z,w-.3,1.9,d-.3);
    box(stone,x,top+3.1,z,w+.4,.52,d+.4);
    sides(x,z,w,d,(wall,len,side)=>{
      const bays=side%2?5:3, span=(len-1.1)/bays;
      for(let j=0;j<=bays;j++) {
        const u=-len/2+.55+j*span;
        wall(stone,u,25.6,0,1.16,33.6,1.08);
        if (far) continue;
        wall(stone,u,5.5,0,1.55,6.5,1.6);
        wall(trim,u,1.8,0,1.58,1.7,1.62);
        if(j<bays) wall(stone,u+span/2,5.2,0,1.1,7,1.25);
      }
      const clad=secondary && side===0;
      if (clad) wall(0xc5cdd4,span,25.7,.12,span,33.7,.75);
      if (far) return;
      for(let j=0;j<(clad?bays-1:bays);j++) {
        const u=(j-(bays-1)/2)*span;
        const divisions=Math.round(span/1.58);
        for(let k=0;k<8;k++) {
          const y=base+(k+.5)*floor;
          const tint=[0x305588,0x396699,0x436fa4,0x325987][(k*3+j+side)%4];
          wall(tint,u,y,-.22,span-.86,floor-.16,.51,true);
          wall(ink,u,y+floor/2,.06,span-.9,.28,.28);
          for(const dy of [-.82,.64]) wall(trim,u,y+dy,.08,span-.9,.078,.11);
        }
        for(let k=1;k<divisions;k++)
          wall(trim,u+span*(k/divisions-.5),25.75,.09,.095,33,.13);
      }
      const openings=secondary?19:9;
      for(let k=0;k<=openings;k++)
        wall(silver,(len-1)*(k/openings-.5),top+2,0,secondary?.23:.62,1.82,.54);
      wall(trim,0,top+3.45,0,len+.55,.18,.68);
      wall(stone,0,top+3.81,-.37,len,.71,.41);
    });
    if (far) return;
    // Kanopi lobi, kisi atap, panel surya dan unit pendingin.
    box(stone,x-3,5.45,z+d/2+2,14,.65,5.6);
    box(secondary?0x1760a4:trim,x-3,5.33,z+d/2+4.85,14,.4,.18);
    for(const dx of [-9,3]) box(silver,x+dx,3,z+d/2+4,.58,5,.58);
    const roof=top+3.5;
    box(silver,x-3,roof+1,z-6,w-11,2.1,d-16);
    box(stone,x-3,roof+2.15,z-6,w-10,.25,d-15);
    if (!secondary) {
      for(let row=0;row<8;row++) for(let col=0;col<5;col++)
        box(0x233e5d,x-5+2.37*col,roof+2.55,z-15+row*2.79,2.22,.19,2.55,0,-.14);
    } else {
      for(let j=-7;j<=7;j++) box(silver,x+j*1.12,roof+1.1,z+15,.78,2.45,.45);
      box(trim,x+4,roof+6,z-8,.15,12,.15);
      const logo=pgnSign(7.1);
      logo.position.set(x+(w-1.1)/3,37,z+d/2+.49);
      group.add(logo);
    }
    for(let j=0;j<4;j++) {
      box(silver,x+8,roof+.8,z-12+5*j,3.6,1.6,4.4);
      circle(trim,x+8,roof+1.67,z-12+5*j,2.5,.16);
    }
  }

  function garage(x,z,w,d,levels) {
    box(trim,x,levels*1.6,z,w-1,levels*3.2,d-1);
    for(let i=1;i<=levels;i++) box(i===levels?0xbbbbaf:silver,x,i*3.2,z,w,.98,d);
    if(far) return;
    sides(x,z,w,d,(wall,len)=>{
      for(let i=0;i<=Math.floor(len/6);i++)
        wall(stone,(len-1)*(i/Math.floor(len/6)-.5),levels*1.6,-.4,.84,levels*3.2,1);
      for(let i=1;i<levels;i++) wall(silver,0,i*3.2+1,-.15,len,.15,.22);
    });
    box(stone,x,levels*3.2+2,z-4,12,3.4,7);
  }

  // A roof with its ridge along x. The white ends sit just outside the tiles.
  function ridgeRoof(tile,ends,x,y,z,length,span,rise) {
    place(gable,solid,tile,x,y,z,span,rise,length,Math.PI/2);
    if(!far) place(gable,solid,ends,x,y,z,span*.84,rise*.84,length+.12,Math.PI/2);
  }

  // Gedung C: four floors behind sloping skirts of brown tiles, a red tiled
  // roof and a white entrance bay under a steep gable.
  function gedungC() {
    const x=-53.3,z=1.2,w=54.5,d=20.5,floor=3.6,eaves=4*floor;
    const white=0xe9e8e0,tiles=0x6b4032,red=0x942a20;
    box(white,x,eaves/2+.4,z,w-2.4,eaves,d-2.4);
    ridgeRoof(red,white,x,eaves+.5,z,w+1.6,d+2.6,4.4);
    box(white,x,eaves+.42,z,w+1.2,.4,d+2.2);
    sides(x,z,w,d,(wall,len)=>{
      for(let k=1;k<4;k++) wall(tiles,0,k*floor+.2,.2,len+.7,2.15,.22,false,-.36);
      if(far) return;
      const bays=Math.round(len/4.5),step=len/bays;
      for(let k=0;k<4;k++) for(let j=0;j<bays;j++) {
        const u=(j+.5)*step-len/2;
        wall(0x26384c,u,k*floor+(k?2.35:1.75),-1.12,step-.5,k?1.75:2.2,.2,true);
        wall(white,u,k*floor+(k?2.35:1.75),-1,.13,k?1.75:2.2,.16);
        // Air conditioners below the windows.
        if((j*5+k*3)%4===0&&k) wall(0xd5d8d5,u+step*.27,k*floor+1.62,-.72,.95,.62,.5);
      }
      for(let j=0;j<=bays;j++) wall(white,j*step-len/2,eaves/2+.4,-.75,.5,eaves,.9);
      // Seams of the tiled skirts.
      for(let k=1;k<4;k++) for(const dy of [-.62,-.1,.42]) wall(0x54301f,0,k*floor+.2+dy,.36-dy*.36,len+.72,.06,.1);
    });
    const front=z+d/2,bay=9;
    box(white,x,eaves/2+.4,front+.3,bay,eaves,2.6);
    place(gable,solid,red,x,eaves-.35,front-4.2,bay+3.6,6.9,12.4);
    place(gable,solid,white,x,eaves-.35,front-4,bay+2.6,6.1,12.4);
    if(far) return;
    for(const dx of [-3.75,3.75]) for(let k=0;k<4;k++) pane(0x4d7ea6,x+dx,k*floor+2.1,front+1.62,.95,2.7,.14);
    pane(0x4d7ea6,x,13.3,front+1.62,5.9,2,.14);
    pane(0x31536f,x,5.6,front+1.62,5.9,1.8,.14);
    for(const dx of [-1.5,0,1.5]) box(white,x+dx,13.3,front+1.7,.13,2,.16);
    const logo=pgnSign(5.4);
    logo.position.set(x,9.4,front+1.61);
    group.add(logo);
    // Porch.
    place(gable,solid,red,x,4.1,front+3.4,7.6,2.7,4.6);
    place(gable,solid,white,x,4.1,front+3.5,6.7,2.2,4.6);
    for(const dx of [-2.9,2.9]) box(white,x+dx,2.5,front+5.3,.4,3.4,.4);
    pane(0x22313f,x,2.4,front+1.62,4.6,3.2,.14);
    box(silver,x+8.6,8.8,front+7.2,.16,15.6,.16);
    box(0xc8242b,x+9.75,15.9,front+7.2,2.3,.75,.08);
    box(0xf6f4e7,x+9.75,15.15,front+7.2,2.3,.75,.08);
    // The two conifers beside the entrance.
    for(const dx of [-12.5,12.5]) {
      circle(0x5b4634,x+dx,2.6,front+4.4,.4,3.6);
      for(let j=0;j<6;j++) place(leaf,solid,j%2?0x3c5c37:0x486b3d,x+dx,3.4+j*1.45,front+4.4,4.1-j*.6,2.5,4.1-j*.6,j);
    }
  }

  // Gedung A: five grey floors with glass steps on the roof, behind the old
  // white two-storey house with its blue tiles, brown windows and porch.
  function gedungA() {
    const x=74,z=-4.6,w=30,d=37.4,floor=3.75,top=5*floor;
    const grey=0xc6cac8,cornice=0xd9dcd8;
    box(grey,x,top/2+.4,z,w-1.2,top,d-1.2);
    box(cornice,x,top+.55,z,w+1.6,.8,d+1.6);
    box(cornice,x,top-3.1,z,w+.5,.35,d+.5);
    const steps=[[23,22,3.3],[18,17,3],[12.5,12,2.8]];
    let y=top+.95;
    for(const [a,b,h] of steps) {
      pane(0x4f87b3,x,y+h/2,z+4,a,h,b);
      box(cornice,x,y+h,z+4,a+.35,.24,b+.35);
      if(!far) sides(x,z+4,a,b,(wall,len)=>{
        const n=Math.round(len/2.1);
        for(let j=0;j<=n;j++) wall(silver,(j/n-.5)*len,y+h/2,.02,.1,h,.12);
        wall(silver,0,y+h/2,.02,len,.08,.12);
      });
      y+=h;
    }
    place(spire,glass,0x5f98c2,x,y+.1,z+4,9.5,4.8,9.5);
    if(!far) {
      box(trim,x,y+7,z+4,.12,6,.12);
      sides(x,z,w,d,(wall,len,side)=>{
        const bays=side%2?8:6,step=len/bays;
        for(let j=0;j<=bays;j++) wall(cornice,j*step-len/2,top/2+.4,-.35,.85,top,.95);
        for(let j=0;j<bays;j++) for(let k=0;k<5;k++) {
          const u=(j+.5)*step-len/2,h=k*floor+2.35;
          wall([0x2f4d6d,0x365a7e,0x2a4562][(j+2*k+side)%3],u,h,-.52,step-1,2.5,.2,true);
          wall(trim,u,h+.5,-.4,step-1,.1,.12);
          wall(trim,u,h,-.4,.1,2.5,.12);
        }
      });
      for(let j=0;j<3;j++) box(silver,x-9+j*9,top+1.7,z-15,4.4,1.7,3);
    }

    const hz=21.8,hw=27.5,hd=12.6,white=0xf1f1ec,wood=0x7a4028,maroon=0x74332c,blue=0x42627a;
    const front=hz+hd/2,eaves=8.3;
    box(white,x,eaves/2+.4,hz,hw,eaves,hd);
    box(maroon,x,eaves+.45,hz,hw+2.9,.34,hd+2.9);
    ridgeRoof(blue,white,x,eaves+.6,hz,hw+2.4,hd+2.6,5);
    // Cross gable above the porch.
    place(gable,solid,maroon,x+5.5,eaves+.35,hz+3.6,9.2,4.5,hd-1);
    place(gable,solid,blue,x+5.5,eaves+.75,hz+3.5,9.2,4.5,hd-1);
    place(gable,solid,white,x+5.5,eaves+.35,hz+3.7,7.4,3.5,hd-1);
    if(far) return;
    box(white,x,4.55,hz,hw+.35,.28,hd+.35);
    for(const sx of [-1,1]) for(const sz of [-1,1]) box(white,x+sx*hw/2,eaves/2+.4,hz+sz*hd/2,.9,eaves,.9);
    sides(x,hz,hw,hd,(wall,len,side)=>{
      if(side===2) return;
      const n=side?3:8;
      for(let j=0;j<n;j++) {
        const u=((j+.5)/n-.5)*(len-1.6);
        for(const [y,h] of [[2.4,3],[6.7,2.7]]) {
          wall(wood,u,y,0,1.65,h,.2);
          wall(0x2b3b49,u,y,.06,1.35,h-.3,.18,true);
          wall(wood,u,y,.12,.1,h-.3,.14);
          wall(wood,u,y+.25,.12,1.35,.1,.14);
        }
        wall(white,u,5.15,.1,1.95,.16,.4);
      }
      // Rafters under the eaves.
      for(let j=0;j<=n*2;j++) wall(maroon,(j/n/2-.5)*len,eaves+.12,.75,.18,.3,1.5);
    });
    wallVent(x+5.5,eaves+1.5,hz+3.7+(hd-1)/2);
    // Porch for cars, with a balustrade on its flat roof.
    const px=x+5.5,pz=front+3.1;
    box(white,px,4.75,pz,11.4,.6,6.4);
    for(const dx of [-5.1,5.1]) for(const dz of [2.6,-2.2]) box(white,px+dx,2.5,pz+dz,.75,4,.75);
    box(white,px,6,pz+3,11.4,.2,.34);
    for(const dx of [-5.55,5.55]) box(white,px+dx,6,pz,.34,.2,6.3);
    for(let j=0;j<=18;j++) box(white,px-5.5+j*11/18,5.5,pz+3,.2,.9,.2);
    for(let j=0;j<10;j++) for(const dx of [-5.55,5.55]) box(white,px+dx,5.5,pz-2.8+j*.62,.2,.9,.2);
    pane(0x22313f,px,2.5,front+.12,4.4,3.4,.12);
    // Planting and the striped kerb in front.
    for(const [a,n] of [[-10,8],[-3.6,4],[12.7,2]]) for(let j=0;j<n;j++)
      place(leaf,solid,j%2?0x4a7034:0x5f8640,x+a+j-n/2,1.7,front+1.3,1.7,1.3,1.6,j);
    for(let j=0;j<12;j++) box(j%2?0x30343a:0xeeeeea,x-14+j,1.35,front+3,1,.32,.4);
  }
  function wallVent(x,y,z) {
    for(const dx of [-.8,0,.8]) box(0x74332c,x+dx,y,z,.42,1.3-Math.abs(dx)*.4,.2);
  }

  function forecourt() {
    box(0x92928c,5,1,-5,172,.4,102);
    // Petak parkir di sisi barat dan taman di sepanjang jalan masuk.
    const paint=[0x333b46,0xc6c9cb,0x742e27,0x374454,0xdddacf];
    for(let i=0;i<22;i++){
      const px=-78+i*2.7;
      box(stone,px,1.24,32,.12,.06,5.2);
      if((i*7)%11<4 || i===21) continue;
      const color=paint[i%paint.length];
      box(color,px+1.35,1.81,32,1.86,.95,4.25);
      box(ink,px+1.35,2.43,32,1.7,.55,2.6);
      box(color,px+1.35,2.75,32,1.65,.13,2.14);
    }
    for(const [a,b,n] of [[-8,24,8],[7,24,7],[41,-17,9],[-39,15,18]]) {
      box(0x456231,a,1.49,b,n,.58,2.3);
      for(let j=0;j<n;j++) place(leaf,solid,j%2?0x517034:0x638443,a+j-n/2+.5,2,b,1.8,1.2+.42*Math.sin(j),2.25,j);
    }
    box(0x676b70,40,1.22,12,39,.04,68);
    const x=41,z=20;
    circle(stone,x,1.35,z,29,.25);
    circle(0x4f702f,x,1.52,z,28.4,.14);
    circle(0xc1b5a2,x,1.6,z,23,.15);
    circle(silver,x,1.85,z,14,.45);
    circle(0x366675,x,2.09,z,13,.14);
    circle(0x51743b,x,2.3,z,6,.6);
    for(let i=0;i<10;i++){
      const angle=i*Math.PI/5, a=x+13*Math.cos(angle), b=z+13*Math.sin(angle);
      const h=4.6+.65*Math.sin(i*4);
      circle(0x69513b,a,1.55+h/2,b,.34,h);
      for(let j=0;j<9;j++){
        const t=j*2.4+i;
        place(leaf,solid,j%2?0x477532:0x739544,a+Math.sin(t),h+1.5,b+Math.cos(t),1.21,.65,3.44,t,.3*j/9);
      }
    }
    for(let i=0;i<5;i++) circle(0x456529,x,3+i*1.15,z,5-i*.65,1.2);
    const emblem=pgnSign(4.65);
    emblem.position.set(x,11,z+.07);
    group.add(emblem);
    // Rangka tipis di belakang lambang dan tiap baris huruf.
    for(const y of [12.65,11.1,9.8,9.08]) box(silver,x,y,z,4.6,.09,.12);
    for(const dx of [-1,1]) {
      box(trim,x+dx*2.35,7.3,z,.14,11.6,.14,0,0);
      box(silver,x+dx*16,5,34,.13,8,.13);
      box(0xb62725,x+dx*16+1.1,8.6,34,2.2,.7,.08);
      box(0xf6f4e7,x+dx*16+1.1,7.9,34,2.2,.7,.08);
    }
    addGate(group,{box,pane,circle,clump:(...args)=>place(leaf,solid,...args)});
  }

  tower(0,0,33,40,false);
  tower(43.4,-40.7,26.5,39,true);
  garage(5.8,-41.6,45,33,6);
  gedungC();
  box(silver,65.3,5,-43.7,11.8,10,38.5);
  gedungA();
  if(!far) forecourt();

  for(const {shape,mat,parts} of batches.values()) {
    const mesh=new THREE.InstancedMesh(shape,mat,parts.length);
    const color=new THREE.Color();
    parts.forEach(([matrix,tint],i)=>{
      mesh.setMatrixAt(i,matrix);
      mesh.setColorAt(i,color.setHex(tint));
    });
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  return group;
}
