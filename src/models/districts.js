import * as THREE from 'three';
import { footprints } from './district-plans.js';
import { excursions } from './excursions.js';
import { bsdSites } from './bsd.js';
import { citySites, facade } from './city-sites.js';
import { jakartaSites } from './jakarta-sites.js';
import { pertaminaSites } from './pertamina.js';
import { bumnSites } from './bumn/index.js';
import { mountPlans } from './bumn/kit.js';
import { landmarks as pikLandmarks, pikGroup } from './pik.js';
import { bodetabekSites } from './bodetabek-sites.js';
import { iconSites } from './bodetabek-icons.js';
import { transitSites } from './bodetabek-transit.js';
import { healthSites } from './bodetabek-health.js';
import { retailSites } from './bodetabek-retail.js';
import { staySites } from './bodetabek-stay.js';
import { recreation } from './recreation.js';
import { parking } from './neighborhoods.js';

const pi=Math.PI, white=0xf5f1e7, slate=0x475763, glass=0x346279, gold=0xe7ab49, tile=0xa34a36;
const cylinder=new THREE.CylinderGeometry(.5,.5,1,24);
const pyramid=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4);
const vault=new THREE.SphereGeometry(.5,32,10,0,2*pi,0,pi/2);
const foliage=new THREE.IcosahedronGeometry(.5,0);
export const districts=[], entrances=[];

function site(region,id,name,kind,x,z,angle,w,d,h,draw,options={}){
  districts.push({region,id,name,kind,x,z,angle,w,d,h,draw,...options});
}

// Local metres. Only replace a generic model if its centre belongs to this
// footprint. Keep interior courts, gaps between towers and adjacent streets.
function inside(path,x,z){
  let hit=false;
  for(let i=0,j=path.length-1;i<path.length;j=i++){
    const a=path[i],b=path[j];
    if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)hit=!hit;
  }
  return hit;
}

function outline(id,origin){
  const [x,z,angle,w,d,h,rings]=footprints[id];
  const yaw=origin?angle:0,c=Math.cos(yaw),s=Math.sin(yaw);
  const dx=origin?x-origin[0]:0,dz=origin?z-origin[1]:0;
  const paths=rings.map((ring,index)=>{
    const path=[];
    for(let i=0;i<ring.length;i+=2){
      const a=ring[i],b=ring[i+1];
      path.push(new THREE.Vector2(dx+a*c+b*s,dz-a*s+b*c));
    }
    if(THREE.ShapeUtils.isClockWise(path)===(index===0))path.reverse();
    return path;
  });
  const bounds=new THREE.Box2().setFromPoints(paths[0]);
  const mask=(u,v)=>u>=bounds.min.x&&u<=bounds.max.x&&v>=bounds.min.y&&v<=bounds.max.y&&
    inside(paths[0],u,v)&&!paths.some((path,i)=>i>0&&inside(path,u,v));
  return {paths,mask,w,d,h,x,z,angle};
}

function edges(path,visit){
  for(let i=0;i<path.length;i++){
    const p=path[i],q=path[(i+1)%path.length],len=p.distanceTo(q);
    if(len<.1)continue;
    visit(p,q,len,(p.x+q.x)/2,(p.y+q.y)/2,Math.atan2(q.y-p.y,p.x-q.x));
  }
}

