import * as THREE from 'three';
import { BLD_ALBEDO_GLSL, NOISE } from './materials/architecture.js';
import { GROUND_SAMPLERS, WATER_COLOR } from './materials/surface.js';
import { floodShader } from './runoff.js';
import { lampSpacing } from './ribbons.js';
import { cloudShader } from './clouds.js';
import { HOME_VERTEX, shift } from './origin.js';
import { COVER, DRAINED, coverUniforms } from './cover.js';
import { GENERATORS, POWER, night, outage } from './outage.js';

// uniform bersama, diperbarui tiap frame dari main.js
export const G = {
  uFlood:{value:0}, uHour: { value: 7.68 }, uWet: { value: 0 },
  uWind: { value: 1 },
  uTime: { value: 0 },
  uNight: night,
  uOutage: outage,
  uHScale: { value: 1 },
  uShift: shift,
  uHorizon: { value: new THREE.Color('#d4ecfa') },
  uZenith: { value: new THREE.Color('#6aaee6') },
  uSunDir: { value: new THREE.Vector3(.5, .6, -.4).normalize() },
  uSunCol: { value: new THREE.Color(1, 1, 1) },
  uSunAmt: { value: 1 },
  uFlash: { value: 0 },
  // Where the moon stands, and the sun that lights it, also below the horizon.
  uMoonDir: { value: new THREE.Vector3(0,-1,0) }, uMoonSun: { value: new THREE.Vector3(0,1,0) },
  uHaze: { value: 0 },
  // 1 on a computer outside power saving: recessed windows and mirrored sky.
  uFine: { value: 0 },
};

const UNI = `flat varying vec4 vHome; uniform vec2 uShift; uniform float uFlood; uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt; uniform float uFine;\n${POWER}`;
// pantulan langit + kilau matahari untuk permukaan mengilap (kaca, air)
const REFLECT = /* glsl */`
vec3 eye(){return cameraPosition+vec3(vHome.z,0.,vHome.w);}
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - eye());
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;

// Hand-painted finish: uneven coats, faint brush strokes and dust near the ground.
export const PAINT = /* glsl */`
float paint(vec3 p){
  float px = max(fwidth(p.x) + fwidth(p.z), fwidth(p.y));
  float coat = vnoise(vec2(p.x + p.z * .7, p.y * 1.3 + p.z * .4) * .16);
  float brush = mix(vnoise(vec2((p.x - p.z) * .9, p.y * 5.5 + p.x)), .5, smoothstep(.1, .6, px));
  float dust = mix(.80, 1., smoothstep(-.5, 5., p.y));
  return (.89 + .17 * coat + .09 * brush) * dust;
}
`;

// tambal MeshLambertMaterial: varying posisi dunia + kode tambahan
function patch(mat, { vHead = '', vBegin = '', vBody = '', fHead = '', color = '', emissive = '', surface = '', uniforms = {} }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, G, uniforms);
    s.vertexShader = 'varying vec3 vWPos;\n' + UNI + HOME_VERTEX + vHead + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvHome = homeOf(modelMatrix[3].xyz);\n' + vBegin).replace('#include <project_vertex>',
      '#include <project_vertex>\nvec4 wp = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nwp = instanceMatrix * wp;\n#endif\nvWPos = (modelMatrix * wp).xyz + vec3(vHome.z,0.,vHome.w);\n' + vBody);
    s.fragmentShader = 'varying vec3 vWPos;\n' + UNI + NOISE + REFLECT + fHead + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + surface)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emissive);
  };
  const key = vHead + vBegin + vBody + fHead + color + emissive + surface;
  let h = 0; for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
  mat.customProgramCacheKey = () => 'p' + h;
  return mat;
}

// Fasad yang sama untuk poligon pusat dan blok regional. Panjang dihitung dalam meter.
const architecture = /* glsl */ `
uniform sampler2D uWallPBR, uTilePBR;
` + BLD_ALBEDO_GLSL + /* glsl */ `
float winMask, glassLevel, roofAO, rough, bump, metal, zinc, seed, storeys;
vec2 windowCell;
// Glass lies a hand's width behind the wall. x is the side of the opening that
// shows from this angle, y the shade that the edge throws on the glass.
vec2 recess(vec2 wall, vec2 cell, vec2 size, vec2 fw, vec3 N) {
  vec3 T = vec3(-N.z,0.,N.x);
  T *= sign(dFdx(wall.x)*dot(dFdx(vWPos),T) + dFdy(wall.x)*dot(dFdy(vWPos),T) + 1e-9);
  const float deep = .30;
  vec3 V = normalize(vWPos - eye());
  vec2 at = wall + clamp(vec2(dot(V,T),V.y)*deep/max(.12,-dot(V,N)),-1.2,1.2);
  vec2 q = at/cell;
  float seen = bldBoxPulse(q.x,size.x,fw.x/cell.x)*bldBoxPulse(q.y-.08,size.y,fw.y/cell.y);
  float facing = dot(uSunDir,N);
  vec2 s = (at + clamp(vec2(dot(uSunDir,T),uSunDir.y)*deep/max(.12,facing),-1.4,1.4))/cell;
  float sun = bldBoxPulse(s.x,size.x,fw.x/cell.x)*bldBoxPulse(s.y-.08,size.y,fw.y/cell.y);
  return vec2(1.-seen,(1.-sun)*smoothstep(0.,.12,facing)*uSunAmt);
}
vec3 facade(float id, float H, float kind, vec2 wall, vec3 N, float roof, float style) {
  seed = id; storeys = H;
  vec4 win;
  vec3 P = vec3(vWPos.x, vWPos.y/uHScale, vWPos.z);
  vec3 base = bldWallBase(vec4(id,style,roof,H),-1.,P,win);
  vec2 fw = max(fwidth(wall), vec2(.0001));
  float px = max(fwidth(P.x),fwidth(P.z));
  float detail = 1. - smoothstep(.35,1.6,px);
  float level = H > 20. ? 3.85 : 3.4;
  vec2 q = wall / vec2(win.x,level);
  windowCell = floor(q);
  winMask = 0.; glassLevel = win.w; roofAO = 1.; rough = .75; bump = 0.; zinc = 0.; metal = 0.;
  if (roof > .5) {
    bldRoofSurf(id,style,roof,win.w,false,P,px,1.-smoothstep(.04,.23,px),
      1.-smoothstep(.2,1.,px),1.-smoothstep(.35,1.8,px),detail,base,bump,roofAO,rough,zinc);
    return base * roofAO;
  }
  float y = wall.y;
  float panel = bldBoxPulse(q.x,win.y,fw.x/win.x)*bldBoxPulse(q.y-.08,win.z,fw.y/level);
  winMask = kind > 3.5 || y > H - 1.25 || y < .65 ? 0. : panel;
  if (H > 14. && y < 4.8 && y > .65) winMask = bldBoxPulse(wall.x/4.,.88,fw.x/4.);
  if (kind < 3.5) {
    bldWallTypology(id,style,H,0.,wall,fw.x,style>6.5,base,winMask,bump,rough,metal);
    bldMacroBands(H,y,wall.x,level,fw,1.,1.,1.,base);
    bldMacroArtic(id,H,0.,y,wall.x,level,fw,N,vec3(-N.z,0,N.x),base,winMask);
  }
  vec4 plaster = texture2D(uWallPBR, wall * .135 + id);
  base *= mix(.98, (.86 + .27 * plaster.r) * plaster.b,detail);
  vec3 pane = bldGlassTint(id,win.w) * (.74 + .38 * hash12(windowCell + id));
  if (uFine > .5) {
    // Real glass shows the sky, some panes a curtain.
    pane = pane * 1.7 + vec3(.055,.066,.075);
    pane = mix(pane,vec3(.42,.40,.35),.5*step(.86,hash12(windowCell*1.31 + id)) * (1.-win.w));
    float close = (1. - smoothstep(.10,.42,max(fw.x,fw.y))) * step(kind,3.5) * step(.05,win.y) * panel * (H > 14. ? smoothstep(4.8,4.9,y) : 1.);
    if (close > .01) {
      vec2 r = recess(wall,vec2(win.x,level),win.yz,fw,N) * close;
      base *= 1. - .42 * r.x;
      pane *= 1. - .55 * r.y;
      winMask *= 1. - r.x;
    }
  }
  return mix(base,pane,winMask) * mix(.48,1.,smoothstep(0.,5.,y));
}
vec3 illumination(vec3 N) {
  float fres;
  vec3 reflection = skyReflect(N, fres);
  float lit = step(hash12(windowCell + seed), mix(.18,.52,glassLevel));
  float supply = power(vWPos.xz+vHome.xy);
  // Some towers have a generator for a part of their lights.
  if (supply < .5 && storeys > 40. && hash11(seed*3.7) > .45 && uOutage.w > ${GENERATORS.toFixed(1)} + 5.*hash11(seed*1.9)) {
    supply = .8; lit *= step(hash12(windowCell*1.7 + seed),.34);
  }
  vec3 nightColor = mix(vec3(1.,.68,.34),vec3(.79,.89,1.),step(.7,hash11(seed)));
  return winMask * (reflection * (.026 + .24*fres) * (1.-.9*uNight) * (1.-.55*uFine)
    + nightColor * lit * uNight * supply * .94) + reflection * zinc * .045 * (1.-uNight);
}
float roofType(float h) {
  return h < .38 ? 6. : h < .51 ? 6.1 : h < .64 ? 6.18 : h < .71 ? 6.26 :
         h < .85 ? 6.32 : h < .95 ? 6.4 : h < .985 ? 6.52 : 6.8;
}
`;

function architectureMaterial(vHead, vBody, fHead, color, vBegin = '') {
  return patch(new THREE.MeshStandardMaterial({roughness:.78}), {
    vHead, vBody, vBegin, fHead: fHead + architecture, color,
    // Every pane hangs a little differently, so a tower mirrors the sky in pieces.
    emissive: `totalEmissiveRadiance += illumination(normalize(vFacadeN));
      normal = normalize(normal + uFine*winMask*.05*(vec3(hash12(windowCell+seed),hash12(windowCell+seed+3.1),.5)-.5));`,
    surface: 'roughnessFactor = clamp(mix(rough,mix(.28,.09,uFine),winMask),.07,1.); metalnessFactor = clamp(mix(metal + zinc*.15,.82,winMask*uFine),0.,1.);',
  });
}

// Jangan interpolasi ID, tinggi, atau kode material. Selisih kecil karena
// perspektif dapat mengubah hasil hash warna per piksel saat kamera bergerak.
// Koordinat tekstur tetap diinterpolasi untuk posisi jendela dan filter fwidth.
export function buildingMaterial() {
  const vary = 'flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;\n';
  return architectureMaterial(
    'attribute vec4 aInfo; attribute float aU; ' + vary,
    'vInfo = aInfo; vU = aU; vFacadeN = normal;', vary, /* glsl */ `
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`);
}

export function parcelMaterial() {
  const vary = 'varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;\n';
  return architectureMaterial(
    'attribute vec4 aParcel; attribute float aU; ' + vary,
    'vFacadeN=normal; vParcel=aParcel; vU=aU/32.;',vary,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      // The data gives some 190 plain towers the marble of a monument, without
      // a single window. They get one of the usual fronts.
      if(roof<.5 && h>14. && abs(style-4.)<.3){
        float t=hash11(vParcel.x*5.3+2.7);
        style=t<.30 ? 0. : t<.55 ? 2. : t<.80 ? 5. : 3.;
      }
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `);
}

