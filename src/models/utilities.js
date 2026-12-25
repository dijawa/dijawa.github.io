import * as THREE from 'three';
import { mapBounds } from '../viewport.js';
import { place, roaming, settle } from '../origin.js';
import { streetLampPositions, sections } from '../ribbons.js';
import { heightAt, relief } from '../relief.js';

const grey=0x79878b, dark=0x38444a, concrete=0xb9b6a9;
const cube=new THREE.BoxGeometry(), steel=new THREE.MeshLambertMaterial();
const conductor=new THREE.LineBasicMaterial({color:0x354045});

// One instance buffer and one line buffer per visible cell. All input positions
// are in map metres (east, north), including the endpoints of inclined beams.
function batch(){
  const matrices=[], colors=[], wires=[];
  const matrix=new THREE.Matrix4(), scale=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
  const dir=new THREE.Vector3(), q=new THREE.Quaternion();
  function box(color,x,n,y,w,h,d,a=0){
    matrix.makeRotationY(a).scale(scale.set(w,h,d)).setPosition(x,y,-n);
    matrices.push(matrix.clone());
    colors.push(color);
  }
  function beam(color,x,n,y,u,v,h,r){
    dir.set(u-x,h-y,n-v);
    const len=dir.length();
    q.setFromUnitVectors(up,dir.normalize());
    matrix.makeRotationFromQuaternion(q).scale(scale.set(r,len,r)).setPosition((x+u)/2,(y+h)/2,-(n+v)/2);
    matrices.push(matrix.clone());
    colors.push(color);
  }
  function wire(x,n,y,u,v,h){wires.push(x,y,-n,u,h,-v);}
  function finish(){
    const group=new THREE.Group();
    if(matrices.length){
      const mesh=roaming(new THREE.InstancedMesh(cube,steel,matrices.length)), c=new THREE.Color();
      matrices.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c.set(colors[i]));});
      mesh.castShadow=mesh.receiveShadow=true;
      group.add(mesh);
    }
    if(wires.length){
      const g=new THREE.BufferGeometry(),at=settle(wires);
      g.setAttribute('position',new THREE.Float32BufferAttribute(wires,3));
      group.add(place(new THREE.LineSegments(g,conductor),at));
    }
    return group;
  }
  return {box,beam,wire,finish};
}

export function streets(rows){
  const {box,beam,wire,finish}=batch();
  streetLampPositions(rows,(x,n,dx,dn)=>{
    box(grey,x+dx,n+dn,3.85,.21,6.4,.21);
    beam(grey,x+dx,n+dn,6.6,x,n,7,.16);
    box(0xffe8b2,x,n,7,.76,.19,.38,Math.atan2(dn,dx));
  });
  for(const row of rows){
    const r=row.w/2;
    let prev;
    sections(row,r,'major',(t,x,n)=>{
      if(prev && t>prev.t){
        const dx=x-prev.x,dn=n-prev.n,a=Math.atan2(dn,dx);
        const len=Math.hypot(dx,dn);
        const strip=(lo,hi)=>{
          const f=((lo+hi)/2-prev.t)/(t-prev.t), l=(hi-lo)*len/(t-prev.t);
          if(l<.3)return;
          const u=prev.x+f*dx,v=prev.n+f*dn;
          if(row.w>=16)box(0x9e9e96,u,v,1.47,l+.08,.69,.53,a);
          if(row.w<=16)for(const side of [-1,1]){
            const d=side*(r+.76);
            box(concrete,u-d*Math.sin(a),v+d*Math.cos(a),1.01,l+.18,.58,1.65,a);
            const drain=side*(r+.16);
            if(l>5)box(dark,u-drain*Math.sin(a),v+drain*Math.cos(a),1.32,l,.05,.26,a);
          }
          // Local distribution lines follow one kerb and stop before junctions.
          if(row.w<=12 && l>=28){
            const spans=Math.ceil(l/43),s=Math.sin(a),c=Math.cos(a);
            const x=u-(l/2-2)*c-(r+1.23)*s,n=v-(l/2-2)*s+(r+1.23)*c;
            const step=(l-4)/spans;
            for(let j=0;j<=spans;j++){
              const e=x+j*step*c,b=n+j*step*s;
              box(grey,e,b,5.23,.24,8.12,.24);
              box(dark,e,b,8.76,.16,.19,1.8,a);
              if(!j)continue;
              for(const offset of [-.7,0,.7])for(let i=0;i<5;i++){
                const m=e-offset*s-step*c*i/5,p=b+offset*c-step*s*i/5;
                wire(m,p,8.93-.12*i*(5-i),m-step*c/5,p-step*s/5,8.93-.12*(i+1)*(4-i));
              }
            }
            box(0x207057,x+2*c,n+2*s,1.87,.74,1.1,.65,a);
            box(0xffbf34,x+2*c,n+2*s,2.46,.84,.16,.75,a);
          }
        };
        let start=prev.t;
        for(const [lo,hi] of row.gaps??[]){
          if(hi<=start)continue;
          if(lo>=t)break;
          strip(start,lo);
          start=hi;
        }
        strip(start,t);
      }
      prev={t,x,n};
    });
  }
  return finish();
}

