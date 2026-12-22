// Choose how to encode a rendered video. Browsers hand H.264 to whatever the
// system offers, and some of those encoders ignore the bitrate they are given.
// So encode a short, busy clip first and look at what comes back.
const codecs=['avc1.64002A','avc1.640028','avc1.4D002A','avc1.42002A'];
// Firefox on Windows sets no peak for a variable bitrate, so constant is first.
const ways=[{bitrateMode:'constant'},{bitrateMode:'constant',hardwareAcceleration:'prefer-software'},
  {bitrateMode:'variable'},{bitrateMode:'variable',hardwareAcceleration:'prefer-software'}];
// Starved encoders reach about 26 decibels here, healthy ones 32 or more.
export const clear=30;

// Leaves, roofs and roads are full of detail. Twice the frames need less than
// twice the bits, because neighbours are more alike.
export const bitrateFor=(width,height,fps)=>Math.round(Math.max(6e6,width*height*14*Math.sqrt(fps/30)));

// The first setting that is clear enough, or else the best one.
export async function choose(list,measure){
  let best=null;
  for(const config of list){
    const quality=await measure(config);
    if(quality>=clear)return {config,quality};
    if(quality>(best?.quality??0))best={config,quality};
  }
  return best;
}

// Likeness of two pictures in decibels. Only brightness counts, after fitting
// its scale, since browsers differ in how they turn video back into RGB.
export function likeness(a,b){
  let n=0,A=0,B=0,AA=0,AB=0,BB=0;
  for(let i=0;i<a.length;i+=4){
    const u=.3*a[i]+.59*a[i+1]+.11*a[i+2],v=.3*b[i]+.59*b[i+1]+.11*b[i+2];
    n++;A+=u;B+=v;AA+=u*u;AB+=u*v;BB+=v*v;
  }
  const spread=n*AA-A*A,shared=n*AB-A*B;
  const error=(BB-B*B/n-(spread?shared*shared/spread/n:0))/n;
  return 10*Math.log10(65025/Math.max(error,1e-3));
}

// A flight over something like treetops.
function scenery(width,height){
  const leaves=document.createElement('canvas'),canvas=document.createElement('canvas');
  leaves.width=leaves.height=1024;
  Object.assign(canvas,{width,height});
  const l=leaves.getContext('2d'),ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
  let seed=1;
  const random=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<40000;i++){
    l.fillStyle='hsl('+(80+random()*50)+','+(30+random()*30)+'%,'+(12+random()*35)+'%)';
    l.fillRect(random()*1024,random()*1024,2+random()*7,2+random()*7);
  }
  const pattern=ctx.createPattern(leaves,'repeat');
  return {canvas,draw(n){
    const zoom=1.6-n*.011;
    ctx.setTransform(zoom,0,0,zoom,width/2,height/2);
    ctx.rotate(n*.006);
    ctx.fillStyle=pattern;
    ctx.fillRect(-width,-height*2,width*2,height*4);
    ctx.resetTransform();
    // Trees shimmer as they move, which an encoder can't predict.
    seed=n*7919+1;
    for(let i=width*height/650;i>0;i--){
      ctx.fillStyle='hsl('+(80+random()*50)+',40%,'+(12+random()*35)+'%)';
      ctx.fillRect(random()*width,random()*height,2+random()*6,2+random()*6);
    }
  },pixels:()=>ctx.getImageData(0,0,width,height).data};
}

const length=30;
async function trial(config,scene){
  const chunks=[];
  let description=null,failure=null;
  const encoder=new VideoEncoder({output(chunk,meta){chunks.push(chunk);if(meta?.decoderConfig)description=meta.decoderConfig;},error(e){failure=e;}});
  try{
    encoder.configure(config);
    for(let i=0;i<length&&!failure;i++){
      scene.draw(i);
      const frame=new VideoFrame(scene.canvas,{timestamp:Math.round(i*1e6/config.framerate),duration:Math.round(1e6/config.framerate)});
      encoder.encode(frame,{keyFrame:!i});
      frame.close();
      while(encoder.encodeQueueSize>4&&!failure)await new Promise(done=>setTimeout(done,4));
    }
    await encoder.flush();
  }catch(e){failure??=e;}
  finally{if(encoder.state!=='closed')encoder.close();}
  if(failure||!chunks.length||!description)return 0;
  // It works, but this browser can't show how well.
  if(typeof VideoDecoder!=='function')return clear;
  const canvas=document.createElement('canvas');
  Object.assign(canvas,{width:config.width,height:config.height});
  const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
  let shown=0;
  const decoder=new VideoDecoder({output(frame){
    ctx.drawImage(frame,0,0,canvas.width,canvas.height);
    shown++;
    frame.close();
  },error(){}});
  try{
    decoder.configure(description);
    for(const chunk of chunks)decoder.decode(chunk);
    await decoder.flush();
  }catch{return clear;}
  finally{if(decoder.state!=='closed')decoder.close();}
  scene.draw(length-1);
  return shown===length?likeness(ctx.getImageData(0,0,canvas.width,canvas.height).data,scene.pixels()):0;
}

const known=new Map();
export async function encoding(width,height,fps){
  const key=[width,height,fps].join();
  if(known.has(key))return known.get(key);
  const list=[];
  for(const way of ways)for(const codec of codecs){
    const config={codec,width,height,framerate:fps,bitrate:bitrateFor(width,height,fps),avc:{format:'avc'},...way};
    try{if((await VideoEncoder.isConfigSupported(config)).supported){list.push(config);break;}}catch{}
  }
  if(!list.length)return null;
  const scene=scenery(width,height),found=await choose(list,config=>trial(config,scene));
  if(found)known.set(key,found);
  return found;
}
