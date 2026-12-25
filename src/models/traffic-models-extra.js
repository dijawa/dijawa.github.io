// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { emblem, word } from './marks.js';

/**
 * Extended Jakarta 3D Vehicle & Diverse Motorcycle-Rider Library
 * Built with shared material grammar (aLight 0..5, aPaint 0..3, aMatId 0..5)
 * Orientation contract: +X = forward nose, +Y = up (tire bottom at y = 0), +Z = right side (-Z = LHT curb side)
 *
 * aLight:
 *   0 = surface
 *   1 = headlight
 *   2 = taillight / brake light
 *   3 = amber LED matrix / beacon / taxi crown
 *   4 = flashing BLUE emergency strobe (Polisi / Ambulance / Damkar)
 *   5 = flashing RED emergency strobe (opposite phase to aLight = 4)
 *
 * aPaint:
 *   0 = fixed vertex color
 *   1 = primary instanceColor (body or rider jacket)
 *   2 = secondary deterministic palette derived in shader from instanceColor (bike body, pillion outfit, tarp)
 *   3 = tertiary deterministic helmet/accent palette derived in shader from instanceColor
 */
export function buildExtraVehicleGeometries(H) {
  const {
    TJW, TJB, TJS, DK, CHRM, TRIM, BUMP, HEAD, TAIL, AMB,
    prep, addWheelFlares, box, ext, cyl, cap, ball, wheelSet, kit
  } = H;
  const { cab, heavy, sign, scooter, maxi, sport } = kit;

  const SKIN = [0.64, 0.45, 0.32];
  const JEAN = [0.14, 0.17, 0.24];
  const SHOE = [0.09, 0.09, 0.10];
  const ALUM = [0.80, 0.82, 0.85];
  const STR_BLU = [0.12, 0.56, 1.0];
  const STR_RED = [1.0, 0.10, 0.10];

  /* Shared helper: build realistic anatomical motorcycle rider (with optional pillion passenger or forward sport tuck!) */
  const addRider = (P, opts = {}) => {
    const {
      x = -0.14, ySeat = 0.80, lean = -0.18,
      jacketPt = 1, jacketCol = [1, 1, 1],
      helmetPt = 3, helmetCol = [1, 1, 1],
      isSport = false, hasBackpack = false, isPillion = false,
      gripX = 0.36, gripY = 1.02, gripZ = 0.28,
      footX = 0.14, footY = 0.34, footZ = 0.21
    } = opts;

    const torsoH = isSport ? 0.38 : 0.42;
    const torsoY = ySeat + (isSport ? 0.32 : 0.37);
    const torsoX = x + (isSport ? 0.10 : isPillion ? 0.02 : -0.02);
    const headX = torsoX + Math.sin(-lean) * 0.26 + (isSport ? 0.08 : 0.02);
    const headY = torsoY + (isSport ? 0.30 : 0.39);

    /* Hips & seated thighs + lower legs + shoes */
    P.push(box(0.24, 0.14, 0.32, x, ySeat + 0.06, 0, JEAN, 0, 0, 0, 0, 4));
    for (const sd of [-1, 1]) {
      const kneeX = isSport ? x + 0.24 : isPillion ? x + 0.20 : x + 0.28;
      const kneeY = isSport ? ySeat - 0.08 : ySeat - 0.05;
      const hipZ = sd * 0.13, kneeZ = sd * (isPillion ? 0.19 : 0.17);
      /* Thigh */
      const tdx = kneeX - x, tdy = kneeY - (ySeat + 0.04);
      P.push(cap(0.068, Math.max(0.14, Math.hypot(tdx, tdy) - 0.10), (x + kneeX) * 0.5, (ySeat + 0.04 + kneeY) * 0.5, (hipZ + kneeZ) * 0.5, JEAN, 0, 0, Math.atan2(tdy, tdx) - Math.PI * 0.5, 0, 4));
      /* Shin */
      const sdx = footX - kneeX, sdy = footY - kneeY;
      P.push(cap(0.054, Math.max(0.16, Math.hypot(sdx, sdy) - 0.08), (kneeX + footX) * 0.5, (kneeY + footY) * 0.5, (kneeZ + sd * footZ) * 0.5, JEAN, 0, 0, Math.atan2(sdy, sdx) - Math.PI * 0.5, 0, 4));
      /* Shoe */
      P.push(box(0.18, 0.08, 0.095, footX + 0.04, footY - 0.02, sd * footZ, SHOE, 0, 0, 0, 0, 4));
    }

    /* Sculpted torso / jacket */
    P.push(cap(0.155, torsoH * 0.58, torsoX, torsoY, 0, jacketCol, 0, jacketPt, lean, 0, 4));
    P.push(box(0.22, 0.14, 0.38, torsoX + 0.02, torsoY + 0.14, 0, jacketCol, 0, jacketPt, lean, 0, 4)); // shoulders

    /* Arms reaching handlebars (driver) or holding driver's waist/grab rail (pillion) */
    for (const sd of [-1, 1]) {
      const shX = torsoX + 0.02, shY = torsoY + 0.14, shZ = sd * 0.19;
      const hx = isPillion ? x + 0.24 : gripX;
      const hy = isPillion ? ySeat + 0.22 : gripY;
      const hz = isPillion ? sd * 0.17 : sd * gripZ;
      const adx = hx - shX, ady = hy - shY;
      P.push(cap(0.048, Math.max(0.18, Math.hypot(adx, ady) - 0.08), (shX + hx) * 0.5, (shY + hy) * 0.5, (shZ + hz) * 0.5, jacketCol, 0, jacketPt, Math.atan2(ady, adx) - Math.PI * 0.5, 0, 4));
      /* Gloved/skin hand */
      P.push(ball(0.042, hx, hy, hz, isSport ? TRIM : SKIN, 0, 0, 1, 1, 1, 4));
    }

    /* Neck & sculpted motorcycle helmet with glossy dark visor */
    P.push(cyl(0.052, 0.058, 0.09, 6, headX - 0.01, headY - 0.13, 0, SKIN, 0, 0, 'y', 0, 4));
    P.push(ball(0.152, headX, headY, 0, helmetCol, 0, helmetPt, isSport ? 1.16 : 1.06, 1.02, 0.96, 0));
    /* Glossy tinted helmet visor facing forward (+X) */
    P.push(ball(0.13, headX + 0.042, headY + 0.004, 0, DK, 0, 0, 1, 0.52, 0.99, 1));
    if (isSport) {
      /* Aero helmet spoiler fin */
      P.push(box(0.10, 0.05, 0.16, headX - 0.13, headY + 0.04, 0, TRIM, 0, 0, 0.25, 0, 4));
    }

    /* Optional commuter backpack */
    if (hasBackpack) {
      P.push(box(0.16, 0.32, 0.27, torsoX - 0.19, torsoY + 0.02, 0, [0.13, 0.14, 0.17], 0, 0, lean, 0, 4));
    }
  };

  /* 2. TRUK MOLEN BETON / CONCRETE MIXER (truckMixer) */
  const buildTruckMixer = () => {
    const P = [];
    const DRUM_W = [0.94, 0.95, 0.96];
    heavy(P, [1, 1, 1], 1);
    /* Front & rear heavy steel mixer cradle pedestals */
    P.push(box(0.54, 1.35, 1.72, 1.05, 1.62, 0, TRIM));
    P.push(box(0.62, 1.68, 1.88, -3.26, 1.78, 0, TRIM));
    /* Sculpted inclined pear-shaped concrete mixer drum via 16-seg LatheGeometry + hydraulic planetary gearbox + spiral ribs! */
    const V2 = (r, y) => new THREE.Vector2(r, y);
    const drumPts = [
      V2(0.02, -2.50), V2(0.58, -2.42), V2(1.06, -1.55), V2(1.18, -0.45),
      V2(1.14, 0.65), V2(0.86, 1.65), V2(0.56, 2.40), V2(0.46, 2.52)
    ];
    const drumG = new THREE.LatheGeometry(drumPts, 16);
    drumG.rotateZ(Math.PI * 0.5 - 0.26);
    drumG.translate(-1.08, 2.34, 0);
    P.push(prep(drumG, DRUM_W, 0, 0, 0));
    /* Planetary hydraulic drum drive gearbox on front pedestal */
    P.push(cyl(0.36, 0.42, 0.56, 10, 1.12, 1.88, 0, [0.18, 0.20, 0.24], 0, 0, 'z', Math.PI * 0.5 - 0.26, 4));
    /* Painted fleet identity band + twin machined roller track rings + rear steel access ladder */
    const bandG = new THREE.CylinderGeometry(1.195, 1.205, 0.88, 16);
    bandG.rotateZ(Math.PI * 0.5 - 0.26);
    bandG.translate(-0.78, 2.26, 0);
    P.push(prep(bandG, [1, 1, 1], 0, 1, 0));
    for (const [rx, ry, rr] of [[-2.14, 2.64, 1.12], [0.22, 2.00, 1.14]]) {
      const ringG = new THREE.CylinderGeometry(rr, rr, 0.14, 16);
      ringG.rotateZ(Math.PI * 0.5 - 0.26);
      ringG.translate(rx, ry, 0);
      P.push(prep(ringG, CHRM, 0, 0, 3));
    }
    /* Side wash-water tank + rear charging hopper + folding discharge chute + rear operator ladder */
    P.push(cyl(0.28, 0.28, 0.96, 12, 1.02, 2.48, 0, [0.76, 0.78, 0.82], 0, 0, 'x', Math.PI * 0.5, 5));
    P.push(box(0.68, 0.64, 0.94, -3.56, 3.06, 0, TRIM));
    P.push(box(1.15, 0.22, 0.42, -3.88, 1.72, 0, ALUM, 0, 0, 0.42, 0, 5));
    for (const lz of [0.56, 0.84]) P.push(cyl(0.022, 0.022, 2.15, 6, -3.68, 2.02, lz, CHRM, 0, 0, 'y', 0, 3));
    return mergeGeometries(P);
  };

  /* 3. TRUK TANGKI BBM PERTAMINA / AIR (truckTank) */
  const buildTruckTank = () => {
    const P = [];
    const PERT_RED = [0.84, 0.08, 0.10];
    const PERT_WHT = [0.96, 0.96, 0.97];
    const PERT_BLU = [0.06, 0.34, 0.74];
    heavy(P, PERT_RED);
    /* Smooth 16-sided elliptical pressurized fuel tank + welded reinforcing hoop rings + dished end domes + rear access ladder */
    const tankBody = new THREE.CylinderGeometry(1.06, 1.06, 5.15, 16);
    tankBody.rotateZ(Math.PI * 0.5);
    tankBody.scale(1, 0.86, 1.08);
    tankBody.translate(-1.26, 2.08, 0);
    P.push(prep(tankBody, PERT_WHT, 0, 0, 0));
    const redBand = new THREE.CylinderGeometry(1.072, 1.072, 1.65, 16);
    redBand.rotateZ(Math.PI * 0.5);
    redBand.scale(1, 0.86, 1.08);
    redBand.translate(-2.98, 2.08, 0);
    P.push(prep(redBand, PERT_RED, 0, 0, 0));
    const bluBand = new THREE.CylinderGeometry(1.076, 1.076, 0.42, 16);
    bluBand.rotateZ(Math.PI * 0.5);
    bluBand.scale(1, 0.86, 1.08);
    bluBand.translate(-1.96, 2.08, 0);
    P.push(prep(bluBand, PERT_BLU, 0, 0, 0));
    /* Welded structural tank cradle saddles + circumferential reinforcing hoop bands */
    for (const hx of [-3.4, -1.8, -0.2, 1.0]) {
      const hoop = new THREE.CylinderGeometry(1.084, 1.084, 0.08, 16);
      hoop.rotateZ(Math.PI * 0.5); hoop.scale(1, 0.86, 1.08); hoop.translate(hx, 2.08, 0);
      P.push(prep(hoop, ALUM, 0, 0, 5));
      P.push(box(0.18, 0.42, 1.56, hx, 1.08, 0, TRIM));
    }
    for (const ex of [-3.84, 1.32]) {
      P.push(ball(1.02, ex, 2.08, 0, ex < 0 ? PERT_RED : PERT_WHT, 0, 0, 0.36, 0.86, 1.08, 0));
    }
    /* Top safety walkway catwalk + 3 circular manhole domes + side bottom-loading manifold cabinet + rear ladder */
    P.push(box(4.85, 0.08, 0.76, -1.26, 3.04, 0, ALUM, 0, 0, 0, 0, 5));
    for (const mx of [-2.85, -1.26, 0.32]) {
      P.push(cyl(0.24, 0.24, 0.18, 12, mx, 3.12, 0, TRIM, 0, 0, 'y', 0, 4));
      P.push(cyl(0.18, 0.18, 0.06, 10, mx, 3.22, 0, CHRM, 0, 0, 'y', 0, 3));
    }
    for (const sd of [-1, 1]) {
      P.push(box(4.80, 0.055, 0.05, -1.26, 3.22, sd * 0.42, CHRM, 0, 0, 0, 0, 3));
      for (const px of [-3.5, -1.26, 0.98]) P.push(cyl(0.02, 0.02, 0.20, 6, px, 3.12, sd * 0.42, CHRM, 0, 0, 'y', 0, 3));
      P.push(cyl(0.11, 0.11, 4.45, 10, -1.24, 1.24, sd * 1.08, ALUM, 0, 0, 'z', Math.PI * 0.5, 5));
    }
    P.push(box(1.18, 0.56, 0.38, -0.45, 1.18, -0.96, [0.16, 0.18, 0.22])); // bottom-loading valve box
    for (const lz of [-0.22, 0.22]) P.push(cyl(0.022, 0.022, 2.18, 6, -4.20, 2.00, lz, CHRM, 0, 0, 'y', 0, 3)); // rear ladder
    sign(P, emblem('pertamina'), 0.5, 1.35, 2.08, 1.16);
    sign(P, word('PERTAMINA', 0x1c4f9c), 0.3, -0.1, 2.08, 1.16);
    P.push(box(0.14, 0.2, 2.18, -4.06, 0.5, 0, PERT_RED));
    return mergeGeometries(P);
  };

  /* 5. TRUK SAMPAH PEMPROV DKI ORANYE (truckSampah) */
  const buildTruckSampah = () => {
    const P = [];
    const DKI_ORG = [0.95, 0.40, 0.12];
    const DKI_WHT = [0.95, 0.95, 0.94];
    heavy(P, DKI_ORG);
    /* Ribbed municipal compactor body in unmistakable Pemprov DKI Orange + white stripe */
    P.push(box(4.25, 1.98, 2.30, -0.58, 2.02, 0, DKI_ORG, 0, 0, 0, 0, 0));
    P.push(box(4.28, 0.34, 2.34, -0.58, 2.06, 0, DKI_WHT, 0, 0, 0, 0, 0));
    for (const rx of [-2.40, -1.20, 0.0, 1.20]) {
      P.push(box(0.12, 1.92, 2.36, rx, 2.02, 0, [0.78, 0.32, 0.09], 0, 0, 0, 0, 4));
    }
    /* Signature angled rear hydraulic compactor hopper tailgate + twin external lift cylinders + worker grab handles & steps */
    P.push(ext([
      [-3.98, 1.02], [-2.70, 1.02], [-2.70, 3.02], [-3.44, 2.98], [-4.06, 1.92]
    ], 2.24, 0.04, DKI_ORG, 0, 0, 0, 0));
    for (const sd of [-1, 1]) {
      P.push(cyl(0.065, 0.065, 1.38, 8, -2.74, 2.38, sd * 1.20, CHRM, 0, 0, 'z', 0.52, 3)); // hydraulic tailgate lift ram
      P.push(cyl(0.025, 0.025, 0.92, 6, -4.06, 1.56, sd * 1.04, CHRM, 0, 0, 'y', 0, 3)); // worker rear grab rail
    }
    P.push(box(0.28, 0.08, 2.10, -4.10, 0.58, 0, ALUM, 0, 0, 0, 0, 5));
    sign(P, word('DLH DKI JAKARTA', 0x1f6b3a), 0.24, -0.58, 2.06, 1.275);
    /* Glowing amber municipal warning beacon on cab roof */
    P.push(box(0.24, 0.16, 0.62, 2.86, 2.74, 0, AMB, 3));
    return mergeGeometries(P);
  };

  /* 6. MOBIL PEMADAM KEBAKARAN DAMKAR GULKARMAT DKI JAKARTA 112 (truckFire — SCULPTED NON-BRICK!) */
  const buildTruckFire = () => {
    const P = [];
    const FIRE_RED = [0.80, 0.07, 0.09];
    const FIRE_WHT = [0.97, 0.97, 0.97];
    const BRASS = [0.85, 0.68, 0.22];
    /* Heavy ladder chassis + front bumper w/ recessed fog lights & tow hooks */
    P.push(box(7.50, 0.26, 1.04, -0.30, 0.84, 0, TRIM));
    cab(P, 3.92, { col: FIRE_RED, w: 1.16, top: 2.9, low: 0.62, long: 1.7, crew: 1.3, maker: 'isuzu', visor: false, bumper: [0.9, 0.9, 0.9] });
    sign(P, word('DAMKAR', 0xffffff), 0.24, 1.9, 1.32, 1.17);
    sign(P, word('113', 0xffffff), 0.3, -1.86, 2.62, 1.2);
    /* 2) CENTRAL PUMP CONTROL CONSOLE BAY (visible architectural gap between cab and hose apparatus!) */
    P.push(box(0.58, 1.76, 2.12, 0.50, 1.82, 0, [0.16, 0.18, 0.21], 0, 0, 0, 0, 4));
    for (const sd of [-1, 1]) {
      P.push(box(0.46, 0.94, 0.06, 0.50, 1.76, sd * 1.08, ALUM, 0, 0, 0, 0, 5)); // stainless pump control panel
      for (const py of [1.44, 1.66]) P.push(cyl(0.08, 0.08, 0.14, 8, 0.50, py, sd * 1.14, BRASS, 0, 0, 'x', Math.PI * 0.5, 3)); // brass hose discharge couplings!
    }
    /* 3) SCULPTED REAR APPARATUS BODY w/ Recessed 3D Brushed-Aluminum Roller Shutter Bays & Structural Framing! */
    P.push(ext([
      [-4.04, 0.94], [0.22, 0.94], [0.22, 2.94], [-3.88, 2.94], [-4.06, 2.78]
    ], 2.26, 0.05, FIRE_RED, 0, 0, 0, -1, { noseTaper: 0, tailTaper: 0.04, crownY: 0.03, swell: 0.015 }));
    for (const lx of [-3.22, -1.86, -0.50]) {
      /* Recessed roller shutter pockets + horizontal aluminum slat ribs + lower pull bar */
      P.push(box(1.06, 1.24, 2.37, lx, 1.76, 0, ALUM, 0, 0, 0, 0, 5));
      for (let sy = 1.28; sy <= 2.26; sy += 0.16) P.push(box(1.02, 0.025, 2.39, lx, sy, 0, [0.58, 0.60, 0.64], 0, 0, 0, 0, 5));
      P.push(box(0.84, 0.045, 2.40, lx, 1.22, 0, CHRM, 0, 0, 0, 0, 3));
    }
    /* 4) ARTICULATED ROOFTOP WATER-CANNON MONITOR TURRET + GANTRY EXTENSION LADDER! */
    P.push(cyl(0.18, 0.24, 0.34, 10, -0.45, 3.14, 0, FIRE_RED, 0, 0, 'y', 0, 0)); // turret riser
    P.push(cyl(0.11, 0.11, 0.56, 10, -0.22, 3.36, 0, BRASS, 0, 0, 'z', Math.PI * 0.5 - 0.32, 3)); // swivel water cannon nozzle!
    for (const gx of [-3.40, -1.20, 0.05]) P.push(box(0.12, 0.22, 0.96, gx, 3.04, 0.32, TRIM)); // ladder gantry cradles
    for (const lz of [-0.04, 0.68]) P.push(box(5.10, 0.12, 0.07, -1.60, 3.16, lz, ALUM, 0, 0, 0, 0, 5));
    for (let rx = -3.95; rx <= 0.75; rx += 0.52) P.push(box(0.05, 0.05, 0.72, rx, 3.16, 0.32, CHRM, 0, 0, 0, 0, 3));
    /* Flashing BLUE + RED roof emergency lightbar on brackets + front grille strobes! */
    P.push(box(0.28, 0.07, 1.56, 3.18, 3.00, 0, TRIM));
    P.push(box(0.24, 0.18, 0.56, 3.18, 3.12, -0.44, STR_RED, 5));
    P.push(box(0.24, 0.18, 0.56, 3.18, 3.12, 0.44, STR_BLU, 4));
    for (const sd of [-1, 1]) {
      P.push(box(0.10, 0.24, 0.40, -4.08, 0.92, sd * 0.88, TAIL, 2));
    }
    wheelSet(P, [2.78], 1.02, 0.47, 0.28, null, CHRM, false);
    wheelSet(P, [-1.52, -2.72], 1.02, 0.47, 0.26, null, CHRM, true);
    return mergeGeometries(P);
  };

  /* =====================================================================
     D. NEW 11.6m BUSES (Physics Class `coach`: front 5.8, rear 5.8)
        1) Bus Tingkat Wisata Jakarta Explorer (Double-Decker 4.15m!)
        2) Bus Pariwisata / AKAP Jetbus SHD (Double-Glass Super High Decker!)
        3) Single-Deck TransJakarta Metrotrans / Bus Listrik / Damri!
     ===================================================================== */
  const buildBusDouble = () => {
    const P = [];
    /* Iconic 4.15m-tall Jakarta Explorer Double-Decker Sightseeing Bus (BW1/BW2/BW4)! */
    P.push(box(11.30, 0.24, 2.40, 0, 0.42, 0, BUMP));
    /* Lower deck sculpted aerodynamic double-decker hull */
    P.push(ext([
      [-5.68, 0.44], [5.58, 0.44], [5.72, 0.72], [5.68, 2.28], [-5.68, 2.28]
    ], 2.42, 0.06, [1, 1, 1], 0, 1, 0, -1, { noseTaper: 0.06, tailTaper: 0.04, crownY: 0.02, swell: 0.015 }));
    /* Upper deck: white panoramic forward cabin + open-air rear terrace viewing deck! */
    P.push(ext([
      [-5.68, 2.22], [5.66, 2.22], [5.52, 3.96], [5.24, 4.12],
      [-0.50, 4.12], [-0.56, 3.16], [-5.68, 3.16]
    ], 2.40, 0.06, TJW, 0, 0, 0, -1, { noseTaper: 0.06, tailTaper: 0.04, crownY: 0.05, swell: 0.015 }));
    /* Beveled aerodynamic roof AC pod on forward covered deck */
    P.push(ext([[0.35, 4.14], [3.85, 4.14], [3.50, 4.38], [0.70, 4.38]], 1.66, 0.04, [0.84, 0.86, 0.88], 0, 0, 0, 4));
    /* Upper deck open-top rear viewing railing + colorful tour passenger seats visible! */
    for (const sd of [-1, 1]) {
      P.push(box(5.10, 0.07, 0.07, -3.12, 3.44, sd * 1.18, CHRM, 0, 0, 0, 0, 3));
      P.push(box(5.05, 0.42, 0.06, -3.12, 3.18, sd * 1.18, DK, 0, 0, 0, 0, 1)); // tinted wind guard
    }
    for (let sx = -5.1; sx <= -1.2; sx += 0.92) {
      for (const sd of [-1, 1]) {
        /* Contoured 2-part open-top sightseeing bench (base cushion + angled reclined backrest + chrome grab bar) */
        P.push(box(0.42, 0.14, 0.74, sx + 0.08, 2.74, sd * 0.66, [0.16, 0.18, 0.22], 0, 0, 0, 0, 4));
        P.push(box(0.12, 0.56, 0.72, sx - 0.12, 3.06, sd * 0.66, [1, 1, 1], 0, 1, 0.18, 0, 4));
        P.push(cyl(0.018, 0.018, 0.72, 6, sx - 0.17, 3.35, sd * 0.66, CHRM, 0, 0, 'x', Math.PI * 0.5, 3));
      }
    }
    /* Crisp wraparound lower & upper panoramic glass bands (proud of sculpted swell!) */
    P.push(box(10.65, 0.86, 2.60, 0.08, 1.62, 0, DK, 0, 0, 0, 0, 1));
    P.push(box(5.96, 1.02, 2.58, 2.58, 3.24, 0, DK, 0, 0, 0, 0, 1));
    P.push(box(0.10, 1.12, 2.26, 5.76, 1.6, 0, DK, 0, 0, 0, 0, 1));
    sign(P, word('JAKARTA EXPLORER', 0xf2f3f4), 0.34, 2.5, 3.2, 1.29);
    P.push(box(0.10, 1.2, 2.2, 5.69, 3.2, 0, DK, 0, 0, 0.08, 0, 1));
    P.push(box(0.08, 0.24, 1.58, 5.78, 2.36, 0, AMB, 3));
    for (const sd of [-1, 1]) {
      P.push(box(0.12, 0.20, 0.42, 5.74, 0.78, sd * 0.86, HEAD, 1));
      P.push(box(0.10, 0.34, 0.32, -5.74, 1.04, sd * 0.92, TAIL, 2));
      P.push(box(0.24, 0.34, 0.10, 5.84, 2.08, sd * 1.24, TRIM)); // stalk mirrors
    }
    wheelSet(P, [3.65], 1.08, 0.48, 0.28, 1.14, CHRM, false);
    wheelSet(P, [-2.55, -3.80], 1.08, 0.48, 0.26, 1.14, CHRM, true);
    return mergeGeometries(P);
  };

  const buildBusCoach = () => {
    const P = [];
    /* Indonesian Karoseri Jetbus SHD (Super High Decker 3.76m) Pariwisata / AKAP! */
    P.push(box(11.30, 0.22, 2.40, 0, 0.44, 0, BUMP));
    P.push(ext([
      [-5.66, 0.48], [5.52, 0.48], [5.72, 0.82], [5.64, 2.38],
      [5.38, 3.54], [5.08, 3.66], [-5.46, 3.66], [-5.68, 3.44]
    ], 2.40, 0.08, [1, 1, 1], 0, 1, 0, -1, { noseTaper: 0.07, tailTaper: 0.04, crownY: 0.05, swell: 0.02 }));
    /* White upper crown + signature Jetbus SHD double-glass windshield & chrome "selendang" side boomerang! */
    P.push(box(10.82, 1.14, 2.62, -0.06, 2.74, 0, DK, 0, 0, 0, 0, 1));
    P.push(ext([[5.5, 1.36], [5.83, 1.36], [5.77, 2.5], [5.4, 2.5]], 2.2, 0.0, DK, 0, 0, 0, 1), ext([[5.4, 2.64], [5.76, 2.64], [5.57, 3.46], [5.2, 3.46]], 2.2, 0.0, DK, 0, 0, 0, 1));
    sign(P, word('PARIWISATA', 0xf2f3f4, { slant: 0.15 }), 0.42, -1.4, 2.72, 1.31);
    /* Iconic Jetbus horizontal front windshield brow ("bando") splitting upper & lower glass */
    P.push(box(0.2, 0.14, 2.3, 5.72, 2.57, 0, [1, 1, 1], 0, 1));
    P.push(box(0.05, 0.18, 1.3, 5.75, 2.76, 0, AMB, 3, 0, 0.2)); // glowing front LED PO board
    /* Chrome "selendang" side trim & lower luggage compartment door seams */
    for (const sd of [-1, 1]) {
      P.push(box(2.20, 0.14, 0.06, 3.95, 2.56, sd * 1.315, CHRM, 0, 0, -0.34, 0, 3));
      P.push(box(5.40, 0.05, 0.05, 0.20, 1.54, sd * 1.315, CHRM, 0, 0, 0, 0, 3));
      P.push(box(0.14, 0.22, 0.46, 5.74, 0.86, sd * 0.86, HEAD, 1));
      P.push(box(0.10, 0.36, 0.38, -5.74, 1.18, sd * 0.88, TAIL, 2));
      P.push(box(0.26, 0.34, 0.10, 5.84, 2.20, sd * 1.24, TRIM));
    }
    /* Streamlined beveled SHD rooftop AC condenser pod */
    P.push(ext([[-2.2, 3.68], [2.4, 3.68], [1.95, 3.98], [-1.75, 3.98]], 1.66, 0.04, TJW, 0, 0, 0, 4));
    wheelSet(P, [3.62], 1.08, 0.49, 0.28, 1.14, CHRM, false);
    wheelSet(P, [-2.70, -3.92], 1.08, 0.49, 0.26, 1.14, CHRM, true);
    return mergeGeometries(P);
  };

  const buildBusSingle = () => {
    const P = [];
    /* 11.6m Modern Low-Floor Single-Deck City Bus (Metrotrans / Bus Listrik BYD / Damri Bandara) */
    P.push(box(11.35, 0.18, 2.40, 0, 0.36, 0, BUMP));
    P.push(ext([
      [-5.68, 0.38], [5.58, 0.38], [5.74, 0.72], [5.66, 2.86],
      [5.44, 3.16], [-5.50, 3.16], [-5.70, 2.94]
    ], 2.40, 0.06, TJW, 0, 0, 0, -1, { noseTaper: 0.07, tailTaper: 0.04, crownY: 0.05, swell: 0.02 }));
    /* Painted lower livery skirt (Metrotrans orange/blue, Bus Listrik EV teal/blue, Damri navy) */
    P.push(box(11.38, 0.72, 2.58, -0.02, 0.92, 0, [1, 1, 1], 0, 1));
    /* Sleek wraparound dark panoramic glass + front raked windshield + LED route matrix */
    P.push(box(10.88, 1.14, 2.59, -0.02, 2.26, 0, DK, 0, 0, 0, 0, 1));
    P.push(box(0.10, 1.38, 2.26, 5.75, 2.02, 0, DK, 0, 0, 0.04, 0, 1));
    sign(P, word('TRANSJAKARTA', 0xf4f5f6), 0.36, 0.2, 0.96, 1.295);
    P.push(box(0.08, 0.2, 1.72, 5.75, 2.84, 0, AMB, 3));
    /* Electric Bus / Metrotrans streamlined beveled rooftop battery & HVAC shroud */
    P.push(ext([[-3.85, 3.18], [3.55, 3.18], [3.15, 3.46], [-3.45, 3.46]], 1.86, 0.04, [0.90, 0.92, 0.94], 0, 0, 0, 4));
    P.push(box(6.90, 0.07, 1.94, -0.15, 3.24, 0, [1, 1, 1], 0, 1));
    for (const sd of [-1, 1]) {
      P.push(box(0.12, 0.20, 0.42, 5.76, 0.78, sd * 0.86, HEAD, 1));
      P.push(box(0.10, 0.34, 0.34, -5.74, 1.06, sd * 0.90, TAIL, 2));
      P.push(box(0.24, 0.32, 0.10, 5.84, 1.98, sd * 1.24, TRIM));
    }
    wheelSet(P, [3.60, -3.15], 1.08, 0.48, 0.28, 1.14, CHRM, false);
    return mergeGeometries(P);
  };

  /* =====================================================================
     E. 5 NEW MOTORCYCLE + DIVERSE JAKARTA RIDER SUBTYPES
     ===================================================================== */

  /* 1. OJOL DELIVERY (motoOjol): Green/Orange Jacket + Matching Brand Helmet + Rear Insulated Delivery Box! */
  const buildMotoOjol = () => {
    const P = [];
    scooter(P);
    /* Handlebar smartphone GPS mount */
    P.push(box(0.04, 0.14, 0.08, 0.48, 1.15, -0.08, TRIM, 0, 0, -0.25));
    /* Rider in matching brand jacket + brand helmet (both aPaint = 1 -> Gojek/Grab green or ShopeeFood orange!) */
    addRider(P, { x: -0.06, ySeat: 0.80, lean: -0.14, jacketPt: 1, helmetPt: 1, hasBackpack: false });
    /* Large insulated food/express thermal delivery box mounted on rear rack */
    P.push(box(0.46, 0.46, 0.48, -0.64, 1.08, 0, [1, 1, 1], 0, 1, 0, 0, 4));
    P.push(box(0.48, 0.08, 0.50, -0.64, 1.32, 0, TRIM, 0, 0, 0, 0, 4)); // insulated lid rim
    P.push(box(0.49, 0.06, 0.51, -0.64, 1.08, 0, [0.95, 0.96, 0.96], 0, 0, 0, 0, 4)); // reflective band
    return mergeGeometries(P);
  };

  const buildMotoParked = () => { const P = []; scooter(P); return mergeGeometries(P); };
  const buildMoto = () => { const P = []; scooter(P); addRider(P, { x: -0.1, ySeat: 0.8, lean: -0.1, footX: 0.2, footY: 0.42, hasBackpack: true }); return mergeGeometries(P); };

  /* 2. MOTOR BONCENGAN 2 ORANG (motoPillion): Driver + Pillion Passenger w/ Contrasting Outfits! */
  const buildMotoPillion = () => {
    const P = [];
    scooter(P, 0, [0.16, 0.17, 0.20]);
    /* Driver slightly forward (jacket = aPaint 1, helmet = aPaint 3) */
    addRider(P, { x: 0.02, ySeat: 0.80, lean: -0.14, jacketPt: 1, helmetPt: 3, footX: 0.24, footY: 0.34 });
    /* Pillion passenger sitting behind! (outfit = aPaint 2 contrasting color, helmet = fixed clean light/dark or aPaint 3) */
    addRider(P, {
      x: -0.44, ySeat: 0.84, lean: -0.06,
      jacketPt: 2, helmetPt: 0, helmetCol: [0.88, 0.88, 0.90],
      isPillion: true, footX: -0.24, footY: 0.36, footZ: 0.24
    });
    return mergeGeometries(P);
  };

  // Motor bebek: narrow wheels, raised spine, exposed engine and chain guard.
  const buildBebek = () => {
    const P = [], body = [1,1,1];
    for (const x of [-.62,.64]) {
      P.push(cyl(.31,.31,.09,12,x,.31,0,TRIM), cyl(.23,.23,.10,12,x,.31,0,CHRM),
        cyl(.18,.18,.11,12,x,.31,0,BUMP));
      for (let i=0;i<4;i++) P.push(box(.42,.017,.12,x,.31,0,CHRM,0,0,i*Math.PI/4));
    }
    P.push(ext([[-.93,.77],[-.4,.57],[.13,.43],[.54,.79],[.51,.99],[.1,.62],[-.08,.73],[-.85,.85]],.27,.02,body,0,2),
      box(.86,.11,.29,-.38,.8,0,TRIM,0,0,-.1), box(.72,.085,.08,-.31,.32,-.09,TRIM),
      cyl(.14,.14,.32,10,-.05,.43,0,ALUM),box(.62,.10,.10,-.45,.36,.18,CHRM,0,0,-.18),
      box(.42,.07,.14,.64,.64,0,body,0,2),box(.18,.15,.33,.49,1.02,0,body,0,2),
      box(.05,.11,.23,.59,1.03,0,HEAD,1),box(.09,.08,.22,-.9,.78,0,TAIL,2),
      cyl(.025,.025,.66,6,.43,1.03,0,TRIM),box(.54,.04,.32,-.48,.69,0,AMB,0,0,-.17));
    for (const s of [-1,1]) {
      P.push(box(.04,.74,.04,.56,.66,s*.08,CHRM,0,0,.23),
        box(.04,.46,.04,-.52,.51,s*.09,CHRM,0,0,-.43),
        box(.018,.18,.018,.47,1.12,s*.26,TRIM),box(.05,.075,.11,.47,1.22,s*.26,TRIM));
    }
    addRider(P,{x:-.12,gripX:.43,footX:0,footY:.33});
    return mergeGeometries(P);
  };

  /* 3. MAXI SCOOTER (motoMaxi: Yamaha NMAX / Honda PCX / ADV) */
  const buildMotoMaxi = () => {
    const P = [];
    maxi(P);
    /* Upright touring commuter rider */
    addRider(P, { x: -0.14, ySeat: 0.84, lean: -0.08, jacketPt: 1, helmetPt: 3, gripX: 0.42, gripY: 1.08, gripZ: 0.32, footX: 0.24, footY: 0.36, hasBackpack: true });
    return mergeGeometries(P);
  };

  /* 4. MOTOR SPORT / NAKED / MOGE (motoSport: CBR / Ninja / R15 + Tucked Sport Rider!) */
  const buildMotoSport = () => {
    const P = [];
    sport(P);
    /* Forward-leaning tucked sport rider + full-face aero helmet */
    addRider(P, {
      x: -0.22, ySeat: 0.82, lean: -0.58,
      jacketPt: 1, helmetPt: 3, isSport: true,
      gripX: 0.44, gripY: 0.92, gripZ: 0.28, footX: -0.26, footY: 0.42, footZ: 0.22
    });
    return mergeGeometries(P);
  };

  /* 5. MOTOR KURIR PAKET / GALON AQUA & LPG (motoCargo) */
  const buildMotoCargo = () => {
    const P = [];
    const AQUA_BLU = [0.16, 0.56, 0.88];
    const AQUA_CAP = [0.06, 0.28, 0.64];
    const PARCEL = [0.68, 0.52, 0.34];
    const SACK = [0.18, 0.24, 0.30];
    scooter(P);
    /* Commuter/courier rider leaning slightly forward */
    addRider(P, { x: -0.02, ySeat: 0.80, lean: -0.14, jacketPt: 1, helmetPt: 3 });
    /* Wide iconic Indonesian "keranjang obrok" dual side cargo pannier bags + steel frame */
    P.push(box(0.62, 0.10, 0.86, -0.58, 0.84, 0, SACK, 0, 0, 0, 0, 4));
    for (const sd of [-1, 1]) {
      P.push(box(0.62, 0.44, 0.26, -0.58, 0.72, sd * 0.34, SACK, 0, 0, 0, 0, 4));
      /* Bright blue 19L Aqua water gallons protruding unmistakably from each side basket! */
      P.push(cyl(0.135, 0.135, 0.38, 8, -0.56, 1.04, sd * 0.34, AQUA_BLU, 0, 0, 'y', 0, 1));
      P.push(cyl(0.055, 0.075, 0.10, 7, -0.56, 1.26, sd * 0.34, AQUA_CAP, 0, 0, 'y', 0, 0));
    }
    /* Stacked brown cardboard courier parcel strapped in center */
    P.push(box(0.46, 0.36, 0.40, -0.58, 1.08, 0, PARCEL, 0, 0, 0, 0, 4));
    return mergeGeometries(P);
  };

  return {
    truckMixer: buildTruckMixer(),
    truckTank: buildTruckTank(),
    truckSampah: buildTruckSampah(),
    truckFire: buildTruckFire(),
    busDouble: buildBusDouble(),
    busCoach: buildBusCoach(),
    busSingle: buildBusSingle(),
    bebek: buildBebek(),
    motoOjol: buildMotoOjol(),
    motoPillion: buildMotoPillion(),
    motoMaxi: buildMotoMaxi(),
    motoSport: buildMotoSport(),
    motoCargo: buildMotoCargo(),
    moto: buildMoto(), motoParked: buildMotoParked()
  };
}
