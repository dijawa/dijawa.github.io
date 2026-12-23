import * as THREE from 'three';
import { G, PAINT } from '../shaders.js';
import { NOISE } from '../materials/architecture.js';
import { designs, signature } from './retail.js';
import { POWER, onGrid } from '../outage.js';
import { parking } from './neighborhoods.js';

// World X points east, Z south.
export const venueViews = {
  margoCity: [-18,21210,265,-78,36,10],
  paradiseWalk: [-15553,18482,202,68,35,6],
  dreamland: [-15395,18648,115,23,47,2],
  aeonBsd: [-21200,13644,327,-138,38,12]
};

const wall = new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
wall.onBeforeCompile = shader => {
  shader.uniforms.uNight = G.uNight;
  shader.uniforms.uOutage = G.uOutage;
  shader.vertexShader = 'attribute vec3 facade; varying vec3 vFacade, vSolid;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\nvFacade=facade;vSolid=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader = 'uniform float uNight; varying vec3 vFacade, vSolid;\n'+POWER+NOISE+PAINT+shader.fragmentShader.replace(
    '#include <color_fragment>', `
    #include <color_fragment>
    vec2 uv=vFacade.xy, cell=abs(fract(uv)-.5);
    vec2 aa=max(fwidth(uv),vec2(.001));
    float style=floor(vFacade.z+.5);
    bool hotel=style==1., mall=style==2.;
    vec2 edge=hotel?vec2(.31,.33):mall?vec2(.48,.43):vec2(.27,.37);
    vec2 pane=1.-smoothstep(edge-aa*.55,edge+aa*.55,cell);
    pane=mix(pane,edge*2.,smoothstep(.35,1.,aa));
    float glass=style==0. ? 0. : pane.x*pane.y;
    if(mall && uv.y>1.) glass*=.11;
    float lamps=uNight*power(vSolid.xz);
    // Styles 7 and 8 run on a battery and stay on during a power cut.
    if(style==5. || style==7.) {
      glass=0.;
      totalEmissiveRadiance+=diffuseColor.rgb*(style==7.?uNight:lamps)*2.8;
    }
    // Lit by lamps close by, such as under the canopy of a petrol station.
    if(style==6. || style==8.) {
      glass=0.;
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.85)*(style==8.?uNight*.55:lamps*.8);
    }
    if(style==4.) {
      glass=0.;
      diffuseColor.rgb*=.94+.06*sin(uv.x*2.+sin(uv.y*2.3))*cos(uv.y*3.+sin(uv.x*1.6));
      diffuseColor.rgb+=vec3(.13)*pow(max(0.,sin(uv.x*1.4+sin(uv.y*1.65))*cos(uv.y*1.6)),6.);
    }
    if(style!=5. && style!=7.)diffuseColor.rgb*=paint(vSolid);
    float light=fract(sin(dot(floor(uv),vec2(113.,327.)))*43758.54);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.114,.17)+.035*light,glass);
    totalEmissiveRadiance+=vec3(1.,.72,.36)*glass*lamps*(mall?.91:step(.62,light)*.7);
  `);
};

const box = new THREE.BoxGeometry(), drum = new THREE.CylinderGeometry(.5,.5,1,32);
const cone = new THREE.ConeGeometry(.5,1,12), ball = new THREE.IcosahedronGeometry(.5,0);
const stone=0xe9dfce, slate=0x52616a, glass=0x31647b, trim=0xf6f4e9;
const signs = new Map();
export function signPanel(name, background, width, height) {
  const key=background+'|'+name;
  if(!signs.has(key)) {
    const canvas=document.createElement('canvas');
    canvas.width=384;canvas.height=72;
    const ctx=canvas.getContext('2d');
    ctx.scale(.5,.5);
    ctx.fillStyle=background;ctx.fillRect(0,0,768,144);
    ctx.fillStyle='#fff';ctx.font='bold 92px sans-serif';ctx.textAlign='center';
    ctx.fillText(name,384,104,710);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=4;
    signs.set(key,onGrid(new THREE.MeshBasicMaterial({map})));
  }
  return new THREE.Mesh(new THREE.PlaneGeometry(width,height),signs.get(key));
}

