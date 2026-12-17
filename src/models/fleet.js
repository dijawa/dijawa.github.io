import * as THREE from 'three';
import { buildVehicleGeometries } from './traffic-models.js';
import { buildTrains } from './trains.js';
import * as paint from './paint.js';

const types = {
  car: ['car','hatch','suv','sedan','taxi','evMicro','mpvLux','pickup','vanCommuter','truck','boxvan','truckBak','ambulance','patwal','truckMixer','truckTank','truckFire','truckSampah','truckDump'],
  moto: ['moto','motoOjol','motoPillion','motoMaxi','motoSport','motoCargo'],
  bajaj: ['bajaj','bajajOrg'],
  angkot: ['angkot','mikro'],
  bus: ['bus','busCoach','busSingle','busDouble']
};

// Satu buffer per tipe. Hanya kendaraan di dekat kamera yang memakai bodi rinci.
export function createFleet(parent) {
  const models = buildVehicleGeometries(paint);
  const material = new THREE.MeshLambertMaterial({vertexColors:true});
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float aPaint;\n'+shader.vertexShader.replace(
      '#include <color_vertex>', 'vColor.rgb = color * mix(vec3(1.),instanceColor,aPaint);');
  };
  const meshes = new Map();
  const color = new THREE.Color();
  const hide = new THREE.Matrix4().makeScale(0,0,0);
  return {
    reset() { for(const m of meshes.values()) m.count=0; },
    draw(v,matrix) {
      const options = types[v.type];
      const id = v.type==='car' && v.i%8 ? options[v.i%7] : options[v.i%options.length];
      let mesh = meshes.get(id);
      if(!mesh){
        mesh = new THREE.InstancedMesh(models[id],material,128);
        mesh.count=0;
        mesh.frustumCulled=false;
        mesh.castShadow=true;
        parent.add(mesh);
        meshes.set(id,mesh);
      }
      if(mesh.count>=mesh.instanceMatrix.count)return false;
      v.im.getColorAt(v.i,color);
      mesh.setColorAt(mesh.count,color);
      mesh.setMatrixAt(mesh.count++,matrix);
      v.im.setMatrixAt(v.i,hide);
      return true;
    },
    commit() {
      for(const mesh of meshes.values()) {
        mesh.visible=mesh.count>0;
        if(mesh.visible)mesh.instanceColor.needsUpdate=mesh.instanceMatrix.needsUpdate=true;
      }
    }
  };
}

export function createRailFleet(parent) {
  const {G}=buildTrains();
  const material = new THREE.MeshLambertMaterial({vertexColors:true});
  const sets = [
    ['head','mid','midP','tail'],
    ['tmHead','tmMid','tmMidP','tmTail'],
    ['cliHead','cliMid','cliMidP','cliTail'],
    ['kaiLoco','kaiMid','kaiPanoramic','kaiTail'],
    ['kaiLoco203','kaiSsngMid','kaiPembangkit','kaiSsngTail'],
    ['arsHead','arsMid','arsMidP','arsTail']
  ];
  const cache = new Map();
  return (train,car,count) => {
    const series=sets[train%sets.length];
    const name=series[car===0 ? 0 : car===count-1 ? 3 : car===2 ? 2 : 1];
    if(!cache.has(name)){
      const mesh = new THREE.InstancedMesh(G[name],material,count*2);
      mesh.count=0;
      mesh.frustumCulled=false;
      mesh.castShadow=true;
      parent.add(mesh);
      cache.set(name,mesh);
    }
    const mesh=cache.get(name);
    return {mesh,index:mesh.count++};
  };
}
