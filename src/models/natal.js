import * as THREE from 'three';
import {
  UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_DINE, UPPER_PHONE, UPPER_WORK_GUARD, deterministicSeedHash as random
} from './human-rig-bat.js';

// Christmas eve at the cathedral of Jakarta. Local +Z points from the front of
// the church to the street, x=0 is the axis of the door.
const pi=Math.PI, pine=0x1f6b3c, gold=0xffc84a, red=0xc7273a, ivory=0xfff6e6, wood=0x7a4a28, dark=0x2a3038;
const cone=new THREE.ConeGeometry(.5,1,14), ball=new THREE.IcosahedronGeometry(.5,1), post=new THREE.CylinderGeometry(.5,.5,1,10);
const peak=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4);
const star=(()=>{
  const s=new THREE.Shape();
  for(let i=0;i<10;i++){
    const r=i%2?.21:.5,a=pi/2+i*pi/5;
    s[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));
  }
  return new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}).translate(0,0,-.06);
})();
export const tree={x:-19.5,z:-.5,height:13};
const tent={x:23.6,z:-4,w:19,d:15};
const bulbs=[0xffd45e,0xff5b5b,0x7dff9a,0x7cc4ff,0xffffff];

export function natal(k,add){
  // The tree: tiers of branches, a spiral of lamps, ornaments and the star.
  const {x:tx,z:tz,height:h}=tree;
  k.box(0x8b2f2a,tx,.35,tz,3.4,.7,3.4);
  k.shape(post,wood,tx,1.2,tz,.6,1.8,.6);
  for(let i=0;i<6;i++)k.shape(cone,i%2?pine:0x2a7d48,tx,2.9+i*1.72,tz,7.6-i*1.16,3.5-i*.2,7.6-i*1.16);
  const reach=y=>.55*(h-.3-y)*.62;
  for(let i=0;i<170;i++){
    const u=i/170,y=1.7+u*(h-3),a=u*9*2*pi,r=reach(y);
    k.light(bulbs[i%5],tx+r*Math.cos(a),y,tz+r*Math.sin(a),.17,.17,.17);
  }
  for(let i=0;i<54;i++){
    const y=1.9+random(i,3)*(h-4.5),a=i*2.4,r=reach(y)*.98;
    k.shape(ball,[gold,red,0xd9dde4,0x3f74c4][i%4],tx+r*Math.cos(a),y,tz+r*Math.sin(a),.46,.46,.46);
  }
  k.m.shape(star,0xffe27a,tx,h+.6,tz,1.9,1.9,1.9,0,false,true);
  for(let i=0;i<9;i++){
    const a=i*.7,x=tx+3*Math.cos(a),z=tz+3*Math.sin(a),s=.6+.3*random(i,5);
    k.box([red,gold,0x3f74c4][i%3],x,s/2,z,s,s,s);
    k.box(ivory,x,s/2,z,s+.02,s+.02,.12);
  }
  // Families walk around the tree and take pictures.
  for(let i=0;i<20;i++)add(0,0,0,i%4===1?UPPER_CHAT:i%5===0?UPPER_PHONE:0,(p,t)=>{
    const r=5.4+(i%2)*.8,way=.95/r,a=i/20*2*pi+t*way;
    p.x=tx+r*Math.cos(a);p.z=tz+r*Math.sin(a);p.heading=-a-pi/2;p.distance=100+t*.95;
  });
  for(let i=0;i<7;i++){
    const a=.35+i*.42;
    add(tx+4.2*Math.cos(a),tz+4.2*Math.sin(a),i%2?-a:pi-a,i%2?UPPER_HAIL_WAVE:UPPER_PHONE);
  }

  // The stable with the manger.
  const nx=-8.6,nz=-4.2;
  k.box(0xb99a63,nx,.06,nz,6.6,.12,4.6);
  for(const s of [-1,1])for(const z of [-1.6,1.6])k.box(wood,nx+s*2.7,1.5,nz+z,.2,3,.2);
  k.box(0x5d3a20,nx,1.4,nz-1.75,5.6,2.8,.12);
  for(const s of [-1,1])for(let j=0;j<5;j++)
    k.beam(j%2?0xc7a35c:0xb58c45,[nx+s*3.2,2.75,nz-1.7+j*.9],[nx,4.25,nz-1.7+j*.9],.24);
  k.m.shape(star,0xffe9a0,nx,4.95,nz+1.9,1.1,1.1,1.1,0,false,true);
  k.light(0xffc46a,nx,2.75,nz,.24,.24,.24);
  k.box(wood,nx,.5,nz+.4,1.05,.42,.6);
  k.shape(ball,0xe6c778,nx,.74,nz+.4,1.05,.3,.6);
  k.shape(ball,ivory,nx,.9,nz+.4,.55,.26,.3);
  // Figures of Mary, Joseph, three shepherds and kings, an ox and sheep.
  const figure=(x,z,robe,veil,s=1)=>{
    k.shape(cone,robe,x,.78*s,z,.78*s,1.45*s,.78*s);
    k.shape(ball,0xb98058,x,1.52*s,z,.34*s,.4*s,.34*s);
    k.shape(ball,veil,x,1.6*s,z-.06,.42*s,.38*s,.4*s);
  };
  figure(nx-1,nz+.1,0x3f6fb5,0xe8eef8);figure(nx+1,nz+.1,0x7b5433,0x4a3324,1.1);
  for(const [i,c] of [0x7d2f8f,0xb5862a,0x2c7a5a].entries())figure(nx+1.9+(i%2)*.5,nz+.9+i*.55,c,gold,1.05);
  figure(nx-2,nz+1.1,0x8c7a5a,0x6b5a3e);
  k.box(0x6d4a33,nx-1.7,.72,nz-.9,1.3,.7,.6);k.box(0x6d4a33,nx-.95,1.02,nz-.9,.42,.42,.4);
  for(const [x,z] of [[-1.3,1.7],[-.6,2],[.7,1.9]]){
    k.shape(ball,ivory,nx+x,.42,nz+z,.75,.5,.46);k.shape(ball,dark,nx+x+.38,.52,nz+z,.24,.24,.22);
  }
  for(let i=0;i<9;i++)add(nx-3+i*.72,nz+3.6+.5*random(i,7),pi/2,i%3?UPPER_CHAT:UPPER_PHONE);

  // The choir on a riser, with a conductor.
  const cx=8.6,cz=-5.4;
  for(let r=0;r<3;r++){
    k.box(0x7a2430,cx,.17+r*.17,cz-r*1.05+.6,8,.34+r*.34,1.05);
    for(let i=0;i<9;i++){
      const p=add(cx-3.5+i*.87,cz-r*1.05+.6,-pi/2,UPPER_DINE,(q,t)=>{q.lean=.05*Math.sin(t*1.9+r);q.weight=.55;});
      p.y=.34+r*.34;p.tint=r===1?0xc7273a:0xf5f1e6;
    }
  }
  const lead=add(cx,cz+2.6,pi/2,UPPER_HAIL_WAVE,(p,t)=>{p.weight=.55+.45*Math.sin(t*3.8);p.lean=.08*Math.sin(t*1.9);});
  lead.tint=0x22262e;
  for(let i=0;i<6;i++)k.box(dark,cx-3.4+i*1.35,.62,cz+1.75,.42,.05,.34);

  // The congregation in the yard, candles in hand, beside a tunnel of lamps.
  for(const s of [-1,1])for(let row=0;row<6;row++)for(let col=0;col<4;col++){
    const n=row*8+col*2+(s+1)/2,z=1+row*1.15+.3*(random(n,11)-.5);
    // The guard house stands in the corner by the gate.
    if(s>0&&z>3.6)continue;
    add(s*(3.1+col*1.05)+.3*(random(n,12)-.5),z,pi/2,UPPER_HAIL_WAVE,(p,t)=>{p.lean=.03*Math.sin(t*1.1+n);p.weight=.75;}).candle=true;
  }
  for(let i=0;i<5;i++){
    const z=-1.2+i*2.2;
    for(let j=0;j<=26;j++){
      const a=j/26*pi;
      k.light(j%2?0xffe3a0:0xffffff,2.2*Math.cos(a),1.3+2.5*Math.sin(a),z,.13,.13,.13);
    }
    for(const s of [-1,1])k.box(dark,s*2.2,.65,z,.08,1.3,.08);
  }
  // Late arrivals walk to the door and go inside.
  for(let i=0;i<18;i++){
    const speed=1.05,lap=22.5;
    add(0,0,pi/2,i%3===1?UPPER_CHAT:0,(p,t)=>{
      const d=(i*1.25+t*speed)%lap,z=12.6-d;
      p.x=(i%2?.55:-.55)+.12*Math.sin(i*3);p.z=z;p.distance=50+t*speed;
      p.y=.6*THREE.MathUtils.smoothstep(d,14.6,16.4);
      p.size=THREE.MathUtils.clamp(Math.min(d,lap-d)/1.2,.001,1);
    });
  }
  for(const s of [-1,1])add(s*1.9,11.8,-pi/2,UPPER_WORK_GUARD,null,true);

  // A tent on the lawn for those who do not fit in the church, with a screen.
  const {x:ax,z:az,w,d}=tent;
  k.box(0x9aa39c,ax,.03,az,w,.06,d);
  for(const i of [-1,0,1])for(const s of [-1,1]){
    // The lamps inside shine through the canvas.
    k.m.shape(peak,0xe9d9b8,ax+i*w/3,4.7,az+s*d/4,w/3+.15,1.9,d/2+.15,0,false,6);
    k.light(0xffe2ac,ax+i*w/3,3.55,az+s*d/4,.7,.12,.7);
  }
  for(let i=0;i<=3;i++)for(const j of [-1,0,1])k.shape(post,0xd8dcdc,ax-w/2+i*w/3,1.9,az+j*d/2,.14,3.8,.14);
  for(const j of [-1,1])for(let i=0;i<38;i++)k.light(bulbs[i%5],ax-w/2+i*w/37,3.66-.16*Math.sin(i*pi/3)**2,az+j*(d/2+.1),.12,.12,.12);
  k.box(dark,ax,2,az-d/2+.7,6.4,2.7,.16);
  k.text('MISA MALAM NATAL',ax,2.1,az-d/2+.8,6,0,'#7a1626');
  k.text('SELAMAT NATAL',ax,3.95,az+d/2+.2,7,0,'#17603a');
  for(let row=0;row<8;row++)for(let col=0;col<14;col++){
    const n=300+row*14+col,x=ax+(col-6.5)*1.22+(col>6?.5:-.5),z=az-4+row*1.35;
    k.box(red,x,.46,z+.42,.46,.06,.44);k.box(red,x,.78,z+.64,.46,.56,.05);
    if(random(n,21)<.12)continue;
    add(x,z,pi/2,n%2?UPPER_CHAT:UPPER_HAIL_WAVE,(p,t)=>{p.lean=.03*Math.sin(t*1.1+n);}).candle=n%2===0;
  }
}

