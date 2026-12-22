import * as THREE from 'three';
import { gable, hip } from './roofs.js';

const pi=Math.PI,rad=pi/180,white=0xf4f0e6,steel=0xc3cacb,dark=0x4a565d,glass=0x31566a,gold=0xe9b23f,tile=0xa34a36;
const barrel=new THREE.CylinderGeometry(.5,.5,1,20,1,false,0,pi).rotateZ(pi/2);

// The nose points along the local Z axis of the given frame.
function bus(k,x,z,yaw,paint,stripe){
  const f=k.frame(x,z,yaw);
  f(dark,0,1.72,0,2.5,.9,10.9);
  f(paint,0,2.7,0,2.6,1.7,11.4);
  f(glass,0,3.6,0,2.64,1.15,11.45);
  f(white,0,4.4,0,2.6,.45,11.3);
  if(!k.detail)return;
  f(stripe,0,2.5,0,2.68,.5,11.42);
  f(stripe,0,4.45,5.75,1.7,.4,.12);
  for(let i=-4;i<=4;i+=2)f(paint,0,3.6,i,2.7,1.2,.18);
  for(const s of [-1,1])f(0xf7e3ac,s*.95,2.2,5.75,.4,.3,.1);
}
function minivan(k,x,z,yaw,paint){
  const f=k.frame(x,z,yaw);
  f(paint,0,1.95,0,1.6,1,3.9);
  f(glass,0,2.65,-.2,1.52,.55,3.3);
  f(paint,0,3,-.2,1.6,.2,3.4);
  if(k.detail)for(const s of [-1,1])for(const v of [-1.2,1.2])f(dark,s*.72,1.5,v,.25,.6,.6);
}

const fleets={
  city:[0x2f7fb5,0xf1efe8,0xc9472f,0x3b9a6a],
  coach:[0xf1efe8,0xc9472f,0x2a4f86,0xe9b23f,0x3b9a6a],
  damri:[0x2b5f9e,0xf1efe8]
};
const vans={bogor:0x3f9a4c,blue:0x3a8fc0,red:0xb8402f,white:0xe9e6dc};

