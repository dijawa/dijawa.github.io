import * as THREE from 'three';
import routes from './mudik-routes.json' with { type: 'json' };
import { exodus, contraflow, NORMAL, PACKED, CLOSED } from './lebaran.js';

// The exodus on the whole island: which roads are full, where the toll road is
// one-way, and the lines on the map seen from far away. All of it is made up
// from the hour and the distance, none of it is live traffic information.
export const ways=routes.map(({steps,...way})=>{
  const p=new Float64Array(steps.length),d=new Float64Array(steps.length/2);
  for(let i=0;i<p.length;i+=2){
    p[i]=steps[i]+(i?p[i-2]:0);p[i+1]=steps[i+1]+(i?p[i-1]:0);
    if(i)d[i/2]=d[i/2-1]+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);
  }
  return {...way,p,d,length:d.at(-1)};
});
export const wayOf=id=>ways.find(w=>w.id===id);

// Segments by squares of 2 km.
const CELL=2048,grid=new Map(),key=(x,n)=>Math.floor(x/CELL)*4096+Math.floor(n/CELL);
ways.forEach((way,w)=>{
  const {p}=way;
  for(let i=2;i<p.length;i+=2){
    const [x0,x1]=[p[i-2],p[i]].sort((a,b)=>a-b),[n0,n1]=[p[i-1],p[i+1]].sort((a,b)=>a-b);
    for(let x=Math.floor((x0-120)/CELL);x<=Math.floor((x1+120)/CELL);x++)
      for(let n=Math.floor((n0-120)/CELL);n<=Math.floor((n1+120)/CELL);n++){
        const k=x*4096+n;
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(w,i);
      }
  }
});
// The way within `reach` metres of a place, how far along it is and where it leads.
export function nearest(x,n,cls,reach=90){
  let best=null,least=reach;
  const list=grid.get(key(x,n))??[];
  for(let k=0;k<list.length;k+=2){
    const way=ways[list[k]],i=list[k+1],{p,d}=way;
    if(way.cls!==cls)continue;
    const dx=p[i]-p[i-2],dn=p[i+1]-p[i-1],l=Math.hypot(dx,dn);
    if(!l)continue;
    const t=Math.min(1,Math.max(0,((x-p[i-2])*dx+(n-p[i-1])*dn)/l**2)),off=Math.hypot(x-p[i-2]-dx*t,n-p[i-1]-dn*t);
    if(off<least){least=off;best={way,at:d[i/2-1]+l*t,dx:dx/l,dn:dn/l,off};}
  }
  return best;
}

// Between Cikampek and Semarang both carriageways lead the same way, as the
// police did in the years before. Kilometres count from Cawang.
export const ONE_WAY=[70000,414650];
export const oneWay=(way,at)=>way.id==='trans'&&at>=ONE_WAY[0]&&at<=ONE_WAY[1];

// Everybody leaves Jakarta before Lebaran, and comes home after it.
const mood=back=>path=>{
  const p=path.axis??path.p,mid=Math.max(2,2*Math.floor(p.length/4)),dir=path.baseDir??path.dir;
  const cls=path.cls,found=cls>1?null:nearest((p[mid]+p[mid-2])/2,(p[mid+1]+p[mid-1])/2,cls);
  if(!found)return cls===0?{flow:NORMAL,flip:false}:exodus(path);
  const dx=(p[mid]-p[mid-2])*dir,dn=(p[mid+1]-p[mid-1])*dir;
  const with_=(dx*found.dx+dn*found.dn)/(Math.hypot(dx,dn)||1)*(back?-1:1);
  // Streets that only cross the way have a flow of their own.
  if(Math.abs(with_)<.6)return {flow:NORMAL,flip:false};
  if(with_>0)return {flow:PACKED,flip:false};
  if(cls===0&&oneWay(found.way,found.at))
    // No ramp may lead against the stream, so those of this side stay shut.
    return path.ramp?{flow:CLOSED,flip:false}:{flow:PACKED,flip:true};
  // The cones of the contraflow stand at Cibitung, see the scene of the rest area.
  const x=(p[0]+p.at(-2))/2;
  return !back&&cls===0&&x>contraflow.from[0]-2000&&x<contraflow.to[0]+2000?exodus(path):{flow:NORMAL,flip:false};
};
export const outward=mood(false), homeward=mood(true);

// How full a way is, from 0 to 1. Waves of departures at dawn and in the evening
// travel along it, and some places jam more easily than others.
const bell=(x,width)=>Math.exp(-((x/width)**2));
const hours=(a,b)=>((a-b)%24+36)%24-12;
const narrow={trans:[[52,14],[70,9],[188,14],[250,16],[414,16],[495,12],[712,12]],merak:[[20,8],[78,9],[95,7]],bandung:[[30,10],[66,6]],
  jogja:[[30,7]],malang:[[40,7]],pantura:[[24,10],[150,18],[205,12],[300,14],[430,12]],ketapang:[[20,8],[100,16],[178,14]]};
