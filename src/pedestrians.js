import * as THREE from 'three';
import { gbkLanes } from './gbk.js';
import { spatialIndex } from './places.js';
import { roaming } from './origin.js';
import { commitInstances } from './viewport.js';
import { umbrellas } from './street-props.js';
import { G } from './shaders.js';
import { marketDay } from './desa.js';
import {
  createHumanGeometry, createMesoHumanGeometry, createHumanMaterials, createPedContactShadowResources, deterministicSeedHash,
  generateContinuousHumanTraits, packAgeBuildRain, CLIP_IDLE, CLIP_WALK, CLIP_JOG,
  CLIP_STRIDE_CYCLE_M, UPPER_CHAT, UPPER_PHONE, UPPER_UMBRELLA, UPPER_HAIL_WAVE, PROFILE_OFFICE, PROFILE_RESIDENT,
  PROFILE_TOURIST, PROFILE_STUDENT, PROFILE_JOGGER
} from './models/human-rig-bat.js';

const capacity = 720;
// How far people show from the street or from a helicopter, in metres.
export const sight = 380;

export function activity(kind, hour, day) {
  const peak = (at, span) => Math.max(0, 1 - Math.abs(hour-at)/span);
  const open = hour >= 5 && hour < 22;
  const off = day==='cfd' || day==='weekend';
  // Full on its own day of the old week, quiet on the others.
  if (kind.startsWith('pasardesa:')) return marketDay(kind.slice(10)) ? .06 + .94*peak(7.3,3.4) : .1*peak(7.3,2.4);
  switch (kind) {
    case 'gbk': return open ? .2+.8*Math.max(peak(7,3.5),peak(17.5,3.2),day==='cfd' ? peak(8,4) : 0) : .015;
    case 'office': return off ? .09 : .04 + .96*Math.max(peak(8,3),peak(12.5,2)*.82,peak(17,3));
    case 'station': return (open ? .38 : .09) + .62*Math.max(peak(7.5,3),peak(17.5,3));
    case 'market': return .08 + .92*Math.max(peak(7,5),peak(13,6)*.6);
    case 'mall': return .20 + .80*Math.max(peak(13,5)*.82,peak(19,4));
    case 'hotel': return .34 + .6*Math.max(peak(9,5),peak(15,4),peak(19,4)*.7);
    case 'campus': return off ? .08 : .04 + .83*peak(12,7);
    // Villages, from src/desa.js: to school and home, and to the paddies early.
    case 'sekolah': return off ? 0 : Math.max(peak(6.7,.75),peak(12.2,.9)*.85);
    case 'sawah': return Math.max(peak(7.5,2.8),peak(15.8,1.6)*.6);
    default: return open ? .4 + .6*Math.max(peak(7,4),peak(16,4),day==='cfd' ? peak(9,6) : 0) : .06;
  }
}

// Model Monas dan PGN punya pelataran bertingkat di atas permukaan peta.
export function courtyards() {
  const routes = [
    // Teras Plaza Indonesia, pintu pasar Gondangdia dan akses Hotel Borobudur.
    ['mall',-1455,1447,-1433,1447,1.42],
    ['mall',-1395,1458,-1379,1450,1.44],
    ['mall',-1379,1450,-1368,1426,1.44],
    ['market',-338,568,-294,568,.06],
    ['market',-338,573,-292,573,.06],
    ['market',-295,577,-291,595,.06],
    ['market',-293,552,-290,569,.06],
    ['hotel',30,-1044,81,-1069,.06],
    ['hotel',30,-1040,57,-1052,.06],
    ['hotel',34,-1020,55,-1032,.06]
  ];
  for (const side of [-1,1]) {
    for (const band of [51,57,65]) {
      const d = band*side;
      routes.push(['monas',-884-63,-640+d,-884+63,-640+d,1.46],
                  ['monas',-884+d,-640-47,-884+d,-640+47,1.46]);
    }
  }
  const c = Math.cos(.091), s = Math.sin(.091);
  const pgn = (x,z) => [-2222.5+c*x+s*z, -2372+c*z-s*x];
  for (const [x,z,u,v] of [[-63,27,20,27],[-54,39,43,39],[20,-15,20,37],[24,-12,24,31],[26,-12,54,-12]]) {
    routes.push(['office', ...pgn(x,z), ...pgn(u,v), 1.26]);
  }
  return routes;
}

function humanMaterial() {
  const {pedMat} = createHumanMaterials((mat,key,compile)=>{
    mat.onBeforeCompile = shader => {
      compile(shader);
      Object.assign(shader.uniforms, {uTime:G.uTime, uZoom:{value:1.5}, uNight:G.uNight, uSunCol:G.uSunCol});
      shader.fragmentShader = 'uniform vec3 uSunCol; uniform float uNight; const float uCel=0.;\n' + shader.fragmentShader;
    };
    mat.customProgramCacheKey = () => key;
    return mat;
  });
  return pedMat;
}

