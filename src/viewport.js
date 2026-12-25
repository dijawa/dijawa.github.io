import * as THREE from 'three';
import { liftAt, relief, spanOf } from './relief.js';

// Sumbu peta adalah timur dan utara. Pada scene, utara mengarah ke -Z.
export function mapBounds(points, height, margin = 0) {
  const box = new THREE.Box3();
  for (let i=0; i<points.length; i+=2) {
    const x=points[i], z=-points[i+1];
    box.min.x=Math.min(box.min.x,x);
    box.max.x=Math.max(box.max.x,x);
    box.min.z=Math.min(box.min.z,z);
    box.max.z=Math.max(box.max.z,z);
  }
  box.min.y=0;
  box.max.y=height;
  return box.expandByScalar(margin);
}

export function release(object) {
  object.removeFromParent();
  object.traverse(o => {
    // Geometri instans dan material dipakai bersama antarpetak.
    if (o.isInstancedMesh) o.dispose();
    else o.geometry?.dispose();
  });
}

// The same test as in Three.js without its function call per plane. Thousands
// of boxes are checked every time the camera moves.
export class QuickFrustum extends THREE.Frustum {
  // How much taller than in metres things are in this frustum.
  stretch=1;
  intersectsBox(box) {
    const {min,max}=box;
    // Boxes count from level ground. Raise them as the shaders raise what is in them.
    let low=min.y,high=max.y;
    if(relief.ready){const s=spanOf(box);low+=(s.low-relief.base)/this.stretch;high+=(s.high-relief.base)/this.stretch;}
    for(let i=0;i<6;i++){
      const {normal:n,constant}=this.planes[i];
      if(n.x*(n.x>0?max.x:min.x)+n.y*(n.y>0?high:low)+n.z*(n.z>0?max.z:min.z)+constant<0)return false;
    }
    return true;
  }
}

export class Viewport {
  world = new QuickFrustum();
  tall = new QuickFrustum();
  matrix = new THREE.Matrix4();
  previous = new THREE.Matrix4();
  wide = new THREE.Matrix4();
  stretch = new THREE.Vector3();
  sphere = new THREE.Sphere();
  layers = [];
  // Where the camera of a game or a ride stands, or null above the map.
  eye = null;
  anchor = {position:new THREE.Vector3(), turn:new THREE.Quaternion(), fov:0, aspect:0, far:0, height:1};
  waiting = false;
  // How far a point is along the line of sight, and how much of it one unit shows.
  depth = {x:0,y:0,z:0,w:1,scale:0};

  // Metres from the bottom to the top of the screen at the depth of this place.
  span(x,y,z) {
    const d=this.depth;
    return Math.max(0,x*d.x+y*d.y+z*d.z+d.w)*d.scale;
  }

  // Perbarui sebelum simulasi dan render, juga saat beralih kamera ortografis.
  // Kamera yang ikut bergerak di jalan memakai bidang pandang yang sedikit lebih
  // lebar, sehingga seluruh kota tidak perlu diperiksa ulang di setiap frame.
  sync(camera, scale, height, eco, lights, riding=false) {
    camera.updateMatrixWorld();
    this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if (this.previous.equals(this.matrix) && this.base===relief.base && this.scale===scale && this.height===height &&
        this.eco===eco && this.lights===lights && !!this.eye===riding) return false;
    this.previous.copy(this.matrix);
    const m=this.matrix.elements;
    Object.assign(this.depth,{x:m[3],y:m[7],z:m[11],w:m[15],scale:2/Math.abs(camera.projectionMatrix.elements[5])});
    this.base=relief.base;
    if (riding) {
      const a=this.anchor,{position,quaternion,fov,aspect,far}=camera;
      const kept=this.eye && this.version===relief.version && this.scale===scale && this.eco===eco && this.lights===lights &&
        a.far===far && a.aspect===aspect && Math.abs(a.fov-fov)<1 && Math.abs(height-a.height)<a.height*.06 &&
        a.position.distanceToSquared(position)<64 && a.turn.angleTo(quaternion)<.03;
      this.eye=(this.eye??new THREE.Vector3()).copy(position);
      this.height=height;
      if(kept)return false;
      a.position.copy(position);a.turn.copy(quaternion);
      Object.assign(a,{fov,aspect,far,height});
      this.version=relief.version;
      this.wide.copy(camera.projectionMatrix);
      this.wide.elements[0]*=.91;this.wide.elements[5]*=.91;
      this.matrix.multiplyMatrices(this.wide,camera.matrixWorldInverse);
    } else this.eye=null;
    this.world.setFromProjectionMatrix(this.matrix);
    this.matrix.scale(this.stretch.set(1,scale,1));
    this.tall.setFromProjectionMatrix(this.matrix);
    this.tall.stretch=scale;
    if(riding)for(const f of [this.world,this.tall])for(const plane of f.planes)plane.constant+=9;
    Object.assign(this,{scale,height,eco,lights});
    return true;
  }