// On a divided motorway the centre divider belongs on the right shoulder
// of each one-way carriageway. Ramps and the existing bridge rails stay clear.
export function motorwayEdges(paths){
  const {box,beam,finish}=batch();
  for(const {sections} of paths){
    let next=23;
    for(let i=1;i<sections.length;i++){
      const [x,n,h,ux,un]=sections[i-1],[u,v,y,vx,vn]=sections[i];
      const len=Math.hypot(u-x,v-n);
      if(h||y||!len){next=23;continue;}
      beam(0xb8b5a9,x-ux,n-un,1.56,u-vx,v-vn,1.56,.69);
      for(;next<len;next+=46){
        const f=next/len,a=x+(u-x)*f,b=n+(v-n)*f;
        const dx=ux+(vx-ux)*f,dn=un+(vn-un)*f;
        box(grey,a+dx,b+dn,5.2,.23,8.45,.23);
        beam(grey,a+dx,b+dn,9.18,a+dx*.57,b+dn*.57,9.8,.19);
        box(0xffe8b2,a+dx*.57,b+dn*.57,9.8,.88,.22,.49,Math.atan2(dn,dx));
      }
      next-=len;
    }
  }
  return finish();
}

// Follow the actual physical sections after overlap removal, including the
// elevated approach to Gambir. Keep contact wires continuous at cell seams.
export function catenary(rows,elevation,stops){
  const {box,wire,beam,finish}=batch();
  for(const {pts,cutStart,cutEnd,offset=0} of rows){
    let distance=offset;
    for(let i=2;i<pts.length;i+=2){
      const x=pts[i-2],n=pts[i-1],dx=pts[i]-x,dn=pts[i+1]-n,len=Math.hypot(dx,dn);
      if(!len)continue;
      const a=Math.atan2(dn,dx),u=-dn/len,v=dx/len;
      const first=cutStart && i===2 ? len/2:0;
      const last=cutEnd && i===pts.length-2 ? len/2:len;
      let at=first;
      for(let k=Math.ceil((distance+first-19)/42);;k++){
        const s=Math.min(last,k*42+19-distance);
        const px=x+s*dx/len,pn=n+s*dn/len,y=elevation(px,pn);
        const ax=x+at*dx/len,an=n+at*dn/len,h=elevation(ax,an);
        for(const d of [-2.05,2.05]){
          wire(ax+u*d,an+v*d,h+5.5,px+u*d,pn+v*d,y+5.5);
          wire(ax+u*d,an+v*d,h+6.3,px+u*d,pn+v*d,y+6.3);
        }
        if(s===last)break;
        if(!stops.some(p=>(px-p.x)**2+(pn-p.n)**2<(p.radius??100)**2)){
          box(grey,px,pn,y+7, .28,.34,10.6,a);
          for(const sign of [-1,1]){
            const b=sign*4.8;
            box(grey,px+u*b,pn+v*b,y+3.1,.28,8,.28,a);
            beam(grey,px+u*b,pn+v*b,y+5.3,px+u*b*.7,pn+v*b*.7,y+7,.14);
            box(dark,px+u*sign*2.05,pn+v*sign*2.05,y+6.25,.15,1.5,.15);
          }
        }
        at=s;
      }
      distance+=len;
    }
  }
  return finish();
}

