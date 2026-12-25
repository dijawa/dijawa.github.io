import test from 'node:test';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { readFileSync, readdirSync } from 'node:fs';
import * as THREE from 'three';
import { siteCatalog } from '../src/models/sites.js';
import { destination } from '../src/models/destinations.js';
import { regional } from './all-models.mjs';
import { CELL, DETAIL, SQUARE, WIDE, clearance, crossing, decodeHeights, drape, heightAt, inUse, isFine, landGeometry, levelRay, liftAt, lookFrom,
  overBridges, patchAt, patches, projectOn, relief, spanOf, squaresOf, streamRelief, summits, buried } from '../src/relief.js';
import { createMountains } from '../src/hills.js';
import { mountains } from '../src/regions.js';

const KX=110672.82753326274,at=(lon,lat)=>({x:(lon-106.83514670871315)*KX,z:-(lat+6.181184035345233)*110540});
const read=async path=>new Uint8Array(gunzipSync(readFileSync(path)));
async function go(place,size=2000){
  const update=streamRelief(()=>{},read),wait=async()=>{do await new Promise(r=>setTimeout(r,5));while(update.busy());};
  update(place,size,0);await wait();
  update(place,size,20000);await wait();
}
const towns={Monas:[106.827,-6.175,0,12],Bogor:[106.8,-6.597,220,280],Bandung:[107.609,-6.921,690,730],Lembang:[107.617,-6.812,1200,1290],
  Malang:[112.63,-7.98,430,460],Solo:[110.82,-7.57,85,105],Dieng:[109.91,-7.21,2000,2100],Surabaya:[112.75,-7.26,0,12]};

test('towns lie at their true height above the sea',async()=>{
  for(const [name,[lon,lat,low,high]] of Object.entries(towns)){
    const p=at(lon,lat);
    await go(p);
    const h=heightAt(p.x,p.z);
    assert.ok(h>=low&&h<=high,name+' '+h);
    lookFrom(p);
    assert.ok(Math.abs(liftAt(p.x,p.z))<1e-9,'the target stays at zero');
  }
  assert.equal(heightAt(0,-60000),0,'the open sea');
});

test('the fine window meets the wide grid without a crack',async()=>{
  await go(at(107.609,-6.921));
  const p=at(107.609,-6.921),cx=Math.floor(p.x/SQUARE)-1,cy=Math.floor(-p.z/SQUARE)-1;
  assert.ok(isFine((cx+1)*SQUARE,(cy+1)*SQUARE,SQUARE)&&!isFine((cx+3)*SQUARE,cy*SQUARE,SQUARE));
  for(const edge of [cx*SQUARE,cx*SQUARE+380*CELL])for(let k=5;k<370;k+=7){
    const n=cy*SQUARE+k*CELL+90;
    assert.ok(Math.abs(heightAt(edge-.01,-n)-heightAt(edge+.01,-n))<1.2,edge+' '+n);
  }
});

test('every square of the ground is there and is small',()=>{
  const raw=gunzipSync(readFileSync('data/relief.bin.gz')),meta=JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)));
  const files=readdirSync('assets/relief');
  assert.deepEqual(files.sort(),meta.squares.map(s=>s.join('_')+'.bin.gz').sort());
  for(const file of files)assert.ok(readFileSync('assets/relief/'+file).length<16000,file);
  for(const file of files.slice(0,9))assert.equal(decodeHeights(gunzipSync(readFileSync('assets/relief/'+file)),128,128).length,16384);
});

test('summits stand on level ground at their own base',async()=>{
  for(const m of JSON.parse(readFileSync('src/mountains.json'))){
    const step=m.step??90,p={x:m.west+m.width*step/2,z:-(m.south+m.height*step/2)};
    await go(p);
    assert.ok(heightAt(p.x,p.z)<=m.base+1,m.name+' '+heightAt(p.x,p.z)+' '+m.base);
  }
});

const surface=g=>{let s=0;const p=g.attributes.position,i=g.index.array;
  for(let k=0;k<i.length;k+=3){const [a,b,c]=[i[k],i[k+1],i[k+2]];
    const v=((p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a))-(p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a)))/2;
    assert.ok(v>-.1,'faces the sky');s+=v;}
  return s;};
// No triangle may bend: the middle of each side lies on the ground.
const bends=(g,cell)=>{const p=g.attributes.position,i=g.index.array,h=g.userData.home;let worst=0;
  for(let k=0;k<i.length;k++){const a=i[k],b=i[k%3===2?k-2:k+1],f=v=>heightAt(p.getX(v)+h.x,p.getZ(v)+h.z);
    worst=Math.max(worst,Math.abs(heightAt((p.getX(a)+p.getX(b))/2+h.x,(p.getZ(a)+p.getZ(b))/2+h.z)-(f(a)+f(b))/2));}
  return worst;};

