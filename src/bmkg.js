// BIG village boundaries, packed by tools/build_weather.py. Match locally so
// only the ADM4 code, never the camera coordinates, goes to BMKG.
import { dataUrl } from './data-base.js';
export function villageLookup(rows) {
  const areas=rows.map(([code,name,rings])=>{
    let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity;
    const outer=rings[0];
    for(let i=0;i<outer.length;i+=2) {
      left=Math.min(left,outer[i]); right=Math.max(right,outer[i]);
      bottom=Math.min(bottom,outer[i+1]); top=Math.max(top,outer[i+1]);
    }
    return {code,name,rings,left,right,bottom,top};
  });
  return (lat,lon)=>{
    const x=(lon-106)*1e5, y=(lat+6)*1e5;
    for(const area of areas) {
      if(x<area.left || x>area.right || y<area.bottom || y>area.top) continue;
      let inside=false;
      for(const ring of area.rings) {
        for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2) {
          const a=ring[i+1], b=ring[j+1];
          if((a>y)!==(b>y) && x<ring[i]+(y-a)*(ring[j]-ring[i])/(b-a)) inside=!inside;
        }
      }
      if(inside) return area;
    }
    return null;
  };
}

export async function loadVillages(request,signal) {
  const response=await request(dataUrl('data/weather.bin.gz'),{signal});
  if(!response.ok) throw Error('Missing village boundaries');
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
  return villageLookup(await new Response(stream).json());
}

// BMKG uses its own codes. The public feed contains forecasts, including
// in Live mode. Always report the chosen slot's actual time.
const conditions={
  0:['Cerah','sun',0], 1:['Cerah','sun',0], 2:['Cerah berawan','sun',.32],
  3:['Berawan','sun',.78], 4:['Berawan tebal','sun',1],
  10:['Udara kabur','sun',.7], 45:['Kabut/asap','sun',.9],
  17:['Petir','storm',1], 60:['Hujan ringan','rain',.88,.45],
  61:['Hujan ringan','rain',.88,.45], 63:['Hujan sedang','rain',1],
  65:['Hujan lebat','rain',1,1.7], 95:['Hujan petir','storm',1],
  96:['Hujan petir','storm',1], 99:['Hujan petir','storm',1]
};

export function bmkgAt(slots,now,minutes,live) {
  const day=86400000, wib=7*3600000;
  const midnight=Math.floor((now+wib)/day)*day-wib;
  const target=live ? now : midnight+minutes*60000;
  let closest=3*3600000, selected;
  for(const slot of slots) {
    if(typeof slot?.datetime!=='string' || !Number.isInteger(slot.weather)) continue;
    const time=Date.parse(slot.datetime);
    const distance=Math.abs(time-target);
    if(distance<closest && conditions[slot.weather]) {
      closest=distance;
      selected=slot;
    }
  }
  if(!selected) return null;
  const {datetime,weather,t,ws}=selected;
  const [name,mode,cloud,drops]=conditions[weather];
  const local=Date.parse(datetime)+wib;
  const time=new Date(local).toISOString().slice(11,16);
  return {name,mode,cloud,drops,fog:weather===45,...(weather===10&&{haze:.7}),temperature:t,wind:ws,
    time:local>=midnight+wib+day ? 'Besok '+time : time};
}
