// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { emblem, lay, word } from './marks.js';

/**
 * Lofted passenger-vehicle bodies, shared by moving traffic and the flood scenes.
 * Local frame: +X nose, +Y up, wheels touching y = 0.
 * Attributes match the `veh` material: color, aLight (1 head, 2 tail, 3 amber, 4 blue strobe, 5 red strobe), aPaint (1 = instance tint), aMatId (0 paint, 1 glass, 2 rubber, 3 chrome, 4 trim).
 *
 * Station: [x, beltY, topY, halfW, roofHalfW, kind]; kind describes the body between this station and the next (rear to front):
 *   b body, q blind quarter, g side glass, p dark pillar, rg rear screen, ws windscreen, bed pickup load bed.
 */
const PAINT = [1, 1, 1], DK = [0.045, 0.065, 0.09], TRIM = [0.075, 0.078, 0.088], RUB = [0.04, 0.042, 0.048], CHR = [0.72, 0.74, 0.78], HEAD = [0.95, 0.94, 0.9], TAIL = [0.72, 0.035, 0.03], PLATE = [0.92, 0.92, 0.9], AMB = [1, 0.62, 0.14], BLU = [0.08, 0.3, 0.95], RED = [0.9, 0.06, 0.07];
const POL = [0.018, 0.075, 0.26];

export const CAR_SPECS = {
  // Proportions follow common Indonesian models, in metres. The family MPV has a short bonnet and a third row.
  mpv: { wx: [1.36, -1.38], r: 0.31, side: 0.865, face: 'avanza', st: [
    [-2.2,.7,.78,.78,.66,'b'], [-2.16,1,1.08,.84,.75,'rg'], [-2.02,1.05,1.6,.86,.72,'q'],
    [-1.8,1.05,1.66,.865,.72,'g'], [-1.2,1.02,1.7,.865,.72,'p'], [-1.12,1.01,1.7,.865,.72,'g'],
    [-.32,.99,1.7,.865,.72,'p'], [-.22,.99,1.7,.865,.72,'g'], [.6,.97,1.64,.865,.69,'ws'],
    [1.32,.97,1.06,.85,.74,'b'], [1.88,.92,1,.83,.7,'b'], [2.12,.85,.92,.77,.62,'b'], [2.21,.62,.7,.66,.54]] },
  // Tall crossover: high blunt nose, black rear pillar and roof rails.
  car: { wx: [1.4, -1.38], r: 0.335, side: 0.875, clad: true, rail: [-1.7, 0.3, 1.74], face: 'xpander', st: [
    [-2.23,.74,.82,.77,.64,'b'], [-2.19,1.02,1.1,.84,.73,'rg'], [-1.92,1.1,1.61,.87,.7,'p'],
    [-1.72,1.09,1.67,.875,.7,'g'], [-1.18,1.06,1.71,.875,.71,'p'], [-1.1,1.05,1.71,.875,.71,'g'],
    [-.3,1.02,1.72,.875,.71,'p'], [-.2,1.01,1.72,.875,.71,'g'], [.56,.99,1.66,.875,.69,'ws'],
    [1.3,1,1.1,.865,.76,'b'], [1.9,.98,1.05,.85,.73,'b'], [2.14,.92,.98,.79,.66,'b'], [2.23,.66,.74,.68,.56]] },
  // Large family MPV with a long flat waistline.
  innova: { wx: [1.46, -1.36], r: 0.335, side: 0.915, face: 'innova', st: [
    [-2.36,.74,.82,.82,.68,'b'], [-2.32,1.04,1.12,.89,.78,'rg'], [-2.1,1.1,1.66,.91,.75,'q'],
    [-1.92,1.1,1.74,.915,.75,'g'], [-1.24,1.07,1.79,.915,.76,'p'], [-1.16,1.06,1.79,.915,.76,'g'],
    [-.26,1.04,1.79,.915,.76,'p'], [-.16,1.04,1.79,.915,.76,'g'], [.68,1.01,1.71,.915,.73,'ws'],
    [1.46,1.01,1.11,.9,.78,'b'], [2,.95,1.03,.88,.74,'b'], [2.27,.86,.93,.81,.66,'b'], [2.37,.62,.7,.7,.56]] },
  // Small LCGC hatchback with a glassy tailgate.
  hatch: { wx: [1.2, -1.2], r: 0.29, side: 0.84, face: 'brio', st: [
    [-1.88,.66,.74,.72,.6,'b'], [-1.85,.92,1,.79,.68,'rg'], [-1.56,1.01,1.38,.83,.64,'q'], [-1.28,1,1.47,.84,.64,'g'],
    [-.42,.96,1.5,.84,.65,'p'], [-.33,.96,1.5,.84,.65,'g'], [.36,.93,1.46,.84,.63,'ws'], [1.06,.93,1.02,.83,.71,'b'],
    [1.56,.88,.95,.8,.68,'b'], [1.8,.8,.86,.74,.6,'b'], [1.88,.58,.65,.62,.5]] },
  // Ladder-frame SUV: tall belt with a kink over the rear door.
  suv: { wx: [1.44, -1.32], r: 0.39, side: 0.93, lift: 0.1, clad: true, rail: [-1.7, 0.3, 1.86], face: 'fortuner', st: [
    [-2.36,.84,.92,.82,.68,'b'], [-2.32,1.1,1.18,.89,.78,'rg'], [-2.02,1.24,1.7,.92,.74,'q'], [-1.78,1.22,1.79,.93,.74,'g'],
    [-1.2,1.12,1.83,.93,.74,'p'], [-1.1,1.11,1.83,.93,.74,'g'], [-.26,1.09,1.84,.93,.74,'p'], [-.16,1.09,1.84,.93,.74,'g'],
    [.62,1.08,1.76,.93,.71,'ws'], [1.32,1.1,1.19,.92,.8,'b'], [1.96,1.05,1.13,.9,.77,'b'], [2.28,.97,1.04,.83,.69,'b'], [2.38,.72,.8,.72,.58]] },
  mpvLux: { wx: [1.52, -1.5], r: 0.35, side: 0.925, face: 'alphard', st: [
    [-2.49,.8,.9,.83,.68,'b'], [-2.45,1.06,1.14,.9,.78,'rg'], [-2.28,1.12,1.8,.915,.78,'q'], [-2.02,1.12,1.9,.925,.79,'g'],
    [-.86,1.08,1.94,.925,.79,'p'], [-.76,1.08,1.94,.925,.79,'g'], [.46,1.04,1.93,.925,.79,'p'], [.58,1.04,1.92,.925,.79,'g'],
    [1.02,1.02,1.84,.925,.77,'ws'], [1.8,1.04,1.13,.915,.8,'b'], [2.22,1,1.08,.9,.77,'b'], [2.42,.93,1,.85,.72,'b'], [2.49,.62,.7,.76,.62]] },
  sedan: { wx: [1.44, -1.4], r: 0.33, side: 0.91, face: 'camry', st: [
    [-2.42,.66,.74,.76,.62,'b'], [-2.38,.94,1.01,.85,.72,'b'], [-1.82,.97,1.06,.89,.74,'rg'], [-1.06,.96,1.38,.91,.64,'g'],
    [-.48,.94,1.44,.91,.65,'p'], [-.38,.94,1.45,.91,.65,'g'], [.24,.92,1.41,.91,.64,'ws'], [1.1,.9,.99,.9,.75,'b'],
    [1.78,.84,.92,.88,.72,'b'], [2.26,.74,.81,.8,.64,'b'], [2.42,.52,.6,.66,.52]] },
  // Two-door city EV, almost as tall as it is long.
  evMicro: { wx: [1.0, -1.0], r: 0.27, side: 0.75, blackRoof: true, face: 'airev', st: [
    [-1.48,.66,.74,.66,.56,'b'], [-1.46,1,1.06,.71,.61,'rg'], [-1.32,1.04,1.5,.74,.59,'q'], [-1.08,1.02,1.59,.75,.6,'g'],
    [0,.98,1.63,.75,.61,'p'], [.08,.98,1.63,.75,.61,'g'], [.66,.96,1.54,.75,.58,'ws'], [1.24,.98,1.06,.73,.62,'b'],
    [1.43,.94,1,.69,.58,'b'], [1.48,.62,.7,.63,.52]] },
  // Double cab with an open bed.
  pickup: { wx: [1.56, -1.44], r: 0.385, side: 0.91, lift: 0.1, clad: true, face: 'hilux', st: [
    [-2.6,.98,1.02,.87,.81,'bed'], [-2.52,1.09,1.13,.9,.84,'bed'], [-1.02,1.09,1.13,.9,.84,'b'], [-.94,1.09,1.15,.9,.79,'rg'],
    [-.78,1.09,1.68,.91,.7,'g'], [-.12,1.07,1.78,.91,.71,'p'], [-.02,1.07,1.78,.91,.71,'g'], [.62,1.06,1.73,.91,.69,'ws'],
    [1.3,1.08,1.17,.9,.79,'b'], [1.98,1.04,1.12,.88,.76,'b'], [2.36,.95,1.03,.82,.68,'b'], [2.5,.7,.78,.72,.58]] },
  // Long van with almost no bonnet.
  vanCommuter: { wx: [1.62, -1.5], r: 0.35, side: 0.94, van: true, face: 'hiace', st: [
    [-2.62,.9,2.02,.88,.76,'q'], [-2.56,1.16,2.14,.93,.8,'q'], [-2.32,1.16,2.21,.94,.82,'g'], [-1.02,1.15,2.25,.94,.83,'p'],
    [-.92,1.15,2.25,.94,.83,'g'], [.46,1.14,2.24,.94,.83,'p'], [.58,1.14,2.23,.94,.82,'g'], [1.42,1.12,2.1,.94,.79,'ws'],
    [2.22,1.12,1.21,.92,.8,'b'], [2.52,1,1.07,.87,.74,'b'], [2.62,.62,.7,.76,.64]] },
  // The box-shaped minivans used as angkot: engine under the seats, flat nose and small wheels.
  angkot: { wx: [1.28, -1.2], r: 0.28, side: 0.79, van: true, yellow: true, face: 'carry', st: [
    [-1.98,.8,1.68,.73,.62,'q'], [-1.94,1.02,1.76,.78,.66,'q'], [-1.74,1.02,1.82,.79,.67,'g'], [-.72,1.01,1.85,.79,.67,'p'],
    [-.64,1.01,1.85,.79,.67,'g'], [.3,1,1.84,.79,.67,'p'], [.4,1,1.83,.79,.67,'g'], [1.14,.98,1.74,.79,.65,'ws'],
    [1.68,.98,1.05,.78,.67,'b'], [1.9,.92,.98,.74,.62,'b'], [1.98,.6,.68,.68,.56]] },
};
// Same platform, other proportions: length, half width and roof height in metres.
const fit = (base, l, w, h, extra) => {
  const a = CAR_SPECS[base], st = a.st, k = l / (st[st.length - 1][0] - st[0][0]), v = w / a.side, y = h / Math.max(...st.map(s => s[2]));
  return { ...a, wx: a.wx.map(x => x * k), side: w, st: st.map(([x, b, t, hw, rw, kind]) => [x * k, b * y, t * y, hw * v, rw * v, kind]), ...extra };
};
// The higher Avanza with roof rails and cladding.
CAR_SPECS.veloz = fit('mpv', 4.48, .875, 1.7, { face: 'veloz', clad: true, r: .33, rail: [-1.75, .3, 1.75] });
CAR_SPECS.ertiga = fit('mpv', 4.4, .868, 1.66, { face: 'ertiga' });
CAR_SPECS.calya = fit('mpv', 4.07, .828, 1.6, { face: 'calya', r: .29 });
CAR_SPECS.raize = fit('car', 4.03, .855, 1.6, { face: 'raize', blackRoof: true, r: .33, rail: [-1.5, .2, 1.64] });
// Honda crossovers: long with three rows, large with two, and the low roofline of the smallest.
CAR_SPECS.brv = { wx: [1.38, -1.32], r: .33, side: .89, clad: true, rail: [-1.7, .2, 1.7], face: 'brv', st: [
  [-2.25,.72,.8,.79,.66,'b'], [-2.21,1,1.08,.86,.75,'rg'], [-1.95,1.06,1.55,.885,.72,'q'], [-1.75,1.05,1.62,.89,.72,'g'],
  [-1.14,1.02,1.66,.89,.72,'p'], [-1.05,1.02,1.66,.89,.72,'g'], [-.26,1,1.67,.89,.72,'p'], [-.16,1,1.67,.89,.72,'g'], [.5,.98,1.61,.89,.7,'ws'],
  [1.18,1,1.09,.88,.77,'b'], [1.9,.97,1.04,.86,.73,'b'], [2.16,.9,.97,.79,.66,'b'], [2.25,.64,.72,.69,.56]] };