function shell(k,plan,h,paint,accent,type,roof,secondary=false,open=false){
  const {m,detail}=k,{paths}=plan;
  const mall=type==='mall',tower=type==='hotel'||type==='apartments';
  const floors=Math.max(1,Math.round(h/(tower?3.4:mall?5.6:4)));
  const start=m.next;
  m.c.setHex(roof);
  for(const path of paths)for(const p of path)m.vertex(p.x,h,p.y);
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(paths[0],paths.slice(1)))
    m.indices.push(start+c,start+b,start+a);
  for(const path of paths)edges(path,(p,q,len,x,z,yaw)=>{
    if(open){
      const frame=k.frame(x,z,yaw);
      frame(accent,0,h-.28,0,len+.12,.63,.48);
      const count=Math.ceil(len/8);
      for(let j=0;j<count;j++)frame(white,len*(j/count-.5),h/2,0,.36,h,.36);
      if(detail)k.frame(x,z,yaw,true)(gold,0,h-.66,0,len,.14,.18);
      return;
    }
    const i=m.next,spans=Math.max(1,Math.round(len/(tower?3.2:4)));
    m.c.setHex(paint);
    const style=mall?2:tower||type==='office'?1:3;
    m.vertex(p.x,0,p.y,0,0,style);m.vertex(q.x,0,q.y,spans,0,style);
    m.vertex(q.x,h,q.y,spans,floors,style);m.vertex(p.x,h,p.y,0,floors,style);
    m.indices.push(i,i+2,i+1,i,i+3,i+2);
    if(path!==paths[0]||!detail||len<2)return;
    const front=k.frame(x,z,yaw);
    front(accent,0,h-.32,.1,len+.12,.82,.48);
    if(secondary||len<5)return;
    if(mall){
      front(white,0,5,.5,len,.8,1.3);
      front(accent,0,h*.59,.2,len,h*.19,.5);
      if(len>14)for(let j=0;j<spans;j++)
        front(j%4?white:accent,len*((j+.5)/spans-.5),h*.62,.8,.56,h*.65,1.2);
    }else{
      const step=type==='apartments'||type==='office'?1:3;
      for(let j=1;j<floors;j+=step)front(white,0,h*j/floors,.2,len,.38,type==='apartments'?1.65:.84);
      for(const side of [-1,1])front(accent,side*(len/2-.64),h/2,.17,1.15,h,.74);
    }
    if(len>12)k.frame(x,z,yaw,true)(gold,0,h-.9,.4,len,.17,.28);
  });
}

// Choose the longest suitable public-facing segment, away from inner corners.
function door(plan,bearing){
  let best;
  edges(plan.paths[0],(p,q,len,x,z,yaw)=>{
    const score=Math.min(len,38)*(1.1+Math.cos(yaw-bearing))+
      .3*(x*Math.sin(bearing)+z*Math.cos(bearing));
    if(!best||score>best.score)best={score,x,z,yaw,width:Math.min(24,len*.78)};
  });
  return best;
}

function arrival(k,entry,title,accent,h,kind,compact){
  const {x,z,yaw,width:w}=entry,front=k.frame(x,z,yaw);
  const lit=k.frame(x,z,yaw,true), c=Math.cos(yaw),s=Math.sin(yaw);
  if(compact){
    front(0x704833,0,2,.32,Math.min(w,4),4,.7);
    front(accent,0,5,.71,w,1.9,.63);
    lit(gold,0,4.14,1.06,w,.12,.16);
    k.text(title,x+s*1.08,5,z+c*1.08,Math.min(11,w),yaw,'#62392b');
    for(let i=0;i<3;i++)front(0xbbb3a3,0,.24+i*.13,1.94-i*.48,5,.48+i*.26,.72);
    return;
  }
  front(glass,0,3,.4,w,6,1.5);
  front(accent,0,5.2,3.8,w+2,1,8);
  lit(0xffda94,0,4.7,7.7,w+1,.23,.24);
  const sign=Math.min(h-1.6,7.4);
  front(accent,0,sign,1.1,w,w*.17,.55);
  k.text(title,x+s*1.43,sign,z+c*1.43,w,yaw,'#'+accent.toString(16).padStart(6,'0'));
  for(const side of [-1,1]){
    front(white,side*w*.43,2.5,6.9,.59,5,.59);
    if(kind==='health'){
      const u=side*w*.35;
      lit(0x23ac90,u,sign+3,1,3,.96,.6);
      lit(0x23ac90,u,sign+3,1,.96,3,.6);
    }
  }
  if(!k.detail)return;
  front(0xccc6bb,0,.18,4.25,w+7,.42,8.5);
  front(0x606971,0,.14,11.5,w+8,.37,6);
  if(w>=18&&kind!=='culture')parking(front,-w/2+2,10.95,3,.48);
  for(let i=-2;i<=2;i++)front(white,i*(w+4)/5,.35,11.5,1.7,.05,.14);
  for(const side of [-1,1]){
    const u=side*(w*.5+1.4);
    front(slate,u,2.46,5,.19,4.7,.19);
    lit(0xffde9b,u,4.95,5,.64,.52,.64);
    front(0x658447,u,.65,2.5,2.6,.92,3.8);
    k.tree(x+c*u+s*2.5,z-s*u+c*2.5,6);
    for(let j=0;j<3;j++)front(white,side*(w*.5+2-j*2.6),.41,7.5,.22,.13,1.9);
    for(let j=0;j<3;j++)front(slate,side*(1.6+j*1.45),.92,4.2,.18,1.12,.18);
  }
}

