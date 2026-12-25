import * as THREE from 'three';
import { onGrid } from '../outage.js';
import { builder } from './venues.js';
import { motorcycle } from './shops.js';
import { designs, brands } from './dining-designs.js';
import { daerah } from './dining-daerah.js';
import { gable, hip, horns, sails, trapeze } from './roofs.js';

const white=0xf8f3e8,cream=0xefe2c6,coal=0x2b3036,glass=0x35596a,wood=0x8c5a37,dark=0x4a3527;
const red=0xc9302c,tile=0x9a4a2e,green=0x2f7a52,gold=0xf0b43a,concrete=0xb7b2a7,warm=0xffd08a;
const barrel=new THREE.CylinderGeometry(.5,.5,1,12);
const parasol=new THREE.ConeGeometry(.5,1,8);
const leaf=new THREE.IcosahedronGeometry(.5,0);

export const plots=[[7,6],[3.6,5],[.7,.7]];

// One canvas for every sign in a map cell. Released together with its meshes.
export function signAtlas(){
  const cells=[],pos=[],uv=[],index=[];
  return {
    add(label,bg,fg,x,y,z,w,h,a){
      const key=label+bg,at=cells.findIndex(c=>c.key===key),slot=at<0?cells.length:at;
      if(at<0)cells.push({key,label,bg,fg,ratio:w/h});
      const c=Math.cos(a)*w/2,s=Math.sin(a)*w/2,i=pos.length/3;
      pos.push(x-c,y-h/2,z+s,x+c,y-h/2,z-s,x+c,y+h/2,z-s,x-c,y+h/2,z+s);
      uv.push([slot,0,0],[slot,1,0],[slot,1,1],[slot,0,1]);
      index.push(i,i+1,i+2,i,i+2,i+3);
    },
    finish(group){
      if(!cells.length)return;
      const columns=cells.length>24?2:1,rows=Math.ceil(cells.length/columns);
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv.flatMap(([slot,u,v])=>
        [(slot%columns+.01+.98*u)/columns,1-(Math.floor(slot/columns)+.97-.94*v)/rows]),2));
      geo.setIndex(index);
      const material=onGrid(new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));
      if(typeof document!=='undefined'){
        const canvas=document.createElement('canvas'),W=384,H=72;
        canvas.width=W*columns;canvas.height=H*rows;
        const ctx=canvas.getContext('2d');
        ctx.textAlign='center';ctx.textBaseline='middle';
        cells.forEach(({label,bg,fg,ratio},i)=>{
          const x=i%columns*W,y=Math.floor(i/columns)*H;
          ctx.fillStyle=bg;ctx.fillRect(x,y,W,H);
          // Counter the stretch of the panel so letters keep their proportions.
          const squeeze=W/H/ratio;
          ctx.save();
          ctx.translate(x+W/2,y+H/2+3);
          ctx.scale(squeeze,1);
          ctx.fillStyle=fg;
          const room=(W-26)/squeeze;
          let size=50;
          ctx.font='800 '+size+'px sans-serif';
          const width=ctx.measureText(label).width;
          if(width>room*1.2){
            size=Math.max(20,size*room*1.2/width);
            ctx.font='800 '+size+'px sans-serif';
          }
          ctx.fillText(label,0,0,room);
          ctx.restore();
        });
        const map=new THREE.CanvasTexture(canvas);
        map.colorSpace=THREE.SRGBColorSpace;
        map.anisotropy=4;
        material.map=map;
      }
      group.add(new THREE.Mesh(geo,material));
      group.addEventListener('removed',()=>{material.map?.dispose();material.dispose();});
    }
  };
}

// Local X runs along the street, local Z faces it.
function local3(m,x,z,a,detail){
  const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
  return {
    detail,at,box:m.frame(x,z,a),light:m.frame(x,z,a,true),
    shape(geo,color,u,y,v,w,h,d,turn=0){const [p,q]=at(u,v);m.shape(geo,color,p,y,q,w,h,d,a+turn);},
    turned(u,v,turn){const [p,q]=at(u,v);return m.frame(p,q,a+turn);}
  };
}

