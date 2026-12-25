// Seasonal events: when they start, and the exodus around Lebaran.
import announced from './tanggal-lebaran.json' with { type: 'json' };

// The first day of Idulfitri as the government announces it, in WIB. To follow
// a new announcement, change or add the date in tanggal-lebaran.json. Years
// without one use the civil calendar, which can be a day off.
const official=announced.map(d=>Date.parse(d)/86400000);
const hijri=new Intl.DateTimeFormat('en-u-ca-islamic-civil-nu-latn',{month:'numeric',day:'numeric',timeZone:'Asia/Jakarta'});
const DAY=86400000;

// Days left until 1 Syawal from a week before to eight days after it, when the
// number is negative. Null on all other days.
export const AHEAD=7, AFTER=8;
export function daysToLebaran(now,dates=official){
  const today=Math.floor((now+7*3600000)/DAY);
  const set=dates.map(d=>d-today).find(k=>Math.abs(k)<=AFTER+4);
  if(set!==undefined)return set<=AHEAD&&set>=-AFTER?set:null;
  for(let k=-AFTER;k<=AHEAD;k++){
    const parts=Object.fromEntries(hijri.formatToParts(now+k*DAY).map(p=>[p.type,p.value]));
    if(parts.month==='10'&&parts.day==='1')return k;
  }
  return null;
}
// Chinese New Year. The calendar in browsers is a day off when the new moon
// falls close to midnight, as in 2027.
const lunarYears=['2026-02-17','2027-02-06','2028-01-26','2029-02-13','2030-02-03','2031-01-23','2032-02-11','2033-01-31','2034-02-19','2035-02-08'];
// Days since the last Chinese New Year, up to Cap Go Meh on the fifteenth day.
export function daysOfImlek(now){
  const today=Math.floor((now+7*3600000)/DAY);
  return lunarYears.map(d=>today-Date.parse(d)/DAY).find(k=>k>=0&&k<15)??null;
}
export function calendarDay(now){
  return {imlek:daysOfImlek(now),date:new Date(now+7*3600000).toISOString().slice(5,10),year:new Date(now+7*3600000).getUTCFullYear(),lebaran:daysToLebaran(now)};
}
// Events that start by themselves. `h` is the hour on the clock of the diorama.
export const seasons={
  newyear:(d,h)=>d.date==='12-31'&&h>=18||d.date==='01-01'&&h<1,
  natal:(d,h)=>d.date==='12-24'&&h>=17||d.date==='12-25'&&h<22,
  imlek:(d,h)=>d.imlek!==null&&d.imlek<3&&h>=9&&h<22,
  capgomeh:(d,h)=>d.imlek===14&&h>=15&&h<21,
  lomba:(d,h)=>d.date==='08-17'&&h>=7&&h<17,
  mudik:d=>d.lebaran!==null&&d.lebaran>=1,
  // The holiday itself has two days, then everybody travels back.
  balik:d=>d.lebaran!==null&&d.lebaran<=-2,
  arus:d=>seasons.mudik(d)||seasons.balik(d),
  takbiran:(d,h)=>d.lebaran===1&&h>=18.5||d.lebaran===0&&h<1,
  // The eve with bedug and torches, and the prayer in the morning.
  salat:(d,h)=>seasons.takbiran(d,h)||d.lebaran===0&&h>=5&&h<8.5,
  // A week later, on the eighth of Syawal.
  ketupat:(d,h)=>d.lebaran===-7&&h>=7&&h<16
};

// How a road takes part in the exodus. This rule covers the roads around Jakarta
// until mudik.js has loaded the ways of the whole island.
export const NORMAL=0,PACKED=1,EMPTY=2,JAMMED=3,CLOSED=4;
// The mapped westbound carriageway at Cibitung, where one lane is reversed.
export const contraflow={from:[21433,-9474],to:[23865,-10330]};
export function exodus(path){
  const p=path.axis??path.p,last=p.length-2;
  const x=(p[0]+p[last])/2,n=(p[1]+p[last+1])/2,far=Math.hypot(x,n);
  if(path.cls>0)return {flow:Math.hypot(x,n+4000)<15000?EMPTY:NORMAL,flip:false};
  const dir=path.baseDir??path.dir,dx=(p[last]-p[0])*dir,dn=(p[last+1]-p[1])*dir;
  const out=(x*dx+n*dn)/(far*Math.hypot(dx,dn)||1);
  if(far>6000&&out>.35)return {flow:PACKED,flip:false};
  // The elevated road above keeps its direction, an overpass is part of the way.
  // Traffic drives on the left, so the lane beside the median is the last one.
  const [ax,an]=contraflow.from,[bx,bn]=contraflow.to,len=Math.hypot(bx-ax,bn-an);
  const u=((x-ax)*(bx-ax)+(n-an)*(bn-an))/len,v=((x-ax)*(bn-an)-(n-an)*(bx-ax))/len;
  const flip=!(path.heights?.[0]>10)&&out<-.35&&path.tracks===3&&path.track===2&&u>0&&u<len&&Math.abs(v)<70;
  return {flow:flip?PACKED:NORMAL,flip};
}

// Full rest area: parked cars, two coaches and a line that waits for a place.
const paints=[0xf2f2ee,0x23272c,0xb9bec1,0x9a2f2a,0x35506e,0xe7e8e4,0x6a7075];
export function restCrowd(a,t){
  for(let i=0;i<21;i++){
    if(i===10||i===11)continue; // the way in
    const x=-30+i*3;
    a.vehicle(['mpv','car','suv','hatch','mpv'][i%5],x,0,23.4,Math.PI/2,paints[(i*3)%7]);
    if(i%2)a.box(x,1.93,23.7,Math.PI/2,1.5,.42,1.05,[0x3a6ea5,0xc56a2c,0x4f7a45][i%3]);
  }
  for(const s of [0,1])a.vehicle('busCoach',-14-s*13.5,0,31,0,s?0xb4392f:0x2f6bb0);
  for(let i=0;i<5;i++){
    // They inch forward and back to where the next car takes their place.
    const x=4+(i-Math.min(1,(t%9)/2.2))*6.2;
    a.vehicle('mpv',x,0,28.6,Math.PI,0xd9dad5,t%9>1.8);
  }
}
// All bays of an ordinary rest area taken, cars that wait along the island and
// families between them.
export function fullLot(a,t,seed=0){
  for(let j=0;j<8;j++)if(j%3===0)a.vehicle(['mpv','suv','hatch'][j%4%3],1.3+j*3.4,0,8,Math.PI/2,paints[(j+seed)%7]);
  for(let i=0;i<5;i++){
    const x=-28+(i+Math.min(1,(t+seed)%11/2.4))*6.1;
    a.vehicle(i%3===1?'suv':'mpv',x,0,19.7,0,paints[(i*2+seed)%7],(t+seed)%11>2);
    if(i%2)a.box(x,1.98,19.7,0,1.45,.4,1.05,[0x3a6ea5,0xc56a2c,0x4f7a45][(i+seed)%3]);
  }
  for(let i=0;i<14;i++)a.person(seed%900+i*3,-26+i*3.3+(i%3)*.5,0,-5.6+(i%4)*.55,(i%2?.5:-.5)*Math.PI,null,i%3);
}