let sharedMaterial;
export function makePeople(world,limit=capacity,geo=createMesoHumanGeometry()) {
  sharedMaterial ??= humanMaterial();
  const attrs = ['aAnim0','aAnim1','aMeta'].map(name=>{
    const attr = new THREE.InstancedBufferAttribute(new Float32Array(limit*4),4);
    geo.setAttribute(name,attr.setUsage(THREE.DynamicDrawUsage));
    return attr;
  });
  const people = roaming(new THREE.InstancedMesh(geo,sharedMaterial,limit));
  people.name = 'Pejalan kaki';
  people.receiveShadow = true;
  people.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const {mesh:shadows} = createPedContactShadowResources(limit);
  roaming(shadows).layers.set(0);
  world.add(people,shadows);
  return {people,shadows,attrs};
}

// Variasi tetap per rute agar gerakan berlanjut saat kamera kembali.
function population(r, friday) {
  if (r.kind==='gbk') {
    const start = deterministicSeedHash(r.id,99);
    return Array.from({length:r.count},(_,i)=>{
      const seed = r.id*3571+i;
      const t = generateContinuousHumanTraits(seed,0,PROFILE_JOGGER,.5,friday);
      // Kecepatan per lajur menjaga jarak antarpelari saat menyalip.
      return {...t,clip:CLIP_JOG,scale:t.scaleY,speed:r.speed,upper:0,
        offset:(start+(i+deterministicSeedHash(seed,12)*.72)/r.count)%1,
        phase:deterministicSeedHash(seed,21),threshold:deterministicSeedHash(seed,7)};
    });
  }
  const plaza = r.kind==='monas';
  const count = Math.ceil(r.length / (plaza ? 2.7 : r.base ? 2.1 : 4));
  let seed = r.id * 3571 + 1;
  const random = () => deterministicSeedHash(seed++);
  const start = random();
  return Array.from({length:count},(_,i)=>{
    const idle = i%7<2 && (i-i%7)+1<count && count>=5;
    const jog = !idle && (plaza || r.kind==='park') && random()<.24;
    const profile = jog ? PROFILE_JOGGER : r.kind==='office' ? PROFILE_OFFICE :
      r.kind==='campus'||r.kind==='sekolah' ? PROFILE_STUDENT : plaza ? PROFILE_TOURIST : PROFILE_RESIDENT;
    const t = generateContinuousHumanTraits(seed++,0,profile,.5,friday);
    const clip = idle ? CLIP_IDLE : jog ? CLIP_JOG : CLIP_WALK;
    const scale = t.scaleY;
    const speed = (jog ? 2.65 : 1.04 + random()*.53) * t.speedMul;
    const offset = idle ? (Math.floor(i/7)*7+2.5)/count : random();
    return { ...t, clip, scale, speed, idle, offset:Math.min(.96,offset),
      pair:i%7===0 ? -1 : 1, lane:(plaza ? .65 : .29)+random()*(plaza ? 1.32 : .25),
      phase:random(), upper:idle ? UPPER_CHAT : random()<.11 ? UPPER_PHONE : 0,
      threshold:((idle ? i-i%7 : i)+start)/count };
  });
}

