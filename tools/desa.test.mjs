import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { regional } from './all-models.mjs';
import { prepareNetwork } from '../src/transit.js';
import { fitSites, siteCatalog } from '../src/models/sites.js';
import { roadWidths } from '../src/jakpus.js';
import { KINDS, WALKS, desaRows, desaTile, desaWalks, marketDay, marketTurn, pasaranOf } from '../src/desa.js';
import { kotaRegion, kotaTile } from '../src/kota.js';
import { activity } from '../src/pedestrians.js';
import { annexes, desaCell, drawn, gardenPlan, saltWorks } from '../src/models/desa.js';
import { forms, houseLayer, houseParts, houseRows } from '../src/models/rumah.js';
import { chance, codeAt, lookOf, looks, plotFinder, typicalHouses } from '../src/rumah.js';
import { release } from '../src/viewport.js';

const root=new URL('../',import.meta.url),bytes=file=>gunzipSync(readFileSync(new URL(file,root))),json=file=>JSON.parse(bytes(file));
const meta=file=>{const b=bytes(file),end=4+b.readUInt32LE();return {...JSON.parse(b.toString('utf8',4,end)),raw:b,end};};
const files=readdirSync(new URL('data/',root)).filter(f=>f.startsWith('desa-')),data=Object.fromEntries(files.map(f=>[f.slice(5,-7),json('data/'+f)]));
const {sites}=siteCatalog(prepareNetwork(json('data/transit.bin.gz')));
await regional(sites);
const folderOf=region=>['bandung','jabodetabek','cirebon'].includes(region)?'metro':'metro-'+region;
const indexOf=region=>meta('data/'+(['bandung','jabodetabek'].includes(region)?'metro':'metro-'+region)+'.bin.gz').tiles;
const indices=new Map(),entryOf=(region,id)=>{
  if(!indices.has(region))indices.set(region,new Map(indexOf(region).map(t=>[t.id,t])));
  return indices.get(region).get(id);
};
function tileOf(region,id){
  const {raw,end,...tile}=meta('assets/'+folderOf(region)+'/metro-'+id+'.bin.gz'),blocks=new Int16Array(tile.count*6);
  for(let i=0;i<blocks.length;i++)blocks[i]=raw.readInt16LE(end+i*2);
  return {...tile,blocks,id,bounds:entryOf(region,id).bounds};
}
const lookAt=(region,id)=>lookOf(entryOf(region,id));
const overlap=(p,q,spare)=>[p[2],p[2]+Math.PI/2,q[2],q[2]+Math.PI/2].every(t=>{
  const c=Math.cos(t),s=Math.sin(t),r=b=>b[4]*Math.abs(Math.cos(b[2]-t))+b[5]*Math.abs(Math.sin(b[2]-t));
  return Math.abs((p[0]-q[0])*c+(p[1]-q[1])*s)<r(p)+r(q)-spare;
});
const count=o=>{let n=0;o.traverse(m=>{if(m.geometry)n+=(m.geometry.index??m.geometry.attributes.position).count/3;});return n;};

test('the village files are small, in their region and hold every kind of place',()=>{
  let total=0;
  const seen=Object.fromEntries(KINDS.map(k=>[k,0])),walks=Object.fromEntries(WALKS.map(k=>[k,0]));
  for(const f of files)total+=readFileSync(new URL('data/'+f,root)).length;
  assert.ok(total<5e6,'bytes '+total);
  for(const [region,file] of Object.entries(data))for(const [id,packed] of Object.entries(file.tiles)){
    const entry=entryOf(region,id);
    assert.ok(entry,id);
    assert.equal(kotaRegion(entry),region);
    const [x0,n0,x1,n1]=entry.bounds;
    for(const [x,n,a,kind,w,d] of desaRows(packed)){
      assert.ok([x,n,a,w,d].every(Number.isFinite)&&w>0&&d>0&&x>x0-1&&x<x1+1&&n>n0-1&&n<n1+1,id+' '+kind);
      seen[kind]++;
    }
    for(const [kind,x,z,u,v] of desaWalks(packed)){
      walks[kind.split(':')[0]]++;
      assert.ok(Math.hypot(u-x,v-z)>10&&Math.hypot(u-x,v-z)<80,kind);
    }
  }
  assert.ok(seen.masjid>12000&&seen.sekolah>12000&&seen.balai>5000&&seen.makam>1500&&seen.lapangan>900&&seen.gula>=30&&seen.pabrik>2500&&seen.nelayan>40,JSON.stringify(seen));
  assert.ok(Object.values(walks).every(n=>n>300),JSON.stringify(walks));
});

