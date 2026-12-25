/*! Model dan material © 2026 0xNihilist (MIT). Lihat THIRD_PARTY_NOTICES.txt. */
// Diorama Jabodetabek — versi ringan
// Data: © OpenStreetMap contributors, Overture Maps Foundation (lihat tools/)
import { addBeaches, seaLevel } from './pantai.js';
import { view as size } from './view-size.js';
import { decodeJakpus, ll, LON0, LAT0, KX, KY, roadWidths as RW, riverWidths as WW, monasView } from './jakpus.js';
import { ribbonGeometry, stitchLines, markJunctions, splitLines, streetLampPositions } from './ribbons.js';
import { regions, regionView, mountainView, mountains } from './regions.js';
import { drawNearby, home, originMoved, place, settle } from './origin.js';
import { Viewport, mapBounds } from './viewport.js';
import { PLAIN as PLAIN_TREE, treeDetail, treeGroup } from './trees.js';
import { addMedians, addYards, medianSpots, paved, walkLines, walkMaterial, yardAround } from './pavements.js';
import { createSkylight } from './skylight.js';
import { airport } from './airport.js';
import { createHelicopter, pad } from './models/helicopter.js';
import { phoneProfile, renderRatio, frameShare, ridingShare, adaptiveQuality, createEase } from './performance.js';
import { createTraffic } from './traffic.js';
import { addFlyovers, cutGround, cutRoad, deckIndex, loadFlyovers } from './flyovers.js';
import { createTransit, loadTransit, prepareNetwork } from './transit.js';
import { shared as modelShared } from './models/wilayah-shared.js';
import transportUrl from './models/angkutan/url.json' with {type:'json'};
import { setupTransitPanel } from './transit-panel.js';
import { setupFerry } from './feri.js';
import { icons } from './models/regional-icons.js';
import { venueViews } from './models/venues.js';
import { siteCatalog, mountSites, uncovered, clearCore, coreSite } from './models/sites.js';
import { streets } from './models/utilities.js';
import { loadInfrastructure, infrastructure, lotIndex, diningLots, diningPlaces, fuelPlaces } from './infrastructure.js';
import { loadOverview, loadRegion, streamOverviews } from './metro.js';
import { restLots, streamInfra } from './infra-regions.js';
import { createHills, createMountains, slopeOf } from './hills.js';
import { createNature } from './alam.js';
import { addDistricts } from './dki.js';
import { createLabels, loadPlaces, singles } from './places.js';
import { createPedestrians } from './pedestrians.js';
import { setupEvents } from './events.js';
import { boardingTarget } from './boarding.js';
import { calendarDays } from './timetable.js';
import { navigation, setupPanel, reportWeather, updateDay } from './hud.js';
import { createLocalWeather, sceneWeather } from './weather.js';
import { cloudLayer } from './clouds.js';
import { midnightOf, moonAt, skyHour, sunAt, sunTimes } from './langit.js';
import nationalDays from './hari-libur.json' with { type: 'json' };
import { createLightning } from './lightning.js';
import { airBoards, airQuality } from './air-quality.js';
import { createBotany } from './materials/botany.js';
import { masonryTextures } from './materials/architecture.js';
import { clearings, cityDetails, fallbackMaterial, fallbackDepth } from './details.js';
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { logoLoading } from './logo-loading.js';
import { createFinish } from './miniature.js';
import { explorer } from './explore.js';
import { createInteraction } from './interact.js';
import { setupRecording } from './recording.js';
import { createTour } from './tour.js';
import { browserName, createSpeedTest, deviceName } from './kelancaran.js';
import { createGames, store } from './games.js';
import { lazyArcade } from './lazy-arcade.js';
import { fuelLots } from './models/fuel.js';
import { createProps } from './props.js';
import { onGrid } from './outage.js';
import { hunt, inArea, ordered, peaks, registered, resolveLandmarks } from './landmark-list.js';
import { createAbout } from './about.js';
import { createInstall } from './pwa.js';
import { createGlide, glideButton } from './glide.js';
import { createPhoto } from './photo.js';
import { encodeView, decodeView, shareLink, toast } from './share.js';
import { decodeChallenge } from './challenge.js';
import { createGuide } from './guide.js';
import { setupLanguage } from './language.js';
import { runoff } from './runoff.js';
import { CELL, WIDE, buried, clearance, drape, drawRelief, isFine, patched, landGeometry, lookFrom, projectOn, squaresOf, streamRelief } from './relief.js';
import { streamCover } from './cover.js';
import { G, buildingMaterial, groundMaterial, waterMaterial, roadMaterial, skyDome, landOf, texGroundMaterial, treeMaterial, SURF } from './shaders.js';
import { dataUrl } from './data-base.js';

// ------------------------------------------------------------------ konstanta peta
const SLAB = 260;           // tebal alas diorama (m)
const $ = id => document.getElementById(id);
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
  return decodeJakpus(buf);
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
  g.userData.home = settle(pos);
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

function buildingGeometry(B,mode) {
  const coarse=mode===2;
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
    if(coarse||bi===pad.building){
      // Leave the helipad clear of procedural rooftop equipment.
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
    if (b.kind === 4 || mode===3) { flatCap(b.rings, h + ph); return; }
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
const phone = phoneProfile(matchMedia('(pointer: coarse)').matches, size.w, size.h);
const renderer = new THREE.WebGLRenderer({ canvas, antialias:false, depth:phone, stencil:phone, powerPreference: 'high-performance' });
// Finished tiles and textures only live on the graphics card. Load the same
// view again if the browser takes that memory away.
canvas.addEventListener('webglcontextrestored',()=>{
  const now=Date.now();
  try{
    if(now-sessionStorage.getItem('dipulihkan')<60000)return;
    sessionStorage.setItem('dipulihkan',now);
  }catch{return;}
  history.replaceState(null,'',encodeView({...measure({pos:camera.position,tgt:controls.target}),minutes,weather:state.weather}));
  location.reload();
});
renderer.toneMapping = phone ? THREE.ACESFilmicToneMapping : THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.26;
let eco = phone;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfd9ee, 8000, 30000);
// Telefoto untuk mempertahankan skala maket saat kamera diputar.
const fov = monasView.fov;
let reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(fov / 2));
const camera = new THREE.PerspectiveCamera(fov, size.w / size.h, 5, 160000);
function syncZoom() {
  manualCamera();
  const prev = reach;
  reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.sub(controls.target).multiplyScalar(reach / prev).add(controls.target);
  controls.minDistance = 22 * reach;
  controls.maxDistance = FARTHEST * reach;
}
// Far enough to see Java and Madura from end to end, 1160 km high.
const FARTHEST = 1840000;
const viewDistance = () => camera.position.distanceTo(controls.target) / reach;
const controls = new MapControls(camera, canvas);
// The pointer moves in real pixels, while the canvas is measured at 100% zoom.
const syncPointer = () => controls.rotateSpeed = controls.panSpeed = size.zoom;
syncPointer();
controls.enableDamping = true;
controls.dampingFactor = .08;
controls.maxPolarAngle = 1.38;
controls.minDistance = 22 * reach;
controls.maxDistance = FARTHEST * reach;
controls.zoomToCursor = true;
function vista(x, z, height, bearing, elevation, y = 0, fitWidth = true) {
  const tgt = new THREE.Vector3(x, y, z);
  const distance = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * (fitWidth ? Math.max(1, monasView.aspect / camera.aspect) : 1);
  const pos = new THREE.Vector3().setFromSphericalCoords(distance, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(bearing)).add(tgt);
  return { pos, tgt };
}
function homeView() {
  const {center:[x,north],height,bearing,elevation} = monasView;
  return vista(x,-north,height,bearing,elevation);
}
const thamrin = () => vista(-1370, 1480, 765, 45, 32, 72);
const overview = () => vista(-630, 4900, 34800, 0, 64);
const regionalAreas = Object.assign({},...regions.map(r => r.places));
const areas = {
  gbk:[106.8026,-6.2185,865], scbd:[106.8092,-6.22585,950],
  dukuh:[106.8228,-6.201,850], grogol:[106.79,-6.167,1120],
  banteng:[106.8352,-6.1701,600], senayan:[106.7991,-6.226,920],
  pusat: [106.83008,-6.17212,880], barat:[106.7902,-6.1772,2400],
  timur:[106.8992,-6.2238,2100],
  selatan:[106.8012,-6.2445,990], seribu:[106.614,-5.746,1350],
  tidung:[106.502,-5.799,2100], pari:[106.619,-5.858,1800],
  sebira:[106.46094,-5.20471,1250]
};
// Setiap pintasan menghadap area pejalan kaki, bukan pusat tapak gedung.
const pedestrianViews = {
  gbkRun: [-3474,4213,109,46,30,3],
  monas: [-884,-606,130,33,33,7],
  gondangdia: [-311,569,111,-18,52,2],
  plaza: [-1413,1448,111,31,36,5],
  borobudur: [48,-1054,113,-143,38,7]
};
const shared = decodeView(location.hash), invited = decodeChallenge(location.hash);
if (invited) toast(invited.score ? 'Ada tantangan dari temanmu. Menyiapkan kota…' : 'Menyiapkan permainan…', 120000);
const sharedView = v => vista(v.x,v.z,v.height,v.bearing,v.elevation,v.y,false);
const HOME = shared ? sharedView(shared) : homeView();
camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt);
const clouds=cloudLayer(G);
const sky = skyDome(clouds.uniforms);
scene.add(sky,clouds.layer);
const lightning = createLightning(scene,{calm:matchMedia('(prefers-reduced-motion: reduce)').matches});
const showAir = airBoards(scene);
const ortho = new THREE.OrthographicCamera();
// `realistic` is the button of that name: a wide lens, no blur.
let realistic = false;
let finish = null, tiltOn = true, photo = null, interact = null, props = null, games = null;
// A video is drawn at its own size, whatever the screen and power saving say.
let fineScale = 0, resolution = 1;
const automatic=adaptiveQuality();
const easeDesktop = createEase(), easeSaving = createEase(45);
const sizeAll = () => {
  const full = renderRatio(phone,eco,devicePixelRatio/size.zoom,size.w,size.h);
  renderer.setPixelRatio(fineScale || Math.max(Math.min(phone&&eco ? .75 : 1,full),full*resolution));
  renderer.setSize(size.w, size.h, false);
  // Release the offscreen target when neither the lens effect nor bloom needs it.
  const wanted = !phone || tiltOn || !eco || photo?.active;
  if (finish && (!wanted || finish.eco !== eco)) { finish.dispose(); finish = null; }
  if (!wanted) return;
  if (finish) finish.resize();
  else { finish = createFinish(renderer, eco); finish.eco = eco; }
};
sizeAll();
addEventListener('resize', () => {
  syncPointer();
  sizeAll();
  camera.aspect = size.w / size.h; camera.updateProjectionMatrix();
});