function building(region,id,name,kind,title,paint,accent,height,bearing=0,extras={}){
  const plan=outline(id),{x,z,angle,w,d}=plan,h=height||plan.h;
  const entry=title&&door(plan,bearing-angle);
  if(entry){
    const c=Math.cos(angle),s=Math.sin(angle);
    const offset=extras.compact?3:0;
    entrances.push({kind:extras.compact?'park':kind,x:x+c*entry.x+s*entry.z+offset*Math.sin(angle+entry.yaw),
      z:z-s*entry.x+c*entry.z+offset*Math.cos(angle+entry.yaw),
      angle:angle+entry.yaw,w:entry.width});
  }
  const top=h+(extras.extra??5);
  site(region,id,name,kind,x,z,angle,w/2+16,d/2+16,top,k=>{
    shell(k,plan,h,paint,accent,kind,extras.roof??0xa1a7a7,extras.secondary,extras.open);
    if(entry)arrival(k,entry,title,accent,h,kind,extras.compact);
    if(extras.draw)extras.draw(k,plan,h,entry);
    else if(plan.mask(0,0)){
      k.box(slate,0,h+1.4,0,Math.min(w*.28,18),2.8,Math.min(d*.32,12));
      if(k.detail)for(const i of [-1,1])k.shape(cylinder,white,i*3,h+3.2,0,3,1.2,3);
    }
  },{core:extras.core,mask:(u,v)=>plan.mask(u,v)||Math.hypot(u,v)<.5,
    bearing:entry?(angle+entry.yaw)*180/pi+20:undefined,...extras.camera});
}

function roofGarden(k,plan,h){
  const {w,d}=plan;
  if(!k.detail)return;
  for(let u=-w*.4;u<w*.4;u+=9)for(let v=-d*.4;v<d*.4;v+=9){
    if(!plan.mask(u-4,v-4)||!plan.mask(u+4,v+4)||!plan.mask(u-4,v+4)||!plan.mask(u+4,v-4))continue;
    const walk=Math.abs(v-4*Math.cos(u/13))<5||Math.abs(u)<5;
    k.box(walk?0xcdb992:0x75984d,u,h+.25,v,8.95,.5,8.95);
    if(walk){
      if(Math.sin(u+v)>0)k.light(0xffcd84,u+3,h+.91,v,.35,.82,.35);
    }else if(Math.sin(u+v)>0){
      k.box(0x664732,u,h+1.56,v,.36,2.3,.36);
      k.shape(foliage,0x4a7d42,u,h+3.6,v,5,4,5);
      k.shape(foliage,0x587e32,u+2,h+1.15,v+2,3,2,3);
    }
  }
}

function pitched(k,plan,h){
  k.shape(pyramid,tile,0,h+3.45,0,plan.w+1,7,plan.d+1);
}

// Campuses are batched by faculty rather than one mesh / view listener per
// lecture hall. Each building still has its own mask, orientation and roof.
function faculty(id,name,x,z,region){
  const blocks=Object.keys(footprints).filter(key=>key.startsWith(id)).map(key=>outline(key,[x,z]));
  const extent=new THREE.Box2();
  let height=0;
  for(const b of blocks){
    for(const p of b.paths[0])extent.expandByPoint(p);
    b.height=Math.max(10,b.h);
    height=Math.max(height,b.height+6);
  }
  const r=Math.max(-extent.min.x,-extent.min.y,extent.max.x,extent.max.y);
  site(region,id,name,'campus',x,z,0,r,r,height,k=>{
    for(const b of blocks){
      const {w,d,angle,height:h}=b;
      const a=b.x-x,v=b.z-z,hip=b.mask(a,v)&&w*d<1900&&d<32;
      const trim=region==='Bogor'?0x416886:0x99543a;
      shell(k,b,h,0xe4dbcc,trim,'campus',hip?tile:0x997969,true);
      if(k.detail)edges(b.paths[0],(p,q,len,u,z,yaw)=>{
        if(len<12)return;
        const face=k.frame(u,z,yaw);
        for(let y=3.8;y<h;y+=3.8)face(white,0,y,.42,len,.29,1.15);
        for(let j=2;j<len;j+=6)face(trim,j-len/2,h/2,.45,.47,h,1);
        k.frame(u,z,yaw,true)(gold,0,3.42,.8,len,.12,.16);
      });
      if(hip)k.shape(pyramid,tile,a,h+2.4,v,w+1,5,d+1,angle);
      else if(k.detail&&b.mask(a,v))k.frame(a,v,angle)(slate,0,h+.85,0,7,1.7,4);
    }
  },{mask:(u,v)=>blocks.some(b=>b.mask(u,v)),pitch:52});
}

