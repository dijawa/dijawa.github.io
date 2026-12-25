import * as THREE from 'three';
import { mapBounds } from './viewport.js';
import { splitLines, ribbonGeometry } from './ribbons.js';
import { roadMaterial } from './shaders.js';
import { drape, overBridges } from './relief.js';
import { catenary } from './models/utilities.js';

const cube=new THREE.BoxGeometry();
const finish=new THREE.MeshLambertMaterial({color:0xffffff});
const finishDouble=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});

// Platforms face the tangent of their actual track. Local X runs along it.
function structure(parts,p,cutaway) {
  const {x,n,dx,dn,y,mode,color}=p, bus=(mode==='tj'||mode==='bus'), underground=y<0;
  const angle=Math.atan2(dn,dx);
  const base=Math.max(1.38,y);
  function block(l,h,w,u,v,d,tint) {
    parts.push([new THREE.Matrix4().makeRotationY(angle).scale(new THREE.Vector3(l,h,w))
      .setPosition(x+u*dx-d*dn,base+v,-n-u*dn-d*dx),tint]);
  }
  if(p.pier&&mode==='whoosh') {
    // Round-ended pier under a box girder that slopes in below the deck.
    block(2.2,y-3.2,4.6,0,-(y-3.2)/2-3.2,0,0xb3babd);
    block(2.9,1.3,6.6,0,-3.1,0,0xc3c9cb);
    return;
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

// Cross-section of the high-speed viaduct: [across, up] from the rail bed.
const viaduct=[[-5.5,.82],[-5.7,.82],[-5.7,-.75],[-2.9,-1.2],[-2.4,-2.9],[2.4,-2.9],[2.9,-1.2],[5.7,-.75],[5.7,.82],[5.5,.82],[5.5,-.5],[-5.5,-.5],[-5.5,.82]];
// Trough of the city lines: low walls beside the rails, a tapered underside.
const trough=[[-4.5,1.02],[-4.78,1.02],[-4.78,-.3],[-3.3,-1],[3.3,-1],[4.78,-.3],[4.78,1.02],[4.5,1.02],[4.5,-.12]];
const HIGH=6;
// The parts of a line that stand on piers.
export function raised(rows,elevation) {
  const out=[];
  for(const {pts,w} of rows){
    let run=null;
    for(let i=0;i<pts.length;i+=2){
      if(elevation(pts[i],pts[i+1])<HIGH){run=null;continue;}
      if(!run)out.push(run={pts:[],w});
      run.pts.push(pts[i],pts[i+1]);
    }
  }
  return out.filter(r=>r.pts.length>3);
}
const barrier=new THREE.Color(0xc5cbcd),soffit=new THREE.Color(0xa9b1b4);
function girder(rows,elevation,section=viaduct) {
  const position=[],color=[],index=[];
  for(const {pts} of rows)for(let i=0;i<pts.length;i+=2) {
    const a=Math.max(0,i-2),b=Math.min(pts.length-2,i+2);
    const dx=pts[b]-pts[a],dn=pts[b+1]-pts[a+1],len=Math.hypot(dx,dn)||1;
    const y=elevation(pts[i],pts[i+1]),first=position.length/3;
    for(let k=0;k<section.length;k++) {
      const [u,h]=section[k];
      position.push(pts[i]-dn/len*u,y+h,-pts[i+1]-dx/len*u);
      const c=h<-.9?soffit:barrier;
      color.push(c.r,c.g,c.b);
      if(i&&k){const q=first+k;index.push(q-1,q,q-section.length,q-1,q-section.length,q-section.length-1);}
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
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
    'krl:cikarang-n':data.routes.find(r=>r.id==='krl:priok')?.paths[0].calls[1][0]};
  const sharedFrom={'krl:cikarang-n':'osm:4797813240'};
  for(const route of data.routes) {
    const bus=(route.mode==='tj'||route.mode==='bus');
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
            structures.push({x,n,y:height,dx,dn,pier:true,mode:route.mode,routes:[route],elevated:route.deck && route});
          nextPier+=route.mode==='whoosh'?32:36;
        }
      }
      const bounds=row=>mapBounds(row.pts,18,36);
      const sectionsOfTrack=splitLines(physical);
      if(route.mode==='krl'||route.mode==='whoosh'){
        const stops=path.calls.map(([id])=>data.stops[id].anchor);
        stops.push(...(path.crossings??[]));
        view.batch(world,sectionsOfTrack,bounds,rows=>catenary(rows,y,stops),
          {level:v=>v.height<(v.eco?460:1150)?1:0});
      }
      view.batch(world,sectionsOfTrack,bounds,rows=>{
        const g=new THREE.Group();
        const base=new THREE.Mesh(drape(ribbonGeometry(rows,(x,n)=>y(x,n)-(bus ? .035 : .48),'rail')),bus?asphalt:deck);
        base.receiveShadow=true;
        g.add(base);
        if(!bus) {
          const bed=new THREE.Mesh(drape(ribbonGeometry(rows,y,'rail')),tracks);
          bed.receiveShadow=true;
          g.add(bed);
        }
        return g;
      },{level:v=>v.height<8500?(route.deck?v.scale:1):0});
      // The girder and noise barriers of the high-speed viaduct.
      if(route.mode==='whoosh')view.batch(world,sectionsOfTrack,bounds,rows=>{
        const mesh=new THREE.Mesh(drape(girder(rows,y)),finishDouble);
        mesh.castShadow=mesh.receiveShadow=true;
        return mesh;
      },{level:v=>v.height<5200?1:0});
      if(route.mode==='lrt'||route.mode==='mrt')view.batch(world,raised(sectionsOfTrack,y),bounds,rows=>{
        const mesh=new THREE.Mesh(drape(girder(rows,y,trough)),finishDouble);
        mesh.castShadow=mesh.receiveShadow=true;
        return mesh;
      },{level:v=>!v.eco&&!v.phone&&v.height<3200?v.scale:0});
      // Highlight is a map overlay. It also traces the underground MRT section.
      const sections=splitLines([{pts:route.mode==='kai'?overBridges(points):points,w:6}]);
      view.batch(world,sections,bounds,(rows,mode)=>{
        const geo=drape(ribbonGeometry(rows.map(row=>({...row,w:mode===1?1.25:mode===2?14:65})),(x,n)=>Math.max(2,y(x,n)+.4),'rail'));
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
