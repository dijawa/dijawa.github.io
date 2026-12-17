/*! Model dan material © 2026 0xNihilist (MIT). Lihat THIRD_PARTY_NOTICES.txt. */
// Diorama DKI Jakarta — versi ringan
// Data: © OpenStreetMap contributors, Overture Maps Foundation (lihat tools/)
import { ribbonGeometry, stitchLines, markJunctions, splitLines } from './ribbons.js';
import { Viewport, mapBounds, commitInstances } from './viewport.js';
import { createFleet, createRailFleet } from './models/fleet.js';
import { loadRegion, addDistricts } from './dki.js';
import { navigation, setupPanel } from './hud.js';
import { createBotany } from './materials/botany.js';
import { masonryTextures } from './materials/architecture.js';
import { cityDetails, fallbackMaterial, fallbackDepth } from './details.js';
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { G, buildingMaterial, groundMaterial, waterMaterial, roadMaterial, skyDome, texGroundMaterial, treeMaterial, TiltShiftShader, SURF } from './shaders.js';

// ------------------------------------------------------------------ konstanta peta
const LON0 = 106.83514670871315, LAT0 = -6.181184035345233, KX = 110672.82753326274, KY = 110540;
const ll = (lon, lat) => [(lon - LON0) * KX, (lat - LAT0) * KY]; // -> [timur, utara] meter
const SLAB = 260;           // tebal alas diorama (m)
const $ = id => document.getElementById(id);
// Persentase berdasarkan tonggak proses, termasuk empat sumber data paralel.
function status(text, percent) {
  if ($('loading').classList.contains('failed')) return;
  $('loadtxt').textContent = text;
  $('percent').textContent = percent + '%';
  $('loadbar').setAttribute('aria-valuenow', percent);
  $('loadbar').style.setProperty('--progress', percent / 100);
}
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
    D.buildings[i] = { id:i, kind, h, rings };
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
// Viaduk lintas Gambir mengikuti jalur peta, dengan ramp di kedua ujung.
function trackHeight(x, north) {
  const ramp = Math.min(THREE.MathUtils.smoothstep(north, 280, 480), 1 - THREE.MathUtils.smoothstep(north, 1840, 2120));
  return 1.3 + (x > -790 && x < -410 ? 10 * ramp : 0);
}
// ------------------------------------------------------------------ gedung (satu mesh)
// kotak pembatas berorientasi minimum (dari arah tiap sisi)
function obb(r) {
  const n = r.length / 2;
  let best = null;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n; let dx = r[j * 2] - r[i * 2], dy = r[j * 2 + 1] - r[i * 2 + 1]; const L = Math.hypot(dx, dy);
    if (L < 0.5) continue; dx /= L; dy /= L;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (let k = 0; k < n; k++) {
      const x = r[k * 2], y = r[k * 2 + 1], a = x * dx + y * dy, b = -x * dy + y * dx;
      if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b;
    }
    const ar = (a1 - a0) * (b1 - b0);
    if (!best || ar < best.ar) best = { ar, dx, dy, a0, a1, b0, b1 };
  }
  if (!best) return null;
  const { dx, dy, a0, a1, b0, b1 } = best, ca = (a0 + a1) / 2, cb = (b0 + b1) / 2;
  let o = { cx: ca * dx - cb * dy, cy: ca * dy + cb * dx, ux: dx, uy: dy, a: (a1 - a0) / 2, b: (b1 - b0) / 2, ar: best.ar };
  if (o.b > o.a) o = { ...o, ux: -dy, uy: dx, a: o.b, b: o.a }; // sumbu u = sisi panjang
  return o;
}
function ringArea(r) { let s = 0; const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; s += r[i * 2] * r[j * 2 + 1] - r[j * 2] * r[i * 2 + 1]; } return s / 2; }
function inPoly(r, x, y) {
  let c = false; const n = r.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}

// Kode bahan atap diteruskan ke shader melalui atribut gaya.
function roofMat(kind, area, a) {
  const small = kind === 0 && area < 90;
  if (kind === 3 || a < (small ? .38 : .08)) return 7;
  if (a < (small ? .72 : .2)) return 8;
  return a < .72 ? 5 : a < .92 ? 6 : 7;
}