// Barrel sections are continuous across the span, with a straight cut
// at each truss. The scalloped foyer below uses the mapped exterior.
function convention(k,plan,h){
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const u=side*(71+53*i),v=Math.abs(u)*.145,angle=-side*.145;
    const bay=k.frame(u,v,angle);
    const point=(a,y,b)=>[u+a*Math.cos(angle)+b*Math.sin(angle),y,v-a*Math.sin(angle)+b*Math.cos(angle)];
    const n=k.detail?14:6;
    const top=z=>h+7.8-5.8*(z/50)**2;
    bay(0x8294a0,0,h+.8,0,52.6,2.1,99);
    for(let j=0;j<n;j++){
      const a=100*j/n-50,b=a+100/n;
      const p=point(-26.6,top(a),a),q=point(26.6,top(a),a);
      const r=point(-26.6,top(b),b),s=point(26.6,top(b),b);
      panel(k.m,0xf6f7f6,p,r,s,q);
      for(const [l,t] of [[p,r],[q,s]])panel(k.m,0xa2b0b6,l,t,[t[0],h,t[2]],[l[0],h,l[2]]);
      if(k.detail)k.beam(0xd6dcdf,p,r,.3);
    }
    for(const z of [-50,50])bay(white,0,h+1,z,53.5,2.2,.64);
    bay(0xc1ccd1,0,h+7.9,0,7.5,1.1,61);
    bay(white,0,h+8.57,0,7.8,.28,61);
    const entranceZ=-68+v*.92;
    k.light(0xffda98,u,10,entranceZ-9.4,44,.35,.55);
    k.frame(u,v,angle,true)(0xffdc9b,0,h+1.8,-50.38,52.6,.36,.35);
    if(!k.detail)continue;
    for(const z of [-36,36]){
      const peak=point(-26,h+24,z);
      k.beam(slate,point(-26,top(z),z),peak,.36);
      k.beam(white,peak,point(-26,top(50),Math.sign(z)*50),.16);
      k.beam(white,peak,point(-26,top(5),Math.sign(z)*5),.16);
    }
    k.box(glass,u,6,entranceZ,38,11,5);
    k.box(white,u,10.8,entranceZ-4,44,1.2,11);
    k.text('HALL '+(side===1?5-i:6+i),u,7,entranceZ-2.7,13,pi,'#266883');
    for(const a of [-17,17])k.box(white,u+a,5,entranceZ-7,.8,10,.8);
  }
  k.box(0xedefee,0,h+2.8,-3,88,6,106);
  k.shape(vault,0xf3f6f6,4,h+5.7,-6,94,10,111);
  k.shape(cylinder,glass,49,9,-60,65,18,69);
  k.shape(cylinder,white,49,18,-60,68,1.1,70);
  k.shape(vault,0xf1f5f5,49,18,-60,65,8,65);
  k.text('ICE  BSD CITY',49,13,-94.9,24,pi,'#166887');
  if(k.detail)for(let i=-11;i<=11;i++){
    if(i>=1&&i<=3)continue;
    k.tree(i*26,-92+Math.abs(i)*3,8);
  }
}

function panel(m,color,a,b,c,d){
  const i=m.next;
  m.c.setHex(color);
  for(const p of [a,b,c,d])m.vertex(...p);
  m.indices.push(i,i+1,i+2,i,i+2,i+3);
}

