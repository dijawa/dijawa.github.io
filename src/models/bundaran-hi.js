import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LAT0, LON0, KX, KY } from '../jakpus.js';
import { basinMaterial, petalMaterial, sprayMaterial } from '../shaders.js';

// The pool of Bundaran HI after a photo: a ring of cream stone with arches of
// brown lines, a grooved step around it, dark water with two rings of small
// jets, and one bowl of thin arcs around the monument. The column and the
// statue still come from the map tile, everything flat there makes way.
const LON=106.82752125-492.038/110672.31794,LAT=-6.1836195-1256.34/110574;
export const middle={x:(LON-LON0)*KX,z:(LAT0-LAT)*KY};
// Metres from the middle.
export const POOL=37,STEP=45.4,EDGE=50.6;
const WATER=1.5,STONE=1.88;
const bronze=[111,83,55],column=[209,202,185],granite=[134,117,99];

const same=(c,k,[r,g,b])=>c[k]===r&&c[k+1]===g&&c[k+2]===b;
// Takes the old floor, water and nozzles out of a tile and darkens the column.
export function clearBasin(geometry,center,scale) {
  if(Math.abs(middle.x-center.x)>450||Math.abs(middle.z-center.z)>450||!geometry.attributes.color)return;
  const pos=geometry.attributes.position.array,color=geometry.attributes.color.array,index=geometry.index.array;
  const far=k=>Math.hypot(center.x+pos[k*3]*scale.x-middle.x,center.z+pos[k*3+2]*scale.z-middle.z);
  const keep=new index.constructor(index.length);
  let n=0;
  for(let i=0;i<index.length;i+=3){
    const a=index[i];
    const flat=[0,1,2].every(t=>pos[index[i+t]*3+1]*scale.y<2.35&&far(index[i+t])<EDGE+1);
    if(flat&&!same(color,a*3,bronze)&&!same(color,a*3,column))continue;
    keep[n++]=a;keep[n++]=index[i+1];keep[n++]=index[i+2];
  }
  if(n<index.length)geometry.setIndex(new THREE.BufferAttribute(keep.slice(0,n),1));
  for(let k=0;k<pos.length/3;k++)
    if(pos[k*3+1]*scale.y>2.6&&same(color,k*3,column)&&far(k)<4.3)color.set(granite,k*3);
}

const lathe=(profile,segments)=>new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),segments);
// Path of one arc of water, from its nozzle to where it falls.
export function bowl(steps=20) {
  const curve=new THREE.CatmullRomCurve3([[8.9,WATER],[9.9,4.9],[12.2,7.3],[14.9,7.9],[17.4,6.6],[19.3,4.1],[20.5,WATER]]
    .map(([r,y])=>new THREE.Vector3(r,y,0)));
  return curve.getPoints(steps).map(({x,y})=>[x,y]);
}

export function roundabout() {
  const group=new THREE.Group(),matrix=new THREE.Matrix4();
  group.name='bundaran HI';
  group.position.set(middle.x,0,middle.z);
  const add=(geometry,material,order=0)=>{
    const mesh=new THREE.Mesh(geometry,material);
    mesh.receiveShadow=!order;mesh.renderOrder=order;
    group.add(mesh);
    return mesh;
  };
  // Outside first: wall, two low steps, the arches, and the rim of the pool.
  add(lathe([[EDGE,.9],[EDGE,1.7],[47.9,1.7],[47.9,1.8],[STEP,1.8],[STEP,STONE],[POOL+.7,STONE],[POOL+.7,2.05],[POOL,2.05],[POOL,1]],160).toNonIndexed(),petalMaterial(POOL,STEP,EDGE)).geometry.computeVertexNormals();
  add(new THREE.CircleGeometry(POOL+.1,96).rotateX(-Math.PI/2).translate(0,WATER,0),basinMaterial());
  add(lathe(bowl(),144),sprayMaterial(120,'arc'),3);
  add(mergeGeometries([[7.4,7.9,3.1],[8.5,9.1,2.4]].map(([a,b,h])=>lathe([[a,WATER],[(a+b)/2,WATER+h*.5],[b,WATER+h]],96))),sprayMaterial(56,'foam'),4);
  const many=(geometry,material,rings,y)=>{
    const mesh=new THREE.InstancedMesh(geometry,material,rings.reduce((n,[,count])=>n+count,0));
    let i=0;
    for(const [r,count,turn=0] of rings)for(let k=0;k<count;k++){
      const a=(k+turn)/count*2*Math.PI;
      mesh.setMatrixAt(i++,matrix.makeRotationY(-a).setPosition(r*Math.cos(a),y,r*Math.sin(a)));
    }
    mesh.receiveShadow=true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    return mesh;
  };
  const jets=many(new THREE.ConeGeometry(.22,1.2,6,1,true).translate(0,.62,0),
    new THREE.MeshLambertMaterial({color:0xf4fbfd,emissive:0x5b6a70}),[[24.6,34],[30.8,38,.5]],WATER);
  jets.receiveShadow=false;
  // Low dark posts along the inner step.
  many(new THREE.BoxGeometry(.42,.5,.62).translate(0,.25,0),new THREE.MeshLambertMaterial({color:0x1d1c1b}),[[STEP+.4,148]],1.8);
  return group;
}
