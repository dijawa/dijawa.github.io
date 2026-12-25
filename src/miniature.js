import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FinishShader } from './shaders.js';

// Both looks of the finish: a model under a lens, or the city as the eye sees it.
const CREASES={model:4,real:10};

// Straight copy of finished pixels.
const CopyShader={
  uniforms:{tDiffuse:{value:null}},
  vertexShader:'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader:'uniform sampler2D tDiffuse;\nvoid main(){ gl_FragColor = texelFetch(tDiffuse, ivec2(gl_FragCoord.xy), 0); }'
};

// A smoothed canvas keeps four samples per pixel in memory even while it only
// receives the finished picture. The canvas is therefore plain, and views
// without the lens effect get their smooth edges from this target instead.
function createDirect(renderer){
  const target=new THREE.WebGLRenderTarget(1,1,{samples:4,stencilBuffer:true,colorSpace:THREE.SRGBColorSpace,
    minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
  // The samples and the picture must share one format.
  target.texture.internalFormat='RGBA8';
  // Three.js then applies the tone mapping and colours of the screen itself.
  target.isXRRenderTarget=true;
  const material=new THREE.ShaderMaterial({...CopyShader,uniforms:{tDiffuse:{value:target.texture}},
    depthTest:false,depthWrite:false});
  const quad=new FullScreenQuad(material),size=new THREE.Vector2();
  return {
    target,
    begin(){
      renderer.getDrawingBufferSize(size);
      target.setSize(size.x,size.y);
      renderer.setRenderTarget(target);
    },
    end(){
      renderer.setRenderTarget(null);
      quad.render(renderer);
    },
    release(){target.dispose();},
    dispose(){target.dispose();material.dispose();quad.dispose();}
  };
}

// One colour and depth target, then a single pass to the screen. Night bloom
// is only allocated outside power saving mode, and only kept while it shows.
export function createFinish(renderer,eco){
  const size=renderer.getDrawingBufferSize(new THREE.Vector2());
  const target=new THREE.WebGLRenderTarget(size.x,size.y,{type:THREE.HalfFloatType,stencilBuffer:true});
  target.depthTexture=new THREE.DepthTexture(size.x,size.y,THREE.UnsignedInt248Type);
  target.depthTexture.format=THREE.DepthStencilFormat;
  const bloom=eco?null:new UnrealBloomPass(new THREE.Vector2(size.x/2,size.y/2),.4,.35,.92);
  bloom?.setSize(size.x,size.y);
  const material=new THREE.ShaderMaterial({...FinishShader,uniforms:THREE.UniformsUtils.clone(FinishShader.uniforms),
    defines:{TAPS:eco?10:24,CREASES:eco?2:CREASES.model},depthTest:false,depthWrite:false});
  const quad=new FullScreenQuad(material),u=material.uniforms;
  const direct=createDirect(renderer);
  let glowing=false,plain=false,real=false;
  u.tDiffuse.value=target.texture; u.tDepth.value=target.depthTexture;
  return {
    target,uniforms:u,
    resize(){
      renderer.getDrawingBufferSize(size);
      target.setSize(size.x,size.y);
      bloom?.setSize(size.x,size.y);
    },
    // Without the blur the edges have to be smooth themselves. Packed floats keep
    // four samples as small as those of the plain picture.
    look(wanted){
      if(eco||real===wanted)return;
      real=wanted;
      target.dispose();
      target.samples=real?4:0;
      target.texture.type=real?THREE.UnsignedInt101111Type:THREE.HalfFloatType;
      target.texture.format=real?THREE.RGBFormat:THREE.RGBAFormat;
      material.defines.CREASES=real?CREASES.real:CREASES.model;
      material.needsUpdate=true;
      u.uReal.value=real?1:0;
    },
    // The scene without the lens effect. Only one of the two targets is kept.
    drawPlain(scene,camera){
      if(!plain){
        plain=true;
        target.dispose();
        if(glowing){bloom.dispose();glowing=false;}
      }
      direct.begin();
      renderer.render(scene,camera);
      direct.end();
    },
    draw(camera,focus,height,night,amount,blur=1){
      if(plain){plain=false;direct.release();}
      if(glowing&&night<=.05){bloom.dispose();glowing=false;}
      if(bloom&&night>.05){
        glowing=true;
        bloom.strength=.5*night;
        bloom.render(renderer,null,target,0,false);
      }
      u.uRes.value.copy(size);
      u.uRange.value.set(camera.near,camera.far);
      u.uOrtho.value=camera.isOrthographicCamera?1:0;
      u.uFocus.value=focus; u.uView.value=height;
      u.uNight.value=night; u.uAmt.value=amount; u.uBlur.value=blur;
      renderer.setRenderTarget(null);
      quad.render(renderer);
    },
    dispose(){
      target.depthTexture.dispose(); target.dispose(); bloom?.dispose(); material.dispose(); quad.dispose(); direct.dispose();
    }
  };
}