// Hall at the back, a sheltered platform along it, then bays and a forecourt.
// Narrow plots park their buses parallel to the platform.
function terminal(k,o){
  const {w,d,title,paint=white,accent,roof='flat',fleet='city',van}=o;
  const {box,building,shape,text,detail}=k,W=2*w,narrow=d<11.5,rows=d>=19&&!o.single?2:1;
  const hall=o.hall??(narrow?6:Math.min(10,d*.55)),span=o.span??W*.66,H=o.h??(narrow?6:8);
  const zh=-d+hall/2+.7,edge=-d+hall+.7,hx=o.at??0;
  box(0x85878a,0,.65,0,W,1.1,2*d);
  box(0xcac4b6,0,1.2,edge+1.7,W-1,.5,3.6);
  building(hx,zh,span,hall,H,paint,roof==='tile'?tile:null,0,1.1);
  const top=H+1.1;
  if(roof==='vault')shape(barrel,accent,hx,top,zh,span+2,5.4,hall+1.4);
  if(roof==='gable')shape(gable,accent,hx,top,zh,span+2,3.4,hall+2);
  if(roof==='flat'){
    box(accent,hx,top+.6,zh+.6,span+2.4,1.1,hall+2.6);
    box(0xb9c0c0,hx,top+1.2,zh+.6,span+1.4,.2,hall+1.6);
    if(detail)for(let i=-2;i<=2;i++)box(steel,hx+i*span*.17,top+1.6,zh,3,1,2.4);
  }
  if(roof==='glass'){
    box(glass,hx,1.1+H/2,edge+.1,span*.9,H*.86,.4);
    box(accent,hx,top+.6,zh+1.2,span+3,1.2,hall+4);
    box(0xc5cbca,hx,top+1.3,zh+1.2,span+2,.2,hall+3);
    box(white,hx,top+2.4,zh-1,span*.5,2.6,hall*.6);
    box(accent,hx,top+3.9,zh-1,span*.54,.5,hall*.7);
    if(detail)for(let x=-span*.45;x<=span*.45+.1;x+=span*.09)box(white,hx+x,1.1+H/2,edge+.35,.4,H*.9,.3);
  }
  const canopy=(z,len,deep,x=0)=>{
    box(accent,x,5.7,z,len,.5,deep);
    box(white,x,5.35,z,len-.6,.25,deep-.5);
    const n=Math.max(2,Math.round(len/(detail?8:16)));
    for(let i=0;i<=n;i++)box(steel,x+(i/n-.5)*(len-2),3.3,z,.32,4.2,.32);
    if(detail)for(let i=0;i<n;i++)box(gold,x+((i+.5)/n-.5)*(len-2),4.85,z+deep/2-.2,1.8,.7,.15);
  };
  canopy(edge+2.1,W-3,4.4);
  const colours=fleets[fleet];
  let front=edge+4.4;
  if(narrow){
    const n=Math.floor((W-6)/14);
    for(let i=0;i<n;i++)if((i+n)%4!==2||n<4)bus(k,(i-(n-1)/2)*14,front+1.9,pi/2,colours[i%colours.length],accent);
    front+=4;
  }else for(let r=0;r<rows;r++){
    if(r){
      const z=front+1.8;
      box(0xcac4b6,0,1.2,z,W*.8,.5,3);
      canopy(z,W*.8,4);
      front+=4;
    }
    const pitch=5.2,n=Math.floor((W-8)/pitch);
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*pitch,z=front+6;
      if(detail)box(white,x+pitch/2,1.24,z,.16,.06,11);
      if((i*7+r*3+n)%5<2)continue;
      bus(k,x,z,(i*3)%7===0?pi:0,colours[(i+r)%colours.length],accent);
    }
    front+=12.6;
  }
  // Angkot queue on whatever forecourt is left.
  if(van&&front+2.2<d){
    const z=Math.min(d-1.4,front+1.6),n=Math.floor(W*.55/5);
    for(let i=0;i<n;i++)if(i%4!==2)minivan(k,-w+4+i*5,z,pi/2,vans[van]);
  }
  const zs=d-.9,sw=Math.min(20.4,W*.42),xs=w-1.8-sw/2;
  for(const s of [-1,1])box(dark,xs+s*(sw/2-.6),4.6,zs,.6,7.4,.6);
  box(accent,xs,8.2,zs,sw,sw*.18,.55);
  const colour='#'+accent.toString(16).padStart(6,'0');
  text('TERMINAL '+title,xs,8.2,zs+.34,sw*.96,0,colour);
  text('TERMINAL '+title,xs,8.2,zs-.34,sw*.96,pi,colour);
  // Broad halls also carry the name along the fascia.
  if(roof==='glass')text('TERMINAL '+title,hx,top+2.4,zh-1+hall*.3+.1,span*.3,0,colour);
  else if(span>30)text('TERMINAL '+title,hx,H-.6,edge+.55,Math.min(24,span*.6),0,colour);
  if(detail)for(const s of [-1,1])k.tree(s*(w-2.6),-d+3,6);
}

