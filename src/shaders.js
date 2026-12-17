// Shader & tekstur prosedural: tanpa file gambar, semua dihitung di GPU.
import * as THREE from 'three';

// uniform bersama, diperbarui tiap frame dari main.js
export const G = {
  uWind: { value: 1 },
  uTime: { value: 0 },
  uNight: { value: 0 },
  uHScale: { value: 1 },
  uHorizon: { value: new THREE.Color('#d4ecfa') },
  uZenith: { value: new THREE.Color('#6aaee6') },
  uSunDir: { value: new THREE.Vector3(.5, .6, -.4).normalize() },
  uSunCol: { value: new THREE.Color(1, 1, 1) },
  uSunAmt: { value: 1 },
};

const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * .5 + vnoise(p * 2.03 + 17.0) * .3 + vnoise(p * 4.01 + 31.0) * .2; }
`;
const UNI = `uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;\n`;
// pantulan langit + kilau matahari untuk permukaan mengilap (kaca, air)
const REFLECT = /* glsl */`
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - cameraPosition);
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;

// tambal MeshLambertMaterial: varying posisi dunia + kode tambahan
function patch(mat, { vHead = '', vBegin = '', vBody = '', fHead = '', color = '', emissive = '', uniforms = {} }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, G, uniforms);
    s.vertexShader = 'varying vec3 vWPos;\n' + UNI + vHead + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vBegin).replace('#include <project_vertex>',
      '#include <project_vertex>\nvec4 wp = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nwp = instanceMatrix * wp;\n#endif\nvWPos = (modelMatrix * wp).xyz;\n' + vBody);
    s.fragmentShader = 'varying vec3 vWPos;\n' + UNI + NOISE + REFLECT + fHead + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emissive);
  };
  const key = vHead + vBegin + vBody + fHead + color + emissive;
  let h = 0; for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
  mat.customProgramCacheKey = () => 'p' + h;
  return mat;
}

