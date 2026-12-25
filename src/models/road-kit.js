import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { sculpt, stickers } from './car-bodies.js';
import { emblem, word } from './marks.js';

const tone = new THREE.Color();
const srgb = c => tone.setRGB(...c, THREE.SRGBColorSpace).toArray();
const TRIM = [0.075, 0.078, 0.088], CHR = [0.72, 0.74, 0.78], HEAD = [0.95, 0.94, 0.9], AMB = [1, 0.4, 0.03], YELLOW = [0.95, 0.6, 0.03], DK = [0.045, 0.065, 0.09];

/**
 * Trucks, the trailer, the pickup, bajaj and motorcycles of Indonesian roads.
 * Same axes and attributes as traffic-models.js; aPaint 4 takes the colour of a tarpaulin.
 */
export function roadKit(H) {
  const { prep, box, ext, cyl, ball, cap, wheelSet, CHRM, TRIM: T, BUMP, HEAD: H1, TAIL, AMB: A3, DK: GL } = H;
  const CHAS = [0.11, 0.12, 0.14], plate = [0.96, 0.8, 0.12];

  // Loft over stations [x, [[y, half width], ...]] listed from the rear, or from below when upright.
  const hull = (st, col, pt = 0, { up = false, mid = -1, crease = 0.7 } = {}) => {
    const pos = [], n = st[0][1].length;
    const at = (i, k, s) => up ? [st[i][1][k][0], st[i][0], s * st[i][1][k][1]] : [st[i][0], st[i][1][k][0], s * st[i][1][k][1]];
    const tri = (a, b, c) => up ? pos.push(...a, ...c, ...b) : pos.push(...a, ...b, ...c);
    const face = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
    for (let i = 0; i + 1 < st.length; i++) {
      for (let k = 0; k + 1 < n; k++) { face(at(i, k, 1), at(i + 1, k, 1), at(i + 1, k + 1, 1), at(i, k + 1, 1)); face(at(i, k, -1), at(i, k + 1, -1), at(i + 1, k + 1, -1), at(i + 1, k, -1)); }
      face(at(i, 0, 1), at(i, 0, -1), at(i + 1, 0, -1), at(i + 1, 0, 1)); face(at(i, n - 1, -1), at(i, n - 1, 1), at(i + 1, n - 1, 1), at(i + 1, n - 1, -1));
    }
    for (const [i, s] of [[0, -1], [st.length - 1, 1]]) for (let k = 0; k + 1 < n; k++) { const a = at(i, k, 1), b = at(i, k, -1), c = at(i, k + 1, -1), d = at(i, k + 1, 1); s > 0 ? face(a, b, c, d) : face(a, d, c, b); }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); g = toCreasedNormals(g, crease);
    return prep(g, col, 0, pt, mid);
  };
  // Lettering on a flat flank at half width w, or on an upright end that faces dir.
  const sign = (P, m, h, x, y, w, sides = [1, -1]) => { for (const s of sides) P.push(...stickers(m, h, (u, v, l) => [x + s * u, y + v, s * (w + 0.012 + l * 0.006)])); };
  const face = (P, m, h, x, y, dir = 1) => P.push(...stickers(m, h, (u, v, l) => [x + dir * (0.012 + l * 0.006), y + v, -dir * u]));

  /** Forward-control cab with its nose at x. The windscreen stands almost upright above a wide black grille. */
  const cab = (P, x, { col, pt = 0, w = 1.0, top = 2.35, low = 0.5, long = 1.6, maker = 'fuso', crew = 0, visor = true, deflector = 0, bumper = null } = {}) => {
    const H0 = top - low, belt = low + H0 * 0.52, L = long + crew, q = (a, b, t, hw, rw, k) => [a, b, t, hw, rw, k];
    const st = [q(-L, belt, top - .1, w * .97, w * .86, 'q'), q(-L + .1, belt, top - .02, w, w * .88, 'q'), q(-L + .28, belt, top, w, w * .88, 'g')];
    if (crew) st.push(q(-long + .1, belt, top, w, w * .88, 'p'), q(-long + .22, belt, top, w, w * .88, 'g'));
    st.push(q(-.42, belt - .03, top - .04, w, w * .86, 'ws'), q(-.1, belt - .06, belt + .02, w * .985, w * .9, 'b'), q(-.02, belt - .16, belt - .07, w * .95, w * .84, 'b'), q(0, low + .5, low + .56, w * .9, w * .8));
    const b = sculpt({ st: st.map(([a, ...r]) => [a + x, ...r]), lift: low - .2, pillar: true, fixed: pt ? null : srgb(col) });
    const g0 = belt - .2, g1 = low + .34;
    b.end(1, [[-w * .62, g0], [w * .62, g0], [w * .66, g1], [-w * .66, g1]], TRIM);
    for (let y = g0 - .07; y > g1 + .05; y -= .11) b.end(1, [[-w * .6, y], [w * .6, y], [w * .6, y - .025], [-w * .6, y - .025]], CHR, { mid: 3, lift: .03 });
    const mark = maker === 'hino' || maker === 'isuzu' ? emblem(maker) : emblem('fuso');
    b.badge(mark, maker === 'fuso' ? .24 : .15, 1, [0, (g0 + g1) / 2 + (maker === 'fuso' ? .02 : .04)], .06);
    b.box(.2, .3, w * 2.02, x + .02, low + .1, 0, bumper ?? (maker === 'fuso' ? [.5, .52, .54] : TRIM));
    for (const s of [-1, 1]) {
      b.box(.05, .17, .3, x + .115, low + .13, s * w * .78, HEAD, 1); b.box(.05, .17, .08, x + .11, low + .13, s * w * .97, AMB, 3);
      const mx = x - .12, my = belt + H0 * .26; b.box(.1, .36, .2, mx + .06, my, s * (w + .17), TRIM); b.box(.05, .03, .26, mx, my + .13, s * (w + .06), TRIM); b.box(.05, .03, .26, mx, my - .13, s * (w + .06), TRIM);
      b.box(.4, .06, .16, x - .75, low - .06, s * (w - .06), TRIM);
    }
    b.box(.03, .12, .42, x + .13, low + .08, 0, YELLOW);
    for (const dx of crew ? [-.52, -long + .16] : [-.52]) b.flank([[x + dx - .008, belt - .08], [x + dx + .008, belt - .08], [x + dx + .008, low + .1], [x + dx - .008, low + .1]], TRIM, { n: 1 });
    b.flank([[x - long + .34, belt - .16], [x - long + .54, belt - .16], [x - long + .54, belt - .2], [x - long + .34, belt - .2]], TRIM, { n: 1, m: 1, lift: .03 });
    for (const z of [-.3, .3]) b.end(1, [[z * w, belt + .04], [z * w + .5, belt + .1], [z * w + .5, belt + .125], [z * w, belt + .065]], TRIM, { n: 3, lift: .03 });
    P.push(...b.P);
    if (visor) P.push(box(.3, .06, w * 1.72, x - .3, top - .06, 0, [.1, .1, .12], 0, 0, -.3));
    if (deflector) P.push(hull([[x - L + .02, [[top - .05, w * .84], [top + deflector * .8, w * .84], [top + deflector, w * .72]]], [x - L + .5, [[top - .05, w * .84], [top + deflector * .62, w * .8], [top + deflector * .8, w * .7]]], [x - .5, [[top - .06, w * .72], [top - .02, w * .7], [top, w * .62]]]], pt ? [1, 1, 1] : col, pt));
  };
  const wheels = (P, front, rear, z, r, hub = [.62, .64, .67]) => {
    // Pressed steel rims, twin tyres behind.
    const b = sculpt({ st: [[-.1, .5, .6, .1, .1, 'b'], [.1, .5, .6, .1, .1]] }); b.P.length = 0;
    for (const x of front) b.wheel(x, z, r, { alloy: false, steel: srgb(hub) });
    for (const x of rear) b.wheel(x, z, r, { alloy: false, steel: srgb(hub), dual: .28 });
    P.push(...b.P);
  };
  const tails = (P, x, y, z) => { for (const s of [-1, 1]) P.push(box(.06, .16, .34, x, y, s * z, TAIL, 2), box(.065, .16, .1, x, y, s * (z - .2), A3, 3)); P.push(box(.03, .12, .42, x - .01, y - .02, 0, plate)); };
  const guard = (P, x0, x1, y, z) => { for (const s of [-1, 1]) for (const dy of [0, .2]) P.push(box(x1 - x0, .07, .05, (x0 + x1) / 2, y + dy, s * z, [.72, .74, .76])); };

  /** Full-size rigid chassis with the shared cab: nose at 3.9, two driven axles. */
  const heavy = (P, col, pt = 0, opts = {}) => {
    P.push(box(7.5, .26, .98, -.3, .86, 0, CHAS));
    cab(P, 3.92, { col, pt, w: 1.16, top: 2.78, low: .62, long: 1.95, maker: 'hino', ...opts });
    guard(P, -.55, 1.55, .62, 1.12); wheels(P, [2.8], [-1.55, -2.74], 1.1, .48); tails(P, -4.1, .84, .82);
    P.push(cyl(.27, .27, .95, 12, 1.2, .8, .86, [.7, .72, .75], 0, 0, 'z', Math.PI / 2));
    for (const s of [-1, 1]) P.push(box(2.5, .06, .58, -2.14, 1.03, s * .93, T));
  };

  // Aluminium wing box on a two-axle-drive chassis.
  const truck = () => {
    const P = []; heavy(P, [.09, .42, .22], 0, { deflector: .62 });
    P.push(box(5.9, 2.5, 2.44, -1.16, 2.36, 0, [1, 1, 1], 0, 1), box(5.94, .1, 2.48, -1.16, 3.6, 0, CHRM), box(5.94, .14, 2.48, -1.16, 1.12, 0, CHRM), box(5.93, .05, 2.47, -1.16, 2.72, 0, CHRM));
    for (const x of [-4.08, 1.76]) P.push(box(.12, 2.5, 2.48, x, 2.36, 0, CHRM));
    P.push(box(.03, 2.3, .04, -4.15, 2.36, 0, T)); for (const z of [-.35, .35]) P.push(cyl(.02, .02, 2.3, 6, -4.16, 2.36, z, CHRM, 0, 0, 'y', 0));
    sign(P, word('EKSPEDISI', 0xffffff, { slant: .15 }), .62, -1.16, 2.02, 1.22);
    return mergeGeometries(P);
  };

  // Light six-wheeler with high wooden sides, painted boards and a tarpaulin.
  const truckBak = () => {
    const P = [], WOOD = [.5, .33, .17];
    P.push(box(6.2, .2, .8, -.1, .78, 0, CHAS));
    cab(P, 3.28, { col: [1, 1, 1], pt: 1, w: .98, top: 2.28, low: .5, long: 1.55, maker: 'fuso' });
    P.push(box(4.9, .12, 2.12, -.86, 1.02, 0, CHAS));
    for (const s of [-1, 1]) {
      P.push(box(4.86, .34, .06, -.86, 1.25, s * 1.05, [1, 1, 1], 0, 1));
      for (let i = 0; i < 4; i++) P.push(box(4.86, .2, .05, -.86, 1.56 + i * .235, s * 1.045, i === 1 ? [.13, .42, .3] : i === 3 ? [.72, .2, .14] : WOOD));
      for (let x = -3.24; x < 1.6; x += .795) P.push(box(.08, 1.32, .06, x, 1.74, s * 1.085, [.88, .86, .78]));
      for (let i = 0; i < 6; i++) P.push(box(.42, .1, .02, -2.86 + i * .795, 1.25, s * 1.09, i % 2 ? [.95, .78, .15] : [.9, .9, .88], 0, 0, .5));
    }
    P.push(box(.07, 1.36, 2.1, 1.54, 1.76, 0, WOOD), box(.07, 1.2, 2.1, -3.28, 1.68, 0, WOOD), box(.08, .3, 2.14, -3.29, 1.24, 0, [1, 1, 1], 0, 1));
    face(P, word('HATI-HATI', 0xffffff), .2, -3.33, 1.84, -1);
    P.push(hull([[-3.3, [[2.3, 1.1], [2.52, 1.1], [2.72, .72], [2.76, 0]]], [-2.1, [[2.3, 1.1], [2.62, 1.1], [2.96, .7], [3.02, 0]]], [-.86, [[2.3, 1.1], [2.56, 1.1], [2.84, .74], [2.92, 0]]], [.4, [[2.3, 1.1], [2.64, 1.1], [2.98, .7], [3.04, 0]]], [1.58, [[2.3, 1.1], [2.52, 1.1], [2.74, .72], [2.78, 0]]]], [1, 1, 1], 4));
    for (const x of [-2.6, -1.4, -.2, 1]) for (const s of [-1, 1]) P.push(box(.03, .66, .02, x, 2.08, s * 1.125, [.9, .88, .8]));
    wheels(P, [2.42], [-1.72], .95, .39); tails(P, -3.36, .84, .76); P.push(box(.1, .14, 2, -3.28, .62, 0, T));
    return mergeGeometries(P);
  };

  const truckDump = () => {
    const P = []; heavy(P, [1, 1, 1], 1, { maker: 'fuso' });
    const st = (x, y) => [x, [[1.12, 1.0], [1.4, 1.16], [y, 1.2], [y, 0]]];
    P.push(hull([st(-4.06, 2.42), st(-3.98, 2.5), st(1.5, 2.6), st(1.6, 2.56)], [.2, .36, .3], 0, { crease: .2 }));
    for (let x = -3.6; x < 1.6; x += .84) P.push(box(.1, 1.26, 2.46, x, 1.95, 0, [.16, .3, .25])); P.push(box(5.7, .1, 2.48, -1.22, 2.6, 0, [.16, .3, .25]), box(.9, .06, 2.2, 1.98, 2.92, 0, [.16, .3, .25], 0, 0, .1));
    P.push(hull([[-3.9, [[2.5, 1.1], [2.56, .8], [2.6, 0]]], [-2.6, [[2.5, 1.12], [2.95, .6], [3.1, 0]]], [-.7, [[2.5, 1.12], [2.86, .7], [2.98, 0]]], [.6, [[2.5, 1.12], [2.92, .55], [3.04, 0]]], [1.5, [[2.5, 1.1], [2.56, .8], [2.6, 0]]]], [.5, .42, .31]));
    return mergeGeometries(P);
  };

  // Aluminium box on a light cab.
  const boxvan = () => {
    const P = [];
    P.push(box(4.7, .16, .74, -.05, .62, 0, CHAS));
    cab(P, 2.5, { col: [.93, .93, .92], w: .88, top: 2.02, low: .42, long: 1.35, maker: 'isuzu' });
    P.push(box(3.44, 1.74, 1.82, -.76, 1.66, 0, [1, 1, 1], 0, 1));
    for (const y of [.8, 2.52]) P.push(box(3.48, .08, 1.86, -.76, y, 0, CHRM)); for (const x of [-2.46, .94]) P.push(box(.08, 1.74, 1.86, x, 1.66, 0, CHRM));
    P.push(box(.03, 1.6, .03, -2.52, 1.66, 0, T));
    sign(P, word('PAKET', 0xffffff, { slant: .2, weight: .19 }), .5, -.76, 1.7, .91);
    wheels(P, [1.78], [-1.36], .82, .35); tails(P, -2.5, .62, .66);
    return mergeGeometries(P);
  };

  // The small flat-bed workhorse: short nose, drop sides and a cage for the load.
  const pikap = () => {
    const P = [], b = sculpt({ st: [
      [.02, .98, 1.7, .74, .66, 'q'], [.1, 1, 1.78, .79, .69, 'q'], [.22, 1, 1.82, .8, .69, 'g'], [1.16, .97, 1.76, .8, .67, 'ws'], [1.74, .98, 1.05, .79, .69, 'b'], [2.02, .9, .97, .75, .64, 'b'], [2.12, .6, .68, .69, .58]] });
    b.end(1, [[-.66, .84], [.66, .84], [.66, .64], [-.66, .64]], TRIM); b.end(1, [[.44, .83], [.67, .83], [.67, .66], [.44, .66]], HEAD, { li: 1, both: true, lift: .03 }); b.end(1, [[.68, .82], [.75, .82], [.75, .67], [.69, .67]], AMB, { li: 3, both: true });
    b.end(1, [[-.72, .5], [.72, .5], [.72, .28], [-.72, .28]], TRIM, { lift: .06 }); b.end(1, [[-.21, .45], [.21, .45], [.21, .34], [-.21, .34]], YELLOW, { lift: .08, n: 1 });
    b.badge(emblem('mitsubishi'), .16, 1, [0, .74], .05); b.end(-1, [[-.5, 1.58], [.5, 1.58], [.54, 1.16], [-.54, 1.16]], DK, { mid: 1 });
    b.flank([[.2, .92], [.214, .92], [.214, .4], [.2, .4]], TRIM, { n: 1 }); b.flank([[.32, .87], [.5, .87], [.5, .83], [.32, .83]], TRIM, { n: 1, m: 1, lift: .025 });
    for (const s of [-1, 1]) b.box(.09, .16, .15, 1.5, 1.14, s * .93, TRIM);
    P.push(...b.P);
    P.push(box(4.1, .14, .7, -.1, .5, 0, CHAS), box(2.36, .08, 1.68, -1.16, .82, 0, [1, 1, 1], 0, 1));
    for (const s of [-1, 1]) { P.push(box(2.36, .34, .05, -1.16, 1.0, s * .83, [1, 1, 1], 0, 1)); for (const x of [-2.3, -1.54, -.78, -.03]) P.push(box(.06, .36, .07, x, 1.0, s * .84, T)); P.push(box(2.3, .04, .04, -1.16, 1.62, s * .8, T)); for (const x of [-2.26, -1.16, -.06]) P.push(box(.04, .5, .04, x, 1.38, s * .8, T)); }
    for (const x of [-2.33, .01]) P.push(box(.05, .34, 1.66, x, 1.0, 0, [1, 1, 1], 0, 1));
    P.push(box(.04, .04, 1.6, -.06, 1.62, 0, T));
    // Crates of vegetables and a few sacks.
    const goods = [[.25, .5, .2], [.84, .42, .1], [.72, .6, .42], [.2, .42, .68], [.78, .16, .12], [.86, .8, .66]];
    for (let i = 0; i < 6; i++) P.push(box(.62, .4 + (i % 3) * .08, .7, -.46 - (i >> 1) * .7, 1.08 + (i % 3) * .04, i % 2 ? .38 : -.38, goods[i]));
    for (const [x, z] of [[-.7, .2], [-1.5, -.25]]) P.push(ball(.4, x, 1.46, z, [.8, .74, .6], 0, 0, 1, .42, .8));
    wheels(P, [1.42], [-1.3], .72, .3); tails(P, -2.38, .7, .62);
    return mergeGeometries(P);
  };

  // Prime mover for the 40-foot container. Origin in the middle of the whole combination, fifth wheel at 3.7.
  const semi = () => {
    const P = []; P.push(box(5.6, .28, .92, 4.5, .9, 0, CHAS));
    cab(P, 7.6, { col: [1, 1, 1], pt: 1, w: 1.2, top: 2.95, low: .62, long: 2.15, maker: 'hino', deflector: .8 });
    P.push(cyl(.46, .5, .12, 14, 3.7, 1.12, 0, [.16, .17, .19], 0, 0, 'y', 0));
    for (const s of [-1, 1]) P.push(cyl(.3, .3, 1.1, 12, 5.35, .78, s * .82, [.7, .72, .75], 0, 0, 'z', Math.PI / 2), box(2.5, .06, .58, 3.62, 1.06, s * .95, T));
    P.push(cyl(.07, .07, 1.9, 8, 5.28, 2.0, -.95, CHRM, 0, 0, 'y', 0));
    wheels(P, [6.4], [4.25, 3.02], 1.1, .5); tails(P, 1.76, .84, .7);
    return mergeGeometries(P);
  };
  // Container on a skeletal chassis, kingpin at the origin.
  const trailer = () => {
    const P = [], c = -5.2;
    for (const s of [-1, 1]) P.push(box(12.1, .26, .16, c, 1.04, s * .46, CHAS), box(.14, .7, .14, -2.5, .62, s * .7, CHAS), box(.3, .05, .3, -2.5, .26, s * .7, CHAS), box(3.6, .07, .58, c - 4.2, 1.1, s * .95, T));
    for (let x = -5.9; x <= 5.95; x += 2.95) P.push(box(.2, .2, 2.36, c + x, 1.08, 0, CHAS));
    P.push(box(12.12, 2.76, 2.36, c, 2.6, 0, [1, 1, 1], 0, 1));
    for (let i = 0; i < 40; i++) for (const s of [-1, 1]) P.push(box(.16, 2.56, .05, c - 5.75 + i * .295, 2.6, s * 1.195, [.94, .94, .94], 0, 1));
    for (const x of [-6.04, 6.04]) for (const s of [-1, 1]) { P.push(box(.16, 2.88, .14, c + x, 2.6, s * 1.16, [.86, .86, .86], 0, 1)); for (const y of [1.24, 3.97]) P.push(box(.2, .14, .18, c + x, y, s * 1.15, [.5, .5, .52])); }
    for (const y of [1.25, 3.97]) for (const s of [-1, 1]) P.push(box(12.1, .13, .1, c, y, s * 1.19, [.86, .86, .86], 0, 1));
    for (const z of [-.85, -.35, .35, .85]) P.push(cyl(.025, .025, 2.6, 6, c - 6.13, 2.6, z, [.75, .76, .78], 0, 0, 'y', 0)); P.push(box(.03, 2.6, .03, c - 6.1, 2.6, 0, T));
    // The ribs are 2.5 cm deep, so the panels behind the lettering stand proud of them.
    for (const s of [-1, 1]) P.push(box(4.4, 1.0, .02, c + 2.6 * s, 3.2, s * 1.225, [1, 1, 1], 0, 1));
    for (const s of [-1, 1]) sign(P, word('NUSANTARA', 0xffffff, { weight: .19 }), .66, c + 2.6 * s, 3.2, 1.24, [s]);
    for (const x of [-3.4, -.4, 2.4]) for (const s of [-1, 1]) P.push(box(.16, .08, .05, c + x, 1.02, s * .58, A3, 3));
    P.push(box(.1, .14, 2.3, c - 6.08, .58, 0, [.85, .22, .2])); wheels(P, [], [c - 3.0, c - 4.2, c - 5.4], 1.1, .5); tails(P, c - 6.12, .9, .86);
    return mergeGeometries(P);
  };

  /** Three-wheeler. The new one has a narrow sloping cowl, the orange classic a boxy nose with a separate mudguard. */
  const bajaj = classic => {
    const P = [], C = classic ? [.9, .33, .07] : [.05, .3, .68], CAN = classic ? [.13, .13, .12] : [.07, .08, .1], glass = GL;
    const r = (y0, y1, w0, w1) => [[y0, w0 * .92], [y0 + (y1 - y0) * .3, w0], [y1 - .05, w1], [y1, w1 * .94]];
    // Rear tub with the engine, floor of the open doorway, and front cowl.
    P.push(hull([[-1.3, r(.42, .92, .54, .56)], [-1.24, r(.34, .98, .6, .62)], [-.5, r(.3, 1.0, .64, .65)], [-.42, r(.3, .98, .64, .64)]], C));
    P.push(box(1.1, .1, 1.2, .1, .36, 0, C), box(.95, .02, 1.1, .08, .42, 0, [.12, .12, .13]));
    if (classic) P.push(hull([[.56, r(.3, 1.02, .6, .58)], [.9, r(.32, 1.0, .56, .54)], [1.12, r(.42, .92, .46, .44)], [1.2, r(.5, .8, .36, .34)]], C), hull([[.92, [[.42, .1], [.5, .13], [.54, 0]]], [1.2, [[.46, .1], [.56, .13], [.6, 0]]], [1.46, [[.3, .08], [.36, .11], [.4, 0]]]], C));
    else P.push(hull([[.5, r(.32, 1.06, .62, .6)], [.8, r(.34, 1.07, .56, .56)], [1.08, r(.4, .98, .4, .42)], [1.28, r(.5, .84, .26, .27)], [1.36, r(.56, .74, .18, .18)]], C), hull([[1.0, [[.4, .1], [.47, .12], [.5, 0]]], [1.2, [[.43, .1], [.51, .12], [.54, 0]]], [1.42, [[.28, .08], [.34, .1], [.37, 0]]]], T));
    // Windscreen in its frame, raked back to the canopy.
    const x0 = classic ? .92 : .86, x1 = classic ? .74 : .52, w = .53, scr = (x, y, z) => [x, y, z];
    const screen = (lift, wide, y0, y1, col, mid) => { const g = new THREE.BufferGeometry(), t = y => x0 + (x1 - x0) * (y - 1.02) / .62 + lift, a = scr(t(y0), y0, wide), b = scr(t(y0), y0, -wide), c = scr(t(y1), y1, -wide * .96), d = scr(t(y1), y1, wide * .96); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.computeVertexNormals(); P.push(prep(g, col, 0, 0, mid)); };
    screen(0, w + .06, .98, 1.68, C, 0); screen(.015, w, 1.05, 1.62, glass, 1); if (classic) P.push(box(.04, .62, .05, (x0 + x1) / 2 + .03, 1.34, 0, C, 0, 0, .28));
    P.push(box(.03, .02, .36, x0 + .01, 1.12, .1, T, 0, 0, .3));
    // Canopy: rounded roof that comes down over the back, with a small rear window.
    const roof = (y, hw, d = 0) => [[1.6 - d, hw], [1.7 - d * .5, hw * .99], [y - .04, hw * .82], [y, hw * .5], [y + .02, 0]];
    P.push(hull([[-1.28, roof(1.7, .6, .1)], [-1.14, roof(1.8, .65)], [-.4, roof(1.86, .67)], [.4, roof(1.84, .65)], [.66, roof(1.76, .6, .02)]], CAN));
    P.push(hull([[-1.3, [[.95, .57], [1.3, .59], [1.62, .59], [1.66, .5]]], [-1.2, [[.95, .61], [1.3, .63], [1.64, .63], [1.7, .5]]]], CAN), box(.02, .24, .56, -1.31, 1.36, 0, glass));
    for (const s of [-1, 1]) {
      P.push(cyl(.022, .022, .74, 6, -.44, 1.32, s * .62, C, 0, 0, 'y', 0), box(.05, .7, .05, .6, 1.34, s * .58, C, 0, 0, .32), box(.05, .11, .14, .9, 1.22, s * .7, T), cyl(.01, .01, .2, 5, .86, 1.16, s * .62, T));
      P.push(box(.05, .12, .13, -1.31, .74, s * .46, TAIL, 2), box(.05, .07, .13, -1.31, .64, s * .46, A3, 3));
      if (classic) P.push(box(1.4, .05, .04, -.3, .98, s * .65, [.9, .86, .75]));
      else { P.push(box(.05, .1, .14, 1.12, .82, s * .36, H1, 1, 0, -.2)); sign(P, word('BBG', 0xffffff), .13, -.86, .82, .655, [s]); sign(P, word('BAJAJ', 0xffffff), .1, -.86, .62, .665, [s]); }
    }
    P.push(cyl(classic ? .1 : .08, classic ? .1 : .08, .06, 12, classic ? 1.21 : 1.36, classic ? .72 : .66, 0, H1, 1, 0, 'z', Math.PI / 2), box(.02, .11, .34, classic ? 1.23 : -1.32, classic ? .58 : .52, 0, plate));
    // Driver at the handlebar and the bench behind.
    P.push(box(.4, .12, 1.12, -.72, .82, 0, [.13, .13, .15]), box(.1, .46, 1.12, -.98, 1.06, 0, [.13, .13, .15]), box(.3, .34, .5, -.12, .58, 0, [.13, .13, .15]));
    P.push(cap(.14, .26, -.08, 1.06, 0, [.2, .33, .52], 0, 0, -.12), ball(.11, .0, 1.42, 0, [.5, .34, .23]), ball(.115, -.015, 1.46, 0, [.08, .07, .07]), cyl(.018, .018, .62, 6, .42, 1.06, 0, T));
    for (const s of [-1, 1]) P.push(cap(.045, .36, .17, 1.12, s * .22, [.2, .33, .52], 0, 0, 1.42), cap(.06, .3, .1, .74, s * .12, [.13, .15, .2], 0, 0, 1.4));
    P.push(cyl(.21, .21, .11, 14, 1.2, .21, 0, [.05, .05, .055], 0, 0, 'x', Math.PI / 2, 2), cyl(.11, .11, .125, 10, 1.2, .21, 0, CHRM, 0, 0, 'x', Math.PI / 2, 3));
    wheelSet(P, [-.82], .56, .21, .12, null, CHRM);
    return mergeGeometries(P);
  };

  const spokes = (P, x, r, w, n = 5, rim = [.13, .13, .15]) => {
    const tyre = new THREE.TorusGeometry(r - w * .5, w * .5, 7, 18).translate(x, r, 0); P.push(prep(tyre, [.05, .05, .055], 0, 0, 2));
    P.push(prep(new THREE.TorusGeometry(r - w * 1.02, w * .16, 5, 18).translate(x, r, 0), rim, 0, 0, 3), cyl(.05, .05, w * 1.3, 8, x, r, 0, rim, 0, 0, 'x', Math.PI / 2), cyl(r * .42, r * .42, .012, 12, x, r, w * .42, [.6, .61, .63], 0, 0, 'x', Math.PI / 2));
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; P.push(box(r - w, .028, w * .5, x + Math.cos(a) * (r - w) / 2, r + Math.sin(a) * (r - w) / 2, 0, rim, 0, 0, a)); }
  };
  const mirrors = (P, x, y, z) => { for (const s of [-1, 1]) P.push(cyl(.009, .009, .19, 5, x, y + .08, s * z, T, 0, 0, 'x', s * .35), box(.03, .075, .12, x, y + .18, s * (z + .05), T)); };
  const maker = (P, name, x, y, w, h, color = 0xffffff) => sign(P, word(name, color, { slant: .2 }), h, x, y, w);

  /** Automatic scooter: slim leg shield, pointed face, flat floor and a tail that sweeps up. */
  const scooter = (P, pt = 2, col = [1, 1, 1], name = 'HONDA') => {
    spokes(P, .64, .275, .1); spokes(P, -.6, .275, .11);
    P.push(hull([[-.98, [[.78, .03], [.82, .05], [.85, .03]]], [-.82, [[.68, .09], [.77, .13], [.83, .1]]], [-.5, [[.54, .12], [.66, .175], [.79, .14]]], [-.2, [[.42, .13], [.56, .18], [.74, .13]]], [-.06, [[.34, .12], [.42, .16], [.56, .1]]]], col, pt));
    P.push(hull([[-.52, [[.33, .1], [.44, .13], [.56, .1]]], [-.1, [[.28, .13], [.33, .18], [.38, .15]]], [.34, [[.29, .13], [.33, .18], [.37, .15]]]], T));
    P.push(hull([[.3, [[.26, .14], [.36, .17], [.41, .05]]], [.52, [[.33, .17], [.48, .2], [.56, .05]]], [.72, [[.38, .18], [.55, .21], [.7, .06]]], [.86, [[.4, .17], [.54, .17], [.68, .05]]], [.97, [[.42, .13], [.5, .12], [.57, .04]]]], col, pt, { up: true }));
    P.push(hull([[.34, [[.24, .11], [.29, .11]]], [.92, [[.38, .14], [.43, .14]]]], T, 0, { up: true }));
    P.push(hull([[.36, [[1.0, .1], [1.05, .13], [1.09, .08]]], [.54, [[.97, .13], [1.04, .16], [1.09, .08]]], [.64, [[.97, .06], [1.01, .07], [1.04, .03]]]], col, pt));
    for (const s of [-1, 1]) P.push(box(.05, .07, .13, .655, .8, s * .075, H1, 1, s * .5, -.2), box(.05, .04, .1, .62, .92, s * .12, A3, 3), cyl(.026, .022, .42, 6, .61, .46, s * .075, [.2, .2, .22], 0, 0, 'z', .26));
    P.push(hull([[.4, [[.5, .05], [.54, .06], [.55, .02]]], [.66, [[.55, .06], [.59, .075], [.61, .02]]], [.88, [[.42, .05], [.47, .06], [.5, .02]]]], col, pt));
    P.push(hull([[-.86, [[.82, .09], [.86, .12], [.89, .08]]], [-.5, [[.78, .13], [.83, .155], [.88, .12]]], [-.24, [[.74, .12], [.79, .15], [.82, .11]]], [0, [[.68, .06], [.73, .09], [.76, .05]]]], [.08, .08, .09]));
    P.push(cyl(.02, .02, .62, 6, .42, 1.06, 0, T)); for (const s of [-1, 1]) P.push(cyl(.028, .028, .12, 7, .4, 1.06, s * .29, [.06, .06, .07]), box(.2, .035, .035, -.86, .9, s * .12, T));
    mirrors(P, .44, 1.08, .2);
    P.push(cyl(.06, .05, .4, 9, -.56, .37, .17, [.16, .16, .18], 0, 0, 'z', Math.PI / 2 - .16), box(.24, .1, .02, -.56, .4, .235, [.62, .63, .65], 0, 0, .16), box(.5, .14, .1, -.4, .32, -.13, [.2, .2, .22]));
    P.push(box(.05, .06, .2, -.95, .78, 0, TAIL, 2), box(.02, .13, .2, -.99, .58, 0, [.93, .93, .91], 0, 0, .3), box(.03, .24, .14, -.93, .6, 0, T, 0, 0, .35), box(.02, .1, .2, .71, .6, 0, [.93, .93, .91], 0, 0, .1));
    maker(P, name, -.5, .665, .165, .06);
  };
  // Wide touring scooter with a stepped seat and a tall screen.
  const maxi = P => {
    const col = [1, 1, 1], pt = 2;
    spokes(P, .74, .275, .13); spokes(P, -.68, .275, .15);
    P.push(hull([[-1.06, [[.82, .04], [.87, .07], [.9, .04]]], [-.86, [[.66, .12], [.79, .17], [.88, .13]]], [-.5, [[.5, .15], [.64, .22], [.8, .17]]], [-.14, [[.38, .15], [.52, .21], [.7, .16]]], [.06, [[.34, .14], [.46, .19], [.62, .13]]]], col, pt));
    P.push(hull([[-.2, [[.28, .15], [.4, .2], [.56, .12]]], [.4, [[.28, .16], [.4, .22], [.6, .1]]]], T));
    P.push(hull([[.3, [[.26, .16], [.44, .22], [.54, .06]]], [.56, [[.34, .2], [.6, .24], [.76, .06]]], [.78, [[.4, .2], [.66, .25], [.9, .07]]], [.92, [[.44, .19], [.66, .22], [.84, .08]]], [1.06, [[.46, .15], [.58, .15], [.7, .06]]]], col, pt, { up: true }));
    P.push(hull([[1.0, [[.62, .17], [.66, .17]]], [1.34, [[.46, .13], [.49, .13]]]], GL, 0, { up: true, mid: 1 }));
    for (const s of [-1, 1]) P.push(box(.06, .07, .2, .83, .8, s * .11, H1, 1, 0, -.25), cyl(.03, .026, .44, 6, .69, .48, s * .09, [.24, .24, .26], 0, 0, 'z', .22), cyl(.028, .028, .13, 7, .42, 1.1, s * .33, [.06, .06, .07]));
    P.push(hull([[.5, [[.5, .06], [.55, .08], [.56, .02]]], [.76, [[.56, .07], [.61, .09], [.63, .02]]], [1.0, [[.42, .06], [.47, .07], [.5, .02]]]], T));
    P.push(hull([[-.92, [[.86, .1], [.92, .14], [.95, .09]]], [-.46, [[.8, .16], [.89, .19], [.94, .14]]], [-.4, [[.78, .16], [.83, .19], [.87, .14]]], [-.04, [[.68, .1], [.78, .14], [.81, .08]]]], [.08, .08, .09]), cyl(.02, .02, .7, 6, .45, 1.1, 0, T));
    mirrors(P, .5, 1.12, .26);
    P.push(cyl(.075, .06, .5, 9, -.66, .42, .21, [.16, .16, .18], 0, 0, 'z', Math.PI / 2 - .2), box(.06, .06, .26, -1.04, .85, 0, TAIL, 2), box(.02, .13, .2, -1.04, .62, 0, [.93, .93, .91], 0, 0, .3), box(.03, .26, .16, -.99, .66, 0, T, 0, 0, .35));
    maker(P, 'YAMAHA', -.46, .67, .21, .07);
  };
  // Street sport bike with a tank, exposed engine and a half fairing.
  const sport = P => {
    const col = [1, 1, 1], pt = 2;
    spokes(P, .72, .3, .11); spokes(P, -.66, .3, .15);
    P.push(hull([[-.24, [[.74, .08], [.8, .1], [.86, .06]]], [.0, [[.74, .12], [.88, .17], [.98, .1]]], [.26, [[.76, .13], [.92, .19], [1.04, .1]]], [.46, [[.82, .1], [.94, .13], [1.0, .07]]]], col, pt));
    P.push(hull([[-.96, [[.96, .03], [.99, .05], [1.01, .02]]], [-.62, [[.8, .08], [.88, .12], [.94, .08]]], [-.22, [[.66, .09], [.76, .12], [.82, .08]]]], col, pt), box(.42, .07, .24, -.42, .87, 0, [.08, .08, .09], 0, 0, -.2));
    P.push(hull([[.02, [[.3, .1], [.42, .16], [.56, .15]]], [.34, [[.34, .14], [.56, .21], [.8, .19]]], [.62, [[.58, .15], [.76, .19], [.96, .14]]], [.86, [[.76, .06], [.82, .09], [.88, .05]]]], col, pt));
    P.push(hull([[.96, [[.6, .12], [.68, .1]]], [1.14, [[.42, .1], [.47, .09]]]], GL, 0, { up: true, mid: 1 }));
    P.push(box(.42, .36, .26, .02, .5, 0, [.2, .2, .22]), cyl(.12, .12, .3, 10, -.06, .44, 0, [.5, .5, .52]), box(.62, .06, .07, -.36, .4, -.1, [.26, .26, .28], 0, 0, .1));
    for (const s of [-1, 1]) P.push(cyl(.028, .028, .62, 7, .61, .62, s * .1, [.82, .66, .22], 0, 0, 'z', .36), box(.05, .045, .13, .84, .83, s * .07, H1, 1, 0, .1), cyl(.026, .026, .14, 7, .44, 1.0, s * .28, [.06, .06, .07]));
    P.push(hull([[.5, [[.54, .05], [.6, .07], [.61, .02]]], [.74, [[.6, .06], [.65, .08], [.66, .02]]], [.98, [[.46, .05], [.52, .06], [.54, .02]]]], col, pt), cyl(.018, .018, .56, 6, .46, 1.0, 0, T));
    P.push(cyl(.06, .045, .5, 9, -.52, .5, .19, [.55, .56, .58], 0, 0, 'z', Math.PI / 2 - .36), box(.05, .05, .13, -.95, .96, 0, TAIL, 2), box(.02, .13, .2, -.98, .72, 0, [.93, .93, .91], 0, 0, .3), box(.03, .3, .06, -.93, .82, 0, T, 0, 0, .4));
    mirrors(P, .52, 1.02, .22); maker(P, 'YAMAHA', .3, .6, .215, .08);
  };
  return { cab, heavy, hull, sign, face, scooter, maxi, sport, models: { truck, truckBak, truckDump, boxvan, pikap, semi, trailer, bajaj: () => bajaj(false), bajajOrg: () => bajaj(true) } };
}
