// Diorama Jakarta Pusat — versi ringan
// Data: © OpenStreetMap contributors, Overture Maps Foundation (lihat tools/)
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { G, buildingMaterial, groundMaterial, waterMaterial, roadMaterial, skyDome } from './shaders.js';

// ------------------------------------------------------------------ konstanta peta
const LON0 = 106.83514670871315, LAT0 = -6.181184035345233, KX = 110672.82753326274, KY = 110540;
const ll = (lon, lat) => [(lon - LON0) * KX, (lat - LAT0) * KY]; // -> [timur, utara] meter
const SLAB = 260;           // tebal alas diorama (m)
const $ = id => document.getElementById(id);
const status = t => { $('loadtxt').textContent = t; };
const raf = () => new Promise(r => requestAnimationFrame(r));

let seed = 7;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const hash = i => { let x = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hex = h => new THREE.Color(h);

// ------------------------------------------------------------------ dekode data
async function loadData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Gagal memuat ' + url);
  const buf = new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  let p = 0, lx = 0, ly = 0;
  const vi = () => { let r = 0, s = 1, b; do { b = buf[p++]; r += (b & 127) * s; s *= 128; } while (b & 128); return r % 2 ? -(r + 1) / 2 : r / 2; };
  const pts = () => {
    const n = vi(), a = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { lx += vi(); ly += vi(); a[i * 2] = lx / 2; a[i * 2 + 1] = ly / 2; }
    return a;
  };
  const D = {};
  D.boundary = pts();
  let n = vi(); D.buildings = new Array(n);
  for (let i = 0; i < n; i++) {
    const kind = vi(), h = vi() / 10, nh = vi(), rings = [pts()];
    for (let k = 0; k < nh; k++) rings.push(pts());
    D.buildings[i] = { kind, h, rings };
  }
  for (const key of ['roads', 'rails']) { n = vi(); D[key] = []; for (let i = 0; i < n; i++) D[key].push({ cls: vi(), pts: pts() }); }
  n = vi(); D.waterPolys = [];
  for (let i = 0; i < n; i++) { const nh = vi(), rings = [pts()]; for (let k = 0; k < nh; k++) rings.push(pts()); D.waterPolys.push(rings); }
  n = vi(); D.waterLines = []; for (let i = 0; i < n; i++) D.waterLines.push({ cls: vi(), pts: pts() });
  n = vi(); D.greens = [];
  for (let i = 0; i < n; i++) { const cls = vi(), nh = vi(), rings = [pts()]; for (let k = 0; k < nh; k++) rings.push(pts()); D.greens.push({ cls, rings }); }
  D.trees = pts();
  return D;
}