function buildingGeometry(B,coarse) {
  // penampung yang bisa tumbuh
  let capacity = Math.max(128, B.length * (coarse ? 18 : 60));
  let pos = new Float32Array(capacity * 3), nrm = new Int8Array(capacity * 3), centers = new Int16Array(capacity * 2), info = new Uint8Array(capacity * 4), uu = new Float32Array(capacity), idx = new Uint32Array(capacity * 2);
  const grow = () => {
    capacity *= 2;
    const g = (A, k) => { const N = new A.constructor(capacity * k); N.set(A); return N; };
    pos = g(pos, 3); nrm = g(nrm, 3); centers = g(centers, 2); info = g(info, 4); uu = g(uu, 1);
  };
  let v = 0, t = 0;
  const I = (...a) => { if (t + a.length > idx.length) { const N = new Uint32Array(idx.length * 2); N.set(idx); idx = N; } for (const x of a) idx[t++] = x; };
  let cur = { style: 0, H: 0, sd: 0 }, u = 0;
  // titik peta (x = timur, y = utara) -> dunia (x, y, -y)
  const put = (x, y, z, nx, ny, nz) => {
    if (v >= capacity) grow();
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = -z;
    nrm[v * 3] = nx * 127; nrm[v * 3 + 1] = ny * 127; nrm[v * 3 + 2] = -nz * 127;
    centers[v*2]=cur.x; centers[v*2+1]=cur.z;
    info[v * 4 + 1] = cur.style; info[v * 4 + 2] = Math.min(255, Math.round(cur.H / 1.5)); info[v * 4 + 3] = cur.sd; uu[v] = u;
    return v++;
  };
  const quad = (a, b, c, d) => I(a, b, c, a, c, d);
  // dinding dari ring, y0..y1; nrmSign -1 untuk sisi dalam parapet
  const walls = (r, y0, y1, sgn = 1) => {
    const n = r.length / 2;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = r[i * 2], ay = r[i * 2 + 1], bx = r[j * 2], by = r[j * 2 + 1];
      const L = Math.hypot(bx - ax, by - ay) || 1, nx = (by - ay) / L * sgn, ny = -(bx - ax) / L * sgn;
      const a0 = put(ax, y0, ay, nx, 0, ny); u += L; const b0 = put(bx, y0, by, nx, 0, ny);
      const b1 = put(bx, y1, by, nx, 0, ny); u -= L; const a1 = put(ax, y1, ay, nx, 0, ny); u += L;
      if (sgn > 0) quad(a0, b0, b1, a1); else quad(a0, a1, b1, b0);
    }
  };
  const flatCap = (rings, y) => {
    const { flat, idx: tri } = triangulate(rings), base = v;
    for (let i = 0; i < flat.length / 2; i++) put(flat[i * 2], y, flat[i * 2 + 1], 0, 1, 0);
    for (let k = 0; k < tri.length; k += 3) {
      const a = tri[k], b = tri[k + 1], c = tri[k + 2];
      const cr = (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[b * 2 + 1] - flat[a * 2 + 1]) * (flat[c * 2] - flat[a * 2]);
      if (cr >= 0) I(base + a, base + b, base + c); else I(base + a, base + c, base + b);
    }
  };
  // ring sisi dalam (inset d meter) untuk parapet
  const inset = (r, d) => {
    const n = r.length / 2, out = new Array(n * 2);
    for (let i = 0; i < n; i++) {
      const p = (i + n - 1) % n, q = (i + 1) % n;
      const e1x = r[i * 2] - r[p * 2], e1y = r[i * 2 + 1] - r[p * 2 + 1], l1 = Math.hypot(e1x, e1y) || 1;
      const e2x = r[q * 2] - r[i * 2], e2y = r[q * 2 + 1] - r[i * 2 + 1], l2 = Math.hypot(e2x, e2y) || 1;
      const n1x = e1y / l1, n1y = -e1x / l1, n2x = e2y / l2, n2y = -e2x / l2;
      let mx = n1x + n2x, my = n1y + n2y; const k = 1 + n1x * n2x + n1y * n2y;
      if (k < 0.3) { mx = n2x; my = n2y; } else { mx /= k; my /= k; }
      out[i * 2] = r[i * 2] - mx * d; out[i * 2 + 1] = r[i * 2 + 1] - my * d;
    }
    return out;
  };
  // atap datar + parapet
  const flatRoof = (rings, h, ph) => {
    if (ph > 0) {
      const top = h + ph;
      for (const r of rings) {
        const ir = inset(r, 0.35);
        walls(ir, h, top, -1);
        const n = r.length / 2;
        const sv = v;
        for (let i = 0; i < n; i++) { put(r[i * 2], top, r[i * 2 + 1], 0, 1, 0); put(ir[i * 2], top, ir[i * 2 + 1], 0, 1, 0); }
        for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(sv + i * 2, sv + i * 2 + 1, sv + j * 2 + 1, sv + j * 2); }
      }
    }
    flatCap(rings, h);
  };
  const N3 = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
    const ux = bx - ax, uy = by - ay, uz = bz - az, wx = cx - ax, wy = cy - ay, wz = cz - az;
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1;
    if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
    return [nx / l, ny / l, nz / l];
  };
  // segi banyak miring (semua titik dalam koordinat peta [x, y, z=utara])
  const face = (pts) => {
    const [nx, ny, nz] = N3(...pts[0], ...pts[1], ...pts[2]);
    // u = jarak sepanjang lisplang (sisi pertama), untuk baris genteng / rusuk seng
    let ex = pts[1][0] - pts[0][0], ez = pts[1][2] - pts[0][2]; const el = Math.hypot(ex, ez) || 1; ex /= el; ez /= el;
    const s = v; for (const p of pts) { u = (p[0] - pts[0][0]) * ex + (p[2] - pts[0][2]) * ez; put(p[0], p[1], p[2], nx, ny, nz); }
    // pastikan menghadap ke atas di ruang dunia (z dibalik)
    const ax = pts[1][0] - pts[0][0], az = -(pts[1][2] - pts[0][2]), bx = pts[2][0] - pts[0][0], bz = -(pts[2][2] - pts[0][2]);
    const up = (az * bx - ax * bz) > 0;
    for (let k = 1; k + 1 < pts.length; k++) up ? I(s, s + k, s + k + 1) : I(s, s + k + 1, s + k);
  };
  const vface = (pts) => { // segitiga tegak (ujung pelana), normal dari geometri
    const [p0, p1, p2] = pts;
    let nx = (p1[2] - p0[2]), nz = -(p1[0] - p0[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const s = v; put(p0[0], p0[1], p0[2], nx, 0, nz); put(p1[0], p1[1], p1[2], nx, 0, nz); put(p2[0], p2[1], p2[2], nx, 0, nz);
    I(s, s + 1, s + 2, s, s + 2, s + 1); // dua sisi
  };
  // atap perisai / pelana di atas OBB
  const pitched = (o, h, gable) => {
    const ov = 0.45, A = o.a + ov, Bb = o.b + ov, rise = clamp(o.b * 0.62, 1.1, 4.2);
    const P = (a, b, y) => [o.cx + o.ux * a - o.uy * b, y, o.cy + o.uy * a + o.ux * b];
    const ys = h - 0.15, yr = h + rise;
    if (gable) {
      const E = o.a + 0.25;
      face([P(-E, -Bb, ys), P(E, -Bb, ys), P(E, 0, yr), P(-E, 0, yr)]);
      face([P(E, Bb, ys), P(-E, Bb, ys), P(-E, 0, yr), P(E, 0, yr)]);
      cur.style = 4;
      vface([P(o.a, -o.b, h), P(o.a, o.b, h), P(o.a, 0, h + rise * o.b / Bb)]);
      vface([P(-o.a, o.b, h), P(-o.a, -o.b, h), P(-o.a, 0, h + rise * o.b / Bb)]);
    } else {
      const R = Math.max(0, A - Bb);
      face([P(-A, -Bb, ys), P(A, -Bb, ys), P(R, 0, yr), P(-R, 0, yr)]);
      face([P(A, Bb, ys), P(-A, Bb, ys), P(-R, 0, yr), P(R, 0, yr)]);
      face([P(A, -Bb, ys), P(A, Bb, ys), P(R, 0, yr)]);
      face([P(-A, Bb, ys), P(-A, -Bb, ys), P(-R, 0, yr)]);
    }
  };
  const box = (x, y, a, b, ux, uy, y0, y1, cap) => {
    const r = [];
    for (const [s, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) r.push(x + ux * a * s - uy * b * q, y + uy * a * s + ux * b * q);
    walls(r, y0, y1); if (cap) flatCap([r], y1);
    return r;
  };
  B.forEach(b => {
    const bi=b.id;
    if(coarse && b.h<14 && bi%4 && Math.abs(ringArea(b.rings[0]))<480)return;
    const r1 = hash(bi), r2 = hash(bi + 7777), r3 = hash(bi + 31337), r4 = hash(bi + 4242), r5 = hash(bi + 999);
    const h = b.h, outer = b.rings[0], n = outer.length / 2;
    // gaya fasad: 0 jendela kotak, 1 pita jendela, 2 curtain wall, 3 rangka beton, 4 polos
    const style = b.kind === 0 ? 0 : b.kind === 2 ? (r3 < .6 ? 2 : r3 < .8 ? 1 : 3) : b.kind === 1 ? (h < 12 ? (r3 < .5 ? 0 : 1) : r3 < .55 ? 1 : r3 < .8 ? 3 : 2) : b.kind === 4 ? 3 : 0;
    cur = { style, H: h, sd: (r3 * 9973 * 255) & 255 };
    u = 0;
    const A = Math.abs(ringArea(outer));
    const o = n <= 80 ? obb(outer) : null, rect = o ? A / (4 * o.a * o.b) : 0;
    cur.x = Math.round(o?.cx ?? outer[0]);
    cur.z = -Math.round(o?.cy ?? outer[1]);
    if(coarse){
      walls(outer,0,h);
      flatCap(b.rings,h);
      return;
    }
    const simple = o && b.rings.length === 1 && rect > 0.72;
    // atap miring: rumah, bangunan rendah, tempat ibadah kecil
    const lowish = b.kind === 0 || (b.kind === 1 && h < 10 && A < 900 && r4 < .55) || (b.kind === 3 && A < 1500);
    if (simple && lowish && o.b >= 1.6 && o.b < 14 && r5 > (b.kind === 0 ? .12 : 0)) {
      walls(outer, 0, h);
      const rm = roofMat(b.kind, A, hash(bi + 555));
      cur.style = rm;
      pitched(o, h, b.kind !== 3 && r4 > .62);
      return;
    }
    // podium + menara untuk gedung tinggi yang denahnya kotak
    if (simple && b.kind === 2 && A > 900 && h > 45 && o.b > 14) {
      const fl = 4, pod = clamp(Math.round(h * 0.22 / fl) * fl, 12, 24);
      cur.style = 1; cur.H = pod + 1.1;
      walls(outer, 0, pod + 1.1);
      flatRoof(b.rings, pod, 1.1);
      // menara: sebagian OBB, digeser ke satu sisi
      const sa = 0.5 + 0.3 * r5, sb = 0.6 + 0.3 * r1, ta = o.a * sa, tb = o.b * sb;
      const off = (o.a - ta) * (r2 * 2 - 1) * 0.8;
      cur.style = style; cur.H = h + 1.2;
      const tr = box(o.cx + o.ux * off, o.cy + o.uy * off, ta, tb, o.ux, o.uy, pod, h + 1.2, null);
      flatRoof([tr], h, 1.2);
      cur.style = 4; cur.H = 0;
      box(o.cx + o.ux * off, o.cy + o.uy * off, ta * 0.45, tb * 0.5, o.ux, o.uy, h, h + 3.5 + 2 * r3, true);
      return;
    }
    // atap datar dengan parapet
    const ph = h >= 6 || b.kind !== 0 ? (h > 40 ? 1.3 : 1.0) : 0.6;
    cur.H = h + ph;
    for (const r of b.rings) walls(r, 0, h + ph);
    if (b.kind === 4) { flatCap(b.rings, h + ph); return; }
    // atap beton datar: abu tua dengan sedikit variasi
    flatRoof(b.rings, h, ph);
    // kotak mesin / tangga di atap
    if (o && h >= 9 && A > 220) {
      cur.style = 4; cur.H = 0;
      const k = A > 2500 ? 3 : A > 800 ? 2 : 1;
      for (let i = 0; i < k; i++) {
        const fa = hash(bi * 7 + i * 3 + 1) * 2 - 1, fb = hash(bi * 11 + i * 5 + 2) * 2 - 1;
        const x = o.cx + o.ux * fa * o.a * 0.55 - o.uy * fb * o.b * 0.55, y = o.cy + o.uy * fa * o.a * 0.55 + o.ux * fb * o.b * 0.55;
        const ba = clamp(o.a * (0.12 + 0.12 * hash(bi + i * 17)), 1.5, 9), bb = clamp(o.b * (0.14 + 0.14 * hash(bi + i * 29)), 1.5, 7);
        if (!inPoly(outer, x, y) || !inPoly(outer, x + o.ux * ba, y + o.uy * ba) || !inPoly(outer, x - o.ux * ba, y - o.uy * ba)) continue;
        box(x, y, ba, bb, o.ux, o.uy, h, h + 2.2 + 2 * hash(bi + i * 13), true);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.slice(0, v * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm.slice(0, v * 3), 3, true));
  g.setAttribute('aCenter', new THREE.BufferAttribute(centers.slice(0,v*2),2));
  g.setAttribute('aInfo', new THREE.BufferAttribute(info.slice(0, v * 4), 4));
  g.setAttribute('aU', new THREE.BufferAttribute(uu.slice(0, v), 1));
  g.setIndex(new THREE.BufferAttribute(v<65535 ? new Uint16Array(idx.subarray(0,t)) : idx.slice(0,t), 1));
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
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.26;
let eco = false;
const setPR = () => renderer.setPixelRatio(eco ? 1 : clamp(devicePixelRatio, 1.25, 1.75));
setPR();
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfd9ee, 8000, 30000);
// Telefoto untuk mempertahankan skala maket saat kamera diputar.
const fov = 9;
let reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(fov / 2));
const camera = new THREE.PerspectiveCamera(fov, innerWidth / innerHeight, 5, 160000);
function syncZoom() {
  fly = null;
  const prev = reach;
  reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.sub(controls.target).multiplyScalar(reach / prev).add(controls.target);
  controls.minDistance = 170 * reach;
  controls.maxDistance = 235000 * reach;
}
const viewDistance = () => camera.position.distanceTo(controls.target) / reach;
const controls = new MapControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = .08;
controls.maxPolarAngle = 1.38;
controls.minDistance = 170 * reach;
controls.maxDistance = 235000 * reach;
controls.zoomToCursor = true;
function vista(x, z, height, bearing, elevation, y = 0, fitWidth = true) {
  const tgt = new THREE.Vector3(x, y, z);
  const distance = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * (fitWidth ? Math.max(1, 1.35 / camera.aspect) : 1);
  const pos = new THREE.Vector3().setFromSphericalCoords(distance, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(bearing)).add(tgt);
  return { pos, tgt };
}
const gambir = () => vista(-540, -940, 840, 48, 35);
const thamrin = () => vista(-1370, 1480, 765, 45, 32, 72);
const overview = () => vista(-630, 4900, 34800, 0, 64);
const areas = {
  gbk:[106.8026,-6.2185,865], scbd:[106.8092,-6.22585,950],
  dukuh:[106.8228,-6.201,850], grogol:[106.79,-6.167,1120],
  banteng:[106.8352,-6.1701,600], senayan:[106.7991,-6.226,920],
  pusat: [106.83008,-6.17212,880], barat:[106.7902,-6.1772,2400],
  utara:[106.851,-6.127,2850], timur:[106.8992,-6.2238,2100],
  selatan:[106.8012,-6.2445,990], seribu:[106.614,-5.746,1350],
  tidung:[106.502,-5.799,2100], pari:[106.619,-5.858,1800],
  sebira:[106.46094,-5.20471,1250]
};
const HOME = gambir();
camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt);
const sky = skyDome();
scene.add(sky);
// bloom hanya dipakai saat malam (lampu jendela, jalan, Monas)
const composer = new EffectComposer(renderer);
const ortho = new THREE.OrthographicCamera();
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), .4, .35, .92);
composer.addPass(bloom);
// tilt-shift ala maket: blur di atas & bawah layar, bayangan atas, vignette, saturasi
const tilt = new ShaderPass(TiltShiftShader);
composer.addPass(tilt);
composer.addPass(new OutputPass());
let tiltOn = true;
const sizeAll = () => {
  renderer.setSize(innerWidth, innerHeight, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight);
  tilt.uniforms.uRes.value.set(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio());
};
sizeAll();
addEventListener('resize', () => {
  sizeAll();
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
});

// cahaya
const hemi = new THREE.HemisphereLight(0xcfe2f5, 0x6b604c, 1.3);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 1.1;
sun.shadow.bias = -0.000055;
sun.shadow.normalBias = .55;
scene.add(hemi, sun, sun.target);

// ------------------------------------------------------------------ dunia
const world = new THREE.Group(), tall = new THREE.Group();   // `tall` diskalakan tingginya
scene.add(world); world.add(tall);
const mats = {};
const viewport = new Viewport();
function surfaceMesh(geo,mat,cast=false){
  const mesh=new THREE.Mesh(geo,mat);
  mesh.receiveShadow=true;
  mesh.castShadow=cast;
  return mesh;
}
const surfaces={
  flat(rows,y,mat){
    viewport.batch(world,rows,r=>mapBounds(r[0],y),
      chunk=>surfaceMesh(flatGeometry(chunk,y),mat),{},1100);
  },
  lines(rows,y,mat,cast=false){
    const kind=mat===mats.major?'major':mat===mats.minor?'minor':mat===mats.river?'river':'rail';
    rows=stitchLines(rows);
    if(kind==='major') markJunctions(rows);
    viewport.batch(world,splitLines(rows),r=>mapBounds(r.pts,typeof y==='function'?12:y,r.w),
      chunk=>surfaceMesh(ribbonGeometry(chunk,y,kind),mat,cast),{},1100);
  }
};
const lam = (color, layer = 0, extra = {}) => new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2, ...extra });

