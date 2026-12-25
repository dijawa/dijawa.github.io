import * as THREE from 'three';
import { commitInstances } from '../viewport.js';
import { chance, codeAt, looks } from '../rumah.js';

// One roof and one body for every form of house, drawn as instances. The plan is
// one unit wide along X, the ridge, and one deep. A roof counts its height in
// units of the depth, so a deeper house gets a higher roof. A body is one unit
// high from the ground to the eaves.
function kit() {
  const pos=[],colors=[];
  const face=(shade,...p)=>{
    const c=Array.isArray(shade)?shade:[shade,shade,shade];
    for(let i=2;i<p.length;i++)for(const v of [p[0],p[i-1],p[i]]){pos.push(...v);colors.push(...c);}
  };
  const box=(shade,x,y,z,w,h,d)=>{
    const [a,b,e,f,g,i]=[x-w/2,x+w/2,y,y+h,z-d/2,z+d/2];
    face(shade,[a,e,i],[b,e,i],[b,f,i],[a,f,i]);face(shade,[b,e,g],[a,e,g],[a,f,g],[b,f,g]);
    face(shade,[b,e,i],[b,e,g],[b,f,g],[b,f,i]);face(shade,[a,e,g],[a,e,i],[a,f,i],[a,f,g]);
    face(shade,[a,f,i],[b,f,i],[b,f,g],[a,f,g]);
  };
  // Frames [height, half length, half depth] one above the other: hipped roofs.
  const tiers=rows=>{
    for(let i=1;i<rows.length;i++){
      const [y,a,b]=rows[i-1],[t,c,d]=rows[i],at=(h,x,z,s,u)=>[s*x,h,u*z];
      for(const s of [1,-1])face(1,[-s*a,y,s*b],[s*a,y,s*b],[s*c,t,s*d],[-s*c,t,s*d]);
      for(const s of [1,-1])face(.94,at(y,a,b,s,s),at(y,a,b,s,-s),at(t,c,d,s,-s),at(t,c,d,s,s));
    }
  };
  // A roof with open ends: [z, height] across, and how far it reaches along X.
  const sheets=(line,half,gable=.5)=>{
    for(let i=1;i<line.length;i++){
      const [z,y]=line[i-1],[u,t]=line[i];
      face(1,[half,y,z],[-half,y,z],[-half,t,u],[half,t,u]);
    }
    if(gable)for(const s of [1,-1])for(let i=2;i<line.length;i++)
      face(gable,...[line[0],line[i-1],line[i]].map(([z,y])=>[s*half*.93,y,z]));
  };
  const finish=()=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return geo;
  };
  return {face,box,tiers,sheets,finish};
}

const dark=[.16,.13,.10],glass=[.10,.14,.16],post=[.34,.22,.13],stone=[.55,.52,.48];
// Walls with a door and windows at the front. `from` is the floor above ground.
function room(k,{from=0,w=.94,d=.92,at=0,door=dark,frame=.72}={}) {
  const front=at+d/2+.004,top=1.02;
  k.box(1,0,from,at,w,top-from,d);
  k.box(door,0,from+.02,front,.13,.72*(1-from),.012);
  for(const x of [-.3,.3]){
    k.box(frame,x,from+.3,front,.15,.42*(1-from),.01);
    k.box(glass,x,from+.33,front+.004,.12,.36*(1-from),.01);
  }
  for(const s of [-1,1])k.box(glass,s*(w/2+.002),from+.33,at,.008,.36*(1-from),.16);
}
const posts=(k,z,list,color=post,from=0,thick=.022)=>{for(const x of list)k.box(color,x,from,z,thick,1.02-from,thick);};
const stilts=(k,floor,d=.42)=>{for(const x of [-.44,0,.44])for(const z of [-d,0,d])k.box(stone,x,0,z,.05,floor,.05);};

