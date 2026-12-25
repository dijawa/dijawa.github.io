import * as THREE from 'three';

/**
 * Lettering and emblems as flat triangles, so vehicles of every kind carry them without textures.
 * A mark is one unit high, centred on the origin, u to the right and v up as the reader sees it.
 * Emblems are simplified drawings of the real ones; the names and logos belong to their owners.
 */
const glyphs={
  A:['002640','1232'],B:['00063645443303','3342413000'],C:['4536160501103041'],D:['00062644422000'],E:['46060040','0333'],F:['460600','0333'],
  G:['45361605011030414323'],H:['0006','4046','0343'],I:['0006'],J:['4641301001'],K:['0006','460340'],L:['060040'],M:['0006234640'],N:['00064046'],
  O:['100105163645413010'],P:['00063645443303'],Q:['100105163645413010','2240'],R:['00063645443303','2340'],S:['453616050413334241301001'],T:['0646','2026'],
  U:['060110304146'],V:['062046'],W:['0610233046'],X:['0046','0640'],Y:['062346','2320'],Z:['06460040'],
  0:['100105163645413010'],1:['152620'],2:['05163645440040'],3:['0516364544334241301001','1333'],4:['30360242'],5:['460603334241301001'],
  6:['4536160501103041423303'],7:['064610'],8:['13334445361605041302011030414233'],9:['0110304145361605041343'],'-':['0343']
};
const ccw=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0?[a,c,b]:[a,b,c];

function mark(){
  const tris=[],m={tris,
    poly(color,points,layer=0){
      const path=points.map(([x,y])=>new THREE.Vector2(x,y));
      for(const f of THREE.ShapeUtils.triangulateShape(path,[]))tris.push([color,layer,...ccw(...f.map(i=>points[i]))]);
      return m;
    },
    line(color,points,width,layer=0){
      for(let i=1;i<points.length;i++){
        const [x,y]=points[i-1],[X,Y]=points[i],l=Math.hypot(X-x,Y-y)||1,a=(X-x)/l*width/2,b=(Y-y)/l*width/2;
        const q=[[x-a+b,y-b-a],[X+a+b,Y+b-a],[X+a-b,Y+b+a],[x-a-b,y-b+a]];
        tris.push([color,layer,...ccw(q[0],q[1],q[2])],[color,layer,...ccw(q[0],q[2],q[3])]);
      }
      return m;
    },
    ring(color,x,y,rx,ry,width,layer=0,n=16){
      return m.line(color,Array.from({length:n+1},(_,i)=>[x+rx*Math.cos(i/n*2*Math.PI),y+ry*Math.sin(i/n*2*Math.PI)]),width,layer);
    },
    disc(color,x,y,rx,ry=rx,layer=0,n=14){
      return m.poly(color,Array.from({length:n},(_,i)=>[x+rx*Math.cos(i/n*2*Math.PI),y+ry*Math.sin(i/n*2*Math.PI)]),layer);
    },
    put(other,x,y,s){
      for(const [c,l,...p] of other.tris)tris.push([c,l,...p.map(([a,b])=>[x+a*s,y+b*s])]);
      return m;
    }};
  return m;
}

export function word(text,color,{slant=0,weight=.155}={}){
  const m=mark(),rows=[];let x=0;
  for(const ch of text){
    if(ch===' '){x+=.42;continue;}
    let wide=0;
    for(const line of glyphs[ch]){
      const p=[];
      for(let i=0;i<line.length;i+=2){const a=+line[i],b=+line[i+1];wide=Math.max(wide,a);p.push([x+a*.145,(b/6-.5)*(1-weight)]);}
      rows.push(p);
    }
    x+=wide*.145+.3;
  }
  m.w=x-.3+weight;
  for(const p of rows)m.line(color,p.map(([a,b])=>[a-(x-.3)/2+b*slant,b]),weight);
  return m;
}

