import * as THREE from 'three';
import { builder } from './venues.js';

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

function foil(points,depth){
  const polygon=new THREE.Shape(points.map(([u,v])=>new THREE.Vector2(u,v)));
  return new THREE.ExtrudeGeometry(polygon,{depth,bevelEnabled:false}).translate(0,0,-depth/2);
}
const hull=new THREE.LatheGeometry([[0,-.5],[.24,-.485],[.44,-.44],[.5,-.37],[.5,.27],[.4,.38],[.13,.49],[0,.5]]
  .map(([x,y])=>new THREE.Vector2(x,y)),18).rotateX(Math.PI/2);
const fan=new THREE.CylinderGeometry(.5,.5,1,14).rotateX(Math.PI/2);
const wheel=new THREE.CylinderGeometry(.5,.5,1,10).rotateZ(Math.PI/2);
const white=0xf8f8f4,dark=0x1a303e,metal=0xcdd7dd;

export function airliner(type,code){
  const [l,w,d,sweep]=types[type],prop=type==='AT72',wide=d>5;
  const [,,paint,accent]=liveries[code];
  const m=builder(0,0),box=m.frame(0,0,0),light=m.frame(0,0,0,true);
  const y=d*.65+1.25,wingY=y+(prop?.42:-.26)*d;
  m.shape(hull,code==='QZ'?paint:white,0,y,0,d,d,l);
  const wing=foil([[0,-l*.12],[w/2,sweep-l*.12],[w/2,sweep-l*.12+l*.045],[0,l*.105],
    [-w/2,sweep-l*.12+l*.045],[-w/2,sweep-l*.12]],d*.13).rotateX(Math.PI/2);
  m.shape(wing,metal,0,wingY,0,1,1,1);
  m.shape(wing,white,0,y+(prop?d*1.65:.5),l*.41,.39,.7,.45);
  const fin=foil([[l*.23,0],[l*.4,d*2.15],[l*.465,d*2.15],[l*.46,0]],.48).rotateY(-Math.PI/2);
  m.shape(fin,paint,0,y,0,1,1,1);
  // Small-scale tail patterns stay legible from the airport overview.
  if(code==='ID'){
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)
      box((i+j)%2?accent:white,0,y+d*(.77+i*.3),l*(.334+i*.016+j*.031),.54,d*.12,l*.012);
  }else if(code==='JT'||code==='IW'){
    m.shape(wheel,white,0,y+1.43*d,.4*l,.56,d*.78,d*.78);
    m.shape(wheel,paint,0,y+1.43*d,.4*l,.59,d*.46,d*.46);
  }else{
    for(let j=0;j<3;j++)box(code==='GA'?[0x32c4c4,0x62d8df,0x9edfeb][j]:accent,
      0,y+d*(.79+j*.45),l*(.36+j*.026),.52,d*.18,l*.071);
  }
  wing.dispose();fin.dispose();
  for(const s of [-1,1]){
    const x=s*w*.176,ey=prop?y:y-d*.44,ez=-l*.06,ed=d*(prop?.47:.63);
    box(metal,x,(ey+wingY)/2,ez+1,.46,Math.abs(ey-wingY)+.5,2.8);
    m.shape(fan,paint,x,ey,ez,ed,ed,ed*1.65);
    m.shape(fan,dark,x,ey,ez-ed*.83,ed*.83,ed*.83,.16);
    if(prop){
      box(dark,x,ey,ez-ed,3.65,.17,.1);
      box(dark,x,ey,ez-ed,.17,3.65,.1);
    }else box(paint,s*w*.495,wingY+.55,sweep-l*.1,.23,type==='B787'?.5:1.6,1.3);
    light(s<0?0xff3833:0x31fea1,s*w*.5,wingY+.14,sweep-l*.1,.45,.4,.6);
    for(let j=-.35*l;j<.27*l;j+=.98)box(dark,s*d*.49,y+.25,j,.16,.39,.42);
    box(accent,s*d*.49,y-.37,0,.12,.39,l*.62);
    if(code==='QG'||code==='SQ'||code==='GA')box(paint,s*d*.46,y-.78,0,.15,.36,l*.62);
    for(const z of [-.32*l,.245*l])box(metal,s*d*.48,y+.16,z,.22,d*.42,1);
    box(paint,s*d*.47,y+.75,-.23*l,.2,.4,l*.15);
  }
  box(dark,0,y+.24*d,-.455*l,d*.59,.6,l*.04);
  for(const [x,z] of [[0,-.32*l],[-d*.79,.056*l],[d*.79,.056*l]]){
    box(metal,x,1.39,z,.25,2.65,.28);
    m.shape(wheel,dark,x,.53,z,1,1.06,1.06);
    if(wide&&x)m.shape(wheel,dark,x,.53,z+1.2,1,1.06,1.06);
  }
  light(0xff5944,0,y+.5*d,0,.42,.32,.42);
  return m.finish();
}