const shapes={
  // Central and East Java: a steep middle on the four tall posts of the hall.
  joglo:{wall:2.7,roof(k){k.tiers([[-.05,.62,.66],[.1,.4,.42],[.19,.24,.27],[.66,.13,0]]);k.box(.8,0,.65,0,.28,.035,.04);},
    body(k){room(k,{d:.6,at:-.17});k.box(.7,0,0,.02,1.06,.09,1.02);posts(k,.44,[-.46,-.17,.17,.46]);posts(k,.44,[-.46,.46]);}},
  limasan:{wall:2.7,roof(k){k.tiers([[-.05,.6,.64],[.09,.48,.44],[.42,.27,0]]);k.box(.8,0,.41,0,.56,.03,.035);},
    body(k){room(k,{d:.72,at:-.1});k.box(.75,0,0,.02,1.02,.08,1);posts(k,.44,[-.45,-.15,.15,.45]);}},
  kampung:{wall:2.7,roof(k){k.sheets([[.66,-.06],[.3,.14],[0,.42],[-.3,.14],[-.62,-.04]],.56);k.box(.8,0,.41,0,1.12,.03,.035);},
    body(k){room(k,{d:.78,at:-.07});posts(k,.44,[-.45,-.15,.15,.45]);}},
  // Priangan: wings on both sides of the ridge that flatten out, like a bird
  // that beats its wings, and crossed laths at the ends of the ridge.
  julang:{wall:2.9,roof(k){
    k.sheets([[.8,.02],[.36,.13],[0,.5],[-.36,.13],[-.8,.02]],.55);
    for(const s of [-1,1])for(const u of [-1,1])k.face([.3,.24,.17],[s*.56,.44,-u*.05],[s*.56,.44,-u*.02],[s*.56,.62,u*.1],[s*.56,.62,u*.07]);},
    body(k){stilts(k,.2);room(k,{from:.2,d:.8});k.box(post,0,.18,.5,.7,.03,.22);posts(k,.6,[-.44,.44],post,0);k.box(stone,.1,0,.68,.16,.1,.1);}},
  panggung:{wall:3,roof(k){k.sheets([[.62,-.05],[0,.4],[-.62,-.05]],.57);},
    body(k){stilts(k,.22);room(k,{from:.22,d:.84});k.box(post,0,.2,.49,.5,.03,.18);k.box(stone,.1,0,.62,.16,.12,.12);}},
  // Kanekes: thatch that comes down low on one side, floors on river stones.
  baduy:{wall:2.7,roof(k){k.sheets([[.86,-.2],[.4,.16],[-.06,.6],[-.62,-.08]],.55,.62);k.sheets([[.88,-.24],[.42,.1]],.57,0);},
    body(k){stilts(k,.24);k.box(1,0,.24,-.06,.92,.78,.8);k.box(dark,-.16,.26,.345,.12,.62,.012);for(const x of [-.4,-.02,.18,.4])k.box(.6,x,.24,.345,.014,.78,.012);
      k.box(post,0,.22,.5,.92,.03,.3);posts(k,.62,[-.42,0,.42],post,0);}},
  // Madura: hipped with a veranda, the ridge ends turned up as on a temple.
  bangsal:{wall:2.8,roof(k){k.tiers([[-.07,.6,.7],[.1,.46,.4],[.4,.3,0]]);
    k.box([1.1,1,.9],0,.39,0,.6,.03,.035);
    for(const s of [-1,1]){k.face([1.2,1.15,1.05],[s*.24,.4,0],[s*.33,.4,0],[s*.38,.56,0],[s*.31,.45,0]);k.box([1.1,1,.9],s*.3,.4,0,.03,.06,.05);}},
    body(k){room(k,{d:.68,at:-.12,door:[.06,.33,.30],frame:[.10,.42,.38]});k.box([.8,.42,.3],0,0,.04,1.02,.1,1.02);posts(k,.46,[-.46,-.2,.2,.46],[.08,.42,.38],0,.03);}},
  // Tengger: steep against the rain of the mountain, with a gabled porch.
  tengger:{wall:2.9,roof(k){k.sheets([[.58,-.05],[0,.52],[-.58,-.05]],.54,.8);
    // The porch gable looks to the front.
    for(const s of [-1,1])k.face(.92,[-.25+s*.2,-.02,.72],[-.25,.3,.72],[-.25,.3,.18],[-.25+s*.2,-.02,.46]);
    k.face(.8,[-.43,-.02,.69],[-.07,-.02,.69],[-.25,.27,.69]);k.box([.4,.36,.34],.3,.3,-.12,.05,.32,.07);},
    body(k){room(k,{d:.94});k.box(.9,-.25,0,.56,.34,1,.2);k.box(dark,-.25,.02,.664,.13,.74,.01);k.box(.62,0,0,0,.98,.12,.98);}},
  // Kemiren: a steep gable of four planes that break towards low eaves.
  osing:{wall:2.6,roof(k){k.sheets([[.7,-.08],[.33,.08],[0,.56],[-.33,.08],[-.7,-.08]],.55,.5);k.box(.85,0,.55,0,1.1,.03,.04);},
    body(k){room(k,{d:.72,at:-.12});posts(k,.46,[-.46,-.16,.16,.46]);for(const x of [-.31,.31])k.box([.55,.32,.18],x,.06,.46,.28,.3,.012);}},
  // Small ones beside a house: the prayer house and kitchen of a Madurese
  // yard, and the rice barn of the Baduy and of Priangan.
  langgar:{wall:2.5,roof(k){k.tiers([[-.06,.66,.66],[.12,.42,.42],[.5,.12,0]]);},
    body(k){stilts(k,.2);k.box(1,0,.2,-.08,.9,.82,.74);k.box([.5,.34,.2],0,.18,0,1,.04,1);k.box([.06,.33,.30],0,.24,.3,.24,.6,.012);posts(k,.46,[-.46,.46],[.08,.42,.38]);}},
  dapur:{wall:2.2,roof(k){k.sheets([[.6,-.05],[0,.34],[-.6,-.05]],.56,.4);},body(k){k.box([.62,.5,.34],0,0,0,.9,1.02,.86);k.box(dark,-.2,.02,.436,.2,.76,.012);}},
  leuit:{wall:2.4,roof(k){k.sheets([[.8,-.12],[0,.8],[-.8,-.12]],.68,.62);},
    body(k){stilts(k,.4);k.face(1,[-.4,.4,.3],[.4,.4,.3],[.48,1.02,.42],[-.48,1.02,.42]);k.face(1,[.4,.4,-.3],[-.4,.4,-.3],[-.48,1.02,-.42],[.48,1.02,-.42]);
      for(const s of [-1,1])k.face(.9,[s*.4,.4,-.3],[s*.4,.4,.3],[s*.48,1.02,.42],[s*.48,1.02,-.42]);}}
};
export const forms=Object.keys(shapes);
const made=new Map();
export function houseParts(form) {
  if(!made.has(form)){
    const roof=kit(),body=kit();
    shapes[form].roof(roof);shapes[form].body(body);
    made.set(form,{roof:roof.finish(),body:body.finish(),wall:shapes[form].wall});
  }
  return made.get(form);
}