// One candle, held up beside the head so that it shows from behind as well.
export function candles(group,bearers){
  const wax=new THREE.InstancedMesh(new THREE.CylinderGeometry(.022,.022,.24,5),new THREE.MeshLambertMaterial({color:0xfdf6e3}),bearers.length);
  const flame=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({color:0xffc25a}),bearers.length);
  const m=new THREE.Matrix4();
  wax.frustumCulled=flame.frustumCulled=false;
  wax.name='Lilin';
  group.add(wax,flame);
  return t=>{
    for(const [i,p] of bearers.entries()){
      const x=p.x+.22*Math.cos(p.heading)+.33*Math.sin(p.heading),z=p.z-.22*Math.sin(p.heading)+.33*Math.cos(p.heading),y=p.hidden?-90:p.y+1.62*p.scale;
      wax.setMatrixAt(i,m.makeTranslation(x,y,z));
      const f=1+.2*Math.sin(t*9+i*2.3);
      flame.setMatrixAt(i,m.makeScale(.17,.32*f,.17).setPosition(x,y+.25,z));
    }
    wax.instanceMatrix.needsUpdate=flame.instanceMatrix.needsUpdate=true;
  };
}

// Lamps along the towers, light behind the windows and floodlight on the front.
// Measured on the landmark tile, whose heights follow the slider.
const towers=[-8.3,8.3],front=-8.6;
export function churchLights(site){
  const all=new THREE.Group(),holder=new THREE.Group(),pos=[],colors=[],c=new THREE.Color();
  const lamp=(x,y,z,hex)=>{pos.push(x,y,z);c.setHex(hex);colors.push(c.r,c.g,c.b);};
  for(const x of towers){
    for(const s of [-1,1])for(let y=3;y<29;y+=.9)lamp(x+s*4,y,front+.2,0xffdf9a);
    for(let i=-6;i<=6;i++){lamp(x+i*.66,29.3,front+.2,0xffffff);lamp(x+i*.66,19.9,front+.2,0xffdf9a);}
    // The open spires.
    for(let y=31;y<58;y+=.8)for(let j=0;j<6;j++){
      const a=j/6*2*pi+pi/6,r=2.9*(60-y)/29+.15;
      lamp(x+r*Math.cos(a),y,-12+r*Math.sin(a),j%2?0xfff4d8:0xffcf7a);
    }
  }
  const ring=(y,r,n,from=0,to=2*pi)=>{for(let i=0;i<=n;i++){const a=from+(to-from)*i/n;lamp(r*Math.cos(a),y+r*Math.sin(a),front-.3,0xffe7ae);}};
  ring(15.1,3.35,34);
  for(const s of [-1,1])for(let y=2.4;y<8.2;y+=.6)lamp(s*2.7,y,front-.3,0xffe7ae);
  // The gable between the towers.
  for(let i=0;i<=16;i++)for(const s of [-1,1])lamp(s*3.9*(1-i/16),20.8+i/16*6.4,front-.3,0xffdf9a);
  const strings=new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3)).setAttribute('color',new THREE.Float32BufferAttribute(colors,3)),
    new THREE.PointsMaterial({vertexColors:true,size:2.1,sizeAttenuation:false,transparent:true,depthWrite:false}));
  strings.name='Lampu gereja';

  const glass=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  const panes=[],tints=[0xffb347,0xff7a45,0x5fa8ff,0xffd873,0xd55f8f];
  const tinted=(geo,hex)=>{
    c.setHex(hex);
    const n=geo.attributes.position.count,v=new Float32Array(3*n);
    for(let i=0;i<n;i++)v.set([c.r,c.g,c.b],3*i);
    const mesh=new THREE.Mesh(geo.setAttribute('color',new THREE.BufferAttribute(v,3)),glass);
    panes.push(mesh);holder.add(mesh);
  };
  // Pointed windows in rows of coloured panes.
  const lancet=(x,y0,y1,w)=>{
    for(let r=0;r<6;r++)for(let s=0;s<2;s++){
      const a=y0+(y1-y0)*r/6,b=y0+(y1-y0)*(r+.88)/6,top=r===5?.45:1;
      const e=s?1:-1,shape=new THREE.Shape([new THREE.Vector2(x+e*.06,a),new THREE.Vector2(x+e*w/2*(r===5?.8:1),a),new THREE.Vector2(x+e*w/2*top*(r===5?.4:1),b),new THREE.Vector2(x+e*.06,b)]);
      tinted(new THREE.ShapeGeometry(shape).translate(0,0,front+.12),tints[(r+s*2+Math.round(Math.abs(x)))%5]);
    }
  };
  for(const x of towers){lancet(x,13.3,18.2,1.9);lancet(x,21.5,27.4,2.5);}
  for(let i=0;i<12;i++){
    tinted(new THREE.RingGeometry(1,2.7,3,1,i*pi/6+.05,pi/6-.1).translate(0,15.1,front-.25),tints[i%5]);
  }
  // The open door.
  const door=new THREE.Shape([[-2,1.95],[2,1.95],[2,7],[1.3,8.3],[0,9.1],[-1.3,8.3],[-2,7]].map(p=>new THREE.Vector2(...p)));
  tinted(new THREE.ShapeGeometry(door).translate(0,0,front-.6),0xffe3a6);
  tinted(new THREE.CircleGeometry(.8,16).translate(0,15.1,front-.25),0xffe9a8);

  const glow=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const shade=(geo,hex,level)=>{
    const p=geo.attributes.position,v=[];
    for(let i=0;i<p.count;i++){c.setHex(hex).multiplyScalar(Math.max(0,level(p.getX(i),p.getY(i),p.getZ(i))));v.push(c.r,c.g,c.b);}
    return new THREE.Mesh(geo.setAttribute('color',new THREE.Float32BufferAttribute(v,3)),glow);
  };
  for(const x of towers){
    const shaft=shade(new THREE.BoxGeometry(8.7,28,8,1,8,1).translate(0,15.4,0),0xffb765,(a,y)=>.42-.32*y/30);
    shaft.position.set(x,0,front-3.8);
    const spire=shade(new THREE.ConeGeometry(3.2,29,8,4,true).translate(0,45.5,0),0xffe0b0,(a,y)=>.3-.2*(y-31)/29);
    spire.position.set(x,0,-12);
    holder.add(shaft,spire);
  }
  holder.add(strings);
  const pool=(x,z,w,d,hex,level)=>{
    const mesh=shade(new THREE.PlaneGeometry(w,d,20,20).rotateX(-pi/2),hex,(a,y,b)=>level*Math.max(0,1-(2*a/w)**2-(2*b/d)**2));
    mesh.position.set(x,.1,z);
    all.add(mesh);
  };
  pool(0,2,30,24,0xffa95a,.4);pool(tree.x,tree.z,19,19,0xffb866,.45);pool(tent.x,tent.z,28,24,0xffbd74,.45);
  all.add(holder);
  return {group:all,update(night,scale){
    all.visible=night>.02;
    holder.scale.y=scale;holder.position.y=-site.base*scale;
    strings.material.opacity=glass.opacity=night;
    glow.color.setScalar(night);
  }};
}

