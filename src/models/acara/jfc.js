import * as THREE from 'three';
import { UPPER_HAIL_WAVE, UPPER_CHAT, UPPER_PHONE, UPPER_CARRY_TRAY, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_MUSICIAN, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, bead, box, cheer, clamp, cone, cos, drum, floor, max, min, mould, pi, rattle, rounds, sin, thump, way, wear, wrap } from './_alat.js';

// The street catwalk of Jember. The parade starts at the town square, turns at the
// junction in the north-west and goes along Jalan Sultan Agung. World axes, metres.
export const path=way([150,57, 88,55, -20,54, -28,46, -25,20, -23,-5, -21,-34, -27,-58, -45,-46, -61,-33, -109,-4, -135,12, -235,66]);
export const PACE=.62;
const LAP=path.length, gold=0xf0bb3c, white=0xfaf5ea, black=0x1f1f26;

// Six families of costumes, each a silhouette of its own. Made up for this scene.
export const THEMES=[
  {name:'Merak',colors:[0x138a72,0x1f6fc0,gold],tint:0x138a72},
  {name:'Api',colors:[0xe2402a,0xf58a1f,0xffd34d],tint:0xc4301f},
  {name:'Laut',colors:[0x2aa7c9,0x74dbe0,white],tint:0x1b7fa3},
  {name:'Kupu-kupu',colors:[0xc23a9a,0x7a3fc0,0xffc34d],tint:0x8b2f8f},
  {name:'Padi',colors:[0xe5c04a,0x6fa83f,white],tint:0xb98a2a},
  {name:'Garuda',colors:[0xb8792a,0xc9302c,0xf3d27a],tint:0x8a2a22}
];
const PER=9, FRONT=26, GAP=26;
export const SHOW=THEMES.length*GAP+FRONT;
const place=(offset,t)=>wrap(t*PACE-offset,LAP);

export function draw(k,add,site) {
  const walk=(offset,side,gesture,options={})=>{
    const p=add(0,0,0,gesture,(q,t)=>{
      const d=place(offset,t),n=offset*1.7;
      path.at(d,q,side);
      q.size=path.fade(d);q.distance=300+t*PACE;q.weight=options.weight??.8;
      if(options.theme!==undefined)q.heading+=.34*sin(t*.55+n);
      q.lean=.04*sin(t*1.7+n);
    },false,options.profile);
    return Object.assign(p,options);
  };
  // The marching band comes first.
  for(let row=0;row<6;row++)for(const s of [-1.8,-.6,.6,1.8])
    walk(2+row*2.1,s*1.15,row<2?UPPER_CARRY_TRAY:row<4?UPPER_PHONE:UPPER_CARRY_TRAY,{tint:row<2?0xc4301f:0xf6efe0,band:row<2?'tambur':row<4?'terompet':'bas',profile:PROFILE_MUSICIAN});
  walk(0,0,UPPER_HAIL_WAVE,{tint:0xf6efe0,band:'mayoret'});
  THEMES.forEach((theme,i)=>{
    for(let j=0;j<PER;j++)walk(FRONT+i*GAP+(j===0?0:2+floor((j-1)/2)*4.6),j===0?0:(j%2?1:-1)*2.15,UPPER_HAIL_WAVE,{tint:theme.tint,theme:i,lead:j===0,weight:.5});
  });
  // The audience, two or three deep, and photographers near the start.
  const a={},b={};
  for(let i=0;i<330;i++){
    const s=i%2?1:-1,d=8+floor(i/2)*(LAP-18)/165+.7*random(i,1);
    path.at(d,a,s*(6.2+1.05*(floor(i/2)%3)+.5*random(i,2)));
    const n=add(a.x,a.z,a.heading+(s>0?pi/2:-pi/2),[UPPER_PHONE,UPPER_PHONE,UPPER_HAIL_WAVE,UPPER_CHAT][i%4],(q,t)=>{q.lean=.05*sin(t*1.6+i);q.weight=.6+.35*sin(t*1.9+i*2);},false,i%9===4?PROFILE_CHILD:undefined);
    n.crowd=true;
  }
  for(let d=8;d<LAP-12;d+=5)for(const s of [-1,1]){
    path.at(d,a,s*5.4);path.at(d+4.6,b,s*5.4);
    k.beam(0xd9dde2,[a.x,1,a.z],[b.x,1,b.z],.035);k.beam(0xd9dde2,[a.x,.35,a.z],[b.x,.35,b.z],.03);
    k.box(0xd9dde2,a.x,.52,a.z,.06,1.05,.06);k.box(0xd9dde2,b.x,.52,b.z,.06,1.05,.06);
  }
  // The red carpet runs under the gate along the square.
  k.box(0xb3202e,60,.03,54.4,150,.03,7.4);for(const s of [-1,1])k.box(gold,60,.05,54.4+s*3.6,150,.02,.14);
  for(const s of [-1,1]){
    k.box(0x7a2a86,103,3.2,55+s*5.6,1.5,6.4,1.1);k.box(gold,103,6.5,55+s*5.6,1.7,.2,1.3);
    for(let j=0;j<11;j++){const u=(j/10-.5)*2.3;k.beam([0xc23a9a,0x1f6fc0,gold][j%3],[103,6.4,55+s*5.6],[103,6.4+3.2*cos(u),55+s*5.6+2.4*sin(u)],.11);k.shape(ball,gold,103,6.4+3.3*cos(u),55+s*5.6+2.5*sin(u),.3,.34,.3);}
  }
  k.box(0x7a2a86,103,6,55,.5,1.5,12);
  for(const s of [-1,1])k.text('JEMBER FASHION CARNAVAL',103+s*.27,6,55,10.6,s*pi/2,'#8b1f74');
  for(let d=24;d<LAP-14;d+=17)for(const s of [-1,1]){
    path.at(d,a,s*8.9);k.box(0xb9bec4,a.x,2.9,a.z,.08,5.8,.08);
    for(let j=0;j<5;j++)k.box(THEMES[(d+j)%6].colors[j%3],a.x+.38,5.4-j*.66,a.z,.68-.07*j,.64,.03);
  }
}

