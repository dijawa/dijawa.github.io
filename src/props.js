import * as THREE from 'three';
import { inSceneMetres } from './origin.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { store } from './games.js';
import { toast } from './share.js';

export const types={tree:'Pohon',cart:'Gerobak bakso',balloon:'Balon udara',sign:'Papan nama'};
export const limit=120;

// Saved data can be edited or come from an older version.
export function validProps(rows){
  if(!Array.isArray(rows))return [];
  return rows.filter(p=>p&&Object.hasOwn(types,p.type)&&['x','y','z','turn','scale'].every(k=>Number.isFinite(p[k]))&&
    Math.abs(p.x)<2e5&&Math.abs(p.z)<2e5&&p.y>=0&&p.y<1200&&p.scale>=.4&&p.scale<=12)
    .slice(0,limit).map(({type,x,y,z,turn,scale,text})=>({type,x,y,z,turn,scale,...(type==='sign'?{text:String(text??'').slice(0,24)}:{})}));
}

function part(geo,tint,x=0,y=0,z=0){
  const g=(geo.index?geo.toNonIndexed():geo).translate(x,y,z),c=new THREE.Color(tint);
  g.deleteAttribute('uv');
  g.setAttribute('color',new THREE.Float32BufferAttribute(Array.from({length:g.attributes.position.count},()=>[c.r,c.g,c.b]).flat(),3));
  return g;
}
const box=(w,h,d,...rest)=>part(new THREE.BoxGeometry(w,h,d),...rest);
const drum=(r,R,h,n,...rest)=>part(new THREE.CylinderGeometry(r,R,h,n),...rest);

export const shapes={
  tree:()=>mergeGeometries([drum(.22,.36,3,7,0x76553a,0,1.5,0),
    part(new THREE.IcosahedronGeometry(2.1,1),0x4d8f3c,0,4.4,0),part(new THREE.IcosahedronGeometry(1.5,1),0x65a848,1.1,5.4,.5),
    part(new THREE.IcosahedronGeometry(1.4,1),0x3f7d38,-1.1,5.1,-.6)]),
  cart:()=>mergeGeometries([box(2.1,.9,1,0x2f7fc2,0,1.05,0),box(2.2,.1,1.1,0xf4f1e4,0,1.55,0),box(.9,.75,.9,0xdfeaf0,-.5,1.97,0),
    ...[[-.95,-.45],[.95,-.45],[-.95,.45],[.95,.45]].map(([x,z])=>box(.07,1.3,.07,0xe8e4d8,x,2.2,z)),
    box(2.5,.12,1.45,0xd8412f,0,2.9,0),box(2.5,.28,.05,0xf6d34a,0,2.72,.72),drum(.3,.27,.5,12,0xb9c2c6,.55,1.85,0),
    ...[-.7,.7].map(x=>part(new THREE.CylinderGeometry(.42,.42,.12,14).rotateX(Math.PI/2),0x22292b,x,.42,.55)),
    ...[-.7,.7].map(x=>part(new THREE.CylinderGeometry(.42,.42,.12,14).rotateX(Math.PI/2),0x22292b,x,.42,-.55)),
    box(.8,.08,.08,0x8a5c38,1.4,1.4,.4),box(.8,.08,.08,0x8a5c38,1.4,1.4,-.4)]),
  balloon(){
    // Coloured gores follow the longitude of each triangle.
    const skin=new THREE.SphereGeometry(4,20,14).toNonIndexed();
    const p=skin.attributes.position,tints=[0xe9483a,0xfbd34d,0x2f8fc9,0xfaf6ea].map(c=>new THREE.Color(c)),colors=[];
    for(let i=0;i<p.count;i+=3){
      const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2)),z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2));
      const c=tints[Math.floor((Math.atan2(z,x)/6.2832+.5)*20)%4];
      for(let k=0;k<3;k++)colors.push(c.r,c.g,c.b);
    }
    for(let i=0;i<p.count;i++)if(p.getY(i)<0){
      const t=1+p.getY(i)/4*.55;
      p.setXYZ(i,p.getX(i)*t,p.getY(i)*1.3,p.getZ(i)*t);
    }
    skin.deleteAttribute('uv');
    skin.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    skin.translate(0,24,0);
    skin.computeVertexNormals();
    return mergeGeometries([skin,box(1.5,1.1,1.5,0x9a6a3c,0,16.2,0),
      ...[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].map(([x,z])=>box(.06,2.4,.06,0x4b3a29,x,17.9,z)),box(.07,15.7,.07,0x57483a,0,7.8,0)]);
  },
  sign:()=>mergeGeometries([box(.2,1.9,.2,0x6d4a2f,-1.9,.95,0),box(.2,1.9,.2,0x6d4a2f,1.9,.95,0),box(5,1.7,.16,0x6d4a2f,0,2.7,0)])
};