function crystals(k,plan){
  const {m,detail}=k;
  // Stepped turf over the reading rooms, slit skylights along the slope.
  const rim=p=>[p.x,6.08,p.y],ridge=p=>[p.x*.51,17.7,p.y*.51-6];
  edges(plan.paths[0],(p,q,len,x,z)=>{
    panel(m,z>20?0x908b81:0x749448,rim(p),rim(q),ridge(q),ridge(p));
    if(detail&&len>11){
      k.beam(0xbac9ca,rim(p),ridge(p),.53);
      k.beam(0x5c7a82,[p.x+1,6.18,p.y],[p.x*.51+1,17.8,p.y*.51-6],.48);
    }
  });
  const top=plan.paths[0].map(p=>new THREE.Vector2(p.x*.51,p.y*.51-6));
  const start=m.next;
  m.c.setHex(0x84994c);
  for(const p of top)m.vertex(p.x,17.7,p.y);
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(top,[]))
    m.indices.push(start+c,start+b,start+a);
  // Stone ends slope independently. The slit windows face Lake Kenanga.
  for(const [x,z,w,d,h,yaw,rise] of [
    [-36,3,12,20,23,-.76,3],[-23,-9,14,24,31,-.45,-3],
    [-6,-11,14,26,39,-.17,3.5],[11,-8,13,24,33,.21,-4],
    [27,-4,12,21,28,.53,3],[37,9,10,18,22,.85,-2]
  ]){
    const face=k.frame(x,z,yaw),c=Math.cos(yaw),s=Math.sin(yaw);
    const point=(a,b,y)=>[x+a*c+b*s,y,z-a*s+b*c];
    const cap=(a,b)=>point(a,b,h+rise*a/w-1.2*b/d);
    const L=-w/2,R=w/2,F=d/2,B=-d/2;
    panel(m,0xaaa99e,cap(L,B),cap(L,F),cap(R,F),cap(R,B));
    for(const [a,b,u,v] of [[L,F,R,F],[R,F,R,B],[R,B,L,B],[L,B,L,F]])
      panel(m,0x8d8a82,point(a,b,6),point(u,v,6),cap(u,v),cap(a,b));
    face(glass,0,h*.5+3,F,w*.48,h-9,.35);
    if(!detail)continue;
    for(let i=0;i<5;i++)face(slate,(i-2)*w*.115,h*.5+3,F+.21,.22,h-9,.34);
    for(let j=12;j<h-3;j+=3.1){
      face(0x485453,0,j,F+.27,w*.5,.3,.29);
      if(j%2<1)k.frame(x,z,yaw,true)(0xffd67f,0,j+.71,F+.23,w*.41,.42,.1);
      for(const side of [-1,1]){
        const f=(j%4-2)*d*.15;
        face(j%3<1?0x726e67:0xa59f91,side*w/2,j,f,.21,1.2,d*.32);
      }
    }
  }
}

function joglo(k,id){
  const mosque=id==='mui',w=mosque?59:70,d=mosque?51:47;
  k.box(0xe7d9be,0,4,0,w,8,d);
  k.box(0x563e35,0,5,0,w+.5,4,d+.5);
  for(let i=0;i<3;i++){
    const a=w+7-i*17,b=d+7-i*16;
    k.shape(pyramid,i===0?0xad462e:0x913825,0,12+i*5,0,a,10,b);
    if(i<2)k.box(0xd6bf97,0,11.8+i*5,0,a-19,2.7,b-17);
  }
  for(const s of [-1,1])for(let j=-5;j<=5;j++){
    k.box(white,j*w*.095,4,s*(d*.5+1),.78,8,.78);
    if(k.detail)k.light(0xffcd7e,j*w*.095,7,s*(d*.5+1.5),.34,.51,.25);
  }
  if(mosque){
    k.shape(cylinder,white,34,15,-23,4,30,4);
    k.shape(pyramid,tile,34,32,-23,7,6,7);
    k.light(gold,34,35,-23,.54,2,.54);
  }
  k.text(mosque?'MASJID UI':'BALAIRUNG UI',0,6,d*.5+1.6,18);
}

function fins(k,plan,h,entry){
  const {x,z,yaw,width}=entry,side=k.frame(x,z,yaw);
  for(let i=-4;i<=4;i++){
    const u=i*width*.11;
    side(i%2?0xd8b977:0x457f92,u,h*.68,1.35,1.38,h*.55,1.6);
    if(k.detail)side(white,u,h*.68,2.15,.26,h*.56,.3);
  }
  side(white,0,h-.5,1,width+2,1.3,3.6);
}
function mallFront(k,plan,h,entry){
  const {x,z,yaw,width}=entry,side=k.frame(x,z,yaw);
  const colors=[0xf0a13d,0x8bae4e,0x42699b,0x60b4c3];
  for(let j=-3;j<=3;j++)side(colors[(j+3)%4],j*width/7,h*.71,1.2,width/7-.25,h*.39,1.5);
  for(const s of [-1,1]){
    const u=plan.w*.26*s;
    k.box(0x818689,u,h+.75,0,plan.w*.23,1.5,plan.d*.46);
    if(k.detail)for(let j=-1;j<=1;j++){
      k.box(0xc8cece,u,h+2.1,j*plan.d*.14,plan.w*.18,1.2,5);
      for(let i=-1;i<=1;i++)k.shape(cylinder,slate,u+i*3.4,h+2.78,j*plan.d*.14,2.6,.24,2.6);
    }
  }
  k.shape(vault,0x7a9ba9,0,h,0,plan.w*.15,6,plan.d*.62);
}
function revo(k,plan,h,entry){
  const {x,z,yaw}=entry;
  const side=k.frame(x,z,yaw);
  for(let j=-7;j<=7;j++){
    side(j%2?0xb34130:0xf3632d,j*2.25,15,1.1+Math.cos(j*.52),2.16,10,2.4);
    side(white,j*2.25,21+Math.cos(j*.5),1.3,2.33,1,3.2);
  }
  for(const t of [-1,1])side(0x494b4d,t*18,13,1,2.4,17,3.8);
}