test('nothing new stands on another place, a street, a shop or a landmark',()=>{
  // Every ninth tile, all parts of the island.
  let checked=0;
  for(const [region,file] of Object.entries(data)){
    const kota=json('data/kota-'+region+'.bin.gz');
    Object.keys(file.tiles).forEach((id,k)=>{
      if(k%9)return;
      const tile=tileOf(region,id),desa=desaTile(file,tile,sites),city=kotaTile(kota,tile,sites),rows=desa.things;
      const lots=[...city.fuel.map(r=>r),...city.shops,...city.markets];
      const grid=new Map();
      rows.forEach((r,i)=>{const key=Math.floor(r[0]/200)+','+Math.floor(r[1]/200);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(i);});
      const around=(x,n)=>{const out=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)out.push(...grid.get((Math.floor(x/200)+i)+','+(Math.floor(n/200)+j))??[]);return out;};
      rows.forEach((r,i)=>{
        for(const j of around(r[0],r[1]))if(j>i)assert.ok(!overlap(r,rows[j],.6),`${id} ${r[3]} ${rows[j][3]} ${r.slice(0,2)}`);
        assert.ok(!lots.some(l=>Math.abs(l[0]-r[0])<2&&Math.abs(l[1]-r[1])<2),id);
        assert.ok(!sites.some(s=>s.area&&s.contains(r[0],-r[1])),id+' '+r[3]);
      });
      for(const [cls,pts] of tile.roads)for(let j=2;j<pts.length;j+=2){
        const steps=Math.ceil(Math.hypot(pts[j]-pts[j-2],pts[j+1]-pts[j-1])/3)||1;
        for(let s=0;s<=steps;s++){
          const x=pts[j-2]+(pts[j]-pts[j-2])*s/steps,n=pts[j-1]+(pts[j+1]-pts[j-1])*s/steps;
          for(const i of around(x,n)){
            const [u,v,a,kind,w,d]=rows[i],c=Math.cos(a),q=Math.sin(a);
            // A mapped building may stand up to the kerb; the middle of a street stays free.
            assert.ok(Math.abs((x-u)*c+(n-v)*q)>w*.7||Math.abs((n-v)*c-(x-u)*q)>d*.7,`${id} ${kind} di jalan ${cls}`);
          }
        }
      }
      checked+=rows.length;
    });
  }
  assert.ok(checked>20000,checked);
});

test('a place takes the building that stood there',()=>{
  const id=Object.keys(data.jogjasolo.tiles).find(k=>desaRows(data.jogjasolo.tiles[k]).filter(r=>r[3]==='masjid').length>6);
  const tile=tileOf('jogjasolo',id),before=tile.count,desa=desaTile(data.jogjasolo,tile,sites);
  fitSites(tile,sites,()=>false,desa.lots);
  assert.ok(tile.count<before);
  for(const [x,n] of desa.things)for(let j=0;j<tile.blocks.length;j+=6)
    assert.ok(tile.blocks[j+5]>120||Math.hypot(tile.x+tile.blocks[j]/2-x,tile.y+tile.blocks[j+1]/2-n)>1);
});

test('villages look like their part of the island',()=>{
  const at=(id,region)=>lookAt(region,id);
  assert.equal(at('priangan13097-8527','priangan'),'sunda');
  assert.equal(at('jogjasolo13225-8540','jogjasolo'),'jawa');
  assert.equal(at('madura13368-8506','madura'),'madura');
  assert.equal(at('jember13333-8553','jember'),'tengger');
  assert.equal(at('ujungtimur13394-8566','ujungtimur'),'osing');
  assert.equal(at('banten13026-8495','banten'),'baduy');
  // Jakarta and the measured towns keep what they have.
  assert.equal(lookOf({id:'13048-8474',bounds:[-900,-900,900,900]}),null);
  assert.equal(lookOf({id:'bd1',bounds:[85000,-81000,87000,-79000]}),null);
  const names=['sunda','jawa','madura','tengger'],used=names.map(n=>new Set(looks[n].forms.map(f=>f[0])));
  names.forEach((a,i)=>names.forEach((b,j)=>{
    if(j<=i)return;
    // A form of their own and roofs of another colour.
    assert.ok([...used[i]].some(f=>!used[j].has(f)),a+b);
    assert.ok(looks[a].roofs.some((c,r)=>Math.hypot(...c.map((v,k)=>v-looks[b].roofs[r][k]))>.05),a+b);
  }));
  for(const look of Object.values(looks)){
    assert.equal(look.roofs.length,8);
    assert.ok(look.forms.every(([f])=>forms.includes(f)));
    assert.ok(look.forms.reduce((s,[,share])=>s+share,0)<=1.0001);
  }
  assert.deepEqual([1,2,3,4,5,-1,-2,-3].map(c=>codeAt(c*2000*Math.PI+700)),[0,1,2,3,4,5,6,7]);
});

