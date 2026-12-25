import * as THREE from 'three';
import { mapBounds } from './viewport.js';
import { mountains } from './regions.js';
import { dataUrl } from './data-base.js';
import { TILES } from './metro.js';
import { home, place } from './origin.js';
import { inUse, patchAt, patches, summits } from './relief.js';

// Tunnel hills and Tangkuban Parahu are procedural. The other peaks use
// surveyed upper contours. Metres, x east and n north.
export const volcano={x:85700,n:-63700,a:3500,b:2050,h:640};
// Smooth random relief from -1 to 1, without a visible pattern.
const dice=(i,j)=>{const h=Math.sin(i*127.1+j*311.7)*43758.5453;return h-Math.floor(h);};
function noise(x,n) {
  const i=Math.floor(x),j=Math.floor(n),u=(x-i)**2*(3-2*(x-i)),v=(n-j)**2*(3-2*(n-j));
  const a=dice(i,j),b=dice(i+1,j),c=dice(i,j+1),d=dice(i+1,j+1);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
const wave=(x,n)=>(noise(x/310,n/310)*.55+noise(x/120+9,n/120)*.3+noise(x/47,n/47+5)*.15)*2-1;
const smooth=THREE.MathUtils.smoothstep;

// Height over the ground at a distance s along the tunnel and v (-1..1) across.
export function hillHeight(length,height,s,v,x,n) {
  const side=1-v*v;
  if(side<=0||s<=0||s>=length)return 0;
  // Steep at both portals and broken into a few tops along the way.
  const end=Math.min(s,length-s),rise=smooth(end,0,Math.min(110,length*.28));
  const tops=.8+.2*Math.sin(s/310+x/900)+.13*wave(x,n);
  return height*rise*tops*side**1.35;
}
export function volcanoHeight(x,n) {
  const u=(x-volcano.x)/volcano.a,v=(n-volcano.n)/volcano.b,r=Math.hypot(u,v);
  if(r>=1)return 0;
  // Long level rim, with gullies on the slopes.
  const slope=(1-smooth(r,.2,1.02))**1.25,gully=1+.34*wave(x*.8,n*.8)*smooth(r,.24,.6);
  let h=volcano.h*slope*gully;
  // Kawah Ratu and the smaller Kawah Upas beside it.
  for(const [cx,cn,a,b,deep] of [[260,60,520,430,210],[-520,120,330,270,120]]) {
    const q=Math.hypot((x-volcano.x-cx)/a,(n-volcano.n-cn)/b);
    h-=deep*(1-smooth(q,.38,1));
  }
  return h;
}

const greens=[0x374f24,0x425a2b,0x2f4520,0x4d6432].map(c=>new THREE.Color(c));
const rock=new THREE.Color(0x7d7666),ash=new THREE.Color(0xa7a493),sulfur=new THREE.Color(0xd9c65a),tint=new THREE.Color(),soft=new THREE.Color();
// The slopes carry the picture of the ground around them. A vertex colour lies
// over it as far as its fourth value says: nothing at the foot, all on bare rock.
let cover;
// Detailed tiles bring lawns and forests around the camera. Their green also
// belongs on the slopes.
const woods={value:0};
const forest=h=>.36*smooth(h,140,760);
export function slopeOf(material) {
  const usual=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=s=>{
    usual(s);
    s.uniforms.uWoods=woods;
    s.fragmentShader='uniform float uWoods;\n'+s.fragmentShader;
    // Grass or map, as on level ground at this distance, however steep it is.
    s.fragmentShader=s.fragmentShader.replace('float fwP = max(fwidth(P.x), fwidth(P.y));',
      `vec3 ray=eye()-vWPos; float away=length(ray); ray/=away;
    float fwP=away*length(dFdx(ray))/max(ray.y,.04);`)
      .replace('mix(vec3(.081,.15,.065),','mix(mix(vec3(.081,.15,.065),sLawn*1.1,uWoods*(1.-smoothstep(40000.,60000.,away))),')
      .replace('diffuseColor.rgb = c;','diffuseColor.rgb = mix(c,vColor.rgb,vColor.a);');
  };
  material.customProgramCacheKey=()=>key+'slope';
  material.vertexColors=true;
  material.side=THREE.DoubleSide;
  // Only the far side casts, or lit slopes show the grid of the shadow map.
  material.shadowSide=THREE.BackSide;
  return material;
}
// Light the foot like the level ground it meets, and keep the numbers of the
// shader small far from Monas.
function finish(g,x,z) {
  g.computeVertexNormals();
  const {position:p,normal:n}=g.attributes,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++) {
    const t=smooth(p.getY(i),0,300);
    if(t<1)n.setXYZ(i,...v.fromBufferAttribute(n,i).multiplyScalar(t).setY(v.y+1-t).normalize().toArray());
  }
  g.translate(-x,0,-z);
  g.userData.home={x,z};
  return g;
}
function slope(g,material) {
  const mesh=place(new THREE.Mesh(g,material),g.userData.home);
  mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}
