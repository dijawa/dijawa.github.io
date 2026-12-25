// A game in a link: which one, the score to beat and everything that makes the
// round the same for a friend. Nothing is stored anywhere else.
export const playable=['ojol','masinis','whoosh','busway','pilot','angkot','heli','rute','mudik','harian','quiz'];
// These games begin where the map is. Ojol also rides in towns further east.
export const placed=['ojol','heli'];
export const site='https://dijawa.github.io/';

export function encodeChallenge({id,score=0,option,seed,from}){
  const parts=['main='+id];
  if(score>0)parts.push('skor='+Math.round(score));
  if(option)parts.push('pilih='+option);
  if(seed!==undefined)parts.push('undi='+(seed>>>0).toString(36));
  if(from&&placed.includes(id))parts.push('dari='+Math.round(from.x)+','+Math.round(from.n));
  return '#'+parts.join('&');
}

// Anyone can edit a link, so keep only values the page could have written.
export function decodeChallenge(hash){
  const query=new URLSearchParams(hash.replace(/^#/,'')),id=query.get('main');
  if(!playable.includes(id))return null;
  const out={id},score=query.get('skor')??'',seed=query.get('undi')??'',option=query.get('pilih')??'';
  if(/^[1-9]\d{0,6}$/.test(score))out.score=+score;
  if(/^[a-z0-9]{1,7}$/.test(seed)&&parseInt(seed,36)<2**32)out.seed=parseInt(seed,36);
  if(/^[a-z0-9-]{1,20}$/.test(option))out.option=option;
  const at=/^(-?\d{1,6}),(-?\d{1,6})$/.exec(query.get('dari')??'');
  if(at&&placed.includes(id)&&Math.hypot(at[1],at[2])<(id==='ojol'?8e5:1.5e5))out.from={x:+at[1],n:+at[2]};
  return out;
}

// The same numbers for the same seed, in every browser.
export const seeded=k=>()=>{
  k=k+0x6D2B79F5|0;
  let t=Math.imul(k^k>>>15,1|k);
  t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296;
};

export const versus=(score,goal,format)=>score>goal?'Kamu menang! Unggul '+format(score-goal):
  score===goal?'Seri! Tambah sedikit lagi untuk menang':'Kurang '+format(goal-score+1)+' lagi untuk menang';
