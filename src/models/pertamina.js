import * as THREE from 'three';
import { glazing } from './pgn.js';
import { lettering, pertaminaSign } from './pgn-sign.js';

// Grha Pertamina on Medan Merdeka Timur after street photos. The outlines are
// those of the two towers, the podium and the east block that the detailed
// Jakarta tile used to draw. World metres, x east and z south.
const front=[[-354,-350.5],[-364.3,-384],[-351,-385.7],[-339,-386.3],[-328,-384.7],[-318,-381.5],[-305,-374.5],[-304,-353]];
const rear=[[-312.7,-415],[-256.4,-417.6],[-256,-385],[-266,-382],[-278,-381.4],[-290,-383],[-300,-386.5],[-312.3,-394]];
const podium=[[-309.5,-389],[-223.5,-391.8],[-222,-357.7],[-306,-353]];
const east=[[-223.5,-391.8],[-162,-395],[-160.4,-361],[-222,-357.7]];
// Everything inside comes from this file. The access road on the south side stays.
export const grounds=[[-396.5,-414],[-313.5,-419.5],[-255,-420],[-254.5,-393],[-224,-393.5],[-159.5,-396.5],[-159.5,-355.5],
  [-222,-355.8],[-304,-351],[-354,-348.6],[-377,-348]];

// Two mapped houses stand on the line of the fence, where the street has only
// a hedge. Clear mapped buildings up to the pavement, and nothing else there.
const verge=[[-408,-427],[-381,-428],[-378,-414],[-370,-348],[-386,-346]];

const X=-275,Z=-384;
const inside=(path,x,z)=>path.reduce((hit,[ax,az],i)=>{
  const [bx,bz]=path[(i+1)%path.length];
  return (az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax?!hit:hit;
},false);

// Remove the old buildings from a detailed tile before it reaches the GPU.
const reach=[...grounds,...verge].reduce((b,[x,z])=>[Math.min(b[0],x),Math.max(b[1],x),Math.min(b[2],z),Math.max(b[3],z)],
  [Infinity,-Infinity,Infinity,-Infinity]);
export function clearGrounds(geometry,center,scale,buildings=false){
  const index=geometry.index.array,pos=geometry.attributes.position.array;
  const west=Math.min(...grounds.map(p=>p[0])),south=Math.max(...grounds.map(p=>p[1]));
  if(Math.abs(west-center.x)>768||Math.abs(south-center.z)>768)return;
  const [x0,x1,z0,z1]=reach,keep=new index.constructor(index.length);
  let n=0;
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    const x=center.x+(pos[a*3]+pos[b*3]+pos[c*3])*scale.x/3,z=center.z+(pos[a*3+2]+pos[b*3+2]+pos[c*3+2])*scale.z/3;
    if(x>=x0&&x<=x1&&z>=z0&&z<=z1&&(inside(grounds,x,z)||buildings&&inside(verge,x,z)))continue;
    keep[n++]=a;keep[n++]=b;keep[n++]=c;
  }
  if(n<index.length)geometry.setIndex(new THREE.BufferAttribute(keep.slice(0,n),1));
}

const cube=new THREE.BoxGeometry(),leaf=new THREE.IcosahedronGeometry(.5,0);
leaf.setIndex([...Array(leaf.attributes.position.count).keys()]);
const solid=new THREE.MeshStandardMaterial({roughness:.6});
const glass=glazing(4,13,1.45);
const gold=new THREE.MeshStandardMaterial({color:0xb8a064,roughness:.42,metalness:.3,emissive:0x2e2410});
const silver=0xbcc6cf,pale=0xdde4e9,dark=0x20262d,slats=0x2b3a44,steel=0x929da5;
const base=13,floor=4,floors=19,top=base+floor*floors,crown=4.2;