function surface(cols,rows,sample,colour) {
  const position=[],color=[],index=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++) {
    const [x,n,h]=sample(i/cols,j/rows);
    position.push(x,h>0?h:-.6,-n);
    cover=forest(h);
    colour(x,n,h);
    color.push(tint.r,tint.g,tint.b,cover);
    if(i&&j) {
      const a=(j-1)*(cols+1)+i-1,b=a+1,c=a+cols+1,d=c+1;
      index.push(a,b,d,a,d,c);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(color,4));
  g.setIndex(index);
  g.computeBoundingBox();
  const {min,max}=g.boundingBox;
  return finish(g,home((min.x+max.x)/2),home((min.z+max.z)/2));
}
const meadow=(x,n)=>{
  const w=Math.min(2.99,Math.max(0,(wave(x,n)+1)*1.5)),i=Math.floor(w);
  tint.lerpColors(greens[i],greens[i+1],w-i);
};

function along(line) {
  const at=[0];
  for(let i=2;i<line.length;i+=2)at.push(at.at(-1)+Math.hypot(line[i]-line[i-2],line[i+1]-line[i-1]));
  const length=at.at(-1);
  return {length,point(s) {
    let i=1;
    while(i<at.length-1&&at[i]<s)i++;
    const t=(s-at[i-1])/(at[i]-at[i-1]),x=line[i*2-2],n=line[i*2-1],dx=line[i*2]-x,dn=line[i*2+1]-n;
    const before=Math.max(0,i*2-4),after=Math.min(line.length-2,i*2+2);
    const ux=line[after]-line[before],un=line[after+1]-line[before+1],l=Math.hypot(ux,un);
    return [x+dx*t,n+dn*t,ux/l,un/l];
  }};
}