  contains(box) {
    let low=box.min.y,high=box.max.y;
    if(relief.ready){const s=spanOf(box);low+=(s.low-relief.base)/this.scale;high+=(s.high-relief.base)/this.scale;}
    for(const p of this.tall.planes){
      const n=p.normal;
      if(n.x*(n.x>0?box.min.x:box.max.x)+n.y*(n.y>0?low:high)+
         n.z*(n.z>0?box.min.z:box.max.z)+p.constant<0)return false;
    }
    return true;
  }

  // From the street or a helicopter, a car or a person this far away covers
  // hardly a pixel. Seen from above the map, nothing is too far.
  beyond(x,z,reach) {
    const e=this.eye;
    return e!==null && (x-e.x)**2+(z-e.z)**2>reach*reach;
  }

  visible(x,y,z,radius,scaled=true) {
    this.sphere.center.set(x,y+liftAt(x,z)/(scaled?this.scale:1),z);
    this.sphere.radius=radius;
    return (scaled ? this.tall : this.world).intersectsSphere(this.sphere);
  }

  add(parent, bounds, create, {scaled=false, level=()=>1, update, pick}={}) {
    const layer={parent,bounds,create,scaled,level,update,pick,object:null,mode:0};
    this.layers.push(layer);
    return layer;
  }

  // Kelompokkan berdasarkan pusat, tetapi uji seluruh tapak, termasuk objek lintas batas.
  batch(parent, rows, boundsOf, create, options, size=600) {
    const cells=new Map();
    for(const row of rows) {
      const box=boundsOf(row);
      if(box.isEmpty())continue;
      const key=Math.floor((box.min.x+box.max.x)/(2*size))+','+Math.floor((box.min.z+box.max.z)/(2*size));
      if(!cells.has(key))cells.set(key,{bounds:new THREE.Box3(),items:[]});
      const cell=cells.get(key);
      cell.bounds.union(box);
      cell.items.push(row);
    }
    for(const {bounds,items} of cells.values()) {
      this.add(parent,bounds,mode=>create(items,mode),options);
    }
  }

  clear() {
    for(const layer of this.layers)if(layer.object)release(layer.object);
    this.layers.length=0;
    this.waiting=false;
  }

  // New objects past `due` wait for the next frame, at least one is always
  // made. An object that changes its detail stays until its successor exists.
  update(view=this,due=Infinity) {
    let changed=false,made=false;
    this.waiting=false;
    for(const layer of this.layers) {
      const frustum=layer.scaled ? view.tall : view.world;
      const mode=frustum.intersectsBox(layer.bounds) ? layer.level(view) : 0;
      if(layer.mode!==mode && mode && made && performance.now()>=due)this.waiting=true;
      else if(layer.mode!==mode) {
        if(mode)made=true;
        if(layer.object)release(layer.object);
        layer.object=mode ? layer.create(mode) : null;
        if(layer.object){
          if(layer.pick)layer.object.userData.pick=layer.pick;
          layer.parent.add(layer.object);
        }
        layer.mode=mode;
        changed=true;
      }
      if(layer.object)layer.update?.(layer.object,view);
    }
    return changed;
  }
}

// Matriks diisi berurutan untuk instans yang lolos uji kamera saja.
export function commitInstances(mesh) {
  mesh.visible=mesh.count>0;
  if(!mesh.visible)return;
  mesh.frustumCulled=false;
  for(const attribute of [mesh.instanceMatrix,mesh.instanceColor]){
    if(!attribute)continue;
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0,mesh.count*attribute.itemSize);
    attribute.needsUpdate=true;
  }
}
