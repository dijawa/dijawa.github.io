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
