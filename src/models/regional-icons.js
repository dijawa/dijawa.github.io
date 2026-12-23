import * as THREE from 'three';
import { builder, signPanel, venueBuilding } from './venues.js';

const stone=0xe6dcca, white=0xf8f6eb, dark=0x354253, gold=0xdeac54;
const drum=new THREE.CylinderGeometry(.5,.5,1,32);
const dome=new THREE.SphereGeometry(.5,40,14,0,2*Math.PI,0,Math.PI/2);
const cone=new THREE.ConeGeometry(.5,1,16);
const tau=2*Math.PI;

// Local coordinates are in metres. Each strip shares the same angular samples
// on both sides, including when the oval flattens along the touchlines.
function quad(m,color,a,b,c,d,style=0){
  const i=m.next;
  m.c.setHex(color);
  for(const [x,y,z] of [a,b,c,d])m.vertex(x,y,z,0,0,style);
  m.indices.push(i,i+1,i+2,i,i+2,i+3);
}

function oval(m,n,profile){
  return (color,inner,outer,y0,y1=y0,keep=()=>true)=>{
    for(let j=0;j<n;j++){
      const a=j*tau/n, b=(j+1)*tau/n;
      if(!keep((a+b)/2))continue;
      quad(m,typeof color==='function'?color(j):color,
        profile(a,inner,y0),profile(a,outer,y1),profile(b,outer,y1),profile(b,inner,y0));
    }
  };
}

const arenas={
  jis:{width:136,length:147,top:66,roof:0xf3f1ec,seats:[0xee7435,0xc9582d,0xea8946]},
  pakansari:{width:97,length:133,top:29,roof:0x329886,seats:[0x428672,0xf1b83f,0xc44435]},
  patriot:{width:98,length:136,top:30,roof:0xe5e7ea,seats:[0x398450,0xeab241,0xc84734]},
  wibawa:{width:99,length:126,top:27,roof:0xb33b36,seats:[0xc44838,0xf19a38,0xa7282f]},
  benteng:{width:76,length:95,top:14,roof:0x597e91,seats:[0x339683,0xffad32,0x4084ab]}
};

