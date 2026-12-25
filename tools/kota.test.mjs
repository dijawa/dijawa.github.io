import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { regional } from './all-models.mjs';
import { prepareNetwork } from '../src/transit.js';
import { fitSites, siteCatalog } from '../src/models/sites.js';
import { roadWidths } from '../src/jakpus.js';
import { covered, kotaRegion, kotaRows, kotaTile, shopCell } from '../src/kota.js';
import { regions } from '../src/regions.js';
import { designs } from '../src/models/dining-designs.js';
import { plots } from '../src/models/dining.js';
import { brands as shops } from '../src/models/shops.js';
import { brands as pumps, forecourts } from '../src/models/fuel.js';
import { around, cities, cityOf, joinRoads } from '../src/arcade/kota.js';
import { roadGraph } from '../src/arcade/roads.js';
import { createOjol, doorsteps, pickTrip } from '../src/arcade/ojol.js';
import { decodeChallenge, encodeChallenge } from '../src/challenge.js';
import { release } from '../src/viewport.js';

const root=new URL('../',import.meta.url),bytes=file=>gunzipSync(readFileSync(new URL(file,root)));
const json=file=>JSON.parse(bytes(file));
const meta=file=>{const b=bytes(file),end=4+b.readUInt32LE();return {...JSON.parse(b.toString('utf8',4,end)),raw:b,end};};
const files=readdirSync(new URL('data/',root)).filter(f=>f.startsWith('kota-')),data=Object.fromEntries(files.map(f=>[f.slice(5,-7),json('data/'+f)]));
const {sites}=siteCatalog(prepareNetwork(json('data/transit.bin.gz')));
await regional(sites);
const index=file=>meta('data/'+file+'.bin.gz').tiles;
const first=index('metro'),grades=json('data/grades.bin.gz');
const tilesOf=region=>['bandung','jabodetabek'].includes(region)?first:index('metro-'+region);
const folderOf=region=>['bandung','jabodetabek','cirebon'].includes(region)?'metro':'metro-'+region;
const size=(kind,row)=>kind==='fuel'?forecourts[row[4]]:kind==='dining'?plots[row[4]]:kind==='markets'?[21,15]:[7,6];
const kinds=['fuel','shops','markets','dining'];
const solid=rows=>kinds.flatMap(kind=>rows[kind].filter(r=>kind!=='dining'||r[4]<3).map(r=>[...r.slice(0,3),...size(kind,r),kind]));
const all=Object.entries(data).flatMap(([region,file])=>Object.entries(file.tiles).map(([id,packed])=>({region,id,rows:kotaRows(file,packed)})));

const overlap=(p,q,spare=.05)=>[p[2],p[2]+Math.PI/2,q[2],q[2]+Math.PI/2].every(t=>{
  const c=Math.cos(t),s=Math.sin(t),r=b=>b[3]*Math.abs(Math.cos(b[2]-t))+b[4]*Math.abs(Math.sin(b[2]-t));
  return Math.abs((p[0]-q[0])*c+(p[1]-q[1])*s)<r(p)+r(q)-spare;
});
// Distance from the middle line of a street to a plot.
function gap([x,n,a,w,d],[x0,n0,x1,n1]){
  const c=Math.cos(a),s=Math.sin(a),to=(u,v)=>[(u-x)*c+(v-n)*s,(v-n)*c-(u-x)*s],[p,q]=to(x0,n0),[r,t]=to(x1,n1);
  let least=Infinity;
  const steps=Math.max(1,Math.ceil(Math.hypot(r-p,t-q)/.4));
  for(let i=0;i<=steps;i++){
    const u=p+(r-p)*i/steps,v=q+(t-q)*i/steps;
    least=Math.min(least,Math.hypot(Math.max(0,Math.abs(u)-w),Math.max(0,Math.abs(v)-d)));
  }
  return least;
}