export function districtMaterial() {
  const vary = 'varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;\n';
  return architectureMaterial(vary,`
    float width = length(instanceMatrix[0].xyz);
    float depth = length(instanceMatrix[2].xyz);
    float h = instanceMatrix[1].y;
    vWall = vec2(abs(normal.x) > .5 ? position.z * depth : position.x * width, position.y * h);
    vBlock = vec2(h, instanceMatrix[3].x*.213 + instanceMatrix[3].z*.171);
    vFacadeN = normalize(mat3(instanceMatrix) * (normal / vec3(width,h,depth)));
    // Tall blocks flatten the hipped roof below, so light it as a flat one.
    if (normal.y > .1 && h > 11.) vFacadeN = vec3(0.,1.,0.);
    `,vary,`
    float id = 1. + fract(abs(vBlock.y)) * 49.;
    float H = vBlock.x;
    float roof = vFacadeN.y > .1 ? (H <= 11. ? 2. : 1.) : 0.;
    float style = H <= 11. ? roofType(hash11(id)) : H > 38. && hash11(id*2.) > .38 ? 2. : 5.;
    diffuseColor.rgb = facade(id,H,0.,vWall,vFacadeN,roof,style);
    #ifdef USE_COLOR
    // Roof colour from satellite imagery, with the white walls of PIK.
    if (vColor.r >= 0.) {
      float grain = .86 + .28*vnoise(vWPos.xz*.45 + id);
      if (roof > .5) {
        float px = max(fwidth(vWPos.x),fwidth(vWPos.z));
        float course = roof > 1.5 ? 1. - .16*step(.8,fract(vWPos.y/uHScale*3.2))*(1.-smoothstep(.05,.3,px)) : 1.;
        diffuseColor.rgb = vColor.rgb * grain * course;
      } else {
        float y = vWall.y;
        vec3 plaster = vec3(.79,.78,.75) * (.93 + .07*grain) * mix(.6,1.,smoothstep(0.,4.,y));
        diffuseColor.rgb = mix(plaster,diffuseColor.rgb,winMask);
        // Dark awnings above the shops.
        if (H > 14. && H < 17. && y > 3.9 && y < 4.8) {
          diffuseColor.rgb = mix(vec3(.035,.04,.05),vec3(.16,.05,.04),step(.8,hash11(id*3.1)));
          winMask = 0.;
        }
      }
    }
    #endif`, `
    if (position.y > 1.) {
      float hRoof = instanceMatrix[1].y;
      if (hRoof > 11.) vNormal = normalize(normalMatrix * vec3(0.,1.,0.));
      transformed.y = hRoof > 11. ? 1. : 1. + min(.36, length(instanceMatrix[2].xyz)*.22/hRoof);
    }`);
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
    vec2 local = abs(p + vHome.xy - vec2(-885.,-640.));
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
export function waterMaterial(layer, color = '#2a5d6e', reflK = 1, biome = 1) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  const river = biome === 0;
  return patch(m, {
    vBegin: river ? 'transformed.y+=.37*uFlood+.05*uWet;' : '',
    vHead: river ? 'attribute vec3 aRd; varying vec3 vRd;' : '',
    vBody: river ? 'vRd = aRd;' : '',
    fHead: river ? 'varying vec3 vRd;' : layer === 0 ? '' : DRAINED,
    uniforms: coverUniforms,
    color: layer === 0 ? '' : `${river ? '' : 'if(drained(vWPos.xz))discard;'}
      float _wType = ${biome.toFixed(1)};
      vec3 vWRoad = ${river ? 'vec3(2.*vRd.z,0.,0.)' : 'vec3(0.)'};
      vec2 vWRoad2 = ${river ? 'vec2(0.,1.)' : 'vec2(0.)'};
      vec2 vWUv = ${river ? 'vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))' : 'vWPos.xz'};
      ${WATER_COLOR}
    `,
    emissive: /* glsl */`
  {
    vec2 p = vWPos.xz; float t = uTime;
    float detail = 1.0 - smoothstep(1., 8., max(fwidth(p.x),fwidth(p.y)));
    vec2 g = vec2(sin(p.x * .35 + t * 1.3) + sin(p.x * .13 + p.y * .21 + t * .7), cos(p.y * .31 - t * 1.1) + sin(p.y * .17 - p.x * .09 + t * .9)) * .05;
    g += (vec2(vnoise(p * .45 + t * .4), vnoise(p * .45 - t * .37 + 9.0)) - .5) * .3;
    vec2 rings = fract(p*.48)-.5;
    float rain = uWet * sin(length(rings)*38. - t*13.) * (1.-smoothstep(.08,.48,length(rings)));
    g = g * (.38 + .48*uWind) + vec2(.055,.038)*rain;
    vec3 N = normalize(vec3(g.x * detail, 1.0, g.y * detail));
    float fres;
    vec3 refl = skyReflect(N, fres);
    totalEmissiveRadiance += refl * (0.018 + 0.25 * fres) * (1.0 - 0.6 * uNight) * ${reflK.toFixed(2)};
    ${layer===0?`
    // Swells travelling north from the Indian Ocean. Fade subpixel crests.
    vec2 sea=p+vHome.xy;
    float south=smoothstep(0.,16000.,sea.y-clamp(85000.+sea.x*.22,82000.,210000.));
    float swell=sin(sea.y*.155+t*1.31+2.*sin(sea.x*.023)+.7*sin(sea.x*.081+t*.4));
    float foam=smoothstep(.85,1.,swell)*south*(1.-smoothstep(2.,15.,fwidth(p.y)));
    foam*=smoothstep(.25,.85,vnoise(sea*vec2(.011,.038)+t*.12));
    totalEmissiveRadiance+=vec3(.23,.38,.4)*foam*(.55+.45*g.x)*(1.-.88*uNight);
    `:''}
    totalEmissiveRadiance += vec3(.001, .003, .008) * (1.0 - uNight);
  }
`,
  });
}

