// Use the short edge so rotating a phone doesn't change its rendering profile.
export function phoneProfile(coarse,width,height) {
  return coarse && Math.min(width,height)<=600;
}

export function renderRatio(phone,eco,dpr,width,height) {
  if(!phone)return eco ? 1 : Math.min(1.75,Math.max(1.25,dpr));
  // Supersample small screens without allocating a native 3x framebuffer
  // plus full-size post-processing targets on high-density devices.
  const pixels=eco ? 960000 : 1600000;
  return Math.min(dpr,eco ? 1.8 : 2.5,Math.sqrt(pixels/(width*height)));
}

// Keep the main model and its matching footprint layer together. A small
// margin avoids evicting and decoding the same tile during minor camera drift.
export function nearLandmark(distance,height,resident) {
  return height<(resident?2850:2700) && distance<(resident?680:600);
}

// Milliseconds of loading work in one frame. Slow frames take a larger share,
// otherwise a computer that draws slowly would also load slowly.
export const frameShare=ms=>Math.min(120,Math.max(8,ms*.4));
// While the camera flies or drives, an even pace matters more than speed.
export const ridingShare=4;

// Games keep their pace on a slow graphics card by drawing fewer pixels.
// Returns the share of the resolution to use, a step lower when most of the
// last frames were late.
export function createEase(late=25){
  let share=1,frames=0,slow=0;
  return (ms,riding)=>{
    if(!riding){share=1;frames=slow=0;return share;}
    frames++;
    if(ms>late)slow++;
    if(frames>=50){
      if(slow>30&&share>.6)share=share===1?.8:.64;
      frames=slow=0;
    }
    return share;
  };
}

// Spread heavy work over several frames. Every frame starts jobs until its
// share is used up, and at least one, so that the queue always moves.
export function frameQueue(next=f=>requestAnimationFrame(f),clock=()=>performance.now(),most=frameShare) {
  const jobs=[];
  let last=-Infinity;
  function run(){
    const start=clock(),share=most(Math.min(1000,start-last));
    last=start;
    do jobs.shift()();while(jobs.length && clock()-start<share);
    if(jobs.length)next(run);
  }
  return job=>new Promise((done,fail)=>{
    jobs.push(()=>{try{done(job());}catch(e){fail(e);}});
    if(jobs.length===1){last=clock();next(run);}
  });
}

// Eco mode is capped at 30 fps. Use separate thresholds so the buffer
// doesn't resize back and forth at the boundary. Ignore background pauses.
export function adaptiveQuality(){
  let step=0,elapsed=0,frames=0,fast=0;
  return (ms,enabled)=>{
    if(!enabled){step=elapsed=frames=fast=0;return 1;}
    if(ms>0&&ms<1500){
      elapsed+=ms;frames++;
      if(elapsed>=650&&(frames>=3||ms>200)){
        const mean=elapsed/frames;
        if(mean>42)step=Math.min(12,step+1);
        fast=mean<35?fast+1:0;
        if(fast>=4){step=Math.max(0,step-1);fast=0;}
        elapsed=frames=0;
      }
    }
    return 1-step*.045;
  };
}
