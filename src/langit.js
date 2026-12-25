// Where sun and moon stand over Java, from the short formulas of the
// Astronomical Almanac and Meeus: good to a few tenths of a degree for the sun
// and about one for the moon. Directions are in the scene: x east, y up, z south.
const RAD=Math.PI/180,DAY=864e5,WIB=7*36e5,J2000=Date.UTC(2000,0,1,12);
const sin=d=>Math.sin(d*RAD),cos=d=>Math.cos(d*RAD),turn=d=>((d%360)+360)%360;

const sunLongitude=d=>{const g=357.529+.98560028*d;return 280.459+.98564736*d+1.915*sin(g)+.02*sin(2*g);};
function moonPlace(d) {
  const m=134.963+13.064993*d,e=297.850+12.190749*d,g=357.529+.98560028*d;
  return [218.316+13.176396*d+6.289*sin(m)+1.274*sin(2*e-m)+.658*sin(2*e)-.186*sin(g)+.214*sin(2*m),5.128*sin(93.272+13.22935*d)];
}
function direction(d,lat,lon,length,height=0) {
  const e=23.439-3.6e-7*d,x=cos(length)*cos(height),y=cos(e)*sin(length)*cos(height)-sin(e)*sin(height);
  const up=sin(e)*sin(length)*cos(height)+cos(e)*sin(height),h=(280.46061837+360.98564736629*d+lon)*RAD;
  // Turn the sky by the sidereal time, then tilt it to the latitude.
  const west=x*Math.sin(h)-y*Math.cos(h),south=x*Math.cos(h)+y*Math.sin(h);
  return {x:-west,y:up*sin(lat)+south*cos(lat),z:-(up*cos(lat)-south*sin(lat))};
}
export function sunAt(now,lat,lon) {
  const d=(now-J2000)/DAY;
  return direction(d,lat,lon,sunLongitude(d));
}
// `lit` is the bright share of the disc, `age` the way from new moon to new moon.
export function moonAt(now,lat,lon) {
  const d=(now-J2000)/DAY,[length,height]=moonPlace(d),age=turn(length-sunLongitude(d))/360;
  return {...direction(d,lat,lon,length,height),age,lit:(1-Math.cos(age*2*Math.PI))/2};
}
const names=['Bulan baru','Sabit muda','Paruh awal','Cembung awal','Purnama','Cembung akhir','Paruh akhir','Sabit tua'];
export const moonName=age=>names[Math.round(age*8)%8];
// The next moment the moon has this age, .5 for the full moon.
export function nextMoon(now,age) {
  let t=now+turn((age-moonAt(now,-7,110).age)*360)/360*29.53*DAY;
  for(let i=0;i<4;i++)t+=(turn((age-moonAt(t,-7,110).age)*360+180)-180)/360*29.53*DAY;
  return t;
}
export const midnightOf=now=>Math.floor((now+WIB)/DAY)*DAY-WIB;
// Minutes of the Jakarta day when the upper edge of the sun rises and sets.
export function sunTimes(now,lat,lon) {
  const start=midnightOf(now);
  return [6,18].map(guess=>{
    let a=(guess-1.6)*60,b=(guess+1.6)*60;
    const above=m=>(sunAt(start+m*6e4,lat,lon).y>sin(-.833))===(guess<12);
    for(let i=0;i<14;i++){const mid=(a+b)/2;if(above(mid))b=mid;else a=mid;}
    return (a+b)/2;
  });
}
// The hour on a clock where the sun always rises at six and sets at eighteen,
// which the colours of the sky are painted for.
export function skyHour(minutes,[rise,set]) {
  const h=minutes/60,r=rise/60,s=set/60;
  return h<r?h/r*6:h<s?6+(h-r)/(s-r)*12:18+(h-s)/(24-s)*6;
}
