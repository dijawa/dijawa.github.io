import { streamDistricts } from './metro.js';
import { addIcons } from './models/regional-icons.js';
import { fitSites } from './models/sites.js';
import { addVenues } from './models/venues.js';
import { addPgn, replacePgnBlocks } from './models/pgn.js';
import { commitInstances } from './viewport.js';
import * as THREE from 'three';
import { fallbackMaterial, fallbackDepth } from './details.js';
import { districtMaterial } from './shaders.js';

// Lapis regional memakai tapak berorientasi. Detail pusat dipertahankan terpisah.
// Atap perisai dan balok berbagi satu mesh. Shader meratakan atap bangunan tinggi.
function blockGeometry() {
  const p = [];
  const a = [-.5,1,-.5], b = [-.5,1,.5], c = [.5,1,.5], d = [.5,1,-.5];
  const l = [-.26,1.34,0], r = [.26,1.34,0];
  for (const [s,t] of [[a,b],[b,c],[c,d],[d,a]]) {
    const u = [s[0],0,s[2]], v = [t[0],0,t[2]];
    p.push(...s,...u,...v,...s,...v,...t);
  }
  p.push(...a,...b,...l, ...b,...c,...r, ...b,...r,...l, ...c,...d,...r, ...d,...a,...l, ...d,...l,...r);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.computeVertexNormals();
  return geo;
}

// Sebar pohon di dalam poligon taman dan pulau, sisakan ruang di tapak bangunan.
function vegetation(region, tile, trees, inside) {
  const island = tile.island;
  const areas = island ? region.land.filter(r => Math.abs(r[0]-tile.x) < 4000 && Math.abs(r[1]-tile.y) < 4000) : tile.green;
  const full = new Set();
  const key = (x,y) => Math.floor(x/7) * 100000 + Math.floor(y/7);
  let seed = (tile.x + tile.y) >>> 0;
  const rand = () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0)/4294967296;
  if (island) {
    for (let i = 0; i < tile.blocks.length; i += 6) {
      const x = tile.x + tile.blocks[i]/2, y = tile.y + tile.blocks[i+1]/2;
      const r = Math.hypot(tile.blocks[i+2],tile.blocks[i+3]) / 8;
      for (let a = -r; a < r+7; a += 7) for (let b = -r; b < r+7; b += 7) full.add(key(x+a,y+b));
    }
  }
  for (const poly of areas) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < poly.length; i += 2) {
      x0 = Math.min(x0,poly[i]); x1 = Math.max(x1,poly[i]);
      y0 = Math.min(y0,poly[i+1]); y1 = Math.max(y1,poly[i+1]);
    }
    const tries = Math.min(3200,(x1-x0)*(y1-y0)/(island ? 290 : 640));
    for (let i = 0; i < tries; i++) {
      const x = x0 + rand()*(x1-x0), y = y0 + rand()*(y1-y0);
      if (island && (x < tile.bounds[0] || y < tile.bounds[1] || x > tile.bounds[2] || y > tile.bounds[3])) continue;
      const k = key(x,y);
      if (!full.has(k) && inside(poly,x,y)) { trees.push([x,y]); full.add(k); }
    }
  }
}