// ------------------------------------------------------------------ triangulasi
const v2 = (a, i) => new THREE.Vector2(a[i * 2], a[i * 2 + 1]);
function triangulate(rings) {
  const outer = rings[0], n = outer.length / 2;
  if (rings.length === 1 && n === 3) return { flat: outer, idx: [0, 1, 2] };
  if (rings.length === 1 && n === 4) return { flat: outer, idx: [0, 1, 2, 0, 2, 3] };
  const contour = [], holes = [];
  for (let i = 0; i < n; i++) contour.push(v2(outer, i));
  for (let k = 1; k < rings.length; k++) { const h = []; for (let i = 0; i < rings[k].length / 2; i++) h.push(v2(rings[k], i)); holes.push(h); }
  const tris = THREE.ShapeUtils.triangulateShape(contour, holes);
  const all = [...contour, ...holes.flat()], flat = new Float32Array(all.length * 2);
  all.forEach((v, i) => { flat[i * 2] = v.x; flat[i * 2 + 1] = v.y; });
  return { flat, idx: tris.flat() };
}
// geometri datar dari poligon (koordinat timur/utara) pada ketinggian y
function flatGeometry(polys, y) {
  const pos = [], idx = [];
  for (const rings of polys) {
    const { flat, idx: t } = triangulate(rings), base = pos.length / 3;
    for (let i = 0; i < flat.length / 2; i++) pos.push(flat[i * 2], y, -flat[i * 2 + 1]);
    for (let k = 0; k < t.length; k += 3) {
      const a = t[k], b = t[k + 1], c = t[k + 2];
      const cr = (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[b * 2 + 1] - flat[a * 2 + 1]) * (flat[c * 2] - flat[a * 2]);
      cr >= 0 ? idx.push(base + a, base + b, base + c) : idx.push(base + a, base + c, base + b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
  g.setIndex(idx);
  return g;
}
// pita (jalan/sungai/rel) dari polyline
function ribbonGeometry(lines, y) {
  let segs = 0;
  for (const l of lines) segs += l.pts.length / 2 - 1;
  const pos = new Float32Array(segs * 12), rd = new Float32Array(segs * 12), idx = new Uint32Array(segs * 6);
  let v = 0, t = 0;
  for (const { pts, w } of lines) {
    const hw = w / 2;
    let along = 0;
    for (let i = 0; i < pts.length / 2 - 1; i++) {
      let ax = pts[i * 2], ay = pts[i * 2 + 1], bx = pts[i * 2 + 2], by = pts[i * 2 + 3];
      const L = Math.hypot(bx - ax, by - ay) || 1, dx = (bx - ax) / L, dy = (by - ay) / L, px = -dy * hw, py = dx * hw;
      const ext = Math.min(hw * .9, 6);
      ax -= dx * ext; ay -= dy * ext; bx += dx * ext; by += dy * ext;
      const q = [ax - px, ay - py, bx - px, by - py, bx + px, by + py, ax + px, ay + py];
      const al = [along - ext, along + L + ext, along + L + ext, along - ext], ac = [-hw, -hw, hw, hw];
      for (let k = 0; k < 4; k++) {
        pos[v * 3 + k * 3] = q[k * 2]; pos[v * 3 + k * 3 + 1] = y; pos[v * 3 + k * 3 + 2] = -q[k * 2 + 1];
        rd[v * 3 + k * 3] = al[k]; rd[v * 3 + k * 3 + 1] = ac[k]; rd[v * 3 + k * 3 + 2] = hw;
      }
      idx.set([v, v + 1, v + 2, v, v + 2, v + 3], t);
      v += 4; t += 6; along += L;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aRd', new THREE.BufferAttribute(rd, 3));
  const nrm = new Float32Array(pos.length); for (let i = 1; i < nrm.length; i += 3) nrm[i] = 1;
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

// ------------------------------------------------------------------ gedung (satu mesh)
const PAL = [
  { wall: ['#efe6d2', '#f3eadb', '#e8dcc6', '#f2e2cf', '#e6e6e0', '#dfe8ea', '#f0dccb'], roof: ['#c2643c', '#b4532f', '#cf7448', '#a84a2a', '#8e9aa5', '#d08452', '#b9603a'], glass: .12 },
  { wall: ['#e9e5dc', '#dcd8cf', '#ece7dd', '#d6d2c8', '#e3d9c6', '#cdd5da', '#e8e0d0'], roof: ['#bdb8ae', '#a9a49b', '#c9c4ba', '#b3aea4'], glass: .4 },
  { wall: ['#9fb3c3', '#b8c6d0', '#8ea4b6', '#c9d2d8', '#a7b8c2', '#7f96a8', '#d8dde0', '#94a9a8'], roof: ['#8d959c', '#a1a8ae', '#7d868e'], glass: .85 },
  { wall: ['#f4f1ea'], roof: ['#3f8f6a', '#d9b44a', '#2f7d5b'], glass: .05 },
  { wall: ['#f6f6f2'], roof: ['#e4e4de'], glass: .1 },
];
function buildingGeometry(B) {
  let nv = 0, ni = 0;
  for (const b of B) for (const r of b.rings) { const n = r.length / 2; nv += n * 5; ni += n * 6 + n * 3; }
  const pos = new Float32Array(nv * 3), nrm = new Int8Array(nv * 3), col = new Uint8Array(nv * 3), info = new Uint8Array(nv * 4), uu = new Float32Array(nv);
  const idx = new Uint32Array(ni);
  let v = 0, t = 0;
  const c = new THREE.Color();
  B.forEach((b, bi) => {
    const P = PAL[b.kind], r1 = hash(bi), r2 = hash(bi + 7777);
    const wc = hex(P.wall[(r1 * P.wall.length) | 0]), rc = hex(P.roof[(r2 * P.roof.length) | 0]);
    const glass = Math.round(P.glass * 255), h = b.h, r3 = hash(bi + 31337);
    // gaya fasad: 0 jendela kotak, 1 jendela berderet, 2 curtain wall kaca, 3 rangka beton
    const style = b.kind === 0 ? 0 : b.kind === 2 ? (r3 < .7 ? 2 : r3 < .85 ? 1 : 3) : b.kind === 1 ? (h < 12 ? 0 : r3 < .5 ? 1 : r3 < .8 ? 3 : 2) : b.kind === 4 ? 3 : 0;
    const hh = Math.min(255, Math.round(h / 2)), sd = (r3 * 9973 * 255) & 255;
    let u = 0;
    const put = (x, y, z, nx, ny, nz, cc) => {
      pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z;
      nrm[v * 3] = nx * 127; nrm[v * 3 + 1] = ny * 127; nrm[v * 3 + 2] = nz * 127;
      col[v * 3] = cc.r * 255; col[v * 3 + 1] = cc.g * 255; col[v * 3 + 2] = cc.b * 255;
      info[v * 4] = glass; info[v * 4 + 1] = style; info[v * 4 + 2] = hh; info[v * 4 + 3] = sd; uu[v] = u;
      return v++;
    };
    // dinding
    for (const r of b.rings) {
      const n = r.length / 2;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, ax = r[i * 2], ay = r[i * 2 + 1], bx = r[j * 2], by = r[j * 2 + 1];
        const L = Math.hypot(bx - ax, by - ay) || 1, nx = (by - ay) / L, nz = (bx - ax) / L;
        const a0 = put(ax, 0, -ay, nx, 0, nz, wc); u += L; const b0 = put(bx, 0, -by, nx, 0, nz, wc);
        const b1 = put(bx, h, -by, nx, 0, nz, wc); u -= L; const a1 = put(ax, h, -ay, nx, 0, nz, wc); u += L;
        idx[t++] = a0; idx[t++] = b0; idx[t++] = b1; idx[t++] = a0; idx[t++] = b1; idx[t++] = a1;
      }
    }
    // atap
    const { flat, idx: tri } = triangulate(b.rings), base = v;
    u = 0;
    c.copy(rc);
    for (let i = 0; i < flat.length / 2; i++) put(flat[i * 2], h, -flat[i * 2 + 1], 0, 1, 0, c);
    for (let k = 0; k < tri.length; k += 3) {
      const a = tri[k], bb = tri[k + 1], cc = tri[k + 2];
      const cr = (flat[bb * 2] - flat[a * 2]) * (flat[cc * 2 + 1] - flat[a * 2 + 1]) - (flat[bb * 2 + 1] - flat[a * 2 + 1]) * (flat[cc * 2] - flat[a * 2]);
      if (cr >= 0) { idx[t++] = base + a; idx[t++] = base + bb; idx[t++] = base + cc; }
      else { idx[t++] = base + a; idx[t++] = base + cc; idx[t++] = base + bb; }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, v * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm.subarray(0, v * 3), 3, true));
  g.setAttribute('color', new THREE.BufferAttribute(col.subarray(0, v * 3), 3, true));
  g.setAttribute('aInfo', new THREE.BufferAttribute(info.subarray(0, v * 4), 4));
  g.setAttribute('aU', new THREE.BufferAttribute(uu.subarray(0, v), 1));
  g.setIndex(new THREE.BufferAttribute(idx.subarray(0, t), 1));
  g.computeBoundingSphere();
  return g;
}
const U = G;

// ------------------------------------------------------------------ tekstur kecil
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ------------------------------------------------------------------ renderer, kamera
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
let eco = false;
const setPR = () => renderer.setPixelRatio(eco ? 1 : Math.min(devicePixelRatio || 1, 1.5));
setPR();
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfd9ee, 8000, 30000);
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 5, 80000);
const controls = new MapControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = .08;
controls.maxPolarAngle = 1.38;
controls.minDistance = 120;
controls.maxDistance = 24000;
controls.zoomToCursor = true;
const HOME = { pos: new THREE.Vector3(2600, 10200, 11800), tgt: new THREE.Vector3(-300, 0, 300) };
camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt);
const sky = skyDome();
scene.add(sky);
// bloom hanya dipakai saat malam (lampu jendela, jalan, Monas)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), .4, .35, .92);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const sizeAll = () => { renderer.setSize(innerWidth, innerHeight, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); };
addEventListener('resize', () => {
  sizeAll();
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
});

// cahaya
const hemi = new THREE.HemisphereLight(0xdfefff, 0x8a7d6a, 1.3);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 1.5;
scene.add(hemi, sun, sun.target);

// ------------------------------------------------------------------ dunia
const world = new THREE.Group(), tall = new THREE.Group();   // `tall` diskalakan tingginya
scene.add(world); world.add(tall);
const mats = {};
const lam = (color, layer = 0, extra = {}) => new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2, ...extra });

let D, graph, railGraph, B_COUNT = 0;
const labels = [];
const vehicles = [], trains = [];
const VT = {};
let headPts, streetPts, rain;

async function build() {
  status('Mengunduh peta Jakarta Pusat…');
  D = await loadData('data/jakpus.bin.gz');
  await raf();

  // alas diorama mengikuti batas Jakarta Pusat
  status('Membangun alas diorama…');
  const bp = []; for (let i = 0; i < D.boundary.length / 2; i++) bp.push(v2(D.boundary, i));
  const shape = new THREE.Shape(bp);
  const slabG = new THREE.ExtrudeGeometry(shape, { depth: SLAB, bevelEnabled: false, curveSegments: 1 });
  slabG.rotateX(-Math.PI / 2); slabG.translate(0, -SLAB, 0);
  // warna sisi bergradasi tanah
  const sp = slabG.attributes.position, scol = new Float32Array(sp.count * 3);
  const top = hex('#7a5a3c'), bot = hex('#3b2a1d'), tc = new THREE.Color();
  for (let i = 0; i < sp.count; i++) { tc.copy(bot).lerp(top, clamp((sp.getY(i) + SLAB) / SLAB, 0, 1)); scol.set([tc.r, tc.g, tc.b], i * 3); }
  slabG.setAttribute('color', new THREE.BufferAttribute(scol, 3));
  mats.land = groundMaterial('#e4ddcb', { amt: .07, scale: .05, big: .05 });
  mats.soil = new THREE.MeshLambertMaterial({ vertexColors: true });
  const slab = new THREE.Mesh(slabG, [mats.land, mats.soil]);
  slab.receiveShadow = true;
  world.add(slab);
  const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 14, bevelEnabled: false, curveSegments: 1 }).rotateX(-Math.PI / 2).translate(0, -14.05, 0), [mats.land, lam('#6e8f46')]);
  world.add(rim);
  // bayangan lembut di bawah diorama
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sg = sc.getContext('2d'), sgr = sg.createRadialGradient(64, 64, 10, 64, 64, 64);
  sgr.addColorStop(0, 'rgba(0,0,0,.45)'); sgr.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = sgr; sg.fillRect(0, 0, 128, 128);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(17000, 17000), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  under.rotation.x = -Math.PI / 2; under.position.y = -SLAB - 400;
  world.add(under);
  await raf();

  // ruang hijau, air, jalan, rel
  status('Menggambar taman, sungai, dan jalan…');
  const GREENC = ['#a3c77f', '#8fbf6a', '#9ccf7a', '#b5c49a', '#6f9f55', '#d8d2c2'];
  const byCls = {};
  for (const g of D.greens) (byCls[g.cls] ||= []).push(g.rings);
  for (const k in byCls) { const m = new THREE.Mesh(flatGeometry(byCls[k], .3 + k * .05), groundMaterial(GREENC[k], { amt: .16, scale: .12, big: .08, layer: 1, grass: k != 5 })); m.receiveShadow = true; world.add(m); }
  mats.water = waterMaterial(2);
  const wp = new THREE.Mesh(flatGeometry(D.waterPolys, .6), mats.water); wp.receiveShadow = true; world.add(wp);
  const WW = [16, 10, 3.5];
  const wl = new THREE.Mesh(ribbonGeometry(D.waterLines.map(l => ({ pts: l.pts, w: WW[l.cls] })), .65), mats.water); wl.receiveShadow = true; world.add(wl);

  const RW = [22, 20, 16, 12, 9, 6, 4.5];
  const minor = D.roads.filter(r => r.cls >= 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  const major = D.roads.filter(r => r.cls < 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  mats.minor = roadMaterial('#a9a7a0', 'minor', 3); mats.major = roadMaterial('#55595f', 'major', 4);
  for (const [lst, m, y] of [[minor, mats.minor, .9], [major, mats.major, 1.1]]) {
    const r = new THREE.Mesh(ribbonGeometry(lst, y), m); r.receiveShadow = true; world.add(r);
  }
  const rl = new THREE.Mesh(ribbonGeometry(D.rails.map(r => ({ pts: r.pts, w: 4.2 })), 1.3), roadMaterial('#8a7c6d', 'rail', 5));
  rl.receiveShadow = true;
  world.add(rl);
  await raf();

  // gedung
  status(`Membangun ${D.buildings.length.toLocaleString('id-ID')} gedung…`);
  await raf();
  B_COUNT = D.buildings.length;
  const bm = new THREE.Mesh(buildingGeometry(D.buildings), buildingMaterial());
  bm.castShadow = bm.receiveShadow = true;
  tall.add(bm);
  await raf();

  // pohon
  status('Menanam pohon…');
  plantTrees();
  landmarks();
  streetLights();
  await raf();

  status('Menjalankan lalu lintas…');
  graph = makeGraph(D.roads, r => r.cls <= 6);
  railGraph = makeGraph(D.rails.filter(r => r.cls === 0), () => true);
  makeVehicles();
  makeTrains();
  makeRain();
}

// ------------------------------------------------------------------ pohon
function plantTrees() {
  const pts = [];
  for (let i = 0; i < D.trees.length / 2; i++) pts.push([D.trees[i * 2], D.trees[i * 2 + 1]]);
  // sebar di taman & hutan kota
  const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length / 2 - 1; i < r.length / 2; j = i++) { const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  for (const g of D.greens) {
    if (![0, 2, 3, 4].includes(g.cls)) continue;
    const r = g.rings[0];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    const area = (x1 - x0) * (y1 - y0), n = Math.min(900, area / (g.cls === 4 ? 140 : 420));
    for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inside(r, x, y)) pts.push([x, y]); }
  }
  const geo = mergeGeometries([
    new THREE.CylinderGeometry(.35, .5, 4, 5).translate(0, 2, 0),
    new THREE.IcosahedronGeometry(3.2, 0).translate(0, 6, 0),
  ].map(g => g.index ? g.toNonIndexed() : g));
  const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ vertexColors: false }), pts.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  const GR = ['#3f8f3a', '#4f9d3f', '#2f7a3a', '#5aa548', '#3b8a4f', '#4c8f2f'];
  pts.forEach(([x, y], i) => {
    const k = .8 + rnd() * .9;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
    m.compose(p.set(x, 0, -y), q, s.set(k, k * (.9 + rnd() * .4), k));
    im.setMatrixAt(i, m);
    im.setColorAt(i, c.set(GR[(rnd() * GR.length) | 0]));
  });
  im.castShadow = true;
  tall.add(im);
}

