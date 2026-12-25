// Houses of the countryside, from Merak to Banyuwangi. The map tiles know where
// a house stands and how large it is. What it looks like depends on where that
// is: `lookOf` gives the forms and colours of a tile, and `typicalHouses` picks
// the houses that src/models/rumah.js draws in the form of their region. The
// others keep the plain hipped roof, in the same colours. Colours come from
// photographs of the villages, and which house has which form is an estimate.
import * as THREE from 'three';

const WEST=106.83514670871315,NORTH=-6.181184035345233;
export const degrees=(x,n)=>[WEST+x/110672.82753326274,NORTH+n/110540];

// Order of the roof codes in tools/build_clusters.py: white, light, grey, dark,
// brown, then orange, tan, blue. Forms with their share among the houses.
const roofs=text=>text.split(' ').map(hex=>new THREE.Color('#'+hex).toArray());
const walls=text=>text.split(' ').map(hex=>parseInt(hex,16));
export const looks={
  banten:{forms:[['kampung',.26],['panggung',.12]],
    roofs:roofs('b4aa98 a08d7a 857468 55483f 7c4a35 a4603f 9c7a5c 6f7a80'),walls:walls('ece5d6 d9e4d8 b99c6c f0dfc0')},
  sunda:{forms:[['julang',.2],['panggung',.14],['kampung',.16]],
    roofs:roofs('9d968a 8a8177 6e6863 45403c 5f4033 7a4936 7d6b59 5f6e78'),walls:walls('b79a68 c8ae7c e8e3d6 d8cfb8')},
  baduy:{forms:[['baduy',1]],
    roofs:roofs('85765f 7b6c57 6d604f 564b3f 65553f 786851 80705a 6d604f'),walls:walls('8a6b47 7c5d3d 997a52')},
  jawa:{forms:[['joglo',.1],['limasan',.3],['kampung',.22]],
    roofs:roofs('a4907c 8c7663 725d4f 4d403a 75422f 8d523b 8b684f 6b5f57'),walls:walls('ece5d6 dfe6d4 f1e1c1 7d5638 a8694c')},
  timur:{forms:[['limasan',.24],['kampung',.26]],
    roofs:roofs('c4ab92 ae9079 8d6f5d 604a3f 86492f ad5936 a97650 7b6d64'),walls:walls('eee6d8 d5e2dc f0dcc0 c9d6e4')},
  madura:{forms:[['bangsal',.62]],
    roofs:roofs('d9b68e c89a70 a5775a 74513f a85a34 cc6f3c c48a58 94735f'),walls:walls('f0e8da ebcfc2 dbe7dc f0dca8')},
  tengger:{forms:[['tengger',.8]],
    roofs:roofs('c3cccd a7b3b8 7d8990 4a4f54 673b32 8a4938 9a9f9d 3c6d94'),walls:walls('dcb64e 63a294 cb7561 86acd0 ebe5d6 9a6a42')},
  osing:{forms:[['osing',.56],['kampung',.14]],
    roofs:roofs('c0a88a b0906f 8f735c 5f4b3f 875a3e a9764f b08a66 7c7168'),walls:walls('8f5a36 a56c41 7a4a2d e6dccb')}
};
const within=(lon,lat,w,s,e,n)=>lon>w&&lon<e&&lat>s&&lat<n;
const places={banten:'banten',sukabumi:'sunda',priangan:'sunda',bd:'sunda',jatengbarat:'jawa',semarang:'jawa',muria:'jawa',jogjasolo:'jawa',karimunjawa:'jawa',
  madiun:'timur',malang:'timur',surabaya:'timur',jember:'timur',ujungtimur:'timur',madura:'madura',kangean:'madura',masalembu:'madura',bawean:'madura'};
// The name of the look of a tile, or null for the towns with measured roofs.
export function lookOf({id,bounds:[x0,n0,x1,n1]}) {
  const x=(x0+x1)/2,n=(n0+n1)/2,[lon,lat]=degrees(x,n),region=/^[a-z]*/.exec(id)[0];
  if(region==='jk'||region==='pik')return null;
  // Bandung and Cirebon, see AREAS in tools/build_clusters.py.
  if(x>76600&&x<96200&&n>-86200&&n<-74600||x>186400&&x<194800&&n>-66400&&n<-55900)return null;
  if(within(lon,lat,106.17,-6.77,106.29,-6.585))return 'baduy';
  if(within(lon,lat,112.84,-8.04,113.05,-7.85))return 'tengger';
  if(within(lon,lat,114.2,-8.42,114.42,-8.05))return 'osing';
  if(region==='cb')return lat<-6.82?'sunda':'jawa';
  if(!region){
    if(x>-50000&&x<51000&&n>-46000&&n<12000)return null;
    return n<-40000?'sunda':'banten';
  }
  return places[region]??null;
}

