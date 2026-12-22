import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { G } from '../shaders.js';

// The PGN sign as raised shapes, without an image. Outlines use the proportions
// of the wordmark (x right, y down) and are placed on a square of 512 units.
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
// A slanted stroke whose ends are cut level, as in A, M and N.
const slant=(xa,ya,xb,yb,w)=>[[xa-w/2,ya],[xa+w/2,ya],[xb+w/2,yb],[xb-w/2,yb]];

// A stroke of even width along a curve.
function stroke(path,w){
  const left=[],right=[];
  path.forEach(([x,y],i)=>{
    const [ax,ay]=path[Math.max(0,i-1)],[bx,by]=path[Math.min(path.length-1,i+1)];
    const n=w/2/Math.hypot(bx-ax,by-ay),dx=(by-ay)*n,dy=(ax-bx)*n;
    left.push([x+dx,y+dy]);
    right.unshift([x-dx,y-dy]);
  });
  return [...left,...right];
}
function arc(cx,cy,rx,ry,from,to,steps=12){
  return Array.from({length:steps+1},(_,i)=>{
    const a=(from+(to-from)*i/steps)*Math.PI/180;
    return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
  });
}

export function letter(char,x0,x1,y0,y1,t){
  const w=x1-x0,h=y1-y0,c=(x0+x1)/2,c0=(y0+y1)/2,s=t*1.12;
  const bowl=()=>{
    const r=(h*.58-t)/2,edge=x1-t/2-(char==='R'?w*.08:0);
    return stroke([[x0+t/2,y0+t/2],...arc(edge-r,y0+t/2+r,r,r,-90,90),[x0+t/2,y0+t/2+2*r]],t);
  };
  switch(char){
    case 'H':return [rect(x0,y0,x0+t,y1),rect(x1-t,y0,x1,y1),rect(x0,c0-t/2,x1,c0+t/2)];
    case 'I':return [rect(x0,y0,x1,y1)];
    case 'T':return [rect(x0,y0,x1,y0+t),rect(c-t/2,y0,c+t/2,y1)];
    case 'E':return [rect(x0,y0,x0+t,y1),...[y0,(y0+y1-t)/2,y1-t].map(y=>rect(x0,y,x1,y+t))];
    case 'P':return [rect(x0,y0,x0+t,y1),bowl()];
    case 'R':return [rect(x0,y0,x0+t,y1),bowl(),slant(x0+w*.42,y0+h*.52,x1-s*.6,y1,s*1.1)];
    case 'A':return [slant(c,y0,x0+s/2,y1,s),slant(c,y0,x1-s/2,y1,s),rect(x0+w*.24,y1-h*.38,x1-w*.24,y1-h*.38+t)];
    case 'N':return [rect(x0,y0,x0+t,y1),rect(x1-t,y0,x1,y1),slant(x0+s/2,y0,x1-s/2,y1,s)];
    case 'M':return [slant(x0+w*.17,y0,x0+s/2,y1,s),slant(x0+w*.17,y0,c,y1,s),slant(x1-w*.17,y0,c,y1,s),slant(x1-w*.17,y0,x1-s/2,y1,s)];
    case 'G':{
      const cy=(y0+y1)/2;
      return [stroke(arc(c,cy,(w-t)/2,(h-t)/2,-42,-352,20),t),rect(c+w*.06,cy,x1,cy+t)];
    }
    case 'S':{
      const r=(h-t)/4,rx=(w-t)/2;
      return [stroke([...arc(c,y0+t/2+r,rx*.92,r,-35,-270,12),...arc(c,y1-t/2-r,rx,r,-90,145,12).slice(1)],t)];
    }
  }
}

const mark=[
  [0xe30613,s=>s.moveTo(216,0).lineTo(328,0).quadraticCurveTo(344,1,352,12).lineTo(412,105).lineTo(304,105).quadraticCurveTo(286,104,278,92)],
  [0x0069b4,s=>s.moveTo(0,319).lineTo(105,155).quadraticCurveTo(115,140,136,137).lineTo(246,137).lineTo(135,304).quadraticCurveTo(126,318,104,319)],
  [0xc8d400,s=>s.moveTo(216,242).lineTo(276,153).quadraticCurveTo(286,138,302,137).lineTo(412,137).lineTo(350,230).quadraticCurveTo(341,242,326,242)]
];
// The three shapes on their own, about one unit wide around the origin.
let alone;
export const pertaminaMark=()=>alone??=mark.map(([color,draw],i)=>{
  const path=new THREE.Path();
  draw({moveTo(x,y){path.moveTo(x,y);return this;},lineTo(x,y){path.lineTo(x,y);return this;},
    quadraticCurveTo(...p){path.quadraticCurveTo(...p);return this;}});
  return [color,new THREE.ExtrudeGeometry(new THREE.Shape(path.getPoints(5).map(({x,y})=>new THREE.Vector2(x/206-1,(160-y)/206))),
    {depth:1,bevelEnabled:false}),.08+i*.001];
});
const words=[
  [0x101214,137,242,22,[['P',480,545],['E',559,619],['R',633,715],['T',718,790],['A',785,888],['M',889,1011],['I',1026,1048],['N',1069,1167],['A',1177,1280]]],
  [0xe30613,287,370,14,[['G',485,563],['A',566,643],['S',648,698],['N',748,818],['E',836,881],['G',893,971],['A',973,1050],['R',1061,1116],['A',1117,1193]]]
];