// cahaya
const hemi = new THREE.HemisphereLight(0xcfe2f5, 0x6b604c, 1.3);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.radius = 1.1;
sun.shadow.bias = -0.000055;
sun.shadow.normalBias = .55;
scene.add(hemi, sun, sun.target);
const skylight = createSkylight(renderer,scene);
// Reflections, sharp shadows and the finish of the realistic view need a computer.
const rich = () => !phone && !eco;
function syncShadowSize() {
  const wanted=phone ? 1024 : eco ? 2048 : 4096;
  if(sun.shadow.mapSize.x===wanted)return;
  sun.shadow.mapSize.setScalar(wanted);
  sun.shadow.map?.dispose();
  sun.shadow.map=null;
  lastShadow=null;
}

// ------------------------------------------------------------------ dunia
const world = new THREE.Group(), tall = new THREE.Group();   // `tall` diskalakan tingginya
scene.add(world); world.add(tall);
const mats = {};
const viewport = new Viewport();
let corridorsPending=false;
function loadCorridors(){
  corridorsPending=true;
  import('./corridors.js').then(({mountCorridors})=>{
    mountCorridors(world,viewport,slopes);
    viewport.scale=null;
  }).catch(error=>{
    console.warn(error);
    setTimeout(()=>{corridorsPending=false;},15000);
  });
}
viewport.phone=phone;
function surfaceMesh(geo,mat,cast=false){
  const mesh=place(new THREE.Mesh(geo,mat),geo.userData.home);
  mesh.receiveShadow=true;
  mesh.castShadow=cast;
  return mesh;
}
const surfaces={
  flat(rows,y,mat,scope=viewport){
    scope.batch(world,rows,r=>mapBounds(r[0],y),
      chunk=>surfaceMesh(drape(flatGeometry(chunk,y)),mat),{},1100);
  },
  lines(rows,y,mat,cast=false,scope=viewport,options={}){
    const kind=options.kind??(mat===mats.major?'major':mat===mats.minor?'minor':mat===mats.river?'river':'rail');
    rows=stitchLines(rows);
    if(kind==='major') markJunctions(rows);
    const parts=splitLines(rows);
    if(kind==='major') streetLights(parts,scope);
    scope.batch(world,parts,r=>mapBounds(r.pts,typeof y==='function'?12:y,r.w),
      chunk=>surfaceMesh(drape(ribbonGeometry(chunk,y,kind)),mat,cast),options,1100);
  }
};
const lam = (color, layer = 0, extra = {}) => new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2, ...extra });

let gameData, modelled=[];
let D, region, districts, overviews, updateRelief, updateCover, updateInfra, moreRoads = 0, updateDetails, traffic, transit, destinations, controlsRoad, B_COUNT = 0, groundTex;
const labels = [];
let retryTransport=false,updateTransport, loadTransport, updateLabels, updatePedestrians, updateSites, updateFerry, pedestrianDensity = $('pedestrians').valueAsNumber / 100;
let rain, sea, updateNature;