// Batch walls, parapets and small ornaments into one disposable mesh per site.
// The third facade coordinate selects a window pattern. Zero denotes solid trim.
export function builder(x,z) {
  const group=new THREE.Group(), pos=[], colors=[], facade=[], indices=[];
  group.position.set(x,0,z);
  const v=new THREE.Vector3(), c=new THREE.Color(), matrix=new THREE.Matrix4();
  function vertex(a,y,b,u=0,t=0,style=0) {
    pos.push(a,y,b);colors.push(c.r,c.g,c.b);facade.push(u,t,style);
  }
  function shape(geo,color,a,y,b,w,h,d,angle=0,water=false,lit=false) {
    const start=pos.length/3;
    matrix.makeRotationY(angle).scale(v.set(w,h,d)).setPosition(a,y,b);
    c.setHex(color);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i).applyMatrix4(matrix);
      if(water)vertex(v.x,v.y,v.z,v.x,v.z,4);
      else vertex(v.x,v.y,v.z,0,0,lit===true?5:+lit);
    }
    if(geo.index)for(const j of geo.index.array)indices.push(j+start);
    else for(let i=0;i<p.count;i++)indices.push(start+i);
  }
  function frame(a,b,angle,lit=false) {
    const cos=Math.cos(angle),sin=Math.sin(angle);
    return (color,u,y,out,w,h,d)=>shape(box,color,a+cos*u+sin*out,y,b-sin*u+cos*out,w,h,d,angle,false,lit);
  }
  function finish(){
    const geo=new THREE.BufferGeometry();
    for(const [key,values] of [['position',pos],['color',colors],['facade',facade]])
      geo.setAttribute(key,new THREE.Float32BufferAttribute(values,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,wall);
    mesh.receiveShadow=mesh.castShadow=true;
    group.add(mesh);
    return group;
  }
  return {get next(){return pos.length/3;},group,shape,frame,vertex,indices,c,finish};
}

function entrance(model,kind,edge,h) {
  const {a,b,angle,length}=edge;
  const front=model.frame(a,b,angle);
  const aeon=kind==='aeon', walk=kind==='walk', mall=aeon||walk||kind==='mall';
  const w=Math.min(length*.9,aeon?42:mall?23:14);
  const accent=aeon?0xae2366:walk?0xb07d43:mall?0x945343:0x80603e;
  const top=Math.min(h,aeon?21:mall?12:7);
  front(glass,0,top/2,.35,w,top,.65);
  for(let i=-5;i<=5;i++) front(trim,i*w/10,top/2,.81,.21,top,.26);
  for(let i=1;i<top/3;i++)front(slate,0,i*3,.81,w,.18,.29);
  front(0xc9c2b4,0,.76,3,w+2,.55,6);
  front(trim,0,5,3,w+2,.5,6.3);
  front(accent,0,5,6.2,w+2,.45,.14);
  for(const side of [-1,1]){
    front(stone,side*w*.44,2.6,5.3,.52,4.8,.52);
    front(accent,side*w*.52,top*.53,1.1,w*.07,top*1.06,2.3);
  }
  if(!(aeon||walk))return;
  front(trim,0,top+.4,1,w*1.15,1.3,2.5);
  if(typeof document!=='undefined') {
    const sign=signPanel(aeon?'AEON MALL':'PARADISE WALK',aeon?'#a41564':'#684828',w*.88,w*.16);
    sign.position.set(a+Math.sin(angle)*1.15,top-w*.09,b+Math.cos(angle)*1.15);
    sign.rotation.y=angle;
    model.group.add(sign);
  }
}

