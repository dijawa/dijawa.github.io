// MP4 opens everywhere, so prefer it. Firefox only writes WebM.
const types=['video/mp4;codecs=avc1.64002A','video/mp4;codecs=avc1.4D0028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
const withSound=t=>t.includes('codecs=')?t+(t.startsWith('video/mp4')?',mp4a.40.2':',opus'):t;
export function videoType(sound,supported=t=>MediaRecorder.isTypeSupported(t)){
  return (sound?types.map(withSound):types).find(supported)??'';
}
export const canRecord=()=>typeof MediaRecorder==='function'&&!!HTMLCanvasElement.prototype.captureStream&&!!videoType(false);

export const canRender=()=>typeof VideoEncoder==='function'&&typeof VideoFrame==='function';