async function buildStreets() {
  $('stage').textContent = 'Memuat jalan dan sungai…';
  D = await loadData(dataUrl('data/jakpus.bin.gz'));
  mats.water = waterMaterial(2,'#123444',.40,1);
  mats.river = waterMaterial(2,'#284239',.35,0);
  mats.pond = waterMaterial(2,'#183828',.32,2);
  surfaces.flat(D.waterPolys,.6,mats.pond);
  const rivers=D.waterLines.map(l=>({pts:l.pts,w:WW[l.cls]}));

  const minor = D.roads.filter(r => r.cls >= 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  const major = D.roads.filter(r => r.cls < 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  mats.minor = cutRoad(roadMaterial(phone?'#55575a':'#66686a', 'minor', 3)); mats.major = roadMaterial('#45484c', 'major', 4);

  const tracks = D.rails.map(r => ({ pts:r.pts, w:4.2 }));
  const viaduct = tracks.filter(r => r.pts.some((x,i,p) => !(i%2) && trackHeight(x,p[i+1]) > 1.3));
  surfaces.lines(viaduct.map(r=>({pts:r.pts,w:6.2})),(x,n)=>trackHeight(x,n)-.18,lam('#b2b5b6',2),true);
  surfaces.lines(tracks,trackHeight,roadMaterial('#645a51','rail',5));
  surfaces.lines(rivers,.65,mats.river);
  surfaces.lines(major,1.1,mats.major);
  mats.walk=phone?null:cutRoad(walkMaterial());
  if(mats.walk)surfaces.lines(walkLines(major),.8,mats.walk,false,viewport,{level:view=>paved(view)?1:0});
  surfaces.lines(minor,.9,mats.minor);

  $('stage').textContent = 'Membentuk daratan dan taman…';
  await show();
}

// The graphics card keeps the picture, so our copy can go.
const uploadOnce=texture=>{texture.onUpdate=()=>{texture.onUpdate=null;texture.image.data=null;};return texture;};

// Grass everywhere until the land arrives, so the map is there from the first frame.
let meadow;
function layMeadow() {
  // Land without a city on it, until the grid of the region is there.
  SURF.uMetro.value=new THREE.DataTexture(new Uint8Array([0,255]),1,1,THREE.RGFormat);
  SURF.uMetro.value.needsUpdate=true;
  mats.street = onGrid(new THREE.PointsMaterial({size:26,map:glowTex,color:'#ffc679',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}),true);
  mats.land=cutGround(texGroundMaterial(null,'#8f8a80','land'));
  meadow=surfaceMesh(new THREE.PlaneGeometry(4e4,4e4).rotateX(-Math.PI/2),mats.land);
  meadow.position.copy(controls.target).setY(0);
  world.add(meadow);
}

async function buildTerrain() {
  // Each part shows as soon as its own data is there.
  const texture=phone ? null : loadGround();
  await Promise.all([buildStreets().then(()=>buildParks(texture)), buildLand(texture)]);
  $('stage').textContent = 'Menanam pepohonan…';
}

async function buildParks(texture) {
  groundTex=await texture;
  const GREENC = ['#c4d0a8', '#d2dcb4', '#c8d8a8', '#b8bca4', '#9aa888', '#d8d2c2'];
  mats.park = cutGround(texGroundMaterial(groundTex,GREENC[0],'green',1));
  const byCls = {};
  for (const g of D.greens) (byCls[g.cls] ||= []).push(g.rings);
  for (const k in byCls) {
    const mat=k==5 ? groundMaterial('#a5a7a4',{amt:.24,scale:.24,layer:1,plaza:true})
      : texGroundMaterial(groundTex,GREENC[k],'green',1);
    surfaces.flat(byCls[k],.3+k*.05,mat);
  }
  await show();
}

// Density of the city and the large roads as a picture, and where it lies.
function gridTexture({mask,grid:[width,height]}) {
  const grid=new THREE.DataTexture(mask,width,height,THREE.RGFormat);
  grid.magFilter=THREE.LinearFilter;
  grid.minFilter=THREE.LinearMipmapLinearFilter;
  grid.generateMipmaps=true;
  grid.needsUpdate=true;
  return uploadOnce(grid);
}
let firstGrid, slopes;
const gridFrame=({grid:[width,height,west,south,step]})=>new THREE.Vector4(west,south,width*step,height*step);

// West, south, east and north of these outlines.
function limits(rings) {
  const box=[Infinity,Infinity,-Infinity,-Infinity];
  for(const r of rings)for(let i=0;i<r.length;i+=2){
    box[0]=Math.min(box[0],r[i]);box[1]=Math.min(box[1],r[i+1]);
    box[2]=Math.max(box[2],r[i]);box[3]=Math.max(box[3],r[i+1]);
  }
  return box;
}

// Is part of the map in view still on its way?
const loading=()=>districts.busy()||updateDetails.busy()||!!overviews?.busy()||!!updateRelief?.busy()||!!updateCover?.busy()||!!updateInfra?.busy();
const updateLogo=logoLoading(document.querySelector('header h1'));

// The ground in squares of 16 km that follow its slopes, and larger ones for the
// view of the whole island.
const LAND=16384, FAR_LAND=131072;
function landBase(rings,material) {
  const shades=['#7a5a3c','#3b2a1d'].map(c=>hex(c).toArray().map(v=>v*255));
  const layer=(size,mode)=>{
    const squares=new Map();
    squaresOf(rings,size,(ring,x,n)=>{
      const key=x+','+n;
      if(!squares.has(key))squares.set(key,{x,n,rings:[]});
      squares.get(key).rings.push(ring);
    });
    for(const {x,n,rings:parts} of squares.values()){
      const box=mapBounds(parts.flat(),0);
      box.min.y=-9;
      const centre={x:home(x+size/2),z:home(-n-size/2)};
      viewport.add(world,box,step=>{
        const {ground,shore}=landGeometry(parts,x,n,size,Math.abs(step),centre,SLAB,shades),mesh=surfaceMesh(ground,material);
        if(shore){
          const cliff=new THREE.Mesh(shore,mats.soil);
          cliff.receiveShadow=true;
          mesh.add(cliff);
        }
        return mesh;
      },{level:view=>mode(view,x,n)});
    }
  };
  layer(LAND,(view,x,n)=>view.height>FAR_LAND?0:isFine(x,n,LAND)?(patched(x,n,LAND)?-CELL:CELL):WIDE);
  // At island scale, one wide cell covers less than a phone pixel.
  layer(FAR_LAND,view=>view.height<=FAR_LAND?0:view.height>400000&&view.range<.85?WIDE*2:WIDE);
}

// Show the fine grid of a region on its land until the function it returns puts
// the coarse one back.
function fineGrid(uniforms,data,coarse) {
  const grid=gridTexture(data);
  data.mask=null;
  uniforms.uMetro.value=grid;
  uniforms.uMetroXf.value=gridFrame(data);
  lastShadow=null;
  return ()=>{
    uniforms.uMetro.value=coarse.uMetro;
    uniforms.uMetroXf.value=coarse.uMetroXf;
    grid.dispose();
  };
}

// The land beyond the first map comes after the first picture, so the start
// stays as quick as without it. Its fine grid and tiles wait for the camera.
async function extendMap() {
  const java=await loadOverview('java');
  const coarse={uMetro:gridTexture(java),uMetroXf:gridFrame(java)};
  // The start has brought the first map in detail.
  const regions=[{file:'metro',bounds:limits(region.land),open:data=>fineGrid(SURF,data,coarse),
    close:()=>{SURF.uMetro.value=coarse.uMetro;SURF.uMetroXf.value=coarse.uMetroXf;firstGrid.dispose();firstGrid=null;}}];
  const grounds=[];
  for(const part of java.regions) {
    const uniforms={uMetro:{value:coarse.uMetro},uMetroXf:{value:coarse.uMetroXf}};
    landBase(part.land,cutGround(landOf(texGroundMaterial(groundTex,'#8f8a80','land'),uniforms)));
    grounds.push([part.land,uniforms]);
    region.land.push(...part.land);
    B_COUNT+=part.count;
    moreRoads+=part.roads;
    regions.push({file:'metro-'+part.id,bounds:limits(part.land),open:data=>{
      updateMap.detail(data);
      if(part.folder)for(const tile of data.tiles)tile.folder=part.folder;
      const back=fineGrid(uniforms,data,coarse);
      districts.add(data.tiles);
      return ()=>{districts.drop(data.tiles);back();};
    }});
  }
  addBeaches(region.land,viewport,world,()=>{viewport.scale=null;});
  createMountains(world,viewport,({x,n})=>{
    const ground=grounds.find(([land])=>land.some(ring=>inPoly(ring,x,n)));
    if(!ground)return slopes;
    return ground[2]??=slopeOf(landOf(texGroundMaterial(groundTex,'#8f8a80','land'),ground[1]));
  });
  updateMap.extend(java);
  updateCover=streamCover(()=>{viewport.scale=null;});
  updateRelief=streamRelief(()=>{lastShadow=null;viewport.scale=null;});
  updateInfra=streamInfra({world,network:transit.data,sites:destinations.sites,controls:controlsRoad});
  java.mask=null;
  overviews=streamOverviews(regions);
  lastShadow=null;
  // A camera that stands still looks again too.
  viewport.scale=null;
  countCity();
}

async function buildLand(texture) {
  [region, groundTex] = await Promise.all([loadRegion(), texture]);
  // Daratan dan pulau memakai proyeksi meter yang sama.
  const grid=gridTexture(region);
  SURF.uMetro.value.dispose();
  SURF.uMetro.value=firstGrid=grid;
  SURF.uMetroXf.value=gridFrame(region);
  if(groundTex)mats.land=cutGround(texGroundMaterial(groundTex,'#8f8a80','land'));
  mats.soil=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  mats.soil.defines={RELIEF_SKIRT:''};
  landBase(region.land,mats.land);
  slopes=slopeOf(texGroundMaterial(groundTex,'#8f8a80','land'));
  createHills(world,viewport,region.hills,slopes);
  meadow.removeFromParent();
  meadow.geometry.dispose();
  meadow=null;

  // laut di sekeliling diorama
  // Cells of 15 km near the camera, and one row that reaches the horizon.
  const water = new THREE.PlaneGeometry(6.3e5,6.3e5,42,42), corner = water.attributes.position;
  for (let i = 0; i < corner.count; i++) for (const axis of ['X','Y']) {
    const v = corner['get'+axis](i);
    if (Math.abs(v) > 3.1e5) corner['set'+axis](i, Math.sign(v)*1.5e7);
  }
  sea = new THREE.Mesh(water, waterMaterial(0, '#0e2830', .45));
  sea.material.defines = {...sea.material.defines, RELIEF_SEA:''};
  sea.rotation.x = -Math.PI / 2; sea.position.y = -5; sea.receiveShadow = true;
  world.add(sea);
  updateNature=createNature(world);
  await show();
}

async function buildMap() {
  const [,details,flyovers,props] = await Promise.all([
    buildTerrain(), cityDetails(tall, at, () => { lastShadow=null; }), loadFlyovers(), loadInfrastructure()
  ]);
  addFlyovers(world,viewport,flyovers);
  Object.assign(G,masonryTextures(renderer));
  const inLot=lotIndex([...props.lots,...props.life,...diningLots(props.dining),...fuelLots(props.fuel),...restLots]);
  Object.assign(clearings,{lots:fuelLots(props.fuel),old:props.cleared});
  // The landmarks need the cleared lots above. They load while the trees grow.
  updateDetails = details;
  for(const i of props.razed)D.buildings[i].razed=true;
  const mapped=D.buildings.filter(b=>b.h>14);
  D.buildings=clearCore(D.buildings).filter(b=>{
    if(b.razed)return false;
    if(b.h>12)return true;
    const p=b.rings[0];
    let x=0,n=0;
    for(let i=0;i<p.length;i+=2){x+=p[i];n+=p[i+1];}
    return !inLot(x*2/p.length,n*2/p.length);
  });
  const kept=new Set(D.buildings);
  modelled=mapped.filter(b=>!kept.has(b));
  await show();
  const onDeck=deckIndex(flyovers);
  plantTrees((x,n)=>onDeck(x,n)||inLot(x,n,4,4)||coreSite(x,-n));
  D.trees=null;
  $('stage').textContent = 'Menyusun gedung dan jembatan…';
  await show();
  B_COUNT=D.buildings.length;
  if(!phone)addCentreGrounds(onDeck);
  const facade=fallbackMaterial(buildingMaterial());
  viewport.batch(tall,D.buildings,b=>mapBounds(b.rings[0],b.h+7,2),(items,mode)=>{
    const mesh=surfaceMesh(buildingGeometry(items,mode),facade,true);
    mesh.customDepthMaterial=fallbackDepth;
    return mesh;
  },{scaled:true,level:view=>{
    if(view.height>15000)return 0;
    if(view.height>(view.eco?3500:6500))return 2;
    // Keep pitched roofs, skip small mechanical equipment and parapets.
    return view.eco && view.height>1500 ? 3 : 1;
  }},420);
  B_COUNT += region.tiles.reduce((n,t)=>n+t.count,0);
  await show();
  $('stage').textContent = 'Menyiapkan lalu lintas…';
  return {flyovers,props,inLot,onDeck};
}

// Medians and paved yards of the centre, see pavements.js. Squares of 1.1 km.
function addCentreGrounds(onDeck) {
  const split=rows=>{
    const cells=new Map();
    for(const r of rows){
      const key=Math.floor(r[0]/1100)+':'+Math.floor(r[1]/1100);
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(r);
    }
    return cells.values();
  };
  for(const rows of split(D.buildings.map(b=>yardAround(b.rings[0],b.h)).filter(Boolean)))addYards(world,viewport,rows);
  const major=D.roads.filter(r=>r.cls<5).map(r=>({pts:r.pts,w:RW[r.cls]}));
  for(const rows of split(medianSpots(major,onDeck)))addMedians(world,viewport,rows);
}

async function build() {
  layMeadow();
  drawMap(await raf());
  const [{flyovers,props,inLot,onDeck},locations,network,flow] = await Promise.all([
    buildMap(), loadPlaces().catch(error => { console.warn(error); return [[],[]]; }), loadTransit(),
    fetch(dataUrl('data/traffic.bin.gz')).then(response=>{
      if(!response.ok)throw Error('Gagal memuat arah jalan');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    })
  ]);
  D.roads.forEach((road,i)=>road.flow=flow.core[i]);
  for(const tile of region.tiles)tile.flow=flow[tile.id];
  for(const [i,codes] of Object.entries(flow.signals)){
    props.signals[i][2].forEach((arm,j)=>arm[4]=codes[j]);
  }
  landmarks();
  const [places, routes] = locations;
  prepareNetwork(network,flyovers);
  gameData={onDeck,dining:props.dining,places:places.slice()};
  destinations=siteCatalog(network);
  for(const key of ['life','lots'])props[key]=uncovered(props[key],destinations.sites);
  controlsRoad=infrastructure(props,world,viewport,network,destinations.jumps);
  places.push(...diningPlaces(props.dining),...fuelPlaces(props.fuel));
  updateSites=mountSites(destinations,viewport,tall,world,places,$('region'),(...args)=>traffic.addRoads(...args));
  // The timetables know the holidays of a few months only.
  network.holidays=[...new Set([...network.holidays,...nationalDays.filter(d=>!d[2]).map(d=>d[0].replaceAll('-',''))])].sort();
  transit = createTransit(world,viewport,network);
  transit.cgkPlanes=[];
  transit.regionalPlanes=[];
  transit.trackedFlight=()=>fly?.aircraft?fly.flight:null;
  transit.releaseFlight=()=>{if(fly?.aircraft){fly=null;cgk.release();}};
  // JIS has a higher label supplied by its stadium tile.
  updateLabels = createLabels(labels, places.filter(p=>p[0]!==icons.jis.name), $('labels-layer'), $('labelCategory'), r => {
    if (r.stop) return transit.selectStop(r.stop);
    // Labels of whole districts have no building to outline.
    if (!r.d || r.kind !== 'landmark' || singles.has(r.name)) interact.show(r); else interact.close();
    const target = new THREE.Vector3(r.x,r.d ? 0 : r.y * tall.scale.y * .38,r.z);
    const distance = r.d ?? Math.max(r.kind==='food' ? 48 : r.kind==='fuel' ? 62 : 275, r.y * tall.scale.y * 1.75);
    flyTo(target, Math.min(viewDistance(), distance));
  },transit);
  updatePedestrians = createPedestrians(world, routes);
  await raf();

  traffic = createTraffic(world,D.roads,glowTex,network.routes,flyovers,onDeck,controlsRoad);
  traffic.setPlaces(gameData.places);
  mats.head = traffic.head;
  districts = addDistricts(region,viewport,world,tall,mats,{
    sites:destinations.sites,inLot,
    surfaces,rail:cutRoad(roadMaterial('#8a7c6d','rail',5)),inside:inPoly,onDeck,traffic,
    addPlaces:updateLabels.addPlaces,addWalks:updatePedestrians.addWalks
  });
  makeRain();
}

// ------------------------------------------------------------------ pohon
function plantTrees(onDeck) {
  // grid okupansi 4 m: gedung, jalan, rel, dan air ditandai agar pohon tidak tumbuh di atasnya
  let X0 = 1e9, Y0 = 1e9, X1 = -1e9, Y1 = -1e9;
  const B = D.boundary;
  for (let i = 0; i < B.length; i += 2) { X0 = Math.min(X0, B[i]); X1 = Math.max(X1, B[i]); Y0 = Math.min(Y0, B[i + 1]); Y1 = Math.max(Y1, B[i + 1]); }
  const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length / 2 - 1; i < r.length / 2; j = i++) { const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const CS = 4, GW = Math.ceil((X1 - X0) / CS) + 1, GH = Math.ceil((Y1 - Y0) / CS) + 1;
  let occ = new Uint8Array(GW * GH);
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
  const add = (x, y, k) => { if (free(x, y) && inside(B, x, y) && !onDeck(x,y) &&
      Math.hypot(x + 1341, y + 1522) > 44 &&
      // Keep the ceremonial lawn south of Istana Merdeka clear.
      !(Math.abs(x+1208)<33 && Math.abs(y-1143)<31) &&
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
    const made=[];
    // From all branches to a few cards of leaves, see trees.js. The finer ones
    // are only made once a tree is that close.
    const detail = step => {
      const {wood,leaf} = botany.tree(id,...[[0],[0,true],[1],[2]][step]);
      for (let j=0; j<wood.attributes.uv.count; j++) wood.attributes.uv.setXY(j,-1,0);
      return leaf ? mergeGeometries([wood,leaf]) : wood;
    };
    return Object.defineProperties({},Object.fromEntries([0,1,2,3].map(step=>[step,{get:()=>made[step]??=detail(step)}])));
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
    const kinds=variants[(key%variants.length+variants.length)%variants.length];
    if(!kinds[PLAIN_TREE].boundingSphere)kinds[PLAIN_TREE].computeBoundingSphere();
    const bound=kinds[PLAIN_TREE].boundingSphere;
    const data=new Float32Array(trees.length*5);
    let count=0;
    const box=new THREE.Box3();
    trees.forEach(([x,y,k0])=>{
      const k=k0*(.65+rnd()*.65),angle=rnd()*6.28,h=k*(.85+rnd()*.32);
      // Preserve the random sequence for the other districts when clearing
      // the paved approaches to the Senayan gates and Plaza Indonesia.
      if ((x+3541)**2+(y+2950)**2<21**2 || (x+1371)**2+(y+1452)**2<17**2)return;
      data.set([x,-y,k,angle,h],count++*5);
      const r=(bound.radius+bound.center.length())*Math.max(k,h)+3;
      box.expandByPoint(pos.set(x-r,-2,-y-r));
      box.expandByPoint(pos.set(x+r,r,-y+r));
    });
    if(!count)continue;
    viewport.add(tall,box,()=>treeGroup(kinds,material,count),{
      scaled:true,level:view=>view.height<6200 ? 1 : 0,
      update(im,view){
        im.begin();
        const limit=(view.eco ? Math.ceil(count*.28) : count)*5;
        for(let i=0;i<limit;i+=5){
          const x=data[i],z=data[i+1],k=data[i+2],h=data[i+4];
          const radius=(bound.radius+Math.hypot(bound.center.x,bound.center.z))*Math.max(k,h)+3;
          if(!view.visible(x,bound.center.y*h,z,radius))continue;
          q.setFromAxisAngle(yAxis,data[i+3]);
          matrix.compose(pos.set(x,0,z),q,size.set(k,h,k));
          im.put(matrix,view.eco?PLAIN_TREE:treeDetail(view.span(x,h*6,z)));
        }
        im.end(true);
      }
    });
  }
  mats.tree = material;
  mats.variants = variants;
  // The tree layers above keep this scope alive.
  occ = null;
}

// ------------------------------------------------------------------ peta permukaan untuk shader tanah
// grid 6 m: R = jalan (+ bahu 2,4 m), G = tapak gedung, B = tajuk pohon, A = rel; lalu diburamkan
function surfaceMap(X0, Y0, X1, Y1, trees, RW, inside) {
  const CS = phone ? 8 : 6, W = Math.ceil((X1 - X0) / CS) + 2, H = Math.ceil((Y1 - Y0) / CS) + 2, N = W * H;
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
  const t = new Float32Array(N);
  const blur = g => {
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += g[j * W + clamp(i + d, 0, W - 1)]; t[j * W + i] = s / 3; }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += t[clamp(j + d, 0, H - 1) * W + i]; g[j * W + i] = s / 3; }
  };
  blur(ch[0]); blur(ch[1]); blur(ch[1]); blur(ch[2]); blur(ch[3]);
  const data = new Uint8Array(N * 4);
  for (let k = 0; k < N; k++) for (let c = 0; c < 4; c++) data[k * 4 + c] = Math.min(255, ch[c][k] * 255);
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  uploadOnce(tex);
  SURF.uSurf.value = tex; SURF.uSurfXf.value.set(X0, Y0, W * CS, H * CS); SURF.uSurfOn.value = 1;
}
async function loadGround() {
  const layer = async (name, color) => {
    const image = await new THREE.ImageLoader().loadAsync(dataUrl('assets/terrain/ground_'+name+'.webp'));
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
    uploadOnce(t);
    return {value:t};
  };
  const [uGndA,uGndD] = await Promise.all([layer('albedo',true), layer('data',false)]);
  return {uGndA,uGndD};
}

// ------------------------------------------------------------------ landmark
function at(lon, lat) { const [e, n] = ll(lon, lat); return new THREE.Vector3(e, 0, -n); }
function landmarks() {
  labels.push(['PGN Pusat', new THREE.Vector3(-2222.5, 51, -2372), 1000],
    ['Monas', at(106.82715, -6.17539).setY(140), 310],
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
  ];
  for (const [t, lon, lat, d] of [...L,...Object.values(regionalAreas)]) labels.push([t, at(lon, lat).setY(60), d]);
  labels.push(['Gunung Tangkuban Parahu', new THREE.Vector3(85700,480,63700), 4700]);
  labels.push(['Jakarta',at(106.827,-6.18).setY(60),3500]);
}

// ------------------------------------------------------------------ lampu jalan (titik bercahaya)
const glowTex = glowTexture();
function streetLights(roads,scope) {
  scope.batch(world,roads,r=>mapBounds(r.pts,8,20),streets,
    {level:v=>v.height<(v.eco?330:810)?1:0},520);
  scope.batch(world,roads,r=>mapBounds(r.pts,7,20),rows=>{
    const p=streetLampPositions(rows);
    const g=new THREE.BufferGeometry(),at=settle(p);
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    return place(new THREE.Points(g,mats.street),at);
  },{level:view=>view.lights && view.height<=15000 ? 1 : 0},1200);
}

const state = { day:'work', weather:'auto', weatherSource:'bmkg', clock:'play', speed:1, wind:true, ortho:false, pointer:false };
const localWeather = createLocalWeather(reportWeather);
const YA = new THREE.Vector3(0,1,0);
let density=$('density').valueAsNumber / 100, rainSlow=1;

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
function updateRain(t,storm,drops=1,lens) {
  const dist = viewDistance(), R = lens?Math.max(50,lens.position.y*2):clamp(dist * .7, 150, 5000), H = R * 1.2, len = R * .035;
  const p = rain.geometry.attributes.position.array, c = controls.target, ox = home(c.x), oz = home(c.z);
  rain.position.set(ox,0,oz);
  const data=rain.userData.d, limit=(storm ? RN*3 : RN*1.5*drops)*(eco ? .35 : 1);
  let n=0;
  for(let i=0;i<limit;i+=3){
    const x=c.x+(data[i]-.5)*2*R, z=c.z+(data[i+1]-.5)*2*R, s=data[i+2];
    const y=H-((t*H*.9*(.8+s*.4)+s*H)%H);
    if(!viewport.visible(x,y-len*.5,z,len*.6,false))continue;
    p[n++]=x-ox; p[n++]=y; p[n++]=z-oz;
    p[n++]=x-ox-len*.15*G.uWind.value; p[n++]=y-len; p[n++]=z-oz;
  }
  rain.geometry.setDrawRange(0,n/3);
  rain.geometry.attributes.position.clearUpdateRanges();
  rain.geometry.attributes.position.addUpdateRange(0,n);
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

let minutes = shared?.minutes ?? 7 * 60 + 41, raining = false, showLabels = true, shadows = true, lastSky = -99, lastShadow = null;
let lastCloud = -1, lastHaze = 0;
// Sun and moon of today above the middle of the view, each minute of the clock.
const heaven = {stamp:'',day:'',times:[360,1080],sun:null,moon:null};
function lookUp() {
  const lon=Math.round((LON0+controls.target.x/KX)*4)/4, lat=Math.round((LAT0-controls.target.z/KY)*2)/2;
  const start=midnightOf(Date.now()), day=start+','+lat+','+lon, stamp=day+','+Math.round(minutes*2);
  if(stamp===heaven.stamp)return heaven;
  if(day!==heaven.day)heaven.times=sunTimes(start,lat,lon);
  const now=start+minutes*60000;
  return Object.assign(heaven,{stamp,day,sun:sunAt(now,lat,lon),moon:moonAt(now,lat,lon)});
}
function applyTime(cloud,haze=0) {
  const {times,sun:sunny,moon} = lookUp();
  const h = minutes / 60, painted = skyHour(minutes,times), night = nightAt(painted), day = 1 - night;
  // Keep the darker end of the phone's filmic curve legible after sunset.
  if(phone)renderer.toneMappingExposure=1.18+night*1.55;
  U.uNight.value = night;
  U.uHour.value = h; U.uWet.value = raining ? 1 : 0;
  if (Math.abs(painted*60 - lastSky) > .5 || cloud!==lastCloud || haze!==lastHaze) {
    lastSky = painted*60;
    lastCloud = cloud; lastHaze = haze;
    const [top, bot] = skyAt(painted);
    G.uZenith.value.set('#' + top); G.uHorizon.value.copy(bot);
    G.uZenith.value.lerp(new THREE.Color('#7d8b99'),cloud*.6*day);
    G.uHorizon.value.lerp(new THREE.Color('#a6b0ba'),cloud*.5*day);
    // Brown-grey dust by day, the orange glow of the city at night.
    G.uZenith.value.lerp(new THREE.Color('#9c9a92').multiplyScalar(.12+.88*day),haze*.85);
    G.uHorizon.value.lerp(new THREE.Color('#b8ac98').lerp(new THREE.Color('#604634'),night),haze*.9);
    G.uHaze.value = haze;
    scene.fog.color.copy(G.uHorizon.value);
  }
  // By night the moon gives the light, or the glow of the sky where there is none.
  const el = sunny.y, sunUp = el > -.05, moonlit = !sunUp && moon.y > .1;
  const from = sunUp ? sunny : moon, flat = Math.hypot(from.x,from.z);
  // Straight above, all walls would be in the shade.
  const lean = Math.max(0,1-flat/.35)*.2*(from.z<0?-1:1);
  const dir = sunUp || moonlit ? new THREE.Vector3(from.x, Math.max(sunUp?.12:.4, from.y), from.z+lean) : new THREE.Vector3(-.4, .8, .5);
  sun.position.copy(controls.target).addScaledVector(dir.normalize(), 6000);
  sun.target.position.copy(controls.target);
  const warm = clamp(1 - el * 1.45, 0, 1);
  sun.color.setRGB(1, .965 - warm * .22, .89 - warm * .40);
  sun.intensity = sunUp ? 0.8 + 4.1 * clamp(el * 2.4, 0, 1) : moonlit ? .22+.1*moon.lit : .22;
  G.uMoonDir.value.copy(moon); G.uMoonSun.value.copy(sunny);
  if (!sunUp) sun.color.setRGB(.6, .7, 1);
  // Studio light by day: warm key, soft neutral fill. Nights stay blue.
  hemi.intensity = .12 + .98 * day;
  hemi.color.setRGB(.46 + .36 * day, .64 + .25 * day, 1);
  hemi.groundColor.setRGB(.22 + .36 * day, .29 + .20 * day, .48 - .10 * day);
  G.uSunDir.value.copy(dir);
  G.uSunCol.value.copy(sun.color);
  G.uSunAmt.value = sunUp ? clamp(el * 4, 0, 1) * (1-.9*cloud) * (1-.65*haze) : 0;
  sun.intensity *= 1-.65*cloud;
  hemi.intensity *= 1-.2*cloud;
  sun.intensity *= 1-.45*haze;
  sun.color.lerp(new THREE.Color(1,.74,.46),.4*haze*day);
  mats.street.opacity = night * .9;
  if (mats.head) mats.head.opacity = Math.min(1, night * 1.2 + (raining ? .3 : 0));

}

const glide = createGlide({calm:matchMedia('(prefers-reduced-motion: reduce)').matches}), arm = new THREE.Vector3();
// The panel "Jawa hari ini" and its data, see hari-ini.js.
let today = null, wantToday;
// Keep the plane as the pivot when the user takes over the camera angle.
function manualCamera(){
  if(fly?.aircraft)fly.manual=true;
  else fly=null;
}
function vehicleOrbit(on){
  controls.zoomToCursor=controls.enablePan=!on;
  controls.mouseButtons.LEFT=on?THREE.MOUSE.ROTATE:THREE.MOUSE.PAN;
  controls.touches.ONE=on?THREE.TOUCH.ROTATE:THREE.TOUCH.PAN;
}
let captureActivity;
let fly = null, interacting = false, tour, explore, cgk, helicopter, speedTest;
const viewOf = (tgt, dist) => ({tgt, pos: tgt.clone().addScaledVector(camera.position.clone().sub(controls.target).normalize(), dist * reach)});
function flyTo(tgt, dist) {
  transit.track(null);
  const {pos} = viewOf(tgt, dist);
  fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: pos };
}
// Frame a tapped building from the current direction.
function placeView({x,z,h,span}) {
  const top = h * tall.scale.y;
  return viewOf(new THREE.Vector3(x, top * .42, z), Math.max(75, top * 2.5, span * 2.3) * Math.max(1, .95 / camera.aspect));
}
// What the camera shows, independent of the lens and the shape of the window.
function measure({pos, tgt}) {
  const s = new THREE.Spherical().setFromVector3(pos.clone().sub(tgt));
  return {x:tgt.x, y:tgt.y, z:tgt.z,
    height: s.radius * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)),
    bearing: THREE.MathUtils.radToDeg(s.theta), elevation: 90 - THREE.MathUtils.radToDeg(s.phi)};
}
function viewLink(view) {
  const hash = encodeView({...measure(view), minutes, weather:state.weather});
  return location.href.split('#')[0] + hash;
}