export function venueBuilding(row,detail,name) {
  const [,kind,,h,rings,[x,z,r],forecourtBlocks]=row;
  const m=builder(x,z);
  const paths=rings.map(ring=>{
    const path=[];
    for(let i=0;i<ring.length;i+=2)path.push(new THREE.Vector2(ring[i]-x,ring[i+1]-z));
    return path;
  });
  const roof=THREE.ShapeUtils.triangulateShape(paths[0],paths.slice(1));
  const variant=Math.abs(Math.round(x+z))%3;
  const roofTone=kind==='culture'?[0x98634c,0x6c706e,0xa46347]:[0xb5b8b7,0x93999b,0xaba69e];
  m.c.setHex(roofTone[variant]);
  for(const path of paths)for(const p of path)m.vertex(p.x,h,p.y);
  for(const [a,b,c] of roof)m.indices.push(c,b,a);
  const hotel=kind==='hotel', culture=kind==='culture', aeon=kind==='aeon', walk=kind==='walk';
  const margo=name==='Margo City';
  const style=hotel?1:culture?3:2;
  const floors=Math.max(1,Math.round(h/(hotel?3.5:5)));
  const design=designs[name];
  const panel=design?design[1]:aeon?0xeae6e0:walk?0xf3e2c4:hotel?[0xc5ccc8,0xecd9c0,0xd5dce1][variant]:stone;
  let best;
  for(const path of paths){
    if(THREE.ShapeUtils.isClockWise(path)===(path===paths[0]))path.reverse();
    for(let i=0;i<path.length;i++){
      const p=path[i], q=path[(i+1)%path.length], length=p.distanceTo(q);
      if(length<.01)continue;
      const angle=Math.atan2(q.y-p.y,p.x-q.x);
      const a=(p.x+q.x)/2,b=(p.y+q.y)/2;
      const spans=Math.max(1,Math.round(length/(hotel?3.6:4.5)));
      const start=m.next;
      m.c.setHex(panel);
      m.vertex(p.x,0,p.y,0,0,style);m.vertex(q.x,0,q.y,spans,0,style);
      m.vertex(q.x,h,q.y,spans,floors,style);m.vertex(p.x,h,p.y,0,floors,style);
      m.indices.push(start,start+2,start+1,start,start+3,start+2);
      if(design && path===paths[0]){
        const score=Math.min(length,48)*(1+.7*Math.cos(angle-design[4]*Math.PI/180));
        if(!best || score>best.score)best={a,b,angle,length,score};
      }
      if(!detail || length<2)continue;
      const side=m.frame(a,b,angle);
      side(trim,0,h+.32,0,length+.12,.72,.5);
      if(length<6 || path!==paths[0])continue;
      side(hotel?slate:trim,0,h/floors,.24,length,.5,.72);
      if(hotel && floors>=4){
        for(let floor=3;floor<floors;floor+=3)side(trim,0,h*floor/floors,.15,length,.32,.64);
        for(const s of [-1,1])side(slate,s*(length/2-.32),h/2,.12,.56,h,.64);
      }
      if(kind==='mall' && length>12){
        side(design?.[2]??[0x934d34,0x3b757a,0x83624b][variant],0,h-.9,.22,length,1.15,.66);
        for(let k=1;k<spans;k+=2)side(trim,(k/spans-.5)*length,h/2,.25,.75,h,.76);
      }
      if(culture)side(0x78563e,0,h-.24,.25,length+.45,.48,1.25);
      if(aeon||walk){
        side(aeon?0xb22371:0xad7945,0,h-1.25,.23,length,.73,.5);
        for(let k=0;k<spans;k++)side(k%4===0?slate:trim,((k+.5)/spans-.5)*length,h*.63,.36,.39,h*.68,.71);
      }
      const score=aeon ? -Math.hypot(a+x+21166,b+z-13596) :
        walk ? -Math.hypot(a+x+15531,b+z-18443) : length;
      if(!design && (!best||score>best.score))best={a,b,angle,length,score};
    }
  }
  if(design && best)signature(m,design,best,h,r,detail,signPanel);
  if(name==='Plaza Bintaro Jaya'){
    const lot=m.frame(-10350-x,10047-z,-.71);
    parking(lot,0,-6.2,18);
  }else if(kind==='mall' && best && best.length>58 && (detail || design)){
    const face=m.frame(best.a,best.b,best.angle);
    const count=Math.min(12,Math.floor((best.length-52)/5.6));
    for(const side of [-1,1])parking(face,side*(26+count*1.4),4.9,count);
  }
  if(detail && best && !design){
    if(margo)margoEntrance(m,best,h);
    else if(best.length>9 && (!aeon||h===24))entrance(m,kind,best,h);
    const w=Math.min(r,26), angle=best.angle;
    const top=m.frame(0,0,angle);
    if(w>3){
      top(stone,0,h+1,0,w,2,w*.57);
      top(slate,0,h+2.1,0,w+.3,.25,w*.6);
      for(let i=-1;i<=1;i++){
        top(trim,i*w*.3,h+2.55,0,w*.25,.87,w*.39);
        top(0x56626a,i*w*.3,h+3,0,w*.19,.1,w*.28);
      }
      if(w>10)for(const s of [-1,1])for(let i=-2;i<=2;i++)
        top(0x46677f,i*w*.26,h+.32,s*w*.53,w*.24,.55,w*.24);
    }
  }
  if(detail && (walk || forecourtBlocks))forecourt(m,walk,x,z);
  const group=m.finish();
  group.name=name || kind;
  return group;
}


