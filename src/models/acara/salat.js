import { UPPER_CHAT, UPPER_HAIL_WAVE, UPPER_PHONE, UPPER_WORK_GUARD, PROFILE_CHILD, PROFILE_ELDER, PROFILE_MUSICIAN, deterministicSeedHash as random } from '../human-rig-bat.js';
import { ball, box, cone, cos, drum, floor, many, mould, pi, rounds, sin, step, thump, wear } from './_alat.js';

// Idulfitri at a great mosque or on a town square: bedug and torches on the eve,
// rows of worshippers in the morning. Local -Z is the direction of prayer.
// `field` lists the corners of the ground, `holes` circles that stay free, and
// `bedug` the place of the drum, all in local metres.
const green=0x14703a, brass=0xe0a93a, white=0xf6f2e8;
export const ROUND=24, MOST=460, SPAN=21;
export const isMorning=hour=>hour>=4&&hour<15;
export const inside=(field,x,z)=>{
  let odd=false;
  for(let i=0,j=field.length-2;i<field.length;j=i,i+=2)
    if(field[i+1]>z!==field[j+1]>z&&x<(field[j]-field[i])*(z-field[i+1])/(field[j+1]-field[i+1])+field[i])odd=!odd;
  return odd;
};
const open=(site,x,z,room=.7)=>[[0,0],[-room,0],[room,0],[0,-room],[0,room]].every(([a,b])=>inside(site.field,x+a,z+b))&&
  !(site.holes??[]).some(([u,v,r])=>Math.hypot(x-u,z-v)<r+room);
const hourOf=site=>site.hour??site.start;

export function places(site) {
  const {field}=site,xs=field.filter((_,i)=>!(i%2)),zs=field.filter((_,i)=>i%2),rows=[],[bu,bv]=site.bedug;
  const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
  for(let z=z0+3.4;z<z1&&rows.length<MOST;z+=1.75)for(let x=Math.max(x0+.8,-SPAN);x<Math.min(x1,SPAN)&&rows.length<MOST;x+=1.12)
    if(open(site,x,z)&&Math.hypot(x-bu,z-bv)>2.6)rows.push([x,z]);
  // The eve: rings around the drum, further back where there is room.
  const eve=[];
  for(let r=3.6,k=0;r<19&&eve.length<170;r+=1.35)for(let i=0,n=floor(2*pi*r/1.25);i<n&&eve.length<170;i++,k++){
    const a=i/n*2*pi+r,x=bu+r*cos(a)+.35*(random(k,1)-.5),z=bv+r*sin(a)+.35*(random(k,2)-.5);
    if(random(k,3)<.86&&open(site,x,z))eve.push([x,z,Math.atan2(z-bv,bu-x)]);
  }
  return {rows,eve,front:Math.min(...rows.map(r=>r[1]))};
}

export function draw(k,add,site) {
  const {rows,eve,front}=places(site),list=[],[bu,bv]=site.bedug,women=rows[floor(rows.length*.66)]?.[1]??0;
  rows.forEach(([x,z],i)=>list.push(()=>{
    const child=i%17===9,p=add(x,z,pi/2,UPPER_WORK_GUARD,(q,t)=>{
      const day=isMorning(hourOf(site)),u=t%ROUND;
      // They stand, bow together and stand again.
      q.size=day?1:.001;q.weight=.55;
      q.lean=.36*step(u,13,14.6)*(1-step(u,18,19.4))+.008*sin(t*.7+i);
    },false,child?PROFILE_CHILD:i%7===3?PROFILE_ELDER:undefined);
    p.pray=true;p.female=z>women;
    p.tint=p.female?[0xf8f5ee,0xf3ecdf,0xe9eef0,0xf0e3e6][i%4]:[0xf6f2e8,0xffffff,0x9fb8a8,0xcfd8de,0xd9c7a2,0x6d8aa0][i%6];
  }));
  eve.forEach(([x,z,a],i)=>list.push(()=>{
    const p=add(x,z,a,[UPPER_HAIL_WAVE,UPPER_HAIL_WAVE,UPPER_CHAT,UPPER_PHONE][i%4],(q,t)=>{
      q.size=isMorning(hourOf(site))?.001:1;q.weight=.45+.45*Math.abs(sin(t*2.6+i));q.lean=.03*sin(t*1.6+i);
    },false,i%7===4?PROFILE_CHILD:undefined);
    p.torch=i%5===0;p.tint=[0xf6f2e8,0x2f7d53,0xd9c7a2,0x7aa58c,0xe7ecef][i%5];p.eve=true;
  }));
  // Mixed, so that the economy mode thins out both crowds evenly.
  list.map((make,i)=>[random(i,9),make]).sort((a,b)=>a[0]-b[0]).forEach(([,make])=>make());
  // The imam stands alone in front, two drummers wait beside the bedug.
  const imam=add(0,front-2.6,pi/2,UPPER_WORK_GUARD,(q,t)=>{
    const u=t%ROUND;
    q.size=isMorning(hourOf(site))?1:.001;q.weight=.55;q.lean=.36*step(u,12.7,14.3)*(1-step(u,17.7,19));
  });
  imam.x=rows.length?rows.filter(r=>r[1]<front+.1).reduce((n,r,_,l)=>n+r[0]/l.length,0):0;
  imam.tint=0xffffff;imam.pray=true;
  for(const s of [-1,1])Object.assign(add(bu+s*1.55,bv,s>0?pi:0,UPPER_HAIL_WAVE,(q,t)=>{
    q.size=isMorning(hourOf(site))?.001:1;q.weight=.3+.7*Math.abs(sin(t*pi/1.2+s));
  },false,PROFILE_MUSICIAN),{tint:0x2f7d53,eve:true});
  // The great drum on its frame.
  for(const s of [-1,1])for(const v of [-.6,.6])k.beam(0x6b3d20,[bu+s*.85,0,bv+v*1.5],[bu+s*.7,1.7,bv+v*.4],.09);
  k.box(0x6b3d20,bu,.5,bv,1.7,.12,.12);
  k.shape(barrel,0x8c4a22,bu,1.65,bv,1.5,1.35,1.35);
  for(const s of [-1,1]){k.shape(barrel,0xf0dfc0,bu+s*.77,1.65,bv,.06,1.2,1.2);k.shape(barrel,brass,bu+s*.66,1.65,bv,.08,1.4,1.4);}
  // Lanterns around the drum light the faces of the crowd.
  for(let i=0;i<6;i++){
    const a=(i+.5)/6*2*pi,x=bu+6.6*cos(a),z=bv+6.6*sin(a);
    if(!open(site,x,z))continue;
    k.box(0x49535a,x,1.7,z,.07,3.4,.07);k.shape(drum,brass,x,3.45,z,.5,.06,.5);k.light(0xffdf9a,x,3.75,z,.42,.52,.42);k.shape(cone,green,x,4.15,z,.6,.3,.6);
  }
  // Loudspeakers and strings of lamps along the edge of the ground.
  const {field}=site;
  for(let i=0;i<field.length;i+=2){
    const j=(i+2)%field.length,x=field[i],z=field[i+1],u=field[j],v=field[j+1],l=Math.hypot(u-x,v-z),n=Math.max(1,Math.round(l/13));
    for(let p=0;p<n;p++){
      const a=x+(u-x)*p/n,b=z+(v-z)*p/n;
      k.box(0x49535a,a,2.7,b,.09,5.4,.09);k.shape(ball,p%2?brass:green,a,5.5,b,.32,.32,.32);
      for(let q=1;q<12;q++){
        const f=(p+q/12)/n;
        k.light([0x7dff9a,0xffd45e,0xfff4d8][q%3],x+(u-x)*f,5.25-1*sin(q/12*pi),z+(v-z)*f,.15,.15,.15);
      }
    }
    if(!(i%4)){k.box(0x23282d,x+.5,3.2,z,.5,.9,.45);}
  }
  k.box(green,imam.x,2.3,front-5.2,9,1.1,.08);k.text('SELAMAT IDULFITRI',imam.x,2.3,front-5.14,8,0,'#14703a');
  for(const s of [-1,1])k.box(0x49535a,imam.x+s*4.4,1.4,front-5.2,.08,2.8,.08);
}
const barrel=drum.clone().rotateZ(pi/2);

