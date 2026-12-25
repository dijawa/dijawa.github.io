// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
export function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function createBotany(renderer) {
const ATLAS_N = 10, CELL = Math.min(128, Math.floor((renderer.capabilities.maxTextureSize || 4096) / ATLAS_N)), C0 = 256; // 10 sel atlas botani ringan (1280x128 -> L2 cache-friendly, gugus daun bersih tanpa noise urat mikro!)
const leafAtlas = (() => {
  const cv = document.createElement('canvas'); cv.width = CELL * ATLAS_N; cv.height = CELL * 2; const g = cv.getContext('2d', { willReadFrequently: true }), rnd = mulberry(4242); g.scale(CELL / C0, CELL / C0);
  const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
  // gugus daun tropis Jakarta bersih & lembut — palet zaitun-rimba dalam 2 lapis (bayangan dalam + pucuk lembut) selaras 100% dengan AgX & diurnal world!
  const leaf = (x, y, len, wid, ang, H, S, Lt, opt = {}) => {
    const under = rnd() < (opt.under ?? 0.24), old = rnd() < 0.035, h = old ? H - 34 : H, sat = under ? S * 0.65 : S, l = under ? Lt + 5 : Lt;
    g.save(); g.translate(x, y); g.rotate(ang);
    g.beginPath(); g.ellipse(0, len * 0.5, wid * 0.90, len * 0.54, 0, 0, Math.PI * 2);
    g.fillStyle = hsl(h, sat, l); g.fill();
    g.lineWidth = 1.2; g.strokeStyle = hsl(h, sat * 0.9, Math.max(8, l - 8), 0.42); g.stroke();
    g.restore(); };
  const twig = (x0, y0, x1, y1, w) => { g.strokeStyle = 'rgba(54,42,30,0.92)'; g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const disk = (cx, cy, R) => { const a = rnd() * 6.283, r = R * Math.sqrt(rnd()); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9]; };
  const withCellInset = (ox, fn) => {
    g.save();
    g.beginPath(); g.rect(ox + 8, 8, C0 - 16, C0 - 16); g.clip();
    g.translate(ox + C0 * 0.5, C0 * 0.5); g.scale(0.92, 0.92); g.translate(-(ox + C0 * 0.5), -C0 * 0.5);
    fn();
    g.restore();
  };
  // 0: daun lebar (angsana/ketapang/mahoni): 2-pass gelap dalam -> zaitun hangat luar (tanpa noise urat mikro)
  withCellInset(0, () => { const ox = 0; for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i / 3 - 0.5) * 1.9; twig(ox + 128, 250, ox + 128 + Math.cos(a) * 95, 250 + Math.sin(a) * 135, 2.4); }
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 24; i++) { const [x, y] = disk(ox + 128, 118, 102 - pass * 14), a = Math.atan2(y - 118, x - ox - 128) - Math.PI / 2 + (rnd() - 0.5) * 0.9;
      leaf(x, y, 30 + rnd() * 16, 13 + rnd() * 5, a, 94 + rnd() * 16, 34 + rnd() * 12, pass ? (27 + rnd() * 7) : (18 + rnd() * 5), { under: pass ? 0.18 : 0.05 }); } });
  // 1: kanopi rimbun (trembesi/beringin): hijau rimba tua berdebu
  withCellInset(C0, () => { const ox = C0; for (let i = 0; i < 4; i++) twig(ox + 128, 250, ox + 52 + i * 50, 88 + rnd() * 40, 1.8);
    for (let i = 0; i < 46; i++) { const [x, y] = disk(ox + 128, 118, 100);
      leaf(x, y, 26 + rnd() * 14, 14 + rnd() * 5, rnd() * 6.28, 88 + rnd() * 16, 26 + rnd() * 10, 15 + (i / 46) * 13 + rnd() * 4, { under: 0.14 }); } });
  // 2: glodokan tiang: hijau zamrud gelap elegan
  withCellInset(C0 * 2, () => { const ox = C0 * 2; for (let i = 0; i < 36; i++) { const t = i / 36, x = ox + 40 + rnd() * 176, y = 18 + rnd() * 145;
      leaf(x, y, 54 + rnd() * 26, 10.5 + rnd() * 4, (rnd() - 0.5) * 0.35, 104 + rnd() * 12, 28 + rnd() * 8, 15 + t * 12, { under: 0.10 }); } });
  // 3: pelepah palem: zaitun tropis alami
  withCellInset(C0 * 3, () => { const ox = C0 * 3; g.strokeStyle = 'rgb(102,92,54)'; g.lineWidth = 4; g.beginPath(); g.moveTo(ox + 128, 252); g.quadraticCurveTo(ox + 138, 130, ox + 128, 8); g.stroke();
    for (let k = 0; k < 28; k++) { const t = k / 28, y = 246 - t * 236, x = ox + 128 + Math.sin(t * 1.2) * 6, L = 74 * Math.sin(Math.PI * (0.15 + t * 0.85)) + 12;
      for (const sd of [-1, 1]) leaf(x, y, L, 6.0 + rnd() * 1.4, sd * (1.92 - t * 0.42), 90 + rnd() * 12, 28 + rnd() * 8, 17 + rnd() * 9, { under: 0.10 }); } });
  // 4: tabebuya pink, 5: bungur lavender (berbaur daun gelap, natural bukan pastel terang!)
  for (const [cell, hue, sat] of [[4, 336, 36], [5, 284, 26]]) withCellInset(C0 * cell, () => { const ox = C0 * cell;
    for (let i = 0; i < 30; i++) { const [x, y] = disk(ox + 128, 122, 100); leaf(x, y, 28 + rnd() * 14, 13 + rnd() * 5, rnd() * 6.28, 96, 28, 17 + rnd() * 7, { under: 0.14 }); }
    for (let i = 0; i < 40; i++) { const [x, y] = disk(ox + 128, 116, 98), R = 11 + rnd() * 5;
      g.fillStyle = hsl(hue + rnd() * 10 - 5, sat, 46 + (i / 40) * 18); g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fill(); } });
  // 6: ketapang kencana: roset daun lebar zaitun-zamrud
  withCellInset(C0 * 6, () => { const ox = C0 * 6;
    for (let i = 0; i < 42; i++) { const [x, y] = disk(ox + 128, 128, 104), a = Math.atan2(y - 128, x - ox - 128);
      leaf(x, y, 26 + rnd() * 12, 12 + rnd() * 4, a, 98 + rnd() * 14, 36 + rnd() * 10, 19 + (i / 42) * 12, { under: 0.14 }); } });
  // 7: bambu tropis: rumpun lanset zaitun-keemasan
  withCellInset(C0 * 7, () => { const ox = C0 * 7;
    for (let i = 0; i < 38; i++) { const [x, y] = disk(ox + 128, 120, 100), a = -Math.PI * 0.5 + (rnd() - 0.5) * 2.1;
      leaf(x, y, 46 + rnd() * 20, 8.2 + rnd() * 3, a, 76 + rnd() * 14, 34 + rnd() * 10, 21 + (i / 38) * 13, { under: 0.12 }); } });
  // 8: tabebuya kuning natural
  withCellInset(C0 * 8, () => { const ox = C0 * 8;
    for (let i = 0; i < 30; i++) { const [x, y] = disk(ox + 128, 122, 100); leaf(x, y, 28 + rnd() * 14, 13 + rnd() * 5, rnd() * 6.28, 92, 28, 17 + rnd() * 7, { under: 0.14 }); }
    for (let i = 0; i < 42; i++) { const [x, y] = disk(ox + 128, 116, 98), R = 11 + rnd() * 5;
      g.fillStyle = hsl(44 + rnd() * 8, 54 + rnd() * 8, 44 + (i / 42) * 18); g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fill(); } });
  // 9: flamboyan natural
  withCellInset(C0 * 9, () => { const ox = C0 * 9;
    for (let i = 0; i < 32; i++) { const [x, y] = disk(ox + 128, 120, 102); leaf(x, y, 26 + rnd() * 12, 11 + rnd() * 4, rnd() * 6.28, 96, 30, 17 + rnd() * 7, { under: 0.12 }); }
    for (let i = 0; i < 38; i++) { const [x, y] = disk(ox + 128, 112, 96), R = 10.5 + rnd() * 4.5;
      g.fillStyle = hsl(10 + rnd() * 14, 60 + rnd() * 8, 38 + (i / 38) * 14); g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fill(); } });
  /* Baris kedua: gugus yang sama dalam ukuran kecil, untuk kartu besar LOD1 dan LOD2.
     Tanpa ini satu daun di pohon jauh tampak selebar satu meter. */
  const twigs = document.createElement('canvas'); twigs.width = CELL * ATLAS_N; twigs.height = CELL; twigs.getContext('2d').drawImage(cv, 0, 0);
  for (let c = 0; c < ATLAS_N; c++) {
    const ox = C0 * c;
    if (c === 3) { g.drawImage(twigs, CELL * c, 0, CELL, CELL, ox, C0, C0, C0); continue; } // pelepah palem tetap utuh
    g.save(); g.beginPath(); g.rect(ox + 6, C0 + 6, C0 - 12, C0 - 12); g.clip();
    for (let i = 0; i < 34; i++) {
      // dari tepi ke tengah, supaya gugus di tengah berada paling depan
      const a = i * 2.39996 + rnd(), r = 92 * Math.sqrt(1 - i / 34) * (0.86 + rnd() * 0.22), size = 78 + rnd() * 26;
      g.save(); g.translate(ox + 128 + Math.cos(a) * r, C0 + 128 + Math.sin(a) * r * 0.94); g.rotate(rnd() * 6.283);
      g.globalAlpha = 1; g.drawImage(twigs, CELL * c, 0, CELL, CELL * 0.86, -size / 2, -size / 2, size, size); g.restore();
    }
    g.restore();
  }
  twigs.width = twigs.height = 0;
  /* Fast 4-pass per-cell RGB alpha-dilation -> zero dark fringe & zero inter-species mip bleed */
  const W = cv.width, H = cv.height;
  const src = new Uint8Array(g.getImageData(0, 0, W, H).data.buffer);
  cv.width = cv.height = 0;
  const rgb = new Uint8Array(src);
  const filled = new Uint8Array(W * H);
  for (let i = 0, p = 0; i < W * H; i++, p += 4) if (src[p + 3] > 8) filled[i] = 1;
  const nextRgb = new Uint8Array(rgb);
  const nextFill = new Uint8Array(filled);
  const dilPasses = 4;
  for (let pass = 0; pass < dilPasses; pass++) {
    for (let c = 0; c < ATLAS_N; c++) {
      const x0 = c * CELL, x1 = x0 + CELL;
      for (let y = 0; y < H; y++) {
        const row = y * W;
        for (let x = x0; x < x1; x++) {
          const idx = row + x;
          if (filled[idx]) continue;
          let sr = 0, sg = 0, sb = 0, cnt = 0;
          if (x > x0 && filled[idx - 1]) { const q = (idx - 1) * 4; sr += rgb[q]; sg += rgb[q + 1]; sb += rgb[q + 2]; cnt++; }
          if (x + 1 < x1 && filled[idx + 1]) { const q = (idx + 1) * 4; sr += rgb[q]; sg += rgb[q + 1]; sb += rgb[q + 2]; cnt++; }
          if (y > 0 && filled[idx - W]) { const q = (idx - W) * 4; sr += rgb[q]; sg += rgb[q + 1]; sb += rgb[q + 2]; cnt++; }
          if (y + 1 < H && filled[idx + W]) { const q = (idx + W) * 4; sr += rgb[q]; sg += rgb[q + 1]; sb += rgb[q + 2]; cnt++; }
          if (cnt > 0) {
            const q = idx * 4;
            nextRgb[q] = (sr / cnt) | 0; nextRgb[q + 1] = (sg / cnt) | 0; nextRgb[q + 2] = (sb / cnt) | 0;
            nextFill[idx] = 1;
          }
        }
      }
    }
    rgb.set(nextRgb); filled.set(nextFill);
  }
  /* Fill any remaining transparent pixels inside each cell with that cell's own alpha-weighted mean RGB (keeps alpha = 0). */
  for (let c = 0; c < ATLAS_N; c++) {
    const x0 = c * CELL, x1 = x0 + CELL;
    let ar = 0, ag = 0, ab = 0, aa = 0;
    for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) {
      const q = (y * W + x) * 4, al = src[q + 3];
      if (al > 8) { ar += src[q] * al; ag += src[q + 1] * al; ab += src[q + 2] * al; aa += al; }
    }
    const mr = aa > 0 ? (ar / aa) | 0 : 64, mg = aa > 0 ? (ag / aa) | 0 : 88, mb = aa > 0 ? (ab / aa) | 0 : 48;
    for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) {
      const idx = y * W + x;
      if (!filled[idx]) { const q = idx * 4; rgb[q] = mr; rgb[q + 1] = mg; rgb[q + 2] = mb; }
      rgb[idx * 4 + 3] = src[idx * 4 + 3];
    }
  }
  const t = new THREE.DataTexture(rgb, W, H, THREE.RGBAFormat);
  t.flipY = true; t.generateMipmaps = true;
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy());
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
})();