test('the ground covers its outline and follows the grid',async()=>{
  const p=at(107.617,-6.812);
  await go(p);
  const ring=[],x=Math.round(p.x),n=Math.round(-p.z);
  for(let k=0;k<40;k++){const a=k/40*Math.PI*2,r=6000+1500*Math.sin(k*3);ring.push(x+Math.cos(a)*r,n+Math.sin(a)*r);}
  let area=0,sum=0,shores=0;
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2)area+=(ring[j]*ring[i+1]-ring[i]*ring[j+1])/2;
  squaresOf([ring],16384,(part,x0,n0)=>{
    const {ground,shore}=landGeometry([part],x0,n0,16384,CELL,{x:x0,z:-n0},260,[[1,2,3],[4,5,6]]);
    sum+=surface(ground);shores+=!!shore;
    assert.ok(bends(ground)<.2);
  });
  assert.ok(Math.abs(sum/area-1)<1e-3,sum+' '+area);
  assert.ok(shores>0);
  assert.equal(WIDE%CELL,0);
});

test('a road is cut where the ground bends, and keeps its size and pattern',async()=>{
  const p=at(107.617,-6.812);
  await go(p);
  const g=new THREE.BufferGeometry(),x=p.x-3000,z=p.z;
  g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0, 0,0,9, 5000,0,2000, 5000,0,2009],3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,0,1,5000,0,5000,1],2));
  g.setIndex([0,1,2,2,1,3]);
  g.userData.home={x,z};
  const before=surface(g);
  drape(g);
  assert.ok(g.index.count>60);
  assert.ok(Math.abs(surface(g)/before-1)<1e-3);
  assert.ok(bends(g)<.2);
  const q=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<q.count;i++)assert.ok(Math.abs(q.getX(i)-uv.getX(i))<.1);
});

test('taps, labels and the camera use the slope that the picture shows',async()=>{
  const p=at(107.617,-6.79);
  await go(p);lookFrom(p);
  const camera=new THREE.PerspectiveCamera(40,1,1,1e5);
  camera.position.set(p.x+500,2500,p.z+4000);camera.lookAt(p.x,0,p.z);camera.updateMatrixWorld();
  const spot=new THREE.Vector3(p.x+700,0,p.z-900),screen=projectOn(spot.clone(),camera),ray=new THREE.Raycaster();
  assert.ok(Math.abs(liftAt(spot.x,spot.z))>5);
  ray.setFromCamera(new THREE.Vector2(screen.x,screen.y),camera);
  const hit=levelRay(ray.ray);
  assert.ok(hit.distanceTo(spot)<1,hit.distanceTo(spot));
  const again=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());
  assert.ok(again.distanceTo(spot)<1.5);
  // Seen from the lower side of a hill the camera goes up until it is above it.
  const from=new THREE.Vector3(p.x,100,p.z-3000),up=clearance(from,new THREE.Vector3(p.x,0,p.z));
  assert.ok(up>=0&&from.y+up>=liftAt(from.x,from.z));
  const box=new THREE.Box3(new THREE.Vector3(p.x-900,0,p.z-900),new THREE.Vector3(p.x+900,9,p.z+900)),span=spanOf(box);
  for(let i=0;i<=30;i++)for(let j=0;j<=30;j++){const h=heightAt(p.x-900+i*60,p.z-900+j*60);assert.ok(h>=span.low&&h<=span.high);}
  relief.base=0;
});

test('all built-in shaders carry the ground, the sea and the shores keep the level',()=>{
  for(const name of ['project_vertex','worldpos_vertex','defaultnormal_vertex','logdepthbuf_pars_vertex'])assert.match(THREE.ShaderChunk[name],/relief/i);
  for(const name of ['lambert','standard','basic','depth','points'])
    for(const chunk of ['logdepthbuf_pars_vertex','project_vertex'])assert.ok(THREE.ShaderLib[name].vertexShader.includes('#include <'+chunk+'>'),name);
  const own=()=>1,m=new THREE.MeshBasicMaterial();
  m.onBeforeCompile=own;
  assert.equal(m.onBeforeCompile.toString(),own.toString(),'materials keep their own program');
  const shader={uniforms:{}};
  m.onBeforeCompile(shader);
  assert.ok(shader.uniforms.uReliefBase);
  const main=readFileSync('src/main.js','utf8');
  assert.match(main,/RELIEF_SEA/);assert.match(main,/RELIEF_SKIRT/);
});

