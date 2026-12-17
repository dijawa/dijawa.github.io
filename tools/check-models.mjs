import * as THREE from 'three';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile, tileScale, partitionTile, selectParts } from '../src/details.js';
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
const rebuild = process.argv.includes('--bounds');
for (const tile of manifest) {
  const [x,z,layers] = tile;
  const bounds = {};
  assert(Math.abs(x)<16 && Math.abs(z)<16 && /^[mbd]+$/.test(layers));
  for (const layer of layers) {
    const name = layer+x+'_'+z+'.bin.gz';
    assert(!names.has(name), name);
    names.add(name);
    const buf = gunzipSync(read(name));
    const geo = decodeTile(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),layer==='b');
    // Atribut flat pada shader gedung harus identik di ketiga sudut segitiga.
    if (layer==='b') {
      const parcel=geo.getAttribute('aParcel').array, indices=geo.index.array;
      for (let i=0;i<indices.length;i+=3) {
        const a=indices[i]*4, b=indices[i+1]*4, c=indices[i+2]*4;
        for (let k=0;k<4;k++) {
          assert(parcel[a+k]===parcel[b+k] && parcel[a+k]===parcel[c+k],name);
        }
      }
    }
    geo.computeBoundingBox();
    const {min,max}=geo.boundingBox;
    min.multiply(tileScale); max.multiply(tileScale);
    bounds[layer]=[...min.toArray().map(Math.floor), ...max.toArray().map(Math.ceil)];
    const center=new THREE.Vector3(x*768,0,z*768);
    partitionTile(geo,center);
    const mesh=new THREE.Mesh(geo,[]);
    selectParts(mesh,{intersectsBox:()=>true});
    assert.deepEqual(geo.groups,[{start:0,count:geo.index.count,materialIndex:0}]);
    selectParts(mesh,{intersectsBox:()=>false});
    assert.equal(mesh.visible,false);
    check(name,geo);
    triangles += geo.index.count/3;
  }
  if (rebuild) tile[3]=bounds;
  else assert.deepEqual(tile[3],bounds,'Batas petak '+x+','+z);
}
if(rebuild)writeFileSync(new URL('../assets/landmarks/tiles.json',import.meta.url),JSON.stringify(manifest));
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