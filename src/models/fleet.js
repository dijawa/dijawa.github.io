import { roaming } from '../origin.js';
import { commitInstances } from '../viewport.js';
import * as THREE from 'three';
import { buildVehicleGeometries } from './traffic-models.js';
import { carriageMotion, carriages } from './carriages.js';
import { buildTrains } from './trains.js';
import * as paint from './paint.js';

const service=['pikap','vanCommuter','truck','boxvan','truckBak','ambulance','patwal','truckMixer','truckTank','truckFire','truckSampah','truckDump'];
const buses=['bus','busCoach','busSingle','busDouble'];

// Freight on toll roads and arterials, where trucks are common.
const freight=['truckBak','semi','truck','pikap','semi','truckTank','truckBak','semi','truckDump','boxvan','semi','truckBak'];
export const marked=(color,pick)=>{color.b=(Math.floor(color.b*255)+(pick%8+.5)/8)/255;return color;};

// Percentage of each model: Avanza, Veloz, Xpander, Innova, Brio, Calya, BR-V, HR-V, CR-V, Ertiga, Stargazer, Rush, Raize, Fortuner and Pajero.
const cars=[['mpv',11],['veloz',6],['car',8],['innova',8],['hatch',9],['calya',5],['brv',4],['hrv',4],['crv',4],['ertiga',4],['stargazer',3],['rush',5],['raize',3],['suv',5],['pajero',4]];
const common=[...cars,['sedan',2],['taxi',4],['pikap',4],['pickup',1],['mpvLux',2],['evMicro',2]];
export const familyCars=new Set(cars.map(([type])=>type));

// Artistic mix for the diorama. Keep each choice stable across frames and zooms.
export function roadModel(id,cls,moto,slow) {
  const n=id%100;
  if(slow)return n<28?'andong':'becak';
  if(moto)return n<44?'moto':n<61?'motoOjol':n<75?'motoMaxi':n<86?'motoPillion':
    n<95?'bebek':n<98?'motoCargo':'motoSport';
  if(cls>=3 && id%17===1)return id%10?'bajaj':'bajajOrg';
  if(cls>=2 && id%29===3)return id%2?'angkot':'mikro';
  if(cls>=2 && n>=83 && id%11===0)return ['boxvan','ambulance','patwal','truckFire','truckSampah'][Math.floor(id/11)%5];
  if(cls<=1 && id%9===4)return freight[Math.floor(id/9)%freight.length];
  let rest=n;
  for(const [type,share] of common)if((rest-=share)<0)return type;
  return service[Math.floor(id/100)%service.length];
}

// Satu buffer per tipe. Hanya kendaraan di dekat kamera yang memakai bodi rinci.
export function createFleet(parent) {
  const models = buildVehicleGeometries(paint);
  const material = new THREE.MeshLambertMaterial({vertexColors:true});
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float aPaint;\n'+shader.vertexShader.replace(
      '#include <color_vertex>', `
      vec3 tint = vec3(1.);
      if (aPaint == 1.) tint = instanceColor;
      // The remainder of the blue channel picks the colour of a bike, helmet or tarpaulin.
      int pick = int(fract(instanceColor.b * 255.) * 8.);
      if (aPaint == 2.) tint = pick == 0 ? vec3(.018,.02,.024) : pick == 1 ? vec3(.8) : pick == 2 ? vec3(.5,.014,.016)
        : pick == 3 ? vec3(.014,.05,.26) : pick == 4 ? vec3(.12,.125,.13) : pick == 5 ? vec3(.022) : pick == 6 ? vec3(.5,.52,.54) : vec3(.42,.3,.17);
      if (aPaint == 3.) tint = pick % 4 == 0 ? vec3(.88) : pick % 4 == 1 ? vec3(.02) : pick % 4 == 2 ? vec3(.022,.024,.03) : vec3(.4,.02,.02);
      if (aPaint == 4.) tint = pick % 4 == 0 ? vec3(.02,.12,.42) : pick % 4 == 1 ? vec3(.62,.16,.02) : pick % 4 == 2 ? vec3(.05,.17,.08) : vec3(.3,.27,.21);
      vColor = vec4(color * tint,1.);`);
  };
  const meshes = new Map();
  const limit=128;
  let motion;
  return {
    names:Object.keys(models),
    reset() { for(const m of meshes.values()) m.count=0; motion?.reset(); },
    draw(v,matrix) {
      const id = v.type==='bus' ? buses[v.i%buses.length] : v.type;
      let mesh = meshes.get(id);
      if(!mesh){
        mesh = roaming(new THREE.InstancedMesh(models[id],material,limit));
        mesh.name=id;
        mesh.count=0;
        mesh.frustumCulled=false;
        mesh.castShadow=true;
        parent.add(mesh);
        meshes.set(id,mesh);
      }
      if(mesh.count>=mesh.instanceMatrix.count)return false;
      if(carriages.has(id)) {
        motion??=carriageMotion(parent,limit);
        motion.draw(id,matrix,v.travel);
      }
      mesh.setColorAt(mesh.count,v.color);
      mesh.setMatrixAt(mesh.count++,matrix);
      return true;
    },
    commit() {
      for(const mesh of meshes.values())commitInstances(mesh);
      motion?.commit();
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
    ['arsHead','arsMid','arsMidP','arsTail'],
    ['mrtHead','mrtMid','mrtMidP','mrtTail'],
    ['lrtHead','lrtMid','lrtMid','lrtTail'],
    ['hsrHead','hsrMid','hsrMidP','hsrTail'],
    ['kaiLoco','cargoBlue','cargoRed','cargoRed']
  ];
  const cache = new Map();
  return (train,car,count) => {
    const series=sets[train%sets.length];
    const name=series[car===0 ? 0 : car===count-1 ? 3 : car===2 ? 2 : 1];
    if(!cache.has(name)){
      const mesh = new THREE.InstancedMesh(G[name],material,256);
      mesh.name='kereta';
      mesh.count=0;
      mesh.frustumCulled=false;
      mesh.castShadow=true;
      parent.add(mesh);
      cache.set(name,mesh);
    }
    return cache.get(name);
  };
}