// ------------------------------------------------------------------ tekstur genteng
function tileTexture(N = 256) {
  const ph = (ix, iy, p) => { const x = ((ix % p) + p) % p, y = ((iy % p) + p) % p; const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const pvn = (u, v, p) => { const fx = u * p, fy = v * p, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy, ux = tx * tx * (3 - 2 * tx), uy = ty * ty * (3 - 2 * ty);
    const a = ph(ix, iy, p), b = ph(ix + 1, iy, p), c = ph(ix, iy + 1, p), d = ph(ix + 1, iy + 1, p); return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy; };
  const d = new Uint8Array(N * N * 4), q = x => Math.max(0, Math.min(255, Math.round(x * 255)));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, col = Math.floor(u * 10), row = Math.floor(v * 8), fu = (u * 10) % 1, fv = (v * 8) % 1;
    const wave = 0.5 + 0.5 * Math.sin((fu - 0.15) * Math.PI * 2), lip = Math.pow(fv, 0.65);
    const gapV = fv < 0.09 ? 1 - fv / 0.09 : 0, gapU = (fu < 0.07 || fu > 0.93) ? 1 : 0;
    const n = pvn(u, v, 32), jitter = ph(col, row, 10) * 0.16;
    const o = (y * N + x) * 4;
    d[o] = q((wave * 0.48 + lip * 0.52) * (1 - gapV * 0.55) * (1 - gapU * 0.25));
    d[o + 1] = q(pvn(u, v, 64) * 0.6 + n * 0.4);
    d[o + 2] = q((0.72 + 0.28 * lip) * (1 - gapV * 0.38) * (0.88 + 0.12 * wave) * (0.9 + jitter));
    d[o + 3] = q(0.52 + 0.34 * (1 - wave * 0.5) + (n - 0.5) * 0.2 + gapV * 0.2);
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
let TILE = null;

// ------------------------------------------------------------------ gedung
// aInfo = (kaca 0-255, gaya 0-3, tinggi/2 m, seed 0-255) · aU = jarak sepanjang keliling dinding (m)
export function buildingMaterial() {
  return patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
    vHead: 'attribute vec4 aInfo;\nattribute float aU;\nvarying vec4 vInfo;\nvarying float vU;\nvarying vec3 vONrm;\n',
    vBody: 'vInfo = aInfo; vU = aU; vONrm = normal;',
    fHead: 'uniform sampler2D uTile;\nvarying vec4 vInfo;\nvarying float vU;\nvarying vec3 vONrm;\nfloat gWin; float gGlass; vec2 gCell; float gSeed; float aaW;\n',
    color: /* glsl */`
  float ny = abs(vONrm.y);
  float isWall = 1.0 - step(0.3, ny);
  float y = vWPos.y / uHScale;
  float H = vInfo.z * 1.5;
  float style = vInfo.y;
  gSeed = vInfo.w / 255.0;
  gGlass = vInfo.x / 255.0;
  float plain = step(3.5, style);
  float floorH = 3.3 + gSeed * 0.9;
  float bay = (style > 1.5 && style < 2.5 ? 1.5 : 2.4) + fract(gSeed * 7.0) * 1.2;
  // lobi dua lantai untuk gedung tinggi
  float lobby = step(28.0, H) * step(0.5, style);
  float yy = y - lobby * 2.3;
  vec2 q = vec2(vU / bay, yy / floorH);
  gCell = floor(q);
  vec2 f = fract(q);
  float win;
  if (style < 0.5)      win = step(.26, f.x) * step(f.x, .74) * step(.32, f.y) * step(f.y, .8);    // jendela kotak rumah
  else if (style < 1.5) win = step(.03, f.x) * step(f.x, .97) * step(.36, f.y) * step(f.y, .86);   // pita jendela
  else if (style < 2.5) win = step(.06, f.x) * step(f.x, .94) * step(.1, f.y) * step(f.y, .96);    // curtain wall
  else                  win = step(.14, f.x) * step(f.x, .86) * step(.2, f.y) * step(f.y, .88);    // rangka beton
  // anti-aliasing: dari jauh pola jendela diganti rata-ratanya agar tidak berkedip
  float aa = clamp(1.6 - max(fwidth(q.x), fwidth(q.y)) * 2.0, 0.0, 1.0);
  win = mix(style < 0.5 ? 0.22 : style < 1.5 ? 0.47 : style < 2.5 ? 0.79 : 0.45, win, aa);
  float parapet = step(y, H - 1.3);
  // lantai dasar: etalase toko / lobi kaca
  float gh = 3.6 + lobby * 2.3;
  float shop = step(0.5, style) * (1.0 - plain) * step(y, gh) * step(0.5, y) * step(.05, fract(vU / 5.0)) * step(fract(vU / 5.0), .95);
  float upper = mix(1.0, step(gh + 0.6, y), step(0.5, style));
  gWin = isWall * (1.0 - plain) * max(win * parapet * upper, shop);
  aaW = aa;
  // warna dasar dinding: noise plester + garis lantai + noda hujan
  vec3 base = diffuseColor.rgb * (0.93 + 0.1 * vnoise(vec2(vU, y) * 0.9));
  base *= 1.0 - 0.1 * smoothstep(0.55, 0.9, vnoise(vec2(vU * 0.35, y * 0.05 + gSeed * 9.0))) * isWall;
  float slab = isWall * step(0.5, style) * (1.0 - plain) * step(fract(yy / floorH), 0.07) * parapet * step(gh, y);
  base *= 1.0 - 0.32 * slab;
  float ledge = isWall * step(0.5, style) * (1.0 - plain) * step(.88, f.y) * aa;
  base += vec3(.21, .23, .26) * ledge;
  base *= 1.0 - .17 * isWall * smoothstep(H - 2.2, H, y);
  // kaca: gelap kebiruan, gedung tinggi lebih biru-hijau
  vec3 glassTint = mix(vec3(0.025, 0.035, 0.053), vec3(0.029, 0.065, 0.122), gGlass);
  glassTint *= 0.85 + 0.3 * h21(gCell + gSeed * 17.0);
  diffuseColor.rgb = mix(base, glassTint, gWin);
  // gedung kaca: spandrel ikut berwarna kaca, mullion terang
  diffuseColor.rgb = mix(diffuseColor.rgb, glassTint * 1.9, isWall * step(1.5, style) * step(style, 2.5) * (1.0 - gWin) * 0.45 * parapet);
  // atap
  float roof = 1.0 - isWall;
  float sloped = roof * (1.0 - step(0.97, ny));
  if (sloped > 0.5) {
    // koordinat atap: sepanjang lisplang × sepanjang kemiringan (m)
    float slp = vWPos.y / max(sqrt(1.0 - ny * ny), 0.3);
    vec2 tuv = vec2(vU, slp) * 0.24;
    float fw = max(fwidth(tuv.x), fwidth(tuv.y));
    float near = 1.0 - smoothstep(0.08, 0.3, fw);
    vec4 tp = texture2D(uTile, tuv + gSeed * 0.37);
    vec2 xz = vWPos.xz;
    float rn = mix(0.96, 0.84 + 0.26 * vnoise(xz * 0.65 + gSeed * 9.0), clamp(1.6 - fw * 3.0, 0.0, 1.0));
    vec3 c = diffuseColor.rgb;
    if (style < 5.5) {          // genteng tanah liat
      c *= (0.80 + 0.2 * tp.b) * (0.86 + 0.24 * tp.r * near + 0.12 * (1.0 - near)) * rn;
    } else if (style < 6.5) {   // genteng beton modern
      c *= (0.86 + 0.14 * tp.b) * (0.92 + 0.12 * tp.r * near + 0.06 * (1.0 - near)) * rn;
    } else if (style < 7.5) {   // seng / spandek: rusuk menurun + sambungan + karat
      float rib = mix(0.5, 0.5 + 0.5 * sin(vU * 22.0), clamp(1.5 - fwidth(vU * 22.0) * 0.5, 0.0, 1.0));
      float seam = (1.0 - smoothstep(0.0, 0.05, abs(fract(slp * 0.28) - 0.5))) * near;
      float rust = smoothstep(0.42, 0.82, vnoise(xz * 0.38 + gSeed * 5.0) * 0.68 + vnoise(xz * 0.82 + gSeed) * 0.32);
      float galv = step(0.1, c.g) * step(abs(c.r - c.b), 0.05); // hanya seng abu yang berkarat
      c = mix(c, vec3(0.2, 0.05, 0.016), rust * 0.55 * galv);
      c *= (0.86 + 0.2 * rib) * (1.0 - 0.2 * seam) * rn;
    } else {                    // genteng tua kampung berlumut
      float moss = smoothstep(0.48, 0.84, vnoise(xz * 0.32 + gSeed * 2.1) * 0.68 + vnoise(xz * 0.7 + gSeed) * 0.32);
      c = mix(c, vec3(0.073, 0.073, 0.05), moss * 0.52);
      c *= (0.8 + 0.2 * tp.b) * (0.88 + 0.2 * tp.r * near + 0.1 * (1.0 - near)) * rn;
    }
    diffuseColor.rgb = c;
  } else if (roof > 0.5) {
    // dak beton/membran: panel 4,2 m, variasi pelat, noda drainase
    vec2 P = vWPos.xz;
    float n = vnoise(P * 0.15 + gSeed * 7.0) * 0.68 + vnoise(P * 0.31 + gSeed) * 0.32;
    float stain = smoothstep(0.44, 0.76, vnoise(P * 0.06 + gSeed * 3.0) * 0.68 + vnoise(P * 0.13) * 0.32);
    vec2 rg = P / 4.2 + gSeed * vec2(0.31, 0.17), rf = abs(fract(rg) - 0.5);
    float rfw = max(fwidth(rg.x), 1e-4);
    float seam = max(smoothstep(0.47 - rfw * 1.4, 0.5, rf.x), smoothstep(0.47 - rfw * 1.4, 0.5, rf.y)) * (1.0 - smoothstep(0.16, 0.42, rfw));
    float tv = mix(0.99, 0.94 + 0.1 * h21(floor(rg) + gSeed), 1.0 - smoothstep(0.2, 0.6, rfw));
    diffuseColor.rgb *= (0.86 + 0.28 * n) * tv * (1.0 - 0.16 * seam) * (1.0 - 0.26 * stain);
  }
  // ambient occlusion di kaki gedung dan di bawah atap/parapet
  diffuseColor.rgb *= mix(1.0, mix(0.5, 1.0, smoothstep(0.0, 6.0, y)), isWall);
`,
    emissive: /* glsl */`
  {
    vec3 N = normalize(vONrm);
    float fres;
    vec3 refl = skyReflect(N, fres);
    float k = gWin * (0.045 + 0.27 * fres) * (0.3 + 0.7 * gGlass);
    totalEmissiveRadiance += refl * k * (1.0 - 0.85 * uNight);
    // lampu jendela di malam hari
    float r = h21(gCell + vec2(gSeed * 91.0, gSeed * 37.0));
    // sebagian lantai kantor menyala penuh, sisanya acak
    float floorOn = step(h21(vec2(gCell.y, gSeed * 53.0)), 0.25);
    float litP = mix(0.16 + 0.22 * (1.0 - gGlass), 0.9, floorOn * gGlass);
    float lit = gWin * step(r, litP) * uNight;
    vec3 lc = mix(vec3(1.0, 0.7, 0.36), vec3(0.85, 0.93, 1.0), step(0.72, fract(r * 7.3)));
    totalEmissiveRadiance += lc * lit * (0.9 + 0.7 * fract(r * 13.0)) * mix(1.0, 0.45, 1.0 - aaW);
  }
`,
    uniforms: { uTile: { value: TILE || (TILE = tileTexture()) } },
  });
}

