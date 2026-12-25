import * as THREE from 'three';
import catalog from './corridors.json' with {type:'json'};
import {mapBounds} from './viewport.js';
import {patches,DETAIL} from './relief.js';

const lining=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
const deck=lining.clone();
deck.defines={RELIEF_RAIL:''};

// Sweep a cross-section in the local normal of the track. Use local vertices
// even for Mrawan, almost 800 km from the scene origin.
export function structure({name,kind,pts},slopes){
  const vertices=[],colors=[],earth=[],color=new THREE.Color();
  function face(a,b,c,d,paint){
    color.setHex(paint);
    for(const p of [a,b,c,a,c,d]){
      vertices.push(...p);
      colors.push(color.r,color.g,color.b);
    }
  }
  const frames=[];
  for(let i=0;i<pts.length;i+=2){
    const a=Math.max(0,i-2),b=Math.min(pts.length-2,i+2);
    const x=pts[i]-pts[0],z=pts[1]-pts[i+1],dx=pts[b]-pts[a],dz=pts[a+1]-pts[b+1],len=Math.hypot(dx,dz);
    frames.push((u,y,t=0)=>[x+(dx*t-dz*u)/len,y,z+(dz*t+dx*u)/len]);
  }
  const tube=kind==='road'||kind==='tunnel',fast=kind==='viaduct';
  const w=kind==='road'?10:fast?5.3:5.8;
  const concrete=0xbdb6a4,steel=0x485b60;
  for(let i=1;i<frames.length;i++){
    const a=frames[i-1],b=frames[i];
    const strip=(u,y,v,h,c)=>face(a(u,y),b(u,y),b(v,h),a(v,h),c);
    if(tube){
      const arch=[[w,0],[w,5],[.88*w,7.3],[.54*w,9],[0,9.6],[-.54*w,9],[-.88*w,7.3],[-w,5],[-w,0]];
      const outer=arch.map(([u,y])=>[u*1.14,y*1.13]);
      for(let j=1;j<arch.length;j++){
        strip(...arch[j-1],...arch[j],0x48484a);
        strip(...outer[j-1],...outer[j],concrete);
        for(const end of [i===1&&a,i===frames.length-1&&b])if(end)
          face(end(...arch[j-1]),end(...arch[j]),end(...outer[j]),end(...outer[j-1]),j%2?0xd7d1bd:concrete);
      }
      for(const s of [-1,1]){
        // Taper the earth cover to the stone ring at each portal.
        const bank=(f,k)=>{
          const t=Math.min(1,k/3,(frames.length-1-k)/3);
          const reach=kind==='road'?3:13+5*Math.sin(k*.38+s);
          return [f(0,10.85+t*(6+2*Math.cos(k*.44))),
            f(s*w*.66,10.25+t*(4+1.8*Math.sin(k*.41+s))),
            f(s*w*1.15,6.5+t*3),f(s*(w*1.16+reach*t),-.6)];
        };
        const left=bank(a,i-1),right=bank(b,i);
        for(let k=1;k<left.length;k++){
          const p=left[k-1],q=left[k],r=right[k],u=right[k-1];
          earth.push(...p,...q,...r,...p,...r,...u);
        }
        strip(s*w,1.4,s*(w-.55),1.4,concrete);
        if(i%3===1)face(a(s*w*.87,7,0),a(s*w*.87,7,2),a(s*w*.81,7.3,2),a(s*w*.81,7.3,0),0xffedb5);
        for(const [end,d] of [[a,-1],[b,1]])if(d<0?i===1:i===frames.length-1)
          face(end(s*w,0),end(s*w,5),end(s*(w+4),2,d*7),end(s*(w+4),0,d*7),concrete);
      }
    }else{
      const y=fast?12:1.23;
      strip(-w,y,w,y,fast?0x929899:0x635f56);
      for(const s of [-1,1]){
        strip(s*w,y-1.7,s*w,y+.48,fast?concrete:steel);
        strip(s*w,y+.48,s*(w-.36),y+.48,concrete);
        if(fast)continue;
        strip(s*w,y+5.5,s*w,y+5.92,steel);
        const low=i%2?y:y+5.5,high=i%2?y+5.5:y;
        face(a(s*w,low),b(s*w,high),b(s*w,high+.42),a(s*w,low+.42),steel);
        face(a(s*w,y),a(s*w,y+5.7),a(s*w,y+5.7,.32),a(s*w,y,.32),steel);
        if(i%5===0){
          face(a(s*3,y-1,-2),a(s*3,y-1,2),a(s*4,-50,3),a(s*4,-50,-3),concrete);
          face(a(-3,y-1,s*2),a(3,y-1,s*2),a(4,-50,s*3),a(-4,-50,s*3),0x989b91);
        }
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  const mesh=new THREE.Mesh(g,kind==='bridge'?deck:lining);
  mesh.name=name;
  mesh.position.set(pts[0],0,-pts[1]);
  mesh.receiveShadow=true;
  if(earth.length&&slopes){
    const cover=new THREE.BufferGeometry();
    cover.setAttribute('position',new THREE.Float32BufferAttribute(earth,3));
    cover.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(earth.length/3*4),4,true));
    cover.computeVertexNormals();
    const hill=new THREE.Mesh(cover,slopes);
    hill.receiveShadow=true;
    mesh.add(hill);
  }
  return mesh;
}

export function mountCorridors(world,view,slopes){
  for(const item of catalog){
    if(item.patch){
      const {x,n,width,levels}=item.patch;
      patches.push({id:item.name,x,n,width,height:width,size:(width-1)*DETAIL,cell:DETAIL,
        bridge:item.kind==='bridge',heights:Float32Array.from(levels,v=>v/8)});
    }
    view.add(world,mapBounds(item.pts,21,28),()=>structure(item,slopes),{level:v=>v.height<4300?1:0});
  }
}
