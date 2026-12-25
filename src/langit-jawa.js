import * as THREE from 'three';
import { liftAt } from './relief.js';
import { points, skyOf } from './jawa-live.js';

// Seen from high up, every part of the island has the clouds and the rain of its
// own forecast, and earthquakes show as calm rings.
const LON=106.83514670871315,LAT=-6.181184035345233,KX=110672.82753326274,KY=110540;
export const sceneOf=(lat,lon)=>[(lon-LON)*KX,-(lat-LAT)*KY];
const WEST=104.4,EAST=115.4,SOUTH=-9.4,NORTH=-5,W=66,H=27;

// Every cell of the grid takes the points near it, closer ones more.
let shares;
export function paintSky(rows,time,out=new Uint8Array(W*H*4)) {
  if(!shares){
    shares=new Float32Array(W*H*points.length);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const lon=WEST+(i+.5)/W*(EAST-WEST),lat=SOUTH+(j+.5)/H*(NORTH-SOUTH),row=points.map(p=>1/(.02+(p[1]-lat)**2+(p[2]-lon)**2)**1.6);
      const sum=row.reduce((a,b)=>a+b);
      row.forEach((v,k)=>{shares[(j*W+i)*points.length+k]=v/sum;});
    }
  }
  const sky=rows.map(row=>skyOf(row,time));
  for(let c=0;c<W*H;c++)for(let k=0;k<3;k++){
    let v=0;
    for(let p=0;p<points.length;p++)v+=shares[c*points.length+p]*sky[p][k];
    out[c*4+k]=Math.round(v*255);
  }
  return out;
}