function stadium(m,id,detail){
  const {width:w,length:l,top,roof,seats}=arenas[id];
  const small=id==='benteng', n=detail?128:48;
  const box=m.frame(0,0,0);
  // Cast each ray against either a straight or the end circle. This
  // distributes seating aisles across the entire straight, not just its ends.
  const point=(t,r,h)=>{
    const x=Math.sin(t),z=Math.cos(t);
    const distance=r*Math.abs(z)<=41*Math.abs(x)
      ? r/Math.abs(x) : 41*Math.abs(z)+Math.sqrt(r*r-41*41*x*x);
    return [x*distance,h,z*distance];
  };
  const track=oval(m,n,point);
  const shell=(t,k,h)=>{
    const x=Math.sin(t),z=Math.cos(t),r=k*(Math.abs(x/w)**2.4+Math.abs(z/l)**2.4)**(-1/2.4);
    return [x*r,h,z*r];
  };
  const outline=(t,r,h)=>id==='jis'?shell(t,r/w,h):[Math.sin(t)*r,h,Math.cos(t)*(l-w+r)];
  const bowl=oval(m,n,outline);
  const sides=t=>!small || Math.abs(Math.sin(t))>.59;
  // Running track has two straight sections and semicircular ends.
  box(0x42853e,0,.95,0,74,1.1,84);
  for(const s of [-1,1])m.shape(drum,0x42853e,0,.89,41*s,74,1.1,74);
  track(id==='jis'?0x327747:0xb64c3d,36.5,46,1.55);
  track(0x987060,46,50,1.51);
  if(detail && id!=='jis')for(let i=0;i<9;i++)track(0xffdabc,36.5+1.17*i,36.64+1.17*i,1.61);
  for(let i=0;i<10;i++)box(i%2?0x38823e:0x499648,0,1.55,10.5*i-47.25,68,.22,10.5);
  if(detail){
    const mark=(x,z,u,v)=>box(white,x,1.72,z,u,.09,v);
    mark(0,0,68,.26);
    oval(m,48,(t,r,h)=>[Math.sin(t)*r,h,Math.cos(t)*r])(white,9,9.25,1.8);
    for(const s of [-1,1]){
      mark(s*34,0,.29,105);mark(0,s*52.5,68,.29);
      for(const [a,b] of [[20.2,16.5],[9.16,5.5]]){
        mark(0,s*(52.5-b),2*a,.26);
        for(const dir of [-1,1])mark(dir*a,s*(52.5-b/2),.26,b);
      }
      for(const dir of [-1,1])box(white,dir*3.65,2.94,s*52.5,.22,2.48,.22);
      box(white,0,4.18,s*52.5,7.5,.23,.23);
    }
  }
  bowl(0xaea99e,48,w+2,1.26);
  if(id!=='jis')bowl(dark,w-3,w-3,1.25,top-3,sides);
  // Match the inner edge to the track, then blend into the outer ellipse.
  const terraces=oval(m,n,(t,u,h)=>{
    const a=point(t,50,h), b=outline(t,id==='jis'?w-13:w-4,h);
    return [a[0]+u*(b[0]-a[0]),h,a[2]+u*(b[2]-a[2])];
  });
  const steps=detail?30:3;
  for(let i=0;i<steps;i++){
    const inner=i/steps, outer=(i+1)/steps;
    const h=2+(top-7)*inner, rise=(top-7)/steps;
    const paint=j=>detail && (j%8===0 || i===10 || i===20) ? stone : seats[Math.floor(i*3/steps)];
    if(detail)terraces(paint,inner,inner,h-rise*.62,h,sides);
    terraces(paint,inner,outer,h,h+rise*(detail ? .38 : 1),sides);
  }
  if(id==='jis'){retractable(m,detail,n,shell);return;}
  const canopy=t=>!small || Math.abs(Math.sin(t))>.76;
  const tint=j=>id==='wibawa' && Math.floor(j*8/n)%4===0?white:roof;
  const inset=small?20:32;
  bowl(tint,w-inset,w-11,top+2,top+3,canopy);
  bowl(tint,w-11,w,top+3,top-1,canopy);
  bowl(white,w-inset,w-inset,top+2,top+.8,canopy);
  bowl(stone,w,w,top-1,top-3,canopy);
  if(!detail)return;
  for(let i=0;i<4;i++)bowl(i===2?seats[0]:stone,w-2,w-2,2+i*(top-6)/4,3.35+i*(top-6)/4,sides);
  for(let i=0;i<64;i++){
    const t=i*tau/64;
    if(!sides(t))continue;
    const [x,,z]=outline(t,w-1,0);
    m.frame(x,z,t)(white,0,(top-1)/2,0,1.25,top-1,1.9);
    if(canopy(t)){
      const v=t+.005;
      for(const [a,b,h,k] of [[w-inset,w-11,top+2.14,top+3.14],[w-11,w,top+3.14,top-.86]])
        quad(m,white,outline(t,a,h),outline(t,b,k),outline(v,b,k),outline(v,a,h));
    }
  }
  if(small || id==='wibawa')for(const s of [-1,1])for(const d of [-1,1]){
    const x=s*(small?58:74), z=d*(small?74:91);
    m.shape(drum,stone,x,20,z,1.35,40,1.35);
    const lamp=m.frame(x,z,Math.atan2(-x,-z));
    lamp(dark,0,40,0,9,5,1.1);
    lamp(white,0,40,.65,8.5,4.5,.3);
  }
}