// The same place always gives the same number, on every device.
export function chance(x,n,salt=0) {
  let h=Math.imul(Math.round(x*2)+salt*7919,374761393)+Math.imul(Math.round(n*2),668265263);
  h=Math.imul(h^h>>>13,1274126177);
  return ((h^h>>>16)>>>0)/4294967296;
}

const CODES=[1,2,3,4,5,-1,-2,-3];
export const codeAt=angle=>CODES.indexOf(Math.round(angle/2000/Math.PI));
// Rows of the blocks in a tile that get the form of their region: [block, form].
// Only low houses of a usual size, and hardly any where a village turns to town.
const CELL=250, TOWN=170;
// `small` houses are those below 80 m2, see src/kecil.js.
export function typicalHouses(tile,name,small=false) {
  const look=looks[name],{blocks,x,y}=tile,out=[];
  if(!look)return out;
  const counts=new Map(),key=j=>Math.floor((x+blocks[j]/2)/CELL)*65536+Math.floor((y+blocks[j+1]/2)/CELL);
  for(let j=0;j<blocks.length;j+=6)counts.set(key(j),(counts.get(key(j))??0)+1);
  for(let j=0;j<blocks.length;j+=6){
    const w=blocks[j+2]/4,d=blocks[j+3]/4,long=Math.max(w,d),short=Math.min(w,d);
    if(blocks[j+5]>90||long<(small?6:7)||long>27||short<(small?4.4:5.4)||short>17||long>short*3.2)continue;
    const near=counts.get(key(j));
    if(near>TOWN)continue;
    const e=x+blocks[j]/2,n=y+blocks[j+1]/2;
    let at=chance(e,n)*(near>TOWN*.65?2:1);
    for(const [form,share] of look.forms){
      // A joglo is wide in both directions.
      if((at-=share)<0){
        out.push([j,form==='joglo'&&(small||long>short*1.7)?'limasan':form]);
        break;
      }
    }
  }
  return out;
}

// Tells whether a small building fits: off the houses, and off the streets.
// `side` tells whether the front of a house at an angle faces the nearest one.
export function plotFinder(tile,widths,taken) {
  const cell=40,houses=new Map(),streets=new Map(),key=(x,n)=>Math.floor(x/cell)*131072+Math.floor(n/cell);
  const put=(map,x,n,item)=>{const k=key(x,n);if(!map.has(k))map.set(k,[]);map.get(k).push(item);};
  const near=(map,x,n)=>{
    const out=[];
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)out.push(...map.get(key(x+i*cell,n+j*cell))??[]);
    return out;
  };
  const {blocks}=tile;
  for(let j=0;j<blocks.length;j+=6){
    const a=blocks[j+4]/1000,x=tile.x+blocks[j]/2,n=tile.y+blocks[j+1]/2;
    put(houses,x,n,[x,n,blocks[j+2]/8,blocks[j+3]/8,Math.cos(a),Math.sin(a)]);
  }
  for(const [cls,pts] of tile.roads)for(let j=2;j<pts.length;j+=2){
    const x=pts[j-2],n=pts[j-1],dx=pts[j]-x,dn=pts[j+1]-n,steps=Math.ceil(Math.hypot(dx,dn)/5)||1;
    for(let i=0;i<=steps;i++)put(streets,x+dx*i/steps,n+dn*i/steps,[x+dx*i/steps,n+dn*i/steps,widths[cls]/2+.5]);
  }
  const rings=tile.water;
  const wet=(x,n)=>rings.some(r=>{
    let odd=false;
    for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>n)!==(r[j+1]>n)&&x<(r[j]-r[i])*(n-r[i+1])/(r[j+1]-r[i+1])+r[i])odd=!odd;
    return odd;
  });
  return {
    side(x,n,a) {
      let best=1e9,front=true;
      for(const [u,v] of near(streets,x,n)){
        const away=(u-x)**2+(v-n)**2;
        if(away<best){best=away;front=Math.sin(a)*(u-x)-Math.cos(a)*(v-n)>=0;}
      }
      return front;
    },
    open(x,n,r) {
      if(taken(x,-n)||near(houses,x,n).some(([u,v,w,d,c,s])=>
        Math.hypot(Math.max(0,Math.abs((x-u)*c+(n-v)*s)-w),Math.max(0,Math.abs((n-v)*c-(x-u)*s)-d))<r))return false;
      if(near(streets,x,n).some(([u,v,w])=>Math.hypot(x-u,n-v)<w+r+1)||wet(x,n))return false;
      put(houses,x,n,[x,n,r*.7,r*.7,1,0]);
      return true;
    }
  };
}

// The colour that Palette in tools/build_wilayah.py gives a small building here,
// as a roof code. A block keeps it as whole turns of its angle.
const SHARES=[[-1,.4],[5,.2],[3,.23],[4,.07],[1,.05],[-2,.03],[2,.02]];
export function codeOf(x,n) {
  let at=chance(x,n,5);
  for(const [code,part] of SHARES)if((at-=part)<0)return code;
  return -1;
}
