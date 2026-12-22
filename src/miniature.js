import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FinishShader } from './shaders.js';

// One colour and depth target, then a single pass to the screen. Night bloom
// is only allocated outside power saving mode.
export function createFinish(renderer,eco){
  const size=renderer.getDrawingBufferSize(new THREE.Vector2());
  const target=new THREE.WebGLRenderTarget(size.x,size.y,{type:THREE.HalfFloatType,stencilBuffer:true});
  target.depthTexture=new THREE.DepthTexture(size.x,size.y,THREE.UnsignedInt248Type);
  target.depthTexture.format=THREE.DepthStencilFormat;
  const bloom=eco?null:new UnrealBloomPass(new THREE.Vector2(size.x/2,size.y/2),.4,.35,.92);
  bloom?.setSize(size.x,size.y);
  const material=new THREE.ShaderMaterial({...FinishShader,uniforms:THREE.UniformsUtils.clone(FinishShader.uniforms),
    defines:{TAPS:eco?10:24,CREASES:eco?2:4},depthTest:false,depthWrite:false});
  const quad=new FullScreenQuad(material),u=material.uniforms;
  u.tDiffuse.value=target.texture; u.tDepth.value=target.depthTexture;
  return {
    target,uniforms:u,
    resize(){
      renderer.getDrawingBufferSize(size);
      target.setSize(size.x,size.y);
      bloom?.setSize(size.x,size.y);
    },
    draw(camera,focus,height,night,amount,blur=1){
      if(bloom&&night>.05){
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
      target.depthTexture.dispose(); target.dispose(); bloom?.dispose(); material.dispose(); quad.dispose();
    }
  };
}