test('gorges, dams and terraces have a finer ground that meets the one around it',async()=>{
  for(const p of patches){
    await go({x:p.x+p.size/2,z:-p.n-p.size/2});
    assert.ok(p.heights&&inUse(p),p.id);
    for(let k=3;k<p.size/DETAIL;k+=5){
      const n=p.n+k*DETAIL+7,x=p.x+k*DETAIL+7;
      for(const [a,b,c,d] of [[p.x-.01,n,p.x+.01,n],[p.x+p.size-.01,n,p.x+p.size+.01,n],[x,p.n-.01,x,p.n+.01],[x,p.n+p.size-.01,x,p.n+p.size+.01]])
        assert.ok(Math.abs(heightAt(a,-b)-heightAt(c,-d))<1.5,p.id+' '+a+' '+b);
    }
    // The land is one closed sheet, also where the cells change their size.
    const ring=[p.x-3000,p.n-3000,p.x+5000,p.n-3000,p.x+5000,p.n+5000,p.x-3000,p.n+5000];
    let sum=0;
    squaresOf([ring],16384,(part,x0,n0)=>{
      const {ground}=landGeometry([part],x0,n0,16384,CELL,{x:x0,z:-n0},260,[[1,2,3],[4,5,6]]);
      sum+=surface(ground);
      assert.ok(bends(ground)<.2,p.id);
    });
    assert.ok(Math.abs(sum/8000**2-1)<1e-3,p.id+' '+sum);
  }
});

test('landmarks on such a ground stand level and touch it',async()=>{
  const {sites}=siteCatalog({stops:{}});
  await regional(sites);
  for(const p of patches){
    const s=sites.find(s=>s.id===p.id);
    if(!s)continue;
    await go(s);
    for(const detail of [false,true]){
      const g=destination(s,detail),box=new THREE.Box3().setFromObject(g),v=new THREE.Vector3(),low=new Map();
      assert.ok(s.bounds.containsBox(box),p.id+' '+JSON.stringify(box));
      // Heights count from the ground below, so the lowest part of a block is not above it.
      g.traverse(o=>{
        if(!o.isMesh||o.isInstancedMesh)return;
        const pos=o.geometry.attributes.position;
        for(let i=0;i<pos.count;i++){
          v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
          const key=Math.floor(v.x/60)+','+Math.floor(v.z/60);
          low.set(key,Math.min(low.get(key)??Infinity,v.y));
        }
      });
      // Bridges and the crest of a dam have corners only at their ends.
      assert.ok(Math.min(...low.values())<=0,p.id);
      if(['ratuBoko','candiSukuh','candiCetho','sarangan'].includes(p.id))for(const [key,y] of low)assert.ok(y<6,p.id+' '+key+' '+y);
    }
  }
});

test('rails cross the gorge level and the road runs below them',async()=>{
  const [x,n,u,v]=[164045,-127985,164017,-128186],line=overBridges([x,n,u,v]);
  await go({x,z:-n});
  let last;
  for(let i=0;i<line.length;i+=2){
    const top=heightAt(line[i],-line[i+1])+crossing(line[i],line[i+1]);
    if(last)assert.ok(Math.abs(top-last)<2.2,line[i]+' '+top+' '+last);
    last=top;
  }
  assert.ok(crossing(164031,-128085)>30);
  assert.equal(crossing(164031,-127000),0);
  assert.ok(crossing(164031,-128085,true)<crossing(164031,-128085)-8,'the road uses the lower deck');
});

test('trees stay out of the sea and rails of two regions reach each other',async()=>{
  const {landWithin,lengthen}=await import('../src/dki.js');
  const shore=[-100,-100,100,-100,100,100,-100,100],land=landWithin([shore],[-150,-150,150,150]);
  assert.ok(land(0,0)&&!land(140,0));
  assert.deepEqual([...lengthen([0,0,10,0],2)],[-2,0,12,0]);
});

test('a landmark on a mountain is not covered by the summit, and cameras stay above it',async()=>{
  const {sites}=siteCatalog({stops:{}});await regional(sites);
  const site=sites.find(s=>s.id==='gedongSongo'),patch=patches.find(p=>p.id==='gedongSongo'),m=mountains.find(m=>m.id==='ungaran');
  const layers=[],bytes=await read('data/mountains.bin.gz');
  createMountains(null,{add:(parent,bounds,create,{level})=>layers.push({bounds,create,level})},()=>new THREE.MeshBasicMaterial(),async()=>bytes);
  const ungaran=layers[mountains.indexOf(m)],seen={height:900};
  await go(site);
  ungaran.level(seen);await new Promise(r=>setTimeout(r,5));
  assert.ok(inUse(patch));
  const mesh=ungaran.create(ungaran.level(seen)),p=mesh.geometry.attributes.position;
  let below=0;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)+mesh.geometry.userData.home.x,z=p.getZ(i)+mesh.geometry.userData.home.z;
    if(Math.hypot(x-site.x,z-site.z)<200){assert.ok(p.getY(i)<0);below++;}
  }
  assert.ok(below>5);
  // On the slope beside it the picture is taken from above the mesh.
  const slope={x:m.x+1500,y:0,z:-m.n};
  await go(slope);lookFrom(slope);
  const sunk=buried(slope);
  assert.ok(sunk>100&&Math.abs(summits.height(slope.x,slope.z)-relief.base-sunk)<1e-6);
  assert.equal(buried({...slope,y:400}),0,'views of a summit keep their own height');
  summits.height=()=>0;relief.base=0;
});