// ------------------------------------------------------------------ landmark
function at(lon, lat) { const [e, n] = ll(lon, lat); return new THREE.Vector3(e, 0, -n); }
function landmarks() {
  const stone = lam('#efeae0'), stone2 = lam('#d9d2c3');
  mats.gold = new THREE.MeshLambertMaterial({ color: '#e6b422', emissive: '#7a5200' });
  mats.monas = new THREE.MeshLambertMaterial({ color: '#f4f1ea', emissive: '#000000' });
  // Monas
  const monas = new THREE.Group();
  monas.position.copy(at(106.82715, -6.17539));
  const sq = (rt, rb, h, y, mat) => { const g = new THREE.CylinderGeometry(rt, rb, h, 4, 1); g.rotateY(Math.PI / 4); const me = new THREE.Mesh(g, mat); me.position.y = y + h / 2; me.castShadow = me.receiveShadow = true; monas.add(me); return me; };
  sq(70, 74, 2, 0, stone2);
  sq(30, 40, 15, 2, mats.monas);
  sq(45, 32, 3, 17, mats.monas);
  sq(3.4, 6, 96, 20, mats.monas);
  sq(7, 5, 3, 116, mats.monas);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(4.2, 14, 10), mats.gold);
  flame.position.y = 126; monas.add(flame);
  tall.add(monas);
  labels.push(['Monas', monas.position.clone().setY(140), 1400]);

  // Masjid Istiqlal: kubah di atas tapak gedung dari data
  const ist = D.buildings.find(b => b.kind === 4);
  if (ist) {
    const r = ist.rings[0]; let cx = 0, cy = 0; for (let i = 0; i < r.length; i += 2) { cx += r[i]; cy += r[i + 1]; } cx /= r.length / 2; cy /= r.length / 2;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(23, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), lam('#f7f7f4'));
    dome.position.set(cx, ist.h, -cy); dome.castShadow = true;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(.3, .8, 9, 6), mats.gold); spire.position.set(cx, ist.h + 27, -cy);
    const minaret = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3, 90, 12), lam('#f3f3ee')); minaret.position.set(cx + 70, 45, -cy + 55); minaret.castShadow = true;
    const mt = new THREE.Mesh(new THREE.ConeGeometry(2.6, 10, 12), mats.gold); mt.position.set(cx + 70, 95, -cy + 55);
    tall.add(dome, spire, minaret, mt);
    labels.push(['Masjid Istiqlal', new THREE.Vector3(cx, 70, -cy), 1400]);
  }

  // Bundaran HI
  const hi = new THREE.Group(); hi.position.copy(at(106.82303, -6.19495));
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(42, 42, 1.4, 40), stone); ring.position.y = .7;
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(38, 38, 1.6, 40), mats.water); pool.position.y = .9;
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.6, 18, 12), stone); ped.position.y = 9;
  const fig = new THREE.Mesh(new THREE.BoxGeometry(2.4, 7, 1.6), lam('#8a7350')); fig.position.y = 21.5;
  const arms = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1, .8), lam('#8a7350')); arms.position.y = 25;
  hi.add(ring, pool, ped, fig, arms);
  mats.jet = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, depthWrite: false });
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * Math.PI * 2, j = new THREE.Mesh(new THREE.ConeGeometry(2.2, 12, 8, 1, true), mats.jet);
    j.position.set(Math.cos(a) * 24, 6, Math.sin(a) * 24); hi.add(j);
  }
  hi.children.forEach(c => c.castShadow = true);
  tall.add(hi);
  labels.push(['Bundaran HI', hi.position.clone().setY(40), 900]);

  // Stadion Utama GBK
  const gbk = new THREE.Group(); gbk.position.copy(at(106.80186, -6.21848));
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(150, 160, 34, 64, 1, true), lam('#e9e7e1', 0, { side: THREE.DoubleSide }));
  bowl.position.y = 17; bowl.scale.z = .82;
  const roof = new THREE.Mesh(new THREE.RingGeometry(112, 152, 64), lam('#f5f5f2', 0, { side: THREE.DoubleSide }));
  roof.rotation.x = -Math.PI / 2; roof.position.y = 34; roof.scale.y = .82;
  const stands = new THREE.Mesh(new THREE.CylinderGeometry(118, 70, 26, 64, 1, true), lam('#b8353a', 0, { side: THREE.DoubleSide }));
  stands.position.y = 15; stands.scale.z = .82;
  const field = new THREE.Mesh(new THREE.CircleGeometry(72, 48), lam('#4f9a4a', 1)); field.rotation.x = -Math.PI / 2; field.position.y = 2.2; field.scale.y = .82;
  mats.field = field.material;
  gbk.add(bowl, roof, stands, field);
  gbk.children.forEach(c => { c.castShadow = true; c.receiveShadow = true; });
  tall.add(gbk);
  labels.push(['Gelora Bung Karno', gbk.position.clone().setY(60), 1600]);

  const L = [
    ['Stasiun Gambir', 106.83066, -6.17656, 1200], ['Katedral Jakarta', 106.83326, -6.16926, 900],
    ['Pasar Tanah Abang', 106.81343, -6.18596, 1500], ['Jl. M.H. Thamrin', 106.82290, -6.18660, 1700],
    ['Pasar Senen', 106.84183, -6.17432, 1500], ['Taman Suropati · Menteng', 106.83248, -6.19953, 1500],
    ['Kemayoran', 106.84600, -6.15300, 2500], ['Gedung DPR/MPR', 106.80000, -6.21000, 1500],
    ['Dukuh Atas', 106.82270, -6.20050, 1200], ['Lapangan Banteng', 106.83500, -6.17090, 1000],
  ];
  for (const [t, lon, lat, d] of L) labels.push([t, at(lon, lat).setY(60), d]);
}