function seating(k,accent,shade){
  const {box,shape}=k;
  for(const u of [2.2,5]){
    box(wood,u,1.95,3.6,1.3,.12,.9);
    box(coal,u,1.5,3.6,.12,.8,.12);
    for(const s of [-1,1])box(accent,u+s*.95,1.45,3.6,.5,.6,.55);
    if(shade)shape(parasol,accent,u,3.7,3.6,2.5,.9,2.5);
  }
}

function gonjong(k,color,w,y,v,d,rise){
  k.shape(horns,color,0,y,v,w,rise+1.2,d);
  if(k.detail)for(const t of [-1,1])k.box(gold,t*w*.495,y+rise+1.5,v,.12,.8,.12);
}

function freestanding(k,style,sign,seed){
  const [,,,wall,accent,form]=style,{box,light,shape,detail}=k;
  box(0xa9a499,0,.78,0,14,.7,12);
  if(daerah[form])return daerah[form](k,style,sign,seed,true);
  if(form==='tent'){
    // Street stall under a tarpaulin with a printed cloth.
    for(const s of [-1,1])for(const v of [-4,2.6])box(coal,s*4.8,2.6,v,.12,3.2,.12);
    box(accent,0,4.3,-2.2,10.4,.16,4.2);
    box(accent,0,4.15,1.4,10.4,.14,3);
    box(white,0,3.1,2.72,9.8,1.7,.06);
    sign(0,3.1,2.8,9.4,1.6);
    box(wood,-2.6,1.75,-.6,3.4,1.2,1);
    if(detail){
      for(let i=-4;i<=4;i++)light(warm,i*1.1,4,2.9,.18,.2,.18);
      box(0x9fb7b5,-2.6,2.7,-.6,2.6,.7,.8);
      for(let j=0;j<2;j++){
        box(wood,2.4,1.9,-2.6+j*2.6,3.2,.12,.8);
        for(const s of [-1,1])box(red,2.4,1.45,-2.6+j*2.6+s*.85,2.8,.5,.4);
      }
      for(let i=0;i<3;i++)motorcycle(box,-5+i*1.2,4.6,[coal,red,0x2a6da5][i]);
    }
    return;
  }
  if(form==='saung'){
    // Open pavilions on posts.
    for(const [u,v,w,d] of [[0,-2.8,12.6,5.6],[-3.9,2.3,4.6,3.4],[3.9,2.3,4.6,3.4]]){
      box(wood,u,1.45,v,w,.6,d);
      for(const s of [-1,1])for(const t of [-1,1])box(dark,u+s*w*.44,2.9,v+t*d*.42,.2,3.4,.2);
      shape(hip,v<0?tile:0x8d6b45,u,v<0?5.9:5.4,v,w+1,v<0?2.8:2,d+1);
      if(detail)for(let i=-1;i<=1;i++)box(accent,u+i*w*.28,2,v,w*.15,.5,d*.4);
    }
    box(accent,0,4.35,.45,8.6,1.3,.24);
    sign(0,4.35,.62,8.4,1.2);
    return;
  }
  const joglo=form==='joglo',shed=form==='warung',house=form==='house',japan=form==='japan',hat=form==='hat';
  const pagoda=form==='chinese',minang=form==='gonjong',steel=form==='steel',coffee=form==='coffee';
  const low=joglo||shed||house||japan||hat||pagoda||minang,h=low?3.9:steel?6.2:5;
  const top=1.1+h;
  box(wall,0,1.1+h/2,-2.3,12.8,h,7);
  // Storefront: glazed, or open to the street with a counter.
  if(shed){
    box(dark,0,2.75,1.24,11.6,3,.14);
    box(wood,-2.8,1.75,1.55,5.4,1.2,.8);
    box(0xa9c6c4,-2.8,2.75,1.5,5.2,.8,.6);
    box(accent,0,4.5,2.4,13,.18,2.4);
    if(detail)for(let i=-5;i<=5;i++)box(i%2?gold:0xc4582c,-2.8+i*.45,2.6,1.62,.34,.22,.4);
  }else{
    box(glass,0,2.85,1.24,11.4,3,.14);
    if(detail)for(let i=-4;i<=4;i++)box(japan||joglo?wood:coal,i*1.42,2.85,1.34,.12,3,.12);
    light(warm,0,1.1+Math.min(h,4)-.2,1.4,11,.1,.1);
  }
  if(minang){
    box(accent,0,4.75,1.8,13.4,1.5,.4);
    sign(0,4.75,2.04,11.4,1.35);
    gonjong(k,0x7d3526,14,5,-2.3,8.4,4.4);
    // A smaller pair of horns over the entrance.
    gonjong(k,0x7d3526,6.4,5.65,1.7,3.4,2.2);
    if(detail){
      for(const s of [-1,1])box(accent,s*6,3,1.9,.4,3.8,.4);
      for(let i=0;i<7;i++)shape(barrel,i%2?white:0xb5442a,-3.6+i*.6,2.2+(i%3)*.4,1.45,.45,.2,.3);
    }
  }else if(joglo){
    shape(trapeze,tile,0,6.1,-1.8,15,2,10.4);
    shape(hip,tile,0,8.4,-1.8,8,2.8,5.6);
    box(dark,0,7.15,-1.8,8.1,.25,5.7);
    for(const s of [-1,1])for(const u of [1,3.1,6])box(wood,s*u,3,2.6,.28,3.9,.28);
    box(accent,0,4.6,3.1,7.8,1.2,.3);
    sign(0,4.6,3.3,7.5,1.08);
  }else if(shed||house){
    shape(gable,seed%3?tile:0x6f7a7f,0,5,-2.2,13.8,2.7,8.4);
    box(accent,0,shed?5.35:4.9,2.6,shed?11:9,1.35,.28);
    sign(0,shed?5.35:4.9,2.78,shed?10.7:8.7,1.22);
    if(house){
      box(accent,0,4.2,2,13.2,.2,1.8);
      if(detail)for(const s of [-1,1])shape(leaf,0x4f7d43,s*5.9,2,2.4,1.4,1.8,1.4);
    }
  }else if(japan||pagoda){
    const cap=japan?0x3f474c:accent;
    shape(trapeze,cap,0,5.7,-2.2,14.6,1.3,9);
    shape(gable,cap,0,6.2,-2.2,10,1.9,5.4);
    if(pagoda){
      // Upswept corners and red posts.
      for(const s of [-1,1])for(const v of [-6.4,2])box(gold,s*7,5.6,v,.7,.5,.7);
      for(const s of [-1,1])for(const u of [2.2,6])box(red,s*u,3,1.9,.34,3.8,.34);
    }else if(detail)for(let i=-3;i<=3;i++)box(accent,i*.8-3,3.75,1.6,.7,.9,.06);
    box(accent,0,4.55,2.1,9.4,1.35,.3);
    sign(0,4.55,2.3,9.1,1.22);
    if(detail)for(const s of [-1,1])light(0xf05a3c,s*5.6,3.8,2.3,.6,.8,.6);
  }else if(hat){
    shape(trapeze,accent,0,6.2,-2.2,14.4,2.4,9);
    shape(trapeze,accent,0,8,-2.2,7.2,1.3,4.6);
    box(white,0,7.35,-2.2,7.6,.16,4.8);
    box(accent,0,4.6,2.1,8.4,1.4,.3);
    sign(0,4.6,2.3,8.1,1.28);
  }else{
    box(steel?accent:0x8b8f8f,0,top+.12,-2.3,13.1,.3,7.3);
    // Coloured blade with a second sign, visible along the street.
    if(!steel){
      box(accent,-5.2,(top+2.2)/2+.5,1.3,2.4,top+1.1,1);
      box(accent,.9,top-.75,1.7,10.2,1.7,.6);
      sign(.9,top-.75,2.03,9.6,1.5);
      box(coffee?accent:coal,.9,top-1.75,2.3,10.2,.18,1.9);
    }
    if(form==='stripes')for(let i=0;i<4;i++)box(white,-6.1+i*.6,(top+2.2)/2+.5,1.82,.3,top+1,.1);
    if(coffee&&detail)for(let i=0;i<14;i++)box(wood,-3.4+i*.34,2.8,1.42,.14,3.1,.14);
    if(form==='drive'){
      light(accent,0,top+.3,1.35,13.1,.22,.12);
      if(detail){
        box(accent,5.9,2.6,3.6,.14,3,.14);
        box(coal,5.9,3.6,3.6,1.5,1.3,.2);
        light(warm,5.9,3.6,3.72,1.3,1.1,.06);
      }
    }
    if(form==='windmill'){
      // Tower and sails above the bakery entrance.
      shape(trapeze,accent,-5.2,top+2.6,.6,3.4,2.8,3.4);
      shape(hip,0x8a3f1b,-5.2,top+4.6,.6,2.4,1.4,2.4);
      for(const bar of sails)shape(bar,white,-5.2,top+3.3,2.2,6.6,6.6,6.6);
      shape(barrel,wood,-5.2,top+3.3,2,.6,.6,.6);
    }
    if(steel){
      for(let i=0;i<=(detail?6:2);i++)box(coal,(i/(detail?6:2)-.5)*12.8,1.1+h/2,1.5,.2,h,.3);
      box(coal,0,5.9,1.6,11.8,1.9,.4);
      sign(0,5.9,1.84,11,1.55);
      light(accent,0,4.85,1.8,12.6,.14,.12);
      light(accent,0,7,1.8,12.6,.14,.12);
    }
  }
  if(!detail)return;
  if(coffee||steel||house)seating(k,accent,coffee);
  for(let i=0;i<(coffee?2:4);i++)motorcycle(box,-5.6+i*1.1,4.5,[red,coal,white,0x2a6da5][(i+seed)%4]);
}

