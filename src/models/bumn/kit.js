import * as THREE from 'three';
import { onGrid } from '../../outage.js';
import { footprints } from '../district-plans.js';

// Shared parts of the state company offices. All sizes in metres, local axes
// of the site: x along the longer side of the plan, z out of its front.
export const paint={white:0xf3f1ea,cream:0xe8dfcc,grey:0xb9bfc2,slate:0x4a565f,dark:0x20282e,blueGlass:0x3f7391,
  greenGlass:0x4a7f7a,darkGlass:0x274353,steel:0x98a5ad,gold:0xffd18a,paving:0xc9c4b8,lawn:0x6f934f,asphalt:0x565d63};
const drum=new THREE.CylinderGeometry(.5,.5,1,20);

export const vec=points=>points.map(([x,z])=>new THREE.Vector2(x,z));
export const rect=(x,z,w,d)=>vec([[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]]);

// A mapped outline as world points, or in the local axes of another plan.
export function worldRing(id){
  const [x,z,angle,,,,[ring]]=footprints[id],c=Math.cos(angle),s=Math.sin(angle),path=[];
  for(let i=0;i<ring.length;i+=2)path.push([x+ring[i]*c+ring[i+1]*s,z-ring[i]*s+ring[i+1]*c]);
  return path;
}
export function placed(id,base){
  const [x,z,angle]=footprints[base],c=Math.cos(angle),s=Math.sin(angle);
  return vec(worldRing(id).map(([a,b])=>[(a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c]));
}
export const within=(path,x,z)=>path.reduce((hit,a,i)=>{
  const b=path[(i+1)%path.length];
  return (a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x?!hit:hit;
},false);

// Visit every wall of a closed outline. `yaw` turns a frame to face outwards.
export function walls(path,visit){
  const area=path.reduce((s,p,i)=>{const q=path[(i+1)%path.length];return s+p.x*q.y-q.x*p.y;},0);
  const ring=area<0?[...path].reverse():path;
  for(let i=0;i<ring.length;i++){
    const p=ring[i],q=ring[(i+1)%ring.length],len=p.distanceTo(q);
    if(len>.1)visit(p,q,len,(p.x+q.x)/2,(p.y+q.y)/2,Math.atan2(q.y-p.y,p.x-q.x));
  }
}

// Move every wall of an outline outwards (or inwards with a negative value).
export function grow(path,by){
  const edges=[];
  walls(path,(p,q,len,x,z,yaw)=>edges.push([p.x+Math.sin(yaw)*by,p.y+Math.cos(yaw)*by,(q.x-p.x)/len,(q.y-p.y)/len]));
  return edges.map(([x,y,a,b],i)=>{
    const [u,v,c,d]=edges[(i+edges.length-1)%edges.length],det=c*b-d*a;
    if(Math.abs(det)<.08)return new THREE.Vector2(x,y);
    const t=((x-u)*b-(y-v)*a)/det;
    return new THREE.Vector2(u+c*t,v+d*t);
  });
}

// An extruded storey block with one facade all round. Styles:
// punched (separate windows), band (ribbon windows), curtain (glass with
// mullions), fins (vertical blades), grid (deep frame), plain (no windows).
export function mass(k,path,y0,y1,{style='band',wall=paint.white,glass=paint.blueGlass,trim=wall,floor=4,bay=4,roof=0xa3a8a8,parapet=1}={}){
  const {m,detail}=k,floors=Math.max(1,Math.round((y1-y0)/floor)),tall=(y1-y0)/floors;
  const start=m.next;
  m.c.setHex(roof);
  for(const p of path)m.vertex(p.x,y1,p.y);
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(path,[])){
    const [p,q,r]=[path[a],path[b],path[c]],up=(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0;
    m.indices.push(start+a,start+(up?b:c),start+(up?c:b));
  }
  walls(path,(p,q,len,x,z,yaw)=>{
    const face=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/bay)),i=m.next,glazed=style==='curtain'||style==='band'||style==='fins';
    // Window pattern 1 lights rooms at night. Zero is a solid wall.
    const code=style==='plain'?0:1;
    m.c.setHex(glazed?glass:wall);
    m.vertex(p.x,y0,p.y,0,0,code);m.vertex(q.x,y0,q.y,n,0,code);
    m.vertex(q.x,y1,q.y,n,floors,code);m.vertex(p.x,y1,p.y,0,floors,code);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
    if(parapet)face(trim,0,y1+parapet/2-.1,-.1,len+.1,parapet,.5);
    if(style==='plain'||len<2)return;
    const step=detail?1:Math.max(1,Math.ceil(floors/5));
    if(style==='band'){
      const deep=tall*(detail?.36:.4*step);
      for(let j=0;j<=floors;j+=step)face(wall,0,Math.max(y0+deep/2,Math.min(y1-deep/2,y0+j*tall+.5)),.12,len+.24,deep,.34);
    }
    if(style==='grid'){
      for(let j=0;j<=floors;j+=step)face(trim,0,Math.max(y0+.35,y0+j*tall),.25,len+.5,.7,.9);
      if(detail)for(let j=0;j<=n;j++)face(trim,(j/n-.5)*len,(y0+y1)/2,.25,.7,y1-y0,.9);
    }
    if(!detail)return;
    if(style==='curtain'){
      for(let j=1;j<floors;j++)face(trim,0,y0+j*tall,.06,len,.22,.16);
      for(let j=0;j<=n;j++)face(trim,(j/n-.5)*len,(y0+y1)/2,.08,.16,y1-y0,.2);
    }
    if(style==='fins')for(let j=0;j<=n*2;j++)face(trim,(j/n/2-.5)*len,(y0+y1)/2,.42,.24,y1-y0,.86);
    if(style==='punched')for(let j=1;j<floors;j++)face(trim,0,y0+j*tall,.08,len,.24,.2);
  });
}