const bsd='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',tng='Tangerang',bks='Bekasi';
bsdSites(bsd,site,entrances,outline,shell,edges);
building(bsd,'iceBsd','Indonesia Convention Exhibition · ICE BSD','culture','ICE',0x82a1ac,0x365979,12,pi*1.5,
  {extra:25,roof:0xe5e9eb,draw:convention,camera:{pitch:48,bearing:-54,zoom:775,portrait:[972,-23,48]}});
building(bsd,'santikaIce','Hotel Santika Premiere · ICE BSD','hotel','SANTIKA',0xe9e6de,0x766454,41,-1.9);
building(bsd,'gop','Green Office Park · Traveloka Campus','office','TRAVELOKA',0x64828a,0x225970,22,0,{draw:roofGarden});
building(bsd,'sml','Sinar Mas Land Plaza · BSD','office','SINAR MAS LAND',0x526c70,0x9a5333,19,pi,{draw:roofGarden});
building(bsd,'monash','Monash University Indonesia · BSD','campus','MONASH',0x697c88,0x24455c,26,pi,{draw:fins});
building(bsd,'living','Living Plaza Bintaro','mall','LIVING PLAZA',0xf1ecdf,0xbe4030,16,.3,{draw:mallFront});
building(bsd,'santika','Hotel Santika Premiere Bintaro','hotel','SANTIKA',0xdbcab9,0x76614e,46,1.55);
building(bsd,'unpam','Universitas Pamulang · Kampus Viktor','campus','UNPAM',0xe9d2a0,0x235586,37,0,{draw:fins});
building(bsd,'ursula','Sekolah Santa Ursula BSD','campus','SANTA URSULA',0xf0dfc9,0x965349,12,0,{roof:tile});
for(let i=1;i<=3;i++)building(bsd,'sky'+i,i===1?'Sky House BSD · Apartemen':'','apartments',i===1?'SKY HOUSE':'',
  0xe6ded0,0x525e69,110,1.57,{camera:{zoom:305}});

building(tng,'uph','Universitas Pelita Harapan · Lippo Karawaci','campus','UPH',0xdbbe92,0x644635,31,pi,{draw:fins});
building(tng,'uph2','','campus','',0xdcc5af,0x8d5f4b,20);
building(tng,'uph3','','campus','',0xe2cfb5,0x754933,16,0,{roof:tile});
building(tng,'sph','Sekolah Pelita Harapan · Lippo Village','campus','SPH',0xf1e6ce,0x264875,12,0,{extra:8,draw:pitched});
building(tng,'sph2','','campus','',0xe8d6b6,0x814533,12,0,{extra:8,draw:pitched});
building(tng,'siloam','Siloam Hospitals Lippo Village','health','SILOAM',0xe8ebeb,0x137c7b,36,1.5,{draw:fins});
building(tng,'medicine','Fakultas Kedokteran UPH','campus','FK UPH',0xd6e0e1,0x316285,28,pi);
building(tng,'citra','Citra Raya · Pusat belanja Cikupa','mall','CITRA RAYA',0xebd6bc,0x3365a3,13,0,{roof:0x8d9fab});
building(tng,'amaris','Amaris Hotel Citra Raya','hotel','AMARIS',0xebe5d8,0xc44537,25,0,{draw:fins});

building(bks,'pakuwon','Pakuwon Mall Bekasi','mall','PAKUWON MALL',0xd9c3ac,0x906044,44,-1.2,
  {draw:roofGarden,camera:{zoom:306,pitch:40}});