CAR_SPECS.crv = { wx: [1.4, -1.3], r: .365, side: .93, clad: true, rail: [-1.65, .1, 1.72], face: 'crv', st: [
  [-2.35,.76,.84,.83,.69,'b'], [-2.31,1.04,1.12,.9,.78,'rg'], [-1.92,1.12,1.52,.925,.73,'q'], [-1.62,1.1,1.63,.93,.73,'g'],
  [-.98,1.06,1.68,.93,.74,'p'], [-.88,1.05,1.68,.93,.74,'g'], [-.08,1.03,1.69,.93,.74,'p'], [.02,1.03,1.69,.93,.74,'g'], [.42,1.02,1.64,.93,.72,'ws'],
  [1.14,1.04,1.12,.92,.81,'b'], [1.94,1,1.07,.9,.78,'b'], [2.25,.93,1,.83,.7,'b'], [2.35,.66,.74,.72,.58]] };
CAR_SPECS.hrv = { wx: [1.32, -1.29], r: .345, side: .895, clad: true, face: 'hrv', st: [
  [-2.19,.74,.82,.8,.66,'b'], [-2.15,.98,1.05,.87,.74,'rg'], [-1.6,1.07,1.36,.89,.68,'q'], [-1.34,1.05,1.46,.895,.67,'g'],
  [-.62,1.02,1.55,.895,.68,'p'], [-.52,1.01,1.56,.895,.68,'g'], [.1,1,1.57,.895,.68,'p'], [.2,1,1.57,.895,.68,'g'], [.42,.99,1.54,.895,.67,'ws'],
  [1.18,1.01,1.09,.885,.77,'b'], [1.84,.98,1.05,.865,.74,'b'], [2.1,.92,.99,.8,.67,'b'], [2.19,.66,.74,.7,.57]] };