// Letters without a backing panel. They glow at night and go out in a power cut.
const words=new Map();
export function wordmark(k,text,x,y,z,height,yaw=0,color='#ffffff',weight='bold'){
  if(!k.detail||typeof document==='undefined')return;
  const key=text+color+weight;
  if(!words.has(key)){
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),font=weight+' 52px Arial, sans-serif';
    ctx.font=font;
    const width=Math.min(1024,Math.ceil(ctx.measureText(text).width)+12);
    canvas.width=width;canvas.height=64;
    ctx.font=font;ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(text,width/2,34,width-8);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
    words.set(key,{ratio:width/64,mat:onGrid(new THREE.MeshBasicMaterial({map,transparent:true,alphaTest:.3}))});
  }
  const {ratio,mat}=words.get(key),mesh=new THREE.Mesh(new THREE.PlaneGeometry(height*ratio*1.23,height*1.23),mat);
  mesh.position.set(x,y,z);mesh.rotation.y=yaw;mesh.name='Tulisan '+text;
  k.m.group.add(mesh);
}

// A flat logo of coloured outlines, one unit high around the origin, y up.
// Rows: [colour, [[x,y],…]]. `at` places it like a sign.
const logos=new Map();
export function emblem(k,name,rows,x,y,z,size,yaw=0){
  if(!logos.has(name))logos.set(name,rows.map(([color,points],i)=>
    [color,new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([a,b])=>new THREE.Vector2(a,b))),{depth:.05+i*.012,bevelEnabled:false,curveSegments:4})]));
  for(const [color,geometry] of logos.get(name))k.m.shape(geometry,color,x,y,z,size,size,size,yaw,false,6);
}

