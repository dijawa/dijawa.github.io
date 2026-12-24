import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { roaming } from '../origin.js';
import { commitInstances } from '../viewport.js';

const black=[.12,.1,.1], gold=[1,.74,.17], red=[.82,.12,.08], wood=[.48,.21,.08];
const bay=[.55,.28,.14], skin=[.68,.45,.31], cream=[1,.91,.68], white=[1,1,1];
const sides=[-1,1];
const wheels={
  becak:[[.5,.35,.61],[.5,.35,-.61],[-.94,.35,0]],
  andong:[[-1.83,.52,.78],[-1.83,.52,-.78],[-.39,.4,.78],[-.39,.4,-.78]]
};

// Static parts share the vehicle paint shader. Spokes and legs move separately.
export function buildCarriages({prep,box,ball,cyl,ext}) {
  function build(horse) {
    const parts=[];
    const add=(...geos)=>parts.push(...geos);
    function rod(a,b,r,color) {
      const start=new THREE.Vector3(...a), end=new THREE.Vector3(...b);
      const g=new THREE.CylinderGeometry(r,r,start.distanceTo(end),6);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),end.clone().sub(start).normalize()));
      add(prep(g.translate(...start.lerp(end,.5).toArray()),color));
    }
    for(const [x,r,z] of wheels[horse?'andong':'becak']) {
      const tire=horse ? .043 : .028;
      add(prep(new THREE.TorusGeometry(r-tire,tire,6,20).translate(x,r,z),black),
        prep(new THREE.TorusGeometry(r-2*tire,.016,5,20).translate(x,r,z),horse?gold:cream),
        cyl(.056,.056,.16,8,x,r,z,red));
    }

    // Driver, reaching forward to the reins or handlebar.
    const x=horse ? -.41 : -.68, y=horse ? 1.04 : .94, hand=horse ? .08 : -.19;
    add(ball(1,x+.05,y+.28,0,horse?black:[.15,.46,.64],0,0,.16,.34,.215),
      ball(.125,x+.12,y+.7,0,skin,0,0,.96,1.22,1),
      cyl(.105,.14,.1,10,x+.12,y+.83,0,horse?black:red,0,0,'y',0),
      box(.21,.026,.24,x+.19,y+.79,0,horse?gold:red));
    for(const s of sides) {
      const z=s*.18, elbow=[x+.24,y+.22,z], grip=[hand,y+.29,s*.25];
      rod([x+.06,y+.46,z],elbow,.057,horse?black:[.15,.46,.64]);
      rod(elbow,grip,.041,skin);
      add(ball(.05,...grip,skin));
      if(horse) {
        rod(grip,[2.26,1.37,s*.14],.014,wood);
        rod([x,y,z],[-.06,.98,z],.083,black);
        rod([-.06,.98,z],[.04,.62,z],.064,black);
      }
    }

    if(!horse) {
      // Jakarta-style becak with a folding hood over the forward passenger seat.
      add(box(1.24,.08,.12,-.36,.36,0,black),box(.28,.08,.24,-.68,.91,0,black),
        cyl(.025,.025,.6,6,hand,1.23,0,black),
        box(.64,.13,1.04,.39,.56,0,white,0,1),box(.56,.1,.91,.38,.68,0,red),
        box(.1,.58,.98,.09,.85,0,red,0,0,.13),box(.5,.09,1.04,.84,.27,0,white,0,1),
        box(.08,.25,1.05,1.07,.38,0,white,0,1),box(.09,.05,1.08,1.07,.52,0,gold));
      rod([-.94,.35,0],[-.68,.92,0],.033,black);
      rod([-.68,.9,0],[-.44,.37,0],.034,black);
      rod([-.44,.37,0],[hand,1.23,0],.027,black);
      for(const s of sides) {
        const z=s*.5;
        add(ext([[.04,.51],[.62,.49],[.72,.27],[1.07,.27],[1.07,.49],[.7,.85],[.06,.96]],.045,.012,white,0,1,z),
          box(.72,.065,.16,.49,.75,s*.61,red),box(.72,.04,.09,.38,.93,z,gold,0,0,-.13));
        for(const [hx,hy] of [[.03,1.45],[.35,1.66],[.89,1.55]]) rod([.28,.87,z],[hx,hy,z],.018,gold);
      }
      for(let i=0;i<7;i++) {
        add(ext([[-.04,1.06],[-.04,1.43],[.28,1.68],[.69,1.68],[.98,1.56],[.98,1.46],
          [.66,1.61],[.3,1.61],[.03,1.4],[.03,1.06]],.16,0,i%2?cream:red,0,0,(i-3)*.16));
      }
    } else {
      // Painted coach, sprung axles, bench, valance and twin shafts.
      add(box(2.21,.17,1.31,-1.18,.72,0,wood),box(1.71,.49,1.29,-1.43,1,0,white,0,1),
        box(1.75,.06,1.34,-1.43,1.25,0,gold),box(.5,.18,1.2,-.39,.93,0,red),
        box(.56,.19,1.21,-1.96,1.31,0,red),box(.45,.09,1.13,-.08,.56,0,wood),
        box(2.35,.11,1.56,-1.23,2.07,0,black),box(2.32,.07,1.54,-1.23,1.99,0,gold),
        box(2.08,.08,1.37,-1.23,2.15,0,red),box(1.68,.06,1.32,-1.43,1,0,gold));
      for(const s of sides) {
        for(const post of [-2.2,-.79,-.25]) rod([post,.79,s*.62],[post,2.04,s*.62],.036,wood);
        for(const [axle,r,z] of wheels.andong) if(z*s>0) rod([axle,r,z],[axle,.73,s*.54],.055,black);
        for(let i=0;i<9;i++) add(box(.19,.12,.06,-2.28+i*.26,1.92,s*.73,red));
        rod([-.4,.68,s*.53],[1.64,1.03,s*.34],.034,wood);
      }
      // Chestnut horse, mane, ears, bridle, breast collar and traces.
      add(ball(1,1.14,1.11,0,bay,0,0,.72,.34,.29),
        ball(1,.72,1.11,0,bay,0,0,.35,.38,.29),
        ext([[1.35,1.31],[1.79,1.88],[2,1.82],[1.8,1.08],[1.57,.91]],.32,.055,bay),
        ext([[1.27,1.4],[1.77,1.99],[1.96,1.92],[1.85,1.82],[1.49,1.37]],.16,.018,black),
        ball(1,2,1.76,0,bay,0,0,.24,.21,.17),
        ball(1,2.26,1.42,0,black,0,0,.16,.12,.135),
        ball(1,1.19,1.12,0,black,0,0,.12,.36,.315));
      rod([2,1.76,0],[2.26,1.43,0],.15,bay);
      rod([.55,1.29,0],[.31,.92,0],.085,black);
      rod([.31,.92,0],[.29,.48,0],.065,black);
      for(const s of sides) {
        add(cyl(.008,.064,.21,6,1.93,1.99,s*.09,bay,0,0,'z',.18),
          ball(.036,2.1,1.78,s*.154,black),ball(.038,2.25,1.41,s*.144,gold));
        rod([1.94,1.9,s*.13],[2.26,1.39,s*.14],.021,red);
        rod([1.54,1.44,s*.22],[1.7,.99,s*.29],.044,red);
        rod([1.19,1.4,s*.23],[1.18,1.01,s*.34],.028,black);
      }
    }
    return mergeGeometries(parts);
  }
  return {andong:build(true),becak:build(false)};
}