// ------------------------------------------------------------------ jalan & rel
// aRd = (jarak sepanjang jalan, posisi melintang, setengah lebar) dalam meter
export function roadMaterial(color, kind, layer) {
  const m = new THREE.MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  if(kind==='rail')m.defines={...m.defines,RELIEF_RAIL:''};
  const body = {
    walk: /* glsl */`
  {
    // Inner edge: the asphalt ends here, but often another road covers it.
    float out_ = abs(vRd.y) - (vRd.z - 3.4), px = max(.001,fwidth(vRd.y)), run = fwidth(vRd.x);
    float fine = 1. - smoothstep(.12,.5,max(px,run));
    vec2 slab = vec2(vRd.x/.6,out_/.6);
    vec2 cell = fract(slab);
    float joint = min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y));
    vec3 stone = vec3(.40,.385,.365)*(.86+.2*fbm(vWPos.xz*.35));
    stone *= 1. - fine*(.26*(1.-smoothstep(.0,.07,joint)) - .10*(h21(floor(slab))-.5));
    // Yellow guiding tiles for blind walkers.
    stone = mix(stone,vec3(.62,.43,.08),.8*(1.-smoothstep(.16,.16+px,abs(out_-1.7))));
    // Black and white kerb, one plain tone from further away.
    float block = mix(step(.5,fract(vRd.x/2.)),.6,smoothstep(.25,.9,run));
    vec3 kerb = mix(vec3(.05),vec3(.68),block);
    stone = mix(kerb,stone,smoothstep(.34,.34+px,out_));
    stone *= 1. - .35*smoothstep(3.1,3.4,out_);
    diffuseColor.rgb = stone*(1.-.3*uWet);
  }`,
    minor: /* glsl */`diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);`,
    flyover: /* glsl */`
      if (vRd.z < .5) {
        diffuseColor.rgb = vec3(.42,.40,.36);
      } else {
        diffuseColor.rgb *= .86 + .27 * fbm(vWPos.xz * .6);
        float lane = (vRd.y + 1.) * .5 * vRd.z;
        float edge = min(lane, vRd.z - lane);
        float stripe = abs(fract(lane + .5) - .5);
        float aa = max(.001, fwidth(lane) * .55);
        float paint = 1. - smoothstep(.022-aa, .022+aa, edge < .22 ? abs(edge-.13) : stripe);
        if (edge >= .22) paint *= step(fract(vRd.x / 9.), .47);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82), paint * .75 * vPaint);
      }`,
    major: /* glsl */`
  diffuseColor.rgb *= 0.78 + 0.36 * fbm(vWPos.xz * 0.6);
  vec3 asphalt = diffuseColor.rgb;
  float curb = smoothstep(vRd.z - .75, vRd.z - .32, abs(vRd.y));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34,.35,.36), .75 * curb);
  {
    float a = vRd.x, ac = abs(vRd.y), hw = vRd.z, mark = 0.0;
    // Integrate stripes over the pixel width. Hard thresholds turn narrow
    // paint into sparkling white dots when zoomed out on a small screen.
    float px=max(.001,fwidth(vRd.y));
    float edge=clamp((.2+.5*px-abs(ac-hw+.9))/px,0.,min(1.,.4/px));
    float dash=step(fract(a/(hw>7.?12.:10.)),.5);
    dash=mix(dash,.5,smoothstep(2.,8.,fwidth(a)));
    float laneDist=hw>7.?abs(ac-hw*.5):ac;
    float lane=clamp((.13+.5*px-laneDist)/px,0.,min(1.,.26/px));
    if (hw > 7.0) {
      float yel=clamp((.15+.5*px-abs(ac-.27))/px,0.,min(1.,.3/px));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .64, .24), yel * .7);
    }
    mark=max(edge,lane*dash);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), mark * .55);
    diffuseColor.rgb = mix(asphalt, diffuseColor.rgb, vPaint);
  }`,
    rail: /* glsl */`
  {
    float a = vRd.x, ac = ${kind==='dualRail' ? 'abs(abs(vRd.y)-2.05)' : 'abs(vRd.y)'};
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`,
  }[kind==='dualRail' ? 'rail' : kind];
  const major=kind==='major', street=major||kind==='minor';
  const water=street?`
    if(uWet+vDepth>0.){
      vec2 p=vWPos.xz;
      float puddle=smoothstep(.5,.67,vnoise(p*.36)+vnoise(p*1.7)*.12);
      float wet=max(smoothstep(.012,.12,vDepth),uWet*(.13+.77*puddle));
      vec3 normal=normalize(vec3(.045*sin(p.x*4.+uTime*6.),1.,.07*sin(p.y*5.-uTime*4.)));
      float fres;
      vec3 reflection=skyReflect(normal,fres);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.105,.13),.92*wet);
      float ripple=sin(length(fract(p*1.55)-.5)*23.-uTime*8.);
      totalEmissiveRadiance+=wet*reflection*(.12+.52*fres);
      totalEmissiveRadiance+=vDepth*vec3(.10,.24,.29)*(.75+.25*ripple);
    }`:'';
  const lift=street?`float depth=0.;
    if(uFlood>0.){ ${floodShader} }
    vDepth=depth*.36*uFlood;
    transformed.y+=vDepth;`:'';
  const depth=street?'varying float vDepth;':'';
  if(kind==='minor')return patch(m,{vHead:depth,vBegin:lift,fHead:depth,color:body,emissive:water});
  const marked=major||kind==='flyover';
  const vary='varying vec3 vRd;'+(marked?'varying float vPaint;':'');
  return patch(m, {
    vBegin:lift,
    vHead:depth+'attribute vec3 aRd;'+(marked?'attribute float aPaint;':'')+vary,
    vBody:'vRd = aRd;'+(marked?'vPaint = aPaint;':''),
    fHead:depth+vary, color:body,
    emissive:major ? /* glsl */`
      // Alternate kerbs every half period. Modulate the painted asphalt so
      // markings catch more light than tar, and fade unresolved pools at scale.
      const float spacing = ${lampSpacing.toFixed(1)};
      vec2 along = mod(vRd.x + vec2(.5, -.5)*spacing, 2.*spacing) - spacing;
      float across = vRd.z - 1.;
      vec2 side = vRd.y + vec2(-across, across);
      vec2 pools = exp2(-.008 * (along*along + side*side));
      float pool = mix(pools.x + pools.y, .34, smoothstep(5., 20., fwidth(vRd.x)));
      float supply = power(vWPos.xz+vHome.xy);
      totalEmissiveRadiance += uNight * supply * diffuseColor.rgb * vec3(.88,.63,.4) * pool;
      totalEmissiveRadiance+=uNight*supply*uWet*vec3(.69,.4,.14)*dot(exp2(-.065*along*along-.24*side*side),vec2(1.));
      ${water}
    ` : '',
  });
}