// Kilometres from Jakarta to where each way begins.
const starts={merak:12,bandung:70,jogja:487,malang:735,pantura:28,ketapang:846};
export function density(id,km,hour,back=false){
  const far=km+(starts[id]??0),length=wayOf(id).length/1000;
  // Back again, the wave starts in the east and arrives in Jakarta at night.
  const wave=back?hour+(far-850)/62:hour-far/62;
  let load=.37+.34*bell(hours(wave,6),3.4)+.38*bell(hours(wave,20),3.6)-.06*bell(hours(hour,13),2.5);
  for(const [at,width] of narrow[id]??[])load+=.24*bell(km-at,width);
  // Fewer cars are left the further they go.
  load-=.2*(back?0:Math.min(1,far/1000))+(id==='ketapang'?.06:0);
  if(length-km<3&&(id==='merak'||id==='ketapang'))load+=.25;
  return Math.min(1,Math.max(.12,load));
}
// Free, busy, slow, standing still.
export const LEVELS=[[.42,0x3fae6a,'Lancar'],[.6,0xf2c230,'Ramai'],[.76,0xf08a24,'Padat'],[Infinity,0xd8342c,'Tersendat']];
export const levelOf=load=>LEVELS.findIndex(([top])=>load<top);

// ------------------------------------------------------------------- lines
// Ribbons of a constant width on the screen. Dashes run in the direction of the
// stream, faster where the road is free.
export function flowLines(){
  const position=[],side=[],along=[],index=[],spots=[],color=new THREE.Color();
  for(const way of ways){
    const {p,d}=way,start=position.length/3,rows=[];
    for(let i=0;i<p.length;i+=2){
      rows.push([p[i],p[i+1],d[i/2]]);
      if(i+2<p.length){
        const l=d[i/2+1]-d[i/2],k=Math.ceil(l/1500);
        for(let j=1;j<k;j++)rows.push([p[i]+(p[i+2]-p[i])*j/k,p[i+1]+(p[i+3]-p[i+1])*j/k,d[i/2]+l*j/k]);
      }
    }
    rows.forEach(([x,n,at],i)=>{
      const [a,b]=rows[Math.max(0,i-1)],[u,v]=rows[Math.min(rows.length-1,i+1)],l=Math.hypot(u-a,v-b)||1;
      for(const s of [-1,1]){position.push(x,3,-n);side.push(-(v-b)/l*s,-(u-a)/l*s);along.push(at,s);spots.push(way.id,at/1000);}
      if(i)index.push(start+i*2-2,start+i*2-1,start+i*2,start+i*2-1,start+i*2+1,start+i*2);
    });
  }
  const geometry=new THREE.BufferGeometry(),colors=new Float32Array(position.length),speeds=new Float32Array(position.length/3);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
  geometry.setAttribute('side',new THREE.Float32BufferAttribute(side,2));
  geometry.setAttribute('along',new THREE.Float32BufferAttribute(along,2));
  geometry.setAttribute('pace',new THREE.BufferAttribute(speeds,1));
  geometry.setIndex(index);
  const uniforms={uWide:{value:100},uRun:{value:0},uShow:{value:0}};
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false});
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,uniforms);
    s.vertexShader='attribute vec2 side,along;attribute float pace;uniform float uWide;varying vec2 vAlong;varying float vPace;\n'+
      s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz+=side*uWide;vAlong=along;vPace=pace;');
    s.fragmentShader='uniform float uWide,uRun,uShow;varying vec2 vAlong;varying float vPace;\n'+s.fragmentShader.replace('#include <color_fragment>',
      `#include <color_fragment>
      float edge=abs(vAlong.y),dash=fract(vAlong.x/(uWide*11.)-uRun);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),smoothstep(.0,.25,dash)*(1.-step(.34,dash))*(1.-step(.42,edge))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.1,.14),smoothstep(.72,.8,edge));
      diffuseColor.a=uShow;`);
  };
  material.customProgramCacheKey=()=>'arus-mudik';
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name='Arus mudik';mesh.frustumCulled=false;mesh.renderOrder=40;mesh.visible=false;
  mesh.castShadow=mesh.receiveShadow=false;
  let painted;
  function paint(hour,back){
    const stamp=Math.floor(hour*6)+(back?1000:0);
    if(stamp===painted)return;
    painted=stamp;
    for(let i=0;i<spots.length;i+=2){
      const load=density(spots[i],spots[i+1],hour,back);
      color.setHex(LEVELS[levelOf(load)][1]).toArray(colors,i/2*3);
      speeds[i/2]=load;
    }
    geometry.attributes.color.needsUpdate=geometry.attributes.pace.needsUpdate=true;
  }
  return {mesh,
    // `height` metres show on `pixels` of the screen.
    update(dt,{height,pixels,hour,back,on}){
      const show=on?THREE.MathUtils.smoothstep(height,5000,9000):0;
      mesh.visible=show>0;
      if(!show)return false;
      paint(hour,back);
      uniforms.uShow.value=show*.95;
      uniforms.uWide.value=Math.max(24,height/pixels*4.2);
      uniforms.uRun.value=(uniforms.uRun.value+(back?-1:1)*Math.min(dt,.1)*.5)%1;
      return true;
    }
  };
}