for(const id of ['tpa','tpb'])building(bks,id,'','apartments','',0xe5daca,0x89725d,147);
building(bks,'revo','Revo Town · Bekasi','mall','REVO TOWN',0xebe2d5,0xbb442d,22,-pi/2,{draw:revo});
building(bks,'metropolitan','Metropolitan Mall Bekasi · Kalimalang','mall','METROPOLITAN',0xe9e6d9,0x31647e,19,pi);
building(bks,'horison','Hotel Horison Bekasi · Kalimalang','hotel','HORISON',0xe4cfb8,0x766052,37,pi);
for(let i=0;i<10;i++)building(bks,'meik'+i,i===4?'Meikarta · Lippo Cikarang':'','apartments',i===4?'MEIKARTA':'',
  i%2?0xd8d7cd:0xe6ddd2,i%3?0x536579:0x947056,0,0,{camera:{zoom:435,bearing:29,pitch:44}});

building(bog,'ipb','IPB University · Rektorat Dramaga','campus','IPB UNIVERSITY',0xf0e5ca,0x26558a,19,pi,{draw:fins});
building(bog,'ipbLibrary','Perpustakaan IPB Dramaga','campus','PERPUSTAKAAN',0xe4dbcb,0x445c76,11);
building(bog,'ipbGym','Gymnasium IPB','campus','IPB',0xcbd5dd,0x2a5f8b,12,0,
  {draw:(k,p,h)=>k.shape(vault,0x98aaba,0,h-.1,0,p.w,p.d*.28,p.d),extra:8});
building(bog,'ipbBaranang','IPB · Kampus Baranangsiang','campus','IPB',0xf0e6d4,0x824731,12,1.55,{roof:tile});
building(bog,'resort','Novotel Bogor Golf Resort','hotel','NOVOTEL',0xe2c9ac,0x633d30,15,0,{extra:8,draw:pitched});
for(const wing of ['resort2','resort3','resort4'])
  building(bog,wing,'','hotel','',0xe7d4b6,0x623c2c,9,0,{extra:8,draw:pitched});
faculty('dramaga','IPB · Kompleks fakultas Dramaga',-12018,41755,bog);
building(dep,'crystal','Perpustakaan Pusat UI · Crystal of Knowledge','campus','PERPUSTAKAAN UI',0x665f54,0x414b45,6,.1,
  {roof:0x779448,draw:crystals,extra:36,camera:{zoom:163,pitch:40}});
site(dep,'balairung','Balairung Universitas Indonesia','campus',-397,20575,1.39,40,29,28,joglo);
site(dep,'mui','Masjid Ukhuwah Islamiyah UI','culture',-445,20410,1.15,39,33,37,joglo);
for(const [id,title,x,z] of [
  ['engineering','Teknik',-1323,19883],['feb','Ekonomi dan Bisnis',-1046,19724],
  ['fib','Ilmu Pengetahuan Budaya',-629,19897],['fisip','Ilmu Sosial dan Ilmu Politik',-551,19968],
  ['law','Hukum',-342,20296],['fkm','Kesehatan Masyarakat',-669,21033],
  ['fmipa','Matematika dan IPA',-1039,20855],['medical','Kedokteran',-499,20871],
  ['nurse','Ilmu Keperawatan',-906,20994],['psychology','Psikologi',-437,20089],
  ['vokasi','Program Vokasi',-1493,20442],['sport','Kompleks olahraga',-1481,20534]
])faculty(id,'UI · '+(['sport','vokasi'].includes(id)?'':'Fakultas ')+title,x,z,dep);
building(dep,'rsui','Rumah Sakit Universitas Indonesia · RSUI','health','RSUI',0xeae6dd,0x288382,22,1.55,{camera:{zoom:167}});
building(dep,'rsTower','','health','',0xe7e6df,0x338184,63);
building(dep,'detos','Depok Town Square · Margonda','mall','DETOS',0x467eb2,0x20539a,19,1.55,{draw:mallFront,camera:{zoom:201}});
building(dep,'margonda','Margonda Residence · Depok','apartments','',0xddd1b6,0x997252,107);
building(dep,'savero','Savero Hotel Margonda','hotel','SAVERO',0xf3ece3,0x684b41,39,1.55);
building(dep,'wiyata','Hotel Bumi Wiyata · Margonda','hotel','BUMI WIYATA',0xeddbc1,0x824d38,16,1.35,{extra:8,draw:pitched});
building(dep,'wiyata2','','hotel','',0xe7d6be,0x754a38,12,0,{extra:8,draw:pitched});
building(bog,'jungleGate','JungleLand · Gerbang utama','culture','JUNGLELAND',0xd6ad7d,0x8d482a,11,.55,{roof:tile});

