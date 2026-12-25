// The camera flight between the stops of a tour, without any drawing. A stop is
// what the camera sees: a point, the height of the picture in metres and the
// two angles in degrees.
const RHO=1.3;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*t*(t*(t*6-15)+10);
export const maxStops=20;
// A small JPEG of the view, made by this page. Anything else is dropped.
const picture=s=>typeof s==='string'&&s.length<40000&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(s)?{thumb:s}:{};
export const tempos={lambat:.6,sedang:1,cepat:1.7};

export function validStops(rows){
  if(!Array.isArray(rows))return [];
  return rows.filter(s=>s&&typeof s.name==='string'&&[s.x,s.y,s.z,s.height,s.bearing,s.elevation].every(Number.isFinite)&&
    Math.abs(s.x)<1.2e6&&Math.abs(s.z)<5e5&&Math.abs(s.y)<2000&&s.height>=8&&s.height<=4e5&&s.elevation>=5&&s.elevation<=90)
    .slice(0,maxStops).map(({name,x,y,z,height,bearing,elevation,thumb})=>({name:name.slice(0,60),x,y,z,height,bearing,elevation,...picture(thumb)}));
}

// Zoom out while travelling and in again on arrival, so that the ground passes
// at an even pace however far apart the stops are (van Wijk and Nuij, 2003).
export function leg(a,b){
  const d=Math.hypot(b.x-a.x,b.z-a.z),w0=a.height,w1=b.height;
  const turn=((b.bearing-a.bearing)%360+540)%360-180;
  let length,at;
  if(d<Math.min(w0,w1)*.001){
    length=Math.abs(Math.log(w1/w0))/RHO;
    at=t=>[t,w0*Math.exp(t*Math.log(w1/w0))];
  }else{
    const r2=RHO*RHO,k=r2*r2*d*d;
    const r0=-Math.asinh((w1*w1-w0*w0+k)/(2*w0*r2*d)),r1=-Math.asinh((w1*w1-w0*w0-k)/(2*w1*r2*d));
    length=(r1-r0)/RHO;
    at=t=>{
      const s=r0+t*(r1-r0);
      return [w0/(r2*d)*(Math.cosh(r0)*Math.tanh(s)-Math.sinh(r0)),w0*Math.cosh(r0)/Math.cosh(s)];
    };
  }
  const seconds=clamp(Math.max(length*1.25,Math.abs(turn)/32,Math.abs(b.elevation-a.elevation)/18),1.8,13);
  return {seconds,view(time){
    const t=ease(clamp(time,0,1)),[u,height]=at(t);
    // Look down more steeply from high up, where a low angle shows only haze.
    const high=clamp(Math.log(height/Math.max(w0,w1))/2.5,0,1),low=mix(a.elevation,b.elevation,t);
    return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,t),height,
      bearing:a.bearing+turn*t,elevation:mix(low,Math.max(low,56),high)};
  }};
}

// Rest at every stop, a little longer at the last one.
export function timeline(stops,tempo=1,calm=false,rest=0){
  const parts=[],leave=[];
  let end=0;
  const add=(seconds,index,view,rest=false)=>{parts.push({from:end,seconds,index,view,rest});end+=seconds;};
  stops.forEach((stop,i)=>{
    if(i&&!calm){
      const l=leg(stops[i-1],stop);
      add(l.seconds/tempo,i,l.view);
    }
    add((rest||(i===stops.length-1?2.2:1.5))/tempo,i,()=>stop,true);
    leave[i]=end;
  });
  // leave: when the camera moves on from each stop.
  return {seconds:end,leave,at(time){
    const part=parts.findLast(p=>p.from<=time)??parts[0];
    return {index:part.index,rest:part.rest,view:part.view((time-part.from)/part.seconds)};
  }};
}