let D, region, districts, updateDetails, graph, railGraph, B_COUNT = 0, groundTex;
const labels = [];
const vehicles = [], trains = [];
const VT = {};
let headPts, rain, fleet;
const railMeshes=new Set();

async function build() {
  const mapStage = 'Memuat peta Jakarta…';
  let sources = 0;
  status(mapStage, 5);
  Object.assign(G,masonryTextures(renderer));
  [D, region, groundTex, updateDetails] = await Promise.all([
    loadData('data/jakpus.bin.gz'), loadRegion(), loadGround(), cityDetails(tall, at, () => { lastShadow=null; })
  ].map(async task => {
    const result = await task;
    status(mapStage, 5 + 8 * ++sources);
    return result;
  }));
  await raf();

  // Daratan dan pulau memakai proyeksi meter yang sama.
  status('Membentuk daratan…', 40);
  mats.land=texGroundMaterial(groundTex,'#8f8a80','land');
  mats.soil=new THREE.MeshLambertMaterial({vertexColors:true});
  viewport.batch(world,region.land,ring=>{
    const box=mapBounds(ring,0);
    box.min.y=-SLAB;
    return box;
  },rings=>{
    const shapes=rings.map(ring=>{
      const points=[];
      for(let i=0;i<ring.length/2;i++)points.push(v2(ring,i));
      return new THREE.Shape(points);
    });
    const slab=new THREE.ExtrudeGeometry(shapes,{depth:SLAB,bevelEnabled:false,curveSegments:1});
    slab.rotateX(-Math.PI/2);
    slab.translate(0,-SLAB,0);
    slab.deleteAttribute('uv');
    const pos=slab.attributes.position,colors=new Uint8Array(pos.count*3);
    const top=hex('#7a5a3c'),bottom=hex('#3b2a1d');
    for(let i=0;i<pos.count;i++){
      const c=pos.getY(i)<0?bottom:top;
      colors[i*3]=c.r*255; colors[i*3+1]=c.g*255; colors[i*3+2]=c.b*255;
    }
    slab.setAttribute('color',new THREE.BufferAttribute(colors,3,true));
    return surfaceMesh(slab,[mats.land,mats.soil]);
  },{},4000);
  // laut di sekeliling diorama
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(600000, 600000), waterMaterial(0, '#0e2830', .45));
  sea.rotation.x = -Math.PI / 2; sea.position.y = -5; sea.receiveShadow = true;
  world.add(sea);
  await raf();

  // ruang hijau, air, jalan, rel
  status('Menggambar jalan dan sungai…', 48);
  const GREENC = ['#c4d0a8', '#d2dcb4', '#c8d8a8', '#b8bca4', '#9aa888', '#d8d2c2'];
  mats.park = texGroundMaterial(groundTex,GREENC[0],'green',1);
  const byCls = {};
  for (const g of D.greens) (byCls[g.cls] ||= []).push(g.rings);
  for (const k in byCls) {
    const mat=k==5 ? groundMaterial('#a5a7a4',{amt:.24,scale:.24,layer:1,plaza:true})
      : texGroundMaterial(groundTex,GREENC[k],'green',1);
    surfaces.flat(byCls[k],.3+k*.05,mat);
  }
  mats.water = waterMaterial(2,'#123444',.40,1);
  mats.river = waterMaterial(2,'#284239',.35,0);
  mats.pond = waterMaterial(2,'#183828',.32,2);
  surfaces.flat(D.waterPolys,.6,mats.pond);
  const WW=[16,10,3.5];
  const rivers=D.waterLines.map(l=>({pts:l.pts,w:WW[l.cls]}));

  const RW = [22, 20, 16, 12, 9, 6, 4.5];
  const minor = D.roads.filter(r => r.cls >= 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  const major = D.roads.filter(r => r.cls < 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  mats.minor = roadMaterial('#66686a', 'minor', 3); mats.major = roadMaterial('#45484c', 'major', 4);

  const tracks = D.rails.map(r => ({ pts:r.pts, w:4.2 }));
  const viaduct = tracks.filter(r => r.pts.some((x,i,p) => !(i%2) && trackHeight(x,p[i+1]) > 1.3));
  surfaces.lines(viaduct.map(r=>({pts:r.pts,w:6.2})),(x,n)=>trackHeight(x,n)-.18,lam('#b2b5b6',2),true);
  surfaces.lines(tracks,trackHeight,roadMaterial('#645a51','rail',5));
  await raf();

  status('Menyusun bangunan…', 56);
  B_COUNT=D.buildings.length;
  const facade=fallbackMaterial(buildingMaterial());
  viewport.batch(tall,D.buildings,b=>mapBounds(b.rings[0],b.h+7,2),(items,mode)=>{
    const mesh=surfaceMesh(buildingGeometry(items,mode===2),facade,true);
    mesh.customDepthMaterial=fallbackDepth;
    return mesh;
  },{scaled:true,level:view=>view.height>6500 ? 2 : 1},420);
  await raf();

  // pohon
  status('Menanam pepohonan…', 65);
  await raf();
  plantTrees();
  D.trees=null;

  status('Menyatukan kawasan Jakarta…', 72);
  await raf();
  districts = addDistricts(region, viewport, world, tall, mats, surfaces,
    () => roadMaterial('#8a7c6d', 'rail', 5), inPoly, {minor,major,rivers});
  surfaces.lines(rivers,.65,mats.river);
  surfaces.lines(major,1.1,mats.major);
  surfaces.lines(minor,.9,mats.minor);
  B_COUNT += districts.buildings;
  D.roads.push(...districts.roads);
  D.rails.push(...districts.rails);
  landmarks();
  streetLights();
  await raf();

  status('Menyiapkan lalu lintas…', 84);
  graph = makeGraph(D.roads, r => r.cls <= 6);
  railGraph = makeGraph(D.rails.filter(r => r.cls === 0), () => true);
  makeVehicles();
  makeTrains();
  makeRain();
}

// ------------------------------------------------------------------ pohon
function plantTrees() {
  // grid okupansi 4 m: gedung, jalan, rel, dan air ditandai agar pohon tidak tumbuh di atasnya
  let X0 = 1e9, Y0 = 1e9, X1 = -1e9, Y1 = -1e9;
  const B = D.boundary;
  for (let i = 0; i < B.length; i += 2) { X0 = Math.min(X0, B[i]); X1 = Math.max(X1, B[i]); Y0 = Math.min(Y0, B[i + 1]); Y1 = Math.max(Y1, B[i + 1]); }
  const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length / 2 - 1; i < r.length / 2; j = i++) { const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const CS = 4, GW = Math.ceil((X1 - X0) / CS) + 1, GH = Math.ceil((Y1 - Y0) / CS) + 1, occ = new Uint8Array(GW * GH);
  const cell = (x, y) => ((y - Y0) / CS | 0) * GW + ((x - X0) / CS | 0);
  const fillBox = (x0, y0, x1, y1) => {
    const i0 = clamp((x0 - X0) / CS | 0, 0, GW - 1), i1 = clamp((x1 - X0) / CS | 0, 0, GW - 1), j0 = clamp((y0 - Y0) / CS | 0, 0, GH - 1), j1 = clamp((y1 - Y0) / CS | 0, 0, GH - 1);
    for (let j = j0; j <= j1; j++) occ.fill(1, j * GW + i0, j * GW + i1 + 1);
  };
  for (const b of D.buildings) {
    const r = b.rings[0]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    fillBox(x0, y0, x1, y1);
  }
  const RW = [22, 20, 16, 12, 9, 6, 4.5];
  const stampLine = (a, hw) => {
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L / 3);
      for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, y = ay + (by - ay) * k / n; fillBox(x - hw, y - hw, x + hw, y + hw); }
    }
  };
  for (const r of D.roads) stampLine(r.pts, RW[r.cls] / 2);
  for (const r of D.rails) stampLine(r.pts, 4);
  for (const w of D.waterLines) stampLine(w.pts, 8);
  // plaza, kolam, dan pelataran Monas tetap kosong
  const fillPoly = rings => {
    const r = rings[0]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    for (let y = y0; y < y1; y += CS) for (let x = x0; x < x1; x += CS) if (inside(r, x, y)) fillBox(x, y, x, y);
  };
  for (const g of D.greens) if (g.cls === 5 || g.cls === 1) fillPoly(g.rings);
  for (const w of D.waterPolys) fillPoly(w);
  { const [mx, my] = ll(106.82715, -6.17539); fillBox(mx - 75, my - 75, mx + 75, my + 75); }
  const free = (x, y) => x > X0 && x < X1 && y > Y0 && y < Y1 && !occ[cell(x, y)];
  const take = (x, y) => { occ[cell(x, y)] = 1; };

  const pts = [];
  const add = (x, y, k) => { if (free(x, y) && inside(B, x, y) &&
      Math.hypot(x + 1341, y + 1522) > 44 &&
      !(Math.max(Math.abs(x + 885), Math.abs(y - 640)) < 215 &&
        (Math.min(Math.abs(x + 885), Math.abs(y - 640)) < 29 || Math.hypot(x + 885, y - 640) < 155))) { take(x, y); pts.push([x, y, k]); } };
  // 1. pohon dari peta
  for (let i = 0; i < D.trees.length / 2; i++) add(D.trees[i * 2], D.trees[i * 2 + 1], 1.1);
  // 2. taman, hutan kota, makam: kanopi rapat
  for (const g of D.greens) {
    if (![0, 2, 3, 4].includes(g.cls)) continue;
    const r = g.rings[0];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    const n = Math.min(3000, (x1 - x0) * (y1 - y0) / (g.cls === 4 ? 75 : 150));
    for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inside(r, x, y)) add(x, y, 1.15); }
  }
  // 3. pohon peneduh di tepi jalan
  for (const r of D.roads) {
    if (r.cls > 5) continue;
    const a = r.pts, off = RW[r.cls] / 2 + 2.2, step = r.cls <= 2 ? 10 : 13;
    let carry = rnd() * step;
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay);
      if (!L) continue;
      const dx = (bx - ax) / L, dy = (by - ay) / L;
      for (let t = carry; t < L; t += step) {
        const x = ax + dx * t, y = ay + dy * t;
        if (rnd() < .8) add(x - dy * off, y + dx * off, .95);
        if (rnd() < .8) add(x + dy * off, y - dx * off, .95);
      }
      carry = ((carry - L) % step + step) % step;
    }
  }
  // 4. pekarangan kampung: pohon acak di lahan kosong
  for (let k = 0; k < 90000; k++) add(X0 + rnd() * (X1 - X0), Y0 + rnd() * (Y1 - Y0), .8);

  surfaceMap(X0, Y0, X1, Y1, pts, RW, inside);
  // acak urutan agar mode Hemat bisa memotong jumlah instance secara merata
  for (let i = pts.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
  const botany = createBotany(renderer);
  const material = treeMaterial(botany.leafAtlas);
  const variants = [0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(id => {
    const {wood,leaf} = botany.tree(id,2);
    for (let j=0; j<wood.attributes.uv.count; j++) wood.attributes.uv.setXY(j,-1,0);
    return leaf ? mergeGeometries([wood,leaf]) : wood;
  });
  const treeTiles = new Map();
  const yAxis = new THREE.Vector3(0,1,0), q = new THREE.Quaternion(), size = new THREE.Vector3();
  const pos = new THREE.Vector3(), matrix = new THREE.Matrix4();
  pts.forEach(([x,y,k]) => {
    const cell = Math.floor(x/1100)*10000 + Math.floor(y/1100);
    const r = rnd();
    const type = r<.5 ? 0 : r<.86 ? 1 : r<.97 ? 2+Math.abs(cell)%2 : 4+Math.abs(cell)%12;
    const id = cell*variants.length+type;
    if (!treeTiles.has(id)) treeTiles.set(id,[]);
    treeTiles.get(id).push([x,y,k]);
  });
  for (const [key,trees] of treeTiles) {
    const geometry=variants[(key%variants.length+variants.length)%variants.length];
    geometry.computeBoundingSphere();
    const bound=geometry.boundingSphere;
    const data=new Float32Array(trees.length*5);
    const box=new THREE.Box3();
    trees.forEach(([x,y,k0],i)=>{
      const k=k0*(.65+rnd()*.65),angle=rnd()*6.28,h=k*(.85+rnd()*.32);
      data.set([x,-y,k,angle,h],i*5);
      const r=(bound.radius+bound.center.length())*Math.max(k,h)+3;
      box.expandByPoint(pos.set(x-r,-2,-y-r));
      box.expandByPoint(pos.set(x+r,r,-y+r));
    });
    viewport.add(tall,box,()=>{
      const im=new THREE.InstancedMesh(geometry,material,data.length/5);
      im.castShadow=im.receiveShadow=true;
      return im;
    },{
      scaled:true,level:view=>view.height<6200 ? 1 : 0,
      update(im,view){
        im.count=0;
        const limit=view.eco ? Math.ceil(data.length/5*.28)*5 : data.length;
        for(let i=0;i<limit;i+=5){
          const x=data[i],z=data[i+1],k=data[i+2],h=data[i+4];
          const radius=(bound.radius+Math.hypot(bound.center.x,bound.center.z))*Math.max(k,h)+3;
          if(!view.visible(x,bound.center.y*h,z,radius))continue;
          q.setFromAxisAngle(yAxis,data[i+3]);
          matrix.compose(pos.set(x,0,z),q,size.set(k,h,k));
          im.setMatrixAt(im.count++,matrix);
        }
        commitInstances(im);
      }
    });
  }
  mats.tree = material;
  mats.variants = variants;
}

// ------------------------------------------------------------------ peta permukaan untuk shader tanah
// grid 6 m: R = jalan (+ bahu 2,4 m), G = tapak gedung, B = tajuk pohon, A = rel; lalu diburamkan
function surfaceMap(X0, Y0, X1, Y1, trees, RW, inside) {
  const CS = 6, W = Math.ceil((X1 - X0) / CS) + 2, H = Math.ceil((Y1 - Y0) / CS) + 2, N = W * H;
  const ch = [0, 1, 2, 3].map(() => new Float32Array(N));
  const stampDisc = (g, x, y, r) => {
    const i0 = Math.max(0, Math.floor((x - r - X0) / CS)), i1 = Math.min(W - 1, Math.floor((x + r - X0) / CS)), j0 = Math.max(0, Math.floor((y - r - Y0) / CS)), j1 = Math.min(H - 1, Math.floor((y + r - Y0) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cx = X0 + (i + .5) * CS, cy = Y0 + (j + .5) * CS, d = Math.hypot(cx - x, cy - y);
      const v = clamp((r + CS * .5 - d) / CS, 0, 1); if (v > g[j * W + i]) g[j * W + i] = v;
    }
  };
  const stampLine = (g, a, hw) => {
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L / 3);
      for (let k = 0; k <= n; k++) stampDisc(g, ax + (bx - ax) * k / n, ay + (by - ay) * k / n, hw);
    }
  };
  for (const r of D.roads) stampLine(ch[0], r.pts, RW[r.cls] / 2 + 2.4);
  for (const r of D.rails) stampLine(ch[3], r.pts, 5);
  for (const t of trees) stampDisc(ch[2], t[0], t[1], 3.2 * t[2]);
  for (const b of D.buildings) {
    const r = b.rings[0]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    let hit = false;
    for (let j = Math.floor((y0 - Y0) / CS); j <= Math.floor((y1 - Y0) / CS); j++) for (let i = Math.floor((x0 - X0) / CS); i <= Math.floor((x1 - X0) / CS); i++) {
      if (i < 0 || j < 0 || i >= W || j >= H) continue;
      if (inside(r, X0 + (i + .5) * CS, Y0 + (j + .5) * CS)) { ch[1][j * W + i] = 1; hit = true; }
    }
    if (!hit) { const i = Math.floor(((x0 + x1) / 2 - X0) / CS), j = Math.floor(((y0 + y1) / 2 - Y0) / CS); if (i >= 0 && j >= 0 && i < W && j < H) ch[1][j * W + i] = Math.max(ch[1][j * W + i], .6); }
  }
  // buram kotak 3×3 (dua kali untuk gedung = kepadatan lingkungan)
  const blur = g => {
    const t = new Float32Array(N);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += g[j * W + clamp(i + d, 0, W - 1)]; t[j * W + i] = s / 3; }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += t[clamp(j + d, 0, H - 1) * W + i]; g[j * W + i] = s / 3; }
  };
  blur(ch[0]); blur(ch[1]); blur(ch[1]); blur(ch[2]); blur(ch[3]);
  const data = new Uint8Array(N * 4);
  for (let k = 0; k < N; k++) for (let c = 0; c < 4; c++) data[k * 4 + c] = Math.min(255, ch[c][k] * 255);
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  SURF.uSurf.value = tex; SURF.uSurfXf.value.set(X0, Y0, W * CS, H * CS); SURF.uSurfOn.value = 1;
}
async function loadGround() {
  const layer = async (name, color) => {
    const image = await new THREE.ImageLoader().loadAsync('assets/terrain/ground_'+name+'.webp');
    const c = document.createElement('canvas');
    c.width = image.width; c.height = image.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(image,0,0);
    const t = new THREE.DataArrayTexture(new Uint8Array(ctx.getImageData(0,0,c.width,c.height).data.buffer),
      c.width,c.height/4,4);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = 4; t.needsUpdate = true;
    return {value:t};
  };
  const [uGndA,uGndD] = await Promise.all([layer('albedo',true), layer('data',false)]);
  return {uGndA,uGndD};
}