// One batch per moving part across all carriages. Travel is measured in metres.
export function carriageMotion(parent,capacity) {
  const material=new THREE.MeshLambertMaterial();
  function batch(geometry,count) {
    const mesh=roaming(new THREE.InstancedMesh(geometry,material,capacity*count));
    mesh.count=0;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    parent.add(mesh);
    return mesh;
  }
  const spokes=batch(mergeGeometries(Array.from({length:6},(_,i)=>
    new THREE.BoxGeometry(1.86,.042,.052).rotateZ(i*Math.PI/6))),7);
  // Four horse legs with hooves plus two cyclist legs with cranks and shoes.
  const legs=batch(new THREE.CylinderGeometry(.78,1,1,7),4*3+2*4);
  const amber=new THREE.Color('#f6b43c'), silver=new THREE.Color('#c0c8ca');
  const coat=new THREE.Color('#84421f'), dark=new THREE.Color('#241d20'), denim=new THREE.Color('#283344');
  const local=new THREE.Matrix4(), scale=new THREE.Vector3();
  return {
    reset(){ spokes.count=legs.count=0; },
    commit(){ commitInstances(spokes);commitInstances(legs); },
    draw(type,matrix,distance) {
      const horse=type==='andong';
      function place(mesh,color,x,y,z,angle,w,h,d) {
        local.makeRotationZ(angle).scale(scale.set(w,h,d)).setPosition(x,y,z).premultiply(matrix);
        mesh.setMatrixAt(mesh.count,local);
        mesh.setColorAt(mesh.count++,color);
      }
      function link(x,y,u,v,z,r,color) {
        place(legs,color,(x+u)/2,(y+v)/2,z,Math.atan2(y-v,x-u)-Math.PI/2,
          r,Math.hypot(x-u,y-v)+.036,r);
      }
      for(const [x,r,z] of wheels[type]) place(spokes,horse?amber:silver,x,r,z,-distance/r,r,r,r);
      for(const s of sides) {
        if(horse) {
          // Diagonal pairs alternate. A planted hoof travels backwards at road speed.
          for(const fore of sides) {
            const phase=(distance/2.1+(fore===s?0:.5))%1;
            const swing=Math.max(0,phase*2-1), lift=Math.sin(Math.PI*swing);
            const hip=fore===1?1.58:.72, z=s*.16;
            const foot=hip+1.05*(Math.abs(phase*2-1)-.5), y=.13+.22*lift;
            const knee=(hip+foot)/2+fore*(.055+.17*lift);
            link(hip,1.12,knee,.59+.12*lift,z,.11,coat);
            link(knee,.59+.12*lift,foot,y,z,.058,dark);
            place(legs,dark,foot+.02,y-.05,z,0,.09,.16,.074);
          }
        } else {
          const a=distance*1.65, z=s*.15, x=-.44+s*.16*Math.cos(a), y=.37-s*.16*Math.sin(a);
          // Two equal-length links, with the knee on the forward side of the crank.
          const dx=x+.68, dy=y-.94, f=Math.sqrt(.42**2/(dx*dx+dy*dy)-.25);
          const kx=-.68+dx/2-dy*f, ky=.94+dy/2+dx*f;
          link(-.68,.94,kx,ky,z,.078,denim);
          link(kx,ky,x,y,z,.056,denim);
          link(-.44,.37,x,y,z,.021,silver);
          place(legs,dark,x+.04,y,z,Math.PI/2,.05,.21,.065);
        }
      }
    }
  };
}