const chrome=0xe6e9ec;
const emblems={
  toyota:m=>m.ring(chrome,0,0,.68,.45,.1).ring(chrome,0,.06,.23,.36,.08).ring(chrome,0,.2,.45,.17,.08),
  mitsubishi(m,c=0xd3101f){for(const a of [90,210,330]){const r=a*Math.PI/180,u=[Math.cos(r)*.29,Math.sin(r)*.29],v=[-Math.sin(r)*.165,Math.cos(r)*.165];m.poly(c,[[0,-.12],[u[0]+v[0],u[1]+v[1]-.12],[2*u[0],2*u[1]-.12],[u[0]-v[0],u[1]-v[1]-.12]]);}return m;},
  honda:m=>m.line(chrome,[[-.5,.46],[-.38,-.46],[.38,-.46],[.5,.46],[-.5,.46]],.08).line(chrome,[[-.24,.34],[-.18,-.34]],.12).line(chrome,[[.24,.34],[.18,-.34]],.12).line(chrome,[[-.2,0],[.2,0]],.12),
  hyundai:m=>m.ring(chrome,0,0,.72,.44,.08).line(chrome,[[-.36,-.28],[-.2,.28]],.14).line(chrome,[[.2,-.28],[.36,.28]],.14).line(chrome,[[-.28,-.06],[.28,.06]],.12),
  suzuki:(m,c=0xd3101f)=>m.poly(c,[[0,.5],[.5,.2],[.26,.08],[0,.24],[-.14,.16],[.16,-.02],[-.02,-.14],[-.5,.16]]).poly(c,[[0,-.5],[-.5,-.2],[-.26,-.08],[0,-.24],[.14,-.16],[-.16,.02],[.02,.14],[.5,-.16]]),
  wuling(m){for(const s of [-1,1])m.poly(chrome,[[0,-.45],[s*.2,-.45],[s*.62,.42],[s*.36,.42]]).poly(chrome,[[0,0],[s*.13,.18],[0,.42]]);return m;},
  isuzu:m=>m.put(word('ISUZU',0xd3101f),0,0,1),
  hino:m=>m.put(word('HINO',chrome),0,0,1),
  fuso:m=>m.put(emblem('mitsubishi'),0,.12,1).put(word('FUSO',chrome),0,-.52,.3),
  bird:(m,c=0xffffff)=>m.poly(c,[[-.62,-.1],[-.2,.02],[-.3,.5],[.08,.12],[.42,.2],[.62,.1],[.36,.04],[.1,-.2],[-.2,-.22],[-.5,-.42],[-.34,-.18]]),
  lion:(m,c=0xd92a2f)=>m.disc(0xffffff,0,0,.5,.5,0,20).ring(c,0,0,.45,.45,.07,1,20)
    .poly(c,[[-.3,-.24],[-.33,.08],[-.2,.28],[.04,.33],[.2,.22],[.32,.06],[.24,-.02],[.3,-.12],[.14,-.14],[.1,-.28],[-.06,-.18],[-.12,-.32]],1).disc(0xffffff,.12,.1,.04,.04,2,6),
  // Two leaning letters with the orange wedge of the railway company.
  kai:(m,c=0x2d2a70)=>m.put(word('KAI',c,{slant:.28,weight:.2}),0,0,1).poly(0xf26a21,[[.62,.5],[1.18,.5],[.98,.24],[.74,.24]],1),
  commuter:m=>m.disc(0xd3202a,0,0,.5,.5,0,18).line(0xffffff,[[.24,.2],[.02,.3],[-.22,.18],[-.28,0],[-.22,-.18],[.02,-.3],[.24,-.2]],.12,1).line(0xffffff,[[-.06,0],[.3,0]],.1,1),
  mrt:m=>m.disc(0x0a4fa3,0,0,.5,.5,0,18).line(0xffffff,[[-.26,-.2],[-.26,.16],[0,-.08],[.26,.16],[.26,-.2]],.1,1),
  pertamina:m=>m.poly(0x2a6bb5,[[-.5,-.4],[-.06,-.4],[-.22,-.02],[-.66,-.02]]).poly(0x9ccb3b,[[0,-.4],[.44,-.4],[.12,.36],[-.32,.36]]).poly(0xe2212c,[[.1,.42],[.36,-.1],[.7,-.1],[.44,.42]],1),
  jaklingko:m=>m.ring(0x1b75bb,-.3,0,.26,.26,.13).ring(0x39b54a,.12,0,.26,.26,.13,1).ring(0xf7941d,.54,0,.26,.26,.13)
};
export function emblem(id,color){return emblems[id](mark(),color);}

/** Lay a mark of height h on a surface: at(u,v,layer) gives a point, emit receives the colour and three corners. */
export function lay(m,h,at,emit){
  for(const [color,layer,...p] of m.tris)emit(color,...p.map(([u,v])=>at(u*h,v*h,layer)));
}