// Jakarta International Stadium: bulging silver panels, white roof and the
// two glazed leaves that slide over a rectangular opening.
function retractable(m,detail,n,shell){
  const box=m.frame(0,0,0),glass=0xa9c1c8,rib=0xe4e6e2;
  const hole=(t,a,b,h)=>{const x=Math.sin(t),z=Math.cos(t),r=Math.min(a/Math.abs(x),b/Math.abs(z));return [x*r,h,z*r];};
  const roof=oval(m,n*2,(t,k,h)=>{const a=hole(t,57,75,h),b=shell(t,.95,h);return a.map((v,i)=>v+(b[i]-v)*k);});
  roof(0xf3f1ec,0,.93,67.4,66.6);roof(0xffffff,.93,1,67.6,67.6);roof(0xd3d4d0,.93,.93,66.4,67.6);roof(dark,0,1,64.4,62);
  const skin=oval(m,n,(t,k,h)=>shell(t,k,h));
  skin(0x3d464d,.93,.955,9,34);skin(0x3d464d,.955,.92,34,66);skin(0xc9c7be,.9,1.01,9.4);skin(0x56616a,.9,.9,1.2,9.4);
  const panels=detail?64:36,levels=[[9.6,.95],[20,.98],[33,1],[47,.995],[58,.972],[67.8,.95]];
  for(let i=0;i<panels;i++){
    const a=(i+.05)*tau/panels,b=(i+.95)*tau/panels,c=(a+b)/2;
    for(let j=1;j<levels.length;j++){
      const [y,r]=levels[j-1],[v,s]=levels[j],tone=(i*7+j*3)%4?0xb4bbc1:0xc3c9ce;
      quad(m,tone,shell(a,r,y),shell(c,r,y),shell(c,s,v),shell(a,s,v));quad(m,tone,shell(c,r,y),shell(b,r,y),shell(b,s,v),shell(c,s,v));
    }
    if(detail){const [x,,z]=shell(a,.99,0);m.frame(x,z,a)(0xe3e1d8,0,4.8,0,1.6,9,1.6);}
  }
  // Fixed glazing at the sides, sliding leaves at both ends.
  for(const s of [-1,1]){
    box(glass,s*46,66.4,0,23,.8,150);box(0x8ea9b1,s*34.4,66.8,0,1.2,2.2,104);
    for(let i=0;i<=10;i++)box(rib,s*46,67,-73+i*14.6,23,.5,.6);
    box(glass,0,66.4,s*63,68.4,.8,25);
    box(0xc8d3d5,0,69.6,s*82,81,1.1,58);for(const e of [-1,1])box(rib,e*40.6,69.4,s*82,1.4,2.4,60);
    for(let i=0;i<=(detail?12:4);i++)box(rib,0,70.3,s*(53+i*58/(detail?12:4)),81,.5,.5);
    if(detail)for(let i=0;i<9;i++)box(rib,-36+i*9,70.35,s*82,.4,.45,58);
    for(let i=0;i<10;i++)box(0x4b5054,s*95,67.9,-27+i*6,28,.5,2.8);
  }
}

function mosque(m,detail){
  const box=m.frame(0,0,0), blue=0x249aaf, teal=0x18697d;
  box(0xc9c4ac,0,.68,0,83,1.15,83);
  box(stone,0,6.4,0,67,11,67);
  box(white,0,12,0,70,1,70);
  for(let j=0;j<4;j++){
    const t=j*Math.PI/2, face=m.frame(0,0,t);
    face(teal,0,6.4,33.7,65,9,.55);
    face(white,0,7,35,15,12,4);
    face(dark,0,5.8,37.1,9,9,.32);
    for(let i=0;i<4;i++)face(stone,0,1.3+i*.2,39-i*.4,16,.25,4-i*.8);
    if(detail)for(let k=-6;k<=6;k++){
      face(white,k*5,6,34,.8,10,1.5);
      if(Math.abs(k)>1)face(gold,k*5,10,34.85,2,1.5,.5);
    }
    const x=35*Math.sin(t)+35*Math.cos(t), z=35*Math.cos(t)-35*Math.sin(t);
    const tower=(color,y,w,h)=>m.shape(drum,color,x,y,z,w,h,w);
    tower(stone,21,4.4,41);tower(teal,41,5.5,5);tower(gold,44,6,.9);
    for(const h of [14,27,38])tower(white,h,6.8,1.2);
    m.shape(cone,blue,x,48,z,5.5,8,5.5);
    tower(gold,53,.42,5);
    const a=20*Math.sin(t), b=20*Math.cos(t);
    m.shape(drum,teal,a,14,b,33,3,33);
    m.shape(dome,blue,a,15,b,34,27,34);
  }
  m.shape(drum,gold,0,21,0,47,2,47);
  m.shape(dome,0x30a8be,0,22,0,47,38,47);
  m.shape(drum,gold,0,43,0,.76,7,.76);
  if(detail){
    for(let i=0;i<48;i++){
      const t=i*tau/48;
      const point=(a,b)=>[23.76*Math.cos(b)*Math.sin(a),22+19.24*Math.sin(b),23.76*Math.cos(b)*Math.cos(a)];
      for(let j=0;j<14;j++){
        const a=j*Math.PI/28,b=(j+1)*Math.PI/28;
        quad(m,teal,point(t,a),point(t+.016,a),point(t+.016,b),point(t,b));
      }
    }
  }
}


