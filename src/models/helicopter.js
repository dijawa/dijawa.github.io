import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildHelicopter } from './aircraft.js';

// Footprint 10451 in Jakpus. The detailed roof in m-1_2 reaches 216.75 m.
export const pad={x:-1537,z:1499,roof:215,deck:218,building:10451};
const size=1.35,skid=1.428*size, smooth=THREE.MathUtils.smoothstep;
const route=new THREE.CatmullRomCurve3([
  [-605,-775],[-884,-640],[-1120,-483],[-1285,-215],[-1325,195],
  [-1320,720],[-1325,1040],[-1335,1255],[-1395,1410],[-1480,1487],[pad.x,pad.z]
].map(([x,z])=>new THREE.Vector3(x,0,z)));
route.arcLengthDivisions=600;
const length=route.getLength(),speed=42,braking=14;
const approach=length/speed-braking*.5;
export const hover=approach+braking, touchdown=hover+11, shutdown=touchdown+8;

// Distance is the integral of the deceleration curve. Keep the last heading
// through the vertical descent, even when the forward velocity reaches zero.
export function flightPose(time,scale=1){
  const t=THREE.MathUtils.clamp(time,0,shutdown);
  const u=THREE.MathUtils.clamp((t-approach)/braking,0,1);
  const distance=speed*(Math.min(t,approach)+braking*(u-u**3+.5*u**4));
  const f=Math.min(1,distance/length);
  const position=route.getPointAt(f);
  const direction=route.getTangentAt(f);
  const ahead=route.getTangentAt(Math.min(1,f+.012));
  const moving=1-smooth(u,0,1);
  const descent=smooth(t,hover,touchdown);
  const cruise=183+80*smooth(f,.05,.64)-27*smooth(f,.82,1);
  position.y=THREE.MathUtils.lerp(cruise*scale,pad.deck*scale+skid,descent);
  const yaw=Math.atan2(-direction.z,direction.x);
  const bank=THREE.MathUtils.clamp(-direction.cross(ahead).y*1.1,-.3,.3)*moving;
  const pitch=-.065*moving+.13*Math.sin(Math.PI*u);
  const phase=t>=touchdown?'Mendarat':t>=hover?'Turun':t>=approach?'Mendekati helipad':'Bundaran HI';
  return {position,yaw,pitch,bank,rotor:1-smooth(t,touchdown,shutdown),phase};
}

// UVs use two 210 px strips for the cabin sides, then a row of part colours.
function paint(){
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=512;
  const c=canvas.getContext('2d');
  c.fillStyle='#ef3931';c.fillRect(0,0,1024,512);
  for(const y of [0,210]){
    c.save();
    c.translate(0,y);
    c.fillStyle='#fff9ea';
    c.beginPath();c.moveTo(0,65);c.lineTo(460,70);c.lineTo(680,130);c.lineTo(1024,130);
    c.lineTo(1024,188);c.lineTo(665,169);c.lineTo(460,112);c.lineTo(0,109);c.fill();
    c.strokeStyle='#ffc331';c.lineWidth=8;
    c.beginPath();c.moveTo(0,119);c.lineTo(458,122);c.lineTo(660,179);c.lineTo(975,197);c.stroke();
    const glass=c.createLinearGradient(0,38,0,136);
    glass.addColorStop(0,'#73b4cf');glass.addColorStop(.45,'#234761');glass.addColorStop(1,'#091f31');
    c.fillStyle=glass;c.strokeStyle='#182634';c.lineWidth=5;
    for(const [x,w] of [[529,75],[619,95],[734,92]]){
      c.beginPath();c.roundRect(x,53,w,67,12);c.fill();c.stroke();
      c.fillStyle='#455a69';c.fillRect(x+3,130,18,4);c.fillStyle=glass;
    }
    c.beginPath();c.moveTo(840,49);c.lineTo(975,19);c.lineTo(976,134);c.lineTo(845,121);
    c.closePath();c.fill();c.stroke();
    c.restore();
  }
  ['#f34631','#fff8eb','#ffb92d','#28303a','#728494','#172730','#f53724'].forEach((color,i)=>{
    c.fillStyle=color;c.fillRect(i*128,420,128,92);
  });
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.flipY=false;
  return map;
}

