import * as THREE from 'three';
import { builder } from './venues.js';
import { emblem, lay, word } from './marks.js';

// Length, span, body diameter and sweep in metres. Simplified family silhouettes.
export const types={
  A320:[37.6,35.8,3.95,7],A330:[63.7,60.3,5.64,13],A350:[66.8,64.8,5.96,16],
  B737:[39.5,35.8,3.76,8],B777:[73.9,64.8,6.2,14],B787:[56.7,60.1,5.77,15],
  AT72:[27.2,27,2.86,1]
};
export const liveries={
  GA:['Garuda Indonesia','GIA',0x165d9a,0x32c4c4],
  JT:['Lion Air','LNI',0xd93132,0xf48638],
  ID:['Batik Air','BTK',0x753648,0xc69b53],
  QZ:['AirAsia','AWQ',0xd92131,0xffeeee],
  IU:['Super Air Jet','SJV',0xb7915b,0x7d5c42],
  QG:['Citilink','CTV',0x54a935,0xb1d642],
  SQ:['Singapore Airlines','SIA',0x142b50,0xe0ae54],
  EK:['Emirates','UAE',0xe73836,0x138150],
  CX:['Cathay Pacific','CPA',0x056a67,0xcee2d9],
  IW:['Wings Air','WON',0xc32332,0x757985],
  XX:['','',0x426582,0x88aabe]
};
export function identify(row){
  const code=Object.hasOwn(liveries,row.code)?row.code:
    Object.keys(liveries).find(k=>k!=='XX'&&row.number.startsWith(liveries[k][1]))||'XX';
  const name=(row.model||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  const type=/^AT/.test(name)?'AT72':/A3(3|39)/.test(name)?'A330':/A35/.test(name)?'A350':
    /B(OEING)?77/.test(name)?'B777':/B(OEING)?78/.test(name)?'B787':/B(OEING)?(73|3[89]M)/.test(name)?'B737':'A320';
  return {code,type};
}

const {PI,sin,cos,asin}=Math;
const white=0xf8f8f4,dark=0x1a303e,metal=0xcdd7dd;
const fan=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(PI/2);
const wheel=new THREE.CylinderGeometry(.5,.5,1,10).rotateZ(PI/2);
const nacelle=new THREE.LatheGeometry([[.4,-.5],[.47,-.5],[.5,-.42],[.5,0],[.42,.36],[.3,.5],[.2,.52]].map(([x,y])=>new THREE.Vector2(x,y)),14).rotateX(PI/2);
const cone=new THREE.ConeGeometry(.5,1,12).rotateX(PI/2);

// Fuselage: distance from the nose, radius and height of the centre as shares of length and diameter.
const body=[[0,.02,-.13],[.006,.12,-.12],[.02,.23,-.095],[.04,.33,-.065],[.065,.415,-.035],[.095,.475,-.01],[.13,.5,0],[.68,.5,0],[.77,.465,.03],[.86,.36,.1],[.94,.2,.18],[.985,.09,.225],[1,.03,.235]];
function section(t){
  let i=1;while(i<body.length-1&&t>body[i][0])i++;
  const a=body[i-1],b=body[i],f=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));
  return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
}

// A closed skin over rings of equal size. Shared corners keep the shading smooth.
function skin(rings,flip=false){
  const n=rings[0].length,index=[];
  for(let i=0;i+1<rings.length;i++)for(let k=0;k<n;k++){
    const a=i*n+k,b=i*n+(k+1)%n,c=a+n,d=b+n;
    index.push(...(flip?[a,b,c,b,d,c]:[a,c,b,b,c,d]));
  }
  for(const [o,s] of [[0,!flip],[(rings.length-1)*n,flip]])for(let k=1;k<n-1;k++)index.push(...(s?[o,o+k,o+k+1]:[o,o+k+1,o+k]));
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(rings.flat(2),3));g.setIndex(index);
  return g;
}
// Wing, tailplane or fin from [out, up, leading edge, chord, thickness].
const profile=[[0,0],[.1,.8],[.35,1],[1,.08],[1,-.08],[.35,-.7],[.1,-.6]];
const wing=(rows,s)=>skin(rows.map(([x,y,z,c,t])=>profile.map(([u,v])=>[s*x,y+v*t/2,z+u*c])),s<0);
const stand=rows=>skin(rows.map(([y,z,c,t])=>profile.map(([u,v])=>[v*t/2,y,z+u*c])),true);