// Warna instance adalah warna atap. Ukuran panel fasad dalam meter.
export function districtMaterial() {
  return patch(new THREE.MeshLambertMaterial(), {
    vHead: 'varying vec3 vBlock;\n',
    fHead: 'varying vec3 vBlock;\n',
    vBegin: `
    float h = instanceMatrix[1].y;
    float width = length(instanceMatrix[0].xyz);
    float depth = length(instanceMatrix[2].xyz);
    if (position.y > 1.0) transformed.y = h > 11.0 ? 1.0 : 1.0 + min(.36, depth * .22 / h);
    vBlock = vec3((abs(normal.x) > .5 ? position.z * depth : position.x * width),position.y * h, normal.y);
    `,
    color: `
    if (vBlock.z < .25) {
      vec2 uv = vBlock.xy / vec2(3.1, 3.65);
      vec2 f = fract(uv);
      float aa = 1.0 - smoothstep(.22,.75,max(fwidth(uv.x),fwidth(uv.y)));
      float win = mix(.39, step(.15,f.x)*step(f.x,.85)*step(.23,f.y)*step(f.y,.8),aa);
      diffuseColor.rgb = mix(vec3(.69,.68,.63),vec3(.035,.069,.12),win) * mix(.53,1.0,smoothstep(0.,5.,vBlock.y));
    } else {
      diffuseColor.rgb *= .8 + .35 * vnoise(vWPos.xz * .39);
    }
    `,
    emissive: `
    if (vBlock.z < .25) totalEmissiveRadiance += vec3(.9,.65,.3) * uNight *
      step(.77,h21(floor(vBlock.xy / vec2(3.1,3.65)))) * step(.2,fract(vBlock.y/3.65)) * step(fract(vBlock.y/3.65),.8);
    `,
  });
}

