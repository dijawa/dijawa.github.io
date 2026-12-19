import * as THREE from 'three';
import { waterPlans } from './water-plans.js';
import { palm } from './ancol.js';
import { wheel } from './destinations.js';

const tau=2*Math.PI,stone=0xd6c5a6,wood=0x835337,cream=0xfff0ce,blue=0x228cb2;
const red=0xd73d29,gold=0xffbc33,steel=0x465b62;
const drum=new THREE.CylinderGeometry(.5,.5,1,16);
const ball=new THREE.SphereGeometry(.5,12,8);
const cone=new THREE.ConeGeometry(.5,1,10);
const hip=new THREE.ConeGeometry(.707,1,4).rotateY(Math.PI/4);
const leaf=new THREE.IcosahedronGeometry(.5,0);

function path(k,points,width,y=.48,color=stone){
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[u,v]=points[i],len=Math.hypot(u-a,v-b);
    k.frame((a+u)/2,(b+v)/2,Math.atan2(b-v,u-a))(color,0,y-.18,0,len+.35,.36,width);
  }
}

function landscape(k,id){
  const [, ,lakes,trails]=waterPlans[id],{m}=k;
  for(const rings of lakes){
    const lines=rings.map(r=>r.slice(0,-1).map(([x,z])=>new THREE.Vector2(x,z)));
    const start=m.next;
    m.c.setHex(0x319aa9);
    for(const line of lines)for(const {x,y:z} of line)m.vertex(x,.47,z,x,z,4);
    for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(lines[0],lines.slice(1)))
      m.indices.push(start+c,start+b,start+a);
    for(const ring of rings)path(k,ring,1.3,.55,0xbcb694);
  }
  for(const trail of trails){
    path(k,trail,2.9,.62);
    if(!k.detail)continue;
    for(let j=1;j<trail.length;j+=5){
      const [x,z]=trail[j];
      k.box(steel,x,2.2,z,.14,3.5,.14);
      k.light(0xffd996,x,4,z,.66,.62,.66);
    }
  }
}

function slides(k,x,z,u,v,h,count){
  k.shape(drum,steel,x,h/2,z,5,h,5);
  k.shape(drum,cream,x,h,z,11,1,11);
  k.shape(cone,red,x,h+4,z,13,5,13);
  const angle=Math.atan2(v-z,u-x);
  for(let lane=0;lane<count;lane++){
    const points=[];
    for(let i=0;i<=20;i++){
      const f=i/20,a=angle+tau*(f-1)*1.25,r=5+lane*2.7+8*f;
      const p=new THREE.Vector3(x+r*Math.cos(a),h-(h-3)*f,z+r*Math.sin(a));
      points.push(p);
      if(i%5===0&&lane===count-1)k.beam(cream,[p.x,.5,p.z],p.toArray(),.33);
    }
    points.push(new THREE.Vector3(u-lane*2*Math.sin(angle),1.2,v+lane*2*Math.cos(angle)));
    const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),k.detail?70:28,.97,k.detail?9:5,false);
    k.shape(tube,[gold,blue,red,0x73b74d][lane],0,0,0,1,1,1);
    tube.dispose();
  }
}

function waterPark(k,id){
  if(id==='transera'){
    k.lake(-24,7,70,52);
    k.lake(33,36,41,28);
    k.lake(39,-36,46,36);
    slides(k,7,-23,-18,0,23,3);
    slides(k,8,42,36,36,14,2);
    for(const x of [-60,-39,-18])k.shape(cone,wood,x,6,-45,23,12,22);
  }else{
    landscape(k,id);
    if(id==='ocean'){
      slides(k,-17,13,-20,45,19,3);
      slides(k,6,-40,-21,-53,15,2);
      for(let j=0;j<4;j++)k.beam(j%2?blue:gold,[42+j*3,13,50],[42+j*3,1,85],1.19);
      k.box(cream,46,12,50,14,2,7);
      for(const x of [41,51])k.box(steel,x,6,50,.8,12,.8);
    }else if(id==='goWet'){
      slides(k,8,-33,-18,22,24,4);
      slides(k,60,39,39,39,16,2);
      k.shape(cone,0xeda922,-50,12,-30,26,21,26);
      k.shape(drum,0x388ad0,-50,22,-30,27,2,27);
    }else slides(k,7,2,-23,-3,17,3);
  }
  const [x,z]=({ocean:[-38,75],goWet:[-31,77],jungleWater:[-22,30],transera:[-18,59]})[id];
  path(k,[[x-27,z],[x+27,z]],4);
  for(let i=-3;i<=3;i++){
    palm(k,x+8*i,z+5,8+i%3);
    if(!k.detail)continue;
    k.shape(cone,i%2?gold:red,x+8*i,3,z-4,4.7,1.7,4.7);
    k.box(cream,x+8*i,1.4,z-4,.12,2.7,.12);
    k.box(cream,x+8*i+1.5,.81,z-4,.8,.46,2.2);
  }
}