// ------------------------------------------------------------------ UI
let cityAudio, updateMap;
function ui() {
  function syncTilt(){
    $('tilt').classList.toggle('on',tiltOn);
  }
  $('eco').classList.toggle('on',eco);
  syncTilt();
  $('time').addEventListener('input', e => { minutes = +e.target.value; });
  state.events = setupEvents(scene, site => {
    if(site.view){
      // Arrive at the right moment, with the sky of the scene and the clock at its own pace.
      const [x,z,height,bearing,elevation,y]=camera.aspect<.85&&site.portrait||site.view;
      document.querySelector('#weather [data-mode="'+(site.weather??'sun')+'"]').click();
      document.querySelector('#speeds [data-speed="1"]').click();
      minutes=site.start*60;
      if(site.whole){
        const {x,z,height,width,bearing=0,elevation}=regionView(site.whole,camera.aspect<1);
        move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
        return;
      }
      move(vista(x,z,height,bearing,elevation,y*tall.scale.y));
      return;
    }
    const {x,z,height,bearing,elevation,base}=site;
    const compact=size.h<670 && size.w<1050;
    const targetHeight=site.kind==='ceremony'?3.9:site.kind==='birthday'?2.35:1.35;
    move(vista(x,z,height,bearing,elevation,base*tall.scale.y+targetHeight-(compact?1.35:0)));
  });
  cityAudio = setupPanel(state, () => transit.track(null));
  setupTransitPanel(transit,move,vista);
  let pending, retry=0;
  loadTransport=()=>pending??=import(new URL(transportUrl+(retry?'&r='+retry:''),document.baseURI).href)
    .then(({default:start})=>{
      const api=start(name=>modelShared[name]);
      updateTransport=api.mount(viewport,world,transit,updateLabels,()=>minutes,(time,pose,end,row)=>{
        if(!$('transitSheet').hidden)$('network').click();
        // Clicking a map label keeps the current clock and simulation speed.
        if(time!=null){
          minutes=time;
          document.querySelector('#speeds [data-speed="1"]').click();
        }
        const target=()=>{
          const p=pose(minutes);
          if(!p||minutes>end){fly.aircraft=false;fly.elapsed=16;return fly.t1.clone();}
          if(row.track&&!fly.manual){
            const angle=28+26*THREE.MathUtils.smoothstep(p.height,500,6500);
            const offset=movieOffset.setFromSphericalCoords(distance,(90-angle)*Math.PI/180,-26*Math.PI/180);
            fly.p1.copy(fly.t1).add(offset);
          }
          return new THREE.Vector3(p.x,p.y+3,p.z);
        };
        const movieOffset=new THREE.Vector3();
        const initial=pose(minutes);
        if(!initial)return;
        const p=new THREE.Vector3(initial.x,initial.y+3,initial.z);
        move(vista(p.x,p.z,row.track?(row.type==='AT72'?120:150):160,-26,28,p.y));
        const distance=fly.p1.distanceTo(fly.t1);
        Object.assign(fly,{follow:target,elapsed:0,aircraft:true,flight:{id:row.key,number:row.number,intercity:!!row.track}});
      });
    }).catch(error=>{
      console.warn('Transportasi Jawa belum tersedia',error);
      retry++;pending=null;retryTransport=true;
      $('scheduleInfo').textContent='Gagal memuat transportasi Jawa. Buka kembali Transport untuk mencoba lagi.';
    });
  transit.loadCities=async()=>{await loadTransport();if(!updateTransport)throw Error('Bus kota');};
  $('network').addEventListener('click',loadTransport);
  updateFerry=setupFerry(viewport,world,mats.water,(departure,at,name)=>{
    if(transit.state.mode||transit.state.route)$('exitTransit').click();
    if(!$('transitSheet').hidden)$('network').click();
    if(departure!==undefined){
      minutes=departure;
      document.querySelector('#speeds [data-speed="30"]').click();
    }
    const target=()=>at(minutes).add(new THREE.Vector3(0,5,0));
    const p=target();
    move(vista(p.x,p.z,89,119,23,p.y));
    Object.assign(fly,{ferry:name,follow:target,elapsed:0});
  });
  explore=explorer(camera,controls,canvas,transit,traffic,vista,move,()=>{fly=null;},()=>tall.scale.y);
  // Orbit and zoom around the vehicle until the user releases the camera.
  transit.onTrack = run => {
    if (!run) fly = null;
    vehicleOrbit(!!run);
  };
  $('real').onclick = () => {
    const real = $('real').classList.toggle('on');
    realistic = real;
    tiltOn = !real;
    sizeAll();
    syncTilt();
    camera.fov = real ? 29 : fov;
    syncZoom();
  };
  for (const [id,turn,zoom] of [['left',-1,0], ['right',1,0], ['plus',0,-1], ['minus',0,1]])
    glideButton($(id),glide,[turn*.32,zoom*.33],[turn*1.1,zoom*1.5],manualCamera);
  $('density').addEventListener('input', e => { density = e.target.value / 100; });
  $('pedestrians').addEventListener('input', e => {
    pedestrianDensity = e.target.value / 100;
    $('pedestrianValue').value = e.target.value + '%';
  });
  $('hscale').addEventListener('input', e => { U.uHScale.value = +e.target.value; tall.scale.y = +e.target.value; $('hval').textContent = (+e.target.value).toFixed(1) + '×'; lastShadow = null; });
  $('labels').onclick = e => { showLabels = !showLabels; $('labelCategory').disabled = !showLabels; e.currentTarget.classList.toggle('on', showLabels); };
  $('shadow').onclick = e => { shadows = !shadows; sun.castShadow = shadows; renderer.shadowMap.needsUpdate = true; scene.traverse(o => { if(Array.isArray(o.material))o.material.forEach(m=>m.needsUpdate=true); else if(o.material)o.material.needsUpdate=true; }); e.currentTarget.classList.toggle('on', shadows); };
  $('eco').onclick = e => { eco = !eco; syncShadowSize(); sizeAll(); syncTilt(); e.currentTarget.classList.toggle('on', eco); };
  $('tilt').onclick = () => { tiltOn = !tiltOn; sizeAll(); syncTilt(); };
  function move({pos, tgt}) {
    transit.track(null);
    fly = { t: matchMedia('(prefers-reduced-motion: reduce)').matches?1:0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: pos };
  }
  cgk=airport(world,canvas,state,(follow,flight)=>{
    if(!follow){if(fly?.aircraft)fly=null;return;}
    const p=follow();
    move(vista(p.x,p.z,132,-26,26,p.y));
    Object.assign(fly,{follow,elapsed:0,aircraft:true,flight});
  },transit.cgkPlanes);
  helicopter=createHelicopter(world,tall,glowTex);
  function watchHelicopter(){
    const p=helicopter.position;
    move(vista(p.x,p.z,52*Math.max(1,.9/camera.aspect),48,32,p.y,false));
    Object.assign(fly,{helicopter:true,elapsed:0,follow:()=>helicopter.position.clone()});
  }
  $('heliWatch').onclick=()=>{
    if(fly?.helicopter)fly=null;
    else watchHelicopter();
  };
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&(fly?.helicopter||fly?.ferry))fly=null;
  });
  photo=createPhoto({
    resize:()=>{sizeAll();drawScene(performance.now(),lastView.active,lastView.height);},
    onChange:sizeAll,
    render(ratio,copy){
      renderer.setPixelRatio(ratio(renderer.getPixelRatio()));
      renderer.setSize(size.w,size.h,false);
      finish?.resize();
      drawScene(performance.now(),lastView.active,lastView.height);
      copy(canvas);
    }
  });
  props=createProps(world,tall,()=>{lastShadow=null;});
  const known=rows=>resolveLandmarks(rows,destinations,icons,venueViews), spots=ordered(known(registered()));
  captureActivity=setupRecording(canvas,cityAudio.record,()=>explore.close());
  tour=createTour({canvas,area:()=>$('area').textContent,
    current:()=>measure({pos:camera.position,tgt:controls.target}),
    phone,
    resolution(scale){fineScale=scale;sizeAll();},
    // Draw and copy in one task, like a photo.
    snapshot(copy){
      drawScene(performance.now(),lastView.active,lastView.height);
      return copy(canvas);
    },
    go:v=>move(sharedView(v)),
    place(v){
      const {pos,tgt}=sharedView(v);
      camera.position.copy(pos);controls.target.copy(tgt);
    },
    film:explore.film,sound:cityAudio.record});
  const landmarkView=id=>()=>destinations.jumps.get(id).view;
  speedTest=createSpeedTest({
    places:[['Monas',()=>{const {center:[x,n],height,bearing,elevation}=monasView;return [x,-n,height,bearing,elevation];}],
      ['Bandung',landmarkView('gedungSate')],['Borobudur',landmarkView('candiBorobudur')],['Prambanan',landmarkView('prambanan')],['Yogyakarta',()=>[391000,178600,3000,0,52]],['Surabaya',landmarkView('tuguPahlawan')],
      ['Suramadu',landmarkView('suramadu')],['Bromo',()=>[bromoX,bromoZ,1500,150,24]],
      ['Jawa',()=>{
        const {x,z,height,width,bearing=0,elevation}=regionView('jawa',camera.aspect<1);
        return [x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false];
      }]].map(([name,view])=>({name,view})),
    look(view,turn){
      const [x,z,height,bearing,elevation,y,fit]=view(),{pos,tgt}=vista(x,z,height,bearing+turn,elevation,y,fit);
      camera.position.copy(pos);controls.target.copy(tgt);
    },
    loading:()=>viewport.waiting||loading(),
    begin(){
      const back=[camera.position.clone(),controls.target.clone()];
      fly=null;glide.stop();transit.track(null);
      controls.enabled=false;
      document.body.dataset.speed='';
      return ()=>{
        controls.enabled=true;
        delete document.body.dataset.speed;
        fly=null;
        camera.position.copy(back[0]);controls.target.copy(back[1]);
      };
    },
    async facts(){
      const agent=navigator.userAgent,gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
      const hints=await navigator.userAgentData?.getHighEntropyValues?.(['model','platformVersion']).catch(()=>null);
      return {device:deviceName(agent,hints??{}),browser:browserName(agent),
        graphics:gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER),
        screen:innerWidth+' × '+innerHeight+', digambar '+canvas.width+' × '+canvas.height+' piksel',saving:eco};
    }
  });
  $('speedTest').onclick=()=>speedTest.start();
  // A game sets its own traffic and weather and gives the old ones back.
  function conditions({weather,density:cars,time}){
    const old=[state.weather,density,minutes,state.clock],pick=mode=>document.querySelector('#weather [data-mode="'+mode+'"]').click();
    if(weather)pick(weather);
    if(cars!==undefined)density=cars;
    if(time!==undefined){minutes=time;state.clock='paused';}
    return ()=>{if(weather)pick(old[0]);density=old[1];if(time!==undefined){minutes=old[2];state.clock=old[3];}};
  }
  // A picture of another place, taken behind a cover once its models are there.
  async function picture(view){
    const cover=$('cover'),back=[camera.position.clone(),controls.target.clone()],undo=conditions({weather:'sun',time:9.5*60});
    cover.hidden=false;
    const {pos,tgt}=vista(...view);
    fly=null;camera.position.copy(pos);controls.target.copy(tgt);
    try{
      const from=performance.now();
      for(let calm=0;calm<4&&performance.now()-from<15000;){
        await new Promise(done=>setTimeout(done,250));
        calm=performance.now()-from<1500||viewport.waiting||loading()?0:calm+1;
      }
      fly=null;
      drawScene(performance.now(),lastView.active,lastView.height);
      const shot=document.createElement('canvas');
      shot.width=720;shot.height=480;
      const k=Math.min(canvas.width/3,canvas.height/2);
      shot.getContext('2d').drawImage(canvas,(canvas.width-3*k)/2,(canvas.height-2*k)/2,3*k,2*k,0,0,720,480);
      return shot;
    }finally{
      undo();
      camera.position.copy(back[0]);controls.target.copy(back[1]);
      cover.hidden=true;
    }
  }
  // The whole island, or one part of it from its first place to its last.
  const partView=area=>{
    if(!area)return overview();
    const list=inArea(spots,area),span=k=>{const all=list.map(p=>p[k]);return [Math.min(...all),Math.max(...all)];};
    const [west,east]=span('x'),[north,south]=span('z');
    const height=Math.max((south-north)*1.7,(east-west)*1.12/camera.aspect);
    // On a phone the panel covers the lower half.
    return vista((west+east)/2,(north+south)/2+(camera.aspect<1?height*.24:0),height,0,62,0,false);
  };
  const arcade=lazyArcade({world,roads:D.roads,covered:gameData.onDeck,glow:glowTex,buildings:D.buildings,towers:modelled,water:{polys:D.waterPolys,lines:D.waterLines},voice:cityAudio.play,
    dining:gameData.dining,places:gameData.places,tiles:()=>region.tiles,
    move,vista,overview:partView,picture,landmarks:()=>spots,
    explore,traffic,transit,scale:()=>tall.scale.y,store,conditions,loading:()=>viewport.waiting||loading(),sound:cityAudio.effect,aspect:()=>camera.aspect,
    start:()=>({x:controls.target.x,n:-controls.target.z})});
  const themed=()=>import('./tur-tema.js').then(m=>m.createThemes({places:[...spots,...peaks],tour,stopOf:v=>measure(vista(...v))}));
  games=createGames({arcade,tour,themed,icons:known(hunt),places:spots,peaks,props,sound:cityAudio.effect,
    move,vista,target:()=>controls.target,
    onMode(mode){
      explore.close();
      interact.close();
      if(!mode)return;
      explore.exit();
      if(transit.state.mode||transit.state.route)$('exitTransit').click();
    }});
  interact=createInteraction({canvas,world,tall,viewport,mats,transit,traffic,photo,games,props,places:spots,
    pedestrians:updatePedestrians,labels:updateLabels,buildings:()=>D.buildings,
    sound:cityAudio.effect,view:()=>lastView,blocked:()=>!!explore.mode||games.mode==='quiz',
    go:t=>move(placeView(t)),
    save:t=>explore.add(t.name,placeView(t)),
    share:t=>shareLink(viewLink(placeView(t)),t.name+' · Diorama Jawa')
  });
  // Places near the middle of the map join the collection.
  if(window.self===window.top)setInterval(()=>{
    if(document.hidden||explore.mode||photo.active)return;
    games.look({x:controls.target.x,z:controls.target.z,height:lastView?.height??1e9,time:performance.now(),night:G.uNight.value>.6,rain:!!rain?.visible,aspect:camera.aspect});
  },500);
  $('shareView').onclick=()=>shareLink(viewLink({pos:camera.position,tgt:controls.target}),'Diorama Jawa');
  const guide=createGuide();
  let asking=null,askAgain=0;
  wantToday=()=>{
    if(asking)return asking;
    if(performance.now()<askAgain)return Promise.reject();
    return asking=import('./hari-ini.js').then(({createToday})=>today=createToday({world,uniforms:clouds.uniforms,events:()=>state.events,
      onOpen(){explore.close();guide.end();},
      realtime(){document.querySelector('#weather [data-mode="realtime"]').click();$('live').click();},
      // Without a place: the whole island.
      go(v){
        explore.exit();
        if(v){move(vista(...v));return;}
        const {x,z,height,width,bearing=0,elevation}=regionView('jawa',camera.aspect<1);
        move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
      }})).catch(error=>{asking=null;askAgain=performance.now()+15000;console.warn('Panel hari ini belum tersedia',error);throw error;});
  };
  for(const button of document.querySelectorAll('[data-daily]'))button.onclick=()=>{
    wantToday().then(panel=>panel.open(),()=>toast('Panel belum bisa dimuat. Periksa koneksi, lalu coba lagi.'));
  };
  createAbout({onOpen:()=>{explore.close();guide.end();},guide:guide.open,go(v){explore.exit();move(vista(...v));}});
  function accept(challenge){
    guide.end();
    games.invite(challenge);
    // A reload later on should not bring the challenge back.
    history.replaceState(null,'',location.pathname+location.search);
  }
  if(invited)ready.then(()=>{toast('Tantangan siap',1200);accept(invited);});
  // #tur=candi opens a themed tour. The panel sorts out unknown names.
  function openTheme(){
    const id=/^#tur=([a-z-]{2,20})$/.exec(location.hash)?.[1];
    if(!id)return false;
    guide.end();
    games.themes(id);
    history.replaceState(null,'',location.pathname+location.search);
    return true;
  }
  ready.then(openTheme);
  function openShared(v){
    if(v.minutes!==undefined)minutes=v.minutes;
    if(v.weather)document.querySelector('#weather [data-mode="'+v.weather+'"]').click();
  }
  if(shared)openShared(shared);
  addEventListener('hashchange',()=>{
    const challenge=decodeChallenge(location.hash);
    if(challenge){explore.exit();accept(challenge);return;}
    if(/^#tur=/.test(location.hash)){explore.exit();openTheme();return;}
    const v=decodeView(location.hash);
    if(!v)return;
    explore.exit();
    openShared(v);
    move(sharedView(v));
  });
  $('home').onclick = () => move(homeView());
  $('hi').onclick = () => move(thamrin());
  $('overview').onclick = () => move(overview());
  $('region').onchange = e => {
    const id = e.target.value;
    if (!id) return;
    const preset=destinations.jumps.get(id),summit=mountainView(id);
    if(preset?.event){
      if(state.mode||state.route)$('exitTransit').click();
      state.events.open(preset.event);
      return;
    }
    if(id==='cgk')cgk.show();
    state.preview=preset?.scene;
    if(state.preview){
      minutes=preset.h*60;
      if(state.preview==='jumat')document.querySelector('#days [data-mode="friday"]').click();
      if(['school','lunch'].includes(state.preview))document.querySelector('#days [data-mode="work"]').click();
      document.querySelector('#speeds [data-speed="1"]').click();
    }
    if(preset?.flood){
      document.querySelector('#weather [data-mode="storm"]').click();
      G.uFlood.value=1;
    }
    if(preset?.smog){
      minutes=440;
      document.querySelector('#weather [data-mode="smog"]').click();
    }
    preset?.onVisit?.();
    if(id==='helicopter'||id==='helipad'){
      helicopter.replay(id==='helipad');
      watchHelicopter();
    }
    else if (preset?.boarding) {
      const day=calendarDays(state.day,false,transit.data.holidays)[0];
      const trip=boardingTarget(transit.data,preset.boarding,day,minutes*60);
      if(!trip)return;
      if(state.mode||state.route)$('exitTransit').click();
      minutes=(trip.start-2.2)/60;
      document.querySelector('#speeds [data-speed="1"]').click();
      // Keep the platform cutaway visible on tall, narrow phones.
      trip.view[2]=Math.min(44,trip.view[2]*Math.max(1,1.35/camera.aspect));
      move(vista(...trip.view,false));
    }
    else if (preset?.follow) {
      updateSites(0,preset);
      move(vista(...preset.view));
      fly.follow=preset.follow;
      fly.strip=preset.strip;
      fly.elapsed=0;
    }
    else if (summit) move(vista(...summit));
    else if (regionView(id)) {
      // A tall screen shows a long region from end to end when it lies on its side.
      const {x,z,height,width,bearing=0,elevation}=regionView(id,camera.aspect<1);
      move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
    }
    else if (id === 'tangkuban') move(vista(85900,63500,Math.max(3900,5900/camera.aspect),18,24,260,false));
    else if (id === 'cikalong') move(vista(66900,67050,900,-24,30,20));
    else if (id === 'main') move(overview());
    else if (id === 'hi') move(thamrin());
    else if (camera.aspect<.85 && destinations.jumps.get(id)?.portrait) {
      move(vista(...destinations.jumps.get(id).portrait));
    }
    else if (icons[id] || venueViews[id] || destinations.jumps.has(id)) {
      const [x,z,height,bearing,elevation,y]=icons[id]?.view ?? venueViews[id] ?? destinations.jumps.get(id).view;
      // Leave clearance for the two-row dock on compact screens.
      move(vista(x,z,height*(size.w<=980?1.16:1),bearing,elevation,y));
    }
    else if (pedestrianViews[id]) move(vista(...pedestrianViews[id],false));
    else if (id === 'pgn') move(vista(-2197,-2386,128,20,26,17));
    else if (id === 'pusat') move(homeView());
    else if (id === 'utara') {
      // Frame the coast along the long edge of the screen.
      move(camera.aspect<.85 ? vista(210,-6280,2250,-72,51,0,false) :
        vista(540,-6400,clamp(2850/camera.aspect,1040,3100),-9,47,0,false));
    }
    else {
      const [lon,lat,size] = regionalAreas[id]?.slice(1) ?? areas[id];
      const p = at(lon,lat);
      move(vista(p.x,p.z,size,31,41));
    }
    e.target.value = '';
  };
  controls.addEventListener('start', () => { manualCamera(); glide.stop(); interacting = true; });
  controls.addEventListener('end', () => { interacting = false; });
  const areasForHud = labels.slice();
  for(const m of mountains)areasForHud.push(['Gunung '+m.name,new THREE.Vector3(m.x,m.rise,-m.n)]);
  areasForHud.push(['Jakarta Utara · Ancol',new THREE.Vector3(540,0,-6400)]);
  areasForHud.push(['Jakarta Utara · Ancol',new THREE.Vector3(210,0,-6280)]);
  for (const option of $('region').options) {
    const preset = icons[option.value]?.view ?? venueViews[option.value] ?? pedestrianViews[option.value] ?? destinations.jumps.get(option.value)?.view;
    if (preset && !destinations.jumps.get(option.value)?.scene && !destinations.jumps.get(option.value)?.event && !destinations.jumps.get(option.value)?.flood && option.value!=='monas') areasForHud.push([option.text,new THREE.Vector3(preset[0],0,preset[1])]);
  }
  updateMap = navigation({ ...region, roads:D.roads, inPoly }, areasForHud, controls, state,
    p => (LAT0 - p.z / KY).toFixed(5) + '°  ' + (LON0 + p.x / KX).toFixed(5) + '°',
    p => flyTo(p, Math.min(2400, viewDistance())));
  region.mask=null;
  canvas.addEventListener('dblclick', () => {if(!explore.mode&&!photo.active&&!interact.recent&&games.mode!=='quiz'&&games.mode!=='build'&&games.mode!=='tour')$('home').onclick();});
}