const wave=(g,w,k)=>{
  const top=[],low=[];
  for(let i=0;i<=6;i++){const f=i/6,y=g+f*k+sin(f*PI)*.07;top.push([f,Math.min(1,Math.max(0,y+w))]);low.unshift([f,Math.min(1,Math.max(0,y))]);}
  return [...top,...low];
};
// Colours of each airline: fuselage, engines, name on the side, and the art on the fin in shares of its chord and height.
const art={
  GA:{engine:white,tail:0x0f4d92,title:['GARUDA INDONESIA',0x12427f],fin(t){[0x1470ad,0x1c93bf,0x35b6c9,0x83d6da].forEach((c,i)=>t.poly(c,wave(.02+i*.17,.15,.34)));}},
  JT:{engine:white,tail:0xd92a2f,title:['LION AIR',0xd92a2f,'lion'],belly:0xd92a2f,fin(t){t.mark(emblem('lion'),.52,.55,.36);}},
  ID:{engine:0x6d1f2c,tail:white,title:['BATIK AIR',0x6d1f2c],fin(t){
    for(let i=0;i<7;i++)for(let j=0;j<4;j++){const f=.14+j*.25,g=.07+i*.143,c=(i+j)%3===0?0xc2913f:(i+j)%3===1?0x6d1f2c:0x2a1a18;
      t.poly(c,[[f-.12,g],[f,g+.07],[f+.12,g],[f,g-.07]]);t.poly(white,[[f-.05,g],[f,g+.03],[f+.05,g],[f,g-.03]],1);}}},
  QZ:{hull:0xd9141e,engine:0xd9141e,tail:0xd9141e,title:['AIRASIA',white],fin(t){t.mark(word('AIRASIA',white,{slant:.25}),.52,.5,.15);}},
  IU:{engine:0xa88a5e,tail:0xa88a5e,title:['SUPER AIR JET',0x6e5433],fin(t){t.poly(0x7d5c42,wave(.0,.2,.2));t.mark(word('S',white,{slant:.3,weight:.22}),.5,.58,.36);}},
  QG:{engine:0x3f9c35,tail:0x3f9c35,title:['CITILINK',0x3f9c35],fin(t){for(const [f,g,r,c] of [[.3,.2,.13,0x8cc63f],[.62,.38,.12,0xb5d944],[.4,.56,.09,0x8cc63f],[.7,.72,.08,0xd9ea8c],[.45,.82,.05,0xb5d944]])t.disc(c,f,g,r);}},
  SQ:{engine:white,tail:0x11244d,title:['SINGAPORE AIRLINES',0x11244d],stripe:[0x11244d,0xd9a441],fin(t){t.mark(emblem('bird',0xe0ae54),.52,.55,.5);}},
  EK:{engine:white,tail:0xf8f8f4,title:['EMIRATES',0xc79a3a],fin(t){t.poly(0x111518,wave(-.08,.3,.12));t.poly(0x0b7a3c,wave(.56,.4,.12));t.poly(0xd71920,[[0,0],[.24,0],[.3,1],[0,1]],1);}},
  CX:{engine:0x006564,tail:0x006564,title:['CATHAY PACIFIC',0x006564],fin(t){t.poly(white,[[.1,.3],[.45,.42],[.95,.86],[.62,.72],[.36,.56]]);t.poly(white,[[.3,.24],[.62,.36],[.92,.62],[.58,.5]]);}},
  IW:{engine:white,tail:0xc62a30,title:['WINGS AIR',0xc62a30,'lion'],belly:0xc62a30,fin(t){t.mark(emblem('lion'),.52,.55,.36);}},
  XX:{engine:0x426582,tail:0x426582,stripe:[0x426582,0x88aabe],fin(t){t.poly(0x88aabe,wave(.2,.2,.3));}}
};

