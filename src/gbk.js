import * as THREE from 'three';

// Sumbu lokal mengikuti orientasi lapangan pada model Stadion Utama.
const x=-3601.47, z=4134.28, angle=.0379;
const cos=Math.cos(angle), sin=Math.sin(angle);
const halfStraight=42.2;

function lane(curve,base,count,speed,id) {
  const length=curve.getLength();
  const point=new THREE.Vector2();
  const ahead=new THREE.Vector2();
  return {
    id,kind:'gbk',x,z,y:base+1,base,count,speed,length,
    // Jarak sepanjang lintasan menjaga laju saat memasuki tikungan.
    sample(distance,out) {
      const u=(distance/length)%1;
      curve.getPointAt(u,point);
      curve.getPointAt((u+.4/length)%1,ahead);
      ahead.sub(point).normalize();
      out.x=x+cos*point.x-sin*point.y;
      out.z=z+sin*point.x+cos*point.y;
      out.dx=cos*ahead.x-sin*ahead.y;
      out.dz=sin*ahead.x+cos*ahead.y;
    }
  };
}

export function gbkLanes() {
  const lanes=[];
  // Ring abu-abu selebar 13 sampai 16 m, sisakan ruang di tepi pagar.
  for(let i=0;i<5;i++) {
    const a=140.6+i*1.9, b=168.3+i*2.3;
    const oval=new THREE.EllipseCurve(0,0,a,b,0,2*Math.PI,true);
    lanes.push(lane(oval,1.53125,84-i*5,2.35+i*.31,90000+i));
  }
  // Lintasan merah terdiri dari dua ruas lurus dan dua setengah lingkaran.
  for(let i=0;i<4;i++) {
    const r=36.5+(2*i+.5)*1.22;
    const path=new THREE.Path();
    path.moveTo(r,halfStraight);
    path.lineTo(r,-halfStraight);
    path.absarc(0,-halfStraight,r,0,-Math.PI,true);
    path.lineTo(-r,halfStraight);
    path.absarc(0,halfStraight,r,Math.PI,0,true);
    lanes.push(lane(path,1.65625,13,3.05+i*.28,90010+i));
  }
  return lanes;
}