import * as THREE from 'three';

// A tile of periodic value noise, generated once. Mipmaps keep the thin
// edges stable at the horizon and when zooming out over the whole region.
function cloudTexture(){
  const size=512,field=new Float32Array(size*size);
  let seed=319;
  for(let cells=8,weight=1;cells<=256;cells*=2,weight*=.56){
    const grid=new Float32Array(cells*cells);
    for(let i=0;i<grid.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      grid[i]=seed/4294967296-.5;
    }
    const mask=cells-1;
    for(let y=0;y<size;y++){
      const v=y*cells/size,j=Math.floor(v),a=j*cells,b=((j+1)&mask)*cells;
      const dy=v-j,t=dy*dy*(3-2*dy);
      for(let x=0;x<size;x++){
        const u=x*cells/size,i=Math.floor(u),next=(i+1)&mask;
        const dx=u-i,s=dx*dx*(3-2*dx);
        const top=grid[a+i]*(1-s)+grid[a+next]*s;
        const bottom=grid[b+i]*(1-s)+grid[b+next]*s;
        field[y*size+x]+=weight*(top*(1-t)+bottom*t);
      }
    }
  }
  const data=new Uint8Array(field.length);
  for(let i=0;i<field.length;i++)data[i]=Math.max(0,Math.min(255,128+field[i]*147));
  const texture=new THREE.DataTexture(data,size,size,THREE.RedFormat);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.magFilter=THREE.LinearFilter;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  texture.needsUpdate=true;
  return texture;
}

// The dome and the aerial layer sample the same wind-driven cloud field.
export const cloudShader=/* glsl */`
uniform sampler2D uCloudMap;
uniform float uCover, uDrift, uStorm, uFlash;
vec4 cloudAt(vec2 uv, float overhead){
  uv-=vec2(1.,.32)*uDrift;
  vec2 detail=uv.yx*3.17+vec2(.31,.57+uDrift*.27);
  float billow=texture2D(uCloudMap,detail).r-.5;
  uv+=billow*vec2(.043,-.028);
  float base=texture2D(uCloudMap,uv).r;
  float thickness=base+.26*billow;
  float edge=mix(.73,.28,uCover)+overhead*.105;
  float alpha=smoothstep(edge-.08,edge+.115,thickness);
  float slope=base-texture2D(uCloudMap,uv+uSunDir.xz*.022).r;
  float light=clamp(.78+1.55*slope+.6*billow-(thickness-edge)*.95,0.,1.);
  vec3 shade=mix(vec3(.26,.34,.45),vec3(.026,.034,.069),uNight);
  vec3 bright=mix(vec3(1.,.98,.95)*uSunCol,vec3(.095,.12,.19),uNight);
  bright+=vec3(.33,.082,.018)*4.*uNight*(1.-uNight);
  vec3 color=mix(shade,bright,light);
  color*=1.-.38*uWet-.27*uStorm;
  color+=vec3(.26,.3,.42)*uFlash*(.35+.65*light);
  return vec4(color,alpha);
}
`;

export function cloudLayer(lighting){
  const uniforms={...lighting,uCover:{value:0},uDrift:{value:0},uStorm:{value:0},
    uCloudMap:{value:cloudTexture()},uOpacity:{value:0}};
  const material=new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:/* glsl */`
      uniform vec2 uShift;
      varying vec2 vCloudUV;
      varying vec4 vClip;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        vCloudUV=(world.xz+uShift)/2400.;
        gl_Position=vClip=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:/* glsl */`
      uniform vec3 uSunDir, uSunCol;
      uniform float uNight, uWet, uOpacity;
      varying vec2 vCloudUV;
      varying vec4 vClip;
      ${cloudShader}
      void main(){
        vec4 cloud=cloudAt(vCloudUV,1.);
        // Keep the point of interest readable under a cloud bank.
        float radius=length(vClip.xy/vClip.w);
        cloud.a*=uOpacity*mix(.06,1.,smoothstep(.22,1.,radius));
        gl_FragColor=cloud;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const layer=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),material);
  layer.frustumCulled=false;
  layer.visible=false;
  return {layer,uniforms,update(camera,height,cover,storm,dt){
    uniforms.uCover.value=cover;
    uniforms.uStorm.value=Number(storm);
    uniforms.uDrift.value+=dt*lighting.uWind.value*.003;
    const fade=THREE.MathUtils.smoothstep(camera.position.y,800,1550)*
      (1-THREE.MathUtils.smoothstep(height,8000,32000));
    layer.visible=cover>0&&fade>0;
    if(!layer.visible)return;
    uniforms.uOpacity.value=fade*(.23+.4*cover);
    layer.position.set(camera.position.x,620,camera.position.z);
    layer.scale.setScalar(camera.far*2);
  }};
}