function draw(k){
  const far=!k.detail,batches=new Map(),part=new THREE.Object3D(),{group}=k.m;
  function place(shape,mat,color,x,y,z,w,h,d,yaw=0,tilt=0,roll=0){
    const key=shape.id+','+mat.id;
    if(!batches.has(key))batches.set(key,{shape,mat,parts:[]});
    part.position.set(x-X,y,z-Z);
    part.scale.set(w,h,d);
    part.rotation.set(tilt,yaw,roll,'YXZ');
    part.updateMatrix();
    batches.get(key).parts.push([part.matrix.clone(),color]);
  }
  const box=(...a)=>place(cube,solid,...a),pane=(...a)=>place(cube,glass,...a),clump=(...a)=>place(leaf,solid,...a);
  // A prism on an outline, optionally pulled in towards its middle.
  function prism(path,color,y,h,inset=0){
    const cx=path.reduce((n,p)=>n+p[0],0)/path.length,cz=path.reduce((n,p)=>n+p[1],0)/path.length;
    const shape=new THREE.Shape(path.map(([x,z])=>{
      const f=1-inset/Math.hypot(x-cx,z-cz);
      return new THREE.Vector2(cx+(x-cx)*f-X,-(cz+(z-cz)*f-Z));
    }));
    const geometry=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2);
    k.shape(geometry,color,0,y,0,1,1,1);
    geometry.dispose();
  }
  // Visit each wall of a convex outline: u along it, v outwards.
  function walls(path,visit){
    const cx=path.reduce((n,p)=>n+p[0],0)/path.length,cz=path.reduce((n,p)=>n+p[1],0)/path.length;
    path.forEach(([ax,az],i)=>{
      const [bx,bz]=path[(i+1)%path.length],len=Math.hypot(bx-ax,bz-az),mx=(ax+bx)/2,mz=(az+bz)/2;
      let nx=(bz-az)/len,nz=(ax-bx)/len;
      if((mx-cx)*nx+(mz-cz)*nz<0){nx=-nx;nz=-nz;}
      const yaw=Math.atan2(nx,nz);
      const wall=(color,u,y,v,w,h,d,glazed=false,roll=0)=>
        (glazed?pane:box)(color,mx+nz*u+nx*v,y,mz-nx*u+nz*v,w,h,d,yaw,0,roll);
      visit(wall,len,{nx,nz,yaw,mx,mz,i});
    });
  }
  const chance=(...n)=>{const s=Math.sin(n.reduce((a,b,i)=>a+b*[12.99,78.23,37.72][i],1.3))*43758.5;return s-Math.floor(s);};

  function tower(path,seed){
    prism(path,dark,.9,base-1,2.6);
    prism(path,0x263a4d,base,top-base,.55);
    prism(path,0x8e989f,top,.5,.3);
    walls(path,(wall,len,{nz,i})=>{
      const grid=nz>.8&&len>30;
      wall(silver,0,base-.35,.05,len+.3,1.5,.7);
      for(let j=0;j<floors;j++){
        const y=base+j*floor;
        // Ribbon of glass between a silver panel and a thin slab that sticks out.
        wall([0x456f94,0x507a9d,0x3d6487][(j*2+i+seed)%3],0,y+2.55,-.12,len-.1,2.9,.3,true);
        wall(silver,0,y+.62,.06,len+.1,1.24,.5);
        if(!far||j%2===0)wall(pale,0,y+1.22,grid?.2:.42,len+(grid?.4:.8),.2,grid?.7:1.15);
        if(far)continue;
        if(grid){
          const n=Math.round(len/2.7);
          for(let m=0;m<=n;m++)wall(m%3?0xa9b4bd:silver,(m/n-.5)*(len-.8),y+2.6,.22,m%3?.7:1.15,2.9,.75);
        }else{
          // Narrow panels in loose groups, different on every floor.
          for(let m=0,u=-len/2+.4;u<len/2-.3;m++){
            wall(silver,u,y+2.55,.08,m%4===3?.62:.34,2.75,.42);
            u+=chance(j,m,seed+i*3)<.42?.95:2.5+1.9*chance(m,j,i+seed);
          }
        }
      }
      // Open crown: slim posts under a continuous beam.
      wall(silver,0,top+.5,0,len+.2,1,.55);
      wall(pale,0,top+crown,0,len+.5,.5,.9);
      const n=Math.max(1,Math.round(len/(far?6:2)));
      for(let m=0;m<=n;m++)wall(silver,(m/n-.5)*(len-.3),top+crown/2,0,.3,crown-.3,.45);
      // Dark columns around the recessed lobby.
      const c=Math.max(1,Math.round(len/6.5));
      for(let m=0;m<=c;m++)wall(dark,(m/c-.5)*(len-1.6),6.5,-.8,1.1,11.6,1.1);
    });
    const cx=path.reduce((n,p)=>n+p[0],0)/path.length,cz=path.reduce((n,p)=>n+p[1],0)/path.length;
    box(0xa8b1b7,cx,top+1.9,cz,17,3.2,12);
    if(far)return;
    for(let j=0;j<4;j++)box(0xd3d8da,cx-6+j*4,top+4,cz,2.8,1.1,5);
  }
  tower(front,0);
  tower(rear,5);

  // Podium and the older block behind it.
  for(const [path,h,wallColor] of [[podium,10.4,0xc9d1d7],[east,37,0xdcd8cc]]){
    prism(path,wallColor,.9,h-.9);
    prism(path,0x9ba3a7,h,.12,1.2);
    walls(path,(wall,len)=>{
      const n=Math.round((h-1.4)/3.95);
      for(let j=0;j<n;j++){
        wall(0x3b5f7d,0,2.9+j*3.95,.02,len-1.6,2,.3,true);
        if(!far)for(let m=1;m<len/3.4;m++)wall(wallColor,m*3.4-len/2,2.9+j*3.95,.1,.7,2.1,.4);
      }
      wall(0xb3bcc3,0,h+.25,0,len+.3,.8,.5);
    });
  }
  box(0xb9c0c4,-196,38.3,-376,14,2.6,9);

  // Panels with the logo in the crown, on the street side and the south side.
  walls(front,(wall,len,{nx,nz,yaw,mx,mz,i})=>{
    if(i!==0&&i!==front.length-1)return;
    const west=i===0,w=west?20:18,u=west?len/2-w/2-1.4:-len/2+w/2+1.2,y=top+crown/2+.2;
    wall(0xe9eef2,u,y,.55,w,5,.5);
    const sign=pertaminaSign(w*.9);
    sign.position.set(mx+nz*u+nx*.82-X,y,mz-nx*u+nz*.82-Z);
    sign.rotation.y=yaw;
    group.add(sign);
  });

  prism(grounds,0x5d7f3d,.3,.8);
  // Paving around the towers and the drive from the gate.
  prism([[-369,-389],[-316,-389],[-316,-419],[-255,-419.6],[-255,-393],[-304,-351.2],[-354,-348.8],[-361,-348.5]],0x9da0a0,.5,.72);

  prism([[-386,-349],[-376,-348.2],[-354,-348.6],[-222,-355.8],[-222,-352],[-354,-342.4],[-383.5,-340.2]],0x64676a,.4,.84);

  // Frontage: s runs south along the fence, v towards the street.
  const [nw,sw]=[grounds[0],grounds.at(-1)],length=Math.hypot(sw[0]-nw[0],sw[1]-nw[1]);
  const tx=(sw[0]-nw[0])/length,tz=(sw[1]-nw[1])/length,yaw=Math.atan2(-tz,tx);
  const at=(s,v)=>[nw[0]+tx*s-tz*v,nw[1]+tz*s+tx*v];
  const along=(color,s,y,v,w,h,d,roll=0)=>{const [x,z]=at(s,v);box(color,x,y,z,w,h,d,yaw,0,roll);};

  // Gold letters in the garden, readable from the street.
  const letters=new THREE.Mesh(lettering('GRHA PERTAMINA',.35),gold),[lx,lz]=at(20,-4.4);
  letters.name='Huruf Grha Pertamina';
  letters.scale.setScalar(2.7);
  letters.position.set(lx-X,2.4,lz-Z);
  letters.rotation.y=yaw;
  letters.castShadow=true;
  group.add(letters);
  along(0x59626a,20,1.7,-4.4,24,1.3,1.1);

  along(slats,length/2-1,2.1,0,length-2,2,.14);
  along(0x8c8f8d,length/2-1,1.3,0,length-2,.5,.4);
  if(!far){
    for(let s=.3;s<length-2;s+=.62)along(s%5<.62?0x1d272e:0x3a4c58,s,2.25,.1,.2,2.15,.16);
    // Hedge in three heights: copper, green and a low purple edge.
    for(let j=0;j<length/1.25;j++){
      const s=j*1.25,[x,z]=at(s,1.4),[a,b]=at(s,2.6);
      clump([0x8a5636,0x6d7a35,0x9a6a3a,0x557233][j%4],x,1.85,z,1.7,1.35+.3*chance(j,2),1.4,j);
      clump(j%18<11?0x86b13e:0x5f3d6c,a,1.4,b,1.4,.7,1.1,j);
    }
    for(let j=0;j<length/1.4;j++)along(j%2?0x2c2e31:0xe0a432,j*1.4+.7,1.28,3.5,1.4,.32,.3);
  }

  // Leaning white fins in front of the lobby.
  const [fx,fz]=[front[1][0]-front[0][0],front[1][1]-front[0][1]],fl=Math.hypot(fx,fz),fy=Math.atan2(-fz/fl,fx/fl);
  const fin=(d,out,y,h,roll,depth)=>box(0xeef1f2,front[0][0]+fx/fl*d+fz/fl*out,y,front[0][1]+fz/fl*d-fx/fl*out,.42,h,depth,fy,0,roll);
  for(let j=0;j<(far?6:13);j++){
    const d=17+j*(far?2.8:1.3),h=11.4-j*.18;
    fin(d,1.7,1+h/2,h,-.2+j*.012,2);
  }
  if(!far)for(let j=0;j<7;j++)fin(8.6+j*1.15,2.4,4.4,6.6,-.27,1.7);

  // White pavilion at the north end of the garden.
  box(0xe9ecec,-377,3.2,-409.5,15,4.4,6,.07);
  pane(0x4c7791,-377,3,-406.4,13,2.6,.2,.07);
  box(0xf6f7f5,-377,5.6,-409.5,16.6,.5,7.6,.07);

  if(!far){
    // Gate at the south end: sliding fence, a tall dark post and a raised boom.
    along(slats,length+1.8,2.3,-.5,3.6,2.5,.16);
    for(let j=0;j<9;j++)along(0x4a5d69,length+.2+j*.42,2.3,-.36,.14,2.4,.12);
    along(0x1b2026,length+9.2,3.9,.2,.8,5.6,.8);
    const [bx,bz]=at(length+.4,-5.5);
    box(0xd8b13a,bx,1.9,bz,.7,1.6,.7,yaw);
    for(const dy of [0,.75])along(0xe8ecee,length+4,4.4+dy,-5.5,8.4,.14,.14,.55);
    for(let j=0;j<9;j++)along(0xe8ecee,length+.8+j*.8,2.85+j*.49,-5.5,.1,.85,.1,j%2?.9:.1);
    // Glass shelter for guards and visitors along the drive.
    for(let j=0;j<6;j++){
      const x=-371+j*4.2,z=-337.4-j*.3;
      for(const dz of [-1.5,1.5])box(steel,x,2.7,z+dz,.16,3.1,.16);
      box(steel,x,4.35,z,.18,.2,3.8);
      if(j)pane(0x7fa6b8,x-2.1,4.52,z+.15,4,.1,3.6);
    }
    box(0x59666f,-369.5,2.4,-337.6,2.6,2.6,2.4);
    pane(0x4c7791,-369.5,2.9,-337.6,2.7,1.1,2.5);
    for(const [s,v] of [[length+.6,2],[length+3.4,2.7],[length+6.2,2.2],[length+8,-2.6]]){
      along(0xe8512a,s,1.55,v,.42,.7,.42);
      along(0xf3f0ea,s,1.62,v,.44,.16,.44);
    }
    for(const d of [0,2.1,4.2]){
      const [x,z]=at(35.5+d,-6);
      box(0xe1e5e6,x,7,z,.14,12,.14);
    }
    // Shade trees in the garden; the tall ones stand north of the tower.
    [[3,-5],[8,-9.5],[13,-13],[33,-9],[39,-4],[46,-5.5],[52,-4],[58,-6],[62,-3.6],[24,-14],[6,-17]].forEach(([s,v],i)=>{
      const [x,z]=at(s,v),h=6.5+2.6*chance(i,4);
      box(0x65503c,x,h/2+.8,z,.42,h,.42);
      for(let j=0;j<8;j++){
        const t=j*2.4+i,r=j?1.75:0;
        clump([0x3f6a2e,0x56823a,0x6b9444][(i+j)%3],x+r*Math.cos(t),h+.8+1.35*Math.sin(j*1.9),z+r*Math.sin(t),3.1,2.3,3,t);
      }
    });
  }

  for(const {shape,mat,parts} of batches.values()){
    const mesh=new THREE.InstancedMesh(shape,mat,parts.length),color=new THREE.Color();
    parts.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.setHex(tint));});
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
}

export function pertaminaSites({site}){
  site('Jakarta · Perkantoran','pertamina','Graha Pertamina','office',X,Z,0,134,50,96,draw,{core:true,scaled:true,clear:true,
    zoom:190,bearing:-58,pitch:18,mask:(u,v)=>inside(grounds,u+X,v+Z)||inside(verge,u+X,v+Z)});
}