export function addDistricts(region, root, world, tall, mats, {surfaces,rail,inside,onDeck,lights,traffic,addPlaces,addWalks,sites}) {
  addPgn(root, tall);
  const geo = blockGeometry(), material = fallbackMaterial(districtMaterial());
  const size = new THREE.Vector3(), matrix = new THREE.Matrix4();
  const widths = [22,20,16,12,9,6,4.5,4.2,9];
  return streamDistricts(region.tiles,(tile,viewport,slot)=>{
    addVenues(tile,slot,viewport,tall);
    const inIcon=addIcons(tile,slot,viewport,tall);
    const inSite=fitSites(tile,sites,inside);
    replacePgnBlocks(tile);
    const roads=[], lines=[[],[],[],[]];
    const { blocks, count, x, y } = tile;
    for (const [cls,pts] of tile.roads) {
      const layer = cls <= 4 ? 0 : cls <= 6 ? 1 : cls - 5;
      lines[layer].push({pts,w:widths[cls]});
      if (cls < 5) roads.push({pts,cls});
    }
    const local={level:()=>slot.tier<3?1:0};
    surfaces.lines(lines[0],1.1,mats.major,false,viewport);
    surfaces.lines(lines[1],.9,mats.minor,false,viewport,local);
    surfaces.lines(lines[2],1.3,rail,false,viewport);
    surfaces.lines(lines[3],.65,mats.river,false,viewport);
    surfaces.flat(tile.green.map(p=>[p]),.3,mats.park,viewport);
    surfaces.flat(tile.water.map(p=>[p]),.6,mats.water,viewport);
    lights(roads,viewport);
    const removeRoads=traffic.addRoads(slot.entry.id,roads);
    const removePlaces=tile.places && addPlaces(tile.places);
    const removeWalks=tile.walks && addWalks(tile.walks);
    const detach=()=>{removeRoads();removePlaces?.();removeWalks?.();};
    const [x0,y0,x1,y1]=tile.bounds;
    const forestBox=new THREE.Box3(new THREE.Vector3(x0,0,-y1),new THREE.Vector3(x1,32,-y0)).expandByScalar(40);
    const treeGeo=mats.variants[Math.abs(Math.floor(x/1000)+Math.floor(y/1000))%4];
    viewport.add(world,forestBox,()=>{
      const trees=[];
      for(const [cls,pts] of tile.roads) {
        if(cls<1||cls>4)continue;
        for(let j=2;j<pts.length;j+=2) {
          const dx=pts[j]-pts[j-2],dy=pts[j+1]-pts[j-1],len=Math.hypot(dx,dy);
          const off=widths[cls]/2+3;
          for(let k=10;k<len;k+=31) trees.push([pts[j-2]+(k*dx-off*dy)/len,pts[j-1]+(k*dy+off*dx)/len]);
        }
      }
      vegetation(region,tile,trees,inside);
      const mesh=new THREE.InstancedMesh(treeGeo,mats.tree,trees.length);
      const footprints=slot.entry.venues?.map(row=>row[4]) ?? [];
      mesh.userData.trees=trees.filter(([x,n])=>!onDeck(x,n) && !inIcon(x,-n) && !inSite(x,-n) &&
        !footprints.some(([outer,...holes])=>inside(outer,x,-n) && !holes.some(h=>inside(h,x,-n))));
      mesh.position.set(x,0,-y);
      mesh.receiveShadow=true;
      return mesh;
    },{
      level:view=>slot.tier===1 && !view.eco ? 1 : 0,
      update(mesh,view){
        mesh.castShadow=view.height<6000;
        mesh.count=0;
        const trees=mesh.userData.trees;
        for(let i=0;i<trees.length;i++){
          const [e,n]=trees[i];
          if(!view.visible(e,10,-n,24,false))continue;
          const s=.8+(i%7)*.08;
          mesh.setMatrixAt(mesh.count++,matrix.makeScale(s,s,s).setPosition(e-x,0,y-n));
        }
        commitInstances(mesh);
      }
    });

    if (!count)return detach;
    // Batas mencakup sudut bangunan yang menjorok melewati petak dan puncak atap.
    const box=new THREE.Box3();
    const farBlock=j=>blocks[j+5]>140 || blocks[j+2]*blocks[j+3]>7680 || j%24===0;
    const large=j=>blocks[j+5]>190 || blocks[j+2]*blocks[j+3]>18000;
    let farCount=0,largeCount=0;
    for(let j=0;j<blocks.length;j+=6){
      const e=x+blocks[j]/2,z=-y-blocks[j+1]/2;
      const radius=Math.hypot(blocks[j+2],blocks[j+3])/8;
      box.expandByPoint(size.set(e-radius,0,z-radius));
      box.expandByPoint(size.set(e+radius,blocks[j+5]/10+4,z+radius));
      if(farBlock(j))farCount++;
      if(large(j))largeCount++;
    }
    viewport.add(tall,box,mode=>{
      const mesh=new THREE.InstancedMesh(geo,material,mode===3 ? largeCount : mode===2 ? farCount : count);
      mesh.position.set(x,0,-y);
      mesh.customDepthMaterial=fallbackDepth;
      mesh.receiveShadow=true;
      mesh.userData.mode=mode;
      return mesh;
    },{
      scaled:true, level:()=>slot.tier,
      update(mesh,view){
        mesh.castShadow=view.height<6000;
        const full=view.contains(box);
        if(mesh.userData.full && full)return;
        mesh.userData.full=full;
        mesh.count=0;
        for(let j=0;j<blocks.length;j+=6){
          if(mesh.userData.mode===3 ? !large(j) : mesh.userData.mode===2 && !farBlock(j))continue;
          const e=blocks[j]/2,z=-blocks[j+1]/2,h=blocks[j+5]/10;
          let w=blocks[j+2]/4, d=blocks[j+3]/4, angle=blocks[j+4]/1000;
          if(!full&&!view.visible(x+e,h/2,z-y,.5*Math.sqrt(w*w+d*d+h*h)+4))continue;
          if(d>w){[w,d]=[d,w];angle+=Math.PI/2;}
          matrix.makeRotationY(angle).scale(size.set(w,h,d)).setPosition(e,0,z);
          mesh.setMatrixAt(mesh.count++,matrix);
        }
        commitInstances(mesh);
      }
    });
    return detach;
  });
}