// ------------------------------------------------------------------ Bundaran HI
// See models/bundaran-hi.js. All distances are from the middle of the pool.
const LOCAL={vHead:'varying vec3 vAt;',vBody:'vAt=position;',fHead:'varying vec3 vAt;'};
export function petalMaterial(pool,step,edge) {
  return patch(new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8}),{...LOCAL,color:/* glsl */`
    float r=length(vAt.xz), turn=atan(vAt.z,vAt.x)/6.2831853;
    float px=max(.004,max(fwidth(vAt.x),fwidth(vAt.z)));
    vec3 stone=vec3(.64,.44,.225)*(.86+.24*fbm(vAt.xz*.4));
    if(r<${step.toFixed(2)}){
      // Arches that open to the pool. Each one reaches into its neighbours.
      const float COUNT=32.;
      float d=r-${pool.toFixed(1)}, at=turn*COUNT, line=0., wide=6.2831853*r/COUNT;
      for(int k=-1;k<2;k++){
        float away=(at-floor(at)-.5-float(k))*wide;
        float ring=length(vec2(away,min(0.,2.5-d)));
        for(int j=0;j<2;j++)line=max(line,1.-smoothstep(.09,.09+px,abs(ring-(j==0?5.7:3.3))));
      }
      line*=min(1.,.26/px)*smoothstep(.7,.8,d);
      stone=mix(stone,vec3(.085,.040,.022),.95*line);
      if(d<.72)stone=vec3(.40,.30,.19);
    }else{
      // Grooves run all the way round the outer step.
      stone=mix(stone,vec3(.42,.345,.26),.8);
      float groove=min(abs(r-46.9),min(abs(r-47.9),min(abs(r-48.7),abs(r-49.5))));
      stone*=1.-.55*(1.-smoothstep(.07,.07+px,groove))*min(1.,.2/px);
      if(r>${(edge-.45).toFixed(2)})stone=vec3(.52,.50,.46);
    }
    diffuseColor.rgb=stone*(1.-.3*uWet);`});
}
export function basinMaterial() {
  return patch(new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.12}),{...LOCAL,color:/* glsl */`
    vec2 p=vAt.xz; float r=length(p), t=uTime;
    float px=max(fwidth(p.x),fwidth(p.y)), close=1.-smoothstep(.4,2.,px);
    vec3 deep=mix(vec3(.004,.017,.014),vec3(.008,.030,.021),vnoise(p*.09+2.));
    deep*=.88+.24*vnoise(p*.9+t*.25);
    // White water under the inner ring of jets and where the bowl falls.
    float churn=vnoise(p*1.9-t*.9)*.6+vnoise(p*4.3+t*1.7)*.4;
    float foam=smoothstep(3.2,.4,abs(r-8.6))*.85+smoothstep(1.3,.1,abs(r-20.4))*.8+smoothstep(7.,0.,abs(r-14.))*.07;
    foam*=mix(.62,smoothstep(.22,.72,churn),close);
    diffuseColor.rgb=mix(deep,vec3(.72,.80,.82),clamp(foam,0.,.9));`,
  emissive:/* glsl */`{
    // Rings travel out from the falling water.
    vec2 out_=r>.01?p/r:vec2(0.);
    float wave=sin(r*2.6-t*3.1)*exp(-abs(r-20.4)*.11);
    vec2 g=out_*wave*.045+(vec2(vnoise(p*.8+t*.6),vnoise(p*.8-t*.5+7.))-.5)*.16;
    vec3 N=normalize(vec3(g.x*close,1.,g.y*close));
    float fres; vec3 sky=skyReflect(N,fres);
    totalEmissiveRadiance+=sky*(.006+.20*fres)*(1.-.6*uNight)*(1.-clamp(foam,0.,1.));
    float supply=power(vWPos.xz+vHome.xy);
    // Lamps under water by night.
    totalEmissiveRadiance+=uNight*supply*vec3(.10,.30,.34)*(exp(-abs(r-9.)*.35)+.7*exp(-abs(r-20.4)*.5));
  }`});
}
// Water in the air on a surface of revolution: `count` threads around it.
export function sprayMaterial(count,kind) {
  const arc=kind==='arc';
  return patch(new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false,side:THREE.DoubleSide}),{
    vHead:'varying vec2 vAt;',vBody:'vAt=uv;',fHead:'varying vec2 vAt;',color:/* glsl */`
    float at=vAt.x*${count.toFixed(1)}, id=floor(at), up=vAt.y, aa=fwidth(at);
    float off=abs(fract(at)-.5)*2.;
    float wide=${arc?'mix(.13,.27,up)':'mix(.62,.30,up)'};
    float thread=mix(1.-smoothstep(wide-min(aa,wide),wide+aa,off),wide,smoothstep(.6,1.6,aa));
    // Drops run along the thread, thinner towards its end.
    float run=vnoise(vec2(id*7.3,up*${arc?'11.-uTime*3.4':'4.-uTime*4.6'}));
    float jump=${arc?'1.':'smoothstep(1.,.55,up/(.62+.38*vnoise(vec2(id*3.1,uTime*2.3))))'};
    float body=thread*${arc?'mix(.95,.62,up)*(.62+.5*run)':'(.55+.55*run)*jump'}+${arc?'.085':'.10*jump'};
    float supply=power(vWPos.xz+vHome.xy);
    vec3 day=vec3(.80,.88,.92)*(.62+.38*uSunAmt), night=vec3(.62,.84,.95)*mix(.12,.95,supply);
    diffuseColor=vec4(mix(day,night,uNight),clamp(body,0.,.95));`
  });
}