test('every region on the map has its own small file, and its rows can be drawn',()=>{
  let total=0;
  for(const f of files)total+=readFileSync(new URL('data/'+f,root)).length;
  assert.ok(total<3.2e6,'bytes '+total);
  for(const region of Object.keys(data))assert.ok(region==='jabodetabek'||regions.some(r=>r.id===region),region);
  for(const {id} of regions)if(id==='bandung'||existsSync(new URL('data/metro-'+id+'.bin.gz',root)))assert.ok(data[id],id);
  for(const [region,file] of Object.entries(data)){
    const tiles=new Map(tilesOf(region).map(t=>[t.id,t]));
    for(const [id,packed] of Object.entries(file.tiles)){
      const tile=tiles.get(id),rows=kotaRows(file,packed);
      assert.ok(tile,id);
      assert.equal(kotaRegion(tile),region);
      for(const kind of kinds)for(const r of rows[kind]){
        assert.ok(r.slice(0,3).every(Number.isFinite),region+' '+kind);
        assert.ok(r[0]>=tile.bounds[0]-1&&r[0]<=tile.bounds[2]+1&&r[1]>=tile.bounds[1]-1&&r[1]<=tile.bounds[3]+1,id);
      }
      assert.ok(rows.fuel.every(r=>pumps[r[3]]&&forecourts[r[4]]));
      assert.ok(rows.shops.every(r=>shops[r[3]]));
      assert.ok(rows.dining.every(r=>designs[r[3]]&&[0,1,2,3].includes(r[4])&&r[5].length>1));
    }
  }
  // The middle of Jakarta keeps its own data.
  assert.equal(kotaRegion({id:'13048-8474',bounds:[-900,-900,900,900]}),null);
});

test('stations and minimarkets are there in every regency with data, brands and local kitchens too',()=>{
  const count=kind=>all.reduce((n,t)=>n+t.rows[kind].length,0);
  assert.ok(count('fuel')>2300&&count('shops')>7000&&count('markets')>1000&&count('dining')>40000,kinds.map(count).join());
  const inPoly=(p,x,y)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c;};
  for(const [region,file] of Object.entries(data)){
    if(['jabodetabek','bawean','kangean','masalembu','karimunjawa'].includes(region))continue;
    const {areas}=meta('data/'+(region==='bandung'?'metro':'metro-'+region)+'.bin.gz');
    const rows=Object.values(file.tiles).map(p=>kotaRows(file,p));
    for(const [name,rings] of Object.entries(areas)){
      const has=kind=>rows.some(t=>t[kind].some(r=>rings.some(ring=>inPoly(ring,r[0],r[1]))));
      if(region==='bandung'&&!has('dining'))continue;
      assert.ok(has('fuel')&&has('shops'),region+' '+name);
    }
  }
  const keys=region=>new Set(all.filter(t=>t.region===region).flatMap(t=>t.rows.dining.map(r=>r[3])));
  assert.ok(keys('jogjasolo').has('hik')&&keys('jogjasolo').has('limasan'));
  assert.ok(keys('jatengbarat').has('wartegal')&&keys('surabaya').has('pendopo')&&keys('madura').has('madura')&&keys('bandung').has('saung'));
});

test('no plot reaches into another one or into a landmark',()=>{
  const grid=new Map(),boxes=all.flatMap(t=>solid(t.rows));
  const at=(x,n)=>x*100000+n;
  boxes.forEach((b,i)=>{const k=at(Math.floor(b[0]/60),Math.floor(b[1]/60));if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i);});
  boxes.forEach((b,i)=>{
    const x=Math.floor(b[0]/60),n=Math.floor(b[1]/60);
    for(let u=x-1;u<=x+1;u++)for(let v=n-1;v<=n+1;v++)for(const j of grid.get(at(u,v))??[])if(j<i&&overlap(b,boxes[j]))assert.fail(b+' / '+boxes[j]);
  });
  const large=sites.filter(s=>s.area);
  let hits=0;
  for(const s of large){
    const {min,max}=s.bounds;
    for(let u=Math.floor(min.x/60)-1;u<=max.x/60+1;u++)for(let v=Math.floor(-max.z/60)-1;v<=-min.z/60+1;v++)
      for(const i of grid.get(at(u,v))??[])if(covered(boxes[i],boxes[i].slice(3,5),[s]))hits++;
  }
  assert.equal(hits,0);
});

