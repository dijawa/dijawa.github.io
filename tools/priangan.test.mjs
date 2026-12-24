import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ll } from '../src/jakpus.js';
import { mapOf, mountains, regions } from '../src/regions.js';
import { plans, rows } from '../src/models/wilayah/priangan.js';

const file=path=>new URL('../'+path,import.meta.url);
function unpack(path){
  const bytes=gunzipSync(readFileSync(file(path+'.bin.gz')));
  return JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
}
const east=unpack('data/metro-priangan'),west=unpack('data/metro');

test('Priangan Timur covers six districts, five cities and eleven sites',()=>{
  const area=regions.find(r=>r.id==='priangan');
  assert.deepEqual(Object.keys(east.areas).sort(),Object.values(area.districts).sort());
  assert.equal(Object.keys(east.areas).length,6);
  assert.ok(east.tiles.length<3000);
  assert.deepEqual(readdirSync(file('assets/metro-priangan/')).sort(),east.tiles.map(t=>'metro-'+t.id+'.bin.gz').sort());
  assert.ok(east.tiles.reduce((n,t)=>n+t.count,0)>1270000);
  assert.deepEqual(rows.map(r=>r.id).sort(),['agungGarut','alunCiamis','banjarKA','cangkuang','cibatuKA','cirahong','garutKA','naga','nusawiru','pantaiPgd','tasikKA']);
  const places=Object.values(area.places).map(([,lon,lat])=>ll(lon,lat));
  assert.equal(places.length,5);
  for(const [x,n] of [...places,...Object.values(plans).map(([x,z])=>[x,-z])]){
    assert.equal(mapOf(x,-n,1000),'priangan');
    assert.ok(east.tiles.some(({bounds:[w,s,e,t]})=>x>=w&&x<=e&&n>=s&&n<=t));
  }
  for(const id of ['papandayan','cikuray','guntur','galunggung','sawal']){
    const m=mountains.find(m=>m.id===id);
    assert.equal(mapOf(m.x,-m.n,1000),'priangan',id);
  }
});

test('the western and northern seams use the existing land vertices',()=>{
  function edges({land}){
    return land.flatMap(ring=>{
      const vertices=[];
      for(let i=0;i<ring.length;i+=2)vertices.push(ring[i]+','+ring[i+1]);
      return vertices.map((p,i)=>[p,vertices.at(i-1)].sort().join('/'));
    });
  }
  const local=new Set(edges(east));
  for(const [name,count] of [['metro',441],['metro-cirebon',471]]){
    assert.ok(edges(name==='metro'?west:unpack('data/'+name)).filter(edge=>local.has(edge)).length>=count,name);
  }
});

test('road and rail tiles connect near Nagreg after metre rounding',()=>{
  for(const name of ['metro','metro-priangan']){
    const {tiles}=name==='metro'?west:east;
    const roads=[];
    for(const {bounds:[w,s,e,n],id} of tiles){
      if(w>117730||s> -96500||e<117480||n< -96512)continue;
      roads.push(...unpack('assets/'+name+'/metro-'+id).roads);
    }
    for(const [code,x,n] of [[5,117727,-96502],[7,117483,-96510]]){
      const meets=roads.some(([type,line])=>type===code&&line.some((v,i)=>
        i%2===0&&Math.hypot(v-x,line[i+1]-n)<=1));
      assert.ok(meets,name+' crossing '+code);
    }
  }
});
