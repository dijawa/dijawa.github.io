import * as THREE from 'three';
import { districtMaterial, groundMaterial } from './shaders.js';

// Lapis regional memakai tapak berorientasi. Detail pusat dipertahankan terpisah.
export async function loadRegion() {
  const response = await fetch('data/dki.bin.gz');
  if (!response.ok) throw Error('Gagal memuat data DKI Jakarta');
  const buf = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const size = new DataView(buf).getUint32(0, true);
  const region = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, size)));
  let offset = 4 + size;
  for (const tile of region.tiles) {
    tile.blocks = new Int16Array(buf, offset, tile.count * 6);
    offset += tile.blocks.byteLength;
  }
  if (offset !== buf.byteLength) throw Error('Ukuran data DKI tidak sesuai');
  return region;
}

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
  const island = tile.y > 12000;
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

export function addDistricts(region, world, tall, mats, ribbon, flat, makeRail, treeTemplate, inside) {
  const geo = blockGeometry(), material = districtMaterial();
  const greens = groundMaterial('#658341', { amt:.32, scale:.14, grass:true, layer:1 });
  const rail = makeRail();
  const roads = [], rails = [];
  let buildings = 0;
  const size = new THREE.Vector3(), matrix = new THREE.Matrix4(), color = new THREE.Color();
  const palette = ['#a45d44','#555b66','#7e4033','#747275','#a9522e','#55545a','#ba684a','#434a53'];
  const widths = [22,20,16,12,9,6,4.5,4.2,9];
  const layers = [];
  for (const tile of region.tiles) {
    const { blocks, count, x, y } = tile;
    const group = new THREE.Group();
    group.position.set(x,0,-y);
    world.add(group);
    const add = (geometry, mat) => {
      const mesh = new THREE.Mesh(geometry.translate(-x,0,y), mat);
      mesh.receiveShadow = true;
      group.add(mesh);
    };
    const lines = [[],[],[],[]], trees = [];
    for (const [cls,pts] of tile.roads) {
      const layer = cls <= 4 ? 0 : cls <= 6 ? 1 : cls - 5;
      lines[layer].push({pts,w:widths[cls]});
      if (cls < 5) roads.push({pts,cls});
      if (cls === 7) rails.push({pts,cls:0});
      if (cls > 0 && cls < 5) {
        for (let j = 2; j < pts.length; j += 2) {
          const dx = pts[j]-pts[j-2], dy = pts[j+1]-pts[j-1], len = Math.hypot(dx,dy);
          const off = widths[cls] / 2 + 3;
          for (let k = 10; k < len; k += 31) {
            trees.push([pts[j-2]+(k*dx-off*dy)/len,pts[j-1]+(k*dy+off*dx)/len]);
          }
        }
      }
    }
    const materials = [mats.major,mats.minor,rail,mats.water];
    lines.forEach((rows,i) => {
      if (rows.length) add(ribbon(rows,[1.1,.9,1.3,.65][i]),materials[i]);
    });
    if (tile.green.length) add(flat(tile.green.map(p=>[p]),.3),greens);
    if (tile.water.length) add(flat(tile.water.map(p=>[p]),.6),mats.water);
    vegetation(region, tile, trees, inside);
    const forest = new THREE.InstancedMesh(treeTemplate.geometry, treeTemplate.material, trees.length);
    trees.forEach(([e,n],i) => {
      const s = .8 + (i%7)*.08;
      forest.setMatrixAt(i,matrix.makeScale(s,s,s).setPosition(e-x,0,y-n));
      forest.setColorAt(i,color.set(i%2 ? '#50752c' : '#6e8b35'));
    });
    group.add(forest);
    const mesh = new THREE.InstancedMesh(geo,material,count);
    mesh.position.copy(group.position);
    mesh.receiveShadow = forest.receiveShadow = true;
    // Gedung terbesar ditaruh di depan buffer untuk tampilan jarak jauh.
    let front = 0, back = count;
    for (let j = 0; j < blocks.length; j += 6) {
      let w = blocks[j+2]/4, d = blocks[j+3]/4, angle = blocks[j+4]/1000;
      if (d > w) { [w,d] = [d,w]; angle += Math.PI/2; }
      const h = blocks[j+5]/10, i = h > 14 || w*d > 480 || j%24 === 0 ? front++ : --back;
      matrix.makeRotationY(angle).scale(size.set(w,h,d)).setPosition(blocks[j]/2,0,-blocks[j+1]/2);
      mesh.setMatrixAt(i,matrix);
      mesh.setColorAt(i,color.set(h > 11 ? '#616976' : palette[(j/6)%palette.length]));
    }
    mesh.computeBoundingSphere();
    buildings += count;
    tall.add(mesh);
    layers.push({mesh,group,forest,front,count});
  }
  return {
    buildings, roads, rails,
    update(target, height, eco) {
      for (const {mesh,group,forest,front,count} of layers) {
        const dist = target.distanceTo(mesh.position);
        const close = dist < 3200 + height;
        mesh.visible = group.visible = dist < 3800 + height * Math.max(3.4, innerWidth/innerHeight);
        mesh.count = height > 11500 || eco ? front : count;
        forest.visible = close && height < 6200 && !eco;
        mesh.castShadow = forest.castShadow = close && height < 6000;
      }
    }
  };
}