test('plots keep off streets, rails and tall or named buildings, and small ones give way',()=>{
  const inside=()=>false;
  let checked=0;
  for(const [region,file] of Object.entries(data)){
    const ids=Object.keys(file.tiles),tiles=new Map(tilesOf(region).map(t=>[t.id,t]));
    // The four fullest tiles and a few in between.
    const full=[...ids].sort((a,b)=>JSON.stringify(file.tiles[b]).length-JSON.stringify(file.tiles[a]).length).slice(0,4);
    for(const id of new Set([...full,...ids.filter((_,i)=>i%Math.max(1,Math.floor(ids.length/6))===0)])){
      const entry=tiles.get(id),{raw,end,...tile}=meta('assets/'+folderOf(region)+'/metro-'+id+'.bin.gz');
      const plotsHere=solid(kotaRows(file,file.tiles[id]));
      for(const [cls,p] of tile.roads){
        if(cls===8)continue;
        const half=cls===7?2.1:roadWidths[cls]/2;
        for(let i=2;i<p.length;i+=2){
          const s=[p[i-2],p[i-1],p[i],p[i+1]];
          for(const b of plotsHere){
            const r=b[3]+b[4]+half+1;
            if(Math.min(s[0],s[2])-r>b[0]||Math.max(s[0],s[2])+r<b[0]||Math.min(s[1],s[3])-r>b[1]||Math.max(s[1],s[3])+r<b[1])continue;
            // A forecourt covers the service lane that crosses it, as in Jakarta.
            if(b[5]==='fuel'&&cls===6)continue;
            assert.ok(gap(b,s)>=half-.1,id+' '+b+' street '+cls+' '+gap(b,s).toFixed(2));
          }
        }
      }
      tile.blocks=new Int16Array(raw.buffer.slice(raw.byteOffset+end,raw.byteOffset+raw.length));
      const house=i=>[tile.x+tile.blocks[i]/2,tile.y+tile.blocks[i+1]/2,tile.blocks[i+4]/1000,tile.blocks[i+2]/8,tile.blocks[i+3]/8];
      for(let i=0;i<tile.blocks.length;i+=6)if(tile.blocks[i+5]>120){
        const h=house(i);
        // Signs at the kerb may stand under an eave.
        for(const b of plotsHere)if(b[3]>1&&Math.abs(b[0]-h[0])<90&&Math.abs(b[1]-h[1])<90)assert.ok(!overlap(b,h,.6),id+' '+b+' house '+h);
      }
      const city=kotaTile(file,{id,bounds:entry.bounds},sites);
      fitSites(tile,[],inside,city.lots);
      for(let i=0;i<tile.blocks.length;i+=6)for(const b of plotsHere){
        if(b[3]<=1)continue;
        const h=house(i);
        if(tile.blocks[i+5]<=120&&Math.abs(b[0]-h[0])<60&&Math.abs(b[1]-h[1])<60)assert.ok(!overlap(b,h,2.6),id+' '+b+' left '+h);
      }
      checked+=plotsHere.length;
    }
  }
  assert.ok(checked>2000,'plots '+checked);
});

test('a newer landmark takes the plot, and a restaurant leaves its name',()=>{
  const {region,id,rows}=all.find(t=>t.rows.dining.some(r=>r[4]===0)&&t.rows.shops.length);
  const entry=tilesOf(region).find(t=>t.id===id),bounds=new THREE.Box3(new THREE.Vector3(entry.bounds[0],0,-entry.bounds[3]),new THREE.Vector3(entry.bounds[2],9,-entry.bounds[1]));
  const city=kotaTile(data[region],entry,[{area:1,bounds,contains:()=>true}]);
  assert.equal(city.shops.length+city.fuel.length+city.markets.length,0);
  assert.equal(city.dining.length,rows.dining.length);
  assert.ok(city.dining.every(r=>r[4]===3));
});