// A fan of long plumes behind the back, from the shoulders.
function plumes({rod,shape,sheet},colors,{count=13,reach=1.75,wide=2.3,back=-.2,low=1.25,eye=true}={}) {
  for(let layer=0;layer<2;layer++)for(let i=0;i<count-layer*2;i++){
    const n=count-layer*2,a=(i/(n-1)-.5)*wide,r=reach*(1-.3*layer)*(1-.1*Math.abs(a)),y=low+r*cos(a),z=r*sin(a),x=back+.07*layer,c=colors[(i+layer)%colors.length];
    const nx=cos(a)*.11,ny=sin(a)*.11;
    sheet(c,[x+.05,low,0],[x,low+(y-low)*.75-ny,z*.75+nx],[x-.1,y,z],[x,low+(y-low)*.75+ny,z*.75-nx]);
    if(eye){shape(ball,colors[2],x-.06,low+(y-low)*.88,z*.88,.05,.15,.13);shape(ball,colors[1],x-.04,low+(y-low)*.88,z*.88,.05,.08,.07);}
  }
}
const wing=({sheet,rod,shape},colors,s,parts)=>{
  for(const [i,p] of parts.entries()){
    sheet(colors[i%colors.length],...p.map(([y,z])=>[-.2-.12*Math.abs(z),y,s*z]));
    rod(colors[2],[-.17,1.35,s*.1],[-.2-.12*p[2][1],p[2][0],s*p[2][1]],.018);
  }
};
export function costume(i) {
  const {colors}=THEMES[i],[a,b,c]=colors;
  return mould(kit=>{
    const {shape,rod,sheet}=kit;
    // A wide skirt in tiers and a collar; the head stays free.
    const skirt=(r,h,n=3)=>{for(let j=0;j<n;j++)shape(new THREE.CylinderGeometry(.17+(r-.17)*j/n,.17+(r-.17)*(j+1)/n+.05,h/n+.03,14,1,true),colors[j%3],0,1.05-h*(j+.5)/n,0);};
    const crown=(h,n=7,w=.9)=>{shape(drum,c,0,1.72,0,.27,.07,.26);for(let j=0;j<n;j++){const u=(j/(n-1)-.5)*w*2;shape(cone,colors[j%3],-.02,1.8+h*.4*cos(u),.16*sin(u)+h*.32*sin(u),.07,h*cos(u*.5),.07,[u,0,0]);}};
    shape(new THREE.CylinderGeometry(.13,.27,.14,12),c,0,1.37,0);shape(new THREE.CylinderGeometry(.18,.17,.34,10),a,0,1.2,0);
    if(i===0){skirt(.72,.82);crown(.5);plumes(kit,colors,{count:15,reach:1.95,wide:2.7});}
    else if(i===1){
      // Flames that curl up from the hips and shoulders.
      skirt(.55,.7);crown(.62,5,.6);
      for(let j=0;j<17;j++){const u=(j/16-.5)*2.9,h=1.35+.5*((j*7)%4)/3,y=1.05+h*cos(u),z=h*1.05*sin(u);sheet(colors[j%3],[-.18,1.1-.12*cos(u),.12*sin(u)-.1],[-.24,1.05+(y-1.05)*.55+.1,z*.6],[-.3,y,z],[-.24,1.05+(y-1.05)*.5-.05,z*.45+.13]);}
    } else if(i===2){
      // Waves around the skirt, a shell behind the head.
      skirt(.95,.88,4);crown(.34,5);
      for(let j=0;j<12;j++){const u=j/12*2*pi;shape(new THREE.TorusGeometry(.17,.045,5,9,4.4),j%2?white:b,.9*cos(u),.42,.9*sin(u),1,1,1,[0,-u,0]);}
      for(let j=0;j<11;j++){const u=(j/10-.5)*2.6;sheet(j%2?a:white,[-.16,1.2,0],[-.24,1.2+1.35*cos(u-.12),1.35*sin(u-.12)],[-.2,1.2+1.5*cos(u),1.5*sin(u)],[-.24,1.2+1.35*cos(u+.12),1.35*sin(u+.12)]);shape(ball,b,-.2,1.2+1.5*cos(u),1.5*sin(u),.1,.13,.13);}
    } else if(i===3){
      skirt(.5,.75);crown(.3,4);
      for(const s of [-1,1]){
        wing(kit,colors,s,[[[1.35,.08],[1.75,.5],[2.75,1.3],[2.35,1.75],[1.6,1.6],[1.25,.6]],[[1.25,.08],[1.15,.75],[.95,1.4],[.45,1.25],[.5,.7]]]);
        for(const [y,z,r,q] of [[2.25,1.25,.36,c],[1.75,1.1,.26,white],[.85,.95,.28,c],[2.25,1.25,.18,b]])shape(ball,q,-.17-.12*z,y,s*z,.05,r,r);
        rod(black,[.05,1.75,s*.05],[.22,2.15,s*.22],.012);shape(ball,c,.22,2.17,s*.22,.07,.07,.07);
      }
    } else if(i===4){
      // Bending ears of rice and a round straw hat.
      skirt(.8,.9);shape(cone,a,0,1.86,0,.95,.3,.95);shape(ball,b,0,2.03,0,.1,.1,.1);
      for(let j=0;j<15;j++){const u=(j/14-.5)*2.6,y=1.2+1.45*cos(u*.8),z=1.15*sin(u);rod(b,[-.2,1.1,z*.15],[-.32,y,z],.016);for(let g=0;g<5;g++)shape(ball,a,-.34-.05*g,y+.12-.08*g*g*.4,z*(1.03+.05*g),.09,.13,.09);}
    } else {
      skirt(.6,.78);crown(.55,7,.8);
      for(const s of [-1,1])for(let j=0;j<8;j++){
        const u=.25+j*.21,r=2-.09*j;
        sheet(colors[j%3],[-.2,1.4,s*.08],[-.24,1.4+r*.6*cos(u-.09),s*r*.6*sin(u-.09)],[-.28,1.4+r*cos(u),s*r*sin(u)],[-.24,1.4+r*.6*cos(u+.09),s*r*.6*sin(u+.09)]);
      }
    }
    for(let j=0;j<8;j++)shape(bead,j%2?white:c,.2*cos(j/8*2*pi),1.06,.2*sin(j/8*2*pi),.07,.07,.07);
  });
}

