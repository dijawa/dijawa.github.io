import * as THREE from 'three';
import { builder, signPanel } from './venues.js';
import { shop } from './shops.js';

const silver=0xd3dadd, grey=0x657580, glass=0x264855, white=0xf8f3dd;
const red=0xc93629, yellow=0xf1b62a, blue=0x1965a3;
// Shared depth bias just ahead of the painted asphalt. Keep normal depth
// testing so that vehicles, pillars and bridges can still cover the stripes.
const paint=new THREE.MeshLambertMaterial({color:white,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-10});
const lit=new THREE.MeshBasicMaterial({vertexColors:true});
function markings(m,draw){
  const stripes=builder(0,0);
  draw(stripes.frame(0,0,0));
  const group=stripes.finish();
  group.children[0].material=paint;
  group.children[0].castShadow=false;
  m.group.add(group);
}

function panel(m,label,bg,x,y,z,w,h,a){
  if(typeof document==='undefined')return;
  const p=signPanel(label,bg,w,h);
  p.position.set(x,y,z);
  p.rotation.y=a;
  m.group.add(p);
}

export function roadside(rows,detail){
  const m=builder(0,0);
  for(const {kind,row:[x,n,a,b,c]} of rows){
    const box=m.frame(x,-n,a);
    const text=(label,bg,u,y,v,w,h,rotation=0)=>panel(m,label,bg,
      x+Math.cos(a)*u+Math.sin(a)*v,y,-n-Math.sin(a)*u+Math.cos(a)*v,w,h,a+rotation);
    if(kind==='lots'){
      if(b==='convenience'){
        shop({box,light:m.frame(x,-n,a,true),text,detail},c);
        continue;
      }
      const rest=b==='rest';
      const w=rest?66:26,d=rest?42:20;
      box(0x999a94,0,.84,0,w,.55,d);
      if(rest || Math.round(x)%4===0){
        const offset=rest?25:-11.4;
        box(grey,offset,6,-7,.55,12,.55);
        box(blue,offset,11,-7,11,5,.46);
        box(yellow,offset,9.1,-6.71,10.95,.58,.14);
        if(detail)text('JELAJAH NUSANTARA','#1965a3',offset,11.4,-6.72,10.2,1.89);
      }
      if(rest){
        const z=-12;
        box(white,0,3.4,z,w*.9,4.9,7);
        box(glass,0,3.15,z+3.56,w*.83,3.45,.16);
        for(const [i,color] of [red,yellow,blue].entries())box(color,0,5.85-i*.36,z+3.96,w*.94,.36,1.4);
        box(silver,0,6,z,w*.93,.28,8);
        if(detail){
          for(let i=-w*.4;i<=w*.41;i+=3)box(white,i,3,z+3.74,.15,3.7,.23);
          text('REST AREA   •   MAKAN   •   MINIMARKET','#175898',0,5.57,z+4.72,26,1.38);
        }
      }
      {
        const u=rest?-16:0,v=rest?6:1;
        box(white,u,7,v,21,.75,12);
        box(red,u,7.46,v,21.15,.55,12.1);
        for(const i of [-7,0,7]){
          box(white,u+i,4,v,.72,6,.72);
          box(0xabab9e,u+i,1.3,v,1.84,.34,7);
          for(const side of [-1,1]){
            box(red,u+i,2.34,v+side*2,1.1,1.75,.91);
            box(glass,u+i,2.77,v+side*2,1.14,.62,.95);
            if(detail)box(white,u+i,3.21,v+side*2,1.26,.26,1.11);
          }
        }
        box(grey,u+11,4.5,v+6,.47,7,.47);
        box(red,u+11,7,v+6,3.1,2,.43);
        if(detail)text('SPBU','#b32926',u+11,7,v+6.24,3,1.2);
        if(rest)for(let j=0;j<8;j++){
          box(white,3+j*3.4,1.15,8,.1,.05,6.3);
          if(j%3){
            box(j%2?silver:blue,1.3+j*3.4,1.78,8,2,1.3,4.5);
            box(glass,1.3+j*3.4,2.52,8,1.85,.6,2.9);
          }
        }
      }
    }else if(kind==='jpo'){
      const side=b/2+2;
      box(silver,0,7.65,0,3.7,.75,side*2+3);
      if(!detail)box(blue,0,10.8,0,4,.46,side*2+3);
      else for(const s of [-1,1])box(blue,s*1.76,10.8,0,.48,.46,side*2+3);
      for(const s of [-1,1]){
        box(grey,0,4,s*side,1.3,7,1.4);
        box(white,s*1.76,8.56,0,.14,1.1,side*2+3);
        for(let i=-side;i<=side;i+=2.5)box(grey,s*1.74,9.35,i,.15,2.85,.15);
        const count=detail?32:12;
        for(let i=0;i<count;i++){
          const h=(1-i/count)*6.8;
          box(silver,s*(1.7+(i+.5)*13/count),1.1+h/2,s*side,13/count+.02,h,2.4);
          if(detail)for(const d of [-1.1,1.1])box(grey,s*(1.7+(i+.5)*13/count),1.62+h,s*side+d,13/count,.95,.08);
        }
      }
    }else if(kind==='sign'){
      const bg=c?'#165e9f':'#126242';
      box(grey,0,5,-11,.36,9,.36);
      box(grey,0,8.7,-7,.35,.31,8.2);
      box(c?blue:0x146843,0,8.24,-5.8,.28,2.55,9);
      if(detail)text((c?'↖  ':'↑  ')+b,bg,-.17,8.24,-5.8,8.76,2.3,-Math.PI/2);
    }
  }
  return m.finish();
}