function shophouse(k,style,sign,seed){
  const [,,,wall,accent,form]=style,{box,light,shape,detail}=k;
  const paint=[wall,wall,0xe7dcc6,0xd9dfde][seed%4],h=7.2+(seed%3)*.4;
  box(0xaaa59a,0,.75,0,7.2,.6,10);
  if(daerah[form])return daerah[form](k,style,sign,seed,false);
  box(paint,0,1+h/2,-1.1,6.9,h,7.6);
  box(0x868b8c,0,1.15+h,-1.1,7.1,.3,7.8);
  box(form==='warung'||form==='tent'?dark:glass,0,2.4,2.75,6.2,2.7,.12);
  for(const s of [-1,1])box(glass,s*1.6,6.7,2.75,2.3,1.5,.12);
  box(accent,0,4.65,3,7,1.5,.5);
  sign(0,4.65,3.28,6.7,1.3);
  box(accent,0,3.75,3.6,6.9,.14,1.8);
  if(form==='gonjong')gonjong(k,0x7d3526,6.8,h+1.2,.6,3.4,2.4);
  if(form==='chinese'||form==='japan')shape(trapeze,form==='japan'?0x3f474c:accent,0,h+1.8,-1.1,7.9,1.2,8.6);
  if(form==='joglo'||form==='house')shape(hip,tile,0,h+2.2,-1.1,7.8,2.2,8.4);
  if(!detail)return;
  light(warm,0,3.6,2.9,5.8,.1,.1);
  for(const s of [-1,1])box(paint,s*3.3,3.9,2.9,.3,5.8,.4);
  for(let i=0;i<3;i++)motorcycle(box,-2.2+i*1.1,4.1,[coal,red,white][(i+seed)%3]);
}

function kerbSign(k,style,sign){
  const {box}=k,[,,,,accent]=style;
  box(coal,0,2.6,0,.16,4.4,.16);
  box(accent,0,4.4,0,.24,1.3,3);
  for(const s of [-1,1])sign(s*.14,4.4,0,2.85,1.15,s*Math.PI/2);
}

export function diningCell(rows,detail){
  const m=builder(0,0),atlas=signAtlas();
  for(const [x,n,a,key,form,name] of rows){
    const style=designs[key],k=local3(m,x,-n,a,detail),seed=Math.abs(Math.round(x*3+n*7));
    const label=brands[key]?.[0]??name;
    const sign=(u,y,v,w,h,turn=0)=>{
      if(!detail)return;
      const [p,q]=k.at(u,v);
      atlas.add(label,style[1],style[2],p,y,q,w,h,a+turn);
    };
    [freestanding,shophouse,kerbSign][form](k,style,sign,seed);
  }
  const group=m.finish();
  atlas.finish(group);
  return group;
}