CAR_SPECS.rush = { wx: [1.38, -1.3], r: .345, side: .848, lift: .06, clad: true, rail: [-1.75, .15, 1.76], face: 'rush', st: [
  [-2.22,.78,.86,.76,.64,'b'], [-2.18,1.02,1.1,.82,.73,'rg'], [-2,1.1,1.6,.84,.7,'q'], [-1.8,1.09,1.69,.848,.7,'g'],
  [-1.22,1.06,1.73,.848,.7,'p'], [-1.13,1.05,1.73,.848,.7,'g'], [-.33,1.02,1.73,.848,.7,'p'], [-.24,1.02,1.73,.848,.7,'g'], [.4,1,1.65,.848,.68,'ws'],
  [1.08,1.02,1.11,.84,.74,'b'], [1.88,.99,1.07,.82,.71,'b'], [2.13,.92,.99,.76,.63,'b'], [2.22,.68,.76,.66,.54]] };
CAR_SPECS.pajero = { wx: [1.46, -1.34], r: .385, side: .908, lift: .1, clad: true, rail: [-1.7, .3, 1.88], face: 'pajero', st: [
  [-2.41,.84,.92,.82,.68,'b'], [-2.37,1.1,1.18,.88,.77,'rg'], [-2.06,1.18,1.64,.9,.73,'q'], [-1.8,1.17,1.76,.908,.73,'g'],
  [-1.18,1.13,1.82,.908,.73,'p'], [-1.08,1.12,1.82,.908,.73,'g'], [-.26,1.1,1.85,.908,.73,'p'], [-.16,1.1,1.85,.908,.73,'g'],
  [.52,1.08,1.77,.908,.7,'ws'], [1.24,1.1,1.19,.9,.79,'b'], [2,1.06,1.14,.88,.76,'b'], [2.32,.98,1.05,.82,.68,'b'], [2.41,.72,.8,.72,.58]] };
// One unbroken curve from the lamp bar to the roof.
CAR_SPECS.stargazer = { wx: [1.4, -1.38], r: .33, side: .89, face: 'stargazer', st: [
  [-2.23,.7,.78,.8,.67,'b'], [-2.19,.98,1.05,.86,.76,'rg'], [-1.98,1.04,1.58,.885,.72,'q'], [-1.78,1.03,1.65,.89,.71,'g'],
  [-1.14,1,1.69,.89,.71,'p'], [-1.05,.99,1.69,.89,.71,'g'], [-.24,.97,1.69,.89,.71,'p'], [-.14,.97,1.69,.89,.71,'g'], [.62,.94,1.58,.89,.68,'ws'],
  [1.5,.94,1.02,.88,.74,'b'], [1.96,.86,.93,.84,.7,'b'], [2.16,.77,.83,.77,.63,'b'], [2.23,.56,.63,.68,.55]] };
CAR_SPECS.mikro = { ...CAR_SPECS.angkot, livery: 'mikro' };
CAR_SPECS.taxi = { ...CAR_SPECS.mpv, yellow: true, crown: 1.72 };
CAR_SPECS.patwal = { ...CAR_SPECS.sedan, livery: 'police', bar: 1.46, strobe: 4 };
CAR_SPECS.ambulance = { ...CAR_SPECS.vanCommuter, livery: 'ambulance', bar: 2.18, barX: 0.95, strobe: 5, st: CAR_SPECS.vanCommuter.st.map((s, i) => i > 1 && i < 5 ? [...s.slice(0, 5), 'q'] : s) };

function tagged(g, col, li, pt, mid) {
  const raw = g.index ? g.toNonIndexed() : g, n = raw.attributes.position.count, c = new Float32Array(n * 3);
  raw.deleteAttribute('uv');
  for (let i = 0; i < n; i++) c.set(col, i * 3);
  raw.setAttribute('color', new THREE.BufferAttribute(c, 3));
  for (const [k, v] of [['aLight', li], ['aPaint', pt], ['aMatId', mid]]) raw.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n).fill(v), 1));
  return raw;
}

const rings = (spec, [x, belt, top, w, tw]) => { const lift = spec.lift || 0, cabin = top - belt > 0.3; return [
  [x, 0.2 + lift, w * 0.93], [x, 0.36 + lift, w * 0.985], [x, 0.36 + lift + (belt - 0.36 - lift) * 0.5, w], [x, belt, w * 0.97],
  cabin ? [x, top - 0.1, w * 0.97 + (tw - w * 0.97) * 0.84] : [x, belt + (top - belt) * 0.5, (w * 0.97 + tw) / 2], [x, top - 0.015, tw], [x, top + 0.035, 0]]; };

function loft(spec) {
  const white = spec.fixed ?? (spec.livery ? [0.9, 0.91, 0.91] : PAINT), pt = spec.livery || spec.fixed ? 0 : 1, pos = [], col = [], light = [], paint = [], mat = [];
  const face = (a, b, c, d, [cc, p, m]) => {
    for (const tri of d ? [[a, b, c], [a, c, d]] : [[a, b, c]]) for (const v of tri) { pos.push(...v); col.push(...cc); light.push(0); paint.push(p); mat.push(m); }
  };
  const body = [white, pt, 0], glass = [DK, 0, 1], trim = [TRIM, 0, 4], navy = [POL, 0, 0], roofM = spec.blackRoof ? trim : body;
  const st = spec.st, S = st.map(s => rings(spec, s)), tint = (b, k, x) => {
    if (b === 0) return trim;
    if (b === 1) return spec.clad && k !== 'x' ? (spec.livery ? navy : body) : spec.livery === 'police' ? navy : body;
    if (b === 2) return spec.livery === 'police' && x > 1.2 ? navy : body;
    if (b === 3) return k === 'g' || k === 'ws' && !spec.pillar ? glass : k === 'p' ? trim : body;
    if (b === 4) return roofM;
    return k === 'ws' || k === 'rg' ? glass : k === 'bed' ? trim : k === 'b' ? body : roofM;
  };
  for (let i = 0; i + 1 < S.length; i++) { const k = st[i][5], x = st[i][0];
    for (let b = 0; b < 6; b++) { const A = S[i][b], B = S[i + 1][b], C = S[i + 1][b + 1], D = S[i][b + 1], m = tint(b, k, x); face(A, B, C, D, m); const f = v => [v[0], v[1], -v[2]]; face(f(A), f(D), f(C), f(B), m); }
  }
  for (const [R, s] of [[S[0], -1], [S[S.length - 1], 1]]) for (let b = 0; b < 6; b++) { const f = v => [v[0], v[1], -v[2]], a = R[b], d = R[b + 1], m = b === 0 ? trim : body; if (s > 0) face(a, f(a), f(d), d, m); else face(a, d, f(d), f(a), m); }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); g = toCreasedNormals(g, 0.62);
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  for (const [k, a] of [['aLight', light], ['aPaint', paint], ['aMatId', mat]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 1));
  return g;
}