// ------------------------------------------------------------------ lampu jalan (titik bercahaya)
const glowTex = glowTexture();
function streetLights() {
  const p = [];
  for (const r of D.roads) {
    if (r.cls > 4) continue;
    const a = r.pts, off = [9, 9, 8, 6, 5][r.cls];
    let carry = 0;
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay);
      if (!L) continue;
      const dx = (bx - ax) / L, dy = (by - ay) / L;
      for (let s = carry; s < L; s += 34) { const side = ((s * 7) | 0) % 2 ? 1 : -1; p.push(ax + dx * s - dy * off * side, 7, -(ay + dy * s + dx * off * side)); }
      carry = (carry - L) % 34; if (carry < 0) carry += 34;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  mats.street = new THREE.PointsMaterial({ size: 26, map: glowTex, color: 0xffc679, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  streetPts = new THREE.Points(g, mats.street);
  streetPts.frustumCulled = false;
  tall.add(streetPts);
}

// ------------------------------------------------------------------ graf jalan
function makeGraph(lines, ok) {
  const nodes = new Map(), edges = [];
  const key = (x, y) => Math.round(x) * 100000 + Math.round(y);
  const node = (x, y) => { const k = key(x, y); let n = nodes.get(k); if (!n) nodes.set(k, n = []); return n; };
  for (const l of lines) {
    if (!ok(l)) continue;
    const a = l.pts, n = a.length / 2, cum = new Float32Array(n);
    for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(a[i * 2] - a[i * 2 - 2], a[i * 2 + 1] - a[i * 2 - 1]);
    if (cum[n - 1] < 1) continue;
    const e = { pts: a, cum, len: cum[n - 1], cls: l.cls, w: [22, 20, 16, 12, 9, 6, 4.5][l.cls] ?? 7 };
    e.n0 = node(a[0], a[1]); e.n1 = node(a[n * 2 - 2], a[n * 2 - 1]);
    e.n0.push(e); e.n1.push(e);
    edges.push(e);
  }
  return { edges, nodes };
}
function samplePt(e, s, out) {
  const c = e.cum, a = e.pts;
  let lo = 0, hi = c.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= s) lo = m; else hi = m; }
  const L = c[hi] - c[lo] || 1, t = clamp((s - c[lo]) / L, 0, 1);
  out[0] = a[lo * 2] + (a[hi * 2] - a[lo * 2]) * t; out[1] = a[lo * 2 + 1] + (a[hi * 2 + 1] - a[lo * 2 + 1]) * t;
  out[2] = (a[hi * 2] - a[lo * 2]) / L; out[3] = (a[hi * 2 + 1] - a[lo * 2 + 1]) / L;
  return out;
}
const CW = [9, 8, 7, 5, 3, 1, .4]; // bobot kelas jalan: kendaraan lebih suka jalan besar
function nextEdge(cur, nodeList, prefMajor) {
  let opts = nodeList.filter(e => e !== cur);
  if (!opts.length) return cur;
  if (prefMajor) { const m = opts.filter(e => e.cls <= 4); if (m.length) opts = m; }
  // lebih suka jalan besar
  let tot = 0; for (const e of opts) tot += CW[e.cls];
  let r = rnd() * tot;
  for (const e of opts) { r -= CW[e.cls]; if (r <= 0) return e; }
  return opts[0];
}