const cap=mould(({shape})=>{shape(drum,0x1f2024,0,1.735,0,.215,.1,.2);});
// A white prayer veil that falls over the shoulders.
const veil=mould(({shape})=>{shape(ball,0xf8f6f0,-.02,1.62,0,.29,.32,.28);shape(cone,0xf8f6f0,-.01,1.2,0,.66,.86,.7);shape(ball,0xd8a680,.1,1.62,0,.1,.18,.15);});
const sarong=mould(({shape})=>{shape(drum,0x37506b,0,.5,0,.34,.86,.36);shape(drum,0x9c7f4a,0,.66,0,.345,.05,.365);shape(drum,0x9c7f4a,0,.3,0,.345,.05,.365);});
const gown=mould(({shape})=>{shape(drum,0xf4f0e6,0,.5,0,.42,.98,.44);});
const mat=mould(({shape})=>{shape(box,0xffffff,0,.02,0,1.2,.018,.7);shape(box,0xd9c48a,.02,.031,0,1.02,.006,.52);});

export function live(site,group,people) {
  const pray=people.filter(p=>p.pray),men=pray.filter(p=>!p.female),women=pray.filter(p=>p.female);
  const worn=[wear(group,men,cap,{name:'Peci'}),wear(group,men,sarong,{name:'Sarung'}),wear(group,women,veil,{name:'Mukena'}),wear(group,women,gown,{name:'Kain'}),
    wear(group,people.filter(p=>p.eve&&!p.torch),cap)];
  const mats=many(group,mat,Math.max(1,pray.length),undefined,'Sajadah'),colors=[0x9a3440,0x2f6b4a,0x2f4f86,0x8a6a2f,0x6a3f78];
  pray.forEach((p,i)=>mats.setColorAt(i,mats.material.color.clone().setHex(colors[i%5])));
  let laid;
  const beat=rounds(site,4.8,[[.1,'duk'],[.7,'dak'],[1.3,'duk'],[1.9,'dak'],[2.2,'dak'],[2.5,'duk'],[3.4,'dak'],[3.7,'dak'],[4.1,'duk']]);
  return {
    update(t,eco) {
      for(const f of worn)f(t);
      const day=isMorning(hourOf(site)),stamp=day+':'+eco;
      if(stamp!==laid){
        laid=stamp;mats.visible=day;
        pray.forEach((p,i)=>mats.put(i,p.x-.12,.0,p.z,pi/2,p.hidden?0:1));mats.sent();
      }
    },
    hear:800,glow:night=>1+3.2*night,
    // The drum is silent during the prayer.
    cue:()=>{const c=beat();return isMorning(hourOf(site))?undefined:c;}
  };
}
export const sounds={
  duk:(kit,near)=>thump(kit,kit.ctx.currentTime+.01,near,70),
  dak:(kit,near)=>thump(kit,kit.ctx.currentTime+.01,near*.5,128)
};