// ------------------------------------------------------------------ tanah, rumput
export function groundMaterial(color, { amt = .12, scale = .08, big = .06, layer = 0, grass = false, plaza = false } = {}) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  return patch(m, {
    color: /* glsl */`
  {
    vec2 p = vWPos.xz;
    float n = fbm(p * ${scale.toFixed(4)});
    float b = fbm(p * 0.0025);
    ${plaza ? `
    vec2 local = abs(p - vec2(-885.,-640.));
    if (max(local.x, local.y) < 182. && min(local.x,local.y) > 24.) {
      float grass = smoothstep(48.,51.,max(local.x,local.y));
      vec3 turf = mix(vec3(.064,.128,.025),vec3(.19,.29,.067),fbm(p * .06));
      diffuseColor.rgb = mix(diffuseColor.rgb,turf,grass);
    }
    ` : ''}

    diffuseColor.rgb *= (1.0 - ${amt.toFixed(3)}) + ${(amt * 2).toFixed(3)} * n;
    diffuseColor.rgb *= (1.0 - ${big.toFixed(3)}) + ${(big * 2).toFixed(3)} * b;
    ${grass ? 'diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.12, 0.9), smoothstep(.55, .7, fbm(p * 0.03)));' : ''}
  }
`,
  });
}

// ------------------------------------------------------------------ air
export function waterMaterial(layer, color = '#2a5d6e', reflK = 1) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  return patch(m, {
    emissive: /* glsl */`
  {
    vec2 p = vWPos.xz; float t = uTime;
    float detail = 1.0 - smoothstep(1., 8., max(fwidth(p.x),fwidth(p.y)));
    vec2 g = vec2(sin(p.x * .35 + t * 1.3) + sin(p.x * .13 + p.y * .21 + t * .7), cos(p.y * .31 - t * 1.1) + sin(p.y * .17 - p.x * .09 + t * .9)) * .05;
    g += (vec2(vnoise(p * .45 + t * .4), vnoise(p * .45 - t * .37 + 9.0)) - .5) * .3;
    vec3 N = normalize(vec3(g.x * detail, 1.0, g.y * detail));
    float fres;
    vec3 refl = skyReflect(N, fres);
    totalEmissiveRadiance += refl * (0.043 + 0.42 * fres) * (1.0 - 0.6 * uNight) * ${reflK.toFixed(2)};
    totalEmissiveRadiance += vec3(0.003, 0.009, 0.022) * (1.0 - uNight);
  }
`,
  });
}

