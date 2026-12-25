// OSM runway centres in map metres. Keep generated buildings and trees
// off the same surfaces that the flight module uses for taxi and parking.
export const airfields=[
  ['malang','MLG','Abdul Rachman Saleh',650665,193211,-1.33246,2468,-910,381,983,2],
  ['jog','JOG','Adisutjipto',398086,177636,.03831,2180,-45,-155,702,2],
  ['bandung','BDO','Husein Sastranegara',82014,79527,-.32955,2223,-745,150,856,2],
  ['jember','JBB','Notohadinegoro',759069,227740,1.3301,1712,-98,197,450,1]
].map(([id,iata,name,x,z,angle,length,gate,apron,exit,count])=>{
  const c=Math.cos(angle),s=Math.sin(angle),lane=apron-Math.sign(apron)*80,start=-length/2+85;
  const contains=(east,south)=>{
    const u=c*(east-x)-s*(south-z),v=s*(east-x)+c*(south-z);
    return Math.abs(u)<length/2+4&&Math.abs(v)<26 ||
      u>start-16&&u<exit+44&&Math.abs(v-lane)<17 ||
      (Math.abs(u-start)<18||Math.abs(u-exit-25)<18)&&Math.abs(v-lane/2)<Math.abs(lane)/2+5 ||
      u>gate-36&&u<gate+(count-1)*53+36&&Math.abs(v-apron+Math.sign(apron)*30)<65;
  };
  return {id,iata,name,x,z,angle,length,gate,apron,exit,count,contains};
});