// ------------------------------------------------------------------ kendaraan
function box(w, h, l, y = 0, x = 0) { return new THREE.BoxGeometry(l, h, w).translate(x, y + h / 2, 0); }
const VS = 1.5; // skala kendaraan agar terlihat dari jauh
const VTYPES = {
  car: { geo: () => mergeGeometries([box(1.8, 1, 4.4, .3), box(1.6, .7, 2.3, 1.3, -.2)]), n: 1400, speed: [11, 16], colors: ['#e9ecef', '#22262b', '#9aa3ab', '#c0392b', '#2e86de', '#f1f2f6', '#7f8c8d', '#1f3a5f', '#3a9ad9', '#111'] },
  moto: { geo: () => mergeGeometries([box(.5, .7, 1.9, .3), box(.5, .9, .5, 1, -.1)]), n: 2200, speed: [12, 18], colors: ['#2fa84f', '#2fa84f', '#1d1d1d', '#c0392b', '#e9c46a', '#3a6ea5', '#00aa13'] },
  bajaj: { geo: () => box(1.4, 1.7, 2.6, .3), n: 120, speed: [8, 10], colors: ['#e67e22', '#2e86de'] },
  angkot: { geo: () => box(1.7, 1.8, 4.2, .3), n: 160, speed: [9, 12], colors: ['#2a9fd6', '#e8c21c', '#d8452f', '#3aa55b'] },
  bus: { geo: () => mergeGeometries([box(2.6, 2.7, 12, .4), box(2.62, .9, 11.6, 1.9)]), n: 90, speed: [9, 12], colors: ['#2d6cb5', '#1f5aa6', '#e9762b'], major: true },
};
let density = .6;
function makeVehicles() {
  const edges = graph.edges;
  const pickEdge = major => { for (let k = 0; k < 50; k++) { const e = edges[(rnd() * edges.length) | 0]; if (!major || e.cls <= 4) { if (rnd() < CW[e.cls] / 9) return e; } } return edges[(rnd() * edges.length) | 0]; };
  const c = new THREE.Color();
  for (const [name, T] of Object.entries(VTYPES)) {
    const g = T.geo(); g.scale(VS, VS, VS);
    const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial(), T.n);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false;
    for (let i = 0; i < T.n; i++) {
      const e = pickEdge(T.major);
      vehicles.push({ im, i, e, dir: rnd() < .5 ? 1 : -1, s: rnd() * e.len, v: T.speed[0] + rnd() * (T.speed[1] - T.speed[0]), major: T.major, type: name });
      im.setColorAt(i, c.set(T.colors[(rnd() * T.colors.length) | 0]));
    }
    VT[name] = im;
    tall.add(im);
  }
  const hp = new Float32Array(vehicles.length * 2 * 3), hc = new Float32Array(vehicles.length * 2 * 3);
  const hg = new THREE.BufferGeometry();
  hg.setAttribute('position', new THREE.BufferAttribute(hp, 3).setUsage(THREE.DynamicDrawUsage));
  hg.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  for (let k = 0; k < vehicles.length; k++) { hc.set([1, .93, .75], k * 6); hc.set([1, .15, .1], k * 6 + 3); }
  mats.head = new THREE.PointsMaterial({ size: 9, map: glowTex, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  headPts = new THREE.Points(hg, mats.head);
  headPts.frustumCulled = false;
  tall.add(headPts);
  applyDensity();
}
function applyDensity() {
  for (const [name, T] of Object.entries(VTYPES)) VT[name].count = Math.round(T.n * density);
}
const tmp = [0, 0, 0, 0], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S1 = new THREE.Vector3(1, 1, 1), PV = new THREE.Vector3(), YA = new THREE.Vector3(0, 1, 0);
let rainSlow = 1;
function updateVehicles(dt) {
  const hp = headPts.geometry.attributes.position.array;
  let hk = 0;
  for (const v of vehicles) {
    if (v.i >= v.im.count) continue;
    v.s += v.v * rainSlow * dt;
    while (v.s > v.e.len) {
      v.s -= v.e.len;
      const node = v.dir > 0 ? v.e.n1 : v.e.n0;
      const ne = nextEdge(v.e, node, v.major);
      if (ne === v.e) v.dir = -v.dir;
      else { v.dir = ne.n0 === node ? 1 : -1; v.e = ne; }
    }
    const e = v.e, s = v.dir > 0 ? v.s : e.len - v.s;
    samplePt(e, s, tmp);
    let hx = tmp[2] * v.dir, hy = tmp[3] * v.dir; // arah dalam (timur, utara)
    const off = e.w * (v.type === 'moto' ? .38 : .25);  // lajur kiri
    const x = tmp[0] - hy * off, y = tmp[1] + hx * off;
    Q.setFromAxisAngle(YA, Math.atan2(hy, hx));
    M.compose(PV.set(x, 0, -y), Q, S1);
    v.im.setMatrixAt(v.i, M);
    if (v.type !== 'moto' || (v.i & 1)) {
      hp[hk++] = x + hx * 4; hp[hk++] = 1.6; hp[hk++] = -(y + hy * 4);
      hp[hk++] = x - hx * 4; hp[hk++] = 1.6; hp[hk++] = -(y - hy * 4);
    }
  }
  headPts.geometry.setDrawRange(0, hk / 3);
  headPts.geometry.attributes.position.needsUpdate = true;
  for (const im of Object.values(VT)) im.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ KRL
const CAR_L = 20 * 1.2, CARS = 8;
function makeTrains() {
  if (!railGraph.edges.length) return;
  const g = mergeGeometries([box(3, 3.2, CAR_L - 1.2, .4), box(3.02, .5, CAR_L - 1.4, 1.2), box(3.02, .9, CAR_L - 1.6, 2.2)].map((x, i) => {
    const c = new THREE.Color(['#eef0f2', '#d62828', '#24303c'][i]), n = x.attributes.position.count, a = new Float32Array(n * 3);
    for (let k = 0; k < n; k++) a.set([c.r, c.g, c.b], k * 3);
    x.setAttribute('color', new THREE.BufferAttribute(a, 3)); return x;
  }));
  const n = 10;
  const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }), n * CARS);
  im.frustumCulled = false; im.castShadow = true;
  tall.add(im);
  for (let k = 0; k < n; k++) {
    const t = { im, k, path: [], cum: [0], S: 0, v: 14 + rnd() * 6 };
    resetTrain(t); trains.push(t);
  }
}
function resetTrain(t) {
  const e = railGraph.edges[(rnd() * railGraph.edges.length) | 0];
  t.path = []; t.cum = [0]; t.S = CAR_L * CARS; t.last = e; t.end = rnd() < .5 ? 1 : 0;
  appendEdge(t, e, t.end === 1);
}
function appendEdge(t, e, fwd) {
  const a = e.pts, n = a.length / 2;
  for (let i = 0; i < n; i++) {
    const j = fwd ? i : n - 1 - i, x = a[j * 2], y = a[j * 2 + 1];
    if (t.path.length) { const [px, py] = t.path[t.path.length - 1]; const d = Math.hypot(x - px, y - py); if (d < .01) continue; t.cum.push(t.cum[t.cum.length - 1] + d); }
    t.path.push([x, y]);
  }
  t.last = e; t.endNode = fwd ? e.n1 : e.n0;
}
function trainPos(t, s, out) {
  const c = t.cum; s = clamp(s, 0, c[c.length - 1]);
  let lo = 0, hi = c.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= s) lo = m; else hi = m; }
  const [ax, ay] = t.path[lo], [bx, by] = t.path[hi], L = c[hi] - c[lo] || 1, u = (s - c[lo]) / L;
  out[0] = ax + (bx - ax) * u; out[1] = ay + (by - ay) * u; out[2] = (bx - ax) / L; out[3] = (by - ay) / L;
}
function updateTrains(dt) {
  for (const t of trains) {
    t.S += t.v * dt;
    let guard = 0;
    while (t.S + 50 > t.cum[t.cum.length - 1] && guard++ < 20) {
      const ne = nextEdge(t.last, t.endNode, false);
      if (ne === t.last) { resetTrain(t); break; }
      appendEdge(t, ne, ne.n0 === t.endNode);
    }
    // buang jalur lama
    if (t.path.length > 400) { const cut = 200, d = t.cum[cut]; t.path = t.path.slice(cut); t.cum = t.cum.slice(cut).map(x => x - d); t.S -= d; }
    for (let k = 0; k < CARS; k++) {
      trainPos(t, t.S - k * CAR_L - CAR_L / 2, tmp);
      Q.setFromAxisAngle(YA, Math.atan2(tmp[3], tmp[2]));
      M.compose(PV.set(tmp[0], 1.2, -tmp[1]), Q, S1);
      t.im.setMatrixAt(t.k * CARS + k, M);
    }
  }
  if (trains.length) trains[0].im.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ hujan
const RN = 5000;
function makeRain() {
  const g = new THREE.BufferGeometry(), p = new Float32Array(RN * 6);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage));
  rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfdcea, transparent: true, opacity: .45 }));
  rain.frustumCulled = false; rain.visible = false;
  rain.userData.d = Array.from({ length: RN }, () => [rnd(), rnd(), rnd()]);
  scene.add(rain);
}
function updateRain(t) {
  const dist = camera.position.distanceTo(controls.target), R = clamp(dist * .7, 150, 5000), H = R * 1.2, len = R * .035;
  const p = rain.geometry.attributes.position.array, c = controls.target;
  rain.userData.d.forEach(([a, b, s], i) => {
    const x = c.x + (a - .5) * 2 * R, z = c.z + (b - .5) * 2 * R, y = H - ((t * (H * .9) * (.8 + s * .4) + s * H) % H);
    p.set([x, y, z, x - len * .15, y - len, z], i * 6);
  });
  rain.geometry.attributes.position.needsUpdate = true;
}