// ------------------------------------------------------------------ jalan & rel
// aRd = (jarak sepanjang jalan, posisi melintang, setengah lebar) dalam meter
export function roadMaterial(color, kind, layer) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  const body = {
    minor: /* glsl */`diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);`,
    major: /* glsl */`
  diffuseColor.rgb *= 0.78 + 0.36 * fbm(vWPos.xz * 0.6);
  float curb = smoothstep(vRd.z - .75, vRd.z - .32, abs(vRd.y));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34,.35,.36), .75 * curb);
  {
    float a = vRd.x, ac = abs(vRd.y), hw = vRd.z, mark = 0.0;
    float edge = step(hw - 1.1, ac) * step(ac, hw - 0.7);
    if (hw > 7.0) {
      float yel = step(.12, ac) * step(ac, .42);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .64, .24), yel * .7);
      float lane = step(abs(ac - hw * .5), .13) * step(fract(a / 12.0), .5);
      mark = max(edge, lane);
    } else {
      mark = max(edge, step(ac, .13) * step(fract(a / 10.0), .5));
    }
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), mark * .55);
  }`,
    rail: /* glsl */`
  {
    float a = vRd.x, ac = abs(vRd.y);
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`,
  }[kind];
  return patch(m, {
    vHead: 'attribute vec3 aRd;\nvarying vec3 vRd;\n', vBody: 'vRd = aRd;',
    fHead: 'varying vec3 vRd;\n', color: body,
  });
}

// ------------------------------------------------------------------ kubah langit
export function skyDome() {
  const m = new THREE.ShaderMaterial({
    uniforms: G, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    vertexShader: 'varying vec3 vDir;\nvoid main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: UNI + /* glsl */`
varying vec3 vDir;
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
void main(){
  vec3 d = normalize(vDir);
  float t = clamp(d.y * 1.6 + .05, 0.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(t, .7));
  col = mix(col, uHorizon * .9, clamp(-d.y * 3.0, 0.0, 1.0));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(s, 900.0) * 6.0 + pow(s, 12.0) * .22) * uSunAmt;
  vec3 q = floor(d * 420.0);
  col += vec3(step(.9978, h31(q))) * uNight * smoothstep(.0, .25, d.y) * (.5 + .5 * sin(uTime * 2.0 + h31(q + 1.0) * 30.0));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), m);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  return dome;
}

