import * as THREE from 'three';
import { dataUrl } from './data-base.js';

// Fields, forest, plantations and ponds, from data/cover.bin.gz for the island
// seen from far and assets/cover/ around the camera (tools/build_cover.py). The
// ground shader paints them, so no field costs a triangle and all of them lie on
// the slope below. Roads, water and buildings are drawn above the ground.
export const KIND={rice:1,field:2,forest:3,garden:4,tea:5,pond:6,salt:7,mangrove:8,sand:9};
export const CELL=32, SIDE=512, SQUARE=CELL*SIDE;
const AROUND=3, ACROSS=AROUND*SIDE;

const area={x:0,n:0,kinds:null};
export const cover={version:0};
export function kindAt(x,n) {
  const i=Math.floor((x-area.x)/CELL),j=Math.floor((n-area.n)/CELL);
  return area.kinds&&i>=0&&j>=0&&i<ACROSS&&j<ACROSS ? area.kinds[j*ACROSS+i] : 0;
}
export const covers=([west,south,east,north])=>!!area.kinds&&west>=area.x&&south>=area.n&&
  east<=area.x+ACROSS*CELL&&north<=area.n+ACROSS*CELL;

// Every row in the file only tells what is new since the row before.
export function decodeKinds(bytes) {
  if(bytes.length!==SIDE*SIDE)throw Error('Ukuran data tutupan lahan salah');
  const out=Uint8Array.from(bytes);
  for(let i=SIDE;i<out.length;i++)out[i]^=out[i-SIDE];
  return out;
}

// Month of the year with its days as a fraction, in Jakarta.
export function monthOf(now=new Date()) {
  const d=new Date(now.getTime()+7*3600e3);
  return d.getUTCMonth()+(d.getUTCDate()-1)/31;
}

const texture=(data,width,height,format,type)=>{
  const t=new THREE.DataTexture(data,width,height,format,type);
  t.unpackAlignment=1;
  t.needsUpdate=true;
  return t;
};
const kindsTexture=(data,width,height)=>{
  const t=texture(data,width,height,THREE.RedIntegerFormat,THREE.UnsignedByteType);
  t.internalFormat='R8UI';
  return t;
};
export const coverUniforms={uKinds:{value:kindsTexture(new Uint8Array(1),1,1)},uKindsAt:{value:new THREE.Vector4()},
  uShares:{value:texture(new Uint8Array(4),1,1,THREE.RGBAFormat,THREE.UnsignedByteType)},uSharesXf:{value:new THREE.Vector4(0,0,1,1)},
  uMonth:{value:monthOf()}};