// ------------------------------------------------------------------ waktu & langit
const SKY = [
  [0, '#060a1c', '#141a3a'], [4.6, '#070b20', '#1a2046'], [5.4, '#2a2f5e', '#c9826a'], [6.2, '#6f9bd0', '#f6c08a'],
  [7.5, '#6aaee6', '#d4ecfa'], [15.5, '#5fa5e0', '#d7edfa'], [17.3, '#5476b0', '#f5b27a'], [18.1, '#3a3d73', '#e0785a'],
  [18.9, '#141a3e', '#3b3360'], [20, '#060a1c', '#141a3a'], [24, '#060a1c', '#141a3a'],
];
const ca = new THREE.Color(), cb = new THREE.Color();
function skyAt(h) {
  let k = 0; while (k < SKY.length - 2 && SKY[k + 1][0] <= h) k++;
  const [h0, a0, b0] = SKY[k], [h1, a1, b1] = SKY[k + 1], t = (h - h0) / (h1 - h0);
  return [ca.set(a0).lerp(cb.set(a1), t).getHexString(), new THREE.Color(b0).lerp(new THREE.Color(b1), t)];
}
const nightAt = h => h < 5 ? 1 : h < 6.4 ? 1 - (h - 5) / 1.4 : h < 17.6 ? 0 : h < 19 ? (h - 17.6) / 1.4 : 1;
const PHASES = [[4, 'Dini hari'], [5.5, 'Subuh'], [10, 'Pagi'], [15, 'Siang'], [18, 'Sore'], [24, 'Malam']];
const phaseAt = h => PHASES.find(([e]) => h < e)[1];

