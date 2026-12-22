import { cropFrame, credit } from './photo.js';
import { view } from './view-size.js';
import { mp4 } from './mp4.js';

// MP4 opens everywhere, so prefer it. Firefox only writes WebM.
const types=['video/mp4;codecs=avc1.64002A','video/mp4;codecs=avc1.4D0028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
const withSound=t=>t.includes('codecs=')?t+(t.startsWith('video/mp4')?',mp4a.40.2':',opus'):t;
export function videoType(sound,supported=t=>MediaRecorder.isTypeSupported(t)){
  return (sound?types.map(withSound):types).find(supported)??'';
}
export const canRecord=()=>typeof MediaRecorder==='function'&&!!HTMLCanvasElement.prototype.captureStream&&!!videoType(false);

const codecs=['avc1.64002A','avc1.640028','avc1.4D002A','avc1.42002A'];
export const canRender=()=>typeof VideoEncoder==='function'&&typeof VideoFrame==='function';
async function encoding(width,height,fps){
  for(const codec of codecs){
    const config={codec,width,height,framerate:fps,bitrate:Math.round(Math.max(4e6,width*height*fps*.2)),avc:{format:'avc'}};
    try{if((await VideoEncoder.isConfigSupported(config)).supported)return config;}catch{}
  }
  return null;
}

// Encoders want even sides. Full HD is enough for sharing.
export function videoSize(width,height){
  const k=Math.min(1,1920/Math.max(width,height));
  return [width,height].map(v=>Math.max(2,Math.round(v*k/2)*2));
}

// Copy the map to a canvas of the chosen shape. Panels and labels are page
// elements, so they never end up in the video.
function picture(source,shape,width,height){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  Object.assign(canvas,{width,height});
  return {canvas,draw(){
    const f=cropFrame(view.w,view.h,shape),k=source.width/view.w;
    ctx.drawImage(source,f.x*k,f.y*k,f.w*k,f.h*k,0,0,width,height);
    credit(ctx,width,height);
  }};
}

// How much finer than the page the map must be drawn for a Full HD video.
export function renderScale(width,height,ratio,phone){
  const f=cropFrame(width,height,ratio||width/height);
  return Math.min(1920/Math.max(f.w,f.h),1080/Math.min(f.w,f.h),4,Math.sqrt((phone?4e6:9e6)/(width*height)));
}

// Encode one finished picture at a time. The video runs at its own pace, no
// matter how long each picture takes to draw.
export async function createRenderer(source,ratio,fps,phone){
  const shape=ratio||view.w/view.h,scale=renderScale(view.w,view.h,ratio,phone),f=cropFrame(view.w,view.h,shape);
  const [width,height]=videoSize(f.w*scale,f.h*scale);
  const config=await encoding(width,height,fps);
  if(!config)return null;
  const {canvas,draw}=picture(source,shape,width,height);
  const frames=[];
  let count=0,failure=null,description=null;
  const encoder=new VideoEncoder({
    output(chunk,meta){
      const data=new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      const d=meta?.decoderConfig?.description;
      if(d)description=ArrayBuffer.isView(d)?new Uint8Array(d.buffer,d.byteOffset,d.byteLength):new Uint8Array(d);
      frames.push({data,key:chunk.type==='key',shown:Math.round(chunk.timestamp*fps/1e6)});
    },
    error(e){failure=e;}
  });
  encoder.configure(config);
  return {
    width,height,scale,fps,
    get seconds(){return count/fps;},
    get failed(){return !!failure;},
    // The encoder is behind. Drawing more now would only fill the memory.
    get full(){return encoder.encodeQueueSize>4;},
    frame(){
      if(failure)return;
      draw();
      const frame=new VideoFrame(canvas,{timestamp:Math.round(count*1e6/fps),duration:Math.round(1e6/fps)});
      encoder.encode(frame,{keyFrame:count%(fps*2)===0});
      frame.close();
      count++;
    },
    async stop(){
      if(!failure)await encoder.flush();
      if(encoder.state!=='closed')encoder.close();
      if(failure||!frames.length||!description)throw failure??Error('Video kosong');
      return new Blob(mp4({frames,width,height,fps,config:description}),{type:'video/mp4'});
    }
  };
}

// Record the canvas live, at the pace of the screen.
export function createRecorder(source,ratio,sound){
  const shape=ratio||view.w/view.h,first=cropFrame(view.w,view.h,shape),scale=source.width/view.w;
  const {canvas,draw}=picture(source,shape,...videoSize(first.w*scale,first.h*scale));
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
      draw();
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