const tng='Tangerang',tgs='Tangerang Selatan dan BSD',dep='Depok',bog='Bogor',bks='Bekasi';
// group, id, map name, x, z, rotation in degrees, half width, half depth, design
const terminals=[
  [tng,'trmSentiong','Terminal Sentiong · Balaraja',-42882.7,-394.8,122,40,10,{title:'SENTIONG',accent:0x2f6f9c,van:'white'}],
  [tng,'trmCimone','Terminal Cimone',-24379,591.3,85,44,24,{title:'CIMONE',accent:0x2b7a58,roof:'gable',van:'blue',span:50}],
  [bog,'trmLeuwiliang','Terminal Bus Leuwiliang',-22967.2,43011.7,-11.8,50,10.5,{title:'LEUWILIANG',accent:0x3f7f4c,roof:'tile',fleet:'coach'}],
  [tgs,'trmPondokCabe','Terminal Tipe A Pondok Cabe',-8939.4,19602.9,-104,42,25,
    {title:'PONDOK CABE',accent:0x3a6f8f,roof:'glass',fleet:'coach',hall:22,span:78,h:11,single:true}],
  [bog,'trmLaladon','Terminal Laladon',-9108.8,43719,190,22,12,{title:'LALADON',accent:0x3f8a4c,roof:'gable',van:'bogor',span:24}],
  [bog,'trmBubulak','Terminal Bubulak',-8947.3,42941.1,-129,38,15,{title:'BUBULAK',accent:0x2c7f86,van:'bogor',roof:'vault',hall:9}],
  [bog,'trmMerdeka','Terminal Merdeka',-5392.4,45453.4,23,17.5,9.5,{title:'MERDEKA',accent:0xb5532f,roof:'tile',span:20}],
  [bog,'trmBojongGede','Terminal Bojong Gede',-4640.5,34238.1,-64.5,25,7.5,{title:'BOJONG GEDE',accent:0x3f8a4c,span:24,hall:4.6}],
  [bog,'trmDamri','Terminal Damri · Bogor',-3223.8,46519.3,21,36,12.5,{title:'DAMRI',accent:0x2b5f9e,fleet:'damri',span:42}],
  [dep,'trmDepokBaru','Terminal Depok Baru',-1433,23284.5,-118.7,30,14.5,{title:'DEPOK BARU',accent:0x2f6fa8,van:'blue',roof:'gable',hall:8}],
  [dep,'trmMargonda','Terminal Depok Margonda',-1196.5,23248.9,62,30,16,
    {title:'DEPOK',accent:0xc0752f,roof:'glass',fleet:'coach',hall:11,h:10,van:'blue'}],
  [bog,'trmCiparigi','Terminal Ciparigi',-2159,39951,180,30,20,{title:'CIPARIGI',accent:0x3f7f4c,roof:'tile',van:'bogor'}],
  [bog,'trmCibinong','Terminal Bus Cibinong',2108.9,31692.7,-49,35,12.5,{title:'CIBINONG',accent:0x2f7f9a,roof:'gable',fleet:'coach'}],
  [bog,'trmSentul','Terminal Sentul City',3271.4,43336.8,199,27,8.5,{title:'SENTUL CITY',accent:0x5a7f3c,fleet:'damri',span:26}],
  [bog,'trmCileungsi','Terminal Cileungsi',14812.2,25066.9,166.4,29,20,{title:'CILEUNGSI',accent:0x2f6f9c,roof:'vault',fleet:'coach',span:44}],
  [bks,'trmKayuringin','Terminal Damri Kayuringin Bekasi',17198,7082,-90,43.5,17.2,
    {title:'DAMRI KAYURINGIN',accent:0x2b5f9e,fleet:'damri',hall:13,span:62}],
  [bks,'trmInduk','Terminal Induk Kota Bekasi',19718.5,7592.3,-109.6,33,26,
    {title:'INDUK BEKASI',accent:0x2f7d5c,roof:'glass',fleet:'coach',h:10,span:56,van:'red'}],
  [tng,'trmRangkas','Terminal Rangkasbitung',-64515.5,18848.2,247,16,9.5,{title:'RANGKASBITUNG',accent:0xa8502f,roof:'tile',span:16}]
];