export function createPedestrians(world, routes) {
  const cells=new Set();
  function addWalks(items) {
    const extra=spatialIndex(items.map(([kind,x,z,bx,bz,base=0],id)=>{
      const length = Math.hypot(bx-x,bz-z);
      return {id,kind,x,z,y:base+1,base,length,dx:(bx-x)/length,dz:(bz-z)/length};
    }));
    for(const cell of extra) {
      cell.box.expandByScalar(132);
      cells.add(cell);
    }
    return ()=>{for(const cell of extra)cells.delete(cell);};
  }
  addWalks([...courtyards(),...routes]);
  const loops = gbkLanes(), pose = {};
  const matrix = new THREE.Matrix4(), scale = new THREE.Vector3(), color = new THREE.Color();
  const visible = new Set();
  const seen=[];
  let batch, nearGeometry, farGeometry, rainGear, time = 0, lastDay, wasActive = false;
  function update(view,changed,dt,hour,day,weather,density,events) {
    time += dt;
    seen.length=0;
    const active = density>0 && view.height < (view.eco ? 420*(view.range??1) : 1150);
    if (!active && !wasActive) return;
    if (changed || active!==wasActive || day!==lastDay) {
      for (const r of visible) r.visible=false;
      // Jalur stadion melampaui satu sel dan mengikuti model detail GBK.
      if (active && (!view.eco || view.phone) && view.visible(loops[0].x,3,loops[0].z,182,false)) {
        for (const r of loops) {
          if (!r.people || lastDay!==day) r.people=population(r,day==='friday');
          r.visible=true;
          visible.add(r);
        }
      }
      if (active) for (const cell of cells) {
        if (!view.world.intersectsBox(cell.box)) continue;
        if (view.eye && cell.box.distanceToPoint(view.eye)>sight+200) continue;
        for (const r of cell.items) {
          const half = r.length/2;
          if (!view.visible(r.x+r.dx*half,r.base*view.scale+1,r.z+r.dz*half,half+3,false)) continue;
          if (!r.people || lastDay!==day) r.people=population(r,day==='friday');
          r.visible=true;
          visible.add(r);
        }
      }
      for (const r of visible) if (!r.visible) {
        r.people=null;
        visible.delete(r);
      }
      lastDay=day;
      wasActive=active;
    }
    if (!batch && !visible.size) return;
    batch ??= makePeople(world);
    const wet=weather==='rain'||weather==='storm';
    if(wet)rainGear??=umbrellas(world,capacity);
    rainGear?.reset();
    const {people,shadows,attrs} = batch;
    const [anim,upper,meta] = attrs;
    // Reuse instance buffers so zooming does not reset identities or gait phases.
    farGeometry ??= people.geometry;
    const close = view.height < (view.eco ? 45 : 90);
    if (close && !nearGeometry) {
      nearGeometry = createHumanGeometry();
      for (const name of ['aAnim0','aAnim1','aMeta']) {
        nearGeometry.setAttribute(name,farGeometry.getAttribute(name));
      }
    }
    people.geometry = close ? nearGeometry : farGeometry;
    const factor = density*(weather==='storm' ? .16 : weather==='rain' ? .47 : 1)*(view.eco ? .5 : 1);
    let n = 0;
    outer: for (const r of visible) {
      const amount = activity(r.kind,hour,day)*factor;
      const y = r.base*view.scale + .035;
      for (const p of r.people) {
        if (n >= (view.eco ? 170 : capacity)) break outer;
        if (p.threshold>=amount) continue;
        // Someone who was tapped stops to wave, then walks on from there.
        const waving = p.wave>0;
        if (waving) { p.wave-=dt; p.held=(p.held??0)+dt; }
        const travel = (time-(p.held??0))*p.speed;
        if (r.sample) {
          r.sample(p.offset*r.length+travel,pose);
        } else {
          const cycle = (p.offset*2 + travel/r.length)%2;
          const dir = p.idle ? -p.pair : cycle<1 ? 1 : -1;
          const along = p.idle ? p.offset*r.length + p.pair*.59 : (1-Math.abs(1-cycle))*r.length;
          const across = p.idle ? (r.kind==='monas' ? 2.2 : .82) : dir*p.lane*Math.min(1,along,r.length-along);
          pose.x = r.x + along*r.dx - across*r.dz;
          pose.z = r.z + along*r.dz + across*r.dx;
          pose.dx = dir*r.dx;
          pose.dz = dir*r.dz;
        }
        const {x,z} = pose;
        if (view.eye && view.beyond(x,z,sight) || !view.visible(x,y+1,z,1.3,false)) continue;
        if (events?.occupied(x,z)) continue;
        const heading=Math.atan2(-pose.dz,pose.dx);
        const umbrella=wet&&p.clip!==CLIP_JOG&&p.seed24%4!==0;
        if(umbrella)rainGear.draw(x,y,z,heading,p.scale,p.seed24);
        p.x=x;p.z=z;
        seen.push(p);
        matrix.makeRotationY(heading);
        matrix.scale(scale.set(p.scaleX,p.scale,p.scaleZ)).setPosition(x,y,z);
        people.setMatrixAt(n,matrix);
        people.setColorAt(n,color.fromArray(p.rgb));
        const phase = p.phase+(p.idle ? time*.4 : travel/(CLIP_STRIDE_CYCLE_M[p.clip]*p.scale));
        anim.setXYZW(n,waving?CLIP_IDLE:p.clip,(waving?p.phase+time*.4:phase)%1,0,0);
        upper.setXYZW(n,waving?UPPER_HAIL_WAVE:umbrella?UPPER_UMBRELLA:p.upper,waving||umbrella?1:p.upper ? .85 : 0,0,0);
        meta.setXYZW(n,p.seed24,packAgeBuildRain(p.ageNorm,p.buildNorm,wet ? 1 : 0),p.traitWord,p.speed*.8);
        shadows.setMatrixAt(n,matrix.makeScale(1.6,1,1.05).setPosition(x,y+.015,z));
        n++;
      }
    }
    people.count=shadows.count=n;
    rainGear?.commit();
    commitInstances(people);
    commitInstances(shadows);
    for (const attr of attrs) if (n) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0,n*4);
      attr.needsUpdate=true;
    }
  }
  return Object.assign(update,{addWalks,seen});
}
