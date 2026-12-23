import { groups } from './jakarta-sites.js';
import { bumnGroups } from './bumn/index.js';
import { pikGroup } from './pik.js';

// Headings of the region menu. The Jakarta ones come first and stay together.
// "Jakarta" is part of each name because the search looks at the heading too.
const museums='Jakarta · Museum dan wahana TMII',pavilions='Jakarta · Anjungan TMII',zoo='Jakarta · Ragunan';
const order=[groups.office,groups.mall,groups.health,groups.culture,museums,pavilions,zoo,'Ancol',...Object.values(bumnGroups),pikGroup];
const pik=['pik1','pik2','cove','pantjoran','pagoda','aloha','landsEnd','centralPik','bySea','tokyo0','malOrange'];
const kinds={...groups,market:groups.mall,hotel:'Hotel dan resor'};

export function groupJumps(jumps,sites){
  const byId=new Map(sites.map(s=>[s.id,s]));
  for(const [id,jump] of jumps){
    const {name}=jump,site=byId.get(id);
    if(Object.values(bumnGroups).includes(jump.group))continue;
    if(pik.includes(id)){jump.group=pikGroup;continue;}
    if(/ · TMII$/.test(name))jump.group=/^Anjungan /.test(name)?pavilions:museums;
    else if(/\bRagunan$/.test(name))jump.group=zoo;
    // Museum MACAN is a floor of an office tower.
    else if(id==='macan')jump.group=groups.culture;
    // Malls drawn from their own plan all stand in Jakarta.
    else if(jump.group==='Jakarta'||site?.plan)jump.group=kinds[site.kind];
  }
  const rank=group=>(order.indexOf(group)+1)||order.length+1;
  const rows=[...jumps].sort(([,a],[,b])=>rank(a.group)-rank(b.group));
  jumps.clear();
  for(const [id,jump] of rows)jumps.set(id,jump);
}
