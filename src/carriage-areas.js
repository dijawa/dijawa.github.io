// Where which carriage belongs, in metres east and north of Monas. Four-wheeled
// andong and painted becak ply Yogyakarta and Solo, two-wheeled dokar or delman
// the small towns, and the other large cities only know the becak.
const courts=[[390700,-178500,5200],[441600,-154000,5200]];
const cities=[[85400,-81700,16000],[653300,-119000,22000],[396800,-89400,14000],[641300,-198500,12000]];
const within=(areas,x,n)=>areas.some(([a,b,r])=>(x-a)**2+(n-b)**2<r*r);
export const inCourt=(x,n)=>x>380000&&x<450000&&within(courts,x,n);
// Jabodetabek keeps the mixture that it always had.
const first=(x,n)=>x>-49000&&x<46000&&n>-59000;
export function localCarriage(type,x,n) {
  if(first(x,n))return type;
  if(inCourt(x,n))return type==='andong' ? 'andong' : 'becakJogja';
  return type==='andong' && !within(cities,x,n) ? 'dokar' : 'becak';
}