// ------------------------------------------------------------------ landmark
function at(lon, lat) { const [e, n] = ll(lon, lat); return new THREE.Vector3(e, 0, -n); }
function landmarks() {
  labels.push(['PGN Pusat', new THREE.Vector3(-2222.5, 51, -2372), 1000],
    ['Monas', at(106.82715, -6.17539).setY(140), 1200],
    ['Masjid Istiqlal', new THREE.Vector3(-467, 70, -1260), 1250],
    ['Bundaran HI', at(106.82303, -6.19495).setY(40), 1150]);

  labels.push(['Gelora Bung Karno',at(106.8026,-6.2185).setY(60),1600]);
  const L = [
    ['SCBD',106.8092,-6.22585,1300],['Dukuh Atas',106.8228,-6.201,950],
    ['Grogol',106.79,-6.167,1180],['Senayan',106.7991,-6.226,1100],
    ['Lapangan Banteng',106.8352,-6.1701,800],
    ['Tanjung Duren',106.7902,-6.1772,2100],
    ['Kota Tua', 106.8133,-6.1352,1600], ['Ancol',106.842,-6.124,2400],
    ['Blok M',106.8034,-6.2446,1850], ['Jatinegara',106.8992,-6.2238,2000],
    ['Taman Mini',106.894,-6.302,2700], ['Ragunan',106.82,-6.311,2900],
    ['Pulau Pramuka',106.614,-5.746,1800], ['Pulau Tidung',106.502,-5.799,2300],
    ['Pulau Pari',106.619,-5.858,2100], ['Pulau Sebira',106.46094,-5.20471,1600],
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
  mats.street = new THREE.PointsMaterial({size:26,map:glowTex,color:'#ffc679',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
  viewport.batch(tall,D.roads.filter(r=>r.cls<=4),r=>mapBounds(r.pts,7,20),rows=>{
    const p=[];
    for(const r of rows){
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
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    return new THREE.Points(g,mats.street);
  },{scaled:true,level:view=>view.lights ? 1 : 0},1200);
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
const state = { day:'work', weather:'auto', clock:'paused', speed:4, wind:true, sound:true, ortho:false, pointer:false };
let density = .6;
function makeVehicles() {
  fleet=createFleet(tall);
  const edges = graph.edges;
  const pickEdge = major => { for (let k = 0; k < 50; k++) { const e = edges[(rnd() * edges.length) | 0]; if (!major || e.cls <= 4) { if (rnd() < CW[e.cls] / 9) return e; } } return edges[(rnd() * edges.length) | 0]; };
  for (const [name, T] of Object.entries(VTYPES)) {
    const g = T.geo(); g.scale(VS, VS, VS);
    const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial(), T.n);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false;
    for (let i = 0; i < T.n; i++) {
      const e = pickEdge(T.major);
      vehicles.push({
        im,i,e,dir:rnd()<.5 ? 1 : -1,s:rnd()*e.len,
        v:T.speed[0]+rnd()*(T.speed[1]-T.speed[0]), major:T.major, type:name,
        color:new THREE.Color(T.colors[Math.floor(rnd()*T.colors.length)])
      });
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
  for (const [name, T] of Object.entries(VTYPES)) VT[name].userData.active = Math.round(T.n * density * (state.day === "cfd" ? .55 : state.day === "friday" ? .83 : 1));
}
const tmp = [0, 0, 0, 0], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S1 = new THREE.Vector3(1, 1, 1), PV = new THREE.Vector3(), YA = new THREE.Vector3(0, 1, 0);
let rainSlow = 1;
function updateVehicles(dt) {
  const detailed = !eco && viewDistance()<1900;
  fleet.reset();
  for(const mesh of Object.values(VT))mesh.count=0;
  const hp = headPts.geometry.attributes.position.array;
  let hk = 0;
  for (const v of vehicles) {
    if (v.i >= v.im.userData.active) continue;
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
    if(!viewport.visible(x,2,-y,12))continue;
    if(state.day==='cfd' && Math.abs(x+1340)<75 && y<250 && y>-3300)continue;
    Q.setFromAxisAngle(YA,Math.atan2(hy,hx));
    M.compose(PV.set(x,1.12,-y),Q,S1);
    if(!detailed || Math.hypot(x-controls.target.x,y+controls.target.z)>850 || !fleet.draw(v,M)){
      v.im.setColorAt(v.im.count,v.color);
      v.im.setMatrixAt(v.im.count++,M);
    }
    if (mats.head.opacity>0 && (v.type !== 'moto' || (v.i & 1))) {
      hp[hk++] = x + hx * 4; hp[hk++] = 1.6; hp[hk++] = -(y + hy * 4);
      hp[hk++] = x - hx * 4; hp[hk++] = 1.6; hp[hk++] = -(y - hy * 4);
    }
  }
  fleet.commit();
  headPts.geometry.setDrawRange(0, hk / 3);
  headPts.visible=hk>0;
  if(hk){
    const position=headPts.geometry.attributes.position;
    position.clearUpdateRanges();
    position.addUpdateRange(0,hk);
    position.needsUpdate=true;
  }
  for(const im of Object.values(VT))commitInstances(im);
}

// ------------------------------------------------------------------ KRL
const CAR_L = 20.25, CARS = 8;
function makeTrains() {
  if (!railGraph.edges.length) return;
  const coach = createRailFleet(tall);
  for (let k = 0; k < 10; k++) {
    const cars=Array.from({length:CARS},(_,i)=>coach(k,i,CARS));
    for(const mesh of cars)railMeshes.add(mesh);
    const t = { cars, path: [], cum: [0], S: 0, v: 14 + rnd() * 6 };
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
  for(const mesh of railMeshes)mesh.count=0;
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
      const y=trackHeight(tmp[0],tmp[1]);
      if(!viewport.visible(tmp[0],y+2,-tmp[1],14))continue;
      Q.setFromAxisAngle(YA, Math.atan2(tmp[3],tmp[2]));
      M.compose(PV.set(tmp[0],y,-tmp[1]),Q,S1);
      const mesh=t.cars[k];
      mesh.setMatrixAt(mesh.count++,M);
    }
  }
  for(const mesh of railMeshes)commitInstances(mesh);
}

// ------------------------------------------------------------------ hujan
const RN = 5000;
function makeRain() {
  const g = new THREE.BufferGeometry(), p = new Float32Array(RN * 6);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage));
  rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfdcea, transparent: true, opacity: .45 }));
  rain.frustumCulled = false; rain.visible = false;
  rain.userData.d = Float32Array.from({length:RN*3},rnd);
  scene.add(rain);
}
function updateRain(t,storm) {
  const dist = viewDistance(), R = clamp(dist * .7, 150, 5000), H = R * 1.2, len = R * .035;
  const p = rain.geometry.attributes.position.array, c = controls.target;
  const data=rain.userData.d, limit=storm ? RN*3 : RN*1.5;
  let n=0;
  for(let i=0;i<limit;i+=3){
    const x=c.x+(data[i]-.5)*2*R, z=c.z+(data[i+1]-.5)*2*R, s=data[i+2];
    const y=H-((t*H*.9*(.8+s*.4)+s*H)%H);
    if(!viewport.visible(x,y-len*.5,z,len*.6,false))continue;
    p[n++]=x; p[n++]=y; p[n++]=z;
    p[n++]=x-len*.15*G.uWind.value; p[n++]=y-len; p[n++]=z;
  }
  rain.geometry.setDrawRange(0,n/3);
  rain.geometry.attributes.position.needsUpdate=true;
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

let minutes = 7 * 60 + 41, raining = false, showLabels = true, shadows = true, lastSky = -99, lastShadow = null;
function applyTime() {
  const h = minutes / 60, night = nightAt(h), day = 1 - night;
  U.uNight.value = night;
  U.uHour.value = h; U.uWet.value = raining ? 1 : 0;
  if (Math.abs(minutes - lastSky) > .5) {
    lastSky = minutes;
    const [top, bot] = skyAt(h);
    G.uZenith.value.set('#' + top); G.uHorizon.value.copy(bot);
    scene.fog.color.copy(bot);
  }
  // matahari: terbit di timur (06:00) terbenam di barat (18:00); bulan di malam hari
  const a = (h - 6) / 12 * Math.PI, el = Math.sin(a);
  const sunUp = el > -.05;
  const dir = sunUp ? new THREE.Vector3(Math.cos(a), Math.max(.12, el * 1.25), -.26) : new THREE.Vector3(-.4, .8, .5);
  sun.position.copy(controls.target).addScaledVector(dir.normalize(), 6000);
  sun.target.position.copy(controls.target);
  const warm = clamp(1 - el * 1.45, 0, 1);
  sun.color.setRGB(1, 1 - warm * .25, 1 - warm * .5);
  sun.intensity = sunUp ? 0.8 + 4.1 * clamp(el * 2.4, 0, 1) : .22;
  if (!sunUp) sun.color.setRGB(.6, .7, 1);
  hemi.intensity = .12 + .57 * day;
  hemi.color.setRGB(.46, .64, 1);
  hemi.groundColor.setRGB(.22, .29, .48);
  G.uSunDir.value.copy(dir);
  G.uSunCol.value.copy(sun.color);
  G.uSunAmt.value = sunUp ? clamp(el * 4, 0, 1) * (raining ? .1 : 1) : 0;
  if (raining) { sun.intensity *= .35; hemi.intensity *= .8; G.uZenith.value.lerp(new THREE.Color('#7d8b99'), .6); G.uHorizon.value.lerp(new THREE.Color('#a6b0ba'), .5); lastSky = -99; }
  mats.street.opacity = night * .9;
  mats.major.emissive.setRGB(.2 * night, .12 * night, .05 * night);
  mats.minor.emissive.setRGB(.07 * night, .05 * night, .03 * night);
  mats.head.opacity = Math.min(1, night * 1.2 + (raining ? .3 : 0));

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
function updateLabels(camera) {
  const hs = U.uHScale.value, placed = [];
  for (const [el, p] of labelEls) {
    PV2.set(p.x, p.y * hs, p.z).project(camera);
    let vis = showLabels && PV2.z < 1 && Math.abs(PV2.x) < 1.1 && Math.abs(PV2.y) < 1.1;
    const x = (PV2.x + 1) / 2 * innerWidth, y = (1 - PV2.y) / 2 * innerHeight, w = el.textContent.length * 7 + 20;
    if (x < w / 2 || x > innerWidth - w / 2 || y < 36 ||
        (y < 80 && (x < 330 || x > innerWidth - 225))) vis = false;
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
  fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: tgt.clone().addScaledVector(dir, dist * reach) };
}

// ------------------------------------------------------------------ UI
let updateAudio, updateMap;
function ui() {
  $('time').addEventListener('input', e => { minutes = +e.target.value; });
  updateAudio = setupPanel(state);
  $('days').addEventListener('click', applyDensity);
  $('real').onclick = () => {
    const real = $('real').classList.toggle('on');
    tiltOn = !real;
    $('tilt').classList.toggle('on', tiltOn);
    camera.fov = real ? 29 : fov;
    syncZoom();
  };
  for (const [id,angle,zoom] of [['left',-.32,1], ['right',.32,1], ['plus',0,.72], ['minus',0,1.39]]) {
    $(id).onclick = () => {
      fly = null;
      const offset = camera.position.clone().sub(controls.target);
      camera.position.copy(controls.target).add(offset.applyAxisAngle(YA, angle).multiplyScalar(zoom));
    };
  }
  $('density').addEventListener('input', e => { density = e.target.value / 100; applyDensity(); });
  $('hscale').addEventListener('input', e => { U.uHScale.value = +e.target.value; tall.scale.y = +e.target.value; $('hval').textContent = (+e.target.value).toFixed(1) + '×'; lastShadow = null; });
  $('labels').onclick = e => { showLabels = !showLabels; e.currentTarget.classList.toggle('on', showLabels); };
  $('shadow').onclick = e => { shadows = !shadows; sun.castShadow = shadows; renderer.shadowMap.needsUpdate = true; scene.traverse(o => { if(Array.isArray(o.material))o.material.forEach(m=>m.needsUpdate=true); else if(o.material)o.material.needsUpdate=true; }); e.currentTarget.classList.toggle('on', shadows); };
  $('eco').onclick = e => { eco = !eco; setPR(); sizeAll(); e.currentTarget.classList.toggle('on', eco); };
  $('tilt').onclick = e => { tiltOn = !tiltOn; e.currentTarget.classList.toggle('on', tiltOn); };
  function move({pos, tgt}) {
    fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: pos };
  }
  $('home').onclick = () => move(gambir());
  $('hi').onclick = () => move(thamrin());
  $('overview').onclick = () => move(overview());
  $('region').onchange = e => {
    const id = e.target.value;
    if (!id) return;
    if (id === 'all') move(vista(-18900,-43500,144000,0,78,0,false));
    else if (id === 'main') move(overview());
    else if (id === 'hi') move(thamrin());
    else if (id === 'pgn') move(vista(-2197,-2386,128,20,26,17));
    else if (id === 'pusat') move(gambir());
    else {
      const [lon,lat,size] = areas[id];
      const p = at(lon,lat);
      move(vista(p.x,p.z,size,31,41));
    }
    e.target.value = '';
  };
  controls.addEventListener('start', () => { fly = null; });
  updateMap = navigation({ land:region.land, roads:D.roads }, labels, controls, state,
    p => (LAT0 - p.z / KY).toFixed(5) + '°  ' + (LON0 + p.x / KX).toFixed(5) + '°',
    p => flyTo(p, Math.min(2400, viewDistance())));
  canvas.addEventListener('dblclick', () => $('home').onclick());
}

// ------------------------------------------------------------------ loop
const fpsEl = $('fps');
let last = performance.now(), fN = 0, fT = 0;
function shadowCam() {
  // kotak bayangan mengikuti area yang sedang dilihat; peta hanya dirender ulang bila perlu
  const dist = viewDistance(), R = clamp(dist * .56 * Math.max(1, camera.aspect / 1.55), 260, 7000);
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
  if (state.clock === 'live') minutes = (Date.now() / 60000 + 420) % 1440;
  if (state.clock === 'play') minutes = (minutes + state.speed * dt) % 1440;
  const weather = state.weather === 'auto' ? (minutes >= 840 && minutes < 970 ? 'rain' : 'sun') : state.weather;
  updateAudio(weather);
  const storm = weather === 'storm';
  if (raining !== (weather !== 'sun')) lastSky = -99;
  raining = rain.visible = weather !== 'sun';
  rainSlow = storm ? .32 : raining ? .55 : 1;
  G.uWind.value = state.wind ? (storm ? 3 : 1) : 0;
  if (fly) {
    fly.t = Math.min(1, fly.t + dt / 1.6); const k = fly.t * fly.t * (3 - 2 * fly.t);
    controls.target.lerpVectors(fly.t0, fly.t1, k); camera.position.lerpVectors(fly.p0, fly.p1, k);
    if (fly.t >= 1) fly = null;
  }
  controls.update();
  const dist = camera.position.distanceTo(controls.target);
  camera.near = Math.max(3, dist * .19); camera.far = dist * 6 + 20000; camera.updateProjectionMatrix();
  scene.fog.near = dist * 1.4 + 2000; scene.fog.far = dist * 4 + 16000;
  applyTime();
  if (storm) { sun.intensity *= .32; hemi.intensity *= .56; }

  G.uTime.value = now / 1000;
  sky.position.copy(camera.position); sky.scale.setScalar(camera.far * .9);
  const height = dist * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const active = state.ortho ? ortho : camera;
  if (state.ortho) {
    ortho.position.copy(camera.position);
    ortho.quaternion.copy(camera.quaternion);
    ortho.top = height / 2; ortho.bottom = -ortho.top;
    ortho.right = ortho.top * camera.aspect; ortho.left = -ortho.right;
    ortho.far = camera.far; ortho.updateProjectionMatrix();
  }
  const changed=viewport.sync(active,tall.scale.y,height,eco,mats.street.opacity>0);
  if(changed && viewport.update())lastShadow=null;
  updateDetails(controls.target,viewport,changed);
  updateVehicles(dt);
  updateTrains(dt);
  if (raining) updateRain(now / (storm ? 580 : 1000),storm);
  shadowCam();
  renderPass.camera = active;
  const nt = G.uNight.value;
  if (!eco && (tiltOn || nt > .05)) {
    bloom.enabled = nt > .05; bloom.strength = .5 * nt;
    tilt.uniforms.uAmt.value = tiltOn ? 1 - THREE.MathUtils.smoothstep(height, 4000, 32000) : 0;
    composer.render();
  } else renderer.render(scene, active);
  updateMap(active, height);
  updateLabels(active);
  const m = Math.floor(minutes);
  $('clock').textContent = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  $('phase').textContent = storm ? 'Badai' : raining ? 'Hujan' : phaseAt(minutes / 60);
  if (state.clock !== 'paused' || +$('time').value !== m) $('time').value = m;
  fN++; fT += ms;
  if (fT > 500) { fpsEl.textContent = Math.round(fN * 1000 / fT) + ' fps'; fN = 0; fT = 0; }
}

export const ready = build().then(async () => {
  status('Menyiapkan tampilan 3D…', 92);
  await raf();
  makeLabels(); ui();
  const roadCount = D.roads.length - districts.roads.length +
    region.tiles.reduce((n, tile) => n + tile.roads.filter(([cls]) => cls < 7).length, 0);
  $('stats').textContent = `${B_COUNT.toLocaleString('id-ID')} gedung · ${roadCount.toLocaleString('id-ID')} ruas jalan · ${vehicles.length.toLocaleString('id-ID')} kendaraan`;
  // Mulai transisi setelah bingkai 3D pertama benar-benar digambar.
  loop(await raf());
  status('Jakarta siap dijelajahi', 100);
  await raf();
  const loading = $('loading');
  loading.classList.add('done');
  await Promise.allSettled(loading.getAnimations().map(animation => animation.finished));
  loading.hidden = true;
  loading.querySelector('.city').remove();
});