test('a cell of shops shares its signs',()=>{
  const group=shopCell(['indomaret','alfamart','alfamidi','mini','kimia'].map((key,i)=>[i*20,0,.3*i,key]),true);
  assert.ok(group.children.length<=2);
  const box=new THREE.Box3().setFromObject(group);
  assert.ok(box.max.x<95&&box.min.x>-12&&box.max.y<14);
  release(group);
});

test('streets that end on a line without a corner are joined to it',()=>{
  const [main,side]=joinRoads([{cls:3,pts:[0,0,100,0]},{cls:5,pts:[50,.4,50,60]}]);
  assert.equal(main.pts.length,6);
  assert.deepEqual(main.pts.slice(2,4),side.pts.slice(0,2));
  assert.ok(roadGraph([main,side]).route({x:5,n:0},{x:50,n:55}).length>90);
});

test('Ojol Ngebut finds kitchens, customers and a way in Bandung, Yogyakarta and Surabaya',async()=>{
  for(const [id,city] of Object.entries(cities))if(city.file){
    const region={bandung:'bandung',yogyakarta:'jogjasolo',surabaya:'surabaya'}[id];
    const tiles=around(city,tilesOf(region)).map(t=>[t,meta('assets/'+folderOf(region)+'/metro-'+t.id+'.bin.gz')]);
    const made=cityOf(city,tiles,data[region]),{graph}=made;
    const drawn=tiles.reduce((n,[,t])=>n+t.roads.filter(([c])=>c&&c<7).reduce((m,[,p])=>{for(let i=2;i<p.length;i+=2)m+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);return m;},0),0);
    const used=graph.segments.reduce((n,s)=>n+s.length,0);
    assert.ok(used>drawn*.85,id+' '+used/drawn);
    const shops=doorsteps(made.dining,graph),homes=doorsteps(made.places.filter(p=>['office','apartments','hotel','health','campus','mall'].includes(p.kind)),graph);
    assert.ok(shops.length>150&&homes.length>20,id+' '+shops.length+' '+homes.length);
    let trips=0,random=5;
    const dice=()=>(random=random*16807%2147483647)/2147483647;
    for(const shop of shops.slice(0,40))if(pickTrip(shop,homes,graph,220,600,dice)??pickTrip(shop,homes,graph,100,2600,dice))trips++;
    assert.ok(trips>36,id+' trips '+trips);
    // The ride begins in the town, also when the map shows Monas.
    let asked;
    const stage={hud:{say(){}},signs:{target(){}},show(g){asked=g;}},traffic={};
    const game=createOjol({stage,graph:null,places:[],dining:[],traffic,start:()=>({x:0,n:0}),sound(){},aspect:()=>1,dice,load:async()=>made});
    game.adopt(id+'-hujan');
    assert.equal(game.option(),id+'-hujan');
    assert.equal(game.play(()=>{}),false);
    await game.prepare().done;
    assert.equal(game.prepare(),null);
    assert.equal(game.play(()=>{}),true);
    const at=asked.map();
    assert.ok(Math.hypot(at.x-city.x,at.n-city.n)<900,id);
    const link={id:'ojol',score:9000,option:id+'-macet',seed:7,from:{x:city.x,n:city.n}};
    assert.deepEqual(decodeChallenge(encodeChallenge(link)),link);
  }
});

test('an older Ojol link still means Jakarta',()=>{
  const game=createOjol({graph:null,places:[],dining:[]});
  game.adopt('macet');
  assert.equal(game.option(),'macet');
  assert.equal(game.prepare(),null);
  game.adopt('atlantis-macet');game.adopt('constructor');
  assert.equal(game.option(),'macet');
});