function palace(m,detail){
  const box=m.frame(0,0,0), tile=0xa45538;
  function wing(x,z,w,d,h){
    box(white,x,h/2,z,w,h,d);
    box(stone,x,1,z,w+2,1.5,d+2);
    box(white,x,h,z,w+2,.7,d+2);
    const a=w/2+1.4,b=d/2+1.4;
    for(const side of [-1,1]){
      quad(m,tile,[x-a,h,z+side*b],[x+a,h,z+side*b],[x+a*.66,h+5,z+side*b*.42],[x-a*.66,h+5,z+side*b*.42]);
      quad(m,0x98442e,[x+side*a,h,z-b],[x+side*a,h,z+b],[x+side*a*.66,h+5,z+b*.42],[x+side*a*.66,h+5,z-b*.42]);
      if(detail)for(let i=3;i<w-1;i+=4.4){
        box(dark,x+i-w/2,h*.48,z+side*d/2,2.1,h*.6,.45);
        box(stone,x+i-w/2,h*.81,z+side*d/2,2.65,.6,.9);
      }
    }
    box(tile,x,h+5,z,a*1.32,.25,b*.84);
  }
  wing(0,0,57,36,12);
  for(const s of [-1,1]){
    wing(53*s,-11,26,30,9);
    wing(91*s,5,27,24,8);
    box(white,s*55,7,4,57,.85,6);
    box(stone,s*55,1,4,57,1,6);
    if(detail)for(let i=30;i<80;i+=4)m.shape(drum,white,i*s,4,6,1.3,6.5,1.3);
  }
  for(const s of [-1,1]){
    for(let i=0;i<6;i++)box(stone,0,.58+i*.27,s*25,29-i*.45,.4,21-i*2);
    for(let u=-12;u<=12;u+=4){
      m.shape(drum,white,u,7.3,s*29,1.86,11,1.86);
      for(const y of [2.2,12.4])box(stone,u,y,s*29,2.5,1,2.5);
    }
    box(white,0,13.3,s*24,29,1.6,14);
    box(tile,0,14.4,s*24,29.6,.65,14.6);
    quad(m,white,[-14,14,s*31],[14,14,s*31],[1,18,s*31],[-1,18,s*31]);
  }
  m.shape(drum,stone,0,18,0,15,4,15);
  m.shape(dome,0xbda577,0,20,0,14,13,14);
  m.shape(drum,gold,0,27,0,.42,6,.42);
  if(detail){
    box(0xbfb4a5,0,.53,-56,13,.7,43);
    m.shape(drum,white,0,16,-32,.19,30,.19);
    box(0xd42f31,2.5,30,-32,5,1.4,.19);
    box(white,2.5,28.6,-32,5,1.4,.19);
    for(const s of [-1,1])for(let i=0;i<4;i++){
      m.shape(drum,0x759a43,s*(14+i*10),.67,-56,8,1.1,8);
      m.shape(dome,0x497b39,s*(14+i*10),1,-56,6,5,6);
    }
  }
}

function pyramid(m,detail){
  m.shape(drum,0x709c41,0,.95,0,44,1.55,44);
  m.shape(drum,stone,0,1.8,0,29,.48,29);
  m.shape(drum,0x337e87,0,2,0,26,.4,26);
  m.shape(drum,dark,0,3,0,6,3,6);
  const layers=detail?10:2;
  for(let s=0;s<4;s++){
    const point=(u,h)=>{
      const a=1.2+h*11.5,x=(2*u-1)*a;
      return [[x,4+h*23,a],[a,4+h*23,-x],[-x,4+h*23,-a],[-a,4+h*23,x]][s];
    };
    for(let i=0;i<layers;i++){
      const h=i/layers, k=(i+1)/layers;
      quad(m,0x194152,point(0,h),point(1,h),point(1,k),point(0,k));
      const face=m.frame(0,0,s*Math.PI/2);
      face(gold,0,4+k*23,1.2+k*11.5,2.6+k*23,.25,.38);
      if(detail)for(let j=0;j<10;j++){
        const u=j/10,v=u+.1;
        const strip=([x,y,z])=>[x*1.016,y,z*1.016];
        const a=strip(point(u,h)),b=strip(point(v,k));
        const c=strip(point(u+.017,h)),d=strip(point(v+.017,k));
        quad(m,(i+j)%2?0xb6d754:gold,a,b,d,c,5);
      }
    }
  }
  m.frame(0,0,0)(dark,0,27,0,25.5,.35,25.5);
  if(detail && typeof document!=='undefined'){
    const sign=signPanel('SUMMARECON BEKASI','#264a37',19,3.5);
    sign.position.set(0,3.35,15);
    m.group.add(sign);
  }
}