// ------------------------------------------------------------------ halaman kota
// Yards of offices and malls: concrete near the walls, asphalt with marked bays
// further out. The tone follows the ground, not the yard, so two yards that
// overlap look like one.
export function apronMaterial() {
  const vary='varying vec2 vYard; flat varying vec2 vHalf;';
  return patch(new THREE.MeshLambertMaterial({color:'#ffffff',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{
    vHead:vary,
    vBody:'vHalf=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)); vYard=position.xz*vHalf;',
    fHead:vary,
    color:/* glsl */`
      vec2 p=vWPos.xz, edge=vHalf-abs(vYard);
      float rim=min(edge.x,edge.y), px=max(fwidth(p.x),fwidth(p.y));
      float close=1.-smoothstep(.15,.7,px);
      float tar=smoothstep(.40,.60,vnoise(p*.017+3.7));
      float worn=.84+.30*fbm(p*.22);
      vec2 slab=fract(vYard/3.);
      float joint=min(min(slab.x,1.-slab.x),min(slab.y,1.-slab.y));
      vec3 concrete=vec3(.30,.295,.28)*worn*(1.-.22*close*(1.-smoothstep(.0,.03,joint)));
      vec3 asphalt=vec3(.082,.086,.092)*worn;
      // Bays of 2.5 by 5 m along the two long sides.
      float aa=max(.02,px*.6), bay=abs(fract(vYard.x/2.5)-.5)*2.5;
      float line=(1.-smoothstep(.05,.05+aa,1.25-bay))*step(.8,edge.y)*step(edge.y,5.4)*step(3.,edge.x);
      asphalt=mix(asphalt,vec3(.62),line*.7*close);
      vec3 ground=mix(concrete,asphalt,tar);
      // A kerb closes the yard.
      ground=mix(vec3(.42,.41,.39),ground,smoothstep(.22,.22+px,rim));
      diffuseColor.rgb=ground*(1.-.3*uWet);
    `
  });
}
export function hedgeMaterial() {
  return patch(new THREE.MeshLambertMaterial({color:'#ffffff'}),{
    color:`
      float tuft=vnoise(vWPos.xz*2.3+vWPos.y*1.7);
      diffuseColor.rgb=mix(vec3(.022,.058,.014),vec3(.085,.17,.035),tuft)*mix(.55,1.1,smoothstep(.8,1.6,vWPos.y/uHScale));
      // Some beds flower, such as bougainvillea and ixora.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.06,.13),step(.70,vnoise(vWPos.xz*.03))*smoothstep(.58,.8,vnoise(vWPos.xz*4.1)));
    `
  });
}

// ------------------------------------------------------------------ kubah langit
export function skyDome(uniforms) {
  const m = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    vertexShader: 'varying vec3 vDir;\nvoid main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: UNI + cloudShader + /* glsl */`
varying vec3 vDir;
uniform float uHaze;
uniform vec3 uMoonDir, uMoonSun;
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
void main(){
  vec3 d = normalize(vDir);
  float t = clamp(d.y * 1.6 + .05, 0.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(t, .7));
  col = mix(col, uHorizon * .9, clamp(-d.y * 3.0, 0.0, 1.0));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(s, 900.0) * 6.0 + pow(s, 12.0) * .22) * uSunAmt;
  col += vec3(.42,.47,.62) * uFlash;
  vec3 q = floor(d * 420.0);
  col += vec3(step(.9978, h31(q))) * uNight * smoothstep(.0, .25, d.y) * (.5 + .5 * sin(uTime * 2.0 + h31(q + 1.0) * 30.0));
  // The moon with its phase, four times its size as in a photograph.
  if(uMoonDir.y>-.05 && dot(d,uMoonDir)>.9995){
    vec3 across = normalize(cross(vec3(0.,1.,0.), uMoonDir)), over = cross(uMoonDir, across);
    vec2 p = vec2(dot(d, across), dot(d, over)) / .02;
    float r = length(p);
    vec3 n = p.x * across + p.y * over - uMoonDir * sqrt(max(0., 1. - r * r));
    float bright = smoothstep(-.04, .16, dot(n, uMoonSun)), disc = 1. - smoothstep(.93, 1.03, r);
    float seas = .82 + .18 * smoothstep(.35, .65, h31(floor(vec3(p * 2.2 + 9., 1.))) * .5 + .25 + .5 * p.x * p.y);
    col = mix(col, mix(uZenith, vec3(1.,.96,.86) * seas, bright * mix(.45, 1., uNight)), disc * mix(bright * .7, 1., uNight));
  }
  if(uCover>0. && d.y>0.){
    vec2 uv=(cameraPosition.xz+uShift)/2400.+d.xz*.28/(d.y+.08);
    vec4 cloud=cloudAt(uv,0.);
    col=mix(col,cloud.rgb,cloud.a*smoothstep(.0,.14,d.y));
  }
  // Haze hides the clouds near the horizon, the stars and most of the sun.
  col = mix(col, uHorizon, uHaze * (1.0 - .55 * smoothstep(.05, .7, d.y)));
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
export const SURF = { uSurf:{value:null}, uSurfXf:{value:new THREE.Vector4(0,0,1,1)}, uSurfOn:{value:0},
  uMetro:{value:null}, uMetroXf:{value:new THREE.Vector4(0,0,1,1)} };
const GROUND_BASE = /* glsl */`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn;
uniform sampler2D uMetro; uniform vec4 uMetroXf;
vec3 cityGlow=vec3(0.);
float groundRoughness = .82;
`;
const GND = GROUND_BASE + /* glsl */`
vec3 srgbL(vec3 c){ return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
vec3 gRatio(vec2 p, int L) {
  vec3 A, D;
  gndS(float(L),p,A,D);
  groundRoughness = mix(groundRoughness, D.y, .25);
  return gndRatio(A,float(L)) * mix(.72,1.12,D.z) * (.91 + .18*D.x);
}
vec3 lawnCol(vec2 P, out float tuft){
  float clump = vnoise(P * 0.18 + 3.0) * 0.58 + vnoise(P * 0.44 + 1.7) * 0.42;
  tuft = vnoise(P * 0.52 + 5.1) * 0.55 + vnoise(P * 0.96 + 11.4) * 0.45;
  vec3 c = srgbL(mix(vec3(0.22, 0.36, 0.18), vec3(0.36, 0.48, 0.22), clump)) * (0.81 + 0.32 * tuft) * 0.85;
  c = mix(c, srgbL(vec3(0.38, 0.39, 0.22)), smoothstep(0.66, 0.86, vnoise(P * 0.07 + 7.0) * 0.65 + vnoise(P * 0.35) * 0.35) * 0.34);
  vec2 tu = P / 2.4;
  float variety = smoothstep(.30,.70,vnoise(P*.021+11.));
  float wear = smoothstep(.60,.82,vnoise(P*.045+4.))*.5;
  vec3 lawn = mix(gRatio(tu,0),gRatio(tu*.93+.41,1),variety);
  return c * mix(lawn,gRatio(tu*.87,2)*vec3(1.16,.85,.75),wear);
}
`;
// The same land with the grid of another region, without one more texture in the shader.
export function landOf(material, uniforms) {
  const usual = material.onBeforeCompile;
  material.onBeforeCompile = s => {
    usual(s);
    Object.assign(s.uniforms,uniforms);
  };
  return material;
}
export function texGroundMaterial(tex, color, mode, layer = 0) {
  const Material=tex ? THREE.MeshStandardMaterial : THREE.MeshLambertMaterial;
  const m = new Material({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2 });
  // Phones reuse the street and vegetation masks instead of sampling four
  // layers of albedo and surface textures for every ground fragment.
  const lawn = tex ? 'float tuft; vec3 sLawn = lawnCol(P, tuft);' :
    'vec3 sLawn=mix(vec3(.034,.078,.021),vec3(.092,.164,.041),vnoise(P*.095))*(.84+.28*vnoise(P*.38));';
  const body = mode === 'land' ? /* glsl */`
  {
    vec2 P = vWPos.xz;
    vec4 sf = uSurfOn > 0.5 ? texture2D(uSurf, (vec2(P.x, -P.y) + (vec2(vHome.x, -vHome.y) - uSurfXf.xy)) / uSurfXf.zw) : vec4(0.3, 0.3, 0.1, 0.0);
    vec2 mapUV = (vec2(P.x, -P.y) + (vec2(vHome.x, -vHome.y) - uSurfXf.xy)) / uSurfXf.zw;
    // Area di luar peta kepadatan pusat tetap memiliki pekarangan dan lahan hijau.
    float outside = smoothstep(.0, .15, max(abs(mapUV.x-.5),abs(mapUV.y-.5)) - .35);
    float coverage = smoothstep(.0,.32,dot(sf.rgb,vec3(1.)));
    float zone = vnoise(P * .008);
    vec2 metro=texture2D(uMetro,(vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uMetroXf.xy))/uMetroXf.zw).rg;
    float urban=smoothstep(.02,.61,metro.r);
    vec4 district = vec4(.03+.12*urban, urban*(${tex ? '.08+.34*zone' : '.25+.38*zone'}), .78-.53*urban, .0);
    sf = mix(district, sf, coverage * (1.0 - outside));
    float road = sf.r, bld = sf.g, tree = sf.b, rail = sf.a;
    float nBroad = vnoise(P * 0.019 + 2.7);
    float fwP = max(fwidth(P.x), fwidth(P.y));
    ${lawn}
    ${tex ? /* glsl */`
    float nZoneA = vnoise(P * 0.068 + 4.3), nZoneB = vnoise(P * 0.082 + 17.8), nP35 = vnoise(P * 0.35);
    float nMed = nZoneA * 0.38 + nP35 * 0.62;
    float lotIdA = smoothstep(0.18, 0.82, nBroad * 0.55 + nZoneB * 0.45), lotIdB = smoothstep(0.18, 0.82, vnoise(P * 0.027 + 31.4) * 0.7 + nZoneA * 0.3);
    float wCBD = smoothstep(0.45, 0.85, bld);
    float yardG = (1.0 - smoothstep(0.2, 0.6, bld)) * (1.0 - smoothstep(0.15, 0.55, road)) * (0.72 + 0.28 * smoothstep(0.24, 0.72, nZoneA)) * smoothstep(0.25, 0.65, nZoneB * 0.55 + lotIdA * 0.45 + 0.12);
    float vergeG = smoothstep(0.12, 0.3, road) * (1.0 - smoothstep(0.42, 0.7, road)) * (1.0 - wCBD * 0.76) * smoothstep(0.26, 0.68, nZoneA * 0.58 + lotIdA * 0.42) * 0.75;
    float shadeG = smoothstep(0.12, 0.55, tree) * (1.0 - smoothstep(0.45, 0.85, road)) * (1.0 - wCBD * 0.5) * 0.85;
    float wGrass = clamp(max(yardG, max(vergeG, shadeG)), 0.0, 1.0);
    // Hardly any lawn is left between the towers and shops of a dense district.
    float dense = max(smoothstep(.62,.90,metro.r)*outside, wCBD*(1.-outside));
    wGrass *= 1. - uFine * .72 * dense * (1.-smoothstep(.45,.8,tree));
    float wSoil = clamp(max(wGrass * (1.0 - wGrass) * 1.45, smoothstep(0.35, 0.85, tree) * 0.55) * (1.0 - smoothstep(0.5, 0.9, road)), 0.0, 1.0);
    float wGravel = clamp(rail * 1.3, 0.0, 1.0);
    float wAsph = clamp(max(smoothstep(0.45, 0.85, road) * 0.86, smoothstep(0.5, 0.92, lotIdB) * smoothstep(0.15, 0.5, bld) * (1.0 - wGrass * 0.82) * 0.84), 0.0, 1.0);
    float wHard = clamp(1.0 - max(wGrass, wAsph) * 0.92 - wSoil * 0.48 - wGravel * 0.52, 0.06, 1.0);

    vec3 sSoil = srgbL(mix(vec3(0.20, 0.18, 0.14), vec3(0.30, 0.26, 0.20), nMed)) * gRatio(P / 2.3 + 0.2, 3);
    float grv = vnoise(P * 5.8);
    vec3 sGravel = srgbL(mix(vec3(0.37, 0.39, 0.41), vec3(0.49, 0.50, 0.52), nMed)) * (0.86 + 0.24 * grv);
    vec2 Pr = mat2(0.9, -0.4359, 0.4359, 0.9) * P;
    vec2 qc = fract(Pr / 3.0); float jnc = min(min(qc.x, 1.0 - qc.x), min(qc.y, 1.0 - qc.y));
    float detL = 1.0 - smoothstep(0.55, 1.55, fwP);
    vec3 concCool = mix(vec3(0.47, 0.49, 0.51), vec3(0.59, 0.60, 0.61), nP35 * 0.65 + nBroad * 0.35);
    vec3 sHard = srgbL(concCool) * (0.91 + 0.16 * lotIdB) * (0.93 + 0.1 * h21(floor(Pr / 3.0)) * detL) * (1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.026 + fwP / 3.0, jnc)) * detL);
    float mesoA = vnoise(Pr * 0.65 + 2.3) * 0.55 + vnoise(P * 1.35 + 7.1) * 0.45;
    vec3 sAsph = srgbL(mix(vec3(0.21, 0.22, 0.25), vec3(0.31, 0.32, 0.35), nZoneA * 0.5 + nBroad * 0.3 + mesoA * 0.2)) * (0.86 + 0.24 * mesoA);
    sAsph *= 1.0 - 0.18 * smoothstep(0.62, 0.86, nMed);
    // height-lerp: rumput merayap di nat, transisi tidak lurus
    float k0 = max(wLawnWeight(wGrass, 0.52 + 0.28 * tuft), 0.001), k1 = max(wLawnWeight(wSoil, 0.42 + 0.28 * nMed), 0.001);
    float k2 = max(wLawnWeight(wGravel, 0.44 + 0.3 * grv), 0.001), k3 = max(wLawnWeight(wHard, 0.45 - 0.24 * (1.0 - smoothstep(0.0, 0.026, jnc))), 0.001);
    float k4 = max(wLawnWeight(wAsph, 0.46 + 0.18 * mesoA), 0.001);
    float mx = max(max(k0, k1), max(k2, max(k3, k4))) - 0.38;
    float e0 = max(k0 - mx, 0.0), e1 = max(k1 - mx, 0.0), e2 = max(k2 - mx, 0.0), e3 = max(k3 - mx, 0.0), e4 = max(k4 - mx, 0.0);
    vec3 c = (sLawn * e0 + sSoil * e1 + sGravel * e2 + sHard * e3 + sAsph * e4) / max(e0 + e1 + e2 + e3 + e4, 1e-4);
    c *= 0.94 + 0.12 * nZoneB;
    c *= mix(vec3(1.0), vec3(0.84, 0.87, 0.92), smoothstep(0.62, 0.8, nZoneA) * 0.55 * (1.0 - wGrass));
    ` : /* glsl */`
    // Regional density includes nearby streets. A dense grid cell can still
    // contain gardens and bare soil. Keep those separate from mapped asphalt.
    float grain=vnoise(P*.16+5.1);
    float yard=smoothstep(.23,.73,.57*nBroad+.28*grain+.15*zone+.19-.4*bld);
    float lawnWeight=max(tree,yard)*(1.-smoothstep(.19,.62,road))*(1.-rail);
    vec3 paving=mix(vec3(.165,.131,.088),vec3(.28,.253,.209),grain);
    vec3 hard=mix(paving,vec3(.066,.073,.082),smoothstep(.22,.74,road+rail));
    vec3 c=mix(hard,sLawn*1.32,lawnWeight)*(.82+.35*nBroad);
    c*=1.-.18*uWet;
    `}
    // gelap di sela gedung (AO kepadatan)
    c *= 1.0 - 0.22 * smoothstep(0.35, 0.9, bld);
    c *= mix(.68,1.0,coverage * (1.0 - outside));
    if (P.y+vHome.y < -12000.0 && P.x+vHome.x < 10000.) c = mix(sLawn * 1.24,vec3(.35,.30,.20), smoothstep(.52,.83,nBroad));
    // Use the density and road grid when a pixel spans several city blocks.
    float distant=smoothstep(5.,19.,fwP);
    float artery=smoothstep(.51,.73,metro.g);
    float river=1.-smoothstep(.31,.50,metro.g);
    vec3 base=mix(vec3(.081,.15,.065),vec3(.28,.265,.238),urban);
    base*=.78+.4*vnoise(P*.0013);
    vec4 grown=coverAt(P,fwP);
    c=mix(c,grown.rgb,grown.a);
    base=mix(base,grown.rgb,grown.a*(1.-.55*urban));
    base=mix(base,vec3(.035,.093,.099),river);
    base=mix(base,vec3(.46,.427,.34),artery);
    c=mix(c,base,distant);
    cityGlow=uNight*power(vWPos.xz+vHome.xy)*distant*(vec3(.05,.042,.032)*artery+vec3(.085,.048,.017)*urban);
    diffuseColor.rgb = c;
  }` : /* glsl */`
  {
    vec2 P = vWPos.xz;
    ${lawn}
    // warna kelas (makam, lapangan, hutan) relatif terhadap taman biasa
    diffuseColor.rgb = sLawn * diffuseColor.rgb / vec3(0.552, 0.630, 0.392);
    vec4 grown=coverAt(P,max(fwidth(P.x),fwidth(P.y)));
    diffuseColor.rgb=mix(diffuseColor.rgb,grown.rgb,grown.a);
  }`;
  m.defines={...m.defines,LAND_COVER:''};
  return patch(m, {
    fHead: (tex ? GROUND_SAMPLERS + GND : GROUND_BASE) + COVER,
    color: body,
    emissive: 'totalEmissiveRadiance+=cityGlow;',
    surface: 'roughnessFactor=clamp(coverRough<0.?groundRoughness-.32*uWet:coverRough,.16,.98);',
    uniforms: { ...tex, ...SURF, ...coverUniforms }
  });
}

// ------------------------------------------------------------------ pohon: angin + tekstur daun
// Kartu daun memakai normal tajuk agar pencahayaan stabil di kedua sisi.
// Leaves closer than this to the eye are left out, so a driver can see the road.
export const bareLeaves={value:0};
export function treeMaterial(atlas) {
  const m = patch(new THREE.MeshStandardMaterial({
    vertexColors:true, side:THREE.DoubleSide, map:atlas, alphaTest:.35, roughness:1
  }), {
    vHead: 'attribute vec3 aWind; varying float leafU;',
    vBody: 'leafU = uv.x;',
    fHead: 'varying float leafU; uniform float uBare;',
    uniforms: {uBare:bareLeaves},
    vBegin: `
      vec3 ip = (modelMatrix * instanceMatrix[3]).xyz + vec3(vHome.z,0.,vHome.w);
      float phase = fract(dot(floor(ip.xz),vec2(.321,.713))) * 6.28;
      float sway = .68 + .24*sin(ip.x*.019 + ip.z*.015 - uTime) + .20*sin(uTime*1.5 + phase);
      vec2 move = uWind * vec2(.68,.38) * (aWind.x*2.0 + aWind.y*1.05) * sway;
      transformed.xz += move;
      transformed.y -= dot(move,move)/(2.*max(transformed.y,3.4)) + uWet*aWind.y*.44;
    `,
    color: `
      float leafNoise = vnoise(vWPos.xz*.48 + vWPos.y*.36);
      float morning = smoothstep(5.5,7.2,uHour)*(1.-smoothstep(8.4,10.6,uHour));
      float height = smoothstep(1.4,8.8,vWPos.y/uHScale);
      vec3 tint = mix(vec3(.88,1.04,.86),vec3(.92,1.08,.94),morning*.35);
      diffuseColor.rgb *= tint*(.82+.30*leafNoise)*(.72+.34*height)*mix(1.,.7,uWet);
    `,
    // Thin leaves let some sun through, so the far side of a crown is not black.
    emissive: 'if (leafU >= 0.) totalEmissiveRadiance += diffuseColor.rgb*uSunCol*uSunAmt*vec3(.24,.27,.10)*uFine*(1.-uNight);'
  });
  const patchTree = m.onBeforeCompile;
  m.onBeforeCompile = s => {
    patchTree(s);
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>',
      'if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(vNormal);')
      .replace('#include <alphatest_fragment>', 'if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;\nif (leafU >= 0. && uBare > 0. && distance(vWPos,eye()) < uBare*(.8+.4*leafNoise)) discard;');
  };
  return m;
}