// The bells: six strokes, then "Malam Kudus" (Gruber, 1818) as a carillon.
// Pairs of a semitone above C and a length in beats.
const opening=[[14,2],[14,1],[11,3],[12,2],[12,1],[7,3]];
const middle=[[9,2],[9,1],[12,1.5],[11,.5],[9,1],[7,1.5],[9,.5],[7,1],[4,3]];
const phrase=[[7,1.5],[9,.5],[7,1],[4,3]];
export const carol=[...phrase,...phrase,...opening,...middle,...middle,
  [14,2],[14,1],[17,1.5],[14,.5],[11,1],[12,3],[16,3],[12,1],[7,1],[4,1],[7,1.5],[5,.5],[2,1],[0,6]];
const BEAT=.62;
const score=[];
let length=0;
for(let i=0;i<6;i++){score.push([length,0]);length+=2.6;}
length+=1.2;
for(const [pitch,beats] of carol){score.push([length,523.25*2**(pitch/12)]);length+=beats*BEAT;}
length+=5;
export const roundLength=length;
// Returns the notes that began since the last call: 0 for a stroke of the big
// bell, otherwise the pitch in hertz. After a pause it does not catch up.
export function bells(){
  let last;
  return t=>{
    const at=t%length,index=score.findLastIndex(n=>n[0]<=at),key=Math.floor(t/length)*score.length+index;
    const hit=last!==undefined&&key!==last;
    last=key;
    return hit?score[index][1]:undefined;
  };
}