// ------------------------------------------------------------------ loop
const fpsEl = $('fps');
let last = performance.now(), fN = 0, fT = 0;
let displayedMinute=-1, shadowTime=-Infinity, nextFrame=0;
function shadowCam(now,riding) {
  // While driving or flying something enters the view in almost every frame.
  if(!shadows || (eco || riding) && now-shadowTime<(eco ? 180 : 120))return;
  // kotak bayangan mengikuti area yang sedang dilihat; peta hanya dirender ulang bila perlu
  const dist = viewDistance(), R = clamp(dist * (realistic ? .84 : .56) * Math.max(1, camera.aspect / 1.55), 260, riding ? 700 : 7000);
  const key = [Math.round(controls.target.x / (R * .1)), Math.round(controls.target.z / (R * .1)), Math.round(Math.log(R) * 8), Math.round(minutes / 4), sun.castShadow, tall.scale.y].join();
  if (key === lastShadow) return;
  shadowTime=now;
  lastShadow = key;
  const c = sun.shadow.camera;
  c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 14000;
  c.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
}
// The camera turns about its target on level ground. Where a slope would hide
// the target the picture is taken by this one, further up.
const above=new THREE.PerspectiveCamera(),raised={by:0,at:0,aim:new THREE.Vector3()};
function overSlopes(now) {
  const sunk=buried(controls.target);
  const want=sunk+clearance(camera.position,controls.target,sunk),pace=1-Math.exp(-Math.min(200,now-raised.at)/120);
  raised.at=now;
  raised.by=want>raised.by*1.6+40 ? want : raised.by+(want-raised.by)*pace;
  if(raised.by<.05)return camera;
  above.copy(camera,false);
  above.position.y+=raised.by;
  above.lookAt(raised.aim.copy(controls.target).setY(controls.target.y+Math.min(sunk,raised.by)));
  return above;
}
const flashFog = new THREE.Color('#b9c6ea'), lerp = THREE.MathUtils.lerp;
const lastView = {active:camera, height:1};
function prepareView(now,lens,reading,storm,cover=0,haze=0,flash=0) {
  if(!lens)controls.update();
  lookFrom(lens?.position ?? controls.target);
  const dist = camera.position.distanceTo(controls.target);
  camera.near = Math.max(3, dist * .19); camera.far = dist * 6 + 20000; camera.updateProjectionMatrix();
  scene.fog.near = reading?.fog ? dist*.9 : dist*1.4+2000;
  scene.fog.far = reading?.fog ? dist*1.5+800 : dist*4+16000;
  if(fly?.flight?.intercity)scene.fog.far+=controls.target.y*2;
  if(haze){
    scene.fog.near=lerp(scene.fog.near,dist*.5,haze);
    scene.fog.far=lerp(scene.fog.far,dist*2+750,haze);
  }
  applyTime(cover,haze);
  G.uFine.value=rich()?1:0;
  if(rich()){
    // The sky lights the walls from all sides now, so the flat fill can go down.
    const day=1-G.uNight.value;
    skylight.update(.30+.28*day);
    hemi.intensity*=1-.34*day;
    sun.intensity*=1+.22*day;
    if(realistic&&!lens&&!reading?.fog&&!haze){
      scene.fog.near=dist*.75+150;
      scene.fog.far=dist*3.2+11000;
    }
  } else skylight.update(0);
  if (storm) { sun.intensity *= .32; hemi.intensity *= .56; }
  // The flash lights everything from the clouds, also between two minutes.
  G.uFlash.value = flash;
  hemi.intensity += 2.6*flash; sun.intensity += .9*flash;
  scene.fog.color.copy(G.uHorizon.value).lerp(flashFog,.35*flash);

  G.uTime.value = now / 1000;
  // The sea follows the view in the steps of its origin, so waves stay put. The
  // depth buffer needs more than 5 m between land and sea from very high up.
  const centre=lens?.position ?? controls.target;
  sea?.position.set(home(centre.x),-5-clamp((dist-60000)*1e-4,0,120)-Math.max(0,dist-2e6)*4e-5,home(centre.z));
  const active = lens ?? (state.ortho ? ortho : overSlopes(now));
  sky.position.copy((state.ortho&&!lens?camera:active).position); sky.scale.setScalar((lens??camera).far * .9);
  if(lens){scene.fog.near=reading?.fog?45:lens.far*.36;scene.fog.far=reading?.fog?280:lens.far*.98;
    if(haze){scene.fog.near=lerp(scene.fog.near,30,haze);scene.fog.far=lerp(scene.fog.far,Math.max(620,lens.position.y*5),haze);}}
  const height = lens ? Math.max(35,lens.position.y*1.8) : dist * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  if (!lens && state.ortho) {
    ortho.position.copy(camera.position);
    ortho.quaternion.copy(camera.quaternion);
    ortho.top = height / 2; ortho.bottom = -ortho.top;
    ortho.right = ortho.top * camera.aspect; ortho.left = -ortho.right;
    ortho.far = camera.far; ortho.updateProjectionMatrix();
  }
  const changed=viewport.sync(active,tall.scale.y,height,eco,mats.street.opacity>0,!!lens);
  lastView.active=active;lastView.height=height;
  return {active,height,changed};
}

