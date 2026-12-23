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

// Spread heavy work over several frames. Every frame starts jobs until its
// share is used up, and at least one, so that the queue always moves.
export function frameQueue(next=f=>requestAnimationFrame(f),clock=()=>performance.now()) {
  const jobs=[];
  let last=-Infinity;
  function run(){
    const start=clock(),share=frameShare(Math.min(1000,start-last));
    last=start;
    do jobs.shift()();while(jobs.length && clock()-start<share);
    if(jobs.length)next(run);
  }
  return job=>new Promise((done,fail)=>{
    jobs.push(()=>{try{done(job());}catch(e){fail(e);}});
    if(jobs.length===1){last=clock();next(run);}
  });
}