const shade = new THREE.Color();
/** A mark as geometry with the vehicle attributes, one piece. */
export function stickers(m, h, at) {
  const pos = [], col = [];
  lay(m, h, at, (hex, ...p) => { shade.setHex(hex); for (const q of p) { pos.push(...q); col.push(shade.r, shade.g, shade.b); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  for (const k of ['aLight', 'aPaint', 'aMatId']) g.setAttribute(k, new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3), 1));
  return [g];
}

/**
 * A lofted body plus panels that follow its surface. `end` lays a panel on the nose (dir 1) or tail (dir -1) from corners [z, y];
 * `flank` lays one on both sides, or on one, from corners [x, y]. Lamps, grilles and stripes therefore sit flush on any shape.
 */
export function sculpt(spec, fine = true) {
  const P = [loft(spec)], S = spec.st.map(s => rings(spec, s)), lo = S[0][0][0], hi = S[S.length - 1][0][0];
  const ring = x => {
    let i = 0; while (i + 2 < S.length && x > S[i + 1][0][0]) i++;
    const t = Math.min(1, Math.max(0, (x - S[i][0][0]) / (S[i + 1][0][0] - S[i][0][0])));
    return S[i].map((p, k) => [p[1] + (S[i + 1][k][1] - p[1]) * t, p[2] + (S[i + 1][k][2] - p[2]) * t]);
  };
  const width = (r, y) => {
    if (y <= r[0][0]) return r[0][1];
    for (let k = 0; k < 6; k++) if (y <= r[k + 1][0]) return r[k][1] + (r[k + 1][1] - r[k][1]) * (y - r[k][0]) / Math.max(1e-6, r[k + 1][0] - r[k][0]);
    return -1;
  };
  const half = (x, y) => Math.max(0, width(ring(x), y));
  const reach = (dir, z, y) => {
    for (let s = 0; s < 1.2; s += 0.01) { const x = dir > 0 ? hi - s : lo + s; if (width(ring(x), y) >= Math.abs(z)) { let a = x, b = x + dir * 0.01; for (let i = 0; i < 5; i++) { const c = (a + b) / 2; if (width(ring(c), y) >= Math.abs(z)) a = c; else b = c; } return s ? a : x; } }
    return dir > 0 ? hi : lo;
  };
  const panel = (at, [a, b, c, d], nu, nv, out, col, li, p, mid) => {
    const pos = [], q = (i, j) => { const u = i / nu, v = j / nv, m = k => (a[k] * (1 - u) + b[k] * u) * (1 - v) + (d[k] * (1 - u) + c[k] * u) * v; return at(m(0), m(1)); };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const A = q(i, j), B = q(i + 1, j), C = q(i + 1, j + 1), D = q(i, j + 1); pos.push(A, B, C, A, C, D); }
    const [A, B, C] = pos, n = [0, 1, 2].map(k => { const e = (k + 1) % 3, f = (k + 2) % 3; return (B[e] - A[e]) * (C[f] - A[f]) - (B[f] - A[f]) * (C[e] - A[e]); });
    if (n[0] * out[0] + n[2] * out[2] < 0) for (let i = 0; i < pos.length; i += 3) [pos[i + 1], pos[i + 2]] = [pos[i + 2], pos[i + 1]];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.flat(), 3)); g.computeVertexNormals();
    P.push(tagged(g, col, li, p, mid));
  };
  const stick = (m, h, at) => P.push(...stickers(m, h, at));
  const body = {
    P, half, reach,
    box(w, h, d, x, y, z, col, li = 0, p = 0, mid = 4, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); P.push(tagged(g.translate(x, y, z), col, li, p, mid)); },
    end(dir, corners, col, { li = 0, p = 0, mid = 4, both = false, n = fine ? 9 : 2, lift = 0.02 } = {}) {
      // A dark housing keeps the headlamp readable on white paint.
      if (li === 1) { const [cz, cy] = [0, 1].map(k => corners.reduce((a, c) => a + c[k] / 4, 0)); body.end(dir, corners.map(([z, y]) => [z - (Math.abs(z) < Math.abs(cz)) * Math.sign(cz) * 0.022, y + Math.sign(y - cy) * 0.018]), TRIM, { both, n, lift: lift - 0.008 }); }
      for (const s of both ? [1, -1] : [1]) panel((z, y) => [reach(dir, z, y) + dir * lift, y, z * s], corners, n, fine ? 2 : 1, [dir, 0, 0], col, li, p, mid);
    },
    flank(corners, col, { p = 0, mid = 4, sides = [1, -1], n = fine ? 6 : 2, m = fine ? 3 : 1, lift = 0.008 } = {}) {
      for (const s of sides) panel((x, y) => [x, y, s * (half(x, y) + lift)], corners, n, m, [0, 0, s], col, 0, p, mid);
    },
    wheel(x, w, r, { alloy = true, dual = 0, steel = [0.5, 0.52, 0.55] } = {}) {
      for (const s of [-1, 1]) {
        const flip = g => s < 0 ? g.rotateY(Math.PI) : g, disc = (g, dz, col, mid) => P.push(tagged(flip(g).translate(x, r, s * (w + dz)), col, 0, 0, mid));
        P.push(tagged(new THREE.CylinderGeometry(r, r, 0.24 + dual, fine ? 16 : 8, 1, true).rotateX(Math.PI / 2).translate(x, r, s * (w - 0.085 - dual / 2)), RUB, 0, 0, 2));
        if (!fine) { disc(new THREE.CircleGeometry(r, 8), 0.036, RUB, 2); disc(new THREE.CircleGeometry(r * 0.6, 6), 0.05, CHR, 3); continue; }
        disc(new THREE.RingGeometry(r * 0.62, r, 16, 1), 0.036, RUB, 2);
        if (alloy) {
          disc(new THREE.CircleGeometry(r * 0.64, 12), 0.016, TRIM, 4); disc(new THREE.RingGeometry(r * 0.58, r * 0.66, 16, 1), 0.04, CHR, 3);
          for (let k = 0; k < 10; k++) { const a = (k >> 1) / 5 * Math.PI * 2 + (k % 2 ? 0.14 : -0.14); disc(new THREE.PlaneGeometry(r * 0.58, r * 0.085).translate(r * 0.3, 0, 0).rotateZ(a), 0.032, CHR, 3); }
        } else {
          disc(new THREE.CircleGeometry(r * 0.63, 12), 0.018, steel, 4); disc(new THREE.CircleGeometry(r * 0.26, 10), 0.05, TRIM, 4);
          for (let k = 0; k < 6; k++) disc(new THREE.CircleGeometry(r * 0.075, 6).translate(r * 0.44, 0, 0).rotateZ(k * Math.PI / 3), 0.022, TRIM, 4);
        }
      }
    },
    // Lettering and emblems, centred at c = [z, y] on an end or [x, y] on the flanks. They read the right way round on every side.
    badge(m, h, dir, [z, y], lift = 0.03) { stick(m, h, (u, v, l) => [reach(dir, z - dir * u, y + v) + dir * (lift + l * 0.006), y + v, z - dir * u]); },
    letter(m, h, [x, y], { sides = [1, -1], lift = 0.02 } = {}) { for (const s of sides) stick(m, h, (u, v, l) => [x + s * u, y + v, s * (half(x + s * u, y + v) + lift + l * 0.006)]); },
    merge: () => mergeGeometries(P)
  };
  return body;
}