// spesifikasi spesies: proporsi + pola percabangan khas
const SPEC = [
  { name: 'angsana', H: 11, r: 0.34, trunk: 0.38, nP: 6, pElev: 0.62, pLen: 0.5, droop: 0.42, nS: 4, sLen: 0.55, nT: 3, cl: 1.55, cell: 0, flex: 1.0, bark: [0.40, 0.35, 0.30], tint: [1, 1, 1] },
  { name: 'trembesi', H: 12.5, r: 0.55, trunk: 0.3, nP: 6, pElev: 0.32, pLen: 0.85, droop: 0.12, nS: 5, sLen: 0.5, nT: 3, cl: 1.75, cell: 1, flex: 0.75, bark: [0.30, 0.25, 0.21], tint: [0.95, 1, 0.95] },
  { name: 'glodokan', H: 13, r: 0.22, trunk: 0.1, nP: 16, pElev: -0.35, pLen: 0.17, droop: 0.9, nS: 2, sLen: 0.6, nT: 0, cl: 1.05, cell: 2, flex: 0.65, bark: [0.36, 0.31, 0.26], tint: [0.92, 0.98, 0.9], column: true },
  { name: 'palem', H: 10, r: 0.24, palm: true, cell: 3, flex: 1.2, bark: [0.55, 0.49, 0.40] },
  { name: 'tabebuya', H: 9, r: 0.28, trunk: 0.4, nP: 4, pElev: 0.85, pLen: 0.48, droop: 0.15, nS: 3, sLen: 0.55, nT: 2, cl: 1.35, cell: 4, flex: 1.0, bark: [0.42, 0.38, 0.33], tint: [1, 1, 1] },
  { name: 'bungur', H: 9.5, r: 0.3, trunk: 0.38, nP: 4, pElev: 0.75, pLen: 0.5, droop: 0.2, nS: 3, sLen: 0.55, nT: 2, cl: 1.4, cell: 5, flex: 1.0, bark: [0.40, 0.36, 0.32], tint: [1, 1, 1] },
  /* spesies tambahan khas Jakarta (bentuk dari foto umum; parameter = interpretasi):
     beringin: batang gemuk, tajuk sangat lebar & rapat; mahoni: tajuk lonjong tegak (pohon peneduh jalan paling umum);
     ketapang: cabang mendatar bertingkat seperti pagoda; pisang: semu-batang pendek, pelepah lebar menjulang (pekarangan kampung) */
  { name: 'beringin', H: 13.5, r: 0.75, trunk: 0.24, nP: 8, pElev: 0.38, pLen: 0.78, droop: 0.22, nS: 5, sLen: 0.5, nT: 3, cl: 2.0, cell: 1, flex: 0.6, bark: [0.42, 0.39, 0.35], tint: [0.82, 0.92, 0.8] },
  { name: 'mahoni', H: 14, r: 0.36, trunk: 0.42, nP: 6, pElev: 0.95, pLen: 0.42, droop: 0.08, nS: 4, sLen: 0.5, nT: 2, cl: 1.5, cell: 0, flex: 0.9, bark: [0.36, 0.28, 0.22], tint: [0.88, 0.96, 0.86] },
  { name: 'ketapang', H: 10, r: 0.3, trunk: 0.1, nP: 12, pElev: 0.06, pLen: 0.42, droop: 0.04, nS: 3, sLen: 0.45, nT: 1, cl: 1.3, cell: 0, flex: 0.9, bark: [0.38, 0.34, 0.3], tint: [1.02, 1.04, 0.92], column: true },
  { name: 'pisang', H: 3.6, r: 0.16, palm: true, nF: [9, 7, 5], fl: 2.3, fw: 0.42, el0: 1.05, cell: 3, flex: 1.6, bark: [0.5, 0.56, 0.36] },
  /* SPEC[10]: Pohon Raksasa Trembesi/Beringin Agung Jakarta (kanopi payung lebar proporsional 18-20 m, bebas cabang gundul menjulur!) */
  { name: 'trembesi_agung', H: 17.5, r: 0.88, trunk: 0.28, nP: 8, pElev: 0.30, pLen: 0.56, droop: 0.22, nS: 5, sLen: 0.52, nT: 3, cl: 2.35, cell: 1, flex: 0.52, bark: [0.34, 0.29, 0.24], tint: [0.80, 0.94, 0.78] },
  /* SPEC[11..15]: Arketipe Botani Urban Jakarta Tambahan (KHUSUS luar Monas — Monas tetap 100% asli!):
     11 ketapang_tier: Ketapang Kencana bertingkat 4 cakram datar khas bulevar & apartemen Jakarta
     12 bambu: rumpun 6 batang bambu melengkung di bantaran kali & taman hutan kota
     13 tabebuya_yel: Tabebuya kuning hangat alami
     14 flamboyan: kanopi payung lebar berbunga merah-jingga bata langka
     15 semak_tropis: perdu & anakan multi-batang understory 2-4.5 m membentuk hutan 3 strata nyata! */
  { name: 'ketapang_tier', H: 10.8, r: 0.26, trunk: 0.36, tiered: true, nP: 4, pElev: 0.06, pLen: 0.44, droop: 0.04, nS: 3, sLen: 0.42, nT: 0, cl: 1.18, cell: 6, flex: 0.85, bark: [0.39, 0.35, 0.30], tint: [0.96, 1.04, 0.90] },
  { name: 'bambu', H: 7.4, r: 0.075, trunk: 0.14, bamboo: true, nP: 6, pElev: 0.88, pLen: 0.75, droop: 0.28, nS: 3, sLen: 0.35, nT: 0, cl: 1.28, cell: 7, flex: 1.25, bark: [0.42, 0.56, 0.24], tint: [1.02, 1.04, 0.86] },
  { name: 'tabebuya_yel', H: 9.4, r: 0.28, trunk: 0.40, nP: 5, pElev: 0.78, pLen: 0.50, droop: 0.18, nS: 3, sLen: 0.54, nT: 2, cl: 1.38, cell: 8, flex: 1.0, bark: [0.40, 0.36, 0.31], tint: [1.0, 0.99, 0.94] },
  { name: 'flamboyan', H: 11.4, r: 0.44, trunk: 0.34, nP: 7, pElev: 0.34, pLen: 0.78, droop: 0.14, nS: 4, sLen: 0.52, nT: 2, cl: 1.65, cell: 9, flex: 0.82, bark: [0.38, 0.34, 0.30], tint: [1.0, 0.96, 0.92] },
  { name: 'semak_tropis', H: 3.5, r: 0.12, trunk: 0.12, shrub: true, nP: 5, pElev: 0.62, pLen: 0.72, droop: 0.22, nS: 3, sLen: 0.55, nT: 0, cl: 1.05, cell: 6, flex: 1.25, bark: [0.35, 0.30, 0.24], tint: [0.90, 1.02, 0.84] },
];
const SPEC_CR = [5.0, 7.0, 1.6, 3.0, 3.5, 3.8, 8.0, 4.5, 4.5, 1.8, 10.5, 4.2, 3.4, 3.8, 6.4, 2.3];
const SPEC_TH = [0.38, 0.30, 0.10, 0.90, 0.40, 0.38, 0.24, 0.42, 0.10, 0.50, 0.28, 0.36, 0.15, 0.40, 0.34, 0.12];
// `slim`: tajuk yang sama persis dengan LOD0, tanpa ranting halus dan dengan lebih sedikit kartu daun.
function genTree(S, seed, lod, slim = false) {
  const rnd = mulberry(seed * 7919 + 17), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const W = { P: [], N: [], C: [], UV: [], WI: [], PH: [], LF: [], I: [] }, L = { P: [], N: [], C: [], UV: [], WI: [], PH: [], LF: [], I: [] };
  const bark = new THREE.Color().setRGB(...S.bark, THREE.SRGBColorSpace), H = S.H * (0.85 + rnd() * 0.3);
  const cellV = v => (v + (lod === 0 ? 1 : 0)) / 2;   // baris atas: daun rinci, baris bawah: gugus kecil
  function tube(pts, radii, rad, wts, ph1, ph2, root) {
    const base = W.P.length / 3; let len = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], t = (i < pts.length - 1 ? pts[i + 1].clone().sub(p) : p.clone().sub(pts[i - 1])).normalize();
      const n1 = new THREE.Vector3().crossVectors(t, Math.abs(t.y) < 0.95 ? V(0, 1, 0) : V(1, 0, 0)).normalize(), n2 = new THREE.Vector3().crossVectors(t, n1);
      if (i) len += p.distanceTo(pts[i - 1]);
      for (let k = 0; k <= rad; k++) { const th = k / rad * Math.PI * 2; let r = radii[i]; if (root && i === 0) r *= 1 + 0.55 * Math.max(0, Math.cos(th * 5 + seed)); if (root && i === 1) r *= 1 + 0.18 * Math.max(0, Math.cos(th * 5 + seed));
        const nn = n1.clone().multiplyScalar(Math.cos(th)).addScaledVector(n2, Math.sin(th)); W.P.push(p.x + nn.x * r, p.y + nn.y * r, p.z + nn.z * r); W.N.push(nn.x, nn.y, nn.z);
        const sh = 0.82 + rnd() * 0.3; W.C.push(bark.r * sh, bark.g * sh, bark.b * sh); W.UV.push(th * radii[i] * 2, len); W.WI.push(...wts[i]); W.PH.push(ph1, ph2); W.LF.push(pts[0].x, pts[0].y, pts[0].z, -1); }
      if (i) { const r0 = base + (i - 1) * (rad + 1), r1 = base + i * (rad + 1); for (let k = 0; k < rad; k++) W.I.push(r0 + k, r0 + k + 1, r1 + k, r0 + k + 1, r1 + k + 1, r1 + k); }
    }
    // ranting tetap dihitung agar urutan acaknya sama, lalu dibuang
    if (slim && radii[0] < 0.075 * Math.max(1, S.r * 2)) for (const [list, size] of [[W.P, 3], [W.N, 3], [W.C, 3], [W.UV, 2], [W.WI, 3], [W.PH, 2], [W.LF, 4]]) list.length = base * size;
    if (slim && W.P.length / 3 === base) while (W.I.length && W.I[W.I.length - 1] >= base) W.I.pop();
  }
  function grow(start, dir, len, segs, droop, jit) { const pts = [start.clone()]; let p = start.clone(); const d = dir.clone().normalize();
    for (let i = 1; i <= segs; i++) { d.y -= droop / segs * 1.3; d.x += (rnd() - 0.5) * jit; d.z += (rnd() - 0.5) * jit; d.normalize(); p = p.clone().addScaledVector(d, len / segs); pts.push(p); } return pts; }
  const along = (pts, t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; return { p: pts[i].clone().lerp(pts[i + 1], u), d: pts[i + 1].clone().sub(pts[i]).normalize() }; };
  const clusters = [];
  const radS = [[7, 5, 4, 3], [4, 3, 3, 3], [3, 3, 3, 3]][lod];
  if (S.palm) { // palem: batang melengkung bercincin + mahkota pelepah ringan
    const tSegs = lod === 2 ? 3 : (lod === 1 ? 4 : 6);
    const pts = grow(V(0, 0, 0), V((rnd() - 0.5) * 0.3, 1, (rnd() - 0.5) * 0.3), H, tSegs, -0.25, 0.08), top = pts[pts.length - 1];
    tube(pts, pts.map((_, i) => S.r * (1.15 - 0.4 * i / tSegs)), radS[0], pts.map(q => [0.08 * S.flex * (q.y / H) ** 2, 0, 0]), 0, 0, true);
    const nF = (S.nF || [10, 7, 5])[lod];
    const segs = lod === 2 ? 2 : (lod === 1 ? 3 : 5);
    for (let f = 0; f < nF; f++) { const az = f / nF * 6.283 + rnd() * 0.3, el = (S.el0 ?? 0.55) - (f % 3) * 0.35 + rnd() * 0.2, fl = (S.fl || 4.6) + rnd() * (S.fl ? 0.5 : 1.2), ph = rnd() * 6.28; let d = V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), p = top.clone();
      const side = V(-Math.sin(az), 0, Math.cos(az)), base = L.P.length / 3;
      const dropStep = lod === 2 ? 0.68 : (lod === 1 ? 0.62 : 0.32);
      for (let i = 0; i <= segs; i++) { const t = i / segs, wd = (S.fw || 0.9) * Math.sin(Math.PI * (0.12 + 0.88 * t)) + 0.08;
        for (const sd of [-1, 1]) { const q = p.clone().addScaledVector(side, sd * wd); L.P.push(q.x, q.y, q.z); const nn = V(0, 1, 0).addScaledVector(d, -0.3).normalize(); L.N.push(nn.x, nn.y, nn.z);
          L.C.push(1, 1, 1); L.UV.push((3 + (sd < 0 ? 0.04 : 0.96)) / ATLAS_N, cellV(THREE.MathUtils.lerp(0.02, 0.98, t))); L.WI.push(0.08 * S.flex, 0.08 + 0.34 * t * t, 0.28 * t, 0); L.PH.push(ph, ph * 1.7); L.LF.push(top.x, top.y, top.z, -2); }
        if (i < segs) { d.y -= dropStep; d.normalize(); p = p.clone().addScaledVector(d, fl / segs); if (i) { const a = base + (i - 1) * 2; L.I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } }
      const a = base + (segs - 1) * 2; L.I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  } else if (S.bamboo) { // rumpun bambu tropis rimbun: batang melengkung halus & berdaun lebat
    const nCulm = lod === 2 ? 3 : (lod === 1 ? 4 : 6);
    for (let c = 0; c < nCulm; c++) {
      const az = (c / nCulm) * 6.283 + rnd() * 0.45, leanOut = 0.09 + rnd() * 0.12;
      const baseP = V(Math.cos(az) * (0.20 + rnd() * 0.24), 0, Math.sin(az) * (0.20 + rnd() * 0.24));
      const cH = H * (0.78 + rnd() * 0.28), ph1 = rnd() * 6.28;
      const pts = grow(baseP, V(Math.cos(az) * leanOut, 1.0, Math.sin(az) * leanOut), cH, lod === 2 ? 2 : (lod === 1 ? 4 : 6), 0.22 + rnd() * 0.14, 0.05);
      const rads = pts.map((_, i) => S.r * (1.12 - 0.62 * i / (pts.length - 1)));
      const wts = pts.map(q => [0.14 * S.flex * (q.y / H) ** 2, 0.16 * S.flex * (q.y / H), 0]);
      tube(pts, rads, lod >= 1 ? 3 : 4, wts, ph1, 0, false);
      const nCl = lod === 2 ? 2 : (lod === 1 ? 4 : 5);
      for (let k = 0; k < nCl; k++) {
        const at = along(pts, 0.38 + 0.60 * (k / Math.max(1, nCl - 1)));
        clusters.push({ c: at.p.clone().add(V((rnd() - 0.5) * 0.65, 0.18, (rnd() - 0.5) * 0.65)), w: [0.14 * S.flex, 0.24 * S.flex, 0.18], ph1, ph2: ph1 + k * 1.4, r: S.cl * (0.88 + rnd() * 0.34) });
      }
    }
    const cc = clusters.reduce((a, q) => a.add(q.c), V(0, 0, 0)).multiplyScalar(1 / Math.max(1, clusters.length));
    let cr = 1; clusters.forEach(q => cr = Math.max(cr, q.c.distanceTo(cc)));
    const T = L, nC = [3, 2, 2][lod], cU0 = S.cell / ATLAS_N, cU1 = (S.cell + 1) / ATLAS_N, pad = 6 / (C0 * ATLAS_N), vPad = 6 / C0;
    for (const q of clusters) { const out = q.c.clone().sub(cc).normalize(), rel = q.c.distanceTo(cc) / cr, ao = 0.68 + 0.32 * THREE.MathUtils.clamp(rel * 0.72 + (q.c.y - cc.y) / cr * 0.38 + 0.24, 0, 1);
      for (let k = 0; k < (slim ? Math.min(nC, 2) : nC); k++) {
        const nrm = lod === 2
          ? (k === 0 ? V(out.x * 0.55, 0.72, out.z * 0.55).normalize() : V(-out.z, 0.28, out.x).normalize())
          : out.clone().lerp(V(rnd() - 0.5, 0.45 + rnd() * 0.4, rnd() - 0.5).normalize(), 0.55).normalize();
        const up = Math.abs(nrm.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0), ta = new THREE.Vector3().crossVectors(nrm, up).normalize().applyAxisAngle(nrm, rnd() * 6.28), tb = new THREE.Vector3().crossVectors(nrm, ta).normalize();
        const sz = q.r * [2.1, 2.45, 2.25][lod], ctr = q.c.clone(), base = T.P.length / 3, shN = out.clone().lerp(V(0, 0.5, 0), 0.32).normalize(), lph = rnd(), tint = 0.88 + rnd() * 0.24;
        [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(([u, v, uu, vv]) => { const pp = ctr.clone().addScaledVector(ta, u * sz / 2).addScaledVector(tb, v * sz / 2);
          T.P.push(pp.x, pp.y, pp.z); T.N.push(shN.x, shN.y, shN.z); const lb = lod === 2 ? 1.08 : 1; T.C.push(ao * tint * S.tint[0] * lb, ao * tint * S.tint[1] * lb, ao * tint * S.tint[2] * lb);
          T.UV.push(THREE.MathUtils.lerp(cU0 + pad, cU1 - pad, uu), cellV(THREE.MathUtils.lerp(vPad, 1 - vPad, vv))); T.WI.push(...q.w); T.PH.push(q.ph1, q.ph2); T.LF.push(ctr.x, ctr.y, ctr.z, lph); });
        T.I.push(base, base + 1, base + 2, base, base + 2, base + 3); } }
  } else if (S.tiered) { // Ketapang Kencana sejati: batang ramping tegak + 4 lapisan cakram cabang horizontal bertingkat pagoda!
    const tSegs = lod === 2 ? 2 : (lod === 1 ? 4 : 6);
    const tPts = grow(V(0, 0, 0), V((rnd() - 0.5) * 0.08, 1, (rnd() - 0.5) * 0.08), H * 0.96, tSegs, 0.02, 0.04);
    const wT = y => 0.10 * S.flex * (y / H) ** 2;
    tube(tPts, tPts.map((_, i) => S.r * (1.25 - 0.72 * i / tSegs)), radS[0], tPts.map(q => [wT(q.y), 0, 0]), 0, 0, true);
    const tiers = lod === 2 ? [[0.46, 0.98], [0.70, 0.88], [0.92, 0.56]] : [[0.44, 0.96], [0.62, 1.05], [0.79, 0.78], [0.95, 0.46]];
    for (let ti = 0; ti < tiers.length; ti++) {
      const [tf, rK] = tiers[ti], at = along(tPts, tf), nB = lod === 2 ? 2 : (lod === 1 ? 5 : 7), ph1 = rnd() * 6.28;
      for (let b = 0; b < nB; b++) {
        const az = (b / nB) * 6.283 + ti * 0.68 + (rnd() - 0.5) * 0.22;
        const bLen = H * S.pLen * rK * (0.86 + rnd() * 0.24);
        const dir = V(Math.cos(az), 0.06 + rnd() * 0.06, Math.sin(az)).normalize();
        const pP = grow(at.p, dir, bLen, lod === 1 ? 2 : 3, 0.03, 0.08);
        const pLast = pP.length - 1;
        if (lod < 2 && (lod === 0 || ti < 3)) {
          tube(pP, pP.map((_, i) => S.r * 0.34 * (1 - 0.65 * i / pLast)), radS[1], pP.map((_, i) => [wT(at.p.y), 0.18 * S.flex * i / pLast, 0]), ph1, 0, false);
        }
        clusters.push({ c: pP[pLast].clone().add(V(0, 0.15, 0)), w: [wT(at.p.y), 0.22 * S.flex, 0.10], ph1, ph2: ph1 + b, r: S.cl * (0.78 + 0.32 * rK) });
        if (lod === 0) clusters.push({ c: pP[2].clone().add(V(0, 0.12, 0)), w: [wT(at.p.y), 0.14 * S.flex, 0.06], ph1, ph2: ph1 + b * 1.7, r: S.cl * 0.85 * rK });
      }
      clusters.push({ c: at.p.clone().add(V(0, 0.28, 0)), w: [wT(at.p.y), 0.10 * S.flex, 0.06], ph1, ph2: ph1 * 1.3, r: S.cl * (lod === 2 ? 1.24 : 1.18) * rK });
    }
    const cc = clusters.reduce((a, q) => a.add(q.c), V(0, 0, 0)).multiplyScalar(1 / Math.max(1, clusters.length));
    let cr = 1; clusters.forEach(q => cr = Math.max(cr, q.c.distanceTo(cc)));
    const T = L, nC = [3, 2, 2][lod], cU0 = S.cell / ATLAS_N, cU1 = (S.cell + 1) / ATLAS_N, pad = 6 / (C0 * ATLAS_N), vPad = 6 / C0;
    for (const q of clusters) { const out = q.c.clone().sub(cc).normalize(), rel = q.c.distanceTo(cc) / cr, ao = 0.62 + 0.38 * THREE.MathUtils.clamp(rel * 0.68 + (q.c.y - cc.y) / cr * 0.48 + 0.26, 0, 1);
      for (let k = 0; k < (slim ? Math.min(nC, 2) : nC); k++) { /* Cakram datar bertingkat pagoda + rok miring 3D agar punya ketebalan dari samping! */
        const nrm = k === 0 ? V((rnd() - 0.5) * 0.22, 0.94, (rnd() - 0.5) * 0.22).normalize() : out.clone().lerp(V(0, 0.42, 0), 0.45).normalize();
        const up = Math.abs(nrm.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0), ta = new THREE.Vector3().crossVectors(nrm, up).normalize().applyAxisAngle(nrm, rnd() * 6.28), tb = new THREE.Vector3().crossVectors(nrm, ta).normalize();
        const sz = q.r * [2.05, 2.38, 1.92][lod], ctr = q.c.clone(), base = T.P.length / 3, shN = out.clone().lerp(V(0, 1, 0), 0.45).normalize(), lph = rnd(), tint = 0.88 + rnd() * 0.24;
        [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(([u, v, uu, vv]) => { const pp = ctr.clone().addScaledVector(ta, u * sz / 2).addScaledVector(tb, v * sz / 2);
          T.P.push(pp.x, pp.y, pp.z); T.N.push(shN.x, shN.y, shN.z); const lb = lod === 2 ? 1.08 : 1; T.C.push(ao * tint * S.tint[0] * lb, ao * tint * S.tint[1] * lb, ao * tint * S.tint[2] * lb);
          T.UV.push(THREE.MathUtils.lerp(cU0 + pad, cU1 - pad, uu), cellV(THREE.MathUtils.lerp(vPad, 1 - vPad, vv))); T.WI.push(...q.w); T.PH.push(q.ph1, q.ph2); T.LF.push(ctr.x, ctr.y, ctr.z, lph); });
        T.I.push(base, base + 1, base + 2, base, base + 2, base + 3); } }
  } else {
    const trunkH = H * (S.column ? 0.92 : S.trunk + 0.15); const tPts = []; let p = V(0, 0, 0), lean = V((rnd() - 0.5) * 0.18, 1, (rnd() - 0.5) * 0.18).normalize();
    for (let i = 0; i <= 6; i++) { tPts.push(p.clone()); lean.x += (rnd() - 0.5) * 0.14; lean.z += (rnd() - 0.5) * 0.14; lean.normalize(); p = p.clone().addScaledVector(lean, trunkH / 6); }
    const tR = tPts.map((_, i) => S.r * (1.25 - 0.75 * i / 6) * (i === 0 ? 1.3 : 1)); const wT = y => 0.11 * S.flex * (y / H) ** 2;
    const sub = a => lod === 2 ? [a[0], a[a.length - 1]] : (lod === 1 && a.length >= 5 ? [a[0], a[Math.floor(a.length * 0.35)], a[Math.floor(a.length * 0.7)], a[a.length - 1]] : a);
    const subB = a => lod === 1 && a.length >= 5 ? [a[0], a[2], a[4]] : sub(a);
    tube(sub(tPts), sub(tR), radS[0], sub(tPts).map(q => [wT(q.y), 0, 0]), 0, 0, true);
    const maxVisBranch = lod === 1 ? Math.min(5, Math.ceil(S.nP * 0.65)) : S.nP;
    const effNP = lod === 1 ? Math.min(S.nP, S.column ? 8 : 5) : S.nP;
    const effNS = lod === 1 ? Math.min(S.nS, 2) : S.nS;
    for (let j = 0; j < effNP; j++) {
      const ft = S.column ? 0.12 + 0.86 * j / effNP : S.trunk + (1 - S.trunk) * (j + rnd() * 0.7) / effNP, at = along(tPts, Math.min(0.98, ft));
      const az = j * 2.39996 + rnd() * 0.7, el = S.pElev + (rnd() - 0.5) * 0.3, dir = V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).lerp(at.d, S.column ? 0 : 0.15);
      const len = H * S.pLen * (0.75 + rnd() * 0.5) * (S.column ? 1 - 0.5 * ft : 1), ph1 = rnd() * 6.28, r0 = S.r * (S.column ? 0.22 : 0.55) * (1 - 0.4 * ft), w0 = wT(at.p.y);
      const pP = grow(at.p, dir, len, 4, S.droop, 0.3); const wP = i => 0.26 * S.flex * (i / 4) * (len / 5);
      if (lod < 2 && j < maxVisBranch) tube(subB(pP), subB(pP.map((_, i) => r0 * (1 - 0.7 * i / 4))), radS[1], subB(pP.map((_, i) => [w0, wP(i), 0])), ph1, 0, false);
      if (lod === 2 && S.column && j % 2) continue;
      for (let k = 0; k < effNS; k++) {
        const t2 = 0.35 + 0.65 * (k + rnd() * 0.6) / effNS, a2 = along(pP, Math.min(0.99, t2)), ph2 = rnd() * 6.28;
        const d2 = a2.d.clone().applyAxisAngle(V(rnd() - 0.5, 1, rnd() - 0.5).normalize(), (rnd() - 0.5) * 2.2); d2.y += S.column ? -0.4 : 0.25; d2.normalize();
        const len2 = len * S.sLen * (0.7 + rnd() * 0.5), wP0 = wP(t2 * 4), r2 = r0 * 0.45 * (1 - 0.5 * t2);
        const sP = grow(a2.p, d2, len2, 3, S.droop * 1.4, 0.4); const wS = i => 0.32 * S.flex * (i / 3) * (len2 / 3);
        if (lod === 0) tube(sP, sP.map((_, i) => r2 * (1 - 0.65 * i / 3)), radS[2], sP.map((_, i) => [w0, wP0, wS(i)]), ph1, ph2, false);
        const tips = [];
        if (lod === 2) tips.push([sP[2].clone().lerp(sP[3], 0.88), wS(3)]);
        else if (lod === 0 && S.nT) {
          for (let m = 0; m < S.nT; m++) { const t3 = 0.4 + 0.6 * (m + rnd() * 0.5) / S.nT, a3 = along(sP, Math.min(0.99, t3)); const d3 = a3.d.clone().applyAxisAngle(V(rnd() - 0.5, 1, rnd() - 0.5).normalize(), (rnd() - 0.5) * 2.4); d3.y += 0.15; d3.normalize();
            const len3 = len2 * 0.5 * (0.7 + rnd() * 0.6), tP = grow(a3.p, d3, len3, 2, S.droop * 1.6, 0.5), wS0 = wS(t3 * 3);
            tube(tP, tP.map((_, i) => r2 * 0.35 * (1 - 0.6 * i / 2)), radS[3], tP.map((_, i) => [w0, wP0, wS0 + 0.12 * S.flex * i / 2]), ph1, ph2, false); tips.push([tP[2], wS0 + 0.12 * S.flex]); }
          tips.push([sP[3], wS(3)]);
        } else {
          // LOD1: single outer cluster per secondary branch (eliminates duplicate overlapping sP[3] cards!)
          tips.push([sP[3], wS(3)]);
        }
        for (const [tp, wsT] of tips) clusters.push({ c: tp, w: [w0, wP0, wsT + 0.05], ph1, ph2, r: S.cl * (0.75 + rnd() * 0.5) });
      }
      if (!S.column) clusters.push({ c: pP[4].clone().lerp(pP[3], 0.4).add(V(0, S.cl * 0.4, 0)), w: [w0, wP(3.6), 0.04], ph1, ph2: ph1 * 1.3, r: S.cl * 1.25 }); // pengisi tajuk: menutup lubang antar cluster ujung
      /* Akar gantung khas Beringin tua Jakarta (LOD dekat/menengah, 100% alami!) */
      if (S.name === 'beringin' && lod < 2 && j < 5 && rnd() < 0.68) {
        const rootTop = pP[2].clone().lerp(pP[3], 0.4), rootBot = V(rootTop.x + (rnd() - 0.5) * 0.4, 0.05, rootTop.z + (rnd() - 0.5) * 0.4);
        const rPts = [rootTop, rootTop.clone().lerp(rootBot, 0.5).add(V((rnd() - 0.5) * 0.22, 0, (rnd() - 0.5) * 0.22)), rootBot];
        tube(rPts, [0.065, 0.045, 0.055], 3, [[w0 * 0.5, 0.06, 0], [w0 * 0.25, 0.03, 0], [0, 0, 0]], ph1, 0, false);
      }
    }
    // daun: kartu cluster, normal dibengkokkan ke arah luar tajuk (shading volumetrik), AO interior tajuk
    const cc = clusters.reduce((a, q) => a.add(q.c), V(0, 0, 0)).multiplyScalar(1 / Math.max(1, clusters.length)); let cr = 0; clusters.forEach(q => cr = Math.max(cr, q.c.distanceTo(cc))); cr = Math.max(cr, 1);
    if (lod === 2 && clusters.length) { /* [OPSI 1 VOLUMETRIC MULTI-LOBE DOME-CROSS] 4 lobus 3D organik (puncak + 3 perimeter 120°) x 2 kartu miring 45° ortogonal -> volume penuh anti gepeng dengan -47% overdraw! */
      const K = Math.min(clusters.length, S.column ? 4 : (S.shrub ? 3 : 4));
      let apex = clusters[0];
      for (const q of clusters) if (q.c.y > apex.c.y) apex = q;
      const seeds = [apex];
      while (seeds.length < K) { let best = null, bd = -1; for (const q of clusters) { let d = 1e9; for (const s0 of seeds) d = Math.min(d, q.c.distanceTo(s0.c)); if (d > bd) { bd = d; best = q; } } seeds.push(best); }
      const grp = seeds.map(() => []); for (const q of clusters) { let bi = 0, bd = 1e9; seeds.forEach((s0, i) => { const d = q.c.distanceTo(s0.c); if (d < bd) { bd = d; bi = i; } }); grp[bi].push(q); }
      const merged = [];
      grp.forEach(g2 => {
        if (!g2.length) return;
        const c = g2.reduce((a, q) => a.add(q.c), V(0, 0, 0)).multiplyScalar(1 / g2.length);
        let r = 0, wx = 0, wy = 0, wz = 0;
        for (const q of g2) {
          r = Math.max(r, q.c.distanceTo(c) + q.r * 0.72);
          wx = Math.max(wx, q.w[0]); wy += q.w[1]; wz = Math.max(wz, q.w[2]);
        }
        wy /= g2.length;
        merged.push({ c, w: [wx, wy, wz], ph1: g2[0].ph1, ph2: g2[0].ph2, r: Math.max(r, S.cl * 1.08) });
      });
      clusters.length = 0; clusters.push(...merged);
    }
    const T = L, nC = [4, 2, 2][lod], cU0 = S.cell / ATLAS_N, cU1 = (S.cell + 1) / ATLAS_N, pad = 6 / (C0 * ATLAS_N), vPad = 6 / C0;
    for (const q of clusters) {
      const out = q.c.clone().sub(cc).normalize(), rel = q.c.distanceTo(cc) / cr;
      const ao = lod === 2
        ? (0.56 + 0.44 * THREE.MathUtils.clamp(rel * 0.62 + (q.c.y - cc.y) / cr * 0.56 + 0.34, 0, 1))
        : (0.66 + 0.34 * THREE.MathUtils.clamp(rel * 0.8 + (q.c.y - cc.y) / cr * 0.35 + 0.2, 0, 1));
      const baseAz = Math.atan2(out.z, out.x) + (rnd() - 0.5) * 0.35;
      for (let k = 0; k < (slim ? Math.min(nC, 2) : nC); k++) {
        let nrm;
        if (lod === 2) {
          /* Dual 45°-pitched orthogonal dome-cross (ny ~0.55..0.65, azimuth ±90°): tidak pernah rata pancake & tidak pernah tipis edge-on dari kamera iso 35°! */
          const az = baseAz + (k === 0 ? 0.7854 : -0.7854) + (rnd() - 0.5) * 0.22;
          const elev = k === 0 ? (0.62 + rnd() * 0.10) : (0.44 + rnd() * 0.12);
          const hScale = Math.sqrt(Math.max(0.05, 1 - elev * elev));
          nrm = V(Math.cos(az) * hScale, elev, Math.sin(az) * hScale).normalize();
        } else {
          nrm = out.clone().lerp(V(rnd() - 0.5, rnd() - 0.2, rnd() - 0.5).normalize(), 0.55).normalize();
        }
        const up = Math.abs(nrm.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
        const ta = new THREE.Vector3().crossVectors(nrm, up).normalize().applyAxisAngle(nrm, rnd() * 6.28), tb = new THREE.Vector3().crossVectors(nrm, ta).normalize();
        /* LOD2 dome-cross ukuran proporsional (1.76) menutup tajuk padat 3D tanpa melampaui amplop LOD1 */
        const sz = q.r * [2.0, 3.05, 1.82][lod] * (0.90 + rnd() * 0.20);
        const ctr = q.c.clone().addScaledVector(nrm, (rnd() - 0.35) * q.r * (lod === 2 ? 0.16 : 0.6)).addScaledVector(out, lod === 2 ? q.r * 0.08 : 0), base = T.P.length / 3;
        const shN = lod === 2
          ? out.clone().lerp(V(0, 0.48, 0), 0.28).lerp(nrm, 0.18).normalize()
          : out.clone().lerp(nrm, 0.3).normalize();
        const lph = rnd(), tint = 0.85 + rnd() * 0.28;
        [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(([u, v, uu, vv]) => { const pp = ctr.clone().addScaledVector(ta, u * sz / 2).addScaledVector(tb, v * sz / 2);
          T.P.push(pp.x, pp.y, pp.z); T.N.push(shN.x, shN.y, shN.z); const lb = lod === 2 ? 1.10 : 1; T.C.push(ao * tint * S.tint[0] * lb, ao * tint * S.tint[1] * lb, ao * tint * S.tint[2] * lb); T.UV.push(THREE.MathUtils.lerp(cU0 + pad, cU1 - pad, uu), cellV(THREE.MathUtils.lerp(vPad, 1 - vPad, vv)));
          T.WI.push(...q.w); T.PH.push(q.ph1, q.ph2); T.LF.push(ctr.x, ctr.y, ctr.z, lph); });
        T.I.push(base, base + 1, base + 2, base, base + 2, base + 3); } }
  }
  const mk = B => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.N, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(B.C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.UV, 2)); g.setAttribute('aWind', new THREE.Float32BufferAttribute(B.WI, 3));
    g.setAttribute('aPh', new THREE.Float32BufferAttribute(B.PH, 2)); g.setAttribute('aLeaf', new THREE.Float32BufferAttribute(B.LF, 4)); g.setIndex(B.I); g.computeBoundingSphere(); return g; };
  return { wood: mk(W), leaf: L.P.length ? mk(L) : null };
}
return { leafAtlas, tree: (i, lod, slim) => genTree(SPEC[i], 17 + i, lod, slim) };
}