// Rows of tiles on the roof that fade before they are finer than a pixel.
const roofing=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),walling=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
roofing.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 vTile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vTile=vec2(position.x*length(instanceMatrix[0].xyz),position.y*length(instanceMatrix[1].xyz));`);
  shader.fragmentShader='varying vec2 vTile;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float tileStep=fwidth(vTile.y)*4.5,tileSpot=fract(sin(dot(floor(vTile*vec2(1.1,4.5)),vec2(12.99,78.23)))*43758.5);
  diffuseColor.rgb*=mix(1.,(.84+.3*tileSpot)*mix(.72,1.08,smoothstep(0.,.45,fract(vTile.y*4.5))),1.-smoothstep(.25,.8,tileStep));`);
};

const matrix=new THREE.Matrix4(),size=new THREE.Vector3(),color=new THREE.Color();
// Two meshes for every form in `rows`: [form, x, north, angle, w, d, roof, wall]
// with colours as [r, g, b]. The group stands at the middle of its tile.
export function houseLayer(x,y,rows) {
  const group=new THREE.Group(),byForm=new Map();
  for(const row of rows){
    if(!byForm.has(row[0]))byForm.set(row[0],[]);
    byForm.get(row[0]).push(row);
  }
  for(const [form,list] of byForm){
    const {roof,body}=houseParts(form),parts=[[body,walling],[roof,roofing]].map(([geo,material])=>{
      const mesh=new THREE.InstancedMesh(geo,material,list.length);
      mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(list.length*3),3);
      mesh.receiveShadow=true;
      group.add(mesh);
      return mesh;
    });
    parts[0].userData.with={form,list,roof:parts[1]};
  }
  group.position.set(x,0,-y);
  group.userData.update=view=>{
    for(const mesh of group.children){
      const {form,list,roof}=mesh.userData.with??{};
      if(!list)continue;
      const {wall}=houseParts(form);
      mesh.castShadow=roof.castShadow=view.height<1300;
      let count=0;
      for(const [,e,n,a,w,d,top,side] of list){
        if(!view.visible(e,3,-n,Math.max(w,d)*.8+4))continue;
        matrix.makeRotationY(a).scale(size.set(w,wall,d)).setPosition(e-x,0,y-n);
        mesh.setMatrixAt(count,matrix);mesh.setColorAt(count,color.setHex(side));
        matrix.makeRotationY(a).scale(size.set(w,d,d)).setPosition(e-x,wall,y-n);
        roof.setMatrixAt(count,matrix);roof.instanceColor.set(top,count++*3);
      }
      mesh.count=roof.count=count;
      commitInstances(mesh);commitInstances(roof);
    }
  };
  return group;
}

// The rows for houseLayer. The front is the long side that faces the street.
export function houseRows(tile,picked,name,front=()=>true) {
  const {roofs,walls}=looks[name],{blocks}=tile;
  return picked.map(([j,form])=>{
    const x=tile.x+blocks[j]/2,n=tile.y+blocks[j+1]/2;
    let w=blocks[j+2]/4,d=blocks[j+3]/4,a=blocks[j+4]/1000;
    if(d>w){[w,d]=[d,w];a+=Math.PI/2;}
    a%=2*Math.PI;
    // The homes of a Madurese yard look south, as the yard lies there.
    if(name==='madura'?Math.cos(a)<0:!front(x,n,a))a+=Math.PI;
    const code=codeAt(blocks[j+4]);
    return [form,x,n,a,w,d,roofs[code<0?5:code],walls[Math.floor(chance(x,n,3)*walls.length)]];
  });
}