const focusAxis = new THREE.Vector3(), focusOffset = new THREE.Vector3();
const [bromoX,bromoZ]=mountainView('bromo');
function drawScene(now,active,height,lens) {
  // The shadow map belongs to the origin it was drawn from.
  const at = lens?.position ?? controls.target;
  if (originMoved(at)) renderer.shadowMap.needsUpdate = true;
  shadowCam(now,!!lens);
  const focus = photo?.point ? active.getWorldDirection(focusAxis).dot(focusOffset.copy(photo.point).sub(active.position)) :
    camera.position.distanceTo(controls.target);
  drawNearby(scene,active,at,()=>{drawRelief();paintScene(active,height,lens,focus);});
}
function paintScene(active,height,lens,focus) {
  const night = G.uNight.value;
  const real = realistic && rich() && !photo?.active, lit = tiltOn || real || !!photo?.active;
  if (!lens && finish && (lit || night > .05)) {
    finish.look(real);
    finish.uniforms.uHaze.value.set(scene.fog.near,scene.fog.far);
    renderer.setRenderTarget(finish.target);
    renderer.render(scene, active);
    // Keep distant summits in focus in the panoramas above the caldera.
    const distance=Math.hypot(controls.target.x-bromoX,controls.target.z-bromoZ);
    const blur=1-.88*THREE.MathUtils.smoothstep(height,3500,7500)*(1-THREE.MathUtils.smoothstep(distance,1500,5500));
    finish.draw(active, focus, height, night, lit ? 1 : 0, photo?.active ? photo.blur : fly?.flight?.intercity ? blur*(1-THREE.MathUtils.smoothstep(controls.target.y,100,1600)) : blur);
  } else if (!phone) finish.drawPlain(scene, active);
  else {
    renderer.setRenderTarget(null);
    renderer.render(scene, active);
  }
}