let minutes = 9 * 60, speed = 4, raining = false, showLabels = true, shadows = true, lastSky = -99, lastShadow = null;
function applyTime() {
  const h = minutes / 60, night = nightAt(h), day = 1 - night;
  U.uNight.value = night;
  if (Math.abs(minutes - lastSky) > .5) {
    lastSky = minutes;
    const [top, bot] = skyAt(h);
    G.uZenith.value.set('#' + top); G.uHorizon.value.copy(bot);
    scene.fog.color.copy(bot);
  }
  // matahari: terbit di timur (06:00) terbenam di barat (18:00); bulan di malam hari
  const a = (h - 6) / 12 * Math.PI, el = Math.sin(a);
  const sunUp = el > -.05;
  const dir = sunUp ? new THREE.Vector3(Math.cos(a), Math.max(.12, el), -.45) : new THREE.Vector3(-.4, .8, .5);
  sun.position.copy(controls.target).addScaledVector(dir.normalize(), 6000);
  sun.target.position.copy(controls.target);
  const warm = clamp(1 - el * 2.2, 0, 1);
  sun.color.setRGB(1, 1 - warm * .25, 1 - warm * .5);
  sun.intensity = sunUp ? 0.4 + 2.2 * clamp(el * 1.6, 0, 1) : .22;
  if (!sunUp) sun.color.setRGB(.6, .7, 1);
  hemi.intensity = .32 + 1.18 * day;
  hemi.color.setRGB(.55 + .4 * day, .62 + .28 * day, 1);
  G.uSunDir.value.copy(dir);
  G.uSunCol.value.copy(sun.color);
  G.uSunAmt.value = sunUp ? clamp(el * 4, 0, 1) * (raining ? .1 : 1) : 0;
  if (raining) { sun.intensity *= .35; hemi.intensity *= .8; G.uZenith.value.lerp(new THREE.Color('#7d8b99'), .6); G.uHorizon.value.lerp(new THREE.Color('#a6b0ba'), .5); lastSky = -99; }
  mats.street.opacity = night * .9;
  mats.major.emissive.setRGB(.2 * night, .12 * night, .05 * night);
  mats.minor.emissive.setRGB(.07 * night, .05 * night, .03 * night);
  mats.head.opacity = Math.min(1, night * 1.2 + (raining ? .3 : 0));
  mats.gold.emissive.setRGB(.48 * night + .1, .33 * night + .06, 0);
  mats.monas.emissive.setRGB(.35 * night, .33 * night, .3 * night);
  mats.field.emissive?.setRGB(.15 * night, .3 * night, .12 * night);
}