function margoEntrance(m,{a,b,angle},h){
  const front=m.frame(a,b,angle);
  const cx=a+Math.sin(angle)*6, cz=b+Math.cos(angle)*6;
  const brass=0xd19e58;
  front(0xc6b9aa,0,.66,11,91,.56,22);
  front(0x59504f,0,10,2,75,20,5);
  front(glass,0,9,5,67,17,2);
  for(let u=-32;u<=32;u+=4)front(stone,u,9,6.2,.48,18,.47);
  for(const side of [-1,1]){
    front(brass,side*31,13,7,10,25,5);
    for(let j=-4;j<=4;j++)front(0x775339,side*31+j,13,9.6,.32,25,.4);
    front(0x82553a,side*66,10,1,48,14,2.8);
    for(let j=-6;j<=6;j++)front(stone,side*66+j*3.6,10,2.6,1,14,.7);
  }
  m.shape(drum,glass,cx,10,cz,31,20,31);
  m.shape(drum,trim,cx,20,cz,34,1,34);
  for(let j=0;j<8;j++){
    const r=17-j*1.95;
    m.shape(cone,0x388798,cx,30.5+j*1.24,cz,r*2,21-j*2.48,r*2);
    m.shape(drum,trim,cx,20.4+j*2.48,cz,r*2+.2,.42,r*2+.2);
  }
  m.shape(drum,brass,cx,41,cz,.64,7,.64);
  front(trim,0,6,16,48,.6,11);
  front(0x382f33,0,h,21.6,28,5,1.8);
  if(typeof document!=='undefined'){
    const sign=signPanel('MARGO CITY','#372e32',27,4.7);
    sign.rotation.y=angle;
    sign.position.set(a+Math.sin(angle)*22.6,h,b+Math.cos(angle)*22.6);
    m.group.add(sign);
  }
}