// The map can be moved while it is being built. Everything that is ready is on
// screen, new objects are spread over the frames. A slow graphics card draws
// less often, so that most of the time goes to the building itself.
let building = true, drawnLayers = 0, detailed = false;
const drawing = {from:-Infinity, cost:0, due:true, open:false, now:false};
// Put what was just made on screen before the next long step.
async function show() {
  drawing.now = true;
  await raf(); await raf();
}
function drawMap(now) {
  if (!building) return;
  requestAnimationFrame(drawMap);
  // The next frame only comes when the last picture is finished.
  if (drawing.open) {
    drawing.cost=Math.min(1500,performance.now()-drawing.from);
    drawing.open=false;
    // Include the frames already drawn before the controls become available.
    const quality=automatic(drawing.cost,phone&&eco&&!document.hidden);
    if(quality!==resolution){resolution=quality;sizeAll();}
  }
  const {active,height,changed}=prepareView(now);
  const refresh = changed || viewport.waiting || drawnLayers !== viewport.layers.length;
  drawnLayers = viewport.layers.length;
  if (refresh && viewport.update(viewport,performance.now()+(drawing.now ? 150 : 24))) lastShadow=null;
  updateDetails?.(controls.target,viewport,refresh || !detailed);
  detailed = !!updateDetails;
  if (changed || lastShadow === null) drawing.due = true;
  if (!drawing.due || !interacting && !drawing.now && performance.now() - drawing.from < drawing.cost * 3) return;
  drawing.now = false;
  drawing.from = performance.now(); drawing.due = false; drawing.open = true;
  drawScene(now,active,height);
  delete document.documentElement.dataset.blank;
}

const heliScreen=new THREE.Vector3();
const heliButton=$('heliWatch'),heliTitle=heliButton.querySelector('span'),heliAction=heliButton.querySelector('strong');
function helicopterLabel(active,height,lens){
  const following=!!fly?.helicopter;
  if(!following&&(helicopter.ended||!showLabels||lens||fly||transit.state.tracked||transit.state.mode||height>3000)){
    if(!heliButton.hidden)heliButton.hidden=true;
    return;
  }
  projectOn(heliScreen.copy(helicopter.position),active);
  const x=following?size.w/2:(1+heliScreen.x)*size.w/2;
  const y=following?98:(1-heliScreen.y)*size.h/2-19-4*size.h/height;
  const hidden=!following&&(Math.abs(heliScreen.z)>1||x<70||x>size.w-70||y<76||y>size.h-150);
  if(heliButton.hidden!==hidden)heliButton.hidden=hidden;
  if(hidden)return;
  heliButton.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)';
  const title=following?helicopter.phase:'Helikopter';
  if(heliTitle.textContent!==title)heliTitle.textContent=title;
  if(heliButton.classList.contains('following')!==following){
    heliButton.classList.toggle('following',following);
    heliAction.textContent=following?'Lepas ×':'Ikuti';
    heliButton.title=following?'Berhenti mengikuti helikopter (Esc)':'Ikuti helikopter dari Monas ke Bundaran HI';
  }
}