test('houses get their form on the plan from the map, few in a town',()=>{
  for(const [region,id] of [['priangan','priangan13097-8527'],['jogjasolo','jogjasolo13225-8540'],['madura','madura13368-8506'],['jember','jember13333-8553'],['banten','banten13026-8495']]){
    const tile=tileOf(region,id),look=lookAt(region,id),picked=typicalHouses(tile,look);
    assert.deepEqual(picked,typicalHouses(tile,look));
    assert.ok(picked.length>tile.count*.1,id+' '+picked.length+'/'+tile.count);
    const plots=plotFinder(tile,roadWidths,()=>false),rows=houseRows(tile,picked,look,plots.side);
    rows.forEach((r,i)=>{
      const j=picked[i][0];
      assert.ok(Math.abs(r[4]*r[5]-tile.blocks[j+2]*tile.blocks[j+3]/16)<.01&&r[4]>=r[5]);
      if(look==='madura')assert.ok(Math.cos(r[3])>=0);
    });
    const {out}=annexes(rows,look,plots.open,chance);
    for(const a of out)for(const b of rows)assert.ok(Math.hypot(a[1]-b[1],a[2]-b[2])>2);
    const group=houseLayer(tile.x,tile.y,[...rows,...out]);
    group.userData.update({height:200,visible:()=>true});
    assert.ok(group.children.length<=14);
    assert.equal(group.children.reduce((n,m)=>n+m.count,0),2*(rows.length+out.length));
    release(group);
  }
});

test('every form and every place is drawn, light enough for a whole village',()=>{
  assert.deepEqual([...drawn].sort(),[...KINDS].sort());
  for(const form of forms){
    const {roof,body,wall}=houseParts(form);
    assert.ok(wall>2&&wall<3.5);
    assert.ok(count(new THREE.Mesh(roof))+count(new THREE.Mesh(body))<560,form);
    roof.computeBoundingBox();body.computeBoundingBox();
    assert.ok(roof.boundingBox.max.y>.3&&body.boundingBox.min.y===0,form);
    for(const g of [roof,body])assert.ok(g.attributes.position.array.every(Number.isFinite)&&g.attributes.normal.array.every(Number.isFinite),form);
  }
  const sizes={masjid:[8,8],musala:[4,4],sekolah:[18,14],balai:[7,8],makam:[13,9],lapangan:[45,30],ronda:[1.5,1.5],gula:[70,40],nelayan:[26,9],pabrik:[40,25]};
  for(const kind of KINDS)for(const look of Object.keys(looks)){
    const near=desaCell([[0,0,.4,kind,...sizes[kind]]],true,look),far=desaCell([[0,0,.4,kind,...sizes[kind]]],false,look);
    assert.ok(count(far)>0&&count(far)<=count(near)&&count(near)<4200,kind+' '+count(near));
    const size=new THREE.Box3().setFromObject(near).getSize(new THREE.Vector3());
    assert.ok(size.toArray().every(Number.isFinite)&&size.y<60,kind);
    release(near);release(far);
  }
});

test('gardens and salt pans follow the season',()=>{
  const tile=tileOf('jogjasolo','jogjasolo13225-8540');
  let seed=1;const rand=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const mats=month=>{seed=1;return gardenPlan(tile,'jawa',()=>true,rand,month).boxes.filter(b=>b[6]===0xd3a848).length;};
  assert.ok(mats(3)>50);assert.equal(mats(11.5),0);
  const pan={bounds:[0,0,900,900]},heaps=dry=>saltWorks(pan,()=>7,()=>false,dry).shrubs.length;
  assert.ok(heaps(true)>50);assert.equal(heaps(false),0);
  assert.equal(saltWorks(pan,()=>6,()=>false,true).boxes.length,0);
  assert.ok(saltWorks(pan,()=>6,()=>false,true,true).boxes.length>0);
});

test('people in a village keep their hours, and a market its day',()=>{
  assert.ok(activity('sekolah',6.7,'weekday')>.9&&activity('sekolah',10,'weekday')===0&&activity('sekolah',6.7,'weekend')===0);
  assert.ok(activity('sawah',7.5,'weekday')>.9&&activity('sawah',12,'weekday')===0&&activity('sawah',22,'weekday')===0);
  const day=n=>new Date(Date.UTC(1945,7,17+n,3));
  assert.deepEqual([0,1,2,3,4,5].map(n=>pasaranOf(day(n))),['Legi','Pahing','Pon','Wage','Kliwon','Legi']);
  for(const [x,days] of [[400000,5],[100000,7]]){
    const turn=marketTurn(x,-3000);
    assert.equal(Array.from({length:70},(_,n)=>marketDay(turn,day(n))).filter(Boolean).length,70/days);
  }
});
