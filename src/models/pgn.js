import * as THREE from 'three';
import { G } from '../shaders.js';

// Pusat tapak di data DKI (X timur, Z selatan). Titik pertama menjadi asal model.
const sites = [
  [-2222.5,-2372], [-2183,-2416.5], [-2220.5,-2414],
  [-2148.5,-2375.5], [-2161.5,-2421.5], [-2275.5,-2366]
];
const bounds = new THREE.Box3(new THREE.Vector3(-2320,0,-2450),new THREE.Vector3(-2118,64,-2305));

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
const gableStone=new THREE.MeshStandardMaterial({color:stone});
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

let sign;
function pgnSign(size) {
  if (!sign) {
    // Logo resmi 1280 ? 376. Susun lambang dan nama secara vertikal
    // agar keduanya muat pada panel persegi tanpa mengubah proporsi.
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=512;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#f5f6ef';
    ctx.fillRect(0,0,512,512);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=4;
    sign=new THREE.MeshBasicMaterial({map});
    new THREE.ImageLoader().load('assets/pertamina-gas-negara.png',image=>{
      ctx.drawImage(image,0,0,416,324,48,14,416,324);
      ctx.drawImage(image,472,130,808,246,20,350,472,144);
      map.needsUpdate=true;
    });
  }
  return new THREE.Mesh(new THREE.PlaneGeometry(size,size),sign);
}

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
      const wall=(color,u,y,v,width,height,thick,glazed=false)=>
        (glazed?pane:box)(color,x+c*u+s*(depth+v),y,z-s*u+c*(depth+v),width,height,thick,a);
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
      logo.position.set(x+(w-1.1)/3,37,z+d/2+.57);
      group.add(logo);
    }
    for(let j=0;j<4;j++) {
      box(silver,x+8,roof+.8,z-12+5*j,3.6,1.6,4.4);
      circle(trim,x+8,roof+1.67,z-12+5*j,2.5,.16);
    }
  }

  function garage(x,z,w,d,levels) {
    const access=x<0 && !far;
    const floor=access?5.8:0;
    box(trim,x,levels*1.6+floor/2,z,w-1,levels*3.2-floor,d-1);
    if(access){
      box(trim,x,2.9,z-8,w-1,5.8,3);
      for(const u of [-65.2,-53.3]){
        box(0x245172,u,4.92,z+d/2,5,1.12,.38);
        box(0x6ce485,u,4.95,z+d/2+.24,1.32,.35,.16);
      }
    }
    for(let i=access?2:1;i<=levels;i++) box(i===levels?0xbbbbaf:silver,x,i*3.2,z,w,.98,d);
    if(far) return;
    sides(x,z,w,d,(wall,len)=>{
      for(let i=0;i<=Math.floor(len/6);i++)
        wall(stone,(len-1)*(i/Math.floor(len/6)-.5),levels*1.6,-.4,.84,levels*3.2,1);
      for(let i=access?2:1;i<levels;i++) wall(silver,0,i*3.2+1,-.15,len,.15,.22);
    });
    box(stone,x,levels*3.2+2,z-4,12,3.4,7);
  }

  function eastWing() {
    const x=74,z=3.2;
    box(stone,x,8.3,z,30,15,53);
    // Penutup segitiga di bawah bubungan.
    const profile=new THREE.Shape();
    profile.moveTo(-15,0);
    profile.lineTo(15,0);
    profile.lineTo(0,3.2);
    const gable=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth:53,bevelEnabled:false}),gableStone);
    gable.position.set(x,15.75,z-26.5);
    gable.castShadow=gable.receiveShadow=true;
    group.add(gable);
    for(const side of [-1,1]) {
      box(0x95523d,x+side*7.5,17.35,z,54,.45,15.6,Math.PI/2,side*.21);
      if(far) continue;
      for(let i=0;i<3;i++) {
        for(let j=-3;j<=3;j++) pane(0x304869,x+j*3.9,5+i*3.8,z+side*26.5,3.25,2.55,.2);
        box(silver,x,6.7+i*3.8,z+side*26.5,30.3,.3,.55);
      }
      for(let i=0;i<3;i++) for(let j=-6;j<=6;j++)
        pane(0x35527a,x+side*15,5+i*3.8,z+j*3.87,.21,2.65,3.28);
      box(silver,x+side*15,8.9,z,1.25,16,7);
      pane(0x2e4768,x+side*15.7,9,z,.3,13,4.6);
      box(trim,x+side*16.6,4.7,z,5,.42,11);
    }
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
    emblem.position.set(x,11,z+.22);
    group.add(emblem);
    box(stone,x,11,z,4.65,4.65,.35);
    for(const dx of [-1,1]) {
      box(trim,x+dx*2.2,6,z,.14,9,.14,0,0);
      box(silver,x+dx*16,5,34,.13,8,.13);
      box(0xb62725,x+dx*16+1.1,8.6,34,2.2,.7,.08);
      box(0xf6f4e7,x+dx*16+1.1,7.9,34,2.2,.7,.08);
    }
    box(stone,55,3,40,7,3.8,5);
    box(trim,55,4,40,7.1,1.35,5.1);
    box(stone,51,5.1,40,17,.45,6.3);

  }

  tower(0,0,33,40,false);
  tower(43.4,-40.7,26.5,39,true);
  garage(5.8,-41.6,45,33,6);
  garage(-53.3,1.2,54.5,20.5,3);
  box(silver,65.3,5,-43.7,11.8,10,38.5);
  eastWing();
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