// ------------------------------------------------------------------ tanah bertekstur (ambientCG CC0, 4 lapis)
const GTEX = /* glsl */`
uniform sampler2D uGround;
vec3 gtex(vec2 p, float layer){
  vec2 f = fract(p);
  vec2 uv = vec2(f.x, 1.0 - (clamp(f.y, .006, .994) + layer) * .25);
  vec2 dx = dFdx(p), dy = dFdy(p);
  return textureGrad(uGround, uv, vec2(dx.x, dx.y * .25), vec2(dy.x, dy.y * .25)).rgb;
}
`;
// (jarak jalan, kepadatan gedung, tajuk pohon, rel) lalu dicampur "height-lerp"; tekstur CC0 dipakai
// sebagai rasio detail (warna desain × tekstur / rata-rata tekstur) sehingga dari jauh warnanya stabil.
export const SURF = { uSurf: { value: null }, uSurfXf: { value: new THREE.Vector4(0, 0, 1, 1) }, uSurfOn: { value: 0 }, uGAvg: { value: [1, 2, 3, 4].map(() => new THREE.Vector3(.3, .3, .3)) } };
const GND = /* glsl */`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn; uniform vec3 uGAvg[4];
vec3 srgbL(vec3 c){ return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
vec3 gRatio(vec2 p, int L){ return clamp(gtex(p, float(L)) / max(uGAvg[L], vec3(1e-3)), vec3(.35), vec3(2.4)); }
float wLawn(float w, float h){ return w > 0.002 ? (w + h * 0.42) : 0.0; }
vec3 lawnCol(vec2 P, out float tuft){
  float clump = vnoise(P * 0.18 + 3.0) * 0.58 + vnoise(P * 0.44 + 1.7) * 0.42;
  tuft = vnoise(P * 0.52 + 5.1) * 0.55 + vnoise(P * 0.96 + 11.4) * 0.45;
  vec3 c = srgbL(mix(vec3(0.22, 0.36, 0.18), vec3(0.36, 0.48, 0.22), clump)) * (0.81 + 0.32 * tuft) * 0.85;
  c = mix(c, srgbL(vec3(0.38, 0.39, 0.22)), smoothstep(0.66, 0.86, vnoise(P * 0.07 + 7.0) * 0.65 + vnoise(P * 0.35) * 0.35) * 0.34);
  vec2 tu = P / 2.4;
  return c * mix(gRatio(tu, 0), gRatio(tu * 0.93 + 0.41, 1), smoothstep(0.3, 0.7, vnoise(P * 0.021 + 11.0)));
}
`;
export function texGroundMaterial(tex, color, mode, layer = 0) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  const body = mode === 'land' ? /* glsl */`
  {
    vec2 P = vWPos.xz;
    vec4 sf = uSurfOn > 0.5 ? texture2D(uSurf, (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw) : vec4(0.3, 0.3, 0.1, 0.0);
    vec2 mapUV = (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw;
    // Area di luar peta kepadatan pusat tetap memiliki pekarangan dan lahan hijau.
    float outside = smoothstep(.0, .15, max(abs(mapUV.x-.5),abs(mapUV.y-.5)) - .35);
    float coverage = smoothstep(.0,.32,dot(sf.rgb,vec3(1.)));
    float zone = vnoise(P * .008);
    vec4 district = vec4(.13, .13 + .43 * zone, .22 + .24 * (1.0 - zone), .0);
    if (P.y < -12000.0) district = vec4(.03,.05,.7,0.);
    sf = mix(district, sf, coverage * (1.0 - outside));
    float road = sf.r, bld = sf.g, tree = sf.b, rail = sf.a;
    float nZoneA = vnoise(P * 0.068 + 4.3), nZoneB = vnoise(P * 0.082 + 17.8), nBroad = vnoise(P * 0.019 + 2.7), nP35 = vnoise(P * 0.35);
    float nMed = nZoneA * 0.38 + nP35 * 0.62;
    float lotIdA = smoothstep(0.18, 0.82, nBroad * 0.55 + nZoneB * 0.45), lotIdB = smoothstep(0.18, 0.82, vnoise(P * 0.027 + 31.4) * 0.7 + nZoneA * 0.3);
    float wCBD = smoothstep(0.45, 0.85, bld);
    float yardG = (1.0 - smoothstep(0.2, 0.6, bld)) * (1.0 - smoothstep(0.15, 0.55, road)) * (0.72 + 0.28 * smoothstep(0.24, 0.72, nZoneA)) * smoothstep(0.25, 0.65, nZoneB * 0.55 + lotIdA * 0.45 + 0.12);
    float vergeG = smoothstep(0.12, 0.3, road) * (1.0 - smoothstep(0.42, 0.7, road)) * (1.0 - wCBD * 0.76) * smoothstep(0.26, 0.68, nZoneA * 0.58 + lotIdA * 0.42) * 0.75;
    float shadeG = smoothstep(0.12, 0.55, tree) * (1.0 - smoothstep(0.45, 0.85, road)) * (1.0 - wCBD * 0.5) * 0.85;
    float wGrass = clamp(max(yardG, max(vergeG, shadeG)), 0.0, 1.0);
    float wSoil = clamp(max(wGrass * (1.0 - wGrass) * 1.45, smoothstep(0.35, 0.85, tree) * 0.55) * (1.0 - smoothstep(0.5, 0.9, road)), 0.0, 1.0);
    float wGravel = clamp(rail * 1.3, 0.0, 1.0);
    float wAsph = clamp(max(smoothstep(0.45, 0.85, road) * 0.86, smoothstep(0.5, 0.92, lotIdB) * smoothstep(0.15, 0.5, bld) * (1.0 - wGrass * 0.82) * 0.84), 0.0, 1.0);
    float wHard = clamp(1.0 - max(wGrass, wAsph) * 0.92 - wSoil * 0.48 - wGravel * 0.52, 0.06, 1.0);

    float tuft;
    vec3 sLawn = lawnCol(P, tuft);
    vec3 sSoil = srgbL(mix(vec3(0.20, 0.18, 0.14), vec3(0.30, 0.26, 0.20), nMed)) * gRatio(P / 2.3 + 0.2, 3);
    float grv = vnoise(P * 5.8);
    vec3 sGravel = srgbL(mix(vec3(0.37, 0.39, 0.41), vec3(0.49, 0.50, 0.52), nMed)) * (0.86 + 0.24 * grv);
    vec2 Pr = mat2(0.9, -0.4359, 0.4359, 0.9) * P;
    vec2 qc = fract(Pr / 3.0); float jnc = min(min(qc.x, 1.0 - qc.x), min(qc.y, 1.0 - qc.y));
    float fwP = max(fwidth(P.x), fwidth(P.y)), detL = 1.0 - smoothstep(0.55, 1.55, fwP);
    vec3 concCool = mix(vec3(0.47, 0.49, 0.51), vec3(0.59, 0.60, 0.61), nP35 * 0.65 + nBroad * 0.35);
    vec3 sHard = srgbL(concCool) * (0.91 + 0.16 * lotIdB) * (0.93 + 0.1 * h21(floor(Pr / 3.0)) * detL) * (1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.026 + fwP / 3.0, jnc)) * detL);
    float mesoA = vnoise(Pr * 0.65 + 2.3) * 0.55 + vnoise(P * 1.35 + 7.1) * 0.45;
    vec3 sAsph = srgbL(mix(vec3(0.21, 0.22, 0.25), vec3(0.31, 0.32, 0.35), nZoneA * 0.5 + nBroad * 0.3 + mesoA * 0.2)) * (0.86 + 0.24 * mesoA);
    sAsph *= 1.0 - 0.18 * smoothstep(0.62, 0.86, nMed);
    // height-lerp: rumput merayap di nat, transisi tidak lurus
    float k0 = max(wLawn(wGrass, 0.52 + 0.28 * tuft), 0.001), k1 = max(wLawn(wSoil, 0.42 + 0.28 * nMed), 0.001);
    float k2 = max(wLawn(wGravel, 0.44 + 0.3 * grv), 0.001), k3 = max(wLawn(wHard, 0.45 - 0.24 * (1.0 - smoothstep(0.0, 0.026, jnc))), 0.001);
    float k4 = max(wLawn(wAsph, 0.46 + 0.18 * mesoA), 0.001);
    float mx = max(max(k0, k1), max(k2, max(k3, k4))) - 0.38;
    float e0 = max(k0 - mx, 0.0), e1 = max(k1 - mx, 0.0), e2 = max(k2 - mx, 0.0), e3 = max(k3 - mx, 0.0), e4 = max(k4 - mx, 0.0);
    vec3 c = (sLawn * e0 + sSoil * e1 + sGravel * e2 + sHard * e3 + sAsph * e4) / max(e0 + e1 + e2 + e3 + e4, 1e-4);
    c *= 0.94 + 0.12 * nZoneB;
    c *= mix(vec3(1.0), vec3(0.84, 0.87, 0.92), smoothstep(0.62, 0.8, nZoneA) * 0.55 * (1.0 - wGrass));
    // gelap di sela gedung (AO kepadatan)
    c *= 1.0 - 0.22 * smoothstep(0.35, 0.9, bld);
    c *= mix(.68,1.0,coverage * (1.0 - outside));
    if (P.y < -12000.0) c = mix(sLawn * 1.24,vec3(.35,.30,.20), smoothstep(.52,.83,nBroad));
    diffuseColor.rgb = c;
  }` : /* glsl */`
  {
    float tuft;
    vec3 c = lawnCol(vWPos.xz, tuft);
    // warna kelas (makam, lapangan, hutan) relatif terhadap taman biasa
    diffuseColor.rgb = c * diffuseColor.rgb / vec3(0.552, 0.630, 0.392);
  }`;
  return patch(m, { fHead: GTEX + GND, color: body, uniforms: { uGround: { value: tex }, ...SURF } });
}