// The square version stacks two words under the mark. The wide one puts
// PERTAMINA beside it, as on Grha Pertamina.
function signGeometry(wide){
  const parts=[];
  const add=(geometry,color)=>{
    const c=new THREE.Color(color),n=geometry.attributes.position.count;
    geometry.deleteAttribute('uv');
    geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3).map((_,i)=>c.toArray()[i%3]),3));
    parts.push(geometry);
  };
  const raise=(shapes,color)=>add(new THREE.ExtrudeGeometry(shapes,{depth:wide?.012:.022,bevelEnabled:false,curveSegments:5}),color);
  // From the square of 512 units to one metre around the origin.
  const point=wide?(x,y)=>new THREE.Vector2(x/1280-.5,(160-y)/1280):(x,y)=>new THREE.Vector2(x/512-.5,.5-y/512);
  const lift=wide?[0,0]:[50,18];
  for(const [color,draw] of mark){
    const path=new THREE.Path();
    draw({moveTo(x,y){path.moveTo(x,y);return this;},lineTo(x,y){path.lineTo(x,y);return this;},
      quadraticCurveTo(...p){path.quadraticCurveTo(...p);return this;}});
    raise(new THREE.Shape(path.getPoints(5).map(({x,y})=>point(x+lift[0],y+lift[1]))),color);
  }
  const k=.584;
  for(const [color,top,bottom,width,row] of wide?words.slice(0,1):words)
    raise(row.flatMap(([char,x0,x1])=>letter(char,x0,x1,top,bottom,width))
      .map(outline=>new THREE.Shape(outline.map(([x,y])=>wide?point(x,y):point(20+(x-472)*k,352+(y-130)*k)))),color);
  const merged=mergeGeometries(parts);
  return merged.setIndex([...Array(merged.attributes.position.count).keys()]);
}

const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
// Lit from within. The black letters glow white at night to stand out from the wall.
material.customProgramCacheKey=()=>'pgn-sign';
material.onBeforeCompile=shader=>{
  shader.uniforms.uNight=G.uNight;
  shader.fragmentShader='uniform float uNight;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n  vec3 lit=mix(vec3(.85),diffuseColor.rgb,step(.05,max(diffuseColor.r,diffuseColor.b)));\n  totalEmissiveRadiance+=mix(diffuseColor.rgb*.3,lit*.85,uNight);');
};

const shapes=new Map();
function sign(name,size,wide){
  if(!shapes.has(wide))shapes.set(wide,signGeometry(wide));
  const mesh=new THREE.Mesh(shapes.get(wide),material);
  mesh.name=name;
  mesh.scale.setScalar(size);
  return mesh;
}
export const pgnSign=size=>sign('Papan PGN',size,false);
export const pertaminaSign=width=>sign('Papan Pertamina',width,true);

// Free-standing capitals, one unit high from y=0 and centred on x.
const widths={I:.17,A:.86,M:.96},rows=new Map();
export function lettering(text,depth){
  const key=text+depth;
  if(!rows.has(key)){
    let x=0;
    const outlines=[...text].flatMap(char=>{
      if(char===' '){x+=.42;return [];}
      const start=x,w=widths[char]??.7;
      x+=w+.17;
      return letter(char,start,start+w,0,1,.17);
    });
    const solid=new THREE.ExtrudeGeometry(outlines.map(o=>new THREE.Shape(o.map(([a,b])=>new THREE.Vector2(a-(x-.17)/2,1-b)))),
      {depth,bevelEnabled:false}).translate(0,0,-depth/2);
    rows.set(key,solid.setIndex([...Array(solid.attributes.position.count).keys()]));
  }
  return rows.get(key);
}