function forecourt(m,walk,x,z){
  const ox=(walk?-15531:-21166)-x, oz=(walk?18443:13596)-z;
  const plaza=m.frame(ox,oz,0);
  if(walk){
    const line=[[5,-9],[-5,9],[-17,31],[-22,51],[-24,73],[-20,88],[-9,103],[-8,126]];
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1], [u,v]=line[i];
      const slab=m.frame(ox+(a+u)/2,oz+(b+v)/2,Math.atan2(b-v,u-a));
      slab(0xcebfa6,0,.54,0,Math.hypot(a-u,b-v)+3,.31,18);
      slab(0x958879,0,.71,-5,Math.hypot(a-u,b-v),.08,1.1);
      if(i>1)garden(m,ox+u+5,oz+v,2.7);
    }
    for(let i=0;i<5;i++){
      const u=-8-i*1.8,v=27+i*10;
      m.shape(drum,0xe0c37b,ox+u,2,oz+v,.26,3,.26);
      m.shape(cone,i%2?0xd26336:0xe8b234,ox+u,4,oz+v,5,2,5);
      plaza(0x875b37,u+1,1.17,v,1.3,1,3.6);
    }
    return;
  }
  const canopy=m.frame(ox-11,oz+4,-2.18);
  canopy(trim,0,5.55,0,34,.66,12);
  for(let i=-3;i<=3;i++)canopy(0x6a9bac,i*4.6,5.99,0,4.15,.3,11);
  for(const s of [-1,1])canopy(slate,s*15,3,5,.7,5.5,.7);
  m.shape(drum,0xddcfbd,ox-3,.5,oz-35,39,.54,40);
  for(let j=0;j<4;j++){
    const a=ox-4+(j%2?7:-7), b=oz-35+(j<2?7:-7);
    m.shape(drum,0x58924b,a,.91,b,12,.42,12);
    for(let t=0;t<22;t++){
      const angle=t*2.4,dist=Math.sqrt(t)*1.06;
      m.shape(ball,t%3===0?0xffeadc:0xeb75aa,a+Math.cos(angle)*dist,1.43,b+Math.sin(angle)*dist,2,.98,2);
    }
  }
  for(let i=0;i<6;i++)garden(m,ox-41,oz-50+6*i,3.1);
  garden(m,ox-3,oz-35,3);
  const skylight=m.frame(ox+49,oz-47,.19);
  skylight(0xb7aba2,0,26,0,52,4,31);
  skylight(trim,0,28.1,0,53,.4,32);
  for(let i=0;i<5;i++)skylight(0x7691a5,0,28.4,i*5-10,44,.5,3.3);
}

function garden(m,x,z,r) {
  m.shape(drum,0x7f9c49,x,.78,z,r*2,.44,r*2);
  m.shape(drum,0x765436,x,2.2,z,.45,3.2,.45);
  for(const [u,v,h,c] of [[.8,0,4,0x488242],[-.85,.4,4.6,0x599044],[0,-.6,5.5,0x88ad50]])
    m.shape(ball,c,x+u,h,z+v,3.6,3.8,3.6);
}

