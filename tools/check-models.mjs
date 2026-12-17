import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile } from '../src/details.js';
import { buildVehicleGeometries } from '../src/models/traffic-models.js';
import { buildTrains } from '../src/models/trains.js';
import { buildAircraft } from '../src/models/aircraft.js';
import { createHumanGeometry, createMesoHumanGeometry, createHumanPropGeometries } from '../src/models/human-rig-bat.js';
import * as paint from '../src/models/paint.js';

function check(name, geometry) {
  const p = geometry.getAttribute('position');
  assert(p?.count > 0 && p.array.every(Number.isFinite), name);
  const index = geometry.getIndex();
  if (index) {
    assert.equal(index.count % 3, 0, name);
    for (const i of index.array) assert(i < p.count, name);
  }
  geometry.dispose();
}

await MeshoptDecoder.ready;
const read = file => readFileSync(new URL('../assets/landmarks/'+file,import.meta.url));
const manifest = JSON.parse(read('tiles.json'));
assert.equal(gunzipSync(read('coverage.bin.gz')).length,4096*4096);
const names = new Set();
let triangles = 0;
for (const [x,z,layers] of manifest) {
  assert(Math.abs(x)<16 && Math.abs(z)<16 && /^[mbd]+$/.test(layers));
  for (const layer of layers) {
    const name = layer+x+'_'+z+'.bin.gz';
    assert(!names.has(name), name);
    names.add(name);
    const buf = gunzipSync(read(name));
    const geo = decodeTile(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),layer==='b');
    check(name,geo);
    triangles += geo.index.count/3;
  }
}
console.log(manifest.length,'petak,',names.size,'berkas,',triangles,'segitiga');

for (const [kind,collection] of Object.entries({
  jalan: buildVehicleGeometries(paint),
  rel: buildTrains().G,
  udara: buildAircraft(),
  pejalan: { human:createHumanGeometry(), meso:createMesoHumanGeometry(), ...createHumanPropGeometries() }
})) {
  for (const [name,geometry] of Object.entries(collection)) check(kind+'/'+name,geometry);
  console.log(kind,Object.keys(collection).length,'geometri');
}