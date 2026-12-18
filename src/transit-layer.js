import * as THREE from 'three';
import { mapBounds } from './viewport.js';
import { splitLines, ribbonGeometry } from './ribbons.js';
import { roadMaterial } from './shaders.js';
import { catenary } from './models/utilities.js';

const cube=new THREE.BoxGeometry();
const finish=new THREE.MeshLambertMaterial({color:0xffffff});

// Platforms face the tangent of their actual track. Local X runs along it.
function structure(parts,p,cutaway) {
  const {x,n,dx,dn,y,mode,color}=p, bus=mode==='tj', underground=y<0;
  const angle=Math.atan2(dn,dx);
  const base=Math.max(1.38,y);
  function block(l,h,w,u,v,d,tint) {
    parts.push([new THREE.Matrix4().makeRotationY(angle).scale(new THREE.Vector3(l,h,w))
      .setPosition(x+u*dx-d*dn,base+v,-n-u*dn-d*dx),tint]);
  }
  if(p.pier) {
    block(1.5,y,1.65,0,-y/2-1,0,0x929da2);
    block(2.4,1.05,8,0,-1.4,0,0xb7c0c5);
    return;
  }
  const len=bus ? 23 : underground ? 15 : mode==='lrt' ? 70 : 115;
  const width=bus ? 3.8 : underground ? 5 : 3.4;
  const roof=bus || underground ? 3.7 : 6.1;
  const sides=bus ? [p.side] : underground ? [10] : [-5.65,5.65];
  for(const d of sides) {
    block(len,1.05,width,0,-.08,d,0xc3c9c5);
    block(len,.13,.25,0,.5,d-Math.sign(d)*(width/2-.18),0xffcb55);
    if(cutaway&&!underground)continue;
    block(len+.6,.43,width+.55,0,roof,d,0xe3e9e7);
    block(len+.7,.35,width+.62,0,roof-.31,d,color);
    const num=Math.ceil(len/8);
    for(let i=0;i<=num;i++) block(.27,roof,.29,(i/num-.5)*(len-1),roof/2,d,0x365162);
    if(bus || underground) {
      block(len*.84,2.45,.14,0,1.84,d+Math.sign(d)*1.54,0x4c8094);
      block(len*.48,.44,.7,0,.88,d+.7,0x27434c);
      block(3.6,.9,.14,0,roof-.95,d-1.32,color);
    } else {
      block(len,1.12,.18,0,1,d+Math.sign(d)*1.54,0x526876);
      block(len*.42,2.1,.26,0,2.1,d+Math.sign(d)*1.54,0x7493a2);
    }
  }
  if(!bus && !underground && !cutaway) {
    block(len*.44,1.1,8.2,0,roof,0,0xb8c5cd);
    block(len*.39,.5,4.8,0,roof+.73,0,0x52748b);
    for(const u of [-len*.38,len*.38])block(1.1,.5,14,u,roof-.36,0,0x6a7681);
    if(y>5)for(const d of [-6,6])block(7,y+1,3.9,len*.29,-y/2,d,0x879ba5);
  }
}

function stationMesh(items,cutaway) {
  const parts=[];
  for(const p of items)structure(parts,p,cutaway);
  // Clone the small cube so releasing a cell never disposes another cell's buffers.
  const mesh=new THREE.InstancedMesh(cube.clone(),finish,parts.length);
  const tint=new THREE.Color();
  parts.forEach(([matrix,color],i)=>{
    mesh.setMatrixAt(i,matrix);
    mesh.setColorAt(i,tint.set(color));
  });
  mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}

