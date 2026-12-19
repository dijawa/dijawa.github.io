// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { colorize } from './paint.js';
function airframe() {
  const _xA = new THREE.Vector3(1,0,0), _zA = new THREE.Vector3(0,0,1);
  const slab = (c, off) => {
    const pos = [];
    const q = (a, b, cc, d) => pos.push(...a, ...b, ...cc, ...a, ...cc, ...d);
    const lo = c.map(v => [v[0] - off[0], v[1] - off[1], v[2] - off[2]]);
    const hi = c.map(v => [v[0] + off[0], v[1] + off[1], v[2] + off[2]]);
    q(hi[0], hi[1], hi[2], hi[3]);
    q(lo[3], lo[2], lo[1], lo[0]);
    for (let k = 0; k < 4; k++) {
      const a = k, b = (k + 1) % 4;
      q(lo[a], lo[b], hi[b], hi[a]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return geo;
  };

  /* True NACA-profile multi-station airfoil wing/fin/blade loft (curved leading edge, cambered upper surface, razor trailing edge — ZERO flat prism slabs!) */
  const airfoilLoft = (stations, axis = 'z', nProf = 12) => {
    const prof = [];
    for (let i = 0; i < nProf; i++) {
      const th = (i / nProf) * Math.PI * 2;
      const u = 0.5 * (1 - Math.cos(th));
      const sgn = Math.sin(th) >= 0 ? 1 : -1;
      const yt = 5.0 * (0.2969 * Math.sqrt(Math.max(0, u)) - 0.1260 * u - 0.3516 * u * u + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      const yc = 4.0 * u * (1 - u);
      prof.push([u, sgn * yt, yc]);
    }
    const pos = [];
    const evalPt = (st, [u, yt, yc]) => {
      const [xLE, xTE, y0, z0, thick, camb = 0] = st;
      const chord = xLE - xTE;
      const x = xLE - u * chord;
      const off = yt * thick + yc * camb * thick;
      if (axis === 'z') return [x, y0 + off, z0];
      return [x, y0, z0 + off];
    };
    const spanDir = stations[stations.length - 1][axis === 'y' ? 2 : 3] - stations[0][axis === 'y' ? 2 : 3];
    const flipW = (axis === 'y') ? (spanDir >= 0) : (spanDir < 0);
    const pushQuad = (a, b, c, d) => flipW
      ? pos.push(...a, ...d, ...c, ...a, ...c, ...b)
      : pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let s = 0; s < stations.length - 1; s++) {
      const A = stations[s], B = stations[s + 1];
      for (let i = 0; i < nProf; i++) {
        const p0 = prof[i], p1 = prof[(i + 1) % nProf];
        pushQuad(evalPt(A, p0), evalPt(A, p1), evalPt(B, p1), evalPt(B, p0));
      }
    }
    for (const [si, flip] of [[0, !flipW], [stations.length - 1, flipW]]) {
      const st = stations[si];
      const cx = (st[0] + st[1]) * 0.5, cy = st[2], cz = st[3];
      for (let i = 0; i < nProf; i++) {
        const a = evalPt(st, prof[i]), b = evalPt(st, prof[(i + 1) % nProf]);
        if (flip) pos.push(cx, cy, cz, ...b, ...a);
        else pos.push(cx, cy, cz, ...a, ...b);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return geo;
  };

  /* Multi-station aerodynamic lofted hull along +X (outward normals guaranteed!) */
  const loftHull = (stations, segs = 24) => {
    const pos = [];
    const pt = (st, a) => {
      const [x, yc, hTop, hBot, hw, flatB = 0] = st;
      const ca = Math.cos(a), sa = Math.sin(a);
      let y = yc + (ca >= 0 ? ca * hTop : ca * hBot);
      if (ca < 0 && flatB > 0) {
        const sq = Math.pow(Math.abs(ca), 0.72);
        y = yc - THREE.MathUtils.lerp(Math.abs(ca), sq, flatB) * hBot;
      }
      const z = sa * hw;
      return [x, y, z];
    };
    for (let i = 0; i < stations.length - 1; i++) {
      const s0 = stations[i], s1 = stations[i + 1];
      for (let j = 0; j < segs; j++) {
        const a0 = (j / segs) * Math.PI * 2;
        const a1 = ((j + 1) / segs) * Math.PI * 2;
        const p00 = pt(s0, a0), p01 = pt(s0, a1);
        const p10 = pt(s1, a0), p11 = pt(s1, a1);
        pos.push(...p00, ...p01, ...p11, ...p00, ...p11, ...p10);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return geo;
  };

  /* Helper membuat tabung penghubung 3D presisi antara dua titik p0 -> p1 */
  const _yUp = new THREE.Vector3(0, 1, 0), _stQ = new THREE.Quaternion(), _stM = new THREE.Matrix4();
  const strutBetween = (p0, p1, r0, r1 = r0, segs = 8) => {
    const a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1);
    const dir = b.clone().sub(a), len = dir.length();
    const g = new THREE.CylinderGeometry(r1, r0, len, segs);
    _stQ.setFromUnitVectors(_yUp, dir.normalize());
    g.applyMatrix4(_stM.makeRotationFromQuaternion(_stQ));
    g.translate((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, (a.z + b.z) * 0.5);
    return g;
  };

  return {airfoilLoft,loftHull,strutBetween};
}

export function buildAircraft() {
  const {airfoilLoft}=airframe();
  const jetGeo = (() => {
    const parts = [];
    const fin = (geo, uvFn) => {
      const n = geo.index ? geo.toNonIndexed() : geo;
      n.deleteAttribute('uv');
      const P = n.attributes.position, uv = new Float32Array(P.count * 2);
      for (let t = 0; t < P.count; t += 3) {
        const cz = (P.getZ(t) + P.getZ(t + 1) + P.getZ(t + 2)) / 3;
        for (let k = 0; k < 3; k++) {
          const r = uvFn(P.getX(t + k), P.getY(t + k), P.getZ(t + k), cz);
          uv[(t + k) * 2] = r[0];
          uv[(t + k) * 2 + 1] = r[1];
        }
      }
      n.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      n.computeVertexNormals();
      parts.push(n);
    };
    const SW = k => () => [(k * 128 + 64) / 1024, 498 / 512];

    /* 1) FUSELAGE (28 segmen halus + nose radome + upswept APU tailcone) */
    const prof = [
      [-19.2, 0.16], [-18.2, 0.56], [-16.6, 1.05], [-14.2, 1.56], [-10.8, 1.92],
      [-9.5, 1.98], [11.8, 1.98], [14.2, 1.88], [16.2, 1.60], [17.7, 1.14], [18.7, 0.56], [19.18, 0.0]
    ];
    const lat = new THREE.LatheGeometry(prof.map(([x, r]) => new THREE.Vector2(r, x)), 28).rotateZ(-Math.PI / 2);
    const tailOff = x => (x < -10 ? Math.pow((-10 - x) / 9.2, 1.45) * 1.02 : 0) - (x > 13.8 ? Math.pow((x - 13.8) / 5.4, 2.0) * 0.34 : 0);
    {
      const P = lat.attributes.position;
      for (let k = 0; k < P.count; k++) {
        const x = P.getX(k);
        P.setY(k, P.getY(k) + tailOff(x));
      }
    }
    fin(lat, (x, y, z, cz) => {
      const th = Math.atan2(Math.abs(z), y - tailOff(x)) / Math.PI;
      const side = cz >= 0 ? 0 : 1;
      return [Math.min(0.999, Math.max(0.001, (x + 19.2) / 38.4)), (side * 160 + 4 + th * 152) / 512];
    });

    /* Wing-body aerodynamic belly fairing + dorsal Wi-Fi Satcom radome hump */
    fin(new THREE.CapsuleGeometry(1.15, 7.2, 4, 12).rotateZ(Math.PI / 2).scale(1, 0.58, 1.52).translate(-1.2, -1.62, 0), SW(5));
    fin(new THREE.CapsuleGeometry(0.45, 2.1, 3, 10).rotateZ(Math.PI / 2).scale(1, 0.55, 0.72).translate(1.8, 2.08, 0), SW(5));

    /* 2) SAYAP NACA SUPERCRITICAL AIRFOIL + BLENDED SPLIT-SCIMITAR SHARKLETS + FLAP-TRACK CANOES + SCULPTED TURBOFANS! */
    for (const sd of [-1, 1]) {
      const wingStations = [
        [3.15, -5.75, -0.96, sd * 1.50, 0.92, 0.22],
        [-1.10, -6.85, -0.34, sd * 7.80, 0.62, 0.20],
        [-7.05, -8.85,  0.42, sd * 17.45, 0.28, 0.16]
      ];
      fin(airfoilLoft(sd > 0 ? wingStations : wingStations.slice().reverse(), 'z', 14), SW(0));
      fin(airfoilLoft([
        [-7.05, -8.85, 0.42, sd * 17.42, 0.22, 0],
        [-8.15, -9.45, 1.65, sd * 17.64, 0.17, 0],
        [-8.90, -9.92, 2.92, sd * 17.82, 0.11, 0]
      ], 'y', 10), SW(2));
      fin(airfoilLoft([
        [-7.45, -8.62,  0.34, sd * 17.36, 0.14, 0],
        [-8.55, -9.24, -0.60, sd * 17.58, 0.08, 0]
      ], 'y', 8), SW(2));
      for (const [fx, fy, fz, fl] of [[-5.6, -0.94, 5.2, 2.6], [-6.8, -0.46, 9.6, 2.2], [-7.9, 0.02, 13.6, 1.8]]) {
        fin(new THREE.CapsuleGeometry(0.18, fl, 3, 8).rotateZ(Math.PI / 2).translate(fx, fy, sd * fz), SW(0));
      }
      const stabStations = [
        [-13.40, -17.60, 1.00, sd * 0.92, 0.44, 0],
        [-17.80, -19.25, 1.40, sd * 6.85, 0.18, 0]
      ];
      fin(airfoilLoft(sd > 0 ? stabStations : stabStations.slice().reverse(), 'z', 10), SW(3));

      const ex = 0.90, ey = -1.86, ez = sd * 5.75;
      const nacProf = [
        [2.28, 0.94], [2.15, 1.08], [1.60, 1.15], [0.40, 1.14],
        [-0.95, 1.02], [-2.05, 0.84], [-2.18, 0.78]
      ];
      fin(new THREE.LatheGeometry(nacProf.map(([x, r]) => new THREE.Vector2(r, x)), 20).rotateZ(-Math.PI / 2).translate(ex, ey, ez), SW(1));
      fin(new THREE.TorusGeometry(0.99, 0.115, 8, 20).rotateY(Math.PI / 2).translate(ex + 2.20, ey, ez), SW(6));
      fin(new THREE.CircleGeometry(0.95, 18).rotateY(Math.PI / 2).translate(ex + 1.88, ey, ez), SW(4));
      for (let fb = 0; fb < 10; fb++) {
        const fa = (fb / 10) * Math.PI * 2;
        fin(new THREE.BoxGeometry(0.08, 0.84, 0.15).rotateY(0.45).translate(0, 0.44, 0).rotateX(fa).translate(ex + 1.96, ey, ez), SW(7));
      }
      fin(new THREE.ConeGeometry(0.28, 0.72, 12).rotateZ(-Math.PI / 2).translate(ex + 2.18, ey, ez), SW(6));
      fin(new THREE.CylinderGeometry(0.60, 0.38, 1.55, 16).rotateZ(Math.PI / 2).translate(ex - 2.68, ey, ez), SW(7));
      fin(new THREE.ConeGeometry(0.35, 0.96, 12).rotateZ(Math.PI / 2).translate(ex - 3.68, ey, ez), SW(7));
      fin(airfoilLoft([
        [1.75, -2.05, -0.80, ez, 0.34, 0],
        [1.35, -1.75, -1.68, ez, 0.28, 0]
      ], 'y', 8), SW(0));
    }

    /* 3) SIRIP TEGAK (TRUE NACA AIRFOIL VERTICAL STABILIZER) + DORSAL FIN FILLET + VHF BLADE ANTENNAS */
    fin(airfoilLoft([
      [-11.40, -18.45,  1.42, 0, 0.56, 0],
      [-14.60, -18.92,  5.85, 0, 0.40, 0],
      [-16.65, -19.35, 10.28, 0, 0.22, 0]
    ], 'y', 12), (x, y, z, cz) => {
      const u = Math.min(0.995, Math.max(0.005, (x + 19.4) / 8.0));
      const v = Math.min(1, Math.max(0, (y - 1.42) / 8.86));
      const side = cz >= 0 ? 0 : 1;
      return [(side * 512 + u * 512) / 1024, (320 + 3 + (1 - v) * 154) / 512];
    });
    fin(airfoilLoft([[-9.2, -12.4, 1.80, 0, 0.30, 0], [-11.5, -12.6, 2.85, 0, 0.22, 0]], 'y', 8), SW(5));
    fin(airfoilLoft([[8.8, 7.6, 1.96, 0, 0.08, 0], [8.3, 7.7, 2.52, 0, 0.04, 0]], 'y', 6), SW(5));
    fin(airfoilLoft([[-4.2, -5.2, -1.96, 0, 0.08, 0], [-4.6, -5.1, -2.44, 0, 0.04, 0]], 'y', 6), SW(5));

    return mergeGeometries(parts);
  })();

  /* Lensa lampu navigasi & beacon fisik pesawat (pakai shader khusus aviasi, BUKAN vehMat mobil!) */
  const jetLightGeo = (() => {
    const gs = [];
    const addG = (gg, col) => {
      gg.deleteAttribute('uv');
      const n = gg.index ? gg.toNonIndexed() : gg;
      if (!n.attributes.normal) n.computeVertexNormals();
      colorize(n, () => col);
      gs.push(n);
    };
    addG(new THREE.SphereGeometry(0.38, 6, 5).translate(-8.2, 0.42, -17.45), [1.0, 0.14, 0.10]); /* Port Red */
    addG(new THREE.SphereGeometry(0.38, 6, 5).translate(-8.2, 0.42,  17.45), [0.10, 1.0, 0.36]); /* Starboard Green (ASLI HIJAU!) */
    addG(new THREE.SphereGeometry(0.32, 6, 5).translate(-1.5, 2.12, 0), [1.0, 0.10, 0.08]); /* Dorsal Beacon */
    addG(new THREE.SphereGeometry(0.32, 6, 5).translate(-1.5, -2.05, 0), [1.0, 0.10, 0.08]); /* Ventral Beacon */
    addG(new THREE.SphereGeometry(0.30, 6, 5).translate(-19.25, 1.48, 0), [0.98, 0.99, 1.0]); /* Tail White Strobe */
    return mergeGeometries(gs);
  })();

  return {jetGeo,jetLightGeo,...buildHelicopter()};
}

export function buildHelicopter() {
  const {airfoilLoft,loftHull,strutBetween}=airframe();
  const heliGeo = (() => {
    const parts = [];
    const fin = (geo, uvFn) => {
      const n = geo.index ? geo.toNonIndexed() : geo;
      n.deleteAttribute('uv');
      const P = n.attributes.position, uv = new Float32Array(P.count * 2);
      for (let t = 0; t < P.count; t += 3) {
        const cz = (P.getZ(t) + P.getZ(t + 1) + P.getZ(t + 2)) / 3;
        for (let k = 0; k < 3; k++) {
          const r = uvFn(P.getX(t + k), P.getY(t + k), P.getZ(t + k), cz);
          uv[(t + k) * 2] = r[0];
          uv[(t + k) * 2 + 1] = r[1];
        }
      }
      n.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      n.computeVertexNormals();
      parts.push(n);
    };
    const SW = k => () => [(k * 128 + 64) / 1024, 470 / 512];

    /* 1) Multi-Station Lofted Fuselage + Tapered Aerodynamic Tail Boom (-7.35 .. +3.65 m) */
    const stations = [
      [-7.35,  0.56, 0.24, 0.18, 0.18, 0.0],
      [-5.20,  0.48, 0.30, 0.22, 0.26, 0.0],
      [-3.15,  0.38, 0.42, 0.28, 0.40, 0.2],
      [-2.35,  0.22, 0.82, 0.44, 0.72, 0.45],
      [-1.40,  0.08, 1.06, 0.72, 1.06, 0.65],
      [ 0.15,  0.05, 1.12, 0.78, 1.14, 0.72],
      [ 1.45,  0.02, 1.04, 0.74, 1.08, 0.65],
      [ 2.45, -0.08, 0.70, 0.56, 0.86, 0.45],
      [ 3.18, -0.18, 0.36, 0.32, 0.48, 0.20],
      [ 3.55, -0.22, 0.12, 0.12, 0.16, 0.0],
      [ 3.66, -0.23, 0.01, 0.01, 0.01, 0.0]
    ];
    const hull = loftHull(stations, 22);
    fin(hull, (x, y, z, cz) => {
      const u = Math.min(0.998, Math.max(0.002, (x + 7.45) / 11.2));
      const yRef = x < -2.3 ? THREE.MathUtils.lerp(0.56, 0.22, Math.max(0, Math.min(1, (x + 7.35) / 5.0))) : 0.02;
      const th = Math.atan2(Math.abs(z), y - yRef) / Math.PI;
      const side = cz >= 0 ? 0 : 1;
      return [u, (side * 210 + 4 + th * 202) / 512];
    });

    /* 2) Upper Twin-Turbine Engine Doghouse + Intake Scoops + Twin Exhausts + Mast Fairing */
    fin(loftHull([
      [-2.35, 0.96, 0.38, 0.14, 0.42, 0.5],
      [-1.55, 1.16, 0.46, 0.22, 0.76, 0.6],
      [ 0.45, 1.18, 0.44, 0.22, 0.78, 0.6],
      [ 1.12, 1.06, 0.26, 0.14, 0.56, 0.4],
      [ 1.38, 0.96, 0.05, 0.04, 0.18, 0.0]
    ], 14), SW(0));
    /* Twin forward turbine air intakes + rear angled metallic exhaust nozzles */
    for (const sd of [-1, 1]) {
      fin(new THREE.CylinderGeometry(0.18, 0.22, 0.45, 10).rotateZ(Math.PI / 2).translate(1.02, 1.24, sd * 0.40), SW(5));
      fin(new THREE.CylinderGeometry(0.15, 0.19, 0.78, 10).rotateZ(Math.PI / 2).rotateY(sd * 0.18).translate(-2.35, 1.24, sd * 0.36), SW(4));
    }
    /* Dorsal tail-rotor driveshaft spine fairing */
    fin(new THREE.BoxGeometry(4.4, 0.14, 0.16).translate(-4.6, 0.80, 0), SW(0));
    /* Main Rotor Mast Fairing Collar */
    fin(new THREE.CylinderGeometry(0.22, 0.34, 0.42, 12).translate(0, 1.66, 0), SW(4));

    /* 3) Empennage: NACA Airfoil Horizontal Stabilizer + Endplate Fins + Swept Vertical Fin + Shrouded Fenestron Duct! */
    for (const sd of [-1, 1]) {
      const hSt = [[-5.02, -5.88, 0.54, sd * 0.16, 0.14, 0], [-5.40, -6.14, 0.56, sd * 1.34, 0.09, 0]];
      fin(airfoilLoft(sd > 0 ? hSt : hSt.slice().reverse(), 'z', 8), SW(1));
      fin(airfoilLoft([[-5.35, -6.15, 0.98, sd * 1.34, 0.08, 0], [-5.45, -6.05, 0.14, sd * 1.34, 0.08, 0]], 'y', 6), SW(2));
    }
    fin(new THREE.TorusGeometry(0.60, 0.15, 10, 22).translate(-7.35, 1.15, 0), SW(6));
    fin(airfoilLoft([[-6.84, -7.86, 1.50, 0, 0.18, 0], [-7.42, -8.28, 2.52, 0, 0.12, 0]], 'y', 8), SW(2));
    fin(airfoilLoft([[-6.86, -7.56, 0.62, 0, 0.15, 0], [-7.28, -7.78, -0.24, 0, 0.10, 0]], 'y', 8), SW(1));
    fin(new THREE.CylinderGeometry(0.16, 0.16, 0.32, 10).rotateX(Math.PI / 2).translate(-7.35, 1.15, 0), SW(4));
    fin(strutBetween([0.10, 0.96, 0.84], [0.10, 1.18, 1.44], 0.042, 0.036, 8), SW(4));
    fin(new THREE.CylinderGeometry(0.12, 0.12, 0.42, 10).rotateZ(Math.PI / 2).translate(0.10, 1.16, 1.38), SW(5));

    /* 4) Welded Tubular Landing Skid Gear (4 Cross-Struts + Curved Front Ski Tips + Boarding Steps!) */
    for (const sd of [-1, 1]) {
      /* Horizontal tubular skid runner */
      fin(new THREE.CylinderGeometry(0.068, 0.068, 4.35, 10).rotateZ(Math.PI / 2).translate(0.45, -1.36, sd * 1.12), SW(3));
      /* Upturned curved front ski tip */
      fin(strutBetween([2.60, -1.36, sd * 1.12], [3.08, -1.04, sd * 1.12], 0.066, 0.052, 8), SW(3));
      /* Rear rounded endcap */
      fin(new THREE.SphereGeometry(0.068, 6, 5).translate(-1.72, -1.36, sd * 1.12), SW(3));
      /* Front & rear welded diagonal tubular cross-struts connecting belly directly to skids! */
      fin(strutBetween([ 1.25, -0.66, sd * 0.56], [ 1.45, -1.36, sd * 1.12], 0.062, 0.062, 8), SW(3));
      fin(strutBetween([-0.95, -0.64, sd * 0.56], [-1.05, -1.36, sd * 1.12], 0.062, 0.062, 8), SW(3));
      /* Side cabin boarding step rail */
      fin(new THREE.BoxGeometry(1.75, 0.045, 0.18).translate(0.15, -1.05, sd * 1.02), SW(4));
    }

    /* 5) Under-Nose FLIR / Searchlight Gimbal Turret Pod + Wire-Strike Cutters + Antennas */
    fin(new THREE.CylinderGeometry(0.12, 0.16, 0.22, 8).translate(2.55, -0.64, 0), SW(5));
    fin(new THREE.SphereGeometry(0.24, 12, 10).translate(2.55, -0.82, 0), SW(5)); /* gimbal turret */
    fin(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 10).rotateZ(Math.PI / 2 - 0.45).translate(2.74, -0.88, 0), SW(4)); /* optical lens housing */
    /* Upper & lower wire-strike cutters */
    fin(new THREE.BoxGeometry(0.45, 0.36, 0.035).rotateZ(-0.45).translate(1.82, 1.12, 0), SW(5));
    fin(new THREE.BoxGeometry(0.42, 0.32, 0.035).rotateZ(0.45).translate(2.10, -0.78, 0), SW(5));
    /* Dorsal & tail VHF antennas */
    fin(new THREE.BoxGeometry(0.28, 0.42, 0.03).rotateZ(-0.28).translate(-3.4, 0.96, 0), SW(5));

    return mergeGeometries(parts);
  })();

  const heliRotorGeo = (() => {
    const gs = [];
    const addG = (g, col) => {
      g.deleteAttribute('uv');
      const n = g.index ? g.toNonIndexed() : g;
      if (!n.attributes.normal) n.computeVertexNormals();
      colorize(n, () => col);
      gs.push(n);
    };
    /* Central steel rotor shaft + swashplate + aerodynamic beanie hub cap */
    addG(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 10).translate(0, -0.14, 0), [0.34, 0.37, 0.42]);
    addG(new THREE.CylinderGeometry(0.32, 0.36, 0.09, 12).translate(0, -0.08, 0), [0.22, 0.25, 0.30]);
    addG(new THREE.CylinderGeometry(0.26, 0.38, 0.18, 12).translate(0, 0.08, 0), [0.16, 0.18, 0.22]);
    addG(new THREE.SphereGeometry(0.26, 10, 6).scale(1, 0.45, 1).translate(0, 0.17, 0), [0.18, 0.20, 0.24]);
    /* 4 Articulated Tapered Carbon Airfoil Blades with 2.5° upward lift coning + pitch-link rods + high-vis tips */
    const cone = 0.044;
    for (let b = 0; b < 4; b++) {
      const ang = (b / 4) * Math.PI * 2;
      const rotBlade = g => g.rotateZ(cone).rotateY(ang);
      addG(rotBlade(strutBetween([0.28, -0.06, 0.10], [0.48, 0.05, 0.10], 0.022, 0.022, 6)), [0.68, 0.72, 0.78]);
      addG(rotBlade(new THREE.CylinderGeometry(0.058, 0.064, 0.76, 8).rotateZ(Math.PI / 2).translate(0.56, 0.03, 0)), [0.28, 0.31, 0.36]);
      addG(rotBlade(airfoilLoft([[0.15, -0.15, 0.03, 0.90, 0.075, 0.18], [0.11, -0.11, 0.03, 4.92, 0.055, 0.16]], 'z', 8).rotateY(Math.PI * 0.5)), [0.11, 0.12, 0.15]);
      addG(rotBlade(airfoilLoft([[0.11, -0.11, 0.03, 4.92, 0.055, 0.15], [0.105, -0.105, 0.03, 5.14, 0.050, 0.14]], 'z', 8).rotateY(Math.PI * 0.5)), [0.95, 0.96, 0.98]);
      addG(rotBlade(airfoilLoft([[0.105, -0.105, 0.03, 5.14, 0.050, 0.14], [0.095, -0.070, 0.03, 5.58, 0.040, 0.10]], 'z', 8).rotateY(Math.PI * 0.5)), [0.96, 0.78, 0.12]);
    }
    return mergeGeometries(gs);
  })();
  const heliRotorDiscGeo = (() => {
    const g = new THREE.RingGeometry(0.45, 5.62, 48, 3);
    g.rotateX(-Math.PI / 2);
    const P = g.attributes.position;
    for (let k = 0; k < P.count; k++) {
      const r = Math.hypot(P.getX(k), P.getZ(k));
      P.setY(k, 0.04 + r * 0.044); /* matching 2.5° blade lift coning! */
    }
    g.computeVertexNormals();
    return g;
  })();
  const heliTailRotorGeo = (() => {
    const gs = [];
    const addG = (g, col) => {
      g.deleteAttribute('uv');
      const n = g.index ? g.toNonIndexed() : g;
      if (!n.attributes.normal) n.computeVertexNormals();
      colorize(n, () => col);
      gs.push(n);
    };
    addG(new THREE.CylinderGeometry(0.10, 0.10, 0.14, 8).rotateX(Math.PI / 2), [0.32, 0.35, 0.40]);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      addG(new THREE.BoxGeometry(0.06, 0.48, 0.025).translate(0, 0.24, 0).rotateZ(a), b % 2 ? [0.16, 0.18, 0.22] : [0.85, 0.72, 0.18]);
    }
    return mergeGeometries(gs);
  })();

  return {heliGeo,heliRotorGeo,heliRotorDiscGeo,heliTailRotorGeo};
}