// Between two towers a wire hangs from both, not along the hills below. The
// picture lifts each of its points by the ground there, so take that off.
export const LOWEST=9;
export function hang([x,n,h],[u,v,y],height=heightAt) {
  const from=h+height(x,-n),to=y+height(u,-v),points=[[x,n,h]];
  for(let k=1;k<8;k++){
    const t=k/8,a=x+(u-x)*t,b=n+(v-n)*t;
    points.push([a,b,Math.max(LOWEST,from+(to-from)*t-30*t*(1-t)-height(a,-b))]);
  }
  points.push([u,v,y]);
  return points;
}

// `hidden` tells where a landmark stands in the place of a tower.
export function powerGrid(world,viewport,spans,hidden){
  const poles=new Map(), rows=[];
  for(const [x,n,u,v,high] of spans){
    const ends=[];
    for(const [a,b] of [[x,n],[u,v]]){
      const key=a+','+b;
      if(!poles.has(key)){
        const tower={x:a,n:b,h:high?52:34,angle:Math.atan2(v-n,u-x)};
        poles.set(key,tower);
        rows.push({pts:[a,b],tower});
      }
      ends.push(poles.get(key));
    }
    rows.push({pts:[x,n,u,v],ends});
  }
  function arm({x,n,h,angle},side,j){
    const d=side*(j===1?.18:.145)*h;
    return [x-d*Math.sin(angle),n+d*Math.cos(angle),h*(.62+j*.15)];
  }
  viewport.batch(world,rows,r=>mapBounds(r.pts,56,12),(items,level)=>{
    const mode=level%4;
    const {box,beam,wire,finish}=batch();
    for(const {tower,ends} of items){
      if(tower){
        const {x,n,h,angle}=tower;
        if(hidden?.('tower',[x,n]))continue;
        const foot=(s,t,y)=>[x+s*(h-y)*.09,n+t*(h-y)*.09,y];
        for(const s of [-1,1])for(const t of [-1,1]){
          beam(grey,...foot(s,t,0),x,n,h,.43);
          if(mode===2)for(let j=0;j<6;j++){
            const y=j*h/7,z=y+h/7;
            beam(grey,...foot(s,t,y),...foot(-s,t,z),.16);
            beam(grey,...foot(s,t,y),...foot(s,-t,z),.16);
          }
        }
        for(let j=0;j<3;j++)for(const side of [-1,1]){
          const [a,b,c]=arm(tower,side,j);
          beam(grey,x,n,c+1.3,a,b,c+1.3,.36);
          beam(grey,x,n,c+3.4,a,b,c+1.3,.22);
          box(dark,a,b,c+.65,.39,1.38,.39,angle);
        }
      }else for(let j=0;j<3;j++)for(const side of [-1,1]){
        const [x,n,h]=arm(ends[0],side,j);
        const reverse=Math.cos(ends[0].angle-ends[1].angle)<0;
        const [u,v,y]=arm(ends[1],reverse?-side:side,j);
        hang([x,n,h],[u,v,y]).reduce((prev,next)=>{wire(...prev,...next);return next;});
      }
    }
    return finish();
    // Made again when the ground below has more or less detail.
  },{level:v=>v.height>(v.eco?950:2600)?0:(v.height<750?2:1)+relief.version*4},1400);
}