function helipad(){
  const group=new THREE.Group(),pieces=[];
  group.position.set(pad.x,0,pad.z);
  function add(geo,color,y){
    geo.translate(0,y,0);
    const colors=new Float32Array(geo.attributes.position.count*3),tint=new THREE.Color(color);
    for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
    geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
    pieces.push(geo);
  }
  const top=pad.deck;
  add(new THREE.CylinderGeometry(11,10,3.2,12),0x445560,top-1.7);
  add(new THREE.CylinderGeometry(13,13,.54,12),0xb3b9b1,top-.28);
  add(new THREE.CircleGeometry(12.4,48).rotateX(-Math.PI/2),0x207064,top);
  for(const [r,w,color] of [[11.65,.29,0xffcb42],[8.7,.55,0xfff6da]])
    add(new THREE.RingGeometry(r-w,r,64).rotateX(-Math.PI/2),color,top+.025);
  for(const x of [-2.7,2.7])add(new THREE.BoxGeometry(1.55,.04,9).translate(x,0,0),0xfff9ee,top+.025);
  add(new THREE.BoxGeometry(3.86,.04,1.55),0xfff9ee,top+.025);
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    add(new THREE.BoxGeometry(1.4,.1,.42).translate(0,0,12.65).rotateY(a),0xf5b326,top);
  }
  const deck=new THREE.Mesh(mergeGeometries(pieces),new THREE.MeshLambertMaterial({vertexColors:true}));
  deck.receiveShadow=true;
  group.add(deck);
  const lamps=new THREE.InstancedMesh(new THREE.SphereGeometry(.19,8,6),new THREE.MeshBasicMaterial({color:0x69ffd4}),12);
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    lamps.setMatrixAt(j,new THREE.Matrix4().makeTranslation(12.65*Math.sin(a),top+.17,12.65*Math.cos(a)));
  }
  group.add(lamps);
  return group;
}

// The aircraft alone, also flown by hand in the fire game.
export function buildCraft(glow){
  const {heliGeo,heliRotorGeo,heliRotorDiscGeo,heliTailRotorGeo}=buildHelicopter();
  const craft=new THREE.Group();
  craft.scale.setScalar(size);
  const fuselage=new THREE.Mesh(heliGeo,new THREE.MeshStandardMaterial({map:paint(),roughness:.46,metalness:.09,side:THREE.DoubleSide}));
  const blades=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  const main=new THREE.Mesh(heliRotorGeo,blades);
  const disc=new THREE.Mesh(heliRotorDiscGeo,new THREE.MeshBasicMaterial({
    color:0x2d3941,transparent:true,depthWrite:false,side:THREE.DoubleSide
  }));
  main.position.y=disc.position.y=2.05;
  const tail=new THREE.Mesh(heliTailRotorGeo,blades);
  tail.position.set(-7.35,1.15,0);
  const beacon=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xff4024,depthWrite:false,blending:THREE.AdditiveBlending}));
  beacon.position.set(-7.83,2.54,0);
  beacon.scale.setScalar(3);
  craft.add(fuselage,main,disc,tail,beacon);
  return {craft,beacon,spin(dt,rotor){
    main.rotation.y+=dt*38*rotor;
    tail.rotation.z-=dt*192*rotor;
    disc.material.opacity=.16*rotor;
    disc.visible=rotor>0;
  }};
}

export function createHelicopter(world,tall,glow){
  const {craft,beacon,spin}=buildCraft(glow);
  world.add(craft);
  tall.add(helipad());
  // The city caches its shadow map. Keep the moving contact shadow off it.
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(11,6).rotateX(-Math.PI/2),
    new THREE.MeshBasicMaterial({map:glow,color:0x000000,transparent:true,depthWrite:false}));
  world.add(shadow);
  let time=0,lastScale=0,pose;
  function update(dt){
    const scale=tall.scale.y;
    if(time===shutdown&&lastScale===scale)return;
    lastScale=scale;
    time=Math.min(shutdown,time+dt);
    pose=flightPose(time,scale);
    craft.position.copy(pose.position);
    craft.rotation.set(pose.bank,pose.yaw,pose.pitch,'YZX');
    spin(dt,pose.rotor);
    beacon.visible=time<shutdown&&time%1.05<.17;
    const gap=pose.position.y-pad.deck*scale-skid;
    shadow.visible=time>=hover;
    shadow.position.set(pad.x,pad.deck*scale+.06*scale,pad.z);
    shadow.material.opacity=.72*(1-smooth(gap,0,17));
    shadow.rotation.y=pose.yaw;
  }
  update(0);
  return {
    update,
    replay(landing=false){time=landing?approach:0;update(0);},
    get position(){return craft.position;},
    get phase(){return pose.phase;},
    get ended(){return time===shutdown;}
  };
}
