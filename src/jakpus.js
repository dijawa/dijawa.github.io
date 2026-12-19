export const LON0 = 106.83514670871315, LAT0 = -6.181184035345233, KX = 110672.82753326274, KY = 110540;
export const ll = (lon, lat) => [(lon - LON0) * KX, (lat - LAT0) * KY]; // -> [timur, utara] meter
export const roadWidths = [22, 20, 16, 12, 9, 6, 4.5];
export const riverWidths = [16, 10, 3.5];
export const monasView = { center: ll(106.82748, -6.17580), height: 840, bearing: 48, elevation: 35, fov: 9, aspect: 1.35 };

// Dekoder bersama untuk peta awal dan diorama interaktif.
export function decodeJakpus(buf) {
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