// Lamps, grille and tail of each model. z runs outward from the centre line.
const FACES = {
  avanza(b) {
    b.end(1, [[-.5,.84],[.5,.84],[.44,.42],[-.44,.42]], TRIM); b.end(1, [[-.53,.85],[.53,.85],[.52,.815],[-.52,.815]], CHR, { mid: 3, lift: .02 });
    b.end(1, [[.5,.86],[.8,.92],[.8,.8],[.54,.76]], HEAD, { li: 1, both: true }); b.end(1, [[.52,.62],[.76,.66],[.74,.42],[.52,.42]], TRIM, { both: true });
    b.end(-1, [[.6,1.02],[.83,1.02],[.84,.76],[.64,.82]], TAIL, { li: 2, both: true }); b.end(-1, [[-.62,.98],[.62,.98],[.62,.93],[-.62,.93]], CHR, { mid: 3 });
  },
  xpander(b) {
    b.end(1, [[-.56,.92],[.56,.92],[.36,.44],[-.36,.44]], TRIM); b.end(1, [[.44,.96],[.82,.98],[.82,.9],[.5,.87]], HEAD, { li: 1, both: true });
    b.end(1, [[.56,.8],[.6,.8],[.42,.46],[.37,.46]], CHR, { mid: 3, both: true, lift: .02 }); b.end(1, [[.56,.76],[.76,.78],[.76,.54],[.52,.54]], TRIM, { both: true });
    b.end(1, [[.58,.74],[.73,.75],[.73,.6],[.56,.6]], HEAD, { li: 1, both: true, lift: .02 });
    b.end(-1, [[.46,1.04],[.84,1.06],[.84,.98],[.46,.97]], TAIL, { li: 2, both: true }); b.end(-1, [[.72,.98],[.84,.98],[.84,.74],[.75,.78]], TAIL, { li: 2, both: true });
  },
  innova(b) {
    b.end(1, [[-.44,.87],[.44,.87],[.6,.38],[-.6,.38]], TRIM); for (const y of [.8,.7]) b.end(1, [[-.44,y],[.44,y],[.45,y-.03],[-.45,y-.03]], CHR, { mid: 3, lift: .02 });
    b.end(1, [[.46,.87],[.86,.96],[.86,.84],[.5,.75]], HEAD, { li: 1, both: true }); b.end(1, [[.62,.6],[.8,.62],[.78,.42],[.64,.42]], TRIM, { both: true });
    b.end(-1, [[.62,1.08],[.88,1.1],[.88,.8],[.76,.8]], TAIL, { li: 2, both: true }); b.end(-1, [[-.6,1],[.6,1],[.6,.94],[-.6,.94]], CHR, { mid: 3 });
  },
  brio(b) {
    b.end(1, [[-.44,.76],[.44,.76],[.44,.68],[-.44,.68]], CHR, { mid: 3 }); b.end(1, [[-.44,.56],[.44,.56],[.5,.36],[-.5,.36]], TRIM);
    b.end(1, [[.42,.79],[.79,.88],[.79,.74],[.47,.66]], HEAD, { li: 1, both: true }); b.end(1, [[.56,.52],[.7,.55],[.7,.42],[.56,.4]], TRIM, { both: true });
    b.end(-1, [[.56,.96],[.79,.98],[.79,.74],[.6,.78]], TAIL, { li: 2, both: true });
  },
  fortuner(b) {
    b.end(1, [[-.48,.98],[.48,.98],[.4,.72],[-.4,.72]], TRIM); b.end(1, [[-.5,.99],[.5,.99],[.5,.955],[-.5,.955]], CHR, { mid: 3, lift: .02 });
    b.end(1, [[-.56,.66],[.56,.66],[.5,.46],[-.5,.46]], TRIM); b.end(1, [[.48,.98],[.88,1.06],[.88,.97],[.5,.88]], HEAD, { li: 1, both: true });
    b.end(1, [[.58,.8],[.82,.86],[.8,.56],[.6,.52]], TRIM, { both: true });
    b.end(-1, [[.5,1.12],[.89,1.15],[.89,1.02],[.54,1.02]], TAIL, { li: 2, both: true }); b.end(-1, [[-.5,1.09],[.5,1.09],[.5,1.04],[-.5,1.04]], CHR, { mid: 3 });
  },
  alphard(b) {
    b.end(1, [[-.68,.96],[.68,.96],[.6,.38],[-.6,.38]], CHR, { mid: 3 }); for (let y = .9; y > .42; y -= .09) b.end(1, [[-.62,y],[.62,y],[.6,y-.05],[-.6,y-.05]], TRIM, { lift: .02 });
    b.end(1, [[.66,.98],[.88,1.02],[.88,.88],[.68,.86]], HEAD, { li: 1, both: true });
    b.end(-1, [[.5,1.12],[.9,1.13],[.9,.86],[.74,.98]], TAIL, { li: 2, both: true }); b.end(-1, [[-.7,1.08],[.7,1.08],[.7,1.03],[-.7,1.03]], CHR, { mid: 3, lift: .02 });
  },
  camry(b) {
    b.end(1, [[-.66,.58],[.66,.58],[.72,.34],[-.72,.34]], TRIM); b.end(1, [[-.44,.7],[.44,.7],[.5,.63],[-.5,.63]], TRIM);
    b.end(1, [[.42,.72],[.84,.82],[.84,.73],[.5,.64]], HEAD, { li: 1, both: true });
    b.end(-1, [[.42,.95],[.85,.96],[.85,.8],[.5,.82]], TAIL, { li: 2, both: true });
  },
  veloz(b) {
    b.end(1, [[-.56,.9],[.56,.9],[.42,.4],[-.42,.4]], TRIM); for (const y of [.8,.7,.6]) b.end(1, [[-.5,y],[.5,y],[.48,y-.025],[-.48,y-.025]], CHR, { mid: 3, lift: .04 });
    b.end(1, [[.54,.9],[.82,.96],[.82,.87],[.58,.81]], HEAD, { li: 1, both: true }); b.end(1, [[.56,.68],[.78,.72],[.76,.44],[.54,.42]], TRIM, { both: true });
    b.end(-1, [[-.84,1],[.84,1],[.84,.93],[-.84,.93]], TAIL, { li: 2 }); b.end(-1, [[.62,1],[.85,1],[.85,.8],[.7,.86]], TAIL, { li: 2, both: true, lift: .03 });
  },
  ertiga(b) {
    b.end(1, [[-.46,.82],[.46,.82],[.4,.6],[-.4,.6]], TRIM); for (const y of [.79,.72,.65]) b.end(1, [[-.42,y],[.42,y],[.41,y-.03],[-.41,y-.03]], CHR, { mid: 3, lift: .04 });
    b.end(1, [[-.56,.5],[.56,.5],[.5,.36],[-.5,.36]], TRIM); b.end(1, [[.48,.84],[.81,.92],[.81,.74],[.5,.64]], HEAD, { li: 1, both: true }); b.end(1, [[.62,.54],[.76,.56],[.74,.42],[.62,.4]], TRIM, { both: true });
    b.end(-1, [[.7,1.03],[.84,1.03],[.84,.78],[.62,.8]], TAIL, { li: 2, both: true }); b.end(-1, [[-.5,.94],[.5,.94],[.5,.89],[-.5,.89]], CHR, { mid: 3 });
  },
  calya(b) {
    b.end(1, [[-.42,.8],[.42,.8],[.56,.38],[-.56,.38]], TRIM); b.end(1, [[-.42,.8],[.42,.8],[.42,.74],[-.42,.74]], CHR, { mid: 3, lift: .04 });
    b.end(1, [[.44,.8],[.77,.89],[.77,.75],[.5,.67]], HEAD, { li: 1, both: true }); b.end(1, [[.6,.54],[.72,.56],[.72,.43],[.6,.42]], TRIM, { both: true });
    b.end(-1, [[.58,.98],[.79,.98],[.79,.76],[.66,.78]], TAIL, { li: 2, both: true });
  },
  raize(b) {
    b.end(1, [[-.5,.74],[.5,.74],[.64,.38],[-.64,.38]], TRIM); b.end(1, [[-.44,.86],[.44,.86],[.46,.79],[-.46,.79]], TRIM);
    b.end(1, [[.42,.88],[.8,.94],[.8,.82],[.46,.78]], HEAD, { li: 1, both: true }); b.end(1, [[.68,.62],[.78,.64],[.76,.46],[.7,.46]], HEAD, { li: 1, both: true });
    b.end(-1, [[-.82,.98],[.82,.98],[.82,.9],[-.82,.9]], TRIM); b.end(-1, [[.5,.99],[.82,1],[.82,.87],[.54,.89]], TAIL, { li: 2, both: true, lift: .035 });
  },
  brv(b) {
    b.end(1, [[-.52,.88],[.52,.88],[.48,.58],[-.48,.58]], TRIM); b.end(1, [[-.54,.93],[.54,.93],[.54,.87],[-.54,.87]], CHR, { mid: 3, lift: .035 }); b.end(1, [[-.58,.5],[.58,.5],[.5,.36],[-.5,.36]], TRIM);
    b.end(1, [[.52,.9],[.84,.96],[.84,.83],[.54,.76]], HEAD, { li: 1, both: true }); b.end(1, [[.6,.62],[.78,.65],[.76,.44],[.62,.42]], TRIM, { both: true });
    b.end(-1, [[.46,1.03],[.86,1.05],[.86,.92],[.46,.94]], TAIL, { li: 2, both: true }); b.end(-1, [[.76,.94],[.86,.94],[.86,.76],[.79,.8]], TAIL, { li: 2, both: true });
  },
  crv(b) {
    b.end(1, [[-.56,.94],[.56,.94],[.5,.56],[-.5,.56]], TRIM); b.end(1, [[-.64,.48],[.64,.48],[.56,.36],[-.56,.36]], CHR, { mid: 3 });
    b.end(1, [[.5,.95],[.89,1],[.89,.91],[.53,.85]], HEAD, { li: 1, both: true }); b.end(1, [[.62,.66],[.84,.7],[.82,.46],[.66,.44]], TRIM, { both: true });
    // Tall lamps climb the rear pillars.
    b.flank([[-2.05,1.34],[-1.95,1.34],[-2.13,1.06],[-2.24,1.06]], TAIL, { lift: .015 }); b.end(-1, [[.52,1.06],[.9,1.08],[.9,.93],[.58,.95]], TAIL, { li: 2, both: true });
  },
  hrv(b) {
    // Body-coloured slats and a lamp bar across the tail.
    for (const y of [.86,.79,.72,.65,.58]) b.end(1, [[-.5,y],[.5,y],[.49,y-.035],[-.49,y-.035]], TRIM); b.end(1, [[-.62,.48],[.62,.48],[.56,.36],[-.56,.36]], TRIM);
    b.end(1, [[.5,.9],[.85,.96],[.85,.88],[.52,.81]], HEAD, { li: 1, both: true }); b.end(1, [[.62,.6],[.8,.63],[.78,.45],[.64,.43]], TRIM, { both: true });
    b.end(-1, [[-.86,1],[.86,1],[.86,.92],[-.86,.92]], TAIL, { li: 2 }); b.end(-1, [[-.6,.6],[.6,.6],[.6,.5],[-.6,.5]], TRIM);
  },
  rush(b) {
    b.end(1, [[-.44,.92],[.44,.92],[.56,.42],[-.56,.42]], TRIM); for (const y of [.88,.78]) b.end(1, [[-.42,y],[.42,y],[.43,y-.03],[-.43,y-.03]], CHR, { mid: 3, lift: .04 });
    b.end(1, [[.44,.93],[.81,.99],[.81,.89],[.48,.82]], HEAD, { li: 1, both: true }); b.end(1, [[.6,.68],[.77,.7],[.75,.5],[.62,.48]], TRIM, { both: true });
    b.end(-1, [[.5,1.07],[.82,1.08],[.82,.93],[.56,.95]], TAIL, { li: 2, both: true }); b.end(-1, [[-.5,1.03],[.5,1.03],[.5,.97],[-.5,.97]], CHR, { mid: 3 });
  },
  pajero(b) {
    b.end(1, [[-.5,.98],[.5,.98],[.4,.6],[-.4,.6]], TRIM); for (const y of [.93,.78]) b.end(1, [[-.47,y],[.47,y],[.45,y-.04],[-.45,y-.04]], CHR, { mid: 3, lift: .04 });
    b.end(1, [[.5,.98],[.55,.98],[.46,.5],[.4,.5]], CHR, { mid: 3, both: true, lift: .035 }); b.end(1, [[.52,.99],[.87,1.05],[.87,.93],[.54,.88]], HEAD, { li: 1, both: true }); b.end(1, [[.56,.8],[.8,.83],[.78,.54],[.54,.52]], TRIM, { both: true });
    // Long vertical tail lamps reach down into the bumper.
    b.end(-1, [[.7,1.14],[.88,1.15],[.87,.62],[.78,.62]], TAIL, { li: 2, both: true }); b.end(-1, [[-.5,1.08],[.5,1.08],[.5,1.03],[-.5,1.03]], CHR, { mid: 3 });
  },
  stargazer(b) {
    b.end(1, [[-.82,.84],[.82,.84],[.82,.79],[-.82,.79]], HEAD, { li: 1 }); b.end(1, [[-.56,.66],[.56,.66],[.62,.36],[-.62,.36]], TRIM);
    b.end(1, [[.6,.68],[.79,.7],[.78,.48],[.63,.48]], HEAD, { li: 1, both: true, lift: .035 });
    b.end(-1, [[-.84,1],[.84,1],[.84,.95],[-.84,.95]], TAIL, { li: 2 }); b.end(-1, [[.7,1],[.85,1],[.85,.74],[.78,.74]], TAIL, { li: 2, both: true, lift: .03 });
  },
  airev(b) {
    b.end(1, [[-.64,.94],[.64,.94],[.64,.89],[-.64,.89]], HEAD, { li: 1 }); b.end(1, [[.36,.8],[.56,.8],[.56,.66],[.36,.66]], HEAD, { li: 1, both: true });
    b.end(1, [[-.5,.5],[.5,.5],[.46,.36],[-.46,.36]], TRIM); b.end(-1, [[-.66,1],[.66,1],[.66,.94],[-.66,.94]], TAIL, { li: 2 }); b.end(-1, [[.4,.8],[.62,.8],[.62,.68],[.4,.68]], TAIL, { li: 2, both: true });
  },
  hilux(b) {
    b.end(1, [[-.5,1],[.5,1],[.6,.6],[-.6,.6]], TRIM); b.end(1, [[-.5,.82],[.5,.82],[.52,.77],[-.52,.77]], CHR, { mid: 3, lift: .02 });
    b.end(1, [[.52,1],[.86,1.06],[.86,.92],[.56,.86]], HEAD, { li: 1, both: true }); b.end(-1, [[.74,1.08],[.89,1.08],[.89,.76],[.74,.76]], TAIL, { li: 2, both: true });
  },
  hiace(b) {
    b.end(1, [[-.5,.94],[.5,.94],[.5,.72],[-.5,.72]], TRIM); b.end(1, [[-.5,.86],[.5,.86],[.5,.82],[-.5,.82]], CHR, { mid: 3, lift: .02 }); b.end(1, [[-.6,.52],[.6,.52],[.6,.36],[-.6,.36]], TRIM);
    b.end(1, [[.52,1],[.88,1.08],[.88,.82],[.54,.76]], HEAD, { li: 1, both: true }); b.end(-1, [[.76,1.3],[.9,1.3],[.9,.76],[.76,.76]], TAIL, { li: 2, both: true });
  },
  carry(b) {
    b.end(1, [[-.68,.84],[.68,.84],[.68,.66],[-.68,.66]], TRIM); b.end(1, [[.44,.83],[.66,.83],[.66,.67],[.44,.67]], HEAD, { li: 1, both: true, lift: .02 }); b.end(1, [[.68,.83],[.75,.83],[.75,.68],[.68,.68]], AMB, { li: 3, both: true });
    b.end(1, [[-.72,.5],[.72,.5],[.72,.3],[-.72,.3]], TRIM, { lift: .05 }); b.end(-1, [[.58,1],[.76,1],[.75,.68],[.58,.68]], TAIL, { li: 2, both: true });
  }
};

