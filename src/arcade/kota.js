import { loadOverview, loadTile } from '../metro.js';
import { deckIndex, regionalDeck } from '../flyovers.js';
import { kotaOf, kotaRows } from '../kota.js';
import { roadGraph } from './roads.js';

// Towns for Ojol Ngebut besides Jakarta: the middle in metres from Monas, east
// and north. Their streets and kitchens come from the map tiles around it.
export const cities={
  jakarta:{name:'Jakarta',note:'Monas dan sekitarnya'},
  bandung:{name:'Bandung',note:'Alun-alun dan sekitarnya',x:85733,n:-81868,file:'metro'},
  yogyakarta:{name:'Yogyakarta',note:'Malioboro dan sekitarnya',x:390747,n:-178126,file:'metro-jogjasolo'},
  surabaya:{name:'Surabaya',note:'Tunjungan dan sekitarnya',x:653263,n:-119606,file:'metro-surabaya'}
};
// Half of the square whose streets are used.
const REACH=2800;

// Side streets that end on a longer line without a corner there get one, and
// ends that lie a step apart meet. Tiles cut and round every street alone.
export function joinRoads(roads,reach=1.6){
  const grid=new Map(),size=40,key=(x,n)=>Math.floor(x/size)*100000+Math.floor(n/size);
  const ends=[];
  for(const road of roads){
    const p=road.pts;
    for(const i of [0,p.length-2]){
      const end={x:p[i],n:p[i+1]},k=key(end.x,end.n);
      if(!grid.has(k))grid.set(k,[]);
      grid.get(k).push(end);ends.push([road,i,end]);
    }
  }
  const near=(x,n,r)=>{
    const out=[];
    for(let a=Math.floor((x-r)/size);a<=Math.floor((x+r)/size);a++)for(let b=Math.floor((n-r)/size);b<=Math.floor((n+r)/size);b++)out.push(...grid.get(a*100000+b)??[]);
    return out;
  };
  // The first end of a cluster is where all of them meet.
  for(const [road,i,end] of ends){
    const to=near(end.x,end.n,reach).find(e=>Math.hypot(e.x-end.x,e.n-end.n)<reach);
    if(to&&to!==end){end.x=road.pts[i]=to.x;end.n=road.pts[i+1]=to.n;}
  }
  return roads.map(road=>{
    const p=road.pts,out=[p[0],p[1]],high=road.high&&[road.high[0]];
    for(let i=2;i<p.length;i+=2){
      const x=p[i-2],n=p[i-1],u=p[i]-x,v=p[i+1]-n,l=Math.hypot(u,v);
      if(l>1){
        const cuts=[];
        // Both kinds of point below lie within half the length of the middle.
        for(const e of l<400?near(x+u/2,n+v/2,l/2+reach):[]){
          const t=((e.x-x)*u+(e.n-n)*v)/l;
          if(t>1&&t<l-1&&Math.abs((e.x-x)*v-(e.n-n)*u)/l<reach)cuts.push([t,e]);
        }
        cuts.sort((a,b)=>a[0]-b[0]);
        for(const [t,e] of cuts){
          if(Math.hypot(out.at(-2)-e.x,out.at(-1)-e.n)<.5)continue;
          out.push(e.x,e.n);
          high?.push(road.high[i/2-1]+(road.high[i/2]-road.high[i/2-1])*t/l);
        }
      }
      out.push(p[i],p[i+1]);
      high?.push(road.high[i/2]);
    }
    return {...road,pts:out,high};
  });
}

// Streets, kitchens and places to deliver to, from tiles with their index rows.
export function cityOf({x,n},tiles,kota){
  const roads=[],decks=[],dining=[],places=[],inside=(a,b)=>Math.abs(a-x)<REACH&&Math.abs(b-n)<REACH;
  for(const [entry,tile] of tiles){
    tile.roads.forEach(([cls,pts],i)=>{
      if(!cls||cls>6||pts.length<4)return;
      const profile=entry.grades?.[i],flow=entry.flow?.[i];
      if(!profile)return void roads.push({cls,pts:[...pts],flow});
      const deck=regionalDeck(pts,profile);
      // Only what rises hides the street below it.
      if(deck.sections.some(s=>s[2]>3))decks.push(deck);
      roads.push({cls,flow,pts:deck.sections.flatMap(s=>[s[0],s[1]]),high:deck.sections.map(s=>s[2])});
    });
    for(const [name,px,pz,kind] of tile.places??[])if(inside(px,-pz))places.push({name,x:px,n:-pz,kind});
    const packed=kota?.tiles[entry.id];
    if(packed)for(const row of kotaRows(kota,packed).dining)if(row[4]<3&&inside(row[0],row[1]))dining.push({x:row[0],n:row[1],name:row[5]});
  }
  return {graph:roadGraph(joinRoads(roads),deckIndex(decks)),dining,places};
}
export const around=({x,n},tiles)=>tiles.filter(({bounds:[x0,n0,x1,n1]})=>x0<x+REACH&&x1>x-REACH&&n0<n+REACH&&n1>n-REACH);

export async function loadCity(id,first){
  const city=cities[id],own=city.file==='metro'?first?.():null;
  const list=around(city,own??(await loadOverview(city.file)).tiles.map(t=>({...t,folder:city.file})));
  const [kota,...tiles]=await Promise.all([kotaOf(list[0]),...list.map(entry=>loadTile(entry))]);
  if(!kota)throw Error('Data kota belum tersedia');
  return cityOf(city,list.map((entry,i)=>[entry,tiles[i]]),kota);
}
