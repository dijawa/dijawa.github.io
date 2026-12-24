import * as THREE from 'three';
import { settle } from './origin.js';

// Sambung sebelum pembagian viewport agar perbatasan petak bukan ujung jalan.
// Kunci setengah meter mengikuti ketelitian data pusat dan regional.
const key=(p,i)=>Math.round(p[i]*2)*1000000+Math.round(p[i+1]*2);
export function stitchLines(rows, directed=false, junctions) {
  const ends=new Map(), used=new Uint8Array(rows.length), result=[];
  for(let i=0;i<rows.length;i++){
    const p=rows[i].pts;
    if(p.length<4) continue;
    for(const j of [0,p.length-2]){
      const k=key(p,j), prev=ends.get(k);
      if(junctions?.has(k))ends.set(k,null);
      else if(prev===undefined) ends.set(k,i);
      else if(typeof prev==='number' && prev!==i && rows[prev].w===rows[i].w &&
        (!directed || (key(rows[prev].pts,0)===k)!==(j===0)))
        ends.set(k,[prev,i]);
      else ends.set(k,null); // simpang, cincin atau perubahan lebar
    }
  }
  for(let i=0;i<rows.length;i++){
    if(used[i] || rows[i].pts.length<4) continue;
    const row=rows[i];
    used[i]=1;
    function extend(reverse) {
      const ext=[];
      let last=i, k=key(row.pts,reverse?0:row.pts.length-2);
      while(Array.isArray(ends.get(k))){
        const pair=ends.get(k);
        const next=pair[0]===last?pair[1]:pair[0];
        if(used[next]) break;
        const p=rows[next].pts, step=key(p,0)===k?2:-2;
        for(let j=step>0?2:p.length-4;j>=0 && j<p.length;j+=step) ext.push(p[j],p[j+1]);
        k=key(p,step>0?p.length-2:0);
        last=next;
        used[next]=1;
      }
      return ext;
    }
    const tail=extend(false),head=extend(true);
    if(!head.length && !tail.length){
      result.push(row);
      continue;
    }
    const pts=new Float32Array(head.length+row.pts.length+tail.length);
    for(let j=0;j<head.length;j+=2){
      pts[head.length-2-j]=head[j];
      pts[head.length-1-j]=head[j+1];
    }
    pts.set(row.pts,head.length);
    pts.set(tail,head.length+row.pts.length);
    result.push({pts,w:row.w});
  }
  return result;
}

// Proyeksikan perpotongan dua pita ke jarak sepanjang masing-masing jalan.
// Hentikan marka di seluruh lebar simpang, termasuk bila tidak ada simpul peta.
function maskCrossing(a,b,sin,cos) {
  const dx=b.x-a.x, dy=b.y-a.y;
  const along=(dx*b.v-dy*b.u)/sin, other=(dx*a.v-dy*a.u)/sin;
  const ra=(b.r+a.r*cos)/Math.abs(sin), rb=(a.r+b.r*cos)/Math.abs(sin);
  if(along < -ra || along>a.len+ra || other < -rb || other>b.len+rb) return;
  function mask(s,d,r){
    const t=s.start+THREE.MathUtils.clamp(d,0,s.len);
    const reach=Math.min(r,s.r*2.5)+.6;
    (s.row.gaps??=[]).push([t-reach,t+reach]);
  }
  mask(a,along,ra);
  mask(b,other,rb);
}

export function markJunctions(rows) {
  const cells=new Map();
  for(const row of rows){
    const p=row.pts, r=row.w/2;
    let start=0;
    for(let j=2;j<p.length;j+=2){
      const x=p[j-2],y=p[j-1],dx=p[j]-x,dy=p[j+1]-y;
      const len=Math.hypot(dx,dy);
      if(!len) continue;
      const a={row,x,y,r,len,start,u:dx/len,v:dy/len};
      start+=len;
      const x0=Math.floor((Math.min(x,p[j])-r)/64),x1=Math.floor((Math.max(x,p[j])+r)/64);
      const y0=Math.floor((Math.min(y,p[j+1])-r)/64),y1=Math.floor((Math.max(y,p[j+1])+r)/64);
      for(let ix=x0;ix<=x1;ix++) for(let iy=y0;iy<=y1;iy++){
        const id=ix*10000+iy;
        let cell=cells.get(id);
        if(!cell) cells.set(id,cell=[]);
        for(const b of cell){
          if(b.seen===a || b.row===row) continue;
          b.seen=a;
          const sin=a.u*b.v-a.v*b.u;
          if(Math.abs(sin)<.2) continue;
          maskCrossing(a,b,sin,Math.abs(a.u*b.u+a.v*b.v));
        }
        cell.push(a);
      }
    }
  }
  for(const row of rows){
    if(!row.gaps) continue;
    const merged=[];
    for(const gap of row.gaps.sort((a,b)=>a[0]-b[0])){
      const prev=merged.at(-1);
      if(prev && gap[0]<prev[1]+2) prev[1]=Math.max(prev[1],gap[1]);
      else merged.push(gap);
    }
    row.gaps=merged;
  }
}