// Local centre, camera framing, rotation, half-extents and source block centres.
// Keep coordinates independent of the order in which the tile was generated.
export const icons={
  jis:{tile:'jk153',name:'Jakarta International Stadium',view:[2772.5,-6199.5,372,28,38,26],angle:-.023,size:[142,150,72],blocks:[[2772.5,-6199.5]]},
  istanaBogor:{tile:'13052-8492',name:'Istana Bogor',view:[-4180,46071,228,-153,32,7],angle:.029,size:[110,80,32],draw:palace},
  azhom:{tile:'13045-8473',name:"Masjid Raya Al-A'zhom",view:[-21707,-1251,152,12,34,17],angle:-.44,size:[43,43,56],blocks:[[-21706.5,-1250.5],[-21704,-1364]],draw:mosque},
  pyramid:{tile:'13061-8475',name:'Piramida Terbalik Summarecon',view:[17841,5035,112,26,28,12],size:[22,22,28],draw:pyramid},
  pakansari:{tile:'13054-8488',name:'Stadion Pakansari',view:[-198,34686,318,53,43,10],size:[99,136,34],blocks:[[-198,34685.5]]},
  patriot:{tile:'13061-8476',name:'Stadion Patriot Candrabhaga',view:[17348,6312,322,60,41,10],angle:-.06,size:[101,139,35],blocks:[[17347.5,6312.5]]},
  wibawa:{tile:'13069-8479',name:'Stadion Wibawa Mukti',view:[38372,14398,315,49,43,10],angle:-.03,size:[103,130,44],blocks:[[38372,14402.5]]},
  benteng:{tile:'13045-8473',name:'Stadion Benteng',view:[-21714,-797,250,36,43,6],angle:.06,size:[80,99,44],blocks:[[-21651,-800.5],[-21775.5,-794]]}
};

export function addIcons(tile,slot,viewport,tall){
  const nearby=[], remove=new Set();
  for(const [id,site] of Object.entries(icons)){
    const {view:[x,z],angle=0,size:[w,d,h],name}=site;
    const radius=Math.hypot(w,d);
    const [left,south,right,north]=tile.bounds;
    if(x+radius<left||x-radius>right||z+radius<-north||z-radius>-south)continue;
    const sin=Math.sin(angle), cos=Math.cos(angle);
    nearby.push((a,b)=>{
      const u=Math.abs((a-x)*cos-(b-z)*sin), v=Math.abs((a-x)*sin+(b-z)*cos);
      return arenas[id]||id==='pyramid' ? (u/w)**2+(v/d)**2<1.05 : u<w && v<d;
    });
    if(slot.entry.id!==site.tile)continue;
    tile.places??=[];
    const place=tile.places.find(p=>p[0]===name);
    const label=[name,x,z,'culture',1,h+3];
    if(place)place.splice(0,place.length,...label);
    else tile.places.push(label);
    // The northern arcade encloses a courtyard. Its old solid bounding
    // box overlapped the smaller buildings inside it.
    if(id==='azhom'){
      const court=[0,'culture',-1,6,[
        [-54,-48,-76,-140,60,-171,83,-78],
        [-45,-62,68,-88,51,-157,-62,-131]
      ].map(r=>r.map((v,i)=>v+(i%2?z:x))),[x,z,0]];
      const area=new THREE.Box3(new THREE.Vector3(x-80,0,z-175),new THREE.Vector3(x+90,9,z-45));
      viewport.add(tall,area,()=>venueBuilding(court,false),{scaled:true});
    }
    if(site.blocks)for(let i=0;i<tile.blocks.length;i+=6){
      const a=tile.x+tile.blocks[i]/2,b=-tile.y-tile.blocks[i+1]/2;
      if(site.blocks.some(([u,v])=>u===a&&v===b))remove.add(i);
    }
    const ex=w*Math.abs(cos)+d*Math.abs(sin), ez=w*Math.abs(sin)+d*Math.abs(cos);
    const bounds=new THREE.Box3(new THREE.Vector3(x-ex,0,z-ez),new THREE.Vector3(x+ex,h,z+ez));
    viewport.add(tall,bounds,mode=>{
      const model=builder(x,z);
      if(site.draw)site.draw(model,mode===2);
      else stadium(model,id,mode===2);
      const group=model.finish();
      group.name=name;
      group.rotation.y=angle;
      return group;
    },{scaled:true,level:view=>!view.eco && slot.tier===1 && view.height<2400?2:1,
      pick:{name,kind:'culture',x,z,angle,w,d,h}});
  }
  if(remove.size){
    tile.blocks=tile.blocks.filter((_,i)=>!remove.has(i-i%6));
    tile.count=tile.blocks.length/6;
  }
  return (x,z)=>nearby.some(inside=>inside(x,z));
}