// ------------------------------------------------------------------ pohon: angin + tekstur daun
export function treeMaterial() {
  return patch(new THREE.MeshLambertMaterial(), {
    vBegin: /* glsl */`
#ifdef USE_INSTANCING
  {
    vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    float sw = sin(uTime * 1.3 + ip.x * .05 + ip.z * .07) * .22 + sin(uTime * 2.9 + ip.x * .13 - ip.z * .05) * .07;
    float k = max(position.y - 3.0, 0.0) * .1 * uWind;
    transformed.x += sw * k; transformed.z += sw * .6 * k;
  }
#endif`,
    color: /* glsl */`
  {
    float leaf = vnoise(vWPos.xz * 1.4 + vWPos.y * 1.1) * .6 + vnoise(vWPos.xz * 3.7 - vWPos.y * 2.3) * .4;
    float bunch = vnoise(vWPos.xz * .62 + vWPos.y * .72);
    diffuseColor.rgb *= .52 + .82 * smoothstep(.24, .76, leaf * .52 + bunch * .48);
    diffuseColor.rgb = mix(vec3(.072, .042, .024), diffuseColor.rgb, smoothstep(2.0, 4.5, vWPos.y / uHScale));
    diffuseColor.rgb *= mix(.38, 1.25, smoothstep(3.0, 11.0, vWPos.y / uHScale));
  }`,
  });
}