export function landmarkMaterial() {
  return patch(new THREE.MeshStandardMaterial({vertexColors:true, side:THREE.DoubleSide,roughness:.7}), {
    vHead:'attribute float aRole; varying float vRole;',
    vBody:'vRole = aRole;',
    fHead:'varying float vRole; float blank,blankPane;\n' + PAINT + BLD_ALBEDO_GLSL.slice(0, BLD_ALBEDO_GLSL.indexOf('void bldMacroBands')),
    color:`
      float role = floor(vRole+.5);
      // Some thirty towers south of the centre came in as bare blocks, all in
      // this one colour. Give them bands of windows.
      vec2 city = vWPos.xz+vHome.xy;
      vec3 face = inverseTransformDirection(vNormal,viewMatrix);
      blank = role==0. && all(lessThan(abs(diffuseColor.rgb-vec3(232.,230.,220.)/255.),vec3(.003)))
        && city.y>600. && city.x>-2300. ? 1. : 0.;
      blankPane = 0.;
      // The arched roofs of the LRT stations above Rasuna Said came in white.
      bool arch = role==0. && all(lessThan(abs(diffuseColor.rgb-vec3(238.,240.,243.)/255.),vec3(.003)))
        && abs(city.x+300.)<500. && city.y>2900. && city.y<5500. && abs(vWPos.y/uHScale-20.3)<2.2;
      diffuseColor.rgb = srgb(diffuseColor.rgb);
      vec2 uv = vec2(vWPos.x+vWPos.z, vWPos.y/uHScale);
      if (role == 2.) { diffuseColor.rgb=vec3(.016,.063,.087); }
      else if (role == 1. || role == 5.) {
        vec2 grid = uv / vec2(2.55,3.7);
        float paneCoverage = bldBoxPulse(grid.x,.87,fwidth(grid.x))*bldBoxPulse(grid.y,.75,fwidth(grid.y));
        vec3 glass = mix(vec3(.025,.051,.094),vec3(.115,.17,.215)*(.82+.36*hash12(floor(grid))),uFine);
        diffuseColor.rgb = mix(role == 5. ? vec3(.67) : vec3(.21,.28,.33),glass,paneCoverage);
      } else {
        diffuseColor.rgb *= (.92 + .13*vnoise(uv*.65)) * paint(vWPos);
        if (arch) {
          // Orange sheets with seams across, and a strip of glass on the ridge.
          float seam = vnoise(vWPos.xz*.21)*.12;
          diffuseColor.rgb = mix(vec3(.60,.165,.045)*(.92+seam),vec3(.36,.43,.46),smoothstep(.9945,.9955,abs(face.y)));
        }
        if (blank>.5) {
          // Slow noise, so that neighbours differ and one tower stays whole.
          float kind = smoothstep(.2,.8,vnoise(city*.008)), y = uv.y-1.;
          vec3 tone = mix(vec3(.50,.47,.42),vec3(.62,.63,.63),kind);
          if (abs(face.y)<.5) {
            vec2 grid = vec2(dot(vWPos.xz,normalize(vec2(-face.z,face.x)+vec2(1e-5))),y)/vec2(3.,3.75);
            vec2 fw = fwidth(grid);
            blankPane = bldBoxPulse(grid.x,mix(.95,.58,kind),fw.x)*bldBoxPulse(grid.y-.06,.60,fw.y)*step(1.,y);
            float pier = bldBoxPulse(grid.x/6.,.95,fw.x/6.);
            blankPane *= pier;
            tone *= mix(1.12,1.,pier)*mix(.62,1.,smoothstep(0.,5.,y));
            vec3 glass = mix(vec3(.030,.055,.085),vec3(.10,.15,.19)*(.8+.4*hash12(floor(grid))),uFine);
            diffuseColor.rgb = mix(tone*(.93+.1*vnoise(uv*.4)),glass,blankPane);
          } else diffuseColor.rgb = tone*.72*(.86+.2*vnoise(vWPos.xz*.35));
        }
      }
    `,
    surface:'if (role == 1. || role == 3.) { roughnessFactor=role==1.?mix(.23,.09,uFine):.23; metalnessFactor=role==1.?mix(.38,.78,uFine):.38; }\nif (blankPane>0.) { roughnessFactor=mix(.7,mix(.23,.09,uFine),blankPane); metalnessFactor=mix(0.,mix(.3,.78,uFine),blankPane); }',
    emissive:`
      float supply = power(vWPos.xz+vHome.xy);
      if (role == 1.) {
        float f;
        totalEmissiveRadiance += skyReflect(inverseTransformDirection(normal,viewMatrix),f) * .064 * (1.-uNight) * (1.-.6*uFine);
        vec2 leaf=floor(uv/vec2(2.55,3.7));
        normal=normalize(normal+uFine*.045*(vec3(hash12(leaf),hash12(leaf+5.7),.5)-.5));
        totalEmissiveRadiance += vec3(.96,.70,.36)*uNight*step(.71,hash12(floor(uv/vec2(2.55,3.7))))
          *(supply<.5 && uOutage.w>${GENERATORS.toFixed(1)}+2. ? .8*step(.6,hash12(floor(uv/vec2(2.55,3.7))+7.3)) : supply);
      }
      if (blankPane>0.) {
        vec2 room=floor(vec2(dot(vWPos.xz,normalize(vec2(-face.z,face.x)+vec2(1e-5)))/2.9,uv.y/3.75));
        totalEmissiveRadiance += blankPane*vec3(.96,.74,.44)*uNight*step(.66,hash12(room))*supply*.8;
      }
      if (role == 3.) totalEmissiveRadiance += vec3(.55,.32,.022)*(.36+uNight*supply);
      if (role == 4.) totalEmissiveRadiance += diffuseColor.rgb * .37 * uNight * supply;
    `
  });
}