// Bagi jalur panjang di tengah ruas lurus. Dua petak menyimpan ruas batas
// yang sama untuk menentukan arah, tetapi masing-masing hanya menggambar separuh.
export function splitLines(rows,span=900) {
  const parts=[];
  for(const row of rows){
    const p=row.pts;
    let start=0, offset=0, total=0;
    for(let j=2;j<p.length;j+=2){
      const len=Math.hypot(p[j]-p[j-2],p[j+1]-p[j-1]);
      if(total-offset>=span && len>0 && j<p.length-2 && key(p,0)!==key(p,p.length-2)){
        parts.push({...row,pts:p.slice(start,j+2),offset,cutStart:start>0,cutEnd:true});
        start=j-2;
        offset=total;
      }
      total+=len;
    }
    parts.push(start?{...row,pts:p.slice(start),offset,cutStart:true}:row);
  }
  return parts;
}

// Satu penampang bersama di tiap sambungan. Busur dibatasi oleh ruas terpendek
// agar tikungan berurutan tidak saling melampaui atau membentuk ujung runcing.
export function sections({pts,offset=0,cutStart,cutEnd},r,kind,emit) {
  const points=[];
  let dist=offset;
  for(let i=0;i<pts.length;i+=2){
    const x=pts[i],y=pts[i+1], p=points.at(-1);
    if(p){
      const len=Math.hypot(x-p.x,y-p.y);
      if(len<.01) continue;
      p.len=len; p.u=(x-p.x)/len; p.v=(y-p.y)/len;
      dist+=len;
    }
    points.push({x,y,dist});
  }
  if(points.length<2) return;
  const first=points[0],last=points.at(-1),closed=last.x===first.x && last.y===first.y && points.length>3;
  if(closed) Object.assign(last,{u:first.u,v:first.v,len:first.len});
  for(let i=0;i<points.length;i++){
    const p=points[i],a=i===0?(closed?points.at(-2):null):points[i-1];
    const {x,y,dist:t}=p;
    if(!a || !p.len){
      const {u,v}=a||p, sign=a?1:-1;
      if(a?cutEnd:cutStart){
        const d=-sign*(a||p).len/2;
        emit(t+d,x+u*d,y+v*d,-v*r,u*r);
        continue;
      }
      const cap=kind==='rail'?0:r*.7;
      if(a) emit(t,x,y,-v*r,u*r);
      if(cap) emit(t+sign*cap,x+sign*u*cap,y+sign*v*cap,-v*r*.7,u*r*.7);
      if(!a) emit(t,x,y,-v*r,u*r);
      continue;
    }
    const turn=Math.atan2(a.u*p.v-a.v*p.u,a.u*p.u+a.v*p.v);
    const angle=Math.abs(turn), tan=Math.tan(angle/2);
    const limit=.47*Math.min(a.len,p.len);
    const seam=closed && (p===first || p===last);
    if(angle<(kind==='minor' ? .52 : .2) && tan*r<=limit){
      const k=r/(1+Math.cos(turn));
      emit(t,x,y,-(a.v+p.v)*k,(a.u+p.u)*k);
      continue;
    }
    const cut=Math.min(limit,r*(kind==='river'?3:1.8)*tan);
    const radius=cut/tan, sign=Math.sign(turn);
    const cx=x-a.u*cut-a.v*sign*radius, cy=y-a.v*cut+a.u*sign*radius;
    // Jika lebar tikungan dalam habis, gunakan satu titik pusat untuk sisi dalam.
    const inner=Math.max(0,radius-r),outer=radius+r;
    const mid=(inner+outer)/2, half=(outer-inner)/2;
    let steps=Math.ceil(angle/(kind==='minor' ? .48 : .25));
    if(seam) steps+=steps%2;
    for(let j=0;j<=steps;j++){
      const f=j/steps;
      if(closed && ((p===first && f<.5)||(p===last && f>.5)))continue;
      const c=Math.cos(turn*f),s=Math.sin(turn*f);
      const nx=-a.v*c-a.u*s,ny=a.u*c-a.v*s;
      emit(t+cut*(2*f-1),cx-nx*sign*mid,cy-ny*sign*mid,nx*half,ny*half);
    }
  }
}