// ------------------------------------------------------------------ tilt-shift + grading (satu pass)
export const TiltShiftShader = {
  uniforms: {
    tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
    uFocus: { value: .51 }, uBand: { value: .18 }, uMaxPx: { value: 10.5 }, uTopH: { value: .17 }, uAmt: { value: 1 },
  },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */`
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMaxPx, uTopH, uAmt;
varying vec2 vUv;
void main(){
  float scrim = smoothstep(1.0 - uTopH * 1.35, 1.0, vUv.y);
  float coc = max(smoothstep(uBand, uBand + .30, abs(vUv.y - uFocus)), scrim) * uAmt;
  vec3 col = texture2D(tDiffuse, vUv).rgb;
  if (coc > .02) {
    float r = coc * uMaxPx * uRes.y / 1000.0;
    vec3 acc = col; float wsum = 1.0;
    // rotasi acak per piksel (interleaved gradient noise) agar tidak muncul pola cincin
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832;
    for (int i = 0; i < 20; i++) {
      float fi = float(i) + .5, rr = sqrt(fi / 20.0) * r, a = fi * 2.39996 + jit;
      vec3 c = texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * rr / uRes).rgb;
      float w = 1.0 / (1.0 + dot(c, vec3(.2126, .7152, .0722)) * .15);
      acc += c * w; wsum += w;
    }
    col = acc / wsum;
  }
  col *= 1.0 - .81 * scrim * scrim * uAmt;
  vec2 q = vUv - .5;
  col *= 1.0 - .27 * smoothstep(.38, .9, length(q * vec2(uRes.x / uRes.y, 1.0) * .9));
  float l = dot(col, vec3(.2126, .7152, .0722));
  // Bayangan kebiruan dan butiran halus di luar bidang fokus.
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))) - .5;
  col *= vec3(.86,.87,.94);
  col += vec3(.002,.004,.011) * (1.0 - smoothstep(.01,.35,l));
  col = max(mix(vec3(l), col, 1.09) * (1.0 + grain * (.035 + .17 * coc)), 0.0);
  gl_FragColor = vec4(col, 1.0);
}`,
};
