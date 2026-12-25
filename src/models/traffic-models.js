// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildCarBodies } from './car-bodies.js';
import { buildCarriages } from './carriages.js';
import { word } from './marks.js';
import { roadKit } from './road-kit.js';
import { buildExtraVehicleGeometries } from './traffic-models-extra.js';

/**
 * Redesigned Jakarta 3D Vehicle Library 
 *
 * Orientation contract:
 *  +X = forward nose, +Y = up (tire bottom sits at y = 0.0), +Z = right side
 * Shader attributes:
 *  aLight: 0 = surface, 1 = headlight, 2 = brake/taillight, 3 = LED matrix / taxi crown / amber clearance
 *  aPaint: 0 = fixed vertex color (glass, tires, metal, livery, cab), 1 = multiplied by instanceColor
 *  aMatId: 0 = metallic clearcoat paint, 1 = deep tinted glass, 2 = matte rubber tire, 3 = chrome/alloy, 4 = matte ABS trim/bumper, 5 = brushed corrugated aluminum
 */
export function buildVehicleGeometries({ colorize, fillAttr }) {
  /* Shared Jakarta Material Swatches */
  const TJW = [0.95, 0.955, 0.95];
  const TJB = [0.06, 0.25, 0.64];
  const TJS = [0.14, 0.54, 0.86];
  const DK = [0.065, 0.095, 0.135];
  const CHRM = [0.78, 0.80, 0.84];
  const TRIM = [0.10, 0.105, 0.12];
  const BUMP = [0.145, 0.155, 0.175];
  const HEAD = [1.0, 0.96, 0.88];
  const TAIL = [0.90, 0.07, 0.05];
  const AMB = [1.0, 0.62, 0.14];

  const inferMatId = (col, mid) => {
    if (mid >= 0) return mid;
    if (col === DK) return 1;
    if (col === CHRM) return 3;
    if (col === TRIM || col === BUMP) return 4;
    return 0;
  };

  const prep = (raw, col, li = 0, pt = 0, mid = -1) => {
    const g = raw.index ? raw.toNonIndexed() : raw;
    if (g.attributes.uv) g.deleteAttribute('uv');
    if (!g.attributes.normal) g.computeVertexNormals();
    colorize(g, () => col);
    fillAttr(g, 'aLight', 1, [li]);
    fillAttr(g, 'aPaint', 1, [pt]);
    fillAttr(g, 'aMatId', 1, [inferMatId(col, mid)]);
    return g;
  };

  const box = (w, h, d, x, y, z, col, li = 0, pt = 0, rz = 0, rx = 0, mid = -1) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rz) g.rotateZ(rz);
    if (rx) g.rotateX(rx);
    g.translate(x, y, z);
    return prep(g, col, li, pt, mid);
  };

  /* Subdivide long straight segments of a 2D side silhouette so 3D plan-view & wheel-arch sculpting bends smoothly! */
  const subdividePts = (pts, maxSeg = 0.28) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      out.push(a);
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d > maxSeg) {
        const n = Math.min(10, Math.ceil(d / maxSeg));
        for (let k = 1; k < n; k++) {
          const t = k / n;
          out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
      }
    }
    return out;
  };

  /* 3D Automotive Hull Sculptor: plan-view nose/tail corner rounding, hood/roof centerline crowning,
     beltline tumblehome swell, rocker sill tuck-in, and 3D flared wheel-arch shoulders! */
  const sculptBody = (g, opts = {}) => {
    const {
      noseTaper = 0.14, tailTaper = 0.11, endFrac = 0.22,
      crownY = 0.045, swell = 0.04, rockerTuck = 0.05,
      wheelXs = null, wheelR = 0.34, flare = 0.042
    } = opts;
    const p = g.attributes.position;
    let xMin = 1e9, xMax = -1e9, yMin = 1e9, yMax = -1e9, zMax = 0.01;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = Math.abs(p.getZ(i));
      if (x < xMin) xMin = x; if (x > xMax) xMax = x;
      if (y < yMin) yMin = y; if (y > yMax) yMax = y;
      if (z > zMax) zMax = z;
    }
    const xLen = Math.max(0.2, xMax - xMin), yLen = Math.max(0.1, yMax - yMin);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const u = (x - xMin) / xLen;       // 0 at rear -> 1 at front nose
      const v = (y - yMin) / yLen;       // 0 at sill -> 1 at belt/roof
      const z01 = Math.min(1, Math.abs(z) / zMax);
      let zScale = 1.0;
      /* Smooth plan-view corner rounding at front nose & rear bumper */
      if (u > 1 - endFrac && noseTaper > 0) {
        const k = (u - (1 - endFrac)) / endFrac;
        zScale -= noseTaper * k * k;
      } else if (u < endFrac && tailTaper > 0) {
        const k = (endFrac - u) / endFrac;
        zScale -= tailTaper * k * k;
      }
      /* Organic beltline swell & lower rocker sill tuck-in */
      zScale += swell * Math.sin(v * Math.PI) - rockerTuck * (1 - v) * (1 - v);
      /* Sculpted 3D fender flare shoulders arching smoothly above wheel wells */
      if (wheelXs && z01 > 0.65) {
        for (let wi = 0; wi < wheelXs.length; wi++) {
          const dx = x - wheelXs[wi], dy = y - (wheelR + 0.06);
          const dist = Math.hypot(dx, dy);
          if (dist < wheelR * 1.48 && y > wheelR * 0.45) {
            const wK = Math.cos(Math.min(1, dist / (wheelR * 1.48)) * Math.PI * 0.5);
            zScale += flare * wK * wK;
          }
        }
      }
      /* Subtle convex sheet-metal hood & roof crown arch along centerline z=0 */
      const yLift = crownY * v * (1 - z01 * z01);
      p.setXYZ(i, x, y + yLift, z * zScale);
    }
    g.computeVertexNormals();
    return g;
  };

  /* Arched dark ABS fender-flare brows hugging upper wheel openings (SUV, Crossover, Patwal, EV, Van) */
  const addWheelFlares = (parts, xs, yC, r, zSurf, col = TRIM) => {
    for (const x of xs) {
      for (const sd of [-1, 1]) {
        const g = new THREE.TorusGeometry(r + 0.055, 0.038, 6, 10, Math.PI * 1.04);
        g.rotateZ(-0.02);
        g.translate(x, yC, sd * zSurf);
        parts.push(prep(g, col, 0, 0, 4));
      }
    }
  };

  const ext = (pts, depth, bev, col, li = 0, pt = 0, zOff = 0, mid = -1, sculpt = null) => {
    const cleanPts = sculpt ? subdividePts(pts, 0.34) : pts;
    const sh = new THREE.Shape(cleanPts.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(sh, {
      depth,
      bevelEnabled: bev > 0,
      bevelThickness: bev,
      bevelSize: bev,
      bevelSegments: bev > 0 ? 3 : 0,
      curveSegments: 5
    });
    g.translate(0, 0, -depth * 0.5 + zOff);
    if (sculpt) sculptBody(g, sculpt);
    else g.computeVertexNormals();
    return prep(g, col, li, pt, mid);
  };

  const cyl = (rTop, rBot, h, seg, x, y, z, col, li = 0, pt = 0, rotAxis = 'x', rotAng = Math.PI * 0.5, mid = -1) => {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, Math.min(seg, 14));
    if (rotAxis === 'x' && rotAng) g.rotateX(rotAng);
    else if (rotAxis === 'z' && rotAng) g.rotateZ(rotAng);
    g.translate(x, y, z);
    return prep(g, col, li, pt, mid);
  };

  const cap = (r, l, x, y, z, col, li = 0, pt = 0, rz = 0, rx = 0, mid = -1) => {
    const g = new THREE.CapsuleGeometry(r, l, 2, 8);
    if (rz) g.rotateZ(rz);
    if (rx) g.rotateX(rx);
    g.translate(x, y, z);
    return prep(g, col, li, pt, mid);
  };

  const ball = (r, x, y, z, col, li = 0, pt = 0, sx = 1, sy = 1, sz = 1, mid = -1) => {
    const g = new THREE.SphereGeometry(r, 10, 7);
    if (sx !== 1 || sy !== 1 || sz !== 1) g.scale(sx, sy, sz);
    g.translate(x, y, z);
    return prep(g, col, li, pt, mid);
  };

  /* Wheel with recessed wheel-well liner (ABS=4), round 12-seg rubber tire (2), 5-spoke concave alloy rim (3) & dark hub (4) */
  const wheelSet = (parts, xs, zOff, r = 0.32, w = 0.22, archZ = null, rimCol = [0.78, 0.80, 0.84], dual = false) => {
    for (const x of xs) {
      for (const sd of [-1, 1]) {
        if (archZ !== null) {
          parts.push(cyl(r + 0.088, r + 0.088, 0.055, 12, x, r + 0.02, sd * archZ, [0.045, 0.048, 0.055], 0, 0, 'x', Math.PI * 0.5, 4));
        }
        parts.push(cyl(r, r, w, 12, x, r, sd * zOff, [0.045, 0.048, 0.054], 0, 0, 'x', Math.PI * 0.5, 2));
        if (dual) {
          parts.push(cyl(r, r, w * 0.92, 12, x, r, sd * (zOff - w * 1.06), [0.045, 0.048, 0.054], 0, 0, 'x', Math.PI * 0.5, 2));
        }
        /* Dark concave brake barrel + outer machined alloy rim ring + 5 star spokes + center hub */
        const zRim = sd * (zOff + w * 0.5 + 0.006);
        parts.push(cyl(r * 0.64, r * 0.64, 0.022, 12, x, r, zRim, [0.16, 0.17, 0.20], 0, 0, 'x', Math.PI * 0.5, 4));
        const ringG = new THREE.TorusGeometry(r * 0.59, r * 0.07, 6, 12);
        ringG.translate(x, r, sd * (zOff + w * 0.5 + 0.012));
        parts.push(prep(ringG, rimCol, 0, 0, 3));
        for (let sp = 0; sp < 5; sp++) {
          const a = (sp / 5) * Math.PI * 2;
          parts.push(box(r * 0.56, r * 0.11, 0.024, x + Math.cos(a) * r * 0.27, r + Math.sin(a) * r * 0.27, sd * (zOff + w * 0.5 + 0.015), rimCol, 0, 0, a, 0, 3));
        }
        parts.push(cyl(r * 0.19, r * 0.19, 0.032, 8, x, r, sd * (zOff + w * 0.5 + 0.018), [0.22, 0.24, 0.27], 0, 0, 'x', Math.PI * 0.5, 4));
      }
    }
  };

  /* =====================================================================
     5. BUS, BUSR & BUSJOINT — Sculpted Articulated TransJakarta BRT 18 m
        Modeled directly from verified Scania K320IA / Zhongtong / BYD /
        Laksana Cityline 2 photos: curved boomerang A-pillars, raked glass,
        3D exposed panoramic windows + mullions, recessed full-height BRT
        sliding doors, 3D flared wheel arches, full-length aerodynamic roof
        HVAC/EV cowling, elephant-ear mirrors, and dynamic 7-pleat accordion!
     ===================================================================== */
  const buildBusFront = () => {
    const P = [];
    kit.sign(P, word('TRANSJAKARTA', 0x1f4e9e), 0.4, 0.1, 1.32, 1.27);
    /* Sculpted white aerodynamic upper/lower main hull (tailTaper=0 mates flush into busJoint!) */
    P.push(ext([
      [-4.64, 0.56], [4.54, 0.56], [4.76, 0.82], [4.76, 1.38],
      [4.56, 2.94], [4.32, 3.20], [-4.60, 3.22], [-4.66, 3.04]
    ], 2.38, 0.065, TJW, 0, 0, 0, -1, { noseTaper: 0.075, tailTaper: 0.0, crownY: 0.05, swell: 0.015, rockerTuck: 0.02, wheelXs: [3.05, -2.75], wheelR: 0.50 }));
    addWheelFlares(P, [3.05, -2.75], 0.53, 0.52, 1.28);
    /* Lower livery rocker trim + signature curved boomerang front A-pillar frames + smile bumper (aPaint=1) */
    P.push(box(9.26, 0.16, 2.56, -0.06, 0.62, 0, [1, 1, 1], 0, 1));
    P.push(box(0.14, 0.34, 2.38, 4.78, 0.72, 0, [1, 1, 1], 0, 1)); // lower front smile bumper
    for (const sd of [-1, 1]) {
      /* Signature Laksana Cityline / Scania curved boomerang A-pillar sweeping into bumper (proud of 0.065 bevel!) */
      P.push(box(0.22, 1.72, 0.13, 4.69, 2.18, sd * 1.15, [1, 1, 1], 0, 1, 0.13));
      P.push(box(0.24, 0.62, 0.24, 4.76, 1.06, sd * 1.11, [1, 1, 1], 0, 1, -0.06));
    }
    /* Matte charcoal recessed front smile fascia panel (proud of 4.825 beveled nose -> hosts white official TransJakarta logo!) */
    P.push(box(0.10, 0.44, 1.88, 4.81, 1.16, 0, [0.13, 0.14, 0.17], 0, 0, 0, 0, 4));
    P.push(box(0.06, 0.04, 1.56, 4.86, 0.96, 0, CHRM, 0, 0, 0, 0, 3));
    /* Raked panoramic glossy front windshield (aMatId=1, proudly flush OUTSIDE 0.065 hull bevel!) + twin articulated wipers */
    P.push(ext([[4.65, 1.40], [4.84, 1.40], [4.64, 2.96], [4.47, 2.96]], 2.18, 0.0, DK, 0, 0, 0, 1));
    P.push(box(0.08, 0.38, 2.16, 4.68, 2.86, 0, [0.05, 0.06, 0.08], 0, 0, 0.13)); // recessed LED brow housing
    for (const sd of [-1, 1]) {
      P.push(box(0.03, 0.03, 0.78, 4.84, 1.56, sd * 0.42, TRIM, 0, 0, sd * 0.18)); // pantograph wipers
    }
    /* EXPOSED 3D glossy panoramic side windows (aMatId=1, Y=1.76..2.94 -> NEVER buried by lower waist wrap!) */
    P.push(box(8.88, 1.18, 2.57, -0.10, 2.35, 0, DK, 0, 0, 0, 0, 1));
    P.push(box(8.92, 0.06, 2.58, -0.10, 1.75, 0, TRIM)); // lower window beltline rail
    P.push(box(8.92, 0.06, 2.58, -0.10, 2.95, 0, TRIM)); // upper window cant rail
    for (const mx of [-4.25, -2.72, -1.42, -0.08, 1.24, 2.56, 3.12]) {
      for (const sd of [-1, 1]) P.push(box(0.08, 1.20, 0.03, mx, 2.35, sd * 1.292, [0.11, 0.12, 0.15]));
    }
    /* EXPOSED 3D recessed High-Floor BRT Sliding Doors (dx=+3.68 front entry, dx=-3.48 wide BRT twin door)
       leaving an UNBROKEN 5.56m center waist bay [-2.62..+2.94] for HUGE official TransJakarta + JakLingko logo! */
    for (const [dx, dw] of [[3.68, 1.06], [-3.48, 1.44]]) {
      for (const sd of [-1, 1]) {
        P.push(box(dw, 2.18, 0.04, dx, 1.83, sd * 1.292, [0.08, 0.10, 0.14], 0, 0, 0, 0, 1)); // full-height glass door
        P.push(box(0.05, 2.18, 0.05, dx, 1.83, sd * 1.296, TRIM)); // center rubber door seal
        P.push(box(dw + 0.08, 0.06, 0.06, dx, 2.95, sd * 1.296, [0.22, 0.24, 0.28])); // upper sliding track
        P.push(box(dw, 0.08, 0.07, dx, 0.70, sd * 1.300, [0.95, 0.78, 0.12])); // yellow BRT boarding step
      }
    }
    /* Side lower engine/battery maintenance louver grilles */
    for (const lx of [-1.85, -0.75, 0.65, 1.75]) {
      for (const sd of [-1, 1]) P.push(box(0.56, 0.26, 0.02, lx, 0.80, sd * 1.282, [0.24, 0.26, 0.30], 0, 0, 0, 0, 4));
    }
    /* Full-length sculpted aerodynamic roof HVAC & EV battery cowling (smooth beveled crown + colored rails!) */
    P.push(ext([[-4.35, 3.22], [3.65, 3.22], [3.20, 3.54], [-4.05, 3.54]], 2.02, 0.05, [0.94, 0.95, 0.96], 0, 0, 0, 4));
    for (const sd of [-1, 1]) {
      P.push(box(7.80, 0.14, 0.10, -0.35, 3.32, sd * 1.06, [1, 1, 1], 0, 1)); // colored roof fairing accent rail
    }
    P.push(box(1.90, 0.04, 1.36, -2.75, 3.595, 0, [0.22, 0.25, 0.29], 0, 0, 0, 0, 4)); // rear HVAC condenser louver
    for (const fx of [-3.22, -2.28]) P.push(cyl(0.42, 0.42, 0.03, 12, fx, 3.605, 0, [0.14, 0.16, 0.19], 0, 0, 'y', 0, 4)); // twin AC fans
    P.push(box(0.76, 0.07, 0.66, 2.86, 3.58, 0, [0.96, 0.97, 0.98])); // forward roof emergency escape hatch
    P.push(box(0.30, 0.14, 0.07, 3.85, 3.30, 0, TRIM)); // GPS/telemetry shark-fin
    /* Tall sculpted forward-swept "elephant-ear" mirrors (body-colored stalks + wide housings) & triple-pod LED headlamps */
    for (const sd of [-1, 1]) {
      P.push(box(0.56, 0.08, 0.12, 4.78, 2.66, sd * 1.30, [1, 1, 1], 0, 1, -0.18)); // upper swept arm
      P.push(box(0.16, 0.56, 0.14, 5.04, 2.38, sd * 1.42, TRIM)); // tall bus mirror pod
      P.push(box(0.10, 0.14, 0.44, 4.79, 0.92, sd * 0.92, HEAD, 1, 0, -0.12)); // sculpted triple LED headlamp
      P.push(box(0.08, 0.07, 0.24, 4.80, 0.76, sd * 0.98, HEAD, 1)); // lower DRL/fog strip
      P.push(box(0.06, 0.08, 0.16, 4.46, 3.16, sd * 1.06, AMB, 3)); // amber corner roof clearance marker
    }
    /* Rear articulation frame collar (mates seamlessly into dynamic busJoint bellows!) */
    P.push(box(0.14, 2.66, 2.50, -4.64, 1.90, 0, [0.14, 0.15, 0.18], 0, 0, 0, 0, 4));
    wheelSet(P, [3.05, -2.75], 1.12, 0.50, 0.32, 1.28, CHRM);
    return mergeGeometries(P);
  };

  const buildBusRear = () => {
    const P = [];
    kit.sign(P, word('TRANSJAKARTA', 0x1f4e9e), 0.4, -0.05, 1.32, 1.27);
    /* Matching sculpted rear articulated carriage (noseTaper=0 mates flush into busJoint!) */
    P.push(ext([
      [-4.50, 0.56], [4.48, 0.56], [4.52, 0.80], [4.50, 3.22],
      [-4.30, 3.22], [-4.52, 3.00], [-4.54, 0.80]
    ], 2.38, 0.065, TJW, 0, 0, 0, -1, { noseTaper: 0.0, tailTaper: 0.05, crownY: 0.05, swell: 0.015, rockerTuck: 0.02, wheelXs: [-2.45], wheelR: 0.50 }));
    addWheelFlares(P, [-2.45], 0.53, 0.52, 1.28);
    /* Lower colored rocker trim + front articulation frame collar */
    P.push(box(8.98, 0.16, 2.56, 0.0, 0.62, 0, [1, 1, 1], 0, 1));
    P.push(box(0.14, 2.66, 2.50, 4.50, 1.90, 0, [0.14, 0.15, 0.18], 0, 0, 0, 0, 4));
    /* EXPOSED 3D glossy panoramic side windows (aMatId=1) + structural mullions */
    P.push(box(8.48, 1.18, 2.57, 0.08, 2.35, 0, DK, 0, 0, 0, 0, 1));
    P.push(box(8.52, 0.06, 2.58, 0.08, 1.75, 0, TRIM));
    P.push(box(8.52, 0.06, 2.58, 0.08, 2.95, 0, TRIM));
    for (const mx of [-3.55, -2.15, -0.75, 0.65, 2.05]) {
      for (const sd of [-1, 1]) P.push(box(0.08, 1.20, 0.03, mx, 2.35, sd * 1.292, [0.11, 0.12, 0.15]));
    }
    /* EXPOSED 3D recessed Rear BRT Twin Sliding Door (dx=+3.28) leaving UNBROKEN 6.42m rear waist [-4.17..+2.25]! */
    for (const sd of [-1, 1]) {
      P.push(box(1.44, 2.18, 0.04, 3.28, 1.83, sd * 1.292, [0.08, 0.10, 0.14], 0, 0, 0, 0, 1));
      P.push(box(0.05, 2.18, 0.05, 3.28, 1.83, sd * 1.296, TRIM));
      P.push(box(1.52, 0.06, 0.06, 3.28, 2.95, sd * 1.296, [0.22, 0.24, 0.28]));
      P.push(box(1.44, 0.08, 0.07, 3.28, 0.70, sd * 1.300, [0.95, 0.78, 0.12]));
    }
    /* Rear engine cooling side louvers (right rear corner, verified from BYD/Scania photos!) */
    for (let ly = 0.88; ly <= 1.54; ly += 0.13) {
      P.push(box(0.72, 0.045, 0.04, -3.96, ly, 1.285, [0.14, 0.16, 0.20], 0, 0, 0, 0, 4));
      P.push(box(0.72, 0.045, 0.04, -3.96, ly, -1.285, [0.14, 0.16, 0.20], 0, 0, 0, 0, 4));
    }
    /* Full-length aerodynamic rear roof cowling + twin HVAC fans + emergency escape hatch */
    P.push(ext([[-3.95, 3.22], [4.05, 3.22], [3.65, 3.54], [-3.55, 3.54]], 2.00, 0.05, [0.94, 0.95, 0.96], 0, 0, 0, 4));
    for (const sd of [-1, 1]) {
      P.push(box(7.40, 0.14, 0.10, 0.05, 3.32, sd * 1.05, [1, 1, 1], 0, 1));
    }
    P.push(box(1.80, 0.04, 1.34, -2.35, 3.595, 0, [0.22, 0.25, 0.29], 0, 0, 0, 0, 4));
    for (const fx of [-2.78, -1.92]) P.push(cyl(0.40, 0.40, 0.03, 12, fx, 3.605, 0, [0.14, 0.16, 0.19], 0, 0, 'y', 0, 4));
    P.push(box(0.74, 0.07, 0.64, 3.05, 3.58, 0, [0.96, 0.97, 0.98]));
    /* Sculpted rear end: upper LED recess + engine deck + triple-pod taillights on black housings + rear bumper */
    P.push(box(0.08, 0.44, 2.04, -4.58, 2.84, 0, [0.06, 0.07, 0.09]));
    P.push(box(0.10, 0.34, 2.40, -4.59, 0.76, 0, [1, 1, 1], 0, 1)); // colored rear bumper
    for (const sd of [-1, 1]) {
      P.push(box(0.08, 0.48, 0.28, -4.60, 1.16, sd * 1.05, [0.09, 0.10, 0.12])); // black taillight housing
      P.push(box(0.10, 0.38, 0.20, -4.62, 1.18, sd * 1.05, TAIL, 2)); // glowing LED tail cluster
      P.push(box(0.08, 0.12, 0.18, -4.61, 3.08, sd * 1.06, TAIL, 2)); // upper brake marker
    }
    wheelSet(P, [-2.45], 1.10, 0.50, 0.30, 1.28, CHRM, true);
    return mergeGeometries(P);
  };

  /* Dynamic unit-length (X in [-0.5..+0.5]) 7-pleat crowned accordion articulation bellows (busJoint) */
  const buildBusJoint = () => {
    const P = [];
    /* Inner continuous crowned dark EPDM bellows core (flush full height Y=0.58..3.26, Z=±1.21!) */
    P.push(ext([
      [-0.50, 0.58], [0.50, 0.58], [0.50, 3.24], [-0.50, 3.24]
    ], 2.34, 0.03, [0.11, 0.12, 0.14], 0, 0, 0, 4, { noseTaper: 0, tailTaper: 0, crownY: 0.05, swell: 0, rockerTuck: 0 }));
    /* 7 crisp sculpted accordion fold ribs wrapping sides & crowned roof */
    const nPleats = 7;
    for (let i = 0; i < nPleats; i++) {
      const px = -0.44 + (i / (nPleats - 1)) * 0.88;
      P.push(ext([
        [px - 0.036, 0.57], [px + 0.036, 0.57], [px + 0.036, 3.27], [px - 0.036, 3.27]
      ], 2.42, 0.025, [0.21, 0.23, 0.26], 0, 0, 0, 4, { noseTaper: 0, tailTaper: 0, crownY: 0.055, swell: 0, rockerTuck: 0 }));
    }
    /* Circular lower chassis turntable floor drum */
    P.push(cyl(1.10, 1.10, 0.14, 12, 0, 0.58, 0, [0.16, 0.17, 0.20], 0, 0, 'y', 0, 4));
    return mergeGeometries(P);
  };

  const shared = { TJW, TJB, TJS, DK, CHRM, TRIM, BUMP, HEAD, TAIL, AMB, prep, box, ext, cyl, cap, ball, wheelSet };
  const kit = roadKit(shared);
  return {
    bus: buildBusFront(),
    busR: buildBusRear(),
    busJoint: buildBusJoint(),
    ...Object.fromEntries(Object.entries(kit.models).map(([name, build]) => [name, build()])),
    ...buildExtraVehicleGeometries({ ...shared, addWheelFlares, kit }),
    ...buildCarBodies(),
    ...buildCarriages({prep,box,ball,cyl,ext}),
  };
}