function garden(k,id){
  landscape(k,id);
  if(id==='tamanBsd'){
    const loop=[];
    for(let i=0;i<=40;i++){
      const a=i*tau/40,x=44*Math.cos(a),z=78*Math.sin(a);
      loop.push([x,z]);
      if(i%2===0||k.detail)k.tree(x*1.16,z*1.11,8+i%5);
      if(i%5===0)k.tree(x*.72,z*.64,10);
    }
    path(k,loop,3.3,.68,0xb37555);
    for(let i=-2;i<=2;i++){
      k.box(wood,i*7,1,12,4,.41,1.1);
      k.box(wood,i*7,1.45,12.5,4,1,.21);
      k.light(0xffdb97,i*7,1.22,11.4,3,.12,.13);
    }
  }else if(id==='jaletreng'){
    path(k,[[-140,-190],[-91,-170],[-46,-156],[-4,-110],[14,-99],[45,9],[104,205]],4,.81,0xb88164);
    for(const [x,z] of [[0,-129],[44,-55],[96,108]]){
      for(const v of [-2,2]){
        k.box(wood,x,1.6,z+v,36,.67,4);
        for(let j=-17;j<=17;j+=2)k.box(cream,x+j,2.5,z+v*1.9,.14,1.47,.14);
        k.light(0xffce77,x,3.21,z+v*1.9,36,.14,.17);
      }
    }
  }else{
    const nava=id==='navapark',meik=id==='meikPark';
    const [x,z]=nava?[-112,25]:meik?[-185,-80]:[-164,-63];
    const bank=nava?[[-137,-83],[-130,7],[-113,99],[-80,176]]:meik?
      [[-215,-75],[-126,20],[-78,161],[-50,228],[40,299]]:[[-174,-116],[-187,-50],[-190,54],[-116,119]];
    path(k,bank,4,.7);
    for(let i=0;i<bank.length-1;i++){
      const [a,b]=bank[i],[u,v]=bank[i+1];
      for(let j=0;j<10;j++)k.tree(a+(u-a)*j/10-5,b+(v-b)*j/10,7+j%4);
    }
    k.box(wood,x,1.22,z,43,.6,4.6);
    for(let i=-4;i<=4;i++)for(const s of [-1,1])k.box(wood,x+i*5,1.14,z+2*s,.4,2,.4);
    k.shape(hip,0x705440,x+16,6,z,12,5,10);
    for(const a of [12,20])for(const b of [-3,3])k.box(wood,x+a,2.7,z+b,.38,4,.38);
    k.light(0xffda8b,x+16,4.1,z,6,.23,5);
    if(!nava)for(let j=0;j<4;j++){
      k.shape(ball,j%2?red:gold,x+37+j*7,1,z+7*j,4.3,1.1,2.4);
      k.box(cream,x+37+j*7,2,z+7*j,2,.15,2);
    }
  }
}

function wonders(k){
  const {box,shape,beam}=k;
  wheel(k,-40,-24,21);
  shape(hip,0xd5a45c,31,13,-27,45,26,45);
  shape(hip,0xe4bd7e,53,7,-7,23,14,23);
  for(const s of [-1,1])for(const t of [-1,1]){
    beam(steel,[-14+s*9,0,28+t*9],[-14+s*3,22,28+t*3],.82);
    beam(steel,[-14+s*3,22,28+t*3],[-14,45,28],.52);
  }
  for(const y of [10,22,39])box(steel,-14,y,28,24-y*.5,1.2,24-y*.5);
  for(let j=0;j<7;j++)shape(drum,cream,31+j*.51,j*3+2,30,11,3,11);
  for(let j=0;j<7;j++)shape(drum,stone,31+j*.51,j*3+3.4,30,12,.49,12);
  k.light(gold,-14,46,28,.42,3,.42);
  path(k,[[-60,4],[5,4],[5,54]],5);
  for(let j=-5;j<=5;j++)k.tree(j*12,53,7+j%2);
  k.text('WORLD OF WONDERS',5,4,56,23);
  box(steel,5,4,55.5,24,4,.8);
  for(const s of [-1,1])box(steel,5+s*10,1,55.5,.6,2,.8);
}