// Steps for a video that is drawn one frame at a time. Its clock moves a fixed
// amount per frame and stands still while tiles in view are loading.
let steps = null;
function stepClock(clip) {
  steps ??= {now:last, date:Date.now(), since:performance.now(), hold:true, late:false};
  const ms = steps.hold ? 0 : 1000 / clip.fps;
  steps.now += ms; steps.date += ms;
  return ms;
}
// True when this frame is complete. Give up on a slow tile after four seconds.
function stepDone() {
  const waiting = loading(), time = performance.now();
  if (!waiting) steps.late = false;
  else if (!steps.late && time - steps.since > 4000) steps.late = true;
  steps.hold = waiting && !steps.late;
  if (!steps.hold) steps.since = time;
  return !steps.hold;
}

function loop(now, first=false) {
  requestAnimationFrame(loop);
  const clip = tour?.clip;
  if (clip?.full) return;
  if (steps && !clip) { steps = null; last = now; }
  const ms = clip ? stepClock(clip) : now - last;
  if (clip) now = steps.now;
  // Carry over vsync jitter instead of skipping another full refresh on a
  // late frame.
  if (eco && !clip && now < nextFrame-1) return;
  nextFrame=eco && !clip ? Math.max(now-8,nextFrame)+1000/30 : 0;
  last = now;
  const dt = Math.min(ms / 1000, .1);
  // The moment of this frame, not of this line, or the trains would jerk.
  const time=clip ? steps.date : Date.now()-Math.max(0,performance.now()-now);
  if (state.clock === 'live') minutes = (time / 60000 + 420) % 1440;
  if (state.clock === 'play') minutes = (minutes + state.speed * ms / 60000) % 1440;
  const reading = localWeather(state.weather==='realtime' && state.weatherSource,
    LAT0-controls.target.z/KY,LON0+controls.target.x/KX,minutes,state.clock==='live',time);
  // From high up the island has its own clouds everywhere, not those of one place.
  const wide=today?.far>.5&&state.weather==='realtime';
  const {mode:weather,wet,cloud,haze=0}=wide?{mode:'sun',wet:false,cloud:.12}:sceneWeather(state.weather,minutes,reading);
  const storm = weather === 'storm';
  G.uFlood.value=runoff(G.uFlood.value,storm||reading?.drops>1,dt);
  raining = rain.visible = wet;
  rainSlow = storm ? .32 : raining ? .55 : 1;
  const wind = Number.isFinite(reading?.wind) ? clamp(reading.wind/12,0,3) : storm ? 3 : 1;
  G.uWind.value = state.wind ? wind : 0;
  const day=updateDay(state.day,minutes,transit.data.holidays,time);
  transit.setClock(minutes,state.day,state.clock==='live',time);
  const lens=explore.update(dt);
  speedTest?.frame(ms,now);
  helicopter.update(dt);
  if(!updateTransport && !retryTransport && loadTransport){
    const {x,z}=controls.target;
    if(x>45000||x< -85000||Math.hypot(x+20060,z+7310)<13000||Math.hypot(x-6228,z-9426)<9000)loadTransport();
  }
  updateTransport?.(minutes,controls.target);
  if(fly?.flight?.routeId!=='air:cgk')cgk.release();
  cgk.update(controls.target,minutes,time,fly?.strip||games?.mode==='pilot');
  if(transit.state.tracked) {
    const p=transit.locate(transit.state.tracked);
    const target=fly?.t1 ?? controls.target;
    const offset=new THREE.Vector3(p.x,p.y,-p.n).sub(target);
    target.add(offset);
    (fly?.p1 ?? camera.position).add(offset);
  }
  if (fly) {
    if(fly.follow){
      fly.elapsed+=dt;
      if(fly.manual){
        // OrbitControls and the zoom buttons change the live offset. Preserve
        // it instead of restoring the preset on every simulation frame.
        fly.p1.subVectors(camera.position,controls.target).add(fly.t1);
        fly.t=1;
      }
      const delta=fly.follow(fly.elapsed).sub(fly.t1);
      fly.t1.add(delta);
      fly.p1.add(delta);
    }
    fly.t = Math.min(1, fly.t + dt / 1.6); const k = fly.t * fly.t * (3 - 2 * fly.t);
    controls.target.lerpVectors(fly.t0, fly.t1, k); camera.position.lerpVectors(fly.p0, fly.p1, k);
    if (fly.t >= 1 && !fly.aircraft && !fly.ferry && (fly.helicopter?helicopter.ended:!fly.follow||fly.elapsed>=16)) fly = null;
  }
  // Any other movement of the camera takes over from the buttons.
  vehicleOrbit(!!(transit.state.tracked||fly?.aircraft));
  if((fly&&!fly.manual)||lens||clip)glide.stop();
  else if(glide.step(dt,arm.subVectors(camera.position,controls.target),YA,controls.minDistance,controls.maxDistance))
    camera.position.addVectors(controls.target,arm);
  const quality=automatic(ms,phone&&eco&&!clip&&!fineScale&&!photo?.active&&!document.hidden);
  const rangeChanged=viewport.range!==quality;
  viewport.range=quality;
  const share=quality*(eco ? easeSaving : easeDesktop)(ms,!!lens && !clip && !document.hidden);
  if(share!==resolution){resolution=share;sizeAll();}
  const flash=lightning.update(dt,storm,{camera:lens??camera,target:controls.target,street:!!lens,
    height:lens?0:lastView.height},cityAudio.thunder);
  const {active,height,changed:cameraChanged}=prepareView(now,lens,reading,storm,cloud,haze,flash);
  clouds.update(active,height,cloud,storm,dt);
  if(state.weather==='realtime'&&!today)wantToday?.().catch(()=>{});
  if(today){
    const at=midnightOf(time)+minutes*60000;
    today.update(dt,{height,pixels:size.h,ratio:renderer.getPixelRatio(),time:at,live:state.weather==='realtime'});
    seaLevel(today.tide(LAT0-controls.target.z/KY,LON0+controls.target.x/KX,at));
  }
  updateNature?.(dt,controls.target,height,minutes/60,G.uNight.value,eco);
  cgk.camera(active);
  // Lapisan simulasi yang baru ditambahkan juga perlu sinkronisasi awal.
  const changed=first || cameraChanged || rangeChanged;
  // A video waits for everything, live views spread new objects over frames.
  const due=clip ? Infinity : performance.now()+(lens ? ridingShare : frameShare(ms));
  if((changed || transit.state.dirty || viewport.waiting) && viewport.update(viewport,due))lastShadow=null;
  transit.state.dirty=false;
  const traveling=fly && fly.t<.85;
  const defer=phone && eco && (interacting || traveling || glide.moving);
  overviews?.(controls.target,height*Math.max(1,camera.aspect),fly?.t1);
  if(!corridorsPending&&controls.target.x>48000&&height<14000)loadCorridors();
  updateRelief?.(controls.target,height*Math.max(1,camera.aspect));
  updateCover?.(controls.target,height*Math.max(1,camera.aspect));
  const tilesChanged=districts(viewport,controls.target,changed,traveling || defer,due);
  if(tilesChanged)lastShadow=null;
  if(updateInfra?.(viewport,controls.target,changed,due,fly?.t1))lastShadow=null;
  updateDetails(controls.target,viewport,changed,defer);
  const sound=cityAudio.sample();
  controlsRoad.begin(minutes*60,transit.running);
  state.events.update(active,viewport,dt,{minutes,night:G.uNight.value,boom:cityAudio.boom,drum:cityAudio.drum,bell:cityAudio.bell,power:cityAudio.power,port:cityAudio.port,play:cityAudio.play});
  const vehicles=traffic.update(viewport,changed,controls.target,dt,density,minutes/60,day,rainSlow,transit,sound,state.events,pedestrianDensity,G.uFlood.value,state.clock==="live"?null:state.preview);
  controlsRoad.end(dt,minutes/60);
  showFlow(dt,height);
  updateSites(dt,null,fly?.strip);
  updateFerry(minutes);
  state.followingFerry=fly?.ferry;
  if (sound) cityAudio.update(sound,weather,minutes/60,height,reading?.drops);
  updatePedestrians(viewport,changed||tilesChanged,dt,minutes/60,day,weather,pedestrianDensity,state.events);
  if(!$('options').hidden) $('vehicleCount').textContent=vehicles.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID');
  if (raining) updateRain(now / (storm ? 580 : 1000),storm,reading?.drops,lens);
  interact.update(dt,active);
  props.update(dt);
  drawScene(now,active,height,lens);
  if (!clip || stepDone()) tour.capture();
  updateLogo(viewport.waiting||loading(),performance.now());
  updateMap(active, height);
  updateLabels(viewport,changed||tilesChanged,showLabels,state.events);
  captureActivity?.();
  helicopterLabel(active,height,lens);
  const m = Math.floor(minutes);
  if(m!==displayedMinute){
    displayedMinute=m;
    $('clock').textContent = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    $('time').value=m;
  }
  const phase=reading?.name==='Gerimis' ? 'Gerimis' : storm ? 'Badai' : raining ? 'Hujan' :
    haze ? 'Polusi' : weather==='cloud' ? 'Berawan' : phaseAt(minutes / 60);
  if($('phase').textContent!==phase)$('phase').textContent=phase;
  // No figure for Realtime: the providers do not report the air quality.
  const air=state.weather==='realtime'?null:airQuality(weather,minutes);
  showAir(air,height);
  const airText=weather==='smog'?`ISPU ${air.value} · ${air.name.toLowerCase()} · PM2,5 ${air.dust} µg/m³ (angka simulasi)`:'';
  if($('airQuality').textContent!==airText){$('airQuality').textContent=airText;$('airQuality').hidden=!airText;}
  fN++; fT += ms;
  if (fT > 500) { fpsEl.textContent = Math.round(fN * 1000 / fT) + ' fps'; fN = 0; fT = 0; }
}

// Lines of the exodus on the map from far away, with a note that they are made up.
let flowMap;
function showFlow(dt,height){
  const flow=state.events.flow;
  if(!flow&&!flowMap)return;
  if(flow&&!flowMap){flowMap=flow.ways.flowLines();world.add(flowMap.mesh);}
  const shown=flowMap.update(dt,{height,pixels:size.h,hour:minutes/60,back:flow?.back,on:!!flow});
  if($('flowNote').hidden===shown)$('flowNote').hidden=!shown;
  if(shown&&$('flowWay').dataset.back!==String(!!flow.back)){
    $('flowWay').dataset.back=String(!!flow.back);
    $('flowWay').textContent=flow.back?'Arus balik':'Arus mudik';
  }
}

function countCity() {
  const roadCount = D.roads.length+moreRoads+region.tiles.reduce((n,t)=>n+t.roads,0);
  $('stats').innerHTML = `<div><b>${B_COUNT.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID')}</b>gedung</div><div><b>${roadCount.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID')}</b>ruas jalan</div><div><span id="vehicleCount">${$('vehicleCount')?.textContent??0}</span>kendaraan terlihat</div>`;
}

export const ready = build().finally(() => { building=false; }).then(async () => {
  ui();
  countCity();
  await setupLanguage();
  last=performance.now();
  loop(await raf(), true);
  extendMap().catch(error=>console.warn('Wilayah di luar peta pertama belum tersedia',error));
});
createInstall($('install'),ready);