// Stops of the Sukabumi and Cikampek lines, which the timetable does not cover.
// Only the building and its near platform: the rails come from the map.
function halt(k,{title,accent,modern,hall:[u,v,w,d],platform:[a,b,p,wide=3]}){
  const {box,building,shape,text,detail}=k,out=Math.sign(v-p),turn=out<0?pi:0,mid=(a+b)/2,H=modern?9.4:5.8;
  box(0xaba49a,mid,1.4,p,b-a,1.8,wide);
  box(gold,mid,2.34,p-out*(wide/2-.2),b-a,.08,.24);
  box(accent,mid,6.7,p,(b-a)*.62,.4,wide+.5);
  const n=detail?7:3;
  for(let i=0;i<=n;i++)box(white,mid+(i/n-.5)*(b-a)*.6,4.4,p+out*wide*.3,.3,4.4,.3);
  building(u,v,w,d,H,white,null);
  if(modern){
    box(0xc5cbca,u,H+1,v,w+3,.8,d+3);
    box(accent,u,H+.8,v,w+3.4,.4,d+3.4);
    box(glass,u,H/2+.4,v+out*d/2,w*.5,H*.8,.4);
  }else{
    shape(hip,tile,u,H+2.2,v,w+3,3.8,d+2.6);
    shape(hip,tile,u,H+3,v+out*.8,w*.34,4.2,d+2.4);
  }
  const f=v+out*(d/2+.5),y=modern?6.6:4.9;
  box(white,u,3.5,f+out*.9,w*.6,.35,2.4);
  box(accent,u,y,f,Math.min(18,w*.7),2.5,.7);
  text('STASIUN '+title,u,y,f+out*.42,Math.min(14.5,w*.56),turn);
}
// group, id, map name, x, z and bearing of the track, design in track metres
const halts=[
  [bog,'stPaledang','Stasiun Bogor Paledang',-4918.2,46056.6,-67.4,{title:'BOGOR PALEDANG',accent:0x2f6f9c,modern:true,hall:[-6,21,28,14],platform:[-26,26,11.2]}],
  [bog,'stBatutulis','Stasiun Batutulis',-2813.3,49187.6,-37.9,{title:'BATUTULIS',accent:0x3f7f4c,hall:[-20,-14.4,26,7.6],platform:[-22,24,-8.6,2.6]}],
  [bog,'stCiomas','Stasiun Ciomas',-2004.4,53324.6,-70.4,{title:'CIOMAS',accent:0xb5732f,modern:true,hall:[24,20.5,42,10],platform:[-50,34,12.6]}],
  [bog,'stMaseng','Stasiun Maseng',-2274.8,57658.2,61.4,{title:'MASENG',accent:0x9a5a36,hall:[-18,11.6,24,7.4],platform:[-40,34,5]}],
  [bog,'stCigombong','Stasiun Cigombong',-3562.5,62017.1,-27.4,{title:'CIGOMBONG',accent:0x2f7f8c,hall:[-8,-12.6,28,9],platform:[-42,42,-5]}],
  [bks,'stKedunggedeh','Stasiun Kedunggedeh',47146.5,9811.1,-13.1,{title:'KEDUNGGEDEH',accent:0x3a6f9c,hall:[-3,15.6,34,8],platform:[-46,52,9.2]}]
];

export function transitSites({site}){
  for(const [region,id,name,x,z,angle,w,d,design] of terminals){
    const top=(design.h??8)+7.5;
    site(region,id,name,'transit',x,z,angle*rad,w+1,d+1,top,k=>terminal(k,{w,d,...design}),
      {zoom:Math.max(82,w*2.5),bearing:angle+(design.view??24),pitch:36});
  }
  for(const [region,id,name,x,z,angle,design] of halts){
    const {hall:[u,v,w,d],platform:[a,b]}=design,yaw=angle*rad,c=Math.cos(yaw),n=Math.sin(yaw);
    const out=Math.sign(v),back=v+out*(d/2+3.4),dv=(back-out*2)/2,left=Math.min(a,u-w/2-2.5),right=Math.max(b,u+w/2+2.5),du=(left+right)/2;
    const moved={...design,hall:[u-du,v-dv,w,d],platform:[a-du,b-du,design.platform[2]-dv,design.platform[3]]};
    site(region,id,name,'transit',x+du*c+dv*n,z-du*n+dv*c,yaw,(right-left)/2+1,Math.abs(back-out*2)/2+1,design.modern?14:12,k=>halt(k,moved),
      {zoom:92,bearing:angle+22+(out<0?180:0),pitch:36});
  }
}