// Roof lines sampled in metres from the high-resolution Jakarta meshes.
// Preserve the existing tower and its podium at both detail levels.
const mori=[[40.5,10.3],[39.6,16.5],[35.5,19.6],[-41,19.6],[-39.8,-8.3],[-36.5,-12.4],[-32.4,-13.7],[-32.3,-19.6],[-7.8,-19.6],[-7.6,-13.3],[3.7,-10.3],[5.6,-5],[41,-4.4]]
  // The detailed tower has a slightly wider cornice than the mapped outline.
  .map(([u,v])=>[u*1.015,v*1.065]).reverse();
const crowns=[
  ['astra','Menara Astra · Sudirman',-1526,2864,261,0xa0e8ff,'ASTRA',
    [[-18,-29.5],[-24,-28],[-32,-24],[-38,-18],[-42,-10],[-43,-2],[-42,6],[-38,14],[-32,20],[-24,24],[17,30],[23,29],[31,25],[37,19],[41,11],[42,3],[41,-6],[37,-13],[31,-19],[23,-23]]],
  ['gama','Gama Tower · Kuningan',-143,4729,286,0xffd18a,'',
    Array.from({length:24},(_,i)=>[16*Math.sin(i*pi/12),16*Math.cos(i*pi/12)])],
  ['sahid','Sahid Sudirman Center',-1829,3281,261,0xb2e0f3,'SAHID',
    [[25,-25],[-28,-22],[-25,25],[27,22]]],
  ['mandarin','Mandarin Oriental · Thamrin',-1268,1657,115,0xffce70,'MANDARIN ORIENTAL',
    [[9,-23],[-20,-4],[-20,6],[11,24],[20,18],[19,-18]]],
  ['mori','Jakarta Mori Tower · Sudirman',-2206.7,3897.7,268,0xd8efff,'JAKARTA MORI TOWER',
    mori],
  ['thamrin','Menara Thamrin',-1427,486,94,0xc4e1ef,'MENARA THAMRIN',
    [[9,-22],[-20,-20],[-30,-15],[-30,-9],[-19,11],[-15,14],[9,22]]]
];
for(const [id,name,x,z,h,tint,title,points] of crowns){
  const path=points.map(([u,v])=>new THREE.Vector2(u,v)).reverse();
  site('Jakarta',id,name,id==='mandarin'?'hotel':'office',x,z,id==='mori'?.6788:0,46,33,h+21,k=>{
    let best;
    edges(path,(p,q,len,a,b,yaw)=>{
      const lit=k.frame(a,b,yaw,true);
      lit(tint,0,h+.28,.18,len+.22,.54,.42);
      if(k.detail){
        k.frame(a,b,yaw)(slate,0,h-.31,.06,len+.14,.48,.55);
        if(id==='gama')lit(tint,0,h-1,.31,.25,2.8,.3);
      }
      if(!best||len>best.len)best={a,b,yaw,len};
    });
    if(title){
      const {a,b,yaw,len}=best,w=Math.min(id==='mori'?34:21,len*.75),y=h-(id==='mori'?7:2);
      k.frame(a,b,yaw)(0x234457,0,y,.68,w,w*.17,.72);
      k.text(title,a+Math.sin(yaw)*1.5,y,b+Math.cos(yaw)*1.5,w,yaw);
    }
    if(id==='gama')k.light(0xff4539,0,306,0,.76,.74,.76);
  },{overlay:true,scaled:true,pitch:28,bearing:id==='thamrin'?110:18});
}
excursions(site,entrances);
citySites(building,edges,roofGarden);
recreation(site,entrances);
jakartaSites({site,building,outline,shell,edges,facade});
pertaminaSites({site});
bumnSites({site,outline});
mountPlans(pikLandmarks.map(o=>({...o,group:pikGroup})),{site,outline},false);
bodetabekSites({site,building,outline,edges,facade});
for(const add of [iconSites,transitSites,healthSites,retailSites,staySites])add({site,building,outline,edges,facade});
