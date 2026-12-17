// Shader & tekstur prosedural: tanpa file gambar, semua dihitung di GPU.
import * as THREE from 'three';

// uniform bersama, diperbarui tiap frame dari main.js
export const G = {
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
const UNI = `uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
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
      '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n' + vBody);
    s.fragmentShader = 'varying vec3 vWPos;\n' + UNI + NOISE + REFLECT + fHead + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emissive);
  };
  const key = vHead + vBegin + vBody + fHead + color + emissive;
  let h = 0; for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
  mat.customProgramCacheKey = () => 'p' + h;
  return mat;
}

// ------------------------------------------------------------------ gedung
// aInfo = (kaca 0-255, gaya 0-3, tinggi/2 m, seed 0-255) · aU = jarak sepanjang keliling dinding (m)
export function buildingMaterial() {
  return patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
    vHead: 'attribute vec4 aInfo;\nattribute float aU;\nvarying vec4 vInfo;\nvarying float vU;\nvarying vec3 vONrm;\n',
    vBody: 'vInfo = aInfo; vU = aU; vONrm = normal;',
    fHead: 'varying vec4 vInfo;\nvarying float vU;\nvarying vec3 vONrm;\nfloat gWin; float gGlass; vec2 gCell; float gSeed; float aaW;\n',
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
  base *= 1.0 - 0.14 * slab;
  // kaca: gelap kebiruan, gedung tinggi lebih biru-hijau
  vec3 glassTint = mix(vec3(0.05, 0.065, 0.08), vec3(0.07, 0.13, 0.18), gGlass);
  glassTint *= 0.85 + 0.3 * h21(gCell + gSeed * 17.0);
  diffuseColor.rgb = mix(base, glassTint, gWin);
  // gedung kaca: spandrel ikut berwarna kaca, mullion terang
  diffuseColor.rgb = mix(diffuseColor.rgb, glassTint * 1.9, isWall * step(1.5, style) * step(style, 2.5) * (1.0 - gWin) * 0.45 * parapet);
  // atap
  float roof = 1.0 - isWall;
  float sloped = roof * (1.0 - step(0.97, ny));
  // genteng: baris mendatar + variasi per genteng
  float row = fract(vWPos.y * 3.2);
  float tile = 0.84 + 0.2 * smoothstep(0.0, 0.85, row) - 0.12 * step(0.88, row);
  tile *= 0.9 + 0.2 * h21(floor(vec2(vWPos.x + vWPos.z, vWPos.y * 3.2) * vec2(2.5, 1.0)));
  tile *= 0.88 + 0.24 * fbm(vWPos.xz * 0.35);
  // dak beton: noda, tambalan, garis sambungan
  float flatR = roof - sloped;
  float conc = 0.86 + 0.22 * fbm(vWPos.xz * 0.45) - 0.1 * smoothstep(0.6, 0.8, fbm(vWPos.xz * 0.12 + 3.0));
  conc -= 0.06 * (step(fract(vWPos.x * 0.25), 0.04) + step(fract(vWPos.z * 0.25), 0.04));
  diffuseColor.rgb *= 1.0 + sloped * (tile - 1.0) + flatR * (conc - 1.0);
  // ambient occlusion di kaki gedung dan di bawah atap/parapet
  diffuseColor.rgb *= mix(1.0, mix(0.5, 1.0, smoothstep(0.0, 6.0, y)), isWall);
`,
    emissive: /* glsl */`
  {
    vec3 N = normalize(vONrm);
    float fres;
    vec3 refl = skyReflect(N, fres);
    float k = gWin * (0.1 + 0.55 * fres) * (0.3 + 0.7 * gGlass);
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
  });
}

// ------------------------------------------------------------------ tanah, rumput
export function groundMaterial(color, { amt = .12, scale = .08, big = .06, layer = 0, grass = false } = {}) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  return patch(m, {
    color: /* glsl */`
  {
    vec2 p = vWPos.xz;
    float n = fbm(p * ${scale.toFixed(4)});
    float b = fbm(p * 0.0025);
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
    vec2 g = vec2(sin(p.x * .35 + t * 1.3) + sin(p.x * .13 + p.y * .21 + t * .7), cos(p.y * .31 - t * 1.1) + sin(p.y * .17 - p.x * .09 + t * .9)) * .05;
    g += (vec2(vnoise(p * .45 + t * .4), vnoise(p * .45 - t * .37 + 9.0)) - .5) * .3;
    vec3 N = normalize(vec3(g.x, 1.0, g.y));
    float fres;
    vec3 refl = skyReflect(N, fres);
    totalEmissiveRadiance += refl * (0.12 + 0.75 * fres) * (1.0 - 0.6 * uNight) * ${reflK.toFixed(2)};
    totalEmissiveRadiance += vec3(0.02, 0.06, 0.09) * (1.0 - uNight);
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
  diffuseColor.rgb *= 0.88 + 0.24 * fbm(vWPos.xz * 0.6);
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
    float rails = step(abs(ac - .72), .07);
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
export function texGroundMaterial(tex, color, mode, layer = 0) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  const body = mode === 'land' ? /* glsl */`
  {
    vec2 w = vWPos.xz;
    vec2 p = w / 16.0;
    float n = fbm(w * .0035), n2 = fbm(w * .018 + 5.0);
    vec3 c = mix(gtex(p, 3.0), gtex(p * 1.31 + .37, 2.0), smoothstep(.38, .66, n));
    c = mix(c, gtex(p * .87 + .11, 1.0), smoothstep(.62, .82, n2) * .55);
    diffuseColor.rgb *= c * 1.6;
  }` : /* glsl */`
  {
    vec2 w = vWPos.xz;
    vec2 p = w / 12.0;
    float n = fbm(w * .012);
    vec3 c = mix(gtex(p, 0.0), gtex(p * 1.17 + .29, 1.0), smoothstep(.35, .7, n));
    c = mix(c, gtex(p * .9, 2.0), smoothstep(.72, .9, fbm(w * .03 + 9.0)) * .5);
    diffuseColor.rgb *= c * 2.2;
  }`;
  return patch(m, { fHead: GTEX, color: body, uniforms: { uGround: { value: tex } } });
}

// ------------------------------------------------------------------ pohon: angin + tekstur daun
export function treeMaterial() {
  return patch(new THREE.MeshLambertMaterial(), {
    vBegin: /* glsl */`
#ifdef USE_INSTANCING
  {
    vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    float sw = sin(uTime * 1.3 + ip.x * .05 + ip.z * .07) * .22 + sin(uTime * 2.9 + ip.x * .13 - ip.z * .05) * .07;
    float k = max(position.y - 3.0, 0.0) * .1;
    transformed.x += sw * k; transformed.z += sw * .6 * k;
  }
#endif`,
    color: /* glsl */`
  {
    float leaf = vnoise(vWPos.xz * 1.4 + vWPos.y * 1.1) * .6 + vnoise(vWPos.xz * 3.7 - vWPos.y * 2.3) * .4;
    diffuseColor.rgb *= .62 + .62 * leaf;
    diffuseColor.rgb *= mix(.55, 1.12, smoothstep(2.0, 9.0, vWPos.y / uHScale));
  }`,
  });
}

// ------------------------------------------------------------------ tilt-shift + grading (satu pass)
export const TiltShiftShader = {
  uniforms: {
    tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
    uFocus: { value: .48 }, uBand: { value: .145 }, uMaxPx: { value: 13 }, uTopH: { value: .16 }, uAmt: { value: 1 },
  },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */`
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMaxPx, uTopH, uAmt;
varying vec2 vUv;
void main(){
  float scrim = smoothstep(1.0 - uTopH * 1.35, 1.0, vUv.y);
  float coc = max(smoothstep(uBand, uBand + .34, abs(vUv.y - uFocus)), scrim) * uAmt;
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
  col *= 1.0 - .42 * scrim * scrim * uAmt;
  vec2 q = vUv - .5;
  col *= 1.0 - .16 * smoothstep(.38, .9, length(q * vec2(uRes.x / uRes.y, 1.0) * .9));
  float l = dot(col, vec3(.2126, .7152, .0722));
  col = max(mix(vec3(l), col, 1.14), 0.0);
  gl_FragColor = vec4(col, 1.0);
}`,
};