// Place lamp sprites in the same distance coordinates as the asphalt shader.
// Interpolate the kerb over the rounded bends, including half-segment tile cuts.
export const lampSpacing=34;
export function streetLampPositions(lines,pole) {
  const positions=[];
  for(const line of lines) {
    const r=line.w/2;
    let prev;
    sections(line,r,'major',(t,x,y,nx,ny)=>{
      if(prev && t>prev.t) {
        const first=Math.ceil(prev.t/lampSpacing-.5);
        for(let i=first;(i+.5)*lampSpacing<t;i++) {
          const f=((i+.5)*lampSpacing-prev.t)/(t-prev.t);
          const side=(i%2 ? -1 : 1)*(r-1)/r;
          const east=prev.x+(x-prev.x)*f+side*(prev.nx+(nx-prev.nx)*f);
          const north=prev.y+(y-prev.y)*f+side*(prev.ny+(ny-prev.ny)*f);
          if(pole){
            if(!line.gaps?.some(([a,b])=>(i+.5)*lampSpacing>=a && (i+.5)*lampSpacing<=b)){
              const d=Math.sign(side)*1.4/r;
              pole(east,north,d*(prev.nx+(nx-prev.nx)*f),d*(prev.ny+(ny-prev.ny)*f));
            }
          }else positions.push(east,7,-north);
        }
      }
      prev={t,x,y,nx,ny};
    });
  }
  return positions;
}

export function ribbonGeometry(lines,height,kind) {
  const pos=[],rd=[],idx=[],paint=[];
  const marked=kind==='major', dynamic=typeof height==='function';
  // Mahkota jalan dan selisih kecil muka air mencegah kedipan di ruas
  // sejajar dan pertemuan sungai. Tepi tetap pada elevasi peta semula.
  const crown=marked ? .10 : kind==='river' ? .035 : 0;
  const sides=crown ? [-1,0,1] : [-1,1];
  for(const line of lines){
    const r=line.w/2;
    let prev,cut=0;
    function section(t,x,y,nx,ny,ink){
      const v=pos.length/3;
      for(const side of sides){
        const east=x+side*nx,north=y+side*ny;
        const elevation=dynamic?height(east,north):height;
        pos.push(east,side===0?elevation+crown:elevation,-north);
        if(kind!=='minor') rd.push(t,side*r,r);
        if(marked) paint.push(ink);
      }
      if(prev) for(let i=v;i<v+sides.length-1;i++){
        const back=i-sides.length;
        idx.push(back,i,i+1,back,i+1,back+1);
      }
    }
    const stops=line.gaps?.flatMap(([a,b])=>[a-.25,a,b,b+.25])??[];
    const ink=i=>i%4===0||i%4===1?255:0;
    sections(line,r,kind,(t,x,y,nx,ny)=>{
      while(cut<stops.length && stops[cut]<=t){
        const d=stops[cut];
        if(prev && d>prev.t && d<t){
          const f=(d-prev.t)/(t-prev.t);
          const lerp=(a,b)=>a+(b-a)*f;
          section(d,lerp(prev.x,x),lerp(prev.y,y),lerp(prev.nx,nx),lerp(prev.ny,ny),ink(cut+1));
        }
        cut++;
      }
      section(t,x,y,nx,ny,ink(cut));
      prev={t,x,y,nx,ny};
    });
  }
  const g=new THREE.BufferGeometry();
  g.userData.home=settle(pos);
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  if(kind!=='minor') g.setAttribute('aRd',new THREE.Float32BufferAttribute(rd,3));
  if(marked) g.setAttribute('aPaint',new THREE.Uint8BufferAttribute(paint,1,true));
  const normal=new Int8Array(pos.length);
  for(let i=1;i<normal.length;i+=3) normal[i]=127;
  g.setAttribute('normal',new THREE.BufferAttribute(normal,3,true));
  g.setIndex(idx);
  return g;
}
