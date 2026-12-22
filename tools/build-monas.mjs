import { buildSync } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { decodeJakpus, monasView, roadWidths, riverWidths } from '../src/jakpus.js';
import { stitchLines } from '../src/ribbons.js';

// Hanya geometri yang masuk tampilan awal. Browser memproyeksikan bidang
// ini dengan perspektif CSS sebelum JavaScript dan data 3D selesai diunduh.
const data = decodeJakpus(gunzipSync(readFileSync(new URL('../data/jakpus.bin.gz', import.meta.url))));
const { center, height, aspect, fov, bearing, elevation } = monasView;
const rad = Math.PI / 180;
const cos = Math.cos(bearing * rad), sin = Math.sin(bearing * rad);
const focal = .5 / Math.tan(fov * rad / 2);
const pitch = elevation * rad;

function project(points) {
  const path = [];
  for (let i=0; i<points.length; i+=2) {
    const x = points[i] - center[0], z = center[1] - points[i+1];
    path.push([Math.round(x*cos-z*sin), Math.round(x*sin+z*cos)]);
  }
  return path;
}

// Potong menurut cakupan ponsel dan desktop, termasuk ruas yang kedua
// ujungnya berada di luar layar tetapi melintasi bidang pandang.
function visible(path) {
  const xs = path.map(p=>p[0]), zs = path.map(p=>p[1]);
  const x = Math.max(0, Math.min(...xs), -Math.max(...xs));
  const z = Math.max(0, Math.min(...zs), -Math.max(...zs));
  return [[2.6,1], [aspect,aspect/.36]].some(([width,depth]) => {
    const scale = height/2 - Math.min(...zs)*Math.cos(pitch)/(2*focal*depth);
    return x < width*scale+24 && z*Math.sin(pitch) < depth*scale+24;
  });
}

function lines(rows, widths, color) {
  const groups = new Map();
  for (const {pts,w} of stitchLines(rows.map(r=>({pts:r.pts,w:widths[r.cls]})))) {
    const path = project(pts);
    if (!visible(path)) continue;
    if (!groups.has(w)) groups.set(w,[]);
    groups.get(w).push('M'+path.join(' '));
  }
  return [...groups].map(([w,paths]) =>
    `  <path stroke="${color}" stroke-width="${w}" d="${paths.join('')}"/>`);
}

const ponds = data.waterPolys.map(rings=>rings.map(project)).filter(rings=>visible(rings[0]))
  .flatMap(rings=>rings.map(path=>'M'+path.join(' ')+'Z'));
const svg = [
  `<svg aria-hidden="true" viewBox="${-height/2} ${-height/2} ${height} ${height}"`,
  `  style="--span:min(calc(100*var(--dvh)),calc(${(100/aspect).toFixed(5)}*var(--vw)));transform:perspective(calc(var(--span) * ${focal.toFixed(6)})) rotateX(${90-elevation}deg)"`,
  '  fill="none" stroke-linejoin="round" stroke-linecap="round">',
  `  <path fill="#144149" fill-rule="evenodd" d="${ponds.join('')}"/>`,
  ...lines(data.waterLines,riverWidths,'#284b50'),
  ...lines(data.roads,roadWidths,'#505259'),
  ...lines(data.rails.map(r=>({pts:r.pts,cls:0})),[4.2],'#706766'),
  '</svg>'
].join('\n');

const file = new URL('../index.html', import.meta.url);
const html = readFileSync(file,'utf8');
const newline = html.includes('\r\n') ? '\r\n' : '\n';
function between(page,name,text) {
  const start = `<!-- ${name}:start -->`, end = `<!-- ${name}:end -->`;
  const from = page.indexOf(start), to = page.indexOf(end);
  if (from < 0 || to < from) throw Error(`Penanda ${name} tidak ditemukan`);
  return page.slice(0,from+start.length) + newline + text.replaceAll('\n',newline) + newline + page.slice(to);
}
// Undo the browser zoom before the first paint.
const sizing = buildSync({entryPoints:[fileURLToPath(new URL('../src/view-size.js',import.meta.url))],
  bundle:true,minify:true,write:false,format:'iife',target:'es2020'}).outputFiles[0].text.trim();
const output = between(between(html,'monas',svg),'view-size','<script>'+sizing+'</script>');
if (output !== html) writeFileSync(file,output);