// Maker, height of the badge on the nose and on the tail.
const MAKERS = {
  avanza: ['toyota', .75, .86], xpander: ['mitsubishi', .84, .9], innova: ['toyota', .79, .88], brio: ['honda', .72, .86], fortuner: ['toyota', .86, .95], alphard: ['toyota', .84, .94],
  camry: ['toyota', .665, .86], airev: ['wuling', .8, .85], hilux: ['toyota', .84, .98], hiace: ['toyota', .84, 1.08], carry: ['suzuki', .75, .92],
  veloz: ['toyota', .85, .86], ertiga: ['suzuki', .71, .84], calya: ['toyota', .71, .86], raize: ['toyota', .825, .8], brv: ['honda', .76, .88], crv: ['honda', .78, .95], hrv: ['honda', .73, .83],
  rush: ['toyota', .84, .87], pajero: ['mitsubishi', .855, .95], stargazer: ['hyundai', .73, .86]
};

/** Complete lofted vehicle. `hi` adds the emblems, door seams, handles and spoked wheels, and finer panels. */
export function buildCarBody(kind, hi = true) {
  const spec = CAR_SPECS[kind], { st, r, wx, side, van } = spec, lift = spec.lift || 0, pt = spec.livery ? 0 : 1;
  const b = sculpt(spec, hi), { box, end, flank, half } = b, nose = st[st.length - 1][0], tail = st[0][0], cx = (nose + tail) / 2;
  box((nose - tail) * 0.94, 0.16, side * 1.66, cx, 0.25 + lift, 0, TRIM);
  for (const x of wx) {
    const w = half(x, r) + 0.004;
    for (const s of [-1, 1]) { const g = new THREE.CircleGeometry(r + 0.06, hi ? 18 : 8, 0, Math.PI); if (s < 0) g.rotateY(Math.PI); b.P.push(tagged(g.translate(x, r, s * (w + 0.006)), TRIM, 0, 0, 4)); }
    b.wheel(x, w, r, { alloy: hi && spec.face !== 'carry' });
  }
  FACES[spec.face](b);
  const [maker, front, rear] = MAKERS[spec.face];
  if (hi) { b.badge(emblem(maker), 0.17, 1, [0, front], 0.045); b.badge(emblem(maker), 0.13, -1, [0, rear], 0.03); }
  const plate = spec.yellow ? [0.95, 0.6, 0.03] : PLATE, py = 0.5 + lift, ry = van ? 0.62 : 0.68 + lift;
  end(1, [[-.21,py+.06],[.21,py+.06],[.21,py-.05],[-.21,py-.05]], plate, { lift: 0.06, n: 1 });
  end(-1, [[-.21,ry+.06],[.21,ry+.06],[.21,ry-.05],[-.21,ry-.05]], plate, { lift: 0.02, n: 1 });
  end(-1, [[-side*.86,.44+lift],[side*.86,.44+lift],[side*.86,.26+lift],[-side*.86,.26+lift]], TRIM, { lift: 0.03 });
  const wsI = st.findIndex(q => q[5] === 'ws'), ws = st[wsI], cowl = st[wsI + 1];
  for (const s of [-1, 1]) { const x = van ? cowl[0] - 0.22 : ws[0] + 0.26, y = ws[1] + 0.13, z = half(x, y - 0.1); box(0.09, 0.03, 0.12, x, y - 0.03, s * (z + 0.03), TRIM); box(0.1, 0.14, 0.17, x + 0.01, y + 0.03, s * (z + 0.13), spec.livery || van ? TRIM : PAINT, 0, spec.livery || van ? 0 : 1, 0); }
  if (hi) {
    const first = st.find(q => q[5] === 'g'), posts = st.filter(q => q[5] === 'p' && q[0] > -1.4).map(q => q[0] + 0.04), door = [...posts, van ? cowl[0] - 0.36 : ws[0] + 0.42];
    if (door.length > 2 && !van) door[0] = Math.max(door[0], wx[1] + r * 0.6);
    const belt = x => { let i = 0; while (i + 2 < st.length && x > st[i + 1][0]) i++; const t = (x - st[i][0]) / (st[i + 1][0] - st[i][0]); return st[i][1] + (st[i + 1][1] - st[i][1]) * t; };
    for (const x of door) { const y = belt(x) - 0.01, lo = Math.hypot(x - wx[1], 0) < r + 0.06 ? r * 2 + 0.06 : 0.36 + lift; flank([[x - .007, y], [x + .007, y], [x + .007, lo], [x - .007, lo]], TRIM, { n: 1, lift: 0.004 }); }
    for (const x of door.slice(1)) { const y = belt(x) - 0.1, hx = van ? x - 0.3 : x - 0.32; flank([[hx - .1, y + .018], [hx + .08, y + .018], [hx + .08, y - .018], [hx - .1, y - .018]], van ? TRIM : CHR, { n: 1, m: 1, mid: 3, lift: 0.025 }); }
    if (first && !van) { const a = first[0], e = ws[0] + 0.1; flank([[a, belt(a) + .02], [e, belt(e) + .02], [e, belt(e) - .012], [a, belt(a) - .012]], spec.face === 'innova' || spec.face === 'alphard' ? CHR : TRIM, { n: 8, m: 1, mid: 3 }); }
    if (spec.clad) flank([[wx[1] + r + .08, .52 + lift], [wx[0] - r - .08, .52 + lift], [wx[0] - r - .08, .3 + lift], [wx[1] + r + .08, .3 + lift]], TRIM, { lift: 0.012 });
    if (spec.rail) for (const s of [-1, 1]) box(spec.rail[1] - spec.rail[0], 0.04, 0.04, (spec.rail[0] + spec.rail[1]) / 2, spec.rail[2], s * side * 0.74, spec.face === 'fortuner' ? CHR : TRIM, 0, 0, 3);
    if (!van && !spec.bar && kind !== 'pickup') { const f = st.find(q => q[5] === 'g'); box(0.16, 0.07, 0.035, f[0] + 0.14, f[2] + 0.06, 0, TRIM, 0, 0, 4, -0.25); }
  }
  // Lip over the tailgate window.
  const rg = st.findIndex(q => q[5] === 'rg');
  if (rg >= 0 && !['camry', 'hilux'].includes(spec.face)) { const q = st[rg + 1]; box(0.2, 0.045, q[4] * 1.86, q[0] - 0.05, q[2] - 0.005, 0, spec.blackRoof ? TRIM : PAINT, 0, spec.blackRoof ? 0 : pt, 0, 0.1); }
  if (van) {
    const top = st[0][2] - 0.16, w = side * 0.68, low = st[1][1] + 0.06;
    end(-1, [[-w,top],[w,top],[w*1.06,low],[-w*1.06,low]], DK, { mid: 1 }); if (hi) end(-1, [[-side*.8,.68+lift],[side*.8,.68+lift],[side*.8,.67+lift],[-side*.8,.67+lift]], TRIM, { n: 1 });
  }
  if (kind === 'pickup') { for (const s of [-1, 1]) box(1.58, 0.06, 0.1, -1.74, 1.17, s * 0.8, PAINT, 0, 1, 0); box(0.1, 0.06, 1.6, -2.52, 1.17, 0, PAINT, 0, 1, 0); for (const s of [-1, 1]) box(0.06, 0.62, 0.06, -1.12, 1.42, s * 0.66, TRIM); box(0.06, 0.06, 1.38, -1.12, 1.73, 0, TRIM); }
  if (spec.crown) {
    box(0.3, 0.05, 0.6, -0.1, spec.crown + 0.03, 0, TRIM); box(0.2, 0.17, 0.54, -0.1, spec.crown + 0.13, 0, [1, 0.92, 0.7], 3, 0, 0); box(0.21, 0.05, 0.4, -0.1, spec.crown + 0.12, 0, [0.03, 0.12, 0.45]);
    b.letter(emblem('bird', 0x16398c), 0.3, [-.74, .8]); b.letter(word('BLUE BIRD', 0x16398c, { slant: .2 }), 0.12, [.12, .8]);
  }
  if (kind === 'angkot' || kind === 'mikro') {
    const mikro = kind === 'mikro', at = (x0, x1, y1, y0, col, o) => flank([[x0, y1], [x1, y1], [x1, y0], [x0, y0]], col, { mid: 0, n: 10, m: 1, ...o });
    if (mikro) { at(-1.92, 1.66, .88, .72, [0.02, 0.13, 0.5]); at(-1.92, 1.7, .7, .63, [0.02, 0.34, 0.1]); b.letter(emblem('jaklingko'), 0.26, [-1.25, .8], { lift: .03 }); b.letter(word('MIKROTRANS', 0xffffff), 0.1, [.95, .8], { sides: [-1], lift: .03 }); b.letter(word('MIKROTRANS', 0xffffff), 0.1, [.2, .8], { sides: [1], lift: .03 }); box(1.3, 0.16, 0.9, -0.5, 1.93, 0, [0.7, 0.72, 0.75]); }
    else at(-1.92, 1.72, .9, .78, [0.86, 0.82, 0.7]);
    box(0.16, 0.17, 0.74, 0.98, 1.9, 0, mikro ? [0.02, 0.02, 0.03] : [0.92, 0.66, 0.04], 3); box(0.17, 0.08, 0.56, 0.985, 1.9, 0, mikro ? AMB : TRIM, 3);
    // The passenger door on the kerb side always stays open.
    flank([[-.62, 1.68], [.26, 1.68], [.26, .4], [-.62, .4]], [0.012, 0.014, 0.018], { sides: [-1], n: 3, m: 6, lift: 0.014 });
    box(0.74, 0.1, 0.16, -0.2, 0.74, -0.8, [0.16, 0.05, 0.03]); box(0.84, 0.05, 0.14, -0.18, 0.38, -0.82, TRIM); box(0.03, 1.1, 0.03, 0.2, 1.06, -0.83, CHR, 0, 0, 3);
  }
  if (spec.bar) {
    const x = spec.barX ?? -0.2, y = spec.bar, c = spec.strobe === 4 ? BLU : RED; box(0.3, 0.07, 1.22, x, y + 0.06, 0, TRIM);
    for (const s of [-1, 1]) box(0.24, 0.14, 0.46, x, y + 0.16, s * 0.36, c, spec.strobe, 0, 0); box(0.24, 0.12, 0.24, x, y + 0.15, 0, [0.9, 0.92, 0.94], 0, 0, 0);
    if (spec.livery === 'ambulance') {
      for (const s of [-1, 1]) box(0.16, 0.12, 0.34, -2.3, 2.24, s * 0.52, c, 5, 0, 0);
      flank([[-2.1, 1.92], [.3, 1.92], [.3, 1.42], [-2.1, 1.42]], [0.5, 0.58, 0.62], { mid: 1 }); flank([[-2.5, 1.04], [2.2, 1.04], [2.2, .9], [-2.5, .9]], RED, { mid: 0, n: 12, m: 1 });
      b.letter(word('AMBULANS', 0xd0141c), 0.2, [-.9, 1.24]);
      for (const [w, h] of [[.2, .07], [.07, .2]]) flank([[-.9 - w, 1.67 + h], [-.9 + w, 1.67 + h], [-.9 + w, 1.67 - h], [-.9 - w, 1.67 - h]], RED, { mid: 0, n: 1, m: 2, lift: 0.016 });
    }
    if (spec.livery === 'police') { b.letter(word('POLISI', 0xffffff), 0.17, [0, .6]); b.badge(word('POLISI', 0x0b2a6b), 0.1, -1, [0, .74]); for (const s of [-1, 1]) box(0.06, 0.07, 0.2, nose + 0.02, 0.6, s * 0.2, BLU, 4, 0, 0); box(0.02, 0.6, 0.02, -1.5, 1.35, 0.3, TRIM); }
  }
  return b.merge();
}

/** Every lofted vehicle, keyed by type. */
export function buildCarBodies() {
  return Object.fromEntries(Object.keys(CAR_SPECS).map(k => [k, buildCarBody(k)]));
}
