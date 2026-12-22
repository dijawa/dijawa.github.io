import { cropFrame, credit } from './photo.js';
import { view } from './view-size.js';

// MP4 opens everywhere, so prefer it. Firefox only writes WebM.
const types=['video/mp4;codecs=avc1.64002A','video/mp4;codecs=avc1.4D0028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
const withSound=t=>t.includes('codecs=')?t+(t.startsWith('video/mp4')?',mp4a.40.2':',opus'):t;
export function videoType(sound,supported=t=>MediaRecorder.isTypeSupported(t)){
  return (sound?types.map(withSound):types).find(supported)??'';
}
export const canRecord=()=>typeof MediaRecorder==='function'&&!!HTMLCanvasElement.prototype.captureStream&&!!videoType(false);

// Encoders want even sides. Full HD is enough for sharing.
export function videoSize(width,height){
  const k=Math.min(1,1920/Math.max(width,height));
  return [width,height].map(v=>Math.max(2,Math.round(v*k/2)*2));
}

// Copy the map frame by frame to a canvas of the chosen shape and record that.
// Panels and labels are page elements, so they never end up in the video.
export function createRecorder(source,ratio,sound){
  const shape=ratio||view.w/view.h,canvas=document.createElement('canvas');
  const first=cropFrame(view.w,view.h,shape),scale=source.width/view.w;
  [canvas.width,canvas.height]=videoSize(first.w*scale,first.h*scale);
  const ctx=canvas.getContext('2d',{alpha:false});
  const stream=canvas.captureStream(30);
  if(sound)stream.addTrack(sound.track);
  const type=videoType(!!sound)||videoType(false);
  const recorder=new MediaRecorder(stream,{mimeType:type,audioBitsPerSecond:128000,
    videoBitsPerSecond:Math.round(Math.max(5e6,canvas.width*canvas.height*6))});
  const chunks=[];
  let failure=null,last=0,seconds=0;
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onerror=e=>{failure=e.error??Error('Perekam berhenti');};
  // A hidden tab draws nothing. Leave that time out of the video.
  const hide=()=>{
    if(document.hidden&&recorder.state==='recording')recorder.pause();
    else if(!document.hidden&&recorder.state==='paused'){last=performance.now();recorder.resume();}
  };
  document.addEventListener('visibilitychange',hide);
  return {
    width:canvas.width,height:canvas.height,
    // Real time, which is longer than the tour on a machine that falls behind.
    get seconds(){return seconds;},
    // Call right after drawing: the browser clears the WebGL canvas later.
    frame(){
      const f=cropFrame(view.w,view.h,shape),k=source.width/view.w;
      ctx.drawImage(source,f.x*k,f.y*k,f.w*k,f.h*k,0,0,canvas.width,canvas.height);
      credit(ctx,canvas.width,canvas.height);
      const now=performance.now();
      if(recorder.state==='recording')seconds+=(now-last)/1000;
      last=now;
      if(recorder.state==='inactive'&&!failure)recorder.start(1000);
    },
    stop:()=>new Promise((resolve,reject)=>{
      const end=()=>{
        document.removeEventListener('visibilitychange',hide);
        for(const track of stream.getTracks())track.stop();
        sound?.stop();
        const plain=type.split(';')[0];
        if(failure||!chunks.length)reject(failure??Error('Video kosong'));
        else resolve(new Blob(chunks,{type:plain}));
      };
      if(recorder.state==='inactive')return end();
      recorder.onstop=end;
      recorder.stop();
    })
  };
}