/** Draw an aircraft through any kit with shape(geometry, colour, x, y, z, w, h, d), nose towards -z and wheels on y = 0. */
export function drawAirliner(shape,type,code,{detail=true,light,rotors,gear}={}){
  const [l,w,d,sweep]=types[type],prop=type==='AT72',wide=d>5,look=art[code],s2=[-1,1];
  const part=(geo,color,x=0,y=0,z=0,a=1,b=1,c=1)=>shape(geo,color,x,y,z,a,b,c);
  const own=(geo,color)=>{part(geo,color);geo.dispose();};
  const block=new THREE.BoxGeometry(),box=(color,x,y,z,a,b,c)=>part(block,color,x,y,z,a,b,c);
  const y=d*.65+1.25,wingY=y+(prop?.46:-.3)*d,paint=look.hull??white;
  // Flat panels are collected by colour.
  const sheets=new Map(),emit=(color,...p)=>{if(!sheets.has(color))sheets.set(color,[]);for(const q of p)sheets.get(color).push(...q);};
  const on=(z,v,s,lift=.03)=>{const [r,c]=section(z/l+.5),q=Math.max(-.98,Math.min(.98,v/(r*d)));const a=asin(q),R=r*d+lift;return [s*R*cos(a),y+c*d+R*sin(a),z];};
  const quad=(color,a,b,c,e)=>{emit(color,a,b,c);emit(color,a,c,e);};
  // Rectangle on one flank: z0 < z1, heights measured from the centre.
  const plate=(color,s,z0,z1,v0,v1,lift,n=1)=>{for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,p=[on(a,v0,s,lift),on(b,v0,s,lift),on(b,v1,s,lift),on(a,v1,s,lift)];if(s>0)p.reverse();quad(color,...p);}};

  own(skin(body.map(([t,r,c])=>Array.from({length:20},(_,k)=>{const a=k/20*2*PI;return [cos(a)*r*d,y+c*d+sin(a)*r*d,(t-.5)*l];})),true),paint);
  const root=-l*(prop?.1:.13),chord=prop?l*.1:l*.2,tip=w/2;
  const rise=prop?0:w*.035,kink=prop?.4:.34;
  for(const s of s2){
    const rows=prop?[[0,wingY,root,chord,.5],[tip*.4,wingY,root,chord,.45],[tip,wingY,root+l*.025,chord*.6,.24]]:
      [[0,wingY,root,chord,d*.16],[tip*kink,wingY+rise*kink,root+sweep*kink*1.1,l*.115,d*.1],[tip*.965,wingY+rise,root+sweep,l*.042,d*.04],
        [tip*.995,wingY+rise+(type==='B787'||type==='B777'?.3:.9),root+sweep+l*.02,l*.026,.1],[tip,wingY+rise+(type==='B787'||type==='B777'?.45:2.3),root+sweep+l*.036,l*.013,.07]];
    own(wing(rows.slice(0,3),s),metal);
    if(!prop)own(wing(rows.slice(2),s),look.tail===white?look.title[1]:look.tail);
    const ty=y+(prop?d*1.62:d*.16),tz=prop?l*.415:l*.385;
    own(wing([[0,ty,tz,l*(prop?.075:.1),d*.09],[w*(prop?.14:.175),ty+(prop?0:d*.12),tz+l*(prop?.018:.055),l*.038,.1]],s),white);
  }
  const fin=[[y+d*.3,l*(prop?.27:.29),l*(prop?.19:.175)],[y+d*(prop?1.68:1.95),l*(prop?.405:.415),l*(prop?.085:.07)]];
  own(stand([[...fin[0],d*.1],[...fin[1],d*.05]]),look.tail);
  const finAt=(f,g,layer,s)=>{const z=fin[0][1]+(fin[1][1]-fin[0][1])*g,c=fin[0][2]+(fin[1][2]-fin[0][2])*g;return [s*(d*(.052-.026*g)+.03+layer*.03),fin[0][0]+(fin[1][0]-fin[0][0])*g,z+c*f];};
  const high=fin[1][0]-fin[0][0];
  for(const s of s2){
    // Seen from the right the nose lies to the right as well, so u follows -z there and +z on the left.
    const face=(color,p)=>emit(color,...(s>0?[...p].reverse():p));
    const drawOn={
      poly(color,points,layer=0){const m=points.map(([a,b])=>new THREE.Vector2(a,b));for(const t of THREE.ShapeUtils.triangulateShape(m,[])){
        const [a,b,c]=t.map(i=>points[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0;
        face(color,(turn?[a,c,b]:[a,b,c]).map(([f,g])=>finAt(f,g,layer,s)));}},
      disc(color,f,g,r){const c=(fin[0][2]+(fin[1][2]-fin[0][2])*g);drawOn.poly(color,Array.from({length:12},(_,i)=>[f+cos(i*PI/6)*r*high/c*.8,g+sin(i*PI/6)*r*.8]));},
      mark(m,f,g,size){
        const c=fin[0][2]+(fin[1][2]-fin[0][2])*g,z=fin[0][1]+(fin[1][1]-fin[0][1])*g+c*f;
        lay(m,size*high,(u,v,layer)=>[s*(d*(.052-.026*g)+.07+layer*.03),fin[0][0]+g*high+v,z-s*u],emit);
      }
    };
    look.fin(drawOn);
    // Name above the windows, sized to fit between the front door and the wing.
    if(look.title){
      const [text,color,badge]=look.title,m=word(text,color,{slant:.12}),h=Math.min(d*.27,l*.27/m.w),z=-l*.355+m.w*h/2+(badge&&s<0?h*1.6:0);
      lay(m,h,(u,v,layer)=>on(z-s*u,d*.27+v,s,d*.028+layer*.03),emit);
      if(badge){const at=s<0?-l*.355+h*.6:z+m.w*h/2+h;lay(emblem(badge,color),h*1.5,(u,v,layer)=>on(at-s*u,d*.27+v,s,d*.04+layer*.03),emit);}
    }
    if(look.stripe)look.stripe.forEach((c,i)=>plate(c,s,-l*.44,l*.3,-d*(.1+i*.07),-d*(.05+i*.07),.04,10));
    if(look.belly)plate(look.belly,s,-l*.3,l*.3,-d*.36,-d*.26,.04,8);
    if(detail)for(let j=-.365*l;j<.31*l;j+=wide?1.1:.95)plate(dark,s,j,j+.36,d*.03,d*.03+.46,.045);
    for(const z of [-.385*l,.325*l]){plate(0x8d989f,s,z-.06,z+.95,-d*.2,d*.22,.035);plate(paint,s,z+.04,z+.85,-d*.18,d*.2,.05);plate(dark,s,z+.3,z+.6,d*.06,d*.13,.065);}
  }
  // Cockpit glass wraps round the top of the nose.
  for(let i=0;i<6;i++){
    const at=(k,t)=>{const a=PI*(.17+.66*k/6),[r,c]=section(t);return [cos(a)*(r*d+d*.022),y+c*d+sin(a)*(r*d+d*.022),(t-.5)*l];};
    const side=i===0||i===5,a=i+.07,b=i+.93,t0=prop?.034:.03,t1=side?.062:.056;
    quad(dark,at(a,t0),at(b,t0),at(b,t1),at(a,t1));
  }
  for(const [color,p] of sheets){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));own(g,color);}

  for(const s of s2){
    const x=s*w*(prop?.15:.165),ed=d*(prop?.42:wide?.6:.56),ey=prop?wingY-d*.12:wingY-ed*.5,ez=prop?root+.4:root+sweep*.33-ed*.25,long=ed*(prop?3:1.75);
    if(!prop)box(metal,x,(ey+wingY)/2+ed*.2,ez+long*.25,.4,ed*.55,long*.8);
    part(nacelle,look.engine,x,ey,ez,ed,ed,long);
    part(fan,dark,x,ey,ez-long*.44,ed*.84,ed*.84,.12);
    if(!prop&&look.engine===white&&look.title)part(fan,look.title[1],x,ey,ez-long*.2,ed*1.012,ed*1.012,long*.1);
    part(cone,prop?white:metal,x,ey,ez-long*(prop?.52:.46),ed*.4,ed*.4,-ed*.45);
    if(prop&&rotors)rotors.push([x,ey,ez-long*.52]);
    else if(prop)for(let k=0;k<6;k++){const g=new THREE.BoxGeometry(.24,1.9,.07).translate(0,.98,0).rotateZ(k*PI/3).translate(x,ey,ez-long*.52);own(g,k%6?dark:0x2b3b45);}
    light?.(s<0?0xff3833:0x31fea1,s*(w/2-.4),wingY+rise+.14,root+sweep+.2,.45,.35,.5);
  }
  const undercarriage=gear??shape;
  for(const [x,z] of [[0,-.36*l],[-d*(prop?.55:.72),.06*l],[d*(prop?.55:.72),.06*l]]){
    undercarriage(block,metal,x,1.39,z,.22,2.5,.26);
    for(const o of x&&!wide?[-.4,.4]:[-.32,.32]){undercarriage(wheel,dark,x+o,.53,z,.36,1.06,1.06);if(wide&&x)undercarriage(wheel,dark,x+o,.53,z+1.3,.36,1.06,1.06);}
  }
  light?.(0xff5944,0,y+.52*d,0,.42,.32,.42);
  block.dispose();
}

export function airliner(type,code,rotors,gear){
  const m=builder(0,0);
  drawAirliner(m.shape,type,code,{rotors,gear,light:m.frame(0,0,0,true)});
  return m.finish();
}