function signFace(text){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=160;
  const c=canvas.getContext('2d');
  c.fillStyle='#f8f1da';c.fillRect(0,0,512,160);
  c.fillStyle='#17382f';c.textAlign='center';c.textBaseline='middle';
  let size=92;
  do c.font='800 '+size+'px system-ui, sans-serif';while(c.measureText(text).width>470&&(size-=4)>20);
  c.fillText(text,256,84);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}

export function createProps(world,tall,changed){
  const group=new THREE.Group();
  group.name='Benda pengguna';
  world.add(group);
  const saved=store('jabodetabek.props.v1',[]);
  let rows=validProps(saved.value),editing=false,selected=null,time=0;
  const geometry={},material=new THREE.MeshLambertMaterial({vertexColors:true});
  const plate=new THREE.PlaneGeometry(4.7,1.45);
  const halo=new THREE.Mesh(new THREE.RingGeometry(.86,1,40).rotateX(-Math.PI/2),
    new THREE.MeshBasicMaterial({color:0xd6ef57,transparent:true,depthTest:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));
  halo.visible=false;halo.renderOrder=6;
  world.add(halo);
  const meshes=new Map();
  function pose(p){
    const m=meshes.get(p);
    // Roofs move with the building height setting. The ground does not.
    m.position.set(p.x,p.y>1.6?p.y*tall.scale.y:p.y,p.z);
    m.rotation.y=p.turn;
    m.scale.setScalar(p.scale);
  }
  function show(p){
    const m=new THREE.Mesh(geometry[p.type]??=shapes[p.type](),material);
    m.castShadow=m.receiveShadow=true;
    m.userData.prop=p;
    if(p.type==='sign')for(const side of [1,-1]){
      const face=new THREE.Mesh(plate,new THREE.MeshLambertMaterial({map:signFace(p.text)}));
      face.position.set(0,2.7,.09*side);
      if(side<0)face.rotation.y=Math.PI;
      m.add(face);
    }
    meshes.set(p,m);
    group.add(m);
    pose(p);
  }
  function hide(p){
    const m=meshes.get(p);
    for(const face of m.children){face.material.map.dispose();face.material.dispose();}
    m.removeFromParent();
    meshes.delete(p);
  }
  function commit(){
    saved.set(rows);
    changed();
    api.onChange?.();
  }
  const api={
    types,limit,type:'tree',text:'',onChange:null,group,
    get count(){return rows.length;},
    get selected(){return selected;},
    get editing(){return editing;},
    edit(on){editing=on;if(!on)api.select(null);},
    pick(type){api.type=type;},
    select(p){
      selected=p;
      halo.visible=!!p;
      api.onChange?.();
    },
    hit(ray){
      inSceneMetres();
      const h=ray.intersectObject(group,true)[0];
      if(!h)return null;
      let o=h.object;
      while(!o.userData.prop)o=o.parent;
      return {prop:o.userData.prop,distance:h.distance};
    },
    // Larger views get larger toys so that they stay visible.
    place(point,height,turn){
      if(rows.length>=limit){toast('Sudah penuh. Hapus benda lain dulu.');return;}
      const text=api.text.trim();
      if(api.type==='sign'&&!text){toast('Isi tulisan papannya dulu.');return;}
      const y=point.y/tall.scale.y;
      const p={type:api.type,x:point.x,y:y>1.6?y:.4,z:point.z,turn,scale:THREE.MathUtils.clamp(height/(api.type==='sign'?55:110),1,8),...(api.type==='sign'?{text}:{})};
      rows.push(p);
      show(p);
      commit();
      return p;
    },
    change({turn=0,scale=1}){
      selected.turn+=turn;
      selected.scale=THREE.MathUtils.clamp(selected.scale*scale,.4,12);
      pose(selected);
      commit();
    },
    remove(){
      const p=selected;
      hide(p);
      rows=rows.filter(r=>r!==p);
      api.select(null);
      commit();
    },
    clear(){
      for(const p of rows)hide(p);
      rows=[];
      api.select(null);
      commit();
    },
    update(dt){
      time+=dt;
      for(const p of rows){
        if(p.y>1.6||p.type==='balloon')pose(p);
        if(p.type==='balloon')meshes.get(p).rotation.set(Math.sin(time*.8+p.x)*.035,p.turn,Math.cos(time*.65+p.z)*.035);
      }
      if(selected){
        halo.position.copy(meshes.get(selected).position);
        halo.position.y+=.3;
        halo.scale.setScalar(selected.scale*(3.2+.25*Math.sin(time*4)));
      }
    }
  };
  for(const p of rows)show(p);
  return api;
}