async function download(url) {
  const r=await fetch(url);
  if(!r.ok)throw Error('Data tutupan lahan belum tersedia');
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
// The overview comes when the view leaves the centre of Jakarta, where nothing
// grows. Then nine squares follow the target like those of the relief.
export function streamCover(changed,load=download) {
  let known=null,busy=false,retry=0,at=null;
  const squares=new Map();
  async function start() {
    const raw=await load(dataUrl('data/cover.bin.gz')),end=4+new DataView(raw.buffer,raw.byteOffset).getUint32(0,true);
    const meta=JSON.parse(new TextDecoder().decode(raw.subarray(4,end))),{width,height,cell,west,south}=meta,n=width*height;
    const shares=new Uint8Array(n*4);
    for(let k=0;k<4;k++)for(let i=0;i<n;i++)shares[i*4+k]=raw[end+k*n+i];
    const t=texture(shares,width,height,THREE.RGBAFormat,THREE.UnsignedByteType);
    t.magFilter=THREE.LinearFilter;
    t.minFilter=THREE.LinearMipmapLinearFilter;
    t.generateMipmaps=true;
    t.onUpdate=()=>{t.onUpdate=null;t.image.data=null;};
    coverUniforms.uShares.value.dispose();
    coverUniforms.uShares.value=t;
    coverUniforms.uSharesXf.value.set(west,south,width*cell,height*cell);
    known=new Set(meta.squares.map(s=>s.join('_')));
    changed();
  }
  async function move(cx,cy) {
    const names=[];
    for(let j=0;j<AROUND;j++)for(let i=0;i<AROUND;i++)names.push((cx+i)+'_'+(cy+j));
    const parts=await Promise.all(names.map(async name=>{
      if(!known.has(name))return null;
      const part=squares.get(name)??decodeKinds(await load(dataUrl('assets/cover/'+name+'.bin.gz')));
      squares.delete(name);squares.set(name,part);
      return part;
    }));
    for(const name of squares.keys()){if(squares.size<=9)break;squares.delete(name);}
    const kinds=new Uint8Array(ACROSS*ACROSS);
    parts.forEach((part,k)=>{
      if(part)for(let j=0;j<SIDE;j++)kinds.set(part.subarray(j*SIDE,j*SIDE+SIDE),((k/AROUND|0)*SIDE+j)*ACROSS+k%AROUND*SIDE);
    });
    Object.assign(area,{x:cx*SQUARE,n:cy*SQUARE,kinds});
    coverUniforms.uKinds.value.dispose();
    coverUniforms.uKinds.value=kindsTexture(kinds,ACROSS,ACROSS);
    coverUniforms.uKindsAt.value.set(area.x,area.n,ACROSS,1);
    at=[cx,cy];
    cover.version++;
    changed();
  }
  const attempt=(work,now)=>{
    busy=true;
    work.catch(error=>{console.warn(error);retry=now+15000;}).then(()=>{busy=false;});
  };
  function update({x,z},size,now=performance.now()) {
    if(busy||now<retry)return;
    if(!known){
      if(size>9000||Math.hypot(x+884,z+640)>7000)attempt(start(),now);
      return;
    }
    if(size>40000)return;
    const u=x/SQUARE,v=-z/SQUARE;
    if(at&&Math.abs(u-at[0]-1.5)<.8&&Math.abs(v-at[1]-1.5)<.8)return;
    attempt(move(Math.floor(u)-1,Math.floor(v)-1),now);
  }
  update.busy=()=>busy;
  return update;
}

// P is the place in metres from vHome, fwP how much land one pixel shows.
const LOOK=/* glsl */`
uniform highp usampler2D uKinds; uniform vec4 uKindsAt;
uint kindOf(vec2 P){
  vec2 at=(vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${CELL}.;
  at+=vec2(vnoise(P*.047),vnoise(P*.047+9.))*1.3-.65;
  return at.x>=0.&&at.y>=0.&&at.x<uKindsAt.z&&at.y<uKindsAt.z ? texelFetch(uKinds,ivec2(at),0).r : 0u;
}
`;
// A mapped fish or salt pond is not one sheet of water, so the ground shows there.
export const DRAINED=LOOK+/* glsl */`
bool drained(vec2 P){uint k=kindOf(P);return k==${KIND.pond}u||k==${KIND.salt}u;}
`;
export const COVER=LOOK+/* glsl */`
uniform sampler2D uShares; uniform vec4 uSharesXf; uniform float uMonth;
varying vec2 vRise;
float coverRough=-1.;
// Rice from the flooded field to the harvest in four months, twice a year with
// the rains of December and April, then dry season. The alpha is open water.
vec4 rice(float month){
  float a=mod(month-10.7,12.),b=mod(month-2.9,12.),f=a<4.1?a/4.1:b/4.1;
  vec3 fallow=mix(vec3(.20,.150,.070),vec3(.105,.140,.040),.45);
  if(f>1.)return vec4(fallow,0.);
  vec3 c=mix(vec3(.045,.058,.042),vec3(.082,.150,.030),smoothstep(.10,.32,f));
  c=mix(c,vec3(.046,.112,.022),smoothstep(.35,.55,f));
  c=mix(c,vec3(.360,.245,.050),smoothstep(.66,.86,f));
  c=mix(c,vec3(.270,.200,.095),smoothstep(.93,1.,f));
  c=mix(fallow,c,smoothstep(0.,.04,f));
  return vec4(c,smoothstep(0.,.05,f)*(1.-smoothstep(.12,.30,f)));
}
// Neighbouring villages plant some weeks apart.
float plantingOf(vec2 P){return uMonth+(vnoise(P*.00042+3.)-.5)*2.6+(vnoise(P*.0021+8.)-.5)*.9;}
// Plots of one size in blocks that each lie their own way. x: distance to the
// edge in metres, y: number of the plot, z: distance to the edge of the block.
vec3 plots(vec2 P,float block,vec2 size){
  vec2 b=P+vec2(vnoise(P*.004),vnoise(P*.004+7.))*block*.35,c=floor(b/block),e=fract(b/block);
  float turn=h21(c)*1.5708;
  vec2 q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*(P+(vnoise(P*.011)-.5)*9.)/size;
  float row=floor(q.y);
  q.x+=h21(vec2(row,c.x+c.y*7.))*.8;
  vec2 f=fract(q),d=min(f,1.-f)*size;
  vec2 k=min(e,1.-e)*block;
  return vec3(min(d.x,d.y),h21(vec2(floor(q.x),row)+c*13.),min(k.x,k.y));
}
float edge(float d,float width,float fwP){return (1.-smoothstep(width-fwP*.6,width+fwP*.6+.15,d))*clamp(width*2./max(fwP,.01),0.,1.);}
vec3 water(vec3 c){return mix(c,mix(uHorizon,uZenith,.35)*vec3(.9,1.,.96),.13);}
vec3 canopy(vec2 P,vec3 c,float size,float fwP){
  float crowns=vnoise(P/size)*.6+vnoise(P/size*2.3+4.)*.4;
  return c*mix(1.,.45+1.15*crowns,1.-smoothstep(size*.4,size*1.6,fwP))*(.82+.36*vnoise(P*.0031));
}
vec4 coverFar(vec2 P){
  vec4 s=texture2D(uShares,(vec2(P.x,-P.y)+vec2(vHome.x,-vHome.y)-uSharesXf.xy)/uSharesXf.zw);
  float sum=s.x+s.y+s.z+s.w;
  if(sum<.01)return vec4(0.);
  vec3 c=rice(plantingOf(P)).rgb*s.x+vec3(.150,.150,.055)*s.y+vec3(.016,.054,.017)*s.z+vec3(.040,.085,.095)*s.w;
  return vec4(c/sum*(.88+.24*vnoise(P*.0009)),min(1.,sum));
}
vec4 coverNear(vec2 P,float fwP){
  uint kind=kindOf(P);
  if(kind==0u)return vec4(0.);
  float fine=1.-smoothstep(5.,15.,fwP),grain=.86+.28*vnoise(P*.55);
  vec3 c;
  if(kind==${KIND.rice}u){
    vec3 p=plots(P,460.,vec2(48.,20.));
    // On a slope the plots are steps of one or two metres that follow the contour.
    float steep=smoothstep(.035,.05,vRise.y);
    if(steep>.5){
      float rise=vRise.y>.09?2.:1.,t=vRise.x/rise+(vnoise(P*.02)-.5)*.5,run=rise/max(vRise.y,.035),f=fract(t);
      p=vec3(min(f,1.-f)*run,h21(vec2(floor(t),floor(P.x/70.+h21(vec2(floor(t),2.))))),99.);
    }
    vec4 r=rice(plantingOf(P)+(p.y-.5)*.9*fine);
    c=mix(r.rgb,water(r.rgb),r.a)*mix(vec3(1.),vec3(.66+.62*p.y,.74+.48*p.y,.74+.34*fract(p.y*5.)),fine)*mix(1.,grain,(1.-r.a)*fine);
    coverRough=mix(.85,.36,r.a);
    float bund=max(edge(p.x,steep>.5?1.1:.8,fwP),edge(p.z,2.2,fwP));
    c=mix(c,mix(vec3(.120,.125,.050),vec3(.20,.155,.095),step(p.z,2.2)*.7),bund*.9);
  }else if(kind==${KIND.field}u){
    vec3 p=plots(P+90.,330.,vec2(38.,24.));
    float dry=smoothstep(3.6,6.,uMonth)*(1.-smoothstep(9.6,11.2,uMonth));
    vec3 corn=mix(vec3(.085,.165,.035),vec3(.29,.22,.075),dry),soil=vec3(.21,.135,.075);
    c=mix(corn,soil,step(.62+.1*vnoise(P*.002),p.y))*(.8+.4*fract(p.y*7.));
    c=mix(vec3(.150,.150,.055),c,fine)*mix(1.,grain,fine);
    float rows=abs(fract(dot(P,vec2(.7,.71))/2.2)-.5)*2.;
    c*=mix(1.,.8+.4*rows,1.-smoothstep(.25,.9,fwP));
    c=mix(c,vec3(.075,.13,.035),edge(p.x,1.1,fwP)*.8);
  }else if(kind==${KIND.tea}u){
    // Rows of three to six metres along the contour.
    float line=vRise.y>.04?vRise.x/(4.4*.04*exp2(floor(log2(vRise.y/.04)))):dot(P,vec2(.8,.6))/4.4;
    line=abs(fract(line+vnoise(P*.03)*1.5)-.5)*2.;
    c=vec3(.040,.086,.018)*(.75+.5*vnoise(P*.011));
    c*=mix(1.,.36+.95*smoothstep(.12,.45,line),1.-smoothstep(.9,2.6,fwP));
    c=mix(c,vec3(.24,.17,.10),edge(plots(P,210.,vec2(105.,70.)).x,1.3,fwP));
  }else if(kind==${KIND.pond}u||kind==${KIND.salt}u){
    bool salt=kind==${KIND.salt}u;
    vec3 p=salt?plots(P,520.,vec2(58.,26.)):plots(P,700.,vec2(120.,52.));
    float full=salt?step(.55,p.y):1.;
    c=salt?mix(vec3(.62,.62,.58),vec3(.20,.24,.24),full):mix(vec3(.012,.036,.038),vec3(.034,.050,.036),p.y);
    c=mix(c,water(c),full*.9);
    coverRough=mix(.8,.36,full);
    float wall=max(edge(p.x,salt?1.2:2.6,fwP),edge(p.z,5.,fwP));
    c=mix(c,mix(vec3(.19,.15,.095),vec3(.08,.115,.04),salt?0.:vnoise(P*.05)),wall);
  }else if(kind==${KIND.sand}u){
    c=vec3(.50,.40,.25)*(.86+.2*vnoise(P*.05))*mix(1.,grain,fine*.5);
  }else if(kind==${KIND.garden}u){
    c=canopy(P,vec3(.046,.108,.028),9.,fwP);
  }else if(kind==${KIND.mangrove}u){
    c=canopy(P,vec3(.034,.080,.030),6.,fwP);
  }else c=canopy(P,vec3(.022,.066,.020),11.,fwP);
  return vec4(c,1.);
}
// Cells are clear up close, and shares of the land from far.
vec4 coverAt(vec2 P,float fwP){
  float far=smoothstep(9.,20.,fwP);
  vec2 q=abs((vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${CELL}./max(uKindsAt.z,1.)-.5);
  far=max(far,uKindsAt.z>1.?smoothstep(.46,.495,max(q.x,q.y)):1.);
  vec4 a=far<1.?coverNear(P,fwP):vec4(0.),b=far>0.?coverFar(P):vec4(0.);
  vec3 c=mix(a.rgb*a.a,b.rgb*b.a,far)/max(mix(a.a,b.a,far),.001);
#ifndef STANDARD
  // The simpler light on phones is stronger.
  c=mix(c,vec3(dot(c,vec3(.33))),.16)*.92;
#endif
  return vec4(c,mix(a.a,b.a,far));
}
`;