export function islandSky(world,uniforms,calm=false) {
  const map=new THREE.DataTexture(new Uint8Array(W*H*4),W,H);
  map.magFilter=map.minFilter=THREE.LinearFilter;
  const own={uSky:{value:map},uShow:{value:0},uSlide:{value:0},uPixel:{value:1}};
  const material=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{...uniforms,...own},
    vertexShader:'varying vec2 vUv,vPlace;void main(){vUv=uv;vPlace=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    // Banks of cloud from the noise of the usual clouds, turned and bent so that
    // its grid does not show, with the cover and the rain of each place.
    fragmentShader:`uniform vec3 uSunCol;uniform float uNight,uDrift,uShow,uSlide,uPixel;uniform sampler2D uSky,uCloudMap;varying vec2 vUv,vPlace;
      float bank(vec2 p){
        p+=.05*vec2(texture2D(uCloudMap,p*.9+.3).r,texture2D(uCloudMap,p.yx*.9+.7).r);
        return .5*texture2D(uCloudMap,p).r+.32*texture2D(uCloudMap,mat2(.6,.8,-.8,.6)*p*2.1+.4).r+.18*texture2D(uCloudMap,mat2(.8,-.6,.6,.8)*p*5.3).r;
      }
      void main(){
        vec4 sky=texture2D(uSky,vUv);
        vec2 p=mat2(.8,.6,-.6,.8)*vPlace/230000.+vec2(.4,.1)*uDrift;
        float thick=bank(p),edge=mix(.7,.46,sky.r)-.05*sky.g;
        float cloud=smoothstep(edge-.02,edge+.13,thick)*smoothstep(.05,.3,sky.r);
        float light=clamp(.8+3.2*(thick-bank(p+vec2(-.01,.012))),.35,1.1);
        vec3 pale=mix(vec3(.93,.95,.96)*mix(vec3(1.),uSunCol,.5),vec3(.17,.21,.31),uNight);
        vec3 color=pale*light*(1.-.5*sky.g-.2*sky.b);
        vec2 rim=smoothstep(vec2(0.),vec2(.14,.24),vUv)*smoothstep(vec2(0.),vec2(.14,.24),1.-vUv);
        // Fine slanted lines of rain that run down the screen.
        vec2 at=gl_FragCoord.xy/uPixel;at.x+=at.y*.22;
        float lane=floor(at.x/7.),run=fract(at.y/30.+uSlide+fract(sin(lane*12.9898)*43758.5453));
        float drop=step(fract(at.x/7.),.2)*smoothstep(.5,.62,run)*(1.-smoothstep(.85,1.,run))*smoothstep(.3,.6,sky.g)*cloud;
        color=mix(color,mix(vec3(.38,.55,.72),vec3(.45,.56,.72),uNight),drop*.8);
        gl_FragColor=vec4(color,max(cloud*(.42+.2*sky.g),drop*.75)*uShow*rim.x*rim.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  const [x0,z0]=sceneOf(NORTH,WEST),[x1,z1]=sceneOf(SOUTH,EAST);
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),material);
  mesh.position.set((x0+x1)/2,2500,(z0+z1)/2);
  mesh.name='Cuaca se-Jawa';mesh.renderOrder=34;mesh.visible=false;mesh.frustumCulled=false;
  world.add(mesh);
  let stamp=-1,seen=null;
  return {update(dt,{rows,time,height,pixel,on}) {
    const show=on&&rows ? THREE.MathUtils.smoothstep(height,14000,26000) : 0;
    mesh.visible=show>0;
    own.uShow.value=show*.95;
    if(!show)return show;
    const now=Math.floor(time/6e5);
    if(now!==stamp||rows!==seen){stamp=now;seen=rows;paintSky(rows,time,map.image.data);map.needsUpdate=true;}
    own.uPixel.value=pixel;
    if(!calm)own.uSlide.value=(own.uSlide.value+dt*.9)%1000;
    return show;
  }};
}

// Up to a dozen rings, as wide on the screen as the earthquake was strong.
const MANY=12;
export function quakeRings(world,calm=false) {
  const own={uBeat:{value:calm?.45:0}};
  const material=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:own,
    vertexShader:'attribute vec4 tint;varying vec2 vAt;varying vec4 vTint;void main(){vAt=uv*2.-1.;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:`uniform float uBeat;varying vec2 vAt;varying vec4 vTint;
      void main(){
        float r=length(vAt),w=fwidth(r)*1.2,a=1.-smoothstep(.1-w,.1+w,r);
        float rim=(1.-smoothstep(.03-w,.03+w,abs(r-.1)))*.95;
        for(int i=0;i<3;i++){float t=fract(uBeat+float(i)/3.);a=max(a,(1.-smoothstep(.012,.012+w*1.5,abs(r-.12-t*.84)))*(1.-t)*.85);}
        vec3 color=mix(vTint.rgb,vec3(1.),rim);
        gl_FragColor=vec4(color,max(a,rim)*vTint.a);
        #include <colorspace_fragment>
      }`});
  const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),material,MANY),tint=new Float32Array(MANY*4);
  mesh.geometry.setAttribute('tint',new THREE.InstancedBufferAttribute(tint,4));
  mesh.name='Gempa';mesh.renderOrder=44;mesh.frustumCulled=false;mesh.visible=false;mesh.count=0;
  world.add(mesh);
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3(),color=new THREE.Color();
  return {update(dt,{quakes,now,height,on}) {
    mesh.visible=!!(on&&quakes?.length&&height>5000);
    if(!mesh.visible)return;
    if(!calm)own.uBeat.value=(own.uBeat.value+Math.min(dt,.1)*.22)%1;
    mesh.count=Math.min(MANY,quakes.length);
    for(let i=0;i<mesh.count;i++){
      const q=quakes[i],[x,z]=sceneOf(q.lat,q.lon),r=height*(.026+.013*Math.max(0,q.mag-2));
      mesh.setMatrixAt(i,matrix.makeTranslation(x,liftAt(x,z)+4,z).scale(scale.set(r,1,r)));
      color.set(q.mag>=5?'#d9662b':q.mag>=4?'#d99a1f':'#16818c');
      // Older ones fade within two weeks.
      tint.set([color.r,color.g,color.b,Math.max(.65,1-(now-q.time)/864e5/22)],i*4);
    }
    mesh.instanceMatrix.needsUpdate=mesh.geometry.attributes.tint.needsUpdate=true;
  }};
}
