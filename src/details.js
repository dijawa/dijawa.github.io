import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildingMaterial } from './shaders.js';

// Koordinat lokal dalam meter. Kelompokkan detail statis agar jumlah draw call kecil.
export function cityDetails(parent, mats) {
  const stone = '#ecebe5', silver = '#b2bfca', slate = '#465467', glass = '#274059';
  const batches = new Map();
  const solid = new THREE.MeshLambertMaterial({ vertexColors: true });
  const facade = buildingMaterial();
  const spray = new THREE.MeshBasicMaterial({ color: '#def5ff', transparent: true, opacity: .78 });
  let origin;
  function place(g, x, y, z, finish, angle = 0) {
    g.rotateY(angle).translate(x, y, z).rotateY(origin.angle).translate(origin.x, 0, origin.z);
    const mat = typeof finish === 'string' ? solid : finish;
    if (mat === solid) paint(g, finish);
    if (!batches.has(mat)) batches.set(mat, []);
    batches.get(mat).push(g.index ? g.toNonIndexed() : g);
  }
  function paint(g, hex) {
    const c = new THREE.Color(hex), colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
  function box(x, z, bottom, w, d, h, color, rot = 0) {
    place(new THREE.BoxGeometry(w, h, d), x, bottom + h / 2, z, color, rot);
  }
  function drum(x, z, bottom, r, h, color, top = r, sides = 40) {
    place(new THREE.CylinderGeometry(top, r, h, sides), x, bottom + h / 2, z, color, Math.PI / sides);
  }
  function ring(x, z, y, r, thickness, color) {
    place(new THREE.TorusGeometry(r, thickness, 6, 64).rotateX(Math.PI / 2), x, y, z, color);
  }

  // Medan Merdeka, empat sumbu taman, tangga dan cawan Monas.
  origin = { x: -885, z: -640, angle: 0 };
  for (let j = 0; j < 4; j++) {
    origin.angle = j * Math.PI / 2;
    box(0, 131, .62, 20, 176, .22, '#969da4');
    for (const side of [-1, 1]) {
      box(side * 15, 129, .65, 7, 141, .32, '#789049');
      box(side * 21, 126, .67, 3, 145, .32, '#b78669');
      box(side * 37, 38, .68, 17, 17, .35, '#738847');
      for (let i = 0; i < 12; i++) box(side * 9, 61 + i * 12, .95, 1, 9, .16, stone);
    }
    for (let i = 0; i < 9; i++) box(0, 57 - i, .8, 24, 1.05, (i+1) * .32, silver);
  }
  origin.angle = 0;
  box(0, 0, 0, 98, 98, 2, '#979fa8');
  for (let i = -7; i <= 7; i++) {
    box(0, i * 6.4, 2, 96, .32, .08, slate);
    box(i * 6.4, 0, 2, .32, 96, .08, slate);
  }
  box(0, 0, 2, 76, 76, 1.8, silver);
  box(0, 0, 3.8, 46, 46, 2, stone);
  drum(0, 0, 5.8, 30, 8, mats.monas, 19, 4);
  drum(0, 0, 13.8, 19, 3, mats.monas, 32, 4);
  box(0, 0, 16.8, 46, 46, 1.4, stone);
  box(0, 0, 18.2, 41, 41, .35, '#9a998f');
  drum(0, 0, 18.5, 8.3, 95, mats.monas, 4.8, 4);
  drum(0, 0, 113.5, 5, 2.2, stone, 9, 4);
  box(0, 0, 115.7, 11, 11, 2.2, glass);
  box(0, 0, 117.9, 13, 13, 1.1, stone);
  drum(0, 0, 119, 4, 1.7, mats.gold);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    const flame = new THREE.ConeGeometry(2.05, 9 + i * .65, 9).rotateZ(.22).rotateY(a);
    place(flame, Math.cos(a) * 1.6, 124.8 + i * .32, Math.sin(a) * 1.6, mats.gold);
  }

  // Ruang salat berada di sisi barat laut kompleks Istiqlal.
  origin = { x: -468, z: -1260, angle: .398 };
  box(0, 0, 25, 98, 97, 2, stone);
  box(0, 0, 27, 91, 90, .5, '#939da9');
  drum(0, 0, 27.5, 24, 3, silver);
  place(new THREE.SphereGeometry(23, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), 0, 30.5, 0, stone);
  drum(0, 0, 53, .9, 8, mats.gold, .1);
  for (let j = 0; j < 4; j++) {
    origin.angle = .398 + j * Math.PI / 2;
    box(0, 47, 27, 97, 2, 1.6, stone);
    for (let i = -10; i <= 10; i++) box(i * 4.45, 48, 1, 1.2, 2, 24, stone);
  }
  origin = { x: -404, z: -1155, angle: .726 };
  box(0, 0, 0, 41, 86, 1.6, '#b07d64');
  for (let i = -9; i <= 9; i++) box(0, i * 4.2, 1.6, 40, .52, .1, '#ead1b0');
  for (const side of [-1, 1]) {
    box(side * 26, 0, 25, 10, 91, .6, silver);
    for (let i = -10; i <= 10; i++) box(side * 22, i * 4, 1.5, 1.35, 1.35, 23.8, stone);
  }
  origin = { x: -351, z: -1141, angle: 0 };
  drum(0, 0, 0, 4.2, 67, stone, 2.8);
  for (const y of [29, 51, 65]) drum(0, 0, y, 4.2, 1.5, silver);
  drum(0, 0, 67, 2.5, 23, slate, .35);
  drum(0, 0, 90, .38, 6, mats.gold, 0);

  // Bundaran HI, dua baris pancuran dengan lintasan parabola.
  origin = { x: -1341, z: 1522, angle: 0 };
  drum(0, 0, 0, 41, 1.55, stone, 41, 80);
  drum(0, 0, 1.55, 38.5, .24, mats.water, 38.5, 80);
  ring(0, 0, 1.85, 39, .52, silver);
  for (const r of [22, 33]) {
    const count = r === 22 ? 24 : 40;
    for (let i = 0; i < count; i++) {
      const a = 2 * Math.PI * i / count;
      const path = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(r, 1.85, 0), new THREE.Vector3(r - 3, r === 22 ? 24 : 15, 0),
        new THREE.Vector3(r - 10, 1.85, 0));
      place(new THREE.TubeGeometry(path, 10, .32, 4), 0, 0, 0, spray, a);
    }
  }
  drum(0, 0, 1.6, 6.5, 2, stone);
  for (const s of [-1, 1]) {
    box(s * 1.35, 0, 3.6, 1.65, 3, 17, stone);
    drum(s * 1.15, 0, 21, .72, 5, '#79604a', .88, 8);
    place(new THREE.SphereGeometry(.68, 8, 6), s * 1.15, 26.5, 0, '#79604a');
    place(new THREE.BoxGeometry(.55, 3.6, .6).rotateZ(-s * .95), s * 2.65, 26, 0, '#79604a');
  }
  box(0, 0, 20.6, 5.4, 4.2, .8, silver);

  // Menara Thamrin. Gunakan shader jendela kota, dengan ukuran panel dalam meter.
  function tower(x, z, w, d, base, top, tint, style, rot = 0) {
    origin = { x, z, angle: rot };
    const g = new THREE.BoxGeometry(w, top - base, d);
    const { position, normal } = g.attributes;
    const info = [], u = [];
    for (let i = 0; i < position.count; i++) {
      info.push(219, style, top / 1.5, Math.abs(x) % 251);
      u.push(normal.getX(i) ? position.getZ(i) : position.getX(i));
    }
    g.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 4));
    g.setAttribute('aU', new THREE.Float32BufferAttribute(u, 1));
    paint(g, tint);
    place(g, 0, (base + top) / 2, 0, facade);
    box(0, 0, top, w + 1, d + 1, 1.3, silver);
    box(0, 0, top + 1.3, w - 3, d - 3, .45, slate);
    box(0, 0, top + 1.8, w * .54, d * .46, 3.6, '#8d9da9');
    for (const a of [-1, 1]) for (const b of [-1, 1])
      box(a * w / 2, b * d / 2, base, 1.6, 1.6, top - base, style === 2 ? silver : stone);
    if (top - base > 75) {
      for (let y = base + 22; y < top - 6; y += 22) box(0, 0, y, w + .9, d + .9, 1.25, silver);
    }
  }
  tower(-1506, 1301, 100, 75, 0, 26, silver, 1);
  tower(-1490, 1296, 52, 48, 26, 219, '#526984', 2);
  box(0, 0, 220, 45, 41, 7, glass);
  ring(0, 0, 227.2, 15, .55, '#f1ce7a');
  tower(-1537, 1500, 44, 43, 0, 209, '#8a9bab', 1, .06);
  box(0, 0, 211, 38, 37, 4, slate);
  tower(-1397, 1348, 54, 31, 0, 201, '#46647e', 2, -.04);
  box(0, 0, 203, 50, 28, 6, glass);
  tower(-1420, 1406, 76, 73, 0, 23, stone, 1);
  tower(-1420, 1388, 68, 20, 23, 117, '#e7ddca', 3);
  tower(-1444, 1415, 20, 49, 23, 106, '#f2ecdf', 3);
  tower(-1409, 1716, 51, 50, 0, 31, silver, 1, .52);
  tower(-1410, 1718, 43, 39, 31, 222, '#44617a', 2, .52);
  drum(0, 0, 224, 17, 5, slate);
  ring(0, 0, 229, 14, .55, stone);

  for (const [material, parts] of batches) {
    const mesh = new THREE.Mesh(mergeGeometries(parts), material);
    mesh.castShadow = material !== spray && material !== mats.water;
    mesh.receiveShadow = true;
    parent.add(mesh);
  }
}