const facing=new THREE.Vector3();
// Copernicus GLO-30 sampled every 90 m (45 m at Tengger and Ijen). A zero border ends just below the
// existing ground. Omit empty cells, especially between separate ridges.
export function mountainGeometry(m,bytes,patch){
  const {width:w,height:h,west,south,offset,step=90}=m;
  const tengger=m.id==='bromo',ijen=m.id==='ijenMerapi';
  const read=(i,j)=>{
    const value=bytes[offset+i+j*w];
    return tengger&&value===1 ? .8 : 8*value;
  };
  // Share of the cells up to three steps away for which `test` holds.
  const around=(i,j,test)=>{
    let sum=0,all=0;
    for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){
      if(a*a+b*b>10)continue;
      all++;
      if(i+a>=0&&j+b>=0&&i+a<w&&j+b<h&&test(read(i+a,j+b)))sum++;
    }
    return sum/all;
  };
  const pos=[],colors=[],indices=[];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const a=j*w+i,y=read(i,j),x=west+i*step,n=south+j*step;
    pos.push(x,y||-.6,-n);
    meadow(x,n);
    cover=0;
    if(y){
      const slope=Math.hypot(read(i+1,j)-read(i-1,j),read(i,j+1)-read(i,j-1))/(2*step);
      const bare=Math.max(smooth(slope,.54,1.05),smooth(y+m.base,2510,2990));
      tint.lerp(rock,bare).lerp(ash,bare*smooth(slope,.6,1.5)*.55);
      cover=Math.max(forest(y),bare);
      if(tengger){
        const crater=Math.hypot(x-677110,n+194820);
        const batok=Math.hypot(x-676448,n+193841);
        // The sand sea has a ragged edge, and climbs a little up the slopes.
        const share=(test,least)=>THREE.MathUtils.clamp((around(i,j,test)+.25*wave(x,n)-least)/.3,0,1);
        const sand=y<90?share(v=>v===.8,.3)*share(v=>v>0,.72)*(1-smooth(y,24,90)):0;
        const cone=(1-smooth(crater+220*wave(x,n),850,1250))*smooth(batok+120*wave(x,n),480,720);
        if(cone>0){tint.lerp(soft.lerpColors(rock,ash,.36+.34*wave(x,n)),cone);cover=Math.max(cover,cone);}
        if(sand>0){tint.lerp(soft.setHex(0xac987c).lerp(ash,.35+.35*wave(x,n)),sand);cover=Math.max(cover,sand);}
      }
      // The acid lake of Kawah Ijen between pale, bare walls.
      const lake=ijen?Math.hypot((x-819737)/500,(n+207463)/420):9;
      if(lake<1.75) {
        const water=lake<1.15&&y===544;
        tint.setHex(water?0x2fb9ae:0xc9c2a4);
        if(!water&&x>819950)tint.lerp(sulfur,.3+.3*wave(x,n));
        cover=water?1:1-smooth(lake,1.05,1.75);
      }
    }
    colors.push(tint.r,tint.g,tint.b,cover);
    if(i&&j&&(y||read(i-1,j)||read(i,j-1)||read(i-1,j-1))){
      const b=a-w-1;
      if(Math.abs(read(i-1,j-1)-y)<Math.abs(read(i-1,j)-read(i,j-1)))
        indices.push(b,b+1,a,b,a,a-1);
      else indices.push(b,b+1,a-1,b+1,a,a-1);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  g.setIndex(indices);
  finish(g,home(m.x),home(-m.n));
  // The finer ground of a landmark holds the whole slope. There the mesh, still
  // lit as before, sinks just below it, but not along a straight line.
  if(patch)for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const y=read(i,j),x=west+i*step,n=south+j*step,over=y?patchAt(patch,x,-n)-m.base:0;
    if(over<=0)continue;
    const inside=Math.min(x-patch.x,patch.x+patch.size-x,n-patch.n,patch.n+patch.size-n);
    g.attributes.position.setY(j*w+i,Math.max(-20,y-over+(inside<60||inside<250&&inside+190*wave(x*1.4,n*1.4)<150?5:-8-Math.min(12,over*.35))));
    // The shader tilts it by the slope below. Take that off beforehand.
    const v=facing.fromBufferAttribute(g.attributes.normal,j*w+i),up=v.y*1.6/4;
    v.x+=(patchAt(patch,x+2,-n)-patchAt(patch,x-2,-n))*up;
    v.z-=(patchAt(patch,x,-n-2)-patchAt(patch,x,-n+2))*up;
    g.attributes.normal.setXYZ(j*w+i,...v.normalize());
  }
  return g;
}

async function elevations(){
  const r=await fetch(dataUrl('data/mountains.bin.gz'));
  if(!r.ok)throw Error('Data gunung belum tersedia');
  const bytes=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const last=mountains.at(-1);
  if(bytes.byteLength!==last.offset+last.width*last.height)throw Error('Ukuran data gunung salah');
  return new Uint8Array(bytes);
}