function valley(k,id){
  const sentul=id==='budayaSentul';
  for(let i=-2;i<=2;i++){
    k.building(21*i,-26+2*i*i,16,12,6,stone,sentul?wood:0x94483a,i*.09);
    k.tree(21*i-8,-10+2*i*i,9);
    k.light(0xffcd7e,21*i,4,-19+2*i*i,7,.24,.24);
  }
  if(sentul){
    for(let j=0;j<=5;j++){
      const x=-40+j*16,h=9+j%2*2;
      k.tree(x,20,h+3);
      k.box(wood,x,h-3,20,5,.5,5);
      if(j===5)break;
      for(const s of [-1,1])k.beam(steel,[x,h-2,20+s],[x+16,18-h,20+s],.09);
      for(let i=0;i<12;i++)k.box(wood,x+i*1.33,h-3+(j%2?-1:1)*i/6,20,1,.2,2);
    }
  }else{
    const loop=[];
    for(let i=0;i<=48;i++)loop.push([58*Math.cos(i*tau/48),37*Math.sin(i*tau/48)+5]);
    path(k,loop,4,.74,0x897a6d);
    k.lake(0,18,49,22);
    for(let j=0;j<3;j++)k.actor(v=>{
      v.box([gold,blue,red][j],0,1,0,2.8,1,1.6);
      v.box(cream,0,2,0,2.4,.22,1.7);
      for(const s of [-1,1])for(const a of [-1,1])v.shape(ball,steel,a,.43,s*.81,.72,.72,.32);
    },(g,t)=>{
      const a=t*.09+j*2;
      g.position.set(58*Math.cos(a),.74,37*Math.sin(a)+5);
      g.rotation.y=Math.atan2(-37*Math.cos(a),-58*Math.sin(a));
    });
  }
  path(k,[[-49,1],[49,1]],4);
}

function habitats(k,id){
  const orang=id==='orangutan',birds=id==='merak';
  k.shape(drum,0x77954e,0,.18,0,57,.56,43);
  for(let i=0;i<16;i++){
    const a=tau*i/16;
    if(i>1&&i<7)continue;
    k.tree(26*Math.cos(a),19*Math.sin(a),7+i%4);
  }
  path(k,[[-25,18],[25,18]],3);
  for(let i=-5;i<=5;i++)k.box(wood,i*5,1.42,15,.28,2.8,.28);
  k.box(wood,0,2.6,15,50,.2,.24);
  k.light(0xffca83,0,2.4,15,49,.09,.14);
  if(orang){
    for(const x of [-12,0,12]){
      k.box(wood,x,5,0,.68,10,.68);
      k.box(wood,x,6,0,4,.4,3);
      if(x<12)k.beam(wood,[x,9,0],[x+12,9,0],.13);
    }
    for(const x of [-7,4]){
      k.shape(ball,0x904527,x,7.5,0,1.2,1.8,1);
      k.shape(ball,0x70371c,x,8.5,.15,.9,.86,.88);
      k.shape(ball,0xcaa181,x,8.42,.51,.5,.38,.28);
      for(const s of [-1,1])k.beam(0x884328,[x,8,0],[x+s*1.26,9,0],.21);
    }
  }else if(birds){
    for(let x=-14;x<=14;x+=7){
      k.shape(ball,blue,x,1.3,3,1,1.2,1.4);
      k.shape(ball,blue,x,2,3.5,.47,.5,.54);
      for(let i=-6;i<=6;i+=k.detail?1:3){
        const a=i*.21,u=x+1.8*Math.sin(a),y=1.4+1.8*Math.cos(a);
        k.beam(0x13745a,[x,1,2.6],[u,y,2.6],.18);
        k.shape(leaf,gold,u,y,2.68,.23,.24,.22);
      }
    }
  }else{
    for(let j=-2;j<=2;j++){
      const x=7*j,z=4*Math.cos(j*3),tall=j<0,c=tall?0xd8a950:cream;
      k.shape(ball,c,x,2.1,z,3.5,1.83,1.36);
      for(const s of [-1,1])for(const a of [-1,1])k.beam(c,[x+s,2,z+a*.44],[x+s*1.24,.4,z+a*.42],.15);
      const y=tall?5.2:3;
      k.beam(c,[x+1,2.36,z],[x+1.74,y,z],.39);
      k.shape(ball,c,x+2,y,z,1.24,.76,.72);
      k.shape(leaf,steel,x+2.52,y-.14,z,.4,.38,.58);
      for(const s of [-1,1]){
        k.shape(leaf,steel,x+2.13,y+.12,z+.31*s,.13,.13,.14);
        k.shape(leaf,c,x+1.76,y+.38,z+.24*s,.21,.43,.21);
        if(tall)k.beam(wood,[x+2,y+.31,z+.12*s],[x+2,y+.61,z+.17*s],.062);
      }
      k.beam(steel,[x-1.47,2.55,z],[x-1.91,1.52,z],.066);
      if(k.detail)for(let i=-3;i<=3;i++)for(const s of [-1,1]){
        if(tall)k.shape(leaf,wood,x+i*.38,2.12+.24*Math.sin(i*3.7),z+s*.59,.42,.48,.25);
        else k.beam(steel,[x+i*.32,2.88,z+s*.27],[x+i*.39+.24,1.78,z+s*.62],.08);
      }
    }
  }
}