// ------------------------------------------------------------------ foto maket
// Depth of field, contact shade, worn edges and grading in one pass. Depth comes
// from the city render, so every building gets the look without new geometry.
export const FinishShader = {
  uniforms: {
    tDiffuse:{value:null}, tDepth:{value:null}, uRes:{value:new THREE.Vector2(1,1)},
    uRange:{value:new THREE.Vector2(1,2)}, uOrtho:{value:0}, uFocus:{value:1}, uView:{value:1},
    uNight:{value:0}, uAmt:{value:1}, uBlur:{value:1}, uReal:{value:0}, uHaze:{value:new THREE.Vector2(1e6,2e6)}
  },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: /* glsl */`
uniform sampler2D tDiffuse;
uniform highp sampler2D tDepth;
uniform vec2 uRes, uRange, uHaze;
uniform float uOrtho, uFocus, uView, uNight, uAmt, uBlur, uReal;
varying vec2 vUv;
float metres(vec2 uv){
  float d = texture2D(tDepth, uv).r;
  return uOrtho > .5 ? mix(uRange.x, uRange.y, d) : uRange.x * uRange.y / (uRange.y - d * (uRange.y - uRange.x));
}
// Distance from the focal plane in picture heights: the same at any zoom.
float blurAt(float z){ return smoothstep(.09, .72, abs(z - uFocus) / uView); }
void main(){
  float z = metres(vUv), focus = blurAt(z);
  float scrim = smoothstep(.77, 1.0, vUv.y) * (1.0 - uReal);
  float coc = max(focus, scrim * .8) * uAmt * (1.0 - uReal);
  vec3 col = texture2D(tDiffuse, vUv).rgb;
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832;
  if (coc > .02) {
    float r = coc * 12.0 * uBlur * uRes.y / 1000.0;
    vec3 acc = col; float wsum = 1.0;
    for (int i = 0; i < TAPS; i++) {
      float rr = sqrt((float(i) + .5) / float(TAPS)), a = float(i) * 2.39996 + jit;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * rr * r / uRes;
      float zs = metres(uv);
      // A sharp roof must not smear over the blurred street behind it.
      float w = zs > z ? 1.0 : clamp(max(blurAt(zs) * uAmt, scrim) / coc * 1.4 - rr + .4, 0.0, 1.0);
      vec3 c = texture2D(tDiffuse, uv).rgb;
      w /= 1.0 + dot(c, vec3(.2126, .7152, .0722)) * .15;
      acc += c * w; wsum += w;
    }
    col = acc / wsum;
  }
  // Opposite depth samples cancel out on flat surfaces. What remains is an
  // inner corner, which gets shade, or an outer edge, which catches light.
  // One screen pixel shows more land further away. Haze takes the shade with it.
  float shown = uReal > .5 && uOrtho < .5 ? uView * z / uFocus : uView;
  float detail = uAmt * (1.0 - smoothstep(1800.0, 6000.0, shown)) * (1.0 - coc);
  detail *= 1.0 - uReal * smoothstep(uHaze.x, mix(uHaze.x, uHaze.y, .5), z);
  if (detail > .02) {
    float shade = 0.0, rim = 0.0;
    for (int i = 0; i < CREASES; i++) {
      float a = (float(i) + jit / 6.2832) * 3.14159 / float(CREASES);
      float px = uRes.y * mix(.006, mix(.021, .040, uReal), fract(float(i) * .618 + jit * .7));
      vec2 o = vec2(cos(a), sin(a)) * px / uRes;
      float reach = px * shown / uRes.y;
      float p = metres(vUv + o) - z, q = metres(vUv - o) - z;
      float near = 1.0 - smoothstep(2.0, 5.0, -min(p, q) / reach);
      shade += near * clamp(-(clamp(p, -3. * reach, 3. * reach) + clamp(q, -3. * reach, 3. * reach)) / reach - .06, 0.0, 1.0);
    }
    vec2 e = vec2(1.4, 0.0) / uRes;
    float fine = 1.4 * shown / uRes.y;
    for (int i = 0; i < 2; i++) {
      vec2 o = i == 0 ? e.xy * vec2(1., 0.) : vec2(0., 1.4 / uRes.y);
      float p = metres(vUv + o) - z, q = metres(vUv - o) - z;
      rim = max(rim, clamp((clamp(p, -4. * fine, 4. * fine) + clamp(q, -4. * fine, 4. * fine)) / fine * .3 - .25, 0.0, 1.0));
    }
    col *= 1.0 - .62 * detail * min(1.0, shade * 1.25 / float(CREASES));
    // Worn edges belong to a model.
    col += (col * .30 + .012) * rim * detail * (1.0 - .8 * uNight) * (1.0 - .85 * uReal);
  }
  col *= 1.0 - .62 * scrim * scrim * uAmt;
  vec2 v = vUv - .5;
  col *= 1.0 - .20 * (1.0 - .6 * uReal) * smoothstep(.42, .95, length(v * vec2(uRes.x / uRes.y, 1.0) * .9));
  // Warm lamp light by day. Night keeps its cooler grade.
  float l = dot(col, vec3(.2126, .7152, .0722));
  col *= mix(vec3(1.045, 1.0, .935), vec3(.88, .9, .96), uNight);
  col = max(mix(vec3(l), col, mix(1.0, mix(1.26, 1.09, uNight), uAmt)), 0.0);
  // AgX alone looks flat without the blur: a little more light and contrast.
  col = mix(col, 1.12 * col * mix(.86, 1.10, smoothstep(.0, .45, l)), uReal * (1.0 - uNight));
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .005837)))) - .5;
  gl_FragColor = vec4(col * (1.0 + grain * mix(.03, .012, uReal)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
};