// ------------------------------------------------------------------ label
const labelEls = [];
function makeLabels() {
  const wrap = $('labels-layer');
  for (const [t, p, d] of labels) {
    const el = document.createElement('button');
    el.className = 'tag'; el.textContent = t;
    el.onclick = () => flyTo(p.clone().setY(0), d);
    wrap.appendChild(el);
    labelEls.push([el, p]);
  }
}
const PV2 = new THREE.Vector3();
function updateLabels() {
  const hs = U.uHScale.value, placed = [];
  for (const [el, p] of labelEls) {
    PV2.set(p.x, p.y * hs, p.z).project(camera);
    let vis = showLabels && PV2.z < 1 && Math.abs(PV2.x) < 1.1 && Math.abs(PV2.y) < 1.1;
    const x = (PV2.x + 1) / 2 * innerWidth, y = (1 - PV2.y) / 2 * innerHeight, w = el.textContent.length * 7 + 20;
    // label penting didahulukan; label yang bertumpuk disembunyikan
    if (vis && placed.some(r => Math.abs(r[0] - x) < (r[2] + w) / 2 && Math.abs(r[1] - y) < 24)) vis = false;
    if (vis) placed.push([x, y, w]);
    el.style.display = vis ? '' : 'none';
    if (vis) el.style.transform = `translate(-50%,-100%) translate(${x}px,${y}px)`;
  }
}
let fly = null;
function flyTo(tgt, dist) {
  const dir = camera.position.clone().sub(controls.target).normalize();
  fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: tgt.clone().addScaledVector(dir, dist) };
}

// ------------------------------------------------------------------ UI
function ui() {
  $('time').addEventListener('input', e => { minutes = +e.target.value; });
  $('speeds').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    speed = +b.dataset.speed;
    [...$('speeds').children].forEach(x => x.classList.toggle('on', x === b));
  });
  $('density').addEventListener('input', e => { density = e.target.value / 100; applyDensity(); });
  $('hscale').addEventListener('input', e => { U.uHScale.value = +e.target.value; tall.scale.y = +e.target.value; $('hval').textContent = (+e.target.value).toFixed(1) + '×'; lastShadow = null; });
  $('rain').onclick = e => { raining = !raining; rain.visible = raining; rainSlow = raining ? .55 : 1; e.currentTarget.classList.toggle('on', raining); };
  $('labels').onclick = e => { showLabels = !showLabels; e.currentTarget.classList.toggle('on', showLabels); };
  $('shadow').onclick = e => { shadows = !shadows; sun.castShadow = shadows; renderer.shadowMap.needsUpdate = true; scene.traverse(o => o.material && (o.material.needsUpdate = true)); e.currentTarget.classList.toggle('on', shadows); };
  $('eco').onclick = e => { eco = !eco; setPR(); sizeAll(); e.currentTarget.classList.toggle('on', eco); };
  $('collapse').onclick = () => { $('ui').classList.toggle('min'); $('collapse').textContent = $('ui').classList.contains('min') ? '+' : '–'; };
  $('home').onclick = () => { fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: HOME.tgt.clone(), p1: HOME.pos.clone() }; };
  canvas.addEventListener('dblclick', () => $('home').onclick());
}

// ------------------------------------------------------------------ loop
const fpsEl = $('fps');
let last = performance.now(), fN = 0, fT = 0, ecoSkip = 0;
function shadowCam() {
  // kotak bayangan mengikuti area yang sedang dilihat; peta hanya dirender ulang bila perlu
  const dist = camera.position.distanceTo(controls.target), R = clamp(dist * .9, 400, 7000);
  const key = [Math.round(controls.target.x / (R * .1)), Math.round(controls.target.z / (R * .1)), Math.round(Math.log(R) * 8), Math.round(minutes / 4), sun.castShadow, tall.scale.y].join();
  if (key === lastShadow) return;
  lastShadow = key;
  const c = sun.shadow.camera;
  c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 14000;
  c.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
}
function loop(now) {
  requestAnimationFrame(loop);
  const ms = now - last;
  if (eco && ms < 31) return;
  last = now;
  const dt = Math.min(ms / 1000, .1);
  minutes = (minutes + speed * dt) % 1440;
  if (fly) {
    fly.t = Math.min(1, fly.t + dt / 1.6); const k = fly.t * fly.t * (3 - 2 * fly.t);
    controls.target.lerpVectors(fly.t0, fly.t1, k); camera.position.lerpVectors(fly.p0, fly.p1, k);
    if (fly.t >= 1) fly = null;
  }
  controls.update();
  const dist = camera.position.distanceTo(controls.target);
  camera.near = clamp(dist * .02, 2, 300); camera.far = dist * 6 + 20000; camera.updateProjectionMatrix();
  scene.fog.near = dist * 1.4 + 2000; scene.fog.far = dist * 4 + 16000;
  applyTime();
  updateVehicles(dt);
  updateTrains(dt);
  if (raining) updateRain(now / 1000);
  shadowCam();
  G.uTime.value = now / 1000;
  sky.position.copy(camera.position); sky.scale.setScalar(camera.far * .9);
  const nt = G.uNight.value;
  if (nt > .05 && !eco) { bloom.strength = .5 * nt; composer.render(); }
  else renderer.render(scene, camera);
  updateLabels();
  const m = Math.floor(minutes);
  $('clock').textContent = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  $('phase').textContent = phaseAt(minutes / 60) + (raining ? ' · hujan' : '');
  if (document.activeElement !== $('time')) $('time').value = m;
  fN++; fT += ms;
  if (fT > 500) { fpsEl.textContent = Math.round(fN * 1000 / fT) + ' fps'; fN = 0; fT = 0; }
}

build().then(() => {
  makeLabels(); ui();
  $('stats').textContent = `${B_COUNT.toLocaleString('id-ID')} gedung · ${D.roads.length.toLocaleString('id-ID')} ruas jalan · ${vehicles.length.toLocaleString('id-ID')} kendaraan`;
  $('loading').classList.add('done');
  requestAnimationFrame(loop);
}).catch(e => { console.error(e); status('Gagal: ' + e.message); });