export function dreamland(detail) {
  // The POI supplies a centre, not surveyed pool outlines. Keep the
  // recreation area between the two surrounding access roads.
  const m=builder(-15399,18645);
  const rect=m.frame(0,0,0);
  rect(0xd6c19a,8,.32,10,50,.56,80);
  rect(0xd6c19a,5,.32,-31,44,.56,10);
  rect(0xe6d6b8,-3,.36,27,41,.64,33);
  for(const [a,b,w,d] of [[5,19,43,42],[8,-10,41,35]]){
    m.shape(drum,trim,a,.68,b,w,.32,d);
    m.shape(drum,0x16a7ba,a,.83,b,w-1.6,.21,d-1.6);
    m.shape(drum,0x45cfdb,a,.95,b,w-4,.08,d-4,0,true);
  }
  rect(trim,6,.74,-17,33,.32,27);
  m.shape(box,0x33c0d9,6,.98,-17,31,.13,25,0,true);
  rect(stone,30,2.65,3,7,5,42);
  rect(0xa3533b,30,5.3,3,8,.6,43);
  rect(stone,-4,2.2,46,34,4.3,7);
  rect(0x91432e,-4,4.6,46,35,.65,8);
  for(let i=0;i<8;i++)rect(glass,-18+i*4,2.4,49.53,3.2,2.86,.17);
  m.shape(drum,0xf4dfb0,4,1.24,18,9,.55,9);
  m.shape(cone,0x238967,4,6.2,18,12,3,12);
  if(detail){
    for(let i=0;i<8;i++){
      const t=i*Math.PI/4;
      m.shape(drum,stone,4+3.8*Math.cos(t),3.1,18+3.8*Math.sin(t),.41,3.6,.41);
    }
    for(let j=0;j<15;j++){
      const h=1.45+Math.sin(Math.PI*j/14)*1.3;
      rect(0x71af43,4,h,22+j*1.26,3,.23,1.28);
      for(const x of [2.5,5.5])rect(0x32814a,x,h+.54,22+j*1.26,.18,1.15,1.28);
    }
    for(let j=-2;j<=2;j++)rect(trim,6+j*5.1,1.06,-17,.15,.04,24.9);
    for(let j=0;j<6;j++){
      const z=-24+j*8;
      rect(glass,26.4,2.6,-14+j*6.7,.24,2.7,5.7);
      m.shape(drum,stone,-14,2.35,z,.18,3,.18);
      m.shape(cone,j%2?0xfc783c:0xfad246,-14,4,z,5,1.45,5);
    }
    for(const x of [15,20])for(const z of [0,6])rect(slate,x,4.35,z,.39,7,.39);
    rect(0xf6ca55,17.5,8,3,7,.6,8);
    m.shape(cone,0xe85132,17.5,12,3,9,4,9);
    for(const side of [-1,1]){
      const curve=new THREE.CatmullRomCurve3([[17+side,8,6],[16+side*3,7,9],
        [14+side*4,5,12],[14+side*4,3,16],[15+side*3,1.5,21]].map(v=>new THREE.Vector3(...v)));
      const tube=new THREE.TubeGeometry(curve,24,.97,10,false);
      m.shape(tube,side===1?0xffb416:0xe85437,0,0,0,1,1,1);
      tube.dispose();
    }
    for(let i=0;i<7;i++)garden(m,-12+i*6,-34+i%2,2.6);
    for(let i=0;i<6;i++)garden(m,-20,13+i*5,2.5);
    for(let i=0;i<7;i++)garden(m,31,29+i*3,2);
  }
  return m.finish();
}

export function addVenues(tile,slot,viewport,tall,sites=[]) {
  const {id,venues=[]}=slot.entry;
  const level=view=>slot.tier===1 && !view.eco && view.height<2400 ? 2 : 1;
  if(id==='13047-8481'){
    tile.places ??= [];
    tile.places.push(['Paradise Dreamland',-15399,18645,'culture',1,15]);
    const bounds=new THREE.Box3(new THREE.Vector3(-15425,0,18606),new THREE.Vector3(-15362,16,18696));
    viewport.add(tall,bounds,mode=>dreamland(mode===2),{scaled:true,level,
      pick:{name:'Paradise Dreamland',kind:'culture',x:-15393.5,z:18651,w:31,d:45,h:16}});
  }
  if(!venues.length)return;
  const replaced=new Set();
  for(const row of venues){
    const [i,kind,block,h,[outline],,forecourtBlocks=[]]=row;
    const place=tile.places[i];
    if(sites.some(s=>s.upgrade && s.contains(row[5][0],row[5][1]))){
      if(block>=0)replaced.add(block);
      continue;
    }
    const extra=designs[place[0]] ? 20 : 0;
    if(kind==='aeon')place[0]='AEON Mall BSD City';
    place[5]=Math.max(place[5],place[0]==='Margo City'?46:h+6+extra);
    if(block>=0)replaced.add(block);
    for(const index of forecourtBlocks)replaced.add(index);
    const bounds=new THREE.Box3(), point=new THREE.Vector3();
    for(let k=0;k<outline.length;k+=2)bounds.expandByPoint(point.set(outline[k],0,outline[k+1]));
    bounds.max.y=place[0]==='Margo City' ? 46 : h+5+extra;
    viewport.add(tall,bounds.expandByScalar(kind==='walk'||place[0]==='Margo City'?24:10),mode=>venueBuilding(row,mode===2,place[0]),{scaled:true,level,
      pick:{name:place[0],kind:place[3],ring:outline,h}});
  }
  tile.blocks=tile.blocks.filter((_,i)=>!replaced.has(Math.floor(i/6)));
  tile.count=tile.blocks.length/6;
}