export function buildTransitLayer(world,view,data,active,state,elevation) {
  const tracks=roadMaterial('#827f7a','dualRail',4);
  const deck=new THREE.MeshLambertMaterial({color:0x879199});
  const asphalt=new THREE.MeshLambertMaterial({color:0x974441});
  const structures=[];
  for(const {routes,anchor:a,x,n,customStation} of Object.values(data.stops)) {
    if(customStation)continue;
    const route=routes[0], lateral=(n-a.n)*a.dx-(x-a.x)*a.dn;
    structures.push({...a,side:lateral<0 ? -3.8 : 3.8,mode:route.mode,color:route.color,routes,
      elevated:routes.find(r=>r.deck)});
  }
  const drawn=new Set();
  // These services share a right of way. Build the physical rails only once.
  const sharedUntil={'lrt:bekasi':'osm:12260707174','krl:nambo':'krl:CTA',
    'krl:cikarang-n':data.routes.find(r=>r.id==='krl:priok').paths[0].calls[1][0]};
  const sharedFrom={'krl:cikarang-n':'osm:4797813240'};
  for(const route of data.routes) {
    const bus=route.mode==='tj';
    const highlight=new THREE.MeshBasicMaterial({color:route.color,depthTest:false,depthWrite:false,transparent:true,opacity:.83});
    const closeHighlight=new THREE.MeshBasicMaterial({color:route.color,transparent:true,
      depthTest:route.mode!=='mrt',depthWrite:false,opacity:.48});
    for(const path of route.paths) {
      const start=path.calls.find(c=>c[0]===sharedUntil[route.id])?.[1] ?? 0;
      const end=path.calls.find(c=>c[0]===sharedFrom[route.id])?.[1] ?? Infinity;
      const points=path.points;
      const y=(x,n)=>elevation(route,x,n,view.scale);
      const physical=[];
      // Physical sections shared by multiple services need only one bed.
      let current;
      for(let j=2;j<points.length;j+=2) {
        if(route.mode==='kai' || path.dist[j/2]<start || path.dist[j/2-1]>=end)continue;
        const x=points[j-2],n=points[j-1],dx=points[j]-x,dn=points[j+1]-n;
        const len=Math.hypot(dx,dn);
        if(!len)continue;
        const deck=route.deck;
        if(deck && x+dx/2>=deck[0][0] && x+dx/2<=deck.at(-1)[0]) {
          current=null;
          continue;
        }
        const key=[Math.round(x+dx/2),Math.round(n+dn/2),Math.round(y(x,n)),Math.round(len)].join('/');
        if(drawn.has(key)) {current=null;continue;}
        drawn.add(key);
        if(!current) { current={pts:[x,n],w:bus?3.3:8.45};physical.push(current); }
        current.pts.push(x+dx,n+dn);
      }
      let nextPier=19;
      for(let i=1;i<path.dist.length;i++) {
        const len=path.dist[i]-path.dist[i-1];
        const dx=(points[i*2]-points[i*2-2])/len,dn=(points[i*2+1]-points[i*2-1])/len;
        while(nextPier<path.dist[i]) {
          const x=points[i*2]-dx*(path.dist[i]-nextPier),n=points[i*2+1]-dn*(path.dist[i]-nextPier);
          const height=y(x,n);
          if(height>6 && nextPier>=start && nextPier<end && route.mode!=='kai' && path===route.paths[0])
            structures.push({x,n,y:height,dx,dn,pier:true,routes:[route],elevated:route.deck && route});
          nextPier+=36;
        }
      }
      const bounds=row=>mapBounds(row.pts,18,36);
      const sectionsOfTrack=splitLines(physical);
      if(route.mode==='krl'){
        const stops=path.calls.map(([id])=>data.stops[id].anchor);
        stops.push(...(path.crossings??[]));
        view.batch(world,sectionsOfTrack,bounds,rows=>catenary(rows,y,stops),
          {level:v=>v.height<(v.eco?460:1150)?1:0});
      }
      view.batch(world,sectionsOfTrack,bounds,rows=>{
        const g=new THREE.Group();
        const base=new THREE.Mesh(ribbonGeometry(rows,(x,n)=>y(x,n)-(bus ? .035 : .48),'rail'),bus?asphalt:deck);
        base.receiveShadow=true;
        g.add(base);
        if(!bus) {
          const bed=new THREE.Mesh(ribbonGeometry(rows,y,'rail'),tracks);
          bed.receiveShadow=true;
          g.add(bed);
        }
        return g;
      },{level:v=>v.height<8500?(route.deck?v.scale:1):0});
      // Highlight is a map overlay. It also traces the underground MRT section.
      const sections=splitLines([{pts:points,w:6}]);
      view.batch(world,sections,bounds,(rows,mode)=>{
        const geo=ribbonGeometry(rows.map(row=>({...row,w:mode===1?1.25:mode===2?14:65})),(x,n)=>Math.max(2,y(x,n)+.4),'rail');
        const mesh=new THREE.Mesh(geo,mode===1?closeHighlight:highlight);
        mesh.renderOrder=8;
        return mesh;
      },{level:v=>(state.mode || state.route) && active(route) ? (v.height<1400 ? 1 : v.height<6500 ? 2 : 3) : 0});
    }
  }
  view.batch(world,structures,p=>mapBounds([p.x,p.n],24,p.pier?7:65),
    (items,scale)=>stationMesh(items.map(p=>p.elevated ?
      {...p,y:elevation(p.elevated,p.x,p.n,Math.abs(scale))} : p),scale<0),
    {level:v=>v.height<5200?(v.height<60?-v.scale:v.scale):0},650);
}
