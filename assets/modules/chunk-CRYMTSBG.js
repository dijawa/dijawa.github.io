import{B as Xo,E as Rc,F as Pc,L as Sc,O as Hc,P as Cc,R as Os,b as yc,c as ra,d as Ns,e as ia,i as wc,j as ca,o as Ec,p as Ac,q as Mc,s as di,u as Tc}from"./chunk-A46U5EQH.js";import{a as _s}from"./chunk-23EYEEWD.js";import{c as zc,e as kc}from"./chunk-DIGJ2K55.js";import{$ as Ae,B as fc,C as Fs,Ca as vc,D as bn,Da as W1,E as uc,Ea as Ls,F as fi,Fa as j1,G as _o,Ga as Wt,H as at,I as lo,Ia as V1,J as Fo,Ja as Ve,K as ne,Ka as ui,L as oo,La as gc,Ma as Yo,Na as x0,O as Ft,Oa as Va,P as Is,Qa as q1,R as fo,Ra as En,S as _e,Sa as We,Ta as bc,V as sa,W as D1,X as bt,Y as K1,Z as te,Za as Q0,d as rc,e as lt,fa as wo,g as yo,ga as He,h as L1,ha as uo,i as N1,ia as po,j as O1,ja as St,la as dc,m as Wa,ma as pc,n as ci,na as hc,o as li,oa as yn,p as Bo,pa as m0,q as ja,r as U1,ra as xt,sa as mc,t as G1,ta as s0,ua as Ce,v as gn,va as Kt,x as ic,xa as xc,y as cc,ya as wn,z as lc}from"./chunk-F64AUD2D.js";import{b as Bs}from"./chunk-K7ZQH2VR.js";var v0=(e,o)=>Math.round(e[o]*2)*1e6+Math.round(e[o+1]*2);function E3(e,o=!1,t){let n=new Map,s=new Uint8Array(e.length),a=[];for(let r=0;r<e.length;r++){let i=e[r].pts;if(!(i.length<4))for(let u of[0,i.length-2]){let c=v0(i,u),f=n.get(c);t?.has(c)?n.set(c,null):f===void 0?n.set(c,r):typeof f=="number"&&f!==r&&e[f].w===e[r].w&&(!o||v0(e[f].pts,0)===c!=(u===0))?n.set(c,[f,r]):n.set(c,null)}}for(let r=0;r<e.length;r++){let u=function(d){let p=[],h=r,v=v0(i.pts,d?0:i.pts.length-2);for(;Array.isArray(n.get(v));){let m=n.get(v),g=m[0]===h?m[1]:m[0];if(s[g])break;let x=e[g].pts,b=v0(x,0)===v?2:-2;for(let w=b>0?2:x.length-4;w>=0&&w<x.length;w+=b)p.push(x[w],x[w+1]);v=v0(x,b>0?x.length-2:0),h=g,s[g]=1}return p};if(s[r]||e[r].pts.length<4)continue;let i=e[r];s[r]=1;let c=u(!1),f=u(!0);if(!f.length&&!c.length){a.push(i);continue}let l=new Float32Array(f.length+i.pts.length+c.length);for(let d=0;d<f.length;d+=2)l[f.length-2-d]=f[d],l[f.length-1-d]=f[d+1];l.set(i.pts,f.length),l.set(c,f.length+i.pts.length),a.push({pts:l,w:i.w})}return a}function pi(e,o){let t=new Map,n=new Map,s=[];for(let a of e){let r=a.pts;for(let i of[0,r.length-2]){let u=i?i-2:2,c=r[i],f=r[i+1],l=c-r[u],d=f-r[u+1],p=Math.hypot(l,d),h=v0(r,i);t.set(h,p&&!t.has(h)?{x:c,y:f,u:l/p,v:d/p,row:a,h:a.high?.[i/2]??0}:null)}}for(let a of t.values()){if(!a)continue;let r=Math.floor(a.x/o),i=Math.floor(a.y/o);for(let c=r-1;c<=r+1;c++)for(let f=i-1;f<=i+1;f++)for(let l of n.get(c*1e5+f)??[]){if(a.row===l.row||Math.abs(a.h-l.h)>.45)continue;let d=l.x-a.x,p=l.y-a.y,h=Math.hypot(d,p);!h||h>o||d*a.u+p*a.v<.95*h||d*l.u+p*l.v>-.95*h||Math.abs(d*a.v-p*a.u)>2||Math.abs(d*l.v-p*l.u)>2||((!a.to||h<a.d)&&(a.to=l,a.d=h),(!l.to||h<l.d)&&(l.to=a,l.d=h))}let u=r*1e5+i;n.has(u)||n.set(u,[]),n.get(u).push(a)}for(let a of t.values()){let r=a?.to;!r||r.to!==a||(r.to=null,s.push({pts:[a.x,a.y,r.x,r.y],w:Math.min(a.row.w,r.row.w),high:[a.h,r.h]}))}return s}function jd(e){let o=E3([...e,...pi(e,28)]),t=new Map,n=[];for(let{pts:s}of o){for(let a of[0,s.length-2])t.set(v0(s,a),(t.get(v0(s,a))??0)+1);for(let a=2;a<s.length;a+=2){let r=s[a-2],i=s[a-1],u=s[a]-r,c=s[a+1]-i,f=Math.hypot(u,c);f&&n.push({p:s,x:r,y:i,len:f,u:u/f,v:c/f})}}return o.map(({pts:s,w:a})=>{let r=Array.from(s);for(let i of[0,s.length-2]){if(t.get(v0(s,i))!==1)continue;let u=i?i-2:2,c=s[i],f=s[i+1],l=c-s[u],d=f-s[u+1],p=Math.hypot(l,d);if(!p)continue;let h=l/p,v=d/p,m=48,g;for(let x of n){if(x.p===s||Math.abs(h*x.u+v*x.v)<.94)continue;let b=h*x.v-v*x.u;if(Math.abs(b)<.025)continue;let w=((x.x-c)*x.v-(x.y-f)*x.u)/b;if(w<=0||w>=m)continue;let y=c+w*h,E=f+w*v,R=(y-x.x)*x.u+(E-x.y)*x.v;R<0||R>x.len||(g=[y,E],m=w)}g&&(i?r.push(...g):r.unshift(...g))}return{pts:r,w:a}})}function A3(e,o,t,n){let s=o.x-e.x,a=o.y-e.y,r=(s*o.v-a*o.u)/t,i=(s*e.v-a*e.u)/t,u=(o.r+e.r*n)/Math.abs(t),c=(e.r+o.r*n)/Math.abs(t);if(r<-u||r>e.len+u||i<-c||i>o.len+c)return;let f=(d,p)=>d.h+d.slope*at.clamp(p,0,d.len);if(Math.abs(f(e,r)-f(o,i))>2)return;function l(d,p,h){var g;let v=d.start+at.clamp(p,0,d.len),m=Math.min(h,d.r*2.5)+.6;((g=d.row).gaps??(g.gaps=[])).push([v-m,v+m])}l(e,r,u),l(o,i,c)}function Bc(e){let o=new Map;for(let t of e){let n=t.pts,s=t.w/2,a=0;for(let r=2;r<n.length;r+=2){let i=n[r-2],u=n[r-1],c=n[r]-i,f=n[r+1]-u,l=Math.hypot(c,f);if(!l)continue;let d=t.high?.[r/2-1]??0,p={row:t,x:i,y:u,r:s,len:l,start:a,u:c/l,v:f/l,h:d,slope:((t.high?.[r/2]??0)-d)/l};a+=l;let h=Math.floor((Math.min(i,n[r])-s)/64),v=Math.floor((Math.max(i,n[r])+s)/64),m=Math.floor((Math.min(u,n[r+1])-s)/64),g=Math.floor((Math.max(u,n[r+1])+s)/64);for(let x=h;x<=v;x++)for(let b=m;b<=g;b++){let w=x*1e4+b,y=o.get(w);y||o.set(w,y=[]);for(let E of y){if(E.seen===p||E.row===t)continue;E.seen=p;let R=p.u*E.v-p.v*E.u;Math.abs(R)<.2||A3(p,E,R,Math.abs(p.u*E.u+p.v*E.v))}y.push(p)}}}for(let t of e){if(!t.gaps)continue;let n=[];for(let s of t.gaps.sort((a,r)=>a[0]-r[0])){let a=n.at(-1);a&&s[0]<a[1]+2?a[1]=Math.max(a[1],s[1]):n.push(s)}t.gaps=n}}function Vd(e,o=900){let t=[];for(let n of e){let s=n.pts,a=0,r=0,i=0;for(let u=2;u<s.length;u+=2){let c=Math.hypot(s[u]-s[u-2],s[u+1]-s[u-1]);i-r>=o&&c>0&&u<s.length-2&&v0(s,0)!==v0(s,s.length-2)&&(t.push({...n,pts:s.slice(a,u+2),offset:r,cutStart:a>0,cutEnd:!0}),a=u-2,r=i),i+=c}t.push(a?{...n,pts:s.slice(a),offset:r,cutStart:!0}:n)}return t}function Y1({pts:e,offset:o=0,cutStart:t,cutEnd:n},s,a,r){let i=[],u=o;for(let d=0;d<e.length;d+=2){let p=e[d],h=e[d+1],v=i.at(-1);if(v){let m=Math.hypot(p-v.x,h-v.y);if(m<.01)continue;v.len=m,v.u=(p-v.x)/m,v.v=(h-v.y)/m,u+=m}i.push({x:p,y:h,dist:u})}if(i.length<2)return;let c=i[0],f=i.at(-1),l=f.x===c.x&&f.y===c.y&&i.length>3;l&&Object.assign(f,{u:c.u,v:c.v,len:c.len});for(let d=0;d<i.length;d++){let p=i[d],h=d===0?l?i.at(-2):null:i[d-1],{x:v,y:m,dist:g}=p;if(!h||!p.len){let{u:k,v:F}=h||p,O=h?1:-1;if(h?n:t){let W=-O*(h||p).len/2;r(g+W,v+k*W,m+F*W,-F*s,k*s);continue}let Z=a==="rail"?0:s*.7;h&&r(g,v,m,-F*s,k*s),Z&&r(g+O*Z,v+O*k*Z,m+O*F*Z,-F*s*.7,k*s*.7),h||r(g,v,m,-F*s,k*s);continue}let x=Math.atan2(h.u*p.v-h.v*p.u,h.u*p.u+h.v*p.v),b=Math.abs(x),w=Math.tan(b/2),y=.47*Math.min(h.len,p.len),E=l&&(p===c||p===f);if(b<(a==="minor"?.52:.2)&&w*s<=y){let k=s/(1+Math.cos(x));r(g,v,m,-(h.v+p.v)*k,(h.u+p.u)*k);continue}let R=Math.min(y,s*(a==="river"?3:1.8)*w),P=R/w,S=Math.sign(x),A=v-h.u*R-h.v*S*P,T=m-h.v*R+h.u*S*P,M=Math.max(0,P-s),H=P+s,z=(M+H)/2,_=(H-M)/2,C=Math.ceil(b/(a==="minor"?.48:.25));E&&(C+=C%2);for(let k=0;k<=C;k++){let F=k/C;if(l&&(p===c&&F<.5||p===f&&F>.5))continue;let O=Math.cos(x*F),Z=Math.sin(x*F),W=-h.v*O-h.u*Z,G=h.u*O-h.v*Z;r(g+R*(2*F-1),A-W*S*z,T-G*S*z,W*_,G*_)}}}var la=34;function _c(e,o){let t=[];for(let n of e){let s=n.w/2,a;Y1(n,s,"major",(r,i,u,c,f)=>{if(a&&r>a.t){let l=Math.ceil(a.t/la-.5);for(let d=l;(d+.5)*la<r;d++){let p=((d+.5)*la-a.t)/(r-a.t),h=(d%2?-1:1)*(s-1)/s,v=a.x+(i-a.x)*p+h*(a.nx+(c-a.nx)*p),m=a.y+(u-a.y)*p+h*(a.ny+(f-a.ny)*p);if(o){if(!n.gaps?.some(([g,x])=>(d+.5)*la>=g&&(d+.5)*la<=x)){let g=Math.sign(h)*1.4/s;o(v,m,g*(a.nx+(c-a.nx)*p),g*(a.ny+(f-a.ny)*p))}}else t.push(v,7,-m)}}a={t:r,x:i,y:u,nx:c,ny:f}})}return t}function qd(e,o,t){let n=[],s=[],a=[],r=[],i=t==="major",u=typeof o=="function",c=i?.1:t==="river"?.035:0,f=t==="rail"&&e.every(h=>h.w===4.2),l=f?[-1,-.88/2.1,-.56/2.1,0,.56/2.1,.88/2.1,1]:c?[-1,0,1]:[-1,1];for(let h of e){let x=function(y,E,R,P,S,A){let T=n.length/3;for(let M of l){let H=E+M*P,z=R+M*S,_=u?o(H,z):o;n.push(H,_+(f&&M&&Math.abs(M)<1?.105:M===0?c:0),-z),t!=="minor"&&s.push(y,M*v,v),i&&r.push(A)}if(m)for(let M=T;M<T+l.length-1;M++){let H=M-l.length;a.push(H,M,M+1,H,M+1,H+1)}},v=h.w/2,m,g=0,b=h.gaps?.flatMap(([y,E])=>[y-.25,y,E,E+.25])??[],w=y=>y%4===0||y%4===1?255:0;Y1(h,v,t,(y,E,R,P,S)=>{for(;g<b.length&&b[g]<=y;){let A=b[g];if(m&&A>m.t&&A<y){let T=(A-m.t)/(y-m.t),M=(H,z)=>H+(z-H)*T;x(A,M(m.x,E),M(m.y,R),M(m.nx,P),M(m.ny,S),w(g+1))}g++}x(y,E,R,P,S,w(g)),m={t:y,x:E,y:R,nx:P,ny:S}})}let d=new Ae;d.userData.home=ra(n),d.setAttribute("position",new te(n,3)),t!=="minor"&&d.setAttribute("aRd",new te(s,3)),i&&d.setAttribute("aPaint",new K1(r,1,!0));let p=new Int8Array(n.length);for(let h=1;h<p.length;h+=3)p[h]=127;return d.setAttribute("normal",new bt(p,3,!0)),d.setIndex(a),d}function Xd(e){let o={uWallPBR:{},uTilePBR:{}},t=(i,u)=>{let c=new uo(i,u,u,gn);return c.wrapS=c.wrapT=Wa,c.colorSpace=Fs,c.generateMipmaps=!0,c.minFilter=ja,c.magFilter=Bo,c.anisotropy=Math.min(16,e.capabilities.getMaxAnisotropy()),c.needsUpdate=!0,c},n=(i,u)=>{let c=new Uint8Array(i*i*4);for(let f=0;f<i;f++)for(let l=0;l<i;l++){let[d,p,h,v]=u(l/i,f/i,l,f,i),m=(f*i+l)*4;c[m]=Math.max(0,Math.min(255,Math.round(d*255))),c[m+1]=Math.max(0,Math.min(255,Math.round(p*255))),c[m+2]=Math.max(0,Math.min(255,Math.round(h*255))),c[m+3]=Math.max(0,Math.min(255,Math.round(v*255)))}return t(c,i)},s=(i,u,c)=>{let f=(i%c+c)%c,l=(u%c+c)%c,d=Math.sin(f*127.1+l*311.7)*43758.5453;return d-Math.floor(d)},a=(i,u,c)=>{let f=i*c,l=u*c,d=Math.floor(f),p=Math.floor(l),h=f-d,v=l-p,m=h*h*(3-2*h),g=v*v*(3-2*v),x=s(d,p,c),b=s(d+1,p,c),w=s(d,p+1,c),y=s(d+1,p+1,c);return x+(b-x)*m+(w-x)*g+(x-b-w+y)*m*g},r=(i,u,c)=>a(i,u,c)*.5+a(i,u,c*2)*.28+a(i,u,c*4)*.14+a(i,u,c*8)*.08;return o.uWallPBR.value=n(512,(i,u)=>{let c=r(i,u,6),f=r(i*2+.3,u*2+.7,14),l=a(i,u,56)*.62+a(i,u,112)*.38,d=Math.min(Math.abs(u*4%1-.5),.5),p=Math.min(Math.abs((i*2+Math.floor(u*4)*.5)%1-.5),.5),h=d>.486||p>.492?1:0,v=i*4%1-.5,m=u*4%1-.5,g=Math.hypot(v,m)<.048?1:0,x=a(i,u*.25,24),b=Math.max(0,c*.52+f*.48-h*.28-g*.34),w=l*.74+f*.26,y=Math.max(.45,.84+.16*c-h*.2-g*.26-Math.max(0,.38-l)*.18-(1-x)*.06),E=Math.min(.98,.56+.34*(1-c)+.22*(l-.5)+h*.14+(1-x)*.08);return[b,w,y,E]}),o.uTilePBR.value=n(256,(i,u)=>{let c=Math.floor(i*10),f=Math.floor(u*8),l=i*10%1,d=u*8%1,p=.5+.5*Math.sin((l-.15)*Math.PI*2),h=Math.pow(d,.65),v=d<.09?1-d/.09:0,m=l<.07||l>.93?1:0,g=a(i,u,32),x=s(c,f,10)*.16,b=Math.max(0,(p*.48+h*.52)*(1-v*.55)*(1-m*.25)),w=a(i,u,64)*.6+g*.4,y=(.72+.28*h)*(1-v*.38)*(.88+.12*p)*(.9+x),E=.52+.34*(1-p*.5)+(g-.5)*.2+v*.2;return[b,w,y,E]}),o}var X1=`
      /* Analytical box-filtered periodic square wave of duty w in [0,1] centered at 0.5 over pixel footprint fw.
         Mathematically alias-free at every zoom/pan phase and strictly energy-conserving (converges smoothly to w). */
      float bldBoxPulse(float x, float w, float fw) {
        float f = max(fw, 1e-4);
        float h = 0.5 * clamp(w, 0.0, 1.0);
        float x0 = x - 0.5 * f, x1 = x + 0.5 * f;
        float i0 = floor(x0) * w + clamp(fract(x0) - (0.5 - h), 0.0, w);
        float i1 = floor(x1) * w + clamp(fract(x1) - (0.5 - h), 0.0, w);
        return clamp((i1 - i0) / f, 0.0, 1.0);
      }
      /* Shared 3-tier Nyquist-safe structural bands (3-floor, 6-floor, 10.5m structural bays) \u2014 identical on near shell & overview proxy. */
      void bldMacroBands(float H, float yb, float xCoord, float effFloor, vec2 fwUv, float lodX, float lodY, float band, inout vec3 bCol) {
        if (H <= 12.0 || band <= 0.001) return;
        float macY = yb / (effFloor * 3.0), macFw = max(fwUv.y / (effFloor * 3.0), 1e-4);
        float macBand = bldBoxPulse(macY, 0.28, macFw) * (1.0 - smoothstep(0.18, 0.45, macFw));
        float macX = xCoord / 10.5, macFx = max(fwUv.x / 10.5, 1e-4);
        float macBay = bldBoxPulse(macX, 0.24, macFx) * (1.0 - smoothstep(0.18, 0.45, macFx));
        bCol *= (1.0 - 0.18 * macBand * lodY * band) * (1.0 - 0.15 * macBay * lodX * band);
        if (H > 28.0) {
          float supY = yb / (effFloor * 6.0), supFw = max(fwUv.y / (effFloor * 6.0), 1e-4);
          float supBand = bldBoxPulse(supY, 0.26, supFw) * (1.0 - smoothstep(0.18, 0.48, supFw));
          bCol *= 1.0 - 0.20 * supBand * smoothstep(0.14, 0.34, macFw) * band;
        }
      }
      /* Shared Grade-A Jakarta Makro-Artikulasi v2 (metallic fins, shadow-box belts, sky-lobby, crown, podium, solar relief).
         Evaluated identically on near shell (bld) and overview proxy (bldLod2) so towers > 22 m NEVER shift brightness or tint on zoom-out! */
      void bldMacroArtic(float seed, float H, float yBase, float yb, float xCoord, float effFloor, vec2 fwUv, vec3 Nw, vec3 Tw, inout vec3 bCol, inout float winMask) {
        if (H <= 22.0) return;
        float Hb = max(H - yBase, 4.0), tallK = smoothstep(22.0, 68.0, H);
        float hv = hash11(seed * 3.7 + 1.3), hv2 = hash11(seed * 9.1 + 4.7);
        float fwYb = max(fwUv.y, 1e-4);
        float finS = mix(4.6, 7.8, hv), finC = xCoord / finS, finFw = max(fwUv.x / finS, 1e-4);
        float fin = bldBoxPulse(finC, 2.0 * mix(0.42, 0.64, hv2) / finS, finFw) * step(hv, 0.82);
        float beltS = effFloor * (hv > 0.58 ? 4.0 : (hv > 0.28 ? 3.0 : 2.0)), beltC = yb / beltS, beltFw = max(fwUv.y / beltS, 1e-4);
        float belt = bldBoxPulse(beltC, 2.0 * 0.52 / beltS, beltFw) * step(0.18, hv);
        float lobC = (yb + 26.0 * hv) / 52.0, lobFw = max(fwUv.y / 52.0, 1e-4);
        float lobby = bldBoxPulse(lobC, 2.0 * 1.9 / 52.0, lobFw) * smoothstep(75.0, 115.0, H) * smoothstep(10.0 - fwYb, 10.0 + fwYb, yb) * (1.0 - smoothstep(Hb - 11.0 - fwYb, Hb - 11.0 + fwYb, yb));
        float crown = smoothstep(Hb - 9.5, Hb - 7.8, yb) * smoothstep(38.0, 65.0, H);
        float podium = (1.0 - smoothstep(13.5, 15.5, yb)) * smoothstep(50.0, 82.0, H);
        vec3 finTint = hv2 < 0.35 ? vec3(1.16, 1.15, 1.13) : hv2 < 0.68 ? vec3(1.18, 1.11, 0.98) : vec3(0.78, 0.80, 0.84);
        { vec3 sD = normalize(uSunDir); float nl = dot(sD, Nw);
          if (nl > 0.02 && sD.y > 0.0) {
            float inv = 1.0 / max(nl, 0.08);
            float wB = 0.52 / beltS, eB = 0.5 - wB;
            float LsB = clamp(min(0.52 * sD.y * inv, beltS * 0.45) / beltS, 0.0, max(0.0, eB));
            float shB = bldBoxPulse(beltC + (0.5 - eB + 0.5 * LsB), LsB, beltFw) * step(0.18, hv);
            float tS = dot(sD, Tw), LsF = clamp(min(0.56 * abs(tS) * inv, finS * 0.4) / finS, 0.0, 0.48), wF = mix(0.42, 0.64, hv2) / finS;
            float shOffF = tS > 0.0 ? (0.5 - (0.5 - wF - 0.5 * LsF)) : (0.5 - (0.5 + wF + 0.5 * LsF));
            float shF = bldBoxPulse(finC + shOffF, LsF, finFw) * step(hv, 0.82);
            float relief = clamp(shB + shF, 0.0, 1.0) * tallK * smoothstep(0.02, 0.25, nl);
            bCol *= 1.0 - 0.34 * relief; winMask *= 1.0 - 0.34 * relief;
          } }
        bCol = mix(bCol, bCol * finTint + srgb(vec3(0.045)), fin * 0.58 * tallK);
        bCol *= 1.0 - (0.18 * belt + 0.38 * lobby + 0.14 * podium) * tallK;
        bCol = mix(bCol, bCol * mix(vec3(1.12), vec3(1.16, 1.11, 1.02), hv2) + srgb(vec3(0.03, 0.028, 0.024)), crown * 0.65);
        winMask *= 1.0 - clamp(fin * 0.68 + belt * 0.52 + lobby * 0.92 + crown * 0.56, 0.0, 0.96) * tallK;
      }
      void styleOf(float s, out vec3 col, out vec4 win){
        /* PALET ARCHVIZ LUMION TERPADU: menyelaraskan seluruh 9.199 gedung reguler dengan Grand Hyatt, Plaza Indonesia, Grand Indonesia, & Menara BCA! */
        if (s < 0.5)      { col = vec3(0.76,0.69,0.58); win = vec4(3.2, 0.55, 0.50, 0.0); }
        else if (s < 1.5) { col = vec3(0.74,0.47,0.34); win = vec4(3.0, 0.45, 0.55, 0.0); }
        else if (s < 2.5) { col = vec3(0.34,0.48,0.62); win = vec4(1.6, 0.90, 0.78, 1.0); }
        else if (s < 3.5) { col = vec3(0.80,0.74,0.64); win = vec4(4.2, 0.32, 0.62, 0.0); }
        else if (s < 4.5) { col = vec3(0.73,0.68,0.60); win = vec4(1.0, 0.0, 0.0, 0.0); }
        else if (s < 5.5) { col = vec3(0.66,0.70,0.75); win = vec4(5.0, 0.45, 0.70, 0.0); }
        else              { col = vec3(0.78,0.69,0.56); win = vec4(3.4, 0.34, 0.42, 0.0); }
      }
      /* warna OSM di-pack R\xB765536+G\xB7256+B dalam satu float. Putih (16 777 215) ada di batas mantissa float32: interpolasi koreksi-perspektif
         menggesernya \xB12 \u2192 16 777 216 \u2192 G=B=0 = bintik MERAH di batang Monas saat mode perspektif. Bulatkan & jepit sebelum dibongkar */
      vec3 unpackCol(float c){ c = clamp(floor(c + 0.5), 0.0, 16777215.0); return vec3(floor(c/65536.0), mod(floor(c/256.0),256.0), mod(c,256.0)) / 255.0; }
vec3 bldWallBase(vec4 inf, float packed, vec3 bpos, out vec4 win) {
      vec3 bCol; styleOf(inf.y, bCol, win);
      if (packed >= 0.0 && inf.z < 0.5) bCol = unpackCol(packed);
      float seed = inf.x; float isRoof = inf.z;
      /* variasi per gedung terkendali & harmonis (rentang nilai rapat 0.88..1.04 agar menyatu dengan Grand Hyatt/BCA/GI!) */
      float vJ = 0.88 + 0.16 * hash11(seed*3.1); vec3 hueJ = vJ * vec3(1.0 + 0.04*(hash11(seed*5.7)-0.5), 1.0, 1.0 + 0.04*(hash11(seed*9.3)-0.5));
      if (hash11(seed*11.3) > 0.86 && inf.y < 0.5) hueJ *= vec3(0.90, 0.94, 0.98);
      bool marbleS = inf.y > 3.5 && inf.y < 4.5, ruko = inf.y > 6.5;
      if ((inf.y < 0.5 || (inf.y > 2.5 && inf.y < 3.5) || (inf.y > 4.5 && inf.y < 5.5)) && packed < 0.0 && inf.z < 0.5) {
        float hp = hash11(seed * 23.9);
        /* DISTRICT ARCHITECTURAL GRAMMAR v2: 8 palet arsitektur Jakarta CBD (alabaster, champagne travertine, glacier silver, safir, zamrud teal, perunggu-pewter, terakota-batu, grafit baja) + mid-rise tropis hangat! */
        if (inf.w > 34.0) {
          bCol = hp < 0.16 ? vec3(0.86, 0.83, 0.77)
               : hp < 0.30 ? vec3(0.81, 0.75, 0.65)
               : hp < 0.44 ? vec3(0.77, 0.81, 0.86)
               : hp < 0.58 ? vec3(0.24, 0.38, 0.54)
               : hp < 0.71 ? vec3(0.20, 0.40, 0.44)
               : hp < 0.82 ? vec3(0.50, 0.46, 0.41)
               : hp < 0.91 ? vec3(0.73, 0.58, 0.46)
               : vec3(0.32, 0.36, 0.42);
        } else {
          bCol = hp < 0.24 ? vec3(0.87, 0.82, 0.73)
               : hp < 0.44 ? vec3(0.81, 0.75, 0.65)
               : hp < 0.60 ? vec3(0.74, 0.66, 0.56)
               : hp < 0.74 ? vec3(0.68, 0.73, 0.78)
               : hp < 0.86 ? vec3(0.54, 0.66, 0.74)
               : vec3(0.76, 0.52, 0.39);
        }
      }
      if (inf.y > 5.5 && inf.y < 6.5 && packed < 0.0 && inf.z < 0.5) { float hp = hash11(seed * 31.7); /* hunian & kampung kohesif hangat ala maket miniatur */
        bCol = hp < 0.36 ? vec3(0.86,0.80,0.70) : hp < 0.58 ? vec3(0.82,0.72,0.58) : hp < 0.74 ? vec3(0.62,0.74,0.82) : hp < 0.88 ? vec3(0.66,0.76,0.66) : vec3(0.80,0.58,0.46); }
      if (ruko && packed < 0.0) { float hp = hash11(seed * 17.3); /* deret ruko rapi & cerah */
        bCol = hp < 0.35 ? vec3(0.85,0.80,0.71) : hp < 0.60 ? vec3(0.80,0.69,0.56) : hp < 0.78 ? vec3(0.60,0.72,0.66) : hp < 0.90 ? vec3(0.58,0.68,0.78) : vec3(0.79,0.56,0.44); }
      bCol = srgb(marbleS ? bCol * vec3(0.98, 0.985, 1.0) * (0.97 + 0.04 * vnoise(bpos.xz * 0.3 + bpos.y * 0.2)) : bCol * hueJ);
  return bCol;
}
void bldRoofSurf(float seed, float sty, float isRoof, float glass, bool marbleS, vec3 bpos, float fwW, float ribAA, float seamAA, float roofNoiseAA, float closeK,
                 inout vec3 bCol, inout float bumpH, inout float pbrAO, inout float pbrR, inout float isZincR) {
  if (isRoof > 1.5) {
        /* 7 MATERIAL ATAP RUMAH INDONESIA 2025-2026 (memecah dominasi genteng merah oranye!):
           - 6.00 (<6.05): Genteng tanah liat terakota klasik (Jatiwangi/Karang Pilang, natural variasi bata-kopi-slate)
           - 6.10 (6.05..6.14): Genteng beton flat charcoal / bitumen shingle hitam doff (Modern Tropis, American, Neo-Klasik)
           - 6.18 (6.14..6.23): Genteng beton flat abu-abu slate / concrete grey (Japandi, Skandinavia)
           - 6.26 (6.23..6.29): Genteng keramik glazur coklat espresso / dark coffee (Warm Minimalism, Biofilik)
           - 6.30 / 6.40 (6.29..6.48): Atap pemukiman padat / kampung kota (seng, asbes, spandek pudar, terpal, genteng tua)
           - 6.52 (6.48..6.56): Atap spandek / standing-seam baja hitam-grafit arsitektural (Industrial, Tropis Industrial)
           - 6.60 (6.56..6.72): Kanopi terbuka spandek cool-grey (building=roof)
           - 6.80 (>6.72): Atap metal berpasir / spandek pasir sage-green, deep-teal & biru-abu modern */
        float rtI = hash11(seed * 7.7);
        vec3 tile = rtI < 0.74
          ? mix(vec3(0.71, 0.35, 0.20), vec3(0.56, 0.27, 0.16), hash11(seed * 3.9))
          : rtI < 0.88
            ? mix(vec3(0.32, 0.22, 0.17), vec3(0.42, 0.28, 0.20), hash11(seed * 4.7))
            : mix(vec3(0.22, 0.24, 0.27), vec3(0.34, 0.35, 0.37), hash11(seed * 5.1));
        #ifdef MOBILE_SHADER
        vec4 tp = texture2D(uWallPBR, bpos.xz * 0.26 + vec2(seed * 0.13, 0.0));
        vec4 tp2 = tp;
        #else
        vec4 tp = texture2D(uTilePBR, bpos.xz * 0.24 + vec2(seed * 0.13, 0.0));
        vec4 tp2 = texture2D(uTilePBR, bpos.xz * 0.68 + vec2(0.0, seed * 0.09));
        #endif
        if (sty > 6.56 && sty < 6.72) {
          /* kanopi terbuka (gaya 6.6): atap spandek/baja bergelombang rapi (Nyquist AA) */
          isZincR = 1.0;
          float rib = mix(0.5, 0.5 + 0.5 * sin(dot(bpos.xz, vec2(0.7071, 0.7071)) * 18.0 + seed), ribAA);
          float seam = (1.0 - smoothstep(0.0, 0.04, abs(fract(dot(bpos.xz, vec2(-0.7071, 0.7071)) * 0.22) - 0.5))) * seamAA;
          float weath = smoothstep(0.55, 0.88, fbm(bpos.xz * 0.14 + seed));
          vec3 cBase = mix(vec3(0.52,0.56,0.60), vec3(0.42,0.47,0.52), hash11(seed * 5.3));
          tile = mix(cBase, vec3(0.45,0.44,0.42), weath * 0.35) * (0.88 + 0.16 * rib) * (1.0 - 0.22 * seam);
          bumpH = rib * 0.65 + tp2.g * 0.25; pbrAO = (0.9 + 0.1 * rib) * (1.0 - 0.15 * seam); pbrR = mix(0.32, 0.58, weath);
        } else if (sty > 6.48 && sty <= 6.56) {
          /* atap spandek / standing-seam baja hitam-grafit (Nyquist AA) */
          isZincR = 1.0;
          float rib = mix(0.5, 0.5 + 0.5 * sin(dot(bpos.xz, vec2(0.7071, 0.7071)) * 22.0 + seed * 1.7), ribAA);
          float seam = (1.0 - smoothstep(0.0, 0.035, abs(fract(dot(bpos.xz, vec2(-0.7071, 0.7071)) * 0.28) - 0.5))) * seamAA;
          vec3 cDark = mix(vec3(0.18, 0.20, 0.23), vec3(0.27, 0.29, 0.33), hash11(seed * 6.3));
          tile = cDark * (0.90 + 0.14 * rib) * (1.0 - 0.20 * seam);
          bumpH = rib * 0.72 + tp2.g * 0.18; pbrAO = (0.88 + 0.12 * rib) * (1.0 - 0.14 * seam); pbrR = mix(0.34, 0.48, hash11(seed * 8.9));
        } else if (sty >= 6.72) {
          /* atap metal berpasir / spandek pasir modern (Nyquist AA) */
          isZincR = 1.0;
          float rib = mix(0.5, 0.5 + 0.5 * sin(dot(bpos.xz, vec2(0.7071, 0.7071)) * 20.0 + seed * 2.3), ribAA);
          float sh = hash11(seed * 11.7);
          vec3 mCol = sh < 0.40 ? mix(vec3(0.25, 0.35, 0.31), vec3(0.32, 0.42, 0.36), hash11(seed * 4.1))
                    : sh < 0.72 ? mix(vec3(0.21, 0.33, 0.39), vec3(0.28, 0.39, 0.46), hash11(seed * 4.1))
                    : mix(vec3(0.33, 0.36, 0.41), vec3(0.42, 0.44, 0.48), hash11(seed * 4.1));
          tile = mCol * (0.88 + 0.16 * rib);
          bumpH = rib * 0.55 + tp2.g * 0.35; pbrAO = 0.90 + 0.10 * rib; pbrR = mix(0.56, 0.72, tp2.a);
        } else if (sty > 6.29 && sty < 6.48) {
          bool isSlumR = sty > 6.35;
          float kh = hash11(seed * 13.3);
          float tarpCut = isSlumR ? 0.08 : 0.03;
          float zincCut = isSlumR ? 0.85 : 0.66;
          if (kh < tarpCut) {
            vec2 tq = fract(bpos.xz * 0.35 + seed);
            float seam = (1.0 - smoothstep(0.0, 0.04, min(min(tq.x, 1.0 - tq.x), min(tq.y, 1.0 - tq.y)))) * seamAA;
            float fold = 0.5 + 0.5 * vnoise(bpos.xz * 1.4 + seed * 3.0);
            float dustT = smoothstep(0.45, 0.85, vnoise(bpos.xz * 0.42 + seed * 7.0));
            vec3 tCol = kh < tarpCut * 0.58 ? vec3(0.18, 0.34, 0.54) : kh < tarpCut * 0.85 ? vec3(0.66, 0.37, 0.20) : vec3(0.18, 0.40, 0.30);
            tCol = mix(tCol, vec3(0.40, 0.38, 0.35), dustT * 0.32);
            bCol = srgb(tCol * (0.86 + 0.20 * fold)) * (1.0 - 0.2 * seam);
            bumpH = fold * 0.42 - seam * 0.22; pbrAO = 0.90 - 0.12 * seam; pbrR = 0.38 + 0.24 * dustT;
          } else if (kh < zincCut) {
            isZincR = 1.0;
            float rust = smoothstep(0.42, 0.82, vnoise(bpos.xz * 0.38 + seed) * 0.68 + vnoise(bpos.xz * 0.82 + seed * 1.7) * 0.32);
            float rib = mix(0.5, 0.5 + 0.5 * sin(dot(bpos.xz, vec2(0.7071, 0.7071)) * 26.0 + seed * 3.0), ribAA);
            float sub = (kh - tarpCut) / max(0.01, zincCut - tarpCut);
            vec3 zBase = sub < 0.48 ? mix(vec3(0.56,0.58,0.61), vec3(0.41,0.43,0.46), hash11(seed * 3.1))
                       : sub < 0.82 ? mix(vec3(0.47,0.47,0.46), vec3(0.39,0.40,0.41), hash11(seed * 4.3))
                       : mix(vec3(0.24,0.38,0.46), vec3(0.26,0.41,0.33), hash11(seed * 5.7));
            float rustK = sub < 0.48 ? (isSlumR ? 0.88 : 0.68) : sub < 0.82 ? 0.24 : 0.38;
            tile = mix(zBase, vec3(0.49,0.25,0.13), rust * rustK);
            float patchAA = 1.0 - smoothstep(0.18, 0.52, fwW);
            vec2 pCell = fract(bpos.xz * 0.16 + vec2(seed * 0.37, seed * 0.71));
            float pFw = fwW * 0.16;
            float hasPatch = step(isSlumR ? 0.76 : 0.90, hash11(seed * 29.1)) * smoothstep(0.54 - pFw, 0.62 + pFw, pCell.x) * smoothstep(0.50 - pFw, 0.58 + pFw, pCell.y) * patchAA;
            vec3 pCol = hash11(seed * 41.9) < 0.65 ? vec3(0.18, 0.35, 0.56) : vec3(0.68, 0.38, 0.19);
            float wtF = max(fwW * 0.6, 0.02);
            float wt = step(0.82, hash12(floor(bpos.xz * 0.6) + seed)) * (1.0 - smoothstep(0.15 - wtF, 0.32 + wtF, length(fract(bpos.xz * 0.6) - 0.5))) * seamAA;
            tile = mix(tile * (0.84 + 0.2 * rib), pCol * (0.88 + 0.15 * vnoise(bpos.xz * 1.6)), hasPatch * 0.92);
            tile *= (1.0 - 0.42 * wt);
            bumpH = mix(rib * 0.65 + tp2.g * 0.35, 0.3, hasPatch); pbrAO = (0.86 + 0.14 * rib) * (1.0 - 0.3 * wt); pbrR = mix(mix(0.32, 0.90, rust), 0.42, hasPatch);
            bCol = srgb(tile);
          } else {
            /* genteng tua kampung: variasi terakota berlumut + genteng coklat-abu gelap */
            float moss = smoothstep(0.48, 0.84, vnoise(bpos.xz * 0.32 + seed * 2.1) * 0.68 + vnoise(bpos.xz * 0.70 + seed) * 0.32);
            vec3 oldTile = hash11(seed * 9.3) < 0.62
              ? mix(vec3(0.52, 0.26, 0.16), vec3(0.37, 0.21, 0.14), hash11(seed * 6.7))
              : mix(vec3(0.31, 0.28, 0.26), vec3(0.38, 0.33, 0.29), hash11(seed * 6.7));
            oldTile = mix(oldTile, vec3(0.30, 0.30, 0.25), moss * 0.52);
            float rows = 0.80 + 0.20 * tp.b;
            bCol = srgb(oldTile) * rows * mix(0.96, 0.82 + 0.28 * vnoise(bpos.xz * 0.72), roofNoiseAA);
            bumpH = tp.r * 0.8 + tp2.g * 0.32 * closeK; pbrAO = mix(0.88, tp.b, 0.85); pbrR = mix(tp.a, 0.94, moss * 0.55);
          }
        } else if (sty > 6.05 && sty <= 6.29) {
          /* genteng modern Indonesia: 6.10 charcoal/bitumen hitam doff | 6.18 abu slate Japandi/Scandi | 6.26 keramik glazur coklat espresso */
          bool isFlatDark = sty < 6.14;
          bool isSlate = sty >= 6.14 && sty < 6.23;
          vec3 mTile = isFlatDark
            ? mix(vec3(0.18, 0.19, 0.22), vec3(0.28, 0.29, 0.32), hash11(seed * 5.9))
            : isSlate
              ? mix(vec3(0.42, 0.45, 0.49), vec3(0.55, 0.57, 0.60), hash11(seed * 5.9))
              : mix(vec3(0.28, 0.20, 0.16), vec3(0.41, 0.28, 0.20), hash11(seed * 5.9));
          float rows = isFlatDark || isSlate ? (0.88 + 0.12 * tp.b) : (0.83 + 0.17 * tp.b);
          bCol = srgb(mTile) * rows * mix(0.98, 0.88 + 0.20 * vnoise(bpos.xz * 0.55), roofNoiseAA);
          bumpH = (isFlatDark || isSlate ? tp.r * 0.48 : tp.r * 0.72) + tp2.g * 0.26 * closeK;
          pbrAO = mix(0.92, tp.b, isFlatDark || isSlate ? 0.65 : 0.82);
          pbrR = isFlatDark ? mix(0.62, 0.78, tp.a) : isSlate ? mix(0.60, 0.76, tp.a) : mix(0.36, 0.54, tp.a);
        } else {
          float rows = 0.84 + 0.16 * tp.b;
          bCol = srgb(tile) * rows * mix(0.98, 0.86 + 0.24 * vnoise(bpos.xz * 0.65), roofNoiseAA);
          bumpH = tp.r * 0.75 + tp2.g * 0.28 * closeK; pbrAO = mix(0.92, tp.b, 0.85); pbrR = tp.a;
        }
        if (isZincR > 0.5) bCol = srgb(tile) * mix(0.99, 0.9 + 0.18 * vnoise(bpos.xz * 0.8), roofNoiseAA);
        } else if (marbleS) {
        vec4 wpm = texture2D(uWallPBR, bpos.xz * 0.16 + seed * 0.1);
        bCol = srgb(mix(vec3(0.5,0.5,0.48), vec3(0.58,0.57,0.54), vnoise(bpos.xz * 0.2))) * (0.88 + 0.16 * wpm.b) * (1.0 - 0.18 * smoothstep(0.5, 0.8, vnoise(bpos.xz * 0.05 + seed)));
        bumpH = wpm.r * 0.4 + wpm.g * 0.35 * closeK; pbrR = wpm.a;
        } else {
        /* atap datar arsitektural v2: membran kedap air berpanel sambungan ekspansi 4.2m, variasi pelat, noda drainase, & mikro-agregat (Nyquist AA!) */
        vec4 wp1 = texture2D(uWallPBR, bpos.xz * 0.14 + vec2(seed * 0.07));
        // Only bump and roughness consume this tap, both weighted by uniform closeK.
        vec4 wp2 = wp1;
        if (closeK > 0.0) wp2 = texture2D(uWallPBR, bpos.xz * 0.65 + vec2(seed * 0.19));
        vec2 _rnP = bpos.xz * 0.15 + seed, _rsP = bpos.xz * 0.06 + seed * 2.0;
        float n = vnoise(_rnP) * 0.68 + vnoise(_rnP * 2.1) * 0.32;
        float stain = smoothstep(0.44, 0.76, vnoise(_rsP) * 0.68 + vnoise(_rsP * 2.1) * 0.32);
        vec2 rGrid = bpos.xz / 4.2 + vec2(seed * 0.31, seed * 0.17);
        vec2 rF = abs(fract(rGrid) - 0.5);
        float rFw = max(fwW / 4.2, 1e-4);
        float rSeam = max(smoothstep(0.47 - rFw * 1.4, 0.5, rF.x), smoothstep(0.47 - rFw * 1.4, 0.5, rF.y)) * (1.0 - smoothstep(0.16, 0.42, rFw));
        float rTileV = mix(0.99, 0.94 + 0.10 * hash12(floor(rGrid) + seed * 1.7), roofNoiseAA);
        float rt = hash11(seed*8.1);
        vec3 rc = rt < 0.45 ? mix(vec3(0.31,0.32,0.31), vec3(0.43,0.42,0.40), n)
                : rt < 0.72 ? mix(vec3(0.24,0.27,0.31), vec3(0.35,0.38,0.42), n)
                : rt < 0.88 ? mix(vec3(0.38,0.35,0.30), vec3(0.48,0.44,0.38), n)
                : mix(vec3(0.22,0.23,0.25), vec3(0.30,0.31,0.34), n);
        bCol = srgb(rc) * rTileV * (1.0 - 0.16 * rSeam) * (1.0 - 0.26 * stain) * mix(0.92, wp1.b, 0.65 + 0.35 * closeK);
        if (glass > 0.5) bCol = srgb(vec3(0.19,0.22,0.27)) * rTileV * (1.0 - 0.14 * rSeam) * (0.9 + 0.14 * wp1.b);
        bumpH = wp1.r * 0.45 + wp2.g * 0.4 * closeK - rSeam * 0.35; pbrR = mix(wp1.a, wp2.a, 0.4 * closeK);
  }
}
/* Tile/zinc roof sun glint and sky-specular gain (building-mat.js lighting), shared so the proxy roof
   reflects like the near roof instead of reading as matte paint. */
float bldRoofGlint(float isRoof, float isZincR, float ndH, float specVar, float ribAA, float spZ) {
  float e0 = isZincR > 0.5 ? 54.0 : 34.0;
  float e = e0 / (1.0 + e0 * specVar * 2.4);
  float g = (e + 2.0) / (e0 + 2.0);
  return (pow(ndH, e) * g * (isZincR > 0.5 ? 0.38 : isRoof > 1.5 ? 0.20 : 0.0) * 1.42) * (isZincR > 0.5 ? (0.35 + 0.65 * ribAA) : 1.0) * (0.38 + 0.62 * spZ);
}
float bldRoofSkySpec(float isRoof, float isZincR) { return isZincR > 0.5 ? 0.28 : isRoof > 1.5 ? 0.15 : 0.0; }
/* Zoom-invariant wall typology (brick, board-form concrete, siding, kampung, ruko tile/ACP, office ACP/stone):
   macro colour by seed and style, only sub-pixel joints fade with fwU. */
void bldWallTypology(float seed, float sty, float yTop, float yBase, vec2 uvw, float fwU, bool ruko,
                     inout vec3 bCol, inout float winMask, inout float bumpH, inout float mRough, inout float mMetal) {
        float det = 1.0 - smoothstep(0.015, 0.050, fwU), detBrick = 1.0 - smoothstep(0.012, 0.040, fwU), yb2 = uvw.y - yBase, wallM = 1.0 - winMask;
        float uid = floor(uvw.x / 4.6 + seed * 3.0), uh = hash11(uid * 1.37 + seed * 7.1), uh2 = hash11(uid * 4.11 + seed * 2.3);
        bool kamp = sty > 6.28 && sty < 6.48;
        bool resBrick = sty > 6.04 && sty < 6.12;
        bool resConc = sty > 6.12 && sty < 6.20;
        bool resSiding = sty > 6.20 && sty < 6.28;
        if (ruko && yb2 > 0.0) {
          if (yb2 < 3.5 && uh < 0.6) {
            vec3 tc = uh < 0.25 ? vec3(0.86,0.86,0.83) : uh < 0.38 ? vec3(0.52,0.2,0.17) : uh < 0.5 ? vec3(0.3,0.42,0.52) : vec3(0.76,0.7,0.58);
            float tjLine = 0.0;
            if (det > 0.01) { vec2 tq = fract(vec2(uvw.x, yb2) / 0.2); float tj = min(min(tq.x, 1.0 - tq.x), min(tq.y, 1.0 - tq.y)); tjLine = (1.0 - smoothstep(0.0, 0.05, tj)) * det; bumpH = mix(bumpH, smoothstep(0.0, 0.05, tj) * 0.45, wallM * det); }
            bCol = mix(bCol, srgb(tc) * (1.0 - 0.32 * tjLine), wallM); mRough = 0.22;
          } else if (yb2 > 3.5 && yb2 < yTop - yBase + 0.5 && uh2 < 0.27) {
            vec3 ac = uh2 < 0.08 ? vec3(0.72,0.73,0.74) : uh2 < 0.14 ? vec3(0.74,0.66,0.52) : uh2 < 0.19 ? vec3(0.16,0.3,0.55) : uh2 < 0.23 ? vec3(0.62,0.12,0.1) : vec3(0.88,0.88,0.86);
            float pVar = 0.97, pSeam = 0.0;
            if (det > 0.01) { vec2 pq = vec2(uvw.x / 1.22, yb2 / 2.44), pf = fract(pq); float pj = min(min(pf.x, 1.0 - pf.x) * 1.22, min(pf.y, 1.0 - pf.y) * 2.44); pVar = mix(0.97, 0.94 + 0.06 * hash12(floor(pq) + uid), det); pSeam = (1.0 - smoothstep(0.0, 0.025, pj)) * det; bumpH = smoothstep(0.0, 0.025, pj) * 0.35 * det; }
            bCol = srgb(ac) * pVar * (1.0 - 0.45 * pSeam); winMask = 0.0; mRough = 0.28; mMetal = 0.58;
          }
        } else if (resBrick && yb2 > 0.25) {
          bool warmBr = hash11(seed * 19.3) < 0.62;
          vec3 avgBr = mix(srgb(vec3(0.58,0.56,0.53)), srgb(warmBr ? vec3(0.615,0.33,0.22) : vec3(0.39,0.335,0.305)), 0.84);
          vec3 brick = avgBr;
          if (detBrick > 0.01) {
            float row = floor(yb2 / 0.075); vec2 bq = vec2(uvw.x / 0.23 + 0.5 * mod(row, 2.0), yb2 / 0.075), bf = fract(bq);
            float mj = min(min(bf.x, 1.0 - bf.x) * 0.23, min(bf.y, 1.0 - bf.y) * 0.075);
            vec3 brTone = warmBr ? mix(vec3(0.55,0.28,0.19), vec3(0.68,0.38,0.25), hash12(floor(bq))) : mix(vec3(0.33,0.29,0.27), vec3(0.45,0.38,0.34), hash12(floor(bq)));
            vec3 brDet = mix(srgb(vec3(0.58,0.56,0.53)), srgb(brTone), smoothstep(0.0, 0.011, mj));
            brick = mix(avgBr, brDet, detBrick);
            bumpH = mix(bumpH, smoothstep(0.0, 0.013, mj) * 0.72, wallM * detBrick);
          }
          bCol = mix(bCol, brick, wallM * 0.92); mRough = 0.88;
        } else if (resConc && yb2 > 0.25) {
          float cGrain = fbm(vec2(uvw.x * 0.55, yb2 * 0.45) + seed);
          float cLine = 0.0;
          if (det > 0.01) {
            vec2 cq = vec2(uvw.x / 1.4, yb2 / 1.15), cf = fract(cq);
            float cj = min(min(cf.x, 1.0 - cf.x) * 1.4, min(cf.y, 1.0 - cf.y) * 1.15);
            float tie = 1.0 - smoothstep(0.03, 0.055, length((cf - 0.5) * vec2(1.4, 1.15)));
            cLine = (0.20 * (1.0 - smoothstep(0.0, 0.018, cj)) + 0.16 * tie) * det;
            bumpH = mix(bumpH, smoothstep(0.0, 0.02, cj) * 0.35 - tie * 0.25, wallM * det);
          }
          bCol = mix(bCol, bCol * (0.90 + 0.16 * cGrain) * (1.0 - cLine), wallM); mRough = 0.86;
        } else if (resSiding && yb2 > 0.3) {
          if (det > 0.01) {
            float sf = fract(yb2 / 0.24);
            float sLine = 1.0 - smoothstep(0.0, 0.14, sf);
            bCol *= 1.0 - 0.14 * sLine * det * wallM;
            bumpH = mix(bumpH, (0.3 + 0.7 * sf) * 0.42, wallM * det);
          }
          mRough = 0.72;
        } else if (kamp && yTop < 8.8 && yb2 > 0.3) {
          float kw = hash11(seed * 47.3);
          if (kw < 0.30) {
            float bm = smoothstep(0.36, 0.52, fbm(vec2(uvw.x * 0.35, yb2 * 0.5) + seed * 3.1)) * (kw < 0.14 ? 1.0 : step(1.4, yb2));
            vec3 avgKB = mix(srgb(vec3(0.55,0.53,0.5)), srgb(vec3(0.615,0.34,0.225)), 0.84);
            vec3 brick = avgKB;
            if (detBrick > 0.01) {
              float row = floor(yb2 / 0.075); vec2 bq = vec2(uvw.x / 0.23 + 0.5 * mod(row, 2.0), yb2 / 0.075), bf = fract(bq); float mj = min(min(bf.x, 1.0 - bf.x) * 0.23, min(bf.y, 1.0 - bf.y) * 0.075);
              vec3 brD = mix(srgb(vec3(0.55,0.53,0.5)), srgb(mix(vec3(0.56,0.29,0.19), vec3(0.67,0.39,0.26), hash12(floor(bq)))), smoothstep(0.0, 0.012, mj));
              brick = mix(avgKB, brD, detBrick);
              bumpH = mix(bumpH, smoothstep(0.0, 0.014, mj) * 0.85, bm * wallM * detBrick);
            }
            bCol = mix(bCol, brick, bm * wallM); mRough = mix(mRough < 0.0 ? 0.88 : mRough, 0.96, bm);
          } else if (kw < 0.54) {
            float cm = step(kw < 0.40 ? 0.3 : 2.6, yb2);
            vec3 rawC = srgb(mix(vec3(0.52,0.52,0.51), vec3(0.61,0.60,0.58), fbm(vec2(uvw.x * 0.45, yb2 * 0.35) + seed)));
            bCol = mix(bCol, rawC, cm * wallM * 0.88); mRough = mix(mRough < 0.0 ? 0.88 : mRough, 0.94, cm);
          } else if (kw < 0.72 && yb2 > 2.9) {
            float plk = 0.0; vec3 wd = srgb(vec3(0.51, 0.395, 0.285));
            if (det > 0.01) {
              plk = (1.0 - smoothstep(0.0, 0.03, abs(fract(uvw.x / 0.28) - 0.5))) * det;
              vec3 wdDet = srgb(mix(vec3(0.46,0.35,0.25), vec3(0.56,0.44,0.32), hash11(floor(uvw.x / 0.28) + seed)));
              wd = mix(wd, wdDet, det) * (1.0 - 0.28 * plk);
              bumpH = mix(bumpH, (1.0 - plk) * 0.55, wallM * det);
            }
            bCol = mix(bCol, wd, wallM * 0.9); mRough = 0.86;
          }
        } else if (!ruko && !kamp && yTop > 8.0 && (sty < 0.5 || (sty > 2.5 && sty < 3.5))) {
          /* Cladding panel ACP anodized logam (komersial/mal/kantor modern) + sambungan batu travertine/granit ashlar (menara batu!) */
          float acpH = hash11(seed * 59.3);
          float acpB = step(0.58, acpH) * step(yTop, 42.0);
          if (acpB > 0.5) {
            float acpT = hash11(seed * 61.1);
            vec3 ac = acpT < 0.30 ? vec3(0.75, 0.77, 0.80)
                    : acpT < 0.58 ? vec3(0.83, 0.78, 0.70)
                    : acpT < 0.80 ? vec3(0.32, 0.36, 0.42)
                    : vec3(0.66, 0.58, 0.48);
            float seamA = 0.0, panelV = 0.98;
            if (det > 0.01) {
              vec2 pq = vec2(uvw.x / 1.22, yb2 / 2.44), pf = fract(pq);
              float pj = min(min(pf.x, 1.0 - pf.x), min(pf.y, 1.0 - pf.y));
              seamA = (1.0 - smoothstep(0.0, 0.022, pj)) * det;
              panelV = mix(0.98, 0.94 + 0.08 * hash12(floor(pq) + seed * 3.1), det);
              bumpH = mix(bumpH, smoothstep(0.0, 0.022, pj) * 0.38, wallM * det);
            }
            bCol = mix(bCol, srgb(ac) * panelV * (1.0 - 0.42 * seamA), wallM); mRough = 0.28; mMetal = 0.56;
          } else if (det > 0.01) {
            vec2 pq = vec2(uvw.x / 1.85, yb2 / 1.25), pf = fract(pq);
            float pj = min(min(pf.x, 1.0 - pf.x), min(pf.y, 1.0 - pf.y));
            float stVar = mix(1.0, 0.95 + 0.09 * hash12(floor(pq) + seed * 2.3), det * wallM);
            bCol *= stVar * (1.0 - 0.17 * (1.0 - smoothstep(0.0, 0.016, pj)) * det * wallM);
            bumpH -= (1.0 - smoothstep(0.0, 0.016, pj)) * 0.28 * wallM * det;
          }
        }
        if (kamp || ruko) bCol *= 1.0 - 0.16 * (1.0 - smoothstep(0.1, 0.9, yb2)) * smoothstep(0.35, 0.65, fbm(vec2(uvw.x * 0.3, seed)));
}
vec3 bldGlassTint(float seed, float glass) {
      float gt = hash11(seed * 41.3);
      vec3 cwTint = gt < 0.22 ? vec3(0.05,0.14,0.26)
                  : gt < 0.42 ? vec3(0.05,0.19,0.21)
                  : gt < 0.58 ? vec3(0.14,0.20,0.26)
                  : gt < 0.74 ? vec3(0.17,0.13,0.09)
                  : gt < 0.88 ? vec3(0.08,0.15,0.28)
                  : vec3(0.13,0.15,0.18);
      vec3 glassC = mix(vec3(0.04,0.055,0.075), cwTint, glass);
  return glassC;
}
`,L0=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;function Us(e,o,t,n){let s=ia(new St(o,t,n));s.instanceMatrix.setUsage(_o),s.count=0,e.add(s);let a=new Ft,r=new ne,i=new _e;return{mesh:s,draw(u,c,f,l,d,p,h,v){s.count>=n||(a.makeRotationY(l).scale(r.set(d,p,h)).setPosition(u,c,f),s.setMatrixAt(s.count,a),s.setColorAt(s.count++,i.setHex(v)))},reset(){s.count=0},commit(){Os(s)}}}function Fc(e,o){let t=Us(e,new Kt(.5,1,10),new We({side:lt}),o),n=Us(e,new Ce(.5,.5,1,5),new We,o),s=[15774766,3311277,14701394,2573417,5155464];return{reset(){t.reset(),n.reset()},draw(a,r,i,u,c,f){let l=Math.sin(u),d=Math.cos(u);a+=.13*d+.16*l,i+=.16*d-.13*l,t.draw(a,r+2.03*c,i,u,1.24,.36,1.24,s[f%5]),n.draw(a,r+1.64*c,i,0,.024,c,.024,3358022)},commit(){t.commit(),n.commit()}}}var Ic=[["Kampung Melayu",3480,4770,860],["Kelapa Gading",7830,-3e3,1130],["Pluit",-5130,-7060,970],["Tanah Abang",-3153.5,939.25,480]];function tp(e,o,t){if(!t)return 0;let n=0;for(let[,s,a,r]of Ic)Math.abs(e-s)>r||Math.abs(o-a)>r||(n=Math.max(n,1-at.smoothstep(Math.hypot(e-s,o-a),r*.32,r)));return .36*t*n}var Lc=Ic.map(([,e,o,t])=>"depth=max(depth,1.-smoothstep("+(t*.32).toFixed(2)+","+t.toFixed(2)+",distance(position.xz+vHome.xy,vec2("+e.toFixed(2)+","+o.toFixed(2)+"))));").join(`
`);function op(e,o,t){return at.clamp(e+t*(o?1/12:-1/25),0,1)}function np(e){let o=Us(e,new V1(.5),new wo({transparent:!0,opacity:.63,depthWrite:!1}),1400),t=Us(e,new Ve().rotateX(-Math.PI/2),new wo({blending:yo,transparent:!0,opacity:.27,depthWrite:!1}),900);function n(s,a,r,i,u,c,f,l,d,p){let h=Math.cos(i),v=Math.sin(i),m=u?.1:.79;for(let g of[-1,1]){if(d)for(let x=0;x<4;x++){let b=(f*3+c%97*.013+x*.25)%1,w=-(u?.65:1.46)-1.32*b,y=g*(m+b*(.38+l)),E=b*(1-b)*(.61+l*4);o.draw(s+h*w+v*y,a+l+E,r-v*w+h*y,i,.22,.065,.085,12445421)}if(p>.08){let x=g*(u?1.5:3.1);for(let b=0;b<5;b++){let w=x+g*b*.39,y=m*.8*Math.sin(c%10+b*5)*.24;t.draw(s+h*w+v*y,a+l+.015,r-v*w+h*y,i,.32,.75-b*.1,1,g>0?16768921:16393493)}}}}return{draw:n,begin(){o.reset(),t.reset()},end(){o.commit(),t.commit()}}}function M3(){let o=new Float32Array(262144),t=319;for(let a=8,r=1;a<=256;a*=2,r*=.56){let i=new Float32Array(a*a);for(let c=0;c<i.length;c++)t=Math.imul(t,1664525)+1013904223>>>0,i[c]=t/4294967296-.5;let u=a-1;for(let c=0;c<512;c++){let f=c*a/512,l=Math.floor(f),d=l*a,p=(l+1&u)*a,h=f-l,v=h*h*(3-2*h);for(let m=0;m<512;m++){let g=m*a/512,x=Math.floor(g),b=x+1&u,w=g-x,y=w*w*(3-2*w),E=i[d+x]*(1-y)+i[d+b]*y,R=i[p+x]*(1-y)+i[p+b]*y;o[c*512+m]+=r*(E*(1-v)+R*v)}}}let n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=Math.max(0,Math.min(255,128+o[a]*147));let s=new uo(n,512,512,ic);return s.wrapS=s.wrapT=Wa,s.magFilter=Bo,s.minFilter=ja,s.generateMipmaps=!0,s.needsUpdate=!0,s}var hi=`
uniform sampler2D uCloudMap;
uniform float uCover, uDrift, uStorm, uFlash;
vec4 cloudAt(vec2 uv, float overhead){
  uv-=vec2(1.,.32)*uDrift;
  vec2 detail=uv.yx*3.17+vec2(.31,.57+uDrift*.27);
  float billow=texture2D(uCloudMap,detail).r-.5;
  uv+=billow*vec2(.043,-.028);
  float base=texture2D(uCloudMap,uv).r;
  float thickness=base+.26*billow;
  float edge=mix(.73,.28,uCover)+overhead*.105;
  float alpha=smoothstep(edge-.08,edge+.115,thickness);
  float slope=base-texture2D(uCloudMap,uv+uSunDir.xz*.022).r;
  float light=clamp(.78+1.55*slope+.6*billow-(thickness-edge)*.95,0.,1.);
  vec3 shade=mix(vec3(.26,.34,.45),vec3(.026,.034,.069),uNight);
  vec3 bright=mix(vec3(1.,.98,.95)*uSunCol,vec3(.095,.12,.19),uNight);
  bright+=vec3(.33,.082,.018)*4.*uNight*(1.-uNight);
  vec3 color=mix(shade,bright,light);
  color*=1.-.38*uWet-.27*uStorm;
  color+=vec3(.26,.3,.42)*uFlash*(.35+.65*light);
  return vec4(color,alpha);
}
`;function sp(e){let o={...e,uCover:{value:0},uDrift:{value:0},uStorm:{value:0},uCloudMap:{value:M3()},uOpacity:{value:0}},t=new q1({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
      uniform vec2 uShift;
      varying vec2 vCloudUV;
      varying vec4 vClip;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        vCloudUV=(world.xz+uShift)/2400.;
        gl_Position=vClip=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform vec3 uSunDir, uSunCol;
      uniform float uNight, uWet, uOpacity;
      varying vec2 vCloudUV;
      varying vec4 vClip;
      ${hi}
      void main(){
        vec4 cloud=cloudAt(vCloudUV,1.);
        // Keep the point of interest readable under a cloud bank.
        float radius=length(vClip.xy/vClip.w);
        cloud.a*=uOpacity*mix(.06,1.,smoothstep(.22,1.,radius));
        gl_FragColor=cloud;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new He(new Ve(1,1).rotateX(-Math.PI/2),t);return n.frustumCulled=!1,n.visible=!1,{layer:n,uniforms:o,update(s,a,r,i,u){o.uCover.value=r,o.uStorm.value=Number(i),o.uDrift.value+=u*e.uWind.value*.003;let c=at.smoothstep(s.position.y,800,1550)*(1-at.smoothstep(a,8e3,32e3));n.visible=r>0&&c>0,n.visible&&(o.uOpacity.value=c*(.23+.4*r),n.position.set(s.position.x,620,s.position.z),n.scale.setScalar(s.far*2))}}}var g0={rice:1,field:2,forest:3,garden:4,tea:5,pond:6,salt:7,mangrove:8,sand:9},fa=32,r0=512,Z1=fa*r0,Gs=3,b0=Gs*r0,i0={x:0,n:0,kinds:null},T3={version:0};function cp(e,o){let t=Math.floor((e-i0.x)/fa),n=Math.floor((o-i0.n)/fa);return i0.kinds&&t>=0&&n>=0&&t<b0&&n<b0?i0.kinds[n*b0+t]:0}var lp=([e,o,t,n])=>!!i0.kinds&&e>=i0.x&&o>=i0.n&&t<=i0.x+b0*fa&&n<=i0.n+b0*fa;function R3(e){if(e.length!==r0*r0)throw Error("Ukuran data tutupan lahan salah");let o=Uint8Array.from(e);for(let t=r0;t<o.length;t++)o[t]^=o[t-r0];return o}function P3(e=new Date){let o=new Date(e.getTime()+252e5);return o.getUTCMonth()+(o.getUTCDate()-1)/31}var mi=(e,o,t,n,s)=>{let a=new uo(e,o,t,n,s);return a.unpackAlignment=1,a.needsUpdate=!0,a},Nc=(e,o,t)=>{let n=mi(e,o,t,cc,U1);return n.internalFormat="R8UI",n},en={uKinds:{value:Nc(new Uint8Array(1),1,1)},uKindsAt:{value:new oo},uShares:{value:mi(new Uint8Array(4),1,1,gn,U1)},uSharesXf:{value:new oo(0,0,1,1)},uMonth:{value:P3()}};async function S3(e){let o=await fetch(e);if(!o.ok)throw Error("Data tutupan lahan belum tersedia");return new Uint8Array(await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function fp(e,o=S3){let t=null,n=!1,s=0,a=null,r=new Map;async function i(){let l=await o(ca("data/cover.bin.gz")),d=4+new DataView(l.buffer,l.byteOffset).getUint32(0,!0),p=JSON.parse(new TextDecoder().decode(l.subarray(4,d))),{width:h,height:v,cell:m,west:g,south:x}=p,b=h*v,w=new Uint8Array(b*4);for(let E=0;E<4;E++)for(let R=0;R<b;R++)w[R*4+E]=l[d+E*b+R];let y=mi(w,h,v,gn,U1);y.magFilter=Bo,y.minFilter=ja,y.generateMipmaps=!0,y.onUpdate=()=>{y.onUpdate=null,y.image.data=null},en.uShares.value.dispose(),en.uShares.value=y,en.uSharesXf.value.set(g,x,h*m,v*m),t=new Set(p.squares.map(E=>E.join("_"))),e()}async function u(l,d){let p=[];for(let m=0;m<Gs;m++)for(let g=0;g<Gs;g++)p.push(l+g+"_"+(d+m));let h=await Promise.all(p.map(async m=>{if(!t.has(m))return null;let g=r.get(m)??R3(await o(ca("assets/cover/"+m+".bin.gz")));return r.delete(m),r.set(m,g),g}));for(let m of r.keys()){if(r.size<=9)break;r.delete(m)}let v=new Uint8Array(b0*b0);h.forEach((m,g)=>{if(m)for(let x=0;x<r0;x++)v.set(m.subarray(x*r0,x*r0+r0),((g/Gs|0)*r0+x)*b0+g%Gs*r0)}),Object.assign(i0,{x:l*Z1,n:d*Z1,kinds:v}),en.uKinds.value.dispose(),en.uKinds.value=Nc(v,b0,b0),en.uKindsAt.value.set(i0.x,i0.n,b0,1),a=[l,d],T3.version++,e()}let c=(l,d)=>{n=!0,l.catch(p=>{console.warn(p),s=d+15e3}).then(()=>{n=!1})};function f({x:l,z:d},p,h=performance.now()){if(n||h<s)return;if(!t){(p>9e3||Math.hypot(l+884,d+640)>7e3)&&c(i(),h);return}if(p>4e4)return;let v=l/Z1,m=-d/Z1;a&&Math.abs(v-a[0]-1.5)<.8&&Math.abs(m-a[1]-1.5)<.8||c(u(Math.floor(v)-1,Math.floor(m)-1),h)}return f.busy=()=>n,f}var Oc=`
uniform highp usampler2D uKinds; uniform vec4 uKindsAt;
uint kindOf(vec2 P){
  vec2 at=(vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${fa}.;
  at+=vec2(vnoise(P*.047),vnoise(P*.047+9.))*1.3-.65;
  return at.x>=0.&&at.y>=0.&&at.x<uKindsAt.z&&at.y<uKindsAt.z ? texelFetch(uKinds,ivec2(at),0).r : 0u;
}
`,Uc=Oc+`
bool drained(vec2 P){uint k=kindOf(P);return k==${g0.pond}u||k==${g0.salt}u;}
`,Gc=Oc+`
uniform sampler2D uShares; uniform vec4 uSharesXf; uniform float uMonth;
varying vec2 vRise;
float coverRough=-1.;
// Rice from the flooded field to the harvest in four months, twice a year with
// the rains of December and April, then dry season. The alpha is open water.
vec4 rice(float month){
  float a=mod(month-10.7,12.),b=mod(month-2.9,12.),f=a<4.1?a/4.1:b/4.1;
  vec3 fallow=mix(vec3(.20,.150,.070),vec3(.105,.140,.040),.45);
  if(f>1.)return vec4(fallow,0.);
  vec3 c=mix(vec3(.045,.058,.042),vec3(.082,.150,.030),smoothstep(.10,.32,f));
  c=mix(c,vec3(.046,.112,.022),smoothstep(.35,.55,f));
  c=mix(c,vec3(.360,.245,.050),smoothstep(.66,.86,f));
  c=mix(c,vec3(.270,.200,.095),smoothstep(.93,1.,f));
  c=mix(fallow,c,smoothstep(0.,.04,f));
  return vec4(c,smoothstep(0.,.05,f)*(1.-smoothstep(.12,.30,f)));
}
// Neighbouring villages plant some weeks apart.
float plantingOf(vec2 P){return uMonth+(vnoise(P*.00042+3.)-.5)*2.6+(vnoise(P*.0021+8.)-.5)*.9;}
// Plots of one size in blocks that each lie their own way. x: distance to the
// edge in metres, y: number of the plot, z: distance to the edge of the block.
vec3 plots(vec2 P,float block,vec2 size){
  vec2 b=P+vec2(vnoise(P*.004),vnoise(P*.004+7.))*block*.35,c=floor(b/block),e=fract(b/block);
  float turn=h21(c)*1.5708;
  vec2 q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*(P+(vnoise(P*.011)-.5)*9.)/size;
  float row=floor(q.y);
  q.x+=h21(vec2(row,c.x+c.y*7.))*.8;
  vec2 f=fract(q),d=min(f,1.-f)*size;
  vec2 k=min(e,1.-e)*block;
  return vec3(min(d.x,d.y),h21(vec2(floor(q.x),row)+c*13.),min(k.x,k.y));
}
float edge(float d,float width,float fwP){return (1.-smoothstep(width-fwP*.6,width+fwP*.6+.15,d))*clamp(width*2./max(fwP,.01),0.,1.);}
vec3 water(vec3 c){return mix(c,mix(uHorizon,uZenith,.35)*vec3(.9,1.,.96),.13);}
vec3 canopy(vec2 P,vec3 c,float size,float fwP){
  float crowns=vnoise(P/size)*.6+vnoise(P/size*2.3+4.)*.4;
  return c*mix(1.,.45+1.15*crowns,1.-smoothstep(size*.4,size*1.6,fwP))*(.82+.36*vnoise(P*.0031));
}
vec4 coverFar(vec2 P){
  vec4 s=texture2D(uShares,(vec2(P.x,-P.y)+vec2(vHome.x,-vHome.y)-uSharesXf.xy)/uSharesXf.zw);
  float sum=s.x+s.y+s.z+s.w;
  if(sum<.01)return vec4(0.);
  vec3 c=rice(plantingOf(P)).rgb*s.x+vec3(.150,.150,.055)*s.y+vec3(.016,.054,.017)*s.z+vec3(.040,.085,.095)*s.w;
  return vec4(c/sum*(.88+.24*vnoise(P*.0009)),min(1.,sum));
}
vec4 coverNear(vec2 P,float fwP){
  uint kind=kindOf(P);
  if(kind==0u)return vec4(0.);
  float fine=1.-smoothstep(5.,15.,fwP),grain=.86+.28*vnoise(P*.55);
  vec3 c;
  if(kind==${g0.rice}u){
    vec3 p=plots(P,460.,vec2(48.,20.));
    // On a slope the plots are steps of one or two metres that follow the contour.
    float steep=smoothstep(.035,.05,vRise.y);
    if(steep>.5){
      float rise=vRise.y>.09?2.:1.,t=vRise.x/rise+(vnoise(P*.02)-.5)*.5,run=rise/max(vRise.y,.035),f=fract(t);
      p=vec3(min(f,1.-f)*run,h21(vec2(floor(t),floor(P.x/70.+h21(vec2(floor(t),2.))))),99.);
    }
    vec4 r=rice(plantingOf(P)+(p.y-.5)*.9*fine);
    c=mix(r.rgb,water(r.rgb),r.a)*mix(vec3(1.),vec3(.66+.62*p.y,.74+.48*p.y,.74+.34*fract(p.y*5.)),fine)*mix(1.,grain,(1.-r.a)*fine);
    coverRough=mix(.85,.36,r.a);
    float bund=max(edge(p.x,steep>.5?1.1:.8,fwP),edge(p.z,2.2,fwP));
    c=mix(c,mix(vec3(.120,.125,.050),vec3(.20,.155,.095),step(p.z,2.2)*.7),bund*.9);
  }else if(kind==${g0.field}u){
    vec3 p=plots(P+90.,330.,vec2(38.,24.));
    float dry=smoothstep(3.6,6.,uMonth)*(1.-smoothstep(9.6,11.2,uMonth));
    vec3 corn=mix(vec3(.085,.165,.035),vec3(.29,.22,.075),dry),soil=vec3(.21,.135,.075);
    c=mix(corn,soil,step(.62+.1*vnoise(P*.002),p.y))*(.8+.4*fract(p.y*7.));
    c=mix(vec3(.150,.150,.055),c,fine)*mix(1.,grain,fine);
    float rows=abs(fract(dot(P,vec2(.7,.71))/2.2)-.5)*2.;
    c*=mix(1.,.8+.4*rows,1.-smoothstep(.25,.9,fwP));
    c=mix(c,vec3(.075,.13,.035),edge(p.x,1.1,fwP)*.8);
  }else if(kind==${g0.tea}u){
    // Rows of three to six metres along the contour.
    float line=vRise.y>.04?vRise.x/(4.4*.04*exp2(floor(log2(vRise.y/.04)))):dot(P,vec2(.8,.6))/4.4;
    line=abs(fract(line+vnoise(P*.03)*1.5)-.5)*2.;
    c=vec3(.040,.086,.018)*(.75+.5*vnoise(P*.011));
    c*=mix(1.,.36+.95*smoothstep(.12,.45,line),1.-smoothstep(.9,2.6,fwP));
    c=mix(c,vec3(.24,.17,.10),edge(plots(P,210.,vec2(105.,70.)).x,1.3,fwP));
  }else if(kind==${g0.pond}u||kind==${g0.salt}u){
    bool salt=kind==${g0.salt}u;
    vec3 p=salt?plots(P,520.,vec2(58.,26.)):plots(P,700.,vec2(120.,52.));
    float full=salt?step(.55,p.y):1.;
    c=salt?mix(vec3(.62,.62,.58),vec3(.20,.24,.24),full):mix(vec3(.012,.036,.038),vec3(.034,.050,.036),p.y);
    c=mix(c,water(c),full*.9);
    coverRough=mix(.8,.36,full);
    float wall=max(edge(p.x,salt?1.2:2.6,fwP),edge(p.z,5.,fwP));
    c=mix(c,mix(vec3(.19,.15,.095),vec3(.08,.115,.04),salt?0.:vnoise(P*.05)),wall);
  }else if(kind==${g0.sand}u){
    c=vec3(.50,.40,.25)*(.86+.2*vnoise(P*.05))*mix(1.,grain,fine*.5);
  }else if(kind==${g0.garden}u){
    c=canopy(P,vec3(.046,.108,.028),9.,fwP);
  }else if(kind==${g0.mangrove}u){
    c=canopy(P,vec3(.034,.080,.030),6.,fwP);
  }else c=canopy(P,vec3(.022,.066,.020),11.,fwP);
  return vec4(c,1.);
}
// Cells are clear up close, and shares of the land from far.
vec4 coverAt(vec2 P,float fwP){
  float far=smoothstep(9.,20.,fwP);
  vec2 q=abs((vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${fa}./max(uKindsAt.z,1.)-.5);
  far=max(far,uKindsAt.z>1.?smoothstep(.46,.495,max(q.x,q.y)):1.);
  vec4 a=far<1.?coverNear(P,fwP):vec4(0.),b=far>0.?coverFar(P):vec4(0.);
  vec3 c=mix(a.rgb*a.a,b.rgb*b.a,far)/max(mix(a.a,b.a,far),.001);
#ifndef STANDARD
  // The simpler light on phones is stronger.
  c=mix(c,vec3(dot(c,vec3(.33))),.16)*.92;
#endif
  return vec4(c,mix(a.a,b.a,far));
}
`;var An={x:-1100,z:1500,radius:950},vi=5,Dc=.6,Kc=44,Wc=1.6,H3=75,$1=vi+8,xi=.66,jc=.4,qa={value:new oo},Vc=e=>(e??0)%H3;function dp(e){e?qa.value.set(An.x,An.z,An.radius,Vc(e.elapsed)):qa.value.set(0,0,0,0)}function C3(e,o){let t=e-An.x,n=o-An.z,s=Math.atan2(n,t);if(Math.hypot(t,n)>An.radius*(1+.08*Math.sin(3*s)+.05*Math.sin(5*s+1)))return null;t/=An.radius,n/=An.radius;let a=0,r=t*t+n*n;for(let i=0;i<6;i++){let u=i*Math.PI/3+jc,c=(t-xi*Math.cos(u))**2+(n-xi*Math.sin(u))**2;c<r&&(r=c,a=i+1)}return a}var qc=e=>[vi+e*Dc,Kc+(e*3+6)%7*Wc];function pp(e,o){let{z:t,w:n}=qa.value;if(!t)return!0;let s=C3(e,o);if(s===null)return!0;let[a,r]=qc(s);return n<a||n>=r}var ua=e=>e.toFixed(4),Ds=`
uniform vec4 uOutage;
float power(vec2 p){
  if(uOutage.z<=0.)return 1.;
  vec2 d=p-uOutage.xy;
  float r=length(d);
  if(r>uOutage.z*1.14)return 1.;
  float a=atan(d.y,d.x+.0001);
  if(r>uOutage.z*(1.+.08*sin(3.*a)+.05*sin(5.*a+1.)))return 1.;
  d/=uOutage.z;
  float k=0.,best=dot(d,d);
  for(int i=0;i<6;i++){
    float b=float(i)*${ua(Math.PI/3)}+${ua(jc)};
    vec2 q=d-${ua(xi)}*vec2(cos(b),sin(b));
    if(dot(q,q)<best){best=dot(q,q);k=float(i+1);}
  }
  float off=uOutage.w-${ua(vi)}-k*${ua(Dc)};
  float on=uOutage.w-${ua(Kc)}-mod(k*3.+6.,7.)*${ua(Wc)};
  // The light dips before it fails and blinks once when it returns.
  if(off<0.)return off>-.5&&off<-.3?.3:1.;
  return on<0.?0.:on>.16&&on<.4?.12:1.;
}
`;function Yc(e,o=!1){return e.customProgramCacheKey=()=>o?"grid-lamp":"grid-sign",e.onBeforeCompile=t=>{t.uniforms.uOutage=qa,t.uniforms.uNight=gi,t.vertexShader=Ds+`varying float vPower;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 gridPoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      gridPoint=instanceMatrix*gridPoint;
      #endif
      vPower=power((modelMatrix*gridPoint).xz);`),t.fragmentShader=`uniform float uNight; varying float vPower;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=`+(o?"vPower;":"mix(1.,.05+.95*vPower,uNight);"))},e}var gi={value:0};function hp(e){let[o,t]=qc(0),n;return()=>{let s=Vc(e.elapsed),a=n;if(n=s,a===void 0||s<a||s-a>1)return;let r=i=>a<i&&s>=i;if(r(o))return"off";if(r(t+.4))return"on";if(s>$1&&s<t&&Math.floor(s/1.8)!==Math.floor(a/1.8))return"run"}}var Xc=`
uniform highp sampler2DArray uGndA, uGndD;
float wLawnWeight(float w, float h){ return w > 0.002 ? (w + h * 0.42) : 0.0; }
void gndS(float L, vec2 uv, out vec3 A, out vec3 D){
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  /* When mip footprints span multiple texels (default/overview zoom), 1-tap hardware mip filtering is visually identical at 50% bandwidth! */
  if (max(abs(dx.x) + abs(dy.x), abs(dx.y) + abs(dy.y)) > 0.04) {
    A = textureGrad(uGndA, vec3(uv, L), dx, dy).rgb;
    D = textureGrad(uGndD, vec3(uv, L), dx, dy).rgb;
    return;
  }
  float k = vnoise(uv * 0.11 + L * 7.13) * 7.0, i = floor(k), f = fract(k);
  vec2 oA = fract(sin(vec2(3.1, 7.3) * (i + L * 5.0)) * 437.585), oB = fract(sin(vec2(3.1, 7.3) * (i + 1.0 + L * 5.0)) * 437.585);
  vec3 a = textureGrad(uGndA, vec3(uv + oA, L), dx, dy).rgb, b = textureGrad(uGndA, vec3(uv + oB, L), dx, dy).rgb;
  float w = smoothstep(0.2, 0.8, f - 0.1 * dot(a - b, vec3(1.0)));
  A = mix(a, b, w);
  D = mix(textureGrad(uGndD, vec3(uv + oA, L), dx, dy).rgb, textureGrad(uGndD, vec3(uv + oB, L), dx, dy).rgb, w);
}
vec3 gndRatio(vec3 A, float L){ return clamp(A / max(textureLod(uGndA, vec3(0.5, 0.5, L), 9.0).rgb, vec3(1e-3)), vec3(0.35), vec3(2.4)); }
`,Zc=`
    float _isRivRib = step(0.5, vWRoad2.y) * step(_wType, 0.5);
    float _isRiver  = 1.0 - step(0.5, _wType);
    float _isLake   = step(0.5, _wType) * (1.0 - step(1.5, _wType));
    float _isPond   = step(1.5, _wType) * (1.0 - step(2.5, _wType));
    float _isFount  = step(2.5, _wType);
    float _aoW = 0.84;
    float _dBank = _isRivRib > 0.5 ? clamp(min(vWUv.y, 1.0 - vWUv.y) * 2.0, 0.0, 1.0) : clamp(smoothstep(0.18, 0.92, _aoW), 0.0, 1.0);
    float _depthK = smoothstep(0.05, 0.82, _dBank);
    float _flowPat = _isRivRib > 0.5
      ? vnoise(vec2(vWUv.x * 0.085 - uTime * 0.14, vWUv.y * max(vWRoad.x, 6.0) * 0.24))
      : vnoise(vWPos.xz * 0.055 + vec2(-uTime * 0.06, uTime * 0.04));
    float _macroVar = vnoise(vWPos.xz * 0.018 + vec2(uTime * 0.014, -uTime * 0.011)) * 0.65 + vnoise(vWPos.xz * 0.045) * 0.35;
    /* Albedo linear fisik terkalibrasi untuk sun.intensity = 6.85..8.10 (NOL air neon/overexposed!):
       directDiffuse di siang hari ~ 2.0x albedo linear -> rentang 0.006..0.085 linear duduk manis di AgX! */
    vec3 _cRiv   = mix(vec3(0.036, 0.062, 0.052) * (0.86 + 0.28 * _flowPat), vec3(0.014, 0.044, 0.046) * (0.90 + 0.20 * _macroVar), _depthK);
    vec3 _cLake  = mix(vec3(0.018, 0.046, 0.048), vec3(0.005, 0.020, 0.036), 0.32 + 0.52 * _depthK * (0.72 + 0.28 * _macroVar));
    vec3 _cPond  = mix(vec3(0.014, 0.042, 0.028), vec3(0.005, 0.024, 0.021), 0.35 + 0.45 * _macroVar);
    vec3 _cFount = mix(vec3(0.022, 0.088, 0.118), vec3(0.009, 0.048, 0.082), 0.28 + 0.44 * _macroVar);
    vec3 _wBody = _cRiv * _isRiver + _cLake * _isLake + _cPond * _isPond + _cFount * _isFount;
    /* Gelapkan tepi dekat turap/dinding/pohon secara alami (contact shoreline absorption) */
    float _shoreAO = mix(mix(0.54, 1.0, smoothstep(0.0, 0.22, _dBank)), 0.72 + 0.28 * _aoW, 1.0 - _isRivRib);
    /* Busa sangat halus hanya di bibir turap sungai & arus tipis (tidak pernah jadi garis putih kapur!) */
    float _foamN = vnoise(vec2(vWUv.x * 0.52 - uTime * 0.65, vWUv.y * 4.2)) * 0.60 + vnoise(vWPos.xz * 1.35 - uTime * 0.30) * 0.40;
    float _edgeFoam = _isRivRib * (1.0 - smoothstep(0.0, 0.09, _dBank)) * smoothstep(0.56, 0.86, _foamN) * 0.11 * (1.0 - 0.0 * 0.55);
    float _currLine = _isRiver * smoothstep(0.62, 0.90, _flowPat) * 0.014 * (1.0 - uNight * 0.75);
    diffuseColor.rgb = _wBody * _shoreAO + vec3(0.22, 0.26, 0.25) * _edgeFoam + vec3(0.04, 0.08, 0.08) * _currLine;
`;var ft={uFlood:{value:0},uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:gi,uOutage:qa,uHScale:{value:1},uShift:yc,uHorizon:{value:new _e("#d4ecfa")},uZenith:{value:new _e("#6aaee6")},uSunDir:{value:new ne(.5,.6,-.4).normalize()},uSunCol:{value:new _e(1,1,1)},uSunAmt:{value:1},uFlash:{value:0},uHaze:{value:0}},bi=`flat varying vec4 vHome; uniform vec2 uShift; uniform float uFlood; uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
${Ds}`,z3=`
vec3 eye(){return cameraPosition+vec3(vHome.z,0.,vHome.w);}
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - eye());
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`,yi=`
float paint(vec3 p){
  float px = max(fwidth(p.x) + fwidth(p.z), fwidth(p.y));
  float coat = vnoise(vec2(p.x + p.z * .7, p.y * 1.3 + p.z * .4) * .16);
  float brush = mix(vnoise(vec2((p.x - p.z) * .9, p.y * 5.5 + p.x)), .5, smoothstep(.1, .6, px));
  float dust = mix(.80, 1., smoothstep(-.5, 5., p.y));
  return (.89 + .17 * coat + .09 * brush) * dust;
}
`;function Mn(e,{vHead:o="",vBegin:t="",vBody:n="",fHead:s="",color:a="",emissive:r="",surface:i="",uniforms:u={}}){e.onBeforeCompile=l=>{Object.assign(l.uniforms,ft,u),l.vertexShader=`varying vec3 vWPos;
`+bi+wc+o+`
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vHome = homeOf(modelMatrix[3].xyz);
`+t).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz + vec3(vHome.z,0.,vHome.w);
`+n),l.fragmentShader=`varying vec3 vWPos;
`+bi+L0+z3+s+`
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+a).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+i).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r)};let c=o+t+n+s+a+r+i,f=0;for(let l=0;l<c.length;l++)f=Math.imul(f,31)+c.charCodeAt(l)|0;return e.customProgramCacheKey=()=>"p"+f,e}var k3=`
uniform sampler2D uWallPBR, uTilePBR;
`+X1+`
float winMask, glassLevel, roofAO, rough, bump, metal, zinc, seed, storeys;
vec2 windowCell;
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
  return mix(base,pane,winMask) * mix(.48,1.,smoothstep(0.,5.,y));
}
vec3 illumination(vec3 N) {
  float fres;
  vec3 reflection = skyReflect(N, fres);
  float lit = step(hash12(windowCell + seed), mix(.18,.52,glassLevel));
  float supply = power(vWPos.xz+vHome.xy);
  // Some towers have a generator for a part of their lights.
  if (supply < .5 && storeys > 40. && hash11(seed*3.7) > .45 && uOutage.w > ${$1.toFixed(1)} + 5.*hash11(seed*1.9)) {
    supply = .8; lit *= step(hash12(windowCell*1.7 + seed),.34);
  }
  vec3 nightColor = mix(vec3(1.,.68,.34),vec3(.79,.89,1.),step(.7,hash11(seed)));
  return winMask * (reflection * (.026 + .24*fres) * (1.-.9*uNight)
    + nightColor * lit * uNight * supply * .94) + reflection * zinc * .045 * (1.-uNight);
}
float roofType(float h) {
  return h < .38 ? 6. : h < .51 ? 6.1 : h < .64 ? 6.18 : h < .71 ? 6.26 :
         h < .85 ? 6.32 : h < .95 ? 6.4 : h < .985 ? 6.52 : 6.8;
}
`;function wi(e,o,t,n,s=""){return Mn(new En({roughness:.78}),{vHead:e,vBody:o,vBegin:s,fHead:t+k3,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function Tp(){let e=`flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return wi("attribute vec4 aInfo; attribute float aU; "+e,"vInfo = aInfo; vU = aU; vFacadeN = normal;",e,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function Rp(){let e=`varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;
`;return wi("attribute vec4 aParcel; attribute float aU; "+e,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",e,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function Pp(){let e=`varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;
`;return wi(e,`
    float width = length(instanceMatrix[0].xyz);
    float depth = length(instanceMatrix[2].xyz);
    float h = instanceMatrix[1].y;
    vWall = vec2(abs(normal.x) > .5 ? position.z * depth : position.x * width, position.y * h);
    vBlock = vec2(h, instanceMatrix[3].x*.213 + instanceMatrix[3].z*.171);
    vFacadeN = normalize(mat3(instanceMatrix) * (normal / vec3(width,h,depth)));
    // Tall blocks flatten the hipped roof below, so light it as a flat one.
    if (normal.y > .1 && h > 11.) vFacadeN = vec3(0.,1.,0.);
    `,e,`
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
    #endif`,`
    if (position.y > 1.) {
      float hRoof = instanceMatrix[1].y;
      if (hRoof > 11.) vNormal = normalize(normalMatrix * vec3(0.,1.,0.));
      transformed.y = hRoof > 11. ? 1. : 1. + min(.36, length(instanceMatrix[2].xyz)*.22/hRoof);
    }`)}function Sp(e,{amt:o=.12,scale:t=.08,big:n=.06,layer:s=0,grass:a=!1,plaza:r=!1}={}){let i=new We({color:e,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return Mn(i,{color:`
  {
    vec2 p = vWPos.xz;
    float n = fbm(p * ${t.toFixed(4)});
    float b = fbm(p * 0.0025);
    ${r?`
    vec2 local = abs(p + vHome.xy - vec2(-885.,-640.));
    if (max(local.x, local.y) < 182. && min(local.x,local.y) > 24.) {
      float grass = smoothstep(48.,51.,max(local.x,local.y));
      vec3 turf = mix(vec3(.064,.128,.025),vec3(.19,.29,.067),fbm(p * .06));
      diffuseColor.rgb = mix(diffuseColor.rgb,turf,grass);
    }
    `:""}

    diffuseColor.rgb *= (1.0 - ${o.toFixed(3)}) + ${(o*2).toFixed(3)} * n;
    diffuseColor.rgb *= (1.0 - ${n.toFixed(3)}) + ${(n*2).toFixed(3)} * b;
    ${a?"diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.12, 0.9), smoothstep(.55, .7, fbm(p * 0.03)));":""}
  }
`})}function Hp(e,o="#2a5d6e",t=1,n=1){let s=new We({color:o,polygonOffset:!0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2}),a=n===0;return Mn(s,{vBegin:a?"transformed.y+=.37*uFlood+.05*uWet;":"",vHead:a?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:a?"vRd = aRd;":"",fHead:a?"varying vec3 vRd;":e===0?"":Uc,uniforms:en,color:e===0?"":`${a?"":"if(drained(vWPos.xz))discard;"}
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${a?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${a?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${a?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${Zc}
    `,emissive:`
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
    totalEmissiveRadiance += refl * (0.018 + 0.25 * fres) * (1.0 - 0.6 * uNight) * ${t.toFixed(2)};
    ${e===0?`
    // Swells travelling north from the Indian Ocean. Fade subpixel crests.
    vec2 sea=p+vHome.xy;
    float south=smoothstep(0.,16000.,sea.y-clamp(85000.+sea.x*.22,82000.,210000.));
    float swell=sin(sea.y*.155+t*1.31+2.*sin(sea.x*.023)+.7*sin(sea.x*.081+t*.4));
    float foam=smoothstep(.85,1.,swell)*south*(1.-smoothstep(2.,15.,fwidth(p.y)));
    foam*=smoothstep(.25,.85,vnoise(sea*vec2(.011,.038)+t*.12));
    totalEmissiveRadiance+=vec3(.23,.38,.4)*foam*(.55+.45*g.x)*(1.-.88*uNight);
    `:""}
    totalEmissiveRadiance += vec3(.001, .003, .008) * (1.0 - uNight);
  }
`})}function $c(e,o,t){let n=new We({color:e,polygonOffset:!0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2});o==="rail"&&(n.defines={...n.defines,RELIEF_RAIL:""});let s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",flyover:`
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
      }`,major:`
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
  }`,rail:`
  {
    float a = vRd.x, ac = ${o==="dualRail"?"abs(abs(vRd.y)-2.05)":"abs(vRd.y)"};
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`}[o==="dualRail"?"rail":o],a=o==="major",r=a||o==="minor",i=r?`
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
    }`:"",u=r?`float depth=0.;
    if(uFlood>0.){ ${Lc} }
    vDepth=depth*.36*uFlood;
    transformed.y+=vDepth;`:"",c=r?"varying float vDepth;":"";if(o==="minor")return Mn(n,{vHead:c,vBegin:u,fHead:c,color:s,emissive:i});let f=a||o==="flyover",l="varying vec3 vRd;"+(f?"varying float vPaint;":"");return Mn(n,{vBegin:u,vHead:c+"attribute vec3 aRd;"+(f?"attribute float aPaint;":"")+l,vBody:"vRd = aRd;"+(f?"vPaint = aPaint;":""),fHead:c+l,color:s,emissive:a?`
      // Alternate kerbs every half period. Modulate the painted asphalt so
      // markings catch more light than tar, and fade unresolved pools at scale.
      const float spacing = ${la.toFixed(1)};
      vec2 along = mod(vRd.x + vec2(.5, -.5)*spacing, 2.*spacing) - spacing;
      float across = vRd.z - 1.;
      vec2 side = vRd.y + vec2(-across, across);
      vec2 pools = exp2(-.008 * (along*along + side*side));
      float pool = mix(pools.x + pools.y, .34, smoothstep(5., 20., fwidth(vRd.x)));
      float supply = power(vWPos.xz+vHome.xy);
      totalEmissiveRadiance += uNight * supply * diffuseColor.rgb * vec3(.88,.63,.4) * pool;
      totalEmissiveRadiance+=uNight*supply*uWet*vec3(.69,.4,.14)*dot(exp2(-.065*along*along-.24*side*side),vec2(1.));
      ${i}
    `:""})}function Cp(e){let o=new q1({uniforms:e,side:rc,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:bi+hi+`
varying vec3 vDir;
uniform float uHaze;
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
  if(uCover>0. && d.y>0.){
    vec2 uv=(cameraPosition.xz+uShift)/2400.+d.xz*.28/(d.y+.08);
    vec4 cloud=cloudAt(uv,0.);
    col=mix(col,cloud.rgb,cloud.a*smoothstep(.0,.14,d.y));
  }
  // Haze hides the clouds near the horizon, the stars and most of the sun.
  col = mix(col, uHorizon, uHaze * (1.0 - .55 * smoothstep(.05, .7, d.y)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`}),t=new He(new Yo(1,32,16),o);return t.renderOrder=-10,t.frustumCulled=!1,t}var B3={uSurf:{value:null},uSurfXf:{value:new oo(0,0,1,1)},uSurfOn:{value:0},uMetro:{value:null},uMetroXf:{value:new oo(0,0,1,1)}},Jc=`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn;
uniform sampler2D uMetro; uniform vec4 uMetroXf;
vec3 cityGlow=vec3(0.);
float groundRoughness = .82;
`,_3=Jc+`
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
`;function zp(e,o){let t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),Object.assign(n.uniforms,o)},e}function kp(e,o,t,n=0){let s=e?En:We,a=new s({color:o,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=e?"float tuft; vec3 sLawn = lawnCol(P, tuft);":"vec3 sLawn=mix(vec3(.034,.078,.021),vec3(.092,.164,.041),vnoise(P*.095))*(.84+.28*vnoise(P*.38));",i=t==="land"?`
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
    vec4 district = vec4(.03+.12*urban, urban*(${e?".08+.34*zone":".25+.38*zone"}), .78-.53*urban, .0);
    sf = mix(district, sf, coverage * (1.0 - outside));
    float road = sf.r, bld = sf.g, tree = sf.b, rail = sf.a;
    float nBroad = vnoise(P * 0.019 + 2.7);
    float fwP = max(fwidth(P.x), fwidth(P.y));
    ${r}
    ${e?`
    float nZoneA = vnoise(P * 0.068 + 4.3), nZoneB = vnoise(P * 0.082 + 17.8), nP35 = vnoise(P * 0.35);
    float nMed = nZoneA * 0.38 + nP35 * 0.62;
    float lotIdA = smoothstep(0.18, 0.82, nBroad * 0.55 + nZoneB * 0.45), lotIdB = smoothstep(0.18, 0.82, vnoise(P * 0.027 + 31.4) * 0.7 + nZoneA * 0.3);
    float wCBD = smoothstep(0.45, 0.85, bld);
    float yardG = (1.0 - smoothstep(0.2, 0.6, bld)) * (1.0 - smoothstep(0.15, 0.55, road)) * (0.72 + 0.28 * smoothstep(0.24, 0.72, nZoneA)) * smoothstep(0.25, 0.65, nZoneB * 0.55 + lotIdA * 0.45 + 0.12);
    float vergeG = smoothstep(0.12, 0.3, road) * (1.0 - smoothstep(0.42, 0.7, road)) * (1.0 - wCBD * 0.76) * smoothstep(0.26, 0.68, nZoneA * 0.58 + lotIdA * 0.42) * 0.75;
    float shadeG = smoothstep(0.12, 0.55, tree) * (1.0 - smoothstep(0.45, 0.85, road)) * (1.0 - wCBD * 0.5) * 0.85;
    float wGrass = clamp(max(yardG, max(vergeG, shadeG)), 0.0, 1.0);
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
    `:`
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
  }`:`
  {
    vec2 P = vWPos.xz;
    ${r}
    // warna kelas (makam, lapangan, hutan) relatif terhadap taman biasa
    diffuseColor.rgb = sLawn * diffuseColor.rgb / vec3(0.552, 0.630, 0.392);
    vec4 grown=coverAt(P,max(fwidth(P.x),fwidth(P.y)));
    diffuseColor.rgb=mix(diffuseColor.rgb,grown.rgb,grown.a);
  }`;return a.defines={...a.defines,LAND_COVER:""},Mn(a,{fHead:(e?Xc+_3:Jc)+Gc,color:i,emissive:"totalEmissiveRadiance+=cityGlow;",surface:"roughnessFactor=clamp(coverRough<0.?groundRoughness-.32*uWet:coverRough,.16,.98);",uniforms:{...e,...B3,...en}})}var F3={value:0};function Bp(e){let o=Mn(new En({vertexColors:!0,side:lt,map:e,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU; uniform float uBare;",uniforms:{uBare:F3},vBegin:`
      vec3 ip = (modelMatrix * instanceMatrix[3]).xyz + vec3(vHome.z,0.,vHome.w);
      float phase = fract(dot(floor(ip.xz),vec2(.321,.713))) * 6.28;
      float sway = .68 + .24*sin(ip.x*.019 + ip.z*.015 - uTime) + .20*sin(uTime*1.5 + phase);
      vec2 move = uWind * vec2(.68,.38) * (aWind.x*2.0 + aWind.y*1.05) * sway;
      transformed.xz += move;
      transformed.y -= dot(move,move)/(2.*max(transformed.y,3.4)) + uWet*aWind.y*.44;
    `,color:`
      float leafNoise = vnoise(vWPos.xz*.48 + vWPos.y*.36);
      float morning = smoothstep(5.5,7.2,uHour)*(1.-smoothstep(8.4,10.6,uHour));
      float height = smoothstep(1.4,8.8,vWPos.y/uHScale);
      vec3 tint = mix(vec3(.88,1.04,.86),vec3(.92,1.08,.94),morning*.35);
      diffuseColor.rgb *= tint*(.82+.30*leafNoise)*(.72+.34*height)*mix(1.,.7,uWet);
    `}),t=o.onBeforeCompile;return o.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);").replace("#include <normal_fragment_maps>","normal = normalize(vNormal);").replace("#include <alphatest_fragment>",`if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;
if (leafU >= 0. && uBare > 0. && distance(vWPos,eye()) < uBare*(.8+.4*leafNoise)) discard;`)},o}function _p(){return Mn(new En({vertexColors:!0,side:lt,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
`+yi+X1.slice(0,X1.indexOf("void bldMacroBands")),color:`
      float role = floor(vRole+.5);
      diffuseColor.rgb = srgb(diffuseColor.rgb);
      vec2 uv = vec2(vWPos.x+vWPos.z, vWPos.y/uHScale);
      if (role == 2.) { diffuseColor.rgb=vec3(.016,.063,.087); }
      else if (role == 1. || role == 5.) {
        vec2 grid = uv / vec2(2.55,3.7);
        float paneCoverage = bldBoxPulse(grid.x,.87,fwidth(grid.x))*bldBoxPulse(grid.y,.75,fwidth(grid.y));
        diffuseColor.rgb = mix(role == 5. ? vec3(.67) : vec3(.21,.28,.33),vec3(.025,.051,.094),paneCoverage);
      } else {
        diffuseColor.rgb *= (.92 + .13*vnoise(uv*.65)) * paint(vWPos);
      }
    `,surface:"if (role == 1. || role == 3.) { roughnessFactor=.23; metalnessFactor=.38; }",emissive:`
      float supply = power(vWPos.xz+vHome.xy);
      if (role == 1.) {
        float f;
        totalEmissiveRadiance += skyReflect(inverseTransformDirection(normal,viewMatrix),f) * .064 * (1.-uNight);
        totalEmissiveRadiance += vec3(.96,.70,.36)*uNight*step(.71,hash12(floor(uv/vec2(2.55,3.7))))
          *(supply<.5 && uOutage.w>${$1.toFixed(1)}+2. ? .8*step(.6,hash12(floor(uv/vec2(2.55,3.7))+7.3)) : supply);
      }
      if (role == 3.) totalEmissiveRadiance += vec3(.55,.32,.022)*(.36+uNight*supply);
      if (role == 4.) totalEmissiveRadiance += diffuseColor.rgb * .37 * uNight * supply;
    `})}var Fp={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uRes:{value:new lo(1,1)},uRange:{value:new lo(1,2)},uOrtho:{value:0},uFocus:{value:1},uView:{value:1},uNight:{value:0},uAmt:{value:1},uBlur:{value:1}},vertexShader:`varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
uniform sampler2D tDiffuse;
uniform highp sampler2D tDepth;
uniform vec2 uRes, uRange;
uniform float uOrtho, uFocus, uView, uNight, uAmt, uBlur;
varying vec2 vUv;
float metres(vec2 uv){
  float d = texture2D(tDepth, uv).r;
  return uOrtho > .5 ? mix(uRange.x, uRange.y, d) : uRange.x * uRange.y / (uRange.y - d * (uRange.y - uRange.x));
}
// Distance from the focal plane in picture heights: the same at any zoom.
float blurAt(float z){ return smoothstep(.09, .72, abs(z - uFocus) / uView); }
void main(){
  float z = metres(vUv), focus = blurAt(z);
  float scrim = smoothstep(.77, 1.0, vUv.y);
  float coc = max(focus, scrim * .8) * uAmt;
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
  float detail = uAmt * (1.0 - smoothstep(1800.0, 6000.0, uView)) * (1.0 - coc);
  if (detail > .02) {
    float shade = 0.0, rim = 0.0;
    for (int i = 0; i < CREASES; i++) {
      float a = (float(i) + jit / 6.2832) * 3.14159 / float(CREASES);
      float px = uRes.y * mix(.006, .021, fract(float(i) * .618 + jit * .7));
      vec2 o = vec2(cos(a), sin(a)) * px / uRes;
      float reach = px * uView / uRes.y;
      float p = metres(vUv + o) - z, q = metres(vUv - o) - z;
      float near = 1.0 - smoothstep(2.0, 5.0, -min(p, q) / reach);
      shade += near * clamp(-(clamp(p, -3. * reach, 3. * reach) + clamp(q, -3. * reach, 3. * reach)) / reach - .06, 0.0, 1.0);
    }
    vec2 e = vec2(1.4, 0.0) / uRes;
    float fine = 1.4 * uView / uRes.y;
    for (int i = 0; i < 2; i++) {
      vec2 o = i == 0 ? e.xy * vec2(1., 0.) : vec2(0., 1.4 / uRes.y);
      float p = metres(vUv + o) - z, q = metres(vUv - o) - z;
      rim = max(rim, clamp((clamp(p, -4. * fine, 4. * fine) + clamp(q, -4. * fine, 4. * fine)) / fine * .3 - .25, 0.0, 1.0));
    }
    col *= 1.0 - .62 * detail * min(1.0, shade * 1.25 / float(CREASES));
    col += (col * .30 + .012) * rim * detail * (1.0 - .8 * uNight);
  }
  col *= 1.0 - .62 * scrim * scrim * uAmt;
  vec2 v = vUv - .5;
  col *= 1.0 - .20 * smoothstep(.42, .95, length(v * vec2(uRes.x / uRes.y, 1.0) * .9));
  // Warm lamp light by day. Night keeps its cooler grade.
  float l = dot(col, vec3(.2126, .7152, .0722));
  col *= mix(vec3(1.045, 1.0, .935), vec3(.88, .9, .96), uNight);
  col = max(mix(vec3(l), col, mix(1.0, mix(1.26, 1.09, uNight), uAmt)), 0.0);
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .005837)))) - .5;
  gl_FragColor = vec4(col * (1.0 + grain * .03), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`};var Ei={"Plaza Bintaro Jaya":["arcade",15980206,10962992,"BINTARO PLAZA",45],"Pondok Indah Mall 1":["arcade",14860703,9524039,"PONDOK INDAH 1",-85],"Pondok Indah Mall 2":["barrel",14014679,2521484,"PONDOK INDAH 2",87],"Pondok Indah Mall 3":["ribbons",15065818,8941642,"PONDOK INDAH 3",42],"Gandaria City":["fins",13219752,9189422,"GANDARIA CITY",80],"PIK Avenue":["fins",13947852,7757892,"PIK AVENUE",-68],QBig:["sheds",4475219,12855873,"QBIG BSD CITY",-110],"Supermall Karawaci":["barrel",15126197,5720197,"SUPERMAL KARAWACI",148],"Bintaro Xchange Mall 1":["garden",14932939,3566433,"BINTARO XCHANGE",45],"Bintaro Xchange Mall 2":["fins",13351330,7292723,"BXCHANGE 2",-40],"Trans Studio Mall Cibubur":["studio",15458251,9712956,"TRANS STUDIO",-164],"Botani Square":["barrel",13161149,3827532,"BOTANI SQUARE",-75],"Cibinong City Mall 1":["ribbons",15194299,8931376,"CIBINONG CITY",-178],"Cibinong City Mall 2":["fins",13945794,3168612,"CCM 2",-154],"Pullman Ciawi Vimala Hills Resort":["villa",14271912,6309429,"PULLMAN CIAWI",50],"Sheraton Jakarta Soekarno-Hatta Airport":["terrace",15918545,6574919,"SHERATON",-44]},N0=16118505,Ks=4552843,I3=new Ce(.5,.5,1,20,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2),L3=new Kt(.707,1,4).rotateY(Math.PI/4),Qc=new Yo(.5,24,10,0,Math.PI*2,0,Math.PI/2),N3=new Wt(.5,0);function el(e,o,t,n,s,a,r){let[i,,u,c]=o,{a:f,b:l,angle:d,length:p}=t,h=e.frame(f,l,d),v=e.frame(0,0,d),m=Math.min(48,p*.88),g=Math.min(34,s*.84),x=i==="studio"?10:4,b=n+x/2;if(i==="arcade"||i==="villa"){if(e.shape(L3,u,0,n+3.8,0,g*1.85,8,g*.95,d),a)for(let y=-3;y<=3;y++)h(N0,m*y/7,n*.44,1.9,1,n*.88,2.2),h(u,m*y/7,n*.86,2.2,m/7,1.3,4)}else if(i==="garden"){if(v(7837259,0,n+.45,0,g*1.56,.9,g*1.24),v(13285016,0,n+1,0,g*1.6,.2,4),v(13285016,0,n+1.04,0,3,.2,g*1.24),a)for(let y of[-1,1])for(let E=-3;E<=3;E++){let R=E*g*.21,P=y*g*.48;v(8476475,R,n+2,P,.4,3,.4),e.shape(N3,E%2?3695422:5277010,R*Math.cos(d)+P*Math.sin(d),n+4,P*Math.cos(d)-R*Math.sin(d),4,4,4)}}else if(i==="sheds")for(let y=-2;y<=2;y++)v(N0,0,n+.65,g*y*.27,g*1.4,1.1,g*.22),v(Ks,0,n+1.28,g*y*.27,g*1.32,.2,g*.105),h(y%2?u:N0,m*y/5,n*.59,1.5,m*.18,n*.78,2.8);else if(i==="barrel"){if(e.shape(I3,Ks,0,n,0,g,10,g*1.45,d),a)for(let y=-4;y<=4;y++)v(N0,0,n+3.1,g*y*.16,g*.8,.35,.42)}else if(i==="studio"){v(6697779,0,b,0,g*1.6,x,g*1.1),e.shape(Qc,13742444,0,n+x,0,g*.78,15,g*.78);for(let y of[-.65,.65])v(u,g*y,n+7,0,4,14,4)}else if(i==="fins"){if(e.shape(Qc,Ks,0,n,0,g*1.53,13,g*1.22,d),a)for(let y=-8;y<=8;y++)h(y%3?u:N0,y*m/17,n*.6,2,.7,n*.79,2.4)}else{let y=i==="terrace"?2:4;for(let E=0;E<y;E++){let R=g*(1.52-E*.18);v(E%2?N0:Ks,0,n+.52+E,0,R,1.1,R*.68)}for(let E=0;E<3;E++)h(E===1?u:N0,0,n*(.45+.18*E),1.3,m+2,.84,3+E)}if(!a)return;for(let y of[-1,1]){let E=g*y*.88;v(7765888,0,n+.34,E,g*1.2,.6,g*.24);for(let R=-2;R<=2;R++)v(13817294,R*g*.21,n+1,E,g*.18,1.3,g*.18),v(6252905,R*g*.21,n+1.69,E,g*.13,.1,g*.12)}let w=Math.min(9,m*.25);h(Ks,0,n*.42,1,m,n*.78,1.9);for(let y=-6;y<=6;y++)h(N0,m*y/12,n*.42,2.05,.22,n*.79,.19);h(N0,0,5.2,w/2+2,m*1.1,.68,w),h(u,0,5.2,w+2,m*1.1,.54,.17);for(let y of[-.44,.44])h(N0,m*y,2.65,w,.54,5.3,.54);if(h(u,0,n-.6,2.5,m,4,2.1),typeof document<"u"){let y=r(c,"#"+u.toString(16).padStart(6,"0"),Math.min(26,m*.96),3.55);y.position.set(f+Math.sin(d)*3.61,n-.6,l+Math.cos(d)*3.61),y.rotation.y=d,e.group.add(y)}}var Ws={mini:["Minimarket","#266466",2516070,16774886,15310151],indomaret:["Indomaret","#174884",13972274,15973677,1595288],indomaretpoint:["Indomaret Point","#184578",13972274,15973677,1595288],alfamart:["Alfamart","#b82028",13972274,15973677,1595288],alfamidi:["Alfamidi","#b4262f",1595288,15973677,13972274],familymart:["FamilyMart","#066eaa",37972,16774886,1152461],lawson:["LAWSON","#0061ab",1595288,16774886,1595288],kimia:["Kimia Farma","#154f93",1595288,16023845,16774886],k24:["Apotek K-24","#177f3b",37972,13972274,15973677]};function Ai(e,o,t,n){for(let s of[-1,1])e(2569540,o,1.43,t+.61*s,.18,.56,.56);e(n,o,1.77,t,.48,.45,1.45),e(2569540,o,2.01,t-.15,.44,.13,.88),e(n,o,2.11,t+.57,.55,.52,.31),e(16774886,o,2.19,t+.74,.35,.16,.04),e(2569540,o,2.3,t+.51,.78,.08,.09)}function tl({box:e,light:o,text:t,detail:n},s){let[a,r,...i]=Ws[s]??Ws.mini,u=s==="kimia"||s==="k24",c=s==="indomaretpoint"||s==="familymart"||s==="lawson";if(e(11183002,0,.79,0,14,.7,12),n){e(16774886,0,3.6,-2.86,13,5,5.78);for(let f of[-1,1])e(16774886,f*3.6,3.6,.87,5.8,5,1.76),e(3695736,f*3.35,3.12,1.78,5.3,3.78,.16);e(2569540,0,2.89,.07,1.4,3.52,.06),e(16774886,0,5.4,.87,1.4,1.4,1.76)}else e(16774886,0,3.6,-2,13,5,7.5),e(3695736,0,3.12,1.78,12,3.78,.16);e(6581361,0,6.11,-2,13.2,.22,7.65),e(16774886,0,5.08,2.56,13.6,.27,2);for(let f=0;f<3;f++)o(i[f],0,6.12-f*.34,3.49,13.58,.34,.21);if(e(2569540,5.5,4.04,5.16,.18,6,.18),o(i[0],5.5,6.4,5.16,2.6,1.15,.31),!!n){t(a,r,0,5.8,3.69,6.35,1.27),t(a,r,5.5,6.4,5.34,2.57,.85);for(let f of[-1,1]){e(16774886,f*6.36,3,3.32,.21,4.1,.21),o(16771517,f*3,4.86,2.85,4,.1,.26),e(12376797,f*.69,3,1.9,.075,3.5,.12);for(let l=0;l<4;l++){let d=f*(1.35+l*1.02);e(16774886,d,3.18,1.92,.072,3.67,.12);for(let p=0;p<3;p++){e(16774886,d+.5*f,1.66+p*.64,1.96,.96,.1,.27);for(let h=0;h<3;h++)e([13972274,15973677,37972,15196110,1595288][(h+l+2*p)%5],d+f*(.22+h*.27),1.93+p*.64,1.94,.21,.4,.14)}}}u?(o(37972,-5.25,5.83,3.65,1.23,.43,.18),o(37972,-5.25,5.83,3.65,.43,1.23,.18)):(e(1595288,-5.35,2.37,2.48,1.26,2.47,1.06),o(8504528,-5.35,2.59,3.04,.82,.63,.07),t("ATM","#104d87",-5.35,3.36,3.05,1.08,.39));for(let f=0;f<(c?2:4);f++)Ai(e,1.57+f*1.02,4.51,[13972274,2569540,16774886,1595288][f]);if(c)for(let f of[-3,-1]){e(11036730,f,2,4.36,1.15,.13,.83),e(2569540,f,1.56,4.36,.11,.86,.11);for(let l of[-1,1])e(i[0],f,1.4,4.36+l*.71,.5,.58,.5)}}}var O3={starbucks:["STARBUCKS COFFEE","#17553f","#ffffff",3947061,1529151,"coffee"],kfc:["KFC","#c4161c","#ffffff",16315368,12850716,"stripes"],mcd:["McDonald's","#3a3a38","#ffc629",5788492,16762409,"drive"],pizzahut:["Pizza Hut","#c8202b","#ffffff",15721158,13115435,"hat"],burgerking:["BURGER KING","#d4261d","#ffdf9e",7030320,15237414,"drive"],hokben:["HokBen","#e9b51c","#c21f26",16315368,13903914,"japan"],solaria:["SOLARIA","#f3efe2","#d3322a",16315368,13840938,"drive"],mixue:["MIXUE","#e0202b","#ffffff",16315368,14688299,"drive"],dunkin:["DUNKIN'","#ffffff","#e2147c",16315368,16089632,"drive"],richeese:["RICHEESE FACTORY","#e0322a","#ffd23c",16041008,14692906,"drive"],aw:["A&W","#d9551e","#ffffff",8012838,15234090,"drive"],dominos:["Domino's Pizza","#1b5f9e","#ffffff",15330542,13904698,"drive"],gacoan:["MIE GACOAN","#1d1d22","#ffffff",3649732,15022477,"steel"],jco:["J.CO DONUTS","#ef7f1a","#3a1d10",4860956,15695642,"coffee"],yoshinoya:["YOSHINOYA","#ea6a12","#ffffff",16315368,15362578,"japan"],cfc:["CFC","#d5252b","#fff2b8",16315368,2643875,"stripes"],dbesto:["D'BESTO","#e2231a","#ffe04a",16109368,14820122,"drive"],wendys:["Wendy's","#d3222f","#ffffff",15721158,13836847,"drive"],texas:["TEXAS CHICKEN","#d4582a","#ffffff",16315368,13916202,"drive"],popeyes:["POPEYES","#f1702a","#ffffff",14938346,15822890,"drive"],subway:["SUBWAY","#1b7a3f","#ffd32c",16315368,1800767,"drive"],marugame:["MARUGAME UDON","#1f1d1b","#ffffff",14270874,2039067,"japan"],wingstop:["WINGSTOP","#0f4b34","#ffffff",3033663,1002292,"steel"],sushitei:["SUSHI TEI","#201c1b","#ffffff",4667437,11740973,"japan"],holland:["HOLLAND BAKERY","#e4681e","#ffffff",16315368,14968862,"windmill"],breadtalk:["BreadTalk","#f2f0ea","#db4c1f",16315368,14371871,"coffee"],roti:["ROTI'O","#f0c419","#56301a",15778841,5648410,"drive"],kenangan:["KOPI KENANGAN","#a8202b","#ffffff",16315368,11018283,"coffee"],janjijiwa:["KOPI JANJI JIWA","#1c1c1c","#ffffff",15197406,1842204,"coffee"],tuku:["TOKO KOPI TUKU","#f2efe6","#1f1f1f",16315368,5914672,"coffee"],tomoro:["TOMORO COFFEE","#f07a1a","#ffffff",16315368,15759898,"coffee"],fore:["FORE COFFEE","#17604a","#ffffff",16315368,1531978,"coffee"],nako:["KOPI NAKO","#24211f","#ffffff",13223098,4151880,"steel"],pointcoffee:["POINT COFFEE","#1d4f91","#ffffff",16315368,15971371,"coffee"],excelso:["EXCELSO","#6b1f2a","#f7e6c4",15721158,7020330,"coffee"],maxx:["MAXX COFFEE","#2a2320","#f3c84b",5916214,15976523,"coffee"],chatime:["Chatime","#6b2f8a","#ffffff",16315368,7024522,"coffee"],beanspot:["BEAN SPOT","#c4161c","#ffffff",16315368,1907999,"coffee"],bakmigm:["BAKMI GM","#c8242c","#ffe08a",16315368,13116460,"chinese"],senayan:["SATE KHAS SENAYAN","#5b2c1c","#f7dba0",15721158,8011302,"joglo"],kaleyo:["BEBEK KALEYO","#e6a51c","#5b1f14",15721158,11809823,"joglo"],abuba:["STEAK ABUBA","#a51f24","#ffffff",15721158,10821412,"joglo"],dcost:["D'COST SEAFOOD","#1a66ad","#ffe14a",16315368,1730221,"drive"],sederhana:["RESTORAN SEDERHANA","#b8202a","#ffe98a",16315368,12066858,"gonjong"],simpangraya:["RM SIMPANG RAYA","#1f7a45","#ffeaa0",15721158,2062917,"gonjong"],pagisore:["RM PAGI SORE","#8e1f24","#ffe3a0",15721158,9314084,"gonjong"],kharisma:["WARTEG KHARISMA BAHARI","#1c8a4a","#ffe43c",9425056,1870410,"warung"]},U3={warteg:["Warteg","#1c7f58","#ffffff",10276784,1867608,"warung"],padang:["Rumah Makan Padang","#b5302a","#ffe9a6",15721158,11874346,"gonjong"],lele:["Pecel Lele","#f0e9d4","#b5301f",15721158,3108782,"tent"],angkringan:["Angkringan","#6e4527","#ffe6b0",15721158,14256683,"tent"],warkop:["Warkop","#284c77","#ffffff",13621725,2641015,"warung"],kopi:["Kedai Kopi","#4d3527","#f8ead2",14998733,6834487,"coffee"]},G3={hik:["Angkringan","#f3e6cb","#7a2f1c",15721158,14714668,"hik"],wartegal:["Warung Tegal","#1c7f58","#ffe95c",12574916,1867608,"wartegal"],limasan:["Masakan Jawa","#4a3020","#f6dca0",15721158,6044194,"limasan"],pendopo:["Masakan Jawa Timur","#7d2a20","#ffe3a0",15721158,9254182,"pendopo"],saung:["Masakan Sunda","#4f6b2e","#fff0c0",15721158,6126133,"saung"],madura:["Sate Madura","#f3e6cb","#b8232a",15721158,13185068,"madura"]},D3={sushi:["Restoran Jepang","#27211f","#ffffff",13481100,8006184,"japan"],korea:["Restoran Korea","#1f3f6d","#ffffff",15130576,12071482,"chinese"],chinese:["Bakmi dan bakso","#b42a26","#ffe38c",15721158,11807270,"chinese"],sate:["Sate dan soto","#7b3420","#ffe7b0",15721158,9322279,"warung"],seafood:["Seafood","#175f8c","#ffffff",14674410,1531788,"saung"],pizza:["Restoran Italia","#2d6b43","#ffffff",15721158,11876655,"coffee"],steak:["Steak dan grill","#2b2624","#ffb765",7031352,11879466,"steel"],ayam:["Ayam dan bebek","#c4481d","#fff0c0",15721158,12863517,"joglo"],sunda:["Masakan Nusantara","#5b3d24","#f8e2b0",15721158,8213554,"joglo"],teh:["Teh dan es krim","#d0567f","#ffffff",16315368,13653631,"coffee"],bakery:["Toko roti","#a8622c","#fff4dc",15721158,11035180,"coffee"],bar:["Bar","#1d1b26","#ff9ad0",3420732,9064388,"steel"],foodcourt:["Pujasera","#d1662a","#ffffff",15721158,3113559,"saung"],cepatsaji:["Cepat saji","#c73a28","#fff2b8",16315368,13056552,"drive"],resto:["Restoran","#3b5560","#ffffff",15721158,7101e3,"house"]},K3={...O3,...U3,...G3,...D3},ol=Object.fromEntries(["warteg","padang","lele","angkringan","warkop","kopi","sederhana","kharisma","kfc","mcd","pizzahut","burgerking","hokben","richeese","aw","gacoan","solaria","mixue","bakmigm","kaleyo","starbucks","kenangan","tuku","holland","sushi","seafood"].map(e=>[e,K3[e]]));var Zo=16248537,al=3232104,Io=3159101,$o=13056552,y0=1538136,O0=2389669,J1=15971647,Rn=9723709,Ti=new Wt(.5,1),W3=new Ce(.5,.5,1,10).rotateZ(Math.PI/2),j3=new Ce(.5,.5,1,12),sl={police:["Kantor Polisi",5458238],polsek:["Polsek",5458238],pospol:["Pos Polisi",5458238],fire_station:["Pemadam Kebakaran",$o],hospital:["Rumah Sakit",888196],puskesmas:["Puskesmas",y0],clinic:["Klinik",1472393],sd:["Sekolah SD",$o],smp:["Sekolah SMP",O0],sma:["Sekolah SMA",7508654],lurah:["Kantor Kelurahan",9062189],camat:["Kantor Kecamatan",8606012],bank:["Bank",O0],atm:["ATM Center",O0],bus_stop:["Halte Angkot",y0],ojek:["Pangkalan Ojek",y0],tps:["TPS \xB7 Truk sampah",4093541]},js={jne:["JNE",O0],jnt:["J&T Express",$o],sicepat:["SiCepat",12002872]},Dp=[["Minimarket dan apotek",Ws],["Kuliner",ol],["Fasilitas umum",sl],["Ekspedisi",js],["Aktivitas warga",{market:["Pasar pagi dan pasar malam"]}]];function Ri(e,o,t,n=7){e.box(9870492,o,1+n/2,t,.09,n,.09);for(let s=0;s<5;s++)for(let a of[0,1])e.box(a?Zo:$o,o+.23+s*.43,n+.69-a*.62-.04*s,t+.14*Math.sin(s*1.5),.45,.63,.12)}function Tn(e,o,t,n,s=Io,a=1,r=!1){let{box:i,shape:u}=e;for(let c of[-1,1])i(s,o+c*.115*a,1.1+.38*a,t+c*.06,.17*a,.79*a,.2*a),i(n,o+c*.24*a,1.1+1.11*a,t,.14*a,.54*a,.18*a);i(n,o,1.1+1.1*a,t,.43*a,.72*a,.3*a),u(Ti,12353621,o,1.1+1.63*a,t,.41*a,.47*a,.41*a),u(Ti,Io,o,1.1+1.77*a,t-.02,.44*a,.25*a,.43*a),r&&i(s,o+.21,1.1+a,t+.1,.33*a,.37*a,.31*a)}function V3(e,o,t){e.box(Rn,o,1.99,t,1.85,.13,.8);for(let n of[-1,1])e.box(Io,o+n*.69,1.56,t,.14,.86,.48),e.box(Rn,o,1.38,t+.82*n,1.64,.48,.35),e.shape(j3,Zo,o+n*.48,2.09,t,.35,.08,.35)}function nl(e,o,t,n,s){let{box:a,shape:r,text:i}=e;a(s,o,1.99,t,2.06,.84,.92),a(11654355,o,2.76,t,1.94,.76,.88);for(let u of[-1,1])r(W3,Io,o+u*1.04,1.49,t,.75,.13,.75),a(Rn,o+u*.9,2.79,t+.46,.09,1,.12);a(s,o,3.24,t,2.34,.19,1.32),a(Rn,o,2.56,t+.51,1.95,.08,.1),i(n,o,2.05,t+.48,1.81),Tn(e,o-.4,t-.87,Zo)}function q3(e){let{box:o,shape:t,actor:n}=e;o(12102805,0,.75,0,42,.7,30);for(let s of[-1,1])for(let a=-3;a<=3;a++){let r=a*5.6,i=s*8.4,u=[$o,O0,J1,y0][(a+3)%4];o(Rn,r,1.64,i,4.7,1.18,1.4);for(let c of[-1,1])o(Io,r+2.2*c,2.94,i,.1,3.8,.1);o(u,r,4.84,i,5.52,.24,5.1);for(let c=-2;c<=2;c++)o(Rn,r+c*.87,2.28,i,.78,.22,1.21),t(Ti,[y0,J1,$o][(a+c+6)%3],r+c*.87,2.52,i,.74,.52,1.13);Tn(e,r,i+1.1*s,u)}if(e.detail){for(let[s,a]of["BAKSO","MI AYAM","SATE","NASI GORENG"].entries())nl(e,s*10-15,12,a,s%2?$o:O0);n(s=>{for(let a=-8;a<=8;a++){let r=a*2.3;Tn(s,r,-5+(a+8)%4*.78,Zo,O0,.94,!0),s.box(Rn,r,1.4,-2,.98,.66,.75)}},(s,a,r)=>{s.visible=r>=4&&r<12}),n(s=>{for(let a=-8;a<=8;a++){let r=a*2.28;s.light(a%2?16759619:15024948,r,5.86-Math.cos(a*.8)*.4,5.69,.51,.63,.53),s.light(16759619,r,4.51,-5.74,.74,.18,.34),Tn(s,r,4-(a+8)%3,a%2?$o:y0,Io,.95,!0)}for(let a of[-12,0,12])V3(s,a,2);for(let a of[-19,19])s.box(Io,a,3.7,5.69,.16,5.4,.16);s.box(Io,0,6.35,5.69,38,.09,.09)},(s,a,r)=>{s.visible=r>=17||r<1}),n(s=>nl(s,0,0,"BAKSO",y0),(s,a)=>s.position.x=16*Math.sin(a*.069))}}function Mi(e,o,t,n,s){let{box:a,light:r}=e,i=n==="fire_station"||n==="tps",u=i?7:4.6,c=["police","polsek","fire_station","hospital","puskesmas"].includes(n),f=n==="tps"?15169834:n==="fire_station"?$o:Zo;a(Io,o,1.55,t,u,.45,1.86),a(f,o,2.16,t,u,.88,1.99),a(al,o+u/2-.86,2.94,t,1.73,.76,1.91),a(f,o+u/2-.86,3.38,t,1.84,.15,2),a(f,o-.9,3,t,u-1.85,i?1.85:1.18,1.97),a(s,o,2.24,t,u+.02,.29,2.03);for(let l of[-1,1])for(let d of[-1,1])a(Io,o+l*(u/2-.92),1.56,t+d*.9,.88,.82,.34);if(c&&r(n.startsWith("pol")?O0:$o,o+u/2-.84,3.58,t,1,.25,1.4),n==="fire_station")for(let l of[-1,1])a(Zo,o-.8,4.1,t+l*.42,5.3,.18,.12);js[n]&&e.text(js[n][0],o-.91,3,t+1.01,2.54,0,n==="jne"?"#11569a":"#bc293c")}function Y3(e,o,t,n){let[s,a]=sl[o]??js[o],{box:r,light:i,building:u,text:c,detail:f}=e,l=["sd","smp","sma"].includes(o),d=["hospital","puskesmas","clinic"].includes(o),p=o==="fire_station",h=!!js[o],v=o==="hospital"?21:l?10:p?9:t<8?5:8;if(r(11578016,0,.75,0,t*2,.72,n*2),o==="tps"||o==="ojek"||o==="bus_stop"){r(a,0,4.5,-1,t*1.93,.36,n),r(Zo,0,2.8,-n*.64,t*1.87,3.35,.24);for(let x of[-1,1])r(Io,x*t*.91,2.8,-.4,.16,3.5,.16);if(c(s.split(" \xB7")[0],0,4.19,n*.5-.87,t*1.54),o==="tps"){for(let x=-2;x<=2;x++)r(x%2?y0:J1,x*2,2,-1,1.8,1.83,2.2);Mi(e,1,3.73,"tps",y0)}else{r(Rn,0,1.53,-1,6,.93,.66);for(let x=-1;x<=1;x++)o==="ojek"&&Ai(r,x*1.91,.96,y0),o==="ojek"&&Tn(e,x*1.91+.61,.03,y0)}return}let m=d||p||h||o==="bank"||o==="atm";if(h){r(Zo,0,3.42,-2.28,12.81,4.86,6),r(8423305,0,5.96,-2.28,13.2,.31,6.45);for(let x=-5;x<=5;x++)r(a,x*1.18,6.17,-2.28,.14,.14,6.34);r(Io,-2.6,2.87,.79,5.9,3.8,.24),r(al,3.33,2.94,.82,5.33,3.75,.27);for(let x of[-1,1])for(let b=0;b<3;b++){r(J1,-2.64+x*1.36,1.75+b*.82,.94,2.52,.15,.63);for(let w=0;w<3;w++)r(12884582,-3.44+x*1.36+w*.81,2.09+b*.82,.97,.69,.57,.46)}}else u(0,-n*.41,t*1.81,n*.95,v,Zo,m?null:10241843,0,1);let g=n*.065+.76;if(r(a,0,v+.4,g,t*1.86,1.95,.54),c(s.toUpperCase(),0,v+.42,g+.31,Math.min(t*1.68,12),0,"#24465a"),r(a,0,4.6,g+1.17,t*1.5,.34,2.74),d)for(let[x,b]of[[3,1],[1,3]])i($o,0,v+3.1,g,x,b,.42);if(f){if(o==="lurah"||o==="camat"){for(let x of[-1,1])r(Io,t*.62+x*2,2.7,n*.87,.13,3.3,.15);r(Zo,t*.62,3.48,n*.87,4.6,2.33,.13),r($o,t*.62,4.38,n*.87+.09,4.61,.45,.1),c("AYO GOTONG ROYONG",t*.62,3.5,n*.87+.12,4.42)}if((l||o==="lurah"||o==="camat")&&Ri(e,-t*.67,n*.73,8),l){r(5866356,0,1.16,9,21,.1,10);for(let x of[-1,1])r(Zo,0,1.24,9+x*4.65,20,.08,.14);for(let x=0;x<9;x++)Tn(e,(x%3-1)*1.54,6+Math.floor(x/3)*2,Zo,a,o==="sd"?.72:.9,!0);Tn(e,6,7,12884848)}else if(o==="bank"||o==="atm")for(let x=-1;x<=1;x++)r(O0,x*1.76,2.31,g+.6,1.32,2.43,1.05),i(7391163,x*1.76,2.55,g+1.15,.88,.51,.12),c("ATM",x*1.76,3.24,g+1.16,1);else if((p||d||o==="polsek"||o==="police"||h)&&(Mi(e,-t*.29,n*.68,o,d?$o:a),p&&Mi(e,5,n*.68,o,a),h))for(let x=0;x<5;x++)r(12355919,2+x%3,1.49+.73*Math.floor(x/3),3.75,.89,.72,.86);if(!l&&o!=="atm"&&o!=="bank")for(let x=0;x<2;x++)Tn(e,t*.6-x*.91,n*.52,x?Zo:O0,Io,.96,!0)}}function Kp(e,o,t,n){Ws[o]?tl({...e,text:(s,a,r,i,u,c)=>e.text(s,r,i,u,c,0,a)},o):o==="market"?q3(e):Y3(e,o,t,n)}var X3=new Ce(.83,.83,1.77,10),no=16248534,Eo=3422525,er=3363690,tn=12273195,Ya=16758576,Pi=new Wt(.5,1),Z3=new Ce(.31,.31,.16,10).rotateZ(Math.PI/2),Q1=new Kt(.5,1,8);function tr(e,o,t,n,s=1.14){let a=[no,3424588,10434343,8951195,1727876];e(8619137,o,s-.26,t,n*2.8,.52,5.4);for(let r=0;r<n;r++){let i=o+(r-(n-1)/2)*2.8;if(e(no,i-1.34,s+.03,t,.09,.06,5),r%6===3)continue;let u=a[r%5];e(Eo,i,s+.29,t,1.86,.45,3.64),e(u,i,s+.65,t,1.84,.63,4.28),e(er,i,s+1.14,t-.22,1.68,.57,2.78),e(u,i,s+1.46,t-.22,1.64,.15,2.47);for(let c of[-1,1])e(no,i+c*.61,s+.74,t+2.15,.42,.22,.08)}}function rl(e,o,t,n,s=!1){e.box(Eo,o,1.52,t,.37,.81,.28),e.box(n,o,2.17,t,.54,.68,.34),e.shape(Pi,s?1279300:11893584,o,2.72,t,.44,.45,.44),s&&e.box(Eo,o,2.73,t+.17,.35,.15,.1)}function $3(e,o,t){let{box:n,shape:s}=e;for(let a=0;a<3;a++){let r=o+a*1.6;for(let i of[-.62,.62])s(Z3,Eo,r,1.46,t+i,1,1,1);n(a===1?tn:Eo,r,1.76,t,.48,.41,1.54),n(2267479,r,2,t+.56,.5,.53,.22),n(no,r,2.1,t+.69,.3,.16,.05),rl(e,r+.52,t-.34,1343562,!0)}for(let a of[0,1]){let r=o-3-a*3.5,i=a?tn:1279875;n(i,r,1.94,t,1.8,.81,.89),n(12180955,r,2.53,t,1.53,.57,.77),n(Ya,r,2.9,t,1.97,.14,1.1),n(Eo,r,3.18,t,.07,1.48,.07),s(Q1,i,r,4,t,3.14,1.07,3.14);for(let u of[-1,1])s(Pi,Eo,r,1.49,t+u*.48,.73,.73,.16);rl(e,r+.9,t-.83,no),e.detail&&e.text(a?"SATE":"BAKSO",r,2,t+.46,1.38)}}var J3=[[[-9451,5631,4.648],[-9521,5869,1.429],[-9531,7220,3.937]],[[-13828,12424,-3.044],[-14294,12165,3.12],[-14943,12279,.829]],[[-4242,22797,5.814],[-4105,23778,3.165],[-3421,22868,6.178]],[[-1917,42719,1.157],[-1503,42196,2.972],[-2667,41641,2.147]],[[26545,12365,-1.9],[26841,10181,1.316],[27123,10447,-2.005]],[[2182,31308,5.663],[2109,30382,6.099],[3341,29927,.723]]],Q3=[["cluster","Kompleks perumahan \xB7 Gerbang keamanan",34,28,e5],["kampung","Kampung \xB7 Gang dan musala",27,22,t5],["ruko","Ruko \xB7 Warung, bengkel dan minimarket",23,11,o5]],Vp=J3.flatMap((e,o)=>e.map((t,n)=>{let[s,a,r,i,u]=Q3[n],c=s==="kampung"&&o===4?"Masjid lingkungan \xB7 Kampung Bekasi":o===n?a:"";return[s+o,c,...t,r,i,19,u,"landmark"]}));function e5(e){let{box:o,building:t,tree:n,text:s}=e;o(10794360,0,.55,0,68,.7,56),o(7698811,0,1,0,8,.25,56);for(let a of[-1,1]){o(no,19.5*a,1.65,26,28,1.8,.42),o(7627350,a*5,3.2,24,1.4,5.4,2);for(let r=-2;r<=2;r++){let i=r*9.7-2;t(a*15,i,8,12,5,no,8540227,-a*Math.PI/2),t(a*28,i,8,10,4,14856569,5461081,-a*Math.PI/2),o(14341054,6.4*a,1,i,5,.25,4),n(a*7,i+3.4,5)}}o(8160897,0,1,-2,4,.26,1),o(4674899,0,5.8,24,12,1.4,3.8),s("TAMAN ASRI",0,5.8,25.94,7),t(.1,21,2.5,3.8,3,no,tn);for(let a=0;a<6;a++)o(a%2?no:tn,-1.7-a*.51,2,23,.51,.17,.15)}function t5(e,o){let t=Number(o.at(-1))%2===0,{box:n,building:s,tree:a,shape:r}=e;n(12364170,0,.66,0,54,.85,44);for(let i of[-1,1])n(no,i*2,3.38,21,.74,4.62,.9),n(tn,i*2,5.77,21,1.16,.46,1.24),n(Eo,i*1.89,1.13,0,.41,.08,39),e.detail&&Ri(e,i*3,20,5.4);n(tn,0,5.37,21,4.4,.96,.82),e.text("SELAMAT DATANG",0,5.37,21.45,4.1);for(let i of[-1,1]){n(13945005,i*13,1.1,0,25,.12,2.8);for(let u of[i,2*i])for(let c of[-2,-1,1,2]){if(c>0&&u===2)continue;let f=c*11.6-Math.sign(c)*4.6,l=u*10-Math.sign(u)*3.55,d=3.4+.44*((c*u+5)%4);if(s(f,l,9.4,7.8,d,c%2?no:15252881,[9983032,9455400,13003075][(c+u+5)%3],0,1),e.detail){if(c*u%2===0){for(let p of[-1,1])n(Eo,f+1.5+p*.61,d+2,l,.14,2.93,.14);r(X3,14446893,f+1.5,d+4,l,1,1,1)}else{n(Eo,f,d+3.1,l,.09,4.6,.09);for(let p=-2;p<=2;p++)n(Eo,f,d+5.36,l+p*.24,1.42,.06,.07);n(Eo,f,d+5.36,l,.07,.07,1.34)}if(n(no,f-2,d,l-Math.sign(u)*4.16,1.38,.69,.44),n(Eo,f-2,d,l-Math.sign(u)*4.41,.86,.41,.06),u===-1){e.beam(Eo,[f-3,3.04,-1.72],[f+3,3.04,-1.72],.035);for(let p of[-1,1])n(8406824,f+p*3,2,-1.72,.08,2.3,.09);for(let p=0;p<5;p++)n([tn,no,er,Ya,4293966][p],f-2+p,2.59,-1.72,.74,.95,.09)}}e.detail&&n(4817015,f,3.5,l-Math.sign(u)*4.33,5,.17,1.25)}a(i*24,-2,7)}if(s(13,16,15,9,t?8:5,no,null),t){r(Q1,2385491,13,10,16,16,4,11),r(Q1,3377262,13,12,16,10,4,8),n(Ya,13,14,16,.23,2,.23);for(let i=-2;i<=2;i++)n(no,13+i*3,4.6,21,.35,8,.35)}else r(Pi,2330997,13,6,16,8,7,8),n(Ya,13,10,16,.23,2,.23);n(no,23,6,16,1.8,12,1.8),r(Q1,2330997,23,13,16,3,3,3),e.text(t?"MASJID":"MUSALA",13,t?7:4.9,21.3,6)}function o5(e){let{box:o,building:t,text:n}=e;o(12892321,0,.64,0,46,1,22);let s=["WARUNG NASI","BENGKEL","TOKO CAT","MINIMARKET","APOTEK","KOPI"];for(let a=0;a<6;a++){let r=(a-2.5)*7.42,i=4*[2,2,3,4,3,2][a],u=[tn,er,Ya,2448812,3506796,9720888][a];if(t(r,-3.4,7.35,13,i,a%2?no:15910272,null,0,1),o(u,r,5,3.53,7.35,1.5,.65),o(u,r,4.1,4.45,7.36,.2,2.7),n(s[a],r,5,3.89,6.85),a===1)for(let c=0;c<3;c++)o(Eo,r+2,1.36+.44*c,4,1,.4,1);if(a===3)for(let c=0;c<3;c++)o([tn,Ya,er][c],r,6+c*.23,3.5,7.3,.23,.41)}$3(e,-10,8),tr(o,12,7.8,6)}var Qp={margoCity:[-18,21210,265,-78,36,10],paradiseWalk:[-15553,18482,202,68,35,6],dreamland:[-15395,18648,115,23,47,2],aeonBsd:[-21200,13644,327,-138,38,12]},il=new We({vertexColors:!0,side:lt});il.onBeforeCompile=e=>{e.uniforms.uNight=ft.uNight,e.uniforms.uOutage=ft.uOutage,e.vertexShader=`attribute vec3 facade; varying vec3 vFacade, vSolid;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFacade=facade;vSolid=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`uniform float uNight; varying vec3 vFacade, vSolid;
`+Ds+L0+yi+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 uv=vFacade.xy, cell=abs(fract(uv)-.5);
    vec2 aa=max(fwidth(uv),vec2(.001));
    float style=floor(vFacade.z+.5);
    bool hotel=style==1., mall=style==2.;
    vec2 edge=hotel?vec2(.31,.33):mall?vec2(.48,.43):vec2(.27,.37);
    vec2 pane=1.-smoothstep(edge-aa*.55,edge+aa*.55,cell);
    pane=mix(pane,edge*2.,smoothstep(.35,1.,aa));
    float glass=style==0. ? 0. : pane.x*pane.y;
    if(mall && uv.y>1.) glass*=.11;
    float lamps=uNight*power(vSolid.xz);
    // Styles 7 and 8 run on a battery and stay on during a power cut.
    if(style==5. || style==7.) {
      glass=0.;
      totalEmissiveRadiance+=diffuseColor.rgb*(style==7.?uNight:lamps)*2.8;
    }
    // Lit by lamps close by, such as under the canopy of a petrol station.
    if(style==6. || style==8.) {
      glass=0.;
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.85)*(style==8.?uNight*.55:lamps*.8);
    }
    if(style==4.) {
      glass=0.;
      diffuseColor.rgb*=.94+.06*sin(uv.x*2.+sin(uv.y*2.3))*cos(uv.y*3.+sin(uv.x*1.6));
      diffuseColor.rgb+=vec3(.13)*pow(max(0.,sin(uv.x*1.4+sin(uv.y*1.65))*cos(uv.y*1.6)),6.);
    }
    if(style!=5. && style!=7.)diffuseColor.rgb*=paint(vSolid);
    float light=fract(sin(dot(floor(uv),vec2(113.,327.)))*43758.54);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.114,.17)+.035*light,glass);
    totalEmissiveRadiance+=vec3(1.,.72,.36)*glass*lamps*(mall?.91:step(.62,light)*.7);
  `)};var cl=new xt,Ao=new Ce(.5,.5,1,32),Vs=new Kt(.5,1,12),ll=new Wt(.5,0),on=15327182,da=5398890,qs=3236987,ao=16184553,Si=new Map;function Ys(e,o,t,n){let s=o+"|"+e;if(!Si.has(s)){let a=document.createElement("canvas");a.width=384,a.height=72;let r=a.getContext("2d");r.scale(.5,.5),r.fillStyle=o,r.fillRect(0,0,768,144),r.fillStyle="#fff",r.font="bold 92px sans-serif",r.textAlign="center",r.fillText(e,384,104,710);let i=new m0(a);i.colorSpace=bn,i.anisotropy=4,Si.set(s,Yc(new wo({map:i})))}return new He(new Ve(t,n),Si.get(s))}function w0(e,o){let t=new fo,n=[],s=[],a=[],r=[];t.position.set(e,0,o);let i=new ne,u=new _e,c=new Ft;function f(h,v,m,g=0,x=0,b=0){n.push(h,v,m),s.push(u.r,u.g,u.b),a.push(g,x,b)}function l(h,v,m,g,x,b,w,y,E=0,R=!1,P=!1){let S=n.length/3;c.makeRotationY(E).scale(i.set(b,w,y)).setPosition(m,g,x),u.setHex(v);let A=h.attributes.position;for(let T=0;T<A.count;T++)i.fromBufferAttribute(A,T).applyMatrix4(c),R?f(i.x,i.y,i.z,i.x,i.z,4):f(i.x,i.y,i.z,0,0,P===!0?5:+P);if(h.index)for(let T of h.index.array)r.push(T+S);else for(let T=0;T<A.count;T++)r.push(S+T)}function d(h,v,m,g=!1){let x=Math.cos(m),b=Math.sin(m);return(w,y,E,R,P,S,A)=>l(cl,w,h+x*y+b*R,E,v-b*y+x*R,P,S,A,m,!1,g)}function p(){let h=new Ae;for(let[m,g]of[["position",n],["color",s],["facade",a]])h.setAttribute(m,new te(g,3));h.setIndex(r),h.computeVertexNormals();let v=new He(h,il);return v.receiveShadow=v.castShadow=!0,t.add(v),t}return{get next(){return n.length/3},group:t,shape:l,frame:d,vertex:f,indices:r,c:u,finish:p}}function n5(e,o,t,n){let{a:s,b:a,angle:r,length:i}=t,u=e.frame(s,a,r),c=o==="aeon",f=o==="walk",l=c||f||o==="mall",d=Math.min(i*.9,c?42:l?23:14),p=c?11412326:f?11566403:l?9720643:8413246,h=Math.min(n,c?21:l?12:7);u(qs,0,h/2,.35,d,h,.65);for(let v=-5;v<=5;v++)u(ao,v*d/10,h/2,.81,.21,h,.26);for(let v=1;v<h/3;v++)u(da,0,v*3,.81,d,.18,.29);u(13222580,0,.76,3,d+2,.55,6),u(ao,0,5,3,d+2,.5,6.3),u(p,0,5,6.2,d+2,.45,.14);for(let v of[-1,1])u(on,v*d*.44,2.6,5.3,.52,4.8,.52),u(p,v*d*.52,h*.53,1.1,d*.07,h*1.06,2.3);if((c||f)&&(u(ao,0,h+.4,1,d*1.15,1.3,2.5),typeof document<"u")){let v=Ys(c?"AEON MALL":"PARADISE WALK",c?"#a41564":"#684828",d*.88,d*.16);v.position.set(s+Math.sin(r)*1.15,h-d*.09,a+Math.cos(r)*1.15),v.rotation.y=r,e.group.add(v)}}function a5(e,o,t){let[,n,,s,a,[r,i,u],c]=e,f=w0(r,i),l=a.map(A=>{let T=[];for(let M=0;M<A.length;M+=2)T.push(new lo(A[M]-r,A[M+1]-i));return T}),d=Ls.triangulateShape(l[0],l.slice(1)),p=Math.abs(Math.round(r+i))%3,h=n==="culture"?[9986892,7106670,10773319]:[11909303,9673115,11249310];f.c.setHex(h[p]);for(let A of l)for(let T of A)f.vertex(T.x,s,T.y);for(let[A,T,M]of d)f.indices.push(M,T,A);let v=n==="hotel",m=n==="culture",g=n==="aeon",x=n==="walk",b=t==="Margo City",w=v?1:m?3:2,y=Math.max(1,Math.round(s/(v?3.5:5))),E=Ei[t],R=E?E[1]:g?15394528:x?15983300:v?[12963016,15522240,14015713][p]:on,P;for(let A of l){Ls.isClockWise(A)===(A===l[0])&&A.reverse();for(let T=0;T<A.length;T++){let M=A[T],H=A[(T+1)%A.length],z=M.distanceTo(H);if(z<.01)continue;let _=Math.atan2(H.y-M.y,M.x-H.x),C=(M.x+H.x)/2,k=(M.y+H.y)/2,F=Math.max(1,Math.round(z/(v?3.6:4.5))),O=f.next;if(f.c.setHex(R),f.vertex(M.x,0,M.y,0,0,w),f.vertex(H.x,0,H.y,F,0,w),f.vertex(H.x,s,H.y,F,y,w),f.vertex(M.x,s,M.y,0,y,w),f.indices.push(O,O+2,O+1,O,O+3,O+2),E&&A===l[0]){let G=Math.min(z,48)*(1+.7*Math.cos(_-E[4]*Math.PI/180));(!P||G>P.score)&&(P={a:C,b:k,angle:_,length:z,score:G})}if(!o||z<2)continue;let Z=f.frame(C,k,_);if(Z(ao,0,s+.32,0,z+.12,.72,.5),z<6||A!==l[0])continue;if(Z(v?da:ao,0,s/y,.24,z,.5,.72),v&&y>=4){for(let G=3;G<y;G+=3)Z(ao,0,s*G/y,.15,z,.32,.64);for(let G of[-1,1])Z(da,G*(z/2-.32),s/2,.12,.56,s,.64)}if(n==="mall"&&z>12){Z(E?.[2]??[9653556,3896698,8610379][p],0,s-.9,.22,z,1.15,.66);for(let G=1;G<F;G+=2)Z(ao,(G/F-.5)*z,s/2,.25,.75,s,.76)}if(m&&Z(7886398,0,s-.24,.25,z+.45,.48,1.25),g||x){Z(g?11674481:11368773,0,s-1.25,.23,z,.73,.5);for(let G=0;G<F;G++)Z(G%4===0?da:ao,((G+.5)/F-.5)*z,s*.63,.36,.39,s*.68,.71)}let W=g?-Math.hypot(C+r+21166,k+i-13596):x?-Math.hypot(C+r+15531,k+i-18443):z;!E&&(!P||W>P.score)&&(P={a:C,b:k,angle:_,length:z,score:W})}}if(E&&P&&el(f,E,P,s,u,o,Ys),t==="Plaza Bintaro Jaya"){let A=f.frame(-10350-r,10047-i,-.71);tr(A,0,-6.2,18)}else if(n==="mall"&&P&&P.length>58&&(o||E)){let A=f.frame(P.a,P.b,P.angle),T=Math.min(12,Math.floor((P.length-52)/5.6));for(let M of[-1,1])tr(A,M*(26+T*1.4),4.9,T)}if(o&&P&&!E){b?s5(f,P,s):P.length>9&&(!g||s===24)&&n5(f,n,P,s);let A=Math.min(u,26),T=P.angle,M=f.frame(0,0,T);if(A>3){M(on,0,s+1,0,A,2,A*.57),M(da,0,s+2.1,0,A+.3,.25,A*.6);for(let H=-1;H<=1;H++)M(ao,H*A*.3,s+2.55,0,A*.25,.87,A*.39),M(5661290,H*A*.3,s+3,0,A*.19,.1,A*.28);if(A>10)for(let H of[-1,1])for(let z=-2;z<=2;z++)M(4614015,z*A*.26,s+.32,H*A*.53,A*.24,.55,A*.24)}}o&&(x||c)&&r5(f,x,r,i);let S=f.finish();return S.name=t||n,S}function s5(e,{a:o,b:t,angle:n},s){let a=e.frame(o,t,n),r=o+Math.sin(n)*6,i=t+Math.cos(n)*6,u=13737560;a(13023658,0,.66,11,91,.56,22),a(5853263,0,10,2,75,20,5),a(qs,0,9,5,67,17,2);for(let c=-32;c<=32;c+=4)a(on,c,9,6.2,.48,18,.47);for(let c of[-1,1]){a(u,c*31,13,7,10,25,5);for(let f=-4;f<=4;f++)a(7820089,c*31+f,13,9.6,.32,25,.4);a(8541498,c*66,10,1,48,14,2.8);for(let f=-6;f<=6;f++)a(on,c*66+f*3.6,10,2.6,1,14,.7)}e.shape(Ao,qs,r,10,i,31,20,31),e.shape(Ao,ao,r,20,i,34,1,34);for(let c=0;c<8;c++){let f=17-c*1.95;e.shape(Vs,3704728,r,30.5+c*1.24,i,f*2,21-c*2.48,f*2),e.shape(Ao,ao,r,20.4+c*2.48,i,f*2+.2,.42,f*2+.2)}if(e.shape(Ao,u,r,41,i,.64,7,.64),a(ao,0,6,16,48,.6,11),a(3682099,0,s,21.6,28,5,1.8),typeof document<"u"){let c=Ys("MARGO CITY","#372e32",27,4.7);c.rotation.y=n,c.position.set(o+Math.sin(n)*22.6,s,t+Math.cos(n)*22.6),e.group.add(c)}}function r5(e,o,t,n){let s=(o?-15531:-21166)-t,a=(o?18443:13596)-n,r=e.frame(s,a,0);if(o){let c=[[5,-9],[-5,9],[-17,31],[-22,51],[-24,73],[-20,88],[-9,103],[-8,126]];for(let f=1;f<c.length;f++){let[l,d]=c[f-1],[p,h]=c[f],v=e.frame(s+(l+p)/2,a+(d+h)/2,Math.atan2(d-h,p-l));v(13549478,0,.54,0,Math.hypot(l-p,d-h)+3,.31,18),v(9799801,0,.71,-5,Math.hypot(l-p,d-h),.08,1.1),f>1&&Xa(e,s+p+5,a+h,2.7)}for(let f=0;f<5;f++){let l=-8-f*1.8,d=27+f*10;e.shape(Ao,14730107,s+l,2,a+d,.26,3,.26),e.shape(Vs,f%2?13787958:15249972,s+l,4,a+d,5,2,5),r(8870711,l+1,1.17,d,1.3,1,3.6)}return}let i=e.frame(s-11,a+4,-2.18);i(ao,0,5.55,0,34,.66,12);for(let c=-3;c<=3;c++)i(6986668,c*4.6,5.99,0,4.15,.3,11);for(let c of[-1,1])i(da,c*15,3,5,.7,5.5,.7);e.shape(Ao,14536637,s-3,.5,a-35,39,.54,40);for(let c=0;c<4;c++){let f=s-4+(c%2?7:-7),l=a-35+(c<2?7:-7);e.shape(Ao,5804619,f,.91,l,12,.42,12);for(let d=0;d<22;d++){let p=d*2.4,h=Math.sqrt(d)*1.06;e.shape(ll,d%3===0?16771804:15431082,f+Math.cos(p)*h,1.43,l+Math.sin(p)*h,2,.98,2)}}for(let c=0;c<6;c++)Xa(e,s-41,a-50+6*c,3.1);Xa(e,s-3,a-35,3);let u=e.frame(s+49,a-47,.19);u(12037026,0,26,0,52,4,31),u(ao,0,28.1,0,53,.4,32);for(let c=0;c<5;c++)u(7770533,0,28.4,c*5-10,44,.5,3.3)}function Xa(e,o,t,n){e.shape(Ao,8363081,o,.78,t,n*2,.44,n*2),e.shape(Ao,7754806,o,2.2,t,.45,3.2,.45);for(let[s,a,r,i]of[[.8,0,4,4751938],[-.85,.4,4.6,5869636],[0,-.6,5.5,8957264]])e.shape(ll,i,o+s,r,t+a,3.6,3.8,3.6)}function i5(e){let o=w0(-15399,18645),t=o.frame(0,0,0);t(14074266,8,.32,10,50,.56,80),t(14074266,5,.32,-31,44,.56,10),t(15128248,-3,.36,27,41,.64,33);for(let[n,s,a,r]of[[5,19,43,42],[8,-10,41,35]])o.shape(Ao,ao,n,.68,s,a,.32,r),o.shape(Ao,1484730,n,.83,s,a-1.6,.21,r-1.6),o.shape(Ao,4575195,n,.95,s,a-4,.08,r-4,0,!0);t(ao,6,.74,-17,33,.32,27),o.shape(cl,3391705,6,.98,-17,31,.13,25,0,!0),t(on,30,2.65,3,7,5,42),t(10703675,30,5.3,3,8,.6,43),t(on,-4,2.2,46,34,4.3,7),t(9519918,-4,4.6,46,35,.65,8);for(let n=0;n<8;n++)t(qs,-18+n*4,2.4,49.53,3.2,2.86,.17);if(o.shape(Ao,16048048,4,1.24,18,9,.55,9),o.shape(Vs,2328935,4,6.2,18,12,3,12),e){for(let n=0;n<8;n++){let s=n*Math.PI/4;o.shape(Ao,on,4+3.8*Math.cos(s),3.1,18+3.8*Math.sin(s),.41,3.6,.41)}for(let n=0;n<15;n++){let s=1.45+Math.sin(Math.PI*n/14)*1.3;t(7450435,4,s,22+n*1.26,3,.23,1.28);for(let a of[2.5,5.5])t(3309898,a,s+.54,22+n*1.26,.18,1.15,1.28)}for(let n=-2;n<=2;n++)t(ao,6+n*5.1,1.06,-17,.15,.04,24.9);for(let n=0;n<6;n++){let s=-24+n*8;t(qs,26.4,2.6,-14+n*6.7,.24,2.7,5.7),o.shape(Ao,on,-14,2.35,s,.18,3,.18),o.shape(Vs,n%2?16545852:16437830,-14,4,s,5,1.45,5)}for(let n of[15,20])for(let s of[0,6])t(da,n,4.35,s,.39,7,.39);t(16173653,17.5,8,3,7,.6,8),o.shape(Vs,15225138,17.5,12,3,9,4,9);for(let n of[-1,1]){let s=new wn([[17+n,8,6],[16+n*3,7,9],[14+n*4,5,12],[14+n*4,3,16],[15+n*3,1.5,21]].map(r=>new ne(...r))),a=new Va(s,24,.97,10,!1);o.shape(a,n===1?16757782:15225911,0,0,0,1,1,1),a.dispose()}for(let n=0;n<7;n++)Xa(o,-12+n*6,-34+n%2,2.6);for(let n=0;n<6;n++)Xa(o,-20,13+n*5,2.5);for(let n=0;n<7;n++)Xa(o,31,29+n*3,2)}return o.finish()}function e6(e,o,t,n,s=[]){let{id:a,venues:r=[]}=o.entry,i=c=>o.tier===1&&!c.eco&&c.height<2400?2:1;if(a==="13047-8481"){e.places??(e.places=[]),e.places.push(["Paradise Dreamland",-15399,18645,"culture",1,15]);let c=new sa(new ne(-15425,0,18606),new ne(-15362,16,18696));t.add(n,c,f=>i5(f===2),{scaled:!0,level:i,pick:{name:"Paradise Dreamland",kind:"culture",x:-15393.5,z:18651,w:31,d:45,h:16}})}if(!r.length)return;let u=new Set;for(let c of r){let[f,l,d,p,[h],,v=[]]=c,m=e.places[f];if(s.some(w=>w.upgrade&&w.contains(c[5][0],c[5][1]))){d>=0&&u.add(d);continue}let g=Ei[m[0]]?20:0;l==="aeon"&&(m[0]="AEON Mall BSD City"),m[5]=Math.max(m[5],m[0]==="Margo City"?46:p+6+g),d>=0&&u.add(d);for(let w of v)u.add(w);let x=new sa,b=new ne;for(let w=0;w<h.length;w+=2)x.expandByPoint(b.set(h[w],0,h[w+1]));x.max.y=m[0]==="Margo City"?46:p+5+g,t.add(n,x.expandByScalar(l==="walk"||m[0]==="Margo City"?24:10),w=>a5(c,w===2,m[0]),{scaled:!0,level:i,pick:{name:m[0],kind:m[3],ring:h,h:p}})}e.blocks=e.blocks.filter((c,f)=>!u.has(Math.floor(f/6))),e.count=e.blocks.length/6}function ul(e,o=!1){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},r={},i=e[0].morphTargetsRelative,u=new Ae;u.morphTargetsRelative=i;let c=0;for(let f=0;f<e.length;++f){let l=e[f],d=0,p=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in l.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(l.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(i!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in l.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(l.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(l.morphAttributes[h]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(o){let h;if(t)h=l.index.count;else if(l.attributes.position!==void 0)h=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,h,f),c+=h}}if(t){let f=0,l=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let h=0;h<p.count;++h)l.push(p.getX(h)+f);f+=e[d].attributes.position.count}u.setIndex(l)}for(let f in a){let l=fl(a[f]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,l)}for(let f in r){let l=r[f][0].length;if(l!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let d=0;d<l;++d){let p=[];for(let v=0;v<r[f].length;++v)p.push(r[f][v][d]);let h=fl(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(h)}}}return u}function fl(e){let o,t,n,s=-1,a=0;for(let c=0;c<e.length;++c){let f=e[c];if(o===void 0&&(o=f.array.constructor),o!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=f.count*t}let r=new o(a),i=new bt(r,t,n),u=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let l=u/t;for(let d=0,p=f.count;d<p;d++)for(let h=0;h<t;h++){let v=f.getComponent(d,h);i.setComponent(d+l,h,v)}}else r.set(f.array,u);u+=f.count*t}return s!==void 0&&(i.gpuType=s),i}function dl(e,o=Math.PI/3){let t=e.index?e.toNonIndexed():e,n=t.attributes.position,s=n.count,a;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)a=n.array;else{a=new Float64Array(s*3);for(let w=0;w<s;w++)a[3*w+0]=n.getX(w),a[3*w+1]=n.getY(w),a[3*w+2]=n.getZ(w)}let r=Math.cos(o),i=(1+1e-10)*100,u=s/3,c=new Float64Array(u*3);for(let w=0;w<u;w++){let y=9*w,E=a[y+0],R=a[y+1],P=a[y+2],S=a[y+3],A=a[y+4],T=a[y+5],M=a[y+6],H=a[y+7],z=a[y+8],_=M-S,C=H-A,k=z-T,F=E-S,O=R-A,Z=P-T,W=C*Z-k*O,G=k*F-_*Z,xe=_*O-C*F,K=1/(Math.sqrt(W*W+G*G+xe*xe)||1);c[3*w+0]=W*K,c[3*w+1]=G*K,c[3*w+2]=xe*K}let f=new Int32Array(s),l=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let p=d-1,h=new Int32Array(d),v=0;for(let w=0;w<s;w++){let y=3*w,E=Math.trunc(a[y+0]*i),R=Math.trunc(a[y+1]*i),P=Math.trunc(a[y+2]*i),S=(Math.imul(E,73856093)^Math.imul(R,19349663)^Math.imul(P,83492791))&p;for(;;){let A=h[S];if(A===0){let M=3*v;l[M+0]=E,l[M+1]=R,l[M+2]=P,h[S]=v+1,f[w]=v++;break}let T=3*(A-1);if(l[T+0]===E&&l[T+1]===R&&l[T+2]===P){f[w]=A-1;break}S=S+1&p}}let m=new Int32Array(v+1);for(let w=0;w<s;w++)m[f[w]+1]++;for(let w=0;w<v;w++)m[w+1]+=m[w];let g=new Int32Array(s),x=m.slice(0,v);for(let w=0;w<u;w++){let y=3*w;g[x[f[y+0]]++]=w,g[x[f[y+1]]++]=w,g[x[f[y+2]]++]=w}let b=new Float32Array(s*3);for(let w=0;w<u;w++){let y=3*w,E=c[y+0],R=c[y+1],P=c[y+2];for(let S=0;S<3;S++){let A=y+S,T=f[A],M=0,H=0,z=0;for(let C=m[T],k=m[T+1];C<k;C++){let F=3*g[C],O=c[F+0],Z=c[F+1],W=c[F+2];E*O+R*Z+P*W>r&&(M+=O,H+=Z,z+=W)}let _=1/(Math.sqrt(M*M+H*H+z*z)||1);b[3*A+0]=M*_,b[3*A+1]=H*_,b[3*A+2]=z*_}}return t.setAttribute("normal",new bt(b,3,!1)),t}function pl(e){let o=Math.floor((e%86400+86400)%86400/60);return String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0")}function c5(e,o){let t=new Date(e+252e5),n=t.toISOString().slice(0,10).replaceAll("-","");return{weekday:t.getUTCDay(),holiday:o.includes(n)}}function l6({weekday:e,holiday:o},t){return e===0&&t>=330&&t<600?"cfd":o||e===0||e===6?"weekend":e===5?"friday":"work"}function f6(e,o,t,n=Date.now()){return!o&&e!=="today"?e==="cfd"?["weekend","weekend"]:["weekday","weekday"]:[0,1].map(s=>{let{weekday:a,holiday:r}=c5(n-s*86400*1e3,t);return a%6===0||r?"weekend":"weekday"})}function l5(e){let o=[];for(let t=1;t<e.length;t+=3){let n=e[0]+e[t+1];o.push([e[t],n,n+e[t+2]])}return o}function u6(e,o,t){let n=[];for(let[s,a,r,i]of o.trips){let h=function(v){let m={route:e,path:o,id:s,day:a,calls:c,dir:d,direction:p,shift:v,service:i,start:f.arrive+v,end:l.depart+v,from:f.name,to:l.name};n.push(m)},u=o.relative?l5(r):r,c=u.map(([v,m,g],x)=>{let[b,w]=o.calls[v],y=m;return x&&x<u.length-1&&m===g&&(m-=Math.min(18,(m-u[x-1][2])*.1)),{index:v,at:w,name:t[b].name,scheduledArrival:y,arrive:m,depart:g}}),f=c[0],l=c.at(-1),d=l.at>f.at?1:-1,p=e.mode==="tj"||e.mode==="bus"?e.paths.indexOf(o):+(d<0);if(o.frequencies)for(let[v,m,g]of o.frequencies)for(let x=v;x<m;x+=g)h(x-f.depart);else h(0)}return n}function d6(e){for(let o of e){if(!o.service||o.service.startsWith("CL ")||!o.to.startsWith("Surabaya"))continue;let t=3600;for(let n of e){if(n.service!==o.service||n.from!==o.to||n.to===o.from)continue;let s=((n.start-o.end)%86400+86400)%86400;s<t&&(t=s,o.next=n)}}for(let{end:o,next:t}of e)t&&(t.start-=((t.start-o)%86400+86400)%86400)}function p6(e){let o=Array.from({length:96},()=>[]);for(let t of e)for(let n of t.runs)for(let s=Math.floor(n.start/900);s<=Math.floor(n.end/900);s++)o[(s+96)%96].push({run:n,offset:Math.floor(s/96)*86400});return(t,n,s)=>{for(let{run:a,offset:r}of o[Math.floor(t/900)]){if(a.day!=="daily"&&a.day!==n[r>0?1:0])continue;let i=t+r;i>=a.start&&i<=a.end&&s(a,i)}}}function h6(e,o,t={}){let n=o-e.shift,s=e.calls;for(let a=0;a<s.length;a++){let r=s[a];if(!(n>r.depart&&a<s.length-1)){if(t.call=r,!a||n>=r.arrive)t.distance=r.at,t.speed=0,t.stopped=!0;else{let i=s[a-1],u=r.arrive-i.depart,c=(n-i.depart)/u,f=Math.min(.15,20/u),l=c<f?c*c/(2*f):c>1-f?1-f-(1-c)**2/(2*f):c-f/2,d=r.at-i.at;t.distance=i.at+d*l/(1-f),t.speed=3.6*Math.abs(d)/u/(1-f)*Math.min(1,c/f,(1-c)/f),t.stopped=!1}return t}}}function or(e){switch(e.route.mode){case"bus":return e.route.name;case"tj":return"TJ "+e.route.routeId;case"krl":return"KRL "+e.id.slice(4);case"mrt":return"MRT";case"whoosh":return"Whoosh "+e.id;case"kai":return(e.service||"KA")+" "+e.id;case"lrt":return e.route.id==="lrt:jakarta"?"LRT Jakarta":"LRT Jabodebek"}}var hl={office:["Perkantoran","#8dd8ff"],station:["Stasiun","#ffd478"],busway:["Halte bus","#76def5"],mall:["Mal","#ffadcb"],food:["Restoran dan kafe","#ff9f6b"],fuel:["SPBU dan SPBG","#ff6b6b"],apartments:["Apartemen dan rusun","#cfb7ff"],market:["Pasar","#ffbc83"],hotel:["Hotel","#a3eeee"],park:["Taman","#a3ed98"],culture:["Wisata dan budaya","#f8e6a1"],health:["Rumah sakit","#ff8d87"],campus:["Kampus","#aabbff"],transit:["Terminal dan dermaga","#ffc166"],landmark:["Kawasan dan ikon","#d6ef57"]};async function y6(){let e=await fetch(ca("data/places.bin.gz"));if(!e.ok)throw Error("Gagal memuat lokasi Jabodetabek");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json()}function Xs(e){let o=new Map;for(let t of e){let n=Math.floor(t.x/600)+","+Math.floor(t.z/600);o.has(n)||o.set(n,{box:new sa,items:[]});let s=o.get(n);s.items.push(t),s.box.expandByPoint(t)}return[...o.values()]}var f5={"PGN Pusat":"office","Gedung DPR/MPR":"office","Stasiun Gambir":"station","Pasar Tanah Abang":"market","Pasar Senen":"market","Lapangan Banteng":"park","Taman Suropati \xB7 Menteng":"park","Gelora Bung Karno":"culture","Taman Mini":"culture",Ragunan:"culture",Monas:"culture"},u5=new Set(["Masjid Istiqlal","Katedral Jakarta","Bundaran HI"]),d5=new Set(["Jakarta","Kota Bogor","Kota Tangerang","Serpong","Depok","Kota Bekasi","Cibinong","Cikarang","Rangkasbitung","Pulau Pramuka","Pulau Sebira"]);function p5(e,o,t){let n=[],s=new ne,a=document.getElementById("releaseCamera");a.onclick=()=>o.track(null);let r=i=>i.replace(/ (Bank Syariah Indonesia|Bank Jakarta|Summarecon Mall|Headquarters|Indomaret|Mastercard|BCA|TUKU|VISA)$/,"");return(i,u,c)=>{let f=_s.w,l=_s.h,{mode:d,tracked:p}=o.state,h=[],v=[];if(u&&i.height<(d?6500:1700))for(let m of o.markers){if(!d&&c&&c!==(m.cars?"station":"busway"))continue;s.set(m.x,m.y,m.z).applyMatrix4(i.previous);let g=Math.round((1+s.x)*f/2),x=Math.round((1-s.y)*l/2);if(Math.abs(s.z)>1||g<12||g>f-12||x<92||x>l-(f<=980?142:96))continue;let b=Math.min(f-16,302),w=Math.max(8,Math.min(f-8-b,g-b/2));x<(d?173:134)&&(w<320||w+b>f-180)||h.push({run:m,x:g,y:x,left:w,width:b,score:m===p?-1:s.x**2+s.y**2})}h.sort((m,g)=>m.score-g.score);for(let m of h){if(v.some(z=>z.left<m.left+m.width+8&&m.left<z.left+z.width+8&&Math.abs(z.y-m.y)<72))continue;let{run:g,x,y:b,left:w,width:y}=m,E=v.length;if(v.push(m),!n[E]){let z=document.createElement("div");z.className="vehicle-label",z.innerHTML='<div><b></b><span></span></div><div><time></time><span></span><strong></strong></div><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/></svg><span></span></button>',z.lastChild.onclick=()=>{z.run===o.state.tracked?o.track(null):o.follow(z.run)},e.append(z),n.push(z)}let R=n.findIndex((z,_)=>_>=E&&z.run===g);R>E&&([n[E],n[R]]=[n[R],n[E]]);let P=n[E],[S,A,T]=P.children;P.hidden=!1,P.style.width=y+"px",P.style.transform="translate("+w+"px,"+(b-66)+"px)",P.style.setProperty("--pin",x-w+"px");let M=g===p;(P.run!==g||P.following!==M)&&(P.following=M,P.classList.toggle("following",M),T.lastChild.textContent=M?"Lepas":"Ikuti",T.setAttribute("aria-label",T.lastChild.textContent+" "+or(g)+" ke "+g.to),P.run=g,P.dataset.tripId=g.id,P.dataset.routeId=g.route.id,P.style.setProperty("--route",g.route.color),S.firstChild.textContent=or(g),S.lastChild.textContent=r(g.from)+" \u2192 "+r(g.to));let H=Math.round(g.speed)+" km/jam";if(A.lastChild.textContent!==H&&(A.lastChild.textContent=H),P.call!==g.call||P.stopped!==g.stopped){P.call=g.call,P.stopped=g.stopped;let z=g.stopped?g.call.depart:g.call.scheduledArrival;A.firstChild.textContent=(g.cars?"":"\u2248 ")+pl(z+g.shift),A.children[1].textContent=(g.stopped?"Di ":"\u2192 ")+r(g.call.name)}if(v.length>=(d?12:5))break}for(let m=v.length;m<n.length;m++)n[m].hidden=!0;a.hidden=!p||v.some(m=>m.run===p),!a.hidden&&a.run!==p&&(a.run=p,a.firstElementChild.textContent=or(p)||"KA jarak jauh");for(let[m,g]of t)g.hidden=v.some(x=>Math.abs(x.left+x.width/2-m.left)<(x.width+m.width)/2+5&&m.top>x.y-71&&m.top<x.y+24)}}function w6(e,o,t,n,s,a){for(let[g,[x]]of Object.entries(hl))n.add(new Option(x,g));let r=e.filter(([g])=>g!=="Stasiun Gambir").map(([g,x,b])=>({name:g,x:x.x,y:x.y,z:x.z,d:b,kind:f5[g]||"landmark",rank:0}));r.push(...a.labels);let i=new Set(Xs(r));function u(g){let x=Xs(g.filter(([b,,,w])=>w!=="station"||b==="Stasiun Jakarta Gudang").map(([b,w,y,E,R,P])=>({name:b,x:w,y:P,z:y,kind:E,rank:R})));for(let b of x)i.add(b);return()=>{for(let b of x)i.delete(b)}}u(o);let c=g=>{for(let x of Xs(g))i.add(x)},f=document.createElement("canvas").getContext("2d");f.font="600 11px system-ui";let l=new Map,d=p5(t,a,l),p=new ne,h=null;function v(g,x,b,w){let y=n.value,E=_s.w,R=_s.h,P=a.state.mode||a.state.route,S=w?[...w.active].filter(C=>C.kind==="laga"||C.kind==="konser"):[],A=[b,y,E,R,a.state.revision,S.map(C=>C.id)].join("/");if(!x&&A===h)return d(g,b,y);h=A;let T=[],M=g.height*Math.min(1,780/R),H=M<420?4:M<1250?3:M<2400?2:M<5500?1:0;if(b){for(let C of i)if(!(!g.tall.intersectsBox(C.box)&&!g.world.intersectsBox(C.box)))for(let k of C.items){if(!k.stop&&S.some(W=>Math.hypot(k.x-W.x,k.z-W.z)<150))continue;if(P){if(!k.stop||!k.stop.routes.some(a.active))continue}else if(!y&&k.stop&&g.height<60||(y?k.kind!==y:k.rank>H)||!y&&g.height>4e4&&!d5.has(k.name)||g.height<=4e4&&k.name==="Jakarta")continue;if(p.set(k.x,k.y*(k.stop?1:g.scale)+Tc(k.x,k.z),k.z).applyMatrix4(g.previous),Math.abs(p.z)>1||Math.abs(p.x)>1||Math.abs(p.y)>1)continue;let F=(p.x+1)*E/2,O=(1-p.y)*R/2;k.width??(k.width=Math.min(202,Math.ceil(f.measureText(k.name).width)+30));let Z=k.width/2+5;F<Z||F>E-Z||O<28||O>R-15||O<(P?128:88)&&(F-Z<315||F+Z>E-195)||O>R-(E<=980?165:113)&&Math.abs(F-E/2)<Z+(E<=980?205:395)||O>R-(E<=980?295:205)&&(F-Z<180||F+Z>E-78)||(k.left=F,k.top=O,k.score=k.rank*3+p.x**2+p.y**2,T.push(k))}}T.sort((C,k)=>C.score-k.score);let z=[],_=Math.min(36,Math.max(8,Math.floor(E*R/39e3)));for(let C of T){if(z.some(F=>Math.abs(F.left-C.left)<(F.width+C.width)/2+9&&Math.abs(F.top-C.top)<31))continue;z.push(C);let k=l.get(C);if(!k){k=document.createElement("button"),k.className="tag",C.stop&&(k.dataset.stopId=C.stop.id);let F=document.createElement("span");F.textContent=C.name,k.append(F);let[O,Z]=hl[C.kind];k.title=O+" \xB7 "+C.name,k.style.setProperty("--dot",C.stop?.routes[0].color||Z),k.onclick=()=>s(C),l.set(C,k),t.append(k)}if(k.style.transform="translate(-50%,-100%) translate("+Math.round(C.left)+"px,"+Math.round(C.top)+"px)",z.length>=_)break}for(let[C,k]of l)z.includes(C)||(k.remove(),l.delete(C));d(g,b,y)}function m(g,x,b,w,y=!1){let E=null,R=1/0;for(let P of i){let{min:S,max:A}=P.box;if(!(x<S.x-400||x>A.x+400||b<S.z-400||b>A.z+400))for(let T of P.items){if(!y&&T.d&&!T.stop&&T.kind==="landmark"&&!u5.has(T.name))continue;let M=Math.hypot(T.x-x,T.z-b),H=g(T.x,T.z)?T.rank-1e3+M/1e3:M<w?M:1/0;H<R&&(R=H,E=T)}}return E}return Object.assign(v,{addPlaces:u,addStops:c,at:m})}var Te=0,ot=1,ue=2,Je=3,de=4,Hn=5,Ge=6,jt=7,Ni=8,M0=9,Me=10,ut=11,Lo=12,E0=13,ma=14,Qa=15,yl=16,Sn=17,xa=18,es=19,wl=20,os=21,A0=22,A6=Object.freeze(["pelvis","spine","chest","neck","head","clavicle_L","upperArm_L","forearm_L","hand_L","clavicle_R","upperArm_R","forearm_R","hand_R","thigh_L","shin_L","foot_L","toe_L","thigh_R","shin_R","foot_R","toe_R","backpack"]),h5=new Int8Array([-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19,2]),Mo=new Float32Array([0,.92,0,0,1.07,0,0,1.27,0,0,1.46,0,.004,1.56,0,0,1.415,-.075,0,1.405,-.195,0,1.15,-.21,0,.9,-.21,0,1.415,.075,0,1.405,.195,0,1.15,.21,0,.9,.21,0,.9,-.095,0,.48,-.095,0,.085,-.095,.115,.024,-.095,0,.9,.095,0,.48,.095,0,.085,.095,.115,.024,.095,-.145,1.22,0]),sr=0,Jo=1,ho=2,Hi=3,ml=4,m5=5,$s=6,Ci=7,x5=8,zi=9,rr=10,El=11,To=12,M6=Object.freeze(["idle","walk","jog","sprint","turn_L","turn_R","stair_up","stair_dn","sit","stumble","duck_cover","fall_prone"]);var At=1,Oi=2,pe=3,ke=4,v5=5,Qs=6,Be=7,qe=8,ir=8,g5=To+ir,zn=0,Za=1,xl=2,U0=3,kn=4,vl=5,ki=6,ts=7,gl=8,No=9,Bi=10,Ro=11,nr=12,st=13,Ht=14,ns=15,an=16,as=17,bl=Object.freeze([{id:0,key:"office",label:"Office Worker",baseArch:1,scaleX:1,scaleY:1.01,scaleZ:.98,speedMul:1.02,prop:"briefcase",colors:["#f3f4f6","#dbeafe","#e2e8f0","#7c4a2d","#1e3a5f","#4b5563"]},{id:1,key:"executive",label:"Executive",baseArch:1,scaleX:1.04,scaleY:1.05,scaleZ:1.04,speedMul:1,prop:"briefcase",colors:["#182234","#262b33","#1f2937","#2c2520"]},{id:2,key:"ojol",label:"Ojol Driver",baseArch:7,scaleX:1.02,scaleY:1,scaleZ:1.02,speedMul:1.14,prop:"gofood_bag",colors:["#00aa13","#009e3d","#0b7a2c"]},{id:3,key:"pkl",label:"PKL Vendor",baseArch:7,scaleX:1.02,scaleY:.98,scaleZ:1.04,speedMul:.92,prop:"tray",colors:["#b91c1c","#d97706","#1d4ed8","#374151","#0f766e"]},{id:4,key:"satpam",label:"Satpam Security",baseArch:8,scaleX:1.06,scaleY:1.04,scaleZ:1.06,speedMul:.95,prop:"none",colors:["#f1efe6","#e6dfc8","#d7e3f4"]},{id:5,key:"courier",label:"Courier",baseArch:7,scaleX:1,scaleY:1,scaleZ:1,speedMul:1.16,prop:"parcel",colors:["#ea580c","#dc2626","#1d4ed8","#f59e0b"]},{id:6,key:"waiter",label:"Waiter / Barista",baseArch:8,scaleX:.96,scaleY:.99,scaleZ:.95,speedMul:1.06,prop:"tray",colors:["#b91c1c","#14532d","#1f2937","#f8fafc"]},{id:7,key:"student",label:"Student",baseArch:2,scaleX:.91,scaleY:.93,scaleZ:.9,speedMul:1.08,prop:"none",colors:["#f8fafc","#f1f5f9"]},{id:8,key:"cleaner",label:"Cleaning Service",baseArch:8,scaleX:.98,scaleY:.97,scaleZ:.98,speedMul:.92,prop:"broom",colors:["#0284c7","#0d9488","#2563eb"]},{id:9,key:"construction",label:"Construction Worker",baseArch:8,scaleX:1.06,scaleY:1.02,scaleZ:1.06,speedMul:.96,prop:"parcel",colors:["#facc15","#f97316","#84cc16"]},{id:10,key:"parking",label:"Parking Attendant",baseArch:8,scaleX:1.02,scaleY:.99,scaleZ:1.02,speedMul:.94,prop:"none",colors:["#f97316","#eab308","#22c55e"]},{id:11,key:"jogger",label:"Jogger",baseArch:5,scaleX:.96,scaleY:1.02,scaleZ:.95,speedMul:1.45,prop:"none",colors:["#ef4444","#2563eb","#10b981","#f59e0b","#06b6d4","#ec4899"]},{id:12,key:"cyclist",label:"Cyclist",baseArch:5,scaleX:.98,scaleY:1.02,scaleZ:.97,speedMul:1.25,prop:"none",colors:["#eab308","#ef4444","#0ea5e9","#10b981"]},{id:13,key:"resident",label:"Resident",baseArch:4,scaleX:1,scaleY:.99,scaleZ:1.01,speedMul:.96,prop:"shopping",colors:["#9f1239","#0f766e","#b45309","#4338ca","#e5e7eb","#d97706"]},{id:14,key:"child",label:"Child / Youth",baseArch:4,scaleX:.78,scaleY:.74,scaleZ:.78,speedMul:1.08,prop:"none",colors:["#f43f5e","#38bdf8","#fbbf24","#34d399","#a78bfa"]},{id:15,key:"elder",label:"Senior Resident",baseArch:4,scaleX:.95,scaleY:.91,scaleZ:.97,speedMul:.74,prop:"none",colors:["#e7e5e4","#d6cfc2","#78350f","#475569","#57534e"]},{id:16,key:"tourist",label:"Tourist / Guest",baseArch:3,scaleX:1.03,scaleY:1.05,scaleZ:1.01,speedMul:.92,prop:"suitcase",colors:["#f97316","#06b6d4","#f43f5e","#facc15","#ffffff"]},{id:17,key:"musician",label:"Street Musician",baseArch:6,scaleX:.98,scaleY:1,scaleZ:.98,speedMul:.9,prop:"guitar",colors:["#334155","#7f1d1d","#1e293b","#713f12"]}]);var pa=256,Zs=128,Cn=32,Al=24,Ii=120,nn=new Float32Array([0,1.36,1.92,2.6,.5,.5,.96,.96,0,.8,0,0]),T6=new Float32Array([3.2,1.05,.74,.58,.76,.76,.96,.92,4,.82,1.45,.8]),b5=new Uint8Array([1,1,1,1,1,1,1,1,1,1,1,0]),R6=new Float32Array([1,2.8,3,.92,2.2,1.15,3.2,2.4,2]),Pn=new Float32Array([1,.5,.36,.28,.5,.5,.5,.5,1,.48,1,1]);var ar=Math.PI*2,ha=.42,$a=.395,va=.085;function Bn(e,o,t){return e<o?o:e>t?t:e}function Js(e,o,t){let n=Bn((e-o)/(t-o||1e-6),0,1);return n*n*(3-2*n)}function B(e,o=0){let t=Math.imul((e*10007|0)^(o|0),668265261)>>>0;return t^=t>>>15,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,(t>>>0)/4294967296}function y5(e,o,t){let n=e[0],s=e[1],a=e[2],r=e[3],i=o[0],u=o[1],c=o[2],f=o[3];return t[0]=r*i+n*f+s*c-a*u,t[1]=r*u-n*c+s*f+a*i,t[2]=r*c+n*u-s*i+a*f,t[3]=r*f-n*i-s*u-a*c,t}function Ml(e,o,t,n){let s=Math.cos(e*.5),a=Math.sin(e*.5),r=Math.cos(o*.5),i=Math.sin(o*.5),u=Math.cos(t*.5),c=Math.sin(t*.5),f=a*r*u+s*i*c,l=s*i*u-a*r*c,d=s*r*c-a*i*u,p=s*r*u+a*i*c,h=1/(Math.hypot(f,l,d,p)||1);return n[0]=f*h,n[1]=l*h,n[2]=d*h,n[3]=p*h,n}function Li(e,o,t,n,s){let a=e[0],r=e[1],i=e[2],u=e[3],c=2*(r*n-i*t),f=2*(i*o-a*n),l=2*(a*t-r*o);return s[0]=o+u*c+(r*l-i*f),s[1]=t+u*f+(i*c-a*l),s[2]=n+u*l+(a*f-r*c),s}function w5(e,o,t,n,s,a){let r=1/(Math.hypot(e[0],e[1],e[2],e[3])||1),i=e[0]*r,u=e[1]*r,c=e[2]*r,f=e[3]*r;s[0]=i,s[1]=u,s[2]=c,s[3]=f,a[0]=.5*(o*f+t*c-n*u),a[1]=.5*(-o*c+t*f+n*i),a[2]=.5*(o*u-t*i+n*f),a[3]=.5*(-o*i-t*u-n*c)}function Ja(e,o,t,n,s){let a=t-e,r=n-o,i=ha+$a-.002,u=Bn(Math.hypot(a,r),.14,i),c=Math.atan2(a,-r),f=Bn((ha*ha+u*u-$a*$a)/(2*ha*u),-1,1),l=Bn((ha*ha+$a*$a-u*u)/(2*ha*$a),-1,1),d=Math.acos(f),p=Math.acos(l);return s[0]=c+d,s[1]=-(Math.PI-p),s}function Ui(e=!1){let o=[],t=[],n=[],s=[],a=[],r=[],i=[],u=[.64,.46,.34],c=[1,1,1],f=[.15,.15,.18],l=[.09,.07,.06],d=[.16,.2,.27];function p(x,b,w,y,E,R,P,S,A,T,M,H){let z=o.length/3,_=Math.hypot(y,E,R)||1;o.push(x,b,w),t.push(y/_,E/_,R/_),n.push(P[0],P[1],P[2]);let C=T+M||1;return s.push(S,A),a.push(T/C,M/C),r.push(H),z}function h(x,b,w=!0,y=!0){e&&(x=x.filter(Boolean),b=x[0].pCode===9?8:b>=10?6:4);let E=[];for(let P=0;P<x.length;P++){let S=x[P],A=o.length/3;E.push(A);for(let T=0;T<b;T++){let M=T/b*ar,H=Math.cos(M),z=Math.sin(M),_=S.cx+S.rx*H,C=S.cz+S.rz*z,k=S.y+(S.hairline||0)*Math.max(0,H+.15),F=H/Math.max(.02,S.rx),O=z/Math.max(.02,S.rz),Z=S.b0,W=S.b1,G=S.w0,xe=S.w1;S.toe&&_>.09?(W=S.toe,xe=Math.min(1,(_-.09)/.07),G=1-xe):S.shoulderClav&&(W=z>=0?M0:Hn,xe=Math.abs(z)*.36,G=1-xe);let K=(S.ny||0)*Math.hypot(F,O);p(_,k,C,F,K,O,S.rgb,Z,W,G,xe,S.pCode)}}for(let P=0;P<x.length-1;P++){let S=E[P],A=E[P+1],T=x[P+1].y>=x[P].y;for(let M=0;M<b;M++){let H=(M+1)%b,z=S+M,_=S+H,C=A+H,k=A+M;T?i.push(z,k,_,_,k,C):i.push(z,_,k,_,C,k)}}let R=x[x.length-1].y>=x[0].y;if(w){let P=x[0],S=R?-1:1,A=p(P.cx,P.y,P.cz,0,S,0,P.rgb,P.b0,P.b1,P.w0,P.w1,P.pCode),T=E[0];for(let M=0;M<b;M++){let H=(M+1)%b;R?i.push(A,T+M,T+H):i.push(A,T+H,T+M)}}if(y){let P=x.length-1,S=x[P],A=R?1:-1,T=p(S.cx,S.y,S.cz,0,A,0,S.rgb,S.b0,S.b1,S.w0,S.w1,S.pCode),M=E[P];for(let H=0;H<b;H++){let z=(H+1)%b;R?i.push(T,M+z,M+H):i.push(T,M+H,M+z)}}}function v(x,b,w,y,E,R=0,P=0,S=0,A=y,T=0){let M=E===0?u:E===3?l:c;return{y:x,rx:b,rz:w,b0:y,pCode:E,cx:R,cz:P,ny:S,b1:A,w1:T,w0:1-T,rgb:M}}h([v(.805,.09,.137,Te,2,-.012,0,-.65),v(.888,.12,.166,Te,2,-.009),v(.97,.103,.144,Te,2,0,0,.3,ot,.26)],12),h([v(.904,.132,.181,Te,1,0,0,-.15,ot,.16),!e&&v(1.06,.111,.148,ot,1),v(1.26,.125,.177,ue,1,.005,0,-.08,ot,.12),{...v(1.385,.108,.203,ue,1,0,0,.24),shoulderClav:!0},{...v(1.44,.085,.166,ue,1,0,0,.94),shoulderClav:!0},v(1.475,.068,.078,ue,1,0,0,1.6,Je,.45)],12),h([v(1.44,.064,.067,Je,0,0,0,.35,ue,.45),v(1.56,.057,.057,Je,0,.004,0,0,de,.42)],8);let m=(x,b,w,y,E)=>v(x,b,w,de,0,y,0,E);h([m(1.522,.047,.043,.033,-1.4),m(1.558,.083,.076,.016,-.55),m(1.616,.103,.091,.006,-.12),m(1.68,.101,.092,.004,.12),m(1.722,.074,.071,.002,.86)],16),e||h([m(1.592,.009,.01,.102,-.8),m(1.603,.014,.014,.109,-.1),m(1.632,.006,.006,.104,.5)],6),h([{...v(1.564,.095,.091,de,3,-.009,0,-.45),hairline:.104},{...v(1.635,.113,.102,de,3,-.004),hairline:.056},v(1.711,.101,.093,de,3,-.003,0,.6),v(1.753,.061,.061,de,3,-.009,0,1.5),v(1.764,.022,.024,de,3,-.014,0,3)],16,!1);for(let[x,b,w,y,E,R,P,S]of[[-1,Ge,jt,Ni,E0,ma,Qa,yl],[1,Me,ut,Lo,Sn,xa,es,wl]]){e||h([v(1.582,.013,.01,de,0,.003,x*.089,-.7),v(1.608,.02,.015,de,0,.003,x*.09),v(1.628,.013,.01,de,0,.002,x*.089,.7)],6);let A=x*.213;h([v(.895,.035,.031,w,1.25,0,A,0,y,.4),!e&&v(1.068,.049,.044,w,1.25,0,A),!e&&v(1.112,.046,.044,w,1.25,0,A,0,b,.1),v(1.15,.046,.046,w,1.25,0,A,0,b,.5),!e&&v(1.194,.051,.048,b,1.25,0,x*.208,0,w,.1),!e&&v(1.243,.056,.052,b,1.25,0,x*.206),v(1.367,.069,.065,b,1.25,0,x*.194,.05),v(1.42,.057,.057,b,1.25,0,x*.183,.68,ue,.26),v(1.445,.032,.035,b,1.25,0,x*.164,1.6,ue,.55)],8),h([v(.763,.023,.016,y,0,.005,A,-1),v(.835,.043,.029,y,0,.003,A),v(.917,.031,.027,y,0,0,A,0,w,.6)],8),e||h([v(.812,.01,.011,y,0,.043,A*.95,-.8),v(.853,.017,.016,y,0,.034,A*.95,.3),v(.88,.01,.01,y,0,.018,A*.97,.7)],6);let T=x*.095;h([v(.073,.05,.046,R,2,0,T,0,P,.24),!e&&v(.305,.065,.056,R,2,-.01,T),!e&&v(.428,.059,.055,R,2,-.002,T,0,E,.09),v(.48,.061,.058,R,2,0,T,0,E,.5),!e&&v(.535,.065,.061,E,2,.001,T,0,R,.1),!e&&v(.625,.074,.069,E,2,.002,T),v(.802,.095,.08,E,2,-.006,x*.087,0,Te,.08),v(.918,.081,.069,E,2,-.005,x*.072,.45,Te,.84)],8);let M=(H,z,_,C,k)=>({...v(H,z,_,P,0,C,T,k),rgb:f,toe:S});h([M(0,.134,.057,.065,-.2),M(.039,.136,.06,.065,.1),!e&&M(.067,.119,.057,.054,.75),M(.112,.066,.052,.001,.45)],12)}h([{y:1.035,cx:-.16,cz:0,rx:.072,rz:.118,rgb:d,b0:os,b1:ue,w0:.9,w1:.1,pCode:4,ny:-.35},{y:1.205,cx:-.175,cz:0,rx:.084,rz:.13,rgb:d,b0:os,b1:ue,w0:.92,w1:.08,pCode:4},{y:1.385,cx:-.15,cz:0,rx:.068,rz:.112,rgb:d,b0:os,b1:ue,w0:.88,w1:.12,pCode:4,ny:.35}],6,!0,!0),h([{y:1.355,cx:-.105,cz:0,rx:.044,rz:.078,rgb:l,b0:ue,b1:Je,w0:.55,w1:.45,pCode:5,ny:-.45},{y:1.48,cx:-.095,cz:0,rx:.064,rz:.098,rgb:l,b0:Je,b1:de,w0:.5,w1:.5,pCode:5},{y:1.61,cx:-.072,cz:0,rx:.074,rz:.102,rgb:l,b0:de,b1:Je,w0:.92,w1:.08,pCode:5,ny:.25}],6,!0,!0),h([{y:1.285,cx:.008,cz:0,rx:.144,rz:.212,rgb:c,b0:ue,b1:Je,w0:.86,w1:.14,pCode:6,ny:-.3,shoulderClav:!0},{y:1.415,cx:.004,cz:0,rx:.131,rz:.193,rgb:c,b0:Je,b1:ue,w0:.52,w1:.48,pCode:6},{y:1.528,cx:-.008,cz:0,rx:.094,rz:.104,rgb:c,b0:de,b1:Je,w0:.72,w1:.28,pCode:6},{y:1.615,cx:-.016,cz:0,rx:.098,rz:.102,rgb:c,b0:de,b1:Je,w0:.96,w1:.04,pCode:6,ny:.25}],12,!0,!0),h([{y:1.678,cx:.08,cz:0,rx:.072,rz:.084,rgb:c,b0:de,b1:de,w0:1,w1:0,pCode:7,ny:-.75},{y:1.696,cx:.076,cz:0,rx:.074,rz:.086,rgb:c,b0:de,b1:de,w0:1,w1:0,pCode:7,ny:.8}],6,!0,!0),h([{y:1.385,cx:-.082,cz:0,rx:.088,rz:.148,rgb:c,b0:ue,b1:Je,w0:.82,w1:.18,pCode:8,ny:-.35},{y:1.465,cx:-.068,cz:0,rx:.096,rz:.146,rgb:c,b0:ue,b1:Je,w0:.6,w1:.4,pCode:8,ny:.15},{y:1.525,cx:-.048,cz:0,rx:.082,rz:.112,rgb:c,b0:Je,b1:ue,w0:.65,w1:.35,pCode:8,ny:.65}],8,!0,!0),h([v(.22,.153,.213,Te,9),!e&&v(.415,.144,.21,Te,9),v(.48,.141,.208,Te,9),!e&&v(.555,.141,.205,Te,9),v(.775,.146,.203,Te,9),v(.875,.143,.194,Te,9,-.006),v(.963,.109,.146,Te,9)],12,!1,!1);let g=new Ae;return g.setAttribute("position",new bt(new Float32Array(o),3)),g.setAttribute("normal",new bt(new Float32Array(t),3)),g.setAttribute("color",new bt(new Float32Array(n),3)),g.setAttribute("aSkinIdx",new bt(new Float32Array(s),2)),g.setAttribute("aSkinWgt",new bt(new Float32Array(a),2)),g.setAttribute("aPaint",new bt(new Float32Array(r),1)),g.setIndex(new bt(new Uint16Array(i),1)),g.computeBoundingSphere(),g}function cr(){return Ui(!0)}function Tl(e,o=null){let t=new Ve(1,1);t.rotateX(-Math.PI*.5);let n=64,s=new Uint8Array(n*n*4);for(let u=0;u<n;u++)for(let c=0;c<n;c++){let f=(c+.5)/n*2-1,l=(u+.5)/n*2-1,d=f*f+l*l,p=d>=1?0:Math.pow(1-d,1.85),h=(u*n+c)*4;s[h]=10,s[h+1]=14,s[h+2]=22,s[h+3]=Math.round(p*175)}let a=new uo(s,n,n,gn);a.minFilter=Bo,a.magFilter=Bo,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=Fs,a.needsUpdate=!0;let r=new wo({map:a,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:o}),i=new St(t,r,e);return i.name="pedContactShadows",i.instanceMatrix.setUsage(_o),i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i.renderOrder=2,i.layers.set(1),i.count=0,{mesh:i,mat:r,geo:t,tex:a,dispose(){t.dispose(),r.dispose(),a.dispose()}}}function E5(e){let o=e>>>0^2654435769;return o=Math.imul(o^o>>>16,2246822507)>>>0,o=Math.imul(o^o>>>13,3266489909)>>>0,(o^o>>>16)>>>0&16777215}function Rl(e=.45,o=.5,t=0){let n=Bn(Math.round(e*15),0,15),s=Bn(Math.round(o*15),0,15);return(n<<4|s)+Bn(t,0,1)*.99}function A5({styleId:e=0,patternId:o=0,headgearId:t=0,bottomStyle:n=0,sleeveHem:s=0,accMask:a=0,ageBand:r=2,mesoAutoPhase:i=!1}={}){return e&31|(o&7)<<5|(t&7)<<8|(n&7)<<11|(s&7)<<14|(a&7)<<17|(r&3)<<20|(i?1:0)<<22}function _i(e,o,t,n){e=(e%1+1)%1;let s=t<.5?t*(1+o):t+o-t*o,a=2*t-s,r=i=>{let u=i<0?i+1:i>1?i-1:i;return u<1/6?a+(s-a)*6*u:u<1/2?s:u<2/3?a+(s-a)*(2/3-u)*6:a};return n[0]=r(e+1/3),n[1]=r(e),n[2]=r(e-1/3),n}function e1(e,o=0,t=0,n=.4,s=!1,a=!1){let r=E5(e),i=(r&255)/255,u=(r>>>8&255)/255,c=(r>>>16&255)/255,f=B(e,31337),l=B(e,54121),d=t===xl||t===kn||t===ki||t===ts||t===No||t===Bi||t===gl,p=2;t===Ht?p=0:t===ns?p=3:t===ts||i<.2?p=1:i>.88&&!d&&(p=3);let h=p===0?.06+u*.14:p===1?.22+u*.16:p===3?.76+u*.24:.36+u*.4,v=Bn(.18+(c+f)*.42+(p===3?.08:0),.05,.96),m=p===0?.7+f*.15:p===1?.89+f*.12:p===3?.88+f*.1:.91+f*.19,g=(.87+v*.28)*(p===0?.88:1),x=p===0?.82+l*.16:p===3?.7+l*.18:p===1?1.02+l*.18:.92+l*.22,b=0;t===Za?b=l<.72?4:5:t===zn?b=s?l<.56?1:5:l<.34?5:l<.52?4:l<.66?2:l<.78?1:l<.88?7:0:t===ki||t===U0||t===No||t===Bi?b=6:t===Ro||t===nr?b=0:d||(b=s&&l<.34||l<.16?1:l<.36?7:l<.54?2:l<.68?3:l<.8?4:0);let w=u<.48?0:1;t===xl||t===nr?w=5:t===No?w=6:t===kn||t===ki||t===vl||t===Bi?w=4:t===Ro?w=c<.35?4:c<.5?1:0:p===3&&c<.56?w=f<.55?7:3:c<.32?w=2:s&&c<.48||c<.38?w=3:c>.82&&(w=4);let y=f<.32?0:f<.64?1:2;t===ts?y=7:t===Ro||t===nr?y=6:t===an||p===0&&l<.55?y=3:!d&&w===2?y=l<.52?5:l<.78?4:0:!d&&w===1&&f>.62&&t!==Za&&(y=l<.55?4:5);let E=0;w===2||t===Za||t===kn||b===7||b===2?E=0:t===Ro||t===nr||t===an?E=2:E=l<.36?0:l<.64?1:2;let R=t===ts||t===zn||t===vl||t!==Ro&&f>.64?1:0,P=B(e,301)<(p===3?.32:.13)?2:0,S=t===zn||t===Za||t===gl?4:0,A=R|P|S,T=[.7,.7,.7];if(d){let M=bl[t]||bl[0];new _e(M.colors[r%M.colors.length]).toArray(T)}else if(s&&b===1){let M=i<.35?.06+u*.06:i<.6?.58+u*.08:i<.8?.96+u*.06:.38+u*.1;_i(M,.36+c*.34,.26+f*.28,T)}else if(t===zn||t===Za){let M=i<.45?.56+u*.08:i<.75?.08+u*.12:u,H=c<.45?.04+f*.14:.18+f*.28,z=t===Za?.14+l*.2:.46+l*.44;_i(M,H,z,T)}else{let M=.22+c*(.52-n*.14),H=.26+f*.56;_i(i,M,H,T)}return{seed24:r,ageBand:p,ageNorm:h,buildNorm:v,scaleX:g,scaleY:m,scaleZ:g*(.95+l*.1),speedMul:x,rgb:T,traitWord:A5({styleId:t,patternId:b,headgearId:w,bottomStyle:y,sleeveHem:E,accMask:A,ageBand:p,mesoAutoPhase:a})}}var M5=(()=>{let e=new Float32Array(ir*A0),o=(t,n,s)=>{e[t*A0+n]=s};o(0,ot,.15),o(0,ue,.28),o(0,Je,.85),o(0,de,.95),o(0,Hn,.25),o(0,Ge,.38),o(0,jt,.55),o(0,Ni,.6),o(0,M0,.88),o(0,Me,1),o(0,ut,1),o(0,Lo,1),o(1,ot,.1),o(1,ue,.2),o(1,Je,.22),o(1,de,.22),o(1,M0,.9),o(1,Me,1),o(1,ut,1),o(1,Lo,1),o(2,ot,.18),o(2,ue,.32),o(2,Je,.65),o(2,de,.72),o(2,M0,.95),o(2,Me,1),o(2,ut,1),o(2,Lo,1),o(3,ot,.25),o(3,ue,.42),o(3,Je,.8),o(3,de,.88);for(let t=Hn;t<=Lo;t++)o(3,t,.95);o(4,ot,.22),o(4,ue,.36),o(4,Je,.55),o(4,de,.65),o(4,M0,.92),o(4,Me,1),o(4,ut,1),o(4,Lo,1),o(5,ot,.28),o(5,ue,.45),o(5,Je,.78),o(5,de,.85);for(let t=Hn;t<=Lo;t++)o(5,t,.96);o(6,ot,.16),o(6,ue,.3),o(6,Je,.35),o(6,de,.35);for(let t=Hn;t<=Lo;t++)o(6,t,.98);o(7,ot,.24),o(7,ue,.42),o(7,Je,.7),o(7,de,.75);for(let t=Hn;t<=Lo;t++)o(7,t,.96);return e})();function T5(e,o,t,n,s,a){let r=.5*o*t;if(e<=t){let i=e/t,u=r-o*e,c=Math.max(0,1-i*4.5)*.2,f=Math.max(0,(i-.72)/.28),l=va+s*(1-i)+f*f*.035,d=c-f*.34,p=f*.34;a[0]=u,a[1]=l,a[2]=d,a[3]=p}else{let i=(e-t)/(1-t),u=i*i*i*(10+i*(-15+6*i)),c=Math.sin(i*Math.PI),f=Math.max(0,.5-t)*1.35*c*c,l=-r+2*r*u-f,d=1-Js(i,0,.42),p=va+.035*d+n*(c*c*.65+c*.35)+s*u,h=-.34*(1-i)-f+.2*Js(i,.55,.98),v=.34*d;a[0]=l,a[1]=p,a[2]=h,a[3]=v}return a}function R5(e,o,t,n,s,a){t.fill(0),n[0]=0,n[1]=0,n[2]=0;let r=(o%1+1)%1,i=r*ar,u=(c,f,l,d,p,h)=>{let v=t[Te*3+0],m=t[Te*3+1],g=t[Te*3+2],x=[0,0,0,1],b=[0,0,0];Ml(v,m,g,x);let w=Mo[Te*3+1];for(let y=0;y<2;y++){let E=(r+y*.5)%1;T5(E,c,f,l,d,a);let R=y===0?E0:Sn,P=y===0?ma:xa,S=y===0?Qa:es,A=y===0?yl:wl,T=y===0?-1:1,M=Mo[R*3+0]-Mo[Te*3+0],H=Mo[R*3+1]-w,z=Mo[R*3+2]-Mo[Te*3+2];Li(x,M,H,z,b);let _=n[0]+b[0]+p,C=w+n[1]+b[1];Ja(_,C,a[0],a[1],s),t[R*3+0]=-v+h*T,t[R*3+1]=-m,t[R*3+2]=s[0]-g,t[P*3+2]=s[1],t[S*3+2]=a[2]-(s[0]+s[1]),t[A*3+2]=a[3]}};if(e===sr){let c=Math.sin(i),f=Math.sin(i*2);n[1]=-.014+f*.004,n[2]=c*.018,t[Te*3+0]=c*.025,t[ot*3+0]=-c*.022,t[ot*3+2]=-.02+f*.012,t[ue*3+2]=-.015+f*.014,t[Je*3+1]=Math.sin(i)*.08,t[de*3+1]=Math.sin(i+.4)*.14,t[de*3+2]=-.02+Math.sin(i*2)*.02,t[Ge*3+0]=.08,t[Ge*3+2]=.04+Math.sin(i)*.03,t[jt*3+2]=.18+f*.03,t[Me*3+0]=-.08,t[Me*3+2]=.04-Math.sin(i)*.03,t[ut*3+2]=.2-f*.03;let l=Mo[E0*3+1]+n[1];Ja(0,l,.015,va,s),t[E0*3+2]=s[0],t[ma*3+2]=s[1],t[Qa*3+2]=-(s[0]+s[1]),Ja(0,l,-.015,va,s),t[Sn*3+2]=s[0],t[xa*3+2]=s[1],t[es*3+2]=-(s[0]+s[1])}else if(e===Jo){let c=Math.sin(i*2);n[1]=-.076+.055*(.5-.5*Math.cos(i*2)),n[2]=Math.sin(i)*.022;let f=Math.cos(i)*.085;t[Te*3+0]=Math.sin(i)*.04,t[Te*3+1]=f,t[Te*3+2]=-.04,t[ot*3+1]=-f*.85,t[ue*3+1]=-f*.85,t[ue*3+2]=-.035,t[Je*3+1]=f*.65,t[de*3+2]=.045;let l=Math.cos(i);t[Hn*3+1]=-l*.06,t[Ge*3+0]=.06,t[Ge*3+2]=-.33*l-.06,t[jt*3+2]=.2+Math.max(0,-l)*.21,t[M0*3+1]=l*.06,t[Me*3+0]=-.06,t[Me*3+2]=.33*l-.06,t[ut*3+2]=.2+Math.max(0,l)*.21,t[os*3+2]=c*.035,u(nn[Jo],Pn[Jo],.095,0,0,.01)}else if(e===ho){let c=Math.sin(ar*(r*2-Pn[ho]));n[1]=-.075+.056*(.5+.5*c),n[2]=Math.sin(i)*.018;let f=Math.cos(i)*.11;t[Te*3+1]=f,t[Te*3+2]=-.1,t[ot*3+1]=-f*.9,t[ue*3+1]=-f*.9,t[ue*3+2]=-.08,t[de*3+2]=.14;let l=Math.cos(i+.36);t[Ge*3+0]=.1,t[Ge*3+2]=-.63*l-.32,t[jt*3+2]=1.28+Math.max(0,-l)*.25,t[Me*3+0]=-.1,t[Me*3+2]=.63*l-.32,t[ut*3+2]=1.28+Math.max(0,l)*.25,t[os*3+2]=c*.06,u(nn[ho],Pn[ho],.2,0,0,.015)}else if(e===Hi){let c=-Math.cos((r*2-.14)*ar);n[1]=-.088+.055*(.5+.5*c);let f=Math.cos(i)*.15;t[Te*3+1]=f,t[Te*3+2]=-.18,t[ot*3+1]=-f,t[ue*3+1]=-f,t[ue*3+2]=-.14,t[de*3+2]=.24;let l=Math.cos(i);t[Ge*3+0]=.14,t[Ge*3+2]=-1.05*l,t[jt*3+2]=1.48,t[Me*3+0]=-.14,t[Me*3+2]=1.05*l,t[ut*3+2]=1.48,t[os*3+2]=c*.09,u(nn[Hi],Pn[Hi],.29,0,0,.02)}else if(e===ml||e===m5){let c=e===ml?1:-1;n[1]=-.042+.018*Math.abs(Math.sin(i)),t[Te*3+0]=-c*.07,t[Te*3+1]=c*.08*Math.sin(i),t[ot*3+1]=c*.14,t[ue*3+1]=c*.18,t[Je*3+1]=c*.16,t[de*3+1]=c*.22;let f=Math.cos(i);t[Ge*3+0]=.12,t[Ge*3+2]=-.22*f,t[jt*3+2]=.34,t[Me*3+0]=-.12,t[Me*3+2]=.22*f,t[ut*3+2]=.34,u(nn[e],Pn[e],.075,0,0,.03)}else if(e===$s){n[1]=-.085+.032*(.5-.5*Math.cos(i*2)),t[Te*3+1]=Math.cos(i)*.09,t[Te*3+2]=-.14,t[ot*3+2]=-.1,t[ue*3+2]=-.08,t[ue*3+1]=-Math.cos(i)*.1,t[de*3+2]=.22;let c=Math.cos(i);t[Ge*3+0]=.08,t[Ge*3+2]=-.48*c+.12,t[jt*3+2]=.65+Math.max(0,-c)*.35,t[Me*3+0]=-.08,t[Me*3+2]=.48*c+.12,t[ut*3+2]=.65+Math.max(0,c)*.35,u(nn[$s],Pn[$s],.24,.03,0,.015)}else if(e===Ci){n[1]=-.095+.025*(.5-.5*Math.cos(i*2)),t[Te*3+1]=Math.cos(i)*.07,t[Te*3+2]=.05,t[ot*3+2]=.04,t[ue*3+2]=-.02,t[de*3+2]=-.18;let c=Math.cos(i);t[Ge*3+0]=.14,t[Ge*3+2]=-.26*c,t[jt*3+2]=.42,t[Me*3+0]=-.14,t[Me*3+2]=.26*c,t[ut*3+2]=.42,u(nn[Ci],Pn[Ci],.13,0,-.02,.015)}else if(e===x5){let c=Math.sin(i);n[0]=-.06,n[1]=-.365+c*.004,t[Te*3+2]=.06,t[ot*3+2]=-.08+c*.012,t[ue*3+2]=-.04,t[de*3+1]=Math.sin(i)*.18;let f=n[0],l=Mo[E0*3+1]+n[1];Ja(f,l,.34,va,s);for(let[d,p,h]of[[E0,ma,Qa],[Sn,xa,es]])t[d*3+2]=s[0]-t[Te*3+2],t[p*3+2]=s[1],t[h*3+2]=-(s[0]+s[1]);t[Ge*3+0]=.06,t[Ge*3+2]=.34,t[jt*3+2]=.96+c*.03,t[Me*3+0]=-.06,t[Me*3+2]=.34,t[ut*3+2]=.96-c*.03}else if(e===zi){let c=Math.sin(i),f=Math.cos(i*2);n[1]=-.11+.035*Math.abs(c),n[2]=c*.095,t[Te*3+0]=c*.18,t[Te*3+2]=.16+f*.12,t[ot*3+0]=c*.14,t[ot*3+2]=-.22+c*.12,t[ue*3+1]=c*.24,t[de*3+2]=-.18,t[Ge*3+0]=.75+c*.25,t[Ge*3+2]=.55+f*.35,t[jt*3+2]=.55,t[Me*3+0]=-.75+c*.25,t[Me*3+2]=.45-f*.35,t[ut*3+2]=.6,u(nn[zi],Pn[zi],.14,0,-.04,.09)}else if(e===rr){let c=Math.sin(i*3)*.022;n[0]=-.05,n[1]=-.45+c*.35,t[Te*3+2]=-.22,t[ot*3+2]=-.34,t[ue*3+2]=-.3,t[Je*3+2]=-.24,t[de*3+2]=-.22+c,t[Hn*3+0]=-.25,t[Ge*3+0]=.52,t[Ge*3+2]=2.15+c,t[jt*3+0]=-.45,t[jt*3+2]=1.65,t[M0*3+0]=.25,t[Me*3+0]=-.52,t[Me*3+2]=2.15-c,t[ut*3+0]=.45,t[ut*3+2]=1.65;let f=Mo[E0*3+1]+n[1];Ja(-.08,f,.14,va,s),t[E0*3+2]=s[0]-t[Te*3+2],t[ma*3+2]=s[1],t[Qa*3+2]=-(s[0]+s[1]),Ja(-.08,f,-.06,va,s),t[Sn*3+2]=s[0]-t[Te*3+2],t[xa*3+2]=s[1],t[es*3+2]=-(s[0]+s[1])}else if(e===El){let c=Js(o,0,.88),f=Math.sin(Js(o,.72,1)*Math.PI)*.025;n[0]=.24*c,n[1]=-.785*c+f,t[Te*3+2]=-1.53*c,t[Te*3+0]=.14*c,t[ot*3+2]=.04*c,t[ue*3+2]=.03*c,t[de*3+1]=.55*c,t[de*3+2]=.14*c,t[Ge*3+0]=.48*c,t[Ge*3+2]=1.85*c,t[jt*3+2]=.52*c,t[Me*3+0]=-.62*c,t[Me*3+2]=1.25*c,t[ut*3+2]=.78*c,t[E0*3+0]=.08*c,t[E0*3+2]=.08*c,t[ma*3+2]=-.22*c,t[Qa*3+2]=-.45*c,t[Sn*3+0]=-.12*c,t[Sn*3+2]=-.05*c,t[xa*3+2]=-.14*c,t[es*3+2]=-.42*c}else if(e===To+At-1){let c=Math.sin(i*2)*.04;t[ot*3+2]=-.04,t[ue*3+2]=-.04,t[Je*3+2]=-.2,t[de*3+2]=-.26+c*.4,t[M0*3+1]=.12,t[Me*3+0]=.22,t[Me*3+2]=.52,t[ut*3+0]=.18,t[ut*3+2]=1.45+c,t[Lo*3+2]=.18,t[Ge*3+0]=-.14,t[Ge*3+2]=.32,t[jt*3+2]=1.08}else if(e===To+Oi-1){let c=Math.sin(i)*.025;t[ue*3+2]=-.04,t[de*3+2]=-.05,t[M0*3+0]=-.08,t[Me*3+0]=-.06,t[Me*3+2]=.88+c,t[ut*3+2]=1.65-c,t[Lo*3+2]=-.25}else if(e===To+pe-1){let c=Math.sin(i*2);t[ue*3+1]=-.1,t[Je*3+1]=-.15,t[de*3+1]=-.2+c*.05,t[de*3+2]=.08,t[M0*3+0]=-.18,t[Me*3+0]=.22+c*.24,t[Me*3+2]=2.55+c*.14,t[ut*3+0]=c*.2,t[ut*3+2]=.34+c*.14}else if(e===To+ke-1){let c=Math.sin(i*2),f=Math.cos(i*2+.7);t[ue*3+1]=c*.08,t[Je*3+2]=f*.07,t[de*3+1]=c*.16,t[de*3+2]=f*.1,t[Ge*3+0]=.14+c*.08,t[Ge*3+2]=.34+c*.22,t[jt*3+2]=.96+f*.3,t[Me*3+0]=-.14+f*.08,t[Me*3+2]=.38-c*.22,t[ut*3+2]=1.02-f*.3}else if(e===To+v5-1){let c=Math.sin(Js(r,.08,.92)*Math.PI);t[ot*3+2]=-.09*c,t[ue*3+1]=-.12*c,t[ue*3+2]=-.08*c,t[de*3+2]=-.22*c,t[M0*3+1]=.14*c,t[Me*3+0]=-.06,t[Me*3+2]=.95*c+.08,t[ut*3+2]=.42*c+.22,t[Lo*3+2]=-.28*c}else if(e===To+Qs-1){let c=Math.max(0,Math.sin(i)),f=c*c,l=Math.sin(i*2+.6);t[ot*3+2]=-.09-f*.05,t[ue*3+2]=-.07,t[Je*3+1]=l*.1,t[de*3+1]=l*.14,t[de*3+2]=-.14+f*.1,t[Ge*3+0]=-.1,t[Ge*3+2]=.48+l*.06,t[jt*3+2]=.92+l*.08,t[Me*3+0]=.14,t[Me*3+2]=.54+f*.44,t[ut*3+2]=1.05+f*.72,t[Lo*3+2]=-.18+f*.24}else if(e===To+Be-1){let c=Math.sin(i*2)*.03;t[ot*3+2]=.03,t[ue*3+2]=.02,t[de*3+2]=-.04,t[Ge*3+0]=.1,t[Ge*3+2]=.4+c,t[jt*3+2]=1.34-c,t[Ni*3+2]=-.18,t[Me*3+0]=-.1,t[Me*3+2]=.4-c,t[ut*3+2]=1.34+c,t[Lo*3+2]=-.18}else if(e===To+qe-1){let c=Math.sin(i*2),f=Math.cos(i);t[ue*3+1]=f*.14,t[Je*3+1]=f*.18,t[de*3+1]=f*.22,t[Ge*3+0]=.12,t[Ge*3+2]=.28+c*.18,t[jt*3+2]=.76+c*.24,t[Me*3+0]=-.18+c*.12,t[Me*3+2]=1.25+c*.36,t[ut*3+2]=.65-c*.22}}function P5(e={}){let o=new Uint16Array(pa*Zs*4),t=e.keepFloatCopy?new Float32Array(pa*Zs*4):null,n=D1.toHalfFloat,s=n(0),a=n(1);for(let b=0;b<Zs;b++)for(let w=0;w<pa;w++){let y=(b*pa+w)*4,E=(w&1)===0&&b<Ii;o[y]=s,o[y+1]=s,o[y+2]=s,o[y+3]=E?a:s,t&&(t[y+3]=E?1:0)}let r=new Float32Array(A0*3),i=new Float32Array(3),u=new Float32Array(2),c=new Float32Array(4),f=Array.from({length:A0},()=>new Float32Array(4)),l=new Float32Array(A0*3),d=Array.from({length:A0},()=>new Float32Array(4)),p=new Float32Array(4),h=new Float32Array(3),v=new Float32Array(4),m=new Float32Array(4),g=(b,w,y,E,R,P)=>{let S=(w*pa+b)*4;o[S]=n(y),o[S+1]=n(E),o[S+2]=n(R),o[S+3]=n(P),t&&(t[S]=y,t[S+1]=E,t[S+2]=R,t[S+3]=P)};for(let b=0;b<g5;b++){let w=b&3,y=b>>2,E=b<To&&b5[b]===0;for(let R=0;R<Cn;R++){let P=E?R/(Cn-1):R/Cn;R5(b,P,r,i,u,c);for(let S=0;S<A0;S++){Ml(r[S*3],r[S*3+1],r[S*3+2],p);let A=h5[S],T=Mo[S*3],M=Mo[S*3+1],H=Mo[S*3+2];if(A<0)f[S].set(p),l[S*3]=T+i[0],l[S*3+1]=M+i[1],l[S*3+2]=H+i[2];else{y5(f[A],p,f[S]);let O=T-Mo[A*3],Z=M-Mo[A*3+1],W=H-Mo[A*3+2];Li(f[A],O,Z,W,h),l[S*3]=l[A*3]+h[0],l[S*3+1]=l[A*3+1]+h[1],l[S*3+2]=l[A*3+2]+h[2]}Li(f[S],T,M,H,h);let z=l[S*3]-h[0],_=l[S*3+1]-h[1],C=l[S*3+2]-h[2];if(w5(f[S],z,_,C,v,m),R===0)v[3]<0&&(v[0]=-v[0],v[1]=-v[1],v[2]=-v[2],v[3]=-v[3],m[0]=-m[0],m[1]=-m[1],m[2]=-m[2],m[3]=-m[3]);else{let O=d[S];O[0]*v[0]+O[1]*v[1]+O[2]*v[2]+O[3]*v[3]<0&&(v[0]=-v[0],v[1]=-v[1],v[2]=-v[2],v[3]=-v[3],m[0]=-m[0],m[1]=-m[1],m[2]=-m[2],m[3]=-m[3])}d[S].set(v);let k=w*64+R*2,F=y*Al+S;g(k,F,v[0],v[1],v[2],v[3]),g(k+1,F,m[0],m[1],m[2],m[3])}}}for(let b=0;b<ir;b++){let w=Ii+b;for(let y=0;y<A0;y++){let E=M5[b*A0+y];g(y,w,E,E>0?1:0,0,1)}}let x=new uo(o,pa,Zs,gn,G1);return x.minFilter=li,x.magFilter=li,x.wrapS=ci,x.wrapT=ci,x.generateMipmaps=!1,x.flipY=!1,x.colorSpace=Fs,x.needsUpdate=!0,{texture:x,halfData:o,floatData:t,width:pa,height:Zs,byteLength:o.byteLength}}var Fi=`
uniform sampler2D uPedBat;
attribute vec2 aSkinIdx;
attribute vec2 aSkinWgt;
attribute float aPaint;
attribute vec4 aAnim0; // (clipA, phA, clipB, blend)
attribute vec4 aAnim1; // (upperClip, upperW, lean, pitch)
attribute vec4 aMeta;  // (seed, rainGear, styleId [0..17], freqJitter)

vec4 _pedQMul(vec4 a, vec4 b) {
  return vec4(
    a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
    a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z
  );
}

vec3 _pedQRot(vec4 q, vec3 v) {
  vec3 t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

vec3 _pedDqTrans(vec4 qr, vec4 qd) {
  return 2.0 * (qr.w * qd.xyz - qd.w * qr.xyz + cross(qr.xyz, qd.xyz));
}

vec3 _pedDqPoint(vec4 qr, vec4 qd, vec3 p) {
  return _pedQRot(qr, p) + _pedDqTrans(qr, qd);
}

float _pedHash24(uint s, uint salt) {
  uint x = (s ^ (salt * 0x9e3779b9u));
  x ^= x >> 13u;
  x *= 0x27d4eb2du;
  x ^= x >> 15u;
  return float(x & 0xFFFFu) * (1.0 / 65536.0);
}

void _pedFetchClipBone(int clipId, float phase01, int boneIdx, out vec4 outR, out vec4 outD) {
  int colBand = clipId & 3;
  int rowBand = clipId >> 2;
  int y = rowBand * ${Al} + boneIdx;
  int f0, f1;
  float frac;
  if (clipId == ${El}) {
    float fp = clamp(phase01, 0.0, 1.0) * ${Cn-1}.0;
    f0 = int(floor(fp));
    f1 = min(${Cn-1}, f0 + 1);
    frac = fp - float(f0);
  } else {
    float p = fract(phase01);
    float fp = p * ${Cn}.0;
    f0 = int(floor(fp)) & ${Cn-1};
    f1 = (f0 + 1) & ${Cn-1};
    frac = fract(fp);
  }
  int x0 = colBand * 64 + f0 * 2;
  int x1 = colBand * 64 + f1 * 2;
  vec4 r0 = texelFetch(uPedBat, ivec2(x0, y), 0);
  vec4 d0 = texelFetch(uPedBat, ivec2(x0 + 1, y), 0);
  vec4 r1 = texelFetch(uPedBat, ivec2(x1, y), 0);
  vec4 d1 = texelFetch(uPedBat, ivec2(x1 + 1, y), 0);
  if (dot(r0, r1) < 0.0) { r1 = -r1; d1 = -d1; }
  vec4 qr = mix(r0, r1, frac);
  vec4 qd = mix(d0, d1, frac);
  float invL = inversesqrt(max(dot(qr, qr), 1e-8));
  outR = qr * invL;
  outD = qd * invL;
}

void _pedSampleBlendedBone(int boneIdx, float basePh, uint tr, int uTrack, float uW, float uPh, vec3 chestDelta, out vec4 outR, out vec4 outD) {
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${To-1});
  int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${To-1});
  float bl = clamp(aAnim0.w, 0.0, 1.0);
  vec4 rA, dA;
  if ((tr & 0x400000u) == 0u) {
    _pedFetchClipBone(cA, aAnim0.y, boneIdx, rA, dA);
  } else {
    _pedFetchClipBone(cA, basePh, boneIdx, rA, dA);
  }
  if (bl > 0.005 && cB != cA) {
    vec4 rB, dB;
    _pedFetchClipBone(cB, basePh, boneIdx, rB, dB);
    if (dot(rA, rB) < 0.0) { rB = -rB; dB = -dB; }
    rA = mix(rA, rB, bl);
    dA = mix(dA, dB, bl);
    float invL = inversesqrt(max(dot(rA, rA), 1e-8));
    rA *= invL; dA *= invL;
  }
  // Masked upper-body overlay (phone, umbrella, hail_wave, chat, tap_card, dine, tray, guard \u2014 hoisted chestDelta!)
  if (uTrack > 0 && uW > 0.005) {
    float maskW = texelFetch(uPedBat, ivec2(boneIdx, ${Ii} + uTrack - 1), 0).r * uW;
    if (maskW > 0.005) {
      vec4 rU, dU;
      _pedFetchClipBone(${To} + uTrack - 1, uPh, boneIdx, rU, dU);
      dU += 0.5 * _pedQMul(vec4(chestDelta, 0.0), rU);
      if (dot(rA, rU) < 0.0) { rU = -rU; dU = -dU; }
      rA = mix(rA, rU, maskW);
      dA = mix(dA, dU, maskW);
      float invU = inversesqrt(max(dot(rA, rA), 1e-8));
      rA *= invU; dA *= invU;
    }
  }
  outR = rA;
  outD = dA;
}

void _pedEvalSkin(out vec4 dqR, out vec4 dqD, out float zoomK, out float bagVis, out vec3 drape) {
  drape = vec3(0.0);
  zoomK = smoothstep(0.88, 1.36, uZoom);
  uint tr = uint(max(0.0, floor(aMeta.z + 0.5)));
  uint s24 = uint(max(0.0, floor(aMeta.x + 0.5))) & 0xFFFFFFu;
  int b0 = clamp(int(floor(aSkinIdx.x + 0.5)), 0, ${A0-1});
  int b1 = clamp(int(floor(aSkinIdx.y + 0.5)), 0, ${A0-1});
  float w0 = aSkinWgt.x;
  float w1 = aSkinWgt.y;
  // GPU-driven Meso phase when mesoAutoPhase bit (bit 22) is set -> 0 CPU phase uploads/frame!
  float basePh = ((tr & 0x400000u) != 0u) ? fract(aAnim0.y + uTime * max(0.35, aMeta.w)) : aAnim0.y;
  // Conditional 3D wardrobe sub-mesh visibility (zero extra draw calls; inactive zones collapse cleanly to bone pivot!)
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${To-1});
  float hideBag = step(7.5, float(cA)) * step(float(cA), 11.5);
  int stIdV = int(tr & 31u);
  uint patV = (tr >> 5u) & 7u;
  uint headV = (tr >> 8u) & 7u;
  uint botV = (tr >> 11u) & 7u;
  float rainKV = (aMeta.y >= 0.0 && aMeta.y <= 1.0) ? clamp(aMeta.y, 0.0, 1.0) : clamp(fract(aMeta.y) / 0.99, 0.0, 1.0);
  float wantBag = (tr > 31u) ? float((tr >> 17u) & 1u) : step(0.60, _pedHash24(s24, 5u));
  float wantLongHair = (tr > 31u && headV == 1u && stIdV != 2 && stIdV != 4 && stIdV != 6 && stIdV != 9 && stIdV != 12) ? 1.0 : 0.0;
  float wantHijab = ((tr > 31u && headV == 2u) || (tr <= 31u && _pedHash24(s24, 2u) < 0.30)) && stIdV != 2 && stIdV != 9 && stIdV != 12 ? 1.0 : 0.0;
  float wantCapBrim = ((tr > 31u && (headV == 4u || headV == 6u)) || stIdV == 4 || stIdV == 6 || stIdV == 9 || stIdV == 10) ? 1.0 : 0.0;
  float wantHoodie = ((tr > 31u && patV == 7u) || rainKV > 0.35) && stIdV != 1 && stIdV != 4 && stIdV != 6 ? 1.0 : 0.0;
  float wantSkirt = (tr > 31u && (botV == 4u || botV == 5u)) ? 1.0 : 0.0;
  bagVis = 1.0;
  if (aPaint > 3.5 && aPaint < 4.5) bagVis = wantBag * (1.0 - hideBag);
  else if (aPaint > 4.5 && aPaint < 5.5) bagVis = wantLongHair;
  else if (aPaint > 5.5 && aPaint < 6.5) bagVis = wantHijab;
  else if (aPaint > 6.5 && aPaint < 7.5) bagVis = wantCapBrim;
  else if (aPaint > 7.5 && aPaint < 8.5) bagVis = wantHoodie;
  else if (aPaint > 8.5 && aPaint < 9.5) bagVis = wantSkirt;

  if (bagVis < 0.5) {
    dqR = vec4(0.0, 0.0, 0.0, 1.0);
    dqD = vec4(0.0);
    return;
  }
  // Wrap each fabric ring around both moving legs. The average rotation
  // follows a seated pose, the lateral offset opens the hem during a stride.
  bool skirt = aPaint == 9.0 && position.y < 0.87;
  if (skirt) {
    b0 = position.y < 0.48 ? ${ma} : ${E0};
    b1 = position.y < 0.48 ? ${xa} : ${Sn};
    w0 = w1 = 0.5;
  }

  int uTrack = clamp(int(floor(aAnim1.x + 0.5)), 0, ${ir});
  float uW = clamp(aAnim1.y, 0.0, 1.0);
  float uPh = 0.0;
  vec3 chestDelta = vec3(0.0);
  if (uTrack > 0 && uW > 0.005) {
    float uFreq = max(0.5, aMeta.w);
    float uDur = (uTrack == 3) ? 0.92 : (uTrack == 5 ? 1.15 : (uTrack == 6 ? 3.20 : (uTrack == 7 ? 2.40 : (uTrack == 8 ? 2.00 : 2.60))));
    // Lossless [0..1) phase offset from s24 (fixes IEEE-754 uTime precision collapse!)
    uPh = fract((uTime * uFreq) / uDur + _pedHash24(s24, 7u));
    // Hoist BONE_CHEST anchor fetch ONCE per vertex instead of repeating per bone (cuts 8-16 texelFetches!)
    int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${To-1});
    float bl = clamp(aAnim0.w, 0.0, 1.0);
    vec4 rCh, dCh;
    _pedFetchClipBone(cA, basePh, ${ue}, rCh, dCh);
    if (bl > 0.005 && cB != cA) {
      vec4 rChB, dChB;
      _pedFetchClipBone(cB, basePh, ${ue}, rChB, dChB);
      if (dot(rCh, rChB) < 0.0) { rChB = -rChB; dChB = -dChB; }
      rCh = mix(rCh, rChB, bl); dCh = mix(dCh, dChB, bl);
      float invC = inversesqrt(max(dot(rCh, rCh), 1e-8));
      rCh *= invC; dCh *= invC;
    }
    chestDelta = _pedDqPoint(rCh, dCh, vec3(0.0, 1.27, 0.0)) - vec3(0.0, 1.27, 0.0);
  }

  vec4 r0, d0;
  _pedSampleBlendedBone(b0, basePh, tr, uTrack, uW, uPh, chestDelta, r0, d0);
  if (w1 > 0.005 && b1 != b0) {
    vec4 r1, d1;
    _pedSampleBlendedBone(b1, basePh, tr, uTrack, uW, uPh, chestDelta, r1, d1);
    if (dot(r0, r1) < 0.0) { r1 = -r1; d1 = -d1; }
    vec4 qr = r0 * w0 + r1 * w1;
    vec4 qd = d0 * w0 + d1 * w1;
    float invL = inversesqrt(max(dot(qr, qr), 1e-8));
    dqR = qr * invL;
    dqD = qd * invL;
    dqD -= dqR * dot(dqR, dqD);
    if (skirt) {
      float y = position.y;
      if (y < 0.48) y = mix(botV == 4u ? 0.42 : 0.145, 0.48, (y - 0.22) / 0.26);
      vec3 axis = vec3(0.0, y, 0.0);
      vec3 hip = vec3(0.0, 0.0, 0.095);
      vec3 left = _pedDqPoint(r0, d0, axis - hip);
      vec3 right = _pedDqPoint(r1, d1, axis + hip);
      vec3 spread = (right - left) * 0.5 - _pedQRot(dqR, hip);
      vec3 radial = _pedQRot(dqR, vec3(position.x, 0.0, position.z));
      drape = (left + right) * 0.5 - _pedDqPoint(dqR, dqD, vec3(0.0, position.y, 0.0));
      drape += spread * clamp(dot(radial, spread) * 180.0, -1.0, 1.0);
      // Keep the knee fold soft where the thigh and shin meet.
      if (abs(y - 0.48) < 0.001) {
        drape.y -= radial.y * 0.45;
      }
    }
  } else {
    dqR = r0;
    dqD = d0;
  }
}

vec3 _pedMorphBindPose(vec3 p) {
  uint tr = uint(max(0.0, floor(aMeta.z + 0.5)));
  uint ab = uint(max(0.0, floor(aMeta.y)));
  if (tr > 31u || ab > 0u) {
    int stIdM = int(tr & 31u);
    uint patM = (tr >> 5u) & 7u;
    uint headM = (tr >> 8u) & 7u;
    uint ageBand = (tr >> 20u) & 3u;
    float buildN = ab > 0u ? (float(ab & 15u) / 15.0) : 0.5;
    // Continuous somatotype waist/shoulder shaping
    float torsoBand = smoothstep(0.86, 1.08, p.y) * (1.0 - smoothstep(1.36, 1.50, p.y));
    float bScale = 1.0 + (buildN - 0.5) * 0.24 * torsoBand;
    // Real 3D garment volume: hoodies/sweaters/blazers/jackets have relaxed layered volume!
    if (aPaint > 0.5 && aPaint < 1.5) {
      if (patM == 7u) {
        // Hoodie: puffed cozy torso & wider sleeves with slight waist cinch
        float puff = 1.13 - 0.08 * (1.0 - smoothstep(0.98, 1.06, p.y));
        bScale *= puff;
      } else if (patM == 2u || patM == 3u) {
        // Knit sweater / flannel overshirt relaxed drape
        bScale *= 1.07;
      } else if (patM == 4u || stIdM == 1) {
        // Structured blazer / suit jacket squared shoulders
        float shBoost = smoothstep(1.26, 1.43, p.y);
        bScale *= (1.05 + 0.06 * shBoost);
      }
    }
    // Inflate the sleeves around the limb, preserving the wrist attachment.
    if (aPaint == 6.0) bScale *= 1.06;
    float axisZ = aPaint == 1.25 ? sign(p.z) * 0.21 : 0.0;
    p.x *= bScale;
    p.z = axisZ + (p.z - axisZ) * bScale;
    // Sculpted 3D headgear crown morphing (aPaint == 3)
    if (aPaint > 2.5 && aPaint < 3.5) {
      if (stIdM == 2 || stIdM == 12 || headM == 5u) {
        // Ojol / cyclist glossy rounded helmet shell
        p = vec3(0.004, 1.645, 0.0) + (p - vec3(0.004, 1.645, 0.0)) * vec3(1.18, 1.15, 1.18);
      } else if (stIdM == 9 || headM == 6u) {
        // Safety hardhat dome with flared lower rim
        float rimK = 1.0 - smoothstep(1.62, 1.69, p.y);
        p = vec3(0.0, 1.66, 0.0) + (p - vec3(0.0, 1.66, 0.0)) * vec3(1.14 + rimK * 0.14, 1.14, 1.14 + rimK * 0.14);
      } else if (headM == 3u) {
        // Peci / kopiah crisp flat-topped velvet pillbox silhouette
        p.y = min(p.y + 0.018, 1.748);
        if (p.y > 1.69) p.xz *= 1.12;
      } else if (headM == 2u) {
        // Hijab snug head wrap covering crown & temples
        p = vec3(-0.006, 1.645, 0.0) + (p - vec3(-0.006, 1.645, 0.0)) * vec3(1.09, 1.06, 1.10);
      }
    }
    // True child head-to-body ratio & elder posture
    if (ageBand == 0u && p.y > 1.48) {
      p = vec3(0.0, 1.58, 0.0) + (p - vec3(0.0, 1.58, 0.0)) * 1.18;
    } else if (ageBand == 3u && p.y > 1.05) {
      p.x += (p.y - 1.05) * 0.09;
    }
  }
  return p;
}

vec3 _pedApplyPosture(vec3 p, float lean, float pitch, float isProne) {
  // Smooth turning lateral banking + accel/stair pitch lean above waist, plus slope foot IK height offset
  float upperK = smoothstep(0.85, 1.45, p.y) * (1.0 - isProne);
  p.z += lean * upperK * 0.42;
  p.x += pitch * upperK * 0.34;
  // Terrain/stair foot IK height offset near soles so feet match ramp/stair slope cleanly
  float footProx = (1.0 - smoothstep(0.02, 0.24, p.y)) * (1.0 - isProne);
  float slopeOff = clamp(p.x * pitch * 0.65, -0.12, 0.12) * footProx;
  p.y = max(0.0, p.y + slopeOff);
  return p;
}
`,S5=`#include <beginnormal_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  vec3 _pedDrape;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis, _pedDrape);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  objectNormal = normalize(_pedQRot(_pedDqR, objectNormal));
  if (_pedProne < 0.5) {
    float _nUpper = smoothstep(0.85, 1.45, position.y);
    objectNormal = normalize(objectNormal + vec3(aAnim1.w * 0.28, 0.0, aAnim1.z * 0.32) * _nUpper);
  }`,H5=`#include <begin_vertex>
  vPedLPos = position;
  vPedPaint = aPaint;
  vPedSeed = aMeta.x;
  vPedTraits = aMeta.z;
  vPedRain = (aMeta.y >= 0.0 && aMeta.y <= 1.0) ? clamp(aMeta.y, 0.0, 1.0) : clamp(fract(aMeta.y) / 0.99, 0.0, 1.0);
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed) + _pedDrape;
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  vPedY = transformed.y;
  transformed *= _pedZoomK * _pedBagVis;`,C5=`#include <begin_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  vec3 _pedDrape;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis, _pedDrape);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed) + _pedDrape;
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  transformed *= _pedZoomK * _pedBagVis;`,z5=`vColor = vec4(color, 1.0);
  #ifdef USE_INSTANCING_COLOR
  vPedInstCol = instanceColor.xyz;
  #else
  vPedInstCol = vec3(0.75, 0.78, 0.82);
  #endif`,k5=`#include <color_fragment>
  {
    uint s24 = uint(max(0.0, floor(vPedSeed + 0.5))) & 0xFFFFFFu;
    uint tr = uint(max(0.0, floor(vPedTraits + 0.5)));
    int stId = int(tr & 31u);
    uint patId = (tr >> 5u) & 7u;
    uint headId = (tr >> 8u) & 7u;
    uint botId = (tr >> 11u) & 7u;
    uint slvId = (tr >> 14u) & 7u;
    uint accM = (tr >> 17u) & 7u;
    // Hash helper inline in fragment shader for crisp pixel-level Jakarta fashion!
    uint _h1 = (s24 ^ 0x9e3779b9u); _h1 ^= _h1 >> 13u; _h1 *= 0x27d4eb2du; _h1 ^= _h1 >> 15u;
    uint _h2 = (s24 ^ 0x3c6ef372u); _h2 ^= _h2 >> 13u; _h2 *= 0x27d4eb2du; _h2 ^= _h2 >> 15u;
    uint _h3 = (s24 ^ 0xdaa66d2bu); _h3 ^= _h3 >> 13u; _h3 *= 0x27d4eb2du; _h3 ^= _h3 >> 15u;
    uint _h4 = (s24 ^ 0x78dde6e4u); _h4 ^= _h4 >> 13u; _h4 *= 0x27d4eb2du; _h4 ^= _h4 >> 15u;
    float hp = float(_h1 & 0xFFFFu) * (1.0 / 65536.0);
    float h2 = float(_h2 & 0xFFFFu) * (1.0 / 65536.0);
    float h3 = float(_h3 & 0xFFFFu) * (1.0 / 65536.0);
    float h4 = float(_h4 & 0xFFFFu) * (1.0 / 65536.0);

    vec3 lp = vPedLPos;
    float pZone = vPedPaint;
    vec3 skinTone = mix(vec3(0.76, 0.65, 0.56), vec3(1.18, 1.10, 1.02), h2);
    vec3 bareSkin = vec3(0.66, 0.48, 0.36) * skinTone;
    vec3 hairShade = mix(vec3(0.06, 0.05, 0.045), vec3(0.24, 0.16, 0.10), h4);
    vec3 hijabCol = h3 < 0.14 ? vec3(0.74, 0.48, 0.54) : h3 < 0.28 ? vec3(0.86, 0.80, 0.72) : h3 < 0.42 ? vec3(0.14, 0.22, 0.38) : h3 < 0.56 ? vec3(0.40, 0.52, 0.45) : h3 < 0.70 ? vec3(0.48, 0.16, 0.22) : h3 < 0.84 ? vec3(0.74, 0.58, 0.28) : vec3(0.18, 0.17, 0.19);
    vec3 capCol = h4 < 0.25 ? vec3(0.14, 0.20, 0.32) : h4 < 0.50 ? vec3(0.68, 0.18, 0.16) : h4 < 0.75 ? vec3(0.16, 0.17, 0.19) : vec3(0.78, 0.72, 0.62);

    vec3 pants = hp < 0.22 ? vec3(0.08, 0.09, 0.12) : hp < 0.42 ? vec3(0.12, 0.18, 0.30) : hp < 0.58 ? vec3(0.38, 0.32, 0.24) : hp < 0.74 ? vec3(0.18, 0.28, 0.42) : hp < 0.87 ? vec3(0.24, 0.25, 0.28) : vec3(0.20, 0.15, 0.12);
    if (stId == 1 || stId == 4) pants = vec3(0.06, 0.08, 0.14);
    else if (stId == 2 || stId == 6) pants = vec3(0.09, 0.10, 0.12);
    else if (stId == 7) pants = h2 < 0.5 ? vec3(0.11, 0.19, 0.38) : vec3(0.38, 0.43, 0.49);
    else if (stId == 11 || stId == 12) pants = vec3(0.10, 0.11, 0.14);
    else if (stId == 16) pants = vec3(0.62, 0.55, 0.43);
    else if (botId == 1u) pants *= (0.94 + 0.06 * sin(lp.y * 85.0 + lp.z * 60.0)); // subtle denim weave

    vec3 baseShirt = vPedInstCol;
    vec3 ponchoCol = hp < 0.34 ? vec3(0.16, 0.52, 0.86) : hp < 0.68 ? vec3(0.92, 0.78, 0.18) : vec3(0.14, 0.64, 0.38);

    if (pZone < 0.5) {
      // Bare skin (head/neck/hands) vs Sculpted sneakers/loafers
      if (diffuseColor.r > 0.28) {
        vec3 sk = diffuseColor.rgb * skinTone;
        // Draw features in bind space so they follow head turns without extra meshes.
        if (lp.x > 0.067 && lp.y > 1.54) {
          vec2 q = vec2(abs(lp.z) - 0.036, lp.y - 1.628);
          float aa = clamp(fwidth(lp.y) * 0.55, 0.001, 0.009);
          float eye = length(q * vec2(1.25, 1.0)) - 0.010;
          float brow = max(abs(q.y - 0.023 + 10.0*q.x*q.x) - 0.0026, abs(q.x) - 0.016);
          float ink = min(eye, brow);
          if ((accM & 2u) != 0u) {
            float rim = abs(length(q * vec2(0.85, 1.0)) - 0.023) - 0.0025;
            float bridge = max(abs(q.y - 0.003) - 0.002, abs(lp.z) - 0.010);
            ink = min(ink, min(rim, bridge));
          }
          sk = mix(vec3(0.038, 0.023, 0.018), sk, smoothstep(-aa, aa, ink));
          float mouth = max(abs(lp.y - 1.566 - 9.0*lp.z*lp.z) - 0.003, abs(lp.z) - 0.022);
          sk = mix(vec3(0.28, 0.095, 0.076), sk, smoothstep(-aa, aa, mouth));
        }
        diffuseColor.rgb = sk;
      } else {
        // Sneaker rubber white midsole trim + subtle upper variation
        vec3 shoeUp = mix(vec3(0.10, 0.11, 0.14), vec3(0.84, 0.85, 0.87), step(0.62, h3));
        if (stId == 1 || stId == 4) shoeUp = vec3(0.08, 0.08, 0.09);
        diffuseColor.rgb = lp.y < 0.024 ? vec3(0.86, 0.86, 0.84) : shoeUp;
      }
    } else if (pZone < 1.5 || (pZone > 7.5 && pZone < 8.5)) {
      // Shirt, Hoodie (patId==7 + 3D hood zone 8), Knit Sweater (patId==2), Plaid (patId==3), Blazer (4), Batik (1)
      vec3 shC = baseShirt;
      if (pZone < 1.5) {
        if (patId == 1u) {
          // Crisp pixel-resolution Indonesian Batik Parang / Kawung diagonal motif
          float d1 = sin((lp.y * 46.0 + lp.z * 38.0 + lp.x * 24.0) + float(s24 & 31u));
          float d2 = cos((lp.y * 30.0 - lp.z * 34.0) + h3 * 6.28);
          float motif = smoothstep(-0.15, 0.35, d1 * d2);
          shC = mix(shC * 0.72, mix(shC, vec3(0.88, 0.70, 0.42), 0.55), motif);
        } else if (patId == 2u) {
          // Knit Sweater: crisp horizontal stripes + ribbed collar & waist hem
          float band = smoothstep(0.45, 0.55, fract(lp.y * 15.0 + h4));
          shC = mix(shC, shC * 0.68 + vec3(0.16), band * 0.52);
          if (lp.y < 1.03 || lp.y > 1.445) shC *= 0.84;
        } else if (patId == 3u) {
          // Flannel Plaid overshirt: sharp woven crosshatch
          float py = smoothstep(0.42, 0.58, fract(lp.y * 17.0));
          float pz = smoothstep(0.42, 0.58, fract((lp.z + lp.x * 0.6) * 18.0));
          shC = mix(shC, shC * 0.52 + vec3(0.09, 0.07, 0.06), (py * 0.5 + pz * 0.5) * 0.62);
        } else if (patId == 4u) {
          // Open Blazer / Suit Jacket with crisp white inner V-front & dark lapels
          float vWidth = max(0.0, (lp.y - 1.12) * 0.26);
          if (lp.x > 0.03 && lp.y > 1.12 && abs(lp.z) < vWidth) {
            shC = vec3(0.94, 0.95, 0.97);
          } else if (lp.x > 0.03 && lp.y > 1.10 && abs(abs(lp.z) - vWidth) < 0.018) {
            shC *= 0.76;
          }
        } else if (patId == 5u) {
          // Collared Office Shirt + Tie or ID-card Lanyard
          if (lp.x > 0.04 && lp.y > 1.08 && lp.y < 1.43 && abs(lp.z) < 0.016) {
            shC = h3 < 0.5 ? vec3(0.10, 0.34, 0.76) : vec3(0.76, 0.14, 0.20);
          } else if (lp.y > 1.44) {
            shC = mix(shC, vec3(0.95), 0.22);
          }
        } else if (patId == 7u) {
          // Hoodie: kangaroo front pocket + vertical drawstrings + ribbed cuff/waist hem
          if (lp.x > 0.05 && lp.y > 1.01 && lp.y < 1.15 && abs(lp.z) < 0.092) {
            shC *= 0.88; // subtle pocket seam shade
          }
          if (lp.x > 0.06 && lp.y > 1.24 && lp.y < 1.43 && abs(abs(lp.z) - 0.030) < 0.0065) {
            shC = vec3(0.92, 0.91, 0.88); // hoodie drawstrings
          }
          if (lp.y < 1.025) shC *= 0.84; // ribbed hem
        }
        // Iconic Jakarta Uniforms (Executive, Ojol, Waiter, PKL, Construction/Parking hi-vis, Satpam)
        if (stId == 1 && lp.x > 0.03 && lp.y > 1.22 && abs(lp.z) < 0.070) shC = vec3(0.95, 0.96, 0.98);
        else if (stId == 2 && lp.y > 1.32) shC = vec3(0.08, 0.09, 0.10);
        else if (stId == 2 && abs(lp.y - 1.24) < 0.022) shC = vec3(0.86, 0.95, 0.88);
        else if (stId == 6 && lp.y < 1.22) shC = vec3(0.11, 0.12, 0.14);
        else if (stId == 3 && lp.y < 1.18 && lp.x > 0.02) shC = vec3(0.18, 0.22, 0.28);
        else if ((stId == 9 || stId == 10) && abs(lp.y - 1.16) < 0.025) shC = vec3(0.92, 0.95, 0.96);
        else if (stId == 4 && lp.y > 1.28 && lp.y < 1.34 && lp.z > 0.04) shC = vec3(0.12, 0.22, 0.48);
        // Pixel-crisp sleeve hem cutoff (long / 3-quarter rolled / short tee)
        if (pZone > 1.125) {
          float cutY = (slvId == 2u) ? 1.255 : (slvId == 1u ? 1.095 : 0.912);
          if (lp.y < cutY) shC = bareSkin;
          else if (lp.y < cutY + 0.018 && slvId > 0u) shC *= 0.84; // sleeve cuff seam
        }
      } else {
        // 3D resting hoodie hood (slightly richer fold shadow inside)
        shC *= 0.92;
      }
      diffuseColor.rgb = mix(shC, ponchoCol, vPedRain * 0.82);
    } else if (pZone < 2.5) {
      // Pants / Shorts
      vec3 pCol = pants;
      if ((botId == 3u || botId == 6u) && lp.y < 0.48) pCol = bareSkin;
      if (lp.y > 0.955 && lp.y < 0.985 && stId != 11) pCol = vec3(0.12, 0.09, 0.07); // belt line
      diffuseColor.rgb = pCol;
    } else if (pZone < 3.5) {
      // Base Hair / Crown / Helmet / Hardhat / Peci / Cap Crown / Hijab Wrap
      vec3 hc = hairShade;
      if (stId == 2 || headId == 5u) {
        hc = stId == 12 ? vec3(0.88, 0.18, 0.16) : vec3(0.04, 0.52, 0.16);
        if (lp.x > 0.045 && lp.y > 1.60 && lp.y < 1.665) hc = vec3(0.05, 0.06, 0.08); // helmet visor
      } else if (stId == 4) hc = vec3(0.07, 0.10, 0.18);
      else if (stId == 6) hc = vec3(0.12, 0.12, 0.14);
      else if (stId == 9 || headId == 6u) hc = h2 < 0.7 ? vec3(0.95, 0.78, 0.06) : vec3(0.94, 0.95, 0.96);
      else if (stId == 12) hc = vec3(0.88, 0.18, 0.16);
      else if (headId == 2u || (tr <= 31u && h2 < 0.30)) hc = hijabCol;
      else if (headId == 3u) hc = h4 < 0.7 ? vec3(0.05, 0.05, 0.06) : vec3(0.92, 0.91, 0.88);
      else if (headId == 4u) hc = capCol;
      else if (headId == 7u || stId == 15) hc = vec3(0.74, 0.73, 0.71);
      diffuseColor.rgb = hc;
    } else if (pZone < 4.5) {
      // Commuter Backpack (varied nylon colors + subtle top zip)
      vec3 bCol = h3 < 0.35 ? vec3(0.13, 0.15, 0.20) : h3 < 0.65 ? vec3(0.24, 0.20, 0.17) : h3 < 0.85 ? vec3(0.14, 0.26, 0.34) : vec3(0.46, 0.16, 0.16);
      if (stId == 2) bCol = vec3(0.02, 0.52, 0.14); // GoFood green thermal pack
      diffuseColor.rgb = bCol;
    } else if (pZone < 5.5) {
      // 3D Long Hair / Ponytail
      diffuseColor.rgb = (headId == 7u || stId == 15) ? vec3(0.74, 0.73, 0.71) : hairShade * (0.92 + 0.08 * sin(lp.z * 50.0));
    } else if (pZone < 6.5) {
      // 3D Hijab / Jilbab Flowing Shawl Drape (matches crown hijabCol seamlessly!)
      diffuseColor.rgb = hijabCol * (0.94 + 0.06 * smoothstep(1.30, 1.60, lp.y));
    } else if (pZone < 7.5) {
      // 3D Topi / Baseball Cap / Hardhat Curved Visor Brim
      vec3 brimC = capCol * 0.86;
      if (stId == 4) brimC = vec3(0.05, 0.07, 0.14);
      else if (stId == 6) brimC = vec3(0.09, 0.09, 0.11);
      else if (stId == 9 || headId == 6u) brimC = h2 < 0.7 ? vec3(0.92, 0.74, 0.05) : vec3(0.90, 0.91, 0.92);
      diffuseColor.rgb = brimC;
    } else {
      // 3D Closed Flared Skirt / Gamis / Dress Shell (aPaint == 9)
      vec3 skC = mix(pants, baseShirt * 0.78, 0.56);
      if (patId == 1u) {
        float d1 = sin((lp.y * 42.0 + lp.z * 32.0) + float(s24 & 31u));
        skC = mix(skC * 0.78, mix(skC, vec3(0.86, 0.68, 0.40), 0.45), smoothstep(-0.1, 0.4, d1));
      }
      diffuseColor.rgb = skC;
    }
  }`,B5=`#include <roughnessmap_fragment>
  {
    uint trR = uint(max(0.0, floor(vPedTraits + 0.5)));
    int stR = int(trR & 31u);
    uint hdR = (trR >> 8u) & 7u;
    if (vPedPaint > 2.5 && vPedPaint < 3.5 && (stR == 2 || stR == 9 || stR == 12 || hdR == 5u || hdR == 6u)) {
      roughnessFactor = 0.24; // glossy helmet / safety hardhat!
    } else if (vPedPaint < 0.5) {
      roughnessFactor = diffuseColor.r > 0.28 ? 0.62 : 0.54; // soft skin vs sneaker leather/rubber
    } else if (vPedRain > 0.35 && vPedPaint > 0.5 && vPedPaint < 1.5) {
      roughnessFactor = 0.32; // slick wet rain poncho
    } else {
      roughnessFactor = 0.85; // crisp matte cotton/knit/hijab fabric
    }
  }`;var _5=`#include <aomap_fragment>
  {
    float _footAO = mix(0.58, 1.0, smoothstep(0.0, 0.38, vPedY));
    reflectedLight.indirectDiffuse *= _footAO;
    float _litP = smoothstep(0.02, 0.22, dot(reflectedLight.directDiffuse, vec3(0.2126, 0.7152, 0.0722)));
    vec3 _Vp = normalize(vViewPosition), _Np = normalize(normal);
    float _clothRim = pow(1.0 - clamp(dot(_Np, _Vp), 0.0, 1.0), 2.2) * smoothstep(0.75, 1.55, vPedY);
    reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * _clothRim * _litP * 0.58 * (1.0 - uNight * 0.9) * (1.0 - uCel);
  }`;function Pl(e,o={},t={}){let n=t.bat||P5(t),s={value:n.texture},a=t.clippingPlanes||null,r=t.rep||((l,d,p)=>l.replace(d,p)),i=`varying float vPedY;
varying vec3 vPedLPos;
flat varying vec3 vPedInstCol;
varying float vPedPaint;
flat varying float vPedSeed;
flat varying float vPedTraits;
flat varying float vPedRain;`,u=e(new En({vertexColors:!0,roughness:.82,clippingPlanes:a,clipShadows:!0}),"ped3",l=>{l.uniforms.uPedBat=s,l.vertexShader.includes("/*__JK_VLIB__*/")?l.vertexShader=r(l.vertexShader,"/*__JK_VLIB__*/",`/*__JK_VLIB__*/
${Fi}
${i}`):l.vertexShader=r(l.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Fi}
${i}`),l.vertexShader=r(l.vertexShader,"#include <beginnormal_vertex>",S5),l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",H5),l.vertexShader=r(l.vertexShader,"#include <color_vertex>",z5),l.fragmentShader=r(l.fragmentShader,"#include <common>",`#include <common>
${i}`),l.fragmentShader=r(l.fragmentShader,"#include <color_fragment>",k5),l.fragmentShader=r(l.fragmentShader,"#include <roughnessmap_fragment>",B5),l.fragmentShader=r(l.fragmentShader,"#include <aomap_fragment>",_5)}),c=e(new En({vertexColors:!0,roughness:.34,metalness:.06,side:lt,clippingPlanes:a,clipShadows:!0}),"pedUmb",l=>{l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
transformed *= smoothstep(0.88, 1.36, uZoom);`)}),f=new bc({depthPacking:fc,clippingPlanes:a});return f.userData.dynCast=!0,f.onBeforeCompile=l=>{l.uniforms.uPedBat=s,l.uniforms.uTime=o.uTime||{value:0},l.uniforms.uZoom=o.uZoom||{value:1.5},l.vertexShader=r(l.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Fi}`),l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",C5)},f.customProgramCacheKey=()=>"pedDepth",{pedMat:u,pedDepthMat:f,umbMat:c,bat:n,uPedBat:s,dispose(){u.dispose(),f.dispose(),c.dispose(),n.texture.dispose()}}}var Sl=-3601.47,Hl=4134.28,zl=.0379,lr=Math.cos(zl),fr=Math.sin(zl),t1=42.2;function Cl(e,o,t,n,s){let a=e.getLength(),r=new lo,i=new lo;return{id:s,kind:"gbk",x:Sl,z:Hl,y:o+1,base:o,count:t,speed:n,length:a,sample(u,c){let f=u/a%1;e.getPointAt(f,r),e.getPointAt((f+.4/a)%1,i),i.sub(r).normalize(),c.x=Sl+lr*r.x-fr*r.y,c.z=Hl+fr*r.x+lr*r.y,c.dx=lr*i.x-fr*i.y,c.dz=fr*i.x+lr*i.y}}}function kl(){let e=[];for(let o=0;o<5;o++){let t=140.6+o*1.9,n=168.3+o*2.3,s=new xc(0,0,t,n,0,2*Math.PI,!0);e.push(Cl(s,1.53125,84-o*5,2.35+o*.31,9e4+o))}for(let o=0;o<4;o++){let t=36.5+(2*o+.5)*1.22,n=new vc;n.moveTo(t,t1),n.lineTo(t,-t1),n.absarc(0,-t1,t,0,-Math.PI,!0),n.lineTo(-t,t1),n.absarc(0,t1,t,Math.PI,0,!0),e.push(Cl(n,1.65625,13,3.05+o*.28,90010+o))}return e}var Gi=720,Bl=380;function F5(e,o,t){let n=(r,i)=>Math.max(0,1-Math.abs(o-r)/i),s=o>=5&&o<22,a=t==="cfd"||t==="weekend";switch(e){case"gbk":return s?.2+.8*Math.max(n(7,3.5),n(17.5,3.2),t==="cfd"?n(8,4):0):.015;case"office":return a?.09:.04+.96*Math.max(n(8,3),n(12.5,2)*.82,n(17,3));case"station":return(s?.38:.09)+.62*Math.max(n(7.5,3),n(17.5,3));case"market":return .08+.92*Math.max(n(7,5),n(13,6)*.6);case"mall":return .2+.8*Math.max(n(13,5)*.82,n(19,4));case"hotel":return .34+.6*Math.max(n(9,5),n(15,4),n(19,4)*.7);case"campus":return a?.08:.04+.83*n(12,7);default:return s?.4+.6*Math.max(n(7,4),n(16,4),t==="cfd"?n(9,6):0):.06}}function I5(){let e=[["mall",-1455,1447,-1433,1447,1.42],["mall",-1395,1458,-1379,1450,1.44],["mall",-1379,1450,-1368,1426,1.44],["market",-338,568,-294,568,.06],["market",-338,573,-292,573,.06],["market",-295,577,-291,595,.06],["market",-293,552,-290,569,.06],["hotel",30,-1044,81,-1069,.06],["hotel",30,-1040,57,-1052,.06],["hotel",34,-1020,55,-1032,.06]];for(let s of[-1,1])for(let a of[51,57,65]){let r=a*s;e.push(["monas",-947,-640+r,-821,-640+r,1.46],["monas",-884+r,-687,-884+r,-593,1.46])}let o=Math.cos(.091),t=Math.sin(.091),n=(s,a)=>[-2222.5+o*s+t*a,-2372+o*a-t*s];for(let[s,a,r,i]of[[-63,27,20,27],[-54,39,43,39],[20,-15,20,37],[24,-12,24,31],[26,-12,54,-12]])e.push(["office",...n(s,a),...n(r,i),1.26]);return e}function L5(){let{pedMat:e}=Pl((o,t,n)=>(o.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,{uTime:ft.uTime,uZoom:{value:1.5},uNight:ft.uNight,uSunCol:ft.uSunCol}),s.fragmentShader=`uniform vec3 uSunCol; uniform float uNight; const float uCel=0.;
`+s.fragmentShader},o.customProgramCacheKey=()=>t,o));return e}var _l;function N5(e,o=Gi,t=cr()){_l??(_l=L5());let n=["aAnim0","aAnim1","aMeta"].map(r=>{let i=new po(new Float32Array(o*4),4);return t.setAttribute(r,i.setUsage(_o)),i}),s=ia(new St(t,_l,o));s.name="Pejalan kaki",s.receiveShadow=!0,s.instanceMatrix.setUsage(_o);let{mesh:a}=Tl(o);return ia(a).layers.set(0),e.add(s,a),{people:s,shadows:a,attrs:n}}function Fl(e,o){if(e.kind==="gbk"){let i=B(e.id,99);return Array.from({length:e.count},(u,c)=>{let f=e.id*3571+c,l=e1(f,0,Ro,.5,o);return{...l,clip:ho,scale:l.scaleY,speed:e.speed,upper:0,offset:(i+(c+B(f,12)*.72)/e.count)%1,phase:B(f,21),threshold:B(f,7)}})}let t=e.kind==="monas",n=Math.ceil(e.length/(t?2.7:e.base?2.1:4)),s=e.id*3571+1,a=()=>B(s++),r=a();return Array.from({length:n},(i,u)=>{let c=u%7<2&&u-u%7+1<n&&n>=5,f=!c&&(t||e.kind==="park")&&a()<.24,l=f?Ro:e.kind==="office"?zn:e.kind==="campus"?ts:t?an:st,d=e1(s++,0,l,.5,o),p=c?sr:f?ho:Jo,h=d.scaleY,v=(f?2.65:1.04+a()*.53)*d.speedMul,m=c?(Math.floor(u/7)*7+2.5)/n:a();return{...d,clip:p,scale:h,speed:v,idle:c,offset:Math.min(.96,m),pair:u%7===0?-1:1,lane:(t?.65:.29)+a()*(t?1.32:.25),phase:a(),upper:c?ke:a()<.11?At:0,threshold:((c?u-u%7:u)+r)/n}})}function I6(e,o){let t=new Set;function n(b){let w=Xs(b.map(([y,E,R,P,S,A=0],T)=>{let M=Math.hypot(P-E,S-R);return{id:T,kind:y,x:E,z:R,y:A+1,base:A,length:M,dx:(P-E)/M,dz:(S-R)/M}}));for(let y of w)y.box.expandByScalar(132),t.add(y);return()=>{for(let y of w)t.delete(y)}}n([...I5(),...o]);let s=kl(),a={},r=new Ft,i=new ne,u=new _e,c=new Set,f=[],l,d,p,h,v=0,m,g=!1;function x(b,w,y,E,R,P,S,A){v+=y,f.length=0;let T=S>0&&b.height<(b.eco?420*(b.range??1):1150);if(!T&&!g)return;if(w||T!==g||R!==m){for(let G of c)G.visible=!1;if(T&&(!b.eco||b.phone)&&b.visible(s[0].x,3,s[0].z,182,!1))for(let G of s)(!G.people||m!==R)&&(G.people=Fl(G,R==="friday")),G.visible=!0,c.add(G);if(T){for(let G of t)if(b.world.intersectsBox(G.box)&&!(b.eye&&G.box.distanceToPoint(b.eye)>Bl+200))for(let xe of G.items){let K=xe.length/2;b.visible(xe.x+xe.dx*K,xe.base*b.scale+1,xe.z+xe.dz*K,K+3,!1)&&((!xe.people||m!==R)&&(xe.people=Fl(xe,R==="friday")),xe.visible=!0,c.add(xe))}}for(let G of c)G.visible||(G.people=null,c.delete(G));m=R,g=T}if(!l&&!c.size)return;l??(l=N5(e));let M=P==="rain"||P==="storm";M&&(h??(h=Fc(e,Gi))),h?.reset();let{people:H,shadows:z,attrs:_}=l,[C,k,F]=_;p??(p=H.geometry);let O=b.height<(b.eco?45:90);if(O&&!d){d=Ui();for(let G of["aAnim0","aAnim1","aMeta"])d.setAttribute(G,p.getAttribute(G))}H.geometry=O?d:p;let Z=S*(P==="storm"?.16:P==="rain"?.47:1)*(b.eco?.5:1),W=0;e:for(let G of c){let xe=F5(G.kind,E,R)*Z,K=G.base*b.scale+.035;for(let j of G.people){if(W>=(b.eco?170:Gi))break e;if(j.threshold>=xe)continue;let ie=j.wave>0;ie&&(j.wave-=y,j.held=(j.held??0)+y);let q=(v-(j.held??0))*j.speed;if(G.sample)G.sample(j.offset*G.length+q,a);else{let Y=(j.offset*2+q/G.length)%2,Ee=j.idle?-j.pair:Y<1?1:-1,ce=j.idle?j.offset*G.length+j.pair*.59:(1-Math.abs(1-Y))*G.length,ze=j.idle?G.kind==="monas"?2.2:.82:Ee*j.lane*Math.min(1,ce,G.length-ce);a.x=G.x+ce*G.dx-ze*G.dz,a.z=G.z+ce*G.dz+ze*G.dx,a.dx=Ee*G.dx,a.dz=Ee*G.dz}let{x:N,z:U}=a;if(b.eye&&b.beyond(N,U,Bl)||!b.visible(N,K+1,U,1.3,!1)||A?.occupied(N,U))continue;let $=Math.atan2(-a.dz,a.dx),Q=M&&j.clip!==ho&&j.seed24%4!==0;Q&&h.draw(N,K,U,$,j.scale,j.seed24),j.x=N,j.z=U,f.push(j),r.makeRotationY($),r.scale(i.set(j.scaleX,j.scale,j.scaleZ)).setPosition(N,K,U),H.setMatrixAt(W,r),H.setColorAt(W,u.fromArray(j.rgb));let je=j.phase+(j.idle?v*.4:q/(nn[j.clip]*j.scale));C.setXYZW(W,ie?sr:j.clip,(ie?j.phase+v*.4:je)%1,0,0),k.setXYZW(W,ie?pe:Q?Oi:j.upper,ie||Q?1:j.upper?.85:0,0,0),F.setXYZW(W,j.seed24,Rl(j.ageNorm,j.buildNorm,M?1:0),j.traitWord,j.speed*.8),z.setMatrixAt(W,r.makeScale(1.6,1,1.05).setPosition(N,K+.015,U)),W++}}H.count=z.count=W,h?.commit(),Os(H),Os(z);for(let G of _)W&&(G.clearUpdateRanges(),G.addUpdateRange(0,W*4),G.needsUpdate=!0)}return Object.assign(x,{addWalks:n,seen:f})}var Qo=7964555,ur=3687498,O5=12170921,U5=new xt,G5=new We,D5=new dc({color:3489861});function dr(){let e=[],o=[],t=[],n=new Ft,s=new ne,a=new ne(0,1,0),r=new ne,i=new Fo;function u(d,p,h,v,m,g,x,b=0){n.makeRotationY(b).scale(s.set(m,g,x)).setPosition(p,v,-h),e.push(n.clone()),o.push(d)}function c(d,p,h,v,m,g,x,b){r.set(m-p,x-v,h-g);let w=r.length();i.setFromUnitVectors(a,r.normalize()),n.makeRotationFromQuaternion(i).scale(s.set(b,w,b)).setPosition((p+m)/2,(v+x)/2,-(h+g)/2),e.push(n.clone()),o.push(d)}function f(d,p,h,v,m,g){t.push(d,h,-p,v,g,-m)}function l(){let d=new fo;if(e.length){let p=ia(new St(U5,G5,e.length)),h=new _e;e.forEach((v,m)=>{p.setMatrixAt(m,v),p.setColorAt(m,h.set(o[m]))}),p.castShadow=p.receiveShadow=!0,d.add(p)}if(t.length){let p=new Ae,h=ra(t);p.setAttribute("position",new te(t,3)),d.add(Ns(new pc(p,D5),h))}return d}return{box:u,beam:c,wire:f,finish:l}}function D6(e){let{box:o,beam:t,wire:n,finish:s}=dr();_c(e,(a,r,i,u)=>{o(Qo,a+i,r+u,3.85,.21,6.4,.21),t(Qo,a+i,r+u,6.6,a,r,7,.16),o(16771250,a,r,7,.76,.19,.38,Math.atan2(u,i))});for(let a of e){let r=a.w/2,i;Y1(a,r,"major",(u,c,f)=>{if(i&&u>i.t){let l=c-i.x,d=f-i.n,p=Math.atan2(d,l),h=Math.hypot(l,d),v=(g,x)=>{let b=((g+x)/2-i.t)/(u-i.t),w=(x-g)*h/(u-i.t);if(w<.3)return;let y=i.x+b*l,E=i.n+b*d;if(a.w>=16&&o(10395286,y,E,1.47,w+.08,.69,.53,p),a.w<=16)for(let R of[-1,1]){let P=R*(r+.76);o(O5,y-P*Math.sin(p),E+P*Math.cos(p),1.01,w+.18,.58,1.65,p);let S=R*(r+.16);w>5&&o(ur,y-S*Math.sin(p),E+S*Math.cos(p),1.32,w,.05,.26,p)}if(a.w<=12&&w>=28){let R=Math.ceil(w/43),P=Math.sin(p),S=Math.cos(p),A=y-(w/2-2)*S-(r+1.23)*P,T=E-(w/2-2)*P+(r+1.23)*S,M=(w-4)/R;for(let H=0;H<=R;H++){let z=A+H*M*S,_=T+H*M*P;if(o(Qo,z,_,5.23,.24,8.12,.24),o(ur,z,_,8.76,.16,.19,1.8,p),!!H)for(let C of[-.7,0,.7])for(let k=0;k<5;k++){let F=z-C*P-M*S*k/5,O=_+C*S-M*P*k/5;n(F,O,8.93-.12*k*(5-k),F-M*S/5,O-M*P/5,8.93-.12*(k+1)*(4-k))}}o(2125911,A+2*S,T+2*P,1.87,.74,1.1,.65,p),o(16760628,A+2*S,T+2*P,2.46,.84,.16,.75,p)}},m=i.t;for(let[g,x]of a.gaps??[])if(!(x<=m)){if(g>=u)break;v(m,g),m=x}v(m,u)}i={t:u,x:c,n:f}})}return s()}function Il(e){let{box:o,beam:t,finish:n}=dr();for(let{sections:s}of e){let a=23;for(let r=1;r<s.length;r++){let[i,u,c,f,l]=s[r-1],[d,p,h,v,m]=s[r],g=Math.hypot(d-i,p-u);if(c||h||!g){a=23;continue}for(t(12105129,i-f,u-l,1.56,d-v,p-m,1.56,.69);a<g;a+=46){let x=a/g,b=i+(d-i)*x,w=u+(p-u)*x,y=f+(v-f)*x,E=l+(m-l)*x;o(Qo,b+y,w+E,5.2,.23,8.45,.23),t(Qo,b+y,w+E,9.18,b+y*.57,w+E*.57,9.8,.19),o(16771250,b+y*.57,w+E*.57,9.8,.88,.22,.49,Math.atan2(E,y))}a-=g}}return n()}function K6(e,o,t){let{box:n,wire:s,beam:a,finish:r}=dr();for(let{pts:i,cutStart:u,cutEnd:c,offset:f=0}of e){let l=f;for(let d=2;d<i.length;d+=2){let p=i[d-2],h=i[d-1],v=i[d]-p,m=i[d+1]-h,g=Math.hypot(v,m);if(!g)continue;let x=Math.atan2(m,v),b=-m/g,w=v/g,y=u&&d===2?g/2:0,E=c&&d===i.length-2?g/2:g,R=y;for(let P=Math.ceil((l+y-19)/42);;P++){let S=Math.min(E,P*42+19-l),A=p+S*v/g,T=h+S*m/g,M=o(A,T),H=p+R*v/g,z=h+R*m/g,_=o(H,z);for(let C of[-2.05,2.05])s(H+b*C,z+w*C,_+5.5,A+b*C,T+w*C,M+5.5),s(H+b*C,z+w*C,_+6.3,A+b*C,T+w*C,M+6.3);if(S===E)break;if(!t.some(C=>(A-C.x)**2+(T-C.n)**2<(C.radius??100)**2)){n(Qo,A,T,M+7,.28,.34,10.6,x);for(let C of[-1,1]){let k=C*4.8;n(Qo,A+b*k,T+w*k,M+3.1,.28,8,.28,x),a(Qo,A+b*k,T+w*k,M+5.3,A+b*k*.7,T+w*k*.7,M+7,.14),n(ur,A+b*C*2.05,T+w*C*2.05,M+6.25,.15,1.5,.15)}}R=S}l+=g}}return r()}var K5=9;function W5([e,o,t],[n,s,a],r=Ac){let i=t+r(e,-o),u=a+r(n,-s),c=[[e,o,t]];for(let f=1;f<8;f++){let l=f/8,d=e+(n-e)*l,p=o+(s-o)*l;c.push([d,p,Math.max(K5,i+(u-i)*l-30*l*(1-l)-r(d,-p))])}return c.push([n,s,a]),c}function W6(e,o,t,n){let s=new Map,a=[];for(let[i,u,c,f,l]of t){let d=[];for(let[p,h]of[[i,u],[c,f]]){let v=p+","+h;if(!s.has(v)){let m={x:p,n:h,h:l?52:34,angle:Math.atan2(f-u,c-i)};s.set(v,m),a.push({pts:[p,h],tower:m})}d.push(s.get(v))}a.push({pts:[i,u,c,f],ends:d})}function r({x:i,n:u,h:c,angle:f},l,d){let p=l*(d===1?.18:.145)*c;return[i-p*Math.sin(f),u+p*Math.cos(f),c*(.62+d*.15)]}o.batch(e,a,i=>Cc(i.pts,56,12),(i,u)=>{let c=u%4,{box:f,beam:l,wire:d,finish:p}=dr();for(let{tower:h,ends:v}of i)if(h){let{x:m,n:g,h:x,angle:b}=h;if(n?.("tower",[m,g]))continue;let w=(y,E,R)=>[m+y*(x-R)*.09,g+E*(x-R)*.09,R];for(let y of[-1,1])for(let E of[-1,1])if(l(Qo,...w(y,E,0),m,g,x,.43),c===2)for(let R=0;R<6;R++){let P=R*x/7,S=P+x/7;l(Qo,...w(y,E,P),...w(-y,E,S),.16),l(Qo,...w(y,E,P),...w(y,-E,S),.16)}for(let y=0;y<3;y++)for(let E of[-1,1]){let[R,P,S]=r(h,E,y);l(Qo,m,g,S+1.3,R,P,S+1.3,.36),l(Qo,m,g,S+3.4,R,P,S+1.3,.22),f(ur,R,P,S+.65,.39,1.38,.39,b)}}else for(let m=0;m<3;m++)for(let g of[-1,1]){let[x,b,w]=r(v[0],g,m),y=Math.cos(v[0].angle-v[1].angle)<0,[E,R,P]=r(v[1],y?-g:g,m);W5([x,b,w],[E,R,P]).reduce((S,A)=>(d(...S,...A),A))}return p()},{level:i=>i.height>(i.eco?950:2600)?0:(i.height<750?2:1)+Ec.version*4},1400)}var pr=1.2;function Ll(e,o){return e<0?pr+e:pr+e*o+pr*(o-1)*Math.min(1,e/2)}function j5(e,[o,t,n,s]){let a=Math.abs(o),r=(a*3.5+(a===1?1.5:1))/2,i=[],u=0,c=2;for(let l=2;l<e.length;l+=2){let d=e[l-2],p=e[l-1],h=e[l]-d,v=e[l+1]-p,m=Math.hypot(h,v);if(!m)continue;let g=u+m,x=u;for(;x<g;){for(;c<n.length-2&&n[c]<=x+.005;)c+=2;let b=at.clamp((x-n[c-2])/(n[c]-n[c-2]),0,1),w=(x-u)/m,y=d+h*w,E=p+v*w,R=Rc(y,E,!0),P=R||at.lerp(n[c-1],n[c+1],b);i.push([y,E,P]);let S=c<n.length-2?Math.min(g,n[c]):g,A=R||Pc(y,E)?5:P||n[c+1]?9:80;x=S-x>A?x+(S-x)/Math.ceil((S-x)/A):S,g-x<.01&&(x=g)}u=g}i.push([e.at(-2),e.at(-1),n.at(-1)]);let f=(l,d)=>{let p=d[0]-l[0],h=d[1]-l[1],v=Math.hypot(p,h);return[-h/v,p/v]};for(let l=0;l<i.length;l++){let d=i[l],p=l?f(i[l-1],d):f(d,i[1]),h=l+1<i.length?f(d,i[l+1]):p,v=r/Math.max(.85,1+p[0]*h[0]+p[1]*h[1]);d.push((p[0]+h[0])*v,(p[1]+h[1])*v)}return{sections:i,lanes:t?0:a,twoWay:o<0,regional:!0,outer:!0,blocked:s}}function V5(e){for(let o of e)if(o.cm){let t=[0,0,0,0,0],n=o.cm;o.sections=[];for(let s=0;s<n.length;s+=5)o.sections.push(t.map((a,r)=>(t[r]=a+n[s+r])/100));delete o.cm}return e}async function J6(){let e=await fetch(ca("data/flyovers.bin.gz"));if(!e.ok)throw Error("Gagal memuat jalan layang");return V5(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json())}var Di=[[-1,0],[1,0],[1,0],[.84,-1],[.84,-1],[-.84,-1],[-.84,-1],[-1,0]],q5=[...Di,[.96,0],[.96,.68],[.96,.68],[1,.68],[1,.68],[1,0],[-1,0],[-1,.68],[-1,.68],[-.96,.68],[-.96,.68],[-.96,0]],Y5=Di.slice(0,2);function Q6(e,o=[]){e=e.map(r=>({...r,sections:r.sections.map(i=>i.slice())}));let t=new Map,n=e.map(({sections:r})=>{for(let i of[r[0],r.at(-1)]){let u=i[0]+","+i[1];t.has(u)||t.set(u,[]),t.get(u).push(i)}return{pts:r.flatMap(i=>[i[0],i[1]]),high:r.map(i=>i[2]),w:2*Math.hypot(r[0][3],r[0][4])}}),s=n.concat(o);for(let{pts:r,w:i,high:u}of pi(s,10)){let c=Math.hypot(r[2]-r[0],r[3]-r[1]),f=j5(r,[Math.max(1,Math.round((i-1)/3.5)),0,[0,u[0],c,u[1]]]);e.push(f),n.push({pts:r,w:i,high:u});for(let l of[f.sections[0],f.sections.at(-1)])t.get(l[0]+","+l[1])?.push(l)}Bc(n.concat(o));let a=new Set;for(let r of t.values()){if(r.length>2&&a.add(r[0]),r.length!==2)continue;let[i,u]=r;if(Math.abs(i[2]-u[2])>.1)continue;let c=Math.hypot(i[3],i[4]),f=Math.hypot(u[3],u[4]),l=(i[3]*u[3]+i[4]*u[4])/(c*f),d=Math.sign(l);if(Math.abs(l)<.5){a.add(i);continue}for(let p of[3,4])i[p]=(i[p]/c+d*u[p]/f)*(c+f)/2/(1+Math.abs(l)),u[p]=d*i[p]}return e.map((r,i)=>{let u=[r.sections[0],r.sections.at(-1)].filter(v=>a.has(v));u.length&&(r.joints=u);let c=n[i].gaps;if(!c)return r;let f=c.flatMap(([v,m])=>[v-.3,v,m,m+.3]),l=[],d,p=0,h=0;for(let v of r.sections){let m=d?Math.hypot(v[0]-d[0],v[1]-d[1]):0;for(;h<f.length&&f[h]<=p+m;){let g=f[h++];g>p&&g<p+m&&l.push([...v.map((x,b)=>d[b]+(x-d[b])*(g-p)/m),h%4<2?1:0])}l.push([...v,h%4<2?1:0]),p+=m,d=v}return{...r,sections:l}})}function X5(e,o=1,t=!0){let n=[],s=[],a=[],r=[];function i(c,f,l){let d=n.length/3;for(let[p,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(c+p,0,-f+h,c+p,l-.5,-f+h),s.push(0,0,0,0,0,0),r.push(0,0);for(let p=0;p<8;p+=2){let h=d+p,v=d+(p+2)%8;a.push(h,h+1,v,v,h+1,v+1)}}for(let{sections:c,lanes:f,regional:l,outer:d,blocked:p=[],joints:h=[]}of e){for(let[E,R,P,S,A]of h){let T=n.length/3,M=Math.hypot(S,A),H=Ll(P,o);for(let z=0;z<12;z++){let _=z*Math.PI/6;n.push(E+M*Math.cos(_),H,-R-M*Math.sin(_)),s.push(0,0,1),r.push(0),z>1&&a.push(T,T+z-1,T+z)}}let v=0,m,g=20,x,b=0,w=d&&c.every(E=>E[2]===0),y=!t||w?Y5:l?q5:Di;for(let E of c){let[R,P,S,A,T]=E,M=Ll(S,o);m&&(v+=Math.hypot(R-m[0],P-m[1]));let H=n.length/3;for(let z=0;z<y.length;z++){let[_,C]=y[z];if(d&&S<=0&&z>=2&&(_=z<=4?1:z<=7?-1:_,C=z===3||z===6?pr-M:0),z>=8&&E[5]===0&&(C=0,_=Math.sign(_)),n.push(R+_*A,M+C,-P-_*T),r.push(E[5]??1),s.push(v,_,z<2?Math.max(1,f):0),m&&z%2===0){if(d&&z>=2&&S<=0&&m[2]<=0&&(z!==2&&z!==6||!S&&!m[2]))continue;a.push(x+z,H+z,H+z+1,x+z,H+z+1,x+z+1)}}for(;b<p.length&&v>p[b+1];)b+=2;t&&l&&S>3&&v>=g&&(b===p.length||v<p[b])&&(i(R,P,M),g=v+36),x=H,m=E}}let u=new Ae;return u.userData.home=ra(n),u.setAttribute("position",new te(n,3)),u.setAttribute("aPaint",new K1(r,1)),u.setAttribute("aRd",new te(s,3)),u.setIndex(a),u.computeVertexNormals(),u}function eh(e){let o=new Map,t=(n,s)=>Math.floor(n/32)*1e4+Math.floor(s/32);for(let{sections:n,busOnly:s}of e)for(let a=1;a<n.length;a++){let[r,i,,u,c]=n[a-1],[f,l,,d,p]=n[a],h=Math.hypot(f-r,l-i);if(!h)continue;let v=Math.max(Math.hypot(u,c),Math.hypot(d,p)),m={x:r,n:i,r:v,len:h,dx:(f-r)/h,dn:(l-i)/h,busOnly:s};for(let g=Math.min(r,f)-v-5;g<=Math.max(r,f)+v+37;g+=32)for(let x=Math.min(i,l)-v-5;x<=Math.max(i,l)+v+37;x+=32){let b=t(g,x);o.has(b)||o.set(b,[]),o.get(b).push(m)}}return(n,s,a,r)=>{let i=o.get(t(n,s));if(!i)return!1;let u=a===void 0;for(let c of i){let f=n-c.x,l=s-c.n,d=f*c.dx+l*c.dn;if(!(d<-1||d>c.len+1||Math.abs(f*c.dn-l*c.dx)>c.r+(u?4:0))&&(u||!c.busOnly&&Math.abs(a*c.dx+r*c.dn)>.9))return!0}return!1}}var Nl=new wo({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:uc});function th(e){return e.stencilWrite=!0,e.stencilRef=1,e.stencilFunc=fi,e}var Ol=Nl.clone();Object.assign(Ol,{stencilRef:2,stencilWriteMask:2});function oh(e){return e.stencilWrite=!0,e.stencilRef=2,e.stencilFuncMask=2,e.stencilFunc=fi,e}function nh(e,o){let t=new He(new Ve(e,o).rotateX(-Math.PI/2),Ol);return t.renderOrder=-10,t}function Z5(e){let o=[],t=[];for(let{sections:s}of e)for(let a=1;a<s.length;a++){let r=s[a-1],i=s[a];if(r[2]>=0&&i[2]>=0)continue;let u=o.length/3;for(let[c,f,,l,d]of[r,i])o.push(c-l,0,-f+d,c+l,0,-f-d);t.push(u,u+2,u+3,u,u+3,u+1)}if(!t.length)return null;let n=new Ae;return n.userData.home=ra(o),n.setAttribute("position",new te(o,3)),n.setIndex(t),n}var $5=$c("#484b50","flyover",2);function ah(e,o,t){let n=t[0]?.outer?15001:12e3,s=({sections:r})=>{let i=new sa,u=new ne;for(let[c,f,l,d,p]of r)i.expandByPoint(u.set(c+d,l,-f-p)),i.expandByPoint(u.set(c-d,l,-f+p));return i.min.y=Math.min(0,i.min.y),i.expandByScalar(3)},a=t.filter(r=>r.outer&&!r.twoWay&&r.lanes>=3);a.length&&o.batch(e,a,r=>s(r).expandByScalar(9),Il,{level:r=>r.height<(r.eco?430:1050)?1:0},780),o.batch(e,t,s,(r,i)=>{let u=X5(r,Math.abs(i),i>0),c=Ns(new He(u,$5),u.userData.home);c.castShadow=c.receiveShadow=!0;let f=Z5(r);if(f){let l=Ns(new He(f,Nl),f.userData.home);l.renderOrder=-10,l.position.sub(c.position),c.add(l)}return c},{scaled:!0,level:r=>r.height>=n?0:r.height>3400?-r.scale:r.scale},800)}var ss=15854555,n1=11949364,Wi=4608608,hr=3499904,o1=13801538,ba=new Ce(.5,.5,1,28),ga=new Yo(.5,24,16),J5=new Yo(.5,24,10,0,Math.PI*2,0,Math.PI/2),Ul=new Kt(.7071,1,4).rotateY(Math.PI/4),Ki=new Kt(.5,1,8),Q5=new Wt(.5,0),eu=new x0(.5,.018,5,56),_n=Math.PI*2;function Gl(e,o){let t=e.frame(0,0,0),n=(f,l,d,p,h,v,m,g,x=0)=>e.shape(f,l,d,p,h,v,m,g,x);function s(f,l,d,p){let h=new ne(...l),v=new ne(...d),m=v.clone().sub(h),g=m.length(),x=h.add(v).multiplyScalar(.5),b=new Fo().setFromUnitVectors(new ne(0,1,0),m.normalize()),w=new Ce(p,p,g,o?7:4).applyQuaternion(b);n(w,f,x.x,x.y,x.z,1,1,1),w.dispose()}function a(f,l,d,p,h,v=0,m="#24475c"){if(!o||typeof document>"u")return;let g=Ys(f,m,h,h*.16);g.position.set(l,d,p),g.rotation.y=v,e.group.add(g)}function r(f,l,d,p,h,v=ss,m=n1,g=0,x=.4){let b=e.frame(f,l,g);b(v,0,x+h/2,0,d,h,p),m?n(Ul,m,f,x+h+Math.min(h*.3,4),l,d+2,Math.min(h*.6,8),p+2,g):b(Wi,0,x+h,0,d+.6,.55,p+.6);let w=Math.max(1,Math.round(h/4));for(let y of[-1,1]){if(!o){b(hr,0,x+h*.5,y*p/2,d*.9,h*.58,.24);continue}for(let R=0;R<w;R++)b(hr,0,x+h*(R+.53)/w,y*p/2,d*.94,h*.63/w,.21),m||b(v,0,x+h*(R+.2)/w,y*(p/2+.3),d,.3,.9);let E=Math.max(1,Math.floor(d/4));for(let R=0;R<=E;R++)b(v,(R/E-.5)*d*.95,x+h/2,y*(p/2+.1),m?1.1:.44,h,.45)}}function i(f,l,d=9){t(6899769,f,d*.34,l,.55,d*.68,.55),n(Q5,Math.sin(f)>0?3830337:6460744,f,d*.8,l,d*.68,d*.8,d*.66)}function u(f,l,d,p){n(ba,11844244,f,.65,l,d+3,.8,p+3),e.shape(ba,3378587,f,1,l,d,.3,p,0,!0)}function c(f,l){var v;let d=w0(0,0);f(Gl(d,o));let p=d.finish();e.group.add(p);let h=(m,g=8)=>l(p,m,g);((v=e.group.userData).ticks??(v.ticks=[])).push(h),h(0)}return{m:e,box:t,light:e.frame(0,0,0,!0),beam:s,shape:n,building:r,tree:i,lake:u,text:a,detail:o,frame:e.frame,actor:c}}function ch(e,o,t,n){let{shape:s,beam:a,box:r,detail:i}=e,u=n+5;for(let f of[-1,1]){s(eu,ss,o,u,t+f*1.7,2*n,2*n,20);for(let l of[-1,1])a(12798001,[o+l*n*.49,1,t+f*5],[o,u,t+f*2],.78)}let c=i?24:12;for(let f=0;f<c;f++){let l=_n*f/c,d=o+Math.cos(l)*n,p=u+Math.sin(l)*n;a(ss,[o,u,t],[d,p,t],.17),r([13846578,14920245,2525355][f%3],d,p-1,t,2.7,2.4,4.3),r(3691874,d,p-.8,t,2.82,1,4.35)}s(ga,o1,o,u,t,6,6,5)}function lh(e,o){let{box:t,shape:n,beam:s,tree:a,building:r,lake:i,detail:u,text:c}=e;if(o==="keong"){n(ba,14008212,0,3,0,76,6,45);for(let f=0;f<9;f++){let l=47-4*f;n(J5,f%2?16168736:15048994,-14+5.8*f,5,0,l*.71,l*1.4,l)}for(let f=0;f<4;f++)n(ga,f%2?15185977:12284183,-14,13,19+f*.65,24-5*f,24-5*f,8);t(hr,13,4,19,28,6,4),c("KEONG EMAS",14,5,21.2,18)}else if(o==="pagoda"){let f=function(l,d,p){let h=[Math.sin(l),Math.cos(l)];t(o1,h[0]*d/2,p+1.7,h[1]*d/2,.5,3.4,.5),u&&n(ga,o1,h[0]*(d+6)/2,p+3,h[1]*(d+6)/2,.85,1.2,.85)};n(ba,14603969,0,1.4,0,33,2.8,33);for(let l=0;l<8;l++){let d=17-l*1.12,p=3+l*4.6;n(ba,11677985,0,p+2,0,d,4.2,d),n(Ki,3296848,0,p+5,0,d+6,4.5,d+6);for(let h=0;h<8;h++){let v=_n*h/8;f(v,d,p)}}n(Ki,o1,0,43,0,2,9,2)}else if(o==="devoyage"){i(0,0,72,24);for(let f=-4;f<=4;f++)r(f*8,-18,7.7,10,8+2*Math.cos(f),[15055976,8627883,13730920][(f+6)%3],n1);for(let f of[-1,1])for(let l of[-1,1])s(Wi,[f*7,0,22+l*7],[0,33,22],.72);for(let f=0;f<3;f++)t(Wi,0,9+f*10,22,12-f*4,.92,12-f*4);r(-30,18,10,10,13);for(let f of[-1,1])s(ss,[-30-f*7,6,24],[-30+f*7,20,24],.65)}else{for(let f=0;f<(u?40:20);f++){let l=_n*f/(u?40:20);a((65+4*Math.cos(f*5))*Math.cos(l),(45+4*Math.sin(f*7))*Math.sin(l),7+4*Math.sin(f*2)**2)}for(let f=0;f<32;f++){let l=_n*f/32;s(13156001,[57*Math.cos(l),.6,39*Math.sin(l)],[57*Math.cos(l+_n/32),.6,39*Math.sin(l+_n/32)],1.5)}if(o==="elephants"){i(-28,0,39,27);for(let f=-2;f<=2;f++){let l=f*19;n(ba,14797475,l,3.5,-28,13,7,13),n(Ki,8545606,l,9,-28,18,6,18);for(let d=0;d<6;d++)t(5719865,l+6.5*Math.sin(d*_n/6),4,-28+6.5*Math.cos(d*_n/6),.68,7,.68)}for(let[f,l]of[[16,-8],[34,3],[13,9]]){n(ga,8880509,f,3,l,4,4.3,6),n(ga,8880509,f,3.7,l+2.7,3.2,3,3);for(let p of[-1,1]){n(ga,8880509,f+p*1.7,4,l+2.4,2,2.8,1.2);for(let h of[-1,1])n(ba,8880509,f+p,1.5,l+h*1.35,.9,2.5,.9)}s(8880509,[f,4,l+3],[f,1.5,l+4.8],.44)}}else{i(0,1,73,33);for(let f=-3;f<=3;f++)for(let l=0;l<3;l++)a(f*11,26+l*7,7);for(let f=0;f<6;f++)t(12160604,0,2+f*3,-28,32-f*4,3.2,22-f*2);t(7062221,0,9,-16,5,17,1);for(let f=0;f<3;f++)n(ga,[n1,o1,6588726][f],24+7*f,5,-22,8,9,8)}}}function fh(e,o){let{box:t,shape:n,building:s,text:a}=e;if(o==="rector"){s(0,0,39,39,29,11627599,null);for(let r=0;r<3;r++)n(Ul,6569526,0,33+6*r,0,48-r*13,11,48-r*13);for(let r of[-1,1])for(let i=-2;i<=2;i++)t(12547924,i*8,15,r*20,1.9,30,1.5);a("UNIVERSITAS INDONESIA",0,24,21,21)}else{for(let r of[-1,1])s(r*35,0,19,103,19,14199685,null),s(0,r*46,53,13,17,15255718,null);for(let r=-20;r<=20;r++)t(11827286,2*r,12,54,.9,22,2);t(11827286,0,23,54,83,1.2,3),a("UIII",0,17,55.3,15)}}function uh(e,o){let{building:t,box:n,lake:s,tree:a,text:r}=e;if(o==="aston"){for(let l of[-1,1])t(l*32,0,20,64,24,14599572,n1);t(0,-23,46,18,18,ss,n1),s(0,10,24,39);for(let l=-2;l<=2;l++)a(-17,9+l*9,7);r("ASTON BOGOR",0,14,-13.6,16);return}let i=o==="hilton",u=i?63:68,c=i?1:22,f=47;t(0,0,f,17,u,i?9663576:ss,null,0,c);for(let l=-2;l<=2;l++)n(i?5521207:4810881,l*f/5,u/2+c,9.2,1.8,u,1);n(hr,0,u+c,0,f+1,5,18.5),r(i?"DoubleTree":"NOVOTEL",0,u+c,9.4,18)}function dh(e,o){let t=w0(e.x,e.z),n=Gl(t,o),s=Mc(e.id),a=s?.heights?s:null,r=a&&(e.base??di(a,e.x,e.z)),i=Math.cos(e.angle??0),u=Math.sin(e.angle??0);n.ground=a?(f,l)=>di(a,e.x+f*i+l*u,e.z-f*u+l*i)-r:()=>0,e.draw(n,e.id);let c=t.finish();return c.name=e.name,c.rotation.y=e.angle,a?Hc(c,a,r):Sc(c)}var Su={};Bs(Su,{GOAL:()=>rf,KICK:()=>mo,LOOP:()=>Ra,TUNNEL:()=>wa,WHISTLE:()=>Qe,ballAt:()=>Ar,boardText:()=>$l,cues:()=>Ea,draw:()=>wu,flares:()=>wr,goals:()=>Wo,live:()=>Au,manAt:()=>Jl,match:()=>Xi,minuteAt:()=>Zl,mood:()=>cf,place:()=>Aa,roundTime:()=>ls,scoreAt:()=>Xl,seats:()=>ef,sounds:()=>Pu,station:()=>af,tiers:()=>G0,traffic:()=>Tu});var Aa=[-3601.47,4134.28,1.66,-2.1715,150,180,60,20,35,"Stadion Utama Gelora Bung Karno",{reach:560,far:4200,detail:1700,view:[-3606,4122,140,32,40,10],portrait:[-3600,4126,150,24,43,8],start:19.5}],Ot=Math.PI,xo=2*Ot,{sin:Lt,cos:so,min:rn,max:Ko,abs:is,floor:cn,hypot:Go,exp:tu}=Math,Do=(e,o=0,t=1)=>rn(t,Ko(o,e)),Vt=(e,o,t)=>e+(o-e)*t,Tr=(e,o)=>(e%o+o)%o,It=(e,o,t)=>{let n=Do((e-o)/(t-o));return n*n*(3-2*n)},sn=(e,o,t,n=2,s=2)=>It(e,o,o+n)*(1-It(e,t,t+s)),Ta=Aa[2],ql=1.83,s1=.15,Ra=180,mo=18,Qe=127,wa=[-60.6,0],Ma=0,Dl=1,Yl=[[18,0,9,0,0],[19.3,0,6,3,-9],[21.4,0,3,9,-27],[23.8,0,4,27,-15],[26,0,7,17,3],[28.4,0,10,28,20],[31,0,10,29,38],[33.4,0,9,2,43],[34.3,"goal",0,-2.2,1.5],[47,1,9,0,0],[48.4,1,6,-3,10],[50.6,1,1,-19,19],[53,1,8,-25,0],[55.6,1,8,-27,-19],[57.6,0,2,-13,-35],[59.8,0,5,-16,-17],[62.2,0,8,-25,6],[64.6,0,8,-24,25],[66.6,0,6,-7,31],[67.8,1,0,2.6,49.6],[71,1,3,14,31],[73.2,1,7,13,13],[75.4,1,10,25,-9],[78,1,10,23,-29],[80,1,9,3,-41],[80.9,"goal",1,2.5,.9],[92,0,9,0,0],[93.2,0,7,6,-9],[95.2,0,2,-9,-25],[97.4,0,1,-26,-12],[99.6,0,5,-16,5],[101.6,0,8,-27,20],[103.8,0,8,-26,34],[105.4,0,6,-10,31],[107,0,10,17,36],[108.6,0,9,3,43],[109.4,"goal",0,2.4,1.9],[121,1,9,0,0],[122.4,1,6,3,8],[124.4,1,5,-14,14],[126.4,1,7,8,10]],Wo=Yl.filter(e=>e[1]==="goal").map(([e,,o])=>({t:e,team:o})),yr=[18,47,92,121],ls=e=>Tr(e,Ra);function Xl(e){let o=0,t=0;if(e<174)for(let n of Wo)e>=n.t&&(n.team===Ma?o++:t++);return[o,t]}var Zl=e=>e<mo||e>=174?0:rn(90,cn((e-mo)/(Qe-mo)*90)+1);function $l(e){for(let o of Wo)if(e>=o.t&&e<o.t+7)return o.team===Ma?"GOOOL!":"GOL TAMU";return e<mo||e>=160?"SELAMAT DATANG":e<Qe?Zl(e)+"'":e<132?"PELUIT AKHIR":"TERIMA KASIH"}var Kl=[[0,-49.5],[-24,-22],[-8,-27],[8,-27],[24,-22],[-14,-6],[0,-11],[14,-6],[-24,13],[0,17],[24,13]],c0=.1,Oo=Ra/c0,Xt=25,Uo=5,ji=e=>e<22?[(e<11?-1:1)*(3.3+1.25*(e%11)),3]:[(e-23)*1.25,3],ou=e=>e===0?[-27,46]:e===1?[26,-46]:[-28,45],Vi;function Xi(){if(Vi)return Vi;let e=new Float32Array((Oo+1)*Xt*Uo),o=new Float32Array((Oo+1)*3),t=Array.from({length:Xt},(p,h)=>ji(h)),n=t.map(()=>[0,0]),s=[0,0],a=Yl.map(p=>p[1]==="goal"?{t:p[0],goal:!0,x:p[3],y:p[4],z:p[2]===Ma?54:-54}:{t:p[0],man:p[1]*11+p[2],x:p[3],z:p[4]}),r=[];for(let p=0;p<=Oo;p++){let h=p*c0,v=a.findLastIndex(E=>E.t<=h),m=a[Ko(0,v)],g=a[rn(a.length-1,Ko(0,v)+1)],x=yr.some(E=>h>=E&&h<(Wo.find(R=>R.t>E)?.t??Qe)),b=m===g||h<m.t?0:It(h,m.t,g.t),w=x?Vt(m.x,g.x,b):0,y=x?Vt(m.z,g.z,b):0;r.push([w,y])}let i=p=>r[Do(Math.round(p/c0),0,Oo)],u=(p,h)=>{let v=cn(p/11),m=p%11,g=v===Ma?1:-1;if(h<11.5||h>=160)return h>=160&&h<161+.42*m+(p>21?.2:0)?wa:ji(p);if(p>=22){if(h>=Qe+7)return wa;let[_,C]=i(h+.4);if(p===22)return h<mo||h>=Qe?[4,6]:[_*.7+7,C*.75-g*4];let k=p===23?1:-1;return[k*35.1,k>0?Do(C,0,48):Do(C,-48,0)]}if(h>=Qe)return v===Dl?h<Qe+3?[t[p][0],t[p][1]]:wa:h<143?[-19+m*3.2,-59]:wa;let x=Wo.findLast(_=>h>=_.t),b=x?h-x.t:99,w=Wo.indexOf(x),y=yr.find(_=>_>h);if(x&&b<6.2&&y!==void 0){if(v===x.team&&m){let[_,C]=ou(w),k=Go(_-t[p][0],C-t[p][1]);if(m===9)return[_,C];if(m>4||k<46)return[_+2.1*so(m*.7),C+2.1*Lt(m*.7)]}return[t[p][0]*.995,t[p][1]*.995]}let[E,R]=i(h+.5),[P,S]=Kl[m];if(y!==void 0&&(x?b<99&&h>=x.t:h<mo))return a.find(C=>C.t===y)?.man===p?[-.3,-g*.5]:[P*.9,m?g*rn(S*.9-2,m===9?-11:-3):-g*48];let T=a.findLast(_=>_.t<=h+.5&&!_.goal)?.man<11?Ma:Dl,M=T===v?6:-3;if(!m)return[Do(E*.13,-3,3),-g*(49.6-Ko(0,R*g)*.17)];let H=Do(P*(T===v?1:.78)+E*.3+1.4*Lt(h*.5+p*2.1),-32,32),z=Do(g*(S+M)+R*.52+1.4*so(h*.43+p*1.7),-47,47);return[H,z]},c=-1;for(let p=0;p<=Oo;p++){let h=p*c0,[v,m]=i(h),g=yr.some(y=>h>=y&&h<(Wo.find(E=>E.t>y)?.t??Qe)),x=a.findLast(y=>y.t<=h+.6&&!y.goal)?.man??0,b=x<11?11:0,w=1e9;if(c=-1,g)for(let y=b+1;y<b+11;y++){let E=Go(t[y][0]-v,t[y][1]-m);E<w&&(w=E,c=y)}for(let y=0;y<Xt;y++){let E=t[y],R=n[y];if([s[0],s[1]]=u(y,h),y===c){let C=b?1:-1;s[0]=v*.94+1.2,s[1]=Do(m+C*2.6,-49,49)}if(g||h<mo&&h>mo-3)for(let C of a){if(C.man!==y)continue;let k=a[a.indexOf(C)+1]?.t??C.t+1,F=Go(C.x-Kl[y%11][0],C.z)>22?8.5:4.6,O=a[a.indexOf(C)-1],Z=O?.man===y?O.t:C.t-F,W=It(h,Z,Vt(Z,C.t,.6))*(1-It(h,k-.4,k+1.6));s[0]=Vt(s[0],C.x,W),s[1]=Vt(s[1],C.z,W)}let P=s[0]-E[0],S=s[1]-E[1],A=Go(P,S),T=h<mo?4.6:h>=Qe?5.4:7.6,M=rn(T,A*1.7),H=A?P/A*M-R[0]:-R[0],z=A?S/A*M-R[1]:-R[1],_=rn(1,9*c0/(Go(H,z)||1));R[0]+=H*_,R[1]+=z*_}for(let y=0;y<Xt;y++)for(let E=y+1;E<Xt;E++){let R=t[y][0]-t[E][0],P=t[y][1]-t[E][1],S=Go(R,P)||.01;if(S>1.15||t[y][0]<-56)continue;let A=(1.15-S)/S*.35;t[y][0]+=R*A,t[y][1]+=P*A,t[E][0]-=R*A,t[E][1]-=P*A}for(let y=0;y<Xt;y++){let E=t[y],R=n[y],P=(p*Xt+y)*Uo;p&&(E[0]+=R[0]*c0,E[1]+=R[1]*c0);let S=ji(y),A=It(h,Ra-2,Ra-.2);e[P]=Vt(E[0],S[0],A),e[P+1]=Vt(E[1],S[1],A)}}for(let p=0;p<Xt;p++){let h=-Ot/2,v=0;for(let g=0;g<=Oo;g++){let x=(g*Xt+p)*Uo,b=Ko(0,g-2)*Xt*Uo+p*Uo,w=rn(Oo,g+2)*Xt*Uo+p*Uo,y=g*c0,E=e[w]-e[b],R=e[w+1]-e[b+1],P=Go(E,R)/(4*c0),[S,A]=i(y),T=y<11||y>174?-Ot/2:y>=Qe&&y<143&&p<11?Ot/2:Math.atan2(-(A-e[x+1]),S-e[x]);P>.9&&(T=Math.atan2(-R,E));let M=Tr(T-h+Ot,xo)-Ot;g&&(h+=Do(M*.35,-.6,.6)),g&&(v+=Go(e[x]-e[x-Xt*Uo],e[x+1]-e[x-Xt*Uo+1])),e[x+2]=h,e[x+3]=v,e[x+4]=P}let m=(Oo*Xt+p)*Uo;for(let g=Oo-15;g<=Oo;g++){let x=(g*Xt+p)*Uo,b=Math.round((e[m+2]+Ot/2)/xo)*xo-Ot/2;e[x+2]=Vt(e[x+2],b,(g-Oo+15)/15)}}let f=(p,h,v)=>{let m=Do(Math.round(h/c0),0,Oo),g=(m*Xt+p)*Uo;return v[0]=e[g]+.75*so(e[g+2]),v[1]=e[g+1]-.75*Lt(e[g+2]),v},l=[0,0],d=[0,0];for(let p=0;p<=Oo;p++){let h=p*c0,v=p*3,m=a.findLastIndex(E=>E.t<=h),g=a[m],x=a[m+1],b=0,w=.3,y=0;if(g?.goal){let E=h-g.t,R=It(E,7,10.6);b=Vt(g.x,0,R),y=Vt(g.z+Math.sign(g.z)*.35*It(E,0,.2),0,R),w=.3+Ko(0,g.y-4.9*E*E)*(E<.8)+5*Lt(R*Ot)}else if(g){if(f(g.man,h,l),b=l[0],y=l[1],x&&x.man!==g.man){let E=x.goal?[x.x,x.z]:f(x.man,x.t,d),R=Go(E[0]-g.x,E[1]-g.z),P=Ko(g.t+.25,x.t-Ko(.45,R/(x.goal?24:16)));if(h>P){f(g.man,P,l);let S=(h-P)/(x.t-P);b=Vt(l[0],E[0],S),y=Vt(l[1],E[1],S),w=.3+(x.goal?(x.y-.3)*S:0)+(R>20&&!x.goal?R*.13:.25)*Lt(S*Ot)}}else if(!x){let E=It(h,Qe,Qe+3);b=Vt(b,0,E),y=Vt(y,0,E)}!x&&h>Qe&&(b=Vt(8,0,It(h,Qe,Qe+3)),y=Vt(10,0,It(h,Qe,Qe+3)))}o[v]=b,o[v+1]=w,o[v+2]=y}return Vi={men:e,ball:o,plan:a}}var In=(e,o,t,n)=>{let s=ls(n)/c0,a=rn(Oo-1,cn(s)),r=s-a,i=a*o+t;return e[i]+(e[i+o]-e[i])*r};function Ar(e,o=new ne){let{ball:t}=Xi();return o.set(In(t,3,0,e),In(t,3,1,e),In(t,3,2,e))}function Jl(e,o,t={}){let{men:n}=Xi(),s=Xt*Uo,a=e*Uo;return t.x=In(n,s,a,o),t.z=In(n,s,a+1,o),t.heading=In(n,s,a+2,o),t.distance=In(n,s,a+3,o),t.speed=In(n,s,a+4,o),t}var G0=[[64,2.38],[66,3.22],[68,4.06],[70,4.92],[72,5.77],[74,6.63],[76,7.47],[78,8.31],[80,9.17],[82,9.77],[84,10.83],[86,11.89],[88,12.94],[90,14],[92,15.06],[94,16.11],[96,17.17],[98,17.77],[99.875,19.06],[101.75,20.38],[103.625,21.67],[105.5,22.97],[107.375,24.27],[109.25,25.56]],Rr=28,Mr=[5.02,5.3],Ql=e=>{let o=Do(G0.findLastIndex(r=>r[0]<=e),0,G0.length-2),[t,n]=G0[o],[s,a]=G0[o+1];return Vt(n,a,Do((e-t)/(s-t)))};function ef(){let e=[];for(let[o,[t,n]]of G0.entries())for(let s of[0,1]){let a=t+(s?1.45:.55),r=a+Rr,i=1440,u=[0];for(let l=1;l<=i;l++){let d=(l-.5)/i*xo;u.push(u[l-1]+Go(a*Lt(d),r*so(d))*xo/i)}let c=u[i],f=cn(c/.84);for(let l=0,d=0;l<f;l++){let p=o*4096+s*2048+l,h=(l+.3*B(p,1))*c/f;for(;u[d+1]<h;)d++;let v=(d+(h-u[d])/(u[d+1]-u[d]))/i*xo;is(Tr(v/xo*40+.5,1)-.5)*c/40<.8||o<4&&is(v-Ot)<.05||B(p,2)<.03||e.push([a*so(v),n+.05-Ta,r*Lt(v),v,(o*2+s)/(G0.length*2-1),B(p,3),B(p,4)])}}return e}var ya={uT:{value:0},uScale:{value:1},uNight:ft.uNight,uSun:ft.uSunCol,uExpose:{value:1},uPixels:{value:400},uFill:{value:1},uJump:{value:0},uArms:{value:0},uWave:{value:0},uWaveOn:{value:0},uTifo:{value:0},uClap:{value:0},uAway:{value:0},uTorch:{value:0},uFlash:{value:.3},uGoal:{value:99},uParty:{value:99},uFlag:{value:0},uSad:{value:0},uOut:{value:-99},uIn:{value:-99},uBall:{value:new ne},uPulse:{value:0},uFar:{value:0}},Wl=`
uniform float uT,uScale,uNight,uExpose,uFill,uJump,uArms,uWave,uWaveOn,uTifo,uClap,uAway,uTorch,uFlash,uGoal,uParty,uFlag,uSad,uOut,uIn,uPulse,uPixels,uFar;
uniform vec3 uSun,uBall;
float fall(float a,float b,float v){return 1.-smoothstep(a,b,v);}
float hash(float n){return fract(sin(n)*43758.5453);}
float lift(float y){return y*uScale-.025;}
// Lamps under the roof at night, a shaded stand by day.
vec3 lit(float shade){return mix(uSun*.5+.18,vec3(1.,.97,.9)*.68*shade,uNight);}
`,nu=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,P0=(e,o,t={})=>Xo({uniforms:{...ya,...t.uniforms},vertexShader:Wl+e,fragmentShader:Wl+o.replace("//END",nu),...Object.fromEntries(Object.entries(t).filter(([n])=>n!=="uniforms"))}),Zi=`
varying vec2 vP;varying vec3 vShirt,vSkin,vHair,vLight;varying float vArm,vItem,vCard;varying vec3 vCardColor;
`,tf=`
vec3 shirt(float h,float home){
  vec3 red=mix(vec3(.66,.008,.02),vec3(.42,.004,.014),step(.82,fract(h*17.)));
  vec3 other=h<.80?vec3(.80,.77,.72):h<.86?vec3(.04,.05,.08):h<.90?vec3(.08,.13,.34):h<.94?vec3(.85,.52,.08):h<.97?vec3(.10,.30,.22):vec3(.5,.52,.55);
  return h<.64?red:other;
}
void look(float h,float g){
  vSkin=mix(vec3(.50,.27,.15),vec3(.72,.44,.28),hash(h*91.));
  vHair=g<.74?vec3(.02,.018,.02):g<.82?vec3(.75,.05,.07):g<.9?vec3(.82,.78,.72):vec3(.12,.12,.2);
}
void body(vec4 mv,vec2 p,float size){
  // Upright, but never quite edge-on when seen from above.
  vec3 up=normalize(mix((modelViewMatrix*vec4(0.,1.,0.,0.)).xyz,vec3(0.,1.,0.),.42));
  mv.xyz+=vec3(1.,0.,0.)*p.x*size+up*p.y*size;
  gl_Position=projectionMatrix*mv;
}
`,of=Zi+`
float capsule(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.))-r;}
void main(){
  vec2 p=vec2(abs(vP.x),vP.y);
  float px=fwidth(vP.y),away=smoothstep(.16,.4,px);
  float head=length(p-vec2(0.,1.58))-.165,torso=max(p.x-.235-.03*(p.y-1.),abs(p.y-1.09)-.33)-.03;
  float legs=max(p.x-.17,abs(p.y-.4)-.4);
  vec2 hand=mix(vec2(.33,.82),vec2(.38,2.02),vArm);
  float arm=capsule(p,vec2(.23,1.32),hand,.062);
  float sd=min(min(head,torso),min(legs,arm));
  vec3 c=vec3(.05,.055,.075);
  if(torso<.01)c=vShirt*(.82+.25*(vP.y-.8));
  if(arm<.0&&torso>.0)c=length(p-hand)<.42-.25*vArm?vSkin:vShirt;
  if(head<.0)c=vP.y>1.6?vHair:vSkin;
  // A scarf between two raised hands.
  float scarf=max(abs(p.y-2.02)-.1,p.x-.46);
  if(vItem>.5&&vArm>.55){sd=min(sd,scarf);if(scarf<0.)c=vP.y>2.02?vec3(.8,.02,.04):vec3(.92);}
  if(vCard>.02){
    float card=max(p.x-.46,abs(p.y-1.25)-.62*vCard);
    sd=min(sd,card);if(card<0.)c=vCardColor;
  }
  if(sd>away*.24)discard;
  // Small on the screen it becomes one colour, which does not shimmer.
  c=mix(c,vCard>.5?vCardColor:mix(vShirt,vSkin,.22),away);
  gl_FragColor=vec4(c*vLight*uExpose,1.);
  //END
}`,Pr=()=>{let e=new Q0;return e.setAttribute("position",new te([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},i1=(e,o,t)=>{for(let[n,s,a]of o)e.setAttribute(n,new po(new Float32Array(a),s));return e.instanceCount=t,e},D0=(e,o,t,n=0)=>{let s=new He(e,o);return s.name=t,s.frustumCulled=!1,s.renderOrder=n,s};function au(){if(typeof window>"u"){let n=new uo(new Uint8Array([200,20,30,255]),1,1);return n.needsUpdate=!0,n}let e=document.createElement("canvas");e.width=512,e.height=64;let o=e.getContext("2d");o.fillStyle="#c80010",o.fillRect(0,0,512,64),o.fillStyle="#fff",o.font="900 58px Arial,Helvetica,sans-serif",o.textAlign="center",o.textBaseline="middle",o.setTransform(1.42,0,0,1,0,0),o.fillText("INDONESIA",256/1.42,33,330);let t=new m0(e);return t.wrapS=Wa,t.generateMipmaps=!1,t.minFilter=Bo,t}function su(){let e=ef(),o=e.map((l,d)=>d).sort((l,d)=>e[l][6]-e[d][6]),t=[],n=[];for(let l of o){let[d,p,h,v,m,g]=e[l];t.push(d,p,h,v),n.push(m,g,B(l,7),v>Mr[0]&&v<Mr[1]?1:0)}let s=P0(`
attribute vec4 aSeat,aLook;uniform sampler2D uCards;
`+Zi+tf+`
void main(){
  float u=aSeat.w,row=aLook.x,h=aLook.y,g=aLook.z,away=aLook.w,home=1.-away;
  // Everybody has a moment to leave and to come back.
  float here=smoothstep(h*.92,h*.92+.05,uFill);
  float gap=abs(mod(u-uWave+3.14159,6.28319)-3.14159);
  float wave=uWaveOn*exp(-gap*gap*22.)*step(h,.93);
  float joy=home*uJump+away*uAway,beat=uT*(6.6+g*.8)+h*6.28;
  float hop=joy*(.25+.75*abs(sin(beat)))*step(g,.55+joy);
  // Songs swing the arms section by section.
  float song=home*uArms*smoothstep(.35,.8,sin(floor(u*6.4)*2.4+uT*.21)*.5+.5)*(.55+.45*sin(uT*4.2+g*1.3))*step(h,.8);
  float clap=home*uClap*step(h,.95);
  vArm=clamp(max(max(wave*1.5,song),max(joy*1.9*step(g,.86),clap)),0.,1.)*(1.-.8*uSad*home);
  vItem=home*step(g,.24);
  vCard=home*uTifo*smoothstep(0.,.12,uTifo*1.15-g*.12);
  vCardColor=texture2D(uCards,vec2(u/1.5708,row/.47)).rgb;
  if(row>.47)vCardColor=row>.62?vec3(.80):vec3(.62,.004,.016);vCardColor*=vec3(.92,.6,.75);
  vCardColor*=.95+.12*g;
  vShirt=mix(shirt(h,home),mix(vec3(.05,.2,.72),vec3(.9),step(.8,h)),away);look(h,g);
  // The front rows stand in the light of the pitch, the last ones in shadow.
  vLight=lit(1.12-.5*row+.12*g);
  float red=home*uNight*fall(0.,12.,uGoal)*exp(-pow((u-4.25)*1.1,2.));
  vLight*=mix(vec3(1.),vec3(1.7,.6,.5),red);
  float size=(1.05+.16*h)*here;
  vec2 p=vec2(position.x*1.06,position.y*2.2);
  vP=p;
  vec4 mv=modelViewMatrix*vec4(aSeat.x+.1*sin(beat*.5)*joy,lift(aSeat.y)+hop*.55-(1.-max(wave,min(1.,joy+uTifo+clap)))*.22*step(.35,g),aSeat.z,1.);
  body(mv,p,size);
  if(here<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,of,{uniforms:{uCards:{value:au()}},side:lt}),a=o.length,r=D0(i1(Pr(),[["aSeat",4,t],["aLook",4,n]],a),s,"Penonton"),i=[],u=[];for(let l=0;l<4200;l++){let d=cn(B(l,31)*e.length),p=e[d];i.push(p[0],p[1],p[2]),u.push(p[3],B(l,32),B(l,33))}let c=new Ae;c.setAttribute("position",new te(i,3)),c.setAttribute("aKind",new te(u,3));let f=new yn(c,P0(`
attribute vec3 aKind;varying vec3 vColor;
void main(){
  float slot=floor(uT*7.+aKind.y*7.),shot=step(1.-.035*uFlash,hash(slot*.137+aKind.z*91.7))*(1.-uTifo*.7);
  float torch=uTorch*step(aKind.y,.85)*(.7+.3*sin(uT*1.6+aKind.x*5.));
  float level=max(shot*1.7,torch*.95)*step(aKind.z,uFill)*(.25+.75*uNight);
  vColor=mix(vec3(.75,.88,1.),vec3(1.,.95,.84),torch)*level;
  vec4 p=vec4(position.x+.35*uTorch*sin(uT*1.6),lift(position.y)+1.9,position.z,1.);
  gl_Position=level<.03?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*p;
  gl_PointSize=clamp((.55+shot*1.5)*uPixels*projectionMatrix[1][1]/gl_Position.w,1.5,16.);
}`,`varying vec3 vColor;
void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vColor*(1.-smoothstep(.15,1.,d))*uExpose,1.);
//END
}`,{transparent:!0,depthWrite:!1,blending:yo}));return f.name="Lampu ponsel",f.frustumCulled=!1,f.renderOrder=4,{m:r,points:f,count:a}}function ru(){let e=[],o=[],t=[],s=[.42,.035,.035],a=[.55,.5,.46],r=[.12,.1,.1],i=(f,l,d)=>{let p=e.length/3;for(let h=0;h<=180;h++){let v=h/180*xo;e.push(f*so(v),l+.05-Ta,(f+Rr)*Lt(v)),o.push(...d)}return p},u=(f,l)=>{for(let d=0;d<180;d++)t.push(f+d,l+d,f+d+1,f+d+1,l+d,l+d+1)};for(let[f,[l,d]]of G0.entries()){let p=f?G0[f-1][1]:ql,h=G0[f+1]?.[0]??111,v=f===9||f===17?a:s;u(i(l-.03,p,r),i(l-.03,d,v)),u(i(l-.03,d,v),i(h-.03,d,v))}let c=new Ae;return c.setAttribute("position",new te(e,3)),c.setAttribute("aTone",new te(o,3)),c.setIndex(t),D0(c,P0(`attribute vec3 aTone;varying vec3 vTone;varying float vU;
void main(){vU=atan(position.z/(length(position.xz)+1.),position.x/(length(position.xz)+1.));vTone=aTone*lit(1.-.012*position.y);
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}`,`varying vec3 vTone;varying float vU;void main(){gl_FragColor=vec4(vTone*uExpose,1.);
//END
}`,{side:lt}),"Tribun")}function iu(){let e=new s0(1,72).rotateX(-Ot/2).scale(63.4,1,91.4),o=P0(`varying vec2 vXZ;void main(){vXZ=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(${(ql-Ta).toFixed(3)}),position.z,1.);}`,`
varying vec2 vXZ;
float line(float d,float w,float px){return 1.-smoothstep(w,w+px,abs(d));}
float boxed(vec2 p,vec2 c,vec2 h,float px){vec2 q=abs(p-c)-h;return line(max(q.x,q.y),.09,px);}
void main(){
  vec2 p=vXZ,a=abs(p);float px=max(length(fwidth(p))*.7,.02),r=length(p);
  float marks=0.;
  marks=max(marks,boxed(p,vec2(0.),vec2(34.,52.5),px));
  marks=max(marks,line(p.y,.09,px)*step(a.x,34.));
  marks=max(marks,line(r-9.15,.09,px));
  marks=max(marks,1.-smoothstep(.3,.3+px,r));
  vec2 q=vec2(p.x,a.y);
  marks=max(marks,boxed(q,vec2(0.,44.25),vec2(20.16,8.25),px));
  marks=max(marks,boxed(q,vec2(0.,49.75),vec2(9.16,2.75),px));
  marks=max(marks,1.-smoothstep(.25,.25+px,length(q-vec2(0.,41.5))));
  marks=max(marks,line(length(q-vec2(0.,41.5))-9.15,.09,px)*step(q.y,36.));
  marks=max(marks,line(length(a-vec2(34.,52.5))-1.,.08,px)*step(a.x,34.)*step(a.y,52.5));
  float pitch=step(max(a.x-34.6,a.y-53.1),0.);
  // Mown bands and a chequer across them.
  float band=step(.5,fract(p.y/17.5)),cross=step(.5,fract(p.x/17.));
  vec3 grass=mix(vec3(.012,.125,.014),vec3(.022,.2,.022),band*.75+cross*.25);
  grass*=.94+.12*hash(floor(p.x*3.)+floor(p.y*3.)*57.);
  float d=length(vec2(p.x,max(0.,a.y-42.2))),n=(d-36.5)/1.22;
  float lane=step(d,46.3)*step(36.4,d)*(1.-smoothstep(.04,.04+px,abs(fract(n+.5)-.5)));
  vec3 ground=mix(vec3(.235,.022,.012),vec3(.5,.42,.36),lane*(1.-pitch));
  ground=mix(ground,grass,pitch);
  // Soft pools where the lamps of the roof meet, and the shade under the ball.
  float light=(1.02-.22*pow(length(p/vec2(63.,91.)),2.))*(1.+.05*uPulse);
  float ball=length((p-uBall.xz)/vec2(1.));
  ground*=1.-.55*(1.-smoothstep(.25,.75,ball))*pitch;
  vec3 c=mix(ground,vec3(.9,.93,.88),marks*.92)*light;
  c=mix(c,vec3(c.r*1.7+.1,c.g*.6,c.b*.6),uNight*.4*fall(1.,11.,uGoal)*smoothstep(10.,60.,-p.y));
  float day=marks;
  gl_FragColor=vec4(mix(vec3(.9)*uSun,c,uNight)*uExpose,mix(day*.9,1.,uNight));
  //END
}`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return D0(e,o,"Lapangan",1)}var Fn=e=>28.06+3.41*so(e)**2,mr=e=>32.19+3.79*so(e)**2,R0=[];function cu(){let e=[],o=[],t=[],n=(i,u,c,f)=>{let l=e.length/3;for(let d=0;d<=u;d++){let p=d/u*xo;for(let[h,[v,m,g]]of[[0,c(p)],[1,f(p)]])e.push(v*so(p),g-Ta,m*Lt(p)),o.push(p,h,i);if(d<u){let h=l+d*2;t.push(h,h+1,h+2,h+2,h+1,h+3)}}};n(1,240,i=>[66.2,96.2,Fn(i)-.2],i=>[66.2,96.2,Fn(i)+1.5]),n(2,240,i=>[66.1,96.1,Fn(i)+2],i=>[66.1,96.1,Fn(i)+3.4]),n(2,240,i=>[67.4,97.4,mr(i)+.25],i=>[69.6,99.6,mr(i)+.3]),n(2,240,i=>[136.4,164.4,Fn(i)+4.1],i=>[136.4,164.4,Fn(i)+5.2]),n(3,120,i=>[135.6,163.6,1.7],i=>[135.6,163.6,Fn(i)+3.4]),n(4,96,i=>[67,97,mr(i)],i=>[92,124,mr(i)+58]),n(5,96,i=>[27,42,2.4],i=>[65.5,95.5,Fn(i)]),n(6,120,i=>[137,165,1.62],i=>[151,179,1.62]);let s=(i,u,c,f)=>{let l=e.length/3;for(let[d,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(i+d*c,1.6-Ta,u+p*c),o.push(d,p,f);t.push(l,l+2,l+1,l,l+3,l+2)};for(let i=1;i<R0.length;i++){let[u,c]=R0[i-1],[f,l]=R0[i],d=Math.round(Go(f-u,l-c)/17);for(let p=0;p<d;p++)s(Vt(u,f,(p+.5)/d),Vt(c,l,(p+.5)/d),11,7)}let a=new Ae;a.setAttribute("position",new te(e,3)),a.setAttribute("aKind",new te(o,3)),a.setIndex(t);let r=P0("attribute vec3 aKind;varying vec3 vK;void main(){vK=aKind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}",`
varying vec3 vK;
void main(){
  float u=vK.x,v=vK.y;vec3 red=vec3(1.,.012,.025),white=vec3(1.,.9,.8),c=vec3(0.);
  float party=max(fall(0.,12.,uGoal),fall(2.,14.,uParty)),blink=.5+.5*sin(uT*15.);
  if(vK.z<1.5){
    float n=u*19.0986,lamp=fall(.36,.46,abs(fract(n)-.5))*smoothstep(0.,.15,v)*fall(.85,1.,v);
    c=vec3(1.,.96,.88)*(lamp*1.5+.03);
  }else if(vK.z<2.5){
    // Red and white run round the roof, together with the wave of the crowd.
    float run=u*3.8197-uT*.5,s=smoothstep(.45,.55,abs(fract(run)-.5)*2.);
    c=mix(red*1.1,white*.55,s)*(.55+.45*sin(3.14159*v));
    float gap=abs(mod(u-uWave+3.14159,6.28319)-3.14159);
    c+=white*uWaveOn*exp(-gap*gap*22.)*1.4;
    c*=1.+party*blink*.6;
  }else if(vK.z<3.5){
    float panel=floor(u*3.8197-uT*.12),fin=.55+.45*pow(abs(sin(u*48.)),3.);
    c=mix(red,white*.8,step(.5,fract(panel*.5)))*pow(1.-v,1.5)*.42*fin*(1.+party*blink*.8);
  }else if(vK.z<4.5){
    c=mix(vec3(1.,.93,.82),red,party*.75)*pow(1.-v,2.6)*(.018+.075*uFar)*(1.+party*(2.-uFar));
  }else if(vK.z<5.5){
    c=vec3(1.,.95,.86)*pow(v,2.)*.022*(.55+.45*pow(abs(sin(u*12.)),2.));
  }else if(vK.z<6.5){
    c=vec3(1.,.72,.42)*.075*sin(3.14159*v)*(.7+.3*sin(u*60.));
  }else{
    float f=max(0.,1.-length(vK.xy));c=vec3(1.,.66,.34)*(f*f*.32+step(.965,f)*2.);
  }
  gl_FragColor=vec4(c*uNight*uExpose,1.);
  //END
}`,{transparent:!0,depthWrite:!1,blending:yo,side:lt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return D0(a,r,"Cahaya stadion",3)}var nf=[[4.36,.17],[3.34,.2],[1.05,.2]];function lu(){let e=new Ve(1,1,7,2).toNonIndexed(),o=new Ve(.03,1),t=[],n=[];for(let c=0;c<e.attributes.position.count;c+=3){let f=e.attributes.position,l=f.getY(c)+f.getY(c+1)+f.getY(c+2)>0?1:0;for(let d=0;d<3;d++)t.push(f.getX(c+d)+.5,f.getY(c+d)+.5,0),n.push(l)}let s=o.toNonIndexed().attributes.position;for(let c=0;c<s.count;c++)t.push(s.getX(c),s.getY(c)+.5,0),n.push(2);let a=new Q0;a.setAttribute("position",new te(t,3)),a.setAttribute("aPart",new te(n,1));let r=[],i=[],u=360;for(let c=0;c<u;c++){let f=B(c,41)*xo,l=65+31*B(c,42)**1.4;f>Mr[0]-.04&&f<Mr[1]+.04||nf.some(([d,p])=>is(f-d)<p+.03)||(r.push(l*so(f),Ql(l)-Ta,(l+Rr)*Lt(f),f),i.push(B(c,43),B(c,44)))}return i1(a,[["aSeat",4,r],["aKind",2,i]],i.length/2),D0(a,P0(`attribute float aPart;attribute vec4 aSeat;attribute vec2 aKind;varying vec3 vColor;
void main(){
  float big=aKind.x>.86?1.75:1.,h=aKind.y,t=uT*(2.1+h)+h*40.;
  vec2 s=vec2(2.5,1.55)*big;float tall=3.4*big;
  vec3 p=aPart>1.5?vec3(position.x*big,position.y*tall,0.):vec3(position.x*s.x,tall-s.y+position.y*s.y,0.);
  if(aPart<1.5){float k=position.x;p.z=k*(.34*sin(k*6.-uT*7.+h*20.)+.12*sin(k*11.-uT*9.+position.y*2.));p.y-=k*k*.25;p.x*=.95;}
  // The bearer swings the stick from side to side.
  float a=(.28+.4*min(1.,uJump+uArms*.5))*sin(t);
  p.xy=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));
  vec2 along=normalize(vec2(-sin(aSeat.w),cos(aSeat.w))),out2=vec2(-along.y,along.x);
  float here=step(h*.9,uFill)*(1.-uTifo);
  vec3 w=vec3(aSeat.x+along.x*p.x+out2.x*p.z,lift(aSeat.y)+.9+p.y,aSeat.z+along.y*p.x+out2.y*p.z);
  if(here<.5)w=vec3(aSeat.x,-9.,aSeat.z);
  vColor=(aPart>1.5?vec3(.35,.3,.25):aPart>.5?vec3(.72,.008,.02):vec3(.85))*lit(1.05)*(.88+.3*p.z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:lt}),"Bendera")}function fu(){let e=[],o=[],t=[];for(let[r,i]of nf)for(let f of[0,1]){let l=e.length/3;for(let d=0;d<=18/2;d++)for(let p=0;p<=36;p++){let h=(f+d/9)/2;e.push(r+(p/36*2-1)*i,65.2+(86-65.2)*h,h),o.push(f,p/36)}for(let d=0;d<18/2;d++)for(let p=0;p<36;p++){let h=l+d*37+p;t.push(h,h+1,h+36+1,h+1,h+36+2,h+36+1)}}let a=new Ae;return a.setAttribute("position",new te(e,3)),a.setAttribute("aKind",new te(o,2)),a.setIndex(t),D0(a,P0(`attribute vec2 aKind;varying vec3 vColor;
void main(){
  // Rolled out from the top row downwards, on the hands of the block.
  float v=1.-(1.-position.z)*uFlag,a=mix(86.,65.2,1.-v),u=position.x;
  float h=a<82.?2.38+(a-64.)*.424:a<98.?9.77+(a-82.)*.529:17.77;
  float wave=.42*sin(u*46.+uT*3.1+a*.35)+.3*sin(a*.7-uT*4.3+u*20.);
  vec3 p=vec3(a*cos(u),lift(h-1.66)+2.75+wave,(a+28.)*sin(u));
  float slope=.42*cos(u*46.+uT*3.1+a*.35)+.3*cos(a*.7-uT*4.3+u*20.);
  vColor=(aKind.x>.5?vec3(.66,.006,.018):vec3(.74,.73,.71))*lit(1.02)*(.88+.2*slope);
  gl_Position=uFlag<.01?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:lt}),"Bendera raksasa")}var wr=[3.6,3.72,3.84,3.96,4.08,4.2,3.66,4.02];function uu(){let e=[],o=[];for(let n=0;n<420;n++){let s=n%wr.length,a=wr[s]+.1*(B(n,52)-.5),r=67+8*B(s,53);e.push(r*so(a),Ql(r)-Ta+1.6,(r+Rr)*Lt(a)),o.push(B(n,54),B(n,55),n<wr.length*3?1:0)}return D0(i1(Pr(),[["aFrom",3,e],["aKind",3,o]],420),P0(`attribute vec3 aFrom,aKind;varying vec2 vP;varying vec4 vColor;varying float vSeed;
void main(){
  float hot=aKind.z,age=uGoal-(hot>.5?aKind.x*.8:pow(aKind.x,1.7)*8.),life=hot>.5?9.5:8.5,k=clamp(age/life,0.,1.);
  vP=position.xy*2.-vec2(0.,1.);
  vec3 p=aFrom;p.y=lift(p.y);
  float size;
  if(hot>.5){
    size=(2.6+1.*sin(uT*37.+aKind.y*30.))*step(0.,age)*step(age,life);p.y+=.6;p.x+=(aKind.y-.5)*.8;
    vColor=vec4(vec3(3.2,.75,.45)*(1.-k*.4),0.);
  }else{
    vec2 inward=-normalize(aFrom.xz);
    p.xz+=inward*(k*17.+3.*sin(k*5.+aKind.y*20.))+vec2(5.,1.5)*k*k;
    p.y+=1.5+21.*k*(1.6-k)*(.55+.6*aKind.y);
    size=age>0.&&k<1.?2.6+15.*k:0.;
    float alpha=smoothstep(0.,.08,k)*(1.-smoothstep(.45,1.,k))*.72;
    vColor=vec4(mix(vec3(1.35,.13,.09),vec3(.85,.33,.32),k)*(mix(.75,.6,uNight)+.5*exp(-k*6.)),alpha);
  }
  // Pulled towards the eye by its own size, or the slope of the stand would cut it.
  vec4 mv=modelViewMatrix*vec4(p,1.);mv.xy+=vP*size*.5;mv.z+=size*1.3+7.;
  vSeed=aKind.y*40.+uT*.35;
  gl_Position=size<=0.?vec4(2.,2.,2.,1.):projectionMatrix*mv;
}`,`varying vec2 vP;varying vec4 vColor;varying float vSeed;
void main(){
  float d=length(vP),f=fall(.1,1.,d);
  // Curls, so that a cloud does not look like a pile of discs.
  if(vColor.a>0.)f*=.62+.38*sin(vP.x*4.3+vSeed+2.*sin(vP.y*3.1+vSeed))*sin(vP.y*4.7-vSeed*.7);
  float a=vColor.a*f;
  vec3 c=vColor.a>0.?vColor.rgb*a:vColor.rgb*(f*f*.6+fall(.1,.28,d));
  gl_FragColor=vec4(c*uExpose,a);
  //END
}`,{transparent:!0,depthWrite:!1,side:lt,blending:L1,blendSrc:N1,blendDst:O1}),"Asap suar",6)}function du(){let e=[],o=[];for(let n=0;n<2600;n++){let s=B(n,61)*xo,a=Math.sqrt(B(n,62));e.push(60*a*so(s),20+12*B(n,63),88*a*Lt(s)),o.push(B(n,64),B(n,65))}return D0(i1(Pr(),[["aFrom",3,e],["aKind",2,o]],2600),P0(`attribute vec3 aFrom;attribute vec2 aKind;varying vec3 vColor;
void main(){
  float h=aKind.x,g=aKind.y,age=uParty-h*5.,fall=2.1+1.5*g;
  // Shot up from the edge of the pitch, then a slow flutter down.
  float up=1.-exp(-age*2.2),y=aFrom.y*up-fall*max(0.,age-.7);
  vec3 p=vec3(aFrom.x*(.35+.65*up)+1.6*sin(age*1.7+h*30.),y,aFrom.z*(.35+.65*up)+1.6*cos(age*1.4+g*30.));
  float a=age*(3.+4.*g)+h*50.,b=age*2.3+g*40.,size=.34+.3*g;
  vec2 q=vec2(position.x,position.y-.5)*size;
  p+=vec3(q.x*cos(a),q.y*sin(b)+q.x*sin(a)*.7,q.y*cos(b)+q.x*sin(a)*.7);
  float shine=.6+.75*abs(sin(a+b));
  vColor=(h<.42?vec3(.95,.02,.05):h<.8?vec3(1.):vec3(1.,.66,.12))*lit(1.1)*shine;
  gl_Position=age<0.||y<.1?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,`varying vec3 vColor;void main(){gl_FragColor=vec4(vColor*uExpose,1.);
//END
}`,{side:lt}),"Konfeti")}var af=[-3208,4663],pu=[[-3507,4256],[-3490,4280],[-3329,4499],[-3307,4504],[-3303,4526],[-3308,4532],af];{let e=Aa[3]*Ot/180,o=so(e),t=Lt(e);for(let[n,s]of pu){let a=n-Aa[0],r=s-Aa[1];R0.push([a*o-r*t,a*t+r*o])}}var T0=22;function hu(){let e=Math.atan2(R0[0][1]/174,R0[0][0]/146),o=[];for(let t of[-1,1]){let n=[];for(let a=0;a<T0-R0.length;a++){let r=e+t*(1-a/(T0-R0.length))*2.7;n.push([146*so(r),174*Lt(r)])}n.push(...R0);let s=0;for(let[a,r]of n.entries())a&&(s+=Go(r[0]-n[a-1][0],r[1]-n[a-1][1])),o.push(new ne(r[0],r[1],s))}return o}function mu(){let e=hu(),o=3200,t=[],n=[],s=[e[T0-1].z,e[2*T0-1].z],a=T0-R0.length;for(let r=0;r<o;r++){let i=r%2,u=r%5===0?1:0,c=e[i*T0+a].z,f=B(r,71);t.push(r%4<2?f*c:c+f*(s[i]-c),i,u,B(r,72)-.5),n.push(B(r,73),B(r,74))}return D0(i1(Pr(),[["aAt",4,t],["aKind",2,n]],o),P0(`attribute vec4 aAt;attribute vec2 aKind;
uniform vec3 uRoute[${2*T0}];
`+Zi+tf+`
void main(){
  int first=aAt.y>.5?${T0}:0;
  float whole=uRoute[first+${T0-1}].z,h=aKind.x,g=aKind.y,back=aAt.z;
  // The front of the stream comes along faster than a single person walks.
  float t=back>.5?uIn:uOut,front=t*34.,speed=1.35+.5*g;
  float start=aAt.x,s=back>.5?start-t*speed:start+t*speed;
  float reach=back>.5?(whole-start)*.6:max(0.,start-uRoute[first+${T0-R0.length}].z)+60.*h;
  float here=t<-50.?0.:smoothstep(0.,14.,front-reach)*(1.-smoothstep(0.,14.,front-reach-34.*(back>.5?11.5:18.+3.*h)));
  here*=smoothstep(0.,4.,s)*smoothstep(0.,6.,whole-s);
  s=clamp(s,0.,whole-.01);
  vec2 a=uRoute[first].xy,b=a;float from=0.,to=1.;
  for(int i=1;i<${T0};i++){vec3 q=uRoute[first+i-1],r=uRoute[first+i];if(s>=q.z&&s<=r.z){a=q.xy;b=r.xy;from=q.z;to=r.z;}}
  vec2 way=normalize(b-a),across=vec2(-way.y,way.x),xz=mix(a,b,(s-from)/(to-from))+across*(aAt.w*8.+(back>.5?1.3:0.));
  vShirt=shirt(h,1.);look(h,g);
  vArm=step(.9,g)*(.6+.4*sin(uT*5.+h*30.));vItem=step(.95,g);vCard=0.;vCardColor=vec3(0.);
  vLight=mix(uSun*.75+.2,vec3(.95,.72,.5)*(.42+.25*h),uNight);
  vec2 p=vec2(position.x*1.06,position.y*2.2);vP=p;
  // Steps show as a sway from foot to foot.
  float step1=s*4.2+h*20.;p.x+=.05*sin(step1)*position.y;
  body(modelViewMatrix*vec4(xz.x,lift(-.13)+.05*abs(sin(step1)),xz.y,1.),p,(1.05+.15*h)*here);
  if(here<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,of,{uniforms:{uRoute:{value:e}},side:lt}),"Penonton pulang")}function xu(e){let o=D0(new Ae,null,"Papan skor"),t=512,n=208,s=32,a=[],r=[],i=[],u=[],c=(g,x,b,w,y,E,R,P,S)=>{let A=a.length/3;a.push(g[0],b,g[1],x[0],b,x[1],x[0],w,x[1],g[0],w,g[1]),r.push(y,R,E,R,E,P,y,P),i.push(S,S,S,S),u.push(A,A+1,A+2,A,A+2,A+3)},f=s/(n+s);for(let g of[-1,1])c([g*13,g*92.6],[-g*13,g*92.6],17.4,27.6,0,1,f,1,0);for(let g of[-1,1])c([g*37.4,-g*-50],[g*37.4,-g*50],.1,1.35,0,2.6,0,f,1),c([g*30,g*57],[-g*30,g*57],.1,1.35,0,1.6,0,f,1);let l=o.geometry;l.setAttribute("position",new te(a,3)),l.setAttribute("uv",new te(r,2)),l.setAttribute("aScroll",new te(i,1)),l.setIndex(u);let d=typeof window<"u",p=d?document.createElement("canvas"):null,h=new uo(new Uint8Array([90,8,16,255]),1,1),v;d&&(p.width=t,p.height=n+s,v=p.getContext("2d"),h=new m0(p),h.colorSpace=bn,h.generateMipmaps=!1,h.minFilter=Bo),h.needsUpdate=!0,o.material=P0(`attribute float aScroll;varying vec2 vUv;varying float vMove;
void main(){vUv=uv;vMove=aScroll;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,mix(lift(position.y),position.y,aScroll),position.z,1.);}`,`uniform sampler2D uMap;varying vec2 vUv;varying float vMove;
void main(){
  // The back of an advertising board carries the same text.
  vec2 q=vUv;if(vMove>.5)q.x=fract((gl_FrontFacing?q.x:-q.x)+uT*.06);
  vec3 c=texture2D(uMap,q).rgb*(gl_FrontFacing||vMove>.5?1.:.0);
  if(vMove>.5)c*=1.+.8*fall(0.,7.,uGoal)*sin(uT*18.);
  gl_FragColor=vec4(c*mix(.8,1.12,uNight)*uExpose,1.);
  //END
}`,{uniforms:{uMap:{value:h}},side:lt}),e.add(o);let m="";return g=>{if(!v)return;let[x,b]=Xl(g),w=$l(g),y=w[0]==="G"&&cn(g*3)%2,E=x+w+b+(y?"!":"");E!==m&&(m=E,v.fillStyle=y?"#c8101e":"#0b0f1c",v.fillRect(0,0,t,n),v.fillStyle="#c8101e",v.fillRect(0,0,t/2,10),v.fillStyle="#f4f4f0",v.fillRect(t/2,0,t/2,10),v.textAlign="center",v.textBaseline="middle",v.fillStyle="#fff",v.font="800 34px Arial,sans-serif",v.fillText("INDONESIA",118,42,220),v.fillText("TAMU",396,42,200),v.fillStyle="#ffd45e",v.font="900 100px Arial,sans-serif",v.fillText(x,118,108),v.fillText(b,396,108),v.fillText("-",257,100),v.fillStyle="#7dffb0",v.font="800 44px Arial,sans-serif",v.fillText(w,256,180,480),m.length&&!v.led&&(v.led=!0,v.fillStyle="#b80d1b",v.fillRect(0,n,t,s),v.fillStyle="#fff",v.fillRect(0,n+s-5,t,5),v.font="800 23px Arial,sans-serif",v.fillText("AYO INDONESIA  \u2605  SATU SUARA  \u2605",256,n+s/2-1,500)),h.needsUpdate=!0)}}var qi=new Ce(.5,.5,1,8),vu=new Wt(.5,2),cs=16053488,Er=9279647,r1=1910064,xr=13111326,gu=1855428,bu=e=>({box:(o,t,n,s,a,r,i,u=0)=>e.m.shape(sf,o,t,n,s,a,r,i,u,!1,8),shape:(o,t,n,s,a,r,i,u,c=0)=>e.m.shape(o,t,n,s,a,r,i,u,c,!1,8)}),sf=new xt,rf=[3.66,2.44,52.5];function jl(e,o){let[t,n,s]=rf,a=s1;for(let r of[-t,t])e.shape(qi,cs,r,a+n/2,o*s,.2,n,.2),e.box(cs,r,a+.05,o*(s+1.1),.07,.07,2.2),e.box(Er,r,a+n/2,o*(s+2.2),.07,n,.07);e.box(cs,0,a+n,o*s,2*t+.2,.2,.2),e.box(Er,0,a+.05,o*(s+2.2),2*t,.07,.07),e.box(Er,0,a+n-.05,o*(s+2.2),2*t,.05,.05);for(let r=1;r<12;r++){let i=-t+r*t/6;e.box(14212316,i,a+n/2,o*(s+2.2),.03,n,.03),e.box(14212316,i,a+n-.03,o*(s+1.1),.03,.03,2.2)}for(let r=1;r<5;r++)e.box(14212316,0,a+r*n/5,o*(s+2.2),2*t,.03,.03);for(let r of[-t,t]){for(let i=1;i<5;i++)e.box(14212316,r,a+i*n/5,o*(s+1.1),.03,.03,2.2);for(let i=1;i<4;i++)e.box(14212316,r,a+n/2,o*(s+i*.55),.03,n,.03)}}function yu(e){for(let o=9100+e*53;;o++){let t=e1(o,0,Ro,.5,!1);if(t.ageBand===2&&(t.seed24>>>16&255)>130&&t.scaleY>.98)return t}}function wu(e,o,t){let n=bu(e),s=()=>ls(t.elapsed??0);jl(n,1),jl(n,-1);for(let i of[-34,34])for(let u of[-52.5,52.5])n.shape(qi,cs,i,s1+.75,u,.06,1.5,.06),n.box(xr,i+.24,s1+1.32,u,.46,.32,.03);for(let i of[-13,13]){n.box(r1,-42.2,.28,i,2.4,.24,9),n.box(i<0?xr:gu,-43.2,1.15,i,.14,1.9,9),n.box(12570840,-42.4,2.12,i,1.9,.08,9);for(let u of[-4.5,4.5])n.box(12570840,-42.4,1.15,i+u,1.8,1.9,.08);for(let u=0;u<8;u++)n.box(cs,-42.6,.62,i-3.7+u*1.05,.55,.5,.6)}n.box(xr,-61.4,2.9,0,3.6,.3,6);for(let i of[-2.9,2.9])n.box(cs,-61.4,1.4,i,3.6,2.8,.25);n.box(r1,-63,1.4,0,.3,2.7,5.6),n.box(xr,-51,.08,0,17,.05,2.6);for(let[i,u]of[[40.5,0],[-39.6,-34],[39.6,40],[-12,-60],[12,60]])n.box(r1,i,.45,u,1.8,.7,1.8),n.shape(qi,r1,i,1.5,u,.09,1.5,.09),n.box(3752525,i,2.35,u,.4,.4,.95,i*i>u*u?Ot/2:0);let a={};for(let i=0;i<Xt;i++){let u=cn(i/11),c=i%11===0&&i<22,f=o(0,0,-Ot/2,0,l=>{let d=s();Jl(i,d,a),l.x=a.x,l.z=a.z,l.heading=a.heading;let p=Go(a.x-wa[0],a.z-wa[1]);l.size=1.55*(d>Qe?Do((p-.9)/2,.001,1):1),l.distance=a.speed>.35?1+a.distance/1.55:0,l.clip=a.speed>2?ho:Jo;let h=Wo.findLast(g=>d>=g.t),v=h?d-h.t:99,m=i<22&&(v<6.4&&h.team===u||u===Ma&&d>=Qe&&d<145);l.gesture=m||i===22&&d<mo&&d>mo-1.5?pe:0,l.weight=m?.7+.3*Lt(d*6+i):1,l.y=s1+(m&&a.speed<1.6?.42*is(Lt(d*6.2+(d>Qe?0:i*.9))):0),l.lean=Do(a.speed*.018,0,.14)},!1,Ro);f.look=yu(i),f.scale=f.look.scaleY,f.tint=i>21?15258138:c?u?15763992:2404426:u?3106536:14684703}for(let i of[0,1])for(let u=0;u<9;u++){let c=u===8,f=(i?13:-13)-3.7+u*1.05,l=o(c?-39.4:-41.2,c?i?8:-8:f,0,c?ke:0,d=>{let p=s(),h=Wo.findLast(m=>p>=m.t),v=h&&h.team===i&&p-h.t<9||!i&&p>=Qe&&p<142;d.gesture=v?pe:c?ke:u%4===0?qe:0,d.y=.12+(c?0:.28)+(v?.4*is(Lt(p*6+u)):0),c&&(d.z=(i?8:-8)+2.6*Lt(p*xo/30+i),d.distance=20+p,d.heading=so(p*xo/30+i)>0?-Ot/2:Ot/2)},!1,c?zn:Ro);l.tint=c?2765116:i?2574479:11541030}for(let i=0;i<26;i++){let u=(i+.5)/26*xo;is(u-Ot)<.1||(o(60.6*so(u),88.4*Lt(u),Math.atan2(-Lt(u),so(u)),qe,null).tint=15900702)}for(let i=0;i<14;i++){let u=i%2?1:-1,c=(i-6.5)*2.4+(i<7?-5:5);o(c,u*58.6,u*Ot/2,At,null).tint=6272928}for(let i=0;i<6;i++){let u=i%2?1:-1,c=(cn(i/2)-1)*30;o(u*36.2,c,u>0?Ot:0,0,null,!1,Ht).tint=16777215}let r=new ne;e.actor(i=>{i.m.shape(vu,16777215,0,0,0,.62,.62,.62,0,!1,7)},i=>{Ar(s(),r),i.position.set(r.x,r.y+s1,r.z),i.rotation.set(r.z*1.6,0,-r.x*1.6)})}var Yi=[133,135.2,137.2,138.9,140.3,141.4,142.2,142.9,143.5],Eu=[[20.5,33],[57,77],[94,106]];function cf(e,o=ya){let[t,n,s]=Wo,a=e>=s.t?e-s.t:e>=t.t?e-t.t:99,r=e>=n.t?e-n.t:99,i=f=>f<0?0:It(f,0,.35)*(1-It(f,6,11.5));o.uT.value=e,o.uGoal.value=e>=Qe&&e<150?e-Qe+.01:a,o.uParty.value=e>=Qe?e-Qe:e>=s.t?e-s.t:99,o.uJump.value=Ko(i(a),.75*sn(e,Qe,131,.4,1.5),.1*sn(e,mo,126)),o.uAway.value=Ko(i(r),.12),o.uSad.value=sn(e,n.t,87,.4,4),o.uTifo.value=e<20?1-It(e,11,14.5):It(e,170.5,176),o.uArms.value=sn(e,14,125,3,2)*(1-o.uSad.value);let u=0;for(let f of Yi)e>=f&&(u=tu(-(e-f)*3.4));let c=Yi.find(f=>f>e);c&&e>132&&(u=Ko(u,It(e,c-.7,c))),o.uClap.value=u,o.uWaveOn.value=0;for(let[f,l]of Eu)o.uWaveOn.value+=sn(e,f,l,2,2);return o.uWave.value=Tr(3.1+e*xo/9,xo),o.uFill.value=e<100?1:1-.95*It(e,139,161)+.95*It(e,161,175.5),o.uTorch.value=Ko(sn(e,143,152,3,6),.35*(e<20?1-It(e,10,14):It(e,172,178))),o.uFlash.value=.35+.9*Ko(o.uJump.value*1.2,o.uTifo.value)+.5*sn(e,mo-1,mo+3,.5,3),o.uFlag.value=Ko(sn(e,17,40,3,3),sn(e,88,125,3,3)),o.uOut.value=e>=138&&e<176?e-138:-99,o.uIn.value=e>=158?e-158:e<8?e+Ra-158:-99,o.uPulse.value=a<8||e>=Qe&&e<135?Lt(e*15):0,o}function Au(e){let o=new fo,t=su(),n=cu(),s=uu(),a=du(),r=lu(),i=fu(),u=mu(),c=w0(0,0),f=(g,x,b,w,y,E,R)=>c.shape(sf,g,x,b,w,y,E,R,0,!1,8);for(let g of[-1,1]){f(r1,0,22.5,g*93.2,27.4,11.4,1);for(let x of[-10,10])f(Er,x,29.6,g*93.6,.35,4,.35);for(let x of[-14.4,14.4])f(2765632,x,22.4,g*93.3,1.6,8,1.4)}let l=c.finish();o.add(ru(),t.m,t.points,iu(),n,r,i,s,a,u,l);let d=xu(o),p=new lo,h=t.count,v=Ru(e);t.m.onBeforeRender=g=>{let x=g.getRenderTarget();ya.uPixels.value=(x?x.height:g.getDrawingBufferSize(p).y)/2,ya.uExpose.value=rn(1,1.26/g.toneMappingExposure)};let m=()=>{let g=ls(e.elapsed??0),x=cf(g);Ar(g,x.uBall.value),s.visible=x.uGoal.value<19,a.visible=x.uParty.value<24,i.visible=x.uFlag.value>.01,u.visible=x.uOut.value>-50||x.uIn.value>-50,d(g)};return m(),{group:o,cue:v,hear:1900,update(){Ar(ls(e.elapsed??0),ya.uBall.value)},stage(g,{scale:x,eco:b,height:w}){ya.uScale.value=x,ya.uFar.value=It(w,380,1300),l.scale.y=x,t.m.geometry.instanceCount=b?cn(h*.6):h,u.geometry.instanceCount=b?1700:3200,m()},glow:g=>1+6*g}}var Mu={flow:kc,flip:!1},Vl={flow:zc,flip:!1};function Tu(e){if(e.cls>2)return Vl;let o=e.axis??e.p,t=o.length-2,n=(o[0]+o[t])/2,s=(o[1]+o[t+1])/2;return Go(n-Aa[0],s+Aa[1])<1500?Mu:Vl}var Ea=[];{let e=(o,t)=>Ea.push([o,t]);for(let o=.4;o<Ra;o+=3)e(o,o>150&&o<166?"sepi":"riuh");for(let o=2;o<mo-3;o+=2.4)e(o,"yel");for(let[o,t]of[[20,33],[49,66],[70,79],[93,107],[122.4,126]])for(let n=o;n<t;n+=2.4)e(n,"tambur");for(let o of yr)e(o-.25,"peluit");for(let o of Wo)e(o.t+.05,o.team===Ma?"gol":"kecewa");e(67.7,"nyaris"),e(Wo[0].t+3.4,"yel"),e(Wo[2].t+3.4,"yel"),e(Wo[2].t+5.8,"yel"),e(Qe,"usai"),e(Qe+1,"gol");for(let o of Yi)e(o,"tepuk");Ea.sort((o,t)=>o[0]-t[0])}function Ru(e){let o=0,t=0;return()=>{let n=ls(e.elapsed??0);if((n<o||n-o>1.5)&&(t=Ea.findIndex(s=>s[0]>=n-(n<o&&n<1?n:0))),o=n,!(t<0||t>=Ea.length||Ea[t][0]>n))return Ea[t++][1]}}function rs({ctx:e,bus:o,noise:t,random:n},s,{attack:a=.5,length:r=3.6,bend:i=1,bands:u=[[430,.9,.5],[850,1.2,.32],[1700,1.1,.12]]}={}){let c=e.currentTime+.02;for(let[f,l,d]of u){let p=e.createBufferSource(),h=e.createBiquadFilter(),v=e.createGain();p.buffer=t,p.loop=!0,h.type="bandpass",h.Q.value=l,h.frequency.setValueAtTime(f,c),h.frequency.linearRampToValueAtTime(f*i,c+r),v.gain.setValueAtTime(0,c),v.gain.linearRampToValueAtTime(d*s,c+a),v.gain.setTargetAtTime(0,c+r*.55,r*.16),p.connect(h).connect(v).connect(o),p.start(c,n(0,3)),p.stop(c+r*1.5)}}function vr({note:e,bus:o,random:t},n,s,a=92){e(o,"sine",n,.34,[a*1.4,a,a*.72],.34*s,t(-.3,.3),0,.02),e(o,"sine",n,.05,[420,210],.06*s,0,0,.02)}function a1({ctx:e,bus:o,noise:t,random:n},s,a,r,i){for(let u=0;u<r;u++){let c=e.createBufferSource(),f=e.createBiquadFilter(),l=e.createGain(),d=s+n(0,i);c.buffer=t,f.type="bandpass",f.frequency.value=n(1e3,1900),f.Q.value=1.1,l.gain.setValueAtTime(.16*a,d),l.gain.exponentialRampToValueAtTime(8e-4,d+.11),c.connect(f).connect(l).connect(o),c.start(d,n(0,3.5)),c.stop(d+.12)}}function gr({ctx:e,bus:o,horn:t,note:n,random:s},a,r,i){for(let u=0;u<7;u++){let c=(u%3===2?290:152)*s(.96,1.05),f=s(0,.05),l=s(-.8,.8);for(let[d,p,h]of r)n(o,t,a+d+f,p,[c*h*.95,c*h*1.03,c*h*.95],.02*i,l,l,.2)}}var br=({ctx:e,bus:o,note:t},n,s,a)=>{for(let[r,i]of[[2820,.05],[2905,.04]]){let u=[];for(let c=0;c<=s*26;c++)u.push(r*(c%2?1.035:.985));t(o,"sine",n,s,u,i*a,0,0,.04)}},Pu={riuh:(e,o)=>rs(e,.17*o,{attack:1.1,length:4.4}),sepi:(e,o)=>rs(e,.07*o,{attack:1.1,length:4.4,bands:[[380,1,.5],[760,1.2,.25]]}),tambur:(e,o)=>{let t=e.ctx.currentTime+.03;for(let[n,s]of[[0,1],[.3,.7],[.6,1],[.9,.6],[1.05,.6],[1.2,1],[1.8,.9],[2.1,.6]])vr(e,t+n,s*o);a1(e,t+1.8,.6*o,10,.05),a1(e,t+2.1,.6*o,10,.05)},yel:(e,o)=>{let t=e.ctx.currentTime+.03;gr(e,t,[[0,.24,1],[.27,.24,1],[.54,.26,1.19],[.82,.42,1]],1.5*o),rs(e,.13*o,{attack:.1,length:1.2});for(let n of[1.3,1.55,1.8,1.95,2.1])vr(e,t+n,.9*o,104),a1(e,t+n,.55*o,8,.04)},gol:(e,o)=>{let t=e.ctx.currentTime+.02;rs(e,.85*o,{attack:.22,length:6.5,bend:1.18}),gr(e,t,[[0,1.9,1.35],[1.9,1.4,1.2]],1.7*o);for(let n=0;n<10;n++)vr(e,t+.5+n*.3,.8*o,86+n%2*14);a1(e,t+.8,.5*o,34,3.6);for(let n of[.7,1.5,2.6])for(let s of[466,587])e.note(e.bus,e.horn,t+n,.55,[s*.98,s,s*.99],.03*o,-.5,.4)},kecewa:(e,o)=>{rs(e,.4*o,{attack:.3,length:3.2,bend:.6}),gr(e,e.ctx.currentTime+.05,[[0,1.3,.98]],.9*o)},nyaris:(e,o)=>rs(e,.5*o,{attack:.35,length:2.8,bend:.72}),peluit:(e,o)=>br(e,e.ctx.currentTime+.02,.62,o),usai:(e,o)=>{let t=e.ctx.currentTime+.02;br(e,t,.3,o),br(e,t+.42,.3,o),br(e,t+.85,1.1,o)},tepuk:(e,o)=>{let t=e.ctx.currentTime+.02;a1(e,t,1.1*o,44,.07),vr(e,t,1.2*o,74),gr(e,t+.12,[[0,.32,1]],1.3*o)}};var c4={};Bs(c4,{ROPE:()=>m2,ROUND:()=>V0,VESSELS:()=>d1,boatAt:()=>ds,depth:()=>Af,draw:()=>Yu,elevation:()=>W0,ground:()=>p2,houses:()=>x1,level:()=>Fr,live:()=>s4,mud:()=>wf,pieceAt:()=>Sf,place:()=>Nu,rescues:()=>xs,sounds:()=>i4,surface:()=>za,trips:()=>j0,vesselAt:()=>x2});var Hu={A:["002640","1232"],B:["00063645443303","3342413000"],C:["4536160501103041"],D:["00062644422000"],E:["46060040","0333"],F:["460600","0333"],G:["45361605011030414323"],H:["0006","4046","0343"],I:["0006"],J:["4641301001"],K:["0006","460340"],L:["060040"],M:["0006234640"],N:["00064046"],O:["100105163645413010"],P:["00063645443303"],Q:["100105163645413010","2240"],R:["00063645443303","2340"],S:["453616050413334241301001"],T:["0646","2026"],U:["060110304146"],V:["062046"],W:["0610233046"],X:["0046","0640"],Y:["062346","2320"],Z:["06460040"],0:["100105163645413010"],1:["152620"],2:["05163645440040"],3:["0516364544334241301001","1333"],4:["30360242"],5:["460603334241301001"],6:["4536160501103041423303"],7:["064610"],8:["13334445361605041302011030414233"],9:["0110304145361605041343"],"-":["0343"]},$i=(e,o,t)=>(o[0]-e[0])*(t[1]-e[1])-(o[1]-e[1])*(t[0]-e[0])<0?[e,t,o]:[e,o,t];function lf(){let e=[],o={tris:e,poly(t,n,s=0){let a=n.map(([r,i])=>new lo(r,i));for(let r of Ls.triangulateShape(a,[]))e.push([t,s,...$i(...r.map(i=>n[i]))]);return o},line(t,n,s,a=0){for(let r=1;r<n.length;r++){let[i,u]=n[r-1],[c,f]=n[r],l=Math.hypot(c-i,f-u)||1,d=(c-i)/l*s/2,p=(f-u)/l*s/2,h=[[i-d+p,u-p-d],[c+d+p,f+p-d],[c+d-p,f+p+d],[i-d-p,u-p+d]];e.push([t,a,...$i(h[0],h[1],h[2])],[t,a,...$i(h[0],h[2],h[3])])}return o},ring(t,n,s,a,r,i,u=0,c=16){return o.line(t,Array.from({length:c+1},(f,l)=>[n+a*Math.cos(l/c*2*Math.PI),s+r*Math.sin(l/c*2*Math.PI)]),i,u)},disc(t,n,s,a,r=a,i=0,u=14){return o.poly(t,Array.from({length:u},(c,f)=>[n+a*Math.cos(f/u*2*Math.PI),s+r*Math.sin(f/u*2*Math.PI)]),i)},put(t,n,s,a){for(let[r,i,...u]of t.tris)e.push([r,i,...u.map(([c,f])=>[n+c*a,s+f*a])]);return o}};return o}function S0(e,o,{slant:t=0,weight:n=.155}={}){let s=lf(),a=[],r=0;for(let i of e){if(i===" "){r+=.42;continue}let u=0;for(let c of Hu[i]){let f=[];for(let l=0;l<c.length;l+=2){let d=+c[l],p=+c[l+1];u=Math.max(u,d),f.push([r+d*.145,(p/6-.5)*(1-n)])}a.push(f)}r+=u*.145+.3}s.w=r-.3+n;for(let i of a)s.line(o,i.map(([u,c])=>[u-(r-.3)/2+c*t,c]),n);return s}var Po=15133164,Cu={toyota:e=>e.ring(Po,0,0,.68,.45,.1).ring(Po,0,.06,.23,.36,.08).ring(Po,0,.2,.45,.17,.08),mitsubishi(e,o=13832223){for(let t of[90,210,330]){let n=t*Math.PI/180,s=[Math.cos(n)*.29,Math.sin(n)*.29],a=[-Math.sin(n)*.165,Math.cos(n)*.165];e.poly(o,[[0,-.12],[s[0]+a[0],s[1]+a[1]-.12],[2*s[0],2*s[1]-.12],[s[0]-a[0],s[1]-a[1]-.12]])}return e},honda:e=>e.line(Po,[[-.5,.46],[-.38,-.46],[.38,-.46],[.5,.46],[-.5,.46]],.08).line(Po,[[-.24,.34],[-.18,-.34]],.12).line(Po,[[.24,.34],[.18,-.34]],.12).line(Po,[[-.2,0],[.2,0]],.12),hyundai:e=>e.ring(Po,0,0,.72,.44,.08).line(Po,[[-.36,-.28],[-.2,.28]],.14).line(Po,[[.2,-.28],[.36,.28]],.14).line(Po,[[-.28,-.06],[.28,.06]],.12),suzuki:(e,o=13832223)=>e.poly(o,[[0,.5],[.5,.2],[.26,.08],[0,.24],[-.14,.16],[.16,-.02],[-.02,-.14],[-.5,.16]]).poly(o,[[0,-.5],[-.5,-.2],[-.26,-.08],[0,-.24],[.14,-.16],[-.16,.02],[.02,.14],[.5,-.16]]),wuling(e){for(let o of[-1,1])e.poly(Po,[[0,-.45],[o*.2,-.45],[o*.62,.42],[o*.36,.42]]).poly(Po,[[0,0],[o*.13,.18],[0,.42]]);return e},isuzu:e=>e.put(S0("ISUZU",13832223),0,0,1),hino:e=>e.put(S0("HINO",Po),0,0,1),fuso:e=>e.put(fs("mitsubishi"),0,.12,1).put(S0("FUSO",Po),0,-.52,.3),bird:(e,o=16777215)=>e.poly(o,[[-.62,-.1],[-.2,.02],[-.3,.5],[.08,.12],[.42,.2],[.62,.1],[.36,.04],[.1,-.2],[-.2,-.22],[-.5,-.42],[-.34,-.18]]),lion:(e,o=14232111)=>e.disc(16777215,0,0,.5,.5,0,20).ring(o,0,0,.45,.45,.07,1,20).poly(o,[[-.3,-.24],[-.33,.08],[-.2,.28],[.04,.33],[.2,.22],[.32,.06],[.24,-.02],[.3,-.12],[.14,-.14],[.1,-.28],[-.06,-.18],[-.12,-.32]],1).disc(16777215,.12,.1,.04,.04,2,6),kai:(e,o=2959984)=>e.put(S0("KAI",o,{slant:.28,weight:.2}),0,0,1).poly(15886881,[[.62,.5],[1.18,.5],[.98,.24],[.74,.24]],1),commuter:e=>e.disc(13836330,0,0,.5,.5,0,18).line(16777215,[[.24,.2],[.02,.3],[-.22,.18],[-.28,0],[-.22,-.18],[.02,-.3],[.24,-.2]],.12,1).line(16777215,[[-.06,0],[.3,0]],.1,1),mrt:e=>e.disc(675747,0,0,.5,.5,0,18).line(16777215,[[-.26,-.2],[-.26,.16],[0,-.08],[.26,.16],[.26,-.2]],.1,1),pertamina:e=>e.poly(2780085,[[-.5,-.4],[-.06,-.4],[-.22,-.02],[-.66,-.02]]).poly(10275643,[[0,-.4],[.44,-.4],[.12,.36],[-.32,.36]]).poly(14819628,[[.1,.42],[.36,-.1],[.7,-.1],[.44,.42]],1),jaklingko:e=>e.ring(1799611,-.3,0,.26,.26,.13).ring(3781962,.12,0,.26,.26,.13,1).ring(16225309,.54,0,.26,.26,.13)};function fs(e,o){return Cu[e](lf(),o)}function ff(e,o,t,n){for(let[s,a,...r]of e.tris)n(s,...r.map(([i,u])=>t(i*o,u*o,a)))}var c1=[1,1,1],df=[.045,.065,.09],oe=[.075,.078,.088],Ji=[.04,.042,.048],et=[.72,.74,.78],gt=[.95,.94,.9],dt=[.72,.035,.03],zu=[.92,.92,.9],pf=[1,.62,.14],uf=[.08,.3,.95],Qi=[.9,.06,.07],ku=[.018,.075,.26],Ct={mpv:{wx:[1.36,-1.38],r:.31,side:.865,face:"avanza",st:[[-2.2,.7,.78,.78,.66,"b"],[-2.16,1,1.08,.84,.75,"rg"],[-2.02,1.05,1.6,.86,.72,"q"],[-1.8,1.05,1.66,.865,.72,"g"],[-1.2,1.02,1.7,.865,.72,"p"],[-1.12,1.01,1.7,.865,.72,"g"],[-.32,.99,1.7,.865,.72,"p"],[-.22,.99,1.7,.865,.72,"g"],[.6,.97,1.64,.865,.69,"ws"],[1.32,.97,1.06,.85,.74,"b"],[1.88,.92,1,.83,.7,"b"],[2.12,.85,.92,.77,.62,"b"],[2.21,.62,.7,.66,.54]]},car:{wx:[1.4,-1.38],r:.335,side:.875,clad:!0,rail:[-1.7,.3,1.74],face:"xpander",st:[[-2.23,.74,.82,.77,.64,"b"],[-2.19,1.02,1.1,.84,.73,"rg"],[-1.92,1.1,1.61,.87,.7,"p"],[-1.72,1.09,1.67,.875,.7,"g"],[-1.18,1.06,1.71,.875,.71,"p"],[-1.1,1.05,1.71,.875,.71,"g"],[-.3,1.02,1.72,.875,.71,"p"],[-.2,1.01,1.72,.875,.71,"g"],[.56,.99,1.66,.875,.69,"ws"],[1.3,1,1.1,.865,.76,"b"],[1.9,.98,1.05,.85,.73,"b"],[2.14,.92,.98,.79,.66,"b"],[2.23,.66,.74,.68,.56]]},innova:{wx:[1.46,-1.36],r:.335,side:.915,face:"innova",st:[[-2.36,.74,.82,.82,.68,"b"],[-2.32,1.04,1.12,.89,.78,"rg"],[-2.1,1.1,1.66,.91,.75,"q"],[-1.92,1.1,1.74,.915,.75,"g"],[-1.24,1.07,1.79,.915,.76,"p"],[-1.16,1.06,1.79,.915,.76,"g"],[-.26,1.04,1.79,.915,.76,"p"],[-.16,1.04,1.79,.915,.76,"g"],[.68,1.01,1.71,.915,.73,"ws"],[1.46,1.01,1.11,.9,.78,"b"],[2,.95,1.03,.88,.74,"b"],[2.27,.86,.93,.81,.66,"b"],[2.37,.62,.7,.7,.56]]},hatch:{wx:[1.2,-1.2],r:.29,side:.84,face:"brio",st:[[-1.88,.66,.74,.72,.6,"b"],[-1.85,.92,1,.79,.68,"rg"],[-1.56,1.01,1.38,.83,.64,"q"],[-1.28,1,1.47,.84,.64,"g"],[-.42,.96,1.5,.84,.65,"p"],[-.33,.96,1.5,.84,.65,"g"],[.36,.93,1.46,.84,.63,"ws"],[1.06,.93,1.02,.83,.71,"b"],[1.56,.88,.95,.8,.68,"b"],[1.8,.8,.86,.74,.6,"b"],[1.88,.58,.65,.62,.5]]},suv:{wx:[1.44,-1.32],r:.39,side:.93,lift:.1,clad:!0,rail:[-1.7,.3,1.86],face:"fortuner",st:[[-2.36,.84,.92,.82,.68,"b"],[-2.32,1.1,1.18,.89,.78,"rg"],[-2.02,1.24,1.7,.92,.74,"q"],[-1.78,1.22,1.79,.93,.74,"g"],[-1.2,1.12,1.83,.93,.74,"p"],[-1.1,1.11,1.83,.93,.74,"g"],[-.26,1.09,1.84,.93,.74,"p"],[-.16,1.09,1.84,.93,.74,"g"],[.62,1.08,1.76,.93,.71,"ws"],[1.32,1.1,1.19,.92,.8,"b"],[1.96,1.05,1.13,.9,.77,"b"],[2.28,.97,1.04,.83,.69,"b"],[2.38,.72,.8,.72,.58]]},mpvLux:{wx:[1.52,-1.5],r:.35,side:.925,face:"alphard",st:[[-2.49,.8,.9,.83,.68,"b"],[-2.45,1.06,1.14,.9,.78,"rg"],[-2.28,1.12,1.8,.915,.78,"q"],[-2.02,1.12,1.9,.925,.79,"g"],[-.86,1.08,1.94,.925,.79,"p"],[-.76,1.08,1.94,.925,.79,"g"],[.46,1.04,1.93,.925,.79,"p"],[.58,1.04,1.92,.925,.79,"g"],[1.02,1.02,1.84,.925,.77,"ws"],[1.8,1.04,1.13,.915,.8,"b"],[2.22,1,1.08,.9,.77,"b"],[2.42,.93,1,.85,.72,"b"],[2.49,.62,.7,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.33,side:.91,face:"camry",st:[[-2.42,.66,.74,.76,.62,"b"],[-2.38,.94,1.01,.85,.72,"b"],[-1.82,.97,1.06,.89,.74,"rg"],[-1.06,.96,1.38,.91,.64,"g"],[-.48,.94,1.44,.91,.65,"p"],[-.38,.94,1.45,.91,.65,"g"],[.24,.92,1.41,.91,.64,"ws"],[1.1,.9,.99,.9,.75,"b"],[1.78,.84,.92,.88,.72,"b"],[2.26,.74,.81,.8,.64,"b"],[2.42,.52,.6,.66,.52]]},evMicro:{wx:[1,-1],r:.27,side:.75,blackRoof:!0,face:"airev",st:[[-1.48,.66,.74,.66,.56,"b"],[-1.46,1,1.06,.71,.61,"rg"],[-1.32,1.04,1.5,.74,.59,"q"],[-1.08,1.02,1.59,.75,.6,"g"],[0,.98,1.63,.75,.61,"p"],[.08,.98,1.63,.75,.61,"g"],[.66,.96,1.54,.75,.58,"ws"],[1.24,.98,1.06,.73,.62,"b"],[1.43,.94,1,.69,.58,"b"],[1.48,.62,.7,.63,.52]]},pickup:{wx:[1.56,-1.44],r:.385,side:.91,lift:.1,clad:!0,face:"hilux",st:[[-2.6,.98,1.02,.87,.81,"bed"],[-2.52,1.09,1.13,.9,.84,"bed"],[-1.02,1.09,1.13,.9,.84,"b"],[-.94,1.09,1.15,.9,.79,"rg"],[-.78,1.09,1.68,.91,.7,"g"],[-.12,1.07,1.78,.91,.71,"p"],[-.02,1.07,1.78,.91,.71,"g"],[.62,1.06,1.73,.91,.69,"ws"],[1.3,1.08,1.17,.9,.79,"b"],[1.98,1.04,1.12,.88,.76,"b"],[2.36,.95,1.03,.82,.68,"b"],[2.5,.7,.78,.72,.58]]},vanCommuter:{wx:[1.62,-1.5],r:.35,side:.94,van:!0,face:"hiace",st:[[-2.62,.9,2.02,.88,.76,"q"],[-2.56,1.16,2.14,.93,.8,"q"],[-2.32,1.16,2.21,.94,.82,"g"],[-1.02,1.15,2.25,.94,.83,"p"],[-.92,1.15,2.25,.94,.83,"g"],[.46,1.14,2.24,.94,.83,"p"],[.58,1.14,2.23,.94,.82,"g"],[1.42,1.12,2.1,.94,.79,"ws"],[2.22,1.12,1.21,.92,.8,"b"],[2.52,1,1.07,.87,.74,"b"],[2.62,.62,.7,.76,.64]]},angkot:{wx:[1.28,-1.2],r:.28,side:.79,van:!0,yellow:!0,face:"carry",st:[[-1.98,.8,1.68,.73,.62,"q"],[-1.94,1.02,1.76,.78,.66,"q"],[-1.74,1.02,1.82,.79,.67,"g"],[-.72,1.01,1.85,.79,.67,"p"],[-.64,1.01,1.85,.79,.67,"g"],[.3,1,1.84,.79,.67,"p"],[.4,1,1.83,.79,.67,"g"],[1.14,.98,1.74,.79,.65,"ws"],[1.68,.98,1.05,.78,.67,"b"],[1.9,.92,.98,.74,.62,"b"],[1.98,.6,.68,.68,.56]]}},Hr=(e,o,t,n,s)=>{let a=Ct[e],r=a.st,i=o/(r[r.length-1][0]-r[0][0]),u=t/a.side,c=n/Math.max(...r.map(f=>f[2]));return{...a,wx:a.wx.map(f=>f*i),side:t,st:r.map(([f,l,d,p,h,v])=>[f*i,l*c,d*c,p*u,h*u,v]),...s}};Ct.veloz=Hr("mpv",4.48,.875,1.7,{face:"veloz",clad:!0,r:.33,rail:[-1.75,.3,1.75]});Ct.ertiga=Hr("mpv",4.4,.868,1.66,{face:"ertiga"});Ct.calya=Hr("mpv",4.07,.828,1.6,{face:"calya",r:.29});Ct.raize=Hr("car",4.03,.855,1.6,{face:"raize",blackRoof:!0,r:.33,rail:[-1.5,.2,1.64]});Ct.brv={wx:[1.38,-1.32],r:.33,side:.89,clad:!0,rail:[-1.7,.2,1.7],face:"brv",st:[[-2.25,.72,.8,.79,.66,"b"],[-2.21,1,1.08,.86,.75,"rg"],[-1.95,1.06,1.55,.885,.72,"q"],[-1.75,1.05,1.62,.89,.72,"g"],[-1.14,1.02,1.66,.89,.72,"p"],[-1.05,1.02,1.66,.89,.72,"g"],[-.26,1,1.67,.89,.72,"p"],[-.16,1,1.67,.89,.72,"g"],[.5,.98,1.61,.89,.7,"ws"],[1.18,1,1.09,.88,.77,"b"],[1.9,.97,1.04,.86,.73,"b"],[2.16,.9,.97,.79,.66,"b"],[2.25,.64,.72,.69,.56]]};Ct.crv={wx:[1.4,-1.3],r:.365,side:.93,clad:!0,rail:[-1.65,.1,1.72],face:"crv",st:[[-2.35,.76,.84,.83,.69,"b"],[-2.31,1.04,1.12,.9,.78,"rg"],[-1.92,1.12,1.52,.925,.73,"q"],[-1.62,1.1,1.63,.93,.73,"g"],[-.98,1.06,1.68,.93,.74,"p"],[-.88,1.05,1.68,.93,.74,"g"],[-.08,1.03,1.69,.93,.74,"p"],[.02,1.03,1.69,.93,.74,"g"],[.42,1.02,1.64,.93,.72,"ws"],[1.14,1.04,1.12,.92,.81,"b"],[1.94,1,1.07,.9,.78,"b"],[2.25,.93,1,.83,.7,"b"],[2.35,.66,.74,.72,.58]]};Ct.hrv={wx:[1.32,-1.29],r:.345,side:.895,clad:!0,face:"hrv",st:[[-2.19,.74,.82,.8,.66,"b"],[-2.15,.98,1.05,.87,.74,"rg"],[-1.6,1.07,1.36,.89,.68,"q"],[-1.34,1.05,1.46,.895,.67,"g"],[-.62,1.02,1.55,.895,.68,"p"],[-.52,1.01,1.56,.895,.68,"g"],[.1,1,1.57,.895,.68,"p"],[.2,1,1.57,.895,.68,"g"],[.42,.99,1.54,.895,.67,"ws"],[1.18,1.01,1.09,.885,.77,"b"],[1.84,.98,1.05,.865,.74,"b"],[2.1,.92,.99,.8,.67,"b"],[2.19,.66,.74,.7,.57]]};Ct.rush={wx:[1.38,-1.3],r:.345,side:.848,lift:.06,clad:!0,rail:[-1.75,.15,1.76],face:"rush",st:[[-2.22,.78,.86,.76,.64,"b"],[-2.18,1.02,1.1,.82,.73,"rg"],[-2,1.1,1.6,.84,.7,"q"],[-1.8,1.09,1.69,.848,.7,"g"],[-1.22,1.06,1.73,.848,.7,"p"],[-1.13,1.05,1.73,.848,.7,"g"],[-.33,1.02,1.73,.848,.7,"p"],[-.24,1.02,1.73,.848,.7,"g"],[.4,1,1.65,.848,.68,"ws"],[1.08,1.02,1.11,.84,.74,"b"],[1.88,.99,1.07,.82,.71,"b"],[2.13,.92,.99,.76,.63,"b"],[2.22,.68,.76,.66,.54]]};Ct.pajero={wx:[1.46,-1.34],r:.385,side:.908,lift:.1,clad:!0,rail:[-1.7,.3,1.88],face:"pajero",st:[[-2.41,.84,.92,.82,.68,"b"],[-2.37,1.1,1.18,.88,.77,"rg"],[-2.06,1.18,1.64,.9,.73,"q"],[-1.8,1.17,1.76,.908,.73,"g"],[-1.18,1.13,1.82,.908,.73,"p"],[-1.08,1.12,1.82,.908,.73,"g"],[-.26,1.1,1.85,.908,.73,"p"],[-.16,1.1,1.85,.908,.73,"g"],[.52,1.08,1.77,.908,.7,"ws"],[1.24,1.1,1.19,.9,.79,"b"],[2,1.06,1.14,.88,.76,"b"],[2.32,.98,1.05,.82,.68,"b"],[2.41,.72,.8,.72,.58]]};Ct.stargazer={wx:[1.4,-1.38],r:.33,side:.89,face:"stargazer",st:[[-2.23,.7,.78,.8,.67,"b"],[-2.19,.98,1.05,.86,.76,"rg"],[-1.98,1.04,1.58,.885,.72,"q"],[-1.78,1.03,1.65,.89,.71,"g"],[-1.14,1,1.69,.89,.71,"p"],[-1.05,.99,1.69,.89,.71,"g"],[-.24,.97,1.69,.89,.71,"p"],[-.14,.97,1.69,.89,.71,"g"],[.62,.94,1.58,.89,.68,"ws"],[1.5,.94,1.02,.88,.74,"b"],[1.96,.86,.93,.84,.7,"b"],[2.16,.77,.83,.77,.63,"b"],[2.23,.56,.63,.68,.55]]};Ct.mikro={...Ct.angkot,livery:"mikro"};Ct.taxi={...Ct.mpv,yellow:!0,crown:1.72};Ct.patwal={...Ct.sedan,livery:"police",bar:1.46,strobe:4};Ct.ambulance={...Ct.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:Ct.vanCommuter.st.map((e,o)=>o>1&&o<5?[...e.slice(0,5),"q"]:e)};function l1(e,o,t,n,s){let a=e.index?e.toNonIndexed():e,r=a.attributes.position.count,i=new Float32Array(r*3);a.deleteAttribute("uv");for(let u=0;u<r;u++)i.set(o,u*3);a.setAttribute("color",new bt(i,3));for(let[u,c]of[["aLight",t],["aPaint",n],["aMatId",s]])a.setAttribute(u,new bt(new Float32Array(r).fill(c),1));return a}var hf=(e,[o,t,n,s,a])=>{let r=e.lift||0,i=n-t>.3;return[[o,.2+r,s*.93],[o,.36+r,s*.985],[o,.36+r+(t-.36-r)*.5,s],[o,t,s*.97],i?[o,n-.1,s*.97+(a-s*.97)*.84]:[o,t+(n-t)*.5,(s*.97+a)/2],[o,n-.015,a],[o,n+.035,0]]};function Bu(e){let o=e.fixed??(e.livery?[.9,.91,.91]:c1),t=e.livery||e.fixed?0:1,n=[],s=[],a=[],r=[],i=[],u=(x,b,w,y,[E,R,P])=>{for(let S of y?[[x,b,w],[x,w,y]]:[[x,b,w]])for(let A of S)n.push(...A),s.push(...E),a.push(0),r.push(R),i.push(P)},c=[o,t,0],f=[df,0,1],l=[oe,0,4],d=[ku,0,0],p=e.blackRoof?l:c,h=e.st,v=h.map(x=>hf(e,x)),m=(x,b,w)=>x===0?l:x===1?e.clad&&b!=="x"?e.livery?d:c:e.livery==="police"?d:c:x===2?e.livery==="police"&&w>1.2?d:c:x===3?b==="g"||b==="ws"&&!e.pillar?f:b==="p"?l:c:x===4?p:b==="ws"||b==="rg"?f:b==="bed"?l:b==="b"?c:p;for(let x=0;x+1<v.length;x++){let b=h[x][5],w=h[x][0];for(let y=0;y<6;y++){let E=v[x][y],R=v[x+1][y],P=v[x+1][y+1],S=v[x][y+1],A=m(y,b,w);u(E,R,P,S,A);let T=M=>[M[0],M[1],-M[2]];u(T(E),T(S),T(P),T(R),A)}}for(let[x,b]of[[v[0],-1],[v[v.length-1],1]])for(let w=0;w<6;w++){let y=S=>[S[0],S[1],-S[2]],E=x[w],R=x[w+1],P=w===0?l:c;b>0?u(E,y(E),y(R),R,P):u(E,R,y(R),y(E),P)}let g=new Ae;g.setAttribute("position",new te(n,3)),g.computeVertexNormals(),g=dl(g,.62),g.setAttribute("color",new te(s,3));for(let[x,b]of[["aLight",a],["aPaint",r],["aMatId",i]])g.setAttribute(x,new te(b,1));return g}var Sr=new _e;function _u(e,o,t){let n=[],s=[];ff(e,o,t,(r,...i)=>{Sr.setHex(r);for(let u of i)n.push(...u),s.push(Sr.r,Sr.g,Sr.b)});let a=new Ae;a.setAttribute("position",new te(n,3)),a.computeVertexNormals(),a.setAttribute("color",new te(s,3));for(let r of["aLight","aPaint","aMatId"])a.setAttribute(r,new te(new Float32Array(n.length/3),1));return[a]}function Fu(e,o=!0){let t=[Bu(e)],n=e.st.map(p=>hf(e,p)),s=n[0][0][0],a=n[n.length-1][0][0],r=p=>{let h=0;for(;h+2<n.length&&p>n[h+1][0][0];)h++;let v=Math.min(1,Math.max(0,(p-n[h][0][0])/(n[h+1][0][0]-n[h][0][0])));return n[h].map((m,g)=>[m[1]+(n[h+1][g][1]-m[1])*v,m[2]+(n[h+1][g][2]-m[2])*v])},i=(p,h)=>{if(h<=p[0][0])return p[0][1];for(let v=0;v<6;v++)if(h<=p[v+1][0])return p[v][1]+(p[v+1][1]-p[v][1])*(h-p[v][0])/Math.max(1e-6,p[v+1][0]-p[v][0]);return-1},u=(p,h)=>Math.max(0,i(r(p),h)),c=(p,h,v)=>{for(let m=0;m<1.2;m+=.01){let g=p>0?a-m:s+m;if(i(r(g),v)>=Math.abs(h)){let x=g,b=g+p*.01;for(let w=0;w<5;w++){let y=(x+b)/2;i(r(y),v)>=Math.abs(h)?x=y:b=y}return m?x:g}}return p>0?a:s},f=(p,[h,v,m,g],x,b,w,y,E,R,P)=>{let S=[],A=(C,k)=>{let F=C/x,O=k/b,Z=W=>(h[W]*(1-F)+v[W]*F)*(1-O)+(g[W]*(1-F)+m[W]*F)*O;return p(Z(0),Z(1))};for(let C=0;C<x;C++)for(let k=0;k<b;k++){let F=A(C,k),O=A(C+1,k),Z=A(C+1,k+1),W=A(C,k+1);S.push(F,O,Z,F,Z,W)}let[T,M,H]=S,z=[0,1,2].map(C=>{let k=(C+1)%3,F=(C+2)%3;return(M[k]-T[k])*(H[F]-T[F])-(M[F]-T[F])*(H[k]-T[k])});if(z[0]*w[0]+z[2]*w[2]<0)for(let C=0;C<S.length;C+=3)[S[C+1],S[C+2]]=[S[C+2],S[C+1]];let _=new Ae;_.setAttribute("position",new te(S.flat(),3)),_.computeVertexNormals(),t.push(l1(_,y,E,R,P))},l=(p,h,v)=>t.push(..._u(p,h,v)),d={P:t,half:u,reach:c,box(p,h,v,m,g,x,b,w=0,y=0,E=4,R=0){let P=new xt(p,h,v);R&&P.rotateZ(R),t.push(l1(P.translate(m,g,x),b,w,y,E))},end(p,h,v,{li:m=0,p:g=0,mid:x=4,both:b=!1,n:w=o?9:2,lift:y=.02}={}){if(m===1){let[E,R]=[0,1].map(P=>h.reduce((S,A)=>S+A[P]/4,0));d.end(p,h.map(([P,S])=>[P-(Math.abs(P)<Math.abs(E))*Math.sign(E)*.022,S+Math.sign(S-R)*.018]),oe,{both:b,n:w,lift:y-.008})}for(let E of b?[1,-1]:[1])f((R,P)=>[c(p,R,P)+p*y,P,R*E],h,w,o?2:1,[p,0,0],v,m,g,x)},flank(p,h,{p:v=0,mid:m=4,sides:g=[1,-1],n:x=o?6:2,m:b=o?3:1,lift:w=.008}={}){for(let y of g)f((E,R)=>[E,R,y*(u(E,R)+w)],p,x,b,[0,0,y],h,0,v,m)},wheel(p,h,v,{alloy:m=!0,dual:g=0,steel:x=[.5,.52,.55]}={}){for(let b of[-1,1]){let w=E=>b<0?E.rotateY(Math.PI):E,y=(E,R,P,S)=>t.push(l1(w(E).translate(p,v,b*(h+R)),P,0,0,S));if(t.push(l1(new Ce(v,v,.24+g,o?16:8,1,!0).rotateX(Math.PI/2).translate(p,v,b*(h-.085-g/2)),Ji,0,0,2)),!o){y(new s0(v,8),.036,Ji,2),y(new s0(v*.6,6),.05,et,3);continue}if(y(new ui(v*.62,v,16,1),.036,Ji,2),m){y(new s0(v*.64,12),.016,oe,4),y(new ui(v*.58,v*.66,16,1),.04,et,3);for(let E=0;E<10;E++){let R=(E>>1)/5*Math.PI*2+(E%2?.14:-.14);y(new Ve(v*.58,v*.085).translate(v*.3,0,0).rotateZ(R),.032,et,3)}}else{y(new s0(v*.63,12),.018,x,4),y(new s0(v*.26,10),.05,oe,4);for(let E=0;E<6;E++)y(new s0(v*.075,6).translate(v*.44,0,0).rotateZ(E*Math.PI/3),.022,oe,4)}}},badge(p,h,v,[m,g],x=.03){l(p,h,(b,w,y)=>[c(v,m-v*b,g+w)+v*(x+y*.006),g+w,m-v*b])},letter(p,h,[v,m],{sides:g=[1,-1],lift:x=.02}={}){for(let b of g)l(p,h,(w,y,E)=>[v+b*w,m+y,b*(u(v+b*w,m+y)+x+E*.006)])},merge:()=>ul(t)};return d}var Iu={avanza(e){e.end(1,[[-.5,.84],[.5,.84],[.44,.42],[-.44,.42]],oe),e.end(1,[[-.53,.85],[.53,.85],[.52,.815],[-.52,.815]],et,{mid:3,lift:.02}),e.end(1,[[.5,.86],[.8,.92],[.8,.8],[.54,.76]],gt,{li:1,both:!0}),e.end(1,[[.52,.62],[.76,.66],[.74,.42],[.52,.42]],oe,{both:!0}),e.end(-1,[[.6,1.02],[.83,1.02],[.84,.76],[.64,.82]],dt,{li:2,both:!0}),e.end(-1,[[-.62,.98],[.62,.98],[.62,.93],[-.62,.93]],et,{mid:3})},xpander(e){e.end(1,[[-.56,.92],[.56,.92],[.36,.44],[-.36,.44]],oe),e.end(1,[[.44,.96],[.82,.98],[.82,.9],[.5,.87]],gt,{li:1,both:!0}),e.end(1,[[.56,.8],[.6,.8],[.42,.46],[.37,.46]],et,{mid:3,both:!0,lift:.02}),e.end(1,[[.56,.76],[.76,.78],[.76,.54],[.52,.54]],oe,{both:!0}),e.end(1,[[.58,.74],[.73,.75],[.73,.6],[.56,.6]],gt,{li:1,both:!0,lift:.02}),e.end(-1,[[.46,1.04],[.84,1.06],[.84,.98],[.46,.97]],dt,{li:2,both:!0}),e.end(-1,[[.72,.98],[.84,.98],[.84,.74],[.75,.78]],dt,{li:2,both:!0})},innova(e){e.end(1,[[-.44,.87],[.44,.87],[.6,.38],[-.6,.38]],oe);for(let o of[.8,.7])e.end(1,[[-.44,o],[.44,o],[.45,o-.03],[-.45,o-.03]],et,{mid:3,lift:.02});e.end(1,[[.46,.87],[.86,.96],[.86,.84],[.5,.75]],gt,{li:1,both:!0}),e.end(1,[[.62,.6],[.8,.62],[.78,.42],[.64,.42]],oe,{both:!0}),e.end(-1,[[.62,1.08],[.88,1.1],[.88,.8],[.76,.8]],dt,{li:2,both:!0}),e.end(-1,[[-.6,1],[.6,1],[.6,.94],[-.6,.94]],et,{mid:3})},brio(e){e.end(1,[[-.44,.76],[.44,.76],[.44,.68],[-.44,.68]],et,{mid:3}),e.end(1,[[-.44,.56],[.44,.56],[.5,.36],[-.5,.36]],oe),e.end(1,[[.42,.79],[.79,.88],[.79,.74],[.47,.66]],gt,{li:1,both:!0}),e.end(1,[[.56,.52],[.7,.55],[.7,.42],[.56,.4]],oe,{both:!0}),e.end(-1,[[.56,.96],[.79,.98],[.79,.74],[.6,.78]],dt,{li:2,both:!0})},fortuner(e){e.end(1,[[-.48,.98],[.48,.98],[.4,.72],[-.4,.72]],oe),e.end(1,[[-.5,.99],[.5,.99],[.5,.955],[-.5,.955]],et,{mid:3,lift:.02}),e.end(1,[[-.56,.66],[.56,.66],[.5,.46],[-.5,.46]],oe),e.end(1,[[.48,.98],[.88,1.06],[.88,.97],[.5,.88]],gt,{li:1,both:!0}),e.end(1,[[.58,.8],[.82,.86],[.8,.56],[.6,.52]],oe,{both:!0}),e.end(-1,[[.5,1.12],[.89,1.15],[.89,1.02],[.54,1.02]],dt,{li:2,both:!0}),e.end(-1,[[-.5,1.09],[.5,1.09],[.5,1.04],[-.5,1.04]],et,{mid:3})},alphard(e){e.end(1,[[-.68,.96],[.68,.96],[.6,.38],[-.6,.38]],et,{mid:3});for(let o=.9;o>.42;o-=.09)e.end(1,[[-.62,o],[.62,o],[.6,o-.05],[-.6,o-.05]],oe,{lift:.02});e.end(1,[[.66,.98],[.88,1.02],[.88,.88],[.68,.86]],gt,{li:1,both:!0}),e.end(-1,[[.5,1.12],[.9,1.13],[.9,.86],[.74,.98]],dt,{li:2,both:!0}),e.end(-1,[[-.7,1.08],[.7,1.08],[.7,1.03],[-.7,1.03]],et,{mid:3,lift:.02})},camry(e){e.end(1,[[-.66,.58],[.66,.58],[.72,.34],[-.72,.34]],oe),e.end(1,[[-.44,.7],[.44,.7],[.5,.63],[-.5,.63]],oe),e.end(1,[[.42,.72],[.84,.82],[.84,.73],[.5,.64]],gt,{li:1,both:!0}),e.end(-1,[[.42,.95],[.85,.96],[.85,.8],[.5,.82]],dt,{li:2,both:!0})},veloz(e){e.end(1,[[-.56,.9],[.56,.9],[.42,.4],[-.42,.4]],oe);for(let o of[.8,.7,.6])e.end(1,[[-.5,o],[.5,o],[.48,o-.025],[-.48,o-.025]],et,{mid:3,lift:.04});e.end(1,[[.54,.9],[.82,.96],[.82,.87],[.58,.81]],gt,{li:1,both:!0}),e.end(1,[[.56,.68],[.78,.72],[.76,.44],[.54,.42]],oe,{both:!0}),e.end(-1,[[-.84,1],[.84,1],[.84,.93],[-.84,.93]],dt,{li:2}),e.end(-1,[[.62,1],[.85,1],[.85,.8],[.7,.86]],dt,{li:2,both:!0,lift:.03})},ertiga(e){e.end(1,[[-.46,.82],[.46,.82],[.4,.6],[-.4,.6]],oe);for(let o of[.79,.72,.65])e.end(1,[[-.42,o],[.42,o],[.41,o-.03],[-.41,o-.03]],et,{mid:3,lift:.04});e.end(1,[[-.56,.5],[.56,.5],[.5,.36],[-.5,.36]],oe),e.end(1,[[.48,.84],[.81,.92],[.81,.74],[.5,.64]],gt,{li:1,both:!0}),e.end(1,[[.62,.54],[.76,.56],[.74,.42],[.62,.4]],oe,{both:!0}),e.end(-1,[[.7,1.03],[.84,1.03],[.84,.78],[.62,.8]],dt,{li:2,both:!0}),e.end(-1,[[-.5,.94],[.5,.94],[.5,.89],[-.5,.89]],et,{mid:3})},calya(e){e.end(1,[[-.42,.8],[.42,.8],[.56,.38],[-.56,.38]],oe),e.end(1,[[-.42,.8],[.42,.8],[.42,.74],[-.42,.74]],et,{mid:3,lift:.04}),e.end(1,[[.44,.8],[.77,.89],[.77,.75],[.5,.67]],gt,{li:1,both:!0}),e.end(1,[[.6,.54],[.72,.56],[.72,.43],[.6,.42]],oe,{both:!0}),e.end(-1,[[.58,.98],[.79,.98],[.79,.76],[.66,.78]],dt,{li:2,both:!0})},raize(e){e.end(1,[[-.5,.74],[.5,.74],[.64,.38],[-.64,.38]],oe),e.end(1,[[-.44,.86],[.44,.86],[.46,.79],[-.46,.79]],oe),e.end(1,[[.42,.88],[.8,.94],[.8,.82],[.46,.78]],gt,{li:1,both:!0}),e.end(1,[[.68,.62],[.78,.64],[.76,.46],[.7,.46]],gt,{li:1,both:!0}),e.end(-1,[[-.82,.98],[.82,.98],[.82,.9],[-.82,.9]],oe),e.end(-1,[[.5,.99],[.82,1],[.82,.87],[.54,.89]],dt,{li:2,both:!0,lift:.035})},brv(e){e.end(1,[[-.52,.88],[.52,.88],[.48,.58],[-.48,.58]],oe),e.end(1,[[-.54,.93],[.54,.93],[.54,.87],[-.54,.87]],et,{mid:3,lift:.035}),e.end(1,[[-.58,.5],[.58,.5],[.5,.36],[-.5,.36]],oe),e.end(1,[[.52,.9],[.84,.96],[.84,.83],[.54,.76]],gt,{li:1,both:!0}),e.end(1,[[.6,.62],[.78,.65],[.76,.44],[.62,.42]],oe,{both:!0}),e.end(-1,[[.46,1.03],[.86,1.05],[.86,.92],[.46,.94]],dt,{li:2,both:!0}),e.end(-1,[[.76,.94],[.86,.94],[.86,.76],[.79,.8]],dt,{li:2,both:!0})},crv(e){e.end(1,[[-.56,.94],[.56,.94],[.5,.56],[-.5,.56]],oe),e.end(1,[[-.64,.48],[.64,.48],[.56,.36],[-.56,.36]],et,{mid:3}),e.end(1,[[.5,.95],[.89,1],[.89,.91],[.53,.85]],gt,{li:1,both:!0}),e.end(1,[[.62,.66],[.84,.7],[.82,.46],[.66,.44]],oe,{both:!0}),e.flank([[-2.05,1.34],[-1.95,1.34],[-2.13,1.06],[-2.24,1.06]],dt,{lift:.015}),e.end(-1,[[.52,1.06],[.9,1.08],[.9,.93],[.58,.95]],dt,{li:2,both:!0})},hrv(e){for(let o of[.86,.79,.72,.65,.58])e.end(1,[[-.5,o],[.5,o],[.49,o-.035],[-.49,o-.035]],oe);e.end(1,[[-.62,.48],[.62,.48],[.56,.36],[-.56,.36]],oe),e.end(1,[[.5,.9],[.85,.96],[.85,.88],[.52,.81]],gt,{li:1,both:!0}),e.end(1,[[.62,.6],[.8,.63],[.78,.45],[.64,.43]],oe,{both:!0}),e.end(-1,[[-.86,1],[.86,1],[.86,.92],[-.86,.92]],dt,{li:2}),e.end(-1,[[-.6,.6],[.6,.6],[.6,.5],[-.6,.5]],oe)},rush(e){e.end(1,[[-.44,.92],[.44,.92],[.56,.42],[-.56,.42]],oe);for(let o of[.88,.78])e.end(1,[[-.42,o],[.42,o],[.43,o-.03],[-.43,o-.03]],et,{mid:3,lift:.04});e.end(1,[[.44,.93],[.81,.99],[.81,.89],[.48,.82]],gt,{li:1,both:!0}),e.end(1,[[.6,.68],[.77,.7],[.75,.5],[.62,.48]],oe,{both:!0}),e.end(-1,[[.5,1.07],[.82,1.08],[.82,.93],[.56,.95]],dt,{li:2,both:!0}),e.end(-1,[[-.5,1.03],[.5,1.03],[.5,.97],[-.5,.97]],et,{mid:3})},pajero(e){e.end(1,[[-.5,.98],[.5,.98],[.4,.6],[-.4,.6]],oe);for(let o of[.93,.78])e.end(1,[[-.47,o],[.47,o],[.45,o-.04],[-.45,o-.04]],et,{mid:3,lift:.04});e.end(1,[[.5,.98],[.55,.98],[.46,.5],[.4,.5]],et,{mid:3,both:!0,lift:.035}),e.end(1,[[.52,.99],[.87,1.05],[.87,.93],[.54,.88]],gt,{li:1,both:!0}),e.end(1,[[.56,.8],[.8,.83],[.78,.54],[.54,.52]],oe,{both:!0}),e.end(-1,[[.7,1.14],[.88,1.15],[.87,.62],[.78,.62]],dt,{li:2,both:!0}),e.end(-1,[[-.5,1.08],[.5,1.08],[.5,1.03],[-.5,1.03]],et,{mid:3})},stargazer(e){e.end(1,[[-.82,.84],[.82,.84],[.82,.79],[-.82,.79]],gt,{li:1}),e.end(1,[[-.56,.66],[.56,.66],[.62,.36],[-.62,.36]],oe),e.end(1,[[.6,.68],[.79,.7],[.78,.48],[.63,.48]],gt,{li:1,both:!0,lift:.035}),e.end(-1,[[-.84,1],[.84,1],[.84,.95],[-.84,.95]],dt,{li:2}),e.end(-1,[[.7,1],[.85,1],[.85,.74],[.78,.74]],dt,{li:2,both:!0,lift:.03})},airev(e){e.end(1,[[-.64,.94],[.64,.94],[.64,.89],[-.64,.89]],gt,{li:1}),e.end(1,[[.36,.8],[.56,.8],[.56,.66],[.36,.66]],gt,{li:1,both:!0}),e.end(1,[[-.5,.5],[.5,.5],[.46,.36],[-.46,.36]],oe),e.end(-1,[[-.66,1],[.66,1],[.66,.94],[-.66,.94]],dt,{li:2}),e.end(-1,[[.4,.8],[.62,.8],[.62,.68],[.4,.68]],dt,{li:2,both:!0})},hilux(e){e.end(1,[[-.5,1],[.5,1],[.6,.6],[-.6,.6]],oe),e.end(1,[[-.5,.82],[.5,.82],[.52,.77],[-.52,.77]],et,{mid:3,lift:.02}),e.end(1,[[.52,1],[.86,1.06],[.86,.92],[.56,.86]],gt,{li:1,both:!0}),e.end(-1,[[.74,1.08],[.89,1.08],[.89,.76],[.74,.76]],dt,{li:2,both:!0})},hiace(e){e.end(1,[[-.5,.94],[.5,.94],[.5,.72],[-.5,.72]],oe),e.end(1,[[-.5,.86],[.5,.86],[.5,.82],[-.5,.82]],et,{mid:3,lift:.02}),e.end(1,[[-.6,.52],[.6,.52],[.6,.36],[-.6,.36]],oe),e.end(1,[[.52,1],[.88,1.08],[.88,.82],[.54,.76]],gt,{li:1,both:!0}),e.end(-1,[[.76,1.3],[.9,1.3],[.9,.76],[.76,.76]],dt,{li:2,both:!0})},carry(e){e.end(1,[[-.68,.84],[.68,.84],[.68,.66],[-.68,.66]],oe),e.end(1,[[.44,.83],[.66,.83],[.66,.67],[.44,.67]],gt,{li:1,both:!0,lift:.02}),e.end(1,[[.68,.83],[.75,.83],[.75,.68],[.68,.68]],pf,{li:3,both:!0}),e.end(1,[[-.72,.5],[.72,.5],[.72,.3],[-.72,.3]],oe,{lift:.05}),e.end(-1,[[.58,1],[.76,1],[.75,.68],[.58,.68]],dt,{li:2,both:!0})}},Lu={avanza:["toyota",.75,.86],xpander:["mitsubishi",.84,.9],innova:["toyota",.79,.88],brio:["honda",.72,.86],fortuner:["toyota",.86,.95],alphard:["toyota",.84,.94],camry:["toyota",.665,.86],airev:["wuling",.8,.85],hilux:["toyota",.84,.98],hiace:["toyota",.84,1.08],carry:["suzuki",.75,.92],veloz:["toyota",.85,.86],ertiga:["suzuki",.71,.84],calya:["toyota",.71,.86],raize:["toyota",.825,.8],brv:["honda",.76,.88],crv:["honda",.78,.95],hrv:["honda",.73,.83],rush:["toyota",.84,.87],pajero:["mitsubishi",.855,.95],stargazer:["hyundai",.73,.86]};function e2(e,o=!0){let t=Ct[e],{st:n,r:s,wx:a,side:r,van:i}=t,u=t.lift||0,c=t.livery?0:1,f=Fu(t,o),{box:l,end:d,flank:p,half:h}=f,v=n[n.length-1][0],m=n[0][0],g=(v+m)/2;l((v-m)*.94,.16,r*1.66,g,.25+u,0,oe);for(let M of a){let H=h(M,s)+.004;for(let z of[-1,1]){let _=new s0(s+.06,o?18:8,0,Math.PI);z<0&&_.rotateY(Math.PI),f.P.push(l1(_.translate(M,s,z*(H+.006)),oe,0,0,4))}f.wheel(M,H,s,{alloy:o&&t.face!=="carry"})}Iu[t.face](f);let[x,b,w]=Lu[t.face];o&&(f.badge(fs(x),.17,1,[0,b],.045),f.badge(fs(x),.13,-1,[0,w],.03));let y=t.yellow?[.95,.6,.03]:zu,E=.5+u,R=i?.62:.68+u;d(1,[[-.21,E+.06],[.21,E+.06],[.21,E-.05],[-.21,E-.05]],y,{lift:.06,n:1}),d(-1,[[-.21,R+.06],[.21,R+.06],[.21,R-.05],[-.21,R-.05]],y,{lift:.02,n:1}),d(-1,[[-r*.86,.44+u],[r*.86,.44+u],[r*.86,.26+u],[-r*.86,.26+u]],oe,{lift:.03});let P=n.findIndex(M=>M[5]==="ws"),S=n[P],A=n[P+1];for(let M of[-1,1]){let H=i?A[0]-.22:S[0]+.26,z=S[1]+.13,_=h(H,z-.1);l(.09,.03,.12,H,z-.03,M*(_+.03),oe),l(.1,.14,.17,H+.01,z+.03,M*(_+.13),t.livery||i?oe:c1,0,t.livery||i?0:1,0)}if(o){let M=n.find(C=>C[5]==="g"),H=n.filter(C=>C[5]==="p"&&C[0]>-1.4).map(C=>C[0]+.04),z=[...H,i?A[0]-.36:S[0]+.42];z.length>2&&!i&&(z[0]=Math.max(z[0],a[1]+s*.6));let _=C=>{let k=0;for(;k+2<n.length&&C>n[k+1][0];)k++;let F=(C-n[k][0])/(n[k+1][0]-n[k][0]);return n[k][1]+(n[k+1][1]-n[k][1])*F};for(let C of z){let k=_(C)-.01,F=Math.hypot(C-a[1],0)<s+.06?s*2+.06:.36+u;p([[C-.007,k],[C+.007,k],[C+.007,F],[C-.007,F]],oe,{n:1,lift:.004})}for(let C of z.slice(1)){let k=_(C)-.1,F=i?C-.3:C-.32;p([[F-.1,k+.018],[F+.08,k+.018],[F+.08,k-.018],[F-.1,k-.018]],i?oe:et,{n:1,m:1,mid:3,lift:.025})}if(M&&!i){let C=M[0],k=S[0]+.1;p([[C,_(C)+.02],[k,_(k)+.02],[k,_(k)-.012],[C,_(C)-.012]],t.face==="innova"||t.face==="alphard"?et:oe,{n:8,m:1,mid:3})}if(t.clad&&p([[a[1]+s+.08,.52+u],[a[0]-s-.08,.52+u],[a[0]-s-.08,.3+u],[a[1]+s+.08,.3+u]],oe,{lift:.012}),t.rail)for(let C of[-1,1])l(t.rail[1]-t.rail[0],.04,.04,(t.rail[0]+t.rail[1])/2,t.rail[2],C*r*.74,t.face==="fortuner"?et:oe,0,0,3);if(!i&&!t.bar&&e!=="pickup"){let C=n.find(k=>k[5]==="g");l(.16,.07,.035,C[0]+.14,C[2]+.06,0,oe,0,0,4,-.25)}}let T=n.findIndex(M=>M[5]==="rg");if(T>=0&&!["camry","hilux"].includes(t.face)){let M=n[T+1];l(.2,.045,M[4]*1.86,M[0]-.05,M[2]-.005,0,t.blackRoof?oe:c1,0,t.blackRoof?0:c,0,.1)}if(i){let M=n[0][2]-.16,H=r*.68,z=n[1][1]+.06;d(-1,[[-H,M],[H,M],[H*1.06,z],[-H*1.06,z]],df,{mid:1}),o&&d(-1,[[-r*.8,.68+u],[r*.8,.68+u],[r*.8,.67+u],[-r*.8,.67+u]],oe,{n:1})}if(e==="pickup"){for(let M of[-1,1])l(1.58,.06,.1,-1.74,1.17,M*.8,c1,0,1,0);l(.1,.06,1.6,-2.52,1.17,0,c1,0,1,0);for(let M of[-1,1])l(.06,.62,.06,-1.12,1.42,M*.66,oe);l(.06,.06,1.38,-1.12,1.73,0,oe)}if(t.crown&&(l(.3,.05,.6,-.1,t.crown+.03,0,oe),l(.2,.17,.54,-.1,t.crown+.13,0,[1,.92,.7],3,0,0),l(.21,.05,.4,-.1,t.crown+.12,0,[.03,.12,.45]),f.letter(fs("bird",1456524),.3,[-.74,.8]),f.letter(S0("BLUE BIRD",1456524,{slant:.2}),.12,[.12,.8])),e==="angkot"||e==="mikro"){let M=e==="mikro",H=(z,_,C,k,F,O)=>p([[z,C],[_,C],[_,k],[z,k]],F,{mid:0,n:10,m:1,...O});M?(H(-1.92,1.66,.88,.72,[.02,.13,.5]),H(-1.92,1.7,.7,.63,[.02,.34,.1]),f.letter(fs("jaklingko"),.26,[-1.25,.8],{lift:.03}),f.letter(S0("MIKROTRANS",16777215),.1,[.95,.8],{sides:[-1],lift:.03}),f.letter(S0("MIKROTRANS",16777215),.1,[.2,.8],{sides:[1],lift:.03}),l(1.3,.16,.9,-.5,1.93,0,[.7,.72,.75])):H(-1.92,1.72,.9,.78,[.86,.82,.7]),l(.16,.17,.74,.98,1.9,0,M?[.02,.02,.03]:[.92,.66,.04],3),l(.17,.08,.56,.985,1.9,0,M?pf:oe,3),p([[-.62,1.68],[.26,1.68],[.26,.4],[-.62,.4]],[.012,.014,.018],{sides:[-1],n:3,m:6,lift:.014}),l(.74,.1,.16,-.2,.74,-.8,[.16,.05,.03]),l(.84,.05,.14,-.18,.38,-.82,oe),l(.03,1.1,.03,.2,1.06,-.83,et,0,0,3)}if(t.bar){let M=t.barX??-.2,H=t.bar,z=t.strobe===4?uf:Qi;l(.3,.07,1.22,M,H+.06,0,oe);for(let _ of[-1,1])l(.24,.14,.46,M,H+.16,_*.36,z,t.strobe,0,0);if(l(.24,.12,.24,M,H+.15,0,[.9,.92,.94],0,0,0),t.livery==="ambulance"){for(let _ of[-1,1])l(.16,.12,.34,-2.3,2.24,_*.52,z,5,0,0);p([[-2.1,1.92],[.3,1.92],[.3,1.42],[-2.1,1.42]],[.5,.58,.62],{mid:1}),p([[-2.5,1.04],[2.2,1.04],[2.2,.9],[-2.5,.9]],Qi,{mid:0,n:12,m:1}),f.letter(S0("AMBULANS",13636636),.2,[-.9,1.24]);for(let[_,C]of[[.2,.07],[.07,.2]])p([[-.9-_,1.67+C],[-.9+_,1.67+C],[-.9+_,1.67-C],[-.9-_,1.67-C]],Qi,{mid:0,n:1,m:2,lift:.016})}if(t.livery==="police"){f.letter(S0("POLISI",16777215),.17,[0,.6]),f.badge(S0("POLISI",731755),.1,-1,[0,.74]);for(let _ of[-1,1])l(.06,.07,.2,v+.02,.6,_*.2,uf,4,0,0);l(.02,.6,.02,-1.5,1.35,.3,oe)}}return f.merge()}function Eh(){return Object.fromEntries(Object.keys(Ct).map(e=>[e,e2(e)]))}var Re=3290,Pe=4660,Nu=[Re,Pe,0,0,170,138,60,40,37,"Kampung Pulo, Kampung Melayu",{road:!0,reach:330,far:4200,detail:1500,closure:[170,117],view:[3340,4746,82,36,40,2],portrait:[3334,4742,98,30,42,2],start:15.75,weather:"rain"}],{sin:X,cos:Fe,min:jo,max:$t,hypot:Ca,floor:io,abs:ms,PI:Zt}=Math,De=at.smoothstep,Nn=at.clamp,Ie=at.lerp,e0=(e,o)=>(e%o+o)%o,Sa=2107963,H0=16052710,Ln=15886875,Cr=2701642,Pa=5858412,d2=9069113,yf=2845872,kr=13120043,t2=15774761,V0=150,Ha=-.45,h1=.8;function Fr(e){let o=e0(e,V0),t=.025*X(e*.5);return Ie(Ie(.2,h1,De(o,0,28)),Ha,De(o,86,122))+.65*De(o,138,V0)+t*De(o,20,34)*(1-De(o,80,92))}var wf=e=>{let o=e0(e,V0);return De(o,84,92)*(1-De(o,136,147))},Ou=[[3173,4800,3163,4825,3184,4867,3144,4868,3138,4814,3144,4788,3160,4778,3198,4772,3283,4775,3299,4768,3328,4721,3325,4684,3314,4649,3278,4618,3232,4571,3197,4520,3170,4492,3148,4462,3124,4417,3099,4400,3110,4380,3128,4380,3160,4428,3257,4549,3322,4619,3345,4648,3363,4685,3366,4701,3365,4737,3357,4759,3350,4770,3334,4787,3311,4795,3269,4802],[3270,5080,3248,5027,3144,4868,3184,4867,3195,4888,3205,4897,3234,4954,3292,5043,3300,5080]],x1=[[3186.5,4725.5,14.75,9.5,1.571,5],[3134.5,4753,15.5,6.5,4.623,5],[3158,4720.5,12,7,-.05,5],[3142.5,4729,17.75,5.5,-1.671,5],[3148,4736.5,16.25,5.25,-1.608,5],[3136,4726,14.75,6,1.571,5],[3128.5,4780,9.75,9.75,1.324,5],[3155,4652,11.75,8.25,1.5,5],[3157,4670.5,14.75,7,1.571,5],[3134.5,4669,16.5,14.75,1.571,5],[3140,4701.5,19.5,6.5,1.571,5],[3164,4702,18.25,5.25,-1.636,5],[3175.5,4697,11.25,7.75,1.571,5],[3186,4710.5,10,8.25,1.571,5],[3192,4669,19.5,12.5,1.601,5],[3167,4668.5,14.75,11.25,-1.518,5],[3177,4649.5,11.5,8.25,.052,5],[3192.5,4653,10.5,8.25,1.63,5],[3167.5,4635,14,10.75,.253,5],[3163,4619,16.5,9,-2.924,5],[3133.5,4625,12.75,7.25,-1.381,5],[3147,4620,13.75,6.5,1.658,5],[3155,4574,14.75,13.75,-1.158,5],[3131.5,4599.5,20,11.25,1.919,5],[3147.5,4552.5,22.75,12.75,-1.163,5],[3200,4603,13.25,8.5,2.001,5],[3164,4553.5,11,9.25,.509,5],[3128.5,4556,12,11.25,.49,5],[3426,4560,25,16.5,.094,5],[3341,4574.5,62,22.5,2.596,5],[3209.5,4567,14.25,11.25,.49,5],[3216.5,4577.5,16,8.75,.461,5],[3199.5,4588,12,7.5,-1.104,5],[3223,4585.5,16.75,9.75,.445,5],[3229,4593.5,17,8.75,.477,5],[3241,4608.5,13.25,11.5,-2.519,5],[3253,4639,13.25,7.25,-1.291,5],[3228.5,4634,15.5,6,-2.87,5],[3221,4620.5,17.75,15.5,-1.194,5],[3220.5,4675.5,13,8.25,1.571,5],[3233.5,4674.5,11.25,7.75,1.571,5],[3205,4675,16,7.75,-1.534,5],[3215,4701,21.25,7.75,-1.599,5],[3204.5,4694.5,13.25,6.75,-1.707,5],[3200,4717.5,11,9.5,-.11,5],[3226.5,4702,22.75,10.75,-1.597,5],[3248.5,4673,18.5,15.25,-3.071,5],[3250,4707.5,26.75,6.5,1.548,5],[3238,4703,23.75,9,1.505,5],[3270,4708,25.5,10,-1.618,5],[3258.5,4707.5,26,6.5,1.571,5],[3263,4659.5,11.5,11.5,.206,5],[3277.5,4658,14.75,6,.282,5],[3293,4653,14.25,7,.083,5],[3297,4669.5,24.75,12,-1.449,5],[3286,4672,13,7.25,-1.434,5],[3296,4703.5,19.5,7.75,1.571,5],[3306.5,4702.5,14.25,7,1.571,5],[3356.5,4616.5,63,23.5,2.581,5],[3423.5,4601.5,18.25,7.75,.132,5],[3410,4573,16.25,9,-1.423,5],[3421,4593.5,21.5,7.25,.137,5],[3418.5,4735.5,62,13.5,-1.299,5],[3393.5,4698,13,6.75,1.851,5],[3395.5,4673.5,26,13,.324,5],[3406.5,4693,23.25,17.75,-1.28,5],[3390,4665,32.25,5,-2.845,5],[3391.5,4733.5,16.75,6.75,-2.855,5],[3414,4777.5,14,8.75,-1.261,5],[3428,4769,17,5.5,.286,5],[3394,4740.5,15,6.75,-2.86,5],[3407.5,4742.5,54,8.75,-1.292,5],[3298,4724,13.75,6,0,5],[3302,4732.5,14.25,6.5,3.1,5],[3288.5,4745,12.5,7,1.571,5],[3276.5,4735.5,17.5,8.25,-1.467,5],[3248,4744,25.5,9.5,1.633,5],[3235.5,4725.5,13,7.75,1.571,5],[3218,4727,24,5.25,3.018,5],[3222,4719.5,18.25,6.5,-.132,5],[3224.5,4736.5,14.5,8.25,-.123,5],[3200.5,4729,10.5,8.25,1.571,5],[3209.5,4751.5,14.75,7.5,-1.857,5],[3200.5,4750,10,8.5,1.384,5],[3235.5,4747.5,18.25,6.5,1.571,5],[3220.5,4753,12,10.75,-.05,5],[3154,4756.5,26,12,2.981,6],[3283,4708,24.25,13,1.546,6],[3356.5,4558,14.75,11,-2.073,9],[3316.5,4553.5,17.75,7.5,3.41,9],[3294,4547.5,19.75,12.25,-1.104,9],[3387,4651.5,23.5,20.75,3.402,21]],Uu=[[3125.6,4420,3156.8,4420,3118,4396,3144,4389,3110,4368,3132,4359,3096,4319,3121,4315,3081,4297,3107,4284,3061,4281,3076,4261,3036,4273,3043,4252,3002,4269,3001,4249,2967,4276,2958,4266,2946,4298,2925,4298,2938,4322,2909,4325,2939,4341,2907,4338,2964,4385,2938,4385,2968,4401,2943,4405,2966,4426,2941,4422,2960,4444,2936,4435,2935,4476,2926,4447],[3230.3,5e3,3264,5e3,3248,5027,3282,5028,3258,5045,3293,5045,3267,5062,3297,5071,3268,5100,3298,5100,3269,5168,3300,5168,3270,5235,3302,5241,3259,5265,3284,5276,3217,5319,3236,5333,3174,5356,3194,5378,3133,5418,3155,5426,3118,5448,3137,5452,3109,5485,3128,5486,3117,5511,3138,5513,3143,5546,3166,5546,3209,5587,3235,5583]],ro=1.5,ln=3096,fn=4420,vo=246,K0=390,us=6;function Gu(e,o){let t=1e9,n=!1;for(let s of Ou)for(let a=0,r=s.length-2;a<s.length;r=a,a+=2){let i=s[r],u=s[r+1],c=s[a]-i,f=s[a+1]-u,l=Nn(((e-i)*c+(o-u)*f)/(c*c+f*f),0,1);t=jo(t,(e-i-c*l)**2+(o-u-f*l)**2),s[a+1]>o!=u>o&&e<(i-s[a])*(o-s[a+1])/(u-s[a+1])+s[a]&&(n=!n)}return(n?-1:1)*Math.sqrt(t)}function mf(e,o){let t=io(e),n=io(o),s=e-t,a=o-n,r=s*s*(3-2*s),i=a*a*(3-2*a),u=(c,f)=>B(c*157+f*3571,7);return Ie(Ie(u(t,n),u(t+1,n),r),Ie(u(t,n+1),u(t+1,n+1),r),i)}var o2=(e,o,t,n,s,a,r,i)=>1-De(Ca((e-t)/s,(o-n)/a),r,i),m1=e=>De(e,4432,4505)*(1-De(e,4784,4824));function Du(e,o,t){if(t<2.5)return-.55+$t(t,-12)*.12+.55*De(t,0,2.5);let n=mf(e*.11,o*.11)*.7+mf(e*.31+40,o*.31)*.3-.5,s=jo(2,(o>4785&&e>3165?.25:.062)*(t-2.5))+.34*n;return s=Ie(s,.07+.16*n,o2(e,o,3243,4700,90,80,.8,1.14)),s=Ie(s,.17+.42*De(e,3350,3432)+.25*n,o2(e,o,3390,4648,47,46,.75,1.15)),s+1.7*o2(e,o,3394,4774,40,33,.8,1.12)}var n2;function p2(){if(n2)return n2;let e=[],o=Math.ceil(vo*ro/us)+2,t=Math.ceil(K0*ro/us)+2;for(let a=0;a<t;a++)for(let r=0;r<o;r++)e.push(Gu(ln+r*us,fn+a*us));let n=new Float32Array(vo*K0),s=new Float32Array(vo*K0).fill(6);for(let a=0;a<K0;a++)for(let r=0;r<vo;r++){let i=r*ro/us,u=a*ro/us,c=io(i),f=io(u),l=f*o+c,d=Ie(Ie(e[l],e[l+1],i-c),Ie(e[l+o],e[l+o+1],i-c),u-f);n[a*vo+r]=Du(ln+r*ro,fn+a*ro,d)}for(let[a,r,i,u,c]of x1){let f=Ca(i,u)/2+6,l=Fe(c),d=X(c);for(let p=$t(0,io((r-f-fn)/ro));p<jo(K0,(r+f-fn)/ro);p++)for(let h=$t(0,io((a-f-ln)/ro));h<jo(vo,(a+f-ln)/ro);h++){let v=ln+h*ro-a,m=fn+p*ro-r,g=ms(v*l-m*d)-i/2,x=ms(v*d+m*l)-u/2,b=Ca($t(g,0),$t(x,0))+jo($t(g,x),0);s[p*vo+h]=jo(s[p*vo+h],b)}}return n2={height:n,wall:s}}function W0(e,o){let{height:t}=p2(),n=Nn((e-ln)/ro,0,vo-1.001),s=Nn((o-fn)/ro,0,K0-1.001),a=io(n),r=io(s),i=r*vo+a;return Ie(Ie(t[i],t[i+1],n-a),Ie(t[i+vo],t[i+vo+1],n-a),s-r)}var h2=1.32,Ef=()=>h2+.36*ft.uFlood.value,Af=(e,o,t)=>Ie(Ha,Fr(t),m1(o))-W0(e,o);function za(e,o,t){let n=Ie(Ha,Fr(t),m1(o)),s=W0(e,o);return Ef()+$t(n-$t(0,s)*(1-De(n-s,.15,.6)),jo(s,0))}function t0(e,o=.5,t=!1){let n=new wn(e.map(([i,u,c=0])=>new ne(i,c,u)),t,"catmullrom",o),s=n.getLength(),a=Math.ceil(s*1.5),r=n.getSpacedPoints(a);return{length:s,at(i,u){let c=Nn(i/s,0,1)*a,f=jo(a-1,io(c)),l=c-f,d=t?y=>r[e0(y,a)]:y=>r[Nn(y,0,a)],p=r[f],h=r[f+1],v=d(f-2),m=d(f+3);u.x=Ie(p.x,h.x,l),u.z=Ie(p.z,h.z,l),u.y=Ie(p.y,h.y,l);let g=d(f-1),x=d(f+2),b=Ie(h.x-v.x+p.x-g.x,m.x-p.x+x.x-h.x,l),w=Ie(h.z-v.z+p.z-g.z,m.z-p.z+x.z-h.z,l);return u.heading=Math.atan2(-w,b),u}}}var Ku=t0([[3352.8,4756.4],[3345,4745.5],[3332,4739.5],[3320,4738],[3314.4,4730.6]]),Wu=t0([[3352.8,4756.4],[3345,4745.5],[3337,4726],[3325,4709.5],[3315.6,4702.5]]),ju=t0([[3342.6,4768.4],[3330,4750],[3324,4727],[3319,4704],[3313,4690.5],[3301,4685.2],[3280,4685],[3249,4684.8]]),xf=t0([[3347,4672],[3337,4654],[3318,4630],[3288,4600],[3262,4572]]),j0=[[[4,17,33,46,Ku],[66,79,92,105,Wu]],[[9,34,52,75,ju]],[[4,34,39,69,xf],[77,107,112,142,xf]]],Br=3.4;function ds(e,o,t={}){let n=e0(o,V0),s=j0[e],a=s.findLastIndex(h=>n>=h[0]-Br),r=a<0;r&&(a=0);let[i,u,c,f,l]=s[a],d=n<c?De(n,i,u):1-De(n,c,f);l.at(l.length*d,t);let p=r?0:De(n,i-Br,i)+De(n,c-Br,c);return t.heading+=Zt*(1+p),t.going=n<c?n>i&&n<u?1:0:n<f?1:0,t.speed=t.going?l.length*6/(n<c?u-i:f-c)*(d*(1-d)):0,t.y=za(t.x,t.z,o)+.05*X(o*1.7+e*2),t}var Mf=[[3345.5,4697,8.5,9,-.19,0],null,[3309.5,4777,8,5,.12,1],[3331,4776.5,6.5,4,-.14,4]],d1=j0.length+Mf.length,m2=[[3311.6,4719],[3365.6,4719]],hs=4;function x2(e,o,t={}){if(e<j0.length)return ds(e,o,t);if(e===hs){let n=e0(o,V0),s=(r,i)=>De(n,r,i),a=s(28,42)-s(46,60)+.55*(s(106,120)-s(124,138));t.x=Ie(3360,3318.6,a),t.z=m2[0][1]+.25*X(o*.7),t.heading=.04*X(o*.5),t.speed=n>28&&n<42||n>46&&n<60||n>106&&n<120||n>124&&n<138?1.4:0}else{let[n,s,a,r,i,u]=Mf[e-j0.length],c=o*i+u;t.x=n+a*Fe(c),t.z=s+r*X(c),t.heading=Math.atan2(-r*Fe(c)*i,-a*X(c)*i),t.speed=ms(i)*Ca(a*X(c),r*Fe(c))}return t.going=t.speed>.1?1:0,t.y=za(t.x,t.z,o)+.04*X(o*1.5+e*2),t}var c2=1.25,f1=1.18,a2=[[.75,.42],[.75,-.42],[-.35,.45],[-.35,-.45],[-1.1,-.35]];function u1(e,o,t,n){n.x=e.x+(Fe(e.heading)*o+X(e.heading)*t)*c2-Re,n.z=e.z+(Fe(e.heading)*t-X(e.heading)*o)*c2-Pe,n.y=$t(0,e.y-.02)}var xs=[{house:[3302,4732.5],boat:0,trip:0,ladder:[3309.3,4732.2],count:4,end:[3379,4763]},{house:[3306.5,4702.5],boat:0,trip:1,ladder:[3310.4,4702.5],count:3,end:[3386,4764.5]},{house:[3248.5,4673],boat:1,trip:0,ladder:[3249.2,4680.9],count:5,end:[3377,4768]}],p1=[[3356.2,4757,3364.6,4758.2],[3346.4,4769.4,3358,4771.4]],Vu=xs.map(({boat:e,end:o},t)=>{let[,,n,s]=p1[e];return t0([[p1[e][0],p1[e][1],2.5],[n-1,s,2.5],[n+1.6,s+.3,1.2],[n+7.6,s+.8,1.2],[n+10.5,s+1,.06],[...o,.06]],.2)}),Tf=[{way:t0([[3325,4617],[3336,4631],[3353,4657],[3369,4681],[3375.6,4704],[3374.4,4724],[3371.6,4744],[3373.5,4752],[3378,4757],[3381,4761.5]]),y:1.2,slots:16,speed:.62,side:1.1},{way:t0([[3315.5,4746],[3312.5,4754.5],[3301,4759.6],[3289,4766],[3274,4769.4],[3230,4768.8],[3166,4767.6],[3151,4776],[3135,4791]]),y:1.2,slots:16,speed:.55,side:-1.2},{way:t0([[3236,4685],[3208,4685.2],[3170,4686],[3128,4687.2]]),y:.92,slots:4,speed:.5,side:.8}],Xe={};function l2(e,o,t,n){let s=e.way.length,a=e0(o*s/e.slots+1.5*B(o,e.slots)+t*e.speed,s);e.way.at(a,n),n.size=Nn(jo(a,s-a)/3,.001,1);let r=e.side*(o%2?1:-.6)+.5*X(t*.2+o);return n.x+=X(n.heading)*r,n.z+=Fe(n.heading)*r,n}var vf=(e,o,t,n,s=.92)=>$t(n+.24*(1-De(W0(e,o),.72,1)),za(e,o,t)-s),Rf=(e,o)=>o%4===1?"cart":o%4===3?"tube":"walk";function s2(e,o,t,n,s,a,r,i=0,u=0){let c=e2(o,!1),f=c.attributes.position,l=c.attributes.color,d=c.attributes.aPaint,p=new Ft().makeRotationFromEuler(new Is(u,a,i,"YZX")),h=new ne,v=new _e(r),{m}=e,g=m.next;for(let x=0;x<f.count;x++)h.fromBufferAttribute(f,x).applyMatrix4(p),m.c.fromBufferAttribute(l,x),d.getX(x)===1&&m.c.multiply(v),m.vertex(h.x+t-Re,h.y+n,h.z+s-Pe);if(c.index)for(let x of c.index.array)m.indices.push(g+x);else for(let x=0;x<f.count;x++)m.indices.push(g+x);c.dispose()}var un=new Wt(.5,1),Ut=new Ce(.5,.5,1,14),ps=new Ce(.5,.5,1,14).rotateX(Zt/2),gf=new Wt(.5,0),Pf=new Ae().setAttribute("position",new te([-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0],3));function qu(e,o,t){for(let n of[-.62,.62])o(ps,1382170,n,.3,0,.6,.6,.12);e(t,.05,.62,0,.95,.26,.26),e(Sa,-.35,.84,0,.72,.12,.27),e(t,.52,.72,0,.2,.5,.3),e(Pa,.62,1.05,0,.08,.1,.66),e(t,-.68,.72,0,.3,.14,.22)}function r2(e,o,t,n,s,a,r,i){let u=e.frame(o-Re,t-Pe,n),c=(f,l,d,p,h,v,m)=>e.shape(Pf,f,o-Re+Fe(n)*l+X(n)*p,d,t-Pe-X(n)*l+Fe(n)*p,h,v,m,n);u(10133658,0,.06,0,s+.4,.1,a+.4),c(r,0,1.75,0,s+.5,1.25,a+.7);for(let f of[-1,1]){u(r,0,.95,f*a/2,s,1.7,.08),u(i,0,1.72,f*(a/2+.33),s+.5,.16,.05);for(let l of[-.25,.25])u(14675698,l*s,1.15,f*(a/2+.05),s*.17,.62,.04)}u(r,-s/2,.95,0,.08,1.7,a),u(2764595,s/2-.5,.95,0,.06,1.7,a*.94);for(let f of[-1,1])u(r,s/2,.95,f*a*.36,.08,1.7,a*.28);e.light(16768926,o-Re+Fe(n)*(s/2-.4),1.95,t-Pe-X(n)*(s/2-.4),.35,.2,.35)}function Yu(e,o,t){let{box:n,shape:s,light:a}=e,r=()=>t.elapsed??0,i=(A,T,M)=>e.frame(A-Re,T-Pe,M),u=(A,T,M,H,z,_,C,k,F=0)=>s(A,T,M-Re,H,z-Pe,_,C,k,F),c=(A,T,M,H)=>e.beam(A,[T[0]-Re,T[1],T[2]-Pe],[M[0]-Re,M[1],M[2]-Pe],H),f=(A,T,M,H,z,_,C)=>e.text(A,T-Re,M,H-Pe,z,_,C);for(let[A,T,M,H,z,_,C]of[["mpv",3288,4771.6,.35,14210767,.02,.05],["hatch",3252,4771.6,.12,11875628,-.05,.02],["car",3206,4766.2,3.2,3104662,.03,-.04],["suv",3309.4,4751,1.1,2304045,.04,.03],["mpv",3222,4683.2,.06,9278618,-.03,.04],["hatch",3168,4688,3.05,14725178,0,.02],["car",3346,4641.5,-.95,15329247,.03,.03],["mpv",3372.4,4692,-1.25,8072490,-.03,.02],["sedan",3413,4637,-1.85,13620182,0,0],["mpv",3417.5,4651,-1.83,3820124,0,0],["pickup",3412.5,4660.5,-1.95,14209728,.02,0]])s2(e,A,T,T>3400?1.2:1.16,M,H,z,_,C);for(let A=0;A<11;A++){let[T,M,H]=A<6?[3190+A*2.3,4682.9,1.2]:[3297-(A-6)*2.1,4762.6+(A-6)*1.15,.9],z=H+.5*(B(A,3)-.5),_=i(T,M,z),C=A%4===2;qu((k,F,O,Z,W,G,xe)=>_(k,F,(C?.55:1)*O+1.05,Z+(C?O*.7:0),W,G,xe),(k,F,O,Z,W,G,xe,K)=>u(k,F,T+Fe(z)*O+X(z)*W,(C?.55:1)*Z+1.05,M-X(z)*O+Fe(z)*W,G,xe*(C?.6:1),K,z),[kr,2051983,2369580,H0][A%4])}for(let[A,T,M,H]of p1){let z=Math.atan2(-(H-T),M-A),_=Ca(M-A,H-T),C=i((A+M)/2,(T+H)/2,z);C(10976332,0,2.42,0,_,.12,1.9);for(let k=0;k<_;k+=.8)C(8215093,k-_/2+.4,2.5,0,.08,.05,1.9);for(let k=0;k<=_;k+=_/3)for(let F of[-1,1])u(Ut,yf,A+Fe(z)*k+X(z)*F*.62,1.9,T-X(z)*k+Fe(z)*F*.62,.58,.88,.58),C(d2,k-_/2,1.8,F*1,.1,3.2,.1);for(let k of[-1,1])C(Ln,0,3.4,k,_,.06,.06);for(let k=0;k<4;k++)C(9069113,_/2+.25+k*.35,2.25-k*.29,0,.36,.12,1.7)}let l=t0([[3372.5,4741.5],[3366,4742.4],[3362.4,4747],[3361.6,4756],[3357.4,4770],[3352.4,4784],[3347.5,4794]],.3);for(let A=0;A<l.length/.78;A++)for(let T=0;T<4;T++){if(l.at((A+.5*(T%2))*.78,Xe),T>1&&p1.some(([,,H,z])=>Ca(Xe.x-H+2,Xe.z-z+.3)<1.5))continue;let M=T<2?[.45,-.35][T]:0;u(un,[13616290,12563086,14208946][(A+T)%3],Xe.x+X(Xe.heading)*M,1+T*.3+(T>0?.05:0),Xe.z+Fe(Xe.heading)*M,.92,.42,.6,Xe.heading+.2*(B(A,T)-.5))}let d=(A,T,M,H)=>{for(let z=1;z<A.length;z++){let[_,C]=[A[z-1],A[z]],k=8,F=O=>[Ie(_[0],C[0],O),Ie(_[1],C[1],O)-T*4*O*(1-O),Ie(_[2],C[2],O)];for(let O=0;O<k;O++)if(c(M,F(O/k),F((O+1)/k),H),T>.3&&O){let[Z,W,G]=F(O/k);u(un,O%2?Ln:H0,Z,W-.22,G,.34,.5,.34)}}for(let[z,_,C]of A)u(Ut,10187846,z,_/2+.3,C,.24,_+.6,.24),u(Ut,Ln,z,_-.5,C,.3,.5,.3)};d(m2.map(([A,T])=>[A,5.9,T]),.7,15326382,.1),d([[3368.3,2.95,4689],[3370.6,2.95,4700],[3370.9,2.95,4712],[3369.8,2.95,4726]],.14,15777866,.09),r2(e,3383,4756,-.32,7.6,5.2,Ln,H0),r2(e,3394.5,4756.5,-Zt/2-.1,8.6,5.4,4159656,H0),r2(e,3398.5,4770.5,Zt-.3,8,5.4,15328468,13120043),f("POSKO PENGUNGSIAN",3381.4,3.2,4761.1,6.4,.2,"#c84a12");for(let A of[-1,1]){let[T,M]=[3381.4+A*3.3*Fe(.2),4761-A*3.3*X(.2)];u(Ut,Pa,T,1.9,M,.1,3.8,.1)}let p=[3386,4776.5],h=.22,v=i(...p,h),m=(A,T)=>[p[0]+Fe(h)*A+X(h)*T,p[1]-X(h)*A+Fe(h)*T];v(9278348,0,.06,0,10.4,.1,6.2),u(Pf,2981227,m(0,-1.5)[0],2.8,m(0,-1.5)[1],10.6,.9,3.6,h);for(let A of[-5,0,5])for(let T of[-3.1,.1]){let[M,H]=m(A,T);u(Ut,H0,M,1.4,H,.1,2.8,.1)}v(12159575,0,.9,-1.9,9,.1,1),v(14272416,-1,.86,1.9,7.4,.1,.9);for(let A=0;A<4;A++){let[T,M]=m(-3.2+A*2.1,.95);u(Ut,3882820,T,.35,M,.8,.6,.8),u(Ut,12107458,T,.95,M,1.1,.7,1.1),u(Ut,[15920346,13205807,15920346,10111522][A],T,1.29,M,.96,.04,.96),a(5941503,T-Re,.63,M-Pe,.72,.06,.72)}for(let A=0;A<9;A++){let[T,M]=m(-4+A,-1.9);u(A%3?un:Ut,[14209725,12999208,7246912][A%3],T,1.1,M,.5,.34,.5)}for(let A=0;A<7;A++){let[T,M]=m(-4+A*.95,1.9);u(Ut,H0,T,.98,M,.4,.14,.4)}for(let A=0;A<4;A++){let[T,M]=m(4.5,-1.6+A*.6);u(Ut,4889422,T,.42,M,.42,.72,.42)}f("DAPUR UMUM",m(0,.34)[0],2.75,m(0,.34)[1],5.6,h,"#1f6b5b");for(let A of[-2.6,2.6]){let[T,M]=m(A,0);a(16769702,T-Re,2.7,M-Pe,.9,.1,.16)}u(Ut,Ln,3376.4,1.15,4783.6,2,2.1,2),u(Ut,14277074,3376.4,2.25,4783.6,.7,.2,.7);for(let A=0;A<16;A++)i(3393.6+A%4*.95,4783+io(A/8)*.95,.1*(A%3-1))(A%5===2?H0:[12159575,10975562][A%2],0,.42+io(A/4)%2*.68,0,.86,.66,.86);for(let[A,T,M]of[[3375.4,4773.5,3833e3],[3375.6,4778.2,12077115],[3391.2,4766.2,5081685]])i(A,T,.3)(M,0,.07,0,3.4,.06,2.4),i(A+1,T-.6,.5)(12937772,0,.3,0,.7,.42,.45);for(let[A,T]of[[3388.4,4764.8],[3378.4,4772],[3391.6,4779.6],[3367.4,4764.8],[3359.4,4786]]){let M=A<3372?1.1:0;u(Ut,Pa,A,M+2.4,T,.12,4.8,.12),i(A,T,.6)(Sa,0,M+4.85,0,1.5,.16,.4);for(let H of[-1,1])a(16773320,A-Re+H*.45,M+4.74,T-Pe-H*.3,.5,.1,.36)}s2(e,"ambulance",3363.8,1.2,4775.4,1.88,16777215),s2(e,"patwal",3355.8,1.2,4792.4,1.7,16777215);let g=i(3368.4,4748.6,1.38);g(kr,2.5,2.25,0,1.8,1.9,2.2),g(1318954,3.35,2.6,0,.14,.8,1.9),g(1318954,2.6,2.65,0,.9,.6,2.24),g(Sa,0,1.55,0,6.4,.3,1.9),g(kr,-.9,2,0,4.6,.8,2.2),g(H0,-.9,2.02,0,4.64,.16,2.24),g(Pa,-1.7,2.9,0,2.2,1,1.5),g(t2,.3,2.85,0,1.2,.9,1.3);for(let A of[2.3,-1.9])for(let T of[-.95,.95]){let[M,H]=[3368.4+Fe(1.38)*A+X(1.38)*T,4748.6-X(1.38)*A+Fe(1.38)*T];u(ps,1382170,M,1.66,H,.92,.92,.34,1.38),u(ps,10134440,M,1.66,H,.42,.42,.4,1.38)}let x=[[[3367.2,2.9,4746],[3367.6,2.2,4742],[3368.8,1.5,4738.6],[3368,1.35,4732]],[[3368.3,2.9,4746.6],[3370.2,2.1,4742],[3371.4,1.5,4737],[3372,1.35,4730]]];for(let A of x)for(let T=1;T<A.length;T++)c(3112900,A[T-1],A[T],.17);c(Pa,[3367.4,3.3,4749.6],[3365.2,4,4748.4],.14),c(Ln,[3365.2,4,4748.4],[3364.3,4.25,4747.9],.2);let b=(A,T,M,H,z,_=4.6)=>{let C=i(A,T,M);for(let k of[-1,1])C(Pa,k*_*.42,2.2,0,.12,2.4,.12);C(+("0x"+z.slice(1)),0,3.1,0,_,_*.24,.12),f(H,A+X(M)*.08,3.1,T+Fe(M)*.08,_*.96,M,z);for(let k=-2;k<=2;k++)C(k%2?H0:Ln,k*1.1,1.72,.5,1.1,.3,.14),k%2&&C(Sa,k*1.1,1.4,.5,.1,.7,.5)};b(3355.5,4785.5,.62,"BANJIR","#c8322b",5),b(3446.6,4767.4,.35,"BANJIR","#c8322b",5),b(3437,4765.4,.35,"JALAN DITUTUP","#1d3f6e",5),b(3150.5,4771,.9,"BANJIR","#c8322b",5);let w=t0([[3447,4738],[3434.6,4693],[3424.6,4656],[3419,4636],[3411.4,4633.4],[3408.6,4641],[3414.6,4662],[3424.6,4699],[3436,4740],[3443,4746]],.5,!0),y=(A,T)=>w.at(e0(A*3.1+30,w.length),T);e.actor(A=>{A.box(5530429,2.5,1.75,0,1.7,1.7,2.3),A.box(1318954,3.32,2.1,0,.12,.7,1.9),A.box(1318954,2.6,2.1,0,.8,.56,2.34),A.box(5530429,3.55,1.2,0,.5,.7,2.2),A.box(Sa,-.1,.95,0,7,.26,1.9),A.box(5530429,-1.2,1.3,0,5.2,.4,2.4);for(let M of[-1,1]){A.box(5530429,-1.2,1.95,M*1.18,5.2,.12,.08),A.box(5530429,-1.2,1.65,M*1.18,5.2,.12,.08);for(let H=0;H<5;H++)A.box(5530429,-3.7+H*1.25,1.75,M*1.18,.1,.9,.1);A.light(16773828,3.82,1.25,M*.8,.06,.24,.34),A.text("EVAKUASI",-1.2,1.3,M*1.22,3,M>0?0:Zt,"#54633d")}for(let M of[2.4,-1.5,-2.8])for(let H of[-1,1])A.shape(ps,1382170,M,.52,H*.98,1.04,1.04,.36),A.shape(ps,8226693,M,.52,H*1.12,.5,.5,.2)},A=>{y(r(),Xe),A.position.set(Xe.x-Re,1.2,Xe.z-Pe),A.rotation.y=Xe.heading});let E=(A,T,M,H,z,_=st,C)=>{let k=o(A-Re,T-Pe,M,H,z,!1,_);return C&&(k.tint=C),k},R=16738842,P={};for(let A=0;A<6;A++){let T=-3+A%4*1.1,M=A<4?.62:-.62;E(3440,4720,0,A%3?0:pe,H=>{y(r(),P),H.x=P.x+Fe(P.heading)*T+X(P.heading)*M-Re,H.z=P.z-X(P.heading)*T+Fe(P.heading)*M-Pe,H.y=2.72,H.heading=P.heading+(M>0?-1.2:1.2),H.weight=.6},A===0?kn:st,A===0?5530429:void 0)}for(let A=0;A<j0.length;A++)for(let[T,M]of[[1.6,0],[-1.75,.25]])E(3350,4750,0,T>0?qe:Be,H=>{let z=ds(A,r(),P);u1(z,T,M,H),H.heading=z.heading,H.lean=T>0?.1*X(r()*1.3+A):.12,H.weight=T>0?.35+.35*X(r()*.9+A):.7,H.size=f1},No,R);for(let A of[2,3])E(3350,4700,0,A%2?ke:0,T=>{let M=ds(2,r(),P);u1(M,...a2[A],T),T.heading=M.heading+.3,T.size=f1},st);for(let A=j0.length;A<d1;A++)for(let[T,[M,H]]of(A===3?[[1.6,0],[-1.75,.25],[.5,.42],[-.4,-.42]]:[[-1.35,.35],[.95,-.5],[1.3,.55]]).entries()){let z=T===0||A===3&&T===1,_=A>hs&&T===2;E(3340,4720,0,z?qe:T%2?pe:Be,C=>{let k=r(),F=x2(A,k,P);u1(F,M,H,C),C.y+=A===3?0:.3,C.size=f1,C.heading=F.heading+(z?0:.8*(T-1.5)),C.weight=.5+.4*X(k*1.2+A*2+T),C.lean=z?.1+.1*X(k*1.6+A):.03*X(k+T)},_?Ht:z?No:st,z||A===hs?R:void 0)}for(let[A,T]of xs.entries()){let[M,H]=T.house,z=x1.find(K=>K[0]===M&&K[1]===H),[,,_,,C,k]=z,[F,O]=T.ladder,[,Z,W,G]=j0[T.boat][T.trip],xe=Vu[A];for(let K=0;K<T.count;K++){let j=(K-(T.count-1)/2)*jo(1.3,_*.5/T.count),ie=M+Fe(C)*j,q=H-X(C)*j,N=Z+.6+K*(W-Z-Br-3.2)/T.count,U=G+.8+K*1.7,$=K===T.count-1;E(ie,q,0,pe,Q=>{let je=r(),Y=e0(je,V0),Ee=T.scale??1,ce=k*1.34*Ee-.06;if(Q.size=jo(1-De(Y,134+K*.4,137+K*.4)+De(Y,141+K*.5,145+K*.5),1),Q.distance=0,Q.clip=void 0,Q.weight=1,Q.lean=0,Y<N||Y>=139)Q.x=ie-Re,Q.z=q-Pe,Q.y=ce,Q.heading=-.7+.5*X(je*.6+K*2),Q.lean=.12*X(je*2.2+K),Q.weight=.55+.45*X(je*1.3+K*1.7);else if(Y<U){let ze=ds(T.boat,je,P);u1(ze,...a2[K],Q);let Le=De(Y,N,N+1.6),wt=De(Y,N+1.6,N+3);if(wt<1){let Et=Ie(ie,F,Le)-Re,be=Ie(q,O,Le)-Pe,Ke=Ie(ce,k*Ee+.1,Le);Q.heading=Math.atan2(-(Q.z-be),Q.x-Et),Q.x=Ie(Et,Q.x,wt),Q.z=Ie(be,Q.z,wt),Q.y=Ie(Ke,Q.y,wt),Q.distance=.1+4*(Le+wt)}else Q.heading=ze.heading+.7+.4*(K%2?1:-1);Q.weight=Y<W?.4:0,Q.size=Ie(1,f1,wt)}else{let ze=jo((Y-U)*1.25,xe.length-K*1.05),Le=De(Y,U,U+1);xe.at($t(0,ze),Xe);let wt=ds(T.boat,je,P);u1(wt,...a2[K],Q),Q.x=Ie(Q.x,Xe.x-Re,Le),Q.z=Ie(Q.z,Xe.z-Pe,Le),Q.y=Ie(Q.y,Xe.y,Le),Q.size=Ie(f1,1,Le);let Et=ze>=xe.length-K*1.05;Q.heading=Et?-Zt/2+1.2*X(K*2):Xe.heading,Q.distance=Et?0:.1+ze,Q.weight=Et?.6:0}},$?Ht:st)}}for(let A=0;A<3;A++)E(3283.05,4705+A*2.6,A-.6,[At,pe,ke][A],T=>{T.y=6*1.34*(xs[0].scale??1)-.06,T.weight=.6+.4*X(r()*.8+A)});for(let[A,T]of Tf.entries())for(let M=0;M<T.slots;M++){let H=Rf(A,M),z=(_,C,k,F,O)=>{let Z=E(3300,4700,0,k,W=>{let G=r();l2(T,M,G,Xe),W.heading=Xe.heading,W.size=Xe.size,W.distance=5+G*T.speed,W.lean=H==="walk"?.05:.16;let xe=Xe.x+Fe(Xe.heading)*_+X(Xe.heading)*C,K=Xe.z-X(Xe.heading)*_+Fe(Xe.heading)*C;W.x=xe-Re,W.z=K-Pe,W.y=vf(xe,K,G,A===0&&xe>3375.5&&K>4752?.06+1.14*De(xe,3378,3375.5):T.y,F===Ht?.6:.92),O&&(W.y=$t(W.y,f2(xe,K,G,T)+.12))},F);return Z.wade=!O,Z};if(H==="walk"){let _=(M/2+A)%3>=1;z(0,0,_?pe:Be,st).load=_?"head":"arms",M%8===0&&z(-.5,.75,0,Ht)}else H==="cart"?(z(-1.75,.2,Be,st),z(1.6,.1,Be,U0)):(z(-1,0,Be,st),z(0,0,ke,Ht,!0))}for(let A=0;A<8;A++){let T=1.3+1.7*B(A,21),M=3371.5+(A%4-1.5)*1.5,H=4734.4+io(A/4)*2.6,z=(A%2?1:-1)*(.62+.3*B(A,22)),_=E(M,H,0,A%3?pe:0,C=>{let k=r(),F=k*z+A,O=$t(0,X(k*4.2+A*1.9));C.x=M+T*Fe(F)-Re,C.z=H+.75*T*X(F)-Pe,C.heading=Math.atan2(-.75*T*Fe(F)*z,-T*X(F)*z),C.distance=3+k*T*ms(z),C.clip=ho,C.weight=.5+.5*O,C.y=vf(C.x+Re,C.z+Pe,k,1.2,.42)+.16*O},Ht);_.wade=!0}for(let A=0;A<8;A++){let[T,M]=m(4.6-A*1.05,4.2+.25*X(A*2));E(T,M,h+(A<2?Zt/2:0),A===0?Be:A%4===2?At:A%4===3?ke:0,H=>{H.lean=.04*X(r()+A)})}for(let A=0;A<4;A++){let[T,M]=m(-3.2+A*2.1,-.15);E(T,M,h-Zt/2,qe,H=>{H.lean=.1+.06*X(r()*2.6+A)},U0,A%2?15921126:2981227)}for(let A=0;A<3;A++){let[T,M]=m(-3+A*2.6,2.75);E(T,M,h-Zt/2,Be,null,U0,15921126)}for(let[A,[T,M]]of[[3374.6,4773],[3376.2,4774.2],[3375.8,4772.6],[3374.8,4778],[3376.4,4778.6],[3391.8,4766.8]].entries())E(T,M,A*2.1,A%3?ke:Qs,H=>{H.lean=.05*X(r()*.9+A)},A%3===2?Ht:st);let S=t0([[3372,4764],[3380,4766.4],[3389,4769],[3393,4778.6],[3391,4781.4],[3379,4782],[3374.6,4776],[3371.6,4768]],.5,!0);for(let A=0;A<5;A++)E(3380,4768,0,A%2?Be:ke,T=>{let M=A*S.length/5+r()*1.05;S.at(e0(M,S.length),Xe),T.x=Xe.x-Re,T.z=Xe.z-Pe,T.heading=Xe.heading,T.distance=9+M,T.y=1.14*(1-De(Xe.x,3371.4,3374.6))+.06},st,A%2?R:void 0);for(let[A,T,M,H,z]of[[3365.6,4757.6,2.8,pe,R],[3359.4,4772.6,2.9,qe,R],[3366,4760.4,3.1,ke,16053486],[3361.8,4777.8,1.2,ke,16053486],[3357,4783,-.9,qe,Cr],[3358.6,4788.4,-1.2,At,Cr],[3366.6,4744.4,2.5,qe,t2],[3370.8,4751.4,.6,ke,t2],[3444,4771,-1,qe,Cr],[3152.6,4774.2,-.5,qe,Cr]])E(A,T,M,H,_=>{_.weight=.6+.4*X(r()*.8+A),_.y=1.2},kn,z);for(let A=0;A<5;A++)E(3363.6-A*1.5,4762.5+A*3.8,Zt-.4,[At,pe,ke,0][A%4],T=>{T.y=1.2,T.lean=.05*X(r()*1.1+A)});for(let A=0;A<8;A++){let[T,M,H]=A<5?[3303-A*9,4684+A%2*2,A%2?0:Zt]:A<7?[3270-(A-5)*15,4768+A%3,A%2?Zt:0]:[3317,4706,Zt/2];E(T,M,H,Be,z=>{let _=r(),C=e0(_,V0),k=X(_*1.5+A),F=.9*X(_*.23+A*2);z.size=$t(.001,De(C,109+A*.35,113+A*.35)*(1-De(C,137,141))),z.x=T+Fe(H)*(F+.18*k)-Re,z.z=M-X(H)*(F+.18*k)-Pe,z.y=1.2,z.lean=.2+.14*k,z.weight=1},No)}}var f2=(e,o,t,n)=>$t(1.2,za(e,o,t)-.12);function u2(e){let o=w0(0,0),t=o.shape;e({box:o.frame(0,0,0),light:o.frame(0,0,0,!0),shape:t,part:o});let n=o.finish().children[0];return[n.geometry,n.material]}function Xu({box:e,light:o,shape:t}){let n=(s,a,r)=>{let i=new ne(...s),u=new ne(...a).sub(i),c=new mc(r,u.length(),3,9);c.applyQuaternion(new Fo().setFromUnitVectors(new ne(0,1,0),u.clone().normalize())),t(c,Ln,i.x+u.x/2,i.y+u.y/2,i.z+u.z/2,1,1,1),c.dispose()};for(let s of[-1,1]){n([-2.4,.26,s*.92],[1.5,.26,s*.92],.31),n([1.5,.28,s*.92],[2.55,.46,s*.28],.29),e(H0,-.4,.34,s*1.22,2.1,.2,.04),e(2764595,-.3,.56,s*.92,3.4,.05,.1);for(let a=0;a<4;a++)e(Sa,-2+a*1.1,.42,s*1.2,.1,.14,.1)}n([2.55,.46,-.28],[2.55,.46,.28],.28),e(3883592,-.2,.12,0,4.6,.1,1.5),e(6121068,-2.35,.42,0,.16,.6,1.5);for(let s of[-1.3,.5])e(5068380,s,.42,0,.34,.1,1.5);e(1382427,-2.72,.82,0,.55,.55,.42),e(kr,-2.72,1.12,0,.5,.06,.38),e(1382427,-2.7,.3,0,.16,.9,.16),e(1382427,-2.2,.95,.16,.7,.07,.07),o(16774092,2.72,.72,0,.16,.16,.3)}function Zu({box:e,shape:o}){for(let t of[-1,1])for(let n=0;n<4;n++){let s=Ut.clone().rotateX(Zt/2);o(s,n%2?yf:3112847,-1.65+n*1.1,.1,t*.62,.62,.62,1),s.dispose()}for(let t=0;t<9;t++)e(t%2?12755036:11109957,0,.44,-1+t*.25,4.7,.1,.2);for(let t of[-1.9,0,1.9])e(d2,t,.36,0,.14,.1,2.2);e(14264224,.1,.62,.55,1.5,.22,.8),e(6979496,-.1,.95,.5,.8,.45,.6),o(un,13120043,-.45,.78,-.55,.7,.6,.6),o(un,14725178,.15,.74,-.6,.6,.5,.5),o(Ut,6270543,-.95,.8,-.75,.36,.6,.36),e(12159575,2,.75,.1,.5,.5,.6)}function $u({box:e,shape:o}){o(un,16777215,0,.24,0,.92,.52,.7),o(un,15328474,.05,.48,0,.3,.26,.24),e(14472906,0,.22,0,.12,.5,.72)}function Ju({box:e,shape:o}){e(3108767,0,.62,0,2.2,.5,1.2),e(2381179,0,.9,0,2.3,.07,1.3);for(let t of[-1,1])o(ps,1513756,-.2,.34,t*.72,.72,.72,.1),e(d2,-1.5,.95,t*.42,1.1,.07,.07);e(14264224,-.1,1.02,0,1.9,.2,1.1),e(6979496,-.45,1.38,0,.9,.55,.7),e(1382427,.45,1.4,-.2,.16,.6,.8),o(Ut,6270543,.85,1.3,.3,.4,.6,.4),o(un,13120043,.1,1.35,.4,.6,.5,.5),o(un,14725178,-.5,1.8,.05,.7,.45,.55)}function Qu(){return[["Kasur dan papan",({box:e})=>{e(16777215,0,0,0,1.9,.2,1.1),e(14672874,0,.02,0,1.92,.05,1.12)},26],["Galon hanyut",({shape:e})=>{e(Ut,10475263,0,0,0,.34,.5,.34),e(Ut,10475263,0,.3,0,.14,.14,.14),e(Ut,3963064,0,.37,0,.16,.07,.16)},26],["Sampah hanyut",({box:e,shape:o})=>{o(gf,16777215,0,0,0,.6,.22,.42),o(gf,13619151,.35,0,.2,.3,.2,.34),e(15263976,-.35,.02,-.12,.34,.06,.22)},76]]}var _r=t0([[3159,4794],[3172,4787.6],[3230,4786],[3285,4785],[3318,4776],[3336,4762],[3346,4734],[3347,4702],[3336,4664],[3318,4640],[3276,4596],[3228,4544],[3178,4478],[3150,4438]]),bf=[[3275,4685],[3228,4766],[3262,4753],[3283,4728],[3318,4712],[3212,4690],[3180,4678],[3345,4655],[3366,4715],[3300,4640],[3268,4722],[3195,4742],[3380,4715],[3400,4642],[3312.5,4742],[3362,4709],[3360.5,4738],[3308,4715]];function Sf(e,o,t){if(e%5<3){let n=_r.length,s=io(B(e,31)*9),a=e0((s/9+.03*(B(e,36)-.5))*n+o*(1.6+.3*B(s,32)),n);_r.at(a,t);let r=(B(s,33)-.5)*17+4.4*(B(e,33)-.5)+.5*X(o*.16+e);t.x+=X(t.heading)*r,t.z+=Fe(t.heading)*r,t.size=Nn(jo(a,n-a)/12,.001,1)}else{let[n,s]=bf[e%bf.length],a=o*.045+e*2.4,r=.9+1.5*B(e,34);t.x=n+r*Fe(a)*1.2,t.z=s+r*.6*X(a*1.3),t.size=1}return t.y=za(t.x,t.z,o),t.heading=e*1.7+.35*o*(B(e,35)-.5)*2+.4*X(o*.4+e),t}function e4(){let e=new fo;e.name="Tiang duga";let[o,t]=u2(({box:s})=>{for(let a of[-1,1])s(Pa,a*.82,2.2,-.1,.14,6,.14);s(H0,0,2.35,-.05,1.7,5,.08),s(Sa,0,5.05,-.05,1.9,.14,.2)}),n=new He(o,t);if(n.castShadow=!0,e.add(n),typeof window<"u"){let s=document.createElement("canvas");s.width=168,s.height=512;let a=s.getContext("2d"),r=f=>512*(1210-f)/480,i=[[1210,950,"#d3322b"],[950,900,"#ee7d1c"],[900,830,"#f3c531"],[830,730,"#3f9a57"]];a.fillStyle="#fbfaf4",a.fillRect(0,0,168,512);for(let[f,l,d]of i)a.fillStyle=d,a.fillRect(0,r(f),44,r(l)-r(f));a.fillStyle="#16202a",a.textAlign="right",a.textBaseline="middle",a.font="800 46px sans-serif";for(let f=740;f<=1200;f+=10){let l=f%50===0;a.fillRect(44,r(f)-(l?2.5:1),l?30:16,l?5:2.4),l&&f<1200&&a.fillText(String(f),164,r(f)+2)}let u=new m0(s);u.colorSpace=bn,u.anisotropy=8;let c=new He(new Ve(1.66,4.8),new We({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.12}));c.position.set(0,2.42,0),e.add(c)}return e.position.set(3359.6-Re,0,4731-Pe),e.rotation.y=.72,e}function t4(){let{height:e,wall:o}=p2(),t=new Uint16Array(vo*K0*2),n=D1.toHalfFloat;for(let y=0;y<e.length;y++)t[y*2]=n(e[y]),t[y*2+1]=n(o[y]);let s=new uo(t,vo,K0,lc,G1);s.minFilter=s.magFilter=Bo,s.needsUpdate=!0;let a=4,r=io((vo-1)*ro/a),i=io((K0-1)*ro/a),u=[],c=[],f=[],l=[],d=new Map,p=[];for(let y=0;y<=_r.length;y+=9){let E=_r.at(y,{});p.push([E.x,E.z,Fe(E.heading),-X(E.heading)])}let h=(y,E)=>{let R=E*(r+1)+y;if(d.has(R))return d.get(R);let P=ln+y*a,S=fn+E*a,A=1e9,T;for(let H of p){let z=(P-H[0])**2+(S-H[1])**2;z<A&&(A=z,T=H)}let M=Ie(.22,1,1-De(Math.sqrt(A),13,34));return d.set(R,u.length/3),u.push(P-Re,0,S-Pe),c.push(T[2]*M,T[3]*M,m1(S),1),f.push(-9),u.length/3-1};for(let y=0;y<i;y++)for(let E=0;E<r;E++){let R=ln+E*a,P=fn+y*a;if(jo(W0(R,P),W0(R+a,P),W0(R,P+a),W0(R+a,P+a),W0(R+a/2,P+a/2))>Ie(Ha,h1+.06,m1(P+a/2))+.04)continue;let A=h(E,y),T=h(E+1,y),M=h(E,y+1),H=h(E+1,y+1);l.push(A,M,T,T,M,H)}for(let[y,E]of Uu.entries()){let R=H=>{let z=[];for(let _=0;_<E.length;_+=4)z.push([E[_+H],E[_+H+1]]);return t0(z,.4)},P=R(0),S=R(2),A=90,T={},M={};for(let H=0;H<=A;H++){let z=H/A;P.at(P.length*z,T),S.at(S.length*z,M);let _=M.x-T.x,C=M.z-T.z,k=Ca(_,C),F=y?-.7:.7;for(let[O,Z]of[[-3/k,.1],[0,-.55],[.45,-1.9],[.55,-1.9],[1,-.55],[1+3/k,.1]]){u.push(T.x+_*O-Re,0,T.z+C*O-Pe),f.push(Z),c.push(Fe(T.heading)*F,-X(T.heading)*F,0,1-De(z,0,1));let W=u.length/3-1;H&&O<1.0001&&l.push(...y?[W-6,W,W-5,W,W+1,W-5]:[W-6,W-5,W,W,W-5,W+1])}}}let v=new Ae;v.setAttribute("position",new te(u,3)),v.setAttribute("aBed",new te(f,1)),v.setAttribute("normal",new te(u.map((y,E)=>E%3===1?1:0),3)),v.setAttribute("aFlow",new te(c,4)),v.setIndex(l);let m={uField:{value:s},uLevel:{value:.2},uMud:{value:0},uBase:{value:h2},uLift:{value:0},uClock:{value:0},uLamps:{value:Array.from({length:8},()=>new oo)}},g=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});g.onBeforeCompile=y=>{Object.assign(y.uniforms,m,{uOnlyDepth:{value:0},uNight:ft.uNight,uWet:ft.uWet,uHorizon:ft.uHorizon,uZenith:ft.uZenith,uSunDir:ft.uSunDir,uSunCol:ft.uSunCol,uSunAmt:ft.uSunAmt});let E=`uniform sampler2D uField;uniform float uLevel,uBase,uLift;varying vec3 vAt;varying vec4 vFlow;varying float vBed;
      vec2 fieldAt(vec2 p){return texture2D(uField,((p-vec2(${ln}.,${fn}.))/${ro.toFixed(2)}+.5)/vec2(${vo}.,${K0}.)).rg;}
`;y.vertexShader=`attribute vec4 aFlow;attribute float aBed;
`+E+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 here=(modelMatrix*vec4(position,1.)).xz;
      float g=aBed>-5.?aBed:fieldAt(here).r,up=mix(${Ha.toFixed(2)},uLevel,aFlow.z);
      transformed.y+=uBase+uLift+max(up-max(0.,g)*(1.-smoothstep(.15,.6,up-g)),min(g,0.));
      vAt=vec3(here.x,transformed.y,here.y);vFlow=aFlow;vBed=aBed;`),y.fragmentShader=E+`uniform float uMud,uClock,uNight,uWet,uSunAmt;uniform vec3 uHorizon,uZenith,uSunDir,uSunCol;uniform vec4 uLamps[8];
      ${L0}
      uniform float uOnlyDepth;vec2 slope;float foam,sheet,soil,thick,crest,mirror;
      // Two copies of a pattern that travel with the stream and take turns.
      float carried(vec2 p,vec2 v,float scale,float rate){
        float a=fract(uClock*rate),b=fract(a+.5),w=abs(a*2.-1.);
        return mix(vnoise((p-v*a/rate)*scale),vnoise((p-v*b/rate)*scale+37.),w);
      }
      // Slope of smooth noise, so that a wave costs one look instead of three.
      vec2 lean(vec2 p){
        vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);
        float a=hash12(i),b=hash12(i+vec2(1.,0.)),c=hash12(i+vec2(0.,1.)),e=hash12(i+vec2(1.,1.));
        return d*vec2(mix(b-a,e-c,u.y),mix(c-a,e-b,u.x));
      }
      // Ripples lie across the stream: short along it, long over it.
      vec2 ripple(vec2 p,vec2 along,float pace,float scale,float turn){
        vec2 a=vec2(along.x*cos(turn)-along.y*sin(turn),along.x*sin(turn)+along.y*cos(turn)),b=vec2(-a.y,a.x);
        vec2 q=vec2(dot(p,a)-pace*uClock,dot(p,b)*.55)*scale,g=lean(q);
        return a*g.x+b*g.y*.55;
      }
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vAt.xz,f=vBed>-5.?vec2(vBed,6.):fieldAt(p),v=vFlow.xy*2.1;
      float px=max(length(dFdx(p)),length(dFdy(p))),near=1.-smoothstep(.12,.7,px),mid=1.-smoothstep(.4,2.6,px);
      float ragged=vBed>-5.?0.:(vnoise(p*.85)-.5)*.13+(vnoise(p*2.9)-.5)*.06*near;
      float up=mix(${Ha.toFixed(2)},uLevel,vFlow.z);
      thick=up-f.r+ragged*step(-.4,f.r);
      sheet=smoothstep(.0,.13,thick);
      if(uOnlyDepth>.5&&sheet<.6)discard;
      float deep=smoothstep(.1,2.3,thick),lead=length(vFlow.xy),wallAt=max(f.g,0.);
      vec2 along=normalize(v+vec2(1e-4));
      // One direction for the whole reach keeps the crests from shearing.
      vec2 wind=normalize(vec2(.55,-.83));
      float silt=carried(p,v,.045,.05),thread=carried(vec2(dot(p,along),dot(p,vec2(-along.y,along.x))*3.),vec2(lead*2.1,0.),.16,.12);
      slope=ripple(p,wind,.55,.42,.0)*.075*(1.-smoothstep(.9,3.,px))
        +ripple(p,wind,.75,1.05,.55)*.100*(1.-smoothstep(.35,1.1,px))
        +ripple(p,wind,.95,2.3,-.45)*.095*(1.-smoothstep(.16,.5,px))
        +ripple(p,wind,1.2,5.1,.2)*.080*(1.-smoothstep(.07,.22,px));
      slope*=.65+.5*lead;
      crest=length(slope)*4.;
      // Waves run out from the walls, and foam clings to them.
      float skin=exp(-wallAt*.9)*step(-.3,f.r)*step(wallAt,5.5);
      float ringed=sin(wallAt*5.6-uClock*2.4+vnoise(p*.5)*6.);
      slope+=wind*ringed*.10*skin*near;
      vec2 cellAt=fract(p*.72)-.5;float drop=length(cellAt);
      slope+=cellAt*uWet*sin(drop*34.-uClock*12.)*(1.-smoothstep(.1,.46,drop))*.8*near;
      float lace=vnoise(p*3.1-v*uClock*.12)*.6+vnoise(p*7.3+uClock*.2)*.4;
      foam=smoothstep(.62,.95,exp(-wallAt*2.6)*step(wallAt,5.5)*.75+.5*lace);
      foam=max(foam,skin*.35*smoothstep(.86,1.,ringed)*smoothstep(.35,.7,lace)*near);
      foam=max(foam,smoothstep(.73,.86,thread)*smoothstep(.45,.95,lead)*smoothstep(.45,.75,lace)*.5*near);
      foam=max(foam,(1.-smoothstep(.01,.07,abs(thick-.05)))*.55*step(-.3,f.r)*step(vBed,-5.)*smoothstep(.35,.62,lace));
      vec3 shallow=vec3(.165,.112,.060),body=vec3(.112,.070,.034),dim=vec3(.062,.043,.025);
      vec3 tone=mix(mix(shallow,body,smoothstep(.0,.45,thick)),dim,deep*.85);
      tone*=.82+.34*silt;
      // The feet of the houses stand on their dark image.
      vec3 eye=normalize(vAt-cameraPosition);
      vec2 out2=eye.xz/max(length(eye.xz),.05);float climb=-eye.y/max(length(eye.xz),.05);
      mirror=0.;
      if(f.g<5.9&&vBed<-5.)for(int i=0;i<4;i++){
        float t=.35+float(i)*1.25;
        float hit=1.-smoothstep(-.1,.5,fieldAt(p+out2*t+slope*t*1.3).g);
        mirror=max(mirror,hit*(1.-smoothstep(3.8,5.4,t*climb)));
      }
      tone*=1.-.42*mirror;
      tone=mix(tone,vec3(.36,.33,.28),foam*.8)*mix(1.,.15,uNight);
      float cover=sheet*mix(.55,.985,smoothstep(.02,.45,thick));
      cover=max(cover,foam*sheet*.95);
      // Mud keeps the shape of the highest water.
      float high=mix(${Ha.toFixed(2)},${h1.toFixed(2)},vFlow.z)-f.r+ragged;
      float lump=vnoise(p*.55)*.6+vnoise(p*2.1)*.4;
      soil=uMud*smoothstep(-.02,.12,high)*step(-.32,f.r)*(1.-sheet)*smoothstep(.12,.42,lump+.5*high);
      vec3 clay=mix(vec3(.105,.066,.036),vec3(.175,.120,.072),lump)*(.82+.36*vnoise(p*7.)*near+.18*(1.-near));
      float puddle=smoothstep(.60,.70,vnoise(p*.21+9.))*soil;
      clay=mix(clay,vec3(.085,.055,.032),puddle);
      float total=max(cover,soil*.9);
      if(total*vFlow.w<.012)discard;
      diffuseColor.rgb=mix(clay,tone,clamp(sheet/max(total,.001),0.,1.));
      diffuseColor.a=total*vFlow.w;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),V=normalize(vAt-cameraPosition),R=reflect(V,N);
        float facing=clamp(dot(-V,N),0.,1.),fres=.045+.955*pow(1.-facing,3.6);
        float gloss=sheet*(1.-.85*foam)+.5*smoothstep(.60,.70,vnoise(vAt.xz*.21+9.))*soil+.12*soil;
        // Pale at the horizon, deeper blue above; walls hide a part of it.
        vec3 sky=mix(uHorizon,uZenith,smoothstep(.0,.95,R.y));
        sky=mix(vec3(dot(sky,vec3(.3,.6,.1))),sky,.7);
        totalEmissiveRadiance+=sky*vec3(1.04,.98,.90)*gloss*fres*1.15*(1.-.85*mirror)*(1.-.72*uNight);
        // The sun breaks into sparks on the short waves.
        float sun=max(dot(R,uSunDir),0.);
        totalEmissiveRadiance+=uSunCol*uSunAmt*(min(pow(sun,260.)*2.2,.9)+pow(sun,40.)*.07)*gloss*(1.-mirror);
        totalEmissiveRadiance+=uNight*gloss*(vec3(.003,.005,.010)*(1.+2.*crest)+vec3(.060,.032,.011)*mirror*smoothstep(.35,.85,vnoise(vAt.xz*.8+slope*6.)));
        if(uNight>.02)for(int i=0;i<8;i++){
          vec3 d=uLamps[i].xyz-vAt;float far=length(d);
          float path=pow(max(dot(R,d/far),0.),110.)*4.+pow(max(dot(R,d/far),0.),18.)*.16;
          totalEmissiveRadiance+=vec3(1.,.70,.36)*uNight*uLamps[i].w*gloss*(path*(.6+.8*crest)+.16/(1.+far*far*.03))/(1.+far*.035);
        }
      }`)},g.customProgramCacheKey=()=>"banjir-air";let x=new He(v,g);x.name="Air banjir",x.receiveShadow=!0,x.renderOrder=2,x.frustumCulled=!1;let b=g.clone();b.colorWrite=!1,b.depthWrite=!0,b.onBeforeCompile=y=>{g.onBeforeCompile(y),y.uniforms.uOnlyDepth={value:1}},b.customProgramCacheKey=g.customProgramCacheKey;let w=new He(v,b);return w.name="Kedalaman air",w.renderOrder=2.5,w.frustumCulled=!1,x.add(w),{mesh:x,own:m}}function o4(){let e=x1.filter(([r,i,u,c])=>W0(r,i)<h1*m1(i)-.1),o=new We({color:6964518,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),t={uMud:{value:0}};o.onBeforeCompile=r=>{r.uniforms.uMud=t.uMud,r.vertexShader=`varying vec3 vAt;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAt=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`uniform float uMud;varying vec3 vAt;
`+L0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float edge=${(h2+h1).toFixed(2)}-.12+.22*vnoise(vec2((vAt.x+vAt.z)*.9,3.));
      diffuseColor.a*=uMud*(1.-smoothstep(edge-.12,edge,vAt.y))*(.45+.45*vnoise(vec2((vAt.x+vAt.z)*1.7,vAt.y*2.5)));
      diffuseColor.rgb*=.8+.5*vnoise(vec2((vAt.x-vAt.z)*2.,vAt.y*4.));`)};let n=new St(new xt(1,2.5,1).translate(0,1.25,0),o,e.length),s=new Ft,a=new ne;for(let[r,[i,u,c,f,l]]of e.entries())n.setMatrixAt(r,s.makeRotationY(l).scale(a.set(c+.08,1,f+.08)).setPosition(i-Re,0,u-Pe));return n.name="Bekas air",n.renderOrder=1,n.frustumCulled=!1,{mesh:n,own:t}}function n4(e){let o=new Ve(1,1).rotateX(-Zt/2),t=new po(new Float32Array(e*2),2);o.setAttribute("aKind",t);let n=new We({color:14275268,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-12}),s={uClock:{value:0}};n.onBeforeCompile=r=>{r.uniforms.uClock=s.uClock,r.vertexShader=`attribute vec2 aKind;varying vec2 vUvw,vKind;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vUvw=uv*2.-1.;vKind=aKind;`),r.fragmentShader=`uniform float uClock;varying vec2 vUvw,vKind;
`+L0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float r=length(vUvw),a;
      if(vKind.x<.5){
        float bend=vnoise(vUvw*1.6+vKind.y*31.+uClock*.3);
        a=smoothstep(.45,1.,sin(r*9.+bend*4.-uClock*3.6+vKind.y*9.))*smoothstep(1.,.3,r)*smoothstep(.2,.4,r)*(.15+.75*bend)*.62
          +.55*smoothstep(.36,.22,r+.1*bend)*smoothstep(.08,.2,r);
      }else{
        // Local +X is the bow. Two arms open behind it around churned water.
        float back=(.62-vUvw.x)/1.62,arm=abs(abs(vUvw.y)-back*.82);
        float churn=vnoise(vec2(vUvw.x*9.+uClock*5.,vUvw.y*7.+vKind.y*9.));
        // Short waves run across between the arms.
        float across=smoothstep(.55,1.,sin(back*30.-uClock*1.5+abs(vUvw.y)*5.))*smoothstep(.02,.1,back)*step(abs(vUvw.y),back*.82)*(1.-back)*.30;
        a=step(0.,back)*(across+smoothstep(.075,.01,arm)*(1.-back)*(.25+.95*vnoise(vec2(vUvw.x*13.+uClock*2.,vUvw.y*4.)))*.85+smoothstep(.30,.0,abs(vUvw.y)/(.35+back))*(1.-back)*(.25+.75*churn)*.75);
        a*=smoothstep(1.,.86,abs(vUvw.y))*vKind.y;
      }
      diffuseColor.a*=a;if(diffuseColor.a<.01)discard;`)};let a=new St(o,n,e);return a.name="Riak",a.renderOrder=3,a.frustumCulled=!1,{mesh:a,own:s,kind:t}}function a4(){let a=new Float32Array(702),r=new Float32Array(702),i=new Float32Array(936),u=[3364.2-Re,4.3,4747.8-Pe],c=[3346-Re,1.9,4739-Pe],f=1.35;for(let v=0;v<234;v++){let m=E=>B(v,E)-.5,g,x,b,w,y;if(v<130)g=u,x=[(c[0]-g[0])/f+m(1)*.9,(c[1]-g[1])/f+4.9*f+m(2)*.7,(c[2]-g[2])/f+m(3)*.9],b=f,w=.17+.3*B(v,4),y=0;else if(v<176)g=[c[0]+m(1)*2,c[1],c[2]+m(2)*2],x=[m(3)*3.4-1,2.2+2*B(v,5),m(4)*3.4],b=.75,w=.5+.5*B(v,6),y=0;else if(v<212)g=[3371.6-Re+m(1)*7,1.65,4735.6-Pe+m(2)*6],x=[m(3)*2,2.4+B(v,5),m(4)*2],b=.62,w=.13+.1*B(v,6),y=1;else{let E=-3.2+v%4*2.1,R=.22;g=[3386+Fe(R)*E+X(R)*.95-Re+m(1)*.5,1.4,4776.5-X(R)*E+Fe(R)*.95-Pe+m(2)*.5],x=[.35,.62+.3*B(v,5),-.2],b=3.6,w=.7+.4*B(v,6),y=2}a.set(g,v*3),r.set(x,v*3),i.set([y,B(v,7),b,w],v*4)}let l=new Q0().copy(new Ve(1,1));l.instanceCount=234,l.setAttribute("aFrom",new po(a,3)),l.setAttribute("aSpeed",new po(r,3)),l.setAttribute("aMeta",new po(i,4));let d={uClock:{value:0},uPump:{value:1},uPlay:{value:1},uNight:ft.uNight,uSunAmt:ft.uSunAmt},p=Xo({transparent:!0,depthWrite:!1,uniforms:d,vertexShader:`
    attribute vec3 aFrom,aSpeed;attribute vec4 aMeta;uniform float uClock,uPump,uPlay;varying vec2 vUvw;varying float vA,vKind;
    void main(){
      float u=fract(uClock/aMeta.z+aMeta.y),s=u*aMeta.z;vKind=aMeta.x;
      vec3 p=aFrom+aSpeed*s;p.y-=vKind<1.5?4.9*s*s:0.;
      float on=vKind<.5?uPump:vKind<1.5?uPlay:1.;
      float size=aMeta.w*(vKind<.5?.45+1.1*u:vKind<1.5?1.:.5+1.6*u)*on;
      vA=vKind<.5?.78*(1.-.55*u):vKind<1.5?.8*(1.-u):.30*smoothstep(0.,.2,u)*(1.-u);
      vUvw=position.xy*2.;
      vec4 at=modelViewMatrix*vec4(p,1.);at.xy+=position.xy*size;
      gl_Position=projectionMatrix*at;
    }`,fragmentShader:`
    uniform float uNight,uSunAmt;varying vec2 vUvw;varying float vA,vKind;
    void main(){
      float r=length(vUvw);if(r>1.)discard;
      vec3 c=vKind>1.5?vec3(.86):mix(vec3(.60,.50,.37),vec3(.88,.84,.76),.5);
      gl_FragColor=vec4(c*mix(.48+.52*min(1.,uSunAmt),.30,uNight),vA*(1.-r*r)*(vKind>1.5?1.:1.25));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),h=new He(l,p);return h.name="Semburan",h.renderOrder=4,h.frustumCulled=!1,{mesh:h,own:d}}function s4(e,o,t){let n=new fo,s=new Ft,a=new Fo,r=new Is(0,0,0,"YXZ"),i=new ne,u=new ne,c=new _e,f={},l=(K,j,ie,q=!0)=>{let N=new St(...u2(j),ie);return N.name=K,N.frustumCulled=!1,N.castShadow=q,N.receiveShadow=!0,n.add(N),N},d=(K,j,ie,q,N,U,$=1,Q=0,je=0,Y=$)=>K.setMatrixAt(j,s.compose(i.set(ie-Re,q,N-Pe),a.setFromEuler(r.set(je,U,Q)),u.set($,$,Y))),p=t4(),h=o4();n.add(p.mesh,h.mesh);let v=l("Perahu karet",Xu,j0.length+1),m=l("Rakit",Zu,d1-hs),g=Tf.flatMap((K,j)=>Array.from({length:K.slots},(ie,q)=>[K,q,Rf(j,q)])),x=g.filter(K=>K[2]==="cart"),b=g.filter(K=>K[2]==="tube"),w=l("Gerobak",Ju,x.length),y=l("Ban",({shape:K})=>{let j=new x0(.62,.23,7,16).rotateX(Zt/2);K(j,1777185,0,.12,0,1,1,1),j.dispose()},b.length),E=Qu().map(([K,j,ie],q)=>{let N=l(K,j,ie,q<1),U=[[15195339,9415113,14260884,10976332,11962970,15921900],[16777215,15135487],[15197402,3108784,13120043,6261311,4551727,7162411,14725178]][q];for(let $=0;$<ie;$++)N.setColorAt($,c.setHex(U[io(B($,41+q)*U.length)]));return N}),R=new He(...u2(({box:K,shape:j,part:ie})=>{for(let{house:q,ladder:[N,U],count:$}of xs){let[Q,je,Y,,Ee,ce]=x1.find(be=>be[0]===q[0]&&be[1]===q[1]),ze=Math.atan2(N-Q,U-je),Le=ms(N-Q)>ms(U-je)?[Math.sign(N-Q),0]:[0,Math.sign(U-je)],wt=ie.frame(N-Re,U-Pe,Math.atan2(Le[0],Le[1]));for(let be=0;be<10;be++){let Ke=be/9;wt(13214047,0,.9+Ke*(ce-.4),.95*(1-Ke),.62,.07,.07);for(let h0 of[-1,1])wt(12160332,h0*.31,.9+Ke*(ce-.4),.95*(1-Ke),.07,.52,.09)}let Et=ie.frame(Q-Re,je-Pe,Ee);for(let be=0;be<4;be++)Et([3829413,12937772,14209725,8011658][be],(be-1.5)*1.1+$*.1,ce*1.34-.32,be%2?.75:-.7,.62,.5,.5)}}));R.name="Atap",R.castShadow=!0,n.add(R,e4());let P=t.filter(K=>K.wade),S=n4(P.length+d1),A=t.filter(K=>K.load),T=l("Bungkusan",$u,A.length);A.forEach((K,j)=>T.setColorAt(j,c.setHex([13120043,3108784,15253834,15328988,4165482,12937772][j%6])));let M=a4();n.add(S.mesh,M.mesh),P.forEach((K,j)=>S.kind.setXY(j,0,B(j,51)));let H=new s0(1,28).rotateX(-Zt/2),z=[];for(let K=0;K<H.attributes.position.count;K++){let j=K?0:1;z.push(j,j*.72,j*.4)}H.setAttribute("color",new te(z,3));let _=[[3381,4766,13],[3390,4779,12],[3368,4757,12],[3359,4776,11],[3356,4789,9]],C=new St(H,new wo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:yo,polygonOffset:!0,polygonOffsetFactor:-12,polygonOffsetUnits:-30}),_.length+j0.length+1);C.name="Cahaya lampu",C.renderOrder=5,C.frustumCulled=!1,_.forEach(([K,j,ie],q)=>C.setMatrixAt(q,s.makeScale(ie,1,ie).setPosition(K-Re,K<3372?1.36:.2,j-Pe)));let k=[[3363.3,3.75,4777,2],[3363.9,3.75,4777.2,2],[3355.4,3,4792.2,1],[3356.4,3,4792.3,0],[3368.5,4.5,4746,0],[3369.4,4.5,4746.2,0]],F=new St(new xt(.42,.24,.42),new wo,k.length);k.forEach(([K,j,ie],q)=>{F.setMatrixAt(q,s.makeTranslation(K-Re,j,ie-Pe)),F.setColorAt(q,c.setHex(16777215))}),F.name="Lampu sirene",F.frustumCulled=!1,n.add(C,F);let O=p.own.uLamps.value;[[3367,6,4763],[3358,6,4786],[3378,5,4771],[3388,5,4762]].forEach(([K,j,ie],q)=>O[q].set(K,j,ie,q<2?1:.55));let Z=()=>e.elapsed??0,W=[v,m,T,w,y,...E,S.mesh,M.mesh,R,F];function G(K,j=!1){let ie=Z();for(let N=0;N<d1;N++){let U=x2(N,ie,f),$=N>=hs,Q=Fe(U.heading),je=X(U.heading),Y=P.length+N,Ee=.02*X(ie*2.1+N)+($?0:.045*U.speed/6);d($?m:v,$?N-hs:N,U.x,U.y-.1,U.z,U.heading,c2,Ee,.03*X(ie*1.6+N*2)),S.kind.setXY(Y,1,Nn(U.speed/($?3.4:3),0,1));let ce=$?9:17,ze=$?5:8;S.mesh.setMatrixAt(Y,s.makeRotationY(U.heading).scale(u.set(ce,1,ze)).setPosition(U.x-Q*ce*.21-Re,U.y+.05,U.z+je*ce*.21-Pe)),!$&&(C.setMatrixAt(_.length+N,s.makeRotationY(U.heading).scale(u.set(7,1,3)).setPosition(U.x+Q*7.8-Re,U.y+.12,U.z-je*7.8-Pe)),O[4+N].set(U.x+Q*3.2,U.y+1.1,U.z-je*3.2,.7))}for(let[N,U]of A.entries()){let $=U.load==="head",Q=$?0:.34;s.compose(i.set(U.x+Fe(U.heading)*Q,U.y+($?1.68:.98)*U.scale*U.size,U.z-X(U.heading)*Q),a.setFromEuler(r.set(.05*X(ie*1.7+N),U.heading+($?Zt/2:0),0)),u.setScalar(U.size*($?1:.72))),T.setMatrixAt(N,s)}m.instanceMatrix.needsUpdate=T.instanceMatrix.needsUpdate=!0,x.forEach(([N,U],$)=>{l2(N,U,ie,f),d(w,$,f.x,f2(f.x,f.z,ie,N)-.38,f.z,f.heading,f.size,.03*X(ie*2+$),.03*X(ie*1.3+$))}),b.forEach(([N,U],$)=>{l2(N,U,ie,f),d(y,$,f.x,f2(f.x,f.z,ie,N)+.08,f.z,f.heading,f.size,.06*X(ie*1.9+$),.06*X(ie*1.4+$))});let q=0;for(let[N,U]of E.entries()){for(let $=0;$<U.count;$++,q++)Sf(q,ie,f),d(U,$,f.x,f.y+(N===1?.06:.05),f.z,f.heading,f.size*(N===2?.8+.9*B($,61):N===0&&$%3===2?.62:1),N===1?1.35:.06*X(ie*1.3+$),N===1?.2*X(ie+$):.05*X(ie*1.7+$),f.size*(N===0&&$%3===1?.35:N===2?1.1:1));U.instanceMatrix.needsUpdate=!0}for(let[N,U]of P.entries()){let $=za(U.x+Re,U.z+Pe,ie),Q=De($-U.y,.12,.4)*U.size;S.mesh.setMatrixAt(N,s.makeScale($t(.001,2.5*Q),1,$t(.001,2.5*Q)).setPosition(U.x,$+.035,U.z))}v.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=S.mesh.instanceMatrix.needsUpdate=S.kind.needsUpdate=C.instanceMatrix.needsUpdate=!0;for(let N=0;N<k.length;N++){let U=(ie*2.3+N*.5)%1<.42;F.setColorAt(N,c.setHex(U?[16722460,3112447,N%2?16722460:3112447][k[N][3]]:2757912))}F.instanceColor.needsUpdate=!0}function xe(K,{height:j,scale:ie,night:q}){let N=Z(),U=p.own,$=e0(N,V0);U.uClock.value=S.own.uClock.value=M.own.uClock.value=N,U.uLevel.value=Fr(N),U.uMud.value=h.own.uMud.value=wf(N),U.uBase.value=Ef(),U.uLift.value=$t(0,j-420)*6e-4,h.mesh.visible=U.uMud.value>.01&&j<900,M.own.uPump.value=De($,16,18)*(1-De($,128,131)),M.own.uPlay.value=De(Af(3371.6,4734,N),.03,.2);for(let Q of W)Q.visible=j<1300;R.scale.y=ie;for(let Q of xs)Q.scale=ie;C.visible=q>.02&&j<1300,C.material.color.setScalar(.2*q)}return xe(0,{height:200,scale:1,night:0}),G(0),{group:n,update:G,stage:xe,cue:r4(e),hear:950,glow:K=>1+1.5*K}}var i2=[["air",2.6,0],["perahu",2.1,1.3],["toa",19,5],["sirene",31,14],["riuh",11,8.5]];function r4(e){let o=i2.map(()=>-1);return()=>{let t=e.elapsed??0;for(let n=0;n<i2.length;n++){let[s,a,r]=i2[n],i=io((t-r)/a);if(i===o[n]||i<0){i<0&&(o[n]=-1);continue}o[n]=i;let u=e0(t,V0);if(!(s!=="air"&&u>108&&u<146&&s!=="riuh"))return s}}}function zr({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f){let l=e.currentTime+.02,d=e.createBufferSource(),p=e.createBiquadFilter(),h=e.createGain(),v=e.createStereoPanner();d.buffer=t,p.type=s,p.Q.value=i,p.frequency.setValueAtTime(a,l),p.frequency.linearRampToValueAtTime(r,l+c),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(u,l+c*.35),h.gain.linearRampToValueAtTime(0,l+c),v.pan.value=f,d.loop=!0,d.connect(p).connect(h).connect(v).connect(o),d.start(l,n(0,2)),d.stop(l+c+.02)}var i4={air(e,o){zr(e,"lowpass",210,330,.7,.34*o,4.2,0),zr(e,"bandpass",620,430,.8,.075*o,3.4,e.random(-.6,.6)),zr(e,"bandpass",1500,900,1.6,.028*o,1.1,e.random(-.8,.8))},perahu({ctx:e,bus:o,horn:t,note:n},s){let a=e.currentTime+.02,r=.5*X(a*.4);for(let[i,u]of[[78,.05],[79.7,.045],[156,.02]])n(o,t,a,2.5,[i*.96,i*1.04,i,i*1.02],u*s,r,r*.6,.18)},toa({ctx:e,bus:o,horn:t,note:n,random:s},a){let r=e.currentTime+.02;n(o,"sine",r,.4,[660,660],.05*a,.2,.2,.05),n(o,"sine",r+.32,.6,[523,523],.05*a,.2,.2,.05);for(let i=0;i<11;i++){let u=s(170,215)*(i%4===3?.88:1);i!==5&&n(o,t,r+1.1+i*.2,.17,[u,u*1.08,u*.95],.04*a,.2,.2,.2)}},sirene({ctx:e,bus:o,note:t},n){let s=e.currentTime+.02;t(o,"sine",s,6.2,[520,930,520,930,520,930,480],.05*n,-.4,.3,.08),t(o,"sine",s,6.2,[1040,1860,1040,1860,1040,1860,960],.012*n,-.4,.3,.08)},riuh(e,o){let{ctx:t,bus:n,note:s,random:a}=e,r=t.currentTime+.02;for(let i=0;i<5;i++){let u=a(520,820);s(n,"sine",r+a(0,1.6),a(.18,.4),[u,u*1.3,u*1.1],.014*o,a(-.6,.6),0,.2)}zr(e,"bandpass",2200,900,1.1,.06*o,.5,a(-.5,.5))}};var P4={};Bs(P4,{CHAIN:()=>Dn,LAP:()=>Gn,LEAD:()=>Bf,blaze:()=>b2,clock:()=>w2,draw:()=>M4,drive:()=>M2,fires:()=>q0,flame:()=>E2,ground:()=>Vo,houses:()=>On,jets:()=>Dr,live:()=>T4,place:()=>l4,shacks:()=>ws,sounds:()=>R4,vehicles:()=>h4});var l4=[-2648,-3130,0,70,59,53,125,-6,41,"Krukut, Taman Sari",{road:!0,reach:190,far:2600,detail:1100,closure:[62,34],view:[-2647,-3130,100,62,40,8],portrait:[-2654,-3132,150,66,42,13],start:17.6}],rt=Math.PI,{sin:pt,cos:f0,min:z0,max:dn,abs:Gr,hypot:jr,floor:l0}=Math,Wn=at.clamp,So=at.smoothstep,Gn=170,Bf=12,w2=e=>((e+Bf)%Gn+Gn)%Gn,On=[[-11.54,-11.23,10.75,10.5,-1.51],[-8.76,-2.13,12.25,7,.056],[.51,-10.3,13,8.75,.025],[-11.07,-23.11,11.75,8.75,-1.526],[-2.78,-26.66,10,8.75,-1.523],[-10.85,8.21,12.5,10,-1.527],[-2.6,8.93,15.5,7.5,-1.53],[4.53,9.52,16.5,7,-1.553],[-31.23,-2.47,11.5,7.5,.09],[-31.79,-11.31,11.75,10.5,.064],[-32.34,-20.15,11.75,8,.041],[22.98,-9.96,17.5,10.25,-.066],[22.3,-.13,10,9.75,-.085],[22.3,11.57,13.5,10.5,1.518],[21.4,-21.62,14,7.5,-.002],[-1.46,-42.03,13.75,8,.039],[-15.43,-43.87,13.75,6.25,.039]].map(([e,o,t,n,s])=>({x:e,z:o,w:t,d:n,a:s,h:5,rise:z0(1.8,n*.22),ridge:.26})),ws=[[-23.1,-32.6,5.4,4.2,1.55,3.1],[-23.2,-26,5.6,4.4,1.6,3.4],[-23.1,-19.4,5.2,4.3,1.56,2.9],[-23.2,-13,5.6,4.2,1.6,3.3],[-23.1,-6.6,5.2,4.4,1.55,3],[-16.4,-34.6,5.2,4.6,.06,3.2],[-10.4,-34.2,5.4,4.4,0,2.9],[-4.4,-35,5,4.4,.05,3.3],[4.5,-28.6,4.6,3.6,1.5,3],[1.6,-35.4,4.6,4,0,2.8]].map(([e,o,t,n,s,a])=>({x:e,z:o,w:t,d:n,a:s,h:a+.6,rise:.95,ridge:.5})),f4=[[On[0],0,15,126,1],[On[1],20,14,112,1],[On[2],30,14,117,1],[On[3],25,14,124,1],[On[4],42,12,118,1],[On[5],54,10,90,.42],[ws[3],35,9,104,1],[ws[2],46,9,110,1],[ws[6],56,9,108,1]],q0=f4.map(([e,o,t,n,s])=>({house:e,from:o,rise:t,out:n,most:s})),E2=(e,o)=>e.most*So(o,e.from,e.from+e.rise)*(1-So(o,e.out-24,e.out)),b2=e=>q0.reduce((o,t)=>o+E2(t,e),0)/7.4,u4=(e,o,t,n)=>{let s=n[0]-t[0],a=n[1]-t[1],r=Wn(((e-t[0])*s+(o-t[1])*a)/(s*s+a*a),0,1);return jr(e-t[0]-s*r,o-t[1]-a*r)},d4=[[4.5,1.12,[[-61.4,21.3],[15.1,21.1],[100.3,35.9]]],[3,.92,[[15.1,21.1],[11.6,-14.9],[-1.5,-112.3]]],[3,.92,[[11.6,-14.9],[55.8,-19.2]]],[3,.92,[[-45.2,-33.6],[-39,21.6]]],[3,.92,[[-57.1,50.6],[-15.8,47.3],[20.3,50.1],[52,55.5]]]],_f=[[-25.8,8.6,-21.5,1.6],[-25.8,6,-38,-21.5],[-36.6,-15.6,1.6,16.8]];function Vo(e,o){let t=0;for(let[n,s,a,r]of _f)t=dn(t,.6*Wn(1+2*z0(e-n,s-e,o-a,r-o),0,1));for(let[n,s,a]of d4)for(let r=1;r<a.length;r++)t=dn(t,s*Wn((n+.5-u4(e,o,a[r-1],a[r]))*2,0,1));return t}function Kn(e){let o=[0];for(let n=1;n<e.length;n++)o.push(o[n-1]+jr(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));let t=o.at(-1);return{pts:e,length:t,put(n,s){n=Wn(n,0,t);let a=1;for(;a<e.length-1&&o[a]<n;)a++;let r=(n-o[a-1])/(o[a]-o[a-1]||1);return s.x=e[a-1][0]+(e[a][0]-e[a-1][0])*r,s.z=e[a-1][1]+(e[a][1]-e[a-1][1])*r,s}}}var v2={x:0,z:0},g2={x:0,z:0};function A2(e,o,t){return e.put(o-t,v2),e.put(o+t,g2),Math.atan2(v2.z-g2.z,g2.x-v2.x)}var Hf=(e,o,t)=>{let n=(o-e)%(2*rt);return n>rt&&(n-=2*rt),n<-rt&&(n+=2*rt),e+n*t},Ir=Kn([[-57.5,23.35],[-41,23.35],[-30,20.4],[-23,19.35],[3,19.3],[9,19.15],[19,19.75],[57.5,26.4]]),Lr=Kn([[57.5,30.5],[15.1,23.2],[-24,23],[-57.5,23.35]]),p4=Kn([[-57.5,23.4],[-27,24.1],[-13,22.7],[10,21.8],[21,20.1],[57.5,26.4]]),C0=[{type:"fire",path:Ir,name:"01",keys:[[20,0],[33,66,1],[36,66],[41,60.6],[152,60.6],[163,Ir.length,-1]]},{type:"fire",path:Ir,name:"02",keys:[[31,0],[42,50.6,1],[154,50.6],[166,Ir.length,-1]]},{type:"fire",path:Lr,name:"03",keys:[[38,0],[47,31,1],[153,31],[165,Lr.length,-1]]},{type:"medic",path:Lr,name:"",keys:[[46,0],[54,20,1],[155,20],[167,Lr.length,-1]]},{type:"police",path:p4,name:"",keys:[[11,0],[19,30.5,1],[141,30.5],[149,0,-1]]}],h4=C0,m4={fire:[2.7,3.1],medic:[.9,2.6],police:[-.2,1.75]};function M2(e,o,t){let{keys:n,path:s}=e,a=n[0][1];for(let r=1;r<n.length;r++){let[i,u]=n[r-1],[c,f,l]=n[r];if(o<=i)break;let d=z0(1,(o-i)/(c-i));a=u+(f-u)*(l===1?1-(1-d)**2:l===-1?d*d:d*d*(3-2*d))}return s.put(a,t),t.angle=A2(s,a,2.6),t.size=Wn(z0(a,s.length-a)/5,.001,1),t}var Dr=[[-9.2,5.1,19.3,-9.4,6.6,-1.6,-12.6,7,-9.5,6.5,60,114],[3,2.35,-2.7,-.6,6.4,-9.6,-7.6,6.9,-10.6,2.6,59,120],[1.9,2.35,-18,-9,6.6,-22,-3,6.6,-25.4,2.6,64,134],[-19.3,2.35,4.4,-10,6.4,-3,-11.8,7,-12,3.6,57,138],[29,5.1,25.7,2.4,6.5,-9,-1.5,6.4,-24,10,63,112],[-1.2,2,-3.7,-4.2,4.6,-4.6,-3.6,5.6,-6.4,.7,13,55]];var Ff=[[[6.8,18.2],[9.6,18],[12.4,16.6],[12,8],[10.4,0],[8.6,-2.4],[3.2,-2.75]],[[7.2,19],[10.6,18.8],[13.2,16],[12.8,6],[10.8,-8],[8.6,-16.4],[2.2,-18]],[[-10.6,18.2],[-15.2,17.8],[-18.2,15],[-17.6,9],[-19,4.4]],[[26,26.6],[25.4,27.4],[25.2,28.6]]],If=[[43,55,140,149],[45,60,140,149],[46,55,140,148],[50,53,140,144]],y1=12850716,w1=15986662,Y0=1909030,Kr=2243658,E1=16171546,Or=9147803,Lf=10133664,x4=9853242,v4=8083e3,g4=15754783,b4=new xt,Nr=e=>({...e,box:(o,t,n,s,a,r,i)=>e.m.shape(b4,o,t,n,s,a,r,i,0,!1,8),shape:(o,t,n,s,a,r,i,u,c=0)=>e.m.shape(o,t,n,s,a,r,i,u,c,!1,8)}),Un=new Ce(.5,.5,1,12),jn=Un.clone().rotateX(rt/2),Nf=new x0(.5,.13,6,12);function y4(e,o){let{box:t,shape:n,light:s}=e;for(let a of[2.55,-1.55,-2.75])for(let r of[-1,1])n(jn,1382427,a,.5,r*.98,1,1,.32),n(jn,12107457,a,.5,r*1.13,.5,.5,.08);t(Y0,-.1,.66,0,7.7,.3,1.9),t(y1,2.75,1.72,0,2.1,1.95,2.3),t(Kr,3.05,2.12,0,1.56,.72,2.34),t(Kr,3.79,2.1,0,.06,.78,2),t(w1,2.75,1.2,0,2.14,.2,2.34),t(w1,3.9,.72,0,.2,.34,2.3),t(y1,-1.2,1.86,0,5.4,2.05,2.36),t(w1,-1.2,1.42,0,5.44,.22,2.4),t(E1,-1.2,1.14,0,5.44,.1,2.4);for(let a of[-1,1]){for(let r of[-3.1,-.05])t(Lf,r,2.15,a*1.19,1.25,1.1,.05);for(let r=0;r<4;r++)t(8160647,-3.1,1.78+r*.25,a*1.22,1.25,.03,.03);n(Nf,14201146,.72,1.95,a*1.2,.7,.7,.5),s(16773314,3.98,1.12,a*.82,.08,.24,.36),s(16726818,-3.94,1.1,a*.95,.06,.24,.26),t(Or,-1.4,3.14,a*.38,5.2,.1,.09),e.text("PEMADAM",-1.55,2.62,a*1.22,2.5,a>0?0:rt,"#a51118")}for(let a=0;a<11;a++)t(Or,-3.9+a*.5,3.14,0,.07,.07,.76);t(Y0,2.7,2.78,0,.44,.14,1.6),s(16722466,2.7,2.93,-.45,.36,.18,.6),s(2784767,2.7,2.93,.45,.36,.18,.6),n(Un,Or,1.1,3.2,0,.46,.6,.46),e.beam(14264108,[1.1,3.5,0],[.7,4,0],.1),e.text(o,2.75,1.7,1.18,.9,0,"#a51118")}function w4(e){let{box:o,shape:t,light:n}=e;for(let s of[1.6,-1.5])for(let a of[-1,1])t(jn,1382427,s,.38,a*.86,.76,.76,.26),t(jn,12107457,s,.38,a*.98,.38,.38,.07);o(w1,-.45,1.42,0,4.1,1.75,1.95),o(w1,2,1.02,0,1.2,.95,1.9),o(Kr,1.72,1.72,0,.8,.66,1.86),o(y1,-.45,1.22,0,4.12,.26,1.98),o(3112266,-.45,.94,0,4.12,.1,1.98);for(let s of[-1,1])o(y1,-1,1.84,s*.985,.6,.18,.02),o(y1,-1,1.84,s*.985,.18,.6,.02),n(16773314,2.61,1,s*.7,.05,.22,.32);o(Y0,.9,2.36,0,.36,.12,1.3),n(16722466,.9,2.48,-.36,.3,.15,.5),n(2784767,.9,2.48,.36,.3,.15,.5)}function E4(e){let{box:o,shape:t,light:n}=e;for(let s of[1.4,-1.35])for(let a of[-1,1])t(jn,1382427,s,.34,a*.78,.68,.68,.24),t(jn,12107457,s,.34,a*.9,.34,.34,.06);o(3487807,0,.72,0,4.4,.58,1.74),o(3487807,-.25,1.24,0,2.2,.5,1.56),o(Kr,-.25,1.25,0,2.24,.36,1.6),o(E1,0,.68,0,4.42,.12,1.77);for(let s of[-1,1])n(16773314,2.21,.78,s*.62,.04,.16,.3);o(Y0,-.2,1.54,0,.3,.1,1.1),n(2784767,-.2,1.64,0,.26,.14,1)}function Cf({x:e,z:o,w:t,d:n,a:s,h:a,rise:r,ridge:i},u,c){let f=f0(s),l=pt(s),d=t/2+u,p=n/2+u,h=t*i+(i===.5?u:0),v=a+u*.8,m=v+r,g=(R,P,S)=>[e+f*R+l*S,P,o-l*R+f*S,R,S],x=[g(-d,v,-p),g(-d,v,p),g(d,v,p),g(d,v,-p)],b=g(-h,m,0),w=g(h,m,0),y=R=>[R[0],0,R[2],R[3],R[4]],E=(R,...P)=>c(R,...P);for(let R=0;R<4;R++){let P=x[R],S=x[(R+1)%4];E(0,P,y(P),y(S)),E(0,P,y(S),S)}E(1,x[1],x[2],w),E(1,x[1],w,b),E(1,x[3],x[0],b),E(1,x[3],b,w),E(2,x[0],x[1],b),E(2,x[2],x[3],w)}function zf({w:e,d:o,h:t,rise:n,ridge:s},a,r){return t+n*Wn(z0(1-2*Gr(r)/o,(.5-Gr(a)/e)/dn(.001,.5-s)),0,1)}var ys=({x:e,z:o,a:t},n,s)=>[e+f0(t)*n+pt(t)*s,o-pt(t)*n+f0(t)*s];function A4(e,o,t){let{x:n,z:s,w:a,d:r,a:i,h:u,rise:c}=o,f=e.frame(n,s,i),l=[12166538,8362893,12826272,10254938,9085099][t%5],d=.55,p=e.m;f(l,0,(u+d)/2,0,a,u-d,r);for(let E=0;E<4;E++)f(7166536,0,d+.35+E*(u-d-.3)/4,0,a+.03,.05,r+.03);let h=B(t,3)<.5?1:-1;f(5913898,-a*.2,d+.95,h*r/2,.85,1.9,.09),f(2831418,a*.22,d+1.35,h*r/2,.9,.7,.07),f([3108782,11881010,4030560][t%3],0,u-.35,h*(r/2+.5),a*.8,.05,1.05);let v=9,m=f0(i),g=pt(i),x=a/2+.25,b=r/2+.3,w=u-c*.6/r,y=(E,R,P)=>p.vertex(n+m*E+g*P,R,s-g*E+m*P);for(let E=0;E<v;E++){let R=-x+2*x*E/v,P=R+2*x/v,S=.03*(E%2),A=B(t*17+E,5);p.c.setHex(A<.3?x4:A<.42&&t%3===1?3831984:E%2?Lf:8818062);for(let T of[1,-1]){let M=p.next;y(R,w+S,T*b),y(P,w+S,T*b),y(P,u+c+S+.03,0),y(R,u+c+S+.03,0),p.indices.push(...T>0?[M,M+1,M+2,M,M+2,M+3]:[M,M+2,M+1,M,M+3,M+2])}}for(let E=0;E<3;E++){let[R,P]=ys(o,(E-1)*a*.3,(E%2?1:-1)*r*.22);e.shape(Nf,1513755,R,u+c*.6+.08,P,.5,.9,.5,E)}}function vs(e,o,t,{gesture:n=0,busy:s=n,fade:a=!1,profile:r,still:i,turn:u=0}={}){for(let d of t)d.path=Kn(d.pts),d.end=d.at+d.path.length/d.speed;let[c,f]=t[0].pts[0],l=e(c,f,u,n,(d,p)=>{let h=o(),v=null,m=u;for(let x of t){if(h<x.at)break;v=x}d.distance=0,d.clip=Jo,d.gesture=n,d.weight=1,d.lean=0;let g=a?.001:1;if(!v)d.x=c,d.z=f;else{let x=z0(v.path.length,(h-v.at)*v.speed);v.path.put(x,d);let b=t[t.indexOf(v)-1]?.turn??u,w=v.turn??0;m=v.path.length<.05?w:Hf(b,Hf(A2(v.path,x,.5),w,So(x,v.path.length-.9,v.path.length)),So(h,v.at-.01,v.at+.45)),h<v.end&&(d.distance=.02+x,d.gesture=s,d.clip=v.speed>2?ho:Jo),a&&(g=Wn(v===t[0]?x/1.6:v===t.at(-1)?(v.path.length-x)/1.6:1,.001,1))}d.heading=m,d.size=g,d.carry=h,d.distance||i?.(d,p,h),d.y=Vo(d.x,d.z)},!1,r);return l.y=Vo(c,f),l}var ka=Kn([[15.4,24.7],[15.6,17.4],[14.4,8],[12.8,-1],[9.4,-3.6],[3,-4],[-.4,-3.8]]),A1=24,Ur=ka.length/(A1-1),Dn=[13,56],y2=e=>So(e,Dn[0]-1,Dn[0]+2)*(1-So(e,Dn[1]-1,Dn[1]+1)),Wr=1.15;function M4(e,o,t){let n=()=>w2(t.elapsed),{box:s,shape:a,beam:r}=e;for(let[x,[b,w,y,E]]of _f.entries())s([10327172,9800829,10721929][x],(b+w)/2,.25,(y+E)/2,w-b,.7,E-y);for(let x=0;x<34;x++){let b=-35+B(x,41)*18,w=2.6+B(x,42)*13.4;x<16&&s([9274742,11577238][x%2],b,.603+.0015*x,w,1.6+B(x,43)*2.4,.012,1.2+B(x,44)*2)}e.actor(x=>{for(let[b,w]of ws.entries())A4(x,w,b)},x=>{x.scale.y=t.tall??1});let i=[11.35,16.35],u=16.4,c=.95;{let{box:x}=Nr(e);for(let b of i)x(15262159,b,c+1.75,u,.42,3.6,.42),x(3112266,b,c+.5,u,.5,1.1,.5),x(3112266,b,c+3.6,u,.56,.14,.56);x(3112266,13.85,c+3.95,u,5.7,.8,.24),x(E1,13.85,c+4.4,u,5.9,.1,.32);for(let b of[-1,1])e.text("GANG MELATI",13.85,c+3.95,u+b*.13,4.6,b>0?0:rt,"#1f6a3b")}for(let x=0;x<9;x++)s(x%2?Y0:E1,11.85+x*.5,c+2.35,u+.02,.5,.18,.14);e.text("MAKS 2,1 M",13.85,c+2.75,u+.08,1.7,0,"#b3261e");let f=[[9.3,3.4],[7.5,-20.6],[-17,-29.8],[-16.7,1.2],[-35.4,14.6]];for(let[x,b]of f){let w=Vo(x,b);a(Un,9080202,x,w+3.7,b,.2,7.4,.2),s(7172206,x,w+6.9,b,.9,.09,.09),s(5001812,x+.18,w+4.6,b,.3,.5,.26)}for(let x=1;x<f.length;x++)for(let b=0;b<3;b++){let[w,y]=f[x-1],[E,R]=f[x],P=Vo(w,y)+6.95-b*.14,S=Vo(E,R)+6.95-b*.14;for(let A=0;A<6;A++){let T=A/6,M=(A+1)/6,H=(b-1)*.35,z=_=>P+(S-P)*_-(1.1+.3*b)*4*_*(1-_);r(Y0,[w+(E-w)*T+H,z(T),y+(R-y)*T],[w+(E-w)*M+H,z(M),y+(R-y)*M],.018)}}for(let[x,[b,w]]of[[-18,-31.4],[-25,-29.4],[6.6,-23],[-34.6,2.8],[8.2,1.2]].entries()){let y=Vo(b,w),E=[15759905,2979e3,15759905,2979e3,15328472][x];for(let R of[-.5,.5])for(let P of[-.5,.5])s(Or,b+R,y+.8,w+P,.08,1.6,.08);a(Un,E,b,y+2.25,w,1.25,1.3,1.25),a(Un,E,b,y+2.96,w,.6,.14,.6)}for(let[x,[b,w]]of[[8.9,-6.2],[8.3,-7],[-19.6,-23],[-17,-6.4],[-26.4,5],[8.8,7.4]].entries())a(Un,[2979e3,3752266,11879727][x%3],b,Vo(b,w)+.45,w,.6,.9,.6);for(let[x,b,w,y]of[[-19.8,-21,-19.8,-14.6],[1.4,-.6,7.4,-.4],[-34.8,6,-34.8,11]]){let E=Vo(x,b);for(let[R,P]of[[x,b],[w,y]])s(v4,R,E+1,P,.09,2,.09);r(14275784,[x,E+1.95,b],[w,E+1.95,y],.015);for(let R=0;R<6;R++){let P=(R+.6)/6.2,S=Gr(w-x)>Gr(y-b);s([15262421,13189423,3897525,15053370,5345630,11889312][R],x+(w-x)*P,E+1.95-.4,b+(y-b)*P,S?.62:.04,.75,S?.04:.62)}}for(let x=0;x<9;x++){let[b,w]=x<4?[17.6+x*.72,19.1+x*.1]:[-34.6+(x-4)*.75,15.4],y=Vo(b,w),E=rt/2+.12*pt(x*3),R=[11739178,2764339,3108782,15197146][x%4],P=e.frame(b,w,E);for(let S of[.62,-.6])a(jn,1382427,b+f0(E)*S,y+.3,w-pt(E)*S,.6,.6,.12,E);P(R,.05,y+.52,0,.7,.3,.24),P(Y0,-.38,y+.76,0,.8,.12,.26),P(R,.5,y+.74,0,.18,.5,.22),P(Y0,.48,y+1.02,0,.08,.06,.62)}{s(3108782,20.6,1.1+.8,22.4-3.4,1.9,.9,.9),s(14674414,20.6,1.1+1.6,22.4-3.4,1.7,.7,.8),s(15053370,20.6,1.1+2.15,22.4-3.4,2.3,.1,1.4);for(let y of[-1,1])a(jn,1382427,20.6+y*.6,1.1+.3,22.4-2.95,.6,.6,.1);e.text("BAKSO",20.6,1.1+.85,22.4-2.93,1.6,0,"#1f5a90")}let l={};for(let x of C0)e.actor(b=>x.type==="fire"?y4(Nr(b),x.name):x.type==="medic"?w4(Nr(b)):E4(Nr(b)),b=>{M2(x,n(),l),b.visible=l.size>.01,b.position.set(l.x,1.14,l.z),b.rotation.y=l.angle,b.scale.setScalar(l.size)});e.actor(x=>{for(let[b,w,y,E]of[[-33.6,16.4,-33.6,25.2],[44.6,22.4,43,30.2]]){let P=jr(y-b,E-w),S=Math.atan2(b-y,E-w)*-1,A=x.frame((b+y)/2,(w+E)/2,S);for(let T=0;T<=3;T++){let M=b+(y-b)*T/3,H=w+(E-w)*T/3;x.shape(Un,g4,M,.5,H,.12,1,.12),x.shape(Un,Y0,M,.04,H,.5,.08,.5)}for(let T=0;T<18;T++)A(T%2?Y0:E1,0,.86,(T-8.5)*P/18,.03,.16,P/18)}},x=>{let b=n(),w=So(b,57,59)*(1-So(b,140,142));x.visible=w>.02,x.position.y=1.14,x.scale.y=dn(.02,w)});let d=(x,b)=>{x.lean=.05*pt(b*1.3+x.phase*7)},p=[[-18.6,-29],[-18.2,-22],[-18.4,-15],[-18.3,-9],[-18.4,-3.5],[5.4,-19.4],[3.4,-17],[6.4,-1.2],[4.6,-.6],[3.8,-24.6]];for(let x=0;x<34;x++){let b=x%2,w=b?x%5:5+x%5,[y,E]=p[w],R=[y+1.1*(B(x,11)-.5),E+2*(B(x,12)-.5)],P=2.3+B(x,13)*.7,S=b?1+l0(x/2)*2.5*(.8+.4*B(x,14)):1+l0(x/2)*1.55*(.8+.4*B(x,14)),A;if(b){let C=l0(x/2),k=-34.4+C%5*2.6+2*B(x,15),F=3.6+l0(C/5)*3.1+2.2*B(x,16);A=[R,[-18.2+.6*B(x,17),-1],[-18.6,4.6],[-20.4,F],[k,F]]}else{let C=l0(x/2),k=9-C*1.75,F=13.1+B(x,18)*1.6;A=[R,...E<-10?[[8.4,-17],[10.2,-9]]:[[9.6,-1.5]],[12.4,6],[F,17],[F-1.4,22.6],[k+2,24.75],[k,24.9+.3*B(x,19)]]}let T=x%3?1+x%7:0,M=b?.6+.9*B(x,20):rt/2+.8*(B(x,20)-.5),H={at:S,pts:A,speed:P,turn:M},z={at:b?139+B(x,21)*7:132.5+B(x,21)*2.4,pts:[...A].reverse(),speed:b?2.1:2.7,turn:-M},_=vs(o,n,[H,z],{gesture:T?Be:0,turn:-M,profile:[st,st,ns,Ht][x%7<4?0:x%7-3],still(C,k,F){let O=F>H.end&&F<z.at;C.gesture=O?F>126&&F<134?pe:[ke,pe,At,0][x%4]:C.gesture,C.weight=C.gesture===pe?.5+.5*pt(k*3+x):1,C.lean=.05*pt(k*1.3+x)}});T&&(_.load={kind:T,go:H,back:z,turn:M})}let h={x:0,z:0};for(let x=0;x<A1;x++){ka.put(x*Ur,h);let b=A2(ka,x*Ur,.6),w=b+rt/2*(x%2?1:-1),y=[h.x-.44*f0(w),h.z+.44*pt(w)],E=[y[0]+(B(x,31)-.5)*2.2,y[1]+(x<4?-3-B(x,32)*2:(B(x,32)-.5)*3)];x>15&&(E[1]=z0(dn(E[1],-4.9),.2));let R=3+x*.72,P=[y];for(let A=x*Ur-1.6;A>R;A-=1.6)ka.put(A,h),P.push([h.x,h.z]);ka.put(R,h),h.z>16?P.push([15.6,19.6],[22.6+x*.75,20.7+.5*(x%2)]):P.push([h.x+.75,h.z]);let S=x%3?1.9:rt/2;vs(o,n,[{at:7.4+B(x,33)*2,pts:[E,y],speed:1.5,turn:w},{at:Dn[1]+.4+(A1-x)*.06,pts:P,speed:1.7,turn:S},{at:139.5+B(x,34)*3.5,pts:[...P].reverse().slice(0,-1).concat([E]),speed:1.6,turn:S}],{turn:S,still(A,T,M){let H=y2(M);M>Dn[0]-2&&M<Dn[1]+.4?(A.gesture=Be,A.weight=H,A.heading=w-(x%2?1:-1)*.85*H*f0(rt*(M/Wr-x)),A.lean=.12*H*pt(rt*(M/Wr-x))):(A.gesture=M>126&&M<134||x%3===0?pe:x%3===1?ke:0,A.weight=.5+.5*pt(T*4+x))}})}let v=[[0,0,[8.3,19.3]],[1,0,[8.5,20.2]],[2,1,[-12,18.7]]];for(let[x,b,w]of v)for(let y=0;y<3;y++){let[E,R]=If[x],P=Kn(Ff[x]),S=[w],A=P.length-y*1.35-(y?.3:.15);for(let k=3;k<A-1;k+=2)P.put(k,h),S.push([h.x+.35*(y-1),h.z]);P.put(A,h),S.push([h.x,h.z]);let T=Kn(S).length,M=Dr[[1,2,3][x]],H=k=>Math.atan2(-(kf(M,k,5)-_),kf(M,k,3)-z),z=S.at(-1)[0],_=S.at(-1)[1],C=vs(o,n,[{at:E+y*.5,pts:S,speed:T/(R-E-1),turn:H(R)},{at:138.3+y*.4,pts:[...S].reverse(),speed:T/10.5,turn:0}],{gesture:qe,fade:!0,profile:No,still(k,F,O){k.size>.5&&O<138.3&&(k.heading=H(O),k.lean=.1+.03*pt(F*9+y))}});C.tint=x===1?14247455:2437706,C.helmet=!0}let m=(x,b,w,y,E,R,P,S,A,T=145,M=1.7)=>{let H=vs(o,n,[{at:x,pts:[[y,E],[b,w]],speed:M,turn:R},{at:T,pts:[[b,w],[y,E]],speed:M,turn:R}],{gesture:0,fade:!0,turn:R,profile:kn,still(z,_,C){z.gesture=C>126&&C<133?pe:P,z.weight=P===pe?.6+.4*pt(_*4+b):1,z.lean=.03*pt(_*1.1+b)}});H.tint=S,H.helmet=A};m(44,-.6,21.5,-2.6,20.9,rt/2,qe,2437706,!0),m(45,-10.6,21.5,-8.6,20.9,rt/2,qe,2437706,!0),m(50,25,28.4,26.6,26.9,-rt/2,qe,14247455,!0),m(43,9.6,21.6,5,21.1,.9,pe,15262418,!0),m(50,28.2,22.9,27.6,23.6,rt/2,qe,14247455,!0),m(47,-14.8,18.4,-11.6,18,2,pe,2437706,!0),m(57,33.2,27.2,34.7,26.9,2.4,ke,15331305,!1),m(57.5,33.4,25.7,34.7,25.8,-2.4,ke,15331305,!1),m(58,36.4,24.3,35.4,25,1.6,At,15331305,!1),m(20,-31.3,25,-29.8,24.9,rt,pe,4866616,!1,136),m(19.1,-32.6,17.6,-29.9,22.6,rt,qe,4866616,!1,136,2.8),m(22.6,41.2,23.9,38.6,21.4,-.2,pe,4866616,!1),m(23,42.6,22.4,38.6,21.4,0,qe,4866616,!1);let g=x=>(x<-15.8?47.3+(-15.8-x)*.08:47.3+(x+15.8)*.0776)-1.7;for(let x=0;x<78;x++){let b,w,y,E;if(x<20){let M=-39.9+x%4*1.15+.5*B(x,51),H=5+l0(x/4)*3+1.6*B(x,52);b=[M,H],w=[-44.2,-24],y=[[-42.6,-10],[-40.4,2]],E=.55+.3*B(x,53)}else if(x<44){let M=x-20,H=46.4+M%6*1.75+.7*B(x,51),z=21.1+(H-15.1)*.1737;b=[H,z-4.2-l0(M/6)*1.02-.25*B(x,52)],w=[58.2,b[1]+1.2],y=[],E=rt-.35+.3*B(x,53)}else{let M=x-44,H=-36+M*1.62+.8*B(x,51);b=[H,g(H)+(M%3===2?1.3:0)+.3*B(x,52)];let z=H<-8?-1:1;w=[z*57,g(0)+(z<0?4.6:5.2)],y=[[z*(z<0?46:36),g(0)+(z<0?3.6:4.4)]],E=rt/2+Math.atan2(H+8,60)*1.1+.2*(B(x,53)-.5)}let R=1.25+.5*B(x,55),P=x%5!==0&&x%5!==3,S=B(x,54)<.5,A=(M,H,z)=>{M.gesture=z>126.5&&z<134&&x%4?pe:P?At:x%5?ke:pe,M.weight=M.gesture===pe?.5+.5*pt(H*(z>126&&z<134?7:2.4)+x):1,M.lean=.04*pt(H*1.2+x)},T=S?vs(o,n,[{at:0,pts:[b,[b[0]+.01,b[1]]],speed:9,turn:E}],{turn:E,still:A,profile:x%6?st:Ht}):vs(o,n,[{at:9+B(x,56)*30,pts:[w,...y,b],speed:R+.9,turn:E},{at:138+B(x,57)*5,pts:[b,...[...y].reverse(),w],speed:dn(R+.9,Kn([w,...y,b]).length/23),turn:E}],{fade:!0,turn:E,still:A});T.phone=P,T.watch=E}}function kf(e,o,t){let n=.5+.5*pt(o*.42+e[0]);return e[t]+(e[t+3]-e[t])*n}var v1=`
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*vnoise(p)+.28*vnoise(p*2.1+7.3)+.17*vnoise(p*4.3+3.1);}
`,g1=`
uniform float uT,uTime,uScale,uNight,uFar;
float fire(vec4 l,float t){return l.w*smoothstep(l.x,l.x+l.y,t)*(1.-smoothstep(l.z-24.,l.z,t));}
`,gs=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,b1=[1,-.28];function T4(e,o,t){let n=()=>w2(e.elapsed),s=new fo;s.name="Api kampung";let a={uT:{value:0},uTime:{value:0},uScale:{value:1},uNight:{value:0},uFar:{value:1}},r={value:q0.map(L=>new oo(L.house.x,L.house.h+.8,L.house.z,0))},i=new Ve(1,1);function u(L,I,D,le,ve){let se=new Q0;se.index=i.index,se.setAttribute("position",i.attributes.position),se.setAttribute("uv",i.attributes.uv);let ae=0;for(let[we,ye]of D){let ct=ae;se.setAttribute(we,new po(Float32Array.from(I.flatMap(Dt=>Dt.slice(ct,ct+ye))),ye)),ae+=ye}se.instanceCount=I.length;let he=new He(se,le);return he.name=L,he.frustumCulled=!1,he.renderOrder=ve,s.add(he),he}let c={transparent:!0,depthWrite:!1,blending:L1,blendSrc:N1,blendDst:O1},f=[],l=[],d=[];for(let[L,I]of q0.entries()){let D=I.house,le=D.ridge<.5,ve=D.w*D.d,se=Math.round(le?26*I.most+4:11);for(let we=0;we<se;we++){let ye=L*97+we,ct=we%5===4&&I.most===1,Dt=(B(ye,61)-.5)*D.w*.86,Ka=(B(ye,62)-.5)*D.d*.86;I.most<1&&(Dt=(-.46+.16*B(ye,61))*D.w),ct&&(we%2?Dt=D.w*.51*(we%4<2?1:-1):Ka=D.d*.52);let ks=ct?D.h*.62:zf(D,Dt,Ka)-.25,[I1,ii]=ys(D,Dt,Ka),sc=jr(Dt,Ka)/D.w*12*B(ye,63),w3=(le?3.7:2.5)*(.6+.8*B(ye,64))*(ct?.66:1);f.push([I1,ks,ii,B(ye,65),w3,.65+.7*B(ye,66),0,I.from+sc,I.rise*.7,I.out-sc*.8,z0(1,I.most*1.8)])}le&&I.most===1&&f.push([D.x,D.h+2.2,D.z,B(L,67),19,0,1,I.from,I.rise,I.out,.8]);let ae=Math.round(le?(L?54:100)*(I.most<1?.35:1):24);for(let we=0;we<ae;we++){let ye=L*131+we,[ct,Dt]=ys(D,(B(ye,71)-.5)*D.w*.6,(B(ye,72)-.5)*D.d*.6);l.push([ct,D.h+1.6,Dt,(we+B(ye,73)*.8)/ae,le?1:.72,0,B(ye,74),I.from-3,I.rise+4,I.out+8,z0(1,I.most*1.5)])}let he=le?13:6;for(let we=0;we<he;we++){let ye=L*151+we,[ct,Dt]=ys(D,(B(ye,75)-.5)*D.w*.8,(B(ye,76)-.5)*D.d*.8);l.push([ct,D.h+.6,Dt,(we+B(ye,77)*.8)/he,le?1:.7,1,B(ye,78),dn(60,I.from+22),9,I.out+46,1])}for(let we=0;we<(le?20:9);we++){let ye=L*171+we,[ct,Dt]=ys(D,(B(ye,81)-.5)*D.w*.8,(B(ye,82)-.5)*D.d*.8);d.push([ct,D.h+1.4,Dt,B(ye,83),B(ye,84),B(ye,85),I.from,I.rise,I.out,I.most])}}let p=(L,I)=>B(L.key,111)-B(I.key,111);l.forEach((L,I)=>{L.key=I}),l.sort(p);let h={...a};u("Lidah api",f,[["aPos",3],["aSeed",4],["aLife",4]],Xo({...c,uniforms:h,vertexShader:g1+`
attribute vec3 aPos;attribute vec4 aSeed,aLife;varying vec2 vUv;varying vec3 vHeat;
void main(){
  float e=fire(aLife,uT);vUv=uv;vHeat=vec3(e,aSeed.x*31.,aSeed.w);
  if(e<.015){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec3 p=aPos;p.y*=uScale;
  if(aSeed.w>.5){
    vec4 w=modelMatrix*vec4(p,1.);
    w.xyz+=(right*position.x+up*position.y)*aSeed.y*(.7+.3*e)*uFar;
    gl_Position=projectionMatrix*viewMatrix*w;return;
  }
  float u=fract(uTime*aSeed.z+aSeed.x),s=aSeed.y*(.6+.4*uFar)*(.3+.7*e)*pow(sin(3.1416*min(1.,u+.12)),.55);
  p.y+=u*1.3*e;
  float h=position.y+.42;
  p.x+=${b1[0].toFixed(2)}*h*h*s*.62+.25*sin(uTime*5.+aSeed.x*40.)*h;p.z+=${b1[1].toFixed(2)}*h*h*s*.62;
  vec4 w=modelMatrix*vec4(p,1.);
  w.xyz+=right*position.x*s*(.95+.5*fract(aSeed.x*7.))+normalize(vec3(0.,1.,0.)+up*.35)*h*s*(1.05+.85*fract(aSeed.x*13.));
  gl_Position=projectionMatrix*viewMatrix*w;
}`,fragmentShader:v1+`uniform float uTime,uNight;varying vec2 vUv;varying vec3 vHeat;
void main(){
  vec2 p=vec2(vUv.x*2.-1.,vUv.y);
  if(vHeat.z>.5){
    float d=length(vUv-.5)*2.,g=pow(max(0.,1.-d),2.2)*vHeat.x*(.05+.07*uNight)*(.86+.14*sin(uTime*9.+vHeat.y));
    gl_FragColor=vec4(vec3(1.,.27,.03)*g,0.);
  }else{
  // A bright body whose tip is torn into tongues that rise and let go.
  float n=fbm(vec2(p.x*1.1+vHeat.y,p.y*1.35-uTime*1.15)),m=fbm(vec2(p.x*2.1-vHeat.y,p.y*2.-uTime*1.9));
  float w=.8*sqrt(max(0.,1.-p.y))*smoothstep(-.12,.24,p.y);
  float d=w-abs(p.x+(n-.5)*1.5*p.y)-(m-.2)*1.35*p.y;
  float a=smoothstep(.0,.1,d);
  if(a<.01)discard;
  float heat=clamp(d*1.35+.24-p.y*.4+(m-.5)*.6,0.,1.);
  vec3 c=mix(vec3(.4,.035,.0),vec3(.92,.17,.0),smoothstep(.0,.2,heat));
  c=mix(c,vec3(1.3,.5,.004),smoothstep(.18,.42,heat));c=mix(c,vec3(1.8,1.2,.14),smoothstep(.42,.78,heat));
  a*=smoothstep(0.,.25,vHeat.x);
  // The night adds a bloom of its own.
  gl_FragColor=vec4(c*a*(1.-.42*uNight),a*.94);
  }`+gs+"}"}),7);let v=[["aPos",3],["aSeed",4],["aLife",4]],m=Xo({...c,uniforms:h,vertexShader:g1+`
attribute vec3 aPos;attribute vec4 aSeed,aLife;varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone;varying vec3 vEye;varying vec4 vSheet;varying vec2 vProj;
void main(){
  bool steam=aSeed.z>.5;
  float life=steam?8.:24.,k=uTime/life+aSeed.x,u=fract(k),age=u*life,turn=floor(k);
  float r=fract(sin(turn*12.7+aSeed.w*91.7)*4375.5),born=mod(uT-age,${Gn}.);
  float e=fire(aLife,born);
  vUv=uv;
  if(e<.02){gl_Position=vec4(2.,2.,2.,1.);return;}
  float big=aSeed.y*(.55+.45*e);
  vec3 p=aPos;p.y*=uScale;
  float up=steam?17.*(1.-exp(-age/5.)):128.*(1.-exp(-age/15.))*(.82+.3*r);
  p.y+=up*big;
  float drift=(steam?.42:.47)*pow(age,1.5)*(.86+.28*r);
  p.x+=${b1[0].toFixed(2)}*drift+(r-.5)*age*.36+sin(age*.8+r*20.)*.09*age;
  p.z+=${b1[1].toFixed(2)}*drift+(fract(r*7.)-.5)*age*.34;
  float size=(steam?3.4+1.7*age:5.2+1.25*age)*big*(.85+.3*fract(r*13.));
  // Seen from afar the column is drawn larger, like a landmark on a map.
  p=aPos+(p-aPos)*uFar;size*=uFar;
  float cooled=smoothstep(66.,112.,born);
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),top=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  float a=r*6.28+age*.08*(r-.5);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
  vec4 w=modelMatrix*vec4(p,1.);
  w.xyz+=(right*q.x+top*q.y)*size;
  vec4 eye=viewMatrix*w;gl_Position=projectionMatrix*eye;vEye=eye.xyz;
  // The sheet through the column that stands for the depth of all puffs.
  vec3 back=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]),face=normalize(back+normalize(vec3(back.x,.0001,back.z)));
  vSheet.xyz=mat3(viewMatrix)*face;
  vSheet.w=dot(vSheet.xyz,(viewMatrix*modelMatrix*vec4(-6.,6.,-14.,1.)).xyz);
  vProj=vec2(projectionMatrix[2][2],projectionMatrix[3][2]);
  float fade=smoothstep(0.,.05,u)*(1.-smoothstep(steam?.3:.6,1.,u));
  vPuff=vec4(fade*sqrt(e)*(steam?-.25:mix(1.,.55,cooled)),r*17.+aSeed.w*9.,u,a);
  // Dark soot first, grey once the water is on, white steam at the end.
  vec3 day=steam?vec3(.86,.87,.87):mix(vec3(.012,.011,.011),vec3(.5,.49,.48),cooled*.85+.1*u);
  vTone=day*mix(1.,steam?.2:.3,uNight);
  float glow=fire(aLife,uT)*exp(-up/6.)*(.08+.4*uNight);
  vTone+=vec3(1.,.22,.03)*glow*(steam?.4:.75);
}`,fragmentShader:v1+`varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone,vEye;varying vec4 vSheet;varying vec2 vProj;uniform float uNight;
void main(){
  vec2 p=vUv*2.-1.;float d=dot(p,p);if(d>1.)discard;
  float n=fbm(p*1.5+vPuff.y);
  float a=smoothstep(.0,vPuff.x<.0?.8:.34,(1.-d)*1.3-(1.-n)*(.78+.2*vPuff.z))*abs(vPuff.x);
  #ifdef CORE
  if(a<.5)discard;
  float z=vEye.z*vSheet.w/min(-.0001,dot(vSheet.xyz,vEye));
  gl_FragDepth=clamp(.5-.5*(vProj.x*z+vProj.y)/z,0.,1.);
  #endif
  if(a<.008)discard;
  // Billows catch the light from above.
  float c=cos(vPuff.w),s=sin(vPuff.w);float high=(s*p.x+c*p.y);
  vec3 col=vTone*(.72+.75*n)+vec3(.02,.018,.017)*(1.-.8*uNight)*smoothstep(-.1,.9,high+(n-.5)*1.3);
  gl_FragColor=vec4(col*a,a);`+gs+"}"}),g=u("Asap",l,v,m,5),x=m.clone();Object.assign(x,{uniforms:h,defines:{CORE:1},colorWrite:!1,depthWrite:!0});let b=new He(g.geometry,x);b.name="Inti asap",b.frustumCulled=!1,b.renderOrder=11,s.add(b);let w=u("Bara",d,[["aPos",3],["aSeed",3],["aLife",4]],Xo({...c,uniforms:h,vertexShader:g1+`
attribute vec3 aPos,aSeed;attribute vec4 aLife;varying vec2 vUv;varying float vHot;
void main(){
  float life=3.+3.*aSeed.y,k=uTime/life+aSeed.x,u=fract(k),age=u*life;
  float r=fract(sin(floor(k)*7.1+aSeed.z*77.)*4375.5),e=fire(aLife,mod(uT-age,${Gn}.));
  vUv=uv;vHot=e*(1.-u*u)*(.6+.4*sin(uTime*13.+aSeed.z*50.));
  if(e<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 p=aPos;p.y=p.y*uScale+age*(2.8+2.4*r);
  p.x+=${b1[0].toFixed(2)}*age*age*.34+sin(age*2.3+r*30.)*(.5+.3*age);p.z+=(r-.5)*age*2.4+cos(age*1.9+aSeed.z*20.)*.6;
  vec4 c=viewMatrix*modelMatrix*vec4(p,1.);
  // Never thinner than a pixel or so, or they vanish from afar.
  float size=max(.17,-c.z*.0011/projectionMatrix[1][1]*2.4);
  c.xy+=position.xy*size;
  gl_Position=projectionMatrix*c;
}`,fragmentShader:"varying vec2 vUv;varying float vHot;void main(){float a=1.-smoothstep(.4,1.,length(vUv-.5)*2.);gl_FragColor=vec4(vec3(2.6,.95,.18)*a*vHot,a*vHot*.4);"+gs+"}"}),8),y={pos:[],nrm:[],aLife:[],aFace:[]},E=[],R=[],P=new ne,S=new ne,A=new ne,T=(L,I,D)=>P.set(I[0]-L[0],I[1]-L[1],I[2]-L[2]).cross(S.set(D[0]-L[0],D[1]-L[1],D[2]-L[2])).normalize(),M=new xt().toNonIndexed(),H=new Ft,z=new Is;for(let[L,I]of q0.entries()){let{house:D}=I;if(Cf(D,.09,(le,...ve)=>{let se=T(...ve);for(let ae of ve)y.pos.push(ae[0],ae[1],ae[2]),y.nrm.push(se.x,se.y,se.z),y.aLife.push(I.from,I.rise,I.out,I.most),y.aFace.push(ae[3],ae[4],le,L*7.3+(I.most<1?100:0))}),I.most===1)for(let le=0;le<(D.ridge<.5?8:4);le++){let ve=L*37+le,se=(B(ve,91)-.5)*D.w*.72,ae=(B(ve,92)-.5)*D.d*.62,[he,we]=ys(D,se,ae),ye=zf(D,se,ae)+.32;H.makeRotationFromEuler(z.set((B(ve,93)-.5)*1.5,D.a+le%2*rt/2,(B(ve,94)-.5)*1.1));for(let ct=0;ct<M.attributes.position.count;ct++)P.fromBufferAttribute(M.attributes.position,ct).multiply(A.set(2.3+B(ve,95)*1.6,.17,.17)).applyMatrix4(H),S.fromBufferAttribute(M.attributes.normal,ct).transformDirection(H),y.pos.push(he+P.x,ye+P.y,we+P.z),y.nrm.push(S.x,S.y,S.z),y.aLife.push(I.from,I.rise,I.out,I.most),y.aFace.push(le,0,3,L*7.3)}}let _=new Ae;for(let[L,I,D]of[["position",y.pos,3],["normal",y.nrm,3],["aLife",y.aLife,4],["aFace",y.aFace,4]])_.setAttribute(L,new te(I,D));let C=new We({color:16777215,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});C.onBeforeCompile=L=>{Object.assign(L.uniforms,a),L.vertexShader=`attribute vec4 aLife,aFace;varying vec4 vFace;varying vec3 vBurn,vAt;
`+g1+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vFace=aFace;vAt=position;
      float lost=1.-smoothstep(${Gn-17}.,${Gn-5}.,uT);
      vBurn=vec3(smoothstep(aLife.x+3.,aLife.x+aLife.y+13.,uT)*lost,fire(aLife,uT),lost);`),L.fragmentShader=`varying vec4 vFace;varying vec3 vBurn,vAt;uniform float uTime;
`+v1+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      bool wall=vFace.z<.5,roof=vFace.z>.5&&vFace.z<2.5;
      vec2 m=wall?vec2(vFace.x+vFace.y,vAt.y*1.1):vFace.xy;
      float n=fbm(m*.42+vFace.w),fine=fbm(m*2.3+vFace.w);
      float b=vBurn.x;
      // The front row keeps most of its roof.
      if(vFace.w>90.)b*=smoothstep(1.5,-6.5,vAt.z-7.)*.95;
      float edge=b*1.5-n-.28*fine-(wall?.42-.08*vAt.y:0.);
      if(roof||wall){if(edge<0.)discard;}else if(b<.72+.03*vFace.x)discard;
      vec3 soot=mix(vec3(.021,.018,.017),vec3(.115,.108,.1),smoothstep(.45,.8,fine)*(wall?.5:.8));
      float hot=0.;
      if(roof){
        // Holes between the battens, where the tiles have fallen in.
        float along=vFace.z<1.5?vFace.x:vFace.y,down=vFace.z<1.5?vFace.y:vFace.x;
        float hole=smoothstep(.02,.06,edge-.34-.3*vnoise(m*.55+vFace.w*2.));
        float bat=max(step(abs(fract(along/.95)-.5),.09),step(abs(fract(down/1.7)-.5),.045));
        soot=mix(soot,mix(vec3(.004),vec3(.075,.052,.04),bat),hole);
        hot=hole*(1.-bat)*smoothstep(.3,.85,vnoise(m*.8+vec2(uTime*.22,-uTime*.3)))*.9;
      }else if(wall){
        vec2 w=vec2(fract((vFace.x+vFace.y)/2.7)-.5,vAt.y);
        float pane=step(abs(w.x),.2)*step(1.5,w.y)*step(w.y,3.1);
        soot=mix(soot,vec3(.004),pane);hot=pane*smoothstep(.15,.8,vnoise(vec2(w.x*5.+vFace.w,w.y*1.6-uTime*2.6))+.35-.22*(w.y-1.5))*1.1;
      }
      float vein=smoothstep(.1,.0,abs(fbm(m*1.3+vFace.w+3.)-.47))*.8;
      float rim=exp(-max(edge,0.)*15.);
      diffuseColor.rgb=soot;
      totalEmissiveRadiance+=(vec3(1.1,.16,.008)*(rim*.95+vein*.4)+vec3(1.25,.24,.012)*hot)*vBurn.y*(.8+.2*sin(uTime*7.+vFace.w+n*9.));`)};let k=new He(_,C);k.name="Atap hangus",k.receiveShadow=!0,k.frustumCulled=!1;let F=(L,I,D,le)=>{for(let ve of[L,I,D])E.push(ve[0],ve[1],ve[2]),R.push(le.x,le.y,le.z)};for(let L of[...On,...ws])Cf(L,.06,(I,...D)=>F(...D,T(...D)));let O=56,Z=56,W=-47,G=-40,xe=1.5,K=1.5,j=(L,I)=>{let D=W+L*xe,le=G+I*K;return[D,le>26.4&&le<44?.78:Vo(D,le)+.07,le]},ie=new ne(0,2,0),q=new ne(0,1,0);for(let L=0;L<O;L++)for(let I=0;I<Z;I++){let D=j(L,I),le=j(L+1,I),ve=j(L,I+1),se=j(L+1,I+1),ae=G+(I+.5)*K,he=ae>26.4&&ae<44?ie:q;F(D,ve,se,he),F(D,se,le,he)}let N=new Ae().setAttribute("position",new te(E,3)).setAttribute("normal",new te(R,3)),U=Xo({transparent:!0,depthWrite:!1,blending:yo,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...a,uFire:r},vertexShader:"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:v1+`uniform vec4 uFire[${q0.length}];uniform float uNight,uTime;varying vec3 vP,vN;
void main(){
  bool water=vN.y>1.5;float sum=0.;vec3 n=normalize(vN);
  float ripple=water?smoothstep(.35,.75,vnoise(vec2(vP.x*.9+sin(uTime*.7+vP.z)*.5,vP.z*2.6-uTime*1.3))):0.;
  for(int i=0;i<${q0.length};i++){
    vec4 f=uFire[i];if(f.w<.01)continue;
    vec3 l=f.xyz-vP;float d=dot(l,l);
    if(water)sum+=f.w*ripple*exp(-l.x*l.x*.016)*.42*exp((26.-vP.z)*.06);
    else sum+=f.w*(max(0.,dot(n,l)/sqrt(d))*.85+.15)*22./(26.+d);
  }
  float g=sum*(.1+.44*uNight);if(g<.004)discard;
  gl_FragColor=vec4(vec3(1.,.29,.035)*g,1.);`+gs+"}"}),$=new He(N,U);$.name="Cahaya api",$.renderOrder=2,$.frustumCulled=!1;let Q=new fo;Q.add(k,$),s.add(Q);let je={pos:[],nrm:[],aRun:[]};for(let[L,I]of Ff.entries()){let D=new wn(I.map(([he,we],ye)=>new ne(he,L===3?ye?ye===1?1.05:.5:1.7:Vo(he,we)+.08,we)),!1,"centripetal"),le=L===3?10:70,ve=new Va(D,le,L===3?.13:.085,5),se=ve.attributes.position,ae=ve.attributes.uv;for(let he=0;he<se.count;he++){let we=ae.getX(he);if(L<3){let ye=D.getPointAt(we);se.setY(he,se.getY(he)-ye.y+Vo(ye.x,ye.z)+.09+1.1*So(we,.955,1))}}ve.computeVertexNormals();for(let he of ve.index.array)je.pos.push(se.getX(he),se.getY(he),se.getZ(he)),je.nrm.push(ve.attributes.normal.getX(he),ve.attributes.normal.getY(he),ve.attributes.normal.getZ(he)),je.aRun.push(ae.getX(he),L)}let Y=new Ae().setAttribute("position",new te(je.pos,3)).setAttribute("normal",new te(je.nrm,3)).setAttribute("aRun",new te(je.aRun,2)),Ee={value:new oo},ce=new We({color:14202202});ce.onBeforeCompile=L=>{L.uniforms.uRoll=Ee,L.vertexShader=`attribute vec2 aRun;varying vec2 vRun;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRun=aRun;`),L.fragmentShader=`varying vec2 vRun;uniform vec4 uRoll;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      int i=int(vRun.y+.5);if(vRun.x>uRoll[i]-.0005)discard;
      if(i==3)diffuseColor.rgb=vec3(.03);else if(i==1)diffuseColor.rgb=vec3(.55,.06,.04);`)};let ze=new He(Y,ce);ze.name="Selang",ze.receiveShadow=!0,ze.frustumCulled=!1,s.add(ze);let Le=[];for(let[L,I]of Dr.entries()){let D=L===5,le=D?26:90;if(!D)for(let ve=0;ve<14;ve++)Le.push([ve/14,1/14,L,0,...I.slice(0,3),I[9],...I.slice(3,6),I[10],...I.slice(6,9),I[11]]);for(let ve=0;ve<le;ve++)Le.push([B(L*300+ve,101),B(L*300+ve,102),L,D?2:1,...I.slice(0,3),I[9],...I.slice(3,6),I[10],...I.slice(6,9),I[11]])}let wt=u("Semprotan air",Le,[["aDrop",4],["aFrom",4],["aAim",4],["aNext",4]],Xo({...c,uniforms:h,vertexShader:g1+`
attribute vec4 aDrop,aFrom,aAim,aNext;varying vec2 vUv;varying vec4 vLook;
vec3 path(float q,float t){
  vec3 to=mix(aAim.xyz,aNext.xyz,.5+.5*sin(t*.42+aFrom.x)),o=aFrom.xyz;to.y*=uScale;
  vec3 p=mix(o,to,q);p.y+=aFrom.w*4.*q*(1.-q);return p;
}
void main(){
  float fly=.9+aFrom.w*.09;vUv=uv;
  vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  vec4 w;float a=1.;
  if(aDrop.w<.5){
    float q=aDrop.x+uv.y*aDrop.y,t=uT-q*fly;
    a=smoothstep(aAim.w,aAim.w+.3,t)*(1.-smoothstep(aNext.w-.3,aNext.w,t))*(1.-.75*q*q);
    vec3 p=path(q,t),d=normalize(path(q+.02,t)-path(q-.02,t)),s=normalize(cross(d,eye-p));
    p+=s*position.x*(.24+.75*q*q);
    w=modelMatrix*vec4(p,1.);vLook=vec4(a*.9,q,0.,0.);
  }else{
    bool bucket=aDrop.w>1.5;
    float k=bucket?uT/${(Wr*2).toFixed(2)}:uTime/(fly*1.25)+aDrop.x,u=fract(k),q=bucket?u*2.2-aDrop.x*.35:u*1.25;
    float t=uT-(bucket?0.:min(q,1.)*fly);
    a=bucket?step(0.,q)*step(q,1.05):1.;
    a*=smoothstep(aAim.w,aAim.w+.3,t)*(1.-smoothstep(aNext.w-.3,aNext.w,t));
    float r=fract(aDrop.y*7.+floor(k)*.37),r2=fract(r*13.7),spread=bucket?.7*q:.12+1.5*q*q;
    vec3 p=path(min(q,1.),t)+(vec3(r,r2,fract(r2*17.))-.5)*spread;
    // Past the roof it splashes up and falls back.
    float over=max(0.,q-1.);p+=vec3((r-.5)*16.,(2.6-over*20.)*2.*r2,(r2-.5)*16.)*over;
    p.y-=bucket?0.:.6*q*q*r;
    w=modelMatrix*vec4(p,1.);
    vec4 c=viewMatrix*w;c.xy+=position.xy*(bucket?.26:.17+.42*q*r)*(1.-over*1.5);
    vLook=vec4(a*(bucket?.8:.55),q,1.,0.);
    gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*c;return;
  }
  gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;
}`,fragmentShader:v1+`uniform float uTime,uNight;varying vec2 vUv;varying vec4 vLook;
void main(){
  float a=vLook.x;
  if(vLook.z<.5){float e=1.-abs(vUv.x*2.-1.);a*=smoothstep(0.,.5,e)*(.62+.6*vnoise(vec2(vUv.x*3.,vLook.y*26.-uTime*17.)));}
  else a*=1.-smoothstep(.25,1.,length(vUv-.5)*2.);
  a=min(a,1.);if(a<.01)discard;
  vec3 c=mix(vec3(.8,.93,1.),vec3(.4,.5,.6),uNight)+vec3(.5,.22,.06)*uNight*smoothstep(.45,1.,vLook.y);
  gl_FragColor=vec4(c*a,a*.8);`+gs+"}"}),6),Et=Xo({transparent:!0,depthWrite:!1,blending:yo,vertexShader:"varying vec2 vUv;varying vec3 vC;void main(){vUv=uv;vC=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(instanceMatrix[0].xyz);c.z+=.5;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 vUv;varying vec3 vC;void main(){float d=max(0.,1.-length(vUv-.5)*2.);gl_FragColor=vec4(vC*(d*d*.8+pow(d,9.)*2.),1.);"+gs+"}"}),be=t.filter(L=>L.phone),Ke=new St(i,Et,C0.length*2+be.length);Ke.name="Lampu rotator",Ke.frustumCulled=!1,Ke.renderOrder=9;let h0=new _e,to=new Ft,Bt={x:0,z:0},na=[new _e(1,.05,.03),new _e(.06,.22,1),new _e(.3,.42,.5)];for(let L=0;L<Ke.count;L++)Ke.setColorAt(L,na[L<C0.length*2?C0[L>>1].type==="police"?1:L%2:2]);s.add(Ke);let mn=(L,I,D)=>{let le=new St(I,new We,D.length);return le.name=L,le.frustumCulled=!1,le.castShadow=le.receiveShadow=!0,D.forEach((ve,se)=>{le.setColorAt(se,h0.setHex(ve)),le.setMatrixAt(se,to.makeScale(0,0,0))}),s.add(le),le},zs=t.filter(L=>L.helmet),Ga=mn("Helm",new Yo(.17,10,6,0,2*rt,0,rt*.56),zs.map((L,I)=>I%4===3?15920608:15909656)),_1=l0(A1/2),I0=mn("Ember",new Ce(.25,.18,.4,10,1),Array.from({length:_1},(L,I)=>[13777710,2847428,3119959,15909404][I%4])),J=[null,[1.7,.26,.85,14272432],[.95,.6,.16,2237995],[.6,.5,.45,11879727],[.7,.45,.5,3897525],[.5,1.15,.5,15328472],[.75,.55,.55,11831882],[.36,.62,.36,6266954]],re=t.filter(L=>L.load),Ue=mn("Barang",new xt,re.map(L=>J[L.load.kind][3]));for(let L of[Ga,I0,Ue,Ke])L.instanceMatrix.setUsage(_o);let _t=new ne,tt={x:0,z:0};function Pt(){let L=n();a.uT.value=L,a.uTime.value=e.elapsed%7200;for(let I=0;I<q0.length;I++)r.value[I].w=E2(q0[I],L)*(q0[I].house.ridge<.5?1:.5)*(.84+.1*pt(e.elapsed*8.3+I*2.1)+.08*pt(e.elapsed*13.7+I*4.7));for(let I=0;I<4;I++){let D=If[I];Ee.value.setComponent(I,So(L,D[0],D[1])*(1-So(L,D[2],D[3])))}ze.visible=L>43&&L<149}function aa(L,I){Pt();let D=n();for(let se=0;se<C0.length;se++){M2(C0[se],D,Bt);let ae=m4[C0[se].type],he=D>C0[se].keys[0][0]&&D<C0[se].keys.at(-1)[0];for(let we=0;we<2;we++){let ye=e.elapsed*7.5+se*1.7+we*rt,ct=he?Bt.size*dn(0,pt(ye))*(2.3+2.6*a.uNight.value):0,Dt=(we?1:-1)*.5;to.makeScale(ct,ct,ct).setPosition(Bt.x+f0(Bt.angle)*ae[0]+pt(Bt.angle)*Dt,1.14+ae[1],Bt.z-pt(Bt.angle)*ae[0]+f0(Bt.angle)*Dt),Ke.setMatrixAt(se*2+we,to)}}for(let se=0;se<be.length;se++){let ae=be[se],he=ae.gesture===At&&!ae.distance?ae.size*.75*a.uNight.value:0;to.makeScale(he,he,he).setPosition(ae.x+f0(ae.heading)*.3,ae.y+1.45*ae.scale,ae.z-pt(ae.heading)*.3),Ke.setMatrixAt(C0.length*2+se,to)}Ke.instanceMatrix.needsUpdate=!0;for(let se=0;se<zs.length;se++){let ae=zs[se],he=ae.size*1.06;to.makeRotationY(ae.heading).scale(_t.set(he,he,he)).setPosition(ae.x+f0(ae.heading)*(.03+ae.lean*.6),ae.y+1.62*ae.scale*ae.size,ae.z-pt(ae.heading)*(.03+ae.lean*.6)),Ga.setMatrixAt(se,to)}Ga.instanceMatrix.needsUpdate=!0;let le=y2(D),ve=D/Wr;for(let se=0;se<_1;se++){let ae=ve+se*2,he=l0(ae),we=So(ae-he,.3,.95),ye=(he%A1+we)*Ur;ka.put(ye,tt);let ct=le*Wn(z0(ye,ka.length+.3-ye)*2.5,0,1);to.makeScale(ct,ct,ct).setPosition(tt.x,Vo(tt.x,tt.z)+.98-.16*pt(rt*we),tt.z),I0.setMatrixAt(se,to)}I0.instanceMatrix.needsUpdate=!0,I0.visible=le>0;for(let se=0;se<re.length;se++){let ae=re[se],{kind:he,go:we,back:ye}=ae.load,[ct,Dt,Ka]=J[he],ks=So(D,we.end,we.end+.7)*(1-So(D,ye.at-.8,ye.at)),I1=.46+.2*ks,ii=ae.y+.98*ae.scale*(1-ks)+Dt/2*ks;to.makeRotationY(ae.heading+rt/2).scale(_t.set(ct,Dt,Ka)).setPosition(ae.x+f0(ae.heading)*I1,ii,ae.z-pt(ae.heading)*I1),Ue.setMatrixAt(se,to)}Ue.instanceMatrix.needsUpdate=!0}let xn;function vn(L,{night:I,height:D,scale:le,eco:ve}){Pt(),a.uNight.value=I,a.uFar.value=1+1.9*So(D,150,950),a.uScale.value=le,e.tall=le,Q.scale.y=le;let se=D<750;xn??(xn=[...o.children.filter(ae=>ae.isInstancedMesh),Ga,I0,Ue]);for(let ae of xn)ae.visible=se;I0.visible=se&&y2(n())>0,w.visible=!ve||se,wt.visible=D<1400,g.geometry.instanceCount=ve?l0(l.length*.55):l.length,b.visible=!ve||D>300}let a0={};function J0(L,I,D){let le=l0(D/I);if(a0[L]===le)return!1;let ve=a0[L]===void 0;return a0[L]=le,!ve}let Da;function F1(){let L=e.elapsed,I=n(),D=Da;if(Da=I,D===void 0||I<D||I-D>1)return;if(D<126.6&&I>=126.6)return"cheer";if(D<34&&I>=34||D<43&&I>=43)return"horn";let le=J0("siren",2.4,L),ve=J0("spray",1.6,L+.7),se=J0("shout",4.3,L+.4),ae=J0("crackle",.42,L+.2);if(le&&I>8&&I<56)return"siren";if(ve&&Dr.some((he,we)=>we<5&&I>he[10]&&I<he[11]))return"spray";if(se&&I<60)return"shout";if(ae&&b2(I)>.06)return I>64&&B(l0(L*7),7)<.3?"hiss":"crackle"}return Pt(),{group:s,update:aa,stage:vn,cue:F1,hear:1300,glow:L=>1+L*(.7+1.1*z0(1,b2(n())*1.4))}}function bs({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f=.004){let l=e.currentTime+.02+u,d=e.createBufferSource(),p=e.createBiquadFilter(),h=e.createGain(),v=e.createStereoPanner();d.buffer=t,p.type=s,p.frequency.value=a,p.Q.value=r,h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(dn(2e-4,i),l+f),h.gain.exponentialRampToValueAtTime(1e-4,l+c),v.pan.value=n(-.6,.6),d.connect(p).connect(h).connect(v).connect(o),d.start(l,n(0,1.5)),d.stop(l+c+.02)}var R4={siren({ctx:e,bus:o,note:t},n){let s=e.currentTime+.02,a=.05*n;t(o,"sine",s,2.35,[520,980,980,520],a,-.5,.4,.06),t(o,"sine",s+.04,2.3,[528,995,990,524],a*.55,-.5,.4,.06)},horn({ctx:e,bus:o,horn:t,note:n},s){let a=e.currentTime+.02;for(let[r,i]of[[0,.38],[.5,.75]])for(let[u,c]of[[262,.075],[330,.055]])n(o,t,a+r,i,[u*.98,u,u*.985],c*s,-.1,.1,.06)},crackle(e,o){bs(e,"lowpass",190,.8,.2*o,0,.7,.2);for(let t=0;t<4;t++)bs(e,"bandpass",e.random(1400,4200),1.6,e.random(.05,.2)*o,e.random(0,.4),e.random(.02,.06))},hiss(e,o){bs(e,"highpass",3600,.5,.05*o,0,.6,.18)},spray(e,o){bs(e,"bandpass",1900,.45,.11*o,0,1.95,.35),bs(e,"highpass",4200,.4,.03*o,0,1.9,.4)},shout({ctx:e,bus:o,horn:t,note:n,random:s},a){let r=e.currentTime+.02;for(let i=0;i<2;i++){let u=s(210,330),c=s(-.6,.6),f=r+i*s(.3,.7);n(o,t,f,.2,[u,u*1.12],.028*a,c,c,.2),n(o,t,f+.22,.34,[u*1.35,u*1.5,u*1.15],.034*a,c,c,.14)}},cheer(e,o){let{ctx:t,bus:n,horn:s,note:a,random:r}=e,i=t.currentTime+.02;for(let u=0;u<13;u++){let c=u%3?r(220,360):r(130,190),f=i+r(0,.6),l=r(-.8,.8);a(n,s,f,r(.7,1.4),[c*.9,c*1.3,c*1.35,c],.02*o,l,l,.2)}for(let u=0;u<34;u++)bs(e,"bandpass",r(1100,1900),1.4,.09*o,.5+r(0,3),.07)}};var sd={};Bs(sd,{BAR:()=>u0,DOWN:()=>La,LAPS:()=>d0,LIFT:()=>I4,PULL:()=>Ts,REACH:()=>X0,ROUND:()=>Xn,anniversary:()=>Kf,climber:()=>Xf,clocks:()=>Mt,clog:()=>mt,clogRun:()=>I2,cracker:()=>ht,draw:()=>Q4,egg:()=>it,eggRun:()=>L2,gateway:()=>Jr,live:()=>ed,place:()=>S4,plank:()=>Wf,pole:()=>Ze,pull:()=>O2,sack:()=>$e,sackRun:()=>_2,score:()=>e3,sounds:()=>ad,tries:()=>ei,tug:()=>Se,winnerOf:()=>F2});var S4=[-1588.05,6838.55,1.58,77,30,27,40,30,38,"Lapangan kampung Kuningan Barat",{road:!0,reach:46,far:1600,detail:900,view:[-1582,6839,46,84,39,1],portrait:[-1584,6838,64,98,46,0],start:8.6}],ee=Math.PI,{sin:V,cos:Ye,abs:qt,floor:Jt,min:Rs,max:Nt}=Math,Ne=13836334,nt=16513006,zt=16037166,Of=9067059,o0=13215580,ko=2763825,Yn=3116884,pn=2385837,S2=15695147,fe=at.smoothstep,zo=at.clamp,Co=at.lerp,Df=new xt,Fa=new Ce(.5,.5,1,12),Z0=new Yo(.5,10,7),H2=new Kt(.5,1,10),Zr=new x0(.5,.045,5,18),H4=new V1(.5),C2=new Kt(.7071,1,4).rotateY(ee/4),Kf=(e=Date.now())=>new Date(e+7*36e5).getUTCFullYear()-1945,C4=[[-31.8,32],[-33.2,25.6],[-37.2,6.8],[-38.6,-4],[-36.8,-20],[-34.2,-35],[-25.5,-32.6],[-17,-31.3],[-9.8,-32.4],[-8,-28.4],[.5,-28.2],[7,-29.6],[15,-31.3],[21,-31.7],[37,-31],[39,-28.3],[38,-14.5],[37.8,-8.7],[39.9,2.9],[32.8,9.6],[36.4,26.4],[35,28],[26,29.6],[19.8,31.6],[14.5,30.2],[3.6,31.6],[-3.4,33.2],[-6.2,29.9],[-12.5,31.2],[-14,28.8],[-26.8,31.6]],Xn=150,d0=50,Ts=75,Ba=(e,o,t)=>((e+o)%t+t)%t,Gt={sack:0,clog:32,egg:17,cracker:14,tug:10,pole:9},Mt={sack:e=>Ba(e,Gt.sack,d0),clog:e=>Ba(e,Gt.clog,d0),egg:e=>Ba(e,Gt.egg,d0),cracker:e=>Ba(e,Gt.cracker,d0),tug:e=>Ba(e,Gt.tug,Ts),pole:e=>Ba(e,Gt.pole,Xn)},k0=(e,o)=>Jt((e+Gt[o])/(o==="tug"?Ts:d0)),Vr=(e,o,t)=>fe(e,o,o+.4)*(1-fe(e,t-1,t)),$e={x:-20,z:14.4,gap:1.45,count:5,hop:1.3,hops:26};function _2(e,o,t){let n=Mt.sack(o),s=k0(o,"sack"),a=1.62+.26*B(s*11+e,5),r=Jt(B(s,7)*5),i=7+Jt(6*B(s,8)),u=Nt(0,(n-1)*a),c=0,f=-1;if(e===r){let m=1+i/a;n>m&&(f=(n-m)/2.8,u=f<1?i:(n-1-2.8)*a),c=f<0||f>1?0:fe(f,0,.13)-fe(f,.7,1)}u=Rs(u,$e.hops);let l=u-Jt(u),d=fe(l,.2,.8),p=u>=$e.hops,h=zo((n-25)/21,0,1),v=$e.hop*$e.hops;return t.x=$e.x+(n>25?v*(1-h):$e.hop*(Jt(u)+d)),t.y=p?0:.34*V(ee*zo((l-.2)/.6,0,1)),t.fall=c,t.done=p&&n<25,t.walk=n>25&&n<46?v*h:0,t.up=p?0:qt(l-.5)<.3?1:0,t.heading=ee*(fe(n,24.2,25)-fe(n,46,47)),t.off=fe(n,23.2,24)-fe(n,47.2,48.4),t.time=$e.hops/a+1+(e===r?2.8:0),t}var T2={};function F2(e,o){let t={sack:[$e.count,_2],clog:[mt.count,I2],egg:[it.count,L2]}[e],n=0,s=1/0;for(let a=0;a<t[0];a++)t[1](a,o,T2),T2.time<s&&(s=T2.time,n=a);return{best:n,time:s}}var mt={x:-19.6,z:6.7,gap:2.15,count:3,cycles:17},Ho=1.36;function I2(e,o,t){let n=Mt.clog(o),s=k0(o,"clog"),a=1.42+.22*B(s*7+e,15),r=Jt(B(s,17)*3),i=(5+Jt(5*B(s,18)))*Ho,u=mt.cycles*Ho,c=Nt(0,(n-1)*a),f=0;if(e===r){let d=1+i/a;if(n>d){let p=n-d;c=p<4.2?i:(n-1-4.2)*a,f=p<4.2?p:0}}t.d=Rs(c,u),t.fall=f,t.done=c>=u&&n<27;let l=zo((n-27)/18,0,1);return t.x=mt.x+(n>27?u*(1-l):t.d),t.walk=n>27&&n<45?u*l:0,t.heading=ee*(fe(n,26.2,27)-fe(n,45,46)),t.off=fe(n,25,26)-fe(n,46,47.4),t.time=1+u/a+(e===r?4.2:0),t}var z4=e=>e*e*e*(10+e*(6*e-15));function Wf(e,o){let t=e/Ho-o*.5,n=Jt(t),s=t-n;return Ho*(n+(s>.5?z4((s-.5)*2):0)+.25+o*.5)}var k4=(e,o)=>{let t=e/Ho-o*.5,n=t-Jt(t);return n>.5?.1*V((n-.5)*2*ee):0},it={x:-22,z:-.4,gap:1.15,count:5,length:18};function L2(e,o,t){let n=Mt.egg(o),s=k0(o,"egg"),a=1.2+.24*B(s*13+e,25),r=e===Jt(B(s,27)*5)||e===Jt(B(s,28)*5),i=1+(4+7*B(s+e,29))/a,u=Nt(0,(n-1)*a),c=0;r&&n>i&&(c=n-i,u=c<3?(i-1)*a:(n-4)*a),t.v=c<3?c:0,u=Rs(u,it.length);let f=zo((n-24)/17,0,1);return t.done=u>=it.length&&n<24,t.d=u,t.x=it.x+(n>24?it.length*(1-f):u),t.walk=n>24&&n<41?it.length*f:0,t.heading=ee*(fe(n,23.2,24)-fe(n,41,42)),t.time=1+it.length/a+(r?3:0),t}var ht={x:12.4,z:-9.4,gap:1.42,count:6},N2=(e,o)=>16+7*B(o*17+e,35);function B4(e,o){let t=Mt.cracker(o),n=k0(o,"cracker");return t>34?fe(t,35.5+e*1.35,36.3+e*1.35):Nt(0,1-Jt(zo((t-1)/N2(e,n),0,1)*7)/7)}var Se={x:-14.6,z:-10,team:7,gap:1.02,first:1.5,hold:1.29};function O2(e){let o=Mt.tug(e),t=k0(e,"tug")%2?1:-1;return fe(o,3,6)*(1-fe(o,30,34))*(.62*V(o*.83+t)+.3*V(o*2.3))+t*2.5*fe(o,30,34.4)*(1-fe(o,46,55))}var Ze={x:2.6,z:-10.4,top:8.5,ring:7.75},_4=1.41,jf=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[1,2],[0,3],[0,4]],Vf=[1.2,3.35,5.4],ei=[{at:-3,slip:27,top:7},{at:36,slip:59,top:8},{at:68,slip:0,top:8}],X0=96,La=109,qn=0,P1=1,Ia=2,$r=3,qf=4,z2=5;function Yf(e,o,t){let n=0;for(;n<e.length-2&&e[n+1][0]<=o;)n++;let s=e[n],a=e[n+1]??s,r=zo((o-s[0])/Nt(.01,a[0]-s[0]),0,1),i=s[4],u=fe(r,0,1),c=i===$r,f=a[3]-s[3];return t.angle=Co(s[1],a[1],u),t.radius=Co(s[2],a[2],c?r*r:u),t.y=Nt(0,c?s[3]+f*r*r:s[3]+f*zo(r+.045*V(r*ee*2*Nt(1,Math.round(qt(f)/.8))),0,1)),t.mode=i===Ia&&f>0?P1:i,t.u=r,t.climbing=i===P1&&f>0,t.moving=a[1]!==s[1]&&i!==$r&&i!==Ia,t.now=o,t.slide=c,t}var F4=jf.map(([e,o],t)=>{let n=Vf[e],s=n+(e?o-1:o-2)*.52,a=2.6+.3*(t%2),r=[[-20,s,a,0,qn]],i={},u=(...f)=>r.push(f),c=o*_4+(o===4?.52:0);for(let{at:f,slip:l,top:d}of ei){let p=t<=d,h=f+[0,.3,.6,3,4.4,7.6,9.2,12.6,17.6][t],v=o*1.35+(o===4?1.4:0);if(p)if(u(h,s,a,0,qn),u(h+1.7,n,o?.98:.43,0,o?P1:Ia),o&&(u(h+1.7+v,n,.9,c,P1),u(h+2.2+v,n,.43,c,Ia)),l){let m=l+(d===8?.12*(4-o):.12*(3-o)),g=1.05+.36*o+.2*e;for(Yf(r,m,i);r.at(-1)[0]>m-.05;)r.pop();u(m,i.angle,i.radius,i.y,$r),u(m+.5+.3*o,n+(e?o-1:o-2)*.46,g,0,qf),u(m+3.4+.2*t,n+(e?o-1:o-2)*.46,g,0,qn),u(m+6.6+.12*t,s,a,0,qn)}else{let m=La+.45*(4-o);u(m,n,o?.5:.43,c,o?$r:Ia),u(m+.6+.42*o,n,1,0,z2),u(m+3,s,2.2,0,z2),u(131+t*.3,s,2.2,0,qn),u(133+t*.3,s,a,0,qn)}}return u(200,s,a,0,qn),r});function Xf(e,o,t){let n=Mt.pole(o);return Yf(F4[e],n>Xn-6?n-Xn:n,t)}var I4={reach:X0,down:La},Vn={sack:0,clog:0,egg:0,cracker:0,tug:0,pole:0,at:NaN},go={};function _a(e){if(Vn.at===e)return Vn;Vn.at=e;for(let r of["sack","clog","egg"]){let i=k0(e,r),u=go[r]??(go[r]={n:NaN,time:0,best:0});if(u.n!==i){let f=F2(r,e);u.n=i,u.time=f.time,u.best=f.best}let c=Mt[r](e);Vn[r]=Nt(.55*fe(c,1,2)*(1-fe(c,20,23)),Vr(c,u.time,u.time+6))}let o=k0(e,"cracker"),t=go.cracker??(go.cracker={n:NaN,time:0,best:0});if(t.n!==o){t.n=o,t.time=99;for(let r=0;r<ht.count;r++){let i=1+N2(r,o);i<t.time&&(t.time=i,t.best=r)}}let n=Mt.cracker(e);Vn.cracker=Nt(.5*fe(n,1,2)*(1-fe(n,22,25)),Vr(n,t.time,t.time+6));let s=Mt.tug(e);Vn.tug=Nt(.65*fe(s,2,4)*(1-fe(s,40,43)),Vr(s,33.5,42));let a=Mt.pole(e);return Vn.pole=Nt(.6*(1-fe(a,126,130)),Vr(a,X0,124)),Vn}function L4(){let e=[],o=[],t=[],n=[],s=new _e,a=(r,i,u,c,f)=>{e.push(...r),s.setHex(i),o.push(s.r,s.g,s.b),t.push(...u),n.push(c,f)};return{sheet(r,i,u,c,f,l,d,p,h,v=(m,g)=>[m,g]){let m=(g,x)=>{let[b,w]=v(g,x);return[0,1,2].map(y=>r[y]+i[y]*b+u[y]*w)};for(let g=0;g<c;g++)for(let x=0;x<f;x++){let b=l((g+.5)/c,(x+.5)/f);for(let[w,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let E=(g+w)/c,R=(x+y)/f;a(m(E,R),b,h,d(E,R),p(E,R))}}},triangle(r,i,u,c,f,l){a(r,c,f,0,l),a(i,c,f,0,l),a(u,c,f,.13,l)},blob(r,i,u,c,f,l,d){let p=r.index?r.toNonIndexed():r,h=p.attributes.position;for(let v=0;v<h.count;v++)a([u[0]+h.getX(v)*c,u[1]+h.getY(v)*f,u[2]+h.getZ(v)*c],i,l,.16,d)},count:()=>e.length/9,finish(){let r=new Ae;for(let[c,f,l]of[["position",e,3],["color",o,3],["aDir",t,3],["aWave",n,2]])r.setAttribute(c,new te(f,l));r.computeVertexNormals();let i=new We({vertexColors:!0,side:lt,emissive:16777215,emissiveIntensity:0});i.customProgramCacheKey=()=>"lomba-cloth",i.onBeforeCompile=c=>{c.uniforms.uTime=ft.uTime,c.uniforms.uNight=ft.uNight,c.vertexShader=`attribute vec3 aDir;attribute vec2 aWave;uniform float uTime;varying float vFold;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          float fold=uTime*3.4+aWave.y;
          transformed+=aDir*aWave.x*(sin(fold)+.35*sin(fold*1.7+1.));
          vFold=cos(fold)*min(1.,aWave.x*5.);`),c.fragmentShader=`uniform float uNight;varying float vFold;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb*=1.+.17*vFold;
          totalEmissiveRadiance+=diffuseColor.rgb*(.05+.42*uNight);`)};let u=new He(r,i);return u.name="Kain dan bendera",u}}}var N4=(e,o)=>o<.5?Ne:nt,U2=(e,o,t,n,s,a,r,i,u=10)=>{let c=Ye(r),f=V(r);e.sheet([o,t,n],[s*c,0,-s*f],[0,-a,0],u,2,N4,l=>.15*s*l,l=>i-l*5.4,[f,0,c])},Zf=["DIRGAHAYU REPUBLIK INDONESIA","HUT RI KE-","PANITIA & HADIAH","ES CAMPUR","START","FINISH","BALON","MERDEKA!"];function O4(e){let o=[],t=[],n=[];return{add(s,a,r,i,u,c,f=0){let l=o.length/3,d=Ye(f)*u/2,p=V(f)*u/2,[h,v,m]=e[s];o.push(a-d,r-c/2,i+p,a+d,r-c/2,i-p,a+d,r+c/2,i-p,a-d,r+c/2,i+p),t.push(0,v,m,v,m,h,0,h),n.push(l,l+1,l+2,l,l+2,l+3)},finish(s){let a=new Ae;a.setAttribute("position",new te(o,3)),a.setAttribute("uv",new te(t,2)),a.setIndex(n),a.computeVertexNormals();let r=new He(a,new We({map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:.12}));return r.name="Spanduk",r}}}var S1=512,Ms=S1/8;function U4(){if(typeof document>"u")return null;let e=document.createElement("canvas");if(!e.getContext)return null;e.width=e.height=S1;let o=e.getContext("2d"),t=["#c5202e","#c5202e","#1f5c9c","#1c8a63","#1f5c9c","#c5202e","#d9862a","#c5202e"];o.textAlign="center",o.textBaseline="middle",Zf.forEach((s,a)=>{o.fillStyle=t[a],o.fillRect(0,a*Ms,S1,Ms),o.fillStyle="#fff8ea",o.font="800 "+(a?46:31)+'px "Segoe UI",system-ui,sans-serif',o.fillText(a===1?s+Kf():s,256,a*Ms+Ms/2+2,488)});let n=new m0(e);return n.colorSpace=bn,n.anisotropy=4,n}var G4=Zf.map((e,o)=>[1-(o*Ms+1.5)/S1,1-((o+1)*Ms-1.5)/S1,1]);function D4(){let e=new W1(C4.map(([a,r])=>new lo(a,-r))),o=new j1(e,{depth:1.7,bevelEnabled:!1}).rotateX(-ee/2).translate(0,-1.7,0);o.deleteAttribute("uv");let t=new We,n=a=>"("+a.toFixed(3)+")";t.customProgramCacheKey=()=>"lomba-ground",t.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vSoil;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=position;`),a.fragmentShader=`varying vec3 vSoil;
`+L0+`
      float strip(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a;return smoothstep(r,r*.35,length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)));}
      float line(float v,float at,float aa){return 1.-smoothstep(.05,.05+aa,abs(v-at));}
      float lanes(vec2 p,float x0,float x1,float z0,float gap,float n,float aa){
        float inX=step(x0,p.x)*step(p.x,x1),v=(p.y-z0)/gap,k=clamp(floor(v+.5),0.,n);
        float along=(1.-smoothstep(.045,.045+aa,abs(v-k)*gap))*inX;
        float across=max(line(p.x,x0,aa),line(p.x,x1,aa))*step(z0,p.y)*step(p.y,z0+gap*n);
        return max(along,across);
      }
      `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vSoil.xz;
      float n=vnoise(p*.23)*.6+vnoise(p*.9)*.3+vnoise(p*3.1)*.1,fine=vnoise(p*7.);
      float worn=max(strip(p,vec2(${n(Ze.x)},${n(Ze.z)}),vec2(${n(Ze.x)},${n(Ze.z+.1)}),6.5),strip(p,vec2(-23.,${n(Se.z)}),vec2(-6.,${n(Se.z)}),3.));
      worn=max(worn,max(strip(p,vec2(-21.,17.3),vec2(16.,17.3),4.8),strip(p,vec2(-21.,9.),vec2(6.,9.),4.2)));
      worn=max(worn,max(strip(p,vec2(-20.,-30.),vec2(-24.,-13.),3.),strip(p,vec2(-22.,1.9),vec2(-3.,1.9),3.4)));
      worn=max(worn,strip(p,vec2(6.,-17.5),vec2(24.,-6.),3.4)*.85);
      float earth=smoothstep(.34,.66,worn*.62+n*.55);
      vec3 grass=mix(vec3(.16,.225,.08),vec3(.30,.35,.14),n)*(.86+.26*fine);
      vec3 soil=mix(vec3(.42,.27,.15),vec3(.60,.43,.27),n)*(.93+.12*fine);
      vec3 tone=mix(grass,soil,earth);
      float aa=max(fwidth(p.x),fwidth(p.y))+.02,chalk=.9*smoothstep(.12,.4,n+.15);
      float mark=lanes(p,${n($e.x-.45)},${n($e.x+$e.hop*($e.hops-1))},${n($e.z-$e.gap/2)},${n($e.gap)},5.,aa);
      mark=max(mark,lanes(p,${n(mt.x-.5)},${n(mt.x+(mt.cycles-.6)*Ho)},${n(mt.z-mt.gap/2)},${n(mt.gap)},3.,aa));
      mark=max(mark,lanes(p,${n(it.x-.35)},${n(it.x+it.length-.3)},${n(it.z-it.gap/2)},${n(it.gap)},5.,aa));
      float ringAt=length(p-vec2(${n(Ze.x)},${n(Ze.z)}));
      mark=max(mark,line(ringAt,4.1,aa));
      mark=max(mark,line(p.x,${n(Se.x)},aa)*step(abs(p.y-${n(Se.z)}),1.5));
      tone=mix(tone,vec3(.95,.93,.88),mark*chalk);
      if(vSoil.y<-.03)tone=vec3(.36,.24,.15);
      diffuseColor.rgb=tone;`)};let s=new He(o,t);return s.name="Tanah lapang",s.receiveShadow=!0,s}function k2(e,o,t,n,s){for(let r of[-.52,.52])e.shape(Zr,ko,o+r,t,n,.66,.66,.66);let a=(r,i,u=.026,c=s)=>e.beam(c,[o+r[0],t+r[1],n],[o+i[0],t+i[1],n],u);a([-.52,0],[-.08,-.02]),a([-.08,-.02],[.36,.44]),a([-.2,.42],[.36,.44]),a([-.08,-.02],[-.22,.5]),a([-.52,0],[-.2,.42]),a([.52,0],[.34,.58]),e.beam(ko,[o+.34,t+.58,n-.25],[o+.34,t+.58,n+.25],.026),e.box(ko,o-.23,t+.55,n,.26,.07,.13)}function $f(e,o,t,n,s,a=1){e.shape(new Ce(.5,.36,1,10),s,o,t,n,.42*a,.4*a,.42*a),e.shape(Fa,nt,o,t+.2*a,n,.45*a,.03,.45*a)}var R1=(e,o,t,n,s,a,r,i)=>{e.box(i,o,t,n,s,a,r),e.box(zt,o,t,n,s*1.02,a*1.02,.07),e.box(zt,o,t,n,.07,a*1.02,r*1.02)};function K4(e,o,t){e.box(8212784,10.6,.45,-22,11,.9,4.8),e.box(12092501,10.6,.93,-22,11.1,.08,4.9),e.box(9377826,10.6,.45,-22+2.44,10.8,.8,.04);for(let a=0;a<11;a++)o.triangle([10.6-5.4+a*.98,.86,-22+2.5],[10.6-4.42+a*.98,.86,-22+2.5],[10.6-4.91+a*.98,.3,-22+2.52],a%2?Ne:nt,[0,0,1],a);for(let a=0;a<3;a++)e.box(10250815,10.6+6.1-a*.32,.18+.27*(2-a),-22+1.2,.34,.12,1.6);for(let a of[-1,1])for(let r of[-1,1])e.box(o0,10.6+a*5.35,2.75,-22+r*2.25,.15,5.5,.15);e.shape(new Ce(.5,.5,1,3,1).rotateZ(ee/2).rotateX(-ee/2),15327954,10.6,5.72,-22,11.4,.9,5.9),e.box(7606297,10.6,3,-22-2.3,10.9,4.2,.1);for(let a=0;a<9;a++)e.box(a%2?13181744:15328214,10.6-4.9+a*1.225,3,-22-2.22,.62,4.1,.05);e.box(11999783,10.6,3.25,-22-2.17,8.2,2.5,.06),e.box(zt,10.6,3.25,-22-2.19,8.4,2.7,.04),t.add(7,10.6,3.1,-22-2.12,7.2,1.2),e.box(9377826,10.6,5.08,-22+2.4,11,1.12,.08),t.add(0,10.6,5.08,-22+2.46,10.7,1),t.add(0,10.6,5.08,-22-2.4,10.7,1,ee),e.box(zt,10.6,6.32,-22+2.38,6.3,1.42,.08),e.box(11999783,10.6,6.32,-22+2.42,6.1,1.24,.06),t.add(1,10.6,6.32,-22+2.47,5.9,1.1);for(let a of[-1,1]){for(let r=0;r<2;r++)e.box(ko,10.6+a*4.75,1.45+r*.98,-22+1.7,.95,.94,.75),e.shape(Z0,5659491,10.6+a*4.75,1.45+r*.98,-22+2.08,.68,.68,.16);e.shape(H2.clone().rotateX(-ee/2),14212317,10.6+a*5.35,6.35,-22+2.5,.62,.62,.8),e.shape(Z0,ko,10.6+a*5.35,6.35,-22+2.88,.44,.44,.08),e.beam(ko,[10.6+a*5.35,5.4,-22+2.25],[10.6+a*5.35,6.4,-22+2.25],.04);for(let r=0;r<11;r++)o.blob(Jf,[Ne,nt,zt][r%3],[10.6+a*(5.75+.22*(r%2)),1+r*.44,-22+2.7],.52,.56,[1,0,0],r)}e.beam(ko,[10.6-1.2,.97,-22+1.2],[10.6-1.2,2.1,-22+1.2],.025),e.shape(Z0,ko,10.6-1.2,2.15,-22+1.2,.12,.14,.12)}var Jf=new Wt(.5,1);function W4(e,o){e.box(15196111,3.2,.2,-21.6,2.2,.4,2.2),e.box(Ne,3.2,.45,-21.6,1.5,.14,1.5),e.shape(Fa,16052714,3.2,5.6,-21.6,.13,10.2,.13),e.shape(Z0,zt,3.2,10.8,-21.6,.28,.28,.28),U2(o,3.2+.08,10.5,-21.6,2.7,1.8,.12,0,16)}var Jr=[-20,-26];function j4(e,o,t){let[n,s]=Jr;for(let a of[-1,1]){let r=n+a*3.1;e.box(14274490,r,.25,s,1.35,.5,1.35);for(let i=0;i<6;i++)e.box(i%2?nt:Ne,r,.85+i*.72,s,.95,.74,.95);e.shape(C2,zt,r,5.35,s,1.5,.9,1.5),e.shape(Z0,Ne,r,5.95,s,.34,.34,.34),U2(o,r+a*.5,4.7,s+.3,1.5,1,a>0?-.5:ee+.5,a,8)}e.box(11999783,n,4.35,s,5.3,1.15,.5),e.box(zt,n,4.98,s,5.5,.12,.6),e.box(zt,n,3.75,s,5.5,.12,.6),e.shape(C2,Ne,n,5.5,s,4.4,.95,1.1),t.add(0,n,4.37,s+.27,5.1,.95),t.add(0,n,4.37,s-.27,5.1,.95,ee)}function V4(e){let{x:o,z:t,top:n,ring:s}=Ze;e.shape(new Ce(.42,.5,1,14),7291682,o,n/2,t,.27,n,.27);for(let a=0;a<5;a++)e.beam(13082732,[o+.125*Ye(a*1.3),1+a*.8,t+.125*V(a*1.3)],[o+.12*Ye(a*1.3),3.4+a*.9,t+.12*V(a*1.3)],.012);e.shape(Zr.clone().rotateX(ee/2),o0,o,s,t,2.3,2.3,2.3),e.shape(Zr.clone().rotateX(ee/2),Ne,o,s+.06,t,2.36,1.4,2.36);for(let a=0;a<4;a++){let r=.35+a*ee/2;e.beam(o0,[o,s+.35,t],[o+1.15*Ye(r),s,t+1.15*V(r)],.028)}for(let a=0;a<11;a++){let r=2.05+a*.41,i=o+1.17*Ye(r),u=t+1.17*V(r),c=.4+.13*(a%3);e.beam(ko,[i,s,u],[i,s-c,u],.012);let f=s-c-.16;a%4===0?R1(e,i,f,u,.36,.3,.3,[pn,Yn,9060256][a%3]):a%4===1?e.box([S2,2071699,14044036][a%3],i,f-.12,u,.3,.55,.05):a%4===2?(e.shape(Fa,12831181,i,f,u,.38,.2,.38),e.shape(Z0,12831181,i,f+.1,u,.3,.2,.3)):e.shape(Z0,[nt,zt][a%2],i,f,u,.36,.36,.36)}for(let a=0;a<12;a++)e.shape(Z0,a%2?13677178:12558182,o+.66*Ye(a*ee/6),.1,t+.66*V(a*ee/6),.42,.24,.3,-a*ee/6)}function q4(e,o,t){for(let l of[-1,1])for(let d of[-1,1])e.box(o0,25.6+l*2.6,1.35,-8.6+d*1.5,.09,2.7,.09);e.shape(C2,pn,25.6,3.15,-8.6,5.9,.95,3.7),e.box(nt,25.6,2.62,-8.6+1.78,5.6,.4,.05),t.add(2,25.6,2.62,-8.6+1.82,3.6,.4),e.box(15525074,25.6,.42,-8.6+.95,5,.84,.95),e.box(Ne,25.6,.72,-8.6+1.44,5,.26,.03);for(let l=0;l<5;l++)R1(e,25.6-2.05+l*.72,1.06,-8.6+.95,.52,.42+.12*(l%2),.5,[Ne,pn,Yn,14044036,8079528][l]);for(let l=0;l<3;l++){let d=27.150000000000002+l*.36,p=[.4,.55,.32][l];e.box(ko,d,.89,-8.6+1.1,.17,.1,.17),e.shape(H2.clone().rotateX(ee),zt,d,.94+p/2,-8.6+1.1,.27,p,.27)}R1(e,25.6-1.8,.4,-8.6-.75,1,.8,.8,S2),R1(e,25.6-.55,.3,-8.6-.85,.8,.6,.7,pn),R1(e,25.6-1.7,1.02,-8.6-.75,.7,.44,.6,Yn);for(let l of[.6,1.1,1.6])$f(e,25.6+l,.22,-8.6-.8,[Ne,pn,zt][Math.round((l-.6)*2)]);k2(e,25.6-1.2,.4,-8.6+2.4,Yn);for(let l=0;l<5;l++)k2(e,-9.6+l*1.5,.4,-19.2-.25*(l%2),[pn,Ne,ko,Yn,S2][l]);let a=24.6,r=1.4;e.box(2067043,a,.86,r,2.1,.78,1.05),e.box(nt,a,1.29,r,2.2,.08,1.15),e.box(nt,a,.86,r-.54,1.8,.5,.03),t.add(3,a,.86,r+.545,1.7,.4),t.add(3,a,.86,r-.56,1.7,.4,ee);for(let l of[-1,1])e.shape(Zr,ko,a-.55,.38,r+l*.52,.76,.76,.9);e.beam(ko,[a+.95,.5,r+.4],[a+.95,0,r+.4],.04),e.beam(ko,[a+.95,.5,r-.4],[a+.95,0,r-.4],.04),e.box(12575726,a-.55,1.62,r,.85,.56,.8);for(let l=0;l<4;l++)e.shape(Fa,[15222106,5485418,15967517,16248802][l],a+.2+.22*l,1.5,r+.2,.18,.36,.18);for(let l=0;l<4;l++)e.shape(Fa,nt,a+.2+.22*l,1.39,r-.28,.17,.12,.17);e.beam(nt,[a+.05,1.3,r],[a+.05,2.9,r],.035);for(let l=0;l<8;l++){let d=new Kt(1.5,.6,2,1,!0,l*ee/4,ee/4);e.shape(d,l%2?nt:Ne,a+.05,2.95,r,1,1,1)}let i=24.4,u=14.6;e.beam(Of,[i,0,u],[i,2.5,u],.035),e.box(Of,i,.5,u-.35,.9,1,.55);for(let l=0;l<19;l++){let d=l*2.4,p=.18+.24*Math.sqrt(l),h=3.35+.23*(l%5)-.05*p+.1*B(l,3),v=[i+p*Ye(d),h,u+p*V(d)];o.blob(Jf,[Ne,nt,zt,4168414,5813096,15690408][l%6],v,.55,.66,[Ye(d),0,V(d)],l*.35),e.beam(nt,[v[0],h-.32,v[2]],[i,2.4,u],.008)}let c=14.6,f=3.9;e.box(12734524,c-2,.03,f,3.9,.06,4.6),e.box(4164205,c+2,.03,f,3.9,.06,4.6);for(let l of[-1,1])for(let d=-1;d<=1;d++)e.box(l<0?15319146:15130815,c+l*2+d*1.1,.065,f,.2,.012,4.5);e.shape(Fa,4160826,c,.12,f,2.1,.08,2.1),e.shape(new Kt(.5,1,18),16172591,c,.72,f,.92,1.15,.92),e.shape(H2,4950588,c,1.28,f,.2,.22,.2);for(let l=0;l<14;l++){let d=l*ee/7;e.shape(Z0,[12077098,7314234,nt,14256939,9058850][l%5],c+.78*Ye(d),.22,f+.78*V(d),.3,.17,.3)}for(let l=0;l<6;l++){let d=.5+l*ee/3;e.shape(Fa,nt,c+1.65*Ye(d),.1,f+1.65*V(d),.36,.05,.36),e.shape(Z0,15915405,c+1.65*Ye(d),.14,f+1.65*V(d),.24,.1,.24)}for(let l of[-1,1])for(let d of[-1,1])e.beam(o0,[c+l*4,0,f+d*2.7],[c+l*4,3+.25*d,f+d*2.7],.06)}function Y4(e){let{x:o,z:t,gap:n,count:s}=ht,a=o-.95,r=o+(s-1)*n+.95;for(let i of[a,r])e.beam(o0,[i,0,t-.7],[i,2.95,t+.42],.055),e.beam(o0,[i,0,t+1.4],[i,2.95,t+.42],.055);e.beam(o0,[a-.3,2.86,t+.42],[r+.3,2.86,t+.42],.06)}function X4(e,o){let t=[[-28.6,-25.4],[-29.4,-13],[-29.4,-1],[-29.4,12],[-28.4,25.8],[28,25.8],[29.2,17],[29.2,5],[29.2,-6.5],[20.2,-22.6],[-13.6,-26.6]],n=6.7,s=[Ne,nt,Ne,nt,zt,nt,Ne,nt,3120731,nt];for(let[l,d]of t)e.beam(o0,[l,0,d],[l,n+.15,d],.055);let a=(l,d,p,h=!1)=>{let v=Math.hypot(d[0]-l[0],d[2]-l[2]),m=Math.round(v/.62),g=b=>[Co(l[0],d[0],b),Co(l[1],d[1],b)-p*V(b*ee),Co(l[2],d[2],b)],x=[-(d[2]-l[2])/v,0,(d[0]-l[0])/v];for(let b=0;b<8;b++)e.beam(15196368,g(b/8),g((b+1)/8),.012);for(let b=0;b<m;b++){let w=g((b+.1)/m),y=g((b+.9)/m);o.triangle(w,y,[(w[0]+y[0])/2,(w[1]+y[1])/2-.62,(w[2]+y[2])/2],s[(b+Jt(v))%s.length],x,b*.9),h&&b%3===1&&e.m.shape(H4,b%2?16768922:16760938,w[0],w[1]-.1,w[2],.15,.2,.15,0,!1,!0)}},r=([l,d])=>[l,n,d];for(let[l,d]of[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8]])a(r(t[l]),r(t[d]),.85,l%2===0);let i=[5.25,5.9,-20],u=[15.95,5.9,-20];a(i,r(t[1]),1.1,!0),a(u,r(t[8]),.9,!0),a(u,r(t[9]),.2),a(r(t[2]),r(t[7]),1.5,!0),a(r(t[3]),r(t[6]),1.6,!0);let c=[[Ne,nt],[15909424,Ne],[Ne,nt],[3120731,zt],[Ne,nt],[3110080,nt]],f=(l,d,p,h)=>{let v=Ye(p),m=V(p),[g,x]=c[h%6],b=[l,0,d];for(let y=1;y<=7;y++){let E=y/7,R=1.15*E**4,P=[l+R*v,7.6*E-.5*E**6,d-R*m];e.beam(o0,b,P,.05-.03*E),b=P}let w=y=>1.15*y**4;o.sheet([l+.05*v,0,d-.05*m],[v,0,-m],[0,1,0],3,14,(y,E)=>Jt(E*7)%2?x:g,(y,E)=>.2*y*(1-.4*E),(y,E)=>h*1.3+E*5-y*2,[m,0,v],(y,E)=>{let R=.24+.72*E,P=7.6*R-.5*R**6;return[w(R)+y*(.98-.5*E),P]})};[[-27.4,-26.4],[-24.7,-26.4],[-14.6,-26.4],[-12.2,-26],[17.4,-24.4],[19.2,-23.2]].forEach(([l,d],p)=>f(l,d,0,p)),[-19.6,-7,6,18.6].forEach((l,d)=>f(-29.2,l,.25,d+1)),[-10.6,-1.4,8,20.6].forEach((l,d)=>f(28.2,l,.35,d+3))}var Es=(e,o,t,n)=>{let s=new St(e,o,t);return s.name=n,s.frustumCulled=!1,s.instanceMatrix.setUsage(_o),s},Uf=e=>new We({color:e});function As(e){let o=[],t=[],n=[],s=new _e;for(let[r,i]of e){let u=o.length/3,c=r.attributes.position;s.setHex(i);for(let f=0;f<c.count;f++)o.push(c.getX(f),c.getY(f),c.getZ(f)),t.push(s.r,s.g,s.b);if(r.index)for(let f of r.index.array)n.push(u+f);else for(let f=0;f<c.count;f++)n.push(u+f)}let a=new Ae;return a.setAttribute("position",new te(o,3)),a.setAttribute("color",new te(t,3)),a.setIndex(n),a.computeVertexNormals(),a}var R2=6;function Z4(){let o=R2*110,t=[],n=[],s=[],a=[],r=new _e,i=[];for(let d=0;d<o;d++){r.setHex([Ne,nt,zt,Ne,nt,4168414,5813096][d%7]);for(let[p,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(p*.09,h*.06,0),n.push(B(d,41),B(d,42),B(d,43)),s.push(Jt(d/110)),a.push(r.r,r.g,r.b);i.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}let u=new Ae;for(let[d,p,h]of[["position",t,3],["aSeed",n,3],["aBurst",s,1],["color",a,3]])u.setAttribute(d,new te(p,h));u.setIndex(i);let c={value:Array.from({length:R2},()=>new oo(0,0,0,-1))},f=new wo({vertexColors:!0,side:lt});f.customProgramCacheKey=()=>"lomba-confetti",f.onBeforeCompile=d=>{d.uniforms.uBurst=c,d.uniforms.uNight=ft.uNight,d.vertexShader=`uniform vec4 uBurst[${R2}];attribute vec3 aSeed;attribute float aBurst;
`+d.vertexShader.replace("#include <begin_vertex>",`
      vec4 b=uBurst[int(aBurst+.5)];
      float age=b.w-aSeed.z*.9,on=step(0.,age)*step(age,5.);
      float spin=age*(5.+6.*aSeed.x)+aSeed.y*6.;
      vec3 q=position*on;
      q=vec3(q.x*cos(spin),q.y,q.x*sin(spin));q=vec3(q.x,q.y*cos(spin*.7)-q.z*sin(spin*.7),q.y*sin(spin*.7)+q.z*cos(spin*.7));
      float a=aSeed.x*6.2832,r=(.6+2.3*aSeed.y)*(1.-exp(-1.7*max(age,0.)));
      float rise=(2.2+2.6*aSeed.z)*(1.-exp(-2.6*max(age,0.)))-.95*max(age,0.);
      vec3 transformed=b.xyz+vec3(r*cos(a)+.25*sin(spin*.5),max(rise,.05-b.y),r*sin(a))+q*smoothstep(5.,4.2,age);`),d.fragmentShader=`uniform float uNight;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=1.-.5*uNight;`)};let l=new He(u,f);return l.name="Konfeti",l.frustumCulled=!1,{mesh:l,uBurst:c}}var Qr=40;function $4(){let e=new Ae,o=new bt(new Float32Array(Qr*3),3),t=new bt(new Float32Array(Qr*2),2);e.setAttribute("position",o),e.setAttribute("aLook",t);let n=new hc({color:13480074,size:1,transparent:!0,depthWrite:!1});n.customProgramCacheKey=()=>"lomba-dust",n.onBeforeCompile=a=>{a.uniforms.uNight=ft.uNight,a.vertexShader=`attribute vec2 aLook;varying float vFade;
`+a.vertexShader.replace("gl_PointSize = size;","gl_PointSize = aLook.x*projectionMatrix[1][1];vFade=aLook.y;"),a.fragmentShader=`uniform float uNight;varying float vFade;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float rim=length(gl_PointCoord-.5)*2.;diffuseColor.a=vFade*(1.-smoothstep(.1,1.,rim));diffuseColor.rgb*=1.-.7*uNight;`)};let s=new yn(e,n);return s.name="Debu",s.frustumCulled=!1,s.renderOrder=3,{mesh:s,pos:o,look:t}}function J4(){let e=new Ve(58,53,40,40).rotateX(-ee/2),o=e.attributes.position,t=[],n=new _e,s=[[10.6,-17.5,8,1],[Ze.x,Ze.z,7,.95],[Se.x,Se.z,8,.6],[17,-8,6,.6],[14.6,3.9,5,.7],[-10,2,9,.55],[-8,9,10,.6],[-2,17,13,.65],[24.6,2,4,.8],[-20,-23,5,.7],[25.6,-7,4,.8]];for(let r=0;r<o.count;r++){let i=o.getX(r),u=o.getZ(r),c=.12;for(let[l,d,p,h]of s)c+=h*Math.exp(-((i-l)**2+(u-d)**2)/(p*p)*1.5);let f=Nt(0,1-(i/29)**6)*Nt(0,1-(u/26.5)**6);n.setHex(16760692).multiplyScalar(.36*Rs(1.2,c)*f),t.push(n.r,n.g,n.b)}e.setAttribute("color",new te(t,3));let a=new He(e,new wo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:yo}));return a.name="Cahaya lampu",a.position.y=.05,a}var Qf=new WeakMap,M1=(e,o)=>Math.atan2(-o,e),T1=e=>(e.look.traitWord&=~(1<<17),e.scale=1,e.look.scaleX=e.look.scaleZ=1,e.phase=0,e);function Q4(e,o,t){e={...e,box:(m,g,x,b,w,y,E)=>e.m.shape(Df,m,g,x,b,w,y,E,0,!1,8),shape:(m,g,x,b,w,y,E,R,P=0)=>e.m.shape(m,g,x,b,w,y,E,R,P,!1,8)};let n=()=>t.elapsed??0,s={sack:[],clog:[],egg:[],cracker:[],tug:[],pole:[],posed:[]};Qf.set(t,s);let a=L4(),r=O4(G4);K4(e,a,r),W4(e,a),j4(e,a,r),V4(e),q4(e,a,r),Y4(e),X4(e,a);let i=(m,g,x)=>{for(let b of[-1,1])e.beam(o0,[g+b*.85,0,x],[g+b*.85,1.5,x],.04);e.box(ko,g,1.25,x,1.75,.56,.05),r.add(m,g,1.25,x+.035,1.7,.5),r.add(m,g,1.25,x-.035,1.7,.5,ee)};i(4,$e.x-1.4,12.95),i(5,$e.x+$e.hop*25+.6,12.95),i(5,mt.x+mt.cycles*Ho+.6,5.1);let u=(m,g)=>(s[g].push(m),m),c=m=>(m.tilt=0,m.toward=0,m.pose=-1,m.phi=0,s.posed.push(m),m),f=[Ne,15921126,pn,zt,Yn],l={};for(let m=0;m<$e.count;m++){let g=$e.z+m*$e.gap,x=T1(c(u(o($e.x,g,0,Be,(b,w)=>{let y=n();_2(m,y,l),_a(y);let E=go.sack.best===m&&l.done;b.x=l.x,b.y=l.y+(E?.3*qt(V(y*6.5)):0),b.heading=l.heading,b.tilt=-1.42*l.fall-.13*l.up,b.off=l.off,b.fallen=l.fall,b.distance=l.walk?100*Ho+l.walk:0,b.gesture=E?pe:Be,b.weight=1,l.fall&&(b.y+=.16*l.fall)},!1,m%2?Ro:st),"sack")));x.tint=f[m]}for(let m=0;m<mt.count;m++)for(let g=0;g<3;g++){let x=mt.z+m*mt.gap,b=T1(c(u(o(mt.x,x,0,Be,w=>{let y=n();I2(m,y,l),_a(y);let E=go.clog.best===m&&l.done,R=l.walk>0||l.off>.5;w.team=m,w.run=l.d,w.off=l.off,w.x=l.x+(1-g)*.74,w.z=x+(g-1)*.42*l.off,w.heading=l.heading,w.clip=Jo,w.distance=R?100*Ho+l.walk:l.d>0&&!l.done?100*Ho+l.d:0;let P=l.fall?fe(l.fall,.12*g,.12*g+.45)-fe(l.fall,3,3.8):0;w.tilt=-1.4*P,w.toward=[0,1.5,-1.35][g]*(m%2?1:-1),w.z+=P*[0,-.25,.25][g],w.x+=P*[.3,0,-.2][g],w.y=.075*(1-l.off)+.1*P+(E?.26*qt(V(y*6+g)):0),w.gesture=E?pe:Be,w.weight=P>.1?.2:1,w.lean=l.d>0&&!l.done&&!R?.07*V(l.d/Ho*2*ee):0},!1,st),"clog")));b.tint=[14826042,3112912,15774254][m]}for(let m=0;m<it.count;m++){let g=it.z+m*it.gap,x=c(u(o(it.x,g,0,0,b=>{let w=n();L2(m,w,l),_a(w);let y=go.egg.best===m&&l.done;b.x=l.x,b.heading=l.heading,b.drop=l.v,b.run=l.d,b.carry=!l.walk&&Mt.egg(w)<23.5||Mt.egg(w)>43,b.y=y?.24*qt(V(w*7)):0,b.distance=l.walk?100+l.walk:l.d&&!l.done?100+l.d:0,b.pose=l.v>.55&&l.v<2.5?rr:-1,b.phi=.2,b.gesture=y?pe:b.pose>=0?Be:0,b.weight=1,b.lean=l.d&&!l.done?.06*V(w*3+m):0},!1,Ht),"egg"));x.tint=[Ne,16052454,zt,4168414,Yn][m],x.phase=0}for(let m=0;m<ht.count;m++){let g=ht.x+m*ht.gap,x=T1(c(u(o(g,ht.z,-ee/2,0,b=>{let w=n(),y=Mt.cracker(w),E=k0(w,"cracker");_a(w);let R=B4(m,w),P=y>1&&y<27&&R>0,S=go.cracker.best===m&&y>go.cracker.time&&y<30;b.sway=.3*V(w*2.1+m*1.9)+.12*V(w*3.7+m),b.lean=P?.3*V(w*2.1+m*1.9-.5):.04*V(w+m),b.tilt=P?-.09-.07*V(w*4.3+m*2):0,b.y=S?.28*qt(V(w*6.5)):P?.09*Nt(0,V(w*4.3+m*2)):0,b.gesture=S?pe:y>27&&y<33?ke:0,b.weight=1,b.left=R,b.size=1},!1,m%3===1?Ht:st),"cracker")));x.tint=[Ne,zt,3120731,16052454,4161488,14707356][m]}o(ht.x-1.6,ht.z-.75,0,qe,m=>{let g=Mt.cracker(n()),x=zo((g-35)/8.4,0,1),b=zo((g-46)/4+0,0,1)+zo(g/3,0,1)*(g<4?1:0),w=ht.x-1.6,y=ht.x+ht.count*ht.gap;m.x=g>34?Co(w,y,x):y+(w-y)*zo((g-1)/8,0,1),m.heading=g<34&&g<9.5?ee:g<34?-ee/2:0,m.distance=g>35&&g<43.4||g>1&&g<9?100+(g>34?x:zo((g-1)/8,0,1))*(y-w):0,m.gesture=g>34&&g<44?pe:qe,m.weight=.8}).tint=pn;for(let m of[-1,1])for(let g=0;g<Se.team;g++){let x=T1(c(u(o(Se.x+m*3,Se.z,m<0?0:ee,Be,b=>{let w=n(),y=Mt.tug(w),E=O2(w),R=(k0(w,"tug")%2?1:-1)===m,P=fe(y,1.5,3)*(1-fe(y,34.4,35)),S=Se.x+m*(Se.first+g*Se.gap),A=V(w*3.3+(m>0?.9:0)+g*.12);b.x=S+E,b.z=Se.z+.2*(g%2?1:-1)*(1+.8*fe(y,36,39)*(1-fe(y,54,58))),b.heading=m<0?0:ee;let T=fe(y,34.1,34.6)*(1-fe(y,36.6+.25*g,37.8+.25*g));b.tilt=P*(.44+.1*A)+(R?.95*T:-1.75*T),b.y=T>.02?(R?.2:.15)*T:0,R&&y>39&&y<45&&(b.y=.26*qt(V(w*6+g))),b.gesture=R&&y>38.8&&y<45?pe:!R&&y>36&&y<46?ke:Be,b.weight=P>.05||b.gesture!==Be?1:.25;let M=y>45.5&&y<55.5;b.distance=P>.05&&T<.02?100*Ho+(m<0?1:-1)*E+.04*A+g*Ho*.5:M?100*Ho+qt(2.5-qt(E)):0,M&&qt(E)>.01&&(b.heading=E*m>0?m<0?0:ee:m<0?ee:0)},!1,g%3?st:Ro),"tug")));x.tint=m<0?14430006:15986660}for(let m=0;m<jf.length;m++){let g=T1(c(u(o(Ze.x,Ze.z+2,0,0,x=>{let b=n();Xf(m,b,l);let w=Ye(l.angle),y=V(l.angle),E=l.mode===Ia?.018*V(b*15+m*2):0,R=l.mode===z2;x.x=Ze.x+w*l.radius+E,x.z=Ze.z+y*l.radius,x.y=l.y+(R?.32*qt(V(b*6.2+m)):0),x.heading=M1(-w,-y),x.tilt=0,x.clip=l.climbing||l.slide?$s:Jo,x.distance=l.climbing?50+l.y*1.5:l.moving?100+l.angle*2:0,x.pose=-1;let P=m===8&&l.now>=X0&&l.now<La;if(x.gesture=P||R||l.climbing&&l.y>.4?pe:l.mode===Ia||l.slide||l.mode===P1?Be:l.now>27&&l.now<67?ke:qe,x.weight=l.climbing?.55+.45*V(b*5):1,l.slide&&(x.tilt=.35*l.u),l.mode===qf){let S=1-fe(l.u,.68,1);x.tilt=1.42*S,x.y=.15*S,x.gesture=ke,x.weight=.6}else l.mode===qn&&l.now>0?x.lean=.05*V(b*2+m):x.lean=0;x.high=l.y},!1,st),"pole")));g.look.traitWord=g.look.traitWord&-16129|6144,g.tint=[14825535,16052454,14825535,16052454,14825535,14825535,16052454,16052454,14825535][m]}let d=o(9.4,-20.55,-ee/2,qe,(m,g)=>{m.lean=.08*V(g*1.9),m.heading=-ee/2+.5*V(g*.4)},!1,as);d.y=.97,d.tint=12918830;for(let[m,g]of[11.4,13,14.4].entries()){let x=o(g,-21.1-.4*(m%2),-ee/2,pe,(b,w)=>{let y=w*1.85*ee;b.lean=.24*V(y),b.y=.97+.14*qt(V(y)),b.heading=-ee/2+.7*V(y/4),b.weight=.6+.4*V(y/2)},!1,Ht);x.tint=[zt,Ne,3120731][m]}for(let[m,g,x,b]of[[24.2,-8.6,-ee/2,ke],[25.8,-8.7,-ee/2,At],[27.4,-8.5,-ee/2,Be]])o(m,g,x,b).tint=16052454;for(let[m,g,x,b]of[[$e.x-1.2,21.6,.5,"sack"],[mt.x-1.4,4.9,-.6,"clog"],[it.x+it.length+1.7,1.9,ee,"egg"],[Se.x,Se.z+2.3,ee/2,"tug"],[Ze.x-3.2,Ze.z+4.2,.9,"pole"]])o(m,g,x,qe,w=>{let y=_a(n())[b];w.gesture=y>.8?pe:qe},!1,st).tint=2385837;o(24.8,.2,-ee/2,Be,null,!1,U0),o(25.1,14,-2.8,pe,m=>{m.weight=.45},!1,U0);for(let[m,g,x,b]of[[23.6,2.9,ee/2,1],[24.7,3.1,ee/2,1],[25.7,3,1.9,0],[23.1,15.4,.4,1],[23.6,13.4,-.5,1],[22.6,14.4,0,0]])o(m,g,x,Be,(w,y)=>{w.lean=.05*V(y*1.6+m)},!1,b?Ht:st);for(let m=0;m<10;m++){let g=.3+m*ee/5,x=m%2?2.55:2.2,b=c(o(14.6+x*1.2*Ye(g),3.9+x*.86*V(g),M1(-Ye(g),-V(g)),m%3?Qs:ke,null,!1,m%5===4?ns:st));b.pose=rr,b.phi=.13*m,b.weight=1,b.tint=[14242426,3116931,14918970,8017576,12927023][m%5]}for(let m=0;m<6;m++){let g=o(0,24.6,0,m%2?pe:0,x=>{let b=n(),w=b*.27-m*.24+.04*V(b*.9+m*2),y=11.5,E=.95,R=-6;x.x=R+y*Ye(w),x.z=25.5+E*V(w),x.heading=M1(-y*V(w),E*Ye(w)),x.clip=ho,x.distance=200+w*8.2},!1,Ht);g.tint=[Ne,nt,zt,4168414,Ne,Yn][m]}for(let m=0;m<8;m++){let g=m%2?1:-1;o(-20,-20,0,m%3?0:ke,x=>{let b=n(),w=14.5,y=Ba(b*.92,m*w/4,w)/w,E=g>0?1-y:y;x.x=Co(-25.4,Jr[0],fe(E,0,.7))+.55*g,x.z=Co(-13,-26.4,E);let R=E<.7?6*(E/.7)*(1-E/.7)/.7*(Jr[0]+25.4):0;x.heading=M1(-g*R,g*13.4),x.distance=100+b*.92,x.size=zo(Rs(y,1-y)*14,.001,1)},!1,m%4===2?Ht:st)}let p=[],h=(m,g,x,b,w,y)=>{let E=y&&w%3===0,R=o(m,g,x+.5*(B(w,77)-.5)*!E,E?Be:ke,P=>{let S=n(),A=_a(S)[b],T=B(w,62),M=A>.7,H=A>.35+.3*T;E||(P.gesture=H?w%5===4&&!M?At:pe:w%4===1?At:ke),P.weight=E?1:H?.55+.45*V(S*3+w):.8,P.lean=.05*V(S*1.6+w*1.3)+(H?.07*V(S*4.4+w):0),P.y=M&&!E&&w%3?.2*A*Nt(0,V(S*5.6+T*6)):0},!1,y?Ht:w%11===3?ns:st);R.name=b,E&&p.push([m,g,x,R.scale])},v=0;for(let m=0;m<19;m++){let g=-18.6+m*1.72+.5*(B(m,51)-.5);qt(g-12.4)>1.2&&h(g,12.3+.3*B(m,52),m%2?-ee/2:ee/2,m%2?"sack":g<5?"clog":"sack",v++,m%3!==1)}for(let m=0;m<20;m++){let g=-19+m*1.75+.6*(B(m,53)-.5);h(g,22.4+.7*B(m,54),ee/2,"sack",v++,m%4===2)}for(let m=0;m<7;m++)h(15.6+.7*B(m,55),14.2+m*1.15,ee,"sack",v++,m%2===0);for(let m=0;m<5;m++)h(6.4+.7*B(m,56),6.6+m*1.1,ee,"clog",v++,m%2===1);for(let m=0;m<9;m++)h(-20.4+m*1.75+.5*B(m,57),-1.9-.5*B(m,58),-ee/2,"egg",v++,m%2===0);for(let m=0;m<10;m++){let g=-22.8+m*1.75;qt(g-Se.x)>1&&h(g+.4*B(m,59),-6.4+.5*B(m,60),ee/2,"tug",v++,m%3===0)}for(let m=0;m<9;m++)h(-23+m*1.85+.4*B(m,63),-13.6-.8*B(m,64),-ee/2,"tug",v++,m%4===0);for(let m=0;m<27;m++){let g=-1.05+m*.232+.06*B(m,65),x=5+.75*(m%2)+.3*B(m,66),b=Ze.x+x*Ye(g),w=Ze.z+x*V(g);b>10.6&&qt(w-ht.z)<1.9||w<-17.6||h(b,w,M1(-Ye(g),-V(g)),"pole",v++,m%3===0)}for(let m=0;m<8;m++)h(11.9+m*1.05+.3*B(m,67),-5.2+.5*B(m,68),ee/2,"cracker",v++,m%2===0);for(let m=0;m<8;m++)h(5+m*1.45+.4*B(m,71),-15.6-.35*(m%3)-.4*B(m,72),m%3?ee/2:-ee/2,"pole",v++,m%3!==1);for(let m=0;m<11;m++)h(-19.6+m*1.75+.5*B(m,73),23.7+.3*B(m,74),ee/2,"sack",v++,m%3===0);for(let m=0;m<5;m++)h(17.2+.5*B(m,75),13.8+m*1.4,ee,"sack",v++,m%3===0);for(let m=0;m<5;m++)h(-25+.6*B(m,76),-13+m*1.4,0,"tug",v++,m%2===0);for(let[m,[g,x,b,w]]of p.entries()){let y=g+.42*w*Ye(b)+.19*w*V(b),E=x-.42*w*V(b)+.19*w*Ye(b),R=1.12*w;e.beam(o0,[y,R-.12,E],[y,R+.72,E],.014),U2(a,y,R+.7,E,.46,.3,b+.8+m%3*.3,m*1.1,4)}s.cloth=a.finish(),s.sign=r,s.watching=v}function ed(e,o,t){let n=Qf.get(e),s=new fo,a=()=>e.elapsed??0;for(let Y of n.posed)Y.index=t.indexOf(Y);let r=o.getObjectByName("Pejalan kaki"),i=o.getObjectByName("pedContactShadows"),u=r.geometry.attributes.aAnim0,c=r.geometry,f=cr();for(let Y of["aAnim0","aAnim1","aMeta"])f.setAttribute(Y,c.attributes[Y]);let l=D4(),d=U4(),p=n.sign.finish(d),h=Es(td(),new We({vertexColors:!0,side:lt}),$e.count,"Karung"),v=Es(As([[new xt(2.25,.055,.15).translate(-.05,.028,0),16777215],...[-.78,-.04,.7].map(Y=>[new xt(.13,.05,.17).translate(Y+.03,.1,0),3354926])]),new We({vertexColors:!0}),mt.count*2,"Bakiak"),m=new _e;for(let Y=0;Y<v.count;Y++)v.setColorAt(Y,m.setHex([14698314,4952022,15776581][Y>>1]));let g=Es(As([[new x0(.13,.05,5,12),16773336],[new x0(.055,.04,5,8).translate(.02,0,.01),16769988],[new x0(.2,.03,5,14),16767424]]),new We({vertexColors:!0}),ht.count,"Kerupuk"),x=Es(new Ce(.011,.011,1,4).translate(0,-.5,0),Uf(16777215),ht.count,"Tali kerupuk"),b=Es(As([[new xt(.22,.018,.03).translate(.11,0,0),14673384],[new Yo(.055,8,5).scale(1.2,.45,1).translate(.26,.005,0),14673384]]),new We({vertexColors:!0}),it.count,"Sendok"),w=Es(new Yo(.05,8,6),Uf(16777215),it.count,"Kelereng");for(let Y=0;Y<it.count;Y++)w.setColorAt(Y,m.setHex([3112912,Ne,3120731,zt,9060256][Y]));let y=Se.first+(Se.team-1)*Se.gap+.5,E=new wn([[-y-1.7,.05],[-y-1.1,.12],[-y-.4,Se.hold-.25],[-y+.3,Se.hold],[-3,Se.hold],[0,Se.hold-.03],[3,Se.hold],[y-.3,Se.hold],[y+.4,Se.hold-.25],[y+1.1,.12],[y+1.7,.05]].map(([Y,Ee])=>new ne(Y,Ee,0)),!1,"catmullrom",.2),R=new Va(E,72,.042,6),P=[[new Ce(.075,.075,.34,8).rotateZ(ee/2).translate(0,Se.hold-.03,0),Ne],[new Ve(.2,.55).translate(0,Se.hold-.3,.02),Ne],[new Ve(.2,.55).rotateY(ee).translate(0,Se.hold-.3,-.02),Ne]],S=new He(As([[R,15126426],...P]),new We({vertexColors:!0}));S.name="Tambang";let A=new He(od(),new We({vertexColors:!0}));A.name="Hadiah utama";let T=new He(As([[new Ce(.018,.018,1,5).translate(0,.5,0),o0],[new xt(.72,.24,.015).translate(.37,.85,0),Ne],[new xt(.72,.24,.015).translate(.37,.61,0),nt]]),new We({vertexColors:!0}));T.name="Bendera puncak";let M=Z4(),H=$4(),z=J4();s.add(l,n.cloth,p,h,v,g,x,b,w,S,A,T,M.mesh,H.mesh,z),d||(p.visible=!1);let _=[h,v,g,x,b,w,S,A,T],C=new Ft,k=new Ft,F=new Fo,O=new ne,Z=new ne,W=new ne,G=new ne,xe=new Fo,K=new ne(0,1,0);function j(Y){return F.setFromAxisAngle(K,Y.heading),Y.tilt&&(O.set(V(Y.toward),0,Ye(Y.toward)),F.multiply(xe.setFromAxisAngle(O,Y.tilt))),C.compose(Z.set(Y.x,Y.y,Y.z),F,G.set(1,1,1))}let ie=(Y,Ee,ce,ze,Le,wt=1,Et=wt,be=wt,Ke=0,h0=0)=>{F.setFromAxisAngle(K,h0),Ke&&F.multiply(xe.setFromAxisAngle(W.set(0,0,1),Ke)),Y.setMatrixAt(Ee,C.compose(Z.set(ce,ze,Le),F,G.set(wt,Et,be)))},q=0,N=(Y,Ee,ce,ze,Le)=>{q>=Qr||Le<.02||(H.pos.setXYZ(q,Y,Ee,ce),H.look.setXY(q,ze,Le),q++)},U={};function $(Y,Ee,ce,ze,Le){M.uBurst.value[Y].set(Ee,ce,ze,Le>=0&&Le<6?Le:-1)}let Q=(Y,Ee)=>Ee-go[Y].time;function je(Y,Ee){let ce=a();_a(ce),q=0,r.count=i.count=Ee?t.length-(n.watching>>1):t.length;for(let J of n.posed){let re=J.index;if(J.tilt&&(j(J).scale(G.set(J.look.scaleX,J.scale,J.look.scaleZ).multiplyScalar(J.size)),r.setMatrixAt(re,C)),J.pose>=0&&u.setXYZW(re,J.pose,(ce*.2+J.phi)%1,0,0),J.y>.01||qt(J.tilt)>.7){let Ue=zo(qt(J.tilt),0,1.4)/1.4,_t=.8*Ue*-Math.sign(J.tilt||1),tt=J.heading+J.toward,Pt=1/(1+.35*J.y);i.setMatrixAt(re,C.makeRotationY(tt).scale(G.set((1.24+.9*Ue)*Pt,1,.89*Pt)).setPosition(J.x+_t*Ye(tt),.015,J.z-_t*V(tt)))}}for(let J=0;J<$e.count;J++){let re=n.sack[J],Ue=re.off;j(re),k.makeScale(1-.12*Ue,1-.66*Ue,1-.45*Ue).setPosition(.4*Ue,.86*fe(Ue,0,1),0),h.setMatrixAt(J,C.multiply(k));let _t=Mt.sack(ce);if(re.fallen>.1&&re.fallen<.95)for(let tt=0;tt<4;tt++)N(re.x+.4*tt,.25,re.z+.3*V(tt*2.3),.9+re.fallen,.55*V(re.fallen*ee));else _t>1&&!re.off&&re.y<.05&&!re.fallen&&_t<20&&N(re.x-.25,.12,re.z+.15,.8,.38)}for(let J=0;J<mt.count;J++){let re=n.clog[J*3+1],Ue=re.off,_t=mt.z+J*mt.gap,tt=re.heading;for(let Pt=0;Pt<2;Pt++){let aa=re.run,xn=mt.x+Wf(aa,Pt),vn=Pt?.095:-.095;if(Ue<.001)ie(v,J*2+Pt,xn,k4(aa,Pt),_t+vn);else{let a0=re.x,J0=Ye(tt),Da=V(tt);ie(v,J*2+Pt,Co(xn,a0,fe(Ue,0,.8)),.95*fe(Ue,0,1),_t+Co(vn,(Pt?.5:-.5)*J0,fe(Ue,0,.8)),1,1,1,0,tt*Ue)}}}for(let J=0;J<ht.count;J++){let re=n.cracker[J],Ue=2.86,_t=re.left>0?.05*Nt(0,V(ce*4.3+J*2)):0,tt=re.sway*(re.left?.5:1),Pt=1.13+_t;ie(x,J,ht.x+J*ht.gap,Ue,ht.z+.42,1,Pt,1,tt),ie(g,J,ht.x+J*ht.gap+V(tt)*(Pt+.2),Ue-Ye(tt)*(Pt+.2),ht.z+.42,Nt(.001,.45+.55*re.left)*(re.left>0?1:.001),void 0,void 0,tt+(1-re.left)*2)}for(let J=0;J<it.count;J++){let re=n.egg[J],Ue=Ye(re.heading),_t=V(re.heading),tt=re.scale,Pt=re.x+.1*Ue,aa=re.z-.1*_t,xn=re.drop>.55&&re.drop<2.5,vn=re.y+(xn?1:1.575)*tt;ie(b,J,Pt+(xn?.12:0),vn,aa,re.carry?1:.001,void 0,void 0,.06*V(ce*5+J),re.heading);let a0=re.drop,J0=.26,Da=zo(a0/.45,0,1),F1=.9*fe(a0,.1,1.2),L=fe(a0,2.3,2.7),I=a0>0?Co(Nt(.05,(1-Da*Da)*1.6*tt+.16*qt(V(Nt(0,a0-.45)*7))*Math.exp(-3*Nt(0,a0-.45))),vn+.06,L):vn+.055+.012*V(ce*9+J);ie(w,J,Pt+J0*Ue+F1*(1-L)*Ue,I,aa-J0*_t+.2*F1*(1-L),re.carry?1:.001)}let ze=Mt.tug(ce),Le=O2(ce),wt=fe(ze,1.2,2.6)*(1-fe(ze,34.3,34.9));if(S.position.set(Se.x+Le,.045*(1-wt),Se.z),S.scale.y=Nt(.02,wt*(1+.012*V(ce*9))),wt>.9)for(let J=0;J<(Ee?6:12);J++){let re=(ce*.8+J*.37)%1,Ue=J%2?1:-1,_t=(J*5+Jt(ce*.8+J*.37)*3)%Se.team;N(Se.x+Le+Ue*(Se.first+_t*Se.gap-.5*re),.12+.35*re,Se.z+.35*V(J*3),.7+1.1*re,.42*V(re*ee)*fe(ze,3,5))}if(ze>34&&ze<37)for(let J=0;J<8;J++){let re=(ze-34)/3;N(Se.x+(J%2?1:-1)*(1.6+Jt(J/2)*1.6)+Le,.2+.7*re,Se.z+.5*V(J*2),1.3+1.6*re,.6*(1-re))}let Et=Mt.pole(ce),be=fe(Et,X0+3,La-3)-fe(Et,134,147),Ke=Vf[0]+ee-.3,h0=1.17+1.05*fe(be,.55,1),to=Co(Ze.ring-1.45,.4,be);A.position.set(Ze.x+h0*Ye(Ke),to+.02*V(ce*2)*(1-be),Ze.z+h0*V(Ke)),A.rotation.set(0,.5+.25*V(ce*.8)*(1-be),.05*V(ce*1.7)*(1-be));let Bt=n.pole[8],na=fe(Et,X0-.4,X0)-fe(Et,131,138),mn=Bt.heading,zs=Bt.x+.2*Ye(mn)+.27*V(mn),Ga=Bt.y+1.84,_1=Bt.z-.2*V(mn)+.27*Ye(mn);T.position.set(Co(Ze.x,zs,na),Co(Ze.top-.05,Ga,na),Co(Ze.z,_1,na)),T.rotation.set(0,.5+.25*V(ce*3.1),na*.32*V(ce*6.5)),T.scale.setScalar(1+.35*(1-na));for(let{slip:J}of ei)if(J){let re=Et-J-.7;if(re>0&&re<2.6)for(let Ue=0;Ue<14;Ue++){let _t=Ue*2.4,tt=1+re*(.7+.35*(Ue%3));N(Ze.x+tt*Ye(_t),.25+.5*re*(.4+.3*(Ue%2)),Ze.z+tt*V(_t),1.4+1.3*re,.62*(1-re/2.6))}}for(let J=q;J<Qr;J++)H.look.setXY(J,0,0);H.pos.needsUpdate=H.look.needsUpdate=!0,$(0,Ze.x,Ze.ring+.9,Ze.z,Et-X0),$(5,Ze.x,1.6,Ze.z+1.5,Et-La-3),$(1,$e.x+$e.hop*$e.hops,1.8,$e.z+go.sack.best*$e.gap,Q("sack",Mt.sack(ce))),$(2,mt.x+mt.cycles*Ho,1.8,mt.z+go.clog.best*mt.gap,Q("clog",Mt.clog(ce)));let I0=Q("egg",Mt.egg(ce));I0>=0&&I0<6?$(3,it.x+it.length,1.3,it.z+go.egg.best*it.gap,I0):$(3,ht.x+go.cracker.best*ht.gap,1.9,ht.z,Q("cracker",Mt.cracker(ce))),$(4,Se.x+(k0(ce,"tug")%2?1:-1)*6.5,1.9,Se.z,ze-34.6);for(let J of[h,v,g,x,b,w])J.instanceMatrix.needsUpdate=!0}return{group:s,update:je,cue:nd(e),hear:1e3,stage(Y,{night:Ee,eco:ce,height:ze}){r.geometry=ce||ze>45?f:c,z.visible=Ee>.02,z.material.color.setScalar(Ee),p.material.emissiveIntensity=.12+.6*Ee;for(let Le of _)Le.material.color.setScalar(1+2.4*Ee);H.mesh.visible=!ce||Ee<.5},glow:Y=>1+2.6*Y}}function td(){let o=[[.02,.25,.2],[.05,.36,.24],[.2,.37,.27],[.38,.33,.27],[.55,.31,.27],[.72,.28,.25],[.83,.24,.22],[.88,.28,.26],[.95,.31,.29]],t=[],n=[],s=[],a=new _e;o.forEach(([i,u,c],f)=>{for(let l=0;l<=22;l++){let d=l/22*2*ee,p=(f>4?.022:.012)*V(d*7+f*.5)+.012*V(d*3+f*1.7),h=qt(V(d))>.62;if(t.push((u*.84+p)*Ye(d),i+(f===8?.025*V(d*5):0),(c*1.06+p)*V(d)),a.setHex(h&&(f===3||f===4)?11032394:f===6?9267772:13082727).multiplyScalar(.93+4*p),n.push(a.r,a.g,a.b),f&&l<22){let v=(f-1)*23+l,m=v+22+1;s.push(v,m,v+1,m,m+1,v+1)}}});let r=new Ae;return r.setAttribute("position",new te(t,3)),r.setAttribute("color",new te(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function od(){let e=[],o={shape(t,n,s,a,r,i,u,c,f=0){e.push([t.clone().applyMatrix4(new Ft().makeRotationY(f).scale(new ne(i,u,c)).setPosition(s,a,r)),n])}};return o.box=(t,n,s,a,r,i,u)=>o.shape(Df,t,n,s,a,r,i,u),o.beam=(t,n,s,a)=>{let r=new ne(...n),i=new ne(...s).sub(r),u=i.length();e.push([new Ce(a,a,u,5).applyQuaternion(new Fo().setFromUnitVectors(new ne(0,1,0),i.clone().normalize())).translate(r.x+i.x/2,r.y+i.y/2,r.z+i.z/2),t])},k2(o,0,0,0,Ne),$f(o,.1,-.12,.42,pn),o.beam(15196368,[-.2,.45,0],[0,1.2,0],.012),o.beam(15196368,[.34,.55,0],[0,1.2,0],.012),As(e)}var u0=2.08;function e3(e,o){let t=[],n=(r,i,u,c)=>{let f=Jt((o+i-c)/u),l=f*u+c-i;l>e&&l<=o&&t.push([l,r])};n("peluit",Gt.sack,d0,1),n("peluit",Gt.clog,d0,1),n("peluit",Gt.egg,d0,1),n("peluit",Gt.cracker,d0,1),n("peluit",Gt.tug,Ts,2.6);for(let r of["sack","clog","egg"])n("sorak",Gt[r],d0,F2(r,o).time);let s=k0(o,"cracker"),a=99;for(let r=0;r<ht.count;r++)a=Rs(a,1+N2(r,s));n("sorak",Gt.cracker,d0,a),n("sorak",Gt.tug,Ts,34.2);for(let r=0;r<8;r++)n("tarik",Gt.tug,Ts,4+r*3.8);for(let{slip:r}of ei)r&&n("yah",Gt.pole,Xn,r+.1);n("menang",Gt.pole,Xn,X0),n("sorak",Gt.pole,Xn,X0+4.5),n("sorak",Gt.pole,Xn,La+3),n("mars1",-.4,u0*12,0),n("mars2",-.4,u0*12,u0*2),n("mars1",-.4,u0*12,u0*4),n("mars3",-.4,u0*12,u0*6);for(let r=8;r<12;r+=2)n("tambur",-.4,u0*12,u0*r);return t.sort((r,i)=>r[0]-i[0])}function nd(e){let o=0,t=[];return()=>{let n=e.elapsed??0;if((n<o||n-o>2)&&(t.length=0,o=n<o?0:n-.05),n>o){for(let s of e3(o,n))t.push(s);o=n}for(;t.length;){let[s,a]=t.shift();if(n-s<1)return a}}}var G2=({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f=0)=>{let l=e.createBufferSource(),d=e.createBiquadFilter(),p=e.createGain(),h=e.createStereoPanner();l.buffer=t,d.type=r,d.frequency.value=i,d.Q.value=u,p.gain.setValueAtTime(c,s),p.gain.exponentialRampToValueAtTime(6e-4,s+a),h.pan.value=f,l.connect(d).connect(p).connect(h).connect(o),l.start(s,n(0,3)),l.stop(s+a+.02)};function qr(e,o,t,n,s,a,r,i){let{ctx:u,bus:c,horn:f,note:l,random:d}=e,p=u.createGain();for(let[h,v,m]of[[720,2.4,1],[1180,3.6,.7],[2600,5,.22]]){let g=u.createBiquadFilter(),x=u.createGain();g.type="bandpass",g.frequency.value=h,g.Q.value=v,x.gain.value=m,p.connect(g).connect(x).connect(c)}for(let h=0;h<t;h++){let v=h%3?d(260,430):d(140,200),m=d(n,s),g=d(-.8,.8);l(p,f,o+d(0,i),m,a.map(x=>v*x),r,g,g,.16)}}var Gf=(e,o,t,n,s)=>{for(let a=0;a<t;a++)G2(e,o+e.random(0,n),.07,"bandpass",e.random(1e3,1900),1.3,s,e.random(-.8,.8))},Yr=(e,o,t)=>{G2(e,o,.12,"highpass",1900,.7,.1*t,.15),e.note(e.bus,"sine",o,.08,[230,150],.09*t,.15,.15,.02)},Xr=(e,o,t)=>e.note(e.bus,"sine",o,.32,[112,62,48],.26*t,-.1,-.1,.02),B2=[0,2,4,5,7,9,11,12,14,16];function P2(e,o,t,n){let s=e.ctx.currentTime+.03,a=u0/4,r=o*1.3,i=u=>233.08*2**(B2[u]/12);t.forEach(([u,c,f])=>{e.note(e.bus,e.horn,s+u*a,c*a*.88,[i(f)*.985,i(f),i(f)],.05*r,.2,.2,.09),e.note(e.bus,e.horn,s+u*a,c*a*.8,[i(f)*.75,i(f)*.75],.017*r,-.2,-.2,.1)}),n.forEach((u,c)=>e.note(e.bus,e.horn,s+c*a,a*.6,[i(u)/4,i(u)/4],.09*r,-.15,-.15,.06));for(let u=0;u<8;u++)u%2===0?Xr(e,s+u*a,.55*r):Yr(e,s+u*a,.7*r)}var ad={peluit(e,o){let t=e.ctx.currentTime+.02,n=o*1.2;for(let[s,a]of[[0,.16],[.24,.62]])for(let r=0;r<a/.045;r++)e.note(e.bus,"sine",t+s+r*.045,.05,[2780+140*(r%2),2920-140*(r%2)],.05*n,.1,.1,.1)},sorak(e,o){let t=e.ctx.currentTime+.02;qr(e,t,15,.8,1.6,[.85,1.22,1.32,1.05],.06*o*1.5,.5),Gf(e,t+.3,30,2.2,.1*o)},yah(e,o){let t=e.ctx.currentTime+.02;qr(e,t,13,.9,1.4,[1.3,1.2,.92,.66],.06*o*1.5,.25),G2(e,t+.5,.5,"lowpass",300,.8,.4*o)},tarik(e,o){let t=e.ctx.currentTime+.02;for(let n=0;n<3;n++)qr(e,t+n*.95,6,.32,.42,[.95,1.18,.9],.055*o*1.4,.04),Xr(e,t+n*.95,o),Xr(e,t+n*.95+.24,o*.5)},menang(e,o){let t=e.ctx.currentTime+.02;qr(e,t,20,1.2,2.4,[.8,1.25,1.4,1.3,1],.06*o*1.6,.7),Gf(e,t+.4,46,3.4,.11*o);for(let n=0;n<14;n++)Yr(e,t+n*.085,o*(.3+.05*n));[[1.25,.3,4],[1.6,.3,6],[1.95,1.2,7]].forEach(([n,s,a])=>{for(let r of[1,1.26,1.5])e.note(e.bus,e.horn,t+n,s,[233*2**(B2[a]/12)*r*.99,233*2**(B2[a]/12)*r],.035*o*1.3,.1,.1,.06)})},tambur(e,o){let t=e.ctx.currentTime+.03,n=u0/8;for(let s=0;s<16;s++)s%4===0&&Xr(e,t+s*n,.6*o),"x.xxx.xxx.xxxxxx"[s]==="x"&&Yr(e,t+s*n,o*(s%4===0?.8:.45));for(let s=0;s<4;s++)Yr(e,t+(14+s*.5)*n,o*.5)},mars1:(e,o)=>P2(e,o,[[0,.75,4],[.75,.25,2],[1,1,0],[2,.5,2],[2.5,.5,3],[3,1,4],[4,.75,5],[4.75,.25,4],[5,1,3],[6,1.8,1]],[0,4,0,4,3,3,4,4]),mars2:(e,o)=>P2(e,o,[[0,.75,1],[.75,.25,2],[1,1,3],[2,.5,5],[2.5,.5,4],[3,1,3],[4,.5,2],[4.5,.5,4],[5,1,1],[6,1.8,0]],[4,1,4,1,0,4,0,0]),mars3:(e,o)=>P2(e,o,[[0,1.5,7],[1.5,.5,6],[2,1,5],[3,1,3],[4,.5,4],[4.5,.5,5],[5,.5,4],[5.5,.5,1],[6,1.8,0]],[3,3,0,0,4,4,0,0])};var Kd={};Bs(Kd,{ACTS:()=>Cs,BAR:()=>Oa,BEAT:()=>F0,CONFETTI:()=>r3,FLAMES:()=>a3,HEADS:()=>Na,LASERS:()=>C1,LOOP:()=>B1,PUFFS:()=>s3,SHELLS:()=>oc,actAt:()=>ai,audience:()=>f3,beam:()=>u3,curve:()=>c3,draw:()=>bd,filled:()=>v3,levels:()=>si,live:()=>Ud,onStage:()=>ud,place:()=>rd,playBar:()=>b3,singer:()=>tc,sounds:()=>y3});var ec=1.8,rd=[2772.5,-6199.5,ec,-1.32,200,150,60,20,35,"Jakarta International Stadium",{reach:330,far:4200,detail:760,view:[2774,-6232,128,11,42,11],portrait:[2773,-6231,108,6,47,8],start:20}],me=Math.PI,oa=2*me,{sin:co,cos:B0,abs:Rt,min:D2,max:bo,floor:Yt,hypot:$0,exp:id}=Math,yt=at.smoothstep,ea=at.clamp,k1=at.lerp,K2=(e,o)=>(e%o+o)%o,F0=.5,Oa=2,B1=144,Cs=[["hitungan",0],["pembukaan",10],["cepat",26],["pelan",58],["menanjak",98],["klimaks",106],["gelap",138]],ai=e=>{let o=Cs.length-1;for(;Cs[o][1]>e;)o--;return o},t3=(e,o,t)=>Array.from({length:Yt((o-e)/t)+1},(n,s)=>e+s*t),a3=[10,12,14,18,22,...t3(26,54,4),...t3(106,136,2)],s3=[10,26,42,106,114,122,130],r3=[10,106,122];function W2(e,o){let t=99;for(let n of e)n<=o&&(t=o-n);return t}var Qt=(e,o,t,n,s)=>yt(e,o,t)*(1-yt(e,n,s)),i3=[[16757575,16726831],[1628415,16723870],[10116095,4587440],[16742954,1493440],[16727972,4156415],[2776304,16754784],[6964720,16748464],[14674431,5211903],[16725288,16761407],[16765018,16732064],[16722731,16777215]].map(e=>e.map(o=>new _e(o))),cd=e=>e<10?7:e<26?0:e<58?1+Yt((e-26)/8)%4:e<98?5+Yt((e-58)/16)%2:e<106?7:e<138?[8,9,4,10][Yt((e-106)/8)]:7;function si(e,o={}){let t=e/F0,n=t%1,s=id(-3.2*n);o.beat=t,o.kick=s,o.act=ai(e),o.jump=bo(.9*Qt(e,10,10.6,24,26.5),Qt(e,26,27,56.5,59),.35*Qt(e,99,104,105.3,105.8),1.1*Qt(e,106,106.5,136.5,138.6)),o.sway=Qt(e,59,64,97,100),o.phone=bo(.3*(1-yt(e,9.4,10)),.3*yt(e,139,143.5),Qt(e,62,74,97,101)),o.stick=bo(.25*(1-yt(e,9.4,10)),.25*yt(e,139,143.5),Qt(e,10,10.4,58,62),.07*Qt(e,60,66,97,99),Qt(e,99,105,105.4,105.9),Qt(e,106,106.2,137,139));let a=bo(Qt(e,10,10.15,56.5,59),.34*Qt(e,57,61,98,99),.55*Qt(e,98,99,104.8,105.4),1.1*Qt(e,106,106.15,136.6,138.4));return o.level=a*(o.sway>.5?.92+.08*s:.72+.28*s),o.laser=bo(Qt(e,30,30.4,57,58),.6*Qt(e,99,101,104.8,105.3),Qt(e,110,110.3,136,138)),o.spark=Qt(e,106,106.3,136,138),o}var ld=66;function c3(e,o){let t=Rt(co(e)),n=Rt(B0(e)),s=o*n<=41*t?o/t:41*n+Math.sqrt(o*o-1681*t*t);return[co(e)*s,B0(e)*s]}var ni=(e,o)=>[co(e)*o,B0(e)*(11+o)],Q2=(e,o)=>{let t=c3(e,50),n=ni(e,132);return[k1(t[0],n[0],o),k1(t[1],n[1],o)]},fd=(e,o,t)=>$0(e,bo(0,Rt(o)-41))<t,ge=2.5,hn=.12,kt=-43,H1=-66,ta=2.2,Oe=[0,-8,6.2],ud=(e,o)=>Rt(e)<26&&o>H1&&o<kt||Rt(e)<ta&&o>=kt&&o<Oe[1]||$0(e-Oe[0],o-Oe[1])<Oe[2],dd=(e,o)=>o<kt+5.2||Rt(e)<ta+1.5&&o<Oe[1]||$0(e-Oe[0],o-Oe[1])<Oe[2]+1.6||Rt(e)<7.4&&o>20.4&&o<32||Rt(e)<7&&Rt(o-52.5)<4||l3.some(([t,n])=>bo(Rt(e-t),Rt(o-n))<2.4)||Rt(Rt(e)-19)<.9||Rt(o-15.5)<1,l3=[[-27,8],[27,8],[-27,40],[27,40]];function f3(){let e=[],o=0;for(let s=0;s<131;s++)for(let a=0;a<94;a++){o++;let r=-38+s*.94+.5*(B(o,1)-.5),i=(a-46.5)*.94+.5*(B(o,2)-.5);!fd(i,r,44.4)||dd(i,r)||B(o,3)>1.1-.34*yt(r,-10,75)||e.push([i,0,r])}let t=e.length;for(let s=0;s<30;s++)if(!(s===10||s===20))for(let a=B(s,7)*.01;a<oa;){let r=.25+.5*B(o,4),[i,u]=Q2(a,(s+r)/30),[c,f]=Q2(a+.001,(s+r)/30),l=$0(c-i,f-u)/.001;o++,Yt(a/oa*128)%8&&Rt(a-me)>.24&&B(o,5)<.93&&e.push([i,2+(ld-7)*s/30+1.967*.38*r,u]),a+=(1.18+.3*B(o,6))/l}let n=(s,a)=>e.slice(s,a).map((r,i)=>[B(i+s,8),r]).sort((r,i)=>r[0]-i[0]).map(r=>r[1]);return{floor:n(0,t),stands:n(t)}}function tc(e,o={}){let t=ea((e-34)/20,0,1)-ea((e-99)/20,0,1);return o.moving=t>0&&t<1,o.back=e>=99,o.z=-46.2+38.2*t,o.x=2.2*co(e*me/8)*(1-yt(e,30,33.8)+yt(e,119.2,123)),o.walked=(ea((e-34)/20,0,1)+ea((e-99)/20,0,1))*38.2,o}var Na=48,C1=24,j2={},Tt=(e,o,t=0)=>co(oa*e/o+t);function u3(e,o,t,n,s){if(s.tone=e%2,s.width=.055,e<16){let r=(e-7.5)/7.5,i=1-n.sway;s.x=r*24,s.y=25,s.z=-61,s.length=125,s.dx=r*(.14+.26*Tt(o,16))+.2*i*Tt(o,4,e*.42)+.12*Tt(o,8,e*.8),s.dy=1,s.dz=.72+.14*Tt(o,8,e*.3)+.07*i*Tt(o,4,e*me);let u=o<10?.4*yt(o*1.7,e,e+1)*(1-yt(o,9.5,9.9)):0;s.level=bo(u,n.level*(n.sway>.5?.8:.55+.45*Rt(Tt(o,4,e*me/4))))}else if(e<26){let r=e-16,i=r%2?1:-1,u=Yt(r/2);s.x=i*(5+5*u),s.y=22.5,s.z=-44.5;let c=i*(6+6.5*u)+9*Tt(o,8,r*1.3),f=-14+u*9+15*Tt(o,16,r*2.1)+4*Tt(o,4,r);s.dx=c-s.x,s.dy=1.4-s.y,s.dz=f-s.z,s.length=$0(s.dx,s.dy,s.dz),s.width=.085,s.level=n.level*(1-.75*n.sway)}else if(e<34){let r=e-26,i=r%2?1:-1,u=Yt(r/2);s.x=i*66,s.y=(70.7-ec)*t,s.z=-78+u*52,s.length=250,s.width=.04,s.dx=i*(.3+.28*Tt(o,16,u*.9))*(1-.8*n.sway),s.dy=1,s.dz=.45*Tt(o,12,u*1.3+i*.4)*(1-.7*n.sway)+(u-1.5)*.16,s.level=.85*n.level}else if(e<46){let r=((e-34)/11-.5)*2.15;s.x=9*co(r),s.y=16+9*B0(r),s.z=-67.5,s.length=48,s.width=.05,s.dx=co(r+.1*Tt(o,8,e)),s.dy=B0(r)+.12,s.dz=.1,s.level=1.15*n.level*(.5+.5*(n.sway>.5?.8:Rt(Tt(o,4,Rt(e-39.5)*.5))))}else if(e<48)tc(o,j2),s.x=e===46?-26:26,s.y=21,s.z=-42,s.dx=j2.x-s.x,s.dy=ge+1-s.y,s.dz=j2.z-s.z,s.length=1.5*$0(s.dx,s.dy,s.dz),s.width=.03,s.tone=2,s.level=.42*yt(o,10,10.3)*(1-yt(o,137,139));else{let r=e-48,i=r<12?-1:1,u=r%12,c=(u/11-.5)*1.25+.25*i*Tt(o,8),f=.2+.17*Tt(o,4,i)+.05*Tt(o,16,u);s.x=i*25,s.y=21,s.z=-57,s.length=112,s.width=0,s.dx=co(c-i*.16)*B0(f),s.dy=co(f),s.dz=B0(c-i*.16)*B0(f),s.tone=i>0?1:0,s.level=.8*n.laser*(Yt(o/F0/2+u)%3?1:.35)}let a=$0(s.dx,s.dy,s.dz);return s.dx/=a,s.dy/=a,s.dz/=a,s}var oc=[[10,-60,150,-40],[10.4,60,150,-40],[11,0,175,-60]].map((e,o)=>[...e,30,o]);for(let e=0;e<22;e++)oc.push([108+e*1.32,(B(e,31)-.5)*190,128+58*B(e,32),-50+(B(e,33)-.5)*90,27+18*B(e,34),e]);var V2=new Ce(.5,.5,1,40),Qn=new Ce(.5,.5,1,12),d3=Qn.clone().rotateX(me/2),Oh=new Kt(.5,1,10),p3=new Kt(.7071,1,4).rotateY(me/4),ri=new Wt(.5,1),Uh=new xt,eo=1777188,qo=5857900,n0=10134701,_0=15921642,ti=15627317,Jn=13187634,q2=1342854,Hs=15773756,pd=12169892,Ps=2303534,z1=(()=>{let e=[];for(let o=0;o<=26;o++){let t=o/26;e.push([9.6*(t<.12?.62+.38*yt(t,0,.12):Math.pow(bo(0,1-Math.pow((t-.12)/.88,1.55)),.86)),27*t])}return e})();function h3(e=0){let o=new W1;o.moveTo(-z1[0][0]-e,-e);for(let[t,n]of z1)o.lineTo(-t-e*(n<26),n+(n>26?e*1.6:0));for(let[t,n]of[...z1].reverse())o.lineTo(t+e*(n<26),n+(n>26?e*1.6:0));return o.lineTo(z1[0][0]+e,-e),o}var nc=[];for(let e of[-1,1])for(let o=0;o<4;o++)nc.push([e*(11.8+3.65*o),4.2,3.4,15-2.3*o]);var p0=[34.5,5,-55.5,13,9.6];function Zn(e,o,t,n=.55){let s=bo(2,Math.round($0(t[0]-o[0],t[1]-o[1],t[2]-o[2])/2.4)),a=Rt(t[1]-o[1])>1,r=(u,c,f)=>a?[u[0]+c*n,u[1],u[2]+f*n]:[u[0],u[1]+c*n,u[2]+f*n];for(let u of[-1,1])for(let c of[-1,1])e.beam(n0,r(o,u,c),r(t,u,c),.075);let i=u=>[k1(o[0],t[0],u),k1(o[1],t[1],u),k1(o[2],t[2],u)];for(let u=0;u<s;u++)for(let c of[-1,1]){let f=u%2?1:-1;e.beam(n0,r(i(u/s),f,c),r(i((u+1)/s),-f,c),.045)}}function Y2(e,o,t,n,s,a=0){let r=e.frame(o,t,a);for(let i=0;i<s;i++){let u=i/s;r(eo,0,n-i*.78,-.9*u*u,2.1,.68,1.2),r(3817544,0,n-i*.78,.61-.9*u*u,1.86,.42,.05)}r(qo,0,n+.62,0,2.3,.2,1.5)}function Ss(e,o,t,n,s,a,r){let i=e.m.frame(0,0,0,6);for(let u of[-1,1])for(let c of[-1,1])e.box(n0,o+u*2.1,1.35,t+c*n/2,.1,2.7,.1);e.shape(p3,s,o,3.4,t,5,1.5,n+.8),e.box(_0,o,2.68,t,4.7,.22,n+.5),i(7162419,o+1.5,.55,t,.9,1.1,n-.5),e.light(16769712,o+.3,2.5,t,.25,.12,n-1),e.text(a,o+2.42,2.3,t,n-1,me/2,"#"+new _e(s).getHexString());for(let u=0;u<8;u++){let c=(u/7-.5)*(n-1.3);r(i,o,t+c,u)}}function hd(e,o,t,n,s){let a=e.frame(o,t,me/2),r=e.m.frame(o,t,me/2,6);for(let i of[-3.9,3.7])for(let u of[-1,1])e.shape(d3.clone().rotateY(me/2),eo,o+u*1.12,.52,t+i,.34,1.04,1.04);a(n,0,1.02,0,11.8,1.1,2.5),r(2372413,0,2.1,0,11.7,1.1,2.44),a(n,0,2.95,0,11.8,.62,2.5),a(_0,0,3.33,0,9.4,.2,1.9);for(let i=-4;i<=4;i++)a(n,i*1.3,2.1,0,.13,1.1,2.52);for(let i of[-1,1])e.light(16773320,o+i*.85,.95,t-5.93,.4,.24,.05),e.light(16726570,o+i*.95,1,t+5.93,.3,.24,.05);e.light(16762458,o,2.98,t-5.93,1.7,.34,.05),e.text(s,o+1.28,2.96,t,5.4,me/2,"#"+new _e(n).getHexString())}function md(e,o,t,n){let s=e.frame(o,t,me/2);for(let a of[-1.4,1.4])for(let r of[-1,1])e.shape(d3.clone().rotateY(me/2),eo,o+r*.8,.34,t+a,.22,.68,.68);s(n,0,.68,0,4.5,.62,1.78),s(2372413,-.1,1.2,0,2.3,.5,1.56),s(n,-.1,1.48,0,2,.12,1.54),e.light(16769146,o,1.64,t,.22,.2,.6);for(let a of[-.6,.6])e.light(16773320,o+a,.72,t-2.26,.32,.18,.04),e.light(16726570,o+a,.74,t+2.26,.3,.16,.04)}function xd(e){let o=e.m.frame(0,0,0,8),t=(a,r,i,u,c,f,l,d,p=0)=>e.m.shape(a,r,i,u,c,f,l,d,p,!1,8);e.box(5594211,0,0,0,91.6,2*hn,82);for(let a of[-1,1])e.shape(V2,5594211,0,0,a*41,91.6,2*hn,91.6);e.box(Ps,0,ge/2,(kt+H1)/2,52,ge,kt-H1),o(2895930,0,ge+.03,(kt+H1)/2,51.4,.06,kt-H1-.6),e.box(Ps,0,ge/2,(kt+Oe[1])/2,2*ta,ge,Oe[1]-kt),o(2895930,0,ge+.03,(kt+Oe[1])/2,2*ta-.5,.06,Oe[1]-kt),e.shape(V2,Ps,Oe[0],ge/2,Oe[1],2*Oe[2],ge,2*Oe[2]),t(V2,3422533,Oe[0],ge+.05,Oe[1],2*Oe[2]-.6,.1,2*Oe[2]-.6);for(let a of[-1,1]){e.box(Ps,a*33,1.1,-51,14,2.2,9),o(2895930,a*33,2.22,-51,13.6,.05,8.6);for(let r=0;r<5;r++)e.box(qo,a*(40.6+r*.5),(2-r*.4)/2,-51,.5,2-r*.4,4)}o(3817292,0,ge+.75,-52.6,9.6,1.5,6);for(let a of[-1,1])o(3422533,a*14.5,ge+.35,-53,11,.7,5);vd(e,t);for(let a of[-16.5,-13]){o(eo,a,ge+1.65,-51.6,2.1,.16,.55),o(_0,a,ge+1.75,-51.45,1.9,.05,.24);for(let r of[-.7,.7])e.beam(n0,[a+r,ge+.7,-51.9],[a-r,ge+1.6,-51.4],.04)}for(let a of[-2.1,2.1])o(9056034,15.2+a,ge+1.9,-54.4,.2,2.4,.2);o(9056034,15.2,ge+3.1,-54.4,5,.24,.3);for(let[a,r]of[[14.1,1.3],[15.9,1]])e.m.shape(Qn.clone().rotateX(me/2),Hs,a,ge+2.1,-54.4,r,r,.16,0,!1,8),e.m.shape(ri,16765040,a,ge+2.1,-54.28,.3,.3,.2,0,!1,8);o(9056034,15,ge+1.05,-51.6,3,.5,.8);for(let a=0;a<8;a++)o(Hs,13.75+a*.36,ge+1.36,-51.6,.27,.08,.7-.03*a);for(let a of[-1,1])for(let r=0;r<3;r++){let i=a*(19.2+r*1.9);e.beam(n0,[i,ge,-49.6],[i,ge+1.5,-49.4],.03),t(ri,eo,i,ge+1.56,-49.36,.16,.16,.22)}for(let a of[-7,-3.5,3.5,7])e.m.frame(a,-44.4,0,8)(eo,0,ge+.25,0,1,.45,.6);for(let a of[-1,1]){Zn(e,[a*27.5,0,-45],[a*27.5,24,-45]),Zn(e,[a*27.5,0,-63],[a*27.5,27,-63]),Zn(e,[a*27.5,24,-62.4],[a*27.5,24,-45]),Y2(e,a*30.4,-44,21.5,14,a*.16),Y2(e,a*40.5,-49,17,10,a*.5),Zn(e,[a*40.5,2.2,-50.5],[a*40.5,18.4,-50.5],.4),Zn(e,[a*29.4,16,-56],[a*41.4,16,-56],.35),e.box(eo,a*p0[0],p0[1]+p0[4]/2,p0[2]-.35,p0[3]+.7,p0[4]+.7,.5);for(let r=0;r<6;r++)for(let i=0;i<2;i++)e.box(eo,a*(6.4+r*3.4),.7+i*1.2,kt+.7,2.6,1.1,1.2)}Zn(e,[-27.5,24,-45],[27.5,24,-45],.7),Zn(e,[-27.5,27,-63],[27.5,27,-63],.6);for(let a of[8,14,20])e.beam(n0,[-27.5,a,-63.6],[27.5,a,-63.6],.09);for(let a=0;a<16;a++)e.box(eo,(a-7.5)*3.2,25.6,-61,.8,1,.8);for(let a=0;a<10;a++)e.box(eo,(a%2?1:-1)*(5+5*Yt(a/2)),22.9,-44.5,.9,.9,.9);let n=new j1(h3(.55),{depth:.5,bevelEnabled:!1});e.shape(n,eo,0,ge+1.4,-63.2,1,1,1);for(let[a,r,i,u]of nc)e.box(eo,a,r+u/2,-62.5,i+.3,u+.3,.4);for(let[a,[r,i]]of z1.entries())if(a%2===0&&i<26.5)for(let u of[-1,1])e.light(16766346,u*(r+.3),ge+1.4+i,-62.62,.26,.26,.16);for(let a of m3)e.box(qo,a,ge+.3,kt-.4,.55,.5,.55);let s=(a,r,i,u)=>{e.box(n0,a,1.15,r,u?.08:i,.1,u?i:.08),e.box(qo,a,.62,r,u?.05:i,.9,u?i:.05),e.box(qo,a,.16,r+(u?0:-.45),u?1:i,.08,u?i:.9)};for(let a=0;a<9;a++)for(let r of[-1,1])s(r*(6.2+a*4),kt+4.5,3.9);for(let a=0;a<6;a++)for(let r of[-1,1])s(r*(ta+1.3),-36.4+a*4,3.9,!0);for(let a=0;a<16;a++){let r=-me/2+.55+a*(oa-1.1)/15,i=Oe[2]+1.3;e.m.frame(Oe[0]+i*B0(r),Oe[1]+i*co(r),me/2-r)(qo,0,.62,0,2.4,1,.07)}for(let[a,r]of l3){Zn(e,[a,hn,r],[a,15,r],.7),Y2(e,a,r+.2,14.4,7),e.box(qo,a,.4,r,4,.6,4);for(let i of[-1,1])e.box(qo,a+i*2.1,1,r,.08,1,4.2),e.box(qo,a,1,r+i*2.1,4.2,1,.08)}e.box(Ps,0,.55,26,13,1,9.6);for(let a of[-1,1])for(let r of[22,30])e.box(n0,a*6,3,r,.16,5,.16);e.box(3159358,0,5.5,26,13.6,.3,9.4),e.box(4015183,0,5.8,26,11,.3,7);for(let a of[-3.6,0,3.6])o(eo,a,1.75,23.4,3,.9,1.3),e.light(7325695,a,2.35,23.7,2.3,.08,.5),e.light(9109440,a,2.8,22.9,1.2,.6,.06);e.box(Ps,0,1.4,52.5,12,2.7,5),e.box(n0,0,3.6,50.1,12,.1,.1);for(let a=0;a<7;a++)e.box(n0,-6+a*2,3.2,50.1,.08,.9,.08);for(let a=0;a<10;a++)e.box(qo,7+a*1,1.35-a*.13,53,1.02,2.6-a*.26,2)}var m3=[-23,-17.8,-12.6,-7.4,-3.4,3.4,7.4,12.6,17.8,23];function vd(e,o){let t=ge+1.5,n=-52;e.m.shape(Qn.clone().rotateX(me/2),Jn,0,t+.6,n,1.2,1.2,.7,0,!1,8),e.m.shape(Qn.clone().rotateX(me/2),_0,0,t+.6,n+.36,1.05,1.05,.04,0,!1,8);for(let[s,a,r,i]of[[-1.2,.8,.7,.3],[1.3,.7,.85,.2],[-.5,1.35,.6,.1],[.5,1.35,.62,.1]])o(Qn,Jn,s,t+a,n-i,r,.45,r),o(Qn,_0,s,t+a+.23,n-i,r*.94,.03,r*.94);for(let[s,a,r]of[[-1.9,1.7,-.2],[1.95,1.8,-.3],[-1.2,2,-.8],[1.2,2,-.9]])o(Qn,Hs,s,t+a,n+r,1.05,.05,1.05),e.beam(n0,[s,t,n+r],[s,t+a,n+r],.03)}function gd(e){let o=r=>138*Math.sqrt(bo(0,1-(r/149)**2));for(let r=-62;r<104;r+=4){let i=o(Rt(r+2)>Rt(r)?r:r+4)-1.4,u=r<-14?166:r<70?196:181;e.box(pd,(i+u)/2,-.85,r+2,u-i,1.7,4),r%8===2&&e.box(10853774,(i+u)/2,.01,r+2,u-i,.04,.3);for(let c=0;c<3;c++)e.box(10853774,u+.25+c*.5,-1-c*.22,r+2,.5,1.4-c*.42,4)}let t=e.m.frame(0,0,0,6);for(let r of[-5.6,41.6])e.box(ti,152,4.2,r,1.6,8.4,1.6),e.light(16767392,152.85,4.4,r,.06,6.6,.5);e.box(ti,152,8.4,18,2,2.4,48.6),e.text("GEMA NUSANTARA",153.03,8.4,9,20,me/2,"#8b2147"),e.text("GERBANG TIMUR",153.03,8.4,30.5,16,me/2,"#0f5f68");for(let r=0;r<=8;r++){let i=-1.4+r*4.6;t(qo,152,.55,i,2.4,1.1,.5),e.light(r%2?8257456:8050943,152,1.14,i,1.2,.06,.3);for(let u=156;u<182;u+=3.2)e.box(n0,u,.5,i,.07,1,.07);e.box(n0,168.4,1,i,25.6,.06,.06)}for(let r=0;r<4;r++)e.box(3877414,o(18)-.9,3,2+r*11,2.4,6,6),e.m.frame(0,0,0,6)(14721638,o(18)+.36,2.9,2+r*11,.06,5,4.8);let n=(r,i,u,c)=>{r([eo,Jn,_0,q2,Hs][c%5],i-1.5,1.7,u,.1,.85,.72),c%2&&r([Jn,eo,q2][c%3],i+1.5,1.2,u,.6,.18,.5)},s=(r,i,u,c)=>{for(let f=0;f<2;f++)e.light(c%2?5628159:16739e3,i+1.3+f*.3,1.4,u,.07,.5,.07);r(eo,i-1.5,1.6,u,.1,.9,.6)};Ss(e,147,-14,8,Jn,"KAUS TUR",n),Ss(e,146,-25,8,8011672,"LIGHTSTICK",s),Ss(e,144.5,-36,8,q2,"POSTER & TOPI",n);let a=(r,i,u,c)=>{e.shape(Qn,[ti,Hs,6989903][c%3],i+1.5,1.25,u,.4,.3,.4),c%3===0&&r(_0,i-1.5,1.4,u,.5,.8,.7)};Ss(e,146,54,8,ti,"NASI GORENG",a),Ss(e,144,65,8,6000444,"ES TEH",a),Ss(e,141,76,8,11884075,"SATE AYAM",a),e.box(_0,143,1.4,90,7,2.8,7),e.shape(p3,_0,143,3.7,90,8,2,8),e.box(Jn,146.56,1.7,90,.08,1.6,.5),e.box(Jn,146.56,1.7,90,.08,.5,1.6),e.box(eo,164,2.1,-13,.4,4.2,13),e.text("GEMA NUSANTARA",164.24,2.3,-13,12.4,me/2,"#8b2147");for(let[r,i]of[[160,-30],[160,-52],[176,-8],[176,46],[190,-10],[190,64],[162,60],[162,82],[176,96]]){e.beam(qo,[r,0,i],[r,8.6,i],.09);for(let u of[-1,1])e.box(qo,r+u*.6,8.6,i,1.1,.1,.24),e.light(16769200,r+u*.85,8.5,i,.7,.1,.3)}for(let r of[52,60,68,76])for(let i of[156,168])e.box(9133628,i,.8,r,1.6,.1,1.2),e.box(qo,i,.4,r,.2,.8,.2);for(let[r,i]of[-6,9,24].entries())hd(e,191.4,i,[2189741,Jn,2189741][r],"BUS PENONTON");for(let r=0;r<5;r++)md(e,191.4,36+r*6.2,r%3===1?_0:4168664);for(let r of[52,76,90])for(let i of[172])e.box(Hs,i,.5,r,.1,1,3)}function bd(e,o,t){xd(e),gd(e);let n=()=>t.elapsed%B1,s={},a=()=>t.show??1,r={},i=o(0,-46.2,-me/2,pe,c=>{let f=n();tc(f,r),c.x=r.x,c.z=r.z,c.y=ge+.08,c.distance=r.moving?r.walked+.01:0,c.heading=r.moving?r.back?me/2:-me/2:-me/2+(f>54&&f<99?oa*yt(f,60,96):.35*Tt(f,8)),c.weight=.55+.45*co(f*me/2),c.lean=.12*Tt(f,2),c.size=1.5},!1,as);i.tint=16765803;let u=(c,f,l,d,p,h=.16)=>{let v=o(c,f,-me/2,d,m=>{let g=n();si(g,s),m.lean=h*Tt(g,s.sway>.5?4:1,c),m.weight=.6+.4*co(g*oa+c),m.y=ge+l,m.size=1.4},!1,as);return v.tint=p,v};u(0,-53.4,1.5,pe,14964555,.1);for(let c of[-16.5,-13])u(c,-52.4,.7,Be,4833993);u(15,-52.7,.7,Be,14723386),u(18.2,-54.2,.7,pe,14723386),t.players=[u(-8.4,-47.6,.06,Be,12012496,.2),u(8.4,-47.6,.06,Be,4165344,.2)];for(let c=0;c<3;c++)u(-19.2-c*1.9,-50.4,.06,pe,16052194,.14),u(19.2+c*1.9,-50.4,.06,ke,16052194,.14);for(let c=0;c<10;c++){let f=c%2?1:-1,l=Yt(c/2),d=f*(5.2+3.1*l),p=-45.2-1.1*(l%2),h=o(d,p,-me/2,pe,v=>{let m=n(),g=yt(m,56,62)-yt(m,98,104),x=g>0&&g<1;v.x=d+g*f*(26.5-Rt(d))+(1-g)*.9*Tt(m,4),v.z=p-3.4*co(me*g)-(1-g)*.7*Tt(m,8,l),v.size=1.35*bo(.001,D2(1,(1-g)*6))*(a()>.4?1:.001);let b=m/F0%1;v.y=ge+.06+(x||m<10||m>138?0:.42*4*b*(1-b)*(l%2===Yt(m/F0/4)%2?1:.3)),v.distance=x?.01+g*21:0,v.heading=x?(f>0?0:me)+(m>90?me:0):-me/2+.5*Tt(m,4,l),v.weight=.5+.5*Tt(m,1,c)},!1,as);h.tint=[16734842,16760900][l%2]}for(let c=0;c<14;c++){let f=c%2?1:-1,l=f*(5+Yt(c/2)*5.4),d=o(l,kt+3,-me/2,qe,p=>{p.y=hn,p.heading=-me/2+.4*co(t.elapsed*.4+c)},!1,No);d.tint=15258175}for(let c=0;c<4;c++){let f=c%2?1:-1;o(f*3,-30+Yt(c/2)*12,f>0?0:me,qe,null,!1,No).y=hn}for(let c of[-3.6,0,3.6,5])o(c,24.6,me/2,Be).y=1.05;for(let c of[-4,-1.5,1.5,4])o(c,51.6,me/2,pe).y=2.75;for(let c=0;c<2;c++){let f=o(0,0,0,Be,l=>{let d=K2(t.elapsed/64+c*.5,1),p=d<.5,h=p?d*2:2-2*d;l.x=-42+34*h,l.z=kt+1.9+c*.5,l.y=hn,l.heading=p?0:me,l.distance=.01+68*d},!1,No);f.tint=16053492}for(let c=0;c<24;c++){let f=c%8,l=1+f*4.6+.5*(B(c,41)-.5),d=Yt(c/8)*14+6*B(c,42),p=.62+.06*(f%3),h=o(0,l,me,c%5===0?At:c%4===0?ke:0,v=>{let m=K2(d+t.elapsed*p,42);v.x=182-m,v.z=l,v.distance=m+.01,v.size=ea(D2(m,42-m)/1.2,.001,1)},!1,an);c%3===0&&(h.tint=[2369068,12071498,2854808][c%9/3|0])}for(let c=0;c<8;c++)o(153.2,-1.4+c*4.6+.9,0,c%2?qe:Be,null,!1,No).tint=15764012;for(let[c,[f,l]]of[[147,-14],[146,-25],[144.5,-36],[146,54],[144,65],[141,76]].entries()){o(f+.2,l+1,0,Be,null,!1,U0);for(let d=0;d<3;d++)o(f+3.5+B(c,d)*.8,l-2+d*2,me+.5*(B(c,d+5)-.5),d%2?ke:At,null,!1,an)}for(let c=0;c<5;c++)o(166.5+.7*(c%2),-17+c*1.8,me*(c%2?.9:1.1),c%2?pe:At,null,!1,an);for(let c=0;c<16;c++){let f=c%2?1:-1,l=[171,174,185,187][c%4],d=1+.4*B(c,51),p=c%4<2?56:70,h=c%4<2?47:-8;o(l,0,0,c%3?0:ke,v=>{let m=K2(B(c,52)*p+t.elapsed*d,p);v.x=l+.5*co(c),v.z=f>0?h+m:h+p-m,v.heading=f>0?-me/2:me/2,v.distance=m+.01,v.size=ea(D2(m,p-m),.001,1)},!1,an)}}var Ua=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ac=`
uniform float uT,uBeat,uNight,uFill,uScale,uJump,uSway,uPhone,uStick,uLevel,uKick,uPixels,uGain;
uniform vec3 uMain,uAccent;
float lift(float h){return (h-${ec.toFixed(2)})*uScale-.025;}
// Height of the jump and the sideways swing. Sound takes time to reach the back.
vec2 dance(vec3 p,vec2 r){
  float b=uBeat-length(p.xz-vec2(0.,-44.))*.0045-.12*r.x,f=fract(b);
  float keen=smoothstep(.0,.35,uJump-r.y*.75);
  return vec2(keen*(.24+.4*r.x)*4.*f*(1.-f),uSway*.34*sin(.7854*b+p.x*.03));
}`;function o3(e,o){let t=[],n=[],s=[],a=(p,h,v,m)=>(t.push(p,h,v),n.push(m),n.length-1),r=(p,h,v,m)=>Array.from({length:e},(g,x)=>{let b=(x+.5)*oa/e;return a(B0(b)*h,p,co(b)*v,m)}),i=r(0,.2,.26,0),u=r(1.42,.2,.36,0),c=r(1.62,.2,.2,1),f=a(0,1.38,0,1),l=a(0,1.86,0,1);for(let p=0;p<e;p++){let h=(p+1)%e;s.push(i[p],u[p],i[h],i[h],u[p],u[h],f,c[p],c[h],c[p],l,c[h])}if(o)for(let p of[-1,1]){let h=a(0,1.34,p*.2,2),v=a(.03,1.3,p*.34,2),m=a(.1,2,p*.36,3);s.push(h,v,m)}let d=new Q0;return d.setAttribute("position",new te(t,3)),d.setAttribute("aPart",new te(n,1)),d.setIndex(s),d}var yd=ac+`
attribute float aPart;attribute vec3 aSpot;attribute vec4 aLook;
uniform float uWalk;
uniform vec4 uSpot[10];uniform vec3 uSpotColor[10];
varying vec3 vColor;
vec3 dress(float r){
  float k=floor(r*11.);
  return k<3.?vec3(.045,.045,.055):k<4.?vec3(.55,.08,.09):k<5.?vec3(.78,.76,.7):k<6.?vec3(.08,.2,.42):k<7.?vec3(.6,.36,.1):k<8.?vec3(.05,.35,.36):k<9.?vec3(.42,.16,.42):k<10.?vec3(.62,.6,.62):vec3(.7,.2,.3);
}
void main(){
  if(aLook.x>uFill){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec2 r=aLook.yz;
  // Below zero: people who shuffle through the gate outside.
  bool queue=aSpot.y<-.5;
  vec2 d=queue?vec2(0.):dance(aSpot,r);
  vec3 p=position;
  float up=queue?0.:clamp(max(uJump*step(r.y,.62),uSway*step(r.x,.7)),0.,1.);
  if(aPart>2.5)p.y=mix(.8,1.98,up);
  p.z+=d.y*p.y*.55;
  float a=aLook.w,c=cos(a),s=sin(a),big=1.04+.16*r.x;
  vec3 at=vec3(aSpot.x,aSpot.y>.5?lift(aSpot.y):${hn},aSpot.z);
  if(queue){float way=mod(aSpot.x-uWalk*.5,30.);at=vec3(153.+way,.03*abs(sin(uWalk*4.+r.x*9.)),aSpot.z);big*=min(1.,min(way,30.-way)*1.5);}
  at+=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*big;
  at.y+=d.x;
  vec3 cloth=dress(fract(r.x*7.31+r.y*3.7)),skin=mix(vec3(.5,.29,.18),vec3(.3,.16,.09),r.y);
  vec3 hair=r.y>.68?dress(fract(r.x*17.3))*1.15+.05:vec3(.03,.025,.025);
  vec3 base=aPart>1.5?skin:aPart>.5?(position.y<1.6?skin:hair):mix(vec3(.06,.07,.1),cloth,smoothstep(.55,.8,position.y));
  float shade=.55+.45*smoothstep(.2,1.8,position.y)-.12*sin(a+position.x*4.);
  vec3 light=vec3(1.45,1.38,1.26)*(1.-uNight)+vec3(.045,.055,.09)*uNight;
  // The stage lights the first rows, moving heads pick out groups further away.
  float far=length(aSpot.xz-vec2(0.,-44.));
  vec3 wash=uMain*(1.5*exp(-far*.026)+.3)+uAccent*.3*(.5+.5*sin(atan(aSpot.z,aSpot.x)*3.+uBeat*.7854));
  light+=wash*uLevel*uNight*(1.-.72*uSway);
  for(int i=0;i<10;i++){float q=length(aSpot.xz-uSpot[i].xy)/uSpot[i].z;light+=uSpotColor[i]*(aSpot.y>.5?0.:uSpot[i].w*exp(-q*q*1.6));}
  if(queue)light=mix(light,vec3(1.,.8,.55)*.75,uNight);
  light+=vec3(.5,.42,.32)*uPhone*uSway*uNight*.12;
  vColor=(base+.035*uNight)*light*shade*mix(1.,uGain,uNight);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
}`,wd="varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.);"+Ua+"}",Ed=ac+`
attribute vec3 aSpot;attribute vec4 aLook;
varying vec3 vColor;varying float vPhone;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec3(0.);vPhone=0.;
  if(aLook.x>uFill||uNight<.05)return;
  vec2 r=aLook.yz;vec2 d=dance(aSpot,r);
  float a=aLook.w,far=length(aSpot.xz-vec2(0.,-44.)),around=atan(aSpot.x,aSpot.z);
  vec3 at=vec3(aSpot.x,(aSpot.y>.5?lift(aSpot.y):${hn})+2.05+d.x+.12*sin(uBeat*3.14159+r.x*2.)*uJump,aSpot.z);
  // The arm swings sideways, seen from the stage.
  float swing=uSway*.95*sin(.7854*uBeat+aSpot.x*.03)+uJump*.35*sin(1.5708*uBeat+r.x);
  at.xz+=vec2(-sin(a),-cos(a))*-swing;
  float isPhone=step(r.x,aSpot.y>.5?.46:.33);
  // Phones light up from the stage outwards.
  float on=smoothstep(0.,.12,uPhone*1.35-far/150.-.18*r.y+(uSway<.02?.35*step(.8,r.y)*uPhone:0.));
  float phone=on*isPhone*(.8+.2*sin(uT*2.+r.y*40.))*(uSway>.02?1.:.55);
  // Lightsticks switch together: sectors, rings and a wave that runs around.
  float bar=floor(uBeat/16.),mode=mod(bar,3.);
  float band=mode<.5?step(.5,fract(around*1.5915+floor(uBeat)*.5)):mode<1.5?step(.5,fract(far*.05-uBeat*.25)):step(.35,.5+.5*sin(around*3.-uBeat*.7854));
  vec3 hue=mix(uMain,uAccent,band);
  float stick=uStick*(r.x>.38?1.:0.)*(.45+.55*mix(1.,uKick,uJump));
  vColor=(vec3(1.,.84,.6)*phone*1.35+hue*stick*(1.-phone)*1.9)*uGain*uNight;
  vPhone=phone;
  float glow=max(phone,stick);
  if(glow<.03)return;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
  float size=mix(.78,.56,phone)*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor*=min(1.,.42+size*.42);
  gl_PointSize=clamp(size,1.3,13.);
}`,Ad=`varying vec3 vColor;varying float vPhone;
void main(){float d=length(gl_PointCoord-.5)*2.,a=1.-smoothstep(.1,1.,d);if(a<.08)discard;gl_FragColor=vec4(vColor*(a+a*a),1.);${Ua}}`,Md=`
attribute vec3 aColor;varying vec3 vColor;varying float vAlong,vEdge;
void main(){
  vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);
  vec3 axis=normalize((modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz);
  vec3 n=normalize((modelViewMatrix*instanceMatrix*vec4(normal.x,0.,normal.z,0.)).xyz),eye=normalize(-w.xyz);
  // Look across the axis, so the cone is brightest in its middle.
  vec3 side=normalize(eye-axis*dot(eye,axis));
  vEdge=max(0.,dot(n,side));vAlong=position.y;vColor=aColor;
  gl_Position=projectionMatrix*w;
}`,Td=`uniform float uGain;varying vec3 vColor;varying float vAlong,vEdge;
void main(){float f=pow(vEdge,1.7)*pow(1.-vAlong,1.35)*(1.+2.2*exp(-vAlong*22.));gl_FragColor=vec4(vColor*f*uGain,1.);${Ua}}`,Rd="attribute vec3 aWall;varying vec3 vWall;varying vec2 vUv;void main(){vWall=aWall;vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Pd=`
uniform float uT,uBeat,uKick,uNight,uGain,uAct,uIn,uLed;uniform vec3 uMain,uAccent;uniform sampler2D uText;
varying vec3 vWall;varying vec2 vUv;
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
// A performer of 1.8 units: singer, or guitarist when g is 1.
float figure(vec2 p,float g){
  float s=sin(uBeat*1.5708+g*2.),h=abs(sin(uBeat*3.1416))*.05;
  p.y-=h;p.x-=.07*s*p.y;
  float d=length(p-vec2(0.,1.6))-.145;
  d=min(d,seg(p,vec2(0.,.9),vec2(0.,1.28))-.17);
  d=min(d,seg(p,vec2(-.07,.85),vec2(-.2-.05*s,0.))-.075);d=min(d,seg(p,vec2(.07,.85),vec2(.22,0.))-.075);
  if(g<.5){
    d=min(d,seg(p,vec2(.17,1.32),vec2(.4,1.14))-.05);d=min(d,seg(p,vec2(.4,1.14),vec2(.16,1.5))-.05);
    d=min(d,seg(p,vec2(-.17,1.32),vec2(-.42,1.5+.1*s))-.05);d=min(d,seg(p,vec2(-.42,1.5+.1*s),vec2(-.52+.14*s,1.9))-.045);
  }else{
    d=min(d,seg(p,vec2(-.12,.92),vec2(.06,1.))-.17);d=min(d,seg(p,vec2(0.,.98),vec2(.72,1.3))-.035);
    d=min(d,seg(p,vec2(.17,1.32),vec2(.45,1.17))-.05);d=min(d,seg(p,vec2(-.17,1.32),vec2(-.3,1.))-.05);
  }
  return 1.-smoothstep(0.,.025,d);
}
// Kawung, the batik of four petals.
float kawung(vec2 p){vec2 a=abs(fract(p)-.5);float u=(a.x+a.y)*.7071-.35,v=(a.x-a.y)*.7071,d=length(vec2(u*.62,v))-.125;return smoothstep(.03,-.01,d)*(1.-.75*smoothstep(-.02,-.07,d));}
float text(vec2 uv,vec4 cell){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 0.;return texture2D(uText,cell.xy+uv*cell.zw).r;}
float digit(vec2 p,float n){ // p in -1..1, n from 1 to 10
  float k=n-1.;return text(p*.5+.5,vec4(mod(k,5.)*.2,.75-floor(k/5.)*.25,.2,.25));
}
void main(){
  float id=vWall.z;vec2 p=vWall.xy;
  bool leaf=id<.5,wall=id>.5&&id<1.5,side=id>1.5&&id<2.5;
  vec2 c=p-vec2(0.,11.);float r=length(c),a=atan(c.x,c.y);
  vec2 q=side?vec2((vUv.x-.5)*2.9,vUv.y*2.05-.1):vec2(0.);
  vec3 dark=mix(uMain,uAccent,.3)*.06,col=dark;
  if(uAct<.5){
    float n=ceil(10.-uIn),f=fract(uIn);
    float ring=smoothstep(.35,0.,abs(r-f*26.))*(1.-f);
    col=uMain*(.05+.12*kawung(p*.32)*(1.-f)+.5*ring);
    float big=leaf?digit(c/vec2(5.4,6.8),n):side?digit((vUv-.5)*vec2(3.2,2.3),n):0.;
    col=mix(col,vec3(1.,.96,.88)*(1.25-.5*f),big);
    if(leaf)col+=uAccent*.6*smoothstep(.4,0.,abs(r-8.4))*step(a/6.2832+.5,1.-f);
  }else if(uAct<1.5){
    float ray=smoothstep(.1,.5,sin(a*12.+uIn*1.6)),burst=exp(-uIn*.9);
    col=mix(uAccent*.55,uMain,ray*(.4+.6*uKick))*(.55+.5*sin(r*.55-uIn*6.));
    col=max(col,vec3(1.,.8,.5)*burst);
    if(wall)col=mix(col*.35,vec3(1.),text(vec2((p.x<0.?p.x+24.5:p.x-10.1)/14.4,(p.y-.2)/3.4),p.x<0.?vec4(0.,.375,.5,.125):vec4(.5,.375,.5,.125)));
    if(side)col=mix(col*.5,vec3(1.),text((vUv-vec2(.04,.32))/vec2(.92,.36),vec4(0.,.25,1.,.125)));
    if(leaf)col=mix(col,vec3(.03,.0,.02),figure((p-vec2(0.,1.4))/8.5,0.));
  }else if(uAct<2.5){
    float k=floor(p.x/1.22),h=.32+.6*abs(sin(k*1.7+floor(uBeat*2.)*1.3))*(.55+.45*uKick);
    if(wall)col=mix(uMain,uAccent,p.y/15.)*step(p.y/15.,h)*step(.12,fract(p.x/1.22))*step(.18,fract(p.y/.8))+dark;
    else{
      float ring=.5+.5*sin(r*1.5-uBeat*1.5708+.6*sin(a*6.));
      col=mix(uMain,uAccent,ring)*(.25+.75*smoothstep(.35,.75,ring))*(.7+.4*uKick);
      col+=.25*uAccent*kawung(c*.24*mat2(.7071,.7071,-.7071,.7071)+uBeat*.03);
      if(leaf){float who=max(figure((p-vec2(-3.4,.5))/5.4,1.),max(figure((p-vec2(3.6,.5))/5.4,1.),figure((p-vec2(0.,1.5))/6.8,0.)));col=mix(col,vec3(.02,.0,.04),who);}
    }
    if(side){float g=step(.5,fract(uBeat/16.));col=mix(mix(uAccent,uMain,vUv.y)*(.6+.4*uKick),vec3(.02,.0,.05),figure(q*vec2(1.,.92)+vec2(0.,.15),abs(g-step(0.,vWall.x))));}
  }else if(uAct<3.5){
    float wave=0.;for(int i=0;i<4;i++){float f=float(i);wave+=smoothstep(.35,0.,abs(p.y-2.5-f*1.7-1.1*sin(p.x*.17+uT*(.35+.1*f)+f)))*.4;}
    vec2 s=floor(p*2.4);float star=step(.965,fract(sin(dot(s,vec2(12.9,78.2)))*43758.5))*(.5+.5*sin(uT*1.6+s.x*3.));
    col=mix(uMain*.13,uAccent*.24,smoothstep(16.,0.,p.y))+uMain*wave+vec3(1.,.95,.85)*star*.8*step(8.,p.y);
    if(leaf){float moon=smoothstep(5.2,4.9,r);col=mix(col,vec3(1.,.86,.64)*(.68+.08*sin(r*3.+a*2.)),moon);col+=uAccent*.35*exp(-max(0.,r-5.)*.4);col=mix(col,vec3(.02,.02,.05),figure((p-vec2(0.,4.8))/5.,0.));}
    if(side){col=mix(mix(uAccent*.42,uMain*.24,vUv.y),vec3(.02,.02,.06),figure(q*.72+vec2(-.06,.72),0.));}
  }else if(uAct<4.5){
    float speed=2.+uIn*1.1,line=smoothstep(.55,.95,sin(r*1.1-uIn*speed*2.2));
    col=mix(uAccent*.2,vec3(1.),line*(.25+uIn*.08))*(1.-smoothstep(7.,7.4,uIn));
  }else if(uAct<5.5){
    float ray=smoothstep(-.1,.6,sin(a*10.-uBeat*.7854)),pet=kawung(c*.2+vec2(0.,-uBeat*.05));
    float fire=smoothstep(.0,1.,1.2-p.y/16.+.35*sin(p.x*.8+uT*5.)*sin(p.y*.5-uT*7.));
    col=mix(uAccent,uMain,ray)*(.45+.6*uKick)+vec3(1.,.8,.4)*pet*.55;
    if(wall)col=mix(uAccent*.25,mix(uMain,uAccent,fire),fire)*(.7+.4*uKick);
    if(wall&&fract(uBeat/16.)>.5)col=mix(col*.3,vec3(1.),text(vec2((p.x<0.?p.x+24.5:p.x-10.1)/14.4,(p.y-.2)/3.4),p.x<0.?vec4(0.,.375,.5,.125):vec4(.5,.375,.5,.125)));
    if(leaf)col=mix(col,vec3(.04,.0,.0),figure((p-vec2(0.,1.2))/9.,0.));
    if(side)col=mix(mix(uAccent,uMain,vUv.y)*(.6+.5*uKick),vec3(.04,.0,.02),figure(q*vec2(1.,.92)+vec2(0.,.15),step(0.,vWall.x)));
  }else if(uAct<6.5){
    float out_=1.-smoothstep(4.2,5.8,uIn);
    col=dark*.4*out_;
    if(side)col+=vec3(1.,.9,.75)*out_*text((vUv-vec2(.05,.34))/vec2(.9,.3),vec4(0.,.125,1.,.125));
    if(leaf)col+=uMain*.5*out_*smoothstep(.3,0.,abs(r-7.))+vec3(.4,.35,.3)*out_*kawung(p*.32)*.3;
  }else{
    // Sound check: a test card.
    float b=floor((vUv.x)*7.);vec3 bars=vec3(step(mod(b,4.),1.5),step(b,3.5),step(mod(b,2.),.5));
    col=side?mix(bars*.7,vec3(.06),step(vUv.y,.42)):vec3(.05,.07,.1)+vec3(.1,.35,.4)*step(.94,max(fract(p.x*.5),fract(p.y*.5)));
    if(side)col=mix(col,vec3(1.),text((vUv-vec2(.05,.04))/vec2(.9,.32),vec4(0.,0.,1.,.125)));
    if(leaf)col+=vec3(.5,.7,.7)*smoothstep(.25,0.,min(abs(r-6.),min(abs(c.x),abs(c.y))))*step(r,7.);
  }
  // Light strips on the edges of the stage.
  if(id>2.5){float run=smoothstep(.2,.9,.5+.5*sin(p.x*.9-uBeat*3.1416));col=mix(uAccent*.25,uMain,run)*(uAct<.5?.25:uAct>5.5?.2:uAct>2.5&&uAct<3.5?.45:.5+.7*uKick);}
  // Lamps of the screen, only where they are large enough.
  vec2 g=abs(fract(p*4.)-.5),w=fwidth(p*4.);float fine=1.-smoothstep(.25,.7,max(w.x,w.y));
  col*=mix(1.,1.25*smoothstep(.5,.3,max(g.x,g.y)),fine*.7);
  gl_FragColor=vec4(col*uLed*mix(1.15,1.2*uGain,uNight),1.);${Ua}
}`,Sd=`
uniform float uT,uPixels,uGain,uNight,uFlame,uPick,uSpark,uScale;uniform vec3 uMain;
attribute vec4 aHome,aSeed;attribute vec4 aTint; // aHome.w kind
varying vec3 vColor;
void main(){
  vec3 p=aHome.xyz;float glow=0.,size=.4,kind=aHome.w;vec3 col=vec3(1.);
  if(kind<.5){
    float age=uFlame-aSeed.x*.75,u=age/(.5+.4*aSeed.y);
    if(age>0.&&u<1.&&(uPick<.5||abs(aTint.w-uPick)<.5)){
      p.y+=(9.5+5.*aSeed.z)*(1.-(1.-u)*(1.-u));
      float wide=.25+1.5*u;p.x+=(aSeed.w-.5)*wide+.4*sin(uT*9.+aSeed.x*30.)*u;p.z+=(fract(aSeed.w*7.7)-.5)*wide;
      glow=(1.-u*u)*.5;size=1.7+2.6*u*(1.2-u);
      col=mix(vec3(1.,.56,.16),vec3(1.,.13,.02),smoothstep(.05,.75,u));
    }
  }else if(kind<1.5){
    float u=fract(uT*.9+aSeed.x),t=u*1.5;
    if(uSpark>.02){
      p+=vec3((aSeed.y-.5)*3.2,8.5+4.*aSeed.z,(aSeed.w-.5)*3.)*t;p.y-=5.6*t*t;
      glow=uSpark*(1.-u)*(p.y>2.4?1.2:0.);size=.3;col=vec3(1.,.8,.45);
    }
  }else{
    float age=uT-aTint.w,rise=1.3;
    float lag=aSeed.w*.32;
    if(age>0.&&age<rise){float u=(age-aSeed.w*.35)/rise;if(u>0.&&aSeed.w<.35){p.y=mix(66.*uScale,p.y,1.-(1.-u)*(1.-u));p.x+=.5*sin(age*19.);glow=(1.-aSeed.w*2.6);size=1.1;col=vec3(1.,.75,.42);}}
    else if(age>=rise){
      float t=age-rise-lag,life=2.6;
      if(t>0.&&t<life){
        p+=aSeed.xyz*(1.-exp(-1.9*t));p.y-=3.2*t*t;
        float u=t/life;glow=(1.-u*u)*(1.-aSeed.w*.6)*2.1+3.5*exp(-t*8.);
        if(u>.5)glow*=.35+.65*step(.5,fract(sin(floor(t*15.)+aSeed.x*9.)*43758.5));
        size=1.9;col=mix(aTint.rgb,vec3(1.,.85,.6),exp(-t*5.));
      }
    }
  }
  if(glow<.02){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec3(0.);return;}
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  float px=size*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor=col*glow*uGain*uNight*min(1.,.35+px*.35);
  gl_PointSize=clamp(px,1.5,70.);
}`,Hd=`varying vec3 vColor;void main(){float a=1.-smoothstep(0.,1.,length(gl_PointCoord-.5)*2.);if(a<.03)discard;gl_FragColor=vec4(vColor*a,1.);${Ua}}`,Cd=`
uniform float uT,uPixels,uGain,uNight,uPuff,uConfetti,uLevel;uniform vec3 uMain,uAccent;
attribute vec4 aHome,aSeed;varying vec4 vColor;varying float vPaper;
void main(){
  vec3 p=aHome.xyz;float size=0.,alpha=0.;vec3 col=vec3(1.);vPaper=aHome.w;
  if(aHome.w<.5){
    float age=uPuff-aSeed.x*.7,u=age/1.9;
    if(age>0.&&u<1.){
      float q=1.-exp(-3.4*u);
      p+=vec3((aSeed.y-.5)*3.6*u+u*u*1.4,13.*q*(.65+.35*aSeed.z)+u*1.5,(aSeed.w-.5)*3.6*u);
      size=.8+4.6*u;alpha=.3*(1.-u)*smoothstep(0.,.08,u);
      col=mix(vec3(.8),mix(uMain,vec3(1.),.45)*(.35+.65*uLevel),uNight);
    }
  }else{
    float age=uConfetti-aSeed.x*.5;
    if(age>0.&&age<15.){
      float q=1.-exp(-1.5*age),fall=max(0.,age-1.1);
      float side=p.x>1.?-1.:p.x<-1.?1.:0.;
      p+=vec3(side*19.+(aSeed.y-.5)*62.,17.+16.*aSeed.z,24.+(aSeed.w-.5)*56.)*q;
      p.y-=fall*(1.75+.7*aSeed.x);
      p.xz+=vec2(sin(age*1.7+aSeed.y*40.),cos(age*1.4+aSeed.w*40.))*.9;
      if(p.y>.3){
        size=.42;alpha=1.;float flip=abs(sin(age*(5.+4.*aSeed.y)+aSeed.w*30.));
        float k=floor(aSeed.w*5.);
        col=(k<1.?vec3(1.,.2,.16):k<2.?vec3(1.,.96,.9):k<3.?vec3(1.,.74,.2):k<4.?uMain:uAccent)*(.25+.95*flip)*mix(1.,.35+.9*uLevel,uNight);
      }
    }
  }
  if(alpha<.01){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec4(0.);return;}
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  float px=size*uPixels*projectionMatrix[1][1]/gl_Position.w;
  vColor=vec4(col*mix(1.,uGain,uNight),alpha);gl_PointSize=clamp(px,1.6,90.);
}`,zd=`varying vec4 vColor;varying float vPaper;
void main(){vec2 q=gl_PointCoord-.5;float a=vPaper>.5?1.:1.-smoothstep(0.,1.,length(q)*2.);if(a<.02||(vPaper>.5&&abs(q.x)>.32))discard;gl_FragColor=vec4(vColor.rgb,vColor.a*a);${Ua}}`,kd=ac+`
attribute vec4 aGlow; // strength, tone, kind, place along the ring
varying vec4 vGlow;varying float vHigh;
void main(){vGlow=aGlow;vec3 p=position;vHigh=p.y;if(aGlow.z>.5&&aGlow.z<3.5)p.y=lift(p.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,Bd=`uniform float uFar,uBeat,uLevel,uNight,uGain,uKick,uSway,uPhone;uniform vec3 uMain,uAccent;varying vec4 vGlow;varying float vHigh;
void main(){
  float k=vGlow.x;vec3 col=mix(uMain,uAccent,vGlow.y);
  if(vGlow.z>3.5)col=vec3(1.,.74,.45);
  else if(vGlow.z>2.5)k*=uFar*(.12+uLevel);
  else if(vGlow.z>1.5)k*=.12+uLevel;
  else if(vGlow.z>.5){
    // Tall lamps between the ribs of the wall chase the beat around it.
    float cell=fract(vGlow.w*96.),n=floor(vGlow.w*96.);
    float run=.5+.5*sin(n*.3927-uBeat*1.5708*(1.-uSway)-uBeat*.3927*uSway);
    float bar=.5+.5*sin(n*2.4)*.6;
    col=mix(uMain,uAccent,run);
    k*=smoothstep(.0,.3,cell)*smoothstep(1.,.7,cell)*(.12+(.25+run*(.45+.55*uKick))*min(1.,uLevel*1.4+uSway*.4))*(.6+.4*bar);
  }else k*=uLevel;
  gl_FragColor=vec4(col*k*uGain*uNight,1.);${Ua}
}`;function _d(){if(typeof window>"u")return new uo(new Uint8Array(4),1,1);let e=document.createElement("canvas");e.width=e.height=512;let o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,512,512),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle";let t='"Segoe UI",system-ui,sans-serif';for(let a=0;a<10;a++)o.font="800 "+(a===9?84:122)+"px "+t,o.fillText(String(a+1),51.2+a%5*102.4,68+Yt(a/5)*128,100);let n=(a,r,i,u,c)=>{o.font="800 "+c+"px "+t,o.fillText(a,r,i+34,u)};n("GEMA",128,256,236,66),n("NUSANTARA",384,256,248,62),n("GEMA NUSANTARA",256,320,500,62),n("TERIMA KASIH",256,384,500,62),n("CEK SUARA",256,448,500,62);let s=new m0(e);return s.generateMipmaps=!0,s}function x3(e,o){let t=new Ae,n=[],s=Object.fromEntries(o.map(([r])=>[r,[]])),a=0;for(let r of e){for(let[i]of o)for(let u of r.getAttribute(i).array)s[i].push(u);for(let i of r.index.array)n.push(i+a);a+=r.getAttribute("position").count}for(let[r,i]of o)t.setAttribute(r,new te(s[r],i));return t.setIndex(n)}function Fd(){let e=[],o=(t,n,s)=>{let a=t.getAttribute("position"),r=[];for(let i=0;i<a.count;i++){let[u,c]=s(a.getX(i),a.getY(i),a.getZ(i),i);r.push(u,c,n)}t.setAttribute("aWall",new te(r,3)),t.index||t.setIndex([...Array(a.count).keys()]),e.push(t)};o(new gc(h3(),1).translate(0,ge+1.4,-62.62),0,(t,n)=>[t,n-ge-1.4]);for(let[t,n,s,a]of nc)o(new Ve(s,a).translate(t,n+a/2,-62.24),1,(r,i)=>[r,i-4.2]);for(let t of[-1,1])o(new Ve(p0[3],p0[4]).translate(t*p0[0],p0[1]+p0[4]/2,p0[2]),2,(n,s)=>[n,s]);for(let t of[-1,1])o(new Ve(26-ta,.7).translate(t*(26+ta)/2,ge-.5,kt+.06),3,n=>[Rt(n),0]),o(new Ve(Oe[1]-Oe[2]-kt,.7).rotateY(t*me/2).translate(t*(ta+.06),ge-.5,(Oe[1]-Oe[2]+kt)/2),3,(n,s,a)=>[a-kt,0]);return o(new Ce(Oe[2]+.06,Oe[2]+.06,.7,36,1,!0).translate(Oe[0],ge-.5,Oe[1]),3,(t,n,s)=>[30+s-Oe[1],0]),x3(e,[["position",3],["uv",2],["aWall",3]])}function Id(){let e=[],o=(s,a,r,i)=>{let u=s.getAttribute("position"),c=[];for(let f=0;f<u.count;f++){let[l,d=0]=i(u.getX(f),u.getY(f),u.getZ(f),f);c.push(l,r,a,d)}s.setAttribute("aGlow",new te(c,4)),e.push(s)},t=(s,a,r,i,u,c,f)=>o(new Ve(i,u,12,12).rotateX(-me/2).translate(s,a,r),0,c,(l,d,p)=>[f*bo(0,1-$0((l-s)/i*2,(p-r)/u*2))**1.4]);t(-13,ge+.12,-50,30,18,0,.6),t(13,ge+.12,-50,30,18,1,.6),t(0,ge+.14,-48,20,12,0,.5),t(Oe[0],ge+.16,Oe[1],13,13,1,.7),t(0,hn+.06,-34,92,26,0,.25);let n=(s,a,r,i,u)=>{let c=[],f=[],l=[];for(let p=0;p<a.length;p++)for(let h=0;h<=s;h++){let[v,m]=r(h/s*oa,a[p][0]);c.push(v,a[p][1],m),l.push([a[p][2],h/s])}for(let p=0;p<a.length-1;p++)for(let h=0;h<s;h++){let v=p*(s+1)+h,m=v+s+1;f.push(v,v+1,m,m,v+1,m+1)}let d=new Ae().setAttribute("position",new te(c,3)).setIndex(f);o(d,i,u,(p,h,v,m)=>l[m])};for(let[s,a,r,i,u]of[[166,18,46,64,.34],[152,-26,30,44,.26],[151,66,30,46,.26],[186,20,24,70,.14],[166,-13,16,20,.2]])o(new Ve(r,i,10,10).rotateX(-me/2).translate(s,.06+u*.1,a),4,0,(c,f,l)=>[u*bo(0,1-$0((c-s)/r*2,(l-a)/i*2))**1.2]);return n(384,[[137.5,5,.15],[137.5,22,.5],[137.5,46,.42],[137.5,63,.1]],ni,1,0),n(96,[[67,68.9,.4],[69.5,69.3,.12],[78,69.5,0]],ni,2,0),n(96,[[0,4.4,.08],[.3,22,.06],[.7,45,.02],[.95,60,0]],Q2,2,1),n(96,[[66,69,.13],[58,82,.06],[46,104,0]],ni,3,1),x3(e,[["position",3],["aGlow",4]])}function Ld(){let e=[],o=[],t=[];m3.forEach((a,r)=>{for(let i=0;i<54;i++)e.push(a,ge+.5,kt-.4,0),o.push(B(i,r+60),B(i,r+61.5),B(i,r+80),B(i,r+90)),t.push(1,1,1,1+r%2)});for(let[a,[r,i]]of[[-25,-44],[25,-44],[-25,-58],[25,-58],[-4.4,-4],[4.4,-4]].entries())for(let u=0;u<46;u++)e.push(r,ge+.3,i,1),o.push(B(u,a+100),B(u,a+110),B(u,a+120),B(u,a+130)),t.push(1,1,1,0);for(let[a,[r,i,u,c,f,l]]of oc.entries())for(let d=0;d<46;d++){let p=1-2*(d+.5)/46,h=Math.sqrt(1-p*p),v=d*2.39996+a,m=i3[[0,1,3,8,9,4,2][l%7]][d%5?0:1];for(let g=0;g<3;g++)e.push(i,u,c,2),o.push(B0(v)*h*f,p*f,co(v)*h*f,g/3),t.push(m.r,m.g,m.b,r)}let n=e.length/4,s=new Ae;s.setAttribute("position",new bt(new Float32Array(n*3),3));for(let[a,r]of[["aHome",e],["aSeed",o],["aTint",t]])s.setAttribute(a,new te(r,4));return s}function Nd(){let e=[],o=[];[-20.4,-15.2,-10,10,15.2,20.4].forEach((s,a)=>{for(let r=0;r<34;r++)e.push(s,ge+.4,kt-.5,0),o.push(B(r,a+140),B(r,a+150),B(r,a+160),B(r,a+170))});for(let s=0;s<2100;s++)e.push([-25,0,25][s%3],ge+.6,s%3===1?Oe[1]:-46,1),o.push(B(s,181),B(s,182),B(s,183),B(s,184));let t=e.length/4,n=new Ae;return n.setAttribute("position",new bt(new Float32Array(t*3),3)),n.setAttribute("aHome",new te(e,4)),n.setAttribute("aSeed",new te(o,4)),n}function Od(){let e=w0(0,0),o=e.frame(0,0,0,8);return e.shape(ri,11680303,-.18,0,0,.52,.44,.14,0,!1,8),e.shape(ri,11680303,.1,.02,0,.4,.34,.14,0,!1,8),o(3810327,.55,.03,.03,.9,.07,.06),o(eo,1.05,.03,.03,.2,.13,.05),o(_0,-.02,0,.075,.5,.05,.02),e.finish().children[0]}var v3=(e,o)=>ea(bo(yt(o,.1,.5),.12+.3*yt(e,840,1020)*(1-yt(e,1380,1439))+.6*yt(e,1e3,1090)),0,1);function Ud(e,o,t){let n=new fo;n.name="Konser";let s=si(0),a=()=>({value:new _e}),r=(q=0)=>({value:q}),i={uT:r(),uWalk:r(),uBeat:r(),uNight:r(1),uFill:r(1),uScale:r(1),uJump:r(),uSway:r(),uPhone:r(),uStick:r(),uLevel:r(),uKick:r(),uPixels:r(400),uGain:r(1),uMain:a(),uAccent:a(),uAct:r(),uIn:r(),uLed:r(1),uText:{value:_d()},uFlame:r(99),uPick:r(),uFar:r(),uSpark:r(),uPuff:r(99),uConfetti:r(99),uSpot:{value:Array.from({length:10},()=>new oo(0,0,6,0))},uSpotColor:{value:Array.from({length:10},()=>new _e)}},u=(q,N,U=0)=>(q.name=N,q.frustumCulled=!1,q.renderOrder=U,n.add(q),q),c=(q,N,U={})=>Xo({vertexShader:q,fragmentShader:N,uniforms:i,...U}),f={transparent:!0,depthWrite:!1,blending:yo},{floor:l,stands:d}=f3(),p=[...l,...d],h=p.map((q,N)=>{let U=[B(N,13),B(N,11),B(N,12),Math.atan2(q[2]+45,-q[0])+.3*(B(N,14)-.5)];return N<l.length&&(U[0]=ea(.55*U[0]+.5*yt(q[2],-38,30),.001,.999)),U}),v=[],m=[];for(let q=0;q<400;q++){let N=q%8,U=Yt(q/8);v.push([U*.6+.35*B(q,43),-1,1.9+N*4.6+(U%2?.62:-.62)-.9+.4*B(q,44)]),m.push([0,B(q,45),B(q,46),me+.4*(B(q,47)-.5)])}let g=c(yd,wd,{side:lt}),x=[[o3(4,!0),[...v,...l],[...m,...h.slice(0,l.length)],"Penonton lapangan"],[o3(3,!1),d,h.slice(l.length),"Penonton tribun"]].map(([q,N,U,$])=>(q.setAttribute("aSpot",new po(new Float32Array(N.flat()),3)),q.setAttribute("aLook",new po(new Float32Array(U.flat()),4)),[u(new He(q,g),$),q.instanceCount=N.length])),b=new Ae;b.setAttribute("position",new bt(new Float32Array(p.flat()),3)),b.setAttribute("aSpot",b.getAttribute("position")),b.setAttribute("aLook",new bt(new Float32Array(h.flat()),4));let w=u(new yn(b,c(Ed,Ad,{transparent:!0,blending:yo})),"Lautan lampu",2),y=u(new He(Fd(),c(Rd,Pd,{side:lt})),"Layar LED"),E=u(new He(Id(),c(kd,Bd,{...f,side:lt})),"Cahaya stadion",3),R=new Ce(1,.02,1,14,1,!0).translate(0,.5,0),P=u(new St(R,c(Md,Td,f),Na+C1),"Lampu sorot",4),S=new po(new Float32Array((Na+C1)*3),3).setUsage(_o);R.setAttribute("aColor",S),P.instanceMatrix.setUsage(_o);let A=u(new yn(Nd(),c(Cd,zd,{transparent:!0,depthWrite:!1})),"Kabut dan konfeti",5),T=u(new yn(Ld(),c(Sd,Hd,f)),"Api dan kembang api",6),M=Od(),H=u(new St(M.geometry,M.material,2),"Gitar"),z=new lo;x[0][0].onBeforeRender=q=>{let N=q.getRenderTarget();i.uPixels.value=(N?N.height:q.getDrawingBufferSize(z).y)/2,i.uGain.value=Math.pow(1.26/bo(1,q.toneMappingExposure),.85)};let _={},C=new Ft,k=new Fo,F=new ne(0,1,0),O=new ne,Z=new ne,W=new ne,G=new Fo,xe=new ne(0,0,1);function K(q,{minutes:N,night:U,height:$,scale:Q,eco:je}){let Y=e.elapsed%B1,Ee=yt(U,.2,.55),ce=Ee>.5;e.show=Ee,si(Y,s),i.uT.value=Y,i.uWalk.value=e.elapsed,i.uBeat.value=s.beat,i.uNight.value=U,i.uScale.value=Q,i.uFill.value=v3(N,U),i.uJump.value=s.jump*Ee,i.uSway.value=s.sway*Ee,i.uPhone.value=s.phone*Ee,i.uStick.value=s.stick*Ee,i.uLevel.value=s.level*Ee,i.uKick.value=s.kick;let ze=i3[cd(Y)];i.uMain.value.copy(ze[0]),i.uAccent.value.copy(ze[1]),i.uAct.value=ce?s.act:7,i.uIn.value=Y-Cs[s.act][1],i.uLed.value=ce?1:.75,i.uFlame.value=ce?W2(a3,Y):99,i.uPick.value=Y<26||Y>=134||Y<106.5&&Y>=106?0:1+Yt(Y/2)%2,i.uSpark.value=ce?s.spark:0,i.uPuff.value=ce?W2(s3,Y):99,i.uConfetti.value=ce?W2(r3,Y):99,i.uFar.value=yt($,170,420);let Le=$<950,wt=$>420?je?.3:.55:je?.5:1;for(let[be,Ke]of x)be.visible=$<1700,be.geometry.instanceCount=Yt(Ke*wt);y.visible=H.visible=$<1700,H.visible=Le;let Et=Ee>.01;if(w.visible=E.visible=P.visible=Et,w.geometry.setDrawRange(0,$>1500?l.length:1/0),A.visible=ce&&Le&&(i.uPuff.value<3||i.uConfetti.value<15.6),T.visible=ce&&(i.uFlame.value<1.7||s.spark>.02||Y<16),Et){for(let be=0;be<Na+C1;be++){u3(be,Y,Q,s,_);let Ke=be>=Na,h0=Ke?.09:_.width*_.length,to=_.level*Ee*(Ke?1.1:be>=26&&be<34?.42:.5),Bt=_.tone===2?null:ze[_.tone];k.setFromUnitVectors(F,O.set(_.dx,_.dy,_.dz)),P.setMatrixAt(be,C.compose(Z.set(_.x,_.y,_.z),k,W.set(h0,_.length,h0))),S.setXYZ(be,(Bt?Bt.r:1)*to,(Bt?Bt.g:.94)*to,(Bt?Bt.b:.82)*to),be>=16&&be<26&&(i.uSpot.value[be-16].set(_.x+_.dx*_.length,_.z+_.dz*_.length,6.5,1.7*_.level*Ee),i.uSpotColor.value[be-16].copy(Bt))}P.instanceMatrix.needsUpdate=S.needsUpdate=!0,P.count=je?Na:Na+C1}if(Le){for(let[be,Ke]of e.players.entries())k.setFromAxisAngle(xe,.42+.5*Ke.lean),H.setMatrixAt(be,C.compose(Z.set(Ke.x+.05,Ke.y+1.5,Ke.z+.38),k,W.setScalar(1.6)));H.instanceMatrix.needsUpdate=!0}}K(0,{minutes:1200,night:1,height:200,scale:1,eco:!1}),e.show=1;let j=-1;function ie(){let q=e.elapsed%B1,N=Yt(q/Oa);if(N!==j&&(j=N,!(q-N*Oa>.35))){if((e.show??1)>.5)return"bar"+N;if(N%9===2)return"cek"}}return{group:n,stage:K,cue:ie,hear:1900,glow:q=>1+3.4*q}}var Gd=146.832,$n=e=>Gd*Math.pow(2,e/12),oi={cepat:[[0,3,7,10],[-4,0,3,7],[5,8,12,15],[7,10,14,17]],pelan:[[-4,0,3,7],[3,7,10,14],[0,3,7,10],[-2,2,5,9]],klimaks:[[-4,0,3,8],[-2,2,5,10],[0,3,7,12],[3,7,10,15]]},X2=[0,1,5,7,8,12,13,17,19,20],Z2=[[0,3,2,4,3,5,4,2],[5,4,2,3,1,2,0,1],[0,2,4,7,5,4,3,2],[4,5,7,5,4,2,1,0]],$2=[[0,1,12],[1,2,15],[3,1,14],[4,3,10],[8,1,10],[9,1,12],[10,2,7],[12,1,8],[13,3,5]],n3=[[0,2,15],[2,1,17],[3,2,19],[5,3,15],[8,2,14],[10,1,17],[11,2,22],[13,3,19]],Dd=[[0,3,12],[3,1,10],[4,4,7],[8,2,8],[10,2,10],[12,4,15],[16,3,14],[19,1,12],[20,4,10],[24,2,5],[26,6,7]],J2=new WeakMap;function g3(e,o){let{ctx:t,bus:n,noise:s,note:a}=e;if(!J2.has(t)){let l=d=>t.createPeriodicWave(new Float32Array(d.length),Float32Array.from(d));J2.set(t,{saw:l([0,1,.5,.33,.25,.2,.16,.14,.12,.1,.09,.08]),soft:l([0,1,.28,.12,.05]),hollow:l([0,1,0,.33,0,.2,0,.1])})}let r=J2.get(t),i=o*.62,u=(l,d,p=.7,h=n)=>{let v=t.createBiquadFilter();return v.type=l,v.frequency.value=d,v.Q.value=p,v.connect(h),v},c=(l,d,p,h,v,m=v,g=.002)=>{let x=t.createBufferSource(),b=u(h,v,h==="bandpass"?.8:.7),w=t.createGain();x.buffer=s,x.loop=!0,b.frequency.setValueAtTime(v,l),m!==v&&b.frequency.exponentialRampToValueAtTime(m,l+d),w.gain.setValueAtTime(1e-4,l),w.gain.linearRampToValueAtTime(p*i,l+g),w.gain.exponentialRampToValueAtTime(4e-4,l+d),x.connect(w).connect(b),x.start(l,e.random(0,3)),x.stop(l+d+.02)},f=(l,d,p,h,v,m=0,g=.02,x=n)=>a(x,l,d,p,Array.isArray(h)?h:[h,h],v*i,m,m,g);return{kick:(l,d=1)=>{f("sine",l,.26,[165,62,47,42],.42*d,0,.01),c(l,.02,.09*d,"highpass",3e3)},snare:(l,d=1)=>{c(l,.19,.17*d,"bandpass",1900),f("sine",l,.1,[230,160],.12*d,0,.02)},clap:(l,d=1)=>{for(let p of[0,.013,.027])c(l+p,.11,.09*d,"bandpass",1300)},hat:(l,d=1)=>c(l,.045,.06*d,"highpass",8200),crash:(l,d=1)=>c(l,1.7,.13*d,"highpass",5200),rise:(l,d,p=1)=>c(l,d,.1*p,"bandpass",500,5200,d*.95),boom:(l,d=1)=>{c(l,1.3,.4*d,"lowpass",240,70),f("sine",l,.9,[80,38],.32*d,0,.01)},bass:(l,d,p,h=1)=>{f(r.hollow,l,d,$n(p-24),.15*h,0,.04),f("sine",l,d,$n(p-24),.13*h,0,.04)},pad:(l,d,p,h=1,v=1500,m=!0)=>{let g=t.createGain(),x=u("lowpass",v,.8,g);if(g.connect(n),g.gain.setValueAtTime(1,l),m)for(let b=0;b<d/F0;b++)g.gain.setValueAtTime(.25,l+b*F0),g.gain.linearRampToValueAtTime(1,l+b*F0+.32);for(let[b,w]of p.entries())for(let y of[-.0035,.0035])f(r.saw,l,d,$n(w)*(1+y),.019*h,(b%2?.5:-.5)+y*40,.06,x)},stab:(l,d,p=1)=>{let h=u("lowpass",3200);for(let v of d)f(r.saw,l,.17,$n(v+12),.024*p,0,.04,h)},lead:(l,d,p,h=1)=>{let v=u("lowpass",2900,1.2);for(let m of[-.004,.004])f(r.saw,l,d*.96,$n(p+12)*(1+m),.034*h,m*30,.05,v);f(r.hollow,l,d*.96,$n(p),.03*h,0,.05,v)},voice:(l,d,p,h=1,v=0)=>{let m=u("bandpass",760,.7),g=$n(p+12),x=[g*.97,g];for(let b=1;b<d*5;b++)x.push(g*(1+(b%2?.007:-.007)));f(r.saw,l,d,x,.075*h,v,.12,m),f(r.soft,l,d,x,.03*h,v,.12)},bronze:(l,d,p=1,h=0)=>{for(let[v,m,g]of[[1,.055,.9],[2.76,.018,.4],[5.4,.007,.16]]){let x=t.createOscillator(),b=t.createGain(),w=t.createStereoPanner();x.frequency.value=$n(d+12)*v,b.gain.setValueAtTime(m*p*i,l),b.gain.exponentialRampToValueAtTime(2e-4,l+g),w.pan.value=h,x.connect(b).connect(w).connect(n),x.start(l),x.stop(l+g)}},crowd:(l,d,p=1,h=.3)=>{c(l,d,.15*p,"bandpass",900,1150,d*h),c(l,d,.06*p,"bandpass",2300,2700,d*h);for(let v=0;v<5*p;v++){let m=e.random(260,520),g=l+e.random(0,d*.6);f(r.soft,g,e.random(.4,.9),[m,m*1.35,m*1.25,m*.9],.012*p,e.random(-.9,.9),.2)}}}}function b3(e,o,t){let n=g3(e,o),s=e.ctx.currentTime+.03,a=t*Oa,r=Cs[ai(a)][0],i=t-Cs[ai(a)][1]/Oa,u=d=>s+d*F0/2,c=(d,p,h)=>{let v=i%p*8;for(let[m,g,x]of d)m>=v&&m<v+8&&h(u(m-v),g*F0/2,x)},f=(d=!0)=>{for(let p=0;p<4;p++)n.kick(u(p*2)),p%2&&(n.snare(u(p*2)),d&&n.clap(u(p*2),.7)),n.hat(u(p*2+1)),n.hat(u(p*2+.5),.4),n.hat(u(p*2+1.5),.4)},l=(d,p=1)=>{for(let[h,v,m]of[[0,1.4,0],[2,.9,0],[3,.9,12],[5,.9,0],[6,.9,7],[7,.9,12]])n.bass(u(h),v*F0/2,d+m,p)};if(r==="hitungan"){for(let d of[0,4])n.kick(u(d),.8),n.kick(u(d+.8),.4),n.bronze(u(d),i>3?12:7,1.2),i>2&&n.snare(u(d+2),.35);n.crowd(s,2.2,.5+.16*i),n.pad(s,2,[-12,-5],.8+.2*i,420+160*i,!1),i===3&&n.rise(s,4,1.2)}else if(r==="pembukaan"){let d=oi.klimaks[i%4];i===0&&(n.boom(s,1.2),n.crash(s,1.2),n.crowd(s,4,1.6,.05)),(i===1||i===2||i===4||i===6)&&n.boom(s,.35),f(!1),l(d[0]),n.pad(s,2,d,1.1,1900),Z2[i%4].forEach((p,h)=>n.bronze(u(h),X2[p],1.1,h%2?.4:-.4)),i>3&&c($2,2,(p,h,v)=>n.lead(p,h,v,.8)),i===7&&(n.rise(s,2),n.crowd(s,2,.8))}else if(r==="cepat"){let d=oi.cepat[i%4],p=i>=8&&i<12;if(i%8===0&&(n.crash(s),n.crowd(s,3,.9,.1)),p)for(let h=0;h<4;h++)n.kick(u(h*2),.8),n.clap(u(h*2+(h%2,0)),h%2?1:.001);else f();l(d[0]),n.pad(s,2,d,.8,p?900:1500);for(let h of[1,3,4.5,6])n.stab(u(h),d,p?.5:1);if(i>=4&&c(p?n3:$2,2,(h,v,m)=>p?n.voice(h,v,m-12,1):n.lead(h,v,m,.9)),i%4>1&&Z2[(i>>2)%4].forEach((h,v)=>{v%2&&n.bronze(u(v),X2[h]+12,.7,.5)}),i===15)for(let h=0;h<8;h++)n.snare(u(4+h/2),.3+h*.07)}else if(r==="pelan"){let d=oi.pelan[i%4],p=i>=8;if(i===0&&(n.crash(s,.6),n.crowd(s,4,.8,.2)),n.pad(s,2.1,d,p?1:.7,p?1100:700,!1),n.bass(s,1.9,d[0],p?.8:.5),[0,2,1,3,2,3,1,2].forEach((h,v)=>n.bronze(u(v),d[h],.6+.2*(v===0),v%2?.35:-.35)),p){n.kick(s,.6),n.kick(u(5),.35),n.snare(u(4),.45);for(let h of[2,6])n.hat(u(h),.7)}i>=2&&c(Dd,4,(h,v,m)=>{if(n.voice(h,v,m-12,1.1),i>=12)for(let[g,x]of[[.02,-.7],[.05,.7],[.035,0]])n.voice(h+g,v,m-12,.45,x)}),i%4===3&&n.crowd(s,2.4,.45,.5)}else if(r==="menanjak"){let d=[4,8,16,16][i];for(let p=0;p<d;p++)(i<3||p<12)&&n.snare(s+p*Oa/d,.25+.5*(i*2+2*p/d)/8);if(i<3)for(let p=0;p<4;p++)n.kick(u(p*2),.8);i===0&&(n.rise(s,7.4,1.5),n.crowd(s,7.4,1.1,.9)),n.pad(s,i===3?1.5:2,[-4,0,3,7].map(p=>p+i*2),1,900+700*i)}else if(r==="klimaks"){let d=oi.klimaks[i%4];(i===0||i===8)&&(n.boom(s,i?.8:1.2),n.crowd(s,4,1.5,.05)),i%4===0&&n.crash(s),i%3===1&&n.boom(u(3),.3),f(),l(d[0]),n.pad(s,2,[...d,d[1]+12],1.15,2300);for(let p of[1,3,5,7])n.stab(u(p),d,.8);if(c(i%8<4?$2:n3,2,(p,h,v)=>{n.lead(p,h,v,1.05),i>=8&&n.voice(p,h,v-12,.8,-.4)}),Z2[i%4].forEach((p,h)=>n.bronze(u(h),X2[p]+(i>=8?12:0),.8,h%2?.6:-.6)),i===15)for(let p=0;p<8;p++)n.snare(u(4+p/2),.4+p*.06)}else{i===0?(n.boom(s,1),n.crash(s,1.4),n.pad(s,3.6,[0,3,7,12,15],1.5,1800,!1),n.bass(s,3,0),n.crowd(s,6,1.7,.08)):n.crowd(s,2.4,1-.25*i,.3);for(let d=0;d<14;d++)n.clap(s+e.random(0,2),.2)}}var y3={cek(e,o){let t=g3(e,o*.6),n=e.ctx.currentTime+.03;for(let s=0;s<4;s++)t.kick(n+s*.6,.8);for(let[s,a]of[[3,0],[3.6,7],[4.2,12]])t.lead(n+s,.5,a,.8)}};for(let e=0;e<B1/Oa;e++)y3["bar"+e]=(o,t)=>b3(o,t,e);export{E3 as a,jd as b,Bc as c,Vd as d,Y1 as e,_c as f,qd as g,Xd as h,Us as i,Fc as j,Ic as k,tp as l,op as m,np as n,sp as o,cp as p,lp as q,fp as r,Vc as s,dp as t,qc as u,pp as v,Yc as w,hp as x,ft as y,Tp as z,Rp as A,Pp as B,Sp as C,Hp as D,$c as E,Cp as F,B3 as G,zp as H,kp as I,F3 as J,Bp as K,_p as L,Fp as M,Ei as N,Ai as O,tl as P,O3 as Q,K3 as R,Dp as S,Ri as T,Mi as U,Kp as V,tr as W,$3 as X,Vp as Y,Qp as Z,Ys as _,w0 as $,a5 as aa,e6 as ba,S0 as ca,fs as da,ff as ea,ul as fa,dl as ga,pl as ha,c5 as ia,l6 as ja,f6 as ka,u6 as la,d6 as ma,p6 as na,h6 as oa,or as pa,hl as qa,y6 as ra,u5 as sa,w6 as ta,sr as ua,Jo as va,ho as wa,$s as xa,Ci as ya,x5 as za,At as Aa,Oi as Ba,pe as Ca,ke as Da,v5 as Ea,Qs as Fa,Be as Ga,qe as Ha,zn as Ia,Za as Ja,U0 as Ka,kn as La,ts as Ma,No as Na,Bi as Oa,Ro as Pa,st as Qa,Ht as Ra,ns as Sa,as as Ta,nn as Ua,B as Va,Ui as Wa,Rl as Xa,e1 as Ya,Bl as Za,N5 as _a,I6 as $a,_u as ab,Fu as bb,Eh as cb,D6 as db,K6 as eb,W6 as fb,pr as gb,Ll as hb,j5 as ib,J6 as jb,Q6 as kb,eh as lb,th as mb,oh as nb,nh as ob,ah as pb,Gl as qb,ch as rb,lh as sb,fh as tb,uh as ub,dh as vb,Aa as wb,Tu as xb,Su as yb,Nu as zb,c4 as Ab,l4 as Bb,P4 as Cb,S4 as Db,sd as Eb,rd as Fb,Kd as Gb};