export function recreation(site,entrances){
  const bsd='Tangerang Selatan dan BSD';
  for(const [region,id,name,w,d,zoom,visitX,visitZ] of [
    [bsd,'ocean','Ocean Park BSD',101,117,237,-38,75],
    [bsd,'tamanBsd','Taman Kota 1 BSD',92,123,212,0,78],
    [bsd,'jaletreng','Jaletreng River Park',156,231,340,0,-129],
    [bsd,'navapark','NavaPark · Botanical Park dan hunian',152,311,470,-112,25],
    ['Bogor','jungleWater','The Jungle Waterpark Bogor',61,55,131,-22,30],
    ['Depok','pengasinan','Situ Pengasinan',201,290,452,-164,-63],
    ['Bekasi','goWet','Go! Wet Waterpark · Grand Wisata',103,102,216,-31,77],
    ['Bekasi','meikPark','Meikarta Central Park',274,520,749,-185,-80]
  ]){
    const [x,z]=waterPlans[id],slides=['ocean','goWet','jungleWater'].includes(id);
    // The slide platforms replace the low rectangular proxies. Keep the
    // changing rooms, cafés and other buildings outside these platforms.
    const platforms=({ocean:[[-17,13,24],[46,50,14],[6,-40,18],[-5,63,15]],
      goWet:[[8,-33,23],[60,39,17]],jungleWater:[[7,2,20]]})[id]??[];
    site(region,id,name,'park',x,z,0,w,d,32,slides?waterPark:garden,
      {pitch:55,bearing:12,zoom,portrait:[zoom*1.65,0,58],
        mask:(a,b)=>platforms.some(([u,v,r])=>Math.hypot(a-u,b-v)<r)});
    entrances.push({kind:'park',x:x+visitX,z:z+visitZ,angle:0,w:31});
  }
  for(const [region,id,name,x,z,w,d,h,draw,zoom] of [
    ['Tangerang','wonders','World of Wonders · Citra Raya',-34263,7392,70,63,52,wonders,160],
    ['Bogor','valley','Enchanting Valley · Puncak',8987,52535,64,48,18,valley,145],
    ['Bogor','budayaSentul','Taman Budaya Sentul City',5276,44550,64,46,18,valley,136],
    ['Bekasi','transera','Transera Waterpark · Harapan Indah',15545,-2986,84,72,32,waterPark,187],
    ['Bogor','savanna','Taman Safari Indonesia · Zebra dan jerapah',12927,59580,34,26,15,habitats,72],
    ['Jakarta','orangutan','Orangutan Kalimantan · Ragunan',-1576,14409,34,26,15,habitats,73],
    ['Jakarta','merak','Burung Merak · Ragunan',-1633,14108,34,26,15,habitats,67]
  ]){
    site(region,id,name,'park',x,z,0,w,d,h,draw,{zoom,pitch:39});
    const offset=draw===habitats?18:draw===valley?1:id==='wonders'?4:59;
    entrances.push({kind:'park',x,z:z+offset,angle:0,w:38});
  }
}