// Yard with a kerb, fence, guard post and flag poles in front of an office.
export function flags(k,x,z,n=3,h=11,yaw=0){
  const c=Math.cos(yaw),s=Math.sin(yaw);
  for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*2.6,a=x+c*u,b=z-s*u;
    k.shape(drum,0xd9dddf,a,h/2,b,.16,h,.16);
    if(i===(n-1)>>1){
      k.box(0xd5222a,a+1.05,h-.75,b,1.9,.66,.07);
      k.box(0xf7f5ef,a+1.05,h-1.41,b,1.9,.66,.07);
    }else k.box(i%2?0x1f64a8:0xf3f1ea,a+1.05,h-1.1,b,1.9,1.3,.07);
  }
}
export function fence(k,points,gap){
  for(let i=1;i<points.length;i++){
    const [x0,z0]=points[i-1],[x1,z1]=points[i],len=Math.hypot(x1-x0,z1-z0),yaw=Math.atan2(z0-z1,x1-x0);
    const face=k.frame((x0+x1)/2,(z0+z1)/2,yaw),n=Math.max(1,Math.round(len/(k.detail?2.6:9)));
    const open=u=>gap&&gap[0]===i-1&&Math.abs(u-gap[1])<gap[2]/2;
    for(let j=0;j<n;j++){
      const u=((j+.5)/n-.5)*len;
      if(open(u))continue;
      face(0xd8d3c6,u,.75,0,len/n,.7,.34);
      if(k.detail){face(0x39444b,u,1.9,0,len/n,.08,.08);face(0x39444b,u-len/n/2,1.4,0,.12,1.4,.12);}
    }
  }
}
export function guardPost(k,x,z,yaw=0){
  const f=k.frame(x,z,yaw);
  f(0xf0ede4,0,1.8,0,3.2,2.6,2.8);f(0x35505e,0,2.1,.1,2.7,1.2,2.8);f(0x4a565f,0,3.3,0,4.4,.35,4);
  k.frame(x,z,yaw,true)(0xffd18a,0,3.05,0,3.6,.12,3.2);
}
// Plant room, ducts and water tanks keep a flat roof from looking empty.
export function plant(k,x,z,y,w,d,color=0x8f999f){
  k.box(color,x,y+1.6,z,w,3.2,d);
  k.box(0x6d777d,x,y+3.3,z,w+.5,.3,d+.5);
  if(k.detail)for(const s of [-1,1]){
    k.shape(drum,0xd7dadb,x+s*w*.27,y+4,z,Math.min(3,w*.3),1.2,Math.min(3,w*.3));
    k.box(0xb5bcc0,x+s*(w/2+2),y+.8,z,2.2,1.6,Math.min(4,d*.6));
  }
}

// Add rows of `offices` (see index.js) as sites. `core` also clears the
// buildings of the city centre map.
export function mountPlans(rows,{site,outline},core){
  for(const o of rows){
    const {id,name,kind,x,z,angle,w,d,h,draw,mask}=planned(o,outline);
    site(o.group,id,name,kind,x,z,angle,w,d,h,draw,{core,scaled:true,alias:o.alias,mask,...o.view});
  }
}

// The place, size and model of one row. `mask` tells which old buildings go.
export function planned(o,outline){
  const {id,plan=id,name,kind='office',parts=[],h,draw,pad=14,extra=8,keep,minY}=o,p=outline(plan);
  p.path=p.paths[0];
  p.parts=Object.fromEntries(parts.map(key=>[key,placed(key,plan)]));
  const all=[p.path,...Object.values(p.parts)],reach=axis=>Math.max(...all.flat().map(v=>Math.abs(v[axis])))+pad;
  return {id,name,kind,base:o.base,x:p.x,z:p.z,angle:p.angle,w:reach('x'),d:reach('y'),h:h+extra,minY,draw:k=>draw(k,p,o),
    mask:(u,v)=>p.mask(u,v)||Math.hypot(u,v)<.5||all.some(path=>within(path,u,v))||!!keep?.(u,v)};
}

// Glass that is dark by day and warm at night, laid on a wall in frame f.
// n splits it into shop panes; `outline` gives another shape in unit
// coordinates, centred across and measured from the bottom.
export function glow(k,f,u,y,out,w,h,n=1,outline){
  const m=k.m,i=m.next,c=Math.cos(f.yaw),s=Math.sin(f.yaw),rows=outline||[[-.5,0],[.5,0],[.5,1],[-.5,1]];
  m.c.setHex(0x33464e);
  for(const [a,b] of rows){const p=u+a*w;m.vertex(f.x+p*c+out*s,y+b*h,f.z-p*s+out*c,...(outline?[.5,.5]:[(a+.5)*n,b]),2);}
  for(let j=2;j<rows.length;j++)m.indices.push(i,i+j-1,i+j);
}