export function live(site,group,people) {
  const of=f=>people.filter(f),worn=THEMES.map((theme,i)=>wear(group,of(p=>p.theme===i),costume(i),{name:'Busana '+theme.name,glow:.4,sway:(p,t)=>.05*sin(t*1.9+p.n)}));
  const shako=mould(({shape})=>{shape(drum,0xc4301f,0,1.79,0,.25,.24,.24);shape(drum,gold,0,1.69,0,.265,.04,.255);shape(cone,white,.06,2.03,0,.1,.28,.1);shape(box,gold,.02,1.28,0,.27,.05,.34,[0,0,0]);shape(box,gold,.02,1.16,0,.27,.04,.33);});
  const snare=mould(({shape})=>{shape(drum,white,.36,1,0,.42,.26,.42);for(const y of [.88,1.12])shape(drum,gold,.36,y,0,.44,.03,.44);});
  const horn=mould(({rod,shape})=>{rod(gold,[.14,1.53,0],[.62,1.56,0],.022);rod(gold,[.3,1.44,0],[.55,1.46,0],.03);shape(cone,gold,.68,1.565,0,.22,.2,.22,[0,0,1.6]);});
  const bass=mould(({shape})=>{shape(new THREE.CylinderGeometry(.38,.38,.32,16).rotateX(pi/2),white,.42,1.12,0);for(const s of [-1,1])shape(new THREE.TorusGeometry(.38,.025,5,18),0xc4301f,.42,1.12,s*.17);});
  const baton=mould(({rod,shape})=>{rod(0xd8dde3,[.16,1.55,.3],[.24,2.5,.3],.016);shape(ball,gold,.245,2.55,.3,.12,.12,.12);});
  people.forEach((p,i)=>{p.n=i*1.3;});
  worn.push(wear(group,of(p=>p.band),shako),wear(group,of(p=>p.band==='tambur'),snare),wear(group,of(p=>p.band==='terompet'),horn),wear(group,of(p=>p.band==='bas'),bass),wear(group,of(p=>p.band==='mayoret'),baton));
  return {
    update(t) {for(const w of worn)w(t);},
    hear:1000,
    cue:rounds(site,16,[[.2,'irama'],[4.2,'irama2'],[8.2,'irama'],[12.2,'irama2'],[13,'sorak']])
  };
}
// Carnival drums with a short brass call.
function samba(kit,near,call) {
  const t=kit.ctx.currentTime+.02,beat=.25;
  for(let i=0;i<16;i++){
    if(i%4===0)thump(kit,t+i*beat,near*.85,78);
    if([3,6,10,14].includes(i))thump(kit,t+i*beat,near*.4,140);
    rattle(kit,t+i*beat,near*(i%4===2?.8:.35),.06,i%4===2?1700:3200);
  }
  call.forEach(([at,length,n])=>{for(const c of [0,4,7])kit.note(kit.bus,kit.horn,t+at*beat,length*beat*.9,[349*2**((n+c)/12)*.99,349*2**((n+c)/12)],.017*near,.1,.1,.05);});
}
export const sounds={
  irama:(kit,near)=>samba(kit,near,[[0,1,0],[2,1,0],[3,3,5],[8,1,5],[10,1,5],[11,4,7]]),
  irama2:(kit,near)=>samba(kit,near,[[0,1,9],[2,1,9],[3,3,7],[8,2,5],[11,4,0]]),
  sorak(kit,near){cheer(kit,kit.ctx.currentTime+.02,2.8,near*.8);}
};