// `material` gives the ground of the region a mountain lies in.
export function createMountains(world,viewport,material,load=elevations){
  let bytes,pending,retry=0;
  // The height of the summit meshes at a place, between their four nodes.
  summits.height=(x,z)=>{
    if(!bytes)return 0;
    for(const {west,south,width,height,offset,base,id,step=90} of mountains){
      const u=(x-west)/step,v=(-z-south)/step,i=Math.floor(u),j=Math.floor(v);
      if(i<0||j<0||i>=width-1||j>=height-1)continue;
      const at=offset+j*width+i,a=u-i,b=v-j,flat=n=>id==='bromo'&&n===1?.8:8*n;
      const y=(flat(bytes[at])*(1-a)+flat(bytes[at+1])*a)*(1-b)+(flat(bytes[at+width])*(1-a)+flat(bytes[at+width+1])*a)*b;
      if(y>0)return patches.some(p=>inUse(p)&&x>=p.x&&x<=p.x+p.size&&-z>=p.n&&-z<=p.n+p.size) ? 0 : base+y;
    }
    return 0;
  };
  for(const m of mountains){
    const step=m.step??90,right=m.west+step*(m.width-1),top=m.south+step*(m.height-1);
    const own=patches.filter(p=>p.x<right&&p.x+p.size>m.west&&p.n<top&&p.n+p.size>m.south);
    const bounds=mapBounds([m.west,m.south,m.west+step*(m.width-1),m.south+step*(m.height-1)],m.rise,1);
    viewport.add(world,bounds,mode=>slope(mountainGeometry(m,bytes,own[mode-2]),material(m)),{level:v=>{
      woods.value=v.height>TILES?0:1;
      if(v.height>150000)return 0;
      if(bytes)return 2+own.findIndex(inUse);
      if(!pending&&performance.now()>=retry){
        pending=load().then(data=>{bytes=data;viewport.waiting=true;}).catch(error=>{
          pending=null;retry=performance.now()+15000;console.warn(error);
        });
      }
      return 0;
    }});
  }
}