export function crossingModel(x,n,a,width,offset){
  const m=builder(x,-n),box=m.frame(0,0,0),arms=[],lamps=[];
  markings(m,stripe=>{
    for(const s of [-1,1])stripe(white,-s*(offset+.84),1.23,-s*width/4,.37,.05,width/2);
  });
  for(const s of [-1,1]){
    const u=-offset*s,v=-s*(width/2+.42);
    box(0x414246,u,2.3,v,.76,2.35,.72);
    for(let i=0;i<4;i++)box(yellow,u,1.37+i*.52,v,.79,.21,.74);
    box(grey,u,3.6,v,.16,4.9,.16);
    box(0x262e32,u,4.9,v,.38,.8,1.84);
    for(const d of [-1,1]){
      const lamp=builder(u-s*.23,v+d*.45);
      lamp.frame(0,0,0)(0xff281b,0,4.9,0,.15,.56,.54);
      const light=lamp.finish();
      light.children[0].material=lit;
      m.group.add(light);
      lamps.push(light);
    }
    for(const d of [-1,1]){
      const slat=builder(u,v);
      slat.frame(0,0,0)(yellow,0,0,0,.22,.24,2.16);
      const cross=slat.finish();
      cross.position.y=5.97;
      cross.rotation.x=d*.5;
      m.group.add(cross);
    }
    arms.push(barrier(m,u,v,s,width/2+.35));
  }
  m.group.rotation.y=a;
  return {group:m.finish(),arms,lamps};
}

function barrier(m,u,v,sign,length){
  const rod=builder(u,v),box=rod.frame(0,0,0);
  const count=Math.ceil(length/.6);
  for(let i=0;i<count;i++)box(i%2?white:red,0,0,sign*length*(i+.5)/count,.21,.24,length/count);
  const pivot=rod.finish();
  pivot.position.y=2.36;
  m.group.add(pivot);
  return open=>{pivot.rotation.x=-sign*open*1.43;};
}

export function tollModel(x,n,a,count,pitch){
  const m=builder(x,-n),box=m.frame(0,0,0),arms=[];
  const width=count*pitch;
  box(blue,0,7.7,0,9,.84,width+2);
  box(yellow,0,8.23,0,9.1,.31,width+2.15);
  box(white,0,8.54,0,9.2,.38,width+2.23);
  for(let j=0;j<=count;j++){
    const v=(j-count/2)*pitch;
    box(0xb0ada5,0,1.39,v,12,.42,1.1);
    box(yellow,0,3.15,v,3.12,3.4,1.05);
    box(glass,0,3.8,v,3.14,1.43,1.11);
    for(const s of [-1,1]){
      box(blue,s*2.2,4.46,v,.42,5.91,.52);
      box(yellow,s*4.3,2,v,.56,1.2,.76);
    }
    if(j<count){
      const mid=v+pitch/2;
      box(0x1d3841,-3.7,6.8,mid,.45,1,2.02);
      box(0x56ed8d,-3.96,6.8,mid,.11,.48,.88);
      arms.push(barrier(m,2.8,v,1,pitch-.6));
    }
  }
  if(pitch>7)for(let j=0;j<count;j++){
    const v=(j+.5-count/2)*pitch;
    for(const d of [-1,1])box(0xb0ada5,0,1.6,v+d*(pitch/4+1.1),11,.71,pitch/2-2.25);
  }
  if(typeof document!=='undefined')for(const s of [-1,1])panel(m,'GERBANG TOL','#145698',s*4.62,8,0,Math.min(width,10),1.4,s*Math.PI/2);
  m.group.rotation.y=a;
  return {group:m.finish(),arms};
}

export function signalModel(x,n,a,width){
  const m=builder(x,-n),box=m.frame(0,0,0);
  // Local +X points away from the junction, incoming traffic drives on the left.
  box(grey,0,3.9,width/2+.38,.23,5.68,.23);
  box(grey,0,6.61,width/2-1.35,.24,.24,3.62);
  box(0x242b30,0,5.97,width/2-2.5,.62,2.31,.87);
  const lamps=[0xf53629,0xffbc21,0x28ed6a].map((color,i)=>{
    const bulb=builder(.34,width/2-2.5);
    bulb.frame(0,0,0)(color,0,6.69-i*.72,0,.13,.52,.56);
    const g=bulb.finish();
    g.children[0].material=lit;
    m.group.add(g);
    return g;
  });
  markings(m,stripe=>{
    for(let v=-width/2+.62;v<width/2;v+=.98)stripe(white,-1.6,1.23,v,2.76,.05,.53);
    stripe(white,.55,1.23,width/4,.29,.05,width/2);
  });
  m.group.rotation.y=a;
  return {group:m.finish(),lamps};
}