export function createHills(world,viewport,hills,material) {
  const stone=new THREE.MeshLambertMaterial({color:0xb9bfbf}),dark=new THREE.MeshBasicMaterial({color:0x14181a});
  const crown=new THREE.IcosahedronGeometry(1,1).scale(1,.92,1),leaf=new THREE.MeshLambertMaterial();
  const box=new THREE.BoxGeometry(),trees=[],portals=[];
  const plant=(x,n,h,i)=>{
    const r=3.4+2.4*Math.abs(Math.sin(i*12.9898));
    trees.push({x,n,h,r,shade:i%4});
  };
  const items=hills.map(([half,height,line])=>{
    const path=along(line),reach=half+5;
    let count=0;
    for(let s=14;s<path.length-10;s+=26)for(let v=-half+12;v<half;v+=26) {
      const i=++count*7+line.length,a=s+9*Math.sin(i*3.1),b=v+9*Math.cos(i*5.3);
      const [x,n,dx,dn]=path.point(Math.min(path.length,Math.max(0,a))),px=x-dn*b,pn=n+dx*b;
      const h=hillHeight(path.length,height,a,b/half,px,pn);
      if(h>3&&wave(px*.6,pn*.6)>-.35)plant(px,pn,h,i);
    }
    // A portal where the slope has risen above the overhead wires.
    for(const side of [0,1]) {
      let d=2;
      const top=d=>{const s=side?path.length-d:d,[x,n]=path.point(s);return hillHeight(path.length,height,s,0,x,n);};
      while(d<path.length/2&&top(d)<21)d+=2;
      if(top(d)<21)continue;
      const [x,n,dx,dn]=path.point(side?path.length-d:d);
      portals.push({x,n,angle:Math.atan2(dn,dx)+(side?0:Math.PI)});
    }
    return {bounds:mapBounds(line,height,reach),build(level) {
      const cols=Math.max(8,Math.ceil(path.length/(level===1?22:70))),rows=level===1?22:10;
      return surface(cols,rows,(u,w)=>{
        const s=u*path.length,v=w*2-1,[x,n,dx,dn]=path.point(s),px=x-dn*v*half,pn=n+dx*v*half;
        return [px,pn,hillHeight(path.length,height,s,v,px,pn)];
      },meadow);
    }};
  });
  const {x,n,a,b,h}=volcano;
  items.push({bounds:mapBounds([x-a,n-b,x+a,n+b],h),build:level=>surface(level===1?200:90,level===1?130:60,(u,v)=>{
    const px=x+(u*2-1)*a,pn=n+(v*2-1)*b;
    return [px,pn,volcanoHeight(px,pn)];
  },(px,pn)=>{
    meadow(px,pn);
    const q=Math.min(Math.hypot((px-x-260)/520,(pn-n-60)/430),Math.hypot((px-x+520)/330,(pn-n-120)/270));
    if(q<1.05) {
      const bare=1-smooth(q,.78,1.05);
      tint.lerp(q<.4?ash:rock,bare);
      cover=Math.max(cover,bare);
    }
  })});
  for(let i=1;i<9000;i++) {
    const r=Math.sqrt(i/9000),t=i*2.39996+Math.sin(i*7.7)*.6,px=x+Math.cos(t)*r*a*.96,pn=n+Math.sin(t)*r*b*.96;
    const q=Math.min(Math.hypot((px-x-260)/520,(pn-n-60)/430),Math.hypot((px-x+520)/330,(pn-n-120)/270));
    if(q>1.12)plant(px,pn,volcanoHeight(px,pn),i);
  }
  viewport.batch(world,items,o=>o.bounds,rows=>{
    const group=new THREE.Group();
    for(const o of rows)group.add(slope(o.build(viewport.height<9000?1:2),material));
    return group;
  },{level:v=>v.height<9000?1:v.height<90000?2:0},100);
  const matrix=new THREE.Matrix4(),spin=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),scale=new THREE.Vector3(),pos=new THREE.Vector3();
  viewport.batch(world,trees,t=>mapBounds([t.x,t.n],t.h+10,6),rows=>{
    const mesh=new THREE.InstancedMesh(crown.clone(),leaf,rows.length);
    rows.forEach((t,i)=>{
      mesh.setMatrixAt(i,matrix.compose(pos.set(t.x,t.h+t.r*.55,-t.n),spin.setFromAxisAngle(up,t.x),scale.set(t.r,t.r*1.15,t.r)));
      mesh.setColorAt(i,tint.copy(greens[t.shade]).multiplyScalar(.95));
    });
    mesh.castShadow=mesh.receiveShadow=true;
    return mesh;
  },{level:v=>v.height<(v.eco?2600:4600)?1:0},900);
  viewport.batch(world,portals,p=>mapBounds([p.x,p.n],30,16),rows=>{
    const group=new THREE.Group();
    for(const p of rows) {
      const at=(w,h,d,u,y,v,mat)=>{
        const mesh=new THREE.Mesh(box.clone(),mat);
        mesh.scale.set(d,h,w);
        mesh.rotation.y=p.angle;
        mesh.position.set(p.x+u*Math.cos(p.angle)-v*Math.sin(p.angle),y,-p.n-u*Math.sin(p.angle)-v*Math.cos(p.angle));
        mesh.castShadow=mesh.receiveShadow=true;
        group.add(mesh);
      };
      for(const s of [-1,1])at(3.4,23,9,0,11.5,s*8.6,stone);
      at(20.6,4,9,0,23,0,stone);
      at(21.6,1,10,.3,25.3,0,stone);
      at(13.8,10,.5,-4,16.6,0,dark);
    }
    return group;
  },{level:v=>v.height<5200?1:0},900);
}
